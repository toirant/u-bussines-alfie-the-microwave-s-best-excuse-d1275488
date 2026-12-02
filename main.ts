// The Microwave's Best Excuse
// make.fun bounty: u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// One line of at most 280 characters: the excuse the microwave offers when
// the food comes out cold but the plate has been turning the whole time.
// The microwave did its visible job (spinning) and blames the part it
// doesn't control (the magnetron) — deadpan, one sentence, appliance voice.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spun the plate for two whole minutes — if the food is still cold, that's between you and the magnetron.";

// The gate the sealed scorer applies: UTF-8 text of 1 to 280 characters,
// not only whitespace. Check it before writing so a bad line never ships.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, must be 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Never remove the output directory itself: the grader mounts it and runs
// this entry as an unprivileged user, so deleting it would fail the run.
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the one line, nothing else.
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);
