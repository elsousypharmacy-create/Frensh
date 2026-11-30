'use strict';

(function () {
  const DATA = window.COMM_DATA;
  const PRON = window.COMM_PRON;
  const VERBS = window.COMM_VERBS || { categories: [], verbs: [] };
  const MEMORY = window.COMM_SEANCE_MEMORY || { seances: {}, phraseHooks: {}, normKey: (s) => String(s || '').toLowerCase().trim() };
  const STORAGE_KEY = 'sousi_comm_a1_v2';
  const SEANCE_DONE_KEY = 'a1-done';
  const SRS_DAYS = [0, 1, 3, 7, 16, 35, 80];
  const STAGES = ['الحوار', 'الكلمات', 'التعبيرات', 'القواعد', 'التمرين'];
  const DEFAULT_SEANCES = [
    { num: 1, title: 'أول خطوة في الفرنساوي', meta: '19 نوفمبر', href: 'seance-1.html', soon: false },
    { num: 2, title: 'الأفعال وأدوات الجملة', meta: '26 نوفمبر', href: 'seance-2.html', soon: false },
    { num: 3, title: 'الحصة 3', meta: 'قريباً', href: '', soon: true },
    { num: 4, title: 'الحصة 4', meta: 'قريباً', href: '', soon: true },
    { num: 5, title: 'الحصة 5', meta: 'قريباً', href: '', soon: true }
  ];

  const todayStr = () => new Date().toLocaleDateString('en-CA');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const ICONS = {
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    chevLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    rewind: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
    headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',
    cards: '<rect x="2" y="7" width="14" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    starFill: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>'
  };
  function ico(name, size = 18, cls = '') {
    return `<svg class="ico${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function defaultState() {
    return {
      pace: 40,
      currentUnit: 1,
      currentStage: 0,
      completedUnits: {},
      srs: {},
      streak: { count: 0, lastDate: '' },
      dailyDone: {},
      prefs: { pronColors: true, rate: 1, autoShowAr: true, fontSize: 'md' },
      missionNotes: {},
      verbMastery: {},
      favorites: {},
      hooks: {}
    };
  }

  let state = loadState();
  function applyPrefs() {
    document.documentElement.dataset.font = (state && state.prefs && state.prefs.fontSize) || 'md';
  }
  function loadState() {
    const base = defaultState();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        Object.assign(base, raw);
        base.prefs = Object.assign(defaultState().prefs, raw.prefs || {});
        base.streak = Object.assign(defaultState().streak, raw.streak || {});
        base.completedUnits = raw.completedUnits || {};
        base.srs = raw.srs || {};
        base.dailyDone = raw.dailyDone || {};
        base.missionNotes = raw.missionNotes || {};
        base.verbMastery = raw.verbMastery || {};
        base.favorites = raw.favorites || {};
        base.hooks = raw.hooks || {};
      }
    } catch (_) {}
    return base;
  }

  function save() {
    applyPrefs();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateChrome();
  }

  let ui = {
    search: '',
    filter: 'all',
    seances: DEFAULT_SEANCES.slice(),
    seancesLoaded: false,
    seancesLoading: false,
    seancesMeta: 'Level A1 · Group 120',
    seanceCache: {},
    seanceLoadingNum: 0,
    seanceIdx: 0,
    seanceSheetOpen: false,
    seanceRate: 1,
    seanceError: '',
    seanceMode: 'study',
    sprintQueue: [],
    sprintFlipped: false,
    sprintShowHint: false,
    sprintStats: { fast: 0, slow: 0, again: 0 },
    sprintSource: '',
    sprintHookEditing: false,
    editingHookKey: '',
    reviewTab: 'srs',
    favFilter: 'all',
    favSearch: '',
    dlgIdx: 0,
    dlgCardIdx: 0,
    activeLineIdx: -1,
    dlgView: 'full',
    dlgShowAr: true,
    blindListen: false,
    dialogueArOpen: {},
    dialogueTurn: -1,
    cardGradeToast: '',
    actCardIdx: 0,
    showCardAr: true,
    quizState: {},
    showModelAnswer: false,
    reviewQueue: [],
    reviewFlipped: false,
    reviewSessionDone: false,
    shadowStatus: '',
    shadowRecording: false,
    shadowUrl: '',
    videoUrls: {},
    verbsCat: 'all',
    verbsView: 'table',
    verbDrillIdx: 0,
    verbDrillPicked: null,
    verbDrillScore: 0,
    verbDrillTotal: 0
  };

  // Native MP3 segment & 60fps synced karaoke player (ZERO TTS for native dialogues)
  const nativeAudio = typeof Audio !== 'undefined' ? new Audio() : null;
  let nativeAudioSrc = '';
  let nativeAudioRate = 1;
  let nativeClipEnd = null;
  let syncRafId = 0;
  let lastSyncedTurn = -1;
  let activeDialogueMeta = null;

  function getDialogueRange(dlg) {
    const turns = (dlg && dlg.turns) || [];
    const firstClip = turns[0] && Array.isArray(turns[0].clip) ? turns[0].clip[0] : null;
    const startSec = Number.isFinite(firstClip) ? firstClip : (dlg && Number.isFinite(dlg.introEnd) ? dlg.introEnd : 0);
    const lastTurn = turns[turns.length - 1];
    const dur = (nativeAudio && Number.isFinite(nativeAudio.duration) && nativeAudio.duration > 0) ? nativeAudio.duration : 0;
    const endSec = (lastTurn && Array.isArray(lastTurn.clip)) ? lastTurn.clip[1] + 0.35 : dur;
    return { startSec, endSec: Math.max(startSec + 1, endSec) };
  }

  function stopSyncLoop() {
    if (syncRafId && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(syncRafId);
      syncRafId = 0;
    }
  }

  function syncChatToAudio(forceScroll) {
    if (!nativeAudio || !activeDialogueMeta) return;
    const meta = activeDialogueMeta;
    const cur = nativeAudio.currentTime || 0;
    const turns = meta.turns || [];
    if (!turns.length || (meta.audio && nativeAudioSrc && !nativeAudioSrc.endsWith(meta.audio.replace('./', '')) && nativeAudioSrc !== meta.audio)) return;

    if (nativeClipEnd === null && !nativeAudio.paused && meta.endSec && cur >= meta.endSec) {
      nativeAudio.pause();
      stopSyncLoop();
      updateAudioBarDom();
      return;
    }

    let foundIdx = -1;
    if (!nativeAudio.paused || cur >= meta.startSec - 0.1) {
      for (let i = 0; i < turns.length; i++) {
        const c = turns[i].clip;
        if (!Array.isArray(c)) continue;
        if (cur >= c[0] - 0.08 && cur <= c[1] + 0.14) {
          foundIdx = i;
          break;
        }
      }
      if (foundIdx === -1 && turns[0] && Array.isArray(turns[0].clip) && cur >= turns[0].clip[0] - 0.08) {
        for (let i = turns.length - 1; i >= 0; i--) {
          const c = turns[i].clip;
          if (Array.isArray(c) && cur >= c[0] - 0.08) {
            foundIdx = i;
            break;
          }
        }
      }
    }

    if (foundIdx >= 0 && (foundIdx !== lastSyncedTurn || forceScroll)) {
      lastSyncedTurn = foundIdx;
      ui.activeLineIdx = meta.dIdx + '-' + foundIdx;
      let activeEl = null;
      document.querySelectorAll('.dlgLine[data-turn-idx]').forEach((el) => {
        const match = Number(el.dataset.turnIdx) === foundIdx;
        el.classList.toggle('activeLine', match);
        if (match) activeEl = el;
      });
      if (activeEl) {
        try { activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
      }
    }
  }

  function startSyncLoop() {
    stopSyncLoop();
    if (typeof requestAnimationFrame === 'undefined') return;
    const tick = () => {
      if (!nativeAudio || nativeAudio.paused) { syncRafId = 0; return; }
      updateAudioBarDom();
      syncChatToAudio(false);
      syncRafId = requestAnimationFrame(tick);
    };
    syncRafId = requestAnimationFrame(tick);
  }

  if (nativeAudio) {
    nativeAudio.addEventListener('timeupdate', () => {
      if (nativeClipEnd !== null && nativeAudio.currentTime >= nativeClipEnd) {
        nativeAudio.pause();
        nativeClipEnd = null;
      }
      updateAudioBarDom();
      syncChatToAudio(false);
    });
    nativeAudio.addEventListener('loadedmetadata', updateAudioBarDom);
    nativeAudio.addEventListener('play', () => { updateAudioBarDom(); startSyncLoop(); });
    nativeAudio.addEventListener('pause', () => { stopSyncLoop(); updateAudioBarDom(); });
    nativeAudio.addEventListener('ended', () => { nativeClipEnd = null; stopSyncLoop(); updateAudioBarDom(); });
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    return Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
  }

  function syncNativeAudio(src) {
    if (!nativeAudio || !src) return;
    if (nativeAudioSrc !== src) {
      nativeAudioSrc = src;
      nativeAudio.src = src;
      nativeAudio.playbackRate = nativeAudioRate;
    }
  }

  function playNativeSegment(src, startSec, endSec) {
    if (!nativeAudio || !src) return;
    speechSession++;
    if (typeof speechSynthesis !== 'undefined') {
      try { speechSynthesis.cancel(); } catch (_) {}
    }
    const targetStart = Number.isFinite(startSec) ? Math.max(0, startSec) : 0;
    const targetEnd = Number.isFinite(endSec) ? endSec : null;

    if (nativeAudioSrc === src && !nativeAudio.paused && nativeClipEnd === targetEnd && Math.abs(nativeAudio.currentTime - targetStart) < (targetEnd ? targetEnd - targetStart + 1 : 999)) {
      nativeAudio.pause();
      updateAudioBarDom();
      return;
    }

    syncNativeAudio(src);
    nativeClipEnd = targetEnd;
    const go = () => {
      try { nativeAudio.currentTime = targetStart; } catch (_) {}
      nativeAudio.playbackRate = nativeAudioRate;
      nativeAudio.play().catch(() => {});
      updateAudioBarDom();
      syncChatToAudio(false);
    };
    if (nativeAudio.readyState >= 1) go();
    else {
      const onMeta = () => { nativeAudio.removeEventListener('loadedmetadata', onMeta); go(); };
      nativeAudio.addEventListener('loadedmetadata', onMeta);
      try { nativeAudio.load(); } catch (_) {}
    }
  }

  function updateAudioBarDom() {
    if (!nativeAudio) return;
    const playing = !nativeAudio.paused;
    document.querySelectorAll('.dockBtn.playMain, #nativePlayBtn').forEach((btn) => {
      const st = playing ? 'playing' : 'paused';
      if (btn.dataset.state !== st) {
        btn.dataset.state = st;
        const sz = btn.id === 'reviewPlayBtn' ? 24 : (btn.classList.contains('playMain') ? 17 : 16);
        btn.innerHTML = playing ? ico('pause', sz, 'fill') : ico('play', sz, 'fill');
      }
      if (btn.classList.contains('playMain')) btn.classList.toggle('playing', playing);
    });
    document.querySelectorAll('.sceneWrap').forEach((w) => w.classList.toggle('playing', playing));
    document.querySelectorAll('.chatStream').forEach((s) => s.classList.toggle('isPlaying', playing));

    const timeEl = document.getElementById('nativeTimeEl');
    const scrub = document.getElementById('nativeScrub');
    const startSec = activeDialogueMeta ? activeDialogueMeta.startSec : 0;
    const endSec = activeDialogueMeta ? activeDialogueMeta.endSec : (nativeAudio.duration || 0);
    const span = Math.max(1, endSec - startSec);
    const rel = Math.max(0, Math.min(span, (nativeAudio.currentTime || startSec) - startSec));
    if (timeEl) timeEl.textContent = fmtTime(rel) + ' / ' + fmtTime(span);
    if (scrub) {
      scrub.max = String(Math.ceil(span));
      scrub.value = String(Math.floor(rel));
    }
  }

  let mediaRecorder = null;
  let audioChunks = [];
  let mediaStream = null;
  let speechSession = 0;
  let lastFocusedInput = null;

  let seanceSpeechTok = 0;
  let seanceAudio = typeof Audio !== 'undefined' ? new Audio() : null;
  let seanceActiveEl = null;

  function stopSeanceAudio() {
    seanceSpeechTok++;
    if (seanceAudio) {
      seanceAudio.onended = null;
      seanceAudio.onerror = null;
      if (!seanceAudio.paused) {
        try { seanceAudio.pause(); } catch (_) {}
      }
    }
    if (seanceActiveEl) {
      seanceActiveEl.classList.remove('on');
      seanceActiveEl = null;
    }
  }

  function seanceTts(text, done) {
    if (typeof speechSynthesis === 'undefined') { done(); return; }
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR';
      const v = pickFrenchVoice();
      if (v) u.voice = v;
      u.rate = 0.95 * (ui.seanceRate || 1);
      u.onend = done;
      u.onerror = done;
      speechSynthesis.speak(u);
    } catch (_) {
      done();
    }
  }

  function seancePlayOne(id, text, num, haveSet, done) {
    const tok = seanceSpeechTok;
    let finished = false;
    const fin = () => {
      if (finished || tok !== seanceSpeechTok) return;
      finished = true;
      done();
    };
    const pack = window.COMM_SEANCE_AUDIO && window.COMM_SEANCE_AUDIO[num];
    if (pack && !pack._set && Array.isArray(pack.ids)) {
      pack._set = new Set(pack.ids);
    }
    let src = '';
    if (id && pack && pack._set && pack._set.has(id)) {
      src = pack.dir + id + '.mp3?v=' + (pack.v || 25);
    } else if (id && haveSet && haveSet.has(id)) {
      src = '../seances/audio/' + id + '.mp3';
    }
    if (seanceAudio && src) {
      seanceAudio.onended = fin;
      seanceAudio.onerror = () => seanceTts(text, fin);
      seanceAudio.src = src;
      seanceAudio.playbackRate = ui.seanceRate || 1;
      const p = seanceAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => seanceTts(text, fin));
      }
      return;
    }
    seanceTts(text, fin);
  }

  function playSeanceAudio(el) {
    if (!el) return;
    const same = seanceActiveEl === el;
    stopAudio();
    if (same) return;
    const route = parseRoute();
    const num = route.num || 1;
    const cached = ui.seanceCache[num];
    const haveSet = cached ? cached.haveAudio : null;
    seanceActiveEl = el;
    el.classList.add('on');
    const tok = seanceSpeechTok;
    const end = () => {
      if (tok !== seanceSpeechTok) return;
      if (el) el.classList.remove('on');
      if (seanceActiveEl === el) seanceActiveEl = null;
    };
    if (el.dataset.seq) {
      const ids = el.dataset.seq.split(',');
      let i = 0;
      const nx = () => {
        if (tok !== seanceSpeechTok || i >= ids.length) return end();
        const id = ids[i++];
        const row = document.querySelector('.seanceBody [data-a="' + id + '"]');
        seancePlayOne(id, row ? row.dataset.t : '', num, haveSet, () => {
          if (tok === seanceSpeechTok) setTimeout(nx, 350);
        });
      };
      nx();
      return;
    }
    seancePlayOne(el.dataset.a, el.dataset.t || '', num, haveSet, end);
  }

  function stopAudio() {
    speechSession++;
    stopSyncLoop();
    stopSeanceAudio();
    nativeClipEnd = null;
    lastSyncedTurn = -1;
    ui.activeLineIdx = -1;
    ui.dialogueTurn = -1;
    if (typeof speechSynthesis !== 'undefined') {
      try { speechSynthesis.cancel(); } catch (_) {}
    }
    if (nativeAudio && !nativeAudio.paused) {
      try { nativeAudio.pause(); } catch (_) {}
    }
  }

  // Used only in non-dialogue views (Stage 1 explanations, Verbs tab, Units 6-40 summary items)
  function speak(text, rateOverride) {
    if (typeof speechSynthesis === 'undefined') return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR';
      u.rate = rateOverride || state.prefs.rate || 1;
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      const frVoice = voices.find((v) => /^fr/i.test(v.lang));
      if (frVoice) u.voice = frVoice;
      speechSynthesis.speak(u);
    } catch (_) {}
  }

  function getDialogues(unit) {
    if (Array.isArray(unit.dialogues) && unit.dialogues.length) return unit.dialogues;
    return [{ title: unit.fr, turns: unit.dialogue || [] }];
  }

  function normAns(s) {
    return String(s || '')
      .replace(/[’‘]/g, "'")
      .replace(/[?!.,;:«»"]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function touchStreak(unitId) {
    const today = todayStr();
    if (!state.dailyDone[today]) state.dailyDone[today] = { units: [], cards: 0 };
    if (unitId && !state.dailyDone[today].units.includes(unitId)) {
      state.dailyDone[today].units.push(unitId);
    }
    if (state.streak.lastDate !== today) {
      const yest = new Date(Date.now() - 86400000).toLocaleDateString('en-CA');
      state.streak.count = state.streak.lastDate === yest ? state.streak.count + 1 : 1;
      state.streak.lastDate = today;
    }
  }

  function rateSrs(cardId, grade) {
    const now = Date.now();
    const today = todayStr();
    const old = state.srs[cardId] || { level: 0, due: now, reps: 0, first: today };
    let level = old.level;
    let due = now;
    if (grade === 'again') {
      level = 0;
      due = now;
    } else if (grade === 'hard') {
      level = Math.max(1, old.level);
      due = now + 86400000;
    } else {
      level = Math.min(SRS_DAYS.length - 1, old.level + 1);
      due = now + SRS_DAYS[level] * 86400000;
    }
    state.srs[cardId] = { level, due, reps: (old.reps || 0) + 1, first: old.first || today };
    if (!state.dailyDone[today]) state.dailyDone[today] = { units: [], cards: 0 };
    state.dailyDone[today].cards += 1;
    touchStreak(0);
    save();
  }

  function dueCards() {
    const now = Date.now();
    return Object.keys(state.srs)
      .filter((k) => state.srs[k].due <= now)
      .sort((a, b) => state.srs[a].due - state.srs[b].due);
  }

  function cardByKey(cardKey) {
    const dm = String(cardKey).match(/^(\d+)\.d(\d+)\.t(\d+)$/);
    if (dm) {
      const u = DATA.units[Number(dm[1]) - 1];
      const dlg = u && getDialogues(u)[Number(dm[2])];
      const turn = dlg && dlg.turns[Number(dm[3])];
      if (!u || !turn) return null;
      return {
        key: cardKey,
        unit: u,
        speaker: turn.speaker || u.ar,
        fr: turn.fr,
        ar: turn.ar,
        audio: dlg.audio || '',
        clip: turn.clip || null,
        image: dlg.image || '',
        meta: state.srs[cardKey] || { level: 0 }
      };
    }
    const mm = String(cardKey).match(/^(\d+)\.m(\d+)$/);
    if (mm) {
      const u = DATA.units[Number(mm[1]) - 1];
      const expr = u && Array.isArray(u.manieres) && u.manieres[Number(mm[2])];
      if (!u || !expr) return null;
      return {
        key: cardKey,
        unit: u,
        speaker: 'Expression',
        fr: expr.fr,
        ar: expr.ar,
        audio: '',
        clip: null,
        image: (u.dialogues && u.dialogues[0]?.image) || '',
        meta: state.srs[cardKey] || { level: 0 }
      };
    }
    const [uStr, iStr] = String(cardKey).split('.');
    const u = DATA.units[Number(uStr) - 1];
    if (!u) return null;
    const pair = u.cards[Number(iStr)];
    if (!pair) return null;
    return {
      key: cardKey,
      unit: u,
      speaker: u.ar,
      fr: pair[0],
      ar: pair[1],
      audio: '',
      clip: null,
      image: (u.dialogues && u.dialogues[0]?.image) || '',
      meta: state.srs[cardKey] || { level: 0 }
    };
  }

  function dailyUnitGoal() {
    return Math.max(1, Math.ceil(40 / (state.pace || 40)));
  }

  function nextPendingUnit() {
    for (let i = 1; i <= 40; i++) {
      if (!state.completedUnits[i]) return i;
    }
    return state.currentUnit || 1;
  }

  function getSeanceDoneMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(SEANCE_DONE_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function toggleSeanceDone(num) {
    const map = getSeanceDoneMap();
    const key = String(num);
    map[key] = !map[key];
    try { localStorage.setItem(SEANCE_DONE_KEY, JSON.stringify(map)); } catch (_) {}
    return !!map[key];
  }

  function normHookKey(fr) {
    return MEMORY.normKey ? MEMORY.normKey(fr) : String(fr || '').toLowerCase().replace(/[.,!?;:()«»"“”'’‿]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getHook(fr) {
    const k = normHookKey(fr);
    if (!k) return { key: '', text: '', isPersonal: false };
    if (state.hooks && state.hooks[k]) return { key: k, text: state.hooks[k], isPersonal: true };
    if (MEMORY.phraseHooks && MEMORY.phraseHooks[k]) return { key: k, text: MEMORY.phraseHooks[k], isPersonal: false };
    return { key: k, text: '', isPersonal: false };
  }

  function setPersonalHook(fr, text) {
    const k = normHookKey(fr);
    if (!k) return;
    if (!state.hooks) state.hooks = {};
    const clean = String(text || '').trim();
    if (clean) state.hooks[k] = clean;
    else delete state.hooks[k];
    save();
  }

  function makeFavKey(src, idOrFr) {
    if (src === 'seance') return 's:' + idOrFr;
    if (src === 'verb') return 'v:' + idOrFr;
    return 'u:' + normHookKey(idOrFr);
  }

  function isFav(key) {
    return !!(state.favorites && state.favorites[key]);
  }

  function toggleFavorite(item) {
    if (!item || !item.fr) return false;
    if (!state.favorites) state.favorites = {};
    const key = item.key || makeFavKey(item.src || 'unit', item.audioId || item.fr);
    if (state.favorites[key]) {
      delete state.favorites[key];
      save();
      return false;
    }
    state.favorites[key] = {
      key,
      fr: String(item.fr).trim(),
      ar: String(item.ar || '').trim(),
      src: item.src || 'unit',
      seanceNum: item.seanceNum ? Number(item.seanceNum) : 0,
      audioId: item.audioId || '',
      unitId: item.unitId ? Number(item.unitId) : 0,
      verbId: item.verbId || '',
      slideIdx: item.slideIdx ? Number(item.slideIdx) : 0,
      savedAt: Date.now()
    };
    save();
    return true;
  }

  function favAttrs(obj) {
    const key = obj.key || makeFavKey(obj.src || 'unit', obj.audioId || obj.fr);
    return `data-fav-toggle="${esc(key)}" data-fav-fr="${esc(obj.fr || '')}" data-fav-ar="${esc(obj.ar || '')}" data-fav-src="${esc(obj.src || 'unit')}"${obj.seanceNum ? ` data-fav-snum="${Number(obj.seanceNum)}"` : ''}${obj.audioId ? ` data-fav-aid="${esc(obj.audioId)}"` : ''}${obj.unitId ? ` data-fav-uid="${Number(obj.unitId)}"` : ''}${obj.verbId ? ` data-fav-vid="${esc(obj.verbId)}"` : ''}${obj.slideIdx ? ` data-fav-slide="${Number(obj.slideIdx)}"` : ''}`;
  }

  function favItemFromDataset(el) {
    if (!el) return null;
    const ds = el.dataset || {};
    return {
      key: ds.favToggle || makeFavKey(ds.favSrc || 'unit', ds.favAid || ds.favFr || ''),
      fr: ds.favFr || '',
      ar: ds.favAr || '',
      src: ds.favSrc || 'unit',
      seanceNum: Number(ds.favSnum) || 0,
      audioId: ds.favAid || '',
      unitId: Number(ds.favUid) || 0,
      verbId: ds.favVid || '',
      slideIdx: Number(ds.favSlide) || 0
    };
  }

  function playFavAudio(item) {
    if (!item || !item.fr) return;
    if (item.seanceNum && item.audioId) {
      const cached = ui.seanceCache[item.seanceNum];
      const haveSet = cached ? cached.haveAudio : null;
      stopAudio();
      seancePlayOne(item.audioId, item.fr, item.seanceNum, haveSet, () => {});
      return;
    }
    speak(item.fr, state.prefs.rate || 1);
  }

  function startSprint(items, sourceLabel, targetMode) {
    const clean = (items || []).filter((it) => it && it.fr && (it.ar || it.tip));
    // Prioritize unmastered favorites first, then shuffle gently
    const list = clean.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i]; list[i] = list[j]; list[j] = tmp;
    }
    ui.sprintQueue = list.slice(0, 20).map((it) => Object.assign({}, it));
    ui.sprintFlipped = false;
    ui.sprintShowHint = false;
    ui.sprintHookEditing = false;
    ui.sprintStats = { fast: 0, slow: 0, again: 0 };
    ui.sprintSource = sourceLabel || 'تسميع سريع';
    if (targetMode === 'seance') ui.seanceMode = 'sprint';
    else if (targetMode === 'review') ui.reviewTab = 'sprint';
  }

  function loadSeancesIndex() {
    if (ui.seancesLoaded || ui.seancesLoading || typeof fetch !== 'function') return;
    ui.seancesLoading = true;
    fetch('../seances/index.html', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.text() : ''))
      .then((html) => {
        ui.seancesLoading = false;
        if (!html || typeof DOMParser === 'undefined') return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const sub = doc.querySelector('.s')?.textContent?.trim();
        if (sub) ui.seancesMeta = sub;
        const parsed = [];
        doc.querySelectorAll('.cd').forEach((el, idx) => {
          const n = Number(el.dataset.n || el.querySelector('.n')?.textContent || (idx + 1));
          const titleNode = el.querySelector('.t');
          const metaText = el.querySelector('.t small')?.textContent?.trim() || '';
          const titleClone = titleNode ? titleNode.cloneNode(true) : null;
          if (titleClone) titleClone.querySelectorAll('small').forEach((s) => s.remove());
          const titleText = titleClone ? titleClone.textContent.trim() : ('الحصة ' + n);
          const href = el.tagName === 'A' ? (el.getAttribute('href') || ('seance-' + n + '.html')) : '';
          const soon = el.classList.contains('soon') || !href;
          parsed.push({ num: n, title: titleText, meta: metaText, href, soon });
        });
        if (parsed.length > 0) {
          ui.seances = parsed;
          ui.seancesLoaded = true;
          const curRoute = parseRoute().name;
          if (curRoute === 'seances' || curRoute === 'home') render();
        }
      })
      .catch(() => { ui.seancesLoading = false; });
  }

  function parseRoute() {
    const hash = location.hash.slice(1) || 'home';
    const parts = hash.split('/');
    const route = parts[0];
    if (route === 'unit') {
      const uid = Math.min(40, Math.max(1, Number(parts[1]) || state.currentUnit || 1));
      const stage = Math.min(STAGES.length - 1, Math.max(0, Number(parts[2]) || 0));
      const dIdx = Math.max(0, Number(parts[3]) || 0);
      return { name: 'unit', uid, stage, dIdx };
    }
    if (route === 'verbs') {
      return { name: 'verbs', verbId: parts[1] || '' };
    }
    if (route === 'seances') {
      const n = Number(parts[1]);
      return { name: 'seances', num: Number.isFinite(n) && n > 0 ? n : null };
    }
    if (['home', 'units', 'review'].includes(route)) return { name: route };
    if (route === 'favs') return { name: 'review', openFavs: true };
    return { name: 'home' };
  }

  function updateChrome() {
    const route = parseRoute();
    const isSeanceViewer = route.name === 'seances' && !!route.num;
    document.body.classList.toggle('focus', route.name === 'unit' || isSeanceViewer);
    document.body.classList.toggle('seanceShell', isSeanceViewer);
    document.body.classList.toggle('reviewShell', route.name === 'review');
    const streakCountEl = document.getElementById('streakCount');
    if (streakCountEl) streakCountEl.textContent = String(state.streak.count || 0);
    const pronBtn = document.getElementById('pronToggleBtn');
    if (pronBtn) pronBtn.setAttribute('aria-pressed', String(!!state.prefs.pronColors));
    const dueCount = dueCards().length;
    const dueBadge = document.getElementById('dueNavBadge');
    if (dueBadge) {
      dueBadge.textContent = String(dueCount);
      dueBadge.hidden = dueCount === 0;
    }
    const activeTab = route.name === 'unit' ? 'units' : route.name;
    document.querySelectorAll('#bottomNav a').forEach((a) => {
      a.classList.toggle('active', a.dataset.tab === activeTab);
    });
  }

  function frHtml(sentence) {
    return '<span lang="fr">' + PRON.render(sentence, state.prefs.pronColors) + '</span>';
  }

  function renderHome() {
    loadSeancesIndex();
    const doneCount = Object.keys(state.completedUnits).length;
    const activeUnitId = state.completedUnits[state.currentUnit] ? nextPendingUnit() : state.currentUnit;
    const u = DATA.units[activeUnitId - 1];
    const dialogues = getDialogues(u);
    const coverImg = dialogues[0] && dialogues[0].image ? dialogues[0].image + '?v=22' : '';
    const dayNum = Math.min(40, doneCount + 1);
    const totalPct = Math.round((doneCount / 40) * 100);
    const due = dueCards().length;
    const dailyVerb = VERBS.forDay ? VERBS.forDay(u.id) : null;
    const upcoming = DATA.units.slice(activeUnitId, activeUnitId + 3);
    const seanceDoneMap = getSeanceDoneMap();
    const liveSeances = ui.seances.filter((s) => !s.soon);
    const seanceDoneCount = liveSeances.filter((s) => !!seanceDoneMap[String(s.num)]).length;

    return `
      <div class="homeIntro">
        <div class="homeKicker">اليوم ${dayNum} من 40 · خطة ${state.pace} يومًا</div>
        <h1 class="homeTitle">درسك اليوم</h1>
      </div>

      <section class="todayHero">
        ${coverImg ? `
          <div class="todayCover">
            <img src="${esc(coverImg)}" alt="${esc(u.ar)}">
            <div class="todayCoverMeta">
              <small>الوحدة ${u.id} · ص ${u.bookPages || u.page}</small>
              <h2>${esc(u.ar)}</h2>
            </div>
          </div>
        ` : `
          <div style="padding:18px 18px 4px">
            <small class="mut">الوحدة ${u.id} · ص ${u.bookPages || u.page}</small>
            <h2 style="font-size:21px;margin-top:2px">${esc(u.ar)}</h2>
          </div>
        `}
        <div class="todayBody">
          ${dialogues.length > 1 ? `
            <div class="todayLessons">
              ${dialogues.map((d, i) => `
                <a class="lessonLink" href="#unit/${u.id}/0/${i}">
                  <span>${i + 1}. ${esc(d.shortTitle || d.title)}</span>
                  <small>${(d.turns || []).length} جمل</small>
                </a>
              `).join('')}
            </div>
          ` : ''}
          <a class="ctaBtn" href="#unit/${u.id}/0/0">
            <span>${doneCount === 0 ? 'ابدأ الدرس' : 'متابعة اليوم ' + u.id}</span>
            ${ico('chevLeft', 18)}
          </a>
          <div>
            <div class="progressTrack"><div class="progressFill" style="width:${totalPct}%"></div></div>
            <div class="todayProgRow">
              <span>${doneCount} من 40 وحدة</span>
              <span>${totalPct}%</span>
            </div>
          </div>
        </div>
      </section>

      <div class="quickGrid">
        ${dailyVerb ? `
          <a class="quickTile" href="#verbs/${esc(dailyVerb.verb.id)}">
            <small>فعل اليوم</small>
            <strong lang="fr">${esc(dailyVerb.verb.inf)}</strong>
            <span>${esc(dailyVerb.verb.ar)}</span>
          </a>
        ` : `
          <a class="quickTile" href="#verbs">
            <small>الأفعال</small>
            <strong>مختبر الأفعال</strong>
            <span>خطة 40 يوم</span>
          </a>
        `}
        <a class="quickTile" href="#review">
          <small>المراجعة</small>
          <strong>${due > 0 ? due + ' بطاقة' : 'جاهز'}</strong>
          <span>${due > 0 ? 'مستحقة اليوم' : 'مراجعة حرة بالكروت'}</span>
        </a>
      </div>

      <a class="seanceBanner" href="#seances">
        <div class="seanceBannerInfo">
          <div class="iosRowIcon blue">${ico('layers', 18)}</div>
          <div>
            <strong>حصص الكورس المباشر (A1)</strong>
            <small>${esc(ui.seancesMeta)} · ${liveSeances.length} حصص متاحة</small>
          </div>
        </div>
        <div class="seanceBannerMeta">
          <span class="pillBtn icoNum" style="min-height:32px">${seanceDoneCount} / ${liveSeances.length}</span>
          <span class="chevron">${ico('chevLeft', 16)}</span>
        </div>
      </a>

      <a class="favHomeCard" href="#favs">
        <div class="seanceBannerInfo">
          <div class="iosRowIcon amber">${ico('starFill', 17)}</div>
          <div>
            <strong>المفضلة وروابط الذاكرة</strong>
            <small>${Object.keys(state.favorites || {}).length > 0 ? 'تسميع سريع عربي ← فرنساوي على كلماتك المحفوظة' : 'احفظ أي كلمة بعلامة النجمة للرجوع السريع وتثبيتها'}</small>
          </div>
        </div>
        <div class="seanceBannerMeta">
          <span class="pillBtn icoNum" style="min-height:32px">${Object.keys(state.favorites || {}).length}</span>
          <span class="chevron">${ico('chevLeft', 16)}</span>
        </div>
      </a>

      ${upcoming.length ? `
        <div class="homeSecHead">
          <span>الوحدات التالية</span>
          <a href="#units">عرض الكل (40)</a>
        </div>
        <div class="iosList">
          ${upcoming.map((nu) => `
            <a class="iosRow ${state.completedUnits[nu.id] ? 'done' : ''}" href="#unit/${nu.id}/0/0">
              <div class="iosRowIcon">${state.completedUnits[nu.id] ? ico('check', 16) : nu.id}</div>
              <div class="iosRowText">
                <strong>${esc(nu.ar)}</strong>
                <div class="iosRowMeta">
                  <span lang="fr">${esc(nu.fr)}</span>
                  <span>· ص ${nu.bookPages || nu.page}</span>
                </div>
              </div>
              <span class="chevron">${ico('chevLeft', 16)}</span>
            </a>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function renderUnits() {
    const q = ui.search.trim().toLowerCase();
    const list = DATA.units.filter((u) => {
      if (ui.filter === 'todo' && state.completedUnits[u.id]) return false;
      if (ui.filter === 'done' && !state.completedUnits[u.id]) return false;
      if (!q) return true;
      return (u.fr + ' ' + u.ar + ' ' + u.id).toLowerCase().includes(q);
    });

    const grouped = {};
    list.forEach((u) => {
      if (!grouped[u.group]) grouped[u.group] = [];
      grouped[u.group].push(u);
    });

    const groupHtml = Object.keys(grouped).map((gIdx) => {
      const gName = DATA.groups[Number(gIdx)] || '';
      return `
        <div class="groupLabel">
          <span>المجموعة ${Number(gIdx) + 1}: ${esc(gName)}</span>
          <span>${grouped[gIdx].length} وحدات</span>
        </div>
        <div class="iosList">
          ${grouped[gIdx].map((u) => {
            const done = !!state.completedUnits[u.id];
            const dv = VERBS.forDay ? VERBS.forDay(u.id) : null;
            return `
              <a class="iosRow ${done ? 'done' : ''}" href="#unit/${u.id}/0">
                <div class="iosRowIcon">${done ? ico('check', 16) : u.id}</div>
                <div class="iosRowText">
                  <strong>${esc(u.ar)}</strong>
                  <div class="iosRowMeta">
                    <span lang="fr">${esc(u.fr)}</span>
                    <span>· ص ${u.bookPages || u.page}</span>
                    ${dv ? `<span>·</span><span lang="fr">${esc(dv.verb.inf)}</span>` : ''}
                  </div>
                </div>
                ${u.fullBook ? '<span class="fullBadge">صوت أصلي</span>' : ''}
                <span class="chevron">${ico('chevLeft', 16)}</span>
              </a>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    return `
      <section class="surface">
        <div class="rowBetween" style="margin-bottom:10px">
          <h1>خريطة الكتاب</h1>
          <span class="pillBtn">${Object.keys(state.completedUnits).length} / 40</span>
        </div>
        <input type="search" class="searchInput" id="unitSearch" value="${esc(ui.search)}" placeholder="ابحث باسم الوحدة بالعربية أو الفرنسية…">
        <div class="iosSeg">
          <button type="button" class="${ui.filter === 'all' ? 'active' : ''}" data-filter="all">الكل (40)</button>
          <button type="button" class="${ui.filter === 'todo' ? 'active' : ''}" data-filter="todo">المتبقي</button>
          <button type="button" class="${ui.filter === 'done' ? 'active' : ''}" data-filter="done">المكتمل</button>
        </div>
      </section>
      ${groupHtml || '<div class="surface"><p class="mut">لا توجد وحدات مطابقة لبحثك.</p></div>'}
    `;
  }

  function scopedUnitActivities(u, dIdx = 0) {
    if (!u || !Array.isArray(u.activities)) return [];
    return u.activities.filter((act) => act.dlgIdx === undefined || act.dlgIdx === dIdx);
  }

  function flattenActivities(uid, u, dIdx = 0) {
    const cards = [];
    const jumps = [];
    if (u.fullBook && Array.isArray(u.activities)) {
      scopedUnitActivities(u, dIdx).forEach((act) => {
        const startIdx = cards.length;
        if (act.type === 'tf' || act.type === 'fill' || act.type === 'mcq_group') {
          act.items.forEach((item, itemIdx) => {
            cards.push({ mode: 'act', act, item, itemIdx, totalInAct: act.items.length });
          });
        } else {
          cards.push({ mode: 'act', act, item: act, itemIdx: 0, totalInAct: 1 });
        }
        jumps.push({ label: act.num, idx: startIdx, act });
      });
    } else {
      u.exercises.forEach((ex, idx) => {
        cards.push({ mode: 'ex', ex, idx });
        jumps.push({ label: String(idx + 1), idx });
      });
      jumps.push({ label: 'À vous !', idx: cards.length });
      cards.push({ mode: 'mission' });
    }
    return { cards, jumps };
  }

  function isActCardSolved(uid, card) {
    if (card.mode === 'ex') return !!ui.quizState[uid + '-' + card.idx]?.ok;
    if (card.mode === 'mission') return !!(state.missionNotes[uid] || '').trim();
    const act = card.act;
    const st = ui.quizState[act.id] || {};
    if (act.type === 'tf' || act.type === 'mcq_group') return !!st['ok-' + card.itemIdx];
    if (act.type === 'fill') return !!(st['checked-' + card.itemIdx] && st['ok-' + card.itemIdx]);
    if (act.type === 'multi' || act.type === 'order') return !!st.ok;
    if (act.type === 'open') return !!(state.missionNotes[uid] || '').trim();
    return false;
  }

  function calcTotalScore(uid, cards) {
    let ok = 0, total = 0;
    cards.forEach((c) => {
      if (c.mode === 'mission' || (c.mode === 'act' && c.act.type === 'open')) return;
      total++;
      if (isActCardSolved(uid, c)) ok++;
    });
    return { ok, total };
  }

  function renderBookItem(fr, ar, extraBtnHtml = '') {
    const colonIdx = String(fr).indexOf(' : ');
    const cat = colonIdx > 0 ? String(fr).slice(0, colonIdx).trim() : '';
    const rest = colonIdx > 0 ? String(fr).slice(colonIdx + 3).trim() : '';
    const hasChips = cat && rest && rest.includes(',');
    if (hasChips) {
      const chips = rest.split(',').map((s) => s.trim()).filter(Boolean);
      return `
        <div class="bookItem">
          <div class="bookItemTop">
            <div class="bookCatTitle" lang="fr">${frHtml(cat)}</div>
            <button type="button" class="circleBtn" data-speak-text="${esc(fr)}">${ico('volume', 15)}</button>
          </div>
          <div class="wordChips">
            ${chips.map((ch) => `<button type="button" class="wordChipBtn" lang="fr" data-speak-text="${esc(ch.replace(/\.+$/, ''))}">${frHtml(ch)}</button>`).join('')}
          </div>
          ${ar ? `<div class="bookItemAr">${esc(ar)}</div>` : ''}
          ${extraBtnHtml ? `<div class="bookItemFoot">${extraBtnHtml}</div>` : ''}
        </div>
      `;
    }
    return `
      <div class="bookItem">
        <div class="bookItemTop">
          <div class="bookItemFr" lang="fr">${frHtml(fr)}</div>
          <button type="button" class="circleBtn" data-speak-text="${esc(fr)}">${ico('volume', 15)}</button>
        </div>
        ${ar ? `<div class="bookItemAr">${esc(ar)}</div>` : ''}
        ${extraBtnHtml ? `<div class="bookItemFoot">${extraBtnHtml}</div>` : ''}
      </div>
    `;
  }

  function renderUnit(uid, stage, routeDIdx, animCls = '') {
    const u = DATA.units[uid - 1];
    state.currentUnit = uid;
    state.currentStage = stage;
    save();

    const dialogues = getDialogues(u);
    const dIdx = Math.min(dialogues.length - 1, Math.max(0, Number.isFinite(routeDIdx) ? routeDIdx : ui.dlgIdx));
    ui.dlgIdx = dIdx;
    const dlg = dialogues[dIdx];
    const turns = dlg.turns || [];

    if (stage === 0) {
      if (dlg.audio) syncNativeAudio(dlg.audio);
      const rng = getDialogueRange(dlg);
      activeDialogueMeta = { dIdx, audio: dlg.audio || '', turns, startSec: rng.startSec, endSec: rng.endSec };
    } else {
      activeDialogueMeta = null;
    }

    const lessonPickerHtml = dialogues.length > 1 ? `
      <div class="lessonPills">
        ${dialogues.map((d, i) => `<button type="button" class="lessonPill ${i === dIdx ? 'active' : ''}" data-pick-dlg="${i}">${i + 1}. ${esc(d.shortTitle || ('درس ' + (i + 1)))}</button>`).join('')}
      </div>
    ` : '';

    const pinnedAudioHtml = (stage === 0 && dlg.audio) ? (() => {
      const span = Math.max(1, activeDialogueMeta.endSec - activeDialogueMeta.startSec);
      const rel = Math.max(0, Math.min(span, (nativeAudio ? nativeAudio.currentTime : 0) - activeDialogueMeta.startSec));
      const playing = nativeAudio && !nativeAudio.paused;
      return `
        <div class="inlineAudioBar">
          <button type="button" class="dockBtn playMain" id="introPlayBtn" data-state="${playing ? 'playing' : 'paused'}" aria-label="تشغيل الحوار كامل">${playing ? ico('pause', 17, 'fill') : ico('play', 17, 'fill')}</button>
          <input type="range" class="audioScrub" id="nativeScrub" min="0" max="${Math.ceil(span)}" value="${Math.floor(rel)}">
          <span class="audioTime" id="nativeTimeEl">${fmtTime(rel)} / ${fmtTime(span)}</span>
          <button type="button" class="miniPill" id="dockSpeedBtn" title="سرعة الصوت"><span class="icoNum">${nativeAudioRate}×</span></button>
          <button type="button" class="miniPill ${ui.dlgShowAr ? 'active' : ''}" id="toggleDlgArBtn" title="إظهار أو إخفاء الترجمة">ترجمة</button>
        </div>
      `;
    })() : (stage === 0 ? `
      <div class="rowBetween" style="margin-bottom:4px">
        <small class="mut">اضغط أي جملة للاستماع</small>
        <button type="button" class="miniPill ${ui.dlgShowAr ? 'active' : ''}" id="toggleDlgArBtn">ترجمة</button>
      </div>
    ` : '');

    const headerHtml = `
      <div class="studyHead">
        <a class="backGhost" href="#home" aria-label="رجوع للرئيسية">${ico('chevRight', 20)}</a>
        <div class="studyHeadText">
          <small>اليوم ${u.id} · ص ${u.bookPages || u.page}</small>
          <h1>${esc(u.ar)}</h1>
        </div>
        <button type="button" class="iconGhost" id="focusPronBtn" aria-pressed="${!!state.prefs.pronColors}" title="تلوين النطق">Aa</button>
        <button type="button" class="iconGhost" id="openVideoBtn" title="فيديو الوحدة">${ico('video', 17)}</button>
      </div>
      ${lessonPickerHtml}
      <div class="stageTabs">
        ${STAGES.map((label, i) => `<button type="button" class="${i === stage ? 'active' : ''}" data-goto-stage="${i}">${label}</button>`).join('')}
      </div>
      ${pinnedAudioHtml}
    `;

    if (stage === 0) {
      // STAGE 0: الحوار (Synced Karaoke Chat)
      const fullDialogueHtml = `
        <div class="rowBetween" style="margin:2px 2px 6px">
          <strong lang="fr" style="font-size:14px">${esc(dlg.title)}</strong>
          <small class="mut" style="font-size:11px">${turns.length} جمل</small>
        </div>
        ${dlg.image ? `<div class="sceneWrap" style="margin-bottom:4px"><img class="sceneImg compact" src="${esc(dlg.image)}?v=22" alt="${esc(dlg.title)}"></div>` : ''}
        <div class="chatStream">
          ${turns.map((tItem, idx) => {
            const isCur = ui.activeLineIdx === dIdx + '-' + idx;
            const actAttr = (dlg.audio && tItem.clip)
              ? `data-play-clip="${dIdx}-${idx}"`
              : `data-speak-text="${esc(tItem.fr)}"`;
            return `
              <div class="dlgLine ${idx % 2 === 1 ? 'alt' : ''} ${isCur ? 'activeLine' : ''}" data-turn-idx="${idx}" ${actAttr}>
                <div class="rowBetween" style="margin-bottom:3px">
                  <span class="speakerTag">${esc(tItem.speaker)}</span>
                  <span style="display:inline-flex;align-items:center;gap:6px">
                    <span class="liveEq" aria-hidden="true"><i></i><i></i><i></i></span>
                    <span class="mut" style="display:inline-flex;align-items:center;gap:4px;font-size:11px">${ico('volume', 13)}<span>${idx + 1}</span></span>
                  </span>
                </div>
                <div class="bubbleFr" lang="fr">${frHtml(tItem.fr)}</div>
                ${ui.dlgShowAr ? `<div class="bubbleAr">${esc(tItem.ar)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;

      return `
        <div class="focusHeader">${headerHtml}</div>
        <div class="focusScroll ${animCls}">${fullDialogueHtml}</div>
        <div class="lessonFooter">
          <button type="button" class="ctaBtn" id="nextStageBtn"><span>التالي: الكلمات</span>${ico('chevLeft', 18)}</button>
        </div>
      `;
    }

    if (stage === 1) {
      // STAGE 1: الكلمات (Vocabulaire — 1-to-1 paired rows scoped to active lesson)
      const vocabList = (u.vocabBoxes || []).filter((b) => b.dlgIdx === undefined || b.dlgIdx === dIdx);
      const vocabHtml = u.fullBook
        ? (vocabList.map((box) => `
            <section class="bookBox">
              <div class="bookBoxHead">
                <span class="bookBoxTag vocab">${esc(box.arTitle || 'الكلمات')}</span>
                <strong lang="fr" style="font-size:13px">${esc(box.title)}</strong>
              </div>
              <div class="vocabList">
                ${box.items.map((it) => {
                  const fKey = makeFavKey('unit', uid + ':' + it.fr);
                  const favOn = isFav(fKey);
                  return `
                    <div class="vocabItemWrap">
                      <button type="button" class="vocabRow" data-speak-text="${esc(it.fr)}">
                        <span class="vocabAr">${esc(it.ar)}</span>
                        <span class="vocabFrSide">
                          <span class="vocabFrText" lang="fr">${frHtml(it.fr)}</span>
                          <span class="vocabIco">${ico('volume', 14)}</span>
                        </span>
                      </button>
                      <button type="button" class="favStarBtn ${favOn ? 'saved' : ''}" ${favAttrs({ key: fKey, fr: it.fr, ar: it.ar, src: 'unit', unitId: uid })} aria-label="حفظ للمفضلة">${ico(favOn ? 'starFill' : 'star', 15)}</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          `).join('') || '<section class="bookBox"><p class="mut">لا توجد قوائم مفردات إضافية لهذا الدرس.</p></section>')
        : `
            <section class="bookBox">
              <div class="bookBoxHead">
                <span class="bookBoxTag vocab">الكلمات والعبارات</span>
                <strong lang="fr" style="font-size:13px">Vocabulaire</strong>
              </div>
              <div class="vocabList">
                ${(u.cards || []).map(([fr, ar]) => {
                  const fKey = makeFavKey('unit', uid + ':' + fr);
                  const favOn = isFav(fKey);
                  return `
                    <div class="vocabItemWrap">
                      <button type="button" class="vocabRow" data-speak-text="${esc(fr)}">
                        <span class="vocabAr">${esc(ar)}</span>
                        <span class="vocabFrSide">
                          <span class="vocabFrText" lang="fr">${frHtml(fr)}</span>
                          <span class="vocabIco">${ico('volume', 14)}</span>
                        </span>
                      </button>
                      <button type="button" class="favStarBtn ${favOn ? 'saved' : ''}" ${favAttrs({ key: fKey, fr, ar, src: 'unit', unitId: uid })} aria-label="حفظ للمفضلة">${ico(favOn ? 'starFill' : 'star', 15)}</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          `;

      return `
        <div class="focusHeader">${headerHtml}</div>
        <div class="focusScroll ${animCls}">${vocabHtml}</div>
        <div class="lessonFooter">
          <button type="button" class="pillBtn" style="min-height:50px;padding:0 18px" id="prevStageBtn">${ico('chevRight', 16)}<span>الحوار</span></button>
          <button type="button" class="ctaBtn" id="nextStageBtn"><span>التالي: التعبيرات</span>${ico('chevLeft', 18)}</button>
        </div>
      `;
    }

    if (stage === 2) {
      // STAGE 2: التعبيرات (Manières de dire + Remarque culturelle — scoped to active lesson)
      const exprList = u.fullBook
        ? (u.manieres || []).map((m, i) => ({ fr: m.fr, ar: m.ar, dlgIdx: m.dlgIdx, key: uid + '.m' + i }))
            .filter((m) => m.dlgIdx === undefined || m.dlgIdx === dIdx)
        : (u.cards || []).map((c, i) => ({ fr: c[0], ar: c[1], key: uid + '.' + i }));

      const notesList = (u.culturalNotes || [])
        .map((n) => (typeof n === 'string' ? { text: n } : n))
        .filter((n) => n.dlgIdx === undefined || n.dlgIdx === dIdx);

      const culturalHtml = (u.fullBook && notesList.length > 0)
        ? `
          <div class="culturalBox">
            <strong lang="fr">Remarque culturelle · ملاحظة ثقافية</strong>
            ${notesList.map((n) => `<div>${esc(String(n.text || '').replace(/^Remarque culturelle(?:\s*\([^)]*\))?\s*:\s*/i, ''))}</div>`).join('')}
          </div>
        `
        : '';

      const exprHtml = `
        <section class="bookBox">
          <div class="bookBoxHead">
            <span class="bookBoxTag expr">Manières de dire</span>
            <strong style="font-size:13px">التعبيرات الأساسية</strong>
          </div>
          <div>
            ${exprList.map((it) => {
              const saved = !!state.srs[it.key];
              const fKey = makeFavKey('unit', uid + ':' + it.fr);
              const favOn = isFav(fKey);
              const srsBtn = `<button type="button" class="srsMiniBtn ${saved ? 'saved' : ''}" data-save-srs="${esc(it.key)}" title="${saved ? 'محفوظ في المراجعة' : 'أضف للمراجعة المتباعدة'}">${saved ? ico('check', 13) + '<span>في المراجعة</span>' : '<span>+ مراجعة</span>'}</button><button type="button" class="srsMiniBtn ${favOn ? 'favSaved' : ''}" ${favAttrs({ key: fKey, fr: it.fr, ar: it.ar, src: 'unit', unitId: uid })}>${ico(favOn ? 'starFill' : 'star', 13)}<span>${favOn ? 'في المفضلة' : 'مفضلة'}</span></button>`;
              return renderBookItem(it.fr, it.ar, srsBtn);
            }).join('')}
          </div>
        </section>
        ${culturalHtml}
      `;

      return `
        <div class="focusHeader">${headerHtml}</div>
        <div class="focusScroll ${animCls}">${exprHtml}</div>
        <div class="lessonFooter">
          <button type="button" class="pillBtn" style="min-height:50px;padding:0 18px" id="prevStageBtn">${ico('chevRight', 16)}<span>الكلمات</span></button>
          <button type="button" class="ctaBtn" id="nextStageBtn"><span>التالي: القواعد</span>${ico('chevLeft', 18)}</button>
        </div>
      `;
    }

    if (stage === 3) {
      // STAGE 3: القواعد (Grammaire — scoped to active lesson)
      const gramList = (u.grammarBoxes || []).filter((b) => b.dlgIdx === undefined || b.dlgIdx === dIdx);
      const grammarHtml = u.fullBook
        ? (gramList.map((box) => `
            <section class="bookBox">
              <div class="bookBoxHead">
                <span class="bookBoxTag gram">Grammaire</span>
                <strong lang="fr" style="font-size:13px">${esc(box.title)}</strong>
              </div>
              <div>
                ${box.items.map((it) => renderBookItem(it.fr, it.ar)).join('')}
              </div>
            </section>
          `).join('') || '<section class="bookBox"><p class="mut">لا توجد صناديق قواعد إضافية لهذا الدرس.</p></section>')
        : `
            <section class="bookBox">
              <div class="bookBoxHead">
                <span class="bookBoxTag gram">Grammaire</span>
                <strong style="font-size:13px">القواعد والملاحظات</strong>
              </div>
              <div>
                ${(u.notes || []).map((n) => `
                  <div class="bookItem">
                    <div class="bookItemAr" style="color:var(--ink);font-weight:600">${esc(n)}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          `;

      return `
        <div class="focusHeader">${headerHtml}</div>
        <div class="focusScroll ${animCls}">${grammarHtml}</div>
        <div class="lessonFooter">
          <button type="button" class="pillBtn" style="min-height:50px;padding:0 18px" id="prevStageBtn">${ico('chevRight', 16)}<span>التعبيرات</span></button>
          <button type="button" class="ctaBtn" id="nextStageBtn"><span>التالي: التمرين</span>${ico('chevLeft', 18)}</button>
        </div>
      `;
    }

    // STAGE 4: التمرين (Activités — Scrollable grouped cards)
    const { cards, jumps } = flattenActivities(uid, u, dIdx);
    const score = calcTotalScore(uid, cards);
    const exListHtml = (u.fullBook && Array.isArray(u.activities))
      ? scopedUnitActivities(u, dIdx).map((act) => renderScrollActivityCard(uid, u, act)).join('')
      : renderLegacyExercisesScroll(uid, u);

    const exBody = `
      <div class="rowBetween" style="margin-bottom:8px">
        <span class="pillBtn" style="min-height:34px">النتيجة: ${score.ok} / ${score.total}</span>
        <button type="button" class="pillBtn ${ui.showCardAr ? 'active' : ''}" style="min-height:34px" id="toggleActArBtn">ترجمة الأسئلة</button>
      </div>
      <div class="jumpStrip">
        ${jumps.map((j) => {
          const groupCards = j.act ? cards.filter((c) => c.act === j.act) : [cards[j.idx]].filter(Boolean);
          const isSolved = groupCards.length > 0 && groupCards.every((c) => isActCardSolved(uid, c));
          const targetId = j.act ? ('act-' + esc(j.act.id)) : (cards[j.idx]?.mode === 'mission' ? 'act-legacy-mission' : 'act-legacy-' + j.idx);
          return `<button type="button" class="jumpChip ${isSolved ? 'ok' : ''}" data-scroll-act="${targetId}">${esc(j.label)}</button>`;
        }).join('')}
      </div>
      <div class="actStream">${exListHtml}</div>
    `;

    const hasNextLesson = dialogues.length > 1 && dIdx + 1 < dialogues.length;
    const nextShort = hasNextLesson ? String(dialogues[dIdx + 1].shortTitle || '').split('·')[0].trim() : '';
    const footerPrimary = hasNextLesson
      ? `<button type="button" class="ctaBtn" id="nextLessonBtn" data-next-dlg="${dIdx + 1}"><span>الدرس ${dIdx + 2}${nextShort ? ': ' + esc(nextShort) : ''}</span>${ico('chevLeft', 18)}</button>`
      : `<button type="button" class="ctaBtn" id="completeUnitBtn">${ico('check', 18)}<span>إنهاء اليوم ${uid} والانتقال للتالي</span></button>`;

    return `
      <div class="focusHeader">${headerHtml}</div>
      <div class="focusScroll ${animCls}">${exBody}</div>
      <div class="lessonFooter">
        <button type="button" class="pillBtn" style="min-height:48px;padding:0 16px" id="prevStageBtn">${ico('chevRight', 16)}<span>القواعد</span></button>
        ${footerPrimary}
      </div>
    `;
  }

  function renderOpenMissionCard(uid, u, act) {
    const note = state.missionNotes[uid] || '';
    const isSolved = !!note.trim();
    const cardId = act ? ('act-' + esc(act.id)) : 'act-legacy-mission';
    const tag = act ? ('تمرين ' + esc(act.num)) : 'À vous !';
    return `
      <section class="actCard ${isSolved ? 'solved' : ''}" id="${cardId}">
        <div class="rowBetween">
          <span class="speakerTag">${tag}</span>
          <span class="mut">تطبيق عملي</span>
        </div>
        ${act && act.title ? `<div class="actTitle">${esc(act.title)}</div>` : ''}
        ${ui.showCardAr && act && act.ar ? `<div class="actAr">${esc(act.ar)}</div>` : ''}
        <p style="font-weight:700;font-size:calc(14.5px * var(--fs));line-height:1.6">${esc((act && act.q) || u.mission)}</p>
        <textarea id="missionInput" rows="3" dir="ltr" placeholder="اكتب إجابتك بالفرنسية هنا…">${esc(note)}</textarea>
        <div class="actActions">
          <button type="button" class="pillBtn" id="toggleModelBtn">${ui.showModelAnswer ? 'إخفاء النموذج' : 'عرض الإجابة النموذجية'}</button>
          <button type="button" class="circleBtn" data-speak-text="${esc(u.modelAnswer)}">${ico('volume', 16)}</button>
        </div>
        ${ui.showModelAnswer ? `<div class="feedbackBox" lang="fr">${frHtml(u.modelAnswer)}</div>` : ''}
      </section>
    `;
  }

  function renderScrollActivityCard(uid, u, act) {
    if (act.type === 'open') return renderOpenMissionCard(uid, u, act);

    const st = ui.quizState[act.id] || {};
    let solved = false;
    let statusBadge = '';

    if (act.type === 'tf' || act.type === 'fill' || act.type === 'mcq_group') {
      const n = act.items.length;
      const doneCount = act.items.filter((_, i) => (
        act.type === 'fill' ? !!(st['checked-' + i] && st['ok-' + i]) : !!st['ok-' + i]
      )).length;
      solved = n > 0 && doneCount === n;
      statusBadge = `<span class="mut">${doneCount} / ${n}</span>`;
    } else {
      solved = !!st.ok;
      statusBadge = `<span class="mut">${solved ? '✓ مكتمل' : esc(act.title.split('—')[0].trim())}</span>`;
    }

    const head = `
      <div class="rowBetween">
        <span class="speakerTag">تمرين ${esc(act.num)}</span>
        ${statusBadge}
      </div>
      <div class="actTitle">${esc(act.title)}</div>
      ${ui.showCardAr && act.ar ? `<div class="actAr">${esc(act.ar)}</div>` : ''}
    `;

    if (act.type === 'tf') {
      return `
        <section class="actCard ${solved ? 'solved' : ''}" id="act-${esc(act.id)}">
          ${head}
          <div class="actList">
            ${act.items.map((item, idx) => {
              const picked = st['sel-' + idx];
              const has = typeof picked === 'boolean';
              const ok = has && picked === item.answer;
              return `
                <div class="actRow">
                  <div class="actFr" lang="fr">${esc(item.q)}</div>
                  ${ui.showCardAr && item.ar ? `<div class="actAr">${esc(item.ar)}</div>` : ''}
                  <div class="tfGrid">
                    <button type="button" class="tfBtn ${has ? (item.answer === true ? 'correct' : (picked === true ? 'wrong' : '')) : ''}" data-tf="${esc(act.id)}" data-idx="${idx}" data-val="true">Vrai · صح</button>
                    <button type="button" class="tfBtn ${has ? (item.answer === false ? 'correct' : (picked === false ? 'wrong' : '')) : ''}" data-tf="${esc(act.id)}" data-idx="${idx}" data-val="false">Faux · خطأ</button>
                  </div>
                  ${has ? `<div class="feedbackBox ${ok ? 'ok' : 'bad'}">${ok ? '✓ إجابة صحيحة!' : '✕ إجابة خاطئة'} — ${esc(item.exp)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    if (act.type === 'fill') {
      const anyRevealed = act.items.some((_, i) => !!st['revealed-' + i]);
      return `
        <section class="actCard ${solved ? 'solved' : ''}" id="act-${esc(act.id)}">
          ${head}
          ${act.image ? `<img class="sceneImg ${act.id === 'u2_p15_3' ? 'gridImg' : ''}" src="${esc(act.image)}?v=22" alt="">` : ''}
          <div class="accentBar">
            ${['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ô', 'û', 'œ', "'"].map((ch) => `<button type="button" class="accentKey" data-insert-char="${esc(ch)}">${esc(ch)}</button>`).join('')}
          </div>
          <div class="actList">
            ${act.items.map((item, idx) => {
              const val = st['val-' + idx] || '';
              const isChecked = !!st['checked-' + idx];
              const isRevealed = !!st['revealed-' + idx];
              const isOk = !!st['ok-' + idx];
              const cls = isChecked ? (isOk ? 'fillInput ok' : 'fillInput bad') : 'fillInput';
              return `
                <div class="actRow">
                  <div class="actFr" lang="fr">${esc(item.prompt)}</div>
                  ${ui.showCardAr && item.ar ? `<div class="actAr">${esc(item.ar)}</div>` : ''}
                  <input type="text" class="${cls}" data-fill-id="${esc(act.id)}" data-idx="${idx}" value="${esc(val)}" placeholder="اكتب الإجابة بالفرنسية…" autocomplete="off" autocapitalize="off">
                  ${(isChecked || isRevealed) ? `<div class="feedbackBox ${isChecked ? (isOk ? 'ok' : 'bad') : ''}">${isChecked ? (isOk ? '✓ ممتاز! ' : '✕ الصحيح: ') : 'الحل: '}<span lang="fr" style="font-weight:700;color:var(--mint)">${esc(item.display)}</span></div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
          <div class="actActions">
            <button type="button" class="pillBtn accent" data-fill-check-all="${esc(act.id)}">تحقق من الكل</button>
            <button type="button" class="pillBtn" data-fill-reveal-all="${esc(act.id)}">${anyRevealed ? 'إخفاء الحلول' : 'كشف الحلول'}</button>
          </div>
        </section>
      `;
    }

    if (act.type === 'mcq_group') {
      return `
        <section class="actCard ${solved ? 'solved' : ''}" id="act-${esc(act.id)}">
          ${head}
          <div class="actList">
            ${act.items.map((item, idx) => {
              const picked = st['sel-' + idx];
              const has = typeof picked === 'string';
              return `
                <div class="actRow">
                  <div class="actFr" lang="fr">${esc(item.q)}</div>
                  ${ui.showCardAr && item.ar ? `<div class="actAr">${esc(item.ar)}</div>` : ''}
                  <div class="actOpts">
                    ${item.options.map((opt) => {
                      let cls = 'optBtn';
                      if (has) {
                        if (opt === item.answer) cls += ' correct';
                        else if (picked === opt) cls += ' wrong';
                      }
                      return `<button type="button" class="${cls}" data-mcq-sub="${esc(act.id)}" data-idx="${idx}" data-opt="${esc(opt)}"><span>${esc(opt)}</span></button>`;
                    }).join('')}
                  </div>
                  ${has ? `<div class="feedbackBox ${picked === item.answer ? 'ok' : 'bad'}">${picked === item.answer ? '✓ صحيح!' : '✕ الصحيح: ' + esc(item.answer)} — ${esc(item.exp)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    if (act.type === 'multi') {
      const sel = st.selected || [];
      return `
        <section class="actCard ${solved ? 'solved' : ''}" id="act-${esc(act.id)}">
          ${head}
          <div class="multiGrid">
            ${act.options.map((opt) => {
              const isSel = sel.includes(opt);
              const isRight = act.answers.includes(opt);
              let cls = 'multiChip';
              if (st.checked) {
                if (isRight) cls += ' correct';
                else if (isSel && !isRight) cls += ' wrong';
              } else if (isSel) cls += ' selected';
              return `<button type="button" class="${cls}" data-multi-toggle="${esc(act.id)}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
            }).join('')}
          </div>
          <div class="actActions">
            <button type="button" class="pillBtn accent" data-multi-check="${esc(act.id)}">تحقق (${sel.length})</button>
          </div>
          ${st.checked ? `<div class="feedbackBox ${st.ok ? 'ok' : 'bad'}">${st.ok ? '✓ ممتاز! كل الاختيارات صحيحة.' : '✕ راجع العناصر الخضراء.'} ${esc(act.exp)}</div>` : ''}
        </section>
      `;
    }

    const chosen = st.indices || [];
    const remaining = act.tokens.map((t, i) => ({ t, i })).filter((x) => !chosen.includes(x.i));
    return `
      <section class="actCard ${solved ? 'solved' : ''}" id="act-${esc(act.id)}">
        ${head}
        <p style="font-weight:700;font-size:calc(14.5px * var(--fs))">${esc(act.q)}</p>
        <div class="wordAnswer">
          ${chosen.length === 0 ? '<small class="mut">اضغط الجمل بالترتيب الصحيح…</small>' : chosen.map((ti, pos) => `<button type="button" class="wordChip" data-act-order-remove="${esc(act.id)}" data-pos="${pos}">${esc(act.tokens[ti])}</button>`).join('')}
        </div>
        <div class="wordBank">
          ${remaining.map((x) => `<button type="button" class="wordChip" data-act-order-add="${esc(act.id)}" data-ti="${x.i}">${esc(x.t)}</button>`).join('')}
        </div>
        <div class="actActions">
          <button type="button" class="pillBtn accent" data-act-order-check="${esc(act.id)}" ${chosen.length === 0 ? 'disabled' : ''}>تحقق</button>
          <button type="button" class="pillBtn" data-act-order-reset="${esc(act.id)}">مسح</button>
        </div>
        ${st.checked ? `<div class="feedbackBox ${st.ok ? 'ok' : 'bad'}">${st.ok ? '✓ ممتاز! ترتيب سليم.' : '✕ الصحيح: ' + esc(act.full)} — ${esc(act.exp)}</div>` : ''}
      </section>
    `;
  }

  function renderLegacyExercisesScroll(uid, u) {
    const exCards = u.exercises.map((ex, idx) => {
      const st = ui.quizState[uid + '-' + idx] || { selected: null, indices: [], checked: false, ok: false };
      if (ex.type === 'mcq') {
        return `
          <section class="actCard ${st.ok ? 'solved' : ''}" id="act-legacy-${idx}">
            <div class="rowBetween"><span class="speakerTag">تدريب ${idx + 1}</span><span class="mut">اختر الإجابة</span></div>
            <div class="actFr" lang="fr">${esc(ex.q)}</div>
            <div class="actOpts">
              ${ex.options.map((opt) => {
                let cls = 'optBtn';
                if (st.checked) {
                  if (opt === ex.answer) cls += ' correct';
                  else if (st.selected === opt) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-mcq="${idx}" data-opt="${esc(opt)}"><span>${esc(opt)}</span></button>`;
              }).join('')}
            </div>
            ${st.checked ? `<div class="feedbackBox ${st.ok ? 'ok' : 'bad'}">${st.ok ? '✓ أحسنت!' : '✕ الصحيح: ' + esc(ex.answer)} — ${esc(ex.exp)}</div>` : ''}
          </section>
        `;
      }
      const chosen = st.indices || [];
      const remaining = ex.tokens.map((t, i) => ({ t, i })).filter((x) => !chosen.includes(x.i));
      return `
        <section class="actCard ${st.ok ? 'solved' : ''}" id="act-legacy-${idx}">
          <div class="rowBetween"><span class="speakerTag">تركيب جملة</span><span class="mut">اضغط الكلمات بالترتيب</span></div>
          <p style="font-weight:700;font-size:calc(14.5px * var(--fs))">${esc(ex.q)}</p>
          <div class="wordAnswer">
            ${chosen.length === 0 ? '<small class="mut">اضغط الكلمات بالأسفل…</small>' : chosen.map((ti, pos) => `<button type="button" class="wordChip" data-order-remove="${idx}" data-pos="${pos}">${esc(ex.tokens[ti])}</button>`).join('')}
          </div>
          <div class="wordBank">
            ${remaining.map((x) => `<button type="button" class="wordChip" data-order-add="${idx}" data-ti="${x.i}">${esc(x.t)}</button>`).join('')}
          </div>
          <div class="actActions">
            <button type="button" class="pillBtn accent" data-order-check="${idx}" ${chosen.length === 0 ? 'disabled' : ''}>تحقق</button>
            <button type="button" class="pillBtn" data-order-reset="${idx}">مسح</button>
          </div>
          ${st.checked ? `<div class="feedbackBox ${st.ok ? 'ok' : 'bad'}">${st.ok ? '✓ ممتاز! تركيب سليم.' : '✕ الصحيح: ' + esc(ex.full)}</div>` : ''}
        </section>
      `;
    }).join('');
    return exCards + renderOpenMissionCard(uid, u, null);
  }

  function renderActiveRecallSprint(opts = {}) {
    const contextMode = opts.mode || 'seance';
    const queue = ui.sprintQueue || [];
    const totalDone = ui.sprintStats.fast + ui.sprintStats.slow + ui.sprintStats.again;
    if (queue.length === 0) {
      return `
        <section class="sprintCard sprintDone animView">
          <div class="doneEmblem">${ico('checkCircle', 28)}</div>
          <h2>تمّت جولة التسميع!</h2>
          <p class="mut" style="text-align:center">${esc(ui.sprintSource || 'كل الجمل')}</p>
          <div class="sprintStatsRow">
            <div class="sprintStatBox fast"><strong>${ui.sprintStats.fast}</strong><small>سريع وفوري</small></div>
            <div class="sprintStatBox slow"><strong>${ui.sprintStats.slow}</strong><small>بعد تفكير</small></div>
            <div class="sprintStatBox again"><strong>${ui.sprintStats.again}</strong><small>احتاجت تكرار</small></div>
          </div>
          <div class="rowGap" style="justify-content:center;width:100%;flex-wrap:wrap">
            <button type="button" class="ctaBtn" style="flex:1;min-width:150px" id="sprintRestartBtn">${ico('bolt', 17)}<span>جولة جديدة</span></button>
            <button type="button" class="pillBtn" style="min-height:48px;padding:0 18px" data-sprint-exit="${esc(contextMode)}">رجوع</button>
          </div>
        </section>
      `;
    }

    const cur = queue[0];
    const hook = getHook(cur.fr);
    const fKey = cur.key || makeFavKey(cur.src || (cur.seanceNum ? 'seance' : 'unit'), cur.audioId || cur.fr);
    const favOn = isFav(fKey);
    const isEditing = ui.sprintHookEditing;

    return `
      <section class="sprintCard animView" id="sprintCardBox">
        <div class="sprintTop">
          <span class="sprintSourcePill">${ico('bolt', 13)}<span>${esc(ui.sprintSource || 'تسميع سريع')}</span></span>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="favStarBtn ${favOn ? 'saved' : ''}" ${favAttrs(Object.assign({}, cur, { key: fKey }))} aria-label="حفظ للمفضلة">${ico(favOn ? 'starFill' : 'star', 16)}</button>
            <span class="a1CardCount icoNum">${queue.length} متبقي</span>
          </div>
        </div>

        ${!ui.sprintFlipped ? `<div class="sprintTimerWrap" title="حاول تقولها خلال 4 ثواني!"><div class="sprintTimerBar"></div></div>` : ''}

        <div class="sprintBody">
          <small class="mut">قل بالفرنسية بسرعة:</small>
          <div class="sprintPromptAr">${esc(cur.ar || cur.tip || 'عبّر عن المعنى بالفرنسية')}</div>

          ${!ui.sprintFlipped && (ui.sprintShowHint || hook.text) ? (
            ui.sprintShowHint
              ? (hook.text
                  ? `<div class="sprintHookBox">${ico('bulb', 15)}<span>${esc(hook.text)}</span></div>`
                  : `<div class="sprintHookBox"><span>لا يوجد رابط محفوظ بعد — احفظ رابطك بعد الكشف.</span></div>`)
              : `<button type="button" class="sprintHintToggle" id="sprintHintBtn">${ico('bulb', 14)}<span>عرض خيط الذاكرة</span></button>`
          ) : ''}

          ${ui.sprintFlipped ? `
            <div class="sprintRevealBox animView">
              <div class="sprintFrLine">
                <div class="focusFr" lang="fr">${frHtml(cur.fr)}</div>
                <button type="button" class="circleBtn primary" style="width:44px;height:44px" id="sprintPlayAudioBtn" aria-label="تشغيل النطق">${ico('play', 18, 'fill')}</button>
              </div>
              <div class="syllableBar" lang="fr">${PRON.syllables(cur.fr, state.prefs.pronColors)}</div>
              ${hook.text ? `<div class="sprintHookBox">${ico('bulb', 15)}<span><strong>${hook.isPersonal ? 'رابطك: ' : 'خيط الذاكرة: '}</strong>${esc(hook.text)}</span></div>` : ''}
              ${isEditing ? `
                <div class="hookEditBox">
                  <input type="text" class="hookInput" id="sprintHookInput" value="${esc(state.hooks[normHookKey(cur.fr)] || '')}" placeholder="اكتب تشبيه أو موقف يثبّت الجملة في دماغك…">
                  <button type="button" class="pillBtn accent" id="saveSprintHookBtn" style="min-height:36px">حفظ</button>
                </div>
              ` : `
                <button type="button" class="pillBtn" id="editSprintHookBtn" style="min-height:34px;font-size:12.5px">${ico('edit', 13)}<span>${state.hooks[normHookKey(cur.fr)] ? 'تعديل رابطك' : 'أضف رابطاً في دماغك'}</span></button>
              `}
            </div>
          ` : `
            <button type="button" class="ctaBtn" id="sprintRevealBtn" style="margin-top:8px">
              ${ico('volume', 18)}<span>اكشف واسمع النطق</span>
            </button>
          `}
        </div>

        ${ui.sprintFlipped ? `
          <div class="sprintRateGrid">
            <button type="button" class="sprintRateBtn again" data-sprint-rate="again">
              <strong>نسيتها / وقفت</strong>
              <small>ترجع بعد كلمتين</small>
            </button>
            <button type="button" class="sprintRateBtn slow" data-sprint-rate="slow">
              <strong>افتكرتها ببطء</strong>
              <small>تتكرر نهاية الجولة</small>
            </button>
            <button type="button" class="sprintRateBtn fast" data-sprint-rate="fast">
              <strong>سريعة وفورية</strong>
              <small>تم التثبيت ✓</small>
            </button>
          </div>
        ` : (totalDone > 0 ? `<div style="text-align:center"><small class="mut icoNum">أنجزت ${totalDone} حتى الآن</small></div>` : '')}
      </section>
    `;
  }

  function filteredFavorites() {
    const q = (ui.favSearch || '').trim().toLowerCase();
    return Object.values(state.favorites || {})
      .filter((it) => {
        if (ui.favFilter !== 'all' && it.src !== ui.favFilter) return false;
        if (!q) return true;
        const hk = getHook(it.fr).text || '';
        return (it.fr + ' ' + it.ar + ' ' + hk).toLowerCase().includes(q);
      })
      .sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  }

  function renderFavoritesPanel() {
    const allCount = Object.keys(state.favorites || {}).length;
    const list = filteredFavorites();

    return `
      <div class="favToolbar">
        <div class="favSearchWrap">
          ${ico('search', 16)}
          <input type="search" class="favSearchInput" id="favSearch" value="${esc(ui.favSearch)}" placeholder="ابحث في المفضلة أو في روابطك…">
        </div>
        <div class="jumpStrip" style="margin-bottom:0">
          <button type="button" class="jumpChip ${ui.favFilter === 'all' ? 'active' : ''}" data-fav-filter="all">الكل (${allCount})</button>
          <button type="button" class="jumpChip ${ui.favFilter === 'seance' ? 'active' : ''}" data-fav-filter="seance">الحصص</button>
          <button type="button" class="jumpChip ${ui.favFilter === 'unit' ? 'active' : ''}" data-fav-filter="unit">الوحدات</button>
          <button type="button" class="jumpChip ${ui.favFilter === 'verb' ? 'active' : ''}" data-fav-filter="verb">الأفعال</button>
        </div>
        ${list.length > 0 ? `
          <button type="button" class="ctaBtn" id="favSprintBtn">${ico('bolt', 18)}<span>تسميع سريع على ${list.length} محفوظة (عربي ← فرنساوي)</span></button>
        ` : ''}
      </div>

      ${allCount === 0 ? `
        <section class="surface" style="text-align:center;padding:28px 18px">
          <div style="color:var(--amber);margin-bottom:8px">${ico('star', 32)}</div>
          <h2>مفضلتك فاضية حالياً</h2>
          <p class="mut" style="margin-top:6px">اضغط على علامة النجمة ★ بجانب أي كلمة أو جملة في <b>الحصص</b> أو <b>الوحدات</b> أو <b>الأفعال</b> عشان تحفظها هنا وتربطها بخيط ذاكرة وتسمّعها بسرعة.</p>
          <div class="rowGap" style="justify-content:center;margin-top:14px">
            <a class="pillBtn accent" href="#seances">اذهب للحصص</a>
            <a class="pillBtn" href="#units">اذهب للوحدات</a>
          </div>
        </section>
      ` : (list.length === 0 ? `
        <section class="surface" style="text-align:center"><p class="mut">لا توجد نتائج مطابقة لبحثك في المفضلة.</p></section>
      ` : `
        <div class="favList">
          ${list.map((it) => {
            const hook = getHook(it.fr);
            const hkKey = normHookKey(it.fr);
            const editingThis = ui.editingHookKey === it.key;
            const srcTag = it.src === 'seance' ? ('الحصة ' + (it.seanceNum || '')) : (it.src === 'verb' ? 'الأفعال' : ('وحدة ' + (it.unitId || '')));
            return `
              <article class="favCard">
                <div class="rowBetween">
                  <span class="favSrcTag">${esc(srcTag)}</span>
                  <div style="display:flex;align-items:center;gap:6px">
                    <button type="button" class="seanceHookBtn ${hook.text ? 'hasHook' : ''}" data-fav-hook-edit="${esc(it.key)}" title="رابط في دماغك">${ico('bulb', 14)}</button>
                    <button type="button" class="circleBtn" style="width:34px;height:34px" data-play-fav="${esc(it.key)}" aria-label="استماع">${ico('play', 14, 'fill')}</button>
                    <button type="button" class="favStarBtn saved" ${favAttrs(it)} aria-label="إزالة من المفضلة">${ico('starFill', 15)}</button>
                  </div>
                </div>
                <div class="favFr" lang="fr" data-play-fav="${esc(it.key)}">${frHtml(it.fr)}</div>
                ${it.ar ? `<div class="favAr">${esc(it.ar)}</div>` : ''}
                ${hook.text ? `<div class="seanceHookStrip">${ico('bulb', 14)}<span><strong>${hook.isPersonal ? 'رابطك: ' : 'رابط: '}</strong>${esc(hook.text)}</span></div>` : ''}
                ${editingThis ? `
                  <div class="hookEditBox">
                    <input type="text" class="hookInput" id="favHookInput" value="${esc((state.hooks && state.hooks[hkKey]) || '')}" placeholder="اكتب تشبيه أو موقف يثبّت الكلمة…">
                    <button type="button" class="pillBtn accent" data-save-fav-hook="${esc(it.key)}" data-hook-fr="${esc(it.fr)}" style="min-height:36px">حفظ</button>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      `)}
    `;
  }

  function ensureReviewQueue() {
    if (ui.reviewSessionDone || ui.reviewQueue.length > 0) return;
    const due = dueCards();
    if (due.length > 0) { ui.reviewQueue = due.slice(0, 25); return; }
    const studied = Object.keys(state.srs);
    if (studied.length > 0) { ui.reviewQueue = studied.slice(0, 12); return; }
    const u1Turns = getDialogues(DATA.units[0])[0]?.turns || [];
    ui.reviewQueue = u1Turns.length ? u1Turns.map((_, i) => '1.d0.t' + i) : DATA.units[0].cards.slice(0, 8).map((_, i) => '1.' + i);
  }

  function renderReview() {
    const favCount = Object.keys(state.favorites || {}).length;
    const topTabs = `
      <div class="iosSeg" style="margin-bottom:10px;flex-shrink:0">
        <button type="button" class="${ui.reviewTab === 'srs' ? 'active' : ''}" data-review-tab="srs">المراجعة الذكية (${dueCards().length})</button>
        <button type="button" class="${ui.reviewTab === 'favs' || ui.reviewTab === 'sprint' ? 'active' : ''}" data-review-tab="favs">المفضلة (${favCount})</button>
      </div>
    `;

    if (ui.reviewTab === 'sprint') {
      return topTabs + `<div class="reviewScrollWrap">${renderActiveRecallSprint({ mode: 'review' })}</div>`;
    }
    if (ui.reviewTab === 'favs') {
      return topTabs + `<div class="reviewScrollWrap">${renderFavoritesPanel()}</div>`;
    }

    ensureReviewQueue();
    const dueCount = dueCards().length;
    if (ui.reviewQueue.length === 0) {
      return topTabs + `
        <section class="a1Card mastered" style="text-align:center">
          <div class="focusBody">
            <div class="doneEmblem">${ico('checkCircle', 28)}</div>
            <h1>انتهت مراجعة اليوم!</h1>
            <p class="mut">كل البطاقات المجدولة تمت مراجعتها بنجاح.</p>
            <div class="rowGap" style="justify-content:center">
              <button type="button" class="pillBtn accent" id="restartReviewBtn">مراجعة إضافية</button>
              <a class="ctaBtn" style="min-width:160px;width:auto;padding:0 20px" href="#home">وحدة اليوم</a>
            </div>
          </div>
        </section>
      `;
    }
    const item = cardByKey(ui.reviewQueue[0]);
    if (!item) { ui.reviewQueue.shift(); return renderReview(); }
    if (item.audio) syncNativeAudio(item.audio);
    const lvl = item.meta.level || 0;
    const reverse = lvl >= 2;
    const mastered = lvl >= 2;

    return topTabs + `
      <section class="a1Card ${mastered ? 'mastered' : ''}">
        <div class="a1CardTop">
          <span class="mut" style="font-size:11px">${lvl === 0 ? 'جديد' : 'مستوى ' + lvl}</span>
          <span class="a1CardTitle">مراجعة وحدة ${item.unit.id} · ${esc(item.speaker)}</span>
          <span class="a1CardCount">${ui.reviewQueue.length}</span>
        </div>
        <div class="a1CardBody" id="reviewFlashCard" role="button" tabindex="0">
          ${item.image ? `<div class="sceneWrap"><img class="sceneImg compact" src="${esc(item.image)}?v=18" alt=""></div>` : ''}
          ${reverse ? `
            <div class="focusAr mint">${esc(item.ar)}</div>
            ${ui.reviewFlipped ? `<div class="focusFr" lang="fr">${frHtml(item.fr)}</div><div class="syllableBar" lang="fr">${PRON.syllables(item.fr, state.prefs.pronColors)}</div>` : '<small class="mut">اضغط لكشف الجملة بالفرنسية</small>'}
          ` : `
            <div class="focusFr" lang="fr">${frHtml(item.fr)}</div>
            <div class="syllableBar" lang="fr">${PRON.syllables(item.fr, state.prefs.pronColors)}</div>
            ${ui.reviewFlipped ? `<div class="focusAr mint">${esc(item.ar)}</div>` : '<small class="mut">اضغط لإظهار الترجمة</small>'}
          `}
          <small class="mut" style="font-size:11px">المستحق الآن: ${dueCount}</small>
          ${ui.shadowStatus ? `<small class="shadowNote">${esc(ui.shadowStatus)}</small>` : ''}
          ${ui.shadowUrl ? `<audio controls src="${ui.shadowUrl}" style="width:100%;height:34px"></audio>` : ''}
        </div>
        <div class="a1CardFooter">
          <div class="actionDock">
            <button type="button" class="dockBtn" id="dockSpeedBtn" title="تبديل السرعة"><span class="icoNum">${nativeAudioRate}×</span></button>
            <button type="button" class="dockBtn bad" data-review-grade="again" title="نسيتها — أعدها اليوم">${ico('x', 20)}</button>
            <button type="button" class="dockBtn playMain" id="reviewPlayBtn" data-state="paused" aria-label="تشغيل الصوت">${ico('play', 24, 'fill')}</button>
            <button type="button" class="dockBtn good" data-review-grade="good" title="أتقنتها (${SRS_DAYS[Math.min(6, (item.meta.level || 0) + 1)]} ي)">${ico('check', 20)}</button>
            <button type="button" class="dockBtn ${ui.shadowRecording ? 'recActive' : ''}" id="shadowRecordBtn" title="سجّل نطقك">${ui.shadowRecording ? ico('stop', 18, 'fill') : ico('mic', 19)}</button>
          </div>
        </div>
      </section>
    `;
  }

  function buildVerbDrills(focusVerbId) {
    const all = focusVerbId
      ? VERBS.verbs.filter((v) => v.id === focusVerbId)
      : VERBS.verbs.filter((v) => ui.verbsCat === 'all' || v.cat === ui.verbsCat);
    const items = [];
    all.forEach((v) => {
      const formSet = v.forms.map((f) => f[1]);
      v.forms.forEach(([pro, ans]) => {
        const pool = Array.from(new Set(
          formSet.concat(VERBS.verbs.flatMap((ov) => ov.forms.map((x) => x[1])))
        )).filter((x) => x !== ans);
        const seed = (v.inf + pro).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
        const distractors = [];
        for (let k = 0; distractors.length < 3 && k < pool.length; k++) {
          const pick = pool[(seed + k * 7) % pool.length];
          if (!distractors.includes(pick)) distractors.push(pick);
        }
        const opts = [ans].concat(distractors).sort();
        items.push({ id: v.id + '_' + pro, vId: v.id, inf: v.inf, ar: v.ar, tip: v.tip, pro, ans, opts, example: v.example });
      });
    });
    return items;
  }

  function renderVerbs(focusVerbId) {
    const cats = VERBS.categories || [];
    const focused = focusVerbId ? VERBS.verbs.find((v) => v.id === focusVerbId) : null;
    const list = focused ? [focused] : VERBS.verbs.filter((v) => ui.verbsCat === 'all' || v.cat === ui.verbsCat);
    const masteredCount = Object.keys(state.verbMastery).length;

    const topBar = `
      <section class="surface">
        <div class="rowBetween" style="margin-bottom:10px">
          <div>
            <h1>${focused ? 'فعل: ' + esc(focused.inf) : 'مختبر تصريف الأفعال'}</h1>
            <small class="mut">أتقنت ${masteredCount} تصريفًا · موزعة على خطة 40 يوم</small>
          </div>
          ${focused
            ? `<a class="pillBtn accent" href="#verbs">كل الأفعال (${VERBS.verbs.length})</a>`
            : `<span class="pillBtn">${list.length} فعل</span>`}
        </div>
        <div class="iosSeg" style="margin-bottom:10px">
          <button type="button" class="${ui.verbsView === 'table' ? 'active' : ''}" data-verbs-view="table">جداول التصريف</button>
          <button type="button" class="${ui.verbsView === 'drill' ? 'active' : ''}" data-verbs-view="drill">تدريب سريع (${ui.verbDrillScore}/${ui.verbDrillTotal})</button>
        </div>
        ${focused ? '' : `
          <div class="jumpStrip" style="margin-bottom:0;padding-bottom:0">
            ${cats.map((c) => `<button type="button" class="jumpChip ${ui.verbsCat === c.id ? 'active' : ''}" data-verb-cat="${esc(c.id)}">${esc(c.label)}</button>`).join('')}
          </div>
        `}
      </section>
    `;

    if (ui.verbsView === 'drill') {
      const drills = buildVerbDrills(focused ? focused.id : '');
      const idx = ui.verbDrillIdx % Math.max(1, drills.length);
      const q = drills[idx];
      if (!q) return topBar;
      const picked = ui.verbDrillPicked;
      const has = typeof picked === 'string';
      return topBar + `
        <section class="a1Card ${has && picked === q.ans ? 'mastered' : ''}" style="min-height:auto">
          <div class="a1CardTop">
            <span class="mut" style="font-size:12px">${idx + 1}/${drills.length}</span>
            <span class="a1CardTitle">${esc(q.inf)}</span>
            <button type="button" class="iconBtn" data-speak-text="${esc(q.pro + ' ' + q.ans)}">${ico('volume', 16)}</button>
          </div>
          <div class="a1CardBody" style="align-items:stretch;gap:12px">
            <div style="text-align:center">
              <div class="focusFr" lang="fr">${esc(q.pro)} + <span style="color:var(--cyan)">${esc(q.inf)}</span></div>
              <small class="mut">${esc(q.ar)}</small>
            </div>
            <div>
              ${q.opts.map((opt) => {
                let cls = 'optBtn';
                if (has) {
                  if (opt === q.ans) cls += ' correct';
                  else if (picked === opt) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-verb-opt="${esc(opt)}" data-verb-ans="${esc(q.ans)}" data-verb-key="${esc(q.id)}"><span lang="fr">${esc(q.pro)} <strong>${esc(opt)}</strong></span></button>`;
              }).join('')}
            </div>
            ${has ? `<div class="feedbackBox ${picked === q.ans ? 'ok' : 'bad'}">${picked === q.ans ? '✓ ممتاز!' : '✕ الصحيح: ' + esc(q.pro + ' ' + q.ans)} — ${esc(q.tip)}</div>` : ''}
          </div>
          <div class="cardPager">
            <button type="button" class="pillBtn" id="prevVerbDrillBtn" ${ui.verbDrillIdx === 0 ? 'disabled' : ''}>${ico('chevRight', 15)}<span>السابق</span></button>
            <button type="button" class="pillBtn accent" id="nextVerbDrillBtn"><span>التالي</span>${ico('chevLeft', 15)}</button>
          </div>
        </section>
      `;
    }

    const cardsHtml = list.map((v) => {
      const days = VERBS.daysForVerb ? VERBS.daysForVerb(v.id) : [];
      return `
        <section class="surface">
          <div class="rowBetween">
            <div>
              ${days.length ? `<span class="dailyVerbBadge" style="margin-bottom:4px">اليوم ${days[0]}${days.length > 1 ? ' · مراجعة يوم ' + days.slice(1).join(', ') : ''}</span>` : ''}
              <h2 lang="fr" style="color:var(--ink);font-size:19px">${esc(v.inf)}</h2>
              <small class="mut">${esc(v.ar)}</small>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button type="button" class="favStarBtn ${isFav(makeFavKey('verb', v.id)) ? 'saved' : ''}" ${favAttrs({ key: makeFavKey('verb', v.id), fr: v.inf + ' — ' + v.example.fr, ar: v.ar + ' · ' + v.example.ar, src: 'verb', verbId: v.id })} aria-label="حفظ الفعل للمفضلة">${ico(isFav(makeFavKey('verb', v.id)) ? 'starFill' : 'star', 16)}</button>
              <button type="button" class="circleBtn" style="width:40px;height:40px" data-speak-text="${esc(v.example.fr)}">${ico('volume', 16)}</button>
            </div>
          </div>
          <div class="verbGrid">
            ${v.forms.map(([pro, form]) => `
              <button type="button" class="verbCell" data-speak-text="${esc(pro + ' ' + form)}" title="اضغط للاستماع">
                <small>${esc(pro)}</small>
                <strong>${frHtml(form)}</strong>
              </button>
            `).join('')}
          </div>
          <div class="feedbackBox" style="margin-bottom:8px">${esc(v.tip)}</div>
          <div class="rowBetween" style="padding:0 2px">
            <div>
              <div lang="fr" style="font-size:14px;font-weight:700">${frHtml(v.example.fr)}</div>
              <small class="mut">${esc(v.example.ar)}</small>
            </div>
            ${focused ? `<button type="button" class="pillBtn accent" data-verbs-view="drill">ابدأ التدريب</button>` : ''}
          </div>
        </section>
      `;
    }).join('');

    return topBar + cardsHtml;
  }

  function videoStore(groupIdx, file) {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      const req = indexedDB.open('sousi-comm-media-v1', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('videos');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction('videos', file ? 'readwrite' : 'readonly');
        const store = tx.objectStore('videos');
        const k = 'group-' + groupIdx;
        const op = file ? store.put(file, k) : store.get(k);
        tx.oncomplete = () => { db.close(); resolve(file || op.result || null); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    });
  }

  function renderSeancesList() {
    loadSeancesIndex();
    const doneMap = getSeanceDoneMap();
    const live = ui.seances.filter((s) => !s.soon);
    const soon = ui.seances.filter((s) => s.soon);
    const doneCount = live.filter((s) => !!doneMap[String(s.num)]).length;
    const pct = live.length ? Math.round((doneCount / live.length) * 100) : 0;
    const favCount = Object.keys(state.favorites || {}).length;

    return `
      <section class="seanceListHero">
        <div class="rowBetween" style="margin-bottom:8px">
          <div>
            <h1>حصص A1</h1>
            <small class="mut">${esc(ui.seancesMeta)} · مشاهد، خيوط ذاكرة، وصوت بشري</small>
          </div>
          <span class="pillBtn icoNum">${doneCount} / ${live.length}</span>
        </div>
        <div class="progressTrack"><div class="progressFill" style="width:${pct}%"></div></div>
        <div class="rowBetween" style="margin-top:10px;gap:8px;flex-wrap:wrap">
          <a class="pillBtn" style="min-height:36px" href="#favs">${ico('starFill', 14)}<span>المفضلة والروابط (${favCount})</span></a>
          ${favCount > 0 ? `<button type="button" class="pillBtn accent" style="min-height:36px" id="seanceListFavSprintBtn">${ico('bolt', 14)}<span>تسميع سريع للمفضلة</span></button>` : ''}
        </div>
      </section>

      <div class="groupLabel">
        <span>الحصص المتاحة</span>
        <span>اضغط للمذاكرة</span>
      </div>
      <div class="seanceCardGrid">
        ${live.map((s) => {
          const isDone = !!doneMap[String(s.num)];
          const hasNativeAudio = !!(window.COMM_SEANCE_AUDIO && window.COMM_SEANCE_AUDIO[s.num]);
          const meta = (MEMORY.seances && MEMORY.seances[s.num]) || {};
          const heroImg = meta.heroImg ? meta.heroImg + '?v=28' : '';
          const tagline = meta.tagline || 'شرح تفاعلي ونطق بشري وتدريبات سريعة';
          const clipCount = (window.COMM_SEANCE_AUDIO && window.COMM_SEANCE_AUDIO[s.num] && window.COMM_SEANCE_AUDIO[s.num].ids && window.COMM_SEANCE_AUDIO[s.num].ids.length) || meta.clipCount || 0;
          return `
            <article class="seanceHeroCard ${isDone ? 'done' : ''}">
              <a class="seanceHeroLink" href="#seances/${s.num}">
                ${heroImg ? `
                  <div class="seanceHeroCover">
                    <img src="${esc(heroImg)}" alt="${esc(s.title)}">
                    <span class="seanceHeroBadge">الحصة ${s.num}</span>
                    ${hasNativeAudio ? `<span class="seanceAudioPill">${ico('headphones', 13)}<span>صوت بشري · ${clipCount}</span></span>` : ''}
                  </div>
                ` : ''}
                <div class="seanceHeroBody">
                  <div class="rowBetween" style="gap:8px">
                    <strong>${esc(s.title)}</strong>
                    ${s.meta ? `<small class="mut">${esc(s.meta)}</small>` : ''}
                  </div>
                  <p>${esc(tagline)}</p>
                </div>
              </a>
              <button type="button" class="seanceCheck seanceHeroCheck" data-seance-toggle="${s.num}" aria-label="تحديد كمكتملة" title="${isDone ? 'تمت المذاكرة' : 'ذاكرتها'}">${ico('check', 15)}</button>
            </article>
          `;
        }).join('')}
      </div>

      ${soon.length ? `
        <div class="groupLabel">
          <span>قادم قريبًا</span>
          <span>${soon.length} حصص</span>
        </div>
        <div class="iosList">
          ${soon.map((s) => `
            <div class="seanceRow soon">
              <div class="seanceMain">
                <div class="seanceNum">${s.num}</div>
                <div class="iosRowText">
                  <strong>${esc(s.title)}</strong>
                  ${s.meta ? `<small>${esc(s.meta)}</small>` : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function loadSeanceContent(num) {
    if (ui.seanceCache[num] || ui.seanceLoadingNum === num || typeof fetch !== 'function') return;
    const item = ui.seances.find((x) => x.num === num && !x.soon);
    const href = item ? item.href : ('seance-' + num + '.html');
    const metaTitle = item ? item.title : ('الحصة ' + num);
    const metaDate = item ? item.meta : '';
    ui.seanceLoadingNum = num;
    ui.seanceError = '';

    fetch('../seances/' + href, { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then((html) => {
        ui.seanceLoadingNum = 0;
        if (typeof DOMParser === 'undefined') return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const haveMatch = html.match(/const\s+HAVE\s*=\s*new\s+Set\(\[([^\]]*)\]\)/);
        const haveAudio = new Set();
        if (haveMatch && haveMatch[1]) {
          Array.from(haveMatch[1].matchAll(/['"]([^'"]+)['"]/g)).forEach((m) => haveAudio.add(m[1]));
        }

        let introHtml = '';
        const contentSlides = [];
        doc.querySelectorAll('section.slide').forEach((sec, idx) => {
          const title = sec.getAttribute('data-title') || ('محور ' + (idx + 1));
          const slideIdxNum = idx + 1;
          const introEl = sec.querySelector('.intro');
          if (introEl) {
            if (!introHtml) introHtml = introEl.innerHTML.trim();
            introEl.remove();
          }
          sec.querySelectorAll('.hd').forEach((el) => el.remove());

          const phrases = [];
          sec.querySelectorAll('.rw').forEach((rw) => {
            const audioId = rw.getAttribute('data-a') || '';
            const tags = Array.from(rw.querySelectorAll('.tag'));
            const tipText = tags.map((t) => t.textContent.trim()).filter(Boolean).join(' · ');
            if (tags.length > 0) {
              tags.forEach((t, ti) => {
                if (ti === 0) {
                  const btn = doc.createElement('button');
                  btn.type = 'button';
                  btn.className = 'seanceInfoBtn';
                  btn.setAttribute('aria-expanded', 'false');
                  btn.setAttribute('aria-label', 'توضيح الاستخدام');
                  btn.textContent = 'i';
                  t.replaceWith(btn);
                } else {
                  t.remove();
                }
              });
              if (tipText) {
                const tipBox = doc.createElement('div');
                tipBox.className = 'seanceTip';
                tipBox.textContent = tipText;
                rw.appendChild(tipBox);
              }
            }

            const frNode = rw.querySelector('.f');
            const arNode = rw.querySelector('.m');
            const frText = frNode ? frNode.textContent.trim().replace(/\s+/g, ' ') : '';
            const arText = arNode ? arNode.textContent.trim().replace(/\s+/g, ' ') : '';
            if (frText) {
              const fKey = makeFavKey('seance', audioId || frText);
              if (arText) {
                phrases.push({ key: fKey, id: audioId, audioId, fr: frText, ar: arText, tip: tipText, src: 'seance', seanceNum: num, slideIdx: slideIdxNum });
              }
              const actGroup = doc.createElement('span');
              actGroup.className = 'seanceRowActs';

              const favBtn = doc.createElement('button');
              favBtn.type = 'button';
              favBtn.className = 'seanceFavBtn';
              favBtn.setAttribute('aria-label', 'حفظ للمفضلة');
              favBtn.setAttribute('data-fav-toggle', fKey);
              favBtn.setAttribute('data-fav-fr', frText);
              favBtn.setAttribute('data-fav-ar', arText);
              favBtn.setAttribute('data-fav-src', 'seance');
              favBtn.setAttribute('data-fav-snum', String(num));
              favBtn.setAttribute('data-fav-aid', audioId);
              favBtn.setAttribute('data-fav-slide', String(slideIdxNum));
              favBtn.innerHTML = ico('star', 14);

              const hookBtn = doc.createElement('button');
              hookBtn.type = 'button';
              hookBtn.className = 'seanceHookBtn';
              hookBtn.setAttribute('aria-label', 'رابط في دماغك');
              hookBtn.setAttribute('data-seance-hook', fKey);
              hookBtn.setAttribute('data-hook-fr', frText);
              hookBtn.innerHTML = ico('bulb', 14);

              actGroup.appendChild(hookBtn);
              actGroup.appendChild(favBtn);
              rw.appendChild(actGroup);

              const hookHost = doc.createElement('div');
              hookHost.className = 'seanceHookHost';
              hookHost.setAttribute('data-hook-host', fKey);
              hookHost.setAttribute('data-hook-fr', frText);
              rw.appendChild(hookHost);
            }
          });
          sec.querySelectorAll('.seqb, .all').forEach((b) => {
            b.textContent = b.textContent.replace(/^\s*▶\s*/, '').trim();
          });
          const inner = sec.querySelector('.in');
          contentSlides.push({ title, html: (inner || sec).innerHTML, phrases });
        });

        const introSlideHtml = `
          <section class="c seanceIntroCard">
            <div class="pill"><b>0</b>هدف الحصة</div>
            <h2 style="font-size:calc(19px * var(--fs));margin-bottom:4px">الحصة ${num}: ${esc(metaTitle)}</h2>
            ${metaDate ? `<small class="mut" style="margin-bottom:10px">${esc(metaDate)}</small>` : ''}
            <div class="seanceGoalText">${introHtml || 'ملخص منظّم لأهم قواعد وجمل الحصة مع النطق التفاعلي والتدريبات.'}</div>
          </section>

          <section class="c">
            <div class="pill"><b>?</b>طريقة الاستعمال</div>
            <div class="seanceGuideList">
              <div class="seanceGuideRow">
                <div class="seanceGuideIcon">${ico('volume', 16)}</div>
                <div>
                  <strong>الاستماع للنطق</strong>
                  <small>اضغط على أي جملة فرنسية لسماع نطقها، أو استخدم زر السرعة بالأعلى (<span class="icoNum">0.7× / 1×</span>).</small>
                </div>
              </div>
              <div class="seanceGuideRow">
                <div class="seanceGuideIcon amber">i</div>
                <div>
                  <strong>التوضيحات السريعة</strong>
                  <small>اضغط على علامة <b>i</b> بجانب الجملة عند الحاجة لإظهار ملاحظة الاستخدام المختصرة.</small>
                </div>
              </div>
              <div class="seanceGuideRow">
                <div class="seanceGuideIcon">${ico('list', 16)}</div>
                <div>
                  <strong>التنقل بين المحاور</strong>
                  <small>استخدم أزرار <b>السابق / الفهرس / التالي</b> بالأسفل للانتقال السلس بين شرائح الحصة.</small>
                </div>
              </div>
            </div>
          </section>

          <section class="c">
            <div class="pill"><b>${contentSlides.length}</b>محاور الحصة</div>
            <div class="seanceRoadmap">
              ${contentSlides.map((s, i) => `
                <button type="button" class="seanceRoadmapBtn" data-seance-go="${i + 1}">
                  <i>${i + 1}</i>
                  <span>${esc(s.title)}</span>
                  <span class="chevron">${ico('chevLeft', 15)}</span>
                </button>
              `).join('')}
            </div>
            <div style="margin-top:14px">
              <button type="button" class="ctaBtn" data-seance-go="1">
                <span>ابدأ الحصة</span>
                ${ico('chevLeft', 18)}
              </button>
            </div>
          </section>
        `;

        const slides = [{ title: 'مقدمة الحصة', isIntro: true, html: introSlideHtml }].concat(contentSlides);
        let savedPos = 0;
        try {
          const p = parseInt(localStorage.getItem('a1-s' + num + '-pos') || '0', 10);
          if (Number.isFinite(p) && p >= 0 && p < slides.length) savedPos = p;
        } catch (_) {}

        ui.seanceCache[num] = { num, title: metaTitle, meta: metaDate, slides, haveAudio };
        const route = parseRoute();
        if (route.name === 'seances' && route.num === num) {
          ui.seanceIdx = savedPos;
          ui.seanceSheetOpen = false;
          render();
        }
      })
      .catch(() => {
        ui.seanceLoadingNum = 0;
        ui.seanceError = 'تعذّر تحميل محتوى الحصة. تأكد من الاتصال ثم أعد المحاولة.';
        if (parseRoute().name === 'seances') render();
      });
  }

  function hydrateSeanceMemoryRows() {
    document.querySelectorAll('.seanceBody .seanceFavBtn[data-fav-toggle]').forEach((btn) => {
      const saved = isFav(btn.dataset.favToggle);
      btn.classList.toggle('saved', saved);
      btn.innerHTML = ico(saved ? 'starFill' : 'star', 14);
    });
    document.querySelectorAll('.seanceBody .seanceHookBtn[data-seance-hook]').forEach((btn) => {
      const fr = btn.dataset.hookFr || '';
      const hk = getHook(fr);
      const isEditing = ui.editingHookKey === btn.dataset.seanceHook;
      btn.classList.toggle('hasHook', !!hk.text || isEditing);
    });
    document.querySelectorAll('.seanceBody .seanceHookHost[data-hook-host]').forEach((host) => {
      const key = host.dataset.hookHost;
      const fr = host.dataset.hookFr || '';
      const hk = getHook(fr);
      const isEditing = ui.editingHookKey === key;
      let html = '';
      if (hk.text) {
        html += `<div class="seanceHookStrip">${ico('bulb', 13)}<span><strong>${hk.isPersonal ? 'رابطك: ' : 'رابط: '}</strong>${esc(hk.text)}</span></div>`;
      }
      if (isEditing) {
        const curPersonal = (state.hooks && state.hooks[normHookKey(fr)]) || '';
        html += `
          <div class="hookEditBox">
            <input type="text" class="hookInput" id="seanceHookInput" value="${esc(curPersonal)}" placeholder="اكتب تشبيه أو موقف يثبّت الجملة…">
            <button type="button" class="pillBtn accent" data-save-seance-hook="${esc(key)}" data-hook-fr="${esc(fr)}" style="min-height:34px">حفظ</button>
          </div>
        `;
      }
      host.innerHTML = html;
      host.style.display = html ? 'block' : 'none';
    });
  }

  function renderSeanceMemoryCard(num, curIdx) {
    const sMeta = MEMORY.seances && MEMORY.seances[num];
    const slideMeta = sMeta && sMeta.slides && sMeta.slides[curIdx];
    if (!slideMeta) return '';
    return `
      <section class="seanceMemoryCard">
        ${slideMeta.img ? `<div class="seanceMemBanner"><img src="${esc(slideMeta.img)}?v=28" alt="${esc(slideMeta.hookTitle || '')}"></div>` : ''}
        <div class="seanceMemBody">
          <div class="seanceMemHead">
            <span class="seanceMemPill">${ico('bulb', 14)}<span>${esc(slideMeta.hookTitle)}</span></span>
            <button type="button" class="seanceSprintChip" data-seance-mode="sprint">${ico('bolt', 13)}<span>تسميع الشريحة</span></button>
          </div>
          <p class="seanceMemText">${esc(slideMeta.hookText)}</p>
          ${Array.isArray(slideMeta.keys) && slideMeta.keys.length ? `
            <div class="seanceKeyGrid">
              ${slideMeta.keys.map((k) => `
                <button type="button" class="seanceKeyChip" data-speak-text="${esc(k.fr)}">
                  <strong lang="fr">${esc(k.fr)}</strong>
                  <span>${esc(k.ar)}</span>
                  ${k.cue ? `<em>${esc(k.cue)}</em>` : ''}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function goToSeanceSlide(num, idx) {
    const data = ui.seanceCache[num];
    if (!data) return;
    const max = data.slides.length - 1;
    const nextIdx = Math.max(0, Math.min(max, idx));
    stopAudio();
    ui.seanceIdx = nextIdx;
    ui.seanceMode = 'study';
    ui.editingHookKey = '';
    ui.seanceSheetOpen = false;
    try { localStorage.setItem('a1-s' + num + '-pos', String(nextIdx)); } catch (_) {}
    render();
    const sb = document.getElementById('seanceBodyScroll');
    if (sb) sb.scrollTop = 0;
  }

  function renderSeanceViewer(num) {
    loadSeancesIndex();
    loadSeanceContent(num);
    const data = ui.seanceCache[num];
    const item = ui.seances.find((x) => x.num === num);
    const metaTitle = (data && data.title) || (item && item.title) || ('الحصة ' + num);
    const metaDate = (data && data.meta) || (item && item.meta) || '';
    const isDone = !!getSeanceDoneMap()[String(num)];

    const curIdx = data ? Math.max(0, Math.min(data.slides.length - 1, ui.seanceIdx)) : 0;
    const total = data ? data.slides.length : 1;
    const curSlide = data ? data.slides[curIdx] : null;
    const pct = Math.round(((curIdx + 1) / total) * 100);
    const sMeta = MEMORY.seances && MEMORY.seances[num];
    const slideMeta = sMeta && sMeta.slides && sMeta.slides[curIdx];
    const theme = (slideMeta && slideMeta.theme) || (curIdx === 0 ? 'coral' : 'sky');
    const seanceFavCount = Object.values(state.favorites || {}).filter((f) => f.src === 'seance' && f.seanceNum === num).length;

    let innerContent = '';
    if (!data) {
      innerContent = `<div class="seanceIn"><section class="c" style="text-align:center;padding:28px 18px"><p style="font-weight:700">${esc(ui.seanceError || 'جاري تحميل الحصة…')}</p>${ui.seanceError ? `<button type="button" class="pillBtn accent" style="margin-top:12px" id="retrySeanceBtn">إعادة المحاولة</button>` : ''}</section></div>`;
    } else if (ui.seanceMode === 'sprint') {
      innerContent = `<div class="seanceIn" style="direction:rtl">${renderActiveRecallSprint({ mode: 'seance' })}</div>`;
    } else if (ui.seanceMode === 'favs') {
      const savedInSeance = Object.values(state.favorites || {}).filter((f) => f.src === 'seance' && f.seanceNum === num).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
      innerContent = `
        <div class="seanceIn animView" style="direction:rtl">
          ${savedInSeance.length === 0 ? `
            <section class="c" style="text-align:center;padding:26px 16px">
              <div style="color:var(--amber);margin-bottom:8px">${ico('star', 28)}</div>
              <h3 style="margin-bottom:6px">مفيش جمل محفوظة من الحصة ${num} لسه</h3>
              <p class="mut">اضغط على النجمة ★ جنب أي جملة في «الشرح والصوت» عشان تجمّع كلماتك الصعبة هنا وتتدرّب عليها في 3 دقايق.</p>
              <button type="button" class="pillBtn accent" style="margin-top:12px" data-seance-mode="study">العودة للشرح</button>
            </section>
          ` : `
            <button type="button" class="ctaBtn" style="margin-bottom:12px" id="seanceSavedSprintBtn">${ico('bolt', 18)}<span>تسميع سريع على ${savedInSeance.length} جملة محفوظة</span></button>
            <div class="favList">
              ${savedInSeance.map((it) => {
                const hk = getHook(it.fr);
                return `
                  <article class="favCard">
                    <div class="rowBetween">
                      <span class="favSrcTag">محفوظة${it.slideIdx ? ' · محور ' + it.slideIdx : ''}</span>
                      <div style="display:flex;gap:6px">
                        <button type="button" class="circleBtn" style="width:34px;height:34px" data-play-fav="${esc(it.key)}">${ico('play', 14, 'fill')}</button>
                        <button type="button" class="favStarBtn saved" ${favAttrs(it)}>${ico('starFill', 15)}</button>
                      </div>
                    </div>
                    <div class="favFr" lang="fr" data-play-fav="${esc(it.key)}">${frHtml(it.fr)}</div>
                    ${it.ar ? `<div class="favAr">${esc(it.ar)}</div>` : ''}
                    ${hk.text ? `<div class="seanceHookStrip">${ico('bulb', 13)}<span>${esc(hk.text)}</span></div>` : ''}
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    } else {
      const memHtml = curIdx >= 1 ? renderSeanceMemoryCard(num, curIdx) : '';
      innerContent = `<div class="seanceIn animView">${memHtml}${curSlide.html}</div>`;
    }

    const modeBarHtml = data ? `
      <div class="seanceModeBar">
        <button type="button" class="${ui.seanceMode === 'study' ? 'active' : ''}" data-seance-mode="study">الشرح والصوت</button>
        <button type="button" class="${ui.seanceMode === 'sprint' ? 'active' : ''}" data-seance-mode="sprint">${ico('bolt', 13)}<span>تسميع سريع</span></button>
        <button type="button" class="${ui.seanceMode === 'favs' ? 'active' : ''}" data-seance-mode="favs">${ico('starFill', 13)}<span>المفضلة (<b class="icoNum">${seanceFavCount}</b>)</span></button>
      </div>
    ` : '';

    const sheetHtml = (data && ui.seanceSheetOpen) ? `
      <div class="seanceSheet" id="seanceSheetBackdrop">
        <div class="seanceSheetCard" role="dialog" aria-modal="true" aria-label="فهرس الحصة">
          <div class="rowBetween" style="margin-bottom:10px">
            <strong>محتويات الحصة ${num}</strong>
            <button type="button" class="iconBtn" id="closeSeanceSheetBtn" aria-label="إغلاق">${ico('x', 16)}</button>
          </div>
          <div class="seanceSheetGrid">
            ${data.slides.map((s, i) => `
              <button type="button" class="seanceSheetBtn ${i === curIdx ? 'active' : ''}" data-seance-go="${i}">
                <i>${i === 0 ? '★' : i}</i>
                <span>${esc(s.title)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    ` : '';

    return `
      <div class="seanceShellWrap" data-seance-theme="${esc(theme)}">
        <header class="seanceTopbar">
          <a class="backGhost" href="#seances" aria-label="كل الحصص">${ico('chevRight', 20)}</a>
          <div class="seanceHeadText">
            <small>الحصة ${num}${metaDate ? ' · ' + esc(metaDate) : ''}</small>
            <strong>${esc(curSlide ? curSlide.title : metaTitle)}</strong>
          </div>
          <button type="button" class="seanceMiniPill" id="seanceSpeedBtn" title="تغيير سرعة النطق"><span class="icoNum">${ui.seanceRate || 1}×</span></button>
          <button type="button" class="seanceDoneIcon ${isDone ? 'done' : ''}" data-seance-toggle="${num}" aria-label="تحديد كمكتملة" title="${isDone ? 'تمت المذاكرة' : 'ذاكرتها'}">${ico('check', 16)}</button>
        </header>
        <div class="seanceProg"><i style="width:${pct}%"></i></div>
        ${modeBarHtml}
        <div class="seanceBody" id="seanceBodyScroll">${innerContent}</div>
        <footer class="seanceBotNav">
          <button type="button" id="seancePrevBtn" ${!data || curIdx === 0 ? 'disabled' : ''}>
            ${ico('chevRight', 18)}
            <span>السابق</span>
          </button>
          <button type="button" class="tocAct" id="seanceTocBtn" ${!data ? 'disabled' : ''}>
            ${ico('list', 18)}
            <span>الفهرس · <b class="icoNum">${curIdx + 1}/${total}</b></span>
          </button>
          <button type="button" id="seanceNextBtn" ${!data || curIdx >= total - 1 ? 'disabled' : ''}>
            ${ico('chevLeft', 18)}
            <span>التالي</span>
          </button>
        </footer>
        ${sheetHtml}
      </div>
    `;
  }

  let lastRoute = { name: '', uid: 0, stage: 0, dIdx: 0 };

  function render() {
    applyPrefs();
    const app = document.getElementById('app');
    const route = parseRoute();
    if (route.name !== 'unit') activeDialogueMeta = null;

    let animCls = '';
    const sameRoute = lastRoute.name === route.name
      && lastRoute.uid === (route.uid || 0)
      && lastRoute.dIdx === (route.dIdx || 0)
      && lastRoute.stage === (route.stage || 0);
    if (!sameRoute) {
      if (route.name === 'unit' && lastRoute.name === 'unit' && lastRoute.uid === route.uid && lastRoute.dIdx === (route.dIdx || 0)) {
        animCls = (route.stage || 0) > lastRoute.stage ? 'animNext' : 'animPrev';
      } else {
        animCls = 'animView';
      }
    }
    lastRoute = { name: route.name, uid: route.uid || 0, stage: route.stage || 0, dIdx: route.dIdx || 0 };

    const prevFocusEl = sameRoute ? app.querySelector('.focusScroll, .seanceBody') : null;
    const prevFocusScroll = prevFocusEl ? prevFocusEl.scrollTop : null;

    if (route.name === 'home') app.innerHTML = `<div class="${animCls}">${renderHome()}</div>`;
    else if (route.name === 'units') app.innerHTML = `<div class="${animCls}">${renderUnits()}</div>`;
    else if (route.name === 'unit') app.innerHTML = renderUnit(route.uid, route.stage, route.dIdx, animCls);
    else if (route.name === 'review') {
      if (route.openFavs) ui.reviewTab = 'favs';
      app.innerHTML = renderReview();
    } else if (route.name === 'verbs') app.innerHTML = `<div class="${animCls}">${renderVerbs(route.verbId)}</div>`;
    else if (route.name === 'seances') app.innerHTML = route.num ? renderSeanceViewer(route.num) : `<div class="${animCls}">${renderSeancesList()}</div>`;

    if (route.name === 'seances' && route.num && ui.seanceMode === 'study') {
      hydrateSeanceMemoryRows();
    }

    if (prevFocusScroll !== null) {
      const nextFocusEl = app.querySelector('.focusScroll, .seanceBody');
      if (nextFocusEl) nextFocusEl.scrollTop = prevFocusScroll;
    }
    updateAudioBarDom();
    updateChrome();
    syncModalChips();
  }

  function syncModalChips() {
    document.querySelectorAll('#paceChips [data-pace]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.pace) === state.pace);
    });
    document.querySelectorAll('#rateChips [data-rate]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.rate) === Number(state.prefs.rate));
    });
    document.querySelectorAll('#fontSizeChips [data-font-size]').forEach((b) => {
      b.classList.toggle('active', b.dataset.fontSize === (state.prefs.fontSize || 'md'));
    });
    const t = document.getElementById('modalPronToggle');
    if (t) {
      t.textContent = state.prefs.pronColors ? 'مفعّل ✓' : 'متوقف';
      t.classList.toggle('active', !!state.prefs.pronColors);
    }
  }

  async function toggleRecording() {
    if (ui.shadowRecording && mediaRecorder) {
      try { mediaRecorder.stop(); } catch (_) {}
      ui.shadowRecording = false;
      render();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      ui.shadowStatus = 'المتصفح لا يدعم تسجيل الميكروفون في هذا السياق.';
      render();
      return;
    }
    try {
      ui.shadowStatus = 'جاري طلب إذن الميكروفون…';
      render();
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) audioChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        if (ui.shadowUrl) { try { URL.revokeObjectURL(ui.shadowUrl); } catch (_) {} }
        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        ui.shadowUrl = URL.createObjectURL(blob);
        ui.shadowStatus = 'تم التسجيل! اسمع صوتك وقارن بالصوت الأصلي.';
        ui.shadowRecording = false;
        if (mediaStream) mediaStream.getTracks().forEach((tr) => tr.stop());
        render();
      };
      mediaRecorder.start();
      ui.shadowRecording = true;
      ui.shadowStatus = 'جاري التسجيل الآن… انطق الجملة ثم اضغط إيقاف.';
      render();
    } catch (err) {
      ui.shadowRecording = false;
      ui.shadowStatus = 'تعذّر الوصول للميكروفون (' + (err && err.name ? err.name : 'مرفوض') + ').';
      render();
    }
  }

  function showVideoModal(u, grp, vidSrc) {
    const body = document.getElementById('videoModalBody');
    if (!body) return;
    body.innerHTML = `
      <div class="rowBetween" style="margin-bottom:10px">
        <small class="mut">المجموعة ${grp + 1}: الوحدات ${grp * 5 + 1}–${grp * 5 + 5}</small>
        <label class="pillBtn fileLabel" style="min-height:34px">
          ${ico('upload', 14)}<span>${vidSrc ? 'تغيير MP4' : 'اختر MP4'}</span>
          <input type="file" id="groupVideoInput" data-group="${grp}" accept="video/*,.mp4" hidden>
        </label>
      </div>
      ${vidSrc ? `<video class="videoPlayer" controls playsinline src="${vidSrc}"></video>` : ''}
      <iframe class="ytFrame" loading="lazy" title="YouTube Dialogue Player"
        src="https://www.youtube-nocookie.com/embed/${esc(u.videoId)}?playsinline=1&rel=0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    `;
    const vm = document.getElementById('videoModal');
    if (vm) vm.hidden = false;
  }

  function gradeFillAt(act, st, idx) {
    if (!act.items[idx]) return;
    const userVal = normAns(st['val-' + idx] || '');
    st['ok-' + idx] = act.items[idx].answers.some((a) => normAns(a) === userVal);
    st['checked-' + idx] = true;
  }

  function checkFillItem(id, idx) {
    const route = parseRoute();
    const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
    if (!act || !act.items[idx]) return;
    const st = ui.quizState[id] || {};
    gradeFillAt(act, st, idx);
    ui.quizState[id] = st;
    render();
  }

  function checkFillAll(id) {
    const route = parseRoute();
    const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
    if (!act || !Array.isArray(act.items)) return;
    const st = ui.quizState[id] || {};
    act.items.forEach((_, idx) => gradeFillAt(act, st, idx));
    ui.quizState[id] = st;
    render();
  }

  document.addEventListener('click', (e) => {
    const t = e.target;

    const paceBtn = t.closest('[data-set-pace],[data-pace]');
    if (paceBtn) { state.pace = Number(paceBtn.dataset.setPace || paceBtn.dataset.pace); save(); render(); return; }

    const rateChip = t.closest('#rateChips [data-rate]');
    if (rateChip) { state.prefs.rate = Number(rateChip.dataset.rate); save(); syncModalChips(); return; }

    const fontChip = t.closest('#fontSizeChips [data-font-size]');
    if (fontChip) { state.prefs.fontSize = fontChip.dataset.fontSize; save(); syncModalChips(); return; }

    const seanceTog = t.closest('[data-seance-toggle]');
    if (seanceTog) {
      e.preventDefault();
      e.stopPropagation();
      toggleSeanceDone(seanceTog.dataset.seanceToggle);
      render();
      return;
    }

    const infoBtn = t.closest('.seanceInfoBtn');
    if (infoBtn) {
      e.preventDefault();
      e.stopPropagation();
      const rw = infoBtn.closest('.rw');
      if (rw) {
        const open = rw.classList.toggle('tipOpen');
        infoBtn.setAttribute('aria-expanded', String(open));
      }
      return;
    }

    const seanceGo = t.closest('[data-seance-go]');
    if (seanceGo) {
      const route = parseRoute();
      if (route.name === 'seances' && route.num) goToSeanceSlide(route.num, Number(seanceGo.dataset.seanceGo) || 0);
      return;
    }
    if (t.closest('#seancePrevBtn')) {
      const route = parseRoute();
      if (route.name === 'seances' && route.num) goToSeanceSlide(route.num, ui.seanceIdx - 1);
      return;
    }
    if (t.closest('#seanceNextBtn')) {
      const route = parseRoute();
      if (route.name === 'seances' && route.num) goToSeanceSlide(route.num, ui.seanceIdx + 1);
      return;
    }
    if (t.closest('#seanceTocBtn')) {
      ui.seanceSheetOpen = !ui.seanceSheetOpen;
      render();
      return;
    }
    if (t.closest('#closeSeanceSheetBtn') || t.id === 'seanceSheetBackdrop') {
      ui.seanceSheetOpen = false;
      render();
      return;
    }
    if (t.closest('#seanceSpeedBtn')) {
      ui.seanceRate = ui.seanceRate === 1 ? 0.7 : 1;
      render();
      return;
    }
    if (t.closest('#retrySeanceBtn')) {
      const route = parseRoute();
      if (route.name === 'seances' && route.num) {
        delete ui.seanceCache[route.num];
        ui.seanceError = '';
        render();
      }
      return;
    }
    const favTog = t.closest('[data-fav-toggle]');
    if (favTog) {
      e.preventDefault();
      e.stopPropagation();
      const obj = favItemFromDataset(favTog);
      if (obj && obj.fr) {
        toggleFavorite(obj);
        render();
      }
      return;
    }

    const playFavBtn = t.closest('[data-play-fav]');
    if (playFavBtn) {
      e.preventDefault();
      e.stopPropagation();
      const fv = state.favorites && state.favorites[playFavBtn.dataset.playFav];
      if (fv) playFavAudio(fv);
      return;
    }

    const seanceHookBtn = t.closest('[data-seance-hook]');
    if (seanceHookBtn) {
      e.preventDefault();
      e.stopPropagation();
      const k = seanceHookBtn.dataset.seanceHook;
      ui.editingHookKey = (ui.editingHookKey === k) ? '' : k;
      hydrateSeanceMemoryRows();
      const inp = document.getElementById('seanceHookInput');
      if (inp) inp.focus();
      return;
    }

    const saveSeanceHook = t.closest('[data-save-seance-hook]');
    if (saveSeanceHook) {
      e.preventDefault();
      e.stopPropagation();
      const inp = document.getElementById('seanceHookInput');
      setPersonalHook(saveSeanceHook.dataset.hookFr || '', inp ? inp.value : '');
      ui.editingHookKey = '';
      hydrateSeanceMemoryRows();
      return;
    }

    const favHookBtn = t.closest('[data-fav-hook-edit]');
    if (favHookBtn) {
      const k = favHookBtn.dataset.favHookEdit;
      ui.editingHookKey = (ui.editingHookKey === k) ? '' : k;
      render();
      const inp = document.getElementById('favHookInput');
      if (inp) inp.focus();
      return;
    }

    const saveFavHook = t.closest('[data-save-fav-hook]');
    if (saveFavHook) {
      const inp = document.getElementById('favHookInput');
      setPersonalHook(saveFavHook.dataset.hookFr || '', inp ? inp.value : '');
      ui.editingHookKey = '';
      render();
      return;
    }

    const revTabBtn = t.closest('[data-review-tab]');
    if (revTabBtn) {
      stopAudio();
      ui.reviewTab = revTabBtn.dataset.reviewTab;
      ui.editingHookKey = '';
      render();
      return;
    }

    const favFiltBtn = t.closest('[data-fav-filter]');
    if (favFiltBtn) {
      ui.favFilter = favFiltBtn.dataset.favFilter;
      render();
      return;
    }

    if (t.closest('#favSprintBtn') || t.closest('#seanceListFavSprintBtn')) {
      const list = t.closest('#seanceListFavSprintBtn')
        ? Object.values(state.favorites || {}).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))
        : filteredFavorites();
      if (list.length > 0) {
        startSprint(list, 'مراجعة المفضلة', 'review');
        if (parseRoute().name !== 'review') location.hash = '#review';
        else render();
      }
      return;
    }

    if (t.closest('#seanceSavedSprintBtn')) {
      const route = parseRoute();
      const list = Object.values(state.favorites || {}).filter((f) => f.src === 'seance' && f.seanceNum === route.num);
      if (list.length > 0) {
        startSprint(list, 'مفضلة الحصة ' + route.num, 'seance');
        render();
      }
      return;
    }

    const seanceModeBtn = t.closest('[data-seance-mode]');
    if (seanceModeBtn) {
      stopAudio();
      const mode = seanceModeBtn.dataset.seanceMode;
      const route = parseRoute();
      const num = route.num || 1;
      const data = ui.seanceCache[num];
      if (mode === 'sprint' && data) {
        const curIdx = Math.max(0, Math.min(data.slides.length - 1, ui.seanceIdx));
        const curSlide = data.slides[curIdx];
        const items = (curSlide && Array.isArray(curSlide.phrases) && curSlide.phrases.length)
          ? curSlide.phrases
          : data.slides.flatMap((s) => s.phrases || []);
        const label = (curSlide && curIdx > 0) ? ('محور ' + curIdx + ': ' + curSlide.title) : ('كامل الحصة ' + num);
        startSprint(items, label, 'seance');
      } else {
        ui.seanceMode = mode;
      }
      render();
      return;
    }

    if (t.closest('#sprintHintBtn')) { ui.sprintShowHint = true; render(); return; }

    if (t.closest('#sprintRevealBtn')) {
      ui.sprintFlipped = true;
      const cur = ui.sprintQueue && ui.sprintQueue[0];
      if (cur) playFavAudio(cur);
      render();
      return;
    }

    if (t.closest('#sprintPlayAudioBtn')) {
      const cur = ui.sprintQueue && ui.sprintQueue[0];
      if (cur) playFavAudio(cur);
      return;
    }

    if (t.closest('#editSprintHookBtn')) {
      ui.sprintHookEditing = !ui.sprintHookEditing;
      render();
      const inp = document.getElementById('sprintHookInput');
      if (inp) inp.focus();
      return;
    }

    if (t.closest('#saveSprintHookBtn')) {
      const cur = ui.sprintQueue && ui.sprintQueue[0];
      const inp = document.getElementById('sprintHookInput');
      if (cur && inp) setPersonalHook(cur.fr, inp.value);
      ui.sprintHookEditing = false;
      render();
      return;
    }

    const sprintRateBtn = t.closest('[data-sprint-rate]');
    if (sprintRateBtn) {
      stopAudio();
      const rating = sprintRateBtn.dataset.sprintRate;
      const cur = ui.sprintQueue.shift();
      if (cur) {
        ui.sprintStats[rating] = (ui.sprintStats[rating] || 0) + 1;
        if (rating === 'again') {
          const insertPos = Math.min(2, ui.sprintQueue.length);
          ui.sprintQueue.splice(insertPos, 0, cur);
        } else if (rating === 'slow' && !cur._slowRepeated) {
          cur._slowRepeated = true;
          ui.sprintQueue.push(cur);
        }
      }
      ui.sprintFlipped = false;
      ui.sprintShowHint = false;
      ui.sprintHookEditing = false;
      render();
      return;
    }

    if (t.closest('#sprintRestartBtn')) {
      const route = parseRoute();
      if (route.name === 'seances' && route.num && ui.seanceCache[route.num]) {
        const data = ui.seanceCache[route.num];
        const curSlide = data.slides[ui.seanceIdx];
        const items = (curSlide && Array.isArray(curSlide.phrases) && curSlide.phrases.length)
          ? curSlide.phrases
          : data.slides.flatMap((s) => s.phrases || []);
        startSprint(items, ui.sprintSource, 'seance');
      } else {
        startSprint(filteredFavorites(), ui.sprintSource || 'المفضلة', 'review');
      }
      render();
      return;
    }

    const sprintExitBtn = t.closest('[data-sprint-exit]');
    if (sprintExitBtn) {
      if (sprintExitBtn.dataset.sprintExit === 'seance') ui.seanceMode = 'study';
      else ui.reviewTab = 'favs';
      render();
      return;
    }

    const seanceRv = t.closest('.seanceBody .rv');
    if (seanceRv) {
      if (seanceRv.parentElement) seanceRv.parentElement.classList.add('open');
      return;
    }
    const seanceAudioEl = t.closest('.seanceBody [data-a], .seanceBody [data-seq]');
    if (seanceAudioEl) {
      e.preventDefault();
      playSeanceAudio(seanceAudioEl);
      return;
    }

    const filterBtn = t.closest('[data-filter]');
    if (filterBtn) { ui.filter = filterBtn.dataset.filter; render(); return; }

    const stageBtn = t.closest('[data-goto-stage]');
    if (stageBtn) {
      stopAudio();
      const route = parseRoute();
      const uid = route.uid || state.currentUnit;
      location.hash = '#unit/' + uid + '/' + stageBtn.dataset.gotoStage + '/' + (route.dIdx || 0);
      return;
    }

    const speakBtn = t.closest('[data-speak-text]');
    if (speakBtn) {
      e.stopPropagation();
      speak(speakBtn.dataset.speakText, Number(speakBtn.dataset.rate) || state.prefs.rate);
      return;
    }

    const playClipBtn = t.closest('[data-play-clip]');
    if (playClipBtn) {
      const [di, ti] = playClipBtn.dataset.playClip.split('-').map(Number);
      const route = parseRoute();
      const dlg = getDialogues(DATA.units[(route.uid || 1) - 1])[di];
      const turn = dlg && dlg.turns[ti];
      lastSyncedTurn = ti;
      ui.activeLineIdx = di + '-' + ti;
      document.querySelectorAll('.dlgLine').forEach((el) => {
        el.classList.toggle('activeLine', el.dataset.playClip === ui.activeLineIdx);
      });
      if (dlg && dlg.audio && turn && turn.clip) playNativeSegment(dlg.audio, turn.clip[0], turn.clip[1] + 0.12);
      return;
    }

    const pickDlg = t.closest('[data-pick-dlg]');
    if (pickDlg) {
      stopAudio();
      const route = parseRoute();
      const picked = Number(pickDlg.dataset.pickDlg) || 0;
      ui.dlgIdx = picked;
      ui.actCardIdx = 0;
      ui.activeLineIdx = -1;
      ui.showModelAnswer = false;
      location.hash = '#unit/' + (route.uid || 1) + '/0/' + picked;
      return;
    }

    if (t.closest('#toggleDlgArBtn')) {
      ui.dlgShowAr = !ui.dlgShowAr;
      render();
      return;
    }

    const saveSrsBtn = t.closest('[data-save-srs]');
    if (saveSrsBtn) {
      const k = saveSrsBtn.dataset.saveSrs;
      if (k && !state.srs[k]) rateSrs(k, 'good');
      render();
      return;
    }

    if (t.closest('#introPlayBtn')) {
      const route = parseRoute();
      const u = DATA.units[(route.uid || 1) - 1];
      const dlgs = getDialogues(u);
      const dIdx = Math.min(dlgs.length - 1, route.dIdx || ui.dlgIdx || 0);
      const dlg = dlgs[dIdx];
      if (dlg && dlg.audio) {
        if (nativeAudio && !nativeAudio.paused && nativeClipEnd === null) {
          nativeAudio.pause();
          updateAudioBarDom();
          return;
        }
        const rng = getDialogueRange(dlg);
        const cur = nativeAudio ? nativeAudio.currentTime : 0;
        const startAt = (cur >= rng.startSec && cur < rng.endSec - 0.3 && nativeAudioSrc && nativeAudioSrc.endsWith(dlg.audio.replace('./', '')))
          ? cur
          : rng.startSec;
        playNativeSegment(dlg.audio, startAt, null);
      }
      return;
    }

    if (t.closest('#reviewPlayBtn')) {
      const item = cardByKey(ui.reviewQueue[0]);
      if (item) {
        if (item.audio && item.clip) playNativeSegment(item.audio, item.clip[0], item.clip[1]);
        else speak(item.fr, nativeAudioRate);
      }
      return;
    }

    if (t.closest('#dockSpeedBtn')) {
      nativeAudioRate = nativeAudioRate === 1 ? 0.75 : 1;
      if (nativeAudio) nativeAudio.playbackRate = nativeAudioRate;
      const btn = document.getElementById('dockSpeedBtn');
      if (btn) btn.innerHTML = `<span class="icoNum">${nativeAudioRate}×</span>`;
      return;
    }

    if (t.closest('#openVideoBtn')) {
      const route = parseRoute();
      const u = DATA.units[(route.uid || 1) - 1];
      const grp = u.group;
      if (ui.videoUrls[grp]) { showVideoModal(u, grp, ui.videoUrls[grp]); }
      else {
        videoStore(grp, null).then((f) => {
          if (f) ui.videoUrls[grp] = URL.createObjectURL(f);
          showVideoModal(u, grp, ui.videoUrls[grp] || '');
        }).catch(() => showVideoModal(u, grp, ''));
      }
      return;
    }

    if (t.closest('#closeVideoBtn') || t.id === 'videoModal') {
      const vm = document.getElementById('videoModal');
      if (vm) vm.hidden = true;
      const vb = document.getElementById('videoModalBody');
      if (vb) vb.innerHTML = '';
      return;
    }

    if (t.closest('#shadowRecordBtn')) { toggleRecording(); return; }

    // Verbs tab interactions
    const vView = t.closest('[data-verbs-view]');
    if (vView) { ui.verbsView = vView.dataset.verbsView; ui.verbDrillPicked = null; render(); return; }
    const vCat = t.closest('[data-verb-cat]');
    if (vCat) { ui.verbsCat = vCat.dataset.verbCat; ui.verbDrillIdx = 0; ui.verbDrillPicked = null; render(); return; }
    const vOpt = t.closest('[data-verb-opt]');
    if (vOpt) {
      const opt = vOpt.dataset.verbOpt, ans = vOpt.dataset.verbAns, key = vOpt.dataset.verbKey;
      if (typeof ui.verbDrillPicked === 'string') return;
      ui.verbDrillPicked = opt;
      ui.verbDrillTotal += 1;
      if (opt === ans) {
        ui.verbDrillScore += 1;
        state.verbMastery[key] = true;
        save();
      }
      render();
      return;
    }
    if (t.closest('#prevVerbDrillBtn')) { ui.verbDrillIdx = Math.max(0, ui.verbDrillIdx - 1); ui.verbDrillPicked = null; render(); return; }
    if (t.closest('#nextVerbDrillBtn')) { ui.verbDrillIdx += 1; ui.verbDrillPicked = null; render(); return; }

    // Exercises navigation & grading
    if (t.closest('#toggleActArBtn')) { ui.showCardAr = !ui.showCardAr; render(); return; }
    const scrollChip = t.closest('[data-scroll-act]');
    if (scrollChip) {
      const targetEl = document.getElementById(scrollChip.dataset.scrollAct);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const tfBtn = t.closest('[data-tf]');
    if (tfBtn) {
      const id = tfBtn.dataset.tf, idx = Number(tfBtn.dataset.idx), val = tfBtn.dataset.val === 'true';
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      const st = ui.quizState[id] || {};
      st['sel-' + idx] = val;
      st['ok-' + idx] = act ? val === act.items[idx].answer : false;
      ui.quizState[id] = st;
      render();
      return;
    }

    const fillChkAll = t.closest('[data-fill-check-all]');
    if (fillChkAll) {
      checkFillAll(fillChkAll.dataset.fillCheckAll);
      return;
    }

    const fillRevAll = t.closest('[data-fill-reveal-all]');
    if (fillRevAll) {
      const id = fillRevAll.dataset.fillRevealAll;
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      if (act && Array.isArray(act.items)) {
        const st = ui.quizState[id] || {};
        const anyRevealed = act.items.some((_, i) => !!st['revealed-' + i]);
        act.items.forEach((_, i) => { st['revealed-' + i] = !anyRevealed; });
        ui.quizState[id] = st;
        render();
      }
      return;
    }

    const fillChk = t.closest('[data-fill-check-one]');
    if (fillChk) {
      checkFillItem(fillChk.dataset.fillCheckOne, Number(fillChk.dataset.idx));
      return;
    }

    const fillRev = t.closest('[data-fill-reveal]');
    if (fillRev) {
      const id = fillRev.dataset.fillReveal;
      const idx = Number(fillRev.dataset.idx);
      const st = ui.quizState[id] || {};
      const key = Number.isFinite(idx) ? ('revealed-' + idx) : 'revealed';
      st[key] = !st[key];
      ui.quizState[id] = st;
      render();
      return;
    }

    const mcqSub = t.closest('[data-mcq-sub]');
    if (mcqSub) {
      const id = mcqSub.dataset.mcqSub, idx = Number(mcqSub.dataset.idx), opt = mcqSub.dataset.opt;
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      const st = ui.quizState[id] || {};
      st['sel-' + idx] = opt;
      st['ok-' + idx] = act ? opt === act.items[idx].answer : false;
      ui.quizState[id] = st;
      render();
      return;
    }

    const multiTog = t.closest('[data-multi-toggle]');
    if (multiTog) {
      const id = multiTog.dataset.multiToggle, opt = multiTog.dataset.opt;
      const st = ui.quizState[id] || { selected: [] };
      const sel = st.selected || [];
      st.selected = sel.includes(opt) ? sel.filter((x) => x !== opt) : sel.concat(opt);
      st.checked = false;
      ui.quizState[id] = st;
      render();
      return;
    }

    const multiChk = t.closest('[data-multi-check]');
    if (multiChk) {
      const id = multiChk.dataset.multiCheck;
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      const st = ui.quizState[id] || { selected: [] };
      if (act) {
        st.checked = true;
        st.ok = (st.selected || []).slice().sort().join('|') === act.answers.slice().sort().join('|');
        ui.quizState[id] = st;
        render();
      }
      return;
    }

    const mcqBtn = t.closest('[data-mcq]');
    if (mcqBtn) {
      const route = parseRoute(), uid = route.uid || 1, idx = Number(mcqBtn.dataset.mcq), opt = mcqBtn.dataset.opt;
      const ex = DATA.units[uid - 1].exercises[idx];
      ui.quizState[uid + '-' + idx] = { selected: opt, checked: true, ok: opt === ex.answer };
      render();
      return;
    }

    const addChip = t.closest('[data-order-add]');
    if (addChip) {
      const route = parseRoute(), uid = route.uid || 1, idx = Number(addChip.dataset.orderAdd), ti = Number(addChip.dataset.ti);
      const k = uid + '-' + idx;
      const st = ui.quizState[k] || { indices: [], checked: false, ok: false };
      st.indices = st.indices.concat(ti); st.checked = false;
      ui.quizState[k] = st; render(); return;
    }

    const remChip = t.closest('[data-order-remove]');
    if (remChip) {
      const route = parseRoute(), uid = route.uid || 1, idx = Number(remChip.dataset.orderRemove), pos = Number(remChip.dataset.pos);
      const k = uid + '-' + idx;
      const st = ui.quizState[k] || { indices: [] };
      st.indices = st.indices.filter((_, p) => p !== pos); st.checked = false;
      ui.quizState[k] = st; render(); return;
    }

    const chkOrder = t.closest('[data-order-check]');
    if (chkOrder) {
      const route = parseRoute(), uid = route.uid || 1, idx = Number(chkOrder.dataset.orderCheck);
      const ex = DATA.units[uid - 1].exercises[idx];
      const k = uid + '-' + idx;
      const st = ui.quizState[k] || { indices: [] };
      st.checked = true; st.ok = st.indices.map((i) => ex.tokens[i]).join(' ') === ex.answer.join(' ');
      ui.quizState[k] = st; render(); return;
    }

    const rstOrder = t.closest('[data-order-reset]');
    if (rstOrder) {
      const route = parseRoute(), uid = route.uid || 1;
      ui.quizState[uid + '-' + rstOrder.dataset.orderReset] = { indices: [], checked: false, ok: false };
      render(); return;
    }

    const actOrdAdd = t.closest('[data-act-order-add]');
    if (actOrdAdd) {
      const id = actOrdAdd.dataset.actOrderAdd, ti = Number(actOrdAdd.dataset.ti);
      const st = ui.quizState[id] || { indices: [], checked: false, ok: false };
      st.indices = (st.indices || []).concat(ti); st.checked = false;
      ui.quizState[id] = st; render(); return;
    }

    const actOrdRem = t.closest('[data-act-order-remove]');
    if (actOrdRem) {
      const id = actOrdRem.dataset.actOrderRemove, pos = Number(actOrdRem.dataset.pos);
      const st = ui.quizState[id] || { indices: [] };
      st.indices = (st.indices || []).filter((_, p) => p !== pos); st.checked = false;
      ui.quizState[id] = st; render(); return;
    }

    const actOrdChk = t.closest('[data-act-order-check]');
    if (actOrdChk) {
      const id = actOrdChk.dataset.actOrderCheck, route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      const st = ui.quizState[id] || { indices: [] };
      if (act) {
        st.checked = true; st.ok = (st.indices || []).map((i) => act.tokens[i]).join('|') === act.answer.join('|');
        ui.quizState[id] = st; render();
      }
      return;
    }

    const actOrdRst = t.closest('[data-act-order-reset]');
    if (actOrdRst) { ui.quizState[actOrdRst.dataset.actOrderReset] = { indices: [], checked: false, ok: false }; render(); return; }

    const accentKey = t.closest('[data-insert-char]');
    if (accentKey) {
      const cardEl = accentKey.closest('.actCard');
      const targetInput = (lastFocusedInput && document.body.contains(lastFocusedInput) && (!cardEl || cardEl.contains(lastFocusedInput)))
        ? lastFocusedInput
        : (cardEl ? cardEl.querySelector('.fillInput') : null) || document.querySelector('.fillInput, #missionInput');
      if (targetInput) {
        const ch = accentKey.dataset.insertChar;
        const pos = targetInput.selectionStart ?? targetInput.value.length;
        const val = targetInput.value;
        targetInput.value = val.slice(0, pos) + ch + val.slice(pos);
        lastFocusedInput = targetInput;
        targetInput.dispatchEvent(new Event('input', { bubbles: true }));
        targetInput.focus();
        targetInput.setSelectionRange(pos + ch.length, pos + ch.length);
      }
      return;
    }

    if (t.closest('#toggleModelBtn')) { ui.showModelAnswer = !ui.showModelAnswer; render(); return; }

    if (t.closest('#prevStageBtn')) {
      stopAudio();
      const route = parseRoute();
      if (route.stage > 0) location.hash = '#unit/' + route.uid + '/' + (route.stage - 1) + '/' + (route.dIdx || 0);
      return;
    }

    if (t.closest('#nextStageBtn')) {
      stopAudio();
      const route = parseRoute();
      ui.actCardIdx = 0;
      location.hash = '#unit/' + route.uid + '/' + Math.min(STAGES.length - 1, route.stage + 1) + '/' + (route.dIdx || 0);
      return;
    }

    const nextLessonBtn = t.closest('#nextLessonBtn');
    if (nextLessonBtn) {
      stopAudio();
      const route = parseRoute();
      const uid = route.uid || 1;
      const u = DATA.units[uid - 1];
      const curD = route.dIdx || 0;
      const nextD = Number(nextLessonBtn.dataset.nextDlg) || (curD + 1);
      if (u.fullBook) {
        const curDlg = getDialogues(u)[curD];
        if (curDlg) {
          curDlg.turns.forEach((_, ti) => {
            const dk = uid + '.d' + curD + '.t' + ti;
            if (!state.srs[dk]) state.srs[dk] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
          });
        }
        (u.manieres || []).forEach((m, mi) => {
          if (m.dlgIdx === undefined || m.dlgIdx === curD) {
            const mk = uid + '.m' + mi;
            if (!state.srs[mk]) state.srs[mk] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
          }
        });
      }
      ui.actCardIdx = 0; ui.showModelAnswer = false;
      save();
      location.hash = '#unit/' + uid + '/0/' + nextD;
      return;
    }

    if (t.closest('#completeUnitBtn')) {
      stopAudio();
      const route = parseRoute();
      const uid = route.uid || 1;
      const u = DATA.units[uid - 1];
      const { cards } = flattenActivities(uid, u, route.dIdx || 0);
      const score = calcTotalScore(uid, cards);
      state.completedUnits[uid] = { completedAt: Date.now(), bestScore: score.ok, totalQuestions: score.total };
      if (u.fullBook) {
        getDialogues(u).forEach((d, di) => {
          d.turns.forEach((_, ti) => {
            const dk = uid + '.d' + di + '.t' + ti;
            if (!state.srs[dk]) state.srs[dk] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
          });
        });
        (u.manieres || []).forEach((_, mi) => {
          const mk = uid + '.m' + mi;
          if (!state.srs[mk]) state.srs[mk] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
        });
      } else {
        u.cards.forEach((_, ci) => {
          const ck = uid + '.' + ci;
          if (!state.srs[ck]) state.srs[ck] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
        });
      }
      touchStreak(uid);
      const nextId = uid < 40 ? uid + 1 : 1;
      state.currentUnit = nextId;
      state.currentStage = 0;
      ui.actCardIdx = 0; ui.dlgIdx = 0; ui.dlgCardIdx = 0; ui.showModelAnswer = false;
      save();
      location.hash = uid < 40 ? '#unit/' + nextId + '/0/0' : '#home';
      return;
    }

    if (t.closest('#reviewFlashCard')) { ui.reviewFlipped = !ui.reviewFlipped; render(); return; }

    const revGrade = t.closest('[data-review-grade]');
    if (revGrade) {
      stopAudio();
      const grade = revGrade.dataset.reviewGrade;
      const curKey = ui.reviewQueue.shift();
      if (curKey) {
        rateSrs(curKey, grade);
        if (grade === 'again') ui.reviewQueue.push(curKey);
      }
      if (ui.reviewQueue.length === 0) ui.reviewSessionDone = true;
      ui.reviewFlipped = false; ui.shadowStatus = ''; render(); return;
    }

    if (t.closest('#restartReviewBtn')) {
      ui.reviewSessionDone = false;
      ui.reviewFlipped = false;
      ui.shadowStatus = '';
      render();
      return;
    }

    if (t.closest('#pronToggleBtn') || t.closest('#modalPronToggle') || t.closest('#focusPronBtn')) {
      state.prefs.pronColors = !state.prefs.pronColors;
      save(); render(); return;
    }

    if (t.closest('#settingsBtn')) { document.getElementById('settingsModal').hidden = false; syncModalChips(); return; }
    if (t.closest('#closeSettingsBtn') || t.id === 'settingsModal') { document.getElementById('settingsModal').hidden = true; return; }

    if (t.closest('#exportBtn')) {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pas-de-sousi-comm-a1-backup.json';
      a.click();
      return;
    }

    if (t.closest('#resetProgressBtn')) {
      if (confirm('هل أنت متأكد من تصفير كل التقدم والمراجعات؟')) {
        state = defaultState(); ui.quizState = {}; ui.reviewQueue = [];
        save(); document.getElementById('settingsModal').hidden = true; location.hash = '#home'; render();
      }
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'nativeScrub' && nativeAudio) {
      nativeClipEnd = null;
      const startSec = activeDialogueMeta ? activeDialogueMeta.startSec : 0;
      nativeAudio.currentTime = startSec + (Number(e.target.value) || 0);
      updateAudioBarDom();
      syncChatToAudio(true);
    }
    if (e.target.id === 'unitSearch') {
      ui.search = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const el = document.getElementById('unitSearch');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    }
    if (e.target.id === 'favSearch') {
      ui.favSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const el = document.getElementById('favSearch');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    }
    if (e.target.id === 'missionInput') {
      lastFocusedInput = e.target;
      const route = parseRoute();
      state.missionNotes[route.uid || 1] = e.target.value;
      save();
    }
    if (e.target.dataset && e.target.dataset.fillId) {
      lastFocusedInput = e.target;
      const id = e.target.dataset.fillId, idx = e.target.dataset.idx;
      const st = ui.quizState[id] || {};
      st['val-' + idx] = e.target.value;
      st['checked-' + idx] = false;
      ui.quizState[id] = st;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target && e.target.dataset && e.target.dataset.fillId) {
      e.preventDefault();
      const id = e.target.dataset.fillId;
      const idx = Number(e.target.dataset.idx);
      const nextSel = `.fillInput[data-fill-id="${CSS && CSS.escape ? CSS.escape(id) : id}"][data-idx="${idx + 1}"]`;
      if (document.querySelector(nextSel)) {
        checkFillItem(id, idx);
        const nxt = document.querySelector(nextSel);
        if (nxt) { nxt.focus(); lastFocusedInput = nxt; }
      } else {
        checkFillAll(id);
      }
      return;
    }
    const route = parseRoute();
    if (route.name === 'seances' && route.num && !e.target?.matches?.('input, textarea')) {
      if (e.key === 'ArrowLeft') goToSeanceSlide(route.num, ui.seanceIdx + 1);
      else if (e.key === 'ArrowRight') goToSeanceSlide(route.num, ui.seanceIdx - 1);
    }
  });

  document.addEventListener('focusin', (e) => {
    if (e.target && (e.target.classList?.contains('fillInput') || e.target.id === 'missionInput')) {
      lastFocusedInput = e.target;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'groupVideoInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const grp = Number(e.target.dataset.group);
      const refreshModal = () => {
        const route = parseRoute();
        const u = DATA.units[(route.uid || 1) - 1];
        showVideoModal(u, grp, ui.videoUrls[grp] || '');
      };
      videoStore(grp, file).then(() => {
        if (ui.videoUrls[grp]) { try { URL.revokeObjectURL(ui.videoUrls[grp]); } catch (_) {} }
        ui.videoUrls[grp] = URL.createObjectURL(file);
        refreshModal();
      }).catch(() => { ui.videoUrls[grp] = URL.createObjectURL(file); refreshModal(); });
    }
    if (e.target.id === 'importInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      file.text().then((txt) => {
        const parsed = JSON.parse(txt);
        if (parsed && typeof parsed === 'object' && parsed.completedUnits) {
          state = Object.assign(defaultState(), parsed);
          save(); document.getElementById('settingsModal').hidden = true; render();
        }
      }).catch(() => alert('ملف غير صالح.'));
    }
  });

  window.addEventListener('hashchange', () => {
    stopAudio();
    const route = parseRoute();
    ui.actCardIdx = 0; ui.dlgIdx = route.dIdx || 0; ui.dlgCardIdx = 0; ui.activeLineIdx = -1;
    ui.showModelAnswer = false;
    ui.reviewSessionDone = false;
    ui.shadowStatus = ''; ui.cardGradeToast = ''; ui.dlgView = 'full';
    ui.seanceSheetOpen = false;
    ui.seanceMode = 'study';
    ui.editingHookKey = '';
    if (route.name === 'review' && !route.openFavs && ui.reviewTab === 'sprint') ui.reviewTab = 'srs';
    render();
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  }

  render();
})();
