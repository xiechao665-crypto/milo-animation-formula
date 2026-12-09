// Local verification for the Scene-Locked Milo Animation Formula entry.
//
// Runs main.ts the way the grader does (MAKEFUN_OUTPUT_DIR set, program
// writes entry.txt), twice, and checks the gate's own conditions:
// UTF-8 text, 1 to 1000 characters, not only white space, and the two
// runs byte-identical. It also checks the formula covers what the judge
// weighs: the character lock, the look lock, the sound lock, the
// scene-by-scene application and the workflow with concrete settings.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function runOnce() {
  const dir = mkdtempSync(join(tmpdir(), 'miloformula-'));
  execFileSync(process.execPath, ['main.ts'], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    stdio: 'pipe',
  });
  return readFileSync(join(dir, 'entry.txt'));
}

const first = runOnce();
const second = runOnce();

if (!first.equals(second)) {
  throw new Error('two runs differ: the entry must be deterministic');
}

const text = new TextDecoder('utf-8', { fatal: true }).decode(first);
if (text.trim().length === 0) throw new Error('entry.txt is only white space');
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt is ${text.length} characters; the gate takes 1 to 1000`);
}
for (const needle of [
  'Milo',
  'CHARACTER LOCK',
  'LOOK LOCK',
  'SOUND LOCK',
  'SCENES',
  'WORKFLOW',
  'lantern',
  'Same seed',
  'CFG 7',
  '16:9',
  '24fps',
  'Rainy street',
  'Glow',
]) {
  if (!text.includes(needle)) throw new Error(`formula is missing ${needle}`);
}

console.log(`ok: entry.txt ${text.length} characters, ${first.length} bytes, two runs identical`);
