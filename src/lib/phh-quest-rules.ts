// Pure rules of the quest system shared by the server, the popup and the page scripts.
export type QuestKind = "main" | "side" | "hint";
export type QuestStatus = "pending" | "accepted" | "completed";

/** One quest as its player may see it; a hint's title and content stay null until accepted. */
export interface MyQuest {
  id: string;
  kind: QuestKind;
  status: QuestStatus;
  rewardHK: number;
  title: string | null;
  content: string | null;
  assignedAt: string;
  completedAt: string | null;
}

export const KIND_LABEL: Record<QuestKind, string> = {
  main: "Nhiệm vụ chính",
  side: "Nhiệm vụ phụ",
  hint: "Hint ẩn",
};

function parseQuest(value: unknown): MyQuest | null {
  if (typeof value !== "object" || value === null) return null;
  const row = value as Record<string, unknown>;
  const { id, kind, status, rewardHK, title, content, assignedAt, completedAt } = row;
  if (typeof id !== "string") return null;
  if (kind !== "main" && kind !== "side" && kind !== "hint") return null;
  if (status !== "pending" && status !== "accepted" && status !== "completed") return null;
  return {
    id,
    kind,
    status,
    rewardHK: typeof rewardHK === "number" ? rewardHK : 0,
    title: typeof title === "string" ? title : null,
    content: typeof content === "string" ? content : null,
    assignedAt: typeof assignedAt === "string" ? assignedAt : "",
    completedAt: typeof completedAt === "string" ? completedAt : null,
  };
}

export function parseMyQuests(value: unknown): { active: boolean; items: MyQuest[] } {
  if (typeof value !== "object" || value === null) return { active: false, items: [] };
  const { active, items } = value as Record<string, unknown>;
  const list = Array.isArray(items) ? items.map(parseQuest) : [];
  return { active: active === true, items: list.filter((item) => item !== null) };
}

/** The lock-screen text. It never carries a hint's title, which its player has not unlocked yet. */
/** A staff announcement as a device notification, kept within what push services accept. */
export function noticePushText(title: string, body: string): { title: string; body: string } {
  const cut = (text: string, max: number) => {
    const chars = [...text.trim()];
    return chars.length > max ? `${chars.slice(0, max - 1).join("")}…` : chars.join("");
  };
  return { title: cut(title, 120), body: cut(body, 500) || "Mở Phủ Hách Hòa để xem." };
}

export function questPushText(quests: ReadonlyArray<{ kind: string; title: string }>): {
  title: string;
  body: string;
} {
  const title = "Phủ Hách Hòa";
  const [first] = quests;
  if (!first || quests.length > 1) {
    return { title, body: `Bạn có ${quests.length} nhiệm vụ mới đang chờ xác nhận.` };
  }
  if (first.kind === "hint") return { title, body: "Một hint ẩn vừa được gửi riêng cho bạn." };
  const label = first.kind === "main" ? KIND_LABEL.main : KIND_LABEL.side;
  return { title, body: `${label} mới: ${first.title}` };
}
