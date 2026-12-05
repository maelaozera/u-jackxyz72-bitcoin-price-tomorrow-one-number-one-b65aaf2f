import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin Price Tomorrow: One Number, One Reason
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026
// (the day after the 6 December 2026 entry deadline).
//
// Market context at build time (5 December 2026, ~17:00 UTC):
// BTC crashed about 17% in 24 hours to an intraday low near $42,000,
// with roughly $3.79B of forced liquidations, after closing 4 December
// at $45,500. The call below is a measured bounce: dip buyers defend
// the $42,000 low and short covering lifts price part-way back toward
// the $45,500 prior close, without fully reclaiming it.

const PRICE_USD = 44200;

const REASON =
  "The $3.79B liquidation cascade bottomed at $42,000, and dip buyers " +
  "plus short covering lift price part-way back toward the prior close " +
  "without reclaiming it.";

const entry =
  `Bitcoin closes at $${PRICE_USD.toLocaleString("en-US")} on 7 December 2026 ` +
  `(Binance BTC/USDT daily close). ${REASON}\n`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
