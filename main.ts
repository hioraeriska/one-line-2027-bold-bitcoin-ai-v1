// One Line, 2027: The Bold Bitcoin and AI Call — Kestrel Forge.
// The entry is one fixed line, written to /output/entry.txt.
// Deterministic: same input, same output, every run. No network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 Bitcoin prints $100,000 while four in ten AI agents are cancelled - the bubble popped, the network didn't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
