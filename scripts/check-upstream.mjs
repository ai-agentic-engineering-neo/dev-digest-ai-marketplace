#!/usr/bin/env node
// Reports third-party plugins whose upstream moved past the pinned commit.
// Reads every marketplace entry with a github source and a sha; changes nothing.
// Usage: node scripts/check-upstream.mjs   (exit 1 if any pin is behind or unreachable)
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const mp = JSON.parse(readFileSync(new URL('../.claude-plugin/marketplace.json', import.meta.url), 'utf8'));
const pinned = mp.plugins.filter((p) => p.source?.source === 'github' && p.source.sha);
let behind = 0;
for (const p of pinned) {
  const { repo, sha, ref = 'HEAD' } = p.source;
  let head;
  try {
    head = execFileSync('git', ['ls-remote', `https://github.com/${repo}`, ref], { encoding: 'utf8' }).split('\t')[0];
  } catch { console.log(`✗ ${p.name}: cannot reach ${repo}`); behind++; continue; }
  if (head === sha) { console.log(`✓ ${p.name}: up to date (${sha.slice(0, 7)})`); continue; }
  behind++;
  console.log(`↑ ${p.name}: pinned ${sha.slice(0, 7)}, upstream ${head.slice(0, 7)}`);
  console.log(`    review: https://github.com/${repo}/compare/${sha}...${head}`);
}
if (!pinned.length) console.log('no pinned third-party plugins');
process.exit(behind ? 1 : 0);
