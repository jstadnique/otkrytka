/* Ряд новогодних подарков на всю ширину — основной цвет оранжевый */
(function(){
  const host = document.getElementById('gifts');
  if (!host) return;
  const G = {
    orange:['#ffa64d','#e8631a'], deep:['#ff8a2a','#c94a00'], light:['#ffc98a','#ff8a2a'],
    gold:['#ffe08a','#e3ab2e'], green:['#3aa35d','#145a2e'], white:['#ffffff','#dbe5ee']
  };
  const RIB = {white:'#ffffff', gold:'#f6c94c', orange:'#ff7a1a', green:'#1f7a3a'};
  let defs = '<defs>';
  for (const [k,[a,b]] of Object.entries(G))
    defs += `<linearGradient id="g_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  defs += `<pattern id="g_stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#fff"/><rect width="6" height="12" fill="#ff8a2a"/></pattern>`;
  defs += `<linearGradient id="g_shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>`;
  defs += '</defs>';

  function box(x, base, w, h, col, rib, bow=true){
    const lid = Math.max(8, Math.round(h*0.17)), top = base-h;
    const fill = col==='stripes' ? 'url(#g_stripes)' : `url(#g_${col})`;
    const lidFill = col==='stripes' ? 'url(#g_orange)' : `url(#g_${col})`;
    const r = RIB[rib], rw = Math.max(5, w*0.15), cx = x + w/2;
    let s = `<g class="gift" style="animation-delay:${(-(x*7%53)/10).toFixed(1)}s">`;
    s += `<rect x="${x}" y="${top+lid}" width="${w}" height="${h-lid}" fill="${fill}"/>`;
    s += `<rect x="${x}" y="${top+lid}" width="${w}" height="${h-lid}" fill="url(#g_shade)"/>`;
    s += `<rect x="${cx-rw/2}" y="${top+lid}" width="${rw}" height="${h-lid}" fill="${r}"/>`;
    s += `<rect x="${x-3}" y="${top}" width="${w+6}" height="${lid}" rx="2" fill="${lidFill}"/>`;
    s += `<rect x="${x-3}" y="${top}" width="${w+6}" height="${lid/2}" rx="2" fill="#fff" opacity=".22"/>`;
    s += `<rect x="${x-3}" y="${top+lid-2}" width="${w+6}" height="2" fill="#000" opacity=".12"/>`;
    s += `<rect x="${cx-rw/2}" y="${top}" width="${rw}" height="${lid}" fill="${r}"/>`;
    if (bow){
      const k = Math.min(1.25, Math.max(0.6, w/60));
      s += `<g transform="translate(${cx} ${top}) scale(${k})">
        <path d="M0 0 C-6 -14 -22 -14 -18 -4 C-15 2 -4 1 0 0Z" fill="${r}" stroke="#000" stroke-opacity=".12"/>
        <path d="M0 0 C6 -14 22 -14 18 -4 C15 2 4 1 0 0Z" fill="${r}" stroke="#000" stroke-opacity=".12"/>
        <path d="M-2 1 L-9 12 L-5 12 L0 4Z M2 1 L9 12 L5 12 L0 4Z" fill="${r}"/>
        <circle cx="0" cy="0" r="3.6" fill="${r}" stroke="#000" stroke-opacity=".15"/></g>`;
    }
    return s + '</g>';
  }

  const B = 116;
  let svg = defs;
  // задний ряд — крупные коробки
  [
    [  2, B,   62, 70, 'orange',  'white'],
    [ 62, B-2, 44, 48, 'green',   'gold'],
    [102, B,   70, 84, 'stripes', 'gold'],
    [170, B-1, 50, 56, 'gold',    'orange'],
    [216, B,   76, 76, 'deep',    'white'],
    [289, B-2, 46, 50, 'white',   'orange'],
    [332, B,   68, 88, 'light',   'green'],
    [398, B-1, 60, 62, 'stripes', 'white']
  ].forEach(a=>svg += box(...a));
  // маленький подарок, стоящий на большом
  svg += box(236, B-76, 36, 24, 'orange', 'gold');
  // передний ряд — небольшие коробки
  [
    [ 28, B+2, 40, 32, 'gold',   'orange'],
    [138, B+3, 36, 28, 'white',  'orange'],
    [252, B+2, 42, 34, 'orange', 'green'],
    [362, B+3, 38, 30, 'deep',   'gold']
  ].forEach(a=>svg += box(...a));

  host.innerHTML = `<svg viewBox="0 -20 460 140" aria-hidden="true">${svg}</svg>`;
})();
