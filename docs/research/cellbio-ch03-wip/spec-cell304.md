# SPEC cell304 — lesson 3.4 "Endocytosis and Exocytosis" (EXAM-GAP LANE RUN 30, cell-biology ch.3)

You are authoring agent cell304 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch03-wip/v-cell304.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch03-wip/part-cell304.ts` — the lesson object (`export const lessonCell304: Lesson`), >= 6,000 words (target 6,500+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell304.ts ALL GREEN before prose). Then part-cell304.ts SECTION BY SECTION (skeleton first, append); SAVE OFTEN.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell304.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/pin_check_cell301.py` (THE PIN REGISTER — 80/80 GREEN; section (E) is YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/part-cell204.ts` + `v-cell204.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c34/f34, helpers prefixed cell3D)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-02.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-endocytosis-and-exocytosis'`, `number: '3.4'`, `title: 'Endocytosis and Exocytosis'`
- `concepts` (5-8): endocytosis, phagocytosis, pinocytosis, receptor-mediated endocytosis, clathrin, exocytosis, secretory vesicle, membrane recycling
- `prerequisites: ['cell-the-pumps-and-the-gradient']`
- `sources: ['brown-goldstein-1985', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'alberts-transport-register']`
- quiz key PINNED: **[0, 1, 2, 4, 1]** (exactly 5 items, >= 4 options each, explain >= 40 chars)

## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell301.py section (E); recompute each in your engine)
1. **Opening**: channels and carriers price MOLECULES; what about the LUMP of matter — a bacterium, a droplet, a cholesterol parcel? The cell swallows and ships in vesicles: bulk transport, the membrane itself as the moving part.
2. **The three endocytoses** (definition callouts + the census table): phagocytosis (EATING — pseudopodia wrap the particle, the food vacuole meets a lysosome; the Amoeba's craft, the macrophage's immune craft); pinocytosis (DRINKING — droplets of extracellular fluid, the small unspecific sip); receptor-mediated endocytosis (the specific parcel service). Figure F1: the three side by side with the vesicle sizes honest.
3. **The LDL story — receptor-mediated endocytosis** (the lesson's spine): the LDL particle ~22 nm across (pinned); the receptor waits in clathrin-coated pits; the triskelion — 3 heavy + 3 light chains (pinned 6-chain census) — cages a coated vesicle ~50-100 nm (75 nm instance pinned); the coat sheds, the cargo meets the lysosome, the receptor RECYCLES to the surface. Brown & Goldstein, the 1985 Nobel (pinned); familial hypercholesterolemia: with the receptor defective, untreated LDL runs ~6x normal (the 700 vs 120 mg/dL audit, computed ratio ~5.8, framed honestly ~6x). Figure F2: the full LDL cycle drawn as a loop — surface pit, coated bud, uncoating, the lysosome rendezvous, receptor return.
4. **Exocytosis — the shipping side** (definition + terms): secretory vesicles fuse with the plasma membrane and spill their cargo; regulated secretion (insulin on demand) vs constitutive (the membrane's constant renewal); the synaptic vesicle ~50 nm carrying ~5,000-10,000 transmitter molecules (the honest band, 7,500 the mid — pinned); the cross-reference honesty: the impulse's calcium trigger belongs to the physiology register.
5. **The membrane-area balance** (the lesson's closing derivation — the synthesis): exocytosis ADDS membrane, endocytosis RETRIEVES it; the arithmetic: a 50 nm-radius vesicle carries 4 pi r^2 = 3.14e4 nm^2 of membrane; the 10 um-radius cell (r = 1e4 nm) carries 1.257e9 nm^2; ~4.0e4 such vesicles DOUBLE the surface, ~2.0e4 ADD one full surface (ALL pinned — compute exactly). The balance law: the surface stays constant because retrieval matches delivery. Figure F3: the area-ledger figure — the cell disk, one vesicle's patch magnified, the 2.0e4/4.0e4 counters.
6. **The volume honesty** (terms/priced aside): the vesicle's volume (4/3) pi r^3 = 5.24e5 nm^3 vs the 22 nm LDL's 5.58e3 nm^3 — the vesicle swallows ~94 LDL volumes (computed, pinned) — why BULK needs vesicles, not carriers.
7. **The chapter's synthesis** (insight callout): the four lessons of ch.3 on one panorama — the barrier (3.1), the free movement (3.2), the paid movement (3.3), the bulk movement (3.4). Figure F4: the chapter panorama — one membrane carrying the bilayer census, a channel, a pump, a GLUT, an aquaporin, a clathrin pit budding, a secretory vesicle fusing — every mechanism labelled with its lesson number.
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) the area ledger end to end (r=50 nm vesicle vs the 10 um cell, the 2.0e4/4.0e4 verdicts); (b) the LDL audit (22 nm particle, the 6-chain triskelion, the ~6x FH ratio); (c) the volume comparison (5.24e5 vs 5.58e3 -> ~94).
9. **Exam corner** (tone 'exam'): NEET Unit III (endocytosis/exocytosis, amoeboid phagocytosis = direct NCERT lines); IB/A-Level/AP Bio transport; MCAT cholesterol-handling passages.
10. **Quiz** (5 MCQs, key [0,1,2,4,1]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, steps-array solutions; >= 3 solutions carry small SVG figures — the area ledger, the LDL cycle, the volume comparison bars).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Vivid palette (copy the exemplar block verbatim, renamed c34/f34); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁴); labels match prose terms; structure strokes >= 1.2.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
