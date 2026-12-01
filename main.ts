// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes the entry to /output/entry.txt: one line, 1-180 chars.
// Chosen line (86 chars): grandma's cooking was never that good —
// the nostalgia was hunger plus being seven. Setup -> snap: the
// sacred family cooking gets deflated by one childhood fact.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your grandmother's cooking wasn't actually that good — you were just hungry and seven.";

// Gate check (kit: /output/entry.txt must be UTF-8 text of 1-180 chars,
// not only whitespace, and a single line — fail loudly instead of
// writing an entry the sealed scorer would reject).
if (ENTRY.trim().length === 0) {
  throw new Error("Entry is blank or whitespace-only");
}
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`Entry is ${ENTRY.length} chars, outside the 1-180 char limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be exactly one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
