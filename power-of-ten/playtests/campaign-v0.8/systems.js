// Restored original Awakening mechanisms 3–7.
const mechanisms=[
 {title:'Find the hidden forty',desc:'In 246, select the digit whose value is forty. Name its place and enter its value.',kind:'scan',digits:['2','4','6'],expected:['4','Tens','40'],hint:'The middle digit counts groups of ten.',example:'In 583, 8 is in the tens place and is worth 80.',worked:'4 tens = 40.'},
 {title:'Separate the power supply',desc:'Write 246 in expanded form. Use + between each digit’s value.',kind:'expanded',expected:['200','40','6'],hint:'Find the value of the hundreds, tens and ones separately.',example:'583 = 500 + 80 + 3.',worked:'246 = 200 + 40 + 6.'},
 {title:'The hall of empty places',desc:'Build four thousand five and eight hundredths. Fill every column, including zeros.',kind:'tiles',expected:['4','0','0','5','0','8'],hint:'Hundreds, tens and tenths are empty. Zero holds each empty place.',example:'Two thousand three and six hundredths is 2,003.06.',worked:'4,005.08: zero holds the hundreds, tens and tenths.'},
 {title:'Light the decimal bridge',desc:'Write 42.06 in expanded form. Leave out places that contribute zero.',kind:'expanded',expected:['40','2','0.06'],hint:'The 6 is in the hundredths place, not the tenths.',example:'31.08 = 30 + 1 + 0.08.',worked:'42.06 = 40 + 2 + 0.06.'},
 {title:'Open the archive’s final seal',desc:'Write three hundred seven and five hundredths in standard form. Then identify the value of its 5.',kind:'final',expected:['307.05','0.05'],hint:'There are zero tens and zero tenths. The 5 is in the hundredths place.',example:'602.09 has a 9 worth 0.09.',worked:'307.05; the 5 is worth 0.05.'}
];
let mechanismIndex=0,mechanismDone=false,mechanismMiss=0,mechanismValues=[],mechanismTile=null;
function systemReset(){mechanismDone=false;mechanismMiss=0;mechanismValues=[];mechanismTile=null}
function systemNumber(v){return typeof v==='string'?normalize(v):''}
function systemCorrect(q,a){
 if(q.kind==='scan')return a[0]===q.expected[0]&&a[1]===q.expected[1]&&systemNumber(a[2])===q.expected[2];
 if(q.kind==='tiles')return q.expected.every((v,i)=>v===a[i]);
 if(q.kind==='final')return q.expected.every((v,i)=>v===systemNumber(a[i]));
 const terms=String(a[0]||'').split('+').map(systemNumber).sort();return JSON.stringify(terms)===JSON.stringify([...q.expected].sort());
}
function systemInput(i,label,mode='decimal'){return '<label for="sys-'+i+'">'+label+'</label><input class="input" id="sys-'+i+'" inputmode="'+mode+'" autocomplete="off">'}
function renderSystem(){
 const q=mechanisms[mechanismIndex],v=mechanismValues;
 let body='';
 if(q.kind==='scan')body='<div class="digits">'+q.digits.map(d=>'<button data-scan="'+d+'" aria-pressed="'+(v[0]===d)+'" class="'+(v[0]===d?'selected':'')+'">'+d+'</button>').join('')+'</div><label for="sys-place">Place</label><select id="sys-place" class="input"><option value="">Choose a place</option>'+['Hundreds','Tens','Ones'].map(x=>'<option>'+x+'</option>').join('')+'</select>'+systemInput(2,'Value');
 if(q.kind==='expanded')body=systemInput(0,'Expanded form','text');
 if(q.kind==='final')body=systemInput(0,'Standard form')+systemInput(1,'Value of the 5');
 if(q.kind==='tiles')body='<div class="slots system-slots">'+['Thousands','Hundreds','Tens','Ones','Tenths','Hundredths'].map((x,i)=>(i===4?'<span aria-label="decimal point">.</span>':'')+'<div class="slot"><small>'+x+'</small><button data-system-slot="'+i+'" class="'+(v[i]!==undefined?'filled':'')+'" aria-label="'+x+': '+(v[i]??'empty')+'">'+(v[i]??'–')+'</button></div>').join('')+'</div><div class="digits">'+Array.from({length:10},(_,i)=>'<button data-system-tile="'+i+'" aria-pressed="'+(mechanismTile===String(i))+'" class="'+(mechanismTile===String(i)?'selected':'')+'">'+i+'</button>').join('')+'</div>';
 common(q.title,q.desc,body,mechanismDone?button('next',mechanismIndex===4?'View restoration results →':'Next mechanism →'):button('check','Restore mechanism'),'SEAL '+(mechanismIndex+3)+' / 7');
 for(let i=0;i<3;i++){const e=$('sys-'+i);if(e){e.value=v[i]??'';e.disabled=mechanismDone;e.oninput=()=>v[i]=e.value;e.onkeydown=ev=>{if(ev.key==='Enter'&&!mechanismDone)checkSystem()}}}
 const place=$('sys-place');if(place){place.value=v[1]??'';place.disabled=mechanismDone;place.onchange=()=>v[1]=place.value}
 document.querySelectorAll('[data-scan]').forEach(b=>{b.disabled=mechanismDone;b.onclick=()=>{v[0]=b.dataset.scan;render();focus('sys-place')}});
 document.querySelectorAll('[data-system-tile]').forEach(b=>{b.disabled=mechanismDone;b.onclick=()=>{mechanismTile=b.dataset.systemTile;render();document.querySelector('[data-system-tile="'+mechanismTile+'"]')?.focus()}});
 document.querySelectorAll('[data-system-slot]').forEach(b=>{b.disabled=mechanismDone;b.onclick=()=>{let i=Number(b.dataset.systemSlot);if(mechanismTile===null)delete v[i];else v[i]=mechanismTile;mechanismTile=null;render();document.querySelector('[data-system-slot="'+i+'"]')?.focus()}});
 if(mechanismDone)$('next').onclick=()=>{if(mechanismIndex===4)change('done');else{mechanismIndex++;systemReset();change('systems')}};
 else $('check').onclick=checkSystem;
 if(!feedback)msg(q.hint,'point');
}
function checkSystem(){
 if(page!=='systems'||mechanismDone)return;
 const q=mechanisms[mechanismIndex];
 if(systemCorrect(q,mechanismValues)){mechanismDone=true;reward();feedback='✦ Mechanism restored! '+q.worked+' +20 shards.';tone='good';render();msg('Another system is alive!','celebrate');focus('next');return}
 mechanismMiss++;const help=mechanismMiss===1?q.hint:mechanismMiss===2?q.example:q.worked+' Try restoring the mechanism with this explanation.';
 response(help,'warn');msg(help,'think');
}
