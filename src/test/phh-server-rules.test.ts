import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sql = readFileSync("database/10_server_rules.sql", "utf8");
const script = readFileSync("public/phh/app-1.js", "utf8");

describe("rules the server owns", () => {
  it("keeps every clue's text out of the page scripts", () => {
    const texts = [...sql.matchAll(/^\(\d+, '(\{.*\})'::jsonb\)/gm)].map((m) => {
      const clue = JSON.parse((m[1] ?? "").replaceAll("''", "'")) as { text: string };
      return clue.text;
    });
    expect(texts).toHaveLength(120);
    const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => readFileSync(`public/phh/app-${n}.js`, "utf8")).join("\n");
    expect(texts.filter((text) => pages.includes(text))).toEqual([]);
  });

  it("shows the wheel's prizes in the order the server pays them", () => {
    const units: Record<string, string> = { hb: "HB", hk: "HK", giadinh: "Gia đinh", hove: "Hộ viện", thive: "Thị vệ", amve: "Ám vệ", tusi: "Tử sĩ", tokens: "lệnh" };
    const prizes = JSON.parse(/prizes constant jsonb := '(\[\[.*\]\])';/.exec(sql)?.[1] ?? "[]") as [string, number | string][];
    const list = script.slice(script.indexOf("const TQTP_SLOTS = ["), script.indexOf("window.PHH_OWN_ACCOUNT"));
    const labels = [...list.matchAll(/label: "([^"]+)"/g)].map((m) => m[1]);
    expect(labels).toHaveLength(31);
    prizes.forEach(([kind, amount], i) => {
      if (kind !== "quest") expect(labels[i]).toBe(`${amount} ${units[kind]}`);
    });
  });

  it("uses the documented odds, which add up to 100", () => {
    const weights = JSON.parse(/SET tqtp_weights = '(\[[^']+\])'/.exec(sql)?.[1] ?? "[]") as number[];
    expect(weights).toHaveLength(31);
    expect(weights.reduce((a, b) => a + b, 0)).toBe(100);
  });
});
