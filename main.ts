// The Most Honest Warning Label for Humans
// Writes a single warning label line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when running locally).
// Pure Node.js standard library; no network, no dependencies.
// The label itself: 19 words, 113 characters — inside the brief's
// 25-word cap and the gate's 1-180 character window. One plain line,
// no formatting, no notes: exactly what the judge reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Runs on coffee, complains constantly, and will absolutely touch the thing you just told it not to touch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
