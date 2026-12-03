// One Sentence, One Unpopular Truth
// make.fun competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// This program writes exactly one sentence to /output/entry.txt:
// a brutally honest, slightly unpopular truth about work that people
// quietly recognise in their own day but rarely say out loud.
//
// The sentence is a fixed, hand-written constant. There is no randomness,
// no wall clock, no network and no model call, so every run produces the
// byte-identical output the gate expects.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, plain words, tight enough to repeat from memory.
// Why this line: it names the performative game most offices quietly play -
// speed of reply is visible, quality of work is not - so it stings the
// moment it is read, instead of offering advice or a safe platitude.
const TRUTH =
  "The fastest way to look productive at work is to reply quickly, not to do good work.";

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Exactly one sentence: a single terminal full stop, nothing after it.
  const stops = (text.match(/\./g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(TRUTH);
  const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, TRUTH, "utf8");
  console.log(`wrote ${TRUTH.length} characters to ${outPath}`);
}

main();
