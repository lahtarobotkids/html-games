/* НЕОНОВАЯ ОСАДА — игровая логика, графика и звук.
   Чистый Canvas 2D + Web Audio, без внешних библиотек и сетевых запросов. */
(() => {
  'use strict';

  // ─────────────────────────────────────────────────────────────
  // 1. Константы и вспомогательные функции
  // ─────────────────────────────────────────────────────────────
  const W = 1280;
  const H = 720;
  const TAU = Math.PI * 2;
  const STEP = 1 / 120;
  const ARENA = { x: 24, y: 88, w: 1232, h: 532 };
  ARENA.right = ARENA.x + ARENA.w;
  ARENA.bottom = ARENA.y + ARENA.h;
  ARENA.cx = ARENA.x + ARENA.w / 2;
  ARENA.cy = ARENA.y + ARENA.h / 2;

  const PILLARS = [
    { x: 318, y: 210, r: 40 },
    { x: 962, y: 210, r: 40 },
    { x: 318, y: 498, r: 40 },
    { x: 962, y: 498, r: 40 },
  ];

  const COLORS = {
    cyan: '#68ecff',
    blue: '#38b7ff',
    pink: '#ff4d8d',
    red: '#ff385d',
    amber: '#ffc857',
    orange: '#ffb13d',
    purple: '#c77bff',
    lavender: '#d78bff',
    green: '#67f0b2',
    white: '#f2fbff',
  };

  const BEST_KEY = 'neonSiegeBest_v1';
  const MUTE_KEY = 'neonSiegeMuted_v1';

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const padScore = (n) => String(Math.max(0, Math.floor(n))).padStart(6, '0');
  const pad2 = (n) => String(n).padStart(2, '0');
  const groupNum = (n) => Math.floor(n).toLocaleString('ru-RU');
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const angleTo = (x1, y1, x2, y2) => Math.atan2(y2 - y1, x2 - x1);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function roundRectPath(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  }

  function circleHitsPillar(x, y, r) {
    for (const p of PILLARS) {
      const dx = x - p.x;
      const dy = y - p.y;
      const rr = p.r + r;
      if (dx * dx + dy * dy < rr * rr) return p;
    }
    return null;
  }

  function segmentDistSq(px, py, ax, ay, bx, by) {
    const vx = bx - ax;
    const vy = by - ay;
    const l2 = vx * vx + vy * vy || 1;
    const t = clamp(((px - ax) * vx + (py - ay) * vy) / l2, 0, 1);
    const dx = px - (ax + vx * t);
    const dy = py - (ay + vy * t);
    return dx * dx + dy * dy;
  }

  function hasLineOfSight(ax, ay, bx, by) {
    for (const p of PILLARS) {
      if (segmentDistSq(p.x, p.y, ax, ay, bx, by) < (p.r - 3) * (p.r - 3)) return false;
    }
    return true;
  }

  function loadBest() {
    try {
      const v = parseInt(localStorage.getItem(BEST_KEY) || '0', 10);
      return Number.isFinite(v) && v > 0 ? v : 0;
    } catch (_) {
      return 0;
    }
  }

  function saveBest() {
    try { localStorage.setItem(BEST_KEY, String(Math.floor(best))); } catch (_) { /* офлайн-режим */ }
  }

  // ─────────────────────────────────────────────────────────────
  // 2. DOM, масштаб сцены и Canvas
  // ─────────────────────────────────────────────────────────────
  const $ = (id) => document.getElementById(id);
  const dom = {
    stage: $('stage'),
    viewport: $('viewport'),
    canvas: $('game'),
    hud: $('hud'),
    scoreValue: $('scoreValue'),
    hudBest: $('hudBest'),
    waveLabel: $('waveLabel'),
    enemyCount: $('enemyCount'),
    waveProgress: $('waveProgress'),
    btnSoundHud: $('btnSoundHud'),
    btnPause: $('btnPause'),
    bossBar: $('bossBar'),
    bossHpText: $('bossHpText'),
    bossFill: $('bossFill'),
    combo: $('combo'),
    comboValue: $('comboValue'),
    comboBonus: $('comboBonus'),
    hpValue: $('hpValue'),
    hpMax: $('hpMax'),
    hpFill: $('hpFill'),
    hpTrack: $('hpTrack') || $('hpFill').parentElement,
    dashMask: $('dashMask'),
    pulseMask: $('pulseMask'),
    pulsePercent: $('pulsePercent'),
    abilityDash: $('abilityDash'),
    abilityPulse: $('abilityPulse'),
    ammoNow: $('ammoNow'),
    ammoMax: $('ammoMax'),
    ammoPips: $('ammoPips'),
    reloadLabel: $('reloadLabel'),
    reloadFill: $('reloadFill'),
    waveBanner: $('waveBanner'),
    bannerKicker: $('bannerKicker'),
    bannerTitle: $('bannerTitle'),
    bannerSub: $('bannerSub'),
    damageFlash: $('damageFlash'),
    screenMenu: $('screenMenu'),
    menuBest: $('menuBest'),
    btnStart: $('btnStart'),
    btnMenuSound: $('btnMenuSound'),
    soundDot: $('btnMenuSound') ? $('btnMenuSound').querySelector('.sound-dot') : null,
    menuSoundLabel: $('menuSoundLabel'),
    screenPause: $('screenPause'),
    pauseScore: $('pauseScore'),
    pauseWave: $('pauseWave'),
    pauseKills: $('pauseKills'),
    btnResume: $('btnResume'),
    btnRestartPause: $('btnRestartPause'),
    btnMenuPause: $('btnMenuPause'),
    screenUpgrade: $('screenUpgrade'),
    upgradeWave: $('upgradeWave'),
    upgradeCards: $('upgradeCards'),
    nextWaveLabel: $('nextWaveLabel'),
    screenGameOver: $('screenGameOver'),
    gameoverLine: $('gameoverLine'),
    newRecord: $('newRecord'),
    finalScore: $('finalScore'),
    finalWave: $('finalWave'),
    finalKills: $('finalKills'),
    finalTime: $('finalTime'),
    finalCombo: $('finalCombo'),
    finalBest: $('finalBest'),
    btnRestart: $('btnRestart'),
    btnMenuGameover: $('btnMenuGameover'),
  };

  const canvas = dom.canvas;
  const ctx = canvas.getContext('2d', { alpha: false });
  const viewport = dom.viewport;
  const stage = dom.stage;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let dpr = 1;
  let viewScale = 1;

  function resizeStage() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    viewScale = rect.width / W;
    viewport.style.transform = `scale(${viewScale})`;
    // Рендерим канвас в физическом разрешении сцены, чтобы линии и текст оставались чёткими
    // на мониторах 1600×900, 1920×1080 и Retina/HiDPI.
    dpr = Math.min(2, Math.max(1, viewScale * (window.devicePixelRatio || 1)));
    const bw = Math.round(W * dpr);
    const bh = Math.round(H * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
      vignetteGrad = null;
    }
  }
  if ('ResizeObserver' in window) new ResizeObserver(resizeStage).observe(stage);
  window.addEventListener('resize',resizeStage);

  // ─────────────────────────────────────────────────────────────
  // 3. Синтезированный звук (Web Audio, без файлов)
  // ─────────────────────────────────────────────────────────────
  const Sound = (() => {
    let ac = null;
    let master = null;
    let noiseBuf = null;
    let muted = false;
    try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (_) { /* без хранилища */ }

    function init() {
      if (ac) {
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        return;
      }
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ac = new AC();
        master = ac.createGain();
        master.gain.value = muted ? 0 : 0.52;
        master.connect(ac.destination);
        const len = Math.floor(ac.sampleRate * 0.7);
        noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        if (ac.state === 'suspended') ac.resume().catch(() => {});
      } catch (_) {
        ac = null;
        master = null;
      }
    }

    function tone({ freq, to = freq, dur = 0.1, type = 'square', vol = 0.08, delay = 0 }) {
      if (!ac || !master || muted) return;
      try {
        const t = ac.currentTime + delay;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = type;
        o.frequency.setValueAtTime(Math.max(20, freq), t);
        if (to !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(Math.max(0.0002, vol), t + 0.007);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + dur + 0.035);
      } catch (_) { /* звук не должен ломать игру */ }
    }

    function noise({ dur = 0.16, vol = 0.15, from = 1800, to = 180, type = 'lowpass', q = 0.7, delay = 0 }) {
      if (!ac || !master || !noiseBuf || muted) return;
      try {
        const t = ac.currentTime + delay;
        const src = ac.createBufferSource();
        src.buffer = noiseBuf;
        const f = ac.createBiquadFilter();
        f.type = type;
        f.Q.value = q;
        f.frequency.setValueAtTime(Math.max(30, from), t);
        f.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + dur);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(Math.max(0.0002, vol), t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(f);
        f.connect(g);
        g.connect(master);
        src.start(t);
        src.stop(t + dur + 0.03);
      } catch (_) { /* тишина */ }
    }

    function play(name) {
      if (!ac || muted) return;
      switch (name) {
        case 'shoot':
          tone({ freq: 480, to: 155, dur: 0.055, type: 'sawtooth', vol: 0.036 });
          tone({ freq: 1100, to: 430, dur: 0.032, type: 'square', vol: 0.016 });
          break;
        case 'hit':
          tone({ freq: 840, to: 470, dur: 0.035, type: 'triangle', vol: 0.033 });
          break;
        case 'kill':
          noise({ dur: 0.14, vol: 0.105, from: 1700, to: 170 });
          tone({ freq: 185, to: 46, dur: 0.17, type: 'sawtooth', vol: 0.065 });
          break;
        case 'big':
          noise({ dur: 0.34, vol: 0.17, from: 1900, to: 100 });
          tone({ freq: 130, to: 34, dur: 0.36, type: 'sawtooth', vol: 0.09 });
          tone({ freq: 70, to: 28, dur: 0.42, type: 'sine', vol: 0.11 });
          break;
        case 'bigKill':
          noise({ dur: 0.62, vol: 0.24, from: 2600, to: 70 });
          tone({ freq: 142, to: 28, dur: 0.74, type: 'sawtooth', vol: 0.13 });
          tone({ freq: 64, to: 24, dur: 0.84, type: 'sine', vol: 0.16 });
          break;
        case 'hurt':
          noise({ dur: 0.22, vol: 0.17, from: 420, to: 105, type: 'lowpass' });
          tone({ freq: 176, to: 52, dur: 0.25, type: 'sawtooth', vol: 0.105 });
          break;
        case 'enemyShot':
          tone({ freq: 292, to: 166, dur: 0.085, type: 'triangle', vol: 0.028 });
          break;
        case 'dash':
          noise({ dur: 0.2, vol: 0.12, from: 700, to: 3200, type: 'bandpass', q: 0.8 });
          tone({ freq: 255, to: 930, dur: 0.18, type: 'sine', vol: 0.055 });
          break;
        case 'reloadStart':
          tone({ freq: 230, to: 170, dur: 0.07, type: 'square', vol: 0.03 });
          tone({ freq: 310, to: 235, dur: 0.055, type: 'square', vol: 0.022, delay: 0.09 });
          break;
        case 'reloadDone':
          tone({ freq: 530, to: 790, dur: 0.06, type: 'square', vol: 0.03 });
          tone({ freq: 790, to: 990, dur: 0.06, type: 'square', vol: 0.026, delay: 0.065 });
          break;
        case 'pickup':
          tone({ freq: 620, to: 880, dur: 0.08, type: 'sine', vol: 0.048 });
          tone({ freq: 980, to: 1320, dur: 0.11, type: 'sine', vol: 0.038, delay: 0.07 });
          break;
        case 'wave':
          tone({ freq: 125, to: 185, dur: 0.26, type: 'sawtooth', vol: 0.055 });
          tone({ freq: 250, to: 370, dur: 0.3, type: 'triangle', vol: 0.045, delay: 0.08 });
          tone({ freq: 500, to: 620, dur: 0.25, type: 'sine', vol: 0.028, delay: 0.16 });
          break;
        case 'boss':
          tone({ freq: 62, to: 42, dur: 0.72, type: 'sawtooth', vol: 0.105 });
          tone({ freq: 124, to: 84, dur: 0.72, type: 'square', vol: 0.042, delay: 0.08 });
          noise({ dur: 0.7, vol: 0.075, from: 500, to: 80 });
          break;
        case 'upgrade':
          [392, 523.25, 659.25, 783.99].forEach((f, i) => {
            tone({ freq: f, to: f, dur: 0.17, type: 'triangle', vol: 0.052, delay: i * 0.065 });
          });
          break;
        case 'select':
          tone({ freq: 430, to: 650, dur: 0.07, type: 'sine', vol: 0.042 });
          break;
        case 'pulse':
          noise({ dur: 0.62, vol: 0.22, from: 4200, to: 110 });
          tone({ freq: 210, to: 34, dur: 0.64, type: 'sawtooth', vol: 0.125 });
          tone({ freq: 523, to: 1046, dur: 0.22, type: 'sine', vol: 0.055 });
          break;
        case 'gameover':
          [246.94, 185, 146.83, 110].forEach((f, i) => {
            tone({ freq: f, to: f * 0.94, dur: 0.42, type: 'triangle', vol: 0.068, delay: i * 0.18 });
          });
          noise({ dur: 0.45, vol: 0.1, from: 1100, to: 90 });
          break;
        case 'combo':
          tone({ freq: 740, to: 930, dur: 0.07, type: 'sine', vol: 0.028 });
          break;
        default:
          break;
      }
    }

    function bass(freq, vol = 0.032, dur = 0.24) {
      if (!ac || !master || muted) return;
      try {
        const t = ac.currentTime;
        const o = ac.createOscillator();
        const g = ac.createGain();
        const f = ac.createBiquadFilter();
        o.type = 'sawtooth';
        o.frequency.value = freq;
        f.type = 'lowpass';
        f.frequency.setValueAtTime(250, t);
        f.frequency.exponentialRampToValueAtTime(88, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.024);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(f);
        f.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + dur + 0.03);
      } catch (_) { /* тишина */ }
    }

    function toggleMute() {
      muted = !muted;
      try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (_) { /* без хранилища */ }
      if (ac && master) {
        try { master.gain.setTargetAtTime(muted ? 0 : 0.52, ac.currentTime, 0.02); } catch (_) { /* без звука */ }
      }
      return muted;
    }

    return {
      init,
      play,
      bass,
      toggleMute,
      get muted() { return muted; },
    };
  })();

  // ─────────────────────────────────────────────────────────────
  // 4. Иконки, улучшения, типы врагов
  // ─────────────────────────────────────────────────────────────
  const svgOpen = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const ICONS = {
    damage: `${svgOpen}<circle cx="16" cy="16" r="8.5"/><path d="M16 2v7m0 14v7M2 16h7m14 0h7"/><circle cx="16" cy="16" r="2.3" fill="currentColor" stroke="none"/></svg>`,
    firerate: `${svgOpen}<path d="M4 25h18M7 20h17M4 15h11M12 10h15"/><path d="m22 6 4 4-4 4M22 18l4 4-4 4"/></svg>`,
    multishot: `${svgOpen}<path d="M5 26 25 6M8 8l4-2-2 4M18 18l8-8M3 22l7-1-3-5M14 24l7-2-4-4" /></svg>`,
    pierce: `${svgOpen}<path d="M3 16h26M22 9l7 7-7 7"/><path d="m13 8-5 8 5 8M18 8l-5 8 5 8"/></svg>`,
    crit: `${svgOpen}<circle cx="16" cy="16" r="10"/><path d="M16 2v6m0 16v6M2 16h6m16 0h6"/><path d="m16 10 1.9 4.1 4.1 1.9-4.1 1.9L16 22l-1.9-4.1L10 16l4.1-1.9L16 10Z" fill="currentColor" stroke="none"/></svg>`,
    mag: `${svgOpen}<rect x="6" y="8" width="20" height="19" rx="2"/><path d="M10 5h12v6H10zM11 17h10M11 22h6"/></svg>`,
    reload: `${svgOpen}<path d="M27 16a11 11 0 1 1-3.3-7.9"/><path d="M27 4v7h-7"/><path d="M16 11v6l4 2.5"/></svg>`,
    speed: `${svgOpen}<path d="m3 8 9 8-9 8M13 8l9 8-9 8M25 7l4 9-4 9"/></svg>`,
    dash: `${svgOpen}<path d="M19 3 7 18h8l-2 11 12-16h-8l2-10Z" fill="currentColor" stroke="none"/></svg>`,
    vitality: `${svgOpen}<path d="M16 3 27 7v8c0 7-5 11.5-11 14C10 26.5 5 22 5 15V7l11-4Z"/><path d="M16 10v10M11 15h10"/></svg>`,
    leech: `${svgOpen}<path d="M16 27S5 20.5 5 12.5A5.5 5.5 0 0 1 16 9a5.5 5.5 0 0 1 11 3.5C27 20.5 16 27 16 27Z"/><path d="M16 13v7M12.5 16.5h7"/></svg>`,
    pulse: `${svgOpen}<circle cx="16" cy="16" r="3.2" fill="currentColor" stroke="none"/><circle cx="16" cy="16" r="7.2"/><circle cx="16" cy="16" r="11.5" stroke-dasharray="3 4"/><path d="M16 1v3m0 24v3M1 16h3m24 0h3"/></svg>`,
  };

  const UPGRADES = [
    { id: 'damage', name: 'ТЯЖЁЛЫЙ КАЛИБР', tag: 'УРОН', desc: '+25% к урону каждого выстрела', max: 5, color: '#ffc857', icon: 'damage', apply: (p) => { p.damage *= 1.25; } },
    { id: 'firerate', name: 'ФОРСАЖ', tag: 'СКОРОСТРЕЛЬНОСТЬ', desc: '+15% к темпу огня', max: 5, color: '#ffc857', icon: 'firerate', apply: (p) => { p.fireRate *= 1.15; } },
    { id: 'multishot', name: 'ВЕЕРНЫЙ ЗАЛП', tag: 'АТАКА', desc: '+1 снаряд в каждом выстреле. Разброс немного растёт.', max: 2, color: '#ff9f63', icon: 'multishot', apply: (p) => { p.multishot += 1; } },
    { id: 'pierce', name: 'БРОНЕБОЙ', tag: 'АТАКА', desc: 'Снаряды пробивают ещё одну цель. Урон пробития — 85%.', max: 3, color: '#ff9f63', icon: 'pierce', apply: (p) => { p.pierce += 1; } },
    { id: 'crit', name: 'ХОЛОДНЫЙ РАСЧЁТ', tag: 'ТОЧНОСТЬ', desc: '+12% к шансу критического урона ×2', max: 4, color: '#ffc857', icon: 'crit', apply: (p) => { p.critChance = Math.min(0.8, p.critChance + 0.12); } },
    { id: 'mag', name: 'РАСШИРЕННЫЙ КАРТРИДЖ', tag: 'ОРУЖИЕ', desc: '+6 патронов в магазине. Боезапас пополняется сразу.', max: 4, color: '#ffc857', icon: 'mag', apply: (p) => { p.magSize += 6; p.mag = p.magSize; p.reloading = false; p.reloadTimer = 0; } },
    { id: 'reload', name: 'АВТОСБОРКА', tag: 'ОРУЖИЕ', desc: '−18% ко времени перезарядки', max: 3, color: '#ffc857', icon: 'reload', apply: (p) => { p.reloadTime *= 0.82; } },
    { id: 'speed', name: 'ЛЁГКИЕ НОГИ', tag: 'МОБИЛЬНОСТЬ', desc: '+10% к скорости передвижения', max: 4, color: '#68ecff', icon: 'speed', apply: (p) => { p.speed *= 1.10; } },
    { id: 'dash', name: 'ФАЗОВЫЙ СДВИГ', tag: 'МОБИЛЬНОСТЬ', desc: '−20% ко времени восстановления рывка', max: 3, color: '#68ecff', icon: 'dash', apply: (p) => { p.dashMaxCd *= 0.8; } },
    { id: 'vitality', name: 'УСИЛЕННЫЙ КОРПУС', tag: 'ЗАЩИТА', desc: '+25 к максимуму HP и восстановление 35 HP', max: 4, color: '#67f0b2', icon: 'vitality', apply: (p) => { p.maxHp += 25; p.hp = Math.min(p.maxHp, p.hp + 35); } },
    { id: 'leech', name: 'РЕГЕНЕРАТОР', tag: 'ЗАЩИТА', desc: '+2 HP за каждое уничтожение врага', max: 3, color: '#67f0b2', icon: 'leech', apply: (p) => { p.lifesteal += 2; } },
    { id: 'pulse', name: 'СВЕРХЗАРЯД', tag: 'СПОСОБНОСТЬ', desc: '+30% к заряду импульса за уничтожение', max: 3, color: '#d78bff', icon: 'pulse', apply: (p) => { p.pulseGain *= 1.3; } },
  ];

  // Резервные модули на случай, если игрок соберёт вообще все улучшения (волна 44+).
  const FALLBACK_UPGRADES = [
    { id: 'core_overload', name: 'ПЕРЕГРУЗКА ЯДРА', tag: 'АРХИВ', desc: '+15% к урону. Модуль установлен сверх штатного комплекта.', max: 999, color: '#ffc857', icon: 'damage', fallback: true, apply: (p) => { p.damage *= 1.15; } },
    { id: 'nano_repair', name: 'НАНОРЕМОНТ', tag: 'АРХИВ', desc: 'Восстановление 45 HP и +10 к максимуму корпуса.', max: 999, color: '#67f0b2', icon: 'vitality', fallback: true, apply: (p) => { p.maxHp += 10; p.hp = Math.min(p.maxHp, p.hp + 45); } },
    { id: 'quick_hands', name: 'БЫСТРЫЕ РУКИ', tag: 'АРХИВ', desc: '+10% к темпу огня. Модуль установлен сверх штатного комплекта.', max: 999, color: '#68ecff', icon: 'firerate', fallback: true, apply: (p) => { p.fireRate *= 1.10; } },
  ];

  const ENEMY_DEFS = {
    drone: { name: 'РОЕВИК', radius: 13, hp: 40, speed: 156, damage: 10, score: 100, cost: 1, color: '#ff4d8d' },
    gunner: { name: 'СТРЕЛОК', radius: 17, hp: 62, speed: 92, damage: 12, score: 170, cost: 2, color: '#ffb13d' },
    tank: { name: 'БРОНЕВИК', radius: 26, hp: 225, speed: 62, damage: 18, score: 360, cost: 4, color: '#c77bff' },
    boss: { name: 'ОВЕРЛОРД', radius: 47, hp: 1380, speed: 57, damage: 24, score: 2500, cost: 0, color: '#ff385d' },
  };

  const PILLAR_COLORS = ['#68ecff', '#7fa9ff', '#7fa9ff', '#68ecff'];

  // ─────────────────────────────────────────────────────────────
  // 5. Состояние игры
  // ─────────────────────────────────────────────────────────────
  let autoFire=false;
  let state = 'menu'; // menu | playing | paused | upgrade | dying | gameover
  let player = null;
  let enemies = [];
  let bullets = [];
  let enemyBullets = [];
  let pendingSpawns = [];
  let spawnQueue = [];
  let particles = [];
  let rings = [];
  let floaters = [];
  let pickups = [];
  let afterimages = [];
  let bossEnemy = null;

  let wave = 0;
  let score = 0;
  let kills = 0;
  let waveKilled = 0;
  let combo = 0;
  let comboTimer = 0;
  let bestCombo = 1;
  let best = loadBest();
  let bestAtRunStart = best;
  let runTime = 0;
  let deathTimer = 0;
  let waveIntro = 0;
  let waveClearTimer = -1;
  let spawnTimer = 0.3;
  let nextId = 1;

  let upgradeLevels = {};
  let upgradeChoices = [];

  let shake = 0;
  let redFlash = 0;
  let whiteFlash = 0;
  let beatTimer = 0;
  let beatIndex = 0;
  let debugGod = false;
  let hitSfxAt = 0;
  let killSfxAt = 0;
  let bigSfxAt = 0;

  let lastFrame = performance.now();
  let accumulator = 0;
  let visualTime = 0;
  let menuTime = 0;
  let pipCount = -1;
  let vignetteGrad = null;

  const input = {
    keys: new Set(),
    firing: false,
    mouse: { x: ARENA.cx + 250, y: ARENA.cy, active: false },
  };

  // Фоновый «звёздный шум» и плавающие частицы (не зависят от симуляции).
  const bgSpecks = [];
  for (let i = 0; i < 105; i++) {
    bgSpecks.push({
      x: rand(ARENA.x + 8, ARENA.right - 8),
      y: rand(ARENA.y + 8, ARENA.bottom - 8),
      r: rand(0.7, 1.9),
      phase: rand(0, TAU),
      speed: rand(0.45, 1.4),
      alpha: rand(0.07, 0.24),
    });
  }
  const ambientMotes = [];
  for (let i = 0; i < 26; i++) {
    ambientMotes.push({
      x: rand(ARENA.x + 20, ARENA.right - 20),
      speed: rand(0.3, 1.05),
      phase: Math.random(),
      sway: rand(0.25, 0.65),
      size: rand(1.2, 2.6),
      alpha: rand(0.1, 0.27),
    });
  }
  const menuShips = [
    { type: 'drone', color: '#ff4d8d', radius: 13, ox: 372, oy: 164, speed: 0.11, phase: 0.25 },
    { type: 'gunner', color: '#ffb13d', radius: 17, ox: 448, oy: 122, speed: -0.075, phase: 2.2 },
    { type: 'drone', color: '#ff4d8d', radius: 13, ox: 336, oy: 198, speed: -0.14, phase: 4.0 },
    { type: 'tank', color: '#c77bff', radius: 26, ox: 420, oy: 150, speed: 0.07, phase: 5.2 },
  ];

  const ESCAPABLE_MENU_SCREENS = ['screenMenu', 'screenPause', 'screenUpgrade', 'screenGameOver'];

  function hideAllScreens() {
    for (const id of ESCAPABLE_MENU_SCREENS) dom[id].classList.add('is-hidden');
  }

  function createPlayer() {
    return {
      x: ARENA.cx,
      y: ARENA.cy,
      radius: 13,
      angle: 0,
      maxHp: 100,
      hp: 100,
      speed: 300,
      damage: 24,
      fireRate: 6.5,
      critChance: 0.08,
      critMult: 2,
      multishot: 1,
      pierce: 0,
      magSize: 16,
      mag: 16,
      reloadTime: 1.05,
      reloading: false,
      reloadTimer: 0,
      reloadTotal: 1.05,
      fireTimer: 0,
      dashMaxCd: 2.4,
      dashCd: 0,
      dashTimer: 0,
      dashDirX: 1,
      dashDirY: 0,
      invuln: 0,
      pulseCharge: 0,
      pulseGain: 10,
      lifesteal: 0,
      recoil: 0,
      trailTimer: 0,
      moving: false,
    };
  }

  function resetRun() {
    player = createPlayer();
    enemies = [];
    bullets = [];
    enemyBullets = [];
    pendingSpawns = [];
    spawnQueue = [];
    particles = [];
    rings = [];
    floaters = [];
    pickups = [];
    afterimages = [];
    bossEnemy = null;
    wave = 0;
    score = 0;
    kills = 0;
    waveKilled = 0;
    combo = 0;
    comboTimer = 0;
    bestCombo = 1;
    bestAtRunStart = best;
    runTime = 0;
    deathTimer = 0;
    waveIntro = 0;
    waveClearTimer = -1;
    spawnTimer = 0.3;
    nextId = 1;
    upgradeLevels = {};
    upgradeChoices = [];
    shake = 0;
    redFlash = 0;
    whiteFlash = 0;
    beatTimer = 0;
    beatIndex = 0;
    debugGod = false;
    pipCount = -1;
    input.firing = false;
    input.keys.clear();
    if (dom.combo) dom.combo.classList.add('is-hidden');
    if (dom.bossBar) dom.bossBar.classList.add('is-hidden');
    if (dom.waveBanner) {
      dom.waveBanner.classList.remove('is-visible', 'is-boss');
    }
    if (dom.ammoPips) dom.ammoPips.textContent = '';
    if (dom.upgradeCards) dom.upgradeCards.textContent = '';
    if (dom.damageFlash) dom.damageFlash.style.opacity = '0';
    if (dom.hpTrack) dom.hpTrack.classList.remove('is-critical');
  }

  function updateBestUI() {
    if (dom.menuBest) dom.menuBest.textContent = padScore(best);
    if (dom.hudBest) dom.hudBest.textContent = padScore(best);
  }

  function updateSoundUI() {
    const muted = Sound.muted;
    if (dom.btnSoundHud) {
      dom.btnSoundHud.classList.toggle('is-muted', muted);
      dom.btnSoundHud.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
      dom.btnSoundHud.title = muted ? 'Включить звук (M)' : 'Выключить звук (M)';
    }
    if (dom.btnMenuSound) dom.btnMenuSound.classList.toggle('is-muted', muted);
    if (dom.menuSoundLabel) dom.menuSoundLabel.textContent = muted ? 'ЗВУК: ВЫКЛ' : 'ЗВУК: ВКЛ';
    if (dom.btnMenuSound) dom.btnMenuSound.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
  }

  function toggleSound() {
    Sound.init();
    const muted = Sound.toggleMute();
    updateSoundUI();
    if (!muted) Sound.play('select');
  }

  // ─────────────────────────────────────────────────────────────
  // 6. Управление и события интерфейса
  // ─────────────────────────────────────────────────────────────
  const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  const PREVENT_KEYS = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    // Пробел в бою — рывок, но в меню и на экранах выбора он должен нажимать кнопки.
    if (PREVENT_KEYS.has(code) && (code !== 'Space' || state === 'playing' || state === 'dying')) e.preventDefault();
    if (e.repeat) return;
    input.keys.add(code);

    if (code === 'KeyM') {
      toggleSound();
      return;
    }

    if (code === 'Enter') {
      if (state === 'menu' || state === 'gameover') {
        e.preventDefault();
        startGame();
      }
      return;
    }

    if (code === 'KeyP' || code === 'Escape') {
      if (state === 'playing' || state === 'paused') {
        e.preventDefault();
        togglePause();
      }
      return;
    }

    if (state === 'playing') {
      if (code === 'Space') tryDash();
      else if (code === 'KeyR') startReload();
      else if (code === 'KeyQ') tryPulse();
      return;
    }

    if (state === 'upgrade') {
      if (code === 'Digit1' || code === 'Numpad1') { e.preventDefault(); chooseUpgrade(0); }
      else if (code === 'Digit2' || code === 'Numpad2') { e.preventDefault(); chooseUpgrade(1); }
      else if (code === 'Digit3' || code === 'Numpad3') { e.preventDefault(); chooseUpgrade(2); }
    }
  });

  window.addEventListener('keyup', (e) => {
    input.keys.delete(e.code);
  });

  window.addEventListener('blur', () => {
    input.keys.clear();
    input.firing = false;
  });

  function updateMouseFromEvent(e) {
    if(e.target.closest?.('.gamepad'))return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    input.mouse.x = ((e.clientX - rect.left) / rect.width) * W;
    input.mouse.y = ((e.clientY - rect.top) / rect.height) * H;
    input.mouse.active = true;
  }

  window.addEventListener('pointermove', updateMouseFromEvent, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    Sound.init();
    updateMouseFromEvent(e);
    if (state === 'playing') {
      input.firing = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* необязательно */ }
      e.preventDefault();
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!e.target.closest?.('.gamepad') && (e.button === 0 || e.pointerType === 'touch')) input.firing = false;
  });
  window.addEventListener('pointercancel', () => { input.firing = false; });
  stage.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state === 'playing') togglePause();
  });

  function blurPressed(el) {
    if (el && typeof el.blur === 'function') el.blur();
  }

  dom.btnStart.addEventListener('click', (e) => { blurPressed(e.currentTarget); startGame(); });
  dom.btnPause.addEventListener('click', (e) => { blurPressed(e.currentTarget); togglePause(); });
  dom.btnSoundHud.addEventListener('click', (e) => { blurPressed(e.currentTarget); toggleSound(); });
  dom.btnMenuSound.addEventListener('click', (e) => { blurPressed(e.currentTarget); toggleSound(); });
  dom.btnResume.addEventListener('click', (e) => { blurPressed(e.currentTarget); if (state === 'paused') togglePause(); });
  dom.btnRestartPause.addEventListener('click', (e) => { blurPressed(e.currentTarget); startGame(); });
  dom.btnMenuPause.addEventListener('click', (e) => { blurPressed(e.currentTarget); returnToMenu(); });
  dom.btnRestart.addEventListener('click', (e) => { blurPressed(e.currentTarget); startGame(); });
  dom.btnMenuGameover.addEventListener('click', (e) => { blurPressed(e.currentTarget); returnToMenu(); });

  // ─────────────────────────────────────────────────────────────
  // 7. Поток игры: старт, волны, пауза, улучшения, финал
  // ─────────────────────────────────────────────────────────────
  function getHpScale() {
    return 1 + (wave - 1) * 0.12 + Math.floor((wave - 1) / 5) * 0.10;
  }
  function getSpeedScale() {
    return 1 + Math.min(0.24, (wave - 1) * 0.011);
  }
  function getDamageScale() {
    return 1 + Math.min(0.8, (wave - 1) * 0.04);
  }

  function buildWave(n) {
    const list = [];
    if (n % 5 === 0) {
      const stage = Math.floor(n / 5);
      list.push('boss');
      const supports = Math.min(10, 2 + (stage - 1) * 2);
      for (let i = 0; i < supports; i++) list.push(i % 3 === 2 ? 'gunner' : 'drone');
      if (stage >= 2) list.push('tank');
      return list;
    }

    let budget = 5 + Math.floor(n * 2.25) + (n % 2 === 0 ? 1 : 0);
    if (n >= 4 && n % 2 === 0) {
      list.push('tank');
      budget -= 4;
    } else if (n >= 2 && n % 3 === 0) {
      list.push('gunner');
      budget -= 2;
    }

    const weights = {
      drone: n <= 2 ? 5 : 4.6,
      gunner: n >= 2 ? 3.1 : 0,
      tank: n >= 5 ? 1.35 : 0,
    };
    const costs = { drone: 1, gunner: 2, tank: 4 };
    let guard = 0;
    while (budget > 0 && guard++ < 150) {
      const allowed = ['drone'];
      if (n >= 2) allowed.push('gunner');
      if (n >= 5) allowed.push('tank');
      const affordable = allowed.filter((t) => costs[t] <= budget);
      if (!affordable.length) break;
      let total = 0;
      for (const t of affordable) total += weights[t];
      let roll = Math.random() * total;
      let chosen = affordable[0];
      for (const t of affordable) {
        roll -= weights[t];
        if (roll <= 0) { chosen = t; break; }
      }
      list.push(chosen);
      budget -= costs[chosen];
    }
    return shuffle(list);
  }

  function startWave(n) {
    wave = n;
    waveKilled = 0;
    waveIntro = n % 5 === 0 ? 2.5 : 1.9;
    spawnTimer = 0.22;
    waveClearTimer = -1;
    bossEnemy = null;
    spawnQueue = buildWave(n);
    pendingSpawns = [];
    enemyBullets = [];
    bullets = [];
    player.dashCd = 0;
    player.fireTimer = 0;
    player.mag = player.magSize;
    player.reloading = false;
    player.reloadTimer = 0;

    const bossWave = n % 5 === 0;
    dom.bannerKicker.textContent = bossWave ? 'ВНИМАНИЕ // ОБНАРУЖЕН ОВЕРЛОРД' : 'СЕКТОР 07 // ОБОРОНА';
    dom.bannerTitle.textContent = `ВОЛНА ${pad2(n)}`;
    dom.bannerSub.textContent = bossWave ? 'УНИЧТОЖЬ ХРАНИТЕЛЯ АРЕНЫ' : 'УНИЧТОЖЬ ВСЕ ЦЕЛИ';
    dom.waveBanner.classList.toggle('is-boss', bossWave);
    Sound.play(bossWave ? 'boss' : 'wave');
    syncHud();
  }

  function startGame() {
    Sound.init();
    hideAllScreens();
    resetRun();
    state = 'playing';
    if (!input.mouse.active) input.mouse.active = true;
    viewport.classList.add('is-playing');
    dom.hud.classList.remove('is-hidden');
    dom.hud.setAttribute('aria-hidden', 'false');
    dom.damageFlash.style.opacity = '0';
    lastFrame = performance.now();
    accumulator = 0;
    startWave(1);
    updateBestUI();
  }

  function togglePause() {
    if (state === 'playing') {
      state = 'paused';
      input.firing = false;
      input.keys.clear();
      viewport.classList.remove('is-playing');
      dom.pauseScore.textContent = groupNum(score);
      dom.pauseWave.textContent = pad2(wave);
      dom.pauseKills.textContent = groupNum(kills);
      dom.screenPause.classList.remove('is-hidden');
    } else if (state === 'paused') {
      state = 'playing';
      dom.screenPause.classList.add('is-hidden');
      viewport.classList.add('is-playing');
      input.firing = false;
      input.keys.clear();
      accumulator = 0;
      lastFrame = performance.now();
    }
  }

  function returnToMenu() {
    if (score > bestAtRunStart && state !== 'menu' && state !== 'gameover') saveBest();
    resetRun();
    state = 'menu';
    viewport.classList.remove('is-playing');
    hideAllScreens();
    dom.screenMenu.classList.remove('is-hidden');
    dom.hud.classList.add('is-hidden');
    dom.hud.setAttribute('aria-hidden', 'true');
    dom.screenPause.classList.add('is-hidden');
    dom.screenUpgrade.classList.add('is-hidden');
    dom.screenGameOver.classList.add('is-hidden');
    input.firing = false;
    input.keys.clear();
    accumulator = 0;
    lastFrame = performance.now();
    updateBestUI();
    updateSoundUI();
  }

  function triggerDeath() {
    if (state !== 'playing') return;
    state = 'dying';
    deathTimer = 0.86;
    input.firing = false;
    input.keys.clear();
    viewport.classList.remove('is-playing');
    Sound.play('bigKill');
    spawnExplosion(player.x, player.y, 22, COLORS.cyan, true, false);
    addRing(player.x, player.y, 20, 210, 0.55, COLORS.cyan, 4);
    addRing(player.x, player.y, 12, 130, 0.4, COLORS.pink, 3);
    spawnParticles(player.x, player.y, 26, {
      color: COLORS.cyan, colors: [COLORS.cyan, '#ffffff', COLORS.blue],
      speed: [80, 420], life: [0.3, 0.85], size: [1.4, 4.2], drag: 2.2, shape: 'spark',
    });
    shake = Math.max(shake, 28);
    whiteFlash = Math.max(whiteFlash, 0.55);
    redFlash = 1;
  }

  function finalizeGameOver() {
    state = 'gameover';
    const newRecord = score > bestAtRunStart && score > 0;
    if (score > best) best = score;
    if (newRecord) saveBest();
    updateBestUI();
    dom.finalScore.textContent = groupNum(score);
    dom.finalWave.textContent = String(wave);
    dom.finalKills.textContent = groupNum(kills);
    dom.finalTime.textContent = formatTime(runTime);
    dom.finalCombo.textContent = `×${bestCombo}`;
    dom.finalBest.textContent = groupNum(best);
    dom.gameoverLine.textContent = wave >= 5
      ? `Ты держал рубеж до волны ${wave}. Город запомнит этот огонь.`
      : 'Ты держал рубеж до последнего выстрела.';
    dom.newRecord.classList.toggle('is-hidden', !newRecord);
    dom.screenGameOver.classList.remove('is-hidden');
    viewport.classList.remove('is-playing');
    Sound.play('gameover');
    lastFrame = performance.now();
    accumulator = 0;
  }

  function onWaveCleared() {
    if (state !== 'playing') return;
    state = 'upgrade';
    input.firing = false;
    input.keys.clear();
    viewport.classList.remove('is-playing');

    // Чистый старт следующей волны: магазин полон, чужие пули растворены.
    enemyBullets = [];
    bullets = [];
    player.mag = player.magSize;
    player.reloading = false;
    player.reloadTimer = 0;
    player.reloadTotal = player.reloadTime;
    player.fireTimer = 0;
    player.dashCd = 0;
    player.invuln = Math.max(player.invuln, 0.25);

    upgradeChoices = pickUpgradeChoices();
    dom.upgradeWave.textContent = pad2(wave);
    dom.nextWaveLabel.textContent = `ВОЛНА ${pad2(wave + 1)}`;
    renderUpgradeCards();
    dom.screenUpgrade.classList.remove('is-hidden');
    Sound.play('upgrade');
    syncHud();

    requestAnimationFrame(() => {
      const first = dom.upgradeCards.querySelector('.upgrade-card');
      if (first && state === 'upgrade') first.focus({ preventScroll: true });
    });
  }

  function pickUpgradeChoices() {
    let pool = UPGRADES.filter((u) => (upgradeLevels[u.id] || 0) < u.max);
    pool = shuffle(pool);
    if (pool.length < 3) pool = pool.concat(shuffle(FALLBACK_UPGRADES));
    const picks = [];
    for (const u of pool) {
      if (picks.length === 0 || !picks.some((q) => q.color === u.color)) picks.push(u);
      if (picks.length === 3) break;
    }
    if (picks.length < 3) {
      for (const u of pool) {
        if (!picks.includes(u)) picks.push(u);
        if (picks.length === 3) break;
      }
    }
    return picks;
  }

  function renderUpgradeCards() {
    dom.upgradeCards.innerHTML = upgradeChoices.map((u, i) => {
      const lvl = upgradeLevels[u.id] || 0;
      const pips = u.fallback
        ? '<span class="upgrade-fallback">СВЕРХ КОМПЛЕКТАЦИИ</span>'
        : Array.from({ length: u.max }, (_, j) => `<span class="upgrade-pip${j < lvl ? ' is-on' : ''}"></span>`).join('');
      const levelText = u.fallback
        ? `УСТАНОВЛЕНО <b>${lvl} РАЗ</b>`
        : `УРОВЕНЬ <b>${lvl} → ${lvl + 1}</b>`;
      return `<button class="upgrade-card" type="button" data-index="${i}" style="--card-color:${u.color};animation-delay:${(i * 0.055).toFixed(3)}s" aria-label="${u.name}: ${u.desc}">
        <span class="upgrade-card-top">
          <span class="upgrade-icon">${ICONS[u.icon]}</span>
          <span class="upgrade-hotkey">${i + 1}</span>
        </span>
        <span class="upgrade-tag">${u.tag}</span>
        <span class="upgrade-name">${u.name}</span>
        <span class="upgrade-desc">${u.desc}</span>
        <span class="upgrade-level"><span>${levelText}</span><span class="upgrade-pips">${pips}</span></span>
        <span class="upgrade-install"><span>УСТАНОВИТЬ МОДУЛЬ</span><span>[${i + 1}] →</span></span>
      </button>`;
    }).join('');
    dom.upgradeCards.querySelectorAll('.upgrade-card').forEach((btn) => {
      btn.addEventListener('click', () => chooseUpgrade(Number(btn.dataset.index)));
    });
  }

  function chooseUpgrade(index) {
    if (state !== 'upgrade') return;
    const u = upgradeChoices[index];
    if (!u) return;
    upgradeLevels[u.id] = (upgradeLevels[u.id] || 0) + 1;
    u.apply(player);
    player.hp = Math.min(player.maxHp, player.hp);
    if (u.id === 'mag') {
      player.mag = player.magSize;
      player.reloading = false;
      player.reloadTimer = 0;
    }
    if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur();
    dom.screenUpgrade.classList.add('is-hidden');
    state = 'playing';
    viewport.classList.add('is-playing');
    input.keys.clear();
    input.firing = false;
    accumulator = 0;
    lastFrame = performance.now();
    Sound.play('upgrade');
    startWave(wave + 1);
  }

  // ─────────────────────────────────────────────────────────────
  // 8. Эффекты и частицы
  // ─────────────────────────────────────────────────────────────
  function spawnParticles(x, y, count, opts = {}) {
    if (particles.length > 820) return;
    const {
      color = COLORS.cyan,
      colors = null,
      speed = [45, 230],
      life = [0.25, 0.65],
      size = [1.4, 3.2],
      angle = 0,
      spread = TAU,
      drag = 2.8,
      shape = 'circle',
    } = opts;
    const n = Math.max(1, Math.round(count));
    for (let i = 0; i < n; i++) {
      const a = angle + (Math.random() - 0.5) * spread;
      const sp = rand(speed[0], speed[1]);
      const lf = rand(life[0], life[1]);
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: lf,
        maxLife: lf,
        size: rand(size[0], size[1]),
        color: colors ? pick(colors) : color,
        drag,
        shape,
        rot: Math.random() * TAU,
        vr: rand(-8, 8),
      });
    }
  }

  function spawnHitSparks(x, y, color, count, dirX = 0, dirY = 0) {
    spawnParticles(x, y, count, {
      color,
      angle: Math.atan2(dirY, dirX),
      spread: 1.9,
      speed: [70, 340],
      life: [0.12, 0.34],
      size: [1, 2.8],
      drag: 4,
      shape: 'spark',
    });
  }

  function addRing(x, y, r0, r1, life, color, width = 2.5) {
    if (rings.length > 70) return;
    rings.push({ x, y, r0, r1, life, maxLife: life, color, width });
  }

  function spawnExplosion(x, y, radius, color, big = false, boss = false) {
    const count = boss ? 66 : big ? 32 : 14;
    const maxSpeed = boss ? 540 : big ? 370 : 250;
    spawnParticles(x, y, count, {
      colors: [color, '#fff3c4', COLORS.amber, '#ffffff'],
      speed: [50, maxSpeed],
      life: [0.25, boss ? 1.05 : big ? 0.8 : 0.58],
      size: [1.3, boss ? 5.2 : big ? 4.1 : 3.2],
      drag: 2.4,
      shape: Math.random() < 0.45 ? 'spark' : 'circle',
    });
    addRing(x, y, radius * 0.4, radius * (boss ? 5.2 : big ? 3.4 : 2.45), boss ? 0.48 : big ? 0.36 : 0.27, color, boss ? 5 : big ? 3.5 : 2.5);
    if (boss) {
      addRing(x, y, radius * 0.2, radius * 8.2, 0.72, COLORS.amber, 3.5);
      addRing(x + rand(-25, 25), y + rand(-20, 20), 8, 160, 0.5, '#ffc857', 3);
      spawnParticles(x, y, 28, {
        color: '#ffd88a', speed: [180, 640], life: [0.35, 0.95], size: [1.5, 4],
        drag: 1.9, shape: 'spark',
      });
    }
  }

  function addFloater(x, y, text, color = '#f2fbff', size = 16, crit = false) {
    if (floaters.length > 46) floaters.shift();
    floaters.push({ x, y, vy: crit ? -48 : -34, text, color, size, life: crit ? 0.9 : 0.85, maxLife: crit ? 0.9 : 0.85 });
  }

  function updateEffects(dt) {
    for (const p of particles) {
      p.life -= dt;
      const damp = Math.exp(-p.drag * dt);
      p.vx *= damp;
      p.vy *= damp;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
    }
    if (particles.length) particles = particles.filter((p) => p.life > 0);

    for (const r of rings) r.life -= dt;
    if (rings.length) rings = rings.filter((r) => r.life > 0);

    for (const f of floaters) {
      f.life -= dt;
      f.y += f.vy * dt;
      f.vy *= Math.exp(-2.4 * dt);
    }
    if (floaters.length) floaters = floaters.filter((f) => f.life > 0);

    for (const a of afterimages) a.life -= dt;
    if (afterimages.length) afterimages = afterimages.filter((a) => a.life > 0);

    shake *= Math.exp(-9.5 * dt);
    if (shake < 0.06) shake = 0;
    redFlash = Math.max(0, redFlash - dt * 2.5);
    whiteFlash = Math.max(0, whiteFlash - dt * 3.1);
  }

  // ─────────────────────────────────────────────────────────────
  // 9. Игрок: движение, стрельба, рывок, импульс, урон
  // ─────────────────────────────────────────────────────────────
  function getMoveVector() {
    let x = 0;
    let y = 0;
    if (input.keys.has('KeyA') || input.keys.has('ArrowLeft')) x -= 1;
    if (input.keys.has('KeyD') || input.keys.has('ArrowRight')) x += 1;
    if (input.keys.has('KeyW') || input.keys.has('ArrowUp')) y -= 1;
    if (input.keys.has('KeyS') || input.keys.has('ArrowDown')) y += 1;
    const len = Math.hypot(x, y);
    if (len > 0) { x /= len; y /= len; }
    return { x, y, active: len > 0 };
  }

  function resolveBody(b) {
    b.x = clamp(b.x, ARENA.x + b.radius, ARENA.right - b.radius);
    b.y = clamp(b.y, ARENA.y + b.radius, ARENA.bottom - b.radius);
    for (const p of PILLARS) {
      let dx = b.x - p.x;
      let dy = b.y - p.y;
      let d = Math.hypot(dx, dy);
      const minD = p.r + b.radius;
      if (d < minD) {
        if (d < 0.001) { dx = 1; dy = 0; d = 1; }
        b.x = p.x + (dx / d) * minD;
        b.y = p.y + (dy / d) * minD;
      }
    }
    b.x = clamp(b.x, ARENA.x + b.radius, ARENA.right - b.radius);
    b.y = clamp(b.y, ARENA.y + b.radius, ARENA.bottom - b.radius);
  }

  function tryDash() {
    if (state !== 'playing' || !player) return;
    if (player.dashCd > 0 || player.dashTimer > 0) return;
    const mv = getMoveVector();
    let dx;
    let dy;
    if (mv.active) { dx = mv.x; dy = mv.y; }
    else { dx = Math.cos(player.angle); dy = Math.sin(player.angle); }
    player.dashDirX = dx;
    player.dashDirY = dy;
    player.dashTimer = 0.16;
    player.dashCd = player.dashMaxCd;
    player.invuln = Math.max(player.invuln, 0.3);
    player.trailTimer = 0;
    afterimages.push({ x: player.x, y: player.y, angle: player.angle, life: 0.24, maxLife: 0.24 });
    spawnParticles(player.x, player.y, 14, {
      color: COLORS.cyan, speed: [90, 330], life: [0.2, 0.46], size: [1.2, 3],
      angle: Math.atan2(-dy, -dx), spread: 1.5, drag: 3.2, shape: 'spark',
    });
    addRing(player.x, player.y, 8, 50, 0.24, COLORS.cyan, 2);
    shake = Math.max(shake, 3.4);
    Sound.play('dash');
  }

  function startReload() {
    if (state !== 'playing' || !player) return;
    const p = player;
    if (p.reloading || p.mag >= p.magSize) return;
    p.reloading = true;
    p.reloadTimer = p.reloadTime;
    p.reloadTotal = p.reloadTime;
    Sound.play('reloadStart');
  }

  function shoot() {
    const p = player;
    if (p.mag <= 0) return;
    p.mag -= 1;
    p.recoil = 1;
    const count = Math.max(1, Math.round(p.multishot));
    const impact = 0.032 + (count - 1) * 0.012;
    const speed = 1040;
    for (let i = 0; i < count; i++) {
      const offset = (i - (count - 1) / 2) * 0.098 + rand(-impact, impact);
      const a = p.angle + offset;
      const crit = Math.random() < p.critChance;
      const ox = Math.cos(p.angle) * 28;
      const oy = Math.sin(p.angle) * 28;
      bullets.push({
        x: p.x + ox,
        y: p.y + oy,
        px: p.x,
        py: p.y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        radius: 3.7,
        damage: p.damage * (crit ? p.critMult : 1),
        crit,
        pierce: p.pierce,
        hits: new Set(),
        life: 1.25,
        dead: false,
        color: crit ? '#ffe38f' : '#7df4ff',
      });
    }
    const mx = p.x + Math.cos(p.angle) * 31;
    const my = p.y + Math.sin(p.angle) * 31;
    spawnParticles(mx, my, critAmmoBusy() ? 4 : 6, {
      colors: ['#c9fbff', '#ffffff', '#5cdeff'],
      speed: [90, 310], life: [0.06, 0.19], size: [1.1, 2.6],
      angle: p.angle, spread: 0.7, drag: 4.2, shape: 'spark',
    });
    shake = Math.max(shake, 1.7);
    Sound.play('shoot');
  }

  function critAmmoBusy() {
    return particles.length > 600;
  }

  function updatePlayer(dt) {
    const p = player;
    p.invuln = Math.max(0, p.invuln - dt);
    p.dashCd = Math.max(0, p.dashCd - dt);
    p.recoil = Math.max(0, p.recoil - dt * 9);
    if (autoFire) {
      let nearest=null,dist=Infinity;
      for(const enemy of enemies){
        const d=Math.hypot(p.x-enemy.x,p.y-enemy.y);
        if(!enemy.dead&&d<dist){dist=d;nearest=enemy}
      }
      if(nearest){input.mouse.x=nearest.x;input.mouse.y=nearest.y}
    }
    p.angle = Math.atan2(input.mouse.y - p.y, input.mouse.x - p.x);

    const mv = getMoveVector();
    p.moving = mv.active;

    if (p.dashTimer > 0) {
      p.dashTimer = Math.max(0, p.dashTimer - dt);
      p.x += p.dashDirX * 900 * dt;
      p.y += p.dashDirY * 900 * dt;
      p.trailTimer -= dt;
      if (p.trailTimer <= 0) {
        p.trailTimer = 0.026;
        afterimages.push({ x: p.x, y: p.y, angle: p.angle, life: 0.24, maxLife: 0.24 });
        spawnParticles(p.x - p.dashDirX * 12, p.y - p.dashDirY * 12, 2, {
          colors: [COLORS.cyan, '#ffffff'], speed: [20, 100], life: [0.16, 0.32], size: [1.2, 2.5], drag: 3.8,
        });
      }
    } else {
      p.x += mv.x * p.speed * dt;
      p.y += mv.y * p.speed * dt;
      if (mv.active) {
        p.trailTimer -= dt;
        if (p.trailTimer <= 0) {
          p.trailTimer = 0.04;
          const bx = p.x - mv.x * 15;
          const by = p.y - mv.y * 15;
          spawnParticles(bx, by, 1, {
            colors: ['#6fe9ff', '#3ab7ff'], speed: [18, 80], life: [0.16, 0.34], size: [1.2, 2.7],
            angle: Math.atan2(-mv.y, -mv.x), spread: 0.55, drag: 3.2,
          });
        }
      }
    }
    resolveBody(p);

    if (p.reloading) {
      p.reloadTimer -= dt;
      if (p.reloadTimer <= 0) {
        p.reloading = false;
        p.reloadTimer = 0;
        p.mag = p.magSize;
        Sound.play('reloadDone');
        addRing(p.x, p.y, 10, 36, 0.25, COLORS.amber, 2);
      }
    }

    p.fireTimer -= dt;
    const canShoot = (autoFire||input.firing) && !p.reloading && p.mag > 0 && waveIntro <= 0.1;
    if (canShoot) {
      let guard = 0;
      while (p.fireTimer <= 0 && p.mag > 0 && guard++ < 5) {
        shoot();
        p.fireTimer += 1 / p.fireRate;
        if (p.mag <= 0) {
          startReload();
          break;
        }
      }
      if (p.fireTimer < 0) p.fireTimer = 0;
    } else if (p.fireTimer < 0) {
      p.fireTimer = 0;
    }
  }

  function tryPulse() {
    if (state !== 'playing' || !player) return;
    const p = player;
    if (p.pulseCharge < 100) return;
    p.pulseCharge = 0;
    p.invuln = Math.max(p.invuln, 0.55);
    const radius = 270;
    const damage = 82 + wave * 9;
    addRing(p.x, p.y, 22, radius, 0.42, COLORS.lavender, 5);
    addRing(p.x, p.y, 10, radius * 0.68, 0.34, COLORS.cyan, 3);
    addRing(p.x, p.y, 6, radius * 1.22, 0.5, '#f0ccff', 2);
    spawnParticles(p.x, p.y, 48, {
      colors: [COLORS.lavender, COLORS.cyan, '#ffffff'],
      speed: [140, 520], life: [0.28, 0.72], size: [1.4, 4.3], drag: 2.5, shape: 'spark',
    });
    for (const e of enemies) {
      if (e.dead) continue;
      const dx = e.x - p.x;
      const dy = e.y - p.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < radius + e.radius) {
        const kx = (dx / d) * 420;
        const ky = (dy / d) * 420;
        damageEnemy(e, damage, { kbX: kx, kbY: ky, silent: true, fromPulse: true });
      }
    }
    for (const b of enemyBullets) {
      if (b.dead) continue;
      const dx = b.x - p.x;
      const dy = b.y - p.y;
      if (dx * dx + dy * dy < (radius + 28) * (radius + 28)) {
        b.dead = true;
        spawnHitSparks(b.x, b.y, b.color, 4, dx, dy);
      }
    }
    addFloater(p.x, p.y - 42, 'ИМПУЛЬС', '#eac5ff', 23, true);
    shake = Math.max(shake, 15);
    whiteFlash = Math.max(whiteFlash, 0.24);
    Sound.play('pulse');
  }

  function damagePlayer(amount) {
    if (state !== 'playing' || debugGod) return;
    const p = player;
    if (p.invuln > 0) return;
    p.hp -= amount;
    p.invuln = 0.66;
    combo = 0;
    comboTimer = 0;
    redFlash = Math.max(redFlash, 0.95);
    shake = Math.max(shake, 10);
    addFloater(p.x, p.y - 28, `−${Math.max(1, Math.round(amount))}`, '#ff6d87', 18, true);
    spawnParticles(p.x, p.y, 15, {
      colors: ['#ff5577', '#ffb2be', '#ffffff'],
      speed: [70, 310], life: [0.22, 0.5], size: [1.2, 3.1], drag: 3, shape: 'spark',
    });
    addRing(p.x, p.y, 10, 52, 0.28, COLORS.red, 2.5);
    Sound.play('hurt');
    if (p.hp <= 0) {
      p.hp = 0;
      triggerDeath();
    }
  }

  // ─────────────────────────────────────────────────────────────
  // 10. Враги: появление, ИИ, атаки
  // ─────────────────────────────────────────────────────────────
  function pickSpawnPosition() {
    for (let i = 0; i < 80; i++) {
      const side = Math.floor(Math.random() * 4);
      let x;
      let y;
      if (side === 0) { x = rand(ARENA.x + 74, ARENA.right - 74); y = ARENA.y + 52; }
      else if (side === 1) { x = rand(ARENA.x + 74, ARENA.right - 74); y = ARENA.bottom - 52; }
      else if (side === 2) { x = ARENA.x + 52; y = rand(ARENA.y + 74, ARENA.bottom - 74); }
      else { x = ARENA.right - 52; y = rand(ARENA.y + 74, ARENA.bottom - 74); }
      if (circleHitsPillar(x, y, 26)) continue;
      if (Math.hypot(x - player.x, y - player.y) < 228) continue;
      return { x, y };
    }
    const corners = [
      [ARENA.x + 62, ARENA.y + 62], [ARENA.right - 62, ARENA.y + 62],
      [ARENA.x + 62, ARENA.bottom - 62], [ARENA.right - 62, ARENA.bottom - 62],
    ];
    let bestPos = { x: ARENA.x + 62, y: ARENA.bottom - 62 };
    let bestDist = -1;
    for (const [x, y] of corners) {
      if (circleHitsPillar(x, y, 26)) continue;
      const d = Math.hypot(x - player.x, y - player.y);
      if (d > bestDist) { bestDist = d; bestPos = { x, y }; }
    }
    return bestPos;
  }

  function spawnPendingAt(type, x, y, dur) {
    pendingSpawns.push({
      type,
      x: clamp(x, ARENA.x + 22, ARENA.right - 22),
      y: clamp(y, ARENA.y + 22, ARENA.bottom - 22),
      t: dur,
      dur,
      seed: Math.random() * TAU,
    });
  }

  function spawnEnemy(type, x, y) {
    const def = ENEMY_DEFS[type];
    if (!def) return;
    const hpMul = getHpScale();
    const spMul = getSpeedScale();
    const dmgMul = getDamageScale();
    const maxHp = Math.round(def.hp * hpMul);
    const e = {
      id: nextId++,
      type,
      x,
      y,
      radius: def.radius,
      hp: maxHp,
      maxHp,
      speed: def.speed * spMul,
      damage: def.damage * dmgMul,
      score: def.score,
      color: def.color,
      angle: angleTo(x, y, player.x, player.y),
      t: Math.random() * 10,
      vx: 0,
      vy: 0,
      kx: 0,
      ky: 0,
      attackTimer: type === 'gunner' ? rand(0.75, 1.3) : type === 'tank' ? rand(1.2, 2.1) : type === 'boss' ? 1.6 : 0,
      attackKind: '',
      charge: 0,
      chargeMax: 1,
      contactCd: 0.25,
      flash: 0,
      strafe: Math.random() < 0.5 ? -1 : 1,
      strafeTimer: rand(1.3, 2.8),
      bulletSpeedMul: spMul,
      summonTimer: type === 'boss' ? 3.8 : 0,
      attackCount: 0,
      dead: false,
    };
    resolveBody(e);
    enemies.push(e);
    if (type === 'boss') {
      bossEnemy = e;
      shake = Math.max(shake, 6);
      addRing(e.x, e.y, 30, 150, 0.55, COLORS.red, 4);
      addRing(e.x, e.y, 20, 95, 0.4, COLORS.amber, 2.5);
    }
  }

  function updateSpawning(dt) {
    if (waveIntro > 0) {
      waveIntro = Math.max(0, waveIntro - dt);
      return;
    }
    spawnTimer -= dt;
    if (spawnTimer <= 0 && spawnQueue.length > 0) {
      const cap = 13 + Math.min(4, Math.floor(wave / 5));
      if (enemies.length + pendingSpawns.length < cap) {
        const type = spawnQueue.shift();
        const pos = pickSpawnPosition();
        spawnPendingAt(type, pos.x, pos.y, type === 'boss' ? 1.1 : type === 'tank' ? 0.86 : 0.64);
        spawnTimer = type === 'boss' ? 1.0 : 0.4 + Math.max(0, 0.24 - wave * 0.009) + Math.random() * 0.18;
      } else {
        spawnTimer = 0.14;
      }
    }
    if (pendingSpawns.length) {
      let changed = false;
      for (const sp of pendingSpawns) {
        sp.t -= dt;
        if (sp.t <= 0) {
          spawnEnemy(sp.type, sp.x, sp.y);
          changed = true;
        }
      }
      if (changed) pendingSpawns = pendingSpawns.filter((sp) => sp.t > 0);
    }
  }

  function steerAround(e, dx, dy) {
    const len = Math.hypot(dx, dy);
    if (len < 0.0001) return [0, 0];
    let ux = dx / len;
    let uy = dy / len;
    for (const pill of PILLARS) {
      const px = pill.x - e.x;
      const py = pill.y - e.y;
      const along = px * ux + py * uy;
      if (along <= 0 || along > 235) continue;
      const leftX = -uy;
      const leftY = ux;
      const cross = px * leftX + py * leftY;
      const lateral = Math.abs(cross);
      const clearance = pill.r + e.radius + 20;
      if (lateral < clearance) {
        const side = cross > 0 ? -1 : 1;
        const weight = (1 - lateral / clearance) * 1.95 * (1 - along / 290);
        ux += leftX * side * weight;
        uy += leftY * side * weight;
      }
    }
    const margin = 62;
    if (e.x - ARENA.x < margin) ux += 0.9;
    if (ARENA.right - e.x < margin) ux -= 0.9;
    if (e.y - ARENA.y < margin) uy += 0.9;
    if (ARENA.bottom - e.y < margin) uy -= 0.9;
    const l = Math.hypot(ux, uy) || 1;
    return [ux / l, uy / l];
  }

  function enemyBullet(x, y, angle, speed, damage, radius, color) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    enemyBullets.push({
      x,
      y,
      prevX: x,
      prevY: y,
      vx: c * speed,
      vy: s * speed,
      radius,
      damage,
      color,
      life: 5,
      dead: false,
    });
  }

  function fireAimed(e, angleOffset = 0, speed = 332, radius = 5, color = '#ffc15a', dmgFactor = 1) {
    const a = angleTo(e.x, e.y, player.x, player.y) + angleOffset;
    const dist = e.radius + 7;
    enemyBullet(e.x + Math.cos(a) * dist, e.y + Math.sin(a) * dist, a, speed, e.damage * dmgFactor, radius, color);
    spawnParticles(e.x + Math.cos(a) * dist, e.y + Math.sin(a) * dist, 4, {
      color, speed: [50, 170], life: [0.09, 0.24], size: [1.2, 2.6], angle: a, spread: 0.8, drag: 4, shape: 'spark',
    });
  }

  function fireRing(e, count, speed, radius, color, dmgFactor, phase = 0) {
    for (let i = 0; i < count; i++) {
      const a = phase + (i / count) * TAU;
      const dist = e.radius + 4;
      enemyBullet(e.x + Math.cos(a) * dist, e.y + Math.sin(a) * dist, a, speed, e.damage * dmgFactor, radius, color);
    }
    addRing(e.x, e.y, e.radius + 2, e.radius + 46, 0.28, color, 2.4);
    spawnParticles(e.x, e.y, count, {
      colors: [color, '#fff0ce'], speed: [130, 250], life: [0.18, 0.4], size: [1.3, 2.6], drag: 3.1, shape: 'spark',
    });
  }

  function bossRing(e) {
    const count = 10 + Math.min(6, Math.floor(wave / 5));
    const speed = 168 * e.bulletSpeedMul;
    fireRing(e, count, speed, 6, COLORS.red, 0.62, e.t * 0.7);
    addRing(e.x, e.y, e.radius, e.radius + 94, 0.4, COLORS.amber, 2.5);
    shake = Math.max(shake, 2.6);
    Sound.play('enemyShot');
  }

  function bossBurst(e) {
    const base = angleTo(e.x, e.y, player.x, player.y);
    const speed = 415 * e.bulletSpeedMul;
    for (let i = -1; i <= 1; i++) {
      const a = base + i * 0.135;
      const dist = e.radius + 8;
      enemyBullet(e.x + Math.cos(a) * dist, e.y + Math.sin(a) * dist, a, speed, e.damage * 0.72, 5.5, '#ffc16b');
    }
    spawnParticles(e.x + Math.cos(base) * e.radius, e.y + Math.sin(base) * e.radius, 12, {
      colors: ['#ffc16b', '#fff1cc'], speed: [70, 280], life: [0.12, 0.36], size: [1.3, 3], angle: base, spread: 1.2, drag: 3.6, shape: 'spark',
    });
    addRing(e.x, e.y, e.radius, e.radius + 70, 0.32, COLORS.amber, 2.5);
    Sound.play('enemyShot');
  }

  function updateEnemies(dt) {
    for (const e of enemies) {
      if (e.dead) continue;
      e.t += dt;
      e.flash = Math.max(0, e.flash - dt);
      e.contactCd = Math.max(0, e.contactCd - dt);

      const dx = player.x - e.x;
      const dy = player.y - e.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      let tvx = 0;
      let tvy = 0;

      if (e.type === 'drone') {
        e.angle = Math.atan2(dy, dx);
        const sway = Math.sin(e.t * 2.3 + e.id * 1.7) * 0.22;
        const [sx, sy] = steerAround(e, ux - uy * sway, uy + ux * sway);
        tvx = sx * e.speed;
        tvy = sy * e.speed;
      } else if (e.type === 'gunner') {
        e.angle = Math.atan2(dy, dx);
        e.strafeTimer -= dt;
        if (e.strafeTimer <= 0) {
          e.strafe *= -1;
          e.strafeTimer = rand(1.5, 3.0);
        }
        let radial = 0;
        if (dist > 365) radial = 1;
        else if (dist < 235) radial = -1;
        if (dist > 540) radial = 1;
        const tangent = e.strafe * (dist > 440 ? 0.25 : 0.62);
        const [sx, sy] = steerAround(e, ux * radial - uy * tangent, uy * radial + ux * tangent);
        tvx = sx * e.speed;
        tvy = sy * e.speed;

        if (e.charge > 0) {
          e.charge -= dt;
          if (e.charge <= 0) {
            fireAimed(e, 0, 332 * e.bulletSpeedMul, 5, '#ffc15a', 1);
            addRing(e.x, e.y, e.radius, e.radius + 34, 0.22, '#ffc15a', 2);
            Sound.play('enemyShot');
            e.charge = 0;
            e.attackTimer = rand(1.55, 2.25) - Math.min(0.5, wave * 0.025);
          }
        } else {
          e.attackTimer -= dt;
          if (e.attackTimer <= 0) {
            if (dist < 660 && hasLineOfSight(e.x, e.y, player.x, player.y)) {
              e.charge = e.chargeMax = 0.44;
              e.attackKind = 'shot';
            } else {
              e.attackTimer = 0.28 + Math.random() * 0.2;
            }
          }
        }
      } else if (e.type === 'tank') {
        e.angle = Math.atan2(dy, dx);
        const [sx, sy] = steerAround(e, ux, uy);
        tvx = sx * e.speed;
        tvy = sy * e.speed;

        if (e.charge > 0) {
          e.charge -= dt;
          if (e.charge <= 0) {
            fireRing(e, 8, 166 * e.bulletSpeedMul, 5.2, e.color, 0.62, e.t * 0.5);
            Sound.play('enemyShot');
            e.charge = 0;
            e.attackTimer = rand(2.8, 3.7);
          }
        } else {
          e.attackTimer -= dt;
          if (e.attackTimer <= 0) {
            if (dist < 530 && hasLineOfSight(e.x, e.y, player.x, player.y)) {
              e.charge = e.chargeMax = 0.62;
              e.attackKind = 'ring';
            } else {
              e.attackTimer = 0.34;
            }
          }
        }
      } else if (e.type === 'boss') {
        e.angle = Math.atan2(dy, dx);
        e.strafeTimer -= dt;
        if (e.strafeTimer <= 0) {
          e.strafe *= -1;
          e.strafeTimer = rand(2.4, 4.2);
        }
        let radial = 0;
        if (dist > 390) radial = 1;
        else if (dist < 245) radial = -0.55;
        else radial = Math.sin(e.t * 0.55) * 0.25;
        const tangent = e.strafe * (dist < 540 ? 0.58 : 0.25);
        const [sx, sy] = steerAround(e, ux * radial - uy * tangent, uy * radial + ux * tangent);
        tvx = sx * e.speed;
        tvy = sy * e.speed;

        if (e.charge > 0) {
          e.charge -= dt;
          if (e.charge <= 0) {
            const kind = e.attackKind;
            if (kind === 'ring') bossRing(e); else bossBurst(e);
            e.charge = 0;
            e.attackTimer = kind === 'burst' ? rand(2.25, 3.05) : rand(1.65, 2.35);
          }
        } else {
          e.attackTimer -= dt;
          if (e.attackTimer <= 0) {
            e.attackKind = (e.attackCount++ % 3 === 2) ? 'burst' : 'ring';
            e.charge = e.chargeMax = e.attackKind === 'burst' ? 0.72 : 0.62;
          }
        }

        e.summonTimer -= dt;
        if (e.summonTimer <= 0) {
          e.summonTimer = rand(7.8, 9.5);
          const totalNear = enemies.length + pendingSpawns.length + spawnQueue.length;
          if (totalNear < 28) {
            const sum = Math.min(3, 2 + Math.floor(wave / 15));
            for (let i = 0; i < sum; i++) {
              const a = e.t * 0.3 + i * (TAU / sum) + Math.random() * 0.4;
              let x = e.x + Math.cos(a) * (e.radius + 62);
              let y = e.y + Math.sin(a) * (e.radius + 62);
              if (circleHitsPillar(x, y, 14) || x < ARENA.x + 25 || x > ARENA.right - 25 || y < ARENA.y + 25 || y > ARENA.bottom - 25) {
                const pos = pickSpawnPosition();
                x = pos.x;
                y = pos.y;
              }
              spawnPendingAt(i % 2 === 0 ? 'drone' : 'gunner', x, y, 0.74);
            }
            addRing(e.x, e.y, 48, 112, 0.42, '#ff678f', 2.5);
            addFloater(e.x, e.y - e.radius - 20, 'ВЫЗОВ ПОДКРЕПЛЕНИЯ', '#ffb4c3', 13, false);
          }
        }
      }

      const accel = e.type === 'boss' ? 3.2 : 4.4;
      const k = Math.min(1, dt * accel);
      e.vx += (tvx - e.vx) * k;
      e.vy += (tvy - e.vy) * k;
      e.x += (e.vx + e.kx) * dt;
      e.y += (e.vy + e.ky) * dt;
      const damp = Math.exp(-7.5 * dt);
      e.kx *= damp;
      e.ky *= damp;
      resolveBody(e);
    }

    // Мягкое расталкивание врагов, чтобы они не слипались в одну точку.
    for (let i = 0; i < enemies.length; i++) {
      const a = enemies[i];
      if (a.dead) continue;
      for (let j = i + 1; j < enemies.length; j++) {
        const b = enemies[j];
        if (b.dead) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minD = a.radius + b.radius;
        const d2 = dx * dx + dy * dy;
        if (d2 >= minD * minD || d2 < 0.0001) continue;
        const d = Math.sqrt(d2);
        const overlap = (minD - d) * 0.5;
        const nx = dx / d;
        const ny = dy / d;
        const totalMass = a.radius * a.radius + b.radius * b.radius;
        const wa = (b.radius * b.radius) / totalMass;
        const wb = (a.radius * a.radius) / totalMass;
        a.x -= nx * overlap * wa * 1.15;
        a.y -= ny * overlap * wa * 1.15;
        b.x += nx * overlap * wb * 1.15;
        b.y += ny * overlap * wb * 1.15;
      }
    }
    for (const e of enemies) if (!e.dead) resolveBody(e);
  }

  // ─────────────────────────────────────────────────────────────
  // 11. Пули, столкновения, подбор предметов
  // ─────────────────────────────────────────────────────────────
  function damageEnemy(e, amount, opts = {}) {
    if (!e || e.dead) return;
    e.hp -= amount;
    e.flash = Math.max(e.flash, opts.crit ? 0.14 : 0.075);
    if (opts.kbX || opts.kbY) {
      const resist = e.type === 'boss' ? 0.12 : e.type === 'tank' ? 0.42 : 1;
      e.kx += (opts.kbX || 0) * resist;
      e.ky += (opts.kbY || 0) * resist;
    }
    if (opts.crit) {
      addFloater(e.x + rand(-5, 5), e.y - e.radius - 8, `${Math.round(amount)}!`, '#ffe38f', 20, true);
    }
    if (e.hp <= 0) {
      e.hp = 0;
      killEnemy(e);
    } else if (!opts.silent) {
      const now = performance.now();
      if (now - hitSfxAt > 42) {
        hitSfxAt = now;
        Sound.play('hit');
      }
    }
  }

  function maybeDrop(e) {
    const isBoss = e.type === 'boss';
    if (isBoss) {
      spawnPickup('health', e.x - 30, e.y + 14);
      spawnPickup('charge', e.x + 30, e.y + 14);
      return;
    }
    const healthChance = e.type === 'drone' ? 0.08 : e.type === 'gunner' ? 0.18 : 0.62;
    const chargeChance = e.type === 'drone' ? 0.10 : e.type === 'gunner' ? 0.17 : 0.34;
    if (player.hp < player.maxHp && Math.random() < healthChance) {
      spawnPickup('health', e.x + rand(-7, 7), e.y + rand(-5, 5));
      return;
    }
    if (Math.random() < chargeChance) {
      spawnPickup('charge', e.x + rand(-7, 7), e.y + rand(-5, 5));
    }
  }

  function spawnPickup(type, x, y) {
    if (pickups.length >= 18) pickups.shift();
    pickups.push({
      id: nextId++,
      type,
      x: clamp(x, ARENA.x + 20, ARENA.right - 20),
      y: clamp(y, ARENA.y + 20, ARENA.bottom - 20),
      vx: rand(-26, 26),
      vy: rand(-26, 26),
      t: 0,
      life: 14,
      phase: Math.random() * TAU,
      dead: false,
    });
  }

  function updatePickups(dt) {
    const p = player;
    for (const pk of pickups) {
      if (pk.dead) continue;
      pk.t += dt;
      pk.life -= dt;
      if (pk.life <= 0) { pk.dead = true; continue; }
      const dx = p.x - pk.x;
      const dy = p.y - pk.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < 150) {
        const pull = (1 - d / 150) * 620 + 120;
        pk.x += (dx / d) * pull * dt;
        pk.y += (dy / d) * pull * dt;
        if (d < 120) { pk.vx *= Math.exp(-5 * dt); pk.vy *= Math.exp(-5 * dt); }
      } else {
        pk.x += pk.vx * dt;
        pk.y += pk.vy * dt;
        pk.vx *= Math.exp(-2.4 * dt);
        pk.vy *= Math.exp(-2.4 * dt);
        if (pk.x < ARENA.x + 20 || pk.x > ARENA.right - 20) pk.vx *= -0.7;
        if (pk.y < ARENA.y + 20 || pk.y > ARENA.bottom - 20) pk.vy *= -0.7;
        pk.x = clamp(pk.x, ARENA.x + 20, ARENA.right - 20);
        pk.y = clamp(pk.y, ARENA.y + 20, ARENA.bottom - 20);
      }
      if (Math.hypot(p.x - pk.x, p.y - pk.y) < p.radius + 15) {
        pk.dead = true;
        if (pk.type === 'health') {
          const healed = Math.min(20, p.maxHp - p.hp);
          p.hp = Math.min(p.maxHp, p.hp + 20);
          addFloater(p.x, p.y - 30, healed > 0 ? `+${Math.round(healed)} HP` : 'КОРПУС ЦЕЛ', COLORS.green, 17, true);
          addRing(p.x, p.y, 8, 46, 0.26, COLORS.green, 2.5);
        } else {
          p.pulseCharge = Math.min(100, p.pulseCharge + 24);
          addFloater(p.x, p.y - 30, '+24% ЗАРЯД', COLORS.lavender, 17, true);
          addRing(p.x, p.y, 8, 46, 0.26, COLORS.lavender, 2.5);
        }
        spawnParticles(p.x, p.y, 12, {
          colors: [pk.type === 'health' ? COLORS.green : COLORS.lavender, '#ffffff'],
          speed: [60, 260], life: [0.2, 0.46], size: [1.3, 3], drag: 3.2, shape: 'spark',
        });
        Sound.play('pickup');
      }
    }
    if (pickups.length) pickups = pickups.filter((pk) => !pk.dead);
  }

  function comboMult(c = combo) {
    return 1 + Math.min(10, Math.max(0, c - 1)) * 0.05;
  }

  function killEnemy(e) {
    if (!e || e.dead) return;
    e.dead = true;
    e.hp = 0;

    combo = comboTimer > 0 ? combo + 1 : 1;
    comboTimer = 4.0;
    if (combo > bestCombo) bestCombo = combo;
    const mult = comboMult(combo);
    const gained = Math.round(e.score * mult);
    score += gained;
    if (score > best) best = score;
    kills += 1;
    waveKilled += 1;

    const big = e.type === 'tank' || e.type === 'boss';
    const boss = e.type === 'boss';
    addFloater(e.x, e.y - e.radius - 11, `+${gained}`, combo >= 3 ? '#ffd46b' : '#eafcff', combo >= 3 ? 18 : 15, false);
    spawnExplosion(e.x, e.y, e.radius, e.color, big, boss);
    shake = Math.max(shake, boss ? 25 : e.type === 'tank' ? 10.5 : e.type === 'gunner' ? 5.5 : 3.6);
    if (boss) {
      whiteFlash = Math.max(whiteFlash, 0.72);
      if (combo >= 2) combo = Math.max(1, combo);
      Sound.play('bigKill');
      bossEnemy = null;
    } else if (e.type === 'tank') {
      const now = performance.now();
      if (now - bigSfxAt > 65) { bigSfxAt = now; Sound.play('big'); }
    } else {
      const now = performance.now();
      if (now - killSfxAt > 45) { killSfxAt = now; Sound.play('kill'); }
    }

    if (combo > 0 && combo % 5 === 0) Sound.play('combo');

    if (player.lifesteal > 0 && player.hp < player.maxHp) {
      player.hp = Math.min(player.maxHp, player.hp + player.lifesteal);
      addFloater(e.x, e.y - e.radius - 31, `+${player.lifesteal} HP`, COLORS.green, 13, false);
    }

    const beforeCharge = player.pulseCharge;
    let chargeGain = player.pulseGain;
    if (e.type === 'tank') chargeGain = player.pulseGain * 1.5;
    else if (boss) chargeGain = Math.max(34, player.pulseGain * 2);
    player.pulseCharge = Math.min(100, player.pulseCharge + chargeGain);
    if (beforeCharge < 100 && player.pulseCharge >= 100) {
      addFloater(player.x, player.y - 48, 'ИМПУЛЬС ГОТОВ [Q]', '#e9c8ff', 18, true);
      addRing(player.x, player.y, 12, 70, 0.4, COLORS.lavender, 2.5);
    }

    maybeDrop(e);
  }

  function updateBullets(dt) {
    // Снаряды игрока
    for (const b of bullets) {
      if (b.dead) continue;
      b.px = b.x;
      b.py = b.y;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      if (b.life <= 0 || b.x < ARENA.x + 2 || b.x > ARENA.right - 2 || b.y < ARENA.y + 2 || b.y > ARENA.bottom - 2) {
        b.dead = true;
        continue;
      }
      const pill = circleHitsPillar(b.x, b.y, b.radius);
      if (pill) {
        b.dead = true;
        spawnHitSparks(b.x, b.y, b.color, 5, -b.vx, -b.vy);
        continue;
      }
      for (const e of enemies) {
        if (e.dead || b.hits.has(e.id)) continue;
        const dx = e.x - b.x;
        const dy = e.y - b.y;
        const rr = e.radius + b.radius;
        if (dx * dx + dy * dy > rr * rr) continue;
        b.hits.add(e.id);
        const kb = e.type === 'boss' ? 26 : e.type === 'tank' ? 75 : 155;
        damageEnemy(e, b.damage, {
          crit: b.crit,
          kbX: (b.vx / 1040) * kb,
          kbY: (b.vy / 1040) * kb,
        });
        spawnHitSparks(b.x, b.y, b.color, b.crit ? 10 : 5, -b.vx, -b.vy);
        if (b.pierce > 0) {
          b.pierce -= 1;
          b.damage *= 0.85;
        } else {
          b.dead = true;
          break;
        }
      }
    }
    if (bullets.length) bullets = bullets.filter((b) => !b.dead);

    // Вражеские снаряды
    for (const b of enemyBullets) {
      if (b.dead) continue;
      b.prevX = b.x;
      b.prevY = b.y;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      if (b.life <= 0 || b.x < ARENA.x + 2 || b.x > ARENA.right - 2 || b.y < ARENA.y + 2 || b.y > ARENA.bottom - 2) {
        b.dead = true;
        continue;
      }
      const pill = circleHitsPillar(b.x, b.y, b.radius);
      if (pill) {
        b.dead = true;
        spawnHitSparks(b.x, b.y, b.color, 4, -b.vx, -b.vy);
        continue;
      }
      if (state === 'playing' && player.invuln <= 0) {
        const dx = player.x - b.x;
        const dy = player.y - b.y;
        const rr = player.radius + b.radius - 1.5;
        if (dx * dx + dy * dy < rr * rr) {
          b.dead = true;
          spawnHitSparks(b.x, b.y, b.color, 7, -b.vx, -b.vy);
          damagePlayer(b.damage);
        }
      }
    }
    if (enemyBullets.length) enemyBullets = enemyBullets.filter((b) => !b.dead);
  }

  function resolveContacts() {
    const p = player;
    for (const e of enemies) {
      if (e.dead || e.contactCd > 0) continue;
      const dx = p.x - e.x;
      const dy = p.y - e.y;
      const rr = p.radius + e.radius - 1;
      if (dx * dx + dy * dy > rr * rr) continue;
      e.contactCd = 0.82;
      if (p.invuln <= 0) {
        const d = Math.hypot(dx, dy) || 1;
        const push = e.type === 'boss' ? 34 : e.type === 'tank' ? 27 : 16;
        let nx = dx / d;
        let ny = dy / d;
        if (!Number.isFinite(nx) || (nx === 0 && ny === 0)) { nx = -Math.cos(e.angle); ny = -Math.sin(e.angle); }
        p.x += nx * push;
        p.y += ny * push;
        resolveBody(p);
        damagePlayer(e.damage * (e.type === 'boss' ? 1 : 0.9));
        if (state !== 'playing') return;
      }
    }
  }

  // ─────────────────────────────────────────────────────────────
  // 12. Главный шаг симуляции
  // ─────────────────────────────────────────────────────────────
  function updateGame(dt) {
    runTime += dt;

    updateSpawning(dt);
    updatePlayer(dt);
    if (state !== 'playing') return;

    updateEnemies(dt);
    updateBullets(dt);
    if (state !== 'playing') return;

    resolveContacts();
    if (state !== 'playing') return;

    updatePickups(dt);
    updateEffects(dt);

    if (comboTimer > 0) {
      comboTimer -= dt;
      if (comboTimer <= 0) {
        comboTimer = 0;
        combo = 0;
      }
    }

    beatTimer -= dt;
    if (beatTimer <= 0) {
      const pattern = [55, 55, 65.41, 55, 49, 55, 73.42, 65.41];
      Sound.bass(pattern[beatIndex % pattern.length], 0.03, 0.22);
      beatTimer += 0.46;
      beatIndex += 1;
    }

    if (enemies.some((e) => e.dead)) enemies = enemies.filter((e) => !e.dead);

    const remaining = spawnQueue.length + pendingSpawns.length + enemies.length;
    if (remaining === 0) {
      if (waveClearTimer < 0) waveClearTimer = 0.78;
      else {
        waveClearTimer -= dt;
        if (waveClearTimer <= 0) {
          waveClearTimer = -1;
          onWaveCleared();
        }
      }
    } else {
      waveClearTimer = -1;
    }
  }

  function updateDying(dt) {
    deathTimer -= dt;
    updateEffects(dt);
    if (comboTimer > 0) comboTimer = Math.max(0, comboTimer - dt);
    if (deathTimer <= 0) finalizeGameOver();
  }

  // ─────────────────────────────────────────────────────────────
  // 13. Отрисовка мира
  // ─────────────────────────────────────────────────────────────
  function drawWorldBackdrop(t) {
    ctx.fillStyle = '#040812';
    ctx.fillRect(0, 0, W, H);

    const base = ctx.createLinearGradient(0, ARENA.y, 0, ARENA.bottom);
    base.addColorStop(0, '#081526');
    base.addColorStop(0.55, '#060f1d');
    base.addColorStop(1, '#050b16');
    roundRectPath(ctx, ARENA.x, ARENA.y, ARENA.w, ARENA.h, 16);
    ctx.fillStyle = base;
    ctx.fill();

    ctx.save();
    roundRectPath(ctx, ARENA.x, ARENA.y, ARENA.w, ARENA.h, 16);
    ctx.clip();

    // Сетка
    ctx.beginPath();
    for (let x = 0; x <= W; x += 64) {
      ctx.moveTo(x + 0.5, ARENA.y);
      ctx.lineTo(x + 0.5, ARENA.bottom);
    }
    for (let y = ARENA.cy % 64; y <= H; y += 64) {
      ctx.moveTo(ARENA.x, y + 0.5);
      ctx.lineTo(ARENA.right, y + 0.5);
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(82, 155, 230, 0.06)';
    ctx.stroke();

    // Узлы сетки
    ctx.fillStyle = 'rgba(123, 213, 255, 0.1)';
    for (let x = 64; x < W; x += 128) {
      for (let y = ARENA.cy % 64; y < ARENA.bottom; y += 128) {
        if (y < ARENA.y) continue;
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
    }

    // Центральная разметка арены
    ctx.save();
    ctx.translate(ARENA.cx, ARENA.cy);
    ctx.strokeStyle = 'rgba(97, 203, 255, 0.085)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 13]);
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.rotate(t * 0.08);
    ctx.strokeStyle = 'rgba(97, 203, 255, 0.15)';
    ctx.setLineDash([4, 19]);
    ctx.beginPath();
    ctx.arc(0, 0, 160, 0, TAU);
    ctx.stroke();
    ctx.restore();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(97, 203, 255, 0.075)';
    ctx.beginPath();
    ctx.moveTo(-64, 0);
    ctx.lineTo(64, 0);
    ctx.moveTo(0, -64);
    ctx.lineTo(0, 64);
    ctx.stroke();
    ctx.fillStyle = 'rgba(104, 236, 255, 0.12)';
    for (let k = 0; k < 4; k++) {
      ctx.save();
      ctx.rotate(k * Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(111, 0);
      ctx.lineTo(102, -5);
      ctx.lineTo(102, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Звёздная пыль
    for (const s of bgSpecks) {
      const a = s.alpha * (0.65 + 0.35 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(135, 210, 255, ${a.toFixed(3)})`;
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }

    // Медленные энергетические огоньки
    for (const m of ambientMotes) {
      const span = ARENA.h + 40;
      const y = ARENA.bottom + 20 - ((t * m.speed * 14 + m.phase * span) % span);
      const x = m.x + Math.sin(t * m.sway + m.phase * TAU) * 18;
      if (x < ARENA.x + 4 || x > ARENA.right - 4) continue;
      const a = m.alpha * (0.6 + 0.4 * Math.sin(t * 1.2 + m.phase * TAU));
      ctx.fillStyle = `rgba(88, 216, 255, ${a.toFixed(3)})`;
      ctx.fillRect(Math.round(x), Math.round(y), m.size, m.size * 3);
    }

    // Медленная сканирующая волна
    const sy = ARENA.y - 130 + ((t * 34) % (ARENA.h + 260));
    const scan = ctx.createLinearGradient(0, sy - 90, 0, sy + 90);
    scan.addColorStop(0, 'rgba(82, 200, 255, 0)');
    scan.addColorStop(0.5, 'rgba(82, 200, 255, 0.055)');
    scan.addColorStop(1, 'rgba(82, 200, 255, 0)');
    ctx.fillStyle = scan;
    ctx.fillRect(ARENA.x, sy - 90, ARENA.w, 180);

    ctx.restore();
  }

  function drawArenaFrame() {
    ctx.save();
    ctx.strokeStyle = 'rgba(94, 210, 255, 0.34)';
    ctx.lineWidth = 1.5;
    ctx.shadowColor = '#2bb9ff';
    ctx.shadowBlur = 13;
    roundRectPath(ctx, ARENA.x, ARENA.y, ARENA.w, ARENA.h, 16);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(104, 236, 255, 0.075)';
    ctx.lineWidth = 1;
    roundRectPath(ctx, ARENA.x + 5, ARENA.y + 5, ARENA.w - 10, ARENA.h - 10, 12);
    ctx.stroke();

    const bracket = (x, y, sx, sy) => {
      ctx.beginPath();
      ctx.moveTo(x + sx * 36, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * 36);
      ctx.strokeStyle = 'rgba(104, 236, 255, 0.75)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'square';
      ctx.shadowColor = '#45cfff';
      ctx.shadowBlur = 12;
      ctx.stroke();
    };
    bracket(ARENA.x + 6, ARENA.y + 6, 1, 1);
    bracket(ARENA.right - 6, ARENA.y + 6, -1, 1);
    bracket(ARENA.x + 6, ARENA.bottom - 6, 1, -1);
    bracket(ARENA.right - 6, ARENA.bottom - 6, -1, -1);

    ctx.shadowColor = '#ff4d8d';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#ff4d8d';
    for (const cx of [ARENA.cx]) {
      ctx.save();
      ctx.translate(cx, ARENA.y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3.2, -3.2, 6.4, 6.4);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawPillars(t) {
    for (let i = 0; i < PILLARS.length; i++) {
      const p = PILLARS[i];
      const color = PILLAR_COLORS[i];
      ctx.save();
      ctx.translate(p.x, p.y);

      const halo = ctx.createRadialGradient(0, 0, p.r * 0.45, 0, 0, p.r + 64);
      halo.addColorStop(0, 'rgba(70, 180, 255, 0.17)');
      halo.addColorStop(0.55, 'rgba(50, 140, 255, 0.055)');
      halo.addColorStop(1, 'rgba(50, 140, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, p.r + 64, 0, TAU);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, TAU);
      ctx.fillStyle = '#091526';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(106, 220, 255, 0.52)';
      ctx.shadowColor = color;
      ctx.shadowBlur = 15;
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(0, 0, p.r - 9, 0, TAU);
      ctx.fillStyle = '#0a1a2f';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(104, 196, 255, 0.2)';
      ctx.stroke();

      ctx.save();
      ctx.rotate(t * 0.18 + i * 1.37);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.shadowColor = color;
      ctx.shadowBlur = 13;
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc(0, 0, p.r - 4, k * Math.PI / 2 + 0.18, k * Math.PI / 2 + 1.28);
        ctx.stroke();
      }
      ctx.restore();

      for (let k = 0; k < 4; k++) {
        ctx.save();
        ctx.rotate(k * Math.PI / 2 + Math.PI / 4);
        ctx.fillStyle = 'rgba(104, 236, 255, 0.35)';
        ctx.fillRect(p.r - 23, -1.5, 4, 3);
        ctx.restore();
      }

      ctx.save();
      ctx.rotate(-t * 0.55 + i * 0.6);
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;
      ctx.fillStyle = 'rgba(13, 44, 70, 0.96)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -17);
      ctx.lineTo(17, 0);
      ctx.lineTo(0, 17);
      ctx.lineTo(-17, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#c8f9ff';
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(7, 0);
      ctx.lineTo(0, 7);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }
  }

  function drawPending(t) {
    for (const sp of pendingSpawns) {
      const def = ENEMY_DEFS[sp.type];
      const progress = clamp(1 - sp.t / sp.dur, 0, 1);
      const base = def.radius + 20 + (sp.type === 'boss' ? 28 : 0);
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.globalAlpha = 0.35 + 0.65 * progress;
      ctx.strokeStyle = def.color;
      ctx.shadowColor = def.color;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2;
      ctx.save();
      ctx.rotate(t * (sp.type === 'boss' ? 0.7 : 2.2) + sp.seed);
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, base, 0, TAU);
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.15 + 0.36 * progress;
      ctx.fillStyle = def.color;
      ctx.beginPath();
      ctx.arc(0, 0, base * progress, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 0.86;
      ctx.strokeStyle = def.color;
      ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (base - 7), Math.sin(a) * (base - 7));
        ctx.lineTo(Math.cos(a) * (base + 5), Math.sin(a) * (base + 5));
        ctx.stroke();
      }
      ctx.globalAlpha = 0.35 + 0.65 * progress;
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, 0, 2.2 + progress * 2.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPickups(t) {
    for (const pk of pickups) {
      const color = pk.type === 'health' ? COLORS.green : COLORS.lavender;
      const bobY = pk.y + Math.sin(t * 3 + pk.phase) * 3;
      const fade = pk.life < 3 ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 17)) : 1;
      ctx.save();
      ctx.translate(pk.x, bobY);
      ctx.globalAlpha = fade;
      ctx.rotate(Math.sin(t * 1.8 + pk.phase) * 0.12);
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;

      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = k * TAU / 8 + Math.PI / 8;
        const x = Math.cos(a) * 13;
        const y = Math.sin(a) * 13;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(6, 15, 24, 0.9)';
      ctx.fill();
      ctx.lineWidth = 1.7;
      ctx.strokeStyle = color;
      ctx.stroke();

      ctx.save();
      ctx.rotate(t * 0.9);
      ctx.globalAlpha = fade * 0.55;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, TAU);
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);

      ctx.shadowBlur = 7;
      if (pk.type === 'health') {
        ctx.fillStyle = '#deffef';
        ctx.fillRect(-6, -2, 12, 4);
        ctx.fillRect(-2, -6, 4, 12);
      } else {
        ctx.fillStyle = '#f0d4ff';
        ctx.beginPath();
        ctx.moveTo(2, -8);
        ctx.lineTo(-4, 1);
        ctx.lineTo(0, 1);
        ctx.lineTo(-2, 8);
        ctx.lineTo(5, -2);
        ctx.lineTo(1, -2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawPlayerShip(p, opts = {}) {
    const ghost = !!opts.ghost;
    const alpha = opts.alpha == null ? 1 : opts.alpha;
    const noThruster = ghost || !!opts.noThruster;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle || 0);

    if (!noThruster && (p.moving || p.dashTimer > 0)) {
      const flick = 9 + Math.sin(visualTime * 34) * 3 + rand(0, 2);
      const flame = ctx.createLinearGradient(-12, 0, -16 - flick * 2.5, 0);
      flame.addColorStop(0, 'rgba(104, 236, 255, 0.95)');
      flame.addColorStop(0.38, 'rgba(70, 180, 255, 0.55)');
      flame.addColorStop(1, 'rgba(70, 180, 255, 0)');
      ctx.fillStyle = flame;
      ctx.beginPath();
      ctx.moveTo(-12, -5.5);
      ctx.lineTo(-16 - flick * 2.5, 0);
      ctx.lineTo(-12, 5.5);
      ctx.closePath();
      ctx.fill();
    }

    ctx.shadowColor = '#42d7ff';
    ctx.shadowBlur = ghost ? 11 : 21;

    const hull = ctx.createLinearGradient(-16, 0, 25, 0);
    hull.addColorStop(0, '#0a2a42');
    hull.addColorStop(0.52, '#1b8fbb');
    hull.addColorStop(1, '#bdf7ff');
    ctx.fillStyle = hull;
    ctx.strokeStyle = '#e4fcff';
    ctx.lineWidth = 1.55;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.lineTo(7, 8.5);
    ctx.lineTo(-8, 13.5);
    ctx.lineTo(-13, 10);
    ctx.lineTo(-10, 4.2);
    ctx.lineTo(-16, 2.4);
    ctx.lineTo(-16, -2.4);
    ctx.lineTo(-10, -4.2);
    ctx.lineTo(-13, -10);
    ctx.lineTo(-8, -13.5);
    ctx.lineTo(7, -8.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#071d31';
    ctx.strokeStyle = 'rgba(134, 242, 255, 0.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(2, 4.7);
    ctx.lineTo(-7, 4.4);
    ctx.lineTo(-7, -4.4);
    ctx.lineTo(2, -4.7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Сторожевые огни на крыльях
    ctx.fillStyle = '#ff668f';
    ctx.shadowColor = '#ff4d8d';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(-7, 10.5, 1.6, 0, TAU);
    ctx.arc(-7, -10.5, 1.6, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Кабина
    ctx.fillStyle = '#6debff';
    ctx.shadowColor = '#72efff';
    ctx.shadowBlur = 11;
    ctx.beginPath();
    ctx.ellipse(4.5, 0, 4.2, 3.1, 0, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#e9fdff';
    ctx.beginPath();
    ctx.arc(5.5, -0.6, 1.3, 0, TAU);
    ctx.fill();

    // Пушка
    const recoil = (p.recoil || 0) * 4.5;
    ctx.shadowColor = '#9bf6ff';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#dffcff';
    ctx.beginPath();
    ctx.moveTo(7 - recoil, -2.7);
    ctx.lineTo(30 - recoil, -2.1);
    ctx.lineTo(32 - recoil, 0);
    ctx.lineTo(30 - recoil, 2.1);
    ctx.lineTo(7 - recoil, 2.7);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2a93ba';
    ctx.fillRect(17 - recoil, -3, 4, 6);

    ctx.restore();

    if (!ghost && p.invuln > 0) {
      ctx.save();
      ctx.translate(p.x, p.y);
      const a = 0.28 + 0.28 * Math.sin(visualTime * 23);
      ctx.globalAlpha = Math.max(0, a);
      ctx.strokeStyle = '#9df5ff';
      ctx.shadowColor = '#68ecff';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 25 + Math.sin(visualTime * 16) * 2, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawDrone(e, flash) {
    const r = e.radius;
    ctx.rotate(e.angle || 0);
    ctx.shadowColor = e.color;
    ctx.shadowBlur = 15;
    const g = ctx.createLinearGradient(-r, 0, r + 4, 0);
    g.addColorStop(0, '#891843');
    g.addColorStop(0.55, e.color);
    g.addColorStop(1, flash ? '#ffffff' : '#ffb1ca');
    ctx.fillStyle = g;
    ctx.strokeStyle = flash ? '#ffffff' : '#ffdce8';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(r + 4, 0);
    ctx.lineTo(-r * 0.65, r * 0.96);
    ctx.lineTo(-r * 0.18, 0);
    ctx.lineTo(-r * 0.65, -r * 0.96);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#36091b';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.29, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff5fa';
    ctx.beginPath();
    ctx.arc(r * 0.11, 0, Math.max(1.5, r * 0.12), 0, TAU);
    ctx.fill();
  }

  function drawGunner(e, flash) {
    const r = e.radius;
    ctx.rotate(e.angle || 0);
    ctx.shadowColor = e.color;
    ctx.shadowBlur = 12;

    for (const s of [-1, 1]) {
      ctx.fillStyle = '#6c3c12';
      ctx.strokeStyle = flash ? '#ffffff' : '#ffda9a';
      ctx.lineWidth = 1.15;
      roundRectPath(ctx, r * 0.25, s * r * 0.63 - 2.4, r * 1.02, 4.8, 1.5);
      ctx.fill();
      ctx.stroke();
    }

    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#7b3a0d');
    g.addColorStop(0.55, e.color);
    g.addColorStop(1, flash ? '#ffffff' : '#ffe3a6');
    ctx.fillStyle = g;
    ctx.strokeStyle = flash ? '#ffffff' : '#ffe9c4';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(r * 0.96, 0);
    ctx.lineTo(r * 0.55, r * 0.86);
    ctx.lineTo(-r * 0.55, r * 0.88);
    ctx.lineTo(-r * 0.9, r * 0.35);
    ctx.lineTo(-r * 0.9, -r * 0.35);
    ctx.lineTo(-r * 0.55, -r * 0.88);
    ctx.lineTo(r * 0.55, -r * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#3c2208';
    ctx.beginPath();
    ctx.arc(-r * 0.05, 0, r * 0.43, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff0be';
    ctx.shadowColor = '#ffe08b';
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.arc(r * 0.12, 0, r * 0.17, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;

    if (e.charge > 0) {
      const k = 1 - e.charge / (e.chargeMax || 0.44);
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = '#fff2bf';
      ctx.shadowColor = '#ffd36b';
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.arc(r * 1.32, 0, 2 + k * 4.6, 0, TAU);
      ctx.fill();
    }
  }

  function drawTank(e, flash) {
    const r = e.radius;
    ctx.rotate(e.t * 0.32 + e.id * 0.5);
    ctx.strokeStyle = e.color;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 6]);
    ctx.shadowColor = e.color;
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(0, 0, r + 4, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);

    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#2a1244');
    g.addColorStop(0.55, '#6e3599');
    g.addColorStop(1, flash ? '#ffffff' : '#b874ef');
    ctx.fillStyle = g;
    ctx.strokeStyle = flash ? '#ffffff' : '#e4c2ff';
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    const c = r * 0.62;
    ctx.beginPath();
    ctx.moveTo(-c, -r);
    ctx.lineTo(c, -r);
    ctx.lineTo(r, -c);
    ctx.lineTo(r, c);
    ctx.lineTo(c, r);
    ctx.lineTo(-c, r);
    ctx.lineTo(-r, c);
    ctx.lineTo(-r, -c);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(235, 205, 255, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-c + 3, -r + 7);
    ctx.lineTo(c - 3, -r + 7);
    ctx.lineTo(r - 7, -c + 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c - 3, r - 7);
    ctx.lineTo(-c + 3, r - 7);
    ctx.lineTo(-r + 7, c - 3);
    ctx.stroke();
    ctx.rotate(-(e.t * 0.32 + e.id * 0.5));
    ctx.rotate(e.angle || 0);

    for (const s of [-1, 1]) {
      ctx.fillStyle = '#3a1a55';
      ctx.strokeStyle = flash ? '#ffffff' : '#e2b8ff';
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, r * 0.18, s * r * 0.38 - 3.3, r * 0.9, 6.6, 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.shadowColor = e.color;
    ctx.shadowBlur = 13;
    ctx.fillStyle = flash ? '#ffffff' : e.color;
    ctx.strokeStyle = '#f1d7ff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(r * 0.55, 0);
    ctx.lineTo(0, r * 0.5);
    ctx.lineTo(-r * 0.5, 0);
    ctx.lineTo(0, -r * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2c113f';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.27, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff0ff';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.11, 0, TAU);
    ctx.fill();

    if (e.charge > 0) {
      const k = 1 - e.charge / (e.chargeMax || 0.62);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = '#f1d0ff';
      ctx.shadowColor = e.color;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(r * 1.18, 0, 2 + k * 5, 0, TAU);
      ctx.fill();
    }
  }

  function drawBoss(e, flash) {
    const r = e.radius;
    const glow = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.95);
    glow.addColorStop(0, 'rgba(255, 56, 93, 0.23)');
    glow.addColorStop(0.6, 'rgba(255, 56, 93, 0.07)');
    glow.addColorStop(1, 'rgba(255, 56, 93, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.95, 0, TAU);
    ctx.fill();

    ctx.save();
    ctx.rotate(e.t * 0.28);
    ctx.strokeStyle = '#ff5379';
    ctx.lineWidth = 3;
    ctx.setLineDash([18, 10]);
    ctx.shadowColor = e.color;
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(0, 0, r + 12, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.rotate(-e.t * 0.52);

    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#3c0a20');
    g.addColorStop(0.5, '#8d153b');
    g.addColorStop(1, flash ? '#ffffff' : '#ff5a7e');
    ctx.fillStyle = g;
    ctx.strokeStyle = flash ? '#ffffff' : '#ffcfda';
    ctx.lineWidth = 2.2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      const rad = i % 2 === 0 ? r + 4 : r * 0.75;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.rotate(e.t * 0.93);
    ctx.strokeStyle = 'rgba(255, 195, 209, 0.62)';
    ctx.lineWidth = 2.2;
    ctx.shadowBlur = 0;
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.6, k * TAU / 6, k * TAU / 6 + 0.5);
      ctx.stroke();
    }
    ctx.restore();

    ctx.rotate(e.angle || 0);
    ctx.fillStyle = '#210614';
    ctx.strokeStyle = '#ff9bb2';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#ff4d70';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.41, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = e.charge > 0 ? '#fff0b5' : '#ffb0c2';
    ctx.shadowColor = '#ff5a7e';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(r * 0.23, 0);
    ctx.lineTo(0, r * 0.11);
    ctx.lineTo(-r * 0.23, 0);
    ctx.lineTo(0, -r * 0.11);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffbbca';
    ctx.beginPath();
    ctx.arc(-r * 0.13, r * 0.23, 2.3, 0, TAU);
    ctx.arc(-r * 0.13, -r * 0.23, 2.3, 0, TAU);
    ctx.fill();

    if (e.charge > 0) {
      const k = 1 - e.charge / (e.chargeMax || 0.62);
      ctx.globalAlpha = 0.86;
      ctx.fillStyle = '#fff0b5';
      ctx.shadowColor = '#ffc857';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.arc(r * 0.66, 0, 3 + k * 7, 0, TAU);
      ctx.fill();
    }
  }

  function drawEnemy(e, decor = false) {
    ctx.save();
    ctx.translate(e.x, e.y);

    if (e.charge > 0 && !decor) {
      const k = clamp(1 - e.charge / (e.chargeMax || 1), 0, 1);
      ctx.save();
      ctx.globalAlpha = 0.28 + 0.52 * k;
      ctx.strokeStyle = '#ffe8ac';
      ctx.shadowColor = '#ffd070';
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius + 8 + (1 - k) * 16, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    const flash = e.flash > 0;
    if (e.type === 'drone') drawDrone(e, flash);
    else if (e.type === 'gunner') drawGunner(e, flash);
    else if (e.type === 'tank') drawTank(e, flash);
    else drawBoss(e, flash);

    if (flash && !decor) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.5, e.flash * 5);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, e.radius * 0.9, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    if (!decor && e.type !== 'boss' && e.hp < e.maxHp) {
      const w = Math.max(28, e.radius * 2.5);
      const x = e.x - w / 2;
      const y = e.y - e.radius - 12;
      ctx.save();
      ctx.fillStyle = 'rgba(3, 7, 14, 0.82)';
      ctx.fillRect(x - 1, y - 1, w + 2, 5);
      ctx.fillStyle = e.color;
      ctx.fillRect(x, y, w * clamp(e.hp / e.maxHp, 0, 1), 3);
      ctx.restore();
    }
  }

  function drawPlayerBullets() {
    for (const b of bullets) {
      if (b.dead) continue;
      const speed = Math.hypot(b.vx, b.vy) || 1;
      const nx = b.vx / speed;
      const ny = b.vy / speed;
      const tx = b.x - nx * 22;
      const ty = b.y - ny * 22;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = b.color;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 14;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = b.radius * 1.45;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius * 0.44, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawEnemyBullets() {
    for (const b of enemyBullets) {
      if (b.dead) continue;
      const speed = Math.hypot(b.vx, b.vy) || 1;
      const tx = b.x - (b.vx / speed) * 21;
      const ty = b.y - (b.vy / speed) * 21;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = b.color;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 14;
      ctx.globalAlpha = 0.8;
      ctx.lineWidth = b.radius * 1.3;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#fff5dc';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius * 0.43, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawParticles() {
    if (!particles.length && !rings.length) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (const p of particles) {
      const a = clamp(p.life / p.maxLife, 0, 1);
      ctx.globalAlpha = Math.min(1, a * 1.45);
      ctx.fillStyle = p.color;
      if (p.shape === 'spark') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.vy, p.vx));
        ctx.fillRect(-p.size * 0.8, -p.size * 0.32, p.size * 3.1, p.size * 0.66);
        ctx.restore();
      } else if (p.shape === 'square') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * a + 0.3, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    for (const r of rings) {
      const a = clamp(r.life / r.maxLife, 0, 1);
      const k = 1 - a;
      const rad = r.r0 + (r.r1 - r.r0) * (1 - Math.pow(1 - k, 2.2));
      ctx.globalAlpha = a * 0.9;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = Math.max(0.6, r.width * a);
      ctx.beginPath();
      ctx.arc(r.x, r.y, Math.max(0.1, rad), 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFloaters() {
    for (const f of floaters) {
      const a = clamp(f.life / f.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = Math.min(1, a * 2.4);
      ctx.font = `700 ${f.size}px Bahnschrift, "Arial Narrow", "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(3, 7, 14, 0.84)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  function drawReticle() {
    const p = player;
    const mx = input.mouse.x;
    const my = input.mouse.y;
    const reloading = p && p.reloading;
    const color = reloading ? COLORS.amber : '#b4f9ff';
    ctx.save();
    ctx.translate(mx, my);
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    const rr = 11.5 + Math.sin(visualTime * 4.5) * 0.9;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.22;
      ctx.beginPath();
      ctx.arc(0, 0, rr, a, a + 0.82);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, 1.9, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 0.6;
    ctx.fillRect(-0.75, -18, 1.5, 5);
    ctx.fillRect(-0.75, 13, 1.5, 5);
    ctx.fillRect(-18, -0.75, 5, 1.5);
    ctx.fillRect(13, -0.75, 5, 1.5);
    if (reloading) {
      const prog = 1 - clamp(p.reloadTimer / (p.reloadTotal || 1), 0, 1);
      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = COLORS.amber;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 21, -Math.PI / 2, -Math.PI / 2 + TAU * prog);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAfterimages() {
    for (const a of afterimages) {
      drawPlayerShip({ x: a.x, y: a.y, angle: a.angle, moving: false, dashTimer: 0, recoil: 0, invuln: 0 }, {
        ghost: true,
        alpha: clamp(a.life / a.maxLife, 0, 1) * 0.3,
      });
    }
  }

  function drawMenuScene(t) {
    ctx.save();
    ctx.translate(ARENA.cx, ARENA.cy);
    ctx.strokeStyle = 'rgba(104, 236, 255, 0.13)';
    ctx.lineWidth = 1;
    ctx.setLineDash([8, 15]);
    ctx.beginPath();
    ctx.arc(0, 0, 152, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.rotate(t * 0.11);
    ctx.strokeStyle = 'rgba(104, 236, 255, 0.2)';
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.arc(0, 0, 188, k * Math.PI / 2 + 0.25, k * Math.PI / 2 + 1.02);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    const hero = {
      x: 0, y: 0,
      angle: -0.56 + Math.sin(t * 0.6) * 0.07,
      moving: false, dashTimer: 0, recoil: 0, invuln: 0,
    };
    ctx.save();
    ctx.translate(ARENA.cx, ARENA.cy);
    ctx.scale(1.42, 1.42);
    ctx.globalAlpha = 0.97;
    drawPlayerShip(hero, { ghost: false, noThruster: true });
    ctx.restore();

    for (let i = 0; i < menuShips.length; i++) {
      const s = menuShips[i];
      const a = s.phase + t * s.speed;
      const fake = {
        x: ARENA.cx + Math.cos(a) * s.ox,
        y: ARENA.cy + Math.sin(a) * s.oy,
        type: s.type,
        radius: s.radius,
        color: s.color,
        angle: a + Math.sign(s.speed) * Math.PI / 2 + Math.sin(t * 0.7 + i) * 0.25,
        t: t + i * 1.4,
        id: i + 3,
        flash: 0,
        charge: 0,
        chargeMax: 1,
        hp: 1,
        maxHp: 1,
      };
      ctx.save();
      ctx.globalAlpha = 0.8;
      drawEnemy(fake, true);
      ctx.restore();
    }
  }

  function drawVignette() {
    if (!vignetteGrad) {
      vignetteGrad = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.96);
      vignetteGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignetteGrad.addColorStop(0.72, 'rgba(0, 0, 0, 0.16)');
      vignetteGrad.addColorStop(1, 'rgba(0, 0, 0, 0.48)');
    }
    ctx.fillStyle = vignetteGrad;
    ctx.fillRect(0, 0, W, H);
  }

  function render(dtReal) {
    visualTime += dtReal;
    if (state === 'menu') menuTime += dtReal;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    ctx.fillStyle = '#040812';
    ctx.fillRect(0, 0, W, H);

    let sx = 0;
    let sy = 0;
    if (shake > 0.15 && !reducedMotion) {
      sx = (Math.random() * 2 - 1) * shake;
      sy = (Math.random() * 2 - 1) * shake;
      ctx.save();
      ctx.translate(sx, sy);
    }

    drawWorldBackdrop(state === 'menu' ? menuTime : visualTime + 36);
    ctx.save();
    roundRectPath(ctx, ARENA.x, ARENA.y, ARENA.w, ARENA.h, 16);
    ctx.clip();

    drawPillars(visualTime);

    if (state === 'menu') {
      drawMenuScene(menuTime);
    } else {
      drawPickups(visualTime);
      drawPending(visualTime);
      drawAfterimages();
      drawPlayerBullets();
      drawEnemyBullets();

      // Крупные враги рисуются первыми, чтобы мелкие не терялись за ними.
      const sorted = enemies.slice().sort((a, b) => b.radius - a.radius);
      for (const e of sorted) {
        if (!e.dead) drawEnemy(e);
      }

      if (state !== 'dying' && player) drawPlayerShip(player);
      drawParticles();
      drawFloaters();
    }
    ctx.restore();

    if (shake > 0.15 && !reducedMotion) ctx.restore();

    drawArenaFrame();

    if (state === 'playing' || state === 'dying') {
      // Прицел не участвует в тряске экрана.
    }
    if (state === 'playing' && player) drawReticle();

    drawVignette();

    if (whiteFlash > 0) {
      ctx.save();
      ctx.globalAlpha = clamp(whiteFlash * 0.52, 0, 0.6);
      ctx.fillStyle = '#dff9ff';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    if (dom.damageFlash) dom.damageFlash.style.opacity = String(clamp(redFlash * 0.88, 0, 1));

    if (state !== 'menu') syncHud();
  }

  // ─────────────────────────────────────────────────────────────
  // 14. Синхронизация HUD с состоянием игры
  // ─────────────────────────────────────────────────────────────
  function setText(node, value) {
    if (!node) return;
    const v = String(value);
    if (node.__value !== v) {
      node.__value = v;
      node.textContent = v;
    }
  }

  function toggleClass(node, cls, on) {
    if (!node) return;
    if (node.classList.contains(cls) !== !!on) node.classList.toggle(cls, !!on);
  }

  function syncHud() {
    if (!player) return;
    setText(dom.scoreValue, padScore(score));
    setText(dom.hudBest, padScore(best));
    setText(dom.waveLabel, `ВОЛНА ${pad2(wave)}`);

    let alive = 0;
    for (const e of enemies) if (!e.dead) alive += 1;
    const remaining = spawnQueue.length + pendingSpawns.length + alive;
    setText(dom.enemyCount, `ЦЕЛЕЙ ${remaining}`);
    const totalKnown = waveKilled + remaining;
    const progress = totalKnown > 0 ? clamp(waveKilled / totalKnown, 0, 1) : 0;
    const width = `${(progress * 100).toFixed(1)}%`;
    if (dom.waveProgress.__width !== width) {
      dom.waveProgress.__width = width;
      dom.waveProgress.style.width = width;
    }

    setText(dom.hpValue, Math.ceil(player.hp));
    setText(dom.hpMax, Math.round(player.maxHp));
    const hpPct = clamp((player.hp / player.maxHp) * 100, 0, 100);
    const hpWidth = `${hpPct.toFixed(1)}%`;
    if (dom.hpFill.__width !== hpWidth) {
      dom.hpFill.__width = hpWidth;
      dom.hpFill.style.width = hpWidth;
    }
    toggleClass(dom.hpTrack, 'is-critical', hpPct <= 30);

    const dashP = player.dashMaxCd > 0 ? clamp(player.dashCd / player.dashMaxCd, 0, 1) : 0;
    if (dom.dashMask.__t !== dashP) {
      dom.dashMask.__t = dashP;
      dom.dashMask.style.transform = `scaleY(${dashP.toFixed(3)})`;
    }
    toggleClass(dom.abilityDash, 'is-ready', player.dashCd <= 0);
    toggleClass(dom.abilityDash, 'is-disabled', player.dashCd > 0);
    toggleClass(dom.abilityDash, 'is-dashing', player.dashTimer > 0);

    const charge = clamp(player.pulseCharge, 0, 100);
    const pulseP = 1 - charge / 100;
    if (dom.pulseMask.__t !== pulseP) {
      dom.pulseMask.__t = pulseP;
      dom.pulseMask.style.transform = `scaleY(${pulseP.toFixed(3)})`;
    }
    setText(dom.pulsePercent, `${Math.floor(charge)}%`);
    toggleClass(dom.abilityPulse, 'is-ready', charge >= 100);

    setText(dom.ammoNow, pad2(player.mag));
    setText(dom.ammoMax, player.magSize);
    let reloadText;
    if (player.reloading) reloadText = 'ПЕРЕЗАРЯДКА';
    else if (player.mag <= 0) reloadText = 'ПУСТО — R';
    else reloadText = 'ГОТОВ К ОГНЮ';
    setText(dom.reloadLabel, reloadText);
    toggleClass(dom.reloadLabel, 'is-reloading', player.reloading);
    toggleClass(dom.reloadLabel, 'is-empty', player.mag <= 0 && !player.reloading);

    const reloadPct = player.reloading && player.reloadTotal > 0
      ? clamp(1 - player.reloadTimer / player.reloadTotal, 0, 1)
      : 0;
    const reloadWidth = `${(reloadPct * 100).toFixed(1)}%`;
    if (dom.reloadFill.__width !== reloadWidth) {
      dom.reloadFill.__width = reloadWidth;
      dom.reloadFill.style.width = reloadWidth;
    }

    if (pipCount !== player.magSize) {
      pipCount = player.magSize;
      dom.ammoPips.textContent = '';
      for (let i = 0; i < pipCount; i++) {
        const pip = document.createElement('i');
        pip.className = 'ammo-pip';
        dom.ammoPips.appendChild(pip);
      }
      dom.ammoPips.__pips = Array.from(dom.ammoPips.children);
    }
    const pips = dom.ammoPips.__pips || [];
    const lowThreshold = Math.max(3, Math.ceil(player.magSize * 0.25));
    const low = player.mag <= lowThreshold;
    for (let i = 0; i < pips.length; i++) {
      const active = i < player.mag;
      toggleClass(pips[i], 'is-loaded', active);
      toggleClass(pips[i], 'is-low', active && low);
    }

    if (combo >= 2) {
      dom.combo.classList.remove('is-hidden');
      setText(dom.comboValue, `×${combo}`);
      setText(dom.comboBonus, `+${Math.round((comboMult(combo) - 1) * 100)}% к очкам`);
    } else {
      dom.combo.classList.add('is-hidden');
    }

    if (bossEnemy && !bossEnemy.dead) {
      dom.bossBar.classList.remove('is-hidden');
      const bp = clamp(bossEnemy.hp / bossEnemy.maxHp, 0, 1);
      const bossWidth = `${(bp * 100).toFixed(1)}%`;
      if (dom.bossFill.__width !== bossWidth) {
        dom.bossFill.__width = bossWidth;
        dom.bossFill.style.width = bossWidth;
      }
      setText(dom.bossHpText, `${Math.ceil(bp * 100)}%`);
    } else {
      dom.bossBar.classList.add('is-hidden');
    }

    toggleClass(dom.waveBanner, 'is-visible', state === 'playing' && waveIntro > 0.12);
  }

  // ─────────────────────────────────────────────────────────────
  // 15. Главный цикл, инициализация, отладочный API
  // ─────────────────────────────────────────────────────────────
  function frame(now) {
    const realDt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;

    if (state === 'playing') {
      accumulator += realDt;
      let steps = 0;
      while (accumulator >= STEP && steps < 8) {
        updateGame(STEP);
        accumulator -= STEP;
        steps += 1;
        if (state !== 'playing') { accumulator = 0; break; }
      }
      if (steps >= 8) accumulator = 0;
    } else if (state === 'dying') {
      accumulator = 0;
      updateDying(realDt);
    } else {
      accumulator = 0;
    }

    render(realDt);
    requestAnimationFrame(frame);
  }

  // Горячие клавиши, ведущие себя как кнопки, уже навешены в секции 6.
  // Инициализация стартового состояния
  resizeStage();
  resetRun();
  state = 'menu';
  updateBestUI();
  updateSoundUI();
  dom.hud.classList.add('is-hidden');
  dom.hud.setAttribute('aria-hidden', 'true');
  
  viewport.classList.remove('is-playing');
  lastFrame = performance.now();
  requestAnimationFrame(frame);

  window.addEventListener('beforeunload', () => {
    if (score > bestAtRunStart) saveBest();
  });

  // Небольшой публичный API для тестирования и отладки из консоли браузера.
  window.__neonSiege = {
    getState() {
      return {
        state,
        wave,
        score,
        best,
        kills,
        waveKilled,
        combo,
        comboMult: comboMult(combo),
        runTime,
        hp: player ? player.hp : 0,
        maxHp: player ? player.maxHp : 0,
        mag: player ? player.mag : 0,
        magSize: player ? player.magSize : 0,
        reloading: player ? player.reloading : false,
        pulseCharge: player ? Math.round(player.pulseCharge) : 0,
        dashCd: player ? player.dashCd : 0,
        invuln: player ? player.invuln : 0,
        enemies: enemies.filter((e) => !e.dead).length,
        pending: pendingSpawns.length,
        spawnQueue: spawnQueue.length,
        enemyBullets: enemyBullets.length,
        bullets: bullets.length,
        boss: bossEnemy && !bossEnemy.dead ? { hp: Math.round(bossEnemy.hp), maxHp: bossEnemy.maxHp } : null,
        upgrades: { ...upgradeLevels },
        upgradeChoices: upgradeChoices.map((u) => u.id),
        player: player ? { x: Math.round(player.x), y: Math.round(player.y), angle: player.angle } : null,
        stats: player ? {
          damage: +player.damage.toFixed(2),
          fireRate: +player.fireRate.toFixed(2),
          multishot: player.multishot,
          pierce: player.pierce,
          critChance: +player.critChance.toFixed(2),
          speed: +player.speed.toFixed(1),
          dashMaxCd: +player.dashMaxCd.toFixed(2),
          reloadTime: +player.reloadTime.toFixed(2),
          lifesteal: player.lifesteal,
        } : null,
        muted: Sound.muted,
        screen: !dom.screenMenu.classList.contains('is-hidden') ? 'menu'
          : !dom.screenPause.classList.contains('is-hidden') ? 'pause'
            : !dom.screenUpgrade.classList.contains('is-hidden') ? 'upgrade'
              : !dom.screenGameOver.classList.contains('is-hidden') ? 'gameover' : 'none',
      };
    },
    start() { startGame(); },
    pause() { if (state === 'playing') togglePause(); },
    resume() { if (state === 'paused') togglePause(); },
    choose(index) { chooseUpgrade(Number(index)); },
    menu() { returnToMenu(); },
    toggleSound,
    debug: {
      god(on = true) { debugGod = !!on; },
      setMouse(x, y) { input.mouse.x = x; input.mouse.y = y; input.mouse.active = true; },
      setFiring(on) { input.firing = !!on; },
      keys(list = []) { input.keys.clear(); for (const k of list) input.keys.add(k); },
      enemies() {
        return enemies.filter((e) => !e.dead).map((e) => ({
          id: e.id, type: e.type, x: e.x, y: e.y, hp: e.hp, maxHp: e.maxHp, radius: e.radius,
          charge: e.charge, chargeMax: e.chargeMax, contactCd: e.contactCd, vx: e.vx, vy: e.vy,
        }));
      },
      pending() { return pendingSpawns.map((p) => ({ type: p.type, x: p.x, y: p.y, t: p.t })); },
      enemyBullets() {
        return enemyBullets.filter((b) => !b.dead).map((b) => ({ x: b.x, y: b.y, vx: b.vx, vy: b.vy, radius: b.radius }));
      },
      pickups() {
        return pickups.filter((p) => !p.dead).map((p) => ({ type: p.type, x: p.x, y: p.y }));
      },
      damagePlayer(amount) { damagePlayer(Number(amount) || 0); },
      killPlayer() {
        if (state !== 'playing' || !player) return;
        debugGod = false;
        player.invuln = 0;
        player.hp = 0;
        triggerDeath();
      },
      killAll() {
        if (state !== 'playing') return;
        waveIntro = 0;
        spawnQueue.length = 0;
        pendingSpawns.length = 0;
        for (const e of enemies.slice()) killEnemy(e);
        enemyBullets.length = 0;
        enemies = enemies.filter((e) => !e.dead);
        waveClearTimer = 0.06;
      },
    },
  };

  installGamePad({active:()=>state==='playing',groups:{
    primaryPad:{Fire:'Огонь',Space:'Рывок'},secondPad:{KeyQ:'Импульс',KeyR:'Зарядить'},topPad:{KeyP:'Ⅱ'}
  },press(k,on){if(k==='Fire'){autoFire=on;return true}}});
  if(navigator.maxTouchPoints){
    document.querySelector('.brief-card').innerHTML='<h2>Как играть</h2><p>Двигайся кругом слева.</p><p>Удерживай «Огонь» для стрельбы по ближайшей цели. Для ручного прицела коснись врага на поле.</p><p>Используй «Рывок» и «Импульс», когда накопится заряд.</p>';
    document.querySelector('.enter-hint').textContent='Для широкого обзора поверни телефон'
  }
})();
