import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { readPlayerSession } from "@/lib/phh-auth";
import {
  createSubmission, decideSubmission, readSubmissions, type SubmissionList,
} from "@/lib/phh-submissions.functions";
import styles from "../styles.css?url";

export const Route = createFileRoute("/don-tu")({
  validateSearch: (search: Record<string, unknown>) => ({
    loai: search["loai"] === "thuong-ho" ? "thuong-ho" as const
      : search["loai"] === "hon-thu" ? "hon-thu" as const
      : "bao-vi-pham" as const,
  }),
  head: () => ({ meta: [{ title: "Đơn từ · Phủ Hách Hòa" }], links: [{ rel: "stylesheet", href: styles }] }),
  component: Submissions,
});

function Submissions() {
  const { loai } = Route.useSearch();
  const kind = loai === "thuong-ho" ? "commerce" : loai === "hon-thu" ? "marriage" : "violation";
  const commerce = kind === "commerce";
  const marriage = kind === "marriage";
  const kindLabel = commerce ? "Đăng ký thương hộ hệ thống" : marriage ? "Đăng ký hôn thư" : "Báo vi phạm";
  const [records, setRecords] = useState<SubmissionList>();
  const [access, setAccess] = useState<"loading" | "guest" | "ready" | "error">("loading");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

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
      const value = await readSubmissions({ data: kind });
      if (!pending) return;
      setRecords(value ?? undefined);
      setAccess(value ? "ready" : "guest");
    })().catch(() => {
      if (pending) setAccess("error");
    });
    return () => { pending = false; };
  }, [kind]);

  async function reload() {
    const value = await readSubmissions({ data: kind });
    setRecords(value ?? undefined);
    setAccess(value ? "ready" : "guest");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setBusy(true);
    try {
      const result = await createSubmission({ data: {
        kind, title: String(values.get("title")), body: String(values.get("body")), link: String(values.get("link")),
        rpComments: marriage ? Number(values.get("rpComments")) : undefined,
        interactComments: marriage ? Number(values.get("interactComments")) : undefined,
      } });
      setMessage(result.ok ? "Đã gửi đơn cho QTV." : result.message);
      if (result.ok) { form.reset(); await reload(); }
    } catch { setMessage("Chưa gửi được đơn. Hãy thử lại."); }
    finally { setBusy(false); }
  }

  async function decide(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const values = new FormData(event.currentTarget, (event.nativeEvent as SubmitEvent).submitter);
    setBusy(true);
    try {
      const result = await decideSubmission({ data: {
        id, accept: values.get("decision") === "accept", review: String(values.get("review") || ""),
      } });
      setMessage(result.ok ? "Đã ghi nhận quyết định." : result.message);
      await reload();
    } catch { setMessage("Chưa cập nhật được đơn. Hãy thử lại."); }
    finally { setBusy(false); }
  }

  const field = "block mt-1 w-full rounded border border-[#b6a779] bg-white p-2 text-[#20382f]";
  const action = "rounded bg-[#244c3f] px-4 py-2 font-semibold text-white disabled:opacity-50";
  return (
    <main className="min-h-screen bg-[#f3ede0] px-5 py-8 text-[#20382f]">
      <div className="mx-auto max-w-3xl space-y-6">
        <nav aria-label="Đơn từ" className="flex flex-wrap gap-4 text-sm underline">
          <a href="/">Phủ Hách Hòa</a>
          <a href="/don-tu?loai=bao-vi-pham" aria-current={!commerce && !marriage ? "page" : undefined}>Báo vi phạm</a>
          <a href="/don-tu?loai=thuong-ho" aria-current={commerce ? "page" : undefined}>Thương hộ hệ thống</a>
          <a href="/don-tu?loai=hon-thu" aria-current={marriage ? "page" : undefined}>Hôn thư</a>
        </nav>
        <h1 className="font-serif text-3xl font-bold">{kindLabel}</h1>
        {access === "loading" && <p role="status">Đang tải...</p>}
        {access === "guest" && <p>Hãy <a href="/?muc=tai-khoan" className="underline">đăng nhập vào Phủ</a> để sử dụng mục đơn từ.</p>}
        {access === "error" && <p role="alert">Chưa tải được mục đơn từ. Hãy tải lại trang để thử lại.</p>}
        {access === "ready" && !records?.staff && !records?.canSubmit && <p>Hồ sơ cần được duyệt trước khi gửi đơn.</p>}
        {access === "ready" && records?.canSubmit && (
          <form onSubmit={submit} className="space-y-4 rounded border border-[#b6a779] bg-[#fffaf0] p-5">
            <label className="block font-semibold">{commerce ? "Tên tiệm" : marriage ? "Tên hai người trong hôn thư" : "Tiêu đề báo cáo"}
              <input name="title" maxLength={160} required className={field} />
            </label>
            <label className="block font-semibold">{commerce ? "Mặt hàng, giá dự kiến và đặc điểm của tiệm" : marriage ? "Mạch tình cảm của hai người" : "Nội dung vi phạm"}
              <textarea name="body" maxLength={2000} required rows={5} className={field} />
            </label>
            {marriage && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block font-semibold">Số cmts roleplay hợp lệ
                  <input name="rpComments" type="number" min={0} max={9999} required className={field} />
                </label>
                <label className="block font-semibold">Số lượt tương tác trực tiếp
                  <input name="interactComments" type="number" min={0} max={9999} required className={field} />
                </label>
              </div>
            )}
            <label className="block font-semibold">{commerce ? "Đường dẫn ảnh sản phẩm" : "Đường dẫn bài viết"}
              <input name="link" type="url" maxLength={500} pattern="https://.+" required className={field} />
            </label>
            <button disabled={busy} className={action} type="submit">Gửi cho QTV</button>
          </form>
        )}
        {message && <p role="status">{message}</p>}
        {access === "ready" && records && <section className="space-y-3" aria-label={records.staff ? "Đơn cần xét" : "Đơn đã gửi"}>
          <h2 className="font-serif text-xl font-bold">{records.staff ? "Danh sách xét duyệt" : "Đơn của tôi"}</h2>
          {records.items.length === 0 && <p>Chưa có đơn từ.</p>}
          {records.items.map(item => <article key={item.id} className="space-y-2 rounded border border-[#b6a779] bg-[#fffaf0] p-5 [overflow-wrap:anywhere]">
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-sm">{records.staff && `${item.player} · `}{{
              pending: "Chờ xét", accepted: "Đã tiếp nhận", rejected: "Không tiếp nhận",
            }[item.status]}</p>
            {marriage && item.rp_comments != null && item.interact_comments != null && (
              <p className="text-sm font-semibold">
                Cmts roleplay: {item.rp_comments} · Tương tác trực tiếp: {item.interact_comments}
              </p>
            )}
            <p className="whitespace-pre-line">{item.body}</p>
            <a href={item.link} target="_blank" rel="noreferrer" className="underline">Mở đường dẫn đính kèm</a>
            {item.review && <p className="text-sm">Phản hồi của QTV: {item.review}</p>}
            {records.staff && item.status === "pending" && (
              <form onSubmit={event => void decide(event, item.id)} className="space-y-3">
                <label className="block">Phản hồi <input name="review" maxLength={600} className={field} /></label>
                <div className="flex flex-wrap gap-2">
                  <button className={action} disabled={busy} type="submit" name="decision" value="accept">Tiếp nhận</button>
                  <button className="rounded border border-[#7a4137] px-4 py-2 text-[#7a4137]" disabled={busy} type="submit" name="decision" value="reject">Từ chối</button>
                </div>
              </form>
            )}
          </article>)}
        </section>}
      </div>
    </main>
  );
}
