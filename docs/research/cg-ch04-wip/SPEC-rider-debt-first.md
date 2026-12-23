# SPEC — MATHS RUN 158, DEBT-FIRST RIDER (SVG audit ch.3 + VLM sweep ch.1)

You are the DEBT-FIRST RIDER agent of the LockIn maths lane RUN 158 (repo
/home/z/my-project). You have TWO browser-based quality debts to pay, IN
ORDER, against the LIVE site. HARD TIMEBOX: 35 minutes total — when it
expires, stop and report honestly what completed. NEVER touch files under
docs/research/cg-ch04-wip/ or any part-cg40*.ts file (authoring seats are in
flight). Never run git commands. Never run any build command (bun run build /
next build are FORBIDDEN — the orchestrator builds later). Never write to
docs/project/* ledgers (the orchestrator owns them).

BACKGROUNDS TO READ FIRST (they hold the plumbing to reuse):
- /home/z/my-project/docs/research/cg-ch03-wip/RIDER156_VLM_NOTE.md (the
  capture plumbing: warm the URL with curl BEFORE agent-browser open; run
  `agent-browser close` before EACH open; viewport 1280x900; figure crops by
  viewport-scroll; the z-ai vision CLI shape)
- /home/z/my-project/scripts/e2e-cg3.sh (the server-guard + route patterns)
- /home/z/my-project/scripts/audit-svg-overlaps-expanded.sh (the SVG overlap
  detector: `bash scripts/audit-svg-overlaps-expanded.sh <lessonId> ...`
  routes cg-* to http://localhost:3000/book/coordinate-geometry/lesson)
- /home/z/my-project/scripts/audit_vlm_geo147.sh (the z-ai vision CLI shape)

DEV SERVER: use the e2e-cg3.sh guard — if curl on http://localhost:3000/
fails, start `setsid nohup node .next/standalone/server.js >
/tmp/prod-server.log 2>&1 &` from /home/z/my-project and wait for 200s. (If
.next/standalone/server.js is missing, start the dev server instead:
`setsid nohup bun run dev > dev.log 2>&1 &` from /home/z/my-project.) Never
kill a server you did not start unless it is wedged (EADDRINUSE +
HTTP-dead), in which case kill it and start one fresh.

DEBT 1 — THE 24-SVG EXPANDED AUDIT on the three shipped ch.3 lessons
(0 issues REQUIRED):
- Lesson ids: cg-one-equation-two-lines, cg-angle-bisectors-of-a-pair,
  cg-homogenization-curves-through-origin.
- Run: bash scripts/audit-svg-overlaps-expanded.sh cg-one-equation-two-lines
  cg-angle-bisectors-of-a-pair cg-homogenization-curves-through-origin
- Expect per-lesson JSON under /tmp/overlap-audit/. TOTAL ACROSS ALL THREE:
  0 issues required.
- If issues appear: read the flagged coordinates, open the shipped source
  /home/z/my-project/src/data/library/books/mathematics/coordinate-geometry/
  ch-03.ts, fix ONLY the flagged SVG label/badge positions at source (move
  labels into verified-clear bands, raise badge sizes to >=10.5, re-home
  clipped text; NEVER change any mathematical value, quiz answer, or
  non-SVG text), then RE-RUN the audit for that lesson until 0. If the
  browser process dies mid-audit, restart the server and redo that lesson
  (one server life per lesson, the OOM wall). Record per-lesson counts.

DEBT 2 — THE ch.1 VLM SWEEP (dark on 1 lesson + light on the 5 remaining),
per the RIDER156 note plumbing:
- Already light-swept (do NOT redo light):
  cg-the-centres-of-a-triangle-in-coordinates. YOUR sweep: DARK theme on
  that lesson first (toggle dark via the site's theme toggle or localStorage
  as the plumbing shows; if dark capture fails after 2 honest attempts, log
  the blocker and move on), then LIGHT theme on these five:
  cg-axes-quadrants-and-the-address-of-a-point,
  cg-distance-section-and-the-area-of-a-polygon,
  cg-polar-coordinates, cg-locus-and-its-equation, cg-cartesian-coordinates.
- Plumbing per capture run: `agent-browser close` first; curl-warm the lesson
  URL (expect 200); `agent-browser open <url>`; wait networkidle + 1200ms;
  verify location.pathname ends with the lesson id (else NAV FAIL — retry
  once after close+warm, then skip); scroll-capture each rendered <svg>
  figure crop to /tmp/fig/<lesson>-<n>.png (the note's viewport-scroll
  method); batch the crops into as few z-ai vision calls as possible with an
  audit prompt asking per figure: PASS/FAIL + one-line reason, checking
  (a) no text overlap or clipping, (b) labels legible at page scale,
  (c) numbering badges legible, (d) dark-mode contrast (dark sweep only),
  (e) geometry matches its caption.
- Budget: ~4 minutes per lesson max. If the timebox expires mid-sweep, stop
  and report exactly which lessons/crops were vision-checked with their
  PASS/FAIL results, and what rides the next fire.
- If a figure FAILS with a REAL defect (overlap/clip/illegible/
  geometry-wrong): fix at source in
  /home/z/my-project/src/data/library/books/mathematics/coordinate-geometry/
  ch-01.ts (label re-homes and size floors ONLY — never change mathematical
  values, quiz answers, or non-SVG text), then re-capture and re-check that
  one figure. Report each fix.

RULES: no token/credential anywhere; no git; no builds; if agent-browser or
the server fails twice in a row on one step, log and move to the next step.

FINAL REPLY: a compact report — DEBT 1: per-lesson issue counts before/after
+ any fixes made; DEBT 2: per-lesson capture counts, vision verdicts
(PASS/FAIL per figure), any source fixes; timebox status; anything riding
the next fire.
