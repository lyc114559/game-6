import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const htmlUrl = new URL('../index.html', import.meta.url);

test('site entry contains the complete interactive game', async () => {
  const html = await readFile(htmlUrl, 'utf8');

  assert.match(html, /<meta\s+charset=["']UTF-8["']/i);
  assert.match(html, /<title>驿道碎片：商队与信鸽<\/title>/);
  assert.match(html, /id=["']startBtn["']/);
  assert.match(html, /id=["']moveBtn["']/);
  assert.match(html, /id=["']replayBtn["']/);
  assert.match(html, /id=["']helpBtn["']/);
  assert.match(html, /class=["'][^"']*dropzone/);
  assert.match(html, /<script>/i);
  assert.match(html, /@media\s*\(max-width:\s*800px\)/);
});
