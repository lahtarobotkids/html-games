/* ==========================================================================
   PAC-MAN: Неоновый лабиринт
   Чистый JavaScript + Canvas 2D, без внешних библиотек и сборщиков.
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Карта и базовые константы
  // ------------------------------------------------------------------------

  const COLS = 28;
  const ROWS = 30;
  const TUNNEL_ROW = 13;
  const TILE = 28;
  const WORLD_W = 840;
  const WORLD_H = 896;
  const TAU = Math.PI * 2;
  const EPS = 1e-7;
  const START_PAC = { x: 14, y: 22 };
  const FRUIT_X = 13;
  const FRUIT_Y = 22;
  const DEATH_DURATION = 1.35;
  const LEVEL_CLEAR_TIME = 2.4;
  const MASTER_VOLUME = 0.18;

  const MAP_SOURCE = [
    '############################',
    '#............##............#',
    '#.####.#####.##.#####.####.#',
    '#o####.#####.##.#####.####o#',
    '#..........................#',
    '#.####.##.########.##.####.#',
    '#.####.##.########.##.####.#',
    '#......##....##....##......#',
    '######.#####.##.#####.######',
    '######.#####.##.#####.######',
    '######.##..........##.######',
    '######.##.###--###.##.######',
    '######.##.#      #.##.######',
    '          #      #          ',
    '######.##.#      #.##.######',
    '######.##.########.##.######',
    '######.##..........##.######',
    '######.##.########.##.######',
    '######.##.########.##.######',
    '#............##............#',
    '#.####.#####.##.#####.####.#',
    '#.####.#####.##.#####.####.#',
    '#o..##.......  .......##..o#',
    '###.##.##.########.##.##.###',
    '###.##.##.########.##.##.###',
    '#......##....##....##......#',
    '#.##########.##.##########.#',
    '#.##########.##.##########.#',
    '#..........................#',
    '############################',
  ];

  if (MAP_SOURCE.length !== ROWS || MAP_SOURCE.some((row) => row.length !== COLS)) {
    throw new Error('Некорректный лабиринт: проверьте ширину и высоту строк.');
  }

  const MAP = MAP_SOURCE.map((row) => Array.from(row));

  const DIRS = Object.freeze({
    up: Object.freeze({ x: 0, y: -1, angle: -Math.PI / 2 }),
    left: Object.freeze({ x: -1, y: 0, angle: Math.PI }),
    down: Object.freeze({ x: 0, y: 1, angle: Math.PI / 2 }),
    right: Object.freeze({ x: 1, y: 0, angle: 0 }),
  });
  const DIR_ORDER = ['up', 'left', 'down', 'right'];
  const OPPOSITE = Object.freeze({ up: 'down', down: 'up', left: 'right', right: 'left' });
  const KEY_TO_DIR = Object.freeze({
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
    KeyW: 'up',
    KeyS: 'down',
    KeyA: 'left',
    KeyD: 'right',
  });

  const MODE_SCHEDULE = [
    { mode: 'scatter', duration: 7 },
    { mode: 'chase', duration: 20 },
    { mode: 'scatter', duration: 7 },
    { mode: 'chase', duration: 20 },
    { mode: 'scatter', duration: 5 },
    { mode: 'chase', duration: 20 },
    { mode: 'scatter', duration: 5 },
    { mode: 'chase', duration: Infinity },
  ];

  const FRUIT_VALUES = [100, 300, 500, 700, 1000, 2000, 3000, 5000];

  const GHOST_DEFS = [
    {
      id: 'blinky',
      name: 'Блинки',
      hint: 'Идёт прямо по следу',
      color: '#ff526b',
      dark: '#d91d55',
      glow: 'rgba(255, 82, 107, 0.62)',
      scatter: { x: 25, y: 1 },
      phase: 0.2,
      spawn: { x: 13, y: 10, state: 'roam', dir: 'left', releaseAt: 0, dotRelease: Infinity },
    },
    {
      id: 'pinky',
      name: 'Пинки',
      hint: 'Режет путь впереди',
      color: '#ff8bc9',
      dark: '#df3b9f',
      glow: 'rgba(255, 139, 201, 0.58)',
      scatter: { x: 2, y: 1 },
      phase: 1.8,
      spawn: { x: 13, y: 13, state: 'house', dir: 'up', releaseAt: 1.8, dotRelease: 8 },
    },
    {
      id: 'inky',
      name: 'Инки',
      hint: 'Хитрый фланг',
      color: '#4edcff',
      dark: '#2676e8',
      glow: 'rgba(78, 220, 255, 0.6)',
      scatter: { x: 25, y: 28 },
      phase: 3.4,
      spawn: { x: 11, y: 13, state: 'house', dir: 'down', releaseAt: 5.5, dotRelease: 28 },
    },
    {
      id: 'clyde',
      name: 'Клайд',
      hint: 'Стесняется толпы',
      color: '#ffae45',
      dark: '#ed7425',
      glow: 'rgba(255, 174, 69, 0.58)',
      scatter: { x: 2, y: 28 },
      phase: 4.9,
      spawn: { x: 16, y: 13, state: 'house', dir: 'up', releaseAt: 9, dotRelease: 56 },
    },
  ];

  // ------------------------------------------------------------------------
  // 2. DOM, сохранения и состояние
  // ------------------------------------------------------------------------

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d', { alpha: false });
  const boardWrap = document.getElementById('boardWrap');
  const overlay = document.getElementById('overlay');
  const readyBanner = document.getElementById('readyBanner');
  const scoreEl = document.getElementById('score');
  const highscoreEl = document.getElementById('highscore');
  const levelEl = document.getElementById('level');
  const livesEl = document.getElementById('lives');
  const progressFill = document.getElementById('progressFill');
  const progressPct = document.getElementById('progressPct');
  const progressBar = document.getElementById('progressBar');
  const phaseBadge = document.getElementById('phaseBadge');
  const pauseBtn = document.getElementById('pauseBtn');
  const pauseLabel = document.getElementById('pauseLabel');
  const soundBtn = document.getElementById('soundBtn');
  const ghostList = document.getElementById('ghostList');

  if (!canvas || !ctx) {
    throw new Error('Canvas 2D недоступен в этом браузере.');
  }

  const HIGHSCORE_KEY = 'neon-pacman-best-v1';
  const SOUND_KEY = 'neon-pacman-sound-v1';
  let memoryBest = 0;

  function readStored(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStored(key, value) {
    try {
      window.localStorage.setItem(key, String(value));
    } catch {
      // Приватный режим или file:// с запретом хранилища — просто играем без сохранения.
    }
  }

  function readBest() {
    const raw = readStored(HIGHSCORE_KEY);
    const parsed = raw == null ? 0 : parseInt(raw, 10);
    if (Number.isFinite(parsed) && parsed > memoryBest) {
      memoryBest = parsed;
    }
    return memoryBest;
  }

  function saveBest() {
    memoryBest = Math.max(memoryBest, highscore);
    writeStored(HIGHSCORE_KEY, memoryBest);
  }

  function readSoundSetting() {
    return readStored(SOUND_KEY) !== '0';
  }

  const REDUCED_MOTION = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  let state = 'menu';
  let pausedFrom = 'ready';
  let score = 0;
  let highscore = readBest();
  let level = 1;
  let lives = 3;
  let nextExtraLife = 10000;
  let newRecord = false;

  let totalPellets = 0;
  let pellets = [];
  let pelletsRemaining = 0;
  let pelletsEaten = 0;
  let dotsThisRound = 0;
  let fruitThresholds = [75, 187];
  let fruitStage = 0;
  let fruit = null;

  const pac = { x: START_PAC.x, y: START_PAC.y, dir: null, nextDir: null, lastDir: 'left' };
  let ghosts = [];

  let gameTime = 0;
  let readyTimer = 0;
  let deathTimer = 0;
  let levelTimer = 0;
  let animTime = 0;
  let hitStop = 0;
  let frightenedTimer = 0;
  let mode = 'scatter';
  let modeIndex = 0;
  let modeTimer = 0;
  let combo = 0;
  let shakeTime = 0;
  let shakeTotal = 1;
  let shakePower = 0;
  let popups = [];
  let particles = [];
  let mazeLayer = null;
  let renderScaleX = 1;
  let renderScaleY = 1;
  let lastTs = 0;
  let swipeStart = null;
  let keyboardMode = false;
  let manualUpdate = false;

  const hudCache = {
    score: '',
    best: '',
    lives: -1,
    level: '',
    pct: -1,
    badge: '',
    tone: '',
  };

  function padScore(value) {
    return String(Math.max(0, Math.floor(value))).padStart(6, '0');
  }

  function padLevel(value) {
    return String(Math.max(1, Math.floor(value))).padStart(2, '0');
  }

  // ------------------------------------------------------------------------
  // 3. Звук: небольшой синтезатор на Web Audio API
  // ------------------------------------------------------------------------

  const Sound = {
    ctx: null,
    master: null,
    enabled: true,
    wakaAlt: false,

    init() {
      if (this.ctx) {
        return;
      }
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) {
        return;
      }
      try {
        this.ctx = new AudioCtor();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.enabled ? MASTER_VOLUME : 0;
        this.master.connect(this.ctx.destination);
      } catch {
        this.ctx = null;
        this.master = null;
      }
    },

    unlock() {
      if (!this.enabled) {
        return;
      }
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        const resumed = this.ctx.resume();
        if (resumed && typeof resumed.catch === 'function') {
          resumed.catch(() => {});
        }
      }
    },

    tone({ from, to = from, dur = 0.1, type = 'square', vol = 0.2, delay = 0 }) {
      if (!this.enabled) {
        return;
      }
      this.init();
      if (!this.ctx || !this.master) {
        return;
      }
      const audio = this.ctx;
      const start = audio.currentTime + Math.max(0, delay);
      const end = start + Math.max(0.03, dur);
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, from), start);
      if (to !== from) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), end);
      }
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), start + Math.min(0.014, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(start);
      osc.stop(end + 0.035);
    },

    waka() {
      this.wakaAlt = !this.wakaAlt;
      if (this.wakaAlt) {
        this.tone({ from: 205, to: 138, dur: 0.065, type: 'triangle', vol: 0.23 });
      } else {
        this.tone({ from: 148, to: 212, dur: 0.065, type: 'triangle', vol: 0.21 });
      }
    },

    power() {
      this.tone({ from: 180, to: 640, dur: 0.22, type: 'triangle', vol: 0.28 });
      this.tone({ from: 680, to: 990, dur: 0.16, type: 'triangle', vol: 0.2, delay: 0.13 });
    },

    eatGhost(chain = 1) {
      const base = 500 + chain * 65;
      [0, 1, 2, 3].forEach((step, index) => {
        this.tone({
          from: base * (1 + step * 0.24),
          to: base * (1.18 + step * 0.24),
          dur: 0.065,
          type: 'square',
          vol: 0.16,
          delay: index * 0.055,
        });
      });
    },

    fruit() {
      [784, 988, 1319].forEach((freq, index) => {
        this.tone({ from: freq, to: freq, dur: 0.09, type: 'triangle', vol: 0.23, delay: index * 0.06 });
      });
    },

    fruitAppear() {
      this.tone({ from: 520, to: 880, dur: 0.12, type: 'sine', vol: 0.18 });
    },

    death() {
      this.tone({ from: 640, to: 68, dur: 1.03, type: 'sawtooth', vol: 0.24 });
      this.tone({ from: 320, to: 46, dur: 1.16, type: 'triangle', vol: 0.18, delay: 0.08 });
    },

    extraLife() {
      [659, 880, 1175, 1568].forEach((freq, index) => {
        this.tone({ from: freq, to: freq, dur: 0.13, type: 'triangle', vol: 0.22, delay: index * 0.1 });
      });
    },

    levelUp() {
      [523, 659, 784, 1047, 1319, 1568].forEach((freq, index) => {
        this.tone({ from: freq, to: freq, dur: 0.11, type: 'square', vol: 0.15, delay: index * 0.1 });
      });
    },

    start() {
      [392, 523, 659, 784].forEach((freq, index) => {
        this.tone({ from: freq, to: freq * 0.985, dur: 0.11, type: 'triangle', vol: 0.2, delay: index * 0.085 });
      });
    },

    go() {
      if (!this.ctx) {
        return;
      }
      this.tone({ from: 520, to: 880, dur: 0.13, type: 'triangle', vol: 0.18 });
    },
  };

  // ------------------------------------------------------------------------
  // 4. Вспомогательные функции и доступ к клеткам
  // ------------------------------------------------------------------------

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function smoothstep(value) {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function tileAt(c, r) {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) {
      return '#';
    }
    return MAP[r][c];
  }

  function neighborTile(c, r, dirName) {
    const d = DIRS[dirName];
    let nc = c + d.x;
    const nr = r + d.y;
    if (nr === TUNNEL_ROW && (nc < 0 || nc >= COLS)) {
      nc = (nc + COLS) % COLS;
    }
    return { c: nc, r: nr };
  }

  function isPen(c, r) {
    return c >= 10 && c <= 17 && r >= 11 && r <= 15;
  }

  function isPacPassable(c, r) {
    const ch = tileAt(c, r);
    return ch !== '#' && ch !== '-' && !isPen(c, r);
  }

  function isGhostRoamPassable(c, r) {
    const ch = tileAt(c, r);
    return ch !== '#' && ch !== '-' && !isPen(c, r);
  }

  function isGhostEyePassable(c, r) {
    return tileAt(c, r) !== '#';
  }

  function wrappedDx(a, b) {
    const dx = Math.abs(a - b);
    return Math.min(dx, COLS - dx);
  }

  function tileToWorldX(tx) {
    return (tx + 1.5) * TILE;
  }

  function tileToWorldY(ty) {
    return (ty + 1.5) * TILE;
  }

  function getPacSpeed() {
    return Math.min(7.7, 6.55 + (level - 1) * 0.09);
  }

  function getGhostSpeed() {
    return Math.min(7.25, 5.75 + (level - 1) * 0.22);
  }

  function getFrightenedGhostSpeed() {
    return Math.min(4.15, 3.45 + (level - 1) * 0.06);
  }

  function getEyeSpeed() {
    return Math.min(13.2, 11.2 + (level - 1) * 0.15);
  }

  function getFrightDuration() {
    return Math.max(2.6, 8 - (level - 1) * 0.55);
  }

  function getModeDuration(index) {
    const entry = MODE_SCHEDULE[index];
    if (!entry) {
      return Infinity;
    }
    if (!Number.isFinite(entry.duration)) {
      return Infinity;
    }
    if (entry.mode === 'scatter') {
      return Math.max(3.2, entry.duration - (level - 1) * 0.35);
    }
    return entry.duration;
  }

  function getFruitValue() {
    return FRUIT_VALUES[Math.min(level - 1, FRUIT_VALUES.length - 1)];
  }

  // ------------------------------------------------------------------------
  // 5. Волновое поле для возвращения глаз призраков домой
  // ------------------------------------------------------------------------

  const eyeDistance = Array.from({ length: ROWS }, () => Array(COLS).fill(Infinity));

  function computeEyeDistances() {
    const queue = [[13, 13]];
    eyeDistance[13][13] = 0;
    for (let head = 0; head < queue.length; head += 1) {
      const [c, r] = queue[head];
      for (const dirName of DIR_ORDER) {
        const next = neighborTile(c, r, dirName);
        if (next.r < 0 || next.r >= ROWS || next.c < 0 || next.c >= COLS) {
          continue;
        }
        if (tileAt(next.c, next.r) === '#') {
          continue;
        }
        if (eyeDistance[next.r][next.c] > eyeDistance[r][c] + 1) {
          eyeDistance[next.r][next.c] = eyeDistance[r][c] + 1;
          queue.push([next.c, next.r]);
        }
      }
    }
  }

  // ------------------------------------------------------------------------
  // 6. Уровень, раунд и стартовые позиции
  // ------------------------------------------------------------------------

  function resetPellets() {
    pellets = Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => {
      const ch = MAP_SOURCE[r][c];
      if (ch === '.') return 1;
      if (ch === 'o') return 2;
      return 0;
    }));
    totalPellets = 0;
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (pellets[r][c] > 0) {
          totalPellets += 1;
        }
      }
    }
    pelletsRemaining = totalPellets;
    pelletsEaten = 0;
    dotsThisRound = 0;
    fruitThresholds = [
      Math.max(20, Math.floor(totalPellets * 0.28)),
      Math.max(40, Math.floor(totalPellets * 0.7)),
    ];
    fruitStage = 0;
    fruit = null;
  }

  function resetGhosts() {
    ghosts = GHOST_DEFS.map((def) => {
      const spawn = def.spawn;
      const scaledRelease = spawn.releaseAt
        ? Math.max(1.15, spawn.releaseAt * Math.max(0.62, 1 - (level - 1) * 0.05))
        : 0;
      return {
        id: def.id,
        name: def.name,
        color: def.color,
        dark: def.dark,
        glow: def.glow,
        scatter: { x: def.scatter.x, y: def.scatter.y },
        phase: def.phase,
        x: spawn.x,
        y: spawn.y,
        home: { x: spawn.x, y: spawn.y },
        dir: spawn.dir,
        state: spawn.state,
        releaseAt: scaledRelease,
        dotRelease: spawn.dotRelease,
        reversePending: false,
      };
    });
  }

  function resetRound() {
    pac.x = START_PAC.x;
    pac.y = START_PAC.y;
    pac.dir = null;
    pac.nextDir = null;
    pac.lastDir = 'left';
    resetGhosts();
    gameTime = 0;
    modeIndex = 0;
    mode = MODE_SCHEDULE[0].mode;
    modeTimer = getModeDuration(0);
    frightenedTimer = 0;
    combo = 0;
    hitStop = 0;
    dotsThisRound = 0;
    fruit = null;
    popups = [];
    particles = [];
    shakeTime = 0;
    shakePower = 0;
    shakeTotal = 1;
    swipeStart = null;
  }

  // ------------------------------------------------------------------------
  // 7. Движение по клеткам
  // ------------------------------------------------------------------------

  function moveEntity(entity, distance, onCenter, canMove) {
    let remaining = distance;
    let guard = 0;
    while (remaining > EPS && guard < 24) {
      guard += 1;
      const cx = Math.round(entity.x);
      const cy = Math.round(entity.y);
      const atCenter = Math.abs(entity.x - cx) < 1e-6 && Math.abs(entity.y - cy) < 1e-6;

      if (atCenter) {
        entity.x = cx;
        entity.y = cy;
        onCenter(entity, cx, cy);
        if (!entity.dir) {
          break;
        }
        const next = neighborTile(cx, cy, entity.dir);
        if (!canMove(next.c, next.r)) {
          entity.dir = null;
          break;
        }
      }
      if (!entity.dir) {
        break;
      }

      const d = DIRS[entity.dir];
      let toCenter;
      if (d.x > 0) {
        toCenter = Math.floor(entity.x + EPS) + 1 - entity.x;
      } else if (d.x < 0) {
        toCenter = entity.x - (Math.ceil(entity.x - EPS) - 1);
      } else if (d.y > 0) {
        toCenter = Math.floor(entity.y + EPS) + 1 - entity.y;
      } else {
        toCenter = entity.y - (Math.ceil(entity.y - EPS) - 1);
      }
      if (!(toCenter > EPS)) {
        toCenter = 1;
      }

      const step = Math.min(remaining, toCenter);
      entity.x += d.x * step;
      entity.y += d.y * step;
      remaining -= step;

      // В туннеле (13-я строка) координата заворачивается у границы клетки.
      if (Math.abs(entity.y - TUNNEL_ROW) < 1e-6) {
        if (entity.x < -0.5) {
          entity.x += COLS;
        } else if (entity.x > COLS - 0.5) {
          entity.x -= COLS;
        }
      }

      if (step + EPS >= toCenter) {
        if (Math.abs(entity.x - Math.round(entity.x)) < 1e-5) {
          entity.x = Math.round(entity.x);
        }
        if (Math.abs(entity.y - Math.round(entity.y)) < 1e-5) {
          entity.y = Math.round(entity.y);
        }
        continue;
      }
      break;
    }
  }

  function inputDirection(dir) {
    if (state !== 'playing' && state !== 'ready') {
      return;
    }
    if (!DIRS[dir]) {
      return;
    }
    if (state === 'playing' && pac.dir && OPPOSITE[pac.dir] === dir) {
      pac.dir = dir;
      pac.lastDir = dir;
    } else if (state === 'playing' && !pac.dir) {
      pac.dir = dir;
    }
    pac.nextDir = dir;
  }

  function onPacCenter(p, cx, cy) {
    if (p.nextDir) {
      const next = neighborTile(cx, cy, p.nextDir);
      if (isPacPassable(next.c, next.r)) {
        p.dir = p.nextDir;
        p.lastDir = p.nextDir;
      }
    }
    eatPelletAt(cx, cy);
    if (state !== 'playing') {
      p.dir = null;
    }
  }

  function updatePacman(dt) {
    let speed = getPacSpeed();
    if (Math.abs(pac.y - TUNNEL_ROW) < 0.01 && (pac.x < 5.5 || pac.x > 21.5)) {
      speed *= 0.94;
    }
    moveEntity(pac, speed * dt, onPacCenter, isPacPassable);
  }

  // ------------------------------------------------------------------------
  // 8. Призраки: цели, характеры, испуг и возвращение домой
  // ------------------------------------------------------------------------

  function ghostTarget(ghost, cx, cy) {
    if (mode === 'scatter') {
      return ghost.scatter;
    }
    const pc = Math.round(pac.x);
    const pr = Math.round(pac.y);
    const facing = pac.dir || pac.lastDir || 'right';
    const fd = DIRS[facing];

    if (ghost.id === 'blinky') {
      return { x: pc, y: pr };
    }

    if (ghost.id === 'pinky') {
      let tx = pc + fd.x * 4;
      let ty = pr + fd.y * 4;
      if (facing === 'up') {
        tx -= 4;
      }
      return { x: tx, y: ty };
    }

    if (ghost.id === 'inky') {
      let tx = pc + fd.x * 2;
      let ty = pr + fd.y * 2;
      if (facing === 'up') {
        tx -= 2;
      }
      const blinky = ghosts.find((g) => g.id === 'blinky');
      return {
        x: tx * 2 - (blinky ? blinky.x : pc),
        y: ty * 2 - (blinky ? blinky.y : pr),
      };
    }

    // Клайд гонится, пока Пак-Мэн далеко, и убегает в угол, когда тот близко.
    const dx = pc - ghost.x;
    const dy = pr - ghost.y;
    if (dx * dx + dy * dy > 64) {
      return { x: pc, y: pr };
    }
    return ghost.scatter;
  }

  function chooseEyeDirection(cx, cy, currentDir) {
    const reverse = currentDir ? OPPOSITE[currentDir] : null;
    let options = [];
    for (const dirName of DIR_ORDER) {
      if (dirName === reverse) {
        continue;
      }
      const next = neighborTile(cx, cy, dirName);
      if (
        isGhostEyePassable(next.c, next.r)
        && next.r >= 0 && next.r < ROWS
        && next.c >= 0 && next.c < COLS
        && Number.isFinite(eyeDistance[next.r][next.c])
      ) {
        options.push({ dirName, c: next.c, r: next.r });
      }
    }
    if (!options.length) {
      options = [];
      for (const dirName of DIR_ORDER) {
        const next = neighborTile(cx, cy, dirName);
        if (
          isGhostEyePassable(next.c, next.r)
          && next.r >= 0 && next.r < ROWS
          && next.c >= 0 && next.c < COLS
          && Number.isFinite(eyeDistance[next.r][next.c])
        ) {
          options.push({ dirName, c: next.c, r: next.r });
        }
      }
    }
    let best = null;
    let bestDistance = Infinity;
    for (const option of options) {
      const dist = eyeDistance[option.r][option.c];
      if (dist < bestDistance) {
        bestDistance = dist;
        best = option;
      }
    }
    return best ? best.dirName : null;
  }

  function enterGhostHouse(ghost) {
    ghost.state = 'house';
    ghost.home = { x: 13, y: 13 };
    ghost.x = 13;
    ghost.y = 13;
    ghost.dir = null;
    ghost.releaseAt = gameTime + 1.15;
    ghost.dotRelease = Infinity;
    ghost.reversePending = false;
  }

  function onGhostCenter(ghost, cx, cy) {
    if (ghost.state === 'eyes') {
      if (cx === 13 && cy === 13) {
        enterGhostHouse(ghost);
        return;
      }
      const selected = chooseEyeDirection(cx, cy, ghost.dir);
      if (selected) {
        ghost.dir = selected;
      }
      return;
    }

    if (ghost.state !== 'roam') {
      return;
    }

    const reverse = ghost.dir ? OPPOSITE[ghost.dir] : null;
    if (ghost.reversePending) {
      ghost.reversePending = false;
      if (reverse) {
        const back = neighborTile(cx, cy, reverse);
        if (isGhostRoamPassable(back.c, back.r)) {
          ghost.dir = reverse;
          return;
        }
      }
    }

    const options = [];
    for (const dirName of DIR_ORDER) {
      if (dirName === reverse) {
        continue;
      }
      const next = neighborTile(cx, cy, dirName);
      if (isGhostRoamPassable(next.c, next.r)) {
        options.push({ dirName, c: next.c, r: next.r });
      }
    }

    if (!options.length) {
      if (reverse) {
        const back = neighborTile(cx, cy, reverse);
        if (isGhostRoamPassable(back.c, back.r)) {
          ghost.dir = reverse;
          return;
        }
      }
      ghost.dir = null;
      return;
    }

    if (frightenedTimer > 0) {
      ghost.dir = options[Math.floor(Math.random() * options.length)].dirName;
      return;
    }

    const target = ghostTarget(ghost, cx, cy);
    let best = options[0];
    let bestDistance = Infinity;
    for (const option of options) {
      const dx = Math.min(Math.abs(option.c - target.x), COLS - Math.abs(option.c - target.x));
      const dy = option.r - target.y;
      const distance = dx * dx + dy * dy;
      if (distance < bestDistance - 1e-9) {
        bestDistance = distance;
        best = option;
      }
    }
    ghost.dir = best.dirName;
  }

  function updateGhosts(dt) {
    for (const ghost of ghosts) {
      if (ghost.state === 'house') {
        const wave = gameTime * 4.8 + ghost.phase;
        ghost.x = ghost.home.x;
        ghost.y = ghost.home.y + Math.sin(wave) * 0.23;
        ghost.dir = Math.cos(wave) >= 0 ? 'down' : 'up';
        if (gameTime >= ghost.releaseAt || dotsThisRound >= ghost.dotRelease) {
          ghost.state = 'leaving';
          ghost.x = ghost.home.x;
          ghost.y = ghost.home.y;
          ghost.dir = 'up';
          ghost.reversePending = false;
        }
        continue;
      }

      if (ghost.state === 'leaving') {
        let remain = getGhostSpeed() * 0.92 * dt;
        if (Math.abs(ghost.x - 13) > EPS) {
          ghost.dir = ghost.x < 13 ? 'right' : 'left';
          const dx = 13 - ghost.x;
          const step = Math.min(Math.abs(dx), remain);
          ghost.x += Math.sign(dx) * step;
          remain -= step;
          if (Math.abs(ghost.x - 13) < 1e-6) {
            ghost.x = 13;
          }
        }
        if (remain > EPS && Math.abs(ghost.x - 13) < EPS && ghost.y > 10 + EPS) {
          ghost.dir = 'up';
          const step = Math.min(ghost.y - 10, remain);
          ghost.y -= step;
          if (ghost.y <= 10 + 1e-6) {
            ghost.y = 10;
            ghost.x = 13;
            ghost.state = 'roam';
            ghost.dir = 'left';
            ghost.reversePending = false;
          }
        }
        continue;
      }

      if (ghost.state === 'roam') {
        let speed = frightenedTimer > 0 ? getFrightenedGhostSpeed() : getGhostSpeed();
        if (Math.abs(ghost.y - TUNNEL_ROW) < 0.01 && (ghost.x < 5.5 || ghost.x > 21.5)) {
          speed *= 0.62;
        }
        moveEntity(ghost, speed * dt, onGhostCenter, isGhostRoamPassable);
      } else if (ghost.state === 'eyes') {
        if (!ghost.dir) {
          ghost.dir = chooseEyeDirection(Math.round(ghost.x), Math.round(ghost.y), ghost.dir);
        }
        moveEntity(ghost, getEyeSpeed() * dt, onGhostCenter, isGhostEyePassable);
      }
    }
  }

  function advanceMode() {
    if (modeIndex >= MODE_SCHEDULE.length - 1) {
      mode = 'chase';
      modeTimer = Infinity;
      return;
    }
    modeIndex += 1;
    mode = MODE_SCHEDULE[modeIndex].mode;
    modeTimer = getModeDuration(modeIndex);
    for (const ghost of ghosts) {
      if (ghost.state === 'roam' && ghost.dir) {
        ghost.reversePending = true;
      }
    }
  }

  // ------------------------------------------------------------------------
  // 9. Очки, пеллеты, фрукты, жизни и переходы состояний
  // ------------------------------------------------------------------------

  function addScore(points) {
    score += points;
    if (score > highscore) {
      highscore = score;
      newRecord = true;
      saveBest();
    }
    while (score >= nextExtraLife) {
      nextExtraLife += 10000;
      if (lives < 9) {
        lives += 1;
        Sound.extraLife();
        pushPopup(pac.x, pac.y - 1.05, '+1 ЖИЗНЬ', '#83efff', 1.35, true);
      }
    }
  }

  function pushPopup(x, y, text, color, life = 0.95, large = false) {
    popups.push({ x, y, text, color, life, maxLife: life, large });
    if (popups.length > 18) {
      popups.shift();
    }
  }

  function spawnBurst(x, y, color, count = 8, speed = 2.2, size = 2.6) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * TAU;
      const velocity = speed * (0.35 + Math.random() * 0.8);
      const life = 0.34 + Math.random() * 0.34;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life,
        maxLife: life,
        size: size * (0.55 + Math.random() * 0.7),
        color,
      });
    }
    if (particles.length > 260) {
      particles.splice(0, particles.length - 260);
    }
  }

  function updatePopups(dt) {
    for (let i = popups.length - 1; i >= 0; i -= 1) {
      popups[i].life -= dt;
      if (popups[i].life <= 0) {
        popups.splice(i, 1);
      }
    }
  }

  function updateParticles(dt) {
    const drag = Math.exp(-2.7 * dt);
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= drag;
      p.vy *= drag;
      p.life -= dt;
      if (p.life <= 0 || p.x < -2 || p.x > COLS + 2 || p.y < -2 || p.y > ROWS + 2) {
        particles.splice(i, 1);
      }
    }
  }

  function activatePower() {
    frightenedTimer = getFrightDuration();
    combo = 0;
    for (const ghost of ghosts) {
      if (ghost.state === 'roam' && ghost.dir) {
        ghost.reversePending = true;
      }
    }
  }

  function eatPelletAt(c, r) {
    const value = pellets[r] ? pellets[r][c] : 0;
    if (!value) {
      return;
    }
    pellets[r][c] = 0;
    pelletsRemaining -= 1;
    pelletsEaten += 1;
    dotsThisRound += 1;

    const isPower = value === 2;
    const points = isPower ? 50 : 10;
    addScore(points);

    if (isPower) {
      activatePower();
      pushPopup(c, r - 0.45, `+${points}`, '#ffe98a', 0.95, true);
      spawnBurst(c, r, '#ffd565', 16, 2.6, 2.9);
      Sound.power();
    } else {
      spawnBurst(c, r, '#ffe3af', 3, 1.3, 1.9);
      Sound.waka();
    }

    if (
      fruitStage < fruitThresholds.length
      && pelletsEaten >= fruitThresholds[fruitStage]
      && pelletsRemaining > 0
    ) {
      spawnFruit();
      fruitStage += 1;
    }

    if (pelletsRemaining <= 0) {
      triggerLevelClear();
    }
  }

  function spawnFruit() {
    if (pelletsRemaining <= 0) {
      return;
    }
    fruit = {
      x: FRUIT_X,
      y: FRUIT_Y,
      type: (level - 1) % 5,
      value: getFruitValue(),
      ttl: 10,
      maxTtl: 10,
    };
    Sound.fruitAppear();
  }

  function collectFruitIfAny() {
    if (!fruit) {
      return;
    }
    const dx = wrappedDx(pac.x, fruit.x);
    const dy = pac.y - fruit.y;
    if (dx * dx + dy * dy < 0.68 * 0.68) {
      const value = fruit.value;
      const fx = fruit.x;
      const fy = fruit.y;
      fruit = null;
      addScore(value);
      pushPopup(fx, fy - 0.55, `+${value}`, '#ffd27d', 1.15, true);
      spawnBurst(fx, fy, '#ffb951', 20, 3, 3);
      Sound.fruit();
    }
  }

  function updateFruit(dt) {
    if (!fruit) {
      return;
    }
    fruit.ttl -= dt;
    if (fruit.ttl <= 0) {
      fruit = null;
    }
  }

  function eatGhost(ghost) {
    combo = Math.min(combo + 1, 4);
    const points = 200 * 2 ** (combo - 1);
    addScore(points);
    pushPopup(ghost.x, ghost.y - 0.55, `+${points}`, '#8ff3ff', 1.02, true);
    spawnBurst(ghost.x, ghost.y, '#83edff', 18, 3.1, 3);
    ghost.state = 'eyes';
    ghost.reversePending = false;
    ghost.dotRelease = Infinity;
    setShake(0.15, 2.4);
    hitStop = 0.17;
    Sound.eatGhost(combo);
  }

  function ghostTouchesPac(ghost) {
    const dx = wrappedDx(pac.x, ghost.x);
    const dy = pac.y - ghost.y;
    return dx * dx + dy * dy < 0.72 * 0.72;
  }

  function checkCollisions() {
    for (const ghost of ghosts) {
      if (ghost.state !== 'roam') {
        continue;
      }
      if (!ghostTouchesPac(ghost)) {
        continue;
      }
      if (frightenedTimer > 0) {
        eatGhost(ghost);
      } else {
        loseLife();
        return;
      }
    }
  }

  function setShake(duration, power) {
    if (REDUCED_MOTION) {
      return;
    }
    shakeTime = Math.max(shakeTime, duration);
    shakeTotal = Math.max(0.001, shakeTime);
    shakePower = Math.max(shakePower, power);
  }

  function loseLife() {
    if (state !== 'playing') {
      return;
    }
    lives = Math.max(0, lives - 1);
    frightenedTimer = 0;
    combo = 0;
    fruit = null;
    hitStop = 0;
    pac.dir = null;
    pac.nextDir = null;
    deathTimer = 0;
    setShake(0.5, 6);
    Sound.death();
    setState('dying');
  }

  function triggerLevelClear() {
    if (state !== 'playing') {
      return;
    }
    state = 'levelclear';
    levelTimer = LEVEL_CLEAR_TIME;
    fruit = null;
    pac.dir = null;
    pac.nextDir = null;
    Sound.levelUp();
    setState('levelclear');
  }

  function finishGame() {
    saveBest();
    setState('gameover');
  }

  function startGame() {
    if (!['menu', 'gameover', 'paused'].includes(state)) {
      return;
    }
    Sound.unlock();
    Sound.start();
    score = 0;
    lives = 3;
    level = 1;
    nextExtraLife = 10000;
    newRecord = false;
    resetPellets();
    resetRound();
    readyTimer = 2;
    setState('ready');
  }

  function pauseGame() {
    if (state !== 'playing' && state !== 'ready') {
      return;
    }
    pausedFrom = state;
    setState('paused');
  }

  function resumeGame() {
    if (state !== 'paused') {
      return;
    }
    Sound.unlock();
    setState(pausedFrom || 'playing');
  }

  function togglePause() {
    if (state === 'paused') {
      resumeGame();
    } else {
      pauseGame();
    }
  }

  function returnToMenu() {
    if (!['paused', 'gameover'].includes(state)) {
      return;
    }
    score = 0;
    lives = 3;
    level = 1;
    nextExtraLife = 10000;
    newRecord = false;
    resetPellets();
    resetRound();
    setState('menu');
  }

  function nextLevel() {
    level += 1;
    resetPellets();
    resetRound();
    readyTimer = 1.8;
    setState('ready');
  }

  // ------------------------------------------------------------------------
  // 10. Игровой цикл и логика кадра
  // ------------------------------------------------------------------------

  function updatePlaying(dt) {
    if (hitStop > 0) {
      hitStop = Math.max(0, hitStop - dt);
      return;
    }

    gameTime += dt;

    if (frightenedTimer > 0) {
      frightenedTimer = Math.max(0, frightenedTimer - dt);
      if (frightenedTimer <= 0) {
        combo = 0;
      }
    } else {
      modeTimer -= dt;
      if (modeTimer <= 0) {
        advanceMode();
      }
    }

    updatePacman(dt);
    if (state !== 'playing') {
      return;
    }

    collectFruitIfAny();
    updateGhosts(dt);
    checkCollisions();
    if (state !== 'playing') {
      updatePopups(dt);
      updateParticles(dt);
      return;
    }

    updateFruit(dt);
    updatePopups(dt);
    updateParticles(dt);
  }

  function update(dt) {
    if (state === 'paused') {
      return;
    }

    switch (state) {
      case 'menu':
        animTime += dt;
        updateParticles(dt);
        break;

      case 'ready':
        animTime += dt;
        readyTimer -= dt;
        if (readyTimer <= 0) {
          setState('playing');
          Sound.go();
        }
        break;

      case 'playing':
        animTime += dt;
        updatePlaying(dt);
        break;

      case 'dying':
        animTime += dt;
        deathTimer += dt;
        updatePopups(dt);
        updateParticles(dt);
        if (deathTimer >= DEATH_DURATION) {
          if (lives > 0) {
            resetRound();
            readyTimer = 1.75;
            setState('ready');
          } else {
            finishGame();
          }
        }
        break;

      case 'levelclear':
        animTime += dt;
        levelTimer -= dt;
        updateParticles(dt);
        if (levelTimer <= 0) {
          nextLevel();
        }
        break;

      case 'gameover':
        animTime += dt;
        updateParticles(dt);
        break;

      default:
        break;
    }

    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
      if (shakeTime <= 0) {
        shakePower = 0;
      }
    }

    updateHud();
  }

  function frame(timestamp) {
    if (!lastTs) {
      lastTs = timestamp;
    }
    const rawDelta = (timestamp - lastTs) / 1000;
    lastTs = timestamp;
    const dt = clamp(Number.isFinite(rawDelta) ? rawDelta : 0, 0, 0.05);
    if (!manualUpdate) {
      update(dt);
    }
    render();
    window.requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------------------
  // 11. Интерфейс: HUD, оверлеи, кнопки, ввод
  // ------------------------------------------------------------------------

  function updateHud() {
    const scoreText = padScore(score);
    if (scoreText !== hudCache.score) {
      scoreEl.textContent = scoreText;
      hudCache.score = scoreText;
    }
    const bestText = padScore(highscore);
    if (bestText !== hudCache.best) {
      highscoreEl.textContent = bestText;
      hudCache.best = bestText;
    }
    const levelText = padLevel(level);
    if (levelText !== hudCache.level) {
      levelEl.textContent = levelText;
      hudCache.level = levelText;
    }

    const pct = totalPellets > 0 ? Math.round((pelletsEaten / totalPellets) * 100) : 0;
    if (pct !== hudCache.pct) {
      progressFill.style.width = `${pct}%`;
      progressPct.textContent = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(pct));
      progressBar.setAttribute('aria-valuetext', `Собрано ${pelletsEaten} из ${totalPellets} точек`);
      hudCache.pct = pct;
    }

    if (lives !== hudCache.lives) {
      if (lives > 0) {
        livesEl.innerHTML = Array.from(
          { length: lives },
          () => '<span class="life" aria-hidden="true"></span>',
        ).join('');
      } else {
        livesEl.innerHTML = '<span class="lives-zero" aria-hidden="true">0</span>';
      }
      livesEl.setAttribute('aria-label', `Жизней: ${lives}`);
      hudCache.lives = lives;
    }

    let badgeText = 'РАЗБЕГ';
    let tone = 'scatter';
    if (state === 'menu') {
      badgeText = 'ГОТОВ?';
      tone = 'calm';
    } else if (state === 'gameover') {
      badgeText = 'ФИНИШ';
      tone = 'danger';
    } else if (state === 'dying') {
      badgeText = 'ОЙ!';
      tone = 'danger';
    } else if (state === 'levelclear') {
      badgeText = 'ПОБЕДА';
      tone = 'power';
    } else if (state === 'paused') {
      badgeText = 'ПАУЗА';
      tone = 'calm';
    } else if (state === 'ready') {
      badgeText = 'РАЗБЕГ';
      tone = 'scatter';
    } else if (frightenedTimer > 0) {
      badgeText = 'ОХОТА';
      tone = 'power';
    } else if (mode === 'chase') {
      badgeText = 'ПОГОНЯ';
      tone = 'danger';
    }

    if (badgeText !== hudCache.badge) {
      phaseBadge.textContent = badgeText;
      hudCache.badge = badgeText;
    }
    if (tone !== hudCache.tone) {
      phaseBadge.dataset.tone = tone;
      hudCache.tone = tone;
    }
  }

  function syncControls() {
    const canPause = state === 'playing' || state === 'ready' || state === 'paused';
    const isPaused = state === 'paused';
    pauseBtn.disabled = !canPause;
    pauseBtn.classList.toggle('is-active', isPaused);
    pauseLabel.textContent = isPaused ? 'Продолжить' : 'Пауза';
    pauseBtn.setAttribute('aria-label', isPaused ? 'Продолжить игру' : 'Поставить игру на паузу');
    pauseBtn.title = isPaused ? 'Продолжить игру (P)' : 'Пауза (P)';
    readyBanner.hidden = state !== 'ready';
  }

  function syncSoundButton() {
    soundBtn.classList.toggle('is-muted', !Sound.enabled);
    soundBtn.setAttribute('aria-pressed', String(Sound.enabled));
    const label = Sound.enabled ? 'Выключить звук' : 'Включить звук';
    soundBtn.setAttribute('aria-label', label);
    soundBtn.title = `${label} (M)`;
  }

  function toggleSound() {
    Sound.enabled = !Sound.enabled;
    writeStored(SOUND_KEY, Sound.enabled ? '1' : '0');
    if (Sound.enabled) {
      if (Sound.ctx && Sound.master) {
        Sound.master.gain.setTargetAtTime(MASTER_VOLUME, Sound.ctx.currentTime, 0.012);
      }
      Sound.unlock();
      Sound.tone({ from: 660, to: 880, dur: 0.1, type: 'triangle', vol: 0.18 });
    } else if (Sound.ctx && Sound.master) {
      Sound.master.gain.setTargetAtTime(0, Sound.ctx.currentTime, 0.012);
    }
    syncSoundButton();
  }

  function ghostSvg(def) {
    return [
      `<svg viewBox="0 0 48 48" aria-hidden="true" style="--ghost-glow:${def.glow}">`,
      `<path d="M7 43V22a17 17 0 0 1 34 0v21l-5.7-4.1-5.6 4.1-5.7-4.1-5.7 4.1-5.6-4.1L7 43Z" fill="${def.color}"/>`,
      '<ellipse cx="18" cy="22.5" rx="5.4" ry="6.4" fill="#fff"/>',
      '<ellipse cx="30" cy="22.5" rx="5.4" ry="6.4" fill="#fff"/>',
      '<circle cx="19.7" cy="23.6" r="2.6" fill="#14183c"/>',
      '<circle cx="31.7" cy="23.6" r="2.6" fill="#14183c"/>',
      '</svg>',
    ].join('');
  }

  function buildGhostList() {
    ghostList.innerHTML = GHOST_DEFS.map((def) => [
      '<li class="ghost-item">',
      `<span class="ghost-icon" style="--ghost-glow:${def.glow}" aria-hidden="true">${ghostSvg(def)}</span>`,
      '<div class="ghost-copy">',
      `<strong>${def.name}</strong>`,
      `<span>${def.hint}</span>`,
      '</div>',
      '</li>',
    ].join('')).join('');
  }

  function overlayStats(items) {
    return `<div class="overlay-stats">${items.map((item) => (
      `<div class="result-card"><span>${item.label}</span><strong>${item.value}</strong></div>`
    )).join('')}</div>`;
  }

  function startOverlayHtml() {
    return [
      '<div class="overlay-card">',
      `<div class="ghost-line" aria-hidden="true">${GHOST_DEFS.map((def) => ghostSvg(def)).join('')}</div>`,
      '<span class="kicker">Классика в неоне</span>',
      '<h2 id="overlayTitle">Съешь всё.<br><span>Останься цел.</span></h2>',
      '<p>Собирай точки, уворачивайся от призраков и охоться на них с энергетиком.</p>',
      '<button class="btn btn-primary" type="button" data-action="start" data-autofocus><span>Играть</span><span class="btn-key">Enter</span></button>',
      '<div class="overlay-hints"><span><kbd>WASD</kbd> / <kbd>стрелки</kbd></span><span>свайпы по полю</span></div>',
      '</div>',
    ].join('');
  }

  function pauseOverlayHtml() {
    return [
      '<div class="overlay-card">',
      '<span class="kicker">Перерыв</span>',
      '<h2 id="overlayTitle">Пауза</h2>',
      overlayStats([
        { label: 'Счёт', value: padScore(score) },
        { label: 'Уровень', value: padLevel(level) },
        { label: 'Жизни', value: String(lives) },
      ]),
      '<button class="btn btn-primary" type="button" data-action="resume" data-autofocus><span>Продолжить</span><span class="btn-key">P</span></button>',
      '<div class="overlay-actions">',
      '<button class="btn btn-secondary" type="button" data-action="restart">Начать заново</button>',
      '<button class="btn btn-secondary" type="button" data-action="menu">В меню</button>',
      '</div>',
      '</div>',
    ].join('');
  }

  function gameoverOverlayHtml() {
    const record = newRecord ? '<div class="record-badge">★ Новый рекорд!</div>' : '';
    return [
      '<div class="overlay-card">',
      '<span class="kicker">Забег окончен</span>',
      '<h2 id="overlayTitle">Игра<br><span>окончена</span></h2>',
      record,
      overlayStats([
        { label: 'Счёт', value: padScore(score) },
        { label: 'Уровень', value: padLevel(level) },
        { label: 'Рекорд', value: padScore(highscore) },
      ]),
      '<button class="btn btn-primary" type="button" data-action="restart" data-autofocus><span>Сыграть ещё</span><span class="btn-key">Enter</span></button>',
      '<button class="btn btn-quiet" type="button" data-action="menu">В меню</button>',
      '</div>',
    ].join('');
  }

  function levelClearOverlayHtml() {
    return [
      '<div class="overlay-card">',
      '<span class="kicker">Чистое поле</span>',
      '<h2 id="overlayTitle">Уровень<br><span>пройден!</span></h2>',
      `<p>Собрано ${score.toLocaleString('ru-RU')} очков. Впереди — уровень ${level + 1}.</p>`,
      '<div class="countdown-track" aria-hidden="true"><span class="countdown-fill"></span></div>',
      '<p>Следующий уровень начнётся автоматически…</p>',
      '</div>',
    ].join('');
  }

  function showOverlay(html, screen) {
    overlay.innerHTML = html;
    overlay.dataset.screen = screen;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'overlayTitle');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.remove('is-hidden');
    const focusTarget = overlay.querySelector('[data-autofocus]') || overlay.querySelector('.overlay-card');
    if (focusTarget && focusTarget.classList.contains('overlay-card')) {
      focusTarget.setAttribute('tabindex', '-1');
    }
    if (focusTarget && keyboardMode) {
      window.requestAnimationFrame(() => {
        if (!overlay.classList.contains('is-hidden') && overlay.contains(focusTarget)) {
          focusTarget.focus({ preventScroll: true });
        }
      });
    }
  }

  function hideOverlay() {
    overlay.classList.add('is-hidden');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.removeAttribute('role');
    overlay.removeAttribute('aria-modal');
    overlay.removeAttribute('aria-labelledby');
    overlay.dataset.screen = 'none';
    overlay.innerHTML = '';
  }

  function renderOverlay() {
    if (state === 'menu') {
      showOverlay(startOverlayHtml(), 'start');
    } else if (state === 'paused') {
      showOverlay(pauseOverlayHtml(), 'paused');
    } else if (state === 'gameover') {
      showOverlay(gameoverOverlayHtml(), 'gameover');
    } else if (state === 'levelclear') {
      showOverlay(levelClearOverlayHtml(), 'levelclear');
    } else {
      hideOverlay();
    }
  }

  function setState(nextState) {
    state = nextState;
    renderOverlay();
    syncControls();
    updateHud();
  }

  function bindEvents() {
    window.addEventListener('pointerdown', () => {
      keyboardMode = false;
    }, true);

    window.addEventListener('keydown', (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      keyboardMode = true;
      const code = event.code;
      const target = event.target instanceof Element ? event.target : null;
      const onControl = Boolean(target && target.closest('button, a, input, select, textarea'));

      if (code === 'KeyM') {
        event.preventDefault();
        toggleSound();
        return;
      }

      if (code === 'KeyP' || code === 'Escape') {
        if (state === 'playing' || state === 'ready' || state === 'paused') {
          event.preventDefault();
          togglePause();
        }
        return;
      }

      if (code === 'Enter' || code === 'Space') {
        if (onControl) {
          return;
        }
        if (state === 'menu' || state === 'gameover') {
          event.preventDefault();
          startGame();
        } else if (state === 'paused') {
          event.preventDefault();
          resumeGame();
        }
        return;
      }

      const dir = KEY_TO_DIR[code];
      if (dir) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
          event.preventDefault();
        }
        inputDirection(dir);
      }
    });

    soundBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleSound();
    });

    pauseBtn.addEventListener('click', () => {
      if (state === 'paused') {
        resumeGame();
      } else {
        pauseGame();
      }
    });

    overlay.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target.closest('button[data-action]') : null;
      if (!target) {
        return;
      }
      const action = target.dataset.action;
      if (action === 'start' || action === 'restart') {
        startGame();
      } else if (action === 'resume') {
        resumeGame();
      } else if (action === 'menu') {
        returnToMenu();
      }
    });

    document.querySelectorAll('.dpad-btn').forEach((button) => {
      button.addEventListener('click', () => {
        inputDirection(button.dataset.dir);
      });
    });

    canvas.addEventListener('pointerdown', (event) => {
      if (state !== 'playing' && state !== 'ready') {
        return;
      }
      swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Некоторые браузеры не поддерживают захват указателя для canvas.
      }
    });

    canvas.addEventListener('pointerup', (event) => {
      if (!swipeStart || swipeStart.id !== event.pointerId) {
        return;
      }
      const dx = event.clientX - swipeStart.x;
      const dy = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) {
        return;
      }
      if (Math.abs(dx) > Math.abs(dy)) {
        inputDirection(dx > 0 ? 'right' : 'left');
      } else {
        inputDirection(dy > 0 ? 'down' : 'up');
      }
    });

    canvas.addEventListener('pointercancel', () => {
      swipeStart = null;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && (state === 'playing' || state === 'ready')) {
        pauseGame();
      }
    });
  }

  // ------------------------------------------------------------------------
  // 12. Отрисовка
  // ------------------------------------------------------------------------

  function fitCanvas() {
    const rect = boardWrap.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(320, Math.round(rect.width * dpr));
    const height = Math.max(320, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    renderScaleX = canvas.width / WORLD_W;
    renderScaleY = canvas.height / WORLD_H;
  }

  function buildMazeLayer() {
    const layer = document.createElement('canvas');
    layer.width = WORLD_W * 2;
    layer.height = WORLD_H * 2;
    const c = layer.getContext('2d');
    c.scale(2, 2);

    const bg = c.createLinearGradient(0, 0, 0, WORLD_H);
    bg.addColorStop(0, '#090b26');
    bg.addColorStop(0.48, '#06081d');
    bg.addColorStop(1, '#030411');
    c.fillStyle = bg;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    const centreGlow = c.createRadialGradient(WORLD_W / 2, WORLD_H * 0.48, 20, WORLD_W / 2, WORLD_H * 0.48, 440);
    centreGlow.addColorStop(0, 'rgba(39, 40, 130, 0.3)');
    centreGlow.addColorStop(0.45, 'rgba(24, 35, 101, 0.12)');
    centreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = centreGlow;
    c.fillRect(0, 0, WORLD_W, WORLD_H);

    // Детерминированная звёздная пыль.
    let seed = 0x9e3779b9;
    const rand = () => {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      return (seed >>> 0) / 4294967296;
    };
    for (let i = 0; i < 95; i += 1) {
      const x = rand() * WORLD_W;
      const y = rand() * WORLD_H;
      const size = 0.45 + rand() * 1.0;
      c.fillStyle = `rgba(165, 198, 255, ${0.1 + rand() * 0.34})`;
      c.beginPath();
      c.arc(x, y, size, 0, TAU);
      c.fill();
    }

    const penGlow = c.createRadialGradient(
      tileToWorldX(13.5), tileToWorldY(13), 8,
      tileToWorldX(13.5), tileToWorldY(13), 125,
    );
    penGlow.addColorStop(0, 'rgba(255, 86, 158, 0.16)');
    penGlow.addColorStop(0.5, 'rgba(94, 72, 255, 0.07)');
    penGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = penGlow;
    c.fillRect(300, 280, 240, 240);

    const wallGrad = c.createLinearGradient(0, 40, 0, WORLD_H - 30);
    wallGrad.addColorStop(0, '#111640');
    wallGrad.addColorStop(0.52, '#0a0d2b');
    wallGrad.addColorStop(1, '#07091c');
    c.fillStyle = wallGrad;
    for (let r = 0; r < ROWS; r += 1) {
      for (let col = 0; col < COLS; col += 1) {
        if (MAP[r][col] === '#') {
          c.fillRect((col + 1) * TILE, (r + 1) * TILE, TILE, TILE);
        }
      }
    }

    const wallAt = (col, r) => (
      r >= 0 && r < ROWS && col >= 0 && col < COLS && MAP[r][col] === '#'
    );
    const edges = new Path2D();
    for (let r = 0; r < ROWS; r += 1) {
      for (let col = 0; col < COLS; col += 1) {
        if (MAP[r][col] !== '#') {
          continue;
        }
        const left = (col + 1) * TILE;
        const top = (r + 1) * TILE;
        const right = left + TILE;
        const bottom = top + TILE;
        if (!wallAt(col, r - 1)) {
          edges.moveTo(left, top);
          edges.lineTo(right, top);
        }
        if (!wallAt(col, r + 1)) {
          edges.moveTo(left, bottom);
          edges.lineTo(right, bottom);
        }
        if (!wallAt(col - 1, r)) {
          edges.moveTo(left, top);
          edges.lineTo(left, bottom);
        }
        if (!wallAt(col + 1, r)) {
          edges.moveTo(right, top);
          edges.lineTo(right, bottom);
        }
      }
    }

    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    const paintEdge = (width, color, blur, alpha, shadow) => {
      c.save();
      c.globalAlpha = alpha;
      c.lineWidth = width;
      c.strokeStyle = color;
      c.shadowColor = shadow;
      c.shadowBlur = blur;
      c.stroke(edges);
      c.restore();
    };
    paintEdge(11, 'rgba(26, 85, 255, 0.16)', 28, 0.95, '#1f7cff');
    paintEdge(5.6, 'rgba(36, 112, 255, 0.32)', 16, 1, '#2a8dff');
    paintEdge(3.2, '#1d63ff', 8, 1, '#39a0ff');
    paintEdge(1.35, '#8bf1ff', 3.5, 1, '#65e6ff');
    paintEdge(0.5, 'rgba(232, 253, 255, 0.9)', 0, 1, '#65e6ff');
    c.restore();

    // Ворота дома призраков.
    const gateX = tileToWorldX(13.5);
    const gateY = tileToWorldY(11);
    c.save();
    c.shadowColor = '#ff5b9e';
    c.shadowBlur = 13;
    c.fillStyle = '#ff80b9';
    c.beginPath();
    c.roundRect(gateX - 25, gateY - 2.2, 50, 4.4, 2.2);
    c.fill();
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(255, 247, 252, 0.8)';
    c.beginPath();
    c.roundRect(gateX - 23, gateY - 0.8, 46, 1.15, 0.6);
    c.fill();
    c.restore();

    // Небольшие светящиеся метки у входа в туннель.
    c.save();
    const tunnelGlow = c.createLinearGradient(0, 0, 28, 0);
    tunnelGlow.addColorStop(0, 'rgba(110, 234, 255, 0)');
    tunnelGlow.addColorStop(1, 'rgba(110, 234, 255, 0.5)');
    c.strokeStyle = tunnelGlow;
    c.lineWidth = 2;
    c.lineCap = 'round';
    const ty = tileToWorldY(TUNNEL_ROW);
    for (const x of [10, 17]) {
      c.beginPath();
      c.moveTo(x - 2, ty - 5);
      c.lineTo(x + 3, ty);
      c.lineTo(x - 2, ty + 5);
      c.stroke();
    }
    const tunnelGlowR = c.createLinearGradient(WORLD_W, 0, WORLD_W - 28, 0);
    tunnelGlowR.addColorStop(0, 'rgba(110, 234, 255, 0)');
    tunnelGlowR.addColorStop(1, 'rgba(110, 234, 255, 0.5)');
    c.strokeStyle = tunnelGlowR;
    for (const x of [WORLD_W - 10, WORLD_W - 17]) {
      c.beginPath();
      c.moveTo(x + 2, ty - 5);
      c.lineTo(x - 3, ty);
      c.lineTo(x + 2, ty + 5);
      c.stroke();
    }
    c.restore();

    mazeLayer = layer;
  }

  function drawPellets() {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 211, 139, 0.1)';
    ctx.beginPath();
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (pellets[r][c] === 1) {
          const x = tileToWorldX(c);
          const y = tileToWorldY(r);
          ctx.moveTo(x + 4.3, y);
          ctx.arc(x, y, 4.3, 0, TAU);
        }
      }
    }
    ctx.fill();

    ctx.fillStyle = '#ffe3ba';
    ctx.beginPath();
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (pellets[r][c] === 1) {
          const x = tileToWorldX(c);
          const y = tileToWorldY(r);
          ctx.moveTo(x + 2.65, y);
          ctx.arc(x, y, 2.65, 0, TAU);
        }
      }
    }
    ctx.fill();

    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (pellets[r][c] === 2) {
          const x = tileToWorldX(c);
          const y = tileToWorldY(r);
          const pulse = 0.85 + 0.15 * Math.sin(animTime * 5.2 + c * 0.9 + r * 0.35);
          const radius = 6.7 * pulse;
          ctx.save();
          ctx.shadowColor = '#ffb03b';
          ctx.shadowBlur = 23;
          ctx.fillStyle = '#ffc34d';
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, TAU);
          ctx.fill();
          ctx.restore();
          ctx.fillStyle = 'rgba(255, 250, 212, 0.94)';
          ctx.beginPath();
          ctx.arc(x - 1.5, y - 1.5, radius * 0.36, 0, TAU);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  function drawCherry(c) {
    c.save();
    c.shadowColor = '#ff3e63';
    c.shadowBlur = 11;
    c.strokeStyle = '#79df65';
    c.lineWidth = 2.2;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-5, 4);
    c.bezierCurveTo(-4, -6, 1, -13, 8, -15);
    c.moveTo(5, 5);
    c.bezierCurveTo(3, -5, 5, -11, 8, -15);
    c.stroke();
    c.fillStyle = '#71de69';
    c.beginPath();
    c.ellipse(10.5, -14.5, 4.6, 2.2, -0.42, 0, TAU);
    c.fill();

    const cherry = (cx, cy, radius) => {
      const grad = c.createRadialGradient(cx - radius * 0.35, cy - radius * 0.4, 1, cx, cy, radius);
      grad.addColorStop(0, '#ff9a9f');
      grad.addColorStop(0.42, '#ff4862');
      grad.addColorStop(1, '#bd123b');
      c.fillStyle = grad;
      c.beginPath();
      c.arc(cx, cy, radius, 0, TAU);
      c.fill();
    };
    cherry(-5.2, 6, 6.8);
    cherry(6.2, 7, 6.3);
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(255, 255, 255, 0.55)';
    c.beginPath();
    c.ellipse(-7, 3.3, 1.8, 1, -0.6, 0, TAU);
    c.fill();
    c.restore();
  }

  function drawStrawberry(c) {
    c.save();
    c.shadowColor = '#ff3b66';
    c.shadowBlur = 11;
    const grad = c.createRadialGradient(-3, -3, 1, 0, 0, 14);
    grad.addColorStop(0, '#ff9a92');
    grad.addColorStop(0.45, '#ff4865');
    grad.addColorStop(1, '#bb1544');
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(0, 13);
    c.bezierCurveTo(-6, 10, -13.2, 3, -11.3, -4.3);
    c.bezierCurveTo(-10.2, -8.6, -4.2, -8.2, 0, -6.7);
    c.bezierCurveTo(4.2, -8.2, 10.2, -8.6, 11.3, -4.3);
    c.bezierCurveTo(13.2, 3, 6, 10, 0, 13);
    c.closePath();
    c.fill();
    c.shadowBlur = 0;

    c.fillStyle = '#ffe38d';
    const seeds = [[-5.5, -0.5, -0.2], [0, 1.2, 0.1], [5.3, -0.8, 0.3], [-2.7, 5.2, -0.2], [2.8, 5.4, 0.25]];
    for (const [x, y, rot] of seeds) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.beginPath();
      c.ellipse(0, 0, 0.9, 1.55, 0, 0, TAU);
      c.fill();
      c.restore();
    }

    c.fillStyle = '#73df6d';
    c.beginPath();
    c.moveTo(-8.8, -8.2);
    c.lineTo(-3.5, -8.5);
    c.lineTo(0, -13);
    c.lineTo(3.5, -8.5);
    c.lineTo(8.8, -8.2);
    c.lineTo(3.4, -6.6);
    c.lineTo(0, -8.2);
    c.lineTo(-3.4, -6.6);
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawOrange(c) {
    c.save();
    c.shadowColor = '#ff9d37';
    c.shadowBlur = 11;
    const grad = c.createRadialGradient(-3.5, -2.4, 1, 0, 1.2, 12);
    grad.addColorStop(0, '#fff2a4');
    grad.addColorStop(0.42, '#ffc34d');
    grad.addColorStop(1, '#ec7124');
    c.fillStyle = grad;
    c.beginPath();
    c.arc(0, 1.4, 10.2, 0, TAU);
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = '#80542e';
    c.lineWidth = 2.1;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(1, -8.4);
    c.lineTo(2.3, -13);
    c.stroke();
    c.fillStyle = '#70db6a';
    c.beginPath();
    c.ellipse(7.1, -10.1, 4.8, 2.1, -0.42, 0, TAU);
    c.fill();
    c.fillStyle = 'rgba(255, 255, 255, 0.48)';
    c.beginPath();
    c.ellipse(-4, -2.2, 2.8, 1.45, -0.6, 0, TAU);
    c.fill();
    c.restore();
  }

  function drawApple(c) {
    c.save();
    c.shadowColor = '#ff3d60';
    c.shadowBlur = 11;
    const grad = c.createRadialGradient(-4, -3, 1, 0, 2, 14);
    grad.addColorStop(0, '#ffac9d');
    grad.addColorStop(0.42, '#ff5264');
    grad.addColorStop(1, '#b5163f');
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(0, -5.6);
    c.bezierCurveTo(-5.5, -12, -13.2, -6.2, -11, 2.2);
    c.bezierCurveTo(-9, 9, -3.5, 12.5, 0, 11.5);
    c.bezierCurveTo(3.5, 12.5, 9, 9, 11, 2.2);
    c.bezierCurveTo(13.2, -6.2, 5.5, -12, 0, -5.6);
    c.closePath();
    c.fill();
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(255, 255, 255, 0.42)';
    c.beginPath();
    c.ellipse(-5.5, -2.5, 2.7, 1.35, -0.75, 0, TAU);
    c.fill();
    c.strokeStyle = '#7b512d';
    c.lineWidth = 2.1;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -6.3);
    c.quadraticCurveTo(0.2, -10.4, 2.3, -13);
    c.stroke();
    c.fillStyle = '#79dc66';
    c.beginPath();
    c.ellipse(6.3, -10.5, 4.4, 2, -0.42, 0, TAU);
    c.fill();
    c.restore();
  }

  function drawMelon(c) {
    c.save();
    c.shadowColor = '#54df8e';
    c.shadowBlur = 11;
    const grad = c.createRadialGradient(-3.5, -3, 1, 0, 1.3, 12);
    grad.addColorStop(0, '#c4f89a');
    grad.addColorStop(0.45, '#63db76');
    grad.addColorStop(1, '#16895e');
    c.fillStyle = grad;
    c.beginPath();
    c.ellipse(0, 1.4, 10.3, 10, 0, 0, TAU);
    c.fill();
    c.shadowBlur = 0;
    c.strokeStyle = 'rgba(8, 102, 70, 0.56)';
    c.lineWidth = 1.35;
    c.lineCap = 'round';
    for (const offset of [-5, 0, 5]) {
      c.beginPath();
      c.moveTo(offset * 0.6, -7.3 + Math.abs(offset) * 0.25);
      c.bezierCurveTo(offset * 1.5, -2.5, offset * 1.5, 4, offset * 0.6, 10.1 - Math.abs(offset) * 0.25);
      c.stroke();
    }
    c.strokeStyle = '#7f572e';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, -8.2);
    c.lineTo(1.4, -12.5);
    c.stroke();
    c.fillStyle = '#72d96c';
    c.beginPath();
    c.ellipse(5.9, -10.3, 4.2, 1.9, -0.42, 0, TAU);
    c.fill();
    c.fillStyle = 'rgba(255, 255, 255, 0.32)';
    c.beginPath();
    c.ellipse(-3.8, -3.5, 2.5, 1.15, -0.65, 0, TAU);
    c.fill();
    c.restore();
  }

  function drawFruit(c, x, y, type, alpha) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;
    if (type === 0) drawCherry(c);
    else if (type === 1) drawStrawberry(c);
    else if (type === 2) drawOrange(c);
    else if (type === 3) drawApple(c);
    else drawMelon(c);
    c.restore();
  }

  function drawGhostEyesLocal(r, dirName, glow) {
    const d = DIRS[dirName] || { x: 0, y: 0.6 };
    for (const side of [-1, 1]) {
      const ex = side * r * 0.35;
      const ey = -r * 0.16;
      ctx.save();
      ctx.shadowColor = glow ? '#8feaff' : 'transparent';
      ctx.shadowBlur = glow ? 10 : 0;
      ctx.fillStyle = '#f7fbff';
      ctx.beginPath();
      ctx.ellipse(ex, ey, r * 0.27, r * 0.34, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#162052';
      ctx.beginPath();
      ctx.arc(ex + d.x * r * 0.12, ey + d.y * r * 0.16, r * 0.145, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.beginPath();
      ctx.arc(ex + d.x * r * 0.12 - r * 0.05, ey + d.y * r * 0.16 - r * 0.05, r * 0.042, 0, TAU);
      ctx.fill();
    }
  }

  function drawGhost(ghost) {
    const px = tileToWorldX(ghost.x);
    const py = tileToWorldY(ghost.y);
    const r = TILE * 0.44;

    if (ghost.state === 'eyes') {
      ctx.save();
      ctx.translate(px, py);
      ctx.shadowColor = '#7ae7ff';
      ctx.shadowBlur = 15;
      ctx.fillStyle = 'rgba(126, 228, 255, 0.14)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.83, 0, TAU);
      ctx.fill();
      ctx.shadowBlur = 0;
      drawGhostEyesLocal(r, ghost.dir, true);
      ctx.restore();
      return;
    }

    const frightened = ghost.state === 'roam' && frightenedTimer > 0;
    const flash = frightened && frightenedTimer <= 2.2 && Math.floor(frightenedTimer * 9) % 2 === 0;
    const top = frightened ? (flash ? '#f7fcff' : '#4f6aff') : ghost.color;
    const bottom = frightened ? (flash ? '#b9d7ff' : '#2032b4') : ghost.dark;
    const wave = Math.sin(animTime * 10.5 + ghost.phase) * 0.075;

    ctx.save();
    ctx.translate(px, py);
    ctx.shadowColor = frightened ? '#4c67ff' : ghost.color;
    ctx.shadowBlur = frightened ? 12 : 13;
    ctx.beginPath();
    ctx.moveTo(-r, r * 0.86);
    ctx.lineTo(-r, 0);
    ctx.arc(0, 0, r, Math.PI, 0, false);
    ctx.lineTo(r, r * 0.86);
    const foot = (2 * r) / 3;
    for (let i = 0; i < 3; i += 1) {
      const sx = r - i * foot;
      const tip = i % 2 === 0 ? r * (1.06 + wave) : r * (0.86 - wave);
      const notch = i % 2 === 0 ? r * (0.82 - wave) : r * (1.02 + wave);
      ctx.quadraticCurveTo(sx - foot * 0.25, tip, sx - foot * 0.5, r * 0.95);
      ctx.quadraticCurveTo(sx - foot * 0.75, notch, sx - foot, r * 0.86);
    }
    ctx.closePath();
    const bodyGrad = ctx.createLinearGradient(0, -r, 0, r * 1.15);
    bodyGrad.addColorStop(0, top);
    bodyGrad.addColorStop(1, bottom);
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.38, -r * 0.46, r * 0.25, r * 0.13, -0.62, 0, TAU);
    ctx.fill();

    if (frightened) {
      const face = flash ? '#1b2c8e' : '#f5f7ff';
      ctx.fillStyle = face;
      ctx.beginPath();
      ctx.arc(-r * 0.34, -r * 0.16, r * 0.16, 0, TAU);
      ctx.arc(r * 0.34, -r * 0.16, r * 0.16, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = face;
      ctx.lineWidth = Math.max(1.5, r * 0.115);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const yy = r * 0.38;
      ctx.moveTo(-r * 0.58, yy);
      for (let i = 0; i < 4; i += 1) {
        ctx.lineTo(-r * 0.58 + (i + 0.5) * r * 0.29, yy + (i % 2 === 0 ? r * 0.13 : -r * 0.13));
      }
      ctx.lineTo(r * 0.58, yy);
      ctx.stroke();
    } else {
      drawGhostEyesLocal(r, ghost.dir, false);
    }
    ctx.restore();
  }

  function drawPacman() {
    if (state === 'gameover') {
      return;
    }
    const r = TILE * 0.44;
    const x = tileToWorldX(pac.x);
    const y = tileToWorldY(pac.y);
    const dying = state === 'dying';
    const facing = dying ? (pac.lastDir || 'left') : (pac.dir || pac.lastDir || 'right');
    let mouth = 0.2;
    let radius = r;

    if (dying) {
      const progress = clamp(deathTimer / DEATH_DURATION, 0, 1);
      const open = clamp(progress / 0.8, 0, 1);
      mouth = 0.22 + open * (Math.PI - 0.22);
      const fade = smoothstep((progress - 0.82) / 0.18);
      radius = r * (1 - fade);
      if (radius < 0.35) {
        return;
      }
    } else {
      mouth = pac.dir ? 0.13 + 0.26 * Math.abs(Math.sin(animTime * 14)) : 0.2;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(DIRS[facing].angle);
    ctx.shadowColor = 'rgba(255, 210, 49, 0.82)';
    ctx.shadowBlur = dying ? 10 : 14;
    const grad = ctx.createRadialGradient(-radius * 0.25, -radius * 0.25, radius * 0.08, 0, 0, radius * 1.08);
    grad.addColorStop(0, '#fffbd0');
    grad.addColorStop(0.42, '#ffe65f');
    grad.addColorStop(1, '#ffbd21');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, mouth, TAU - mouth, false);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;

    if (!dying) {
      ctx.fillStyle = '#2a220c';
      ctx.beginPath();
      ctx.arc(radius * 0.12, -radius * 0.47, Math.max(1.2, radius * 0.09), 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
      ctx.beginPath();
      ctx.arc(radius * 0.1, -radius * 0.5, Math.max(0.5, radius * 0.03), 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPopups() {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    for (const popup of popups) {
      const progress = 1 - popup.life / popup.maxLife;
      const alpha = Math.min(1, popup.life * 3.6);
      const x = tileToWorldX(popup.x);
      const y = tileToWorldY(popup.y) - 22 - progress * 29;
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.font = `800 ${popup.large ? 17 : 14}px "Trebuchet MS", "Segoe UI", sans-serif`;
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = 'rgba(5, 6, 21, 0.86)';
      ctx.strokeText(popup.text, x, y);
      ctx.fillStyle = popup.color;
      ctx.fillText(popup.text, x, y);
    }
    ctx.restore();
  }

  function drawParticles() {
    ctx.save();
    for (const p of particles) {
      const alpha = clamp(p.life / p.maxLife, 0, 1) * 0.95;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(tileToWorldX(p.x), tileToWorldY(p.y), p.size * (0.45 + 0.55 * alpha), 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function render() {
    if (!mazeLayer) {
      buildMazeLayer();
    }
    ctx.setTransform(renderScaleX, 0, 0, renderScaleY, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'miter';
    ctx.clearRect(0, 0, WORLD_W, WORLD_H);

    let offsetX = 0;
    let offsetY = 0;
    if (shakeTime > 0 && shakePower > 0) {
      const strength = shakePower * Math.min(1, shakeTime / shakeTotal);
      offsetX = (Math.random() * 2 - 1) * strength;
      offsetY = (Math.random() * 2 - 1) * strength;
    }

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.drawImage(mazeLayer, 0, 0, WORLD_W, WORLD_H);
    drawPellets();
    if (fruit) {
      const blink = fruit.ttl < 2 ? (Math.floor(animTime * 9) % 2 === 0 ? 0.3 : 1) : 1;
      drawFruit(ctx, tileToWorldX(fruit.x), tileToWorldY(fruit.y), fruit.type, blink);
    }
    for (const ghost of ghosts) {
      drawGhost(ghost);
    }
    drawPacman();
    drawPopups();
    drawParticles();
    ctx.restore();
  }

  // ------------------------------------------------------------------------
  // 13. Отладочный API (только при ?debug=1) и запуск
  // ------------------------------------------------------------------------

  function snapshot() {
    return {
      state,
      pausedFrom,
      score,
      highscore,
      level,
      lives,
      nextExtraLife,
      newRecord,
      totalPellets,
      pelletsRemaining,
      pelletsEaten,
      dotsThisRound,
      fruit: fruit ? { x: fruit.x, y: fruit.y, type: fruit.type, value: fruit.value, ttl: fruit.ttl } : null,
      frightenedTimer,
      mode,
      modeTimer: Number.isFinite(modeTimer) ? modeTimer : null,
      combo,
      gameTime,
      readyTimer,
      deathTimer,
      levelTimer,
      hitStop,
      pac: { x: pac.x, y: pac.y, dir: pac.dir, nextDir: pac.nextDir, lastDir: pac.lastDir },
      ghosts: ghosts.map((g) => ({
        id: g.id,
        x: g.x,
        y: g.y,
        dir: g.dir,
        state: g.state,
        releaseAt: g.releaseAt,
        dotRelease: g.dotRelease,
        home: { x: g.home.x, y: g.home.y },
        reversePending: g.reversePending,
      })),
    };
  }

  function installDebugApi() {
    if (!new URLSearchParams(window.location.search).has('debug')) {
      return;
    }
    window.__pacman = {
      snapshot,
      setManual(value) {
        manualUpdate = Boolean(value);
        lastTs = performance.now();
      },
      startGame,
      pauseGame,
      resumeGame,
      returnToMenu,
      togglePause,
      toggleSound,
      input(dir) {
        inputDirection(dir);
      },
      tick(seconds) {
        let left = Math.max(0, seconds);
        while (left > 1e-6) {
          const step = Math.min(left, 1 / 60);
          update(step);
          left -= step;
        }
        render();
      },
      teleportPac(x, y, dir = null) {
        pac.x = x;
        pac.y = y;
        pac.dir = null;
        pac.nextDir = dir;
        if (dir) {
          pac.lastDir = dir;
        }
      },
      teleportGhost(id, x, y, dir = 'left') {
        const ghost = ghosts.find((g) => g.id === id);
        if (!ghost) {
          return;
        }
        ghost.state = 'roam';
        ghost.x = x;
        ghost.y = y;
        ghost.dir = dir;
        ghost.reversePending = false;
      },
      touchPac(id) {
        const ghost = ghosts.find((g) => g.id === id);
        if (!ghost) {
          return;
        }
        ghost.state = 'roam';
        ghost.x = pac.x;
        ghost.y = pac.y;
        ghost.dir = 'left';
        ghost.reversePending = false;
      },
      setLives(value) {
        lives = Math.max(0, Math.min(9, Math.floor(value)));
        updateHud();
      },
      setFright(seconds) {
        frightenedTimer = Math.max(0, Number(seconds) || 0);
        if (!frightenedTimer) {
          combo = 0;
        }
      },
      addPoints(points) {
        addScore(Math.max(0, Math.floor(Number(points) || 0)));
        updateHud();
      },
      eatPellets(count = 1) {
        let left = Math.max(0, Math.floor(Number(count) || 0));
        for (let r = 0; r < ROWS && left > 0; r += 1) {
          for (let c = 0; c < COLS && left > 0; c += 1) {
            if (pellets[r][c] > 0) {
              eatPelletAt(c, r);
              left -= 1;
            }
          }
        }
        updateHud();
      },
      spawnFruit() {
        spawnFruit();
      },
      leaveOnePellet(col, row, value = 1) {
        for (let r = 0; r < ROWS; r += 1) {
          for (let c = 0; c < COLS; c += 1) {
            pellets[r][c] = 0;
          }
        }
        pellets[row][col] = value;
        pelletsRemaining = 1;
        pelletsEaten = Math.max(0, totalPellets - 1);
        dotsThisRound = Math.max(dotsThisRound, totalPellets - 1);
        fruitStage = fruitThresholds.length;
        fruit = null;
        popups = [];
      },
      render,
      fitCanvas,
    };
  }

  function init() {
    computeEyeDistances();
    fitCanvas();
    buildMazeLayer();
    Sound.enabled = readSoundSetting();
    syncSoundButton();
    buildGhostList();
    bindEvents();
    resetPellets();
    resetRound();
    setState('menu');
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(fitCanvas);
      observer.observe(boardWrap);
    }
    window.addEventListener('resize', fitCanvas, { passive: true });
    installDebugApi();
    lastTs = performance.now();
    window.requestAnimationFrame(frame);
  }

  init();
})();
