// Builds public/phh/tailwind.css: the Tailwind v3 utilities the vanilla pages use, generated
// ahead of time from their markup and scripts. Run `bun run build:phh-css` after changing a
// class name in content/, public/phh/ or the route files that wrap them.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = process.argv[2] ? resolve(process.argv[2]) : join(root, "public/phh/tailwind.css");

// public/phh/tailwind-config.js stays the one place the theme is written; it assigns
// `tailwind.config = {...}`, which is evaluated here.
const tailwind = {};
new Function("tailwind", readFileSync(join(root, "public/phh/tailwind-config.js"), "utf8"))(tailwind);

const work = mkdtempSync(join(tmpdir(), "phh-tw-"));
const config = {
  ...tailwind.config,
  content: [
    "content/*.html",
    "public/phh/**/*.js",
    "src/routes/__root.tsx",
    "src/routes/index.tsx",
    "src/routes/kien-truc.tsx",
  ].map((p) => join(root, p)),
};
writeFileSync(join(work, "tailwind.config.cjs"), `module.exports = ${JSON.stringify(config)};`);
writeFileSync(join(work, "in.css"), "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n");

execFileSync(
  process.execPath,
  [
    join(root, "node_modules/tailwindcss3/lib/cli.js"),
    "-c", join(work, "tailwind.config.cjs"),
    "-i", join(work, "in.css"),
    "-o", out,
    "--minify",
  ],
  { stdio: ["ignore", "inherit", "inherit"] },
);
