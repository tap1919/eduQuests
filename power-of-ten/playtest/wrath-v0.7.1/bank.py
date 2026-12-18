import json,random
from decimal import Decimal,ROUND_HALF_UP
from pathlib import Path
r=random.Random(4172026);B=[];seen=set()
names=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions','ten millions','hundred millions','billions']
frac=['tenths','hundredths','thousandths']
small='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
tens='zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
 if n<20:return small[n]
 if n<100:return tens[n//10]+('-'+small[n%10] if n%10 else '')
 for v,name in [(10**9,'billion'),(10**6,'million'),(1000,'thousand'),(100,'hundred')]:
  if n>=v:return words(n//v)+' '+name+(' '+words(n%v) if n%v else '')
def num(n):return format(Decimal(n),'f')
def formatn(n):return format(Decimal(n),',f')
def add(skill,kind,prompt,answer,options,h1,h2,why,meta):
 if prompt in seen:return False
 seen.add(prompt);B.append(dict(id=f'{skill}-{len([q for q in B if q["skill"]==skill])+1:03d}',skill=skill,kind=kind,prompt=prompt,answer=str(answer),options=options,h1=h1,h2=h2,why=why,meta=meta));return True
def expr(x):
 s=format(Decimal(x),'f');w,_,f=s.partition('.');return [Decimal(int(c))*Decimal(10)**(len(w)-1-i) for i,c in enumerate(w) if c!='0']+[Decimal(int(c))*Decimal(10)**(-i-1) for i,c in enumerate(f) if c!='0']
def eformat(terms):return ' + '.join(formatn(n) for n in terms)
for skill in range(5):
 for variant in range(4):
  count=0
  while count<50:
   if skill==0:
    n=r.randint(1012,987654);p=r.randint(0,len(str(n))-1)
    if variant>=2:
     n=r.randint(12,999);f=''.join(r.choice('123456789') for _ in range(3));x=f'{n}.{f}';p=-r.randint(1,3);digit=f[-p-1];place=frac[-p-1]
    else:
     x=str(n);digit=x[-p-1];place=names[p]
    if digit=='0' or list(x).count(digit)>1:continue
    if variant%2==0:
     options=[place]+r.sample([a for a in names[:6]+frac if a!=place],3)
     ok=add(skill,'place',f'What place is the {digit} in {formatn(x)}?',place.capitalize(),[o.capitalize() for o in options],'Locate the digit relative to the decimal point.','Count places to the left for whole numbers or right for decimal places.',f'The {digit} is in the {place} place.',[x,p,digit])
    else:
     a=Decimal(int(digit))*Decimal(10)**p
     ok=add(skill,'digit',f'What is the value of the {digit} in {formatn(x)}?',num(a),None,'The digit and its value are different. Which column is it in?',f'Multiply the digit by the value of the {place} place.',f'{digit} in the {place} place is worth {num(a)}.',[x,p,digit])
   elif skill==1:
    n=r.randint(102,9999) if variant<2 else r.randint(100001,9999999999)
    # larger numbers in original final assessment, include zeros; alternate decimal words.
    if variant%2:
     scale=2 if variant==1 else 3;f=r.randint(1,10**scale-1);x=Decimal(n)+Decimal(f)/Decimal(10**scale);unit=frac[scale-1];unit=unit[:-1] if f==1 else unit;phrase=words(n)+' and '+words(f)+' '+unit
    else:x=Decimal(n);phrase=words(n)
    ok=add(skill,'standard',f'Write in standard form: {phrase}.',num(x),None,'Write the whole-number part first.','If you see “and,” place the fractional part to the right of the decimal point, adding zeros where needed.',f'The digits in standard form are {formatn(x)}.',[num(x)])
   elif skill==2:
    n=r.randint(1030,99999);x=Decimal(n)
    if variant>=2:x+=Decimal(r.randint(1,999))/1000
    terms=expr(x);a=eformat(terms)
    if variant%2==0:
     options=[a,eformat([terms[0]/10]+terms[1:]),eformat([terms[0]*10]+terms[1:]),eformat(terms[:-1]+[terms[-1]*10])]
     if len(set(options))<4:continue
     ok=add(skill,'expanded',f'Which is the expanded form of {formatn(x)}?',a,options,'Each nonzero digit contributes its own place value.','Start at the leftmost nonzero digit. Check each term’s size.',f'{formatn(x)} = {a}.',[num(x)])
    else:ok=add(skill,'expandnum',f'Write {a} in standard form.',num(x),None,'Add the whole-number and decimal terms separately.','Keep all decimal places aligned and preserve zero placeholders.',f'The sum is {formatn(x)}.',[num(x),[num(t) for t in terms]])
   elif skill==3:
    n=r.randint(11,9999);x=Decimal(n)/(1000 if variant>=2 else 1)
    power=[1,2,-1,-2][variant];a=x*Decimal(10)**power
    if variant==3 and count%2==0:
     whole=r.randint(100,999); f=r.choice('123456789'); x=f'{whole}.0{f}'; place='Tenths'; prompt=f'In {x}, what place does the zero directly after the decimal point hold?'
     ok=add(skill,'zero',prompt,place,['Ones','Tenths','Hundredths','Thousandths'],'Find the decimal point.','Count the first column immediately to its right.',f'The zero holds the tenths place in {x}.',[x,-1]);count+=ok;continue
    if power>0:prompt=f'What is {10**power} times {formatn(x)}?'
    else:prompt=f'What is {formatn(x)} divided by {10**(-power)}?'
    ok=add(skill,'power',prompt,num(a),None,'Digits change places while the decimal point stays fixed.',f'Move digits {abs(power)} place'+('s' if abs(power)>1 else '')+(' left.' if power>0 else ' right.'),f'The value becomes {formatn(a)}.',[num(x),power])
   else:
    p=r.choice([1,2,3] if variant<2 else [0,-1,-2]);place={1:'ten',2:'hundred',3:'thousand',0:'whole number',-1:'tenth',-2:'hundredth'}[p];x=Decimal(r.randint(110,99999)) if p>0 else Decimal(r.randint(1001,999999))/1000;step=Decimal(10)**p;a=(x/step).quantize(Decimal(1),rounding=ROUND_HALF_UP)*step
    if a==x:continue
    opts=[a,a+step,a-step,a+2*step]
    if min(opts)<0:continue
    ok=add(skill,'round',f'Round {formatn(x)} to the nearest {place}.',num(a),[num(v) for v in opts],'Find the requested place, then inspect the next digit.','If that digit is 5 or more round up; otherwise round down.',f'The nearest {place} is {formatn(a)}.',[num(x),p])
   count+=ok
assert len(B)==1000 and len(seen)==1000
Path(__file__).with_name('bank.json').write_text(json.dumps(B,ensure_ascii=False,separators=(',',':')))
print('Generated 1000 unique prompts', [sum(q['skill']==i for q in B) for i in range(5)])
