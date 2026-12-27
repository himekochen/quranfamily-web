// Shell + UI for the extra games. Each game page sets <body data-game="position|myverse|sequence">.
// Each game is behind its own switch in games-config.json (all false by default).
import * as C from './core2.js';

const game = document.body.dataset.game;
const ROOT = '../';
const T = {
  ar: {
    lang: 'English', off: 'هذه اللعبة غير متاحة حاليًا.', back: 'العودة', start: 'ابدأ', again: 'العب مرة أخرى', next: 'التالي', see: 'النتيجة',
    outOf: (n) => `${n} من 500`, pts: (n) => `${n} نقطة`, round: (n) => `الجولة ${n} من 5`, verse: (n) => `الآية ${n}`, surah: (n) => `سورة`,
    foot: 'لا حسابات ولا تتبّع ولا ملفات تعريف ارتباط. لا يُحفظ شيء.', priv: 'الخصوصية', terms: 'الشروط', support: 'الدعم',
    low: 'بداية طيبة، والمحاولة تثبّت المعرفة.', mid: 'أحسنت، معرفتك جيدة.', high: 'ما شاء الله، معرفة رائعة!',
    position: { title: 'أين الآية؟', intro: 'تظهر آية. حرّك المؤشر إلى موضعها في المصحف، من أول الفاتحة إلى آخر الناس. كلما اقتربت زادت نقاطك.',
      lock: 'ثبّت تخميني', near: 'تخمينك قرب', true: 'موضعها الحقيقي', away: (d) => `البعد: ${d} آية`, pos: (s, n) => `${s} · الآية ${n}`, start: 'أول المصحف', end: 'آخره', slider: 'موضع الآية في المصحف' },
    myverse: { title: 'خمّن آيتي', intro: 'فكّر في أي آية من القرآن وابقَها أمامك. سأسألك أسئلة بنعم أو لا عن مكانها وطولها وحروفها، ثم أحاول تخمينها.',
      yes: 'نعم', no: 'لا', skip: 'لا أدري', q: (n) => `السؤال ${n}`, isIt: 'هل هذه آيتك؟', found: (n) => `وجدتها بعد ${n} سؤالًا.`,
      lost: 'لم أستطع العثور عليها. ربما كانت إحدى الإجابات خطأً غير مقصود. جرّب مرة أخرى.',
      before: (s, n) => `هل تقع آيتك قبل ${s}، الآية ${n}؟`, ayah: (t) => `هل رقم آيتك داخل سورتها أكبر من ${t}؟`,
      words: (t) => `هل عدد كلمات آيتك أكثر من ${t}؟`, letters: (t) => `هل عدد حروف آيتك أكثر من ${t}؟`,
      has: (L) => `هل في آيتك حرف «${L}»؟`, starts: (L) => `هل تبدأ آيتك بحرف «${L}»؟`, ends: (L) => `هل تنتهي آيتك بحرف «${L}»؟` },
    sequence: { title: 'ما التالية؟ ورتّب الآيات', intro: 'اختر لعبة: أي آية تأتي بعد الآية المعروضة، أو رتّب أربع آيات متتالية.',
      mNext: 'أي آية تأتي بعدها؟', mOrder: 'رتّب الآيات', which: 'اختر الآية التالية', notQ: 'ليست هذه، جرّب مرة أخرى.', ok: 'أحسنت!',
      order: 'اضغط الآيات بالترتيب الصحيح من الأولى إلى الرابعة.', check: 'تحقق', reset: 'مسح', yours: 'ترتيبك', wrong: 'الترتيب ليس صحيحًا بعد، جرّب مرة أخرى.', right: 'الترتيب الصحيح' },
  },
  en: {
    lang: 'العربية', off: 'This game is not available right now.', back: 'Back', start: 'Start', again: 'Play again', next: 'Next', see: 'See result',
    outOf: (n) => `${n} out of 500`, pts: (n) => `${n} points`, round: (n) => `Round ${n} of 5`, verse: (n) => `Verse ${n}`, surah: () => 'Surah',
    foot: 'No accounts, no tracking, no cookies. Nothing is saved.', priv: 'Privacy', terms: 'Terms', support: 'Support',
    low: 'A good start. Trying again helps it stick.', mid: 'Well done, you know it well.', high: 'Mashallah, wonderful knowledge!',
    position: { title: 'Where is the verse?', intro: 'A verse appears. Slide to where you think it sits in the Quran, from the start of Al-Fatihah to the end of An-Nas. The closer you are, the more points you earn.',
      lock: 'Lock in my guess', near: 'Your guess is near', true: 'Its real place', away: (d) => `Distance: ${d} verses`, pos: (s, n) => `${s} · verse ${n}`, start: 'Start of the Quran', end: 'End', slider: 'Position of the verse in the Quran' },
    myverse: { title: 'Guess my verse', intro: 'Think of any verse of the Quran and keep it in front of you. I will ask yes or no questions about where it sits, how long it is and which letters it has, then try to guess it.',
      yes: 'Yes', no: 'No', skip: 'Not sure', q: (n) => `Question ${n}`, isIt: 'Is this your verse?', found: (n) => `Found it after ${n} questions.`,
      lost: 'I could not find it. Perhaps one answer was a slip. Try again.',
      before: (s, n) => `Does your verse come before ${s}, verse ${n}?`, ayah: (t) => `Is your verse's number within its surah greater than ${t}?`,
      words: (t) => `Does your verse have more than ${t} words?`, letters: (t) => `Does your verse have more than ${t} letters?`,
      has: (L) => `Does your verse contain the letter “${L}”?`, starts: (L) => `Does your verse start with the letter “${L}”?`, ends: (L) => `Does your verse end with the letter “${L}”?` },
    sequence: { title: 'What comes next? Put in order', intro: 'Pick a game: which verse comes after the one shown, or put four consecutive verses in order.',
      mNext: 'Which verse comes next?', mOrder: 'Put the verses in order', which: 'Pick the verse that comes next', notQ: 'Not this one, try again.', ok: 'Well done!',
      order: 'Tap the verses in the right order, first to fourth.', check: 'Check', reset: 'Clear', yours: 'Your order', wrong: 'Not quite in order yet, try again.', right: 'The right order' },
  },
};
const CREDIT = 'Quran text © Tanzil Project, <a href="https://tanzil.net" rel="noopener">tanzil.net</a> (CC BY 3.0), unmodified.';

const q = new URLSearchParams(location.search);
let lang = q.get('lang') === 'en' ? 'en' : 'ar';
const $ = (id) => document.getElementById(id);
const app = $('app');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let ix, view;

function chrome() {
  const t = T[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = `${t[game].title} — Quran Family`;
  $('langBtn').textContent = t.lang; $('langBtn').lang = lang === 'ar' ? 'en' : 'ar';
  $('credits').innerHTML = CREDIT;
  $('fPrivacy').textContent = t.priv; $('fTerms').textContent = t.terms; $('fSupport').textContent = t.support; $('fNote').textContent = t.foot;
}
$('langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  const u = new URL(location.href); lang === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang');
  history.replaceState(null, '', u); chrome(); view();
});

function sname(id) { const s = ix.surahs.get(id); return `<span class="sname" lang="ar" dir="rtl">${esc(s.ar)}</span>` + (lang === 'en' ? ` <span class="muted">(${esc(s.en)})</span>` : ''); }
const verseP = (v) => `<p class="verse" lang="ar" dir="rtl">${esc(v.t)}</p>`;
function endPage(total, again) {
  document.dispatchEvent(new CustomEvent('qf:game_complete', { detail: { game } }));
  const t = T[lang], line = total >= 350 ? t.high : total >= 150 ? t.mid : t.low;
  app.innerHTML = `<h1>${t[game].title}</h1><div class="card center"><p class="big">${t.outOf(total)}</p><p>${line}</p><div class="row"><button class="btn" id="pa">${t.again}</button></div><div class="row"><a class="btn alt" href="../">${t.back}</a></div></div>`;
  $('pa').onclick = again;
}
const progress = (i, right = '') => `<div class="progress"><span>${T[lang].round(i + 1)}</span><span>${right}</span></div>`;
const intro = (go) => { const t = T[lang]; app.innerHTML = `<h1>${t[game].title}</h1><div class="card"><p>${t[game].intro}</p><div class="row"><button class="btn" id="go" data-track="game_start" data-game="${game}">${t.start}</button></div></div>`; $('go').onclick = go; };

// ---------- position ----------
function positionGame() {
  let rounds, i, total, st;
  const begin = () => { rounds = C.pickPositionRounds(ix); i = 0; total = 0; st = { guess: Math.round(C.TOTAL / 2), done: null }; render(); };
  const at = (p) => ix.verses[p - 1];
  function render() {
    const t = T[lang], p = t.position;
    if (i === undefined) return intro(begin);
    if (i >= C.ROUNDS) return endPage(total, begin);
    const v = rounds[i];
    let h = progress(i, st.done ? t.pts(st.done.pts) : '') + `<div class="card">${verseP(v)}`;
    if (!st.done) {
      const g = at(st.guess);
      h += `<p class="msg" id="near">${p.near} ${sname(g.s)} · ${t.verse(g.n)}</p>
      <input id="sl" class="slider" type="range" min="1" max="${C.TOTAL}" step="1" value="${st.guess}" aria-label="${p.slider}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
      <div class="progress"><span>${p.start}</span><span>${p.end}</span></div>
      <div class="row"><button class="btn" id="lock">${p.lock}</button></div>`;
    } else {
      const g = at(st.guess), d = Math.abs(st.guess - v.pos);
      const pct = (x) => ((x - 1) / (C.TOTAL - 1)) * 100;
      h += `<div class="track" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><i class="m g" style="inset-inline-start:${pct(st.guess)}%"></i><i class="m t" style="inset-inline-start:${pct(v.pos)}%"></i></div>
      <p class="center">${p.near}: ${sname(g.s)} · ${t.verse(g.n)}<br><b>${p.true}: ${sname(v.s)} · ${t.verse(v.n)}</b><br><span class="muted">${p.away(d)}</span></p>
      <div class="row"><button class="btn" id="nx">${i === C.ROUNDS - 1 ? t.see : t.next}</button></div>`;
    }
    app.innerHTML = h + '</div>';
    if (!st.done) {
      $('sl').oninput = (e) => { st.guess = +e.target.value; const g = at(st.guess); $('near').innerHTML = `${p.near} ${sname(g.s)} · ${t.verse(g.n)}`; };
      $('lock').onclick = () => { const pts = C.positionScore(st.guess, v.pos); total += pts; st.done = { pts }; render(); $('nx').focus(); };
    } else $('nx').onclick = () => { i++; st = { guess: Math.round(C.TOTAL / 2), done: null }; render(); };
  }
  view = render; render.start = begin; return render;
}

// ---------- my verse ----------
function myVerseGame() {
  const feats = C.features(ix);
  let cands, asked, n, q, guessing, state;
  const begin = () => { cands = feats; asked = new Set(); n = 0; state = 'ask'; next(); };
  function next() {
    if (cands.length === 0) { state = 'lost'; return render(); }
    q = n < 20 ? C.bestQuestion(cands, asked) : null;
    if (!q || cands.length === 1) { state = 'guess'; guessing = cands[0]; } else { state = 'ask'; n++; }
    render();
  }
  function qText() {
    const p = T[lang].myverse;
    if (q.k === 'before') { const v = ix.verses[q.t - 1]; return `${p.before(ix.surahs.get(v.s).ar, v.n)}`; }
    if (q.k === 'has' || q.k === 'starts' || q.k === 'ends') return p[q.k](q.L);
    return p[q.k](q.t);
  }
  function render() {
    const t = T[lang], p = t.myverse;
    if (state === undefined) return intro(begin);
    if (state === 'lost') { app.innerHTML = `<h1>${p.title}</h1><div class="card center"><p>${p.lost}</p><div class="row"><button class="btn" id="pa">${t.again}</button></div></div>`; $('pa').onclick = begin; return; }
    if (state === 'found') { app.innerHTML = `<h1>${p.title}</h1><div class="card center">${verseP(guessing.v)}<p class="answer"><b>${sname(guessing.v.s)} · ${t.verse(guessing.v.n)}</b></p><p>${p.found(n)}</p><div class="row"><button class="btn" id="pa">${t.again}</button></div></div>`; $('pa').onclick = begin; return; }
    if (state === 'guess') {
      app.innerHTML = `<div class="progress"><span>${p.isIt}</span><span></span></div><div class="card">${verseP(guessing.v)}<p class="center muted">${sname(guessing.v.s)} · ${t.verse(guessing.v.n)}</p><div class="row"><button class="btn" id="y">${p.yes}</button><button class="btn alt" id="n">${p.no}</button></div></div>`;
      $('y').onclick = () => { state = 'found'; render(); };
      $('n').onclick = () => { cands = cands.filter((f) => f !== guessing); next(); };
      return;
    }
    app.innerHTML = `<div class="progress"><span>${p.q(n)}</span><span></span></div><div class="card"><p class="qtext">${esc(qText())}</p><div class="row"><button class="btn" id="y">${p.yes}</button><button class="btn alt" id="n">${p.no}</button><button class="btn alt" id="s">${p.skip}</button></div></div>`;
    const ans = (yes) => { asked.add(C.qKey(q)); cands = yes === null ? cands : C.applyAnswer(cands, q, yes); next(); };
    $('y').onclick = () => ans(true); $('n').onclick = () => ans(false); $('s').onclick = () => ans(null);
  }
  view = render; return render;
}

// ---------- sequence (next verse + order) ----------
function sequenceGame() {
  let mode, rounds, i, total, st;
  const begin = (m) => { mode = m; rounds = m === 'next' ? C.pickNextRounds(ix) : C.pickOrderRounds(ix); i = 0; total = 0; st = { att: 0, bad: new Set(), picked: [], done: null, msg: '' }; render(); };
  const fresh = () => { st = { att: 0, bad: new Set(), picked: [], done: null, msg: '' }; };
  function render() {
    const t = T[lang], p = t.sequence;
    if (!mode) { app.innerHTML = `<h1>${p.title}</h1><div class="card"><p>${p.intro}</p><div class="row"><button class="btn" id="a">${p.mNext}</button><button class="btn alt" id="b">${p.mOrder}</button></div></div>`; $('a').onclick = () => begin('next'); $('b').onclick = () => begin('order'); return; }
    if (i >= rounds.length) return endPage(total, () => { mode = null; render(); });
    const r = rounds[i];
    const nextBtn = `<div class="row"><button class="btn" id="nx">${i === rounds.length - 1 ? t.see : t.next}</button></div>`;
    const head = progress(i, st.done ? t.pts(st.done.pts) : '');
    if (mode === 'next') {
      let h = head + `<div class="card">${verseP(r.prompt)}<p class="msg">${st.done ? (st.done.ok ? p.ok : '') : st.msg || p.which}</p>`;
      h += '<div class="opts">' + r.choices.map((c, k) => {
        const cls = st.done && c === r.answer ? ' right' : '';
        return `<button class="opt${cls}" data-k="${k}" ${st.bad.has(c) || st.done ? 'disabled' : ''}><span class="verse sm" lang="ar" dir="rtl">${esc(c.t)}</span></button>`;
      }).join('') + '</div>';
      if (st.done) h += `<p class="center muted">${sname(r.answer.s)} · ${t.verse(r.answer.n)}</p>` + nextBtn;
      app.innerHTML = h + '</div>';
      if (st.done) $('nx').onclick = () => { i++; fresh(); render(); };
      else app.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
        const c = r.choices[+b.dataset.k], ok = c === r.answer; st.att++;
        if (ok || st.att >= 2) { const pts = C.triesScore(st.att, ok); total += pts; st.done = { ok, pts }; }
        else { st.bad.add(c); st.msg = p.notQ; }
        render(); (st.done ? $('nx') : app.querySelector('.opt:not(:disabled)'))?.focus();
      }));
      return;
    }
    // order mode
    const ok = st.done && st.done.ok;
    let h = head + `<div class="card"><p class="msg">${st.done ? (ok ? p.ok : p.right) : st.msg || p.order}</p>`;
    if (st.done) {
      h += '<ol class="seq">' + r.correct.map((v) => `<li><span class="verse sm" lang="ar" dir="rtl">${esc(v.t)}</span></li>`).join('') + '</ol>';
      h += `<p class="center muted">${sname(r.correct[0].s)} · ${t.verse(r.correct[0].n)}–${r.correct[3].n}</p>` + nextBtn;
    } else {
      h += '<ol class="seq">' + st.picked.map((v) => `<li><button class="opt" data-pick="${r.shown.indexOf(v)}" aria-label="${p.yours}"><span class="verse sm" lang="ar" dir="rtl">${esc(v.t)}</span></button></li>`).join('') + '</ol>';
      h += '<div class="opts">' + r.shown.map((v, k) => st.picked.includes(v) ? '' : `<button class="opt" data-add="${k}"><span class="verse sm" lang="ar" dir="rtl">${esc(v.t)}</span></button>`).join('') + '</div>';
      h += `<div class="row"><button class="btn" id="ck" ${st.picked.length < 4 ? 'disabled' : ''}>${p.check}</button><button class="btn alt" id="rs">${p.reset}</button></div>`;
    }
    app.innerHTML = h + '</div>';
    if (st.done) { $('nx').onclick = () => { i++; fresh(); render(); }; return; }
    app.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => { st.picked.push(r.shown[+b.dataset.add]); st.msg = ''; render(); }));
    app.querySelectorAll('[data-pick]').forEach((b) => (b.onclick = () => { const v = r.shown[+b.dataset.pick]; st.picked = st.picked.filter((x) => x !== v); render(); }));
    $('rs').onclick = () => { st.picked = []; render(); };
    $('ck').onclick = () => {
      st.att++; const good = st.picked.every((v, k) => v === r.correct[k]);
      if (good || st.att >= 2) { const pts = C.triesScore(st.att, good); total += pts; st.done = { ok: good, pts }; }
      else { st.picked = []; st.msg = p.wrong; }
      render(); $('nx')?.focus();
    };
  }
  view = render; return render;
}

async function init() {
  chrome();
  let on = false;
  try { on = (await (await fetch('games-config.json'.replace(/^/, ROOT), { cache: 'no-cache' })).json())[game] === true; } catch (e) { on = false; }
  if (!on) { app.innerHTML = `<h1>${T[lang][game].title}</h1><div class="card center"><p>${T[lang].off}</p><div class="row"><a class="btn" href="../">${T[lang].back}</a></div></div>`; view = () => { app.innerHTML = `<h1>${T[lang][game].title}</h1><div class="card center"><p>${T[lang].off}</p><div class="row"><a class="btn" href="../">${T[lang].back}</a></div></div>`; }; return; }
  const raw = await (await fetch(ROOT + 'data-all.json')).json();
  ix = C.buildIndex(raw);
  ({ position: positionGame, myverse: myVerseGame, sequence: sequenceGame }[game])()();
}
init();
