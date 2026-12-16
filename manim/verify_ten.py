from decimal import Decimal
import json
from pathlib import Path
from PIL import Image
data=json.loads(Path("manim/ten_lesson.json").read_text())
for q in data["examples"]:
    whole,_,frac=q["number"].partition(".")
    expected=[Decimal(d)*10**(len(whole)-1-i) for i,d in enumerate(whole)]+[Decimal(d).scaleb(-1-i) for i,d in enumerate(frac)]
    assert q["digits"]==list(whole+frac)
    assert list(map(Decimal,q["values"]))==expected
    assert sum(expected)==Decimal(q["number"])
    names=["Ones","Tens","Hundreds"]
    assert q["places"]==[names[len(whole)-1-i] for i in range(len(whole))]+["Tenths","Hundredths"][:len(frac)]
for k in ("explain","point","celebrate"):
    a=Image.open(Path("manim/assets/ten")/(k+".webp"))
    assert a.mode=="RGBA" and a.size==(1448,362)
    for i in range(4):
        alpha=a.crop((362*i,0,362*(i+1),362)).getchannel("A")
        assert alpha.getextrema()==(0,255)
print("PASS: exact lesson values and 12 equal-cell transparent TEN frames.")
