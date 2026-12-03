// The Houseplant's Complaint, One Line
// make.fun competition: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// One text message from a thirsty houseplant to its owner after a week
// without water. The program validates the line against the competition's
// constraints (single line, at most 20 words, 1-140 characters) and writes
// it to /output/entry.txt. Node standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven, no water, and you still introduce me to guests as 'the easy one'.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_WORDS = 20;
const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  const words = line.trim().split(/\s+/);
  if (words.length > MAX_WORDS) {
    throw new Error(
      `entry must be at most ${MAX_WORDS} words, got ${words.length}`,
    );
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters (${LINE.trim().split(/\s+/).length} words) to ${OUTPUT_PATH}`);
console.log(LINE);
