import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickDownloads, type Asset } from './release.ts';

const names = [
  'latest-linux.yml',
  'latest.yml',
  'SHA256SUMS.txt',
  'WhisperBrain-0.8.0-arm64-mac.zip',
  'WhisperBrain-0.8.0-arm64.dmg',
  'WhisperBrain-0.8.0-mac.zip',
  'WhisperBrain-0.8.0.AppImage',
  'WhisperBrain-0.8.0.dmg',
  'WhisperBrain-Portable-0.8.0.exe',
  'WhisperBrain-Setup-0.8.0.exe',
  'WhisperBrain-Setup-0.8.0.exe.blockmap',
  'whisperbrain_0.8.0_amd64.deb',
];
const assets: Asset[] = names.map((name, i) => ({
  name,
  url: `https://example.test/${name}`,
  size: 1_000_000 * (i + 1),
}));

test('picks one installer per system and format', () => {
  const d = pickDownloads(assets);
  assert.equal(d.linux.appimage?.name, 'WhisperBrain-0.8.0.AppImage');
  assert.equal(d.linux.deb?.name, 'whisperbrain_0.8.0_amd64.deb');
  assert.equal(d.mac.arm?.name, 'WhisperBrain-0.8.0-arm64.dmg');
  assert.equal(d.mac.intel?.name, 'WhisperBrain-0.8.0.dmg');
  assert.equal(d.windows.setup?.name, 'WhisperBrain-Setup-0.8.0.exe');
  assert.equal(d.windows.portable?.name, 'WhisperBrain-Portable-0.8.0.exe');
  assert.equal(d.checksums?.name, 'SHA256SUMS.txt');
});

test('missing assets come back empty, never as a wrong file', () => {
  const d = pickDownloads(assets.filter((a) => !a.name.endsWith('.deb')));
  assert.equal(d.linux.deb, undefined);
  assert.equal(d.linux.appimage?.name, 'WhisperBrain-0.8.0.AppImage');
});

test('an empty release gives no downloads', () => {
  const d = pickDownloads([]);
  assert.equal(d.mac.arm, undefined);
  assert.equal(d.windows.setup, undefined);
});
