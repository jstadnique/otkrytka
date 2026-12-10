/* ---------- кнопка «i»: сообщение от отдела маркетинга на 5 языках ---------- */
const infoBtn = document.getElementById('info'), msg = document.getElementById('msg');
const I18N = {
  pl: { code:'pl', from:'Pokój nr 14', now:'teraz', typing:'pisze…', close:'Zamknij',
    p1:'Ho-ho-ho! Tu dział marketingu. Czy udało Ci się znaleźć na tej kartce wszystkie przyciski? A może oprócz jednego? Mimo że w naszym pokoju jest ciemno i zimno, w naszych sercach jest jasno i ciepło, dlatego chcemy Ci pomóc! Łap podpowiedź:',
    p3:'Poznaj cząstki innych kultur i pomyśl o tym, że łączy nas o wiele więcej, niż się wydaje.' },
  en: { code:'en', from:'Room 14', now:'now', typing:'typing…', close:'Close',
    p1:'Ho-ho-ho! Marketing here. Did you manage to find every button on this card? Or all but one? Even though it’s dark and cold in our room, it’s bright and warm in our hearts — so we want to help you! Here’s a hint:',
    p3:'Discover little pieces of other cultures and think about how much more unites us than it seems.' },
  ua: { code:'uk', from:'Кабінет №14', now:'зараз', typing:'друкує…', close:'Закрити',
    p1:'Хо-хо-хо! Це відділ маркетингу. Чи вдалося тобі знайти в цій листівці всі кнопки? А може, всі, крім однієї? Хоч у нашому кабінеті темно й холодно, у наших серцях світло й тепло, тож ми хочемо тобі допомогти! Тримай підказку:',
    p3:'Познайомся з частинками інших культур і подумай про те, що нас об’єднує набагато більше, ніж здається.' },
  es: { code:'es', from:'Oficina 14', now:'ahora', typing:'escribiendo…', close:'Cerrar',
    p1:'¡Jo, jo, jo! Aquí el departamento de marketing. ¿Has conseguido encontrar todos los botones de esta tarjeta? ¿O todos menos uno? Aunque en nuestra oficina está oscuro y hace frío, en nuestros corazones hay luz y calor, ¡así que queremos ayudarte! Toma una pista:',
    p3:'Conoce pedacitos de otras culturas y piensa en que nos une mucho más de lo que parece.' },
  pt: { code:'pt-BR', from:'Sala 14', now:'agora', typing:'digitando…', close:'Fechar',
    p1:'Ho-ho-ho! Aqui é o departamento de marketing. Você conseguiu encontrar todos os botões deste cartão? Ou todos menos um? Mesmo que a nossa sala esteja escura e fria, nos nossos corações há luz e calor, por isso queremos te ajudar! Toma uma dica:',
    p3:'Conheça pedacinhos de outras culturas e pense em como o que nos une é muito maior do que parece.' },
  hi: { code:'hi', from:'कमरा नंबर 14', now:'अभी', typing:'लिख रहे हैं…', close:'बंद करें',
    p1:'हो-हो-हो! यह मार्केटिंग विभाग है। क्या आप इस कार्ड के सारे बटन ढूँढ पाए? या शायद एक को छोड़कर? भले ही हमारे कमरे में अँधेरा और ठंड है, हमारे दिलों में रोशनी और गर्माहट है, इसलिए हम आपकी मदद करना चाहते हैं! यह रहा एक संकेत:',
    p3:'दूसरी संस्कृतियों की छोटी-छोटी झलकियों से मिलिए और सोचिए कि जो चीज़ें हमें जोड़ती हैं, वे जितनी लगती हैं उससे कहीं ज़्यादा हैं।' }
};
let curLang = 'pl';
function setLang(k){
  const d = I18N[k]; curLang = k;
  msg.querySelectorAll('[data-t]').forEach(e => e.textContent = d[e.dataset.t]);
  msg.querySelector('.mx').setAttribute('aria-label', d.close);
  msg.querySelectorAll('.mlang button').forEach(b => b.classList.toggle('on', b.dataset.l === k));
  msg.setAttribute('lang', d.code);
  msg.querySelector('.sr').textContent = `${d.p1} ${d.p3}`;
}

/* п.14: четыре длинные офисные LED-лампы, по одной на каждой стороне панели. Через 1 с после того, как большое
   сердце превратилось в рукопожатие SmartWork, все четыре разом гаснут с коротким мерцанием, как при перебое света;
   в панели становится темно, затем она медленно затягивается льдом (текст под ним виден, но размыто).
   Так остаётся до смены языка: тогда лампы снова загораются, лёд сходит, и всё повторяется. */
const Gar = (() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.createElement('div'), lit = document.createElement('div'), dark = document.createElement('div'), ice = document.createElement('div');
  el.className = 'mgar'; lit.className = 'mlit'; dark.className = 'mdark'; ice.className = 'mice';
  for (const s of ['t', 'b', 'l', 'r']){ const b = document.createElement('b'), i = document.createElement('i'); b.className = i.className = s; el.append(b); lit.append(i); }
  el.append(lit); [el, ice, dark].forEach(e => { e.setAttribute('aria-hidden', 'true'); msg.prepend(e); });
  let on = true, gen = 0, iceT = 0, a1 = null, a2 = null, iw = 0, ih = 0;
  // лёд: холодный голубоватый слой, толще у краёв, с ледяными «папоротниками» от рамки и мелкой крупкой
  function layout(){
    const W = msg.offsetWidth, H = msg.offsetHeight; if (!W || (W === iw && H === ih)) return; iw = W; ih = H;
    const k = Math.min(devicePixelRatio || 1, 2), c = document.createElement('canvas'); c.width = Math.round(W*k); c.height = Math.round(H*k);
    const g = c.getContext('2d'); g.scale(k, k);
    let seed = 11; const R = () => (seed = seed*16807 % 2147483647)/2147483647;
    g.fillStyle = 'rgba(150,186,216,.12)'; g.fillRect(0, 0, W, H);
    const eg = g.createRadialGradient(W/2, H*.46, Math.min(W, H)*.22, W/2, H*.46, Math.hypot(W, H)*.56);
    eg.addColorStop(0, 'rgba(176,208,236,0)'); eg.addColorStop(1, 'rgba(190,218,242,.3)'); g.fillStyle = eg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < W*H/55; i++){ g.fillStyle = `rgba(222,237,252,${(.02 + R()*.11).toFixed(3)})`; const s = .4 + R()*1.1; g.fillRect(R()*W, R()*H, s, s); }
    const fern = (x, y, a, len, w, d) => {
      if (d > 4 || len < 3) return;
      const x2 = x + Math.cos(a)*len, y2 = y + Math.sin(a)*len;
      g.strokeStyle = `rgba(218,234,252,${(.05 + .05*(4 - d)).toFixed(3)})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      const n = 3 + (R()*3 | 0);
      for (let i = 1; i <= n; i++){ const u = i/(n + 1), px = x + (x2 - x)*u, py = y + (y2 - y)*u;
        fern(px, py, a + .9 + R()*.3, len*.42, w*.7, d + 1); fern(px, py, a - .9 - R()*.3, len*.42, w*.7, d + 1); }
    };
    g.lineCap = 'round';
    for (let i = 0; i < 90; i++){
      const side = i % 4, u = R();
      const [x, y, a] = side === 0 ? [u*W, 0, Math.PI/2] : side === 1 ? [u*W, H, -Math.PI/2] : side === 2 ? [0, u*H, 0] : [W, u*H, Math.PI];
      fern(x, y, a + (R() - .5)*1.4, 22 + R()*58, 1.1, 0);
    }
    for (let i = 0; i < 7; i++){                               // a few long hairline cracks
      let x = R()*W, y = R()*H, a = R()*Math.PI*2; g.strokeStyle = 'rgba(230,242,255,.16)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 9; s++){ a += (R() - .5)*.9; x += Math.cos(a)*(10 + R()*16); y += Math.sin(a)*(10 + R()*16); g.lineTo(x, y); }
      g.stroke();
    }
    const sh = g.createLinearGradient(0, 0, W, H*.8);                // a cold glint across the ice
    sh.addColorStop(.26, 'rgba(205,228,255,0)'); sh.addColorStop(.33, 'rgba(205,228,255,.08)'); sh.addColorStop(.38, 'rgba(205,228,255,0)');
    sh.addColorStop(.47, 'rgba(205,228,255,.05)'); sh.addColorStop(.5, 'rgba(205,228,255,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    ice.style.backgroundImage = `url(${c.toDataURL()})`;
  }
  const STEP = 'steps(1, end)';
  const run = (keys, offs, ms) => {
    if (a1) a1.cancel(); if (a2) a2.cancel();
    const fr = (f) => keys.map((o, i) => ({ opacity: f(o), offset: offs[i], easing: STEP }));
    a1 = lit.animate(fr(o => o), { duration: ms, fill: 'forwards' }); a2 = dark.animate(fr(o => 1 - o), { duration: ms, fill: 'forwards' });
  };
  return {
    layout,
    get gen(){ return gen; },
    light(){
      gen++; if (on) return; on = true; clearTimeout(iceT); msg.classList.remove('iced', 'off');
      if (RM) run([0, 1], [0, 1], 250); else run([0, .7, .08, 1, 1], [0, .14, .3, .45, 1], 360);   // LED start-up blink
    },
    off(){
      if (!on) return; on = false; msg.classList.add('off');
      if (RM) run([1, 0], [0, 1], 250); else run([1, .12, .95, .04, .55, 0, 0], [0, .1, .2, .42, .55, .72, 1], 430);
      iceT = setTimeout(() => { if (!on) msg.classList.add('iced'); }, RM ? 400 : 1500);
    }
  };
})();
addEventListener('resize', () => Gar.layout());

/* «живой код»: белые символы прямо в чате, без фона. Сцены: флаги как на здании (по ним бежит текст кода,
   появляются по очереди) и 21 маленькое сердце, которые сливаются в одно большое и бьются. */
const CodeArt = (() => {
  const LV = ['.,:\'`', ';-~=_"^', '+<>/\\|(){}[]', '*%x0123456789$', '#&@8B0WM'];
  const MONO = 'ui-monospace,Menlo,Consolas,"Courier New",monospace';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 300, body = msg.querySelector('.mbody');
  let scenes = [], raf = 0, last = 0;
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x*x*(3 - 2*x);
  const seg = (t, a, b) => ease((t - a)/(b - a));
  const white = a => `rgba(255,255,255,${Math.min(1, a).toFixed(2)})`;

  /* флаги — как над дверями офиса: Индия, Бразилия, Колумбия, Украина, Польша; цвет полос → яркость белого */
  const FLAGS = ['in', 'br', 'co', 'ua', 'pl'], FTXT = '♪ flag.play(); ';
  function flagLum(code, u, v, ar){
    const du = (u - .5)*ar, dv = v - .5, r = Math.sqrt(du*du + dv*dv);
    switch (code){
      case 'in': if (r < .17 && r > .08) return .45; return v < 1/3 ? .72 : v < 2/3 ? 1 : .55;
      case 'br': if (r < .2) return .4; return Math.abs(u - .5)*2 + Math.abs(v - .5)*2 < .9 ? 1 : .52;
      case 'co': return v < .5 ? 1 : v < .75 ? .42 : .66;
      case 'ua': return v < .5 ? .48 : 1;
      default:   return v < .5 ? 1 : .48;
    }
  }
  // контур сердца (классическая параметрическая кривая), ширина 32 ед.
  const HP = []; for (let i = 0; i < 56; i++){ const a = i/56*Math.PI*2;
    HP.push([16*Math.sin(a)**3, -(13*Math.cos(a) - 5*Math.cos(2*a) - 2*Math.cos(3*a) - Math.cos(4*a)) - 2.5]); }
  function heart(g, x, y, w, a, solid){
    if (a <= .01 || w <= .5) return;
    const k = w/32, gr = solid ? '#fff' : g.createRadialGradient(x, y - w*.1, 0, x, y, w*.62);
    if (!solid){ gr.addColorStop(0, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,.5)'); }
    g.globalAlpha = a; g.fillStyle = gr; g.beginPath();
    HP.forEach(([px, py], i) => i ? g.lineTo(x + px*k, y + py*k) : g.moveTo(x + px*k, y + py*k));
    g.closePath(); g.fill(); g.globalAlpha = 1;
  }

  // 21 случайное место в сцене: не налезают друг на друга, центр свободен; на каждый круг — новый набор
  const SPOTS = new Map();
  function scatter(n){
    if (SPOTS.has(n)) return SPOTS.get(n);
    let a = ((n + 1)*2654435761) >>> 0; const rnd = () => (a = (Math.imul(a, 1664525) + 1013904223) >>> 0)/4294967296;
    const pts = [];
    for (let i = 0; pts.length < 21 && i < 6000; i++){
      const w = 19 + rnd()*9, x = 16 + rnd()*268, y = 14 + rnd()*142;
      if (Math.hypot((x - 150)/1.7, y - 86) < 30) continue;
      if (pts.some(([px, py, pw]) => Math.hypot(px - x, (py - y)*1.2) < (pw + w)*.56)) continue;
      pts.push([x, y, w]);
    }
    if (SPOTS.size > 3) SPOTS.delete(SPOTS.keys().next().value);
    SPOTS.set(n, pts); return pts;
  }
  // эмблема SmartWork (рукопожатие): место в сцене 300×170
  const EMB = new Image(); EMB.src = '../../emblem.png';
  const EB = { h: 128, y: 86 - 64, w: 0, x: 0 };
  EMB.onload = () => { EB.w = EB.h*EMB.naturalWidth/EMB.naturalHeight; EB.x = 150 - EB.w/2; };
  // точки для «оживания»: N символов внутри большого сердца ↔ N символов на эмблеме (пары — по углу вокруг центра)
  let MPC = null;
  function morphPts(){
    if (MPC) return MPC;
    if (!EMB.complete || !EMB.naturalWidth) return null;
    if (!EB.w){ EB.w = EB.h*EMB.naturalWidth/EMB.naturalHeight; EB.x = 150 - EB.w/2; }
    const cv = document.createElement('canvas'); cv.width = 300; cv.height = 170;
    const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(EMB, EB.x, EB.y, EB.w, EB.h);
    const d = x.getImageData(0, 0, 300, 170).data, E = [], Hh = [];
    for (let yy = 1; yy < 170; yy += 3) for (let xx = 1; xx < 300; xx += 2.5){ if (d[(yy*300 + Math.round(xx))*4 + 3] > 140) E.push([xx, yy]); }
    const hp = new Path2D(), k = 124/32; HP.forEach(([px, py], i) => i ? hp.lineTo(150 + px*k, 90 + py*k) : hp.moveTo(150 + px*k, 90 + py*k)); hp.closePath();
    x.setTransform(1,0,0,1,0,0);
    for (let yy = 30; yy < 160; yy += 3.4) for (let xx = 80; xx < 220; xx += 3) if (x.isPointInPath(hp, xx, yy)) Hh.push([xx, yy]);
    let sd = 7; const rnd = () => (sd = (sd*9301 + 49297) % 233280)/233280;
    const N = 420, pick = A => { const o = []; for (let i = 0; i < N; i++) o.push(A[Math.floor(rnd()*A.length)]); return o; };
    const byAng = (p, q) => Math.atan2(p[1] - 88, p[0] - 150) - Math.atan2(q[1] - 88, q[0] - 150);
    const e = pick(E).sort(byAng), h = pick(Hh).sort(byAng);
    MPC = { n: N, e: new Float32Array(N*2), h: new Float32Array(N*2), d: new Float32Array(N), b: new Float32Array(N) };
    for (let i = 0; i < N; i++){ MPC.e[2*i] = e[i][0]; MPC.e[2*i + 1] = e[i][1]; MPC.h[2*i] = h[i][0]; MPC.h[2*i + 1] = h[i][1];
      MPC.d[i] = rnd()*.45; MPC.b[i] = (rnd() - .5)*36; }
    MPC.E = E; return MPC;
  }
  // 21 точка попадания на эмблеме (своя на каждый круг) и направление, откуда летит «пуля»
  const HITS = new Map();
  function hitPts(n){
    if (HITS.has(n)) return HITS.get(n);
    let a = ((n + 7)*2246822519) >>> 0; const rnd = () => (a = (Math.imul(a, 1664525) + 1013904223) >>> 0)/4294967296;
    const E = MPC.E, pts = [];
    for (let i = 0; pts.length < 21 && i < 4000; i++){
      const [x, y] = E[Math.floor(rnd()*E.length)];
      if (pts.length < 18 && pts.some(([px, py]) => Math.hypot(px - x, py - y) < 22)) continue;   // дырки — по всей эмблеме
      pts.push([x, y, rnd()*Math.PI*2]);
    }
    if (HITS.size > 3) HITS.delete(HITS.keys().next().value);
    HITS.set(n, pts); return pts;
  }
  // эмблема SmartWork (рукопожатие) — белая маска, превращается в «код» по клеткам
  function embMask(s){
    if (!EMB.complete || !EMB.naturalWidth) return null;
    const { o, cols, rows } = s, H = SCN.hearts.H, h = 140, w = h*EMB.naturalWidth/EMB.naturalHeight;
    o.setTransform(1,0,0,1,0,0); o.clearRect(0, 0, cols, rows);
    o.setTransform(cols/W, 0, 0, rows/H, 0, 0);
    const dx = .35*W/cols, dy = .3*H/rows;   // тонкие линии эмблемы чуть «толще», чтобы читались символами
    [[0,0],[dx,0],[-dx,0],[0,dy],[0,-dy]].forEach(([x, y]) => o.drawImage(EMB, 150 - w/2 + x, 86 - h/2 + y, w, h));
    const d = o.getImageData(0, 0, cols, rows).data, m = new Float32Array(cols*rows);
    for (let i = 0; i < m.length; i++) m[i] = Math.min(1, d[i*4 + 3]/255*1.6);
    return m;
  }

  const SCN = {
    flags: { H:84, fs:6, still:4,
      cells(s, t, put){
        const { cols, rows } = s, n = FLAGS.length, slot = cols/n, fw = Math.round(slot*.68), fh = Math.max(4, Math.round(rows*.36)), top = 2;
        const ar = fw*s.cw/(fh*s.fs), sh = Math.floor(t*9);
        const PH = rows - top + 1, CS = .055;                                // CS — секунд на столбец
        FLAGS.forEach((code, k) => {
          const age = t - (.15 + k*.5); if (age < 0) return;                 // флаги появляются по очереди
          const p0 = Math.round(k*slot + (slot - fw - 1)/2);
          // 1) древко растёт снизу вверх, на конце — курсор
          const ph = Math.min(PH, Math.floor(age/.3*PH));
          for (let i = 0; i < ph; i++){ const r = rows - 1 - i, tip = i === ph - 1 && ph < PH;
            put(p0, r, tip ? '█' : r === top - 1 ? 'o' : '|', tip ? 1 : .8, tip ? 2 : 0); }
          if (ph < PH) return;
          // 2) полотно набирается столбцами от древка: курсор, за ним мелькающие символы, потом текст кода
          const typed = (age - .3)/CS, done = .3 + fw*CS, wave = seg(age, done, done + .8);
          for (let c = 0; c < fw; c++){
            const lag = typed - c; if (lag < 0) break;
            const x = c/fw, phs = c*.55 - t*4.2 + k*1.3, dy = Math.sin(phs)*x*wave, shade = .8 + .2*Math.cos(phs)*wave;
            for (let r = top - 2; r < top + fh + 2; r++){
              const v = (r + .5 - top - dy)/fh; if (v < 0 || v >= 1) continue;
              if (lag < 1) put(p0 + 1 + c, r, '█', 1, 2);
              else if (lag < 3.5) put(p0 + 1 + c, r, '', .95, 1);
              else { const ch = FTXT[(c + r*3 + sh) % FTXT.length]; put(p0 + 1 + c, r, ch === ' ' ? '·' : ch, flagLum(code, (c + .5)/fw, v, ar)*shade, 0); }
            }
          }
          // курсор ещё немного мигает справа от готового флага
          if (age > done && age < done + .9 && Math.floor(age*5) % 2 === 0) put(p0 + 1 + fw, top + fh - 1, '_', 1, 2);
        });
      } },
    /* сердца: маленькие появляются по одному → по очереди слетаются в одно большое → оно бьётся →
       «оживает»: распадается на символы, и они стайкой перетекают в эмблему SmartWork (рукопожатие) →
       в эмблему «стреляют» сердечками: в ней по одной появляются дырки-сердца, а выбитое сердце
       вылетает в случайное место поля → эмблема разлетелась целиком → сердца снова слетаются (круг) */
    hearts: { H:170, fs:6, still:9.2,
      draw(g, t){
        const cx = 150, cy = 86, T0 = 3.4, P = 12.4;
        const c = t < T0 ? -1 : (t - T0) % P, n = t < T0 ? 0 : Math.floor((t - T0)/P);   // c — фаза круга
        const lin = (x, a, b) => Math.min(1, Math.max(0, (x - a)/(b - a)));
        const pop = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7*(x - 1)**3 + 1.7*(x - 1)**2;    // «выпрыгивает» с перелётом
        const out3 = x => 1 - (1 - x)**3;
        const ord = (k, m) => (k*8 + m*5) % 21;                                            // свой порядок на каждый круг
        const big = c < 0 ? 0 : seg(c, 1.1, 1.6)*(1 - seg(c, 3.5, 3.85));                         // одно большое сердце
        const bt = (c - 1.7) % 1.1, beat = c > 1.7 && c < 3.4 ? Math.exp(-(((bt - .08)/.06)**2)) + .6*Math.exp(-(((bt - .32)/.07)**2)) : 0;
        const SH = 7.1, DT = .14, burst = c >= SH;                                         // выстрелы: начало и шаг
        const MP = morphPts(), hits = MP && hitPts(n);
        // 1) эмблема: проявляется, когда символы долетели; в ней — дырки от выстрелов, остатки в конце осыпаются
        const embA = c < 0 || !MP ? 0 : seg(c, 4.75, 5.2)*(1 - seg(c, SH + 21*DT, SH + 21*DT + .5));
        if (embA > .01){
          g.globalAlpha = embA;
          [[0,0],[1.1,0],[-1.1,0],[0,1.4],[0,-1.4]].forEach(([x, y]) => g.drawImage(EMB, EB.x + x, EB.y + y, EB.w, EB.h));
          g.globalAlpha = 1;
          if (burst){ g.globalCompositeOperation = 'destination-out';
            hits.forEach(([hx, hy], k) => { const e = SH + ord(k, n + 1)*DT; if (c > e) heart(g, hx, hy, 30*out3(lin(c, e, e + .16)), 1, true); });
            g.globalCompositeOperation = 'source-over'; }
        }
        // 2) большое сердце «оживает»: символы стайкой перетекают в эмблему (каждый по своей дуге, с разбросом по времени)
        if (MP && c >= 3.5 && c < 5.25){
          const fade = 1 - seg(c, 4.95, 5.25);
          for (let i = 0; i < MP.n; i++){
            const st = 3.5 + MP.d[i], u = seg(c, st, st + .95), x0 = MP.h[2*i], y0 = MP.h[2*i + 1], x1 = MP.e[2*i], y1 = MP.e[2*i + 1];
            const bend = Math.sin(Math.PI*u)*MP.b[i], nx = -(y1 - y0), ny = x1 - x0, nl = Math.hypot(nx, ny) || 1;
            const x = x0 + (x1 - x0)*u + nx/nl*bend + Math.sin(t*9 + i)*1.2*Math.sin(Math.PI*u), y = y0 + (y1 - y0)*u + ny/nl*bend;
            g.globalAlpha = fade*(.75 + .25*Math.sin(Math.PI*u)); g.fillStyle = '#fff';
            g.beginPath(); g.ellipse(x, y, 2.5, 3.3, 0, 0, Math.PI*2); g.fill();
          }
          g.globalAlpha = 1;
        }
        // 3) маленькие сердца
        scatter(burst ? n + 1 : n).forEach(([px, py, w], k) => {
          const j = ord(k, burst ? n + 1 : n);
          let m = 0, s = 1, a = 1, fx = cx, fy = cy;
          if (c < 0){ const f = lin(t, .25 + j*.14, .55 + j*.14); s = pop(f); a = Math.min(1, f*3); }   // по одному
          else if (!burst){ m = seg(c, j*.035, j*.035 + .8); a = c < 1.6 ? 1 - big*m : 0; }          // слетаются
          else {                                                                                        // выбито из эмблемы
            const e = SH + j*DT, f = lin(c, e + .05, e + .95);
            if (!MP || c < e + .05) return;
            [fx, fy] = hits[k]; m = 1 - out3(f); s = .35 + .65*pop(lin(c, e + .05, e + .6)); a = 1;
            py -= Math.sin(Math.PI*f)*14;                                                              // летит дугой
          }
          px += Math.cos(t*1.6 + k*2)*2*(1 - m); py += Math.sin(t*2 + k)*3*(1 - m);
          const sz = burst ? w*s : (w - (w - 16)*m)*s;
          heart(g, px + (fx - px)*m, py + (fy - py)*m, sz, a);
        });
        // 4) «пули»-сердечки: влетают в эмблему за миг до каждой дырки
        if (MP && burst) hits.forEach(([hx, hy, ang], k) => {
          const e = SH + ord(k, n + 1)*DT, u = lin(c, e - .16, e); if (u <= 0 || u >= 1) return;
          heart(g, hx - Math.cos(ang)*90*(1 - u), hy - Math.sin(ang)*90*(1 - u), 9, 1);
        });
        heart(g, cx, cy + 4, 124*(.45 + .55*big)*(1 + .07*beat), big);
        return { sweep: c - 5.25 };                                                       // блик по готовой эмблеме
      } }
  };

  function setup(s){
    const cssW = s.cv.clientWidth; if (!cssW) return false;
    const sc = SCN[s.kind], cssH = Math.round(cssW*sc.H/W), dpr = Math.min(2, window.devicePixelRatio || 1);
    s.cv.style.height = cssH + 'px'; s.cv.width = Math.round(cssW*dpr); s.cv.height = Math.round(cssH*dpr);
    s.ctx = s.cv.getContext('2d'); s.ctx.setTransform(dpr,0,0,dpr,0,0);
    s.fs = sc.fs; s.font = `700 ${s.fs}px ${MONO}`; s.ctx.font = s.font; s.cw = s.ctx.measureText('M').width || s.fs*.6;
    s.cols = Math.floor(cssW/s.cw); s.rows = Math.floor(cssH/s.fs);
    const oc = document.createElement('canvas'); oc.width = s.cols; oc.height = s.rows; s.o = oc.getContext('2d', { willReadFrequently: true });
    const n = s.cols*s.rows;
    s.seed = new Uint16Array(n).map(() => Math.random()*6e4);
    s.rv = new Float32Array(n).map((_, i) => Math.random()*.6 + Math.floor(i/s.cols)/s.rows*.3);
    s.mr = new Float32Array(n).map((_, i) => { const x = (i % s.cols)/s.cols - .5, y = Math.floor(i/s.cols)/s.rows - .5;
      return Math.min(.999, Math.random()*.7 + Math.hypot(x, y*.6)*.55); });
    s.emb = null;
    s.cssW = cssW; s.cssH = cssH; return true;
  }
  function draw(s, t){
    const sc = SCN[s.kind], { ctx, o, cols, rows, cw, fs } = s;
    ctx.clearRect(0, 0, s.cssW, s.cssH); ctx.font = s.font; ctx.textBaseline = 'top';
    if (sc.cells){
      sc.cells(s, t, (c, r, ch, a, age) => {
        if (c < 0 || c >= cols || r < 0 || r >= rows) return;
        if (age === 1){ const set = LV[3 + ((Math.random()*2) | 0)]; ch = set[(Math.random()*set.length) | 0]; }   // «шум» перед курсором
        else if (!age && Math.random() < .008) ch = LV[3][(Math.random()*14) | 0];                                 // редкие глитчи
        ctx.fillStyle = white(age ? a : .1 + .9*a*a); ctx.fillText(ch, c*cw, r*fs);   // тёмные полосы флага — тусклее
      });
      return;
    }
    o.setTransform(1,0,0,1,0,0); o.clearRect(0, 0, cols, rows);
    o.setTransform(cols/W, 0, 0, rows/sc.H, 0, 0);
    const st = sc.draw(o, t) || {}, q = st.q || 0;
    if (s.kind === 'hearts' && !s.lit && st.sweep >= 0){        // рукопожатие собралось → через 1 с лампы гаснут
      s.lit = true; const g = Gar.gen; setTimeout(() => { if (g === Gar.gen) Gar.off(); }, 1000); }
    const px = o.getImageData(0, 0, cols, rows).data;
    if (q > 0 && !s.emb) s.emb = embMask(s);
    const emb = q > 0 && s.emb, sw = st.sweep, swOn = sw > 0 && sw < 1.9;
    for (let i = 0, n = cols*rows; i < n; i++){
      let a = px[i*4 + 3]/255, edge = false, boost = 0;
      if (emb){
        const d = q - s.mr[i]; edge = d > -.05 && d < .05 && (a > .13 || emb[i] > .13);
        if (d > 0) a = emb[i];
      }
      if (swOn && a > .13){ const c = i % cols, r = (i/cols) | 0, x = c/cols*.75 + r/rows*.25 - (sw*.7 - .2); boost = Math.exp(-((x/.06)**2)); }
      if ((a < .13 && !edge) || t < s.rv[i]) continue;
      let ch, al;
      if (edge || t < s.rv[i] + .3){ ch = LV[4][(Math.random()*8) | 0]; al = .9; }
      else {
        const set = LV[Math.min(4, ((a + boost)*5) | 0)];
        if (Math.random() < .035) s.seed[i] = (Math.random()*6e4) | 0;
        ch = set[s.seed[i] % set.length]; al = .3 + .7*a + .5*boost;
      }
      ctx.fillStyle = white(al); ctx.fillText(ch, (i % cols)*cw, ((i/cols) | 0)*fs);
    }
  }
  function frame(now){
    raf = 0;
    if (!msg.classList.contains('open') || !scenes.length) return;
    raf = requestAnimationFrame(frame);
    if (now - last < 42) return; last = now;
    const br = body.getBoundingClientRect();
    for (const s of scenes){
      if (!s.cv.isConnected) continue;
      if (s.cv.clientWidth !== s.cssW && !setup(s)) continue;
      const r = s.cv.getBoundingClientRect(); if (r.bottom < br.top || r.top > br.bottom) continue;
      if (RM){ if (!s.done){ s.done = true; draw(s, SCN[s.kind].still); } continue; }
      draw(s, (now - s.t0)/1000);
    }
  }
  return {
    add(cv, kind){ const s = { cv, kind, t0: performance.now(), cssW: -1 }; scenes.push(s); this.run(); },
    clear(){ scenes = []; },
    run(){ if (!raf) raf = requestAnimationFrame(frame); }
  };
})();

/* чат: сначала «печатает…», затем текст появляется по буквам, будто его пишут прямо сейчас.
   Пока панель закрыта — время чата стоит; тап по тексту — показать всё сразу. */
const Chat = (() => {
  const body = msg.querySelector('.mbody'), box = msg.querySelector('.chat'), st = msg.querySelector('.mtime');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let run = 0, started = false, skip = false, acc = 0, since = 0, isOpen = false, stick = true;
  const vnow = () => acc + (isOpen ? performance.now() - since : 0);
  const wait = (ms, id) => new Promise((res, rej) => { const end = vnow() + ms;
    (function chk(){ if (id !== run) return rej(0); if (skip || vnow() >= end) return res(); setTimeout(chk, 15); })(); });
  const follow = () => { if (stick) body.scrollTop = body.scrollHeight; };
  body.addEventListener('scroll', () => { stick = body.scrollHeight - body.scrollTop - body.clientHeight < 30; }, { passive: true });
  const graphemes = (s, code) => (window.Intl && Intl.Segmenter)
    ? [...new Intl.Segmenter(code, { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : Array.from(s);
  async function typeInto(el, text, id, code){
    const tn = document.createTextNode(''), car = document.createElement('i'); car.className = 'car'; el.append(tn, car);
    const g = graphemes(text, code);
    for (let i = 0; i < g.length; i++){
      if (skip){ tn.data = text; break; }
      tn.data += g[i]; if (i % 3 === 0) follow();
      const c = g[i]; let ms = 21 + Math.random()*27;
      if (/[,;]/.test(c)) ms += 105; else if (/[.!?…:।]/.test(c)) ms += 225; else if (c === ' ' && Math.random() < .08) ms += 120;
      await wait(ms, id);
    }
    car.remove(); follow();
  }
  function bubble(cls){ const b = document.createElement('div'); b.className = 'bub' + (cls ? ' ' + cls : ''); box.append(b); follow(); return b; }
  async function say(text, id, code, cls){
    const b = bubble(cls); b.innerHTML = '<span class="tdots"><i></i><i></i><i></i></span>'; follow();
    await wait(460 + Math.random()*320, id);
    b.textContent = ''; await typeInto(b, text, id, code);
  }
  function scene(kind){ const m = bubble('media'), cv = document.createElement('canvas'); cv.className = 'code ' + kind; m.append(cv);
    CodeArt.add(cv, kind); follow(); return m; }
  async function play(k){
    const id = ++run, d = I18N[k]; skip = RM; stick = true; box.textContent = ''; CodeArt.clear(); Gar.light();
    st.textContent = d.typing; st.classList.add('typing');
    try {
      await wait(400, id);
      await say(d.p1, id, d.code);
      await wait(450, id);
      scene('flags');
      await wait(3000, id);                      // флаги «печатаются» по очереди
      await say(d.p3, id, d.code);
      await wait(500, id);
      scene('hearts');
      setTimeout(follow, 60);
      st.textContent = d.now; st.classList.remove('typing');
    } catch(e){}
  }
  body.addEventListener('click', () => { skip = true; });
  return {
    open(){ if (!isOpen){ isOpen = true; since = performance.now(); } if (!started){ started = true; play(curLang); } CodeArt.run(); },
    close(){ if (isOpen){ acc += performance.now() - since; isOpen = false; } },
    lang(k){ if (started) play(k); }
  };
})();

function toggleMsg(open){
  if (open === undefined) open = !msg.classList.contains('open');
  msg.classList.toggle('open', open); infoBtn.classList.toggle('open', open); infoBtn.classList.add('seen');
  infoBtn.setAttribute('aria-expanded', open); msg.setAttribute('aria-hidden', !open);
  if (open){ Gar.layout(); Chat.open(); } else Chat.close();
}
infoBtn.addEventListener('click', e => { e.stopPropagation(); toggleMsg(); });
msg.querySelector('.mx').addEventListener('click', () => toggleMsg(false));
msg.querySelector('.mlang').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.l !== curLang){ setLang(b.dataset.l); Chat.lang(b.dataset.l); } });
document.addEventListener('click', e => { if (msg.classList.contains('open') && !msg.contains(e.target) && !infoBtn.contains(e.target)) toggleMsg(false); });
setLang('pl');
