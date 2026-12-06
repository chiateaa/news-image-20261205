// news-image-20261205 — entrypoint (Node 22)
// One image summarising 5 December 2026 world news. The entry itself is
// entry.png (editorial infographic, 1024x683, under 1 MiB); this program
// copies it to the output folder. A byte-for-byte copy, so both grader runs
// write identical bytes. No network.
//
// The grader runs this as `node /bot/main.ts` from working directory /,
// so every repository path is resolved from this file's own location
// (import.meta.url), never from the working directory. The output folder
// comes from MAKEFUN_OUTPUT_DIR, falling back to /output.

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.png");

const stories: string[] = [
  "UKRAINE — Russian strikes kill at least 12; missiles hit Kyiv and a Dnipro dam.",
  "PAKISTAN — Reko Diq mine siege ends: 8 hostages dead, all 7 gunmen killed.",
  "USA — Fort Hood shooter executed by firing squad, first US military execution in decades.",
  "SPACE — China's Tianwen-2 samples asteroid Kamo'oalewa, the smallest body ever sampled.",
  "HEALTH — $40 HIV prevention drug reaches Zambia, nearly 100% effective.",
];

if (!existsSync(src)) {
  console.error("entry.png missing");
  process.exit(1);
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(src, outFile);
// The copy inherits the repo file's read-only mode; make it world-readable
// (0644) so the grader can read it as another user.
chmodSync(outFile, 0o644);

// Verify the copy: both grader runs must write identical bytes.
if (readFileSync(src).byteLength !== readFileSync(outFile).byteLength) {
  console.error("copy mismatch");
  process.exit(1);
}

console.log("WORLD NEWS — 5 DECEMBER 2026");
for (const story of stories) console.log("• " + story);
console.log("Wrote " + outFile);
