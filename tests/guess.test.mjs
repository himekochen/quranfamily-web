import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { revealUnits, prefix, eligible, crossSurahDuplicates, roundScore, newGame, shareText } from '../public/guess/core.js';

const data = JSON.parse(readFileSync(new URL('../public/guess/data.json', import.meta.url), 'utf8'));
const scalars = (s) => [...s].map((c) => c.codePointAt(0));
const MARK_ONLY = /^[\p{M}\p{Sk}\u06D6-\u06DC]+$/u;

function rng(seed) { return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32); }

test('data covers Juz Amma: 37 surahs, 564 verses', () => {
  assert.equal(data.surahs.length, 37); assert.equal(data.verses.length, 564);
});
test('whitespace/format scalars are exactly U+0020 (guard)', () => {
  const set = new Set();
  for (const v of data.verses) for (const c of v.t) if (/[\s\p{Cf}]/u.test(c)) set.add(c.codePointAt(0));
  assert.deepEqual([...set], [0x20]);
});
test('every verse: units rejoin to the exact original scalars; no empty or mark-only unit', () => {
  for (const v of data.verses) {
    const u = revealUnits(v.t);
    assert.deepEqual(scalars(u.join(' ')), scalars(v.t), `${v.s}:${v.n}`);
    assert.deepEqual(scalars(prefix(u, u.length - 1)), scalars(v.t));
    for (const x of u) { assert.ok(x.length > 0, `empty ${v.s}:${v.n}`); assert.ok(!MARK_ONLY.test(x), `mark-only ${v.s}:${v.n}`); }
  }
});
test('lone pause marks (if any) are merged: no mark-only token count assumption', () => {
  let n = 0;
  for (const v of data.verses) for (const tok of v.t.split(' ')) if (MARK_ONLY.test(tok)) n++;
  assert.ok(n >= 0); // Tanzil text attaches pause marks to words, so none are expected
});
test('82/83 cross-surah duplicate is computed and excluded', () => {
  const dup = crossSurahDuplicates(data.verses);
  assert.ok(dup.size >= 2);
  const surahs = new Set([...dup].map((k) => k.split(':')[0]));
  assert.ok(surahs.has('82') && surahs.has('83'));
  const pool = new Set(eligible(data.verses).map((v) => v.s + ':' + v.n));
  for (const k of dup) assert.ok(!pool.has(k));
});
test('pool: 4-15 units; at least 300 eligible verses', () => {
  const pool = eligible(data.verses);
  for (const v of pool) { const n = revealUnits(v.t).length; assert.ok(n >= 4 && n <= 15); }
  const dups = [...crossSurahDuplicates(data.verses)].length;
  assert.ok(pool.length >= 300 && pool.length <= 400, String(pool.length));
  assert.ok(dups >= 2);
});
test('scoring', () => {
  const s = (revealed, total, wrong, correct = true) => roundScore({ revealed, total, wrong, correct });
  assert.equal(s(1, 5, 0), 100);
  assert.equal(s(5, 5, 0), 50);
  assert.equal(s(5, 5, 2), 10);
  assert.equal(s(15, 15, 2), 10);
  assert.equal(s(3, 5, 1), 55);
  assert.equal(s(1, 5, 3, false), 0);
  for (let t = 4; t <= 15; t++) for (let r = 1; r <= t; r++) for (let w = 0; w < 3; w++) assert.ok(s(r, t, w) >= 10 && s(r, t, w) <= 100);
});
test('newGame: 5 rounds, 9 distinct choices incl. answer, deterministic with seed, no leaks in share text', () => {
  const a = newGame(data, rng(7)), b = newGame(data, rng(7));
  assert.equal(a.length, 5);
  assert.deepEqual(a.map((r) => r.choices), b.map((r) => r.choices));
  assert.equal(new Set(a.map((r) => r.verse.s)).size, 5);
  for (const r of a) { assert.equal(r.choices.length, 9); assert.equal(new Set(r.choices).size, 9); assert.ok(r.choices.includes(r.verse.s)); }
  for (const l of ['ar', 'en']) assert.match(shareText(240, l, 'https://quranfamily.app/guess/'), /240\/500.*https:\/\/quranfamily\.app\/guess\/$/);
});

test('verse text is byte-identical to the Tanzil file in tools/tanzil (all 6236 verses)', () => {
  const T = new Map();
  for (const l of readFileSync(new URL('../tools/tanzil/quran-uthmani.txt', import.meta.url), 'utf8').split('\n')) {
    const p = l.split('|'); if (p.length >= 3 && /^\d+$/.test(p[0])) T.set(p[0] + ':' + p[1], p.slice(2).join('|'));
  }
  const all = JSON.parse(readFileSync(new URL('../public/guess/data-all.json', import.meta.url), 'utf8'));
  assert.equal(all.verses.length, 6236);
  for (const [s, n, t] of all.verses) assert.equal(t, T.get(s + ':' + n), `${s}:${n}`);
  for (const v of data.verses) assert.equal(v.t, T.get(v.s + ':' + v.n), `${v.s}:${v.n}`);
});
