/* 海湾扫雷 / 彩点画板。只使用宿主提供的游戏存档。 */
(() => {
  'use strict';
  const mounted = new Map();
  const svg = (paths, box=16) => `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
  const flag = svg('<path fill="#1e354d" d="M6 1h2v11h3v1h2v2H2v-2h2v-1h2z"/><path fill="#af2031" d="M7 1h3v1h2v1h2v3h-3v1H7z"/><path fill="#ff4a36" d="M7 1h3v1h2v1h2v2h-4v1H7z"/><path fill="#ffad81" d="M8 2h2v1H8z"/><path fill="#5684a5" d="M4 13h7v1H4z"/>');
  const mine = svg('<path fill="#17263e" d="M7 0h2v3h2V2h1V1h2v2h-1v1h-1v1h1v2h3v2h-3v2h-1v1h1v1h1v2h-2v-1h-1v-1H9v3H7v-3H5v1H4v1H2v-2h1v-1h1v-1H3V9H0V7h3V5h1V4H3V3H2V1h2v1h1v1h2z"/><path fill="#41546c" d="M5 4h5v1h1v4h-1v1H5V9H4V6h1z"/><path fill="#fff" d="M6 5h3v1H7v2H5V6h1z"/>');
  const clock = svg('<path fill="#244968" d="M5 0h6v2H9v1h2v1h1V3h1V2h1v1h1v1h-1v1h-1v1h1v5h-1v2h-2v1H5v-1H3v-2H2V6h1V5h1V4h1V3h2V2H5z"/><path fill="#fff" d="M6 4h4v1h2v2h1v3h-1v2h-2v1H6v-1H4v-2H3V7h1V5h2z"/><path fill="#cf3841" d="M7 5h2v4h2v1H7z"/>');
  function gull(mode) {
    const eyes = mode==='lost' ? 'M7 9h1v1h1V9h1v1H9v1h1v1H9v-1H8v1H7v-1h1v-1H7zM14 9h1v1h1V9h1v1h-1v1h1v1h-1v-1h-1v1h-1v-1h1v-1h-1z'
      : mode==='won' ? 'M6 10h1V9h3v1h1v1H9v-1H8v1H6zM13 10h1V9h3v1h1v1h-2v-1h-1v1h-2z'
      : 'M7 9h2v3H7zM15 9h2v3h-2z';
    return svg(`<path fill="#243d5d" d="M9 2h2v1h2V1h2v3h2v1h2v2h1v5h1v3h2v2h-1v1h-4v2h-3v1H9v-1H6v-2H2v-1H1v-2h2v-3h1V7h1V5h2V4h2z"/>
      <path fill="#d2e6f4" d="M5 8h14v5h1v2h2v2h-5v2h-3v1h-4v-1H7v-2H2v-2h2v-2h1z"/>
      <path fill="white" d="M10 3h1v1h2v1h1V3h1v2h1v1h2v2h1v5h-1v2h-2v2H8v-2H6v-2H5V8h1V6h2V5h3V4h-1z"/>
      <path fill="#283747" d="${eyes}"/><path fill="#fba893" d="M5 12h3v2H5zM16 12h3v2h-3z"/>
      <path fill="#bf6117" d="M10 11h4v1h1v2h-2v1h-2v-1H9v-2h1zM8 20h3v2H7v-1h1zM13 20h3v1h1v1h-4z"/>
      <path fill="#ffca32" d="M10 12h4v1h-4zM8 20h2v1H8zM14 20h2v1h-2z"/>`,24);
  }
  function seascape() {
    return `<svg class="pt-sky" viewBox="0 0 400 62" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="#fff" opacity=".77" d="M1 16h16V9h15V6h18v3h10v4h7v3h15v4H1zM103 14h6v-4h9V7h15v3h7v4h12v3h-49zM235 20h8v-5h11v-3h8v4h10v5h9v3h-46zM315 8h9V4h13V1h30v4h4v4h20v4h-76z"/>
      <path fill="#659eb8" d="M0 35h30v-4h21v-4h18v3h14v4h21v3h32v-4h16v-4h17v4h11v4h44v-6h14v-4h14v5h7v5h23v-4h29v-3h14v-4h11v6h21v6h43v6H0z"/>
      <path fill="#337da7" d="M0 28h23v9h18v2h45v-4h7v-2h12v4h7v2h121v-2h17v-2h9v4h78v-4h10v-3h28v-3h25v13H0z"/>
      <path fill="#2878ab" d="M0 42h400v20H0z"/><path fill="#3b9dca" d="M0 42h400v11h-58v-4h-63v5h-32v-3h-82v4H85v-7H44v4H0z"/>
      <path fill="#a1ecf8" d="M0 41h400v2H0zM55 47h11v2H55zM141 51h32v2h-32zM122 55h22v2h-22zM26 57h49v2H26zM165 45h24v2h-24zM261 55h19v2h-19zM294 46h24v2h-24zM333 56h35v2h-35zM214 48h17v2h-17z"/>
      <path fill="#294866" d="M65 47h10v-5h18v-3h15V22h-2v-3h3v-7h3V9h5v3h3v7h3v3h-2v17h9v3h6v4h8v3H65z"/>
      <path fill="#fbfaf1" d="M110 22h9v17h-9z"/><path fill="#fd6541" d="M110 26h9v6h-9zM110 13h2v-2h5v2h2v2h-9z"/>
      <path fill="#ffd954" d="M111 16h7v3h-7z"/><path fill="#264c72" d="M113 35h3v6h-3zM218 14h5v2h4v-2h5v2h-4v2h-6v-2h-4zM235 7h4v2h2V7h4v2h-3v2h-4V9h-3zM150 21h4v2h2v-2h4v2h-3v2h-4v-2h-3z"/>
      <path fill="#f9f6da" d="M275 39v-6h3v-5h3v-5h3v-6h2v22zM288 39V23h2v6h3v5h3v5z"/><path fill="#c63e37" d="M286 15h8v3h-8zM271 41h30v3h-3v2h-24v-2h-3z"/>
    </svg>`;
  }
  // Mine, revealed and flag bits in each square, encoded as a single digit.
  const levels = [['浅滩',9,10],['港湾',13,27],['外海',17,56]];
  function games(root, store, save, sound, signal) {
    const $ = s => root.querySelector(s);
    const old = store.bay;
    let level = levels[old?.level] ? old.level : 0;
    let size, total, board, stage, elapsed, last, hit, marker, cells, neighbors;
    let lastTick = -1, visible = !document.hidden;
    const best = Array.isArray(store.bayScores) ? store.bayScores : [];
    root.innerHTML = `<div class="pt-tools pt-levels">${levels.map(([label,n,m],i) =>
        `<button type="button" data-level="${i}" title="${n} × ${n}，${m} 枚水雷">${label} ${n}×${n}</button>`).join('')}
      <button type="button" class="pt-marker" title="左键切换为插旗操作，右键始终可以插旗">${flag}插旗</button></div>
      <div class="pt-sea">${seascape()}
        <div class="pt-meter" title="剩余旗数">${flag}<output class="pt-count"></output></div>
        <button type="button" class="pt-gull" aria-label="再来一局" title="点海鸥重新开始"></button>
        <div class="pt-meter" title="本局用时（秒）">${clock}<output class="pt-time"></output></div>
      </div>
      <div class="pt-water"><div class="pt-board" role="group" aria-label="海湾雷区"></div></div>
      <div class="pt-scores"><span role="status"></span><span></span></div>`;
    const bar = $('.pt-scores span');
    const record = $('.pt-scores span:last-child');
    const grid = $('.pt-board');
    function tick() {
      const now = performance.now();
      if (stage==='live' && visible) elapsed += now-last;
      visible = !document.hidden;
      last = now;
      const seconds = stage==='won' ? Math.max(1,Math.ceil(elapsed/1000)) : Math.floor(elapsed/1000);
      if (seconds!==lastTick) {
        $('.pt-time').textContent = String(Math.min(seconds,9999)).padStart(3,'0');
        lastTick = seconds;
      }
    }
    function persist() {
      tick();
      store.bay = {level,stage,hit,elapsed:Math.round(elapsed),board:board.join('')};
      store.bayScores = best;
      save();
    }
    function setup(i, resume) {
      level = i;
      [,size,total] = levels[i];
      let count = size*size;
      const ok = resume && typeof old?.board==='string' && old.board.length===count &&
        /^[01245]+$/.test(old.board) && ['new','live','won','lost'].includes(old.stage);
      board = ok ? Array.from(old.board, Number) : Array(count).fill(0);
      stage = ok ? old.stage : 'new';
      elapsed = ok ? Number(old.elapsed)||0 : 0;
      hit = ok ? old.hit : -1;
      last = performance.now();
      marker = false;
      neighbors = board.map((_,id) => {
        const list = [], x = id%size;
        for (let dx=-1; dx<=1; dx++) for (let dy=-1; dy<=1; dy++) {
          let j = id+dy*size+dx;
          if (j!==id && j>=0 && j<count && x+dx>=0 && x+dx<size) list.push(j);
        }
        return list;
      });
      grid.style.setProperty('--cells',size);
      grid.innerHTML = board.map((_,id)=>`<button type="button" tabindex="${id ? -1 : 0}" data-cell="${id}"></button>`).join('');
      cells = Array.from(grid.children);
      root.querySelectorAll('[data-level]').forEach((button,k)=>button.setAttribute('aria-pressed',k===i));
      $('.pt-marker').setAttribute('aria-pressed','false');
      paint();
      tick();
    }
    function count(id, mask) {
      return neighbors[id].reduce((n,k) => n+Number(!!(board[k]&mask)),0);
    }
    function paint() {
      const lost = stage==='lost';
      const won = stage==='won';
      $('.pt-count').textContent = String(total-board.filter(c=>c&4).length).padStart(3,'0');
      $('.pt-gull').innerHTML = gull(stage);
      bar.textContent = won ? '已排完！点海鸥再来一局' : lost ? '触雷了。点海鸥再来一局' :
        marker ? '插旗中，再点「插旗」切回翻格' : '右键插旗，点数字翻开周围';
      record.textContent = `胜 ${best[level]?.wins||0}　最快 ${best[level]?.time || '—'} 秒`;
      for (let i=0;i<board.length;i++) {
        const cell = cells[i], b = board[i];
        let html = '', state = '', name = '未翻开';
        if (b&4) {
          html = flag;
          name = '已插旗';
          if (lost && !(b&1)) { state = 'pt-miss'; name = '错旗'; }
        } else if (lost && (b&1)) {
          html = mine;
          state = i===hit ? 'pt-hit' : 'pt-open';
          name = '水雷';
        } else if (b&2) {
          const n = count(i,1);
          state = 'pt-open pt-n'+n;
          html = n ? String(n) : '';
          name = n ? '周围有'+n+'枚水雷' : '空地';
        }
        if (cell._state!==state || cell._face!==html) {
          cell._state = cell.className = state;
          cell.innerHTML = cell._face = html;
          cell.setAttribute('aria-label',`${Math.floor(i/size)+1}行${i%size+1}列 ${name}`);
        }
      }
    }
    function seed(first) {
      const eligible = board.map((_,k)=>k).filter(k=>k!==first && !neighbors[first].includes(k));
      for (let j=0;j<total;j++) {
        const index = Math.floor(Math.random()*eligible.length);
        board[eligible.splice(index,1)[0]] |= 1;
      }
      stage='live';
      last=performance.now();
    }
    function play(i, mark) {
      if (!['new','live'].includes(stage)) return;
      if (mark) {
        if (board[i]&2) return;
        if (!(board[i]&4) && board.filter(c=>c&4).length>=total) {
          bar.textContent = '旗用完了，右键收回一面旗';
          return;
        }
        board[i] ^= 4;
      } else {
        if (board[i]&4) return;
        if (stage==='new') seed(i);
        let pending = [i];
        if (board[i]&2) {
          if (count(i,1)!==count(i,4)) {
            bar.textContent = '旗数与数字相同才能连翻';
            return;
          }
          pending = [...neighbors[i]];
        }
        while (pending.length) {
          const k = pending.pop();
          if (board[k]&6) continue;
          if (board[k]&1) { tick(); stage='lost'; hit=k; break; }
          board[k] |= 2;
          if (!count(k,1)) pending.push(...neighbors[k]);
        }
        if (stage!=='lost' && board.every(c=>c&3)) {
          tick(); stage='won';
          const prior = best[level];
          best[level] = {wins:(prior?.wins||0)+1, time: Math.min(prior?.time || Infinity,Math.max(1,Math.ceil(elapsed/1000)))};
          board = board.map(c => c&1 ? 5 : c);
        }
      }
      paint();
      persist();
      sound(stage==='won' ? 'win' : stage==='lost' ? 'bad' : 'click');
    }
    function focus(id) {
      grid.querySelector('[tabindex="0"]').tabIndex=-1;
      cells[id].tabIndex=0;
      cells[id].focus({preventScroll:true});
    }
    root.addEventListener('click',e=>{
      const b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-cell')) {
        focus(+b.dataset.cell);
        play(+b.dataset.cell, marker);
      } else if (b.matches('.pt-marker')) {
        marker=!marker;
        b.setAttribute('aria-pressed',marker);
        paint();
      } else if (b.matches('.pt-gull,[data-level]')) {
        if (+b.dataset.level===level) return;
        setup(b.matches('.pt-gull') ? level : +b.dataset.level,false);
        persist();
        sound('click');
      }
    },{signal});
    grid.addEventListener('contextmenu',e=>{
      e.preventDefault();
      e.stopPropagation();
      const b = e.target.closest('[data-cell]');
      if (b) { focus(+b.dataset.cell); play(+b.dataset.cell,true); }
    },{signal});
    grid.addEventListener('keydown',e=>{
      const id = +e.target.dataset.cell;
      const offset = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-size,ArrowDown:size}[e.key];
      if (offset) {
        e.preventDefault();
        if (cells[id+offset]) focus(id+offset);
      } else if (e.key.toLowerCase()==='f' && !e.repeat) play(id,true);
    },{signal});
    setup(level,true);
    const timer = setInterval(tick,250);
    document.addEventListener('visibilitychange',tick,{signal});
    window.addEventListener('pagehide',persist,{signal});
    return ()=>{ clearInterval(timer); persist(); };
  }

  const W=144, H=90;
  // Each saved run is a length byte followed by RGB. No photographs or real files.
  function pack(pixels) {
    let out='';
    for (let i=0;i<pixels.length;) {
      let j=i+1, c=pixels[i];
      while (j<i+255 && j<pixels.length && pixels[j]===c) j++;
      out+=String.fromCharCode(j-i,c>>>16,c>>>8&255,c&255);
      i=j;
    }
    return btoa(out);
  }
  function unpack(encoded) {
    const pixels = new Uint32Array(W*H).fill(0xffffff);
    if (encoded && typeof encoded==='string' && encoded.length<=W*H*6) {
      try {
        const runs = atob(encoded);
        for (let i=0,p=0;i+3<runs.length;i+=4) {
          const next = p+runs.charCodeAt(i);
          const col = (runs.charCodeAt(i+1)<<16) | (runs.charCodeAt(i+2)<<8) | runs.charCodeAt(i+3);
          pixels.fill(col,p,next);
          p=next;
        }
      } catch { pixels.fill(0xffffff); }
    }
    return pixels;
  }
  const paintTools = [
    ['pen','铅笔','<path fill="#674624" d="M1 11L11 1h2l2 2v2L5 15H1z"/><path fill="#ffd24e" d="M2 11l8-8 3 3-8 8z"/><path fill="#ffecc2" d="M2 11l3 3H2z"/><path fill="#df6954" d="M10 3l2-2 3 3-2 2z"/>'],
    ['rubber','橡皮','<path fill="#6f5060" d="M1 10l8-8h2l5 5-8 8H6z"/><path fill="#96d6e7" d="M2 10l4-4 4 4-4 4z"/><path fill="#ff9d96" d="M7 5l3-3 5 5-3 3z"/><path fill="#fff" d="M3 10l3-3 1 1-3 3z"/>'],
    ['bucket','油漆桶','<path fill="#365977" d="M1 8l7-7 7 7-7 7H7L1 9z"/><path fill="#fefefe" d="M2 8l6-6 6 6z"/><path fill="#388fd2" d="M2 8h11l-6 6zM14 10l2 4-2 2-2-2z"/><path fill="none" stroke="#203f60" d="M7 7V1H3v5"/>'],
    ['pick','吸管','<path fill="#27496b" d="M1 13l9-9 2 2-9 9H1zM8 3l3-3h2l3 3v2l-3 3z"/><path fill="#a8e9eb" d="M3 12l6-6 1 1-6 6z"/><path stroke="#20425b" stroke-width="2" d="M6 3l7 7"/>'],
    ['line','直线','<path stroke="#325477" stroke-width="2" d="M1 14L15 2"/><path fill="#54a7f2" d="M1 13h3v3H1zM12 1h3v3h-3z"/>'],
    ['rect','矩形','<rect x="1" y="3" width="14" height="10" fill="#d2edff" stroke="#385b81" stroke-width="2"/>'],
    ['ellipse','椭圆','<ellipse cx="8" cy="8" rx="7" ry="5" fill="#d2edff" stroke="#385b81" stroke-width="2"/>'],
    ['solid','实心矩形','<rect x="1" y="3" width="14" height="10" fill="#4485bc" stroke="#385b81" stroke-width="2"/>']
  ];
  const palette = [0x202831,0x77889b,0x861b2c,0xe2462f,0xf8971a,0xffd930,0x62b016,0x09845b,0x0088a9,0x1954bd,0x392484,0x903590,0xffffff,0xcdd8e0,0xffadad,0xff785a,0xffc86f,0xfff699,0xb7e67a,0x79e8cb,0x7deaff,0x7bb6ff,0xaa9ffe,0xfaa0da];
  const hex = c=>'#'+c.toString(16).padStart(6,'0');
  const isColor = c=>Number.isInteger(c) && c>=0 && c<=0xffffff;
  function paint(root, store, save, sound, signal) {
    const $ = s=>root.querySelector(s);
    const previous = store.doodle || {};
    let ink = isColor(previous.ink) ? previous.ink : palette[0];
    let paper = isColor(previous.paper) ? previous.paper : 0xffffff;
    let tool = 'pen', width = 1, zoom = 1;
    let pixels = unpack(previous.runs), stroke;
    const undo=[], redo=[];
    root.innerHTML = `<div class="pt-tools pt-actions">
        <button type="button" data-cmd="undo" title="撤销 Ctrl+Z">撤销</button>
        <button type="button" data-cmd="redo" title="重做 Ctrl+Y">重做</button>
        <button type="button" data-cmd="clear">清空</button>
        <button type="button" data-cmd="grid" aria-pressed="false">网格</button>
        <button type="button" data-cmd="minus" title="缩小" disabled>−</button>
        <span class="pt-zoom">1×</span>
        <button type="button" data-cmd="plus" title="放大">＋</button>
      </div>
      <div class="pt-easel">
        <div class="pt-kit">${paintTools.map(([id,title,path])=>`<button type="button" aria-label="${title}" title="${title}" data-tool="${id}" aria-pressed="${id===tool}">${svg(path)}</button>`).join('')}
          <div class="pt-pens">${[1,2,4,7].map(w=>`<button type="button" title="${w} 像素" aria-label="${w} 像素" data-width="${w}" aria-pressed="${w===1}"><i style="height:${w}px"></i></button>`).join('')}</div>
        </div>
        <div class="pt-studio"><div class="pt-paper"><canvas width="${W}" height="${H}" tabindex="0" aria-label="画布，左键画前景，右键画背景"></canvas></div></div>
      </div>
      <div class="pt-colors"><button type="button" class="pt-swap" data-cmd="swap" title="交换前景色和背景色" aria-label="交换颜色"><i></i><i></i></button>
        <div class="pt-chips">${palette.map(c=>`<button type="button" title="${hex(c)}" aria-label="${hex(c)}" style="background:${hex(c)}" data-color="${c}"></button>`).join('')}</div>
        <button type="button" data-cmd="custom">自选色…</button>
      </div>
      <div class="pt-scores"><span>铅笔 · 左键前景，右键背景</span><span class="pt-pos"></span><span class="pt-size">${W} × ${H}</span></div>
      <div class="pt-dialog" hidden><div role="dialog" aria-label="彩点画板"><div class="pt-prompt"></div>
        <div class="pt-mix">${['红','绿','蓝'].map(label=>`<label>${label}<input type="range" min="0" max="255"></label>`).join('')}
          <div><i></i><input type="text" maxlength="7" aria-label="十六进制颜色"></div>
        </div>
        <div><button type="button" data-cmd="yes">确定</button> <button type="button" data-cmd="no">取消</button></div>
      </div></div>`;
    const canvas=$('canvas'), ctx=canvas.getContext('2d',{alpha:false});
    const area=$('.pt-studio'), sheet=$('.pt-paper');
    const image=ctx.createImageData(W,H), bytes=image.data;
    function draw() {
      for(let i=0,j=0;i<pixels.length;i++) {
        const c=pixels[i];
        bytes[j++]=c>>>16;
        bytes[j++]=c>>>8&255;
        bytes[j++]=c&255;
        bytes[j++]=255;
      }
      ctx.putImageData(image,0,0);
    }
    function state() {
      $('[data-cmd="undo"]').disabled=!undo.length;
      $('[data-cmd="redo"]').disabled=!redo.length;
      $('.pt-swap i').style.background=hex(paper);
      $('.pt-swap i+ i').style.background=hex(ink);
      $('.pt-scores span').textContent=paintTools.find(t=>t[0]===tool)[1]+' · 左键前景，右键背景';
      root.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===tool));
      root.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.width===width));
    }
    function persist() {
      store.doodle={ink,paper,runs:pack(pixels)};
      state();
      save();
    }
    function fit() {
      if (!area.clientWidth || !area.clientHeight) return;
      const scale=Math.min((area.clientWidth-14)/W,(area.clientHeight-14)/H)*zoom;
      sheet.style.width=Math.round(W*scale)+'px';
      sheet.style.height=Math.round(H*scale)+'px';
      $('.pt-zoom').textContent=zoom+'×';
      $('[data-cmd="minus"]').disabled=zoom===1;
      $('[data-cmd="plus"]').disabled=zoom===4;
    }
    const resize = new ResizeObserver(fit);
    resize.observe(area);
    function remember(before) {
      if (!before.some((c,i)=>pixels[i]!==c)) return;
      if (undo.length>=24) undo.shift();
      undo.push(before);
      redo.length=0;
      persist();
    }
    function restore(from,to) {
      if (!from.length) return;
      to.push(pixels);
      pixels=from.pop();
      draw();
      persist();
    }
    function coords(e) {
      const rect=canvas.getBoundingClientRect();
      return [Math.max(0,Math.min(W-1,Math.floor((e.clientX-rect.left)*W/rect.width))),
        Math.max(0,Math.min(H-1,Math.floor((e.clientY-rect.top)*H/rect.height)))];
    }
    function dab(x,y) {
      const dx=x-Math.floor(width/2), dy=y-Math.floor(width/2);
      for (let row=Math.max(0,dy);row<Math.min(H,dy+width);row++) {
        pixels.fill(stroke.color,row*W+Math.max(0,dx),row*W+Math.min(W,dx+width));
      }
    }
    function line(x,y,u,v) {
      const steps=Math.max(Math.abs(x-u),Math.abs(y-v));
      dab(x,y);
      for(let i=1;i<=steps;i++) dab(Math.round(x+(u-x)*i/steps),Math.round(y+(v-y)*i/steps));
    }
    function flood(x,y) {
      const old=pixels[y*W+x], color=stroke.color;
      if (old===color) return;
      const queue=[y*W+x];
      while(queue.length) {
        const i=queue.pop();
        if(pixels[i]!==old) continue;
        pixels[i]=color;
        if(i%W) queue.push(i-1);
        if(i%W!==W-1) queue.push(i+1);
        if(i>=W) queue.push(i-W);
        if(i+W<pixels.length) queue.push(i+W);
      }
    }
    function trace(u,v) {
      const [x,y]=stroke.from;
      if(tool==='pen'||tool==='rubber') {
        line(x,y,u,v);
        stroke.from=[u,v];
      } else if(tool==='bucket') flood(x,y);
      else {
        pixels.set(stroke.before);
        if(tool==='line') line(x,y,u,v);
        if(tool==='rect') { line(x,y,x,v); line(x,y,u,y); line(x,v,u,v); line(u,y,u,v); }
        if(tool==='solid') {
          for(let j=Math.min(y,v);j<=Math.max(y,v);j++) pixels.fill(stroke.color,j*W+Math.min(x,u),j*W+Math.max(x,u)+1);
        }
        if(tool==='ellipse') {
          const rx=(u-x)/2, ry=(v-y)/2, steps=Math.max(4,Math.ceil(9*Math.max(Math.abs(rx),Math.abs(ry))));
          let a=u,b=Math.round(y+ry);
          for(let i=1;i<=steps;i++) {
            const rad=2*Math.PI*i/steps, p=Math.round(x+rx+rx*Math.cos(rad)), q=Math.round(y+ry+ry*Math.sin(rad));
            line(a,b,p,q);
            a=p; b=q;
          }
        }
      }
      draw();
    }
    function stop(e) {
      if (!stroke || (e && e.pointerId!==stroke.id)) return;
      const before=stroke.before;
      stroke=null;
      remember(before);
    }
    const dialog=$('.pt-dialog'), mix=$('.pt-mix'), text=mix.querySelector('input[type=text]'), sliders=Array.from(mix.querySelectorAll('input[type=range]'));
    function mixColor(c) {
      sliders.forEach((el,i)=>el.value=c>>>(16-8*i)&255);
      text.value=hex(c);
      mix.querySelector('i').style.background=hex(c);
      $('[data-cmd="yes"]').disabled=false;
    }
    mix.addEventListener('input',e=>{
      if(e.target===text) {
        if(/^#?[0-9a-f]{6}$/i.test(text.value)) mixColor(parseInt(text.value.replace('#',''),16));
        else $('[data-cmd="yes"]').disabled=true;
      } else mixColor(sliders.reduce((c,el)=>c*256+Number(el.value),0));
    },{signal});
    function command(cmd) {
      if(stroke || (!dialog.hidden && cmd!=='yes' && cmd!=='no')) return;
      switch(cmd) {
        case 'undo': restore(undo,redo); break;
        case 'redo': restore(redo,undo); break;
        case 'clear': case 'custom':
          dialog.hidden=false;
          $('.pt-prompt').textContent=cmd==='clear' ? '用背景色清空整张画布？' : '调配前景色';
          mix.hidden=cmd==='clear';
          mixColor(ink);
          $('[data-cmd="no"]').focus();
          break;
        case 'yes':
          if (mix.hidden) {
            const before=pixels.slice();
            pixels.fill(paper);
            draw(); remember(before);
          } else {
            ink=parseInt(text.value.slice(1),16); persist();
          }
          dialog.hidden=true;
          break;
        case 'no': dialog.hidden=true; break;
        case 'grid': $('[data-cmd="grid"]').setAttribute('aria-pressed',sheet.classList.toggle('pt-grid')); break;
        case 'plus': case 'minus': zoom*=cmd==='plus'?2:0.5; fit(); break;
        case 'swap': [ink,paper]=[paper,ink]; persist(); break;
      }
      sound('click');
    }
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b || stroke) return;
      if(b.dataset.cmd) return command(b.dataset.cmd);
      if(!dialog.hidden) return;
      if(b.dataset.tool) tool=b.dataset.tool;
      if(b.dataset.width) width=+b.dataset.width;
      if(b.dataset.color) { ink=+b.dataset.color; persist(); }
      state();
    },{signal});
    root.addEventListener('keydown',e=>{
      if(!dialog.hidden) {
        if(e.key==='Escape') { e.stopPropagation(); command('no'); }
        else if(e.key==='Enter' && e.target===text && !$('[data-cmd="yes"]').disabled) command('yes');
      } else if (e.ctrlKey && /^[zy]$/i.test(e.key)) {
        e.preventDefault(); e.stopPropagation();
        command(e.key.toLowerCase()==='y'||e.shiftKey?'redo':'undo');
      }
    },{signal});
    root.addEventListener('contextmenu',e=>{
      e.preventDefault();
      e.stopPropagation();
      const chip=e.target.closest('[data-color]');
      if(chip && !stroke && dialog.hidden) { paper=+chip.dataset.color; persist(); }
    },{signal});
    canvas.addEventListener('pointerdown',e=>{
      if(stroke || !dialog.hidden || ![0,2].includes(e.button)) return;
      e.preventDefault();
      canvas.focus({preventScroll:true});
      const [x,y]=coords(e);
      if(tool==='pick') {
        if(e.button===2) paper=pixels[y*W+x]; else ink=pixels[y*W+x];
        tool='pen'; persist(); return;
      }
      canvas.setPointerCapture(e.pointerId);
      const color=(tool==='rubber')!==(e.button===2) ? paper : ink;
      stroke={id:e.pointerId,from:[x,y],before:pixels.slice(),color};
      trace(x,y);
      if(tool==='bucket') stop();
    },{signal});
    canvas.addEventListener('pointermove',e=>{
      const [x,y]=coords(e);
      $('.pt-pos').textContent=x+', '+y;
      if(stroke && e.pointerId===stroke.id) trace(x,y);
    },{signal});
    canvas.addEventListener('pointerup',e=>{
      if(stroke && e.pointerId===stroke.id) trace(...coords(e));
      stop(e);
    },{signal});
    canvas.addEventListener('pointercancel',stop,{signal});
    canvas.addEventListener('lostpointercapture',stop,{signal});
    window.addEventListener('pagehide',()=>stop(),{signal});
    fit(); draw(); state();
    return ()=>{ resize.disconnect(); stop(); };
  }
  function destroy(id) {
    const remove=mounted.get(id);
    if (remove) { mounted.delete(id); remove(); }
  }
  function mount(id, el, store, save, sfx) {
    destroy(id);
    const build=id==='games' ? games : id==='paint' ? paint : null;
    if (!build) return;
    const root=document.createElement('div');
    root.className='pt-app pt-'+id;
    el.replaceChildren(root);
    const listeners=new AbortController();
    const cleanup=build(root,store,save||(()=>{}),sfx||(()=>{}),listeners.signal);
    mounted.set(id,()=>{ listeners.abort(); cleanup(); root.remove(); });
  }
  window.Pastime={mount,destroy};
})();
