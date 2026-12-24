import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
for (const suite of [
  'test/coop.mjs',
  'test/coop-fixes.mjs',
  'test/coop-puzzles.mjs',
  'test/isle.mjs',
  'test/party-flow.mjs',
  'test/phone-test.mjs',
]) {
  execFileSync(process.execPath, [suite], { cwd: rootDir, stdio: 'inherit' });
}
