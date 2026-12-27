import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { revealUnits } from '../public/guess/core.js';
import * as C from '../public/guess/core2.js';

const raw = JSON.parse(readFileSync(new URL('../public/guess/data-all.json', import.meta.url), 'utf8'));
const small = JSON.parse(readFileSync(new URL('../public/guess/data.json', import.meta.url), 'utf8'));
const cfg = JSON.parse(readFileSync(new URL('../public/guess/games-config.json', import.meta.url), 'utf8'));
const ix = C.buildIndex(raw);
const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const scalars = (s) => [...s].map((c) => c.codePointAt(0));

test('all games are OFF by default', () => {
  assert.deepEqual(cfg, { position: false, myverse: false, sequence: false });
});
test('data-all: 6236 verses in order, text identical to data.json for Juz Amma, units rejoin exactly', () => {
  assert.equal(raw.verses.length, 6236); assert.equal(ix.verses.length, C.TOTAL);
  ix.verses.forEach((v, i) => { assert.equal(v.pos, i + 1); if (i) { const p = ix.verses[i - 1]; assert.ok(v.s > p.s || (v.s === p.s && v.n === p.n + 1)); } });
  const bySN = new Map(ix.verses.map((v) => [v.s + ':' + v.n, v.t]));
  for (const v of small.verses) assert.deepEqual(scalars(bySN.get(v.s + ':' + v.n)), scalars(v.t));
  for (const v of ix.verses) assert.deepEqual(scalars(revealUnits(v.t).join(' ')), scalars(v.t));
  for (const s of raw.surahs) assert.equal(ix.verses.filter((v) => v.s === s.id).length, s.c);
});
test('position score: exact 100, monotone, never negative, 0 at half the Quran', () => {
  assert.equal(C.positionScore(100, 100), 100);
  let prev = 101;
  for (let d = 0; d <= C.TOTAL - 1; d += 37) { const s = C.positionScore(1, 1 + d); assert.ok(s <= prev && s >= 0); prev = s; }
  assert.equal(C.positionScore(1, 1 + C.TOTAL / 2), 0);
  assert.equal(C.positionScore(1, C.TOTAL), 0);
});
test('position rounds: 5 unique-text verses', () => {
  for (let s = 1; s < 20; s++) { const r = C.pickPositionRounds(ix, rng(s)); assert.equal(r.length, 5); assert.ok(r.every((v) => ix.unique(v))); }
});
test('my verse: always finds any verse using only truthful answers, in <= 20 questions', () => {
  const feats = C.features(ix);
  const r = rng(3);
  for (let k = 0; k < 150; k++) {
    const target = feats[Math.floor(r() * feats.length)];
    let cands = feats, asked = new Set(), n = 0;
    while (cands.length > 1 && n < 20) {
      const q = C.bestQuestion(cands, asked); assert.ok(q, 'question available');
      asked.add(C.qKey(q)); n++;
      cands = C.applyAnswer(cands, q, C.test(target, q));
      assert.ok(cands.includes(target));
    }
    assert.equal(cands.length, 1, `target ${target.v.s}:${target.v.n} after ${n}`);
  }
});
test('base letters: alef forms merged, no marks or tatweel', () => {
  for (const v of ix.verses.slice(0, 300)) for (const c of C.baseLetters(v.t)) assert.ok(/\p{L}/u.test(c) && c !== '\u0640' && !/[\u0622\u0623\u0625\u0671]/.test(c));
});
test('order rounds: 4 consecutive verses of one surah, unique texts, shuffled differently', () => {
  for (let s = 1; s < 20; s++) {
    const rs = C.pickOrderRounds(ix, rng(s)); assert.equal(rs.length, 5);
    for (const r of rs) {
      assert.equal(r.correct.length, 4);
      r.correct.forEach((v, i) => { assert.ok(ix.unique(v)); assert.equal(v.s, r.correct[0].s); assert.equal(v.pos, r.correct[0].pos + i); });
      assert.deepEqual([...r.shown].sort((a, b) => a.pos - b.pos), r.correct);
      assert.notDeepEqual(r.shown, r.correct);
    }
  }
});
test('next-verse rounds: answer follows prompt, 4 distinct choices from the same surah', () => {
  for (let s = 1; s < 20; s++) {
    const rs = C.pickNextRounds(ix, rng(s)); assert.equal(rs.length, 5);
    for (const r of rs) {
      assert.ok(ix.unique(r.prompt)); assert.equal(r.answer.pos, r.prompt.pos + 1); assert.equal(r.answer.s, r.prompt.s);
      assert.equal(new Set(r.choices.map((c) => c.t)).size, 4); assert.ok(r.choices.includes(r.answer));
      assert.ok(r.choices.every((c) => c.s === r.prompt.s && c !== r.prompt));
    }
  }
});
test('tries score 100/50/0', () => { assert.deepEqual([C.triesScore(1, true), C.triesScore(2, true), C.triesScore(2, false)], [100, 50, 0]); });
test('surah 78 is displayed as النبأ (hamza on alef) in both data files; verse text unchanged', () => {
  const want = '\u0627\u0644\u0646\u0628\u0623';
  assert.equal(raw.surahs.find((s) => s.id === 78).ar, want);
  assert.equal(small.surahs.find((s) => s.id === 78).ar, want);
  const v = ix.verses.find((x) => x.s === 78 && x.n === 1);
  assert.equal(v.t, small.verses.find((x) => x.s === 78 && x.n === 1).t);
});
