# SPEC wh203 — seat 2.3 of HSS RUN 3: world-history lesson 2.3 'The Silk Roads and the Medieval World' (CHAPTER-CLOSING)

You are agent wh203 (Task ID 2-c). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch02-wip/part-wh203.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh203: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch02-wip/v-wh203.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch02-wip/v-wh203.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh203.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template,
  including the EXACT bottom harness block with the '/* bottom harness' marker)

## The lesson (identity fields EXACT)

- id: `wh-silk-roads-and-the-medieval-world` (kebab, globally unique)
- number: `'2.3'`; title: `The Silk Roads and the Medieval World`
- concepts: 'the Silk Roads', 'Zhang Qian', 'the Han opening', 'religions in
  motion', 'the Abbasid world', 'Baghdad', 'the Battle of Talas', 'Song China',
  'feudal Europe', 'Ghana', 'the Maya', 'the 1200 starting line'
- objectives: 5-6 lines (date the Silk Road's arc with the no-year-zero law;
  trace goods, technologies and religions along the routes; read the Abbasid
  world's rise and fall; snapshot the world as 1200 finds it; close the
  chapter's arc)
- prerequisites: `['wh-first-farmers-and-cities', 'wh-classical-world-greece-and-rome']`
- sources: `['wh-web-routes', 'wh-ncert-canon', 'wh-survey-ground']`
- CHAPTER-CLOSING duty: the lesson's LAST block is a para that closes the
  chapter's arc (the runway -> the classical age -> the connected medieval world
  -> the 1200 starting line where the next chapter's land empires wait). The
  assembler/verifier asserts a chapter-closing paragraph.

## VERIFY-BEFORE-WRITING (web duty)

Verify with WebSearch/WebFetch before use (drop the precise figure to 'c.' if a
fetch fails twice — never invent): Justinian's silkworm smuggling 552 CE; paper
reaching Samarkand in the aftermath of Talas 751; the Ghana empire c. 700-1240
with its gold-salt trade; the Maya classic period c. 250-900 CE; Kaifeng as the
world's largest city c. 1100 (~1 million). Already verified this fire (use
verbatim): Zhang Qian departed Chang'an 138 BCE; the Han officially opened trade
with the west in 130 BCE (worldhistory.org + history.com); the Silk Road network
over 6,400 km, active from the second century BCE until the mid-15th century
(wikipedia); Han dynasty 202 BCE-220 CE (worldhistory.org); Tang 618-907; the
Abbasids rise 750, al-Mansur founds Baghdad 762, Hulagu's Mongols breach Baghdad
10 April 1258 (wikipedia + standard record); the Battle of Talas 751, the first
and only China-caliphate clash (medievalists.net); Song 960-1279, Champa rice
driving the population to an estimated 100 million, Bi Sheng's movable type
c. 1040 (wikipedia + historyhit + everything-everywhere).

## The pinned facts (engine 39/39 GREEN — use THESE numbers verbatim)

- Zhang Qian's first mission departs 138 BCE; official Han trade opens 130 BCE
  (8 years later: 138 - 130); the two missions 19 years apart (138 - 119).
- The Silk Road arc: 130 BCE -> 1453 CE = 1582 years (130 + 1453 - 1, no year
  zero); a land network over 6,400 km.
- The Han 202 BCE-220 CE = 421 years (202 + 220 - 1); the Tang 618-907 = 289
  years; the Abbasid 750-1258 = 508 years; Baghdad founded 762, breached 10
  April 1258 = 496 years of the city.
- The Battle of Talas 751 (the first and only China-caliphate clash); paper's
  westward travel in its aftermath; Justinian's silk secret 552 CE precedes
  Talas by 199 years (751 - 552).
- The 1200 starting line: Song China 960-1279 = 319 years, Bi Sheng's movable
  type c. 1040 inside the Northern Song (960-1127), Champa rice -> ~100 million
  people; feudal Europe's manors and three-field rotation; Ghana c. 700-1240 =
  540 years of the gold-salt trade; the Maya classic c. 250-900 = 650 years; the
  Americas developing apart from Eurasia.
- Date arithmetic (no-year-zero law for BCE->CE): the Silk Road 1582; the Han
  421; the durations 289, 508, 496, 319, 540, 650.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the classical empires were never islands — the
   routes connect them; what a 'road' means when it is 6,400 km of relay
   segments; this lesson closes the chapter by drawing the world's map at 1200).
2. heading 'Zhang Qian and the opening' + definition callout (the Silk Roads) +
   paras (138 BCE departure; 130 BCE official opening — the 8-year gap; the
   6,400 km reality of relayed segments; silk west, horses and jade east) +
   example Illustration (>= 4 steps): 'One bolt of silk, four owners' (Chang'an
   weaver -> Sogdian middleman -> Parthian toll -> Roman buyer).
3. BODY FIGURE A: the Silk Road route schematic (Chang'an -> Dunhuang ->
   Samarkand -> Baghdad -> Constantinople; the >6,400 km span; the 130 BCE ->
   1453 CE arc) + paras reading it.
4. heading 'Goods, technologies, religions' + paras (silk and the Roman drain;
   Justinian's 552 silk secret; paper west after Talas 751 — the 199-year gap
   between the two technology transfers; Buddhism eastward, Christianity and
   Islam along the routes) + BODY FIGURE B: the goods-and-ideas exchange chart
   (east->west: silk, paper, gunpowder-later; west->east: glass, wool, horses;
   both: religions, scripts, disease) + example Illustration (>= 4 steps): 'The
   two technology transfers, 199 years apart' (552 silk-worms smuggled; 751
   Talas; paper-train Samarkand -> Baghdad -> Europe).
5. heading 'The Abbasid world' + paras (750 rise; Baghdad 762; the House of
   Wisdom tradition; the 508-year caliphate arc; 10 April 1258 — the Mongol
   breach, 496 years of the city) + derivation 1 'Dynasty durations' (the
   census: Han 421, Tang 289, Abbasid 508, Song 319 — computed with the
   no-year-zero law and end - start, steps with formula fields, result).
6. BODY FIGURE C: the dynasties duration chart (four horizontal bars: Han 421,
   Tang 289, Abbasid 508, Song 319) + paras (what duration measures and what it
   hides: continuity of institutions vs continuity of dynasty).
7. heading 'The world as 1200 finds it' + paras (the four starting lines: Song
   China — Champa rice, ~100 million, Bi Sheng c. 1040; the Abbasid twilight;
   feudal Europe's manors and Ghana's gold-salt 540-year run; the Maya classic
   650 years and the Americas apart) + BODY FIGURE D: the 1200 four-panel
   snapshot (four labelled panels with their dates and one fact each) + example
   Illustration (>= 4 steps): 'Standing at the 1200 line' (what each region
   cannot yet know: the Mongols, the oceanic turn, the printing wave).
8. insight callout: the route logic that survives every dynasty (networks outlive
   states) + exam callout (tone 'exam'): UPSC GS-I Silk Road/medieval register +
   NCERT Themes chs 4-5 + the AP networks-of-exchange unit.
9. terms block (>= 8 items: Silk Roads, relay trade, Zhang Qian, caliphate,
   House of Wisdom, movable type, manorialism, three-field rotation, gold-salt
   trade, starting line).
10. formula cards (>= 4): 'The no-year-zero law' (130 + 1453 - 1 = 1582 years of
    Silk Road); 'The missions gap' (138 - 130 = 8; 138 - 119 = 19); 'The city
    years' (1258 - 762 = 496 years of Baghdad); 'The technology-transfer gap'
    (751 - 552 = 199 years between silk and paper).
11. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [3, 2, 1, 0, 3] and the correct option MUST contain the
    pinned token: (1) 'Silk Roads', (2) 'Zhang Qian', (3) '130 BCE', (4)
    'Abbasid' (or 'Baghdad'), (5) '1200'. Every explain >= 60 chars auditing
    each wrong option.
12. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Silk Road 1582-year span drawn across the era line;
    (b) the dynasties duration chart re-drawn for the answer;
    (c) the 1200 starting-line panel re-drawn with the four regions. All 15
    answers engine-verifiable (spans, gaps, durations, classifications).
13. CHAPTER-CLOSING para (the last block): closes the chapter's arc — runway ->
    classical age -> connected medieval world -> the 1200 starting line where
    ch.3's land empires wait.

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c23 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f23 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh2C (wh2CSvg, wh2CTxt, wh2CLine, wh2CBox, wh2CDot, wh2CArrow,
  wh2CRect...); wh2CSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh2CF1..wh2CF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (BCE as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh203.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (8 = 138-130;
19 = 138-119; 1582 = 130+1453-1; 421 = 202+220-1; 289; 508; 496 = 1258-762; 199 =
751-552; 319; 540; 650; quiz key; exercise witnesses); then `async function
runPins()` with P01..P10 (P01 part loads + export lessonWh203; P02 quiz keys
[3,2,1,0,3] + 4 options + tokens + explains >= 60; P03 15 exercises L1-L6 spanned
+ steps >= 3 + answers + P08 numeric containment; P04a body figures >= 3 + P04d
named trio (route-schematic/exchange-chart/starting-line); P04b-c solution
figures >= 3; P05 terms >= 8; P06 >= 4 formula cards; P07 countLessonWords
>= 6000; P09a-h full SVG law with the 14-color allow-list; P10 math-span laws;
PLUS a chapter-closing-para check: the LAST block kind === 'para'). END with the
EXACT bottom harness section (assembler cuts at the marker) — same text as the
v-wh102.ts bottom harness but with labels 'wh203-engine' / 'wh203-pins' and
`if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh203) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh203 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
