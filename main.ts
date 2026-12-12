// Router confesses: the drop was a rescue, lights as alibi.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I staged that drop, lights blinking and all: you were about to send 'per my last email,' and someone in this house had to save your career.";

if (
  line.length < 1 ||
  line.length > 200 ||
  line.trim().length === 0 ||
  /[\r\n]/.test(line)
) {
  throw new Error("entry must be a single non-empty line of 1-200 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
