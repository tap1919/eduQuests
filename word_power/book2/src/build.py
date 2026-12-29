import sys; sys.path.insert(0,'/tmp/b2'); from data import W
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
wb=openpyxl.Workbook(); ws=wb.active; ws.title='Book 2 words'
hdr=['#','Word','Part of speech','Definition','Memory link','Example','Synonyms','Opposites']
ws.append(hdr)
for c in ws[1]:
    c.font=Font(name='Calibri',bold=True,color='FFFFFF'); c.fill=PatternFill('solid',fgColor='5B2C83')
for i,r in enumerate(W,1): ws.append([i,*r])
for row in ws.iter_rows(min_row=2):
    for c in row: c.font=Font(name='Calibri',size=11); c.alignment=Alignment(wrap_text=True,vertical='top')
for k,v in {'A':5,'B':16,'C':12,'D':50,'E':22,'F':55,'G':30,'H':30}.items(): ws.column_dimensions[k].width=v
ws.freeze_panes='A2'; ws.auto_filter.ref=f'A1:H{len(W)+1}'
n=wb.create_sheet('Notes and checks')
rows=[
('Word Power Book 2: word list draft 1','') ,
('Status','PROPOSED. Awaiting director review. Not yet in any game or book.'),
('Date','2026-12-16'),
('Assumed level','Grade 6 (same as Book 1, Common Core L.6.4-6.6). Grade not confirmed by the director.'),
('Word type','Tier 2 general academic words (used across subjects, not subject-specific Tier 3).'),
('No repeats','None of the 60 words is a Book 1 headword, and none appears anywhere in Book 1, including its synonym and opposite lists (checked by script against word-power-book1-words.xlsx).'),
('Close relatives of Book 1','anticipate (near Book 1 predict), assume (near claim/inference), investigate (near analyze), distinct (shares a root with distinguish, a Book 1 synonym). Kept on purpose; they make good "which word fits" questions.'),
('Opposites','52 of 60 words have opposites for Opposites Battle and Wall Dash. No clean opposite: anticipate, assume, deceive, investigate, obstacle, perspective, summarize, trait (Book 1 also left these blank).'),
('One meaning per word','Words with two common meanings use the one taught here: decline = go down (not "politely say no"); flexible covers both bendy and able to change.'),
('Cross links','fragile and durable list each other as opposites; brief appears as a synonym of temporary. Both are intended.'),
('Order','Alphabetical, like the first part of Book 1.'),
('Verification pass 1','Script: 60 unique words; each example sentence uses the word; no word is both a synonym and an opposite of the same headword; part of speech confirmed in WordNet 3.0 (Princeton) for all 60.'),
('Verification pass 2','Every synonym and opposite compared with WordNet 3.0 synonym sets and antonyms. Pairs WordNet does not list (for example cautious/wary, enormous/huge) were reviewed by hand against standard thesaurus usage. Changed after review: valid lost "weak", contribute lost "take" (too loose).'),
('Not yet done','Review by a person (the director or a teacher). Memory-link pictures for Book 2 (Book 1 has one image per word). Grade-level readability check of sentences by a teacher.'),
('HYDRA','Design Mode. Lead: Head 09 Educational Design. Support: Head 11 QA. Files used: standards/EDUCATION.md, playtest_lab/CURRICULUM_QA.md, specialists/HEAD_09.md, factories/learning_factory/README.md (studio_v1.4.2).'),
]
for r in rows: n.append(r)
n['A1'].font=Font(name='Calibri',bold=True,size=14)
for r in n.iter_rows(min_row=2):
    r[0].font=Font(name='Calibri',bold=True); 
    for c in r: c.alignment=Alignment(wrap_text=True,vertical='top')
n.column_dimensions['A'].width=26; n.column_dimensions['B'].width=110
pass
