// Pure helpers for the Phủ Hách Hòa cloud bridge: they decide which parts of the page's
// browser-side documents are sent to Lovable Cloud and which never leave the browser.

export type JsonObject = Record<string, unknown>;

export const PLAYER_QUEUE_KEYS = ["rumors", "deductions", "traceActions"] as const;
export const USERNAME_PATTERN = /^[a-z0-9_.-]{3,32}$/;
export const MAX_ADMIN_LOGS = 500;

/** Fields of a player account that live in their own columns or must never be stored. */
const ACCOUNT_COLUMN_KEYS = ["id", "username", "suspended", "approved", "passHash"];

export function isUuid(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
  );
}

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

/** The part of a player account saved as the profile document. */
export function accountToDoc(account: JsonObject): JsonObject {
  const doc: JsonObject = {};
  for (const [key, value] of Object.entries(account)) {
    if (!ACCOUNT_COLUMN_KEYS.includes(key)) doc[key] = value;
  }
  return doc;
}

export interface ProfileRow {
  id: string;
  username: string;
  data: unknown;
  suspended: boolean;
  approved: boolean;
}

/** The account object the page scripts read, rebuilt from a stored profile. */
export function profileToAccount(row: ProfileRow): JsonObject {
  const data = row.data && typeof row.data === "object" && !Array.isArray(row.data) ? row.data : {};
  return {
    ...accountToDoc(data as JsonObject),
    id: row.id,
    username: row.username,
    suspended: row.suspended,
    approved: row.approved,
  };
}

export interface AdminStateParts {
  /** Readable by every visitor. */
  shared: JsonObject;
  /** Readable by admins only: the admin roster and the audit log. */
  restricted: JsonObject;
}

/** Splits the page's single admin document into its public and admin-only parts. */
export function splitAdminState(state: JsonObject): AdminStateParts {
  const { accounts, logs, ...shared } = state;
  const roster = Array.isArray(accounts) ? accounts : [];
  return {
    shared,
    restricted: {
      accounts: roster.map((entry) => {
        if (!entry || typeof entry !== "object") return entry;
        const { passHash: _passHash, ...rest } = entry as JsonObject;
        return rest;
      }),
      logs: Array.isArray(logs) ? logs.slice(0, MAX_ADMIN_LOGS) : [],
    },
  };
}

/** The review queues a player may add to inside the shared admin document. */
export function pickPlayerQueues(state: JsonObject): JsonObject {
  const picked: JsonObject = {};
  for (const key of PLAYER_QUEUE_KEYS) {
    if (key in state) picked[key] = state[key];
  }
  return picked;
}

export function adminEntryId(userId: string): string {
  return `qtv_${userId}`;
}

export function userIdFromAdminEntry(entryId: string): string | null {
  const id = entryId.startsWith("qtv_") ? entryId.slice(4) : "";
  return isUuid(id) ? id : null;
}

export const BANK_FAILURES = [
  "insufficient_funds",
  "not_allowed",
  "bad_amount",
  "clan_not_found",
  "clan_locked",
  "invoice_not_pending",
  "unknown_item",
  "item_not_in_bag",
  "unknown_lot",
  "lot_not_available",
  "bad_order",
  "order_not_pending",
  "bad_request",
  "too_many_pending",
  "unknown_recipient",
  "sell_quota",
  "rite_quota",
  "rite_full",
  "requester_short_hk",
  "main_route_only",
  "reason_required",
  "top_assassin_limit",
  "rite_locked",
  "no_merit_step",
  "scene_too_long",
  "scene_bad_time",
  "scene_self_overlap",
  "scene_taken",
  "bad_entry",
  "already_scored",
  "unknown_target",
  "guard_fixed",
  "heirloom",
  "lot_not_owned",
  "case_taken",
] as const;
export type BankFailure = (typeof BANK_FAILURES)[number] | "failed";

/** Maps the database's refusal of a money operation to a reason the page can explain. */
export function bankFailureReason(message: string): BankFailure {
  return BANK_FAILURES.find((reason) => message.includes(reason)) ?? "failed";
}

export const ROULETTE_FAILURES = [
  "not_allowed",
  "bad_rates",
  "bad_weights",
  "unknown_target",
  "no_spins",
  "user_not_found",
  "bad_amount",
  "state_missing",
] as const;
export type RouletteFailure = (typeof ROULETTE_FAILURES)[number] | "failed";

export function rouletteFailureReason(message: string): RouletteFailure {
  return ROULETTE_FAILURES.find((reason) => message.includes(reason)) ?? "failed";
}

export const MATVONG_FAILURES = [
  "main_route_only",
  "no_clue",
  "clue_full",
  "not_allowed",
  "bad_entry",
  "bad_level",
  "bad_amount",
  "bad_scope",
  "quota_exhausted",
  "insufficient_hk",
  "insufficient_tokens",
  "unknown_rumor",
  "rumor_not_approved",
  "state_missing",
  "user_not_found",
  "bad_player_state",
  "bad_link",
  "case_closed",
  "case_quota",
] as const;
export type MatVongFailure = (typeof MATVONG_FAILURES)[number] | "failed";

export function matVongFailureReason(message: string): MatVongFailure {
  return MATVONG_FAILURES.find((reason) => message.includes(reason)) ?? "failed";
}

// ---------- admin permissions ----------
// The database enforces these; the page uses the same table to send only what it may change.
export const SUPREME_ROLE = "Siêu QTV";
export const SUPREME_PERM = "system:supreme";
export const BACKUP_PERM = "system:backup";

export interface AdminMember {
  role: string;
  permissions: readonly string[];
  active: boolean;
}

/** True when this admin holds the permission; a locked admin holds none. */
export function adminCan(member: AdminMember | null, perm: string): boolean {
  if (!member || !member.active) return false;
  if (member.role === SUPREME_ROLE || member.permissions.includes(SUPREME_PERM)) return true;
  return member.permissions.includes(perm);
}

/** Which permissions may change each part of the shared admin document. */
export const ADMIN_STATE_KEY_PERMS: Readonly<Record<string, readonly string[]>> = {
  lastReset: ["matvong:trace"],
  mtadProfiles: ["mtad:tvcn"],
  mtadOrders: ["mtad:orders", "mtad:spin"],
  rumors: ["matvong:rumor"],
  deductions: ["matvong:deduction"],
  traceActions: ["matvong:trace"],
  clueOverrides: ["matvong:clues"],
  customClues: ["matvong:clues"],
  showPhuBac: ["matvong:spoiler"],
  systemShops: ["kinhthuong:shops", "kinhthuong:stock", "kinhthuong:takeover", "kinhthuong:tax"],
  privateShops: ["kinhthuong:shops", "kinhthuong:tax"],
  cgcPlayers: ["cgc:offering", "cgc:wheel", "cgc:merit"],
  cgcQuests: ["cgc:quests"],
  wallets: ["economy:ledger", "economy:stipend", "economy:exchange"],
  ledgerTx: ["economy:ledger", "economy:stipend", "economy:exchange"],
  settlements: ["economy:settlement"],
  violations: ["mod:violations", "mod:sanctions"],
  postChecks: ["mod:posts"],
  ocRoster: ["roster:oc_review", "roster:ranks", "roster:factions"],
  siteNotices: ["content:rules"],
  mapOverrides: ["content:map"],
};

export function canWriteAdminKey(member: AdminMember | null, key: string): boolean {
  if (adminCan(member, BACKUP_PERM)) return true;
  if ((PLAYER_QUEUE_KEYS as readonly string[]).includes(key)) return true;
  const perms = ADMIN_STATE_KEY_PERMS[key];
  return perms ? perms.some((perm) => adminCan(member, perm)) : false;
}

/** The shared admin document to save: the server's copy plus the parts this admin may change. */
export function mergeAdminState(
  server: JsonObject,
  local: JsonObject,
  member: AdminMember | null,
): JsonObject {
  const merged: JsonObject = { ...server };
  for (const key of new Set([...Object.keys(server), ...Object.keys(local)])) {
    if (!canWriteAdminKey(member, key)) continue;
    if (key in local) merged[key] = local[key];
    else delete merged[key];
  }
  return merged;
}

/**
 * The accounts to remove on the server because an admin removed them from the page's list.
 * Nothing is removed unless that list is known to be the one the server last sent: a list the
 * browser could not store is an old copy, and accounts missing from it were never removed.
 */
export function accountsToDelete(
  known: Iterable<string>,
  listed: ReadonlySet<string>,
  ownId: string | null,
  options: { manages: boolean; trusted: boolean },
): string[] {
  if (!options.manages || !options.trusted) return [];
  return [...known].filter((id) => id !== ownId && !listed.has(id));
}

/** Audit entries added on this device since the last save (the page puts new ones first). */
export function newLogEntries(local: readonly unknown[], lastSavedTop: string | null): unknown[] {
  if (lastSavedTop === null) return [...local];
  const index = local.findIndex((entry) => JSON.stringify(entry) === lastSavedTop);
  return index < 0 ? [...local] : local.slice(0, index);
}
