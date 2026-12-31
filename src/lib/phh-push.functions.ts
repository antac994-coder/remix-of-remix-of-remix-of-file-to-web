import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/** The public half of the app's push key, which a browser needs before it can subscribe. */
export const getPushPublicKey = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { readPushPublicKey } = await import("./phh-push.server");
    return { key: await readPushPublicKey() };
  });

// Sends the device notification for quests already assigned in the database. It can only announce
// what is waiting there, once per quest, and only staff who assign quests or approve players may ask.
export const pushPendingQuests = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ userIds: z.array(z.uuid()).min(1).max(20) }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: allowed, error } = await context.supabase.rpc("has_any_admin_perm", {
      _perms: ["quests:manage", "players:manage"],
    });
    if (error || allowed !== true) return { ok: false as const, sent: 0 };
    const { pushPending } = await import("./phh-push.server");
    const { sent } = await pushPending(data.userIds, new URL(getRequest().url).origin);
    return { ok: true as const, sent };
  });
