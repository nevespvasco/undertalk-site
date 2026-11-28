// Illustrative stenotype strokes for the tape graphics.
// This is a simplified, visual approximation of steno theory, not a real
// steno dictionary: it places each word's sounds on the fixed key columns so
// the tape reads like a court reporter's paper. The graphics are aria-hidden.

export const KEYS = [
  '#', 'S', 'T', 'K', 'P', 'W', 'H', 'R',
  'A', 'O', '*', 'E', 'U',
  'F', 'R', 'P', 'B', 'L', 'G', 'T', 'S', 'D', 'Z',
] as const;

// Column positions on the key grid.
const L = { S: 1, T: 2, K: 3, P: 4, W: 5, H: 6, R: 7 } as const;
const V = { A: 8, O: 9, STAR: 10, E: 11, U: 12 } as const;
const F = { F: 13, R: 14, P: 15, B: 16, L: 17, G: 18, T: 19, S: 20, D: 21, Z: 22 } as const;

const INITIAL: Record<string, number[]> = {
  s: [L.S], t: [L.T], k: [L.K], c: [L.K], p: [L.P], w: [L.W], h: [L.H], r: [L.R],
  b: [L.P, L.W], d: [L.T, L.K], f: [L.T, L.P], g: [L.T, L.K, L.P, L.W],
  j: [L.S, L.K, L.W, L.R], l: [L.H, L.R], m: [L.P, L.H], n: [L.T, L.P, L.H],
  q: [L.K, L.W], v: [L.S, L.R], x: [L.K, L.P], y: [L.K, L.W, L.R], z: [L.S],
};

const VOWEL: Record<string, number[]> = {
  a: [V.A], o: [V.O], e: [V.E], u: [V.U], i: [V.E, V.U], y: [V.E, V.U],
};

const FINAL: Record<string, number[]> = {
  f: [F.F], r: [F.R], p: [F.P], b: [F.B], l: [F.L], g: [F.G], t: [F.T], s: [F.S],
  d: [F.D], z: [F.Z], k: [F.B, F.G], c: [F.B, F.G], m: [F.P, F.L], n: [F.P, F.B],
  v: [F.F], j: [F.P, F.B, F.L, F.G], x: [F.B, F.G, F.S], q: [F.B, F.G],
};

const isVowel = (ch: string) => 'aeiou'.includes(ch);

/** Key columns lit for one word, sorted. */
export function strokeFor(word: string): number[] {
  const w = word.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!w) return [V.STAR];
  if (/^[0-9]+$/.test(w)) return [0];

  let i = 0;
  const lit = new Set<number>();
  // Initial consonants up to the first vowel ("y" at the start is a consonant).
  while (i < w.length && !isVowel(w[i])) {
    for (const k of INITIAL[w[i]] ?? []) lit.add(k);
    i++;
  }
  // The vowel cluster.
  const vStart = i;
  while (i < w.length && (isVowel(w[i]) || (i > vStart && w[i] === 'y'))) {
    for (const k of VOWEL[w[i]] ?? []) lit.add(k);
    i++;
  }
  // Final consonants; later vowels are silent on the tape.
  for (; i < w.length; i++) {
    for (const k of FINAL[w[i]] ?? []) lit.add(k);
  }
  if (lit.size === 0) lit.add(V.STAR);
  return [...lit].sort((a, b) => a - b);
}

/** One tape row: the key letter where lit, empty string where not. */
export function strokeRow(word: string): string[] {
  const lit = new Set(strokeFor(word));
  return KEYS.map((k, i) => (lit.has(i) ? k : ''));
}

/** Words of a sentence, as the tape strokes them. */
export function words(sentence: string): string[] {
  return sentence.split(/\s+/).filter((w) => w.replace(/[^a-z0-9]/gi, '').length > 0);
}
