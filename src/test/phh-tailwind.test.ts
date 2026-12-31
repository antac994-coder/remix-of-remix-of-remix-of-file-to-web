import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

// The vanilla pages get their Tailwind v3 utilities from the prebuilt public/phh/tailwind.css.
// A class added to their markup or scripts has no style until that file is rebuilt.
describe("public/phh/tailwind.css", () => {
  it("is up to date with the page markup and scripts (bun run build:phh-css)", () => {
    const fresh = join(mkdtempSync(join(tmpdir(), "phh-tw-test-")), "tailwind.css");
    execFileSync(process.execPath, ["scripts/build-phh-tailwind.mjs", fresh], { stdio: "ignore" });
    expect(readFileSync("public/phh/tailwind.css", "utf8")).toBe(readFileSync(fresh, "utf8"));
  }, 60_000);
});
