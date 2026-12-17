// Self-incriminating bug lines: one subject line, reporter at fault
// (200 characters max).
//
// Variants weighed: password typed into the username box every morning
// (clear, familiar), meeting dragged to Thursday then blamed on the
// calendar (good), printer loaded blank-side up twice (visual, slower),
// searching for your own password (security joke, stock), and this
// one. The subject-line form is exact, the blunder is unmistakable
// without any tech knowledge, 4,000 photos makes the damage concrete,
// and the turn — pressing it twice "to check if it was serious" —
// arrives on the very last words, where a subject line wants it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "App deleted all 4,000 photos after I pressed 'Delete all photos' twice to check if it was serious";

// The gate: one line, 1 to 200 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`entry is ${entry.length} chars; the limit is 200`);
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
