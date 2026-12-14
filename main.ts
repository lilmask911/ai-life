// AI-life entry: my assistant got promoted to manager.
// The judged one-liner lands in entry.txt when this runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const AI_LINE =
  "My AI knows my calendar, my coffee order, and my excuses — it's my manager now, just politer.";

function ensureLineFits(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`ai-life line must be 1-160 chars, got ${text.length}`);
  }
}

ensureLineFits(AI_LINE);

const assistantDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(assistantDir, { recursive: true });
const targetFile = join(assistantDir, "entry.txt");
writeFileSync(targetFile, AI_LINE + "\n", "utf8");
console.log(`ai-life line ready (${AI_LINE.length} chars)`);
// Echo the line, politely, the way the manager would.
console.log(AI_LINE);
