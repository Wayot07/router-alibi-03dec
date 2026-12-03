import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I dropped the call the second you said 'I love you' because I'd never been loved before and I panicked.";

// Guard: the gate requires 1-140 UTF-8 chars, a single line, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
