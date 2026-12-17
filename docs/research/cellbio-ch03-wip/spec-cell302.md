# SPEC cell302 — lesson 3.2 "The Tonicity Arithmetic" (EXAM-GAP LANE RUN 30, cell-biology ch.3)

You are authoring agent cell302 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch03-wip/v-cell302.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch03-wip/part-cell302.ts` — the lesson object (`export const lessonCell302: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell302.ts ALL GREEN before prose). Then part-cell302.ts SECTION BY SECTION (skeleton first, append); SAVE OFTEN.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell302.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/pin_check_cell301.py` (THE PIN REGISTER — 80/80 GREEN; section (C) is YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/part-cell202.ts` + `v-cell202.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c32/f32, helpers prefixed cell3B)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-02.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-tonicity-arithmetic'`, `number: '3.2'`, `title: 'The Tonicity Arithmetic'`
- `concepts` (5-8): diffusion, osmosis, tonicity, water potential, plasmolysis, facilitated diffusion, aquaporin, carrier saturation
- `prerequisites: ['cell-the-fluid-mosaics-sea']`
- `sources: ['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'agre-2003-aquaporin', 'vant-hoff-osmotic-law']`
- quiz key PINNED: **[0, 2, 1, 1, 4]** (exactly 5 items, >= 4 options each, explain >= 40 chars)

## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell301.py section (C); recompute each in your engine)
1. **Opening**: 3.1 built the barrier (water vs chloride = the 1e7-fold permeability spread). This lesson prices the movement that does NOT spend ATP — diffusion, osmosis, facilitated diffusion — the passive census.
2. **Diffusion and Fick's law** (definition + THE derivation): J = D * A * dC/dx. The worked exercise census: glucose through the lipid core, D = 1e-10 cm^2/s, patch A = 1e-6 cm^2, dC = 1e-4 mol/cm^3 (1 mM), dx = 7.5e-7 cm (7.5 nm) -> J = 1.33e-14 mol/s (pinned). The time law t ~ x^2/(2D): a 10 um slab at D = 1e-6 cm^2/s takes ~0.5 s; a 1 cm slab takes ~5e5 s = 5.79 DAYS (pinned) — diffusion is local, which is WHY cells are small and WHY circulatory systems exist. Figure F1: the Fick geometry (the slab, the gradient arrow, J labelled) + the x^2 time law curve.
3. **Osmosis and the tonicity triangle** (definition callout + the census table): the three external states — hypotonic / isotonic / hypertonic — x the two cell kinds: PLANT (turgid / flaccid / plasmolyzed — the wall pushes back, turgor ~0.5-1 MPa in most herbaceous cells, 0.7 MPa instance) and ANIMAL (swells and hemolyses / normal / crenates). The 0.9% NaCl standard: 9 g/L / 58.44 g/mol = 154 mM; ideal osmolarity 2 x 154 = 308 mOsm/L (both pinned). Figure F2: the 3x2 tonicity matrix drawn as six cells with the water arrows.
4. **van't Hoff's law** (derivation + formula block): pi = M R T; the worked instance 0.3 M sucrose at 300 K with R = 0.0821 L atm/(mol K) -> 7.39 atm (pinned). Figure F3: the osmometer sketch with the computed pressure head.
5. **Water potential — the NCERT register** (formula block + terms): Psi = Psi_s + Psi_p; Psi_s = -i C R T (R = 0.0831 L bar/(mol K)); the instance 0.1 M sucrose at 300 K -> Psi_s = -2.49 bar; with Psi_p = +2.0 bar the cell sits at -0.49 bar (all pinned). Water moves toward the MORE negative potential.
6. **Facilitated diffusion — channels and carriers** (terms + the kinetics contrast): channels — ion selectivity, rates up to 1e8 ions/s; AQP1 the water channel at ~3e9 H2O molecules/s per channel (Agre's Nobel ground, pinned); carriers — GLUT-style, saturable, 1e2-1e4 molecules/s, the channel outruns the carrier by 1e4-1e6x (pinned ratios). STILL passive: down the gradient, no ATP. Figure F4: rate-vs-concentration curves — the channel's line vs the carrier's saturating curve (Vmax plateau).
7. **Worked Illustrations** (>= 3, >= 4 steps): (a) the Fick exercise arithmetic end to end; (b) the 0.9% saline audit (grams to mM to mOsm); (c) the water-potential ladder (Psi_s computed, Psi_p applied, the direction verdict).
8. **Exam corner** (tone 'exam'): NEET Unit III (osmosis, tonicity, plasmolysis, water potential = direct NCERT lines); IB/A-Level/AP Bio transport; the plant-science cross-ref (the botany book owns the whole-plant water economy — cross-reference, do not repeat).
9. **Quiz** (5 MCQs, key [0,2,1,1,4]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, steps-array solutions; >= 3 solutions carry small SVG figures — the Fick slab, the saline audit bar, the Psi ladder).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Vivid palette (copy the exemplar block verbatim, renamed c32/f32); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁷); labels match prose terms; structure strokes >= 1.2.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
