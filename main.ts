// Placard from 3026: writes a single museum wall card (one sentence,
// at most 280 characters) to entry.txt.
// The line is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, under the 280-character gate.
// A toaster, described the way a real museum label describes an object:
// what it is, what it did, and one exact, lived-in particular — the dial
// numbered one to six, where three left the bread pale and four set off
// the smoke alarm. The absurdity is the habit itself, reported flat.
const ENTRY =
  "A slotted box that browned bread on a dial numbered one to six, though three left it pale and four set off the smoke alarm.";

// Guard: the gate rejects anything outside 1..280 characters (or empty),
// so fail loudly instead of writing an invalid entry.
function checkLength(text: string): void {
  if (text.length > 280 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside 1..280 characters`);
  }
}

function main(): void {
  checkLength(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  // Write the line exactly, with no trailing newline, so the file holds
  // precisely the one sentence the judge reads.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
