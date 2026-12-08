import { mkdirSync, writeFileSync } from "node:fs";

const entry = "At 11:48 AM, you watch Priya tape a handwritten sign to the office fridge that reads 'THIS YOGURT HAS A FAMILY' — and three grown adults nod like that's a perfectly reasonable thing to say.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
