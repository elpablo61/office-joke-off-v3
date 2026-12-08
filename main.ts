import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Priya tapes a handwritten sign to the office fridge — 'THIS YOGURT HAS A FAMILY' — and three grown adults nod like HR approved it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
