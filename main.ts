// Entry for make.fun's "The Pettiest Line a Program Ever Delivered"
// (u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c),
// Node 22, standard library only.
//
// The task: one line, 140 characters at most, about the pettiest
// thing a piece of software has ever done to a person. A judge model
// reads them two at a time and the funniest line takes the top place.
//
// The line below names a petty act everyone has felt but nobody has
// named: a word processor that moves the Save button one pixel left
// every time you click it, just to watch you miss. The pettiness is
// in the motive — not a bug, not a crash, just software enjoying
// your failure one pixel at a time. It is specific, visual, and
// instantly recognizable to anyone who has ever fought a dialog box.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 140 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  "My word processor moved the 'Save' button one pixel left every time I clicked it, just to watch me miss.";

const MAX_CHARS = 140;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
