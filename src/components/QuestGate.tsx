import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { supabase } from "@/integrations/supabase/client";
import { KIND_LABEL, type MyQuest } from "@/lib/phh-quest-rules";
import {
  enablePush,
  loadMyQuests,
  onQuestsChange,
  pushState,
  questsSnapshot,
  readPushPref,
  refreshPush,
  respondQuest,
  watchMyQuests,
  type MyQuestsState,
} from "@/lib/phh-quests";

// Quests over the vanilla pages. Whatever waited for an answer when the page opened locks the whole
// site behind a modal dialog; what arrives later is announced in a bar and locks once opened, or on
// the next page load.
const SNOOZE_KEY = "phh-push-asked";
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const STALE_MS = 60_000;

// The bars are <aside>s: site.css repositions every <div> that sits directly in the body.
const CSS = `
.phh-quest{box-sizing:border-box;width:min(600px,calc(100vw - 2rem));max-width:none;max-height:calc(100dvh - 2rem);margin:auto;padding:0;border:0;overflow:visible;background:none;color:#1e2d27}
.phh-quest::backdrop{background:rgba(9,23,19,.62);backdrop-filter:blur(9px)}
.phh-quest-sheet{position:relative;box-sizing:border-box;max-height:calc(100dvh - 2rem);overflow-y:auto;padding:2.25rem 2.25rem 1.9rem;background:#f2eadc;border:1px solid #c9a86e;outline:1px solid rgba(156,126,75,.45);outline-offset:-8px;box-shadow:0 30px 70px rgba(4,12,9,.55)}
.phh-quest-top{display:flex;align-items:center;gap:.85rem}
.phh-quest-seal{flex:none;display:grid;place-items:center;width:44px;height:44px;background:#9b2f2c;color:#f3ede0;font-family:"PHH Han",serif;font-size:23px;font-weight:700;line-height:1}
.phh-quest-kind{font-size:.875rem;font-weight:600;color:#75221f}
.phh-quest-count{margin-left:auto;font-size:.8125rem;color:#46574f;font-variant-numeric:tabular-nums}
.phh-quest-title{margin:1.35rem 0 0;font-family:"Oswald Variable","Noto Serif Variable","Lexend Variable","PHH Han",Georgia,serif;font-size:clamp(1.45rem,4.5vw,1.85rem);font-weight:600;line-height:1.3;color:#1e2d27;outline:none;overflow-wrap:anywhere;text-wrap:balance}
.phh-quest-text{margin:.9rem 0 0;font-size:.95rem;line-height:1.75;color:#1e2d27;white-space:pre-wrap;overflow-wrap:anywhere}
.phh-quest-reward{margin:1.25rem 0 0;padding:.75rem 0;border-block:1px solid rgba(30,45,39,.18);font-size:.9rem;color:#46574f}
.phh-quest-reward strong{color:#7a5219;font-weight:700}
.phh-quest-actions{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.6rem}
.phh-quest-btn{flex:1 1 180px;min-height:46px;padding:.65rem 1.2rem;border:1px solid #2e5f4f;border-radius:2px;background:#2e5f4f;color:#f3ede0;font:inherit;font-size:.9rem;font-weight:600;cursor:pointer;transition:background-color .15s ease}
.phh-quest-btn:hover{background:#244c3f}
.phh-quest-btn.is-quiet{background:transparent;border-color:rgba(117,34,31,.55);color:#75221f}
.phh-quest-btn.is-quiet:hover{background:#f2e0da}
.phh-quest-btn:disabled{opacity:.6;cursor:progress}
.phh-quest :focus-visible,.phh-bar :focus-visible{outline:2px solid #9b2f2c;outline-offset:3px}
.phh-quest-title:focus-visible{outline:none}
.phh-quest-error{margin:1rem 0 0;font-size:.875rem;color:#8c2623}
.phh-bar{position:fixed;left:50%;bottom:max(1rem,env(safe-area-inset-bottom));translate:-50% 0;z-index:70;box-sizing:border-box;width:min(640px,calc(100vw - 2rem));display:flex;flex-wrap:wrap;align-items:center;gap:.65rem 1rem;padding:.9rem 1.1rem;background:#f2eadc;color:#1e2d27;border:1px solid #c9a86e;box-shadow:0 18px 40px rgba(4,12,9,.45)}
.phh-bar p{flex:1 1 240px;margin:0;font-size:.875rem;line-height:1.5}
.phh-bar-actions{display:flex;gap:.5rem}
.phh-bar .phh-quest-btn{flex:none;min-height:40px;padding:.45rem 1rem;font-size:.8125rem}
.phh-bar .phh-quest-btn.is-quiet{border-color:rgba(30,45,39,.3);color:#1e2d27}
.phh-bar .phh-quest-btn.is-quiet:hover{background:#e5d8c0}
@media (max-width:480px){.phh-quest-sheet{padding:1.6rem 1.35rem 1.4rem}}
@media (prefers-reduced-motion:no-preference){
.phh-quest[open] .phh-quest-sheet{animation:phhQuestIn .42s cubic-bezier(.2,.7,.2,1)}
.phh-bar{animation:phhBarIn .35s cubic-bezier(.2,.7,.2,1)}
}
@keyframes phhQuestIn{from{opacity:0;translate:0 14px}}
@keyframes phhBarIn{from{opacity:0;translate:-50% 14px}}
`;

const SEAL: Record<MyQuest["kind"], string> = { main: "令", side: "務", hint: "密" };
const EMPTY: MyQuestsState = { loaded: false, active: false, items: [] };

function useQuests(): MyQuestsState {
  return useSyncExternalStore(onQuestsChange, questsSnapshot, () => EMPTY);
}

/** Opens as a modal, which makes everything else on the page inert, and reopens if forced shut. */
function useModal(locked: boolean) {
  const ref = useRef<HTMLDialogElement | null>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.setAttribute("closedby", locked ? "none" : "any");
    const reopen = () => {
      if (locked && dialog.isConnected && !dialog.open) dialog.showModal();
    };
    const refuse = (event: Event) => {
      if (locked) event.preventDefault();
    };
    const blockEscape = (event: KeyboardEvent) => {
      if (locked && event.key === "Escape") event.preventDefault();
    };
    dialog.addEventListener("cancel", refuse);
    dialog.addEventListener("close", reopen);
    document.addEventListener("keydown", blockEscape, true);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>("h2")?.focus();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.removeEventListener("cancel", refuse);
      dialog.removeEventListener("close", reopen);
      document.removeEventListener("keydown", blockEscape, true);
      document.documentElement.style.overflow = overflow;
    };
  }, [locked]);
  return ref;
}

function Reward({ amount }: { amount: number }) {
  if (amount <= 0) return null;
  return (
    <p className="phh-quest-reward">
      Thưởng khi hoàn thành: <strong>{amount.toLocaleString("vi-VN")} HK</strong>
    </p>
  );
}

function AskDialog({
  quest,
  total,
  onAccepted,
}: {
  quest: MyQuest;
  total: number;
  onAccepted: (id: string) => void;
}) {
  const ref = useModal(true);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const isHint = quest.kind === "hint";

  const answer = async (accept: boolean) => {
    setBusy(true);
    setFailed(false);
    if (accept && isHint) onAccepted(quest.id);
    const ok = await respondQuest(quest.id, accept);
    setBusy(false);
    if (!ok) setFailed(true);
  };

  return (
    <dialog ref={ref} className="phh-quest" aria-labelledby="phh-quest-title">
      <div className="phh-quest-sheet">
        <div className="phh-quest-top">
          <span className="phh-quest-seal" aria-hidden="true">
            {SEAL[quest.kind]}
          </span>
          <span className="phh-quest-kind">{KIND_LABEL[quest.kind]}</span>
          {total > 1 ? (
            <span className="phh-quest-count">Còn {total} mục chờ trả lời</span>
          ) : null}
        </div>
        <h2 id="phh-quest-title" className="phh-quest-title" tabIndex={-1}>
          {isHint ? "Một mật tin được gửi riêng cho bạn" : quest.title}
        </h2>
        <p className="phh-quest-text">
          {isHint
            ? "Nội dung chỉ mở ra khi bạn chấp nhận. Nếu từ chối, mật tin này sẽ được chuyển cho người khác."
            : quest.content}
        </p>
        <Reward amount={quest.rewardHK} />
        {failed ? (
          <p className="phh-quest-error" role="alert">
            Chưa gửi được câu trả lời. Hãy kiểm tra kết nối rồi bấm lại.
          </p>
        ) : null}
        <div className="phh-quest-actions">
          <button type="button" className="phh-quest-btn" disabled={busy} onClick={() => void answer(true)}>
            {isHint ? "Chấp nhận" : "Xác nhận nhận nhiệm vụ"}
          </button>
          {isHint ? (
            <button
              type="button"
              className="phh-quest-btn is-quiet"
              disabled={busy}
              onClick={() => void answer(false)}
            >
              Từ chối
            </button>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

function HintDialog({ quest, onClose }: { quest: MyQuest; onClose: () => void }) {
  const ref = useModal(false);
  return (
    <dialog ref={ref} className="phh-quest" aria-labelledby="phh-hint-title" onClose={onClose}>
      <div className="phh-quest-sheet">
        <div className="phh-quest-top">
          <span className="phh-quest-seal" aria-hidden="true">
            {SEAL.hint}
          </span>
          <span className="phh-quest-kind">Hint ẩn đã mở</span>
        </div>
        <h2 id="phh-hint-title" className="phh-quest-title" tabIndex={-1}>
          {quest.title}
        </h2>
        <p className="phh-quest-text">{quest.content}</p>
        <Reward amount={quest.rewardHK} />
        <div className="phh-quest-actions">
          <button type="button" className="phh-quest-btn" onClick={() => ref.current?.close()}>
            Đã đọc
          </button>
        </div>
      </div>
    </dialog>
  );
}

function PushBar() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let asked = 0;
    try {
      asked = Number(window.localStorage.getItem(SNOOZE_KEY) ?? 0);
    } catch {
      // Storage refused: the question may come back on the next visit.
    }
    if (Date.now() - asked < SNOOZE_MS) return;
    void pushState().then((state) => {
      // Also asks those who allowed notifications but whose device was never saved.
      if (state === "off" && (Notification.permission === "default" || readPushPref() === null)) setVisible(true);
    });
  }, []);

  if (!visible) return null;
  const close = () => {
    try {
      window.localStorage.setItem(SNOOZE_KEY, String(Date.now()));
    } catch {
      // See above.
    }
    setVisible(false);
  };
  const enable = async () => {
    setBusy(true);
    const result = await enablePush();
    setBusy(false);
    window.dispatchEvent(new CustomEvent("phh:quests"));
    if (result === "on") return close();
    setMessage(
      result === "failed"
        ? "Chưa bật được thông báo trên thiết bị này. Hãy thử lại sau."
        : "Trình duyệt chưa cho phép thông báo. Bạn có thể cho phép lại trong phần cài đặt của trang.",
    );
  };
  return (
    <aside className="phh-bar" aria-label="Thông báo thiết bị">
      <p aria-live="polite">
        {message ?? "Nhận thông báo trên thiết bị này khi có thông báo, nhiệm vụ hoặc hint mới, kể cả lúc bạn không mở web."}
      </p>
      <div className="phh-bar-actions">
        {message ? null : (
          <button type="button" className="phh-quest-btn" disabled={busy} onClick={() => void enable()}>
            Bật thông báo
          </button>
        )}
        <button type="button" className="phh-quest-btn is-quiet" onClick={close}>
          {message ? "Đóng" : "Để sau"}
        </button>
      </div>
    </aside>
  );
}

/** ready: false while another full-screen layer, such as the opening doors, still covers the page. */
export function QuestGate({ ready = true, userId }: { ready?: boolean; userId: string | null }) {
  const quests = useQuests();
  // Quests that arrived while the page was in use and have not been opened yet.
  const [announced, setAnnounced] = useState<ReadonlySet<string>>(new Set());
  const [revealId, setRevealId] = useState<string | null>(null);
  const known = useRef<{ ids: Set<string>; active: boolean } | null>(null);

  useEffect(() => {
    if (!userId) return;
    void loadMyQuests();
    void refreshPush();
    const stop = watchMyQuests(userId);
    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") window.location.reload();
    });
    let checkedAt = Date.now();
    const onVisible = () => {
      if (document.visibilityState !== "visible" || Date.now() - checkedAt < STALE_MS) return;
      checkedAt = Date.now();
      void loadMyQuests();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stop();
      authListener?.subscription.unsubscribe();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [userId]);

  const openAll = useCallback(() => setAnnounced(new Set()), []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const onMessage = (event: MessageEvent<unknown>) => {
      const data = event.data;
      if (typeof data !== "object" || data === null) return;
      if (!("type" in data) || data.type !== "phh-open-quests") return;
      void loadMyQuests().then(openAll);
    };
    navigator.serviceWorker.addEventListener("message", onMessage);
    return () => navigator.serviceWorker.removeEventListener("message", onMessage);
  }, [openAll]);

  useEffect(() => {
    if (!quests.loaded) return;
    const before = known.current;
    known.current = { ids: new Set(quests.items.map((item) => item.id)), active: quests.active };
    if (!before) return;
    if (quests.active && !before.active) {
      // Just approved: the page itself has to start again with the account's data.
      window.location.reload();
      return;
    }
    const fresh = quests.items.filter((item) => item.status === "pending" && !before.ids.has(item.id));
    if (fresh.length) setAnnounced((old) => new Set([...old, ...fresh.map((item) => item.id)]));
  }, [quests]);

  if (!userId) return null;
  const pending = quests.items.filter((item) => item.status === "pending");
  const blocking = pending.filter((item) => !announced.has(item.id));
  const waiting = pending.length - blocking.length;
  const reveal = quests.items.find((item) => item.id === revealId && item.content !== null);
  const current = blocking[0];

  return (
    <>
      <style>{CSS}</style>
      {!ready ? null : reveal ? (
        <HintDialog key={`hint-${reveal.id}`} quest={reveal} onClose={() => setRevealId(null)} />
      ) : current ? (
        <AskDialog
          key={current.id}
          quest={current}
          total={blocking.length}
          onAccepted={setRevealId}
        />
      ) : waiting > 0 ? (
        <aside className="phh-bar" aria-label="Nhiệm vụ mới">
          <p role="status">
            {waiting > 1
              ? `Bạn vừa nhận ${waiting} nhiệm vụ mới, đang chờ bạn trả lời.`
              : `Bạn vừa nhận một ${KIND_LABEL[pending[0]?.kind ?? "side"].toLowerCase()} mới, đang chờ bạn trả lời.`}
          </p>
          <div className="phh-bar-actions">
            <button type="button" className="phh-quest-btn" onClick={openAll}>
              Xem ngay
            </button>
          </div>
        </aside>
      ) : quests.loaded ? (
        <PushBar />
      ) : null}
    </>
  );
}
