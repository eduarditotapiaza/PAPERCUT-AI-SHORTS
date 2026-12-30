import { mkdir, writeFile } from 'node:fs/promises';

const designs = {
  doom: {name:'DOCTOR DOOM', hood:'#173f35', armor:'#a7adb2', dark:'#26323b', metal:'#d7dce0', skin:'#c6c8c7', accent:'#d5b66a', type:'mask'},
  captain: {name:'CAPITÁN AMÉRICA', hood:'#174a83', armor:'#b9c8d5', dark:'#18375b', metal:'#dce7f0', skin:'#d8a77f', accent:'#e5c45e', type:'hero'},
  thor: {name:'THOR', hood:'#d6b15e', armor:'#7892a5', dark:'#293c50', metal:'#cbd5db', skin:'#d9a77f', accent:'#e7d49a', type:'hero'},
  ironman: {name:'IRON MAN / TONY STARK', hood:'#a8322d', armor:'#c7a34c', dark:'#4d2426', metal:'#e2c16a', skin:'#bd805f', accent:'#66d8ec', type:'tech'}
};
const common = (id,d) => {
 const mask = id==='doom'
 ? '<path d="M125 225 L155 202 L245 202 L275 225 L260 390 Q200 445 140 390Z" fill="#bfc6c9" stroke="#27333b" stroke-width="9"/><path d="M145 278 L183 268 L174 286 L145 292Z M217 268 L255 278 L255 292 L226 286Z" fill="#d8f2c5"/><path d="M200 285 L185 345 L215 345Z" fill="#68737a"/><path d="M164 365 L236 365 L225 390 L175 390Z" fill="#647078"/><path d="M180 390 L200 400 L220 390" fill="none" stroke="#424d54" stroke-width="7"/>'
 : '<path d="M132 235 Q200 180 268 235 L258 360 Q245 430 200 438 Q155 430 142 360Z" fill="#e0ad86" stroke="#563e39" stroke-width="8"/><path d="M157 302 Q177 287 191 302 M209 302 Q225 287 244 302" fill="none" stroke="#392f2d" stroke-width="9" stroke-linecap="round"/><path d="M160 330 Q178 342 192 330 M208 330 Q224 342 240 330" fill="none" stroke="#fff" stroke-width="6"/><path d="M198 315 L188 356 L207 356" fill="none" stroke="#9b684f" stroke-width="7"/><path d="M174 385 Q200 400 226 385" fill="none" stroke="#633d37" stroke-width="8" stroke-linecap="round"/>'
 const hair = id==='thor' ? '<path d="M130 275 Q90 170 155 145 Q200 105 248 145 Q310 170 270 275 L282 405 L245 390 L250 260 L220 220 L200 252 L180 220 L150 260 L155 390 L118 405Z" fill="#e5c36c" stroke="#785a32" stroke-width="8"/>' : id==='ironman' ? '<path d="M137 246 Q125 166 200 150 Q275 166 263 246 L245 225 Q200 200 155 225Z" fill="#302b2c"/>' : id==='captain' ? '<path d="M126 245 Q115 160 200 145 Q285 160 274 245 L250 224 L200 210 L150 224Z" fill="#1a3452"/>' : '';
 const headgear = id==='doom'
 ? '<path d="M95 250 Q90 80 200 55 Q310 80 305 250 L275 220 L250 170 L200 145 L150 170 L125 220Z" fill="#174537" stroke="#d5b66a" stroke-width="10"/><path d="M112 220 L82 165 L125 180 M288 220 L318 165 L275 180" fill="#205544" stroke="#d5b66a" stroke-width="8"/>'
 : id==='captain' ? '<path d="M115 255 Q95 85 200 65 Q305 85 285 255 L250 210 L200 185 L150 210Z" fill="#174a83" stroke="#d5b66a" stroke-width="8"/><path d="M200 92 L210 122 L242 122 L216 142 L226 173 L200 153 L174 173 L184 142 L158 122 L190 122Z" fill="#e8e8e2"/>' 
 : id==='thor' ? '<path d="M122 245 Q112 105 200 75 Q288 105 278 245 L250 212 L200 190 L150 212Z" fill="#b7c4ce" stroke="#536b7d" stroke-width="8"/><path d="M105 270 L75 320 L125 330 M295 270 L325 320 L275 330" fill="#aebdca" stroke="#536b7d" stroke-width="8"/>'
 : '<path d="M115 250 Q90 95 200 65 Q310 95 285 250 L258 210 L200 185 L142 210Z" fill="#a9322c" stroke="#e1c16b" stroke-width="9"/><path d="M150 248 Q200 215 250 248 L245 370 Q200 425 155 370Z" fill="#b73530" stroke="#e4c36c" stroke-width="8"/><path d="M200 270 L220 310 L200 350 L180 310Z" fill="#e8c76e"/>';
 const chest = id==='doom' ? '<path d="M70 490 Q200 420 330 490 L365 700 L35 700Z" fill="#a7adb2" stroke="#27333b" stroke-width="12"/><path d="M200 490 L230 540 L200 600 L170 540Z" fill="#d5b66a"/>' :
 id==='captain' ? '<path d="M55 500 Q200 420 345 500 L375 700 L25 700Z" fill="#174a83" stroke="#d5b66a" stroke-width="10"/><path d="M200 500 L220 545 L270 545 L230 575 L245 625 L200 595 L155 625 L170 575 L130 545 L180 545Z" fill="#f1eee4"/>' :
 id==='thor' ? '<path d="M55 500 Q200 420 345 500 L375 700 L25 700Z" fill="#5e788c" stroke="#d5b66a" stroke-width="10"/><path d="M105 520 L165 610 M295 520 L235 610" stroke="#dce4e8" stroke-width="20"/><circle cx="200" cy="555" r="30" fill="#e3c46f"/>' :
 '<path d="M55 500 Q200 420 345 500 L375 700 L25 700Z" fill="#a9322c" stroke="#d5b66a" stroke-width="10"/><path d="M200 495 L260 555 L200 630 L140 555Z" fill="#e0bd62"/><path d="M180 555 L220 555 L215 600 L185 600Z" fill="#64d8ec"/>';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="760" viewBox="0 0 400 760">
 <defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#f4e8c9"/><stop offset="1" stop-color="#c8d0c7"/></linearGradient><filter id="shadow"><feDropShadow dx="0" dy="12" stdDeviation="8" flood-opacity=".25"/></filter></defs>
 <rect width="400" height="760" rx="30" fill="url(#bg)"/><path d="M0 610 Q100 540 200 610 T400 610 V760 H0Z" fill="#29465a" opacity=".12"/>
 <g filter="url(#shadow)"><path d="M40 720 Q40 490 110 470 L200 440 L290 470 Q360 490 360 720Z" fill="${d.dark}" stroke="#243746" stroke-width="12"/>${chest}
 <path d="M132 235 Q200 185 268 235 L260 380 Q245 440 200 450 Q155 440 140 380Z" fill="${id==='doom'?'#bfc6c9':'#dcae8a'}" opacity="${id==='doom'?'0':'1'}"/>
 ${hair}${headgear}${mask}
 </g><path d="M30 680 L370 680" stroke="#d5b66a" stroke-width="8"/><text x="200" y="735" text-anchor="middle" font-family="Arial" font-weight="900" font-size="23" fill="#fffdf3" stroke="#243746" stroke-width="1">${d.name}</text>
 </svg>`;
};
await mkdir('proyectos/avengers-doomsday-silent-short/assets/characters',{recursive:true});
for (const [id,d] of Object.entries(designs)) {
 await writeFile(`proyectos/avengers-doomsday-silent-short/assets/characters/${id}.svg`,common(id,d));
 console.log(`Personaje vectorial generado: ${id}`);
}
