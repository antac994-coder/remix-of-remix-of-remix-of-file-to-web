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

describe("rules the page shows match the rules the server applies", () => {
  const sql = readFileSync("database/12_document_gaps.sql", "utf8");
  const ui = readFileSync("public/phh/rules-ui.js", "utf8");

  it("prices every Đoạn Huyền Cục rank the same on the page and on the server", () => {
    const server = [...sql.matchAll(/"(a[1-6])":\["[^"]+",(\d+),(\d+)\]/g)].map((m) => `${m[1]}:${m[2]}:${m[3]}`);
    const page = [...ui.matchAll(/key: '(a[1-6])', name: '[^']+', pts: \d+, hk: (\d+), hb: (\d+)/g)].map((m) => `${m[1]}:${m[2]}:${m[3]}`);
    expect(server).toHaveLength(6);
    expect(page).toEqual(server);
  });

  it("lists the same merit milestones as the server pays", () => {
    const serverSteps = [...sql.matchAll(/"at":(\d+)/g)].map((m) => Number(m[1]));
    const pageSteps = [...ui.matchAll(/\[(\d+), '/g)].map((m) => Number(m[1]));
    expect(serverSteps).toEqual([800, 1500, 2300, 3200, 4200, 5200, 6300, 7500, 250, 500, 800, 1100, 1400, 1750, 2100, 2500]);
    expect([...pageSteps].sort((a, b) => a - b)).toEqual([...serverSteps].sort((a, b) => a - b));
  });

  it("pays a scored case by the documented bands and caps a main-route scene at 3 hours", () => {
    expect(sql).toContain("when _score < 6 then 35 when _score < 7 then 50 when _score < 8 then 70 when _score < 9 then 100 when _score < 10 then 200 else 300");
    expect(sql).toContain("_hours > 3 then raise exception 'scene_too_long'");
  });
});

describe("player transfers and case files", () => {
  const sql = readFileSync("database/13_player_transfers.sql", "utf8");
  const ui = readFileSync("public/phh/rules-ui.js", "utf8");
  const body = (name: string) => sql.slice(sql.indexOf(`FUNCTION public.${name}(`), sql.indexOf("$function$;", sql.indexOf(`FUNCTION public.${name}(`)));

  it("never lets Tử sĩ or Gia đinh change hands, on the page or on the server", () => {
    expect(body("guard_lend")).toContain("_unit in ('tusi', 'giadinh') then raise exception 'guard_fixed'");
    const lendable = [...(/const LENDABLE = \[(.*)\];/.exec(ui)?.[1] ?? "").matchAll(/key: '(\w+)'/g)].map((m) => m[1]);
    expect(lendable).toEqual(["amve", "thive", "hove"]);
  });

  it("accepts two case files per player and case, each with a web link", () => {
    expect(body("matvong_submit_case")).toContain(">= 2 then raise exception 'case_quota'");
    expect(body("matvong_submit_case")).toContain("raise exception 'bad_link'");
    expect(sql).toContain("REVOKE ALL ON FUNCTION public.matvong_submit_deduction(text, text, text) FROM PUBLIC, anon, authenticated;");
  });

  it("draws a Thế gia vọng tộc rumor for 15 people of the Đại tộc and Trung tộc", () => {
    expect(body("phh_rumor_reaches")).toContain("in ('Đại tộc', 'Trung tộc')");
    expect(body("phh_rumor_reaches")).toContain("limit 15");
  });
});
