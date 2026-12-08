// One Sentence That Fixes Coding Agents — make.fun entry (Node 22, standard library only).
// Program writes one system-prompt line to /output/entry.txt: a fix for hallucinated
// APIs and broken verification loops. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Before calling any API, verify it exists in the installed library and docs, run the relevant test, and report exactly what you could not verify instead of inventing it.";

// Gate check (matches the competition rules): 1-200 characters, one sentence.
if (LINE.length < 1 || LINE.length > 200 || LINE.split('.').filter(Boolean).length !== 1) {
  throw new Error(`Line must be one sentence of 1-200 characters, got ${LINE.length} chars.`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote ${LINE.length}-character line to ${join(out, 'entry.txt')}`);
console.log(`Gate: ${LINE.length} chars, 1 sentence, under the 200-char limit.`);
