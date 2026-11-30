/* Офис SmartWork в новогоднем убранстве — векторная иллюстрация в стиле открытки */
(function(){
  const host = document.getElementById('office');
  if (!host) return;
  let seed = 11; const rnd = ()=>{ seed = (seed*9301+49297)%233280; return seed/233280; };
  const out = [];
  const add = s => out.push(s);

  /* ---------- градиенты ---------- */
  add(`<defs>
    <linearGradient id="oWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient>
    <linearGradient id="oWallSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#b9c1ca" stop-opacity=".55"/></linearGradient>
    <linearGradient id="oGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9bec4"/><stop offset="1" stop-color="#959ca3"/></linearGradient>
    <linearGradient id="oOrange" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa64d"/><stop offset="1" stop-color="#e8631a"/></linearGradient>
    <linearGradient id="oPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#525960"/><stop offset="1" stop-color="#34393f"/></linearGradient>
    <linearGradient id="oGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a6480"/><stop offset="1" stop-color="#1f2d3b"/></linearGradient>
    <linearGradient id="oLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1bf"/><stop offset=".6" stop-color="#ffd166"/><stop offset="1" stop-color="#f6a93b"/></linearGradient>
    <linearGradient id="oGate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6068"/><stop offset="1" stop-color="#3a3f45"/></linearGradient>
    <linearGradient id="oRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b0b7"/><stop offset="1" stop-color="#7f868d"/></linearGradient>
    <linearGradient id="oSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcebf7"/></linearGradient>
    <linearGradient id="oTree" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3aa35d"/><stop offset="1" stop-color="#145a2e"/></linearGradient>
    <linearGradient id="oDeer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a45"/><stop offset="1" stop-color="#7a4b22"/></linearGradient>
    <linearGradient id="oSleigh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c94a00"/></linearGradient>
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
  add(`<rect x="236" y="28" width="44" height="136" fill="url(#oWallSide)"/>`);

  /* ленты окон (левая часть) */
  function band(y, pattern){
    add(`<rect x="26" y="${y}" width="182" height="17" rx="1.5" fill="url(#oOrange)"/>`);
    const total = pattern.reduce((s,p)=>s + (p[0]==='W' ? +p.slice(1)*10 : 10),0) + 2;
    let x = 26 + (182-total)/2;
    add(`<rect x="${x}" y="${y+2}" width="${total}" height="13" fill="#2f353b"/>`);
    x += 2;
    for (const p of pattern){
      if (p[0]==='W'){ for (let i=0;i<+p.slice(1);i++){ pane(x,y+2,8,13); x+=10; } }
      else { add(`<rect x="${x-2}" y="${y+2}" width="12" height="13" fill="${p==='O'?'url(#oOrange)':'url(#oPanel)'}"/>`); x+=10; }
    }
  }
  band(64,['W4','D','W3','O','W4','D','W3']);
  band(86,['W3','D','W3','D','W3','O','W2','D','W2']);

  /* окна правой части */
  function win(x,y,w,h){ add(`<rect x="${x-1.5}" y="${y-1.5}" width="${w+3}" height="${h+3}" rx="1" fill="#2f353b"/>`); pane(x,y,w,h); add(`<rect x="${x+w/2-0.5}" y="${y}" width="1" height="${h}" fill="#2f353b"/>`); }
  [64,86].forEach(y=>{ win(216,y+1,12,15); win(232,y+1,12,15); add(`<rect x="248" y="${y}" width="8" height="18" fill="url(#oOrange)"/>`); win(260,y+1,12,15); });

  /* ---------- первый этаж ---------- */
  add(`<rect x="22" y="108" width="188" height="56" fill="url(#oGround)"/>`);
  add(`<rect x="22" y="108" width="188" height="2" fill="#8d949b"/>`);
  // ворота
  add(`<rect x="32" y="120" width="28" height="44" rx="1" fill="url(#oGate)"/>`);
  for (let i=36;i<60;i+=4) add(`<rect x="${i}" y="120" width="1" height="44" fill="#2f343a" opacity=".6"/>`);
  // дверь
  add(`<rect x="68" y="126" width="14" height="38" rx="1" fill="#2f353b"/>`); pane(70,128,10,18);
  // витрины
  [[90,118],[140,118]].forEach(([x,y])=>{ add(`<rect x="${x}" y="${y}" width="26" height="46" fill="#2f353b"/>`); pane(x+2,y+2,10,44,true); pane(x+14,y+2,10,44,true); });
  // табличка
  add(`<rect x="119" y="122" width="18" height="11" rx="1" fill="#f7f9fb"/><rect x="121" y="124" width="5" height="2" fill="#2f5aa8"/><rect x="128" y="124" width="7" height="2" fill="#2f5aa8"/><rect x="121" y="128" width="14" height="1.5" fill="#a5afba"/>`);
  // флаги
  const flags = [['#2e8b3e','#fff','#d62828','v'],['#ff9933','#fff','#138808','h'],['#ffcd00','#003893','#ce1126','h'],['#0057b7','#ffd700','h2'],['#ffffff','#dc143c','h2']];
  flags.forEach((f,i)=>{
    const x = 172 + i*7.5;
    add(`<line x1="${x}" y1="128" x2="${x+3}" y2="112" stroke="#d8dde2" stroke-width="1"/>`);
    const fx = x+3, fy = 112, w = 6, h = 4.5;
    add(`<g class="wave" style="animation-delay:${(-i*0.37).toFixed(2)}s">`);
    if (f[3]==='v') add(`<rect x="${fx}" y="${fy}" width="2" height="${h}" fill="${f[0]}"/><rect x="${fx+2}" y="${fy}" width="2" height="${h}" fill="${f[1]}"/><rect x="${fx+4}" y="${fy}" width="2" height="${h}" fill="${f[2]}"/>`);
    else if (f[3]==='h') add(`<rect x="${fx}" y="${fy}" width="${w}" height="1.5" fill="${f[0]}"/><rect x="${fx}" y="${fy+1.5}" width="${w}" height="1.5" fill="${f[1]}"/><rect x="${fx}" y="${fy+3}" width="${w}" height="1.5" fill="${f[2]}"/>`);
    else add(`<rect x="${fx}" y="${fy}" width="${w}" height="2.25" fill="${f[0]}"/><rect x="${fx}" y="${fy+2.25}" width="${w}" height="2.25" fill="${f[1]}"/>`);
    add(`</g>`);
  });
  // правая часть первого этажа
  [214,236,258].forEach(x=>{ add(`<rect x="${x}" y="116" width="19" height="48" fill="#2f353b"/>`); pane(x+2,118,15,46,true); });

  /* ---------- вечеринка силуэтов в больших окнах (отсылка к «Один дома») ---------- */
  const SIL = '#3a2210';
  function fig(kind, delay){
    const st = `stroke="${SIL}" stroke-width="2" stroke-linecap="round" fill="none"`;
    const body = kind==='dress'
      ? `<path d="M-2.6 -18 L2.6 -18 L5 -7 L-5 -7Z" fill="${SIL}"/><path d="M-1.6 -7 L-2 0 M1.6 -7 L2 0" ${st}/>`
      : `<path d="M-3 -18 L3 -18 L2.6 -9 L-2.6 -9Z" fill="${SIL}"/><path d="M-1.5 -9 L-3.5 0 M1.5 -9 L3.5 0" ${st}/>`;
    const up = kind!=='side';
    const aL = up ? 'M-2.6 -17 L-7 -24' : 'M-2.6 -17 L-8 -12';
    const aR = up ? 'M2.6 -17 L7.5 -23' : 'M2.6 -17 L8 -13';
    const hat = kind==='hat' ? `<path d="M-2.4 -23.5 L0 -30 L2.4 -23.5Z" fill="${SIL}"/>` : '';
    return `<g class="dancer" style="animation-delay:${delay}s"><circle cx="0" cy="-21.5" r="2.7" fill="${SIL}"/>${hat}${body}
      <path class="armL" style="animation-delay:${delay}s" d="${aL}" ${st}/><path class="armR" style="animation-delay:${delay}s" d="${aR}" ${st}/></g>`;
  }
  add(`<clipPath id="cpRight"><rect x="216" y="118" width="15" height="46"/><rect x="238" y="118" width="15" height="46"/><rect x="260" y="118" width="15" height="46"/></clipPath>`);
  add(`<clipPath id="cpShop"><rect x="92" y="120" width="10" height="44"/><rect x="104" y="120" width="10" height="44"/><rect x="142" y="120" width="10" height="44"/><rect x="154" y="120" width="10" height="44"/></clipPath>`);
  add(`<g clip-path="url(#cpRight)" opacity=".85">
    <g class="slide"><g transform="translate(224 164) scale(1.25)">${fig('up',0)}</g><g transform="translate(252 164) scale(1.2)">${fig('dress',-.3)}</g></g>
    <g class="slide s2"><g transform="translate(268 164) scale(1.3)">${fig('hat',-.15)}</g></g>
  </g>`);
  add(`<g clip-path="url(#cpShop)" opacity=".85">
    <g class="slide s3"><g transform="translate(103 164) scale(1.2)">${fig('side',-.2)}</g></g>
    <g class="slide s4"><g transform="translate(153 164) scale(1.25)">${fig('up',-.4)}</g><g transform="translate(178 164) scale(1.15)">${fig('dress',-.1)}</g></g>
  </g>`);

  /* ---------- вывеска по центру здания ---------- */
  const bx = 22, bw = 258, sw = 150, sh = sw*70/480;

  /* ---------- подарки, которые Дед Мороз бросает в трубу ---------- */
  const giftDrop = (cls, body, rib) => `<g class="drop ${cls}"><g transform="scale(1.5)"><rect x="-3.6" y="-3" width="7.2" height="6.2" rx=".6" fill="${body}"/><rect x="-.7" y="-3" width="1.4" height="6.2" fill="${rib}"/><rect x="-3.6" y="-.6" width="7.2" height="1.2" fill="${rib}"/><path d="M0 -3 C-2 -6 -4.5 -5 -3 -3.4Z M0 -3 C2 -6 4.5 -5 3 -3.4Z" fill="${rib}"/></g></g>`;
  add(giftDrop('d1','url(#oFlag)','#ffffff'));
  add(giftDrop('d2','#2e9a52','#f6c94c'));

  /* ---------- дымоход с паром (левая сторона) ---------- */
  const cx0 = 46;
  add(`<rect x="${cx0}" y="6" width="14" height="20" fill="url(#oBrick)"/>`);
  for (let y=10; y<26; y+=5) add(`<rect x="${cx0}" y="${y}" width="14" height=".7" fill="#7a2e08" opacity=".45"/>`);
  for (let y=7.5, k=0; y<24; y+=5, k++) add(`<rect x="${cx0+(k%2?4:8)}" y="${y}" width=".7" height="2.5" fill="#7a2e08" opacity=".45"/><rect x="${cx0+(k%2?10:2)}" y="${y+2.5}" width=".7" height="2.5" fill="#7a2e08" opacity=".45"/>`);
  add(`<rect x="${cx0-2}" y="4" width="18" height="4" rx="1" fill="#8f3a0e"/>`);
  add(`<path d="M${cx0-3} 5 Q${cx0+1} 0.5 ${cx0+7} 2.5 Q${cx0+13} 0 ${cx0+17.5} 5 Q${cx0+16} 7 ${cx0+7} 6.4 Q${cx0-1} 7 ${cx0-3} 5Z" fill="url(#oSnow)"/>`);
  for (let i=0;i<5;i++) add(`<circle class="steam" style="animation-delay:${(-i*0.9).toFixed(1)}s" cx="${cx0+7}" cy="2" r="3.2" fill="#ffffff"/>`);
  add(`<path class="pop" d="M0 -7 L1.6 -1.6 L7 0 L1.6 1.6 L0 7 L-1.6 1.6 L-7 0 L-1.6 -1.6Z" fill="#ffe08a"/>`);

  /* ---------- снег на крыше ---------- */
  add(`<rect x="108" y="13" width="86" height="7" rx="3.5" fill="url(#oSnow)"/>`);
  add(`<rect x="17" y="23" width="268" height="8" rx="4" fill="url(#oSnow)"/>`);
  for (let x=26; x<278; x+=7+rnd()*12){ const h = 3+rnd()*6; add(`<rect x="${x.toFixed(1)}" y="28" width="3.4" height="${h.toFixed(1)}" rx="1.7" fill="#ffffff"/>`); }

  /* вывеска поднята выше, под ней GROUP как в оригинальном логотипе */
  const sx = bx + (bw-sw)/2;
  add(`<image href="sign.png" x="${sx}" y="25" width="${sw}" height="${sh.toFixed(1)}"/>`);
  add(`<text x="${sx+sw-3}" y="56.5" text-anchor="end" font-family="Montserrat, Arial, sans-serif" font-weight="500" font-size="8.6" letter-spacing=".9" fill="#6d6e70">GROUP</text>`);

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
  garland(110, 24, 208, 23, 2.5);

  /* ---------- венок на воротах ---------- */
  add(`<circle cx="46" cy="136" r="7" fill="none" stroke="#1f7a3a" stroke-width="4"/><circle cx="46" cy="136" r="7" fill="none" stroke="#3aa35d" stroke-width="1.5" stroke-dasharray="2 3"/>`);
  add(`<circle cx="42" cy="131" r="1.2" fill="#ff7a1a"/><circle cx="51" cy="134" r="1.2" fill="#ff7a1a"/><circle cx="44" cy="142" r="1.2" fill="#ff7a1a"/>`);
  add(`<path d="M46 143 l-4 -3 v6z M46 143 l4 -3 v6z" fill="#ff7a1a"/><circle cx="46" cy="143" r="1.6" fill="#e05a00"/>`);

  /* ---------- сугроб перед зданием ---------- */
  add(`<path d="M0 166 C30 158 60 162 90 165 C130 169 160 159 200 162 C240 165 270 158 300 163 L300 180 L0 180Z" fill="url(#oSnow)"/>`);

  /* ---------- снеговик ---------- */
  add(`<g transform="translate(196 0)">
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


  /* ---------- светящиеся цифры 2027 над центром здания ---------- */
  add(`<g class="y2027" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="26" text-anchor="middle" letter-spacing="1">
    <text class="glow" x="151" y="12" fill="#ffb347" filter="url(#oGlow)">2027</text>
    <text x="151" y="12" fill="url(#oGold)" stroke="#fff3c4" stroke-width=".5">2027</text>
  </g>`);
  [[118,-12,1],[186,-14,.8],[124,6,.6],[181,4,.7],[151,-19,.55]].forEach(([x,y,k],i)=>add(`<path class="spark" style="animation-delay:${(-i*0.45).toFixed(2)}s" transform="translate(${x} ${y}) scale(${k})" d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2Z" fill="#fff3c4"/>`));

  /* ---------- падающая звезда ---------- */
  add(`<g class="shoot"><path d="M0 0 L26 -9" stroke="#ffe08a" stroke-width="1.4" stroke-linecap="round" opacity=".85"/><circle r="1.6" fill="#fff"/></g>`);

  /* ---------- Дед Мороз с оленями пролетает над зданием ---------- */
  function deer(x, nose){
    return `<g transform="translate(${x} 0)">
      <path class="leg-a" d="M-4 2 L-7 9 M-2 2 L-1 9" stroke="#6b4226" stroke-width="1.4" stroke-linecap="round"/>
      <path class="leg-b" d="M4 2 L7 8 M6 1 L10 6" stroke="#6b4226" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="8" ry="3.8" fill="url(#oDeer)"/>
      <circle cx="8" cy="-1" r="1.6" fill="#fff"/>
      <path d="M-6 -2 L-10 -8 L-8 -9 L-4 -3Z" fill="url(#oDeer)"/>
      <ellipse cx="-11" cy="-9" rx="3.6" ry="2.4" fill="url(#oDeer)"/>
      <path d="M-10 -11 l-1 -5 m1 2 l-3 -2 M-8 -11 l1 -5 m-1 2 l3 -2" stroke="#c9a06b" stroke-width="1" stroke-linecap="round" fill="none"/>
      <circle cx="-11" cy="-10" r=".7" fill="#222"/>
      <circle cx="-14.4" cy="-8.6" r="${nose?1.7:1.1}" fill="${nose?'#ff2e2e':'#3b2414'}"/>
      ${nose?'<circle cx="-14.4" cy="-8.6" r="3.6" fill="#ff2e2e" opacity=".3"/>':''}
      <path d="M-3 -1.5 Q0 -3.4 3 -1.5" stroke="#d62828" stroke-width="1.6" fill="none"/>
      <circle cx="0" cy="-1.6" r="1" fill="#f6c94c"/>
    </g>`;
  }
  add(`<g class="sleigh-fly"><g class="sleigh-bob">
    <path d="M-12 -8 Q10 -2 30 -2 Q48 -2 62 2" stroke="#f6c94c" stroke-width=".8" fill="none"/>
    ${deer(0,true)}${deer(26,false)}
    <g transform="translate(58 0)">
      <path d="M10 -10 Q8 -22 18 -22 L20 -20 Q14 -18 16 -12Z" fill="#8b5a2b"/>
      <rect x="11" y="-24" width="5" height="5" fill="#ff8a2a" transform="rotate(-12 13 -21)"/><rect x="16" y="-25" width="4" height="4" fill="#3aa35d"/>
      <circle cx="3" cy="-12" r="5" fill="#d62828"/>
      <circle cx="1" cy="-17" r="3.2" fill="#ffd9b8"/>
      <path d="M-2 -16 Q1 -10 4 -16 Q1 -13 -2 -16Z" fill="#fff"/><path d="M-2.5 -15 Q1 -8.5 4.5 -15" fill="#fff"/>
      <path d="M-2.5 -18.5 Q1 -26 6 -22 L4 -18.5Z" fill="#d62828"/><rect x="-3" y="-19.5" width="7.5" height="1.8" rx=".9" fill="#fff"/><circle cx="6.4" cy="-22" r="1.4" fill="#fff"/>
      <path d="M-2 -12 L-7 -9" stroke="#d62828" stroke-width="2.2" stroke-linecap="round"/><circle cx="-7.5" cy="-8.8" r="1.1" fill="#fff"/>
      <path d="M-6 -9 Q-6 2 4 2 L22 2 Q26 2 26 -6 L26 -12 L20 -12 Q18 -6 12 -6 L-2 -6 Q-4 -9 -6 -9Z" fill="url(#oSleigh)"/>
      <path d="M-4 -5 Q6 -3 22 -4" stroke="#f6c94c" stroke-width=".9" fill="none"/>
      <path d="M-10 5 L24 5 Q30 5 30 0" stroke="#f6c94c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M-10 5 Q-13 5 -12 2" stroke="#f6c94c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <path d="M2 2 L1 5 M18 2 L19 5" stroke="#f6c94c" stroke-width="1"/>
    </g>
    <!-- транспарант «Pracuj z nami!» -->
    <path d="M86 -7 Q95 -4 104 -11" stroke="#f6c94c" stroke-width=".7" fill="none"/>
    <path d="M86 -7 Q95 0 104 8" stroke="#f6c94c" stroke-width=".7" fill="none"/>
    <rect x="103.2" y="-13" width="1.6" height="23" rx=".8" fill="#f6c94c"/>
    <g class="banner">
      <path fill="url(#oFlag)" stroke="#fff" stroke-opacity=".5" stroke-width=".4" d="M104 -12 Q130 -16 156 -12 T208 -12 L200 -1.5 L208 9 Q182 13 156 9 T104 9Z">
        <animate attributeName="d" dur="1.4s" repeatCount="indefinite" values="M104 -12 Q130 -16 156 -12 T208 -12 L200 -1.5 L208 9 Q182 13 156 9 T104 9Z;M104 -12 Q130 -8 156 -12 T208 -12 L200 -1.5 L208 9 Q182 5 156 9 T104 9Z;M104 -12 Q130 -16 156 -12 T208 -12 L200 -1.5 L208 9 Q182 13 156 9 T104 9Z"/>
      </path>
      <path d="M104 -12 Q130 -16 156 -12 T208 -12" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none">
        <animate attributeName="d" dur="1.4s" repeatCount="indefinite" values="M104 -12 Q130 -16 156 -12 T208 -12;M104 -12 Q130 -8 156 -12 T208 -12;M104 -12 Q130 -16 156 -12 T208 -12"/>
      </path>
      <image href="banner_text.png" x="124" y="-10.6" width="64" height="18.1"/>
    </g>
    <g class="trail"><circle cx="214" cy="2" r="1.2" fill="#ffe08a"/><circle cx="222" cy="-1" r=".9" fill="#ffe08a" opacity=".7"/><circle cx="230" cy="3" r=".8" fill="#fff" opacity=".6"/><circle cx="238" cy="0" r=".6" fill="#ffe08a" opacity=".4"/></g>
  </g></g>`);

  host.innerHTML = `<svg viewBox="0 -42 300 222" role="img" aria-label="Biuro SmartWork w świątecznej odsłonie">${out.join('')}</svg>`;
})();
