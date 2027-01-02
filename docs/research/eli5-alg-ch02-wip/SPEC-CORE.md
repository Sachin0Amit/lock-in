# ELI5 RETROFIT RUN 15 — ALGORITHMS SWARM SEAT CONTRACT (shared by all seats)

MISSION: Re-voice ONE lesson of the LockIn Library's digital-logic-design
book in ELI5 pedagogy ("explain it like I'm five"). The lesson lives in one
TypeScript part file. You rewrite ONLY the human-language strings, in
place. Everything mechanical stays byte-identical. This is a VOICE pass,
never a content cut: every fact, number, figure, exercise, quiz and
solution survives.

READ FIRST (in this order, all absolute paths):
1. /home/z/my-project/docs/project/ELI5_PEDAGOGY.md — the binding
   standard (the seven laws, the never-touch list, the re-voice
   surface, the worked example).
2. This file (the shared seat contract).
3. Your pin record: pins-dld<SEAT>.txt in this wip directory — the
   mechanical never-touch census for YOUR lesson.
4. Your seat brief: spec-seat-dld<SEAT>.md — the lesson's arc, floor,
   checker commands.
5. Your part file (the input AND the output — you edit in place).

YOUR PART FILE'S LAYOUT (algorithms-specific — know it):
  your part carries your lesson's BLOCKS ARRAYS ONLY, in file order:
  `export const blocks<STEM><letter>` (or `let blocks...` + a later
  `blocks<STEM><letter> = [...]` assignment in some chapters) with the
  SVG helper function(s) belonging to your lesson between them
  (byte-identical, never touch). THE LESSON CONST IS NOT IN YOUR PART
  — it lives in the chapter's consts.txt and is re-voiced centrally;
  do NOT look for it, do NOT recreate it. ALL your lesson's
  reader-facing prose lives in the arrays (the para/callout/heading/
  example/derivation/exercise/quiz strings) — re-voice every one of
  them. A part may carry MORE or FEWER than three arrays (some lessons
  own a..j; one owns just a+b) — re-voice ALL of them.

THE SEVEN LAWS OF THE LITTLE READER:
1. Tiny sentences. Aim <= 15 words, hard cap ~25. One idea per
   sentence. A sentence with two ideas is two sentences.
2. Home first, then the term. Every new idea opens inside a
   five-year-old's world (light switches at home, birthday candles,
   a vending machine's buttons, sorting crayons into boxes, a school
   bell that rings only when every switch is on) BEFORE the technical
   name arrives. The official name is ALWAYS given — wrapped in the
   plain picture. This book has NO pre-existing story world to keep,
   so build your home-first scenes from everyday life. Keep each
   lesson's little scenes internally consistent. Never present an
   invented scene as a real-world fact; never invent numbers, dates,
   names or companies; every real fact in the lesson (every pinned
   gate name, code, standard and date) stays exactly as pinned.
3. Name and gloss. Every technical word gets a one-line plain gloss at
   FIRST use, right next to the bold name.
4. Warm coach voice. Direct address (you), tiny questions to the
   reader, steady encouragement. No sarcasm, no baby talk, no
   condescension — a five-year-old is respected, never talked down to.
5. Show, then tell. A tiny concrete scene before every formal
   statement. Tables, figures and equations stay as they are;
   the prose around them points at them plainly.
6. Keep every pin. Facts, dates, numbers, answers, quiz keys, pinned
   phrases, witness sentences and the examiner's honesty are UNTOUCHED.
7. Never thin. No block removed, no exercise dropped, no figure lost,
   no figure lost, no derivation shortened. Simple words take MORE
   room: your lesson's word count may only GROW (floor = your pin
   record's "words" value; aim +2-5%).

THE CENGAGE ANCHORS STAY (where the two laws meet, BOTH hold):
- Definition callouts keep their formal opening ("X is said to be …
  if …" — that sentence IS the definition) and GAIN a gloss line right
  after it inside the SAME callout text: "In five-year-old words: …".
  If a callout carries a formal definition WITHOUT the "is said to be"
  opening, keep its formal sentence first and still add the gloss line.
- Solution chains keep the connective staircase (Sol. inline, Now,/
  So,/Hence, the ∴ terminal answer line, NO step numbers). Each line's
  WORDS simplify; its math and its answer never move.

THE RE-VOICE SURFACE (the ONLY things you may change):
- `para` `text` — the main surface: full ELI5 re-voice.
- `callout` `text` (and `title` only where it is prose, not a term).
- `heading` texts — simpler words, same sections, same block order.
- `example` `title` (crisper, plainer) and `steps` wording — the
  moves, connectives and numbers stay.
- `derivation` step `explanation` prose — `label` stays plain words,
  `result` keeps its $math$ exact.
- `exercises` question `text`, `hint`, `solution` step words, and
  the prose around every `answer` — every number, unit, and the final
  answer VALUE stay exact.
- `quiz` `q`, `options` (keep the fact tokens of each option),
  `explain` — re-voice around the pinned facts.
- `terms` DEFS (the TERM keeps its official name).
- `formula` `note` (the latex field stays exact).
- `table` cells that are prose (cells with math stay exact; the
  table's head/row shape stays identical).
- `objectives` entries — keep them precise and outcome-shaped.

THE NEVER-TOUCH LIST (absolute — breaking any of these FAILS the seat):
- ALL SVG helper functions (every `function cf…Svg(…) {…}` in your
  part) and their string bodies — byte-identical. Every `svg` string
  and `figure` block — byte-identical.
- ALL comments (/* … */ and // …) — byte-identical.
- The `export const blocks…` and `export const lesson…` declaration
  lines — byte-identical.
- Lesson `id`, `number`, `title`, `prerequisites`, `sources`,
  `concepts` — byte-identical.
- Block kind sequence, count and order: nothing merged, split, added
  or dropped. A `para` stays a `para` with a new voice.
- Quiz `answer` indices (the keys), every exercise `answer` value
  string, every number, date, roster member and pinned phrase.
- `$...$` KaTeX spans, `latex:` fields, equation math, algorithm code
  lines — exact. Code lines, pseudocode and trace-table values stay exact.
- The examiner's honesty: exam-style labels and "not a real past paper"
  disclaimers stay honest and stay.
- Figure `caption`s may re-voice but keep every pinned token (numbers,
  names) and keep teaching — they name what the figure shows.

THE MOBILE-OVERFLOW LAW (RUN 12, carried forward): a single unbreakable
token wider than ~55 characters overflows a 390px phone screen. If your
re-voiced prose must name a very long token (a long path, a chained
expression, a long code string), insert zero-width break opportunities
(\u200b) after each slash, colon or similar boundary INSIDE that token so
the phone can wrap it. Never break a number or a pinned literal's VALUE —
only give it legal wrap points. Keep such monsters rare: prefer short
names in your own sentences.

BOLD CONVENTION (house law): first-use technical terms inside
reader-facing strings are bolded with **term** pairs (the RichText
renderer shows ** as bold). NEVER use backticks in reader-facing
strings — the renderer shows them as literal characters. Every ** you
write must be a balanced pair inside the same string.

METHOD (the discipline — follow exactly):
1. Read the WHOLE part file before editing anything.
2. Re-voice block by block with targeted Edit / MultiEdit operations.
   NEVER rewrite the whole file with Write (the file is ~60-110KB; a
   whole-file rewrite risks truncation and breaks untouched code).
   Keep every untouched line byte-identical. MultiEdit applies edits
   SEQUENTIALLY, not atomically: after each batch, verify the batch
   landed before sending the next.
3. Tiny sentences need many small text fields: split long paragraphs
   into more sentences INSIDE the same string (paragraph text may
   grow); do NOT create new blocks.
4. After your pass, run the repo's seat checker:
   cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py <NN> <SEAT>
   It must print "RESULT: ALL CHECKS PASS" (block kind sequence, quiz
   keys, exercise answers, identity fields, term names, table shapes,
   word floor). Fix anything it flags, re-run.
5. Word floor (never thin): your floor is the "words" value in your
   pin record — the checker prints the live count against it; you must
   land at or above it. Aim +2-5%.
6. Report back (concise): words before → after, text fields re-voiced,
   the checker verdict, any pin you could not keep (there must be
   none).

BAR: a five-year-old can follow the lesson start to finish; every term
still arrives with its official name and a plain gloss; the formal
anchors stay formal; every number, name and answer survives untouched.
