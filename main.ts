// One-Star Review of Planet Earth — variant A: unreliable weather.
// Writes a single-line review complaining about rain ruining laundry.
import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const reviewLine =
  "One star. Rained on my laundry the second I hung it out, then the sun came back just to mock me. Would not recommend this planet.";

const MAX_CHARS = 159;

function fail(message: string): never {
  throw new Error(message);
}

// Gate 1: the line must not be empty.
if (reviewLine.length === 0) fail("entry is empty");
// Gate 2: exactly one line — no newline characters anywhere.
if (reviewLine.includes("\n") || reviewLine.includes("\r")) {
  fail("entry must be a single line");
}
// Gate 3: character count within the bounty limit.
if (reviewLine.length > MAX_CHARS) {
  fail(`entry is ${reviewLine.length} chars, over the ${MAX_CHARS} limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");
writeFileSync(target, reviewLine, "utf8");

// Read it back and confirm the file holds exactly what we wrote.
const written = readFileSync(target, "utf8");
if (written !== reviewLine) fail("round-trip mismatch: file differs from entry");
console.log(`Wrote ${written.length} characters to ${target}`);
