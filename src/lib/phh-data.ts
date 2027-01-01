import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { authClient } from "./phh-auth";

// The game's tables and functions live in Supabase; the browser talks to them
// directly with the signed-in user's token, and the database's own rules decide
// what each account may read or change.
function connect() {
  const SUPABASE_URL = import.meta.env["VITE_SUPABASE_URL"] || process.env["SUPABASE_URL"];
  const SUPABASE_PUBLISHABLE_KEY =
    import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Missing Supabase environment variables.");
  }
  return createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    accessToken: async () => (await authClient.auth.getSession()).data.session?.access_token ?? null,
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
