// Sends the "new quest" device notification. The caller has already been authorised.
import { phhDatabase } from "./phh-db.server";

import { noticePushText, questPushText } from "./phh-quest-rules";
import { sendPush, toBase64Url, vapidKeyFromSeed, type PushTarget } from "./web-push.server";

const PARALLEL = 20;

type Device = PushTarget & { id: string; user_id: string };
type PushKey = { secret: Uint8Array; publicKey: Uint8Array };

async function pushKey(): Promise<PushKey | null> {
  const seed =
    process.env["PHH_PUSH_KEY_SEED"] ||
    (await phhDatabase().sql<{ seed: string }>`SELECT seed FROM push_key`)[0]?.seed;
  if (!seed) {
    console.error("[phh-push] no signing key: the push_key row is missing");
    return null;
  }
  return vapidKeyFromSeed(seed);
}

export async function readPushPublicKey(): Promise<string | null> {
  const key = await pushKey();
  return key ? toBase64Url(key.publicKey) : null;
}

/** Sends to each device and forgets the ones whose browser has dropped its subscription. */
async function deliver(
  devices: Device[],
  messageFor: (device: Device) => object,
  origin: string,
  key: PushKey,
): Promise<{ sent: number }> {
  const subject = origin.startsWith("https://") ? origin : "https://phuhachhoaa.netlify.app";
  const gone: string[] = [];
  let sent = 0;
  for (let i = 0; i < devices.length; i += PARALLEL) {
    await Promise.all(
      devices.slice(i, i + PARALLEL).map(async (device) => {
        const outcome = await sendPush(device, JSON.stringify(messageFor(device)), subject, key);
        if (outcome === "sent") sent += 1;
        if (outcome === "gone") gone.push(device.id);
      }),
    );
  }
  if (gone.length) {
    await phhDatabase().sql`DELETE FROM push_subscriptions WHERE id = ANY(${gone}::uuid[])`;
  }
  return { sent };
}

/** The first notification, sent to a device its owner has just switched on. */
export async function pushWelcome(userId: string, endpoint: string, origin: string): Promise<{ sent: number }> {
  const key = await pushKey();
  if (!key) return { sent: 0 };
  const devices = await phhDatabase().sql<Device>`
    SELECT id, user_id, endpoint, p256dh, auth
    FROM push_subscriptions WHERE user_id = ${userId}::uuid AND endpoint = ${endpoint}
  `;
  const message = {
    title: "Đã bật thông báo",
    body: "Thiết bị này sẽ nhận tin từ Phủ Hách Hòa, kể cả khi bạn không mở web.",
    tag: "phh-welcome",
  };
  return deliver(devices, () => message, origin, key);
}

/** A staff announcement, to every device of every account that is not suspended. */
export async function pushNotice(title: string, body: string, origin: string): Promise<{ sent: number }> {
  const key = await pushKey();
  if (!key) return { sent: 0 };
  const devices = await phhDatabase().sql<Device>`
    SELECT s.id, s.user_id, s.endpoint, s.p256dh, s.auth
    FROM push_subscriptions s JOIN profiles p ON p.id = s.user_id WHERE NOT p.suspended
  `;
  const message = { ...noticePushText(title, body), tag: `phh-notice-${Date.now()}` };
  return deliver(devices, () => message, origin, key);
}

/** Notifies each player once about the quests still waiting for their answer. Safe to repeat. */
export async function pushPending(userIds: string[], origin: string): Promise<{ sent: number }> {
  const key = await pushKey();
  if (!key || userIds.length === 0) return { sent: 0 };
  // Marking first means two calls at once never notify the same player twice.
  const db = phhDatabase();
  const claimed = await db.sql<{ user_id: string; kind: string; title: string }>`
    WITH waiting AS (
      UPDATE quest_assignments SET push_sent_at = now()
      WHERE user_id = ANY(${userIds}::uuid[]) AND status = 'pending' AND push_sent_at IS NULL
      RETURNING user_id, quest_id
    )
    SELECT waiting.user_id, quests.kind, quests.title FROM waiting JOIN quests ON quests.id = waiting.quest_id
  `;
  const perUser = new Map<string, Array<{ kind: string; title: string }>>();
  for (const row of claimed) {
    perUser.set(row.user_id, [...(perUser.get(row.user_id) ?? []), row]);
  }
  if (perUser.size === 0) return { sent: 0 };

  const devices = await db.sql<Device>`
    SELECT id, user_id, endpoint, p256dh, auth
    FROM push_subscriptions WHERE user_id = ANY(${[...perUser.keys()]}::uuid[])
  `;
  return deliver(
    devices,
    (device) => ({ ...questPushText(perUser.get(device.user_id) ?? []), tag: "phh-quest" }),
    origin,
    key,
  );
}
