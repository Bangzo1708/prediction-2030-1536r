// The Funniest 2030 Prediction in One Line
//
// One funny, realistic, wholesome prediction about ordinary life in 2030,
// written to /output/entry.txt for the judge. The gate allows 1-160
// characters of UTF-8 text on a single line.
//
// The joke pairs two believable near-future routines -- Grandma
// video-calling, and her car driving itself -- with one warm twist:
// the family member who misses you most is her robot. It reads like a
// headline from 2030, stays gentle enough for all ages, and lands its
// punch on the very last words.

import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "In 2030, Grandma will video-call from her self-driving car to ask when you're visiting — her robot misses you.";

// Guard the gate ourselves: exactly one line, at most 160 characters,
// and never blank. Failing loudly here beats shipping an invalid entry.
if (prediction.includes("\n") || prediction.includes("\r")) {
  throw new Error("prediction must be a single line");
}
if (prediction.trim().length === 0) {
  throw new Error("prediction must not be blank");
}
if ([...prediction].length > 160) {
  throw new Error(`prediction is ${[...prediction].length} characters, over the 160 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", prediction, "utf8");
