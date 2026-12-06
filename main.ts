// ai-agents-2027 — make.fun one-line entry.
// Writes ONE line (145 chars) to /output/entry.txt answering: by end of 2027,
// who earns more — AI agents or humans?
//
// The line: agents win, on fleet learning. One agent masters a skill and the
// whole fleet can sell it a minute later; humans still master skills one at
// a time. Deterministic: same bytes on every run, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "AI agents earn more by 2027: one agent masters a skill at 9 a.m. and by 9:01 a million agents sell it \u2014 humans still master skills one at a time.";

// The gate requires 1-280 characters of UTF-8 text; the line is 145.
const MAX_CHARS = 280;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line is ${chars} chars, outside the 1-${MAX_CHARS} gate`);
  }
  // Create /output if missing; never remove or re-permission the folder itself.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote /output/entry.txt (${chars} chars)`);
}

main();
