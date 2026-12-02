// Funniest One-Line Programmer Horoscope — v2 entry program.
//
// Writes one horoscope line to /output/entry.txt: exactly the line,
// no trailing newline, no decoration.
//
// The horoscope, second person, a forecast for the week ahead:
// Venus enters the code review, and the pull request sails through
// untouched — approved by a teammate who read only the title. It
// sounds like a real horoscope until the last few words, and the
// sting is a truth every developer who has shipped a pull request
// has lived, told without any of the stock programmer jokes.
//
// Deterministic by construction: the line is a constant, so every
// run writes the same bytes to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Venus enters your code review this week: your pull request sails through untouched, approved by a teammate who read only the title.";

// The gate measures the line after trimming, so measure it the same
// way: a horoscope padded with spaces should not be the thing that fails.
// RULES.txt wants 1 to 159 characters of UTF-8 text, not only whitespace.
const trimmed = LINE.trim().length;
if (trimmed < 1 || trimmed > 159) {
  throw new Error(`horoscope is ${trimmed} chars after trimming; the gate wants 1-159`);
}

// The trimmed length check already rejects a blank horoscope, but it
// does not catch a newline smuggled inside, and the gate wants exactly
// one line. Reject that before anything is written.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(LINE);
}

main();
