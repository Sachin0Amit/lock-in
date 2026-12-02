# SPEC seat 2.1 — 'The Axioms of Boolean Algebra' (part files part-dld21-a/b/c.ts, blocks21a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-boolean-algebra-axioms, number 2.1, concepts: [algebraic structure, Huntington postulates, two-valued Boolean algebra, operator tables, duality preview, operator precedence, the 2^(2^n) function census], objectives: [state the six Huntington postulates as pairs and verify them on B={0,1}, evaluate Boolean expressions with the precedence discipline, explain why Boolean algebra is not ordinary algebra]. Prerequisites: dld-digital-electronics-analog-digital-circuits (1.7 closes ch.1). Sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'].

**Arc (sections):**
1. Opening: ch.1 built the two-level habit; ch.2 builds the ALGEBRA that computes with it. Boole 1854 → Shannon 1938 (switching algebra) → Huntington 1904 postulates. An algebraic structure = set + operators + rules: closure, identity, inverse, distributivity (with the ordinary-algebra examples: integers under +, the field of reals, why N has no additive identity).
2. The six Huntington postulates, as PAIRS: P1 closure (+ and ·), P2 identity (0 for +, 1 for ·), P3 commutative (pair), P4 distributive — including the alien one: + distributes over · (x + yz = (x+y)(x+z)), P5 complement (x + x' = 1, x·x' = 0), P6 at least two distinct elements.
3. The two-valued algebra: B = {0,1} with the three operator tables (AND, OR, NOT — the engine's pinned columns); verify each postulate by exhaustive truth table (P4(b) needs the 8-row three-variable check; the engine ran it: True). Theorem 4 (associativity) is NOT in the postulate list but DERIVED — the honest note (engine: associativity holds True).
4. Five differences from ordinary algebra (no associative in the list; + over · holds; no subtraction/division (no inverses); complement is an operator; B is two-element, reals infinite). The 'beginner beware' warnings: never substitute ordinary rules.
5. Precedence and expression evaluation: NOT > AND > OR; the binding trap witness (x,y,z)=(1,0,0): x' + yz evaluates 0+0 = 0 and (x'+y)z evaluates (0+0)·0 = 0 — EQUAL there, but the engine found the differing rows: (0,0,0): x'+yz = 1+0 = 1 while (x'+y)z = (1+0)·0 = 0; and (0,1,0): x'+yz = 1+0 = 1 while (x'+y)z = (1+1)·0 = 0. Use (0,0,0) as the printed counterexample. FIRST expression census: x'y + xy' = XOR column [0,1,1,0] and x'y' + x'y = x' column [1,1,0,0] (engine-verified).
6. The function census: n variables admit 2^(2^n) functions — n=1: 4, n=2: 16, n=3: 256, n=4: 65,536 (pinned). Preview: seat 2.4 walks all 16 of the two-variable ones.

**Pinned witnesses you may print (all engine-verified):** the operator tables; P1-P6 all True; associativity derived True; 4/16/256/65,536 census; XOR column [0,1,1,0]; x' column [1,1,0,0]; the differing-row witness (0,0,0): x'+yz = 1 vs (x'+y)z = 0.

**Quiz key (V-DLD21): [1, 3, 4, 2, 0]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) the algebraic-structure map (ordinary algebra field vs Boolean structure, postulate pairs as two columns), (2) the three operator tables as a clean SVG grid (AND/OR/NOT columns with real rows), (3) the 2^(2^n) census ladder (n=1→4 functions, n=2→16, n=3→256, n=4→65,536 bars or ladder). solution: a truth-table verification grid (a postulate checked row by row), an expression-evaluation tree showing precedence order.

**Illustrations:** Illustration 1: verify P4(b) x + yz = (x+y)(x+z) on all 8 rows by hand; Illustration 2: evaluate x'y' + xz under the precedence discipline on a pinned row; Illustration 3: the function census counted by the column-view (each function = a 4-bit column, 16 columns for n=2).
