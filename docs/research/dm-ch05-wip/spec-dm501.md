# SPEC dm501 — Discrete Mathematics 5.1 "Properties and Closures" (DM RUN 5, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch05-wip/part-dm501.ts`** — export `export const lessonDm501: Lesson`, ≥ 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH05_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm5.py (dm501 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch04-wip/part-dm401.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-properties-and-closures', number '5.1', title 'Properties and Closures', concepts: ['relation as a set of pairs', 'the four properties', 'closures', 'the digraph', 'the zero-one matrix'], prerequisites ['dm-sets-functions-and-sequences-at-work', 'aa-relations-the-set-of-pairs-view'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm5.py's dm501 section MUST appear exactly
The pinned relation **R = {(1,1), (2,2), (3,3), (1,2), (2,3)}** on {1, 2, 3} — **reflexive ✓, NOT symmetric** ((1,2) in, (2,1) out), **antisymmetric ✓, NOT transitive** ((1,2), (2,3) in but (1,3) missing); the transitive closure adds **exactly (1,3)**; the reflexive closure adds **nothing**; the symmetric closure adds **exactly (2,1) and (3,2)**; the divisibility relation on **{1, 2, 3, 6}** carries **9 pairs** and is reflexive + antisymmetric + transitive (a partial order — 5.3's ground); the properties census: **reflexive, symmetric, antisymmetric, transitive** — four; zero-one matrices and digraphs as the two representations; Warshall's algorithm named (the CS shelf owns the implementation theory).

## 3. STRUCTURE
(i) "A Relation Is a Set of Pairs" — the definition (R ⊆ A × A), the AA ground recalled by book name, the digraph and the zero-one matrix as the two storages.
(ii) "The Four Properties" — each defined formally with the ∀-clauses; the pinned R run through all four (reflexive ✓, symmetric ✗, antisymmetric ✓, transitive ✗); the property census table; the warn: symmetric vs antisymmetric are NOT negations of each other.
(iii) "Closures" — the reflexive closure (R ∪ Δ), the symmetric closure (R ∪ R⁻¹) — adds exactly (2,1), (3,2) — and the transitive closure (paths, the missing (1,3)); the closure existence law; Warshall named honestly (O(n³), the CS shelf).
(iv) "The Divisibility Preview" — the 9-pair relation on {1, 2, 3, 6}: all three order properties hold — the bridge to 5.3.
(v) "Representations at Work" — the matrix of R, boolean products, R² counting 2-paths; the digraph drawn; the storage craft every database runs on.
(vi) "The exam shape" — the GATE CS callout (property classification from matrices/digraphs, closure counts — L5 exam-style); the chapter-arc naming (5.2 the equivalence world, 5.3 the order world, 5.4 the algorithm).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm501`/`dm501c`/`f501`.
REQUIRED: F1 the set-of-pairs picture; F2 the digraph of R (the loops, the arrows, the missing reverse); F3 the four-property census panels (R checked against each); F4 the closure machine (R → the three closures, the added pairs highlighted); F5 the divisibility digraph on {1, 2, 3, 6} (the 9 pairs); F6 the zero-one matrix of R (and of R ∪ R⁻¹); F7 the 2-path census (R² and the transitive witness); F8 the representation census table-figure. Solution figures: a closure computed; a property census run on a new relation; a matrix product checked.

## 5. QUIZ (key [0,0,1,4,3] — PINNED 00143) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (e.g. prove the transitive closure is the intersection of all transitive supersets; prove R ∪ R⁻¹ is the smallest symmetric superset).

## 7. LAWS — Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; formal definitions + Thus-lines; terms ≥ 8 (relation, the four properties, closure, the digraph, the zero-one matrix, the inverse relation, the composite, Warshall's algorithm); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 0, 1, 4, 3. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
