// Netlify backend client of the Doanh tạo kiến trúc page (/kien-truc): which plans the signed-in
// player may open or save, and loading and saving them. The page script
// (public/phh/arch/arch-app.js) only talks to window.PHH_ARCH_CLOUD; who may read or change a
// plan is decided by the database.
import imagesAsset from "@/assets/phh/phh-arch-images.json.asset.json";
import { readPlayerSession } from "./phh-auth";
import { phhData as supabase } from "./phh-data";
import type { Json } from "@/integrations/supabase/types";

import {
  droppedPieces,
  parsePlanKey,
  planKey,
  sanitizePlan,
  type ArchPlan,
} from "./phh-arch-plan";

export interface ArchTarget {
  key: string;
  scope: "personal" | "clan";
  clanId: string | null;
  label: string;
  canEdit: boolean;
}

export interface ArchOverviewEntry extends ArchTarget {
  name: string;
  itemCount: number;
  updatedAt: string | null;
}

export type ArchSaveFailure =
  | "not_signed_in"
  | "not_allowed"
  | "too_large"
  | "not_loaded"
  | "failed";

interface ArchCloudApi {
  signedIn: boolean;
  targets: ArchTarget[];
  initialKey: string;
  load(
    key: string,
  ): Promise<
    { ok: true; plan: { name: string; data: ArchPlan; updatedAt: string } | null } | { ok: false }
  >;
  save(
    key: string,
    name: string,
    plan: unknown,
  ): Promise<{ ok: true; dropped: number } | { ok: false; reason: ArchSaveFailure }>;
}

declare global {
  interface Window {
    PHH_ARCH_CLOUD?: ArchCloudApi;
    PHH_ARCH_IMAGES?: Record<string, string>;
  }
}

const PERSONAL_LABEL = "Hậu viện cá nhân";

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

async function currentUserId(): Promise<string | null> {
  const user = await readPlayerSession().catch(() => null);
  return user?.id ?? null;
}

/** The plans this account can open. Signed-out visitors get a personal draft they cannot save. */
export async function fetchArchTargets(): Promise<{ userId: string | null; targets: ArchTarget[] }> {
  const userId = await currentUserId();
  const personal: ArchTarget = {
    key: "personal",
    scope: "personal",
    clanId: null,
    label: PERSONAL_LABEL,
    canEdit: false,
  };
  if (!userId) return { userId, targets: [personal] };
  const { data, error } = await supabase.rpc("architecture_plan_targets");
  if (error) {
    console.error("[phh-arch] could not list plans", error.message);
    return { userId, targets: [personal] };
  }
  const payload = asRecord(data);
  personal.canEdit = payload["personal"] === true;
  const targets = [personal];
  const clans = Array.isArray(payload["clans"]) ? payload["clans"] : [];
  for (const entry of clans) {
    const clan = asRecord(entry);
    const id = clan["id"];
    if (typeof id !== "string" || !id) continue;
    const name = typeof clan["name"] === "string" && clan["name"] ? clan["name"] : id;
    targets.push({
      key: planKey({ scope: "clan", clanId: id }),
      scope: "clan",
      clanId: id,
      label: `Gia tộc ${name}`,
      canEdit: clan["canEdit"] === true,
    });
  }
  return { userId, targets };
}

/** Every plan this account can open, with what has been saved in it so far. */
export async function fetchArchOverview(): Promise<ArchOverviewEntry[]> {
  const { userId, targets } = await fetchArchTargets();
  const entries: ArchOverviewEntry[] = targets.map((target) => ({
    ...target,
    name: "",
    itemCount: 0,
    updatedAt: null,
  }));
  if (!userId) return entries;
  const { data, error } = await supabase
    .from("architecture_plans")
    .select("scope, owner_id, clan_id, name, item_count, updated_at")
    .order("updated_at", { ascending: false })
    .limit(200);
  if (error) {
    console.error("[phh-arch] could not read saved plans", error.message);
    return entries;
  }
  for (const row of data) {
    const entry = entries.find((candidate) =>
      row.scope === "clan"
        ? candidate.clanId === row.clan_id
        : candidate.scope === "personal" && row.owner_id === userId,
    );
    if (!entry) continue;
    entry.name = row.name;
    entry.itemCount = row.item_count;
    entry.updatedAt = row.updated_at;
  }
  return entries;
}

function saveFailure(message: string, code: string | undefined): ArchSaveFailure {
  if (message.includes("plan_too_large")) return "too_large";
  if (code === "42501" || message.includes("row-level security")) return "not_allowed";
  return "failed";
}

/** Prepares window.PHH_ARCH_CLOUD and the sprite pack; call before injecting the page script. */
export async function initPhhArch(): Promise<string | null> {
  const [{ userId, targets }, images] = await Promise.all([
    fetchArchTargets(),
    fetch(imagesAsset.url)
      .then((response) => (response.ok ? (response.json() as Promise<unknown>) : {}))
      .catch(() => ({})),
  ]);
  const pack: Record<string, string> = {};
  for (const [id, src] of Object.entries(asRecord(images))) {
    if (typeof src === "string" && src.startsWith("data:image/")) pack[id] = src;
  }
  window.PHH_ARCH_IMAGES = pack;

  const rowIds = new Map<string, string>();
  // Plans whose saved copy could not be read: saving one would replace it with the blank start.
  const unread = new Set<string>();
  const requested = new URLSearchParams(window.location.search).get("plan");
  const requestedRef = parsePlanKey(requested);
  const requestedKey = requestedRef ? planKey(requestedRef) : "personal";

  function findTarget(key: string): ArchTarget | undefined {
    return targets.find((target) => target.key === key);
  }

  async function findRow(target: ArchTarget) {
    const query = supabase
      .from("architecture_plans")
      .select("id, name, data, updated_at")
      .eq("scope", target.scope);
    const scoped =
      target.scope === "clan" && target.clanId
        ? query.eq("clan_id", target.clanId)
        : query.eq("owner_id", userId ?? "");
    return scoped.maybeSingle();
  }

  window.PHH_ARCH_CLOUD = {
    signedIn: userId !== null,
    targets,
    initialKey: findTarget(requestedKey) ? requestedKey : "personal",

    async load(key) {
      const target = findTarget(key);
      if (!target || !userId) return { ok: true, plan: null };
      const { data, error } = await findRow(target);
      if (error) {
        console.error("[phh-arch] could not load plan", error.message);
        unread.add(key);
        return { ok: false };
      }
      unread.delete(key);
      if (!data) return { ok: true, plan: null };
      rowIds.set(key, data.id);
      return {
        ok: true,
        plan: { name: data.name, data: sanitizePlan(data.data), updatedAt: data.updated_at },
      };
    },

    async save(key, name, plan) {
      const target = findTarget(key);
      if (!userId) return { ok: false, reason: "not_signed_in" };
      if (!target || !target.canEdit) return { ok: false, reason: "not_allowed" };
      if (unread.has(key)) return { ok: false, reason: "not_loaded" };
      const stored = sanitizePlan(plan);
      const dropped = droppedPieces(plan, stored);
      const data = stored as unknown as NonNullable<Json>;
      const cleanName = name.trim().slice(0, 80);

      let id = rowIds.get(key);
      if (!id) {
        const existing = await findRow(target);
        if (existing.data) {
          id = existing.data.id;
          rowIds.set(key, id);
        }
      }
      if (id) {
        const { data: rows, error } = await supabase
          .from("architecture_plans")
          .update({ name: cleanName, data })
          .eq("id", id)
          .select("id");
        if (error) return { ok: false, reason: saveFailure(error.message, error.code) };
        // No row back means the database did not let this account change the plan.
        return rows.length ? { ok: true, dropped } : { ok: false, reason: "not_allowed" };
      }
      const { data: rows, error } = await supabase
        .from("architecture_plans")
        .insert(
          target.scope === "clan" && target.clanId
            ? { scope: "clan", clan_id: target.clanId, name: cleanName, data }
            : { scope: "personal", owner_id: userId, name: cleanName, data },
        )
        .select("id");
      if (error) return { ok: false, reason: saveFailure(error.message, error.code) };
      const created = rows[0];
      if (created) rowIds.set(key, created.id);
      return { ok: true, dropped };
    },
  };
  return userId;
}
