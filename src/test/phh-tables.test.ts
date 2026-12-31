import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

type Tables = { shouldStack: (columns: number, rows: string[][], forced: boolean) => boolean };
const host: { PHH_TABLES?: Tables } = {};
new Function("window", "document", readFileSync("public/phh/tables.js", "utf8"))(host, undefined);
const { shouldStack } = host.PHH_TABLES!;

// Chủ trang: mọi tab phải co giãn hợp lý trên điện thoại.
describe("bảng trên điện thoại", () => {
  it("bảng nhiều cột có đoạn chữ dài thì chuyển thành thẻ", () => {
    expect(shouldStack(4, [["Tử sĩ", "20", "0", "x".repeat(90)]], false)).toBe(true);
  });
  it("bảng số liệu hoặc bảng ít cột thì giữ nguyên dạng bảng", () => {
    expect(shouldStack(6, [["Huyện nam", "10", "2", "1", "0", "54"]], false)).toBe(false);
    expect(shouldStack(2, [["Ám Vệ", "x".repeat(90)]], false)).toBe(false);
  });
});
