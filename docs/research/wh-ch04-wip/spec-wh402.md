# SPEC wh402 — seat 4.2 of HSS RUN 6: world-history lesson 4.2 'The Trans-Saharan Caravans'

You are agent wh402 (Task ID 7-b). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/part-wh402.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh402: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/v-wh402.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch04-wip/v-wh402.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh402.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh302.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh302.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-trans-saharan-caravans` (kebab, globally unique)
- number: `'4.2'`; title: `The Trans-Saharan Caravans`
- concepts: 'the sand roads', 'the camel saddle', 'Taghaza salt', 'Sijilmasa',
  'Timbuktu', 'the Sahel', 'gold-salt duality', 'Mansa Musa', 'the 1324 hajj',
  'the Catalan Atlas', 'Mali'
- objectives: 5-6 lines (explain why the camel made the Sahara crossable; read
  the western route's legs; price a camel load; narrate Mansa Musa's 1324 hajj
  and the Cairo gold depression; place the Catalan Atlas in the evidence chain;
  do the 2,400 km pace arithmetic)
- prerequisites: `['wh-indian-ocean-world']`
- sources: `['wh-web-sahara', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (SOURCE_LOG key hss-wh-web-ground-ch04: OER Project camel
loads; Varsity Tutors Sijilmasa-Timbuktu; ganzaa.org western route; Wikipedia
Mansa Musa + Northwestern Magazine + encyclopedia.com; Gilder Lehrman/Fein
Catalan Atlas):
- The western route: caravans left Sijilmasa (south of the Atlas mountains),
  stopped at the salt mines of Taghaza, reached the Sahel at Walata or
  Timbuktu — salt south, gold north (the duality that named the trade).
- Sijilmasa -> Timbuktu ~2,400 km taking 70-90 days: 26.67 km/day at 90 days,
  30.0 at 80, 34.29 at 70.
- A single camel carried around 400 lb (181 kg) across the deep desert, up to
  1,200 lb (544 kg) on shorter hauls — a 3x ratio.
- Mansa Musa went on hajj in 1324 with a reported entourage of some 60,000
  subjects and 80-100 camels bearing gold (reported, not census). His gifts in
  Cairo depressed gold's value in Egypt — the widely-cited accounts give a
  band of about 10-12 years; the lesson says 'about a decade' honestly.
- The Catalan Atlas (1375) by Elisha ben Abraham Cresques of Majorca: ~10 feet
  wide across six parchment leaves, a royal commission (Peter IV of Aragon,
  likely a gift to Charles V of France) — it drew Mansa Musa enthroned with a
  gold nugget and scepter, 51 years after the hajj, and put West Africa's
  wealth on European maps.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the sea routes have a timetable; the Sahara is
   the opposite — an ocean of sand with no wind, crossed by the animal that
   can close the water budget; the sand roads as Strayer's third network).
2. heading 'The camel and the timetable' + definition callout (the sand roads)
   + paras (the camel's water economy; the load arithmetic 400 lb = 181 kg
   deep desert vs 1,200 lb = 544 kg short haul; why the loads price the
   goods: salt, gold, ivory — dense value only) + BODY FIGURE A: the camel-
   load diagram (the two loads side by side).
3. heading 'The western route's legs' + paras (Sijilmasa south of the Atlas;
   Taghaza's salt mines — a town built of salt; Walata/Timbuktu in the Sahel;
   the 2,400 km span in 70-90 days = 26.7-34.3 km/day) + BODY FIGURE B: the
   western-route caravan map with leg labels.
4. heading 'Salt south, gold north' + paras (the duality; who carried what;
   the Sahel's exchange fairs; Islam arriving with Berber caravans; Sijilmasa
   and Timbuktu as the two gates) + BODY FIGURE C: the salt-gold duality
   crossing diagram.
5. heading 'Mansa Musa's hajj, 1324' + paras (the reported 60,000-strong
   entourage and 80-100 gold camels; Cairo and the gold depression, the
   10-12-year reported band, 'about a decade' honestly; the hajj as the
   network's biggest single broadcast) + BODY FIGURE D: the hajj-to-Catalan
   ladder (1324 -> 1375 = 51 years).
6. heading 'The proof on paper: the Catalan Atlas, 1375' + paras (Cresques of
   Majorca; six leaves ~10 feet; the royal commission; the enthroned king
   with the gold nugget; what a mapmaker's commission tells you about the
   routes' fame) + example Illustration (>= 4 steps): 'Pricing a caravan's
   round trip' (legs -> days -> pace -> the water and grain budget) + insight
   callout (the sand roads carried dense value only — and religion rode
   along) + exam callout (tone 'exam'): AP Unit 2 topic 2.4 + NCERT Themes
   register + UPSC GS-I.
7. terms block (>= 8: sand roads, camel saddle, Taghaza, Sijilmasa, Timbuktu,
   the Sahel, gold-salt duality, Mansa Musa, Mali, Catalan Atlas).
8. formula cards (>= 4): 'The pace law' (2,400 km / 70-90 days = 26.7-34.3
   km/day); 'The load law' (400 lb = 181 kg deep desert; 1,200 lb = 544 kg
   short haul); 'The broadcast gap' (1375 - 1324 = 51 years); 'The
   depression band' (10-12 years, 'about a decade' honest).
9. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
   intended keys [2, 0, 1, 3, 2] and the correct option MUST contain the
   pinned token: (1) 'Taghaza', (2) 'camel', (3) 'Sijilmasa', (4) 'Mansa Musa',
   (5) 'Catalan Atlas'. Every explain >= 60 chars auditing each wrong option.
10. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the 2,400 km pace bracket (70-90 days -> 26.7-34.3 km/day);
    (b) the gold-depression band chart (10-12 years);
    (c) the camel-load budget chart (181 kg vs 544 kg, the 3x ratio).
    All 15 answers engine-verifiable (paces, loads, gaps, orderings,
    classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c42 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f42 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh4B (wh4BSvg, wh4BTxt, wh4BLine, wh4BBox, wh4BDot, wh4BArrow,
  wh4BRect...); wh4BSvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh4BF1..wh4BF4 (or F6).
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- CAPTION LAW: figure captions NEVER begin 'Figure N.' (the renderer prepends
  numbering); captions must name the figure.
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh402.ts contract (mirror of the v-wh302.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (2,400 km;
70-90 days; 26.67/30.0/34.29 km/day 2dp; 400 lb -> 181 kg; 1,200 lb -> 544 kg;
3x; 1324; 60,000; 80-100 gold camels; band 10-12; 1375 - 1324 = 51; 6 leaves;
10 feet; quiz key [2,0,1,3,2]); then `async function runPins()` with P01..P10
(P01 part loads + export lessonWh402 — the import line MUST be exactly
`  try { mod = await import('./part-wh402')` so the assembler can redirect it;
P02 quiz keys [2,0,1,3,2] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 4 + P04d named figures (camel-load diagram / western-route
caravan map / salt-gold duality crossing / hajj-to-Catalan ladder); P04b-c
solution figures >= 3; P05 terms >= 8; P06 >= 4 formula cards; P07
countLessonWords >= 6000; P09a-h full SVG law with the 14-color allow-list;
P10 math-span laws). END with the EXACT bottom harness section (assembler cuts
at the marker) — same text as the v-wh302.ts bottom harness but with labels
'wh402-engine' / 'wh402-pins' and `if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh402) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh402 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
