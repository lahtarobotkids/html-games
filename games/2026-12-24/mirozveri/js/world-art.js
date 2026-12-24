/* Мирозвери — рисование мира на Canvas: тайлы, деревья, домики, персонажи и атмосфера. */
(function () {
  'use strict';

  const TILE = 48, VW = 960, VH = 600, TAU = Math.PI * 2;
  const INK = '#1c302e';
  const FONT = '"Trebuchet MS", "Segoe UI", Arial, sans-serif';
  const DISPLAY = 'Georgia, "Times New Roman", serif';

  function hash(x, y, s) {
    let h = (Math.imul((x | 0) + 113, 374761393) + Math.imul((y | 0) + 271, 668265263) + Math.imul((s | 0) + 19, 1274126177)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function rr(ctx, x, y, w, h, r) {
    const k = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + k, y);
    ctx.lineTo(x + w - k, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + k);
    ctx.lineTo(x + w, y + h - k);
    ctx.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
    ctx.lineTo(x + k, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - k);
    ctx.lineTo(x, y + k);
    ctx.quadraticCurveTo(x, y, x + k, y);
    ctx.closePath();
  }

  function ell(ctx, cx, cy, rx, ry, fill, stroke, lw) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
  }

  function shade(hex, amt) {
    let c = String(hex || '#777777').replace('#', '');
    if (c.length === 3) c = c.split('').map((s) => s + s).join('');
    const n = parseInt(c, 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt / 100 : v * amt / 100))));
    return '#' + [f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, '0')).join('');
  }

  function circle(ctx, x, y, r, fill) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill();
  }

  /* ——————————————————————— Статичные слои карт ——————————————————————— */

  let prepared = false;
  const baseLayers = {};
  const treeSprites = [];
  const rockSprites = [];

  function flowerDot(ctx, x, y, color, r) {
    const rad = r || 2;
    ctx.fillStyle = color;
    for (let i = 0; i < 5; i++) {
      const a = i * TAU / 5;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * rad, y + Math.sin(a) * rad, rad * .95, 0, TAU); ctx.fill();
    }
    circle(ctx, x, y, rad * .75, '#f6c956');
  }

  function grassBase(ctx, px, py, x, y) {
    const n = hash(x, y, 3);
    ctx.fillStyle = (x + y) & 1 ? '#7cbd78' : '#82c57e';
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = n > .5 ? 'rgba(50,120,83,.07)' : 'rgba(255,251,181,.055)';
    ctx.beginPath(); ctx.ellipse(px + 12 + n * 28, py + 15 + hash(x, y, 8) * 24, 18, 9, n * 2.2, 0, TAU); ctx.fill();
    for (let i = 0; i < 3; i++) {
      const gx = px + 6 + hash(x, y, 11 + i) * 36, gy = py + 13 + hash(x, y, 22 + i) * 31;
      ctx.strokeStyle = 'rgba(37, 101, 73, .36)'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.moveTo(gx + k * 1.4, gy); ctx.quadraticCurveTo(gx + k * 3, gy - 3, gx + k * 4.2, gy - 5 - (i === 0 ? 2 : 0)); ctx.stroke();
      }
    }
    const nf = hash(x, y, 31);
    if (nf < .2) {
      const fx = px + 9 + hash(x, y, 32) * 30, fy = py + 10 + hash(x, y, 33) * 28;
      const cols = ['#fff4d8', '#ffe17f', '#ffbdc9', '#fff1e1'];
      flowerDot(ctx, fx, fy, cols[Math.floor(hash(x, y, 36) * cols.length)], 1.8);
      if (nf < .09) flowerDot(ctx, fx + 8, fy + 7, cols[Math.floor(hash(x, y, 37) * cols.length)], 1.5);
    }
  }

  function edgeBumps(ctx, px, py, side) {
    ctx.fillStyle = '#7cbd78';
    const w = 5;
    if (side === 0) {
      ctx.fillRect(px, py, TILE, w);
      for (let i = 3; i < TILE; i += 9) { ctx.beginPath(); ctx.arc(px + i + hash(i, 1, 9) * 3, py + w, 4.6, 0, Math.PI); ctx.fill(); }
    } else if (side === 1) {
      ctx.fillRect(px, py + TILE - w, TILE, w);
      for (let i = 3; i < TILE; i += 9) { ctx.beginPath(); ctx.arc(px + i + hash(i, 2, 9) * 3, py + TILE - w, 4.6, Math.PI, TAU); ctx.fill(); }
    } else if (side === 2) {
      ctx.fillRect(px, py, w, TILE);
      for (let i = 3; i < TILE; i += 9) { ctx.beginPath(); ctx.arc(px + w, py + i + hash(i, 3, 9) * 3, 4.6, Math.PI * .5, Math.PI * 1.5); ctx.fill(); }
    } else {
      ctx.fillRect(px + TILE - w, py, w, TILE);
      for (let i = 3; i < TILE; i += 9) { ctx.beginPath(); ctx.arc(px + TILE - w, py + i + hash(i, 4, 9) * 3, 4.6, -Math.PI * .5, Math.PI * .5); ctx.fill(); }
    }
  }

  function pathBase(ctx, px, py, x, y, m) {
    ctx.fillStyle = hash(x, y, 41) > .5 ? '#e6ca96' : '#e2c58f';
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = 'rgba(255,246,213,.2)';
    ctx.beginPath(); ctx.ellipse(px + 10 + hash(x, y, 42) * 28, py + 9 + hash(x, y, 43) * 22, 15, 7, hash(x, y, 44) * 2, 0, TAU); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const sx = px + 5 + hash(x, y, 50 + i) * 38, sy = py + 7 + hash(x, y, 60 + i) * 34, sr = 1.2 + hash(x, y, 70 + i) * 1.6;
      ell(ctx, sx, sy, sr * 1.5, sr, i % 2 ? 'rgba(166,125,75,.27)' : 'rgba(255,244,214,.5)');
    }
    const t = m.terrain, H = t.length, W = t[0].length;
    const same = (nx, ny) => nx >= 0 && ny >= 0 && nx < W && ny < H && (t[ny][nx] === 'p' || t[ny][nx] === 's' || t[ny][nx] === 'b');
    const dirs = [[0, -1, 0], [0, 1, 1], [-1, 0, 2], [1, 0, 3]];
    dirs.forEach(([dx, dy, side]) => {
      const nx = x + dx, ny = y + dy;
      if (!same(nx, ny)) {
        const c = nx >= 0 && ny >= 0 && nx < W && ny < H ? t[ny][nx] : 'T';
        if (c === 's') {
          ctx.strokeStyle = 'rgba(72,79,63,.17)'; ctx.lineWidth = 2.5; ctx.beginPath();
          if (side === 0) { ctx.moveTo(px + 2, py + 2); ctx.lineTo(px + TILE - 2, py + 2); }
          else if (side === 1) { ctx.moveTo(px + 2, py + TILE - 2); ctx.lineTo(px + TILE - 2, py + TILE - 2); }
          else if (side === 2) { ctx.moveTo(px + 2, py + 2); ctx.lineTo(px + 2, py + TILE - 2); }
          else { ctx.moveTo(px + TILE - 2, py + 2); ctx.lineTo(px + TILE - 2, py + TILE - 2); }
          ctx.stroke();
        } else edgeBumps(ctx, px, py, side);
      }
    });
  }

  function stoneBase(ctx, px, py, x, y) {
    ctx.fillStyle = '#a5a38f'; ctx.fillRect(px, py, TILE, TILE);
    const n = hash(x, y, 73);
    const cols = ['#bebba5', '#b8b6a0', '#c4c1aa', '#b3b19b'];
    rr(ctx, px + 2.2, py + 2.2, TILE - 4.4, TILE - 4.4, 7);
    ctx.fillStyle = cols[Math.floor(n * cols.length)]; ctx.fill();
    ctx.strokeStyle = 'rgba(53,67,57,.26)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.17)'; ctx.lineWidth = 1.6; ctx.beginPath();
    ctx.moveTo(px + 8, py + 5.5); ctx.lineTo(px + TILE - 10, py + 5.5); ctx.stroke();
    if (n > .42) {
      ctx.strokeStyle = 'rgba(75,82,68,.27)'; ctx.lineWidth = 1.4; ctx.beginPath();
      const sx = px + 10 + hash(x, y, 75) * 20, sy = py + 10 + hash(x, y, 76) * 16;
      ctx.moveTo(sx, sy); ctx.lineTo(sx + 6, sy + 4); ctx.lineTo(sx + 3, sy + 9); ctx.lineTo(sx + 11, sy + 13); ctx.stroke();
    }
    if (n < .16) {
      ctx.fillStyle = 'rgba(91,143,91,.35)';
      ctx.beginPath(); ctx.ellipse(px + 10 + hash(x, y, 77) * 26, py + 35 + hash(x, y, 78) * 7, 8, 4, 0, 0, TAU); ctx.fill();
    }
  }

  function sandBase(ctx, px, py, x, y) {
    ctx.fillStyle = hash(x, y, 81) > .5 ? '#f0d69f' : '#ecd198'; ctx.fillRect(px, py, TILE, TILE);
    for (let i = 0; i < 5; i++) {
      const sx = px + 4 + hash(x, y, 84 + i) * 40, sy = py + 4 + hash(x, y, 90 + i) * 40;
      ell(ctx, sx, sy, 1.8 + hash(x, y, 96 + i) * 1.4, 1.1, i % 2 ? 'rgba(181,143,88,.32)' : 'rgba(255,246,212,.55)');
    }
    if (hash(x, y, 99) < .22) {
      const sx = px + 10 + hash(x, y, 100) * 26, sy = py + 10 + hash(x, y, 101) * 26;
      ctx.strokeStyle = 'rgba(182,130,90,.5)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(sx, sy, 4.2, Math.PI * .15, Math.PI * .8); ctx.stroke();
    }
  }

  function foamEdge(ctx, px, py, side) {
    ctx.strokeStyle = 'rgba(226, 250, 244, .78)'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath();
    if (side === 0) {
      for (let i = 0; i <= 8; i++) { const xx = px + i * 6, yy = py + 4 + Math.sin(i * 1.65 + px * .03) * 1.6; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    } else if (side === 1) {
      for (let i = 0; i <= 8; i++) { const xx = px + i * 6, yy = py + TILE - 4 - Math.sin(i * 1.6 + py * .03) * 1.6; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    } else if (side === 2) {
      for (let i = 0; i <= 8; i++) { const yy = py + i * 6, xx = px + 4 + Math.sin(i * 1.6 + py * .03) * 1.6; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    } else {
      for (let i = 0; i <= 8; i++) { const yy = py + i * 6, xx = px + TILE - 4 - Math.sin(i * 1.6 + px * .03) * 1.6; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    }
    ctx.stroke();
  }

  function waterBase(ctx, px, py, x, y, m, shore) {
    const t = m.terrain, H = t.length, W = t[0].length;
    const isWater = (nx, ny) => nx < 0 || ny < 0 || nx >= W || ny >= H || t[ny][nx] === 'w' || t[ny][nx] === 'b';
    ctx.fillStyle = shore ? '#58b4cf' : (hash(x, y, 105) > .5 ? '#3e99c4' : '#439ec8');
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = 'rgba(20,92,132,.12)';
    ctx.beginPath(); ctx.ellipse(px + 16 + hash(x, y, 107) * 18, py + 14 + hash(x, y, 108) * 22, 18, 8, hash(x, y, 109), 0, TAU); ctx.fill();
    if (shore) {
      if (!isWater(x, y - 1)) foamEdge(ctx, px, py, 0);
      if (!isWater(x, y + 1)) foamEdge(ctx, px, py, 1);
      if (!isWater(x - 1, y)) foamEdge(ctx, px, py, 2);
      if (!isWater(x + 1, y)) foamEdge(ctx, px, py, 3);
    }
  }

  function bridgeBase(ctx, px, py, x, y, m) {
    waterBase(ctx, px, py, x, y, m, false);
    const g = ctx.createLinearGradient(px, py, px, py + TILE);
    g.addColorStop(0, '#875a37'); g.addColorStop(.5, '#b67d49'); g.addColorStop(1, '#8d5c39');
    ctx.fillStyle = g; ctx.fillRect(px, py + 3, TILE, TILE - 6);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? '#c28a52' : '#b9814b';
      ctx.fillRect(px + i * 12 + 1, py + 4, 10, TILE - 8);
      ctx.strokeStyle = 'rgba(78,45,28,.55)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(px + i * 12 + 11.5, py + 5); ctx.lineTo(px + i * 12 + 11.5, py + TILE - 5); ctx.stroke();
      ctx.fillStyle = 'rgba(255,228,174,.28)'; ctx.fillRect(px + i * 12 + 2.2, py + 9, 2, TILE - 18);
    }
    ctx.fillStyle = '#6f4b30'; ctx.fillRect(px, py, TILE, 5); ctx.fillRect(px, py + TILE - 5, TILE, 5);
    ctx.strokeStyle = 'rgba(255,226,166,.27)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(px, py + 2); ctx.lineTo(px + TILE, py + 2); ctx.moveTo(px, py + TILE - 2); ctx.lineTo(px + TILE, py + TILE - 2); ctx.stroke();
    [[5, 3], [43, 3], [5, TILE - 3], [43, TILE - 3]].forEach(([ox, oy]) => {
      ctx.fillStyle = '#8a613d'; ctx.beginPath(); ctx.arc(px + ox, py + oy, 4, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = 'rgba(255,235,191,.55)'; ctx.beginPath(); ctx.arc(px + ox - 1, py + oy - 1, 1.2, 0, TAU); ctx.fill();
    });
  }

  function cliffBase(ctx, px, py, x, y, m) {
    const n = hash(x, y, 121);
    ctx.fillStyle = n > .5 ? '#56615d' : '#4e5956'; ctx.fillRect(px, py, TILE, TILE);
    rr(ctx, px + 2, py + 2, TILE - 4, TILE - 4, 5);
    ctx.fillStyle = n > .66 ? '#5f6b66' : (n > .33 ? '#57625e' : '#525d59'); ctx.fill();
    ctx.strokeStyle = 'rgba(26,45,43,.52)'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.strokeStyle = 'rgba(178,195,178,.17)'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(px + 7, py + 8); ctx.lineTo(px + 22, py + 8); ctx.lineTo(px + 29, py + 15); ctx.stroke();
    ctx.strokeStyle = 'rgba(22,41,40,.4)'; ctx.lineWidth = 1.7; ctx.beginPath();
    if (n > .4) { ctx.moveTo(px + 17, py + 20); ctx.lineTo(px + 27, py + 23); ctx.lineTo(px + 24, py + 34); ctx.lineTo(px + 33, py + 39); ctx.stroke(); }
    if (hash(x, y, 123) < .3) {
      ctx.fillStyle = 'rgba(93,151,107,.63)'; ctx.beginPath(); ctx.ellipse(px + 14 + n * 18, py + 10, 12, 5, -.2, 0, TAU); ctx.fill();
    }
    const t = m.terrain, H = t.length, W = t[0].length;
    if (y === 0 || t[y - 1][x] !== 'c') {
      ctx.fillStyle = 'rgba(170,192,166,.3)'; ctx.fillRect(px + 3, py + 2, TILE - 6, 3);
    }
  }

  function baseTile(ctx, m, x, y) {
    const px = x * TILE, py = y * TILE, t = m.terrain, H = t.length, W = t[0].length;
    const ch = t[y][x];
    if (ch === 'p') { pathBase(ctx, px, py, x, y, m); return; }
    if (ch === 's') { stoneBase(ctx, px, py, x, y); return; }
    if (ch === 'w') {
      let shore = false;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        const c = nx < 0 || ny < 0 || nx >= W || ny >= H ? 'T' : t[ny][nx];
        if (c !== 'w' && c !== 'b') shore = true;
      }
      waterBase(ctx, px, py, x, y, m, shore); return;
    }
    if (ch === 'b') { bridgeBase(ctx, px, py, x, y, m); return; }
    if (ch === 'c') { cliffBase(ctx, px, py, x, y, m); return; }
    if (ch === 'm') { sandBase(ctx, px, py, x, y); return; }
    if (ch === 'G') {
      grassBase(ctx, px, py, x, y);
      ctx.fillStyle = 'rgba(47,115,75,.14)'; ctx.fillRect(px + 2, py + 3, TILE - 4, TILE - 5);
      return;
    }
    grassBase(ctx, px, py, x, y);
    if (ch === 'l') {
      const cols = ['#fff2d3', '#ffe07e', '#ffb8c7', '#c9d7ff'];
      for (let i = 0; i < 5; i++) {
        const fx = px + 7 + hash(x, y, 130 + i) * 34, fy = py + 8 + hash(x, y, 140 + i) * 31;
        const col = cols[Math.floor(hash(x, y, 150 + i) * cols.length)];
        ctx.strokeStyle = 'rgba(39,105,68,.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(fx, fy + 5); ctx.lineTo(fx, fy); ctx.stroke();
        flowerDot(ctx, fx, fy, col, 2.2);
      }
    }
    if (ch === 'f') {
      ctx.fillStyle = '#815c3d'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.fillRect(px + 8, py + 14, 6, 30); ctx.strokeRect(px + 8, py + 14, 6, 30); ctx.fillRect(px + 34, py + 14, 6, 30); ctx.strokeRect(px + 34, py + 14, 6, 30);
      ctx.fillRect(px + 2, py + 22, TILE - 4, 6); ctx.strokeRect(px + 2, py + 22, TILE - 4, 6);
    }
  }

  function buildBase(m) {
    const c = document.createElement('canvas'); c.width = m.width * TILE; c.height = m.height * TILE;
    const ctx = c.getContext('2d'); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (let y = 0; y < m.height; y++) for (let x = 0; x < m.width; x++) baseTile(ctx, m, x, y);
    if (m.id === 'lake') {
      for (let y = 0; y < m.height; y++) for (let x = 0; x < m.width; x++) {
        if (m.terrain[y][x] !== 'w') continue;
        const h = hash(x, y, 171);
        if (h > .13 || (x >= 8 && x <= 16 && y === 10)) continue;
        const px = x * TILE + 8 + hash(x, y, 172) * 30, py = y * TILE + 10 + hash(x, y, 173) * 28;
        const rad = 6.5 + hash(x, y, 174) * 3.5;
        ctx.save();
        ctx.fillStyle = '#63b680'; ctx.beginPath(); ctx.ellipse(px, py, rad, rad * .58, hash(x, y, 175) * 2, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#3e8565'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#58afc8'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + rad * .9, py - 3); ctx.lineTo(px + rad * .85, py + 3); ctx.closePath(); ctx.fill();
        if (h < .035) { flowerDot(ctx, px - 2, py - 1, '#ffe5ea', 2.3); }
        ctx.restore();
      }
    }
    return c;
  }

  /* ———————————————— Спрайты деревьев и камней ———————————————— */

  function buildTreeSprites() {
    const palettes = [
      ['#2f725b', '#3d8965', '#4d9b70', '#5bab7a', '#68b583'],
      ['#2c6c59', '#377e60', '#478f68', '#57a176', '#65ad7d'],
      ['#34755a', '#428d64', '#539e6e', '#63ad77', '#72b981']
    ];
    for (let v = 0; v < 3; v++) {
      const c = document.createElement('canvas'); c.width = 96; c.height = 110; const ctx = c.getContext('2d'); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      const footX = 48, footY = 98;
      ell(ctx, footX, footY - 1, 29, 8, 'rgba(16,45,35,.25)');
      // ствол
      rr(ctx, footX - 6, footY - 42, 12, 37, 4); ctx.fillStyle = '#80563a'; ctx.fill(); ctx.strokeStyle = '#253f39'; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = '#a16e48'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(footX - 2, footY - 35); ctx.lineTo(footX - 2, footY - 14); ctx.stroke();
      ctx.strokeStyle = '#63432e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(footX + 2, footY - 26); ctx.lineTo(footX + 4, footY - 17); ctx.stroke();
      // крона: общий контур
      const blobs = [[48, 46, 25], [28, 53, 17], [68, 53, 18], [37, 33, 17], [59, 30, 18]];
      ctx.fillStyle = '#1d483e';
      blobs.forEach(([cx, cy, r]) => { ctx.beginPath(); ctx.arc(footX - 48 + cx, 9 + cy, r + 3.3, 0, TAU); ctx.fill(); });
      const pal = palettes[v];
      blobs.forEach(([cx, cy, r], i) => { circle(ctx, footX - 48 + cx, 9 + cy, r, pal[Math.min(pal.length - 1, i)]); });
      ctx.globalAlpha = .34;
      circle(ctx, footX - 48 + 38, 9 + 30, 12, pal[4]); circle(ctx, footX - 48 + 58, 9 + 28, 10, pal[4]); circle(ctx, footX - 48 + 27, 9 + 47, 8, pal[3]);
      ctx.globalAlpha = .16; circle(ctx, footX - 48 + 42, 9 + 27, 8, '#eaffbe'); circle(ctx, footX - 48 + 25, 9 + 48, 6, '#eaffbe');
      ctx.globalAlpha = 1;
      circle(ctx, footX - 48 + 26, 9 + 32, 1.8, 'rgba(255,235,174,.34)'); circle(ctx, footX - 48 + 62, 9 + 44, 1.6, 'rgba(255,235,174,.3)');
      if (v === 2) {
        [[36, 45], [62, 39], [50, 60]].forEach(([x, y]) => { circle(ctx, x, y, 3, '#f5ca62'); circle(ctx, x - .8, y - .8, 1, '#fff1bc'); });
      }
      treeSprites.push(c);
    }
  }

  function buildRockSprites() {
    for (let v = 0; v < 2; v++) {
      const c = document.createElement('canvas'); c.width = 78; c.height = 68; const ctx = c.getContext('2d'); ctx.lineJoin = 'round';
      ell(ctx, 39, 59, 25, 7, 'rgba(16,45,35,.24)');
      ctx.beginPath();
      ctx.moveTo(13, 54); ctx.lineTo(17, 29 + v * 3); ctx.lineTo(32, 12); ctx.lineTo(52, 16 + v * 3); ctx.lineTo(66, 35); ctx.lineTo(61, 55); ctx.lineTo(38, 61); ctx.closePath();
      const g = ctx.createLinearGradient(18, 14, 56, 58); g.addColorStop(0, '#b5b3a5'); g.addColorStop(.5, '#8f948c'); g.addColorStop(1, '#717971');
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(31, 17); ctx.lineTo(49, 21); ctx.lineTo(37, 30); ctx.lineTo(23, 27); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(44,63,55,.45)'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(41, 31); ctx.lineTo(48, 38); ctx.lineTo(42, 46); ctx.lineTo(48, 52); ctx.stroke();
      if (v === 1) { ctx.fillStyle = '#73b282'; ctx.beginPath(); ctx.ellipse(31, 18, 11, 4.5, -.4, 0, TAU); ctx.fill(); }
      rockSprites.push(c);
    }
  }

  function prepare(maps) {
    if (prepared) return;
    buildTreeSprites(); buildRockSprites();
    Object.keys(maps).forEach((id) => { baseLayers[id] = buildBase(maps[id]); });
    prepared = true;
  }

  /* ——————————————————————— Домики и постройки ——————————————————————— */

  function house(ctx, b, t, variant) {
    const px = b.x * TILE, py = b.y * TILE, W = b.w * TILE, H = b.h * TILE;
    const roof = b.roof || '#dd775b', wall = b.wall || '#f5e2bd';
    ell(ctx, px + W / 2, py + H - 5, W * .48, 13, 'rgba(16,42,32,.25)');
    // стена
    rr(ctx, px + 13, py + H * .38, W - 26, H * .56, 8);
    const wg = ctx.createLinearGradient(0, py + H * .38, 0, py + H); wg.addColorStop(0, shade(wall, 6)); wg.addColorStop(1, shade(wall, -9));
    ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    // балки
    ctx.strokeStyle = 'rgba(80,55,38,.38)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px + 17, py + H * .5); ctx.lineTo(px + W - 17, py + H * .5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + W * .25, py + H * .39); ctx.lineTo(px + W * .25, py + H - 9); ctx.moveTo(px + W * .75, py + H * .39); ctx.lineTo(px + W * .75, py + H - 9); ctx.stroke();
    // крыша
    ctx.beginPath();
    ctx.moveTo(px - 10, py + H * .42);
    ctx.quadraticCurveTo(px + W * .24, py + H * .25, px + W * .46, py + 6);
    ctx.quadraticCurveTo(px + W * .5, py - 3, px + W * .54, py + 6);
    ctx.quadraticCurveTo(px + W * .76, py + H * .25, px + W + 10, py + H * .42);
    ctx.closePath();
    const rg = ctx.createLinearGradient(0, py + 2, 0, py + H * .44); rg.addColorStop(0, shade(roof, 18)); rg.addColorStop(.65, roof); rg.addColorStop(1, shade(roof, -20));
    ctx.fillStyle = rg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = 'rgba(62,31,24,.17)'; ctx.lineWidth = 2.5;
    for (let i = 0; i < 5; i++) {
      const yy = py + 12 + i * H * .076;
      ctx.beginPath(); ctx.moveTo(px - 4, yy + 8); ctx.quadraticCurveTo(px + W / 2, yy - 8, px + W + 4, yy + 8); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px + W * .48, py + 6); ctx.lineTo(px + W * .2, py + H * .42); ctx.stroke();
    ctx.restore();
    // карниз
    ctx.strokeStyle = '#122b2a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px - 1, py + H * .42); ctx.lineTo(px + W + 1, py + H * .42); ctx.stroke();
    ctx.strokeStyle = '#f0c05a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(px + 6, py + H * .42 + 1); ctx.lineTo(px + W - 6, py + H * .42 + 1); ctx.stroke();
    // труба
    rr(ctx, px + W * .72, py + H * .19, 20, H * .26, 3); ctx.fillStyle = '#b86f57'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.3; ctx.stroke();
    rr(ctx, px + W * .72 - 4, py + H * .18, 28, 8, 3); ctx.fillStyle = '#d69073'; ctx.fill(); ctx.stroke();
    // дым
    for (let i = 0; i < 3; i++) {
      const ph = (t * .11 + i * .33 + (b.x * .13)) % 1;
      ctx.globalAlpha = (1 - ph) * .3;
      circle(ctx, px + W * .72 + 10 + Math.sin(ph * 5 + b.x) * 9 + ph * 18, py + H * .17 - ph * 42, 6 + ph * 8, '#fff6e8');
    }
    ctx.globalAlpha = 1;
    // окна
    const wy = py + H * .54;
    const winX = [px + 31, px + W - 31];
    winX.forEach((wx) => {
      rr(ctx, wx - 13, wy - 13, 26, 27, 5); ctx.fillStyle = '#ffe7a1'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.36)'; ctx.beginPath(); ctx.moveTo(wx - 9, wy - 8); ctx.lineTo(wx + 1, wy - 9); ctx.lineTo(wx - 9, wy + 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#805438'; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.moveTo(wx, wy - 12); ctx.lineTo(wx, wy + 13); ctx.moveTo(wx - 12, wy); ctx.lineTo(wx + 12, wy); ctx.stroke();
      // ящик с цветами
      rr(ctx, wx - 15, wy + 14, 30, 7, 3); ctx.fillStyle = '#8e603e'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      circle(ctx, wx - 9, wy + 13, 3, '#65b277'); circle(ctx, wx - 1, wy + 12, 3.4, '#7bc784'); circle(ctx, wx + 8, wy + 13, 3, '#65b277');
      circle(ctx, wx - 8, wy + 11, 2.1, '#ffe175'); circle(ctx, wx + 2, wy + 9, 2.1, '#ffb2bd'); circle(ctx, wx + 9, wy + 11, 2, '#fff1d8');
    });
    // дверь
    const doorCx = px + ((b.doorX == null ? b.x + b.w / 2 : b.doorX - b.x + .5) * TILE);
    const doorW = 35, doorH = H * .31, dx = doorCx - doorW / 2, dy = py + H - 8 - doorH;
    rr(ctx, dx, dy + 4, doorW, doorH, 14); ctx.fillStyle = '#6f4c36'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,227,170,.2)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(doorCx - 7, dy + 17); ctx.lineTo(doorCx - 7, py + H - 13); ctx.moveTo(doorCx + 7, dy + 17); ctx.lineTo(doorCx + 7, py + H - 13); ctx.stroke();
    rr(ctx, doorCx - 10, dy + 14, 20, 13, 5); ctx.fillStyle = '#ffe49a'; ctx.fill(); ctx.strokeStyle = '#35423b'; ctx.lineWidth = 2; ctx.stroke();
    circle(ctx, doorCx + 11, dy + doorH * .6, 2.7, '#f6c859');
    // козырёк и эмблема
    rr(ctx, doorCx - 23, dy - 5, 46, 10, 4); ctx.fillStyle = '#f2c35c'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
    circle(ctx, doorCx, dy - 15, 8, '#2c6e60'); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(doorCx, dy - 15, 8, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#ffe098'; ctx.font = '700 11px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(variant === 1 ? '✿' : '✦', doorCx, dy - 14);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  function drawObservatory(ctx, cx, baseY, t, scale) {
    const s = scale || 1;
    ctx.save(); ctx.translate(cx, baseY); ctx.scale(s, s);
    // основание-барабан
    rr(ctx, -37, -12, 74, 24, 8); ctx.fillStyle = '#8fa9a0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.2)'; rr(ctx, -30, -8, 18, 4, 2); ctx.fill();
    // купол
    ctx.beginPath(); ctx.ellipse(0, -12, 33, 30, 0, Math.PI, TAU); ctx.closePath();
    const dg = ctx.createLinearGradient(0, -42, 0, -8); dg.addColorStop(0, '#b7e1de'); dg.addColorStop(1, '#5b9e9e');
    ctx.fillStyle = dg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(28,48,46,.28)'; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(0, -12, 15, 29, 0, Math.PI, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -12, 29, 17, 0, Math.PI, TAU); ctx.stroke();
    // телескоп
    ctx.save(); ctx.translate(10, -30); ctx.rotate(-.58);
    rr(ctx, -6, -5, 42, 10, 5); ctx.fillStyle = '#f1dfb2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    rr(ctx, 29, -8, 10, 16, 3); ctx.fillStyle = '#efb84e'; ctx.fill(); ctx.stroke();
    ctx.restore();
    // конёк
    circle(ctx, 0, -42, 5, '#f4c254'); ctx.strokeStyle = INK; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.arc(0, -42, 5, 0, TAU); ctx.stroke();
    // звёздочка
    ctx.fillStyle = '#ffe8a0'; ctx.font = '700 11px ' + FONT; ctx.textAlign = 'center'; ctx.fillText('✦', -12, -24 + Math.sin(t * 2) * 1.2);
    ctx.restore();
    ctx.textAlign = 'left';
  }

  function lab(ctx, b, t) {
    const px = b.x * TILE, py = b.y * TILE, W = b.w * TILE, H = b.h * TILE;
    ell(ctx, px + W / 2, py + H - 5, W * .48, 13, 'rgba(16,42,32,.25)');
    // стена
    rr(ctx, px + 11, py + H * .39, W - 22, H * .57, 8);
    const wg = ctx.createLinearGradient(0, py + H * .39, 0, py + H); wg.addColorStop(0, '#edf3e7'); wg.addColorStop(1, '#d3dfd2');
    ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    // крыша
    ctx.beginPath();
    ctx.moveTo(px - 9, py + H * .425); ctx.lineTo(px + 21, py + 23); ctx.quadraticCurveTo(px + W * .5, py + 12, px + W - 21, py + 23); ctx.lineTo(px + W + 9, py + H * .425); ctx.closePath();
    const rg = ctx.createLinearGradient(0, py + 15, 0, py + H * .44); rg.addColorStop(0, '#5ba6a0'); rg.addColorStop(.55, '#3e8587'); rg.addColorStop(1, '#2b666c');
    ctx.fillStyle = rg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(15,47,50,.2)'; ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(px + 12, py + 42 + i * 14); ctx.lineTo(px + W - 12, py + 36 + i * 14); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#f0c05b'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(px + 5, py + H * .42 + 1); ctx.lineTo(px + W - 5, py + H * .42 + 1); ctx.stroke();
    // обсерватория
    drawObservatory(ctx, px + W * .69, py + H * .34, t, .88);
    // окна
    [[px + 32, py + H * .57], [px + W - 31, py + H * .57], [px + 77, py + H * .57]].forEach(([wx, wy], i) => {
      if (i === 1) return;
      rr(ctx, wx - 13, wy - 14, 26, 28, 7); ctx.fillStyle = '#ffe9a7'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = '#82583a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(wx, wy - 13); ctx.lineTo(wx, wy + 13); ctx.moveTo(wx - 12.5, wy); ctx.lineTo(wx + 12.5, wy); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.beginPath(); ctx.moveTo(wx - 8, wy - 9); ctx.lineTo(wx + 1, wy - 10); ctx.lineTo(wx - 8, wy + 1); ctx.closePath(); ctx.fill();
    });
    // большой круглый витраж
    const rwx = px + W - 44, rwy = py + H * .57;
    circle(ctx, rwx, rwy, 17, '#ffe9a7'); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(rwx, rwy, 17, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#4d8f91'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rwx - 17, rwy); ctx.lineTo(rwx + 17, rwy); ctx.moveTo(rwx, rwy - 17); ctx.lineTo(rwx, rwy + 17); ctx.stroke();
    ctx.strokeStyle = '#b68c42'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(rwx, rwy, 10, 0, TAU); ctx.stroke();
    // дверь
    const doorCx = px + ((b.doorX - b.x) * TILE + 24), doorW = 35, doorH = H * .32, dx = doorCx - doorW / 2, dy = py + H - 8 - doorH;
    rr(ctx, dx, dy + 4, doorW, doorH, 14); ctx.fillStyle = '#6e513c'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
    rr(ctx, doorCx - 10, dy + 13, 20, 14, 6); ctx.fillStyle = '#ffe29a'; ctx.fill(); ctx.strokeStyle = '#35423b'; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = '#ffe29a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(doorCx, dy + 13); ctx.lineTo(doorCx, dy + 27); ctx.moveTo(doorCx - 10, dy + 20); ctx.lineTo(doorCx + 10, dy + 20); ctx.stroke();
    circle(ctx, doorCx + 11, dy + doorH * .62, 2.6, '#f6c859');
    // табличка
    rr(ctx, doorCx - 39, dy - 13, 78, 17, 6); ctx.fillStyle = '#1d5d59'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#ffe6aa'; ctx.font = '700 9px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ДОМ ИВЫ', doorCx, dy - 4.2);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // кустики у входа
    ell(ctx, px + 18, py + H - 9, 15, 8, '#4f9b6f'); ell(ctx, px + W - 17, py + H - 9, 16, 8, '#4f9b6f');
    circle(ctx, px + 15, py + H - 14, 3, '#ffdb7a'); circle(ctx, px + W - 20, py + H - 15, 3, '#ffc3ce');
  }

  function shop(ctx, b, t) {
    const px = b.x * TILE, py = b.y * TILE, W = b.w * TILE, H = b.h * TILE;
    ell(ctx, px + W / 2, py + H - 4, W * .47, 12, 'rgba(16,42,32,.25)');
    // задняя стенка
    rr(ctx, px + 13, py + 19, W - 26, H * .46, 8); ctx.fillStyle = '#f3dfb6'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    // проём
    rr(ctx, px + 23, py + 34, W - 46, H * .23, 6); ctx.fillStyle = '#6d513d'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
    // товары на полке
    const goods = ['#f1b34b', '#6bb9d1', '#b887cd', '#e87b62', '#8fcf92'];
    for (let i = 0; i < 5; i++) {
      const gx = px + 33 + i * 18, gy = py + 44 + (i % 2) * 3;
      circle(ctx, gx, gy, 4.4, goods[i]); ctx.strokeStyle = 'rgba(20,46,45,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(gx, gy, 4.4, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.43)'; ctx.beginPath(); ctx.arc(gx - 1.4, gy - 1.6, 1.2, 0, TAU); ctx.fill();
    }
    // прилавок
    rr(ctx, px + 8, py + H * .57, W - 16, H * .38, 7);
    const cg = ctx.createLinearGradient(0, py + H * .57, 0, py + H); cg.addColorStop(0, '#d8a269'); cg.addColorStop(1, '#b77d4c');
    ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = 'rgba(78,48,30,.33)'; ctx.lineWidth = 1.8;
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(px + 8 + i * (W - 16) / 6, py + H * .59); ctx.lineTo(px + 8 + i * (W - 16) / 6, py + H - 5); ctx.stroke(); }
    rr(ctx, px + 33, py + H * .66, W - 66, 18, 6); ctx.fillStyle = '#1d5c54'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#ffe5a4'; ctx.font = '700 10px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ЛАВКА', px + W / 2, py + H * .66 + 9.5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // столбики
    [[px + 12, 0], [px + W - 12, 0]].forEach(([xx]) => { rr(ctx, xx - 3, py + 28, 6, H * .66, 2); ctx.fillStyle = '#775336'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke(); });
    // навес полосатый
    const n = 7, aw = (W + 14) / n;
    for (let i = 0; i < n; i++) {
      const x0 = px - 7 + i * aw;
      ctx.beginPath(); ctx.moveTo(x0, py + 4); ctx.lineTo(x0 + aw, py + 4); ctx.lineTo(x0 + aw + 4, py + 29); ctx.quadraticCurveTo(x0 + aw * .5, py + 38, x0 + 4, py + 29); ctx.closePath();
      ctx.fillStyle = i % 2 ? '#e06655' : '#f6e2bd'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
    }
    ctx.strokeStyle = '#8a5b3b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px - 4, py + 4); ctx.lineTo(px + W + 4, py + 4); ctx.stroke();
    // подвесная вывеска
    circle(ctx, px + W / 2, py + 2, 11, '#f2c35b'); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px + W / 2, py + 2, 11, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#263c35'; ctx.font = '700 13px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✦', px + W / 2, py + 2.5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  const SPRING_COLORS = {
    village: { water0: '#b5f5ed', water1: '#3ab5c1', glow: '#b6f4ee', crystal: '#86e4dc', crystalHi: '#dcfff9', stone: '#c9cec0', accent: '#f4c255' },
    forest: { water0: '#c9f3c5', water1: '#419e87', glow: '#c7f2af', crystal: '#8cd889', crystalHi: '#ecffd0', stone: '#b8c3ae', accent: '#f5cb61' },
    lake: { water0: '#c4f2ff', water1: '#399bd1', glow: '#b3eeff', crystal: '#7fd5ed', crystalHi: '#e7fcff', stone: '#c3cbc4', accent: '#f5d27a' },
    ruins: { water0: '#ffecb8', water1: '#bc7f38', glow: '#ffe09b', crystal: '#f3b351', crystalHi: '#fff2c1', stone: '#a29b96', accent: '#ffe28e' }
  };

  function crystalShape(ctx, cx, cy, h, w, c1, c2, alpha) {
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.beginPath(); ctx.moveTo(cx, cy - h); ctx.lineTo(cx + w, cy - h * .35); ctx.lineTo(cx + w * .7, cy + h * .3); ctx.lineTo(cx, cy + h * .45); ctx.lineTo(cx - w * .7, cy + h * .3); ctx.lineTo(cx - w, cy - h * .35); ctx.closePath();
    const g = ctx.createLinearGradient(cx - w, cy - h, cx + w, cy + h); g.addColorStop(0, c2); g.addColorStop(.45, c1); g.addColorStop(1, shade(c1, -25));
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx, cy - h + 4); ctx.lineTo(cx - w * .25, cy - h * .25); ctx.lineTo(cx, cy + h * .25); ctx.stroke();
    ctx.restore();
  }

  function spring(ctx, o, t, zone) {
    const px = o.x * TILE, py = o.y * TILE, W = (o.w || 1) * TILE, H = (o.h || 1) * TILE;
    const c = SPRING_COLORS[o.variant || zone] || SPRING_COLORS.village;
    const cx = px + W / 2, big = W >= 90;
    // свечение
    const pulse = .5 + Math.sin(t * 2.1 + o.x * .7) * .15;
    const gl = ctx.createRadialGradient(cx, py + H * .46, 2, cx, py + H * .46, W * .72);
    gl.addColorStop(0, c.glow); gl.addColorStop(.45, c.glow + '55'); gl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.globalAlpha = pulse; ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, py + H * .48, W * .72, 0, TAU); ctx.fill(); ctx.restore();
    ell(ctx, cx, py + H - 7, W * .43, 10, 'rgba(15,42,32,.26)');
    if (big) {
      // чаша фонтана
      ell(ctx, cx, py + H * .65, W * .42, H * .25, c.stone, INK, 4.2);
      ell(ctx, cx, py + H * .62, W * .35, H * .18, shade(c.stone, 18));
      ell(ctx, cx, py + H * .64, W * .32, H * .16, c.water1, INK, 3);
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, py + H * .64, W * .30, H * .14, 0, 0, TAU); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(cx + Math.sin(t * 1.4 + i * 2) * 8, py + H * .64, 9 + i * 9, 3 + i * 2, 0, 0, TAU); ctx.stroke(); }
      ctx.restore();
      // колонна
      rr(ctx, cx - 8, py + H * .34, 16, H * .32, 6); ctx.fillStyle = shade(c.stone, -12); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke();
      rr(ctx, cx - 13, py + H * .34, 26, 8, 4); ctx.fillStyle = shade(c.stone, 12); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
      // кристалл на вершине
      const cy = py + H * .3 + Math.sin(t * 2.2) * 2;
      crystalShape(ctx, cx, cy - 8, 21, 14, c.crystal, c.crystalHi, 1);
      crystalShape(ctx, cx - 13, cy + 1, 11, 7, c.crystal, c.crystalHi, .9);
      crystalShape(ctx, cx + 13, cy + 2, 10, 7, c.crystal, c.crystalHi, .9);
      // искры
      for (let i = 0; i < 6; i++) {
        const a = t * .7 + i * 1.07, rx = 28 + (i % 3) * 9, ry = 16 + (i % 2) * 8;
        const sx = cx + Math.cos(a) * rx, sy = py + H * .37 + Math.sin(a * 1.3) * ry;
        ctx.globalAlpha = .45 + Math.sin(t * 3.5 + i) * .35; circle(ctx, sx, sy, 2.2 + (i % 2) * .8, i % 2 ? '#fff5c7' : c.crystalHi);
      }
      ctx.globalAlpha = 1;
      // цветы у подножия
      for (let i = 0; i < 3; i++) { circle(ctx, px + 9 + i * 10, py + H - 9, 5.5, '#65ad76'); circle(ctx, px + 8 + i * 10, py + H - 12, 2.3, i === 1 ? '#ffe081' : '#ffd0d7'); }
    } else {
      // небольшой родник-кристалл
      ell(ctx, cx, py + H * .77, W * .40, H * .15, c.stone, INK, 3.3);
      ell(ctx, cx, py + H * .75, W * .31, H * .095, c.water1, INK, 2.4);
      ell(ctx, cx - 3, py + H * .74, W * .13, H * .028, 'rgba(255,255,255,.42)');
      crystalShape(ctx, cx, py + H * .44 + Math.sin(t * 2) * 2, 25, 12, c.crystal, c.crystalHi, 1);
      crystalShape(ctx, cx - 12, py + H * .58, 16, 7, c.crystal, c.crystalHi, .94);
      crystalShape(ctx, cx + 12, py + H * .57, 15, 7, c.crystal, c.crystalHi, .94);
      crystalShape(ctx, cx - 23, py + H * .7, 11, 5, c.crystal, c.crystalHi, .86);
      // маленькие искры
      for (let i = 0; i < 5; i++) {
        const a = t * .9 + i * 1.3;
        ctx.globalAlpha = .4 + Math.sin(t * 3 + i) * .35;
        circle(ctx, cx + Math.cos(a) * (15 + i * 2), py + H * .45 + Math.sin(a * 1.2) * 18, 1.8 + (i % 2), i % 2 ? '#fff5c4' : c.crystalHi);
      }
      ctx.globalAlpha = 1;
      // мох и цветы
      circle(ctx, cx - 14, py + H - 9, 4.5, '#62aa75'); circle(ctx, cx + 14, py + H - 8, 4.5, '#62aa75');
      circle(ctx, cx + 13, py + H - 11, 2, '#ffe185'); circle(ctx, cx - 14, py + H - 11, 2, '#ffd0d7');
    }
  }

  function altar(ctx, o, t, seals, finalDone) {
    const px = o.x * TILE, py = o.y * TILE, W = o.w * TILE, H = o.h * TILE, cx = px + W / 2;
    const count = seals.length, all = count >= 3;
    ell(ctx, cx, py + H - 3, W * .5, 13, 'rgba(12,35,35,.32)');
    if (all) {
      const pulse = .55 + Math.sin(t * 1.9) * .12;
      const gl = ctx.createRadialGradient(cx, py + 24, 4, cx, py + 24, 105);
      gl.addColorStop(0, 'rgba(255,226,128,' + pulse + ')'); gl.addColorStop(.45, 'rgba(250,177,92,' + (pulse * .35) + ')'); gl.addColorStop(1, 'rgba(250,177,92,0)');
      ctx.fillStyle = gl; ctx.fillRect(px - 55, py - 80, W + 110, H + 95);
    }
    // ступени
    rr(ctx, px + 2, py + H - 24, W - 4, 22, 6); ctx.fillStyle = '#7c7785'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
    rr(ctx, px + 12, py + H - 35, W - 24, 15, 5); ctx.fillStyle = '#978e98'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    rr(ctx, px + 23, py + H - 45, W - 46, 14, 5); ctx.fillStyle = '#aca29e'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    // задняя плита
    rr(ctx, cx - 42, py + 27, 84, H * .47, 12);
    const bg = ctx.createLinearGradient(0, py + 20, 0, py + H); bg.addColorStop(0, '#89819e'); bg.addColorStop(1, '#56516f');
    ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4.2; ctx.stroke();
    // руническая арка
    ctx.strokeStyle = all ? '#ffd979' : 'rgba(40,42,68,.56)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, py + 56, 27, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 23, py + 55); ctx.lineTo(cx - 23, py + 80); ctx.moveTo(cx + 23, py + 55); ctx.lineTo(cx + 23, py + 80); ctx.stroke();
    // гнёзда печатей
    const kinds = ['forest', 'lake', 'ruins'], cols = ['#77c480', '#68b9dd', '#efb951'];
    kinds.forEach((k, i) => {
      const sx = cx - 25 + i * 25, sy = py + H * .62;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.PI / 4);
      rr(ctx, -7, -7, 14, 14, 3); ctx.fillStyle = seals.includes(k) ? cols[i] : '#393b58'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
      if (seals.includes(k)) { ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(ctx, -4.5, -4.5, 4, 4, 1.2); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = seals.includes(k) ? '#fff4cf' : 'rgba(240,232,208,.27)'; ctx.font = '700 11px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(k === 'forest' ? '❧' : k === 'lake' ? '≈' : '◆', sx, sy + .5);
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // солнце над алтарём
    const sunY = py + 13 + Math.sin(t * 1.5) * 1.5;
    ctx.save();
    if (all) {
      ctx.strokeStyle = 'rgba(255,214,115,.85)'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6 + t * .12, r1 = 28, r2 = 34 + (i % 2) * 5;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, sunY + Math.sin(a) * r1 * .78); ctx.lineTo(cx + Math.cos(a) * r2, sunY + Math.sin(a) * r2 * .78); ctx.stroke();
      }
    }
    const sg = ctx.createRadialGradient(cx - 6, sunY - 6, 2, cx, sunY, 24); sg.addColorStop(0, all ? '#fff6c4' : '#88819c'); sg.addColorStop(.6, all ? '#f5bd55' : '#6c6787'); sg.addColorStop(1, all ? '#d67b3c' : '#4d496b');
    ctx.beginPath(); ctx.arc(cx, sunY, 21, 0, TAU); ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = all ? '#3b2b35' : '#242943'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.strokeStyle = all ? 'rgba(255,249,214,.85)' : 'rgba(188,184,212,.35)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, sunY, 13, 0, Math.PI * 1.4); ctx.stroke();
    ctx.restore();
    // надпись
    ctx.fillStyle = 'rgba(255,235,188,.78)'; ctx.font = '700 8px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('АЛТАРЬ ЗАРИ', cx, py + H - 13);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    if (finalDone) {
      for (let i = 0; i < 5; i++) {
        const ph = t * .65 + i * 1.3;
        ctx.globalAlpha = .3 + Math.abs(Math.sin(ph * 1.7)) * .45;
        circle(ctx, cx + Math.cos(ph) * (42 + i * 3), py + 30 + Math.sin(ph * 1.3) * 26, 2.2, '#ffe17d');
      }
      ctx.globalAlpha = 1;
    }
  }

  function drawBuilding(ctx, o, t, state) {
    if (o.kind === 'house') house(ctx, o, t, o.id === 'house2' ? 1 : 0);
    else if (o.kind === 'lab') lab(ctx, o, t);
    else if (o.kind === 'shop') shop(ctx, o, t);
    else if (o.kind === 'spring') spring(ctx, o, t, 'village');
    else if (o.kind === 'altar') altar(ctx, o, t, state.seals || [], !!state.finalDone);
  }

  /* ——————————————————————— Мелкие объекты ——————————————————————— */

  const PROP_COLORS = {
    lamp: { pole: '#4e5c56', light: '#ffe391' },
    campfire: { log: '#744c32' },
    sign: { wood: '#d8b175' },
    pillar: { stone: '#868095' },
    crystal: { crystal: '#b79bea', hi: '#eee0ff' }
  };

  function drawProp(ctx, o, t, state, zone) {
    const cx = o.x * TILE + 24, footY = (o.y + 1) * TILE - 4;
    if (o.kind === 'sign') {
      ell(ctx, cx, footY - 1, 14, 4.5, 'rgba(16,42,32,.25)');
      rr(ctx, cx - 3, footY - 22, 6, 21, 2); ctx.fillStyle = '#775338'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
      const g = ctx.createLinearGradient(0, footY - 49, 0, footY - 22); g.addColorStop(0, '#ebc88a'); g.addColorStop(1, '#c99f64');
      rr(ctx, cx - 20, footY - 49, 40, 27, 5); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = 'rgba(76,53,34,.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx - 13, footY - 40); ctx.lineTo(cx + 13, footY - 40); ctx.moveTo(cx - 13, footY - 34); ctx.lineTo(cx + 8, footY - 34); ctx.stroke();
      circle(ctx, cx + 13, footY - 29, 2.6, '#f5c95b');
      circle(ctx, cx - 2, footY - 52, 2.4, '#8b633d');
    } else if (o.kind === 'lamp') {
      ell(ctx, cx, footY - 1, 11, 4.5, 'rgba(16,42,32,.24)');
      rr(ctx, cx - 4, footY - 46, 8, 44, 3); ctx.fillStyle = '#555f59'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
      rr(ctx, cx - 9, footY - 5, 18, 6, 3); ctx.fillStyle = '#4e5b55'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
      const grd = ctx.createRadialGradient(cx, footY - 51, 1, cx, footY - 51, 32); grd.addColorStop(0, 'rgba(255,233,157,.55)'); grd.addColorStop(1, 'rgba(255,233,157,0)');
      ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, footY - 51, 32, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - 9, footY - 58); ctx.lineTo(cx + 9, footY - 58); ctx.lineTo(cx + 7, footY - 45); ctx.lineTo(cx - 7, footY - 45); ctx.closePath();
      ctx.fillStyle = '#ffe196'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 12, footY - 58); ctx.quadraticCurveTo(cx, footY - 69, cx + 12, footY - 58); ctx.closePath(); ctx.fillStyle = '#4e5c56'; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#c7a554'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx, footY - 57); ctx.lineTo(cx, footY - 46); ctx.stroke();
    } else if (o.kind === 'flowerpot') {
      ell(ctx, cx, footY - 1, 13, 4.2, 'rgba(16,42,32,.23)');
      ctx.beginPath(); ctx.moveTo(cx - 11, footY - 19); ctx.lineTo(cx + 11, footY - 19); ctx.lineTo(cx + 8, footY - 3); ctx.lineTo(cx - 8, footY - 3); ctx.closePath();
      ctx.fillStyle = '#c97955'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
      rr(ctx, cx - 13, footY - 23, 26, 6, 3); ctx.fillStyle = '#da8a63'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
      circle(ctx, cx - 6, footY - 29, 6, '#5fa971'); circle(ctx, cx + 1, footY - 33, 7, '#72b97e'); circle(ctx, cx + 8, footY - 28, 5.5, '#5fa971');
      const colors = [zone === 'ruins' ? '#f3c062' : '#ffe079', '#ffb9c4', '#fff1d3', '#f3c062'];
      for (let i = 0; i < 4; i++) { circle(ctx, cx - 9 + i * 6, footY - 35 - (i % 2) * 4, 3.3, colors[(i + o.x) % colors.length]); circle(ctx, cx - 9 + i * 6, footY - 35 - (i % 2) * 4, 1.2, '#fff0a5'); }
    } else if (o.kind === 'campfire') {
      ell(ctx, cx, footY - 2, 20, 6, 'rgba(16,42,32,.24)');
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .2; ell(ctx, cx + Math.cos(a) * 15, footY - 5 + Math.sin(a) * 5, 5.5, 4, '#8a9087', INK, 1.8); }
      ctx.save(); ctx.translate(cx, footY - 7); ctx.rotate(-.28); rr(ctx, -14, -3, 28, 6, 3); ctx.fillStyle = '#7d5335'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(cx, footY - 7); ctx.rotate(.35); rr(ctx, -14, -3, 28, 6, 3); ctx.fillStyle = '#936840'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
      const fl = (k, col) => {
        const h = 29 * k + Math.sin(t * 9 + k * 5) * 3;
        ctx.beginPath(); ctx.moveTo(cx, footY - 13 - h); ctx.bezierCurveTo(cx + 12 * k, footY - 19, cx + 11 * k, footY - 10, cx, footY - 6); ctx.bezierCurveTo(cx - 11 * k, footY - 10, cx - 10 * k, footY - 19, cx, footY - 13 - h); ctx.closePath();
        ctx.fillStyle = col; ctx.fill();
      };
      fl(1, '#ef7c4c'); fl(.72, '#ffb248'); fl(.45, '#ffe58a');
      const grd = ctx.createRadialGradient(cx, footY - 24, 2, cx, footY - 24, 48); grd.addColorStop(0, 'rgba(255,188,92,.35)'); grd.addColorStop(1, 'rgba(255,188,92,0)'); ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, footY - 24, 48, 0, TAU); ctx.fill();
    } else if (o.kind === 'pillar') {
      ell(ctx, cx, footY - 2, 21, 6, 'rgba(12,35,35,.28)');
      rr(ctx, cx - 16, footY - 10, 32, 11, 4); ctx.fillStyle = '#6f6a83'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      const pg = ctx.createLinearGradient(cx - 12, 0, cx + 12, 0); pg.addColorStop(0, '#b2abbb'); pg.addColorStop(.45, '#918aa2'); pg.addColorStop(1, '#6b6783');
      rr(ctx, cx - 12, footY - 64, 24, 57, 3); ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = 'rgba(45,43,70,.3)'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(cx - 9, footY - 56 + i * 13); ctx.lineTo(cx + 9, footY - 52 + i * 13); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(cx - 12, footY - 64); ctx.lineTo(cx - 7, footY - 57); ctx.lineTo(cx - 11, footY - 49); ctx.stroke();
      ctx.fillStyle = '#5b9974'; ctx.globalAlpha = .7; ctx.beginPath(); ctx.ellipse(cx + 7, footY - 58, 7, 3, -.3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.moveTo(cx - 16, footY - 65); ctx.lineTo(cx - 10, footY - 73); ctx.lineTo(cx + 3, footY - 69); ctx.lineTo(cx + 13, footY - 73); ctx.lineTo(cx + 16, footY - 65); ctx.closePath(); ctx.fillStyle = '#8c859d'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
    } else if (o.kind === 'crystal') {
      ell(ctx, cx, footY - 2, 23, 7, 'rgba(14,36,34,.28)');
      ctx.beginPath(); ctx.moveTo(cx - 19, footY - 5); ctx.lineTo(cx - 14, footY - 18); ctx.lineTo(cx - 1, footY - 23); ctx.lineTo(cx + 13, footY - 16); ctx.lineTo(cx + 19, footY - 5); ctx.closePath(); ctx.fillStyle = '#77718a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
      const glow = ctx.createRadialGradient(cx, footY - 35, 3, cx, footY - 35, 48); glow.addColorStop(0, 'rgba(189,156,246,.38)'); glow.addColorStop(1, 'rgba(189,156,246,0)'); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, footY - 35, 48, 0, TAU); ctx.fill();
      crystalShape(ctx, cx - 12, footY - 33 + Math.sin(t * 1.7 + o.x) * 1.5, 26, 10, '#b99eea', '#f1e3ff', 1);
      crystalShape(ctx, cx + 3, footY - 42 + Math.sin(t * 1.7 + o.x + 1) * 2, 35, 12, '#a68be0', '#f4e8ff', 1);
      crystalShape(ctx, cx + 15, footY - 26 + Math.sin(t * 1.7 + o.x + 2) * 1.5, 20, 8, '#c3a9f3', '#f1e3ff', 1);
    } else if (o.kind === 'reeds') {
      ell(ctx, cx, footY - 4, 15, 5, 'rgba(15,42,32,.22)');
      ctx.strokeStyle = '#3f7e56'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const h = 28 + (i % 3) * 9, bend = Math.sin(t * 1.3 + i) * 3;
        ctx.beginPath(); ctx.moveTo(cx - 12 + i * 6, footY - 4); ctx.quadraticCurveTo(cx - 10 + i * 6 + bend, footY - 4 - h * .6, cx - 8 + i * 6 + bend + (i - 2) * 2, footY - 4 - h); ctx.stroke();
        if (i % 2 === 0) { rr(ctx, cx - 11 + i * 6 + bend + (i - 2) * 2, footY - 15 - h * .82, 7, 18, 4); ctx.fillStyle = '#845738'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke(); }
      }
    } else if (o.kind === 'spring') {
      spring(ctx, o, t, zone);
    }
  }

  /* ——————————————————————— Персонажи ——————————————————————— */

  function drawPerson(ctx, cx, footY, dir, p, opts) {
    opts = opts || {};
    const pal = p || {};
    const ink = '#172d2b';
    const facingLeft = dir === 'left', side = facingLeft || dir === 'right';
    const bob = opts.moving ? Math.abs(Math.sin(opts.walk || 0)) * 1.4 : 0;
    ctx.save();
    ctx.translate(cx, footY);
    if (facingLeft) ctx.scale(-1, 1);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ell(ctx, 0, -1, 14, 5, 'rgba(13,37,31,.28)');
    ctx.translate(0, -bob);
    // плащ хранителя
    if (opts.guardian) {
      ctx.beginPath(); ctx.moveTo(-10, -31); ctx.quadraticCurveTo(-21, -18, -17, -4); ctx.quadraticCurveTo(-5, -9, 0, -7); ctx.quadraticCurveTo(5, -9, 18, -4); ctx.quadraticCurveTo(21, -18, 10, -31); ctx.closePath();
      ctx.fillStyle = shade(pal.coat || '#397c65', -20); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = pal.scarf || '#f1c453'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-16, -7); ctx.quadraticCurveTo(0, -12, 16, -7); ctx.stroke();
    }
    // рюкзак для вида сбоку
    if (side) {
      rr(ctx, -17, -30, 10, 19, 5); ctx.fillStyle = '#c89549'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.3; ctx.stroke();
      ctx.strokeStyle = '#8e693b'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(-14, -24); ctx.lineTo(-9, -24); ctx.stroke();
    }
    // ноги и ботинки
    const st = opts.moving ? Math.sin(opts.walk || 0) * 2.2 : 0;
    if (side) {
      rr(ctx, -5 - st * .6, -13, 6, 10, 3); ctx.fillStyle = pal.pants || '#3e4a52'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.2; ctx.stroke();
      rr(ctx, -9 - st * .6, -5, 12, 5, 2.5); ctx.fillStyle = '#4d382c'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
      rr(ctx, 3 + st * .6, -13, 6, 10, 3); ctx.fillStyle = shade(pal.pants || '#3e4a52', 8); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.2; ctx.stroke();
      rr(ctx, 3 + st * .6, -5, 13, 5, 2.5); ctx.fillStyle = '#584030'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
    } else {
      rr(ctx, -8, -13, 7, 10, 3); ctx.fillStyle = pal.pants || '#3e4a52'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.2; ctx.stroke();
      rr(ctx, 1, -13, 7, 10, 3); ctx.fillStyle = shade(pal.pants || '#3e4a52', 8); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.2; ctx.stroke();
      rr(ctx, -10, -5, 10, 5, 2.5); ctx.fillStyle = '#4b362b'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
      rr(ctx, 0, -5, 10, 5, 2.5); ctx.fillStyle = '#543d2f'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
    }
    // туловище
    if (side) {
      rr(ctx, -8, -31, 18, 22, 8); ctx.fillStyle = pal.coat || '#3f8970'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx, -5, -28, 6, 13, 3); ctx.fill();
      ctx.strokeStyle = shade(pal.coat || '#3f8970', -30); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-7, -18); ctx.lineTo(9, -18); ctx.stroke();
    } else {
      rr(ctx, -12, -31, 24, 22, 9); ctx.fillStyle = pal.coat || '#3f8970'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx, -8, -28, 7, 13, 3); ctx.fill();
      ctx.strokeStyle = shade(pal.coat || '#3f8970', -30); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, -18); ctx.lineTo(10, -18); ctx.stroke();
      circle(ctx, 0, -18, 1.7, '#f5c95b');
    }
    // руки
    if (side) {
      rr(ctx, 4, -27, 6, 14, 3); ctx.fillStyle = shade(pal.coat || '#3f8970', -7); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.1; ctx.stroke();
      circle(ctx, 8, -13, 3.2, pal.skin || '#f0c5a0'); ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(8, -13, 3.2, 0, TAU); ctx.stroke();
    } else {
      [-16, 10].forEach((xx, i) => {
        rr(ctx, xx, -28, 6, 14, 3); ctx.fillStyle = shade(pal.coat || '#3f8970', i ? -7 : 3); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.1; ctx.stroke();
        circle(ctx, xx + 3, -14, 3.1, pal.skin || '#f0c5a0'); ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(xx + 3, -14, 3.1, 0, TAU); ctx.stroke();
      });
    }
    // шарф
    ctx.fillStyle = pal.scarf || '#f2c452'; ctx.strokeStyle = ink; ctx.lineWidth = 2;
    rr(ctx, -11, -34, 22, 6, 3); ctx.fill(); ctx.stroke();
    if (side) { rr(ctx, 4, -31, 6, 10, 3); ctx.fill(); ctx.stroke(); }
    else { rr(ctx, 3, -31, 6, 11, 3); ctx.fill(); ctx.stroke(); }
    // голова
    circle(ctx, 0, -41, 10.5, pal.skin || '#f0c5a0'); ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, -41, 10.5, 0, TAU); ctx.stroke();
    if (!side) { [-10, 10].forEach((ex) => { circle(ctx, ex, -40.5, 2.2, pal.skin || '#f0c5a0'); ctx.strokeStyle = ink; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(ex, -40.5, 2.2, 0, TAU); ctx.stroke(); }); }
    // волосы
    ctx.fillStyle = pal.hair || '#533a2a'; ctx.strokeStyle = ink; ctx.lineWidth = 2;
    if (dir === 'up') {
      circle(ctx, 0, -41, 10.2, pal.hair || '#533a2a');
    } else if (side) {
      ctx.beginPath(); ctx.moveTo(-11, -40); ctx.bezierCurveTo(-12, -51, -4, -54, 2, -51); ctx.bezierCurveTo(-3, -50, -5, -46, -4, -39); ctx.bezierCurveTo(-6, -35, -10, -36, -11, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-10.5, -43); ctx.bezierCurveTo(-10, -52, -3, -53.5, 0, -53); ctx.bezierCurveTo(5, -53.5, 10, -51, 10.5, -43); ctx.quadraticCurveTo(6, -47, 0, -45); ctx.quadraticCurveTo(-6, -47, -10.5, -43); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // лицо
    if (dir !== 'up') {
      ctx.fillStyle = ink;
      if (side) {
        ctx.beginPath(); ctx.ellipse(4.2, -40.5, 1.6, 2.1, 0, 0, TAU); ctx.fill(); circle(ctx, 3.7, -41.2, .65, '#fff');
        ctx.strokeStyle = ink; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(2, -35.5); ctx.quadraticCurveTo(5, -34.2, 7, -36); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.ellipse(-4, -40.3, 1.7, 2.2, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(4, -40.3, 1.7, 2.2, 0, 0, TAU); ctx.fill();
        circle(ctx, -4.5, -41, .65, '#fff'); circle(ctx, 3.5, -41, .65, '#fff');
        ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-2.5, -35.2); ctx.quadraticCurveTo(0, -33.8, 2.5, -35.2); ctx.stroke();
        ctx.fillStyle = 'rgba(238,128,108,.32)'; ell(ctx, -7, -37, 2.2, 1.4, 'rgba(238,128,108,.32)'); ell(ctx, 7, -37, 2.2, 1.4, 'rgba(238,128,108,.32)');
      }
      if (pal.style === 'prof' && !side) {
        ctx.strokeStyle = '#4e5a52'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(-4, -40.3, 3.2, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(4, -40.3, 3.2, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-1, -40.3); ctx.lineTo(1, -40.3); ctx.stroke();
        ctx.strokeStyle = '#ece7dc'; ctx.lineWidth = 2.3; ctx.beginPath(); ctx.moveTo(-5.5, -33.4); ctx.quadraticCurveTo(-2.5, -31.4, 0, -33); ctx.quadraticCurveTo(2.5, -31.4, 5.5, -33.4); ctx.stroke();
      }
    }
    // головной убор
    if (pal.hat) {
      ctx.fillStyle = pal.hat; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
      if (dir === 'up') {
        ctx.beginPath(); ctx.ellipse(0, -45, 12, 9, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = shade(pal.hat, -22); rr(ctx, -11.5, -40, 23, 4, 2); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.stroke();
        circle(ctx, 0, -45, 2.5, shade(pal.hat, 25));
      } else if (side) {
        ctx.beginPath(); ctx.ellipse(0, -46, 11.5, 8, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(8, -43, 11, 3.2, .06, 0, TAU); ctx.fillStyle = shade(pal.hat, 10); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.scarf || '#f2c452'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-9, -45); ctx.quadraticCurveTo(0, -43, 9, -45); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.ellipse(0, -46, 12, 8.5, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, -42.5, 13.2, 3.6, 0, 0, TAU); ctx.fillStyle = shade(pal.hat, 10); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.scarf || '#f2c452'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-10, -44.5); ctx.quadraticCurveTo(0, -42, 10, -44.5); ctx.stroke();
        circle(ctx, -1, -47.5, 2.5, shade(pal.hat, 27));
      }
    }
    // рюкзак при виде со спины
    if (dir === 'up') {
      rr(ctx, -11, -31, 22, 21, 7); ctx.fillStyle = '#cf9c50'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = '#8e683a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-8, -26); ctx.lineTo(8, -26); ctx.stroke();
      rr(ctx, -7, -17, 14, 6, 3); ctx.fillStyle = '#b78544'; ctx.fill(); ctx.strokeStyle = '#5b422d'; ctx.lineWidth = 1.7; ctx.stroke();
      cell: ctx.fillStyle = '#ffd16f'; circle(ctx, 0, -28.5, 3, '#ffd16f'); ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, -28.5, 3, 0, TAU); ctx.stroke();
    }
    // посох хранителя
    if (opts.guardian) {
      ctx.strokeStyle = ink; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(14, -2); ctx.lineTo(17, -46); ctx.stroke();
      ctx.strokeStyle = '#b98a58'; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.moveTo(14, -2); ctx.lineTo(17, -46); ctx.stroke();
      circle(ctx, 17, -50, 5.5, pal.scarf || '#ffd266'); ctx.strokeStyle = ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(17, -50, 5.5, 0, TAU); ctx.stroke();
      circle(ctx, 15.5, -51.5, 1.5, 'rgba(255,255,255,.55)');
    }
    ctx.restore();
  }

  function drawNameTag(ctx, cx, y, text, gold) {
    ctx.save();
    ctx.font = '700 11px ' + FONT;
    const tw = ctx.measureText(text).width, w = tw + 18;
    rr(ctx, cx - w / 2, y - 18, w, 18, 9);
    ctx.fillStyle = gold ? 'rgba(31,45,35,.93)' : 'rgba(8,29,29,.83)'; ctx.fill();
    ctx.strokeStyle = gold ? '#f2c35b' : 'rgba(255,233,178,.28)'; ctx.lineWidth = gold ? 1.8 : 1.2; ctx.stroke();
    ctx.fillStyle = gold ? '#ffe6a3' : '#fff1d5'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y - 8.7);
    ctx.restore();
  }

  function drawMarker(ctx, cx, y, t, kind) {
    const bob = Math.sin(t * 3.2 + (cx % 97) * .1) * 3;
    ctx.save(); ctx.translate(cx, y + bob);
    ctx.fillStyle = 'rgba(8,27,28,.25)'; ell(ctx, 0, 19, 10, 3.5, 'rgba(8,27,28,.25)');
    ctx.save(); ctx.rotate(Math.PI / 4);
    rr(ctx, -12, -12, 24, 24, 6); ctx.fillStyle = kind === 'final' ? '#f2a34c' : '#ffd36b'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.27)'; rr(ctx, -8, -8, 7, 7, 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#20322f'; ctx.font = '900 15px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(kind === 'final' ? '★' : '!', 0, 1.5);
    ctx.restore();
  }

  /* ——————————————————————— Динамические детали ——————————————————————— */

  function drawWaterFx(ctx, px, py, x, y, t) {
    const seed = hash(x, y, 203) * 6.28;
    ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      const ph = t * (k ? .7 : .55) + seed + k * 2.1;
      const dx = Math.sin(ph) * 5, yy = py + 15 + k * 18 + Math.sin(ph * .8) * 2.4;
      ctx.strokeStyle = k ? 'rgba(218,249,248,.27)' : 'rgba(225,252,250,.39)';
      ctx.lineWidth = k ? 2 : 2.3;
      ctx.beginPath(); ctx.moveTo(px + 8 + dx, yy); ctx.quadraticCurveTo(px + 17 + dx, yy - 3, px + 27 + dx, yy); ctx.stroke();
    }
    if (hash(x, y, 206) > .76) {
      const a = .25 + Math.abs(Math.sin(t * 1.8 + seed)) * .55;
      ctx.globalAlpha = a; ctx.fillStyle = '#fff9d7';
      ctx.beginPath(); ctx.arc(px + 33, py + 28, 1.7, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
  }

  function drawTallGrass(ctx, x, y, t) {
    const px = x * TILE, py = y * TILE, seed = hash(x, y, 211) * 6.28;
    ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(32,91,63,.22)';
    ctx.beginPath(); ctx.ellipse(px + 24, py + 38, 24, 7, 0, 0, TAU); ctx.fill();
    for (let row = 0; row < 2; row++) {
      const baseY = py + 34 + row * 8;
      for (let i = 0; i < 6; i++) {
        const bx = px + 4 + i * 7.5 + (row ? 3 : 0) + hash(x, y, 220 + row * 7 + i) * 3;
        const h = 20 + hash(x, y, 240 + row * 7 + i) * 14;
        const sway = Math.sin(t * 2.05 + seed + i * .65 + row * .8) * (3.2 + (i % 3) * .7);
        const cols = row ? ['#2e7d58', '#398d61', '#4a9f6c'] : ['#347f59', '#429366', '#55a573'];
        ctx.strokeStyle = cols[i % 3]; ctx.lineWidth = row ? 3.4 : 3;
        ctx.beginPath(); ctx.moveTo(bx, baseY); ctx.quadraticCurveTo(bx - 3 + sway * .5, baseY - h * .55, bx + sway, baseY - h); ctx.stroke();
        ctx.strokeStyle = 'rgba(177,226,144,.25)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(bx + .7, baseY - 3); ctx.quadraticCurveTo(bx - 1.3 + sway * .5, baseY - h * .5, bx + sway + .5, baseY - h + 2); ctx.stroke();
      }
    }
  }

  function ambient(ctx, m, camX, camY, t) {
    const zone = m.id, count = 18;
    ctx.save();
    for (let i = 0; i < count; i++) {
      const seed = i * 1.73 + (zone === 'lake' ? 4.4 : 0);
      const x = camX + ((hash(i, 7, 301) * VW + t * (zone === 'ruins' ? 6 : 9) * (i % 2 ? 1 : -1) + 1700) % VW);
      const yBase = camY + 70 + hash(i, 9, 303) * (VH - 140);
      const y = yBase + Math.sin(t * .7 + seed) * 15;
      const a = .2 + (Math.sin(t * 1.6 + seed * 2.2) + 1) * .22;
      let color = '#ffe8a4';
      if (zone === 'forest') color = i % 3 ? '#e5f59d' : '#ffe6a0';
      else if (zone === 'ruins') color = i % 2 ? '#ffc76f' : '#e9d8b3';
      else if (zone === 'lake') color = '#efffff';
      ctx.globalAlpha = a; circle(ctx, x, y, i % 4 === 0 ? 2.6 : 1.7, color);
      if (zone === 'forest' && i % 4 === 0) { ctx.globalAlpha = a * .23; circle(ctx, x, y, 6, '#e5f59d'); }
    }
    ctx.restore();
  }

  /* ——————————————————————— Главная отрисовка ——————————————————————— */

  function render(params) {
    const ctx = params.ctx, m = params.map, camX = params.camX, camY = params.camY, t = params.t;
    const player = params.player, npcs = params.npcs || [], seals = params.seals || [];
    const base = params.base;
    ctx.clearRect(0, 0, VW, VH);
    ctx.save();
    ctx.translate(-camX, -camY);
    ctx.drawImage(base, camX, camY, VW, VH, camX, camY, VW, VH);
    const x0 = Math.max(0, Math.floor(camX / TILE) - 1), x1 = Math.min(m.width - 1, Math.ceil((camX + VW) / TILE) + 1);
    const y0 = Math.max(0, Math.floor(camY / TILE) - 1), y1 = Math.min(m.height - 1, Math.ceil((camY + VH) / TILE) + 1);
    // динамическая вода и трава
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const ch = m.terrain[y][x];
      if (ch === 'w') drawWaterFx(ctx, x * TILE, y * TILE, x, y, t);
    }
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if (m.terrain[y][x] === 'G') drawTallGrass(ctx, x, y, t);
    }
    // сортируемые объекты
    const drawables = [];
    const cxMin = camX - 80, cxMax = camX + VW + 80, cyMin = camY - 130, cyMax = camY + VH + 110;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const ch = m.terrain[y][x];
      if (ch === 'T') {
        const v = Math.floor(hash(x, y, 331) * 3);
        drawables.push({ y: y * TILE + 44, draw: () => ctx.drawImage(treeSprites[v], x * TILE + 24 - 48, y * TILE + 44 - 98) });
      } else if (ch === 'r') {
        const v = Math.floor(hash(x, y, 333) * 2);
        drawables.push({ y: y * TILE + 42, draw: () => ctx.drawImage(rockSprites[v], x * TILE + 24 - 39, y * TILE + 43 - 59) });
      }
    }
    m.buildings.forEach((b) => {
      const bx = b.x * TILE, by = b.y * TILE;
      if (bx + b.w * TILE < cxMin || bx > cxMax || by + b.h * TILE < cyMin || by > cyMax) return;
      drawables.push({ y: (b.y + b.h) * TILE - 2, draw: () => drawBuilding(ctx, b, t, { seals, finalDone: params.finalDone }) });
    });
    m.props.forEach((p) => {
      const bx = p.x * TILE, by = p.y * TILE;
      if (bx + 64 < cxMin || bx > cxMax || by + 100 < cyMin || by > cyMax) return;
      drawables.push({ y: (p.y + (p.h || 1)) * TILE - 3 + (p.kind === 'sign' ? 2 : 0), draw: () => drawProp(ctx, p, t, { seals }, m.zone) });
    });
    npcs.forEach((n) => {
      const nx = n.x * TILE + 24, ny = n.y * TILE + 42;
      if (nx < cxMin || nx > cxMax || ny < cyMin || ny > cyMax) return;
      drawables.push({ y: ny, draw: () => {
        const opts = { guardian: n.role === 'guardian' };
        if (n.role === 'guardian') {
          // лёгкое сияние под хранителем
          ctx.save(); ctx.globalAlpha = .3 + Math.sin(t * 1.4) * .06;
          const g = ctx.createRadialGradient(nx, ny - 19, 2, nx, ny - 19, 38); g.addColorStop(0, n.palette.scarf || '#ffe084'); g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(nx, ny - 19, 38, 0, TAU); ctx.fill(); ctx.restore();
        }
        drawPerson(ctx, nx, ny, n.dir || 'down', n.palette, opts);
        const isGuardian = n.role === 'guardian';
        const near = Math.abs(player.tileX - n.x) + Math.abs(player.tileY - n.y) <= 5;
        if (isGuardian || near) drawNameTag(ctx, nx, ny - 60, n.name, isGuardian);
        if (isGuardian) drawMarker(ctx, nx, ny - 86, t, 'final');
      } });
    });
    // игрок
    drawables.push({ y: player.py + 44, draw: () => {
      drawPerson(ctx, player.px + 24, player.py + 44, player.dir, PLAYER_PALETTE, { moving: player.moving, walk: player.walk });
    } });
    drawables.sort((a, b) => a.y - b.y);
    drawables.forEach((d) => d.draw());
    ambient(ctx, m, camX, camY, t);
    ctx.restore();
  }

  const PLAYER_PALETTE = { coat: '#e7a344', pants: '#334f56', scarf: '#e96550', hat: '#257469', hair: '#4c3328', skin: '#f2c8a3' };

  window.MZWorldArt = { TILE, VW, VH, prepare, baseFor: (id) => baseLayers[id], render };
})();
