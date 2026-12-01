import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildLlmsTxt } from './llms.ts';

const links = (text: string) => [...text.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]);

test('follows the llms.txt shape: title, summary, sections of links', () => {
  const text = buildLlmsTxt('v1.2.3');
  assert.match(text, /^# Undertalk\n\n> \S/);
  assert.match(text, /\n## Optional\n/);
  assert.ok(links(text).length >= 8);
});

test('user docs follow the release tag, code docs follow main', () => {
  const text = buildLlmsTxt('v1.2.3');
  assert.ok(text.includes('/v1.2.3/docs/mcp.md'));
  assert.ok(text.includes('/v1.2.3/README.md'));
  assert.ok(text.includes('/main/AGENTS.md'));
  assert.ok(text.includes('as of release v1.2.3'));
});

test('without a release every link follows main and says so', () => {
  const text = buildLlmsTxt();
  assert.ok(links(text).every((url) => url.includes('/main/')));
  assert.match(text, /could not be read/);
});

test('every link is plain Markdown in the app repository', () => {
  for (const url of links(buildLlmsTxt('v1.2.3'))) {
    assert.match(url, /^https:\/\/raw\.githubusercontent\.com\/nevespvasco\/Undertalk\/[^/]+\/.+\.md$/);
  }
});
