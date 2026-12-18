const sPools={};
const sDesc={explorer:'whole numbers',adventurer:'decimals through hundredths',master:'larger numbers and thousandths'};
function makeScribeBank(level){
 let a=[];for(let i=0;i<120;i++){
 const w=level==='explorer'?101+i*31:level==='adventurer'?1002+i*43:10005+i*137;
 const decimals=level==='explorer'?'':level==='adventurer'?String(1+(i*17)%99).padStart(2,'0'):String(1+(i*73)%999).padStart(3,'0');
 const n=String(w)+(decimals?'.'+decimals:'');const number=qDecimalWords(n);
 a.push({id:level+'-'+i,number,answer:n,h1:decimals?'Separate the whole-number words from the fractional words at “and.”':'Listen for thousands, hundreds, tens and ones.',h2:decimals?'Keep '+decimals.length+' places after the decimal point, including any zeros.':'Write each named digit in its place. Use zero for empty columns.',worked:'“'+number+'” is '+n+'.',kind:'number'});
 }return a
}
function scribeChoice(){show('tierPanel',true);$('tierPanel').innerHTML=qSelect('scribe-tier',sDesc);$('scribe-tier').onchange=()=>{qTier=$('scribe-tier').value}}
function scribeStart(){qTier=$('scribe-tier').value;start('check')}
