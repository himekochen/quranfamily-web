import sys
def page(lang, dirn, brand, title, sub, url, align):
    side = 'left' if dirn=='rtl' else 'right'   # ornament side opposite the text
    return f'''<!doctype html><html lang="{lang}" dir="{dirn}"><meta charset="utf-8"><style>
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;overflow:hidden;background:#0d3b31;position:relative;
 font-family:'Geeza Pro','SF Arabic','Helvetica Neue',Arial,sans-serif;color:#f6efdc}}
svg.bg{{position:absolute;inset:0}}
.txt{{position:absolute;inset:0;padding:96px 120px;display:flex;flex-direction:column;justify-content:space-between;text-align:{align}}}
.brand{{font-size:34px;letter-spacing:.06em;color:#c9a95a;font-family:Georgia,'Times New Roman',serif}}
h1{{font-size:{ '84px' if lang=='ar' else '70px'};line-height:1.22;font-weight:700;max-width:{ '760px' if lang=='ar' else '780px'};{ 'font-family:Georgia,serif;' if lang=='en' else ''}}}
.sub{{font-size:36px;color:#c9a95a;margin-top:26px}}
.url{{font-size:28px;letter-spacing:.04em;opacity:.75;font-family:'Helvetica Neue',Arial,sans-serif}}
</style>
<svg class="bg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
 <radialGradient id="g" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#12493c"/><stop offset="1" stop-color="#082a23"/></radialGradient>
 <!-- rub el hizb tile: two overlapping squares, thin gold lines -->
 <pattern id="p" width="64" height="64" patternUnits="userSpaceOnUse">
  <g fill="none" stroke="#c9a95a" stroke-width="1" opacity=".9">
   <rect x="14" y="14" width="36" height="36"/>
   <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)"/>
   <circle cx="32" cy="32" r="5"/>
   <path d="M0 0L64 64M64 0L0 64" stroke-opacity=".35"/>
  </g></pattern>
 <linearGradient id="fade" x1="{ '0' if side=='left' else '1'}" x2="{ '1' if side=='left' else '0'}"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".25"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <mask id="m"><rect width="1200" height="630" fill="url(#fade)"/></mask>
</defs>
<rect width="1200" height="630" fill="url(#g)"/>
<rect width="1200" height="630" fill="url(#p)" opacity=".28" mask="url(#m)"/>
<!-- thin-line crescent on the ornament side, opening toward the text -->
<g transform="translate({ '235' if side=='left' else '965'} 315) scale({ '1' if side=='left' else '-1'},1) scale(.82)" fill="none" stroke="#c9a95a" stroke-linejoin="round">
 <path d="M 87.3 -122 A 150 150 0 1 0 87.3 122 A 125 125 0 1 1 87.3 -122 Z" stroke-width="1.8" opacity=".65"/>
 <path d="M 100 -131 A 162 162 0 1 0 100 131" stroke-width="1" opacity=".4"/>
</g>
<!-- frame: outer thick, inner thin, corner notches -->
<rect x="28" y="28" width="1144" height="574" fill="none" stroke="#c9a95a" stroke-width="2.5"/>
<rect x="44" y="44" width="1112" height="542" fill="none" stroke="#c9a95a" stroke-width="1" opacity=".7"/>
<g fill="#0d3b31" stroke="#c9a95a" stroke-width="1.5">
 <rect x="20" y="20" width="24" height="24" transform="rotate(45 32 32)"/>
 <rect x="1156" y="20" width="24" height="24" transform="rotate(45 1168 32)"/>
 <rect x="20" y="586" width="24" height="24" transform="rotate(45 32 598)"/>
 <rect x="1156" y="586" width="24" height="24" transform="rotate(45 1168 598)"/>
</g></svg>
<div class="txt"><div class="brand">{brand}</div><div><h1>{title}</h1><div class="sub">{sub}</div></div><div class="url">{url}</div></div></html>'''
open('en.html','w').write(page('en','ltr','Quran Family','Read the Quran together as a family','Khatmah calculator · printable 30-day plans','quranfamily.app','left'))
open('ar.html','w').write(page('ar','rtl','Quran Family','اقرؤوا القرآن معًا<br>كأسرة واحدة','حاسبة الختمة · خطط 30 يومًا للطباعة','quranfamily.app','right'))
