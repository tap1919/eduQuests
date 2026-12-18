const aDesc={explorer:'whole-number practice',adventurer:'whole numbers and decimals',master:'zeros and thousandths'};
const aPools={};let aRun=0;
function exactParts(n){const [w,f='']=n.split('.'),raw=w+f;return [...raw].map((d,i)=>d==='0'?null:qCanonical((Number(d)*10**(w.length-1-i)).toFixed(3))).filter(Boolean)}
function makeAwakeBank(level){
 const out=[];
 for(let i=0;i<120;i++){
 const w=level==='explorer'?110+i*5:level==='adventurer'?1100+i*17:4000+i*23;
 const f=level==='explorer'?'':level==='adventurer'?String(1+(i*13)%99).padStart(2,'0'):String(1+(i*29)%999).padStart(3,'0');
 const n=String(w)+(f?'.'+f:''),ds=String(w)+f,eligible=[...ds].map((d,j)=>({d,j})).filter(x=>x.d!=='0');const {d,j}=eligible[i%eligible.length],exp=String(w).length-1-j;
 const exponentNames={'3':'thousands','2':'hundreds','1':'tens','0':'ones','-1':'tenths','-2':'hundredths','-3':'thousandths'},a=qCanonical((Number(d)*10**exp).toFixed(3)),place=exponentNames[exp],label=j<String(w).length?'from the left in the whole-number part':'from the left after the decimal point',ordinal=j<String(w).length?j+1:j-String(w).length+1;
 out.push({id:level+'-'+i,n,digit:d,a,place,exp,index:j,ask:'In '+n+', what is the value of the digit '+d+' in position '+ordinal+' '+label+'?',hint1:'Find the '+place+' place.',hint2:'Multiply '+d+' by '+qCanonical((10**exp).toFixed(3))+'.',worked:d+' × '+qCanonical((10**exp).toFixed(3))+' = '+a+'.'})
 }return out
}
function nextTutorialCode(old){let n=100+Math.floor(Math.random()*900);if(String(n)===old.join(''))n=n===999?100:n+1;return [...String(n)].map(Number)}
function variedSystems(level,seed){
 let k=seed%120;const d1=1+k%9,d2=1+(k+2)%9,d3=1+(k+5)%9,scan=String(d1)+d2+d3,pos=level==='explorer'?k%3:level==='adventurer'?(k+1)%3:(k+2)%3,d=scan[pos],pl=['Hundreds','Tens','Ones'][pos],val=String(Number(d)*10**(2-pos));
 const expanded=String((level==='master'?1000:100)+17*k+123),decimal=(level==='master'?String(100+k)+'.'+String(1+k%9).padStart(3,'0'):level==='adventurer'?String(20+k)+'.'+String(1+k%9).padStart(2,'0'):String(20+k)+'.'+String(1+k%9));
 const tile=String(d1*1000+d2)+'.0'+d3,final=String(100+10*k+d1)+'.'+(level==='master'?'00':'0')+d2;
 const mk=(n,title)=>({title,desc:'Write '+n+' in expanded form. Leave out zero contributions. Use + between values.',kind:'expanded',expected:exactParts(n),hint:'Separate digits by their place value.',example:'246 = 200 + 40 + 6.',worked:n+' = '+exactParts(n).join(' + ')+'.'});
 return [{title:'Find the hidden value',desc:'In '+scan+', select the digit whose value is '+val+'. Name its place and enter its value.',kind:'scan',digits:[...scan],expected:[d,pl,val],hint:'Find the '+pl.toLowerCase()+' place.',example:'In 583, 8 is worth 80.',worked:d+' in '+pl.toLowerCase()+' = '+val+'.'},mk(expanded,'Separate the power supply'),{title:'The hall of empty places',desc:'Build '+qDecimalWords(tile)+'. Fill every column, including zeros.',kind:'tiles',expected:[...tile.replace('.','')],hint:'Fill each named place; zero holds any empty column.',example:'Two thousand three and six hundredths is 2,003.06.',worked:tile+': zeros hold empty places.'},mk(decimal,'Light the decimal bridge'),{title:'Open the archive’s final seal',desc:'Write '+qDecimalWords(final)+' in standard form. Then identify the value of its digit in the '+(level==='master'?'thousandths':'hundredths')+' place.',kind:'final',expected:[qCanonical(final),qCanonical((Number(d2)*(level==='master'?.001:.01)).toFixed(3))],hint:'Use zeros in any missing places.',example:'602.09 has a 9 worth 0.09.',worked:final+'; the fractional digit is worth '+qCanonical((Number(d2)*(level==='master'?.001:.01)).toFixed(3))+'.'}]
}
function setupAwakening(){aRun++;scaleDigit=1+Math.floor(Math.random()*9);code=nextTutorialCode(code);mechanisms=variedSystems(qTier,Math.floor(Math.random()*120));practiceIndex=0}
