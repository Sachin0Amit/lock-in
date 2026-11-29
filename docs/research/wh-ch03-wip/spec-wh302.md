# SPEC wh302 — seat 3.2 of HSS RUN 4: world-history lesson 3.2 'Ming-Qing China and the Tribute World'

You are agent wh302 (Task ID 7-b). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh302.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh302: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh302.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch03-wip/v-wh302.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh302.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-ming-qing-tribute-world` (kebab, globally unique)
- number: `'3.2'`; title: `Ming-Qing China and the Tribute World`
- concepts: 'the Ming dynasty', 'the Qing dynasty', 'the tribute system',
  'Zheng He', 'the Yongle Emperor', 'the Forbidden City', 'the imperial
  examination', 'the eight-legged essay', 'the Mandate of Heaven'
- objectives: 5-6 lines (narrate the Ming restoration and the 1644 pivot; read the
  treasure-voyage timeline; explain the tribute system as an order, not just trade;
  describe the examination ladder and the bagu wen form; do the CE-span arithmetic)
- prerequisites: `['wh-gunpowder-empires']`
- sources: `['wh-web-mingqing', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine 55/55 GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (Wikipedia 'Timeline of the Ming treasure voyages' + Wikipedia
'Ming treasure voyages' + afe.easia.columbia.edu; Wikipedia 'Forbidden City' +
smarthistory.org + UNESCO whc.unesco.org/en/list/439; Wikipedia 'Imperial
examination' + brewminate + Princeton Elman 'Eight-Legged Essay' PDF):
- Ming dynasty 1368-1644 = 276 years; Qing dynasty 1644-1912 = 268 years; together
  276 + 268 = 544 years; the 1644 pivot (Li Zicheng's rebels took Beijing in April
  1644; the Qing claimed the Mandate the same year).
- Zheng He's treasure fleet: SEVEN ocean voyages between 1405 and 1433 = 28 years;
  the Yongle Emperor ordered the fleet built in 1403 (1405 - 1403 = 2 years to the
  first sailing); six of the seven voyages under Yongle (r. 1402-1424 = 22 years);
  the fleet reached Southeast Asia, India, Arabia and the African coast.
- The Forbidden City in Beijing: built 1406-1420 = 14 years; the Ming seat 1420-1644
  = 224 years; home to 24 emperors across the Ming and Qing.
- The imperial examination (keju): the civil-service ladder selecting officials on
  Confucian learning; its Ming-Qing form was the eight-legged essay (bagu wen) with
  eight required sections, ~700-character format — the defining character of the
  Ming and Qing examinations.
- The tribute system: neighbouring states sent tribute missions, performed the
  rites (kowtow), received enfeoffment and gifts — a diplomatic ORDER centred on
  the emperor, not merely a trade scheme.
- NCERT Themes class-11 anchor: Theme 7 'Paths to Modernisation' (the Ming-Qing
  state; the examination system). The AP Unit 3 register carries East Asia as the
  land empire that did NOT fall to guns-from-outside in this era.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (China as the largest land empire of the era; the
   chapter's question: why the strongest state on earth built tribute, not
   conquest, after 1433).
2. heading 'The Ming restoration' + definition callout (Mandate of Heaven) + paras
   (1368 founding; Yongle 1402-1424 = 22 years; Beijing and the Forbidden City
   1406-1420 = 14 years, the Ming seat 1420-1644 = 224 years) + BODY FIGURE A:
   the Ming-Qing timeline (1368 / 1403 fleet ordered / 1405-1433 voyages band /
   1420 Forbidden City / 1644 pivot / 1912 end; the 276, 268, 544 spans labelled).
3. heading 'Zheng He's treasure fleet' + paras (seven voyages 1405-1433 = 28
   years; Yongle ordered the fleet 1403; the route to the African coast; why the
   voyages stopped — the court's fiscal-military choice: land frontiers first)
   + example Illustration (>= 4 steps): 'Costing a treasure voyage' (ships ->
   crew -> tribute cargo -> the court's ledger -> the stop decision).
4. heading 'The tribute world' + paras (missions, kowtow, enfeoffment, gifts; the
   order vs a trade scheme; the diaspora of merchants outside the system) + BODY
   FIGURE B: the tribute-system ring diagram (emperor at centre -> envoys ->
   tribute in -> enfeoffment + gifts out -> the ritual that prices the hierarchy).
5. heading 'The examination state' + paras (keju ladder county -> province ->
   capital -> palace; the bagu wen eight-section form, ~700 characters; the
   orthodoxy it enforced; who it included and excluded) + BODY FIGURE C: the
   exam-ladder diagram with the bagu skeleton inset.
6. heading '1644: the Qing pivot' + paras (Li Zicheng takes Beijing April 1644;
   the Qing claim the Mandate the same year; Qing 1644-1912 = 268 years; 24
   emperors across both dynasties; what changed, what continued) + example
   Illustration (>= 4 steps): 'Reading the 1644 pivot as continuity'.
7. insight callout: the tribute order compared with the gunpowder-empires'
   tribute-taking (a hierarchy priced in ritual vs an empire priced in soldiers)
   + exam callout (tone 'exam'): AP Unit 3 + NCERT Themes ch. 7 + the UPSC GS-I
   register.
8. terms block (>= 8 items: Ming, Qing, Mandate of Heaven, Yongle, Zheng He,
   tribute system, kowtow, enfeoffment, keju, bagu wen).
9. formula cards (>= 4): 'The dynasty-span law' (end - start, e.g. 1644 - 1368 =
   276); 'The combined law' (276 + 268 = 544); 'The voyage window' (1433 - 1405
   = 28); 'The Ming seat' (1644 - 1420 = 224).
10. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [3, 0, 2, 1, 3] and the correct option MUST contain the
    pinned token: (1) '1405', (2) 'tribute', (3) 'eight-legged' (or 'bagu'),
    (4) '1644', (5) 'Qing'. Every explain >= 60 chars auditing each wrong option.
11. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Ming-Qing span chart (276 + 268 = 544, true-to-scale bars);
    (b) the voyage window working (1405 -> 1433 = 28; fleet ordered 1403 = 2
    years earlier);
    (c) the Forbidden City seat panel (14 build years vs 224 seat years).
    All 15 answers engine-verifiable (spans, gaps, orderings, classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c32 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f32 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh3B (wh3BSvg, wh3BTxt, wh3BLine, wh3BBox, wh3BDot, wh3BArrow,
  wh3BRect...); wh3BSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh3BF1..wh3BF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh302.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (276 =
1644-1368; 268 = 1912-1644; 544 = 276+268; 28 = 1433-1405; 2 = 1405-1403;
22 = 1424-1402; 14 = 1420-1406; 224 = 1644-1420; 24 emperors; the 1644 pivot;
quiz key [3,0,2,1,3]); then `async function runPins()` with P01..P10 (P01 part
loads + export lessonWh302 — the import line MUST be exactly
`  try { mod = await import('./part-wh302')` so the assembler can redirect it;
P02 quiz keys [3,0,2,1,3] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 3 + P04d named trio (mingqing-timeline/tribute-ring/
exam-ladder); P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4 formula
cards; P07 countLessonWords >= 6000; P09a-h full SVG law with the 14-color
allow-list; P10 math-span laws). END with the EXACT bottom harness section
(assembler cuts at the marker) — same text as the v-wh102.ts bottom harness but
with labels 'wh302-engine' / 'wh302-pins' and `if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh302) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh302 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
