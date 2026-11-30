/* Офис SmartWork в новогоднем убранстве — векторная иллюстрация в стиле открытки.
   Фасад по фото: белые этажи с двумя лентами окон в оранжевой рамке, серый первый этаж,
   правая часть с парными окнами и оранжевыми вставками, флаги над правыми окнами. */
(function(){
  const host = document.getElementById('office');
  if (!host) return;
  let seed = 11; const rnd = ()=>{ seed = (seed*9301+49297)%233280; return seed/233280; };
  const out = [];
  const add = s => out.push(s);
  const css = [];

  /* ---------- градиенты ---------- */
  add(`<defs>
    <linearGradient id="oWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e6ea"/></linearGradient>
    <linearGradient id="oWallSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#b9c1ca" stop-opacity=".45"/></linearGradient>
    <linearGradient id="oGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3b8be"/><stop offset="1" stop-color="#959ca3"/></linearGradient>
    <linearGradient id="oOrange" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa64d"/><stop offset="1" stop-color="#e8631a"/></linearGradient>
    <linearGradient id="oPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5158"/><stop offset="1" stop-color="#30353a"/></linearGradient>
    <linearGradient id="oGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a6480"/><stop offset="1" stop-color="#1f2d3b"/></linearGradient>
    <linearGradient id="oLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1bf"/><stop offset=".6" stop-color="#ffd166"/><stop offset="1" stop-color="#f6a93b"/></linearGradient>
    <linearGradient id="oGate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d535a"/><stop offset="1" stop-color="#33383d"/></linearGradient>
    <linearGradient id="oRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b0b7"/><stop offset="1" stop-color="#7f868d"/></linearGradient>
    <linearGradient id="oSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcebf7"/></linearGradient>
    <linearGradient id="oTree" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3aa35d"/><stop offset="1" stop-color="#145a2e"/></linearGradient>
    <linearGradient id="oDeer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a45"/><stop offset="1" stop-color="#7a4b22"/></linearGradient>
    <linearGradient id="oSleigh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c94a00"/></linearGradient>
    <linearGradient id="oCoat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a4a"/><stop offset="1" stop-color="#b3141e"/></linearGradient>
    <linearGradient id="oSack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a0703f"/><stop offset="1" stop-color="#6b4220"/></linearGradient>
    <linearGradient id="oGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c9"/><stop offset=".45" stop-color="#ffd45a"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient>
    <linearGradient id="oBrick" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c2531a"/><stop offset=".5" stop-color="#e8743a"/><stop offset="1" stop-color="#a8430f"/></linearGradient>
    <linearGradient id="oFlag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa64d"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#e05a00"/></linearGradient>
    <filter id="oGlow" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="2.6"/></filter>
    <radialGradient id="oSnowman" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d3e4f2"/></radialGradient>
  </defs>`);

  /* ---------- окна ---------- */
  function pane(x,y,w,h,force){
    add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#oGlass)"/>`);
    let lit = rnd() < 0.72, flick = rnd() < 0.18;
    if (force){ lit = true; flick = false; }
    add(`<rect class="lit${flick?' flick':''}" style="animation-delay:${(-rnd()*9).toFixed(1)}s" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#oLit)" opacity="${lit?1:0}"/>`);
    add(`<rect x="${x}" y="${y}" width="${Math.max(1,w*0.28)}" height="${h}" fill="#fff" opacity=".18"/>`);
  }

  /* ---------- корпус ---------- */
  add(`<rect x="112" y="18" width="78" height="12" rx="2" fill="url(#oRoof)"/>`);
  add(`<rect x="22" y="28" width="258" height="136" fill="url(#oWall)"/>`);
  add(`<rect x="244" y="28" width="36" height="136" fill="url(#oWallSide)"/>`);
  add(`<rect x="21" y="26.5" width="260" height="2.2" fill="#5d646b"/>`);           // тёмный парапет по верху

  /* две ленты окон в оранжевой рамке (левая часть, как на фото) */
  function band(y, h, pattern){
    const x0 = 26, W = 184;
    add(`<rect x="${x0}" y="${y}" width="${W}" height="${h}" fill="#f4f5f6"/>`);
    add(`<rect x="${x0+0.8}" y="${y+0.8}" width="${W-1.6}" height="${h-1.6}" fill="none" stroke="url(#oOrange)" stroke-width="1.6"/>`);
    const items = pattern.map(p => p[0]==='W' ? {t:'W', n:+p.slice(1)} : {t:p});
    const N = items.reduce((s,i)=>s+(i.n||0),0), S = items.filter(i=>!i.n).length, G = items.filter(i=>i.n).length;
    const gap = 1.6, sw = 7.5, inner = W - 6;
    const pw = (inner - S*sw - (items.length-1)*gap - G*1.2 - N*1.0) / N;
    let x = x0 + 3; const wy = y + 3, wh = h - 6;
    for (const it of items){
      if (it.t==='W'){
        const gw = it.n*pw + it.n*1.0 + 1.2;
        add(`<rect x="${x}" y="${wy}" width="${gw}" height="${wh}" fill="#2b3036"/>`);
        let px = x + 1.1;
        for (let i=0;i<it.n;i++){ pane(px, wy+1.1, pw, wh-2.2); px += pw + 1.0; }
        x += gw + gap;
      } else {
        add(`<rect x="${x}" y="${wy}" width="${sw}" height="${wh}" fill="${it.t==='O'?'url(#oOrange)':'url(#oPanel)'}"/>`);
        x += sw + gap;
      }
    }
  }
  band(62, 21, ['W4','W4','W2','D','W3','O','W2','W3']);
  band(86, 22, ['W3','D','W2','D','W2','O','W2','D','W2','W3']);

  /* правая часть: окно | оранжевая вставка | окно — окно */
  function win(x,y,w,h){ add(`<rect x="${x-1.4}" y="${y-1.4}" width="${w+2.8}" height="${h+2.8}" rx=".6" fill="#2b3036"/>`); pane(x,y,w,h); add(`<rect x="${x+w/2-0.5}" y="${y}" width="1" height="${h}" fill="#2b3036"/>`); }
  [63.5,88].forEach(y=>{ win(219,y,12,16); add(`<rect x="233" y="${y-1.4}" width="6" height="18.8" fill="url(#oOrange)"/>`); win(241,y,12,16); win(260,y,12,16); });

  /* ---------- первый этаж (серый на всю ширину) ---------- */
  add(`<rect x="22" y="110" width="258" height="54" fill="url(#oGround)"/>`);
  add(`<rect x="22" y="110" width="258" height="1.6" fill="#80878e"/>`);
  // большие ворота
  add(`<rect x="70" y="121" width="25" height="43" rx=".8" fill="url(#oGate)"/>`);
  for (let i=73;i<95;i+=3.2) add(`<rect x="${i}" y="121" width=".8" height="43" fill="#262a2f" opacity=".55"/>`);
  add(`<rect x="82.1" y="121" width=".8" height="43" fill="#1d2125"/>`);
  // дверь
  add(`<rect x="115" y="127" width="15" height="37" rx=".8" fill="#2b3036"/>`); pane(117,129,11,33);
  // витрины (тут вечеринка силуэтов)
  const shopPanes = [];
  [[143,25],[192,24]].forEach(([x,w])=>{ add(`<rect x="${x}" y="117" width="${w}" height="47" fill="#2b3036"/>`); const pw=(w-4.5)/2; pane(x+1.5,119,pw,45,true); pane(x+3+pw,119,pw,45,true); shopPanes.push([x+1.5,119,pw,45],[x+3+pw,119,pw,45]); });
  // табличка
  add(`<rect x="171" y="120" width="18" height="11" rx="1" fill="#f7f9fb"/><rect x="173" y="122" width="5" height="2" fill="#2f5aa8"/><rect x="180" y="122" width="7" height="2" fill="#2f5aa8"/><rect x="173" y="126" width="14" height="1.5" fill="#a5afba"/>`);
  // правые окна-двери
  const rightPanes = [];
  [221,239,257].forEach(x=>{ add(`<rect x="${x}" y="117" width="15" height="47" fill="#2b3036"/>`); pane(x+1.5,119,12,45,true); rightPanes.push([x+1.5,119,12,45]); });
  // флаги над правыми окнами (как на фото)
  const flags = [['#2e8b3e','#fff','#d62828','v'],['#2e8b3e','#fff','#d62828','v'],['#ffcd00','#003893','#ce1126','h'],['#ffcd00','#0057b7','h2'],['#ffffff','#dc143c','h2']];
  flags.forEach((f,i)=>{
    const x = 226 + i*10.5;
    add(`<line x1="${x}" y1="116" x2="${x+3}" y2="103" stroke="#d8dde2" stroke-width="1"/>`);
    const fx = x+3, fy = 103, w = 7, h = 5;
    add(`<g class="wave" style="animation-delay:${(-i*0.37).toFixed(2)}s">`);
    if (f[3]==='v') add(`<rect x="${fx}" y="${fy}" width="${w/3}" height="${h}" fill="${f[0]}"/><rect x="${fx+w/3}" y="${fy}" width="${w/3}" height="${h}" fill="${f[1]}"/><rect x="${fx+2*w/3}" y="${fy}" width="${w/3}" height="${h}" fill="${f[2]}"/>`);
    else if (f[3]==='h') add(`<rect x="${fx}" y="${fy}" width="${w}" height="${h/3}" fill="${f[0]}"/><rect x="${fx}" y="${fy+h/3}" width="${w}" height="${h/3}" fill="${f[1]}"/><rect x="${fx}" y="${fy+2*h/3}" width="${w}" height="${h/3}" fill="${f[2]}"/>`);
    else add(`<rect x="${fx}" y="${fy}" width="${w}" height="${h/2}" fill="${f[0]}"/><rect x="${fx}" y="${fy+h/2}" width="${w}" height="${h/2}" fill="${f[1]}"/>`);
    add(`</g>`);
  });

  /* ---------- вечеринка-«марионетки» за окнами (отсылка к «Один дома»):
       кто-то справа тянет верёвку, к ней привязаны руки фигур — все двигаются в такт ---------- */
  const SIL = '#3a2210';
  const st = `stroke="${SIL}" stroke-width="2" stroke-linecap="round" fill="none"`;
  const ROPE = 127;
  function dancer(x, kind, s){
    const hy = (ROPE - 164)/s;          // высота верёвки в локальных координатах фигуры
    const body = kind==='dress'
      ? `<path d="M-2.6 -18 L2.6 -18 L5.2 -7 L-5.2 -7Z" fill="${SIL}"/><path d="M-1.6 -7 L-2 0 M1.6 -7 L2 0" ${st}/>`
      : `<path d="M-3 -18 L3 -18 L2.6 -9 L-2.6 -9Z" fill="${SIL}"/><path d="M-1.5 -9 L-3.5 0 M1.5 -9 L3.5 0" ${st}/>`;
    const hat = kind==='hat' ? `<path d="M-2.4 -23.5 L0 -30 L2.4 -23.5Z" fill="${SIL}"/>` : '';
    return `<g transform="translate(${x} 164) scale(${s})"><g class="mbody">
      <circle cx="0" cy="-21.5" r="2.7" fill="${SIL}"/>${hat}${body}
      <g class="mArmL"><path d="M-2.6 -17 L-7 -23" ${st}/><line x1="-7" y1="-23" x2="-7" y2="${hy}" stroke="#2a1a0c" stroke-width=".45"/></g>
      <g class="mArmR"><path d="M2.6 -17 L7 -23" ${st}/><line x1="7" y1="-23" x2="7" y2="${hy}" stroke="#2a1a0c" stroke-width=".45"/></g>
    </g></g>`;
  }
  const clipRects = [...shopPanes, ...rightPanes].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('');
  add(`<clipPath id="cpParty">${clipRects}</clipPath>`);
  add(`<g clip-path="url(#cpParty)" opacity=".88">
    <g class="mrope"><line x1="140" y1="${ROPE}" x2="266" y2="${ROPE}" stroke="#2a1a0c" stroke-width=".8"/></g>
    <g class="mglide">${dancer(150,'up',1.25)}${dancer(161,'dress',1.15)}${dancer(198,'hat',1.25)}${dancer(209,'up',1.2)}${dancer(227,'dress',1.2)}${dancer(245,'up',1.25)}</g>
    <g transform="translate(265 164) scale(1.3)"><g class="puller">
      <circle cx="0" cy="-21.5" r="2.7" fill="${SIL}"/>
      <path d="M-3 -18 L3 -18 L2.6 -9 L-2.6 -9Z" fill="${SIL}"/><path d="M-1.5 -9 L-3.5 0 M1.5 -9 L3.5 0" ${st}/>
      <path class="pullArm" d="M-1.5 -17 L-6 -26.5" ${st}/>
    </g></g>
  </g>`);
  css.push(`
  .office .mbody{animation:mbody 1s ease-in-out infinite}
  @keyframes mbody{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.8px)}}
  .office .mArmL{animation:mArmL 1s ease-in-out infinite;transform-box:fill-box;transform-origin:100% 100%}
  .office .mArmR{animation:mArmR 1s ease-in-out infinite;transform-box:fill-box;transform-origin:0 100%}
  @keyframes mArmL{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}
  @keyframes mArmR{0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg)}}
  .office .mrope{animation:mbody 1s ease-in-out infinite}
  .office .mglide{animation:mglide 4s ease-in-out infinite alternate}
  @keyframes mglide{from{transform:translateX(-4px)}to{transform:translateX(4px)}}
  .office .puller{animation:pull 1s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
  @keyframes pull{0%,100%{transform:rotate(0)}50%{transform:rotate(9deg)}}
  .office .pullArm{animation:pullArm 1s ease-in-out infinite;transform-box:fill-box;transform-origin:100% 100%}
  @keyframes pullArm{0%,100%{transform:rotate(0)}50%{transform:rotate(-22deg)}}`);

  /* ---------- дымоход с паром (левая сторона) — рисуется позже, после подарков ---------- */
  const CX = 53, CTOP = 5;   // центр и верх трубы — сюда падают подарки

  /* ---------- снег на крыше ---------- */
  add(`<rect x="108" y="13" width="86" height="7" rx="3.5" fill="url(#oSnow)"/>`);
  add(`<rect x="17" y="23" width="268" height="8" rx="4" fill="url(#oSnow)"/>`);
  for (let x=26; x<278; x+=7+rnd()*12){ const h = 3+rnd()*6; add(`<rect x="${x.toFixed(1)}" y="28" width="3.4" height="${h.toFixed(1)}" rx="1.7" fill="#ffffff"/>`); }

  /* вывеска (по центру), под ней GROUP как в логотипе */
  const bx = 22, bw = 258, sw = 150, sh = sw*70/480, sx = bx + (bw-sw)/2;
  add(`<image href="sign.png" x="${sx}" y="30" width="${sw}" height="${sh.toFixed(1)}"/>`);
  add(`<text x="${sx+sw-3}" y="60.3" text-anchor="end" font-family="Montserrat, Arial, sans-serif" font-weight="500" font-size="8.6" letter-spacing=".9" fill="#6d6e70">GROUP</text>`);

  /* ---------- гирлянды ---------- */
  const cols = ['#ff4d4d','#ffd84d','#4dc3ff','#7dff7a','#ff9a2a'];
  function garland(y0, x0, x1, seg, sag){
    let d = `M${x0} ${y0}`;
    for (let x=x0; x<x1; x+=seg) d += ` Q${x+seg/2} ${y0+sag*2} ${Math.min(x+seg,x1)} ${y0}`;
    add(`<path d="${d}" fill="none" stroke="#1d3a26" stroke-width="1"/>`);
    let k = 0;
    for (let x=x0; x<x1; x+=seg){
      for (const t of [0.2,0.5,0.8]){
        const gx = x + seg*t, gy = y0 + 2*(1-t)*t*sag*2 + 2.2;
        const c = cols[k%cols.length];
        add(`<g class="bulb b${k%3}"><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="4.2" fill="${c}" opacity=".35"/><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="1.9" fill="${c}"/></g>`);
        k++;
      }
    }
  }
  garland(33, 24, 278, 32, 3);
  garland(111.5, 24, 278, 25, 2.5);

  /* ---------- венок на воротах ---------- */
  add(`<circle cx="82.5" cy="136" r="7" fill="none" stroke="#1f7a3a" stroke-width="4"/><circle cx="82.5" cy="136" r="7" fill="none" stroke="#3aa35d" stroke-width="1.5" stroke-dasharray="2 3"/>`);
  add(`<circle cx="78.5" cy="131" r="1.2" fill="#ff7a1a"/><circle cx="87.5" cy="134" r="1.2" fill="#ff7a1a"/><circle cx="80.5" cy="142" r="1.2" fill="#ff7a1a"/>`);
  add(`<path d="M82.5 143 l-4 -3 v6z M82.5 143 l4 -3 v6z" fill="#ff7a1a"/><circle cx="82.5" cy="143" r="1.6" fill="#e05a00"/>`);

  /* ---------- сугроб перед зданием ---------- */
  add(`<path d="M0 166 C30 158 60 162 90 165 C130 169 160 159 200 162 C240 165 270 158 300 163 L300 180 L0 180Z" fill="url(#oSnow)"/>`);

  /* ---------- снеговик (на свободном сером участке слева) ---------- */
  add(`<g transform="translate(46 0)">
    <circle cx="0" cy="161" r="9" fill="url(#oSnowman)"/><circle cx="0" cy="148" r="6.5" fill="url(#oSnowman)"/><circle cx="0" cy="138" r="5" fill="url(#oSnowman)"/>
    <rect x="-6" y="132" width="12" height="1.8" rx=".9" fill="#2a2a2a"/><rect x="-4" y="126" width="8" height="7" rx="1" fill="#2a2a2a"/><rect x="-4" y="130.5" width="8" height="1.5" fill="#ff7a1a"/>
    <circle cx="-1.8" cy="137" r=".8" fill="#222"/><circle cx="1.8" cy="137" r=".8" fill="#222"/><path d="M0 139 l5 1 -5 1z" fill="#ff8c1a"/>
    <path d="M-5.5 143 Q0 146 5.5 143 L5.5 145.5 Q0 148.5 -5.5 145.5Z" fill="#ff7a1a"/><rect x="2.5" y="144" width="2.5" height="7" rx="1" fill="#e05a00"/>
    <circle cx="0" cy="148" r=".9" fill="#333"/><circle cx="0" cy="152" r=".9" fill="#333"/>
    <path d="M-6 147 L-13 152 M-10.5 150 L-12 153.5" stroke="#6b4226" stroke-width="1.1" stroke-linecap="round" fill="none"/>
    <g class="arm"><path d="M6 146 L13 139 M11 141 L14.5 141.5 M11.6 140.4 L11.8 137" stroke="#6b4226" stroke-width="1.1" stroke-linecap="round" fill="none"/></g>
  </g>`);

  /* ---------- ёлки ---------- */
  function tree(cx, by, s){
    add(`<g transform="translate(${cx} ${by}) scale(${s})"><g class="sway" style="animation-delay:${(-cx/40).toFixed(1)}s">
      <rect x="-2" y="-6" width="4" height="7" fill="#6b4226"/>
      <path d="M0 -44 L13 -24 L7 -24 L17 -10 L9 -10 L20 -4 L-20 -4 L-9 -10 L-17 -10 L-7 -24 L-13 -24Z" fill="url(#oTree)"/>
      <path d="M0 -44 L-13 -24 L-7 -24 L-17 -10 L-9 -10 L-20 -4 L0 -4Z" fill="#000" opacity=".12"/>
      <path class="tstar" d="M0 -51 l2 4.2 4.6 .5 -3.4 3.1 1 4.5 -4.2 -2.3 -4.2 2.3 1 -4.5 -3.4 -3.1 4.6 -.5z" fill="#f6c94c"/>
      ${[[-4,-30],[5,-27],[-8,-17],[3,-15],[10,-13],[-13,-7],[-2,-8],[12,-6],[0,-36]].map(([x,y],i)=>`<g class="bulb b${i%3}"><circle cx="${x}" cy="${y}" r="2.6" fill="${cols[i%cols.length]}" opacity=".35"/><circle cx="${x}" cy="${y}" r="1.3" fill="${cols[i%cols.length]}"/></g>`).join('')}
    </g></g>`);
  }
  tree(12, 168, 1); tree(289, 168, 1.05);

  /* ---------- светящиеся цифры 2027 с гирляндами ---------- */
  add(`<g class="y2027" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="26" text-anchor="middle" letter-spacing="1">
    <text class="glow" x="151" y="12" fill="#ffb347" filter="url(#oGlow)">2027</text>
    <text x="151" y="12" fill="url(#oGold)" stroke="#fff3c4" stroke-width=".5">2027</text>
  </g>`);
  function lightString(pts, y0, sag, n){
    const [x0,x1] = pts; const mid = (x0+x1)/2;
    add(`<path d="M${x0} ${y0} Q${(x0+mid)/2} ${y0+sag*2} ${mid} ${y0} Q${(mid+x1)/2} ${y0+sag*2} ${x1} ${y0}" fill="none" stroke="#1d3a26" stroke-width=".8"/>`);
    for (let i=0;i<n;i++){
      const t = (i+0.5)/n, half = t<0.5 ? t*2 : (t-0.5)*2, gx = x0 + (x1-x0)*t, gy = y0 + 2*(1-half)*half*sag*2 + 1.4, c = cols[(i+ (y0>0?2:0))%cols.length];
      add(`<g class="bulb b${i%3}"><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="3" fill="${c}" opacity=".4"/><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="1.3" fill="${c}"/></g>`);
    }
  }
  lightString([124,178], -7, 2.6, 12);
  lightString([126,176], 13.5, 1.6, 10);
  [[118,-12,1],[186,-14,.8],[151,-20,.55]].forEach(([x,y,k],i)=>add(`<path class="spark" style="animation-delay:${(-i*0.45).toFixed(2)}s" transform="translate(${x} ${y}) scale(${k})" d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2Z" fill="#fff3c4"/>`));

  /* ---------- падающая звезда ---------- */
  add(`<g class="shoot"><path d="M0 0 L26 -9" stroke="#ffe08a" stroke-width="1.4" stroke-linecap="round" opacity=".85"/><circle r="1.6" fill="#fff"/></g>`);

  /* =================================================================
     Полёт Деда Мороза + подброшенные подарки (всё по одной шкале времени)
     ================================================================= */
  const CYCLE = 14, RUN = 13.5, S = 1.4;          // 13.5 с в кадре + 0.5 с пауза за кадром
  const X0 = 356, X1 = -370;                       // от «только что за правым краем» до «только что за левым»
  const VX = (X1 - X0) / RUN;
  const YP = [[0,4],[0.463,2],[0.54,-10],[0.6,-14],[1,-18]];   // высота по доле пути
  const fx = t => X0 + VX*Math.min(t,RUN);
  const fy = t => { const p = Math.min(t,RUN)/RUN; for (let i=1;i<YP.length;i++){ if (p<=YP[i][0]){ const [p0,y0]=YP[i-1],[p1,y1]=YP[i]; return y0+(y1-y0)*(p-p0)/(p1-p0); } } return YP[YP.length-1][1]; };
  const pc = t => (t/CYCLE*100).toFixed(3) + '%';
  const SACK = [99*S, -20*S];                      // мешок в локальных координатах саней

  let k = '@keyframes fly{';
  for (const p of YP){ const t = p[0]*RUN; k += `${pc(t)}{transform:translate(${fx(t).toFixed(1)}px,${fy(t).toFixed(1)}px) scale(${S})}`; }
  k += `100%{transform:translate(${X1}px,${fy(RUN).toFixed(1)}px) scale(${S})}}`;
  css.push(k);

  /* подарки: Санта подбрасывает 6 штук, они кувыркаются и падают прямо в трубу */
  const giftCols = [['url(#oFlag)','#ffffff'],['#2e9a52','#f6c94c'],['#d62828','#ffffff'],['url(#oFlag)','#1f7a3a'],['#ffd45a','#d62828'],['#2e9a52','#ff7a1a']];
  const G = 120, throws = [];
  let gseed = 5; const gr = ()=>{ gseed = (gseed*9301+49297)%233280; return gseed/233280; };
  for (let i=0;i<6;i++){
    const tr = 7.35 + i*0.3, T = 1.25 + gr()*0.55;
    const x0 = fx(tr) + SACK[0] + (gr()-0.5)*4, y0 = fy(tr) + SACK[1];
    const vx = (CX - x0)/T, vy = (CTOP - y0 - 0.5*G*T*T)/T;
    const wob = (gr()<.5?-1:1)*(3+gr()*4), spin = (gr()<.5?-1:1)*(360+gr()*540), kk = 2 + Math.floor(gr()*2);
    let kf = `@keyframes toss${i}{0%,${pc(tr-0.01)}{opacity:0;transform:translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px)}`;
    for (let j=0;j<=10;j++){
      const tau = T*j/10, x = x0 + vx*tau + wob*Math.sin(Math.PI*kk*tau/T), y = y0 + vy*tau + 0.5*G*tau*tau;
      kf += `${pc(tr+tau)}{opacity:1;transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(spin*tau/T).toFixed(0)}deg)}`;
    }
    const tl = tr + T;
    kf += `${pc(tl+0.25)}{opacity:1;transform:translate(${CX}px,${CTOP+13}px) rotate(${spin.toFixed(0)}deg)}${pc(tl+0.26)},100%{opacity:0;transform:translate(${CX}px,${CTOP+13}px)}}`;
    css.push(kf);
    css.push(`.scene.on .office .toss${i}{animation:toss${i} ${CYCLE}s linear infinite}`);
    throws.push(tr);
    const [body, rib] = giftCols[i];
    add(`<g class="toss toss${i}"><g transform="scale(1.5)"><rect x="-3.6" y="-3" width="7.2" height="6.2" rx=".6" fill="${body}"/><rect x="-.7" y="-3" width="1.4" height="6.2" fill="${rib}"/><rect x="-3.6" y="-.6" width="7.2" height="1.2" fill="${rib}"/><path d="M0 -3 C-2 -6 -4.5 -5 -3 -3.4Z M0 -3 C2 -6 4.5 -5 3 -3.4Z" fill="${rib}"/></g></g>`);
    // вспышка при попадании
    css.push(`@keyframes pop${i}{0%,${pc(tl-0.02)}{opacity:0;transform:translate(${CX}px,${CTOP-2}px) scale(.3)}${pc(tl+0.08)}{opacity:1;transform:translate(${CX}px,${CTOP-2}px) scale(1.3)}${pc(tl+0.4)},100%{opacity:0;transform:translate(${CX}px,${CTOP-2}px) scale(1.9)}}
    .scene.on .office .pop${i}{animation:pop${i} ${CYCLE}s linear infinite}`);
  }

  /* дымоход поверх подарков — они исчезают внутри */
  const cx0 = CX - 7;
  add(`<rect x="${cx0}" y="${CTOP+2}" width="14" height="${26-CTOP-2}" fill="url(#oBrick)"/>`);
  for (let y=CTOP+6; y<26; y+=5) add(`<rect x="${cx0}" y="${y}" width="14" height=".7" fill="#7a2e08" opacity=".45"/>`);
  for (let y=CTOP+3.5, j=0; y<24; y+=5, j++) add(`<rect x="${cx0+(j%2?4:8)}" y="${y}" width=".7" height="2.5" fill="#7a2e08" opacity=".45"/><rect x="${cx0+(j%2?10:2)}" y="${y+2.5}" width=".7" height="2.5" fill="#7a2e08" opacity=".45"/>`);
  add(`<rect x="${cx0-2}" y="${CTOP}" width="18" height="4" rx="1" fill="#8f3a0e"/>`);
  add(`<path d="M${cx0-3} ${CTOP+1} Q${cx0+1} ${CTOP-3.5} ${cx0+7} ${CTOP-1.5} Q${cx0+13} ${CTOP-4} ${cx0+17.5} ${CTOP+1} Q${cx0+16} ${CTOP+3} ${cx0+7} ${CTOP+2.4} Q${cx0-1} ${CTOP+3} ${cx0-3} ${CTOP+1}Z" fill="url(#oSnow)"/>`);
  for (let i=0;i<5;i++) add(`<circle class="steam" style="animation-delay:${(-i*0.9).toFixed(1)}s" cx="${CX}" cy="${CTOP-2}" r="3.2" fill="#ffffff"/>`);
  for (let i=0;i<6;i++) add(`<path class="pop pop${i}" d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4Z" fill="#ffe08a"/>`);

  /* рука Санты делает бросок в моменты подбрасывания */
  let ka = '@keyframes throwArm{0%{transform:rotate(0)}';
  for (const tr of throws) ka += `${pc(tr-0.12)}{transform:rotate(0)}${pc(tr-0.02)}{transform:rotate(-75deg)}${pc(tr+0.14)}{transform:rotate(10deg)}`;
  ka += `${pc(throws[throws.length-1]+0.3)},100%{transform:rotate(0)}}`;
  css.push(ka);

  /* ---------- олень ---------- */
  function deer(x, nose){
    return `<g transform="translate(${x} 0)">
      <path class="leg-a" d="M-4 2 L-7 9 M-2 2 L-1 9" stroke="#6b4226" stroke-width="1.4" stroke-linecap="round"/>
      <path class="leg-b" d="M4 2 L7 8 M6 1 L10 6" stroke="#6b4226" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="8" ry="3.8" fill="url(#oDeer)"/>
      <ellipse cx="1" cy="1.4" rx="5.5" ry="1.8" fill="#e8cfa6" opacity=".55"/>
      <circle cx="8" cy="-1" r="1.6" fill="#fff"/>
      <path d="M-6 -2 L-10 -8 L-8 -9 L-4 -3Z" fill="url(#oDeer)"/>
      <ellipse cx="-11" cy="-9" rx="3.6" ry="2.4" fill="url(#oDeer)"/>
      <path d="M-9 -11.5 l1.5 -1.2" stroke="#7a4b22" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M-10 -11 l-1 -5 m1 2 l-3 -2 M-8 -11 l1 -5 m-1 2 l3 -2" stroke="#c9a06b" stroke-width="1" stroke-linecap="round" fill="none"/>
      <circle cx="-11" cy="-10" r=".7" fill="#222"/>
      <circle cx="-14.4" cy="-8.6" r="${nose?1.7:1.1}" fill="${nose?'#ff2e2e':'#3b2414'}"/>
      ${nose?'<circle class="nose" cx="-14.4" cy="-8.6" r="3.6" fill="#ff2e2e" opacity=".35"/>':''}
      <path d="M-3 -1.5 Q0 -3.4 3 -1.5" stroke="#d62828" stroke-width="1.6" fill="none"/>
      <circle cx="0" cy="-1.6" r="1" fill="#f6c94c"/><circle cx="-2" cy="-2.2" r=".7" fill="#f6c94c"/><circle cx="2" cy="-2.2" r=".7" fill="#f6c94c"/>
    </g>`;
  }

  /* ---------- транспарант: флаг из вертикальных полос, каждая колышется со сдвигом фазы,
       поэтому надпись изгибается вместе с тканью ---------- */
  const FX0 = 122, FX1 = 226, NS = 26, SWD = (FX1-FX0)/NS, WT = 1.3;
  let flag = `<g id="flagBody"><path d="M${FX0} -12 L${FX1} -12 L${FX1-8} -1.5 L${FX1} 9 L${FX0} 9Z" fill="url(#oFlag)"/>
    <rect x="${FX0}" y="-12" width="${FX1-FX0-4}" height="2.2" fill="#fff" opacity=".25"/>
    <image href="banner_text.png" x="${(FX0+FX1)/2-4-32}" y="-10.6" width="64" height="18.1"/></g>`;
  let strips = '';
  for (let i=0;i<NS;i++){
    const x = FX0 + i*SWD, a = (0.25 + 2.1*i/NS).toFixed(2), d = (-(WT*1.2)*(1-i/NS)).toFixed(2);
    flag += `<clipPath id="fc${i}"><rect x="${(x-0.06).toFixed(2)}" y="-20" width="${(SWD+0.12).toFixed(2)}" height="40"/></clipPath>`;
    strips += `<g class="fs" style="--a:${a};animation-delay:${d}s"><use href="#flagBody" clip-path="url(#fc${i})"/><rect class="fshade" style="animation-delay:${(d-WT/4).toFixed(2)}s" x="${x.toFixed(2)}" y="-12" width="${SWD.toFixed(2)}" height="21" fill="#000" clip-path="url(#fc${NS-1})" opacity="0"/></g>`;
  }
  // тень-полоса не должна вылезать за хвост: используем форму флага как клип для затенения
  strips = strips.replace(/ clip-path="url\(#fc\d+\)" opacity="0"\/>/g, ' clip-path="url(#fShape)" opacity="0"/>');
  flag += `<clipPath id="fShape"><path d="M${FX0} -12 L${FX1} -12 L${FX1-8} -1.5 L${FX1} 9 L${FX0} 9Z"/></clipPath>`;
  css.push(`
  .office .fs{animation:fwave ${WT}s ease-in-out infinite}
  @keyframes fwave{0%,100%{transform:translateY(calc(var(--a) * -1px))}50%{transform:translateY(calc(var(--a) * 1px))}}
  .office .fshade{animation:fshade ${WT}s ease-in-out infinite}
  @keyframes fshade{0%,100%{opacity:0}50%{opacity:.16}}`);

  /* ---------- Санта (подробнее) в санях ---------- */
  const santa = `
    <g transform="translate(80 0)">
      <!-- мешок с подарками -->
      <path d="M13 -9 Q11 -21 17 -25 Q22 -28 25 -22 Q28 -15 26 -9Z" fill="url(#oSack)"/>
      <path d="M15.5 -24.5 Q19 -23 23.5 -25" stroke="#4a2c12" stroke-width="1" fill="none"/>
      <rect x="14" y="-30" width="5" height="5" rx=".5" fill="#ff8a2a" transform="rotate(-14 16.5 -27.5)"/><rect x="16" y="-30" width=".9" height="5" fill="#fff" transform="rotate(-14 16.5 -27.5)"/>
      <rect x="19" y="-31" width="4.5" height="5.5" rx=".5" fill="#2e9a52"/><rect x="20.8" y="-31" width=".9" height="5.5" fill="#f6c94c"/>
      <circle cx="24.5" cy="-27" r="2.2" fill="#d62828"/>
      <!-- тело -->
      <path d="M1.5 -7 Q-0.5 -15.5 3.8 -19.6 Q8 -22.6 12.2 -19.6 Q15.6 -15.5 14.4 -7Z" fill="url(#oCoat)"/>
      <rect x="7.3" y="-19.5" width="1.5" height="11" fill="#fff"/>
      <rect x="1.8" y="-12.6" width="12.4" height="2.1" fill="#2a1a10"/>
      <rect x="6.6" y="-13.2" width="2.9" height="3.2" rx=".4" fill="none" stroke="#f6c94c" stroke-width=".7"/>
      <rect x="1" y="-8.6" width="14" height="2.4" rx="1.2" fill="#fff"/>
      <!-- рука с вожжами -->
      <path d="M4.5 -17 Q0.5 -15.5 -2.5 -12.2" stroke="url(#oCoat)" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <circle cx="-2.4" cy="-13.1" r="1.6" fill="#fff"/>
      <circle cx="-3.2" cy="-11.8" r="1.4" fill="#1f7a3a"/>
      <!-- голова -->
      <circle cx="8" cy="-23" r="3.5" fill="#ffd9b8"/>
      <path d="M4.4 -23.2 Q3.6 -16.2 8 -14.8 Q12.4 -16.2 11.6 -23.2 Q10.2 -20.6 8 -21.1 Q5.8 -20.6 4.4 -23.2Z" fill="#ffffff"/>
      <circle cx="5.2" cy="-18.6" r="1" fill="#eef3f7"/><circle cx="8" cy="-16" r="1.1" fill="#eef3f7"/><circle cx="10.8" cy="-18.6" r="1" fill="#eef3f7"/>
      <path d="M5.4 -21.8 Q6.8 -22.9 8 -21.8 Q9.2 -22.9 10.6 -21.8 Q9.2 -20.8 8 -21.3 Q6.8 -20.8 5.4 -21.8Z" fill="#f4f4f4"/>
      <circle cx="6.7" cy="-22.9" r=".95" fill="#f29a84"/>
      <circle cx="6.2" cy="-24.4" r=".45" fill="#2a1a10"/><circle cx="9.6" cy="-24.4" r=".45" fill="#2a1a10"/>
      <circle cx="5.6" cy="-22.6" r=".8" fill="#ff8f8f" opacity=".5"/>
      <path d="M5.4 -25.4 Q6.2 -26 7 -25.6 M8.8 -25.6 Q9.6 -26 10.4 -25.4" stroke="#fff" stroke-width=".6" fill="none"/>
      <!-- шапка развевается назад -->
      <path d="M4.2 -25.2 Q5.6 -32 12.6 -31.2 Q17.6 -30.4 19.6 -25.4 L17.2 -25.8 Q14.6 -28.4 12 -25.4Z" fill="url(#oCoat)"/>
      <rect x="3.8" y="-26.8" width="8.8" height="2.3" rx="1.1" fill="#fff"/>
      <circle cx="19.6" cy="-25" r="1.8" fill="#fff"/>
      <!-- рука, подбрасывающая подарки -->
      <g class="throw"><path d="M11 -17.5 Q13.8 -19.5 14.8 -22.6" stroke="url(#oCoat)" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="15" cy="-23.4" r="1.4" fill="#1f7a3a"/></g>
      <!-- сани -->
      <path d="M-6 -9 Q-7 2 4 2 L24 2 Q30 2 30 -8 L30 -15 Q30 -18 27 -18 L25 -18 Q23 -8 15 -7 L-2 -7 Q-4 -9 -6 -9Z" fill="url(#oSleigh)"/>
      <path d="M-6 -9 Q-12 -11 -11 -15.5 Q-9.5 -18.5 -6.8 -15.6" stroke="#f6c94c" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <path d="M-4 -5 Q6 -3 26 -4" stroke="#f6c94c" stroke-width=".9" fill="none"/>
      <path d="M25 -17 L25 -6" stroke="#f6c94c" stroke-width=".7"/>
      <path d="M10 -4.6 l.9 1.8 2 .2 -1.5 1.3 .4 2 -1.8 -1 -1.8 1 .4 -2 -1.5 -1.3 2 -.2z" fill="#ffe08a"/>
      <path d="M-11 6 L26 6 Q33 6 33 0" stroke="#f6c94c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M-11 6 Q-16 6 -15.5 1.5 Q-15 -1.5 -12 0" stroke="#f6c94c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <path d="M1 2 L0 6 M20 2 L21 6" stroke="#f6c94c" stroke-width="1"/>
    </g>`;

  add(`<g class="sleigh-fly"><g class="sleigh-bob">
    <path d="M77 -12 Q62 -5 48 -2.4 L24 -2.4 L0 -2.4" stroke="#f6c94c" stroke-width=".8" fill="none"/>
    ${deer(0,true)}${deer(24,false)}${deer(48,false)}
    <path d="M108 -8 Q115 -4 122 -11" stroke="#f6c94c" stroke-width=".7" fill="none"/>
    <path d="M108 -8 Q115 1 122 8" stroke="#f6c94c" stroke-width=".7" fill="none"/>
    <rect x="${FX0-0.8}" y="-14" width="1.6" height="24" rx=".8" fill="#f6c94c"/>
    <defs>${flag}</defs>
    <g class="banner">${strips}</g>
    ${santa}
    <g class="trail"><circle cx="234" cy="2" r="1.2" fill="#ffe08a"/><circle cx="242" cy="-1" r=".9" fill="#ffe08a" opacity=".7"/><circle cx="250" cy="3" r=".8" fill="#fff" opacity=".6"/><circle cx="258" cy="0" r=".6" fill="#ffe08a" opacity=".4"/></g>
  </g></g>`);

  /* Санта стартует вместе с появлением здания: сразу над правой частью крыши */
  const START = 4.3;
  css.push(`
  .office .sleigh-fly{transform:translate(${X0}px,4px) scale(${S})}
  .scene.on .office .sleigh-fly{animation:fly ${CYCLE}s linear infinite}
  .scene.on .office .throw{animation:throwArm ${CYCLE}s linear infinite}
  .office .throw{transform-box:fill-box;transform-origin:0 100%}
  .office .toss,.office .pop{opacity:0}
  .office .pop{transform-box:fill-box;transform-origin:center}
  .scene.on .office .sleigh-fly,.scene.on .office .throw,.scene.on .office .toss,.scene.on .office .pop{animation-delay:-${START}s}
  .office .nose{animation:bulb 1s ease-in-out infinite}`);

  const style = document.createElement('style');
  style.textContent = css.join('\n');
  document.head.appendChild(style);
  host.innerHTML = `<svg viewBox="0 -42 300 222" role="img" aria-label="Biuro SmartWork w świątecznej odsłonie">${out.join('')}</svg>`;
})();
