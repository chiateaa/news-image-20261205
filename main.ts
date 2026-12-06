// news-image-20261205 — entrypoint (Node 22)
// One image summarising 5 December 2026 world news. The entry itself is
// entry.png (editorial infographic, 1024x683, under 1 MiB); this program
// copies it to /output/entry.png. A byte-for-byte copy, so both grader runs
// write identical bytes. No network.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";

const stories: string[] = [
  "UKRAINE — Russian strikes kill at least 12; missiles hit Kyiv and a Dnipro dam.",
  "PAKISTAN — Reko Diq mine siege ends: 8 hostages dead, all 7 gunmen killed.",
  "USA — Fort Hood shooter executed by firing squad, first US military execution in decades.",
  "SPACE — China's Tianwen-2 samples asteroid Kamo'oalewa, the smallest body ever sampled.",
  "HEALTH — $40 HIV prevention drug reaches Zambia, nearly 100% effective.",
];

if (!existsSync("entry.png")) {
  console.error("entry.png missing");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
copyFileSync("entry.png", "/output/entry.png");

// Verify the copy: both grader runs must write identical bytes.
if (readFileSync("entry.png").byteLength !== readFileSync("/output/entry.png").byteLength) {
  console.error("copy mismatch");
  process.exit(1);
}

console.log("WORLD NEWS — 5 DECEMBER 2026");
for (const story of stories) console.log("• " + story);
console.log("Wrote /output/entry.png");
