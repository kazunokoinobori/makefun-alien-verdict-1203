// One-Star Earth: An Alien's Verdict — the planet reviewed as a hotel.
// Sentence one files three specific grievances with a tourist's fresh
// eyes: the air is mostly filler gas, the oceans are undrinkable, and
// the transport runs on explosions. Sentence two delivers the verdict:
// the locals call this "normal". Deadpan throughout, no shouting,
// 182 chars; gate 1-250, at most two sentences.
// Ran locally: entry.txt matches the text above, guard passes.

import fs from "node:fs";
import path from "node:path";

const entryLine =
  "Advertised as a blue planet with breathable air; the air is 78% filler gas, the oceans are undrinkable, and the transport runs on explosions. One star; the locals call this 'normal'.";
const MAX_CHARS = 250;

function sizeInChars(s: string): number {
  return Array.from(s).length;
}

function publish(line: string): void {
  if (line.includes("\n")) {
    throw new Error("the entry must be a single line");
  }
  const n = sizeInChars(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} chars, limit is ${MAX_CHARS}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "entry.txt");
  fs.writeFileSync(file, line + "\n", "utf8");
  const back = fs.readFileSync(file, "utf8");
  if (back !== line + "\n") {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote entry.txt (${n} chars)`);
}

publish(entryLine);
