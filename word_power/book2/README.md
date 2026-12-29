# Word Power II (Book 2)

`game/`: double-click `game/index.html` (keep `wp2/` beside it). Save key `bookOfWords2.v1.`. Same engine as Book 1, with Book 2 content.
`word-power-book2-words.xlsx`: the 60 words (Grade 6, none repeated from Book 1).
`docs/`: card prompts used to paint the cards, the story "The Lost Builder" for read-through, the story cover prompt (the cover in the game is a placeholder), and an overview image.
`src/`: Python scripts that hold the Book 2 data and story and build the game. `src/build/make.py` builds it (it expects the Book 1 `index.html` and the data in temp folders, see the top of the file). `src/build/build_scorm2.py` builds the SCORM 1.2 zip. `src/test/` holds the headless tests.

The game here is the DJ Sensei voice build of 2026-12-20. `make.py` builds the version without voice; `../sensei-voice/src/` adds the voice.

Status: built 2026-12-17, voice added 2026-12-20. Not played by a person. Waiting on the real story cover art.
