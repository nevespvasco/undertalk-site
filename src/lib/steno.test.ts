import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEYS, strokeFor, strokeRow, words } from './steno.ts';

const letters = (w: string) => strokeFor(w).map((i) => KEYS[i]).join('');

test('the key grid has the 23 stenotype columns', () => {
  assert.equal(KEYS.length, 23);
  assert.equal(KEYS[0], '#');
  assert.equal(KEYS[10], '*');
});

test('initial consonant, vowel and final consonant land in their banks', () => {
  // can -> K + A + -PB
  assert.equal(letters('can'), 'KAPB');
  // the -> T H + E
  assert.equal(letters('the'), 'THE');
});

test('letters steno writes as chords use the chord', () => {
  // ship -> S H (sh) + EU (i) + -P
  assert.equal(letters('ship'), 'SHEUP');
  // draft -> TK (d) R + A + -FT
  assert.equal(letters('draft'), 'TKRAFT');
});

test('punctuation is ignored and empty words strike the asterisk', () => {
  assert.deepEqual(strokeFor('Friday?'), strokeFor('friday'));
  assert.deepEqual(strokeFor('—'), [10]);
});

test('numbers strike the number bar', () => {
  assert.deepEqual(strokeFor('2026'), [0]);
});

test('a row has one cell per key, filled only where lit', () => {
  const row = strokeRow('we');
  assert.equal(row.length, 23);
  assert.equal(row.filter(Boolean).join(''), 'WE');
});

test('words() drops bare punctuation', () => {
  assert.deepEqual(words('Yes — if design signs off.'), ['Yes', 'if', 'design', 'signs', 'off.']);
});
