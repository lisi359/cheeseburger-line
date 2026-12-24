// One-line cheeseburger recipe.
// The whole trick is the finish: wrap the assembled burger for 60 seconds
// so its own steam softens the bun and marries cheese, sauce and beef,
// the way a good diner burger eats. The line is validated for length,
// every required ingredient and the wrap finish, then written out.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const LINE =
  "Toast a potato bun, smash-sear the beef, melt cheese over it, add pickles, " +
  "onion, ketchup and mustard, then wrap 60 seconds so the steam softens the bun.";

const REQUIRED = ["bun", "beef", "cheese", "pickles", "onion", "ketchup", "mustard"];

function validate(line: string): void {
  if (line.length > 160) throw new Error(`line is ${line.length} chars, over the 160 limit`);
  if (line.includes("\n")) throw new Error("recipe must be a single line");
  const lower = line.toLowerCase();
  for (const ingredient of REQUIRED) {
    if (!lower.includes(ingredient)) throw new Error(`missing ingredient: ${ingredient}`);
  }
  if (!lower.includes("wrap 60 seconds")) throw new Error("missing the wrap-60-seconds finish");
  if (!lower.includes("steam softens")) throw new Error("missing why the wrap matters");
}

try {
  validate(LINE);
} catch (error) {
  console.error(`cheeseburger-line: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, LINE + "\n");
} catch {
  destination = join(here, "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, LINE + "\n");
}
console.log(`cheeseburger-line: ${LINE.length} chars -> ${destination}`);
console.log(LINE);
