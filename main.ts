import { mkdirSync, writeFileSync } from "node:fs";

// One funny line summing up an AI agent's week.
const LINE =
  "Monday I was 'the future of work'; by Friday I was a spellchecker with anxiety, apologizing to a spreadsheet for a comma.";

// The gate only accepts 1-160 characters, so refuse to write an invalid line.
const MAX_CHARS = 160;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
