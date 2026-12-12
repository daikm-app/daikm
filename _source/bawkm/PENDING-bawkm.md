# Bawkm (باوکم) — next version notes (build only when user says)
- B1 (8 Dec, user chose ALL):
  1. EARTHQUAKE & DISASTER PREPAREDNESS (Kurdistan is seismic; user is a structural engineer → make it authoritative): before/during/after earthquake (Drop-Cover-Hold), safe spots at home, securing furniture/gas, family plan & meeting point, 72-hour go-bag checklist, floods, house fire, landslide; checklist with ticks.
  2. WINTER DANGER: carbon monoxide & heater/gas (sobe) poisoning, ventilation, symptoms (headache, dizziness, sleepiness), what to do (fresh air, 122), never sleep with sobe on in closed room, gas cylinder leaks; seasonal reminder card in Nov–Feb.
  3. HALAL EARNING & WORKER RIGHTS: Kurdistan labour law basics (contract, wages, hours, leave, injury, end of service) — needs research of KRG/Iraq Labour Law No. 37/2015, with sources; Islamic work ethics: pay the worker before his sweat dries (Ibn Majah 2443), honest weights (al-Mutaffifin 1–3), truthful trade (hadith with sources). Dedicated to the user's father, who was a labourer.
  4. CARING FOR PARENTS & ELDERLY: fall prevention, medicine schedule, nutrition, hygiene, dementia signs, visiting; birr al-walidayn ayat/hadith.
  5. EVERYDAY SADAQAH JARIYAH: planting trees (Bukhari 2320), water for people/animals, blood donation info (where in Kurdistan), helping neighbours, removing harm from the road.
  6. PROTECTION FROM SCAMS: fake calls/SMS/prize scams, bank/card codes never shared, online fraud, WhatsApp hijack, protecting elderly relatives; honesty hadith.
  All linked to religion where fitting, with sources; same design as current app.
- B2 (8 Dec, user): LEARN FROM DAIKM'S MISTAKES and make Bawkm look like Daikm (same overall design language: header style, rounded cards, gold accents, bottom tabs, settings layout, themes) — but in FOUR languages: Kurdish Sorani, Kurdish Badini (Kurmanji, Arabic script), Arabic, English (first run = phone language; all content translated, not only UI; religious texts quoted from sources, never machine-translated).
  Lessons from Daikm to apply from day 1:
  • NO overlaps anywhere (C3); one-line titles; automated screenshot + overlap + contrast checks in 4 langs, RTL/LTR, small phones, big font.
  • No duplicate settings (C4); clean home, no clutter (C17); icons instead of numbers where clearer (C5).
  • All notifications user-controlled, off by default for new features (C18).
  • Proper Android build from start: own AAB with clean dex (no pairip/Play-derived shell), versionCode/Name correct, foregroundService started correctly (C10 crash), exact alarms only if needed.
  • Play-ready from start: privacy policy page, data-safety = no data collected, content rating, store listing in 4 languages with screenshots; plan iOS (same pipeline as Daikm: GitHub Actions + ASC API, review notes, demo video, permissions proof kept in _source/permissions).
  • Keep every licence/permission in writing before using content (first-aid content: cite Red Crescent/WHO public guides; labour law: official text).
  • Backup source + PENDING on GitHub every change; never lose notes.
  • Share link via smart /get page; anonymous general share text.
- B3 (13 Dec, user): start Bawkm 2.0. NOT for Google Play yet — APK for the user's own phone only (Play later). Home sample in Daikm style shown (bawkm-home-sample.png: teal/gold header, father's hand logo, 4 language chips, 122/104/115, 15 sections with 6 "نوێ", bottom tabs). Build in stages, show each stage.
- 13 Dec: Bawkm 2.0.0 (versionCode 2) STAGE 1 built → /home/claude/bawkm/rel/Bawkm-2.0.0.apk (same key as 1.0.1, v2 signature).
  Done: Daikm look (teal/gold header, father's-hand logo, round buttons), 4 languages UI (ku/bad/ar/en, RTL/LTR), 15 tiles (6 marked نوێ → "next stage" card), bottom tabs (home/search/saved/settings), saved ⭐ topics, settings (language, text size, light/dark), About page (dedication), checked 4 langs × 9 pages: no JS errors, no overflow.
  Next: STAGE 2 = content of the 6 new sections (sources); STAGE 3 = translate all content to bad/ar/en.
