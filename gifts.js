/* Снежный склон с подарками в конце зелёной части.
   Три слоя снега (задний сугроб → средний → передний) с объёмом: светлые макушки, голубые тени во впадинах,
   кромка-«губа», искорки. Подарки стоят в два ряда, их силуэты поднимаются выше заднего сугроба,
   на крышках — снежные шапки. ~60% оранжевые, остальные зелёные и красные. */
(function(){
  const host = document.getElementById('gifts');
  if (!host) return;
  const f = v => (+v).toFixed(1);
  const G = {
    orange:['#ffa64d','#e8631a'], deep:['#ff8a2a','#c94a00'], light:['#ffc98a','#ff8a2a'],
    green:['#3aa35d','#145a2e'], red:['#ff5a5a','#c41e2a']
  };
  const RIB = {white:'#ffffff', gold:'#f6c94c', orange:'#ff7a1a', green:'#1f7a3a', red:'#d62828'};
  let defs = '<defs>';
  for (const [k,[a,b]] of Object.entries(G))
    defs += `<linearGradient id="g_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  defs += `<pattern id="g_stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#fff"/><rect width="6" height="12" fill="#ff8a2a"/></pattern>`;
  defs += `<pattern id="g_dots" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#2e9a52"/><circle cx="5" cy="5" r="1.8" fill="#fff" opacity=".85"/></pattern>`;
  defs += `<linearGradient id="g_shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>`;
  defs += `<radialGradient id="g_soft" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  defs += `<linearGradient id="g_ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d5f8a" stop-opacity="0"/><stop offset="1" stop-color="#3d5f8a" stop-opacity=".38"/></linearGradient>`;
  // снег
  defs += `<linearGradient id="h_back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7fbff"/><stop offset=".35" stop-color="#e2eef8"/><stop offset="1" stop-color="#c6dbee"/></linearGradient>`;
  defs += `<linearGradient id="h_mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#edf5fb"/><stop offset="1" stop-color="#d3e4f2"/></linearGradient>`;
  defs += `<linearGradient id="h_front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3f8fc"/><stop offset="1" stop-color="#eef6fc"/></linearGradient>`;
  defs += `<radialGradient id="h_hi" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>`;
  defs += `<radialGradient id="h_dip" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8fb0d2" stop-opacity=".55"/><stop offset="1" stop-color="#8fb0d2" stop-opacity="0"/></radialGradient>`;
  defs += `<linearGradient id="h_cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3eef8"/></linearGradient>`;
  // «выключенный свет»: тот же приём, что у здания, только чуть светлее (лунный свет)
  defs += `<filter id="hNight" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 0 0 0 .02  0 .34 0 0 .03  0 0 .45 0 .07  0 0 0 1 0"/></filter>`;
  defs += '</defs>';
  const fillOf = c => c==='stripes' ? 'url(#g_stripes)' : c==='dots' ? 'url(#g_dots)' : `url(#g_${c})`;
  const wrap = (x, inner) => `<g class="gift" style="animation-delay:${(-(Math.abs(x)*7%53)/10).toFixed(1)}s">${inner}</g>`;

  function bow(cx, y, k, r){
    return `<g transform="translate(${f(cx)} ${f(y)}) scale(${k.toFixed(2)})">
      <path d="M0 0 C-6 -14 -22 -14 -18 -4 C-15 2 -4 1 0 0Z" fill="${r}" stroke="#000" stroke-opacity=".12"/>
      <path d="M0 0 C6 -14 22 -14 18 -4 C15 2 4 1 0 0Z" fill="${r}" stroke="#000" stroke-opacity=".12"/>
      <path d="M-2 1 L-9 12 L-5 12 L0 4Z M2 1 L9 12 L5 12 L0 4Z" fill="${r}"/>
      <circle cx="0" cy="0" r="3.6" fill="${r}" stroke="#000" stroke-opacity=".15"/></g>`;
  }

  /* снежная шапка на крышке: бугорки сверху, подтёки снизу, голубая тень под ней */
  function cap(x0, x1, y, k){
    const w = x1 - x0, n = Math.max(2, Math.round(w/11));
    let d = `M${f(x0-1.5)} ${f(y+1.2)} Q${f(x0-2.2)} ${f(y-2.4*k)} ${f(x0+3)} ${f(y-2.8*k)}`;
    for (let i=1;i<=n;i++){
      const xa = x0 + 3 + (w-6)*i/n, xm = x0 + 3 + (w-6)*(i-0.5)/n, hh = (2.2 + ((i*7 + Math.round(Math.abs(x0)))%4)*0.75)*k;
      d += ` Q${f(xm)} ${f(y-2.8*k-hh*1.6)} ${f(xa)} ${f(y-2.8*k)}`;
    }
    d += ` Q${f(x1+2.2)} ${f(y-2.4*k)} ${f(x1+1.5)} ${f(y+1.2)}`;
    const d1 = x0 + w*0.74, d2 = x0 + w*0.28;
    d += ` L${f(d1+3)} ${f(y+1.2)} Q${f(d1+2.2)} ${f(y+5.2*k)} ${f(d1)} ${f(y+5.2*k)} Q${f(d1-2.2)} ${f(y+5.2*k)} ${f(d1-3)} ${f(y+1.2)}`;
    d += ` L${f(d2+2.4)} ${f(y+1.2)} Q${f(d2+1.6)} ${f(y+3.8*k)} ${f(d2)} ${f(y+3.8*k)} Q${f(d2-1.6)} ${f(y+3.8*k)} ${f(d2-2.4)} ${f(y+1.2)}Z`;
    return `<path d="${d}" fill="#9dbad6" opacity=".55" transform="translate(.6 1.3)"/><path d="${d}" fill="url(#h_cap)"/>`;
  }

  /* классическая коробка с крышкой (плоская — при малой высоте) */
  function box(x, base, w, h, col, rib, withBow=true, jack=false){
    const lid = h < 30 ? Math.max(6, Math.round(h*0.32)) : Math.max(8, Math.round(h*0.17)), top = base-h;
    const lidFill = col==='stripes' ? 'url(#g_orange)' : col==='dots' ? 'url(#g_green)' : `url(#g_${col})`;
    const r = RIB[rib], rw = Math.max(5, w*0.13), cx = x + w/2;
    let s = '';
    s += `<rect x="${x}" y="${top+lid}" width="${w}" height="${h-lid}" fill="${fillOf(col)}"/>`;
    s += `<rect x="${x}" y="${top+lid}" width="${w}" height="${h-lid}" fill="url(#g_shade)"/>`;
    s += `<rect x="${f(cx-rw/2)}" y="${top+lid}" width="${f(rw)}" height="${h-lid}" fill="${r}"/>`;
    if (h < 30) s += `<rect x="${x}" y="${f(top+lid+(h-lid)/2-rw/4)}" width="${w}" height="${f(rw/2)}" fill="${r}"/>`;
    s += `<rect x="${x}" y="${base-12}" width="${w}" height="12" fill="url(#g_ao)"/>`;
    if (jack) s += jackInBox(cx, top);
    s += '<g class="lid">';
    s += `<rect x="${x-3}" y="${top}" width="${w+6}" height="${lid}" rx="2" fill="${lidFill}"/>`;
    s += `<rect x="${x-3}" y="${top}" width="${w+6}" height="${lid/2}" rx="2" fill="#fff" opacity=".22"/>`;
    s += `<rect x="${x-3}" y="${top+lid-2}" width="${w+6}" height="2" fill="#000" opacity=".14"/>`;
    s += `<rect x="${f(cx-rw/2)}" y="${top}" width="${f(rw)}" height="${lid}" fill="${r}"/>`;
    s += cap(x-3, x+w+3, top, Math.min(1.1, Math.max(0.7, w/50)));
    if (withBow) s += bow(cx, top, Math.min(1.25, Math.max(0.55, w/60)), r);
    s += '</g>';
    return wrap(x, s);
  }

  /* подарок с приколом: под крышкой — боксёрская перчатка на пружине (прячется, пока коробка закрыта) */
  let jk = 0;
  function jackInBox(cx, top){
    const id = 'jk' + (jk++), H = 40;
    let coil = 'M0 0';
    for (let i=1; i<=10; i++) coil += ` L${i%2 ? 5.5 : -5.5} ${f(-H*i/10.5)}`;
    coil += ` L0 ${-H}`;
    const glove = `<g class="glove"><g transform="translate(0 ${-H-13}) scale(1.3)">
      <rect x="-7.5" y="5" width="15" height="9" rx="2" fill="#f4f1ea"/><rect x="-7.5" y="8.4" width="15" height="2" style="fill:var(--gc,#d62828)"/>
      <path d="M-10.5 5.5 C-14 -4 -12.5 -16.5 -2 -18.5 C9 -20.5 14.5 -11 12.5 -1 C11.6 3.6 9.2 5.8 7.5 5.8Z" style="fill:var(--gc,#e0262b);stroke:var(--gk,#8a0f14)" stroke-width=".8"/>
      <path d="M-10.8 -1 C-16.4 -2.6 -16.6 -11.4 -11.2 -12.2 C-9.4 -9.4 -9.2 -5 -7.6 -1.4Z" style="fill:var(--gd,#b8161d);stroke:var(--gk,#8a0f14)" stroke-width=".8"/>
      <path d="M-4 -15.5 C2 -17.4 8 -15 9.4 -9" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".45"/>
      <path d="M-2 4.6 L-2 -1.5 M2.4 4.6 L2.4 -1.5" style="stroke:var(--gk,#8a0f14)" stroke-width=".7" opacity=".6"/></g></g>`;
    return `<clipPath id="${id}"><rect x="-70" y="-140" width="140" height="140"/></clipPath>
      <g class="jack" transform="translate(${f(cx)} ${f(top)})" clip-path="url(#${id})">
        <g class="spring"><path d="${coil}" fill="none" stroke="#5f666e" stroke-width="2.8" stroke-linejoin="round"/><path d="${coil}" fill="none" stroke="#dfe3e7" stroke-width="1" stroke-linejoin="round"/></g>
        ${glove}
      </g>`;
  }

  /* упакованная картина: плоская, стоит под наклоном, уголки-защиты, бечёвка крест-накрест, бирка */
  function painting(x, base, w, h, col, rib, tilt){
    const r = RIB[rib], top = base-h, cx = x+w/2;
    let s = `<g transform="rotate(${tilt} ${cx} ${base})">`;
    s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="1.5" fill="${fillOf(col)}"/>`;
    s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="1.5" fill="url(#g_shade)"/>`;
    s += `<rect x="${x+4}" y="${top+4}" width="${w-8}" height="${h-8}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.2"/>`;
    s += `<path d="M${f(x+w*0.15)} ${f(top+h*0.18)} L${f(x+w*0.85)} ${f(top+h*0.62)} M${f(x+w*0.22)} ${f(top+h*0.7)} L${f(x+w*0.8)} ${f(top+h*0.3)}" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>`;
    for (const [px,py,sx,sy] of [[x,top,1,1],[x+w,top,-1,1],[x,base,1,-1],[x+w,base,-1,-1]])
      s += `<path d="M${px} ${py} l${11*sx} 0 l${-11*sx} ${11*sy}Z" fill="#f3e2c0"/>`;
    s += `<rect x="${cx-2.5}" y="${top}" width="5" height="${h}" fill="${r}"/>`;
    s += `<rect x="${x}" y="${f(top+h*0.45)}" width="${w}" height="5" fill="${r}"/>`;
    s += `<rect x="${x}" y="${base-12}" width="${w}" height="12" fill="url(#g_ao)"/>`;
    s += cap(x, x+w, top, 0.8);
    s += `<g class="lid">${bow(cx, top+h*0.45+2.5, Math.min(0.9, w/60), r)}</g>`;
    s += `<path d="M${x+w-6} ${f(top+h*0.45+5)} q4 10 -4 16" stroke="#fff" stroke-width=".8" fill="none"/><rect x="${x+w-14}" y="${f(top+h*0.45+20)}" width="10" height="7" rx="1" fill="#fff8e6" transform="rotate(-12 ${x+w-9} ${f(top+h*0.45+23)})"/>`;
    s += '</g>';
    return wrap(x, s);
  }

  /* мягкая упаковка — мешочек, перевязанный лентой, с пышным верхом */
  function softBag(x, base, w, h, col, rib){
    const r = RIB[rib], cx = x+w/2, top = base-h, neck = base-h*0.74;
    const body = `M${x+5} ${base} C${x-4} ${f(base-h*0.42)} ${f(cx-w*0.3)} ${f(neck+3)} ${f(cx-w*0.12)} ${f(neck)} L${f(cx+w*0.12)} ${f(neck)} C${f(cx+w*0.3)} ${f(neck+3)} ${x+w+4} ${f(base-h*0.42)} ${x+w-5} ${base} Z`;
    const tuft = `M${f(cx-w*0.12)} ${f(neck)} L${f(cx-w*0.32)} ${top+5} L${f(cx-w*0.18)} ${top+1} L${f(cx-w*0.06)} ${top+6} L${f(cx+w*0.05)} ${top} L${f(cx+w*0.16)} ${top+5} L${f(cx+w*0.3)} ${top+2} L${f(cx+w*0.12)} ${f(neck)}Z`;
    let s = '';
    s += `<path d="${body}" fill="${fillOf(col)}"/><path d="${body}" fill="url(#g_soft)"/>`;
    s += `<path d="M${f(cx-w*0.2)} ${f(base-h*0.5)} q4 10 2 22 M${f(cx+w*0.12)} ${f(base-h*0.55)} q-3 12 1 24 M${f(cx+w*0.3)} ${f(base-h*0.35)} q-2 8 0 16" stroke="#000" stroke-opacity=".12" stroke-width="1" fill="none"/>`;
    s += `<path d="${tuft}" fill="${fillOf(col)}"/><path d="${tuft}" fill="#fff" opacity=".18"/>`;
    s += `<rect x="${f(cx-w*0.16)}" y="${f(neck-2)}" width="${f(w*0.32)}" height="4.5" rx="2" fill="${r}"/>`;
    s += `<g class="lid">${bow(cx, neck, Math.min(0.8, w/70), r)}</g>`;
    return wrap(x, s);
  }

  /* круглая шляпная коробка */
  function hatBox(x, base, w, h, col, rib){
    const r = RIB[rib], cx = x+w/2, ry = w*0.16, top = base-h;
    const side = `M${x} ${f(top+ry)} L${x} ${f(base-ry)} A${w/2} ${f(ry)} 0 0 0 ${x+w} ${f(base-ry)} L${x+w} ${f(top+ry)}Z`;
    const lid = `M${x-2} ${f(top+ry)} L${x-2} ${f(top+ry+9)} A${w/2+2} ${f(ry)} 0 0 0 ${x+w+2} ${f(top+ry+9)} L${x+w+2} ${f(top+ry)}Z`;
    let s = '';
    s += `<path d="${side}" fill="${fillOf(col)}"/><path d="${side}" fill="url(#g_shade)"/>`;
    s += `<rect x="${cx-3}" y="${f(top+ry)}" width="6" height="${f(h-ry)}" fill="${r}"/>`;
    s += '<g class="lid">';
    s += `<path d="${lid}" fill="${fillOf(col)}"/><path d="${lid}" fill="#000" opacity=".1"/>`;
    s += `<ellipse cx="${cx}" cy="${f(top+ry)}" rx="${w/2+2}" ry="${f(ry)}" fill="${fillOf(col)}"/><ellipse cx="${cx}" cy="${f(top+ry)}" rx="${w/2+2}" ry="${f(ry)}" fill="#fff" opacity=".2"/>`;
    s += `<rect x="${cx-3}" y="${f(top+ry)}" width="6" height="9" fill="${r}"/>`;
    s += cap(x-1, x+w+1, top+ry*0.7, 0.85);
    s += `<path d="M${cx-3} ${top} L${cx+3} ${top} L${cx+3} ${f(top+ry*2)} L${cx-3} ${f(top+ry*2)}Z" fill="${r}" opacity=".9"/>`;
    s += bow(cx, top+ry, Math.min(1, w/60), r);
    s += '</g>';
    return wrap(x, s);
  }

  /* ---------- снег: каждый сугроб — несколько перекрывающихся «холмиков» ----------
     контур = нижняя огибающая куполов; объём дают голубые тени справа-снизу от вершин,
     белые блики слева-сверху, складки между холмиками и светлая кромка с тенью под ней */
  const domeY = ([cx,py,rx,ry], x) => { const t = (x-cx)/rx; return Math.abs(t) >= 1 ? Infinity : py + ry*(1 - Math.sqrt(1 - t*t)); };
  function contourPts(domes){
    const pts = [];
    for (let x=-6; x<=466; x+=3){ let y = Infinity; for (const d of domes) y = Math.min(y, domeY(d, x)); pts.push([x, isFinite(y) ? y : 200]); }
    return pts;
  }
  let uid = 0, gs = 314;
  const gr = () => { gs = (gs*9301+49297)%233280; return gs/233280; };
  // мелкая «крупка» снега
  const grain = (y0, y1, n) => { let g = ''; for (let i=0;i<n;i++) g += `<circle cx="${f(gr()*460)}" cy="${f(y0 + gr()*(y1-y0))}" r="${(0.5+gr()*0.7).toFixed(2)}" fill="${gr()<.5?'#bcd3ea':'#ffffff'}" opacity=".85"/>`; return g; };
  function snowBank(domes, grad, opt = {}){
    const pts = contourPts(domes), id = 'sb' + (uid++);
    const top = 'M' + pts.map(([x,y]) => `${x} ${f(y)}`).join(' L');
    const shape = top + ' L466 200 L-6 200Z';
    let s = `<clipPath id="${id}"><path d="${shape}"/></clipPath>`;
    s += `<path d="${shape}" fill="url(#${grad})"/>`;
    s += `<g clip-path="url(#${id})">`;
    // тени справа-снизу от каждой вершины и блики слева-сверху
    for (const [cx,py,rx,ry] of domes){
      s += `<ellipse cx="${f(cx+rx*0.42)}" cy="${f(py+ry*0.95)}" rx="${f(rx*0.62)}" ry="${f(ry*0.75)}" fill="url(#h_dip)"/>`;
      s += `<ellipse cx="${f(cx-rx*0.22)}" cy="${f(py+ry*0.22)}" rx="${f(rx*0.5)}" ry="${f(ry*0.32)}" fill="url(#h_hi)"/>`;
    }
    // складки: левый край следующего холмика уходит вниз внутрь соседнего
    for (let i=1;i<pts.length-1;i++){
      const [x,y] = pts[i];
      if (y > pts[i-1][1] && y >= pts[i+1][1] && y < 199){
        const d = domes.filter(dm => Math.abs(x-dm[0]) < dm[2]).sort((a,b) => a[0]-b[0]).pop();
        if (!d) continue;
        const cr = []; for (let xx=x; xx>=Math.max(x-22, d[0]-d[2]+1); xx-=2){ const yy = domeY(d, xx); if (isFinite(yy)) cr.push(`${xx} ${f(yy)}`); }
        if (cr.length > 2) s += `<path d="M${cr.join(' L')}" fill="none" stroke="#9fbcd8" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`;
      }
    }
    if (opt.inner) s += opt.inner;
    s += '</g>';
    // кромка: тень под ней и светлая линия по верху
    s += `<path d="${top}" fill="none" stroke="#a9c4de" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".45" transform="translate(0 2.4)"/>`;
    s += `<path d="${top}" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    return { svg: s, id };
  }
  // падающие тени подарков (свет слева-сверху) на снег позади них
  const castShadows = list => `<g filter="url(#h_blur)" fill="#6f93bb" opacity=".42">${list.map(([x,top,w,h]) => `<rect x="${f(x+6)}" y="${f(top+5)}" width="${f(w)}" height="${f(h)}" rx="3"/>`).join('')}</g>`;

  const BACK = [
    { fn: box,      a: [6, 152, 44, 66, 'orange', 'green'] },
    { fn: painting, a: [58, 152, 36, 86, 'red', 'gold', -6] },
    { fn: box,      a: [104, 152, 50, 74, 'stripes', 'gold'] },
    { fn: softBag,  a: [164, 152, 40, 56, 'green', 'orange'] },
    { fn: box,      a: [214, 152, 52, 62, 'deep', 'white'] },
    { fn: box,      a: [222, 90, 36, 14, 'light', 'red'], noShadow: true },
    { fn: hatBox,   a: [278, 152, 40, 52, 'red', 'gold'] },
    { fn: painting, a: [328, 152, 42, 76, 'orange', 'green', 5] },
    { fn: box,      a: [382, 152, 44, 82, 'dots', 'orange'] },
    { fn: softBag,  a: [436, 152, 38, 58, 'orange', 'green'] }
  ];
  const FRONT = [
    { fn: box,      a: [-4, 180, 46, 34, 'light', 'red'] },
    { fn: softBag,  a: [48, 180, 34, 38, 'red', 'gold'] },
    { fn: box,      a: [90, 180, 56, 24, 'orange', 'green'] },
    { fn: box,      a: [156, 180, 38, 44, 'green', 'gold'] },
    { fn: hatBox,   a: [204, 180, 36, 34, 'orange', 'green'] },
    { fn: box,      a: [250, 180, 60, 26, 'dots', 'white'] },
    { fn: box,      a: [318, 180, 40, 40, 'red', 'gold'] },
    { fn: softBag,  a: [366, 180, 36, 42, 'deep', 'white'] },
    { fn: box,      a: [410, 180, 52, 30, 'orange', 'red'] }
  ];
  const shadowBoxes = list => list.filter(g => !g.noShadow).map(g => { const [x, base, w, h] = g.a; return [x, base-h, w, h]; });

  defs = defs.replace('</defs>', `<filter id="h_blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"/></filter><linearGradient id="h_bot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef6fc" stop-opacity="0"/><stop offset=".6" stop-color="#eef6fc"/></linearGradient></defs>`);
  let svg = defs + '<g class="hb">';

  // задний сугроб — большой, виден в просветах между подарками; подарки выше его гребня
  const BACKD = [[-10,104,90,26],[110,96,96,24],[236,104,92,26],[352,98,96,24],[470,104,90,26]];
  const back = snowBank(BACKD, 'h_back',
    { inner: castShadows(shadowBoxes(BACK)) + grain(104, 150, 24) });
  svg += back.svg;
  for (const g of BACK) svg += g.fn(...g.a);

  // нижний вал закрывает основания заднего ряда; на него падают тени переднего ряда
  const mid = snowBank([[-8,146,46,10],[50,143,50,10],[112,146,46,10],[170,142,50,10],[232,146,46,10],[292,143,50,10],[352,146,46,10],[410,142,50,10],[468,145,46,10]], 'h_mid',
    { inner: castShadows(shadowBoxes(FRONT)) + grain(142, 160, 22) });
  svg += mid.svg;
  for (const g of FRONT) svg += g.fn(...g.a);

  // передний сугроб; самый низ — цвет снежной каймы красного блока
  const front = snowBank([[-12,172,52,12],[56,169,56,13],[126,173,50,12],[192,168,56,13],[262,172,52,12],[330,167,56,13],[398,172,52,12],[466,168,52,12]], 'h_front', { inner: grain(166, 190, 28) });
  svg += front.svg;
  svg += `<rect x="-6" y="186" width="472" height="14" fill="url(#h_bot)"/>`;
  svg += '</g>';

  // искорки на снегу (видны и при выключенном свете)
  const SP = 'M0 -3 L.7 -.7 L3 0 L.7 .7 L0 3 L-.7 .7 L-3 0 L-.7 -.7Z';
  [[52,174,1],[128,172,.8],[196,176,.9],[262,172,1],[338,174,.8],[410,170,.9],[30,148,.7],[176,146,.8],[288,147,.7],[436,148,.7],[96,112,.6],[318,106,.7]]
    .forEach(([x,y,k],i) => { svg += `<g transform="translate(${x} ${y}) scale(${k})"><path class="hsp" style="animation-delay:${(-i*0.37).toFixed(2)}s" d="${SP}" fill="#fff"/></g>`; });

  host.innerHTML = `<svg viewBox="0 54 460 136" aria-hidden="true">${svg}</svg>`;

  /* ---------- нажатие на подарок: крышка (или бант) слетает, хлопок и взрыв конфетти;
     в одной коробке — боксёрская перчатка на пружине. Через ~3,5 с подарок снова закрыт ---------- */
  const hill = host.closest('.hill') || host;
  const layer = document.createElement('div');
  layer.className = 'cfl';
  hill.appendChild(layer);
  // у каждой коробки своя палитра конфетти (выбирается заново при каждом открытии)
  const PALS = [
    ['#ffd45a','#fff3c4','#ffffff','#f6c94c','#ffb347'],          // золото
    ['#ff4d4d','#ff9a2a','#ffd45a','#3aa35d','#4dc3ff','#b06cff'], // радуга
    ['#ff6fb5','#ffb3d9','#b06cff','#ffffff','#ff4d8d'],          // розово-фиолетовая
    ['#4dc3ff','#a8e6ff','#ffffff','#2f7bff','#c7d2e0'],          // ледяная
    ['#3aa35d','#7dff7a','#ffd45a','#ffffff','#1f7a3a'],          // ёлочная
    ['#ff4d4d','#ff7a1a','#ffa64d','#ffffff','#c41e2a'],          // огненная
    ['#00e0c6','#ffe14d','#ff5fa2','#7a5cff','#ffffff']           // неон
  ];
  const GLOVES = [['#e0262b','#b8161d','#8a0f14'],['#2f6fff','#1d4fc4','#11307a'],['#1fae54','#14853f','#0b5226'],
                  ['#ffcc1f','#e0a800','#8a6600'],['#9b4dff','#7330d6','#45188a'],['#ff4fa0','#d6307e','#8a1450'],
                  ['#ff7a1a','#d65a00','#8a3a00'],['#2b2b2b','#151515','#000000'],['#00c2d6','#0096a8','#005c66']];
  const EMO = ['😂','🤩','😍','🥳','😎','😜','🤪','😱','🥰','😇','🤗','😆','🎉','🤑','💸','💰','💵','💶','🤑','💸'];
  let pac;
  function ac(){ pac = pac || new (window.AudioContext||window.webkitAudioContext)(); if (pac.state === 'suspended') pac.resume(); return pac; }
  function noise(c, t, dur, freq, q, vol, type='bandpass'){
    const len = Math.floor(c.sampleRate*dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i=0;i<len;i++) d[i] = (Math.random()*2-1)*Math.pow(1-i/len, 3);
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
    src.connect(f).connect(g).connect(c.destination); src.start(t);
  }
  function popSound(){
    try{
      const c = ac(), t = c.currentTime + 0.005;
      noise(c, t, .09, 1300, .8, .7);
      const o = c.createOscillator(), og = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(880, t + .02); o.frequency.exponentialRampToValueAtTime(1320, t + .12);
      og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(.12, t + .03); og.gain.exponentialRampToValueAtTime(0.0001, t + .3);
      o.connect(og).connect(c.destination); o.start(t); o.stop(t + .35);
    }catch(e){}
  }
  // перчатка: «бо-о-оинг» пружины (частота дрожит и затухает) + глухой удар в момент «панча»
  function boingSound(){
    try{
      const c = ac(), t = c.currentTime + 0.01;
      noise(c, t, .06, 900, .7, .5);
      const o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(420, t + .12); o.frequency.exponentialRampToValueAtTime(260, t + .8);
      lfo.frequency.setValueAtTime(18, t); lfo.frequency.linearRampToValueAtTime(9, t + .8);
      lg.gain.setValueAtTime(90, t); lg.gain.exponentialRampToValueAtTime(4, t + .8);
      lfo.connect(lg).connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.32, t + .03); g.gain.exponentialRampToValueAtTime(0.0001, t + .85);
      o.connect(g).connect(c.destination); o.start(t); lfo.start(t); o.stop(t + .9); lfo.stop(t + .9);
      // удар
      const tp = t + .86, k = c.createOscillator(), kg = c.createGain();
      k.type = 'sine'; k.frequency.setValueAtTime(150, tp); k.frequency.exponentialRampToValueAtTime(45, tp + .18);
      kg.gain.setValueAtTime(0.0001, tp); kg.gain.exponentialRampToValueAtTime(.7, tp + .005); kg.gain.exponentialRampToValueAtTime(0.0001, tp + .22);
      k.connect(kg).connect(c.destination); k.start(tp); k.stop(tp + .25);
      noise(c, tp, .08, 2200, .6, .45);
    }catch(e){}
  }
  function confetti(px, py, n, pal){
    const ring = document.createElement('b');
    ring.className = 'cfring'; ring.style.left = px + 'px'; ring.style.top = py + 'px';
    ring.style.borderColor = pal[0]; ring.style.boxShadow = `0 0 16px ${pal[0]}`;
    layer.appendChild(ring); setTimeout(() => ring.remove(), 800);
    for (let i=0;i<n;i++){
      const e = document.createElement('i'), a = -Math.PI/2 + (Math.random()-.5)*Math.PI*1.5, dist = 45 + Math.random()*140;
      e.className = 'cf';
      e.style.left = px + 'px'; e.style.top = py + 'px';
      e.style.background = pal[i % pal.length];
      e.style.setProperty('--dx', (Math.cos(a)*dist).toFixed(0) + 'px');
      e.style.setProperty('--dy', (Math.sin(a)*dist).toFixed(0) + 'px');
      e.style.setProperty('--r', (Math.random()*900 - 450).toFixed(0) + 'deg');
      if (i%3 === 0){ e.style.width = e.style.height = '6px'; e.style.borderRadius = '50%'; }
      else if (i%3 === 1){ e.style.width = '4px'; e.style.height = '10px'; }
      e.style.animationDuration = (1.2 + Math.random()*.9).toFixed(2) + 's';
      layer.appendChild(e); setTimeout(() => e.remove(), 2300);
    }
  }
  function emojis(px, py){
    const n = 3 + Math.floor(Math.random()*3), money = Math.random() < .4;
    for (let i=0;i<n;i++){
      const e = document.createElement('span');
      e.className = 'emj';
      e.textContent = money ? EMO[12 + Math.floor(Math.random()*8)] : EMO[Math.floor(Math.random()*EMO.length)];
      e.style.left = px + 'px'; e.style.top = py + 'px';
      e.style.setProperty('--dx', ((Math.random()-.5)*150).toFixed(0) + 'px');
      e.style.setProperty('--dy', (-110 - Math.random()*120).toFixed(0) + 'px');
      e.style.setProperty('--r', ((Math.random()-.5)*60).toFixed(0) + 'deg');
      e.style.fontSize = (22 + Math.random()*12).toFixed(0) + 'px';
      e.style.animationDelay = (i*0.09).toFixed(2) + 's';
      layer.appendChild(e); setTimeout(() => e.remove(), 2600 + i*90);
    }
  }
  /* «дуля» — кулак с большим пальцем между указательным и средним, в стиле смайликов */
  const FIG = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="figS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd95e"/><stop offset="1" stop-color="#f4a62a"/></linearGradient></defs>
    <path d="M23 49h19v13H23z" fill="#f3b23a" stroke="#a96a0c" stroke-width="1.8" stroke-linejoin="round"/>
    <rect x="10" y="22" width="45" height="34" rx="13" fill="url(#figS)" stroke="#a96a0c" stroke-width="1.9"/>
    <path d="M14 45q9 5 18 3" stroke="#d9861a" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M17.6 25C17 15.5 19.2 9.3 22.6 9.3s5.4 6.2 4.6 15.7z" fill="#ffd24f" stroke="#a96a0c" stroke-width="1.9" stroke-linejoin="round"/>
    <ellipse cx="22.5" cy="14.2" rx="2.7" ry="3.4" fill="#fff0d2" stroke="#d6952a" stroke-width="1"/>
    <rect x="8.5" y="19" width="13.2" height="15.5" rx="6.6" fill="#ffd650" stroke="#a96a0c" stroke-width="1.9"/>
    <rect x="23.6" y="19.6" width="11.8" height="15" rx="5.9" fill="#ffd650" stroke="#a96a0c" stroke-width="1.9"/>
    <rect x="36.2" y="20.6" width="10.6" height="14" rx="5.3" fill="#ffd650" stroke="#a96a0c" stroke-width="1.9"/>
    <rect x="46.4" y="23" width="9.2" height="12.2" rx="4.6" fill="#ffd650" stroke="#a96a0c" stroke-width="1.9"/>
    <path d="M12 23.5q2.5-2 5-.6M26.5 23.6q2.3-1.8 4.6-.4M38.6 24.6q2.1-1.6 4.2-.3M48.6 26.6q1.7-1.3 3.4-.2" stroke="#fff6dc" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;
  function figPop(px, py){
    const e = document.createElement('span');
    e.className = 'fig'; e.innerHTML = FIG; e.style.left = px + 'px'; e.style.top = py + 'px';
    layer.appendChild(e); setTimeout(() => e.remove(), 2700);
  }
  let opens = 0, lastGlove = -1;
  function addJack(g, lid){
    const bb = lid.getBBox(), cx = bb.x + bb.width/2, top = bb.y + bb.height*0.72;
    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    tmp.innerHTML = jackInBox(cx, top);
    let ci; do { ci = Math.floor(Math.random()*GLOVES.length); } while (ci === lastGlove);   // каждый раз другой цвет
    lastGlove = ci;
    const [gc, gd, gk] = GLOVES[ci];
    const nodes = [...tmp.childNodes];
    nodes.forEach(nd => lid.parentNode.insertBefore(nd, lid));
    const jk = nodes.find(nd => nd.classList && nd.classList.contains('jack'));
    jk.style.setProperty('--gc', gc); jk.style.setProperty('--gd', gd); jk.style.setProperty('--gk', gk);
    return nodes;
  }
  function bindGift(g){
    g.addEventListener('click', () => {
      if (g.classList.contains('open')) return;
      const lid = g.querySelector('.lid') || g;
      const r = lid.getBoundingClientRect(), h = hill.getBoundingClientRect();
      const side = Math.random() < .5 ? -1 : 1;
      g.style.setProperty('--lx', (side*(10 + Math.random()*10)).toFixed(0) + 'px');
      g.style.setProperty('--lr', (side*(25 + Math.random()*30)).toFixed(0) + 'deg');
      const jack = (++opens % 4 === 0) && lid !== g, fig = !jack && Math.random() < 1/20;   // 1 раз из 20 — «дуля»
      const extra = jack ? addJack(g, lid) : [];
      void g.getBoundingClientRect();
      g.classList.add('open');
      const px = r.left + r.width/2 - h.left, py = r.top + r.height/2 - h.top;
      popSound(); if (jack) boingSound();
      confetti(px, py, jack || fig ? 50 : 88, PALS[Math.floor(Math.random()*PALS.length)]);
      if (fig) figPop(px, py); else if (!jack && Math.random() < .5) emojis(px, py);
      setTimeout(() => { g.classList.remove('open'); extra.forEach(nd => nd.remove()); }, 3450);
    });
  }
  host.querySelectorAll('.gift').forEach(bindGift);

  /* ---------- подарки из трубы: здание (office.js) спрашивает место на горке, роняет туда подарок,
     и он остаётся среди остальных — горка всё время пополняется (новых — не больше 12, старые тают) ---------- */
  const svgH = host.querySelector('svg'), hbG = svgH.querySelector('.hb');
  const COLS = [['orange','white'],['green','gold'],['red','white'],['orange','green'],['light','red'],['green','orange']];
  const SLOTS = []; for (let x=6; x<420; x+=34) SLOTS.push(x);
  let free = [];
  const added = [];
  window.giftHill = {
    spot(ci){
      const m = svgH.getScreenCTM();
      if (!m) return null;
      if (!free.length) free = SLOTS.slice().sort(() => Math.random() - .5);
      const x = +(free.pop() + Math.random()*8).toFixed(1), w = 28 + Math.round(Math.random()*12), h = 22 + Math.round(Math.random()*12);
      const base = +(183 + Math.random()*4).toFixed(1);
      const [col, rib] = COLS[ci % COLS.length];
      const markup = box(x, base, w, h, col, rib);
      const vb = [x - 9, +(base - h - 20).toFixed(1), w + 18, h + 22];
      return { markup, vb, cx: m.e + (vb[0] + vb[2]/2)*m.a, cy: m.f + (vb[1] + vb[3]/2)*m.d, pw: vb[2]*m.a, ph: vb[3]*m.d };
    },
    land(sp){
      const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      tmp.innerHTML = sp.markup;
      const g = tmp.firstElementChild;
      g.classList.add('landing');
      hbG.appendChild(g);
      bindGift(g);
      setTimeout(() => g.classList.remove('landing'), 700);
      added.push(g);
      if (added.length > 12){ const old = added.shift(); old.classList.add('gone'); setTimeout(() => old.remove(), 900); }
    }
  };
  /* ---------- Днём (свет включён) Гринч раз в 5 с подтягивается из-за заднего сугроба — видны только голова и шея,
     высовывает руку, хватает подарок из заднего ряда и утаскивает его за сугроб. Через 12 с подарок снова на месте ---------- */
  (function grinchThief(){
    const SV = 'http://www.w3.org/2000/svg', S = 1.8, K = 3.1*S;   // S — во сколько раз Гринч крупнее исходного
    const crest = x => Math.min(...BACKD.map(d => domeY(d, x)));
    const backG = [...hbG.children].filter(n => n.classList && n.classList.contains('gift')).slice(0, BACK.length);
    // кого можно утащить: мешок, шляпная коробка, картина; side — с какой стороны выглядывать (0 — любой), off — насколько в стороне
    const TG = [[3, 0, 11], [6, 0, 11], [7, -1, 16]].map(([i, side, off]) => backG[i] && Object.assign(backG[i], { tSide: side, tOff: off*S })).filter(Boolean);
    if (TG.length < 3) return;
    const mk = (tag, cls) => { const e = document.createElementNS(SV, tag); if (cls) e.setAttribute('class', cls); return e; };
    const layB = mk('g', 'gtB'), layF = mk('g', 'gtF');          // за задним сугробом / перед ним (под нижним валом)
    const clip = mk('clipPath'); clip.id = 'gtClip'; clip.innerHTML = '<rect x="-200" y="-400" width="860" height="588"/>';
    hbG.insertBefore(clip, hbG.firstChild);
    hbG.insertBefore(layB, clip.nextSibling);
    hbG.insertBefore(layF, backG[backG.length - 1].nextSibling);
    // за сугробом: дальняя рука, туловище с головой, ближняя рука; кисти — поверх сугроба (цепляются за гребень, берут подарок)
    const head = mk('g'), carryB = mk('g'), carryF = mk('g'), armB = mk('g'), armF = mk('g'), hF = mk('g'), hB = mk('g');
    layB.append(armB, head, armF, carryB); layF.append(carryF, hB, hF);
    [layB, layF].forEach(l => { l.setAttribute('clip-path', 'url(#gtClip)'); l.style.pointerEvents = 'none'; l.setAttribute('visibility', 'hidden'); });
    let built = false, busy = false;
    function build(){
      const P = window.GRINCH_PARTS; if (!P) return false;
      head.innerHTML = `<g>${P.neck}${P.body || ''}${P.head}</g>`;
      hF.innerHTML = P.hand; hB.innerHTML = P.handB;
      return built = true;
    }
    const ease = u => u < .5 ? 2*u*u : 1 - Math.pow(-2*u + 2, 2)/2;
    const back = u => 1 + 2.70158*Math.pow(u - 1, 3) + 1.70158*Math.pow(u - 1, 2);
    const cl = u => Math.max(0, Math.min(1, u));
    const n2 = v => v.toFixed(2);
    // кисть повёрнута по предплечью (пальцы чуть свисают вниз — хватает сверху)
    const hand = (el, x, y, sx, op, dir) => { let a = 0;
      if (dir){ const l = Math.hypot(dir[0], dir[1]) || 1, vx = dir[0]/l, vy = dir[1]/l + .8; a = Math.atan2(vy, vx)*180/Math.PI - 90; }
      el.setAttribute('transform', `translate(${n2(x)} ${n2(y)}) rotate(${n2(a)}) scale(${n2(sx*K)} ${K})`); el.setAttribute('opacity', n2(op)); };
    /* рука из двух частей (плечо, предплечье) с локтем: решаем «двухзвенник»; локоть уходит наружу, в сторону от туловища */
    const L1 = 3*K, L2 = 2.8*K;
    function elbow(S, T, cx){
      const dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy) || 1, base = Math.atan2(dy, dx);
      if (d >= L1 + L2 - .01) return [S[0] + dx*L1/(L1 + L2), S[1] + dy*L1/(L1 + L2)];
      const a = Math.acos(Math.max(-1, Math.min(1, (L1*L1 + d*d - L2*L2)/(2*L1*d))));
      const c1 = [S[0] + L1*Math.cos(base + a), S[1] + L1*Math.sin(base + a)], c2 = [S[0] + L1*Math.cos(base - a), S[1] + L1*Math.sin(base - a)];
      const out = Math.sign(T[0] - cx) || 1, sc = p => out*(p[0] - cx) + .6*p[1];
      return sc(c1) > sc(c2) ? c1 : c2;
    }
    function armSvg(S, E, W, fill){
      const L = (a, b, w, c, o) => `<path d="M${n2(a[0])} ${n2(a[1])}L${n2(b[0])} ${n2(b[1])}" stroke="${c}" stroke-width="${n2(w)}" stroke-linecap="round"${o ? ` opacity="${o}"` : ''}/>`;
      const hl = (a, b) => { let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (ny > 0){ nx = -nx; ny = -ny; }
        const k = .3*K; return L([a[0] + nx*k, a[1] + ny*k], [b[0] + nx*k, b[1] + ny*k], .28*K, '#a9d866', .5); };
      const sh = (a, b) => { let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (ny < 0){ nx = -nx; ny = -ny; }
        const k = .32*K; return L([a[0] + nx*k, a[1] + ny*k], [b[0] + nx*k, b[1] + ny*k], .3*K, '#1f3a08', .35); };
      return L(S, E, 2.05*K, '#1d3009') + L(E, W, 1.8*K, '#1d3009') + L(S, E, 1.5*K, fill) + L(E, W, 1.25*K, fill) + sh(S, E) + sh(E, W) + hl(S, E) + hl(E, W);
    }

    const TS = 2.75/2;
    function grab(g, side0){
      busy = true;
      const bb = g.getBBox(), gx = bb.x + bb.width/2, top = bb.y, h = bb.height;
      const side = side0 || g.tSide || (Math.random() < .5 ? -1 : 1);      // 1 — Гринч справа от подарка (смотрит влево)
      const hx = gx + side*g.tOff, cy = crest(hx);
      const ax = hx - side*11*S, ay = crest(ax), bx = hx + side*16*S, by = crest(bx);
      const s1 = .72, lift = top + h*s1 - crest(gx) + 8;          // подарок уменьшается и поднимается, пока весь не выше гребня
      const clone = g.cloneNode(true); clone.removeAttribute('class'); clone.removeAttribute('style');
      let grabbed = false, behind = false;
      layB.setAttribute('visibility', 'visible'); layF.setAttribute('visibility', 'visible');
      armF.innerHTML = armB.innerHTML = '';
      const t0 = performance.now();
      (function frame(now){
        const t = (now - t0)/1000*TS;                               // вся кража укладывается в 2 с
        // голова: подтягивается (с перелётом), оглядывается, после кражи ныряет обратно
        let off = t < .2 ? 48*S : t < .85 ? 48*S*(1 - back(cl((t - .2)/.65))) : 0;
        if (t > 2.15) off = 50*S*ease(cl((t - 2.15)/.5));
        off -= t >= 1.15 && t < 2.15 ? 4*S*Math.sin(Math.PI*cl((t - 1.15)/1.0))*(t < 1.5 ? ease(cl((t - 1.15)/.35)) : 1) : 0;   // привстаёт, когда тянется
        const tilt = t > .9 && t < 1.3 ? side*7*Math.sin((t - .9)/.4*Math.PI*2) : t >= 1.3 && t < 2.15 ? -side*6 : 0;
        const hy = cy + off;
        head.setAttribute('transform', `translate(${n2(hx)} ${n2(hy)}) rotate(${n2(tilt)}) scale(${n2(side*K)} ${K}) translate(1.9 13)`);
        const ra = tilt*Math.PI/180, toW = (x, y) => { const u = side*K*(x + 1.9), v = K*(y + 13); return [hx + u*Math.cos(ra) - v*Math.sin(ra), hy + u*Math.sin(ra) + v*Math.cos(ra)]; };
        const SF = toW(-3, -14.3), SB = toW(2.2, -14.3), BC = toW(-.5, -12)[0];
        // руки: цепляются за гребень, ближняя тянется к подарку
        const hop = t < 2.15 ? cl(t/.15) : 1 - cl((t - 2.15)/.15);
        const press = t > .2 && t < .85 ? 1.5*Math.sin(cl((t - .2)/.65)*Math.PI) : 0;    // упирается, когда подтягивается
        const BW = [bx, by - 1.2*S + press*S], EB = elbow(SB, BW, BC);
        hand(hB, BW[0], BW[1], side, hop, [BW[0] - EB[0], BW[1] - EB[1]]);
        let px = ax, py = ay - 1.2*S + press*S;
        if (t >= 1.3){
          const u = ease(cl((t - 1.3)/.4)); const gxN = gx + side*Math.max(0, bb.width/2 - 7); px = ax + (gxN - ax)*u; py = (ay - 1.2*S) + (top + 3 - (ay - 1.2*S))*u;   // берёт за ближний верхний угол — рука короткая
          if (t >= 1.7 && !grabbed){ grabbed = true; g.style.opacity = '0'; g.style.pointerEvents = 'none'; carryF.appendChild(clone); }
          if (t >= 1.85){
            const v = cl((t - 1.85)/.3), e = v*v, sc = 1 - (1 - s1)*e;
            const tf = `translate(0 ${n2(-lift*e)}) translate(${n2(gx)} ${n2(top)}) scale(${n2(sc)}) translate(${n2(-gx)} ${n2(-top)})`;
            if (t < 2.15){ clone.setAttribute('transform', tf); py = top + 2*sc - lift*e; }
            else {
              if (!behind){ behind = true; carryB.appendChild(clone); }
              const w = ease(cl((t - 2.15)/.5));
              clone.setAttribute('transform', `translate(0 ${n2(-lift + 60*S*w)}) translate(${n2(gx)} ${n2(top)}) scale(${n2(s1)}) translate(${n2(-gx)} ${n2(-top)})`);
              py = top + 2*s1 - lift + 60*S*w;                         // кисть держит подарок и уходит вместе с ним
            }
          }
        }
        const EF = elbow(SF, [px, py], BC);
        hand(hF, px, py, side, hop, [px - EF[0], py - EF[1]]);
        if (hop > .02){ armF.innerHTML = armSvg(SF, EF, [px, py], '#69a02d'); armB.innerHTML = armSvg(SB, EB, BW, '#4f7d22');
          armF.setAttribute('opacity', n2(hop)); armB.setAttribute('opacity', n2(hop)); }
        else armF.innerHTML = armB.innerHTML = '';
        if (t < 2.75) return requestAnimationFrame(frame);
        layB.setAttribute('visibility', 'hidden'); layF.setAttribute('visibility', 'hidden');
        clone.remove(); busy = false; nextAt = performance.now() + 8000;   // пауза 8 с после кражи
        setTimeout(() => {                                         // подарок «вернулся» на место
          g.style.transition = 'opacity .8s'; g.style.opacity = ''; g.classList.add('landing');
          setTimeout(() => { g.style.transition = ''; g.style.pointerEvents = ''; g.classList.remove('landing'); g.stolen = false; }, 900);
        }, 12000);
      })(t0);
    }
    // пауза 8 с между кражами; если на крыше включили свет (office.js) — Гринч сразу выглядывает здесь
    const free = g => !g.stolen && !g.classList.contains('open');
    let nextAt = performance.now() + 8000, pend = null;
    window.grinchHill = {
      aim(){                                                       // куда падать: за гребень у подарка, который он потом утащит
        if (busy) return null;
        const pool = TG.filter(free); if (!pool.length) return null;
        const g = pool[Math.floor(Math.random()*pool.length)], side = g.tSide || (Math.random() < .5 ? -1 : 1);
        const bb = g.getBBox(), hx = bb.x + bb.width/2 + side*g.tOff, m = svgH.getScreenCTM(); if (!m) return null;
        pend = { g, side }; nextAt = performance.now() + 6000;
        return { x: m.e + hx*m.a, y: m.f + (crest(hx) + 34)*m.d, s: m.a*K };
      },
      landed(){ nextAt = performance.now() + 700; }
    };
    setInterval(() => {
      if (busy || performance.now() < nextAt || document.hidden || document.body.classList.contains('dark')) return;
      const r = svgH.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      if (!built && !build()) return;
      let g, side;
      if (pend && free(pend.g)) ({ g, side } = pend);
      else { const pool = TG.filter(free); if (!pool.length) return; g = pool[Math.floor(Math.random()*pool.length)]; }
      pend = null; g.stolen = true; nextAt = Infinity;
      grab(g, side);
    }, 250);
  })();

})();
