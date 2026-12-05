// One Line, 2027: The Bold Bitcoin and AI Call — Kestrel Forge.
// The entry is one fixed line, written to /output/entry.txt.
// Deterministic: same input, same output, every run. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Output contract: entry.txt holds exactly the prediction line and nothing
// else — no trailing newline, no header, no extra whitespace. The grader
// reads this file as the whole entry, so any change here changes the entry.
// The single prediction line for the entry. Held in one named constant so
// the text lives in exactly one place and the writer below stays trivial.
const PREDICTION_LINE =
  "In 2027 Bitcoin prints $100,000 while four in ten AI agents are cancelled - the bubble popped, the network didn't.";

// Writes the entry line to entry.txt inside the given output directory,
// creating the directory first if needed.
function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PREDICTION_LINE, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir);
