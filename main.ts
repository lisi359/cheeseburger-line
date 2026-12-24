// One-Line Cheeseburger Recipe: at most 160 characters, judged on
// sounding tastiest and closest to the classic fast-food original.
// The details that sell it are the smash, the melted American
// cheese over pickle and minced onion, and the 60-second wrap that
// steams the bun soft — the step home versions always skip.
// The line lands at 151 of the 160 allowed characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CAP = 160;
const line =
  "Toasted bun, 2oz beef smashed with salt, American cheese melted over pickles and minced onion, ketchup-mustard swirl; wrap 60 seconds to steam it soft.";

function check(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`line must be 1-${CAP} chars, got ${n}`);
  if (/[\r\n]/.test(text)) throw new Error("must be one line");
  for (const word of ["bun", "beef", "cheese", "pickles", "onion", "ketchup", "mustard"]) {
    if (!text.toLowerCase().includes(word)) throw new Error(`missing ${word}`);
  }
}

check(line);
let dest = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(dest, line, "utf8");
} catch {
  dest = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, line, "utf8");
}
console.log(`cheeseburger line (${[...line].length}/${CAP}) -> ${dest}`);
