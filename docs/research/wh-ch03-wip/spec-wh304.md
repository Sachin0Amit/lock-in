# SPEC wh304 — seat 3.4 of HSS RUN 4: world-history lesson 3.4 'Empire's Legitimation Craft'

You are agent wh304 (Task ID 7-d, the chapter-closing seat). Your deliverable is
ONE lesson as a TypeScript part file + its verify harness. You see no other repo
context; this spec is self-contained. Repo root: /home/z/my-project/lock-in
(bun runtime). HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the
moment it completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh304.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh304: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh304.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch03-wip/v-wh304.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh304.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/part-wh102.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch01-wip/v-wh102.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-empires-legitimation-craft` (kebab, globally unique)
- number: `'3.4'`; title: `Empire's Legitimation Craft`
- concepts: 'legitimation', 'devshirme', 'millet', 'sulh-i-kul', 'Din-i-Ilahi',
  'the Mandate of Heaven', 'the sun cult', 'imperial architecture', 'the
  examination orthodoxy', 'the fiscal-military logic'
- objectives: 5-6 lines (define legitimation as the craft that makes obedience
  feel right; compare the six empires' craft across the chapter; read the craft
  map; explain architecture and ritual as state-building; close the chapter's
  arc — the land empires on the eve of the oceanic turn)
- prerequisites: `['wh-gunpowder-empires', 'wh-ming-qing-tribute-world', 'wh-aztec-and-inca-states']`
- sources: `['wh-web-legitimacy', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine 55/55 GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (Wikipedia 'Devshirme' + Britannica 'Devşirme' + kibin study
pack; Britannica 'Mansabdar' + course texts for sulh-i-kul / Din-i-Ilahi — the
HONEST framing: the Din-i-Ilahi attracted only about 17-18 disciples; Taj Mahal
records 1632-1653; EBSCO 'Reign of Süleyman' 1520-1566; Kangxi r. 1661-1722 =
61 years is a standard textbook date — VERIFY-DUTY, soften to 'c.' if a fetch
fails twice):
- Legitimation = the craft by which power makes itself FEEL right: religion,
  law, art, ritual, administration and revenue design working together.
- Ottoman craft: the devshirme levy of Balkan Christian boys (peak 15th-16th
  centuries — the two-century window) staffing the Janissary corps and the
  administration; the millet system granting religious communities autonomy
  under the sultan; Suleiman 'Kanuni' the lawgiver (1520-1566 = 46 years) making
  law itself the legitimacy claim.
- Safavid craft: Ismail's 1501 declaration (Tabriz) made Shi'a Islam the state's
  identity — faith as the empire's border-marker against its Sunni rivals
  (Chaldiran 1514 sealed the confessional line).
- Mughal craft: Akbar's sulh-i-kul ('universal peace') as state policy; the
  Rajput alliance folding warrior elites into the nobility; the mansabdari
  ranks; the Din-i-Ilahi of 1582 — honestly framed as a small court circle
  (~17-18 disciples), NOT a mass religion; the Taj Mahal (1632-1653 = 21 years)
  as legitimation architecture, 27 years after Akbar's death (1605).
- Chinese craft: the Mandate of Heaven as the dynasty's claim; the keju
  examination with the bagu wen (eight-legged essay, ~700-character form) as
  orthodoxy enforcement; the 1644 Qing pivot claimed the same Mandate; Kangxi
  (c. 1661-1722 = 61 years, verify-duty) as the long-reign stabiliser.
- American craft: Aztec — ritual and festival pricing the tribute hierarchy;
  Inca — the sun cult (the Sapa Inca as the sun's descendant), mita reciprocity
  (the state stores what the labour tax brings in) and the quipu administration.
- The chapter's closing beat: the fiscal-military logic (guns need taxes; taxes
  need administrators; administrators need legitimacy) and the forest/pastoral
  frontiers these empires never fully digested; 1453 -> 2026 = 573 years (the
  no-year-zero witness kept visible).

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the chapter's synthesis seat: armies and taxes
   explain HOW empires rule; legitimation explains why people OBEY; the craft
   census across the six states).
2. heading 'Ottoman craft: the levy and the law' + definition callout
   (legitimation) + paras (devshirme pipeline; millet autonomy; Kanuni the
   lawgiver, 1520-1566 = 46 years) + BODY FIGURE A: the legitimation craft map
   (six empires x their craft tokens: devshirme/millet/Kanuni; Shi'a 1501;
   sulh-i-kul + bagu wen; Mandate; sun cult + mita) + example Illustration
   (>= 4 steps): 'How a devshirme boy becomes the sultan's man' (village ->
   levy -> conversion + training -> palace school -> corps/court).
3. heading 'Safavid craft: faith as a border' + paras (the 1501 Tabriz
   declaration; the confessional line sealed at Chaldiran 1514; shrine and
   madrasa building as statecraft).
4. heading 'Mughal craft: the wide door' + paras (sulh-i-kul; the Rajput
   alliance; mansabdari ranks; the Din-i-Ilahi honestly framed (~17-18
   disciples); the Taj 1632-1653 = 21 years as the ledger in marble) + BODY
   FIGURE B: the sulh-i-kul court diagram (the emperor's door -> Muslim ulema,
   Rajput chiefs, Jesuit priests, Jain merchants, Persian scribes — the
   composite elite) + example Illustration (>= 4 steps): 'Pricing the Taj as
   legitimation' (1632 start -> 21 years -> the empire's revenue -> the
   dynasty's claim in stone).
5. heading 'Chinese craft: the Mandate and the ladder' + paras (the Mandate of
   Heaven; keju + bagu wen orthodoxy, ~700 characters; the 1644 Qing claim of
   the same Mandate; Kangxi c. 1661-1722 = 61 years verify-duty) + BODY FIGURE
   C: the exam-ladder-to-Mandate diagram (village school -> county -> province
   -> capital -> palace -> the bureaucracy the Mandate speaks through).
6. heading 'American craft: ritual and reciprocity' + paras (Aztec festival +
   tribute pricing; the Inca sun cult, mita reciprocity, quipu records; what
   legitimation looks like without writing) + example Illustration (>= 4
   steps): 'The reciprocity wheel' (household mita -> state labour -> roads
   and stores -> feast and cloth back -> the cycle repeats).
7. insight callout: the fiscal-military logic closed (guns -> taxes ->
   administrators -> legitimacy -> back to guns) + the frontiers beat (the
   pastoral and forest worlds these states taxed only lightly) + exam callout
   (tone 'exam'): AP Unit 3 legitimation lines + NCERT Themes chs 4/7 + the
   UPSC GS-I register; the chapter closes COMPLETE here.
8. terms block (>= 8 items: legitimation, devshirme, millet, sulh-i-kul,
   Din-i-Ilahi, Rajput alliance, Mandate of Heaven, bagu wen, sun cult, mita).
9. formula cards (>= 4): 'The reign-span law' (1566 - 1520 = 46); 'The Taj law'
   (1653 - 1632 = 21); 'The gap law' (1632 - 1605 = 27); 'The craft census'
   (6 empires, 6 crafts — one per state, none interchangeable).
10. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
    intended keys [0, 2, 1, 3, 0] and the correct option MUST contain the
    pinned token: (1) 'devshirme', (2) 'sulh-i-kul', (3) 'Mandate', (4) 'Taj',
    (5) 'sun'. Every explain >= 60 chars auditing each wrong option.
11. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the Suleiman reign bar (1520-1566 = 46) beside the Kangxi bar (c.
    1661-1722 = 61, labelled 'verify-duty standard dates');
    (b) the Taj timeline working (1605 Akbar dies -> 1632 build starts = 27;
    1632-1653 = 21);
    (c) the Din-i-Ilahi gap (1582 -> 1605 = 23 years) chart.
    All 15 answers engine-verifiable (spans, gaps, craft classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c34 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f34 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh3D (wh3DSvg, wh3DTxt, wh3DLine, wh3DBox, wh3DDot, wh3DArrow,
  wh3DRect...); wh3DSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh3DF1..wh3DF6.
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh304.ts contract (mirror of the v-wh102.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (46 =
1566-1520; 21 = 1653-1632; 27 = 1632-1605; 23 = 1605-1582; 61 = 1722-1661
(verify-duty); 573 = 2026-1453; the craft census 6; quiz key [0,2,1,3,0]);
then `async function runPins()` with P01..P10 (P01 part loads + export
lessonWh304 — the import line MUST be exactly
`  try { mod = await import('./part-wh304')` so the assembler can redirect it;
P02 quiz keys [0,2,1,3,0] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 3 + P04d named trio (craft-map/court-diagram/exam-ladder);
P04b-c solution figures >= 3; P05 terms >= 8; P06 >= 4 formula cards;
P07 countLessonWords >= 6000; P09a-h full SVG law with the 14-color
allow-list; P10 math-span laws). END with the EXACT bottom harness section
(assembler cuts at the marker) — same text as the v-wh102.ts bottom harness
but with labels 'wh304-engine' / 'wh304-pins' and
`if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh304) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh304 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
