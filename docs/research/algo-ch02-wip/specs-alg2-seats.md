# SPEC seat 2.1 — 'The RAM Model and What We Count' (part files part-alg21-a/b/c.ts, blocks21a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id alg-ram-model-counting, number 2.1. Sources: cs-alg-clrs3e-ch3 (the banked extract clrs3e-ch3-ref.txt — 3.1's honest prelude rides ch.2's opening in CLRS; the RAM census itself lives in CLRS ch.2's prelude — pin A carries it) + cs-alg-sedgewick4e-ch14 (the banked extract sedgewick4e-ch14-ref.txt).

**Arc (sections):**
1. Opening — ch.1 priced two hunts by hand (16 looks vs 5) and raced two laptops (10⁹ vs 10⁸ steps/s); this chapter turns those hand counts into a calculus. But a calculus needs a unit — what IS one step?
2. THE RAM CENSUS (pin A1): the random-access machine executes one instruction at a time, no concurrency; every instruction costs a constant time; the honest instruction set (arithmetic / data movement / control); the model is an abstraction priced for prediction, not a photograph of silicon.
3. THE HONESTY CAVEATS (pin A1): real machines charge division more than addition; memories are hierarchical (caches); compilers rewrite your code — and yet the model predicts: the caveats are named, not hidden.
4. WHAT WE COUNT (pin A2): running time = the number of primitive operations; input size depends on the problem (arrays by length, polynomials by degree, graphs by |V| and |E|); the best/average/worst trichotomy — worst as the usual contract (bounds by above for ANY input).
5. THE LINE-BY-LINE TABLE (pin A3): insertion sort priced on OUR OWN witness [47, 33, 91, 28, 55, 12] (n = 6): the worst case n(n−1)/2 = 15 comparisons + 15 moves; the best case 5 comparisons + 0 moves; OUR witness between at 12 + 10 (banked ch.1) — one table, three columns (worst/ours/best), the inner-loop sum derived.
6. THE COST MODEL (pin A4, Sedgewick's frame): count frequencies, not seconds — name the charged operation; the analysis discipline (count the frequent operations; the leading term is the story).
7. Close — the step is defined; the next seat names the classes. GATE/UGC-NET lens: the RAM assumptions and the trichotomy are direct-answer marks.

**Pinned witnesses you may print (all engine-verified in pins-alg2.txt section A):** the RAM census; what we count; the insertion-sort line table (15/15 worst, 5/0 best, 12/10 ours); the cost-model census.

**Quiz key (V-ALG21): [0, 0, 1, 3, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) THE RAM MACHINE STRIP — the instruction census as a labelled pipeline (arithmetic / data movement / control bands, one-instruction-at-a-time lane); (2) THE THREE-CASE LADDER — worst/ours/best as three rows of counted cells on the n = 6 witness. SOLUTION figures (2-3): the line-by-line cost table drawn (the inner-loop sum bracketed); the best-case already-sorted lane vs the worst-case reversed lane.

**Illustrations:** Illustration 1 the RAM census walked; Illustration 2 the three-case table priced. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `alg21RamCensusSvg()`, `alg21ThreeCaseLadderSvg()`; part-b: `alg21CostTableSvg()`; part-c: `alg21SortedLaneSvg()`.

---

# SPEC seat 2.2 — 'Asymptotic Notation: Big-Oh Honestly, Definitions Priced' (part files part-alg22-a/b/c.ts, blocks22a/b/c)

**Lesson meta:** id alg-asymptotic-notation-priced, number 2.2. Sources: cs-alg-clrs3e-ch3 (the banked extract clrs3e-ch3-ref.txt — 3.1) + cs-alg-sedgewick4e-ch14 (the order-of-growth classification frame).

**Arc (sections):**
1. Opening — the RAM model gives us steps; now the honest language for growth: why "about n² steps, eventually" needs THREE notations, not one.
2. O PRICED (pin B1): the set definition with the constants c and n₀; the upper-bound read; the exhibit 2n² + 3n + 1 = O(n²) with c = 4, n₀ = 4 (the naive n₀ = 1 FAILS at n = 1 — the honest exhibit teaches the constants are part of the proof).
3. Ω PRICED (pin B2): the lower-bound mirror; and Θ PRICED (pin B3): the sandwich c₁g ≤ f ≤ c₂g; the theorem f = Θ(g) iff f = O(g) AND f = Ω(g).
4. OUR OWN EXHIBIT (pin B6): f(n) = ½n² − 3n ∈ Θ(n²) with c₁ = ¼, c₂ = ½, n₀ = 22 — the engine holds the sandwich for EVERY n ≥ 22; the −3n is why c₂ must sit exactly at ½.
5. THE DUALITY THEOREM (pin B5, CLRS thm 3.1): f = O(g) iff g = Ω(f) — the mirror used when one direction is easier to see.
6. THE ABUSE OF NOTATION (pin B5/B7): f = O(g) is a one-way equality over a SET; the honest full form "f ∈ O(g)"; why the convention survives; the property census (transitivity, reflexivity; Θ an equivalence; transpose symmetry).
7. THE EXAM CENSUS (pin B8): the three-line answer (upper/lower/tight) + the classic trap: "O(f)" is not the tight bound; only Θ pins.
8. Close — the language is honest; the next seat fills the table of classes. GATE/UGC-NET/Cambridge lens: definition matching and bound identification are repeat marks.

**Pinned witnesses (pins-alg2.txt section B):** all six definition/property pins + both exhibits with their exact constants.

**Quiz key (V-ALG22): [0, 1, 1, 3, 2]** — the correct option INDEXES.

**Figure plan:** body: (1) THE SANDWICH — one n-axis with f squeezed between c₁g and c₂g past n₀ (the ½n² − 3n exhibit, the constants labelled); (2) THE THREE BANDS — O/Ω/Θ as three labelled regions over the same pair of curves. SOLUTION figures (2-3): the exhibit-2 sandwich (2n² + 3n + 1 with c = 4, n₀ = 4 marked where the naive bound fails); the duality mirror diagram.

**Illustrations:** Illustration 1 the sandwich priced; Illustration 2 the bands read. Word floor 7,300.

**Builder-name registry:** part-a: `alg22SandwichSvg()`, `alg22ThreeBandsSvg()`; part-b: `alg22ExhibitTwoSvg()`; part-c: `alg22DualityMirrorSvg()`.

---

# SPEC seat 2.3 — 'Growth Rates: the Census Table' (part files part-alg23-a/b/c.ts, blocks23a/b/c)

**Lesson meta:** id alg-growth-rates-census, number 2.3. Sources: cs-alg-clrs3e-ch3 (3.2 'Standard notations and common functions') + cs-alg-sedgewick4e-ch14 (the order-of-growth classification) + the banked Skiena estimation craft (via pins C).

**Arc (sections):**
1. Opening — the classes need a census: from constant to factorial, one table, every cell computed.
2. THE CENSUS TABLE (pin C1/C2): the six families at n = 10 … 10⁶ — the lg row [3, 7, 10, 13, 17, 20] and the n lg n row [33, 664, 9,966, 132,877, 1,660,964, 19,931,569] quoted digit for digit (rounded); sqrt(n) between; the exponential/factorial columns leave the table early.
3. THE DOUBLING CENSUS (pin C3/C4): double n — lg +1; n ×2; n lg n ×2.2 at n = 2¹⁰; n² ×4; n³ ×8; 2ⁿ squared — the practitioner's field test (the 22,528/10,240 = 2.2 pin).
4. THE ONE-SECOND CENSUS (pin C5): at 10⁸ ops/s — linear n = 100,000,000; n lg n ≈ 4.5 million; quadratic 10,000; cubic 464 (464³ = 99,897,344 ≤ 10⁸ < 465³) — the estimation craft as an exam skill.
5. THE TECHNOLOGY REVISIT (pin C6): the ch.1 two-laptop gap priced exactly — 10¹² / 19,931,569 = 50,171.7× — "fifty thousand times" now carries its arithmetic.
6. THE MONOTONICITY CENSUS (pin C7): why "for all n ≥ n₀" works at all — the families are eventually monotone.
7. Close — the census in hand; the next seat owns its slowest-growing star. GATE lens: growth-order identification and the census rows are direct marks.

**Pinned witnesses (pins-alg2.txt section C):** the seven census pins with every row and constant.

**Quiz key (V-ALG23): [0, 1, 3, 4, 0]** — the correct option INDEXES.

**Figure plan:** body: (1) THE CENSUS TABLE drawn — the six families as columns of counted cells (the log row and n lg n row labelled with the pinned digits); (2) THE DOUBLING PANEL — one input axis, the work multiplied under doubling per family. SOLUTION figures (2-3): the one-second census as four labelled capacity bars (100,000,000 / 4.5M / 10,000 / 464); the census cross-over strip (where n lg n passes n² never — and 2ⁿ passes n³ at n = 16, engine: 2¹⁶ = 65,536 vs 16³ = 4,096 — wait, 2ⁿ passes n³ EARLIER: at n = 10, 2¹⁰ = 1,024 < 1,000?? — pin it honestly in the figure text from the engine: 2¹⁰ = 1,024 ≈ 10³ vs 10³ = 1,000 — the crossover sits near n = 10; draw n = 16 as the decisive panel where 65,536 dwarfs 4,096).

**Illustrations:** Illustration 1 the census read row by row; Illustration 2 the one-second census priced. Word floor 7,300.

**Builder-name registry:** part-a: `alg23CensusTableSvg()`, `alg23DoublingPanelSvg()`; part-b: `alg23OneSecondSvg()`; part-c: `alg23CrossoverStripSvg()`.

---

# SPEC seat 2.4 — 'Logarithms: the Slow Miracle' (part files part-alg24-a/b/c.ts, blocks24a/b/c)

**Lesson meta:** id alg-logarithms-slow-miracle, number 2.4. Sources: cs-alg-clrs3e-ch3 (3.2 'Logarithms' + 'Exponentials' + the iterated-log honesty) + cs-alg-sedgewick4e-ch14 (the log-growth frame).

**Arc (sections):**
1. Opening — the census's most surprising row: the slowest-growing useful function in computing; why halving methods all pay the same tiny price.
2. THE THREE LAWS (pin D1): powers out front; products to sums; quotients to differences; the base-change identity — each priced on worked numbers (lg 1000 = 9.9658…, the honest 10 after rounding).
3. THE BASE-IRRELEVANCE LAW (pin D2): log_b(n) = lg(n)/lg(b) — a constant factor; inside Θ the base is invisible; the house conventions lg/ln/log.
4. THE HANDY CONVERSION AND ITS HONESTY (pin D3): 2¹⁰ ≈ 10³ so lg(n) ≈ 3·log₁₀(n): lg(10⁹) ≈ 27 vs the true 29.90 — the estimate is a field tool, the exact value is the pin.
5. THE HALVING CENSUS (pin D5): floor(lg n) + 1 — 16 → 5 (banked ch.1), 1,000 → 10, 10⁶ → 20, 10⁹ → 30 looks; the slow miracle: doubling the shelf adds ONE look (20 → 21 from a million to two million; 30 → 31 from a billion to two billion).
6. THE FLOOR/CEILING CENSUS (pin D8): why the halving count uses the floor plus one — an integral number of looks must cover the real-valued bound; the worked pairs (⌊2.7⌋ = 2, ⌈2.1⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.1⌉ = −2) and the non-commutativity trap.
7. THE EXPONENTIAL ASYMMETRY (pin D6/D7): every polynomial is O(aⁿ) for a > 1; but lg(n!) = Θ(n lg n) — lg(10!) = 21.79, lg(100!) = 524.76, lg(1,000!) = 8,529.4 vs n lg n at 33.22 / 664.39 / 9,965.8 (the ratios 0.656 / 0.79 / 0.856 climbing to 1 — Stirling's honesty); the mod tie-in on the banked 30,031 = 59 × 509.
8. Close — the doorstep: ch.3's divide-and-conquer rides exactly these classes (the recurrence tree is this census in motion). GATE lens: log properties and the halving count are repeat marks.

**Pinned witnesses (pins-alg2.txt section D):** the eight log/exponential pins with every constant and the three lg(n!) ratios.

**Quiz key (V-ALG24): [0, 2, 1, 3, 1]** — the correct option INDEXES.

**Figure plan:** body: (1) THE THREE LAWS STRIP — three small panels (product→sum, quotient→difference, power→multiplier) with worked numbers; (2) THE HALVING LADDER REVISITED — the 10⁹ shelf walked to 30 looks with the doubling arrow adding ONE rung. SOLUTION figures (2-3): the base-change ladder (lg / ln / log₁₀ of the same n as three bars — same Θ, constant offsets); the lg(n!) vs n lg n climb (the three ratio points labelled).

**Illustrations:** Illustration 1 the three laws priced; Illustration 2 the billion-title shelf walked. Word floor 7,300.

**Builder-name registry:** part-a: `alg24ThreeLawsSvg()`, `alg24BillionShelfSvg()`; part-b: `alg24BaseChangeSvg()`; part-c: `alg24FactorialLogSvg()`.
