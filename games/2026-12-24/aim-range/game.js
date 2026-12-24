/* =========================================================================
   AIM RANGE — браузерная CS2-стилистика на чистом JavaScript.
   Три режима: AWP FLICK · DEAGLE ONE-TAP · FLASH ENTRY.
   Никаких библиотек и сети: всё рисуется на <canvas> и звучит через WebAudio.
   ========================================================================= */

'use strict';

const W = 1280;
const H = 720;
const TAU = Math.PI * 2;

const TOTAL_TARGETS = 20;
const TOTAL_FLASH_ROUNDS = 10;
const FLASH_ENEMIES = 3;
const FLASH_FLIGHT_MS = 850;
const FLASH_POP_MS = 720;
const STUN_MS = 3000;
const RECORD_KEY = 'aimRangeJS.records.v1';

const MODES = {
  awp: {
    id: 'awp',
    num: '01',
    short: 'AWP',
    kicker: 'СНАЙПЕРКА',
    title: 'AWP FLICK',
    hudTitle: 'AWP // FLICK',
    hudSub: 'СНАЙПЕРСКАЯ СЕРИЯ',
    eyebrow: 'РЕЖИМ 01 · СНАЙПЕРКА',
    lead: 'Одна цель — один выстрел. Переводи прицел от цели к цели быстрым фликом и жми ЛКМ.',
    bullets: ['<b>20 целей</b>', '<b>1 выстрел</b> на цель', 'Хедшот — <b>бонус +50</b>'],
    note: 'Мышь — прицел · ЛКМ — выстрел · R — заново · 1 / 2 / 3 — режимы',
    cta: 'Начать серию',
    missionTag: '20 целей',
    missionTitle: 'AWP FLICK',
    missionText: '20 целей появляются по одной. На каждую — только один выстрел. Любое попадание в бота — зачёт, попадание в голову даёт больше очков.',
    tips: [
      'Перед выстрелом останови прицел: микро-движение мыши в момент клика уводит пулю.',
      'Старайся попадать в голову — это бонус к очкам и отдельный счётчик.',
      'Сначала точность, потом скорость. Флик должен быть одним уверенным движением.'
    ],
    statLabels: ['Счёт', 'Точность', 'Серия', 'Реакция'],
    keyHints: '<span class="hint"><kbd>ЛКМ</kbd> выстрел</span><span class="hint"><kbd>R</kbd> заново</span><span class="hint"><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> режим</span>'
  },
  deagle: {
    id: 'deagle',
    num: '02',
    short: 'DEAGLE',
    kicker: 'ПИСТОЛЕТ',
    title: 'DEAGLE ONE-TAP',
    hudTitle: 'DEAGLE // ONE-TAP',
    hudSub: 'ТОЛЬКО В ГОЛОВУ',
    eyebrow: 'РЕЖИМ 02 · DEAGLE',
    lead: 'Только один выстрел и только в голову. Дай прицелу успокоиться после каждого выстрела.',
    bullets: ['<b>20 целей</b>', '<b>1 выстрел</b> на цель', 'Только <b>хедшот</b>'],
    note: 'Мышь — прицел · ЛКМ — выстрел · R — заново · 1 / 2 / 3 — режимы',
    cta: 'Начать серию',
    missionTag: '20 целей',
    missionTitle: 'DEAGLE ONE-TAP',
    missionText: '20 целей появляются по одной. Один выстрел на цель. Засчитывается только точное попадание в голову — попадание в тело или мимо цель не закрывает.',
    tips: [
      'Целься в центр головы. Выстрел в тело — это промах, даже если бот пошатнулся.',
      'После выстрела подожди: прицел Deagle восстанавливается не сразу.',
      'Перед кликом отпусти A и D — в движении Deagle мажет.'
    ],
    statLabels: ['Счёт', 'Точность', 'Серия', 'Реакция'],
    keyHints: '<span class="hint"><kbd>ЛКМ</kbd> выстрел</span><span class="hint"><kbd>R</kbd> заново</span><span class="hint"><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> режим</span>'
  },
  flash: {
    id: 'flash',
    num: '03',
    short: 'FLASH',
    kicker: 'ФЛЕШКА → ЗАХОД',
    title: 'FLASH ENTRY',
    hudTitle: 'FLASH // ENTRY',
    hudSub: 'БРОСОК · ОСЛЕПИТЬ · ЗАЙТИ',
    eyebrow: 'РЕЖИМ 03 · ФЛЕШБАНГ',
    lead: 'Бросай флешку, жди хлопка, выходи из-за укрытия и снимай трёх ослеплённых ботов из Deagle.',
    bullets: ['<b>10 попыток</b>', 'ЛКМ или <b>ПРОБЕЛ</b> — бросок', 'После хлопка — <b>3 хедшота</b>'],
    note: 'Мышь — прицел · ЛКМ — бросок и огонь · ПРОБЕЛ — бросок · R — заново',
    cta: 'Начать тренировку',
    missionTag: '10 входов',
    missionTitle: 'FLASH ENTRY',
    missionText: '10 попыток. Бросок флешки → вспышка → у ботов есть 3 секунды слепоты. Успей снять всех троих выстрелами в голову, пока они не пришли в себя.',
    tips: [
      'После броска жди хлопка. До него боты ещё не ослеплены.',
      'Стреляй в голову: только хедшот выключает бота.',
      'Сначала целься в ближайшего — на трёх хватает трёх быстрых, но точных кликов.'
    ],
    statLabels: ['Входы', 'Точность', 'Ср. вход', 'Серия'],
    keyHints: '<span class="hint"><kbd>ЛКМ</kbd> / <kbd>ПРОБЕЛ</kbd> бросок</span><span class="hint"><kbd>ЛКМ</kbd> огонь</span><span class="hint"><kbd>R</kbd> заново</span><span class="hint"><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> режим</span>'
  }
};
if (navigator.maxTouchPoints) {
  for (const [id,m] of Object.entries(MODES)) {
    m.lead = id === 'flash' ? 'Коснись поля для броска. Затем попади по трём целям.' : 'Касайся мишеней. На каждую цель даётся один выстрел.';
    m.note = 'Для крупного прицела поверни телефон горизонтально';
    m.keyHints = '<span class="hint">Касание — '+(id === 'flash' ? 'бросок и огонь' : 'выстрел')+'</span>';
  }
}


const MODE_ORDER = ['awp', 'deagle', 'flash'];

const FONT = '"Bahnschrift", "Segoe UI", "Arial Narrow", sans-serif';

// Где могут стоять боты в режиме флешки (координаты — голова).
const FLASH_SPOTS = [
  { x: 420, y: 272 }, { x: 615, y: 214 }, { x: 806, y: 300 }, { x: 984, y: 222 },
  { x: 1114, y: 340 }, { x: 538, y: 424 }, { x: 756, y: 436 }, { x: 1002, y: 448 },
  { x: 884, y: 170 }, { x: 372, y: 420 }
];

const FLASH_PATH = {
  start: { x: 1174, y: 648 },
  control: { x: 890, y: 10 },
  end: { x: 806, y: 238 }
};

// -------------------------------------------------------------------------
//  Маленькие математические помощники
// -------------------------------------------------------------------------
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function rand(a, b) { return a + Math.random() * (b - a); }
function easeOutCubic(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
function easeOutBack(t) {
  t = clamp(t, 0, 1);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
function pctText(v) { return Math.round(v * 100) + '%'; }
function pad2(n) { return String(n).padStart(2, '0'); }

function roundRect(g, x, y, w, h, r) {
  const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.arcTo(x + w, y, x + w, y + rr, rr);
  g.lineTo(x + w, y + h - rr);
  g.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  g.lineTo(x + rr, y + h);
  g.arcTo(x, y + h, x, y + h - rr, rr);
  g.lineTo(x, y + rr);
  g.arcTo(x, y, x + rr, y, rr);
  g.closePath();
}

function quadPoint(t) {
  const u = 1 - t;
  return {
    x: u * u * FLASH_PATH.start.x + 2 * u * t * FLASH_PATH.control.x + t * t * FLASH_PATH.end.x,
    y: u * u * FLASH_PATH.start.y + 2 * u * t * FLASH_PATH.control.y + t * t * FLASH_PATH.end.y
  };
}

// -------------------------------------------------------------------------
//  Звук: короткие синтезированные эффекты (WebAudio, без файлов)
// -------------------------------------------------------------------------
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.noiseBuf = null;
  }

  ensure() {
    if (!this.enabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.ctx) {
        this.ctx = new AC();
        const sr = this.ctx.sampleRate;
        const len = Math.floor(sr * 0.7);
        this.noiseBuf = this.ctx.createBuffer(1, len, sr);
        const data = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch (err) {
      this.ctx = null;
    }
  }

  tone(freq, slide, dur, type, gainValue, when = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const t = this.ctx.currentTime + when;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch (err) { /* звук не должен ломать игру */ }
  }

  noise(dur, gainValue, freq, q = 0.8, type = 'lowpass', when = 0) {
    if (!this.enabled || !this.ctx || !this.noiseBuf) return;
    try {
      const t = this.ctx.currentTime + when;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const filt = this.ctx.createBiquadFilter();
      filt.type = type;
      filt.frequency.setValueAtTime(freq, t);
      filt.Q.value = q;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filt).connect(gain).connect(this.ctx.destination);
      src.start(t);
      src.stop(t + dur + 0.03);
    } catch (err) { /* ignore */ }
  }

  shot(kind) {
    if (!this.enabled || !this.ctx) return;
    if (kind === 'awp') {
      this.noise(0.3, 0.32, 900, 0.5, 'lowpass');
      this.tone(112, 34, 0.3, 'sine', 0.34);
      this.tone(58, 32, 0.36, 'triangle', 0.18);
    } else {
      this.noise(0.14, 0.27, 1800, 0.55, 'highpass');
      this.tone(175, 48, 0.16, 'square', 0.12);
      this.tone(82, 40, 0.23, 'sine', 0.25);
    }
  }

  hit(head) {
    if (!this.enabled || !this.ctx) return;
    this.tone(head ? 900 : 700, head ? 1400 : 920, 0.07, 'sine', 0.11, 0.02);
    if (head) this.tone(1480, 1880, 0.06, 'sine', 0.075, 0.06);
  }

  miss() {
    this.tone(190, 110, 0.09, 'square', 0.045, 0.01);
  }

  flashPop() {
    if (!this.enabled || !this.ctx) return;
    this.noise(0.45, 0.42, 700, 0.5, 'lowpass');
    this.tone(410, 58, 0.5, 'sine', 0.3);
    this.tone(1900, 1500, 0.75, 'sine', 0.035, 0.08);
  }

  throwSound() {
    this.noise(0.22, 0.08, 1500, 0.6, 'bandpass');
  }

  ready() {
    this.tone(520, 660, 0.08, 'sine', 0.045);
  }

  win() {
    if (!this.enabled || !this.ctx) return;
    this.tone(660, 660, 0.12, 'sine', 0.09, 0.02);
    this.tone(880, 880, 0.16, 'sine', 0.09, 0.1);
  }

  fail() {
    this.tone(240, 120, 0.22, 'sawtooth', 0.055);
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) this.ensure();
    return this.enabled;
  }
}

// -------------------------------------------------------------------------
//  Запуск (после загрузки разметки)
// -------------------------------------------------------------------------
function boot() {
  const $ = (id) => document.getElementById(id);
  const canvas = $('arena');
  const g = canvas.getContext('2d');
  const overlay = $('overlay');
  const modeTabs = $('modeTabs');
  const soundBtn = $('soundBtn');
  const statLabels = [0, 1, 2, 3].map((i) => $('statLabel' + i));
  const statValues = [0, 1, 2, 3].map((i) => $('statValue' + i));
  const sessionChip = $('sessionChip');
  const sessionChipText = $('sessionChipText');
  const bestEls = { awp: $('bestAwp'), deagle: $('bestDeagle'), flash: $('bestFlash') };

  const sound = new SoundFX();

  // ------------------------------ состояние ------------------------------
  const state = {
    mode: 'awp',
    phase: 'idle',             // idle | playing | summary
    now: performance.now(),
    aim: { x: W * 0.58, y: H * 0.45 },
    pointerSeen: false,
    stats: createStats('awp'),
    target: null,
    lastTargetPos: null,
    nextActionAt: 0,
    flash: createFlashState(),
    particles: [],
    rings: [],
    floaters: [],
    shake: 0,
    bloom: 0,
    hitMarkerUntil: 0,
    embers: [],
    records: loadRecords()
  };

  const background = buildBackground();
  for (let i = 0; i < 26; i++) {
    state.embers.push({
      x: rand(0, W),
      y: rand(180, H),
      vy: rand(7, 25),
      phase: rand(0, TAU),
      size: rand(0.8, 2.2),
      alpha: rand(0.08, 0.36)
    });
  }

  function createStats(mode) {
    return {
      mode,
      attempts: 0, shots: 0, hits: 0, heads: 0, bodyHits: 0, misses: 0,
      score: 0, streak: 0, bestStreak: 0, reactSum: 0, reactCount: 0,
      rounds: 0, entries: 0, flashShots: 0, flashHits: 0,
      clearSum: 0, clearCount: 0
    };
  }

  function createFlashState() {
    return {
      stage: 'none',        // none | ready | flying | stunned | result
      stageStart: 0,
      popAt: 0,
      stunStart: 0,
      stunUntil: 0,
      resultUntil: 0,
      bangAt: -1e9,
      roundSuccess: false,
      targets: [],
      round: 0
    };
  }

  function loadRecords() {
    const empty = { awp: 0, deagle: 0, flash: 0 };
    try {
      const raw = localStorage.getItem(RECORD_KEY);
      if (!raw) return empty;
      const obj = JSON.parse(raw);
      return {
        awp: Math.max(0, Number(obj && obj.awp) || 0),
        deagle: Math.max(0, Number(obj && obj.deagle) || 0),
        flash: Math.max(0, Number(obj && obj.flash) || 0)
      };
    } catch (err) {
      return empty;
    }
  }

  function saveRecords() {
    try { localStorage.setItem(RECORD_KEY, JSON.stringify(state.records)); } catch (err) { /* file:// может запретить хранилище */ }
  }

  // ------------------------------ интерфейс ------------------------------
  function updateBestUI() {
    const r = state.records;
    bestEls.awp.textContent = r.awp > 0 ? r.awp.toLocaleString('ru-RU') + ' очк.' : '—';
    bestEls.deagle.textContent = r.deagle > 0 ? r.deagle + ' / ' + TOTAL_TARGETS : '—';
    bestEls.flash.textContent = r.flash > 0 ? r.flash + ' / ' + TOTAL_FLASH_ROUNDS : '—';
    document.querySelectorAll('.best-row').forEach((row) => {
      row.classList.toggle('is-current', row.dataset.bestMode === state.mode);
    });
  }

  function updateModeUI() {
    const m = MODES[state.mode];
    document.body.dataset.mode = state.mode;
    modeTabs.querySelectorAll('.mode-tab').forEach((tab) => {
      const active = tab.dataset.mode === state.mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    $('statsModeTag').textContent = m.short;
    $('missionTag').textContent = m.missionTag;
    $('missionTitle').textContent = m.missionTitle;
    $('missionText').textContent = m.missionText;
    $('missionTips').innerHTML = m.tips.map((t) => '<li>' + t + '</li>').join('');
    $('keyHints').innerHTML = m.keyHints;
    for (let i = 0; i < 4; i++) statLabels[i].textContent = m.statLabels[i];
    updateBestUI();
  }

  function updateSessionChip() {
    sessionChip.classList.remove('is-live', 'is-done');
    if (state.phase === 'playing') {
      sessionChip.classList.add('is-live');
      sessionChipText.textContent = 'СЕРИЯ ИДЁТ';
    } else if (state.phase === 'summary') {
      sessionChip.classList.add('is-done');
      sessionChipText.textContent = 'СЕРИЯ ЗАВЕРШЕНА';
    } else {
      sessionChipText.textContent = 'ГОТОВО К СТАРТУ';
    }
  }

  function updateStatsUI() {
    const mode = state.mode;
    const s = state.stats;
    let v;
    if (mode === 'flash') {
      v = [
        `${s.entries} / ${s.rounds}`,
        s.flashShots > 0 ? pctText(s.flashHits / s.flashShots) : '—',
        s.clearCount > 0 ? (s.clearSum / s.clearCount).toFixed(2) + ' с' : '—',
        String(s.streak)
      ];
    } else {
      v = [
        s.score.toLocaleString('ru-RU'),
        s.shots > 0 ? pctText(s.hits / s.shots) : '—',
        String(s.streak),
        s.reactCount > 0 ? (s.reactSum / s.reactCount).toFixed(2) + ' с' : '—'
      ];
    }
    for (let i = 0; i < 4; i++) statValues[i].textContent = v[i];
  }

  function showIdleOverlay() {
    const m = MODES[state.mode];
    overlay.innerHTML = `
      <div class="overlay-card">
        <div class="eyebrow">${m.eyebrow}</div>
        <h2>${m.title}</h2>
        <p class="lead">${m.lead}</p>
        <ul class="brief-list">${m.bullets.map((b) => '<li>' + b + '</li>').join('')}</ul>
        <button class="btn-primary" type="button" data-action="start">${m.cta} <span class="arrow">→</span></button>
        <p class="ov-note">${m.note}</p>
      </div>`;
    overlay.hidden = false;
  }

  function recordsMetric(mode, s) {
    if (mode === 'awp') return s.score;
    if (mode === 'deagle') return s.heads;
    return s.entries;
  }

  function buildSummary() {
    const mode = state.mode;
    const s = state.stats;
    const avgReact = s.reactCount > 0 ? (s.reactSum / s.reactCount).toFixed(2) + ' с' : '—';
    const avgClear = s.clearCount > 0 ? (s.clearSum / s.clearCount).toFixed(2) + ' с' : '—';
    let primary, primaryLabel, cells, quote;

    if (mode === 'awp') {
      const acc = s.hits / TOTAL_TARGETS;
      primary = `${s.hits} / ${TOTAL_TARGETS}`;
      primaryLabel = 'попаданий';
      cells = [
        ['В голову', String(s.heads)],
        ['Точность', pctText(acc)],
        ['Ср. реакция', avgReact],
        ['Счёт', s.score.toLocaleString('ru-RU')]
      ];
      quote = acc >= 0.85 ? 'Снайперский глаз. Ещё чуть быстрее — и это твой уровень.'
        : acc >= 0.65 ? 'Хорошая серия. Поработай над последним сантиметром флика.'
        : 'Не спеши. Сначала точность — скорость придёт следом.';
    } else if (mode === 'deagle') {
      const acc = s.heads / TOTAL_TARGETS;
      primary = `${s.heads} / ${TOTAL_TARGETS}`;
      primaryLabel = 'one-tap в голову';
      cells = [
        ['В голову', String(s.heads)],
        ['Точность', pctText(acc)],
        ['Ср. реакция', avgReact],
        ['Счёт', s.score.toLocaleString('ru-RU')]
      ];
      quote = acc >= 0.7 ? 'Один выстрел — одна голова. Отличная дисциплина.'
        : acc >= 0.5 ? 'Уверенно. Не жми ЛКМ второй раз — дай Deagle успокоиться.'
        : 'Не спеши. Целься в центр головы и не стреляй в движении.';
    } else {
      primary = `${s.entries} / ${TOTAL_FLASH_ROUNDS}`;
      primaryLabel = 'успешных входов';
      const acc = s.flashShots > 0 ? s.flashHits / s.flashShots : 0;
      cells = [
        ['В цель', `${s.flashHits} / ${s.flashShots}`],
        ['Точность', s.flashShots > 0 ? pctText(acc) : '—'],
        ['Ср. вход', avgClear],
        ['Серия', String(s.bestStreak)]
      ];
      quote = s.entries >= 8 ? 'Вход отработан. Флешка, хлопок, заход — всё по делу.'
        : s.entries >= 5 ? 'Хорошая работа. Главное — не выходи до хлопка.'
        : 'Пробуй ещё: бросок, хлопок, затем три быстрых хедшота.';
    }

    const metric = recordsMetric(mode, s);
    let isRecord = false;
    if (metric > state.records[mode]) {
      state.records[mode] = metric;
      isRecord = true;
      saveRecords();
    }

    return { mode, primary, primaryLabel, cells, quote, isRecord };
  }

  function showSummaryOverlay(summary) {
    const m = MODES[summary.mode];
    const recordText = summary.isRecord
      ? '<b>Новый личный рекорд!</b>'
      : 'Лучший результат: <b>' + recordTextFor(summary.mode) + '</b>';
    overlay.innerHTML = `
      <div class="overlay-card">
        <div class="result-top">${summary.isRecord ? '<span class="record-badge">★ новый рекорд</span>' : '<div class="eyebrow">' + m.eyebrow + ' · серия завершена</div>'}</div>
        <h2 style="display:none">${m.title}</h2>
        <div class="result-big">${summary.primary}<small>${summary.primaryLabel}</small></div>
        <p class="result-quote">${summary.quote}</p>
        <div class="result-grid">
          ${summary.cells.map(([label, value]) => '<div class="result-cell"><span>' + label + '</span><strong>' + value + '</strong></div>').join('')}
        </div>
        <div class="record-line">${recordText}</div>
        <button class="btn-primary" type="button" data-action="restart">Ещё раз <span class="arrow">→</span></button>
        <p class="ov-note">R — повторить серию · выбери другой режим сверху</p>
      </div>`;
    overlay.hidden = false;
  }

  function recordTextFor(mode) {
    const r = state.records;
    if (mode === 'awp') return (r.awp > 0 ? r.awp.toLocaleString('ru-RU') + ' очк.' : '—');
    if (mode === 'deagle') return (r.deagle > 0 ? r.deagle + ' / ' + TOTAL_TARGETS : '—');
    return (r.flash > 0 ? r.flash + ' / ' + TOTAL_FLASH_ROUNDS : '—');
  }

  function hideOverlay() {
    overlay.hidden = true;
    overlay.innerHTML = '';
  }

  // ------------------------------ режимы ------------------------------
  function setMode(mode) {
    if (!MODES[mode]) return;
    state.mode = mode;
    state.phase = 'idle';
    state.stats = createStats(mode);
    state.target = null;
    state.lastTargetPos = null;
    state.nextActionAt = 0;
    state.flash = createFlashState();
    state.particles = [];
    state.rings = [];
    state.floaters = [];
    state.shake = 0;
    state.bloom = 0;
    state.hitMarkerUntil = 0;
    updateModeUI();
    updateStatsUI();
    updateSessionChip();
    showIdleOverlay();
  }

  function startSession() {
    const now = performance.now();
    state.now = now;
    state.phase = 'playing';
    state.stats = createStats(state.mode);
    state.particles = [];
    state.rings = [];
    state.floaters = [];
    state.shake = 0;
    state.bloom = 0;
    state.hitMarkerUntil = 0;
    state.target = null;
    state.lastTargetPos = null;
    state.nextActionAt = 0;
    state.flash = createFlashState();
    sound.ensure();
    if (state.mode === 'flash') {
      prepareFlashRound(now);
    } else {
      spawnTarget(now);
    }
    hideOverlay();
    updateStatsUI();
    updateSessionChip();
  }

  function finishSession() {
    state.phase = 'summary';
    state.target = null;
    if (state.flash) state.flash.targets = [];
    const summary = buildSummary();
    updateBestUI();
    updateStatsUI();
    updateSessionChip();
    showSummaryOverlay(summary);
  }

  // ------------------------------ цели AWP / Deagle ------------------------------
  function spawnTarget(now) {
    const prev = state.lastTargetPos;
    let best = null;
    let bestDist = -1;
    for (let i = 0; i < 50; i++) {
      const cand = { x: rand(168, 1112), y: rand(205, 430) };
      const d = prev ? Math.hypot(cand.x - prev.x, cand.y - prev.y) : 999;
      if (d > bestDist) { bestDist = d; best = cand; }
      if (d >= 330) { best = cand; break; }
    }
    const target = {
      x: best.x,
      y: best.y,
      headR: state.mode === 'awp' ? 31 : 28,
      spawnAt: now,
      alive: true,
      serial: state.stats.attempts + 1
    };
    state.stats.attempts += 1;
    state.target = target;
    state.lastTargetPos = { x: target.x, y: target.y };
    state.rings.push({ x: target.x, y: target.y, r0: target.headR + 8, r1: target.headR + 46, life: 0.32, maxLife: 0.32, color: '#ffb65e', width: 2.5 });
    updateStatsUI();
  }

  function hitTest(t, x, y) {
    const d = Math.hypot(x - t.x, y - t.y);
    if (d <= t.headR) return 'head';
    const dy = y - t.y;
    if (dy >= 32 && dy <= 164) {
      const k = (dy - 32) / (164 - 32);
      const half = lerp(33, 86, k);
      if (Math.abs(x - t.x) <= half) return 'body';
    }
    return null;
  }

  function shootTarget(x, y, now) {
    const t = state.target;
    if (!t || state.phase !== 'playing' || state.mode === 'flash') return;

    const s = state.stats;
    const isAWP = state.mode === 'awp';
    state.target = null;
    s.shots += 1;
    state.bloom = 1;
    const zone = hitTest(t, x, y);
    const head = zone === 'head';
    const hit = isAWP ? zone !== null : head;

    sound.shot(isAWP ? 'awp' : 'deagle');

    if (hit) {
      s.hits += 1;
      if (head) s.heads += 1;
      s.streak += 1;
      if (s.streak > s.bestStreak) s.bestStreak = s.streak;
      let pts = isAWP ? (head ? 150 : 100) : 150;
      pts += Math.min(10, s.streak - 1) * 10;
      s.score += pts;
      const rt = Math.max(0, (now - t.spawnAt) / 1000);
      s.reactSum += rt;
      s.reactCount += 1;

      state.shake = Math.max(state.shake, isAWP ? 11 : 7);
      state.hitMarkerUntil = now + 220;
      const col = head ? '#ffd27a' : '#ffc36b';
      spawnBurst(t.x, t.y, col, head ? 24 : 16);
      state.rings.push({ x: t.x, y: t.y, r0: t.headR, r1: t.headR + (head ? 76 : 58), life: 0.34, maxLife: 0.34, color: '#ffd27a', width: 3 });
      const word = isAWP
        ? (head ? 'ХЕДШОТ  +' + pts : 'ПОПАДАНИЕ  +' + pts)
        : 'ONE-TAP  +' + pts;
      addFloater(t.x, t.y - t.headR - 18, word, col, head ? 24 : 21);
      sound.hit(head);
    } else {
      s.streak = 0;
      if (zone === 'body') s.bodyHits += 1; else s.misses += 1;
      state.shake = Math.max(state.shake, 2.8);
      state.bloom = 1;
      const word = zone === 'body' ? 'ТЕЛО — НЕ ГОЛОВА' : 'МИМО';
      addFloater(x, y - 26, word, zone === 'body' ? '#ffb45e' : '#ff7a6a', 22);
      state.rings.push({ x, y, r0: 12, r1: 46, life: 0.28, maxLife: 0.28, color: '#ff7a6a', width: 2 });
      sound.miss();
    }

    const done = s.attempts >= TOTAL_TARGETS;
    state.nextActionAt = now + (done ? 640 : (hit ? 300 : 420));
    updateStatsUI();
  }

  // ------------------------------ флешка ------------------------------
  function prepareFlashRound(now) {
    const f = state.flash;
    f.stage = 'ready';
    f.stageStart = now;
    f.popAt = 0;
    f.stunStart = 0;
    f.stunUntil = 0;
    f.resultUntil = 0;
    f.roundSuccess = false;
    f.targets = [];
    state.stats.rounds += 1;
    f.round = state.stats.rounds;
    sound.ready();
    updateStatsUI();
  }

  function throwFlash(now) {
    if (state.phase !== 'playing' || state.mode !== 'flash') return;
    const f = state.flash;
    if (f.stage !== 'ready') return;
    f.stage = 'flying';
    f.stageStart = now;
    f.popAt = now + FLASH_FLIGHT_MS;
    sound.throwSound();
  }

  function makeFlashTargets(now) {
    const spots = FLASH_SPOTS.slice();
    for (let i = spots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = spots[i]; spots[i] = spots[j]; spots[j] = tmp;
    }
    const chosen = [];
    for (const p of spots) {
      if (chosen.every((c) => Math.hypot(c.x - p.x, c.y - p.y) >= 150)) {
        chosen.push(p);
        if (chosen.length === FLASH_ENEMIES) break;
      }
    }
    for (const p of spots) {
      if (chosen.length >= FLASH_ENEMIES) break;
      if (!chosen.includes(p)) chosen.push(p);
    }
    return chosen.slice(0, FLASH_ENEMIES).map((p, i) => ({
      x: p.x, y: p.y, headR: 30, spawnAt: now, alive: true, deadAt: 0, id: i
    }));
  }

  function popFlash(now) {
    const f = state.flash;
    f.stage = 'stunned';
    f.stunStart = now;
    f.stunUntil = now + STUN_MS;
    f.bangAt = now;
    f.targets = makeFlashTargets(now);
    state.shake = Math.max(state.shake, 14);
    sound.flashPop();
    state.rings.push({ x: FLASH_PATH.end.x, y: FLASH_PATH.end.y, r0: 20, r1: 390, life: 0.5, maxLife: 0.5, color: '#fff0c8', width: 5 });
    updateStatsUI();
  }

  function flashShoot(x, y, now) {
    const f = state.flash;
    if (state.phase !== 'playing' || state.mode !== 'flash' || f.stage !== 'stunned') return;
    const s = state.stats;
    s.flashShots += 1;
    state.bloom = 1;
    sound.shot('deagle');

    let headTarget = null;
    let bodyTarget = null;
    for (const t of f.targets) {
      if (!t.alive) continue;
      const zone = hitTest(t, x, y);
      if (zone === 'head') { headTarget = t; break; }
      if (zone === 'body') bodyTarget = t;
    }

    if (headTarget) {
      const t = headTarget;
      t.alive = false;
      t.deadAt = now;
      s.flashHits += 1;
      s.hits += 1;
      s.heads += 1;
      s.streak += 1;
      if (s.streak > s.bestStreak) s.bestStreak = s.streak;
      s.score += 150 + Math.min(10, s.streak - 1) * 10;
      state.shake = Math.max(state.shake, 6);
      state.hitMarkerUntil = now + 200;
      spawnBurst(t.x, t.y, '#ffd27a', 20);
      state.rings.push({ x: t.x, y: t.y, r0: t.headR, r1: t.headR + 66, life: 0.3, maxLife: 0.3, color: '#ffd27a', width: 3 });
      addFloater(t.x, t.y - t.headR - 16, 'ХЕДШОТ', '#ffd27a', 22);
      sound.hit(true);
      if (f.targets.every((q) => !q.alive)) resolveFlashRound(true, now);
    } else {
      s.streak = 0;
      if (bodyTarget) {
        s.bodyHits += 1;
        addFloater(x, y - 24, 'ТЕЛО', '#ffb45e', 20);
      } else {
        s.misses += 1;
        addFloater(x, y - 24, 'МИМО', '#ff7a6a', 20);
      }
      state.rings.push({ x, y, r0: 10, r1: 40, life: 0.25, maxLife: 0.25, color: '#ff7a6a', width: 2 });
      sound.miss();
    }
    updateStatsUI();
  }

  function resolveFlashRound(success, now) {
    const f = state.flash;
    if (f.stage !== 'stunned') return;
    const s = state.stats;
    f.stage = 'result';
    f.roundSuccess = success;
    f.resultUntil = now + 1200;
    if (success) {
      const clear = Math.max(0, (now - f.stunStart) / 1000);
      s.entries += 1;
      s.clearSum += clear;
      s.clearCount += 1;
      sound.win();
    } else {
      s.streak = 0;
      sound.fail();
    }
    updateStatsUI();
  }

  function updateFlash(now) {
    const f = state.flash;
    if (f.stage === 'flying' && now >= f.popAt) popFlash(now);
    if (state.phase !== 'playing') return;
    if (state.flash.stage === 'stunned' && now >= state.flash.stunUntil) resolveFlashRound(false, now);
    if (state.flash.stage === 'result' && now >= state.flash.resultUntil) {
      if (state.stats.rounds >= TOTAL_FLASH_ROUNDS) finishSession();
      else prepareFlashRound(now);
    }
  }

  // ------------------------------ эффекты ------------------------------
  function spawnBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const sp = rand(70, 390);
      const life = rand(0.3, 0.72);
      state.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 60,
        life, maxLife: life,
        size: rand(2, 5),
        color: Math.random() < 0.35 ? '#fff2d4' : color
      });
    }
  }

  function addFloater(x, y, text, color, size) {
    state.floaters.push({ x, y, text, color, size: size || 22, life: 0.9, maxLife: 0.9 });
  }

  // ------------------------------ ввод ------------------------------
  function pointerToWorld(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (W / r.width),
      y: (e.clientY - r.top) * (H / r.height)
    };
  }

  function setAimFromClient(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    state.aim.x = clamp((clientX - r.left) * (W / r.width), 0, W);
    state.aim.y = clamp((clientY - r.top) * (H / r.height), 0, H);
    state.pointerSeen = true;
  }

  canvas.addEventListener('pointermove', (e) => {
    const p = pointerToWorld(e);
    state.aim.x = clamp(p.x, 0, W);
    state.aim.y = clamp(p.y, 0, H);
    state.pointerSeen = true;
  });

  canvas.addEventListener('pointerenter', () => { state.pointerSeen = true; });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    sound.ensure();
    const p = pointerToWorld(e);
    state.aim.x = clamp(p.x, 0, W);
    state.aim.y = clamp(p.y, 0, H);
    state.pointerSeen = true;
    if (state.phase !== 'playing') return;
    const now = performance.now();
    if (state.mode === 'flash') {
      if (state.flash.stage === 'ready') throwFlash(now);
      else if (state.flash.stage === 'stunned') flashShoot(p.x, p.y, now);
    } else if (state.target) {
      shootTarget(p.x, p.y, now);
    }
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  overlay.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    if (btn.dataset.action === 'start' || btn.dataset.action === 'restart') {
      sound.ensure();
      startSession();
      if (typeof e.clientX === 'number') setAimFromClient(e.clientX, e.clientY);
      btn.blur();
    }
  });

  modeTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.mode-tab');
    if (!tab) return;
    setMode(tab.dataset.mode);
  });

  soundBtn.addEventListener('click', () => {
    const on = sound.toggle();
    soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    soundBtn.textContent = on ? 'Звук: вкл' : 'Звук: выкл';
  });

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const key = e.key.toLowerCase();

    if (e.code === 'Space') {
      e.preventDefault();
      sound.ensure();
      if (state.phase === 'idle' || state.phase === 'summary') { startSession(); return; }
      if (state.phase === 'playing' && state.mode === 'flash' && state.flash.stage === 'ready') throwFlash(performance.now());
      return;
    }
    if (key === '1') { setMode('awp'); return; }
    if (key === '2') { setMode('deagle'); return; }
    if (key === '3') { setMode('flash'); return; }
    if (key === 'r') { sound.ensure(); startSession(); return; }
    if (key === 'm') { const on = sound.toggle(); soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); soundBtn.textContent = on ? 'Звук: вкл' : 'Звук: выкл'; }
  });

  // ------------------------------ фон ------------------------------
  function buildBackground() {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const b = c.getContext('2d');
    const HZ = 392;

    // небо
    const sky = b.createLinearGradient(0, 0, 0, HZ + 30);
    sky.addColorStop(0, '#03101a');
    sky.addColorStop(0.45, '#082333');
    sky.addColorStop(0.8, '#1b3b45');
    sky.addColorStop(1, '#6d563b');
    b.fillStyle = sky;
    b.fillRect(0, 0, W, HZ + 30);

    // тёплое зарево у горизонта
    const glow = b.createRadialGradient(880, HZ - 26, 10, 880, HZ - 26, 640);
    glow.addColorStop(0, 'rgba(255, 190, 110, 0.78)');
    glow.addColorStop(0.18, 'rgba(255, 136, 53, 0.42)');
    glow.addColorStop(0.5, 'rgba(255, 110, 40, 0.12)');
    glow.addColorStop(1, 'rgba(255, 100, 40, 0)');
    b.fillStyle = glow;
    b.fillRect(0, 0, W, HZ + 90);

    // солнце за горизонтом
    const sun = b.createRadialGradient(880, HZ - 42, 4, 880, HZ - 42, 110);
    sun.addColorStop(0, 'rgba(255, 243, 206, 0.98)');
    sun.addColorStop(0.46, 'rgba(255, 195, 116, 0.92)');
    sun.addColorStop(0.8, 'rgba(255, 147, 64, 0.35)');
    sun.addColorStop(1, 'rgba(255, 147, 64, 0)');
    b.fillStyle = sun;
    b.beginPath(); b.arc(880, HZ - 42, 110, 0, TAU); b.fill();

    // дальний индустриальный силуэт
    b.fillStyle = '#06121a';
    b.beginPath();
    b.moveTo(0, HZ);
    b.lineTo(0, HZ - 116); b.lineTo(66, HZ - 116); b.lineTo(66, HZ - 158);
    b.lineTo(136, HZ - 158); b.lineTo(136, HZ - 88); b.lineTo(208, HZ - 88);
    b.lineTo(208, HZ - 134); b.lineTo(286, HZ - 134); b.lineTo(286, HZ - 54);
    b.lineTo(342, HZ - 54); b.lineTo(342, HZ - 92); b.lineTo(398, HZ - 92);
    b.lineTo(398, HZ); b.closePath(); b.fill();
    b.beginPath();
    b.moveTo(742, HZ); b.lineTo(742, HZ - 64); b.lineTo(806, HZ - 64);
    b.lineTo(806, HZ - 132); b.lineTo(858, HZ - 132); b.lineTo(858, HZ - 70);
    b.lineTo(996, HZ - 70); b.lineTo(996, HZ - 122); b.lineTo(1060, HZ - 122);
    b.lineTo(1060, HZ - 70); b.lineTo(1168, HZ - 70); b.lineTo(1168, HZ - 166);
    b.lineTo(1244, HZ - 166); b.lineTo(1244, HZ - 48); b.lineTo(W, HZ - 48);
    b.lineTo(W, HZ); b.closePath(); b.fill();
    // огоньки окон
    const windows = [[80, HZ - 122, 9, 4], [104, HZ - 122, 9, 4], [226, HZ - 104, 8, 4], [832, HZ - 106, 8, 4], [1120, HZ - 128, 10, 4], [1146, HZ - 128, 10, 4], [1180, HZ - 88, 8, 4], [1218, HZ - 94, 8, 4], [544, HZ - 62, 22, 4], [604, HZ - 58, 16, 4]];
    for (const [x, y, w, h] of windows) {
      b.fillStyle = 'rgba(255, 168, 82, 0.55)';
      b.fillRect(x, y, w, h);
    }

    // пол
    const floor = b.createLinearGradient(0, HZ, 0, H);
    floor.addColorStop(0, '#162a31');
    floor.addColorStop(0.28, '#0c1a22');
    floor.addColorStop(1, '#04090d');
    b.fillStyle = floor;
    b.fillRect(0, HZ, W, H - HZ);

    // перспективная сетка
    b.save();
    b.beginPath(); b.rect(0, HZ, W, H - HZ); b.clip();
    for (let i = -14; i <= 14; i++) {
      const bx = 640 + i * 138;
      b.beginPath();
      b.moveTo(640 + (bx - 640) * 0.10, HZ);
      b.lineTo(bx + (bx - 640) * 1.05, H);
      b.strokeStyle = i % 4 === 0 ? 'rgba(255, 172, 86, 0.11)' : 'rgba(94, 200, 210, 0.075)';
      b.lineWidth = 1;
      b.stroke();
    }
    for (let i = 1; i <= 9; i++) {
      const t = i / 9;
      const y = HZ + Math.pow(t, 2.15) * (H - HZ);
      b.beginPath(); b.moveTo(0, y); b.lineTo(W, y);
      b.strokeStyle = 'rgba(255, 185, 105, ' + (0.035 + t * 0.065).toFixed(3) + ')';
      b.lineWidth = 1 + t;
      b.stroke();
    }
    b.restore();

    // линия горизонта
    b.strokeStyle = 'rgba(255, 196, 118, 0.46)';
    b.lineWidth = 1.5;
    b.beginPath(); b.moveTo(0, HZ + 0.5); b.lineTo(W, HZ + 0.5); b.stroke();
    b.fillStyle = 'rgba(255, 185, 100, 0.06)';
    b.fillRect(0, HZ, W, 3);

    // боковые световые опоры
    const post = (x) => {
      const lg = b.createLinearGradient(0, 70, 0, HZ);
      lg.addColorStop(0, 'rgba(6, 16, 24, 0.0)');
      lg.addColorStop(0.35, 'rgba(6, 16, 24, 0.85)');
      lg.addColorStop(1, 'rgba(6, 16, 24, 0.95)');
      b.fillStyle = lg;
      b.fillRect(x, 68, 20, HZ - 68);
      b.fillStyle = 'rgba(255, 177, 86, 0.45)';
      b.fillRect(x + 18, 88, 2, HZ - 105);
    };
    post(56); post(1198);

    // слабые технические надписи на дальнем плане
    b.save();
    b.font = '600 12px ' + FONT;
    b.fillStyle = 'rgba(155, 215, 225, 0.22)';
    b.fillText('TRAINING RANGE  //  SECTOR 07', 48, HZ - 24);
    b.textAlign = 'right';
    b.fillText('AIM RANGE · JS EDITION', W - 48, HZ - 24);
    b.restore();

    // диагональные блики
    b.save();
    b.globalCompositeOperation = 'lighter';
    const beam = b.createLinearGradient(1020, 0, 740, 420);
    beam.addColorStop(0, 'rgba(255, 185, 100, 0.10)');
    beam.addColorStop(1, 'rgba(255, 185, 100, 0)');
    b.fillStyle = beam;
    b.beginPath(); b.moveTo(1010, 0); b.lineTo(1210, 0); b.lineTo(780, HZ); b.lineTo(620, HZ); b.closePath(); b.fill();
    b.restore();

    // угольная виньетка
    const vignette = b.createRadialGradient(W / 2, H * 0.46, W * 0.25, W / 2, H * 0.46, W * 0.72);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.62)');
    b.fillStyle = vignette;
    b.fillRect(0, 0, W, H);

    return c;
  }

  // ------------------------------ рисование целей ------------------------------
  function drawTarget(t, now, stunned) {
    const age = now - t.spawnAt;
    const p = clamp(age / 170, 0, 1);
    const scale = 0.7 + 0.3 * easeOutBack(p);
    const r = t.headR;

    g.save();
    g.translate(t.x, t.y);
    g.globalAlpha = clamp(p * 1.6, 0, 1);
    g.scale(scale, scale);

    // тёплое свечение позади
    const halo = g.createRadialGradient(0, 46, 4, 0, 50, r * 4.7);
    halo.addColorStop(0, 'rgba(255, 162, 72, 0.18)');
    halo.addColorStop(0.5, 'rgba(255, 145, 55, 0.07)');
    halo.addColorStop(1, 'rgba(255, 145, 55, 0)');
    g.fillStyle = halo;
    g.beginPath(); g.arc(0, 50, r * 4.7, 0, TAU); g.fill();

    // тень под фигурой
    g.save();
    g.shadowColor = 'rgba(0,0,0,0.5)';
    g.shadowBlur = 26;
    g.shadowOffsetY = 16;
    // корпус-манекен
    const body = g.createLinearGradient(0, 30, 0, 164);
    body.addColorStop(0, '#456274');
    body.addColorStop(0.45, '#263f50');
    body.addColorStop(1, '#0d1c26');
    g.beginPath();
    g.moveTo(-86, 164);
    g.lineTo(-86, 104);
    g.quadraticCurveTo(-86, 60, -42, 44);
    g.lineTo(-24, 30);
    g.lineTo(24, 30);
    g.lineTo(42, 44);
    g.quadraticCurveTo(86, 60, 86, 104);
    g.lineTo(86, 164);
    g.closePath();
    g.fillStyle = body;
    g.fill();
    g.restore();

    // контур корпуса и плечевые пластины
    g.lineWidth = 2;
    g.strokeStyle = 'rgba(255, 190, 111, 0.48)';
    g.stroke();
    g.beginPath();
    g.moveTo(-62, 94);
    g.quadraticCurveTo(-38, 74, -18, 72);
    g.moveTo(62, 94);
    g.quadraticCurveTo(38, 74, 18, 72);
    g.strokeStyle = 'rgba(170, 215, 230, 0.17)';
    g.lineWidth = 3;
    g.stroke();

    // эмблема на груди
    g.save();
    g.translate(0, 116);
    g.rotate(Math.PI / 4);
    g.fillStyle = 'rgba(255, 165, 68, 0.11)';
    g.strokeStyle = 'rgba(255, 181, 92, 0.5)';
    g.lineWidth = 1.7;
    g.fillRect(-9, -9, 18, 18);
    g.strokeRect(-9, -9, 18, 18);
    g.restore();

    // шея
    g.fillStyle = '#122430';
    g.fillRect(-13, r - 8, 26, 26);

    // голова
    g.beginPath();
    g.arc(0, 0, r + 8, 0, TAU);
    g.strokeStyle = 'rgba(255, 190, 100, 0.24)';
    g.lineWidth = 3;
    g.stroke();

    const headGrad = g.createRadialGradient(-r * 0.34, -r * 0.4, r * 0.06, 0, 0, r * 1.16);
    headGrad.addColorStop(0, '#fff2d3');
    headGrad.addColorStop(0.28, '#ffc35f');
    headGrad.addColorStop(0.68, '#ff8d27');
    headGrad.addColorStop(1, '#9f370b');
    g.beginPath();
    g.arc(0, 0, r, 0, TAU);
    g.fillStyle = headGrad;
    g.fill();
    g.lineWidth = 2.6;
    g.strokeStyle = 'rgba(255, 236, 194, 0.94)';
    g.stroke();

    // блик и центральная точка
    g.beginPath();
    g.ellipse(-r * 0.28, -r * 0.42, r * 0.34, r * 0.19, -0.55, 0, TAU);
    g.fillStyle = 'rgba(255, 250, 225, 0.34)';
    g.fill();
    g.beginPath();
    g.arc(0, 0, Math.max(3, r * 0.12), 0, TAU);
    g.fillStyle = 'rgba(52, 22, 6, 0.62)';
    g.fill();
    g.beginPath();
    g.arc(0, 0, Math.max(1.4, r * 0.05), 0, TAU);
    g.fillStyle = 'rgba(255, 247, 223, 0.95)';
    g.fill();

    // «звёздочки» над головой у ослеплённого бота
    if (stunned) {
      for (let i = 0; i < 3; i++) {
        const a = now * 0.006 + i * TAU / 3;
        const sx = Math.cos(a) * (r + 19);
        const sy = Math.sin(a) * (r + 19);
        g.beginPath();
        g.arc(sx, sy, 4.2, 0, TAU);
        g.fillStyle = 'rgba(255, 237, 155, 0.95)';
        g.fill();
      }
    }

    g.restore();
  }

  // ------------------------------ флеш-сцена ------------------------------
  function drawFlashCover(now) {
    const f = state.flash;
    if (f.stage === 'none' || f.stage === 'ready' || f.stage === 'flying') {
      drawCoverPanel(0, now, f.stage === 'ready' || f.stage === 'flying');
    } else {
      const age = now - f.stunStart;
      const k = clamp(age / 190, 0, 1);
      if (k < 1) drawCoverPanel(easeOutCubic(k), now, false);
    }
  }

  function drawCoverPanel(openK, now, showLabel) {
    g.save();
    g.translate(openK * 890, 0);
    const x0 = 664;
    const w = 1300;
    const grad = g.createLinearGradient(x0, 0, x0 + w, 0);
    grad.addColorStop(0, 'rgba(8, 20, 28, 0.98)');
    grad.addColorStop(0.5, 'rgba(12, 28, 38, 0.985)');
    grad.addColorStop(1, 'rgba(6, 16, 23, 0.99)');
    g.beginPath();
    g.moveTo(x0 + 42, 0);
    g.lineTo(x0 + w, 0);
    g.lineTo(x0 + w, H);
    g.lineTo(x0, H);
    g.closePath();
    g.fillStyle = grad;
    g.fill();

    // диагональные технические полосы на стене
    g.save();
    g.beginPath();
    g.moveTo(x0 + 42, 0); g.lineTo(x0 + w, 0); g.lineTo(x0 + w, H); g.lineTo(x0, H); g.closePath();
    g.clip();
    g.globalAlpha = 0.16;
    for (let i = -2; i < 24; i++) {
      const sx = x0 + 80 + i * 86;
      g.beginPath();
      g.moveTo(sx, 0);
      g.lineTo(sx + 44, 0);
      g.lineTo(sx - 120, H);
      g.lineTo(sx - 164, H);
      g.closePath();
      g.fillStyle = i % 3 === 0 ? 'rgba(255, 175, 80, 0.28)' : 'rgba(80, 140, 155, 0.2)';
      g.fill();
    }
    g.restore();

    // светящаяся кромка укрытия
    g.strokeStyle = 'rgba(255, 178, 86, 0.56)';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(x0 + 42, 0); g.lineTo(x0, H); g.stroke();
    g.strokeStyle = 'rgba(100, 210, 220, 0.14)';
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(x0 + 62, 0); g.lineTo(x0 + 20, H); g.stroke();

    if (showLabel) {
      g.save();
      g.translate(x0 + 310, H * 0.48);
      g.textAlign = 'center';
      g.fillStyle = 'rgba(255, 191, 104, 0.76)';
      g.font = '700 34px ' + FONT;
      g.fillText('ЗА УКРЫТИЕМ', 0, 0);
      g.fillStyle = 'rgba(164, 196, 208, 0.5)';
      g.font = '600 14px ' + FONT;
      g.fillText('БРОСОК  ·  ХЛОПОК  ·  ЗАХОД', 0, 32);
      g.restore();
    }
    g.restore();
  }

  function drawGrenadeFlight(now) {
    const f = state.flash;
    if (f.stage !== 'flying') return;
    const p = clamp((now - f.stageStart) / FLASH_FLIGHT_MS, 0, 1);
    const e = easeOutCubic(p);
    // след
    g.save();
    g.lineCap = 'round';
    for (let i = 0; i < 11; i++) {
      const a = Math.max(0, e - i * 0.035);
      const b = Math.max(0, e - (i + 1) * 0.035);
      if (a <= 0) break;
      const pa = quadPoint(a), pb = quadPoint(b);
      g.beginPath(); g.moveTo(pa.x, pa.y); g.lineTo(pb.x, pb.y);
      g.strokeStyle = 'rgba(255, 191, 96, ' + (0.52 * (1 - i / 11)).toFixed(3) + ')';
      g.lineWidth = Math.max(1, 5 - i * 0.35);
      g.stroke();
    }
    const q = quadPoint(e);
    const gl = g.createRadialGradient(q.x, q.y, 1, q.x, q.y, 28);
    gl.addColorStop(0, 'rgba(255, 244, 205, 0.95)');
    gl.addColorStop(0.3, 'rgba(255, 181, 85, 0.6)');
    gl.addColorStop(1, 'rgba(255, 150, 50, 0)');
    g.fillStyle = gl;
    g.beginPath(); g.arc(q.x, q.y, 28, 0, TAU); g.fill();
    g.beginPath(); g.arc(q.x, q.y, 8, 0, TAU);
    g.fillStyle = '#ffd68e'; g.fill();
    g.strokeStyle = 'rgba(90, 40, 10, 0.8)'; g.lineWidth = 2; g.stroke();
    g.restore();
  }

  function drawWhiteFlash(now) {
    const f = state.flash;
    if (!f || f.bangAt < 0) return;
    const age = now - f.bangAt;
    if (age < 0 || age > FLASH_POP_MS) return;
    const k = age / FLASH_POP_MS;
    const alpha = Math.pow(1 - k, 2.3);
    g.save();
    g.fillStyle = 'rgba(255, 250, 238, ' + alpha.toFixed(4) + ')';
    g.fillRect(0, 0, W, H);
    if (k < 0.5) {
      const rg = g.createRadialGradient(FLASH_PATH.end.x, FLASH_PATH.end.y, 4, FLASH_PATH.end.x, FLASH_PATH.end.y, 120 + k * 900);
      rg.addColorStop(0, 'rgba(255, 240, 190, ' + (0.85 * (1 - k * 2)).toFixed(3) + ')');
      rg.addColorStop(1, 'rgba(255, 190, 100, 0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, W, H);
    }
    g.restore();
  }

  // ------------------------------ HUD и прицел ------------------------------
  function drawHud(now) {
    const m = MODES[state.mode];
    const s = state.stats;
    g.save();
    g.textBaseline = 'alphabetic';

    // верхний левый штамп режима
    g.textAlign = 'left';
    g.font = '700 20px ' + FONT;
    g.fillStyle = 'rgba(255, 186, 96, 0.95)';
    g.fillText(m.hudTitle, 30, 40);
    g.font = '600 11px ' + FONT;
    g.fillStyle = 'rgba(193, 216, 228, 0.55)';
    g.fillText(m.hudSub, 31, 59);

    // верхний правый счётчик
    g.textAlign = 'right';
    if (state.mode === 'flash') {
      g.font = '700 24px ' + FONT;
      g.fillStyle = 'rgba(247, 251, 255, 0.94)';
      g.fillText('РАУНД ' + pad2(Math.min(s.rounds, TOTAL_FLASH_ROUNDS)) + ' / ' + TOTAL_FLASH_ROUNDS, W - 30, 43);
    } else {
      g.font = '700 24px ' + FONT;
      g.fillStyle = 'rgba(247, 251, 255, 0.94)';
      g.fillText('ЦЕЛЬ ' + pad2(Math.min(s.attempts, TOTAL_TARGETS)) + ' / ' + TOTAL_TARGETS, W - 30, 43);
    }

    if (state.mode !== 'flash') {
      // серия
      if (s.streak >= 2) {
        const text = 'СЕРИЯ × ' + s.streak;
        g.font = '700 15px ' + FONT;
        const tw = g.measureText(text).width;
        const pw = tw + 30;
        roundRect(g, W / 2 - pw / 2, 20, pw, 32, 16);
        g.fillStyle = 'rgba(9, 20, 28, 0.66)';
        g.fill();
        g.strokeStyle = 'rgba(255, 184, 94, 0.5)';
        g.lineWidth = 1;
        g.stroke();
        g.textAlign = 'center';
        g.fillStyle = '#ffc36b';
        g.fillText(text, W / 2, 42);
      }
    } else {
      drawFlashHud(now);
    }
    g.restore();
  }

  function drawFlashHud(now) {
    const f = state.flash;
    g.save();
    g.textAlign = 'center';
    if (f.stage === 'stunned') {
      const remain = Math.max(0, (f.stunUntil - now) / 1000);
      g.font = '700 15px ' + FONT;
      g.fillStyle = 'rgba(255, 233, 186, 0.95)';
      g.fillText('ОСЛЕПЛЕНИЕ  ' + remain.toFixed(1) + ' с', W / 2, 31);
      const bw = 360, bh = 8, bx = W / 2 - bw / 2, by = 40;
      roundRect(g, bx, by, bw, bh, 4);
      g.fillStyle = 'rgba(5, 14, 20, 0.72)';
      g.fill();
      const frac = clamp((f.stunUntil - now) / STUN_MS, 0, 1);
      if (frac > 0.01) {
        roundRect(g, bx, by, bw * frac, bh, 4);
        g.fillStyle = frac > 0.33 ? '#ffbc5e' : '#ff7664';
        g.fill();
      }
    } else if (f.stage === 'ready') {
      const a = 0.72 + 0.28 * Math.sin(now * 0.006);
      g.font = '700 19px ' + FONT;
      g.fillStyle = 'rgba(255, 209, 131, ' + a.toFixed(3) + ')';
      g.fillText('ЛКМ / ПРОБЕЛ — БРОСОК ФЛЕШКИ', W / 2, 47);
    } else if (f.stage === 'flying') {
      g.font = '700 17px ' + FONT;
      g.fillStyle = 'rgba(255, 211, 140, 0.8)';
      g.fillText('ФЛЕШКА В ПОЛЁТЕ…', W / 2, 47);
    } else if (f.stage === 'result') {
      const success = f.roundSuccess;
      const age = now - f.stageStart;
      const k = clamp(age / 1100, 0, 1);
      const title = success ? 'ЗАЧЁТ' : 'НЕ УСПЕЛ';
      const color = success ? '#a5f5a9' : '#ff8b77';
      g.save();
      g.globalAlpha = Math.min(1, age / 80);
      g.font = '700 78px ' + FONT;
      g.textBaseline = 'middle';
      g.shadowColor = 'rgba(0,0,0,0.55)';
      g.shadowBlur = 22;
      g.fillStyle = color;
      g.fillText(title, W / 2, H * 0.44);
      g.shadowBlur = 0;
      g.font = '600 19px ' + FONT;
      g.fillStyle = 'rgba(235, 242, 246, 0.85)';
      g.fillText(success ? 'ВСЕ ТРОЕ СНЯТЫ · ВХОД ЗАКРЫТ' : 'БОТЫ ОЧНУЛИСЬ', W / 2, H * 0.44 + 58);
      g.restore();
    }
    g.restore();
  }

  function drawReticle(now) {
    const x = state.aim.x;
    const y = state.aim.y;
    const isAWP = state.mode === 'awp';
    g.save();
    g.lineCap = 'round';

    if (isAWP) {
      // оптика
      g.save();
      g.strokeStyle = 'rgba(0,0,0,0.62)';
      g.lineWidth = 6;
      g.beginPath(); g.arc(x, y, 118, 0, TAU); g.stroke();
      g.strokeStyle = 'rgba(255, 196, 105, 0.82)';
      g.lineWidth = 1.6;
      g.beginPath(); g.arc(x, y, 118, 0, TAU); g.stroke();
      g.strokeStyle = 'rgba(255, 196, 105, 0.16)';
      g.lineWidth = 1;
      g.beginPath(); g.arc(x, y, 130, 0, TAU); g.stroke();
      g.restore();

      const gap = 15;
      const len = 300;
      const lines = [
        [x - gap, y, x - len, y], [x + gap, y, x + len, y],
        [x, y - gap, x, y - len], [x, y + gap, x, y + len]
      ];
      for (const [x1, y1, x2, y2] of lines) {
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
        g.strokeStyle = 'rgba(0, 0, 0, 0.62)'; g.lineWidth = 4; g.stroke();
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
        g.strokeStyle = 'rgba(255, 203, 122, 0.95)'; g.lineWidth = 1.5; g.stroke();
      }
      // мил-точки
      for (let d = 34; d <= 250; d += 36) {
        g.fillStyle = 'rgba(255, 203, 122, 0.8)';
        g.beginPath(); g.arc(x - d, y, 1.7, 0, TAU); g.fill();
        g.beginPath(); g.arc(x + d, y, 1.7, 0, TAU); g.fill();
      }
      g.beginPath(); g.arc(x, y, 2.2, 0, TAU);
      g.fillStyle = '#ffe6b3'; g.fill();
    } else {
      const bloom = state.bloom;
      const gap = 7 + bloom * 19;
      const len = 9;
      const color = state.mode === 'flash' ? '#ffe6a6' : '#8df7b4';
      const segs = [
        [x - gap - len, y, x - gap, y], [x + gap, y, x + gap + len, y],
        [x, y - gap - len, x, y - gap], [x, y + gap, x, y + gap + len]
      ];
      for (const [x1, y1, x2, y2] of segs) {
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
        g.strokeStyle = 'rgba(0, 0, 0, 0.72)'; g.lineWidth = 5; g.stroke();
        g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
        g.strokeStyle = color; g.lineWidth = 2.2; g.stroke();
      }
      g.beginPath(); g.arc(x, y, 1.6, 0, TAU);
      g.fillStyle = '#ffffff'; g.fill();
    }

    // крестик попадания
    if (state.hitMarkerUntil > now) {
      const k = (state.hitMarkerUntil - now) / 220;
      g.strokeStyle = 'rgba(255, 248, 198, ' + clamp(k * 1.6, 0, 1).toFixed(3) + ')';
      g.lineWidth = 2.4;
      const a = 12, b = 22;
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        g.beginPath();
        g.moveTo(x + sx * a, y + sy * a);
        g.lineTo(x + sx * b, y + sy * b);
        g.stroke();
      }
    }
    g.restore();
  }

  // ------------------------------ эффекты ------------------------------
  function drawEffects(now) {
    // кольца
    for (const r of state.rings) {
      const k = 1 - r.life / r.maxLife;
      const rad = lerp(r.r0, r.r1, easeOutCubic(k));
      g.save();
      g.globalAlpha = Math.max(0, r.life / r.maxLife);
      g.strokeStyle = r.color;
      g.lineWidth = r.width;
      g.beginPath(); g.arc(r.x, r.y, rad, 0, TAU); g.stroke();
      g.restore();
    }
    // частицы
    for (const p of state.particles) {
      g.save();
      g.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
      g.fillStyle = p.color;
      g.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      g.restore();
    }
    // всплывающий текст
    for (const f of state.floaters) {
      g.save();
      g.globalAlpha = clamp(f.life / f.maxLife, 0, 1) * 0.95;
      g.font = '700 ' + f.size + 'px ' + FONT;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = 'rgba(2, 8, 12, 0.62)';
      g.strokeText(f.text, f.x, f.y);
      g.fillStyle = f.color;
      g.fillText(f.text, f.x, f.y);
      g.restore();
    }
  }

  // ------------------------------ обновление ------------------------------
  function update(now, dtMs) {
    const dt = dtMs / 1000;
    state.now = now;

    state.shake *= Math.pow(0.0025, dt);
    if (state.shake < 0.08) state.shake = 0;
    state.bloom = Math.max(0, state.bloom - dt * 4.8);

    for (const p of state.particles) {
      p.life -= dt;
      p.vy += 880 * dt;
      p.vx *= Math.pow(0.24, dt);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    state.particles = state.particles.filter((p) => p.life > 0);

    for (const r of state.rings) r.life -= dt;
    state.rings = state.rings.filter((r) => r.life > 0);

    for (const f of state.floaters) {
      f.life -= dt;
      f.y -= 34 * dt;
    }
    state.floaters = state.floaters.filter((f) => f.life > 0);

    for (const e of state.embers) {
      e.y -= e.vy * dt;
      if (e.y < 170) { e.y = H + rand(0, 80); e.x = rand(0, W); }
    }

    if (state.phase === 'playing') {
      if (state.mode === 'flash') {
        updateFlash(now);
      } else if (!state.target && now >= state.nextActionAt) {
        if (state.stats.attempts >= TOTAL_TARGETS) finishSession();
        else spawnTarget(now);
      }
    }
  }

  // ------------------------------ кадр ------------------------------
  function render(now) {
    g.save();
    g.clearRect(0, 0, W, H);
    g.drawImage(background, 0, 0);

    // угольки
    for (const e of state.embers) {
      g.save();
      g.globalAlpha = e.alpha;
      g.fillStyle = '#ffb45f';
      g.beginPath();
      g.arc(e.x + Math.sin(now * 0.0007 + e.phase) * 15, e.y, e.size, 0, TAU);
      g.fill();
      g.restore();
    }
    g.restore();

    // лёгкая тряска мира
    const shx = state.shake ? rand(-state.shake, state.shake) : 0;
    const shy = state.shake ? rand(-state.shake, state.shake) * 0.6 : 0;
    g.save();
    g.translate(shx, shy);

    if (state.phase === 'playing') {
      if (state.mode === 'flash') {
        const f = state.flash;
        if (f.stage === 'stunned' || f.stage === 'result') {
          for (const t of f.targets) {
            if (t.alive && f.stage === 'stunned') drawTarget(t, now, true);
          }
        }
      } else if (state.target) {
        drawTarget(state.target, now, false);
      }
    }
    g.restore();

    if (state.mode === 'flash' && state.phase === 'playing') {
      drawFlashCover(now);
      drawGrenadeFlight(now);
    }

    // эффекты тоже слегка трясутся
    g.save();
    g.translate(shx, shy);
    drawEffects(now);
    g.restore();

    if (state.mode === 'flash' && state.phase === 'playing') drawWhiteFlash(now);

    if (state.phase !== 'idle') drawHud(now);
    if (state.phase === 'playing') drawReticle(now);
  }

  // ------------------------------ цикл ------------------------------
  let lastFrame = performance.now();
  function loop(ts) {
    const dtMs = clamp(ts - lastFrame, 0, 60);
    lastFrame = ts;
    update(ts, dtMs);
    render(ts);
    requestAnimationFrame(loop);
  }

  // ------------------------------ старт ------------------------------
  updateModeUI();
  updateStatsUI();
  updateSessionChip();
  showIdleOverlay();

  requestAnimationFrame((ts) => { lastFrame = ts; loop(ts); });

  // Небольшой отладочный API: удобно для автотестов и консоли браузера.
  window.AimRange = {
    state,
    startSession,
    setMode,
    shootTarget,
    throwFlash,
    flashShoot,
    get MODES() { return MODES; }
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
