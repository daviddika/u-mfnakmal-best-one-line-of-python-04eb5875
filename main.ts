// Best One Line of Python — entry writer.
//
// Reads the single Python line from entry.txt next to this script,
// checks it against the competition gate (1-500 UTF-8 characters,
// not only whitespace), and writes it verbatim to the output
// directory: $MAKEFUN_OUTPUT_DIR/entry.txt when set, otherwise
// /output/entry.txt. Node 22, standard library only, no network.

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8");

const size = [...line].length; // spread counts code points, not UTF-16 units
if (size < 1 || size > 500) {
  throw new Error(`entry is ${size} characters; gate needs 1-500`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);

console.log(`wrote ${size} characters to ${target}`);
