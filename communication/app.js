'use strict';

(function () {
  const DATA = window.COMM_DATA;
  const PRON = window.COMM_PRON;
  const STORAGE_KEY = 'sousi_comm_a1_v2';
  const SRS_DAYS = [0, 1, 3, 7, 16, 35, 80];
  const STAGES = ['الحوار', 'الجمل', 'الشرح', 'الترديد', 'التمارين'];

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
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>'
  };
  function ico(name, size = 18, cls = '') {
    return `<svg class="ico${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function defaultState() {
    return {
      pace: 20,
      currentUnit: 1,
      currentStage: 0,
      completedUnits: {},
      srs: {},
      streak: { count: 0, lastDate: '' },
      dailyDone: {},
      prefs: { pronColors: true, rate: 1, autoShowAr: true },
      missionNotes: {},
      unitTimes: {}
    };
  }

  let state = loadState();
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
        base.unitTimes = raw.unitTimes || {};
      }
    } catch (_) {}
    return base;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    updateChrome();
  }

  let ui = {
    search: '',
    filter: 'all',
    dlgIdx: 0,
    dlgTurnIdx: 0,
    dlgView: 'cards', // 'cards' | 'chat'
    dlgShowAr: true,
    blindListen: false,
    dialogueArOpen: {},
    dialoguePlaying: false,
    dialogueTurn: -1,
    cardIdx: 0,
    cardFlipped: false,
    studyTab: 'manieres', // 'manieres' | 'grammar' | 'vocab'
    actCardIdx: 0,
    showCardAr: true,
    quizState: {},
    showModelAnswer: false,
    reviewQueue: [],
    reviewFlipped: false,
    shadowIdx: 0,
    shadowStatus: '',
    shadowRecording: false,
    shadowUrl: '',
    videoUrls: {},
    videoChecked: {},
    videoRate: 1,
    abA: null,
    abB: null,
    videoNote: '',
    bookUrl: '',
    bookPage: 8,
    bookStatus: ''
  };

  // Persistent native MP3 player singleton so UI re-renders never interrupt audio
  const nativeAudio = typeof Audio !== 'undefined' ? new Audio() : null;
  let nativeAudioSrc = '';
  let nativeAudioRate = 1;

  if (nativeAudio) {
    nativeAudio.addEventListener('timeupdate', updateAudioBarDom);
    nativeAudio.addEventListener('loadedmetadata', updateAudioBarDom);
    nativeAudio.addEventListener('play', updateAudioBarDom);
    nativeAudio.addEventListener('pause', updateAudioBarDom);
    nativeAudio.addEventListener('ended', updateAudioBarDom);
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

  function updateAudioBarDom() {
    if (!nativeAudio) return;
    const btn = document.getElementById('nativePlayBtn');
    const timeEl = document.getElementById('nativeTimeEl');
    const scrub = document.getElementById('nativeScrub');
    const stateStr = nativeAudio.paused ? 'paused' : 'playing';
    if (btn && btn.dataset.state !== stateStr) {
      btn.dataset.state = stateStr;
      btn.innerHTML = nativeAudio.paused ? ico('play', 16, 'fill') : ico('pause', 16, 'fill');
    }
    if (timeEl) timeEl.textContent = fmtTime(nativeAudio.currentTime) + ' / ' + fmtTime(nativeAudio.duration || 0);
    if (scrub && nativeAudio.duration) {
      scrub.max = String(Math.ceil(nativeAudio.duration));
      scrub.value = String(Math.floor(nativeAudio.currentTime));
    }
  }

  let mediaRecorder = null;
  let audioChunks = [];
  let mediaStream = null;
  let speechSession = 0;
  let lastFocusedInput = null;

  function stopAudio() {
    speechSession++;
    ui.dialoguePlaying = false;
    ui.dialogueTurn = -1;
    if (typeof speechSynthesis !== 'undefined') {
      try { speechSynthesis.cancel(); } catch (_) {}
    }
    if (nativeAudio && !nativeAudio.paused) {
      try { nativeAudio.pause(); } catch (_) {}
    }
  }

  function speak(text, rateOverride, onEnd) {
    if (typeof speechSynthesis === 'undefined') {
      if (onEnd) onEnd();
      return;
    }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR';
      u.rate = rateOverride || state.prefs.rate || 1;
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      const frVoice = voices.find((v) => /^fr/i.test(v.lang));
      if (frVoice) u.voice = frVoice;
      if (onEnd) {
        u.onend = onEnd;
        u.onerror = onEnd;
      }
      speechSynthesis.speak(u);
    } catch (_) {
      if (onEnd) onEnd();
    }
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

  function playDialogueSequence(unit, dIdx) {
    const targetKey = String(dIdx || 0);
    if (ui.dialoguePlaying && ui.dialoguePlaying === targetKey) {
      stopAudio();
      render();
      return;
    }
    stopAudio();
    const list = getDialogues(unit)[Number(dIdx) || 0]?.turns || [];
    const token = ++speechSession;
    ui.dialoguePlaying = targetKey;
    let i = 0;
    function nextTurn() {
      if (token !== speechSession) return;
      if (i >= list.length) {
        ui.dialoguePlaying = false;
        ui.dialogueTurn = -1;
        render();
        return;
      }
      ui.dialogueTurn = targetKey + '-' + i;
      render();
      const line = list[i].fr;
      i++;
      speak(line, state.prefs.rate, () => {
        if (token === speechSession) setTimeout(nextTurn, 350);
      });
    }
    nextTurn();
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
    const [uStr, iStr] = cardKey.split('.');
    const u = DATA.units[Number(uStr) - 1];
    if (!u) return null;
    const pair = u.cards[Number(iStr)];
    if (!pair) return null;
    return { key: cardKey, unit: u, fr: pair[0], ar: pair[1], meta: state.srs[cardKey] || { level: 0 } };
  }

  function dailyUnitGoal() {
    return Math.max(1, Math.ceil(40 / (state.pace || 20)));
  }

  function nextPendingUnit() {
    for (let i = 1; i <= 40; i++) {
      if (!state.completedUnits[i]) return i;
    }
    return state.currentUnit || 1;
  }

  function parseRoute() {
    const hash = location.hash.slice(1) || 'home';
    const parts = hash.split('/');
    const route = parts[0];
    if (route === 'unit') {
      const uid = Math.min(40, Math.max(1, Number(parts[1]) || state.currentUnit || 1));
      const stage = Math.min(4, Math.max(0, Number(parts[2]) || 0));
      return { name: 'unit', uid, stage };
    }
    if (route === 'book') {
      return { name: 'book', page: Number(parts[1]) || ui.bookPage || 8 };
    }
    if (['home', 'units', 'review'].includes(route)) return { name: route };
    return { name: 'home' };
  }

  function updateChrome() {
    const route = parseRoute();
    document.body.classList.toggle('focus', route.name === 'unit');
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
    const doneCount = Object.keys(state.completedUnits).length;
    const goal = dailyUnitGoal();
    const todayRec = state.dailyDone[todayStr()] || { units: [], cards: 0 };
    const todayUnits = todayRec.units.length;
    const pct = Math.min(100, Math.round((todayUnits / goal) * 100));
    const arc = Math.round((pct / 100) * 360);
    const activeUnitId = state.completedUnits[state.currentUnit] ? nextPendingUnit() : state.currentUnit;
    const u = DATA.units[activeUnitId - 1];
    const remaining = Math.max(0, 40 - doneCount);
    const estDays = Math.ceil(remaining / goal);
    const due = dueCards().length;

    return `
      <section class="heroCard">
        <div class="ringWrap">
          <div class="ring" style="--arc:${arc}deg">
            <div class="ringInner">
              <strong>${todayUnits}/${goal}</strong>
              <small>هدف اليوم</small>
            </div>
          </div>
          <div>
            <small class="mut">خطة ${state.pace} يومًا · الكروت السريعة</small>
            <h1>أهلاً بك في مسار A1</h1>
            <small class="mut">${remaining === 0 ? 'أتممت الـ 40 وحدة بالكامل!' : 'متبقي ' + remaining + ' وحدة (≈ ' + estDays + ' يوم)'}</small>
          </div>
        </div>

        <div class="metricStrip">
          <div><strong>${doneCount}/40</strong><span>وحدة منجزة</span></div>
          <div><strong>${Object.keys(state.srs).length}</strong><span>جملة محفوظة</span></div>
          <div><strong>${due}</strong><span>مراجعة الآن</span></div>
        </div>

        <a class="ctaBtn" href="#unit/${u.id}/0">
          ${doneCount === 0 ? 'ابدأ الوحدة 1 الآن' : 'تابع الوحدة ' + u.id + ': ' + esc(u.ar)}
        </a>
      </section>

      <section class="surface">
        <div class="rowBetween" style="margin-bottom:10px">
          <h2>وتيرة الإنجاز</h2>
          <small class="mut">${goal} وحدات / يوم</small>
        </div>
        <div class="iosSeg">
          ${[10, 20, 40].map((p) => `<button type="button" class="${state.pace === p ? 'active' : ''}" data-set-pace="${p}">${p} يوم</button>`).join('')}
        </div>
      </section>

      <div class="iosList">
        <a class="iosRow" href="#units">
          <div class="iosRowIcon blue">${ico('layers', 18)}</div>
          <div class="iosRowText">
            <strong>خريطة الكتاب (40 وحدة)</strong>
            <small>${Math.round((doneCount / 40) * 100)}% مكتمل · الوحدات 1–5 حرفية بالصوت الأصلي</small>
          </div>
          <span class="chevron">${ico('chevLeft', 16)}</span>
        </a>
        <a class="iosRow" href="#review">
          <div class="iosRowIcon violet">${ico('zap', 18)}</div>
          <div class="iosRowText">
            <strong>مراجعة الكروت (SRS)</strong>
            <small>${due > 0 ? 'لديك ' + due + ' بطاقة مستحقة للتثبيت' : 'جلسة مراجعة حرة سريعة'}</small>
          </div>
          <span class="chevron">${ico('chevLeft', 16)}</span>
        </a>
        <a class="iosRow" href="#book">
          <div class="iosRowIcon mint">${ico('book', 18)}</div>
          <div class="iosRowText">
            <strong>صفحات الكتاب الأصلية (PDF)</strong>
            <small>اربط ملف الكتاب مرة واحدة للانتقال السريع لأي صفحة</small>
          </div>
          <span class="chevron">${ico('chevLeft', 16)}</span>
        </a>
      </div>

      <div class="legend">
        <span><b class="sl">أحمر</b> = حرف صامت</span>
        <span><b class="na">أزرق</b> = صوت أنفي</span>
      </div>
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
            return `
              <a class="iosRow ${done ? 'done' : ''}" href="#unit/${u.id}/0">
                <div class="iosRowIcon">${done ? ico('check', 16) : u.id}</div>
                <div class="iosRowText">
                  <strong>${esc(u.ar)}</strong>
                  <small lang="fr">${esc(u.fr)} · ص ${u.bookPages || u.page}</small>
                </div>
                ${u.fullBook ? '<span class="fullDot" title="الكتاب كامل بالصوت الأصلي"></span>' : ''}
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

  function flattenActivities(uid, u) {
    const cards = [];
    const jumps = [];
    if (u.fullBook && Array.isArray(u.activities)) {
      u.activities.forEach((act) => {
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
    if (act.type === 'fill') return !!(st.checked && st['ok-' + card.itemIdx]);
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

  function renderUnit(uid, stage) {
    const u = DATA.units[uid - 1];
    state.currentUnit = uid;
    state.currentStage = stage;
    save();

    const headerHtml = `
      <div class="studyHead">
        <a class="backCircle" href="#units" aria-label="رجوع للوحدات">${ico('chevRight', 18)}</a>
        <div class="studyHeadText">
          <small>الوحدة ${u.id} · ص ${u.bookPages || u.page}</small>
          <h1>${esc(u.ar)}</h1>
        </div>
        <button type="button" class="iconBtn" id="focusPronBtn" aria-pressed="${!!state.prefs.pronColors}" title="تلوين النطق">Aa</button>
        <a class="iconBtn" href="#book/${u.page}" title="فتح صفحة الكتاب">${ico('book', 17)}</a>
      </div>
      <div class="iosSeg stageSeg">
        ${STAGES.map((label, i) => `<button type="button" class="${i === stage ? 'active' : ''}" data-goto-stage="${i}">${label}</button>`).join('')}
      </div>
      <div class="progressTrack" style="margin-bottom:10px"><div class="progressFill" style="width:${(stage + 1) * 20}%"></div></div>
    `;

    let bodyHtml = '';

    if (stage === 0) {
      // Stage 1: Decluttered Single-Row Audio + Illustrated Dialogue Focus Card + Video Modal
      const dialogues = getDialogues(u);
      const dIdx = Math.min(dialogues.length - 1, Math.max(0, ui.dlgIdx));
      const dlg = dialogues[dIdx];
      const turns = dlg.turns || [];
      const tIdx = Math.min(turns.length - 1, Math.max(0, ui.dlgTurnIdx));
      if (dlg.audio) syncNativeAudio(dlg.audio);

      const turn = turns[tIdx] || { speaker: '', fr: '', ar: '' };
      const turnKey = uid + '-' + dIdx + '-' + tIdx;
      const showAr = ui.dlgShowAr || !!ui.dialogueArOpen[turnKey];
      const masked = ui.blindListen && !ui.dialogueArOpen[turnKey];

      bodyHtml = `
        ${dlg.audio ? `
          <div class="nativeAudioBar">
            <button type="button" class="playCircle" id="nativePlayBtn" data-state="${nativeAudio && !nativeAudio.paused ? 'playing' : 'paused'}" aria-label="تشغيل الصوت الأصلي">${nativeAudio && !nativeAudio.paused ? ico('pause', 16, 'fill') : ico('play', 16, 'fill')}</button>
            <div class="audioMeta">
              <input type="range" class="audioScrub" id="nativeScrub" min="0" max="${nativeAudio && nativeAudio.duration ? Math.ceil(nativeAudio.duration) : 100}" value="${nativeAudio ? Math.floor(nativeAudio.currentTime) : 0}">
              <span class="audioTime" id="nativeTimeEl">${nativeAudio ? fmtTime(nativeAudio.currentTime) : '0:00'}</span>
            </div>
            <button type="button" class="miniPill" id="nativeSpeedBtn" title="تبديل السرعة"><span class="icoNum">${nativeAudioRate}×</span></button>
            <button type="button" class="miniPill" id="nativeRewindBtn" title="ترجيع 5 ثوانٍ"><span class="icoNum">${ico('rewind', 14)}5</span></button>
          </div>
        ` : ''}

        <div class="ctrlStrip">
          ${dialogues.length > 1 ? `
            <div class="iosSeg" style="flex:1">
              ${dialogues.map((d, i) => `<button type="button" class="${i === dIdx ? 'active' : ''}" data-pick-dlg="${i}">حوار ${i + 1}</button>`).join('')}
            </div>
          ` : `
            <div class="iosSeg" style="flex:1;max-width:190px">
              <button type="button" class="${ui.dlgView === 'cards' ? 'active' : ''}" data-dlg-view="cards">كارت بكارت</button>
              <button type="button" class="${ui.dlgView === 'chat' ? 'active' : ''}" data-dlg-view="chat">كل الحوار</button>
            </div>
          `}
          <div class="rowGap">
            ${dialogues.length > 1 ? `<button type="button" class="miniPill ${ui.dlgView === 'chat' ? 'active' : ''}" id="toggleChatModeBtn" title="تبديل العرض">${ui.dlgView === 'chat' ? ico('cards', 15) + '<span>كروت</span>' : ico('list', 15) + '<span>نص</span>'}</button>` : ''}
            <button type="button" class="miniPill ${ui.blindListen ? 'active' : ''}" id="blindToggleBtn" title="وضع الاستماع">${ico('headphones', 16)}</button>
            <button type="button" class="miniPill" id="openVideoBtn" title="فيديو الحوار">${ico('video', 16)}</button>
          </div>
        </div>

        ${ui.dlgView === 'cards' ? `
          <div class="focusCard">
            <div class="rowBetween">
              <span class="speakerTag">${esc(turn.speaker)}</span>
              <span class="mut">${tIdx + 1} / ${turns.length}</span>
            </div>
            ${dlg.image ? `<img class="sceneImg" src="${esc(dlg.image)}?v=8" alt="${esc(dlg.title)}">` : ''}
            <div class="focusBody" data-toggle-turn="${dIdx}-${tIdx}" style="cursor:pointer">
              <div class="focusFr ${masked ? 'blindMask' : ''}">${frHtml(turn.fr)}</div>
              ${showAr ? `<div class="focusAr">${esc(turn.ar)}</div>` : '<small class="mut">اضغط لإظهار الترجمة</small>'}
            </div>
            <div class="circleActions">
              <button type="button" class="circleBtn" data-speak-text="${esc(turn.fr)}" data-rate="0.75" title="نطق بطيء"><span class="icoNum">0.75×</span></button>
              <button type="button" class="circleBtn primary" data-speak-text="${esc(turn.fr)}" title="نطق الجملة">${ico('volume', 20)}</button>
            </div>
            <div class="cardPager">
              <button type="button" class="pillBtn" id="prevTurnBtn" ${tIdx === 0 ? 'disabled' : ''}>${ico('chevRight', 15)}<span>السابق</span></button>
              <button type="button" class="pillBtn accent" id="nextTurnBtn" ${tIdx >= turns.length - 1 ? 'disabled' : ''}><span>التالي</span>${ico('chevLeft', 15)}</button>
            </div>
          </div>
        ` : `
          <div class="rowBetween" style="margin-bottom:8px">
            <small class="mut">${esc(dlg.title)}</small>
            <button type="button" class="pillBtn accent" style="min-height:34px" data-play-dialogue="${dIdx}">${ui.dialoguePlaying === String(dIdx) ? ico('stop', 13, 'fill') + '<span>إيقاف</span>' : ico('play', 13, 'fill') + '<span>قراءة متسلسلة</span>'}</button>
          </div>
          ${dlg.image ? `<img class="sceneImg" style="margin-bottom:10px" src="${esc(dlg.image)}?v=8" alt="${esc(dlg.title)}">` : ''}
          ${turns.map((tItem, idx) => {
            const k = uid + '-' + dIdx + '-' + idx;
            const openAr = ui.dlgShowAr || !!ui.dialogueArOpen[k];
            const msk = ui.blindListen && !ui.dialogueArOpen[k];
            const activeTurn = ui.dialogueTurn === (dIdx + '-' + idx);
            return `
              <div class="bubble ${idx % 2 === 1 ? 'alt' : ''}" style="${activeTurn ? 'box-shadow:inset 0 0 0 1.5px var(--cyan)' : ''}">
                <div class="rowBetween">
                  <span class="speakerTag">${esc(tItem.speaker)}</span>
                  <div class="rowGap">
                    <button type="button" class="pillBtn" style="min-height:30px;padding:0 10px" data-speak-text="${esc(tItem.fr)}" data-rate="0.75"><span class="icoNum">0.75×</span></button>
                    <button type="button" class="pillBtn" style="min-height:30px;padding:0 10px" data-speak-text="${esc(tItem.fr)}">${ico('volume', 15)}</button>
                  </div>
                </div>
                <div class="bubbleFr ${msk ? 'blindMask' : ''}" data-toggle-turn="${dIdx}-${idx}">${frHtml(tItem.fr)}</div>
                <div class="bubbleAr" ${openAr ? '' : 'hidden'}>${esc(tItem.ar)}</div>
              </div>
            `;
          }).join('')}
        `}
      `;
    } else if (stage === 1) {
      // Stage 2: Apple Focus Flashcards + SRS
      const idx = Math.min(u.cards.length, Math.max(0, ui.cardIdx));
      if (idx >= u.cards.length) {
        bodyHtml = `
          <div class="focusCard" style="text-align:center">
            <div class="focusBody">
              <div class="doneEmblem">${ico('sparkles', 28)}</div>
              <h2>أتممت جمل الوحدة (${u.cards.length})</h2>
              <p class="mut">تم حفظها جميعًا في جدول المراجعة المتباعدة.</p>
              <button type="button" class="pillBtn" id="restartCardsBtn">إعادة المرور</button>
            </div>
          </div>
        `;
      } else {
        const pair = u.cards[idx];
        const cardKey = u.id + '.' + idx;
        bodyHtml = `
          <div class="focusCard" id="unitFlashCard" role="button" tabindex="0">
            <div class="rowBetween">
              <span class="mut">جملة أساسية</span>
              <span class="mut">${idx + 1} / ${u.cards.length}</span>
            </div>
            <div class="focusBody">
              <div class="focusFr">${frHtml(pair[0])}</div>
              ${ui.cardFlipped
                ? `<div class="focusAr mint">${esc(pair[1])}</div>`
                : `<small class="mut">اضغط لإظهار المعنى</small>`}
            </div>
            <div class="circleActions">
              <button type="button" class="circleBtn" data-speak-text="${esc(pair[0])}" data-rate="0.75"><span class="icoNum">0.75×</span></button>
              <button type="button" class="circleBtn primary" data-speak-text="${esc(pair[0])}">${ico('volume', 20)}</button>
            </div>
          </div>
          <div class="gradeRow">
            <button type="button" class="gradeBtn again" data-rate-card="${cardKey}" data-grade="again">نسيتها</button>
            <button type="button" class="gradeBtn hard" data-rate-card="${cardKey}" data-grade="hard">صعبة</button>
            <button type="button" class="gradeBtn good" data-rate-card="${cardKey}" data-grade="good">افتكرتها</button>
          </div>
        `;
      }
    } else if (stage === 2) {
      // Stage 3: Segmented Reference (Manières / Grammaire / Vocabulaire)
      if (u.fullBook) {
        const tabs = [
          ['manieres', 'التعبيرات'],
          ['grammar', 'القواعد'],
          ['vocab', 'المفردات']
        ];
        let tabHtml = '';
        if (ui.studyTab === 'manieres') {
          tabHtml = `
            <div class="iosList">
              ${(u.manieres || []).map((m) => `
                <div class="iosRow">
                  <div class="iosRowText">
                    <div lang="fr" style="font-size:15px;font-weight:700">${frHtml(m.fr)}</div>
                    <small>${esc(m.ar)}</small>
                  </div>
                  <button type="button" class="circleBtn" style="width:38px;height:38px" data-speak-text="${esc(m.fr)}">${ico('volume', 16)}</button>
                </div>
              `).join('')}
            </div>
          `;
        } else if (ui.studyTab === 'grammar') {
          tabHtml = (u.grammarBoxes || []).map((box) => `
            <div class="groupLabel"><span>${esc(box.title)}</span></div>
            <div class="iosList">
              ${box.items.map((it) => `
                <div class="iosRow">
                  <div class="iosRowText">
                    <div lang="fr" style="font-size:14px;font-weight:700">${frHtml(it.fr)}</div>
                    <small>${esc(it.ar)}</small>
                  </div>
                  <button type="button" class="circleBtn" style="width:38px;height:38px" data-speak-text="${esc(it.fr)}">${ico('volume', 16)}</button>
                </div>
              `).join('')}
            </div>
          `).join('');
        } else {
          tabHtml = (u.vocabBoxes || []).map((box) => `
            <div class="groupLabel"><span>${esc(box.title)}</span></div>
            <div class="iosList">
              ${box.items.map((it) => `
                <div class="iosRow">
                  <div class="iosRowText">
                    <div lang="fr" style="font-size:14px;font-weight:700">${frHtml(it.fr)}</div>
                    <small>${esc(it.ar)}</small>
                  </div>
                  <button type="button" class="circleBtn" style="width:38px;height:38px" data-speak-text="${esc(it.fr)}">${ico('volume', 16)}</button>
                </div>
              `).join('')}
            </div>
          `).join('');
        }
        const dialogues = getDialogues(u);
        const heroImg = dialogues[0]?.image;
        bodyHtml = `
          ${heroImg ? `
            <div class="lessonBanner">
              <img class="lessonHeroImg" src="${esc(heroImg)}?v=8" alt="${esc(u.fr)}">
              <div class="rowBetween" style="padding:0 4px">
                <strong lang="fr" style="font-size:14px">${esc(u.fr)}</strong>
                <small class="mut">ص ${u.bookPages || u.page}</small>
              </div>
            </div>
          ` : ''}
          <div class="iosSeg" style="margin-bottom:12px">
            ${tabs.map(([k, lbl]) => `<button type="button" class="${ui.studyTab === k ? 'active' : ''}" data-study-tab="${k}">${lbl}</button>`).join('')}
          </div>
          ${tabHtml}
          ${(u.culturalNotes || []).length ? `
            <div class="surface" style="padding:14px 16px">
              <strong class="rowGap" style="margin-bottom:6px;font-size:14px;color:var(--cyan)">${ico('info', 16)}<span>ملاحظة ثقافية</span></strong>
              ${u.culturalNotes.map((n) => `<p class="mut" style="margin-bottom:4px;color:#cbd5e1">${esc(n)}</p>`).join('')}
            </div>
          ` : ''}
        `;
      } else {
        bodyHtml = `
          <div class="iosList">
            ${u.notes.map((n) => `
              <div class="iosRow">
                <div class="iosRowIcon blue">${ico('bookmark', 17)}</div>
                <div class="iosRowText"><strong>${esc(n)}</strong></div>
              </div>
            `).join('')}
          </div>
        `;
      }
    } else if (stage === 3) {
      // Stage 4: Shadowing Focus Card
      const allLines = [];
      getDialogues(u).forEach((d) => d.turns.forEach((t) => { if (!allLines.includes(t.fr)) allLines.push(t.fr); }));
      u.cards.forEach((c) => { if (!allLines.includes(c[0])) allLines.push(c[0]); });
      const sel = Math.min(allLines.length - 1, Math.max(0, ui.shadowIdx));
      const targetFr = allLines[sel];
      bodyHtml = `
        <div class="focusCard">
          <div class="rowBetween">
            <span class="mut">استوديو الترديد (Shadowing)</span>
            <span class="mut">${sel + 1} / ${allLines.length}</span>
          </div>
          <div class="focusBody">
            <div class="focusFr">${frHtml(targetFr)}</div>
            ${ui.shadowStatus ? `<div class="feedbackBox">${esc(ui.shadowStatus)}</div>` : '<small class="mut">اسمع الجملة ثم سجّل صوتك فورًا للمقارنة</small>'}
            ${ui.shadowUrl ? `<audio controls src="${ui.shadowUrl}" style="width:100%"></audio>` : ''}
          </div>
          <div class="circleActions">
            <button type="button" class="circleBtn" data-speak-text="${esc(targetFr)}" data-rate="0.75"><span class="icoNum">0.75×</span></button>
            <button type="button" class="circleBtn primary" data-speak-text="${esc(targetFr)}">${ico('volume', 20)}</button>
            <button type="button" class="circleBtn ${ui.shadowRecording ? 'recActive' : 'rec'}" id="shadowRecordBtn" title="سجّل صوتك">
              ${ui.shadowRecording ? ico('stop', 18, 'fill') : ico('mic', 20)}
            </button>
          </div>
          <div class="cardPager">
            <button type="button" class="pillBtn" id="prevShadowBtn" ${sel === 0 ? 'disabled' : ''}>${ico('chevRight', 15)}<span>الجملة السابقة</span></button>
            <button type="button" class="pillBtn accent" id="nextShadowBtn" ${sel >= allLines.length - 1 ? 'disabled' : ''}><span>التالية</span>${ico('chevLeft', 15)}</button>
          </div>
        </div>
      `;
    } else if (stage === 4) {
      // Stage 5: One-Card-at-a-Time Focus Exercise Deck!
      const { cards, jumps } = flattenActivities(uid, u);
      const cIdx = Math.min(cards.length - 1, Math.max(0, ui.actCardIdx));
      const cur = cards[cIdx];
      const score = calcTotalScore(uid, cards);

      bodyHtml = `
        <div class="rowBetween" style="margin-bottom:8px">
          <span class="pillBtn" style="min-height:34px">النتيجة: ${score.ok} / ${score.total}</span>
          <button type="button" class="pillBtn ${ui.showCardAr ? 'active' : ''}" style="min-height:34px" id="toggleActArBtn">ترجمة الأسئلة</button>
        </div>
        <div class="jumpStrip">
          ${jumps.map((j) => {
            const isCur = cur.mode === 'act' ? cur.act === j.act : (cur.mode === 'ex' ? cur.idx === j.idx : j.idx === cIdx);
            return `<button type="button" class="jumpChip ${isCur ? 'active' : ''}" data-jump-card="${j.idx}">${esc(j.label)}</button>`;
          }).join('')}
        </div>
        ${renderFocusExerciseCard(uid, u, cur, cIdx, cards.length)}
      `;
    }

    const footerHtml = `
      <div class="lessonFooter">
        ${stage > 0 ? `<button type="button" class="pillBtn" style="min-height:50px;padding:0 18px" id="prevStageBtn">${ico('chevRight', 16)}<span>${STAGES[stage - 1]}</span></button>` : ''}
        ${stage < 4
          ? `<button type="button" class="ctaBtn" id="nextStageBtn"><span>التالي: ${STAGES[stage + 1]}</span>${ico('chevLeft', 18)}</button>`
          : `<button type="button" class="ctaBtn" id="completeUnitBtn">${ico('check', 18)}<span>إنهاء الوحدة ${uid} والانتقال للتالية</span></button>`}
      </div>
    `;

    return headerHtml + bodyHtml + footerHtml;
  }

  function renderFocusExerciseCard(uid, u, cur, cIdx, totalCards) {
    const pager = `
      <div class="cardPager">
        <button type="button" class="pillBtn" id="prevActCardBtn" ${cIdx === 0 ? 'disabled' : ''}>${ico('chevRight', 15)}<span>السابق</span></button>
        <span class="mut">${cIdx + 1} / ${totalCards}</span>
        <button type="button" class="pillBtn accent" id="nextActCardBtn" ${cIdx >= totalCards - 1 ? 'disabled' : ''}><span>التالي</span>${ico('chevLeft', 15)}</button>
      </div>
    `;

    if (cur.mode === 'mission' || (cur.mode === 'act' && cur.act.type === 'open')) {
      return `
        <div class="focusCard">
          <div class="rowBetween">
            <span class="speakerTag">${cur.mode === 'act' ? 'تمرين ' + esc(cur.act.num) : 'À vous !'}</span>
            <span class="mut">تطبيق عملي</span>
          </div>
          <div class="focusBody" style="align-items:stretch;text-align:right">
            <p style="font-weight:700">${esc(u.mission)}</p>
            <textarea id="missionInput" rows="3" dir="ltr" placeholder="اكتب إجابتك بالفرنسية هنا…">${esc(state.missionNotes[uid] || '')}</textarea>
            <div class="rowGap">
              <button type="button" class="pillBtn" id="toggleModelBtn">${ui.showModelAnswer ? 'إخفاء النموذج' : 'عرض الإجابة النموذجية'}</button>
              <button type="button" class="circleBtn" style="width:40px;height:40px" data-speak-text="${esc(u.modelAnswer)}">${ico('volume', 16)}</button>
            </div>
            ${ui.showModelAnswer ? `<div class="feedbackBox" lang="fr">${frHtml(u.modelAnswer)}</div>` : ''}
          </div>
          ${pager}
        </div>
      `;
    }

    if (cur.mode === 'ex') {
      const ex = cur.ex;
      const st = ui.quizState[uid + '-' + cur.idx] || { selected: null, indices: [], checked: false, ok: false };
      if (ex.type === 'mcq') {
        return `
          <div class="focusCard">
            <div class="rowBetween"><span class="speakerTag">تدريب ${cur.idx + 1}</span><span class="mut">اختر الإجابة</span></div>
            <div class="focusBody" style="align-items:stretch">
              <div class="focusFr" style="font-size:19px">${esc(ex.q)}</div>
              <div style="width:100%">
                ${ex.options.map((opt) => {
                  let cls = 'optBtn';
                  if (st.checked) {
                    if (opt === ex.answer) cls += ' correct';
                    else if (st.selected === opt) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-mcq="${cur.idx}" data-opt="${esc(opt)}"><span>${esc(opt)}</span></button>`;
                }).join('')}
              </div>
              ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ أحسنت!' : '✕ الصحيح: ' + esc(ex.answer)} — ${esc(ex.exp)}</div>` : ''}
            </div>
            ${pager}
          </div>
        `;
      }
      const chosen = st.indices || [];
      const remaining = ex.tokens.map((t, i) => ({ t, i })).filter((x) => !chosen.includes(x.i));
      return `
        <div class="focusCard">
          <div class="rowBetween"><span class="speakerTag">تركيب جملة</span><span class="mut">اضغط الكلمات بالترتيب</span></div>
          <div class="focusBody">
            <p style="font-weight:700">${esc(ex.q)}</p>
            <div class="wordAnswer">
              ${chosen.length === 0 ? '<small class="mut">اضغط الكلمات بالأسفل…</small>' : chosen.map((ti, pos) => `<button type="button" class="wordChip" data-order-remove="${cur.idx}" data-pos="${pos}">${esc(ex.tokens[ti])}</button>`).join('')}
            </div>
            <div class="wordBank">
              ${remaining.map((x) => `<button type="button" class="wordChip" data-order-add="${cur.idx}" data-ti="${x.i}">${esc(x.t)}</button>`).join('')}
            </div>
            <div class="rowGap">
              <button type="button" class="pillBtn accent" data-order-check="${cur.idx}" ${chosen.length === 0 ? 'disabled' : ''}>تحقق</button>
              <button type="button" class="pillBtn" data-order-reset="${cur.idx}">مسح</button>
            </div>
            ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ ممتاز! تركيب سليم.' : '✕ الصحيح: ' + esc(ex.full)}</div>` : ''}
          </div>
          ${pager}
        </div>
      `;
    }

    // Full-book numbered activity card
    const act = cur.act;
    const item = cur.item;
    const st = ui.quizState[act.id] || {};
    const head = `
      <div class="rowBetween">
        <span class="speakerTag">تمرين ${esc(act.num)}${cur.totalInAct > 1 ? ' · ' + (cur.itemIdx + 1) + '/' + cur.totalInAct : ''}</span>
        <span class="mut" style="font-size:12px">${esc(act.title.split('—')[0].trim())}</span>
      </div>
    `;

    if (act.type === 'tf') {
      const picked = st['sel-' + cur.itemIdx];
      const has = typeof picked === 'boolean';
      const ok = has && picked === item.answer;
      return `
        <div class="focusCard">
          ${head}
          <div class="focusBody">
            <div class="focusFr" style="font-size:20px">${esc(item.q)}</div>
            ${ui.showCardAr && item.ar ? `<div class="focusAr">${esc(item.ar)}</div>` : ''}
            <div class="tfGrid">
              <button type="button" class="tfBtn ${has ? (item.answer === true ? 'correct' : (picked === true ? 'wrong' : '')) : ''}" data-tf="${esc(act.id)}" data-idx="${cur.itemIdx}" data-val="true">Vrai · صح</button>
              <button type="button" class="tfBtn ${has ? (item.answer === false ? 'correct' : (picked === false ? 'wrong' : '')) : ''}" data-tf="${esc(act.id)}" data-idx="${cur.itemIdx}" data-val="false">Faux · خطأ</button>
            </div>
            ${has ? `<div class="feedbackBox">${ok ? '✓ إجابة صحيحة!' : '✕ إجابة خاطئة'} — ${esc(item.exp)}</div>` : ''}
          </div>
          ${pager}
        </div>
      `;
    }

    if (act.type === 'fill') {
      const val = st['val-' + cur.itemIdx] || '';
      const cls = st.checked ? (st['ok-' + cur.itemIdx] ? 'fillInput ok' : 'fillInput bad') : 'fillInput';
      return `
        <div class="focusCard">
          ${head}
          <div class="focusBody">
            ${act.image ? `<img class="sceneImg ${act.id === 'u2_p15_3' ? 'gridImg' : ''}" src="${esc(act.image)}?v=8" alt="">` : ''}
            <div class="focusFr" style="font-size:19px">${esc(item.prompt)}</div>
            ${ui.showCardAr && item.ar ? `<div class="focusAr">${esc(item.ar)}</div>` : ''}
            <input type="text" class="${cls}" data-fill-id="${esc(act.id)}" data-idx="${cur.itemIdx}" value="${esc(val)}" placeholder="اكتب الإجابة بالفرنسية…" autocomplete="off" autocapitalize="off">
            <div class="accentBar">
              ${['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ô', 'û', 'œ', "'"].map((ch) => `<button type="button" class="accentKey" data-insert-char="${esc(ch)}">${esc(ch)}</button>`).join('')}
            </div>
            <div class="rowGap">
              <button type="button" class="pillBtn accent" data-fill-check-one="${esc(act.id)}" data-idx="${cur.itemIdx}">تحقق</button>
              <button type="button" class="pillBtn" data-fill-reveal="${esc(act.id)}">كشف الحل</button>
            </div>
            ${(st.checked || st.revealed) ? `<div class="feedbackBox">${st.checked ? (st['ok-' + cur.itemIdx] ? '✓ ممتاز! ' : '✕ الصحيح: ') : 'الحل: '}<span lang="fr" style="font-weight:700;color:var(--mint)">${esc(item.display)}</span></div>` : ''}
          </div>
          ${pager}
        </div>
      `;
    }

    if (act.type === 'mcq_group') {
      const picked = st['sel-' + cur.itemIdx];
      const has = typeof picked === 'string';
      return `
        <div class="focusCard">
          ${head}
          <div class="focusBody">
            <div class="focusFr" style="font-size:19px">${esc(item.q)}</div>
            ${ui.showCardAr && item.ar ? `<div class="focusAr">${esc(item.ar)}</div>` : ''}
            <div style="width:100%">
              ${item.options.map((opt) => {
                let cls = 'optBtn';
                if (has) {
                  if (opt === item.answer) cls += ' correct';
                  else if (picked === opt) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-mcq-sub="${esc(act.id)}" data-idx="${cur.itemIdx}" data-opt="${esc(opt)}"><span>${esc(opt)}</span></button>`;
              }).join('')}
            </div>
            ${has ? `<div class="feedbackBox">${picked === item.answer ? '✓ صحيح!' : '✕ الصحيح: ' + esc(item.answer)} — ${esc(item.exp)}</div>` : ''}
          </div>
          ${pager}
        </div>
      `;
    }

    if (act.type === 'multi') {
      const sel = st.selected || [];
      return `
        <div class="focusCard">
          ${head}
          <div class="focusBody">
            <p style="font-weight:700">${esc(act.title)}</p>
            ${ui.showCardAr && act.ar ? `<div class="focusAr">${esc(act.ar)}</div>` : ''}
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
            <button type="button" class="pillBtn accent" data-multi-check="${esc(act.id)}">تحقق (${sel.length})</button>
            ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ ممتاز! كل الاختيارات صحيحة.' : '✕ راجع العناصر الخضراء.'} ${esc(act.exp)}</div>` : ''}
          </div>
          ${pager}
        </div>
      `;
    }

    // Order activity
    const chosen = st.indices || [];
    const remaining = act.tokens.map((t, i) => ({ t, i })).filter((x) => !chosen.includes(x.i));
    return `
      <div class="focusCard">
        ${head}
        <div class="focusBody">
          <p style="font-weight:700">${esc(act.q)}</p>
          ${ui.showCardAr && act.ar ? `<div class="focusAr">${esc(act.ar)}</div>` : ''}
          <div class="wordAnswer">
            ${chosen.length === 0 ? '<small class="mut">اضغط الجمل بالترتيب الصحيح…</small>' : chosen.map((ti, pos) => `<button type="button" class="wordChip" data-act-order-remove="${esc(act.id)}" data-pos="${pos}">${esc(act.tokens[ti])}</button>`).join('')}
          </div>
          <div class="wordBank">
            ${remaining.map((x) => `<button type="button" class="wordChip" data-act-order-add="${esc(act.id)}" data-ti="${x.i}">${esc(x.t)}</button>`).join('')}
          </div>
          <div class="rowGap">
            <button type="button" class="pillBtn accent" data-act-order-check="${esc(act.id)}" ${chosen.length === 0 ? 'disabled' : ''}>تحقق</button>
            <button type="button" class="pillBtn" data-act-order-reset="${esc(act.id)}">مسح</button>
          </div>
          ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ ممتاز! ترتيب سليم.' : '✕ الصحيح: ' + esc(act.full)} — ${esc(act.exp)}</div>` : ''}
        </div>
        ${pager}
      </div>
    `;
  }

  function ensureReviewQueue() {
    if (ui.reviewQueue.length > 0) return;
    const due = dueCards();
    if (due.length > 0) { ui.reviewQueue = due.slice(0, 20); return; }
    const studied = Object.keys(state.srs);
    if (studied.length > 0) { ui.reviewQueue = studied.slice(0, 10); return; }
    ui.reviewQueue = DATA.units[0].cards.slice(0, 8).map((_, i) => '1.' + i);
  }

  function renderReview() {
    ensureReviewQueue();
    const dueCount = dueCards().length;
    if (ui.reviewQueue.length === 0) {
      return `
        <div class="focusCard" style="text-align:center">
          <div class="focusBody">
            <div class="doneEmblem">${ico('checkCircle', 28)}</div>
            <h1>انتهت مراجعة اليوم!</h1>
            <p class="mut">كل البطاقات المجدولة تمت مراجعتها بنجاح.</p>
            <a class="ctaBtn" href="#home">العودة للوحة اليوم</a>
          </div>
        </div>
      `;
    }
    const item = cardByKey(ui.reviewQueue[0]);
    if (!item) { ui.reviewQueue.shift(); return renderReview(); }
    const reverse = (item.meta.level || 0) >= 2;
    const frontHtml = reverse ? `<div class="focusAr mint">${esc(item.ar)}</div>` : `<div class="focusFr">${frHtml(item.fr)}</div>`;
    const backHtml = reverse ? `<div class="focusFr">${frHtml(item.fr)}</div>` : `<div class="focusAr mint">${esc(item.ar)}</div>`;

    return `
      <div class="focusCard" id="reviewFlashCard" role="button" tabindex="0">
        <div class="rowBetween">
          <span class="mut">المستحق: ${dueCount} · الجلسة: ${ui.reviewQueue.length}</span>
          <span class="mut">وحدة ${item.unit.id} · م${item.meta.level || 0}</span>
        </div>
        <div class="focusBody">
          ${frontHtml}
          ${ui.reviewFlipped ? backHtml : '<small class="mut">اضغط لكشف الإجابة</small>'}
        </div>
        <div class="circleActions">
          <button type="button" class="circleBtn" data-speak-text="${esc(item.fr)}" data-rate="0.75"><span class="icoNum">0.75×</span></button>
          <button type="button" class="circleBtn primary" data-speak-text="${esc(item.fr)}">${ico('volume', 20)}</button>
        </div>
      </div>
      <div class="gradeRow">
        <button type="button" class="gradeBtn again" data-review-grade="again">نسيتها</button>
        <button type="button" class="gradeBtn hard" data-review-grade="hard">صعبة (يوم)</button>
        <button type="button" class="gradeBtn good" data-review-grade="good">ممتاز (${SRS_DAYS[Math.min(6, (item.meta.level || 0) + 1)]} ي)</button>
      </div>
    `;
  }

  function pdfStore(file) {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      const req = indexedDB.open('sousi-comm-pdf-v1', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('books');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction('books', file ? 'readwrite' : 'readonly');
        const store = tx.objectStore('books');
        const op = file ? store.put(file, 'comm-a1') : store.get('comm-a1');
        tx.oncomplete = () => { db.close(); resolve(file || op.result || null); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    });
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

  function renderBook(page) {
    ui.bookPage = Math.max(1, page || ui.bookPage || 8);
    if (!ui.bookUrl && !ui.bookChecked) {
      ui.bookChecked = true;
      pdfStore(null).then((f) => {
        if (f) { ui.bookUrl = URL.createObjectURL(f); render(); }
      }).catch(() => {});
    }

    return `
      <section class="surface">
        <h1>كتاب Communication A1</h1>
        <small class="mut" style="margin:4px 0 12px">اختر ملف PDF من جهازك مرة واحدة ليُحفظ محليًا وتنتقل لصفحة أي وحدة مباشرة.</small>
        <div class="rowGap">
          <label class="pillBtn accent fileLabel">
            ${ico('upload', 15)}<span>اختر ملف PDF</span>
            <input type="file" id="bookFileInput" accept="application/pdf,.pdf" hidden>
          </label>
          <select id="bookUnitJump" style="min-height:40px;border-radius:999px;background:var(--soft);color:var(--ink);border:0;padding:0 14px;max-width:100%;font:inherit">
            ${DATA.units.map((u) => `<option value="${u.page}" ${u.page === ui.bookPage ? 'selected' : ''}>وحدة ${u.id}: ${esc(u.ar)} (ص ${u.page})</option>`).join('')}
          </select>
        </div>
        ${ui.bookStatus ? `<div class="feedbackBox" style="margin-top:10px">${esc(ui.bookStatus)}</div>` : ''}
      </section>
      ${ui.bookUrl ? `
        <section class="surface">
          <div class="rowBetween" style="margin-bottom:8px">
            <strong>صفحة ${ui.bookPage}</strong>
            <a class="pillBtn" style="min-height:34px" href="${ui.bookUrl}#page=${ui.bookPage}" target="_blank" rel="noopener"><span>فتح في تبويب</span>${ico('external', 14)}</a>
          </div>
          <iframe class="pdfFrame" title="Communication Progressive A1 PDF" src="${ui.bookUrl}#page=${ui.bookPage}"></iframe>
        </section>
      ` : ''}
    `;
  }

  function render() {
    const app = document.getElementById('app');
    const route = parseRoute();
    if (route.name === 'home') app.innerHTML = renderHome();
    else if (route.name === 'units') app.innerHTML = renderUnits();
    else if (route.name === 'unit') app.innerHTML = renderUnit(route.uid, route.stage);
    else if (route.name === 'review') app.innerHTML = renderReview();
    else if (route.name === 'book') app.innerHTML = renderBook(route.page);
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
        ui.shadowStatus = 'تم التسجيل! استمع لتسجيلك وقارن.';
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

  document.addEventListener('click', (e) => {
    const t = e.target;

    const paceBtn = t.closest('[data-set-pace],[data-pace]');
    if (paceBtn) {
      state.pace = Number(paceBtn.dataset.setPace || paceBtn.dataset.pace);
      save(); render(); return;
    }

    const rateChip = t.closest('#rateChips [data-rate]');
    if (rateChip) {
      state.prefs.rate = Number(rateChip.dataset.rate);
      save(); syncModalChips(); return;
    }

    const filterBtn = t.closest('[data-filter]');
    if (filterBtn) { ui.filter = filterBtn.dataset.filter; render(); return; }

    const stageBtn = t.closest('[data-goto-stage]');
    if (stageBtn) {
      stopAudio();
      const route = parseRoute();
      location.hash = '#unit/' + (route.uid || state.currentUnit) + '/' + stageBtn.dataset.gotoStage;
      return;
    }

    const speakBtn = t.closest('[data-speak-text]');
    if (speakBtn) {
      e.stopPropagation();
      speak(speakBtn.dataset.speakText, Number(speakBtn.dataset.rate) || state.prefs.rate);
      return;
    }

    const pickDlg = t.closest('[data-pick-dlg]');
    if (pickDlg) {
      stopAudio();
      ui.dlgIdx = Number(pickDlg.dataset.pickDlg) || 0;
      ui.dlgTurnIdx = 0;
      render();
      return;
    }

    const dlgView = t.closest('[data-dlg-view]');
    if (dlgView) { ui.dlgView = dlgView.dataset.dlgView; render(); return; }
    if (t.closest('#toggleChatModeBtn')) { ui.dlgView = ui.dlgView === 'chat' ? 'cards' : 'chat'; render(); return; }

    if (t.closest('#toggleDlgArBtn')) { ui.dlgShowAr = !ui.dlgShowAr; render(); return; }
    if (t.closest('#blindToggleBtn')) { ui.blindListen = !ui.blindListen; render(); return; }

    if (t.closest('#prevTurnBtn')) { ui.dlgTurnIdx = Math.max(0, ui.dlgTurnIdx - 1); render(); return; }
    if (t.closest('#nextTurnBtn')) { ui.dlgTurnIdx += 1; render(); return; }

    if (t.closest('#nativePlayBtn') && nativeAudio) {
      if (nativeAudio.paused) nativeAudio.play().catch(() => {});
      else nativeAudio.pause();
      updateAudioBarDom();
      return;
    }

    if (t.closest('#nativeSpeedBtn') && nativeAudio) {
      const speeds = [1, 0.9, 0.75];
      nativeAudioRate = speeds[(speeds.indexOf(nativeAudioRate) + 1) % speeds.length];
      nativeAudio.playbackRate = nativeAudioRate;
      render();
      return;
    }

    if (t.closest('#nativeRewindBtn') && nativeAudio) {
      nativeAudio.currentTime = Math.max(0, nativeAudio.currentTime - 5);
      updateAudioBarDom();
      return;
    }

    if (t.closest('#openVideoBtn')) {
      const route = parseRoute();
      const u = DATA.units[(route.uid || 1) - 1];
      const grp = u.group;
      const openModal = (vidSrc) => {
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
        document.getElementById('videoModal').hidden = false;
      };
      if (ui.videoUrls[grp]) { openModal(ui.videoUrls[grp]); }
      else {
        videoStore(grp, null).then((f) => {
          if (f) ui.videoUrls[grp] = URL.createObjectURL(f);
          openModal(ui.videoUrls[grp] || '');
        }).catch(() => openModal(''));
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

    const dlgPlayBtn = t.closest('[data-play-dialogue]');
    if (dlgPlayBtn) {
      const route = parseRoute();
      playDialogueSequence(DATA.units[(route.uid || 1) - 1], dlgPlayBtn.dataset.playDialogue);
      return;
    }

    const turnEl = t.closest('[data-toggle-turn]');
    if (turnEl) {
      const route = parseRoute();
      const k = (route.uid || 1) + '-' + turnEl.dataset.toggleTurn;
      ui.dialogueArOpen[k] = !ui.dialogueArOpen[k];
      render();
      return;
    }

    if (t.closest('#unitFlashCard')) { ui.cardFlipped = !ui.cardFlipped; render(); return; }
    if (t.closest('#restartCardsBtn')) { ui.cardIdx = 0; ui.cardFlipped = false; render(); return; }

    const rateCardBtn = t.closest('[data-rate-card]');
    if (rateCardBtn) {
      rateSrs(rateCardBtn.dataset.rateCard, rateCardBtn.dataset.grade);
      ui.cardIdx += 1;
      ui.cardFlipped = false;
      render();
      return;
    }

    const sTab = t.closest('[data-study-tab]');
    if (sTab) { ui.studyTab = sTab.dataset.studyTab; render(); return; }

    if (t.closest('#prevShadowBtn')) { ui.shadowIdx = Math.max(0, ui.shadowIdx - 1); ui.shadowStatus = ''; render(); return; }
    if (t.closest('#nextShadowBtn')) { ui.shadowIdx += 1; ui.shadowStatus = ''; render(); return; }
    if (t.closest('#shadowRecordBtn')) { toggleRecording(); return; }

    // One-card exercises navigation & grading
    if (t.closest('#toggleActArBtn')) { ui.showCardAr = !ui.showCardAr; render(); return; }
    if (t.closest('#prevActCardBtn')) { ui.actCardIdx = Math.max(0, ui.actCardIdx - 1); render(); return; }
    if (t.closest('#nextActCardBtn')) { ui.actCardIdx += 1; render(); return; }
    const jumpChip = t.closest('[data-jump-card]');
    if (jumpChip) { ui.actCardIdx = Number(jumpChip.dataset.jumpCard) || 0; render(); return; }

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

    const fillChk = t.closest('[data-fill-check-one]');
    if (fillChk) {
      const id = fillChk.dataset.fillCheckOne, idx = Number(fillChk.dataset.idx);
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      if (act) {
        const st = ui.quizState[id] || {};
        const userVal = normAns(st['val-' + idx] || '');
        st['ok-' + idx] = act.items[idx].answers.some((a) => normAns(a) === userVal);
        st.checked = true;
        ui.quizState[id] = st;
        render();
      }
      return;
    }

    const fillRev = t.closest('[data-fill-reveal]');
    if (fillRev) {
      const id = fillRev.dataset.fillReveal;
      const st = ui.quizState[id] || {};
      st.revealed = !st.revealed;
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
    if (accentKey && lastFocusedInput && document.body.contains(lastFocusedInput)) {
      const ch = accentKey.dataset.insertChar;
      const pos = lastFocusedInput.selectionStart ?? lastFocusedInput.value.length;
      const val = lastFocusedInput.value;
      lastFocusedInput.value = val.slice(0, pos) + ch + val.slice(pos);
      lastFocusedInput.dispatchEvent(new Event('input', { bubbles: true }));
      lastFocusedInput.focus();
      lastFocusedInput.setSelectionRange(pos + ch.length, pos + ch.length);
      return;
    }

    if (t.closest('#toggleModelBtn')) { ui.showModelAnswer = !ui.showModelAnswer; render(); return; }

    if (t.closest('#prevStageBtn')) {
      stopAudio();
      const route = parseRoute();
      if (route.stage > 0) location.hash = '#unit/' + route.uid + '/' + (route.stage - 1);
      return;
    }

    if (t.closest('#nextStageBtn')) {
      stopAudio();
      const route = parseRoute();
      ui.cardIdx = 0; ui.cardFlipped = false; ui.actCardIdx = 0;
      location.hash = '#unit/' + route.uid + '/' + Math.min(4, route.stage + 1);
      return;
    }

    if (t.closest('#completeUnitBtn')) {
      stopAudio();
      const route = parseRoute();
      const uid = route.uid || 1;
      const u = DATA.units[uid - 1];
      const { cards } = flattenActivities(uid, u);
      const score = calcTotalScore(uid, cards);
      state.completedUnits[uid] = { completedAt: Date.now(), bestScore: score.ok, totalQuestions: score.total };
      u.cards.forEach((_, ci) => {
        const ck = uid + '.' + ci;
        if (!state.srs[ck]) state.srs[ck] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
      });
      touchStreak(uid);
      const nextId = uid < 40 ? uid + 1 : 1;
      state.currentUnit = nextId;
      state.currentStage = 0;
      ui.cardIdx = 0; ui.cardFlipped = false; ui.actCardIdx = 0; ui.dlgIdx = 0; ui.dlgTurnIdx = 0; ui.showModelAnswer = false;
      save();
      location.hash = uid < 40 ? '#unit/' + nextId + '/0' : '#home';
      return;
    }

    if (t.closest('#reviewFlashCard')) { ui.reviewFlipped = !ui.reviewFlipped; render(); return; }

    const revGrade = t.closest('[data-review-grade]');
    if (revGrade) {
      const grade = revGrade.dataset.reviewGrade;
      const curKey = ui.reviewQueue.shift();
      if (curKey) {
        rateSrs(curKey, grade);
        if (grade === 'again') ui.reviewQueue.push(curKey);
      }
      ui.reviewFlipped = false; render(); return;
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
      nativeAudio.currentTime = Number(e.target.value) || 0;
      updateAudioBarDom();
    }
    if (e.target.id === 'unitSearch') {
      ui.search = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const el = document.getElementById('unitSearch');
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
      st['val-' + idx] = e.target.value; st.checked = false;
      ui.quizState[id] = st;
    }
  });

  document.addEventListener('focusin', (e) => {
    if (e.target && (e.target.classList?.contains('fillInput') || e.target.id === 'missionInput')) {
      lastFocusedInput = e.target;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'bookUnitJump') { ui.bookPage = Number(e.target.value) || 8; location.hash = '#book/' + ui.bookPage; }
    if (e.target.id === 'groupVideoInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const grp = Number(e.target.dataset.group);
      videoStore(grp, file).then(() => {
        if (ui.videoUrls[grp]) { try { URL.revokeObjectURL(ui.videoUrls[grp]); } catch (_) {} }
        ui.videoUrls[grp] = URL.createObjectURL(file);
        render();
      }).catch(() => { ui.videoUrls[grp] = URL.createObjectURL(file); render(); });
    }
    if (e.target.id === 'bookFileInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      pdfStore(file).then(() => {
        if (ui.bookUrl) { try { URL.revokeObjectURL(ui.bookUrl); } catch (_) {} }
        ui.bookUrl = URL.createObjectURL(file);
        ui.bookStatus = 'تم حفظ الكتاب محليًا في المتصفح!';
        render();
      }).catch(() => { ui.bookUrl = URL.createObjectURL(file); ui.bookStatus = 'تم فتح الكتاب لهذه الجلسة.'; render(); });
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
    ui.cardIdx = 0; ui.cardFlipped = false; ui.actCardIdx = 0;
    ui.dlgIdx = 0; ui.dlgTurnIdx = 0; ui.showModelAnswer = false; ui.shadowStatus = '';
    render();
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  }

  render();
})();
