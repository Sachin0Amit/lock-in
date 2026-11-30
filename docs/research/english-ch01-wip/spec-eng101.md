# SPEC — seat 1.1 `eng-cefr-six-rungs` "The CEFR's Six Rungs" (LANG RUN 1)

## OUTPUT (exact)
`docs/research/english-ch01-wip/part-eng101.ts` — one self-contained TS file
exporting `export const lessonEng101: Lesson = {...}` with
`import type { Lesson } from '../../../src/data/library/types'`.
Stage the write: first Write the file skeleton (header + helpers + lesson meta +
empty blocks array), then Edit-append the blocks section by section.

## FILE HEADER (paste verbatim, then keep for every figure)
```ts
import type { Lesson } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const eng1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const eng1ATxt = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng1ALine = (x1: number, y1: number, x2: number, y2: number, color = c11.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const eng1ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1ADot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const eng1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
```
(You may add at most two more helpers in the same house style — e.g. an
eng1ABar for bar charts, an eng1ATable row helper — same naming law.)

## LESSON META
- id: 'eng-cefr-six-rungs' · number: '1.1' · title: 'The CEFR\u2019s Six Rungs'
- concepts: 'CEFR', 'can-do descriptors', 'Basic User', 'Independent User', 'Proficient User', 'Companion Volume 2020', 'IELTS band scale', 'guided learning hours'
- objectives: state what the CEFR is and when it was published and extended; name the six levels and the three broad bands; read a can-do descriptor as a claim about what a learner can DO; place IELTS, TOEFL and the Cambridge exams on the ladder; compute an IELTS overall band from four skills
- sources: ['cefr-coe-table1', 'cefr-companion-2020', 'ielts-scoring', 'ielts-cefr', 'toefl-2026-scale', 'cambridge-glh', 'murphy-egu-5e']

## PINNED NUMBERS (only these may appear; attribute in prose)
1. CEFR = Common European Framework of Reference for Languages; Council of
   Europe; published 2001; Companion Volume 2020 added mediation, online
   communication, plurilingual/pluricultural competence.
2. Six levels A1, A2, B1, B2, C1, C2; three broad bands: Basic User (A1-A2),
   Independent User (B1-B2), Proficient User (C1-C2).
3. Global-scale can-dos (PARAPHRASE; at most one short quoted phrase per level,
   attributed): A1 \u2014 introduce yourself and others, ask/answer simple personal
   questions, interact simply if the other person speaks slowly and helps;
   A2 \u2014 routine exchanges on familiar matters, simple descriptions of background
   and immediate needs; B1 \u2014 main points of clear standard input on familiar
   matters, handle travel situations, connected text on familiar topics, give
   reasons for opinions; B2 \u2014 main ideas of complex concrete AND abstract text,
   fluent-enough interaction with native speakers without strain, detailed text
   and a defended viewpoint; C1 \u2014 demanding longer texts and implicit meaning,
   flexible use for social/academic/professional purposes, well-structured
   detailed text on complex subjects; C2 \u2014 ease with virtually everything heard
   or read, summarising and reconstructing arguments, precise finer shades.
4. Cambridge cumulative guided learning hours (official guideline table):
   A1 90-100, A2 180-200, B1 350-400, B2 500-600, C1 700-800, C2 1,000-1,200;
   the official rule of thumb "approximately 200 guided learning hours" per
   step, BUT the table's own mean deltas are uneven (~95, ~185, ~175, ~200,
   ~350) — print both honestly; the table is "a guideline only".
5. Cambridge exam ladder: A2 Key (KET), B1 Preliminary (PET), B2 First (FCE),
   C1 Advanced (CAE, scale score 180-199), C2 Proficiency (CPE); pre-A1 YLE
   Starters/Movers named.
6. IELTS: band 0-9 in half bands; labels 9 Expert / 8 Very good / 7 Good /
   6 Competent / 5 Modest / 4 Limited / 3 Extremely limited / 2 Intermittent /
   1 Non-user / 0 Did not attempt; four skills (Listening, Reading, Writing,
   Speaking); overall = the mean of the four rounded to the NEAREST half band,
   with exact .25 ties rounding UP to the half band and exact .75 ties rounding
   UP to the whole band; official worked examples: (6.5, 6.5, 5.0, 7.0) \u2192 mean
   6.25 \u2192 6.5; (4.0, 3.5, 4.0, 4.0) \u2192 mean 3.875 \u2192 4.0; (6.5, 6.5, 5.5, 6.0) \u2192 mean
   6.125 \u2192 6.0; scores valid two years; IELTS is deliberately NOT level-based
   (a continuum), the CEFR mapping is reference not equating.
7. IELTS\u2013CEFR overall-band mapping (official): 4.0-5.0 \u2192 B1, 5.5-6.5 \u2192 B2,
   7.0-8.0 \u2192 C1, 8.5-9.0 \u2192 C2; NO official mapping below B1; the mapping uses
   OVERALL bands, not skill bands; 6.5 sits on the B2/C1 border; C1 is the most
   widely accepted university-admission level.
8. TOEFL iBT: January 2026 the scale moved to 1-6 in half-band steps aligned to
   CEFR (1 and 1.5 \u2192 A1, 2 and 2.5 \u2192 A2, 3 and 3.5 \u2192 B1, 4 and 4.5 \u2192 B2, 5 and
   5.5 \u2192 C1, 6 \u2192 C2); total = the mean of the four section scores rounded to the
   nearest half band (their examples: 5.125 \u2192 5; 5.25 \u2192 5.5); comparable legacy
   0-120 totals (the SUM of four 0-30 sections) ride score reports for two years.
9. Murphy's English Grammar in Use 5e is "for intermediate learners" — i.e. the
   grammar core sits at B1-B2 (foreshadows 1.2's placement).

## FIGURE PLAN (>= 4 body figures, computed, precise)
- F1 the six-rung staircase (A1 bottom \u2192 C2 top, grouped by the three bands with
  band labels at left; each rung labelled with 2-3 can-do keywords).
- F2 the GLH cumulative-hours horizontal bar chart \u2014 bars to each level's range
  midpoint (95, 190, 375, 550, 750, 1,100), range whiskers shown, caption notes
  "official guideline, cumulative from beginner".
- F3 the exam\u2194rung mapping chart \u2014 the six rungs as rows; Cambridge exams in a
  left column, IELTS overall-band ranges as a numeric strip (4.0-5.0 / 5.5-6.5 /
  7.0-8.0 / 8.5-9.0), TOEFL 1-6 half-band steps in a right column; B1-row
  annotated "no IELTS mapping below 4.0".
- F4 the IELTS rounding flowchart \u2014 mean \u2192 nearest half band, the .25 tie \u2192 up
  to half, the .75 tie \u2192 up to whole, with the three official worked examples
  computed under the flow (arrows to 6.5, 4.0, 6.0).

## QUIZ (exactly 5 items, 4 options, keys [1,3,0,2,3], full explain each)
Q1 answer index 1 \u00b7 Q2 index 3 \u00b7 Q3 index 0 \u00b7 Q4 index 2 \u00b7 Q5 index 3.
Cover: the three broad bands; the Companion Volume year and additions; the IELTS
rounding of 6.25 (options 6.0 / 6.5 / 7.0 / 6.25); the level the IELTS 7.0-8.0
band maps to; what the TOEFL 1-6 scale's total is (average rounded, not sum).

## EXERCISES (L1-L6, worked solutions in the Cengage chain style, >= 3 solution figures)
- L1 match the three bands to their levels (solution: the membership list).
- L2 read a can-do sentence and place its rung (solution: the descriptor match).
- L3 GLH arithmetic: cumulative mean hours A1\u2192B1 vs B2\u2192C2 (solution lines with
  the numbers 95/190/375 vs 550/750/1100).
- L4 IELTS overall computation \u2014 two fresh quadruples, e.g. (7.0, 6.5, 6.0, 6.5)
  \u2192 mean 6.5 \u2192 6.5 and (5.5, 5.5, 6.0, 5.0) \u2192 mean 5.5 \u2192 5.5; plus a tie case
  (6.5, 6.0, 6.0, 6.5) \u2192 mean 6.25 \u2192 6.5 (solution figure: the rounding flow).
- L5 the mapping judgement: a 6.5 overall with a 7.5 speaking \u2014 why the
  institution asks for overall 7.0 (solution: overall-band mapping + border).
- L6 essay: defend "levels are can-do claims, not hours served" using the
  uneven deltas + the not-level-based honesty (prose solution).

## HOUSE LAWS
- Word floor: >= 6,000 (target 7,000-9,000) via countLessonWords — prose-rich
  paragraphs of 3-5 sentences; every section >= 150 words; no thin headings.
- Non-ASCII in TS strings as \\uXXXX escapes (\\u2014 em-dash, \\u2018\\u2019 quotes,
  \\u2192 arrow, \\u00e9 accents).
- NO math spans (no $...$) anywhere \u2014 language chapter; numbers in prose or SVG.
- SVG: no `$`; labels >= 30 px clear of strokes; viewBox margins >= 8; no white
  background rect (dark-mode safe); text-anchor middle for labels; font f11.
- Every number printed in prose must appear in the PINNED NUMBERS list.
- Study-never-reproduce: descriptors paraphrased, never copied wholesale; exam
  formats described in our own words; no invented statistics.
- Block mix per the house shape: heading/para/callout/figure/table/list/terms
  (use 'terms' for the CEFR vocabulary: can-do descriptor, global scale,
  Companion Volume, guided learning hours), then quiz, then exercises, then a
  closing para that hands to 1.2 (placement).
