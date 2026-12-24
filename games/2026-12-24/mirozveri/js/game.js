/* Мирозвери: Тайна трёх печатей — игровая логика, интерфейс, звук и сохранение. */
(function () {
  'use strict';

  const D = window.MZData, A = window.MZArt, WA = window.MZWorldArt;
  const { SPECIES, MOVES, TYPES, ITEMS, SEALS, STARTERS, TYPE_ORDER } = D;
  const maps = D.getMaps();
  const TILE = 48, VIEW_W = 960, VIEW_H = 600, TAU = Math.PI * 2;
  const SAVE_KEY = 'mirozveri_save_v1';
  const MUTE_KEY = 'mirozveri_muted_v1';
  const MOVE_MS = 150;
  const ENCOUNTER_RATE = .15;
  const WEAK = {};
  TYPE_ORDER.forEach((a) => { TYPES[a].strong.forEach((d) => { (WEAK[d] = WEAK[d] || []).push(a); }); });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function nameOf(mon) { return SPECIES[mon.species].name; }
  function typeColor(t) { return (TYPES[t] && TYPES[t].color) || '#888888'; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function randInt(a, b) { return Math.floor(a + Math.random() * (b - a + 1)); }
  function delay(ms) { return new Promise((res) => setTimeout(res, ms)); }
  function initialOf(name) {
    const parts = String(name || '✦').trim().split(/\s+/);
    const p = parts.length > 1 ? parts[parts.length - 1] : parts[0];
    return (p && p.charAt(0).toUpperCase()) || '✦';
  }
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    if (h > 0) return h + ' ч ' + m + ' мин';
    return Math.max(0, m) + ' мин ' + String(s % 60).padStart(2, '0') + ' с';
  }
  function hpClass(pct) { return pct <= 25 ? 'low' : pct <= 55 ? 'mid' : ''; }
  function hpPercent(mon) { return clamp(Math.round((mon.hp / D.getMaxHp(mon)) * 100), 0, 100); }
  function addItem(id, count) { state.bag[id] = (state.bag[id] || 0) + (count || 1); }
  function bagCount(id) { return (state && state.bag[id]) || 0; }
  function markSeen(id) { if (state && !state.seen.includes(id)) state.seen.push(id); }
  function markCaught(id) { if (state && !state.caught.includes(id)) state.caught.push(id); }

  /* ═══════════════════════ ЗВУК ═══════════════════════ */

  const NOTE_BASE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  function midiOf(name) {
    if (!name || name === '.') return null;
    const m = /^([A-G]#?)(-?\d)$/.exec(name);
    if (!m) return null;
    return 12 * (parseInt(m[2], 10) + 1) + NOTE_BASE[m[1]];
  }
  function freqOf(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
  function parseMelody(str) { return str.replace(/\|/g, ' ').trim().split(/\s+/).map(midiOf); }
  function parseBass(str) { return str.replace(/\|/g, ' ').trim().split(/\s+/).map(midiOf); }
  function parseChords(groups) { return groups.map((g) => g.trim().split(/\s+/).map(midiOf)); }

  const TRACKS = {
    title: {
      bpm: 86, lead: 'triangle', leadGain: .07, arpGain: .032, bassGain: .075, drum: false,
      melody: parseMelody('G4 . B4 D5 E5 D5 B4 . | A4 . C5 E5 G5 E5 D5 . | B4 . D5 G5 A5 G5 E5 D5 | C5 D5 E5 D5 B4 A4 G4 .'),
      chords: parseChords(['G3 B3 D4', 'E3 G3 B3', 'C3 E3 G3', 'D3 F#3 A3']),
      bass: parseBass('G2 G2 D3 D3 E2 E2 C3 C3 D2 D2 A2 A2 G2 G2 D3 D3')
    },
    village: {
      bpm: 106, lead: 'triangle', leadGain: .062, arpGain: .026, bassGain: .07, drum: false,
      melody: parseMelody('D5 E5 G5 E5 D5 B4 A4 B4 | D5 E5 G5 A5 G5 E5 D5 . | B4 D5 E5 D5 B4 A4 G4 A4 | B4 A4 G4 E4 D4 . . .'),
      chords: parseChords(['G3 B3 D4', 'D3 F#3 A3', 'E3 G3 B3', 'C3 E3 G3']),
      bass: parseBass('G2 G2 D3 D3 D2 D2 A2 A2 E2 E2 B2 B2 C3 C3 G2 G2')
    },
    forest: {
      bpm: 96, lead: 'triangle', leadGain: .064, arpGain: .03, bassGain: .07, drum: false,
      melody: parseMelody('E5 . G5 B5 A5 G5 E5 . | D5 . E5 G5 E5 D5 B4 . | E5 G5 B5 D6 B5 A5 G5 E5 | D5 E5 G5 E5 D5 B4 . .'),
      chords: parseChords(['E3 G3 B3', 'C3 E3 G3', 'G3 B3 D4', 'D3 F#3 A3']),
      bass: parseBass('E2 E2 B2 B2 C3 C3 G2 G2 G2 G2 D3 D3 D3 D3 B2 B2')
    },
    lake: {
      bpm: 92, lead: 'triangle', leadGain: .064, arpGain: .034, bassGain: .07, drum: false,
      melody: parseMelody('G4 B4 D5 E5 D5 B4 A4 . | B4 D5 E5 G5 E5 D5 B4 . | C5 E5 G5 E5 D5 B4 A4 G4 | A4 B4 D5 B4 A4 G4 . .'),
      chords: parseChords(['G3 B3 D4', 'E3 G3 B3', 'C3 E3 G3', 'D3 F#3 A3']),
      bass: parseBass('G2 G2 D3 D3 E2 E2 B2 B2 C3 C3 G2 G2 D3 D3 A2 A2')
    },
    ruins: {
      bpm: 90, lead: 'triangle', leadGain: .064, arpGain: .032, bassGain: .07, drum: false,
      melody: parseMelody('E4 . B4 E5 D5 C5 B4 . | G4 . C5 E5 D5 C5 A4 . | B4 C5 D5 E5 G5 E5 D5 B4 | C5 B4 A4 G4 F#4 . E4 .'),
      chords: parseChords(['E3 G3 B3', 'C3 E3 G3', 'G3 B3 D4', 'B2 D3 F#3']),
      bass: parseBass('E2 E2 B2 B2 C3 C3 G2 G2 G2 G2 D3 D3 B2 B2 F#2 F#2')
    },
    battle: {
      bpm: 136, lead: 'square', leadGain: .04, arpGain: .024, bassGain: .08, drum: true,
      melody: parseMelody('E5 B4 E5 G5 A5 G5 E5 D5 | B4 D5 E5 G5 E5 D5 B4 . | E5 G5 B5 A5 G5 E5 D5 E5 | D5 B4 D5 E5 B4 G4 B4 .'),
      chords: parseChords(['E3 G3 B3', 'C3 E3 G3', 'G3 B3 D4', 'D3 F#3 A3']),
      bass: parseBass('E2 E2 B2 B2 C3 C3 G2 G2 G2 G2 D3 D3 D3 D3 B2 B2')
    },
    final: {
      bpm: 146, lead: 'square', leadGain: .042, arpGain: .026, bassGain: .085, drum: true,
      melody: parseMelody('E5 . B4 E5 F#5 G5 F#5 E5 | D5 . A4 D5 E5 F#5 E5 D5 | C5 E5 G5 C6 B5 G5 E5 G5 | F#5 E5 D5 C5 B4 . B4 .'),
      chords: parseChords(['E3 G3 B3', 'C3 E3 G3', 'G3 B3 D4', 'D3 F#3 A3']),
      bass: parseBass('E2 E2 E2 E2 C3 C3 C3 C3 G2 G2 G2 G2 D3 D3 D3 D3')
    }
  };

  let audioCtx = null, audioMaster = null, musicGain = null, musicTimer = null;
  let musicMode = 'title', musicStep = 0, musicNext = 0;
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { /* ignore */ }

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { audioCtx = new AC(); } catch (e) { return false; }
      audioMaster = audioCtx.createGain();
      audioMaster.gain.value = muted ? 0 : .34;
      audioMaster.connect(audioCtx.destination);
      musicGain = audioCtx.createGain();
      musicGain.gain.value = .62;
      musicGain.connect(audioMaster);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return true;
  }
  function unlockAudio() {
    if (!ensureAudio()) return;
    if (!musicTimer) {
      musicNext = 0;
      musicTimer = setInterval(scheduleMusic, 60);
    }
  }
  function noteAt(freq, when, dur, type, gain, slideTo, dest) {
    if (!audioCtx) return;
    try {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(Math.max(20, freq), when);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), when + dur);
      g.gain.setValueAtTime(.0001, when);
      g.gain.exponentialRampToValueAtTime(Math.max(.0002, gain || .05), when + .012);
      g.gain.exponentialRampToValueAtTime(.0001, when + dur + .03);
      o.connect(g); g.connect(dest || audioMaster);
      o.start(when); o.stop(when + dur + .06);
    } catch (e) { /* звук не критичен для игры */ }
  }
  function kickAt(when, gain, dest) {
    if (!audioCtx) return;
    noteAt(96, when, .12, 'sine', gain || .04, 42, dest || audioMaster);
  }
  function scheduleMusic() {
    if (!audioCtx || !musicGain || muted || !audioCtx) return;
    const tr = TRACKS[musicMode];
    if (!tr || !tr.melody.length) return;
    const stepDur = 30 / tr.bpm;
    if (musicNext < audioCtx.currentTime - .35) musicNext = audioCtx.currentTime + .05;
    let guard = 0;
    while (musicNext < audioCtx.currentTime + .22 && guard++ < 8) {
      const st = musicStep % 32;
      const mel = tr.melody[st % tr.melody.length];
      if (mel != null) noteAt(freqOf(mel), musicNext, stepDur * .82, tr.lead, tr.leadGain, null, musicGain);
      if (st % 2 === 0) {
        const bn = tr.bass[Math.floor(st / 2) % tr.bass.length];
        if (bn != null) noteAt(freqOf(bn), musicNext, stepDur * 1.55, 'triangle', tr.bassGain, null, musicGain);
      }
      const chord = tr.chords[Math.floor(st / 8) % tr.chords.length];
      if (chord && chord.length) {
        const cn = chord[st % chord.length];
        if (cn != null) noteAt(freqOf(cn + 12), musicNext, stepDur * .95, 'sine', tr.arpGain, null, musicGain);
      }
      if (tr.drum) kickAt(musicNext, st % 4 === 0 ? .036 : .018, musicGain);
      musicStep++; musicNext += stepDur;
    }
  }
  function setMusic(mode) {
    if (!TRACKS[mode]) mode = 'title';
    if (musicMode !== mode) {
      musicMode = mode; musicStep = 0;
      musicNext = audioCtx ? audioCtx.currentTime + .06 : 0;
    }
    updateSoundButtons();
  }
  function updateSoundButtons() {
    const glyph = muted ? '∅' : '♪';
    for (const id of ['sound-icon', 'battle-sound']) {
      const b = document.getElementById(id);
      if (b) {
        if (id === 'sound-icon') b.textContent = glyph; else b.textContent = glyph;
        b.title = muted ? 'Включить звук' : 'Выключить звук';
        if (id === 'battle-sound') b.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
      }
    }
    const sb = el['btn-sound'];
    if (sb) sb.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
  }
  function toggleMute() {
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (e) { /* ignore */ }
    if (ensureAudio() && audioMaster) audioMaster.gain.value = muted ? 0 : .34;
    if (!muted) unlockAudio();
    updateSoundButtons();
    if (!muted) sfx('click');
  }
  function sfx(name) {
    if (!ensureAudio() || muted || !audioCtx) return;
    const t = audioCtx.currentTime + .004, dest = audioMaster;
    const n = (freq, dx, dur, type, gain, slide) => noteAt(freq, t + dx, dur, type, gain, slide, dest);
    switch (name) {
      case 'click': n(640, 0, .045, 'triangle', .04, 760); break;
      case 'open': n(520, 0, .06, 'triangle', .045, 720); n(780, .06, .08, 'triangle', .03, 840); break;
      case 'confirm': n(520, 0, .07, 'triangle', .05, 660); n(780, .07, .10, 'triangle', .045, 1040); break;
      case 'cancel': n(430, 0, .07, 'triangle', .045, 260); break;
      case 'error': n(180, 0, .12, 'sawtooth', .045, 140); break;
      case 'step': n(130, 0, .035, 'sine', .016, 90); break;
      case 'zone': n(392, 0, .14, 'triangle', .045, 523); n(523, .12, .14, 'triangle', .04, 659); n(659, .24, .22, 'triangle', .04, 784); break;
      case 'encounter': n(520, 0, .07, 'square', .045, 880); n(880, .08, .07, 'square', .035, 660); n(660, .16, .12, 'square', .04, 1040); break;
      case 'guardian': n(220, 0, .22, 'sawtooth', .04, 165); n(330, .22, .24, 'sawtooth', .04, 494); break;
      case 'final': n(146, 0, .45, 'sawtooth', .045, 110); n(294, .3, .5, 'triangle', .045, 440); n(587, .6, .5, 'triangle', .04, 880); break;
      case 'whoosh': n(280, 0, .11, 'sawtooth', .028, 130); break;
      case 'hit': n(150, 0, .15, 'sawtooth', .07, 55); n(260, 0, .08, 'square', .035, 120); break;
      case 'super': n(420, 0, .09, 'square', .045, 700); n(700, .08, .12, 'square', .045, 1050); n(1100, .17, .14, 'triangle', .04, 1400); break;
      case 'weak': n(240, 0, .14, 'triangle', .045, 150); break;
      case 'miss': n(330, 0, .15, 'triangle', .035, 180); break;
      case 'faint': n(360, 0, .11, 'triangle', .05, 260); n(260, .1, .14, 'triangle', .045, 180); n(180, .22, .26, 'triangle', .04, 80); break;
      case 'heal': [523, 659, 784, 1047].forEach((f, i) => n(f, i * .09, .22, 'sine', .05, f * 1.02)); break;
      case 'levelUp': [440, 554, 659, 880, 1109].forEach((f, i) => n(f, i * .075, .2, 'triangle', .05, f * 1.01)); break;
      case 'victory': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => n(f, i * .12, .35, 'triangle', .055, f)); break;
      case 'gift': n(660, 0, .08, 'triangle', .045, 880); n(880, .08, .14, 'triangle', .045, 1320); break;
      case 'buy': n(880, 0, .06, 'square', .035, 1175); n(1320, .07, .1, 'triangle', .04, 1320); break;
      case 'seal': [523, 659, 784, 1047, 1319].forEach((f, i) => n(f, i * .13, .36, 'triangle', .055, f)); break;
      case 'run': n(260, 0, .06, 'triangle', .035, 520); n(520, .07, .10, 'triangle', .035, 780); break;
      case 'catchThrow': n(300, 0, .22, 'sine', .04, 700); break;
      case 'catchSuck': n(720, 0, .22, 'triangle', .04, 140); break;
      case 'catchShake': n(180, 0, .07, 'square', .04, 140); n(140, .13, .07, 'square', .035, 120); break;
      case 'catchSuccess': [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => n(f, i * .085, .3, 'triangle', .055, f)); break;
      case 'catchBreak': n(420, 0, .08, 'sawtooth', .045, 240); n(240, .1, .15, 'sawtooth', .04, 110); break;
    }
  }

  /* ═══════════════════════ СОСТОЯНИЕ, DOM ═══════════════════════ */

  let state = null, world = null, battle = null, dialogue = null, overlay = null, starterPick = null;
  let gameActive = false, lastFrame = 0, memorySave = null;
  let selectedTeamUid = null, selectedBagItem = null, promptKey = '';
  const keysDown = new Set();
  const heldDirs = [];
  const touchPointers = new Map();
  const el = {};

  function cacheEls() {
    [
      'title-screen', 'game-screen', 'battle-screen', 'world', 'btn-new', 'btn-continue', 'btn-howto', 'continue-meta',
      'overlay-root', 'toast-root', 'dialogue-layer', 'dialogue-box', 'dialogue-avatar', 'dialogue-name', 'dialogue-title', 'dialogue-text',
      'hud-area', 'hud-coins', 'hud-seals', 'sound-icon', 'btn-sound', 'stage-frame', 'stage-area-name', 'stage-goal-text',
      'zone-banner', 'zone-banner-name', 'zone-banner-sub', 'interact-prompt', 'interact-text', 'map-fade', 'encounter-flash',
      'side-quest-text', 'side-seals', 'side-team', 'side-tip',
      'battle-mode-label', 'battle-place', 'battle-sound', 'battle-arena', 'battle-bg', 'battlefield', 'enemy-hud', 'player-hud',
      'enemy-sprite', 'player-sprite', 'battle-fx', 'battle-ball', 'battle-turn-banner', 'battle-speaker', 'battle-text',
      'battle-message', 'battle-controls', 'battle-announcer', 'touch-action', 'touch-quest'
    ].forEach((id) => { el[id] = document.getElementById(id); });
  }

  function normalizeSave(s) {
    if (!s || s.version !== 1 || !Array.isArray(s.party) || !s.party.length) return null;
    s.bag = s.bag || {};
    ['sphere', 'lux', 'potion', 'elixir'].forEach((k) => { s.bag[k] = Math.max(0, Number(s.bag[k]) || 0); });
    s.box = Array.isArray(s.box) ? s.box : [];
    s.seals = Array.isArray(s.seals) ? s.seals.filter((x) => SEALS.some((q) => q.id === x)) : [];
    s.flags = s.flags || {};
    s.seen = Array.isArray(s.seen) ? s.seen.filter((x) => SPECIES[x]) : [];
    s.caught = Array.isArray(s.caught) ? s.caught.filter((x) => SPECIES[x]) : [];
    s.coins = Math.max(0, Number(s.coins) || 0);
    s.steps = Number(s.steps) || 0;
    s.battlesWon = Number(s.battlesWon) || 0;
    s.playSeconds = Number(s.playSeconds) || 0;
    if (!s.startedAt) s.startedAt = Date.now();
    s.party.concat(s.box).forEach((m, i) => {
      if (!m.uid) m.uid = 'm' + Date.now().toString(36) + '-' + i + '-' + Math.floor(Math.random() * 1e5);
      if (!SPECIES[m.species]) m.species = 'gribosha';
      m.level = clamp(Number(m.level) || 1, 1, 40);
      if (!Array.isArray(m.moves) || !m.moves.length) m.moves = D.movesFor(m.species, m.level);
      m.moves = m.moves.filter((mv) => mv && MOVES[mv.id]).map((mv) => ({ id: mv.id, pp: clamp(Number(mv.pp) || 0, 0, MOVES[mv.id].pp) }));
      if (!m.moves.length) m.moves = D.movesFor(m.species, m.level);
      m.hp = clamp(Number(m.hp) == null ? D.getMaxHp(m) : Number(m.hp), 0, D.getMaxHp(m));
      m.xp = Math.max(0, Number(m.xp) || 0);
    });
    if (!s.party.some((m) => m.hp > 0)) D.reviveAll(s.party);
    if (!s.pos || !maps[s.pos.map]) s.pos = { map: 'village', x: 25, y: 8, dir: 'up' };
    if (!s.seen.length) s.seen = [s.party[0].species];
    if (!s.caught.length) s.caught = [s.party[0].species];
    return s;
  }
  function loadSave() {
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (e) { /* ignore */ }
    if (!raw) raw = memorySave;
    if (!raw) return null;
    try { return normalizeSave(JSON.parse(raw)); } catch (e) { return null; }
  }
  function saveGame(silent) {
    if (!state) return;
    const json = JSON.stringify(state);
    memorySave = json;
    try { localStorage.setItem(SAVE_KEY, json); } catch (e) { /* играем без сохранения, если хранилище недоступно */ }
    if (!silent) toast('Игра сохранена', '✦');
  }

  /* ═══════════════════════ УВЕДОМЛЕНИЯ ═══════════════════════ */

  function toast(text, glyph) {
    const root = el['toast-root'];
    if (!root) return;
    while (root.children.length >= 3) root.removeChild(root.firstElementChild);
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<span class="toast-icon">' + esc(glyph || '✦') + '</span><span>' + esc(text) + '</span>';
    root.appendChild(t);
    setTimeout(() => {
      t.classList.add('is-leaving');
      setTimeout(() => { if (t.parentNode) t.parentNode.removeChild(t); }, 270);
    }, 2700);
  }

  /* ═══════════════════════ ТИТУЛЬНЫЙ ЭКРАН ═══════════════════════ */

  function fillHeroArt() {
    document.querySelectorAll('[data-hero-art]').forEach((n) => { n.innerHTML = A.monsterArt(n.dataset.heroArt); });
  }
  function refreshTitle() {
    const s = loadSave();
    el['btn-continue'].disabled = !s;
    if (s) {
      const mapName = (maps[s.pos.map] || maps.village).name;
      const lead = s.party[0];
      el['continue-meta'].textContent = 'Сохранение: ' + mapName + ' · ' + nameOf(lead) + ', ур. ' + lead.level + ' · печатей ' + s.seals.length + ' / 3';
    } else {
      el['continue-meta'].textContent = 'Новое приключение начнётся с выбора первого друга.';
    }
  }
  function showTitle() {
    gameActive = false; world = null; battle = null; dialogue = null; overlay = null;
    el['game-screen'].classList.add('hidden'); el['battle-screen'].classList.add('hidden');
    el['dialogue-layer'].classList.add('hidden'); el['overlay-root'].classList.add('hidden'); el['overlay-root'].innerHTML = '';
    el['title-screen'].classList.remove('hidden');
    refreshTitle(); setMusic('title');
  }

  function openStarterSelect() {
    starterPick = null;
    showOverlay(renderStarterHtml(), { type: 'starter', closable: true, onClose: () => { starterPick = null; refreshTitle(); } });
  }
  function renderStarterHtml() {
    const soft = { iskra: 'rgba(255,167,82,.52)', listik: 'rgba(123,205,116,.48)', kaplyonysh: 'rgba(95,184,235,.5)' };
    const bar = { iskra: '#e98249', listik: '#56a86f', kaplyonysh: '#4195cc' };
    const cards = STARTERS.map((id) => {
      const sp = SPECIES[id];
      const stats = [
        ['Атака', Math.round(sp.base.atk / 80 * 100)],
        ['Защита', Math.round(sp.base.def / 80 * 100)],
        ['Скорость', Math.round(sp.base.spd / 80 * 100)]
      ];
      return '<button type="button" class="starter-card" data-starter="' + id + '" aria-pressed="false" style="--start-soft:' + soft[id] + ';--start-bar:' + bar[id] + '">' +
        '<span class="starter-art">' + A.monsterArt(id) + '</span>' +
        '<span class="starter-info">' +
        '<span class="starter-heading"><span class="starter-name">' + esc(sp.name) + '</span><span class="starter-tag">' + esc(sp.tag || '') + '</span></span>' +
        '<span class="starter-types">' + sp.types.map((t) => A.typeBadge(t)).join('') + '</span>' +
        '<span class="starter-desc">' + esc(sp.desc) + '</span>' +
        stats.map(([n, v]) => '<span class="starter-stat"><span>' + n + '</span><i><b style="width:' + v + '%"></b></i></span>').join('') +
        '<span class="starter-pick">Выбрать</span>' +
        '</span></button>';
    }).join('');
    return '<div class="modal modal-starter" role="dialog" aria-modal="true" aria-labelledby="starter-title">' +
      '<div class="modal-panel">' +
      '<div class="modal-head"><div class="modal-title-wrap"><p class="modal-eyebrow">Профессор Ива представляет</p><h2 class="modal-title" id="starter-title">Кто станет вашим первым другом?</h2><p class="modal-sub">У каждого — свой характер и стихия. Выберите того, кто откликнется сердцу. Других мирозверей можно поймать в высокой траве.</p></div><button class="modal-close" type="button" data-modal-close aria-label="Закрыть">×</button></div>' +
      '<div class="modal-body"><div class="starter-grid">' + cards + '</div>' +
      '<div class="starter-foot"><p>Стихии работают по кругу: Природа сильна против Воды и Камня, Вода — против Огня и Камня, Огонь — против Природы, Гроза — против Воды, Камень — против Грозы. Не бойтесь экспериментировать!</p>' +
      '<button class="btn btn-gold btn-xl" id="confirm-starter" type="button" disabled>Выберите друга</button></div></div>' +
      '</div></div>';
  }
  function selectStarter(id) {
    if (!STARTERS.includes(id)) return;
    starterPick = id;
    el['overlay-root'].querySelectorAll('.starter-card').forEach((card) => {
      const on = card.dataset.starter === id;
      card.classList.toggle('is-selected', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
      const pick = card.querySelector('.starter-pick');
      if (pick) pick.textContent = on ? '✓ Ваш выбор' : 'Выбрать';
    });
    const btn = el['overlay-root'].querySelector('#confirm-starter');
    if (btn) { btn.disabled = false; btn.textContent = 'В путь с ' + SPECIES[id].name + '!'; }
    sfx('click');
  }
  function beginNewGame(starterId) {
    if (!STARTERS.includes(starterId)) return;
    const starter = D.createMon(starterId, 5);
    state = {
      version: 1, startedAt: Date.now(),
      pos: { map: 'village', x: 25, y: 8, dir: 'up' },
      party: [starter], box: [],
      bag: { sphere: 6, lux: 1, potion: 3, elixir: 0 },
      coins: 120, seals: [], flags: {}, seen: [starterId], caught: [starterId],
      steps: 0, battlesWon: 0, playSeconds: 0
    };
    closeOverlay(true); starterPick = null; dialogue = null; battle = null; world = null;
    el['title-screen'].classList.add('hidden'); el['overlay-root'].classList.add('hidden');
    el['battle-screen'].classList.add('hidden'); el['dialogue-layer'].classList.add('hidden');
    el['game-screen'].classList.remove('hidden'); gameActive = true;
    loadMap('village', state.pos, { banner: true, grace: 2 });
    saveGame(true);
    openDialogue({
      speaker: 'Профессор Ива', title: 'исследователь мирозверей',
      lines: [
        'Добро пожаловать в Изумрудный край! Я — профессор Ива, изучаю удивительных созданий — мирозверей.',
        'Три древние печати — Леса, Озера и Рун — хранят равновесие этих земель. Их стражи ждут достойных.',
        'Начните с Шёпот-леса на севере. Ослабляйте диких мирозверей в бою и ловите их сферами. И помните: ваши друзья — ваша главная сила!'
      ],
      onDone: () => {
        if (!state) return;
        state.flags.metIva = true; saveGame(true);
        toast('Совет: ищите хранителей по золотым меткам', '✦');
      }
    });
  }
  function startGameFromSave(save) {
    const s = normalizeSave(save);
    if (!s) { toast('Сохранение не найдено', '✦'); refreshTitle(); return; }
    state = s; closeOverlay(true); starterPick = null; dialogue = null; battle = null; world = null;
    el['dialogue-layer'].classList.add('hidden'); el['battle-screen'].classList.add('hidden');
    el['title-screen'].classList.add('hidden'); el['game-screen'].classList.remove('hidden'); gameActive = true;
    const p = state.pos;
    loadMap(p.map, { x: p.x, y: p.y, dir: p.dir || 'down' }, { banner: true, grace: 2 });
    updateHud();
    toast('С возвращением! ' + nameOf(state.party[0]) + ' уже заждался', '✦');
    saveGame(true);
  }

  /* ═══════════════════════ ДИАЛОГИ ═══════════════════════ */

  function openDialogue(opts) {
    if (battle) return;
    if (overlay) closeOverlay(true);
    dialogue = {
      speaker: opts.speaker || '', title: opts.title || '',
      avatar: opts.avatar || initialOf(opts.speaker), special: !!opts.special,
      lines: (Array.isArray(opts.lines) ? opts.lines : [String(opts.lines || '')]).slice(),
      idx: 0, onDone: opts.onDone || null
    };
    clearHeld(); sfx('open');
    el['dialogue-layer'].classList.remove('hidden');
    renderDialogue();
  }
  function renderDialogue() {
    if (!dialogue) return;
    const av = el['dialogue-avatar'];
    av.textContent = dialogue.avatar.length > 2 ? '✦' : dialogue.avatar;
    av.classList.toggle('is-special', !!dialogue.special);
    el['dialogue-name'].textContent = dialogue.speaker;
    el['dialogue-title'].textContent = dialogue.title;
    el['dialogue-text'].textContent = dialogue.lines[dialogue.idx] || '';
  }
  function advanceDialogue() {
    if (!dialogue) return;
    if (dialogue.idx < dialogue.lines.length - 1) {
      dialogue.idx++; renderDialogue(); sfx('click');
      return;
    }
    const cb = dialogue.onDone;
    dialogue = null;
    el['dialogue-layer'].classList.add('hidden');
    if (document.activeElement && document.activeElement.blur) { try { document.activeElement.blur(); } catch (e) { /* ignore */ } }
    sfx('click');
    if (cb) cb();
  }
  function cancelDialogue() {
    if (!dialogue) return;
    dialogue = null; el['dialogue-layer'].classList.add('hidden');
    clearHeld();
  }

  /* ═══════════════════════ ОВЕРЛЕИ ═══════════════════════ */

  function showOverlay(html, opts) {
    opts = opts || {};
    overlay = { type: opts.type || 'info', closable: opts.closable !== false, onClose: opts.onClose || null, onYes: opts.onYes || null };
    el['overlay-root'].innerHTML = html;
    el['overlay-root'].classList.remove('hidden');
    clearHeld();
    setTimeout(() => {
      if (!overlay) return;
      const target = el['overlay-root'].querySelector('.starter-card, .modal-body button:not(:disabled), .modal-body .btn, .modal-close');
      if (target) { try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }, 40);
  }
  function replaceOverlay(html) {
    if (!overlay) return;
    const body = el['overlay-root'].querySelector('.modal-body');
    const st = body ? body.scrollTop : 0;
    el['overlay-root'].innerHTML = html;
    const nb = el['overlay-root'].querySelector('.modal-body');
    if (nb) nb.scrollTop = st;
  }
  function closeOverlay(suppressOnClose) {
    if (!overlay) return;
    const ov = overlay;
    const ae = document.activeElement;
    if (ae && el['overlay-root'].contains(ae) && ae.blur) { try { ae.blur(); } catch (e) { /* ignore */ } }
    overlay = null;
    el['overlay-root'].classList.add('hidden');
    el['overlay-root'].innerHTML = '';
    clearHeld();
    if (!suppressOnClose && ov.onClose) ov.onClose();
  }

  function modalHead(eyebrow, title, sub) {
    return '<div class="modal-head"><div class="modal-title-wrap"><p class="modal-eyebrow">' + esc(eyebrow) + '</p><h2 class="modal-title" id="modal-title">' + esc(title) + '</h2>' +
      (sub ? '<p class="modal-sub">' + esc(sub) + '</p>' : '') + '</div><button class="modal-close" type="button" data-modal-close aria-label="Закрыть">×</button></div>';
  }
  function openConfirm(eyebrow, title, text, yesLabel, onYes) {
    showOverlay('<div class="modal modal-confirm" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead(eyebrow, title, '') +
      '<div class="modal-body confirm-body"><p class="confirm-text">' + esc(text) + '</p>' +
      '<div class="modal-actions"><button class="btn btn-sm" type="button" data-confirm-no>Отмена</button><button class="btn btn-gold" type="button" data-confirm-yes>' + esc(yesLabel) + '</button></div></div></div></div>', { type: 'confirm', closable: true, onYes: onYes });
  }
  function openInfoModal(title, html, buttonLabel) {
    showOverlay('<div class="modal modal-confirm" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead('Путешествие продолжается', title, '') +
      '<div class="modal-body confirm-body"><p class="confirm-text">' + html + '</p>' +
      '<div class="modal-actions"><button class="btn btn-teal" type="button" data-modal-close>' + esc(buttonLabel || 'Продолжить') + '</button></div></div></div></div>', { type: 'info', closable: true });
  }

  function openPanel(which) {
    if (!state || battle || dialogue || overlay || !gameActive) return;
    sfx('open');
    if (which === 'team') openTeamOverlay();
    else if (which === 'bag') openBagOverlay();
    else if (which === 'quest') openQuestOverlay();
  }

  /* ——— Отряд ——— */
  function openTeamOverlay() {
    if (!selectedTeamUid || !state.party.some((m) => m.uid === selectedTeamUid)) selectedTeamUid = state.party[0].uid;
    showOverlay(renderTeamHtml(), { type: 'team', closable: true, onClose: () => { updateHud(); } });
  }
  function teamRosterHtml(mon, idx) {
    const pct = hpPercent(mon);
    return '<button type="button" class="roster-item' + (mon.uid === selectedTeamUid ? ' is-selected' : '') + '" data-roster="' + esc(mon.uid) + '">' +
      '<span class="roster-art">' + A.monsterArt(mon.species) + '</span>' +
      '<span class="roster-info"><span class="roster-name"><span>' + esc(nameOf(mon)) + (idx === 0 ? '<span class="roster-lead">лидер</span>' : '') + '</span><em>ур. ' + mon.level + '</em></span>' +
      '<span class="mini-hp"><i class="' + hpClass(pct) + '" style="width:' + pct + '%"></i></span>' +
      '<span class="roster-hp">' + mon.hp + ' / ' + D.getMaxHp(mon) + ' HP</span></span></button>';
  }
  function renderTeamHtml() {
    const mon = state.party.find((m) => m.uid === selectedTeamUid) || state.party[0];
    const idx = state.party.indexOf(mon);
    const sp = SPECIES[mon.species];
    const max = D.getMaxHp(mon), pct = hpPercent(mon), need = D.xpNeeded(mon.level);
    const xpWidth = clamp(Math.round(mon.xp / need * 100), 0, 100);
    const roster = state.party.map((m, i) => teamRosterHtml(m, i)).join('');
    let evoNote = '';
    if (sp.evolvesAt && sp.evolvesTo) evoNote = '<div class="detail-block-title">Путь развития</div><div class="bag-note">' + esc(sp.name) + ' может развиться в ' + esc(SPECIES[sp.evolvesTo].name) + ' на ' + sp.evolvesAt + '-м уровне.</div>';
    else if (sp.legendary) evoNote = '<div class="detail-block-title">Особый друг</div><div class="bag-note">Древний Дух Зари. Его сила и мудрость не имеют себе равных.</div>';
    return '<div class="modal modal-team" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead('Ваши спутники', 'Отряд', 'Друзья путешествуют вместе с вами. Лидер отряда первым выходит в высокую траву — его можно сменить.') +
      '<div class="modal-body"><div class="team-layout"><div><p class="roster-label">В отряде · ' + state.party.length + ' / 6</p><div class="roster-list">' + roster + '</div></div>' +
      '<div class="team-detail"><div class="detail-art-card"><div class="detail-art">' + A.monsterArt(mon.species) + '</div><span class="detail-art-name">' + esc(sp.palette || 'мирозверь') + '</span></div>' +
      '<div class="detail-main"><div class="detail-name-row"><h3 class="detail-name">' + esc(sp.name) + '</h3><span class="detail-level">ур. ' + mon.level + '</span></div>' +
      '<div class="detail-types">' + sp.types.map((t) => A.typeBadge(t)).join('') + '</div>' +
      '<p class="detail-desc">' + esc(sp.desc) + '</p>' +
      '<div class="detail-hp-row"><div class="hp-track"><div class="hp-fill ' + hpClass(pct) + '" style="width:' + pct + '%"></div></div><span class="detail-hp-text">' + mon.hp + ' / ' + max + ' HP</span></div>' +
      '<div class="detail-xp"><div class="hp-track"><div class="hp-fill" style="width:' + xpWidth + '%;background:#4d98b0"></div></div><span>Опыт ' + mon.xp + ' / ' + need + '</span></div>' +
      '<div class="stat-tiles"><div class="stat-tile"><span>Атака</span><strong>' + D.getStat(mon, 'atk') + '</strong></div><div class="stat-tile"><span>Защита</span><strong>' + D.getStat(mon, 'def') + '</strong></div><div class="stat-tile"><span>Скорость</span><strong>' + D.getStat(mon, 'spd') + '</strong></div><div class="stat-tile"><span>Здоровье</span><strong>' + max + '</strong></div></div>' +
      '<div class="detail-block-title">Приёмы</div><div class="detail-moves">' + mon.moves.map((mv) => {
        const m = MOVES[mv.id];
        return '<div class="detail-move"><span class="detail-move-dot" style="background:' + typeColor(m.type) + '"></span><span>' + esc(m.name) + '</span><small>' + mv.pp + '/' + m.pp + '</small></div>';
      }).join('') + '</div>' + evoNote +
      '<div class="detail-actions">' +
      (idx > 0 ? '<button class="btn btn-teal btn-sm" type="button" data-team-lead="' + esc(mon.uid) + '">Сделать лидером</button>' : '<span class="btn btn-sm" aria-disabled="true" style="opacity:.55;box-shadow:none">Лидер отряда</span>') +
      '<button class="btn btn-sm" type="button" data-modal-close>К путешествию</button></div>' +
      '</div></div></div>' +
      '<div class="box-section"><h3 class="box-title">В запасе <span>' + state.box.length + ' из 6 · лимит отряда — 6 друзей</span></h3>' +
      (state.box.length ? '<div class="box-grid">' + state.box.map((m) => '<span class="box-chip"><span class="box-chip-art">' + A.monsterArt(m.species) + '</span><span>' + esc(nameOf(m)) + '</span><small>ур. ' + m.level + '</small></span>').join('') + '</div>' : '<p class="box-empty">Запас пока пуст. Если отряд заполнен, новые друзья будут ждать здесь.</p>') +
      '</div></div></div></div>';
  }
  function setTeamLeader(uid) {
    const i = state.party.findIndex((m) => m.uid === uid);
    if (i <= 0) return;
    const mon = state.party.splice(i, 1)[0];
    state.party.unshift(mon); selectedTeamUid = uid;
    sfx('confirm'); saveGame(true); updateHud();
    replaceOverlay(renderTeamHtml());
    toast(nameOf(mon) + ' теперь ведёт отряд', '✦');
  }

  /* ——— Сумка ——— */
  const BAG_ORDER = ['sphere', 'lux', 'potion', 'elixir'];
  function openBagOverlay() {
    if (!selectedBagItem || !ITEMS[selectedBagItem]) selectedBagItem = bagCount('potion') ? 'potion' : 'sphere';
    showOverlay(renderBagHtml(), { type: 'bag', closable: true, onClose: () => { updateHud(); } });
  }
  function bagItemsHtml() {
    return BAG_ORDER.map((id) => {
      const it = ITEMS[id], count = bagCount(id);
      return '<button type="button" class="bag-item' + (selectedBagItem === id ? ' is-selected' : '') + '" data-bag-item="' + id + '" aria-pressed="' + (selectedBagItem === id ? 'true' : 'false') + '">' +
        '<span class="bag-item-icon" style="--item-color:' + it.color + '">' + A.icon(it.icon, 21) + '</span>' +
        '<span class="bag-item-info"><span class="bag-item-name">' + esc(it.name) + '</span><span class="bag-item-desc">' + esc(it.desc) + '</span></span>' +
        '<span class="bag-item-count">' + count + '</span></button>';
    }).join('');
  }
  function renderBagHtml() {
    const it = ITEMS[selectedBagItem] || ITEMS.potion;
    const id = ITEMS[selectedBagItem] ? selectedBagItem : 'potion';
    let right;
    if (it.kind === 'heal') {
      const rows = state.party.map((mon) => {
        const max = D.getMaxHp(mon), pct = hpPercent(mon), full = mon.hp >= max, none = bagCount(id) <= 0;
        return '<div class="bag-use-row"><span class="roster-art">' + A.monsterArt(mon.species) + '</span><span class="bag-use-info"><strong>' + esc(nameOf(mon)) + ' <small style="font-weight:600;opacity:.6">ур. ' + mon.level + '</small></strong><span>' + mon.hp + ' / ' + max + ' HP</span><span class="mini-hp"><i class="' + hpClass(pct) + '" style="width:' + pct + '%"></i></span></span>' +
          '<button class="btn btn-sm btn-teal" type="button" data-bag-use="' + esc(mon.uid) + '"' + ((full || none) ? ' disabled' : '') + '>' + (full ? 'Полон сил' : 'Применить') + '</button></div>';
      }).join('');
      right = '<p class="bag-col-title">Применить · ' + esc(it.name) + '</p><div class="bag-use-list">' + rows + '</div>';
    } else {
      right = '<p class="bag-col-title">Как использовать</p><div class="bag-note"><strong>' + esc(it.name) + '</strong> бросают в диком сражении. Ослабьте мирозверя, а затем выберите в бою «Сумка» → сферу. Чем меньше HP осталось у цели, тем выше шанс поимки!<br><br>Сияющая сфера надёжнее обычной в 1,8 раза. В испытаниях хранителей и на алтаре сферы не действуют.</div>' +
        '<div class="bag-note"><strong>Лимит отряда — 6 друзей.</strong> Пойманные сверх лимита мирозвери отправляются в запас, откуда их можно посмотреть в окне «Отряд».</div>';
    }
    return '<div class="modal modal-bag" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead('Всё необходимое в дороге', 'Сумка', 'Кристаллы можно потратить в лавке «Совушка» в Тихой Роще. Эликсиры работают и в мире, и прямо во время боя.') +
      '<div class="modal-body"><div class="bag-layout"><div><p class="bag-col-title">Предметы</p><div class="bag-items">' + bagItemsHtml() + '</div></div><div>' + right + '</div></div>' +
      '<div class="modal-actions"><span class="coin-pill" style="background:#f0e3c9;color:#3e5148;border-color:rgba(20,46,45,.16)"><span class="coin-star">✦</span><b>' + state.coins + '</b> кристаллов</span><button class="btn btn-sm" type="button" data-modal-close>Закрыть</button></div>' +
      '</div></div></div>';
  }
  function useBagItemOn(uid) {
    const id = selectedBagItem, it = ITEMS[id];
    if (!it || it.kind !== 'heal' || bagCount(id) <= 0) return;
    const mon = state.party.find((m) => m.uid === uid);
    if (!mon) return;
    const max = D.getMaxHp(mon);
    if (mon.hp >= max) { sfx('error'); return; }
    const healed = Math.min(it.amount, max - mon.hp);
    mon.hp += healed; state.bag[id]--;
    sfx('heal'); saveGame(true); updateHud();
    replaceOverlay(renderBagHtml());
    toast(nameOf(mon) + ' восстанавливает ' + healed + ' HP', '✚');
  }

  /* ——— Лавка ——— */
  function openShop() {
    showOverlay(renderShopHtml(), { type: 'shop', closable: true, onClose: () => { saveGame(true); updateHud(); } });
  }
  function renderShopHtml() {
    const rows = BAG_ORDER.map((id) => {
      const it = ITEMS[id];
      return '<div class="shop-row"><span class="shop-icon" style="--item-color:' + it.color + '">' + A.icon(it.icon, 23) + '</span><span class="shop-info"><strong>' + esc(it.name) + '</strong><span>' + esc(it.desc) + '</span><small>В сумке: ' + bagCount(id) + '</small></span>' +
        '<button class="shop-buy" type="button" data-buy="' + id + '"><span>Купить</span><small>✦ ' + it.price + '</small></button></div>';
    }).join('');
    return '<div class="modal modal-shop" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead('Лавка «Совушка»', 'Всё для дальних дорог', 'Тётушка Сова уже упаковала сферы и эликсиры. Цены — в кристаллах.') +
      '<div class="modal-body"><div class="shop-balance"><span>Ваши кристаллы</span><strong>✦ ' + state.coins + '</strong></div><div class="shop-list">' + rows + '</div>' +
      '<p class="shop-hint">Кристаллы можно получить за победы над хранителями, а также за каждого побеждённого дикого мирозверя.</p>' +
      '<div class="modal-actions"><button class="btn btn-sm" type="button" data-modal-close>Закрыть лавку</button></div></div></div></div>';
  }
  function buyItem(id) {
    const it = ITEMS[id]; if (!it) return;
    if (state.coins < it.price) { sfx('error'); toast('Не хватает кристаллов', '✦'); return; }
    state.coins -= it.price; addItem(id, 1);
    sfx('buy'); saveGame(true); updateHud();
    replaceOverlay(renderShopHtml());
    toast('Куплено: ' + it.name, '✦');
  }

  /* ——— Журнал ——— */
  function openQuestOverlay() {
    showOverlay(renderQuestHtml(), { type: 'quest', closable: true, onClose: () => { updateHud(); } });
  }
  function renderQuestHtml() {
    const total = Object.keys(SPECIES).length;
    const sealCards = SEALS.map((s) => {
      const done = state.seals.includes(s.id);
      return '<div class="quest-seal-card' + (done ? ' is-done' : '') + '"><div class="quest-seal-top">' + A.sealMedal(s.id, done) + '<div><strong>' + esc(s.name) + '</strong><span>' + esc(s.place) + ' · ' + esc(s.keeper) + '</span></div></div>' +
        '<p>' + (done ? 'Испытание пройдено. Печать отзывается тёплым светом и открывает путь к алтарю.' : esc(s.hint)) + '</p>' +
        '<span class="quest-seal-state">' + (done ? '✓ Печать получена' : '○ Испытание впереди') + '</span></div>';
    }).join('');
    const cycle = ['fire', 'nature', 'water', 'storm', 'stone'].map((t) => {
      const strong = TYPES[t].strong;
      return '<div class="type-cycle-row">' + A.typeBadge(t, true) + '<span class="type-cycle-arrow">→</span>' + strong.map((d) => A.typeBadge(d, true)).join('') + '</div>';
    }).join('');
    let goal;
    if (state.flags.final) goal = 'Тайна трёх печатей раскрыта! Дух Зари свободен, а Изумрудный край снова видит рассвет. Вы можете продолжить путешествие, собирать оставшихся мирозверей и исследовать мир.';
    else if (state.seals.length >= 3) goal = 'Все три печати собраны! Возвращайтесь в Руины Зари, поднимитесь к алтарю и коснитесь его. Дух Зари ждёт решительных.';
    else if (state.seals.length === 0) goal = 'Три хранителя оберегают печати Изумрудного края. Начните с Шёпот-леса на севере Тихой Рощи, затем посетите Озёрный край на востоке и Руины Зари на юге.';
    else goal = 'Печатей собрано: ' + state.seals.length + ' из 3. Продолжайте путь к хранителям и не забывайте отдыхать у источников. Когда печати соединятся, алтарь в Руинах Зари откроется.';
    return '<div class="modal modal-quest" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead('Журнал исследователя', 'Тайна трёх печатей', 'Всё, что нужно помнить о большом пути. Записи обновляются сами.') +
      '<div class="modal-body"><div class="quest-hero"><span class="quest-hero-icon">' + (state.flags.final ? '★' : '✦') + '</span><div><h3>' + (state.flags.final ? 'Рассвет вернулся!' : 'Путь к алтарю') + '</h3><p>' + esc(goal) + '</p></div></div>' +
      '<div class="quest-seal-grid">' + sealCards + '</div>' +
      '<div class="quest-lower"><div class="quest-info-box"><h4>Подсказки хранителей</h4><p>Высокая трава шелестит не случайно: каждые несколько шагов в ней можно встретить дикого мирозверя. После сражения у вас есть пара спокойных шагов, чтобы перевести дух.<br><br>Ослабьте зверя до половины здоровья и используйте сферу. Если отряд переполнен, новосёл отправится в запас.</p></div>' +
      '<div class="quest-info-box"><h4>Сила стихий</h4><div class="type-cycle">' + cycle + '</div><div class="collection-row"><span>Встречено видов</span><b>' + state.seen.length + ' / ' + total + '</b></div><div class="collection-row"><span>Знакомых видов</span><b>' + state.caught.length + ' / ' + total + '</b></div></div></div>' +
      '<div class="modal-actions"><button class="btn btn-sm" type="button" data-modal-close>Вернуться к пути</button></div></div></div></div>';
  }

  /* ——— Как играть ——— */
  function openHowTo() {
    const html = '<div class="modal modal-howto" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      modalHead('Путеводитель исследователя', 'Как играть', 'Всё самое важное — за одну минуту. Игра работает с клавиатурой, мышью и на сенсорном экране.') +
      '<div class="modal-body"><div class="howto-grid">' +
      '<div class="howto-card"><span class="howto-num">1</span><div><h4>Исследуйте</h4><p>Двигайтесь клавишами <b>WASD</b>, стрелками или экранным джойстиком. Подойдите к человеку, дому или табличке и нажмите <b>E</b> / <b>Пробел</b> или кнопку «Действие».</p><div class="howto-keys-row"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><kbd>E</kbd></div></div></div>' +
      '<div class="howto-card"><span class="howto-num">2</span><div><h4>Ищите в траве</h4><p>Высокая трава — дом для диких мирозверей. Шагайте по ней, чтобы встретить зверя. Блестящие источники и кристаллы полностью восстанавливают силы отряда.</p></div></div>' +
      '<div class="howto-card"><span class="howto-num">3</span><div><h4>Сражайтесь</h4><p>Выбирайте приёмы. Стихия, сильная против цели, наносит больше урона. Слабые приёмы и приёмы не той стихии бьют мягче. Следите за полосой HP и расходом PP.</p></div></div>' +
      '<div class="howto-card"><span class="howto-num">4</span><div><h4>Ловите друзей</h4><p>В диком бою выберите «Сумка» → сферу. Чем меньше HP у зверя, тем выше шанс поимки. В отряде помещается шесть друзей, остальные ждут в запасе.</p></div></div>' +
      '<div class="howto-card"><span class="howto-num">5</span><div><h4>Соберите три печати</h4><p>Победите хранителей в Шёпот-лесе (север), Озёрном крае (восток) и Руинах Зари (юг). Затем коснитесь алтаря в Руинах и встретьте Духа Зари.</p></div></div>' +
      '<div class="howto-card"><span class="howto-num">6</span><div><h4>Не бойтесь ошибок</h4><p>Если команда проиграла, вы очнётесь в Тихой Роще — друзья будут живы, а потеряется лишь небольшая часть кристаллов. Прогресс сохраняется автоматически.</p></div></div>' +
      '<div class="howto-card howto-wide"><span class="howto-num">✦</span><div><h4>Кто сильнее кого</h4><div class="howto-types"><div class="type-cycle-row">' + A.typeBadge('fire', true) + '<span class="type-cycle-arrow">→</span>' + A.typeBadge('nature', true) + '</div><div class="type-cycle-row">' + A.typeBadge('nature', true) + '<span class="type-cycle-arrow">→</span>' + A.typeBadge('water', true) + ' ' + A.typeBadge('stone', true) + '</div><div class="type-cycle-row">' + A.typeBadge('water', true) + '<span class="type-cycle-arrow">→</span>' + A.typeBadge('fire', true) + ' ' + A.typeBadge('stone', true) + '</div><div class="type-cycle-row">' + A.typeBadge('storm', true) + '<span class="type-cycle-arrow">→</span>' + A.typeBadge('water', true) + '</div><div class="type-cycle-row">' + A.typeBadge('stone', true) + '<span class="type-cycle-arrow">→</span>' + A.typeBadge('storm', true) + '</div></div></div></div>' +
      '</div><div class="modal-actions"><button class="btn btn-teal" type="button" data-modal-close>Всё понятно!</button></div></div></div></div>';
    showOverlay(html, { type: 'howto', closable: true });
  }

  /* ——— Награды, финал, поимка ——— */
  function openRewardModal(reward) {
    const g = reward.guardian, info = A.SEAL_INFO[g.seal];
    const html = '<div class="modal modal-reward" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel"><div class="modal-body"><div class="reward-wrap">' +
      '<div class="reward-medal seal-' + g.seal + '">' + info.glyph + '</div>' +
      '<p class="modal-eyebrow">Испытание хранителя пройдено</p><h2 class="reward-title" id="modal-title">' + esc(info.name) + ' получена!</h2>' +
      '<p class="reward-text">' + esc(g.defeat[0] || '') + ' ' + esc(g.defeat[1] || '') + ' Ваша команда полностью восстановила силы и готова к новым дорогам.</p>' +
      '<div class="reward-gifts"><span class="reward-gift"><span class="reward-gift-icon">✦</span>+' + g.coins + ' кристаллов</span><span class="reward-gift"><span class="reward-gift-icon">✚</span>Команда исцелена</span><span class="reward-gift"><span class="reward-gift-icon">' + info.glyph + '</span>Печатей: ' + state.seals.length + ' / 3</span></div>' +
      '<div class="modal-actions"><button class="btn btn-teal" type="button" data-modal-close>Продолжить путь</button></div></div></div></div></div>';
    showOverlay(html, { type: 'reward', closable: true, onClose: () => { saveGame(true); updateHud(); } });
  }
  function openCatchModal(mon, toBox) {
    const sp = SPECIES[mon.species];
    const html = '<div class="modal modal-reward" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel"><div class="modal-body"><div class="reward-wrap">' +
      '<div class="reward-art">' + A.monsterArt(mon.species) + '</div>' +
      '<p class="modal-eyebrow">Пополнение в коллекции</p><h2 class="reward-title" id="modal-title">Поймали ' + esc(sp.name) + '!</h2>' +
      '<p class="reward-text">' + (toBox ? 'В отряде уже шестеро друзей, поэтому ' + esc(sp.name) + ' будет с радостью ждать в запасе. Его можно посмотреть в окне «Отряд».' : esc(sp.name) + ' присоединяется к вашему отряду! Теперь у вас ' + state.party.length + ' из 6 друзей.') + '</p>' +
      '<div class="reward-gifts"><span class="reward-gift"><span class="reward-gift-icon">✦</span>Уровень ' + mon.level + '</span>' + sp.types.map((t) => A.typeBadge(t)).join('') + '<span class="reward-gift"><span class="reward-gift-icon">✓</span>Встречено видов: ' + state.seen.length + ' / ' + Object.keys(SPECIES).length + '</span></div>' +
      '<div class="modal-actions"><button class="btn btn-teal" type="button" data-modal-close>Отлично!</button></div></div></div></div></div>';
    showOverlay(html, { type: 'catch', closable: true, onClose: () => { saveGame(true); updateHud(); } });
  }
  function openEndingModal() {
    const total = Object.keys(SPECIES).length;
    const html = '<div class="modal modal-ending" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-panel">' +
      '<div class="modal-head"><div class="modal-title-wrap"><p class="modal-eyebrow">Финал путешествия</p></div><button class="modal-close" type="button" data-modal-close aria-label="Закрыть">×</button></div>' +
      '<div class="modal-body"><div class="ending-wrap"><div class="ending-emblem">✦</div>' +
      '<h2 class="ending-title" id="modal-title">Тайна трёх печатей раскрыта!</h2>' +
      '<p class="ending-lead">Дух Зари склоняет голову перед вами и дарит своё перо. Три печати сияют вновь, а над Изумрудным краем поднимается рассвет. Но приключение не заканчивается: в высокой траве ещё столько незнакомых друзей!</p>' +
      '<div class="reward-gifts"><span class="reward-gift" style="background:rgba(5,18,34,.4);border-color:rgba(255,234,185,.18);color:#ffe6a6"><span class="reward-gift-icon">✦</span>Дух Зари присоединился к вам</span><span class="reward-gift" style="background:rgba(5,18,34,.4);border-color:rgba(255,234,185,.18);color:#ffe6a6"><span class="reward-gift-icon">✦</span>+500 кристаллов</span></div>' +
      '<div class="ending-stats"><div class="ending-stat"><b>' + formatTime(state.playSeconds) + '</b><span>в пути</span></div><div class="ending-stat"><b>' + state.battlesWon + '</b><span>побед</span></div><div class="ending-stat"><b>' + state.caught.length + ' / ' + total + '</b><span>знакомых видов</span></div><div class="ending-stat"><b>' + state.steps + '</b><span>шагов</span></div></div>' +
      '<div class="modal-actions"><button class="btn btn-teal" type="button" data-modal-close>Продолжить путешествие</button></div>' +
      '<p class="ending-note">Мир остаётся открытым: ловите новых мирозверей, тренируйте отряд и исследуйте край.</p></div></div></div></div>';
    showOverlay(html, { type: 'ending', closable: true, onClose: () => { saveGame(true); updateHud(); } });
  }

  /* ═══════════════════════ HUD И БОКОВАЯ ПАНЕЛЬ ═══════════════════════ */

  const TIPS = {
    village: 'Шелестящая высокая трава — верный знак, что рядом дикий мирозверь. Но в деревне безопасно: здесь можно отдохнуть у источника.',
    forest: 'Хранительница Лира ждёт на поляне в глубине леса. Золотая метка укажет дорогу, а лесной родник восстановит силы.',
    lake: 'Мост ведёт на остров к Хранителю Марку. Сферы лучше всего работают, когда у дикого зверя меньше половины здоровья.',
    ruins: 'Три печати открывают алтарь. Хранительница Роксана сильна, поэтому загляните к Кристаллу Зари перед решающей схваткой.'
  };
  const ZONE_GLYPH = { village: '❧', forest: '♧', lake: '≈', ruins: '◆' };
  function updateStageLabels() {
    if (!world) return;
    const m = world.map;
    el['hud-area'].textContent = m.name;
    el['stage-area-name'].textContent = m.name;
    el['side-tip'].textContent = TIPS[m.zone] || TIPS.village;
    document.querySelector('.area-chip-icon').textContent = ZONE_GLYPH[m.zone] || '❧';
    document.querySelector('.stage-area-glyph').textContent = ZONE_GLYPH[m.zone] || '❧';
  }
  function updateHud() {
    if (!state) return;
    el['hud-coins'].textContent = state.coins;
    el['hud-seals'].innerHTML = SEALS.map((s) => A.sealMedal(s.id, state.seals.includes(s.id))).join('');
    const done = state.seals.filter((id) => SEALS.some((s) => s.id === id)).length;
    let goalText;
    if (state.flags.final) goalText = 'Тайна раскрыта!';
    else if (done >= 3) goalText = 'Алтарь ждёт!';
    else goalText = 'Печати: ' + done + ' / 3';
    el['stage-goal-text'].textContent = goalText;
    el['side-seals'].innerHTML = SEALS.map((s) => {
      const lit = state.seals.includes(s.id);
      return '<div class="seal-row' + (lit ? ' is-done' : '') + '">' + A.sealMedal(s.id, lit) + '<div class="seal-row-text"><strong>' + esc(s.name) + '</strong><span>' + (lit ? 'получена' : esc(s.place) + ' · ' + esc(s.keeper)) + '</span></div></div>';
    }).join('');
    if (state.flags.final) el['side-quest-text'].textContent = 'Тайна трёх печатей раскрыта! Дух Зари с вами, а Изумрудный край снова видит рассвет.';
    else if (done >= 3) el['side-quest-text'].textContent = 'Все печати собраны! Ступайте к алтарю в Руинах Зари и коснитесь его.';
    else if (done === 0) el['side-quest-text'].textContent = 'Найдите хранителей в Шёпот-лесе, Озёрном крае и Руинах Зари. Начните с севера Тихой Рощи.';
    else el['side-quest-text'].textContent = 'Собрано печатей: ' + done + ' из 3. Продолжайте путь к хранителям, а перед схваткой отдыхайте у источника.';
    const shown = state.party.slice(0, 4);
    let team = shown.map((m, i) => {
      const pct = hpPercent(m);
      return '<div class="side-mon' + (i === 0 ? ' is-lead' : '') + '"><span class="side-mon-art">' + A.monsterArt(m.species) + '</span><span class="side-mon-info"><span class="side-mon-name"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(nameOf(m)) + '</span><span>ур. ' + m.level + '</span></span><span class="mini-hp"><i class="' + hpClass(pct) + '" style="width:' + pct + '%"></i></span></span></div>';
    }).join('');
    if (state.party.length > 4) team += '<div class="side-empty">И ещё ' + (state.party.length - 4) + ' в отряде — открыть всех →</div>';
    el['side-team'].innerHTML = team;
    if (world) updateStageLabels();
  }

  /* ═══════════════════════ МИР: ЗАГРУЗКА И ЦИКЛ ═══════════════════════ */

  function isNpcPresent(n) { return !(n.role === 'guardian' && state.flags['guardian_' + n.guardian]); }
  function worldNpcs() { return world ? world.map.npcs.filter(isNpcPresent) : []; }

  function clearHeld() {
    keysDown.clear(); heldDirs.length = 0;
    touchPointers.forEach((v) => { if (v.btn) v.btn.classList.remove('active'); });
    touchPointers.clear();
  }
  function getHeldDir() {
    if (heldDirs.length) return heldDirs[heldDirs.length - 1];
    let d = null; touchPointers.forEach((v) => { d = v.dir; });
    return d;
  }

  function loadMap(mapId, spawn, opts) {
    opts = opts || {};
    const m = maps[mapId] || maps.village;
    const carry = typeof opts.grace === 'number' ? opts.grace : (world ? world.grace : 2);
    const sx = clamp(spawn.x, 0, m.width - 1), sy = clamp(spawn.y, 0, m.height - 1);
    const dir = spawn.dir || 'down';
    world = {
      mapId: m.id, map: m, ctx: el.world.getContext('2d'), base: WA.baseFor(m.id),
      tileX: sx, tileY: sy, px: sx * TILE, py: sy * TILE,
      fromPx: sx * TILE, fromPy: sy * TILE, toPx: sx * TILE, toPy: sy * TILE, toTileX: sx, toTileY: sy,
      dir: dir, moving: false, moveT: 0, walkPhase: 0, camX: 0, camY: 0, grace: carry, locked: false
    };
    state.pos = { map: m.id, x: sx, y: sy, dir: dir };
    snapCamera();
    updateStageLabels(); updateHud(); promptKey = null;
    if (opts.banner !== false) showZoneBanner(m);
    if (!battle) setMusic(m.music || 'village');
  }
  function showZoneBanner(m) {
    el['zone-banner-name'].textContent = m.name;
    el['zone-banner-sub'].textContent = m.subtitle || '';
    el['zone-banner'].classList.remove('show');
    void el['zone-banner'].offsetWidth;
    el['zone-banner'].classList.add('show');
  }
  function camTarget() {
    const m = world.map;
    const tx = clamp(world.px + 24 - VIEW_W / 2, 0, Math.max(0, m.width * TILE - VIEW_W));
    const ty = clamp(world.py + 24 - VIEW_H / 2, 0, Math.max(0, m.height * TILE - VIEW_H));
    return { x: tx, y: ty };
  }
  function snapCamera() { const t = camTarget(); world.camX = t.x; world.camY = t.y; }
  function updateCamera(dt) {
    const t = camTarget(), f = 1 - Math.exp(-dt / 105);
    world.camX += (t.x - world.camX) * f; world.camY += (t.y - world.camY) * f;
  }
  function canWalkTile(nx, ny) {
    const m = world.map;
    if (nx < 0 || ny < 0 || nx >= m.width || ny >= m.height) return false;
    if (D.SOLID_TILE[m.terrain[ny][nx]]) return false;
    if (m.solid[nx + ',' + ny]) return false;
    if (m.npcs.some((n) => n.x === nx && n.y === ny && isNpcPresent(n))) return false;
    return true;
  }
  function startMove(dir, nx, ny) {
    world.dir = dir;
    world.fromPx = world.px; world.fromPy = world.py; world.toPx = nx * TILE; world.toPy = ny * TILE;
    world.toTileX = nx; world.toTileY = ny; world.moving = true; world.moveT = 0;
  }
  function updateWorld(dt) {
    if (!world) return;
    if (world.moving) {
      world.walkPhase += dt * .027;
      world.moveT += dt;
      const k = Math.min(1, world.moveT / MOVE_MS), e = k * k * (3 - 2 * k);
      world.px = world.fromPx + (world.toPx - world.fromPx) * e;
      world.py = world.fromPy + (world.toPy - world.fromPy) * e;
      if (k >= 1) finishStep();
      return;
    }
    const dir = getHeldDir();
    if (!dir) return;
    world.dir = dir;
    const d = DIRS[dir];
    const nx = world.tileX + d.x, ny = world.tileY + d.y;
    if (canWalkTile(nx, ny)) { sfx('step'); startMove(dir, nx, ny); }
  }
  function finishStep() {
    world.tileX = world.toTileX; world.tileY = world.toTileY;
    world.px = world.toPx; world.py = world.toPy; world.moving = false;
    state.pos.x = world.tileX; state.pos.y = world.tileY; state.pos.dir = world.dir;
    state.steps = (state.steps || 0) + 1;
    const m = world.map, tx = world.tileX, ty = world.tileY;
    const exit = m.exits.find((e) => tx >= e.x && tx < e.x + e.w && ty >= e.y && ty < e.y + e.h);
    if (exit) { transitionMap(exit); return; }
    if (world.grace > 0) world.grace--;
    if (m.terrain[ty][tx] === 'G' && world.grace <= 0) {
      if (Math.random() < ENCOUNTER_RATE) triggerWildEncounter();
    }
  }
  function transitionMap(exit) {
    if (!world || world.locked) return;
    const w = world;
    w.locked = true; clearHeld(); sfx('zone');
    el['map-fade'].classList.add('show');
    setTimeout(() => {
      if (world !== w) return;
      el['map-fade'].classList.remove('show');
      loadMap(exit.to, exit.spawn, { banner: true, grace: 2 });
      const nw = world; nw.locked = true; saveGame(true);
      setTimeout(() => { if (world === nw) nw.locked = false; }, 180);
    }, 230);
  }
  function weightedPick(list) {
    let total = 0; list.forEach((e) => { total += e.weight; });
    let r = Math.random() * total;
    for (const e of list) { r -= e.weight; if (r <= 0) return e; }
    return list[list.length - 1];
  }
  function triggerWildEncounter() {
    if (!world || world.locked || battle) return;
    if (!world.map.encounters.length) return;
    world.locked = true; world.grace = 7; clearHeld();
    sfx('encounter');
    try { el['encounter-flash'].animate([{ opacity: 0 }, { opacity: 1, offset: .32 }, { opacity: 0 }], { duration: 560, easing: 'ease-out' }); } catch (e) { /* ignore */ }
    const m = world.map;
    setTimeout(() => {
      if (!world || world.map !== m || battle) return;
      const enc = weightedPick(m.encounters);
      const lvl = randInt(enc.min, enc.max);
      const mon = D.createMon(enc.species, lvl);
      beginBattle({ mode: 'wild', enemies: [mon], zone: m.zone });
    }, 380);
  }

  const DIRS = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
  const KEYDIR = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };

  function facingTile() { const d = DIRS[world.dir] || DIRS.down; return { x: world.tileX + d.x, y: world.tileY + d.y }; }
  function findNpcAt(map, x, y) { return map.npcs.find((n) => n.x === x && n.y === y && isNpcPresent(n)) || null; }
  function findBuildingAt(map, x, y) { return map.buildings.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) || null; }
  function findPropAt(map, x, y) { return map.props.find((p) => p.kind === 'sign' && x === p.x && y === p.y) || map.props.find((p) => p.kind === 'spring' && x >= p.x && x < p.x + (p.w || 1) && y >= p.y && y < p.y + (p.h || 1)) || null; }
  function labelForNpc(n) {
    if (n.role === 'guardian') return 'Испытание: ' + n.name;
    if (n.gift && !state.flags[n.gift]) return 'Поговорить: ' + n.name;
    return 'Поговорить: ' + n.name;
  }
  function getFacingEntity() {
    if (!world) return null;
    const t = facingTile(), m = world.map;
    const npc = findNpcAt(m, t.x, t.y);
    if (npc) return { type: 'npc', entity: npc, label: labelForNpc(npc) };
    const b = findBuildingAt(m, t.x, t.y);
    if (b) {
      let label = (b.kind === 'house') ? 'Осмотреть дом' : (b.kind === 'lab' ? 'Постучать в лабораторию' : (b.kind === 'shop' ? 'Заглянуть в лавку' : (b.kind === 'altar' ? 'Осмотреть алтарь' : 'Использовать источник')));
      return { type: 'building', entity: b, label: label };
    }
    const p = findPropAt(m, t.x, t.y);
    if (p) return { type: 'prop', entity: p, label: p.kind === 'sign' ? 'Прочитать табличку' : 'Использовать источник' };
    return null;
  }
  function updatePrompt() {
    let ent = null;
    if (world && gameActive && !world.locked && !battle && !dialogue && !overlay) ent = getFacingEntity();
    const key = ent ? ent.label + '|' + ent.type + '|' + (ent.entity.id || ent.entity.kind) : '';
    if (key === promptKey) return;
    promptKey = key;
    if (ent) { el['interact-text'].textContent = ent.label; el['interact-prompt'].classList.add('visible'); }
    else el['interact-prompt'].classList.remove('visible');
  }

  /* ═══════════════════════ ВЗАИМОДЕЙСТВИЯ В МИРЕ ═══════════════════════ */

  const SIMPLE_TALK = {
    mila: [
      'Привет! Я Мила, помогаю бабушке Розе ухаживать за цветами.',
      'Ты уже видел высокую траву? Если там кто-то зашелестит — приготовься к встрече. Но не пугайся: с мирозверями можно подружиться!'
    ],
    tim: [
      'О, путешественник! Я Тим, изучаю стихии. Запоминай: Огонь силён против Природы, Природа — против Воды и Камня, а Вода — против Огня и Камня.',
      'Ещё интереснее с Грозой и Камнем: Гроза бьёт Воду, а Камень — Грозу. Если стихия защищается от удара, урон становится меньше. Проверяй в бою!'
    ],
    roza: [
      'Здравствуй, милок! Устал в дороге? Ступай к Кристальному источнику вон там, справа. Он мигом вернёт силы тебе и всей команде.',
      'А мой цветник — лучший в округе. Говорят, в его честь даже назвали одну из печатей!'
    ]
  };
  const TALK_IVA_NEW = [
    'Рад снова видеть вас, юный исследователь! Как продвигается путь?',
    'Печати отзываются на смелость и дружбу. Хранительница Лира ждёт в Шёпот-лесе на севере, Хранитель Марк — на острове в Озёрном крае, а Хранительница Роксана — в Руинах Зари.',
    'Если друзья устали, Кристальный источник рядом с домом полностью восстановит их силы. И не забывайте ловить новых мирозверей!'
  ];
  const TALK_IVA_ALL = [
    'Все три печати у вас! Я знала, что вы справитесь.',
    'Теперь идите в Руины Зари, коснитесь алтаря и приготовьтесь к встрече с Духом Зари. Это испытание для всего отряда!'
  ];
  const TALK_IVA_DONE = [
    'Вы сделали невозможное! Дух Зари снова свободен, а рассвет над Изумрудным краем — ваша заслуга.',
    'Но настоящее путешествие исследователя никогда не заканчивается. В высокой траве ещё живут незнакомые мирозвери, а ваш отряд может стать ещё сильнее. Счастливого пути!'
  ];
  function talkToNpc(npc) {
    if (npc.role === 'guardian') {
      openDialogue({ speaker: npc.name, title: npc.title, avatar: initialOf(npc.name), lines: npc.intro, onDone: () => startGuardianBattle(npc) });
      return;
    }
    if (npc.gift && !state.flags[npc.gift]) {
      openDialogue({ speaker: npc.name, title: npc.title, avatar: initialOf(npc.name), lines: npc.intro, onDone: () => {
        if (!state.flags[npc.gift]) {
          state.flags[npc.gift] = true; addItem(npc.giftItem, npc.giftCount);
          sfx('gift'); saveGame(true); updateHud();
          toast('Получено: ' + ITEMS[npc.giftItem].name + ' ×' + npc.giftCount, '✦');
        }
      } });
      return;
    }
    if (npc.gift) {
      openDialogue({ speaker: npc.name, title: npc.title, avatar: initialOf(npc.name), lines: npc.repeat && npc.repeat.length ? npc.repeat : ['Счастливого пути, исследователь!'] });
      return;
    }
    let lines;
    if (npc.role === 'iva') lines = state.flags.final ? TALK_IVA_DONE : (state.seals.length >= 3 ? TALK_IVA_ALL : TALK_IVA_NEW);
    else lines = SIMPLE_TALK[npc.role] || ['Доброго дня, путник!'];
    openDialogue({ speaker: npc.name, title: npc.title, avatar: initialOf(npc.name), lines: lines });
  }
  function allHealthy() {
    return state.party.every((m) => m.hp >= D.getMaxHp(m) && m.moves.every((mv) => mv.pp >= MOVES[mv.id].pp));
  }
  function applyHeal() {
    D.reviveAll(state.party);
    updateHud(); renderSidePanelIfAny();
  }
  function renderSidePanelIfAny() { /* единая точка обновления; HUD включает боковую панель */ }
  function interactSpring(label) {
    if (allHealthy()) {
      openDialogue({ speaker: label, title: 'источник сил', avatar: '✧', special: true, lines: ['Тёплый свет мерцает над водой. Ваша команда уже полна сил и готова к дороге.'] });
      return;
    }
    openDialogue({
      speaker: label, title: 'источник сил', avatar: '✧', special: true,
      lines: ['Вы опускаете ладони в прохладную воду. По телу разливается тепло...', 'Свет окутывает каждого мирозверя! Здоровье и сила приёмов полностью восстановлены.'],
      onDone: () => { applyHeal(); sfx('heal'); saveGame(true); toast('Команда полностью восстановлена', '✚'); }
    });
  }
  function interactAltar() {
    const done = state.seals.length;
    if (state.flags.final) {
      openDialogue({ speaker: 'Алтарь Зари', title: 'древнее место силы', avatar: '✦', special: true, lines: ['Алтарь тихо сияет тёплым золотом. Печати на месте, а над камнем кружатся искры рассвета.', 'Дух Зари снова свободен. Мир стал чуть светлее — и в этом есть ваша заслуга.'] });
      return;
    }
    if (done < 3) {
      const missing = SEALS.filter((s) => !state.seals.includes(s.id)).map((s) => s.name + ' (' + s.place + ')').join(', ');
      openDialogue({ speaker: 'Алтарь Зари', title: 'древнее место силы', avatar: '✦', special: true, lines: ['На камне три углубления для печатей. Сейчас заполнено ' + done + ' из 3.', 'Не хватает: ' + missing + '. Когда все три печати соединятся, алтарь пробудится.'] });
      return;
    }
    openDialogue({
      speaker: 'Алтарь Зари', title: 'древнее место силы', avatar: '✦', special: true,
      lines: ['Три печати вспыхивают одновременно. Камень под ногами теплеет, а над алтарём раскрывается круг чистого золотого света.', 'Из света спускается Дух Зари — древний хранитель первого рассвета. Приготовьтесь к решающему испытанию!'],
      onDone: () => startFinalBattle()
    });
  }
  function interactBuilding(b) {
    if (b.kind === 'spring') { interactSpring(b.name || b.label || 'Источник'); return; }
    if (b.kind === 'altar') { interactAltar(); return; }
    if (b.kind === 'shop') {
      openDialogue({ speaker: 'Тётушка Сова', title: 'хозяйка лавки «Совушка»', avatar: 'С', lines: ['Ухаживаете за мирозверями? Тогда вам точно пригодятся сферы и эликсиры!', 'Заходите, выбирайте. Кристаллы принимаю без сдачи — шучу, конечно, со сдачей!'], onDone: openShop });
      return;
    }
    if (b.kind === 'lab') {
      openDialogue({ speaker: 'Дом профессора Ивы', title: 'лаборатория', avatar: '⌂', special: false, lines: ['Дверь лаборатории приоткрыта. Изнутри доносится уютное бурление колб и шелест страниц.', 'Кажется, профессор Ива сейчас снаружи — у входа в дом.'] });
      return;
    }
    openDialogue({ speaker: b.name || 'Дом', title: 'жилой дом', avatar: '⌂', lines: b.text && b.text.length ? b.text : ['Дверь заперта. Кажется, хозяева ушли по делам.'] });
  }
  function interactProp(p) {
    if (p.kind === 'sign') openDialogue({ speaker: 'Табличка', title: 'надпись на столбе', avatar: '✎', special: true, lines: [p.text || '...'] });
    else if (p.kind === 'spring') interactSpring(p.label || 'Источник');
  }
  function interact() {
    if (!world || !gameActive || battle || dialogue || overlay || world.locked || world.moving) return;
    const target = getFacingEntity();
    if (!target) return;
    sfx('click');
    if (target.type === 'npc') talkToNpc(target.entity);
    else if (target.type === 'building') interactBuilding(target.entity);
    else if (target.type === 'prop') interactProp(target.entity);
  }

  /* ═══════════════════════ БОЙ: ЗАПУСК И ИНТЕРФЕЙС ═══════════════════════ */

  function bActive() { return state.party[battle.activeIndex]; }
  function bEnemy() { return battle.enemies[battle.enemyIndex]; }
  function enemySpeaker() {
    if (battle.mode === 'wild') return 'Дикий ' + nameOf(bEnemy());
    if (battle.mode === 'guardian') return battle.guardian ? battle.guardian.name : 'Хранитель';
    return 'Дух Зари';
  }

  function setBattleMessage(text, speaker) {
    if (!battle) return;
    battle.message = { text: text, speaker: speaker || '' };
    el['battle-speaker'].textContent = speaker || '';
    el['battle-text'].textContent = text;
    el['battle-announcer'].textContent = (speaker ? speaker + ': ' : '') + text;
  }
  function say(text, speaker, ms) {
    return new Promise((resolve) => {
      if (!battle) { resolve(); return; }
      let done = false;
      const finish = () => {
        if (done) return; done = true;
        if (battle) battle.skip = null;
        clearTimeout(timer); resolve();
      };
      const timer = setTimeout(finish, ms || Math.max(820, Math.min(1700, 650 + String(text).length * 15)));
      battle.skip = finish;
      setBattleMessage(text, speaker || '');
    });
  }
  function skipBattleMessage() {
    if (battle && battle.skip) { const s = battle.skip; battle.skip = null; s(); }
  }

  function beginBattle(opts) {
    if (!world || battle) return;
    if (dialogue) cancelDialogue();
    if (overlay) closeOverlay(true);
    const enemies = opts.enemies;
    const activeIndex = state.party.findIndex((m) => m.hp > 0);
    if (activeIndex < 0) { D.reviveAll(state.party); }
    battle = {
      mode: opts.mode, zone: opts.zone || world.map.zone, enemies: enemies, enemyIndex: 0,
      activeIndex: Math.max(0, activeIndex), phase: 'busy', message: { text: '', speaker: '' }, skip: null,
      guardian: opts.guardian || null, enemyLabel: opts.enemyLabel || '', waitingText: 'Схватка начинается...',
      enemyTeamCount: enemies.length
    };
    enemies.forEach((m) => markSeen(m.species));
    world.locked = true; clearHeld();
    const bgZone = battle.mode === 'final' ? 'final' : battle.zone;
    el['battle-arena'].dataset.zone = bgZone;
    el['battle-bg'].innerHTML = A.battleBg(bgZone);
    el['battle-mode-label'].textContent = battle.mode === 'wild' ? 'Дикая встреча' : (battle.mode === 'guardian' ? 'Испытание хранителя' : 'Пробуждение алтаря');
    el['battle-place'].textContent = (battle.mode === 'final' ? 'Руины Зари · Алтарь' : world.map.name);
    el['battle-controls'].innerHTML = ''; el['battle-fx'].innerHTML = '';
    el['battle-arena'].classList.toggle('is-final', battle.mode === 'final');
    rebuildBattleSprite('enemy'); rebuildBattleSprite('player');
    updateBattleSprites(); renderBattleHud();
    el['battle-ball'].style.opacity = '0';
    el['battle-ball'].getAnimations().forEach((a) => a.cancel());
    setBattleMessage('...', '');
    el['battle-screen'].classList.remove('hidden');
    setMusic('battle');
    saveGame(true);
    const b = battle;
    (async () => {
      await delay(220);
      if (battle !== b) return;
      if (b.mode === 'wild') {
        sfx('encounter');
        await say('Дикий ' + nameOf(bEnemy()) + ' (ур. ' + bEnemy().level + ') выходит навстречу!', 'Дикий ' + nameOf(bEnemy()));
        if (battle !== b) return;
        await say('Вперёд, ' + nameOf(bActive()) + '!', 'Вы', 850);
      } else if (b.mode === 'guardian') {
        sfx('guardian');
        await say(b.guardian.title + ' ' + b.guardian.name + ' принимает вызов!', b.guardian.name);
        if (battle !== b) return;
        await say('Хранитель выпускает ' + nameOf(bEnemy()) + ' (ур. ' + bEnemy().level + ').', b.guardian.name);
        if (battle !== b) return;
        await say('Вперёд, ' + nameOf(bActive()) + '!', 'Вы', 850);
      } else {
        sfx('final');
        await say('Печати вспыхивают — алтарь пробуждается!', 'Алтарь Зари', 1100);
        if (battle !== b) return;
        await say('Дух Зари (ур. ' + bEnemy().level + ') взирает на вас с высоты!', 'Дух Зари', 1250);
        if (battle !== b) return;
        await say('Вперёд, ' + nameOf(bActive()) + '!', 'Вы', 850);
      }
      if (battle !== b) return;
      b.phase = 'menu'; renderBattleControls();
    })();
  }
  function startGuardianBattle(npc) {
    if (!npc || !npc.team) return;
    const enemies = npc.team.map(([sid, lvl]) => D.createMon(sid, lvl));
    beginBattle({ mode: 'guardian', enemies: enemies, zone: (world && world.map.zone) || 'forest', guardian: npc, enemyLabel: npc.title + ' ' + npc.name });
  }
  function startFinalBattle() {
    if (battle || !state.seals.length || state.seals.length < 3) return;
    beginBattle({ mode: 'final', enemies: [D.createMon('dukh', 12)], zone: 'ruins', enemyLabel: 'Дух Зари' });
  }
  function finishBattleUI() {
    battle = null;
    rebuildBattleSprite('enemy'); rebuildBattleSprite('player');
    el['battle-ball'].style.opacity = '0';
    el['battle-ball'].getAnimations().forEach((a) => a.cancel());
    el['battle-fx'].innerHTML = '';
    el['battle-controls'].innerHTML = '';
    el['enemy-sprite'].innerHTML = ''; el['player-sprite'].innerHTML = '';
    el['battle-screen'].classList.add('hidden');
    if (world) { world.locked = false; world.grace = 7; setMusic(world.map.music || 'village'); }
    updateHud(); promptKey = null;
  }
  function resetSpriteFx(side) {
    const inner = side === 'player' ? el['player-sprite'] : el['enemy-sprite'];
    const wrap = inner.parentElement;
    if (!wrap) return;
    try { wrap.getAnimations().forEach((a) => a.cancel()); } catch (e) { /* ignore */ }
    try { inner.getAnimations().forEach((a) => { if (a.animationName !== 'idleBob') a.cancel(); }); } catch (e) { /* ignore */ }
    wrap.style.transform = ''; wrap.style.opacity = ''; wrap.style.filter = '';
    inner.style.transform = ''; inner.style.opacity = ''; inner.style.filter = '';
  }
  function rebuildBattleSprite(side) {
    // Свежий узел бойца на каждый бой/смену: не даёт «залипнуть» анимациям появления и поимки.
    const id = side + '-sprite';
    const oldInner = el[id];
    if (!oldInner) return;
    const oldWrap = oldInner.parentElement;
    if (!oldWrap || !oldWrap.parentNode) return;
    const wrap = document.createElement('div');
    wrap.className = 'battle-sprite ' + side + '-sprite-wrap';
    const inner = document.createElement('div');
    inner.className = 'sprite-bob'; inner.id = id;
    wrap.appendChild(inner);
    oldWrap.parentNode.replaceChild(wrap, oldWrap);
    el[id] = inner;
  }
  function updateBattleSprites() {
    if (!battle) return;
    el['enemy-sprite'].innerHTML = A.monsterArt(bEnemy().species);
    el['player-sprite'].innerHTML = A.monsterArt(bActive().species);
  }
  function hudHtml(side) {
    const mon = side === 'player' ? bActive() : bEnemy();
    const sp = SPECIES[mon.species], max = D.getMaxHp(mon), pct = hpPercent(mon);
    let html = '<div class="hud-top"><strong class="hud-name">' + esc(sp.name) + '</strong><span class="hud-level">ур. ' + mon.level + '</span></div>' +
      '<div class="hud-types">' + sp.types.map((t) => A.typeBadge(t, true)).join('') + '</div>' +
      '<div class="hp-row"><span class="hp-label">HP</span><div class="hp-track"><div class="hp-fill ' + hpClass(pct) + '" style="width:' + pct + '%"></div></div><span class="hp-numbers">' + mon.hp + '/' + max + '</span></div>';
    if (side === 'player') {
      const need = D.xpNeeded(mon.level), xpw = clamp(Math.round(mon.xp / need * 100), 0, 100);
      html += '<div class="hud-xp"><i style="width:' + xpw + '%"></i></div><div class="hud-sub"><span>Опыт ' + mon.xp + ' / ' + need + '</span><div class="hud-party-dots">' +
        state.party.map((m, i) => '<span class="hud-party-dot ' + (i === battle.activeIndex ? 'is-current' : (m.hp > 0 ? 'is-alive' : 'is-out')) + '"></span>').join('') + '</div></div>';
    } else {
      let sub = battle.mode === 'wild' ? 'Дикий мирозверь' : (battle.guardian ? battle.guardian.title : 'Хранитель рассвета');
      if (battle.enemies.length > 1) {
        sub += ' <span class="hud-party-dots">' + battle.enemies.map((m, i) => '<span class="hud-party-dot ' + (i === battle.enemyIndex ? 'is-current' : (m.hp > 0 ? 'is-alive' : 'is-out')) + '"></span>').join('') + '</span>';
      }
      html += '<div class="hud-sub"><span>' + sub + '</span></div>';
    }
    return html;
  }
  function renderBattleHud() {
    if (!battle) return;
    el['enemy-hud'].innerHTML = hudHtml('enemy');
    el['player-hud'].innerHTML = hudHtml('player');
  }
  function canSwitchToAnother() {
    return state.party.some((m, i) => i !== battle.activeIndex && m.hp > 0);
  }
  function renderBattleControls() {
    if (!battle) { el['battle-controls'].innerHTML = ''; return; }
    const c = el['battle-controls'];
    if (battle.phase === 'menu') {
      const runDisabled = battle.mode !== 'wild';
      const switchable = canSwitchToAnother();
      c.innerHTML = '<div class="action-grid">' +
        '<button type="button" class="battle-action action-attack" data-ba="moves"><span class="action-icon">' + A.icon('sword', 22) + '</span><span><strong>Атака</strong><small>Выбрать приём</small></span></button>' +
        '<button type="button" class="battle-action action-bag" data-ba="bag"><span class="action-icon">' + A.icon('bag', 22) + '</span><span><strong>Сумка</strong><small>Сферы и эликсиры</small></span></button>' +
        '<button type="button" class="battle-action action-team" data-ba="team"' + (switchable ? '' : ' disabled') + '><span class="action-icon">' + A.icon('team', 22) + '</span><span><strong>Отряд</strong><small>' + (switchable ? 'Сменить мирозверя' : 'Нет других бойцов') + '</small></span></button>' +
        '<button type="button" class="battle-action action-run" data-ba="run"' + (runDisabled ? ' disabled' : '') + '><span class="action-icon">' + A.icon('run', 22) + '</span><span><strong>Бежать</strong><small>' + (runDisabled ? 'Из испытания не сбежать' : 'Покинуть дикий бой') + '</small></span></button>' +
        '</div>';
    } else if (battle.phase === 'moves') {
      const mon = bActive(), usable = mon.moves.filter((m) => m.pp > 0);
      let buttons = '';
      if (usable.length) {
        buttons = mon.moves.map((inst, i) => {
          const mv = MOVES[inst.id], col = typeColor(mv.type);
          return '<button type="button" class="move-btn" data-move="' + i + '" style="--move-color:' + col + '"' + (inst.pp <= 0 ? ' disabled' : '') + '>' +
            '<span class="move-name">' + esc(mv.name) + '</span><span class="move-type">' + A.TYPE_GLYPH[mv.type] + ' ' + esc(TYPES[mv.type].name) + '</span>' +
            '<span class="move-meta">сила ' + mv.power + ' · точность ' + mv.acc + '%</span><span class="move-pp">' + inst.pp + '/' + mv.pp + '</span></button>';
        }).join('');
      } else {
        buttons = '<button type="button" class="move-btn" data-move="struggle" style="--move-color:#a99d86"><span class="move-name">Рывок</span><span class="move-type">✦ Обычный</span><span class="move-meta">сила 28 · точность 100%</span><span class="move-pp">∞</span></button>';
      }
      c.innerHTML = '<div class="submenu-head"><span class="submenu-title">Приёмы · ' + esc(nameOf(mon)) + '</span><span class="submenu-note">' + (usable.length ? 'PP расходуются в бою' : 'Силы приёмов на исходе — доступен рывок') + '</span><button type="button" class="submenu-back" data-back>← Назад</button></div><div class="move-grid">' + buttons + '</div>';
    } else if (battle.phase === 'bag') {
      const mon = bActive(), full = mon.hp >= D.getMaxHp(mon);
      const note = { sphere: 'Шанс растёт при низком HP', lux: 'Повышенный шанс поимки', potion: '+' + ITEMS.potion.amount + ' HP · ' + nameOf(mon), elixir: '+' + ITEMS.elixir.amount + ' HP · ' + nameOf(mon) };
      const buttons = BAG_ORDER.map((id) => {
        const it = ITEMS[id], cnt = bagCount(id);
        let disabled = cnt <= 0;
        if (it.kind === 'ball' && battle.mode !== 'wild') disabled = true;
        if (it.kind === 'heal' && full) disabled = true;
        return '<button type="button" class="item-btn" data-item="' + id + '" style="--item-color:' + it.color + '"' + (disabled ? ' disabled' : '') + '><span class="item-btn-icon">' + A.icon(it.icon, 18) + '</span><span class="item-btn-info"><strong>' + esc(it.name) + '</strong><small>' + (it.kind === 'ball' && battle.mode !== 'wild' ? 'Только в дикой схватке' : note[id]) + '</small></span><span class="item-count">×' + cnt + '</span></button>';
      }).join('');
      c.innerHTML = '<div class="submenu-head"><span class="submenu-title">Сумка</span><span class="submenu-note">' + (battle.mode === 'wild' ? 'Сферы и эликсиры' : 'Эликсиры · сферы здесь не работают') + '</span><button type="button" class="submenu-back" data-back>← Назад</button></div><div class="item-grid">' + buttons + '</div>';
    } else if (battle.phase === 'team' || battle.phase === 'forced') {
      const forced = battle.phase === 'forced';
      const rows = state.party.map((m, i) => {
        const dis = m.hp <= 0 || i === battle.activeIndex;
        return '<button type="button" class="team-pick' + (i === battle.activeIndex ? ' is-active' : '') + '" data-switch="' + i + '"' + (dis ? ' disabled' : '') + '><span class="team-pick-art">' + A.monsterArt(m.species) + '</span><span class="team-pick-info"><span class="team-pick-top"><span>' + esc(nameOf(m)) + '</span><em>ур. ' + m.level + '</em></span><span class="team-pick-hp">' + (m.hp <= 0 ? 'Без сил' : 'HP ' + m.hp + ' / ' + D.getMaxHp(m) + (i === battle.activeIndex ? ' · в бою' : '')) + '</span></span></button>';
      }).join('');
      c.innerHTML = '<div class="submenu-head"><span class="submenu-title">' + (forced ? 'Кто продолжит бой?' : 'Сменить мирозверя') + '</span>' + (forced ? '<span class="submenu-note">Выберите бойца</span>' : '<span class="submenu-note">Замена занимает ход</span><button type="button" class="submenu-back" data-back>← Назад</button>') + '</div><div class="team-grid">' + rows + '</div>';
    } else if (battle.phase === 'busy') {
      c.innerHTML = '<div class="battle-waiting">' + esc(battle.waitingText || 'Ход совершается...') + '</div>';
    } else {
      c.innerHTML = '';
    }
  }
  function setBattlePhase(phase) {
    if (!battle) return;
    battle.phase = phase;
    if (phase === 'menu') {
      // Страховка от «залипших» анимаций после смены/поимки: бойцы всегда возвращаются в кадр.
      ['enemy', 'player'].forEach((side) => {
        const w = wrapFor(side);
        if (!w) return;
        try { w.getAnimations().forEach((a) => a.cancel()); } catch (e) { /* ignore */ }
        w.style.transform = ''; w.style.opacity = ''; w.style.filter = '';
      });
    }
    renderBattleControls();
  }

  /* ═══════════════════════ БОЙ: МАТЕМАТИКА ═══════════════════════ */

  function effectiveness(atkType, defTypes) {
    let mult = 1;
    for (const d of defTypes) {
      if (TYPES[atkType].strong.includes(d)) mult *= 1.6;
      if ((WEAK[d] || []).includes(atkType)) mult *= .65;
    }
    return mult;
  }
  function calcDamage(attacker, defender, mv) {
    const atk = D.getStat(attacker, 'atk'), def = Math.max(1, D.getStat(defender, 'def'));
    const base = (((2 * attacker.level / 5 + 2) * mv.power * atk / def) / 50 + 2) * 1.85;
    const eff = effectiveness(mv.type, SPECIES[defender.species].types);
    const stab = SPECIES[attacker.species].types.includes(mv.type) ? 1.25 : 1;
    const crit = Math.random() < .065 ? 1.5 : 1;
    const rand = .88 + Math.random() * .12;
    return { damage: Math.max(1, Math.floor(base * eff * stab * crit * rand)), eff: eff, crit: crit > 1, stab: stab };
  }
  function chooseEnemyMove(attacker, defender) {
    const usable = attacker.moves.filter((m) => m.pp > 0);
    if (!usable.length) return { id: 'struggle' };
    let best = null, bestScore = -1;
    for (const inst of usable) {
      const mv = MOVES[inst.id];
      const eff = effectiveness(mv.type, SPECIES[defender.species].types);
      const stab = SPECIES[attacker.species].types.includes(mv.type) ? 1.25 : 1;
      const score = mv.power * eff * stab * (mv.acc / 100) * (.82 + Math.random() * .36);
      if (score > bestScore) { bestScore = score; best = { id: inst.id }; }
    }
    return best || { id: 'struggle' };
  }

  /* ═══════════════════════ БОЙ: АНИМАЦИИ ═══════════════════════ */

  function wrapFor(side) { return (side === 'player' ? el['player-sprite'] : el['enemy-sprite']).parentElement; }
  function spriteFor(side) { return side === 'player' ? el['player-sprite'] : el['enemy-sprite']; }
  function centerFor(side) {
    const br = el['battlefield'].getBoundingClientRect(), sr = spriteFor(side).getBoundingClientRect();
    return { x: sr.left + sr.width * .5 - br.left, y: sr.top + sr.height * .5 - br.top };
  }
  async function lunge(side) {
    const w = wrapFor(side);
    const dx = side === 'player' ? 42 : -42, dy = side === 'player' ? -26 : 30;
    try {
      const a = w.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: .52 }, { transform: 'translate(0,0)' }], { duration: 300, easing: 'cubic-bezier(.2,.75,.3,1)' });
      await a.finished.catch(() => {});
    } catch (e) { await delay(230); }
  }
  function hitFlash(side) {
    const s = spriteFor(side);
    try { s.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(2.2) saturate(.55)', offset: .22 }, { filter: 'brightness(1)' }], { duration: 360, easing: 'ease-out' }); } catch (e) { /* ignore */ }
  }
  function spawnImpact(side, type, damage, eff, crit) {
    const c = centerFor(side), fx = el['battle-fx'], col = typeColor(type);
    if (!fx) return;
    const num = document.createElement('div');
    num.className = 'hit-number' + (eff > 1.25 ? ' is-super' : '') + (eff < .9 ? ' is-weak' : '');
    num.textContent = (crit ? 'Крит! ' : '') + '-' + damage;
    num.style.left = (c.x - 28) + 'px'; num.style.top = (c.y - 42) + 'px';
    fx.appendChild(num); setTimeout(() => { if (num.parentNode) num.parentNode.removeChild(num); }, 1000);
    const ring = document.createElement('div'); ring.className = 'fx-ring';
    ring.style.left = c.x + 'px'; ring.style.top = c.y + 'px'; ring.style.setProperty('--fx-color', col);
    fx.appendChild(ring); setTimeout(() => { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 620);
    const count = eff > 1.25 ? 16 : (eff < .9 ? 6 : 10);
    for (let i = 0; i < count; i++) {
      const p = document.createElement('i'); p.className = 'fx-burst';
      const a = Math.random() * TAU, dist = 34 + Math.random() * (eff > 1.25 ? 72 : 48);
      p.style.left = c.x + 'px'; p.style.top = c.y + 'px';
      p.style.setProperty('--dx', Math.cos(a) * dist + 'px'); p.style.setProperty('--dy', Math.sin(a) * dist + 'px');
      p.style.setProperty('--fx-color', i % 3 === 0 ? '#fff4bd' : col);
      p.style.animationDelay = (Math.random() * .07) + 's';
      fx.appendChild(p); setTimeout(() => { if (p.parentNode) p.parentNode.removeChild(p); }, 800);
    }
  }
  function showMiss(side) {
    const c = centerFor(side), fx = el['battle-fx'];
    if (!fx) return;
    const num = document.createElement('div'); num.className = 'hit-number is-miss'; num.textContent = 'мимо!';
    num.style.left = (c.x - 26) + 'px'; num.style.top = (c.y - 30) + 'px';
    fx.appendChild(num); setTimeout(() => { if (num.parentNode) num.parentNode.removeChild(num); }, 1000);
  }
  function koAnim(side) {
    const w = wrapFor(side), dir = side === 'enemy' ? 1 : -1;
    try {
      w.animate([{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(' + (22 * dir) + 'px) scale(.86) rotate(' + (dir * 4) + 'deg)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' });
    } catch (e) { /* ignore */ }
    return delay(400);
  }
  /* ═══════════════════════ БОЙ: ХОДЫ ═══════════════════════ */

  async function performMove(side, moveId) {
    if (!battle) return;
    const attacker = side === 'player' ? bActive() : bEnemy();
    const defender = side === 'player' ? bEnemy() : bActive();
    let mv = MOVES[moveId] || MOVES.struggle;
    if (moveId !== 'struggle') {
      const inst = attacker.moves.find((m) => m.id === moveId);
      if (!inst || inst.pp <= 0) { moveId = 'struggle'; mv = MOVES.struggle; }
      else inst.pp--;
    }
    const speaker = side === 'player' ? 'Вы' : enemySpeaker();
    battle.waitingText = side === 'player' ? 'Ваш мирозвер атакует...' : 'Соперник готовит удар...';
    await say(nameOf(attacker) + ' использует «' + mv.name + '»!', speaker);
    if (!battle) return;
    if (Math.random() * 100 > mv.acc) {
      sfx('miss'); showMiss(side === 'player' ? 'enemy' : 'player');
      await say('Атака прошла мимо!', '', 800);
      return;
    }
    const result = calcDamage(attacker, defender, mv);
    sfx('whoosh');
    await lunge(side);
    if (!battle) return;
    const targetSide = side === 'player' ? 'enemy' : 'player';
    hitFlash(targetSide);
    spawnImpact(targetSide, mv.type, result.damage, result.eff, result.crit);
    defender.hp = Math.max(0, defender.hp - result.damage);
    sfx(result.eff > 1.25 ? 'super' : (result.eff < .9 ? 'weak' : 'hit'));
    renderBattleHud();
    await delay(430);
    if (!battle) return;
    if (result.eff > 1.25) await say('Это суперэффективно!', '', 850);
    else if (result.eff < .9) await say('Это не очень эффективно...', '', 850);
  }
  async function enemyTurnOnly() {
    if (!battle) return;
    const enemy = bEnemy(), active = bActive();
    if (enemy.hp <= 0 || active.hp <= 0) { await settleAfterTurn(); return; }
    const chosen = chooseEnemyMove(enemy, active);
    await performMove('enemy', chosen.id);
    if (!battle) return;
    await settleAfterTurn();
  }
  async function settleAfterTurn() {
    if (!battle) return;
    if (bEnemy().hp <= 0) {
      const res = await handleEnemyFainted();
      if (!battle || res === 'won' || res === 'switched' || res === 'forced') return;
    }
    if (!battle) return;
    if (bActive().hp <= 0) {
      const res = await handlePlayerFainted();
      if (!battle || res === 'lost' || res === 'forced') return;
    }
    if (battle) setBattlePhase('menu');
  }
  async function handleEnemyFainted() {
    const enemy = bEnemy();
    sfx('faint');
    await koAnim('enemy');
    if (!battle) return 'won';
    await say(nameOf(enemy) + ' теряет сознание!', '', 900);
    if (!battle) return 'won';
    await awardExperience(enemy);
    if (!battle) return 'won';
    if (battle.enemyIndex < battle.enemies.length - 1) {
      battle.enemyIndex++;
      rebuildBattleSprite('enemy'); el['enemy-sprite'].innerHTML = A.monsterArt(bEnemy().species);
      renderBattleHud();
      const who = battle.mode === 'guardian' && battle.guardian ? battle.guardian.name + ' отправляет в бой ' : 'Появляется ';
      await say(who + nameOf(bEnemy()) + ' (ур. ' + bEnemy().level + ')!', battle.mode === 'guardian' && battle.guardian ? battle.guardian.name : '');
      if (!battle) return 'won';
      setBattlePhase('menu');
      return 'switched';
    }
    await winBattle();
    return 'won';
  }
  async function handlePlayerFainted() {
    const active = bActive();
    sfx('faint');
    await koAnim('player');
    if (!battle) return 'lost';
    await say(nameOf(active) + ' не может продолжать бой!', '', 900);
    if (!battle) return 'lost';
    if (state.party.some((m) => m.hp > 0)) {
      setBattlePhase('forced');
      return 'forced';
    }
    await loseBattle();
    return 'lost';
  }
  async function chooseMove(ref) {
    if (!battle || battle.phase !== 'moves') return;
    let moveId = ref === 'struggle' ? 'struggle' : null;
    if (ref !== 'struggle') {
      const inst = bActive().moves[Number(ref)];
      if (!inst) return;
      moveId = inst.id;
    }
    sfx('confirm');
    battle.phase = 'busy'; battle.waitingText = 'Ваш мирозвер готовится к удару...'; renderBattleControls();
    const active = bActive(), enemy = bEnemy();
    const enemyChoice = chooseEnemyMove(enemy, active);
    const pSpd = D.getStat(active, 'spd'), eSpd = D.getStat(enemy, 'spd');
    let order;
    if (pSpd > eSpd) order = ['player', 'enemy'];
    else if (eSpd > pSpd) order = ['enemy', 'player'];
    else order = Math.random() < .5 ? ['player', 'enemy'] : ['enemy', 'player'];
    for (const side of order) {
      if (!battle) return;
      if (bActive().hp <= 0 || bEnemy().hp <= 0) break;
      if (side === 'player') await performMove('player', moveId);
      else await performMove('enemy', enemyChoice.id);
    }
    if (!battle) return;
    await settleAfterTurn();
  }
  async function tryRun() {
    if (!battle || battle.phase !== 'menu' || battle.mode !== 'wild') return;
    sfx('click');
    battle.phase = 'busy'; battle.waitingText = 'Попытка побега...'; renderBattleControls();
    const a = bActive(), e = bEnemy();
    const chance = clamp(.55 + .35 * (D.getStat(a, 'spd') / Math.max(1, D.getStat(e, 'spd'))), .35, .95);
    if (Math.random() < chance) {
      sfx('run');
      await say('Вы успешно сбежали из боя!', 'Вы', 800);
      finishBattleUI(); saveGame(true);
      return;
    }
    await say('Сбежать не получилось!', '', 800);
    if (!battle) return;
    await enemyTurnOnly();
  }
  async function switchPlayerMon(idx) {
    if (!battle || battle.phase !== 'team') return;
    const m = state.party[idx];
    if (!m || m.hp <= 0 || idx === battle.activeIndex) return;
    sfx('confirm');
    battle.phase = 'busy'; battle.waitingText = 'Смена бойца...'; renderBattleControls();
    const oldName = nameOf(bActive());
    battle.activeIndex = idx;
    rebuildBattleSprite('player'); el['player-sprite'].innerHTML = A.monsterArt(bActive().species); renderBattleHud();
    await say('Возвращайся, ' + oldName + '! Вперёд, ' + nameOf(bActive()) + '!', 'Вы', 950);
    if (!battle) return;
    await enemyTurnOnly();
  }
  async function doForcedSwitch(idx) {
    if (!battle || battle.phase !== 'forced') return;
    const m = state.party[idx];
    if (!m || m.hp <= 0) return;
    sfx('confirm');
    battle.phase = 'busy'; battle.waitingText = 'Новый боец выходит на поле...'; renderBattleControls();
    battle.activeIndex = idx;
    rebuildBattleSprite('player'); el['player-sprite'].innerHTML = A.monsterArt(bActive().species); renderBattleHud();
    await say('Вперёд, ' + nameOf(bActive()) + '!', 'Вы', 900);
    if (!battle) return;
    setBattlePhase('menu');
  }
  async function useBattleItem(itemId) {
    if (!battle || battle.phase !== 'bag') return;
    const it = ITEMS[itemId];
    if (!it || bagCount(itemId) <= 0) return;
    if (it.kind === 'ball') { await throwSphere(itemId); return; }
    const active = bActive(), max = D.getMaxHp(active);
    if (active.hp >= max) return;
    sfx('click');
    battle.phase = 'busy'; battle.waitingText = 'Использование предмета...'; renderBattleControls();
    state.bag[itemId]--;
    const healed = Math.min(it.amount, max - active.hp);
    active.hp += healed;
    sfx('heal');
    await say('Вы используете «' + it.name + '». ' + nameOf(active) + ' восстанавливает ' + healed + ' HP.', 'Вы', 1000);
    renderBattleHud(); updateHud();
    if (!battle) return;
    await enemyTurnOnly();
  }

  /* ═══════════════════════ БОЙ: ПОИМКА ═══════════════════════ */

  function catchChance(enemy, itemId) {
    const sp = SPECIES[enemy.species], max = D.getMaxHp(enemy);
    const base = sp.catchRate * (.22 + .78 * (1 - enemy.hp / max)) * (itemId === 'lux' ? 1.8 : 1);
    return clamp(base, .03, .96);
  }
  async function throwSphere(itemId) {
    if (!battle || battle.phase !== 'bag' || battle.mode !== 'wild') return;
    const enemy = bEnemy(), sp = SPECIES[enemy.species];
    if (bagCount(itemId) <= 0) return;
    sfx('click');
    battle.phase = 'busy'; battle.waitingText = 'Бросок сферы...'; renderBattleControls();
    state.bag[itemId]--;
    const chance = catchChance(enemy, itemId);
    const success = Math.random() < chance;
    let shakes;
    if (success) shakes = 3;
    else { const r = Math.random(); shakes = r < Math.max(.2, chance * 1.25) ? 2 : (r < .58 ? 1 : 0); }
    const ball = el['battle-ball'];
    ball.classList.toggle('is-lux', itemId === 'lux');
    ball.getAnimations().forEach((a) => a.cancel());
    const bf = el['battlefield'].getBoundingClientRect();
    const ps = spriteFor('player').getBoundingClientRect(), es = spriteFor('enemy').getBoundingClientRect();
    const startX = ps.left + ps.width * .55 - bf.left - 17, startY = ps.top + ps.height * .38 - bf.top - 17;
    const endX = es.left + es.width * .5 - bf.left - 17, endY = es.top + es.height * .42 - bf.top - 17;
    ball.style.left = startX + 'px'; ball.style.top = startY + 'px'; ball.style.opacity = '1';
    sfx('catchThrow');
    await say('Вы бросаете «' + ITEMS[itemId].name + '»!', 'Вы', 700);
    if (!battle) return;
    try {
      const a = ball.animate([
        { transform: 'translate(0,0) rotate(0deg) scale(.85)', opacity: 0 },
        { opacity: 1, offset: .12 },
        { transform: 'translate(' + ((endX - startX) * .62) + 'px,' + ((endY - startY) * .62 - 52) + 'px) rotate(380deg)', offset: .7 },
        { transform: 'translate(' + (endX - startX) + 'px,' + (endY - startY) + 'px) rotate(620deg)', opacity: 1 }
      ], { duration: 540, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
      await a.finished.catch(() => {});
    } catch (e) { await delay(500); }
    if (!battle) return;
    ball.getAnimations().forEach((a) => a.cancel());
    ball.style.left = endX + 'px'; ball.style.top = endY + 'px'; ball.style.opacity = '1';
    sfx('catchSuck');
    try {
      const w = wrapFor('enemy');
      w.animate([{ transform: 'scale(1) translateY(0)', opacity: 1, filter: 'brightness(1)' }, { transform: 'scale(.12) translateY(6px)', opacity: .15, filter: 'brightness(2.4)' }], { duration: 360, easing: 'ease-in', fill: 'forwards' });
    } catch (e) { /* ignore */ }
    await say(nameOf(enemy) + ' затягивается внутрь сферы!', '', 700);
    if (!battle) return;
    await delay(280);
    for (let i = 0; i < shakes; i++) {
      sfx('catchShake');
      try {
        const a = ball.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-23deg)' }, { transform: 'rotate(20deg)' }, { transform: 'rotate(0deg)' }], { duration: 330, easing: 'ease-in-out' });
        await a.finished.catch(() => {});
      } catch (e) { await delay(330); }
      await delay(85);
    }
    if (success) {
      sfx('catchSuccess');
      try {
        ball.animate([{ transform: 'translateY(0) rotate(0deg) scale(1)' }, { transform: 'translateY(-22px) rotate(360deg) scale(1.12)', offset: .55 }, { transform: 'translateY(0) rotate(720deg) scale(1)' }], { duration: 560, easing: 'ease-out' });
      } catch (e) { /* ignore */ }
      await delay(450);
      await say('Поймали! ' + nameOf(enemy) + ' теперь ваш друг!', 'Вы', 1000);
      if (!battle) return;
      markCaught(enemy.species);
      let toBox = false;
      if (state.party.length < 6) state.party.push(enemy); else { state.box.push(enemy); toBox = true; }
      finishBattleUI(); saveGame(true); updateHud();
      openCatchModal(enemy, toBox);
    } else {
      sfx('catchBreak');
      try {
        ball.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.45)' }], { duration: 280, fill: 'forwards' });
      } catch (e) { /* ignore */ }
      ball.style.opacity = '0';
      rebuildBattleSprite('enemy'); el['enemy-sprite'].innerHTML = A.monsterArt(bEnemy().species);
      const br = el['battlefield'].getBoundingClientRect();
      const spark = document.createElement('div'); spark.className = 'fx-ring'; spark.style.left = (endX + 17) + 'px'; spark.style.top = (endY + 17) + 'px'; spark.style.setProperty('--fx-color', '#fff0aa'); el['battle-fx'].appendChild(spark); setTimeout(() => spark.remove(), 600);
      await say(nameOf(enemy) + ' вырвался из сферы!', '', 950);
      if (!battle) return;
      await enemyTurnOnly();
    }
  }

  /* ═══════════════════════ БОЙ: ОПЫТ, ПОБЕДА, ПОРАЖЕНИЕ ═══════════════════════ */

  function learnMovesForLevel(mon, level) {
    const msgs = [];
    const learn = SPECIES[mon.species].learnset;
    for (const [lv, moveId] of learn) {
      if (lv !== level) continue;
      if (mon.moves.some((m) => m.id === moveId)) continue;
      const mv = MOVES[moveId];
      if (mon.moves.length < 4) {
        mon.moves.push(D.moveInst(moveId));
        msgs.push(nameOf(mon) + ' выучил новый приём — «' + mv.name + '»!');
      } else {
        let low = 0;
        for (let k = 1; k < mon.moves.length; k++) if (MOVES[mon.moves[k].id].power < MOVES[mon.moves[low].id].power) low = k;
        if (mv.power > MOVES[mon.moves[low].id].power) {
          const forgotten = MOVES[mon.moves[low].id].name;
          mon.moves[low] = D.moveInst(moveId);
          msgs.push(nameOf(mon) + ' забывает «' + forgotten + '» и учит «' + mv.name + '»!');
        }
      }
    }
    return msgs;
  }
  function applyEvolution(mon) {
    const sp = SPECIES[mon.species];
    if (!sp.evolvesAt || !sp.evolvesTo || mon.level < sp.evolvesAt) return null;
    const oldName = sp.name, evo = SPECIES[sp.evolvesTo], before = D.getMaxHp(mon);
    mon.species = sp.evolvesTo;
    const after = D.getMaxHp(mon);
    mon.hp = Math.min(after, mon.hp + (after - before));
    markSeen(sp.evolvesTo); markCaught(sp.evolvesTo);
    return { oldName: oldName, newName: evo.name };
  }
  async function gainXp(mon, amount, announce) {
    mon.xp += amount;
    if (announce) await say(nameOf(mon) + ' получает ' + amount + ' опыта!', 'Опыт', 900);
    while (mon.level < 40 && mon.xp >= D.xpNeeded(mon.level)) {
      mon.xp -= D.xpNeeded(mon.level);
      const before = D.getMaxHp(mon);
      mon.level++;
      const after = D.getMaxHp(mon);
      mon.hp = Math.min(after, mon.hp + (after - before));
      if (announce) await say('Уровень повышен! ' + nameOf(mon) + ' — теперь ур. ' + mon.level + '.', 'Новый уровень', 1000);
      const msgs = learnMovesForLevel(mon, mon.level);
      if (announce) for (const m of msgs) await say(m, 'Новый приём', 1050);
      const evo = applyEvolution(mon);
      if (evo) {
        markSeen(mon.species); markCaught(mon.species);
        if (battle) { if (bActive() === mon) { rebuildBattleSprite('player'); el['player-sprite'].innerHTML = A.monsterArt(mon.species); } else if (bEnemy() === mon) { rebuildBattleSprite('enemy'); el['enemy-sprite'].innerHTML = A.monsterArt(mon.species); } renderBattleHud(); }
        sfx('levelUp');
        if (announce) await say(evo.oldName + ' превращается в ' + evo.newName + '!', 'Эволюция', 1300);
      }
    }
    if (battle) { if (announce) { renderBattleHud(); } else { /* no UI */ } }
  }
  function gainXpSilent(mon, amount) {
    mon.xp += amount;
    while (mon.level < 40 && mon.xp >= D.xpNeeded(mon.level)) {
      mon.xp -= D.xpNeeded(mon.level);
      const before = D.getMaxHp(mon); mon.level++;
      const after = D.getMaxHp(mon); mon.hp = Math.min(after, mon.hp + (after - before));
      learnMovesForLevel(mon, mon.level);
      applyEvolution(mon);
    }
  }
  async function awardExperience(defeated) {
    if (!battle) return;
    const winner = bActive();
    const base = Math.max(1, Math.round(SPECIES[defeated.species].xp * defeated.level * .82));
    const share = Math.max(1, Math.floor(base * .25));
    await gainXp(winner, base, true);
    if (!battle) return;
    state.party.forEach((m, i) => { if (i !== battle.activeIndex && m.hp > 0) gainXpSilent(m, share); });
    renderBattleHud(); updateHud(); saveGame(true);
  }
  async function winBattle() {
    const b = battle;
    if (!b) return;
    if (b.mode === 'guardian') await say(b.guardian.name + ' признаёт ваше мастерство!', b.guardian.name, 1050);
    else if (b.mode === 'final') await say('Дух Зари медленно опускается к алтарю...', '', 1100);
    else await say('Дикий ' + nameOf(bEnemy()) + ' побеждён!', '', 900);
    if (!battle) return;
    let reward;
    if (b.mode === 'guardian' && b.guardian) {
      const g = b.guardian;
      state.flags['guardian_' + g.guardian] = true;
      if (!state.seals.includes(g.seal)) state.seals.push(g.seal);
      state.coins += g.coins; state.battlesWon++;
      D.reviveAll(state.party);
      reward = { kind: 'seal', guardian: g, seal: g.seal, coins: g.coins };
      sfx('seal');
    } else if (b.mode === 'final') {
      state.flags.final = true; state.coins += 500; state.battlesWon++;
      let dukh = state.party.find((m) => m.species === 'dukh') || state.box.find((m) => m.species === 'dukh');
      if (!dukh) { dukh = D.createMon('dukh', 12); if (state.party.length < 6) state.party.push(dukh); else state.box.push(dukh); }
      markSeen('dukh'); markCaught('dukh'); D.reviveAll(state.party);
      reward = { kind: 'final' };
      sfx('victory');
    } else {
      state.battlesWon++;
      reward = { kind: 'wild' };
    }
    finishBattleUI(); saveGame(true); updateHud();
    if (reward.kind === 'seal') {
      const g = reward.guardian;
      openDialogue({ speaker: g.name, title: g.title, avatar: initialOf(g.name), lines: g.defeat, onDone: () => { openRewardModal(reward); } });
    } else if (reward.kind === 'final') {
      openEndingModal();
    }
  }
  async function loseBattle() {
    if (!battle) return;
    await say('У вашей команды не осталось сил...', '', 1000);
    const lost = Math.min(state.coins, Math.floor(state.coins * .1));
    state.coins -= lost; D.reviveAll(state.party);
    finishBattleUI();
    loadMap('village', { x: 25, y: 8, dir: 'up' }, { banner: false, grace: 4 });
    updateHud(); saveGame(true);
    openInfoModal('Вы очнулись в Тихой Роще', 'Профессор Ива подлечила вашу команду, и друзья снова рядом. Вы потеряли <b>' + lost + ' кристаллов</b>, но приключение продолжается!<br><br>Перед следующей схваткой отдохните у источника и загляните в лавку.', 'В путь!');
  }

  /* ═══════════════════════ БОЙ: СОБЫТИЯ И КЛАВИШИ ═══════════════════════ */

  function onBattleControlsClick(e) {
    const btn = e.target.closest('button');
    if (!btn || !battle || btn.disabled || battle.phase === 'busy') return;
    if (btn.dataset.ba) {
      sfx('click');
      const a = btn.dataset.ba;
      if (a === 'moves') setBattlePhase('moves');
      else if (a === 'bag') setBattlePhase('bag');
      else if (a === 'team') setBattlePhase('team');
      else if (a === 'run') tryRun();
      return;
    }
    if (btn.hasAttribute('data-back')) {
      if (battle.phase === 'forced') return;
      sfx('cancel'); setBattlePhase('menu'); return;
    }
    if (btn.dataset.move != null && battle.phase === 'moves') { chooseMove(btn.dataset.move); return; }
    if (btn.dataset.item && battle.phase === 'bag') { useBattleItem(btn.dataset.item); return; }
    if (btn.dataset.switch != null) {
      const idx = Number(btn.dataset.switch);
      if (battle.phase === 'forced') doForcedSwitch(idx);
      else if (battle.phase === 'team') switchPlayerMon(idx);
    }
  }

  function onKeyDown(e) {
    const code = e.code;
    if (code === 'Escape') {
      if (dialogue) { cancelDialogue(); e.preventDefault(); return; }
      if (overlay) { if (overlay.closable !== false) { closeOverlay(); e.preventDefault(); } return; }
      if (battle && (battle.phase === 'moves' || battle.phase === 'bag' || battle.phase === 'team')) {
        sfx('cancel'); setBattlePhase('menu'); e.preventDefault();
      }
      return;
    }
    if (dialogue) {
      if ((code === 'Space' || code === 'Enter' || code === 'KeyE') && !e.repeat) { e.preventDefault(); advanceDialogue(); }
      return;
    }
    if (overlay) return;
    if (battle) {
      if ((code === 'Space' || code === 'Enter') && battle.phase === 'busy' && !e.repeat) { e.preventDefault(); skipBattleMessage(); }
      return;
    }
    if (!gameActive) return;
    if (KEYDIR[code]) {
      if (!keysDown.has(code)) { keysDown.add(code); heldDirs.push(KEYDIR[code]); }
      e.preventDefault();
      return;
    }
    const tag = document.activeElement && document.activeElement.tagName;
    if ((code === 'Space' || code === 'Enter') && tag === 'BUTTON') return;
    if ((code === 'KeyE' || code === 'Space' || code === 'Enter') && !e.repeat) {
      e.preventDefault(); unlockAudio(); interact();
    }
  }
  function onKeyUp(e) {
    const code = e.code;
    keysDown.delete(code);
    const d = KEYDIR[code];
    if (d) {
      for (let i = heldDirs.length - 1; i >= 0; i--) if (heldDirs[i] === d) heldDirs.splice(i, 1);
    }
  }

  /* ═══════════════════════ СОБЫТИЯ ОВЕРЛЕЯ ═══════════════════════ */

  function onOverlayClick(e) {
    const root = el['overlay-root'];
    if (e.target === root) { if (overlay && overlay.closable !== false) closeOverlay(); return; }
    const closeBtn = e.target.closest('[data-modal-close]');
    if (closeBtn) { sfx('click'); closeOverlay(); return; }
    const card = e.target.closest('[data-starter]');
    if (card) { selectStarter(card.dataset.starter); return; }
    if (e.target.closest('#confirm-starter')) { if (starterPick) { sfx('confirm'); beginNewGame(starterPick); } return; }
    if (e.target.closest('[data-confirm-yes]')) { const cb = overlay && overlay.onYes; sfx('confirm'); closeOverlay(true); if (cb) cb(); return; }
    if (e.target.closest('[data-confirm-no]')) { sfx('cancel'); closeOverlay(); return; }
    const roster = e.target.closest('[data-roster]');
    if (roster) { selectedTeamUid = roster.dataset.roster; sfx('click'); replaceOverlay(renderTeamHtml()); return; }
    const lead = e.target.closest('[data-team-lead]');
    if (lead) { setTeamLeader(lead.dataset.teamLead); return; }
    const bagItem = e.target.closest('[data-bag-item]');
    if (bagItem) { selectedBagItem = bagItem.dataset.bagItem; sfx('click'); replaceOverlay(renderBagHtml()); return; }
    const bagUse = e.target.closest('[data-bag-use]');
    if (bagUse) { useBagItemOn(bagUse.dataset.bagUse); return; }
    const buy = e.target.closest('[data-buy]');
    if (buy) { buyItem(buy.dataset.buy); return; }
  }

  /* ═══════════════════════ ЦИКЛ И ИНИЦИАЛИЗАЦИЯ ═══════════════════════ */

  function loop(now) {
    const dt = Math.min(50, Math.max(0, now - (lastFrame || now)));
    lastFrame = now;
    if (world && gameActive) {
      const paused = !!(dialogue || overlay || battle || world.locked);
      if (!paused) {
        updateWorld(dt);
        state.playSeconds = (state.playSeconds || 0) + dt / 1000;
      }
      updateCamera(dt);
      WA.render({
        ctx: world.ctx, map: world.map, base: world.base,
        camX: Math.round(world.camX), camY: Math.round(world.camY), t: now / 1000,
        player: { px: world.px, py: world.py, dir: world.dir, moving: world.moving, walk: world.walkPhase, tileX: world.tileX, tileY: world.tileY },
        npcs: worldNpcs(), seals: state.seals, finalDone: !!state.flags.final
      });
      updatePrompt();
    }
    requestAnimationFrame(loop);
  }

  function bindEvents() {
    el['btn-new'].addEventListener('click', () => {
      unlockAudio(); setMusic('title'); sfx('click');
      const existing = loadSave();
      if (existing) openConfirm('Новое приключение', 'Начать заново?', 'Текущее сохранение будет перезаписано. Ваш нынешний отряд и собранные печати останутся только в памяти.', 'Начать заново', () => openStarterSelect());
      else openStarterSelect();
    });
    el['btn-continue'].addEventListener('click', () => {
      unlockAudio(); sfx('confirm');
      const s = loadSave();
      if (s) startGameFromSave(s); else refreshTitle();
    });
    el['btn-howto'].addEventListener('click', () => { unlockAudio(); setMusic('title'); sfx('click'); openHowTo(); });
    el['btn-sound'].addEventListener('click', toggleMute);
    el['battle-sound'].addEventListener('click', toggleMute);
    el['dialogue-box'].addEventListener('click', advanceDialogue);
    el['battle-message'].addEventListener('click', skipBattleMessage);
    el['battle-controls'].addEventListener('click', onBattleControlsClick);
    el['overlay-root'].addEventListener('click', onOverlayClick);
    document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => { const w = b.dataset.open; if (w === 'sound') toggleMute(); else openPanel(w); }));
    el['touch-action'].addEventListener('click', () => { unlockAudio(); interact(); });
    el['touch-quest'].addEventListener('click', () => openPanel('quest'));
    document.querySelectorAll('.dpad-btn').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); unlockAudio();
        touchPointers.set(e.pointerId, { dir: btn.dataset.dir, btn: btn });
        btn.classList.add('active');
        try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      });
      const end = (e) => { const p = touchPointers.get(e.pointerId); if (p) { touchPointers.delete(e.pointerId); p.btn.classList.remove('active'); } };
      btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end); btn.addEventListener('lostpointercapture', end);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearHeld);
    window.addEventListener('pagehide', () => { if (state) saveGame(true); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && state) saveGame(true); });
    window.addEventListener('error', (e) => { (window.__MZ_ERRORS__ = window.__MZ_ERRORS__ || []).push(String(e.message || e.error)); });
    window.addEventListener('unhandledrejection', (e) => { (window.__MZ_ERRORS__ = window.__MZ_ERRORS__ || []).push(String(e.reason)); });
  }

  function init() {
    cacheEls(); fillHeroArt(); bindEvents(); refreshTitle(); updateSoundButtons();
    WA.prepare(maps);
    if (location.search.includes('debug')) {
      window.__MZ_DEBUG__ = {
        state: () => state, battle: () => battle, world: () => world, maps: maps,
        newGame: (starter) => beginNewGame(starter || 'iskra'),
        continue: () => { const s = loadSave(); if (s) startGameFromSave(s); },
        teleport: (mapId, x, y, dir) => { if (!state) return; world.locked = false; loadMap(mapId, { x: x, y: y, dir: dir || 'down' }, { banner: false }); },
        wild: (sid, lvl) => { if (!state || battle) return; if (!world) loadMap('village', { x: 25, y: 8, dir: 'up' }, { banner: false }); world.locked = true; beginBattle({ mode: 'wild', enemies: [D.createMon(sid, lvl || 5)], zone: world.map.zone }); },
        guardian: (gid) => { if (!state || battle) return; let npc = null, z = 'forest'; Object.keys(maps).forEach((k) => { const n = maps[k].npcs.find((q) => q.guardian === gid); if (n) { npc = n; z = maps[k].zone; } }); if (!npc) return; world.locked = true; beginBattle({ mode: 'guardian', enemies: npc.team.map(([s, l]) => D.createMon(s, l)), zone: z, guardian: npc, enemyLabel: npc.title + ' ' + npc.name }); },
        final: () => { if (!state || battle) return; world.locked = true; beginBattle({ mode: 'final', enemies: [D.createMon('dukh', 12)], zone: 'ruins', enemyLabel: 'Дух Зари' }); },
        skip: () => skipBattleMessage(), advance: () => advanceDialogue(), interact: () => interact(),
        startMove: (dir) => { if (!world) return; heldDirs.push(dir); },
        stopMove: (dir) => { for (let i = heldDirs.length - 1; i >= 0; i--) if (heldDirs[i] === dir) heldDirs.splice(i, 1); },
        setSeals: (arr) => { if (!state) return; state.seals = arr.slice(); updateHud(); },
        setFlag: (k, v) => { if (state) { state.flags[k] = v; updateHud(); } },
        give: (id, n) => { if (ITEMS[id]) { addItem(id, n || 1); updateHud(); } },
        heal: () => { if (state) { D.reviveAll(state.party); updateHud(); } },
        openPanel: (p) => openPanel(p), closeOverlay: (silent) => closeOverlay(silent),
        setSelectedBagItem: (id) => { selectedBagItem = id; }
      };
    }
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
