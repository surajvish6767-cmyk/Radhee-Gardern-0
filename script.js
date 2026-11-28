/* Radhee's Garden: pages, games, saved place, music and voice note */
(() => {
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Photos and voice are read from the sections at the top of the HTML. */
const slot = k => $(`#my-photos [data-slot="${k}"]`);
const srcOf = el => ((el && el.getAttribute('src')) || '').trim() || null;
const MEDIA = {
  voice: srcOf($('#my-voice')),
  photos: Object.fromEntries([...document.querySelectorAll('#my-photos [data-slot]')].map(el => [el.dataset.slot, srcOf(el)]))
};
function h(tag, props, ...kids){
  const el = document.createElement(tag);
  for (const [k,v] of Object.entries(props || {})){
    if (v === undefined || v === false || v === null) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
  return el;
}
const btn = (label, onclick, props) => h('button', {type:'button', onclick, ...props}, label);

/* ---------- saved place ---------- */
const KEY = 'radhee-garden-v2';
const fresh = () => ({in:false, page:0, found:{}, ext:{}, cleared:{}, music:true});
function load(){
  try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && typeof j === 'object' && j.found && j.cleared) return Object.assign(fresh(), j); } catch (e) {}
  return fresh();
}
let S = load();
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- flowers ---------- */
let uid = 0;
const LILY = {pink:['#b31f62','#f07fab','#fff0f6'], blue:['#2b4fae','#7ea6f0','#eef4ff'], white:['#c9b25a','#f6ecf7','#ffffff'], coral:['#b8304a','#f78f86','#fff1e8']};
const ORCHID = {white:['#ffffff','#ecdcf6','#a96cc4','#b0267f'], violet:['#e3c9fb','#9b63d6','#6a2fa6','#7d1670'], gold:['#fff3d2','#f4c875','#c9862c','#a8305a']};
function lily(hue, still){
  const c = LILY[hue] || LILY.pink, id = 'fl' + (uid++);
  const shape = 'M0 0C15-9 37-38 28-64C22-80 7-84 0-99C-7-84-22-80-28-64C-37-38-15-9 0 0Z';
  const dots = [[-7,-24],[6,-27],[-2,-35],[10,-40],[-11,-37],[3,-46]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="${c[0]}" opacity=".75"/>`).join('');
  const petals = [0,120,-120,60,180,-60].map((a,i) => {
    const open = still ? `transform="rotate(${a})"` : `class="pt" style="--a:${a}deg;--c:${((i%3)-1)*11}deg;--i:${i}"`;
    return `<g ${open}><g transform="scale(${i<3?.8:1} 1)"><path d="${shape}" fill="url(#${id})" stroke="${c[0]}" stroke-opacity=".35"/><path d="M0-6Q4-46 0-84" fill="none" stroke="${c[0]}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>${dots}</g></g>`;
  }).join('');
  const stamens = [-148,-96,-38,22,78,134].map(a => `<g transform="rotate(${a})"><path d="M0 0Q9-22 3-45" fill="none" stroke="#e4efc0" stroke-width="1.8"/><ellipse cx="3" cy="-46" rx="6" ry="2.4" fill="#8f3d1d"/></g>`).join('');
  return `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="98"><stop offset=".08" stop-color="#d9e39a"/><stop offset=".26" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient></defs>${petals}<g ${still?'':'class="st"'}>${stamens}<circle r="5" fill="#bcd37a"/></g>`;
}
function orchid(hue, still){
  const c = ORCHID[hue] || ORCHID.white, id = 'fl' + (uid++);
  const part = (i, turn, inner) => `<g ${still?'':`class="op" style="--c:${turn}deg;--i:${i}"`}>${inner}</g>`;
  const sepal = 'M0 0C30-15 33-66 0-88C-33-66-30-15 0 0Z', wing = 'M0 0C14-50 74-62 91-24C102 10 52 38 0 0Z';
  const veins = ['M4-2Q38-30 74-28','M5 0Q44-12 82-8','M4 2Q36 8 66 12','M3-4Q22-34 46-42'].map(d => `<path d="${d}" fill="none" stroke="${c[2]}" stroke-opacity=".5" stroke-width="1.1" stroke-linecap="round"/>`).join('');
  const sep = a => `<g transform="rotate(${a})"><path d="${sepal}" fill="url(#${id})" stroke="${c[2]}" stroke-opacity=".35"/><path d="M0-8V-70" stroke="${c[2]}" stroke-opacity=".4" fill="none"/></g>`;
  const pet = s => `<g transform="scale(${s} 1)"><path d="${wing}" fill="url(#${id})" stroke="${c[2]}" stroke-opacity=".35"/>${veins}</g>`;
  return `<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="94"><stop offset=".08" stop-color="${c[2]}"/><stop offset=".4" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></radialGradient></defs>${part(0,-35,sep(0))}${part(1,40,sep(142))}${part(2,-40,sep(-142))}${part(3,-50,pet(1))}${part(4,50,pet(-1))}${part(5,0,`<path d="M0 3C12 8 34 8 29 28C25 41 12 36 8 30C16 46 8 58 0 62C-8 58-16 46-8 30C-12 36-25 41-29 28C-34 8-12 8 0 3Z" fill="${c[3]}"/><path d="M-4 60Q-14 70-19 61M4 60Q14 70 19 61" fill="none" stroke="${c[3]}" stroke-width="2" stroke-linecap="round"/><ellipse cy="19" rx="7" ry="10" fill="#ffd35c"/><circle cx="-2" cy="22" r="1.4" fill="${c[3]}"/><circle cx="3" cy="17" r="1.4" fill="${c[3]}"/><path d="M-8 2C-10-14 10-14 8 2C5 11-5 11-8 2Z" fill="#fffaf2" stroke="${c[2]}" stroke-opacity=".4"/>`)}`;
}
const draw = (kind, hue, still) => (kind === 'orchid' ? orchid : lily)(hue, still);
const flowerSVG = (kind, hue, cls = '') => `<svg class="bloom flower ${cls}" viewBox="-105 -105 210 210" aria-hidden="true">${draw(kind, hue)}</svg>`;
const openSoon = root => setTimeout(() => root.querySelectorAll('.flower.auto').forEach(f => f.classList.add('open')), 120);

const STEMS = [[200,128,'lily','pink',1.02,8],[104,168,'orchid','white',.8,-18],[300,166,'orchid','violet',.8,18],[138,82,'lily','white',.66,-22],[268,80,'lily','coral',.66,24],[142,252,'lily','blue',.7,-34],[262,250,'orchid','gold',.68,26]];
function bouquet(still){
  const stems = STEMS.map(([x,y]) => `<path d="M${x} ${y}Q${(x+200)/2} ${y+130} 200 392" fill="none" stroke="#5f9a6c" stroke-width="5" stroke-linecap="round"/>`).join('');
  const leaves = [[96,262,-52],[304,258,52],[118,118,-34],[290,122,36],[200,52,0],[66,214,-76],[338,214,76]].map(([x,y,a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 44C28 18 24-24 0-48C-24-24-28 18 0 44Z" fill="#477c5b"/>`).join('');
  const heads = [3,4,1,2,5,6,0].map(i => { const [x,y,k,hue,sc,r] = STEMS[i]; return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${sc})"><g ${still?'':'class="flower auto"'}>${draw(k,hue,still)}</g></g>`; }).join('');
  return `${leaves}${stems}${heads}<path d="M96 286Q200 346 304 286L232 452Q200 466 168 452Z" fill="#ead9ee"/><path d="M96 286Q160 340 232 452Q200 466 168 452Z" fill="#fbf0e6"/><g ${still?'':'class="ribbon"'}><path d="M146 382Q200 402 254 382L248 402Q200 420 152 402Z" fill="#c93873"/><path d="M200 398C160 366 134 396 158 410C174 418 192 408 200 398C208 408 226 418 242 410C266 396 240 366 200 398Z" fill="#e0558d"/><path d="M196 402L168 458L184 452L190 466L204 406ZM204 402L232 458L216 452L210 466L196 406Z" fill="#c93873"/><circle cx="200" cy="400" r="9" fill="#a92a60"/></g>`;
}

/* ---------- falling petals ---------- */
const cv = $('#petals'), cx = cv.getContext('2d');
let W = 0, H = 0, frozen = false, bits = [];
function size(){ const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W*d; cv.height = H*d; cx.setTransform(d,0,0,d,0,0); }
addEventListener('resize', size); size();
const TINTS = ['#f7b1ca','#ffe3ee','#c9a6f2','#f28cb1'];
function petal(x, y, vx, vy, life){
  if (calm || bits.length > 110) return;
  bits.push({x,y,vx,vy,life,r:4+Math.random()*5,a:Math.random()*6.3,s:(Math.random()-.5)*.04,c:TINTS[Math.random()*TINTS.length|0],t:Math.random()*100});
}
function burst(el, n){
  if (!el || !el.isConnected) return;
  const b = el.getBoundingClientRect();
  for (let i=0;i<n;i++){ const a = Math.random()*6.283, v = 1+Math.random()*3; petal(b.left+b.width/2, b.top+b.height/2, Math.cos(a)*v, Math.sin(a)*v-1.4, 110+Math.random()*80); }
}
let last = 0, since = 0;
function tick(now){
  const dt = Math.min((now - (last || now))/16.7, 3); last = now;
  if (!frozen && (since += dt) > 70 && !document.hidden){ since = 0; petal(Math.random()*W, -12, 0, .7+Math.random(), 1200); }
  cx.clearRect(0,0,W,H);
  bits = bits.filter(p => p.life > 0 && p.y < H+30);
  for (const p of bits){
    if (!frozen){ p.t += dt; p.life -= dt; p.a += p.s*dt; p.vx *= Math.pow(.975,dt); p.vy += (1.05-p.vy)*.02*dt; p.x += (p.vx+Math.sin(p.t/34)*.5)*dt; p.y += p.vy*dt; }
    cx.save(); cx.translate(p.x,p.y); cx.rotate(p.a); cx.globalAlpha = Math.max(0, Math.min(.7, p.life/60)); cx.fillStyle = p.c;
    cx.beginPath(); cx.moveTo(0,-p.r); cx.bezierCurveTo(p.r,-p.r*.6,p.r*.7,p.r*.8,0,p.r); cx.bezierCurveTo(-p.r*.7,p.r*.8,-p.r,-p.r*.6,0,-p.r); cx.fill(); cx.restore();
  }
  requestAnimationFrame(tick);
}
if (!calm) requestAnimationFrame(tick);

/* ---------- soft music box, made in the page ---------- */
let ac, master, playing = false, timer, nextAt = 0, beat = 0;
const CHORDS = [[62,66,69,74],[59,62,66,71],[55,59,62,67],[57,61,64,69]], PATTERN = [0,1,2,3,2,1,3,2];
function tone(midi, at, vol){
  const f = 440*Math.pow(2,(midi-69)/12);
  [[1,vol],[2,vol*.22],[3,vol*.06]].forEach(([m,v]) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f*m; o.connect(g); g.connect(master);
    g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(v,at+.02); g.gain.exponentialRampToValueAtTime(.0001,at+2.4/m); o.start(at); o.stop(at+2.5);
  });
}
function schedule(){
  while (nextAt < ac.currentTime + .6){
    const ch = CHORDS[(beat/8|0)%CHORDS.length], k = beat%8;
    tone(ch[PATTERN[k]]+12, nextAt, .09); if (k === 0) tone(ch[0]-12, nextAt, .11);
    nextAt += k === 7 ? .72 : .48; beat++;
  }
}
function sound(on){
  try {
    if (!ac){ if (!on) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); master = ac.createGain(); master.connect(ac.destination); }
    playing = on; clearInterval(timer);
    if (on){ ac.resume(); master.gain.setTargetAtTime(.8, ac.currentTime, .2); nextAt = ac.currentTime + .1; timer = setInterval(schedule, 150); schedule(); }
    else master.gain.setTargetAtTime(0, ac.currentTime, .1);
  } catch (e) {}
}
const musicLabel = () => { $('#music').textContent = S.music ? 'Music on' : 'Music off'; $('#music').setAttribute('aria-pressed', S.music); };
document.addEventListener('visibilitychange', () => { if (ac && playing) document.hidden ? ac.suspend() : ac.resume(); });

/* ---------- saving files and the voice note ---------- */
let saver = null;
const ready = (async () => {
  if (window.claude && window.claude.use) saver = await window.claude.use('downloads');
  else saver = {save: async ({filename, data}) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; a.click(); }};
})().catch(() => {});
async function offer(filename, data, msg, done = 'Saved. It is yours to keep.'){
  try { await saver.save({filename, data}); msg.textContent = done; }
  catch (err) { msg.textContent = err && err.code === 'declined' ? 'Not saved. Tap again whenever you like.' : err && err.code === 'rate_limited' ? 'Give it a moment, then tap again.' : 'This view could not save the file. Try opening the page in your browser.'; }
}
async function keepImage(msg){
  try {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1440" viewBox="0 0 450 600"><rect width="450" height="600" fill="#2a1640"/><g transform="translate(25 35)">${bouquet(true)}</g></svg>`;
    const img = new Image();
    await new Promise((ok,no) => { img.onload = ok; img.onerror = no; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    try { await document.fonts.load('100px "Style Script"'); } catch (e) {}
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1440; const g = c.getContext('2d'); g.drawImage(img,0,0);
    g.fillStyle = '#fbf1f5'; g.textAlign = 'center';
    g.font = '110px "Style Script","Snell Roundhand",cursive'; g.fillText('For my Radhee',540,1300);
    g.font = '40px "Newsreader",Georgia,serif'; g.fillText('from Suraj',540,1375);
    await offer('Radhee-bouquet.png', await new Promise(ok => c.toBlob(ok,'image/png')), msg);
  } catch (e) { msg.textContent = 'The picture could not be made. A screenshot will keep it too.'; }
}
const voice = MEDIA.voice ? new Audio(MEDIA.voice) : null;
const quiet = () => { if (voice) voice.pause(); };
function downloadVoice(msg){
  const name = 'For-your-low-days.mp4', done = 'Saved. Now my voice can stay with you.';
  if (MEDIA.voice.startsWith('data:')){
    const bytes = Uint8Array.from(atob(MEDIA.voice.split(',')[1]), ch => ch.charCodeAt(0));
    return offer(name, new Blob([bytes], {type:'video/mp4'}), msg, done);
  }
  const type = (MEDIA.voice.split('?')[0].match(/\.(\w+)$/) || [])[1] || 'mp4';
  const a = h('a', {href:MEDIA.voice, download:`For-your-low-days.${type}`, target: location.protocol === 'file:' ? '_blank' : null});
  a.click(); msg.textContent = done;
}
function player(){
  const prog = h('div'), msg = h('p', {class:'ui', 'aria-live':'polite'}, voice ? '' : "Suraj's voice note will be added here.");
  const play = btn('Play my voice', () => { if (voice.paused) voice.play().catch(() => msg.textContent = 'It could not play. Tap again.'); else voice.pause(); }, {class:'main', disabled:!voice});
  const keep = btn('Download my voice note', () => downloadVoice(msg), {class:'keepvoice', disabled:true});
  ready.then(() => { keep.disabled = !(voice && saver); if (voice && !saver) msg.textContent = 'This view cannot download. Try opening the link in your phone browser.'; });
  if (voice){
    voice.onplay = () => { play.textContent = 'Pause'; sound(false); };
    voice.onpause = () => { play.textContent = 'Play my voice'; if (S.music && S.in) sound(true); };
    voice.ontimeupdate = () => prog.style.width = (100*voice.currentTime/(voice.duration||1)) + '%';
  }
  const how = h('div', {class:'howto'},
    h('span', {html:'<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M8 26v-6a16 16 0 0132 0v6" fill="none" stroke="#f5a3c0" stroke-width="4" stroke-linecap="round"/><rect x="3" y="22" width="11" height="16" rx="5" fill="#f5a3c0"/><rect x="34" y="22" width="11" height="16" rx="5" fill="#f5a3c0"/></svg>'}),
    h('p', {}, 'Download this and keep it with you. Whenever you feel low just listen to it without coming back to this page.'),
    h('p', {}, 'Put your earphones on, find a quiet spot, close your eyes and just listen.'),
    h('p', {class:'ui'}, 'iPhone: open the Files app and look in Downloads. If a share menu appears, choose Save to Files. Android: look in Downloads.'));
  return h('div', {class:'player'}, h('div', {class:'bar'}, prog), h('div', {class:'row'}, play, keep), msg, how);
}

/* ---------- game helpers ---------- */
const frame = (viewBox, inner, label) => h('div', {class:'scene', html:`<svg viewBox="${viewBox}" role="img" aria-label="${label}">${inner}</svg>`});
function spot(api, goal, label, box){
  return btn('', e => api.win(goal, e.currentTarget), {class:'spot', 'data-g':goal, 'aria-label':label, style:box});
}
function choices(api, goal, options, wrongText, cls = 'row'){
  const list = options.map(([label, right, dot]) => {
    const b = btn(dot ? [h('i', {style:`background:${dot}`}), label] : label, () => {
      if (right) api.win(goal, b);
      else { b.classList.add('wrong'); api.say(wrongText); }
    }, {class:'choice' + (dot ? ' swatch' : '')});
    if (right) b.dataset.g = goal;
    return b;
  });
  return {el:h('div', {class:cls}, list), sync(){ if (api.has(goal)) list.forEach((b,i) => { b.classList.add(options[i][1] ? 'right' : 'wrong'); b.disabled = true; }); }};
}
function holder(api, goal, label, ms, onProgress){
  let p = api.has(goal) ? 1 : 0, on = false, raf = 0, prev = 0;
  const b = btn(label, e => { if (e.detail === 0) start(); }, {class:'holdbtn', 'data-g':goal});
  const paint = () => { b.style.setProperty('--p', (p*100) + '%'); if (onProgress) onProgress(p); };
  function loop(now){
    if (!on || !b.isConnected) return;
    p = Math.min(1, p + Math.max(0, now-prev)/ms); prev = now; paint();
    if (p >= 1){ stop(); api.win(goal, b); return; }
    raf = requestAnimationFrame(loop);
  }
  function start(){ if (on || p >= 1) return; on = true; frozen = true; prev = performance.now(); raf = requestAnimationFrame(loop); }
  function stop(){ if (on && p < 1) api.say('Keep holding, just a little longer.'); on = false; frozen = false; cancelAnimationFrame(raf); }
  b.addEventListener('pointerdown', start);
  ['pointerup','pointercancel','pointerleave'].forEach(t => b.addEventListener(t, stop));
  b.addEventListener('contextmenu', e => e.preventDefault());
  return {el:b, sync(){ if (api.has(goal)){ p = 1; b.disabled = true; } paint(); }};
}
const mark = (root, api) => root.querySelectorAll('[data-g]').forEach(el => el.classList.toggle('found', api.has(el.dataset.g)));

/* ---------- the pages ---------- */
const PAGES = [
{id:'bloom', sky:'#1a1236', flower:null, when:'For my Radhee', title:'The first bloom 🌷',
 text:'Wake the flower. Then find the two lights, one is me and one is you.',
 goals:[['bud','Tap the closed flower.','This garden opens for one person only. You.'],
        ['me','Find the blue light near the top.','This light is me. I never planned on finding you.'],
        ['you','Find the pink light near the bottom.','This light is you. Choosing you was the best decision of my love life.']],
 done:'We were never meant to meet. Choosing you was still the best decision of my love life.',
 build(root, api){
  const bud = btn('', () => api.win('bud', bud), {id:'bud', 'data-g':'bud', 'aria-label':'The closed flower', html:flowerSVG('lily','pink')});
  bud.querySelector('.flower').insertAdjacentHTML('afterbegin','<g class="stem"><path d="M0 40Q-8 76 4 108" fill="none" stroke="#5f9a6c" stroke-width="5" stroke-linecap="round"/><path d="M0 82C-26 82-44 66-48 48C-24 50-8 62 0 82Z" fill="#477c5b"/></g>');
  const me = btn('', () => api.win('me', me), {class:'light me', 'data-g':'me', 'aria-label':'A blue light'});
  const you = btn('', () => api.win('you', you), {class:'light you', 'data-g':'you', 'aria-label':'A pink light'});
  const area = h('div', {class:'bloomarea'}, bud, me, you); root.append(area);
  return () => { const open = api.has('bud'); area.classList.toggle('live', open); me.disabled = !open || api.has('me'); you.disabled = !open || api.has('you'); mark(area, api);
    if (open) setTimeout(() => bud.querySelector('.flower').classList.add('open'), 60); };
 }},

{id:'dress', sky:'#14295c', flower:['lily','blue'], when:'A winter day, early November', title:'The blue dress 💙',
 text:'Find the day I first saw you. Two clues hide in the room.',
 goals:[['window','Tap the window.','It was winter outside. For a few seconds I forgot everything except you.'],
        ['calendar','Tap the calendar.','Early November. An ordinary office month, until I looked at your desk.'],
        ['colour','Choose the colour of your dress.','Blue. You were sitting at your desk, and I was completely lost.'],
        ['stay','Press and hold the button to stay in that moment.','What a beauty my eyes had found.']],
 done:'That is the day my eyes found you.',
 photo:['dress','The blue day','Because this is the colour my eyes still remember.'],
 build(root, api){
  const room = frame('0 0 320 176', `<rect width="320" height="176" fill="#2b3a73"/><rect x="22" y="18" width="86" height="82" rx="4" fill="#a9c2f5" stroke="#eef2ff" stroke-width="5"/><path d="M65 18v82M22 59h86" stroke="#eef2ff" stroke-width="3"/><g fill="#fff"><circle cx="36" cy="32" r="2.5"/><circle cx="52" cy="48" r="2"/><circle cx="84" cy="30" r="2"/><circle cx="96" cy="74" r="2.5"/><circle cx="40" cy="82" r="2"/><circle cx="76" cy="90" r="2"/></g><rect x="226" y="22" width="66" height="62" rx="5" fill="#fbf3e9"/><path d="M226 27a5 5 0 015-5h56a5 5 0 015 5v13h-66z" fill="#c93873"/><text x="259" y="70" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="22" fill="#3b2541">NOV</text><rect x="136" y="52" width="48" height="76" rx="14" fill="#1d2550"/><path class="dress" d="M148 62h24l-4 30 22 48h-60l22-48z"/><rect x="40" y="128" width="240" height="10" rx="4" fill="#b88b74"/><path d="M58 138v38M262 138v38" stroke="#8d6452" stroke-width="8"/><path d="M232 128v-26l-16-12" stroke="#f6c76e" stroke-width="4" fill="none" stroke-linecap="round"/>`, 'An office desk on a winter day');
  room.append(spot(api,'window','The window','left:4%;top:6%;width:33%;height:56%'), spot(api,'calendar','The calendar','left:67%;top:8%;width:28%;height:45%'));
  const c = choices(api,'colour',[['Pink',false,'#f28cb1'],['White',false,'#ffffff'],['Blue',true,'#4f86f0'],['Black',false,'#111111']],'Not that one. Close your eyes and think of that winter day.');
  const hold = holder(api,'stay','Hold to stay in that moment',2200);
  root.append(room, h('p',{class:'ui'},'What colour were you wearing?'), c.el, hold.el);
  return () => { mark(room, api); c.sync(); hold.sync(); room.querySelector('.dress').classList.toggle('found', api.has('colour')); };
 }},

{id:'query', sky:'#241d52', flower:['orchid','white'], when:'Soon after, at the office', title:'One silly question 💬',
 text:'Search the desk, then put our beginning back in order.',
 goals:[['ask','Look inside the folder.','My work question was silly. I am so glad I asked it.'],
        ['heart','Look inside the pen cup.','Somewhere between those little office talks, you started to matter to me.'],
        ['order','Tap what happened first, then next, then last.','A question, then your friend, then you and me. That is how we began.']],
 done:'The smallest question led me to you.',
 photo:['met','Where we began','Because a silly work question is where all of this started.'],
 build(root, api){
  const icon = {folder:'<path d="M3 10h13l4 5h17v18H3z" fill="#f6c76e"/>', cup:'<path d="M12 18h16l-2 18H14z" fill="#8db4f5"/><path d="M16 18L12 4M20 18V6M24 18l5-13" stroke="#fbf3e9" stroke-width="3" stroke-linecap="round"/>', phone:'<rect x="6" y="18" width="28" height="16" rx="4" fill="#b58cf0"/><path d="M8 14q12-12 24 0" stroke="#b58cf0" stroke-width="6" fill="none" stroke-linecap="round"/>'};
  const obj = (key, label, goal) => btn([h('span',{html:`<svg viewBox="0 0 40 40" aria-hidden="true">${icon[key]}</svg>`}), label], e => goal ? api.win(goal, e.currentTarget) : api.say('Only the office phone. Keep looking.'), {class:'obj','data-g':goal});
  const desk = h('div',{class:'objects'}, obj('folder','Folder','ask'), obj('phone','Phone'), obj('cup','Pen cup','heart'));
  const steps = [['You and me, talking',3],['A silly work question',1],['Getting close to your friend',2]];
  const list = steps.map(([label,n]) => { const num = h('b'); const b = btn([num,label], () => {
      if (api.has('order')) return; const done = api.ext.n || 0;
      if (n === done+1){ api.ext.n = n; save(); api.say(n < 3 ? 'Yes. And then?' : ''); sync(); if (n === 3) api.win('order', b); }
      else if (n > done) api.say('Not yet. Think about how it really started.');
    }, {class:'step'}); b.n = n; b.num = num; return b; });
  const stack = h('div',{class:'stack'}, list);
  function sync(){ const done = api.has('order') ? 3 : (api.ext.n || 0); list.forEach(b => { const on = b.n <= done; b.classList.toggle('done', on); b.num.textContent = on ? b.n : ''; }); mark(desk, api); }
  root.append(desk, h('p',{class:'ui'},'How did we start talking?'), stack);
  api.hintEl = g => g === 'order' ? list.find(b => b.n === (api.ext.n || 0)+1) : null;
  return sync;
 }},

{id:'seat', sky:'#33204f', flower:['lily','white'], when:'The new office', title:'The seat beside you 🪑',
 text:'We shifted to a new office. Find two clues, then show where I sat.',
 goals:[['box','Open the moving box.','A new office and new desks. It turned out to be a new chapter for us.'],
        ['leave','Check the bag with the leave tag.','My friend was on leave. That leave turned out to be my luck.'],
        ['seat','Choose the chair right next to yours.','This seat. From here, you became my best friend.']],
 done:'Best friends. I love that this is part of us.',
 photo:['office','My seat beside you','Because that seat gave me my best friend.'],
 build(root, api){
  const chair = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4h14v14H9zM6 20h20v4H6zM9 24v6M23 24v6" fill="currentColor" stroke="currentColor" stroke-width="2"/></svg>';
  const seats = Array.from({length:6}, (_,i) => { const hers = i === 5, right = i === 4;
    const label = h('span', {}, hers ? 'You' : 'Empty');
    const b = btn([h('span',{html:chair}), label], () => { if (hers) api.say('That one is yours. Where did I sit?'); else if (right) api.win('seat', b); else api.say('Too far. I sat right beside you.'); }, {class:'seat' + (hers?' hers':''), 'aria-label': hers ? 'Your seat' : `Empty seat, row ${i<3?1:2}, place ${i%3+1}`});
    if (right){ b.dataset.g = 'seat'; b.label = label; } return b; });
  const thing = (goal, label, art) => btn([h('span',{html:`<svg viewBox="0 0 40 40" aria-hidden="true">${art}</svg>`}), label], e => api.win(goal, e.currentTarget), {class:'obj','data-g':goal});
  const pair = h('div',{class:'pair'}, thing('box','Moving box','<path d="M5 14h30v22H5z" fill="#c99a6b"/><path d="M5 14l6-8h18l6 8" fill="#dfb98d"/><path d="M20 6v18" stroke="#8d6452" stroke-width="3"/>'), thing('leave','On leave','<path d="M7 15h26v21H7z" fill="#b58cf0"/><path d="M14 15V9h12v6" stroke="#b58cf0" stroke-width="3" fill="none"/><path d="M23 20h9v9h-9z" fill="#fbf3e9"/>'));
  const floor = h('div',{class:'floor'}, seats);
  root.append(pair, h('p',{class:'ui'},'Where did I sit?'), floor);
  return () => { mark(pair, api); const s = seats[4]; if (api.has('seat')){ s.classList.add('mine'); s.label.textContent = 'Me'; } };
 }},

{id:'temple', sky:'#46242f', flower:['orchid','gold'], when:'After office hours', title:'Our first date 🪔',
 text:'Tell me where we went. Then light the three lamps.',
 goals:[['place','Choose where we went.','ISKCON. After office hours, our very first date.'],
        ['d1','Light the first lamp.','The office day ended, and ours was just beginning.'],
        ['d2','Light the second lamp.','No big plan. Just you, me and a temple.'],
        ['d3','Light the third lamp.','I am glad our first date began in a place like that.']],
 done:'That evening still glows for me.',
 photo:['temple','Date number one','Because our first date began here, right after office.'],
 build(root, api){
  const sceneEl = frame('0 0 320 190', `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5a2f55"/><stop offset="1" stop-color="#c76a4a"/></linearGradient></defs><rect width="320" height="190" fill="url(#dusk)"/><circle cx="262" cy="36" r="14" fill="#ffe7ad"/><g fill="#2c1630"><path d="M130 120V74q4-38 30-56q26 18 30 56v46z"/><path d="M70 120V90q3-24 22-36q19 12 22 36v30zM206 120V90q3-24 22-36q19 12 22 36v30z"/><path d="M48 112h224v78H48z"/></g><path d="M160 18V4l14 5-14 5" stroke="#f6c76e" stroke-width="2" fill="#f6c76e"/><path d="M144 150v-14q2-14 16-20q14 6 16 20v14z" fill="#f6c76e" opacity=".75"/>`, 'A temple at dusk');
  const diyas = ['d1','d2','d3'].map((g,i) => btn('', e => { if (!api.has('place')) return api.say('First tell me where we went.'); api.win(g, e.currentTarget); }, {class:'diya','data-g':g,'aria-label':`Lamp ${i+1}`, html:`<svg viewBox="0 0 100 86"><g class="fire"><circle cx="50" cy="28" r="36" fill="#ffc45a" opacity=".3"/><g class="flame"><path d="M50 6C60 20 64 31 50 38C36 31 40 20 50 6Z" fill="#ffb43d"/><path d="M50 20C55 27 56 33 50 36C44 33 45 27 50 20Z" fill="#fff3c4"/></g></g><path d="M12 44Q50 54 88 44Q80 74 50 76Q20 74 12 44Z" fill="#c26a43"/><path d="M12 44Q50 34 88 44Q50 54 12 44Z" fill="#8c4228"/></svg>`}));
  sceneEl.append(h('div',{class:'diyas'}, diyas));
  const c = choices(api,'place',[['A café',false],['The cinema',false],['ISKCON temple',true],['A long drive',false]],'Not there. Our first date was somewhere special.');
  root.append(h('p',{class:'ui'},'Where was our first date?'), c.el, sceneEl);
  return () => { c.sync(); mark(sceneEl, api); };
 }},

{id:'tattoo', sky:'#37183d', flower:['lily','coral'], when:'Our first full day together', title:'Two tattoos 🖋️',
 text:'The day of your very first tattoo. Do you remember what I did?',
 goals:[['bottle','Tap the little ink bottle.','Your first tattoo, and I was right there with you.'],
        ['why','Choose why I got a tattoo too.','Because I did not want you to be alone in the pain.'],
        ['ink','Press and hold to draw our two lines.','Your pain, with mine right beside it.']],
 done:'You did not go through it alone.',
 photo:['tattoo','Yours and mine','Because that day I wanted to share even your pain.'],
 build(root, api){
  const bottle = btn('', e => api.win('bottle', e.currentTarget), {class:'obj','data-g':'bottle','aria-label':'An ink bottle', html:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 4h10v8H15z" fill="#fbf3e9"/><path d="M10 17q0-5 5-5h10q5 0 5 5v16q0 4-4 4H14q-4 0-4-4z" fill="#6f58b8"/><path d="M20 20q8 9 0 12q-8-3 0-12" fill="#f5a3c0"/></svg>'});
  const c = choices(api,'why',[['I wanted a new look',false],['So you would not be alone in the pain',true],['The artist had free time',false]],'No. My reason was you.','stack');
  const holdWrap = h('div',{class:'game', html:'<svg class="ink" viewBox="0 0 300 100" role="img" aria-label="Two ink lines side by side"><g fill="none" stroke-linecap="round" stroke-width="4"><path pathLength="1" stroke="#8db4f5" d="M12 30C60 8 92 72 150 50C176 40 168 18 150 28C130 40 156 70 192 62C232 54 250 36 288 46"/><path pathLength="1" stroke="#f5a3c0" d="M12 72C58 96 96 30 150 50C124 62 132 84 150 72C170 58 144 32 190 40C232 48 252 68 288 60"/></g></svg>'});
  const hold = holder(api,'ink',"Hold, I'm with you",2200, p => holdWrap.querySelectorAll('path').forEach(l => l.style.strokeDashoffset = 1-p));
  holdWrap.append(hold.el);
  root.append(h('div',{class:'ask'}, bottle, h('p',{class:'ui'},'Why did I get one too?')), c.el, holdWrap);
  return () => { bottle.classList.toggle('found', api.has('bottle')); c.sync(); hold.sync(); };
 }},

{id:'nights', sky:'#0c1033', flower:['orchid','violet'], when:'So many nights', title:'Goodnight on video 🌙',
 text:'Switch off the light. Three stars are hiding in our night.',
 goals:[['lamp','Switch off the light.','Lights off. Our call stays on.'],
        ['s1','Find a star near the top left.','I watched you sleep and kept admiring you.'],
        ['s2','Find a star on the right side.','Those nights we shared our own little space.'],
        ['s3','Find a star low on the left.','Even without a single word, seeing you was enough.']],
 done:"Sleep well. I'm still here on the call.",
 photo:['nights','Our late nights','Because even while you slept, I could not stop admiring you.'],
 build(root, api){
  const lamp = btn('Switch off the light', () => api.win('lamp', lamp), {class:'lamp','data-g':'lamp'});
  const star = (g, pos, n) => btn(h('span',{},'✦'), e => api.win(g, e.currentTarget), {class:'star','data-g':g,'aria-label':`Hidden star ${n}`,style:pos});
  const stars = [star('s1','left:9%;top:11%',1), star('s2','right:8%;top:36%',2), star('s3','left:16%;bottom:23%',3)];
  const call = h('div',{class:'call'}, h('div',{class:'moon'}), stars, lamp); root.append(call);
  return () => { const dark = api.has('lamp'); call.classList.toggle('dark', dark); stars.forEach(s => s.disabled = !dark); lamp.disabled = dark; lamp.textContent = dark ? 'Goodnight' : 'Switch off the light'; mark(call, api); };
 }},

{id:'flowers', sky:'#3a1a46', flower:['lily','pink'], when:'Every time we met', title:'Flowers for you 🌸',
 text:'I hid five flowers under these leaves. Collect them all.',
 goals:[['f0','A flower hides under a leaf in the top row.','I loved bringing you flowers.'],
        ['f2','Try the top right leaf.','Every time we saw each other, we came a little closer.'],
        ['f3','Look on the left of the middle row.','No one else knew what was growing between us.'],
        ['f5','Look on the right of the middle row.','Maybe even we did not know how close we were getting.'],
        ['f7','Look in the middle of the bottom row.','And I would still bring you more.']],
 done:'Your hands are full of flowers now.',
 photo:['flowers','You, with flowers','Because in my memories, flowers and you belong together.'],
 build(root, api){
  const kinds = {0:['lily','pink'],2:['orchid','white'],3:['lily','coral'],5:['orchid','violet'],7:['lily','white']};
  const tiles = Array.from({length:9}, (_,i) => { const g = kinds[i] ? 'f'+i : null;
    const prize = g ? `<svg class="prize flower" viewBox="-105 -105 210 210" aria-hidden="true">${draw(...kinds[i])}</svg>` : '';
    const b = btn('', () => { if (g) return api.win(g, b); const m = api.ext.moved || (api.ext.moved = []); if (!m.includes(i)) m.push(i); save(); b.classList.add('moved'); api.say('Only a leaf here. Look again.'); },
      {class:'leaf','data-g':g,'aria-label':`Leaf ${i+1}`, html:`${prize}<svg class="cover" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${(i*47)%70-35} 50 50)"><path d="M50 4C92 28 92 74 50 96C8 74 8 28 50 4Z" fill="${i%2?'#3f7a58':'#569a6a'}"/><path d="M50 12V90M50 40L72 28M50 58L28 44M50 72L70 60" stroke="#a9d3a5" stroke-width="2" fill="none" opacity=".7"/></g></svg>`});
    b.i = i; b.g = g; return b; });
  const grid = h('div',{class:'leaves'}, tiles); root.append(grid);
  return () => tiles.forEach(b => { const on = b.g ? api.has(b.g) : (api.ext.moved || []).includes(b.i); b.classList.toggle('moved', on); if (b.g && on) setTimeout(() => b.querySelector('.flower').classList.add('open'), 60); });
 }},

{id:'firsts', sky:'#2d1b55', flower:['orchid','white'], when:'All along the way', title:'Every first ✨',
 text:'I remember every detail. Turn the cards and match each pair.',
 goals:[['hug','Match the two glowing cards.','The first time you hugged me. I remember every detail.'],
        ['kiss','Match the two glowing cards.','The first time you kissed me. That one stays with me.'],
        ['smile','Match the two glowing cards.','The first smile of yours that came because of me.']],
 done:'You gave me moments I can still see clearly.',
 photo:['firsts','That smile','Because this smile makes me happy I was there to see it.'],
 build(root, api){
  const names = {hug:['First hug','orchid','white'], kiss:['First kiss','lily','coral'], smile:['First smile','orchid','violet']};
  let open = [], busy = false;
  const cards = ['smile','hug','kiss','hug','smile','kiss'].map((k,i) => {
    const b = btn([h('span',{class:'face',html:`<svg class="bloom flower open" viewBox="-105 -105 210 210" aria-hidden="true">${draw(names[k][1],names[k][2])}</svg>`}), h('span',{class:'back'},'S'), h('span',{class:'label'},'')], () => flip(b), {class:'card'});
    b.k = k; b.i = i; return b; });
  function paint(){ cards.forEach(b => { const up = api.has(b.k) || open.includes(b); b.classList.toggle('up', up); b.querySelector('.label').textContent = up ? names[b.k][0] : ''; b.disabled = api.has(b.k); b.setAttribute('aria-label', up ? names[b.k][0] : `Hidden card ${b.i+1}`); }); }
  function flip(b){
    if (busy || open.includes(b) || api.has(b.k)) return;
    open.push(b); paint();
    if (open.length < 2) return;
    busy = true;
    const [x,y] = open;
    setTimeout(() => { if (!b.isConnected) return; busy = false; open = []; if (x.k === y.k) api.win(x.k, y); else { api.say('Not a pair. Try again.'); paint(); } }, x.k === y.k ? 500 : 1000);
  }
  const grid = h('div',{class:'cards'}, cards); root.append(grid);
  api.hintEl = g => cards.filter(b => b.k === g);
  return paint;
 }},

{id:'potion', sky:'#17303a', flower:['orchid','violet'], when:'A little magic', title:'A potion of us 🧪',
 text:'I know you love a little magic. Add only what our story is made of.',
 goals:[['thread','Add the thread of blue.','A thread of that blue dress. This is where the magic began.'],
        ['flame','Add the temple flame.','A little flame from our first evening at ISKCON.'],
        ['ink','Add the drop of ink.','A drop of ink, from the day you did not hurt alone.'],
        ['petal','Add the flower petal.','A petal from the flowers I loved bringing you.'],
        ['star','Add the night star.','A star from the nights I watched you sleep.']],
 done:'A few days of our life, and together they became magic.',
 build(root, api){
  const art = {
   thread:'<path d="M8 30C4 8 30 6 30 18S10 34 16 20s22-6 18 14" fill="none" stroke="#6f9cf5" stroke-width="3.5" stroke-linecap="round"/>',
   flame:'<path d="M20 4C32 18 34 34 20 36C6 34 8 18 20 4Z" fill="#ffb43d"/><path d="M20 18C26 25 26 32 20 33C14 32 14 25 20 18Z" fill="#fff3c4"/>',
   ink:'<path d="M20 4C30 18 33 24 33 27a13 10 0 01-26 0C7 24 10 18 20 4Z" fill="#8f78dc"/>',
   petal:'<path d="M20 3C36 14 34 31 20 37C6 31 4 14 20 3Z" fill="#f5a3c0"/><path d="M20 10V32" stroke="#c93873" stroke-width="2"/>',
   star:'<path d="M20 3l5 11 12 2-9 8 3 13-11-7-11 7 3-13-9-8 12-2z" fill="#ffe7ad"/>',
   promise:'<circle cx="20" cy="24" r="11" fill="none" stroke="#f6c76e" stroke-width="4"/><path d="M14 9l6-6 6 6-6 6z" fill="#fbf3e9"/>',
   doubt:'<path d="M10 30a8 8 0 012-16a10 10 0 0119 3a7 7 0 01-1 13z" fill="#8d879e"/>'};
  const items = [['flame','Temple flame'],['promise','A promise'],['thread','Blue thread'],['star','Night star'],['ink','Ink drop'],['doubt','A doubt'],['petal','Flower petal']];
  const no = {promise:'Our potion never needed a promise.', doubt:'Not this one. I never doubted choosing you.'};
  const pot = h('div',{class:'game',html:'<svg class="cauldron" viewBox="0 0 200 160" role="img" aria-label="A bubbling cauldron"><defs><radialGradient id="potglow"><stop offset="0" stop-color="#ffd46a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd46a" stop-opacity="0"/></radialGradient></defs><ellipse class="halo" cx="100" cy="62" rx="125" ry="80" fill="url(#potglow)"/><path d="M52 138l-10 18M148 138l10 18" stroke="#17121f" stroke-width="10" stroke-linecap="round"/><path d="M32 62C14 108 48 148 100 148s86-40 68-86z" fill="#241b31" stroke="#6a5a82" stroke-width="3"/><ellipse cx="100" cy="62" rx="76" ry="18" fill="#3c2f4e"/><ellipse class="brew" cx="100" cy="62" rx="64" ry="12"/><g class="brew"><circle class="bubble" cx="72" cy="54" r="6"/><circle class="bubble" cx="108" cy="50" r="9" style="animation-delay:.8s"/><circle class="bubble" cx="134" cy="56" r="5" style="animation-delay:1.6s"/></g></svg>'});
  const list = items.map(([k,label]) => btn([h('span',{html:`<svg viewBox="0 0 40 40" aria-hidden="true">${art[k]}</svg>`}), label], e => { if (no[k]) api.say(no[k]); else api.win(k, e.currentTarget); }, {class:'obj','data-g':no[k] ? null : k}));
  const result = h('p',{class:'note'});
  root.append(pot, h('div',{class:'shelf'}, list), result);
  return () => { const n = ['thread','flame','ink','petal','star'].filter(k => api.has(k)).length, svg = pot.firstElementChild;
    svg.style.setProperty('--brew', ['#6b5a8e','#4f7fd8','#c9705a','#8f66d0','#e06f9e','#ffd46a'][n]); svg.classList.toggle('gold', n === 5);
    list.forEach(b => { if (b.dataset.g){ const used = api.has(b.dataset.g); b.classList.toggle('found', used); b.disabled = used; } });
    result.textContent = n === 5 ? 'It brews one word: complete.' : ''; };
 }},

{id:'complete', sky:'#231538', flower:['lily','white'], when:'No name needed', title:'What we had 🤍',
 text:'Turn the hourglass, then fill in the two blanks with my truth.',
 goals:[['time','Tap the hourglass.','You were honest that you were not ready. I was happy to give you time.'],
        ['full','Choose the word for how loving you feels.','Loving you feels complete, just as it is.'],
        ['calm','Choose what fills my mind when I am with you.','With you I do not think of anything. I am just there with you.']],
 done:'No promise was needed for this to be real to me.',
 photo:['us','Just us','Because in a moment like this, I needed nothing more.'],
 build(root, api){
  const glass = btn('', e => api.win('time', e.currentTarget), {class:'obj','data-g':'time','aria-label':'An hourglass', html:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 4h22M9 36h22" stroke="#f6c76e" stroke-width="4" stroke-linecap="round"/><path d="M12 6q0 10 8 14q-8 4-8 14h16q0-10-8-14q8-4 8-14z" fill="none" stroke="#fbf3e9" stroke-width="2"/><path d="M15 33q5-10 10 0z" fill="#f6c76e"/></svg>'});
  const b1 = h('span',{class:'blank'},'?'), b2 = h('span',{class:'blank'},'?');
  const c1 = choices(api,'full',[['unfinished',false],['complete',true],['difficult',false]],'That is not how it feels to me.');
  const c2 = choices(api,'calm',[['tomorrow',false],['nothing else',true],['questions',false]],'No. Think of how quiet my mind gets.');
  root.append(glass, h('p',{},'Loving you feels ', b1, ' even without a promise.'), c1.el, h('p',{},'When I am with you, I think of ', b2, '.'), c2.el);
  return () => { glass.classList.toggle('found', api.has('time')); c1.sync(); c2.sync(); b1.textContent = api.has('full') ? 'complete' : '?'; b2.textContent = api.has('calm') ? 'nothing else' : '?'; };
 }},

{id:'candles', sky:'#0f1038', flower:['lily','coral'], when:'A little magic', title:'Light for dark days 🕯️',
 text:'Touch each candle with the wand. Each flame holds something I want you to remember.',
 goals:[['c1','Light the candle on the far left.','You are beautiful, even on the days you cannot see it.'],
        ['c2','Light the second candle.','Your smile is something I am so happy I got to cause.'],
        ['c3','Light the middle candle.','With you, I felt complete.'],
        ['c4','Light the fourth candle.','Choosing you was the best decision of my love life.'],
        ['c5','Light the candle on the far right.','Whenever you need me, I will be waiting.']],
 done:'When a day feels dark, come back and light them again.',
 build(root, api){
  const art = '<svg viewBox="0 0 52 100" aria-hidden="true"><g class="fire"><circle cx="26" cy="22" r="30" fill="#ffc45a" opacity=".3"/><path d="M26 4C36 17 37 30 26 34C15 30 16 17 26 4Z" fill="#ffb43d"/><path d="M26 18C31 24 31 29 26 31C21 29 21 24 26 18Z" fill="#fff3c4"/></g><path d="M26 34v9" stroke="#5c4636" stroke-width="2.5" stroke-linecap="round"/><path d="M15 43h22v52q-11 6-22 0z" fill="#f4e7cf"/><path d="M15 43h22v6q-4 2-5 12q-3 5-5-1q-1-9-5-8q-2 10-5 7q-2-4-2-10z" fill="#fffaf0"/></svg>';
  const wand = h('div',{class:'wand'});
  const spots = [['2%','30%'],['21%','8%'],['40.5%','27%'],['60%','6%'],['79%','32%']];
  const candles = spots.map(([x,y],i) => { const g = 'c'+(i+1);
    const b = btn('', () => { const w = wand.parentNode.getBoundingClientRect(), c = b.getBoundingClientRect();
      wand.style.rotate = Math.atan2(c.left + c.width/2 - (w.left + w.width/2), w.bottom - (c.top + c.height/2)) * 180/Math.PI + 'deg';
      api.win(g, b); }, {class:'candle','data-g':g,'aria-label':`Candle ${i+1}`,html:art,style:`left:${x};top:${y};animation-delay:-${i*.7}s`});
    return b; });
  const hall = h('div',{class:'hall'}, candles, wand); root.append(hall);
  return () => mark(hall, api);
 }},

{id:'letter', sky:'#341a3a', flower:null, when:'In my own words', title:'A letter for you 💌',
 text:'An owl has flown a long way for you. Take the letter and read to the very end.',
 goals:[['owl','Tap the owl.',null],['seal','Tap the seal.',null],['read','Read the letter, then tap the button below it.','Thank you for reading me till the end. 🤍']],
 done:'These words are yours to keep. 💌',
 build(root, api){
  const owl = btn('', () => api.win('owl', owl), {class:'owl','data-g':'owl','aria-label':'An owl carrying a letter', html:'<svg viewBox="0 0 160 164" aria-hidden="true"><path class="wing l" d="M48 66C14 62 2 96 16 124C30 108 44 104 54 90Z" fill="#6d4226"/><path class="wing r" d="M112 66C146 62 158 96 144 124C130 108 116 104 106 90Z" fill="#6d4226"/><path d="M44 46L46 14L68 30Q80 26 92 30L114 14L116 46Q126 62 122 88Q116 126 80 128Q44 126 38 88Q34 62 44 46Z" fill="#9a6538"/><ellipse cx="80" cy="96" rx="25" ry="28" fill="#e2bd8e"/><path d="M66 86l6 6 6-6M84 86l6 6 6-6M74 101l6 6 6-6" fill="none" stroke="#9a6538" stroke-width="3" stroke-linecap="round"/><circle cx="64" cy="55" r="18" fill="#f6e4c6"/><circle cx="96" cy="55" r="18" fill="#f6e4c6"/><circle cx="65" cy="56" r="9" fill="#2b1a10"/><circle cx="95" cy="56" r="9" fill="#2b1a10"/><circle cx="68" cy="53" r="3" fill="#fff"/><circle cx="98" cy="53" r="3" fill="#fff"/><path d="M80 63l-7 8 7 9 7-9z" fill="#f6a93b"/><path d="M66 126v9M94 126v9" stroke="#f6a93b" stroke-width="5" stroke-linecap="round"/><rect x="52" y="132" width="56" height="30" rx="3" fill="#fbf3e9"/><path d="M52 134l28 17 28-17" fill="none" stroke="#c9ad93" stroke-width="2"/><circle cx="80" cy="150" r="5" fill="#c93873"/></svg>'});
  const env = btn(h('span',{},'S'), () => api.win('seal', env), {class:'envelope','data-g':'seal','aria-label':'Open the letter'});
  const lines = [...$('#my-letter').content.children].map((line, i) => { const el = line.cloneNode(true); el.style.setProperty('--n', i); return el; });
  const paper = h('div',{class:'paper'}, lines);
  const read = btn('I read every word', () => api.win('read', read), {class:'main late','data-g':'read'});
  root.append(owl, env, paper, read);
  return () => { const got = api.has('owl'), open = api.has('seal'); owl.hidden = got; env.hidden = !got || open; const intro = root.previousElementSibling; if (intro) intro.hidden = open; paper.hidden = !open; read.hidden = !open || api.has('read'); };
 }},

{id:'bouquet', sky:'#3d1c42', flower:null, when:'Your surprise', title:'One last thing 💐',
 text:'Every clue you found has become part of this. Untie the ribbon.',
 goals:[['ribbon','Tap the button to untie the ribbon.','I brought you flowers so many times. These ones will never fade.']],
 done:'This bouquet is yours, for always.',
 build(root, api){
  const art = h('div',{class:'game', html:`<svg class="bouquet" viewBox="0 0 400 480" role="img" aria-label="A bouquet of lilies and orchids">${bouquet(false)}</svg>`});
  const untie = btn('Untie the ribbon', () => api.win('ribbon', art.firstElementChild), {class:'main','data-g':'ribbon'});
  const msg = h('p',{class:'ui','aria-live':'polite'});
  const keep = btn('Keep this bouquet', () => keepImage(msg), {id:'keep'});
  root.append(art, untie, keep, msg); openSoon(art);
  return () => { const on = api.has('ribbon'); art.firstElementChild.classList.toggle('untied', on); untie.hidden = on; keep.hidden = true; ready.then(() => keep.hidden = !(on && saver)); };
 }},

{id:'voice', sky:'#141b43', flower:['orchid','white'], when:'Yours to keep', title:'For the days you feel low 🎧',
 text:'Press play and let me remind you how beautiful you are.', goals:[],
 build(root){
  root.append(player(), h('p',{class:'note'},'Whenever you need me, I will be waiting.'), h('h2',{},'Yours, Suraj 🤍'),
    btn('Replay our whole story', () => { S.found = {}; S.ext = {}; go(0); }));
  return () => {};
 }}
];

/* ---------- popups ---------- */
let dismiss = null;
function lockBack(){ const m = !$('#modal').hidden, g = !$('#gate').hidden; $('#app').inert = m || g; $('#gate').inert = m; cv.style.zIndex = g ? 8 : 0; }
function closeModal(){ $('#modal').hidden = true; $('#modal').replaceChildren(); dismiss = null; lockBack(); }
function popup(kicker, body, actions){
  const buttons = actions.map(([label, fn], i) => btn(label, () => { closeModal(); if (fn) fn(); }, {class:i === 0 ? 'main' : ''}));
  dismiss = () => buttons[buttons.length-1].click();
  $('#modal').replaceChildren(h('div',{class:'panel',role:'dialog','aria-modal':'true','aria-label':kicker}, h('p',{class:'ui'},kicker), body, h('div',{class:'row'},buttons)));
  $('#modal').hidden = false; $('#modal').scrollTop = 0; lockBack(); buttons[0].focus({preventScroll:true});
}
addEventListener('keydown', e => { if (e.key === 'Escape' && dismiss) dismiss(); });
const words = t => h('p',{class:'note'},t);
function photoCard([key, caption, why]){
  const el = slot(key), src = MEDIA.photos[key];
  if (el){ caption = el.dataset.title || caption; why = el.dataset.why || why; }
  if (!src && Object.values(MEDIA.photos).some(Boolean)) return null;
  const media = !src ? h('span',{},'Our photo goes here') : el.tagName === 'VIDEO' || /^data:video|\.(mp4|mov|webm)$/i.test(src) ? h('video',{src,controls:true,playsinline:true}) : h('img',{src,alt:caption});
  return h('figure',{class:'photo'}, h('div',{class:'frame'},media), h('figcaption',{}, h('b',{},caption), h('span',{},'Why this picture: ' + why)));
}

/* ---------- moving through pages ---------- */
const page = () => PAGES[S.page];
const found = (p, g) => !!(S.found[p.id] && S.found[p.id][g]);
const left = p => p.goals.filter(g => !found(p, g[0])).length;
const isOpen = p => !p.goals.length || !!S.cleared[p.id];
const furthest = () => { const i = PAGES.findIndex(p => !isOpen(p)); return i < 0 ? PAGES.length-1 : i; };
let api, sync;

function showDone(p){
  popup(p.goals.length > 1 ? 'You found every clue on this page 💖' : 'You opened your surprise 💐', h('div',{class:'game'}, words(p.done), p.photo && photoCard(p.photo)),
    [['Open the next page', () => go(S.page+1)], ['Stay on this page']]);
}
function showNote(p, i, then){
  popup(p.goals.length > 1 ? `A clue of my love 💗 ${i+1} of ${p.goals.length}` : 'A note for you 💗', words(p.goals[i][2]), [['Keep it close', then]]);
}
function tray(){
  const p = page(), box = $('#tray'); if (!box || !p.goals.length) return;
  const have = p.goals.length - left(p);
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15 3 12 3 8.5A4.5 4.5 0 0112 6a4.5 4.5 0 019 2.5c0 3.5-2 6.5-9 12.5z"/></svg>';
  box.replaceChildren(
    h('p',{class:'ui',id:'clues'}, `Clues of my love: ${have} of ${p.goals.length}`),
    h('div',{class:'row'}, p.goals.map((g,i) => { const on = found(p,g[0]); return btn('', () => showNote(p,i), {class:'slot' + (on?' on':''), html:heart, disabled:!on || !g[2], 'aria-label': on ? `Read clue ${i+1} again` : `Clue ${i+1} not found yet`}); }),
      have < p.goals.length ? btn('Hint', hint, {id:'hint'}) : btn(p.photo ? 'Picture' : 'Words', () => showDone(p), {id:'again'}))
  );
}
function bars(){
  const p = page(), n = $('#next'), final = S.page === PAGES.length-1;
  $('#fill').style.width = (100*(S.page+1)/PAGES.length) + '%';
  $('#count').textContent = `Page ${S.page+1} of ${PAGES.length}`;
  $('#back').disabled = S.page === 0;
  n.textContent = final ? 'Finish' : isOpen(p) ? 'Next' : 'Next (locked)';
  n.className = isOpen(p) ? 'ready' : 'locked';
  musicLabel();
}
function render(){
  quiet(); frozen = false;
  S.page = Math.max(0, Math.min(S.page|0, furthest()));
  const p = page(), stage = $('#stage'), game = h('div',{class:'game'}), id = p.id;
  api = {
    ext: S.ext[id] || (S.ext[id] = {}),
    has: g => found(p, g),
    say: t => { const el = $('#say'); if (el) el.textContent = t; },
    win(g, from){
      if (page() !== p || found(p, g)) return;
      (S.found[id] || (S.found[id] = {}))[g] = true;
      const complete = left(p) === 0; if (complete) S.cleared[id] = true;
      save(); api.say(''); sync(); tray(); bars(); burst(from, 16);
      const i = p.goals.findIndex(x => x[0] === g), then = complete ? () => showDone(p) : null;
      const view = sync, note = p.goals[i][2];
      if (note) $('#app').inert = true;
      setTimeout(() => { lockBack(); if (sync !== view) return; if (note) showNote(p, i, then); else if (then) then(); }, id === 'bouquet' ? 1500 : 450);
    }
  };
  stage.replaceChildren(
    h('p',{class:'ui when'}, p.flower ? h('span',{class:'badge',html:flowerSVG(p.flower[0], p.flower[1], 'auto')}) : null, p.when), h('h2',{},p.title), h('p',{},p.text), game,
    h('p',{class:'say',id:'say','aria-live':'polite'}),
    p.goals.length ? h('div',{class:'tray',id:'tray'}) : ''
  );
  sync = p.build(game, api);
  sync(); tray(); bars(); openSoon(stage);
  document.documentElement.style.setProperty('--sky', p.sky);
  stage.classList.remove('enter'); void stage.offsetWidth; stage.classList.add('enter');
  $('#scroll').scrollTop = 0;
}
function go(i){ S.page = i; render(); save(); }
function hint(){
  const p = page(), goal = p.goals.find(g => !found(p, g[0])); if (!goal) return;
  const custom = api.hintEl && api.hintEl(goal[0]);
  const els = [].concat(custom || [...$('#stage').querySelectorAll(`.game [data-g="${goal[0]}"]`)]);
  els.forEach(el => { el.classList.add('hinting'); setTimeout(() => el.classList.remove('hinting'), 3000); });
  if (els[0]) els[0].scrollIntoView({block:'nearest', behavior: calm ? 'auto' : 'smooth'});
  api.say(goal[1]);
}
const MISSING = ['You are missing something. I hid it here with care.', 'Please check again. A little piece of my love is still waiting on this page.', 'Not yet. Do not rush past us, something here is still hiding.'];
let tries = 0;
function tryNext(){
  const p = page();
  if (S.page === PAGES.length-1) return popup('The end of the garden', words('Whenever you need me, I will be waiting.'), [['Close the garden', logout], ['Stay here']]);
  if (isOpen(p)) return go(S.page+1);
  const n = left(p);
  popup('Wait, my Radhee 🥺', h('div',{class:'game'}, words(MISSING[tries++ % MISSING.length]), h('p',{class:'ui'}, `${n} ${n === 1 ? 'clue is' : 'clues are'} still hidden here.`)), [['Let me look'], ['Give me a hint', hint]]);
  dismiss = () => closeModal();
}

/* ---------- login and logout ---------- */
const started = () => S.page > 0 || Object.keys(S.found).length > 0 || Object.keys(S.cleared).length > 0;
function lowDay(){ popup('For the days you feel low', h('div',{class:'game'}, words('You are so beautiful. Press play when you need to hear it.'), player()), [['Close', quiet]]); }
function showGate(){
  let wrong = 0, sure = false;
  const input = h('input',{id:'name',type:'text',autocomplete:'off',autocapitalize:'words',spellcheck:'false',placeholder:'Type it here','aria-label':'What do I call you?'});
  const msg = h('p',{class:'say','aria-live':'polite'});
  const form = h('form',{novalidate:true, onsubmit:e => {
    e.preventDefault();
    const v = input.value.toLowerCase().replace(/[^a-zऀ-ॿ]/g,'');
    if (/^(my)?radh(e|ee|ey|i)(ji)?$/.test(v) || /^राध/.test(v)){
      input.blur(); S.in = true; save(); $('#gate').hidden = true; render(); lockBack(); if (S.music) sound(true); setTimeout(() => burst($('#stage h2'), 40), 150);
    } else msg.textContent = ++wrong < 2 ? 'That is not what I call you. Try again.' : 'Hint: it starts with R, and it is the name I use for you.';
  }}, input, h('button',{type:'submit',class:'main'}, started() ? 'Come back in' : 'Open my garden'), msg);
  const restart = btn('Start again from the beginning', () => {
    if (!sure){ sure = true; restart.textContent = 'Tap again to erase saved progress'; return; }
    S = fresh(); save(); render(); showGate();
  });
  $('#gate').replaceChildren(h('div',{class:'panel'},
    h('p',{class:'ui'}, started() ? `Welcome back. Your place is saved at page ${S.page+1}.` : 'A garden made for one person'),
    h('div',{style:'width:7rem;height:7rem',html:flowerSVG('lily','pink','auto')}),
    h('h1',{},'What do I call you?'), form,
    btn('Feeling low? Hear my voice', lowDay), started() ? restart : ''
  ));
  $('#gate').hidden = false; lockBack(); openSoon($('#gate'));
}
function logout(){ quiet(); S.in = false; save(); sound(false); showGate(); }

$('#logout').addEventListener('click', logout);
$('#low').addEventListener('click', lowDay);
$('#music').addEventListener('click', () => { S.music = !S.music; save(); sound(S.music); musicLabel(); });
$('#next').addEventListener('click', tryNext);
$('#back').addEventListener('click', () => { if (S.page > 0) go(S.page-1); });
$('#replay').addEventListener('click', () => { const id = page().id; delete S.found[id]; delete S.ext[id]; save(); render(); api.say('Playing this page again.'); });
let sx = null, sy = 0;
$('#stage').addEventListener('touchstart', e => { sx = e.target.closest('button,input,video') ? null : e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
$('#stage').addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 80 && Math.abs(dy) < 45) dx < 0 ? tryNext() : S.page > 0 && go(S.page-1); }, {passive:true});

/* ---------- start, or pick up where she paused ---------- */
render();
if (S.in){
  popup('We paused right here 🌸', h('div',{class:'game'}, h('h2',{},page().title), h('p',{class:'ui'}, `Page ${S.page+1} of ${PAGES.length}. Your clues are saved.`)),
    [['Continue', () => { if (S.music) sound(true); }], ['Log out', logout]]);
  dismiss = () => closeModal();
} else showGate();
})();
