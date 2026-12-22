# SPEC cell404 — lesson 4.4 "Lysosomes and Vacuoles" (EXAM-GAP LANE RUN 43, cell-biology ch.4 'The Endomembrane System')

You are authoring agent cell404 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch04-wip/v-cell404.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch04-wip/part-cell404.ts` — the lesson object (`export const lessonCell404: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.5 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell404.ts ALL GREEN before prose). Then part-cell404.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell404.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch04-wip/pin_check_cell401.py` (THE PIN REGISTER — ALL GREEN; your section pins YOUR numbers)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/part-cell301.ts` + `v-cell301.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c44/f44, helpers prefixed cell4; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-03.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-lysosomes-and-vacuoles'`, `number: '4.4'`, `title: 'Lysosomes and Vacuoles'`
- `concepts` (5-8): lysosome, acid hydrolase, V-ATPase, autophagy, Tay-Sachs, tonoplast, turgor pressure, food vacuole
- `prerequisites: ['cell-the-golgis-sorting-craft']` (WRITTEN)
- `sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: **[0, 3, 2, 0, 4]** (exactly 5 items, >= 4 options each, explain >= 40 chars each)
## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell401.py section (E); recompute each in your engine)
1. **Opening**: the sorting craft routed the digestive enzymes to their stomach — the lysosome, the cell's recycling plant running at vinegar pH inside a neutral cell.
2. **The pH ladder** (definition callout + the spine table): lysosomal lumen pH 4.5-5.0, the plant vacuole ~5.5, the cytosol 7.2 (PINNED ordering 4.5 < 5.0 < 5.5 < 7.2); the V-ATPase burns ATP to pump H+ in; the membrane's cholesterol-free, heavily glycosylated inner face resists its own lumen (the self-digestion paradox).
3. **The hydrolase census** (the lesson's register): MORE THAN 50 luminal acid hydrolases (PINNED > 40 check in the engine at 50); proteases, lipases, nucleases, phosphatases — each named by its substrate class; the autophagy loop (autophagosome -> fusion -> recycling) and the phagocytosis path (food/particle vacuoles).
   Figure F1: the pH ladder drawn to scale (4.5/5.0/5.5/7.2 as bars against a 0-8 axis with the neutral mark) + the V-ATPase pump arrows.
4. **The discovery register** (insight callout): de Duve 1949 — the acid-phosphatase LATENCY observation (activity only after the vesicles were broken); lysosomes NAMED 1955; the 1974 Nobel shared with Claude and Palade — 25 years after the observation (1974-1949 = 25, PINNED). Figure F2: the latency experiment as a four-panel strip (intact homogenate = low activity; sheared = full activity; the conclusion badge).
5. **Tay-Sachs — the stomach's failure mode** (warn/exam callout): HEXA (beta-hexosaminidase A) deficiency -> GM2 ganglioside accumulates in neurons; the Ashkenazi carrier frequency ~1 in 30 (~3.3%, PINNED arithmetic 1/30 x 100 = 3.3); the infantile course named honestly; the carrier-screening register as the exam's ethics hook.
6. **The plant vacuole** (terms): the tonoplast membrane; up to ~90% of a mature cell's volume (PINNED 0.9 x 100 = 90); turgor pressure several atmospheres (hedged 0.3-1 MPa) — the wilting leaf is a turgor story; the vacuole as storage (ions, pigments, wastes) and the pH ~5.5 rung on the ladder.
   Figure F3: the turgor register — a turgid cell vs a flaccid cell cross-section, the vacuole's share of volume drawn to scale (90% shaded).
7. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the pH arithmetic — the 7.2-to-4.75 midpoint is ~280x the H+ concentration (10^(7.2-4.75) = 10^2.45 ~= 280, the log computed in-engine); (b) the carrier-frequency arithmetic — 1/30 = 3.3%, two carriers -> 1/4 affected pregnancies, the population logic hedged; (c) the vacuole-share volume — a 90%-vacuole cell's cytoplasm squeezed into the 10% shell, the surface-to-volume consequence.
8. **Exam corner** (tone 'exam'): NEET (lysosomes = suicide bags — the NCERT phrase and its honest correction); MCAT (lysosomal storage diseases); IBO (autophagy, vacuole turgor); IB/A-Level.
9. **Quiz** (5 MCQs, key [0, 3, 2, 0, 4]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full steps-array solutions; >= 3 solutions carry small SVGs — the pH ladder, the latency panels, the turgor pair).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Body F1-F4 above; solution figures inside exercise `figures` arrays or example `figures`. Vivid palette (copy the exemplar block verbatim, renamed c44/f44); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁸); labels match prose terms; structure strokes >= 1.2. NO blue (#2563eb family) / indigo — the DLD slate family only.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
- Exercises: 15 total, levels L1..L6 counts EXACTLY 2/3/3/3/2/2, every solution a steps array ending in an answer; >= 3 of the solutions carry a small SVG.
