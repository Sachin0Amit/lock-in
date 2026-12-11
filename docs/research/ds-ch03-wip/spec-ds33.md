# SPEC seat 33 — 'The Application Census: Polynomials and Sparse Matrices' (part files part-ds33-a/b/c.ts, blocks33a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-application-census, number 3.3. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisites: ds-pointer-craft.

**Arc (sections):**
1. Opening — why these two applications are the classic pair: both are SPARSE IN THE INDEX (most exponents absent, most cells empty) — the linked list sells sparseness at the price of the walk.
2. THE FARE POLYNOMIALS: A(x) = 4 + 3x + x² and B(x) = 2 + 0x + 5x² as linked coefficient lists (one node per term, ascending powers); THE SUM WALK: A + B = 6 + 3x + 6x² — the merge walks both lists once, term by term, with B's zero coefficient riding honestly; THE PRODUCT WALK: A × B = 8 + 6x + 22x² + 15x³ + 5x⁴ — the cross-walk pairs every term of A with every term of B (3 × 3 = 9 term-products, the x² pile collecting 20 + 2).
3. THE SPARSE WITNESS: the off-season reservation grid 8 × 72 = 576 cells holds only 26 bookings — dense storage pays 576 cells; a sparse list of (coach, berth, PNR) triples pays 26 × 3 = 78 — the 498-cell saving priced; the density law: sparse wins while entries stay under one third (26/576 ≈ 4.5 percent; the break-even at 192 = 576/3).
4. THE TIMETABLE WITNESS: the winter timetable matrix 7 days × 6 slots = 42 cells holds 9 services — dense 42 against sparse 9 × 3 = 27 (the 15-cell saving); the zero-term census (B's 0x term drops to 2 nodes — the stored list keeps only the nonzeros).
5. Close — the choice table priced: the array list gives O(1) coefficient access (exponent = index); the linked list gives O(1) term insertion in a sorted merge — the same two columns as ch.2, applied to algebra; the GATE lens (polynomial addition walks and sparse-cell counting are the standing MCQ families). Close forward — the review, then ch.4's stacks and queues.

**Pinned witnesses (pins-ds3.txt PIN C01-C10):** A = [4,3,1], B = [2,0,5]; the sum [6,3,6]; the product [8,6,22,15,5]; 576 vs 78 (498 saved); the one-third line 192; 42 vs 27 (15 saved); the zero-term census [2,5].

**Quiz key (V-DS33): [2, 0, 4, 1, 0]**

**Figure plan:** body: (1) THE SUM WALK — A's and B's coefficient nodes walking in parallel with the merged sum list building below (6 + 3x + 6x²), the zero term's ride marked; (2) THE SPARSE GRID — the 8×72 grid drawn small with the 26 bookings lit and the 576-dense vs 78-sparse storage census panel. SOLUTION figures: the product cross-walk (the 3×3 term-pairing grid summing to 8/6/22/15/5); the timetable plate (the 7×6 board with 9 services, 42 vs 27).

**Illustrations:** Illustration 1 walk the sum; Illustration 2 walk the sparse census. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds33SumWalkSvg()`; part-b: `ds33SparseGridSvg()`; part-c: `ds33ProductCrossSvg()` (solution) and `ds33TimetablePlateSvg()` (solution).
