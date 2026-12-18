const fPools={},fDesc={explorer:'whole-number positions',adventurer:'whole numbers and hundredths',master:'zeros, repeated digits and thousandths'};
function makeFallBank(level){
 const a=[];
 for(let i=0;i<120;i++){
  const n=level==='explorer'?String(101+i*7):level==='adventurer'?(1201+i*23).toLocaleString('en-US')+'.'+String((i*17+12)%100).padStart(2,'0'):(4000+i*41).toLocaleString('en-US')+'.'+String((i*19+7)%1000).padStart(3,'0');
  const w=n.split('.')[0].replaceAll(',','').length,f=n.split('.')[1]?.length||0,valid=Array.from({length:w+f},(_,j)=>4-w+j),target=valid[i%valid.length];
  const others=valid.filter(x=>x!==target);const d=[others[i%others.length],others[(i+1)%others.length]];
  a.push([n,target,d]);
 }return a
}
function fHighlight(q){const n=q[0],dot=n.includes('.')?n.indexOf('.'):n.length,slots=[...n].map((ch,i)=>/\d/.test(ch)?i:-1).filter(i=>i>=0),whole=slots.filter(i=>i<dot).length;return slots[q[1]-(4-whole)]}
function fWarmups(level){return level==='explorer'?[['246',2,[1,3]],['730',1,[2,3]]]:level==='adventurer'?[['5,602.09',5,[2,4]],['3,010.42',2,[0,3]]]:[['8,808.080',6,[4,5]],['7,070.707',0,[2,5]]]}
