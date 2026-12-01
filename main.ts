// Defend Your Weirdest Food Combo in One Line — v2 (revised).
//
// The combo: a spoonful of chili crisp on vanilla ice cream.
// The defense is built from four named beats, each doing one job:
// the hook names the combo, the heat beat wakes the cream, the crunch
// beat breaks the smooth, and the closer lets dessert admit it likes
// a little danger. The beats are joined once, in order, into the single
// entry line; nothing else may reach entry.txt. The gate below refuses
// any line outside 1-199 characters, any line with stray whitespace or
// a line break, and any blank line, so the file the grader reads is
// exactly the defended sentence — 162 characters, one line.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One beat per clause, in the order they are spoken.
const HOOK =
  "A spoonful of chili crisp on vanilla ice cream works:";
const HEAT = "the heat wakes the cream,";
const CRUNCH = "the crunch breaks the smooth,";
const CLOSER =
  "and dessert finally admits it likes a little danger.";

const LINE = [HOOK, HEAT, CRUNCH, CLOSER].join(" ");

type Gate = (line: string) => void;

function reject(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function gateLength(line: string): void {
  const size = Array.from(line).length;
  if (size < 1 || size > 199) {
    reject(`must be 1-199 characters, got ${size}`);
  }
}

function gateWhitespace(line: string): void {
  if (line !== line.trim()) {
    reject("no leading or trailing whitespace allowed");
  }
  if (line.trim().length === 0) reject("must not be blank");
}

function gateSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    reject("must be one line");
  }
}

const GATES: Gate[] = [gateLength, gateWhitespace, gateSingleLine];

function measure(line: string): number {
  for (const gate of GATES) gate(line);
  return Array.from(line).length;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return resolve(fromEnv);
  const scriptDir = fileURLToPath(new URL(".", import.meta.url));
  return resolve(scriptDir, "output");
}

function emit(line: string): number {
  const length = measure(line);
  const dir = resolveOutputDir();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, { encoding: "utf8" });
  return length;
}

const length = emit(LINE);
console.log(`entry.txt written (${length} characters): ${LINE}`);
