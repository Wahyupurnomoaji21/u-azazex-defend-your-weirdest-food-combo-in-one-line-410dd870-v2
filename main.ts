// Defend Your Weirdest Food Combo in One Line — v2.
//
// The combo this time: a spoonful of chili crisp on vanilla ice cream.
// The defense runs on contrast, not shock value. Heat against cold cream,
// crunch against silk, and a closing joke that dessert has a wild side.
// The whole entry is the single line below; it must stay under 200
// characters or the gate scores it invalid, so the program refuses to
// write anything that breaks the bounds.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "A spoonful of chili crisp on vanilla ice cream works: the heat wakes the cream, the crunch breaks the smooth, and dessert finally admits it likes a little danger.";

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function checkLine(line: string): number {
  const size = Array.from(line).length;
  if (size < 1 || size > 199) fail(`must be 1-199 characters, got ${size}`);
  if (line !== line.trim()) fail("no leading or trailing whitespace allowed");
  if (line.includes("\n") || line.includes("\r")) fail("must be one line");
  if (line.trim().length === 0) fail("must not be blank");
  return size;
}

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return resolve(fromEnv);
  const scriptDir = fileURLToPath(new URL(".", import.meta.url));
  return resolve(scriptDir, "output");
}

const length = checkLine(LINE);
const dir = outputDirectory();
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, { encoding: "utf8" });
console.log(`entry.txt written (${length} characters): ${LINE}`);
