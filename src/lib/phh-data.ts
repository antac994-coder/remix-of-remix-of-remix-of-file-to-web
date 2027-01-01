import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function connect() {
  // The existing query builder still describes the game's tables and functions.
  // Requests go to this site's Netlify backend with the verified Identity cookie.
  return createClient<Database>(`${window.location.origin}/api/phh-data`, "phh-web", {
    accessToken: async () => null,
  });
}

let client: ReturnType<typeof connect> | undefined;
export const phhData = new Proxy({} as ReturnType<typeof connect>, {
  get(_target, key) {
    const api = (client ??= connect());
    const value = Reflect.get(api, key);
    return typeof value === "function" ? value.bind(api) : value;
  },
});
