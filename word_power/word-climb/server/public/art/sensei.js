/* Lex = DJ Sensei (proposed v1). Original vector art drawn in code, based on the Decimal Dojo Sensei's look
   (bald, white top-knot, big white beard and brows, grey gi with navy trim, black belt with gold stripes, wooden cane)
   plus a hip-hop update: snapback cap, gold chain, headphones, hoop earring, fresh kicks. Moods: happy, think, wow, sad. */
function senseiSVG(mood){
  mood = ['happy','think','wow','sad'].includes(mood) ? mood : 'happy';
  const K = '#141018', O = `stroke="${K}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`;
  const skin = '#f2b98d', skinD = '#d99a6c', gi = '#d9dae2', giD = '#b4b6c4', navy = '#23284f', lime = '#9dff3b', gold = '#ffc928';
  const eyesBase = `<ellipse cx="100" cy="110" rx="9" ry="11" fill="#fff" ${O}/><ellipse cx="140" cy="110" rx="9" ry="11" fill="#fff" ${O}/>`;
  const eyes = {
    happy: `<g class="sn-blink"><circle cx="102" cy="112" r="5" fill="${K}"/><circle cx="138" cy="112" r="5" fill="${K}"/><circle cx="104" cy="109" r="1.8" fill="#fff"/><circle cx="140" cy="109" r="1.8" fill="#fff"/></g>`,
    think: `<circle cx="104" cy="106" r="5" fill="${K}"/><circle cx="144" cy="106" r="5" fill="${K}"/><circle cx="106" cy="103" r="1.8" fill="#fff"/><circle cx="146" cy="103" r="1.8" fill="#fff"/>`,
    wow:   `<circle cx="100" cy="110" r="4" fill="${K}"/><circle cx="140" cy="110" r="4" fill="${K}"/><circle cx="101.5" cy="108" r="1.5" fill="#fff"/><circle cx="141.5" cy="108" r="1.5" fill="#fff"/>`,
    sad:   `<circle cx="102" cy="114" r="5" fill="${K}"/><circle cx="138" cy="114" r="5" fill="${K}"/><circle cx="104" cy="111" r="1.8" fill="#fff"/><circle cx="140" cy="111" r="1.8" fill="#fff"/><path class="sn-tear" d="M92 126 q-4 8 0 11 q4 -3 0 -11 Z" fill="#7fd8ff" stroke="${K}" stroke-width="2"/>`
  }[mood];
  const brows = {
    happy: `<path d="M84 96 Q100 84 116 96 Q100 92 84 96 Z M124 96 Q140 84 156 96 Q140 92 124 96 Z" fill="#fff" ${O}/>`,
    think: `<path d="M84 96 Q100 86 116 96 Q100 93 84 96 Z" fill="#fff" ${O}/><path d="M124 88 Q142 74 158 90 Q142 84 124 88 Z" fill="#fff" ${O}/>`,
    wow:   `<path d="M84 88 Q100 72 116 88 Q100 84 84 88 Z M124 88 Q140 72 156 88 Q140 84 124 88 Z" fill="#fff" ${O}/>`,
    sad:   `<path d="M84 100 Q96 90 116 90 Q100 98 84 100 Z M156 100 Q144 90 124 90 Q140 98 156 100 Z" fill="#fff" ${O}/>`
  }[mood];
  const mouth = {
    happy: `<g class="sn-talk"><path d="M104 143 Q120 162 136 143 Q120 148 104 143 Z" fill="#6b1a2d" ${O}/><path d="M110 148 Q120 152 130 148 Q120 156 110 148Z" fill="#ff7a93"/></g>`,
    think: `<path d="M108 148 h24" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`,
    wow:   `<ellipse cx="120" cy="150" rx="10" ry="12" fill="#6b1a2d" ${O}/><ellipse cx="120" cy="156" rx="6" ry="4" fill="#ff7a93"/>`,
    sad:   `<path d="M106 152 Q120 142 134 152" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`
  }[mood];
  const sparkle = mood==='wow' ? `<g class="sn-spark"><path d="M30 70 l4 10 l10 3 l-10 3 l-4 10 l-4 -10 l-10 -3 l10 -3 Z" fill="${gold}" ${O}/><path d="M206 52 l3 8 l8 2 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -2 Z" fill="${lime}" ${O}/><path d="M200 120 l3 7 l7 2 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -2 Z" fill="#ff2e97" ${O}/></g>` : '';
  const qmark = mood==='think' ? `<text class="sn-q" x="190" y="64" font-family="Bungee,Impact,sans-serif" font-size="40" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke">?</text>` : '';
  const notes = mood==='happy' ? `<g class="sn-notes" fill="${lime}" ${O}><path d="M34 76 v-26 l16 -4 v24" fill="none"/><circle cx="30" cy="78" r="6"/><circle cx="46" cy="70" r="6"/></g>` : '';
  return `<svg viewBox="0 0 240 320" class="sensei sn-${mood}" aria-hidden="true">
  ${sparkle}${qmark}${notes}
  <ellipse cx="120" cy="308" rx="66" ry="9" fill="#000" opacity=".3"/>
  <g class="sn-rig"><g class="sn-bob">
    <g class="sn-legs">
      <path d="M92 240 L88 292 L128 292 L122 240 Z" fill="${gi}" ${O}/><path d="M118 240 L124 292 L152 292 L150 240 Z" fill="${gi}" ${O}/>
      <path d="M100 250 L98 286 M140 252 L142 286" stroke="${giD}" stroke-width="3" fill="none"/>
      <path d="M78 300 C76 284 90 280 112 284 L130 286 C134 300 130 306 120 306 L84 306 C80 306 78 304 78 300 Z" fill="#fff" ${O}/>
      <path d="M78 298 L132 298 L132 306 L82 306 C79 306 78 304 78 298 Z" fill="${lime}" ${O}/><path d="M92 288 l16 4 M90 294 l16 4" stroke="${K}" stroke-width="3"/>
      <path d="M150 284 C170 280 184 284 182 300 C182 304 180 306 176 306 L140 306 C132 306 130 298 132 292 Z" fill="#fff" ${O}/>
      <path d="M132 298 L182 298 C182 304 180 306 176 306 L136 306 C132 306 132 302 132 298 Z" fill="${lime}" ${O}/><path d="M150 288 l16 -4 M152 294 l16 -4" stroke="${K}" stroke-width="3"/>
    </g>
    <g class="sn-upper">
      <g class="sn-armR" style="transform-origin:164px 172px">
        <path d="M156 160 C176 168 186 196 184 226 L158 228 C158 206 154 184 150 168 Z" fill="${gi}" ${O}/>
        <path d="M156 224 L186 224 L186 236 L156 236 Z" fill="${navy}" ${O}/><circle cx="172" cy="246" r="12" fill="${skin}" ${O}/>
        <g class="sn-cane"><rect x="166" y="196" width="12" height="112" rx="5" fill="#c98a4b" ${O}/><path d="M170 210 v90 M174 220 v70" stroke="#a56a30" stroke-width="2"/>
          <path d="M166 200 C166 182 186 182 186 198" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M166 200 C166 184 186 184 186 198" fill="none" stroke="#c98a4b" stroke-width="7" stroke-linecap="round"/></g>
        <circle cx="172" cy="246" r="12" fill="${skin}" ${O}/><path d="M166 240 q6 -4 12 0" stroke="${skinD}" stroke-width="3" fill="none"/>
      </g>
      <path d="M72 238 C66 204 72 170 92 156 L148 156 C168 170 174 204 168 238 Z" fill="${gi}" ${O}/>
      <path d="M150 168 C160 190 162 214 160 236 L168 238 C174 204 168 170 148 156 Z" fill="${giD}" opacity=".7"/>
      <path d="M92 156 L120 214 L148 156 L136 156 L120 192 L104 156 Z" fill="${navy}" ${O}/>
      <path d="M72 226 L168 226 L168 240 L72 240 Z" fill="#1a1a1f" ${O}/><rect x="108" y="224" width="24" height="18" rx="5" fill="#2b2b33" ${O}/>
      <path d="M124 240 L122 274 L136 274 L136 240 Z" fill="#1a1a1f" ${O}/><path d="M124 252 h12 M124 258 h12 M124 264 h12" stroke="${gold}" stroke-width="3"/>
      <path d="M80 176 C64 110 176 110 160 176" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M80 176 C64 110 176 110 160 176" fill="none" stroke="#3a3a46" stroke-width="6" stroke-linecap="round"/>
      <rect x="68" y="162" width="22" height="34" rx="10" fill="#2b2b33" ${O}/><rect x="74" y="168" width="10" height="22" rx="5" fill="${lime}"/>
      <rect x="150" y="162" width="22" height="34" rx="10" fill="#2b2b33" ${O}/><rect x="156" y="168" width="10" height="22" rx="5" fill="${lime}"/>
      <path d="M100 160 Q120 218 140 160" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M100 160 Q120 218 140 160" fill="none" stroke="${gold}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 5"/>
      <circle cx="120" cy="206" r="12" fill="${gold}" ${O}/><text x="120" y="212" text-anchor="middle" font-family="Bungee,Impact,sans-serif" font-size="15" fill="${K}">L</text>
      <g class="sn-armL" style="transform-origin:82px 172px">
        <path d="M86 160 C66 168 56 196 58 226 L84 228 C84 206 88 184 92 168 Z" fill="${gi}" ${O}/>
        <path d="M56 224 L86 224 L86 236 L56 236 Z" fill="${navy}" ${O}/><circle cx="70" cy="246" r="12" fill="${skin}" ${O}/><path d="M64 240 q6 -4 12 0" stroke="${skinD}" stroke-width="3" fill="none"/>
      </g>
    </g>
    <g class="sn-head">
      <ellipse cx="72" cy="112" rx="9" ry="12" fill="${skin}" ${O}/><ellipse cx="168" cy="112" rx="9" ry="12" fill="${skin}" ${O}/>
      <circle cx="68" cy="124" r="5" fill="none" stroke="${gold}" stroke-width="3"/>
      <ellipse cx="120" cy="104" rx="50" ry="50" fill="${skin}" ${O}/>
      <path class="sn-beard" d="M70 118 C68 156 94 188 120 196 C146 188 172 156 170 118 C160 138 142 142 120 140 C98 142 80 138 70 118 Z" fill="#fff" ${O}/>
      <path d="M96 168 Q120 188 144 168" fill="none" stroke="#dfe3ef" stroke-width="3"/>
      ${eyes}
      <ellipse cx="86" cy="128" rx="7" ry="4" fill="#ff8fa0" opacity=".5"/><ellipse cx="154" cy="128" rx="7" ry="4" fill="#ff8fa0" opacity=".5"/>
      <ellipse cx="120" cy="126" rx="8" ry="7" fill="${skinD}" ${O}/>
      ${mouth}
      <path d="M90 136 Q104 126 120 134 Q136 126 150 136 Q136 146 120 140 Q104 146 90 136 Z" fill="#fff" ${O}/>
      ${brows}
      <path d="M150 74 C170 64 204 66 214 80 C198 90 170 92 152 88 Z" fill="${lime}" ${O}/><path d="M160 76 C176 72 196 73 206 79" fill="none" stroke="#6fbf1d" stroke-width="3"/>
      <path d="M76 90 C74 50 166 50 164 90 Q120 80 76 90 Z" fill="${navy}" ${O}/>
      <path d="M96 62 Q120 50 144 62" fill="none" stroke="${lime}" stroke-width="5" stroke-linecap="round"/>
      <path d="M92 86 L148 86" stroke="${lime}" stroke-width="5" stroke-linecap="round"/><circle cx="104" cy="86" r="2" fill="${K}"/><circle cx="120" cy="86" r="2" fill="${K}"/><circle cx="136" cy="86" r="2" fill="${K}"/>
      <circle class="sn-tuft" cx="120" cy="46" r="11" fill="#fff" ${O}/><circle cx="110" cy="40" r="8" fill="#fff" ${O}/><circle cx="130" cy="40" r="8" fill="#fff" ${O}/><circle cx="120" cy="36" r="8" fill="#fff" ${O}/>
      <rect x="112" y="50" width="16" height="6" rx="3" fill="${gold}" ${O}/>
    </g>
  </g></g></svg>`;
}
const SENSEI_CSS = `
.sensei{width:100%; height:100%; overflow:visible}
.sensei *{transform-box:view-box}
.sensei .sn-bob{transform-origin:120px 306px; animation:snBob .8s ease-in-out infinite alternate}
.sensei .sn-head{transform-origin:120px 150px; animation:snNod 1.6s ease-in-out infinite alternate}
.sensei .sn-beard{transform-origin:120px 140px; animation:snBeard 1.6s ease-in-out infinite alternate}
.sensei .sn-tuft{animation:snTuft 1.2s ease-in-out infinite alternate; transform-origin:120px 50px}
.sensei .sn-blink{transform-origin:120px 110px; animation:snBlink 4s infinite}
.sensei .sn-talk{transform-origin:120px 148px; animation:snTalk .32s ease-in-out infinite alternate}
.sensei .sn-notes{animation:snNote 1.6s ease-in-out infinite}
.sensei .sn-q{animation:snNote 1.4s ease-in-out infinite}
.sensei .sn-spark{animation:snSpark .7s ease-in-out infinite alternate; transform-origin:120px 80px}
.sensei .sn-tear{animation:snTear 1.8s ease-in infinite}
@keyframes snBob{from{transform:translateY(0) scale(1,1)} to{transform:translateY(4px) scale(1.015,.985)}}
@keyframes snNod{from{transform:rotate(-2deg)} to{transform:rotate(2.5deg) translateY(1px)}}
@keyframes snBeard{from{transform:rotate(-1.5deg) scaleY(1)} to{transform:rotate(1.5deg) scaleY(1.03)}}
@keyframes snTuft{from{transform:rotate(-4deg)} to{transform:rotate(5deg)}}
@keyframes snBlink{0%,93%,100%{transform:scaleY(1)} 96%{transform:scaleY(.1)}}
@keyframes snTalk{from{transform:scaleY(.55)} to{transform:scaleY(1.1)}}
@keyframes snNote{0%,100%{transform:translateY(0); opacity:1} 50%{transform:translateY(-8px); opacity:.85}}
@keyframes snSpark{from{transform:scale(.9) rotate(-4deg)} to{transform:scale(1.1) rotate(4deg)}}
@keyframes snTear{0%{transform:translateY(0); opacity:0} 20%{opacity:1} 100%{transform:translateY(22px); opacity:0}}
/* mood poses */
.sn-happy .sn-armL{transform:rotate(58deg)} .sn-happy .sn-armR{transform:rotate(-4deg)}
.sn-think .sn-armL{transform:rotate(128deg)} .sn-think .sn-head{animation:snTilt 1.8s ease-in-out infinite alternate}
.sn-wow .sn-armL{transform:rotate(150deg)} .sn-wow .sn-armR{transform:rotate(-150deg)} .sn-wow .sn-bob{animation:snJump .6s ease-in-out infinite}
.sn-sad .sn-armL{transform:rotate(20deg)} .sn-sad .sn-armR{transform:rotate(-6deg)} .sn-sad .sn-head{animation:none; transform:rotate(-6deg) translateY(4px)} .sn-sad .sn-bob{animation:snSigh 2.4s ease-in-out infinite}
@keyframes snTilt{from{transform:rotate(-5deg)} to{transform:rotate(-9deg)}}
@keyframes snJump{0%,100%{transform:translateY(0) scale(1.02,.98)} 45%{transform:translateY(-18px) scale(.98,1.02)}}
@keyframes snSigh{0%,100%{transform:none} 50%{transform:translateY(3px) scale(1.01,.985)}}
@media (prefers-reduced-motion: reduce){ .sensei *{animation:none !important} }`;
