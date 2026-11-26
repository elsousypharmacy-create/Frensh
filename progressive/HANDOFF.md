# Progressive handoff

Updated 2026-11-26.

## Application

- Repository is elsousypharmacy-create/Frensh, branch main.
- Application path is /progressive/.
- A1 reference application is /a1/. Its handoff is a1/HANDOFF.md.
- The course schedules 40 communication units, 46 grammar lessons and 29 vocabulary lessons over 40 study days.
- app.js owns course state and routes. data.js owns the bilingual cards.
- lesson-reader.js owns embedded books, audio and navigation.
- app.css supplies the Pas de Sousi visual styling.

## Latest changes

- The home header contains a gear linking to #settings and a lowercase i linking to #help.
- #settings saves Arabic or French UI preference in state.language.
- #help provides usage instructions in the selected language.
- Language switches update page direction. Educational Arabic explanations and translations remain part of the bilingual course content.
- Common navigation and practice controls have French labels. Some detailed course and reader messages still need French translation.
- Preferences and progress share the existing localStorage key sousi-progressive-v1. Preserve that key and existing card IDs.
- Language selection survives reload and does not reset course progress.
- The settings panel and instructions follow the existing in-app route system.

## Books and audio

- Books open in #reader/<assignment key>. Communication and vocabulary use the embedded PDF reader.
- Grammar and examination documents use embedded third-party viewers. Their source availability affects rendering.
- Users can select a local PDF in the reader. IndexedDB retains it on the device.
- Publisher audio is streamed through sousi-progressive-reader.elsousypharmacy.workers.dev.
- Worker source is services/reader.mjs. ZIP track offsets are in services/tracks.mjs.
- Media still requires an internet connection.
- Course answers and completion checks are local to the current browser/device.

## Verification

Browser checks cover Arabic and French settings, help routes, reload persistence and mobile width.
Earlier reader checks cover saved pages and answers, book/audio navigation and interactive questions.
The course completion checklist records user-confirmed work. The application does not automatically grade every original book exercise.

## Deployment

GitHub Pages deploys main. After publishing, verify index.html and versioned app.js/app.css contain the current settings version.
