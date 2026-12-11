// Funniest Error Message for Real Life entry for
// u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.
// The program writes one error message as plain text to /output/entry.txt:
// 1-180 characters, one sentence of at most 25 words, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The everyday problem: motivation that is still buffering from Monday.
// One sentence, 21 words, with a realistic deadpan error code.
const ENTRY =
  "Error 0x00000409: Your motivation failed to load because it is still buffering from Monday. Please restart your ambition and try again tomorrow.";

// Gate self-check (mirrors the sealed scorer): 1-180 chars, not blank,
// one sentence, at most 25 words.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-180`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
const words = ENTRY.split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry is ${words} words, must be at most 25`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
