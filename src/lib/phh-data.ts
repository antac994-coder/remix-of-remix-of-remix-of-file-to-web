import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

let accessToken: string | null = null;

function connect() {
  // The existing query builder still describes the game's tables and functions.
  // Requests go to this site's server route, which checks the Supabase access token.
  return createClient<Database>(`${window.location.origin}/api/phh-data`, "phh-web", {
    accessToken: async () => accessToken,
  });
}

/** Keeps the data route's bearer token in step with the signed-in Supabase session. */
export function setPhhAccessToken(token: string | null): void {
  accessToken = token;
}

let client: ReturnType<typeof connect> | undefined;
export const phhData = new Proxy({} as ReturnType<typeof connect>, {
  get(_target, key) {
    const api = (client ??= connect());
    const value = Reflect.get(api, key);
    return typeof value === "function" ? value.bind(api) : value;
  },
});
