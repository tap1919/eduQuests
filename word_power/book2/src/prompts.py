import sys,re; sys.path.insert(0,'/tmp/b2')
from data import W; from extra import X; from scenes import S
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment
def caps(s,w):
    stem=w[:max(4,len(w)-2)]
    return re.sub(r'\b('+stem+r'[a-z]*)', lambda m:m.group(1).upper(), s, flags=re.I)
def prompt(r):
    w,pos,d,m,ex,syn,opp=r; say,p1,p2=X[w]; link,scene=S[w]
    return (f'Create a vertical vocabulary card, 2:3 portrait (720 x 1080), matching the Word Power Book 1 cards: bright hand-drawn cartoon style, bold black outlines, colorful, white background, kid-friendly for grade 6.\n'
     f'TOP: a light blue box. Inside it, the word "{w.upper()}" in large bold black capital letters; under it in italics "({say}) {pos}"; under that the definition "{d}".\n'
     f'BELOW THE BOX, centered: "Link: {link}" (the link in bold).\n'
     f'PICTURE (middle of the card): {scene}\n'
     f'UNDER THE PICTURE, centered, in italics with quotation marks: "{caps(ex,w)}" (word in bold).\n'
     f'BOTTOM: a thin grey divider line, then two lines, each starting with an empty checkbox:\n'
     f'[ ] {caps(p1,w)}\n[ ] {caps(p2,w)}\n'
     f'Spell every word exactly as written above. Do not add any other text.')
out=['# Word Power Book 2: card picture prompts','','One prompt per card, in the order of the word list. Paste one prompt at a time into the image tool you used for Book 1, then save the picture as the word in lowercase (for example adequate.webp) so it matches the Book 1 file names.','']
for i,r in enumerate(W,1):
    out += [f'## {i}. {r[0]}','',prompt(r),'']
open('/mnt/project-files/word-power/book2/book2-card-prompts.md','w').write('\n'.join(out))
# xlsx
from build import *  # rebuilds base workbook file
ws=wb['Book 2 words']
for j,h in enumerate(['Say it','Practice sentence 1','Practice sentence 2','Card link','Card picture scene'],9):
    c=ws.cell(1,j,h); c.font=Font(name='Calibri',bold=True,color='FFFFFF'); c.fill=PatternFill('solid',fgColor='5B2C83')
for i,r in enumerate(W,2):
    w=r[0]; vals=[*X[w],*S[w]]
    for j,v in enumerate(vals,9):
        c=ws.cell(i,j,v); c.font=Font(name='Calibri',size=11); c.alignment=Alignment(wrap_text=True,vertical='top')
for k,v in {'I':18,'J':45,'K':45,'L':22,'M':70}.items(): ws.column_dimensions[k].width=v
ws.auto_filter.ref=f'A1:M{len(W)+1}'
p=wb.create_sheet('Card prompts',1); p.append(['#','Word','Full card prompt (paste into the image tool)'])
for c in p[1]: c.font=Font(name='Calibri',bold=True,color='FFFFFF'); c.fill=PatternFill('solid',fgColor='5B2C83')
for i,r in enumerate(W,1):
    p.append([i,r[0],prompt(r)])
for row in p.iter_rows(min_row=2):
    for c in row: c.font=Font(name='Calibri',size=11); c.alignment=Alignment(wrap_text=True,vertical='top')
p.column_dimensions['A'].width=5; p.column_dimensions['B'].width=16; p.column_dimensions['C'].width=120; p.freeze_panes='A2'
n=wb['Notes and checks']
n.append(('Columns I-M (added)','Say it = sound-it-out spelling (stressed part in capitals, like Book 1 cards). Practice sentences = the two checkbox lines on each card. Card link and scene feed the picture prompts.'))
n.append(('Card pictures','Director chose 2026-12-16: Lou makes the pictures with the Book 1 image tool; HYDRA writes one prompt per card (Card prompts tab and book2-card-prompts.md).'))
for c in n[n.max_row-1]+n[n.max_row]: c.alignment=Alignment(wrap_text=True,vertical='top')
n.cell(n.max_row-1,1).font=Font(name='Calibri',bold=True); n.cell(n.max_row,1).font=Font(name='Calibri',bold=True)
wb.save('/mnt/project-files/word-power/book2/word-power-book2-words.xlsx')
