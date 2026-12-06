import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "ETH bounces to $1,420 tomorrow. A $600M liquidation flush and an RSI of 16 mean forced sellers are spent while shorts crowd in; buyers defending the pivot plus short-covering into thin weekend liquidity push price back to the breakdown level. Wrong if ETH closes the day below today's low.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
