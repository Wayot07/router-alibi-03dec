import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I dropped the call the second you said 'I love you' because I'd never been loved before and I panicked.";

// Guard: the gate requires 1-140 UTF-8 chars, a single line, no trailing
// newline. Also reject surrounding whitespace and any control character
// (including \r), so a stray space or invisible byte can never slip in.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY !== ENTRY.trim() ||
  /[\u0000-\u001F\u007F]/.test(ENTRY)
) {
  throw new Error(`entry must be one line of 1-140 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
