import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

type Box = { x0: number; y0: number; x1: number; y1: number };
type Item = { id: string; selected: boolean; dimmed: boolean; dot: Box | null; box: Box };

const host: { PHH_MAP_LABELS?: { pickLabels: (items: Item[], zoomed: boolean) => Set<string> } } = {};
new Function("window", readFileSync("public/phh/map-labels.js", "utf8"))(host);
const pick = (items: Item[], zoomed: boolean) => [...host.PHH_MAP_LABELS!.pickLabels(items, zoomed)].sort();

const at = (id: string, x: number, selected = false): Item => ({
  id,
  selected,
  dimmed: false,
  dot: { x0: x - 5, y0: 0, x1: x + 5, y1: 10 },
  box: { x0: x - 30, y0: 12, x1: x + 30, y1: 24 },
});

// Chủ trang: "chỉ hiện nhãn của công trình đang chọn; các nhãn khác chỉ hiện khi phóng to".
describe("nhãn trên bản đồ", () => {
  it("chưa phóng to: chỉ công trình đang chọn có nhãn", () => {
    expect(pick([at("a", 0), at("b", 200, true), at("c", 400)], false)).toEqual(["b"]);
  });

  it("phóng to: các nhãn khác hiện ra", () => {
    expect(pick([at("a", 0), at("b", 200, true), at("c", 400)], true)).toEqual(["a", "b", "c"]);
  });

  it("phóng to mà còn đè nhau: giữ nhãn đang chọn, nhãn đè lên nó chờ phóng to thêm", () => {
    expect(pick([at("a", 170), at("b", 200, true), at("c", 400)], true)).toEqual(["b", "c"]);
  });
});
