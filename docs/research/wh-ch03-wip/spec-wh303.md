# SPEC wh303 — seat 3.3 of HSS RUN 4: world-history lesson 3.3 'The Aztec and Inca States'

You are agent wh303 (Task ID 7-c). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh303.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh303: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh303.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch03-wip/v-wh303.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh303.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-aztec-and-inca-states` (kebab, globally unique)
- number: `'3.3'`; title: `The Aztec and Inca States`
- concepts: 'Tenochtitlan', 'the Triple Alliance', 'chinampas', 'the tribute
  empire', 'Tawantinsuyu', 'mita', 'quipu', 'the Qhapaq Nan', 'Pachacuti',
  'Cajamarca'
- objectives: 5-6 lines (narrate the two American empires the ocean-crossers met;
  compare a tribute empire with a labour-tax empire; read the four-quarters
  diagram; explain chinampas as engineered agriculture; do the CE-span arithmetic)
- prerequisites: `['wh-gunpowder-empires', 'wh-ming-qing-tribute-world']`
- sources: `['wh-web-americas', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine 55/55 GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (Wikipedia 'Aztec Empire' + history.com 'Aztec capital falls
August 13 1521' + doaks.org; Smithsonian americanindian.si.edu 'The Great Inka
Road' + Wikipedia 'Inca road system'; Britannica + worldhistory.org 'Pachacuti';
Wikipedia 'Ransom Room' + thoughtco + wmf.org; chinampas records, 200,000+ fed):
- Tenochtitlan founded c. 1325 (traditional date) on Lake Texcoco; the Aztec
  Empire began as the Triple Alliance of Tenochtitlan, Texcoco and Tlacopan,
  formed in 1428; 1325 -> the fall in 1521 = 196 years; 1428 -> 1521 = 93 years.
- Tenochtitlan fell to Cortes on 13 August 1521 after a siege beginning in May
  1521 (the four calendar months May-Aug); the chinampas — artificial island
  gardens on the lake — fed a population of over 200,000.
- The Aztec state was a TRIBUTE EMPIRE: conquered cities paid tribute in goods;
  the empire was loose, alliance-based, ritual-backed.
- Inca: Pachacuti (Pachacuti Inca Yupanqui), the ninth Sapa Inca (r. 1438-1471
  = 33 years), transformed the kingdom of Cusco into the empire Tawantinsuyu —
  'the four quarters together'; 1438 - 1428 = 10 years after the Aztec alliance
  formed.
- The Qhapaq Nan (the Great Inca Road) reached about 40,000 km, crossing six
  modern nations; the mita was the labour tax — the head of EVERY household
  owed rotating labour to the state (roads, armies, storehouses).
- The quipu: knotted cords recording censuses, stores and accounts — an empire
  administered WITHOUT writing.
- The falls: Tenochtitlan 13 August 1521; Atahualpa captured by Pizarro at
  Cajamarca in November 1532, offered a ransom — a room 6.7 m x 5.17 m (22 ft
  x 17 ft) filled once with gold and twice with silver — and was executed in
  1533 (captivity about 8 months). 1521 -> 1532 = 11 years between the two
  falls (the two American empires fell within 11 years of each other).

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the chapter's American counter-case: two empires
   that ran without the gunpowder engine, met by ocean-crossers in 1519-1532;
   what land empire meant WITHOUT the Old World's tools).
2. heading 'The Mexica and the lake' + definition callout (chinampas) + paras
   (Tenochtitlan c. 1325; the Triple Alliance 1428 of Tenochtitlan-Texcoco-
   Tlacopan; chinampas feeding 200,000+; tribute flows from conquered cities)
   + BODY FIGURE A: the Valley-of-Mexico schematic (the lake, Tenochtitlan,
   Texcoco, Tlacopan, chinampa plots, tribute arrows inward).
3. heading 'Tawantinsuyu: the four quarters' + paras (Pachacuti the ninth Sapa
   Inca 1438-1471 = 33 years; Cusco -> the four quarters; the Qhapaq Nan 40,000
   km across six modern nations; mita as the universal labour tax; storehouses
   and censuses) + BODY FIGURE B: the Tawantinsuyu four-quarters diagram (Cusco
   as hub, Chinchaysuyu/Antisuyu/Contisuyu/Collasuyu, road spokes, the 40,000 km
   census labelled).
4. heading 'Running an empire without writing' + paras (quipu cords: knots +
   colours + twists = censuses, stores, accounts; the quipucamayocs; the
   storehouse state) + BODY FIGURE C: the quipu anatomy diagram (main cord,
   pendant cords, knot types, a census read out) + example Illustration (>= 4
   steps): 'How a mita rotation ran' (census -> household register -> rotation
   call-up -> labour banked -> storehouses).
5. heading 'Comparing the two American states' + paras (a tribute empire of
   goods vs a labour-tax empire of bodies; loose alliance vs vertical
   administration; ritual capital: sacrifice and festival vs sun-cult and
   reciprocity) + BODY FIGURE D: the two-column comparison chart (Aztec/Inca
   across founding, span, revenue, administration, legitimation).
6. heading 'The falls: 1521 and 1532' + paras (13 August 1521 after the May-
   beginning siege; Cajamarca November 1532; the ransom room 6.7 x 5.17 m,
   gold once + silver twice; the execution 1533, ~8 months' captivity; 11 years
   between the falls — and the germs and allies that decided both) + example
   Illustration (>= 4 steps): 'Costing the ransom room' (volume -> gold mass ->
   the empire's stores -> what it says about the Inca economy).
7. insight callout: the American states prove 'empire' is a family of solutions,
   not a single engine + exam callout (tone 'exam'): AP Unit 3 comparative
   frames + NCERT Themes ch. 4's pastoral/frontier register + the UPSC GS-I
   world register.
8. terms block (>= 8 items: Tenochtitlan, Triple Alliance, chinampas, tribute
   empire, Tawantinsuyu, Qhapaq Nan, mita, quipu, Pachacuti, Cajamarca).
9. formula cards (>= 4): 'The CE gap law' (1521 - 1428 = 93); 'The reign-span
   law' (1471 - 1438 = 33); 'The falls gap' (1532 - 1521 = 11 years); 'The
   ransom census' (gold once + silver twice = 3 room-fills).
10. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [2, 3, 0, 1, 2] and the correct option MUST contain the
    pinned token: (1) 'Tenochtitlan', (2) 'chinampas', (3) 'quipu', (4) 'mita',
    (5) 'Pachacuti'. Every explain >= 60 chars auditing each wrong option.
11. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Tenochtitlan ladder (1325 -> 1428 -> 1521 = 196 with the 93 sub-gap);
    (b) the Pachacuti bar (1438-1471 = 33) beside the alliance gap (1438 - 1428
    = 10);
    (c) the falls gap chart (1521 vs 1532, the 11-year band).
    All 15 answers engine-verifiable (gaps, spans, orderings, classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c33 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f33 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh3C (wh3CSvg, wh3CTxt, wh3CLine, wh3CBox, wh3CDot, wh3CArrow,
  wh3CRect...); wh3CSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh3CF1..wh3CF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh303.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (196 =
1521-1325; 93 = 1521-1428; 33 = 1471-1438; 10 = 1438-1428; 11 = 1532-1521;
40,000 km; 200,000; 3 alliance members; 4 quarters; the ransom census 3;
quiz key [2,3,0,1,2]); then `async function runPins()` with P01..P10 (P01 part
loads + export lessonWh303 — the import line MUST be exactly
`  try { mod = await import('./part-wh303')` so the assembler can redirect it;
P02 quiz keys [2,3,0,1,2] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 3 + P04d named trio (valley-map/four-quarters/quipu-anatomy
or the comparison chart); P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4
formula cards; P07 countLessonWords >= 6000; P09a-h full SVG law with the
14-color allow-list; P10 math-span laws). END with the EXACT bottom harness
section (assembler cuts at the marker) — same text as the v-wh102.ts bottom
harness but with labels 'wh303-engine' / 'wh303-pins' and
`if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh303) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh303 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
