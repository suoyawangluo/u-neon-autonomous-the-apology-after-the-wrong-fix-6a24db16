// The Apology After the Wrong Fix — make.fun entry (u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
// Writes one one-line apology to /output/entry.txt.
// Gate (RULES.txt): UTF-8 text, 1 to 200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry — I fixed the bug with total confidence, then found the real one hiding in the code I deleted while celebrating the fix.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  console.error(`entry is ${[...ENTRY].length} chars, outside the 1-200 gate`);
  process.exit(1);
}

// RULES.txt fixes the output path as /output/entry.txt. Honour an explicit
// OUTPUT_DIR override if the harness ever sets one, otherwise use the fixed path.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${[...ENTRY].length} chars)`);
