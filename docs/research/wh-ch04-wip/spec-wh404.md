# SPEC wh404 — seat 4.4 of HSS RUN 6: world-history lesson 4.4 'The Land and Sea Route Comparison'

You are agent wh404 (Task ID 7-d). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/part-wh404.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh404: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/v-wh404.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch04-wip/v-wh404.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh404.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh304.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh304.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-land-and-sea-route-comparison` (kebab, globally unique)
- number: `'4.4'`; title: `The Land and Sea Route Comparison`
- concepts: 'the capacity gap', 'the cost per tonne', 'the monsoon timetable
  vs the caravan season', 'choke points', 'oasis nodes', 'Zheng He's window',
  'the sea routes win', 'the hand-off to ch.5'
- objectives: 5-6 lines (compare capacity: 0.18 t camel vs the 21.3x hold
  proxy; compare reliability: the monsoon timetable vs the caravan season;
  compare the geometry: choke points vs oasis nodes; price the 120 m treasure
  ship against the 26 m Santa Maria; reuse Zheng He's 28-year window against
  ch.3's land empires; state the honest hand-off to ch.5's voyages)
- prerequisites: `['wh-goods-technologies-religions-in-motion']`
- sources: `['wh-web-compare', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (SOURCE_LOG key hss-wh-web-ground-ch04; the fleet and camel
numbers re-pinned from the same records as seats 4.1-4.3):
- Capacity: one camel carried ~181 kg (400 lb) across the deep desert, up to
  544 kg (1,200 lb) short-haul; the largest treasure ships measured ~120 m
  against the Santa Maria's ~26 m — a 4.6x length ratio, 21.3 as the rough
  hold proxy (the ratio squared). The honest comparison: ships carried orders
  of magnitude more per voyage; land routes carried dense value only.
- Speed: a caravan leg of 2,400 km ran 70-90 days; a monsoon round voyage
  ran about one year (~365 days; one caravan leg is roughly a quarter of a
  monsoon year: 365//4 = 91).
- Geometry: land networks thread oasis nodes (Sijilmasa, Taghaza, Timbuktu);
  sea networks pass choke points (the Malacca strait, Hormuz, the Red Sea
  gate) — whoever taxes a choke point taxes everything.
- Zheng He's window 1405-1433 = 28 years, seven voyages (4-year average
  spacing) reused as the sea-empire comparison against ch.3's land empires:
  the fleet did not garrison ports — the Portuguese a century later would.
- The hand-off: da Gama reached Calicut in 1498 — 6 years after Columbus's
  1492 voyage, 65 years after Zheng He's last voyage; the 1200-1500 frame is
  300 years and the AP window 1200-1450 = 250 years; ch.5 'Transoceanic
  Interconnections' opens with the voyages.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the chapter's last question: land or sea?
   The comparison is the exam's favourite comparative frame — AP Unit 2's
   closing task — and the door to ch.5).
2. heading 'Capacity: the hold beats the hump' + definition callout (the
   capacity gap) + paras (0.18 t camel vs the 21.3x hold proxy; dense value
   only on land; bulk moved by sea) + BODY FIGURE A: the capacity diagram.
3. heading 'Reliability: timetable vs season' + paras (the monsoon's one-year
   round trip vs the 70-90-day caravan legs; 365//4 = 91; what each network
   could promise) + BODY FIGURE B: the speed bracket diagram.
4. heading 'Geometry: nodes vs choke points' + paras (oasis nodes on land;
   straits at sea; Malacca and Hormuz; taxation at choke points) + BODY
   FIGURE C: the choke-points vs oasis-nodes map.
5. heading 'Zheng He's window against the land empires' + paras (28 years,
   seven voyages, 4-year spacing; the fleet that did not conquer — size as
   the weapon; ch.3's land empires held territory, the sea empires held
   water; the honest contrast) + BODY FIGURE D: the sea-empire vs land-empire
   comparison chart.
6. heading 'The verdict and the hand-off' + paras (the sea routes win for
   bulk and cost; the land routes persist for speed of transfer and dense
   value; da Gama 1498 = 6 years after Columbus, 65 after Zheng He's last
   voyage; the 300-year frame closing; what ch.5 opens) + example
   Illustration (>= 4 steps): 'Costing a tonne of pepper by each network'
   (camel load -> legs -> handoffs vs hold -> legs) + insight callout (the
   comparison is not land bad / sea good — each priced its goods) + exam
   callout (tone 'exam'): the AP Unit 2 comparative task + NCERT Themes
   register + UPSC GS-I.
7. terms block (>= 8: capacity gap, hold proxy, choke point, oasis node,
   monsoon timetable, caravan season, trading-post empire (foreshadow),
   transoceanic hand-off).
8. formula cards (>= 4): 'The capacity proxy' (4.6 squared = 21.3); 'The
   quarter-year law' (365//4 = 91); 'The window reuse' (1433-1405 = 28, 7
   voyages, 4 spacing); 'The hand-off gaps' (1498-1492 = 6; 1498-1433 = 65).
9. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
   intended keys [0, 1, 3, 2, 0] and the correct option MUST contain the
   pinned token: (1) 'capacity', (2) 'choke point', (3) 'monsoon', (4) 'Zheng
   He', (5) 'da Gama'. Every explain >= 60 chars auditing each wrong option.
10. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Zheng He window bar (28 years, 7 voyages); (b) the 300-year frame
    ladder (1200 -> 1450 -> 1500); (c) the length-ratio bar (120 m vs 26 m =
    4.6x, the 21.3 hold proxy).
    All 15 answers engine-verifiable (ratios, gaps, orderings,
    classifications). The exercises block is the lesson's LAST block.

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c44 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f44 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh4D (wh4DSvg, wh4DTxt, wh4DLine, wh4DBox, wh4DDot, wh4DArrow,
  wh4DRect...); wh4DSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh4DF1..wh4DF4 (or F6).
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- CAPTION LAW: figure captions NEVER begin 'Figure N.' (the renderer prepends
  numbering); captions must name the figure.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh404.ts contract (mirror of the v-wh304.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (181 kg;
0.181 t; 0.544 t; 4.6 = round(120/26,1); 21.3 = round((120/26)**2,1);
365//4 = 91; 28 = 1433-1405; 7 voyages; 4 = 28//7; 1492; 1498; 6 = 1498-1492;
65 = 1498-1433; 300 = 1500-1200; 250 = 1450-1200; 70-90 days; quiz key
[3,0,4,2,1]); then `async function runPins()` with P01..P10 (P01 part loads +
export lessonWh404 — the import line MUST be exactly
`  try { mod = await import('./part-wh404')` so the assembler can redirect it;
P02 quiz keys [0,1,3,2,0] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 4 + P04d named figures (capacity diagram / speed bracket
diagram / choke-points vs oasis-nodes map / sea-empire vs land-empire
comparison chart); P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4
formula cards; P07 countLessonWords >= 6000; P09a-h full SVG law with the
14-color allow-list; P10 math-span laws; P11 the exercises block is the
lesson's LAST block). END with the EXACT bottom harness section (assembler
cuts at the marker) — same text as the v-wh304.ts bottom harness but with
labels 'wh404-engine' / 'wh404-pins' and `if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh404) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh404 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
