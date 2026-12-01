# SPEC — seat 2.4 `eng-first-drills-craft` "The First Drills' Craft" (LANG RUN 3)

## OUTPUT (exact)
`docs/research/english-ch02-wip/part-eng204.ts` — one self-contained TS file
exporting `export const lessonEng204: Lesson = {...}` with
`import type { Block, Lesson } from '../../../src/data/library/types'`.
Stage the write: skeleton FIRST (helpers + empty arrays + lesson export), then
Edit-append sections. Never one giant Write. Palette/helpers suffix `2D`
(c21d, f21d, eng2D* helpers) — SAME house values and helper shapes as seat
2.1 (palette: ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber
#d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2
#ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5; font f21d =
"'Segoe UI', 'Helvetica Neue', Arial, sans-serif"; helpers T/Box/Line/Dot/
Arrow/Svg with the eng2D prefix; unique marker ids per figure). Your file is
inlined verbatim into ch-02.ts: define every helper you use; no imports beyond
the one type import.

## LESSON META
- id: 'eng-first-drills-craft' · number: '2.4' · title: 'The First Drills' Craft'
- concepts: 'drills', 'spot-the-error', 'transformation drills', 'the mastery tracker', 'spaced practice', 'SM-2', 'error log', 'the diagnostic method'
- objectives: run the four drill forms this chapter uses on the chapter's own ground; build and score a 12-cell mastery tracker with 3 drill levels (36 slots); schedule reviews by the carried SM-2 intervals (1, 6, 15, 38, 95 days at ease factor 2.5); keep an error log that reschedules misses; use Murphy's diagnostic method to drill only the units you need; state the honest division of labour between drills (the editor) and input (the builder)
- sources: ['krashen-principles-practice', 'sm2-wozniak', 'ebbinghaus-murre-dros-2015', 'murphy-egu-5e', 'cambridge-glh']

## PINNED NUMBERS (only these; every printed number from this list)
1. Krashen's carried distinction (1.4's ground, attribute): acquisition
   builds through understood input; conscious learning EDITs what acquisition
   laid down — drills are the editor's instruments, never a substitute for
   input. (Paraphrase; at most one short attributed phrase.)
2. The four drill forms of THIS chapter (OUR OWN census): spot-the-error
   (find and fix), transform-the-voice (active<->passive), choose-the-cell
   (pick the tense cell), rewrite-the-line (write the corrected sentence).
3. The mastery tracker arithmetic (OUR OWN): 12 tense cells x 3 drill levels
   (recognise, produce, correct) = 36 slots; a slot turns green only when its
   drill is clean twice on different days.
4. The spaced schedule carried from 1.4 — SM-2 at ease factor 2.5 with the
   ROUND-HALF-UP convention (the shipped 1.4 numbers): intervals 1, 6, 15,
   38, 95 days (each next interval = round-half-up(previous x 2.5)).
5. The drill-week arithmetic: 25 minutes x 6 days = 150 drill minutes a week;
   150 x 52 = 7,800 minutes = 130 hours a year — drills alone do NOT clear a
   roughly 200-hour rung (the Cambridge GLH guideline carried from 1.1); the
   input carries the rung, the drills keep it.
6. The error log's five fields (OUR OWN ledger): date, cell, drill, miss,
   reschedule — every miss recorded, dated, and rescheduled by the SM-2 law.
7. The Ebbinghaus carried points (1.4's table, attribute): savings 58% at
   20 min, 44% at 1 h, 36% at 9 h, 34% at 1 day, 28% at 2 days, 25% at 6
   days, 21% at 31 days — strictly falling; the reason the reschedule dates
   ride the log.
8. Murphy's diagnostic method (attribute): 145 units, one point per unit,
   "for intermediate learners"; the study guide tells you WHICH units you
   need — test first, then drill only the flagged units. NO unit numbers or
   ranges printed (NOT verifiable live this run).

## FIGURE PLAN (4 body SVG + 1 raster + solution figures)
- F1 `svgDrillGallery` — the four drill forms gallery: four panels (spot /
  transform / choose / rewrite), each with a one-line worked example from the
  chapter's own ground (the panel text kept short and wrapped).
- F2 `svgTrackerGrid` — the 12x3 mastery tracker: the twelve tense cells down
  the side, three drill-level columns across, a legend (grey = untouched,
  amber = in play, green = clean twice on different days).
- F3 `svgRescheduleTimeline` — the SM-2 reschedule timeline for a MISS: the
  five flags at days 1, 6, 15, 38, 95, the missed item's flag pulled back to
  the 1-day reset (the honest cost of a miss).
- F4 `svgErrorLogLayout` — the error-log ledger layout: the five fields as
  columns with one worked row (an honest worked example of OUR OWN).
- RASTER (already generated, audited): after the opening section, `{ kind:
  'image', caption: 'The drill desk: cards to sort, a tracker to colour, a
  log to keep — the editor's toolkit.', src: '/figures/english/eng-2-4-drill-desk.webp',
  alt: 'A watercolor study desk with blank flashcards, an open notebook,
  a mug of tea and a lamp at dusk' }`. Prose MUST reference the desk scene
  once ("the desk picture").
- Solution figures: (a) the four-form scoring sheet for L2; (b) the tracker
  with a worked week's colouring for L3; (c) the error-log row drawn for L4's
  miss.

## QUIZ (exactly 5 items, 4 options, keys [2,1,3,0,3], full explain each)
Cover: what drills do in Krashen's division (edit, not build); how many slots
the tracker has (36) and why (12 x 3); the fifth SM-2 interval (95 days);
what turns a slot green (clean twice on different days); what the error log
does with a miss (records and reschedules it).

## EXERCISES (L1-L6, worked solutions, >= 3 solution figures)
- L1 the form match: four drill items -> which of the four forms each is
  (solution lines).
- L2 the chapter's own drill: run all four forms on four items from 2.1-2.3
  ground (solution figure: the scoring sheet).
- L3 the tracker week: colour a week's tracker from a session list (solution
  figure: the coloured tracker).
- L4 the miss arithmetic: a missed item's SM-2 reset — compute the next five
  dates from the miss (solution figure: the drawn log row).
- L5 the diagnostic plan: a reader's self-test flags four weak cells — write
  the two-week drill plan (25 min x 6 days) naming the forms per cell
  (solution lines).
- L6 essay: "The editor and the builder" — defend the drills-serve-input
  division with Krashen, the 130-hour arithmetic and the GLH rung (prose
  solution), then close the chapter's arc.

## CLOSING PARA (required — the chapter's close)
Your closing para (the FINAL block) closes the WHOLE chapter: name all four
lessons (2.1 the census, 2.2 the tense engine, 2.3 the voice and the traps,
2.4 this drills' craft), then state the bridge to chapter 3 'The Grammar
Core II' (the modals' register, the conditional ladder, the reported speech
and the article-preposition craft).

## HOUSE LAWS
Word floor >= 6,000 target 7,000-9,000. \uXXXX escapes (use \u2019 for the
right single quote, \u2014 em dash). NO $...$ math spans. SVG label clearance
>= 30 px, margins >= 8, NO white background rect; panel text wrapped with
tspans. Captions NEVER begin 'Figure N —' (the renderer prepends its own
numbering). Every printed number from the PINNED list. Study-never-reproduce
absolute. Terms block >= 6 entries (drill, mastery tracker, recognise-produce-
correct, ease factor, error log, diagnostic method). No formula blocks. This
is the CHAPTER-CLOSING seat — the closing para is part of the word count.
