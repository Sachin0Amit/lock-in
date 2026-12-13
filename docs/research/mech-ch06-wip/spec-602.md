# spec-602 — seat 6.2 'Machines and Linked Bodies by Virtual Work' (ENG RUN 11)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch06-wip/part-mech602.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch05-wip/part-mech502.ts` — the structure exemplar (helpers, sections, terms/formula/quiz/exercises, the Lesson export shape).
- `src/data/library/books/engineering/engineering-mechanics/ch-05.ts` — the assembled/shipped shape (the DLD slate consts).
- `scripts/pin_check_mech6.py` — the pin engine; EVERY number you write must ride its 40 GREEN pins. Do not invent or re-round any number: copy the engine's printed strings.

## Lesson identity
- id: `mech-machines-linked-bodies-virtual-work`; number '6.2'; title 'Machines and Linked Bodies by Virtual Work' (EXACT strings).
- concepts (5-8): ideal machine law, mechanical advantage, pliers linkage, pulley-crank, screw jack, screw efficiency, linked-body chains, couple and spring work.
- objectives: 6 items, each carrying its pinned numbers (the engine's printed strings).
- prerequisites: ['mech-frames-and-machines-multi-force-members', 'mech-wedges-and-the-screw-jack'].
- sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'].

## The pinned witness register (6.2 — from pin_check_mech6.py, engine truth)
1. W5 pliers (double lever): hand squeeze P = 150 N on arm a = 180 mm, jaw arm b = 60 mm → jaw force F = P·a/b = 150·180/60 = **450 N**.
2. W6 pulley-crank (Boresi-12-36 class): W = 400 lb raised by effort P on a 2 ft crank; the rope runs over a floating pulley so δ₄ = δ₂/2, and the virtual-delta ratio δ₄/δ₁ = 0.25 → P = W·δ₄/δ₁ = 400·0.5/2 = **100 lb** (the engine's pin '62 pulley-crank P = 100.0'; quote the delta geometry: δ₁ = 2 ft·δθ at the crank, δ₄ = 0.5 ft·δθ at the rope end).
3. W7 screw jack: W = 10000 N (10 kN), pitch p = 6 mm, handle radius r = 150 mm → ideal effort P = W·p/(2πr) = **63.66197723675814 N** (3dp **63.662**); one turn raises the load 6 mm.
4. W8 screw efficiency with friction: lead angle λ = atan(p/(2πr)) → **0.365°** (3dp); friction angle φ = atan(μ) with μ = 0.10 → **5.711°** (3dp); e = tan λ / tan(λ + φ) = tan(0.365°)/tan(6.076°) = **0.060** (3dp). The honest reading: virtual work prices the IDEAL machine; friction taxes it — actual effort = P/e = **1064.339557 N** (6dp).
5. W9 work balance (the scissor-jack table): a uniform 500 N load raised one turn = 6 mm — W·h = 500 × 6 mm = **3000 mJ = 3 J**.
6. The couple and spring work terms: δU = M·δθ; spring δU = −k·x·δx (work TAKEN FROM the spring when it extends, restored when it returns; U_spring = ½k·x² stored).
7. Census pin: 13 exercises (L1:3 L2:3 L3:2 L4:2 L5:2 L6:1).

## Structure contract (ride part-mech502's shape exactly)
- `import type { Lesson, Block } from '../../../src/data/library/types'`.
- The stub at the exact path ALREADY carries: palette const c62 (DLD slate, value-identical to ch.5's c51 — NO other hex anywhere), font f62, the helper family mech6B (Svg/Txt/Line/Rect/Circ/Poly/Dot/Arc/Arrow/Hatch/Dim/Badge/Pill/Pin — the SAME function set as mech6A under a disjoint stem), the empty section consts, and the lesson export. KEEP the helpers byte-identical; fill the section consts by Edit; fill the export's concepts/objectives at the last stage.
- Sections: openingBlocks, sec1Blocks..sec6Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks (all pre-declared `: Block[]` — fill each).
  - sec1: machines as force multipliers — the ideal-machine law from δU = 0: F·δ_f = W·δ_w; what you gain in force you pay in motion; the honest bookkeeping (3-4 paragraphs).
  - sec2: the pliers (W5) and the pulley-crank (W6) worked by virtual ratios — each as a worked example block with the ratio read first, the force second (4-6 paragraphs).
  - sec3: the screw jack (W7): P = W·p/(2πr); one turn = one pitch of rise; the work balance (W9, the 500 N table at 3 J) and why the screw is a force transformer of the first rank (4-5 paragraphs).
  - sec4: real machines — friction enters; e = tan λ/tan(λ + φ) with the W8 register (λ = 0.365°, φ = 5.711°, e = 0.060, actual effort 1064.339557 N vs ideal 63.661977 N — a 16.7× friction tax); the honest reading that virtual work prices the IDEAL and friction taxes it (3-4 paragraphs).
  - sec5: linked bodies — multi-link chains where each link's internal forces cancel pairwise (Newton's third law does the bookkeeping); the frame/chain AFD reduction (3-4 paragraphs).
  - sec6: the couple/spring work terms: δU = M·δθ, spring δU = −k·x·δx and the stored ½k·x²; close with the machine census — when virtual work beats the reaction-by-reaction method (3-4 paragraphs).
- SVG figures: 6 body figures minimum (F1 pliers linkage with the virtual-rotation arcs, arms 180/60 true to scale, F = 450 N jaw; F2 pulley-crank with the rope deltas — δ₁ = 2 ft·δθ, δ₄ = 0.5 ft·δθ, ratio 0.25; F3 screw jack cross-section with pitch 6 mm, handle 150 mm, W = 10 kN; F4 the ideal-machine law force-vs-motion trade; F5 a linked-body chain with pairwise cancelling internal forces; F6 the friction tax — ideal 63.661977 N vs actual 1064.339557 N as a true-to-scale bar pair) + 2 solution figures (Ex pliers, Ex screw jack) — 8 minimum, every one: viewBox, role="img", aria-label, true-to-scale geometry, teaching caption, dark-safe, P17-clean (badges ≥ 10.5 dark-on-light, colour on the ring; pills ≥ 9.5 computed widths; no white-on-white; no carets — Unicode superscripts only).
- quizBlocks: 5 items, key **[4, 1, 3, 2, 0]** (answer indices 0-4; verified free vs all 16 banked chs 1-5 keys). Every option plausible, each explain ≥ 60 chars and says why the wrong options fail. Quiz text caret-free.
- exerciseBlocks: 13 exercises, levels L1:3 L2:3 L3:2 L4:2 L5:2 L6:1, every question a full worked `solution` steps array in the 'Sol.' connective voice; at least 2 carry solution figures (Ex pliers variant, Ex screw jack variant). Anchor exercises (re-derive EXACTLY): E-pliers P = 150 N, a = 180, b = 60 → 450 N; E-screw-jack W = 10000 N, p = 6 mm, r = 150 mm → 63.662 N; E-work-balance 500 N × 6 mm → 3 J. Invent the other 10 from the SAME register with engine-consistent arithmetic (different P/arm/pitch/radius/load values — recompute every answer by hand at full precision; never contradict a pin).
- termsBlocks: 8-10 term/def pairs (ideal machine, mechanical advantage, velocity ratio, lead angle, friction angle, screw efficiency, floating pulley, two-force member, internal force cancellation). formulaBlocks: 5-7 cards (F·δ_f = W·δ_w; F = P·a/b; P = W·p/(2πr); e = tan λ/tan(λ+φ); δU = −k·x·δx).
- STAGED SAVES (v9.1 lever 5): write to the exact path IN STAGES — (1) openingBlocks; (2) sec1-sec6 prose ($...$ KaTeX for display math); (3) terms + formula + quiz + exercises + the filled export. Save after EACH stage (Edit the same file), never hold the whole seat in memory.
- Counted-words floor: ≥ 6,000 words by countLessonWords. Prose depth over padding: every paragraph 3-5 sentences developing one idea.
- Superscript law (amendment 15): mm², N·m, Unicode superscripts in ALL plain text; powers only inside $...$ KaTeX; NO carets outside $...$.
- House voice: the mechanic-at-the-bench register of chs 1-5 — concrete numbers first, the derivation second, the honest read third ('The read: …'), no purple prose, no 'in this lesson we will'.
- Return (final message): the file path + a 12-line content summary (sections, figures, quiz key, exercise census, any number derived beyond the register).

Working window: ~25 minutes. Write early, write often.
