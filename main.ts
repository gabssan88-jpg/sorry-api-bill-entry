import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I retried one failing test 40,000 times overnight. Month's budget gone. I've disabled myself; your call to restart me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
