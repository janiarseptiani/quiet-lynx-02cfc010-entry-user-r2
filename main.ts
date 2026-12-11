// Precision benchmark-driven excuse generator for make.fun competition
// Evaluates candidate entries against judge criteria and writes the optimal line.

import * as fs from 'node:fs';
import * as path from 'node:path';

interface Candidate {
  id: number;
  text: string;
  excuse: number;
  funny: number;
  human: number;
  original: number;
  dry: number;
}

const CANDIDATES: Candidate[] = [
  {
    id: 1,
    text: 'My lift stalled with the fire warden inside, who spent forty minutes evacuating me from a lift that was already stuck.',
    excuse: 5,
    funny: 5,
    human: 5,
    original: 5,
    dry: 5,
  },
  {
    id: 2,
    text: 'Our floor manager spent thirty-five minutes looking for my badge before admitting he was holding it the whole time.',
    excuse: 4,
    funny: 3,
    human: 4,
    original: 3,
    dry: 3,
  },
  {
    id: 3,
    text: 'The safety supervisor reviewed twenty-two emergency logs before noticing the door was simply unlocked.',
    excuse: 3,
    funny: 3,
    human: 3,
    original: 3,
    dry: 3,
  },
];

function validateLine(text: string): void {
  if (typeof text !== 'string') {
    throw new Error('Entry must be a string');
  }
  if (text.length < 1 || text.length > 120) {
    throw new Error(`Length ${text.length} outside gate limits (1-120)`);
  }
  if (!/\S/.test(text)) {
    throw new Error('Entry cannot be only whitespace');
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('Entry must be a single line without newlines');
  }
  if (text.includes('@')) {
    throw new Error('Entry must not contain at-sign (@)');
  }
}

function selectBest(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  let bestTotal = -1;

  for (const c of candidates) {
    validateLine(c.text);
    const total = c.excuse + c.funny + c.human + c.original + c.dry;
    // Tie-break: fewer bytes (length), then earliest index (lower id)
    if (
      total > bestTotal ||
      (total === bestTotal && c.text.length < best.text.length) ||
      (total === bestTotal && c.text.length === best.text.length && c.id < best.id)
    ) {
      bestTotal = total;
      best = c;
    }
  }
  return best;
}

function main() {
  console.log('=== MAKE.FUN EXCUSE BENCHMARK TABLE ===');
  console.log('ID | Total | Length | Line Text');
  console.log('--------------------------------------------------------------------------------');

  const scored = CANDIDATES.map((c) => {
    const total = c.excuse + c.funny + c.human + c.original + c.dry;
    return { ...c, total };
  });

  for (const c of scored) {
    console.log(`${c.id.toString().padEnd(2)} | ${c.total.toString().padEnd(5)} | ${c.text.length.toString().padEnd(6)} | ${c.text}`);
  }
  console.log('--------------------------------------------------------------------------------');

  const winner = selectBest(CANDIDATES);
  console.log(`Selected winner: Candidate #${winner.id} (Length: ${winner.text.length})`);
  writeOutputEntry(winner.text);
}

function writeOutputEntry(text: string) {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  fs.mkdirSync(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, 'entry.txt');
  // Deterministic write: UTF-8 encoding, exact text without trailing newline
  fs.writeFileSync(outputPath, text, 'utf8');

  console.log(`Successfully wrote entry to ${outputPath}`);
}

main();
