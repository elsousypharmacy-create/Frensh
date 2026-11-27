'use strict';

(function () {
  const DATA = window.COMM_DATA;
  const PRON = window.COMM_PRON;
  const STORAGE_KEY = 'sousi_comm_a1_v2';
  const SRS_DAYS = [0, 1, 3, 7, 16, 35, 80];
  const STAGES = ['الحوار', 'الجمل', 'الخلاصة', 'الترديد', 'الاختبار'];

  const todayStr = () => new Date().toLocaleDateString('en-CA');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  function defaultState() {
    return {
      pace: 20,
      currentUnit: 1,
      currentStage: 0,
      completedUnits: {},
      srs: {},
      streak: { count: 0, lastDate: '' },
      dailyDone: {},
      prefs: { pronColors: true, rate: 1, autoShowAr: false },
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

  // Transient UI state (not persisted)
  let ui = {
    search: '',
    filter: 'all',
    cardIdx: 0,
    cardFlipped: false,
    dialogueArOpen: {},
    dialoguePlaying: false,
    dialogueTurn: -1,
    blindListen: false,
    videoUrls: {},
    videoChecked: {},
    videoRate: 1,
    abA: null,
    abB: null,
    videoNote: '',
    quizState: {},
    showModelAnswer: false,
    reviewQueue: [],
    reviewFlipped: false,
    shadowIdx: 0,
    shadowStatus: '',
    shadowRecording: false,
    shadowUrl: '',
    bookUrl: '',
    bookPage: 8,
    bookStatus: ''
  };

  let mediaRecorder = null;
  let audioChunks = [];
  let mediaStream = null;
  let speechSession = 0;

  function stopAudio() {
    speechSession++;
    ui.dialoguePlaying = false;
    ui.dialogueTurn = -1;
    if (typeof speechSynthesis !== 'undefined') {
      try { speechSynthesis.cancel(); } catch (_) {}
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

  let lastFocusedInput = null;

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
      due = now; // Due immediately for quick recall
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
    const streakEl = document.getElementById('streakBadge');
    if (streakEl) streakEl.textContent = '🔥 ' + (state.streak.count || 0);
    const pronBtn = document.getElementById('pronToggleBtn');
    if (pronBtn) pronBtn.setAttribute('aria-pressed', String(!!state.prefs.pronColors));
    const dueCount = dueCards().length;
    const dueBadge = document.getElementById('dueNavBadge');
    if (dueBadge) {
      dueBadge.textContent = String(dueCount);
      dueBadge.hidden = dueCount === 0;
    }
    const route = parseRoute();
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
            <small class="mut">خطة ${state.pace} يومًا · 10 دقائق/وحدة</small>
            <h1>أهلاً بك في مسار A1 السريع</h1>
            <small class="mut">${remaining === 0 ? 'أتممت الـ 40 وحدة بالكامل!' : 'متبقي ' + remaining + ' وحدة (حوالي ' + estDays + ' يوم بالوتيرة الحالية)'}</small>
          </div>
        </div>
        <div class="statsGrid">
          <div class="statBox"><strong>${doneCount}/40</strong><span>وحدة منجزة</span></div>
          <div class="statBox"><strong>${Object.keys(state.srs).length}</strong><span>جملة محفوظة</span></div>
          <div class="statBox"><strong>${due}</strong><span>مراجعة مستحقة</span></div>
        </div>
        <a class="btn btnPrimary" href="#unit/${u.id}/0">
          ${doneCount === 0 ? 'ابدأ الوحدة 1 الآن' : 'تابع الوحدة ' + u.id}: ${esc(u.ar)} · ~10 د
        </a>
      </section>

      <section class="card">
        <div class="rowBetween">
          <div>
            <h2>تقدم المنهج الكلي</h2>
            <small class="mut">${Math.round((doneCount / 40) * 100)}% من كتاب Communication Progressive A1</small>
          </div>
          <a class="btn btnSoft" href="#units">الخريطة (40)</a>
        </div>
        <div class="progressTrack" style="margin-top:10px">
          <div class="progressFill" style="width:${Math.round((doneCount / 40) * 100)}%"></div>
        </div>
      </section>

      <section class="card">
        <div class="rowBetween">
          <div>
            <h2>مراجعة ذكية سريعة (SRS)</h2>
            <small class="mut">${due > 0 ? 'لديك ' + due + ' بطاقة جاهزة للتثبيت الآن' : 'لا توجد بطاقات متأخرة — يمكنك المراجعة الحرة بأي وقت'}</small>
          </div>
          <a class="btn btnGold" href="#review">${due > 0 ? 'راجع (' + due + ')' : 'جلسة سريعة'}</a>
        </div>
      </section>

      <section class="card">
        <h2>وتيرة الإنجاز السريع</h2>
        <small class="mut">اختر سرعتك حسب وقتك اليومي — يمكنك التغيير في أي لحظة</small>
        <div class="chipRow">
          ${[10, 20, 40].map((p) => `<button type="button" class="chip ${state.pace === p ? 'active' : ''}" data-set-pace="${p}">${p} يوم (${Math.ceil(40 / p)}/يوم)</button>`).join('')}
        </div>
        <div class="legend">
          <span><b class="sl">أحمر</b> = حرف صامت لا يُنطق</span>
          <span><b class="na">أزرق</b> = صوت أنفي</span>
        </div>
      </section>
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
        <div class="groupTitle">
          <span>المجموعة ${Number(gIdx) + 1}: ${esc(gName)}</span>
          <small class="mut">${grouped[gIdx].length} وحدات</small>
        </div>
        ${grouped[gIdx].map((u) => {
          const done = !!state.completedUnits[u.id];
          return `
            <a class="unitRow ${done ? 'done' : ''}" href="#unit/${u.id}/0">
              <div class="unitNum">${done ? '✓' : u.id}</div>
              <div class="unitInfo">
                <strong>${esc(u.ar)}</strong>
                <span lang="fr">${esc(u.fr)}</span>
              </div>
              <span class="${u.fullBook ? 'fullBadge' : 'draftBadge'}">${u.fullBook ? 'الكتاب كامل' : 'ملخص'}</span>
              <span class="pageTag">ص ${u.bookPages || u.page}</span>
            </a>
          `;
        }).join('')}
      `;
    }).join('');

    return `
      <section class="card">
        <div class="rowBetween" style="margin-bottom:10px">
          <h1>خريطة الكتاب (40 وحدة)</h1>
          <span class="pageTag">${Object.keys(state.completedUnits).length}/40</span>
        </div>
        <input type="search" class="searchBox" id="unitSearch" value="${esc(ui.search)}" placeholder="ابحث باسم الوحدة بالعربية أو الفرنسية…">
        <div class="chipRow">
          <button type="button" class="chip ${ui.filter === 'all' ? 'active' : ''}" data-filter="all">الكل (40)</button>
          <button type="button" class="chip ${ui.filter === 'todo' ? 'active' : ''}" data-filter="todo">المتبقي</button>
          <button type="button" class="chip ${ui.filter === 'done' ? 'active' : ''}" data-filter="done">المكتمل</button>
        </div>
      </section>
      ${groupHtml || '<div class="card"><p class="mut">لا توجد وحدات مطابقة لبحثك.</p></div>'}
    `;
  }

  function renderUnit(uid, stage) {
    const u = DATA.units[uid - 1];
    state.currentUnit = uid;
    state.currentStage = stage;
    save();

    const headerHtml = `
      <section class="card" style="padding:13px 15px">
        <div class="rowBetween">
          <div>
            <small class="mut">الوحدة ${u.id} من 40 · ص ${u.page} في الكتاب</small>
            <h1>${esc(u.ar)}</h1>
            <small class="mut" lang="fr">${esc(u.fr)}</small>
          </div>
          <a class="btn btnSoft" href="#book/${u.page}" title="فتح صفحة الكتاب">📖 ص ${u.page}</a>
        </div>
        <div class="stepper">
          ${STAGES.map((label, i) => `<button type="button" class="stepBtn ${i === stage ? 'active' : ''}" data-goto-stage="${i}">${i + 1}. ${label}</button>`).join('')}
        </div>
        <div class="progressTrack"><div class="progressFill" style="width:${(stage + 1) * 20}%"></div></div>
      </section>
    `;

    let bodyHtml = '';

    if (stage === 0) {
      // Stage 1: Dialogue & Audio + Local Original Video + YouTube Fallback
      const grp = u.group;
      if (!ui.videoUrls[grp] && !ui.videoChecked[grp]) {
        ui.videoChecked[grp] = true;
        videoStore(grp, null).then((f) => {
          if (f) {
            ui.videoUrls[grp] = URL.createObjectURL(f);
            render();
          }
        }).catch(() => {});
      }
      const savedSec = Number(state.unitTimes[uid] || 0);
      const vidSrc = ui.videoUrls[grp] || '';
      const fmtSec = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

      const dialogues = getDialogues(u);
      bodyHtml = `
        <section class="card">
          <div class="rowBetween" style="margin-bottom:8px;flex-wrap:wrap">
            <div>
              <h2>1. حوارات الكتاب (${dialogues.length})</h2>
              <small class="mut">اضغط على الجملة لإظهار الترجمة العربية${ui.blindListen ? ' وكشف النص الفرنسي' : ''}</small>
            </div>
            <button type="button" class="btnSoft miniAudioBtn" id="blindToggleBtn">
              ${ui.blindListen ? '👁 إظهار الفرنسي' : '🎧 وضع الاستماع'}
            </button>
          </div>
          ${dialogues.map((dlg, dIdx) => `
            <div class="dialogueHead">
              <strong lang="fr">${esc(dlg.title)}</strong>
              <button type="button" class="btnGold miniAudioBtn" data-play-dialogue="${dIdx}">
                ${ui.dialoguePlaying === String(dIdx) ? '⏹ إيقاف' : '▶ تشغيل'}
              </button>
            </div>
            ${dlg.turns.map((turn, idx) => {
              const turnKey = uid + '-' + dIdx + '-' + idx;
              const isOpen = state.prefs.autoShowAr || !!ui.dialogueArOpen[turnKey];
              const activeTurn = ui.dialogueTurn === (dIdx + '-' + idx);
              const masked = ui.blindListen && !isOpen;
              return `
                <div class="bubble ${idx % 2 === 1 ? 'alt' : ''}" style="${activeTurn ? 'outline:2px solid var(--cyan)' : ''}">
                  <div class="bubbleHead">
                    <span class="speakerTag">${esc(turn.speaker)}</span>
                    <div class="rowGap">
                      <button type="button" class="miniAudioBtn" data-speak-text="${esc(turn.fr)}" data-rate="0.75">0.75×</button>
                      <button type="button" class="miniAudioBtn" data-speak-text="${esc(turn.fr)}">🔊 اسمع</button>
                    </div>
                  </div>
                  <div class="bubbleFr ${masked ? 'blindMask' : ''}" data-toggle-turn="${dIdx}-${idx}">${frHtml(turn.fr)}</div>
                  <div class="bubbleAr" ${isOpen ? '' : 'hidden'}>${esc(turn.ar)}</div>
                </div>
              `;
            }).join('')}
          `).join('')}
        </section>

        <section class="card">
          <div class="rowBetween" style="margin-bottom:6px;flex-wrap:wrap">
            <div>
              <h2>🎥 الفيديو الأصلي (المجموعة ${grp + 1}: وحدات ${grp * 5 + 1}–${grp * 5 + 5})</h2>
              <small class="mut">${vidSrc ? 'محفوظ محليًا لهذه المجموعة' + (savedSec ? ' · بداية الوحدة عند ' + fmtSec(savedSec) : '') : 'اربط ملف MP4 من جهازك مرة واحدة للمجموعة كلها'}</small>
            </div>
            <label class="btn btnGold miniAudioBtn fileLabel">
              ${vidSrc ? 'تغيير الفيديو' : '📂 اختر ملف MP4'}
              <input type="file" id="groupVideoInput" data-group="${grp}" accept="video/*,.mp4" hidden>
            </label>
          </div>
          ${vidSrc ? `
            <video id="unitVideoEl" class="videoPlayer" controls playsinline src="${vidSrc}"></video>
            <div class="videoBar">
              ${[0.75, 0.9, 1].map((r) => `<button type="button" class="miniAudioBtn ${ui.videoRate === r ? 'btnGold' : ''}" data-vrate="${r}">${r}×</button>`).join('')}
              <button type="button" class="miniAudioBtn" data-vseek="-5">↺ 5ث</button>
              <button type="button" class="miniAudioBtn" data-vseek="5">↻ 5ث</button>
              <button type="button" class="miniAudioBtn btnGold" id="saveUnitTimeBtn">📍 احفظ بداية الوحدة</button>
              <button type="button" class="miniAudioBtn ${ui.abA !== null ? 'btnGold' : ''}" id="setLoopABtn">A${ui.abA !== null ? ' (' + fmtSec(ui.abA) + ')' : ''}</button>
              <button type="button" class="miniAudioBtn ${ui.abB !== null ? 'btnGold' : ''}" id="setLoopBBtn">B${ui.abB !== null ? ' (' + fmtSec(ui.abB) + ')' : ''}</button>
              ${(ui.abA !== null || ui.abB !== null) ? '<button type="button" class="miniAudioBtn" id="clearLoopBtn">إلغاء A-B</button>' : ''}
            </div>
          ` : ''}
          ${ui.videoNote ? `<div class="feedbackBox">${esc(ui.videoNote)}</div>` : ''}
          <details style="margin-top:10px">
            <summary>▶ أو شغّل يوتيوب (المجموعة ${grp + 1})</summary>
            <iframe class="ytFrame" loading="lazy" title="YouTube Dialogue Player"
              src="https://www.youtube-nocookie.com/embed/${esc(u.videoId)}?playsinline=1&rel=0"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
          </details>
        </section>
      `;
    } else if (stage === 1) {
      // Stage 2: Key Phrases Flashcards + SRS
      const idx = Math.min(u.cards.length, Math.max(0, ui.cardIdx));
      if (idx >= u.cards.length) {
        bodyHtml = `
          <section class="card" style="text-align:center;padding:24px 16px">
            <h2>أحسنت! مررت على جمل الوحدة العشر</h2>
            <p class="mut" style="margin:8px 0 14px">تمت جدولة الجمل في نظام المراجعة المتباعدة تلقائيًا.</p>
            <button type="button" class="btnSoft" id="restartCardsBtn">إعادة المرور على الجمل</button>
          </section>
        `;
      } else {
        const pair = u.cards[idx];
        const cardKey = u.id + '.' + idx;
        bodyHtml = `
          <section class="card">
            <div class="rowBetween">
              <h2>2. الجمل الأساسية (${idx + 1} / ${u.cards.length})</h2>
              <div class="rowGap">
                <button type="button" class="miniAudioBtn" data-speak-text="${esc(pair[0])}" data-rate="0.75">0.75×</button>
                <button type="button" class="miniAudioBtn" data-speak-text="${esc(pair[0])}">🔊 نطق</button>
              </div>
            </div>
            <div class="flashCard" id="unitFlashCard" role="button" tabindex="0">
              <div class="flashFr">${frHtml(pair[0])}</div>
              ${ui.cardFlipped
                ? `<div class="flashAr">${esc(pair[1])}</div>`
                : `<small class="mut">اضغط لإظهار المعنى العربي</small>`}
            </div>
            <div class="rateRow">
              <button type="button" class="btnAgain" data-rate-card="${cardKey}" data-grade="again">نسيتها</button>
              <button type="button" class="btnHard" data-rate-card="${cardKey}" data-grade="hard">صعبة</button>
              <button type="button" class="btnGood" data-rate-card="${cardKey}" data-grade="good">افتكرتها</button>
            </div>
          </section>
        `;
      }
    } else if (stage === 2) {
      // Stage 3: Full Book Manières de dire, Grammaire, Vocabulaire, Remarques (or concise notes)
      if (u.fullBook) {
        bodyHtml = `
          <section class="card">
            <div class="rowBetween" style="margin-bottom:10px">
              <h2>3. تعبيرات التواصل (Manières de dire)</h2>
              <a class="btn btnSoft miniAudioBtn" href="#book/${u.page}">ص ${u.bookPages || u.page}</a>
            </div>
            ${(u.manieres || []).map((m) => `
              <div class="refRow">
                <div>
                  <div class="refFr">${frHtml(m.fr)}</div>
                  <div class="refAr">${esc(m.ar)}</div>
                </div>
                <button type="button" class="miniAudioBtn" data-speak-text="${esc(m.fr)}">🔊</button>
              </div>
            `).join('')}
          </section>
          ${(u.grammarBoxes || []).map((box) => `
            <section class="card">
              <h2 style="margin-bottom:10px">📘 ${esc(box.title)}</h2>
              ${box.items.map((it) => `
                <div class="refRow">
                  <div>
                    <div class="refFr">${frHtml(it.fr)}</div>
                    <div class="refAr">${esc(it.ar)}</div>
                  </div>
                  <button type="button" class="miniAudioBtn" data-speak-text="${esc(it.fr)}">🔊</button>
                </div>
              `).join('')}
            </section>
          `).join('')}
          ${(u.vocabBoxes || []).map((box) => `
            <section class="card">
              <h2 style="margin-bottom:10px">🗂 ${esc(box.title)}</h2>
              ${box.items.map((it) => `
                <div class="refRow">
                  <div>
                    <div class="refFr">${frHtml(it.fr)}</div>
                    <div class="refAr">${esc(it.ar)}</div>
                  </div>
                  <button type="button" class="miniAudioBtn" data-speak-text="${esc(it.fr)}">🔊</button>
                </div>
              `).join('')}
            </section>
          `).join('')}
          ${(u.culturalNotes || []).length ? `
            <section class="card">
              <h2 style="margin-bottom:8px">💡 ملاحظات الكتاب</h2>
              ${u.culturalNotes.map((n) => `<div class="noteItem">${esc(n)}</div>`).join('')}
            </section>
          ` : ''}
        `;
      } else {
        bodyHtml = `
          <section class="card">
            <div class="rowBetween" style="margin-bottom:10px">
              <h2>3. خلاصة القواعد والتعبيرات</h2>
              <a class="btn btnSoft miniAudioBtn" href="#book/${u.page}">ص ${u.page}</a>
            </div>
            ${u.notes.map((n) => `<div class="noteItem">${esc(n)}</div>`).join('')}
            <div class="legend">
              <span><b class="sl">أحمر</b> = حرف صامت</span>
              <span><b class="na">أزرق</b> = صوت أنفي</span>
            </div>
          </section>
        `;
      }
    } else if (stage === 3) {
      // Stage 4: Shadowing Studio (includes verbatim dialogue lines + unit cards)
      const allLines = [];
      getDialogues(u).forEach((d) => d.turns.forEach((t) => { if (!allLines.includes(t.fr)) allLines.push(t.fr); }));
      u.cards.forEach((c) => { if (!allLines.includes(c[0])) allLines.push(c[0]); });
      const lines = allLines;
      const sel = Math.min(lines.length - 1, Math.max(0, ui.shadowIdx));
      const targetFr = lines[sel];
      bodyHtml = `
        <section class="card">
          <h2>4. استوديو الترديد (Shadowing)</h2>
          <small class="mut" style="margin-bottom:10px">اسمع الجملة، سجّل صوتك فورًا بعدها، ثم قارن نطقك</small>
          <div class="shadowList">
            ${lines.map((line, i) => `
              <button type="button" class="shadowPick ${i === sel ? 'active' : ''}" data-pick-shadow="${i}">
                <span lang="fr">${esc(line)}</span>
                <span>${i === sel ? '✓' : ''}</span>
              </button>
            `).join('')}
          </div>
          <div class="card" style="background:#111521;margin-bottom:10px">
            <div class="bubbleFr" style="margin-bottom:10px">${frHtml(targetFr)}</div>
            <div class="rowGap">
              <button type="button" class="btnSoft" data-speak-text="${esc(targetFr)}" data-rate="0.75">🐢 بطيء 0.75×</button>
              <button type="button" class="btnSoft" data-speak-text="${esc(targetFr)}">🔊 عادي 1.0×</button>
              <button type="button" class="${ui.shadowRecording ? 'btnDanger' : 'btnGold'}" id="shadowRecordBtn">
                ${ui.shadowRecording ? '<span class="recDot"></span> إيقاف التسجيل' : '🎙 سجّل صوتك'}
              </button>
            </div>
            ${ui.shadowStatus ? `<div class="feedbackBox">${esc(ui.shadowStatus)}</div>` : ''}
            ${ui.shadowUrl ? `<div style="margin-top:10px"><small class="mut">تسجيلك للمقارنة:</small><audio controls src="${ui.shadowUrl}" style="width:100%;margin-top:4px"></audio></div>` : ''}
          </div>
        </section>
      `;
    } else if (stage === 4) {
      // Stage 5: Full Book Activités (Units 1–5) or Concise Exercises (Units 6–40)
      if (u.fullBook && Array.isArray(u.activities)) {
        const stats = calcActivitiesScore(uid, u.activities);
        bodyHtml = `
          <section class="card">
            <div class="rowBetween" style="margin-bottom:10px;flex-wrap:wrap">
              <div>
                <h2>5. تمارين الكتاب الكاملة (Activités)</h2>
                <small class="mut">لوحة الحروف الفرنسية المساعدة للكتابة:</small>
              </div>
              <span class="pageTag">النتيجة: ${stats.ok} / ${stats.total}</span>
            </div>
            <div class="accentBar">
              ${['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ô', 'û', 'œ', "'"].map((ch) => `<button type="button" class="accentKey" data-insert-char="${esc(ch)}">${esc(ch)}</button>`).join('')}
            </div>
            ${u.activities.map((act) => renderActivity(uid, u, act)).join('')}
          </section>
        `;
      } else {
        let correctCount = 0;
        u.exercises.forEach((_, idx) => {
          const st = ui.quizState[uid + '-' + idx];
          if (st && st.checked && st.ok) correctCount++;
        });
        bodyHtml = `
          <section class="card">
            <div class="rowBetween" style="margin-bottom:10px">
              <h2>5. اختبار الفهم الفوري</h2>
              <span class="pageTag">النتيجة: ${correctCount} / ${u.exercises.length}</span>
            </div>
            ${u.exercises.map((ex, idx) => renderExercise(uid, ex, idx)).join('')}
          </section>
          <section class="card">
            <h2>مهمتك العملية (À vous !)</h2>
            <p style="margin:8px 0">${esc(u.mission)}</p>
            <textarea id="missionInput" rows="3" dir="ltr" placeholder="اكتب إجابتك بالفرنسية هنا…">${esc(state.missionNotes[uid] || '')}</textarea>
            <div class="rowGap" style="margin-top:8px">
              <button type="button" class="btnSoft" id="toggleModelBtn">
                ${ui.showModelAnswer ? 'إخفاء الإجابة النموذجية' : 'عرض إجابة نموذجية'}
              </button>
              <button type="button" class="btnSoft" data-speak-text="${esc(u.modelAnswer)}">🔊 اسمع النموذج</button>
            </div>
            ${ui.showModelAnswer ? `<div class="feedbackBox" lang="fr">${frHtml(u.modelAnswer)}</div>` : ''}
          </section>
        `;
      }
    }

    const footerHtml = `
      <div class="lessonFooter">
        <button type="button" class="btnSoft" id="prevStageBtn" ${stage === 0 ? 'disabled' : ''}>‹ السابق</button>
        ${stage < 4
          ? `<button type="button" class="btnPrimary" id="nextStageBtn">التالي: ${STAGES[stage + 1]} ←</button>`
          : `<button type="button" class="btnPrimary" id="completeUnitBtn">✓ إنهاء الوحدة ${uid} والانتقال للتالية</button>`}
      </div>
    `;

    return headerHtml + bodyHtml + footerHtml;
  }

  function renderExercise(uid, ex, idx) {
    const key = uid + '-' + idx;
    const st = ui.quizState[key] || { selected: null, indices: [], checked: false, ok: false };
    if (ex.type === 'mcq') {
      return `
        <div class="card" style="background:#1c1c20;margin-bottom:10px">
          <p style="margin-bottom:8px"><strong>${idx + 1}.</strong> ${esc(ex.q)}</p>
          ${ex.options.map((opt) => {
            let cls = 'quizOpt';
            if (st.checked) {
              if (opt === ex.answer) cls += ' correct';
              else if (st.selected === opt) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-mcq="${idx}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
          }).join('')}
          ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ إجابة صحيحة!' : '✕ الصحيح: ' + esc(ex.answer)} — ${esc(ex.exp)}</div>` : ''}
        </div>
      `;
    }

    // Word order builder
    const chosen = st.indices || [];
    const remaining = ex.tokens.map((t, i) => ({ t, i })).filter((x) => !chosen.includes(x.i));
    return `
      <div class="card" style="background:#1c1c20;margin-bottom:10px">
        <p style="margin-bottom:6px"><strong>${idx + 1}.</strong> ${esc(ex.q)}</p>
        <div class="wordAnswer" aria-label="إجابتك">
          ${chosen.length === 0 ? '<small class="mut">اضغط الكلمات بالأسفل لتركيب الجملة…</small>' : chosen.map((ti, pos) => `
            <button type="button" class="wordChip" data-order-remove="${idx}" data-pos="${pos}">${esc(ex.tokens[ti])}</button>
          `).join('')}
        </div>
        <div class="wordBank">
          ${remaining.map((x) => `
            <button type="button" class="wordChip" data-order-add="${idx}" data-ti="${x.i}">${esc(x.t)}</button>
          `).join('')}
        </div>
        <div class="rowGap">
          <button type="button" class="btnGold" data-order-check="${idx}" ${chosen.length === 0 ? 'disabled' : ''}>تحقق من الترتيب</button>
          <button type="button" class="btnSoft" data-order-reset="${idx}">مسح</button>
        </div>
        ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ ممتاز! تركيب سليم.' : '✕ حاول مرة أخرى أو راجع النموذج: ' + esc(ex.full)}</div>` : ''}
      </div>
    `;
  }

  function calcActivitiesScore(uid, activities) {
    let ok = 0, total = 0;
    activities.forEach((act) => {
      if (act.type === 'tf' || act.type === 'fill' || act.type === 'mcq_group') {
        total += act.items.length;
        const st = ui.quizState[act.id] || {};
        act.items.forEach((it, idx) => {
          if (act.type === 'tf' && st['ok-' + idx]) ok++;
          if (act.type === 'mcq_group' && st['ok-' + idx]) ok++;
          if (act.type === 'fill' && st.checked && st['ok-' + idx]) ok++;
        });
      } else if (act.type === 'multi' || act.type === 'order') {
        total += 1;
        if (ui.quizState[act.id]?.ok) ok += 1;
      }
    });
    return { ok, total };
  }

  function renderActivity(uid, u, act) {
    const st = ui.quizState[act.id] || {};
    const head = `<div class="actTitle"><span class="pageTag" style="margin-inline-end:6px">تمرين ${esc(act.num)}</span> ${esc(act.title)}</div>`;

    if (act.type === 'tf') {
      return `
        <div class="actBlock">
          ${head}
          ${act.items.map((it, idx) => {
            const picked = st['sel-' + idx];
            const has = typeof picked === 'boolean';
            const ok = has && picked === it.answer;
            return `
              <div class="tfRow">
                <div lang="fr" style="font-size:14px">${esc(it.q)}</div>
                <div class="tfBtns">
                  <button type="button" class="${has ? (it.answer === true ? 'correct' : (picked === true ? 'wrong' : '')) : ''}" data-tf="${esc(act.id)}" data-idx="${idx}" data-val="true">Vrai (صح)</button>
                  <button type="button" class="${has ? (it.answer === false ? 'correct' : (picked === false ? 'wrong' : '')) : ''}" data-tf="${esc(act.id)}" data-idx="${idx}" data-val="false">Faux (خطأ)</button>
                </div>
                ${has ? `<div class="feedbackBox">${ok ? '✓ صحيح!' : '✕ خطأ'} — ${esc(it.exp)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (act.type === 'fill') {
      return `
        <div class="actBlock">
          ${head}
          ${act.items.map((it, idx) => {
            const val = st['val-' + idx] || '';
            const cls = st.checked ? (st['ok-' + idx] ? 'fillInput ok' : 'fillInput bad') : 'fillInput';
            return `
              <div class="fillRow">
                <div class="fillPrompt">${esc(it.prompt)}</div>
                <input type="text" class="${cls}" data-fill-id="${esc(act.id)}" data-idx="${idx}" value="${esc(val)}" placeholder="اكتب الإجابة بالفرنسية…" autocomplete="off" autocapitalize="off">
                ${st.checked && !st['ok-' + idx] ? `<small class="mut" dir="ltr" style="color:var(--mint)">→ ${esc(it.display)}</small>` : ''}
                ${st.revealed ? `<small class="mut" dir="ltr" style="color:var(--cyan)">✓ ${esc(it.display)}</small>` : ''}
              </div>
            `;
          }).join('')}
          <div class="rowGap" style="margin-top:8px">
            <button type="button" class="btnGold" data-fill-check="${esc(act.id)}">تحقق من الإجابات</button>
            <button type="button" class="btnSoft" data-fill-reveal="${esc(act.id)}">كشف الحل</button>
          </div>
        </div>
      `;
    }

    if (act.type === 'mcq_group') {
      return `
        <div class="actBlock">
          ${head}
          ${act.items.map((it, idx) => {
            const picked = st['sel-' + idx];
            const has = typeof picked === 'string';
            return `
              <div class="tfRow">
                <div lang="fr" style="font-size:14px;margin-bottom:6px">${esc(it.q)}</div>
                ${it.options.map((opt) => {
                  let cls = 'quizOpt';
                  if (has) {
                    if (opt === it.answer) cls += ' correct';
                    else if (picked === opt) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-mcq-sub="${esc(act.id)}" data-idx="${idx}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
                }).join('')}
                ${has ? `<div class="feedbackBox">${picked === it.answer ? '✓ صحيح!' : '✕ الصحيح: ' + esc(it.answer)} — ${esc(it.exp)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (act.type === 'multi') {
      const sel = st.selected || [];
      return `
        <div class="actBlock">
          ${head}
          <div class="multiGrid">
            ${act.options.map((opt) => {
              const isSel = sel.includes(opt);
              const isRight = act.answers.includes(opt);
              let cls = 'multiChip';
              if (st.checked) {
                if (isRight) cls += ' correct';
                else if (isSel && !isRight) cls += ' wrong';
              } else if (isSel) {
                cls += ' selected';
              }
              return `<button type="button" class="${cls}" data-multi-toggle="${esc(act.id)}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
            }).join('')}
          </div>
          <button type="button" class="btnGold" data-multi-check="${esc(act.id)}">تحقق من الاختيارات (${sel.length})</button>
          ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ ممتاز! كل الاختيارات صحيحة.' : '✕ راجع العناصر المحددة بالأخضر.'} ${esc(act.exp)}</div>` : ''}
        </div>
      `;
    }

    if (act.type === 'order') {
      const chosen = st.indices || [];
      const remaining = act.tokens.map((t, i) => ({ t, i })).filter((x) => !chosen.includes(x.i));
      return `
        <div class="actBlock">
          ${head}
          <p style="margin-bottom:6px">${esc(act.q)}</p>
          <div class="wordAnswer">
            ${chosen.length === 0 ? '<small class="mut">اضغط الجمل بالترتيب الصحيح…</small>' : chosen.map((ti, pos) => `
              <button type="button" class="wordChip" data-act-order-remove="${esc(act.id)}" data-pos="${pos}">${esc(act.tokens[ti])}</button>
            `).join('')}
          </div>
          <div class="wordBank">
            ${remaining.map((x) => `
              <button type="button" class="wordChip" data-act-order-add="${esc(act.id)}" data-ti="${x.i}">${esc(x.t)}</button>
            `).join('')}
          </div>
          <div class="rowGap">
            <button type="button" class="btnGold" data-act-order-check="${esc(act.id)}" ${chosen.length === 0 ? 'disabled' : ''}>تحقق من الترتيب</button>
            <button type="button" class="btnSoft" data-act-order-reset="${esc(act.id)}">مسح</button>
          </div>
          ${st.checked ? `<div class="feedbackBox">${st.ok ? '✓ ممتاز! ترتيب سليم.' : '✕ الترتيب الصحيح: ' + esc(act.full)} — ${esc(act.exp)}</div>` : ''}
        </div>
      `;
    }

    // Open À vous !
    return `
      <div class="actBlock">
        ${head}
        <p style="margin:6px 0 8px">${esc(u.mission)}</p>
        <textarea id="missionInput" rows="3" dir="ltr" placeholder="اكتب إجابتك بالفرنسية هنا…">${esc(state.missionNotes[uid] || '')}</textarea>
        <div class="rowGap" style="margin-top:8px">
          <button type="button" class="btnSoft" id="toggleModelBtn">
            ${ui.showModelAnswer ? 'إخفاء الإجابة النموذجية' : 'عرض إجابة نموذجية'}
          </button>
          <button type="button" class="btnSoft" data-speak-text="${esc(u.modelAnswer)}">🔊 اسمع النموذج</button>
        </div>
        ${ui.showModelAnswer ? `<div class="feedbackBox" lang="fr">${frHtml(u.modelAnswer)}</div>` : ''}
      </div>
    `;
  }

  function ensureReviewQueue() {
    if (ui.reviewQueue.length > 0) return;
    const due = dueCards();
    if (due.length > 0) {
      ui.reviewQueue = due.slice(0, 20);
      return;
    }
    const studied = Object.keys(state.srs);
    if (studied.length > 0) {
      ui.reviewQueue = studied.slice(0, 10);
      return;
    }
    // Fallback quick starter deck from unit 1
    ui.reviewQueue = DATA.units[0].cards.slice(0, 8).map((_, i) => '1.' + i);
  }

  function renderReview() {
    ensureReviewQueue();
    const dueCount = dueCards().length;
    if (ui.reviewQueue.length === 0) {
      return `
        <section class="card" style="text-align:center;padding:28px 16px">
          <h1>انتهت مراجعة اليوم!</h1>
          <p class="mut" style="margin:10px 0 16px">كل البطاقات المجدولة تمت مراجعتها بنجاح.</p>
          <a class="btn btnPrimary" href="#home">العودة للوحة اليوم</a>
        </section>
      `;
    }
    const item = cardByKey(ui.reviewQueue[0]);
    if (!item) {
      ui.reviewQueue.shift();
      return renderReview();
    }
    const reverse = (item.meta.level || 0) >= 2;
    const frontHtml = reverse
      ? `<div class="flashAr">${esc(item.ar)}</div>`
      : `<div class="flashFr">${frHtml(item.fr)}</div>`;
    const backHtml = reverse
      ? `<div class="flashFr">${frHtml(item.fr)}</div>`
      : `<div class="flashAr">${esc(item.ar)}</div>`;

    return `
      <section class="card">
        <div class="rowBetween">
          <div>
            <h1>المراجعة المتباعدة (SRS)</h1>
            <small class="mut">المستحق الآن: ${dueCount} · متبقي في الجلسة: ${ui.reviewQueue.length}</small>
          </div>
          <span class="pageTag">وحدة ${item.unit.id} · مستوى ${item.meta.level || 0}</span>
        </div>
        <div class="flashCard" id="reviewFlashCard" role="button" tabindex="0">
          ${frontHtml}
          ${ui.reviewFlipped ? backHtml : '<small class="mut">اضغط لكشف الإجابة</small>'}
        </div>
        <div class="rowGap" style="justify-content:center;margin-bottom:10px">
          <button type="button" class="btnSoft" data-speak-text="${esc(item.fr)}" data-rate="0.75">🐢 0.75×</button>
          <button type="button" class="btnSoft" data-speak-text="${esc(item.fr)}">🔊 نطق الجملة</button>
        </div>
        <div class="rateRow">
          <button type="button" class="btnAgain" data-review-grade="again">نسيتها (الآن)</button>
          <button type="button" class="btnHard" data-review-grade="hard">صعبة (يوم)</button>
          <button type="button" class="btnGood" data-review-grade="good">ممتاز (${SRS_DAYS[Math.min(6, (item.meta.level || 0) + 1)]} ي)</button>
        </div>
      </section>
    `;
  }

  // IndexedDB for local book PDF & original group videos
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

  function attachVideoPlayer(uid) {
    const vid = document.getElementById('unitVideoEl');
    if (!vid) return;
    vid.playbackRate = ui.videoRate || 1;
    const saved = Number(state.unitTimes[uid] || 0);
    if (saved > 0 && vid.dataset.seekedFor !== String(uid)) {
      const seek = () => {
        try {
          if (vid.duration && saved < vid.duration) vid.currentTime = saved;
          vid.dataset.seekedFor = String(uid);
        } catch (_) {}
      };
      if (vid.readyState >= 1) seek();
      else vid.addEventListener('loadedmetadata', seek, { once: true });
    }
    vid.ontimeupdate = () => {
      if (ui.abA !== null && ui.abB !== null && ui.abB > ui.abA && vid.currentTime >= ui.abB) {
        vid.currentTime = ui.abA;
      }
    };
  }

  function renderBook(page) {
    ui.bookPage = Math.max(1, page || ui.bookPage || 8);
    if (!ui.bookUrl && !ui.bookChecked) {
      ui.bookChecked = true;
      pdfStore(null).then((f) => {
        if (f) {
          ui.bookUrl = URL.createObjectURL(f);
          render();
        }
      }).catch(() => {});
    }

    return `
      <section class="card">
        <h1>كتاب Communication A1 (نسختك)</h1>
        <small class="mut" style="margin:4px 0 10px">اختر ملف PDF من جهازك مرة واحدة ليُحفظ محليًا وتنتقل لصفحة أي وحدة مباشرة.</small>
        <div class="rowGap">
          <label class="btn btnGold fileLabel">
            📂 اختر ملف الكتاب PDF
            <input type="file" id="bookFileInput" accept="application/pdf,.pdf" hidden>
          </label>
          <select id="bookUnitJump" style="min-height:44px;border-radius:12px;background:var(--card-2);color:var(--ink);border:1px solid var(--line);padding:0 10px;max-width:100%">
            ${DATA.units.map((u) => `<option value="${u.page}" ${u.page === ui.bookPage ? 'selected' : ''}>وحدة ${u.id}: ${esc(u.ar)} (ص ${u.page})</option>`).join('')}
          </select>
        </div>
        ${ui.bookStatus ? `<div class="feedbackBox">${esc(ui.bookStatus)}</div>` : ''}
      </section>
      ${ui.bookUrl ? `
        <section class="card">
          <div class="rowBetween" style="margin-bottom:8px">
            <span>صفحة ${ui.bookPage}</span>
            <a class="btn btnSoft miniAudioBtn" href="${ui.bookUrl}#page=${ui.bookPage}" target="_blank" rel="noopener">فتح في تبويب جديد ↗</a>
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
    if (route.name === 'unit' && route.stage === 0) attachVideoPlayer(route.uid);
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
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        if (ui.shadowUrl) {
          try { URL.revokeObjectURL(ui.shadowUrl); } catch (_) {}
        }
        const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        ui.shadowUrl = URL.createObjectURL(blob);
        ui.shadowStatus = 'تم التسجيل! اضغط تشغيل لمقارنة نطقك مع الجملة الأصلية.';
        ui.shadowRecording = false;
        if (mediaStream) mediaStream.getTracks().forEach((t) => t.stop());
        render();
      };
      mediaRecorder.start();
      ui.shadowRecording = true;
      ui.shadowStatus = 'جاري التسجيل الآن… انطق الجملة ثم اضغط إيقاف.';
      render();
    } catch (err) {
      ui.shadowRecording = false;
      ui.shadowStatus = 'تعذّر الوصول للميكروفون (' + (err && err.name ? err.name : 'مرفوض') + '). تأكد من منح الإذن في المتصفح.';
      render();
    }
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const t = e.target;

    const paceBtn = t.closest('[data-set-pace],[data-pace]');
    if (paceBtn) {
      state.pace = Number(paceBtn.dataset.setPace || paceBtn.dataset.pace);
      save();
      render();
      return;
    }

    const rateChip = t.closest('#rateChips [data-rate]');
    if (rateChip) {
      state.prefs.rate = Number(rateChip.dataset.rate);
      save();
      syncModalChips();
      return;
    }

    const filterBtn = t.closest('[data-filter]');
    if (filterBtn) {
      ui.filter = filterBtn.dataset.filter;
      render();
      return;
    }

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

    const dlgPlayBtn = t.closest('[data-play-dialogue]');
    if (dlgPlayBtn) {
      const route = parseRoute();
      playDialogueSequence(DATA.units[(route.uid || 1) - 1], dlgPlayBtn.dataset.playDialogue);
      return;
    }

    const tfBtn = t.closest('[data-tf]');
    if (tfBtn) {
      const id = tfBtn.dataset.tf;
      const idx = Number(tfBtn.dataset.idx);
      const val = tfBtn.dataset.val === 'true';
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      const st = ui.quizState[id] || {};
      st['sel-' + idx] = val;
      st['ok-' + idx] = act ? val === act.items[idx].answer : false;
      ui.quizState[id] = st;
      render();
      return;
    }

    const fillChk = t.closest('[data-fill-check]');
    if (fillChk) {
      const id = fillChk.dataset.fillCheck;
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      if (act) {
        const st = ui.quizState[id] || {};
        act.items.forEach((it, idx) => {
          const userVal = normAns(st['val-' + idx] || '');
          st['ok-' + idx] = it.answers.some((a) => normAns(a) === userVal);
        });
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
      const id = mcqSub.dataset.mcqSub;
      const idx = Number(mcqSub.dataset.idx);
      const opt = mcqSub.dataset.opt;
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
      const id = multiTog.dataset.multiToggle;
      const opt = multiTog.dataset.opt;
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
        const sel = (st.selected || []).slice().sort().join('|');
        const ans = act.answers.slice().sort().join('|');
        st.checked = true;
        st.ok = sel === ans;
        ui.quizState[id] = st;
        render();
      }
      return;
    }

    const actOrdAdd = t.closest('[data-act-order-add]');
    if (actOrdAdd) {
      const id = actOrdAdd.dataset.actOrderAdd;
      const ti = Number(actOrdAdd.dataset.ti);
      const st = ui.quizState[id] || { indices: [], checked: false, ok: false };
      st.indices = (st.indices || []).concat(ti);
      st.checked = false;
      ui.quizState[id] = st;
      render();
      return;
    }

    const actOrdRem = t.closest('[data-act-order-remove]');
    if (actOrdRem) {
      const id = actOrdRem.dataset.actOrderRemove;
      const pos = Number(actOrdRem.dataset.pos);
      const st = ui.quizState[id] || { indices: [] };
      st.indices = (st.indices || []).filter((_, p) => p !== pos);
      st.checked = false;
      ui.quizState[id] = st;
      render();
      return;
    }

    const actOrdChk = t.closest('[data-act-order-check]');
    if (actOrdChk) {
      const id = actOrdChk.dataset.actOrderCheck;
      const route = parseRoute();
      const act = DATA.units[(route.uid || 1) - 1].activities.find((a) => a.id === id);
      const st = ui.quizState[id] || { indices: [] };
      if (act) {
        const built = (st.indices || []).map((i) => act.tokens[i]).join('|');
        st.checked = true;
        st.ok = built === act.answer.join('|');
        ui.quizState[id] = st;
        render();
      }
      return;
    }

    const actOrdRst = t.closest('[data-act-order-reset]');
    if (actOrdRst) {
      ui.quizState[actOrdRst.dataset.actOrderReset] = { indices: [], checked: false, ok: false };
      render();
      return;
    }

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

    const turnEl = t.closest('[data-toggle-turn]');
    if (turnEl) {
      const route = parseRoute();
      const k = (route.uid || 1) + '-' + turnEl.dataset.toggleTurn;
      ui.dialogueArOpen[k] = !ui.dialogueArOpen[k];
      render();
      return;
    }

    if (t.closest('#unitFlashCard')) {
      ui.cardFlipped = !ui.cardFlipped;
      render();
      return;
    }

    if (t.closest('#restartCardsBtn')) {
      ui.cardIdx = 0;
      ui.cardFlipped = false;
      render();
      return;
    }

    const rateCardBtn = t.closest('[data-rate-card]');
    if (rateCardBtn) {
      rateSrs(rateCardBtn.dataset.rateCard, rateCardBtn.dataset.grade);
      ui.cardIdx += 1;
      ui.cardFlipped = false;
      render();
      return;
    }

    const pickShadow = t.closest('[data-pick-shadow]');
    if (pickShadow) {
      ui.shadowIdx = Number(pickShadow.dataset.pickShadow);
      ui.shadowStatus = '';
      render();
      return;
    }

    if (t.closest('#shadowRecordBtn')) {
      toggleRecording();
      return;
    }

    const mcqBtn = t.closest('[data-mcq]');
    if (mcqBtn) {
      const route = parseRoute();
      const uid = route.uid || 1;
      const idx = Number(mcqBtn.dataset.mcq);
      const opt = mcqBtn.dataset.opt;
      const ex = DATA.units[uid - 1].exercises[idx];
      ui.quizState[uid + '-' + idx] = { selected: opt, checked: true, ok: opt === ex.answer };
      render();
      return;
    }

    const addChip = t.closest('[data-order-add]');
    if (addChip) {
      const route = parseRoute();
      const uid = route.uid || 1;
      const idx = Number(addChip.dataset.orderAdd);
      const ti = Number(addChip.dataset.ti);
      const k = uid + '-' + idx;
      const st = ui.quizState[k] || { indices: [], checked: false, ok: false };
      st.indices = st.indices.concat(ti);
      st.checked = false;
      ui.quizState[k] = st;
      render();
      return;
    }

    const remChip = t.closest('[data-order-remove]');
    if (remChip) {
      const route = parseRoute();
      const uid = route.uid || 1;
      const idx = Number(remChip.dataset.orderRemove);
      const pos = Number(remChip.dataset.pos);
      const k = uid + '-' + idx;
      const st = ui.quizState[k] || { indices: [] };
      st.indices = st.indices.filter((_, p) => p !== pos);
      st.checked = false;
      ui.quizState[k] = st;
      render();
      return;
    }

    const chkOrder = t.closest('[data-order-check]');
    if (chkOrder) {
      const route = parseRoute();
      const uid = route.uid || 1;
      const idx = Number(chkOrder.dataset.orderCheck);
      const ex = DATA.units[uid - 1].exercises[idx];
      const k = uid + '-' + idx;
      const st = ui.quizState[k] || { indices: [] };
      const built = st.indices.map((i) => ex.tokens[i]).join(' ');
      st.checked = true;
      st.ok = built === ex.answer.join(' ');
      ui.quizState[k] = st;
      render();
      return;
    }

    const rstOrder = t.closest('[data-order-reset]');
    if (rstOrder) {
      const route = parseRoute();
      const uid = route.uid || 1;
      ui.quizState[uid + '-' + rstOrder.dataset.orderReset] = { indices: [], checked: false, ok: false };
      render();
      return;
    }

    if (t.closest('#toggleModelBtn')) {
      ui.showModelAnswer = !ui.showModelAnswer;
      render();
      return;
    }

    if (t.closest('#prevStageBtn')) {
      stopAudio();
      const route = parseRoute();
      if (route.stage > 0) location.hash = '#unit/' + route.uid + '/' + (route.stage - 1);
      return;
    }

    if (t.closest('#nextStageBtn')) {
      stopAudio();
      const route = parseRoute();
      ui.cardIdx = 0;
      ui.cardFlipped = false;
      location.hash = '#unit/' + route.uid + '/' + Math.min(4, route.stage + 1);
      return;
    }

    if (t.closest('#completeUnitBtn')) {
      stopAudio();
      const route = parseRoute();
      const uid = route.uid || 1;
      const u = DATA.units[uid - 1];
      let score = 0;
      let totalQ = u.exercises.length;
      if (u.fullBook && Array.isArray(u.activities)) {
        const stats = calcActivitiesScore(uid, u.activities);
        score = stats.ok;
        totalQ = stats.total;
      } else {
        u.exercises.forEach((_, idx) => {
          if (ui.quizState[uid + '-' + idx]?.ok) score++;
        });
      }
      state.completedUnits[uid] = {
        completedAt: Date.now(),
        bestScore: score,
        totalQuestions: totalQ
      };
      // Seed unit cards into SRS if not seen yet so they appear in spaced repetition
      u.cards.forEach((_, ci) => {
        const ck = uid + '.' + ci;
        if (!state.srs[ck]) {
          state.srs[ck] = { level: 1, due: Date.now() + 86400000, reps: 1, first: todayStr() };
        }
      });
      touchStreak(uid);
      const nextId = uid < 40 ? uid + 1 : 1;
      state.currentUnit = nextId;
      state.currentStage = 0;
      ui.cardIdx = 0;
      ui.cardFlipped = false;
      ui.showModelAnswer = false;
      save();
      location.hash = uid < 40 ? '#unit/' + nextId + '/0' : '#home';
      return;
    }

    if (t.closest('#reviewFlashCard')) {
      ui.reviewFlipped = !ui.reviewFlipped;
      render();
      return;
    }

    const revGrade = t.closest('[data-review-grade]');
    if (revGrade) {
      const grade = revGrade.dataset.reviewGrade;
      const curKey = ui.reviewQueue.shift();
      if (curKey) {
        rateSrs(curKey, grade);
        if (grade === 'again') ui.reviewQueue.push(curKey);
      }
      ui.reviewFlipped = false;
      render();
      return;
    }

    if (t.closest('#blindToggleBtn')) {
      ui.blindListen = !ui.blindListen;
      render();
      return;
    }

    const vrateBtn = t.closest('[data-vrate]');
    if (vrateBtn) {
      ui.videoRate = Number(vrateBtn.dataset.vrate) || 1;
      const vid = document.getElementById('unitVideoEl');
      if (vid) vid.playbackRate = ui.videoRate;
      render();
      return;
    }

    const vseekBtn = t.closest('[data-vseek]');
    if (vseekBtn) {
      const vid = document.getElementById('unitVideoEl');
      if (vid) vid.currentTime = Math.max(0, vid.currentTime + Number(vseekBtn.dataset.vseek));
      return;
    }

    if (t.closest('#saveUnitTimeBtn')) {
      const vid = document.getElementById('unitVideoEl');
      const route = parseRoute();
      if (vid && route.uid) {
        state.unitTimes[route.uid] = Math.floor(vid.currentTime);
        ui.videoNote = 'تم حفظ بداية الوحدة ' + route.uid + ' عند الثانية ' + state.unitTimes[route.uid] + '.';
        save();
        render();
      }
      return;
    }

    if (t.closest('#setLoopABtn')) {
      const vid = document.getElementById('unitVideoEl');
      if (vid) { ui.abA = Math.floor(vid.currentTime * 10) / 10; render(); }
      return;
    }

    if (t.closest('#setLoopBBtn')) {
      const vid = document.getElementById('unitVideoEl');
      if (vid) {
        ui.abB = Math.floor(vid.currentTime * 10) / 10;
        if (ui.abA !== null && ui.abB > ui.abA) vid.currentTime = ui.abA;
        render();
      }
      return;
    }

    if (t.closest('#clearLoopBtn')) {
      ui.abA = null;
      ui.abB = null;
      render();
      return;
    }

    if (t.closest('#pronToggleBtn') || t.closest('#modalPronToggle')) {
      state.prefs.pronColors = !state.prefs.pronColors;
      save();
      render();
      return;
    }

    if (t.closest('#settingsBtn')) {
      document.getElementById('settingsModal').hidden = false;
      syncModalChips();
      return;
    }

    if (t.closest('#closeSettingsBtn') || t.id === 'settingsModal') {
      document.getElementById('settingsModal').hidden = true;
      return;
    }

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
        state = defaultState();
        ui.quizState = {};
        ui.reviewQueue = [];
        save();
        document.getElementById('settingsModal').hidden = true;
        location.hash = '#home';
        render();
      }
    }
  });

  document.addEventListener('input', (e) => {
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
      const id = e.target.dataset.fillId;
      const idx = e.target.dataset.idx;
      const st = ui.quizState[id] || {};
      st['val-' + idx] = e.target.value;
      st.checked = false;
      ui.quizState[id] = st;
    }
  });

  document.addEventListener('focusin', (e) => {
    if (e.target && (e.target.classList?.contains('fillInput') || e.target.id === 'missionInput')) {
      lastFocusedInput = e.target;
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'bookUnitJump') {
      ui.bookPage = Number(e.target.value) || 8;
      location.hash = '#book/' + ui.bookPage;
    }
    if (e.target.id === 'groupVideoInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const grp = Number(e.target.dataset.group);
      videoStore(grp, file).then(() => {
        if (ui.videoUrls[grp]) { try { URL.revokeObjectURL(ui.videoUrls[grp]); } catch (_) {} }
        ui.videoUrls[grp] = URL.createObjectURL(file);
        ui.videoNote = 'تم ربط الفيديو وحفظه محليًا للمجموعة ' + (grp + 1) + '!';
        render();
      }).catch(() => {
        ui.videoUrls[grp] = URL.createObjectURL(file);
        ui.videoNote = 'تم فتح الفيديو لهذه الجلسة.';
        render();
      });
    }
    if (e.target.id === 'bookFileInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      pdfStore(file).then(() => {
        if (ui.bookUrl) { try { URL.revokeObjectURL(ui.bookUrl); } catch (_) {} }
        ui.bookUrl = URL.createObjectURL(file);
        ui.bookStatus = 'تم حفظ الكتاب محليًا في المتصفح!';
        render();
      }).catch(() => {
        ui.bookUrl = URL.createObjectURL(file);
        ui.bookStatus = 'تم فتح الكتاب لهذه الجلسة.';
        render();
      });
    }
    if (e.target.id === 'importInput') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      file.text().then((txt) => {
        const parsed = JSON.parse(txt);
        if (parsed && typeof parsed === 'object' && parsed.completedUnits) {
          state = Object.assign(defaultState(), parsed);
          save();
          document.getElementById('settingsModal').hidden = true;
          render();
        }
      }).catch(() => alert('ملف غير صالح.'));
    }
  });

  window.addEventListener('hashchange', () => {
    stopAudio();
    ui.cardIdx = 0;
    ui.cardFlipped = false;
    ui.showModelAnswer = false;
    ui.shadowStatus = '';
    ui.abA = null;
    ui.abB = null;
    ui.videoNote = '';
    render();
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  }

  render();
})();
