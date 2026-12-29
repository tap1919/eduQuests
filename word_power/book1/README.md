# Word Power — Book 1 (offline backup)

Backup of the offline Word Power Book 1 build (60 vocabulary words) and its supporting files. Game updated 2026-12-29 to the DJ Sensei voice build.
Status: working copy, not yet played by a person, not yet tested in a real Schoology course.

## What is here

| Path | What it is | Source |
|---|---|---|
| `game/` | Playable offline build. Double-click `game/index.html`. Keep `wp/` next to it. No internet needed. | `word-power-play-voice.zip` (2026-12-20, DJ Sensei voice build) |
| `game/wp/` | 61 images (`.webp`, word cards 720x1080) and 12 DJ Sensei voice lines (`.mp3`) | same |
| `words/word-power-book1-words.xlsx` | Book 1 word list (60 words) | project files |
| `schoology/` | Pre- and post-exam question files (60 Q each) and answer keys, in Schoology import format | project files |
| `scorm/build_scorm.py` | Builds the SCORM 1.2 package from `game/` | project files (adapted, see below) |
| `scorm/scormtest.mjs` | Mock-LMS test used during development (paths point at a temp folder; edit before reuse) | project files |
| `art-source/battle-cast-v1/` | Opposites Battle character rig (`cast.js`), preview page, Character DNA, pose sheet. Approved by the director, not yet wired into the game. | project files |
| `art-source/lex-sensei-v1/` | DJ Sensei (Lex the word coach) vector source, preview, mood sheet. The same art is already inside `game/index.html`. | project files |

Say What?!, Word Power II, Word Climb and Word Climb II now live in their own folders under `word_power/` (see `word_power/README.md`). The printable workbook is in `workbook/`. Not included on purpose: the older `word-power-series-working.zip` (superseded by the play build),
the built SCORM zip (rebuild it with the script), and the 3.4 MB battle-cast GIF (preview only).

## Build the SCORM 1.2 package

```
python3 word_power/book1/scorm/build_scorm.py word-power-scorm12.zip
```

The script packs `game/index.html` as `words.html` plus `wp/` and writes `imsmanifest.xml`.
Rebuilt output matched the existing `word-power-scorm12.zip` file for file (checked 2026-12-16). Rebuilt from the voice build on 2026-12-29: every game file matched the voice SCORM zip; only the file order in the manifest differs.

## Rights

- Fonts embedded in `index.html` are Google Fonts families: Lexend, Sedgwick Ave Display and Bungee (SIL Open Font License) and Permanent Marker (Apache 2.0). Both licences allow embedding; licence texts are not bundled yet.
- Word-card images in `game/wp/`: origin and rights NOT YET VERIFIED. They appear to come from the online EduQuest version. Confirm before any public release.
- Battle cast and DJ Sensei were drawn as code (SVG) for this project.
