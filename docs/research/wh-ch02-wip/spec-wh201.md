# SPEC wh201 — seat 2.1 of HSS RUN 3: world-history lesson 2.1 'The First Farmers and Cities'

You are agent wh201 (Task ID 2-a). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch02-wip/part-wh201.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh201: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch02-wip/v-wh201.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch02-wip/v-wh201.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh201.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-first-farmers-and-cities` (kebab, globally unique)
- number: `'2.1'`; title: `The First Farmers and Cities`
- concepts: 'the Neolithic revolution', 'domestication', 'Uruk', 'cuneiform',
  'the ziggurat', 'Code of Hammurabi', 'the Great Pyramid', 'the Indus cities',
  'oracle bones', 'river-valley civilisations'
- objectives: 5-6 lines (explain why farming made cities possible; read a
  river-valley map; state what writing was FOR at Uruk; compare the four first
  urban civilisations; do the BCE date arithmetic)
- prerequisites: `[]`
- sources: `['wh-ncert-canon', 'wh-web-cities', 'wh-survey-ground']`

## VERIFY-BEFORE-WRITING (web duty)

Verify with WebSearch/WebFetch before use (drop the precise figure to 'c.' if a
fetch fails twice — never invent): Jericho's walls c. 9000 BCE; Code of Hammurabi
c. 1754 BCE with 282 laws; Narmer unifies Egypt c. 3100 BCE; the Indus (Harappan)
mature urban phase c. 2600-1900 BCE; Shang dynasty c. 1600-1046 BCE with oracle
bones at Anyang. Already verified this fire (use verbatim): Uruk the largest
settlement by c. 3200 BCE and the birthplace of writing circa 3200 BCE
(metmuseum.org + worldhistory.org); by 3000 BCE a walled city of over two square
miles with around a hundred thousand people (getty.edu); Great Pyramid built
c. 2560 BCE for Khufu, original height 146.6 m (today ~138.8), over 2 million
limestone blocks.

## The pinned facts (engine 39/39 GREEN — use THESE numbers verbatim)

- The Neolithic revolution: farming and herding replace foraging; Jericho's walls
  c. 9000 BCE as the early settled-town marker.
- Uruk: largest settlement in southern Mesopotamia (if not the world) by c. 3200
  BCE; birthplace of writing c. 3200 BCE; by 3000 BCE a walled city of over two
  square miles with around a hundred thousand people.
- Writing at Uruk began as ACCOUNTING (temple administration: grain, labour,
  livestock), written on clay tablets in cuneiform.
- Egypt: Narmer's unification c. 3100 BCE; the Great Pyramid c. 2560 BCE for
  Khufu, original height 146.6 m (about 138.8 m today, 7.8 m lost), over 2 million
  limestone blocks.
- Code of Hammurabi c. 1754 BCE: 282 laws, carved on a stele — law as a public
  inscription.
- The four first-city river valleys: the Tigris-Euphrates (Uruk, Ur), the Nile
  (Memphis, later the pyramid fields of Giza), the Indus (Harappa, Mohenjo-daro,
  mature phase c. 2600-1900 BCE), the Yellow River/Huang He (Shang c. 1600-1046
  BCE, oracle bones at Anyang).
- The date arithmetic (no-year-zero law for BCE->CE; BCE->BCE gaps are plain
  subtraction): unification 3100 -> pyramid 2560 = 540 years; Uruk 3200 ->
  Hammurabi 1754 = 1446 years; Jericho 9000 -> Uruk 3200 = 5800 years; Indus
  mature span 2600-1900 = 700 years; Shang span 1600-1046 = 554 years.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the runway from foraging to cities; why surplus
   is the hinge; this chapter's promise — the world before 1200).
2. heading 'The Neolithic revolution' + definition callout + paras (domestication
   of wheat/barley/rice and of sheep/goats/cattle; surplus -> storage ->
   specialization) + BODY FIGURE A: the four river valleys map schematic
   (Tigris-Euphrates, Nile, Indus, Huang He with first-city markers and dates).
3. heading 'Uruk and the invention of writing' + definition callout (cuneiform) +
   paras (temple economy; accounting as the first literature; clay tablets;
   cylinder seals) + the pinned Uruk census (3200 BCE largest + writing; 3000 BCE
   walled >2 sq mi, ~100,000 people) + example Illustration (>= 4 steps): 'How a
   temple ledger becomes a city' (grain in -> tally -> tablet -> administrator ->
   wall).
4. BODY FIGURE B: the Neolithic-to-cities timeline (9000 -> 1754 BCE: Jericho,
   Uruk largest, Narmer's unification, the Great Pyramid, Hammurabi; the 5800 and
   1446 gaps labelled) + paras reading the timeline.
5. heading 'Egypt: the Nile and the state' + paras (unification c. 3100; the
   pyramid as census-of-labour: 146.6 m, 7.8 m lost, >2 million blocks; law as
   inscription: Hammurabi 282 laws) + BODY FIGURE C: the pyramid height panel
   (146.6 vs 138.8, the 7.8 m band marked, the >2M blocks census) + example
   Illustration (>= 4 steps): 'Reading the pyramid as evidence' (quarry -> ramp
   -> block count -> workforce -> state).
6. heading 'The Indus and the Yellow River' + paras (Harappa/Mohenjo-daro mature
   2600-1900 = 700 years, the undeciphered script, standard weights; Shang
   1600-1046 = 554 years, oracle bones, Anyang, the ancestor-writing line) +
   example Illustration (>= 4 steps): 'What an oracle bone can and cannot tell'.
7. insight callout: the four valleys compared (rivers make surplus; surplus makes
   record-keepers; record-keepers make states) + exam callout (tone 'exam'):
   UPSC GS-I ancient-world register + NCERT Themes chs 2-3 + the AP unit.
8. terms block (>= 8 items: Neolithic revolution, domestication, surplus,
   cuneiform, ziggurat, city-state, stele, oracle bones, river-valley
   civilisation).
9. formula cards (>= 4): 'The BCE gap law' (gap = later-BCE minus earlier-BCE,
   e.g. 3200 - 1754 = 1446); 'The no-year-zero law' (BCE->CE span = A + B - 1);
   'The pyramid height loss' (146.6 - 138.8 = 7.8 m); 'The four-valley census'
   (4 rivers, 700 + 554 = 1254 years of mature Indus + Shang rule).
10. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [2, 1, 0, 3, 2] and the correct option MUST contain the
    pinned token: (1) 'Neolithic', (2) 'Uruk', (3) 'Hammurabi', (4) 'Indus',
    (5) 'oracle bones'. Every explain >= 60 chars auditing each wrong option.
11. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the BCE-ladder working (9000->3200 = 5800; 3200->1754 = 1446);
    (b) the pyramid height panel re-drawn as the 7.8 m loss;
    (c) the four-valley span chart (Indus 700 vs Shang 554, sum 1254). All 15
    answers engine-verifiable (gaps, spans, censuses, classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c21 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh2A (wh2ASvg, wh2ATxt, wh2ALine, wh2ABox, wh2ADot, wh2AArrow,
  wh2ARect...); wh2ASvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh2AF1..wh2AF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (BCE as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh201.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (540 =
3100-2560; 1446 = 3200-1754; 5800; 700; 554; 7.8; 282; 100,000; the four
valleys; quiz key; exercise witnesses); then `async function runPins()` with
P01..P10 (P01 part loads + export lessonWh201; P02 quiz keys [2,1,0,3,2] + 4
options + tokens + explains >= 60; P03 15 exercises L1-L6 spanned + steps >= 3
+ answers + P08 numeric containment; P04a body figures >= 3 + P04d named trio
(valleys-map/neolithic-timeline/pyramid-panel); P04b-c solution figures >= 3;
P05 terms >= 8; P06 >= 4 formula cards; P07 countLessonWords >= 6000; P09a-h
full SVG law with the 14-color allow-list; P10 math-span laws). END with the
EXACT bottom harness section (assembler cuts at the marker) — same text as the
v-wh102.ts bottom harness but with labels 'wh201-engine' / 'wh201-pins' and
`if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh201) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh201 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
