import { newGame, prefix, roundScore, shareText, MAX_GUESSES, ROUNDS } from './core.js';

const URL_SHARE = 'https://quranfamily.app/guess/';
const T = {
  ar: {
    lang: 'English', title: 'خمّن السورة', intro: 'تظهر آية كلمة كلمة. اختر السورة التي تظنها من بين تسع سور. لا يوجد وقت محدد، خذ راحتك.',
    rules: 'خمس آيات من جزء عمّ. لك ثلاث محاولات في كل آية، وكلما كشفت كلمات أقل زادت نقاطك.',
    start: 'ابدأ', round: (n) => `الآية ${n} من ${ROUNDS}`, tries: (n) => `المحاولات المتبقية: ${n}`, reveal: 'أظهر الكلمة التالية', which: 'ما السورة؟',
    ok: 'أحسنت!', no: 'ليست هذه، جرّب مرة أخرى.', was: 'السورة هي', pts: (n) => `${n} نقطة`, next: 'الآية التالية', see: 'النتيجة',
    outOf: (n) => `${n} من 500`, low: 'بداية طيبة، والمحاولة تثبّت الحفظ.', mid: 'أحسنت، أنت تعرف سور جزء عمّ جيدًا.', high: 'ما شاء الله، معرفة رائعة بجزء عمّ!',
    again: 'العب مرة أخرى', share: 'شارك', copied: 'تم نسخ الرسالة', app: 'المزيد من Quran Family', ayah: (n) => `الآية ${n}`,
    foot: 'بلا حسابات ولا ملفات تعريف ارتباط، ولا يُحفظ شيء على جهازك. نعدّ فقط أحداثًا مجهولة الهوية، دون إجاباتك أو نتيجتك.', priv: 'الخصوصية', terms: 'الشروط', support: 'الدعم',
  },
  en: {
    lang: 'العربية', title: 'Guess the Surah', intro: 'A verse appears word by word. Pick the surah you think it is from nine choices. There is no timer, so take your time.',
    rules: 'Five verses from Juz Amma. Three guesses per verse; the fewer words you reveal, the more points you earn.',
    start: 'Start', round: (n) => `Verse ${n} of ${ROUNDS}`, tries: (n) => `Guesses left: ${n}`, reveal: 'Show next word', which: 'Which surah?',
    ok: 'Well done!', no: 'Not this one, try again.', was: 'It was', pts: (n) => `${n} points`, next: 'Next verse', see: 'See result',
    outOf: (n) => `${n} out of 500`, low: 'A good start. Trying again helps it stick.', mid: 'Well done, you know Juz Amma well.', high: 'Mashallah, wonderful knowledge of Juz Amma!',
    again: 'Play again', share: 'Share', copied: 'Message copied', app: 'More from Quran Family', ayah: (n) => `Verse ${n}`,
    foot: 'No accounts, no cookies, nothing saved on your device. We only count anonymous events, never your answers or score.', priv: 'Privacy', terms: 'Terms', support: 'Support',
  },
};
// Exact wording from docs/license-review.md; shown in both languages.
const CREDIT_HTML = 'Quran text © Tanzil Project, <a href="https://tanzil.net" rel="noopener">tanzil.net</a> (CC BY 3.0), unmodified.';

const q = new URLSearchParams(location.search);
let lang = q.get('lang') === 'en' ? 'en' : 'ar';
const $ = (id) => document.getElementById(id);
const app = $('app');
let data, byId, rounds, st, extras = [];
const EXTRA = { position: ['أين الآية؟', 'Where is the verse?'], myverse: ['خمّن آيتي', 'Guess my verse'], sequence: ['ما التالية؟ ورتّب الآيات', 'What comes next?'] };

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function chrome() {
  const t = T[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = `${t.title} — Quran Family`;
  $('langBtn').textContent = t.lang; $('langBtn').lang = lang === 'ar' ? 'en' : 'ar';
  $('credits').innerHTML = CREDIT_HTML;
  $('fPrivacy').textContent = t.priv; $('fTerms').textContent = t.terms; $('fSupport').textContent = t.support;
  $('fNote').textContent = t.foot;
}
function setLang() {
  lang = lang === 'ar' ? 'en' : 'ar';
  const u = new URL(location.href); lang === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang');
  history.replaceState(null, '', u); chrome(); render();
}
$('langBtn').addEventListener('click', setLang);

function begin() { rounds = newGame(data); st = { i: 0, total: 0, scores: [] }; newRound(); }
function newRound() { st.r = rounds[st.i]; st.shown = 0; st.wrong = 0; st.bad = new Set(); st.done = null; st.msg = ''; render(); }

function sname(id) { const s = byId.get(id); return `<span class="sname" lang="ar" dir="rtl">${esc(s.ar)}</span>` + (lang === 'en' ? ` <span class="muted">(${esc(s.tr)})</span>` : ''); }

function render() {
  const t = T[lang];
  if (!data) return;
  if (!st) {
    app.innerHTML = `<h1>${t.title}</h1><div class="card"><p>${t.intro}</p><p class="muted">${t.rules}</p><div class="row"><button class="btn" id="go" data-track="game_start" data-game="guess_surah">${t.start}</button></div></div>` + (extras.length ? `<div class="row">${extras.map((g) => `<a class="btn" href="${g}/${lang === 'en' ? '?lang=en' : ''}">${EXTRA[g][lang === 'en' ? 1 : 0]}</a>`).join('')}</div>` : '');
    $('go').onclick = begin; return;
  }
  if (st.i >= ROUNDS) return renderEnd();
  const r = st.r, total = r.units.length, left = MAX_GUESSES - st.wrong;
  let h = `<div class="progress"><span>${t.round(st.i + 1)}</span><span>${st.done ? '' : t.tries(left)}</span></div><div class="card">`;
  h += `<p class="verse" lang="ar" dir="rtl">${esc(st.done ? r.verse.t : prefix(r.units, st.shown))}</p>`;
  if (!st.done) {
    h += `<div class="row"><button class="btn alt" id="rev" ${st.shown >= total - 1 ? 'disabled' : ''}>${t.reveal}</button></div>`;
    h += `<p class="msg">${st.msg || t.which}</p><div class="choices">`;
    for (const id of r.choices) {
      const s = byId.get(id);
      h += `<button class="choice" data-id="${id}" ${st.bad.has(id) ? 'disabled' : ''}><span class="a" lang="ar" dir="rtl">${esc(s.ar)}</span>${lang === 'en' ? `<span class="t">${esc(s.tr)}</span>` : ''}</button>`;
    }
    h += '</div>';
  } else {
    const v = r.verse, pts = st.done.points;
    h += `<div class="answer center"><p class="msg">${st.done.ok ? t.ok : ''} ${t.pts(pts)}</p><h2>${t.was} ${sname(v.s)} · ${t.ayah(v.n)}</h2></div>`;
    h += `<div class="row"><button class="btn" id="nx">${st.i === ROUNDS - 1 ? t.see : t.next}</button></div>`;
  }
  app.innerHTML = h + '</div>';
  if (!st.done) {
    $('rev').onclick = () => { st.shown++; st.msg = ''; render(); $('rev').disabled || $('rev').focus(); };
    app.querySelectorAll('.choice').forEach((b) => (b.onclick = () => guess(+b.dataset.id)));
  } else $('nx').onclick = () => { st.i++; st.i < ROUNDS ? newRound() : render(); };
}

function guess(id) {
  const r = st.r, ok = id === r.verse.s;
  if (ok || st.wrong + 1 >= MAX_GUESSES) {
    if (!ok) st.wrong++;
    const points = roundScore({ revealed: st.shown + 1, total: r.units.length, wrong: ok ? st.wrong : MAX_GUESSES, correct: ok });
    st.total += points; st.done = { ok, points };
  } else { st.wrong++; st.bad.add(id); st.msg = T[lang].no; }
  render();
  (st.done ? $('nx') : app.querySelector('.choice:not(:disabled)'))?.focus();
}

function renderEnd() {
  const t = T[lang], n = st.total, line = n >= 350 ? t.high : n >= 150 ? t.mid : t.low;
  app.innerHTML = `<h1>${t.title}</h1><div class="card center"><p class="big">${t.outOf(n)}</p><p>${line}</p>
    <div class="row"><button class="btn" id="sh" data-track="share_click" data-game="guess_surah">${t.share}</button><button class="btn alt" id="pa">${t.again}</button></div>
    <p class="msg" id="sm"></p><div class="row"><a class="btn" href="../" id="dl">${t.app}</a></div></div>`;
  document.dispatchEvent(new CustomEvent('qf:game_complete', { detail: { game: 'guess_surah' } }));
  $('pa').onclick = begin;
  $('sh').onclick = async () => {
    const text = shareText(n, lang, URL_SHARE);
    if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
  };
}

async function init() {
  chrome();
  data = await (await fetch('data.json')).json();
  byId = new Map(data.surahs.map((s) => [s.id, s]));
  try { const c = await (await fetch('games-config.json', { cache: 'no-cache' })).json(); extras = Object.keys(EXTRA).filter((g) => c[g] === true); } catch (e) {}
  render();
}
init();
