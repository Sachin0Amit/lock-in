# spec-601 — seat 6.1 'The Principle Stated and First Applied' (ENG RUN 11)

Deliverable: ONE TypeScript part file at `docs/research/mech-ch06-wip/part-mech601.ts` (exact path, no other file).

## Pattern files (READ BOTH FIRST)
- `docs/research/mech-ch05-wip/part-mech501.ts` — the structure exemplar (helpers, sections, terms/formula/quiz/exercises, the Lesson export shape).
- `src/data/library/books/engineering/engineering-mechanics/ch-05.ts` — the assembled/shipped shape (the DLD slate consts).
- `scripts/pin_check_mech6.py` — the pin engine; EVERY number you write must ride its 40 GREEN pins. Do not invent or re-round any number: copy the engine's printed 6-dp strings.

## Lesson identity
- id: `mech-virtual-work-principle`; number '6.1'; title 'The Principle Stated and First Applied' (EXACT strings).
- concepts (5-8): virtual displacement, active force, constraint reaction, principle of virtual work, couple work, active-force diagram, one-degree-of-freedom system.
- objectives: 6 items, each carrying its pinned numbers (the engine's printed strings).
- prerequisites: ['mech-frames-and-machines-multi-force-members', 'mech-moments-couples-and-their-algebra'].
- sources: ['boresi-schmidt-engineering-mechanics', 'me101-iitg-virtual-work', 'hibbeler-14e-statics'].

## The pinned witness register (6.1 — from pin_check_mech6.py, engine truth)
1. W1 bell crank: effort P on arm a = 80 mm, load W = 600 N on arm b = 120 mm, 1-DOF twist δθ → P = bW/a = 120·600/80 = **900 N** (the AFD carries ONLY P and W; the pivot reaction vanishes from the work equation).
2. W2 rod against a smooth wall and smooth floor (rod AB, length l = 2 m, W = 200 N at midspan, θ = 60° from the floor, effort P horizontal at A): P = (W/2)·cot θ = **57.735026918962596 N** (3dp **57.735**). Derived BOTH ways — trig expansion of the work terms AND coordinate calculus (y_C = (l/2)·sin θ, x_A = l·cos θ; dy_C/dθ = (l/2)·cos θ, dx_A/dθ = −l·sin θ; virtual work: P·(−l·sin θ)·δθ − W·(l/2)·cos θ·δθ = 0). The two routes agree to the last digit — that agreement is the lesson's honesty anchor.
3. W3 scissor linkage: arms a = 60, b = 180, c = 40, d = 30 (mm) → P/Q = (c/d)·(1 + b/a) = (40/30)·(1 + 3) = 16/3 = **5.333333**; with Q = 90 N the lift effort P = 16/3 × 90 = **480 N**.
4. W4 the couple form: a couple M = 45 N·m on a body twisting δθ = 0.02 rad does virtual work δU = M·δθ = **0.9 J**.
5. Census pin: 13 exercises (L1:3 L2:3 L3:2 L4:2 L5:2 L6:1).

## Structure contract (ride part-mech501's shape exactly)
- `import type { Lesson, Block } from '../../../src/data/library/types'`.
- The stub at the exact path ALREADY carries: palette const c61 (DLD slate, value-identical to ch.5's c51 — NO other hex anywhere in the file), font f61, the helper family mech6A (Svg/Txt/Line/Rect/Circ/Poly/Dot/Arc/Arrow/Hatch/Dim/Badge/Pill/Pin), the empty section consts, and the lesson export. KEEP the helpers byte-identical; fill the section consts by Edit; fill the export's concepts/objectives at the last stage.
- Sections: openingBlocks, sec1Blocks..sec6Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks (all pre-declared `: Block[]` — fill each).
  - sec1: the virtual displacement δr, δθ — imaginary, infinitesimal, constraint-compatible; why Newton's laws need a work-form for machines (3-4 paragraphs + a figure of a generic 1-DOF mechanism tick).
  - sec2: active vs reaction/constraint forces — reactions do NO virtual work on a constraint-compatible move (the free ride that makes the method); rolling/smooth/pinned/cable constraint classes (3-4 paragraphs).
  - sec3: the principle δU = Σ F·δr = 0 for particles and rigid bodies; the couple form δU = M·δθ (W4); sign conventions (work positive when force and displacement agree) (3-4 paragraphs).
  - sec4: the AFD (active-force diagram) and the 1-DOF workflow: AFD → virtual-move the mechanism → relate the δs → δU = 0; the workflow as a 4-step figure (3-4 paragraphs).
  - sec5: first applications — the bell crank (W1) and the rod against smooth wall+floor (W2) derived BOTH ways (trig expansion AND differentiate-the-coordinate); 4-6 paragraphs + a worked example block each.
  - sec6: the scissor linkage (W3) — the ratio machine read by virtual work alone; close with what the method bought (no reactions solved) (3-4 paragraphs).
- SVG figures: 6 body figures minimum (F1 bell crank AFD — arms 80/120 true to scale, P 900 N vs W 600 N; F2 rod-wall geometry with the δ-relations at θ = 60°, l = 2 m true to scale; F3 scissor linkage with arms 60/180/40/30 true to scale and the P/Q = 5.333333 ratio; F4 the virtual-displacement idea; F5 the couple form M·δθ; F6 the 4-step AFD workflow) + 2 solution figures (Ex bell crank, Ex rod) — 8 minimum, every one: viewBox, role="img", aria-label, true-to-scale geometry from the engine's numbers, caption that teaches, dark-safe, P17-clean (badges ≥ 10.5 units dark-on-light with the colour on the ring; pill labels ≥ 9.5 with computed widths; no white-on-white; no carets — superscripts as Unicode).
- quizBlocks: 5 items, key **[1, 4, 2, 0, 3]** (answer indices 0-4; verified free vs all 16 banked chs 1-5 keys). Every option plausible, each explain ≥ 60 chars and says why the wrong options fail. Quiz text caret-free.
- exerciseBlocks: 13 exercises, levels L1:3 L2:3 L3:2 L4:2 L5:2 L6:1, every question a full worked `solution` steps array in the 'Sol.' connective voice (Sol. → Now, → Then, → So, → Hence, ∴ terminal answer line); at least 2 carry solution figures (Ex bell crank variant, Ex rod variant). Anchor exercises (re-derive EXACTLY): E-bell-crank with a = 80, b = 120, W = 600 → 900 N; E-rod with W = 200 N, θ = 60°, l = 2 m → 57.735 N; E-scissor with Q = 90 N → 480 N; E-couple with M = 45 N·m, δθ = 0.02 rad → 0.9 J. Invent the other 9 from the SAME register with engine-consistent arithmetic (different arm lengths/weights/angles — recompute every answer by hand at full precision; never contradict a pin; keep numbers honest 6-dp where irrational).
- termsBlocks: 8-10 term/def pairs (virtual displacement, active force, constraint reaction, principle of virtual work, couple work, active-force diagram, degree of freedom, virtual work vs real work). formulaBlocks: 5-7 cards (δU = Σ F·δr = 0; δU = M·δθ; P = bW/a; (W/2)·cot θ; P/Q = (c/d)(1 + b/a)).
- STAGED SAVES (v9.1 lever 5): write to the exact path IN STAGES as you complete them — (1) openingBlocks; (2) sec1-sec6 prose (each section 2-4 paragraphs, $...$ KaTeX for display math, no unexplained symbols); (3) terms + formula + quiz + exercises + the filled export. Save after EACH stage (Edit the same file), never hold the whole seat in memory.
- Counted-words floor: ≥ 6,000 words by countLessonWords (label/explanation steps + results count). Prose depth over padding: every paragraph 3-5 sentences developing one idea.
- Superscript law (amendment 15): mm², N·m, Unicode superscripts in ALL plain text; powers only inside $...$ KaTeX; NO carets outside $...$.
- House voice: the mechanic-at-the-bench register of chs 1-5 — concrete numbers first, the derivation second, the honest read third ('The read: …'), no purple prose, no 'in this lesson we will'.
- Return (final message): the file path + a 12-line content summary (sections, figures, quiz key, exercise census, any number derived beyond the register).

Working window: ~25 minutes. Write early, write often.
