# SPEC cell402 — lesson 4.2 "The Two Faces of the ER" (EXAM-GAP LANE RUN 43, cell-biology ch.4 'The Endomembrane System')

You are authoring agent cell402 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch04-wip/v-cell402.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch04-wip/part-cell402.ts` — the lesson object (`export const lessonCell402: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.5 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell402.ts ALL GREEN before prose). Then part-cell402.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell402.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch04-wip/pin_check_cell401.py` (THE PIN REGISTER — ALL GREEN; your section pins YOUR numbers)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/part-cell301.ts` + `v-cell301.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c42/f42, helpers prefixed cell4; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-03.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-two-faces-of-the-er'`, `number: '4.2'`, `title: 'The Two Faces of the ER'`
- `concepts` (5-8): rough ER, smooth ER, sarcoplasmic reticulum, cytochrome P450, flippase, phospholipid synthesis, calcium store, ribosome studding
- `prerequisites: ['cell-the-envelope-and-its-pores']` (WRITTEN)
- `sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']`
- quiz key PINNED: **[0, 2, 4, 2, 1]** (exactly 5 items, >= 4 options each, explain >= 40 chars each)
## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell401.py section (C); recompute each in your engine)
1. **Opening**: the pores passed the traffic INTO the envelope's second face — the ER, the network where the endomembrane system manufactures nearly everything it later ships. The ER claims MORE THAN HALF of a typical cell's total membrane (the >50%-of-total register is PINNED: 100 units total, ER alone > 50).
2. **The rough face** (definition callout): ribosome-studded; every protein that enters the secretory path lands here first; the ribosome-translocon handshake (the Sec61 complex, PINNED in section (F) as 4.5's ground — name it, price it fully in 4.5).
3. **The smooth face's three trades** (the lesson's spine, as a table):
   - lipid manufacture: ALL membrane phospholipids are built on the ER's cytosolic leaflet; flippases move them to the luminal leaflet (the bilayer's balanced growth, qualitative + named);
   - detox: the hepatic smooth ER's cytochrome P450 family — 57 functional human CYP genes (PINNED) oxidise the hydrophobic poisons water-soluble;
   - calcium: the muscle ER = the sarcoplasmic reticulum; the resting cytosol ~0.1 uM free Ca2+ vs ~100 uM in the lumen — the 1,000-fold ladder (0.1 x 1000 = 100, PINNED).
   Figure F1: the ER as a city map — the rough quarter (ribosome studs), the smooth quarter (three trade badges: lipid / P450 / Ca2+), the SR as the muscle's district with its own Ca2+ reservoir.
4. **The Ca2+ ladder's craft** (insight callout): SERCA pumps Ca2+ uphill into the lumen; release channels fire it back in milliseconds — the muscle twitch is this ladder's electricity. Figure F2: the SR's Ca2+ ladder — the 0.1 uM cytosolic floor vs the 100 uM lumen, the SERCA pump arrow up and the release arrow down (the 1000x ratio as a log-scale bar pair).
5. **Flippases and the balanced bilayer** (terms): new lipids land on ONE leaflet only; without flippases the bilayer would buckle (the leaflet-area mismatch, qualitative); the scramblase/flippase distinction.
6. **The P450 chemistry** (warn/exam): hydrophobic drug -> hydroxylated -> water-soluble -> excretable; the 57-gene superfamily's naming craft (CYP3A4 named); grapefruit juice's CYP3A4 inhibition — the real-world hook.
7. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the membrane-share register — ER > 50 of 100 units, plasma membrane ~5-10, the endomembrane system's dominance made arithmetic; (b) the Ca2+ ladder — 0.1 uM to 100 uM = 1,000-fold, SERCA's cost per ion, why the resting floor must stay low (10^-7 M vs the micromolar trigger threshold); (c) the leaflet bookkeeping — one new lipid per 100 existing moved by flippase, the half-life of leaflet equilibration (hedged honestly).
8. **Exam corner** (tone 'exam'): NEET Unit III (endoplasmic reticulum: rough = protein, smooth = lipid — a direct NCERT line); MCAT (smooth ER detox + SR calcium); IB/A-Level/AP Bio.
9. **Quiz** (5 MCQs, key [0, 2, 4, 2, 1]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full steps-array solutions; >= 3 solutions carry small SVGs — the membrane-share bar, the Ca2+ log ladder, the flippase bilayer sketch).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Body F1-F4 above; solution figures inside exercise `figures` arrays or example `figures`. Vivid palette (copy the exemplar block verbatim, renamed c42/f42); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁸); labels match prose terms; structure strokes >= 1.2. NO blue (#2563eb family) / indigo — the DLD slate family only.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
- Exercises: 15 total, levels L1..L6 counts EXACTLY 2/3/3/3/2/2, every solution a steps array ending in an answer; >= 3 of the solutions carry a small SVG.
