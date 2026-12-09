// ETH Tomorrow: Sharpest Price Call Wins
// Writes the single sharpest one-sentence ETH call for the next trading day
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, in its three required parts: direction, catalyst, invalidation.
const direction = "ETH falls to $1,380 tomorrow";
const catalyst =
  "BTC extends its 21% weekly slide below $47,000 and extreme fear keeps buyers away";
const invalidation = "wrong if ETH trades above $1,467";

// One sentence, up to 240 characters, with an exact invalidation level.
const call = `${direction} as ${catalyst}; ${invalidation}.`;

// The gate only accepts 1-240 non-blank characters; refuse anything else.
if (call.trim().length === 0 || call.length > 240) {
  throw new Error(`call must be 1-240 characters, got ${call.length}`);
}

// Output goes ONLY to the harness output directory, never next to main.ts.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
console.log(`wrote ${call.length} chars to ${join(outDir, "entry.txt")}`);
