/* =========================================================
   ТИШЕ, СОСЕДИ! — игровая логика
   Чистый JavaScript без внешних библиотек.
   ========================================================= */

(() => {
  "use strict";

  // ---------- Настройки игры ----------
  const TOTAL_VISITS = 5;
  const FUSE_MIN = 2.0;
  const FUSE_MAX = 7.0;
  const GRACE_START = 1.55;
  const GRACE_STEP = 0.12;
  const GRACE_MIN = 0.95;
  const PEEK_TIME = 0.68;
  const LEAVE_TIME = 1.35;
  const STORAGE_KEY = "tise-sosedi-save-v1";

  const SHOW_IDS = ["serial", "dance", "football", "cooking", "news"];

  const SHOWS = {
    serial: {
      title: "Тени на лестнице",
      channel: "3",
      kind: "сериал",
    },
    dance: {
      title: "Танцы со звёздами",
      channel: "7",
      kind: "шоу",
    },
    football: {
      title: "Футбол. Финал",
      channel: "12",
      kind: "спорт",
    },
    cooking: {
      title: "Кухня на ночь",
      channel: "1",
      kind: "еда",
    },
    news: {
      title: "Новости в 23:00",
      channel: "5",
      kind: "новости",
    },
  };

  const COMPLAINTS = [
    {
      text: "«Телевизор горел, как маяк! Я всё зафиксировала».",
      author: "Зинаида Петровна, кв. 14",
    },
    {
      text: "«В такое время — и с телевизором! Безобразие».",
      author: "Виктор Семёнович, кв. 14",
    },
    {
      text: "«Свет из-под двери — на весь коридор. Пришлось стучать».",
      author: "Марина, кв. 16",
    },
    {
      text: "«Я всё видела: экран светился даже сквозь шторы!»",
      author: "Зинаида Петровна, кв. 14",
    },
    {
      text: "«Последнее предупреждение. Уже пишу куда следует».",
      author: "Виктор Семёнович, кв. 14",
    },
  ];

  const SNEAK_COMPLAINT = "«Вы включили телевизор прямо у меня на глазах! Так дело не пойдёт».";

  const SHOW_AUDIO = {
    serial: {
      gap: 0.33,
      type: "triangle",
      vol: 0.043,
      notes: [220, 277.18, 329.63, 277.18, 246.94, 293.66, 369.99, 293.66],
    },
    dance: {
      gap: 0.21,
      type: "square",
      vol: 0.021,
      notes: [392, 523.25, 587.33, 523.25, 440, 523.25, 659.25, 587.33],
    },
    football: {
      gap: 0.24,
      type: "sawtooth",
      vol: 0.017,
      notes: [196, 196, 246.94, 196, 220, 220, 261.63, 246.94],
    },
    cooking: {
      gap: 0.3,
      type: "sine",
      vol: 0.056,
      notes: [329.63, 392, 440, 392, 329.63, 293.66, 261.63, 293.66],
    },
    news: {
      gap: 0.27,
      type: "triangle",
      vol: 0.041,
      notes: [196, 246.94, 293.66, 246.94, 220, 261.63, 329.63, 293.66],
    },
  };

  const reduceMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // ---------- Короткие помощники ----------
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const padTwo = (value) => String(value).padStart(2, "0");

  // ---------- Ссылки на элементы ----------
  const els = {
    app: $("#app"),
    room: $("#room"),
    noiseState: $("#noiseState"),
    noiseTrack: $("#noiseTrack"),
    noiseFill: $("#noiseFill"),
    visitDots: $$("#visitDots i"),
    visitCount: $("#visitCount"),
    scoreValue: $("#scoreValue"),
    muteButton: $("#muteButton"),
    pauseButton: $("#pauseButton"),
    tvButton: $("#tvButton"),
    remoteButton: $("#remoteButton"),
    remoteKicker: $("#remoteKicker"),
    remoteLabel: $("#remoteLabel"),
    caption: $("#caption"),
    captionText: $("#captionText"),
    doorBadge: $("#doorBadge"),
    doorText: $("#doorText"),
    doorTimer: $("#doorTimer"),
    toast: $("#toast"),
    menuOverlay: $("#menuOverlay"),
    pauseOverlay: $("#pauseOverlay"),
    caughtOverlay: $("#caughtOverlay"),
    winOverlay: $("#winOverlay"),
    overlays: $$(".overlay"),
    startButton: $("#startButton"),
    resumeButton: $("#resumeButton"),
    restartButton: $("#restartButton"),
    pauseMenuButton: $("#pauseMenuButton"),
    retryButton: $("#retryButton"),
    caughtMenuButton: $("#caughtMenuButton"),
    playAgainButton: $("#playAgainButton"),
    winMenuButton: $("#winMenuButton"),
    menuBest: $("#menuBest"),
    complaintNumber: $("#complaintNumber"),
    complaintText: $("#complaintText"),
    complaintAuthor: $("#complaintAuthor"),
    caughtVisit: $("#caughtVisit"),
    caughtScore: $("#caughtScore"),
    winScore: $("#winScore"),
    winBest: $("#winBest"),
    winBestLabel: $("#winBestLabel"),
    confetti: $("#confetti"),
    announcer: $("#announcer"),
  };

  // ---------- Состояние игры ----------
  const state = {
    mode: "menu", // menu | playing | paused | caught | won
    tvOn: false,
    noise: 0, // накопленный шум, 0..100
    visitIndex: 0, // сколько визитов уже пережито
    score: 0,
    best: 0,
    muted: false,
    visitActive: false,
    fuse: 4, // сколько секунд работы ТВ нужно до 100% шума
    grace: GRACE_START, // сколько времени есть на реакцию после 100%
    watched: 0, // сколько секунд ТВ работал в текущем визите
    neighbor: "quiet", // quiet | approaching | peeking | leaving
    neighborTimer: 0,
    neighborTotal: 0,
    deck: [],
    showId: "serial",
    caughtReason: "",
    complaintNo: 0,
    newRecord: false,
    lastFrame: 0,
  };

  let activeOverlay = null;
  let lastNoiseLabel = "";
  let lastNoiseLevel = "";
  let toastTimeout = 0;
  let announceTimeout = 0;

  // ---------- Звук: всё синтезируется через Web Audio ----------
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.muted = false;
      this.seqId = null;
      this.step = 0;
      this.musicClock = 0;
    }

    ensure() {
      if (this.ctx) return;
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      try {
        this.ctx = new AudioCtor();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.6;
        this.master.connect(this.ctx.destination);
      } catch {
        this.ctx = null;
        this.master = null;
      }
    }

    unlock() {
      this.ensure();
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    setMuted(muted) {
      this.muted = muted;
      if (!this.ctx || !this.master) return;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(muted ? 0 : 0.6, now, 0.02);
    }

    resetMusic() {
      this.seqId = null;
      this.step = 0;
      this.musicClock = 0;
    }

    tone(freq, duration, options = {}) {
      if (!this.ctx || this.muted) return;
      const { type = "sine", vol = 0.08, delay = 0, slideTo = 0 } = options;
      try {
        const start = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        if (slideTo) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(1, slideTo), start + duration);
        }
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), start + Math.min(0.018, duration / 3));
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(gain);
        gain.connect(this.master);
        osc.start(start);
        osc.stop(start + duration + 0.04);
      } catch {
        // Звук не должен ломать игру.
      }
    }

    burst(duration = 0.08, vol = 0.14, delay = 0, cutoff = 380) {
      if (!this.ctx || this.muted) return;
      try {
        const sampleRate = this.ctx.sampleRate;
        const length = Math.max(1, Math.floor(sampleRate * duration));
        const buffer = this.ctx.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.2);
        }
        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = cutoff;
        const gain = this.ctx.createGain();
        gain.gain.value = vol;
        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.master);
        source.start(this.ctx.currentTime + delay);
      } catch {
        // Звук не должен ломать игру.
      }
    }

    tvOn(showId) {
      this.ensure();
      this.seqId = showId;
      this.step = 0;
      this.musicClock = 0;
      this.tone(440, 0.065, { type: "triangle", vol: 0.045 });
      this.tone(659.25, 0.095, { type: "triangle", vol: 0.05, delay: 0.065 });
    }

    tvOff() {
      this.tone(330, 0.075, { type: "triangle", vol: 0.05, slideTo: 110 });
      this.burst(0.065, 0.075, 0, 700);
      this.seqId = null;
    }

    updateMusic(dt) {
      if (!this.ctx || this.muted) return;
      const seq = SHOW_AUDIO[this.seqId];
      if (!seq) return;
      this.musicClock -= dt;
      let guard = 0;
      while (this.musicClock <= 0 && guard < 4) {
        const note = seq.notes[this.step % seq.notes.length];
        this.tone(note, Math.min(0.28, seq.gap * 0.8), { type: seq.type, vol: seq.vol });
        this.step += 1;
        this.musicClock += seq.gap;
        guard += 1;
      }
    }

    knock() {
      this.ensure();
      [0, 0.17, 0.34].forEach((delay, index) => {
        this.tone(112 - index * 5, 0.12, {
          type: "sine",
          vol: 0.16,
          delay,
          slideTo: 62,
        });
        this.burst(0.085, 0.14, delay, 300);
      });
    }

    peek() {
      this.tone(174.61, 0.12, { type: "triangle", vol: 0.04 });
      this.tone(146.83, 0.18, { type: "triangle", vol: 0.036, delay: 0.13 });
    }

    safe() {
      [523.25, 659.25, 783.99].forEach((note, index) => {
        this.tone(note, 0.24, { type: "triangle", vol: 0.048, delay: index * 0.085 });
      });
    }

    caught() {
      this.ensure();
      this.tone(196, 0.25, { type: "sawtooth", vol: 0.065, slideTo: 98 });
      this.tone(164.81, 0.28, { type: "sawtooth", vol: 0.058, delay: 0.2, slideTo: 82 });
      this.tone(130.81, 0.48, { type: "square", vol: 0.05, delay: 0.42, slideTo: 55 });
      this.burst(0.22, 0.11, 0.08, 460);
    }

    win() {
      this.ensure();
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((note, index) => {
        this.tone(note, 0.5, { type: "triangle", vol: 0.058, delay: index * 0.115 });
        this.tone(note / 2, 0.5, { type: "sine", vol: 0.03, delay: index * 0.115 });
      });
      this.burst(0.55, 0.035, 0.04, 4000);
    }
  }

  const audio = new SoundEngine();

  // ---------- Сохранение рекорда и звука ----------
  function loadMeta() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : {};
      const best = Number(data.best);
      state.best = Number.isFinite(best) ? Math.max(0, Math.floor(best)) : 0;
      state.muted = Boolean(data.muted);
    } catch {
      state.best = 0;
      state.muted = false;
    }
    audio.muted = state.muted;
  }

  function saveMeta() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ best: state.best, muted: state.muted }));
    } catch {
      // Приватный режим или file:// без хранилища — просто играем без сохранения.
    }
  }

  // ---------- Случайности и подготовка ----------
  function shuffle(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function randomFuse() {
    return Math.round((FUSE_MIN + Math.random() * (FUSE_MAX - FUSE_MIN)) * 100) / 100;
  }

  function graceForVisit(index) {
    return Math.max(GRACE_MIN, GRACE_START - index * GRACE_STEP);
  }

  function resetRunState() {
    state.tvOn = false;
    state.noise = 0;
    state.visitIndex = 0;
    state.score = 0;
    state.visitActive = false;
    state.watched = 0;
    state.neighbor = "quiet";
    state.neighborTimer = 0;
    state.neighborTotal = 0;
    state.caughtReason = "";
    state.complaintNo = 0;
    state.newRecord = false;
    state.deck = shuffle(SHOW_IDS);
    state.showId = state.deck[0];
    state.fuse = randomFuse();
    state.grace = graceForVisit(0);
    lastNoiseLabel = "";
    lastNoiseLevel = "";
    audio.resetMusic();
  }

  // ---------- Текст и визуальные состояния ----------
  function noiseInfo() {
    if (state.mode === "caught") return { level: "danger", label: "Засветился" };
    if (state.mode === "won") return { level: "low", label: "Тишина" };
    if (state.mode === "menu") return { level: "idle", label: "Тихо" };
    if (state.neighbor === "approaching") {
      return state.tvOn
        ? { level: "danger", label: "Соседи идут!" }
        : { level: "hold", label: "Ты выключил" };
    }
    if (state.neighbor === "peeking") {
      return state.tvOn
        ? { level: "danger", label: "Застукали!" }
        : { level: "hold", label: "Смотрят…" };
    }
    if (state.neighbor === "leaving") {
      return state.tvOn
        ? { level: "danger", label: "Заметили!" }
        : { level: "hold", label: "Уходят…" };
    }
    if (state.noise >= 85) return { level: "danger", label: "На пределе" };
    if (state.noise >= 65) return { level: "warn", label: "Громко" };
    if (state.noise >= 35) return { level: "mid", label: "Громче" };
    if (state.noise > 0 && !state.tvOn) return { level: "idle", label: "ТВ выкл" };
    return { level: "low", label: "Тихо" };
  }

  function doorInfo() {
    if (state.mode === "caught") return { label: "Засветился!", state: "caught" };
    if (state.mode === "won") return { label: "Все спят", state: "quiet" };
    if (state.mode === "menu") return { label: "У двери тихо", state: "quiet" };
    switch (state.neighbor) {
      case "approaching":
        return { label: "Соседи у двери!", state: "approaching" };
      case "peeking":
        return {
          label: state.tvOn ? "Застукали!" : "Смотрят в глазок…",
          state: "peeking",
        };
      case "leaving":
        return { label: "Уходят…", state: "leaving" };
      default:
        return { label: "У двери тихо", state: "quiet" };
    }
  }

  function captionInfo() {
    if (state.mode === "menu") {
      return { tone: "idle", text: "Нажми «Начать вечер» — и не шуми." };
    }
    if (state.mode === "paused") {
      return { tone: "hold", text: "Пауза. Соседи тоже ждут." };
    }
    if (state.mode === "caught") {
      return { tone: "danger", text: "Соседи всё видели. Придётся переиграть вечер." };
    }
    if (state.mode === "won") {
      return { tone: "safe", text: "Тишина. Соседи спят, вечер спасён." };
    }

    if (state.neighbor === "approaching") {
      return state.tvOn
        ? { tone: "danger", text: "ШАГИ У ДВЕРИ! Выключай телевизор, пока не заглянули!" }
        : { tone: "hold", text: "ТВ выключен. Затаись — сейчас посмотрят в глазок…" };
    }
    if (state.neighbor === "peeking") {
      return state.tvOn
        ? { tone: "danger", text: "Они видят телевизор! Поздно…" }
        : { tone: "hold", text: "Соседка смотрит в глазок… Только не включай телевизор!" };
    }
    if (state.neighbor === "leaving") {
      return state.tvOn
        ? { tone: "danger", text: "Она ещё у двери! Телевизор снова горит…" }
        : { tone: "hold", text: "Кажется, уходит. Ещё пара секунд — и можно выдохнуть." };
    }

    if (state.tvOn) {
      const title = SHOWS[state.showId].title;
      if (state.noise >= 85) {
        return { tone: "danger", text: "Шум на пределе! Соседи вот-вот постучат." };
      }
      if (state.noise >= 65) {
        return {
          tone: "warn",
          text: `Идёт «${title}». Громковато — соседи уже нервничают.`,
        };
      }
      if (state.noise >= 35) {
        return { tone: "warn", text: `Идёт «${title}». Шум растёт, следи за шкалой.` };
      }
      return { tone: "watch", text: `Идёт «${title}». Наслаждайся, пока тихо.` };
    }

    if (state.visitActive && state.noise > 0) {
      return {
        tone: "idle",
        text: "ТВ выключен. Шум замер, но соседи ещё не приходили — включай, когда будешь готов.",
      };
    }
    if (state.visitIndex === 0) {
      return {
        tone: "idle",
        text: "Нажми «Включить ТВ», кликни по телевизору или нажми Пробел.",
      };
    }
    return { tone: "safe", text: "Соседи ушли. Можно включать следующий канал." };
  }

  function syncCaption() {
    const info = captionInfo();
    if (els.caption.dataset.tone !== info.tone) els.caption.dataset.tone = info.tone;
    if (els.captionText.textContent !== info.text) els.captionText.textContent = info.text;
  }

  function updateMeters(force = false) {
    const percent = clamp(state.noise, 0, 100);
    els.noiseFill.style.transform = `scaleX(${(percent / 100).toFixed(4)})`;
    const rounded = Math.round(percent);
    els.noiseTrack.setAttribute("aria-valuenow", String(rounded));
    els.noiseTrack.setAttribute("aria-valuetext", `Шум ${rounded} процентов`);

    const info = noiseInfo();
    if (force || info.label !== lastNoiseLabel || info.level !== lastNoiseLevel) {
      lastNoiseLabel = info.label;
      lastNoiseLevel = info.level;
      els.noiseState.textContent = info.label;
      els.noiseState.dataset.level = info.level;
      els.noiseTrack.dataset.level = info.level;
    }

    const ratio =
      state.neighbor !== "quiet" && state.neighborTotal > 0
        ? clamp(state.neighborTimer / state.neighborTotal, 0, 1)
        : 0;
    els.doorTimer.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  function syncUI() {
    const mode = state.mode;
    const tv = state.tvOn ? "on" : "off";

    els.app.dataset.mode = mode;
    els.app.dataset.neighbor = state.neighbor;
    els.app.dataset.tv = tv;
    els.app.dataset.show = state.showId;
    els.room.dataset.mode = mode;
    els.room.dataset.neighbor = state.neighbor;
    els.room.dataset.tv = tv;
    els.room.dataset.show = state.showId;

    els.tvButton.setAttribute("aria-pressed", String(state.tvOn));
    els.tvButton.setAttribute("aria-label", state.tvOn ? "Выключить телевизор" : "Включить телевизор");

    const remoteText = state.tvOn ? "Выключить телевизор" : "Включить телевизор";
    els.remoteButton.classList.toggle("is-on", state.tvOn);
    els.remoteButton.setAttribute("aria-label", remoteText);
    els.remoteLabel.textContent = remoteText;
    els.remoteKicker.textContent = state.tvOn ? "ГОРЯЧО! ЖМИ СКОРЕЕ" : "ПРОБЕЛ ИЛИ КЛИК";

    const door = doorInfo();
    els.doorText.textContent = door.label;
    els.doorBadge.dataset.state = door.state;

    const currentVisit = Math.min(state.visitIndex + 1, TOTAL_VISITS);
    els.visitCount.textContent = `${currentVisit} / ${TOTAL_VISITS}`;
    els.scoreValue.textContent = String(state.score);
    const showCurrent =
      state.mode === "playing" || state.mode === "paused" || state.mode === "caught";
    els.visitDots.forEach((dot, index) => {
      dot.classList.toggle("is-done", index < state.visitIndex);
      dot.classList.toggle("is-current", showCurrent && index === state.visitIndex);
    });

    els.pauseButton.disabled = state.mode !== "playing";
    els.muteButton.classList.toggle("is-muted", state.muted);
    els.muteButton.setAttribute("aria-pressed", String(state.muted));
    els.muteButton.setAttribute("aria-label", state.muted ? "Включить звук" : "Выключить звук");
    els.muteButton.title = state.muted ? "Включить звук (M)" : "Выключить звук (M)";

    syncCaption();
    updateMeters(true);
  }

  function updateMenuBest() {
    els.menuBest.textContent = state.best > 0 ? String(state.best) : "0";
  }

  function announce(message) {
    window.clearTimeout(announceTimeout);
    els.announcer.textContent = "";
    announceTimeout = window.setTimeout(() => {
      els.announcer.textContent = message;
    }, 35);
  }

  function vibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch {
      // Вибросигнал доступен не везде.
    }
  }

  function showToast(html, duration = 2600) {
    window.clearTimeout(toastTimeout);
    els.toast.innerHTML = html;
    els.toast.classList.add("is-visible");
    toastTimeout = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, duration);
  }

  function hideToast() {
    window.clearTimeout(toastTimeout);
    els.toast.classList.remove("is-visible");
  }

  function bumpScore() {
    els.scoreValue.classList.remove("is-bumped");
    void els.scoreValue.offsetWidth;
    els.scoreValue.classList.add("is-bumped");
  }

  // ---------- Оверлеи и фокус ----------
  function showOverlay(overlay, focusPrimary = true) {
    activeOverlay = overlay || null;
    for (const item of els.overlays) {
      const open = item === overlay;
      item.classList.toggle("is-open", open);
      item.setAttribute("aria-hidden", String(!open));
      item.inert = !open;
    }
    if (overlay && focusPrimary) {
      const primary = overlay.querySelector("[data-primary]");
      window.setTimeout(() => {
        if (activeOverlay === overlay && primary) primary.focus({ preventScroll: true });
      }, 70);
    }
  }

  function hideAllOverlays() {
    showOverlay(null, false);
  }

  function focusSoon(target) {
    if (!target) return;
    window.setTimeout(() => {
      if (!activeOverlay) target.focus({ preventScroll: true });
    }, 60);
  }

  function trapFocus(event) {
    if (!activeOverlay) return;
    const focusable = $$(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      activeOverlay,
    ).filter((node) => node.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const current = document.activeElement;
    if (event.shiftKey) {
      if (current === first || !activeOverlay.contains(current)) {
        event.preventDefault();
        last.focus();
      }
    } else if (current === last || !activeOverlay.contains(current)) {
      event.preventDefault();
      first.focus();
    }
  }

  // ---------- Переходы между экранами ----------
  function startRun() {
    hideToast();
    resetRunState();
    state.mode = "playing";
    state.lastFrame = performance.now();
    audio.unlock();
    hideAllOverlays();
    syncUI();
    focusSoon(els.remoteButton);
    announce("Вечер начался. Включи телевизор.");
  }

  function goMenu() {
    hideToast();
    resetRunState();
    state.mode = "menu";
    state.lastFrame = performance.now();
    audio.resetMusic();
    syncUI();
    updateMenuBest();
    showOverlay(els.menuOverlay, false);
    const primary = els.menuOverlay.querySelector("[data-primary]");
    window.setTimeout(() => {
      if (state.mode === "menu" && primary) primary.focus({ preventScroll: true });
    }, 70);
  }

  function pauseGame() {
    if (state.mode !== "playing") return;
    state.mode = "paused";
    hideToast();
    syncUI();
    showOverlay(els.pauseOverlay);
  }

  function resumeGame() {
    if (state.mode !== "paused") return;
    state.mode = "playing";
    state.lastFrame = performance.now();
    audio.unlock();
    hideAllOverlays();
    syncUI();
    focusSoon(els.remoteButton);
  }

  function winGame() {
    state.mode = "won";
    state.tvOn = false;
    state.visitActive = false;
    state.neighbor = "quiet";
    state.neighborTimer = 0;
    state.neighborTotal = 0;
    state.newRecord = state.score > state.best;
    if (state.newRecord) {
      state.best = state.score;
      saveMeta();
    }
    audio.resetMusic();
    audio.win();
    syncUI();
    updateMenuBest();
    bumpScore();
    els.winScore.textContent = String(state.score);
    els.winBest.textContent = String(state.best);
    els.winBestLabel.textContent = state.newRecord ? "Новый рекорд!" : "Лучший счёт";
    launchConfetti();
    showOverlay(els.winOverlay);
    vibrate([35, 55, 35]);
    announce(`Вечер спасён! ${TOTAL_VISITS} визитов пережито. Счёт ${state.score}.`);
  }

  function launchConfetti() {
    els.confetti.replaceChildren();
    if (reduceMotion) return;
    const colors = ["#ffc857", "#ff6b62", "#79e2c2", "#ff84b5", "#8ea7ff", "#ffe6a8"];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 36; i += 1) {
      const piece = document.createElement("i");
      piece.style.setProperty("--x", `${(Math.random() * 100).toFixed(1)}%`);
      piece.style.setProperty("--w", `${(6 + Math.random() * 7).toFixed(1)}px`);
      piece.style.setProperty("--h", `${(10 + Math.random() * 12).toFixed(1)}px`);
      piece.style.setProperty("--c", colors[i % colors.length]);
      piece.style.setProperty("--dur", `${(2.7 + Math.random() * 2).toFixed(2)}s`);
      piece.style.setProperty("--delay", `${(Math.random() * 0.9).toFixed(2)}s`);
      piece.style.setProperty("--drift", `${(Math.random() * 200 - 100).toFixed(0)}px`);
      piece.style.setProperty("--spin", `${(Math.random() * 900 - 450).toFixed(0)}deg`);
      piece.style.setProperty("--r", Math.random() > 0.64 ? "50%" : "2px");
      fragment.appendChild(piece);
    }
    els.confetti.appendChild(fragment);
  }

  function toggleMute() {
    state.muted = !state.muted;
    audio.unlock();
    audio.setMuted(state.muted);
    saveMeta();
    syncUI();
    announce(state.muted ? "Звук выключен." : "Звук включён.");
  }

  // ---------- Игровой цикл ----------
  function handlePointerToggle() {
    if (state.mode !== "playing") return;
    toggleTV();
  }

  function startVisit() {
    state.visitActive = true;
    state.showId = state.deck[state.visitIndex % state.deck.length];
    state.fuse = randomFuse();
    state.grace = graceForVisit(state.visitIndex);
    state.noise = 0;
    state.watched = 0;
    audio.resetMusic();
  }

  function turnOn() {
    if (state.mode !== "playing") return;

    // Если соседи уже смотрят (или ещё не ушли), свет от экрана их выдаст.
    if (state.neighbor === "peeking" || state.neighbor === "leaving") {
      state.tvOn = true;
      state.visitActive = true;
      triggerCaught("sneak");
      return;
    }

    if (!state.visitActive) startVisit();
    state.tvOn = true;
    audio.unlock();
    audio.tvOn(state.showId);
    syncUI();
  }

  function turnOff() {
    if (state.mode !== "playing" || !state.tvOn) return;
    state.tvOn = false;
    audio.tvOff();
    syncUI();
  }

  function toggleTV() {
    if (state.mode !== "playing") return;
    if (state.tvOn) turnOff();
    else turnOn();
  }

  function setNeighbor(next, duration = 0) {
    state.neighbor = next;
    state.neighborTimer = duration;
    state.neighborTotal = duration;
    syncUI();
  }

  function startApproach() {
    state.noise = 100;
    setNeighbor("approaching", state.grace);
    audio.knock();
    vibrate([65, 45, 65]);
    announce("Соседи у двери! Выключай телевизор!");
  }

  function finishVisit() {
    const completedVisit = state.visitIndex + 1;
    const award = 100 + Math.round(state.watched * 10);
    state.score += award;
    state.visitIndex = completedVisit;
    state.tvOn = false;
    state.noise = 0;
    state.visitActive = false;
    state.watched = 0;
    state.neighbor = "quiet";
    state.neighborTimer = 0;
    state.neighborTotal = 0;
    audio.resetMusic();

    if (state.visitIndex >= TOTAL_VISITS) {
      winGame();
      return;
    }

    syncUI();
    bumpScore();
    audio.safe();
    vibrate(22);
    showToast(
      `<b>+${award}</b> Соседи ушли. Визит ${completedVisit} из ${TOTAL_VISITS} отбит!`,
      2900,
    );
    announce(`Визит ${completedVisit} из ${TOTAL_VISITS} отбит. Соседи ушли. Плюс ${award} очков.`);
  }

  function triggerCaught(reason) {
    if (state.mode !== "playing") return;
    state.mode = "caught";
    state.caughtReason = reason;
    state.neighbor = "peeking";
    state.neighborTimer = 0;
    state.neighborTotal = 0;
    state.complaintNo = 100 + Math.floor(Math.random() * 900);
    audio.caught();
    syncUI();
    showComplaint();
    vibrate([80, 50, 80, 50, 130]);
    announce("Соседи увидели телевизор. Жалоба. Нужно переиграть вечер.");
  }

  function showComplaint() {
    const visitNumber = Math.min(state.visitIndex + 1, TOTAL_VISITS);
    const base = COMPLAINTS[state.visitIndex % COMPLAINTS.length];
    els.complaintNumber.textContent = `№ ${state.complaintNo}`;
    els.complaintText.textContent =
      state.caughtReason === "sneak" ? SNEAK_COMPLAINT : base.text;
    els.complaintAuthor.textContent = `— ${base.author}`;
    els.caughtVisit.textContent = `${visitNumber} из ${TOTAL_VISITS}`;
    els.caughtScore.textContent = String(state.score);
    hideToast();
    showOverlay(els.caughtOverlay);
  }

  function update(dt) {
    if (state.mode !== "playing") return;

    if (state.neighbor === "quiet") {
      if (!state.tvOn) return;
      state.watched += dt;
      state.noise = Math.min(100, state.noise + (100 / Math.max(0.1, state.fuse)) * dt);
      audio.updateMusic(dt);
      if (state.noise >= 100) startApproach();
      return;
    }

    if (state.neighbor === "approaching") {
      if (state.tvOn) audio.updateMusic(dt);
      state.neighborTimer -= dt;
      if (state.neighborTimer <= 0) {
        if (state.tvOn) {
          triggerCaught("peeking");
          return;
        }
        audio.peek();
        setNeighbor("peeking", PEEK_TIME);
        announce("Соседка смотрит в глазок. Не включай телевизор.");
      }
      return;
    }

    if (state.neighbor === "peeking") {
      if (state.tvOn) {
        triggerCaught("peeking");
        return;
      }
      state.neighborTimer -= dt;
      if (state.neighborTimer <= 0) {
        setNeighbor("leaving", LEAVE_TIME);
        announce("Кажется, уходит.");
      }
      return;
    }

    if (state.neighbor === "leaving") {
      if (state.tvOn) {
        triggerCaught("sneak");
        return;
      }
      state.neighborTimer -= dt;
      if (state.neighborTimer <= 0) finishVisit();
    }
  }

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - state.lastFrame) / 1000 || 0));
    state.lastFrame = now;
    if (state.mode === "playing") update(dt);
    updateMeters();
    syncCaption();
    window.requestAnimationFrame(frame);
  }

  // ---------- Клавиатура ----------
  function onKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (
      target instanceof Element &&
      target.closest('input, textarea, select, [contenteditable="true"]')
    ) {
      return;
    }

    if (event.code === "KeyM") {
      if (!event.repeat) {
        event.preventDefault();
        toggleMute();
      }
      return;
    }

    if (event.code === "Escape") {
      if (state.mode === "playing") {
        event.preventDefault();
        pauseGame();
      } else if (state.mode === "paused") {
        event.preventDefault();
        resumeGame();
      }
      return;
    }

    if (event.code === "KeyP") {
      if (event.repeat) return;
      if (state.mode === "playing") {
        event.preventDefault();
        pauseGame();
      } else if (state.mode === "paused") {
        event.preventDefault();
        resumeGame();
      }
      return;
    }

    if (event.code === "Space" && state.mode === "playing") {
      const active = document.activeElement;
      const gameControl =
        !active || active === document.body || active === els.tvButton || active === els.remoteButton;
      if (gameControl) {
        event.preventDefault();
        if (!event.repeat) toggleTV();
      }
      return;
    }

    if (event.code === "Enter" && activeOverlay && !activeOverlay.contains(document.activeElement)) {
      const primary = activeOverlay.querySelector("[data-primary]");
      if (primary) {
        event.preventDefault();
        primary.click();
      }
      return;
    }

    if (event.code === "Tab" && activeOverlay) {
      trapFocus(event);
    }
  }

  // ---------- Слушатели ----------
  function bindEvents() {
    els.startButton.addEventListener("click", startRun);
    els.retryButton.addEventListener("click", startRun);
    els.playAgainButton.addEventListener("click", startRun);
    els.restartButton.addEventListener("click", startRun);
    els.resumeButton.addEventListener("click", resumeGame);
    els.caughtMenuButton.addEventListener("click", goMenu);
    els.winMenuButton.addEventListener("click", goMenu);
    els.pauseMenuButton.addEventListener("click", goMenu);

    els.pauseButton.addEventListener("click", (event) => {
      pauseGame();
      if (event.detail > 0) els.pauseButton.blur();
    });

    els.muteButton.addEventListener("click", (event) => {
      toggleMute();
      if (event.detail > 0) els.muteButton.blur();
    });

    els.tvButton.addEventListener("click", handlePointerToggle);
    els.remoteButton.addEventListener("click", handlePointerToggle);

    window.addEventListener("keydown", onKeyDown);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && state.mode === "playing") pauseGame();
    });
  }

  // ---------- Старт ----------
  function init() {
    loadMeta();
    resetRunState();
    state.mode = "menu";
    bindEvents();
    syncUI();
    updateMenuBest();
    showOverlay(els.menuOverlay, false);
    state.lastFrame = performance.now();
    window.setTimeout(() => {
      if (state.mode === "menu") els.startButton.focus({ preventScroll: true });
    }, 90);
    window.requestAnimationFrame(frame);
  }

  init();

  // Необязательный отладочный интерфейс для автотестов: index.html?qa=1
  if (new URLSearchParams(window.location.search).has("qa")) {
    window.__tiseQA = {
      getState() {
        return {
          mode: state.mode,
          tvOn: state.tvOn,
          noise: state.noise,
          visitIndex: state.visitIndex,
          score: state.score,
          best: state.best,
          muted: state.muted,
          visitActive: state.visitActive,
          fuse: state.fuse,
          grace: state.grace,
          watched: state.watched,
          neighbor: state.neighbor,
          neighborTimer: state.neighborTimer,
          neighborTotal: state.neighborTotal,
          deck: state.deck.slice(),
          showId: state.showId,
          caughtReason: state.caughtReason,
          newRecord: state.newRecord,
          activeOverlay: activeOverlay ? activeOverlay.id : null,
        };
      },
      setFuse(seconds) {
        const value = Number(seconds);
        if (Number.isFinite(value) && value > 0) state.fuse = value;
      },
      setTimer(seconds) {
        const value = Number(seconds);
        if (Number.isFinite(value)) state.neighborTimer = value;
      },
      restart() {
        startRun();
        return this.getState();
      },
      advance(seconds) {
        let left = Math.max(0, Number(seconds) || 0);
        while (left > 0) {
          const step = Math.min(left, 0.05);
          update(step);
          left -= step;
          if (state.mode !== "playing") break;
        }
        updateMeters();
        syncCaption();
        return this.getState();
      },
    };
  }
})();
