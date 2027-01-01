// Quests and hidden hints in the browser: the signed-in player's own list, the staff operations and
// this device's push subscription. The database decides who may do what; this file only asks.
import { phhData as supabase } from "./phh-data";

import { parseMyQuests, type MyQuest } from "./phh-quest-rules";
import { broadcastNotice, getPushPublicKey, pushPendingQuests, sendWelcomePush } from "./phh-push.functions";

// ---------- the player's own quests ----------
export interface MyQuestsState {
  loaded: boolean;
  active: boolean;
  items: readonly MyQuest[];
}

let state: MyQuestsState = { loaded: false, active: false, items: [] };
let loadedAt = 0;
const listeners = new Set<() => void>();

export function questsSnapshot(): MyQuestsState {
  return state;
}

export function onQuestsChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function applyMine(value: unknown): void {
  const next = parseMyQuests(value);
  const paid = next.items.some(
    (item) =>
      item.status === "completed" &&
      item.rewardHK > 0 &&
      state.items.some((old) => old.id === item.id && old.status !== "completed"),
  );
  state = { loaded: true, ...next };
  loadedAt = Date.now();
  for (const listener of listeners) listener();
  // The vanilla account page redraws on this; the reward one also re-reads the balance.
  window.dispatchEvent(new CustomEvent("phh:quests"));
  if (paid) window.dispatchEvent(new CustomEvent("phh:quest-rewarded"));
}

export async function loadMyQuests(): Promise<boolean> {
  const { data, error } = await supabase.rpc("quest_my_list");
  if (error) {
    console.error("[phh-quests] could not load quests", error.message);
    return false;
  }
  applyMine(data);
  return true;
}

/** Records the player's answer; false when the server could not take it. */
export async function respondQuest(id: string, accept: boolean): Promise<boolean> {
  const { data, error } = await supabase.rpc("quest_respond", { _assignment_id: id, _accept: accept });
  if (error) {
    console.error("[phh-quests] could not answer", error.message);
    // The quest may have been taken back meanwhile; the fresh list then unlocks the page.
    if (error.message.includes("unknown_assignment")) return loadMyQuests();
    return false;
  }
  applyMine(data);
  return true;
}

/** Refreshes the active tab and catches up when the connection or visibility changes. */
function listen(onRing: () => void, isFresh: () => boolean): () => void {
  const refresh = () => {
    if (!document.hidden && navigator.onLine && !isFresh()) onRing();
  };
  const timer = window.setInterval(refresh, 15000);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("online", refresh);
  refresh();
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("online", refresh);
  };
}

export function watchMyQuests(_userId: string): () => void {
  return listen(() => void loadMyQuests(), () => Date.now() - loadedAt < 10000);
}

// ---------- staff ----------
const QUEST_FAILURES = {
  not_allowed: "Tài khoản của bạn chưa có quyền quản lý nhiệm vụ.",
  bad_quest: "Hãy điền đủ tên và nội dung nhiệm vụ (tên tối đa 160 ký tự).",
  bad_amount: "Phần thưởng phải là số HK từ 0 đến 1.000.000.",
  unknown_quest: "Nhiệm vụ này không còn nữa. Danh sách đã được tải lại.",
  unknown_assignment: "Lượt giao này đã thay đổi. Danh sách đã được tải lại.",
  unknown_player: "OC này chưa được duyệt hoặc đang bị khóa.",
  quest_has_rewards: "Nhiệm vụ này đã có OC hoàn thành nên không xóa được.",
  already_completed: "Nhiệm vụ này đã được thưởng trước đó, không cộng thêm lần nữa.",
  not_accepted: "OC cần xác nhận nhận nhiệm vụ trước khi được đánh dấu hoàn thành.",
  no_candidate: "Không còn OC nào chưa từng nhận hint này.",
} as const;

export function questFailureText(message: string): string {
  for (const [reason, text] of Object.entries(QUEST_FAILURES)) {
    if (message.includes(reason)) return text;
  }
  console.error("[phh-quests] operation failed", message);
  return "Máy chủ chưa xử lý được thao tác. Hãy thử lại.";
}

type Result<T> = { ok: true; data: T } | { ok: false; message: string };

async function run<T>(
  call: PromiseLike<{ data: T | null; error: { message: string } | null }>,
): Promise<Result<T | null>> {
  const { data, error } = await call;
  return error ? { ok: false, message: questFailureText(error.message) } : { ok: true, data };
}

const PUSH_BATCH = 20;

/** Sends device notifications for what was just assigned; the quests themselves are already saved. */
async function announce(userIds: readonly string[]): Promise<number> {
  let sent = 0;
  for (let i = 0; i < userIds.length; i += PUSH_BATCH) {
    try {
      const result = await pushPendingQuests({ data: { userIds: userIds.slice(i, i + PUSH_BATCH) } });
      sent += result.sent;
    } catch (error) {
      console.error("[phh-quests] could not send device notifications", error);
    }
  }
  return sent;
}

function idList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
}

export interface QuestAdminApi {
  overview(): Promise<Result<unknown>>;
  create(input: {
    title: string;
    content: string;
    kind: string;
    rewardHK: number;
    auto: boolean;
    userIds: string[];
  }): Promise<Result<{ sent: number; pushed: number }>>;
  send(questId: string, userIds: string[]): Promise<Result<{ sent: number; pushed: number }>>;
  setAuto(questId: string, auto: boolean): Promise<Result<unknown>>;
  remove(questId: string): Promise<Result<unknown>>;
  withdraw(assignmentId: string): Promise<Result<unknown>>;
  reroll(assignmentId: string): Promise<Result<{ identity: string }>>;
  dismiss(assignmentId: string): Promise<Result<unknown>>;
  /** Draws a hint for one player; false when the pool holds none for them. */
  randomHint(userId: string): Promise<Result<boolean>>;
  announce(userIds: readonly string[]): Promise<number>;
  watch(onRing: () => void): () => void;
}

export const questAdmin: QuestAdminApi = {
  overview: () => run(supabase.rpc("quest_admin_overview")),
  async create(input) {
    const result = await run<unknown>(
      supabase.rpc("quest_create", {
        _title: input.title,
        _content: input.content,
        _kind: input.kind,
        _reward: input.rewardHK,
        _auto: input.auto,
        _user_ids: input.userIds,
      }),
    );
    if (!result.ok) return result;
    const sent = idList((result.data as { sent?: unknown } | null)?.sent);
    return { ok: true, data: { sent: sent.length, pushed: await announce(sent) } };
  },
  async send(questId, userIds) {
    const result = await run<unknown>(
      supabase.rpc("quest_send", { _quest_id: questId, _user_ids: userIds }),
    );
    if (!result.ok) return result;
    const sent = idList(result.data);
    return { ok: true, data: { sent: sent.length, pushed: await announce(sent) } };
  },
  setAuto: (questId, auto) => run(supabase.rpc("quest_set_auto", { _quest_id: questId, _auto: auto })),
  remove: (questId) => run(supabase.rpc("quest_delete", { _quest_id: questId })),
  withdraw: (id) => run(supabase.rpc("quest_withdraw", { _assignment_id: id })),
  async reroll(id) {
    const result = await run<unknown>(supabase.rpc("quest_hint_reroll", { _assignment_id: id }));
    if (!result.ok) return result;
    const picked = (result.data ?? {}) as { userId?: unknown; identity?: unknown };
    if (typeof picked.userId === "string") await announce([picked.userId]);
    return { ok: true, data: { identity: String(picked.identity ?? "") } };
  },
  dismiss: (id) => run(supabase.rpc("quest_decline_dismiss", { _assignment_id: id })),
  async randomHint(userId) {
    const result = await run(supabase.rpc("quest_random_hint", { _user_id: userId }));
    return result.ok ? { ok: true, data: result.data === true } : result;
  },
  announce,
  watch(onRing) {
    let first = true;
    return listen(onRing, () => {
      const fresh = first;
      first = false;
      return fresh;
    });
  },
};

// ---------- this device's notifications ----------
/**
 * on/off: can be switched here; denied: refused in the browser's settings; embedded: the page sits in
 * a frame, where browsers never ask; ios-install: iPhone needs the site on its home screen first.
 */
export type PushState = "on" | "off" | "denied" | "embedded" | "ios-install" | "unsupported";

const PUSH_PREF_KEY = "phh-push";
const WORKER_URL = "/phh-push-sw.js";

/** "on", "off" once switched off here, or null when never decided. */
export function readPushPref(): string | null {
  try {
    return window.localStorage.getItem(PUSH_PREF_KEY);
  } catch {
    return null;
  }
}

function writePushPref(value: "on" | "off"): void {
  try {
    window.localStorage.setItem(PUSH_PREF_KEY, value);
  } catch {
    // Storage refused: the subscription still works, it is only not renewed automatically.
  }
}

async function currentSubscription(): Promise<PushSubscription | null> {
  const registration = await navigator.serviceWorker.getRegistration("/");
  return (await registration?.pushManager.getSubscription()) ?? null;
}

export async function pushState(): Promise<PushState> {
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
    return /iPhone|iPad|iPod/.test(navigator.userAgent) ? "ios-install" : "unsupported";
  }
  if (window.top !== window.self) return "embedded";
  if (Notification.permission === "denied") return "denied";
  if (Notification.permission !== "granted" || readPushPref() !== "on") return "off";
  return (await currentSubscription()) ? "on" : "off";
}

function keyBytes(text: string): Uint8Array<ArrayBuffer> {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function sameKey(current: ArrayBuffer | null, wanted: Uint8Array): boolean {
  if (!current) return false;
  const bytes = new Uint8Array(current);
  return bytes.length === wanted.length && bytes.every((byte, i) => byte === wanted[i]);
}

/** Subscribes this browser and ties it to the signed-in account. Permission is already granted. */
async function subscribeDevice(): Promise<string | null> {
  const { key } = await getPushPublicKey();
  if (!key) return null;
  const wanted = keyBytes(key);
  await navigator.serviceWorker.register(WORKER_URL, { scope: "/" });
  const registration = await navigator.serviceWorker.ready;
  let subscription = await registration.pushManager.getSubscription();
  if (subscription && !sameKey(subscription.options.applicationServerKey, wanted)) {
    await subscription.unsubscribe();
    subscription = null;
  }
  subscription ??= await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: wanted,
  });
  const { endpoint, keys } = subscription.toJSON();
  const { error } = await supabase.rpc("push_subscribe", {
    _endpoint: endpoint ?? "",
    _p256dh: keys?.["p256dh"] ?? "",
    _auth: keys?.["auth"] ?? "",
  });
  if (error) console.error("[phh-push] could not save this device", error.message);
  return error ? null : (endpoint ?? null);
}

/** Call straight from a click: browsers only show the permission question then. */
export async function enablePush(): Promise<PushState | "failed"> {
  const before = await Promise.resolve(
    "Notification" in window && window.top === window.self ? Notification.requestPermission() : null,
  );
  if (before !== "granted") return pushState();
  try {
    const endpoint = await subscribeDevice();
    if (!endpoint) return "failed";
    writePushPref("on");
    void sendWelcomePush({ data: { endpoint } }).catch((error: unknown) => {
      console.error("[phh-push] could not send the first notification", error);
    });
    return "on";
  } catch (error) {
    console.error("[phh-push] could not switch notifications on", error);
    return "failed";
  }
}

/** Sends a staff announcement to every subscribed device; null when it could not be sent. */
export async function announceNotice(title: string, body: string): Promise<number | null> {
  try {
    const result = await broadcastNotice({ data: { title, body } });
    return result.ok ? result.sent : null;
  } catch (error) {
    console.error("[phh-push] could not send the announcement", error);
    return null;
  }
}

/** Stops notifications for this account on this device; keepPref lets the next sign-in resume them. */
export async function releasePush(keepPref: boolean): Promise<void> {
  if (!keepPref) writePushPref("off");
  if (!("serviceWorker" in navigator)) return;
  const subscription = await currentSubscription();
  if (!subscription) return;
  const { error } = await supabase.rpc("push_unsubscribe", { _endpoint: subscription.endpoint });
  if (error) console.error("[phh-push] could not remove this device", error.message);
  if (!keepPref) await subscription.unsubscribe();
}

/** Browsers renew subscriptions now and then, and accounts change: keeps the saved one current. */
export async function refreshPush(): Promise<void> {
  if (readPushPref() !== "on" || !("Notification" in window)) return;
  if (Notification.permission !== "granted" || !("PushManager" in window)) return;
  if (window.top !== window.self) return;
  try {
    await subscribeDevice();
  } catch (error) {
    console.error("[phh-push] could not renew this device", error);
  }
}
