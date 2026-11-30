import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Script, createContext } from 'node:vm';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const catalog = createContext({});
new Script(await read('games.js')).runInContext(catalog);
const games = catalog.playgroundGames;

test('every catalog entry resolves to an independent game and local artwork', async () => {
  const ids = new Set();
  for (const game of games) {
    assert.match(game.id, /^[a-z][a-z0-9-]+$/);
    assert.ok(!ids.has(game.id), `Duplicate game: ${game.id}`);
    ids.add(game.id);
    const html = await read(`games/${game.id}/index.html`);
    assert.match(html, /<canvas\b/);
    assert.match(html, /<script\b/);
    assert.match(await read(game.artwork), /<svg\b/);
    const workspace = JSON.parse(await read(`games/${game.id}/package.json`));
    assert.ok(workspace.private, `${game.id} must not be published accidentally`);
  }
});

test('launcher scripts and each imported game script parse', async () => {
  for (const path of ['games.js', 'playground.js']) {
    const source = await read(path);
    assert.doesNotThrow(() => new Script(source, { filename: path }));
  }
  for (const game of games) {
    const html = await read(`games/${game.id}/index.html`);
    const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
    for (const [, source] of scripts) {
      assert.doesNotThrow(() => new Script(source, { filename: game.id }));
    }
  }
});

test('local server serves launcher and games and rejects missing or private paths', async t => {
  const port = 20000 + Math.floor(Math.random() * 30000);
  const child = spawn(process.execPath, ['tools/serve.mjs'], {
    cwd: fileURLToPath(root),
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let diagnostics = '';
  child.stderr.on('data', chunk => { diagnostics += chunk; });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
  });
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Server readiness timed out: ${diagnostics}`)), 5000);
    child.once('error', error => { clearTimeout(timeout); reject(error); });
    child.once('exit', code => {
      clearTimeout(timeout);
      reject(new Error(`Server exited (${code}): ${diagnostics}`));
    });
    child.stdout.on('data', chunk => {
      if (chunk.toString().includes(`http://127.0.0.1:${port}`)) {
        clearTimeout(timeout);
        resolve();
      }
    });
  });
  const get = (path, options) => fetch(`http://127.0.0.1:${port}${path}`, {
    ...options,
    signal: AbortSignal.timeout(5000)
  });
  for (const path of ['/', '/play.html?game=turbo-duel', ...games.map(game => `/games/${game.id}/index.html`)]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.match(await response.text(), /<!doctype html>/i);
  }
  for (const path of ['/games.js', '/playground.js', '/styles.css', ...games.map(game => `/${game.artwork}`)]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    await response.arrayBuffer();
  }
  for (const path of ['/missing.html', '/.git/config', '/%2e%2e%2foutside.html', '/package.json']) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
    await response.text();
  }
  const malformed = await get('/%ZZ');
  assert.equal(malformed.status, 400);
  await malformed.text();
  const head = await get('/', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  const post = await get('/', { method: 'POST' });
  assert.equal(post.status, 405);
  await post.text();
});
