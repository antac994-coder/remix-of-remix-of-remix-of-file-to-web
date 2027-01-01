import { AuthError, getUser } from "@netlify/identity";

export const accountSessionMessages = {
  account_conflict: "Email này đã được liên kết với một tài khoản khác. Hãy liên hệ QTV.",
  account_disabled: "Tài khoản này đang bị khóa. Hãy liên hệ QTV.",
  unavailable: "Chưa tải được hồ sơ từ máy chủ. Hãy thử lại.",
} satisfies Record<string, string>;

type Player = { id: string; email: string };

export async function readPlayerSession(): Promise<Player | null> {
  // Starts the SDK's token refresh timer after a full page load.
  await getUser();
  const response = await fetch("/api/phh-session", { cache: "no-store" });
  const result = await response.json() as { user?: Player | null; code?: string };
  if (!response.ok) {
    throw new Error((accountSessionMessages as Record<string, string>)[result.code ?? ""] ?? accountSessionMessages["unavailable"]);
  }
  return result.user ?? null;
}

function identityErrorStatus(error: AuthError): unknown {
  // In the browser the SDK leaves the HTTP status on the original error.
  return error.status ?? (error.cause as { status?: unknown } | undefined)?.status;
}

/** True when Identity rejected the email and password themselves. */
export function isWrongPassword(error: unknown): boolean {
  return error instanceof AuthError && [400, 401].includes(Number(identityErrorStatus(error)));
}

export function identityErrorText(error: unknown, fallback: string): string {
  if (!(error instanceof AuthError)) return fallback;
  const status = identityErrorStatus(error);
  if (status === 429) return "Bạn thao tác quá nhanh. Hãy chờ rồi thử lại.";
  if (status === 401 || status === 400) return "Email hoặc mật khẩu chưa đúng.";
  if (status === 422) return "Thông tin chưa hợp lệ hoặc email đã được dùng. Hãy kiểm tra email và mật khẩu.";
  if (status === 403) return "Chức năng này hiện chưa mở cho tài khoản của bạn.";
  return fallback;
}
