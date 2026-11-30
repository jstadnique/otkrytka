/* Ряд новогодних подарков на всю ширину: ~60% оранжевые, ~40% зелёные и красные.
   Формы: коробки, плоские коробки, упакованная картина, мягкие мешочки, круглая шляпная коробка. */
(function(){
  const host = document.getElementById('gifts');
  if (!host) return;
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
  defs += `<linearGradient id="g_shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>`;
  defs += `<radialGradient id="g_soft" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
  defs += '</defs>';
  const fillOf = c => c==='stripes' ? 'url(#g_stripes)' : c==='dots' ? 'url(#g_dots)' : `url(#g_${c})`;
  const wrap = (x, inner) => `<g class="gift" style="animation-delay:${(-(x*7%53)/10).toFixed(1)}s">${inner}</g>`;

  function bow(cx, y, k, r){
    return `<g transform="translate(${cx} ${y}) scale(${k})">
      <path d="M0 0 C-6 -14 -22 -14 -18 -4 C-15 2 -4 1 0 0Z" fill="${r}" stroke="#000" stroke-opacity=".12"/>
      <path d="M0 0 C6 -14 22 -14 18 -4 C15 2 4 1 0 0Z" fill="${r}" stroke="#000" stroke-opacity=".12"/>
      <path d="M-2 1 L-9 12 L-5 12 L0 4Z M2 1 L9 12 L5 12 L0 4Z" fill="${r}"/>
      <circle cx="0" cy="0" r="3.6" fill="${r}" stroke="#000" stroke-opacity=".15"/></g>`;
  }

  /* классическая коробка с крышкой (плоская — при малой высоте) */
  function box(x, base, w, h, col, rib, withBow=true){
    const lid = h < 30 ? Math.max(6, Math.round(h*0.32)) : Math.max(8, Math.round(h*0.17)), top = base-h;
    const lidFill = col==='stripes' ? 'url(#g_orange)' : col==='dots' ? 'url(#g_green)' : `url(#g_${col})`;
    const r = RIB[rib], rw = Math.max(5, w*0.13), cx = x + w/2;
    let s = '';
    s += `<rect x="${x}" y="${top+lid}" width="${w}" height="${h-lid}" fill="${fillOf(col)}"/>`;
    s += `<rect x="${x}" y="${top+lid}" width="${w}" height="${h-lid}" fill="url(#g_shade)"/>`;
    s += `<rect x="${cx-rw/2}" y="${top+lid}" width="${rw}" height="${h-lid}" fill="${r}"/>`;
    if (h < 30) s += `<rect x="${x}" y="${top+lid+(h-lid)/2-rw/4}" width="${w}" height="${rw/2}" fill="${r}"/>`;
    s += `<rect x="${x-3}" y="${top}" width="${w+6}" height="${lid}" rx="2" fill="${lidFill}"/>`;
    s += `<rect x="${x-3}" y="${top}" width="${w+6}" height="${lid/2}" rx="2" fill="#fff" opacity=".22"/>`;
    s += `<rect x="${x-3}" y="${top+lid-2}" width="${w+6}" height="2" fill="#000" opacity=".12"/>`;
    s += `<rect x="${cx-rw/2}" y="${top}" width="${rw}" height="${lid}" fill="${r}"/>`;
    if (withBow) s += bow(cx, top, Math.min(1.25, Math.max(0.55, w/60)), r);
    return wrap(x, s);
  }

  /* упакованная картина: плоская, стоит под наклоном, уголки-защиты, бечёвка крест-накрест, бирка */
  function painting(x, base, w, h, col, rib, tilt){
    const r = RIB[rib], top = base-h, cx = x+w/2;
    let s = `<g transform="rotate(${tilt} ${cx} ${base})">`;
    s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="1.5" fill="${fillOf(col)}"/>`;
    s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="1.5" fill="url(#g_shade)"/>`;
    s += `<rect x="${x+4}" y="${top+4}" width="${w-8}" height="${h-8}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.2"/>`;
    s += `<path d="M${x+w*0.15} ${top+h*0.18} L${x+w*0.85} ${top+h*0.62} M${x+w*0.22} ${top+h*0.7} L${x+w*0.8} ${top+h*0.3}" stroke="#fff" stroke-opacity=".18" stroke-width="1"/>`;
    for (const [px,py,sx,sy] of [[x,top,1,1],[x+w,top,-1,1],[x,base,1,-1],[x+w,base,-1,-1]])
      s += `<path d="M${px} ${py} l${11*sx} 0 l${-11*sx} ${11*sy}Z" fill="#f3e2c0"/>`;
    s += `<rect x="${cx-2.5}" y="${top}" width="5" height="${h}" fill="${r}"/>`;
    s += `<rect x="${x}" y="${top+h*0.45}" width="${w}" height="5" fill="${r}"/>`;
    s += bow(cx, top+h*0.45+2.5, Math.min(0.9, w/60), r);
    s += `<path d="M${x+w-6} ${top+h*0.45+5} q4 10 -4 16" stroke="#fff" stroke-width=".8" fill="none"/><rect x="${x+w-14}" y="${top+h*0.45+20}" width="10" height="7" rx="1" fill="#fff8e6" transform="rotate(-12 ${x+w-9} ${top+h*0.45+23})"/>`;
    s += '</g>';
    return wrap(x, s);
  }

  /* мягкая упаковка — мешочек, перевязанный лентой, с пышным верхом */
  function softBag(x, base, w, h, col, rib){
    const r = RIB[rib], cx = x+w/2, top = base-h, neck = base-h*0.74;
    let s = '';
    s += `<path d="M${x+5} ${base} C${x-4} ${base-h*0.42} ${cx-w*0.3} ${neck+3} ${cx-w*0.12} ${neck} L${cx+w*0.12} ${neck} C${cx+w*0.3} ${neck+3} ${x+w+4} ${base-h*0.42} ${x+w-5} ${base} Z" fill="${fillOf(col)}"/>`;
    s += `<path d="M${x+5} ${base} C${x-4} ${base-h*0.42} ${cx-w*0.3} ${neck+3} ${cx-w*0.12} ${neck} L${cx+w*0.12} ${neck} C${cx+w*0.3} ${neck+3} ${x+w+4} ${base-h*0.42} ${x+w-5} ${base} Z" fill="url(#g_soft)"/>`;
    s += `<path d="M${cx-w*0.2} ${base-h*0.5} q4 10 2 22 M${cx+w*0.12} ${base-h*0.55} q-3 12 1 24 M${cx+w*0.3} ${base-h*0.35} q-2 8 0 16" stroke="#000" stroke-opacity=".12" stroke-width="1" fill="none"/>`;
    s += `<path d="M${cx-w*0.12} ${neck} L${cx-w*0.32} ${top+5} L${cx-w*0.18} ${top+1} L${cx-w*0.06} ${top+6} L${cx+w*0.05} ${top} L${cx+w*0.16} ${top+5} L${cx+w*0.3} ${top+2} L${cx+w*0.12} ${neck}Z" fill="${fillOf(col)}"/>`;
    s += `<path d="M${cx-w*0.12} ${neck} L${cx-w*0.32} ${top+5} L${cx-w*0.18} ${top+1} L${cx-w*0.06} ${top+6} L${cx+w*0.05} ${top} L${cx+w*0.16} ${top+5} L${cx+w*0.3} ${top+2} L${cx+w*0.12} ${neck}Z" fill="#fff" opacity=".18"/>`;
    s += `<rect x="${cx-w*0.16}" y="${neck-2}" width="${w*0.32}" height="4.5" rx="2" fill="${r}"/>`;
    s += bow(cx, neck, Math.min(0.8, w/70), r);
    return wrap(x, s);
  }

  /* круглая шляпная коробка */
  function hatBox(x, base, w, h, col, rib){
    const r = RIB[rib], cx = x+w/2, ry = w*0.16, top = base-h;
    let s = '';
    s += `<path d="M${x} ${top+ry} L${x} ${base-ry} A${w/2} ${ry} 0 0 0 ${x+w} ${base-ry} L${x+w} ${top+ry}Z" fill="${fillOf(col)}"/>`;
    s += `<path d="M${x} ${top+ry} L${x} ${base-ry} A${w/2} ${ry} 0 0 0 ${x+w} ${base-ry} L${x+w} ${top+ry}Z" fill="url(#g_shade)"/>`;
    s += `<rect x="${cx-3}" y="${top+ry}" width="6" height="${h-ry}" fill="${r}"/>`;
    s += `<path d="M${x-2} ${top+ry} L${x-2} ${top+ry+9} A${w/2+2} ${ry} 0 0 0 ${x+w+2} ${top+ry+9} L${x+w+2} ${top+ry}Z" fill="${fillOf(col)}"/>`;
    s += `<path d="M${x-2} ${top+ry} L${x-2} ${top+ry+9} A${w/2+2} ${ry} 0 0 0 ${x+w+2} ${top+ry+9} L${x+w+2} ${top+ry}Z" fill="#000" opacity=".1"/>`;
    s += `<ellipse cx="${cx}" cy="${top+ry}" rx="${w/2+2}" ry="${ry}" fill="${fillOf(col)}"/><ellipse cx="${cx}" cy="${top+ry}" rx="${w/2+2}" ry="${ry}" fill="#fff" opacity=".2"/>`;
    s += `<rect x="${cx-3}" y="${top+ry}" width="6" height="9" fill="${r}"/>`;
    s += `<path d="M${cx-3} ${top} L${cx+3} ${top} L${cx+3} ${top+ry*2} L${cx-3} ${top+ry*2}Z" fill="${r}" opacity=".9"/>`;
    s += bow(cx, top+ry, Math.min(1, w/60), r);
    return wrap(x, s);
  }

  const B = 116;
  let svg = defs;
  // задний ряд
  svg += box(2, B, 60, 72, 'orange', 'green');
  svg += painting(62, B, 46, 92, 'red', 'gold', -6);
  svg += box(106, B, 64, 80, 'stripes', 'gold');
  svg += softBag(168, B, 56, 60, 'green', 'orange');
  svg += box(222, B, 70, 72, 'deep', 'white');
  svg += box(232, B-72, 50, 16, 'light', 'red');      // плоская коробка сверху
  svg += hatBox(294, B, 50, 58, 'red', 'gold');
  svg += painting(344, B, 58, 80, 'orange', 'green', 5);
  svg += softBag(402, B, 56, 64, 'orange', 'green');
  // передний ряд
  svg += box(24, B+3, 56, 20, 'orange', 'red');        // плоская
  svg += softBag(132, B+3, 38, 36, 'red', 'gold');
  svg += box(250, B+2, 40, 32, 'orange', 'green');
  svg += box(354, B+3, 62, 20, 'dots', 'orange');      // плоская зелёная в горошек

  host.innerHTML = `<svg viewBox="0 -20 460 140" aria-hidden="true">${svg}</svg>`;
})();
