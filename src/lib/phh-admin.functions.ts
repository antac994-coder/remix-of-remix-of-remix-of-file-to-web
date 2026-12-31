import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Permanently removes a player's account. Only an admin who manages players may call it, and never on themselves.
export const deletePlayerAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ userId: z.uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    if (data.userId === context.userId) {
      return { ok: false as const, reason: "self" as const };
    }
    // The database decides: the caller must manage players, and only a full admin may remove
    // another admin's account.
    const { data: allowed, error } = await context.supabase.rpc("admin_can_delete_player", {
      _user_id: data.userId,
    });
    if (error || allowed !== true) {
      return { ok: false as const, reason: "forbidden" as const };
    }
    const { deleteAccount } = await import("./phh-accounts.server");
    if (!(await deleteAccount(data.userId))) {
      return { ok: false as const, reason: "failed" as const };
    }
    return { ok: true as const };
  });

// Creates the signed-in account's profile when the sign-in hook has not done so yet.
export const ensureOwnProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const email = context.claims["email"];
    const name = context.claims["name"];
    const { provisionProfile } = await import("./phh-accounts.server");
    await provisionProfile({
      id: context.userId,
      email: typeof email === "string" ? email : undefined,
      name: typeof name === "string" ? name : undefined,
    });
    return { ok: true as const };
  });
