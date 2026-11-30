# SPEC — seat 1.4 `eng-learning-method-register` "The Learning Method's Register" (LANG RUN 1)

## OUTPUT (exact)
`docs/research/english-ch01-wip/part-eng104.ts` — one self-contained TS file
exporting `export const lessonEng104: Lesson = {...}` with
`import type { Lesson } from '../../../src/data/library/types'`.
Stage the write: skeleton first, then Edit-append sections. Palette/helpers
suffix `1D` (c11d, f11d, eng1D*) — same house values/shapes as seat 1.1.

## LESSON META
- id: 'eng-learning-method-register' · number: '1.4' · title: 'The Learning Method\u2019s Register'
- concepts: 'comprehensible input', 'acquisition versus learning', 'i+1', 'forgetting curve', 'spaced repetition', 'four skills', 'graded readers', 'the three poles'
- objectives: state Krashen's acquisition-learning distinction and the input hypothesis (i+1) with attribution; read the Ebbinghaus savings table and the 2015 replication honestly; build a spaced-repetition schedule (SM-2) and compute its intervals; plan daily hours against the ~200-hour rung; choose tools (graded readers, SRS, shadowing, dictionaries) for each skill; name the three book-poles this course uses
- sources: ['krashen-principles-practice', 'ebbinghaus-murre-dros-2015', 'sm2-wozniak', 'cambridge-glh', 'murphy-egu-5e', 'norman-lewis-wpme']

## PINNED NUMBERS (only these; attribute)
1. Krashen, *Principles and Practice in Second Language Acquisition* (1982):
   acquisition (unconscious, through meaningful communication) vs learning
   (conscious rule study); the input hypothesis: we acquire by understanding
   input slightly beyond our current competence \u2014 i+1; the affective filter
   named (anxiety blocks acquisition).
2. Ebbinghaus savings (classic table, replicated by Murre & Dros, PLOS ONE
   2015 \u2014 one subject, 70 hours, intervals 20 minutes to 31 days, method of
   savings): 58% after 20 min, 44% after 1 h, 36% after 9 h, 34% after 1 day,
   28% after 2 days, 25% after 6 days, 21% after 31 days; about two-thirds of
   memory lost in a day; the replication confirms the shape and finds it "not
   completely smooth" (a jump), so NO fitted model is claimed \u2014 the observed
   points only.
3. SM-2 (Wozniak 1987, the Anki default): first interval 1 day, second 6 days,
   then each next interval = round(previous \u00d7 ease factor), EF default 2.5
   \u2192 intervals 1, 6, 15, 38, 95 days.
4. Daily-hours arithmetic: 30 min/day for a year = 182.5 h; 45 min/day =
   273.75 h; 60 min/day = 365 h. Against Cambridge's ~200 guided hours per
   rung: a daily half-hour is just under one rung a year; a daily hour is well
   over. (Arithmetic, brute-forced.)
5. Cambridge GLH ladder (cumulative, guideline): 90-100 / 180-200 / 350-400 /
   500-600 / 700-800 / 1,000-1,200.
6. Murphy 5e: 145 units, one point per unit, "for intermediate learners", the
   diagnostic study guide tells you WHICH units you need \u2014 the grammar pole.
7. Norman Lewis, *Word Power Made Easy*: the vocabulary pole \u2014 session-based
   teach-test-retest structure.
8. Swan, *Practical English Usage*: the usage pole \u2014 the A-Z reference register.
9. The four skills from day one: listening + reading = input; speaking +
   writing = output; the method feeds input before output on each topic.

## FIGURE PLAN (>= 4 body figures)
- F1 the forgetting-curve plot \u2014 the seven OBSERVED savings points plotted
  (x = minutes log-ish or linear 20..44640 with labelled ticks, y = percent
  retained 0-100), dotted light connectors, NO fitted curve, caption carries
  the 2015-replication honesty note.
- F2 the SM-2 interval timeline \u2014 five review flags at days 1, 6, 15, 38, 95
  on a horizontal axis, each labelled with the interval it ends; the x2.5
  growth annotated.
- F3 the i+1 input diagram \u2014 a learner's current level i as a platform, the
  input stream slightly above (the +1 band), the too-high band (i+3) dashed
  red as noise, the too-low band (i-1) faded as stale.
- F4 the four-skills wheel \u2014 listening/reading on the input half (teal),
  speaking/writing on the output half (orange), the daily-plan ring showing
  input-before-output on a topic.
- Solution figures: the SM-2 computation walk for a fresh EF (the L4 set), the
  hours arithmetic bar (the L3 set).

## QUIZ (exactly 5 items, 4 options, keys [0,2,3,1,1], full explain each)
Cover: what i+1 means; the acquisition-learning distinction; the savings
percentage after 1 day (34%); the third SM-2 interval (15 days); which skills
count as input (listening + reading).

## EXERCISES (L1-L6, worked solutions, >= 3 solution figures)
- L1 classify method moves as acquisition or learning (six moves, solution).
- L2 the savings table read: how much of a memory remains after 1 day? after
  1 month? (34% / 21%) and what that costs the crammer (solution lines).
- L3 the hours budget: 45 min/day \u2192 273.75 h/year \u2192 roughly one rung plus a
  margin against the ~200-hour rule (solution figure: the hours bars).
- L4 the SM-2 computation: EF = 2.5, intervals from 1 day to the fifth review
  (1, 6, 15, 38, 95 \u2014 show each round() step) (solution figure: the timeline).
- L5 the i+1 chooser: three texts at i-1, i+1, i+3 \u2014 which feeds acquisition and
  why (solution: the middle one; the others stale/noise).
- L6 essay: "Input first, drills second, exams last" \u2014 defend the whole
  chapter's method with Krashen, the curve and the hours arithmetic (prose
  solution, the chapter's own arc restated).

## HOUSE LAWS
(same as seats 1.1-1.3: word floor >= 6,000 target 7,000-9,000; \\uXXXX escapes;
NO $...$ math spans; SVG clearance >= 30 px, margins >= 8, no white background;
every printed number from the PINNED list; study-never-reproduce \u2014 paraphrase
Krashen, quote at most one short attributed phrase; terms block for
comprehensible input, i+1, savings, ease factor, graded reader; quiz then
exercises then a CLOSING PARA that closes the whole chapter \u2014 all four lessons
named, the bridge to ch.2 'The Grammar Core I' stated.)
