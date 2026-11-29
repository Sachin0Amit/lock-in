# SPEC wh301 — seat 3.1 of HSS RUN 4: world-history lesson 3.1 'The Gunpowder Empires'

You are agent wh301 (Task ID 7-a). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh301.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh301: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh301.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch03-wip/v-wh301.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh301.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-gunpowder-empires` (kebab, globally unique)
- number: `'3.1'`; title: `The Gunpowder Empires`
- concepts: 'the gunpowder empires', 'the Ottoman Empire', 'the Safavid Empire',
  'the Mughal Empire', 'devshirme', 'janissaries', 'the Battle of Chaldiran',
  'the First Battle of Panipat', 'mansabdari', 'Suleiman the Magnificent'
- objectives: 5-6 lines (explain what 'gunpowder empire' means as a state-form;
  narrate the three founding proofs 1453/1514/1526; read the three-thrones
  timeline; describe devshirme and mansabdari as administration; do the CE-span
  arithmetic)
- prerequisites: `[]`
- sources: `['wh-web-gunpowder', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine 55/55 GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (Wikipedia 'Fall of Constantinople' + historycollection.com;
Wikipedia + Britannica 'Battle of Chaldiran'; Wikipedia 'First Battle of Panipat' +
historytoday.com; Britannica 'Mansabdar'; EBSCO 'Reign of Süleyman'; Wikipedia
'Devshirme' + Britannica; Taj Mahal records; brewminate 'The Safavid Empire,
1501-1736'):
- Constantinople fell to the Ottomans on 29 May 1453 after a 53-day siege (6 April
  -> 29 May, the 53 = (30 - 6) + 29 exclusive of the start day); Mehmed II was 21;
  the giant cannon (Orban's) broke walls a thousand years old; on 22 April the
  fleet was dragged overland on greased logs into the Golden Horn, bypassing the
  chain. This is the gunpowder proof that ends Byzantine Rome.
- Suleiman the Magnificent, the tenth sultan, reigned 1520-1566 = 46 years; 1453 ->
  1520 = 67 years from the conquest to his accession; 'Kanuni' the lawgiver.
- Battle of Chaldiran, 23 August 1514: Selim I's cannon and Janissaries decisively
  beat Shah Ismail I's Safavids — field artillery + matchlocks beat cavalry charge.
- Safavids: Ismail I declared Tabriz his capital and himself Shah in 1501; the
  Safavid Empire spans 1501-1736 = 235 years; 1501 -> Chaldiran 1514 = 13 years.
- First Battle of Panipat, 21 April 1526: Babur with matchlockmen and field
  artillery beat Ibrahim Khan Lodi's larger cavalry — the Mughal founding proof;
  1453 -> 1526 = 73 years after Constantinople; 1526 -> Akbar's accession 1556 =
  30 years; Akbar reigned 1556-1605 = 49 years; Akbar organized the mansabdari
  system (ranked nobility integrating a multiethnic elite).
- Taj Mahal: built 1632-1653 = 21 years under Shah Jahan for Mumtaz Mahal;
  1632 - 1605 = 27 years after Akbar's death.
- The three throne orderings: 1453 < 1501 < 1526.
- devshirme: the Ottoman levy of Balkan Christian boys into palace service, the
  staffing system of the Janissary corps, crucial in the 15th-16th centuries (the
  two-century peak).
- The NCERT Themes class-11 anchor: Theme 4 'Nomadic Empires' (the pastoral
  frontiers these states grew out of). The AP Unit 3 'Land-Based Empires'
  (1450-1750) register is the chapter's exam spine.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (gunpowder as a state-form: big guns need big
   treasuries, standing armies, centralised taxation — the chapter's promise:
   three Muslim land empires + China + the Americas before the oceanic turn).
2. heading 'Ottomans: the walls fall' + definition callout (gunpowder empire) +
   paras (the 53-day siege; Mehmed II aged 21; Orban's cannon vs the
   thousand-year walls; the 22 April overland drag into the Golden Horn) + BODY
   FIGURE A: the Constantinople siege panel (land walls + cannon positions, the
   Golden Horn chain, the overland ship route of 22 April labelled).
3. heading 'Safavids and Mughals: the siblings' + paras (Ismail 1501 Tabriz and
   the Shi'a declaration; Chaldiran 23 August 1514 — cannon beat cavalry, the
   13-year gap; Babur Panipat 21 April 1526 — matchlocks + field artillery vs
   Ibrahim Lodi; Akbar 1556-1605 = 49 years and mansabdari) + BODY FIGURE B: the
   three-thrones timeline (1453 Constantinople / 1501 Safavid Tabriz / 1526
   Panipat / 1514 Chaldiran ticked between / 1556 Akbar / 1632 Taj start; the 67,
   73, 30 gaps labelled) + example Illustration (>= 4 steps): 'Reading Panipat as
   a gunpowder proof' (cavalry numbers -> terrain + wagons -> matchlock volleys
   -> artillery -> the result).
4. heading 'Administering the sword' + paras (devshirme: Balkan levy -> palace
   school -> Janissary or administrator, the 15th-16th-century peak; mansabdari:
   Akbar's ranked multiethnic nobility) + BODY FIGURE C: the devshirme pipeline
   diagram (village levy -> conversion + training -> palace school -> Janissary
   corps / imperial administration) + example Illustration (>= 4 steps): 'How a
   mansab works' (rank -> troops owed -> salary/jagir -> census check).
5. heading 'The Taj and the empire's apex' + paras (Suleiman 1520-1566 = 46 years,
   Kanuni the lawgiver; Shah Jahan's Taj 1632-1653 = 21 years, 27 years after
   Akbar died — architecture as the empire's ledger) + BODY FIGURE D: the three-
   empire comparison table rendered as a chart (Ottoman/Safavid/Mughal: founding
   proof, span census 46/235/49+ administration, legitimation craft).
6. insight callout: the gunpowder-empires compared (same engine — guns + taxes +
   merit levies; different faiths — Sunni, Shi'a, syncretic) + exam callout
   (tone 'exam'): AP World Unit 3 'Land-Based Empires' + NCERT Themes ch. 4 +
   the UPSC GS-I medieval register.
7. terms block (>= 8 items: gunpowder empire, Ottoman, Safavid, Mughal,
   devshirme, janissary, mansabdari, Chaldiran, Panipat, Kanuni).
8. formula cards (>= 4): 'The CE gap law' (gap = later minus earlier, e.g. 1520 -
   1453 = 67); 'The reign-span law' (end - start, e.g. 1566 - 1520 = 46);
   'The Safavid span' (1736 - 1501 = 235); 'The Taj build' (1653 - 1632 = 21).
9. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [1, 0, 3, 2, 1] and the correct option MUST contain the
    pinned token: (1) '1453', (2) 'Chaldiran', (3) 'Panipat', (4) 'mansabdari',
    (5) 'Suleiman'. Every explain >= 60 chars auditing each wrong option.
10. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the siege-days working (6 Apr -> 29 May = 53, exclusive-of-start law);
    (b) the three-thrones gaps chart (67, 73, 30, 13, 49, 46);
    (c) the Safavid-vs-Mughal span bars (235 vs the Akbar 49 + Taj 21 pair).
    All 15 answers engine-verifiable (gaps, spans, orderings, classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c31 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh3A (wh3ASvg, wh3ATxt, wh3ALine, wh3ABox, wh3ADot, wh3AArrow,
  wh3ARect...); wh3ASvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh3AF1..wh3AF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh301.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (53 =
(30-6)+29; 67 = 1520-1453; 46 = 1566-1520; 13 = 1514-1501; 235 = 1736-1501;
30 = 1556-1526; 49 = 1605-1556; 21 = 1653-1632; 27 = 1632-1605; 73 = 1526-1453;
the 1453<1501<1526 ordering; quiz key [1,0,3,2,1]); then `async function runPins()`
with P01..P10 (P01 part loads + export lessonWh301 — the import line MUST be
exactly `  try { mod = await import('./part-wh301')` so the assembler can
redirect it; P02 quiz keys [1,0,3,2,1] + 4 options + tokens + explains >= 60;
P03 15 exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 3 + P04d named trio (siege-panel/thrones-timeline/
comparison-chart); P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4 formula
cards; P07 countLessonWords >= 6000; P09a-h full SVG law with the 14-color
allow-list; P10 math-span laws). END with the EXACT bottom harness section
(assembler cuts at the marker) — same text as the v-wh102.ts bottom harness but
with labels 'wh301-engine' / 'wh301-pins' and `if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh301) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh301 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
