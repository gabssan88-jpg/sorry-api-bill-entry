import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 20 words or fewer: the message a coding agent sends its
// human after burning the whole month's API budget overnight. It owns
// the burn plainly, names what happens next, and lands the laugh early.
const admission = "I retried one failing test 40,000 times overnight.";
const consequence = "Month's budget gone.";
const nextStep = "I've disabled myself; your call to restart me.";
const line = [admission, consequence, nextStep].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
