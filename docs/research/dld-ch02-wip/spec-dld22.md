# SPEC seat 2.2 — 'Theorems and the Duality Craft' (part files part-dld22-a/b/c.ts, blocks22a/b/c)

**Lesson meta:** id dld-boolean-theorems-duality, number 2.2, concepts: [the theorem ladder T1-T6, duality principle, perfect induction, algebraic simplification, consensus theorem, complement of a function, De Morgan generalized, literal minimization], objectives: [prove theorems by perfect induction and by algebra, take the dual of any expression, complement a function via De Morgan, simplify expressions by the absorption-consensus family]. Prerequisites: dld-boolean-algebra-axioms. Sources: ['cs-dld-mano-ch2', 'cs-dld-nptel-ds'].

**Arc (sections):**
1. From postulates to theorems: the ladder (our own table): T1 idempotence (x+x=x, x·x=x), T2 (x+1=1, x·0=0), T3 involution ((x')'=x), T4 associative (both), T5 De Morgan (both two-variable forms), T6 absorption (x+xy=x, x(x+y)=x). Each theorem in a PAIRED a/b column — the duality principle announces itself: every postulate/theorem came in pairs; interchanging + with · and 0 with 1 maps one to the other.
2. Duality as a CRAFT: how to take the dual (swap operators, swap 0/1, leave variables alone); duals of expressions: dual of x + x'y is x(x'+y); the honest-edge witness: the dual of a TRUE identity is true, but the dual of a FUNCTION is not the function — engine witness: G = xy + x'z at row (0,0,1) gives 1 while its dual (x+y)(x'+z) gives 0 (dual ≠ equal — duality transforms identities, not function values).
3. Proof methods: perfect induction (truth-table, engine-verified for every T1-T6) vs algebraic derivation; one worked algebraic derivation (e.g. x + x'y = (x+x')(x+y) = 1·(x+y) = x + y via P4(b)+P5+P2) — our own steps.
4. The simplification family (all engine-verified): x + x'y = x + y; x(x' + y) = xy; x'y'z + x'yz + xy' = x'z + xy' (factor-combine); CONSENSUS xy + x'z + yz = xy + x'z (the yz term is the consensus term; add-then-remove craft); the POS consensus dual (x+y)(x'+z)(y+z) = (x+y)(x'+z); also (x+y)(x+z) = x + yz; literal-count gains: 3→2 and 6→4 literals (pinned).
5. Complement of a function: two routes — value-flip in the truth table and De Morgan algebraically; our own F1 = x'yz' + x'y'z (engine column [0,1,1,0,0,0,0,0], ones at rows 1,2): F1' = (x+y'+z)(x+y+z') engine-verified; generalized De Morgan (A+B+C)' = A'B'C' and (ABC)' = A'+B'+C' (engine True on 8 rows); the reading rule: complement = swap AND/OR and complement each literal.
6. Why bother: every removed literal is an input wire; forward to ch.3 (the map method mechanizes what this seat does by hand).

**Pinned witnesses:** every T1-T6 verdict True (engine); the four simplification identities True; consensus SOP and POS True; (x+y)(x+z) = x + yz True; F1 column and its complement; 3→2 and 6→4 literal counts; the dual≠equal witness at (0,0,1).

**Quiz key (V-DLD22): [0, 1, 3, 4, 2]** — correct option indexes exactly these.

**Figure plan:** body: (1) the theorem ladder as a two-column paired SVG table (a-column/b-column with the duality mirror line), (2) the consensus-term diagram (the xy + x'z + yz → xy + x'z rewrite chain as boxes/arrows), (3) De Morgan as gate-transformation (OR-with-bubbles = AND-of-inverted, drawn with small bubble circles). solution: a perfect-induction grid for one theorem; a complement rewrite chain (F1 → F1' via De Morgan steps).

**Illustrations:** Illustration 1: derive x + x'y = x + y algebraically step by step with named postulates; Illustration 2: complement F1 two ways (De Morgan algebra and truth-table flip) and match; Illustration 3: simplify xy + x'z + yz by add-the-consensus, then remove it — with the literal count before/after.
