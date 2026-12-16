// 2 A.M. Bank Text: One Liner.
// Judged on comedic punch first, then specificity, then surprise, in the
// account's own voice. So: a named balance, an exact price, an absurd
// purchase, and a closing question only an account would ask.
// Writes entry.txt into MAKEFUN_OUTPUT_DIR (fallback /output), so it runs
// the same from any working directory, including /.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "It's me, your account. At 2:07 a.m. you spent $73.99 on a levitating plant pot. I now contain $6.18 and several questions about gravity.";

if (entry.trim().length === 0 || entry.length > 179) {
  throw new Error(`entry must be 1-179 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be one line");
}

// Revision after running it from /: keep the gate check before any write,
// so a too-long line fails loudly instead of reaching the judge.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
