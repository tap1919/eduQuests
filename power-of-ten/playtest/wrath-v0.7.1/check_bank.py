import json,re
from pathlib import Path
from fractions import Fraction
from collections import Counter
b=json.loads(Path(__file__).with_name('bank.json').read_text())
assert len(b)==len({x['id'] for x in b})==len({x['prompt'] for x in b})==1000
assert Counter(x['skill'] for x in b)=={i:200 for i in range(5)}
units={n:i for i,n in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())};units.update(dict(zip('twenty thirty forty fifty sixty seventy eighty ninety'.split(),range(20,100,10))))
def integer_words(s):
 total=part=0
 for w in s.replace('-',' ').split():
  if w in units:part+=units[w]
  elif w=='hundred':part*=100
  elif w in ('billion','million','thousand'):
   total+=part*{'billion':10**9,'million':10**6,'thousand':1000}[w];part=0
  else:raise ValueError(w)
 return total+part
def parse_words(s):
 w,*f=s.split(' and ')
 a=Fraction(integer_words(w))
 if f:
  term,name=f[0].rsplit(' ',1);a+=Fraction(integer_words(term),{'tenth':10,'hundredth':100,'thousandth':1000}[name.rstrip('s')])
 return a
def f(s):return Fraction(str(s).replace(',',''))
for q in b:
 k=q['kind'];m=q['meta'];a=q['answer'];p=q['prompt']
 if q['options']:
  assert len(set(q['options']))==4 and a in q['options']
 if k in ('place','digit'):
  x,pos,digit=m;s=x.replace(',','');whole,_,frac=s.partition('.')
  actual=whole[-pos-1] if pos>=0 else frac[-pos-1];assert actual==digit and s.count(digit)==1
  if k=='digit':assert f(a)==int(digit)*Fraction(10)**pos
  else:assert a.lower()==(['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'][pos] if pos>=0 else ['tenths','hundredths','thousandths'][-pos-1])
 elif k=='standard':assert f(a)==parse_words(p.removeprefix('Write in standard form: ').removesuffix('.'))
 elif k=='expanded':
  terms=[f(t.strip()) for t in a.split('+')];assert sum(terms)==f(m[0]);assert all(t>0 for t in terms);assert sum(sum(f(t.strip()) for t in o.split('+'))==f(m[0]) for o in q['options'])==1
 elif k=='expandnum':assert sum(f(t) for t in m[1])==f(a)==f(m[0])
 elif k=='power':assert f(m[0])*Fraction(10)**m[1]==f(a)
 elif k=='zero':assert a=='Tenths' and m[0].split('.')[1][0]=='0'
 elif k=='round':
  x,pos=m;step=Fraction(10)**pos;v=f(x)/step;oracle=(v.numerator*2+v.denominator)//(2*v.denominator);assert f(a)==oracle*step
 else:raise ValueError(k)
print('PASS 1,000 independently validated answers and options; 200 unique per skill; '+str(dict(Counter(x['kind'] for x in b))))
