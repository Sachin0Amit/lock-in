# SPEC_CORE — hindi ch.4 'The Sentence's Craft' (EXAM-GAP LANE, RUN 35)

Chapter: hindi (languages shelf) ch.4, slug `sentence-craft`, 4 planned lessons.
Pin register: `pin_check_hin401.py` **70/70 GREEN (2026-12-19) before any prose**.
References (min 2, 1 real book): Rama Kant Agnihotri, *Hindi: An Essential
Grammar* (Routledge — the grammar pole, banked 2026-11-16 in
LANGUAGES_TOC_SURVEY.md, reused from `hin-ch01-ground`/`hin-ch02-ground`/
`hin-ch03-ground`); the NCERT school register (the Vasant arc); exam ground:
CBSE Hindi Course A/B (code 002/085) syllabus 2025-26 (cbseacademic.nic.in),
UPSC Civil Services compulsory Hindi paper frames (upsc.gov.in), the state-PSC
compulsory-Hindi register. Logged in SOURCE_LOG.md (`hin-ch04-ground`).

## The four seats

| seat | lesson | id | part | engine | quiz key | prereq | prefix |
|---|---|---|---|---|---|---|---|
| A 4.1 | The SOV Core's Discipline | hin-sov-core-discipline | part-hin401.ts | v-hin401.ts | [0,1,1,3,4] | hin-conjunctive-participle | hin4A |
| B 4.2 | The Negation and the Interrogation | hin-negation-interrogation | part-hin402.ts | v-hin402.ts | [0,1,2,2,4] | hin-sov-core-discipline | hin4B |
| C 4.3 | The Relative-Correlative Engine | hin-relative-correlative-engine | part-hin403.ts | v-hin403.ts | [0,1,2,4,4] | hin-negation-interrogation | hin4C |
| D 4.4 | The Complex Sentence's Craft | hin-complex-sentence-craft | part-hin404.ts | v-hin404.ts | [3,0,1,3,4] | hin-relative-correlative-engine | hin4D |

## The hard census (the chapter verifier enforces all)

- word floor >= 6,000 per lesson (countLessonWords); chapter >= 24,000.
- quiz: 5 items x 5 options, `answer` = the PINNED index above, full `explain` each.
- exercises: 15 questions, levels L1x2 L2x3 L3x3 L4x3 L5x2 L6x2, every
  `solution` a steps ARRAY, every `answer` a non-empty string, >= 3 questions
  carry solution `figures` (>= 3 solution figures per lesson).
- body figures >= 4 per lesson, caption PLAIN (no "Figure N" prefix — the reader
  auto-numbers), svg carries aria-label + viewBox; badge digits >= 10.5 units,
  pill labels >= 9.5 with computed width; strokes >= 1.2; vivid warm palette ONLY
  (no blue/indigo, no retired hexes); SVG text plain (no $, no TeX), minus U+2212.
- craft floors per lesson: >= 1 terms, >= 1 derivation, >= 1 formula, >= 1 example,
  >= 1 table; callout tones PER LESSON: definition + exam + warn + insight all four
  (historical welcome where honest).
- KaTeX escaping: every TeX command in a TS string is DOUBLE-backslashed
  (`$\\frac{a}{b}$`); no lone backslash-letter anywhere in the file; no visible
  `^` outside $...$ (superscript law: Unicode superscripts or reword).
- Devanagari inline everywhere (TS strings UTF-8; SVG <text> may carry Devanagari
  glyphs; IAST transliteration alongside every glyph).
- sources: ['hin-ch04-ground']; no rasters this chapter (SVG carries all).
- helper prefix per seat (hin4A/hin4B/hin4C/hin4D) on EVERY const/function;
  cross-seat name collisions fail the assembler.
- part file opens: `import type { Lesson } from '../../../src/data/library/types'`
  (path is correct relative to docs/research/hindi-ch04-wip/) and exports
  `export const lessonHin4NN: Lesson = {...}`.
- STRUCTURE: mirror docs/research/hindi-ch03-wip/part-hin301.ts exactly — the
  same block kinds, the same order (callout-definition early, figures interwoven
  with prose paragraphs, table mid-lesson, callout-exam, warn/insight/historical
  callouts, formula, derivation, example, terms, quiz, exercises), the same
  helper layer (Txt/Dev/Line/Rect/ArrowHead/Arrow/Pill + a rounded-rect panel),
  the same Lesson fields (id, number, title, summary, minutes, prerequisites,
  sources, blocks).

## Engine contract (v-hin4NN.ts)

Import the part + countLessonWords; run `bun run` on it and print
`ENGINE: N PASS / 0 FAIL` with N >= 45. The ENGINE section recomputes every
pinned number from primitives declared in the engine (the seat's own census:
for 4.1 the 6-permutation ladder + the 2 exceptions; for 4.2 the 3 negators +
the 8-member wh family + the 2 yes-no routes; for 4.3 the 6 pairs + 12 frames;
for 4.4 the kii complement + 3 infinitive routes + 4 coordinators + the ladder).
The PIN section audits the part object against the hard census (word count,
quiz key seated byte-exact, the 15-exercise census 2/3/3/3/2/2 all steps-array,
the figure floors 4+3, the hin4X prefix isolation, the caret/KaTeX/lone-
backslash hygiene, no raw $ in prose fields, rendered SVG text plain).

## The pinned worlds (from pin_check_hin401.py, 70/70)

- 4.1 (hin4A): the 3-slot frame राम आम खाता है (SOV canonical); the 6-permutation
  ladder (SOV + SVO/OSV/OVS/VSO/VOS marked ×5); the verb cluster = echo + aux
  (2 pieces, echo first); the 2 honest exceptions (wh fronting कहाँ जाते हैं आप;
  focus fronting आम राम खाता है + ही); topic-comment = 2 parts; 12 drilled frames.
- 4.2 (hin4B): 3 negators (नहीं general — before the echoed verb, ch.3's law;
  न literary pair न...न ×2 drills; मत prohibitive ×3 politeness rungs मत जा/जाओ/
  जाइए); the double-negative honesty (no reinforcement doubling; नहीं नहीं the
  polite refusal only); yes-no = 2 routes (क्या fronting + intonation only);
  the wh-family = 8 (क्या/कौन/कहाँ/कब/कैसे/कितना/क्यों/कौन-सा) in-situ (3 drills);
  the है ना tag; 22 frames total.
- 4.3 (hin4C): 6 pairs जो...वो / जब...तब / जहाँ...वहाँ / जितना...उतना /
  जैसा...वैसा / जैसे...वैसे; 12 drilled frames (2 per pair, banked in the pin
  register verbatim); 2 live orders (relative-first, correlative-first); the
  Sanskrit inheritance यत्र...तत्र named; the jo pivot agreement; 20 items.
- 4.4 (hin4D): the कि complement clause (2 frames: मुझे लगता है कि... /
  मुझे पता है कि...); the embedded question in-situ (2 frames: कब/कहाँ inside
  the कि clause); the 3 infinitive routes (खाने के लिए purpose / पढ़ने जाना
  motion / खेलना अच्छा है subject); the 4 coordinators और/लेकिन/या/इसलिए; the
  3-rung ladder (simple/coordinated/subordinated, 1 frame each); the ch.3
  participle + conjunctive engines cross-referenced; 14 frames total.

## The staged-window discipline (~35 minutes per seat)

1. STAGE 1 (first ~15 min): read the exemplars (part-hin201.ts, v-hin201.ts,
   BOOK_FORMAT.md, this file, pin_check_hin401.py) and WRITE the part skeleton
   + the SVG helpers FIRST; save early, save often.
2. STAGE 2 (~15 min): fill the body prose to the word floor, the figures, the
   table, the example, the derivation, the formula, the terms, the quiz (key
   seated byte-exact), the 15-exercise census with steps-array solutions and
   >= 3 solution figures.
3. STAGE 3 (last ~5 min): write v-hin4NN.ts, run `bun run docs/research/
   hindi-ch04-wip/v-hin4NN.ts`, fix every FAIL at the part, re-run to
   `ENGINE: N PASS / 0 FAIL`, and ONLY THEN return (paths + a content summary).
