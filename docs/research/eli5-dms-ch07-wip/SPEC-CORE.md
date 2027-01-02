# ELI5 RETROFIT RUN 14 — DATABASE MANAGEMENT SYSTEMS SWARM SEAT CONTRACT (shared by all seats)

MISSION: Re-voice ONE lesson of the LockIn Library's database-management-systems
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
3. Your pin record: pins-dms<SEAT>.txt in this wip directory — the
   mechanical never-touch census for YOUR lesson.
4. Your seat brief: spec-seat-dms<SEAT>.md — the lesson's arc, floor,
   checker commands, and any MUST-KEEP verifier tokens.
5. Your part file (the input AND the output — you edit in place).

YOUR PART FILE'S LAYOUT (database-management-systems-specific — know it):
  Chapters 1-3 (CS-lane authored, per-lesson grouped): your part
  carries `const blocks<SEAT>a`, then `blocks<SEAT>b`, then
  `blocks<SEAT>c` (with any SVG helper functions in the gaps —
  byte-identical, never touch), then the lesson const
  (`const lesson<SEAT>: Lesson = {...}` — id/number/title/concepts/
  objectives/prerequisites/sources are pinned; only objectives TAILS
  re-voice). The blocks arrays are where the lesson's prose lives
  (para/callout/heading/example/derivation/exercise/quiz strings).
  Chapters 4-7 (exam-gap lane authored): your part carries helper
  consts (e.g. `c6A = {...}` — byte-identical) and/or SVG functions
  followed by the lesson const `lessonDb<SEAT>: Lesson = {...}` whose
  `blocks: [...]` array is INLINE — the prose lives inside the lesson
  const's blocks array.
  In BOTH layouts: your part is the whole surface of your lesson —
  re-voice every prose string it carries. Do NOT touch the helper
  consts or functions; do NOT touch comments.

THE SEVEN LAWS OF THE LITTLE READER:
1. Tiny sentences. Aim <= 15 words, hard cap ~25. One idea per
   sentence. A sentence with two ideas is two sentences.
2. Home first, then the term. Every new idea opens inside a
   five-year-old's world (a library's shelves, the school's class
   register, a kitchen's recipe cards, a sticker album, the family's
   photo boxes) BEFORE the technical name arrives. The official name
   is ALWAYS given — wrapped in the plain picture. This book HAS a
   pre-existing story world in some chapters (the film club, the
   archive world, the fee ledgers — see your spec's arc): KEEP that
   world's names and numbers EXACTLY (they are pinned witnesses), and
   build your home-first scenes INSIDE or alongside it consistently.
   Never present an invented scene as a real-world fact; never invent
   numbers, dates, names or companies; every real fact in the lesson
   (every pinned standard name, code, date) stays exactly as pinned.
3. Name and gloss. Every technical word gets a one-line plain gloss at
   FIRST use, right next to the bold name.
4. Warm coach voice. Direct address (you), tiny questions to the
   reader, steady encouragement. No sarcasm, no baby talk, no
   condescension — a five-year-old is respected, never talked down to.
5. Show, then tell. A tiny concrete scene before every formal
   statement. Tables, figures and equations stay as they are; the
   prose around them points at them plainly. SQL code lines stay
   exact — the words around them simplify.
6. Keep every pin. Facts, dates, numbers, answers, quiz keys, pinned
   phrases, witness sentences and the examiner's honesty are UNTOUCHED.
7. Never thin. No block removed, no exercise dropped, no figure lost,
   no derivation shortened. Simple words take MORE room: your lesson's
   word count may only GROW (floor = your pin record's "words" value;
   aim +2-5%).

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
  the prose around every `answer` — every number, unit, SQL keyword,
  and the final answer VALUE stay exact.
- `quiz` `q`, `options` (keep the fact tokens of each option),
  `explain` — re-voice around the pinned facts.
- `terms` DEFS (the TERM keeps its official name).
- `formula` `note` (the latex field stays exact).
- `table` cells that are prose (cells with math or code stay exact;
  the table's head/row shape stays identical).
- `objectives` entries — keep them precise and outcome-shaped; the
  "…you can" pattern holds.

THE NEVER-TOUCH LIST (absolute — breaking any of these FAILS the seat):
- ALL SVG helper functions and their string bodies — byte-identical.
  Every `svg` string and `figure` block — byte-identical. SQL query
  strings inside figures — byte-identical.
- ALL comments (/* … */ and // …) — byte-identical.
- The `const blocks…`/`export const blocks…` and
  `const lesson…`/`export const lesson…` declaration lines —
  byte-identical.
- Lesson `id`, `number`, `title`, `prerequisites`, `sources`,
  `concepts` — byte-identical.
- Block kind sequence, count and order: nothing merged, split, added
  or dropped. A `para` stays a `para` with a new voice.
- Quiz `answer` indices (the keys), every exercise `answer` value
  string, every number, date, roster member and pinned phrase.
- `$...$` KaTeX spans, `latex:` fields, equation math, algorithm code
  lines — exact. SQL keywords and query strings, B+ tree values, FD
  closures, normal-form names — exact.
- The examiner's honesty: exam-style labels and "not a real past paper"
  disclaimers stay honest and stay.
- Figure `caption`s may re-voice but keep every pinned token (numbers,
  names) and keep teaching — they name what the figure shows.

THE MOBILE-OVERFLOW LAW (carried from RUN 12): a single unbreakable
token wider than ~55 characters overflows a 390px phone screen. If your
re-voiced prose must name a very long token (a long identifier, a
chained expression, a long SQL string), insert zero-width break
opportunities (\u200b) after each boundary INSIDE that token so the
phone can wrap it. Never break a number or a pinned literal's VALUE —
only give it legal wrap points. Keep such monsters rare.

BOLD CONVENTION (house law): first-use technical terms inside
reader-facing strings are bolded with **term** pairs (the RichText
renderer shows ** as bold). NEVER use backticks in reader-facing
strings — the renderer shows them as literal characters. Every ** you
write must be a balanced pair inside the same string.

METHOD (the discipline — follow exactly):
1. Read the WHOLE part file before editing anything.
2. Re-voice block by block with targeted Edit / MultiEdit operations.
   NEVER rewrite the whole file with Write (parts run 40-140KB; a
   whole-file rewrite risks truncation and breaks untouched code).
   Keep every untouched line byte-identical. MultiEdit applies edits
   SEQUENTIALLY, not atomically: after each batch, verify the batch
   landed before sending the next.
3. Tiny sentences need many small text fields: split long paragraphs
   into more sentences INSIDE the same string (paragraph text may
   grow); do NOT create new blocks.
4. After your pass, run the repo's seat checker:
   cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py <NN> <SEAT>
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
