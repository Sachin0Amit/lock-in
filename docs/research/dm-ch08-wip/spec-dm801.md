# SPEC dm801 — Discrete Mathematics 8.1 "Boolean Expressions and Their Algebra" (DM RUN 8, seat A)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch08-wip/part-dm801.ts`** — export `export const lessonDm801: Lesson`, ≥ 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH08_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm8.py (dm801 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch07-wip/part-dm701.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-boolean-expressions-and-their-algebra', number '8.1', title 'Boolean Expressions and Their Algebra', concepts: ['Boolean variables and the two-valued world', 'the Boolean operations AND, OR, NOT', 'the law census — identity, domination, idempotent, complement', 'the distributive pair (BOTH laws)', 'De Morgan and involution', 'the duality principle'], prerequisites ['dm-the-logic-toolkit-assembled', 'dm-properties-and-closures'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm8.py's dm801 section MUST appear exactly
The law census, all engine-verified exhaustively: **identity x AND 1 = x, x OR 0 = x; domination x AND 0 = 0, x OR 1 = 1; idempotent x AND x = x; complement x OR x' = 1 and x AND x' = 0 (the defining pair)**; **commutative and associative both operations**; **BOTH distributive laws: x AND (y OR z) = (x AND y) OR (x AND z) AND x OR (y AND z) = (x OR y) AND (x OR z) — the algebra's signature, unlike ordinary arithmetic**; **absorption both ways: x OR (x AND y) = x, x AND (x OR y) = x**; **De Morgan: NOT(x AND y) = NOT x OR NOT y and NOT(x OR y) = NOT x AND NOT y (both directions, all four input pairs)**; **double negation (involution named)**; the pinned reduction **x AND (NOT x OR y) = x AND y**; the pinned three-variable **F = (x OR y) AND z with its eight-row truth table (engine: 0, 0, 0, 1, 0, 1, 0, 1) — the minterms 3, 5, 7** and its **three-minterm nine-literal DNF**; the **8 input triples** census for three variables; **the duality principle** (swap AND with OR, 0 with 1 — every law has a dual); **the two atoms 0 and 1**; the bit census — **0 and 1 read as false and true, never as numbers**.

## 3. STRUCTURE
(i) "The Two-Valued World" — Boolean variables defined; 0 and 1 as false and true (the semantic pin); the ch.1 logic toolkit recalled by name (this chapter owns the ALGEBRA, Mathematical Logic owns the proof theory — the no-duplication contract); the AND/OR/NOT tables; the set-theory mirror (∧ as ∩, ∨ as ∪, ′ as complement — Set Theory named).
(ii) "The Law Census" — every law from the engine, stated formally (callout tone 'definition'/'theorem') and verified on the input tables; BOTH distributive laws side by side (the signature); the comparison with ordinary arithmetic (where the analogy holds and breaks); the proofs-by-table method (the 2-row or 4-row or 8-row exhaustion as the standing proof technique).
(iii) "De Morgan and the Complement World" — both De Morgan laws with their four-row witnesses; double negation/involution; the complement as the mirror; the pinned reduction x(x' + y) = xy walked slowly (the two-row audit); the warn: De Morgan is about the OPERATIONS not the implication (Mathematical Logic's → has no Boolean-algebra dual here).
(iv) "Truth Tables and Minterms" — the pinned F = (x OR y) AND z: the eight-row table drawn, the minterm reading (rows 3, 5, 7), the DNF built (three minterms, nine literals); the 2 to the 2^n function census named (there are 256 Boolean functions of three variables); the minterm index convention.
(v) "Duality" — the duality principle stated with three worked examples; the dual of every law from the census IS another law; the honest note (duality is a syntactic principle of the algebra, not a semantic theorem about circuits — 8.2 owns that).
(vi) "The exam shape" — the GATE CS callout (law-verification by exhaustion, the dual-writing item, the De Morgan costume — L4/L5); the chapter arc naming (8.2 the silicon, 8.3 the minimization).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, viewBox 760, exact palette, helpers `dm801c`/`f801`.
REQUIRED: F1 the AND/OR/NOT tables drawn as one panel; F2 the law census table-figure (the twelve laws in rows, each with its dual); F3 BOTH distributive laws verified side by side (the 8-row panel); F4 De Morgan both directions on the four-row table; F5 the pinned F = (x OR y) AND z eight-row truth table; F6 the minterm map (the 8 input triples as a cube-like census with the three ON-cells marked); F7 the duality principle panel (a law and its dual, the swap arrow); F8 the set-theory mirror panel (∩/∪/complement beside ∧/∨/′). Solution figures: a law-verification on a new expression; a dual-writing exercise; a truth-table-to-DNF conversion.

## 5. QUIZ (key [0,1,2,3,3] — PINNED 01233) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 GATE exam-style; L6 research (prove the absorption laws from the other laws; prove De Morgan from the laws by table exhaustion and explain why the table IS a proof here).

## 7. LAWS — Unicode superscripts in plain text (no carets; general exponents $...$); minus U+2212; LaTeX backslashes DOUBLED in TS strings; formal definitions + Thus-lines; terms ≥ 8 (Boolean variable, the three operations, complement, the distributive laws, duality, minterm, De Morgan's laws, absorption); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES — tsc exit 0; words ≥ 8000; placeholder grep empty; SVG XML audit zero errors (no raw < or > in SVG text); eaten-latex clean; quiz key exactly 0, 1, 2, 3, 3. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
