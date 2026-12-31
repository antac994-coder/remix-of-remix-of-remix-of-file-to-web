import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const texts = JSON.parse(readFileSync("public/phh/ref-docs.json", "utf8")) as Record<string, unknown[]>;
const script = readFileSync("public/phh/app-1.js", "utf8");
const list = script.slice(script.indexOf("const REF_DOCS = ["), script.indexOf("let refDocsLoading"));
const slugs = [...list.matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1] ?? "");

describe("reference library", () => {
  it("has a text for every listed document and lists every text", () => {
    expect(slugs.length).toBeGreaterThan(0);
    expect([...slugs].sort()).toEqual(Object.keys(texts).sort());
    for (const slug of slugs) expect(texts[slug]?.length, slug).toBeGreaterThan(0);
  });

  it("keeps staff-only facts out of the public text", () => {
    const all = JSON.stringify(texts);
    // The fake-money twist, hidden identities and investigation odds are revealed only in play.
    for (const secret of ["Phủ Bạc", "Lý Hiểu", "Tỷ lệ kết quả"]) expect(all).not.toContain(secret);
  });
});
