# Say What?! v2 build (2026-12-17)
Rebuild: unzip word-power/word-power-series-working.zip to /tmp/swz (source idioms.html + sw/) and
word-power/word-power-play.zip to /tmp/wp1 (Book 1, donor of the ported code), then `python3 port.py`
(writes /tmp/swbuild/idioms.html). `build_scorm_sw.py <folder with idioms.html + sw/> <out.zip>` makes the SCORM 1.2 package.
Tests (Playwright, headless): t1.js (bar, games, Rebus, practice), t2.js (offline Lex, story, coach, viewports), t3.js (case check retry), scormtest.mjs (mock LMS).
