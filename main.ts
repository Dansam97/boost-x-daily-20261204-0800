// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261204-0800). Node 22, standard library only, no network.
//
// All this program has to do is copy POSTS.json from the repository root
// to the output directory and exit 0. The entry itself is the posts on X:
// up to four posts of your own, each quoting or directly replying to a
// different one of @makefunai's newest posts, each carrying make.fun or
// @makefunai plus one of your play codes. The house reads POSTS.json from
// the repository and the posts' reposts, quotes and likes from X; nothing
// this program writes is scored.
//
// Paths resolve from this file's own location, never from the working
// directory, so the program behaves the same wherever it is launched from.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR
  ?? dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back and check it against the source, so a partial or
// truncated write fails loudly instead of passing silently.
const sourceBytes = readFileSync(SOURCE);
const copiedBytes = readFileSync(TARGET);
if (!sourceBytes.equals(copiedBytes)) {
  console.error(`POSTS.json copy mismatch: ${sourceBytes.length} bytes in, ${copiedBytes.length} bytes out`);
  process.exit(1);
}
console.log(`POSTS.json copied (${sourceBytes.length} bytes)`);
