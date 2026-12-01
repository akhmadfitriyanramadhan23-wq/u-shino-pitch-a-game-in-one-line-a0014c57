import { mkdirSync, writeFileSync } from "node:fs";

// SHADOWSTITCH — one-line game pitch for make.fun
// (u-shino-pitch-a-game-in-one-line-a0014c57, gate: 1-140 chars, one line).
// The pitch is exactly 139 characters: a named game (SHADOWSTITCH), one
// concrete mechanic (sewing lost shadows back onto their owners) and one
// twist with an emotional stake (a shadow that refuses, and what its owner
// buried). Written with no trailing newline so the file holds exactly the
// 139 characters the gate counts.
const ENTRY =
  "SHADOWSTITCH: sew lost shadows back onto their owners \u2014 until one shadow refuses to be worn and shows you what its owner buried that night.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
