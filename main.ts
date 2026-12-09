import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Resolve the entry text relative to this file, never by relative path:
// the grader runs `node /bot/main.ts` with cwd `/`, never `/bot`.
const entryUrl = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryUrl, "utf8");

// Write the entry verbatim to the grader's output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
