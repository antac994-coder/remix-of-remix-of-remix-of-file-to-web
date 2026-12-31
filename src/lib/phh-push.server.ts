// Sends the "new quest" device notification. The caller has already been authorised.
import { supabaseAdmin } from "@/integrations/supabase/client.server";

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
  const claimed = await supabaseAdmin
    .from("quest_assignments")
    .update({ push_sent_at: new Date().toISOString() })
    .in("user_id", userIds)
    .eq("status", "pending")
    .is("push_sent_at", null)
    .select("user_id, quests(kind, title)");
  if (claimed.error) throw new Error(`could not read waiting quests: ${claimed.error.message}`);

  const perUser = new Map<string, Array<{ kind: string; title: string }>>();
  for (const row of claimed.data) {
    if (!row.quests) continue;
    perUser.set(row.user_id, [...(perUser.get(row.user_id) ?? []), row.quests]);
  }
  if (perUser.size === 0) return { sent: 0 };

  const devices = await supabaseAdmin
    .from("push_subscriptions")
    .select("id, user_id, endpoint, p256dh, auth")
    .in("user_id", [...perUser.keys()]);
  if (devices.error) throw new Error(`could not read devices: ${devices.error.message}`);

  const subject = origin.startsWith("https://") ? origin : "https://lovable.app";
  const gone: string[] = [];
  let sent = 0;
  for (let i = 0; i < devices.data.length; i += PARALLEL) {
    await Promise.all(
      devices.data.slice(i, i + PARALLEL).map(async (device) => {
        const message = JSON.stringify(questPushText(perUser.get(device.user_id) ?? []));
        const outcome = await sendPush(device, message, subject, key);
        if (outcome === "sent") sent += 1;
        if (outcome === "gone") gone.push(device.id);
      }),
    );
  }
  if (gone.length) {
    const removed = await supabaseAdmin.from("push_subscriptions").delete().in("id", gone);
    if (removed.error) console.error("[phh-push] could not drop old devices", removed.error.message);
  }
  return { sent };
}
