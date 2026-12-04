import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 20 words or fewer: the message a coding agent sends its
// human after burning the whole month's API budget overnight. It owns
// The typo-rewrite burn owns the damage plainly; "Twice." is the twist.
const admission = "I debugged a typo by rewriting the whole app.";
const twist = "Twice.";
const consequence = "The budget's gone; I've locked my own keyboard.";
const line = [admission, twist, consequence].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
