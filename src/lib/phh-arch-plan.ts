// The saved form of an architecture plan (Doanh tạo kiến trúc) and the rules every plan is held
// to before it is stored or drawn. Kept free of browser APIs so it can be tested.

export const ARCH_GRID_SIZES = [12, 16, 18, 20, 24] as const;
export const ARCH_DEFAULT_GRID = 20;
export const ARCH_MAX_ITEMS = 2000;
export const ARCH_MAX_FLOOR = 4;
/** Sprites a player uploads live only in that browser session, so they are never stored. */
export const ARCH_CUSTOM_PREFIX = "custom_";

export interface ArchItem {
  assetId: string;
  x: number;
  y: number;
  flipped: boolean;
  floor: number;
}

export interface ArchPlan {
  gridSize: number;
  ground: Record<string, string>;
  zones: Record<string, string>;
  items: ArchItem[];
}

export type ArchPlanRef = { scope: "personal" } | { scope: "clan"; clanId: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStorableId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 60 &&
    !value.startsWith(ARCH_CUSTOM_PREFIX)
  );
}

function inGrid(value: unknown, gridSize: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value < gridSize;
}

/** Cells are keyed "x,y"; cells outside the grid or without a storable id are dropped. */
function sanitizeCells(input: unknown, gridSize: number): Record<string, string> {
  const cells: Record<string, string> = {};
  if (!isRecord(input)) return cells;
  for (const [key, value] of Object.entries(input)) {
    const match = /^(\d{1,2}),(\d{1,2})$/.exec(key);
    if (!match || !isStorableId(value)) continue;
    if (!inGrid(Number(match[1]), gridSize) || !inGrid(Number(match[2]), gridSize)) continue;
    cells[key] = value;
  }
  return cells;
}

export function sanitizePlan(input: unknown): ArchPlan {
  const source = isRecord(input) ? input : {};
  const rawGrid = source["gridSize"];
  const gridSize = ARCH_GRID_SIZES.find((size) => size === rawGrid) ?? ARCH_DEFAULT_GRID;
  const items: ArchItem[] = [];
  const rawItems = Array.isArray(source["items"]) ? source["items"] : [];
  for (const raw of rawItems) {
    if (items.length >= ARCH_MAX_ITEMS) break;
    if (!isRecord(raw)) continue;
    const assetId = raw["assetId"];
    const x = raw["x"];
    const y = raw["y"];
    if (!isStorableId(assetId) || !inGrid(x, gridSize) || !inGrid(y, gridSize)) continue;
    const rawFloor = raw["floor"];
    const floor =
      typeof rawFloor === "number" && Number.isInteger(rawFloor)
        ? Math.min(ARCH_MAX_FLOOR, Math.max(1, rawFloor))
        : 1;
    items.push({ assetId, x, y, flipped: raw["flipped"] === true, floor });
  }
  return {
    gridSize,
    ground: sanitizeCells(source["ground"], gridSize),
    zones: sanitizeCells(source["zones"], gridSize),
    items,
  };
}

/**
 * How many pieces of what the builder shows cannot be stored (outside the plot, unknown shape).
 * The page tells the player instead of losing them silently.
 */
export function droppedPieces(input: unknown, stored: ArchPlan): number {
  const source = isRecord(input) ? input : {};
  const size = (value: unknown) =>
    Array.isArray(value) ? value.length : isRecord(value) ? Object.keys(value).length : 0;
  const shown = size(source["items"]) + size(source["ground"]) + size(source["zones"]);
  const kept =
    stored.items.length + Object.keys(stored.ground).length + Object.keys(stored.zones).length;
  return Math.max(0, shown - kept);
}

/** "personal" or "clan:<id>", as used in the page address and the plan picker. */
export function parsePlanKey(raw: unknown): ArchPlanRef | null {
  if (raw === "personal") return { scope: "personal" };
  if (typeof raw === "string" && raw.startsWith("clan:") && raw.length > 5 && raw.length <= 85) {
    return { scope: "clan", clanId: raw.slice(5) };
  }
  return null;
}

export function planKey(ref: ArchPlanRef): string {
  return ref.scope === "personal" ? "personal" : `clan:${ref.clanId}`;
}
