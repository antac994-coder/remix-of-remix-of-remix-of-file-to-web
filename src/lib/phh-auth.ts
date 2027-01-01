import { createClient } from "@supabase/supabase-js";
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

export const authClient = createAuthClient();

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

export async function readPlayerSession(): Promise<Player | null> {
  const token = await playerAccessToken();
  const response = await fetch("/api/phh-session", {
    cache: "no-store",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  const result = await response.json() as { user?: Player | null; code?: string };
  if (!response.ok) {
    throw new Error((accountSessionMessages as Record<string, string>)[result.code ?? ""] ?? accountSessionMessages["unavailable"]);
  }
  return result.user ?? null;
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
