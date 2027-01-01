import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { expect, it } from "vitest";

it("ships an original file at every Lovable asset URL", () => {
  const manifestDir = "src/assets/phh";
  const manifestFiles = readdirSync(manifestDir).filter((name) => name.endsWith(".asset.json"));
  expect(manifestFiles.length).toBeGreaterThan(0);

  for (const name of manifestFiles) {
    const { url, size } = JSON.parse(readFileSync(join(manifestDir, name), "utf8")) as {
      url: string;
      size: number;
    };
    const file = statSync(join("public", url));
    expect(file.isFile(), url).toBe(true);
    expect(file.size, url).toBe(size);
  }
});

it("ships the WOFF2 subsets referenced by the local Google Fonts stylesheet", () => {
  const fontDir = "public/phh/fonts/google";
  const stylesheet = readFileSync(join(fontDir, "fonts.css"), "utf8");
  const sources = [...stylesheet.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1] ?? "");
  expect(sources.length).toBeGreaterThan(0);

  for (const source of new Set(sources)) {
    expect(source).toMatch(/^\.\//);
    const font = readFileSync(join(fontDir, source));
    expect(font.toString("ascii", 0, 4), source).toBe("wOF2");
  }
});
