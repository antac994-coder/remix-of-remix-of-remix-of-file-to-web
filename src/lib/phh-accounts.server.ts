// Server-only account work that needs more than the signed-in user's own rights.
import { IdentityError } from "@lovableapis/identity";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import { getIdentity } from "./identity.server";

/** Creates the account's profile when it has none; an invited email becomes Siêu QTV. Safe to repeat. */
export async function provisionProfile(user: {
  id: string;
  email?: string | undefined;
  name?: string | undefined;
}): Promise<void> {
  const { error } = await supabaseAdmin.rpc("phh_provision_user", {
    _user_id: user.id,
    _email: user.email ?? "",
    _name: user.name ?? "",
  });
  if (error) throw new Error(`phh_provision_user failed: ${error.message}`);
}

/** Removes the sign-in account and everything the player owned. The caller has already been authorised. */
export async function deleteAccount(userId: string): Promise<boolean> {
  try {
    await getIdentity().deleteUser(userId);
  } catch (error) {
    // An account that is already gone still has its data removed below.
    if (!(error instanceof IdentityError && error.code === "NOT_FOUND")) {
      console.error("deleteAccount: could not delete the sign-in account", error);
      return false;
    }
  }
  const plans = await supabaseAdmin.from("architecture_plans").delete().eq("owner_id", userId);
  const history = await supabaseAdmin.from("phh_tqtp_history").delete().eq("user_id", userId);
  // Roles, quests and devices go with the profile.
  const profile = await supabaseAdmin.from("profiles").delete().eq("id", userId);
  const failed = plans.error ?? history.error ?? profile.error;
  if (failed) {
    console.error("deleteAccount: could not remove the player's data", failed.message);
    return false;
  }
  return true;
}
