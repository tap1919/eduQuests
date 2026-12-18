/* Opposites Battle cast v1 (proposed). Original vector art drawn in code for Word Power.
   Each character is a rig: legs, torso, armL, armR (mic), head (eyes, mouths). States: idle, rap, hit, win, lose. */
const CAST = (()=>{
  const K = '#141018';           // outline ink
  const O = `stroke="${K}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`;
  const shade = (hex, f)=>{ const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255; const m=x=>Math.max(0,Math.min(255,Math.round(f<1?x*f:x+(255-x)*(f-1)))); return '#'+[m(r),m(g),m(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); };

  const DNA = {
    mumble:   {name:'Lil Mumble',    skin:'#8d5a3b', top:'#18c8ff', trim:'#0b7fb0', pants:'#2a3550', shoe:'#ffd60a', w:1.12, h:.88, head:56},
    copycat:  {name:'MC Copycat',    skin:'#e8b48a', top:'#9dff3b', trim:'#ffffff', pants:'#1d1d24', shoe:'#ffffff', w:.86, h:1.08, head:54},
    backwards:{name:'DJ Backwards',  skin:'#c68642', top:'#ff8a1f', trim:'#fff1d6', pants:'#3b2f6b', shoe:'#ff2e97', w:1.0, h:1.0, head:56},
    thesaurus:{name:'The Thesaurus', skin:'#5c3a21', top:'#8e44d6', trim:'#ffd60a', pants:'#241634', shoe:'#ffd60a', w:1.25, h:1.05, head:60},
    you:      {name:'You',           skin:'#b07a52', top:'#ff2e97', trim:'#ffd6ea', pants:'#20304a', shoe:'#9dff3b', w:1.0, h:1.0, head:56}
  };

  function legs(d){
    const sh = shade(d.pants,.75);
    return `<g class="legs">
      <path d="M98 222 L96 286 L116 286 L119 226 Z" fill="${d.pants}" ${O}/>
      <path d="M142 222 L144 286 L124 286 L121 226 Z" fill="${d.pants}" ${O}/>
      <path d="M118 232 L117 284" stroke="${sh}" stroke-width="3" fill="none"/>
      <path d="M86 298 C86 284 96 282 116 284 L118 300 C118 306 88 308 86 298 Z" fill="${d.shoe}" ${O}/>
      <path d="M154 298 C154 284 144 282 124 284 L122 300 C122 306 152 308 154 298 Z" fill="${d.shoe}" ${O}/>
      <path d="M88 300 L117 301 M152 300 L123 301" stroke="#fff" stroke-width="3"/>
    </g>`;
  }
  function torso(d, id){
    const L = 120 - 52*d.w, R = 120 + 52*d.w, top = 150, bot = 232;
    const sh = shade(d.top,.78);
    let extra = '';
    if (id==='mumble') extra = `<path d="M${L+6} ${top+8} C100 168 140 168 ${R-6} ${top+8}" fill="none" stroke="${sh}" stroke-width="6"/>
      <rect x="100" y="196" width="40" height="18" rx="6" fill="${sh}" ${O}/><path d="M120 168 L120 226" stroke="${sh}" stroke-width="3"/>`;
    if (id==='copycat') extra = `<path d="M120 158 L120 230" stroke="${K}" stroke-width="3"/><path d="M${L+10} ${top+6} L${L+4} ${bot-4} M${R-10} ${top+6} L${R-4} ${bot-4}" stroke="${d.trim}" stroke-width="5"/>
      <circle cx="120" cy="176" r="9" fill="#ffd60a" ${O}/><path d="M120 158 L120 167" stroke="#ffd60a" stroke-width="3"/>`;
    if (id==='backwards') extra = `<path d="M112 158 L120 172 L128 158" fill="none" stroke="${d.trim}" stroke-width="6"/>
      <text x="96" y="210" font-family="Bungee,Impact,sans-serif" font-size="26" fill="${d.trim}" stroke="${K}" stroke-width="2">B</text>
      <path d="M${L} ${bot-10} L${R} ${bot-10}" stroke="${d.trim}" stroke-width="6"/>`;
    if (id==='thesaurus') extra = `<path d="M${L+4} ${top+4} L${L+18} ${bot} M${R-4} ${top+4} L${R-18} ${bot}" stroke="${d.trim}" stroke-width="7"/>
      <path d="M92 158 Q120 200 148 158" fill="none" stroke="#ffd60a" stroke-width="5"/>
      <g transform="translate(104 184)"><rect width="32" height="26" rx="3" fill="#fff" ${O}/><path d="M16 0 V26" stroke="${K}" stroke-width="3"/><path d="M4 8h8M4 14h8M20 8h8M20 14h8" stroke="#8e44d6" stroke-width="2"/></g>`;
    if (id==='you') extra = `<path d="M${L+8} ${top+10} C100 172 140 172 ${R-8} ${top+10}" fill="none" stroke="${sh}" stroke-width="6"/>
      <path d="M104 172 L104 194 M136 172 L136 194" stroke="${d.trim}" stroke-width="4"/>
      <path d="M100 205 Q120 214 140 205 L140 220 L100 220 Z" fill="${sh}" ${O}/>`;
    return `<g class="torso">
      <path d="M${L} ${bot} C${L-4} 190 ${L+2} ${top+6} ${L+22} ${top} L${R-22} ${top} C${R-2} ${top+6} ${R+4} 190 ${R} ${bot} Z" fill="${d.top}" ${O}/>
      <path d="M${R-14} ${top+14} C${R-2} 190 ${R} 210 ${R-2} ${bot-4} L${R-14} ${bot-4} Z" fill="${sh}" opacity=".55"/>
      ${extra}</g>`;
  }
  function arm(d, side, id){
    const w = 52*d.w, sx = side<0 ? 120 - w + 10 : 120 + w - 10, sy = 164;
    const sleeve = id==='mumble' ? shade(d.top,.9) : d.top;
    const hand = id==='mumble' ? '' : `<circle cx="${sx + side*10}" cy="${sy+66}" r="11" fill="${d.skin}" ${O}/>`;
    const cuff = id==='thesaurus' ? `<path d="M${sx+side*10-14} ${sy+52} h28" stroke="${d.trim}" stroke-width="6"/>` : '';
    const arm = `<path d="M${sx-13} ${sy-6} C${sx-14+side*4} ${sy+20} ${sx-10+side*10} ${sy+40} ${sx-12+side*10} ${sy+58} L${sx+12+side*10} ${sy+58} C${sx+14+side*8} ${sy+36} ${sx+16} ${sy+16} ${sx+13} ${sy-6} Z" fill="${sleeve}" ${O}/>${cuff}${hand}`;
    const mic = side>0 ? `<g class="mic" style="transform-origin:${sx+side*10}px ${sy+60}px"><rect x="${sx+side*10-6}" y="${sy+40}" width="12" height="44" rx="5" fill="#2b2b33" ${O} transform="rotate(-25 ${sx+side*10} ${sy+66})"/><circle cx="${sx+side*10+12}" cy="${sy+36}" r="13" fill="#9aa0ad" ${O}/><path d="M${sx+side*10+4} ${sy+32}h16M${sx+side*10+4} ${sy+39}h16" stroke="#5d6270" stroke-width="2"/></g>` : '';
    const prop = side<0 && id==='backwards' ? `<g><circle cx="${sx-10}" cy="${sy+70}" r="22" fill="#151515" ${O}/><circle cx="${sx-10}" cy="${sy+70}" r="7" fill="#ff2e97"/><circle cx="${sx-10}" cy="${sy+70}" r="15" fill="none" stroke="#333" stroke-width="2"/></g>` : '';
    return `<g class="arm ${side<0?'armL':'armR'}" style="transform-origin:${sx}px ${sy}px">${side>0 ? arm + mic : prop + arm}</g>`;
  }
  function face(d, id){
    const eyesOpen = `<g class="eyes"><ellipse cx="100" cy="98" rx="8" ry="10" fill="#fff" ${O}/><ellipse cx="140" cy="98" rx="8" ry="10" fill="#fff" ${O}/><circle cx="102" cy="100" r="4.5" fill="${K}"/><circle cx="142" cy="100" r="4.5" fill="${K}"/><circle cx="104" cy="97" r="1.6" fill="#fff"/><circle cx="144" cy="97" r="1.6" fill="#fff"/></g>`;
    const eyesHit = `<g class="eyesHit"><path d="M93 92 l14 12 M107 92 l-14 12 M133 92 l14 12 M147 92 l-14 12" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/></g>`;
    const eyesHappy = `<g class="eyesWin"><path d="M92 102 Q100 90 108 102 M132 102 Q140 90 148 102" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/></g>`;
    const eyesSad = `<g class="eyesLose"><path d="M92 92 L108 98 M148 92 L132 98" stroke="${K}" stroke-width="4" stroke-linecap="round"/><circle cx="101" cy="104" r="4" fill="${K}"/><circle cx="139" cy="104" r="4" fill="${K}"/></g>`;
    let lids = '', brows = `<path class="brows" d="M90 82 Q100 76 110 82 M130 82 Q140 76 150 82" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
    if (id==='mumble') lids = `<path class="lids" d="M91 96 Q100 86 109 96 Z M131 96 Q140 86 149 96 Z" fill="${d.skin}" ${O}/>`;
    if (id==='copycat') { lids = `<g class="shades"><path d="M86 88 H114 Q116 108 102 110 Q88 110 86 88 Z M126 88 H154 Q156 108 142 110 Q128 110 126 88 Z" fill="#141018" ${O}/><path d="M114 92 H126" stroke="${K}" stroke-width="4"/><path d="M92 93 l8 0 M132 93 l8 0" stroke="#9dff3b" stroke-width="3" stroke-linecap="round"/></g>`; brows = `<path class="brows" d="M88 80 L112 84 M130 84 L152 76" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`; }
    if (id==='thesaurus') lids = `<g class="specs"><circle cx="100" cy="99" r="14" fill="none" ${O}/><circle cx="140" cy="99" r="14" fill="none" ${O}/><path d="M114 98 h12" stroke="${K}" stroke-width="4"/></g>`;
    const mouthC = id==='mumble' ? '' : id==='copycat' ? `<path d="M106 128 Q124 138 136 124" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/><path d="M122 131 l3 6 l3 -6" fill="#fff" stroke="${K}" stroke-width="2"/>`
      : `<path d="M104 126 Q120 140 136 126" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`;
    const mouthO = id==='mumble' ? '' : `<path d="M104 124 Q120 122 136 124 Q134 146 120 147 Q106 146 104 124 Z" fill="#5a1426" ${O}/><path d="M108 126 Q120 124 132 126 L131 131 Q120 129 109 131 Z" fill="#fff"/><path d="M112 141 Q120 136 128 141" fill="#ff6b8b"/>`;
    const mouthS = id==='mumble' ? '' : `<path d="M106 134 Q120 124 134 134" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`;
    const blush = `<ellipse cx="90" cy="118" rx="7" ry="4" fill="#ff7aa8" opacity=".45"/><ellipse cx="150" cy="118" rx="7" ry="4" fill="#ff7aa8" opacity=".45"/>`;
    return `${blush}${eyesOpen}${eyesHit}${eyesHappy}${eyesSad}${lids}${brows}<g class="mouthC">${mouthC}</g><g class="mouthO">${mouthO}</g><g class="mouthS">${mouthS}</g>`;
  }
  function head(d, id){
    const r = d.head, cy = 100;
    const base = `<path d="M110 150 L110 160 L130 160 L130 150" fill="${shade(d.skin,.85)}" ${O}/>
      <circle cx="${120-r}" cy="${cy+6}" r="10" fill="${d.skin}" ${O}/><circle cx="${120+r}" cy="${cy+6}" r="10" fill="${d.skin}" ${O}/>
      <ellipse cx="120" cy="${cy}" rx="${r}" ry="${r*.95}" fill="${d.skin}" ${O}/>
      <path d="M${120+r*.55} ${cy-r*.6} Q${120+r*.95} ${cy} ${120+r*.6} ${cy+r*.65}" fill="none" stroke="${shade(d.skin,.82)}" stroke-width="7" stroke-linecap="round" opacity=".6"/>`;
    let back = '', front = '';
    if (id==='mumble'){
      back = `<path d="M${120-r-14} ${cy+40} C${120-r-20} ${cy-70} ${120+r+20} ${cy-70} ${120+r+14} ${cy+40} L${120+r} ${cy+46} L${120-r} ${cy+46} Z" fill="${d.top}" ${O}/>`;
      front = `<path d="M${120-r+2} ${cy-14} C${120-r} ${cy-78} ${120+r} ${cy-78} ${120+r-2} ${cy-14} Z" fill="#2b4f9e" ${O}/>
        <path d="M${120-r-2} ${cy-22} Q120 ${cy-34} ${120+r+2} ${cy-22} L${120+r+2} ${cy-6} Q120 ${cy-18} ${120-r-2} ${cy-6} Z" fill="#1d3a78" ${O}/>
        <circle cx="120" cy="${cy-66}" r="11" fill="#ffd60a" ${O}/>
        <path class="scarf" d="M${120-r+6} ${cy+22} Q120 ${cy+36} ${120+r-6} ${cy+22} L${120+r-4} ${cy+52} Q120 ${cy+64} ${120-r+4} ${cy+52} Z" fill="#ffd60a" ${O}/>
        <path d="M84 ${cy+40} h72 M88 ${cy+50} h64" stroke="#e0a800" stroke-width="3"/>`;
    }
    if (id==='copycat') front = `<path d="M${120-r+2} ${cy-20} C${120-r+6} ${cy-62} ${120+r-6} ${cy-62} ${120+r-2} ${cy-20} Q120 ${cy-34} ${120-r+2} ${cy-20} Z" fill="#141018" ${O}/>
        <path d="M${120-r+8} ${cy-40} L${120-r+4} ${cy-78} L${120-r+34} ${cy-54} Z M${120+r-8} ${cy-40} L${120+r-4} ${cy-78} L${120+r-34} ${cy-54} Z" fill="#141018" ${O}/>
        <path d="M${120-r+10} ${cy-50} L${120-r+9} ${cy-66} L${120-r+24} ${cy-55} Z M${120+r-10} ${cy-50} L${120+r-9} ${cy-66} L${120+r-24} ${cy-55} Z" fill="#ff7aa8"/>
        <path d="M80 ${cy+20} l-22 -4 M80 ${cy+26} l-22 4 M160 ${cy+20} l22 -4 M160 ${cy+26} l22 4" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`;
    if (id==='backwards') front = `<path d="M${120-r} ${cy-14} C${120-r} ${cy-70} ${120+r} ${cy-70} ${120+r} ${cy-14} Q120 ${cy-28} ${120-r} ${cy-14} Z" fill="#ff8a1f" ${O}/>
        <path d="M${120-r-4} ${cy-24} Q${120-r-34} ${cy-30} ${120-r-36} ${cy-16} Q${120-r-14} ${cy-10} ${120-r+4} ${cy-14} Z" fill="#c8600c" ${O}/>
        <path d="M108 ${cy-22} Q120 ${cy-28} 132 ${cy-22}" fill="none" stroke="#fff1d6" stroke-width="4"/>
        <path d="M${120-r+4} ${cy+44} C${120-r+4} ${cy+70} ${120+r-4} ${cy+70} ${120+r-4} ${cy+44}" fill="none" stroke="#2b2b33" stroke-width="8"/>
        <rect x="${120-r-6}" y="${cy+36}" width="20" height="26" rx="8" fill="#2b2b33" ${O}/><rect x="${120+r-14}" y="${cy+36}" width="20" height="26" rx="8" fill="#2b2b33" ${O}/>
        <circle cx="96" cy="114" r="1.8" fill="${shade(d.skin,.6)}"/><circle cx="90" cy="110" r="1.8" fill="${shade(d.skin,.6)}"/><circle cx="144" cy="114" r="1.8" fill="${shade(d.skin,.6)}"/><circle cx="150" cy="110" r="1.8" fill="${shade(d.skin,.6)}"/>`;
    if (id==='thesaurus') front = `<path d="M${120-r+6} ${cy+18} C${120-r+8} ${cy+70} ${120+r-8} ${cy+70} ${120+r-6} ${cy+18} Q${120+r-20} ${cy+40} 120 ${cy+38} Q${120-r+20} ${cy+40} ${120-r+6} ${cy+18} Z" fill="#2a2a2a" ${O}/>
        <path d="M100 ${cy+24} Q120 ${cy+16} 140 ${cy+24}" fill="#2a2a2a" ${O}/>
        <path d="M${120-r+10} ${cy-40} L${120-r+6} ${cy-92} L${120-r+34} ${cy-68} L120 ${cy-102} L${120+r-34} ${cy-68} L${120+r-6} ${cy-92} L${120+r-10} ${cy-40} Q120 ${cy-52} ${120-r+10} ${cy-40} Z" fill="#ffd60a" ${O}/>
        <circle cx="120" cy="${cy-60}" r="7" fill="#ff2e97" ${O}/><circle cx="${120-r+24}" cy="${cy-54}" r="5" fill="#18c8ff" ${O}/><circle cx="${120+r-24}" cy="${cy-54}" r="5" fill="#9dff3b" ${O}/>
        <path d="M${120-r+2} ${cy-30} Q${120-r-2} ${cy} ${120-r+4} ${cy+16} M${120+r-2} ${cy-30} Q${120+r+2} ${cy} ${120+r-4} ${cy+16}" fill="none" stroke="#2a2a2a" stroke-width="8" stroke-linecap="round"/>`;
    if (id==='you') front = `<path d="M${120-r-4} ${cy-4} C${120-r-12} ${cy-60} ${120-30} ${cy-82} 120 ${cy-74} C${120+30} ${cy-86} ${120+r+14} ${cy-60} ${120+r+4} ${cy-4} C${120+r-6} ${cy-30} ${120+20} ${cy-44} 120 ${cy-36} C${120-24} ${cy-46} ${120-r+4} ${cy-30} ${120-r-4} ${cy-4} Z" fill="#2a1a12" ${O}/>
        <circle cx="96" cy="${cy-62}" r="12" fill="#2a1a12" ${O}/><circle cx="120" cy="${cy-70}" r="12" fill="#2a1a12" ${O}/><circle cx="144" cy="${cy-62}" r="12" fill="#2a1a12" ${O}/>
        <path d="M${120-r-8} ${cy-6} C${120-r-6} ${cy-74} ${120+r+6} ${cy-74} ${120+r+8} ${cy-6}" fill="none" stroke="#9dff3b" stroke-width="7"/>
        <rect x="${120-r-14}" y="${cy-14}" width="18" height="30" rx="8" fill="#9dff3b" ${O}/><rect x="${120+r-4}" y="${cy-14}" width="18" height="30" rx="8" fill="#9dff3b" ${O}/>`;
    let mid = '';
    if (id==='thesaurus'){ const i = front.indexOf('<path d="M100'); const j = front.indexOf('/>', i)+2; mid = front.slice(0, j); front = front.slice(j); }
    return `<g class="head">${back}${base}${mid}${face(d,id)}${front}</g>`;
  }
  function svg(id){
    const d = DNA[id];
    const sc = `translate(120 308) scale(${d.w>1.15?1.04:1} ${d.h}) translate(-120 -308)`;
    return `<svg class="cast cast-${id}" viewBox="0 0 240 320" role="img" aria-label="${d.name}">
      <ellipse class="shadow" cx="120" cy="306" rx="${60*d.w}" ry="9" fill="#000" opacity=".28"/>
      <g class="rig" transform="${sc}"><g class="bob">${legs(d)}<g class="upper">${arm(d,-1,id)}${torso(d,id)}${head(d,id)}${arm(d,1,id)}</g></g></g>
      <g class="fxHit"><path d="M200 70 l10 -16 l4 14 l14 -6 l-8 14 l14 4 l-16 6" fill="#ffd60a" ${O}/></g>
      <g class="fxWin"><path d="M40 60 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 l10 -2 Z" fill="#ffd60a" ${O}/><path d="M196 40 l3 8 l8 1 l-6 5 l2 8 l-7 -5 l-7 5 l2 -8 l-6 -5 l8 -1 Z" fill="#9dff3b" ${O}/></g>
      <g class="fxRap"><path d="M196 120 q10 -10 0 -20 M206 126 q18 -18 0 -34" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
      <g class="fxMumble"><path d="M176 84 q6 -8 12 0 t12 0 t12 0 M180 100 q6 -8 12 0 t12 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    </svg>`;
  }
  const CSS = `
.castbox{--beat:.7s; position:relative}
.castbox svg.cast{width:100%; height:100%; overflow:visible}
.cast *{transform-box:view-box}
.cast .bob{transform-origin:120px 308px}
.cast .head{transform-origin:120px 156px}
.cast .upper{transform-origin:120px 232px}
.cast .eyesHit,.cast .eyesWin,.cast .eyesLose,.cast .mouthO,.cast .mouthS,.cast .fxHit,.cast .fxWin,.cast .fxRap,.cast .fxMumble{opacity:0}
.cast .eyes,.cast .lids{transform-origin:120px 98px}
/* idle: bounce on the beat, blink */
.castbox[data-st="idle"] .bob{animation:cBob var(--beat) ease-in-out infinite alternate}
.castbox[data-st="idle"] .head{animation:cNod var(--beat) ease-in-out infinite alternate}
.castbox[data-st="idle"] .armL{animation:cSwing calc(var(--beat)*2) ease-in-out infinite alternate}
.castbox[data-st="idle"] .eyes{animation:cBlink 3.6s infinite}
@keyframes cBob{from{transform:translateY(0) scale(1,1)} to{transform:translateY(5px) scale(1.02,.975)}}
@keyframes cNod{from{transform:rotate(-2deg)} to{transform:rotate(3deg) translateY(2px)}}
@keyframes cSwing{from{transform:rotate(4deg)} to{transform:rotate(-6deg)}}
@keyframes cBlink{0%,92%,100%{transform:scaleY(1)} 95%{transform:scaleY(.1)}}
/* rap: mic up, free arm punches the beat, mouth flaps */
.castbox[data-st="rap"] .bob{animation:cBob calc(var(--beat)/2) ease-in-out infinite alternate}
.castbox[data-st="rap"] .head{animation:cNodBig calc(var(--beat)/2) ease-in-out infinite alternate}
.castbox[data-st="rap"] .armR{transform:rotate(108deg)} .castbox[data-st="rap"] .mic{transform:rotate(215deg)}
.castbox[data-st="rap"] .armL{animation:cPunch var(--beat) ease-in-out infinite}
.castbox[data-st="rap"] .mouthC{animation:cFlapC calc(var(--beat)/2) steps(1) infinite}
.castbox[data-st="rap"] .mouthO{animation:cFlapO calc(var(--beat)/2) steps(1) infinite}
.castbox[data-st="rap"] .fxRap{animation:cPulse var(--beat) ease-out infinite}
.castbox[data-st="rap"] .fxMumble{opacity:0}
.castbox.mumbler[data-st="rap"] .fxMumble{animation:cPulse var(--beat) ease-out infinite}
.castbox.mumbler[data-st="rap"] .scarf{animation:cPuff calc(var(--beat)/2) ease-in-out infinite alternate; transform-origin:120px 130px}
@keyframes cNodBig{from{transform:rotate(-4deg)} to{transform:rotate(5deg) translateY(4px)}}
@keyframes cPunch{0%,100%{transform:rotate(10deg)} 40%{transform:rotate(-120deg)} 60%{transform:rotate(-105deg)}}
@keyframes cFlapC{0%{opacity:1} 50%{opacity:0}}
@keyframes cFlapO{0%{opacity:0} 50%{opacity:1}}
@keyframes cPulse{0%{opacity:0; transform:translateX(-6px)} 30%{opacity:1} 100%{opacity:0; transform:translateX(8px)}}
@keyframes cPuff{from{transform:scale(1)} to{transform:scale(1.06,1.1)}}
/* hit: knocked back once, dizzy eyes, star */
.castbox[data-st="hit"] .bob{animation:cRecoil .6s ease-out 1 both}
.castbox[data-st="hit"] .head{animation:cWobble .6s ease-out 1 both}
.castbox[data-st="hit"] .eyes,.castbox[data-st="hit"] .lids,.castbox[data-st="hit"] .shades,.castbox[data-st="hit"] .brows{opacity:0}
.castbox[data-st="hit"] .eyesHit,.castbox[data-st="hit"] .mouthS{opacity:1}
.castbox[data-st="hit"] .mouthC{opacity:0}
.castbox[data-st="hit"] .fxHit{animation:cStar .6s ease-out 1 both}
.castbox[data-st="hit"] .armL{transform:rotate(30deg)} .castbox[data-st="hit"] .armR{transform:rotate(-20deg)}
@keyframes cRecoil{0%{transform:none} 20%{transform:translateX(16px) rotate(8deg)} 45%{transform:translateX(-6px) rotate(-3deg)} 70%{transform:translateX(3px) rotate(1deg)} 100%{transform:rotate(2deg)}}
@keyframes cWobble{0%{transform:none} 30%{transform:rotate(12deg)} 60%{transform:rotate(-6deg)} 100%{transform:rotate(4deg)}}
@keyframes cStar{0%{opacity:0; transform:scale(.4)} 25%{opacity:1; transform:scale(1.2)} 100%{opacity:1; transform:scale(1)}}
/* win: jump, both arms up, happy eyes */
.castbox[data-st="win"] .bob{animation:cJump calc(var(--beat)*1.2) ease-in-out infinite}
.castbox[data-st="win"] .armL{transform:rotate(150deg)} .castbox[data-st="win"] .armR{transform:rotate(-120deg)}
.castbox[data-st="win"] .eyes,.castbox[data-st="win"] .lids{opacity:0}
.castbox[data-st="win"] .eyesWin,.castbox[data-st="win"] .mouthO,.castbox[data-st="win"] .fxWin{opacity:1}
.castbox[data-st="win"] .mouthC{opacity:0}
.castbox[data-st="win"] .fxWin{animation:cTwinkle 1s ease-in-out infinite alternate}
@keyframes cJump{0%,100%{transform:translateY(0) scale(1.03,.97)} 45%{transform:translateY(-22px) scale(.98,1.03)}}
@keyframes cTwinkle{from{transform:scale(.85)} to{transform:scale(1.1)}}
/* lose: slump, head down, sad eyes */
.castbox[data-st="lose"] .upper{transform:rotate(4deg) translateY(6px)}
.castbox[data-st="lose"] .head{transform:rotate(10deg) translateY(10px)}
.castbox[data-st="lose"] .armL{transform:rotate(14deg)} .castbox[data-st="lose"] .armR{transform:rotate(28deg)}
.castbox[data-st="lose"] .eyes,.castbox[data-st="lose"] .lids,.castbox[data-st="lose"] .brows{opacity:0}
.castbox[data-st="lose"] .eyesLose,.castbox[data-st="lose"] .mouthS{opacity:1}
.castbox[data-st="lose"] .mouthC{opacity:0}
.castbox[data-st="lose"] .bob{animation:cSigh 2.4s ease-in-out infinite}
@keyframes cSigh{0%,100%{transform:none} 50%{transform:translateY(3px) scale(1.01,.985)}}
/* copycat keeps the shades on: happy and sad eyes hide behind them */
.cast-copycat .eyesWin,.cast-copycat .eyesLose{display:none}
/* reduced motion: hold the pose, keep the message (still star, still sparkles) */
@media (prefers-reduced-motion: reduce){
  .castbox *{animation:none !important}
  .castbox[data-st="rap"] .mouthO{opacity:1} .castbox[data-st="rap"] .mouthC{opacity:0} .castbox[data-st="rap"] .armL{transform:rotate(-110deg)}
  .castbox[data-st="rap"] .fxRap{opacity:1} .castbox.mumbler[data-st="rap"] .fxMumble{opacity:1}
  .castbox[data-st="hit"] .bob{transform:rotate(4deg)} .castbox[data-st="hit"] .fxHit{opacity:1}
  .castbox[data-st="win"] .bob{transform:translateY(-8px)}
}`;
  return {DNA, svg, CSS};
})();
