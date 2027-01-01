// Sends the "new quest" device notification. The caller has already been authorised.
import { phhDatabase } from "./phh-db.server";

import { questPushText } from "./phh-quest-rules";
import { sendPush, toBase64Url, vapidKeyFromSeed } from "./web-push.server";

const PARALLEL = 5;

async function pushKey(): Promise<{ secret: Uint8Array; publicKey: Uint8Array } | null> {
  const seed = process.env["PHH_PUSH_KEY_SEED"];
  if (!seed) {
    console.error("[phh-push] PHH_PUSH_KEY_SEED is not set");
    return null;
  }
  return vapidKeyFromSeed(seed);
}

export async function readPushPublicKey(): Promise<string | null> {
  const key = await pushKey();
  return key ? toBase64Url(key.publicKey) : null;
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

  const devices = await db.sql<{ id: string; user_id: string; endpoint: string; p256dh: string; auth: string }>`
    SELECT id, user_id, endpoint, p256dh, auth
    FROM push_subscriptions WHERE user_id = ANY(${[...perUser.keys()]}::uuid[])
  `;
  const subject = origin.startsWith("https://") ? origin : "https://phuhachhoaa.netlify.app";
  const gone: string[] = [];
  let sent = 0;
  for (let i = 0; i < devices.length; i += PARALLEL) {
    await Promise.all(
      devices.slice(i, i + PARALLEL).map(async (device) => {
        const message = JSON.stringify(questPushText(perUser.get(device.user_id) ?? []));
        const outcome = await sendPush(device, message, subject, key);
        if (outcome === "sent") sent += 1;
        if (outcome === "gone") gone.push(device.id);
      }),
    );
  }
  if (gone.length) {
    await db.sql`DELETE FROM push_subscriptions WHERE id = ANY(${gone}::uuid[])`;
  }
  return { sent };
}
