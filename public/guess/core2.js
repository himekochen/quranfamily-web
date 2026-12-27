// Pure logic for the extra games (position, my-verse, sequence). Facts used: surah, verse number,
// position in the Quran (1..6236), word count, letter count, first/last/contained letters.
// Nothing about meaning or themes. Verse text is never altered.
import { revealUnits, shuffle } from './core.js';

export const TOTAL = 6236;
export const ROUNDS = 5;

/** raw = { surahs:[{id,ar,en,c}], verses:[[s,n,t],...] } in Quran order. */
export function buildIndex(raw) {
  const verses = raw.verses.map(([s, n, t], i) => ({ s, n, t, pos: i + 1 }));
  const count = new Map();
  for (const v of verses) count.set(v.t, (count.get(v.t) || 0) + 1);
  const surahs = new Map(raw.surahs.map((s) => [s.id, s]));
  return { verses, surahs, unique: (v) => count.get(v.t) === 1, words: (v) => revealUnits(v.t).length };
}

// ---------- position game ----------
/** 0..100. Exact = 100, half the Quran away = 0. */
export function positionScore(guess, truth) {
  return Math.max(0, Math.round(100 - (200 * Math.abs(guess - truth)) / TOTAL));
}
export function pickPositionRounds(ix, rnd = Math.random) {
  return shuffle(ix.verses.filter((v) => ix.unique(v)), rnd).slice(0, ROUNDS);
}

// ---------- my-verse game ----------
const ALEF = /[\u0622\u0623\u0625\u0671]/g; // alef forms count as one letter

/** Base letters of a verse (marks and tatweel removed). */
export function baseLetters(t) {
  return [...t.replace(ALEF, '\u0627')].filter((c) => /\p{L}/u.test(c) && c !== '\u0640');
}
export function features(ix) {
  return ix.verses.map((v) => {
    const l = baseLetters(v.t);
    return { v, words: ix.words(v), nl: l.length, first: l[0], last: l[l.length - 1], has: new Set(l) };
  });
}

const NUM = { before: (f) => f.v.pos, ayah: (f) => f.v.n, words: (f) => f.words, letters: (f) => f.nl };

export function test(f, q) {
  switch (q.k) {
    case 'before': return f.v.pos < q.t;
    case 'ayah': return f.v.n > q.t;
    case 'words': return f.words > q.t;
    case 'letters': return f.nl > q.t;
    case 'has': return f.has.has(q.L);
    case 'starts': return f.first === q.L;
    case 'ends': return f.last === q.L;
  }
}
export const qKey = (q) => q.k + ':' + (q.t ?? q.L);

/** Best next question: the one whose yes/no split of the candidates is closest to half. */
export function bestQuestion(cands, asked) {
  const n = cands.length;
  let best = null, bestGap = Infinity;
  const consider = (q, yes) => {
    if (yes === 0 || yes === n || asked.has(qKey(q))) return;
    const gap = Math.abs(yes - n / 2);
    if (gap < bestGap) { bestGap = gap; best = q; }
  };
  for (const k of Object.keys(NUM)) {
    const vals = cands.map(NUM[k]).sort((a, b) => a - b);
    for (let i = 1; i < n; i++) {
      if (vals[i] === vals[i - 1]) continue;
      // before: yes = pos < t ; others: yes = value > t  (t = vals[i-1])
      if (k === 'before') consider({ k, t: vals[i] }, i);
      else consider({ k, t: vals[i - 1] }, n - i);
    }
  }
  const cnt = { has: new Map(), starts: new Map(), ends: new Map() };
  for (const f of cands) {
    for (const L of f.has) cnt.has.set(L, (cnt.has.get(L) || 0) + 1);
    cnt.starts.set(f.first, (cnt.starts.get(f.first) || 0) + 1);
    cnt.ends.set(f.last, (cnt.ends.get(f.last) || 0) + 1);
  }
  for (const k of Object.keys(cnt)) for (const [L, c] of cnt[k]) consider({ k, L }, c);
  return best;
}
export function applyAnswer(cands, q, yes) { return cands.filter((f) => test(f, q) === yes); }

// ---------- sequence games ----------
const MAXW = 20;
/** Consecutive runs of `len` verses inside one surah, all texts unique in the Quran and not too long. */
function runs(ix, len) {
  const out = [];
  const vs = ix.verses;
  for (let i = 0; i + len <= vs.length; i++) {
    const run = vs.slice(i, i + len);
    if (run[0].s !== run[len - 1].s) continue;
    if (run.every((v) => ix.unique(v) && ix.words(v) <= MAXW)) out.push(run);
  }
  return out;
}
export function pickOrderRounds(ix, rnd = Math.random) {
  const all = runs(ix, 4);
  return shuffle(all, rnd).slice(0, ROUNDS).map((correct) => {
    let order = shuffle(correct, rnd);
    for (let k = 0; k < 20 && order.every((v, i) => v === correct[i]); k++) order = shuffle(correct, rnd);
    return { correct, shown: order };
  });
}
/** Which verse comes next: 4 choices from the same surah, similar length preferred. */
export function pickNextRounds(ix, rnd = Math.random) {
  const bySurah = new Map();
  for (const v of ix.verses) (bySurah.get(v.s) || bySurah.set(v.s, []).get(v.s)).push(v);
  const starts = ix.verses.filter((v) => {
    const sv = bySurah.get(v.s);
    if (sv.length < 6 || v.n >= sv.length) return false;
    const nx = sv[v.n];
    return ix.unique(v) && ix.words(v) <= MAXW && ix.words(nx) <= MAXW && nx.t !== v.t;
  });
  return shuffle(starts, rnd).slice(0, ROUNDS * 2).map((v) => {
    const sv = bySurah.get(v.s), nx = sv[v.n];
    const pool = sv.filter((x) => x !== v && x.t !== nx.t && x.t !== v.t && ix.words(x) <= MAXW);
    const seen = new Set();
    const uniq = pool.filter((x) => !seen.has(x.t) && seen.add(x.t));
    uniq.sort((a, b) => Math.abs(ix.words(a) - ix.words(nx)) - Math.abs(ix.words(b) - ix.words(nx)));
    const distract = shuffle(uniq.slice(0, 8), rnd).slice(0, 3);
    return { prompt: v, answer: nx, choices: shuffle([nx, ...distract], rnd) };
  }).filter((r) => r.choices.length === 4).slice(0, ROUNDS);
}
/** 100 first try, 50 second try, else 0. */
export const triesScore = (attempt, ok) => (!ok ? 0 : attempt === 1 ? 100 : 50);
