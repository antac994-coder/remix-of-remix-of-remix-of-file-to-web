// Bridge between the ported Phủ Hách Hòa page and Netlify.
//
// The page scripts (public/phh/app-*.js) read and write a handful of localStorage documents
// synchronously. Before they start, this module fills those documents from the database for
// the signed-in user; afterwards it watches their writes and saves each change back. What a
// user may read or change is enforced by the database's access rules, never by this file.
import { fetchArchOverview, type ArchOverviewEntry } from "./phh-arch";
import {
  accountSessionMessages,
  identityErrorText,
  isWrongPassword,
  playerAccessToken,
  readPlayerSession,
} from "./phh-auth";
import { supabase as supabaseClient } from "@/integrations/supabase/client";
import { phhData as supabase, setPhhAccessToken } from "./phh-data";
import type { Json } from "@/integrations/supabase/types";

import { deletePlayerAccount } from "./phh-admin.functions";
import type { MyQuest } from "./phh-quest-rules";
import {
  announceNotice,
  enablePush,
  pushState,
  questAdmin,
  questFailureText,
  questsSnapshot,
  releasePush,
  type PushState,
  type QuestAdminApi,
} from "./phh-quests";
import {
  USERNAME_PATTERN,
  accountToDoc,
  adminCan,
  adminEntryId,
  isUuid,
  mergeAdminState,
  newLogEntries,
  normalizeUsername,
  bankFailureReason,
  matVongFailureReason,
  rouletteFailureReason,
  profileToAccount,
  splitAdminState,
  type AdminMember,
  type BankFailure,
  type MatVongFailure,
  type RouletteFailure,
  type JsonObject,
  type ProfileRow,
  accountsToDelete,
} from "./phh-sync";

const KEYS = {
  accounts: "phh_player_accounts_v1",
  playerSession: "phh_player_session_v1",
  adminState: "phh_admin_state_v1",
  adminSession: "phh_admin_session_v1",
  clanBank: "phh_clan_bank_v1",
  lotMarket: "phh_lot_market_v1",
  matVong: "phh_matvong_player_v1",
} as const;
const WATCHED: ReadonlySet<string> = new Set([
  KEYS.accounts,
  KEYS.adminState,
  KEYS.clanBank,
  KEYS.lotMarket,
  KEYS.matVong,
]);
type StoredJson = NonNullable<Json>;

const DEMO_ACCOUNT_ID = "plr_demo";
const OPEN_TAB_KEY = "phh_open_tab";
const NOTICE_KEY = "phh_cloud_notice";
const PAGE_SIZE = 1000;
const SAVE_DELAY_MS = 300;
const APPROVAL_CHECK_MS = 8000;

type AuthFailure = { ok: false; reason: "aborted" } | { ok: false; reason: "failed"; message?: string };
type SignInResult = { ok: true } | AuthFailure;
type SignUpResult =
  | { ok: true }
  | AuthFailure
  | { ok: false; reason: "bad_username" | "username_taken" };
type AdminFailure =
  | "not_found"
  | "self"
  | "not_allowed"
  | "bad_role"
  | "bad_permission"
  | "failed";
type AdminGrantResult = { ok: true; userId: string } | { ok: false; reason: AdminFailure };
type AdminResult = { ok: true } | { ok: false; reason: AdminFailure };

/** Admin rights are granted and checked by the database; the page only asks for changes. */
export interface PhhAdminApi {
  grant(input: {
    username: string;
    displayName: string;
    role: string;
    permissions: string[];
  }): Promise<AdminGrantResult>;
  update(userId: string, role: string, permissions: string[]): Promise<AdminResult>;
  setActive(userId: string, active: boolean): Promise<AdminResult>;
  remove(userId: string): Promise<AdminResult>;
  /** Brings in accounts other people created or changed; `idle` is asked again right before writing. */
  refreshPlayers(idle: () => boolean): Promise<boolean>;
}
const RULE_ACTIONS = [
  "dhc_hire",
  "dhc_transfer",
  "cgc_claim_merit",
  "clan_claim_merit",
  "clan_voucher_give",
  "clan_guard_assign",
  "matvong_score_case",
  "guard_lend",
  "guard_recall",
  "item_send",
  "item_offer_close",
  "item_to_clan",
  "clan_item_request",
  "clan_item_decide",
  "deed_transfer",
] as const;
type RuleAction = (typeof RULE_ACTIONS)[number];
const RULE_QUERIES = [
  "dhc_board",
  "dhc_decide",
  "dhc_use",
  "cgc_roster",
  "cgc_set_rite",
  "cgc_adjust_merit",
  "cgc_use_voucher",
  "scene_list",
  "scene_register",
  "scene_cancel",
  "item_offers",
  "case_list",
  "case_save",
] as const;
type RuleQuery = (typeof RULE_QUERIES)[number];

type BankResult = { ok: true } | { ok: false; reason: BankFailure };

/** Money changes are computed by the database; the page only asks for them. */
export interface PhhBankApi {
  clanDeposit(clanId: string, amount: number, note: string): Promise<BankResult>;
  /** A member's request on the fund; it waits for the head or the appointed manager. An approved "withdraw" pays into the requester's wallet. */
  clanRequest(
    clanId: string,
    input: { kind: "add" | "sub" | "withdraw"; amount: number; item: string; category?: string; vendor?: string; note?: string },
  ): Promise<BankResult>;
  /** The head, the appointed manager or an admin approves or rejects a pending request. */
  clanDecide(clanId: string, invoiceId: string, approve: boolean, note: string): Promise<BankResult>;
  /** The head, the appointed manager or an admin adds to or takes from the fund directly. */
  clanAdjust(clanId: string, mode: "add" | "sub", amount: number, note: string): Promise<BankResult>;
  offering(action: "buy" | "offer" | "remove" | "sell", name: string): Promise<BankResult>;
  transfer(username: string, amount: number, note: string): Promise<BankResult>;
  /** Hires guards; with `family` the clan fund pays the HB part after its manager approves. */
  hire(unit: string, quantity: number, family: boolean, note: string): Promise<BankResult>;
}

/** Rules the database decides: assassins, clan guards, merit rewards, scene bookings, case scoring. */
export interface PhhRulesApi {
  /** A change to the caller's wallet, clan or the shared staff document; the page is refreshed from the answer. */
  run(name: RuleAction, args?: Record<string, unknown>): Promise<BankResult>;
  /** A list or a staff action that returns its own answer; null when refused. */
  ask(name: RuleQuery, args?: Record<string, unknown>): Promise<{ ok: true; data: unknown } | { ok: false; reason: BankFailure }>;
}

/** Land orders are checked and priced by the database; the page only sends the request. */
export interface PhhMarketApi {
  submitOrder(input: {
    lotId: string;
    buyerType: string;
    buyerName: string;
    clanId: string;
    representativeName: string;
    paymentSource: string;
    note: string;
  }): Promise<BankResult>;
  cancelOrder(orderId: string): Promise<BankResult>;
}

export interface PhhRouletteApi {
  /** Only the matching rate administrator receives each private setting. */
  settings: {
    mvRates: { normal: number; overstep: number } | null;
    tqtpWeights: number[] | null;
  };
  /** The signed-in player's newest results; anonymous spins remain on this page only. */
  history: Array<{ slotIndex: number; createdAt: string }>;
  refreshSettings(): Promise<boolean>;
  testMvSpin(overstep: boolean): Promise<boolean | null>;
  spinTqtp(): Promise<number | null>;
  grantSpins(username: string, delta: number): Promise<number | null>;
  clearTqtpHistory(): Promise<boolean>;
  setMvRates(normal: number, overstep: number): Promise<boolean>;
  resetMvRates(): Promise<boolean>;
  setTqtpWeights(weights: number[]): Promise<boolean>;
  resetTqtpWeights(): Promise<boolean>;
  spinMatVongAdmin(rumorId: string): Promise<{ won: boolean; result: string } | null>;
  spinMtadAdmin(orderId: string): Promise<{ won: boolean; result: string } | null>;
}

export interface PhhMatVongApi {
  /** The base clue set, for staff only; empty for everyone else. */
  vault: JsonObject[];
  /** Draws boxes for a keyword and returns their labels. */
  offerClues(input: { kw: string; lvl: string; reason: string }): Promise<string[] | null>;
  /** Opens one box (from 1) of the last draw, paying its orders. */
  openClue(box: number): Promise<JsonObject | null>;
  clearHistory(): Promise<boolean>;
  submitTrace(input: { action: string; level: string; target: string; count: number; reason: string }): Promise<boolean>;
  submitRumor(input: { scope: string; content: string; overstep: boolean }): Promise<boolean>;
  investigateRumor(rumorId: string): Promise<{ code: string; result: string; won: boolean; costHK: number } | null>;
  submitDeduction(input: { caseId: string; link: string; clues: string; content: string }): Promise<boolean>;
  adminGetTokens(userId: string): Promise<number | null>;
  adminSetTokens(userId: string, tokens: number): Promise<number | null>;
}

/** Quests and hidden hints; rewards are paid once by the database when staff mark one complete. */
export interface PhhQuestsApi {
  mine(): readonly MyQuest[];
  push: {
    state(): Promise<PushState>;
    enable(): Promise<PushState | "failed">;
    disable(): Promise<void>;
    /** Staff only: sends an announcement to every subscribed device; null when it could not. */
    announce(title: string, body: string): Promise<number | null>;
  };
  admin: Omit<QuestAdminApi, "randomHint" | "announce"> & {
    complete(assignmentId: string): Promise<{ ok: true; rewardHK: number } | { ok: false; message: string }>;
    /** After an approval: saves it, optionally draws a hint, then notifies the player's devices. */
    afterApprove(
      playerId: string,
      withHint: boolean,
    ): Promise<{ ok: true; hint: "sent" | "none" | "skipped" } | { ok: false; message: string }>;
  };
}

export interface PhhCloudApi {
  ready: boolean;
  /** The signed-in, approved account; null for visitors and accounts awaiting approval. */
  user: { id: string; email: string; username: string } | null;
  isAdmin: boolean;
  /** Set while the signed-in account still waits for an admin's approval. */
  pending: { username: string; email: string } | null;
  /** True while the signed-in account has not sent its character sheet (still on its automatic username). */
  needsProfile: boolean;
  /** Opens the sign-in screen. */
  signIn(credentials?: { email: string; password: string }): Promise<SignInResult>;
  requestRecovery(email: string): Promise<SignInResult>;
  setPassword(password: string): Promise<SignInResult>;
  recovering: boolean;
  /** Sends the character sheet; a signed-out visitor creates the account on the sign-up screen first. */
  signUp(input: {
    username: string;
    profile: Record<string, string>;
    avatarData?: string;
    email?: string;
    password?: string;
  }): Promise<SignUpResult>;
  signOut(): Promise<void>;
  /** Changes the signed-in account's password after checking the current one. */
  changePassword(current: string, next: string): Promise<SignInResult>;
  /** null when the check itself failed. */
  usernameAvailable(username: string): Promise<boolean | null>;
  /** True when the signed-in admin holds this permission on the server. */
  can(permission: string): boolean;
  admin: PhhAdminApi;
  flush(): Promise<void>;
  bank: PhhBankApi;
  rules: PhhRulesApi;
  market: PhhMarketApi;
  roulette: PhhRouletteApi;
  matvong: PhhMatVongApi;
  quests: PhhQuestsApi;
  /** Architecture plans (Doanh tạo kiến trúc) this account can open, for the Nơi Ngụ screen. */
  arch: { overview(): Promise<ArchOverviewEntry[]> };
}

declare global {
  interface Window {
    PHH_CLOUD?: PhhCloudApi;
    showToast?: (message: string) => void;
    switchTab?: (tab: string) => void;
    PHH_SYNC_ADMIN_CALCS?: () => void;
    PHH_RELOAD_ACCOUNT?: () => void;
    PHH_RELOAD_BANK?: () => void;
    PHH_LOT_MARKET?: { reload?: () => void };
  }
}

// ---------- state ----------
let booted = false;
let reloading = false;
let userId: string | null = null;
/** The account of the session this page loaded with, approved or not; undefined until loaded. */
let sessionUserId: string | null | undefined;
let isAdmin = false;
/** The signed-in admin's role and permissions as stored on the server. */
let member: AdminMember | null = null;
/** True once the signed-in account may save data (approved, or an admin). */
let active = false;

const profileVersion = new Map<string, number>();
/** True when the page's account list is older than what the server sent; lasts until a reload. */
let accountsStale = false;
const profileSynced = new Map<string, string>();
const clanVersion = new Map<string, number>();
const clanSynced = new Map<string, string>();
const siteVersion = new Map<string, number>();
let sharedAdminData: JsonObject = {};
let sharedAdminJson = "{}";
let lotMarketJson = "";
/** The newest audit entry already on the server, as the page holds it. */
let savedTopLog: string | null = null;
let savedLogCount = 0;
let extrasJson = "";
const rouletteSettings: PhhRouletteApi["settings"] = { mvRates: null, tqtpWeights: null };
/** Number of prizes on the Thiên Quan Tứ Phúc wheel; the database holds the same list. */
const TQTP_PRIZES = 31;
const tqtpHistory: PhhRouletteApi["history"] = [];

const pendingNotices: string[] = [];
const timers = new Map<string, ReturnType<typeof setTimeout>>();
let chain: Promise<void> = Promise.resolve();

let rawSetItem: (key: string, value: string) => void = () => {};
let rawRemoveItem: (key: string) => void = () => {};

// ---------- small helpers ----------
function asObject(value: unknown): JsonObject {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonObject) : {};
}

function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}

function writeLocal(key: string, value: unknown): boolean {
  try {
    rawSetItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("[phh-cloud] could not write", key, error);
    return false;
  }
}

/**
 * Puts the server's account list into the page's storage. When the browser refuses it (storage
 * full), the page keeps an older list, so nothing from that list may be saved back.
 */
function writeAccounts(accounts: JsonObject[]): void {
  if (writeLocal(KEYS.accounts, accounts)) return;
  if (accountsStale) return;
  accountsStale = true;
  notify(
    "Bộ nhớ trình duyệt đầy nên danh sách tài khoản trên máy này chưa được cập nhật. Thay đổi về tài khoản sẽ không được lưu cho tới khi bạn dọn bộ nhớ trình duyệt rồi tải lại trang.",
  );
}

function can(permission: string): boolean {
  return active && isAdmin && adminCan(member, permission);
}

function adminFailure(message: string): AdminFailure {
  if (message.includes("user_not_found")) return "not_found";
  if (message.includes("cannot_change_self")) return "self";
  if (message.includes("not_allowed")) return "not_allowed";
  if (message.includes("bad_role")) return "bad_role";
  if (message.includes("bad_permission")) return "bad_permission";
  console.error("[phh-cloud] admin change failed", message);
  return "failed";
}

function notify(message: string): void {
  if (typeof window.showToast === "function") window.showToast(message);
  else pendingNotices.push(message);
}

function reloadSoon(delayMs = 0): void {
  if (reloading) return;
  reloading = true;
  window.setTimeout(() => window.location.reload(), delayMs);
}

function conflict(): void {
  if (reloading) return;
  notify("Dữ liệu vừa được thay đổi ở nơi khác hoặc bạn không có quyền sửa. Đang tải lại bản mới nhất…");
  reloadSoon(1800);
}

function saveFailed(error: unknown): void {
  console.error("[phh-cloud] save failed", error);
  notify("Chưa lưu được thay đổi lên máy chủ. Hãy kiểm tra kết nối rồi thử lại.");
}

function notifyRouletteFailure(message: string): void {
  const reason: RouletteFailure = rouletteFailureReason(message);
  if (reason === "failed") console.error("[phh-cloud] roulette operation failed", message);
  const labels: Record<RouletteFailure, string> = {
    not_allowed: "Tài khoản không có quyền thực hiện thao tác này.",
    bad_rates: "Tỷ lệ quay không hợp lệ.",
    bad_weights: "Bảng trọng số phải có đủ 31 mức thưởng và tổng lớn hơn 0.",
    unknown_target: "Không tìm thấy mục cần quay.",
    no_spins: "Bạn đã hết lượt quay. QTV cấp lượt từ các hoạt động sự kiện.",
    user_not_found: "Không tìm thấy tài khoản này.",
    bad_amount: "Số lượt không hợp lệ.",
    state_missing: "Dữ liệu vòng quay chưa sẵn sàng trên máy chủ.",
    failed: "Chưa thực hiện được vòng quay. Hãy thử lại.",
  };
  notify(labels[reason]);
}

function notifyMatVongFailure(message: string): void {
  const reason: MatVongFailure = matVongFailureReason(message);
  if (reason === "failed") console.error("[phh-cloud] Mật Vọng operation failed", message);
  const labels: Record<MatVongFailure, string> = {
    not_allowed: "Hãy đăng nhập bằng tài khoản người chơi đã được duyệt.",
    bad_entry: "Thông tin gửi lên chưa đầy đủ hoặc quá dài.",
    main_route_only: "Chỉ người chơi Chính tuyến dùng được tính năng này.",
    bad_link: "Đường dẫn bài tổng hợp manh mối chưa đúng, cần bắt đầu bằng https://.",
    case_closed: "Vụ án này đã đóng hoặc chưa mở.",
    case_quota: "Bạn đã nộp đủ 2 bài suy luận cho vụ án này.",
    no_clue: "Không còn manh mối phù hợp. Hãy thử từ khóa hoặc bậc khác.",
    clue_full: "Manh mối này đã đủ người tiếp cận. Hãy rút lại hộp khác.",
    bad_level: "Bậc điều tra không hợp lệ.",
    bad_amount: "Số lượng vượt giới hạn cho phép.",
    bad_scope: "Phạm vi tin đồn không hợp lệ.",
    quota_exhausted: "Bạn đã dùng hết lượt Mật Vọng của tuần này.",
    insufficient_hk: "Ví của bạn không đủ Hòa Kim.",
    insufficient_tokens: "Bạn không còn đủ lệnh Mật Vọng.",
    unknown_rumor: "Không tìm thấy tin đồn này.",
    rumor_not_approved: "Tin đồn cần được QTV duyệt trước khi điều tra.",
    state_missing: "Dữ liệu Mật Vọng chưa sẵn sàng trên máy chủ.",
    user_not_found: "Không tìm thấy tài khoản người chơi.",
    bad_player_state: "Hồ sơ Mật Vọng không hợp lệ; hãy tải lại trang.",
    failed: "Chưa thực hiện được thao tác Mật Vọng. Hãy thử lại.",
  };
  notify(labels[reason]);
}

async function fetchAllProfiles(): Promise<Array<ProfileRow & { extras: Json; version: number }>> {
  const rows: Array<ProfileRow & { extras: Json; version: number }> = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, username, data, extras, suspended, approved, version")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
}

async function fetchAllClans(): Promise<Array<{ id: string; data: Json; version: number }>> {
  const rows: Array<{ id: string; data: Json; version: number }> = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("clans")
      .select("id, data, version")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
}

const AUTO_USERNAME = /^user_[0-9a-f]{16}$/;
const PENDING_REGISTRATION_KEY = "phh_pending_registration";

interface PendingRegistration {
  email: string;
  username: string;
  profile: Record<string, string>;
}

/** The character sheet a visitor filled in before creating the account on the hosted page. */
function readPendingRegistration(): PendingRegistration | null {
  try {
    const raw = window.localStorage.getItem(PENDING_REGISTRATION_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return null;
    const { username, profile, email } = value as { username?: unknown; profile?: unknown; email?: unknown };
    if (typeof username !== "string" || typeof email !== "string" || typeof profile !== "object" || profile === null) return null;
    const fields: Record<string, string> = {};
    for (const [key, field] of Object.entries(profile)) {
      if (typeof field === "string") fields[key] = field;
    }
    return { username, profile: fields, email };
  } catch {
    return null;
  }
}

async function fetchOwnProfile(
  id: string,
): Promise<(ProfileRow & { extras: Json; version: number }) | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, data, extras, suspended, approved, version")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

/** The account this page loaded with; undefined until the first load has finished. */
export function phhSessionUserId(): string | null | undefined {
  return sessionUserId;
}

// ---------- loading ----------
async function load(): Promise<void> {
  const api = window.PHH_CLOUD;
  if (!api) return;

  setPhhAccessToken(await playerAccessToken() ?? null);
  let authUser: { id: string; email?: string | undefined } | null = api.recovering ? null : await readPlayerSession();
  sessionUserId = authUser?.id ?? null;

  const sitePromise = supabase.from("site_states").select("key, data, version");
  let own: (ProfileRow & { extras: Json; version: number }) | null = null;
  if (authUser) {
    const [roles, profile] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", authUser.id),
      supabase
        .from("profiles")
        .select("id, username, data, extras, suspended, approved, version")
        .eq("id", authUser.id)
        .maybeSingle(),
    ]);
    if (roles.error) throw roles.error;
    if (profile.error) throw profile.error;
    const roleRows = roles.data;
    own = profile.data;
    if (!own) throw new Error("Chưa tìm thấy hồ sơ đã liên kết.");
    if (own && AUTO_USERNAME.test(own.username)) {
      const saved = readPendingRegistration();
      if (saved && saved.email === authUser.email) {
        const sent = await supabase.rpc("profile_register", {
          _username: saved.username,
          _meta: saved.profile,
        });
        rawRemoveItem(PENDING_REGISTRATION_KEY);
        if (!sent.error) {
          own = await fetchOwnProfile(authUser.id);
        } else if (sent.error.message.includes("username_taken")) {
          pendingNotices.push(
            `Tên đăng nhập "${saved.username}" đã có người dùng. Hãy chọn tên khác rồi gửi lại hồ sơ.`,
          );
        } else {
          console.error("[phh-cloud] could not send the saved registration", sent.error.message);
          pendingNotices.push("Chưa gửi được hồ sơ đã điền. Hãy điền và gửi lại hồ sơ.");
        }
      }
    }
    member = null;
    if (roleRows.some((row) => row.role === "admin")) {
      const mine = await supabase
        .from("admin_members")
        .select("role_name, permissions, active")
        .eq("user_id", authUser.id)
        .maybeSingle();
      if (mine.error) throw mine.error;
      if (mine.data) {
        member = {
          role: mine.data.role_name,
          permissions: mine.data.permissions,
          active: mine.data.active,
        };
      }
    }
    isAdmin = Boolean(member?.active);
    if (!own) {
      authUser = null;
    } else if (own.suspended && !isAdmin) {
      pendingNotices.push("Tài khoản này đang bị quản trị viên tạm khóa.");
      authUser = null;
      own = null;
    } else if (!own.approved && !isAdmin) {
      api.pending = { username: own.username, email: authUser.email ?? "" };
    }
  }
  if (own?.approved && !own.suspended) {
    // Newcomer's gift and weekly stipend; the database decides what is due.
    const credited = await supabase.rpc("bank_auto_credit");
    if (credited.error) console.error("[phh-cloud] auto credit failed", credited.error.message);
    else if (credited.data) own = await fetchOwnProfile(own.id);
  }
  api.needsProfile = Boolean(authUser && own && AUTO_USERNAME.test(own.username));
  if (!authUser) {
    isAdmin = false;
    member = null;
  }
  active = Boolean(authUser && own && !api.pending);
  userId = authUser?.id ?? null;
  api.isAdmin = active && isAdmin;
  api.user =
    active && authUser && own
      ? { id: authUser.id, email: authUser.email ?? "", username: own.username }
      : null;

  if (active && userId) {
    const { data: history, error } = await supabase
      .from("phh_tqtp_history")
      .select("slot_index, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) console.error("[phh-cloud] could not load TQTP history", error.message);
    else {
      tqtpHistory.splice(
        0,
        tqtpHistory.length,
        ...history
          .filter((row) => row.slot_index >= 0 && row.slot_index < TQTP_PRIZES)
          .map((row) => ({ slotIndex: row.slot_index, createdAt: row.created_at })),
      );
    }
  }
  if (active && isAdmin && (can("matvong:rates") || can("cgc:rates"))) {
    await api.roulette.refreshSettings();
  }

  if (active && isAdmin) {
    const vault = await supabase.rpc("matvong_clue_vault");
    if (Array.isArray(vault.data)) api.matvong.vault = vault.data.map(asObject);
  }

  const site = await sitePromise;
  if (site.error) throw site.error;
  let lotMarket: JsonObject | null = null;
  for (const row of site.data) {
    siteVersion.set(row.key, row.version);
    if (row.key === "admin_state") sharedAdminData = asObject(row.data);
    if (row.key === "lot_market") lotMarket = asObject(row.data);
  }
  if (!siteVersion.has("admin_state")) {
    // Visitors and players get only the public parts plus their own entries.
    const view = await supabase.rpc("site_admin_state_read");
    if (view.error) throw view.error;
    const envelope = asObject(view.data);
    const version = envelope["version"];
    if (typeof version === "number") {
      sharedAdminData = asObject(envelope["data"]);
      siteVersion.set("admin_state", version);
    }
  }
  sharedAdminJson = JSON.stringify(sharedAdminData);

  // Player accounts: an admin sees everyone, a player only themselves, a visitor only the demo.
  const previous = readJson(KEYS.accounts);
  const demo = Array.isArray(previous)
    ? previous.find((entry) => asObject(entry)["id"] === DEMO_ACCOUNT_ID)
    : undefined;
  const accounts: JsonObject[] = [];
  if (active && own) {
    const rows = isAdmin ? await fetchAllProfiles() : [own];
    const ownId = own.id;
    rows.sort((a, b) => Number(b.id === ownId) - Number(a.id === ownId));
    for (const row of rows) {
      const account = profileToAccount(row);
      profileVersion.set(row.id, row.version);
      profileSynced.set(row.id, accountSnapshot(account));
      if (row.id === ownId) {
        extrasJson = JSON.stringify(asObject(row.extras));
        const avatarKey = `phh_pending_avatar_${row.username}`;
        const avatar = window.localStorage.getItem(avatarKey);
        if (avatar && !account["avatarData"]) account["avatarData"] = avatar;
        if (avatar) rawRemoveItem(avatarKey);
      }
      accounts.push(account);
    }
  }
  if (demo) accounts.push(asObject(demo));
  writeAccounts(accounts);
  if (active && own) rawSetItem(KEYS.playerSession, own.id);
  else if (!(demo && window.localStorage.getItem(KEYS.playerSession) === DEMO_ACCOUNT_ID)) {
    rawRemoveItem(KEYS.playerSession);
  }

  // Admin document: the shared part for everyone; the roster and the audit log come from
  // the server for admins only, the log only for those allowed to read it.
  let adminEntryActive = false;
  if (active && isAdmin && own) {
    const rosterRows = await supabase.rpc("admin_roster");
    if (rosterRows.error) throw rosterRows.error;
    const roster = rosterRows.data.map((row) => ({
      id: adminEntryId(row.user_id),
      username: row.username,
      displayName: row.display_name || row.username,
      role: row.role_name,
      active: row.active,
      permissions: row.permissions,
      createdAt: new Date(row.created_at).toLocaleString("vi-VN", { hour12: false }),
    }));
    adminEntryActive = roster.some((entry) => entry.id === adminEntryId(own.id) && entry.active);
    let logs: unknown[] = [];
    if (can("system:logs")) {
      const restricted = await supabase
        .from("admin_private_states")
        .select("data")
        .eq("key", "main")
        .maybeSingle();
      if (restricted.error) throw restricted.error;
      const stored = asObject(restricted.data?.data)["logs"];
      if (Array.isArray(stored)) logs = stored;
    }
    savedTopLog = logs.length ? JSON.stringify(logs[0]) : null;
    savedLogCount = logs.length;
    writeLocal(KEYS.adminState, { ...sharedAdminData, accounts: roster, logs });
  } else {
    writeLocal(KEYS.adminState, sharedAdminData);
  }
  for (const storage of [window.sessionStorage, window.localStorage]) {
    if (adminEntryActive && own) storage.setItem(KEYS.adminSession, adminEntryId(own.id));
    else storage.removeItem(KEYS.adminSession);
  }

  // Clan bank: only the clans this account may see; visitors keep the built-in sample.
  if (active) {
    const clans = await fetchAllClans();
    for (const row of clans) {
      clanVersion.set(row.id, row.version);
      clanSynced.set(row.id, JSON.stringify(row.data));
    }
    if (clans.length) writeLocal(KEYS.clanBank, { clans: clans.map((row) => row.data) });
    else rawRemoveItem(KEYS.clanBank);
  } else {
    rawRemoveItem(KEYS.clanBank);
  }

  if (lotMarket) {
    lotMarketJson = JSON.stringify(lotMarket);
    writeLocal(KEYS.lotMarket, lotMarket);
  }

  if (active && own) {
    const matVong = asObject(own.extras)["matvong"];
    if (matVong && typeof matVong === "object") writeLocal(KEYS.matVong, matVong);
    else rawRemoveItem(KEYS.matVong);
  }
}

/**
 * Merges new and changed player accounts into the page's list. Returns true when the list changed.
 * A list written back without an account deletes that player, so the caller must redraw every
 * screen holding the old list at once, and `idle` must be false while one is being edited.
 */
async function refreshPlayers(idle: () => boolean): Promise<boolean> {
  if (!active || !isAdmin) return false;
  await flushAll();
  const rows = await fetchAllProfiles();
  const stored = readJson(KEYS.accounts);
  if (!idle() || timers.size > 0 || accountsStale || reloading || !Array.isArray(stored)) return false;
  const accounts = stored.map(asObject);
  let changed = false;
  for (const row of rows) {
    const known = profileVersion.get(row.id);
    // The signed-in account's own row is kept in step by its own save and reward paths.
    if (row.id === userId || (known !== undefined && known >= row.version)) continue;
    const account = profileToAccount(row);
    const index = accounts.findIndex((entry) => entry["id"] === row.id);
    if (index >= 0) accounts[index] = account;
    else if (known === undefined) accounts.push(account);
    else continue;
    profileVersion.set(row.id, row.version);
    profileSynced.set(row.id, accountSnapshot(account));
    changed = true;
  }
  if (!changed) return false;
  writeAccounts(accounts);
  window.PHH_RELOAD_ACCOUNT?.();
  window.PHH_RELOAD_BANK?.();
  window.PHH_LOT_MARKET?.reload?.();
  return true;
}

/** Opens the site for a waiting player as soon as an admin approves the account. */
function watchApproval(playerId: string): void {
  const timer = setInterval(async () => {
    if (document.hidden || reloading) return;
    const { data } = await supabase.from("profiles").select("approved").eq("id", playerId).maybeSingle();
    if (data?.approved !== true) return;
    clearInterval(timer);
    window.sessionStorage.setItem(OPEN_TAB_KEY, "account");
    window.sessionStorage.setItem(NOTICE_KEY, "QTV đã duyệt hồ sơ của bạn.");
    window.location.reload();
  }, APPROVAL_CHECK_MS);
}

function accountSnapshot(account: JsonObject): string {
  return JSON.stringify({
    doc: accountToDoc(account),
    suspended: account["suspended"] === true,
    approved: account["approved"] === true,
  });
}

// ---------- saving ----------
async function flushAccounts(): Promise<void> {
  const list = readJson(KEYS.accounts);
  if (!active || !userId || !Array.isArray(list) || accountsStale) return;
  const seen = new Set<string>();
  for (const item of list) {
    const account = asObject(item);
    const id = account["id"];
    if (!isUuid(id)) continue;
    seen.add(id);
    const version = profileVersion.get(id);
    if (version === undefined) continue;
    const manages = can("players:manage");
    if (id !== userId && !manages) continue;
    const snapshot = accountSnapshot(account);
    if (snapshot === profileSynced.get(id)) continue;
    const patch = manages
      ? {
          data: accountToDoc(account) as StoredJson,
          suspended: account["suspended"] === true,
          approved: account["approved"] === true,
        }
      : { data: accountToDoc(account) as StoredJson };
    const { data, error } = await supabase
      .from("profiles")
      .update(patch)
      .eq("id", id)
      .eq("version", version)
      .select("version");
    if (error) return saveFailed(error);
    const row = data[0];
    if (!row) return conflict();
    profileVersion.set(id, row.version);
    profileSynced.set(id, snapshot);
  }
  const removed = accountsToDelete(profileVersion.keys(), seen, userId, {
    manages: can("players:manage"),
    trusted: !accountsStale,
  });
  for (const id of removed) {
    const result = await deletePlayerAccount({ data: { userId: id } });
    if (!result.ok) {
      notify("Không xóa được tài khoản này trên máy chủ.");
      return reloadSoon(1800);
    }
    profileVersion.delete(id);
    profileSynced.delete(id);
  }
}

async function flushClans(): Promise<void> {
  const parsed = asObject(readJson(KEYS.clanBank));
  if (!active || !Array.isArray(parsed["clans"])) return;
  const seen = new Set<string>();
  for (const item of parsed["clans"]) {
    const clan = asObject(item);
    const id = clan["id"];
    if (typeof id !== "string" || !id) continue;
    seen.add(id);
    const json = JSON.stringify(clan);
    const version = clanVersion.get(id);
    if (version === undefined) {
      if (!can("clans:supreme")) continue;
      const { data, error } = await supabase
        .from("clans")
        .insert({ id, data: clan as StoredJson })
        .select("version");
      if (error) return saveFailed(error);
      clanVersion.set(id, data[0]?.version ?? 1);
      clanSynced.set(id, json);
      continue;
    }
    if (json === clanSynced.get(id)) continue;
    const { data, error } = await supabase
      .from("clans")
      .update({ data: clan as StoredJson })
      .eq("id", id)
      .eq("version", version)
      .select("version");
    if (error) return saveFailed(error);
    const row = data[0];
    if (!row) return conflict();
    clanVersion.set(id, row.version);
    clanSynced.set(id, json);
  }
  if (!can("clans:supreme")) return;
  for (const id of [...clanVersion.keys()]) {
    if (seen.has(id)) continue;
    const { error } = await supabase.from("clans").delete().eq("id", id);
    if (error) return saveFailed(error);
    clanVersion.delete(id);
    clanSynced.delete(id);
  }
}

async function saveSiteState(key: string, value: JsonObject): Promise<boolean> {
  const version = siteVersion.get(key);
  if (version === undefined) return false;
  const { data, error } = await supabase
    .from("site_states")
    .update({ data: value as StoredJson })
    .eq("key", key)
    .eq("version", version)
    .select("version");
  if (error) {
    saveFailed(error);
    return false;
  }
  const row = data[0];
  if (!row) {
    conflict();
    return false;
  }
  siteVersion.set(key, row.version);
  return true;
}

async function flushAdminState(): Promise<void> {
  const state = readJson(KEYS.adminState);
  if (!active || !state || typeof state !== "object" || Array.isArray(state)) return;
  const { shared, restricted } = splitAdminState(state as JsonObject);
  // Players change the review queues only through the server's Mật Vọng functions.
  if (!isAdmin) return;
  // An admin saves only the parts their permissions cover; the database keeps the rest.
  const next = mergeAdminState(sharedAdminData, shared, member);
  const sharedJson = JSON.stringify(next);
  if (sharedJson !== sharedAdminJson) {
    if (!(await saveSiteState("admin_state", next))) return;
    sharedAdminData = next;
    sharedAdminJson = sharedJson;
  }
  await flushAdminLogs(Array.isArray(restricted["logs"]) ? restricted["logs"] : []);
}

// The audit log is append-only: new entries go up and the server stamps who and when.
async function flushAdminLogs(logs: unknown[]): Promise<void> {
  if (logs.length === 0 && savedLogCount > 0 && can("system:backup")) {
    const { error } = await supabase.rpc("admin_log_clear");
    if (error) return saveFailed(error);
    savedTopLog = null;
    savedLogCount = 0;
    return;
  }
  const fresh = newLogEntries(logs, savedTopLog);
  if (fresh.length === 0) return;
  const { error } = await supabase.rpc("admin_log_append", { _entries: fresh as StoredJson });
  if (error) return saveFailed(error);
  savedTopLog = JSON.stringify(logs[0]);
  savedLogCount = logs.length;
}

async function flushLotMarket(): Promise<void> {
  const state = readJson(KEYS.lotMarket);
  // Players change the market only through the order functions; the database ignores the rest.
  if (!can("lots:supreme")) return;
  if (!active || !state || typeof state !== "object" || Array.isArray(state)) return;
  const json = JSON.stringify(state);
  if (json === lotMarketJson) return;
  if (await saveSiteState("lot_market", state as JsonObject)) lotMarketJson = json;
}

async function flushMatVong(): Promise<void> {
  const state = readJson(KEYS.matVong);
  if (!active || !userId || !state || typeof state !== "object") return;
  const version = profileVersion.get(userId);
  if (version === undefined) return;
  const extras = { matvong: state };
  const json = JSON.stringify(extras);
  if (json === extrasJson) return;
  const { data, error } = await supabase
    .from("profiles")
    .update({ extras: extras as StoredJson })
    .eq("id", userId)
    .eq("version", version)
    .select("version, extras");
  if (error) return saveFailed(error);
  const row = data[0];
  if (!row) return conflict();
  profileVersion.set(userId, row.version);
  const savedExtras = asObject(row.extras);
  extrasJson = JSON.stringify(savedExtras);
  writeLocal(KEYS.matVong, asObject(savedExtras["matvong"]));
}

const FLUSHERS: Record<string, () => Promise<void>> = {
  [KEYS.accounts]: flushAccounts,
  [KEYS.adminState]: flushAdminState,
  [KEYS.clanBank]: flushClans,
  [KEYS.lotMarket]: flushLotMarket,
  [KEYS.matVong]: flushMatVong,
};

function enqueue(key: string): void {
  const flusher = FLUSHERS[key];
  if (!flusher) return;
  chain = chain.then(flusher).catch(saveFailed);
}

function schedule(key: string): void {
  if (!active || reloading) return;
  const existing = timers.get(key);
  if (existing) clearTimeout(existing);
  timers.set(
    key,
    setTimeout(() => {
      timers.delete(key);
      enqueue(key);
    }, SAVE_DELAY_MS),
  );
}

async function flushAll(): Promise<void> {
  for (const [key, timer] of [...timers]) {
    clearTimeout(timer);
    timers.delete(key);
    enqueue(key);
  }
  await chain;
}

function watchStorage(): void {
  const proto = Storage.prototype;
  const originalSet = proto.setItem;
  proto.setItem = function patchedSetItem(this: Storage, key: string, value: string) {
    originalSet.call(this, key, value);
    if (this === window.localStorage && WATCHED.has(key)) schedule(key);
  };
  window.addEventListener("pagehide", () => {
    void flushAll();
  });
}

// ---------- bank operations ----------
function applyBankResult(result: unknown): void {
  const payload = asObject(result);
  const profile = asObject(payload["profile"]);
  const profileId = profile["id"];
  if (isUuid(profileId) && typeof profile["version"] === "number") {
    const account = profileToAccount({
      id: profileId,
      username: String(profile["username"] ?? ""),
      data: profile["data"],
      suspended: profile["suspended"] === true,
      approved: profile["approved"] === true,
    });
    const list = readJson(KEYS.accounts);
    const accounts = Array.isArray(list) ? list.map(asObject) : [];
    const index = accounts.findIndex((entry) => entry["id"] === profileId);
    if (index >= 0) accounts[index] = account;
    else accounts.unshift(account);
    writeAccounts(accounts);
    profileVersion.set(profileId, profile["version"]);
    profileSynced.set(profileId, accountSnapshot(account));
  }
  const clan = asObject(payload["clan"]);
  const clanId = clan["id"];
  if (typeof clanId === "string" && typeof clan["version"] === "number") {
    const bank = asObject(readJson(KEYS.clanBank));
    const clans = Array.isArray(bank["clans"]) ? bank["clans"].map(asObject) : [];
    const index = clans.findIndex((entry) => entry["id"] === clanId);
    if (index >= 0) clans[index] = asObject(clan["data"]);
    else clans.push(asObject(clan["data"]));
    writeLocal(KEYS.clanBank, { ...bank, clans });
    clanVersion.set(clanId, clan["version"]);
    clanSynced.set(clanId, JSON.stringify(clan["data"]));
  }
  const market = asObject(payload["market"]);
  if (typeof market["version"] === "number") {
    const data = asObject(market["data"]);
    writeLocal(KEYS.lotMarket, data);
    siteVersion.set("lot_market", market["version"]);
    lotMarketJson = JSON.stringify(data);
  }
  // The page scripts keep their own copies in memory; make them read the new documents.
  window.PHH_RELOAD_ACCOUNT?.();
  window.PHH_RELOAD_BANK?.();
  window.PHH_LOT_MARKET?.reload?.();
}

function applyAdminRouletteState(value: unknown): void {
  const envelope = asObject(value);
  const version = envelope["version"];
  if (typeof version !== "number") return;
  const data = asObject(envelope["data"]);
  sharedAdminData = data;
  sharedAdminJson = JSON.stringify(data);
  siteVersion.set("admin_state", version);
  const local = asObject(readJson(KEYS.adminState));
  writeLocal(KEYS.adminState, {
    ...data,
    accounts: Array.isArray(local["accounts"]) ? local["accounts"] : [],
    logs: Array.isArray(local["logs"]) ? local["logs"] : [],
  });
  window.PHH_SYNC_ADMIN_CALCS?.();
}

async function runAdminRoulette(
  call: () => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<{ won: boolean; result: string } | null> {
  if (!active || !isAdmin) {
    notify("Bạn không thể thực hiện thao tác này.");
    return null;
  }
  await flushAll();
  const { data, error } = await call();
  if (error) {
    notifyRouletteFailure(error.message);
    return null;
  }
  const payload = asObject(data);
  applyAdminRouletteState(payload["admin_state"]);
  return {
    won: payload["ok"] === true,
    result: typeof payload["result"] === "string" ? payload["result"] : "",
  };
}

function applyMatVongProfile(value: unknown): void {
  const profile = asObject(value);
  const profileId = profile["id"];
  const version = profile["version"];
  if (!isUuid(profileId) || typeof version !== "number") return;
  const extras = asObject(profile["extras"]);
  profileVersion.set(profileId, version);
  if (profileId === userId) {
    extrasJson = JSON.stringify(extras);
    writeLocal(KEYS.matVong, asObject(extras["matvong"]));
  }
  // Fees and prizes move the wallet too.
  if (profile["data"]) applyBankResult({ profile });
}

function applyMatVongResult(value: unknown): JsonObject {
  const payload = asObject(value);
  applyMatVongProfile(payload["profile"]);
  if (payload["admin_state"]) applyAdminRouletteState(payload["admin_state"]);
  return payload;
}

async function runMatVongOperation(
  call: () => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<JsonObject | null> {
  if (!active || !userId) {
    notifyMatVongFailure("not_allowed");
    return null;
  }
  await flushAll();
  const { data, error } = await call();
  if (error) {
    notifyMatVongFailure(error.message);
    return null;
  }
  return applyMatVongResult(data);
}

async function runBankOperation(
  call: () => PromiseLike<{ data: unknown; error: { message: string } | null }>,
): Promise<BankResult> {
  if (!active) return { ok: false, reason: "not_allowed" };
  // Pending edits go first so the operation and later saves build on the same version.
  await flushAll();
  const { data, error } = await call();
  if (error) {
    const reason = bankFailureReason(error.message);
    if (reason === "failed") console.error("[phh-cloud] bank operation failed", error.message);
    return { ok: false, reason };
  }
  applyBankResult(data);
  return { ok: true };
}

// ---------- quests ----------
async function completeQuest(
  assignmentId: string,
): Promise<{ ok: true; rewardHK: number } | { ok: false; message: string }> {
  // Pending edits go first so the reward and later saves build on the same version.
  await flushAll();
  const { data, error } = await supabase.rpc("quest_complete", { _assignment_id: assignmentId });
  if (error) return { ok: false, message: questFailureText(error.message) };
  const payload = asObject(data);
  if (payload["profile"]) applyBankResult(payload);
  const reward = payload["rewardHK"];
  return { ok: true, rewardHK: typeof reward === "number" ? reward : 0 };
}

async function afterApprove(
  playerId: string,
  withHint: boolean,
): Promise<{ ok: true; hint: "sent" | "none" | "skipped" } | { ok: false; message: string }> {
  await flushAll();
  const saved = await supabase.from("profiles").select("approved").eq("id", playerId).maybeSingle();
  if (saved.error || saved.data?.approved !== true) {
    return { ok: false, message: "Chưa lưu được việc duyệt hồ sơ. Hãy tải lại trang rồi thử lại." };
  }
  let hint: "sent" | "none" | "skipped" = "skipped";
  if (withHint) {
    const drawn = await questAdmin.randomHint(playerId);
    if (!drawn.ok) return drawn;
    hint = drawn.data ? "sent" : "none";
  }
  await questAdmin.announce([playerId]);
  return { ok: true, hint };
}

/** A reward arrived while the page is open: shows the new balance and its ledger entry. */
async function refreshOwnWallet(): Promise<void> {
  if (!active || !userId) return;
  await flushAll();
  const own = await fetchOwnProfile(userId);
  if (own && own.version !== profileVersion.get(own.id)) applyBankResult({ profile: own });
}

// ---------- public API ----------
function createApi(): PhhCloudApi {
  return {
    ready: false,
    user: null,
    isAdmin: false,
    pending: null,
    needsProfile: false,

    recovering: false,

    async signIn(credentials) {
      if (!credentials) {
        window.switchTab?.("account");
        return { ok: false, reason: "aborted" };
      }
      try {
        const { error } = await supabaseClient.auth.signInWithPassword({
          email: credentials.email.trim(),
          password: credentials.password,
        });
        if (error) throw error;
        await readPlayerSession();
        window.sessionStorage.setItem(OPEN_TAB_KEY, "account");
        window.location.reload();
        return { ok: true };
      } catch (error) {
        await supabaseClient.auth.signOut().catch(() => undefined);
        const arrived = error instanceof Error && Object.values(accountSessionMessages).includes(error.message);
        return { ok: false, reason: "failed", message: arrived
          ? error.message : identityErrorText(error, "Chưa đăng nhập được. Hãy thử lại.") };
      }
    },

    async requestRecovery(email) {
      try {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email.trim());
        if (error) throw error;
        return { ok: true };
      } catch (error) {
        return { ok: false, reason: "failed", message: identityErrorText(error, "Chưa gửi được thư đặt lại mật khẩu.") };
      }
    },

    async setPassword(password) {
      if (!window.PHH_CLOUD?.recovering) return { ok: false, reason: "aborted" };
      try {
        const { error } = await supabaseClient.auth.updateUser({ password });
        if (error) throw error;
        await supabaseClient.auth.signOut().catch(() => undefined);
        window.sessionStorage.setItem(OPEN_TAB_KEY, "account");
        window.sessionStorage.setItem(NOTICE_KEY, "Đã đổi mật khẩu. Bạn có thể đăng nhập lại.");
        window.location.reload();
        return { ok: true };
      } catch (error) {
        return { ok: false, reason: "failed", message: identityErrorText(error, "Chưa đổi được mật khẩu.") };
      }
    },

    async signUp(input) {
      const username = normalizeUsername(input.username);
      if (!USERNAME_PATTERN.test(username) || AUTO_USERNAME.test(username)) {
        return { ok: false, reason: "bad_username" };
      }
      if (input.avatarData) {
        try {
          rawSetItem(`phh_pending_avatar_${username}`, input.avatarData);
        } catch {
          // The avatar can be added again from the profile once the account is approved.
        }
      }
      window.sessionStorage.setItem(OPEN_TAB_KEY, "account");
      if (sessionUserId) {
        // Already signed in: the sheet goes straight to the server.
        const { error } = await supabase.rpc("profile_register", {
          _username: username,
          _meta: input.profile,
        });
        if (error) {
          if (error.message.includes("username_taken")) return { ok: false, reason: "username_taken" };
          if (error.message.includes("bad_username")) return { ok: false, reason: "bad_username" };
          console.error("[phh-cloud] registration failed", error.message);
          return { ok: false, reason: "failed" };
        }
        reloadSoon();
        return { ok: true };
      }
      const email = input.email?.trim().toLowerCase();
      if (!email || !input.password) return { ok: false, reason: "failed", message: "Nhập email và mật khẩu." };
      try {
        // The draft belongs to this email and stays on the device, without the password.
        rawSetItem(PENDING_REGISTRATION_KEY, JSON.stringify({ email, username, profile: input.profile }));
        const { error } = await supabaseClient.auth.signUp({ email, password: input.password });
        if (error) throw error;
        reloadSoon();
        return { ok: true };
      } catch (error) {
        return { ok: false, reason: "failed", message: identityErrorText(error, "Chưa tạo được tài khoản.") };
      }
    },

    async signOut() {
      window.sessionStorage.setItem(OPEN_TAB_KEY, "account");
      window.sessionStorage.setItem(NOTICE_KEY, "Đã đăng xuất tài khoản.");
      const saving = Promise.all([flushAll(), releasePush(true)]).catch(() => undefined);
      reloading = true;
      await saving;
      rawRemoveItem(KEYS.matVong);
      rawRemoveItem(KEYS.playerSession);
      await supabaseClient.auth.signOut().catch(() => undefined);
      window.location.reload();
    },

    async changePassword(current, next) {
      const email = window.PHH_CLOUD?.user?.email;
      if (!email) return { ok: false, reason: "aborted", message: "Hãy đăng nhập lại để đổi mật khẩu." };
      if (next.length < 8) return { ok: false, reason: "failed", message: "Mật khẩu mới cần ít nhất 8 ký tự." };
      if (next === current) return { ok: false, reason: "failed", message: "Mật khẩu mới phải khác mật khẩu hiện tại." };
      try {
        // An open browser must not be enough to take the account over.
        const check = await supabaseClient.auth.signInWithPassword({ email, password: current });
        if (check.error) throw check.error;
      } catch (error) {
        return { ok: false, reason: "failed", message: isWrongPassword(error)
          ? "Mật khẩu hiện tại chưa đúng."
          : identityErrorText(error, "Chưa kiểm tra được mật khẩu hiện tại. Hãy thử lại.") };
      }
      try {
        const { error } = await supabaseClient.auth.updateUser({ password: next });
        if (error) throw error;
        return { ok: true };
      } catch (error) {
        return { ok: false, reason: "failed", message: identityErrorText(error, "Chưa đổi được mật khẩu.") };
      }
    },

    async usernameAvailable(username) {
      const { data, error } = await supabase.rpc("username_available", {
        _username: normalizeUsername(username),
      });
      return error ? null : data === true;
    },

    can,

    admin: {
      refreshPlayers,
      async grant(input) {
        const { data, error } = await supabase.rpc("admin_grant", {
          _username: normalizeUsername(input.username),
          _display_name: input.displayName,
          _role_name: input.role,
          _permissions: input.permissions,
        });
        if (error || !data) return { ok: false, reason: adminFailure(error?.message ?? "") };
        return { ok: true, userId: data };
      },
      async update(targetUserId, role, permissions) {
        const { error } = await supabase.rpc("admin_update_member", {
          _user_id: targetUserId,
          _role_name: role,
          _permissions: permissions,
        });
        return error ? { ok: false, reason: adminFailure(error.message) } : { ok: true };
      },
      async setActive(targetUserId, enabled) {
        const { error } = await supabase.rpc("admin_set_active", {
          _user_id: targetUserId,
          _active: enabled,
        });
        return error ? { ok: false, reason: adminFailure(error.message) } : { ok: true };
      },
      async remove(targetUserId) {
        const { error } = await supabase.rpc("admin_remove", { _user_id: targetUserId });
        return error ? { ok: false, reason: adminFailure(error.message) } : { ok: true };
      },
    },

    flush: flushAll,
    arch: { overview: fetchArchOverview },

    quests: {
      mine: () => questsSnapshot().items,
      push: { state: pushState, enable: enablePush, disable: () => releasePush(false), announce: announceNotice },
      admin: { ...questAdmin, complete: completeQuest, afterApprove },
    },

    bank: {
      clanDeposit: (clanId, amount, note) =>
        runBankOperation(() =>
          supabase.rpc("bank_clan_deposit", { _clan_id: clanId, _amount: amount, _note: note }),
        ),
      clanRequest: (clanId, input) =>
        runBankOperation(() =>
          supabase.rpc("bank_clan_request", {
            _clan_id: clanId,
            _kind: input.kind,
            _amount: input.amount,
            _item: input.item,
            _category: input.category ?? "",
            _vendor: input.vendor ?? "",
            _note: input.note ?? "",
          }),
        ),
      clanDecide: (clanId, invoiceId, approve, note) =>
        runBankOperation(() =>
          supabase.rpc("bank_clan_decide", {
            _clan_id: clanId,
            _invoice_id: invoiceId,
            _approve: approve,
            _note: note,
          }),
        ),
      clanAdjust: (clanId, mode, amount, note) =>
        runBankOperation(() =>
          supabase.rpc("bank_clan_adjust", {
            _clan_id: clanId,
            _mode: mode,
            _amount: amount,
            _note: note,
          }),
        ),
      offering: (action, name) =>
        runBankOperation(() => supabase.rpc("bank_offering", { _action: action, _name: name })),
      transfer: (username, amount, note) =>
        runBankOperation(() =>
          supabase.rpc("bank_transfer", { _username: normalizeUsername(username), _amount: amount, _note: note }),
        ),
      hire: (unit, quantity, family, note) =>
        runBankOperation(() =>
          supabase.rpc("tcl_hire", { _unit: unit, _qty: quantity, _family: family, _note: note }),
        ),
    },

    rules: {
      run: (name, args) => {
        if (!RULE_ACTIONS.includes(name)) return Promise.resolve({ ok: false, reason: "not_allowed" });
        return runBankOperation(async () => {
          const answer = await supabase.rpc(name as never, (args ?? {}) as never);
          const payload = asObject(answer.data);
          if (!answer.error && payload["admin_state"]) applyAdminRouletteState(payload["admin_state"]);
          return answer as { data: unknown; error: { message: string } | null };
        });
      },
      async ask(name, args) {
        if (!active || !userId || !RULE_QUERIES.includes(name)) return { ok: false, reason: "not_allowed" };
        await flushAll();
        const { data, error } = await supabase.rpc(name as never, (args ?? {}) as never);
        if (error) {
          const reason = bankFailureReason((error as { message: string }).message);
          if (reason === "failed") console.error("[phh-cloud] rule refused", (error as { message: string }).message);
          return { ok: false, reason };
        }
        return { ok: true, data: data as unknown };
      },
    },

    market: {
      submitOrder: (input) =>
        runBankOperation(() =>
          supabase.rpc("lot_order_submit", {
            _lot_id: input.lotId,
            _buyer_type: input.buyerType,
            _buyer_name: input.buyerName,
            _clan_id: input.clanId,
            _rep_name: input.representativeName,
            _pay_source: input.paymentSource,
            _note: input.note,
          }),
        ),
      cancelOrder: (orderId) =>
        runBankOperation(() => supabase.rpc("lot_order_cancel", { _order_id: orderId })),
    },

    roulette: {
      settings: rouletteSettings,
      history: tqtpHistory,

      async refreshSettings() {
        if (!active || !isAdmin || (!can("matvong:rates") && !can("cgc:rates"))) return false;
        const { data, error } = await supabase.rpc("roulette_get_settings");
        if (error) {
          console.error("[phh-cloud] could not load private roulette settings", error.message);
          rouletteSettings.mvRates = null;
          rouletteSettings.tqtpWeights = null;
          return false;
        }
        const settings = asObject(data);
        const mvRates = asObject(settings["mvRates"]);
        const normal = mvRates["normal"];
        const overstep = mvRates["overstep"];
        rouletteSettings.mvRates =
          typeof normal === "number" && typeof overstep === "number"
            ? { normal, overstep }
            : null;
        const weights = settings["tqtpWeights"];
        rouletteSettings.tqtpWeights =
          Array.isArray(weights) &&
          weights.length === TQTP_PRIZES &&
          weights.every((weight) => typeof weight === "number" && Number.isFinite(weight) && weight >= 0) &&
          weights.reduce((sum, weight) => sum + Number(weight), 0) > 0
            ? weights.map(Number)
            : null;
        return true;
      },

      async testMvSpin(overstep) {
        const { data, error } = await supabase.rpc("roulette_spin_mv_demo", { _overstep: overstep });
        if (error || typeof data !== "boolean") {
          if (error) notifyRouletteFailure(error.message);
          return null;
        }
        return data;
      },

      async spinTqtp() {
        if (!active || !userId) {
          notifyRouletteFailure("not_allowed");
          return null;
        }
        await flushAll();
        const { data, error } = await supabase.rpc("roulette_spin_tqtp");
        if (error) {
          notifyRouletteFailure(error.message);
          return null;
        }
        const payload = asObject(data);
        applyMatVongProfile(payload["profile"]);
        const slot = payload["slot"];
        if (typeof slot !== "number" || slot < 0 || slot >= TQTP_PRIZES) return null;
        if (active && userId) {
          const { data: rows, error: historyError } = await supabase
            .from("phh_tqtp_history")
            .select("slot_index, created_at")
            .eq("user_id", userId)
            .order("created_at", { ascending: false })
            .limit(100);
          if (historyError) {
            console.error("[phh-cloud] could not refresh TQTP history", historyError.message);
          } else {
            tqtpHistory.splice(
              0,
              tqtpHistory.length,
              ...rows
                .filter((row) => row.slot_index >= 0 && row.slot_index < TQTP_PRIZES)
                .map((row) => ({ slotIndex: row.slot_index, createdAt: row.created_at })),
            );
          }
        }
        return slot;
      },

      async grantSpins(username, delta) {
        await flushAll();
        const { data, error } = await supabase.rpc("cgc_grant_spins", {
          _username: normalizeUsername(username),
          _delta: delta,
        });
        if (error) {
          notifyRouletteFailure(error.message);
          return null;
        }
        const { data: row } = await supabase
          .from("profiles")
          .select("id, username, data, suspended, approved, version")
          .eq("username", normalizeUsername(username))
          .maybeSingle();
        if (row) applyBankResult({ profile: row });
        return data;
      },

      async clearTqtpHistory() {
        if (!active || !userId) {
          tqtpHistory.splice(0, tqtpHistory.length);
          return true;
        }
        const { error } = await supabase.rpc("roulette_clear_tqtp_history");
        if (error) {
          notifyRouletteFailure(error.message);
          return false;
        }
        tqtpHistory.splice(0, tqtpHistory.length);
        return true;
      },

      async setMvRates(normal, overstep) {
        const { error } = await supabase.rpc("roulette_set_mv_rates", {
          _normal: normal,
          _overstep: overstep,
        });
        if (error) {
          notifyRouletteFailure(error.message);
          return false;
        }
        return this.refreshSettings();
      },

      async resetMvRates() {
        const { error } = await supabase.rpc("roulette_reset_mv_rates");
        if (error) {
          notifyRouletteFailure(error.message);
          return false;
        }
        return this.refreshSettings();
      },

      async setTqtpWeights(weights) {
        const { error } = await supabase.rpc("roulette_set_tqtp_weights", { _weights: weights });
        if (error) {
          notifyRouletteFailure(error.message);
          return false;
        }
        return this.refreshSettings();
      },

      async resetTqtpWeights() {
        const { error } = await supabase.rpc("roulette_reset_tqtp_weights");
        if (error) {
          notifyRouletteFailure(error.message);
          return false;
        }
        return this.refreshSettings();
      },

      spinMatVongAdmin: (rumorId) =>
        runAdminRoulette(() => supabase.rpc("roulette_admin_spin_matvong", { _rumor_id: rumorId })),
      spinMtadAdmin: (orderId) =>
        runAdminRoulette(() => supabase.rpc("roulette_admin_spin_mtad", { _order_id: orderId })),
    },

    matvong: {
      vault: [],
      async offerClues(input) {
        if (!active) {
          notifyMatVongFailure("not_allowed");
          return null;
        }
        const { data, error } = await supabase.rpc("matvong_offer", {
          _kw: input.kw,
          _lvl: input.lvl,
          _reason: input.reason,
        });
        if (error) {
          notifyMatVongFailure(error.message);
          return null;
        }
        return Array.isArray(data) ? data.map(String) : null;
      },
      async openClue(box) {
        const result = await runMatVongOperation(() => supabase.rpc("matvong_open", { _box: box }));
        return result ? asObject(result["entry"]) : null;
      },
      async clearHistory() {
        return Boolean(await runMatVongOperation(() => supabase.rpc("matvong_clear_history")));
      },
      async submitTrace(input) {
        return Boolean(
          await runMatVongOperation(() =>
            supabase.rpc("matvong_submit_trace", {
              _action: input.action,
              _level: input.level,
              _target: input.target,
              _count: input.count,
              _reason: input.reason,
            }),
          ),
        );
      },
      async submitRumor(input) {
        return Boolean(
          await runMatVongOperation(() =>
            supabase.rpc("matvong_submit_rumor", {
              _scope: input.scope,
              _content: input.content,
              _overstep: input.overstep,
            }),
          ),
        );
      },
      async investigateRumor(rumorId) {
        const result = await runMatVongOperation(() =>
          supabase.rpc("roulette_investigate_matvong", { _rumor_id: rumorId }),
        );
        if (!result) return null;
        const code = result["code"];
        const text = result["result"];
        const cost = result["costHK"];
        if (typeof code !== "string" || typeof text !== "string" || typeof cost !== "number") return null;
        return { code, result: text, won: result["ok"] === true, costHK: cost };
      },
      async submitDeduction(input) {
        return Boolean(
          await runMatVongOperation(() =>
            supabase.rpc("matvong_submit_case", {
              _case_id: input.caseId,
              _link: input.link,
              _clues: input.clues,
              _content: input.content,
            }),
          ),
        );
      },
      async adminGetTokens(targetUserId) {
        if (!can("players:manage")) {
          notifyMatVongFailure("not_allowed");
          return null;
        }
        const { data, error } = await supabase.rpc("matvong_admin_get_tokens", { _user_id: targetUserId });
        if (error) {
          notifyMatVongFailure(error.message);
          return null;
        }
        return typeof data === "number" ? data : null;
      },
      async adminSetTokens(targetUserId, tokens) {
        if (!can("players:manage")) {
          notifyMatVongFailure("not_allowed");
          return null;
        }
        const { data, error } = await supabase.rpc("matvong_admin_set_tokens", {
          _user_id: targetUserId,
          _tokens: tokens,
        });
        if (error) {
          notifyMatVongFailure(error.message);
          return null;
        }
        if (targetUserId === userId) {
          const own = await supabase.from("profiles").select("extras, version").eq("id", targetUserId).maybeSingle();
          if (!own.error && own.data) {
            applyMatVongProfile({ id: targetUserId, extras: own.data.extras, version: own.data.version });
          }
        }
        return typeof data === "number" ? data : null;
      },
    },
  };
}

/** Loads the signed-in user's data into the page's storage. Call before the page scripts run. */
export async function initPhhCloud(): Promise<void> {
  if (booted) return;
  booted = true;
  rawSetItem = Storage.prototype.setItem.bind(window.localStorage);
  rawRemoveItem = Storage.prototype.removeItem.bind(window.localStorage);
  const api = createApi();
  window.PHH_CLOUD = api;
  try {
    // Supabase Auth returns here from the reset-password email link; detect the recovery session.
    const { data: sessionData } = await supabaseClient.auth.getSession();
    const hash = window.location.hash;
    if (sessionData.session && hash.includes("type=recovery")) {
      window.sessionStorage.setItem(OPEN_TAB_KEY, "account");
      api.recovering = true;
    }
    await load();
    api.ready = true;
  } catch (error) {
    console.error("[phh-cloud] load failed", error);
    active = false;
    api.user = null;
    api.isAdmin = false;
    const text = error instanceof Error && Object.values(accountSessionMessages).includes(error.message) ? error.message : "Chưa kết nối được máy chủ lưu trữ. Hãy tải lại trang để thử lại.";
    pendingNotices.push(text);
    return;
  }
  watchStorage();
  window.addEventListener("phh:quest-rewarded", () => {
    refreshOwnWallet().catch((error: unknown) => {
      console.error("[phh-cloud] could not refresh the balance", error);
    });
  });
  // While the character sheet is still being filled in, a reload would lose what was typed.
  if (api.pending && !api.needsProfile && sessionUserId) watchApproval(sessionUserId);
  if (active) {
    // Saves anything completed locally at load time, such as an avatar chosen at sign-up.
    schedule(KEYS.accounts);
    schedule(KEYS.adminState);
  }
}

/** Runs once the page scripts have loaded: reopens the right tab and shows queued notices. */
export function afterPhhScripts(): void {
  window.PHH_SYNC_ADMIN_CALCS?.();
  const api = window.PHH_CLOUD;
  const tab = window.sessionStorage.getItem(OPEN_TAB_KEY);
  if (tab) {
    window.sessionStorage.removeItem(OPEN_TAB_KEY);
    window.switchTab?.(tab === "account" && api?.isAdmin ? "admin" : tab);
  }
  // A sign-in that did not complete comes back here with the reason in the address.
  const params = new URLSearchParams(window.location.search);
  if (params.get("muc") === "tai-khoan") window.switchTab?.("account");
  if (params.has("error")) {
    const reason = params.get("error_description");
    pendingNotices.push(reason ? `Đăng nhập chưa hoàn tất: ${reason}` : "Đăng nhập chưa hoàn tất. Hãy thử lại.");
    params.delete("error");
    params.delete("error_description");
    const query = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (query ? `?${query}` : ""));
    if (!api?.user) window.switchTab?.("account");
  }
  const notice = window.sessionStorage.getItem(NOTICE_KEY);
  if (notice) {
    window.sessionStorage.removeItem(NOTICE_KEY);
    pendingNotices.push(notice);
  }
  for (const message of pendingNotices.splice(0)) window.showToast?.(message);
}
