# spec-501 — seat 5.1 'Centroids by Composite Parts' (ENG RUN 8)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch05-wip/part-mech501.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch04-wip/part-mech401.ts` — the structure exemplar (helpers, sections, terms/formula/quiz/exercises, the Lesson export shape).
- `src/data/library/books/engineering/engineering-mechanics/ch-04.ts` — the assembled/shipped shape (the DLD slate consts).
- `scripts/pin_check_mech5.py` — the pin engine; EVERY number you write must ride its 167 GREEN pins. Do not invent or re-round any number: copy the engine's printed 6-dp strings.

## Lesson identity
- id: `mech-centroids-by-composite-parts`; number '5.1'; title 'Centroids by Composite Parts' (EXACT string — the plannedLessons line must match).
- concepts (5-8): first moment of area, centroid, composite parts, centre of gravity, symmetry law, negative areas (cutouts), tabular solution.
- objectives: 6 items, each carrying its pinned numbers (the engine's 6dp strings).
- prerequisites: ['mech-distributed-loads-and-their-resultants', 'mech-moments-couples-and-their-algebra'].
- sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'].

## The pinned witness register (5.1 — from pin_check_mech5.py, engine truth)
1. W1 chapter T-section (flange 200×30 on web 30×170, origin bottom-centre): A_fl = 6000, A_web = 5100, A_T = 11,100 mm²; y_fl = 185, y_web = 85; ȳ = 5145/37 = **139.054054 mm**; x̄ = 0 by the mirror law (state it, don't compute it).
2. W2 semicircle r = 60: A = **5654.866776 mm²**, ȳ = 4r/3π = **25.464791 mm** (the derivation derives 4r/3π by integration; mention the numeric strip check agrees).
3. W3 triangle b = 120, h = 90: A = 5400, centroid **30 mm** = h/3 from the base (derive by integration).
4. W4 quarter-circle area r = 80: x̄ = ȳ = 4r/3π = **33.953055 mm**; semicircular arc r = 100: ȳ = 2r/π = **63.661977 mm** (area vs arc — the TWO standard registers, one lesson).
5. W5 the composite crown plate: T-section + semicircle crown (r = 60, flat side down on the flange top y = 200, centroid y = 200 + 25.464791 = **225.464791**): A_plate = **16,754.866776**, ȳ_plate = **168.218190 mm**; then the round hole d = 40 (A_hole = **1256.637061**) at crown mid-height y = 230: A_net = **15,498.229715**, ȳ_net = **163.208759 mm** — negative areas priced honestly (the tabular register: A_i, ȳ_i, A_i·ȳ_i rows).
6. W6 composite body CG: 120/80/60 N at x = 0/0.5/1.1 m → x̄ = 106/260 = **0.407692 m** (weights, not areas — the centre-of-gravity register).
7. W7 L-section 90×90 outer with the 60×60 cut at the TOP-LEFT (bottom leg y 0-30 full width, right leg x 60-90 y 30-90): A = 4500, x̄ = **57 mm**, ȳ = **33 mm** — TWO routes agree exactly (part-sum table AND whole-minus-cut).
8. Exercises ride: E1 U-channel (base 160×30 + two webs 40×120 above, webs span y 30-150): A = 14,400, ȳ = **65 mm**; E2 trapezoid (top a = 80, bottom b = 160, h = 120): A = 14,400, ȳ = h(2a+b)/3(a+b) = 160/3 = **53.333333 mm**; E3 the crown plate with the hole moved to y = 240: ȳ_net = **162.397932 mm**.

## Structure contract (ride part-mech401's shape exactly)
- `import type { Lesson } from '../../../src/data/library/types'`.
- Palette const on the DLD slate ONLY: `const c51 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }`. NO other hex anywhere. NO warm/cream hexes (the 2284c81f law — authored direct on the slate).
- Font const f51 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
- SVG helper family named with the 51 stem (mech5ASvg/mech5ATxt/…, rename per part file to avoid assembly collisions — the assembler's section-const rename guard suffixed 402/404 last run; DO NOT reuse the 401 helper names).
- Sections: openingBlocks, sec1..sec7Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks — exported consts, joined in the Lesson export's blocks array.
- 8 SVG figures minimum (BODY figures + solution figures counted together; target 6 body + 2 solution): the T-section composite plate, the semicircle/quarter-circle centroid marks, the crown plate with the hole (before/after), the L-section two-route split, the CG-of-body shaft diagram, the U-channel. Every figure: viewBox, role="img", aria-label (no carets in any SVG text — superscripts as Unicode: mm², mm³), true-to-scale geometry (the engine's numbers), caption that teaches. P17 law: circled badges ≥ 10.5 units dark-on-light with the colour on the ring; chip labels ≥ 9.5 with computed pill widths; no white-on-white.
- quizBlocks: 5 items, key **[2, 3, 1, 2, 0]** (answer indices; each explain ≥ 60 chars, says why the wrong options fail). All quiz text caret-free (KaTeX only inside $...$).
- exerciseBlocks: 13 exercises, levels L1-L6 (3/3/2/2/2/1), every question carries a full worked `solution` steps array in the 'Sol.' connective voice (Sol. → Now, → Then, → So, → Hence, ∴ terminal answer line) riding the Cengage solution chain; 2 of them carry solution figures. Answers pinned: E1 65 mm; E2 53.333333 mm; E3 162.397932 mm; invent 10 more exercises from the SAME register with engine-consistent arithmetic (simple composites, symmetry reads, hole subtractions) — compute every one by hand from the pin engine's exact constants; never contradict a pin.
- termsBlocks: 8-10 term/def pairs (first moment of area, centroid, composite part, negative area, symmetry law, centre of gravity vs centroid, radius of gyration NOT here — that is 5.3's term). formulaBlocks: 5-7 cards ($\bar{x} = \frac{\sum A_i \bar{x}_i}{\sum A_i}$, 4r/3π, 2r/π, the trapezoid register, the CG weight register).
- STAGED SAVES (v9.1 lever 5): write the file to its exact path IN STAGES as you complete them — (1) helpers + all figures + openingBlocks; (2) sec1-sec7 prose (each section 2-4 paragraphs, $...$ KaTeX for display math, **no unexplained symbols**, the honest budget-reading voice of the book); (3) terms + formula + quiz + exercises + the Lesson export. Save after EACH stage (Write/Edit the same file), never hold the whole seat in memory.
- Counted-words floor: ≥ 6,000 words by the repo's countLessonWords standard (the derivation-shape law: label/explanation steps + result count). Prose depth over padding: every paragraph 3-5 sentences developing one idea.
- Superscript law (amendment 15): mm², mm³, mm⁴ as Unicode superscripts in ALL plain text (captions, SVG text, quiz, terms); powers ONLY inside $...$ KaTeX where Unicode cannot express them; NO carets outside $...$.
- House voice: the mechanic-at-the-bench register of chs 1-4 — concrete numbers first, the derivation second, the honest read third ('The read: …'), no purple prose, no 'in this lesson we will'.
- Return (as your final message): the file path + a 12-line content summary (sections, figures, quiz key, exercise count, any pin you had to derive beyond the register).

Working window: ~25 minutes. Write early, write often.
