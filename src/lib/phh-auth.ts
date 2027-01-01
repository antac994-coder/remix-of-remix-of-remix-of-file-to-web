import { AuthError, getUser } from "@netlify/identity";

export const accountSessionMessages = {
  migration_pending: "Hồ sơ cũ đang chờ chuyển dữ liệu. Tài khoản của bạn chưa được liên kết.",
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

export function identityErrorText(error: unknown, fallback: string): string {
  if (!(error instanceof AuthError)) return fallback;
  if (error.status === 429) return "Bạn thao tác quá nhanh. Hãy chờ rồi thử lại.";
  if (error.status === 401 || error.status === 400) return "Email hoặc mật khẩu chưa đúng, hoặc email chưa được xác nhận.";
  if (error.status === 422) return "Thông tin chưa hợp lệ hoặc email đã được dùng. Hãy kiểm tra email và mật khẩu.";
  if (error.status === 403) return "Chức năng này hiện chưa mở cho tài khoản của bạn.";
  return fallback;
}
