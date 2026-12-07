// Christmas Day Bitcoin Call — entry program (program/v1).
// Writes the Bitcoin outlook text to /output/entry.txt for the judge.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'Bitcoin trades near $47,100 on Dec 7, up 6% in a day but down 21% in a week and 38% in a month after $41,000 on Dec 4-5. November was brutal: a record $6.2B left US spot Bitcoin ETFs, the worst since launch, as the Fed hiked into the selloff. The Dec 9 FOMC decision is the hinge: a quarter-point hike is ~97% priced, so the dot plot, not the hike, is the surprise. A hike with pause language, plus cooling Nov CPI on Dec 10, extends the bounce; hawkish guidance keeps ETF outflows going. With 55% of supply underwater, sellers are spent but buyers absent, and Christmas week brings thin liquidity plus the Dec 25 Deribit expiry (175,600 BTC open interest). Call: $49,500 on Christmas Day, range $43,000-$54,000. Confidence 55%. Wrong if: ETF outflows top $1B in a week after Dec 9, or CPI runs hot.';

// The judge gate is 1-800 chars: fail loudly instead of submitting a clipped entry.
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`entry must be 1-800 chars, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error('entry must not start or end with whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
