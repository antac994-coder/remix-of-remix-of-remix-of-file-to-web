import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { brokeredPreviewStorage } from "@/integrations/supabase/previewAuthStorage";

// The integration client sets `accessToken`, which makes supabase-js refuse every
// .auth call, so authentication goes through this dedicated client.
function createAuthClient() {
  const SUPABASE_URL = import.meta.env["VITE_SUPABASE_URL"] || process.env["SUPABASE_URL"];
  const SUPABASE_PUBLISHABLE_KEY =
    import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Missing Supabase environment variables for authentication.");
  }
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: brokeredPreviewStorage(),
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}

// Created lazily so server-side rendering of pages that merely import this
// module does not crash when the env vars are only present in the browser build.
let authClientInstance: SupabaseClient | undefined;
export const authClient = new Proxy({} as SupabaseClient, {
  get(_target, key) {
    const client = (authClientInstance ??= createAuthClient());
    const value = Reflect.get(client, key);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export const accountSessionMessages = {
  account_conflict: "Email này đã được liên kết với một tài khoản khác. Hãy liên hệ QTV.",
  account_disabled: "Tài khoản này đang bị khóa. Hãy liên hệ QTV.",
  unavailable: "Chưa tải được hồ sơ từ máy chủ. Hãy thử lại.",
} satisfies Record<string, string>;

type Player = { id: string; email: string };

/** The player's access token, refreshed by the Supabase SDK. */
export async function playerAccessToken(): Promise<string | undefined> {
  const { data } = await authClient.auth.getSession();
  return data.session?.access_token ?? undefined;
}

/**
 * Links the signed-in account to its player profile in the database (creating it
 * on first sign-in) and returns that profile, or null when signed out.
 */
export async function readPlayerSession(): Promise<Player | null> {
  const { data } = await authClient.auth.getSession();
  const session = data.session;
  if (!session) return null;
  const email = session.user.email ?? "";
  if (!email) throw new Error(accountSessionMessages["unavailable"]);
  const { data: linked, error } = await authClient.rpc("phh_link_account", {
    _email: email,
    _name: (session.user.user_metadata?.["full_name"] as string | undefined) ?? "",
  });
  if (error) throw new Error(accountSessionMessages["unavailable"]);
  const row = Array.isArray(linked) ? linked[0] : linked;
  const profileId = row?.out_profile_id as string | null | undefined;
  const code = row?.out_code as string | null | undefined;
  if (!profileId) {
    throw new Error(
      (accountSessionMessages as Record<string, string>)[code ?? ""] ?? accountSessionMessages["unavailable"],
    );
  }
  return { id: profileId, email };
}

type AuthFailure = { status?: number; message?: string; code?: string | number };

function authFailure(error: unknown): AuthFailure {
  if (error && typeof error === "object") {
    const e = error as { status?: unknown; code?: unknown; message?: unknown };
    return {
      status: typeof e.status === "number" ? e.status : Number(e.status ?? 0) || undefined,
      code: typeof e.code === "string" || typeof e.code === "number" ? e.code : undefined,
      message: typeof e.message === "string" ? e.message : undefined,
    };
  }
  return {};
}

/** True when the server rejected the email and password themselves. */
export function isWrongPassword(error: unknown): boolean {
  return [400, 401].includes(Number(authFailure(error).status));
}

export function identityErrorText(error: unknown, fallback: string): string {
  const failure = authFailure(error);
  const status = failure.status;
  const code = typeof failure.code === "string" ? failure.code : "";
  if (status === 429 || code === "over_request_rate_limit") return "Bạn thao tác quá nhanh. Hãy chờ rồi thử lại.";
  if (status === 401 || status === 400) return "Email hoặc mật khẩu chưa đúng.";
  if (status === 422 || code === "user_already_exists" || failure.message?.includes("already registered")) {
    return "Thông tin chưa hợp lệ hoặc email đã được dùng. Hãy kiểm tra email và mật khẩu.";
  }
  if (status === 403) return "Chức năng này hiện chưa mở cho tài khoản của bạn.";
  return fallback;
}
