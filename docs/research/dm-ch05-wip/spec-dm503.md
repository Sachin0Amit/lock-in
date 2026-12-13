# SPEC dm503 — Discrete Mathematics 5.3 "Partial Orderings and Hasse Diagrams" (DM RUN 5, seat C)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch05-wip/part-dm503.ts`** — export `export const lessonDm503: Lesson`, ≥ 4 STAGED SAVES, marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH05_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm5.py (dm503 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch04-wip/part-dm403.ts (the house sibling); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-partial-orderings-and-hasse-diagrams', number '5.3', title 'Partial Orderings and Hasse Diagrams', concepts: ['partial order', 'the Hasse diagram', 'maximal and minimal', 'lub and glb', 'the lattice', 'chains and antichains'], prerequisites ['dm-properties-and-closures'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm5.py's dm503 section MUST appear exactly
The divisibility lattice on **{1, 2, 3, 6}**: **lub(2, 3) = 6, glb(2, 3) = 1, lub(2, 6) = 6**; the powerset of **{a, b, c}** by inclusion carries **8 elements**; the chain **∅ ⊂ {a} ⊂ {a, b} ⊂ {a, b, c}** of length **4**; the largest antichain at n = 3: **C(3,1) = C(3,2) = 3** (the middle level); **Sperner at n = 4: C(4,2) = 6**; **{a} ∨ {b} = {a, b}** (union the lub) and **{a} ∧ {b} = ∅** (intersection the glb); **2 and 3 are incomparable** under divisibility — a PARTIAL order; in **{1, 2, 3, 6}: 6 is the maximum**; in **{2, 3, 6}: no minimum** — 2 and 3 both minimal; Hasse diagrams; lattices named.

## 3. STRUCTURE
(i) "The Order Properties" — the partial order defined (reflexive + antisymmetric + transitive — 5.1's divisibility preview now opened); ≤ on ℤ (total) vs | on {1, 2, 3, 6} (partial — 2 and 3 incomparable); total orders named (chains).
(ii) "The Hasse Diagram" — the construction (transitive edges deleted, reflexivity silent, the order climbing); the {1, 2, 3, 6} diamond drawn; the powerset cube drawn (8 elements, 3 levels).
(iii) "Extremes" — maximal vs maximum, minimal vs minimum; in {1, 2, 3, 6}: 6 is THE maximum; in {2, 3, 6}: 2 and 3 both minimal, NO minimum; the honest distinctions table.
(iv) "Joins and Meets" — lub (join, ∨) and glb (meet, ∧) defined; lub(2, 3) = 6, glb(2, 3) = 1; {a} ∨ {b} = {a, b}, {a} ∧ {b} = ∅; the lattice defined (every pair has both); the non-lattice witness named (the pentagon).
(v) "Chains and Antichains" — the length-4 chain in P({a, b, c}); the middle antichain C(3,1) = 3; Sperner's theorem named with the n = 4 census C(4,2) = 6; Topology's named-forward connections.
(vi) "The exam shape" — GATE CS callout (Hasse reading, lub/glb identification, maximal vs maximum traps — L5 exam-style); the chapter-arc naming (5.4 the algorithm that turns partial orders into sequences).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm503`/`dm503c`/`f503`.
REQUIRED: F1 the {1, 2, 3, 6} diamond Hasse; F2 the powerset cube of {a, b, c} (8 nodes, 3 levels); F3 the maximal/minimum distinction panels ({2, 3, 6} vs {1, 2, 3, 6}); F4 the join and meet machine (∨ = union, ∧ = intersection on the cube); F5 the incomparability picture (2 and 3 with no edge either way); F6 the chain ladder (length 4 through the cube); F7 the antichain levels (the middle level C(3,1) = 3, Sperner's C(4,2) = 6 beside); F8 the lattice census table-figure (diamond ✓ lattice, pentagon ✗). Solution figures: a lub/glb computed on the cube; a Hasse drawn from a new order; an antichain verified.

## 5. QUIZ (key [0,0,2,3,1] — PINNED 00231) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (e.g. prove Sperner's theorem for the middle level by the LYM inequality on the two small cases; prove every finite lattice's extremes).

## 7. LAWS — Unicode superscripts in plain text; minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms ≥ 8 (partial order, total order, Hasse diagram, maximal/maximum, minimal/minimum, lub/join, glb/meet, lattice, chain, antichain — pick ≥ 8); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 0, 2, 3, 1. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
