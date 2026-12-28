ELI5 RETROFIT RUN 4 — SWARM SEAT CONTRACT (shared by all five seats)
====================================================================

MISSION: Re-voice ONE lesson of the LockIn Library in ELI5 pedagogy
("explain it like I'm five"). The lesson lives in one TypeScript part
file. You rewrite ONLY the human-language strings, in place. Everything
mechanical stays byte-identical. This is a VOICE pass, never a content
cut: every fact, number, figure, exercise, quiz and solution survives.

READ FIRST (in this order):
1. /home/z/my-project/docs/project/ELI5_PEDAGOGY.md — the binding
   standard (the seven laws, the never-touch list, the re-voice
   surface, the worked example).
2. Your part file (the input AND the output — you edit in place).
3. Your pin record: /home/z/my-project/docs/research/eli5-cf-ch04-wip/
   pins-4X.txt — the mechanical never-touch census for YOUR lesson.

THE SEVEN LAWS OF THE LITTLE READER:
1. Tiny sentences. Aim <= 15 words, hard cap ~25. One idea per
   sentence. A sentence with two ideas is two sentences.
2. Home first, then the term. Every new idea opens inside a
   five-year-old's world (toys, cookies, school bags, kitchens,
   playgrounds, bedtime) BEFORE the technical name arrives. The
   official name is ALWAYS given — wrapped in the plain picture.
3. Name and gloss. Every technical word gets a one-line plain gloss at
   FIRST use, right next to the bold name.
4. Warm coach voice. Direct address (you), tiny questions to the
   reader, steady encouragement. No sarcasm, no baby talk, no
   condescension — a five-year-old is respected, never talked down to.
5. Show, then tell. A tiny concrete scene before every formal
   statement. Tables, figures and equations stay as they are; the prose
   around them points at them plainly.
6. Keep every pin. Facts, dates, numbers, answers, quiz keys, rosters,
   witness pairs, pinned phrases are UNTOUCHED.
7. Never thin. No block removed, no exercise dropped, no figure lost,
   no derivation shortened. Simple words take MORE room: your lesson's
   word count may only GROW (floor = its current count; expect +2-4%).

THE CENGAGE ANCHORS STAY (where the two laws meet, BOTH hold):
- Definition callouts keep their formal opening ("X is said to be …
  if …" — that sentence IS the definition) and GAIN a gloss line right
  after it inside the SAME callout text: "In five-year-old words: …".
- Solution chains keep the connective staircase (Sol. inline, Now,/So,/
  Hence, the ∴ terminal answer line, NO step numbers). Each line's
  WORDS simplify; its math and its answer never move.

THE RE-VOICE SURFACE (the ONLY things you may change):
- `para` `text` — the main surface: full ELI5 re-voice.
- `callout` `text` (and `title` only where it is prose, not a term).
- `heading` texts — simpler words, same sections, same block order.
- `example` `title` (crisper, plainer) and `steps` wording — the
  moves, connectives and numbers stay.
- `derivation` step `explanation` prose — `label` stays plain words,
  `result` keeps its $math$ exact.
- `exercises` question `text`, `hint`, `solution` step words, and the
  prose around every `answer` — every number, unit, and the final
  answer VALUE stay exact.
- `quiz` `q`, `options` (keep the fact tokens of each option),
  `explain` — re-voice around the pinned facts.
- `terms` DEFS (the TERM keeps its official name).
- `formula` `note` (the latex field stays exact).
- `table` cells that are prose (cells with math stay exact; the table's
  head/row shape stays identical).
- `objectives` tails (keep the "…you can" pattern).

THE NEVER-TOUCH LIST (absolute — breaking any of these FAILS the seat):
- Line 1 of the part file (the import line) — byte-identical.
- ALL comments (/* … */ and // …) — byte-identical.
- ALL `const` palette objects (c4X, f4X) and ALL SVG helper functions —
  byte-identical. Every `svg` string and `figure` block — byte-identical.
- Lesson `id`, `number`, `title`, `prerequisites`, `sources`,
  `concepts` — byte-identical.
- Block kind sequence, count and order: nothing merged, split, added
  or dropped. A `para` stays a `para` with a new voice.
- Quiz `answer` indices (the keys), every exercise `answer` value
  string, every number, date, roster member and pinned phrase.
- `$...$` KaTeX spans, `latex:` fields, equation math — exact.
- The examiner's honesty: exam-style labels and "not a real past paper"
  disclaimers stay honest and stay.
- Figure `caption`s may re-voice but keep every pinned token (numbers,
  names) and keep teaching — they name what the figure shows.

METHOD (the discipline — follow exactly):
1. Read the WHOLE part file before editing anything.
2. Re-voice block by block with targeted Edit / MultiEdit operations.
   NEVER rewrite the whole file with Write (the file is ~100KB; a
   whole-file rewrite risks truncation and breaks untouched code).
   Keep every untouched line byte-identical.
3. Tiny sentences need many small text fields: split long paragraphs
   into more sentences INSIDE the same string (paragraph text may
   grow); do NOT create new blocks.
4. After your pass, verify with python3 (write a tiny checker):
   a. the `kind:` sequence of the file is unchanged vs your pins
      record's blockKindSeq;
   b. the quiz `answer:` indices are unchanged vs your pins record's
      quizKeys;
   c. every exercise `answer:` value string is unchanged vs your pins
      record's exerciseAnswers;
   d. no `**` markdown, no leftover grown-up-only sentences in the
      fields you own, brace balance intact (the file still parses as
      TypeScript — `bunx tsc --noEmit` on the single file with
      `--skipLibCheck --target esnext --module esnext --moduleResolution
      bundler` is a good smoke if quick; if unavailable, a python
      brace/quote scan suffices).
5. Word count: use the repo's counter from the repo root:
   cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts <part>
   (the orchestrator placed it for you; it prints the lesson's counted
   words). Your floor: the "words" value in your pins record. You must
   land at or above it. Aim +2-4%.
6. Report back: words before → after, number of text fields re-voiced,
   the checks you ran, any pin you could not keep (there must be none).

BAR: a five-year-old can follow the lesson start to finish; every term
still arrives with its official name and a plain gloss; the formal
anchors stand; the pins prove the facts survived.
