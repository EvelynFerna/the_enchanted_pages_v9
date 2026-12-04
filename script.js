'use strict';
const $=s=>document.querySelector(s), el=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paras=s=>String(s).split('\n').map(t=>`<p>${esc(t)}</p>`).join('');
const places=[['hall','Grande Salão','01','♜'],['library','Biblioteca','02','▥'],['tower','Torre de Astronomia','03','☾'],['pensieve','A Penseira','04','◉'],['little','The Little Things','05','❀'],['journal','Beyond the Pages','06','✎'],['mirror','Espelho de Ojesed','07','◇'],['room','Sala Precisa','08','✧']];
const artifacts={candle:'Vela flutuante',book:'Livro proibido',star:'Estrela da torre',memory:'Fragmento de memória',snitch:'Pomo de ouro',owl:'Carta de coruja',door:'Chave encantada'};
let data={found:[],missions:[],wish:''};try{let saved=JSON.parse(localStorage.getItem('enchanted-v4')||'null');if(saved&&Array.isArray(saved.found)&&Array.isArray(saved.missions))data={...data,...saved}}catch{};
let current=null,mirrorIndex=0, memoryIndex=0;
function save(){try{localStorage.setItem('enchanted-v4',JSON.stringify(data))}catch{};update()}
function update(){el('progress').textContent=`${data.found.filter(x=>Object.hasOwn(artifacts,x)).length}/7`}
function find(id){if(!data.found.includes(id)){data.found.push(id);save();toast('Descoberta: '+artifacts[id]+' ✦')}}
function toast(t){el('toast').textContent=t;el('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el('toast').classList.remove('show'),2600)}
function modal(title,body){el('modalContent').innerHTML=`<div class="flourish">✦</div><h2>${esc(title)}</h2>${paras(body)}`;if(!el('modal').open)el('modal').showModal()}
el('close').onclick=()=>el('modal').close();el('modal').addEventListener('click',e=>{if(e.target===el('modal'))el('modal').close()});
const heading=(k,t,sub='')=>`<p class="kicker">${k}</p><h2>${t}</h2><div class="rule">✧</div>${sub?`<p class="hint">${sub}</p>`:''}`;
const ornament=(symbol)=>`<div class="page-emblem" aria-hidden="true">${symbol}</div>`;
const instruction=t=>`<p class="scene-hint">${t}</p>`;
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const order=['map',...places.map(p=>p[0])];
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function buildLetterPage(){
  el('letterCopy').innerHTML = paras(M.recipient) + paras(M.letter);
}

function pageHTML(id){
  switch(id){
    case 'map': return { left:`${heading('PASSAGENS SECRETAS','O Mapa do Maroto','Escolha um destino.')}<div class="map-art"><img src="assets/map.svg" alt="Mapa antigo dos terrenos de Hogwarts, com castelo, jardins, lago e caminhos secretos"><div class="map-ink-trail" aria-hidden="true"><span>✣</span><span>✣</span><span>✣</span></div>${places.map(([key,name,num],i)=>`<button class="map-pin pin${i}" data-go="${key}" aria-label="${name}">${num}</button>`).join('')}</div><button class="text-button" data-go="letter">Mischief Managed</button>`, right:`${heading('ÍNDICE ENCANTADO','Explore Hogwarts')}<div class="index-list">${places.map(([key,name,num,sym])=>`<button data-go="${key}"><span>${num}</span><b>${name}</b><i>${sym}</i></button>`).join('')}</div><div class="map-note">Nem todos os segredos estão marcados no mapa.</div>` };
    case 'hall': return { left:`${heading('CAPÍTULO 01','O Grande Salão','Escolha uma vela.')}<div class="hall-scene scene"><div class="hall-arches"></div>${M.candles.map((_,i)=>`<button class="candle c${i}" data-candle="${i}" aria-label="Vela ${i+1}"><i></i><b></b></button>`).join('')}<div class="banquet"></div></div>`, right:`${heading('UMA NOITE NO CASTELO','À luz das velas')}${ornament('✷')}<div class="reveal-note" id="hallNote" aria-live="polite">Uma delas guarda uma mensagem.</div><button class="snitch" id="snitch" aria-label="Capturar pomo de ouro"><i></i><b></b><i></i></button><p class="tiny">O que foi isso que passou?</p>` };
    case 'library': return { left:`${heading('CAPÍTULO 02','Biblioteca Encantada','Escolha uma lombada.')}<div class="shelf">${M.books.map(([t],i)=>`<button class="tome tome${i}" data-book="${i}" aria-label="${esc(t)}"><span>✧</span><b>${esc(t)}</b><span>✦</span></button>`).join('')}</div>`, right:`${heading('SEÇÃO RESERVADA','Entre páginas')}<div class="mini-book" id="miniBook"><div class="mini-cover"><span>✧</span><h3>Uma história<br>por descobrir</h3><span>✦</span></div><div class="mini-pages" hidden><p class="kicker">EX LIBRIS</p><h3 id="bookTitle"></h3><div class="rule">✦</div><p id="bookText"></p></div></div>` };
    case 'tower': return { left:`${heading('CAPÍTULO 03','Torre de Astronomia','Acenda as estrelas e complete a constelação.')}<div class="sky scene" id="sky"><div class="sky-moon"></div><svg class="constellation-lines" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><path id="constellationPath" d="M80 95L155 52L250 130L325 72" fill="none" stroke="#c9e8ff" stroke-width="1.5" stroke-dasharray="5 7" opacity=".9"/></svg>${M.stars.map((_,i)=>`<button class="star s${i}" data-star="${i}" aria-label="Estrela ${i+1}">✦</button>`).join('')}<div class="sky-mountains"></div></div>`, right:`${heading('CARTOGRAFIA CELESTE','Um desejo entre estrelas')}${ornament('☾')}<div class="reveal-note" id="starNote" aria-live="polite">Há pequenos desejos escondidos no céu.</div><div class="constellation-progress" id="starProgress">○ ○ ○ ○</div>` };
    case 'pensieve': return { left:`${heading('CAPÍTULO 04','A Penseira','Toque na água.')}<div class="pensieve-scene scene"><div class="mist"></div><button id="basin" class="basin" aria-label="Revelar fragmento da Penseira"><span>✧</span></button><div class="pedestal"></div></div>`, right:`${heading('FRAGMENTOS','Instantes guardados')}${ornament('◉')}<div class="reveal-note" id="memoryNote" aria-live="polite">Um fragmento espera na névoa.</div><p id="memoryCount" class="tiny"></p>` };
    case 'little': return { left:`${heading('CAPÍTULO 05','The Little Things','Pequenas belezas, guardadas como cartões-postais.')}<div class="postcards photo-postcards">${M.little.map(([t,_,file,alt],i)=>`<button data-little="${i}" class="postcard ${i===0?'selected':''}"><img src="assets/gallery/${file}" alt="${esc(alt)}" loading="lazy"><span>${esc(t)}</span><small>✦ abrir lembrança</small></button>`).join('')}</div>`, right:`${heading('CARPE DIEM','Um instante para guardar')}<figure id="naturePreview" class="nature-preview photo-preview"><img src="assets/gallery/${M.little[0][2]}" alt="${esc(M.little[0][3])}"><figcaption><span class="preview-kicker">THE LITTLE THINGS</span><p id="littleNote" aria-live="polite">${esc(M.little[0][1])}</p></figcaption></figure><p class="photo-footnote">Uma coleção de pequenos momentos que merecem ser notados.</p>` };
    case 'journal': return { left:`${heading('CAPÍTULO 06','Beyond the Pages','Sem prazos. Só pequenos convites para viver o que vem pela frente.')}<div class="journal">${M.missions.map((t,i)=>`<label><input type="checkbox" data-mission="${i}" ${data.missions.includes(i)?'checked':''}><span>${esc(t)}</span></label>`).join('')}</div>`, right:`${heading('CARPE DIEM','O mundo continua esperando')}<div class="journal-illustration"><img src="assets/gallery/tree-canopy.webp" alt="Copa de árvores vista de baixo contra o céu azul"></div><div class="journal-meter"><div id="missionBar" style="width:${data.missions.length/M.missions.length*100}%"></div></div><p id="missionCount" class="hint">${data.missions.length} de ${M.missions.length} pequenas aventuras</p><p class="tiny">Seu diário fica neste navegador.</p>` };
    case 'mirror': return { left:`${heading('CAPÍTULO 07','Espelho de Ojesed','Toque no reflexo.')}<div class="mirror-scene scene"><button class="mirror" id="mirror" aria-label="Revelar uma visão no espelho"><span class="mirror-crown">✦</span><span class="mirror-glass"><span id="mirrorText">✧</span></span><span class="mirror-foot">✦</span></button></div>`, right:`${heading('POSSIBILIDADES','Um desejo secreto')}${ornament('◇')}<p class="hint">Se quiser, escreva um desejo só seu.</p><label class="wish-label" for="wish">Meu desejo</label><textarea id="wish" maxlength="250" placeholder="Que um dia…">${esc(data.wish||'')}</textarea><button id="wishSave" class="ink-button">Guardar no espelho</button><p class="tiny">Só neste navegador. Nada é enviado.</p>` };
    case 'room': return { left:`${heading('CAPÍTULO 08','Sala Precisa','Há uma inscrição escondida.')}<div class="door-scene scene" id="doorScene"><div class="door" id="door"><span>✧</span></div></div><div class="spell-row"><button id="roomLumos">Lumos</button><button id="revelio">Revelio</button><button id="alohomora" disabled>Alohomora</button></div>`, right:`${heading('PASSAGEM SECRETA','O que há do outro lado?')}<div id="clue" class="reveal-note" aria-live="polite">A porta está fechada.</div><div id="secretRoom" hidden>
<div class="patronus" id="patronusArt" aria-hidden="true">
  <span class="patronus-glow"></span>
  <span class="patronus-mist mist-one"></span>
  <span class="patronus-mist mist-two"></span>
  <svg class="patronus-owl" viewBox="0 0 600 390" role="img" aria-label="Cervo espectral prateado, com grandes chifres" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="stagBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e6f4fd"/><stop offset="1" stop-color="#b3d7ec"/></linearGradient>
    <linearGradient id="ant" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d4ecfa"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
    <linearGradient id="fadeX" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="340" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".45" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
    <linearGradient id="fadeY" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="350"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>
    <mask id="stagMask" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="390"><rect width="600" height="390" fill="url(#fadeX)"/></mask>
    <mask id="legMask" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="390"><rect width="600" height="390" fill="url(#fadeY)"/></mask>
    <filter id="stagGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="softBlur"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>

  <g class="owl-wings"><g transform="translate(-16 24)">
    <!-- névoa atrás do cervo -->
    <ellipse cx="230" cy="240" rx="150" ry="40" fill="#e3f4ff" opacity=".45" filter="url(#softBlur)"/>

    <g mask="url(#stagMask)">
      <g filter="url(#stagGlow)">
        <!-- chifre distante -->
        <g transform="translate(-22 8) " opacity="0.5" fill="none" stroke="url(#ant)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M456 88 C448 62 436 40 414 26 C400 18 384 16 370 18"/><path d="M452 74 C466 64 480 52 488 36"/><path d="M446 60 C460 48 468 34 472 18"/><path d="M434 42 C440 32 442 20 440 8"/><path d="M414 26 C412 14 404 6 394 2"/><path d="M392 18 C384 24 374 28 366 28"/></g>
        <!-- patas -->
        <g fill="url(#stagBody)" stroke="#f6fcff" stroke-width="1.6" stroke-linejoin="round" mask="url(#legMask)">
          <path d="M240 236 C236 258 244 278 254 292 L252 340 L250 350 L264 350 L264 340 L266 300 C276 280 278 258 272 236Z" opacity=".7" transform="translate(26 0)"/><path d="M360 246 C358 270 362 288 365 302 L363 340 L362 350 L374 350 L374 340 L376 302 C381 286 384 264 382 246Z" opacity=".7" transform="translate(14 0)"/>
          <path d="M200 232 C194 256 204 276 214 292 L210 340 L208 350 L222 350 L222 340 L224 300 C234 278 238 254 232 232Z" transform="translate(24 0)"/><path d="M392 232 C406 252 424 266 440 278 C444 284 442 290 436 292 L416 312 L406 330 L416 336 L426 332 L446 304 C458 292 458 278 448 268 C432 250 418 238 410 228Z" transform="translate(6 4)"/>
        </g>
        <path d="M196 196 C176 194 164 206 162 222 C172 216 184 214 198 210Z" fill="url(#stagBody)" stroke="#f6fcff" stroke-width="1.6"/>
        <path d="M196 200 C202 176 236 168 270 172 C312 176 346 170 372 156 C396 138 418 110 436 94 C444 86 456 82 468 86 C482 90 502 106 528 124 C536 130 534 140 524 142 C508 144 490 140 476 136 C468 150 462 168 458 186 C454 208 440 230 414 244 C384 258 336 258 300 254 C262 254 228 248 206 238 C190 228 190 210 196 200Z" fill="url(#stagBody)" stroke="#f6fcff" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M446 92 C432 74 418 70 408 72 C418 84 432 94 446 100Z" fill="url(#stagBody)" stroke="#f6fcff" stroke-width="1.6" stroke-linejoin="round"/>
        <g transform="translate(0 0) " opacity="1" fill="none" stroke="url(#ant)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M456 88 C448 62 436 40 414 26 C400 18 384 16 370 18"/><path d="M452 74 C466 64 480 52 488 36"/><path d="M446 60 C460 48 468 34 472 18"/><path d="M434 42 C440 32 442 20 440 8"/><path d="M414 26 C412 14 404 6 394 2"/><path d="M392 18 C384 24 374 28 366 28"/></g>
      </g>
      <g fill="none" stroke="#9cc6df" stroke-width="1.4" stroke-linecap="round" opacity=".6"><path d="M210 200 q14 -6 30 -2"/><path d="M250 196 q14 -6 30 -2"/><path d="M290 200 q14 -6 30 -2"/><path d="M330 196 q14 -6 30 -2"/><path d="M230 222 q14 -6 30 -2"/><path d="M280 226 q14 -6 30 -2"/><path d="M330 222 q14 -6 30 -2"/><path d="M370 216 q14 -6 30 -2"/><path d="M380 190 q14 -6 30 -2"/><path d="M404 176 q14 -6 30 -2"/><path d="M414 150 q14 -6 30 -2"/></g>
    </g>

    <!-- rosto -->
    <g>
      <ellipse cx="480" cy="108" rx="5.5" ry="4.4" fill="#12344d"/>
      <circle cx="482" cy="106" r="1.5" fill="#fff"/>
      <ellipse cx="522" cy="130" rx="3" ry="2.2" fill="#8fbad3" opacity=".9"/>
      <path d="M470 124 C484 130 500 134 516 137" fill="none" stroke="#9cc6df" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
    </g>
  </g></g>

  <g class="owl-sparkles" fill="#ffffff"><circle cx="112" cy="260" r="2.8" opacity="0.50"/><circle cx="177" cy="200" r="2.8" opacity="0.60"/><circle cx="167" cy="185" r="2.2" opacity="0.33"/><circle cx="126" cy="312" r="1.4" opacity="0.58"/><circle cx="103" cy="242" r="1.8" opacity="0.59"/><circle cx="173" cy="180" r="1.4" opacity="0.35"/><circle cx="79" cy="175" r="2.8" opacity="0.43"/><circle cx="135" cy="201" r="1.8" opacity="0.60"/><circle cx="120" cy="276" r="2.8" opacity="0.61"/><circle cx="105" cy="258" r="1.4" opacity="0.64"/><circle cx="90" cy="207" r="2.2" opacity="0.27"/><circle cx="130" cy="187" r="1.4" opacity="0.72"/><circle cx="102" cy="323" r="1.4" opacity="0.37"/><circle cx="188" cy="178" r="2.8" opacity="0.79"/><circle cx="104" cy="182" r="1.8" opacity="0.68"/><circle cx="83" cy="184" r="2.2" opacity="0.26"/><circle cx="106" cy="318" r="1.8" opacity="0.39"/><circle cx="56" cy="180" r="2.8" opacity="0.35"/><circle cx="129" cy="242" r="1.8" opacity="0.79"/><circle cx="163" cy="237" r="2.8" opacity="0.31"/><circle cx="107" cy="204" r="2.2" opacity="0.73"/><circle cx="196" cy="265" r="1.4" opacity="0.37"/><circle cx="103" cy="307" r="1.4" opacity="0.27"/><circle cx="63" cy="241" r="1.4" opacity="0.67"/><circle cx="93" cy="217" r="1.4" opacity="0.29"/><circle cx="73" cy="272" r="1.4" opacity="0.58"/><path d="M120 141l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5Z"/><path d="M500 233l2.0 5.0 5.0 2.0-5.0 2.0-2.0 5.0-2.0-5.0-5.0-2.0 5.0-2.0Z"/><path d="M300 52l2.2 5.8 5.8 2.2-5.8 2.2-2.2 5.8-2.2-5.8-5.8-2.2 5.8-2.2Z"/><path d="M70 254l1.7 4.3 4.3 1.7-4.3 1.7-1.7 4.3-1.7-4.3-4.3-1.7 4.3-1.7Z"/></g>
</svg>
</div>
<button id="patronus" class="ink-button">Expecto Patronum</button><button id="final" class="final-envelope">✉ Última carta</button></div>` };
  }
  return {left:'',right:''};
}

function showScreen(screen){
  el('cover').hidden = screen !== 'cover';
  el('letterStage').hidden = screen !== 'letter';
  el('volume').hidden = screen !== 'volume';
  window.scrollTo({top:0, behavior:'instant'});
}

function applyContent(id){
  const {left,right} = pageHTML(id);
  el('leftPage').innerHTML = left;
  el('rightPage').innerHTML = right;
  el('pageNum').textContent = roman[order.indexOf(id)];
  el('prev').disabled = id === order[0];
  el('next').disabled = id === order[order.length - 1];
  el('volume').dataset.ready = '1';
}

function render(id){
  showScreen('volume');
  const spread = el('spread');
  const prevId = current;
  const canAnimate = !REDUCED && prevId && order.includes(prevId) && order.includes(id) && prevId !== id && el('volume').dataset.ready === '1';

  if(!canAnimate){
    spread.classList.remove('turning-next','turning-prev');
    current = id;
    applyContent(id);
    return;
  }

  const forward = order.indexOf(id) > order.indexOf(prevId);
  spread.style.pointerEvents = 'none';
  spread.classList.remove('turning-next','turning-prev');
  void spread.offsetWidth;
  spread.classList.add(forward ? 'turning-next' : 'turning-prev');

  const moving = forward ? el('rightPage') : el('leftPage');
  let swapped = false;
  const doSwap = () => {
    if(swapped) return;
    swapped = true;
    current = id;
    applyContent(id);
  };

  // troca o conteúdo no meio da animação (quando a página está "de lado")
  const midTimer = setTimeout(doSwap, 340);

  const cleanup = () => {
    clearTimeout(midTimer);
    spread.classList.remove('turning-next','turning-prev');
    spread.style.pointerEvents = '';
    moving.removeEventListener('animationend', onEnd);
  };
  const onEnd = () => { doSwap(); cleanup(); };
  moving.addEventListener('animationend', onEnd);
  // fallback de segurança
  setTimeout(() => { if(!swapped) doSwap(); cleanup(); }, 1000);
}

function light(on){document.body.classList.toggle('lit',on);el('lumos').textContent=on?'☾ Nox':'✧ Lumos';el('lumos').setAttribute('aria-pressed',String(on))}

// CAPA → CARTA → MAPA
el('open').onclick = () => {
  el('open').classList.add('unsealed');
  setTimeout(() => showScreen('letter'), 450);
};
el('enterCastle').onclick = () => {
  current = null;
  el('volume').dataset.ready = '0';
  render('map');
};
el('home').onclick = () => {
  current = null;
  el('volume').dataset.ready = '0';
  el('open').classList.remove('unsealed');
  showScreen('cover');
};
el('lumos').onclick = () => light(!document.body.classList.contains('lit'));
el('mapBtn').onclick = () => render('map');
el('prev').onclick = () => render(order[Math.max(0,order.indexOf(current)-1)]);
el('next').onclick = () => render(order[Math.min(order.length-1,order.indexOf(current)+1)]);

el('owl').onclick = () => { find('owl'); modal('Correio de coruja', M.owl); };
el('collection').onclick = () => modal('Gabinete de curiosidades', Object.entries(artifacts).map(([k,v]) => (data.found.includes(k) ? '✦ ' : '○ ') + v).join('\n'));

el('spread').addEventListener('click', e => {
  const b = e.target.closest('button');
  if(!b) return;
  const d = b.dataset;

  if(d.go === 'letter'){
    showScreen('letter');
    return;
  }
  if(d.go){
    render(d.go);
    return;
  }

  if('candle' in d){
    b.classList.add('discovered');
    el('hallNote').textContent = M.candles[+d.candle];
    find('candle');
  }
  if('book' in d){
    const i = +d.book;
    el('miniBook').classList.add('opened');
    el('miniBook').querySelector('.mini-cover').hidden = true;
    el('miniBook').querySelector('.mini-pages').hidden = false;
    el('bookTitle').textContent = M.books[i][0];
    el('bookText').textContent = M.books[i][1];
    if(i === 3) find('book');
  }
  if('star' in d){
    b.classList.add('discovered');
    el('starNote').textContent = M.stars[+d.star];
    const stars = [...document.querySelectorAll('.star')];
    const total = stars.filter(s => s.classList.contains('discovered')).length;
    el('starProgress').textContent = stars.map(s => s.classList.contains('discovered') ? '✦' : '○').join(' ');
    if(total === stars.length){
      el('sky').classList.add('constellation-complete');
      el('starNote').textContent = 'Constelação completa! ' + M.stars[+d.star];
    }
    find('star');
  }
  if('little' in d){
    const i = +d.little, item = M.little[i], preview = el('naturePreview');
    preview.querySelector('img').src = `assets/gallery/${item[2]}`;
    preview.querySelector('img').alt = item[3];
    el('littleNote').textContent = item[1];
    document.querySelectorAll('.postcard').forEach(card => card.classList.remove('selected'));
    b.classList.add('selected');
    find('memory');
  }

  switch(b.id){
    case 'snitch':
      find('snitch');
      b.classList.add('caught');
      modal('Pomo de ouro','Cem pontos imaginários pela curiosidade!');
      break;
    case 'basin': {
      const i = memoryIndex++ % M.memories.length;
      el('memoryNote').textContent = M.memories[i][1];
      el('memoryCount').textContent = `Fragmento ${i+1} de ${M.memories.length}`;
      b.classList.remove('ripple');
      void b.offsetWidth;
      b.classList.add('ripple');
      find('memory');
      break;
    }
    case 'mirror':
      el('mirrorText').textContent = M.mirror[mirrorIndex++ % M.mirror.length];
      b.classList.remove('vision');
      void b.offsetWidth;
      b.classList.add('vision');
      break;
    case 'wishSave':
      data.wish = el('wish').value;
      save();
      toast('Desejo guardado neste navegador.');
      break;
    case 'roomLumos':
      light(true);
      el('doorScene').classList.add('illuminated');
      el('clue').textContent = 'Uma inscrição começa a brilhar.';
      break;
    case 'revelio':
      if(!document.body.classList.contains('lit')){
        el('clue').textContent = 'Experimente Lumos primeiro.';
        break;
      }
      el('doorScene').classList.add('illuminated');
      el('clue').textContent = 'A magia mora nos detalhes. Tente Alohomora.';
      el('alohomora').disabled = false;
      break;
    case 'alohomora':
      el('door').classList.add('unlocked');
      el('secretRoom').hidden = false;
      el('clue').textContent = 'A passagem está aberta.';
      find('door');
      break;
    case 'patronus':
      el('patronusArt').classList.add('summoned');
      toast('Seu Patrono iluminou a sala.');
      break;
    case 'final':
      modal('Uma última carta', M.final);
      break;
  }
});

el('spread').addEventListener('change', e => {
  if(e.target.matches('[data-mission]')){
    let i = +e.target.dataset.mission;
    data.missions = data.missions.filter(x => x !== i);
    if(e.target.checked) data.missions.push(i);
    save();
    el('missionCount').textContent = `${data.missions.length} de ${M.missions.length} pequenas aventuras`;
    el('missionBar').style.width = `${data.missions.length/M.missions.length*100}%`;
  }
});

let audio=null,audioTimer=null,padNodes=[];
function stopAmbient(){
  if(audio){
    clearInterval(audioTimer);
    padNodes.forEach(n => { try{ n.stop(); }catch{} });
    padNodes = [];
    audio.close().catch(() => {});
    audio = null;
  }
  el('music').innerHTML = '♫ <span>Música</span>';
  el('music').setAttribute('aria-pressed','false');
}
el('music').onclick = async () => {
  if(audio){ stopAmbient(); return; }
  try{
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audio = new AudioContext();
    await audio.resume();
    const master = audio.createGain();
    master.gain.value = .022;
    master.connect(audio.destination);
    [130.81,196,261.63].forEach((freq,index) => {
      const osc = audio.createOscillator(), gain = audio.createGain(), lfo = audio.createOscillator(), lfoGain = audio.createGain();
      osc.type = 'sine'; osc.frequency.value = freq;
      gain.gain.value = [.34,.2,.12][index];
      lfo.frequency.value = .08 + index * .025;
      lfoGain.gain.value = 1.8;
      lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
      osc.connect(gain); gain.connect(master);
      osc.start(); lfo.start();
      padNodes.push(osc, lfo);
    });
    let notes = [392,523.25,440,587.33,523.25,392,349.23], i = 0;
    const playBell = () => {
      if(!audio) return;
      const t = audio.currentTime, osc = audio.createOscillator(), gain = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[i++ % notes.length];
      gain.gain.setValueAtTime(.0001, t);
      gain.gain.exponentialRampToValueAtTime(.012, t + 1.1);
      gain.gain.exponentialRampToValueAtTime(.0001, t + 5.5);
      osc.connect(gain); gain.connect(audio.destination);
      osc.start(t); osc.stop(t + 5.6);
    };
    playBell();
    audioTimer = setInterval(playBell, 5200);
    el('music').innerHTML = '♫ <span>Pausar</span>';
    el('music').setAttribute('aria-pressed','true');
  }catch{
    stopAmbient();
    toast('Áudio indisponível neste navegador.');
  }
};

buildLetterPage();
update();