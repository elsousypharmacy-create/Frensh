import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const COMM_DIR = path.resolve(import.meta.dirname, '..');

function loadWindowScript(relPath, sandbox) {
  const code = fs.readFileSync(path.join(COMM_DIR, relPath), 'utf8');
  vm.runInContext(code, sandbox);
}

// 1. Validate data/units.js & data/pronunciation.js in clean VM
const sandbox = vm.createContext({ window: {} });
loadWindowScript('data/pronunciation.js', sandbox);
loadWindowScript('data/units.js', sandbox);
for (let g = 1; g <= 8; g++) {
  loadWindowScript(`data/full_g${g}.js`, sandbox);
}
loadWindowScript('data/verbs.js', sandbox);
loadWindowScript('data/seance_audio.js', sandbox);
loadWindowScript('data/seance_memory.js', sandbox);

const { COMM_DATA, COMM_PRON, COMM_VERBS, COMM_SEANCE_AUDIO, COMM_SEANCE_MEMORY } = sandbox.window;
assert.ok(COMM_SEANCE_MEMORY && COMM_SEANCE_MEMORY.seances && COMM_SEANCE_MEMORY.seances[1] && COMM_SEANCE_MEMORY.seances[2], 'COMM_SEANCE_MEMORY must cover Seance 1 and 2');
assert.equal(Object.keys(COMM_SEANCE_MEMORY.seances[1].slides).length, 9, 'Seance 1 memory metadata must cover all 9 slides');
assert.equal(Object.keys(COMM_SEANCE_MEMORY.seances[2].slides).length, 15, 'Seance 2 memory metadata must cover all 15 slides');
assert.ok(Object.keys(COMM_SEANCE_MEMORY.phraseHooks || {}).length >= 50, 'phraseHooks must contain >= 50 curated Egyptian-Arabic hooks');
for (const sNum of [1, 2]) {
  const sm = COMM_SEANCE_MEMORY.seances[sNum];
  for (const imgRel of [sm.heroImg, ...Object.values(sm.slides).map((sl) => sl.img)]) {
    const imgFile = path.join(COMM_DIR, imgRel.replace('./', ''));
    assert.ok(fs.existsSync(imgFile) && fs.statSync(imgFile).size > 10000, `Missing or small seance illustration ${imgFile}`);
  }
}
for (const [num, expectedCount] of [[1, 366], [2, 611]]) {
  assert.ok(COMM_SEANCE_AUDIO && COMM_SEANCE_AUDIO[num] && COMM_SEANCE_AUDIO[num].dir, `COMM_SEANCE_AUDIO[${num}] must define dir`);
  const ids = COMM_SEANCE_AUDIO[num].ids || [];
  assert.equal(ids.length, expectedCount, `Séance ${num} audio must cover all ${expectedCount} phrases`);
  ids.forEach((k) => {
    const p = path.join(COMM_DIR, COMM_SEANCE_AUDIO[num].dir.replace('./', ''), k + '.mp3');
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 1000, `Missing or corrupt sliced MP3 for s${num}/${k}: ${p}`);
  });
}
assert.ok(COMM_DATA, 'window.COMM_DATA must be defined');
assert.ok(COMM_VERBS && Array.isArray(COMM_VERBS.verbs) && COMM_VERBS.verbs.length >= 20, 'COMM_VERBS must contain >= 20 A1 verbs');
assert.ok(Array.isArray(COMM_VERBS.dailySchedule) && COMM_VERBS.dailySchedule.length === 40, 'COMM_VERBS.dailySchedule must have 40 days');
for (let d = 1; d <= 40; d++) {
  const dv = COMM_VERBS.forDay(d);
  assert.ok(dv && dv.verb && dv.verb.id && dv.verb.inf, `Day ${d} missing valid scheduled verb`);
}
COMM_VERBS.verbs.forEach((v) => {
  assert.ok(v.id && v.cat && v.inf && v.ar && Array.isArray(v.forms) && v.forms.length >= 4 && v.example?.fr && v.example?.ar, `Verb ${v.id} incomplete`);
});
assert.equal(COMM_DATA.groups.length, 8, 'Must have 8 book groups');
assert.equal(COMM_DATA.videos.length, 8, 'Must have 8 YouTube playlist/video IDs');
assert.equal(COMM_DATA.units.length, 40, 'Must have all 40 units');

let totalCards = 0;
let totalExercises = 0;
COMM_DATA.units.forEach((u, idx) => {
  assert.equal(u.id, idx + 1, `Unit ID mismatch at ${idx}`);
  assert.ok(u.fr && u.ar, `Unit ${u.id} missing fr/ar title`);
  assert.ok(u.page >= 8, `Unit ${u.id} missing valid page`);
  assert.ok(u.videoId && u.videoId.length >= 6, `Unit ${u.id} missing videoId`);
  assert.ok(u.dialogue.length >= (u.id <= 5 ? 6 : 4), `Unit ${u.id} dialogue too short`);
  assert.ok(u.cards.length >= 10, `Unit ${u.id} must have >= 10 cards`);
  assert.ok(u.notes.length >= 1, `Unit ${u.id} must have notes`);
  assert.ok(u.exercises.length >= 4, `Unit ${u.id} must have >= 4 exercises`);
  assert.ok(u.exercises.some((ex) => ex.type === 'order'), `Unit ${u.id} must have a word-order exercise`);
  assert.ok(u.mission && u.modelAnswer, `Unit ${u.id} missing mission/modelAnswer`);

  const stripHtml = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/‿/g, '');
  u.cards.forEach(([fr]) => {
    const rendered = stripHtml(COMM_PRON.render(fr, true));
    assert.equal(rendered, fr, `Pronunciation text mismatch for "${fr}": got "${rendered}"`);
  });
  u.dialogue.forEach((turn) => {
    const rendered = stripHtml(COMM_PRON.render(turn.fr, true));
    assert.equal(rendered, turn.fr, `Pronunciation dialogue mismatch for "${turn.fr}": got "${rendered}"`);
  });

  if (u.id <= 40) {
    assert.equal(u.fullBook, true, `Unit ${u.id} must have fullBook=true`);
    assert.ok(Array.isArray(u.dialogues) && u.dialogues.length >= 1, `Unit ${u.id} missing full dialogues`);
    assert.ok(Array.isArray(u.manieres) && u.manieres.length >= 2, `Unit ${u.id} missing manieres`);
    assert.ok(Array.isArray(u.grammarBoxes) && u.grammarBoxes.length >= 1, `Unit ${u.id} missing grammarBoxes`);
    assert.ok(Array.isArray(u.vocabBoxes) && u.vocabBoxes.length >= 1, `Unit ${u.id} missing vocabBoxes`);
    assert.ok(Array.isArray(u.activities) && u.activities.length >= 3, `Unit ${u.id} missing full activities`);
    u.vocabBoxes.forEach((b, bi) => {
      assert.ok(Array.isArray(b.items) && b.items.length >= 1, `Unit ${u.id} vocabBox ${bi} empty`);
      b.items.forEach((it, ii) => {
        assert.ok(it && typeof it.fr === 'string' && it.fr.trim() && typeof it.ar === 'string' && it.ar.trim(), `Unit ${u.id} vocabBox ${bi}[${ii}] must be 1-to-1 { fr, ar }`);
      });
    });
    u.dialogues.forEach((d, di) => {
      assert.ok(d.turns.length >= 3, `Unit ${u.id} dialogue "${d.title}" too short`);
      assert.ok(u.grammarBoxes.some((b) => b.dlgIdx === undefined || b.dlgIdx === di), `Unit ${u.id} dlg ${di} missing grammarBox`);
      assert.ok(u.vocabBoxes.some((b) => b.dlgIdx === undefined || b.dlgIdx === di), `Unit ${u.id} dlg ${di} missing vocabBox`);
      assert.ok(u.manieres.some((m) => m.dlgIdx === undefined || m.dlgIdx === di), `Unit ${u.id} dlg ${di} missing maniere`);
      assert.ok(u.activities.some((a) => a.dlgIdx === undefined || a.dlgIdx === di), `Unit ${u.id} dlg ${di} missing activity`);
      let prevStart = -1;
      d.turns.forEach((turn, ti) => {
        const rendered = stripHtml(COMM_PRON.render(turn.fr, true));
        assert.equal(rendered, turn.fr, `Full dialogue spacing mismatch for "${turn.fr}": got "${rendered}"`);
        assert.ok(Array.isArray(turn.clip) && turn.clip.length === 2 && turn.clip[0] >= 0 && turn.clip[1] > turn.clip[0], `Unit ${u.id} d${di}.t${ti} invalid clip`);
        assert.ok(turn.clip[0] >= prevStart, `Unit ${u.id} d${di}.t${ti} clip start ${turn.clip[0]} < prevStart ${prevStart}`);
        prevStart = turn.clip[0];
      });
    });
    u.activities.forEach((act) => {
      assert.ok(act.id && act.type, `Unit ${u.id} activity missing id/type`);
      if (act.type === 'tf') assert.ok(act.items.every((it) => typeof it.answer === 'boolean' && it.ar));
      else if (act.type === 'fill') assert.ok(act.items.every((it) => Array.isArray(it.answers) && it.answers.length >= 1 && it.ar));
      else if (act.type === 'mcq_group') assert.ok(act.items.every((it) => it.options.includes(it.answer) && it.ar));
      else if (act.type === 'multi') assert.ok(act.answers.every((a) => act.options.includes(a)) && act.ar);
      else if (act.type === 'order') assert.equal(act.tokens.slice().sort().join('|'), act.answer.slice().sort().join('|'));
      else if (act.type !== 'open') assert.fail(`Unknown activity type ${act.type}`);
    });
    u.dialogues.forEach((d) => {
      assert.ok(d.audio && d.audio.startsWith('./audio/'), `Unit ${u.id} dialogue "${d.title}" missing native MP3 audio`);
      const audioPath = path.join(COMM_DIR, d.audio.replace('./', ''));
      assert.ok(fs.existsSync(audioPath) && fs.statSync(audioPath).size > 60000, `Audio file missing or clipped/too small: ${audioPath}`);
      if (d.audio.endsWith('u1_d1.mp3')) {
        assert.ok(fs.statSync(audioPath).size > 250000, 'u1_d1.mp3 must be full 36s track (>250KB)');
      }
      assert.ok(d.turns.every((t) => Array.isArray(t.clip) && t.clip.length === 2 && t.clip[0] >= 0 && t.clip[1] > t.clip[0]), `Unit ${u.id} dialogue "${d.title}" missing valid turn clip [start, end]`);
      assert.ok(d.image && d.image.startsWith('./img/'), `Unit ${u.id} dialogue "${d.title}" missing illustration`);
      const imgPath = path.join(COMM_DIR, d.image.replace('./', ''));
      assert.ok(fs.existsSync(imgPath) && fs.statSync(imgPath).size > 10000, `Image file missing or too small: ${imgPath}`);
    });
    if (u.id === 2) {
      const ex3 = u.activities.find((a) => a.id === 'u2_p15_3');
      assert.ok(ex3 && ex3.image === './img/u2_ex3.jpg', 'Unit 2 ex3 must reference ./img/u2_ex3.jpg');
      const ex3Path = path.join(COMM_DIR, 'img/u2_ex3.jpg');
      assert.ok(fs.existsSync(ex3Path) && fs.statSync(ex3Path).size > 10000, 'u2_ex3.jpg must exist and be > 10 KB');
    }
  }

  u.exercises.forEach((ex, ei) => {
    if (ex.type === 'mcq') {
      assert.ok(ex.options.includes(ex.answer), `Unit ${u.id} ex ${ei} answer not in options`);
      assert.equal(new Set(ex.options).size, ex.options.length, `Unit ${u.id} ex ${ei} duplicate options`);
    } else if (ex.type === 'order') {
      assert.ok(ex.tokens.length >= 3, `Unit ${u.id} order ex too short`);
      assert.equal(ex.tokens.slice().sort().join('|'), ex.answer.slice().sort().join('|'), `Unit ${u.id} order tokens mismatch`);
    } else {
      assert.fail(`Unknown exercise type ${ex.type}`);
    }
    totalExercises++;
  });
  totalCards += u.cards.length;
});
assert.ok(totalCards >= 400, 'Total cards across 40 units must be >= 400');

// 2. Validate pronunciation rendering, syllables & XSS escaping
assert.ok(COMM_PRON && typeof COMM_PRON.render === 'function' && typeof COMM_PRON.syllables === 'function', 'COMM_PRON.render and .syllables required');
const mapped = COMM_PRON.render("Je voudrais un croissant, s'il vous plaît.", true);
assert.ok(mapped.includes('class="na"') || mapped.includes('class="sl"'), 'Mapped sentence should highlight nasal/silent');
const sylOut = COMM_PRON.syllables('Merci beaucoup ! <script>alert(1)</script>', true);
assert.ok(sylOut.includes('sylSep') && !sylOut.includes('<script>'), 'Syllables must include sylSep and escape HTML');
const madameSyl = COMM_PRON.syllables('Madame ?', true);
assert.ok(!madameSyl.includes('| </span>?'), 'Standalone punctuation must NOT have pipe separator before it');
const plain = COMM_PRON.render('Bonjour <script>alert(1)</script>', false);
assert.ok(!plain.includes('<script>'), 'Must escape HTML when disabled');
const heuristic = COMM_PRON.render('Bonjour monsieur <img onerror=x>', true);
assert.ok(!heuristic.includes('<img'), 'Must escape HTML when enabled');
assert.ok(heuristic.includes('class="na"'), 'Fallback heuristic should highlight nasal "on" in Bonjour');
for (const nonNasal of ['madame', 'une', 'monsieur', 'pomme', 'semaine']) {
  const out = COMM_PRON.render(nonNasal, true);
  assert.ok(!out.includes('class="na"'), `"${nonNasal}" must NOT be marked nasal: ${out}`);
}

// 3. Validate manifest.json & sw.js scope + relative paths + zero secrets
const manifest = JSON.parse(fs.readFileSync(path.join(COMM_DIR, 'manifest.json'), 'utf8'));
assert.equal(manifest.start_url, './', 'manifest start_url must be ./');
assert.equal(manifest.scope, './', 'manifest scope must be ./');
assert.ok(manifest.icons.every((ic) => ic.src.startsWith('./')), 'manifest icon paths must be relative');
assert.ok(fs.existsSync(path.join(COMM_DIR, 'logo.png')), 'communication/logo.png must exist');

const swCode = fs.readFileSync(path.join(COMM_DIR, 'sw.js'), 'utf8');
assert.ok(swCode.includes('self.registration.scope'), 'sw.js must restrict fetch interception to registration scope');
assert.ok(!/['"]\/(?!\/)/.test(swCode), 'sw.js must not hardcode root-absolute paths');

const html = fs.readFileSync(path.join(COMM_DIR, 'index.html'), 'utf8');
for (const ref of [
  './manifest.json', './logo.png', './styles.css?v=28', './data/pronunciation.js?v=28',
  './data/units.js?v=28', './data/full_g1.js?v=28', './data/full_g2.js?v=28',
  './data/full_g3.js?v=28', './data/full_g4.js?v=28', './data/full_g5.js?v=28',
  './data/full_g6.js?v=28', './data/full_g7.js?v=28', './data/full_g8.js?v=28',
  './data/verbs.js?v=28', './data/seance_audio.js?v=28', './data/seance_memory.js?v=28', './app.js?v=28', 'href="#verbs"', 'href="#seances"', 'family=Cairo'
]) {
  assert.ok(html.includes(ref), `index.html missing expected reference ${ref}`);
}
assert.ok(!html.includes('id="notesModal"'), 'index.html must NOT contain #notesModal');
assert.ok(!html.includes('href="#book"'), 'index.html bottomNav must NOT include #book');
assert.ok(!/(?:href|src)=["']\/(?!\/)/.test(html), 'index.html must not contain root-absolute / paths');

assert.ok(html.includes('id="fontSizeChips"') && html.includes('data-font-size="xl"'), 'index.html must include fontSizeChips settings');

const cssCode = fs.readFileSync(path.join(COMM_DIR, 'styles.css'), 'utf8');
assert.ok(cssCode.includes('100dvh') && cssCode.includes('overflow: hidden') && cssCode.includes('.a1CardFooter') && cssCode.includes('.stageTabs') && cssCode.includes('.todayHero') && cssCode.includes('.wordChips') && cssCode.includes('.vocabRow') && cssCode.includes('.fullBadge') && cssCode.includes('.iosRowMeta') && cssCode.includes('.bookItemFoot') && cssCode.includes('--shell-max') && cssCode.includes('--fs:') && cssCode.includes('@media (min-width: 580px)') && cssCode.includes('html[data-font="xl"]') && cssCode.includes('.homeSecHead') && cssCode.includes('.actStream') && cssCode.includes('.actCard') && cssCode.includes('.seanceTopbar') && cssCode.includes('.seanceInfoBtn') && cssCode.includes('.seanceTip') && cssCode.includes('.seanceBanner') && cssCode.includes('.seanceMemoryCard') && cssCode.includes('.seanceModeBar') && cssCode.includes('.sprintTimerBar') && cssCode.includes('.seanceHeroCard') && cssCode.includes('.favCard'), 'styles.css must lock mobile app-shell viewport and include v28 luminous seances, favorites & sprint primitives');
assert.ok(/\.audioScrub\s*\{[^}]*direction:\s*ltr/.test(cssCode), '.audioScrub must set direction: ltr');
assert.ok(!cssCode.includes('#0d0f15'), 'styles.css must not contain legacy #0d0f15 backgrounds');

const appCode = fs.readFileSync(path.join(COMM_DIR, 'app.js'), 'utf8');
for (const stTitle of ['الحوار', 'الكلمات', 'التعبيرات', 'القواعد', 'التمرين', 'Manières de dire', 'Grammaire', 'Vocabulaire', 'Remarque culturelle', 'syncChatToAudio', 'requestAnimationFrame', 'scrollIntoView', 'toggleDlgArBtn', 'todayHero', 'stageTabs', 'renderBookItem', 'vocabRow', 'reviewSessionDone', 'checked-', 'showVideoModal', 'fullBadge', 'restartReviewBtn', 'applyPrefs', 'fontSize', 'actStream', 'renderScrollActivityCard', 'data-scroll-act', 'data-fill-check-all', 'prevFocusScroll', 'renderSeancesList', 'renderSeanceViewer', 'loadSeanceContent', 'playSeanceAudio', 'COMM_SEANCE_AUDIO', 'COMM_SEANCE_MEMORY', 'seanceInfoBtn', 'مقدمة الحصة', 'loadSeancesIndex', 'a1-done', 'seanceMemoryCard', 'renderActiveRecallSprint', 'toggleFavorite', 'seanceFavBtn', 'seanceModeBar', 'renderFavoritesPanel']) {
  assert.ok(appCode.includes(stTitle), `app.js missing expected stage/marker ${stTitle}`);
}
new vm.Script(appCode, { filename: 'app.js' });
new vm.Script(swCode, { filename: 'sw.js' });
assert.ok(appCode.includes("register('./sw.js', { scope: './' })"), 'app.js must register ./sw.js with scope ./');

const RAW_EMOJI_RE = /🔊|🎬|🎧|📖|🔥|⚙|📚|⚡|🎙|📂|💡|📘|🃏|💬|✨|🎉/;
assert.ok(!RAW_EMOJI_RE.test(html), 'index.html must not contain raw UI emojis');
assert.ok(!RAW_EMOJI_RE.test(appCode), 'app.js must not contain raw UI emojis');

for (const fname of ['index.html', 'styles.css', 'app.js', 'sw.js', 'manifest.json', 'data/units.js', 'data/full_g1.js', 'data/full_g2.js', 'data/full_g3.js', 'data/full_g4.js', 'data/full_g5.js', 'data/full_g6.js', 'data/full_g7.js', 'data/full_g8.js', 'data/pronunciation.js', 'data/verbs.js', 'data/seance_memory.js']) {
  const txt = fs.readFileSync(path.join(COMM_DIR, fname), 'utf8');
  assert.ok(!/AIza[0-9A-Za-z_-]{20,}|sk-[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{20,}/.test(txt), `Potential secret found in ${fname}`);
  if (fname.startsWith('data/full_g') || fname === 'data/seance_memory.js') {
    assert.ok(!RAW_EMOJI_RE.test(txt), `${fname} must not contain raw UI emojis`);
  }
}

console.log(`PASS: 40 units, ${totalCards} cards, ${totalExercises} exercises, ${COMM_PRON.count} pron entries, manifest/SW scope & security checks ok.`);
