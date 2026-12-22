'use strict';
const Studio=(()=>{
function format(n,k){let s=String(n).padStart(k+1,'0');return k?(s.slice(0,-k)+'.'+s.slice(-k)).replace(/0+$/,'').replace(/\.$/,''):s}
function equal(input,answer){let s=input.trim();if(!/^(?:\d+\.?\d*|\.\d+)$/.test(s))return false;let [w,f='']=s.split('.');f=f.replace(/0+$/,'');return (w.replace(/^0+/,'')||'0')+(f?'.'+f:'')===answer}
function bank(level,used=[],random=Math.random){
 const pool=[];for(let n=level===1?1:101;n<1000;n++)for(let k=1;k<=level;k++){
 if(level===1&&n%10)continue;
 const key=n+'/'+k;pool.push({key,n,k,answer:format(n,k)})}
 let fresh=pool.filter(x=>!used.includes(x.key));if(!fresh.length){used.length=0;fresh=pool}
 return fresh[Math.floor(random()*fresh.length)]
}
function battle(level,used){let s={hp:3,hull:2,miss:0,status:'playing',item:bank(level,used)};
 function next(){used.push(s.item.key);s.miss=0;if(s.status==='playing')s.item=bank(level,used)}
 function submit(input){if(s.status!=='playing')return 'closed';if(!input.trim())return 'blank';
 if(equal(input,s.item.answer)){if(--s.hp===0)s.status='won';next();return 'hit'}
 if(++s.miss<3)return 'hint';
 if(--s.hull===0)s.status='lost';next();return 'worked'}
 return {s,submit}}
function awards(list,id,order){if(list.length>=order.length||order[list.length]!==id)return list;return [...list,id]}
return {format,equal,bank,battle,awards}
})();
if(typeof module!=='undefined')module.exports=Studio;
