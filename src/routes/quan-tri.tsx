import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { readPlayerSession } from "@/lib/phh-auth";
import {
  decideSubmission, readSubmissions, type PlayerSubmission,
} from "@/lib/phh-submissions.functions";
import { phhData as supabase } from "@/lib/phh-data";
import styles from "../styles.css?url";

export const Route = createFileRoute("/quan-tri")({
  validateSearch: (search: Record<string, unknown>) => ({
    muc: search["muc"] === "cau-hinh" ? ("cau-hinh" as const) : ("ho-so" as const),
  }),
  head: () => ({ meta: [{ title: "Quản trị · Phủ Hách Hòa" }], links: [{ rel: "stylesheet", href: styles }] }),
  component: Admin,
});

type ProfileRow = {
  id: string;
  username: string;
  email: string;
  approved: boolean;
  suspended: boolean;
  created_at: string;
  assets: unknown;
};

type SiteNotice = {
  id: string;
  title: string;
  body: string;
  category: string;
  pinned: boolean;
  updatedAt: string;
};

type AdminStateDoc = { siteNotices?: SiteNotice[] } & Record<string, unknown>;

type Stats = { total: number; pending: number; suspended: number };

type LogRow = {
  id: string;
  action: string;
  created_at: string;
  actor: string;
  target: string;
};

const actionLabels: Record<string, string> = {
  approve: "Duyệt hồ sơ",
  unapprove: "Hủy duyệt",
  suspend: "Khóa tài khoản",
  unsuspend: "Mở khóa",
};

const profilesPerm = "players:manage";

type SearchRow = {
  profile_id: string;
  username: string;
  email: string;
  approved: boolean;
  suspended: boolean;
  created_at: string;
  assets: unknown;
};

function toRow(row: SearchRow): ProfileRow {
  return {
    id: row.profile_id,
    username: row.username,
    email: row.email,
    approved: row.approved,
    suspended: row.suspended,
    created_at: row.created_at,
    assets: row.assets,
  };
}

function walletText(assets: unknown): string {
  const wallet = (assets as { hb?: number; cd?: number } | null) ?? null;
  if (!wallet || (wallet.hb == null && wallet.cd == null)) return "—";
  const parts: string[] = [];
  if (wallet.hb != null) parts.push(`${wallet.hb} Hắc Bạch`);
  if (wallet.cd != null) parts.push(`${wallet.cd} Công đức`);
  return parts.join(" · ");
}

function Admin() {
  const { muc } = Route.useSearch();
  const tab = muc === "cau-hinh" ? "cau-hinh" : "ho-so";
  const [access, setAccess] = useState<"loading" | "guest" | "ready" | "error">("loading");
  const [canModerate, setCanModerate] = useState(false);
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "suspended">("all");
  const [searching, setSearching] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [logs, setLogs] = useState<LogRow[]>([]);
  const [sessionProfileId, setSessionProfileId] = useState("");
  const [notices, setNotices] = useState<SiteNotice[]>([]);
  const [configSections, setConfigSections] = useState<[string, number][]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [marriages, setMarriages] = useState<PlayerSubmission[]>([]);

  useEffect(() => {
    if (access !== "ready") return;
    void (async () => {
      const value = await readSubmissions({ data: "marriage" });
      setMarriages(value?.staff ? value.items : []);
    })().catch(() => setMarriages([]));
  }, [access]);

  async function decideMarriage(id: string, accept: boolean) {
    setBusy(true);
    setError("");
    try {
      const result = await decideSubmission({ data: { id, accept, review: accept ? "Đã chấp nhận hôn thư." : "Không đủ điều kiện hôn thư." } });
      if (!result.ok) throw new Error(result.message);
      const value = await readSubmissions({ data: "marriage" });
      setMarriages(value?.staff ? value.items : []);
      setMessage(accept ? "Đã chấp nhận hôn thư." : "Đã từ chối hôn thư.");
    } catch {
      setError("Chưa ghi nhận được quyết định. Hãy thử lại.");
    } finally { setBusy(false); }
  }

  useEffect(() => {
    let pending = true;
    setAccess("loading");
    void (async () => {
      const user = await readPlayerSession();
      if (!pending) return;
      if (!user) {
        setAccess("guest");
        return;
      }
      setSessionProfileId(user.id);
      const isAdmin = await supabase.rpc("is_admin_member");
      if (!pending) return;
      if (isAdmin.error || isAdmin.data !== true) {
        setAccess("guest");
        return;
      }
      const [perm, state] = await Promise.all([
        supabase.rpc("has_admin_perm", { _perm: profilesPerm }),
        supabase.from("site_states").select("data").eq("key", "admin_state").maybeSingle(),
      ]);
      if (!pending) return;
      if (state.error) {
        setAccess("error");
        return;
      }
      setCanModerate(perm.data === true);
      if (perm.data === true) void loadLogs();
      const doc = (state.data?.data ?? {}) as AdminStateDoc;
      setNotices(Array.isArray(doc.siteNotices) ? doc.siteNotices : []);
      setConfigSections(
        Object.entries(doc)
          .filter(([key]) => key !== "siteNotices")
          .map(([key, value]) => [key, Array.isArray(value) ? value.length : typeof value === "object" && value !== null ? Object.keys(value).length : 1] as [string, number]),
      );
      setAccess("ready");
    })().catch(() => {
      if (pending) setAccess("error");
    });
    return () => { pending = false; };
  }, []);

  // Debounced profile search: one lookup per pause in typing, not per keystroke.
  useEffect(() => {
    if (access !== "ready" || !canModerate) return;
    const timer = setTimeout(() => {
      void fetchProfiles(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, access, canModerate]);

  async function fetchProfiles(nextQuery: string) {
    setSearching(true);
    setError("");
    try {
      const { data, error: searchError } = await supabase.rpc("admin_player_search", { _query: nextQuery.trim() });
      if (searchError) throw searchError;
      setProfiles(((data ?? []) as SearchRow[]).map(toRow));
    } catch {
      setError("Chưa tìm được hồ sơ. Hãy thử lại.");
    } finally {
      setSearching(false);
    }
  }

  async function refreshStats() {
    const count = async (apply?: (query: ReturnType<typeof supabase.from>) => ReturnType<typeof supabase.from>) => {
      const { count: value, error: countError } = await (apply ? apply(supabase.from("profiles")) : supabase.from("profiles"))
        .select("id", { count: "exact", head: true });
      return countError ? null : (value ?? 0);
    };
    const [total, pending, suspended] = await Promise.all([
      count(),
      count(q => q.eq("approved", false)),
      count(q => q.eq("suspended", true)),
    ]);
    if (total != null && pending != null && suspended != null) setStats({ total, pending, suspended });
  }

  useEffect(() => {
    if (access !== "ready" || !canModerate) return;
    void refreshStats();
  }, [access, canModerate]);

  async function loadLogs() {
    const { data, error: logsError } = await supabase
      .from("admin_moderation_log")
      .select("id, action, created_at, actor:profiles!admin_moderation_log_actor_id_fkey(username), target:profiles!admin_moderation_log_target_id_fkey(username)")
      .order("created_at", { ascending: false })
      .limit(50);
    if (logsError || !data) return;
    setLogs(
      (data as unknown as { id: string; action: string; created_at: string; actor: { username: string | null } | null; target: { username: string | null } | null }[]).map(item => ({
        id: item.id,
        action: item.action,
        created_at: item.created_at,
        actor: item.actor?.username ?? "—",
        target: item.target?.username ?? "—",
      })),
    );
  }

  async function writeLog(row: ProfileRow, action: string) {
    const { error: logError } = await supabase
      .from("admin_moderation_log")
      .insert({ actor_id: sessionProfileId, target_id: row.id, action });
    if (logError) console.error("log", logError);
    void loadLogs();
  }

  async function approve(row: ProfileRow, next: boolean) {
    setBusy(true);
    setError("");
    try {
      const { error: updateError } = await supabase.from("profiles").update({ approved: next }).eq("id", row.id);
      if (updateError) throw updateError;
      setProfiles(list => list.map(item => (item.id === row.id ? { ...item, approved: next } : item)));
      void refreshStats();
      void writeLog(row, next ? "approve" : "unapprove");
      setMessage(next ? `Đã duyệt hồ sơ ${row.username}.` : `Đã chuyển ${row.username} về trạng thái chờ duyệt.`);
    } catch {
      setError("Chưa lưu được hồ sơ. Hãy thử lại.");
    } finally {
      setBusy(false);
    }
  }

  async function suspend(row: ProfileRow, next: boolean) {
    setBusy(true);
    setError("");
    try {
      const { error: updateError } = await supabase.from("profiles").update({ suspended: next }).eq("id", row.id);
      if (updateError) throw updateError;
      setProfiles(list => list.map(item => (item.id === row.id ? { ...item, suspended: next } : item)));
      void refreshStats();
      void writeLog(row, next ? "suspend" : "unsuspend");
      setMessage(next ? `Đã khóa tài khoản ${row.username}.` : `Đã mở khóa tài khoản ${row.username}.`);
    } catch {
      setError("Chưa lưu được hồ sơ. Hãy thử lại.");
    } finally {
      setBusy(false);
    }
  }

  async function saveNotices(next: SiteNotice[], done: string) {
    setBusy(true);
    setError("");
    try {
      const { data: current, error: readError } = await supabase
        .from("site_states")
        .select("data")
        .eq("key", "admin_state")
        .maybeSingle();
      if (readError) throw readError;
      const doc = ((current?.data ?? {}) as AdminStateDoc);
      const { error: updateError } = await supabase
        .from("site_states")
        .update({ data: { ...doc, siteNotices: next } })
        .eq("key", "admin_state");
      if (updateError) throw updateError;
      setNotices(next);
      setMessage(done);
    } catch {
      setError("Chưa lưu được cấu hình. Hãy thử lại.");
    } finally {
      setBusy(false);
    }
  }

  function addNotice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const title = String(values.get("title") ?? "").trim();
    const body = String(values.get("body") ?? "").trim();
    const category = String(values.get("category") ?? "").trim() || "Hệ thống";
    if (!title || !body) return;
    const notice: SiteNotice = {
      id: `nt_${Date.now().toString(36)}`,
      title, body, category,
      pinned: values.get("pinned") === "on",
      updatedAt: new Date().toLocaleString("vi-VN"),
    };
    event.currentTarget.reset();
    void saveNotices([notice, ...notices], `Đã thêm thông báo "${title}".`);
  }

  const field = "block mt-1 w-full rounded border border-[#b6a779] bg-white p-2.5 text-[#20382f]";
  const action = "rounded bg-[#244c3f] px-4 py-2.5 font-semibold text-white disabled:opacity-50";
  const danger = "rounded border border-[#7a4137] px-4 py-2.5 text-[#7a4137] disabled:opacity-50";
  const filterTabs: ["all" | "pending" | "approved" | "suspended", string][] = [
    ["all", "Tất cả"], ["pending", "Chờ duyệt"], ["approved", "Đã duyệt"], ["suspended", "Đang khóa"],
  ];
  const visible = profiles.filter(item =>
    filter === "all" ? true
    : filter === "pending" ? !item.approved && !item.suspended
    : filter === "approved" ? item.approved
    : item.suspended,
  );
  const pending = profiles.filter(item => !item.approved);
  const logEntries = logs.map(log => ({ ...log, time: new Date(log.created_at).toLocaleString("vi-VN") }));

  return (
    <main className="min-h-screen bg-[#f3ede0] px-4 py-6 text-[#20382f] sm:px-5 sm:py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <nav aria-label="Quản trị" className="flex flex-wrap gap-4 text-sm underline">
          <a href="/">Phủ Hách Hòa</a>
          <a href="/quan-tri?muc=ho-so" aria-current={tab === "ho-so" ? "page" : undefined}>Hồ sơ người chơi</a>
          <a href="/quan-tri?muc=cau-hinh" aria-current={tab === "cau-hinh" ? "page" : undefined}>Cấu hình hệ thống</a>
        </nav>
        <h1 className="font-serif text-2xl font-bold sm:text-3xl">Quản trị Siêu QTV</h1>
        {access === "loading" && <p role="status">Đang tải...</p>}
        {access === "guest" && (
          <p role="alert">Trang này chỉ dành cho QTV. Hãy <a href="/?muc=tai-khoan" className="underline">đăng nhập bằng tài khoản QTV</a> rồi quay lại.</p>
        )}
        {access === "error" && <p role="alert">Chưa tải được trang quản trị. Hãy tải lại trang để thử lại.</p>}
        {access === "ready" && (
          <>
            {stats && (
              <div className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="Thống kê tài khoản">
                <article className="rounded border border-[#b6a779] bg-[#fffaf0] p-3 sm:p-4">
                  <p className="text-xs font-semibold sm:text-sm">Tổng người chơi</p>
                  <p className="font-serif text-2xl font-bold sm:text-3xl">{stats.total}</p>
                  <div className="mt-2 h-2 w-full rounded bg-[#e4dbc4]" aria-hidden="true">
                    <div
                      className="h-2 rounded bg-[#244c3f]"
                      style={{ width: stats.total > 0 ? `${Math.round(((stats.total - stats.pending) / stats.total) * 100)}%` : "0%" }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] leading-tight sm:text-xs">{stats.total > 0 ? Math.round(((stats.total - stats.pending) / stats.total) * 100) : 0}% hồ sơ đã duyệt</p>
                </article>
                <article className="rounded border border-[#b6a779] bg-[#fffaf0] p-3 sm:p-4">
                  <p className="text-xs font-semibold sm:text-sm">Chờ duyệt</p>
                  <p className="font-serif text-2xl font-bold sm:text-3xl">{stats.pending}</p>
                  <p className="mt-1 text-[11px] leading-tight sm:text-xs">Hồ sơ chưa được QTV xét</p>
                </article>
                <article className="rounded border border-[#b6a779] bg-[#fffaf0] p-3 sm:p-4">
                  <p className="text-xs font-semibold sm:text-sm">Đang khóa</p>
                  <p className="font-serif text-2xl font-bold sm:text-3xl">{stats.suspended}</p>
                  <p className="mt-1 text-[11px] leading-tight sm:text-xs">Tài khoản bị tạm khóa</p>
                </article>
              </div>
            )}
            {(message || error) && (
              <p role={error ? "alert" : "status"} className={error ? "font-semibold text-[#7a4137]" : "font-semibold text-[#244c3f]"}>
                {error || message}
              </p>
            )}

            {tab === "ho-so" && (
              <section className="space-y-3" aria-label="Hồ sơ người chơi">
                {!canModerate ? (
                  <p>Tài khoản của bạn chưa có quyền kiểm duyệt hồ sơ (cần quyền <code>players:manage</code>).</p>
                ) : (
                  <>
                    <form
                      className="flex flex-wrap items-end gap-3 rounded border border-[#b6a779] bg-[#fffaf0] p-4"
                      onSubmit={event => {
                        event.preventDefault();
                        void fetchProfiles(query);
                      }}
                    >
                      <label className="min-w-52 flex-1 font-semibold">Tìm theo tên hoặc email
                        <input
                          name="q"
                          value={query}
                          onChange={event => setQuery(event.target.value)}
                          maxLength={120}
                          placeholder="ví dụ: nguoi_choi hoặc ten@gmail.com"
                          className={field}
                        />
                      </label>
                      <div role="group" aria-label="Lọc theo trạng thái" className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-2 sm:pb-2">
                        {filterTabs.map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            aria-pressed={filter === value}
                            className={filter === value ? `${action} w-full px-3 sm:w-auto` : "w-full rounded border border-[#b6a779] px-3 py-2.5 text-sm text-[#20382f] sm:w-auto"}
                            disabled={searching}
                            onClick={() => setFilter(value)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </form>

                    <h2 className="font-serif text-xl font-bold">Hồ sơ chờ duyệt ({pending.length})</h2>
                    {pending.length === 0 && <p>Không có hồ sơ nào chờ duyệt.</p>}
                    {pending.map(row => (
                      <article key={row.id} className="space-y-3 rounded border border-[#b6a779] bg-[#fffaf0] p-4 sm:flex sm:items-center sm:justify-between sm:gap-3 sm:space-y-0">
                        <div>
                          <p className="font-bold">{row.username}</p>
                          <p className="text-sm [overflow-wrap:anywhere]">{row.email && `${row.email} · `}Tham gia {new Date(row.created_at).toLocaleDateString("vi-VN")} · Tài sản: {walletText(row.assets)}</p>
                        </div>
                        <div className="flex gap-2 sm:justify-end">
                          <button className={`${action} flex-1 sm:flex-none`} disabled={busy} onClick={() => void approve(row, true)}>Duyệt</button>
                          <button className={`${danger} flex-1 sm:flex-none`} disabled={busy} onClick={() => void suspend(row, true)}>Khóa tài khoản</button>
                        </div>
                      </article>
                    ))}

                    <h2 className="font-serif text-xl font-bold">Danh sách hồ sơ ({visible.length})</h2>
                    {visible.length === 0 && <p>Không có hồ sơ nào khớp tìm kiếm hoặc bộ lọc.</p>}
                    {visible.map(row => (
                      <article key={row.id} className="space-y-3 rounded border border-[#b6a779] bg-[#fffaf0] p-4 sm:flex sm:items-center sm:justify-between sm:gap-3 sm:space-y-0">
                        <div>
                          <p className="font-bold">{row.username}</p>
                          <p className="text-sm [overflow-wrap:anywhere]">
                            {row.email && `${row.email} · `}
                            {{ true: "Đã duyệt", false: "Chờ duyệt" }[String(row.approved)] ?? ""}
                            {row.suspended && " · Đang bị khóa"} · Tài sản: {walletText(row.assets)}
                          </p>
                        </div>
                        <div className="flex gap-2 sm:justify-end">
                          {row.approved && (
                            <button className={`${danger} flex-1 sm:flex-none`} disabled={busy} onClick={() => void approve(row, false)}>Hủy duyệt</button>
                          )}
                          <button
                            className={`${row.suspended ? action : danger} flex-1 sm:flex-none`}
                            disabled={busy}
                            onClick={() => void suspend(row, !row.suspended)}
                          >
                            {row.suspended ? "Mở khóa" : "Khóa tài khoản"}
                          </button>
                        </div>
                      </article>
                    ))}
                  </>
                )}
              </section>
            )}

            {tab === "cau-hinh" && (
              <section className="space-y-4" aria-label="Cấu hình hệ thống">
                <form onSubmit={addNotice} className="space-y-4 rounded border border-[#b6a779] bg-[#fffaf0] p-5">
                  <h2 className="font-serif text-xl font-bold">Thêm thông báo trang chủ</h2>
                  <label className="block font-semibold">Tiêu đề
                    <input name="title" maxLength={120} required className={field} />
                  </label>
                  <label className="block font-semibold">Nội dung
                    <textarea name="body" maxLength={600} required rows={3} className={field} />
                  </label>
                  <div className="flex flex-wrap items-end gap-4">
                    <label className="block w-full font-semibold sm:w-auto sm:flex-1">Chuyên mục
                      <input name="category" maxLength={40} placeholder="Hệ thống" className={field} />
                    </label>
                    <label className="flex items-center gap-2 text-sm font-semibold sm:pb-2">
                      <input type="checkbox" name="pinned" defaultChecked /> Ghim lên đầu
                    </label>
                    <button disabled={busy} className={`${action} w-full sm:w-auto`} type="submit">Đăng thông báo</button>
                  </div>
                </form>

                <div className="space-y-3">
                  <h2 className="font-serif text-xl font-bold">Thông báo hiện có ({notices.length})</h2>
                  {notices.length === 0 && <p>Chưa có thông báo nào.</p>}
                  {notices.map(notice => (
                    <article key={notice.id} className="space-y-2 rounded border border-[#b6a779] bg-[#fffaf0] p-5 [overflow-wrap:anywhere]">
                      <h3 className="font-bold">{notice.pinned ? "[Ghim] " : ""}{notice.title}</h3>
                      <p className="text-sm">{notice.category} · {notice.updatedAt}</p>
                      <p className="whitespace-pre-line">{notice.body}</p>
                      <div className="flex gap-2">
                        <button
                          className={`${notice.pinned ? danger : action} flex-1 sm:flex-none`}
                          disabled={busy}
                          onClick={() => void saveNotices(
                            notices.map(item => (item.id === notice.id ? { ...item, pinned: !item.pinned } : item)),
                            notice.pinned ? `Đã bỏ ghim "${notice.title}".` : `Đã ghim "${notice.title}".`,
                          )}
                        >
                          {notice.pinned ? "Bỏ ghim" : "Ghim"}
                        </button>
                        <button
                          className={`${danger} flex-1 sm:flex-none`}
                          disabled={busy}
                          onClick={() => void saveNotices(
                            notices.filter(item => item.id !== notice.id),
                            `Đã xóa "${notice.title}".`,
                          )}
                        >
                          Xóa
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {configSections.length > 0 && (
                  <div className="space-y-2 rounded border border-[#b6a779] bg-[#fffaf0] p-5">
                    <h2 className="font-serif text-xl font-bold">Cấu hình khác</h2>
                    <ul className="list-disc pl-5 text-sm">
                      {configSections.map(([key, count]) => <li key={key}>{key}: {count} mục</li>)}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {canModerate && (
              <section className="space-y-3" aria-label="Hôn thư chờ duyệt">
                <h2 className="font-serif text-xl font-bold">Hôn thư chờ duyệt ({marriages.filter(item => item.status === "pending").length})</h2>
                <p className="text-sm">Số bình luận do người chơi khai khi gửi hôn thư; hãy mở đường dẫn để đối chiếu bằng chứng trước khi duyệt.</p>
                {marriages.length === 0 && <p>Chưa có đơn hôn thư nào.</p>}
                {marriages.map(item => (
                  <article key={item.id} className="space-y-2 rounded border border-[#b6a779] bg-[#fffaf0] p-4 [overflow-wrap:anywhere]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold">{item.title}</p>
                      <p className="text-xs whitespace-nowrap">{{
                        pending: "Chờ xét", accepted: "Đã tiếp nhận", rejected: "Không tiếp nhận",
                      }[item.status]}</p>
                    </div>
                    <p className="text-sm">Người gửi: {item.player} · {new Date(item.created_at).toLocaleString("vi-VN")}</p>
                    {item.rp_comments != null && item.interact_comments != null && (
                      <p className="text-sm font-semibold">Cmts roleplay: {item.rp_comments} · Tương tác trực tiếp: {item.interact_comments}</p>
                    )}
                    <p className="whitespace-pre-line text-sm">{item.body}</p>
                    <a href={item.link} target="_blank" rel="noreferrer" className="text-sm underline">Mở bằng chứng đính kèm</a>
                    {item.review && <p className="text-sm">Phản hồi của QTV: {item.review}</p>}
                    {item.status === "pending" && (
                      <div className="flex flex-wrap gap-2">
                        <button className={`${action} flex-1 sm:flex-none`} disabled={busy} onClick={() => void decideMarriage(item.id, true)}>Chấp nhận hôn thư</button>
                        <button className={`${danger} flex-1 sm:flex-none`} disabled={busy} onClick={() => void decideMarriage(item.id, false)}>Từ chối</button>
                      </div>
                    )}
                  </article>
                ))}
              </section>
            )}

            {canModerate && (
              <section className="space-y-3" aria-label="Nhật ký quản trị">
                <h2 className="font-serif text-xl font-bold">Nhật ký quản trị ({logs.length})</h2>
                <p className="text-sm">Lịch sử các thao tác duyệt hoặc khóa tài khoản của quản trị viên.</p>
                {logs.length === 0 && <p>Chưa có thao tác nào được ghi lại.</p>}
                {logs.length > 0 && (
                  <>
                    <ul className="space-y-2 sm:hidden">
                      {logEntries.map(log => (
                        <li key={log.id} className="rounded border border-[#e4dbc4] bg-white p-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold">{actionLabels[log.action] ?? log.action}</p>
                            <p className="text-xs whitespace-nowrap text-[#5c5344]">{log.time}</p>
                          </div>
                          <p className="mt-1 text-sm [overflow-wrap:anywhere]">QTV: {log.actor} · Người chơi: {log.target}</p>
                        </li>
                      ))}
                    </ul>
                    <div className="hidden overflow-x-auto rounded border border-[#b6a779] bg-[#fffaf0] sm:block">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-[#b6a779] text-left">
                            <th scope="col" className="p-3 font-semibold">Thời gian</th>
                            <th scope="col" className="p-3 font-semibold">Quản trị viên</th>
                            <th scope="col" className="p-3 font-semibold">Thao tác</th>
                            <th scope="col" className="p-3 font-semibold">Người chơi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {logEntries.map(log => (
                            <tr key={log.id} className="border-b border-[#e4dbc4] last:border-b-0">
                              <td className="p-3 whitespace-nowrap">{log.time}</td>
                              <td className="p-3">{log.actor}</td>
                              <td className="p-3">{actionLabels[log.action] ?? log.action}</td>
                              <td className="p-3">{log.target}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
