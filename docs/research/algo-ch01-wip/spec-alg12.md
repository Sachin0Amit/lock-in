# SPEC seat # SPEC1.2 — 'Correctness Reasoning: Induction and Invariants' (part files part-alg12-a/b/c.ts, blocks12a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id alg-correctness-induction-invariants, number 1.2. Sources: cs-alg-clrs3e-ch1-2 (the banked extract clrs-ch1-2-ref.txt — 2.1's loop invariants) + cs-alg-skiena3e-ch1 (the banked extract skiena-ch1-ref.txt — 1.3/1.4/1.6).

**Arc (sections):**
1. Opening — 1.1 priced what an algorithm owes; this seat supplies the receipt: the proof. The proof census (banked Skiena 1.3): a precise statement, assumptions, a chain of reasoning, the QED marker; correctness must be demonstrated, never assumed.
2. THE LOOP INVARIANT WALK (the seat's spine, banked CLRS 2.1): the invariant for insertion sort stated; the three-step discipline — INITIALIZATION (the one-element subarray is trivially sorted), MAINTENANCE (each key is sorted into the run), TERMINATION (j = n + 1 closes the whole array); OUR OWN witness array [47, 33, 91, 28, 55, 12] walked state by state (after 33: [33,47,91,28,55,12]; after 91 unchanged; after 28: [28,33,47,91,55,12]; after 55: [28,33,47,55,91,12]; after 12: [12,28,33,47,55,91]) with the engine's honest census — 12 comparisons, 10 shifts.
3. INDUCTION (banked Skiena 1.4): the invariant walk IS induction on the iteration count (basis = initialization, step = maintenance); recursion is induction turned inward; every recursive description needs decomposition rules AND basis cases (the empty set for permutations/subsets, a single vertex for tree/graph, a triangle for polygon, the empty string); OUR OWN sum-formula induction 1 + 2 + … + 8 = 36 = 8 × 9 / 2.
4. CONTRADICTION (banked Skiena 1.6): assume the negation, derive consequences, exhibit one that is demonstrably false — Euclid's unbounded-primes argument; THE 30031 HONESTY (the engine's own lesson): for the six primes 2, 3, 5, 7, 11, 13, N = 30,030 and N + 1 = 30,031 leaves remainder 1 against every listed prime — but 30,031 = 59 × 509 is COMPOSITE, so the careful wording is 'a prime factor outside the list', never 'N + 1 is prime'.
5. THE COUNTEREXAMPLE CRAFT (banked Skiena 1.3.2): pretender algorithms are broken by SMALL decisive witnesses; OUR OWN grid-city map (depot T1(0,0), top row T2(8,0), T3(16,0), bottom row B1(4,3), B2(12,3), B3(20,3), Manhattan distances): the engine brute-forces all 120 tours — optimal 46 blocks (T1→T2→T3→B3→B2→B1→T1), nearest-neighbour 58 blocks (the five 7-block diagonals strand the van at B3, forcing the 23-block return).
6. Close: induction, invariants, contradiction, counterexamples — the four reasoning tools this book uses in every chapter. GATE lens: the invariant three-step discipline and Euclid's argument are repeat marks.

**Pinned witnesses you may print (all engine-verified in pins-alg1.txt section B):** the proof census; the witness array walk + 12/10 census; the invariant census; the induction census; the sum formula 36; Euclid + the 30031 lesson; the grid-city counterexample (46 vs 58, both tours as pinned).

**Quiz key (V-ALG12): [1, 0, 2, 4, 0]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE INVARIANT WALK — the six array states as a ladder with the sorted run growing; (2) THE GRID-CITY COUNTEREXAMPLE — the two-row map drawn with the optimal tour in green and the NN zigzag in orange, both costs labelled. SOLUTION figures (2-3): the induction ladder (basis + step for the sum formula); the 30031 panel (six primes, the remainders, the 59 × 509 factorisation); the proof anatomy diagram (statement → assumptions → chain → QED).

**Illustrations:** Illustration 1 the invariant walked; Illustration 2 the 30031 audited; Illustration 3 the counterexample drawn. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `alg12InvariantWalkSvg()`, `alg12ProofAnatomySvg()`; part-b: `alg12InductionLadderSvg()`, `alg12EuclidPanelSvg()`; part-c: `alg12CounterexampleMapSvg()`.

---
