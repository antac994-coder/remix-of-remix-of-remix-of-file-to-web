import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

type Piece = { w: number; h: number; linear: boolean };
type Placed = Piece & { uid: string; x: number; y: number };
type Result = { x: number; y: number; flipped: boolean; ok: boolean; snapped: boolean; links: { x: number; y: number }[] };
type Input = { gridSize: number; items: Placed[]; piece: Piece; x: number; y: number; flipped: boolean; enabled?: boolean };

const host: { PHH_ARCH_SNAP?: { resolveSnap: (input: Input) => Result } } = {};
new Function("window", readFileSync("public/phh/arch/arch-snap.js", "utf8"))(host);
const snap = (input: Omit<Input, "gridSize">) => host.PHH_ARCH_SNAP!.resolveSnap({ gridSize: 20, ...input });

const wall: Piece = { w: 3, h: 1, linear: true };
const house: Piece = { w: 2, h: 2, linear: false };
const tree: Piece = { w: 1, h: 1, linear: false };

// Quy tắc "đồ dính vào nhau" của trang Doanh Tạo Kiến Trúc.
describe("hút dính khi xếp đồ", () => {
  const placedWall: Placed = { uid: "a", x: 5, y: 5, ...wall };

  it("tường đặt lệch gần đầu tường khác thì nối thẳng hàng", () => {
    const r = snap({ items: [placedWall], piece: wall, x: 9, y: 6, flipped: false });
    expect(r).toMatchObject({ x: 8, y: 5, flipped: false, ok: true, snapped: true });
  });

  it("tường vuông góc chạm đầu tường thì giữ hướng để bẻ góc", () => {
    const r = snap({ items: [placedWall], piece: wall, x: 8, y: 5, flipped: true });
    expect(r).toMatchObject({ x: 8, y: 5, flipped: true, ok: true, snapped: false });
    expect(r.links).toEqual([{ x: 7, y: 5 }]);
  });

  it("trỏ vào chỗ đã có tường thì trượt ra nối tiếp ở đầu", () => {
    const r = snap({ items: [placedWall], piece: wall, x: 6, y: 5, flipped: false });
    expect(r).toMatchObject({ x: 8, y: 5, ok: true, snapped: true });
  });

  it("hai công trình cách nhau một ô thì áp sát vào nhau", () => {
    const r = snap({ items: [{ uid: "h", x: 5, y: 5, ...house }], piece: house, x: 8, y: 5, flipped: false });
    expect(r).toMatchObject({ x: 7, y: 5, snapped: true });
  });

  it("cây 1 ô và đồ ở xa không bị kéo đi", () => {
    const items = [{ uid: "h", x: 5, y: 5, ...house }];
    expect(snap({ items, piece: tree, x: 8, y: 5, flipped: false })).toMatchObject({ x: 8, y: 5, snapped: false });
    expect(snap({ items, piece: house, x: 12, y: 12, flipped: false })).toMatchObject({ x: 12, y: 12, snapped: false });
  });

  it("tắt hút dính thì đặt đúng ô con trỏ", () => {
    const r = snap({ items: [placedWall], piece: wall, x: 9, y: 6, flipped: false, enabled: false });
    expect(r).toMatchObject({ x: 9, y: 6, snapped: false });
  });

  it("không bao giờ đặt chồng lên đồ khác hay ra ngoài lưới", () => {
    const r = snap({ items: [placedWall], piece: wall, x: 18, y: 5, flipped: false });
    expect(r.ok).toBe(false);
  });
});
