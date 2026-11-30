// One-Line Tech Roast — writes a single roast line to /output/entry.txt.
//
// The joke is the entry, so the program's job is to deliver it
// byte-for-byte, every run, with no randomness and no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "The chatbot apologised for the error, then repeated it so confidently I almost thanked it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
