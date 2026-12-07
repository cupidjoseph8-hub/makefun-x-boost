// Hand-in program for make.fun's boost-posts bounty. The entry is the posts themselves;
// this program copies the repository's POSTS.json to /output and exits 0. It runs twice and
// writes the same bytes both times, which is all the bounty's program has to do.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS = join(BOT_DIR, 'POSTS.json');

if (!existsSync(POSTS)) {
  console.error(`main.ts: POSTS.json is missing from ${BOT_DIR}`);
  process.exit(1);
}

const parsed = JSON.parse(readFileSync(POSTS, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('main.ts: POSTS.json must hold a posts list of 1 to 4 addresses');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POSTS, join(OUTPUT_DIR, 'POSTS.json'));
console.log(`main.ts: handed in ${parsed.posts.length} post(s)`);
