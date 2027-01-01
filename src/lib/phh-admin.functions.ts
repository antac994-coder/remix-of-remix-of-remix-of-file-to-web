import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requirePhhPlayer } from "./phh-auth-middleware";

// Admin permissions remain enforced by the original database function.
export const deletePlayerAccount = createServerFn({ method: "POST" })
  .middleware([requirePhhPlayer])
  .inputValidator((input) => z.object({ userId: z.uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    if (data.userId === context.userId) return { ok: false as const, reason: "self" as const };
    const { withPlayer } = await import("./phh-db.server");
    const allowed = await withPlayer(context.userId, async client => {
      const result = await client.query<{ allowed: boolean }>(
        "SELECT public.admin_can_delete_player($1) AS allowed",
        [data.userId],
      );
      return result.rows[0]?.allowed === true;
    });
    if (!allowed) return { ok: false as const, reason: "forbidden" as const };
    const { deleteAccount } = await import("./phh-accounts.server");
    if (!(await deleteAccount(data.userId))) return { ok: false as const, reason: "failed" as const };
    return { ok: true as const };
  });
