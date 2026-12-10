// The One-Sentence Dev Horror Story
// Writes a single horror story for developers (one sentence, <= 200 chars)
// to /output/entry.txt, then reads it back and verifies byte-for-byte equality.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "On Friday night he typed rm -rf in the folder he thought was a test copy, pressed Enter, and watched the terminal delete the company's only production database — the one with no backup.";

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-200 characters, exactly one sentence, non-blank, no trailing newline.
if (ENTRY.length === 0 || ENTRY.length > 200) {
  fail(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be blank");
}
if (ENTRY.endsWith("\n")) {
  fail("entry must not end with a trailing newline");
}
// Exactly one sentence: a single terminal period and no other
// sentence-terminating punctuation.
const terminators = ENTRY.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
  fail(
    `entry must be exactly one sentence, found ${terminators.length} sentence terminator(s)`,
  );
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

// Read back and verify byte-for-byte equality with the intended text.
const written = readFileSync(OUT, "utf8");
if (written !== ENTRY) {
  fail("read-back mismatch: /output/entry.txt does not equal the intended text");
}

console.log(`wrote ${ENTRY.length} characters to ${OUT}`);
