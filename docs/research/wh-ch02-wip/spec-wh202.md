# SPEC wh202 — seat 2.2 of HSS RUN 3: world-history lesson 2.2 'The Classical World: Greece and Rome'

You are agent wh202 (Task ID 2-b). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch02-wip/part-wh202.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh202: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch02-wip/v-wh202.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch02-wip/v-wh202.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh202.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template,
  including the EXACT bottom harness block with the '/* bottom harness' marker)

## The lesson (identity fields EXACT)

- id: `wh-classical-world-greece-and-rome` (kebab, globally unique)
- number: `'2.2'`; title: `The Classical World: Greece and Rome`
- concepts: 'the polis', 'demokratia', 'the Peloponnesian War', 'Alexander',
  'the Roman Republic', 'the Punic Wars', 'Augustus', 'the Pax Romana',
  'Trajan', 'the Han mirror'
- objectives: 5-6 lines (explain what made the polis politically inventive; date
  the Republic's arc; use the no-year-zero law on imperial reigns; read Rome's
  peak census; connect the Han and Roman worlds)
- prerequisites: `['wh-first-farmers-and-cities']`
- sources: `['wh-web-classical', 'wh-ncert-canon', 'wh-survey-ground']`

## VERIFY-BEFORE-WRITING (web duty)

Verify with WebSearch/WebFetch before use (drop the precise figure to 'c.' if a
fetch fails twice — never invent): the Peloponnesian War 431-404 BCE; Alexander's
reign 336-323 BCE; the Roman Republic founded 509 BCE; the Punic Wars 264-146
BCE; the Han census of 2 CE recording about 57.7 million people. Already verified
this fire (use verbatim): Cleisthenes' demokratia reforms 508/507 BCE
(britannica + wikipedia + worldhistory.org timeline); the Roman Empire's largest
expanse under Trajan (r. 98-117), about 5 million km2, traditional population
estimate 55-60 million (wikipedia 'Roman Empire').

## The pinned facts (engine 39/39 GREEN — use THESE numbers verbatim)

- Athens: Cleisthenes' reforms 508/507 BCE — demokratia, 'rule by the people';
  the polis as the political unit; the Assembly, the council, the lot.
- The Peloponnesian War 431-404 BCE (27 years) exhausts the polis world.
- Alexander reigns 336-323 BCE (13 years) and carries Greek culture to the
  Indus — the Hellenistic bridge.
- Rome: the Republic founded 509 BCE (one year before Athens' reforms —
  509 - 508 = 1); the Punic Wars 264-146 BCE (a 118-year span) make it a
  Mediterranean power.
- The Republic runs 509 -> 27 BCE = 482 years before Augustus.
- Augustus 27 BCE-14 CE = 40 years (no year zero: 27 + 14 - 1); the principate
  begins.
- From Augustus to Trajan's peak: 27 BCE -> 117 CE = 143 years (27 + 117 - 1).
- Trajan's peak 117 CE: about 5 million km2, population 55-60 million.
- From the peak to the western fall: 117 -> 476 CE = 359 years.
- The Han mirror: the Han census of 2 CE records about 57.7 million — the two
  classical empires carried comparable populations at opposite ends of Eurasia;
  the Silk Roads connect them (next lesson).
- Date arithmetic (no year zero for BCE->CE): Augustus 27 BCE-14 CE = 40;
  Augustus -> Trajan = 143; Republic 509 -> Augustus = 482; peak 117 -> fall 476
  = 359; the western state as one unbroken line 509 BCE -> 476 CE = 984 years
  (509 + 476 - 1).

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the classical age as the second act of the
   chapter; what 'classical' claims and what it costs; the Mediterranean and
   China as twin laboratories).
2. heading 'The polis and the demokratia' + definition callout (polis) +
   definition callout (demokratia) + paras (Cleisthenes 508/507; the Assembly;
   the lot; citizen as office-holder) + example Illustration (>= 4 steps): 'One
   year between two experiments' (Rome's Republic 509, Athens' reforms 508 —
   the 1-year gap read honestly).
3. BODY FIGURE A: the Athens-Rome dual timeline (509 BCE -> 476 CE: Republic,
   Punic span, Augustus, Trajan peak, fall; the 482 Republic years and the 359
   peak-to-fall gap labelled) + paras reading it.
4. heading 'War and the Macedonian interlude' + paras (Peloponnesian 431-404 =
   27 years; Alexander 336-323 = 13; the Hellenistic bridge eastward) +
   definition callout (Hellenistic).
5. heading 'The Roman Republic' + paras (509 founding; the Punic Wars 264-146 =
   118-year span; the Mediterranean estate; the Republic's 482-year arc ->
   crisis) + example Illustration (>= 4 steps): 'How 118 years of Punic wars
   remake a city-state' (grain -> fleet -> provinces -> generals).
6. BODY FIGURE B: the imperial census panel (Trajan's 5 million km2 bar beside
   the 55-60M population band and the Han's 57.7M bar — the two ends of Eurasia)
   + paras (Augustus 27 BCE-14 CE = 40 years, the principate; the Pax Romana;
   roads, law, the army).
7. BODY FIGURE C: the no-year-zero working panel (27 BCE -> 14 CE = 40 years
   drawn as the calendar jump: -27 ... -1, 1 ... 14 — why 27+14-1 and not 41)
   + derivation 1 'Reign spans across the era line' (the law stated, the
   Augustus case worked, steps with formula fields, result).
8. heading 'The fall, honestly' + paras (the 359-year slope 117 -> 476; the
   east continues — Byzantium; what 'fall' means for a census) + insight
   callout (the classical inventions the medieval world inherits: law, roads,
   the assembly idea) + exam callout (tone 'exam'): UPSC GS-I classical register
   + NCERT Themes ch.4 + the AP unit.
9. terms block (>= 8 items: polis, demokratia, Assembly, Hellenistic, Republic,
   Punic Wars, principate, Pax Romana, legion, census).
10. formula cards (>= 4): 'The no-year-zero law' (BCE->CE span = A + B - 1, e.g.
    27 + 14 - 1 = 40); 'The Republic's arc' (509 - 27 = 482 years); 'The
    peak-to-fall gap' (476 - 117 = 359 years); 'The unbroken western line'
    (509 + 476 - 1 = 984 years).
11. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [0, 3, 2, 1, 0] and the correct option MUST contain the
    pinned token: (1) 'demokratia', (2) '509 BCE', (3) 'Augustus', (4) 'Trajan',
    (5) '476'. Every explain >= 60 chars auditing each wrong option.
12. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Augustus 40-year span drawn across the era line;
    (b) the collapse gap chart (117 -> 476 = 359);
    (c) the Republic-vs-empire duration bars (482 vs 984). All 15 answers
    engine-verifiable (spans, gaps, censuses, classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c22 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f22 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh2B (wh2BSvg, wh2BTxt, wh2BLine, wh2BBox, wh2BDot, wh2BArrow,
  wh2BRect...); wh2BSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh2BF1..wh2BF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (BCE as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh202.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (1 = 509-508;
27 = 431-404; 13 = 336-323; 118 = 264-146; 482 = 509-27; 40 = 27+14-1; 143 =
27+117-1; 359 = 476-117; 984 = 509+476-1; 57.7 in [55,60]; quiz key; exercise
witnesses); then `async function runPins()` with P01..P10 (P01 part loads +
export lessonWh202; P02 quiz keys [0,3,2,1,0] + 4 options + tokens + explains
>= 60; P03 15 exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric
containment; P04a body figures >= 3 + P04d named trio (dual-timeline/census-
panel/no-year-zero); P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4
formula cards; P07 countLessonWords >= 6000; P09a-h full SVG law with the
14-color allow-list; P10 math-span laws). END with the EXACT bottom harness
section (assembler cuts at the marker) — same text as the v-wh102.ts bottom
harness but with labels 'wh202-engine' / 'wh202-pins' and
`if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh202) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh202 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
