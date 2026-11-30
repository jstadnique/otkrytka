/* Пиксельная сцена: офис SmartWork в новогоднем убранстве (рисуется кодом) */
(function(){
  const cvs = document.getElementById('office');
  if (!cvs) return;
  const PW = 150, PH = 90;
  const g = cvs.getContext('2d');
  const base = document.createElement('canvas'); base.width = PW; base.height = PH;
  const b = base.getContext('2d');
  const R = (c,x,y,w,h,col)=>{ c.fillStyle=col; c.fillRect(x,y,w,h); };
  let seed = 7; const rnd = ()=>{ seed = (seed*9301+49297)%233280; return seed/233280; };

  const C = {
    wall:'#e8e9eb', wallEdge:'#cfd2d6', parapet:'#b9bdc2', roofBox:'#8f959b', roofBoxHi:'#a9aeb3',
    ground:'#a3a8ad', groundEdge:'#8e9398', orange:'#ee7a2a', dark:'#3d4248', mull:'#3a3f45',
    logoO:'#ea6a2c', logoG:'#7a7f85', snow:'#ffffff', snow2:'#eef6fc', snow3:'#d6e9f7',
    lit:'#ffd36b', litHi:'#fff0b8', off:'#2f4256', offHi:'#4f6a85'
  };

  /* --- пиксельный шрифт для вывески --- */
  const GL = {
    s:['.##','#..','.#.','..#','##.'],
    m:['##.#.','#.#.#','#.#.#','#.#.#','#.#.#'],
    a:['.##','..#','.##','#.#','.##'],
    r:['#.#','##.','#..','#..','#..'],
    t:['.#.','###','.#.','.#.','..#'],
    w:['#...#','#...#','#.#.#','#.#.#','.#.#.'],
    o:['.#.','#.#','#.#','#.#','.#.'],
    k:['#..','#.#','##.','#.#','#.#'],
    G:['###','#..','#.#','#.#','###'],
    R:['##.','#.#','##.','#.#','#.#'],
    O:['###','#.#','#.#','#.#','###'],
    U:['#.#','#.#','#.#','#.#','###'],
    P:['###','#.#','###','#..','#..']
  };
  const textW = s => [...s].reduce((w,ch)=>w+GL[ch][0].length+1,0)-1;
  function text(c,s,x,y,col){
    for (const ch of s){
      const gl = GL[ch];
      gl.forEach((row,ry)=>[...row].forEach((p,rx)=>{ if(p==='#') R(c,x+rx,y+ry,1,1,col); }));
      x += gl[0].length+1;
    }
    return x;
  }

  const windows = [];   // стёкла, которые «светятся»
  const pushWin = (x,y,w,h)=>windows.push({x,y,w,h,lit:rnd()<0.75});

  /* --- корпус --- */
  R(b,11,16,130,66,C.wall);
  R(b,139,16,2,66,C.wallEdge);
  R(b,11,16,130,1,C.parapet);
  R(b,55,12,40,4,C.roofBox); R(b,55,12,40,1,C.roofBoxHi);

  /* --- вывеска smartwork GROUP --- */
  const lx = 38;
  let x = text(b,'smart',lx,20,C.logoO); x = text(b,'work',x+1,20,C.logoG);
  const right = x-1;
  text(b,'GROUP',right-textW('GROUP')+1,26,C.logoG);
  R(b,right+1,20,1,1,C.logoG); // ®

  /* --- оранжевые ленты окон (левая часть фасада) --- */
  function band(y, pattern){
    R(b,12,y,92,8,C.orange);
    const total = pattern.reduce((s,p)=>s + (p[0]==='W' ? +p.slice(1)*5+1 : 5),0);
    let px = 12 + Math.floor((92-total)/2);
    for (const p of pattern){
      if (p[0]==='W'){
        const n = +p.slice(1);
        R(b,px,y+1,1,6,C.mull);
        for (let i=0;i<n;i++){ pushWin(px+1,y+1,4,6); R(b,px+5,y+1,1,6,C.mull); px+=5; }
        px+=1;
      } else { if (p==='D') R(b,px,y+1,5,6,C.dark); px+=5; }
    }
  }
  band(32,['W4','D','W3','O','W4','D','W3']);
  band(43,['W3','D','W3','D','W3','O','W3','D','W2']);

  /* --- правая часть: окна парами + оранжевая вставка --- */
  function win(x,y,w,h){ R(b,x,y,w,h,C.mull); pushWin(x+1,y+1,w-2,h-2); }
  [32,43].forEach(y=>{ win(108,y,6,8); win(115,y,6,8); R(b,122,y,4,8,C.orange); win(127,y,6,8); });

  /* --- первый этаж --- */
  R(b,11,54,94,28,C.ground); R(b,11,54,94,1,C.groundEdge);
  // ворота
  R(b,16,60,14,22,'#4a4f55'); for (let i=17;i<30;i+=3) R(b,i,60,1,22,'#3f444a');
  // дверь
  R(b,35,63,6,19,C.mull); pushWin(36,64,4,9);
  // стеклянные витрины
  R(b,46,59,12,23,C.mull); pushWin(47,60,4,21); pushWin(52,60,5,21);
  R(b,70,59,12,23,C.mull); pushWin(71,60,4,21); pushWin(76,60,5,21);
  // табличка
  R(b,60,61,8,5,'#f4f6f8'); R(b,61,62,2,1,'#2f5aa8'); R(b,64,62,3,1,'#2f5aa8'); R(b,61,64,6,1,'#9aa3ad');
  // флаги
  const flags = [['#2e8b3e','#fff','#d62828'],['#ff9933','#fff','#138808'],['#ffcd00','#003893','#ce1126'],['#0057b7','#ffd700'],['#fff','#dc143c']];
  flags.forEach((f,i)=>{
    const fx = 85+i*4; R(b,fx,57,1,9,'#d5d8dc');
    if (f.length===3){ R(b,fx+1,57,1,3,f[0]); R(b,fx+2,57,1,3,f[1]); R(b,fx+3,57,1,3,f[2]); }
    else { R(b,fx+1,57,3,1,f[0]); R(b,fx+1,58,3,2,f[1]); }
  });
  // правая часть первого этажа
  [107,118,129].forEach(wx=>{ R(b,wx,58,9,24,C.mull); pushWin(wx+1,59,7,22); });

  /* --- новогодний декор: снег на крыше, венок, снеговик, сугробы --- */
  R(b,10,15,132,2,C.snow); R(b,54,11,42,1,C.snow);
  for (let i=12;i<140;i+=3+Math.floor(rnd()*4)) R(b,i,17,1,1+Math.floor(rnd()*2),C.snow);
  // венок на воротах
  [[0,-3],[1,-3],[-1,-3],[2,-2],[-2,-2],[3,-1],[-3,-1],[3,0],[-3,0],[3,1],[-3,1],[2,2],[-2,2],[1,3],[-1,3],[0,3]]
    .forEach(([dx,dy])=>R(b,23+dx,67+dy,1,1,(dx+dy)%2?'#1f7a3a':'#2d8a4c'));
  R(b,22,70,3,1,'#e0182d'); R(b,23,71,1,2,'#e0182d');
  // земля в снегу
  R(b,0,82,PW,8,C.snow2); R(b,0,82,PW,1,C.snow); R(b,0,88,PW,2,C.snow3);
  for (let i=0;i<PW;i+=5+Math.floor(rnd()*6)) R(b,i,81,2+Math.floor(rnd()*3),1,C.snow);
  // снеговик
  R(b,96,78,7,5,C.snow); R(b,95,79,9,3,C.snow); R(b,97,74,5,4,C.snow); R(b,98,71,3,3,C.snow);
  R(b,97,70,5,1,'#222'); R(b,98,67,3,3,'#222'); R(b,98,73,4,1,C.orange); R(b,101,74,1,2,C.orange);
  R(b,98,72,1,1,'#222'); R(b,100,72,1,1,'#222'); R(b,101,72,1,1,'#ff8c1a');
  R(b,99,75,1,1,'#222'); R(b,99,77,1,1,'#222');

  /* --- ёлки --- */
  const treeLights = [];
  function tree(cx, baseY){
    R(b,cx-1,baseY-3,2,3,'#6b4226');
    const half = [0,1,1,2,2,3,1,2,3,4,4,2,3,4,5,5,6,6];
    half.forEach((h,r)=>{
      const y = baseY-21+r;
      R(b,cx-h,y,2*h+1,1,'#1e7a3e'); R(b,cx-h,y,h,1,'#165f31');
      if (h>1 && r%2===0) treeLights.push({x:cx-h+1+Math.floor(rnd()*(2*h-1)), y});
    });
    treeLights.push({x:cx, y:baseY-22, star:true});
  }
  tree(5,84); tree(144,84);

  /* --- гирлянды --- */
  const bulbs = []; const bcol = ['#ff4d4d','#ffd84d','#4dc3ff','#7dff7a','#ff9a2a'];
  function garland(y0){
    let k=0;
    for (let gx=12; gx<=140; gx++){
      const y = y0 + Math.round(2*Math.sin(Math.PI*((gx-12)%16)/16));
      R(b,gx,y,1,1,'#2b3b2e');
      if ((gx-12)%4===2) bulbs.push({x:gx,y:y+1,c:bcol[k++%bcol.length]});
    }
  }
  garland(17); garland(52);

  /* --- анимация --- */
  const flakes = Array.from({length:38},()=>({x:Math.random()*PW,y:Math.random()*PH,v:0.25+Math.random()*0.45,d:Math.random()*6}));
  function sleigh(t){
    const cyc = 260, p = (t%cyc)/cyc;
    const sx = Math.round(PW+20 - p*(PW+70)), sy = 4 + Math.round(Math.sin(t/7));
    if (sx < -50 || sx > PW+20) return;
    // олени
    [0,9].forEach(o=>{
      const dx = sx+o, up = (Math.floor(t/4)+o)%2;
      R(g,dx,sy+2,5,2,'#8b5a2b'); R(g,dx-1,sy+1,2,2,'#8b5a2b'); R(g,dx-1,sy,1,1,'#c9a06b'); R(g,dx,sy-1,1,1,'#c9a06b');
      R(g,dx+1,sy+4,1,1+up,'#6b4226'); R(g,dx+3,sy+4,1,2-up,'#6b4226');
    });
    R(g,sx-2,sy+1,1,1,'#ff3b3b'); // нос Рудольфа
    R(g,sx+4,sy+3,15,1,'#d9b45a'); // упряжь
    // сани и Санта
    R(g,sx+19,sy+1,7,4,'#d62828'); R(g,sx+19,sy+5,8,1,'#f6c94c'); R(g,sx+26,sy+4,1,1,'#f6c94c');
    R(g,sx+21,sy-2,3,3,'#d62828'); R(g,sx+21,sy-3,2,1,'#fff'); R(g,sx+21,sy,2,1,'#fff');
    R(g,sx+24,sy,2,2,'#8b5a2b');
  }

  let t = 0, last = 0;
  function frame(ts){
    requestAnimationFrame(frame);
    if (ts - last < 83) return; last = ts; t++;
    g.clearRect(0,0,PW,PH);
    sleigh(t);
    g.drawImage(base,0,0);
    if (t%40===0){ const w = windows[Math.floor(Math.random()*windows.length)]; w.lit = !w.lit; }
    for (const w of windows){
      R(g,w.x,w.y,w.w,w.h, w.lit ? C.lit : C.off);
      R(g,w.x,w.y,1,Math.min(2,w.h), w.lit ? C.litHi : C.offHi);
    }
    bulbs.forEach((bl,i)=>R(g,bl.x,bl.y,1,1, (i+Math.floor(t/5))%3 ? bl.c : '#5a4a3a'));
    treeLights.forEach((l,i)=>{
      if (l.star) R(g,l.x,l.y,1,1, t%10<6 ? '#ffe066' : '#f6c94c'), R(g,l.x-1,l.y+1,3,1,'#f6c94c');
      else if ((i+Math.floor(t/4))%2) R(g,l.x,l.y,1,1,bcol[i%bcol.length]);
    });
    for (const f of flakes){
      f.y += f.v; f.d += 0.08; const fx = Math.round(f.x + Math.sin(f.d));
      if (f.y > 84){ f.y = -2; f.x = Math.random()*PW; }
      R(g,fx,Math.round(f.y),1,1,'#fff');
    }
  }

  function fit(){
    const w = cvs.parentElement.clientWidth || 300;
    const s = w >= 300 ? Math.min(3, Math.floor(w/PW)) : w/PW;
    cvs.style.width = Math.round(PW*s)+'px'; cvs.style.height = Math.round(PH*s)+'px';
  }
  fit(); addEventListener('resize', fit);
  requestAnimationFrame(frame);
})();
