import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requirePhhPlayer } from "./phh-auth-middleware";

const kindSchema = z.enum(["violation", "commerce"]);
const idSchema = z.uuid();

export type PlayerSubmission = {
  id: string;
  player: string;
  title: string;
  body: string;
  link: string;
  status: "pending" | "accepted" | "rejected";
  review: string;
  created_at: string;
};
export type SubmissionList = { staff: boolean; canSubmit: boolean; items: PlayerSubmission[] };
const errorText: Record<string, string> = {
  not_allowed: "Tài khoản hiện tại chưa có quyền thực hiện thao tác này.",
  commerce_ineligible: "Thương hộ hệ thống chỉ dành cho người chơi ngoài gia tộc, Hậu cung, Hậu viện và Hoàng thất.",
  duplicate_submission: "Đơn này đã được gửi.",
  commerce_pending: "Bạn đã có một đơn thương hộ đang chờ xét.",
  already_reviewed: "Đơn này đã được xử lý. Hãy tải lại danh sách.",
};
function submissionError(error: unknown) {
  return { ok: false as const, message: error instanceof Error
    ? errorText[error.message] ?? "Chưa lưu được. Hãy kiểm tra nội dung rồi thử lại."
    : "Chưa lưu được. Hãy thử lại." };
}

export const readSubmissions = createServerFn({ method: "GET" })
  .inputValidator(kindSchema)
  .handler(async ({ data }) => {
    const { getPlayerSession } = await import("./phh-identity.server");
    const user = await getPlayerSession();
    if (!user) return null;
    const { withPlayer } = await import("./phh-db.server");
    return withPlayer(user.id, async client => {
      const result = await client.query<{ result: SubmissionList }>(
        "SELECT public.phh_submission_list($1) AS result", [data],
      );
      return result.rows[0]?.result ?? { staff: false, canSubmit: false, items: [] };
    });
  });

export const createSubmission = createServerFn({ method: "POST" })
  .middleware([requirePhhPlayer])
  .inputValidator(z.object({
    kind: kindSchema,
    title: z.string().trim().min(1).max(160),
    body: z.string().trim().min(1).max(2000),
    link: z.url({ protocol: /^https$/ }).max(500),
  }))
  .handler(async ({ data, context }) => {
    try {
      const { withPlayer } = await import("./phh-db.server");
      await withPlayer(context.userId, client => client.query(
        "SELECT public.phh_submission_add($1,$2,$3,$4)", [data.kind, data.title, data.body, data.link],
      ));
      return { ok: true as const };
    } catch (error) { return submissionError(error); }
  });

export const decideSubmission = createServerFn({ method: "POST" })
  .middleware([requirePhhPlayer])
  .inputValidator(z.object({ id: idSchema, accept: z.boolean(), review: z.string().trim().max(600) }))
  .handler(async ({ data, context }) => {
    try {
      const { withPlayer } = await import("./phh-db.server");
      await withPlayer(context.userId, client => client.query(
        "SELECT public.phh_submission_decide($1,$2,$3)", [data.id, data.accept, data.review],
      ));
      return { ok: true as const };
    } catch (error) { return submissionError(error); }
  });
