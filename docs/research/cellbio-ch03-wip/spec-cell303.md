# SPEC cell303 — lesson 3.3 "The Pumps and the Gradient" (EXAM-GAP LANE RUN 30, cell-biology ch.3)

You are authoring agent cell303 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch03-wip/v-cell303.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch03-wip/part-cell303.ts` — the lesson object (`export const lessonCell303: Lesson`), >= 6,000 words (target 6,500+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell303.ts ALL GREEN before prose). Then part-cell303.ts SECTION BY SECTION (skeleton first, append); SAVE OFTEN.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell303.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/pin_check_cell301.py` (THE PIN REGISTER — 80/80 GREEN; section (D) is YOURS)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/part-cell203.ts` + `v-cell203.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c33/f33, helpers prefixed cell3C)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-02.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-pumps-and-the-gradient'`, `number: '3.3'`, `title: 'The Pumps and the Gradient'`
- `concepts` (5-8): active transport, sodium-potassium pump, electrogenic, electrochemical gradient, Nernst equation, secondary transport, symport, proton pump
- `prerequisites: ['cell-the-tonicity-arithmetic']`
- `sources: ['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'skou-1997-pump', 'guyton-ion-census']`
- quiz key PINNED: **[0, 1, 4, 3, 0]** (exactly 5 items, >= 4 options each, explain >= 40 chars)

## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell301.py section (D); recompute each in your engine)
1. **Opening**: 3.2 priced the free movement; this lesson prices the movement the cell PAYS for — and the gradient the payment buys. The cell's salt paradox: the cytoplasm is a K+ lake in a Na+ ocean.
2. **The ion census** (THE census table): Na+ in 12 mM vs out 145 mM (a 12-fold gradient, compute 145/12 = 12.08); K+ in 140 mM vs out 4 mM (35-fold); the outside monovalent pair 149 mM (pinned). Figure F1: the paired bar census (in/out for Na+ and K+ with the ratios labelled).
3. **The sodium-potassium pump** (definition callout + THE derivation): 3 Na+ OUT / 2 K+ IN per ATP; the electrogenic audit — 3 out, 2 in, ONE net positive charge leaves per cycle (compute: 300 out - 200 in = 100 net charges over 100 cycles); Skou's 1957 discovery, the 1997 Nobel (pinned history). Figure F2: the pump cycle drawn E1->E2 with 3 Na+ boarding inside, ATP hydrolysis, the shape change, 2 K+ boarding outside, 3 Na+ released out.
4. **Why the pump matters — the Nernst ladder** (the lesson's spine derivation + table): E = 61.5 mV x log10(out/in) for z = +1 at 37 C (the 61.5 mV factor = RT/F ln10 — pinned); E_K = 61.5 log10(4/140) = -95 mV; E_Na = 61.5 log10(145/12) = +66.5 mV; the resting potential ~ -70 mV sits BETWEEN them (all pinned). Figure F3: the Nernst ladder — E_K, -70, E_Na on one vertical mV axis with the pump's holding role annotated. The pump's ATP share: ~20-50% of the resting budget (the honest band), higher in neurons — frame honestly as a range, never a single fake census.
5. **The gradient as currency — secondary transport** (terms + the taxonomy tree): the Na+ gradient runs SECONDARY transporters: SGLT1 the gut's 2 Na+ : 1 glucose symport (pinned); the Na+/Ca2+ exchanger; the electrochemical gradient = chemical + electrical (the two parts named, the sign logic). Figure F4: the transport taxonomy tree — passive (simple/facilitated) vs active (primary: the Na/K pump, SERCA 2 Ca per ATP, the lysosome's proton pump holding pH 4.5-5.0; secondary: symport/antiport riding the Na gradient).
6. **The clinical record** (warn callout): ouabain/digitoxin — the cardiac glycosides bind the pump's extracellular K+ site; the therapeutic window story told honestly (the digitoxin-foxglove register, the dose is the poison); the exercise set prices the arithmetic (pump rate 100 cycles/s -> 300 Na+/s out, 200 K+/s in, both pinned).
7. **Cross-reference honesty**: the nerve IMPULSE (how the gradient is spent and recharged at the synapse) belongs to the physiology register — name the boundary, cross-reference, do not repeat.
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) the electrogenic audit (3:2:1 over 100 cycles); (b) the E_K computation end to end (ratio, log, 61.5 multiplier, sign); (c) the E_Na mirror computation with the between-verdict (-95 < -70 < +66.5).
9. **Exam corner** (tone 'exam'): NEET Unit III (active transport, the Na-K pump = direct NCERT lines); IB/A-Level/AP Bio membranes; MCAT bioelectricity passages.
10. **Quiz** (5 MCQs, key [0,1,4,3,0]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, steps-array solutions; >= 3 solutions carry small SVG figures — the electrogenic audit ledger, the Nernst computation ladder, the taxonomy tree).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Vivid palette (copy the exemplar block verbatim, renamed c33/f33); SVG text PLAIN (no $, minus U+2212 for negative mV values in SVG, ranges en dash, NO caret — powers as Unicode superscripts); labels match prose terms; structure strokes >= 1.2.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
