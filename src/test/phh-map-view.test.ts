import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

type View = {
  fitWidth: (vw: number, vh: number, ratio: number) => number;
  clampPan: (pos: number, view: number, size: number) => number;
  zoomPan: (pos: number, px: number, factor: number) => number;
  nearestPoint: (points: { x: number; y: number }[], x: number, y: number, reach: number) => number;
};
const host: { PHH_MAP_VIEW?: View } = {};
new Function("window", readFileSync("public/phh/map-view.js", "utf8"))(host);
const view = host.PHH_MAP_VIEW!;

// Chủ trang: các bản đồ phải vừa điện thoại, máy tính bảng, laptop.
describe("khung xem bản đồ", () => {
  it("cả tranh nằm gọn trong khung, dù khung hẹp hay thấp", () => {
    expect(view.fitWidth(356, 267, 4 / 3)).toBe(356);
    expect(view.fitWidth(1002, 522, 4 / 3)).toBeCloseTo(696);
  });

  it("không kéo hở mép tranh; tranh nhỏ hơn khung thì nằm giữa", () => {
    expect(view.clampPan(50, 300, 900)).toBe(0);
    expect(view.clampPan(-700, 300, 900)).toBe(-600);
    expect(view.clampPan(-10, 300, 200)).toBe(50);
  });

  it("phóng to giữ nguyên điểm dưới con trỏ", () => {
    // Điểm ở px 100 của khung là 150px trong tranh; phóng gấp đôi thì thành 300px, vẫn ở px 100.
    expect(view.zoomPan(-50, 100, 2) + 300).toBe(100);
  });

  it("chạm lệch thì chọn ghim gần nhất, xa quá thì không chọn", () => {
    const pins = [{ x: 0, y: 0 }, { x: 17, y: 0 }];
    expect(view.nearestPoint(pins, 12, 3, 22)).toBe(1);
    expect(view.nearestPoint(pins, 100, 3, 22)).toBe(-1);
  });
});
