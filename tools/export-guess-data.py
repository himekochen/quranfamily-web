#!/usr/bin/env python3
"""Build public/guess/data.json (Juz Amma, surahs 78-114) and data-all.json (all 114) from the
verbatim Tanzil files in tools/tanzil/ (quran-uthmani.txt, quran-data.js). Verse text is copied
byte-for-byte and never normalised. Names come from Tanzil's metadata. No translation is used."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent
src = root / "tanzil"
out = root.parent / "public/guess"
raw = (src / "quran-uthmani.txt").read_text(encoding="utf-8")
notice = "\n".join(l[1:].strip() for l in raw.splitlines() if l.startswith("#")).strip()
(out / "TANZIL-NOTICE.txt").write_text(
    "Quran text: Tanzil Project, https://tanzil.net (Creative Commons Attribution 3.0).\n"
    "Verse text in data.json and data-all.json is taken verbatim from the Tanzil Uthmani text; names from Tanzil metadata.\n"
    "Original copyright block, reproduced unchanged:\n\n" + "\n".join(l for l in raw.splitlines() if l.startswith("#")) + "\n", encoding="utf-8")
verses = {}
for l in raw.splitlines():
    p = l.split("|", 2)
    if len(p) == 3 and p[0].isdigit():
        verses[(int(p[0]), int(p[1]))] = p[2]
assert len(verses) == 6236
meta = (src / "quran-data.js").read_text(encoding="utf-8")
rows = re.findall(r"\[\d+,\s*(\d+),\s*\d+,\s*\d+,\s*'([^']*)',\s*\"([^\"]*)\",\s*'([^']*)',\s*'(\w+)'\]", meta.split("QuranData.Sura")[1].split("];")[0])
assert len(rows) == 114
NAME_FIX = {78: "\u0627\u0644\u0646\u0628\u0623"}  # display name only (النبأ, as on the app home screen); verse text is never touched
surahs = [{"id": i + 1, "ar": NAME_FIX.get(i + 1, ar), "en": en, "tr": tr, "c": int(n), "m": ty} for i, (n, ar, tr, en, ty) in enumerate(rows)]
NOTE = "Quran text: Tanzil Project (https://tanzil.net), CC BY 3.0, unmodified. See TANZIL-NOTICE.txt."
def dump(name, sur, ver):
    (out / name).write_text(json.dumps({"_source": NOTE, "surahs": sur, "verses": ver}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(name, len(sur), "surahs", len(ver), "verses")
dump("data.json", [s for s in surahs if s["id"] >= 78], [{"s": s, "n": n, "t": t} for (s, n), t in sorted(verses.items()) if s >= 78])
dump("data-all.json", surahs, [[s, n, t] for (s, n), t in sorted(verses.items())])
