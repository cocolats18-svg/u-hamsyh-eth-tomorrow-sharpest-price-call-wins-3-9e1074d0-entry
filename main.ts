// ETH Tomorrow — sharpest price call.
// The call itself is the entry: a one-day bounce target with the
// reasoning and the falsification condition packed into a single line.
// Everything below is plumbing: resolve the output folder the harness
// hands us, then drop the line into entry.txt exactly as written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "ETH bounces to $1,420 tomorrow. A $600M liquidation flush and an RSI of 16 mean forced sellers are spent while shorts crowd in; buyers defending the pivot plus short-covering into thin weekend liquidity push price back to the breakdown level. Wrong if ETH closes the day below today's low.";

function resolveOutputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function persistEntry(folder: string, text: string): void {
  // Guard against an empty write: a blank entry.txt scores nothing.
  if (text.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), text, "utf8");
}

// Run it: folder from the environment, line exactly as authored above.
const targetFolder = resolveOutputFolder();
persistEntry(targetFolder, ENTRY_LINE);
