/* Мирозвери — данные существ, приёмов, предметов и карт мира. */
(function () {
  'use strict';

  const TYPE_ORDER = ['fire', 'nature', 'water', 'storm', 'stone', 'normal'];

  const TYPES = {
    fire: { name: 'Огонь', strong: ['nature'], color: '#ef6b45' },
    nature: { name: 'Природа', strong: ['water', 'stone'], color: '#4fa568' },
    water: { name: 'Вода', strong: ['fire', 'stone'], color: '#3a8fd8' },
    storm: { name: 'Гроза', strong: ['water'], color: '#e0aa2d' },
    stone: { name: 'Камень', strong: ['storm'], color: '#95846f' },
    normal: { name: 'Обычный', strong: [], color: '#b9ae95' }
  };

  const MOVES = {
    scratch: { name: 'Царапка', type: 'normal', power: 40, acc: 100, pp: 35, desc: 'Быстрый удар когтями. Никогда не подводит.' },
    tackle: { name: 'Толчок', type: 'normal', power: 40, acc: 100, pp: 35, desc: 'Простой, но надёжный удар всем телом.' },
    sparkle: { name: 'Искорка', type: 'fire', power: 45, acc: 100, pp: 25, desc: 'Рой горячих искр. Может обжечь травяных зверей.' },
    fireball: { name: 'Огненный шар', type: 'fire', power: 65, acc: 100, pp: 20, desc: 'Плотный сгусток пламени.' },
    flamejet: { name: 'Струя пламени', type: 'fire', power: 88, acc: 100, pp: 12, desc: 'Мощный огненный поток.' },
    inferno: { name: 'Солнечный смерч', type: 'fire', power: 110, acc: 90, pp: 6, desc: 'Ослепительный вихрь огня. Иногда промахивается.' },
    leafhit: { name: 'Листопад', type: 'nature', power: 45, acc: 100, pp: 25, desc: 'Острые листья кружат вокруг цели.' },
    branch: { name: 'Хлыст лозы', type: 'nature', power: 65, acc: 100, pp: 20, desc: 'Упругая лоза бьёт как кнут.' },
    solar: { name: 'Солнечный луч', type: 'nature', power: 88, acc: 95, pp: 12, desc: 'Тёплый луч концентрированной энергии.' },
    forestwrath: { name: 'Гнев леса', type: 'nature', power: 110, acc: 90, pp: 6, desc: 'Древние корни и ветви обрушиваются на врага.' },
    aquaball: { name: 'Водяной шар', type: 'water', power: 45, acc: 100, pp: 25, desc: 'Плотный пузырь воды.' },
    bubble: { name: 'Пузырь-таран', type: 'water', power: 65, acc: 100, pp: 20, desc: 'Большой пузырь, летящий в цель.' },
    tide: { name: 'Прилив', type: 'water', power: 88, acc: 100, pp: 12, desc: 'Обрушивает на врага волну.' },
    tsunami: { name: 'Девятый вал', type: 'water', power: 110, acc: 90, pp: 6, desc: 'Огромная волна. Требует точного момента.' },
    spores: { name: 'Споры', type: 'nature', power: 42, acc: 100, pp: 25, desc: 'Облако едких грибных спор.' },
    mushroom: { name: 'Грибной залп', type: 'nature', power: 65, acc: 100, pp: 20, desc: 'Тяжёлые шляпки летят во все стороны.' },
    stormshock: { name: 'Разряд', type: 'storm', power: 45, acc: 100, pp: 25, desc: 'Короткий электрический разряд.' },
    sparkray: { name: 'Искромёт', type: 'storm', power: 65, acc: 100, pp: 20, desc: 'Сноп золотых молний.' },
    thunder: { name: 'Громовой клинок', type: 'storm', power: 88, acc: 95, pp: 12, desc: 'Режущая дуга электричества.' },
    boulder: { name: 'Каменный бросок', type: 'stone', power: 45, acc: 100, pp: 25, desc: 'Увесистый булыжник летит в цель.' },
    crush: { name: 'Дробление', type: 'stone', power: 68, acc: 100, pp: 18, desc: 'Сокрушительный удар каменной лапой.' },
    pearl: { name: 'Жемчужный луч', type: 'water', power: 66, acc: 100, pp: 20, desc: 'Переливчатый луч из жемчужины.' },
    dust: { name: 'Пыльца', type: 'nature', power: 44, acc: 100, pp: 25, desc: 'Светящаяся цветочная пыльца.' },
    shine: { name: 'Сияние', type: 'storm', power: 68, acc: 100, pp: 20, desc: 'Яркая вспышка, бьющая током.' },
    dawnfire: { name: 'Пламя Зари', type: 'fire', power: 92, acc: 100, pp: 10, desc: 'Древнее пламя первого рассвета.' },
    galewing: { name: 'Крыло бури', type: 'storm', power: 92, acc: 100, pp: 10, desc: 'Удар крыла, пронизанный молниями.' },
    stars: { name: 'Звёздный вихрь', type: 'storm', power: 78, acc: 95, pp: 12, desc: 'Хоровод сияющих звёзд.' },
    dawndance: { name: 'Танец Зари', type: 'normal', power: 58, acc: 100, pp: 15, desc: 'Стремительный танец света.' },
    struggle: { name: 'Рывок', type: 'normal', power: 28, acc: 100, pp: 99, desc: 'Отчаянный удар, когда силы приёмов на исходе.' }
  };

  const SPECIES = {
    iskra: {
      name: 'Искорёнок', types: ['fire'], base: { hp: 46, atk: 55, def: 41, spd: 60 },
      catchRate: .50, xp: 52, evolvesAt: 9, evolvesTo: 'plamegriv',
      learnset: [[1, 'sparkle'], [1, 'scratch'], [4, 'fireball'], [8, 'flamejet']],
      desc: 'Смелый лисёнок с тлеющим уголёчком на хвосте. Обожает приключения и не боится темноты.',
      starter: true, tag: 'Огонь', palette: 'тёплый янтарь'
    },
    plamegriv: {
      name: 'Пламегрив', types: ['fire'], base: { hp: 63, atk: 78, def: 56, spd: 80 },
      catchRate: .22, xp: 92,
      learnset: [[1, 'sparkle'], [1, 'scratch'], [4, 'fireball'], [8, 'flamejet'], [12, 'inferno']],
      desc: 'Грива Пламегрива пылает ровным золотым огнём. Он смело защищает друзей.'
    },
    listik: {
      name: 'Листёнок', types: ['nature'], base: { hp: 48, atk: 51, def: 46, spd: 55 },
      catchRate: .50, xp: 52, evolvesAt: 9, evolvesTo: 'drevolap',
      learnset: [[1, 'leafhit'], [1, 'scratch'], [4, 'branch'], [8, 'solar']],
      desc: 'Спокойный лесной котёнок. На его ушах распускаются листья, когда он счастлив.',
      starter: true, tag: 'Природа', palette: 'молодая листва'
    },
    drevolap: {
      name: 'Древолап', types: ['nature'], base: { hp: 67, atk: 74, def: 64, spd: 67 },
      catchRate: .22, xp: 92,
      learnset: [[1, 'leafhit'], [1, 'scratch'], [4, 'branch'], [8, 'solar'], [12, 'forestwrath']],
      desc: 'Ветвистые рога Древолапа слышат шёпот деревьев. Он — надёжный страж чащи.'
    },
    kaplyonysh: {
      name: 'Капленыш', types: ['water'], base: { hp: 50, atk: 52, def: 45, spd: 53 },
      catchRate: .50, xp: 52, evolvesAt: 9, evolvesTo: 'volnoryl',
      learnset: [[1, 'aquaball'], [1, 'tackle'], [4, 'bubble'], [8, 'tide']],
      desc: 'Мечтательный аксолотль с пушистыми жабрами. Обожает дождь и тёплые лужи.',
      starter: true, tag: 'Вода', palette: 'лазурный ручей'
    },
    volnoryl: {
      name: 'Волнорыл', types: ['water'], base: { hp: 69, atk: 75, def: 61, spd: 66 },
      catchRate: .22, xp: 92,
      learnset: [[1, 'aquaball'], [1, 'tackle'], [4, 'bubble'], [8, 'tide'], [12, 'tsunami']],
      desc: 'Гребень Волнорыла напоминает пенящуюся волну. Он легко находит путь в тумане.'
    },
    gribosha: {
      name: 'Грибоша', types: ['nature'], base: { hp: 45, atk: 47, def: 52, spd: 38 },
      catchRate: .66, xp: 48,
      learnset: [[1, 'spores'], [1, 'tackle'], [5, 'mushroom']],
      desc: 'Маленький гриб-путешественник. Прячется под шляпкой, когда идёт дождь.'
    },
    zarenyosh: {
      name: 'Зарёныш', types: ['storm'], base: { hp: 40, atk: 55, def: 39, spd: 63 },
      catchRate: .60, xp: 55,
      learnset: [[1, 'stormshock'], [1, 'tackle'], [5, 'sparkray'], [9, 'thunder']],
      desc: 'Кудрявый грозовой барашек. Его молнии-рожки тихонько потрескивают от радости.'
    },
    glybun: {
      name: 'Глыбун', types: ['stone'], base: { hp: 54, atk: 53, def: 66, spd: 29 },
      catchRate: .56, xp: 58,
      learnset: [[1, 'boulder'], [1, 'tackle'], [5, 'crush']],
      desc: 'Добродушный каменный великан. На его плечах растут мхи и самоцветы.'
    },
    zhemchuzhka: {
      name: 'Жемчужка', types: ['water'], base: { hp: 50, atk: 48, def: 54, spd: 42 },
      catchRate: .62, xp: 52,
      learnset: [[1, 'aquaball'], [1, 'tackle'], [5, 'pearl']],
      desc: 'Розовый тюлень с раковиной на голове. Бережно хранит свою жемчужину.'
    },
    svetik: {
      name: 'Светик', types: ['nature', 'storm'], base: { hp: 42, atk: 52, def: 40, spd: 64 },
      catchRate: .58, xp: 58,
      learnset: [[1, 'dust'], [1, 'stormshock'], [5, 'shine']],
      desc: 'Сияющий мотылёк. Его крылья светятся в сумерках, указывая дорогу заблудившимся.'
    },
    dukh: {
      name: 'Дух Зари', types: ['fire', 'storm'], base: { hp: 90, atk: 68, def: 57, spd: 70 },
      catchRate: 0, xp: 180,
      learnset: [[1, 'dawnfire'], [1, 'galewing'], [1, 'stars'], [1, 'dawndance']],
      desc: 'Древний хранитель алтаря. Его перья хранят свет самого первого рассвета.',
      legendary: true
    }
  };

  const STARTERS = ['iskra', 'listik', 'kaplyonysh'];

  const ITEMS = {
    sphere: { name: 'Звездосфера', desc: 'Ловит ослабленных диких мирозверей. Чем меньше здоровья у цели, тем выше шанс.', price: 25, kind: 'ball', icon: 'ball', color: '#ef9c45' },
    lux: { name: 'Сияющая сфера', desc: 'Более надёжная сфера с золотыми гранями. Шанс поимки выше в 1,8 раза.', price: 60, kind: 'ball', icon: 'star', color: '#f4c040' },
    potion: { name: 'Росный эликсир', desc: 'Восстанавливает 28 HP одному мирозверю.', price: 20, kind: 'heal', amount: 28, icon: 'potion', color: '#5aa9c7' },
    elixir: { name: 'Лунный эликсир', desc: 'Восстанавливает 72 HP одному мирозверю.', price: 46, kind: 'heal', amount: 72, icon: 'potion', color: '#8c7cd7' }
  };

  const SEALS = [
    { id: 'forest', name: 'Печать Леса', glyph: '❧', place: 'Шёпот-лес', keeper: 'Лира', hint: 'Хранительница Лира ждёт на поляне в глубине леса.' },
    { id: 'lake', name: 'Печать Озера', glyph: '≈', place: 'Озёрный край', keeper: 'Марк', hint: 'Хранитель Марк устроил испытание на острове посреди озера.' },
    { id: 'ruins', name: 'Печать Рун', glyph: '◆', place: 'Руины Зари', keeper: 'Роксана', hint: 'Хранительница Роксана охраняет площадь перед алтарём.' }
  ];

  /* ——————————————————————— Формулы ——————————————————————— */

  function xpNeeded(level) {
    return Math.floor(35 + level * 20 + level * level * 2.6);
  }

  function getMaxHp(mon) {
    const sp = SPECIES[mon.species];
    return Math.floor(sp.base.hp * (1 + (mon.level - 1) * .085)) + 8;
  }

  function getStat(mon, key) {
    const sp = SPECIES[mon.species];
    return Math.floor(sp.base[key] * (1 + (mon.level - 1) * .105));
  }

  function moveInst(id) {
    return { id: id, pp: MOVES[id].pp };
  }

  function movesFor(speciesId, level) {
    const list = [];
    const learn = SPECIES[speciesId].learnset;
    for (let i = 0; i < learn.length; i++) {
      if (learn[i][0] > level) continue;
      const id = learn[i][1];
      if (list.some((m) => m.id === id)) continue;
      if (list.length < 4) list.push(moveInst(id));
      else {
        let low = 0;
        for (let k = 1; k < list.length; k++) if (MOVES[list[k].id].power < MOVES[list[low].id].power) low = k;
        if (MOVES[id].power > MOVES[list[low].id].power) list[low] = moveInst(id);
      }
    }
    return list;
  }

  let uid = 1;
  function createMon(speciesId, level, opts) {
    const o = opts || {};
    const mon = {
      uid: o.uid || ('m' + Date.now().toString(36) + '-' + (uid++)),
      species: speciesId,
      level: Math.max(1, Math.min(40, level || 1)),
      xp: 0,
      moves: movesFor(speciesId, level || 1),
      hp: 0
    };
    mon.hp = getMaxHp(mon);
    if (typeof o.hp === 'number') mon.hp = Math.max(1, Math.min(mon.hp, o.hp));
    return mon;
  }

  function healMon(mon) {
    mon.hp = getMaxHp(mon);
    for (const m of mon.moves) m.pp = MOVES[m.id].pp;
  }

  function reviveAll(party) {
    party.forEach((mon) => {
      healMon(mon);
    });
  }

  /* ——————————————————————— Карты ——————————————————————— */

  const MAP_W = 32, MAP_H = 20;
  const SOLID_TILE = { T: true, r: true, w: true, c: true, f: true };

  function grid(w, h, ch) {
    const a = [];
    for (let y = 0; y < h; y++) {
      const row = [];
      for (let x = 0; x < w; x++) row.push(ch);
      a.push(row);
    }
    return a;
  }
  function fill(t, x, y, w, h, ch) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) {
      if (yy >= 0 && yy < t.length && xx >= 0 && xx < t[0].length) t[yy][xx] = ch;
    }
  }
  function border(t, ch) {
    for (let x = 0; x < t[0].length; x++) { t[0][x] = ch; t[t.length - 1][x] = ch; }
    for (let y = 0; y < t.length; y++) { t[y][0] = ch; t[y][t[0].length - 1] = ch; }
  }
  function hash2(x, y, seed) {
    let h = (Math.imul(x + 37, 374761393) + Math.imul(y + 91, 668265263) + Math.imul(seed | 0, 1274126177)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function setCells(t, cells, ch) {
    cells.forEach(([x, y]) => { if (t[y] && t[y][x] != null) t[y][x] = ch; });
  }
  function scatterTrees(t, seed, rate, protect) {
    const H = t.length, W = t[0].length;
    const ok = {};
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      if (t[y][x] !== 'g') continue;
      let blocked = !!(protect && protect[[x, y].join(',')]);
      if (!blocked) {
        for (let dy = -1; dy <= 1 && !blocked; dy++) for (let dx = -1; dx <= 1; dx++) {
          const c = t[y + dy] && t[y + dy][x + dx];
          if (c !== 'g') { blocked = true; break; }
        }
      }
      if (!blocked && hash2(x, y, seed) < rate) ok[[x, y].join(',')] = true;
    }
    Object.keys(ok).forEach((k) => { const [x, y] = k.split(',').map(Number); t[y][x] = 'T'; });
  }
  function paintGrass(t, x, y, w, h, ch) {
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) {
      const c = t[yy] && t[yy][xx];
      if (c === 'g' || c === 'l') t[yy][xx] = ch;
    }
  }
  function protectCells(protect, cells, radius) {
    const r = radius == null ? 1 : radius;
    cells.forEach(([x, y]) => {
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) protect[[x + dx, y + dy].join(',')] = true;
    });
  }

  function buildVillage() {
    const t = grid(MAP_W, MAP_H, 'g');
    border(t, 'T');
    fill(t, 15, 1, 2, 18, 'p');
    fill(t, 1, 9, 30, 2, 'p');
    fill(t, 13, 8, 6, 4, 's');
    t[0][15] = t[0][16] = 'p';
    t[19][15] = t[19][16] = 'p';
    t[9][31] = t[10][31] = 'p';
    fill(t, 3, 7, 6, 1, 'l');
    fill(t, 10, 7, 3, 1, 'l');
    fill(t, 20, 7, 3, 1, 'l');
    fill(t, 2, 12, 6, 1, 'l');
    fill(t, 27, 12, 3, 1, 'l');
    setCells(t, [[1, 1], [2, 1], [1, 2], [1, 5], [2, 6], [7, 1], [8, 2], [12, 2], [13, 1], [18, 1], [19, 2], [28, 1], [29, 2], [30, 3], [30, 5], [29, 6], [30, 7], [1, 12], [1, 13], [1, 15], [2, 17], [1, 17], [8, 14], [9, 17], [20, 12], [21, 14], [30, 12], [30, 13], [28, 14], [30, 15], [30, 17], [29, 17]], 'T');
    const buildings = [
      { kind: 'house', id: 'house1', name: 'Дом семьи Ромашкиных', x: 3, y: 3, w: 3, h: 3, roof: '#dc745c', wall: '#f6e4bd', doorX: 4, text: ['Из открытого окна пахнет пирогами с лесными ягодами.', 'Кажется, вас уже ждут к обеду!'] },
      { kind: 'house', id: 'house2', name: 'Дом садовника', x: 9, y: 3, w: 3, h: 3, roof: '#3e8a86', wall: '#f2e4c2', doorX: 10, text: ['На двери висит венок из сушёных трав.', '«Ушёл поливать цветы. Скоро вернусь!» — гласит записка.'] },
      { kind: 'lab', id: 'lab', name: 'Дом профессора Ивы', x: 21, y: 3, w: 5, h: 3, roof: '#3e8588', wall: '#e8efdf', doorX: 23, text: ['Дверь лаборатории приоткрыта.', 'Изнутри доносится уютное бурление колб и шелест страниц.'] },
      { kind: 'shop', id: 'shop', name: 'Лавка «Совушка»', x: 3, y: 13, w: 3, h: 2, roof: '#c9584d', wall: '#f2dfb5', doorX: 4, text: [] },
      { kind: 'spring', id: 'village_spring', name: 'Кристальный источник', x: 24, y: 13, w: 2, h: 2, variant: 'village', label: 'Кристальный источник', action: 'heal' }
    ];
    const npcs = [
      { id: 'iva', name: 'Профессор Ива', title: 'исследователь мирозверей', x: 25, y: 7, dir: 'down', role: 'iva', palette: { coat: '#e8efe3', pants: '#43545a', scarf: '#7da596', hat: '#a4a99c', hair: '#d4d0c3', skin: '#f0c6a2', style: 'prof' } },
      { id: 'mila', name: 'Мила', title: 'юная садовница', x: 8, y: 8, dir: 'down', role: 'mila', palette: { coat: '#ef8b84', pants: '#5a536a', scarf: '#ffe19a', hat: '#d8b36d', hair: '#654331', skin: '#f6cdaa' } },
      { id: 'tim', name: 'Тим', title: 'любознательный путешественник', x: 14, y: 3, dir: 'right', role: 'tim', palette: { coat: '#5fa7c8', pants: '#465063', scarf: '#f3c24c', hat: '#3d7c9f', hair: '#3e2e2c', skin: '#efc29f' } },
      { id: 'roza', name: 'Бабуля Роза', title: 'хранительница цветника', x: 27, y: 11, dir: 'left', role: 'roza', palette: { coat: '#b58ac4', pants: '#5a4a64', scarf: '#fff0c4', hat: '#8a6b9b', hair: '#d8d2cb', skin: '#f1caae' } }
    ];
    const props = [
      { kind: 'lamp', x: 14, y: 8, solid: false, w: 1, h: 1 },
      { kind: 'lamp', x: 17, y: 8, solid: false, w: 1, h: 1 },
      { kind: 'lamp', x: 14, y: 11, solid: false, w: 1, h: 1 },
      { kind: 'lamp', x: 17, y: 11, solid: false, w: 1, h: 1 },
      { kind: 'sign', x: 17, y: 1, solid: true, w: 1, h: 1, text: 'На север — Шёпот-лес. Хранительница Лира ждёт смельчаков.' },
      { kind: 'sign', x: 29, y: 8, solid: true, w: 1, h: 1, text: 'На восток — Озёрный край. У входа бьёт Озёрный родник.' },
      { kind: 'sign', x: 17, y: 17, solid: true, w: 1, h: 1, text: 'На юг — Руины Зари. Говорят, там спит древнее пламя.' },
      { kind: 'sign', x: 13, y: 12, solid: true, w: 1, h: 1, text: 'Тихая Роща. Здесь всегда рады путникам.' },
      { kind: 'flowerpot', x: 3, y: 6, solid: false, w: 1, h: 1 },
      { kind: 'flowerpot', x: 5, y: 6, solid: false, w: 1, h: 1 },
      { kind: 'flowerpot', x: 22, y: 6, solid: false, w: 1, h: 1 },
      { kind: 'flowerpot', x: 24, y: 6, solid: false, w: 1, h: 1 }
    ];
    const exits = [
      { x: 15, y: 0, w: 2, h: 1, to: 'forest', spawn: { x: 15, y: 18, dir: 'up' }, label: 'Шёпот-лес' },
      { x: 31, y: 9, w: 1, h: 2, to: 'lake', spawn: { x: 1, y: 9, dir: 'right' }, label: 'Озёрный край' },
      { x: 15, y: 19, w: 2, h: 1, to: 'ruins', spawn: { x: 15, y: 1, dir: 'down' }, label: 'Руины Зари' }
    ];
    return {
      id: 'village', name: 'Тихая Роща', short: 'Тихая Роща', zone: 'village', subtitle: 'Уютная деревня на перекрёстке трёх дорог',
      music: 'village', terrain: t.map((r) => r.join('')), buildings, npcs, props, exits, encounters: [], spawn: { x: 25, y: 8, dir: 'up' }
    };
  }

  function buildForest() {
    const t = grid(MAP_W, MAP_H, 'g');
    border(t, 'T');
    t[19][15] = t[19][16] = 'p';
    fill(t, 15, 17, 2, 2, 'p');
    fill(t, 9, 15, 8, 2, 'p');
    fill(t, 9, 11, 2, 6, 'p');
    fill(t, 9, 11, 11, 2, 'p');
    fill(t, 18, 8, 2, 5, 'p');
    fill(t, 13, 7, 7, 2, 'p');
    fill(t, 13, 5, 2, 4, 'p');
    fill(t, 10, 2, 10, 1, 'l');
    fill(t, 11, 3, 2, 3, 'l');
    fill(t, 17, 3, 2, 3, 'l');
    const patches = [[2, 11, 6, 4], [2, 17, 5, 2], [21, 10, 8, 5], [3, 6, 5, 4], [22, 3, 7, 4], [11, 17, 2, 2]];
    patches.forEach((p) => paintGrass(t, p[0], p[1], p[2], p[3], 'G'));
    const buildings = [];
    const props = [
      { kind: 'spring', x: 5, y: 16, w: 1, h: 1, solid: true, variant: 'forest', label: 'Лесной родник' },
      { kind: 'campfire', x: 3, y: 16, w: 1, h: 1, solid: true },
      { kind: 'sign', x: 8, y: 17, w: 1, h: 1, solid: true, text: 'Тропа ведёт на поляну Хранительницы. Высокая трава здесь так и шелестит...' },
      { kind: 'sign', x: 12, y: 6, w: 1, h: 1, solid: true, text: '«Смелость — это дружба, проверенная тишиной леса». — Лира' }
    ];
    const npcs = [
      { id: 'lira', name: 'Лира', title: 'Хранительница леса', x: 15, y: 4, dir: 'down', role: 'guardian', guardian: 'forest', seal: 'forest', palette: { coat: '#3d8766', pants: '#2f4d44', scarf: '#f4c34f', hat: '#2c6658', hair: '#5e3d2a', skin: '#f0c6a4' }, team: [['gribosha', 7], ['listik', 8]], coins: 140, intro: ['Я — Лира, хранительница Шёпот-леса.', 'Лес чувствует в тебе доброе сердце. Но древняя печать откроется лишь тому, кто сумеет постоять за своих друзей.', 'Покажи мне силу нашей связи. Начнём испытание!'], defeat: ['Лес признал тебя. Возьми Печать Леса — она твоя по праву.', 'Заботься о своих друзьях, и они ответят тебе тем же.'] },
      { id: 'borovik', name: 'Старый Боровик', title: 'лесной отшельник', x: 11, y: 13, dir: 'left', role: 'borovik', gift: 'forestGift', giftItem: 'sphere', giftCount: 3, palette: { coat: '#9a744c', pants: '#4f4439', scarf: '#8ab870', hat: '#6f5539', hair: '#d2cabd', skin: '#e9be98' }, intro: ['Ох, сколько лет я здесь живу... Высокая трава любит неожиданные встречи. Ослабь зверя в бою — и звёздная сфера поможет его поймать.', 'Держи немного сфер. Да не забудь: Камень силён против Грозы, а Природа — против Камня и Воды!'], repeat: ['Старый лес не терпит спешки. Отдохни у родника, потом снова в путь.'] }
    ];
    const exits = [{ x: 15, y: 19, w: 2, h: 1, to: 'village', spawn: { x: 15, y: 1, dir: 'down' }, label: 'Тихая Роща' }];
    const protect = {};
    protectCells(protect, [[15, 4], [11, 13], [5, 16], [3, 16], [8, 17], [12, 6]], 2);
    patches.forEach((p) => protectCells(protect, [[p[0] - 1, p[1] - 1], [p[0] + p[2], p[1] - 1], [p[0] - 1, p[1] + p[3]], [p[0] + p[2], p[1] + p[3]]], 0));
    protectCells(protect, [[10, 2], [19, 2], [10, 6], [19, 6]], 1);
    scatterTrees(t, 101, .34, protect);
    return {
      id: 'forest', name: 'Шёпот-лес', short: 'Шёпот-лес', zone: 'forest', subtitle: 'Здесь даже листья умеют хранить секреты',
      music: 'forest', terrain: t.map((r) => r.join('')), buildings, npcs, props, exits,
      encounters: [
        { species: 'gribosha', min: 3, max: 5, weight: 34 },
        { species: 'zarenyosh', min: 3, max: 5, weight: 24 },
        { species: 'svetik', min: 4, max: 6, weight: 18 },
        { species: 'listik', min: 4, max: 5, weight: 14 },
        { species: 'kaplyonysh', min: 4, max: 5, weight: 10 }
      ],
      spawn: { x: 15, y: 18, dir: 'up' }
    };
  }

  function buildLake() {
    const t = grid(MAP_W, MAP_H, 'g');
    border(t, 'T');
    for (let y = 1; y < MAP_H - 1; y++) for (let x = 1; x < MAP_W - 1; x++) {
      const v = Math.pow((x - 18) / 10.4, 2) + Math.pow((y - 10.5) / 6.8, 2);
      if (v < 1) t[y][x] = 'w';
      else if (v < 1.16) t[y][x] = 'm';
    }
    for (let y = 1; y < MAP_H - 1; y++) for (let x = 1; x < MAP_W - 1; x++) {
      if (Math.abs(x - 19) + Math.abs(y - 10) <= 4) t[y][x] = 'g';
    }
    for (let y = 1; y < MAP_H - 1; y++) for (let x = 1; x < MAP_W - 1; x++) {
      if (Math.abs(x - 19) + Math.abs(y - 10) <= 2) t[y][x] = 's';
    }
    fill(t, 8, 10, 8, 1, 'b');
    fill(t, 0, 9, 8, 2, 'p');
    fill(t, 5, 3, 2, 7, 'p');
    fill(t, 6, 11, 2, 8, 'p');
    t[0][15] = 'T';
    t[19][15] = 'T';
    const patches = [[2, 12, 4, 4], [2, 4, 3, 4], [9, 2, 5, 2], [21, 1, 6, 3], [29, 7, 2, 7], [2, 16, 4, 2], [26, 15, 4, 3]];
    patches.forEach((p) => paintGrass(t, p[0], p[1], p[2], p[3], 'G'));
    const props = [
      { kind: 'spring', x: 4, y: 8, w: 1, h: 1, solid: true, variant: 'lake', label: 'Озёрный родник' },
      { kind: 'sign', x: 1, y: 8, w: 1, h: 1, solid: true, text: 'Озёрный край. Мост ведёт к острову, где Хранитель Марк проверяет гостей.' },
      { kind: 'reeds', x: 2, y: 11, w: 1, h: 1, solid: false }
    ];
    const npcs = [
      { id: 'mark', name: 'Марк', title: 'Хранитель озера', x: 19, y: 9, dir: 'down', role: 'guardian', guardian: 'lake', seal: 'lake', palette: { coat: '#387ba8', pants: '#2a425a', scarf: '#f4d46a', hat: '#295378', hair: '#3e4036', skin: '#e9bd96' }, team: [['zhemchuzhka', 10], ['kaplyonysh', 11]], coins: 200, intro: ['Добро пожаловать на Остров Спокойствия. Я — Марк, хранитель здешних вод.', 'Озеро не любит суеты. Оно уважает тех, кто умеет ждать и вовремя действовать.', 'Покажи, чему научили тебя дороги!'], defeat: ['Волны сегодня на твоей стороне. Печать Озера — твоя.', 'Путь к Руинам Зари лежит через Тихую Рощу. Будь готов к жаркой встрече.'] },
      { id: 'korney', name: 'Дед Корней', title: 'рыбак-мечтатель', x: 4, y: 11, dir: 'right', role: 'korney', gift: 'lakeGift', giftItem: 'lux', giftCount: 2, palette: { coat: '#719bb0', pants: '#494b55', scarf: '#e8c167', hat: '#6f654a', hair: '#d7d0c7', skin: '#e7b993' }, intro: ['Тишина... Только поплавок дрожит. Красота!', 'Слышал, ты ловишь мирозверей? Держи пару Сияющих сфер. С ними даже строптивый зверь подобреет.', 'Только не забудь сначала ослабить его в бою. Сфера — не волшебная палочка!'], repeat: ['Клюёт или не клюёт — главное, чтобы друзья были рядом.'] }
    ];
    const exits = [{ x: 0, y: 9, w: 1, h: 2, to: 'village', spawn: { x: 30, y: 9, dir: 'left' }, label: 'Тихая Роща' }];
    const protect = {};
    protectCells(protect, [[19, 9], [4, 8], [4, 11], [1, 8]], 2);
    protectCells(protect, [[17, 8], [21, 8], [17, 12], [21, 12]], 1);
    patches.forEach((p) => protectCells(protect, [[p[0] - 1, p[1] - 1], [p[0] + p[2], p[1] - 1], [p[0] - 1, p[1] + p[3]], [p[0] + p[2], p[1] + p[3]]], 0));
    scatterTrees(t, 211, .30, protect);
    return {
      id: 'lake', name: 'Озёрный край', short: 'Озёрный край', zone: 'lake', subtitle: 'Бирюзовая гладь, тёплый песок и старый деревянный мост',
      music: 'lake', terrain: t.map((r) => r.join('')), buildings: [], npcs, props, exits,
      encounters: [
        { species: 'zhemchuzhka', min: 6, max: 8, weight: 34 },
        { species: 'zarenyosh', min: 6, max: 8, weight: 20 },
        { species: 'kaplyonysh', min: 6, max: 7, weight: 16 },
        { species: 'svetik', min: 6, max: 8, weight: 16 },
        { species: 'gribosha', min: 6, max: 8, weight: 14 }
      ],
      spawn: { x: 1, y: 9, dir: 'right' }
    };
  }

  function buildRuins() {
    const t = grid(MAP_W, MAP_H, 'g');
    border(t, 'c');
    t[0][15] = t[0][16] = 'p';
    fill(t, 14, 1, 4, 7, 's');
    fill(t, 12, 8, 8, 4, 's');
    fill(t, 19, 10, 6, 2, 's');
    fill(t, 22, 8, 3, 2, 's');
    const patches = [[2, 3, 7, 5], [23, 2, 6, 5], [3, 12, 7, 6], [22, 12, 6, 5], [2, 9, 4, 2]];
    patches.forEach((p) => paintGrass(t, p[0], p[1], p[2], p[3], 'G'));
    const props = [
      { kind: 'spring', x: 23, y: 8, w: 1, h: 1, solid: true, variant: 'ruins', label: 'Кристалл Зари' },
      { kind: 'pillar', x: 11, y: 8, w: 1, h: 1, solid: true },
      { kind: 'pillar', x: 11, y: 11, w: 1, h: 1, solid: true },
      { kind: 'pillar', x: 20, y: 8, w: 1, h: 1, solid: true },
      { kind: 'pillar', x: 20, y: 11, w: 1, h: 1, solid: true },
      { kind: 'crystal', x: 10, y: 5, w: 1, h: 1, solid: true },
      { kind: 'crystal', x: 21, y: 5, w: 1, h: 1, solid: true },
      { kind: 'crystal', x: 10, y: 15, w: 1, h: 1, solid: true },
      { kind: 'crystal', x: 21, y: 15, w: 1, h: 1, solid: true },
      { kind: 'sign', x: 18, y: 1, w: 1, h: 1, solid: true, text: 'Руины Зари. Алтарь пробуждается, когда собраны три печати: Леса, Озера и Рун.' },
      { kind: 'sign', x: 18, y: 7, w: 1, h: 1, solid: true, text: '«Свет Зари не принадлежит никому — и потому принадлежит всем».' }
    ];
    const buildings = [
      { kind: 'altar', id: 'altar', name: 'Алтарь Зари', x: 14, y: 2, w: 3, h: 2, action: 'altar', label: 'Алтарь Зари' }
    ];
    const npcs = [
      { id: 'roksana', name: 'Роксана', title: 'Хранительница Рун', x: 17, y: 9, dir: 'down', role: 'guardian', guardian: 'ruins', seal: 'ruins', palette: { coat: '#775694', pants: '#3c314f', scarf: '#f2c157', hat: '#4f3b66', hair: '#383040', skin: '#e3b38f' }, team: [['glybun', 11], ['drevolap', 11]], coins: 280, intro: ['Кто осмелился потревожить сон Руин? Ах, это ты, собиратель печатей...', 'Я — Роксана, последняя хранительница. Камень и лес научили меня стойкости.', 'Докажи, что достоин алтаря. В бой!'], defeat: ['Достойно. Печать Рун твоя, а вместе с ней — ключ к алтарю.', 'Когда три печати соединятся, алтарь явит Духа Зари. Это будет самое трудное испытание.'] },
      { id: 'orf', name: 'Летописец Орф', title: 'хранитель древних книг', x: 11, y: 12, dir: 'right', role: 'orf', gift: 'ruinsGift', giftItem: 'elixir', giftCount: 2, palette: { coat: '#9a865f', pants: '#4c4339', scarf: '#c9d29c', hat: '#7b6548', hair: '#b6ada0', skin: '#ebc09b' }, intro: ['О, путешественник! Рукописи говорят, что Дух Зари — не злой и не добрый. Он — зеркало сердца.', 'Собери все три печати и коснись алтаря. Только подготовь команду как следует!', 'Возьми два Лунных эликсира. Пусть они пригодятся в решающий час.'], repeat: ['На севере площади, за хранительницей, спит алтарь. Три печати разбудят его.'] }
    ];
    const exits = [{ x: 15, y: 0, w: 2, h: 1, to: 'village', spawn: { x: 15, y: 18, dir: 'up' }, label: 'Тихая Роща' }];
    const protect = {};
    protectCells(protect, [[17, 9], [11, 12], [23, 8], [11, 8], [11, 11], [20, 8], [20, 11], [10, 5], [21, 5], [10, 15], [21, 15], [18, 1], [18, 7]], 2);
    patches.forEach((p) => protectCells(protect, [[p[0] - 1, p[1] - 1], [p[0] + p[2], p[1] - 1], [p[0] - 1, p[1] + p[3]], [p[0] + p[2], p[1] + p[3]]], 0));
    for (let y = 1; y < MAP_H - 1; y++) for (let x = 1; x < MAP_W - 1; x++) {
      if (t[y][x] !== 'g') continue;
      const k = [x, y].join(',');
      if (protect[k]) continue;
      let blocked = false;
      for (let dy = -1; dy <= 1 && !blocked; dy++) for (let dx = -1; dx <= 1; dx++) if (t[y + dy][x + dx] !== 'g') { blocked = true; break; }
      if (blocked) continue;
      const h = hash2(x, y, 307);
      if (h < .045) t[y][x] = 'T';
      else if (h < .17) t[y][x] = 'r';
    }
    return {
      id: 'ruins', name: 'Руины Зари', short: 'Руины Зари', zone: 'ruins', subtitle: 'Камни помнят первый рассвет',
      music: 'ruins', terrain: t.map((r) => r.join('')), buildings, npcs, props, exits,
      encounters: [
        { species: 'glybun', min: 9, max: 11, weight: 34 },
        { species: 'zarenyosh', min: 9, max: 11, weight: 22 },
        { species: 'iskra', min: 9, max: 10, weight: 16 },
        { species: 'svetik', min: 10, max: 12, weight: 16 },
        { species: 'gribosha', min: 9, max: 11, weight: 12 }
      ],
      spawn: { x: 15, y: 1, dir: 'down' }
    };
  }

  let MAPS_CACHE = null;
  function getMaps() {
    if (!MAPS_CACHE) {
      const list = { village: buildVillage(), forest: buildForest(), lake: buildLake(), ruins: buildRuins() };
      Object.keys(list).forEach((id) => {
        const m = list[id];
        m.width = MAP_W;
        m.height = MAP_H;
        m.solid = {};
        m.buildings.forEach((b) => {
          for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) m.solid[x + ',' + y] = true;
        });
        m.props.forEach((p) => {
          const w = p.w || 1, h = p.h || 1;
          for (let y = p.y; y < p.y + h; y++) for (let x = p.x; x < p.x + w; x++) {
            if (SOLID_TILE[m.terrain[y][x]]) console.warn('Объект ' + p.kind + ' в ' + id + ' стоит на непроходимой клетке', x, y);
            if (p.solid) m.solid[x + ',' + y] = true;
          }
        });
        m.npcs.forEach((n) => {
          if (SOLID_TILE[m.terrain[n.y][n.x]]) console.warn('NPC ' + n.id + ' в ' + id + ' стоит на непроходимой клетке', n.x, n.y);
        });
      });
      MAPS_CACHE = list;
    }
    return MAPS_CACHE;
  }

  window.MZData = {
    TYPE_ORDER, TYPES, MOVES, SPECIES, STARTERS, ITEMS, SEALS,
    xpNeeded, getMaxHp, getStat, createMon, movesFor, moveInst, healMon, reviveAll,
    getMaps, SOLID_TILE, MAP_W, MAP_H
  };
})();
