/* ═══════════════════════════════════════════════════════════════════════════
   БРИЗ-МАСТЕР — построй корабль и найди сокровище
   Чистый JavaScript + Canvas 2D + Web Audio. Без внешних библиотек и картинок.
   ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  /* ─────────────────────────── 1. Константы и утилиты ────────────────────── */

  const TAU = Math.PI * 2;
  const PI = Math.PI;
  const STORE_BEST = 'briz-master-best-v1';
  const STORE_SOUND = 'briz-master-sound-v1';

  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const rand = (a = 1, b = 0) => b + Math.random() * (a - b);

  function angleDelta(from, to) {
    let d = to - from;
    while (d > PI) d -= TAU;
    while (d < -PI) d += TAU;
    return d;
  }

  function hash2(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function readBest() {
    try {
      const raw = localStorage.getItem(STORE_BEST);
      if (raw === null) return null;
      const n = Number(raw);
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch (_) {
      return null;
    }
  }

  function readSoundPref() {
    try {
      return localStorage.getItem(STORE_SOUND) !== '0';
    } catch (_) {
      return true;
    }
  }

  let bestTime = readBest();
  let soundEnabled = readSoundPref();

  /* ─────────────────────────── 2. Звук (Web Audio) ───────────────────────── */

  const AudioSys = {
    ctx: null,
    master: null,
    whiteBuf: null,
    brownBuf: null,
    nextNote: 0,
    musicStep: 0,
    melody: [62, 69, 74, 69, 71, 69, 66, 69, 67, 71, 74, 71, 69, 66, 64, 62],
    bass: [50, 50, 43, 45],

    unlock() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        try {
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = soundEnabled ? 0.85 : 0;
          this.master.connect(this.ctx.destination);
          this.makeBuffers();
          this.startAmbient();
          this.nextNote = this.ctx.currentTime + 0.15;
        } catch (_) {
          this.ctx = null;
          this.master = null;
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    makeBuffers() {
      const sr = this.ctx.sampleRate;
      const white = this.ctx.createBuffer(1, sr, sr);
      const wd = white.getChannelData(0);
      for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;
      this.whiteBuf = white;

      const brown = this.ctx.createBuffer(1, sr * 3, sr);
      const bd = brown.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bd.length; i++) {
        last = (last + 0.022 * (Math.random() * 2 - 1)) / 1.022;
        bd[i] = last * 3.1;
      }
      this.brownBuf = brown;
    },

    startAmbient() {
      const c = this.ctx;
      const src = c.createBufferSource();
      src.buffer = this.brownBuf;
      src.loop = true;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 460;
      lp.Q.value = 0.35;
      const g = c.createGain();
      g.gain.value = 0.055;
      const lfo = c.createOscillator();
      lfo.frequency.value = 0.12;
      const lg = c.createGain();
      lg.gain.value = 0.022;
      lfo.connect(lg);
      lg.connect(g.gain);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.master);
      try {
        src.start();
        lfo.start();
      } catch (_) { /* noop */ }
    },

    setEnabled(on) {
      soundEnabled = !!on;
      try { localStorage.setItem(STORE_SOUND, soundEnabled ? '1' : '0'); } catch (_) { /* noop */ }
      if (this.ctx && this.master) {
        const t = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(t);
        this.master.gain.setTargetAtTime(soundEnabled ? 0.85 : 0, t, 0.025);
        if (soundEnabled) this.nextNote = t + 0.12;
      }
      updateSoundUI();
    },

    _tone(freq, at, dur, type = 'sine', vol = 0.08, slideTo = null) {
      if (!this.ctx) return;
      const c = this.ctx;
      const t = c.currentTime + at;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(Math.max(20, freq), t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + dur + 0.04);
    },

    _noise(at, dur, vol, filter = 1000, type = 'lowpass', slideTo = null) {
      if (!this.ctx || !this.whiteBuf) return;
      const c = this.ctx;
      const t = c.currentTime + at;
      const src = c.createBufferSource();
      src.buffer = this.whiteBuf;
      const f = c.createBiquadFilter();
      f.type = type;
      f.frequency.setValueAtTime(filter, t);
      if (slideTo) f.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      f.Q.value = 0.7;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f);
      f.connect(g);
      g.connect(this.master);
      src.start(t, Math.random() * 0.5);
      src.stop(t + dur + 0.04);
    },

    play(name) {
      if (!soundEnabled || !this.ctx) return;
      const T = (f, at, dur, type, vol, slide) => this._tone(f, at, dur, type, vol, slide);
      const N = (at, dur, vol, filter, type, slide) => this._noise(at, dur, vol, filter, type, slide);
      try {
        switch (name) {
          case 'click':
            T(520, 0, 0.055, 'sine', 0.065, 620);
            break;
          case 'select':
            T(610, 0, 0.045, 'triangle', 0.07, 760);
            T(900, 0.035, 0.055, 'sine', 0.04);
            break;
          case 'place':
            N(0, 0.06, 0.11, 950, 'bandpass');
            T(215, 0, 0.075, 'triangle', 0.13, 155);
            break;
          case 'erase':
            N(0, 0.075, 0.09, 1400, 'bandpass');
            T(300, 0, 0.075, 'triangle', 0.09, 165);
            break;
          case 'error':
            T(190, 0, 0.09, 'sawtooth', 0.05, 155);
            T(148, 0.085, 0.12, 'sawtooth', 0.045, 120);
            break;
          case 'ready':
            [523.25, 659.25, 783.99].forEach((f, i) => T(f, i * 0.07, 0.2, 'sine', 0.085));
            break;
          case 'launch':
            N(0, 0.85, 0.15, 700, 'lowpass');
            [392, 523.25, 659.25, 783.99].forEach((f, i) => T(f, 0.1 + i * 0.1, 0.32, 'triangle', 0.08));
            T(98, 0.05, 0.65, 'sine', 0.11, 68);
            break;
          case 'coin':
            T(987.77, 0, 0.075, 'sine', 0.065, 1318.5);
            T(1318.5, 0.055, 0.15, 'sine', 0.055);
            break;
          case 'zone':
            T(440, 0, 0.16, 'triangle', 0.055);
            T(554.37, 0.09, 0.2, 'triangle', 0.05);
            break;
          case 'bump':
            N(0, 0.22, 0.26, 380, 'lowpass');
            T(118, 0, 0.24, 'sine', 0.2, 48);
            break;
          case 'recover':
            [392, 523.25, 659.25].forEach((f, i) => T(f, i * 0.08, 0.22, 'sine', 0.08));
            break;
          case 'win':
            [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => T(f, i * 0.12, 0.48, 'triangle', 0.09));
            [523.25, 659.25, 783.99, 1046.5].forEach((f) => T(f, 0.72, 1.25, 'sine', 0.05));
            T(130.81, 0.72, 1.2, 'sine', 0.09);
            T(196, 0.72, 1.2, 'triangle', 0.045);
            break;
          default:
            break;
        }
      } catch (_) { /* звук не должен ломать игру */ }
    },

    _noteAtNow(freq, t, dur, type, vol) {
      const c = this.ctx;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.master);
      o.start(t);
      o.stop(t + dur + 0.04);
    },

    musicTick(active) {
      if (!this.ctx || !soundEnabled) return;
      if (!active) return;
      const c = this.ctx;
      const now = c.currentTime;
      if (this.nextNote < now) this.nextNote = now + 0.06;
      const eighth = 60 / 108 / 2;
      let guard = 0;
      const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
      while (this.nextNote < now + 0.22 && guard < 4) {
        const step = this.musicStep % 16;
        const t = this.nextNote;
        this._noteAtNow(midi(this.melody[step]), t, eighth * 0.82, 'triangle', 0.038);
        if (step % 2 === 0) {
          this._noteAtNow(midi(this.melody[step]) / 2, t, eighth * 1.4, 'sine', 0.02);
        }
        if (step % 4 === 0) {
          const bassNote = this.bass[Math.floor(step / 4) % 4];
          this._noteAtNow(midi(bassNote - 12), t, eighth * 3.4, 'sine', 0.052);
          this._noteAtNow(midi(bassNote), t + eighth * 2, eighth * 0.8, 'triangle', 0.025);
        }
        this.nextNote += eighth;
        this.musicStep++;
        guard++;
      }
    },
  };

  /* ─────────────────────────── 3. DOM и состояние ────────────────────────── */

  const el = {
    stage: $('stage'), canvas: $('gameCanvas'),
    buildHint: $('buildHint'), buildPanel: $('buildPanel'), palette: $('palette'),
    budgetLeft: $('budgetLeft'), eraseTool: $('eraseTool'), undoBtn: $('undoBtn'), clearBtn: $('clearBtn'),
    launchBtn: $('launchBtn'), launchNote: $('launchNote'),
    sailCount: $('sailCount'), helmCount: $('helmCount'), hpCount: $('hpCount'), speedCount: $('speedCount'),
    statSail: $('statSail'), statHelm: $('statHelm'), statHp: $('statHp'), statSpeed: $('statSpeed'),
    sailHud: $('sailHud'), hullText: $('hullText'), hullBar: $('hullBar'), hullFill: $('hullFill'),
    hudSails: $('hudSails'), hudCoins: $('hudCoins'), sailDistance: $('sailDistance'),
    zoneName: $('zoneName'), coursePercent: $('coursePercent'),
    minimap: $('minimapCanvas'),
    toast: $('toast'), fade: $('fade'), fadeKicker: $('fadeKicker'), fadeTitle: $('fadeTitle'), fadeSub: $('fadeSub'),
    overlay: $('overlay'), timer: $('timer'),
    soundBtn: $('soundBtn'), soundIconUse: $('soundIconUse'), pauseBtn: $('pauseBtn'), helpBtn: $('helpBtn'),
    startBtn: $('startBtn'), bestScoreChip: $('bestScoreChip'), bestScore: $('bestScore'),
    resumeBtn: $('resumeBtn'), restartBtn: $('restartBtn'), pauseHomeBtn: $('pauseHomeBtn'),
    retrySailBtn: $('retrySailBtn'), rebuildBtn: $('rebuildBtn'),
    playAgainBtn: $('playAgainBtn'), winHomeBtn: $('winHomeBtn'),
    winTime: $('winTime'), winCoins: $('winCoins'), winHits: $('winHits'), winBest: $('winBest'), recordBadge: $('recordBadge'),
    helpCloseBtn: $('helpCloseBtn'), helpCloseX: $('helpCloseX'),
    screens: Array.from(document.querySelectorAll('.screen')),
    steps: Array.from(document.querySelectorAll('.step')),
  };
  const ctx = el.canvas.getContext('2d');
  const mmCtx = el.minimap.getContext('2d');
  let toastTimer = 0;

  const GRID_COLS = 9;
  const GRID_ROWS = 7;
  const PIVOT_COL = 4;
  const PIVOT_ROW = 3;
  const BUDGET = 18;
  const SHIP_CELL = 40;
  const CORE_CELLS = [[2, 3], [2, 4], [3, 3], [3, 4]];

  const BLOCKS = {
    oak: { name: 'Дубовый блок', cost: 1, hp: 1 },
    sail: { name: 'Парус', cost: 2, hp: 1 },
    helm: { name: 'Штурвал', cost: 2, hp: 1 },
    armor: { name: 'Броня', cost: 3, hp: 3 },
  };

  const view = { w: 1, h: 1, dpr: 1 };

  const state = {
    phase: 'menu',
    overlay: 'start',
    helpBack: null,
    time: 0,
    elapsed: 0,
    timerText: '',
    transition: null,
    selectedBlock: 'oak',
    tool: 'place',
    grid: null,
    undoStack: [],
    stats: null,
    keys: new Set(),
    pointer: { x: 0, y: 0, down: false, id: null, hover: null },
    drag: null,
    build: { fx: [], cellFx: [], layout: null, dragToastAt: -9 },
    sail: null,
    finished: false,
    finishTime: 0,
    finalStats: null,
    sunk: false,
  };

  /* ─────────────────────────── 4. Сетка и характеристики ─────────────────── */

  function makeEmptyGrid() {
    const g = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null));
    for (const [r, c] of CORE_CELLS) g[r][c] = 'core';
    return g;
  }

  function cloneGrid(grid) {
    return grid.map((row) => row.slice());
  }

  function countExtras(grid) {
    let n = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (grid[r][c] && grid[r][c] !== 'core') n++;
      }
    }
    return n;
  }

  function gridConnected(grid) {
    const start = CORE_CELLS[0];
    if (!grid[start[0]][start[1]]) return false;
    const seen = new Uint8Array(GRID_ROWS * GRID_COLS);
    const stack = [start[0] * GRID_COLS + start[1]];
    seen[stack[0]] = 1;
    let visited = 0;
    while (stack.length) {
      const k = stack.pop();
      visited++;
      const r = Math.floor(k / GRID_COLS);
      const c = k % GRID_COLS;
      const neighbors = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
      for (const [nr, nc] of neighbors) {
        if (nr < 0 || nr >= GRID_ROWS || nc < 0 || nc >= GRID_COLS) continue;
        const nk = nr * GRID_COLS + nc;
        if (!seen[nk] && grid[nr][nc]) {
          seen[nk] = 1;
          stack.push(nk);
        }
      }
    }
    let total = 0;
    for (let r = 0; r < GRID_ROWS; r++) for (let c = 0; c < GRID_COLS; c++) if (grid[r][c]) total++;
    return visited === total;
  }

  function hasOccupiedNeighbor(grid, r, c) {
    return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].some(([nr, nc]) => (
      nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS && !!grid[nr][nc]
    ));
  }

  function computeStatsFromGrid(grid) {
    const s = { spent: 0, sails: 0, helm: 0, armor: 0, oak: 0, core: 0, hp: 0, speed: 0, budgetLeft: BUDGET, ok: false };
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = grid[r][c];
        if (!t) continue;
        if (t === 'core') { s.core++; s.hp += 1; continue; }
        const b = BLOCKS[t];
        s.spent += b.cost;
        s.hp += b.hp;
        if (t === 'sail') s.sails++;
        else if (t === 'helm') s.helm++;
        else if (t === 'armor') s.armor++;
        else s.oak++;
      }
    }
    s.speed = 130 + s.sails * 32 - s.armor * 2;
    s.budgetLeft = BUDGET - s.spent;
    s.ok = s.sails >= 1 && s.helm === 1;
    return s;
  }

  function recomputeBuildStats() {
    state.stats = computeStatsFromGrid(state.grid);
    return state.stats;
  }

  function computeBoatLocal(grid, cell) {
    const blocks = [];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (!grid[r][c]) continue;
        const lx = ((c + 0.5) - PIVOT_COL) * cell;
        const ly = ((r + 0.5) - PIVOT_ROW) * cell;
        blocks.push({ c, r, lx, ly, type: grid[r][c], radius: cell * 0.36 });
        minX = Math.min(minX, lx); maxX = Math.max(maxX, lx);
        minY = Math.min(minY, ly); maxY = Math.max(maxY, ly);
      }
    }
    return { blocks, minX, maxX, minY, maxY };
  }

  /* ─────────────────────────── 5. Примитивы рисования ───────────────────── */

  function rr(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function circle(c, x, y, r) {
    c.beginPath();
    c.arc(x, y, Math.max(0.01, r), 0, TAU);
  }

  function fillCircle(c, x, y, r, fill) {
    circle(c, x, y, r);
    c.fillStyle = fill;
    c.fill();
  }

  function drawCoreMedallion(c, r, time) {
    c.save();
    const pulse = 1 + Math.sin(time * 2.1) * 0.018;
    c.scale(pulse, pulse);
    circle(c, 0, 1.5, r);
    c.fillStyle = 'rgba(0, 14, 24, 0.3)';
    c.fill();
    let g = c.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#ffe49a');
    g.addColorStop(0.5, '#f6c35e');
    g.addColorStop(1, '#d39635');
    circle(c, 0, 0, r);
    c.fillStyle = g;
    c.fill();
    c.lineWidth = Math.max(1.5, r * 0.12);
    c.strokeStyle = '#6a431e';
    c.stroke();
    circle(c, 0, 0, r * 0.77);
    c.fillStyle = '#0e475c';
    c.fill();
    c.lineWidth = Math.max(1, r * 0.065);
    c.strokeStyle = 'rgba(255, 245, 214, 0.78)';
    c.stroke();
    c.save();
    c.rotate(time * 0.06);
    c.setLineDash([r * 0.14, r * 0.14]);
    circle(c, 0, 0, r * 0.61);
    c.lineWidth = Math.max(1, r * 0.045);
    c.strokeStyle = 'rgba(255, 228, 158, 0.55)';
    c.stroke();
    c.restore();
    for (let k = 0; k < 4; k++) {
      c.save();
      c.rotate(k * TAU / 4);
      c.beginPath();
      c.moveTo(0, -r * 0.56);
      c.lineTo(r * 0.105, -r * 0.08);
      c.lineTo(0, 0);
      c.lineTo(-r * 0.105, -r * 0.08);
      c.closePath();
      c.fillStyle = '#fff2d0';
      c.fill();
      c.restore();
      c.save();
      c.rotate(k * TAU / 4 + TAU / 8);
      c.beginPath();
      c.moveTo(0, -r * 0.38);
      c.lineTo(r * 0.08, -r * 0.04);
      c.lineTo(0, r * 0.04);
      c.lineTo(-r * 0.08, -r * 0.04);
      c.closePath();
      c.fillStyle = '#6fd4c7';
      c.fill();
      c.restore();
    }
    circle(c, 0, 0, r * 0.13);
    c.fillStyle = '#f6c35e';
    c.fill();
    c.lineWidth = Math.max(1, r * 0.055);
    c.strokeStyle = '#6a431e';
    c.stroke();
    c.restore();
  }

  function drawBlock(c, size, type, opts = {}) {
    const time = opts.time || 0;
    const idx = opts.index || 0;
    const ghost = !!opts.ghost;
    const inset = size * 0.055;
    const w = size - inset * 2;
    const rad = size * 0.165;
    const half = w / 2;
    const strokeW = Math.max(1.4, size * 0.052);
    c.save();
    if (type === 'core') type = 'oak';
    if (ghost) c.globalAlpha *= (opts.ghostAlpha === undefined ? 0.62 : opts.ghostAlpha);

    if (!ghost) {
      rr(c, -half + size * 0.025, -half + size * 0.05, w, w, rad);
      c.fillStyle = 'rgba(0, 17, 27, 0.25)';
      c.fill();
    }

    if (type === 'oak') {
      const g = c.createLinearGradient(0, -half, 0, half);
      g.addColorStop(0, '#efb975');
      g.addColorStop(0.48, '#d99b5d');
      g.addColorStop(1, '#b97843');
      rr(c, -half, -half, w, w, rad);
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = 'rgba(87, 49, 26, 0.86)';
      c.lineWidth = strokeW;
      c.stroke();
      c.save();
      rr(c, -half, -half, w, w, rad);
      c.clip();
      c.fillStyle = 'rgba(255, 235, 198, 0.22)';
      c.fillRect(-half, -half, w, w * 0.28);
      c.strokeStyle = 'rgba(106, 62, 32, 0.48)';
      c.lineWidth = Math.max(1, size * 0.028);
      c.beginPath();
      c.moveTo(-half, -w * 0.17);
      c.lineTo(half, -w * 0.17);
      c.moveTo(-half, w * 0.17);
      c.lineTo(half, w * 0.17);
      c.stroke();
      c.strokeStyle = 'rgba(101, 58, 30, 0.28)';
      c.beginPath();
      c.moveTo(-w * 0.29, -w * 0.26);
      c.quadraticCurveTo(-w * 0.13, -w * 0.21, -w * 0.04, -w * 0.24);
      c.moveTo(w * 0.07, w * 0.26);
      c.quadraticCurveTo(w * 0.19, w * 0.22, w * 0.32, w * 0.25);
      c.stroke();
      c.fillStyle = 'rgba(76, 43, 23, 0.67)';
      for (const [nx, ny] of [[-0.31, -0.28], [0.31, -0.28], [-0.31, 0.29], [0.31, 0.29]]) {
        circle(c, w * nx, w * ny, size * 0.021);
        c.fill();
      }
      c.restore();
      rr(c, -half + size * 0.035, -half + size * 0.035, w - size * 0.07, w - size * 0.07, rad * 0.78);
      c.strokeStyle = 'rgba(255, 226, 182, 0.24)';
      c.lineWidth = Math.max(1, size * 0.021);
      c.stroke();
    } else if (type === 'armor') {
      const g = c.createLinearGradient(-half, -half, half, half);
      g.addColorStop(0, '#d5e3e8');
      g.addColorStop(0.5, '#97b0bc');
      g.addColorStop(1, '#678695');
      rr(c, -half, -half, w, w, rad);
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = '#304c5c';
      c.lineWidth = strokeW;
      c.stroke();
      c.save();
      rr(c, -half, -half, w, w, rad);
      c.clip();
      c.fillStyle = 'rgba(255, 255, 255, 0.17)';
      c.beginPath();
      c.moveTo(-half, -half);
      c.lineTo(half * 0.45, -half);
      c.lineTo(-half, half * 0.55);
      c.closePath();
      c.fill();
      c.restore();
      const inner = w * 0.69;
      rr(c, -inner / 2, -inner / 2, inner, inner, rad * 0.62);
      c.fillStyle = 'rgba(222, 237, 241, 0.32)';
      c.fill();
      c.strokeStyle = '#f2bb50';
      c.lineWidth = Math.max(1.4, size * 0.052);
      c.stroke();
      c.fillStyle = '#ffd571';
      c.strokeStyle = 'rgba(84, 55, 20, 0.7)';
      c.lineWidth = Math.max(0.8, size * 0.018);
      for (const [nx, ny] of [[-0.27, -0.27], [0.27, -0.27], [-0.27, 0.27], [0.27, 0.27]]) {
        circle(c, w * nx, w * ny, size * 0.037);
        c.fill();
        c.stroke();
      }
    } else if (type === 'sail') {
      const billow = Math.sin(time * 2.6 + idx * 0.93) * size * 0.018;
      const g = c.createLinearGradient(0, -half, 0, half);
      g.addColorStop(0, '#fff9e9');
      g.addColorStop(0.55, '#f7ebd0');
      g.addColorStop(1, '#dfc79b');
      rr(c, -half, -half, w, w, rad);
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = '#8f734d';
      c.lineWidth = strokeW;
      c.stroke();
      c.save();
      rr(c, -half, -half, w, w, rad);
      c.clip();
      const rg = c.createRadialGradient(-w * 0.22, -w * 0.28, w * 0.03, 0, 0, w * 0.8);
      rg.addColorStop(0, 'rgba(255, 255, 250, 0.55)');
      rg.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
      rg.addColorStop(1, 'rgba(134, 104, 62, 0.22)');
      c.fillStyle = rg;
      c.fillRect(-half, -half, w, w);
      c.strokeStyle = 'rgba(128, 99, 61, 0.38)';
      c.lineWidth = Math.max(1, size * 0.027);
      for (const dx of [-0.22, 0.21]) {
        c.beginPath();
        c.moveTo(w * dx, -half);
        c.quadraticCurveTo(w * (dx + 0.07) + billow * 1.4, 0, w * dx, half);
        c.stroke();
      }
      c.fillStyle = 'rgba(235, 97, 80, 0.93)';
      c.beginPath();
      c.moveTo(-half, -w * 0.045);
      c.quadraticCurveTo(0, -w * 0.115 + billow, half, -w * 0.045);
      c.lineTo(half, w * 0.09);
      c.quadraticCurveTo(0, w * 0.025 + billow, -half, w * 0.09);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(122, 91, 54, 0.32)';
      c.lineWidth = Math.max(1, size * 0.035);
      c.beginPath();
      c.moveTo(w * 0.3, -half);
      c.quadraticCurveTo(w * 0.41 + billow * 0.6, 0, w * 0.25, half);
      c.stroke();
      circle(c, 0, billow * 0.8, size * 0.088);
      c.fillStyle = '#7b4829';
      c.fill();
      c.strokeStyle = '#4b2b18';
      c.lineWidth = Math.max(1, size * 0.032);
      c.stroke();
      fillCircle(c, -size * 0.024, billow * 0.8 - size * 0.026, size * 0.024, 'rgba(242, 194, 119, 0.8)');
      c.restore();
    } else if (type === 'helm') {
      const g = c.createLinearGradient(0, -half, 0, half);
      g.addColorStop(0, '#dc9d5e');
      g.addColorStop(1, '#ab6c3e');
      rr(c, -half, -half, w, w, rad);
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = 'rgba(83, 46, 24, 0.88)';
      c.lineWidth = strokeW;
      c.stroke();
      c.save();
      c.rotate(Math.sin(time * 0.9 + idx) * 0.05);
      c.lineCap = 'round';
      const R = w * 0.305;
      for (let pass = 0; pass < 2; pass++) {
        for (let k = 0; k < 8; k++) {
          const a = k * TAU / 8 + 0.2;
          c.beginPath();
          c.moveTo(Math.cos(a) * R * 0.3, Math.sin(a) * R * 0.3);
          c.lineTo(Math.cos(a) * R * 1.2, Math.sin(a) * R * 1.2);
          c.strokeStyle = pass === 0 ? '#5a331d' : '#ffd998';
          c.lineWidth = pass === 0 ? size * 0.105 : size * 0.052;
          c.stroke();
        }
        circle(c, 0, 0, R);
        c.strokeStyle = pass === 0 ? '#5a331d' : '#ffd998';
        c.lineWidth = pass === 0 ? size * 0.14 : size * 0.078;
        c.stroke();
      }
      for (let k = 0; k < 8; k++) {
        const a = k * TAU / 8 + 0.2;
        circle(c, Math.cos(a) * R * 1.22, Math.sin(a) * R * 1.22, size * 0.045);
        c.fillStyle = '#ffe2a6';
        c.fill();
        c.lineWidth = Math.max(1, size * 0.025);
        c.strokeStyle = '#5a331d';
        c.stroke();
      }
      circle(c, 0, 0, size * 0.12);
      c.fillStyle = '#704225';
      c.fill();
      c.lineWidth = size * 0.042;
      c.strokeStyle = '#f6c76e';
      c.stroke();
      fillCircle(c, 0, 0, size * 0.042, '#4e2d1b');
      c.restore();
    }
    c.restore();
  }

  function drawGridBoat(c, grid, px, py, angle, cell, time, opts = {}) {
    const alpha = opts.alpha === undefined ? 1 : opts.alpha;
    c.save();
    c.translate(px, py);
    // Мягкая тень под всем кораблём
    c.save();
    c.rotate(angle + PI / 2);
    c.translate(cell * 0.07, cell * 0.15);
    c.fillStyle = `rgba(0, 16, 27, ${0.27 * alpha})`;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let cc = 0; cc < GRID_COLS; cc++) {
        if (!grid[r][cc]) continue;
        const lx = ((cc + 0.5) - PIVOT_COL) * cell;
        const ly = ((r + 0.5) - PIVOT_ROW) * cell;
        rr(c, lx - cell * 0.46, ly - cell * 0.46, cell * 0.92, cell * 0.92, cell * 0.16);
        c.fill();
      }
    }
    c.restore();

    c.rotate(angle + PI / 2);
    c.globalAlpha *= alpha;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let cc = 0; cc < GRID_COLS; cc++) {
        const t = grid[r][cc];
        if (!t) continue;
        const lx = ((cc + 0.5) - PIVOT_COL) * cell;
        const ly = ((r + 0.5) - PIVOT_ROW) * cell;
        c.save();
        c.translate(lx, ly);
        drawBlock(c, cell, t, { time, index: r * GRID_COLS + cc });
        c.restore();
      }
    }
    drawCoreMedallion(c, cell * 0.5, time);
    c.restore();
  }

  /* ─────────────────────────── 6. Частицы ────────────────────────────────── */

  function burst(list, x, y, opts = {}) {
    const count = opts.count || 9;
    const colors = opts.colors || ['#ffd36d', '#fff1c9', '#f0ad45'];
    const speed = opts.speed || 120;
    const life = opts.life || 0.6;
    const size = opts.size || 4;
    const gravity = opts.gravity === undefined ? 160 : opts.gravity;
    const kind = opts.kind || 'dot';
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const v = speed * (0.35 + Math.random() * 0.75);
      list.push({
        x, y,
        vx: Math.cos(a) * v + (opts.vx || 0),
        vy: Math.sin(a) * v + (opts.vy || 0),
        life: life * (0.65 + Math.random() * 0.55),
        maxLife: life,
        size: size * (0.6 + Math.random() * 0.8),
        color: colors[Math.floor(Math.random() * colors.length)],
        type: kind,
        rot: Math.random() * TAU,
        vr: (Math.random() - 0.5) * 9,
        gravity,
      });
    }
  }

  function addFloatText(list, x, y, text, color = '#ffe6a6', size = 18) {
    list.push({
      x, y, vx: 0, vy: -44, life: 1.05, maxLife: 1.05, size,
      color, type: 'text', text, rot: 0, vr: 0, gravity: -10,
    });
  }

  function updateFxList(list, dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.life -= dt;
      if (p.life <= 0) {
        list.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.gravity || 0) * dt;
      p.vx *= Math.exp(-0.9 * dt);
      p.rot += p.vr * dt;
    }
  }

  function drawFxList(c, list) {
    for (const p of list) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      c.save();
      c.globalAlpha = Math.min(1, a * 1.5);
      c.translate(p.x, p.y);
      if (p.type === 'text') {
        c.font = `700 ${p.size}px "Trebuchet MS", "Segoe UI", sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.lineWidth = 4;
        c.strokeStyle = 'rgba(6, 30, 43, 0.6)';
        c.strokeText(p.text, 0, 0);
        c.fillStyle = p.color;
        c.fillText(p.text, 0, 0);
      } else if (p.type === 'spark') {
        c.rotate(p.rot);
        const s = p.size * (0.6 + a * 0.7);
        c.fillStyle = p.color;
        c.beginPath();
        for (let k = 0; k < 8; k++) {
          const r = k % 2 === 0 ? s : s * 0.34;
          const ang = k * TAU / 8;
          if (k === 0) c.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
          else c.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        c.closePath();
        c.fill();
      } else if (p.type === 'ring') {
        circle(c, 0, 0, p.size * (1.8 - a * 0.8));
        c.strokeStyle = p.color;
        c.lineWidth = 3 * a;
        c.stroke();
      } else if (p.type === 'confetti') {
        c.rotate(p.rot);
        c.fillStyle = p.color;
        c.fillRect(-p.size, -p.size * 0.42, p.size * 2, p.size * 0.84);
      } else {
        circle(c, 0, 0, p.size * (0.55 + a * 0.45));
        c.fillStyle = p.color;
        c.fill();
      }
      c.restore();
    }
  }

  /* ─────────────────────────── 7. Море, пальмы, острова ──────────────────── */

  function drawOceanBackground(c, w, h, time, spacing = 90) {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#157f97');
    g.addColorStop(0.52, '#0f657f');
    g.addColorStop(1, '#0a4862');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    drawWaterPattern(c, 0, 0, w, h, time, spacing);
  }

  function drawWaterPattern(c, x0, y0, w, h, time, spacing = 90) {
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    const c0 = Math.floor(x0 / spacing) - 1;
    const c1 = Math.floor((x0 + w) / spacing) + 1;
    const r0 = Math.floor(y0 / spacing) - 1;
    const r1 = Math.floor((y0 + h) / spacing) + 1;
    for (let gy = r0; gy <= r1; gy++) {
      for (let gx = c0; gx <= c1; gx++) {
        const h1 = hash2(gx + 17, gy + 3);
        const h2 = hash2(gx * 1.7 + 5.3, gy * 2.1 + 9.1);
        const px = gx * spacing + h1 * spacing * 0.8 + Math.sin(time * 0.36 + h2 * TAU) * 10;
        const py = gy * spacing + h2 * spacing * 0.72 + Math.cos(time * 0.28 + h1 * TAU) * 7;
        if (h1 > 0.82) {
          const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 1.15 + h2 * 9));
          c.strokeStyle = `rgba(214, 251, 244, ${0.06 + 0.17 * tw})`;
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(px - 7 * tw, py);
          c.lineTo(px + 7 * tw, py);
          c.moveTo(px, py - 7 * tw);
          c.lineTo(px, py + 7 * tw);
          c.stroke();
        } else {
          const len = spacing * (0.095 + 0.075 * h1);
          c.strokeStyle = `rgba(198, 247, 240, ${0.075 + 0.065 * h2})`;
          c.lineWidth = 1.8;
          c.beginPath();
          c.moveTo(px - len, py);
          c.quadraticCurveTo(px, py - 4.5, px + len, py);
          c.stroke();
          if (h2 > 0.62) {
            c.beginPath();
            c.moveTo(px - len * 0.5, py + 9);
            c.quadraticCurveTo(px + len * 0.1, py + 5.5, px + len * 0.8, py + 8);
            c.strokeStyle = 'rgba(198, 247, 240, 0.055)';
            c.stroke();
          }
        }
      }
    }
    c.restore();
  }

  function drawVignette(c, w, h) {
    const g = c.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    g.addColorStop(0, 'rgba(2, 21, 33, 0)');
    g.addColorStop(0.7, 'rgba(2, 21, 33, 0.12)');
    g.addColorStop(1, 'rgba(2, 18, 30, 0.42)');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }

  function drawPalm(c, x, y, r, rot, seed, time) {
    c.save();
    c.translate(x, y);
    c.fillStyle = 'rgba(7, 34, 38, 0.24)';
    c.beginPath();
    c.ellipse(r * 0.16, r * 0.22, r * 0.86, r * 0.62, 0.35, 0, TAU);
    c.fill();
    for (let k = 0; k < 6; k++) {
      c.save();
      c.rotate(rot + k * TAU / 6 + Math.sin(time * 0.75 + seed + k) * 0.025);
      const rf = r * (k % 2 === 0 ? 1 : 0.84);
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(rf * 0.36, -rf * 0.4, 0, -rf);
      c.quadraticCurveTo(-rf * 0.33, -rf * 0.42, 0, 0);
      c.fillStyle = k % 2 === 0 ? '#3f9660' : '#58ad71';
      c.fill();
      c.strokeStyle = 'rgba(15, 65, 47, 0.35)';
      c.lineWidth = 1;
      c.stroke();
      c.beginPath();
      c.moveTo(0, -r * 0.08);
      c.lineTo(0, -rf * 0.86);
      c.strokeStyle = 'rgba(22, 80, 53, 0.34)';
      c.stroke();
      c.restore();
    }
    fillCircle(c, 0, 0, r * 0.17, '#8a5a33');
    fillCircle(c, -r * 0.04, -r * 0.04, r * 0.07, '#bd8754');
    c.restore();
  }

  function drawIslandCluster(c, cluster, idx, time) {
    const circles = cluster.circles;
    // Светлая отмель
    for (let i = 0; i < circles.length; i++) {
      const q = circles[i];
      const pulse = Math.sin(time * 0.85 + q.x * 0.012 + idx) * 2.2;
      fillCircle(c, q.x, q.y, q.r + 36 + pulse, 'rgba(126, 233, 215, 0.065)');
      fillCircle(c, q.x, q.y, q.r + 17 - pulse * 0.5, 'rgba(143, 240, 222, 0.105)');
    }
    // Песок (сначала все круги, чтобы перекрытия выглядели единым островом)
    for (let i = 0; i < circles.length; i++) {
      const q = circles[i];
      circle(c, q.x, q.y, q.r);
      c.fillStyle = '#e2bd7b';
      c.fill();
      c.strokeStyle = 'rgba(90, 60, 31, 0.52)';
      c.lineWidth = 6;
      c.stroke();
    }
    // Тёплые пятна песка
    for (let i = 0; i < circles.length; i++) {
      const q = circles[i];
      for (let k = 0; k < 4; k++) {
        const a = hash2(idx * 9 + i, k + 11) * TAU;
        const d = q.r * (0.55 + 0.3 * hash2(i + 4, k + idx));
        fillCircle(c, q.x + Math.cos(a) * d, q.y + Math.sin(a) * d, q.r * (0.06 + 0.05 * hash2(k, i + 3)), 'rgba(182, 136, 74, 0.28)');
      }
    }
    // Зелень
    for (let i = 0; i < circles.length; i++) {
      const q = circles[i];
      circle(c, q.x, q.y, q.r * 0.73);
      c.fillStyle = '#54a36b';
      c.fill();
    }
    for (let i = 0; i < circles.length; i++) {
      const q = circles[i];
      circle(c, q.x - q.r * 0.05, q.y - q.r * 0.06, q.r * 0.5);
      c.fillStyle = '#68b87c';
      c.fill();
    }
    // Кусты и пальмы
    for (let i = 0; i < circles.length; i++) {
      const q = circles[i];
      const bushN = q.r > 95 ? 4 : 2;
      for (let k = 0; k < bushN; k++) {
        const a = hash2(idx * 11 + i * 3, k + 20) * TAU;
        const d = q.r * (0.22 + 0.4 * hash2(i * 5 + k, idx + 31));
        const bx = q.x + Math.cos(a) * d;
        const by = q.y + Math.sin(a) * d;
        const br = q.r * (0.075 + 0.055 * hash2(k + 7, i + 12));
        fillCircle(c, bx + 2, by + 3, br, 'rgba(17, 60, 47, 0.27)');
        fillCircle(c, bx, by, br, '#2f8157');
        fillCircle(c, bx - br * 0.25, by - br * 0.28, br * 0.55, '#4ca46d');
      }
      const palmN = q.r > 140 ? 2 : 1;
      for (let k = 0; k < palmN; k++) {
        const a = hash2(idx * 17 + i * 7, k + 41) * TAU;
        const d = q.r * (0.25 + 0.22 * k) * hash2(i + 7, k + 3);
        drawPalm(c, q.x + Math.cos(a) * d, q.y + Math.sin(a) * d, Math.min(34, q.r * 0.21), a * 0.7 + k, idx + i + k, time);
      }
    }
  }

  function drawRock(c, rock, time) {
    const r = rock.r;
    c.save();
    c.translate(rock.x, rock.y);
    const pulse = Math.sin(time * 1.1 + rock.x * 0.05) * 1.5;
    circle(c, 0, 0, r + 11 + pulse);
    c.strokeStyle = 'rgba(203, 248, 242, 0.24)';
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = 'rgba(4, 25, 39, 0.3)';
    c.beginPath();
    c.ellipse(r * 0.15, r * 0.25, r * 1.04, r * 0.86, 0.2, 0, TAU);
    c.fill();
    c.beginPath();
    const n = 8;
    for (let k = 0; k < n; k++) {
      const a = k * TAU / n + rock.seed * 0.31;
      const rr2 = r * (0.82 + 0.22 * hash2(rock.seed, k + 2));
      const px = Math.cos(a) * rr2;
      const py = Math.sin(a) * rr2 * 0.9;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    const g = c.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#b6c7c3');
    g.addColorStop(0.46, '#75939b');
    g.addColorStop(1, '#3d5c6b');
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = '#264450';
    c.lineWidth = 3.2;
    c.stroke();
    // блик и трещинка
    c.beginPath();
    c.moveTo(-r * 0.36, -r * 0.2);
    c.lineTo(-r * 0.1, -r * 0.5);
    c.lineTo(r * 0.02, -r * 0.24);
    c.strokeStyle = 'rgba(236, 249, 239, 0.38)';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.stroke();
    c.beginPath();
    c.moveTo(r * 0.12, r * 0.08);
    c.lineTo(r * 0.34, r * 0.26);
    c.lineTo(r * 0.26, r * 0.5);
    c.strokeStyle = 'rgba(28, 58, 69, 0.48)';
    c.lineWidth = 2;
    c.stroke();
    c.restore();
  }

  function drawWhirlpool(c, w, time) {
    const R = w.r;
    c.save();
    c.translate(w.x, w.y);
    const g = c.createRadialGradient(0, 0, R * 0.05, 0, 0, R);
    g.addColorStop(0, 'rgba(3, 25, 43, 0.76)');
    g.addColorStop(0.45, 'rgba(5, 44, 67, 0.42)');
    g.addColorStop(1, 'rgba(8, 68, 92, 0)');
    fillCircle(c, 0, 0, R, g);
    c.save();
    c.rotate(time * 0.62);
    c.lineCap = 'round';
    for (let k = 0; k < 5; k++) {
      c.beginPath();
      for (let j = 0; j <= 24; j++) {
        const t = j / 24;
        const arm = k * TAU / 5;
        const a = arm + t * 3.25;
        const rad = R * (0.07 + 0.86 * t);
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (j === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.strokeStyle = `rgba(202, 247, 242, ${0.13 + 0.025 * k})`;
      c.lineWidth = 2.4;
      c.stroke();
    }
    c.restore();
    circle(c, 0, 0, R * 0.58);
    c.strokeStyle = 'rgba(197, 243, 239, 0.13)';
    c.lineWidth = 1.5;
    c.setLineDash([5, 12]);
    c.stroke();
    c.restore();
  }

  /* ─────────────────────────── 8. Карта моря ─────────────────────────────── */

  const WORLD = { w: 4560, h: 1900, bound: { x0: 82, x1: 4478, y0: 96, y1: 1804 } };

  const ROUTE = [
    { x: 370, y: 980 },
    { x: 760, y: 970 },
    { x: 1130, y: 730 },
    { x: 1450, y: 610 },
    { x: 1700, y: 930 },
    { x: 1880, y: 1240 },
    { x: 2220, y: 1380 },
    { x: 2520, y: 1110 },
    { x: 2800, y: 770 },
    { x: 3140, y: 650 },
    { x: 3440, y: 850 },
    { x: 3660, y: 1050 },
    { x: 3970, y: 930 },
  ];

  const GOAL = { x: 3970, y: 930, trigger: 108, visual: 100 };

  const ZONES = [
    { x: 0, name: 'Тихая бухта' },
    { x: 1300, name: 'Водовороты' },
    { x: 2300, name: 'Коралловый лабиринт' },
    { x: 3420, name: 'Бухта сокровищ' },
  ];

  const HOME_CIRCLES = [
    { x: 140, y: 1150, r: 105 },
    { x: 205, y: 1240, r: 70 },
    { x: 80, y: 1040, r: 70 },
  ];

  const ISLAND_CLUSTERS = [
    { name: 'Мыс Черепахи', circles: [
      { x: 850, y: 380, r: 145 }, { x: 1060, y: 360, r: 180 },
      { x: 1240, y: 280, r: 120 }, { x: 720, y: 250, r: 105 },
    ] },
    { circles: [
      { x: 860, y: 1540, r: 155 }, { x: 1080, y: 1610, r: 165 },
      { x: 1300, y: 1670, r: 110 }, { x: 680, y: 1650, r: 105 },
    ] },
    { circles: [{ x: 1510, y: 1080, r: 150 }, { x: 1660, y: 1170, r: 95 }] },
    { circles: [
      { x: 2070, y: 650, r: 140 }, { x: 2240, y: 510, r: 120 }, { x: 1910, y: 470, r: 100 },
    ] },
    { circles: [
      { x: 2260, y: 1710, r: 140 }, { x: 2500, y: 1770, r: 110 }, { x: 2070, y: 1770, r: 95 },
    ] },
    { circles: [
      { x: 2860, y: 1250, r: 135 }, { x: 3030, y: 1400, r: 120 }, { x: 2690, y: 1440, r: 95 },
    ] },
    { circles: [
      { x: 3470, y: 340, r: 165 }, { x: 3700, y: 300, r: 140 },
      { x: 3250, y: 270, r: 115 }, { x: 3930, y: 420, r: 105 },
    ] },
    { circles: [
      { x: 3470, y: 1390, r: 145 }, { x: 3660, y: 1510, r: 105 }, { x: 3220, y: 1480, r: 105 },
    ] },
    { circles: [{ x: 2590, y: 430, r: 120 }, { x: 2440, y: 300, r: 90 }] },
    { goal: true, circles: [
      { x: 4280, y: 900, r: 175 }, { x: 4320, y: 1110, r: 115 }, { x: 4210, y: 700, r: 110 },
    ] },
  ];

  const WHIRLPOOLS = [
    { x: 1260, y: 1010, r: 90 },
    { x: 2075, y: 1110, r: 118 },
    { x: 3020, y: 930, r: 120 },
    { x: 3690, y: 770, r: 106 },
  ];

  function buildSailMap() {
    const obstacles = [];
    const rocks = [];
    const coins = [];
    for (const q of HOME_CIRCLES) obstacles.push({ x: q.x, y: q.y, r: q.r, kind: 'island' });
    ISLAND_CLUSTERS.forEach((cl, ci) => {
      for (const q of cl.circles) obstacles.push({ x: q.x, y: q.y, r: q.r, kind: 'island', cluster: ci });
    });
    for (let i = 1; i < ROUTE.length - 2; i++) {
      const a = ROUTE[i], b = ROUTE[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const side = i % 2 ? 1 : -1;
      const off = 76;
      const x = a.x + dx * 0.6 + (-dy / len) * off * side;
      const y = a.y + dy * 0.6 + (dx / len) * off * side;
      const rock = { x, y, r: 25 + (i % 3) * 3, seed: i };
      rocks.push(rock);
      obstacles.push({ x, y, r: rock.r, kind: 'rock' });
    }
    for (let i = 0; i < ROUTE.length - 1; i++) {
      const a = ROUTE[i], b = ROUTE[i + 1];
      const t = i === 0 ? 0.42 : 0.33;
      coins.push({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), index: i, seed: i * 7 + 3 });
    }
    const buoys = ROUTE.slice(1, -1).map((p, i) => ({ x: p.x, y: p.y, index: i }));
    return { obstacles, rocks, coins, buoys };
  }

  const SAIL_MAP = buildSailMap();
  const ROUTE_SEGMENTS = [];
  let ROUTE_TOTAL = 0;
  for (let i = 0; i < ROUTE.length - 1; i++) {
    const a = ROUTE[i], b = ROUTE[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    ROUTE_SEGMENTS.push({ a, b, len, start: ROUTE_TOTAL });
    ROUTE_TOTAL += len;
  }

  function routeInfo(x, y) {
    let bestD2 = Infinity;
    let best = { along: 0, seg: 0, t: 0, next: ROUTE[1] };
    for (let i = 0; i < ROUTE_SEGMENTS.length; i++) {
      const sg = ROUTE_SEGMENTS[i];
      const dx = sg.b.x - sg.a.x, dy = sg.b.y - sg.a.y;
      const t = clamp(((x - sg.a.x) * dx + (y - sg.a.y) * dy) / (sg.len * sg.len), 0, 1);
      const px = sg.a.x + dx * t, py = sg.a.y + dy * t;
      const d2 = (x - px) * (x - px) + (y - py) * (y - py);
      if (d2 < bestD2) {
        bestD2 = d2;
        best = { along: sg.start + sg.len * t, seg: i, t, next: ROUTE[Math.min(i + 1, ROUTE.length - 1)] };
      }
    }
    return {
      fraction: clamp(best.along / ROUTE_TOTAL, 0, 1),
      seg: best.seg, t: best.t, next: best.next,
      remaining: Math.max(0, ROUTE_TOTAL - best.along),
    };
  }

  function zoneAt(x) {
    let z = ZONES[0];
    for (const item of ZONES) if (x >= item.x) z = item;
    return z;
  }

  function makeShowcaseGrid() {
    const g = makeEmptyGrid();
    const put = (r, c, t) => { if (!g[r][c] || g[r][c] !== 'core') g[r][c] = t; };
    put(1, 2, 'oak'); put(1, 3, 'sail'); put(1, 4, 'sail'); put(1, 5, 'oak');
    put(2, 1, 'oak'); put(2, 2, 'oak'); put(2, 5, 'oak'); put(2, 6, 'oak');
    put(3, 0, 'oak'); put(3, 1, 'armor'); put(3, 6, 'armor'); put(3, 7, 'oak');
    put(4, 1, 'oak'); put(4, 2, 'oak'); put(4, 3, 'oak'); put(4, 4, 'helm'); put(4, 5, 'oak'); put(4, 6, 'oak'); put(4, 7, 'oak');
    put(5, 2, 'oak'); put(5, 3, 'oak'); put(5, 4, 'oak'); put(5, 5, 'oak'); put(5, 6, 'oak');
    return g;
  }
  const SHOWCASE_GRID = makeShowcaseGrid();

  /* ─────────────────────────── 9. Объекты моря ───────────────────────────── */

  function drawBoundaryReef(c, camX, camY, w, h, time) {
    const W = WORLD.w, H = WORLD.h;
    c.save();
    if (camY < 130) {
      c.fillStyle = '#d7b272';
      c.fillRect(camX - 30, -50, w + 60, 124);
      c.fillStyle = 'rgba(70, 52, 31, 0.25)';
      c.fillRect(camX - 30, 68, w + 60, 6);
      const start = Math.floor((camX - 70) / 62) * 62;
      for (let x = start; x < camX + w + 70; x += 62) {
        const hsh = hash2(x * 0.013, 4.7);
        const r = 26 + hsh * 15;
        fillCircle(c, x + hsh * 22, 28 + hash2(x, 2) * 22, r + 4, 'rgba(20, 70, 55, 0.35)');
        fillCircle(c, x + hsh * 22, 25 + hash2(x, 2) * 22, r, hsh > 0.5 ? '#3f9362' : '#4fa970');
        if (hsh > 0.66) drawPalm(c, x + 8, 28, 22 + hsh * 10, hsh * 5, x, time);
      }
    }
    if (camY + h > H - 130) {
      c.fillStyle = '#d7b272';
      c.fillRect(camX - 30, H - 76, w + 60, 150);
      c.fillStyle = 'rgba(70, 52, 31, 0.25)';
      c.fillRect(camX - 30, H - 76, w + 60, 6);
      const start = Math.floor((camX - 70) / 62) * 62;
      for (let x = start; x < camX + w + 70; x += 62) {
        const hsh = hash2(x * 0.017, 9.1);
        const r = 26 + hsh * 15;
        fillCircle(c, x + hsh * 22, H - 29 - hash2(x, 7) * 22, r + 4, 'rgba(20, 70, 55, 0.35)');
        fillCircle(c, x + hsh * 22, H - 32 - hash2(x, 7) * 22, r, hsh > 0.5 ? '#3f9362' : '#4fa970');
        if (hsh > 0.66) drawPalm(c, x + 8, H - 28, 22 + hsh * 10, hsh * 5, x + 5, time);
      }
    }
    if (camX < 115) {
      c.fillStyle = '#d7b272';
      c.fillRect(-30, camY - 30, 112, h + 60);
      c.fillStyle = 'rgba(70, 52, 31, 0.25)';
      c.fillRect(72, camY - 30, 6, h + 60);
      const startY = Math.floor((camY - 70) / 62) * 62;
      for (let y = startY; y < camY + h + 70; y += 62) {
        const hsh = hash2(y * 0.011, 2.3);
        const r = 24 + hsh * 14;
        fillCircle(c, 27 + hash2(y, 5) * 20, y + hsh * 20, r + 4, 'rgba(20, 70, 55, 0.35)');
        fillCircle(c, 24 + hash2(y, 5) * 20, y + hsh * 20, r, hsh > 0.5 ? '#3f9362' : '#4fa970');
      }
    }
    if (camX + w > W - 115) {
      c.fillStyle = '#d7b272';
      c.fillRect(W - 76, camY - 30, 130, h + 60);
      c.fillStyle = 'rgba(70, 52, 31, 0.25)';
      c.fillRect(W - 76, camY - 30, 6, h + 60);
      const startY = Math.floor((camY - 70) / 62) * 62;
      for (let y = startY; y < camY + h + 70; y += 62) {
        const hsh = hash2(y * 0.014, 6.2);
        const r = 24 + hsh * 14;
        fillCircle(c, W - 29 - hash2(y, 8) * 20, y + hsh * 20, r + 4, 'rgba(20, 70, 55, 0.35)');
        fillCircle(c, W - 32 - hash2(y, 8) * 20, y + hsh * 20, r, hsh > 0.5 ? '#3f9362' : '#4fa970');
      }
    }
    c.restore();
  }

  function drawBuoy(c, b, time) {
    const bob = Math.sin(time * 2.1 + b.index * 1.7) * 2.2;
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.2 + b.index);
    c.save();
    c.translate(b.x, b.y + bob);
    const g = c.createRadialGradient(0, 0, 4, 0, 0, 48);
    g.addColorStop(0, 'rgba(255, 213, 113, 0.2)');
    g.addColorStop(1, 'rgba(255, 213, 113, 0)');
    fillCircle(c, 0, 0, 48, g);
    circle(c, 0, 0, 31 + pulse * 4);
    c.strokeStyle = `rgba(255, 215, 118, ${0.38 - pulse * 0.14})`;
    c.lineWidth = 2.4;
    c.setLineDash([4, 8]);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = 'rgba(2, 24, 37, 0.3)';
    c.beginPath();
    c.ellipse(3, 12, 19, 8, 0.2, 0, TAU);
    c.fill();
    c.beginPath();
    c.moveTo(0, -12);
    c.lineTo(15, -19);
    c.lineTo(0, -26);
    c.closePath();
    c.fillStyle = '#ff6b5d';
    c.fill();
    c.strokeStyle = 'rgba(70, 30, 25, 0.7)';
    c.lineWidth = 2;
    c.stroke();
    c.beginPath();
    c.moveTo(0, -2);
    c.lineTo(0, -26);
    c.strokeStyle = '#67422b';
    c.lineWidth = 3.5;
    c.lineCap = 'round';
    c.stroke();
    circle(c, 0, 2, 14);
    c.fillStyle = '#fff7e7';
    c.fill();
    c.save();
    circle(c, 0, 2, 14);
    c.clip();
    c.fillStyle = '#ef6658';
    c.fillRect(-16, -14, 32, 10);
    c.fillStyle = 'rgba(244, 190, 80, 0.9)';
    c.fillRect(-16, 5, 32, 3);
    c.restore();
    circle(c, 0, 2, 14);
    c.strokeStyle = '#744422';
    c.lineWidth = 2.6;
    c.stroke();
    c.restore();
  }

  function drawCoin(c, coin, time) {
    const bob = Math.sin(time * 2.5 + coin.index * 1.4) * 2.4;
    const spin = Math.abs(Math.cos(time * 2.1 + coin.index * 0.9));
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.6 + coin.index);
    c.save();
    c.translate(coin.x, coin.y + bob);
    const g = c.createRadialGradient(0, 0, 2, 0, 0, 30);
    g.addColorStop(0, `rgba(255, 219, 120, ${0.18 + pulse * 0.08})`);
    g.addColorStop(1, 'rgba(255, 219, 120, 0)');
    fillCircle(c, 0, 0, 30, g);
    c.save();
    c.scale(0.32 + spin * 0.68, 1);
    circle(c, 0, 0, 12);
    const cg = c.createLinearGradient(-10, -12, 10, 12);
    cg.addColorStop(0, '#fff1a7');
    cg.addColorStop(0.5, '#ffd15d');
    cg.addColorStop(1, '#ecaa36');
    c.fillStyle = cg;
    c.fill();
    c.strokeStyle = '#99611c';
    c.lineWidth = 2.2;
    c.stroke();
    circle(c, 0, 0, 7.8);
    c.strokeStyle = 'rgba(255, 248, 209, 0.72)';
    c.lineWidth = 1.5;
    c.stroke();
    c.fillStyle = 'rgba(150, 93, 24, 0.72)';
    c.beginPath();
    c.moveTo(0, -5.2); c.lineTo(1.9, -1.7); c.lineTo(5.2, 0); c.lineTo(1.9, 1.7);
    c.lineTo(0, 5.2); c.lineTo(-1.9, 1.7); c.lineTo(-5.2, 0); c.lineTo(-1.9, -1.7);
    c.closePath();
    c.fill();
    c.restore();
    c.strokeStyle = `rgba(255, 241, 188, ${0.35 + pulse * 0.4})`;
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    const sx = 15, sy = -15 - pulse * 2;
    c.beginPath();
    c.moveTo(sx - 4, sy); c.lineTo(sx + 4, sy);
    c.moveTo(sx, sy - 4); c.lineTo(sx, sy + 4);
    c.stroke();
    c.restore();
  }

  function drawTreasureChest(c, x, y, scale, open, time, openT = 1) {
    const t = clamp(openT, 0, 1);
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.fillStyle = 'rgba(2, 22, 33, 0.3)';
    c.beginPath();
    c.ellipse(4, 31, 51, 17, 0.05, 0, TAU);
    c.fill();

    if (open) {
      const pulse = 0.5 + 0.5 * Math.sin(time * 3.1);
      c.save();
      c.globalAlpha = 0.5 + 0.22 * pulse;
      const g = c.createRadialGradient(0, -10, 4, 0, -10, 125);
      g.addColorStop(0, 'rgba(255, 231, 146, 0.7)');
      g.addColorStop(0.4, 'rgba(255, 208, 96, 0.28)');
      g.addColorStop(1, 'rgba(255, 208, 96, 0)');
      fillCircle(c, 0, -10, 125, g);
      c.restore();
      c.save();
      c.globalAlpha = 0.26 * easeOut(t);
      c.translate(0, -14);
      c.rotate(time * 0.15);
      c.fillStyle = '#ffe293';
      for (let k = 0; k < 14; k++) {
        c.rotate(TAU / 14);
        c.beginPath();
        c.moveTo(0, -36);
        c.lineTo(7, -118 - 12 * pulse);
        c.lineTo(-7, -118 - 12 * pulse);
        c.closePath();
        c.fill();
      }
      c.restore();
    }

    if (open) {
      const lift = easeOut(t);
      c.save();
      c.translate(0, -26 - lift * 13);
      rr(c, -38, -31, 76, 30, 12);
      const lg = c.createLinearGradient(0, -32, 0, 0);
      lg.addColorStop(0, '#d48d50');
      lg.addColorStop(1, '#7e4a2c');
      c.fillStyle = lg;
      c.fill();
      c.strokeStyle = '#3c2417';
      c.lineWidth = 4;
      c.stroke();
      c.fillStyle = '#f0ba50';
      c.fillRect(-22, -30, 6, 29);
      c.fillRect(16, -30, 6, 29);
      c.strokeStyle = 'rgba(52, 30, 17, 0.7)';
      c.lineWidth = 1.6;
      for (let i = -2; i <= 2; i++) {
        c.beginPath();
        c.moveTo(-38, -16 + i * 5);
        c.lineTo(38, -16 + i * 5);
        c.stroke();
      }
      c.restore();
    }

    rr(c, -37, -10, 74, 39, 10);
    const bg = c.createLinearGradient(0, -10, 0, 30);
    bg.addColorStop(0, '#b8753f');
    bg.addColorStop(1, '#7a4729');
    c.fillStyle = bg;
    c.fill();
    c.strokeStyle = '#3d2418';
    c.lineWidth = 4;
    c.stroke();
    c.save();
    rr(c, -37, -10, 74, 39, 10);
    c.clip();
    c.strokeStyle = 'rgba(55, 30, 17, 0.5)';
    c.lineWidth = 1.7;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(-37, 1 + i * 8);
      c.lineTo(37, 1 + i * 8);
      c.stroke();
    }
    c.fillStyle = '#f3bd52';
    c.fillRect(-24, -12, 7, 45);
    c.fillRect(17, -12, 7, 45);
    c.fillStyle = 'rgba(255, 247, 210, 0.28)';
    c.fillRect(-24, -12, 2, 45);
    c.fillRect(17, -12, 2, 45);
    c.restore();

    if (open) {
      c.save();
      c.beginPath();
      c.ellipse(0, -11, 34, 15, 0, 0, TAU);
      c.fillStyle = '#3a2318';
      c.fill();
      c.strokeStyle = '#e7ae4d';
      c.lineWidth = 3.5;
      c.stroke();
      c.clip();
      const lift = easeOut(t);
      c.translate(0, (1 - lift) * 20);
      for (let i = 0; i < 15; i++) {
        const cx = -29 + (i * 4.7) % 61;
        const cy = -11 - Math.abs(Math.sin(i * 1.9)) * 17 * lift + (i % 3) * 4;
        circle(c, cx, cy, 5.6);
        c.fillStyle = i % 3 === 0 ? '#ffe99d' : '#f4be4f';
        c.fill();
        c.strokeStyle = '#99621d';
        c.lineWidth = 1.5;
        c.stroke();
      }
      c.restore();
      c.save();
      c.translate(8, -23 - Math.sin(time * 2.4) * 1.5);
      c.fillStyle = '#ff6e6b';
      c.beginPath();
      c.moveTo(0, -8); c.lineTo(7, 0); c.lineTo(0, 8); c.lineTo(-7, 0);
      c.closePath();
      c.fill();
      c.strokeStyle = '#7e2b35';
      c.lineWidth = 1.6;
      c.stroke();
      c.restore();
      rr(c, -38, -15, 76, 12, 5);
      c.fillStyle = 'rgba(255, 211, 108, 0.42)';
      c.fill();
      c.strokeStyle = '#eabc5e';
      c.lineWidth = 2.5;
      c.stroke();
    } else {
      rr(c, -40, -40, 80, 29, 12);
      const lg = c.createLinearGradient(0, -40, 0, -11);
      lg.addColorStop(0, '#cc874d');
      lg.addColorStop(1, '#8b532e');
      c.fillStyle = lg;
      c.fill();
      c.strokeStyle = '#3c2417';
      c.lineWidth = 4;
      c.stroke();
      c.fillStyle = '#f3bd52';
      c.fillRect(-24, -40, 7, 29);
      c.fillRect(17, -40, 7, 29);
      c.fillStyle = 'rgba(255, 250, 221, 0.45)';
      c.fillRect(-19, -36, 32, 3);
      rr(c, -9, -28, 18, 23, 5);
      c.fillStyle = '#ffd16a';
      c.fill();
      c.strokeStyle = '#5a3a18';
      c.lineWidth = 2.4;
      c.stroke();
      fillCircle(c, 0, -20, 2.6, '#5a3a18');
      c.fillRect(-1.2, -20, 2.4, 6);
    }
    c.restore();
  }

  function drawPier(c, x0, x1, y, width) {
    const left = Math.min(x0, x1), right = Math.max(x0, x1);
    c.save();
    c.fillStyle = 'rgba(1, 20, 32, 0.28)';
    rr(c, left + 4, y - width / 2 + 7, right - left, width, 4);
    c.fill();
    rr(c, left, y - width / 2, right - left, width, 4);
    const g = c.createLinearGradient(0, y - width / 2, 0, y + width / 2);
    g.addColorStop(0, '#d49a5d');
    g.addColorStop(1, '#9b643a');
    c.fillStyle = g;
    c.fill();
    c.strokeStyle = '#5c391f';
    c.lineWidth = 2.5;
    c.stroke();
    c.strokeStyle = 'rgba(77, 43, 22, 0.55)';
    c.lineWidth = 1.6;
    for (let x = left + 8; x < right; x += 12) {
      c.beginPath();
      c.moveTo(x, y - width / 2 + 1);
      c.lineTo(x, y + width / 2 - 1);
      c.stroke();
    }
    c.fillStyle = '#6d4328';
    const gap = Math.max(26, (right - left) / 4);
    for (let x = left; x <= right + 1; x += gap) {
      circle(c, clamp(x, left, right), y - width / 2 - 2, 5);
      c.fill();
      circle(c, clamp(x, left, right), y + width / 2 + 2, 5);
      c.fill();
    }
    c.restore();
  }

  function drawLabelPill(c, text, x, y, opts = {}) {
    c.save();
    c.font = opts.font || '700 14px "Trebuchet MS", "Segoe UI", sans-serif';
    const tw = c.measureText(text).width;
    const padX = opts.padX || 13;
    const h = opts.height || 30;
    rr(c, x - tw / 2 - padX, y - h / 2, tw + padX * 2, h, h / 2);
    c.fillStyle = opts.bg || 'rgba(7, 31, 45, 0.82)';
    c.fill();
    c.strokeStyle = opts.stroke || 'rgba(255, 255, 255, 0.16)';
    c.lineWidth = 1.3;
    c.stroke();
    c.fillStyle = opts.color || '#fff3dd';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, x, y + 1);
    c.restore();
  }

  function drawGoalWorld(c, time) {
    const finished = state.finished;
    const openT = finished ? clamp((state.time - state.finishTime) / 1.15, 0, 1) : 0;
    c.save();
    c.translate(GOAL.x, GOAL.y);
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.1);
    const g = c.createRadialGradient(0, 0, 8, 0, 0, 150);
    g.addColorStop(0, `rgba(255, 218, 116, ${finished ? 0.26 : 0.15})`);
    g.addColorStop(1, 'rgba(255, 218, 116, 0)');
    fillCircle(c, 0, 0, 150, g);
    c.save();
    c.rotate(time * 0.12);
    circle(c, 0, 0, GOAL.visual);
    c.strokeStyle = `rgba(255, 219, 131, ${0.58 + pulse * 0.22})`;
    c.lineWidth = 4.2;
    c.setLineDash([15, 11]);
    c.stroke();
    c.restore();
    circle(c, 0, 0, 75 + pulse * 5);
    c.fillStyle = `rgba(255, 211, 106, ${0.08 + pulse * 0.055})`;
    c.fill();
    c.strokeStyle = `rgba(255, 230, 162, ${0.76 - pulse * 0.2})`;
    c.lineWidth = 3.6;
    c.stroke();
    for (let k = 0; k < 4; k++) {
      c.save();
      c.rotate(k * TAU / 4 + PI / 4);
      c.translate(GOAL.visual + 2, 0);
      c.rotate(PI / 4);
      c.fillStyle = '#ffdc83';
      c.fillRect(-4, -4, 8, 8);
      c.restore();
    }
    c.restore();

    drawPier(c, 4112, 4012, 930, 28);
    for (const fx of [4094, 4044]) {
      c.save();
      c.translate(fx, 913);
      c.fillStyle = '#6d4328';
      c.fillRect(-2, -23, 4, 25);
      c.beginPath();
      c.moveTo(1, -23);
      c.quadraticCurveTo(12, -21 + Math.sin(time * 3 + fx) * 2, 16, -15);
      c.quadraticCurveTo(9, -14, 1, -13);
      c.closePath();
      c.fillStyle = '#ff6d60';
      c.fill();
      c.restore();
    }
    drawTreasureChest(c, 4158, 901, 1.03, finished, time, openT);
    if (!finished) {
      drawLabelPill(c, 'Бухта сокровищ', GOAL.x, GOAL.y - 134, {
        color: '#ffe5a9', stroke: 'rgba(255, 215, 130, 0.3)', height: 29,
      });
      const tw = 0.5 + 0.5 * Math.sin(time * 2.7);
      c.save();
      c.translate(4158, 862 - tw * 3);
      c.strokeStyle = `rgba(255, 239, 184, ${0.5 + tw * 0.4})`;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(0, -6); c.lineTo(0, 6);
      c.stroke();
      c.restore();
    }
  }

  function drawHomeHarbor(c) {
    c.save();
    c.translate(140, 1148);
    rr(c, -20, -17, 40, 34, 6);
    c.fillStyle = '#a6673c';
    c.fill();
    c.strokeStyle = '#5d381f';
    c.lineWidth = 3;
    c.stroke();
    rr(c, -25, -25, 50, 20, 5);
    c.fillStyle = '#ee7160';
    c.fill();
    c.stroke();
    c.fillStyle = '#5d381f';
    c.fillRect(-4, -2, 8, 18);
    c.restore();
    drawPier(c, 166, 286, 1128, 21);
    drawLabelPill(c, 'Дом', 148, 1090, { font: '700 12px "Trebuchet MS", sans-serif', height: 25, padX: 10 });
  }

  function drawShowcaseWake(c, bx, by, angle, cell, time) {
    c.save();
    c.translate(bx, by);
    c.rotate(angle);
    c.lineCap = 'round';
    for (let k = 0; k < 10; k++) {
      const life = (time * 0.36 + k / 10) % 1;
      const y = cell * (3.0 + life * 8.4);
      const spread = cell * (0.5 + life * 2.2);
      const alpha = (1 - life) * 0.24;
      c.strokeStyle = `rgba(211, 250, 244, ${alpha})`;
      c.lineWidth = 2.8 - life * 1.2;
      c.beginPath();
      c.moveTo(-spread, y);
      c.quadraticCurveTo(0, y + cell * 0.42, spread, y);
      c.stroke();
      if (k % 2 === 0) {
        c.fillStyle = `rgba(225, 252, 247, ${alpha * 0.7})`;
        circle(c, (hash2(k, 3) - 0.5) * spread * 1.15, y + cell * 0.2 + hash2(k, 4) * cell * 0.4, 2.2 + life * 2.8);
        c.fill();
      }
    }
    c.restore();
  }

  function drawSeaBirds(c, w, h, time) {
    for (let i = 0; i < 5; i++) {
      const bx = w * (0.56 + 0.07 * i) + Math.sin(time * 0.13 + i * 2) * 20 + (time * 6) % 60;
      const by = h * (0.13 + 0.045 * Math.sin(i * 2.4 + 0.5)) + Math.cos(time * 0.19 + i) * 8;
      const s = 7 + (i % 3) * 2;
      const flap = Math.sin(time * 2.2 + i * 1.1) * 0.28;
      c.save();
      c.translate(bx, by);
      c.rotate(-0.2 + i * 0.1);
      c.strokeStyle = 'rgba(255, 250, 235, 0.72)';
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-s, -s * (0.22 + flap));
      c.quadraticCurveTo(-s * 0.35, -s * 0.38, 0, 0);
      c.quadraticCurveTo(s * 0.35, -s * 0.38, s, -s * (0.22 + flap));
      c.stroke();
      c.restore();
    }
  }

  /* ─────────────────────────── 10. Интерфейс и экраны ─────────────────────── */

  function updateSoundUI() {
    el.soundIconUse.setAttribute('href', soundEnabled ? '#i-sound' : '#i-mute');
    el.soundBtn.setAttribute('aria-label', soundEnabled ? 'Выключить звук' : 'Включить звук');
    el.soundBtn.title = soundEnabled ? 'Звук включён' : 'Звук выключен';
    el.soundBtn.classList.toggle('is-muted', !soundEnabled);
  }

  function updateStartUI() {
    if (bestTime === null) {
      el.bestScoreChip.hidden = true;
    } else {
      el.bestScoreChip.hidden = false;
      el.bestScore.textContent = formatTime(bestTime);
    }
  }

  function updateTimerUI(force = false) {
    const txt = formatTime(state.elapsed);
    if (force || txt !== state.timerText) {
      state.timerText = txt;
      el.timer.textContent = txt;
    }
  }

  function updateSteps() {
    let done = 0;
    let active = -1;
    if (state.phase === 'build') {
      active = 0;
    } else if (state.phase === 'sail') {
      if (state.finished) { done = 2; active = 2; } else { done = 1; active = 1; }
    }
    el.steps.forEach((step, i) => {
      const isDone = i < done;
      step.classList.toggle('is-done', isDone);
      step.classList.toggle('is-active', i === active);
      if (i === active) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      const num = step.querySelector('.step-num');
      if (num) num.textContent = isDone || (state.finished && i <= 2) ? '✓' : String(i + 1);
    });
  }

  function updateChrome() {
    const gameActive = ['build', 'sail'].includes(state.phase) && !state.overlay && !state.transition && !state.finished;
    el.pauseBtn.hidden = !gameActive;
    updateSteps();
  }

  function showScreen(name) {
    state.overlay = name || null;
    el.overlay.hidden = !name;
    for (const s of el.screens) s.classList.toggle('is-active', s.dataset.screen === name);
    updateChrome();
  }

  function hideScreen() {
    showScreen(null);
  }

  function syncPhaseUI() {
    const inBuild = state.phase === 'build';
    const inSail = state.phase === 'sail';
    el.buildHint.hidden = !inBuild;
    el.buildPanel.hidden = !inBuild;
    el.sailHud.hidden = !inSail;
    if (inBuild) refreshBuilderUI();
    if (inSail && state.sail) syncSailHud();
    updateChrome();
  }

  function showToast(text, tone = '', duration = 2200) {
    el.toast.textContent = text;
    el.toast.className = 'toast is-on' + (tone ? ' is-' + tone : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-on');
    }, duration);
  }

  function startTransition(opts, cb) {
    if (state.transition) return;
    state.transition = { t: 0, switched: false, leaving: false, dur: 1.86, cb };
    el.fadeKicker.textContent = opts.kicker || '';
    el.fadeTitle.textContent = opts.title || '';
    el.fadeSub.textContent = opts.sub || '';
    el.fade.classList.add('is-on');
    updateChrome();
  }

  function advanceTransition(dt) {
    const tr = state.transition;
    if (!tr) return;
    tr.t += dt;
    if (!tr.switched && tr.t >= 0.55) {
      tr.switched = true;
      tr.cb();
    }
    if (!tr.leaving && tr.t >= 1.34) {
      tr.leaving = true;
      el.fade.classList.remove('is-on');
    }
    if (tr.t >= 1.86) {
      state.transition = null;
      updateChrome();
    }
  }

  /* ─────────────────────────── 11. Конструктор: логика ───────────────────── */

  function pushUndoSnapshot() {
    state.undoStack.push(cloneGrid(state.grid));
    if (state.undoStack.length > 80) state.undoStack.shift();
  }

  function refreshBuilderUI() {
    if (!state.stats) recomputeBuildStats();
    const s = state.stats;
    el.budgetLeft.textContent = String(s.budgetLeft);
    if (el.budgetLeft.parentElement) el.budgetLeft.parentElement.classList.toggle('is-low', s.budgetLeft <= 2);
    el.sailCount.textContent = String(s.sails);
    el.helmCount.textContent = String(s.helm);
    el.hpCount.textContent = String(s.hp);
    el.speedCount.textContent = String(s.speed);
    el.statSail.classList.toggle('is-ok', s.sails >= 1);
    el.statSail.classList.toggle('is-bad', s.sails < 1);
    el.statHelm.classList.toggle('is-ok', s.helm === 1);
    el.statHelm.classList.toggle('is-bad', s.helm !== 1);
    el.palette.querySelectorAll('.block-card').forEach((b) => {
      const active = state.tool === 'place' && state.selectedBlock === b.dataset.block;
      b.classList.toggle('is-selected', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const erasing = state.tool === 'erase';
    el.eraseTool.classList.toggle('is-active', erasing);
    el.eraseTool.setAttribute('aria-pressed', erasing ? 'true' : 'false');
    el.undoBtn.disabled = state.undoStack.length === 0;
    el.clearBtn.disabled = countExtras(state.grid) === 0;
    el.launchBtn.disabled = !s.ok;
    let note;
    if (s.sails < 1 && s.helm !== 1) note = 'Нужны минимум 1 парус и 1 штурвал';
    else if (s.sails < 1) note = 'Добавь хотя бы один парус';
    else if (s.helm !== 1) note = 'Поставь один штурвал';
    else note = 'Корабль готов! Можно спускать на воду.';
    el.launchNote.textContent = note;
    el.launchNote.classList.toggle('is-ready', s.ok);
  }

  function chooseBlock(type) {
    if (!BLOCKS[type] || state.phase !== 'build') return;
    state.selectedBlock = type;
    state.tool = 'place';
    refreshBuilderUI();
    AudioSys.play('select');
  }

  function toggleEraser() {
    if (state.phase !== 'build' || state.overlay || state.transition) return;
    state.tool = state.tool === 'erase' ? 'place' : 'erase';
    refreshBuilderUI();
    AudioSys.play('select');
  }

  function undoBuild() {
    if (state.phase !== 'build' || state.overlay || state.transition || state.drag) return;
    if (!state.undoStack.length) return;
    state.grid = state.undoStack.pop();
    recomputeBuildStats();
    refreshBuilderUI();
    AudioSys.play('erase');
    const L = getBuilderLayout();
    const p = { x: L.gridX + L.gw * 0.5, y: L.gridY + L.gh * 0.5 };
    burst(state.build.fx, p.x, p.y, { count: 5, colors: ['#fff0d3', '#c9e1df'], speed: 75, life: 0.35, size: 3, gravity: 0 });
  }

  function clearExtras() {
    if (state.phase !== 'build' || state.overlay || state.transition) return;
    if (countExtras(state.grid) === 0) return;
    pushUndoSnapshot();
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (state.grid[r][c] && state.grid[r][c] !== 'core') state.grid[r][c] = null;
      }
    }
    recomputeBuildStats();
    refreshBuilderUI();
    AudioSys.play('erase');
    const L = getBuilderLayout();
    burst(state.build.fx, L.gridX + L.gw * 0.5, L.gridY + L.gh * 0.5, {
      count: 12, colors: ['#f3d6a5', '#b8d6d6', '#ffe4a9'], speed: 150, life: 0.5, size: 3.2, gravity: 110,
    });
  }

  function checkPlaceCell(r, c, type) {
    if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return { ok: false, reason: null };
    const cur = state.grid[r][c];
    if (cur === 'core') return { ok: false, reason: 'Медаль в центре — основа корабля. Её нельзя менять.' };
    if (cur === type) return { ok: false, reason: null };
    if (!cur && !hasOccupiedNeighbor(state.grid, r, c)) {
      return { ok: false, reason: 'Блок должен примыкать к кораблю.' };
    }
    if (type === 'helm' && cur !== 'helm' && state.stats.helm >= 1) {
      return { ok: false, reason: 'На корабле уже есть штурвал — он может быть только один.' };
    }
    const newSpent = state.stats.spent - (cur ? BLOCKS[cur].cost : 0) + BLOCKS[type].cost;
    if (newSpent > BUDGET) {
      return { ok: false, reason: 'Монеты закончились! Убери лишний блок или выбери другой.' };
    }
    return { ok: true, reason: null };
  }

  function checkEraseCell(r, c) {
    if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return { ok: false, reason: null };
    const cur = state.grid[r][c];
    if (!cur) return { ok: false, reason: null };
    if (cur === 'core') return { ok: false, reason: 'Основа корабля остаётся на месте.' };
    const test = cloneGrid(state.grid);
    test[r][c] = null;
    if (!gridConnected(test)) {
      return { ok: false, reason: 'Без этого блока часть корабля отвалится.' };
    }
    return { ok: true, reason: null };
  }

  function builderError(reason, fromDrag) {
    if (!reason) return;
    if (fromDrag) {
      if (state.time - state.build.dragToastAt < 0.9) return;
      state.build.dragToastAt = state.time;
    }
    showToast(reason, 'error', 1800);
    AudioSys.play('error');
  }

  function applyBuilderCell(r, c, erase, fromDrag = false) {
    if (state.phase !== 'build' || state.overlay || state.transition) return false;
    if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return false;
    if (erase) {
      const chk = checkEraseCell(r, c);
      if (!chk.ok) { builderError(chk.reason, fromDrag); return false; }
      if (fromDrag && state.drag) {
        if (!state.drag.undoPushed) { pushUndoSnapshot(); state.drag.undoPushed = true; }
      } else pushUndoSnapshot();
      state.grid[r][c] = null;
    } else {
      const type = state.selectedBlock;
      const chk = checkPlaceCell(r, c, type);
      if (!chk.ok) { builderError(chk.reason, fromDrag); return false; }
      if (fromDrag && state.drag) {
        if (!state.drag.undoPushed) { pushUndoSnapshot(); state.drag.undoPushed = true; }
      } else pushUndoSnapshot();
      state.grid[r][c] = type;
    }
    recomputeBuildStats();
    refreshBuilderUI();
    const L = getBuilderLayout();
    const px = L.gridX + (c + 0.5) * L.cell;
    const py = L.gridY + (r + 0.5) * L.cell;
    state.build.cellFx.push({ r, c, t: 0, dur: 0.3, kind: erase ? 'remove' : 'place' });
    if (erase) {
      burst(state.build.fx, px, py, { count: 6, colors: ['#e8c696', '#bb8a60', '#fff0d5'], speed: 95, life: 0.42, size: 3.2, gravity: 185 });
      AudioSys.play('erase');
    } else {
      burst(state.build.fx, px, py, { count: 8, colors: ['#ffe194', '#fff5d9', '#f6bd56'], speed: 112, life: 0.46, size: 3.5, gravity: 130 });
      AudioSys.play('place');
    }
    return true;
  }

  /* ─────────────────────────── 12. Конструктор: отрисовка ────────────────── */

  function localRect(node) {
    const a = node.getBoundingClientRect();
    const b = el.stage.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
  }

  function getBuilderLayout() {
    const w = view.w, h = view.h;
    const p = localRect(el.buildPanel);
    const side = w > 780;
    const areaW = side ? Math.max(160, p.x) : w;
    const areaH = side ? h : Math.max(110, p.y - 4);
    const topPad = side ? (h < 561 ? 12 : 60) : (w < 520 ? 14 : 22);
    const bottomPad = side ? (h < 561 ? 10 : 18) : 8;
    const maxCell = side ? 62 : 54;
    const cell = Math.max(16, Math.min(
      (areaW - 16) / (GRID_COLS + 1.4),
      (areaH - topPad - bottomPad) / (GRID_ROWS + 1.1),
      maxCell,
    ));
    const gw = cell * GRID_COLS;
    const gh = cell * GRID_ROWS;
    const gridX = (areaW - gw) / 2;
    const gridY = topPad + Math.max(0, (areaH - topPad - bottomPad - gh) / 2);
    const board = {
      x: gridX - cell * 0.7, y: gridY - cell * 0.55,
      w: gw + cell * 1.4, h: gh + cell * 1.1,
    };
    const L = { side, areaW, areaH, cell, gw, gh, gridX, gridY, board, w, h, panelTop: p.y };
    state.build.layout = L;
    return L;
  }

  function cellFromPoint(x, y, L) {
    const c = Math.floor((x - L.gridX) / L.cell);
    const r = Math.floor((y - L.gridY) / L.cell);
    if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return null;
    return { r, c };
  }

  function drawDockDecor(c, L, time) {
    const { cell, areaH, board, h, w } = L;
    c.save();
    c.globalAlpha = 0.055;
    c.fillStyle = '#dcfbf4';
    c.beginPath();
    c.ellipse(((time * 9 + 90) % (w + 500)) - 260, h * 0.16, 180, 46, -0.15, 0, TAU);
    c.fill();
    c.restore();
    const sx = board.x - cell * 0.62;
    const sy = board.y + board.h * 0.62;
    if (sx > cell * 0.55) {
      const R = Math.min(cell * 0.56, 30);
      c.save();
      c.translate(sx, sy);
      c.rotate(Math.sin(time * 0.6) * 0.12);
      fillCircle(c, 2, 5, R + 4, 'rgba(0, 18, 29, 0.25)');
      circle(c, 0, 0, R);
      c.strokeStyle = '#f7ead1';
      c.lineWidth = R * 0.34;
      c.stroke();
      c.strokeStyle = '#e76659';
      c.lineWidth = R * 0.34;
      for (let k = 0; k < 4; k++) {
        c.beginPath();
        c.arc(0, 0, R, k * TAU / 4 + 0.18, k * TAU / 4 + 0.78);
        c.stroke();
      }
      circle(c, 0, 0, R * 1.25);
      c.strokeStyle = 'rgba(255, 239, 207, 0.24)';
      c.lineWidth = 1.5;
      c.stroke();
      c.restore();
    }
    const bx = board.x + cell * 0.45;
    const by = board.y + board.h + cell * 0.65;
    if (by < areaH - 6) {
      const R = cell * 0.35;
      c.save();
      c.translate(bx, by);
      fillCircle(c, 2, 4, R + 2, 'rgba(0, 18, 29, 0.24)');
      circle(c, 0, 0, R);
      c.fillStyle = '#ae7241';
      c.fill();
      c.strokeStyle = '#5e3920';
      c.lineWidth = Math.max(2, cell * 0.055);
      c.stroke();
      c.strokeStyle = 'rgba(62, 36, 19, 0.6)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-R * 0.55, -R * 0.82);
      c.lineTo(-R * 0.55, R * 0.82);
      c.moveTo(R * 0.55, -R * 0.82);
      c.lineTo(R * 0.55, R * 0.82);
      c.stroke();
      circle(c, 0, 0, R * 0.7);
      c.strokeStyle = 'rgba(240, 195, 130, 0.45)';
      c.lineWidth = 1.5;
      c.stroke();
      c.restore();
    }
  }

  function drawBuilderBoard(c, L, time) {
    const { cell, gridX, gridY, board } = L;
    const bx = board.x, by = board.y, bw = board.w, bh = board.h;

    c.save();
    c.shadowColor = 'rgba(0, 14, 24, 0.45)';
    c.shadowBlur = Math.min(36, cell * 0.75);
    c.shadowOffsetY = cell * 0.28;
    rr(c, bx, by, bw, bh, cell * 0.65);
    const g = c.createLinearGradient(bx, by, bx + bw, by + bh);
    g.addColorStop(0, '#aa7245');
    g.addColorStop(0.45, '#8e5c36');
    g.addColorStop(1, '#684124');
    c.fillStyle = g;
    c.fill();
    c.restore();

    rr(c, bx + 2, by + 2, bw - 4, bh - 4, cell * 0.63);
    c.strokeStyle = 'rgba(255, 224, 170, 0.35)';
    c.lineWidth = 2;
    c.stroke();

    c.save();
    rr(c, bx, by, bw, bh, cell * 0.65);
    c.clip();
    for (let y = by + cell * 0.38; y < by + bh; y += cell * 0.55) {
      c.strokeStyle = 'rgba(48, 27, 14, 0.3)';
      c.lineWidth = Math.max(1.2, cell * 0.035);
      c.beginPath();
      c.moveTo(bx, y);
      c.lineTo(bx + bw, y + cell * 0.035);
      c.stroke();
      for (let x = bx + cell * 0.6; x < bx + bw; x += cell * 2.1) {
        const hx = hash2(x * 0.031, y * 0.07);
        fillCircle(c, x + hx * cell, y + cell * 0.2 + hash2(x, y) * cell * 0.12, Math.max(1.3, cell * 0.028), 'rgba(55, 31, 16, 0.55)');
      }
    }
    rr(c, bx + cell * 0.22, by + cell * 0.22, bw - cell * 0.44, bh - cell * 0.44, cell * 0.48);
    c.strokeStyle = 'rgba(255, 229, 172, 0.3)';
    c.setLineDash([cell * 0.17, cell * 0.12]);
    c.lineWidth = Math.max(1.2, cell * 0.035);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    for (const [dx, dy] of [[0.28, 0.28], [1 - 0.28, 0.28], [0.28, 1 - 0.28], [1 - 0.28, 1 - 0.28]]) {
      const px = bx + bw * dx, py = by + bh * dy;
      fillCircle(c, px, py + 1.5, cell * 0.085, 'rgba(40, 24, 12, 0.45)');
      fillCircle(c, px, py, cell * 0.07, '#e6bb6d');
      fillCircle(c, px - cell * 0.02, py - cell * 0.02, cell * 0.027, '#fff0c7');
    }

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let cc = 0; cc < GRID_COLS; cc++) {
        if (state.grid[r][cc]) continue;
        const x = gridX + cc * cell + cell * 0.055;
        const y = gridY + r * cell + cell * 0.055;
        const s = cell * 0.89;
        rr(c, x, y, s, s, cell * 0.15);
        c.fillStyle = 'rgba(10, 42, 52, 0.35)';
        c.fill();
        c.strokeStyle = 'rgba(255, 241, 213, 0.13)';
        c.lineWidth = Math.max(1, cell * 0.025);
        c.setLineDash([cell * 0.08, cell * 0.09]);
        c.stroke();
        c.setLineDash([]);
        rr(c, x + 2, y + 2, s - 4, s - 4, cell * 0.12);
        c.strokeStyle = 'rgba(0, 0, 0, 0.13)';
        c.lineWidth = 1;
        c.stroke();
      }
    }

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let cc = 0; cc < GRID_COLS; cc++) {
        const t = state.grid[r][cc];
        if (!t) continue;
        const cx = gridX + (cc + 0.5) * cell;
        const cy = gridY + (r + 0.5) * cell;
        let pop = 1;
        for (const fx of state.build.cellFx) {
          if (fx.r === r && fx.c === cc && fx.kind === 'place' && fx.t < fx.dur) {
            pop = 1 + 0.12 * Math.sin(clamp(fx.t / 0.24, 0, 1) * PI);
          }
        }
        c.save();
        c.translate(cx, cy);
        c.scale(pop, pop);
        drawBlock(c, cell, t, { time, index: r * GRID_COLS + cc });
        c.restore();
      }
    }
    c.save();
    c.translate(gridX + PIVOT_COL * cell, gridY + PIVOT_ROW * cell);
    drawCoreMedallion(c, cell * 0.5, time);
    c.restore();

    for (const fx of state.build.cellFx) {
      const k = clamp(fx.t / fx.dur, 0, 1);
      const cx = gridX + (fx.c + 0.5) * cell;
      const cy = gridY + (fx.r + 0.5) * cell;
      const size = cell * (0.86 + 0.28 * easeOut(k));
      rr(c, cx - size / 2, cy - size / 2, size, size, cell * 0.18);
      c.strokeStyle = fx.kind === 'place'
        ? `rgba(255, 226, 142, ${0.78 * (1 - k)})`
        : `rgba(255, 245, 222, ${0.58 * (1 - k)})`;
      c.lineWidth = Math.max(1.5, cell * 0.06 * (1 - k * 0.5));
      c.stroke();
    }

    const hv = state.pointer.hover;
    if (hv && !state.drag) drawBuilderHover(c, L, hv, time);
  }

  function drawBuilderHover(c, L, hv, time) {
    const { cell, gridX, gridY } = L;
    const r = hv.r, cc = hv.c;
    const x = gridX + cc * cell;
    const y = gridY + r * cell;
    const cur = state.grid[r][cc];
    const cx = x + cell * 0.5, cy = y + cell * 0.5;
    const outline = (color, dash = null, inset = cell * 0.01) => {
      rr(c, x + inset, y + inset, cell - inset * 2, cell - inset * 2, cell * 0.17);
      c.strokeStyle = color;
      c.lineWidth = Math.max(2, cell * 0.055);
      if (dash) c.setLineDash(dash);
      c.stroke();
      c.setLineDash([]);
    };
    if (state.tool === 'erase') {
      if (!cur) return;
      if (cur === 'core') {
        outline('rgba(255, 255, 255, 0.35)', [cell * 0.1, cell * 0.08], 0);
        return;
      }
      const chk = checkEraseCell(r, cc);
      outline(chk.ok ? 'rgba(255, 137, 120, 0.95)' : 'rgba(255, 170, 150, 0.4)');
      c.save();
      c.globalAlpha = 0.75;
      c.strokeStyle = '#ffe1d8';
      c.lineWidth = Math.max(2, cell * 0.07);
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx - cell * 0.14, cy - cell * 0.14);
      c.lineTo(cx + cell * 0.14, cy + cell * 0.14);
      c.moveTo(cx + cell * 0.14, cy - cell * 0.14);
      c.lineTo(cx - cell * 0.14, cy + cell * 0.14);
      c.stroke();
      c.restore();
      return;
    }
    const type = state.selectedBlock;
    if (cur === type) {
      outline('rgba(255, 222, 137, 0.95)');
      return;
    }
    const chk = checkPlaceCell(r, cc, type);
    if (chk.ok) {
      c.save();
      c.translate(cx, cy);
      const pulse = 0.62 + Math.sin(time * 5) * 0.05;
      drawBlock(c, cell, type, { time, index: r * GRID_COLS + cc, ghost: true, ghostAlpha: pulse });
      c.restore();
      outline('rgba(255, 228, 152, 0.72)', [cell * 0.11, cell * 0.09]);
    } else {
      outline('rgba(255, 126, 110, 0.9)');
      c.save();
      c.translate(cx + cell * 0.33, cy - cell * 0.33);
      fillCircle(c, 0, 0, cell * 0.14, 'rgba(7, 31, 45, 0.9)');
      fillCircle(c, 0, 0, cell * 0.12, '#ff7e6e');
      c.strokeStyle = '#fff0e8';
      c.lineWidth = Math.max(1.7, cell * 0.045);
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-cell * 0.05, 0); c.lineTo(cell * 0.05, 0);
      c.stroke();
      c.restore();
    }
  }

  function drawBuilder(c, w, h, time) {
    const L = getBuilderLayout();
    drawOceanBackground(c, w, h, time, 92);
    const warm = c.createRadialGradient(L.areaW * 0.5, L.areaH * 0.5, 20, L.areaW * 0.5, L.areaH * 0.5, Math.max(L.areaW, L.areaH) * 0.72);
    warm.addColorStop(0, 'rgba(132, 232, 217, 0.1)');
    warm.addColorStop(1, 'rgba(132, 232, 217, 0)');
    c.fillStyle = warm;
    c.fillRect(0, 0, L.areaW, h);
    drawDockDecor(c, L, time);
    drawBuilderBoard(c, L, time);
    drawFxList(c, state.build.fx);
    drawVignette(c, w, h);
  }

  function drawMenuScene(c, w, h, time) {
    drawOceanBackground(c, w, h, time, 96);
    const warm = c.createRadialGradient(w * 0.76, h * 0.28, 10, w * 0.76, h * 0.28, Math.max(w, h) * 0.64);
    warm.addColorStop(0, 'rgba(255, 211, 118, 0.25)');
    warm.addColorStop(0.46, 'rgba(255, 211, 118, 0.075)');
    warm.addColorStop(1, 'rgba(255, 211, 118, 0)');
    c.fillStyle = warm;
    c.fillRect(0, 0, w, h);

    const K = Math.min(1.25, Math.max(0.55, Math.min(w, h) / 660));
    const cove = {
      circles: [
        { x: w * 0.935, y: h * 0.79, r: 158 * K },
        { x: w * 1.04, y: h * 0.96, r: 128 * K },
        { x: w * 0.82, y: h * 1.015, r: 110 * K },
      ],
    };
    drawIslandCluster(c, cove, 42, time);
    drawPier(c, w * 0.805, w * 0.872, h * 0.80, 22 * K);
    drawTreasureChest(c, w * 0.857, h * 0.772, 0.82 * K, false, time, 0);

    const cell = clamp(Math.min(w, h) * 0.061, 20, 50);
    const bx = w * (w >= 800 ? 0.695 : 0.585);
    const by = h * (w >= 800 ? 0.5 : 0.46);
    const angle = -0.3 + Math.sin(time * 0.42) * 0.018;
    drawShowcaseWake(c, bx, by, angle, cell, time);
    drawGridBoat(c, SHOWCASE_GRID, bx, by + Math.sin(time * 1.45) * 2.5, angle, cell, time, { alpha: 1 });

    for (let k = 0; k < 7; k++) {
      const a = k * 1.9 + time * 0.08;
      const rad = cell * (3.4 + (k % 3) * 0.7);
      const sx = bx + Math.cos(a) * rad + 30;
      const sy = by + Math.sin(a) * rad * 0.62 - 20;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.8 + k * 1.4));
      c.save();
      c.translate(sx, sy);
      c.rotate(time * 0.15 + k);
      c.fillStyle = `rgba(255, 235, 170, ${0.3 + tw * 0.45})`;
      const s = 3.5 + tw * 4;
      c.beginPath();
      for (let j = 0; j < 8; j++) {
        const rj = j % 2 === 0 ? s * 1.75 : s * 0.5;
        const aj = j * TAU / 8;
        if (j === 0) c.moveTo(Math.cos(aj) * rj, Math.sin(aj) * rj);
        else c.lineTo(Math.cos(aj) * rj, Math.sin(aj) * rj);
      }
      c.closePath();
      c.fill();
      c.restore();
    }
    drawSeaBirds(c, w, h, time);
    c.save();
    c.globalAlpha = 0.045;
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(((time * 9 + 100) % (w + 520)) - 260, h * 0.16, 190, 48, -0.12, 0, TAU);
    c.fill();
    c.beginPath();
    c.ellipse(((time * 5 + 420) % (w + 520)) - 260, h * 0.87, 240, 56, 0.1, 0, TAU);
    c.fill();
    c.restore();
    drawVignette(c, w, h);
  }

  /* ─────────────────────────── 13. Плавание: логика ───────────────────────── */

  function clampCamera(x, y) {
    return {
      x: clamp(x, 0, Math.max(0, WORLD.w - view.w)),
      y: clamp(y, 0, Math.max(0, WORLD.h - view.h)),
    };
  }

  function boatLocalToWorld(ship, lx, ly) {
    const co = Math.cos(ship.angle), si = Math.sin(ship.angle);
    return { x: ship.x - lx * si - ly * co, y: ship.y + lx * co - ly * si };
  }

  function createSailState(grid, stats) {
    const gridCopy = cloneGrid(grid);
    const local = computeBoatLocal(gridCopy, SHIP_CELL);
    local.maxExtent = 0;
    for (const b of local.blocks) {
      local.maxExtent = Math.max(local.maxExtent, Math.hypot(b.lx, b.ly) + b.radius);
    }
    const ship = {
      x: ROUTE[0].x, y: ROUTE[0].y, angle: 0, speed: 0,
      hp: stats.hp, maxHp: stats.hp, invuln: 0, hits: 0,
      steerVisual: 0, wakeTimer: 0,
    };
    const coins = SAIL_MAP.coins.map((co) => ({ ...co, got: false }));
    const z = zoneAt(ship.x);
    const s = {
      ship, grid: gridCopy, stats: { ...stats }, local,
      coins, coinsTotal: coins.length, coinsGot: 0,
      camera: { x: 0, y: 0 }, fx: [], wake: [], shake: 0,
      lastSafe: { x: ship.x, y: ship.y, angle: 0 }, safeTimer: 0,
      progress: 0, remaining: ROUTE_TOTAL, nextPoint: ROUTE[1],
      zone: z.name, zoneIndex: ZONES.indexOf(z), hudTimer: 0,
      whirlHintAt: -99, lastBumpToast: -99, blockedAt: -99,
    };
    const info = routeInfo(ship.x, ship.y);
    s.progress = info.fraction;
    s.remaining = info.remaining;
    s.nextPoint = info.next;
    const cam = clampCamera(ship.x - view.w * 0.5 + 60, ship.y - view.h * 0.5);
    s.camera.x = cam.x;
    s.camera.y = cam.y;
    return s;
  }

  function updateHullHud(s) {
    const ship = s.ship;
    el.hullText.textContent = `${Math.max(0, ship.hp)} / ${ship.maxHp}`;
    const pct = clamp(ship.hp / ship.maxHp, 0, 1) * 100;
    el.hullFill.style.width = pct.toFixed(1) + '%';
    el.hullFill.classList.toggle('is-low', pct <= 35);
    el.hullBar.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function updateSailLiveHud(s) {
    el.coursePercent.textContent = Math.round(s.progress * 100) + '%';
    el.zoneName.textContent = s.zone;
    el.sailDistance.textContent = Math.max(0, Math.round(s.remaining / 10)) + ' м';
    el.hudCoins.textContent = `${s.coinsGot} / ${s.coinsTotal}`;
  }

  function syncSailHud() {
    const s = state.sail;
    if (!s) return;
    el.hudSails.textContent = String(s.stats.sails);
    updateHullHud(s);
    updateSailLiveHud(s);
  }

  function showSink() {
    const s = state.sail;
    if (!s) return;
    state.sunk = true;
    s.ship.speed = 0;
    resetInputs();
    AudioSys.play('bump');
    showScreen('sink');
  }

  function retrySail() {
    if (state.phase !== 'sail' || state.overlay !== 'sink' || !state.sail) return;
    const s = state.sail;
    hideScreen();
    state.sunk = false;
    const sh = s.ship;
    sh.hp = sh.maxHp;
    sh.x = s.lastSafe.x;
    sh.y = s.lastSafe.y;
    sh.angle = s.lastSafe.angle;
    sh.speed = 0;
    sh.invuln = 2.7;
    sh.steerVisual = 0;
    s.safeTimer = 0;
    s.shake = 0;
    s.wake.length = 0;
    resetInputs();
    const cam = clampCamera(sh.x - view.w * 0.5, sh.y - view.h * 0.5);
    s.camera.x = cam.x;
    s.camera.y = cam.y;
    updateHullHud(s);
    showToast('Пробоина заделана — плывём дальше!', '', 1900);
    AudioSys.play('recover');
    updateChrome();
  }

  function rebuildFromSink() {
    if (state.phase !== 'sail' || state.overlay !== 'sink') return;
    hideScreen();
    state.sunk = false;
    state.finished = false;
    state.elapsed = 0;
    updateTimerUI(true);
    resetInputs();
    startTransition({
      kicker: 'Верфь «Попутный ветер»',
      title: 'Снова на стапеле',
      sub: 'Изменим конструкцию — и вперёд, к сокровищам!',
    }, () => {
      state.phase = 'build';
      state.sail = null;
      state.undoStack = [];
      state.tool = 'place';
      state.selectedBlock = 'oak';
      state.build.fx.length = 0;
      state.build.cellFx.length = 0;
      recomputeBuildStats();
      syncPhaseUI();
      AudioSys.play('ready');
    });
  }

  function beginFinish() {
    if (state.finished || !state.sail) return;
    const s = state.sail;
    state.finished = true;
    state.finishTime = state.time;
    s.ship.speed = 0;
    s.shake = 0;
    const cam = clampCamera(GOAL.x - view.w * 0.48, GOAL.y - view.h * 0.56);
    s.camera.x = cam.x;
    s.camera.y = cam.y;
    resetInputs();
    updateSteps();
    AudioSys.play('zone');
    startTransition({
      kicker: 'Бухта сокровищ',
      title: 'Сокровище найдено!',
      sub: 'Старый сундук уже ждёт на берегу.',
    }, () => completeWin());
  }

  function completeWin() {
    if (!state.sail) return;
    const s = state.sail;
    const finalTime = state.elapsed;
    const isRecord = bestTime === null || finalTime < bestTime - 0.005;
    if (isRecord) {
      bestTime = finalTime;
      try { localStorage.setItem(STORE_BEST, String(bestTime)); } catch (_) { /* noop */ }
    }
    state.finalStats = {
      time: finalTime, coins: s.coinsGot, totalCoins: s.coinsTotal,
      hits: s.ship.hits, record: isRecord,
    };
    el.winTime.textContent = formatTime(finalTime);
    el.winCoins.textContent = `${s.coinsGot} / ${s.coinsTotal}`;
    el.winHits.textContent = String(s.ship.hits);
    el.winBest.textContent = formatTime(bestTime);
    el.recordBadge.hidden = !isRecord;
    updateStartUI();
    showScreen('win');
    el.sailHud.hidden = true;
    updateSteps();
    AudioSys.play('win');
  }

  function damageSail(nx, ny) {
    const s = state.sail;
    if (!s) return;
    const ship = s.ship;
    ship.hp -= 1;
    ship.hits += 1;
    ship.invuln = 1.35;
    s.safeTimer = 0;
    s.shake = 12;
    updateHullHud(s);
    AudioSys.play('bump');
    burst(s.fx, ship.x - nx * 14, ship.y - ny * 14, {
      count: 16, colors: ['#ffe1a2', '#f0b66b', '#fff5df', '#9fc7ce'],
      speed: 190, life: 0.68, size: 4, gravity: 55,
    });
    if (ship.hp <= 0) {
      ship.hp = 0;
      updateHullHud(s);
      showSink();
      return;
    }
    if (state.time - s.lastBumpToast > 1.4) {
      s.lastBumpToast = state.time;
      showToast('Рифы задели корабль! −1 прочность', 'error', 1400);
    }
  }

  function resolveSailCollisions() {
    const s = state.sail;
    const ship = s.ship;
    const B = WORLD.bound;
    const br = 18;
    let nx = 0, ny = 0, hit = false;
    if (ship.x < B.x0 + br) { ship.x = B.x0 + br; nx = 1; hit = true; }
    else if (ship.x > B.x1 - br) { ship.x = B.x1 - br; nx = -1; hit = true; }
    if (ship.y < B.y0 + br) { ship.y = B.y0 + br; ny = 1; hit = true; }
    else if (ship.y > B.y1 - br) { ship.y = B.y1 - br; ny = -1; hit = true; }
    if (hit) {
      const len = Math.hypot(nx, ny) || 1;
      nx /= len; ny /= len;
      const dot = (Math.cos(ship.angle) * nx + Math.sin(ship.angle) * ny) * ship.speed;
      if (dot < 0) ship.speed = -Math.abs(ship.speed) * 0.2;
      if (ship.invuln <= 0) damageSail(nx, ny);
      return true;
    }
    const reach = s.local.maxExtent + 8;
    for (const o of SAIL_MAP.obstacles) {
      if (Math.abs(o.x - ship.x) > o.r + reach || Math.abs(o.y - ship.y) > o.r + reach) continue;
      for (const b of s.local.blocks) {
        const wpos = boatLocalToWorld(ship, b.lx, b.ly);
        const dx = wpos.x - o.x, dy = wpos.y - o.y;
        const minD = o.r + b.radius;
        if (dx * dx + dy * dy < minD * minD) {
          const d = Math.sqrt(dx * dx + dy * dy) || 0.001;
          nx = dx / d; ny = dy / d;
          const pen = minD - d;
          ship.x += nx * (pen + 0.8);
          ship.y += ny * (pen + 0.8);
          const forwardDot = Math.cos(ship.angle) * nx + Math.sin(ship.angle) * ny;
          if (forwardDot * ship.speed < 0) ship.speed = -ship.speed * 0.22;
          else ship.speed *= 0.45;
          if (ship.invuln <= 0) damageSail(nx, ny);
          return true;
        }
      }
    }
    return false;
  }

  function updateWakeAndFx(s, dt) {
    const ship = s.ship;
    const speedAbs = Math.abs(ship.speed);
    if (speedAbs > 32) {
      ship.wakeTimer -= dt;
      if (ship.wakeTimer <= 0) {
        ship.wakeTimer = speedAbs > 110 ? 0.048 : 0.07;
        const co = Math.cos(ship.angle), si = Math.sin(ship.angle);
        const back = (s.local.maxY || 0) + SHIP_CELL * 0.52;
        const pairs = speedAbs > 100 ? 2 : 1;
        for (let k = 0; k < pairs; k++) {
          const side = k === 0 ? 1 : -1;
          const perp = side * (SHIP_CELL * 0.42 + Math.random() * SHIP_CELL * 0.18);
          const bx = ship.x - co * back + (-si) * perp;
          const by = ship.y - si * back + co * perp;
          s.wake.push({
            x: bx + rand(5, -5), y: by + rand(5, -5),
            vx: -co * speedAbs * 0.08 + (-si) * side * 14 + rand(14, -14),
            vy: -si * speedAbs * 0.08 + co * side * 14 + rand(14, -14),
            life: 0.78 + Math.random() * 0.55, maxLife: 1.33,
            r: 3 + Math.random() * 3, grow: 11 + Math.random() * 10,
          });
        }
      }
    } else {
      ship.wakeTimer = 0;
    }
    for (let i = s.wake.length - 1; i >= 0; i--) {
      const p = s.wake[i];
      p.life -= dt;
      if (p.life <= 0) { s.wake.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.grow * dt;
    }
    updateFxList(s.fx, dt);
  }

  function updateSail(dt) {
    const s = state.sail;
    if (!s) return;
    const ship = s.ship;
    const st = s.stats;
    const k = state.keys;
    let turn = 0, throttle = 0;
    if (k.has('KeyA') || k.has('ArrowLeft')) turn -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) turn += 1;
    if (k.has('KeyW') || k.has('ArrowUp')) throttle += 1;
    if (k.has('KeyS') || k.has('ArrowDown')) throttle -= 1;

    if (state.pointer.down) {
      const sx = ship.x - s.camera.x;
      const sy = ship.y - s.camera.y;
      const dx = state.pointer.x - sx;
      const dy = state.pointer.y - sy;
      if (Math.hypot(dx, dy) > 22) {
        const desired = Math.atan2(dy, dx);
        const diff = angleDelta(ship.angle, desired);
        turn = clamp(diff * 2.7, -1, 1);
      }
      throttle = 1;
    }

    const max = st.speed;
    if (throttle > 0) ship.speed += max * 1.95 * dt;
    else if (throttle < 0) ship.speed -= 190 * dt;
    else ship.speed *= Math.exp(-1.05 * dt);
    if (ship.speed > max) {
      ship.speed = lerp(ship.speed, max, 1 - Math.exp(-2.3 * dt));
      ship.speed = Math.min(ship.speed, max * 1.12);
    }
    ship.speed = clamp(ship.speed, -max * 0.28, max * 1.12);

    const spFactor = clamp(Math.abs(ship.speed) / 80, 0, 1);
    const turnRate = 2.05 + 0.42 * Math.min(1, st.sails / 4) - Math.min(0.35, st.armor * 0.04);
    ship.angle += turn * turnRate * (0.3 + 0.7 * spFactor) * dt * (ship.speed < 0 ? -1 : 1);
    ship.steerVisual = lerp(ship.steerVisual, turn, 1 - Math.exp(-7 * dt));
    ship.x += Math.cos(ship.angle) * ship.speed * dt;
    ship.y += Math.sin(ship.angle) * ship.speed * dt;

    for (const wp of WHIRLPOOLS) {
      const dx = ship.x - wp.x, dy = ship.y - wp.y;
      const d = Math.hypot(dx, dy);
      if (d < wp.r && d > 1) {
        const f = 1 - d / wp.r;
        ship.x -= dx / d * f * 128 * dt;
        ship.y -= dy / d * f * 128 * dt;
        ship.angle += f * 1.05 * dt;
        ship.speed *= Math.exp(-0.22 * dt);
        if (state.time - s.whirlHintAt > 10) {
          s.whirlHintAt = state.time;
          showToast('Водоворот! Держись мористее — он затягивает.', '', 1900);
        }
      }
    }

    resolveSailCollisions();
    if (state.sunk) return;

    if (state.finished) return;

    const gdx = ship.x - GOAL.x, gdy = ship.y - GOAL.y;
    if (gdx * gdx + gdy * gdy < GOAL.trigger * GOAL.trigger) {
      beginFinish();
      return;
    }

    // монеты
    for (const coin of s.coins) {
      if (coin.got) continue;
      const dx = coin.x - ship.x, dy = coin.y - ship.y;
      if (dx * dx + dy * dy < 52 * 52) {
        coin.got = true;
        s.coinsGot += 1;
        burst(s.fx, coin.x, coin.y, {
          count: 11, colors: ['#ffe89c', '#ffc64b', '#fff6d1'], speed: 150,
          life: 0.6, size: 4.2, gravity: 160, kind: 'spark',
        });
        addFloatText(s.fx, coin.x, coin.y - 22, '+1', '#ffe291', 19);
        AudioSys.play('coin');
        el.hudCoins.textContent = `${s.coinsGot} / ${s.coinsTotal}`;
      }
    }

    // прогресс, зона, цель
    const info = routeInfo(ship.x, ship.y);
    s.progress = info.fraction;
    s.remaining = info.remaining;
    s.nextPoint = info.next;
    const z = zoneAt(ship.x);
    if (z.name !== s.zone) {
      s.zone = z.name;
      s.zoneIndex = ZONES.indexOf(z);
      if (s.zoneIndex > 0) {
        showToast('Новая зона — ' + z.name, 'gold', 1900);
        AudioSys.play('zone');
      }
    }

    if (ship.invuln > 0) ship.invuln -= dt;
    if (ship.invuln <= 0 && ship.speed > 30) {
      s.safeTimer += dt;
      if (s.safeTimer > 0.9) {
        s.safeTimer = 0;
        s.lastSafe.x = ship.x;
        s.lastSafe.y = ship.y;
        s.lastSafe.angle = ship.angle;
      }
    } else if (ship.speed <= 30) {
      s.safeTimer = 0;
    }

    updateWakeAndFx(s, dt);
    s.shake = Math.max(0, s.shake - dt * 26);

    const lead = Math.min(70, Math.max(0, ship.speed) * 0.22);
    const cam = clampCamera(
      ship.x + Math.cos(ship.angle) * lead - view.w * 0.5,
      ship.y + Math.sin(ship.angle) * lead - view.h * 0.5,
    );
    const kk = 1 - Math.exp(-4.2 * dt);
    s.camera.x = lerp(s.camera.x, cam.x, kk);
    s.camera.y = lerp(s.camera.y, cam.y, kk);

    s.hudTimer -= dt;
    if (s.hudTimer <= 0) {
      s.hudTimer = 0.1;
      updateSailLiveHud(s);
    }
  }

  /* ─────────────────────────── 14. Мини-карта ─────────────────────────────── */

  function drawMinimap(time) {
    if (!state.sail) return;
    const cv = el.minimap;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return;
    const w = Math.round(rect.width), h = Math.round(rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    mmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mmCtx.clearRect(0, 0, w, h);
    const c = mmCtx;
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#15556d');
    bg.addColorStop(1, '#0b3449');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const sc = Math.min((w - 12) / WORLD.w, (h - 12) / WORLD.h);
    const ox = (w - WORLD.w * sc) / 2;
    const oy = (h - WORLD.h * sc) / 2;
    const mx = (x) => ox + x * sc;
    const my = (y) => oy + y * sc;

    // лёгкая сетка
    c.strokeStyle = 'rgba(180, 231, 232, 0.06)';
    c.lineWidth = 1;
    for (let gx = 0; gx <= WORLD.w; gx += 760) {
      c.beginPath(); c.moveTo(mx(gx), oy); c.lineTo(mx(gx), oy + WORLD.h * sc); c.stroke();
    }
    for (let gy = 0; gy <= WORLD.h; gy += 475) {
      c.beginPath(); c.moveTo(ox, my(gy)); c.lineTo(ox + WORLD.w * sc, my(gy)); c.stroke();
    }

    // острова
    const drawMiniCluster = (circles, fill) => {
      for (const q of circles) {
        circle(c, mx(q.x), my(q.y), Math.max(1.8, q.r * sc * 0.86));
        c.fillStyle = fill;
        c.fill();
      }
    };
    drawMiniCluster(HOME_CIRCLES, 'rgba(112, 176, 144, 0.55)');
    ISLAND_CLUSTERS.forEach((cl) => drawMiniCluster(cl.circles, cl.goal ? 'rgba(255, 201, 107, 0.62)' : 'rgba(102, 172, 142, 0.52)'));

    // весь маршрут — пунктиром
    c.save();
    c.strokeStyle = 'rgba(255, 255, 255, 0.23)';
    c.lineWidth = 1.5;
    c.lineJoin = 'round';
    c.setLineDash([3, 3.5]);
    c.beginPath();
    ROUTE.forEach((p, i) => { if (i === 0) c.moveTo(mx(p.x), my(p.y)); else c.lineTo(mx(p.x), my(p.y)); });
    c.stroke();
    c.restore();

    // пройденный путь
    const s = state.sail;
    const info = routeInfo(s.ship.x, s.ship.y);
    c.save();
    c.strokeStyle = 'rgba(255, 213, 116, 0.9)';
    c.lineWidth = 2.3;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(mx(ROUTE[0].x), my(ROUTE[0].y));
    for (let i = 0; i <= info.seg; i++) {
      const sg = ROUTE_SEGMENTS[i];
      const part = i === info.seg ? info.t : 1;
      const px = sg.a.x + (sg.b.x - sg.a.x) * part;
      const py = sg.a.y + (sg.b.y - sg.a.y) * part;
      c.lineTo(mx(px), my(py));
    }
    c.stroke();
    c.restore();

    // цель
    const gx = mx(GOAL.x), gy = my(GOAL.y);
    const gp = 0.5 + 0.5 * Math.sin(time * 2.4);
    circle(c, gx, gy, 5 + gp * 2.2);
    c.strokeStyle = 'rgba(255, 122, 105, 0.55)';
    c.lineWidth = 1.6;
    c.stroke();
    fillCircle(c, gx, gy, 4.2, '#ff7b6c');
    c.strokeStyle = '#fff5e4';
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(gx - 2, gy - 2); c.lineTo(gx + 2, gy + 2);
    c.moveTo(gx + 2, gy - 2); c.lineTo(gx - 2, gy + 2);
    c.stroke();

    // кораблик
    const spx = mx(s.ship.x), spy = my(s.ship.y);
    circle(c, spx, spy, 8 + gp * 2.5);
    c.strokeStyle = `rgba(255, 215, 120, ${0.3 + gp * 0.26})`;
    c.lineWidth = 1.4;
    c.stroke();
    c.save();
    c.translate(spx, spy);
    c.rotate(s.ship.angle);
    c.beginPath();
    c.moveTo(6.6, 0);
    c.lineTo(-3.6, -4);
    c.lineTo(-1.5, 0);
    c.lineTo(-3.6, 4);
    c.closePath();
    c.fillStyle = '#ffe19a';
    c.fill();
    c.strokeStyle = '#5a3b18';
    c.lineWidth = 1.2;
    c.stroke();
    c.restore();
  }

  /* ─────────────────────────── 15. Плавание: отрисовка ────────────────────── */

  function inView(x, y, pad, cam, w, h) {
    return x + pad > cam.x - 50 && x - pad < cam.x + w + 50
      && y + pad > cam.y - 50 && y - pad < cam.y + h + 50;
  }

  function clusterInView(cl, cam, w, h) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const q of cl.circles) {
      minX = Math.min(minX, q.x - q.r);
      minY = Math.min(minY, q.y - q.r);
      maxX = Math.max(maxX, q.x + q.r);
      maxY = Math.max(maxY, q.y + q.r);
    }
    return maxX + 55 > cam.x && minX - 55 < cam.x + w && maxY + 55 > cam.y && minY - 55 < cam.y + h;
  }

  function drawSailShip(c, s, time) {
    const ship = s.ship;
    const speedFrac = clamp(Math.abs(ship.speed) / Math.max(1, s.stats.speed), 0, 1.15);
    if (speedFrac > 0.12) {
      const bow = boatLocalToWorld(ship, 0, (s.local.minY || 0) - SHIP_CELL * 0.54);
      c.save();
      c.translate(bow.x, bow.y);
      c.rotate(ship.angle);
      c.lineCap = 'round';
      c.strokeStyle = `rgba(222, 253, 248, ${0.16 + speedFrac * 0.27})`;
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-5, -17);
      c.quadraticCurveTo(18, -15, 22, 0);
      c.quadraticCurveTo(18, 15, -5, 17);
      c.stroke();
      c.strokeStyle = `rgba(222, 253, 248, ${0.07 + speedFrac * 0.14})`;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(4, -26);
      c.quadraticCurveTo(31, -20, 36, 0);
      c.quadraticCurveTo(31, 20, 4, 26);
      c.stroke();
      c.restore();
    }
    const blink = ship.invuln > 0 ? 0.6 + 0.3 * (0.5 + 0.5 * Math.sin(time * 34)) : 1;
    c.save();
    if (ship.invuln > 0) {
      c.save();
      c.globalAlpha = 0.18 + 0.1 * Math.sin(time * 20);
      circle(c, ship.x, ship.y, 58 + 6 * Math.sin(time * 8));
      c.strokeStyle = '#ffe6a5';
      c.lineWidth = 3;
      c.stroke();
      c.restore();
    }
    drawGridBoat(c, s.grid, ship.x, ship.y, ship.angle + ship.steerVisual * 0.038, SHIP_CELL, time, { alpha: blink });
    c.restore();
  }

  function drawSail(c, w, h, time) {
    const s = state.sail;
    if (!s) return;
    const cam = s.camera;
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#147e96');
    bg.addColorStop(0.52, '#0f647d');
    bg.addColorStop(1, '#0a4a63');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const shx = s.shake > 0 ? (Math.random() - 0.5) * s.shake : 0;
    const shy = s.shake > 0 ? (Math.random() - 0.5) * s.shake : 0;
    c.save();
    c.translate(-cam.x + shx, -cam.y + shy);
    drawWaterPattern(c, cam.x, cam.y, w, h, time, 92);
    drawBoundaryReef(c, cam.x, cam.y, w, h, time);

    for (const wp of WHIRLPOOLS) {
      if (inView(wp.x, wp.y, wp.r + 20, cam, w, h)) drawWhirlpool(c, wp, time);
    }
    const homeCluster = { name: 'Дом', circles: HOME_CIRCLES };
    if (clusterInView(homeCluster, cam, w, h)) {
      drawIslandCluster(c, homeCluster, 77, time);
      drawHomeHarbor(c);
    }
    ISLAND_CLUSTERS.forEach((cl, i) => {
      if (clusterInView(cl, cam, w, h)) drawIslandCluster(c, cl, i, time);
    });
    drawGoalWorld(c, time);

    for (const b of SAIL_MAP.buoys) {
      if (inView(b.x, b.y, 60, cam, w, h)) drawBuoy(c, b, time);
    }
    for (const coin of s.coins) {
      if (!coin.got && inView(coin.x, coin.y, 45, cam, w, h)) drawCoin(c, coin, time);
    }
    for (const rock of SAIL_MAP.rocks) {
      if (inView(rock.x, rock.y, rock.r + 40, cam, w, h)) drawRock(c, rock, time);
    }

    // пенный след
    for (const p of s.wake) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      circle(c, p.x, p.y, p.r);
      c.fillStyle = `rgba(213, 250, 245, ${a * 0.29})`;
      c.fill();
      if (p.r > 9) {
        circle(c, p.x, p.y, p.r * 0.62);
        c.fillStyle = `rgba(239, 255, 251, ${a * 0.14})`;
        c.fill();
      }
    }

    drawSailShip(c, s, time);
    drawFxList(c, s.fx);
    c.restore();

    drawVignette(c, w, h);

    // Подсказки поверх воды
    if (!state.finished) {
      const shipSX = s.ship.x - cam.x;
      const shipSY = s.ship.y - cam.y;
      const tx = s.nextPoint.x - cam.x, ty = s.nextPoint.y - cam.y;
      const dx = tx - shipSX, dy = ty - shipSY;
      const d = Math.hypot(dx, dy);
      if (d > 70) {
        const ux = dx / d, uy = dy / d;
        const bob = Math.sin(time * 3.2) * 4;
        const ax = shipSX + ux * (112 + bob);
        const ay = shipSY + uy * (112 + bob);
        c.save();
        c.translate(ax, ay);
        c.rotate(Math.atan2(uy, ux));
        c.lineJoin = 'round';
        c.lineCap = 'round';
        c.strokeStyle = 'rgba(255, 222, 136, 0.24)';
        c.lineWidth = 12;
        c.beginPath();
        c.moveTo(-9, -11); c.lineTo(4, 0); c.lineTo(-9, 11);
        c.stroke();
        c.strokeStyle = '#ffe39a';
        c.lineWidth = 4.6;
        c.beginPath();
        c.moveTo(-9, -11); c.lineTo(4, 0); c.lineTo(-9, 11);
        c.stroke();
        c.restore();
      }
    }

    if (state.pointer.down && !state.overlay && !state.finished) {
      const px = state.pointer.x, py = state.pointer.y;
      const shipSX = s.ship.x - cam.x, shipSY = s.ship.y - cam.y;
      c.save();
      c.setLineDash([3, 9]);
      c.strokeStyle = 'rgba(255, 238, 185, 0.45)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(shipSX, shipSY);
      c.lineTo(px, py);
      c.stroke();
      c.setLineDash([]);
      circle(c, px, py, 16 + Math.sin(time * 5) * 2);
      c.strokeStyle = 'rgba(255, 230, 160, 0.86)';
      c.lineWidth = 2.5;
      c.stroke();
      fillCircle(c, px, py, 4, '#ffe49a');
      c.restore();
    }
  }

  /* ─────────────────────────── 16. Сценарий игры ──────────────────────────── */

  function resetInputs() {
    state.keys.clear();
    state.pointer.down = false;
    state.pointer.id = null;
    state.pointer.hover = null;
    state.drag = null;
  }

  function updateBuild(dt) {
    for (const fx of state.build.cellFx) fx.t += dt;
    state.build.cellFx = state.build.cellFx.filter((fx) => fx.t < fx.dur);
    updateFxList(state.build.fx, dt);
  }

  function startNewRun() {
    if (state.transition) return;
    hideScreen();
    state.elapsed = 0;
    state.finished = false;
    state.finalStats = null;
    state.sunk = false;
    state.sail = null;
    state.undoStack = [];
    state.grid = makeEmptyGrid();
    state.selectedBlock = 'oak';
    state.tool = 'place';
    state.stats = null;
    state.build.fx.length = 0;
    state.build.cellFx.length = 0;
    state.build.dragToastAt = -9;
    state.build.layout = null;
    resetInputs();
    recomputeBuildStats();
    updateTimerUI(true);
    el.buildHint.hidden = true;
    el.buildPanel.hidden = true;
    el.sailHud.hidden = true;
    updateSteps();
    updateChrome();
    AudioSys.play('click');
    startTransition({
      kicker: 'Верфь «Попутный ветер»',
      title: 'Собираем корабль',
      sub: 'Выбери блоки, построй надёжное судно и спускай его на воду.',
    }, () => {
      state.phase = 'build';
      state.elapsed = 0;
      updateTimerUI(true);
      syncPhaseUI();
      AudioSys.play('ready');
    });
  }

  function beginSail() {
    if (state.phase !== 'build' || state.transition || state.overlay) return;
    if (!state.stats || !state.stats.ok) {
      AudioSys.play('error');
      return;
    }
    const grid = cloneGrid(state.grid);
    const stats = { ...state.stats };
    AudioSys.play('launch');
    startTransition({
      kicker: 'Верфь «Попутный ветер»',
      title: 'Поднять паруса!',
      sub: 'Впереди рифы, водовороты и старая бухта с сокровищами.',
    }, () => {
      state.phase = 'sail';
      state.finished = false;
      state.finalStats = null;
      state.sunk = false;
      state.sail = createSailState(grid, stats);
      resetInputs();
      syncPhaseUI();
    });
  }

  function goHome() {
    if (state.transition) return;
    hideScreen();
    state.phase = 'menu';
    state.finished = false;
    state.finalStats = null;
    state.sail = null;
    state.sunk = false;
    state.elapsed = 0;
    state.undoStack = [];
    state.grid = makeEmptyGrid();
    recomputeBuildStats();
    state.build.fx.length = 0;
    state.build.cellFx.length = 0;
    state.build.layout = null;
    resetInputs();
    updateTimerUI(true);
    updateStartUI();
    syncPhaseUI();
    AudioSys.play('click');
    showScreen('start');
  }

  function pauseGame() {
    if (state.transition || state.overlay || state.finished) return;
    if (state.phase !== 'build' && state.phase !== 'sail') return;
    resetInputs();
    AudioSys.play('click');
    showScreen('pause');
  }

  function resumeGame() {
    if (state.overlay !== 'pause') return;
    resetInputs();
    AudioSys.play('click');
    hideScreen();
  }

  function openHelp() {
    if (state.transition || state.overlay === 'help') return;
    resetInputs();
    state.helpBack = state.overlay;
    AudioSys.play('click');
    showScreen('help');
  }

  function closeHelp() {
    if (state.overlay !== 'help') return;
    const back = state.helpBack;
    state.helpBack = null;
    resetInputs();
    AudioSys.play('click');
    if (back) showScreen(back); else hideScreen();
  }

  function updateGame(dt) {
    if (state.transition) {
      advanceTransition(dt);
      return;
    }
    if (state.overlay || state.finished) return;
    if (state.phase === 'build') {
      state.elapsed += dt;
      updateTimerUI();
      updateBuild(dt);
    } else if (state.phase === 'sail') {
      state.elapsed += dt;
      updateTimerUI();
      updateSail(dt);
    }
  }

  /* ─────────────────────────── 17. Ввод ───────────────────────────────────── */

  function pointerPos(e) {
    const r = el.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function onPointerDown(e) {
    if (state.overlay || state.transition) return;
    const p = pointerPos(e);
    state.pointer.x = p.x;
    state.pointer.y = p.y;
    if (state.phase === 'build') {
      if (e.button !== 0 && e.button !== 2) return;
      const L = getBuilderLayout();
      const cell = cellFromPoint(p.x, p.y, L);
      state.pointer.hover = cell;
      if (!cell) return;
      e.preventDefault();
      if (e.button === 2) {
        applyBuilderCell(cell.r, cell.c, true, false);
        return;
      }
      const erase = state.tool === 'erase';
      state.drag = { id: e.pointerId, erase, undoPushed: false, lastKey: cell.r + ':' + cell.c };
      try { el.canvas.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
      applyBuilderCell(cell.r, cell.c, erase, true);
    } else if (state.phase === 'sail' && !state.finished) {
      if (e.button !== 0) return;
      if (state.pointer.id !== null) return;
      e.preventDefault();
      state.pointer.down = true;
      state.pointer.id = e.pointerId;
      try { el.canvas.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
    }
  }

  function onPointerMove(e) {
    const p = pointerPos(e);
    state.pointer.x = p.x;
    state.pointer.y = p.y;
    if (state.phase === 'build' && !state.overlay && !state.transition) {
      const L = getBuilderLayout();
      const cell = cellFromPoint(p.x, p.y, L);
      state.pointer.hover = cell;
      if (state.drag && state.drag.id === e.pointerId && cell) {
        const key = cell.r + ':' + cell.c;
        if (key !== state.drag.lastKey) {
          state.drag.lastKey = key;
          applyBuilderCell(cell.r, cell.c, state.drag.erase, true);
        }
      }
    }
  }

  function endPointer(e) {
    if (state.drag && state.drag.id === e.pointerId) {
      state.drag = null;
      try { el.canvas.releasePointerCapture(e.pointerId); } catch (_) { /* noop */ }
    }
    if (state.pointer.id === e.pointerId) {
      state.pointer.down = false;
      state.pointer.id = null;
    }
  }

  function onPointerLeave() {
    if (!state.drag && state.phase === 'build') state.pointer.hover = null;
  }

  function onKeyDown(e) {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const code = e.code;
    if (code === 'Escape' || code === 'KeyP') {
      if (e.repeat) return;
      if (state.overlay === 'help') { e.preventDefault(); closeHelp(); return; }
      if (state.overlay === 'pause') { e.preventDefault(); resumeGame(); return; }
      if (!state.overlay && !state.transition && !state.finished && (state.phase === 'build' || state.phase === 'sail')) {
        e.preventDefault();
        pauseGame();
      }
      return;
    }
    if (state.overlay || state.transition) return;
    if (state.phase === 'build') {
      if ((e.ctrlKey || e.metaKey) && code === 'KeyZ') {
        e.preventDefault();
        if (!e.repeat) undoBuild();
        return;
      }
      if (code === 'KeyE') {
        e.preventDefault();
        if (!e.repeat) toggleEraser();
        return;
      }
    } else if (state.phase === 'sail') {
      if (code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight') e.preventDefault();
      state.keys.add(code);
    }
  }

  function onKeyUp(e) {
    state.keys.delete(e.code);
  }

  function onBlur() {
    resetInputs();
  }

  function onVisibilityChange() {
    if (!document.hidden) return;
    resetInputs();
    if (!state.overlay && !state.transition && !state.finished && (state.phase === 'build' || state.phase === 'sail')) {
      pauseGame();
    }
  }

  /* ─────────────────────────── 18. Отрисовка кадра ────────────────────────── */

  function ensureMainCanvas() {
    const r = el.stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (view.w !== w || view.h !== h || view.dpr !== dpr
      || el.canvas.width !== Math.round(w * dpr) || el.canvas.height !== Math.round(h * dpr)) {
      view.w = w;
      view.h = h;
      view.dpr = dpr;
      el.canvas.width = Math.round(w * dpr);
      el.canvas.height = Math.round(h * dpr);
    }
  }

  function render() {
    ensureMainCanvas();
    const w = view.w, h = view.h;
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (state.phase === 'build') {
      drawBuilder(ctx, w, h, state.time);
    } else if (state.phase === 'sail' && state.sail) {
      drawSail(ctx, w, h, state.time);
      drawMinimap(state.time);
    } else {
      drawMenuScene(ctx, w, h, state.time);
    }
  }

  let lastFrame = 0;
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    state.time += dt;
    updateGame(dt);
    render();
    const musicOn = !state.overlay && !state.transition && !state.finished
      && (state.phase === 'build' || state.phase === 'sail');
    AudioSys.musicTick(musicOn);
    requestAnimationFrame(frame);
  }

  /* ─────────────────────────── 19. Инициализация ──────────────────────────── */

  function init() {
    state.grid = makeEmptyGrid();
    recomputeBuildStats();
    updateSoundUI();
    updateStartUI();
    updateTimerUI(true);
    syncPhaseUI();
    showScreen('start');

    // Звук разрешается после первого жеста пользователя
    window.addEventListener('pointerdown', () => AudioSys.unlock(), { capture: true, passive: true });
    window.addEventListener('keydown', () => AudioSys.unlock(), { capture: true, passive: true });

    el.canvas.addEventListener('pointerdown', onPointerDown);
    el.canvas.addEventListener('pointermove', onPointerMove);
    el.canvas.addEventListener('pointerup', endPointer);
    el.canvas.addEventListener('pointercancel', endPointer);
    el.canvas.addEventListener('lostpointercapture', endPointer);
    el.canvas.addEventListener('pointerleave', onPointerLeave);
    el.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVisibilityChange);

    el.palette.addEventListener('click', (e) => {
      const btn = e.target.closest('.block-card');
      if (btn && btn.dataset.block) chooseBlock(btn.dataset.block);
    });
    el.eraseTool.addEventListener('click', toggleEraser);
    el.undoBtn.addEventListener('click', undoBuild);
    el.clearBtn.addEventListener('click', clearExtras);
    el.launchBtn.addEventListener('click', beginSail);

    el.startBtn.addEventListener('click', () => {
      AudioSys.play('click');
      startNewRun();
    });
    el.playAgainBtn.addEventListener('click', () => {
      AudioSys.play('click');
      startNewRun();
    });
    el.winHomeBtn.addEventListener('click', goHome);

    el.pauseBtn.addEventListener('click', pauseGame);
    el.resumeBtn.addEventListener('click', resumeGame);
    el.restartBtn.addEventListener('click', () => {
      AudioSys.play('click');
      startNewRun();
    });
    el.pauseHomeBtn.addEventListener('click', goHome);
    el.retrySailBtn.addEventListener('click', retrySail);
    el.rebuildBtn.addEventListener('click', rebuildFromSink);

    el.helpBtn.addEventListener('click', openHelp);
    el.helpCloseBtn.addEventListener('click', closeHelp);
    el.helpCloseX.addEventListener('click', closeHelp);

    el.soundBtn.addEventListener('click', () => {
      AudioSys.unlock();
      if (soundEnabled) {
        AudioSys.setEnabled(false);
      } else {
        AudioSys.setEnabled(true);
        AudioSys.play('click');
      }
    });

    lastFrame = performance.now();
    requestAnimationFrame(frame);
  }

  // Небольшой публичный API — удобно для отладки из консоли браузера.
  window.BrizMaster = {
    state, ROUTE, GOAL, WORLD, SAIL_MAP, ROUTE_TOTAL, ZONES, WHIRLPOOLS,
    createSailState, routeInfo, updateSail, startNewRun, beginSail, goHome,
    pauseGame, resumeGame, openHelp, closeHelp, retrySail, rebuildFromSink,
    beginFinish, completeWin, applyBuilderCell, chooseBlock, toggleEraser, undoBuild, clearExtras,
    recomputeBuildStats, syncPhaseUI, showToast, getBuilderLayout,
  };

  init();
})();
