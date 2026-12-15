FORM — Training Log

This is a local-first progressive web app (PWA). No external libraries, account, database server, analytics, or cloud sync. Workout and bodyweight records live in local browser storage. The provided starter routines are editable, and pounds are used throughout. Default goal 145 lb, adjustable in Settings.

INSTALL ON IPHONE
1. Unzip this package. Host the contents of the folder on any static HTTPS web host (for example GitHub Pages or Netlify). The files must stay together, and index.html must be served at the root of the app folder. Hosting serves the app code; your workout data is not uploaded by this app.
2. Open the published URL in Safari on the iPhone. Tap Share, then Add to Home Screen (look under More if needed); enable Open as Web App if offered. Open FORM from its icon.
3. Open the app online once to cache its assets. It can then run offline. For reliable backup, export JSON from Settings periodically. A browser preview or a file opened directly on iOS may not support persistence or home-screen installation.

DESKTOP TEST
In this folder, run python3 -m http.server 8000 and visit http://localhost:8000. The service worker works on localhost, as well as HTTPS. The separate standalone HTML preview can also be opened directly in a normal desktop browser; file:// storage behavior varies.

USAGE
Workout: choose Upper/Lower/Push/Pull/Legs, edit the routine, start and complete sets. Enter weight (0 for unweighted bodyweight), reps, optional RIR. Tap the check to log a set. Tap set number to mark warm-up or delete. The last logged sets prefill the next workout. Finish saves checked sets and notes to Calendar; the next split is automatically selected.
Progress: compare top working weight, volume, estimated 1RM, reps, and weekly working sets. The e1RM uses Epley for 1–12 reps. For bodyweight or assisted lifts, the recorded external load may not reflect actual work. For unilateral or dumbbell exercises, use a consistent convention.
Bodyweight: one entry per date, goal tracking, 7-day rolling average, and recent history. Settings includes editable rest and goal, JSON backup/restore, and CSV export.

LIMITATIONS
No native iOS binary or Apple Health/Calendar integration; the calendar is built into FORM. iOS may suspend timers or notifications when the app is backgrounded or screen is locked; elapsed/rest times are computed from timestamps and correct when returning. No guaranteed background alarm. Data can be lost if browser storage is removed, so export backups. Import replaces all current app data. The app does not read the old Google Sheet automatically.
