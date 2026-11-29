# SPEC wh403 — seat 4.3 of HSS RUN 6: world-history lesson 4.3 'Goods, Technologies, Religions in Motion'

You are agent wh403 (Task ID 7-c). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/part-wh403.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh403: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/v-wh403.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch04-wip/v-wh403.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh403.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh303.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh303.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-goods-technologies-religions-in-motion` (kebab, globally unique)
- number: `'4.3'`; title: `Goods, Technologies, Religions in Motion`
- concepts: 'the Pax Mongolica', 'Marco Polo', 'Ibn Battuta', 'the Rihla',
  'paper money', 'the technology-transfer fan', 'the Black Death', 'Caffa',
  'Messina 1347', 'Sufi missionaries', 'the traveler-witnesses'
- objectives: 5-6 lines (read the 1200-1500 peak of the land routes under the
  Pax Mongolica; price the traveler-witnesses' journeys; trace the
  technology-transfer fan (paper, gunpowder, compass); narrate the plague
  cascade from Caffa 1346 to Europe 1347-1351; explain religions riding the
  diasporas; do the pace arithmetic 120,000 km / 29 years)
- prerequisites: `['wh-indian-ocean-world', 'wh-trans-saharan-caravans']`
- sources: `['wh-web-goods', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (SOURCE_LOG key hss-wh-web-ground-ch04: worldhistory.org
Ibn Battuta + penn.museum chronology; the Marco Polo Genoese-prison record;
Mark Wheelis PMC2732530 Caffa; Wikipedia Black Death; the AP-pool Islam-
spread records; studywithus academy + the paper-money records):
- Marco Polo: out 1271, home 1295 = 24 years; dictated his book to Rustichello
  da Pisa in a Genoese prison after 1298's Curzola battle — 3 years after his
  return. His amazement at paper money carried China's invention to readers.
- Ibn Battuta: 1325-c.1354 = 29 years, ~120,000 km — 4,138 km/year, 11.34
  km/day ('about 11 km a day'); the Rihla dictated to Ibn Juzayy in Fez.
- Technology fan: paper moved west after Talas 751 (China -> the Islamic
  lands -> Europe by the 13th century, a 499-year walk to the midline 1250);
  gunpowder reached Europe by the 13th century; the magnetic compass made
  ocean sailing possible.
- The Black Death: Caffa was founded by Genoa in 1266; by the 1340s two
  concentric walls held 6,000 (inner) + 11,000 (outer) = 17,000 houses.
  Janibeg besieged it in 1343 (lifted February 1344 after an Italian relief
  force killed ~15,000 Mongol troops), renewed 1345, and plague devastated
  his army within about a year — de' Mussi's account has the dying Tartars
  catapulting corpses into the city. Genoese galleys carried the plague
  stepwise; Europe's first plague year was summer 1347 (1 year after the
  Caffa lift); Messina October 1347; the Europe spread ran 1347-1351 (4
  years); the pandemic record window is 1346-1353 (7 years); a quarter to a
  third of Europe died (25-33%).
- Religions: Islam spread along BOTH networks — by Berber caravan traders in
  the west, by ship and Sufi missionaries in the east, into Southeast Asia
  via the Malacca strait; diaspora merchant communities were the carriers.
- The Pax Mongolica framed the 1200-1500 peak (300 years; the AP window
  1200-1450 = 250 years).

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (what the routes carried besides silk: the
   network as a mover of everything — objects, techniques, beliefs, germs;
   ch.2 taught the routes' opening; this is their peak and their price).
2. heading 'The peak under the Pax Mongolica' + definition callout (Pax
   Mongolica) + paras (the Mongol century; the route chain from Italy to
   China; what made through-travel possible) + BODY FIGURE A: the route-
   chain diagram under the Pax Mongolica.
3. heading 'The traveler-witnesses' + paras (Marco Polo 1271-1295 = 24 years,
   the prison book 1298 = 3 years after home, the paper-money amazement; Ibn
   Battuta 1325-1354 = 29 years and 120,000 km = about 11 km a day, the Rihla
   in Fez; why witnesses matter more than goods) + BODY FIGURE B: the
   traveler-journeys diagram (the two journeys as spans).
4. heading 'The technology-transfer fan' + paras (paper after Talas 751 — a
   499-year walk to Europe's midline 1250; gunpowder by the 13th century; the
   compass; printing; the fan metaphor: one source, many tips) + BODY FIGURE
   C: the technology-transfer fan.
5. heading 'The dark cargo: the plague cascade' + paras (Caffa 1266, the
   walls and the 17,000 houses; the sieges 1343 and 1345; de' Mussi's
   catapult account; the galleys; Messina October 1347; 1347-1351 Europe =
   4 years; the pandemic window 1346-1353 = 7 years; a quarter to a third of
   Europe = 25-33%; the lesson: the network carried its own price) + BODY
   FIGURE D: the plague cascade timeline.
6. heading 'Religions and diasporas in motion' + paras (Islam by caravan and
   by ship; Sufi missionaries; Malacca and Southeast Asia; the diaspora
   communities as the carriers; belief riding commerce) + example
   Illustration (>= 4 steps): 'Reading the plague's timetable' (Caffa 1346 ->
   the stepwise galleys -> Messina Oct 1347 -> Europe 1347-1351) + insight
   callout (every network moves both goods and germs) + exam callout (tone
   'exam'): AP Unit 2 topics 2.1/2.2/2.5 + NCERT Themes register + UPSC GS-I.
7. terms block (>= 8: Pax Mongolica, Marco Polo, Ibn Battuta, Rihla, paper
   money, Caffa, Black Death, Messina, Sufi missionary, diaspora).
8. formula cards (>= 4): 'The Polo span' (1295 - 1271 = 24 years); 'The
   Battuta pace' (120,000 km / 29 years = 11.34 km/day); 'The plague years'
   (1351 - 1347 = 4; 1353 - 1346 = 7); 'The paper walk' (1250 - 751 = 499).
9. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
   intended keys [4, 2, 3, 1, 0] and the correct option MUST contain the
   pinned token: (1) 'Pax Mongolica', (2) 'Marco Polo', (3) 'Ibn Battuta',
   (4) 'Caffa', (5) 'Sufi'. Every explain >= 60 chars auditing each wrong
   option.
10. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Marco Polo journey ladder (1271-1295 = 24 years, the 1298 book);
    (b) the Ibn Battuta pace chart (120,000 km / 29 y = 11.34 km/day);
    (c) the Caffa house census (6,000 + 11,000 = 17,000).
    All 15 answers engine-verifiable (spans, paces, counts, orderings,
    classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c43 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f43 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh4C (wh4CSvg, wh4CTxt, wh4CLine, wh4CBox, wh4CDot, wh4CArrow,
  wh4CRect...); wh4CSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh4CF1..wh4CF4 (or F6).
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- CAPTION LAW: figure captions NEVER begin 'Figure N.' (the renderer prepends
  numbering); captions must name the figure.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh403.ts contract (mirror of the v-wh303.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (24 =
1295-1271; 1298; 3 = 1298-1295; 29 = 1354-1325; 120,000 km; 4,138 km/yr;
11.34 km/day 2dp; 6,000 + 11,000 = 17,000; 1266; 1343; 1344; 1345; 1346; 1347;
4 = 1351-1347; 7 = 1353-1346; 25-33%; 751; 499 = 1250-751; 300 = 1500-1200;
250 = 1450-1200; quiz key [4,2,3,1,0]); then `async function runPins()` with
P01..P10 (P01 part loads + export lessonWh403 — the import line MUST be exactly
`  try { mod = await import('./part-wh403')` so the assembler can redirect it;
P02 quiz keys [4,2,3,1,0] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 4 + P04d named figures (route-chain diagram /
traveler-journeys diagram / technology-transfer fan / plague cascade
timeline); P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4 formula
cards; P07 countLessonWords >= 6000; P09a-h full SVG law with the 14-color
allow-list; P10 math-span laws). END with the EXACT bottom harness section
(assembler cuts at the marker) — same text as the v-wh303.ts bottom harness
but with labels 'wh403-engine' / 'wh403-pins' and
`if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh403) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh403 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
