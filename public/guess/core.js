// Pure game logic. Shared by the page and by tests/guess.test.mjs. Rules mirror docs/guess-surah-plan.md.
// The verse text is never altered: only reveal boundaries are computed.

const MARK_ONLY = /^[\p{M}\p{Sk}\u06D6-\u06DC]+$/u;
export const MAX_GUESSES = 3;
export const ROUNDS = 5;
export const CHOICES = 9;
export const MIN_WORDS = 4;
export const MAX_WORDS = 15;

/** Split on U+0020 only (keep empties), then merge mark-only tokens into the previous unit. */
export function revealUnits(text) {
  const units = [];
  for (const tok of text.split(' ')) {
    if (units.length > 0 && tok.length > 0 && MARK_ONLY.test(tok)) units[units.length - 1] += ' ' + tok;
    else units.push(tok);
  }
  return units;
}

/** Text shown after revealing units 0..n (inclusive); a prefix of the original, joined by single spaces. */
export function prefix(units, n) { return units.slice(0, n + 1).join(' '); }

/** Verse keys whose exact text occurs in two or more different surahs. Computed, not hard-coded. */
export function crossSurahDuplicates(verses) {
  const seen = new Map();
  const dup = new Set();
  for (const v of verses) {
    const set = seen.get(v.t) || new Set();
    set.add(v.s); seen.set(v.t, set);
  }
  for (const v of verses) if (seen.get(v.t).size > 1) dup.add(v.s + ':' + v.n);
  return dup;
}

/** Playable pool: 4-15 reveal units, not a cross-surah duplicate. */
export function eligible(verses) {
  const dup = crossSurahDuplicates(verses);
  return verses.filter((v) => {
    if (dup.has(v.s + ':' + v.n)) return false;
    const n = revealUnits(v.t).length;
    return n >= MIN_WORDS && n <= MAX_WORDS;
  });
}

/** revealed = number of units shown (>=1). total = units in verse. */
export function roundScore({ revealed, total, wrong, correct }) {
  if (!correct) return 0;
  const f = total > 1 ? (revealed - 1) / (total - 1) : 0;
  return Math.max(10, Math.round(100 - 50 * f - 20 * wrong));
}

export function shuffle(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** 5 distinct verses from distinct surahs where possible, each with 9 distinct choices incl. the answer. */
export function newGame(data, rnd = Math.random) {
  const pool = eligible(data.verses);
  const picked = [];
  const usedSurah = new Set();
  for (const v of shuffle(pool, rnd)) {
    if (usedSurah.has(v.s)) continue;
    usedSurah.add(v.s); picked.push(v);
    if (picked.length === ROUNDS) break;
  }
  const ids = data.surahs.map((s) => s.id);
  return picked.map((v) => {
    const wrongs = shuffle(ids.filter((i) => i !== v.s), rnd).slice(0, CHOICES - 1);
    return { verse: v, units: revealUnits(v.t), choices: shuffle([v.s, ...wrongs], rnd) };
  });
}

export function shareText(score, lang, url) {
  return lang === 'ar'
    ? `حصلت على ${score}/500 في لعبة تخمين السور في Quran Family. جرّبها: ${url}`
    : `I scored ${score}/500 guessing surahs in Quran Family. Try it: ${url}`;
}
