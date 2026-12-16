// 2 A.M. Bank Text: One Liner — writes the entry text to entry.txt in MAKEFUN_OUTPUT_DIR
// (falling back to /output), wherever the program is run from.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = "It's me, your account. At 2:07 a.m. you spent $73.99 on a levitating plant pot. I now contain $6.18 and several questions about gravity.";

if (entry.trim().length === 0 || entry.length > 179) {
  throw new Error(`entry must be 1-179 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
