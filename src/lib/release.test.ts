import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickDownloads, type Asset } from './release.ts';

const names = [
  'latest-linux.yml',
  'latest.yml',
  'SHA256SUMS.txt',
  'Undertalk-0.9.1-arm64-mac.zip',
  'Undertalk-0.9.1-arm64.dmg',
  'Undertalk-0.9.1-mac.zip',
  'Undertalk-0.9.1.AppImage',
  'Undertalk-0.9.1.dmg',
  'Undertalk-Portable-0.9.1.exe',
  'Undertalk-Setup-0.9.1.exe',
  'Undertalk-Setup-0.9.1.exe.blockmap',
  'undertalk_0.9.1_amd64.deb',
];
const assets: Asset[] = names.map((name, i) => ({
  name,
  url: `https://example.test/${name}`,
  size: 1_000_000 * (i + 1),
}));

test('picks one installer per system and format', () => {
  const d = pickDownloads(assets);
  assert.equal(d.linux.appimage?.name, 'Undertalk-0.9.1.AppImage');
  assert.equal(d.linux.deb?.name, 'undertalk_0.9.1_amd64.deb');
  assert.equal(d.mac.arm?.name, 'Undertalk-0.9.1-arm64.dmg');
  assert.equal(d.mac.intel?.name, 'Undertalk-0.9.1.dmg');
  assert.equal(d.windows.setup?.name, 'Undertalk-Setup-0.9.1.exe');
  assert.equal(d.windows.portable?.name, 'Undertalk-Portable-0.9.1.exe');
  assert.equal(d.checksums?.name, 'SHA256SUMS.txt');
});

test('missing assets come back empty, never as a wrong file', () => {
  const d = pickDownloads(assets.filter((a) => !a.name.endsWith('.deb')));
  assert.equal(d.linux.deb, undefined);
  assert.equal(d.linux.appimage?.name, 'Undertalk-0.9.1.AppImage');
});

test('an empty release gives no downloads', () => {
  const d = pickDownloads([]);
  assert.equal(d.mac.arm, undefined);
  assert.equal(d.windows.setup, undefined);
});
