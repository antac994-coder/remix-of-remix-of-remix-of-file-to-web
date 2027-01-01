import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

import { requirePhhPlayer } from "./phh-auth-middleware";

async function staffMay(userId: string, permissions: string[]): Promise<boolean> {
  const { withPlayer } = await import("./phh-db.server");
  return withPlayer(userId, async (client) => {
    const result = await client.query<{ allowed: boolean }>(
      "SELECT public.has_any_admin_perm($1::text[]) AS allowed",
      [permissions],
    );
    return result.rows[0]?.allowed === true;
  });
}

/** The public half of the app's push key, which a browser needs before it can subscribe. */
export const getPushPublicKey = createServerFn({ method: "GET" })
  .middleware([requirePhhPlayer])
  .handler(async () => {
    const { readPushPublicKey } = await import("./phh-push.server");
    return { key: await readPushPublicKey() };
  });

// Sends the device notification for quests already assigned in the database. It can only announce
// what is waiting there, once per quest, and only staff who assign quests or approve players may ask.
export const pushPendingQuests = createServerFn({ method: "POST" })
  .middleware([requirePhhPlayer])
  .inputValidator((input) => z.object({ userIds: z.array(z.uuid()).min(1).max(20) }).parse(input))
  .handler(async ({ data, context }) => {
    const allowed = await staffMay(context.userId, ["quests:manage", "players:manage"]);
    if (!allowed) return { ok: false as const, sent: 0 };
    const { pushPending } = await import("./phh-push.server");
    const { sent } = await pushPending(data.userIds, new URL(getRequest().url).origin);
    return { ok: true as const, sent };
  });

/** Confirms a device its owner has just switched on, by sending it a real notification. */
export const sendWelcomePush = createServerFn({ method: "POST" })
  .middleware([requirePhhPlayer])
  .inputValidator((input) => z.object({ endpoint: z.string().min(1).max(2000) }).parse(input))
  .handler(async ({ data, context }) => {
    const { pushWelcome } = await import("./phh-push.server");
    return pushWelcome(context.userId, data.endpoint, new URL(getRequest().url).origin);
  });

/** Sends an announcement to every subscribed device; only staff who may post announcements. */
export const broadcastNotice = createServerFn({ method: "POST" })
  .middleware([requirePhhPlayer])
  .inputValidator((input) =>
    z.object({ title: z.string().trim().min(1).max(500), body: z.string().max(20_000) }).parse(input),
  )
  .handler(async ({ data, context }) => {
    if (!(await staffMay(context.userId, ["content:rules"]))) return { ok: false as const, sent: 0 };
    const { pushNotice } = await import("./phh-push.server");
    const { sent } = await pushNotice(data.title, data.body, new URL(getRequest().url).origin);
    return { ok: true as const, sent };
  });
