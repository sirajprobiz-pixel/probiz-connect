const { test } = require('node:test');
const assert = require('node:assert/strict');
const { mkdtemp, mkdir, writeFile, readFile, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const verifier = path.resolve('scripts/verify-production.mjs');

async function fixture(t, html) {
  const directory = await mkdtemp(path.join(tmpdir(), 'probiz-production-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(path.join(directory, 'assets'));
  await writeFile(path.join(directory, 'index.html'), html);
  return directory;
}

test('production validation rejects an entry whose bundled assets are missing', async t => {
  const directory = await fixture(t, '<script type="module" src="/assets/app.js"></script><link rel="stylesheet" href="/assets/app.css">');
  const result = spawnSync(process.execPath, [verifier, directory], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /ENOENT/);
});

test('production validation writes an exact SPA fallback after checking the entry assets', async t => {
  const html = '<script type="module" src="/assets/app.js"></script><link rel="stylesheet" href="/assets/app.css">';
  const directory = await fixture(t, html);
  await writeFile(path.join(directory, 'assets/app.js'), 'export {};');
  await writeFile(path.join(directory, 'assets/app.css'), 'body { margin: 0; }');
  const result = spawnSync(process.execPath, [verifier, directory], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await readFile(path.join(directory, '404.html'), 'utf8'), html);
});
