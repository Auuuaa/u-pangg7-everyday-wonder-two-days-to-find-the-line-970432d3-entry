// Everyday Wonder: the fridge hums a note lower at 2 a.m.
// The line goes to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one read: the kitchen has been singing all along.
// The entry is a single fixed sentence; nothing here varies between runs.
const OPENING = "At 2 a.m. the fridge hummed a note lower than usual,";
const TURN = "and I realised the kitchen had been singing me to sleep for years.";

// Join the opening and the turn with one space between them.
function buildLine(): string {
  return [OPENING, TURN].join(" ");
}

// The gate wants 1 to 200 characters of real text, no more.
function checkLength(text: string): void {
  const n = [...text].length;
  if (text.trim().length === 0 || n > 200) {
    throw new Error(`entry is ${n} chars; the gate is 1-200`);
  }
}

function main(): void {
  const line = buildLine();
  checkLength(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
