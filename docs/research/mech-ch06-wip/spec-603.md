# spec-603 — seat 6.3 'The Potential-Energy Reading' (ENG RUN 11)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch06-wip/part-mech603.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch05-wip/part-mech503.ts` — the structure exemplar (helpers, sections, terms/formula/quiz/exercises, the Lesson export shape).
- `src/data/library/books/engineering/engineering-mechanics/ch-05.ts` — the assembled/shipped shape (the DLD slate consts).
- `scripts/pin_check_mech6.py` — the pin engine; EVERY number you write must ride its 40 GREEN pins. Do not invent or re-round any number: copy the engine's printed 6-dp strings.

## Lesson identity
- id: `mech-potential-energy-reading`; number '6.3'; title 'The Potential-Energy Reading' (EXACT strings).
- concepts (5-8): conservative force, potential energy, equilibrium as stationarity, second-derivative stability test, spring-board witness, quadratic well, virtual work to energy gateway.
- objectives: 6 items, each carrying its pinned numbers (the engine's printed strings).
- prerequisites: ['mech-centroids-by-composite-parts', 'mech-moments-couples-and-their-algebra'].
- sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'].

## The pinned witness register (6.3 — from pin_check_mech6.py, engine truth)
1. W10 the spring-board (OUR OWN geometry): a bar pinned at O, spring k = 4 N/mm acting through an arm of 150 mm, weight W = 40 N mounted on an arm of 200 mm; coordinate q = bar angle (rad) from the spring-free seat. V(q) = ½·k·(150·q)² − 40·200·sin(q) (N·mm). Equilibrium: dV/dq = 90000·q − 8000·cos(q) = 0 → **q_eq = 0.088541 rad** (bisection, 6-dp); dV at equilibrium ≈ 0 (residual 9.09e-13); d²V/dq² = 90000 + 8000·sin(q) = **90707.40045148377 > 0 STABLE** (a valley).
2. W10b the spring-board's value register: spring term at q_eq = **352.77547** N·mm; weight term at q_eq = **−707.400451** N·mm; V at q_eq = **−354.624981** N·mm; V(0) = 0 (the spring-free seat). Use these for the F1 curve's true-to-scale plot and the prose read.
3. W11b the honest inverted seat (unstable): the same bar, weight ABOVE the pivot, spring removed — V(q) = 40·200·cos(q) (N·mm); dV/dq = −8000·sin(q) = 0 at q = 0; d²V/dq²(0) = **−8000 N·mm < 0 UNSTABLE** (a crest). (The engine's '63 inverted d2V(0) = −W·armW = −8000.0'.)
4. W12b the honest neutral seat: a collar sliding on a horizontal rail at fixed height h = 0.6 m — V = W·h = **24.0 J** constant; dV/dq = 0 at EVERY position (finite-difference checked at q = 0.3 and q = 0.9) — a level rail, neutral everywhere.
5. W13 the spring register honest-check: for a weight W = 24 lb lowering onto a spring k = 3 lb/in (our own re-derivation), dV/ds = k·s − W/2 = 0 → s = W/(2k) = **4.0 in**. We do NOT quote the reference book's 2.83 in (its own different geometry); our witness is s = W/(2k) = 4 in.
6. W14 the quadratic-well vocabulary: V = ½·c·(q − q₀)² with c = 12, q₀ = 0.4 → dV(q₀) = 0, d²V = **12 > 0** — the prototype valley.
7. Census pin: 13 exercises (L1:3 L2:3 L3:2 L4:2 L5:2 L6:1).

## Structure contract (ride part-mech503's shape exactly)
- `import type { Lesson, Block } from '../../../src/data/library/types'`.
- The stub at the exact path ALREADY carries: palette const c63 (DLD slate, value-identical to ch.5's c51 — NO other hex anywhere), font f63, the helper family mech6C (Svg/Txt/Line/Rect/Circ/Poly/Dot/Arc/Arrow/Hatch/Dim/Badge/Pill/Pin — the SAME function set as mech6A under a disjoint stem), the empty section consts, and the lesson export. KEEP the helpers byte-identical; fill the section consts by Edit; fill the export's concepts/objectives at the last stage.
- Sections: openingBlocks, sec1Blocks..sec6Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks (all pre-declared `: Block[]` — fill each).
  - sec1: conservative forces and the potential function V(q) — weight V = W·y, spring V = ½·k·x²; δU = −δV for conservative systems; the sign conventions stated honestly (3-4 paragraphs).
  - sec2: equilibrium = stationarity — dV/dq = 0 as the principle's calculus form; the bridge sentence from δU = 0 to dV/dq = 0 (3-4 paragraphs).
  - sec3: the spring-board witness OUR OWN (W10/W10b): V(q) built term by term, the bisection landing on q_eq = 0.088541 rad, the value register, the stable verdict (4-5 paragraphs + worked example).
  - sec4: stability by the second derivative — d²V > 0 stable (valley), d²V < 0 unstable (crest: the inverted seat −8000 N·mm), d²V = 0 neutral (the level rail, V = 24 J flat); the vocabulary walkers (4-5 paragraphs).
  - sec5: the quadratic well V = ½·c·(q − q₀)² as the prototype valley (c = 12: dV(q₀) = 0, d²V = 12) and the spring register s = W/(2k) = 4 in re-derivation (3-4 paragraphs).
  - sec6: what the energy reading buys — no reaction-solving, direct position-finding, and the doorway to analytical mechanics (the ch.7 kinematics cross-ref named once) (3-4 paragraphs).
- SVG figures: 6 body figures minimum (F1 the V(q) curve of the spring-board, true to scale from the W10b register — spring minimum at q_eq = 0.088541, V(q_eq) = −354.624981 N·mm, valley shape with the equilibrium dot; F2 the three seats side by side (valley/crest/rail) with V-curves; F3 the spring-board geometry (k = 4 N/mm at arm 150, W = 40 N at arm 200); F4 conservative vs non-conservative (a weight lowered onto a spring vs a drag-braked block); F5 the quadratic well at c = 12, q₀ = 0.4; F6 the dV/dq sign → motion direction diagram) + 2 solution figures (Ex stable-angle, Ex well) — 8 minimum, every one: viewBox, role="img", aria-label, true-to-scale geometry from the engine's numbers, teaching caption, dark-safe, P17-clean (badges ≥ 10.5 dark-on-light, colour on the ring; pills ≥ 9.5 computed widths; no white-on-white; no carets — Unicode superscripts only, rad² as rad²).
- quizBlocks: 5 items, key **[2, 0, 4, 1, 3]** (answer indices 0-4; verified free vs all 16 banked chs 1-5 keys). Every option plausible, each explain ≥ 60 chars and says why the wrong options fail. Quiz text caret-free.
- exerciseBlocks: 13 exercises, levels L1:3 L2:3 L3:2 L4:2 L5:2 L6:1, every question a full worked `solution` steps array in the 'Sol.' connective voice; at least 2 carry solution figures (Ex stable-angle variant, Ex well variant). Anchor exercises (re-derive EXACTLY): E-stable-angle the spring-board (k = 4 N/mm, arm 150 mm, W = 40 N at 200 mm) → q_eq = 0.088541 rad, stable (d²V = 90707.400451); E-well V = ½·c·(q − q₀)², c = 12, q₀ = 0.4 → equilibrium at q₀, d²V = 12 stable; E-spring-seat W = 24 lb, k = 3 lb/in → s = 4.0 in. Invent the other 10 from the SAME register with engine-consistent arithmetic (re-derive every equilibrium angle by bisection at 6-dp or simple differentiation — recompute every answer by hand; never contradict a pin; keep the honest 'stable/unstable/neutral' verdict on each).
- termsBlocks: 8-10 term/def pairs (conservative force, potential energy, stationarity, stable equilibrium, unstable equilibrium, neutral equilibrium, quadratic well, spring-board). formulaBlocks: 5-7 cards (V = W·y; V = ½·k·x²; δU = −δV; dV/dq = 0; d²V/dq² stability triad).
- STAGED SAVES (v9.1 lever 5): write to the exact path IN STAGES — (1) openingBlocks; (2) sec1-sec6 prose ($...$ KaTeX for display math); (3) terms + formula + quiz + exercises + the filled export. Save after EACH stage (Edit the same file), never hold the whole seat in memory.
- Counted-words floor: ≥ 6,000 words by countLessonWords. Prose depth over padding: every paragraph 3-5 sentences developing one idea.
- Superscript law (amendment 15): mm², N·m, Unicode superscripts in ALL plain text; powers only inside $...$ KaTeX; NO carets outside $...$.
- House voice: the mechanic-at-the-bench register of chs 1-5 — concrete numbers first, the derivation second, the honest read third ('The read: …'), no purple prose, no 'in this lesson we will'.
- Return (final message): the file path + a 12-line content summary (sections, figures, quiz key, exercise census, any number derived beyond the register).

Working window: ~25 minutes. Write early, write often.
