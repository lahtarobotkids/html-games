/* СтройДом — игровые правила и данные. Работает и в браузере, и в Node.js. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.StroyCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SAVE_VERSION = 2;
  const COLS = 12;
  const ROWS = 9;
  const GROUND_ROW = 8;
  const START_COINS = 250;

  const PIECES = Object.freeze({
    wall:     { name: 'Стена',    cost: 8,  kind: 'facade', art: 'facade' },
    brick:    { name: 'Кирпич',   cost: 12, kind: 'facade', art: 'facade' },
    window:   { name: 'Окно',     cost: 14, kind: 'facade', art: 'facade' },
    door:     { name: 'Дверь',    cost: 18, kind: 'facade', art: 'facade' },
    roof:     { name: 'Кровля',   cost: 10, kind: 'roof',   art: 'roof' },
    chimney:  { name: 'Труба',    cost: 18, kind: 'roof',   art: 'roof' },
    flower:   { name: 'Цветок',   cost: 6,  kind: 'decor',  art: 'garden' },
    tree:     { name: 'Дерево',   cost: 20, kind: 'decor',  art: 'garden' },
    bush:     { name: 'Куст',     cost: 10, kind: 'decor',  art: 'garden' },
    lantern:  { name: 'Фонарь',   cost: 12, kind: 'decor',  art: 'street' },
    bench:    { name: 'Скамейка', cost: 18, kind: 'decor',  art: 'street' }
  });

  const TOOL_ORDER = Object.freeze([
    'wall', 'brick', 'window', 'door', 'roof', 'chimney',
    'flower', 'tree', 'bush', 'lantern', 'bench'
  ]);
  const ALL_TOOLS = Object.freeze(TOOL_ORDER.concat(['erase']));

  /* Материал появляется в палитре, начиная с заказа с этим индексом. */
  const UNLOCK_AT_ORDER = Object.freeze({
    wall: 0, window: 0, door: 0, roof: 0, flower: 0, tree: 0,
    bush: 1, lantern: 1,
    brick: 2, chimney: 2,
    bench: 3
  });

  const NEED_LABELS = Object.freeze({
    wall: 'Стены',
    brick: 'Кирпич',
    door: 'Двери',
    window: 'Окна',
    roof: 'Кровля',
    chimney: 'Трубы',
    flower: 'Цветы',
    tree: 'Деревья',
    bush: 'Кусты',
    lantern: 'Фонари',
    bench: 'Скамейки'
  });

  const WALL_PALETTES = Object.freeze([
    { id: 'cream',  name: 'Сливочный',  base: '#FFF0D4', light: '#FFF9EC', shade: '#E6C89C', line: '#BE9867', pattern: '#E7CFAB' },
    { id: 'mint',   name: 'Мятный',     base: '#CDEFD9', light: '#EAF9EF', shade: '#9DD2B5', line: '#5E9B80', pattern: '#AFDEC3' },
    { id: 'peach',  name: 'Персиковый', base: '#FFD3BF', light: '#FFECDF', shade: '#ECAA8D', line: '#C17B61', pattern: '#F5BBA3' },
    { id: 'sky',    name: 'Небесный',   base: '#D2E7FB', light: '#EEF7FF', shade: '#A6C9EB', line: '#6C97BF', pattern: '#BAD6F0' }
  ]);

  const ROOF_PALETTES = Object.freeze([
    { id: 'terracotta', name: 'Терракота', base: '#E96A48', light: '#F98C66', shade: '#C74F34', line: '#9C3C29', pattern: '#D15A3B', stripe: '#FFE8D2' },
    { id: 'pine',       name: 'Хвоя',      base: '#478D69', light: '#6BB18B', shade: '#326E52', line: '#285A43', pattern: '#3A795B', stripe: '#F4F0D7' },
    { id: 'graphite',   name: 'Графит',    base: '#50677A', light: '#71899C', shade: '#3B4E5D', line: '#2E404D', pattern: '#43596B', stripe: '#F6EBDD' },
    { id: 'sun',        name: 'Мёд',       base: '#F1B548', light: '#FFD16F', shade: '#D1912C', line: '#A56E1F', pattern: '#DE9F37', stripe: '#FFF1D0' }
  ]);

  const ORDERS = Object.freeze([
    {
      id: 'hedgehog',
      title: 'Первый тёплый угол',
      client: 'Ёжик Пых',
      role: 'любит пироги и тишину',
      quote: 'Хочу маленький дом, где пахнет яблоками и пирогами!',
      thanks: 'Ура! Теперь у меня самый тёплый угол в долине!',
      avatar: 'hedgehog',
      avatarBg: '#FFE3B4',
      reward: 150,
      advice: 'Начни с одного этажа: 4 стены, дверь и 2 окна в ряд. Сверху поместятся 4 плитки кровли, а цветок посади на нижнюю зелёную полосу.',
      needs: { wall: 4, door: 1, window: 2, roof: 4, flower: 1 }
    },
    {
      id: 'fox',
      title: 'Дом у ручья',
      client: 'Лисичка Феня',
      role: 'мечтает о саде и чаепитиях',
      quote: 'Мечтаю о доме, где окна смотрят на воду, а у крыльца шумит листва.',
      thanks: 'Скорее заварю чай и позову гостей!',
      avatar: 'fox',
      avatarBg: '#FFE1D1',
      reward: 190,
      advice: 'Фасадов нужно 8: например, 5 стен, дверь и 2 окна. Пять плиток кровли ставь на верхний ряд. Дерево и куст растут только на земле.',
      needs: { wall: 5, door: 1, window: 2, roof: 5, tree: 1, bush: 1 }
    },
    {
      id: 'hare',
      title: 'Дом для большой семьи',
      client: 'Заяц Тимоша',
      role: 'папа восьмерых зайчат',
      quote: 'Нас много, и всем нужно место у окошка!',
      thanks: 'Вот это простор! Даже морковная грядка поместится.',
      avatar: 'hare',
      avatarBg: '#DCEBFF',
      reward: 260,
      advice: 'Все 11 фасадов помещаются в один ряд. Труба заменяет плитку кровли и считается в пункте «Кровля».',
      needs: { wall: 7, door: 1, window: 3, roof: 6, chimney: 1, lantern: 1 }
    },
    {
      id: 'squirrel',
      title: 'Двухэтажный терем',
      client: 'Белка Соня',
      role: 'хозяйственная и очень шустрая',
      quote: 'Хочу терем с высокими окнами — и чтобы все запасы поместились!',
      thanks: 'Второй этаж! Теперь мои запасы точно поместятся.',
      avatar: 'squirrel',
      avatarBg: '#FFE9B5',
      reward: 350,
      advice: 'Дом в два этажа: 8 фасадов внизу и ещё 8 сверху. Восемь плиток кровли ставь на самый верхний ряд.',
      needs: { wall: 6, brick: 6, door: 1, window: 3, roof: 8, tree: 2, lantern: 1 }
    },
    {
      id: 'bear',
      title: 'Дом с мастерской',
      client: 'Мишка Проша',
      role: 'мастерит мебель и чинит всё на свете',
      quote: 'Побольше места для верстака и два окна, чтобы смотреть на лес!',
      thanks: 'Мастерская мечты! Сейчас что-нибудь смастерю.',
      avatar: 'bear',
      avatarBg: '#D8EEDB',
      reward: 420,
      advice: 'Снова два этажа: по 8 фасадов в каждом ряду. Из 8 плиток кровли две могут быть трубами.',
      needs: { wall: 5, brick: 6, door: 1, window: 4, roof: 8, chimney: 2, bench: 1, tree: 1 }
    },
    {
      id: 'owl',
      title: 'Главный дом долины',
      client: 'Сова Агата',
      role: 'главный архитектор и большая модница',
      quote: 'Пусть это будет самый уютный дом, который видела долина!',
      thanks: 'Великолепно! Посёлок получился даже лучше, чем я представляла.',
      avatar: 'owl',
      avatarBg: '#E4DCF8',
      reward: 520,
      advice: 'Финальный проект: 10 фасадов внизу и 10 сверху. Две трубы входят в 10 плиток кровли, а сад занимает нижнюю полосу.',
      needs: { wall: 7, brick: 6, door: 2, window: 5, roof: 10, chimney: 2, lantern: 2, flower: 3, tree: 2 }
    }
  ]);

  function emptyGrid() {
    return Array.from({ length: ROWS }, function () {
      return Array(COLS).fill(null);
    });
  }

  function cloneGrid(grid) {
    return grid.map(function (row) { return row.slice(); });
  }

  function createState() {
    return {
      version: SAVE_VERSION,
      mode: 'orders',
      orderIndex: 0,
      coins: START_COINS,
      ordersGrid: emptyGrid(),
      sandboxGrid: emptyGrid(),
      wall: 0,
      roof: 0,
      tool: 'wall',
      sound: true,
      houses: []
    };
  }

  function isUnlocked(tool, orderIndex, mode) {
    if (mode === 'sandbox') return tool === 'erase' || TOOL_ORDER.indexOf(tool) !== -1;
    if (tool === 'erase') return true;
    if (!Object.prototype.hasOwnProperty.call(UNLOCK_AT_ORDER, tool)) return false;
    return UNLOCK_AT_ORDER[tool] <= orderIndex;
  }

  function unlockedTools(orderIndex, mode) {
    if (mode === 'sandbox') return TOOL_ORDER.slice();
    return TOOL_ORDER.filter(function (tool) { return UNLOCK_AT_ORDER[tool] <= orderIndex; });
  }

  function newlyUnlockedTools(orderIndex) {
    return TOOL_ORDER.filter(function (tool) { return UNLOCK_AT_ORDER[tool] === orderIndex; });
  }

  function getGrid(state) {
    return state.mode === 'sandbox' ? state.sandboxGrid : state.ordersGrid;
  }

  function pieceAt(grid, col, row) {
    if (!inBounds(col, row)) return null;
    return grid[row][col];
  }

  function inBounds(col, row) {
    return Number.isInteger(col) && Number.isInteger(row) &&
      col >= 0 && col < COLS && row >= 0 && row < ROWS;
  }

  function isFacade(type) {
    return !!type && PIECES[type] && PIECES[type].kind === 'facade';
  }

  function validatePlacement(grid, col, row, type) {
    if (!PIECES[type]) {
      return { ok: false, code: 'unknown', reason: 'Неизвестный материал.' };
    }
    if (!inBounds(col, row)) {
      return { ok: false, code: 'bounds', reason: 'Это уже за пределами участка.' };
    }
    const current = grid[row][col];
    if (current === type) {
      return { ok: false, code: 'same', reason: 'Здесь уже стоит этот материал.' };
    }
    if (current) {
      return { ok: false, code: 'occupied', reason: 'Клетка занята. Снеси постройку или выбери ластик.' };
    }

    const kind = PIECES[type].kind;

    if (kind === 'decor') {
      if (row !== GROUND_ROW) {
        return { ok: false, code: 'ground', reason: 'Цветы, деревья, фонари и скамейки — только на нижней зелёной полосе.' };
      }
      return { ok: true };
    }

    if (row === GROUND_ROW) {
      return { ok: false, code: 'ground', reason: 'На земле растёт только декор. Фасад ставь на клетку выше.' };
    }

    const below = grid[row + 1] ? grid[row + 1][col] : null;

    if (kind === 'facade') {
      if (row < GROUND_ROW - 1 && !isFacade(below)) {
        return {
          ok: false,
          code: 'support',
          reason: row === GROUND_ROW - 2
            ? 'Нужна опора: сначала поставь стену, окно или дверь на нижний ряд.'
            : 'Фасад должен опираться на фасад снизу.'
        };
      }
      return { ok: true };
    }

    if (kind === 'roof') {
      if (!isFacade(below)) {
        return { ok: false, code: 'support', reason: 'Кровля ставится только сверху на стену, окно или дверь.' };
      }
      return { ok: true };
    }

    return { ok: false, code: 'unknown', reason: 'Этот материал пока нельзя поставить.' };
  }

  function placePiece(grid, col, row, type) {
    const check = validatePlacement(grid, col, row, type);
    if (!check.ok) return check;
    grid[row][col] = type;
    return { ok: true, code: 'placed', type: type, col: col, row: row, cost: PIECES[type].cost };
  }

  /* Удаляет клетку и всё, что держалось на ней сверху. Возвращает список снесённого. */
  function erasePiece(grid, col, row) {
    if (!inBounds(col, row) || !grid[row][col]) {
      return { ok: false, code: 'empty', reason: 'В этой клетке пока пусто.', removed: [], refund: 0 };
    }

    const removed = [];
    const stack = [[col, row]];

    while (stack.length) {
      const next = stack.pop();
      const c = next[0];
      const r = next[1];
      const type = grid[r][c];
      if (!type) continue;

      grid[r][c] = null;
      removed.push({ col: c, row: r, type: type });

      if (r > 0) {
        const above = grid[r - 1][c];
        if (above && (isFacade(above) || PIECES[above].kind === 'roof')) {
          stack.push([c, r - 1]);
        }
      }
    }

    const refund = removed.reduce(function (sum, item) { return sum + PIECES[item.type].cost; }, 0);
    return { ok: true, code: 'erased', removed: removed, refund: refund };
  }

  function clearGrid(grid) {
    const removed = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const type = grid[r][c];
        if (type) {
          removed.push({ col: c, row: r, type: type });
          grid[r][c] = null;
        }
      }
    }
    const refund = removed.reduce(function (sum, item) { return sum + PIECES[item.type].cost; }, 0);
    return { removed: removed, refund: refund };
  }

  function countPieces(grid) {
    const counts = {};
    TOOL_ORDER.forEach(function (type) { counts[type] = 0; });
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const type = grid[r][c];
        if (!type) continue;
        counts[type] = (counts[type] || 0) + 1;
        if (type === 'chimney') counts.roof += 1; // труба — это тоже плитка кровли
      }
    }
    return counts;
  }

  function needsStatus(grid, needs) {
    const counts = countPieces(grid);
    const rows = [];
    Object.keys(needs).forEach(function (key) {
      const need = needs[key];
      const have = counts[key] || 0;
      rows.push({ key: key, label: NEED_LABELS[key] || key, have: have, need: need, done: have >= need, left: Math.max(0, need - have) });
    });
    const doneCount = rows.filter(function (item) { return item.done; }).length;
    return {
      rows: rows,
      counts: counts,
      doneCount: doneCount,
      total: rows.length,
      allDone: rows.every(function (item) { return item.done; }),
      percent: rows.length ? Math.round(doneCount / rows.length * 100) : 100
    };
  }

  function orderCost(order) {
    if (!order) return 0;
    let cost = 0;
    const hasRoofNeed = Object.prototype.hasOwnProperty.call(order.needs, 'roof');
    Object.keys(order.needs).forEach(function (key) {
      const count = order.needs[key];
      if (key === 'roof') {
        const chimneys = Math.min(order.needs.chimney || 0, count);
        cost += (count - chimneys) * PIECES.roof.cost + chimneys * PIECES.chimney.cost;
      } else if (key === 'chimney' && hasRoofNeed) {
        // Трубы уже учтены в пункте «Кровля».
      } else {
        cost += count * PIECES[key].cost;
      }
    });
    return cost;
  }

  function errorTextForCounts(need, have) {
    const left = need - have;
    return 'Не хватает: ' + left;
  }

  /* Аккуратно проверяет сохранение: битые или устаревшие поля заменяются безопасными. */
  function sanitizeState(raw) {
    const base = createState();
    if (!raw || typeof raw !== 'object') return base;

    function gridOrEmpty(candidate) {
      if (!Array.isArray(candidate) || candidate.length !== ROWS) return emptyGrid();
      return candidate.map(function (row) {
        if (!Array.isArray(row) || row.length !== COLS) return Array(COLS).fill(null);
        return row.map(function (cell) { return typeof cell === 'string' && PIECES[cell] ? cell : null; });
      });
    }

    function intInRange(value, min, max, fallback) {
      const n = Number(value);
      return Number.isFinite(n) && n >= min && n <= max ? Math.floor(n) : fallback;
    }

    base.mode = raw.mode === 'sandbox' ? 'sandbox' : 'orders';
    const rawOrderIndex = Number(raw.orderIndex);
    base.orderIndex = Number.isFinite(rawOrderIndex)
      ? Math.min(ORDERS.length, Math.max(0, Math.floor(rawOrderIndex)))
      : 0;
    base.coins = intInRange(raw.coins, 0, 1000000, START_COINS);
    base.ordersGrid = gridOrEmpty(raw.ordersGrid);
    base.sandboxGrid = gridOrEmpty(raw.sandboxGrid);
    base.wall = intInRange(raw.wall, 0, WALL_PALETTES.length - 1, 0);
    base.roof = intInRange(raw.roof, 0, ROOF_PALETTES.length - 1, 0);
    base.sound = raw.sound !== false;

    if (raw.tool === 'erase' || TOOL_ORDER.indexOf(raw.tool) !== -1) {
      base.tool = raw.tool;
      if (!isUnlocked(base.tool, base.orderIndex, base.mode)) base.tool = 'wall';
    } else {
      base.tool = 'wall';
    }

    if (base.orderIndex >= ORDERS.length) {
      base.ordersGrid = emptyGrid();
    }

    base.houses = [];
    if (Array.isArray(raw.houses)) {
      raw.houses.slice(0, ORDERS.length).forEach(function (house) {
        if (house && typeof house === 'object') {
          base.houses.push({
            wall: intInRange(house.wall, 0, WALL_PALETTES.length - 1, 0),
            roof: intInRange(house.roof, 0, ROOF_PALETTES.length - 1, 0),
            title: typeof house.title === 'string' ? house.title.slice(0, 80) : ''
          });
        }
      });
    }
    base.houses = base.houses.slice(0, base.orderIndex);
    // Если в старом или повреждённом сохранении не хватает записей о сданных домах,
    // дополняем их нейтральными миниатюрами, чтобы счётчик посёлка не расходился с прогрессом.
    while (base.houses.length < base.orderIndex) {
      const houseIndex = base.houses.length;
      base.houses.push({
        wall: houseIndex % WALL_PALETTES.length,
        roof: houseIndex % ROOF_PALETTES.length,
        title: ORDERS[houseIndex] ? ORDERS[houseIndex].title : ''
      });
    }

    if (base.orderIndex >= ORDERS.length && base.mode === 'orders' && base.tool !== 'erase' && !isUnlocked(base.tool, base.orderIndex, 'orders')) {
      base.tool = 'wall';
    }

    return base;
  }

  function currentOrder(state) {
    return state.orderIndex < ORDERS.length ? ORDERS[state.orderIndex] : null;
  }

  function plural(n, forms) {
    const abs = Math.abs(Number(n)) % 100;
    const last = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (last === 1) return forms[0];
    if (last >= 2 && last <= 4) return forms[1];
    return forms[2];
  }

  function formatCoins(n) {
    return String(n) + ' ' + plural(n, ['монета', 'монеты', 'монет']);
  }

  return Object.freeze({
    SAVE_VERSION: SAVE_VERSION,
    COLS: COLS,
    ROWS: ROWS,
    GROUND_ROW: GROUND_ROW,
    START_COINS: START_COINS,
    PIECES: PIECES,
    TOOL_ORDER: TOOL_ORDER,
    ALL_TOOLS: ALL_TOOLS,
    UNLOCK_AT_ORDER: UNLOCK_AT_ORDER,
    NEED_LABELS: NEED_LABELS,
    WALL_PALETTES: WALL_PALETTES,
    ROOF_PALETTES: ROOF_PALETTES,
    ORDERS: ORDERS,
    emptyGrid: emptyGrid,
    cloneGrid: cloneGrid,
    createState: createState,
    isUnlocked: isUnlocked,
    unlockedTools: unlockedTools,
    newlyUnlockedTools: newlyUnlockedTools,
    getGrid: getGrid,
    inBounds: inBounds,
    pieceAt: pieceAt,
    isFacade: isFacade,
    validatePlacement: validatePlacement,
    placePiece: placePiece,
    erasePiece: erasePiece,
    clearGrid: clearGrid,
    countPieces: countPieces,
    needsStatus: needsStatus,
    orderCost: orderCost,
    sanitizeState: sanitizeState,
    currentOrder: currentOrder,
    plural: plural,
    formatCoins: formatCoins
  });
});
