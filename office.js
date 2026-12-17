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
    <linearGradient id="oWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2e6ea"/><stop offset="1" stop-color="#c9cfd5"/></linearGradient>
    <linearGradient id="oWallSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#8f99a4" stop-opacity=".45"/></linearGradient>
    <linearGradient id="oGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3a9b0"/><stop offset="1" stop-color="#858c94"/></linearGradient>
    <filter id="oGlowC" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="1.1"/></filter>
    <filter id="oNight" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".2 0 0 0 .02  0 .24 0 0 .03  0 0 .34 0 .07  0 0 0 1 0"/></filter>
    <filter id="oFlagGlow" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 1  0 0 0 0 .86  0 0 0 0 .55  0 0 0 .95 0" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="oInk" x="-30%" y="-20%" width="160%" height="140%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius=".55" result="d"/><feFlood flood-color="#16240a"/><feComposite in2="d" operator="in" result="o"/><feDropShadow in="o" dx="0" dy=".6" stdDeviation=".5" flood-color="#000" flood-opacity=".35" result="os"/><feMerge><feMergeNode in="os"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="oInkN" x="-30%" y="-20%" width="160%" height="140%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius=".55" result="d"/><feFlood flood-color="#0a1206"/><feComposite in2="d" operator="in" result="o"/><feMerge result="m"><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge><feColorMatrix in="m" type="matrix" values=".48 0 0 0 .01  0 .54 0 0 .02  0 0 .68 0 .06  0 0 0 1 0"/></filter>
    <radialGradient id="grFur" cx=".38" cy=".3" r=".78"><stop offset="0" stop-color="#b4df60"/><stop offset=".55" stop-color="#78ac36"/><stop offset="1" stop-color="#40701a"/></radialGradient>
    <radialGradient id="grHead" cx=".34" cy=".42" r=".75"><stop offset="0" stop-color="#c2e872"/><stop offset=".55" stop-color="#86ba42"/><stop offset="1" stop-color="#4b7b1d"/></radialGradient>
    <filter id="grXr" x="-60%" y="-40%" width="220%" height="180%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".1 .2 .03 0 .12  .2 .45 .07 0 .42  0 0 0 0 1  .5 .98 .19 0 -.5" result="x"/><feGaussianBlur in="x" stdDeviation=".9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="x"/></feMerge></filter>
    <filter id="grFried" x="-30%" y="-20%" width="160%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".32 .12 .02 0 .02  .1 .34 .02 0 .02  .06 .08 .2 0 .01  0 0 0 1 0"/></filter>
    <radialGradient id="grZapG"><stop offset="0" stop-color="#d8f6ff" stop-opacity=".95"/><stop offset=".35" stop-color="#5fd0ff" stop-opacity=".45"/><stop offset="1" stop-color="#2a7fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="grShoeG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset=".5" stop-color="#ff8a3d" stop-opacity=".22"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
    <filter id="oSpk" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="oNightS" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".45 0 0 0 .02  0 .48 0 0 .03  0 0 .58 0 .08  0 0 0 1 0"/></filter>
    <radialGradient id="oSpill"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset=".45" stop-color="#ffb347" stop-opacity=".25"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <radialGradient id="oSpillW"><stop offset="0" stop-color="#fff6e0" stop-opacity=".55"/><stop offset=".5" stop-color="#fff0d0" stop-opacity=".2"/><stop offset="1" stop-color="#fff0d0" stop-opacity="0"/></radialGradient>
    <radialGradient id="oNose"><stop offset="0" stop-color="#ff6a6a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff2e2e" stop-opacity=".45"/><stop offset="1" stop-color="#ff2e2e" stop-opacity="0"/></radialGradient>
    <linearGradient id="oSnowN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#384569"/><stop offset="1" stop-color="#314066"/></linearGradient>
    <linearGradient id="oClock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#ffd36b"/></linearGradient>
    <linearGradient id="oFlagShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#000" stop-opacity=".13"/><stop offset=".8" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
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

  /* «выключенный свет»: всё здание (.base) затемняется фильтром, а поверх него слой .night
     повторяет только то, что светится само — окна, часы, силуэты, вывеску, гирлянды, 2027 */
  add('<g class="base">');
  const night = [];

  /* ---------- окна ---------- */
  const f2 = v => (+v).toFixed(2);
  function pane(x,y,w,h,force){
    add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#oGlass)"/>`);
    let lit = rnd() < 0.72, flick = rnd() < 0.18;
    if (force){ lit = true; flick = false; }
    const litR = `<rect class="lit${flick?' flick':''}" style="animation-delay:${(-rnd()*9).toFixed(1)}s" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#oLit)" opacity="${lit?1:0}"/>`;
    add(litR); if (lit) night.push(litR);
    add(`<rect x="${x}" y="${y}" width="${Math.max(1,w*0.28)}" height="${h}" fill="#fff" opacity=".18"/>`);
  }

  /* окна верхних этажей. Как на фото: у каждой створки узкая фрамуга сверху и высокое стекло под ней.
     Свет случайный: ~70% горят; раз в 5 с одно окно гаснет или где-то загорается другое (runLights) */
  const CELLS = [];
  let digGlow = '';
  const FR = '#27303a';                 // тёмные рамы
  function cell(x, y, w, h, dig){
    const k = CELLS.length;
    CELLS.push({ k, x: x + w/2, y: y + h/2, dig });
    const geo = `x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}"`;
    add(`<rect ${geo} fill="url(#oGlass)"/>`);
    const c = `<rect class="lit cell c${k}" ${geo} fill="url(#oLit)"/>`;
    add(c); night.push(c);
    add(`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(Math.max(.7, w*.28))}" height="${f2(h)}" fill="#fff" opacity=".16"/>`);
    if (dig) digGlow += `<rect ${geo}/>`;
  }

  /* ---------- корпус ---------- */
  // надстройка на крыше, как на фото: светлый металл с вертикальными рёбрами и тёмной кромкой
  add(`<path d="M110 28 L111.5 17.5 L191 15.8 L192.5 28Z" fill="url(#oRoof)"/>`);
  { let ribs = ''; for (let x=114; x<190; x+=2.6) ribs += `M${f2(x)} ${f2(17.5 - (x-111.5)*0.0214)} V28 `; add(`<path d="${ribs}" stroke="#8d959d" stroke-width=".5" opacity=".7"/>`); }
  add(`<path d="M111.5 17.5 L191 15.8" stroke="#5d646b" stroke-width="1.1" stroke-linecap="round"/>`);
  add(`<rect x="22" y="28" width="258" height="136" fill="url(#oWall)"/>`);
  add(`<rect x="244" y="28" width="36" height="136" fill="url(#oWallSide)"/>`);
  add(`<rect x="21" y="26.5" width="260" height="2.2" fill="#5d646b"/>`);           // тёмный парапет по верху

  /* две ленты окон в оранжевой рамке (левая часть), как на фото: 5 групп по 5 мест (последняя — 3),
     между группами белые пилястры; внутри групп — окна и глухие тёмные / оранжевые вставки */
  const BX = 26, BW = 184, PIL = 2.4, NSL = 23;
  const SLOT = (BW - 5.6 - 4*PIL) / NSL;
  const slotX = i => BX + 2.8 + i*SLOT + Math.floor(i/5)*PIL;      // пилястры после 5, 10, 15, 20-го места
  // «202» по группам окон: «2» — 1-я группа, «0» — 3-я (тёмная вставка в её центре — середина нуля), «2» — 5-я;
  // 2-я и 4-я группы гаснут целиком и разделяют цифры. Строки: [фрамуги, стёкла] верхней и нижней ленты
  const ROWS = [
    ['#####.....##.##.....###', '...##.....#...#.......#'],
    ['#####.....#...#.....###', '##........##.##.....#..']
  ];
  function band(y, h, panels, lv){
    add(`<rect x="${BX}" y="${y}" width="${BW}" height="${h}" fill="#dde1e5"/>`);
    add(`<rect x="${BX}" y="${y}" width="${BW}" height="2.2" fill="url(#oOrange)"/><rect x="${BX}" y="${f2(y+h-2.2)}" width="${BW}" height="2.2" fill="#e8631a"/>`);
    add(`<rect x="${BX}" y="${y}" width="2.4" height="${h}" fill="url(#oOrange)"/><rect x="${f2(BX+BW-2.4)}" y="${y}" width="2.4" height="${h}" fill="url(#oOrange)"/>`);
    for (let g=1; g<=4; g++){
      const px = slotX(g*5) - PIL;
      add(`<rect x="${f2(px)}" y="${f2(y+1.2)}" width="${PIL}" height="${f2(h-2.4)}" fill="#f4f6f8"/><rect x="${f2(px+PIL-.5)}" y="${f2(y+1.2)}" width=".5" height="${f2(h-2.4)}" fill="#c3c9cf"/>`);
    }
    const wy = y + 2.6, wh = h - 5.2, fr = .55, tb = .6;
    const gh = wh - 2*fr - tb, th = gh*0.26, mh = gh - th;
    for (let i=0; i<NSL; i++){
      const x = slotX(i), pn = panels[i];
      if (pn){ add(`<rect x="${f2(x)}" y="${f2(wy)}" width="${f2(SLOT)}" height="${f2(wh)}" fill="${pn==='O'?'url(#oOrange)':'url(#oPanel)'}"/>`); continue; }
      add(`<rect x="${f2(x)}" y="${f2(wy)}" width="${f2(SLOT)}" height="${f2(wh)}" fill="${FR}"/>`);
      cell(x+fr, wy+fr, SLOT-2*fr, th, ROWS[lv][0][i] === '#');
      cell(x+fr, wy+fr+th+tb, SLOT-2*fr, mh, ROWS[lv][1][i] === '#');
    }
  }
  band(62, 21, {12:'D', 17:'O'}, 0);
  band(86, 22, {7:'D', 12:'O', 17:'D'}, 1);

  /* правая часть: по три окна на этаже, у каждого фрамуга во всю ширину и две створки под ней;
     оранжевая вставка вверху — между 1-м и 2-м окном, внизу — между 2-м и 3-м. Из них «7». */
  const R7 = [['###', '....##'], ['.#.', '.##...']];
  const WX = [219, 239.5, 260];
  function win(x, y, w, h, lv, wi){
    add(`<rect x="${f2(x-1.9)}" y="${f2(y-1.9)}" width="${f2(w+3.8)}" height="${f2(h+3.8)}" fill="#f7f9fb"/>`);
    add(`<rect x="${f2(x-1.9)}" y="${f2(y+h+1.2)}" width="${f2(w+3.8)}" height=".7" fill="#b9c0c7"/>`);
    add(`<rect x="${f2(x-1.2)}" y="${f2(y-1.2)}" width="${f2(w+2.4)}" height="${f2(h+2.4)}" fill="${FR}"/>`);
    const th = h*0.27, tb = .7, mh = h - th - tb, pw = (w - .8)/2;
    cell(x, y, w, th, R7[lv][0][wi] === '#');
    cell(x, y+th+tb, pw, mh, R7[lv][1][wi*2] === '#');
    cell(x+pw+.8, y+th+tb, pw, mh, R7[lv][1][wi*2+1] === '#');
  }
  [63.5, 88].forEach((y, lv) => {
    WX.forEach((x, wi) => win(x, y, 12, 16, lv, wi));
    const ox = WX[lv] + 13.2;
    add(`<rect x="${f2(ox)}" y="${f2(y-1.9)}" width="${f2(WX[lv+1] - 1.2 - ox)}" height="19.8" fill="url(#oOrange)"/>`);
  });

  /* ---------- снег на карнизах окон ---------- */
  function ledge(x0, x1, y){
    let d = `M${x0} ${y+0.9} Q${x0-0.7} ${y-0.7} ${x0+1.6} ${(y-1.2).toFixed(2)}`, x = x0 + 1.6;
    while (x < x1 - 4){
      const nx = Math.min(x1 - 1.6, x + 4 + rnd()*6), h = 0.5 + rnd()*1.1;
      d += ` Q${((x+nx)/2).toFixed(1)} ${(y-1.2-h).toFixed(2)} ${nx.toFixed(1)} ${(y-1.1-rnd()*0.3).toFixed(2)}`;
      x = nx;
    }
    d += ` Q${x1+0.7} ${y-0.7} ${x1} ${y+0.9}Z`;
    add(`<path d="${d}" fill="url(#oSnow)"/>`);
  }
  ledge(25, 211, 62.4); ledge(25, 211, 86.4);
  ledge(216.6, 253.6, 61.6); ledge(257.6, 274.4, 61.6);   // над окнами правой части (верх: окно+вставка+окно | окно)
  ledge(216.6, 233.4, 86.1); ledge(237.1, 274.4, 86.1);   // низ: окно | окно+вставка+окно

  css.push(`
  .office .cell.off0{opacity:0}
  .office .cell.off{animation:cellOff 1.4s ease-out forwards}
  @keyframes cellOff{0%{opacity:1}12%{opacity:.2}24%{opacity:.95}40%{opacity:.12}55%{opacity:.55}100%{opacity:0}}
  .office .cell.on{animation:cellOn 1s ease-out}
  @keyframes cellOn{0%{opacity:0}18%{opacity:.75}32%{opacity:.15}55%{opacity:1}70%{opacity:.55}100%{opacity:1}}`);

  /* ---------- первый этаж (серый на всю ширину) ---------- */
  add(`<rect x="22" y="110" width="258" height="54" fill="url(#oGround)"/>`);
  add(`<rect x="22" y="110" width="258" height="1.6" fill="#80878e"/>`);
  // большие ворота
  add(`<rect x="70" y="121" width="25" height="43" rx=".8" fill="url(#oGate)"/>`);
  for (let i=73;i<95;i+=3.2) add(`<rect x="${i}" y="121" width=".8" height="43" fill="#262a2f" opacity=".55"/>`);
  add(`<rect x="82.1" y="121" width=".8" height="43" fill="#1d2125"/>`);
  // дверь
  add(`<rect x="115" y="127" width="15" height="37" rx=".8" fill="#2b3036"/>`); pane(117,129,11,33,true);   // горит ровно, без мигания
  // витрины (тут вечеринка силуэтов)
  const shopPanes = [];
  [[143,25],[192,24]].forEach(([x,w])=>{ add(`<rect x="${x}" y="117" width="${w}" height="47" fill="#2b3036"/>`); const pw=(w-4.5)/2; pane(x+1.5,119,pw,45,true); pane(x+3+pw,119,pw,45,true); shopPanes.push([x+1.5,119,pw,45],[x+3+pw,119,pw,45]); });
  // правые окна-двери
  const rightPanes = [];
  [221,239,257].forEach(x=>{ add(`<rect x="${x}" y="117" width="15" height="47" fill="#2b3036"/>`); pane(x+1.5,119,12,45,true); rightPanes.push([x+1.5,119,12,45]); });
  // флаги над правыми дверями (как на фото, вдвое крупнее): Индия, Бразилия, Колумбия, Украина, Польша
  function flagArt(code, x, y, w, h){
    const r = (yy, hh, c) => `<rect x="${x}" y="${(y+yy).toFixed(2)}" width="${w}" height="${hh.toFixed(2)}" fill="${c}"/>`;
    const v = (xx, ww, c) => `<rect x="${(x+xx).toFixed(2)}" y="${y}" width="${ww.toFixed(2)}" height="${h}" fill="${c}"/>`;
    const cx = x + w/2, cy = y + h/2;
    switch (code){
      case 'in': return r(0,h/3,'#ff9933') + r(h/3,h/3,'#ffffff') + r(2*h/3,h/3,'#138808') + `<circle cx="${cx}" cy="${cy}" r="1.25" fill="none" stroke="#000080" stroke-width=".35"/><circle cx="${cx}" cy="${cy}" r=".35" fill="#000080"/>`;
      case 'br': return r(0,h,'#009b3a') + `<path d="M${x+1.35} ${cy} L${cx} ${y+1.1} L${x+w-1.35} ${cy} L${cx} ${y+h-1.1}Z" fill="#fedf00"/><circle cx="${cx}" cy="${cy}" r="2.55" fill="#002776"/><path d="M${cx-2.5} ${cy-0.45} Q${cx+0.3} ${cy-0.95} ${cx+2.35} ${cy+0.95}" stroke="#fff" stroke-width=".5" fill="none"/>` + [[-1.3,.8],[-.5,1.5],[.4,.9],[1,1.6],[-.2,.35],[.9,-1.3]].map(([a,b]) => `<circle cx="${cx+a}" cy="${cy+b}" r=".14" fill="#fff"/>`).join('');
      case 'co': return r(0,h/2,'#fcd116') + r(h/2,h/4,'#003893') + r(3*h/4,h/4,'#ce1126');
      case 'ua': return r(0,h/2,'#0057b7') + r(h/2,h/2,'#ffd700');
      case 'pl': return r(0,h/2,'#ffffff') + r(h/2,h/2,'#dc143c');
    }
  }
  // флаги стоят с промежутками; ткань идёт плавной волной (полосы со сдвигом фазы), древко слегка покачивается
  const FW = 16.8, FH = 11.2, NF = 8, FSW = FW/NF;   // флаги крупнее и нажимаются (index.html меняет музыку)
  let fdefs = '', FLAGS = '';
  for (let k=0;k<NF;k++) fdefs += `<clipPath id="fsc${k}"><rect x="${(k*FSW-0.05).toFixed(2)}" y="-6" width="${(FSW+0.1).toFixed(2)}" height="${FH+12}"/></clipPath>`;
  ['in','br','co','ua','pl'].forEach((code, i) => {
    const x = 165 + i*22.5, tx = x + 2.6, ty = 100.6;
    fdefs += `<g id="fa${i}">${flagArt(code, 0, 0, FW, FH)}<rect width="${FW}" height="${FH}" fill="url(#oFlagShade)"/><rect width="${FW}" height="${FH}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".25"/></g>`;
    let st = '';
    for (let k=0;k<NF;k++){
      const a = (0.1 + 1.1*k/(NF-1)).toFixed(2), ph = -1.35*(1-k/NF) - i*0.3;   // фаза волны в долях периода
      st += `<g class="fw" style="--a:${a};--ph:${ph.toFixed(3)}"><use href="#fa${i}" clip-path="url(#fsc${k})"/><rect class="fsh" style="--ph:${(ph-0.25).toFixed(3)}" x="${(k*FSW).toFixed(2)}" width="${FSW.toFixed(2)}" height="${FH}" fill="#000" opacity="0"/></g>`;
    }
    FLAGS += `<g class="flagbtn" data-flag="${code}" role="button" style="--fi:${i}"><rect x="${x-2.5}" y="${ty-6}" width="22.5" height="${116.6-ty+7}" fill="#000" fill-opacity="0"/><g class="fbob">`;
    FLAGS += `<rect class="fring" x="${tx-1.2}" y="${ty-1.4}" width="${FW+2.6}" height="${FH+3}" rx="2.2" fill="none" stroke="#ffe08a" stroke-width=".7"/>`;
    FLAGS += `<line x1="${x}" y1="116.6" x2="${tx}" y2="${ty}" stroke="#eef1f4" stroke-width="1.1" stroke-linecap="round"/>`;
    FLAGS += `<g transform="translate(${tx} ${ty+0.2})"><g class="fsway">${st}</g></g>`;
    FLAGS += `<circle cx="${tx}" cy="${ty-0.5}" r=".95" fill="#f6c94c"/>`;
    FLAGS += `<g class="fnote" transform="translate(${tx+FW/2} ${ty-4.5})"><path d="M-1.6 2.6 a1.3 1 0 1 1 0 .1 M-.4 2.7 V-2.4 l3 -1 V1.6 a1.3 1 0 1 1 -.1 -.1" fill="#ffe08a" stroke="#ffe08a" stroke-width=".55" stroke-linejoin="round"/></g>`;
    FLAGS += `</g></g>`;
  });
  FLAGS += `<defs>${fdefs}</defs>`;   // рисуются позже — поверх гирлянды
  css.push(`
  /* без нажатия флаги неподвижны: та же волна стоит на паузе с мягкими складками (--m — сила ветра).
     У включённого волна запускается с той же фазы, и ветер плавно набирает силу, у выключенного — стихает */
  @property --m{syntax:'<number>';inherits:true;initial-value:1}
  .office .flagbtn{--fd:1.2s;--m:.45;transition:--m .9s ease-out}
  .office .flagbtn.on{--m:1.7}
  .office .fw{animation:fwave var(--fd) ease-in-out infinite paused;animation-delay:calc(var(--ph) * var(--fd))}
  .office .fsh{animation:fshadeF var(--fd) ease-in-out infinite paused;animation-delay:calc(var(--ph) * var(--fd))}
  .office .fsway{animation:fswayF 2.6s ease-in-out -.57s infinite paused}
  .office .flagbtn.on .fw,.office .flagbtn.on .fsh,.office .flagbtn.on .fsway{animation-play-state:running}
  @keyframes fshadeF{0%,100%{opacity:0}50%{opacity:calc(var(--m) * .18)}}
  @keyframes fswayF{0%,100%{transform:rotate(calc(var(--m) * -1.8deg)) scaleX(1)}22%{transform:rotate(calc(var(--m) * .3deg)) scaleX(calc(1 - var(--m) * .03))}50%{transform:rotate(calc(var(--m) * 2.35deg)) scaleX(1)}76%{transform:rotate(calc(var(--m) * .3deg)) scaleX(calc(1 - var(--m) * .02))}}
  /* флаги-кнопки: включённый вдвое крупнее, с золотой рамкой и нотой; ночью он светится */
  .office .flagbtn{cursor:pointer;-webkit-tap-highlight-color:transparent}
  .office .fbob{transform-box:fill-box;transform-origin:50% 100%;transform:var(--fs,none);transition:transform .6s cubic-bezier(.3,1.3,.5,1)}
  .office .flagbtn.on{--fs:scale(1.5)}
  .office .flagbtn.on.tap .fbob{animation:none}
  body.dark .office .flagbtn .fbob{filter:url(#oNightS)}
  body.dark .office .flagbtn.on .fbob{filter:url(#oFlagGlow)}
  .office .fring{opacity:0;transform-box:fill-box;transform-origin:center}
  .office .flagbtn:hover .fring{animation:none;opacity:.8}
  .office .flagbtn.on .fring{animation:none;opacity:.9;stroke-width:.9}
  .office .fnote{opacity:0;transition:opacity .3s}
  .office .flagbtn.on .fnote{opacity:1}
  .office .flagbtn.on .fnote path{animation:fnote 1s ease-in-out infinite alternate}
  @keyframes fnote{from{transform:translateY(0) rotate(-8deg)}to{transform:translateY(-1.6px) rotate(8deg)}}
  .office .flagbtn.tap .fbob{animation:ftap .5s cubic-bezier(.3,1.6,.5,1)}
  @keyframes ftap{0%{transform:none}30%{transform:scale(.9,.84)}65%{transform:translateY(-1px) scale(1.25)}100%{transform:var(--fs,none)}}`);

  /* ---------- сцена-отсылка к «Один дома»: силуэты за большими окнами первого этажа ----------
     • картонный баскетболист с рукой на поясе ездит на игрушечном поезде вдоль окон
     • манекен на подставке вращается вокруг своей оси
     • двое сидят за столом, от их рук верёвки тянутся к соседнему окну, где их «оживляет» невысокий мальчик */
  const SIL = '#2a1709';
  const SA = `fill="${SIL}" stroke="${SIL}" stroke-width=".35" stroke-linejoin="round"`;
  const clipRects = [...shopPanes, ...rightPanes].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('');
  add(`<clipPath id="cpParty">${clipRects}</clipPath>`);
  const PER = 1.8;
  const SPL = `calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" dur="${PER}s" repeatCount="indefinite"`;
  const rotA = (a0,a1,cx,cy) => `<animateTransform attributeName="transform" type="rotate" values="${a0} ${cx} ${cy};${a1} ${cx} ${cy};${a0} ${cx} ${cy}" ${SPL}/>`;
  const rotP = ([px,py],[cx,cy],deg) => { const r = deg*Math.PI/180, dx = px-cx, dy = py-cy; return [cx + dx*Math.cos(r) - dy*Math.sin(r), cy + dx*Math.sin(r) + dy*Math.cos(r)]; };
  const toW = ([px,py], X, s, m) => [X + m*s*px, 164 + s*py];
  const an = (attr, a, b) => `<animate attributeName="${attr}" values="${f2(a)};${f2(b)};${f2(a)}" ${SPL}/>`;

  // манекен: вид спереди + профиль; их сжатие и разворот дают иллюзию вращения на 360°
  const MAN_FRONT = `
    <circle cx="0" cy="-31.6" r="2.35"/>
    <path d="M-2.4 -31.4 Q-2.8 -34.4 0 -34.5 Q2.8 -34.4 2.5 -31.4 Q1.8 -33 0 -33.1 Q-1.8 -33 -2.4 -31.4Z"/>
    <circle cx="2.7" cy="-33.6" r="1.25"/>
    <path d="M-.75 -29.6 L.75 -29.6 L.85 -28.2 L-.85 -28.2Z"/>
    <path d="M-4.2 -28.3 Q0 -29.1 4.2 -28.3 Q5 -27.7 4.6 -26.1 L3.5 -22.7 Q3.1 -20.8 3.5 -19.2 L7.3 -9.6 L-7.3 -9.6 L-3.5 -19.2 Q-3.1 -20.8 -3.5 -22.7 L-4.6 -26.1 Q-5 -27.7 -4.2 -28.3Z"/>
    <path d="M-2.9 -9.8 L-2.5 -1.7 L-1.1 -1.7 L-.8 -9.8Z M2.9 -9.8 L2.5 -1.7 L1.1 -1.7 L.8 -9.8Z"/>
    <path d="M-2.7 -1.9 L-.9 -1.9 L-.8 0 L-3.1 0Z M2.7 -1.9 L.9 -1.9 L.8 0 L3.1 0Z"/>
    <path d="M-4.3 -27.7 Q-6.9 -25.1 -7.1 -22.6 L-3.5 -20.5 L-3.7 -21.9 L-5.9 -23.2 Q-5.5 -25.3 -3.8 -26.7Z"/>
    <path d="M4.3 -27.7 Q6.1 -24 6.5 -20 Q6.7 -18 6.3 -16.4 L5.2 -16.4 Q5.2 -18.4 5 -20 Q4.6 -23.4 3.6 -26.5Z"/>`;
  const MAN_SIDE = `
    <circle cx="0" cy="-31.6" r="2.35"/>
    <path d="M2.1 -32.2 L3.1 -31.1 L2.1 -30.7Z"/>
    <path d="M-2.4 -31 Q-2.8 -34.4 .2 -34.4 Q2.4 -34.2 2.3 -32.6 Q.8 -33.1 -.6 -32.6 Q-1.6 -32 -2.4 -31Z"/>
    <circle cx="-2.6" cy="-32.8" r="1.35"/>
    <path d="M-.8 -29.6 L.6 -29.6 L.7 -28.2 L-.9 -28.2Z"/>
    <path d="M-1.7 -28.5 Q.6 -29 1.6 -28 Q3.3 -26.4 2.7 -24.6 Q1.9 -23.4 1.7 -22 Q1.5 -20.6 1.9 -19.6 L4.2 -9.6 L-4 -9.6 L-2.1 -19.6 Q-2.3 -22 -2.1 -24 Q-2.5 -27 -1.7 -28.5Z"/>
    <path d="M-1.5 -9.8 L-1.3 -1.7 L.7 -1.7 L.9 -9.8Z"/>
    <path d="M-1.5 -1.9 L1.9 -1.9 Q2.7 -1 2.5 0 L-1.5 0Z"/>
    <path d="M-.7 -27.6 Q.7 -24 .9 -20 Q1 -18.4 .7 -17.2 L-.3 -17.2 Q-.2 -18.6 -.3 -20 Q-.6 -24 -1.5 -27Z"/>`;
  const MAN = `<g transform="translate(150 164) scale(1.05)" ${SA}>
    <ellipse cx="0" cy="-1.4" rx="6.4" ry="1.5"/><rect x="-6.4" y="-1.4" width="12.8" height="1.4"/>
    <g transform="translate(0 -2.8)">
      <g>${MAN_FRONT}<animateTransform attributeName="transform" type="scale" values="1 1;0 1;-1 1;0 1;1 1" keyTimes="0;.25;.5;.75;1" calcMode="spline" keySplines=".4 0 1 1;0 0 .6 1;.4 0 1 1;0 0 .6 1" dur="5s" repeatCount="indefinite"/></g>
      <g>${MAN_SIDE}<animateTransform attributeName="transform" type="scale" values="0 1;1 1;0 1;-1 1;0 1" keyTimes="0;.25;.5;.75;1" calcMode="spline" keySplines="0 0 .6 1;.4 0 1 1;0 0 .6 1;.4 0 1 1" dur="5s" repeatCount="indefinite"/></g>
    </g>
  </g>`;

  // картонный баскетболист: рука на поясе, во второй — мяч; стоит на платформе игрушечного поезда
  const BALLER = `
    <circle cx="0" cy="-35.2" r="2.7"/>
    <path d="M-.9 -32.8 L.9 -32.8 L1.1 -31 L-1.1 -31Z"/>
    <path d="M-5.6 -31.2 Q-2.5 -32 0 -31.6 Q2.5 -32 5.6 -31.2 Q6.6 -30.6 6.2 -28.6 L4.9 -24.5 Q4.6 -21.5 5 -19.4 L-5 -19.4 Q-4.6 -21.5 -4.9 -24.5 L-6.2 -28.6 Q-6.6 -30.6 -5.6 -31.2Z"/>
    <path d="M-5.3 -19.8 L5.3 -19.8 L6.2 -11.6 L1 -11.2 L0 -13.6 L-1 -11.2 L-6.2 -11.6Z"/>
    <path d="M-4.6 -11.6 Q-4.4 -6 -3.9 -1.6 L-1.7 -1.6 Q-1.4 -6 -1.1 -11.4Z"/>
    <path d="M4.6 -11.6 Q4.4 -6 3.9 -1.6 L1.7 -1.6 Q1.4 -6 1.1 -11.4Z"/>
    <path d="M-4.4 -2 L-1.4 -2 Q-.9 -.8 -1 0 L-5.4 0 Q-5.4 -1.2 -4.4 -2Z"/>
    <path d="M4.4 -2 L1.4 -2 Q.9 -.8 1 0 L5.4 0 Q5.4 -1.2 4.4 -2Z"/>
    <path d="M-5.8 -30.4 Q-8.4 -28 -9.4 -24.6 Q-9.6 -23.4 -8.4 -22.6 L-5 -20.4 L-4.6 -21.8 L-7.4 -23.8 Q-7 -26.6 -5 -28.4Z"/>
    <path d="M5.8 -30.4 Q7.6 -26 7.6 -22 Q7.8 -18.6 7.6 -16.6 L6.2 -16.6 Q6 -19 5.8 -22 Q5.4 -25.6 4.6 -28.2Z"/>
    <circle cx="8.4" cy="-14.6" r="2.7"/>
    <rect x="-8.5" y="0" width="17" height="3" rx=".6"/>
    <rect x="-9.2" y="-.7" width="18.4" height=".9"/>
    <circle cx="-5.5" cy="3.8" r="1.4"/><circle cx="0" cy="3.8" r="1.4"/><circle cx="5.5" cy="3.8" r="1.4"/>`;
  // поезд медленно ездит по кругу в глубине витрин: спереди фигура смотрит на зрителя, на поворотах
  // видна ребром, сзади — обратной стороной, меньше и за спинами сидящих (две копии меняются, когда он ребром)
  const LOOP = 16, NSMP = 36, tv = [], sv = [];
  for (let j=0;j<=NSMP;j++){
    const th = 2*Math.PI*j/NSMP, ds = 0.9 + 0.1*Math.sin(th);
    tv.push(`${f2(195 - 34*Math.cos(th))} ${f2(158.6 + 1.6*Math.sin(th))}`);
    sv.push(`${f2(Math.sin(th)*ds)} ${f2(ds)}`);
  }
  const loopG = `<g><animateTransform attributeName="transform" type="translate" values="${tv.join(';')}" dur="${LOOP}s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" type="scale" values="${sv.join(';')}" dur="${LOOP}s" repeatCount="indefinite"/>${BALLER}</g></g>`;
  const seen = v => `<animate attributeName="opacity" values="${v}" keyTimes="0;.5" calcMode="discrete" dur="${LOOP}s" repeatCount="indefinite"/>`;
  const TRAIN_BACK = `<g opacity="0">${seen('0;1')}<g ${SA} opacity=".82">${loopG}</g></g>`;
  const TRAIN_FRONT = `<g>${seen('1;0')}<g ${SA}>${loopG}</g></g>`;

  // двое за столом (вид сбоку); руки поднимаются, когда мальчик тянет верёвки
  function seated(X, m, woman, inv){
    const s = 1.05, S0 = [-0.2,-22.6], H = [5.2,-23.2], A1 = -45;
    const hair = woman
      ? `<path d="M-2.5 -25.6 Q-3.3 -29.9 .2 -29.7 Q2.9 -29.6 2.9 -27.4 Q1.6 -28.3 .2 -28.2 Q-1.2 -27.9 -1.5 -25.3 Q-1.6 -23.5 -2.7 -23.3 Q-3.1 -24.4 -2.5 -25.6Z"/><circle cx="-2.9" cy="-28.6" r="1.25"/>`
      : `<path d="M-2.4 -27.4 Q-2.5 -29.7 .2 -29.5 Q2.5 -29.5 2.9 -27.6 Q1.6 -28.5 .4 -28.3 Q-1.2 -28.1 -1.6 -26.2Z"/>`;
    const body = `
      <path d="M-5 -26.5 L-3.9 -26.5 L-3.6 -12.6 L3.4 -12.6 L3.4 -11.4 L2.9 -11.4 L2.9 0 L2 0 L2 -11.4 L-3.5 -11.4 L-3.5 0 L-4.4 0 L-4.5 -12Z"/>
      <path d="M-3 -12.8 Q-3.6 -17 -2.6 -22.4 Q-2 -24 0 -24 Q1.6 -24 2 -22.6 Q2.6 -19 2 -15.6 Q1.8 -13.6 2.4 -12.8Z"/>
      <path d="M-2.6 -14.4 L5.4 -14.4 Q6.4 -14.2 6.4 -13 L6.6 -1.8 L8.6 -1.4 Q9 -.6 8.6 0 L5 0 L5 -11.8 L-2.6 -11.8Z"/>
      <path d="M-.8 -24.4 L.9 -24.4 L.9 -23.4 L-.8 -23.4Z"/>
      <circle cx=".2" cy="-26.6" r="2.6"/><path d="M2.6 -27.2 L3.6 -26.2 L2.6 -25.8Z"/>${hair}`;
    const arm = `<g><path d="M-1.2 -23.2 Q1.2 -21.2 2.6 -19.4 Q3.6 -18.8 4.4 -20 L5.6 -22.4 L4.6 -22.9 L3.4 -20.9 Q2.9 -20.3 2.4 -20.8 Q.8 -22.6 -.2 -24Z"/><circle cx="5.2" cy="-23" r=".95"/>${inv ? rotA(A1,0,S0[0],S0[1]) : rotA(0,A1,S0[0],S0[1])}</g>`;
    return { svg:`<g transform="translate(${X} 164) scale(${m*s} ${s})" ${SA}>${body}${arm}</g>`, hr: toW(H,X,s,m), hp: toW(rotP(H,S0,A1),X,s,m), inv };
  }
  // руки сидящих поднимаются по очереди — в такт рукам мальчика
  const pA = seated(195, 1, false, false), pB = seated(213.4, -1, true, true);
  const TABLE = `<g ${SA}>
    <rect x="199" y="146.2" width="10.4" height="1.3" rx=".4"/><rect x="203.6" y="147.4" width="1.2" height="15.6"/><rect x="201.2" y="162.8" width="6" height="1.2"/>
    <path d="M201.6 146.2 L201.6 142.8 L202.1 141.6 L202.1 140.6 L202.7 140.6 L202.7 141.6 L203.2 142.8 L203.2 146.2Z"/>
    <path d="M206.4 143.4 L208 143.4 L207.6 146.2 L206.8 146.2Z"/></g>`;

  // мальчик-кукловод в крайнем правом окне: стоит на ящике лицом к зрителю и, как звонарь,
  // по очереди тянет вниз две верёвки над головой — у сидящих за столом от этого поднимаются руки
  const XB = 264.5, YB = 160, sb = 1.05;
  const ARM_UP = [[-2.4,-15.6],[-2.75,-19],[-2.85,-22.5]], ARM_DN = [[-2.4,-15.6],[-5.6,-16.6],[-3.8,-19.5]];
  const mir = pts => pts.map(([x,y]) => [-x,y]);
  const armD = pts => 'M' + pts.map(p => p.map(f2).join(' ')).join(' L');
  const boyArm = (a, b) =>
    `<path d="${armD(a)}" fill="none" stroke="${SIL}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" values="${armD(a)};${armD(b)};${armD(a)}" ${SPL}/></path>` +
    `<circle cx="${f2(a[2][0])}" cy="${f2(a[2][1])}" r=".95">${an('cx',a[2][0],b[2][0])}${an('cy',a[2][1],b[2][1])}</circle>`;
  const BOY = `<g ${SA}>
    <rect x="${XB-5.6}" y="${YB}" width="11.2" height="4" rx=".4"/>
    <g transform="translate(${XB} ${YB}) scale(${sb})">
      <path d="M-2.3 -9.6 L-2.5 -1.5 L-.6 -1.5 L-.3 -7 L.3 -7 L.6 -1.5 L2.5 -1.5 L2.3 -9.6Z"/>
      <path d="M-3 -1.7 L-.5 -1.7 L-.5 0 L-3.3 0Z M.5 -1.7 L3 -1.7 L3.3 0 L.5 0Z"/>
      <path d="M-2.8 -16.2 Q0 -16.9 2.8 -16.2 Q3.2 -12.8 2.7 -9.2 L-2.7 -9.2 Q-3.2 -12.8 -2.8 -16.2Z"/>
      <path d="M-.7 -17.6 L.7 -17.6 L.7 -16.4 L-.7 -16.4Z"/>
      <circle cx="0" cy="-19.6" r="2.5"/><circle cx="-2.5" cy="-19.4" r=".6"/><circle cx="2.5" cy="-19.4" r=".6"/>
      <path d="M-2.65 -20.1 Q-2.9 -23 0 -22.75 Q2.9 -23 2.65 -20.1 Q1.9 -21.3 0 -21.2 Q-1.9 -21.3 -2.65 -20.1Z"/>
      <path d="M.3 -22.6 Q1.3 -24.1 2.3 -23.7 Q1.3 -23.5 1 -22.5Z"/>
      ${boyArm(ARM_UP, ARM_DN)}${boyArm(mir(ARM_DN), mir(ARM_UP))}
    </g></g>`;
  const toB = ([px,py]) => [XB + sb*px, YB + sb*py];
  const bL = [toB(ARM_UP[2]), toB(ARM_DN[2])];              // левая (на экране) рука: вверху → внизу
  const bR = [toB(mir(ARM_DN)[2]), toB(mir(ARM_UP)[2])];    // правая — в противофазе

  // верёвки: рука сидящего → блок под потолком → по потолку → блок над мальчиком → его рука
  const RC = 'stroke="#1c1006" stroke-width=".55" fill="none"';
  let ropes = '';
  [[pA, bL, 120.6], [pB, bR, 122.4]].forEach(([p, bh, yr]) => {
    const px = p.hr[0], h0 = p.inv ? p.hp : p.hr, h1 = p.inv ? p.hr : p.hp, bx = (bh[0][0] + bh[1][0]) / 2;
    ropes += `<line x1="${f2(h0[0])}" y1="${f2(h0[1])}" x2="${f2(px)}" y2="${yr}" ${RC}>${an('x1',h0[0],h1[0])}${an('y1',h0[1],h1[1])}</line>`;
    ropes += `<line x1="${f2(px)}" y1="${yr}" x2="${f2(bx)}" y2="${yr}" ${RC}/>`;
    ropes += `<line x1="${f2(bx)}" y1="${yr}" x2="${f2(bh[0][0])}" y2="${f2(bh[0][1])}" ${RC}>${an('x2',bh[0][0],bh[1][0])}${an('y2',bh[0][1],bh[1][1])}</line>`;
    ropes += `<circle cx="${f2(px)}" cy="${yr}" r=".9" fill="${SIL}"/><circle cx="${f2(bx)}" cy="${yr}" r=".9" fill="${SIL}"/>`;
  });

  // силуэт ёлки в окне между сидящими и мальчиком: три яруса, горшок и звезда на макушке
  const starPts = (cx, cy, R, r) => Array.from({length:10}, (_,i) => { const a = -Math.PI/2 + i*Math.PI/5, d = i%2 ? r : R; return `${f2(cx + d*Math.cos(a))} ${f2(cy + d*Math.sin(a))}`; }).join(' L');
  const TREE = `<g ${SA}>
    <path d="M246.5 133.2 L250 140.4 L248.4 140 L251.2 147.2 L249.4 146.8 L252.2 154.6 L247.7 154.6 L247.7 158.6 L245.3 158.6 L245.3 154.6 L240.8 154.6 L243.6 146.8 L241.8 147.2 L244.6 140 L243 140.4Z"/>
    <path d="M243.3 158.4 L249.7 158.4 L249 164 L244 164Z"/>
    <path d="M${starPts(246.5, 131.4, 2, .85)}Z"/></g>`;

  const PARTY = `<g class="party" clip-path="url(#cpParty)" opacity=".92">
    ${TRAIN_BACK}
    ${MAN}
    ${TREE}
    ${pA.svg}${pB.svg}${TABLE}
    ${BOY}
    ${ropes}
    <rect x="140" y="163.3" width="132" height=".7" fill="${SIL}"/>
    ${TRAIN_FRONT}
  </g>`;
  add(PARTY); night.push(PARTY);

  /* ---------- дымоход с паром (левая сторона) — рисуется позже, после подарков ---------- */
  const CX = 53, CTOP = 5;   // центр и верх трубы — сюда падают подарки

  /* ---------- снег на крыше ---------- */
  // толстые «шапки» снега с неровным верхом
  add(`<path d="M106.5 20.5 Q105.2 14.6 110.8 13.6 C122 12.6 134 13.6 146 12.9 C158 12.3 170 13.5 181 12.8 C188 12.5 193 13.2 195.2 14.2 Q198.2 16 196.4 20.5Z" fill="url(#oSnow)"/>`);
  add(`<path d="M15.2 29.8 Q14.2 23.2 21.5 22.2 C33 20.4 44 22 55 20.2 C66 18.8 76 21.2 88 20.3 C100 19.4 108 21 118 20.9 C140 20.6 160 21.4 184 20.6 C200 20 212 21.8 226 20.4 C240 19 252 21.3 266 20.5 C274 20.1 281 21 284.6 22.8 Q288.6 25.4 286.6 29.8 Q286 31.6 283 31.6 L18.6 31.6 Q15.6 31.6 15.2 29.8Z" fill="url(#oSnow)"/>`);
  add(`<path d="M17 30.6 Q150 32.6 285 30.6" stroke="#b8cde0" stroke-width=".9" fill="none" opacity=".7"/>`);
  for (let x=26; x<278; x+=7+rnd()*12){ const h = 3+rnd()*6; add(`<rect x="${x.toFixed(1)}" y="28" width="3.4" height="${h.toFixed(1)}" rx="1.7" fill="#ffffff"/>`); }

  /* вывеска (по центру), под ней GROUP как в логотипе */
  const bx = 22, bw = 258, sw = 150, sh = sw*70/480, sx = bx + (bw-sw)/2;
  const SIGN = `<image href="sign.png" x="${sx}" y="30" width="${sw}" height="${sh.toFixed(1)}"/>`;
  const GROUPT = `<text x="${sx+sw-3}" y="60.3" text-anchor="end" font-family="Montserrat, Arial, sans-serif" font-weight="500" font-size="8.6" letter-spacing=".9" fill="#6d6e70">GROUP</text>`;
  add(SIGN + GROUPT);
  // ночью: «smartwork» светится (серое «work» становится светлым, вокруг букв — свечение), а GROUP остаётся тёмным
  night.push(`<filter id="oSignGlow" x="-10%" y="-40%" width="120%" height="180%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="b1"/><feComponentTransfer in="b1" result="b1s"><feFuncA type="linear" slope=".42"/></feComponentTransfer>
      <feGaussianBlur in="SourceGraphic" stdDeviation=".5" result="b2"/><feComponentTransfer in="b2" result="b2s"><feFuncA type="linear" slope=".35"/></feComponentTransfer>
      <feMerge><feMergeNode in="b1s"/><feMergeNode in="b2s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <g class="signlit" filter="url(#oSignGlow)">${SIGN.replace('sign.png', 'sign_night.png')}</g>`);   // ночная вывеска: «work» чисто белое
  night.push(`<g filter="url(#oSignGlow)"><text class="grpLit" x="${sx+sw-3}" y="60.3" text-anchor="end" font-family="Montserrat, Arial, sans-serif" font-weight="500" font-size="8.6" letter-spacing=".9" fill="#fff6e2">${[...'GROUP'].map((c,i)=>`<tspan class="gl${i}">${c}</tspan>`).join('')}</text></g><g class="grpSpark"></g>`);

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
        const b = `<g class="bulb b${k%3}"><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="4.2" fill="${c}" opacity=".35"/><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="1.9" fill="${c}"/></g>`;
        add(b); night.push(b);
        k++;
      }
    }
  }
  garland(33, 24, 278, 32, 3);
  garland(111.5, 24, 278, 25, 2.5);

  /* ---------- венок на воротах ---------- */
  add(`<circle cx="82.5" cy="136" r="7" fill="none" stroke="#1f7a3a" stroke-width="4"/><circle cx="82.5" cy="136" r="7" fill="none" stroke="#3aa35d" stroke-width="1.5" stroke-dasharray="2 3"/>`);
  add(`<circle cx="78.5" cy="131" r="1.2" fill="#ff7a1a"/><circle cx="87.5" cy="134" r="1.2" fill="#ff7a1a"/><circle cx="80.5" cy="142" r="1.2" fill="#ff7a1a"/>`);
  add(`<path fill-rule="evenodd" d="M82.5 143 l-4 -3 v6z M80.5 143 L79.4 141.6 V144.4Z M82.5 143 l4 -3 v6z M84.5 143 L85.6 141.6 V144.4Z" fill="#ff7a1a"/><circle cx="82.5" cy="143" r="1.6" fill="#e05a00"/>`);

  /* ---------- сугроб перед зданием ---------- */
  const DRIFT = 'M0 166 C30 158 60 162 90 165 C130 169 160 159 200 162 C240 165 270 158 300 163 L300 180 L0 180Z';
  add(`<path d="${DRIFT}" fill="url(#oSnow)"/>`);
  // ночью сугроб перерисовывается поверх горящих витрин (тем же «ночным» цветом)
  night.push(`<clipPath id="cpDriftN"><rect x="112" y="150" width="159" height="40"/></clipPath><path d="${DRIFT}" fill="url(#oSnowN)" clip-path="url(#cpDriftN)"/>`);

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
    const open = `<g transform="translate(${cx} ${by}) scale(${s})"><g class="sway" style="animation-delay:${(-cx/40).toFixed(1)}s">`;
    const lights = `<path class="tstar" d="M0 -51 l2 4.2 4.6 .5 -3.4 3.1 1 4.5 -4.2 -2.3 -4.2 2.3 1 -4.5 -3.4 -3.1 4.6 -.5z" fill="#f6c94c"/>
      ${[[-4,-30],[5,-27],[-8,-17],[3,-15],[10,-13],[-13,-7],[-2,-8],[12,-6],[0,-36]].map(([x,y],i)=>`<g class="bulb b${i%3}"><circle cx="${x}" cy="${y}" r="2.6" fill="${cols[i%cols.length]}" opacity=".35"/><circle cx="${x}" cy="${y}" r="1.3" fill="${cols[i%cols.length]}"/></g>`).join('')}`;
    add(`${open}
      <rect x="-2" y="-6" width="4" height="7" fill="#6b4226"/>
      <path d="M0 -44 L13 -24 L7 -24 L17 -10 L9 -10 L20 -4 L-20 -4 L-9 -10 L-17 -10 L-7 -24 L-13 -24Z" fill="url(#oTree)"/>
      <path d="M0 -44 L-13 -24 L-7 -24 L-17 -10 L-9 -10 L-20 -4 L0 -4Z" fill="#000" opacity=".12"/>
      ${lights}
    </g></g>`);
    night.push(`${open}${lights}</g></g>`);
  }
  tree(12, 168, 1); tree(289, 168, 1.05);

  /* ---------- светящиеся цифры 2027 с гирляндами ---------- */
  // [x начала глифа, цифра, левый и правый край «чернил»] — замерено по Montserrat 700 26px
  const DIGS = [[116.8,'2',115.8,131.8],[133.2,'0',133.2,150.2],[151.7,'2',150.7,166.7],[168,'7',168,184]];
  const Y27 = `<g class="y2027" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="26">${DIGS.map(([x, ch], i) =>
    `<g class="dg dg${i}"><g class="gw"><text class="glow" x="${x}" y="12" fill="#ffb347" filter="url(#oGlow)">${ch}</text></g><text class="gd" x="${x}" y="12" fill="url(#oGold)" stroke="#fff3c4" stroke-width=".5">${ch}</text></g>`).join('')}</g>`;
  add(Y27); night.push(Y27);
  function lightString(pts, y0, sag, n){
    const [x0,x1] = pts; const mid = (x0+x1)/2;
    add(`<path d="M${x0} ${y0} Q${(x0+mid)/2} ${y0+sag*2} ${mid} ${y0} Q${(mid+x1)/2} ${y0+sag*2} ${x1} ${y0}" fill="none" stroke="#1d3a26" stroke-width=".8"/>`);
    for (let i=0;i<n;i++){
      const t = (i+0.5)/n, half = t<0.5 ? t*2 : (t-0.5)*2, gx = x0 + (x1-x0)*t, gy = y0 + 2*(1-half)*half*sag*2 + 1.4, c = cols[(i+ (y0>0?2:0))%cols.length];
      const b = `<g class="bulb b${i%3}"><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="3" fill="${c}" opacity=".4"/><circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="1.3" fill="${c}"/></g>`;
      add(b); night.push(b);
    }
  }
  lightString([124,178], -7, 2.6, 12);
  lightString([126,176], 13.5, 1.6, 10);
  [[118,-12,1],[186,-14,.8],[151,-20,.55]].forEach(([x,y,k],i)=>{ const sp = `<path class="spark" style="animation-delay:${(-i*0.45).toFixed(2)}s" transform="translate(${x} ${y}) scale(${k})" d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2Z" fill="#fff3c4"/>`; add(sp); night.push(sp); });

  /* ---------- падающая звезда ---------- */
  const SHOOT = `<g class="shoot"><path d="M0 0 L26 -9" stroke="#ffe08a" stroke-width="1.4" stroke-linecap="round" opacity=".85"/><circle r="1.6" fill="#fff"/></g>`;
  add(SHOOT); night.push(SHOOT);

  /* =================================================================
     Полёт Деда Мороза + подброшенные подарки (всё по одной шкале времени)
     ================================================================= */
  const CYCLE = 21, RUN = 9, S = 1.4;             // 9 с в кадре + 12 с пауза за кадром (Гринч успевает похулиганить)
  const X0 = 356, X1 = -375;                       // от «только что за правым краем» до «флаг целиком за левым»
  const VX = (X1 - X0) / RUN;
  const YP = [[0,-29],[0.3,-34],[0.62,-29],[1,-33]];   // летит высоко — у самой строки с «razem»
  const fx = t => X0 + VX*Math.min(t,RUN);
  const fy = t => { const p = Math.min(t,RUN)/RUN; for (let i=1;i<YP.length;i++){ if (p<=YP[i][0]){ const [p0,y0]=YP[i-1],[p1,y1]=YP[i]; return y0+(y1-y0)*(p-p0)/(p1-p0); } } return YP[YP.length-1][1]; };
  const pc = t => (t/CYCLE*100).toFixed(3) + '%';
  const SACK = [99*S, -20*S];                      // мешок в локальных координатах саней

  let k = '@keyframes fly{';
  for (const p of YP){ const t = p[0]*RUN; k += `${pc(t)}{transform:translate(${fx(t).toFixed(1)}px,${fy(t).toFixed(1)}px) scale(${S})}`; }
  k += `100%{transform:translate(${X1}px,${fy(RUN).toFixed(1)}px) scale(${S})}}`;
  css.push(k);

  /* подарки: Санта подбрасывает NGIFT штук, они кувыркаются и падают прямо в трубу */
  const NGIFT = 4;
  const giftCols = [['url(#oFlag)','#ffffff'],['#2e9a52','#f6c94c'],['#d62828','#ffffff'],['url(#oFlag)','#1f7a3a'],['#ffd45a','#d62828'],['#2e9a52','#ff7a1a']];
  const G = 120, throws = [], DROPS = [];   // DROPS: когда подарок i уходит в трубу (с начала цикла)
  let gseed = 5; const gr = ()=>{ gseed = (gseed*9301+49297)%233280; return gseed/233280; };
  for (let i=0;i<NGIFT;i++){
    const tr = 7.35*RUN/13.5 + i*0.28, T = 1.25 + gr()*0.55;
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
    DROPS.push({ i, t: tl + 0.25 });
    const [body, rib] = giftCols[i];
    add(`<g class="toss toss${i}"><g transform="scale(1.5)"><rect x="-3.6" y="-3" width="7.2" height="6.2" rx=".6" fill="${body}"/><rect x="-.7" y="-3" width="1.4" height="6.2" fill="${rib}"/><rect x="-3.6" y="-.6" width="7.2" height="1.2" fill="${rib}"/><path d="M0 -3 C-2 -6 -4.5 -5 -3 -3.4Z M0 -3 C2 -6 4.5 -5 3 -3.4Z" fill="${rib}"/></g></g>`);
    // вспышка при попадании
    css.push(`@keyframes pop${i}{0%,${pc(tl-0.02)}{opacity:0;transform:translate(${CX}px,${CTOP-2}px) scale(.3)}${pc(tl+0.08)}{opacity:1;transform:translate(${CX}px,${CTOP-2}px) scale(1.3)}${pc(tl+0.4)},100%{opacity:0;transform:translate(${CX}px,${CTOP-2}px) scale(1.9)}}
    .scene.on .office .pop${i}{animation:pop${i} ${CYCLE}s linear infinite}`);
  }

  /* ---------- Гринч — наш собственный зелёный проказник в остроносых башмаках (появляется только в темноте) ----------
     Нарисован лицом влево, ступни в (0,0): шерсть по контуру, объём градиентами, длинные пальцы, хитрая ухмылка.
     Позу (ноги, руки, наклон, присед) задаёт runGrinch() */
  // пушистый контур: вдоль гладкой формы fn(a) торчат клочки шерсти длиной amp(a), чуть «зачёсанные» по ходу контура
  function furry(fn, n, amp, cx, cy){
    let d = '';
    for (let i = 0; i <= n; i++){
      const a = i/n*Math.PI*2, [x, y] = fn(a);
      if (!i){ d = `M${f2(x)} ${f2(y)}`; continue; }
      const am = (i - .5)/n*Math.PI*2, [mx, my] = fn(am), k = amp(am)*(.75 + .5*((i*7) % 5)/4);
      if (k > 0){ const dx = mx - cx, dy = my - cy, l = Math.hypot(dx, dy) || 1;
        d += ` L${f2(mx + dx/l*k + (x - mx)*.35)} ${f2(my + dy/l*k + (y - my)*.35)}`; }
      d += ` L${f2(x)} ${f2(y)}`;
    }
    return d + 'Z';
  }
  const grBodyF = a => { const s = Math.sin(a), c = Math.cos(a), lo = Math.max(0, s);
    return [-.5 + c*(3.7 + 1.5*lo) - .9*lo*lo, -12 + s*(s > 0 ? 4.5 : 4.6)]; };          // груша: узкие плечи, пузо
  const grHeadF = a => { const s = Math.sin(a), c = Math.cos(a), fr = Math.max(0, -c);
    return [-1.9 + c*(4.5 + .6*fr*Math.max(0, s)), -20.3 + s*(s > 0 ? 4.1 + .5*fr : 4.5)]; };   // спереди — тяжёлые щёки
  const oval = (cx, cy, rx, ry) => a => [cx + Math.cos(a)*rx, cy + Math.sin(a)*ry];
  // кисть с тремя длинными изогнутыми пальцами; ol — тёмная обводка (для руки поверх тела)
  const grHand = (x, y, c, ol) => { const P = (a, b) => `${f2(x + a)} ${f2(y + b)}`;
    const d = `M${P(-.2,.5)} C${P(-.7,1.5)} ${P(-.9,2.5)} ${P(-.6,3.6)} M${P(-.5,.3)} C${P(-1.4,.9)} ${P(-2.1,1.7)} ${P(-2.4,2.9)} M${P(.3,.6)} C${P(.5,1.7)} ${P(.9,2.5)} ${P(1.5,3.2)}`;
    return (ol ? `<path d="${d}" stroke="${ol}" stroke-width=".85" stroke-linecap="round" fill="none"/><ellipse cx="${f2(x)}" cy="${f2(y + .3)}" rx="1.05" ry=".9" fill="${ol}"/>` : '') +
      `<ellipse cx="${f2(x)}" cy="${f2(y + .3)}" rx=".75" ry=".6" fill="${c}"/><path d="${d}" stroke="${c}" stroke-width=".42" stroke-linecap="round" fill="none"/>`; };
  const ARM_F = 'M-.6 -14.8 C-1.1 -12.6 -1.4 -10.4 -1.9 -8.3';
  // остроносые башмаки с загнутым носком и бубенчиком; dx — сдвиг для дальней ноги
  const X = (v, dx) => f2(v + dx);
  const SHOE = (dx, c, dk) => `<path d="M${X(-.4,dx)} -2.5 C${X(-2.6,dx)} -2.8 ${X(-5.4,dx)} -2.2 ${X(-6.6,dx)} -1 C${X(-5.6,dx)} .3 ${X(-2.2,dx)} .35 ${X(-.3,dx)} -.1Z" fill="${c}"/>` +
    `<path d="M${X(-6.5,dx)} -1.05 C${X(-7.7,dx)} -1.3 ${X(-8.1,dx)} -2.4 ${X(-7.4,dx)} -3.1" stroke="${c}" stroke-width=".75" stroke-linecap="round" fill="none"/>` +
    `<circle cx="${X(-7.35,dx)}" cy="-3.25" r=".5" fill="#ffd45a"/>` +
    `<path d="M${X(-2.8,dx)} -2.55 Q${X(-1.5,dx)} -2.9 ${X(-.3,dx)} -2.4" stroke="${dk}" stroke-width=".6" stroke-linecap="round" fill="none"/>` +
    `<path d="M${X(-5.6,dx)} -1.5 Q${X(-4,dx)} -2.1 ${X(-2.6,dx)} -1.9" stroke="#fff" stroke-width=".3" opacity=".35" fill="none"/>`;
  // ночью башмаки подсвечиваются: тёплый ореол, светящаяся подошва и бубенчик
  const SHOE_GLOW = dx => `<ellipse cx="${X(-3.6,dx)}" cy="-1.1" rx="5.4" ry="2.7" fill="url(#grShoeG)"/>` +
    `<path d="M${X(-6.5,dx)} -1 C${X(-5.6,dx)} .3 ${X(-2.2,dx)} .35 ${X(-.3,dx)} -.1" stroke="#fff3c4" stroke-width=".45" stroke-linecap="round" fill="none" opacity=".9"/>` +
    `<circle cx="${X(-7.35,dx)}" cy="-3.25" r="1.5" fill="url(#grShoeG)"/>`;
  // голова с лицом — отдельно: её же показывает сцена с подарками внизу (gifts.js), когда Гринч выглядывает из-за сугроба
  const GR_HEAD = `
      <path d="M1.8 -22.4 Q4.8 -23.7 6 -22.2 Q4.3 -21.6 2.4 -20.9Z" fill="#5f9128"/><path d="M2.6 -22.1 Q4.4 -22.8 5.2 -22.2 Q4.1 -21.9 2.9 -21.5Z" fill="#a5cf62"/>
      <path d="${furry(grHeadF, 28, a => Math.cos(a) < -.3 ? (Math.sin(a) > .55 ? .45 : 0) : .65, -1.9, -20.3)}" fill="url(#grHead)"/>
      <ellipse cx="-.3" cy="-19.5" rx="1.1" ry=".8" fill="#b9e070" opacity=".55"/>
      <ellipse cx="-4.7" cy="-21.2" rx="1.05" ry=".8" fill="#f2f0da"/><ellipse cx="-2.2" cy="-21.5" rx=".95" ry=".75" fill="#f2f0da"/>
      <circle cx="-5.1" cy="-21" r=".42" fill="#15200a"/><circle cx="-2.6" cy="-21.3" r=".4" fill="#15200a"/>
      <circle cx="-5.2" cy="-21.15" r=".12" fill="#fff"/><circle cx="-2.7" cy="-21.45" r=".11" fill="#fff"/>
      <path d="M-5.9 -21.7 L-3.6 -21.25 L-3.5 -22.3 L-6 -22.3Z M-3.2 -21.45 L-1.1 -21.95 L-1.1 -22.6 L-3.3 -22.5Z" fill="#95c64c"/>
      <path d="M-5.9 -21.7 L-3.6 -21.25 M-3.2 -21.45 L-1.1 -21.95" stroke="#2c4a0f" stroke-width=".3" stroke-linecap="round"/>
      <path d="M-6.2 -22.9 L-3.7 -22.25 M-3.1 -22.45 L-.6 -23.4" stroke="#2c4a0f" stroke-width=".62" stroke-linecap="round"/>
      <path d="M-6.1 -20.9 Q-7.5 -20.7 -7.2 -19.7 Q-6.6 -19.3 -6 -19.8Z" fill="#6c9d2e"/><circle cx="-6.8" cy="-19.95" r=".18" fill="#1d2c0b"/>
      <path d="M-6.2 -18.9 Q-3.6 -17.9 -.1 -18.5 Q.6 -18.7 .9 -19.5 Q.7 -18.1 -.3 -17.5 Q-3.3 -15.9 -6.2 -18.9Z" fill="#2b130b"/>
      <path d="M-5.8 -18.75 Q-3.5 -17.85 -.4 -18.4 L-.5 -17.9 Q-3.4 -17.3 -5.6 -18.3Z" fill="#f2eed2"/>
      <path d="M-4.7 -18.4 v.5 M-3.5 -18.15 v.55 M-2.3 -18.1 v.5 M-1.2 -18.2 v.45" stroke="#2b130b" stroke-width=".14"/>
      <path d="M.7 -19.5 q.6 -.3 .7 -1" stroke="#2c4a0f" stroke-width=".35" stroke-linecap="round" fill="none"/>
      <path d="M-2.9 -24.5 q.25 -.95 1 -1.2 M-1.9 -24.65 q.5 -.75 1.25 -.65 M-3.8 -24.2 q.05 -.8 .55 -1.15" stroke="#4a7a1e" stroke-width=".3" stroke-linecap="round" fill="none"/>
      <path d="M-5.8 -20.35 q.7 .38 1.45 0 M-3.25 -20.65 q.65 .36 1.35 0" stroke="#3f6a18" stroke-width=".2" stroke-linecap="round" fill="none" opacity=".85"/>
      <path d="M-5.3 -23.55 q1.2 -.38 2.4 0 M-4.6 -24.05 q.9 -.3 1.8 0" stroke="#4a7a1e" stroke-width=".17" stroke-linecap="round" fill="none" opacity=".7"/>
      <path d="M-.25 -19.25 q.55 .7 .25 1.65" stroke="#2c4a0f" stroke-width=".22" stroke-linecap="round" fill="none" opacity=".8"/>
      <ellipse cx="-3.1" cy="-22.9" rx="2.2" ry=".7" fill="#d8f0a6" opacity=".18"/>`;
  const GR_TORSO = `
      <path d="${furry(grBodyF, 30, () => .7, -.5, -12)}" fill="url(#grFur)"/>
      <ellipse cx="-1.9" cy="-10.6" rx="2.2" ry="2.5" fill="#d6ef98" opacity=".33"/>
      <ellipse cx="2.1" cy="-11.2" rx="1.5" ry="3.9" fill="#1f3a08" opacity=".28"/>
      <ellipse cx="-1.5" cy="-15.7" rx="2.7" ry=".95" fill="#1f3a08" opacity=".35"/>
      <path d="M-3.3 -13.3 q-.45 1 -.2 2.1 M-2.6 -9.9 q-.35 .8 0 1.6 M1.3 -12.8 q.35 1 0 2.1 M.5 -9.4 q.35 .75 .1 1.5 M-.5 -14.6 q-.25 .7 .1 1.3 M-1.3 -8.6 q-.2 .5 0 1" stroke="#2f5410" stroke-width=".24" stroke-linecap="round" fill="none" opacity=".7"/>
      <path d="M-1.4 -12.4 q-.3 .8 -.1 1.5 M-3.7 -10.6 q-.25 .6 0 1.15 M-.2 -11 q-.2 .6 .05 1.1" stroke="#c4e68a" stroke-width=".2" stroke-linecap="round" fill="none" opacity=".55"/>
`;
  window.GRINCH_PARTS = { head: GR_HEAD, body: GR_TORSO, hand: grHand(0, 0, '#69a02d'), handB: grHand(0, 0, '#5a8a26'),
    neck: '<path d="M-3.4 -16.9 C-3.5 -13.2 -3.8 -10 -4.2 -5 L.7 -5 C.3 -10 0 -13.2 -.3 -16.9Z" fill="url(#grFur)"/>' };
  /* рентген: кости рисуются белым, фильтр #grXr превращает всё в синий полупрозрачный снимок, а кости — в светящиеся */
  const BN = '#f4fbff', bone = (d, w) => `<path d="${d}" stroke="${BN}" stroke-width="${w || .5}" stroke-linecap="round" fill="none"/>`;
  const XLEG = (x0, x1, dx) => `<g class="xb">${bone(`M${x0} -8.4 L${f2((x0 + x1)/2)} -5.2`)}${bone(`M${f2((x0 + x1)/2)} -5 L${x1} -2.1`)}<circle cx="${f2((x0 + x1)/2)}" cy="-5.1" r=".45" fill="${BN}"/>` +
    bone(`M${X(-.5, dx)} -1.7 L${X(-3, dx)} -1.4 M${X(-3, dx)} -1.4 L${X(-5.6, dx)} -1.2 M${X(-3, dx)} -1.6 L${X(-5, dx)} -.6`, .32) + `</g>`;
  const XARM = (d, hx, hy) => `<g class="xb">${bone(d, .42)}<circle cx="${hx}" cy="${hy}" r=".38" fill="${BN}"/>` +
    bone(`M${f2(hx - .2)} ${f2(hy + .5)} L${f2(hx - .6)} ${f2(hy + 3.4)} M${f2(hx - .5)} ${f2(hy + .3)} L${f2(hx - 2.3)} ${f2(hy + 2.8)} M${f2(hx + .3)} ${f2(hy + .6)} L${f2(hx + 1.4)} ${f2(hy + 3)}`, .22) + `</g>`;
  const XTORSO = `<g class="xb">
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${f2(-1.25 + i*.05)}" y="${f2(-16.6 + i*1.12)}" width="1" height=".78" rx=".3" fill="${BN}"/>`).join('')}
      ${[0, 1, 2, 3].map(i => { const y = -14.6 + i*1.05, w = 2.9 - i*.25; return bone(`M-.8 ${f2(y)} Q${f2(-.8 - w)} ${f2(y - .2)} ${f2(-.9 - w)} ${f2(y + 1)} M-.6 ${f2(y)} Q${f2(-.6 + w*.9)} ${f2(y - .2)} ${f2(-.5 + w*.9)} ${f2(y + 1)}`, .36); }).join('')}
      ${bone('M-3.6 -15.4 L2.2 -15.1', .4)}
      <path d="M-3.2 -9.4 Q-.7 -7.2 1.9 -9.4 Q1.4 -8.1 -.7 -7.6 Q-2.8 -8.1 -3.2 -9.4Z" fill="${BN}"/>
      <path d="M-5.7 -20.6 C-5.9 -23.7 -3.5 -24.7 -1.7 -24.5 C.5 -24.3 1.6 -22.7 1.4 -20.7 C1.3 -19.5 .7 -19 .3 -18.7 L.3 -17.5 L-4.4 -17.5 L-4.6 -18.7 C-5.2 -19.1 -5.6 -19.7 -5.7 -20.6Z" fill="${BN}"/>
      <ellipse cx="-4.1" cy="-21.1" rx=".95" ry=".85" fill="#0d2238"/><ellipse cx="-1.6" cy="-21.3" rx=".9" ry=".85" fill="#0d2238"/>
      <path d="M-3 -20.1 L-3.4 -19.2 L-2.6 -19.2Z" fill="#0d2238"/>
      <path d="M-4.2 -18 H0 M-3.4 -18.5 V-17.5 M-2.5 -18.5 V-17.5 M-1.6 -18.5 V-17.5 M-.7 -18.5 V-17.5" stroke="#0d2238" stroke-width=".18"/>
    </g>`;
  const GRINCH = `<g class="grFlip"><g class="grBody">
    <g class="grInk" filter="url(#oInk)">
      <g class="grLegB"><path d="M.9 -8.6 L1.1 -5.2" stroke="#3d6816" stroke-width="1.65" stroke-linecap="round"/><g class="grShinB"><path d="M1.1 -5.2 L1.3 -1.8" stroke="#3d6816" stroke-width="1.4" stroke-linecap="round"/>${SHOE(3, '#8e1b22', '#5c0f14')}</g>${XLEG(.9, 1.3, 3)}</g>
      <g class="grArmB"><path d="M1 -14.6 C1.5 -12.4 1.4 -10.3 1 -8.3" stroke="#44711a" stroke-width="1.3" stroke-linecap="round" fill="none"/>${grHand(1, -8.3, '#44711a')}${XARM('M1 -14.6 C1.5 -12.4 1.4 -10.3 1 -8.3', 1, -8.3)}</g>
      <g class="grLegF"><path d="M-1.4 -8.6 L-1.55 -5.2" stroke="#5a8a26" stroke-width="1.75" stroke-linecap="round"/><path d="M-.9 -8 Q-.6 -6.8 -1 -5.8" stroke="#8fbf4a" stroke-width=".3" stroke-linecap="round" fill="none" opacity=".6"/><g class="grShinF"><path d="M-1.55 -5.2 L-1.7 -1.8" stroke="#5a8a26" stroke-width="1.5" stroke-linecap="round"/><path d="M-1.1 -4.8 Q-1 -3.6 -1.25 -2.7" stroke="#3d6816" stroke-width=".28" stroke-linecap="round" fill="none" opacity=".7"/>${SHOE(0, '#c3242e', '#7a1015')}<path d="M-2.9 -2.5 l.4 -1 .4 .8 .5 -1 .4 .9 .5 -.8 .2 1.1Z" fill="#5a8a26"/></g>${XLEG(-1.4, -1.7, 0)}</g>
      ${GR_TORSO}
      ${GR_HEAD}
      ${XTORSO}
      <g class="grArmF"><path d="${ARM_F}" stroke="#1d3009" stroke-width="2" stroke-linecap="round" fill="none"/><path d="${ARM_F}" stroke="#69a02d" stroke-width="1.35" stroke-linecap="round" fill="none"/>${grHand(-1.9, -8.3, '#69a02d', '#1d3009')}${XARM(ARM_F, -1.9, -8.3)}</g>
    </g>
    <g class="grShoeGlow"><g class="gsB"><g class="gsBk">${SHOE_GLOW(3)}</g></g><g class="gsF"><g class="gsFk">${SHOE_GLOW(0)}</g></g></g>
  </g></g>`;

  /* дымоход поверх подарков — они исчезают внутри */
  const cx0 = CX - 7, chim = [];
  chim.push(`<rect x="${cx0}" y="${CTOP+2}" width="14" height="${26-CTOP-2}" fill="url(#oBrick)"/>`);
  for (let y=CTOP+6; y<26; y+=5) chim.push(`<rect x="${cx0}" y="${y}" width="14" height=".7" fill="#7a2e08" opacity=".45"/>`);
  for (let y=CTOP+3.5, j=0; y<24; y+=5, j++) chim.push(`<rect x="${cx0+(j%2?4:8)}" y="${y}" width=".7" height="2.5" fill="#7a2e08" opacity=".45"/><rect x="${cx0+(j%2?10:2)}" y="${y+2.5}" width=".7" height="2.5" fill="#7a2e08" opacity=".45"/>`);
  chim.push(`<rect x="${cx0-2}" y="${CTOP}" width="18" height="4" rx="1" fill="#8f3a0e"/>`);
  chim.push(`<path d="M${cx0-3} ${CTOP+1} Q${cx0+1} ${CTOP-3.5} ${cx0+7} ${CTOP-1.5} Q${cx0+13} ${CTOP-4} ${cx0+17.5} ${CTOP+1} Q${cx0+16} ${CTOP+3} ${cx0+7} ${CTOP+2.4} Q${cx0-1} ${CTOP+3} ${cx0-3} ${CTOP+1}Z" fill="url(#oSnow)"/>`);
  const CHIM = chim.join('');
  add(CHIM);
  for (let i=0;i<5;i++) add(`<circle class="steam" style="animation-delay:${(-i*0.9).toFixed(1)}s" cx="${CX}" cy="${CTOP-2}" r="3.2" fill="#ffffff"/>`);
  for (let i=0;i<NGIFT;i++){ const pp = `<path class="pop pop${i}" d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4Z" fill="#ffe08a"/>`; add(pp); night.push(pp); }

  /* рука Санты делает бросок в моменты подбрасывания */
  let ka = '@keyframes throwArm{0%{transform:rotate(0)}';
  for (const tr of throws) ka += `${pc(tr-0.12)}{transform:rotate(0)}${pc(tr-0.02)}{transform:rotate(-75deg)}${pc(tr+0.14)}{transform:rotate(10deg)}`;
  ka += `${pc(throws[throws.length-1]+0.3)},100%{transform:rotate(0)}}`;
  css.push(ka);

  /* ---------- олень ---------- */
  /* ноги в галопе: бедро и голень вращаются отдельно (CSS, точка вращения — сустав) */
  function leg(hx, kind, far, delay){
    const c1 = far ? '#5e3b1c' : '#8a5a2e', c2 = far ? '#4e3016' : '#74481f';
    return `<g transform="translate(${hx} 1.6)"><g class="leg${kind}" style="animation-delay:${delay}s">
      <path d="M-1.1 0 L1.1 0 L.75 4.4 L-.75 4.4Z" fill="${c1}"/>
      <g transform="translate(0 4.1)"><g class="leg${kind}k" style="animation-delay:${delay}s">
        <path d="M-.75 0 L.75 0 L.5 3.7 L-.5 3.7Z" fill="${c2}"/><rect x="-.85" y="3.4" width="1.7" height="1.15" rx=".35" fill="#2a1a10"/>
      </g></g>
    </g></g>`;
  }
  const SPARK = 'M0 -1.7 L.42 -.42 L1.7 0 L.42 .42 L0 1.7 L-.42 .42 L-1.7 0 L-.42 -.42Z';
  function deer(x, i){
    const dl = -i*0.19;
    const dust = [[-4.5,11.2,9,3.5,0],[5.5,10.6,12,4.5,.65]].map(([px,py,dx,dy,o])=>
      `<g transform="translate(${px} ${py})"><path class="dust" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(dl*1.7-o).toFixed(2)}s" d="${SPARK}" fill="${o?'#fff':'#ffe08a'}"/></g>`).join('');
    return `<g transform="translate(${x} 0)">
      ${leg(-4,'F',true,(dl-0.07).toFixed(2))}${leg(6,'H',true,(dl-0.07).toFixed(2))}
      ${leg(-5.4,'F',false,dl.toFixed(2))}${leg(4.6,'H',false,dl.toFixed(2))}
      ${dust}
      <ellipse cx="0" cy="0" rx="8" ry="3.8" fill="url(#oDeer)"/>
      <ellipse cx="1" cy="1.4" rx="5.5" ry="1.8" fill="#e8cfa6" opacity=".55"/>
      <circle cx="8" cy="-1" r="1.6" fill="#fff"/>
      <path d="M-6 -2 L-10 -8 L-8 -9 L-4 -3Z" fill="url(#oDeer)"/>
      <ellipse cx="-11" cy="-9" rx="3.6" ry="2.4" fill="url(#oDeer)"/>
      <path d="M-9 -11.5 l1.5 -1.2" stroke="#7a4b22" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M-10 -11 l-1 -5 m1 2 l-3 -2 M-8 -11 l1 -5 m-1 2 l3 -2" stroke="#c9a06b" stroke-width="1" stroke-linecap="round" fill="none"/>
      <circle cx="-11" cy="-10" r=".7" fill="#222"/>
      <circle cx="-14.4" cy="-8.6" r="1.25" fill="#ff2e2e"/><circle cx="-14.75" cy="-9" r=".38" fill="#fff" opacity=".85"/>
      <path d="M-3 -1.5 Q0 -3.4 3 -1.5" stroke="#d62828" stroke-width="1.6" fill="none"/>
      <circle cx="0" cy="-1.6" r="1" fill="#f6c94c"/><circle cx="-2" cy="-2.2" r=".7" fill="#f6c94c"/><circle cx="2" cy="-2.2" r=".7" fill="#f6c94c"/>
    </g>`;
  }

  /* ---------- транспарант: флаг из вертикальных полос, каждая колышется со сдвигом фазы,
       поэтому надпись изгибается вместе с тканью ---------- */
  const FX0 = 122, FX1 = 226, NS = 26, SWD = (FX1-FX0)/NS, WT = 1.3;
  // px — префикс id: флаг рисуется дважды (в сцене и в крупном пролёте), id не должны совпадать
  function bannerParts(px){
    let flag = `<g id="${px}flagBody"><path d="M${FX0} -12 L${FX1} -12 L${FX1-8} -1.5 L${FX1} 9 L${FX0} 9Z" fill="url(#oFlag)"/>
      <rect x="${FX0}" y="-12" width="${FX1-FX0-4}" height="2.2" fill="#fff" opacity=".25"/>
      <image href="banner_text.png" x="${(FX0+FX1)/2-4-32}" y="-10.6" width="64" height="18.1"/></g>`;
    let strips = '';
    for (let i=0;i<NS;i++){
      const x = FX0 + i*SWD, a = (0.25 + 2.1*i/NS).toFixed(2), d = -(WT*1.2)*(1-i/NS);
      flag += `<clipPath id="${px}fc${i}"><rect x="${(x-0.06).toFixed(2)}" y="-20" width="${(SWD+0.12).toFixed(2)}" height="40"/></clipPath>`;
      // тень-полоса не должна вылезать за хвост: клип — форма флага
      strips += `<g class="fs" style="--a:${a};animation-delay:${d.toFixed(2)}s"><use href="#${px}flagBody" clip-path="url(#${px}fc${i})"/><rect class="fshade" style="animation-delay:${(d-WT/4).toFixed(2)}s" x="${x.toFixed(2)}" y="-12" width="${SWD.toFixed(2)}" height="21" fill="#000" clip-path="url(#${px}fShape)" opacity="0"/></g>`;
    }
    flag += `<clipPath id="${px}fShape"><path d="M${FX0} -12 L${FX1} -12 L${FX1-8} -1.5 L${FX1} 9 L${FX0} 9Z"/></clipPath>`;
    return { flag, strips };
  }
  css.push(`
  .office .fs{animation:fwave ${WT}s ease-in-out infinite}
  @keyframes fwave{0%,100%{transform:translateY(calc(var(--a) * var(--m,1) * -1px))}50%{transform:translateY(calc(var(--a) * var(--m,1) * 1px))}}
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
      <g transform="translate(8 -7) scale(.8) translate(-8 7)"><!-- сам Санта на 20% меньше, сани и мешок прежние -->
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
      </g>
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

  /* сани с оленями целиком: они нужны и в сцене, и в крупном пролёте сразу после открытия подарка */
  function sleighInner(px){
    const { flag, strips } = bannerParts(px);
    // ночью красные носы оленей светятся
    const noses = [0,24,48].map(x => `<circle cx="${x-14.4}" cy="-8.6" r="3.6" fill="url(#oNose)"/><circle cx="${x-14.4}" cy="-8.6" r="1.25" fill="#ff4747"/>`).join('');
    return `<g class="sleigh-bob">
      <g class="nb">
        <path d="M79.5 -11.9 Q62 -5 48 -2.4 L24 -2.4 L0 -2.4" stroke="#f6c94c" stroke-width=".8" fill="none"/>
        ${deer(0,0)}${deer(24,1)}${deer(48,2)}
        <path d="M108 -8 Q115 -4 122 -11" stroke="#f6c94c" stroke-width=".7" fill="none"/>
        <path d="M108 -8 Q115 1 122 8" stroke="#f6c94c" stroke-width=".7" fill="none"/>
        <rect x="${FX0-0.8}" y="-14" width="1.6" height="24" rx=".8" fill="#f6c94c"/>
        <defs>${flag}</defs>
        <g class="banner">${strips}</g>
        ${santa}
      </g>
      <g class="nglow">${noses}</g>
    </g>`;
  }

  /* конец затемняемой части; ночной слой — только светящееся, плюс тёплые отсветы на фасаде и снегу */
  add('</g>');
  const spill = [[118,86,100,34,'oSpill',.75],[246,86,36,30,'oSpill',.6],[190,141,64,30,'oSpill',.85],[247,141,32,28,'oSpill',.7],
                 [151,44,84,17,'oSpillW',.5],[151,1,46,20,'oSpill',.6],[196,166,92,9,'oSpill',.6]]
    .map(([cx,cy,rx,ry,g,o]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${g})" opacity="${o}"/>`).join('');
  add(`<g class="night">${spill}${night.join('')}</g>`);
  add(`<g class="grLayer"><clipPath id="cpRoof"><rect x="-60" y="-140" width="420" height="162.5"/></clipPath><g class="grinch" clip-path="url(#cpRoof)" visibility="hidden"><g class="grPos"><ellipse class="grZap" cx="0" cy="-30" rx="34" ry="40" fill="url(#grZapG)" opacity="0"/>${GRINCH}<text class="grBang" x="0" y="-45" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="13" fill="#ffe27a" stroke="#3b2a00" stroke-width=".7" paint-order="stroke" opacity="0">!</text></g></g><g class="chimC">${CHIM}</g></g>`);
  add(`<g class="flags">${FLAGS}</g>`);

  add(`<g class="sleigh-fly">${sleighInner('s')}</g>`);
  add('<g class="dfx" filter="url(#oSpk)"></g>');                     // искры Санты, пыль от упавших цифр

  /* Санта появляется через 1 с после того, как проявилась сцена */
  const START = 1;
  css.push(`
  .office .sleigh-fly{transform:translate(${X0}px,${YP[0][1]}px) scale(${S})}
  .scene.on .office .sleigh-fly{animation:fly ${CYCLE}s linear infinite}
  .scene.on .office .throw{animation:throwArm ${CYCLE}s linear infinite}
  .office .throw{transform-box:fill-box;transform-origin:0 100%}
  .office .toss,.office .pop{opacity:0}
  .office .pop{transform-box:fill-box;transform-origin:center}
  .scene.on .office .sleigh-fly,.scene.on .office .throw,.scene.on .office .toss,.scene.on .office .pop{animation-delay:${START}s}
  .office .legF,.office .legH,.office .legFk,.office .legHk{animation-duration:.56s;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
  .office .legF{animation-name:legF} .office .legFk{animation-name:legFk}
  .office .legH{animation-name:legH} .office .legHk{animation-name:legHk}
  @keyframes legF{0%,100%{transform:rotate(42deg)}50%{transform:rotate(-26deg)}}
  @keyframes legFk{0%,100%{transform:rotate(-12deg)}30%{transform:rotate(-78deg)}55%{transform:rotate(-8deg)}}
  @keyframes legH{0%,100%{transform:rotate(-40deg)}50%{transform:rotate(30deg)}}
  @keyframes legHk{0%,100%{transform:rotate(8deg)}50%{transform:rotate(14deg)}80%{transform:rotate(62deg)}}
  .office .dust{opacity:0;animation:dust 1.3s ease-out infinite;transform-box:fill-box;transform-origin:center}
  @keyframes dust{0%{opacity:0;transform:translate(0,0) scale(.3)}25%{opacity:1;transform:translate(calc(var(--dx)*.25),calc(var(--dy)*.25)) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.35)}}
  .office .night{visibility:hidden;pointer-events:none}
  .office .sleigh-fly{pointer-events:none}
  .office .nglow{display:none}
  body.dark .office .night{visibility:visible}
  body.dark .office .nglow{display:inline}
  body.dark .office .base{filter:url(#oNight)}
  body.dark .office .nb{filter:url(#oNightS)}
  body.dark .office .base .lit,body.dark .office .base .bulb,body.dark .office .base .px,body.dark .office .base .dglow,body.dark .office .base .y2027,
  .office .signlit{animation:signHum 6s ease-in-out infinite}
  @keyframes signHum{0%,100%{opacity:.96}50%{opacity:.9}}
  body.dark .office .base .spark,body.dark .office .base .shoot,body.dark .office .base .pop,body.dark .office .base .party,body.dark .office .base .tstar{visibility:hidden}
  .office .grLayer,.office .dfx{pointer-events:none}
  .office .grLayer .chimC{visibility:hidden}
  .office .grLayer.inChim .chimC{visibility:visible}
  body.dark .office .grLayer .chimC{filter:url(#oNight)}
  body.dark .office .grInk{filter:url(#oInkN)}
  .office .grShoeGlow{display:none}
  body.dark .office .grShoeGlow{display:inline;animation:shoeGlow 1.8s ease-in-out infinite}
  @keyframes shoeGlow{0%,100%{opacity:.65}50%{opacity:1}}
  .office .grinch .xb{display:none}
  .office .grinch.xray .xb{display:inline}
  .office .grinch.xray .grInk{filter:url(#grXr)!important}
  .office .grinch.xray .grShoeGlow{display:none!important}
  .office .grinch.fried .grInk{filter:url(#grFried)!important}
  .office .bulb.dead{animation:none!important;opacity:.13!important}`);

  const style = document.createElement('style');
  style.textContent = css.join('\n');
  document.head.appendChild(style);
  host.innerHTML = `<svg viewBox="0 -42 300 222" role="img" aria-label="Biuro SmartWork w świątecznej odsłonie">${out.join('')}</svg>`;

  /* пролёт упряжки на камеру после открытия двери: каждый олень, сани с Сантой и флаг — отдельная «карточка»
     в 3D (градиенты берутся из defs сцены). Порядок в DOM — от дальнего к ближнему. */
  const team = document.getElementById('team');
  if (team){
    const part = (cls, vb, w, h, inner) => `<div class="tm office ${cls}" style="width:${w}px;height:${h}px;margin:${-h/2}px 0 0 ${-w/2}px"><svg viewBox="${vb}" aria-hidden="true">${inner}</svg></div>`;
    const { flag, strips } = bannerParts('f');
    team.innerHTML = `<svg class="reins" aria-hidden="true"><path class="r1"/><path class="r2"/></svg>` +
      part('tb', '119 -15 110 26', 440, 104, `<rect x="${FX0-0.8}" y="-14" width="1.6" height="24" rx=".8" fill="#f6c94c"/><defs>${flag}</defs><g class="banner">${strips}</g>`) +
      part('ts', '62 -34 54 44', 216, 176, `<g class="sleigh-bob">${santa}</g>`) +
      [2, 1, 0].map(i => part('td', '-18 -19 34 33', 136, 132, deer(0, i))).join('');
  }

  /* свет в окнах: ~70% горят, остальные тёмные; раз в 5 с одно окно плавно гаснет или где-то загорается другое */
  const svgEl = host.querySelector('svg'), sceneEl = host.closest('.scene');
  const setCell = (c, off) => svgEl.querySelectorAll('.c'+c.k).forEach(e => { e.classList.remove('off0'); e.classList.toggle('off', off); e.classList.toggle('on', !off); });
  function runLights(){
    const mix = CELLS.map(c => [Math.random(), c]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
    mix.slice(0, Math.round(CELLS.length*.3)).forEach(c => { c.off = true; svgEl.querySelectorAll('.c'+c.k).forEach(e => e.classList.add('off0')); });
    const pick = a => a[Math.floor(Math.random()*a.length)];
    setInterval(() => {
      if (document.hidden) return;
      const lit = CELLS.filter(c => !c.off), dark = CELLS.filter(c => c.off);
      const goOff = lit.length/CELLS.length > .7 ? true : lit.length/CELLS.length < .7 ? false : Math.random() < .5;
      const c = pick(goOff ? lit : dark); if (!c) return;
      c.off = goOff; setCell(c, goOff);
    }, 5000);
  }
  /* подарки, упавшие в трубу, «проходят» через здание: через мгновение выпадают из-под него
     уже крупными, летят вниз за текстом и приземляются к подаркам на снежной горке */
  function runDrops(){
    const content = host.closest('.content'), hill = window.giftHill;
    if (!content || !hill) return;
    const layer = document.createElement('div');
    layer.className = 'dropl';
    content.prepend(layer);
    const t0 = performance.now(), THRU = 2.6;   // 2 с подарок «в трубе», потом выпадает
    const next = DROPS.map(d => d.t + THRU);
    function drop(i){
      const sp = hill.spot(i), m = svgEl.getScreenCTM(), lr = layer.getBoundingClientRect();
      if (!sp || !m) return;
      const sx = m.e + CX*m.a, sy = m.f + 168*m.d;              // под зданием, под трубой
      const el = document.createElement('div');
      el.className = 'dropg';
      el.style.cssText = `width:${sp.pw}px;height:${sp.ph}px;left:${(sx - lr.left - sp.pw/2).toFixed(1)}px;top:${(sy - lr.top - sp.ph/2).toFixed(1)}px`;
      el.innerHTML = `<svg viewBox="${sp.vb.join(' ')}" width="100%" height="100%">${sp.markup}</svg>`;
      layer.appendChild(el);
      const dx = sp.cx - sx, dy = sp.cy - sy, dir = Math.random() < .5 ? -1 : 1, spin = dir*(200 + Math.random()*160);
      const end = Math.round(spin/360)*360;
      const anim = el.animate([
        { transform:'translate(0,0) scale(.3) rotate(0deg)', opacity:0 },
        { transform:`translate(${(dx*.04).toFixed(1)}px,${(dy*.06).toFixed(1)}px) scale(.85) rotate(${(spin*.12).toFixed(0)}deg)`, opacity:1, offset:.18 },
        { transform:`translate(${(dx*.45).toFixed(1)}px,${(dy*.4).toFixed(1)}px) scale(1) rotate(${(spin*.55).toFixed(0)}deg)`, opacity:1, offset:.58 },
        { transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(1) rotate(${end}deg)`, opacity:1 }
      ], { duration: 2300, easing: 'cubic-bezier(.4,0,.85,.6)', fill: 'forwards' });
      anim.onfinish = () => { hill.land(sp); el.remove(); };
    }
    setInterval(() => {
      const el = (performance.now() - t0) / 1000;
      DROPS.forEach((d, k) => {
        while (el >= next[k]){
          if (el - next[k] < 1 && !document.hidden) drop(d.i);
          next[k] += CYCLE;
        }
      });
    }, 120);
  }
  /* ---------- Гринч: только в темноте. Через 0,5 с после выключения света выглядывает из-за трубы, на цыпочках идёт к цифре
     (7, потом 2, 0, 2), тянется к гирлянде над ней и дёргает её — через секунду его бьёт током: рентген со скелетом мерцает,
     молнии, треск. Гирлянда цифры гаснет. Подгоревший и дымящийся, Гринч убегает в трубу и через ~3,5 с возвращается
     к следующей цифре. Санта не пугает его — Гринч грозит ему кулаком; пролетая над погасшей цифрой, Санта чинит
     гирлянду волшебными искрами (и днём тоже). Включили свет — «!», бежит к трубе и ныряет в неё, а через миг выглядывает из-за кучи подарков внизу. ---------- */
  function runGrinch(){
    const lay = svgEl.querySelector('.grLayer'), gr = lay && lay.querySelector('.grinch'), fly = svgEl.querySelector('.sleigh-fly'), fxL = svgEl.querySelector('.dfx');
    if (!gr || !fly || !fxL) return;
    const q = c => gr.querySelector(c), gPos = q('.grPos'), gFlip = q('.grFlip'), gBody = q('.grBody'), bang = q('.grBang'),
          gLB = q('.grLegB'), gLF = q('.grLegF'), gAB = q('.grArmB'), gAF = q('.grArmF'), gsB = q('.gsB'), gsF = q('.gsF'),
          gKB = q('.grShinB'), gKF = q('.grShinF'), gsBk = q('.gsBk'), gsFk = q('.gsFk');
    const ROOF = 21, GS = 1.5, TOP = CTOP + .5, HIDE = ROOF + 45, SV = 'http://www.w3.org/2000/svg';
    const ease = u => u < .5 ? 2*u*u : 1 - Math.pow(-2*u + 2, 2)/2;
    const back = u => 1 + 2.70158*Math.pow(u - 1, 3) + 1.70158*Math.pow(u - 1, 2);
    const tr = (el, v) => el.setAttribute('transform', v);
    const isDark = () => document.body.classList.contains('dark');
    // где сейчас Санта: центр саней и рука с искрами — прямо из CSS-анимации полёта
    function santa(){
      const a = fly.getAnimations ? fly.getAnimations()[0] : null;
      if (!a || a.currentTime == null) return null;
      const t = a.currentTime/1000 - START, c = t < 0 ? 0 : t % CYCLE;
      return { n: t < 0 ? -1 : Math.floor(t/CYCLE), x: fx(c) + 123, hx: fx(c) + 133, hy: fy(c) - 33 };
    }
    const near = (s, x) => !!s && s.x > x - 45 && s.x < x + 175;

    /* ----- искры и пыль ----- */
    const PT = [];
    function part(x, y, o){
      const el = document.createElementNS(SV, o.dust ? 'circle' : 'path');
      if (o.dust){ el.setAttribute('r', 1.6); el.setAttribute('fill', o.c || '#dfe7f0'); } else { el.setAttribute('d', SPARK); el.setAttribute('fill', o.c || '#fff3c4'); }
      el.setAttribute('opacity', 0); fxL.appendChild(el); PT.push({ el, x, y, t: 0, delay: 0, ...o });
    }
    function stream(s, d){                       // дорожка искр от руки Санты к погасшей гирлянде цифры
      for (let k = 0; k < 8; k++) part(s.hx, s.hy, { arc: 1, x1: d.cx + (Math.random() - .5)*12, y1: -3 + (Math.random() - .5)*4,
        delay: k*.045, dur: .45, k: 1.7 + Math.random()*.8, c: k % 2 ? '#fff' : '#ffe08a' });
    }
    function burst(d){                           // вспышка, когда гирлянда снова загорается
      for (let k = 0; k < 12; k++){ const a = k/12*Math.PI*2 + Math.random()*.4, v = 16 + Math.random()*16;
        part(d.cx, -3, { vx: Math.cos(a)*v, vy: Math.sin(a)*v - 8, g: 30, dur: .65 + Math.random()*.3, k: 1.2 + Math.random()*1.1, c: k % 3 ? '#ffe08a' : '#fff' }); }
    }
    function stepParts(dt){
      for (let i = PT.length - 1; i >= 0; i--){
        const p = PT[i]; p.t += dt; const t = p.t - p.delay; if (t < 0) continue;
        const u = t/p.dur; if (u >= 1){ p.el.remove(); PT.splice(i, 1); continue; }
        let x, y, sc, op;
        if (p.arc){ const e = ease(u); x = p.x + (p.x1 - p.x)*e; y = p.y + (p.y1 - p.y)*e - 10*Math.sin(Math.PI*u); sc = p.k*(1 - .35*u); op = Math.min(1, u/.15); }
        else { x = p.x + p.vx*t; y = p.y + p.vy*t + .5*p.g*t*t; sc = p.k*(p.grow ? 1 + p.grow*u : 1 - .6*u); op = (p.dust ? (p.op || .7) : 1)*(1 - u); }
        tr(p.el, `translate(${f2(x)} ${f2(y)}) scale(${sc.toFixed(3)})${p.dust ? '' : ` rotate(${(t*260).toFixed(0)})`}`);
        p.el.setAttribute('opacity', op.toFixed(2));
      }
    }

    /* ----- цифры: up → zap (короткое замыкание) → broken (гирлянда цифры не горит) → fix (Санта чинит) → up ----- */
    const allBulbs = [...svgEl.querySelectorAll('.bulb')].map(el => { const c = el.lastElementChild; return { el, x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), tg: 0 }; });
    const D = DIGS.map(([x, ch, L, R], i) => ({ i, L, R, cx: (L + R)/2, els: [...svgEl.querySelectorAll('.dg' + i)],
      bulbs: allBulbs.filter(b => b.x >= L - 1.5 && b.x <= R + 1.5 && b.y > -10 && b.y < 18), st: 'up', t: 0, lt: 1, tug: 0, hx: R }));
    const dead = (d, f) => d.bulbs.forEach(b => b.el.classList.toggle('dead', typeof f === 'function' ? f() : f));
    function drawDigit(d){
      d.els.forEach(el => {
        el.firstElementChild.setAttribute('opacity', d.lt.toFixed(2));             // ореол
        el.lastElementChild.setAttribute('opacity', (.42 + .58*d.lt).toFixed(2)); // сама цифра тускнеет
      });
      d.bulbs.forEach(b => {                     // Гринч тянет верхнюю нитку на себя — лампочки возле его рук сдвигаются к нему
        if (b.y > 3) return;
        const v = d.tug*Math.max(0, 1 - Math.abs(b.x - d.hx)/14);
        if (v > .01 || b.tg > .01){ b.tg = v; tr(b.el, v > .01 ? `translate(${f2(v*3)} ${f2(v*1.6)})` : ''); }
      });
    }
    function stepDigit(d, dt, s){
      d.t += dt; const t = d.t, over = s && s.x < d.R + 45 && s.x > d.R - 60;
      if (d.st === 'zap'){                        // трещит и гаснет
        if (t < .9){ d.lt = Math.random() < .5 ? .2 : 1; dead(d, () => Math.random() < .55); }
        else { dead(d, true); d.st = 'broken'; d.t = 0; d.lt = .3; d.brokeN = s ? s.n : -1; }
      } else if (d.st === 'broken'){
        if (over && s.n !== d.brokeN){ d.st = 'fix'; d.t = 0; stream(s, d); }     // на следующем пролёте над цифрой Санта чинит её волшебными искрами
      } else if (d.st === 'fix'){
        const v = t - .5;
        if (v >= 0 && !d.burst){ d.burst = 1; burst(d); }
        if (v >= 0 && v < .6){ dead(d, () => Math.random() < .45); d.lt = Math.random() < .5 ? .3 : 1; }
        if (v >= .6){ dead(d, false); d.st = 'up'; d.lt = 1; d.burst = 0; }
      }
    }

    /* ----- молнии и треск ----- */
    let arcEls = [], arcT = 0, smokeT = 0;
    function jag(x0, y0, x1, y1, n, amp){
      let d = `M${f2(x0)} ${f2(y0)}`;
      for (let k = 1; k < n; k++){ const u = k/n; d += ` L${f2(x0 + (x1 - x0)*u + (Math.random() - .5)*amp)} ${f2(y0 + (y1 - y0)*u + (Math.random() - .5)*amp)}`; }
      return d + ` L${f2(x1)} ${f2(y1)}`;
    }
    function arcs(P, d){
      arcEls.forEach(e => e.remove()); arcEls = [];
      if (!P) return;
      const hx = G.x - 12, hy = P.y - 20, lines = [];
      const top = d.bulbs.filter(b => b.y < 3);
      for (let k = 0; k < 3; k++){ const b = top[(Math.random()*top.length) | 0]; if (b) lines.push(jag(hx + (Math.random() - .5)*2, hy + (Math.random() - .5)*2, b.x + b.tg*3, b.y + b.tg*1.6, 5, 3.5)); }
      lines.push(jag(hx, hy, P.x + (Math.random() - .5)*7, P.y - 14 - Math.random()*18, 5, 5));   // разряд по телу
      if (Math.random() < .5) lines.push(jag(P.x, P.y - 2, P.x + (Math.random() - .5)*18, P.y + 1, 4, 3));  // в крышу
      lines.forEach(dd => [['#5fd0ff', 1.7, .55], ['#f2fdff', .6, 1]].forEach(([c, w, o]) => {
        const l = document.createElementNS(SV, 'path'); l.setAttribute('d', dd); l.setAttribute('fill', 'none'); l.setAttribute('stroke', c);
        l.setAttribute('stroke-width', w); l.setAttribute('stroke-linejoin', 'round'); l.setAttribute('opacity', o); fxL.appendChild(l); arcEls.push(l); }));
      if (Math.random() < .6) part(hx + (Math.random() - .5)*4, hy, { vx: (Math.random() - .5)*50, vy: -10 - Math.random()*25, g: 60, dur: .35, k: .8 + Math.random()*.6, c: Math.random() < .5 ? '#bff3ff' : '#fff' });
    }
    function zapSound(){
      if (typeof actx !== 'function' || typeof noiseBuf !== 'function') return;
      try {
        const c = actx(), t0 = c.currentTime + .02, out = c.createGain(); out.gain.value = .225; out.connect(c.destination);   // −50%
        const n = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();     // сухой треск
        n.buffer = noiseBuf(c, 1.6); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = .8;
        g.gain.setValueAtTime(0, t0);
        for (let k = 0; k < 28; k++) g.gain.setValueAtTime(Math.random() < .7 ? .2 + Math.random()*.55 : .02, t0 + k*.05);
        g.gain.setValueAtTime(.0001, t0 + 1.45);
        n.connect(bp); bp.connect(g); g.connect(out); n.start(t0); n.stop(t0 + 1.5);
        const o = c.createOscillator(), lp = c.createBiquadFilter(), og = c.createGain();    // гудение тока
        o.type = 'sawtooth'; o.frequency.setValueAtTime(115, t0); o.frequency.linearRampToValueAtTime(70, t0 + 1.4);
        lp.type = 'lowpass'; lp.frequency.value = 1000;
        og.gain.setValueAtTime(0, t0); og.gain.linearRampToValueAtTime(.16, t0 + .03); og.gain.setValueAtTime(.16, t0 + 1.2); og.gain.linearRampToValueAtTime(0, t0 + 1.45);
        o.connect(lp); lp.connect(og); og.connect(out); o.start(t0); o.stop(t0 + 1.5);
      } catch (e){}
    }

    /* ----- Гринч ----- */
    // включили свет: Гринч просто появляется из-за кучи подарков внизу (gifts.js) и ворует
    const appearAtHill = () => setTimeout(() => { const gh = window.grinchHill; if (gh && !isDark() && gh.aim()) gh.landed(); }, 500);
    const G = { st: 'off', t: 0, x: CX, face: 1, wait: 0, goal: 0, tgt: null, walkT: 0, dx: CX, dy: HIDE, sx: CX, sy: HIDE, burnt: false };
    const go = st => { G.st = st; G.t = 0; G.sx = G.dx; G.sy = G.dy; };
    const CALM = new Set(['pick', 'walk', 'dance', 'pace', 'fist']);
    const RUNAWAY = new Set(['off', 'flee', 'run', 'climb', 'dive', 'zap', 'fried']);   // удар током свет не прерывает
    const target = () => { for (let i = 3; i >= 0; i--) if (D[i].st === 'up') return D[i]; return null; };   // 7, потом 2, 0, 2
    const stepTo = (v, dt) => { const dir = Math.sign(G.goal - G.x), m = v*dt; G.face = dir < 0 ? 1 : -1; G.walkT += dt;
      if (Math.abs(G.goal - G.x) <= m){ G.x = G.goal; return true; } G.x += dir*m; return false; };
    const XR = [[.04, .17], [.3, .44], [.6, .7], [.86, 1.02], [1.16, 1.26]];          // когда виден скелет
    const tugAmt = t => { const y = k => Math.max(0, 1 - Math.abs(t - k)/.14); return Math.min(1, t/.12)*(.3 + .7*Math.max(y(.3), y(.72))); };
    function update(dt, s){
      const dk = isDark();
      if (G.st === 'off'){
        if (!dk){ G.wait = 0; return; }
        G.wait += dt; if (G.wait < .5) return;
        G.x = CX; go('emerge');
      }
      if (!dk && !RUNAWAY.has(G.st)){ if (G.st === 'emerge' && G.t < 1.3){ G.wait = 0; go('off'); appearAtHill(); } else go('flee'); }   // ещё за трубой — просто прячется
      else if (dk && CALM.has(G.st) && G.st !== 'fist' && s && s.n !== G.shook && near(s, G.x + 40)){ G.shook = s.n; go('fist'); }   // не прячется — грозит Санте кулаком
      G.t += dt; const t = G.t;
      switch (G.st){
        case 'emerge': if (t >= 1.75){ G.x = CX + 14; go('pick'); } break;
        case 'pick': { const d = target(); if (d){ G.tgt = d; G.goal = d.R + 6; go('walk'); } else go('dance'); break; }   // встаёт справа от цифры
        case 'walk': if (!G.tgt || G.tgt.st !== 'up') go('pick'); else if (stepTo(26, dt)) go('reach'); break;
        case 'reach': G.face = 1; G.tgt.hx = G.x - 12; if (t >= .35) go('tug'); break;   // приседает, тянется и хватает верхнюю нитку гирлянды над цифрой
        case 'tug': G.tgt.tug = tugAmt(t);                                   // дёргает два раза — и через секунду его бьёт током
          if (t >= 1.0){ G.tgt.st = 'zap'; G.tgt.t = 0; G.burnt = true; zapSound(); go('zap'); } break;
        case 'zap': if (t >= 1.4){ arcs(null); go('fried'); } break;
        case 'fried': if (t >= .75){ G.goal = CX + 9; go('run'); } break;  // подгоревший, дымится — бежит к трубе
        case 'dance': if (t >= 2.0){ G.goal = G.x; go('pace'); } break;
        case 'pace': if (target()) go('pick'); else if (stepTo(11.7, dt)) G.goal = 100 + Math.random()*110; break;
        case 'fist': if (t >= 1.2 && !(s && near(s, G.x + 40))) go('pick'); break;
        case 'flee': if (t >= .4){ G.goal = CX + 9; go('run'); } break;
        case 'run': if (stepTo(G.burnt ? 80 : 110, dt)) go('climb'); break;
        case 'climb': if (t >= .3){ G.x = CX; go('dive'); } break;
        case 'dive': if (t >= .45){ G.wait = G.burnt && isDark() ? -3 : 0; G.burnt = false; if (!isDark()) appearAtHill(); go('off'); } break;
      }
      D.forEach(d => { if (G.st !== 'tug' || d !== G.tgt) d.tug = 0; });
    }
    function pose(){
      const t = G.t, P = { x: G.x, y: ROOF, face: G.face, sq: 1, bob: 0, lean: 0, lf: 0, lb: 0, kf: 0, kb: 0, af: 25, ab: 15, inC: 0, bang: 0 };
      // шаг: нога идёт вперёд — колено сгибается (голень отстаёт), подпрыгивание по гладкой кривой, без изломов
      const cyc = (per, a) => { const p = G.walkT*2*Math.PI/per, w = Math.sin(p), c = Math.cos(p);
        P.lf = a*w; P.lb = -a*w; P.kf = -1.3*a*Math.max(0, c); P.kb = -1.3*a*Math.max(0, -c); return [w, c*c]; };
      const j = () => Math.random() - .5;
      switch (G.st){
        case 'emerge':
          // сидит на корточках за трубой → высовывается справа, оглядывается → выпрямляется и выходит
          P.inC = 1; P.face = -1;
          if (t < .35){ Object.assign(P, { x: CX + 1, sq: .42, af: 40, ab: 30, bob: .15*Math.sin(t*9) }); }
          else if (t < 1.3){ const u = ease(Math.min(1, (t - .35)/.4)); Object.assign(P, { x: CX + 1 + 6*u, sq: .42 + .06*u, lean: 16*u, af: 40 + 50*u, ab: 30 + 40*u,
              face: t > .8 && t < 1.05 ? 1 : -1, bob: -.25*Math.sin(t*7)**2 }); }                     // выглянул, оглядывается
          else { const u = ease(Math.min(1, (t - 1.3)/.45)), sn = Math.sin(u*Math.PI); Object.assign(P, { x: CX + 7 + 7*u, sq: .48 + .52*u, lean: 16*(1 - u) + 9*u, af: 90 - 18*u, ab: 70 - 12*u, lf: 18*sn, lb: -14*sn, kf: -10*sn, kb: -22*sn }); }
          break;
        case 'walk': case 'pace': {                // крадётся на цыпочках: сгорбился, руки с длинными пальцами впереди
          const [w, c] = cyc(.54, 26); Object.assign(P, { af: 72 + 10*w, ab: 58 - 10*w, bob: -1.3*c, sq: .93, lean: 9 });
          if (G.st === 'pace'){ const r = Math.sin(t*20); P.af = 55 + 14*r; P.ab = 45 - 14*r; }
          break; }
        case 'reach': { const u = ease(Math.min(1, t/.35)); Object.assign(P, { af: 25 + 35*u, ab: 15 + 40*u, lean: 30*u, sq: 1 - .2*u, lf: -12*u, lb: 10*u, kf: 14*u, kb: -10*u }); break; }
        case 'tug': { const k = G.tgt ? G.tgt.tug : 0; Object.assign(P, { af: 60 + 55*k, ab: 55 + 55*k, lean: 30 - 26*k, sq: .8 + .18*k, lf: -12 + 4*k, lb: 10 - 16*k, kf: 14 - 10*k, kb: -10 + 6*k, y: ROOF - .6*k }); break; }
        case 'zap': Object.assign(P, { x: G.x + j()*1.4, y: ROOF - .8 + j()*1.4, af: 64 + j()*16, ab: 58 + j()*16, lf: -8 + j()*30, lb: 8 + j()*30, sq: .86 + j()*.07, lean: 24 + j()*8,   // трясёт, руки не отпускают гирлянду
            xr: XR.some(([a, b]) => t >= a && t < b), zap: 1 }); break;
        case 'fried': { const u = Math.min(1, t/.3); Object.assign(P, { af: 168 - 60*u, ab: 160 - 60*u, sq: .95, lean: 5, bob: .5*Math.sin(t*45)*(1 - t/.75) }); break; }
        case 'dance': { const p = t*2*Math.PI/.5, w = Math.sin(p); P.y = ROOF - 3*Math.abs(w); P.lf = 25*w; P.lb = -25*w; P.af = 150 + 20*w; P.ab = 140 - 20*w; P.face = Math.sin(t*Math.PI*1.5) > 0 ? 1 : -1; break; }
        case 'fist': { const r = Math.sin(t*24), s = santa(); P.face = s && s.x > G.x ? -1 : 1; P.af = 150 + 22*r; P.ab = -15; P.y = ROOF - 1.6*Math.abs(Math.sin(t*9)); P.lean = 6; break; }   // грозит кулаком вслед
        case 'flee': { const u = Math.min(1, t/.4); P.y = G.sy + (ROOF - G.sy)*ease(Math.min(1, u*2)) - 8*Math.sin(Math.PI*u); P.af = 165; P.ab = 160; P.lf = 25; P.lb = -25; P.bang = 1; break; }
        case 'run': { const [w, c] = cyc(.22, 42); Object.assign(P, { af: 130 + 35*w, ab: 120 - 35*w, bob: -1.6*c, lean: 14, bang: t < .35 && !G.burnt ? 1 : 0 }); break; }
        case 'climb': { const u = Math.min(1, t/.3); P.x = G.sx + (CX - G.sx)*u; P.y = ROOF + (TOP - ROOF)*ease(u) - 6*Math.sin(Math.PI*u); P.af = 165; P.ab = 160; P.lf = 20; P.lb = -20; break; }
        case 'dive': { const u = Math.min(1, t/.45); P.x = CX; P.y = G.sy - 4*Math.sin(Math.PI*Math.min(1, u*2.2)) + (u > .4 ? 40*Math.pow((u - .4)/.6, 1.6) : 0); P.af = 172; P.ab = 168; P.lf = 6; P.lb = -6; P.inC = 1; break; }
      }
      return P;
    }

    // мультяшный шлейф за убегающим Гринчем: линии скорости и снежная пыль из-под башмаков, быстро тают
    let trailT = 0, puffN = 0;
    function trail(P){
      const b = P.face, x0 = P.x + b*3.5;
      [[-8, 11], [-15, 17], [-23, 10]].forEach(([dy, L], k) => {
        const l = document.createElementNS(SV, 'path'), y = P.y + dy + (Math.random() - .5)*1.5, len = L*(.7 + Math.random()*.5);
        l.setAttribute('d', `M${f2(x0)} ${f2(y)}h${f2(b*len)}`); l.setAttribute('stroke', '#fff'); l.setAttribute('stroke-width', k === 1 ? 1.5 : 1.1);
        l.setAttribute('stroke-linecap', 'round'); l.setAttribute('opacity', 0); fxL.appendChild(l);
        if (l.animate) l.animate([{ opacity: .85, transform: 'translateX(0)' }, { opacity: 0, transform: `translateX(${b*4}px)` }], { duration: 320, easing: 'ease-out' }).onfinish = () => l.remove();
        else setTimeout(() => l.remove(), 320);
      });
      if (puffN++ % 2 === 0) part(P.x + b*2, P.y - .6, { dust: 1, vx: b*(10 + Math.random()*8), vy: -5 - Math.random()*5, g: 18, dur: .4, k: .55 + Math.random()*.4 });
    }

    let last = performance.now(), shown = false, inC = false, bangOn = false, xrOn = false, frOn = false;
    /* плавность: при смене состояния поза 0,2 с перетекает из прежней в новую, разворот — «переворот» за ~0,17 с */
    const PK = ['x', 'y', 'sq', 'bob', 'lean', 'lf', 'lb', 'kf', 'kb', 'af', 'ab'];
    let R = null, snap = null, blendT = 1, lastSt = '', flipV = -1;
    const easeO = u => 1 - (1 - u)*(1 - u)*(1 - u);
    const zapEl = q('.grZap');
    (function frame(now){
      requestAnimationFrame(frame);
      const dt = Math.min(.1, Math.max(0, (now - last)/1000)); last = now;
      const s = santa();
      update(dt, s);
      D.forEach(d => { stepDigit(d, dt, s); drawDigit(d); });
      stepParts(dt);
      if (G.st === 'off'){ if (shown){ gr.setAttribute('visibility', 'hidden'); shown = false; gr.classList.remove('xray', 'fried'); xrOn = frOn = false; zapEl.setAttribute('opacity', 0); } return; }
      const P = pose();
      if (!shown){ gr.setAttribute('visibility', 'visible'); shown = true; R = null; }
      if (!R){ R = {}; PK.forEach(k => R[k] = P[k]); flipV = P.face; lastSt = G.st; blendT = 1; }
      if (G.st !== lastSt){ lastSt = G.st; snap = { ...R }; blendT = 0; }
      blendT = Math.min(1, blendT + dt/.2);
      const bw = easeO(blendT);
      PK.forEach(k => R[k] = blendT < 1 ? snap[k] + (P[k] - snap[k])*bw : P[k]);
      flipV += Math.max(-dt*12, Math.min(dt*12, P.face - flipV));
      const fv = Math.abs(flipV) < .12 ? Math.sign(flipV || P.face)*.12 : flipV;
      Object.assign(P, R); G.dx = P.x; G.dy = P.y;
      if (G.st === 'run'){ trailT += dt; if (trailT >= .04){ trailT = 0; trail(P); } }
      tr(gPos, `translate(${f2(P.x)} ${f2(P.y)})`);
      tr(gFlip, `scale(${f2(fv*GS)} ${GS})`);
      tr(gBody, `translate(0 ${f2(P.bob)}) rotate(${f2(-P.lean)}) scale(1 ${P.sq.toFixed(3)})`);
      const lb = `rotate(${P.lb.toFixed(1)} .9 -8.2)`, lf = `rotate(${P.lf.toFixed(1)} -1.4 -8.2)`;
      tr(gLB, lb); tr(gsB, lb); tr(gLF, lf); tr(gsF, lf);           // ореол башмаков идёт вместе с ногами
      const kb = `rotate(${P.kb.toFixed(1)} 1.1 -5.2)`, kf = `rotate(${P.kf.toFixed(1)} -1.55 -5.2)`;
      tr(gKB, kb); tr(gsBk, kb); tr(gKF, kf); tr(gsFk, kf);
      tr(gAB, `rotate(${P.ab.toFixed(1)} 1 -14.6)`); tr(gAF, `rotate(${P.af.toFixed(1)} -.6 -14.8)`);
      if (!!P.inC !== inC){ inC = !!P.inC; lay.classList.toggle('inChim', inC); }
      if (!!P.bang !== bangOn){ bangOn = !!P.bang; bang.setAttribute('opacity', bangOn ? 1 : 0); }
      // удар током: рентген мерцает, вокруг синяя вспышка и молнии; потом подгоревший Гринч дымится
      if (!!P.xr !== xrOn){ xrOn = !!P.xr; gr.classList.toggle('xray', xrOn); }
      const fr = G.burnt && !P.xr && G.st !== 'zap';
      if (fr !== frOn){ frOn = fr; gr.classList.toggle('fried', fr); }
      zapEl.setAttribute('opacity', P.zap ? (P.xr ? .95 : .2 + .25*Math.random()).toFixed(2) : 0);
      if (P.zap){ arcT += dt; if (arcT >= .045){ arcT = 0; arcs(P, G.tgt); } }
      if (G.burnt && (G.st === 'fried' || G.st === 'run' || G.st === 'climb')){ smokeT += dt; if (smokeT >= .09){ smokeT = 0;
        part(P.x + (Math.random() - .5)*7, P.y - 33 + (Math.random() - .5)*4, { dust: 1, vx: (Math.random() - .5)*6, vy: -10 - Math.random()*8, g: -4, dur: .9 + Math.random()*.4, k: .7 + Math.random()*.5, grow: 1.6, op: .55, c: '#7d848c' }); } }
    })(performance.now());
  }
  /* ночью одна случайная буква GROUP раз в 5 с то мигает, то «коротит» с искрами */
  function runGroup(){
    const txt = svgEl.querySelector('.grpLit'), sp = svgEl.querySelector('.grpSpark');
    if (!txt || !txt.animate) return;
    setInterval(() => {
      if (!document.body.classList.contains('dark') || document.hidden) return;
      const i = Math.floor(Math.random()*5), ts = txt.querySelector('.gl'+i), short = Math.random() < .5;
      const k = short ? [1,.08,1,.04,.9,.12,1,.06,.7,1] : [1,.3,1,.2,1];
      ts.animate(k.map(v => ({ fillOpacity: v })), { duration: short ? 1100 : 650, easing: 'linear' });
      if (!short) return;
      let r; try{ r = txt.getExtentOfChar(i); }catch(e){ return; }
      const x = r.x + r.width/2, y = r.y + r.height*.35;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = [0,1,2,3,4].map(j => { const a = -2.6 + j*1.3 + Math.random()*.4, L = 2.4 + Math.random()*2.4;
        return `<path d="M${x.toFixed(2)} ${y.toFixed(2)}l${(Math.cos(a)*L).toFixed(2)} ${(Math.sin(a)*L).toFixed(2)}" stroke="${j%2 ? '#fff' : '#ffe27a'}" stroke-width=".45" stroke-linecap="round"/>`; }).join('')
        + `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.6" fill="#fff3b0" opacity=".8"/>`;
      sp.appendChild(g);
      g.animate([{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 120 }).onfinish = () => g.remove();
      setTimeout(() => g.remove(), 900);
    }, 5000);
  }
  function startScene(){ runLights(); runDrops(); runGrinch(); runGroup(); }
  if (sceneEl){
    if (sceneEl.classList.contains('on')) startScene();
    else { const mo = new MutationObserver(() => { if (sceneEl.classList.contains('on')){ mo.disconnect(); startScene(); } }); mo.observe(sceneEl, {attributes:true, attributeFilter:['class']}); }
  }
})();
