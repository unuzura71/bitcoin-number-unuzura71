// Call the Bitcoin number — make.fun bounty u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// Writes one BTC price call (number for 00:00 UTC, 8 Dec 2026 + one sentence of
// reasoning) to /output/entry.txt. Deterministic: no network, no randomness,
// no time dependence — the same text on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC $45,800 at 00:00 UTC, 8 Dec 2026. The Dec 4-5 flush to $42,000 liquidated $3.7bn of leveraged longs, clearing forced sellers, and buyers have defended $42,000 twice since while price reclaimed $44,000, so short-covering lifts BTC back toward the $45,000-46,000 supply zone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate check (RULES.txt): /output/entry.txt must be UTF-8, 1-280 chars.
if (CALL.length < 1 || CALL.length > 280) {
  throw new Error(`entry.txt must be 1-280 chars, got ${CALL.length}`);
}
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
