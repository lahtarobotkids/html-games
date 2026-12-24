/* СтройДом — интерфейс, рисование и звук. Игровые правила живут в core.js. */
(function () {
  'use strict';

  const C = window.StroyCore;
  if (!C) {
    document.body.textContent = 'Не удалось загрузить правила игры (core.js). Проверь, что все файлы лежат рядом с index.html.';
    return;
  }

  const SAVE_KEY = 'stroy-dom-save-v' + C.SAVE_VERSION;
  const REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const COARSE = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const TAU = Math.PI * 2;
  const $ = function (id) { return document.getElementById(id); };

  const ART_BG = {
    facade: '#ffe8ca',
    roof: '#ffdcd2',
    garden: '#dff1d6',
    street: '#e5e2f5',
    erase: '#fce1df'
  };

  const IDEAS = [
    'Домик с башенкой, садом и фонарём у крыльца.',
    'Двухэтажный терем для большой и шумной семьи.',
    'Лесная пекарня: витрина-окно, труба и скамейка.',
    'Маленькая дача у ручья: много окон и цветов.',
    'Пряничный особняк с мятным фасадом и мёдовой крышей.',
    'Дом художника: мастерская на втором этаже и тихий сад.',
    'Уютная школа для зверят: широкие окна и место для игр.',
    'Домик смотрителя маяка: кирпич, графитовая кровля и фонари.'
  ];

  const stage = $('stage');
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d');
  const orderPanel = $('orderPanel');
  const toolsPanel = $('toolsPanel');
  const toolList = $('toolList');
  const hintEl = $('hint');
  const modalRoot = $('modalRoot');
  const confettiCanvas = $('confettiCanvas');
  const cctx = confettiCanvas.getContext('2d');

  /* ───────── Состояние и сохранение ───────── */

  let state = loadState();
  const history = {
    orders: { past: [], future: [] },
    sandbox: { past: [], future: [] }
  };

  const runtime = {
    W: 1,
    H: 1,
    dpr: 1,
    layout: null,
    hoverCell: null,
    hoverInfo: null,
    drag: null,
    keyCell: null,
    modalOpen: false,
    modalType: null,
    restoreFocus: null,
    confirmReturn: 'game',
    toastTimer: 0,
    cellAnims: new Map(),
    rings: [],
    justDelivered: null,
    ideaIndex: 0,
    readyAt: 0
  };

  function loadState() {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return C.createState();
      return C.sanitizeState(JSON.parse(raw));
    } catch (error) {
      return C.createState();
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (error) {
      /* Приватный режим или запрет хранилища: игра продолжает работать без сохранения. */
    }
  }

  function currentGrid() {
    return state.mode === 'sandbox' ? state.sandboxGrid : state.ordersGrid;
  }

  function cellKey(col, row) {
    return col + ':' + row;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function icon(tool, extraClass) {
    return '<svg' + (extraClass ? ' class="' + extraClass + '"' : '') +
      ' viewBox="0 0 48 48" aria-hidden="true"><use href="#ic-' + tool + '"></use></svg>';
  }

  function avatar(order, small) {
    return '<div class="avatar' + (small ? ' avatar-sm' : '') + '" style="--avatar-bg:' + order.avatarBg + '" aria-hidden="true">' +
      '<svg viewBox="0 0 96 96"><use href="#av-' + order.avatar + '"></use></svg></div>';
  }

  /* ───────── Звук (Web Audio, без внешних файлов) ───────── */

  let audio = null;

  function ensureAudio() {
    if (!state.sound) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audio) {
      try { audio = new AC(); } catch (error) { return null; }
    }
    if (audio && audio.state === 'suspended') {
      try {
        const p = audio.resume();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (error) { /* без звука */ }
    }
    return audio;
  }

  function tone(freq, duration, options) {
    if (!state.sound) return;
    const ac = ensureAudio();
    if (!ac) return;
    const opt = options || {};
    try {
      const t0 = ac.currentTime + (opt.delay || 0);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = opt.type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (opt.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t0 + duration);
      const vol = opt.vol || 0.05;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.04);
    } catch (error) { /* звук не является критичным */ }
  }

  const Sound = {
    click: function () { tone(560, 0.055, { type: 'triangle', vol: 0.03 }); },
    select: function () { tone(560, 0.055, { type: 'sine', vol: 0.042, to: 690 }); },
    paint: function () {
      tone(760, 0.07, { type: 'sine', vol: 0.038 });
      tone(940, 0.08, { type: 'sine', vol: 0.025, delay: 0.055 });
    },
    place: function (kind) {
      if (kind === 'facade') {
        tone(205, 0.08, { type: 'sine', vol: 0.072, to: 145 });
        tone(392, 0.09, { type: 'triangle', vol: 0.05, delay: 0.012 });
      } else if (kind === 'roof') {
        tone(430, 0.085, { type: 'triangle', vol: 0.055, to: 560 });
      } else {
        tone(640, 0.07, { type: 'sine', vol: 0.044 });
        tone(860, 0.09, { type: 'sine', vol: 0.036, delay: 0.055 });
      }
    },
    erase: function () {
      tone(285, 0.11, { type: 'triangle', vol: 0.052, to: 150 });
      tone(185, 0.1, { type: 'sine', vol: 0.035, to: 120, delay: 0.035 });
    },
    error: function () { tone(150, 0.13, { type: 'triangle', vol: 0.06, to: 112 }); },
    undo: function () { tone(520, 0.08, { type: 'sine', vol: 0.045, to: 360 }); },
    ready: function () {
      [523.25, 659.25, 783.99].forEach(function (f, i) {
        tone(f, 0.16, { type: 'triangle', vol: 0.045, delay: i * 0.09 });
      });
    },
    deliver: function (final) {
      const notes = final ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (f, i) {
        tone(f, 0.2, { type: 'triangle', vol: 0.058, delay: i * 0.105 });
      });
      window.setTimeout(function () {
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f) {
          tone(f, 0.55, { type: 'sine', vol: 0.028 });
        });
      }, notes.length * 105 + 80);
    }
  };

  /* ───────── Всплывающие сообщения ───────── */

  function showToast(message, kind) {
    const el = $('toast');
    if (!el) return;
    window.clearTimeout(runtime.toastTimer);
    el.textContent = message;
    el.className = 'toast is-visible' + (kind === 'error' ? ' is-error' : kind === 'success' ? ' is-success' : '');
    runtime.toastTimer = window.setTimeout(function () {
      el.classList.remove('is-visible');
    }, kind === 'error' ? 3800 : 2800);
  }

  function hideToast() {
    const el = $('toast');
    if (!el) return;
    window.clearTimeout(runtime.toastTimer);
    el.classList.remove('is-visible');
  }

  /* ───────── История действий ───────── */

  function updateHistoryButtons() {
    const h = history[state.mode];
    const undoBtn = $('undoBtn');
    const redoBtn = $('redoBtn');
    if (undoBtn) undoBtn.disabled = !h.past.length;
    if (redoBtn) redoBtn.disabled = !h.future.length;
  }

  function pushHistory() {
    const h = history[state.mode];
    h.past.push({ grid: C.cloneGrid(currentGrid()), coins: state.coins });
    if (h.past.length > 100) h.past.shift();
    h.future.length = 0;
    updateHistoryButtons();
  }

  function applySnapshot(snapshot, mode) {
    if (mode === 'sandbox') {
      state.sandboxGrid = C.cloneGrid(snapshot.grid);
    } else {
      state.ordersGrid = C.cloneGrid(snapshot.grid);
      state.coins = snapshot.coins;
    }
  }

  function finishHistoryAction() {
    const h = history[state.mode];
    runtime.drag = null;
    runtime.cellAnims.clear();
    runtime.rings.length = 0;
    saveState();
    updateLiveUI();
    refreshHover();
    updateHint();
    if (!h.past.length && !h.future.length) updateHistoryButtons();
  }

  function undo() {
    if (runtime.modalOpen) return;
    const mode = state.mode;
    const h = history[mode];
    if (!h.past.length) return;
    h.future.push({ grid: C.cloneGrid(currentGrid()), coins: state.coins });
    const snapshot = h.past.pop();
    applySnapshot(snapshot, mode);
    Sound.undo();
    finishHistoryAction();
  }

  function redo() {
    if (runtime.modalOpen) return;
    const mode = state.mode;
    const h = history[mode];
    if (!h.future.length) return;
    h.past.push({ grid: C.cloneGrid(currentGrid()), coins: state.coins });
    const snapshot = h.future.pop();
    applySnapshot(snapshot, mode);
    Sound.undo();
    finishHistoryAction();
  }

  /* ───────── Логика хода ───────── */

  function isOrderReady() {
    if (state.mode !== 'orders') return false;
    const order = C.currentOrder(state);
    return !!order && C.needsStatus(state.ordersGrid, order.needs).allDone;
  }

  function orderCompleteInOrdersMode() {
    return state.mode === 'orders' && state.orderIndex >= C.ORDERS.length;
  }

  function computeHoverInfo(cell) {
    if (!cell) return null;
    if (orderCompleteInOrdersMode()) {
      return {
        valid: false,
        code: 'complete',
        reason: 'Все заказы выполнены! Перейди в «Свободную стройку» и строй для души.'
      };
    }
    const grid = currentGrid();
    const existing = C.pieceAt(grid, cell.col, cell.row);
    if (state.tool === 'erase') {
      if (!existing) return { valid: false, code: 'empty', reason: 'Здесь пусто — сносить нечего.' };
      const simGrid = C.cloneGrid(grid);
      const sim = C.erasePiece(simGrid, cell.col, cell.row);
      const extra = sim.removed.length - 1;
      const text = extra > 0
        ? 'Снести «' + C.PIECES[existing].name + '» и ещё ' + extra + ' ' + C.plural(extra, ['деталь', 'детали', 'деталей']) + ' сверху · вернём ' + C.formatCoins(sim.refund)
        : 'Снести «' + C.PIECES[existing].name + '» · вернём ' + C.formatCoins(sim.refund);
      return { valid: true, code: 'erase', reason: text, refund: sim.refund, removed: sim.removed.length };
    }
    const type = state.tool;
    const def = C.PIECES[type];
    if (!def) return null;
    const check = C.validatePlacement(grid, cell.col, cell.row, type);
    if (!check.ok) return check;
    if (state.mode === 'orders' && state.coins < def.cost) {
      return {
        valid: false,
        code: 'coins',
        reason: 'Не хватает монет на «' + def.name + '». Снеси лишнее или очисти участок — материалы вернутся в кошелёк.'
      };
    }
    return {
      valid: true,
      code: 'ok',
      reason: def.name + ' · ' + (state.mode === 'sandbox' ? 'бесплатно' : C.formatCoins(def.cost))
    };
  }

  function defaultHint() {
    if (orderCompleteInOrdersMode()) return 'Все заказы готовы! Перейди в «Свободную стройку».';
    const coarseNow = COARSE || !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (window.innerWidth <= 760) {
      return coarseNow ? 'Нажми на клетку — материал поставится' : 'Кликай по клеткам · ПКМ — снести';
    }
    if (coarseNow) return 'Нажми на клетку — материал поставится · ластик сносит';
    return 'ЛКМ — поставить · ПКМ — снести · Ctrl+Z — отменить';
  }

  function refreshHover() {
    runtime.hoverInfo = runtime.hoverCell ? computeHoverInfo(runtime.hoverCell) : null;
    updateCursor();
  }

  function updateCursor() {
    const info = runtime.hoverInfo;
    const invalid = !!(info && !info.valid && info.code !== 'same' && info.code !== 'empty');
    canvas.classList.toggle('is-invalid', invalid);
    canvas.classList.toggle('is-erasing', state.tool === 'erase');
  }

  function updateHint() {
    if (!hintEl) return;
    hintEl.classList.remove('is-error', 'is-good');

    let info = runtime.hoverInfo;
    if (!runtime.hoverCell && document.activeElement === canvas && runtime.keyCell) {
      info = computeHoverInfo(runtime.keyCell);
    }

    if (!info) {
      hintEl.textContent = defaultHint();
      return;
    }
    if (info.code === 'same' || info.code === 'empty') {
      hintEl.textContent = defaultHint();
      return;
    }
    if (info.valid) {
      hintEl.classList.add('is-good');
      hintEl.textContent = info.reason;
      return;
    }
    hintEl.classList.add('is-error');
    hintEl.textContent = info.reason;
  }

  function updateLiveUI() {
    updateHeader();
    if (state.mode === 'orders') refreshOrderProgressDOM();
    updateHistoryButtons();
  }

  function finishAction(wasReady) {
    saveState();
    updateLiveUI();
    refreshHover();
    updateHint();

    if (!wasReady && isOrderReady()) {
      runtime.readyAt = performance.now();
      Sound.ready();
      showToast('Все пункты готовы! Нажми «Сдать дом» — житель уже ждёт ключи.', 'success');
      const btn = $('deliverBtn');
      if (btn) {
        btn.classList.remove('is-bounce');
        void btn.offsetWidth;
        btn.classList.add('is-bounce');
      }
    }
  }

  function ringColorFor(type) {
    const wall = C.WALL_PALETTES[state.wall];
    const roof = C.ROOF_PALETTES[state.roof];
    if (type === 'wall' || type === 'window' || type === 'door') return wall.base;
    if (type === 'brick') return '#E28060';
    if (type === 'roof' || type === 'chimney') return roof.light;
    if (type === 'tree' || type === 'bush') return '#9BD38C';
    if (type === 'lantern') return '#FFD56E';
    if (type === 'flower') return '#FFA5B1';
    return '#FFF3D4';
  }

  function addRing(col, row, color) {
    runtime.rings.push({ col: col, row: row, start: performance.now(), color: color });
    if (runtime.rings.length > 28) runtime.rings.shift();
  }

  function placeAt(col, row, fromDrag) {
    if (state.tool === 'erase') return eraseAt(col, row, fromDrag);

    if (orderCompleteInOrdersMode()) {
      if (!fromDrag) {
        Sound.error();
        showToast('Все заказы выполнены! Перейди в «Свободную стройку» и строй без ограничений.', 'info');
      }
      return { ok: false, code: 'complete' };
    }

    const grid = currentGrid();
    const type = state.tool;
    const def = C.PIECES[type];
    if (!def) return { ok: false, code: 'unknown' };

    const check = C.validatePlacement(grid, col, row, type);
    if (!check.ok) {
      if (!fromDrag && check.code !== 'same') {
        Sound.error();
        showToast(check.reason, 'error');
      }
      return check;
    }

    if (state.mode === 'orders' && state.coins < def.cost) {
      if (!fromDrag) {
        Sound.error();
        showToast('Не хватает монет на «' + def.name + '». Снеси лишнее или очисти участок — материалы вернутся в кошелёк.', 'error');
      }
      return { ok: false, code: 'coins' };
    }

    const wasReady = isOrderReady();
    pushHistory();
    const placed = C.placePiece(grid, col, row, type);
    if (!placed.ok) return placed;
    if (state.mode === 'orders') state.coins -= def.cost;

    runtime.cellAnims.set(cellKey(col, row), performance.now());
    addRing(col, row, ringColorFor(type));
    Sound.place(def.kind);
    finishAction(wasReady);
    return { ok: true, type: type, col: col, row: row };
  }

  function eraseAt(col, row, fromDrag) {
    const grid = currentGrid();
    if (!grid[row] || !grid[row][col]) {
      if (!fromDrag) Sound.error();
      return { ok: false, code: 'empty' };
    }

    const wasReady = isOrderReady();
    const simGrid = C.cloneGrid(grid);
    const sim = C.erasePiece(simGrid, col, row);
    if (!sim.ok) return sim;

    pushHistory();
    const result = C.erasePiece(grid, col, row);
    if (state.mode === 'orders') state.coins += result.refund;

    runtime.cellAnims.delete(cellKey(col, row));
    Sound.erase();
    finishAction(wasReady);
    return result;
  }

  function clearCurrent() {
    if (orderCompleteInOrdersMode()) {
      Sound.error();
      showToast('Все заказы уже готовы. Очистить участок можно в «Свободной стройке».', 'info');
      return;
    }
    const grid = currentGrid();
    const hasAnything = grid.some(function (row) { return row.some(Boolean); });
    if (!hasAnything) {
      Sound.error();
      showToast('Участок уже пуст — можно начинать строить.', 'info');
      return;
    }
    const wasReady = isOrderReady();
    pushHistory();
    const result = C.clearGrid(grid);
    if (state.mode === 'orders') state.coins += result.refund;

    runtime.cellAnims.clear();
    runtime.rings.length = 0;
    runtime.keyCell = null;
    runtime.drag = null;
    Sound.erase();

    finishAction(false);
    if (state.mode === 'orders') {
      showToast('Участок очищен. В кошелёк вернулось ' + C.formatCoins(result.refund) + '.', 'info');
    } else if (result.removed.length) {
      showToast('Участок очищен. Можно начинать новую постройку.', 'info');
    }
  }

  /* ───────── Интерфейс: шапка, заказ, материалы ───────── */

  function updateHeader() {
    const sandbox = state.mode === 'sandbox';
    $('coinCount').textContent = sandbox ? '∞' : String(state.coins);
    $('coinLabel').textContent = sandbox ? 'Без лимита' : 'Кошелёк';
    $('coinChip').title = sandbox ? 'В свободной стройке монеты не тратятся' : 'Твои монеты';
    $('villageCount').textContent = state.houses.length + ' / ' + C.ORDERS.length;
    renderVillageDots();
    updateSoundUI();
  }

  function renderVillageDots() {
    const dots = $('villageDots');
    if (!dots) return;
    const key = state.houses.length + '|' + (runtime.justDelivered === null ? '-' : runtime.justDelivered);
    if (dots.dataset.renderKey === key) return;
    dots.dataset.renderKey = key;

    let html = '';
    for (let i = 0; i < C.ORDERS.length; i++) {
      if (i < state.houses.length) {
        const house = state.houses[i];
        const wall = C.WALL_PALETTES[house.wall] || C.WALL_PALETTES[0];
        const roof = C.ROOF_PALETTES[house.roof] || C.ROOF_PALETTES[0];
        const fresh = runtime.justDelivered === i ? ' is-new' : '';
        html += '<span class="v-house' + fresh + '" title="' + esc(C.ORDERS[i].title) + '">' +
          '<svg viewBox="0 0 36 32" aria-hidden="true">' +
          '<path d="M4 15 18 4l14 11v11.5a2.5 2.5 0 0 1-2.5 2.5h-23A2.5 2.5 0 0 1 4 26.5z" fill="' + wall.base + '" stroke="#3c5148" stroke-width="1.7" stroke-linejoin="round"/>' +
          '<path d="m1.5 16 16.5-13 16.5 13" fill="none" stroke="' + roof.base + '" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="15" y="20" width="6" height="9" rx="1.4" fill="#a66640" stroke="#3c5148" stroke-width="1.3"/>' +
          '<rect x="24" y="20" width="5" height="5" rx="1.2" fill="#8fd8f5" stroke="#3c5148" stroke-width="1.2"/>' +
          '</svg></span>';
      } else {
        html += '<span class="v-house empty" title="Дом ещё впереди">' +
          '<svg viewBox="0 0 36 32" aria-hidden="true"><path d="M5 29V15L18 5l13 10v14z" fill="rgba(255,255,255,.25)" stroke="#c6b9a3" stroke-width="1.8" stroke-dasharray="2.8 2.8" stroke-linejoin="round"/></svg></span>';
      }
    }
    dots.innerHTML = html;
  }

  function updateSoundUI() {
    const btn = $('soundBtn');
    if (!btn) return;
    const iconUse = $('soundIcon').querySelector('use');
    if (iconUse) iconUse.setAttribute('href', state.sound ? '#ic-sound-on' : '#ic-sound-off');
    btn.setAttribute('aria-pressed', String(state.sound));
    btn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
    btn.title = state.sound ? 'Звук включён' : 'Звук выключен';
    btn.classList.toggle('is-off', !state.sound);
  }

  function renderModeSwitch() {
    document.querySelectorAll('.mode-btn').forEach(function (btn) {
      const selected = btn.dataset.mode === state.mode;
      btn.setAttribute('aria-selected', String(selected));
      btn.classList.toggle('active', selected);
    });
  }

  function orderPanelMarkup(order) {
    const index = state.orderIndex;
    return '' +
      '<div class="order-top">' +
        '<div><p class="eyebrow">Заказ ' + (index + 1) + ' из ' + C.ORDERS.length + '</p><h2>' + esc(order.title) + '</h2></div>' +
        '<div class="reward-pill" title="Награда за заказ"><strong>+' + order.reward + '</strong><small>монет</small></div>' +
      '</div>' +
      '<div class="client-card">' +
        avatar(order, false) +
        '<div class="client-copy">' +
          '<div class="client-name">' + esc(order.client) + '</div>' +
          '<div class="client-role">' + esc(order.role) + '</div>' +
          '<p class="client-quote">«' + esc(order.quote) + '»</p>' +
        '</div>' +
      '</div>' +
      '<div class="needs-heading"><span>Что нужно для новоселья</span><span id="needsProgressText"></span></div>' +
      '<ul id="needsList" class="needs-list"></ul>' +
      '<div class="progress-track" id="progressTrack" role="progressbar" aria-label="Готовность заказа" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="orderProgress" class="progress-fill"></div></div>' +
      '<div class="advice-card">' + icon('bulb') + '<div><strong>Совет прораба</strong><p>' + esc(order.advice) + '</p></div></div>' +
      '<div class="estimate-row"><span>Материалы по смете</span><strong>' + C.formatCoins(C.orderCost(order)) + '</strong></div>' +
      '<button id="deliverBtn" class="primary-btn deliver-btn" type="button" disabled>Сдать дом ' + icon('arrow') + '</button>' +
      '<p id="deliverHint" class="deliver-hint"></p>';
  }

  function sandboxMarkup() {
    return '' +
      '<div class="special-panel">' +
        '<div class="special-art" aria-hidden="true">' + icon('village') + '</div>' +
        '<p class="eyebrow">Творческий режим</p>' +
        '<h2 class="special-title">Строй для души</h2>' +
        '<p class="special-text">Все материалы открыты, монеты не тратятся. Придумывай, экспериментируй и устраивай себе новоселье — участок сохранится автоматически.</p>' +
        '<div class="perk-list">' +
          '<div class="perk-item"><span class="perk-icon">' + icon('check') + '</span><span>Все 11 материалов открыты</span></div>' +
          '<div class="perk-item"><span class="perk-icon">' + icon('coin') + '</span><span>Монеты не нужны — строй сколько хочешь</span></div>' +
          '<div class="perk-item"><span class="perk-icon">' + icon('undo') + '</span><span>Прогресс сохраняется сам</span></div>' +
        '</div>' +
        '<div class="idea-card">' +
          '<span class="idea-label">Идея для вдохновения</span>' +
          '<p class="idea-text" id="ideaText">' + esc(IDEAS[runtime.ideaIndex % IDEAS.length]) + '</p>' +
          '<button type="button" class="idea-btn" id="ideaBtn">Другая идея</button>' +
        '</div>' +
        (state.orderIndex < C.ORDERS.length
          ? '<button type="button" class="secondary-btn" id="toOrdersBtn">← Вернуться к заказам</button>'
          : '') +
      '</div>';
  }

  function completedMarkup() {
    return '' +
      '<div class="special-panel">' +
        '<div class="special-art is-done" aria-hidden="true">' +
          '<svg class="spark-a" viewBox="0 0 48 48"><use href="#ic-spark"></use></svg>' +
          '<svg class="spark-b" viewBox="0 0 48 48"><use href="#ic-spark"></use></svg>' +
          icon('village') +
        '</div>' +
        '<p class="eyebrow">Посёлок готов</p>' +
        '<h2 class="special-title">Все шесть домов построены!</h2>' +
        '<p class="special-text">Соседи обживаются, а твоя репутация архитектора теперь вне конкуренции. Самое время построить что-нибудь для души.</p>' +
        '<div class="completed-stats">' +
          '<div class="completed-stat"><strong>' + state.houses.length + ' / ' + C.ORDERS.length + '</strong><span>домов в посёлке</span></div>' +
          '<div class="completed-stat"><strong>' + C.ORDERS.length + ' / ' + C.ORDERS.length + '</strong><span>заказов сдано</span></div>' +
        '</div>' +
        '<button type="button" class="primary-btn" id="toSandboxBtn">В свободную стройку ' + icon('arrow') + '</button>' +
        '<button type="button" class="text-btn" id="replayBtn">Пройти заказы заново</button>' +
      '</div>';
  }

  function renderOrderPanel() {
    if (state.mode === 'sandbox') {
      orderPanel.innerHTML = sandboxMarkup();
      return;
    }
    if (state.orderIndex >= C.ORDERS.length) {
      orderPanel.innerHTML = completedMarkup();
      return;
    }
    orderPanel.innerHTML = orderPanelMarkup(C.currentOrder(state));
    refreshOrderProgressDOM();
  }

  function needRowHTML(row) {
    const def = C.PIECES[row.key];
    return '<li class="need-row' + (row.done ? ' done' : '') + '" data-need="' + row.key + '">' +
      '<span class="need-art" style="--art-bg:' + ART_BG[def.art] + '">' + icon(row.key) + '</span>' +
      '<span class="need-label">' + esc(row.label) + '</span>' +
      '<span class="need-count">' + row.have + ' / ' + row.need + '</span>' +
      '<span class="need-state" aria-label="' + (row.done ? 'Готово' : 'Ещё не готово') + '">' + icon('check') + '</span>' +
      '</li>';
  }

  function refreshOrderProgressDOM() {
    if (state.mode !== 'orders') return;
    const order = C.currentOrder(state);
    if (!order) return;
    const list = $('needsList');
    if (!list) return;

    const status = C.needsStatus(state.ordersGrid, order.needs);
    list.innerHTML = status.rows.map(needRowHTML).join('');

    const progressText = $('needsProgressText');
    if (progressText) progressText.textContent = status.doneCount + ' из ' + status.total + ' готово';

    const fill = $('orderProgress');
    if (fill) {
      fill.style.width = status.percent + '%';
      fill.classList.toggle('is-complete', status.allDone);
    }
    const track = $('progressTrack');
    if (track) track.setAttribute('aria-valuenow', String(status.percent));

    const deliverBtn = $('deliverBtn');
    if (deliverBtn) {
      deliverBtn.disabled = !status.allDone;
      deliverBtn.classList.toggle('ready', status.allDone);
    }

    const hint = $('deliverHint');
    if (hint) {
      if (status.allDone) {
        hint.textContent = 'Всё готово! Житель уже ждёт ключи.';
        hint.style.color = '#2f7d61';
      } else {
        hint.textContent = 'Осталось выполнить пунктов: ' + (status.total - status.doneCount);
        hint.style.color = '';
      }
    }
  }

  function swatchHTML(kind, palettes, selected, label) {
    return palettes.map(function (palette, index) {
      return '<button type="button" class="swatch" data-kind="' + kind + '" data-index="' + index + '"' +
        ' style="--swatch-base:' + palette.base + '" title="' + esc(label) + ': ' + esc(palette.name) + '"' +
        ' aria-label="' + esc(label) + ': ' + esc(palette.name) + '" aria-pressed="' + (index === selected) + '"></button>';
    }).join('');
  }

  function renderSwatches() {
    $('wallSwatches').innerHTML = swatchHTML('wall', C.WALL_PALETTES, state.wall, 'Цвет фасада');
    $('roofSwatches').innerHTML = swatchHTML('roof', C.ROOF_PALETTES, state.roof, 'Цвет крыши');
  }

  function syncSwatches() {
    document.querySelectorAll('.swatch').forEach(function (btn) {
      const kind = btn.dataset.kind;
      const selected = kind === 'wall' ? state.wall : state.roof;
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.index) === selected));
    });
  }

  function visibleBuildTools() {
    if (state.mode === 'sandbox' || state.orderIndex >= C.ORDERS.length) return C.TOOL_ORDER.slice();
    return C.unlockedTools(state.orderIndex, 'orders');
  }

  function toolCardHTML(tool, fresh) {
    if (tool === 'erase') {
      return '<button type="button" class="tool-card erase-card" data-tool="erase" aria-pressed="false" aria-label="Ластик — снести постройку и вернуть материалы">' +
        '<span class="tool-art" style="--art-bg:' + ART_BG.erase + '">' + icon('eraser') + '</span>' +
        '<span class="tool-info"><span class="tool-name">Ластик</span><span class="tool-price">возврат</span></span>' +
        '</button>';
    }
    const def = C.PIECES[tool];
    return '<button type="button" class="tool-card" data-tool="' + tool + '" aria-pressed="false" aria-label="' + esc(def.name) + ' — ' + def.cost + ' ' + C.plural(def.cost, ['монета', 'монеты', 'монет']) + '">' +
      '<span class="tool-art" style="--art-bg:' + ART_BG[def.art] + '">' + icon(tool) + '</span>' +
      '<span class="tool-info"><span class="tool-name">' + esc(def.name) + '</span><span class="tool-price" aria-hidden="true">' + def.cost + '</span></span>' +
      (fresh ? '<span class="tool-fresh">новинка</span>' : '') +
      '</button>';
  }

  function renderTools() {
    const buildTools = visibleBuildTools();
    const fresh = state.mode === 'orders' && state.orderIndex > 0 && state.orderIndex < C.ORDERS.length
      ? C.newlyUnlockedTools(state.orderIndex)
      : [];
    let html = buildTools.map(function (tool) { return toolCardHTML(tool, fresh.indexOf(tool) !== -1); }).join('');
    html += toolCardHTML('erase', false);
    toolList.innerHTML = html;
    $('unlockedCount').textContent = buildTools.length + ' / ' + C.TOOL_ORDER.length;
    renderSwatches();
    syncToolSelection();
  }

  function syncToolSelection() {
    document.querySelectorAll('#toolList .tool-card').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.tool === state.tool));
    });
  }

  function ensureToolUnlocked(tool) {
    if (tool === 'erase') return tool;
    if (C.TOOL_ORDER.indexOf(tool) === -1) return 'wall';
    if (state.mode === 'orders' && state.orderIndex < C.ORDERS.length &&
        !C.isUnlocked(tool, state.orderIndex, 'orders')) {
      return 'wall';
    }
    return tool;
  }

  function selectTool(tool) {
    if (tool !== 'erase') {
      if (state.mode === 'orders' && state.orderIndex < C.ORDERS.length &&
          !C.isUnlocked(tool, state.orderIndex, 'orders')) {
        return;
      }
      if (C.TOOL_ORDER.indexOf(tool) === -1) return;
    }
    if (state.tool === tool) return;
    state.tool = tool;
    syncToolSelection();
    saveState();
    Sound.select();
    refreshHover();
    updateHint();
  }

  function setMode(mode) {
    if (mode !== 'orders' && mode !== 'sandbox') return;
    if (mode === state.mode) return;
    state.mode = mode;
    state.tool = ensureToolUnlocked(state.tool);
    runtime.hoverCell = null;
    runtime.hoverInfo = null;
    runtime.keyCell = null;
    runtime.drag = null;
    runtime.cellAnims.clear();
    runtime.rings.length = 0;
    saveState();
    Sound.click();
    renderAll();
  }

  function cycleIdea() {
    runtime.ideaIndex = (runtime.ideaIndex + 1) % IDEAS.length;
    const el = $('ideaText');
    if (el) el.textContent = IDEAS[runtime.ideaIndex];
    Sound.click();
  }

  function renderAll() {
    updateHeader();
    renderModeSwitch();
    renderOrderPanel();
    renderTools();
    refreshHover();
    updateHint();
    updateHistoryButtons();
  }

  /* ───────── Доставка дома и праздничные окна ───────── */

  function launchConfetti(amount) {
    resizeConfetti();
    const count = REDUCED ? Math.min(26, amount) : amount;
    const colors = ['#f6bd50', '#f2784c', '#55ae8e', '#7cc8ee', '#fff0cd', '#e2a3ed', '#f693a2', '#ffe28a'];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * window.innerWidth,
        y: -14 - Math.random() * window.innerHeight * 0.36,
        vx: (Math.random() - 0.5) * 140,
        vy: 150 + Math.random() * 220,
        gravity: 170 + Math.random() * 90,
        drag: 0.992,
        w: 5 + Math.random() * 7,
        h: 7 + Math.random() * 8,
        color: colors[i % colors.length],
        rot: Math.random() * TAU,
        vr: (Math.random() - 0.5) * 8.5,
        sway: Math.random() * TAU,
        swaySpeed: 2 + Math.random() * 2.5,
        age: 0,
        ttl: 3 + Math.random() * 1.5,
        round: Math.random() < 0.25
      });
    }
  }

  function previewStatusText(data) {
    if (data.finishedAll) return 'Шесть уютных домов, шесть счастливых соседей. Долина стала ещё теплее!';
    return esc(data.order.client) + ' уже приглашает соседей на чай.';
  }

  function openCelebrationModal(data) {
    const newToolsHTML = data.newTools.length
      ? '<span class="new-tools-label">Открыты материалы:</span>' + data.newTools.map(function (tool) {
          return '<span class="new-tool-chip">' + icon(tool) + esc(C.PIECES[tool].name) + '</span>';
        }).join('')
      : '';

    const html = '' +
      '<div class="modal celebrate-modal" role="dialog" aria-modal="true" aria-labelledby="celebrateTitle" tabindex="-1">' +
        '<button type="button" class="modal-close" data-modal-close aria-label="Закрыть окно">' + icon('close') + '</button>' +
        '<div class="celebration-badge">' + icon('spark') + (data.finishedAll ? 'Все заказы выполнены' : 'Новоселье!') + '</div>' +
        '<h2 id="celebrateTitle">' + (data.finishedAll ? 'Посёлок готов!' : 'Дом готов!') + '</h2>' +
        '<p class="celebrate-sub">' + previewStatusText(data) + '</p>' +
        '<div class="preview-frame">' +
          '<img src="' + data.previewURL + '" alt="Построенный дом: ' + esc(data.order.title) + '">' +
          '<div class="preview-tag">' + icon('check') + 'Заказ выполнен</div>' +
        '</div>' +
        '<div class="celebrate-quote">' +
          avatar(data.order, true) +
          '<p>«' + esc(data.order.thanks) + '»<span>— ' + esc(data.order.client) + '</span></p>' +
        '</div>' +
        '<div class="reward-row"><span class="reward-big">' + icon('coin') + '+' + data.reward + ' <small>монет</small></span></div>' +
        '<div class="new-tools">' + newToolsHTML + '</div>' +
        '<button type="button" class="primary-btn" id="celebrateNext">' + (data.finishedAll ? 'В свободную стройку' : 'Следующий заказ') + ' ' + icon('arrow') + '</button>' +
        '<p class="modal-footnote">' + (data.finishedAll
          ? 'В песочнице открыты все материалы, а монеты больше не тратятся.'
          : (data.newTools.length ? 'Новые материалы уже лежат в палитре справа.' : 'Новый заказ уже ждёт на участке.')) + '</p>' +
      '</div>';
    showModal(html, { focus: '#celebrateNext', type: 'celebrate' });
  }

  function deliverOrder() {
    if (runtime.modalOpen || state.mode !== 'orders') return;
    const order = C.currentOrder(state);
    if (!order) return;
    const status = C.needsStatus(state.ordersGrid, order.needs);
    if (!status.allDone) {
      Sound.error();
      showToast('Пока не все пункты заказа выполнены. Проверь список слева!', 'error');
      return;
    }

    const previewURL = renderHousePreview(state.ordersGrid, state.wall, state.roof);
    const deliveredIndex = state.orderIndex;
    const wall = state.wall;
    const roof = state.roof;
    const reward = order.reward;

    state.coins += reward;
    state.houses.push({ wall: wall, roof: roof, title: order.title });
    state.orderIndex += 1;
    state.ordersGrid = C.emptyGrid();
    const finishedAll = state.orderIndex >= C.ORDERS.length;
    const newTools = finishedAll ? [] : C.newlyUnlockedTools(state.orderIndex);
    if (finishedAll) state.mode = 'sandbox';

    history.orders.past.length = 0;
    history.orders.future.length = 0;
    runtime.hoverCell = null;
    runtime.hoverInfo = null;
    runtime.keyCell = null;
    runtime.drag = null;
    runtime.cellAnims.clear();
    runtime.rings.length = 0;
    runtime.justDelivered = deliveredIndex;
    state.tool = ensureToolUnlocked(state.tool);

    saveState();
    renderAll();
    Sound.deliver(finishedAll);
    launchConfetti(finishedAll ? 170 : 120);
    openCelebrationModal({
      order: order,
      reward: reward,
      previewURL: previewURL,
      finishedAll: finishedAll,
      newTools: newTools
    });
  }

  function helpMarkup() {
    return '' +
      '<div class="modal help-modal" role="dialog" aria-modal="true" aria-labelledby="helpTitle" tabindex="-1">' +
        '<button type="button" class="modal-close" data-modal-close aria-label="Закрыть справку">' + icon('close') + '</button>' +
        '<p class="eyebrow">Шпаргалка</p>' +
        '<h2 class="modal-title" id="helpTitle">Как строить дом</h2>' +
        '<p class="help-lead">Никакой спешки: у тебя есть участок, чертёж заказа и целая палитра материалов. Вот и вся наука.</p>' +
        '<div class="help-steps">' +
          '<div class="help-step"><span class="help-step-num">1</span><div><strong>Выбери материал справа</strong><p>Стены, окна, двери, кровля, трубы и декор. Можно кликнуть по карточке или нажать цифру на клавиатуре. Клавиша X выбирает ластик.</p></div></div>' +
          '<div class="help-step"><span class="help-step-num">2</span><div><strong>Кликай по клеткам или веди мышью</strong><p>Каждый клик ставит деталь. Если зажать кнопку и провести, получится ровный ряд. Правый клик сразу сносит деталь.</p></div></div>' +
          '<div class="help-step"><span class="help-step-num">3</span><div><strong>Следи за опорами</strong><p>Стены, окна и двери растут от земли или от фасада снизу. Кровля и труба — только на фасад. Декор сажай на нижнюю зелёную полосу.</p></div></div>' +
          '<div class="help-step"><span class="help-step-num">4</span><div><strong>Сдай дом, когда все пункты зелёные</strong><p>Нажми «Сдать дом»: заказчик заселится, ты получишь монеты, а палитра пополнится новыми материалами.</p></div></div>' +
        '</div>' +
        '<div class="help-rule">' + icon('bulb') + '<p><strong>Полезные мелочи</strong>Труба заменяет плитку кровли и засчитывается в пункте «Кровля». Краски меняют цвет всего фасада и крыши бесплатно. Снесённые детали возвращают полную стоимость.</p></div>' +
        '<div class="help-shortcuts">' +
          '<span><kbd>1</kbd>–<kbd>9</kbd> материалы</span>' +
          '<span><kbd>X</kbd> ластик</span>' +
          '<span><kbd>ПКМ</kbd> снести</span>' +
          '<span><kbd>Ctrl</kbd>+<kbd>Z</kbd> отменить</span>' +
          '<span><kbd>Ctrl</kbd>+<kbd>Y</kbd> вернуть</span>' +
          '<span><kbd>Стрелки</kbd> + <kbd>Enter</kbd> с клавиатуры</span>' +
        '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="danger-link" id="resetBtn">Начать заново</button>' +
          '<button type="button" class="primary-btn" id="helpOk">Понятно, строим! ' + icon('arrow') + '</button>' +
        '</div>' +
      '</div>';
  }

  function openHelpModal() {
    showModal(helpMarkup(), { focus: '#helpOk', type: 'help' });
  }

  function openResetConfirm(returnTo) {
    runtime.confirmReturn = returnTo || 'game';
    const html = '' +
      '<div class="modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle" tabindex="-1">' +
        '<div class="confirm-icon" aria-hidden="true">' + icon('eraser') + '</div>' +
        '<h2 id="confirmTitle">Начать с чистого листа?</h2>' +
        '<p>Все построенные дома, монеты и заказы исчезнут. Это действие нельзя отменить.</p>' +
        '<div class="confirm-actions">' +
          '<button type="button" class="secondary-btn" id="confirmCancel">Остаться</button>' +
          '<button type="button" class="primary-btn" id="confirmReset">Начать заново</button>' +
        '</div>' +
      '</div>';
    showModal(html, { focus: '#confirmCancel', type: 'confirm' });
  }

  function resetGame() {
    const keepSound = state.sound;
    closeModal();
    state = C.createState();
    state.sound = keepSound;
    history.orders.past.length = 0;
    history.orders.future.length = 0;
    history.sandbox.past.length = 0;
    history.sandbox.future.length = 0;
    runtime.hoverCell = null;
    runtime.hoverInfo = null;
    runtime.keyCell = null;
    runtime.drag = null;
    runtime.cellAnims.clear();
    runtime.rings.length = 0;
    runtime.justDelivered = null;
    runtime.ideaIndex = 0;
    runtime.confirmReturn = 'game';
    confettiPieces.length = 0;
    clearConfetti();
    try { window.localStorage.removeItem(SAVE_KEY); } catch (error) { /* ок */ }
    saveState();
    renderAll();
    resizeCanvas();
    Sound.click();
    showToast('Новая игра начата. Удачи на стройке!', 'success');
  }

  /* ───────── Модальные окна и конфетти ───────── */

  let confettiPieces = [];
  let confettiDpr = 1;
  let confettiDirty = false;
  let confettiLast = 0;

  function resizeConfetti() {
    confettiDpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const targetW = Math.round(w * confettiDpr);
    const targetH = Math.round(h * confettiDpr);
    if (confettiCanvas.width !== targetW || confettiCanvas.height !== targetH) {
      confettiCanvas.width = targetW;
      confettiCanvas.height = targetH;
      confettiDirty = true;
    }
  }

  function clearConfetti() {
    cctx.setTransform(1, 0, 0, 1, 0, 0);
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiDirty = false;
  }

  function updateConfetti(now) {
    if (!confettiPieces.length) {
      if (confettiDirty) {
        clearConfetti();
        confettiDirty = false;
        confettiLast = now;
      }
      return;
    }
    const dt = confettiLast ? Math.min(0.05, Math.max(0.001, (now - confettiLast) / 1000)) : 0.016;
    confettiLast = now;

    cctx.setTransform(confettiDpr, 0, 0, confettiDpr, 0, 0);
    cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const W = window.innerWidth;
    const H = window.innerHeight;

    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const piece = confettiPieces[i];
      piece.age += dt;
      if (piece.age > piece.ttl || piece.y > H + 30) {
        confettiPieces.splice(i, 1);
        continue;
      }
      piece.vy += piece.gravity * dt;
      piece.vx *= piece.drag;
      piece.x += (piece.vx + Math.sin(piece.age * piece.swaySpeed + piece.sway) * 38) * dt;
      piece.y += piece.vy * dt;
      piece.rot += piece.vr * dt;

      const fadeStart = piece.ttl - 0.6;
      cctx.globalAlpha = piece.age > fadeStart ? Math.max(0, (piece.ttl - piece.age) / 0.6) : 1;
      cctx.fillStyle = piece.color;
      cctx.save();
      cctx.translate(piece.x, piece.y);
      cctx.rotate(piece.rot);
      if (piece.round) {
        cctx.beginPath();
        cctx.arc(0, 0, piece.w * 0.55, 0, TAU);
        cctx.fill();
      } else {
        const squish = 0.25 + Math.abs(Math.cos(piece.rot * 1.4)) * 0.75;
        cctx.fillRect(-piece.w / 2, -piece.h * squish / 2, piece.w, piece.h * squish);
      }
      cctx.restore();
    }
    cctx.globalAlpha = 1;
    confettiDirty = true;
  }

  function showModal(html, options) {
    const opt = options || {};
    if (!runtime.modalOpen) runtime.restoreFocus = document.activeElement;
    runtime.modalOpen = true;
    runtime.modalType = opt.type || 'modal';
    hideToast();
    modalRoot.innerHTML = html;
    modalRoot.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(function () {
      const focusTarget = (opt.focus && modalRoot.querySelector(opt.focus)) || modalRoot.querySelector('.modal');
      if (focusTarget) {
        try { focusTarget.focus({ preventScroll: true }); } catch (error) { focusTarget.focus(); }
      }
    });
  }

  function closeModal() {
    if (!runtime.modalOpen) return;
    runtime.modalOpen = false;
    runtime.modalType = null;
    modalRoot.hidden = true;
    modalRoot.innerHTML = '';
    document.body.classList.remove('modal-open');
    const restore = runtime.restoreFocus;
    runtime.restoreFocus = null;
    if (restore && document.contains(restore) && typeof restore.focus === 'function') {
      try { restore.focus({ preventScroll: true }); } catch (error) { /* ок */ }
    } else {
      const active = document.activeElement;
      if (active && typeof active.blur === 'function' && active !== document.body) active.blur();
    }
    refreshHover();
    updateHint();
  }

  function handleModalClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-modal-close]')) {
      Sound.click();
      closeModal();
      return;
    }
    if (target === modalRoot) {
      closeModal();
      return;
    }
    const button = target.closest('button');
    if (!button) return;

    if (button.id === 'celebrateNext') {
      Sound.click();
      closeModal();
    } else if (button.id === 'helpOk') {
      Sound.click();
      closeModal();
    } else if (button.id === 'resetBtn') {
      Sound.click();
      openResetConfirm('help');
    } else if (button.id === 'confirmReset') {
      resetGame();
    } else if (button.id === 'confirmCancel') {
      Sound.click();
      const returnTo = runtime.confirmReturn;
      closeModal();
      if (returnTo === 'help') openHelpModal();
    }
  }

  /* ───────── Утилиты рисования ───────── */

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function roundRect(ctx2d, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    ctx2d.beginPath();
    ctx2d.moveTo(x + rad, y);
    ctx2d.arcTo(x + w, y, x + w, y + h, rad);
    ctx2d.arcTo(x + w, y + h, x, y + h, rad);
    ctx2d.arcTo(x, y + h, x, y, rad);
    ctx2d.arcTo(x, y, x + w, y, rad);
    ctx2d.closePath();
  }

  function withAlpha(hex, alpha) {
    const clean = hex.replace('#', '');
    const full = clean.length === 3 ? clean.split('').map(function (ch) { return ch + ch; }).join('') : clean;
    const num = parseInt(full, 16);
    return 'rgba(' + ((num >> 16) & 255) + ',' + ((num >> 8) & 255) + ',' + (num & 255) + ',' + alpha + ')';
  }

  function hash(n) {
    const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  }

  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function tileBox(x, y, c) {
    const g = c * 0.055;
    return { x: x + g, y: y + g, w: c - 2 * g, h: c - 2 * g, r: c * 0.17 };
  }

  /* ───────── Фон сцены ───────── */

  function computeLayout(W, H) {
    const small = W < 480;
    const headerPad = small ? 52 : 58;
    const footerPad = small ? 46 : 44;
    const padX = small ? 11 : 22;
    const groundExt = 0.62;
    const availW = Math.max(40, W - padX * 2);
    const availH = Math.max(80, H - headerPad - footerPad);
    const cell = Math.max(12, Math.min(availW / C.COLS, availH / (C.ROWS + groundExt + 0.12)));
    const gridW = cell * C.COLS;
    const gridH = cell * C.ROWS;
    const totalH = gridH + cell * groundExt;
    const ox = (W - gridW) / 2;
    const oy = headerPad + Math.max(0, (availH - totalH) * 0.5);
    return {
      cell: cell,
      ox: ox,
      oy: oy,
      gridW: gridW,
      gridH: gridH,
      groundTop: oy + cell * C.GROUND_ROW,
      groundBottom: oy + gridH + cell * groundExt,
      groundExt: groundExt,
      headerPad: headerPad,
      footerPad: footerPad,
      padX: padX
    };
  }

  function computePreviewLayout(W, H, grid) {
    // Для открытки выбираем самый выгодный масштаб: дом должен занимать почти всю картинку,
    // даже если это маленький одноэтажный домик в углу участка.
    const groundExt = 0.62;
    let minCol = C.COLS - 1;
    let maxCol = 0;
    let minRow = C.ROWS - 1;
    let found = false;
    for (let r = 0; r < C.ROWS; r++) {
      for (let col = 0; col < C.COLS; col++) {
        if (!grid[r][col]) continue;
        found = true;
        if (col < minCol) minCol = col;
        if (col > maxCol) maxCol = col;
        if (r < minRow) minRow = r;
      }
    }
    if (!found) {
      minCol = 0;
      maxCol = C.COLS - 1;
      minRow = 5;
    }

    const colsUsed = maxCol - minCol + 1;
    const firstRow = Math.min(minRow, C.GROUND_ROW - 2);
    const rowsAboveGround = C.GROUND_ROW - firstRow; // от первого видимого ряда до ряда 7
    const rowsBlock = rowsAboveGround + 1 + groundExt;
    const sidePad = 30;

    let cell = Math.min(
      (W - sidePad * 2) / (colsUsed + 0.55),
      (H - 42) / (rowsBlock + 0.55)
    );
    const topPad = Math.max(15, cell * 0.36);
    cell = Math.min(cell, (H - topPad - 16) / (rowsBlock + 0.08));

    const gridW = colsUsed * cell;
    const gridH = rowsAboveGround * cell;
    const totalH = gridH + cell * (1 + groundExt);
    const contentTop = topPad + Math.max(0, (H - topPad - 16 - totalH) * 0.48);
    const ox = (W - gridW) / 2;
    const oy = contentTop;

    return {
      cell: cell,
      ox: ox,
      oy: oy,
      gridW: gridW,
      gridH: gridH,
      groundTop: contentTop + gridH,
      groundBottom: contentTop + gridH + cell * (1 + groundExt),
      groundExt: groundExt,
      headerPad: topPad,
      footerPad: 16,
      padX: sidePad,
      // Детали рисуются в абсолютных координатах сетки; при отрисовке открытки
      // холст сдвигается на эти значения, чтобы кадр начинался с нужных клеток.
      cropCol: minCol,
      cropRow: firstRow
    };
  }

  function drawCloud(target, x, y, size, color) {
    target.save();
    target.fillStyle = color;
    target.beginPath();
    target.ellipse(x, y + size * 0.12, size * 1.55, size * 0.5, 0, 0, TAU);
    target.fill();
    target.beginPath();
    target.arc(x - size * 0.72, y - size * 0.22, size * 0.5, 0, TAU);
    target.fill();
    target.beginPath();
    target.arc(x + size * 0.02, y - size * 0.56, size * 0.68, 0, TAU);
    target.fill();
    target.beginPath();
    target.arc(x + size * 0.78, y - size * 0.22, size * 0.5, 0, TAU);
    target.fill();
    target.restore();
  }

  function drawBird(target, x, y, size, alpha) {
    target.save();
    target.strokeStyle = 'rgba(62,102,103,' + alpha + ')';
    target.lineWidth = Math.max(1.2, size * 0.25);
    target.lineCap = 'round';
    target.beginPath();
    target.moveTo(x - size, y);
    target.quadraticCurveTo(x - size * 0.45, y - size * 0.72, x, y - size * 0.12);
    target.quadraticCurveTo(x + size * 0.45, y - size * 0.72, x + size, y);
    target.stroke();
    target.restore();
  }

  function drawBackdrop(target, W, H, l, t, preview) {
    const c = l.cell;
    const gt = l.groundTop;
    const motion = preview || REDUCED ? 0 : t;

    const sky = target.createLinearGradient(0, 0, 0, gt + 10);
    sky.addColorStop(0, '#7fc9e9');
    sky.addColorStop(0.46, '#b0e1f1');
    sky.addColorStop(0.82, '#dcf2e9');
    sky.addColorStop(1, '#edf6e5');
    target.fillStyle = sky;
    target.fillRect(0, 0, W, H);

    // Солнце и его мягкое сияние
    const sx = W - Math.max(48, c * 1.05);
    const sy = Math.max(48, Math.min(gt * 0.22, c * 1.25));
    const halo = target.createRadialGradient(sx, sy, c * 0.1, sx, sy, c * 2.5);
    halo.addColorStop(0, 'rgba(255,236,161,.62)');
    halo.addColorStop(0.42, 'rgba(255,233,155,.2)');
    halo.addColorStop(1, 'rgba(255,236,161,0)');
    target.fillStyle = halo;
    target.fillRect(0, 0, W, gt + 10);
    target.beginPath();
    target.arc(sx, sy, c * 0.55, 0, TAU);
    target.fillStyle = '#ffe28a';
    target.fill();
    target.beginPath();
    target.arc(sx - c * 0.11, sy - c * 0.13, c * 0.34, 0, TAU);
    target.fillStyle = '#ffecab';
    target.fill();

    // Облака
    const clouds = [
      [0.14, 0.2, 0.92], [0.68, 0.13, 0.72], [0.45, 0.33, 0.56], [0.9, 0.34, 0.5]
    ];
    const drift = motion ? t * 4.5 : 0;
    clouds.forEach(function (cloud, i) {
      let cx = W * cloud[0];
      const cy = Math.max(l.headerPad * 0.72, gt * cloud[1]);
      if (motion) cx = ((cx + drift + 220) % (W + 440)) - 220;
      const size = c * 0.33 * cloud[2];
      drawCloud(target, cx, cy, size, i === 2 ? 'rgba(255,255,255,.38)' : 'rgba(255,255,255,.62)');
    });

    // Пара птиц вдалеке
    if (W > 420) {
      const bx = W * 0.31 + (motion ? Math.sin(t * 0.17) * 14 : 0);
      const by = Math.max(l.headerPad * 0.92, gt * 0.38);
      drawBird(target, bx, by, c * 0.16, 0.42);
      drawBird(target, bx + c * 0.5, by - c * 0.18, c * 0.12, 0.35);
    }

    // Дальние холмы
    target.save();
    target.fillStyle = '#b5dda9';
    target.beginPath();
    target.moveTo(0, gt + 8);
    target.lineTo(0, gt - c * 0.34);
    target.bezierCurveTo(W * 0.14, gt - c * 0.98, W * 0.28, gt - c * 0.16, W * 0.45, gt - c * 0.34);
    target.bezierCurveTo(W * 0.63, gt - c * 0.55, W * 0.8, gt - c * 1.04, W, gt - c * 0.24);
    target.lineTo(W, gt + 8);
    target.closePath();
    target.fill();

    target.fillStyle = '#94ce99';
    target.beginPath();
    target.moveTo(0, gt + 8);
    target.lineTo(0, gt - c * 0.13);
    target.bezierCurveTo(W * 0.15, gt - c * 0.46, W * 0.3, gt - c * 0.35, W * 0.5, gt - c * 0.06);
    target.bezierCurveTo(W * 0.68, gt - c * 0.2, W * 0.85, gt - c * 0.5, W, gt - c * 0.11);
    target.lineTo(W, gt + 8);
    target.closePath();
    target.fill();
    target.restore();

    // Трава
    const grass = target.createLinearGradient(0, gt, 0, H);
    grass.addColorStop(0, '#8bce76');
    grass.addColorStop(0.48, '#73bc6e');
    grass.addColorStop(1, '#5ea661');
    target.fillStyle = grass;
    target.fillRect(0, gt, W, H - gt);
    target.fillStyle = 'rgba(255,255,255,.25)';
    target.fillRect(0, gt, W, Math.max(2, c * 0.045));

    // Лёгкие полосы на газоне
    target.save();
    target.globalAlpha = 0.1;
    target.fillStyle = '#d1ebba';
    target.beginPath();
    target.ellipse(W * 0.25, gt + c * 1.24, W * 0.34, c * 0.22, -0.04, 0, TAU);
    target.fill();
    target.beginPath();
    target.ellipse(W * 0.78, gt + c * 1.3, W * 0.28, c * 0.18, 0.04, 0, TAU);
    target.fill();
    target.restore();

    // Лужайка под нижним рядом (сюда сажают декор)
    const px = l.ox - c * 0.17;
    const pw = l.gridW + c * 0.34;
    const py = gt - c * 0.035;
    const ph = c * (1 + l.groundExt) + c * 0.07;
    const padR = Math.min(c * 0.38, 24);
    target.save();
    target.shadowColor = 'rgba(32,82,44,.19)';
    target.shadowBlur = c * 0.36;
    target.shadowOffsetY = c * 0.11;
    roundRect(target, px, py, pw, ph, padR);
    target.fillStyle = '#8ed17a';
    target.fill();
    target.restore();

    const padGrad = target.createLinearGradient(0, py, 0, py + ph);
    padGrad.addColorStop(0, 'rgba(177,229,146,.72)');
    padGrad.addColorStop(0.38, 'rgba(142,209,122,.38)');
    padGrad.addColorStop(1, 'rgba(112,184,104,.42)');
    roundRect(target, px, py, pw, ph, padR);
    target.fillStyle = padGrad;
    target.fill();
    target.strokeStyle = 'rgba(255,255,255,.48)';
    target.lineWidth = Math.max(1.5, c * 0.04);
    target.stroke();

    // Травинки на лужайке
    target.save();
    target.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const tx = px + pw * (0.04 + hash(i + 3) * 0.92);
      const ty = py + ph * (0.12 + hash(i + 17) * 0.82);
      const len = c * (0.045 + hash(i + 41) * 0.055);
      target.strokeStyle = i % 3 === 0 ? 'rgba(255,255,255,.22)' : 'rgba(64,139,76,.26)';
      target.lineWidth = Math.max(1, c * 0.025);
      target.beginPath();
      target.moveTo(tx, ty);
      target.quadraticCurveTo(tx - len * 0.35, ty - len * 0.5, tx - len * 0.45, ty - len);
      target.moveTo(tx, ty);
      target.quadraticCurveTo(tx + len * 0.25, ty - len * 0.45, tx + len * 0.55, ty - len * 0.8);
      target.stroke();
    }
    target.restore();

    // Травинки и цветочки на переднем плане
    target.save();
    const fgBase = l.groundBottom + c * 0.055;
    if (fgBase < H - 4) {
      const tuftCount = Math.max(8, Math.round(W / 44));
      for (let i = 0; i < tuftCount; i++) {
        const tx = W * (i + 0.3 + hash(i + 80) * 0.45) / tuftCount;
        const ty = Math.min(H - 3, fgBase + hash(i + 96) * Math.min(c * 0.12, Math.max(0, H - fgBase - 4)));
        const len = c * (0.065 + hash(i + 51) * 0.075);
        target.strokeStyle = 'rgba(53,122,70,.6)';
        target.lineWidth = Math.max(1, c * 0.027);
        target.lineCap = 'round';
        target.beginPath();
        target.moveTo(tx, ty);
        target.quadraticCurveTo(tx - len * 0.25, ty - len * 0.6, tx - len * 0.5, ty - len);
        target.moveTo(tx, ty);
        target.quadraticCurveTo(tx + len * 0.1, ty - len * 0.6, tx + len * 0.42, ty - len * 0.9);
        target.stroke();

        if (!preview && i % 5 === 2 && H - fgBase > c * 0.28) {
          target.fillStyle = 'rgba(255,255,255,.82)';
          target.beginPath();
          target.arc(tx + len * 0.58, ty - len * 0.56, Math.max(1.5, c * 0.038), 0, TAU);
          target.fill();
          target.fillStyle = '#f7c54c';
          target.beginPath();
          target.arc(tx + len * 0.58, ty - len * 0.56, Math.max(0.8, c * 0.018), 0, TAU);
          target.fill();
        }
      }
    }
    target.restore();
  }

  function drawGuides(target, grid, l, hoverCell) {
    const c = l.cell;
    const inset = c * 0.105;
    target.save();
    for (let r = 0; r < C.ROWS; r++) {
      for (let col = 0; col < C.COLS; col++) {
        if (grid[r][col]) continue;
        if (hoverCell && hoverCell.col === col && hoverCell.row === r) continue;
        const x = l.ox + col * c;
        const y = l.oy + r * c;
        const isGround = r === C.GROUND_ROW;
        roundRect(target, x + inset, y + inset, c - inset * 2, c - inset * 2, c * 0.16);
        target.fillStyle = isGround ? 'rgba(255,255,255,.055)' : 'rgba(255,255,255,.09)';
        target.fill();
        target.setLineDash([Math.max(2, c * 0.075), Math.max(3, c * 0.115)]);
        target.strokeStyle = isGround ? 'rgba(255,255,255,.36)' : 'rgba(255,255,255,.33)';
        target.lineWidth = Math.max(1, c * 0.028);
        target.stroke();
      }
    }
    target.setLineDash([]);
    target.restore();
  }

  /* ───────── Детали дома ───────── */

  function drawWallBase(target, x, y, c, wall) {
    const b = tileBox(x, y, c);
    target.save();
    roundRect(target, b.x, b.y, b.w, b.h, b.r);
    target.fillStyle = wall.base;
    target.fill();

    target.save();
    roundRect(target, b.x, b.y, b.w, b.h, b.r);
    target.clip();
    const gloss = target.createLinearGradient(0, y, 0, y + c);
    gloss.addColorStop(0, 'rgba(255,255,255,.42)');
    gloss.addColorStop(0.35, 'rgba(255,255,255,.04)');
    gloss.addColorStop(1, 'rgba(44,39,25,.07)');
    target.fillStyle = gloss;
    target.fillRect(x, y, c, c);

    target.strokeStyle = wall.pattern;
    target.lineWidth = Math.max(1, c * 0.023);
    target.lineCap = 'round';
    [0.42, 0.67].forEach(function (f) {
      target.beginPath();
      target.moveTo(b.x + b.w * 0.08, y + c * f);
      target.lineTo(b.x + b.w * 0.92, y + c * f);
      target.stroke();
    });
    target.strokeStyle = 'rgba(255,255,255,.38)';
    target.lineWidth = Math.max(1, c * 0.03);
    target.beginPath();
    target.moveTo(b.x + b.w * 0.19, b.y + b.h * 0.105);
    target.lineTo(b.x + b.w * 0.52, b.y + b.h * 0.105);
    target.stroke();
    target.restore();

    roundRect(target, b.x, b.y, b.w, b.h, b.r);
    target.strokeStyle = wall.line;
    target.lineWidth = Math.max(1.1, c * 0.031);
    target.stroke();
    target.restore();
  }

  function drawBrick(target, x, y, c) {
    const g = c * 0.05;
    const r = c * 0.15;
    const bx = x + g;
    const by = y + g;
    const bw = c - g * 2;
    const bh = c - g * 2;

    target.save();
    roundRect(target, bx, by, bw, bh, r);
    target.fillStyle = '#db7b5b';
    target.fill();

    target.save();
    roundRect(target, bx, by, bw, bh, r);
    target.clip();
    const gloss = target.createLinearGradient(0, y, 0, y + c);
    gloss.addColorStop(0, 'rgba(255,255,255,.28)');
    gloss.addColorStop(0.5, 'rgba(255,255,255,0)');
    gloss.addColorStop(1, 'rgba(70,33,21,.09)');
    target.fillStyle = gloss;
    target.fillRect(x, y, c, c);

    target.strokeStyle = 'rgba(110,53,37,.48)';
    target.lineWidth = Math.max(1, c * 0.026);
    const rowH = bh / 3;
    for (let row = 0; row < 3; row++) {
      const rowTop = by + row * rowH;
      if (row > 0) {
        target.beginPath();
        target.moveTo(bx, rowTop);
        target.lineTo(bx + bw, rowTop);
        target.stroke();
      }
      const cuts = row % 2 === 0 ? [0.5] : [0.25, 0.75];
      cuts.forEach(function (fraction) {
        target.beginPath();
        target.moveTo(bx + bw * fraction, rowTop);
        target.lineTo(bx + bw * fraction, rowTop + rowH);
        target.stroke();
      });
    }
    target.strokeStyle = 'rgba(255,218,199,.3)';
    target.lineWidth = Math.max(1, c * 0.018);
    target.beginPath();
    target.moveTo(bx + bw * 0.08, by + rowH + c * 0.035);
    target.lineTo(bx + bw * 0.2, by + rowH + c * 0.035);
    target.stroke();
    target.restore();

    roundRect(target, bx, by, bw, bh, r);
    target.strokeStyle = '#964837';
    target.lineWidth = Math.max(1.1, c * 0.031);
    target.stroke();
    target.restore();
  }

  function drawWindow(target, x, y, c, wall, roof) {
    drawWallBase(target, x, y, c, wall);
    const cx = x + c * 0.5;
    const top = y + c * 0.165;
    const fw = c * 0.54;
    const fh = c * 0.61;
    const fx = cx - fw / 2;
    const sw = c * 0.105;
    const sh = c * 0.54;
    const sy = top + c * 0.024;

    // Ставни
    [fx - c * 0.025 - sw, fx + fw + c * 0.025].forEach(function (sx) {
      target.save();
      roundRect(target, sx, sy, sw, sh, c * 0.045);
      target.fillStyle = roof.base;
      target.fill();
      target.strokeStyle = roof.line;
      target.lineWidth = Math.max(1, c * 0.022);
      target.stroke();
      target.strokeStyle = withAlpha(roof.light, 0.7);
      target.lineWidth = Math.max(1, c * 0.018);
      target.lineCap = 'round';
      [0.35, 0.64].forEach(function (f) {
        target.beginPath();
        target.moveTo(sx + sw * 0.24, sy + sh * f);
        target.lineTo(sx + sw * 0.76, sy + sh * f);
        target.stroke();
      });
      target.restore();
    });

    // Рама
    roundRect(target, fx, top, fw, fh, c * 0.085);
    target.fillStyle = '#fff9ed';
    target.fill();
    target.strokeStyle = wall.line;
    target.lineWidth = Math.max(1.2, c * 0.03);
    target.stroke();

    // Стекло
    const gx = fx + c * 0.045;
    const gy = top + c * 0.045;
    const gw = fw - c * 0.09;
    const gh = fh - c * 0.095;
    target.save();
    roundRect(target, gx, gy, gw, gh, c * 0.05);
    target.fillStyle = '#79c9ed';
    target.fill();
    target.save();
    roundRect(target, gx, gy, gw, gh, c * 0.05);
    target.clip();
    const glass = target.createLinearGradient(gx, gy, gx + gw * 0.8, gy + gh);
    glass.addColorStop(0, 'rgba(199,239,255,.95)');
    glass.addColorStop(0.5, 'rgba(107,195,234,.78)');
    glass.addColorStop(1, 'rgba(57,139,194,.95)');
    target.fillStyle = glass;
    target.fillRect(gx, gy, gw, gh);
    target.fillStyle = 'rgba(255,255,255,.27)';
    target.beginPath();
    target.moveTo(gx + gw * 0.08, gy);
    target.lineTo(gx + gw * 0.45, gy);
    target.lineTo(gx + gw * 0.12, gy + gh * 0.62);
    target.lineTo(gx, gy + gh * 0.32);
    target.closePath();
    target.fill();
    target.fillStyle = 'rgba(255,255,255,.18)';
    target.beginPath();
    target.moveTo(gx + gw * 0.62, gy);
    target.lineTo(gx + gw * 0.8, gy);
    target.lineTo(gx + gw * 0.36, gy + gh);
    target.lineTo(gx + gw * 0.2, gy + gh);
    target.closePath();
    target.fill();
    target.restore();
    target.restore();

    // Переплёт
    target.save();
    target.strokeStyle = '#fff9ed';
    target.lineWidth = Math.max(1.4, c * 0.042);
    target.lineCap = 'butt';
    target.beginPath();
    target.moveTo(cx, gy);
    target.lineTo(cx, gy + gh);
    target.moveTo(gx, gy + gh * 0.48);
    target.lineTo(gx + gw, gy + gh * 0.48);
    target.stroke();
    target.restore();

    // Цветочный ящик под окном
    const boxW = fw * 0.94;
    const boxH = c * 0.11;
    const boxX = cx - boxW / 2;
    const boxY = y + c * 0.79;
    const bloom = ['#f68f9d', '#ffd15b', '#f68f9d', '#ffa85c'];
    for (let i = 0; i < 4; i++) {
      const px = boxX + boxW * (0.15 + i * 0.23);
      target.fillStyle = '#5ca66a';
      target.beginPath();
      target.ellipse(px - c * 0.025, boxY - c * 0.03, c * 0.036, c * 0.06, -0.55, 0, TAU);
      target.fill();
      target.beginPath();
      target.ellipse(px + c * 0.03, boxY - c * 0.028, c * 0.036, c * 0.06, 0.55, 0, TAU);
      target.fill();
      target.fillStyle = bloom[i];
      target.beginPath();
      target.arc(px, boxY - c * 0.045 - (i % 2) * c * 0.018, c * 0.046, 0, TAU);
      target.fill();
      target.fillStyle = '#ffe787';
      target.beginPath();
      target.arc(px, boxY - c * 0.045 - (i % 2) * c * 0.018, c * 0.018, 0, TAU);
      target.fill();
    }
    roundRect(target, boxX, boxY, boxW, boxH, c * 0.035);
    target.fillStyle = '#b8784b';
    target.fill();
    target.strokeStyle = '#7e4d30';
    target.lineWidth = Math.max(1, c * 0.022);
    target.stroke();
    target.strokeStyle = 'rgba(255,223,184,.38)';
    target.lineWidth = Math.max(1, c * 0.018);
    target.beginPath();
    target.moveTo(boxX + c * 0.05, boxY + c * 0.03);
    target.lineTo(boxX + boxW - c * 0.05, boxY + c * 0.03);
    target.stroke();
  }

  function drawDoor(target, x, y, c, wall, roof) {
    drawWallBase(target, x, y, c, wall);
    const cx = x + c * 0.5;

    // Полосатый козырёк
    const aw = c * 0.66;
    const awX = cx - aw / 2;
    const awY = y + c * 0.118;
    const awH = c * 0.13;
    target.save();
    roundRect(target, awX, awY, aw, awH, c * 0.055);
    target.fillStyle = roof.base;
    target.fill();
    target.save();
    roundRect(target, awX, awY, aw, awH, c * 0.055);
    target.clip();
    target.fillStyle = roof.stripe || '#fff0d8';
    [0.1, 0.3, 0.5, 0.7].forEach(function (f, i) {
      const stripeW = aw * (i === 0 || i === 3 ? 0.06 : 0.07);
      target.globalAlpha = 0.88;
      target.fillRect(awX + aw * (0.13 + f * 0.82), awY - 1, stripeW, awH + 2);
    });
    target.restore();
    roundRect(target, awX, awY, aw, awH, c * 0.055);
    target.strokeStyle = roof.line;
    target.lineWidth = Math.max(1.1, c * 0.026);
    target.stroke();
    target.restore();

    // Дверное полотно с арочным верхом
    const dw = c * 0.5;
    const dx = cx - dw / 2;
    const top = y + c * 0.25;
    const bottom = y + c * 0.915;
    const arch = c * 0.22;

    target.save();
    target.beginPath();
    target.moveTo(dx, bottom);
    target.lineTo(dx, top + arch);
    target.quadraticCurveTo(dx, top, dx + arch, top);
    target.lineTo(dx + dw - arch, top);
    target.quadraticCurveTo(dx + dw, top, dx + dw, top + arch);
    target.lineTo(dx + dw, bottom);
    target.closePath();
    const wood = target.createLinearGradient(0, top, 0, bottom);
    wood.addColorStop(0, '#ca8150');
    wood.addColorStop(1, '#a85f39');
    target.fillStyle = wood;
    target.fill();

    target.save();
    target.clip();
    target.strokeStyle = 'rgba(105,59,33,.46)';
    target.lineWidth = Math.max(1, c * 0.022);
    [0.33, 0.68].forEach(function (f) {
      target.beginPath();
      target.moveTo(dx + dw * f, top);
      target.lineTo(dx + dw * f, bottom);
      target.stroke();
    });
    target.strokeStyle = 'rgba(255,220,180,.34)';
    target.lineWidth = Math.max(1, c * 0.016);
    target.beginPath();
    target.moveTo(dx + dw * 0.39, top + c * 0.15);
    target.lineTo(dx + dw * 0.39, bottom - c * 0.06);
    target.stroke();
    target.restore();

    target.strokeStyle = '#7a4329';
    target.lineWidth = Math.max(1.3, c * 0.031);
    target.stroke();
    target.restore();

    // Окошко в двери
    target.save();
    target.beginPath();
    target.arc(cx, top + c * 0.12, c * 0.075, 0, TAU);
    target.fillStyle = '#9dd9f4';
    target.fill();
    target.strokeStyle = '#f4ddba';
    target.lineWidth = Math.max(1.2, c * 0.025);
    target.stroke();
    target.beginPath();
    target.moveTo(cx - c * 0.075, top + c * 0.12);
    target.lineTo(cx + c * 0.075, top + c * 0.12);
    target.moveTo(cx, top + c * 0.045);
    target.lineTo(cx, top + c * 0.195);
    target.stroke();
    target.restore();

    // Ручка
    target.beginPath();
    target.arc(dx + dw * 0.77, y + c * 0.6, Math.max(1.6, c * 0.035), 0, TAU);
    target.fillStyle = '#ffd468';
    target.fill();
    target.strokeStyle = '#8c6428';
    target.lineWidth = Math.max(1, c * 0.016);
    target.stroke();

    // Порог
    roundRect(target, cx - c * 0.34, bottom - c * 0.012, c * 0.68, c * 0.07, c * 0.03);
    target.fillStyle = '#dab98e';
    target.fill();
    target.strokeStyle = wall.line;
    target.lineWidth = Math.max(1, c * 0.02);
    target.stroke();
  }

  function drawRoof(target, x, y, c, roof) {
    const b = tileBox(x, y, c);
    target.save();
    roundRect(target, b.x, b.y, b.w, b.h, b.r);
    target.fillStyle = roof.base;
    target.fill();

    target.save();
    roundRect(target, b.x, b.y, b.w, b.h, b.r);
    target.clip();

    const gloss = target.createLinearGradient(0, y, 0, y + c);
    gloss.addColorStop(0, 'rgba(255,255,255,.34)');
    gloss.addColorStop(0.32, 'rgba(255,255,255,.03)');
    gloss.addColorStop(1, 'rgba(45,28,23,.12)');
    target.fillStyle = gloss;
    target.fillRect(x, y, c, c);

    // Черепица «ёлочкой»
    const cols = 3;
    const rowH = b.h * 0.245;
    const radius = b.w / (cols * 2);
    target.strokeStyle = roof.pattern;
    target.lineWidth = Math.max(1.2, c * 0.032);
    target.lineCap = 'round';
    for (let row = 0; row < 3; row++) {
      const baseY = b.y + b.h * (0.35 + row * 0.245);
      for (let j = -1; j <= cols; j++) {
        const cx = b.x + b.w * (j + 0.5 + (row % 2 ? 0.5 : 0)) / cols;
        target.beginPath();
        target.arc(cx, baseY, radius, 0.07 * Math.PI, 0.93 * Math.PI);
        target.stroke();
      }
    }

    target.fillStyle = 'rgba(255,255,255,.15)';
    target.fillRect(b.x, b.y, b.w, b.h * 0.075);
    target.restore();

    roundRect(target, b.x, b.y, b.w, b.h, b.r);
    target.strokeStyle = roof.line;
    target.lineWidth = Math.max(1.2, c * 0.032);
    target.stroke();
    target.restore();
  }

  function drawChimney(target, x, y, c, wall, roof) {
    drawRoof(target, x, y, c, roof);
    const cx = x + c * 0.61;
    const cw = c * 0.225;
    const ctop = y - c * 0.24;
    const cbottom = y + c * 0.56;
    const ch = cbottom - ctop;

    target.save();
    roundRect(target, cx - cw / 2, ctop, cw, ch, c * 0.035);
    let grad = target.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0);
    grad.addColorStop(0, '#d38767');
    grad.addColorStop(1, '#b96d52');
    target.fillStyle = grad;
    target.fill();

    target.save();
    roundRect(target, cx - cw / 2, ctop, cw, ch, c * 0.035);
    target.clip();
    target.strokeStyle = 'rgba(109,61,44,.45)';
    target.lineWidth = Math.max(1, c * 0.02);
    const rows = 4;
    for (let row = 0; row < rows; row++) {
      const yy = ctop + ch * (row + 1) / rows;
      if (row < rows - 1) {
        target.beginPath();
        target.moveTo(cx - cw / 2, yy);
        target.lineTo(cx + cw / 2, yy);
        target.stroke();
      }
      const cut = cx + (row % 2 ? cw * 0.16 : -cw * 0.16);
      target.beginPath();
      target.moveTo(cut, yy - ch / rows);
      target.lineTo(cut, yy);
      target.stroke();
    }
    target.restore();

    roundRect(target, cx - cw / 2, ctop, cw, ch, c * 0.035);
    target.strokeStyle = '#7b4738';
    target.lineWidth = Math.max(1.2, c * 0.03);
    target.stroke();

    // Колпак трубы
    const capW = cw + c * 0.075;
    roundRect(target, cx - capW / 2, ctop - c * 0.055, capW, c * 0.095, c * 0.025);
    target.fillStyle = '#956149';
    target.fill();
    target.strokeStyle = '#6c4234';
    target.lineWidth = Math.max(1.2, c * 0.026);
    target.stroke();
    target.restore();
  }

  function drawGroundShadow(target, cx, baseY, c) {
    target.save();
    target.fillStyle = 'rgba(38,86,47,.17)';
    target.beginPath();
    target.ellipse(cx, baseY + c * 0.025, c * 0.3, c * 0.065, 0, 0, TAU);
    target.fill();
    target.restore();
  }

  function drawFlower(target, x, y, c, t, col, staticTime) {
    const variant = ((col % 4) + 4) % 4;
    const baseY = y + c * 0.805;
    const cx = x + c * 0.5;
    const time = staticTime ? 1.75 : t;
    const sway = REDUCED || staticTime ? 0 : Math.sin(time * 1.5 + col * 1.25) * c * 0.02;
    const topX = cx + sway + c * 0.045 * ((variant % 2) ? 1 : -1);
    const topY = baseY - c * 0.41;
    const petals = ['#ff96a5', '#ffb44f', '#c6a0ed', '#ff8e80'];
    const petal = petals[variant];
    const petalLine = ['#b95368', '#b6772c', '#8061a9', '#b6534a'][variant];

    drawGroundShadow(target, cx, baseY, c);

    target.save();
    target.lineCap = 'round';
    target.strokeStyle = '#4b955e';
    target.lineWidth = Math.max(1.2, c * 0.026);
    target.beginPath();
    target.moveTo(cx, baseY);
    target.quadraticCurveTo(cx + sway * 0.4, baseY - c * 0.22, topX, topY);
    target.stroke();

    // Травинки у основания
    target.beginPath();
    target.moveTo(cx - c * 0.11, baseY);
    target.quadraticCurveTo(cx - c * 0.15, baseY - c * 0.06, cx - c * 0.18, baseY - c * 0.1);
    target.moveTo(cx + c * 0.1, baseY);
    target.quadraticCurveTo(cx + c * 0.15, baseY - c * 0.05, cx + c * 0.18, baseY - c * 0.085);
    target.stroke();

    // Листочки
    target.fillStyle = '#66ae6d';
    target.strokeStyle = '#397d53';
    target.lineWidth = Math.max(0.8, c * 0.018);
    target.beginPath();
    target.ellipse(cx - c * 0.09, baseY - c * 0.17, c * 0.125, c * 0.045, -0.62, 0, TAU);
    target.fill();
    target.stroke();
    target.beginPath();
    target.ellipse(cx + c * 0.085, baseY - c * 0.245, c * 0.12, c * 0.043, 0.58, 0, TAU);
    target.fill();
    target.stroke();

    // Лепестки
    const petalRadius = c * 0.08;
    for (let k = 0; k < 6; k++) {
      const angle = -Math.PI / 2 + k * Math.PI / 3;
      const px = topX + Math.cos(angle) * c * 0.092;
      const py = topY + Math.sin(angle) * c * 0.092;
      target.beginPath();
      target.arc(px, py, petalRadius, 0, TAU);
      target.fillStyle = petal;
      target.fill();
      target.strokeStyle = withAlpha(petalLine, 0.75);
      target.lineWidth = Math.max(0.8, c * 0.016);
      target.stroke();
    }
    target.beginPath();
    target.arc(topX, topY, c * 0.058, 0, TAU);
    target.fillStyle = '#ffd45c';
    target.fill();
    target.strokeStyle = '#a97928';
    target.lineWidth = Math.max(0.8, c * 0.018);
    target.stroke();
    target.restore();
  }

  function drawTree(target, x, y, c, col) {
    const cx = x + c * 0.5;
    const baseY = y + c * 0.81;
    drawGroundShadow(target, cx, baseY, c);

    target.save();
    // Ствол
    roundRect(target, cx - c * 0.075, y + c * 0.47, c * 0.15, c * 0.345, c * 0.04);
    target.fillStyle = '#a86c41';
    target.fill();
    target.strokeStyle = '#75462d';
    target.lineWidth = Math.max(1.2, c * 0.026);
    target.stroke();
    target.strokeStyle = 'rgba(255,219,174,.3)';
    target.lineWidth = Math.max(1, c * 0.02);
    target.beginPath();
    target.moveTo(cx - c * 0.03, y + c * 0.53);
    target.lineTo(cx - c * 0.03, y + c * 0.7);
    target.stroke();

    // Крона
    const blobs = [
      { x: cx - c * 0.205, y: y + c * 0.455, r: c * 0.205, fill: '#559e64' },
      { x: cx + c * 0.215, y: y + c * 0.445, r: c * 0.215, fill: '#68b374' },
      { x: cx, y: y + c * 0.51, r: c * 0.2, fill: '#60a96b' },
      { x: cx, y: y + c * 0.345, r: c * 0.285, fill: '#62ad6e' }
    ];
    blobs.forEach(function (blob) {
      target.beginPath();
      target.arc(blob.x, blob.y, blob.r, 0, TAU);
      target.fillStyle = blob.fill;
      target.fill();
      target.strokeStyle = '#3e7f52';
      target.lineWidth = Math.max(1.3, c * 0.026);
      target.stroke();
    });

    // Светлые листочки
    target.fillStyle = 'rgba(164,218,146,.65)';
    [
      [cx - c * 0.065, y + c * 0.285, c * 0.068],
      [cx + c * 0.085, y + c * 0.255, c * 0.045],
      [cx - c * 0.17, y + c * 0.44, c * 0.044],
      [cx + c * 0.225, y + c * 0.4, c * 0.05]
    ].forEach(function (leaf) {
      target.beginPath();
      target.arc(leaf[0], leaf[1], leaf[2], 0, TAU);
      target.fill();
    });

    // Маленькие плоды
    const fruit = col % 2 === 0 ? '#ffcf5a' : '#ffab60';
    [
      [cx + c * 0.13, y + c * 0.39],
      [cx - c * 0.12, y + c * 0.49],
      [cx + c * 0.245, y + c * 0.49]
    ].forEach(function (p) {
      target.beginPath();
      target.arc(p[0], p[1], Math.max(1.4, c * 0.032), 0, TAU);
      target.fillStyle = fruit;
      target.fill();
      target.strokeStyle = 'rgba(132,82,41,.55)';
      target.lineWidth = Math.max(0.8, c * 0.014);
      target.stroke();
    });
    target.restore();
  }

  function drawBush(target, x, y, c, col) {
    const cx = x + c * 0.5;
    const baseY = y + c * 0.81;
    drawGroundShadow(target, cx, baseY, c);

    target.save();
    const blobs = [
      { x: cx - c * 0.17, y: baseY - c * 0.15, r: c * 0.165, fill: '#5ca66d' },
      { x: cx + c * 0.17, y: baseY - c * 0.16, r: c * 0.175, fill: '#67b275' },
      { x: cx, y: baseY - c * 0.225, r: c * 0.2, fill: '#61ad70' }
    ];
    blobs.forEach(function (blob) {
      target.beginPath();
      target.arc(blob.x, blob.y, blob.r, 0, TAU);
      target.fillStyle = blob.fill;
      target.fill();
      target.strokeStyle = '#3d7e52';
      target.lineWidth = Math.max(1.2, c * 0.025);
      target.stroke();
    });
    target.strokeStyle = 'rgba(178,225,155,.7)';
    target.lineWidth = Math.max(1.2, c * 0.026);
    target.lineCap = 'round';
    target.beginPath();
    target.arc(cx - c * 0.02, baseY - c * 0.26, c * 0.13, -2.3, -0.8);
    target.stroke();

    // Ягодки
    const berry = col % 2 === 0 ? '#f37f69' : '#ffb948';
    [
      [cx - c * 0.16, baseY - c * 0.15],
      [cx + c * 0.11, baseY - c * 0.23],
      [cx + c * 0.22, baseY - c * 0.12],
      [cx - c * 0.04, baseY - c * 0.2]
    ].forEach(function (p) {
      target.beginPath();
      target.arc(p[0], p[1], Math.max(1.3, c * 0.03), 0, TAU);
      target.fillStyle = berry;
      target.fill();
    });
    target.restore();
  }

  function drawLantern(target, x, y, c) {
    const cx = x + c * 0.5;
    const baseY = y + c * 0.815;
    drawGroundShadow(target, cx, baseY, c);

    target.save();
    // Основание
    roundRect(target, cx - c * 0.15, baseY - c * 0.045, c * 0.3, c * 0.07, c * 0.03);
    target.fillStyle = '#324f48';
    target.fill();
    roundRect(target, cx - c * 0.1, baseY - c * 0.085, c * 0.2, c * 0.055, c * 0.025);
    target.fill();
    // Столб
    roundRect(target, cx - c * 0.03, y + c * 0.295, c * 0.06, c * 0.43, c * 0.02);
    target.fillStyle = '#36534b';
    target.fill();
    target.fillStyle = 'rgba(255,255,255,.14)';
    target.fillRect(cx - c * 0.018, y + c * 0.33, c * 0.015, c * 0.3);

    // Фонарь
    const lx = cx - c * 0.1;
    const ly = y + c * 0.135;
    const lw = c * 0.2;
    const lh = c * 0.205;
    roundRect(target, lx, ly, lw, lh, c * 0.04);
    const lamp = target.createLinearGradient(0, ly, 0, ly + lh);
    lamp.addColorStop(0, '#fff0ae');
    lamp.addColorStop(1, '#ffc552');
    target.fillStyle = lamp;
    target.fill();
    target.strokeStyle = '#324f48';
    target.lineWidth = Math.max(1.3, c * 0.028);
    target.stroke();
    target.beginPath();
    target.arc(cx, ly + lh * 0.52, c * 0.052, 0, TAU);
    target.fillStyle = '#fff7c8';
    target.fill();
    target.strokeStyle = 'rgba(50,79,72,.5)';
    target.lineWidth = Math.max(1, c * 0.018);
    target.beginPath();
    target.moveTo(cx - c * 0.035, ly + c * 0.025);
    target.lineTo(cx - c * 0.035, ly + lh - c * 0.025);
    target.moveTo(cx + c * 0.035, ly + c * 0.025);
    target.lineTo(cx + c * 0.035, ly + lh - c * 0.025);
    target.stroke();

    // Козырёк фонаря
    target.beginPath();
    target.moveTo(cx - c * 0.15, ly + c * 0.012);
    target.lineTo(cx, y + c * 0.055);
    target.lineTo(cx + c * 0.15, ly + c * 0.012);
    target.closePath();
    target.fillStyle = '#324f48';
    target.fill();
    target.strokeStyle = '#324f48';
    target.lineWidth = Math.max(1.3, c * 0.026);
    target.stroke();
    target.beginPath();
    target.arc(cx, y + c * 0.052, c * 0.035, Math.PI, 0);
    target.stroke();
    target.restore();
  }

  function drawBench(target, x, y, c) {
    const cx = x + c * 0.5;
    const baseY = y + c * 0.81;
    drawGroundShadow(target, cx, baseY, c);

    target.save();
    const stroke = '#7a4c2e';
    // Задние ножки
    [cx - c * 0.275, cx + c * 0.2].forEach(function (lx) {
      roundRect(target, lx, y + c * 0.47, c * 0.075, c * 0.29, c * 0.025);
      target.fillStyle = '#845435';
      target.fill();
    });

    // Спинка
    [
      { y: y + c * 0.42, color: '#dea05e' },
      { y: y + c * 0.535, color: '#d69655' }
    ].forEach(function (slat) {
      roundRect(target, cx - c * 0.35, slat.y, c * 0.7, c * 0.085, c * 0.035);
      target.fillStyle = slat.color;
      target.fill();
      target.strokeStyle = stroke;
      target.lineWidth = Math.max(1.1, c * 0.024);
      target.stroke();
      target.strokeStyle = 'rgba(255,224,175,.4)';
      target.lineWidth = Math.max(1, c * 0.016);
      target.beginPath();
      target.moveTo(cx - c * 0.29, slat.y + c * 0.028);
      target.lineTo(cx + c * 0.22, slat.y + c * 0.028);
      target.stroke();
    });

    // Сиденье
    roundRect(target, cx - c * 0.38, y + c * 0.635, c * 0.76, c * 0.105, c * 0.045);
    target.fillStyle = '#b97a47';
    target.fill();
    target.strokeStyle = '#75482c';
    target.lineWidth = Math.max(1.2, c * 0.026);
    target.stroke();
    target.strokeStyle = 'rgba(255,221,173,.38)';
    target.lineWidth = Math.max(1, c * 0.018);
    target.beginPath();
    target.moveTo(cx - c * 0.3, y + c * 0.665);
    target.lineTo(cx + c * 0.28, y + c * 0.665);
    target.stroke();

    // Передние ножки
    [cx - c * 0.3, cx + c * 0.225].forEach(function (lx) {
      roundRect(target, lx, y + c * 0.72, c * 0.075, c * 0.105, c * 0.025);
      target.fillStyle = '#885738';
      target.fill();
      target.strokeStyle = '#6c432b';
      target.lineWidth = Math.max(1, c * 0.022);
      target.stroke();
    });
    target.restore();
  }

  function drawPiece(target, type, x, y, c, t, wall, roof, options) {
    const opt = options || {};
    const col = opt.col || 0;
    switch (type) {
      case 'wall': drawWallBase(target, x, y, c, wall); break;
      case 'brick': drawBrick(target, x, y, c); break;
      case 'window': drawWindow(target, x, y, c, wall, roof); break;
      case 'door': drawDoor(target, x, y, c, wall, roof); break;
      case 'roof': drawRoof(target, x, y, c, roof); break;
      case 'chimney': drawChimney(target, x, y, c, wall, roof); break;
      case 'flower': drawFlower(target, x, y, c, t, col, !!opt.staticTime); break;
      case 'tree': drawTree(target, x, y, c, col); break;
      case 'bush': drawBush(target, x, y, c, col); break;
      case 'lantern': drawLantern(target, x, y, c); break;
      case 'bench': drawBench(target, x, y, c); break;
      default: break;
    }
  }

  function drawGlows(target, grid, l, t, preview) {
    const c = l.cell;
    target.save();
    for (let r = 0; r < C.ROWS; r++) {
      for (let col = 0; col < C.COLS; col++) {
        if (grid[r][col] !== 'lantern') continue;
        const cx = l.ox + col * c + c * 0.5;
        const cy = l.oy + r * c + c * 0.205;
        const pulse = REDUCED || preview ? 0 : Math.sin(t * 1.8 + col * 0.9) * 0.05;
        const radius = c * (1.05 + pulse);
        const glow = target.createRadialGradient(cx, cy, c * 0.04, cx, cy, radius);
        glow.addColorStop(0, 'rgba(255,228,150,.43)');
        glow.addColorStop(0.35, 'rgba(255,225,146,.17)');
        glow.addColorStop(1, 'rgba(255,225,146,0)');
        target.fillStyle = glow;
        target.beginPath();
        target.arc(cx, cy, radius, 0, TAU);
        target.fill();
      }
    }
    target.restore();
  }

  function drawPieces(target, grid, l, wall, roof, t, options) {
    const opt = options || {};
    const c = l.cell;
    const now = opt.now || performance.now();
    target.save();
    for (let r = 0; r < C.ROWS; r++) {
      for (let col = 0; col < C.COLS; col++) {
        const type = grid[r][col];
        if (!type) continue;
        const x = l.ox + col * c;
        const y = l.oy + r * c;
        const anim = opt.anims ? opt.anims.get(cellKey(col, r)) : null;
        if (anim && !REDUCED && !opt.preview) {
          const progress = (now - anim) / 190;
          if (progress < 1) {
            const scale = 0.82 + 0.18 * easeOutBack(progress);
            target.save();
            target.translate(x + c / 2, y + c / 2);
            target.scale(scale, scale);
            target.translate(-x - c / 2, -y - c / 2);
            drawPiece(target, type, x, y, c, t, wall, roof, { col: col, row: r, staticTime: !!opt.staticTime });
            target.restore();
            continue;
          }
          opt.anims.delete(cellKey(col, r));
        }
        drawPiece(target, type, x, y, c, t, wall, roof, { col: col, row: r, staticTime: !!opt.staticTime });
      }
    }
    target.restore();
  }

  function drawSmoke(target, grid, l, t, preview) {
    const c = l.cell;
    target.save();
    for (let r = 0; r < C.ROWS; r++) {
      for (let col = 0; col < C.COLS; col++) {
        if (grid[r][col] !== 'chimney') continue;
        const x = l.ox + col * c;
        const y = l.oy + r * c;
        const cx = x + c * 0.61;
        const topY = y - c * 0.3;
        for (let i = 0; i < 3; i++) {
          let p;
          if (preview || REDUCED) {
            p = 0.18 + i * 0.27;
          } else {
            p = (t * 0.115 + i / 3 + col * 0.173 + r * 0.09) % 1;
          }
          const px = cx + c * 0.03 + p * c * 0.3 + Math.sin(timeSafe(t, preview) * 1.4 + i * 2.1 + col) * c * 0.055 * p;
          const py = topY - p * c * 0.64;
          const radius = c * (0.045 + p * 0.085);
          const alpha = Math.sin(Math.min(1, p * 1.1) * Math.PI) * 0.42;
          target.fillStyle = 'rgba(255,252,243,' + alpha.toFixed(3) + ')';
          target.beginPath();
          target.arc(px, py, radius, 0, TAU);
          target.fill();
          target.beginPath();
          target.arc(px + radius * 0.55, py - radius * 0.16, radius * 0.62, 0, TAU);
          target.fill();
        }
      }
    }
    target.restore();
  }

  function timeSafe(t, preview) {
    return preview || REDUCED ? 0 : t;
  }

  function drawRings(target, l, now) {
    const c = l.cell;
    for (let i = runtime.rings.length - 1; i >= 0; i--) {
      const ring = runtime.rings[i];
      const age = (now - ring.start) / 330;
      if (age >= 1) {
        runtime.rings.splice(i, 1);
        continue;
      }
      const cx = l.ox + ring.col * c + c / 2;
      const cy = l.oy + ring.row * c + c / 2;
      const radius = c * (0.26 + age * 0.42);
      target.save();
      target.globalAlpha = (1 - age) * 0.78;
      target.strokeStyle = ring.color;
      target.lineWidth = Math.max(1.6, c * 0.06 * (1 - age * 0.55));
      target.lineCap = 'round';
      target.beginPath();
      target.arc(cx, cy, radius, 0, TAU);
      target.stroke();
      target.restore();
    }
  }

  function drawHover(target, grid, l, t, hoverCell, info) {
    if (!hoverCell || !info) return;
    const c = l.cell;
    const x = l.ox + hoverCell.col * c;
    const y = l.oy + hoverCell.row * c;
    const inset = c * 0.055;
    const r = c * 0.17;

    target.save();
    if (info.code === 'same') {
      target.restore();
      return;
    }
    if (info.code === 'empty') {
      roundRect(target, x + inset, y + inset, c - inset * 2, c - inset * 2, r);
      target.fillStyle = 'rgba(255,255,255,.07)';
      target.fill();
      target.strokeStyle = 'rgba(255,255,255,.3)';
      target.lineWidth = Math.max(1.4, c * 0.035);
      target.stroke();
      target.restore();
      return;
    }

    if (info.valid) {
      roundRect(target, x + inset, y + inset, c - inset * 2, c - inset * 2, r);
      target.fillStyle = 'rgba(255,250,233,.23)';
      target.fill();
      target.strokeStyle = 'rgba(255,253,242,.95)';
      target.lineWidth = Math.max(2, c * 0.048);
      target.stroke();

      if (info.code === 'erase') {
        roundRect(target, x + inset, y + inset, c - inset * 2, c - inset * 2, r);
        target.fillStyle = 'rgba(255,107,86,.16)';
        target.fill();
        target.beginPath();
        target.arc(x + c / 2, y + c / 2, c * 0.19, 0, TAU);
        target.fillStyle = 'rgba(239,98,78,.9)';
        target.fill();
        target.strokeStyle = 'rgba(255,249,235,.95)';
        target.lineWidth = Math.max(2, c * 0.045);
        target.lineCap = 'round';
        target.beginPath();
        target.moveTo(x + c * 0.42, y + c * 0.58);
        target.lineTo(x + c * 0.58, y + c * 0.42);
        target.stroke();
      } else {
        target.globalAlpha = 0.68;
        const wall = C.WALL_PALETTES[state.wall];
        const roof = C.ROOF_PALETTES[state.roof];
        drawPiece(target, state.tool, x, y, c, t, wall, roof, { col: hoverCell.col, row: hoverCell.row, staticTime: false });
      }
    } else {
      roundRect(target, x + inset, y + inset, c - inset * 2, c - inset * 2, r);
      target.fillStyle = 'rgba(255,106,83,.2)';
      target.fill();
      target.strokeStyle = 'rgba(255,132,105,.95)';
      target.lineWidth = Math.max(1.8, c * 0.042);
      target.stroke();
      target.beginPath();
      target.arc(x + c / 2, y + c / 2, c * 0.15, 0, TAU);
      target.fillStyle = 'rgba(255,246,232,.9)';
      target.fill();
      target.strokeStyle = '#d86348';
      target.lineWidth = Math.max(1.7, c * 0.04);
      target.lineCap = 'round';
      target.beginPath();
      target.moveTo(x + c * 0.44, y + c * 0.44);
      target.lineTo(x + c * 0.56, y + c * 0.56);
      target.moveTo(x + c * 0.56, y + c * 0.44);
      target.lineTo(x + c * 0.44, y + c * 0.56);
      target.stroke();
    }
    target.restore();
  }

  function drawKeyCursor(target, l, t) {
    if (!runtime.keyCell || document.activeElement !== canvas) return;
    const c = l.cell;
    const x = l.ox + runtime.keyCell.col * c;
    const y = l.oy + runtime.keyCell.row * c;
    target.save();
    target.strokeStyle = '#fff8e8';
    target.lineWidth = Math.max(2.2, c * 0.055);
    target.lineCap = 'round';
    target.setLineDash([c * 0.16, c * 0.09]);
    roundRect(target, x + c * 0.03, y + c * 0.03, c * 0.94, c * 0.94, c * 0.2);
    target.stroke();
    target.setLineDash([]);
    // Уголки-маячки
    target.strokeStyle = '#2f8c74';
    target.lineWidth = Math.max(2.5, c * 0.065);
    const corner = c * 0.18;
    const positions = [
      [x + c * 0.06, y + c * 0.06 + corner, x + c * 0.06, y + c * 0.06, x + c * 0.06 + corner, y + c * 0.06],
      [x + c * 0.94 - corner, y + c * 0.06, x + c * 0.94, y + c * 0.06, x + c * 0.94, y + c * 0.06 + corner],
      [x + c * 0.94, y + c * 0.94 - corner, x + c * 0.94, y + c * 0.94, x + c * 0.94 - corner, y + c * 0.94],
      [x + c * 0.06 + corner, y + c * 0.94, x + c * 0.06, y + c * 0.94, x + c * 0.06, y + c * 0.94 - corner]
    ];
    positions.forEach(function (p) {
      target.beginPath();
      target.moveTo(p[0], p[1]);
      target.lineTo(p[2], p[3]);
      target.lineTo(p[4], p[5]);
      target.stroke();
    });
    target.restore();
  }

  function drawMainScene(target, W, H, l, t, now) {
    const grid = currentGrid();
    const wall = C.WALL_PALETTES[state.wall];
    const roof = C.ROOF_PALETTES[state.roof];

    drawBackdrop(target, W, H, l, t, false);
    drawGuides(target, grid, l, runtime.hoverCell);
    drawGlows(target, grid, l, t, false);
    drawPieces(target, grid, l, wall, roof, t, {
      anims: runtime.cellAnims,
      now: now,
      preview: false,
      staticTime: false
    });
    drawSmoke(target, grid, l, t, false);
    drawRings(target, l, now);

    // Курсор с клавиатуры
    drawKeyCursor(target, l, t);

    // Подсветка и призрак под указателем
    if (runtime.hoverCell) {
      const info = runtime.hoverInfo || computeHoverInfo(runtime.hoverCell);
      drawHover(target, grid, l, t, runtime.hoverCell, info);
    }
  }

  function renderHousePreview(grid, wallIndex, roofIndex) {
    const W = 720;
    const H = 500;
    const preview = document.createElement('canvas');
    preview.width = W;
    preview.height = H;
    const pctx = preview.getContext('2d');
    const l = computePreviewLayout(W, H, grid);
    const wall = C.WALL_PALETTES[wallIndex] || C.WALL_PALETTES[0];
    const roof = C.ROOF_PALETTES[roofIndex] || C.ROOF_PALETTES[0];
    const t = 2.4;

    drawBackdrop(pctx, W, H, l, t, true);
    pctx.save();
    pctx.translate(-l.cropCol * l.cell, -l.cropRow * l.cell);
    drawGlows(pctx, grid, l, t, true);
    drawPieces(pctx, grid, l, wall, roof, t, { preview: true, staticTime: true, anims: null });
    drawSmoke(pctx, grid, l, t, true);
    pctx.restore();
    return preview.toDataURL('image/png');
  }

  /* ───────── Главный цикл и размеры ───────── */

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const W = Math.max(1, Math.round(rect.width));
    const H = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (runtime.W === W && runtime.H === H && runtime.dpr === dpr && canvas.width === Math.round(W * dpr)) {
      runtime.layout = computeLayout(W, H);
      return;
    }
    runtime.W = W;
    runtime.H = H;
    runtime.dpr = dpr;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    runtime.layout = computeLayout(W, H);
    resizeConfetti();
  }

  let lastFrame = 0;

  function frame(now) {
    const l = runtime.layout || computeLayout(runtime.W, runtime.H);
    ctx.setTransform(runtime.dpr, 0, 0, runtime.dpr, 0, 0);
    ctx.clearRect(0, 0, runtime.W, runtime.H);
    drawMainScene(ctx, runtime.W, runtime.H, l, now / 1000, now);
    updateConfetti(now);
    lastFrame = now;
    window.requestAnimationFrame(frame);
  }

  /* ───────── Ввод: мышь, касания, клавиатура ───────── */

  function eventToCell(event) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const l = runtime.layout || computeLayout(runtime.W, runtime.H);
    const x = (event.clientX - rect.left) * (runtime.W / rect.width);
    const y = (event.clientY - rect.top) * (runtime.H / rect.height);
    const col = Math.floor((x - l.ox) / l.cell);
    const row = Math.floor((y - l.oy) / l.cell);
    if (col < 0 || col >= C.COLS || row < 0 || row >= C.ROWS) return null;
    return { col: col, row: row };
  }

  function onPointerDown(event) {
    if (runtime.modalOpen) return;
    if (event.pointerType === 'mouse' && event.button !== 0 && event.button !== 2) return;
    const cell = eventToCell(event);
    if (!cell) return;

    if (event.button !== 2) {
      try { canvas.focus({ preventScroll: true }); } catch (error) { canvas.focus(); }
    }
    runtime.keyCell = null;
    runtime.hoverCell = cell;
    refreshHover();

    const action = (event.button === 2 || state.tool === 'erase') ? 'erase' : 'build';
    const result = action === 'erase'
      ? eraseAt(cell.col, cell.row, false)
      : placeAt(cell.col, cell.row, false);

    if (result && result.ok) {
      runtime.drag = {
        pointerId: event.pointerId,
        action: action,
        lastKey: cellKey(cell.col, cell.row)
      };
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* ок */ }
      event.preventDefault();
    }
    refreshHover();
    updateHint();
  }

  function onPointerMove(event) {
    if (runtime.modalOpen) return;
    const cell = eventToCell(event);

    if (runtime.drag && runtime.drag.pointerId === event.pointerId) {
      runtime.hoverCell = cell;
      const nextKey = cell ? cellKey(cell.col, cell.row) : null;
      if (nextKey !== runtime.drag.lastKey) {
        runtime.drag.lastKey = nextKey;
        if (cell) {
          if (runtime.drag.action === 'erase') eraseAt(cell.col, cell.row, true);
          else placeAt(cell.col, cell.row, true);
        }
      }
      refreshHover();
      updateHint();
      return;
    }

    const previous = runtime.hoverCell;
    if (previous && cell && previous.col === cell.col && previous.row === cell.row) return;
    if (!previous && !cell) return;
    runtime.hoverCell = cell;
    refreshHover();
    updateHint();
  }

  function finishPointer(event, cancelled) {
    if (!runtime.drag) return;
    if (event && runtime.drag.pointerId !== event.pointerId) return;
    runtime.drag = null;
    if (event) {
      try { canvas.releasePointerCapture(event.pointerId); } catch (error) { /* ок */ }
      if (cancelled || event.pointerType !== 'mouse') runtime.hoverCell = null;
    }
    refreshHover();
    updateHint();
  }

  function onPointerLeave() {
    if (runtime.drag) return;
    runtime.hoverCell = null;
    refreshHover();
    updateHint();
  }

  function moveKeyCell(dx, dy) {
    Sound.ensureIfOn();
    if (!runtime.keyCell) {
      runtime.keyCell = { col: Math.floor(C.COLS / 2), row: C.GROUND_ROW - 1 };
    } else {
      runtime.keyCell = {
        col: clamp(runtime.keyCell.col + dx, 0, C.COLS - 1),
        row: clamp(runtime.keyCell.row + dy, 0, C.ROWS - 1)
      };
    }
    runtime.hoverCell = null;
    runtime.hoverInfo = null;
    updateCursor();
    updateHint();
  }

  function activateKeyCell() {
    if (!runtime.keyCell) {
      runtime.keyCell = { col: Math.floor(C.COLS / 2), row: C.GROUND_ROW - 1 };
      updateHint();
      return;
    }
    if (state.tool === 'erase') eraseAt(runtime.keyCell.col, runtime.keyCell.row, false);
    else placeAt(runtime.keyCell.col, runtime.keyCell.row, false);
    updateHint();
  }

  function selectToolByIndex(index) {
    const buildTools = visibleBuildTools();
    if (index < 0 || index >= buildTools.length) return;
    selectTool(buildTools[index]);
  }

  function onKeyDown(event) {
    if (runtime.modalOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(modalRoot.querySelectorAll('button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'))
          .filter(function (el) { return el.offsetParent !== null; });
        if (!focusable.length) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !modalRoot.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !modalRoot.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }

    const ctrl = event.ctrlKey || event.metaKey;
    if (ctrl && !event.altKey && event.code === 'KeyZ') {
      event.preventDefault();
      if (event.shiftKey) redo(); else undo();
      return;
    }
    if (ctrl && !event.altKey && event.code === 'KeyY') {
      event.preventDefault();
      redo();
      return;
    }
    if (ctrl || event.altKey || event.metaKey) return;

    if (document.activeElement === canvas) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        const dx = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        const dy = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
        moveKeyCell(dx, dy);
        return;
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateKeyCell();
        return;
      }
      if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault();
        if (runtime.keyCell) eraseAt(runtime.keyCell.col, runtime.keyCell.row, false);
        return;
      }
      if (event.key === 'Escape') {
        runtime.keyCell = null;
        updateHint();
        return;
      }
    }

    if (/^Digit[1-9]$/.test(event.code)) {
      event.preventDefault();
      selectToolByIndex(Number(event.code.slice(5)) - 1);
      return;
    }
    if (event.code === 'KeyX') {
      event.preventDefault();
      selectTool('erase');
    }
  }

  /* Sound.ensureIfOn — громкость просыпается от первого действия пользователя. */
  Sound.ensureIfOn = function () {
    if (state.sound) ensureAudio();
  };

  /* ───────── События интерфейса ───────── */

  function bindEvents() {
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', function (event) { finishPointer(event, false); });
    canvas.addEventListener('pointercancel', function (event) { finishPointer(event, true); });
    canvas.addEventListener('lostpointercapture', function (event) {
      if (runtime.drag && runtime.drag.pointerId === event.pointerId) finishPointer(null, false);
    });
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('contextmenu', function (event) { event.preventDefault(); });

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('blur', function () {
      if (runtime.drag) {
        runtime.drag = null;
        refreshHover();
        updateHint();
      }
    });

    $('undoBtn').addEventListener('click', undo);
    $('redoBtn').addEventListener('click', redo);
    $('helpBtn').addEventListener('click', function () { Sound.click(); openHelpModal(); });
    $('soundBtn').addEventListener('click', function () {
      state.sound = !state.sound;
      saveState();
      updateSoundUI();
      if (state.sound) {
        Sound.select();
        showToast('Звук включён.', 'info');
      }
    });

    document.querySelectorAll('.mode-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setMode(btn.dataset.mode); });
    });

    toolList.addEventListener('click', function (event) {
      const target = event.target instanceof Element ? event.target.closest('.tool-card') : null;
      if (!target) return;
      selectTool(target.dataset.tool);
    });

    toolsPanel.addEventListener('click', function (event) {
      const target = event.target instanceof Element ? event.target.closest('.swatch') : null;
      if (!target) return;
      const kind = target.dataset.kind;
      const index = Number(target.dataset.index);
      if (kind === 'wall' && index !== state.wall) {
        state.wall = index;
        saveState();
        syncSwatches();
        Sound.paint();
      } else if (kind === 'roof' && index !== state.roof) {
        state.roof = index;
        saveState();
        syncSwatches();
        Sound.paint();
      }
    });

    $('clearBtn').addEventListener('click', clearCurrent);

    orderPanel.addEventListener('click', function (event) {
      const target = event.target instanceof Element ? event.target.closest('button') : null;
      if (!target) return;
      if (target.id === 'deliverBtn') {
        deliverOrder();
      } else if (target.id === 'toSandboxBtn') {
        setMode('sandbox');
      } else if (target.id === 'toOrdersBtn') {
        setMode('orders');
      } else if (target.id === 'ideaBtn') {
        cycleIdea();
      } else if (target.id === 'replayBtn') {
        Sound.click();
        openResetConfirm('game');
      }
    });

    modalRoot.addEventListener('click', handleModalClick);

    if (window.ResizeObserver) {
      const observer = new ResizeObserver(function () { resizeCanvas(); });
      observer.observe(stage);
    }
    window.addEventListener('resize', function () {
      resizeCanvas();
      resizeConfetti();
      updateHint();
    });

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) lastFrame = 0;
    });
  }

  /* ───────── Старт ───────── */

  function boot() {
    if (!state.houses || !Array.isArray(state.houses)) state.houses = [];
    resizeCanvas();
    resizeConfetti();
    bindEvents();
    renderAll();
    saveState();
    window.requestAnimationFrame(frame);
  }

  boot();
})();
