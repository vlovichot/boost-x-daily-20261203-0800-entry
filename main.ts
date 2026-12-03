// Entry program for the make.fun boost bounty boost-x-daily-20261203-0800.
//
// It reads POSTS.json from the repository root, checks that it names 1 to 4
// posts, all from one X account, each of the form
// https://x.com/<handle>/status/<id>, with no repeated post id; copies it to
// the output directory; and reads the copy back to confirm it matches the
// source byte for byte. Any problem prints an error and exits 1; on success
// it prints one confirmation line and exits 0.
// Node 22, standard library only, no network, no files outside the repository.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object with a "posts" array');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must contain a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}

let handle: string | null = null;
const seenIds = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') {
    fail('every entry of "posts" must be a string URL');
  }
  const match = POST_URL.exec(post);
  if (!match) {
    fail(`not a valid post URL: ${post}`);
  }
  if (handle === null) {
    handle = match[1];
  } else if (match[1] !== handle) {
    fail(`all posts must come from one X account, found ${match[1]} and ${handle}`);
  }
  // A post named twice, in any form of its address, is read once by the
  // house, so refuse a repeated id here instead of handing in a list
  // shorter than it looks.
  if (seenIds.has(match[2])) {
    fail(`duplicate post id: ${match[2]}`);
  }
  seenIds.add(match[2]);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, 'POSTS.json');
try {
  writeFileSync(outputPath, raw!);
} catch (err) {
  fail(`could not write ${outputPath}: ${(err as Error).message}`);
}

let copied: Buffer;
try {
  copied = readFileSync(outputPath);
} catch (err) {
  fail(`could not read back ${outputPath}: ${(err as Error).message}`);
}
if (!copied!.equals(raw!)) {
  fail('copied POSTS.json does not match the source byte for byte');
}

console.log(`POSTS.json OK: ${posts.length} posts from @${handle}, copied to ${outputPath}`);
