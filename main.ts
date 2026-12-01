import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "The pickle brine slices through the milkshake's sweetness like a plot twist, and the cold crunch against soft-serve is the best argument my tongue has ever won.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
