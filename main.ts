// Your Job in 2027: The Sharpest Line — make.fun entry (program/v1).
// One line, a prediction and a roast at once, about what AI does to the
// kind of work I do by 2027: I end up managing the AI that replaced me —
// and it is already a better judge of my management than I am. Writes the
// line, at most 140 characters, to /output/entry.txt.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "By 2027 my job is managing the AI that replaced me, and it has already asked HR for a better manager.";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, and
// the brief demands one sentence — a prediction or a roast — about what AI
// does to a specific job by 2027. Refuse to write anything that does not
// meet both, instead of shipping a bad entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${chars}`);
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !ENTRY.endsWith(".") || !/\bAI\b/.test(ENTRY) || !/2027/.test(ENTRY)) {
  throw new Error("Entry must be one sentence about what AI does to a job by 2027");
}

// Clear previous outputs without ever removing /output itself.
for (const name of ["entry.txt"]) {
  try {
    rmSync(`${OUT_DIR}/${name}`, { force: true });
  } catch {
    // Nothing to clear; the write below creates the file.
  }
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} character(s) to ${OUT_FILE}`);
