# Word Power I printable workbook (draft v1)

`Word-Power-I-Workbook.pdf`: 138 letter pages. Cover, how-to, word tracker, then for each word a coloring page (traced card picture and outline word) and a writing page (word, say-it, memory link, own-words definition, sentence, word friends and opposites, small drawing). A 2-page "My story" spread follows each set of 10. Answer key at the back.
`line-art/`: the 60 traced pictures (PNG).
`src/`: `trace.py` (PIL + numpy line tracer), `boxes.py` (hand-checked crop box and link-pill masks per card), `all3.py` (traces all 60), `build_workbook.py` + `pdf.js` (HTML to PDF with Playwright).

Status: not printed or tried by a person yet.
