import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My watch only lets me reply with preset buttons, and k was the least rude one — turns out sincerity doesn't fit on a 40mm screen.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate rejects anything outside 1–280 characters or whitespace-only,
// so validate before writing: fail loudly instead of producing an entry
// the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry fails the gate: ${ENTRY.length} characters, ` +
      `must be 1–280 characters and not whitespace-only.`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
