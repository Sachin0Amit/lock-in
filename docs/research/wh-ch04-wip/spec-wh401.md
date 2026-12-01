# SPEC wh401 — seat 4.1 of HSS RUN 6: world-history lesson 4.1 'The Indian Ocean World'

You are agent wh401 (Task ID 7-a). Your deliverable is ONE lesson as a TypeScript
part file + its verify harness. You see no other repo context; this spec is
self-contained. Repo root: /home/z/my-project/lock-in (bun runtime).
HARD WINDOW: ~50 minutes. WRITE-EARLY-OFTEN: save each stage the moment it
completes — a partial file on disk beats a perfect file in memory.

## Outputs (write-early-often — save each stage as it completes)

1. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/part-wh401.ts` — the lesson
   (first line EXACTLY: `import type { Lesson } from '../../../src/data/library/types'`;
   ends with `export const lessonWh401: Lesson = {...}`).
2. `/home/z/my-project/lock-in/docs/research/wh-ch04-wip/v-wh401.ts` — the verify harness.
3. Run `cd /home/z/my-project/lock-in && bun run docs/research/wh-ch04-wip/v-wh401.ts`
   until ALL GREEN. Do not declare the lesson done while any check fails.

STAGED SAVES (mandatory): (stage 1) skeleton + palette/helpers + lesson shell —
save; (stage 2) body prose first half — save; (stage 3) body second half + quiz —
save; (stage 4) exercises + solutions — save; (stage 5) v-wh401.ts + run green.

MIRROR the shipped pattern files for exact structure (read them first):
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/part-wh301.ts (the part template:
  palette const, SVG helpers, figure functions, block kinds, quiz/exercises shape)
- /home/z/my-project/lock-in/docs/research/wh-ch03-wip/v-wh301.ts (the harness template:
  Chk helpers, ENGINE section, runPins, the EXACT bottom harness block with the
  '/* bottom harness' marker comment that the assembler cuts at)

## The lesson (identity fields EXACT)

- id: `wh-indian-ocean-world` (kebab, globally unique)
- number: `'4.1'`; title: `The Indian Ocean World`
- concepts: 'the monsoon calendar', 'the dhow', 'the Swahili coast', 'Kilwa',
  'Sofala', 'Great Zimbabwe gold', 'Gujarat', 'Calicut', 'Malacca', 'Hormuz',
  'the diaspora ports', 'Zheng He'
- objectives: 5-6 lines (read the monsoon system as the ocean's timetable; name
  the port chain from East Africa to the South China Sea; explain diaspora
  merchant communities as the network's software; price the fleet-scale gap
  between the 120 m treasure ship and Columbus's 26 m Santa Maria; do the
  monsoon round-trip arithmetic)
- prerequisites: `['wh-silk-roads-and-the-medieval-world']`
- sources: `['wh-web-monsoon', 'wh-ncert-canon', 'wh-survey-ground']`

## The pinned facts (engine GREEN — use THESE numbers verbatim; all CE-only)

Verified this fire (SOURCE_LOG key hss-wh-web-ground-ch04: Britannica Indian
Ocean monsoon record; openstax WH V2 3.3; worldhistory.org + NatGeo Kilwa;
Wikipedia Ming treasure voyages + EBSCO + digitalhistory.uh.edu; Wikipedia
Malacca Sultanate):
- The monsoon reverses every 6 months (12//2): the southwest monsoon's peak
  (June-September, 4 months) drives sailing toward India; the northeast
  monsoon's peak (December-March, months 12+1+2+3 = 4) drives the return.
  A round voyage is about one year.
- The Swahili coast's city-states ran the African shore: Mogadishu, Malindi,
  Mombasa, Kilwa. Kilwa traded gold from Great Zimbabwe through its outpost
  at Sofala — gold that helped make it the most prosperous Swahili city,
  overtaking Mogadishu (worldhistory.org 'Kilwa').
- The port chain: Gujarat (textiles) — Calicut (pepper) — Malacca (founded
  c. 1400 by Parameswara, a Sumatran prince who fled Singapura after a
  Majapahit attack, at the strait choke point) — Hormuz (the Persian Gulf's
  mouth). Diaspora merchant communities lived the ports.
- Zheng He: 1405-1433 = 28 years, seven voyages (28//7 = 4 average spacing),
  fleets of 200-300 ships, crews 27,000-28,000; the largest treasure ships
  ~120 m (400 ft) against Columbus's Santa Maria ~26 m (85 ft) — a 4.6x
  length ratio. The fleet did not conquer ports: its normal weapon was size.
- Malacca was founded c. 1400 — 5 years before Zheng He's first voyage.

## Lesson shape (Cengage house voice — every requirement pinned by the v-file)

Blocks in this order (body >= 10 blocks):
1. heading + 3-4 opening paras (the sea routes as the world's biggest network;
   monsoon as timetable; contrast with ch.2's land-route opening — the routes
   here need no camel and no oasis).
2. heading 'The monsoon's timetable' + definition callout (monsoon) + paras
   (the 6-month reversal; SW peak Jun-Sep toward India; NE peak Dec-Mar back;
   the round voyage = one year) + BODY FIGURE A: the monsoon-calendar wheel.
3. heading 'The Swahili coast and Kilwa' + paras (the city-states; Kilwa +
   Sofala + Great Zimbabwe gold; Swahili as a trading language; Islam arriving
   by sea) + BODY FIGURE B: the Swahili-coast schematic.
4. heading 'The port chain from Africa to China' + paras (Gujarat textiles;
   Calicut pepper; Malacca founded c. 1400 at the strait; Hormuz; the diaspora
   communities as the network's software) + BODY FIGURE C: the port-chain map.
5. heading 'The fleet that did not conquer' + paras (Zheng He 1405-1433 = 28
   years, seven voyages, 27,000-28,000 crew; 120 m vs 26 m = 4.6x; size as
   the weapon; what the fleet did not do — foreshadow ch.5's trading-post
   empire) + BODY FIGURE D: the fleet-scale diagram.
6. insight callout: the ocean network runs on a timetable no empire controls +
   example Illustration (>= 4 steps): 'How a monsoon round voyage ran' (pick
   the port, ride the SW monsoon east, winter at the destination, ride the NE
   monsoon home) + exam callout (tone 'exam'): AP Unit 2 topic 2.3 + NCERT
   Themes register + UPSC GS-I.
7. terms block (>= 8 items: monsoon, dhow, Swahili coast, Kilwa, Sofala,
   Gujarat, Calicut, Malacca, Hormuz, diaspora, Zheng He).
8. formula cards (>= 4): 'The reversal law' (12//2 = 6 months); 'The round-
   voyage law' (SW out + NE back = 1 year); 'The fleet window' (1433-1405 =
   28 years, 7 voyages, 4 spacing); 'The scale ratio' (120/26 = 4.6).
9. quiz block title 'Self-check quiz' with EXACTLY 5 items, 4 options each,
   intended keys [1, 3, 2, 0, 1] and the correct option MUST contain the
   pinned token: (1) 'monsoon', (2) 'Kilwa', (3) 'Sofala', (4) 'Malacca',
   (5) 'Zheng He'. Every explain >= 60 chars auditing each wrong option.
10. exercises block with EXACTLY 15 questions spanning L1..L6, full
    steps-array solutions (5-step cadence: Sol./Now/Then/So/Hence) + terminal
    answers, numeric tokens consistent. >= 3 questions carry solution figures:
    (a) the monsoon round-trip timeline (out on SW, back on NE = one year);
    (b) the Zheng He window bar (1405-1433 = 28 years, 7 voyages, 4 spacing);
    (c) the strait choke-point schematic (Malacca founded c. 1400, 5 years
    before the first voyage).
    All 15 answers engine-verifiable (gaps, spans, orderings, classifications).

## SVG law (BINDING — the v-file asserts every clause)

- Palette const c41 (EXACT same 14 values as ch.1's c11): ink '#166534', mid
  '#65a30d', teal '#0d9488', tealInk '#0f766e', amber '#d97706', orange
  '#ea580c', red '#dc2626', green '#16a34a', panel '#fef3c7', panel2 '#ffedd5',
  sep '#fcd34d', faint '#5eead4', white '#ffffff', paper '#fffdf5'. NO OTHER HEX.
- Font const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- Helper prefix wh4A (wh4ASvg, wh4ATxt, wh4ALine, wh4ABox, wh4ADot, wh4AArrow,
  wh4ARect...); wh4ASvg(w,h,label,parts) wrapper with role="img" + aria-label +
  viewBox. Figure functions named wh4AF1..wh4AF4 (or F6).
- SVG <text> PLAIN: no '$', no backslash, minus U+2212 never '-' before a digit,
  years plain (CE dates as plain text); font-size 11-14.5; strokes >= 1.2; 0.62
  em/char clip estimate, 7 px margins.
- CAPTION LAW: figure captions NEVER begin 'Figure N.' (the renderer prepends
  numbering); captions must name the figure (e.g. 'The monsoon-calendar wheel...').
- Every figure referenced by the prose.

## Math-span law

$...$ inline only; never '$$'; no '\qquad' in inline spans; derivation titles/
labels PLAIN; history numbers mostly plain text.

## v-wh401.ts contract (mirror of the v-wh301.ts pattern)

Header comment; imports (countLessonWords + Lesson type); `export {}`; Chk/
pcheck/check helpers; ENGINE SECTION recomputing EVERY pinned number (6 = 12//2;
4 = Jun..Sep; 4 = Dec+Jan+Feb+Mar; 28 = 1433-1405; 7 voyages; 4 = 28//7;
27,000 & 28,000; 200-300 fleet; 120 m & 26 m; 4.6 = round(120/26,1); Malacca
1400; 5 = 1405-1400; quiz key [1,3,2,0,1]); then `async function runPins()` with
P01..P10 (P01 part loads + export lessonWh401 — the import line MUST be exactly
`  try { mod = await import('./part-wh401')` so the assembler can redirect it;
P02 quiz keys [1,3,2,0,1] + 4 options + tokens + explains >= 60; P03 15
exercises L1-L6 spanned + steps >= 3 + answers + P08 numeric containment;
P04a body figures >= 4 + P04d named figures (monsoon-calendar wheel /
Swahili-coast schematic / port-chain map / fleet-scale diagram); P04b-c
solution figures >= 3; P05 terms >= 8; P06 >= 4 formula cards; P07
countLessonWords >= 6000; P09a-h full SVG law with the 14-color allow-list;
P10 math-span laws). END with the EXACT bottom harness section (assembler cuts
at the marker) — same text as the v-wh301.ts bottom harness but with labels
'wh401-engine' / 'wh401-pins' and `if (fail > 0) process.exit(1)`.

## Quality bar

- countLessonWords(lessonWh401) >= 6000 (target 7,000-9,000).
- All figures referenced in prose; no decoration-only.
- STUDY-NEVER-REPRODUCE: all wording OUR OWN.
- Report back: the two file paths + word count + `wh401 TOTAL: N pass, 0 fail` +
  any fact you could NOT verify.
