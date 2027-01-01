import { AuthError, getUser } from "@netlify/identity";

export const accountSessionMessages = {
  migration_pending: "Hồ sơ cũ đang chờ chuyển dữ liệu. Tài khoản của bạn chưa được liên kết.",
  registration_closed: "Đăng ký hồ sơ người chơi mở sau khi chuyển xong dữ liệu cũ.",
  email_unverified: "Hãy xác nhận địa chỉ email trước khi đăng nhập.",
  account_conflict: "Email này đã được liên kết với một tài khoản khác. Hãy liên hệ QTV.",
  account_disabled: "Tài khoản này đang bị khóa. Hãy liên hệ QTV.",
  unavailable: "Chưa tải được hồ sơ từ máy chủ. Hãy thử lại.",
} satisfies Record<string, string>;

type Player = { id: string; email: string };

export type PlayerSession = { user: Player | null; migrationReady: boolean };

export async function readPlayerState(): Promise<PlayerSession> {
  // Starts the SDK's token refresh timer after a full page load.
  await getUser();
  const response = await fetch("/api/phh-session", { cache: "no-store" });
  const result = await response.json() as { user?: Player | null; migrationReady?: boolean; code?: string };
  if (!response.ok) {
    throw new Error((accountSessionMessages as Record<string, string>)[result.code ?? ""] ?? accountSessionMessages["unavailable"]);
  }
  return { user: result.user ?? null, migrationReady: result.migrationReady === true };
}

export async function readPlayerSession(): Promise<Player | null> {
  return (await readPlayerState()).user;
}

/** Whether this address may create an account now; null when the server could not answer. */
export async function registrationOpen(email: string): Promise<boolean | null> {
  try {
    const response = await fetch("/api/phh-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!response.ok) return null;
    return ((await response.json()) as { open?: boolean }).open === true;
  } catch {
    return null;
  }
}

export function identityErrorText(error: unknown, fallback: string): string {
  if (!(error instanceof AuthError)) return fallback;
  // In the browser the SDK leaves the HTTP status on the original error.
  const cause = error.cause as { status?: unknown } | undefined;
  const status = error.status ?? cause?.status;
  if (status === 429) return "Bạn thao tác quá nhanh. Hãy chờ rồi thử lại.";
  if (status === 401 || status === 400) return "Email hoặc mật khẩu chưa đúng, hoặc email chưa được xác nhận.";
  if (status === 422) return "Thông tin chưa hợp lệ hoặc email đã được dùng. Hãy kiểm tra email và mật khẩu.";
  if (status === 403) return "Chức năng này hiện chưa mở cho tài khoản của bạn.";
  return fallback;
}
