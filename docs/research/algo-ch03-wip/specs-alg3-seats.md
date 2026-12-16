# SPEC seat 3.1 — 'The Divide Idea and Its Checklist' (part files part-alg31-a/b/c.ts, blocks31a/b/c)

**Lesson meta:** id alg-divide-idea-checklist, number 3.1. Sources: cs-alg-clrs3e-ch4 (the banked extract clrs3e-ch4-ref.txt — ch.4's opening) + cs-alg-clrs3e-ch3 (the ch.2 census rides).

**Arc (sections):**
1. Opening — ch.2 priced methods by their growth classes; this chapter prices the FAMILY that builds them: the recursive split. The mergesort archetype recited from CLRS 2.3.1's frame (banked in the extract's opening).
2. THE THREE-STEP CENSUS (pin A): divide into smaller instances of the same problem; conquer recursively (directly when small); combine into the original's answer — the recurrence frame $T(n) = aT(n/b) + f(n)$ names the three costs.
3. THE ARCHETYPE PRICED EXACTLY (pin A): mergesort $T(n) = 2T(n/2) + n$ with $T(1) = 1$: T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80 — and the level-sum audit at n = 16: four internal levels each summing 16 (16, 2×8, 4×4, 8×2) + 16 unit leaves = 64 + 16 = 80 = n·lg n + n exactly.
4. THE CHECKLIST (pin A): divide wins when the subproblems are smaller instances of the SAME problem (self-similarity), independent (no shared work to double-charge), and the combine is cheap — priced against the naive alternative.
5. THE LEVEL COUNT RIDES THE HALVING CENSUS: the tree's depth is ⌊lg n⌋ + 1 levels (banked ch.2's quartet) — the divide chapter IS the logarithm's chapter made structural.
6. Close — the frame priced; the next seat solves the frame three ways. GATE lens: the three-step census and the recurrence frame are direct marks.

**Pinned witnesses:** the three-step census; the mergesort quartet 4/12/32/80 with the level audit 64+16; the checklist census; the level count.

**Quiz key (V-ALG31): [0, 2, 0, 3, 1].**

**Figure plan:** body: (1) THE THREE-STEP FUNNEL — the problem halving down the levels with the combine arrows returning; (2) THE MERGESORT TREE AT n = 16 — the level sums 16/16/16/16 + 16 leaves priced. SOLUTION figures (2-3): the level-sum ladder drawn (each row a level, the total 80 bracketed); the checklist card (self-similarity / independence / cheap combine).

**Illustrations:** Illustration 1 the three steps walked on a 16-key register; Illustration 2 the tree priced. Word floor 7,300.

**Builder-name registry:** part-a: `alg31ThreeStepFunnelSvg()`, `alg31MergesortTreeSvg()`; part-c: `alg31LevelSumLadderSvg()`.

---

# SPEC seat 3.2 — 'Recurrences: Substitution, Tree, Master' (part-alg32-a/b/c.ts, blocks32a/b/c)

**Lesson meta:** id alg-recurrences-three-methods, number 3.2. Sources: cs-alg-clrs3e-ch4 (4.3 the substitution method, 4.4 the recursion-tree method, 4.5 the master method — all in the banked extract).

**Arc (sections):**
1. Opening — the frame $T(n) = aT(n/b) + f(n)$ is a promise, not an answer; three instruments turn it into a Θ class.
2. SUBSTITUTION (pin B): the guess $T(n) \le c\,n\lg n$ closes because $2c(n/2)\lg(n/2) + n = c\,n\lg n - cn + n \le c\,n\lg n$ exactly when $c \ge 1$; the base needs the honest witness c = 2; the strengthened-guess trap (subtract $dn$) when the first guess misses.
3. THE RECURSION TREE (pin B): the 2T(n/2)+n tree as a level-sum ledger (banked 80 at n = 16) — and the CONTRAST tree 4T(n/2)+n: internal sums 16+32+64+128 = 240, leaves 256·1 = 256, total 496 — the leaves dominate, the Θ(n²) verdict (n^lg 4 = n²).
4. THE MASTER METHOD (pin B): the three cases of CLRS thm 4.1 stated; the four verdicts priced: 2T(n/2)+n → Θ(n lg n) (case 2); 2T(n/2)+1 → Θ(n) (case 1); 4T(n/2)+n → Θ(n²) (case 1, the tree audit above); 7T(n/2)+n² → Θ(n^lg 7) (case 1) — Strassen's exponent lg 7 = 2.807355.
5. THE CASE LAW'S HONESTY: why three cases (the compare of f(n) against the watershed n^lg a); the regularity condition; the boundary Θ(n^lg a · lg n) as case 2's ridge.
6. Close — three instruments, one verdict each; the next seat prices the minimal recurrence. GATE lens: the master method and the tree are repeat marks with direct answers.

**Pinned witnesses:** the substitution proof with c = 2; the 496 tree audit (240 + 256); the four master verdicts; lg 7 = 2.807355.

**Quiz key (V-ALG32): [1, 0, 4, 3, 1].**

**Figure plan:** body: (1) THE TREE LEDGER — the 4T(n/2)+n tree with the level sums and the leaf bank priced (240 + 256 = 496); (2) THE THREE CASES PANEL — the watershed n^lg a with f below/on/above. SOLUTION figures (2-3): the substitution ladder (the induction steps closing at c = 2); the mergesort tree's level-sum ladder (the 80 audit from seat 3.1 reused as a solution figure is NOT allowed — draw fresh).

**Illustrations:** Illustration 1 the tree ledger read; Illustration 2 the case law applied. Word floor 7,300.

**Builder-name registry:** part-a: `alg32TreeLedgerSvg()`, `alg32ThreeCasesSvg()`; part-c: `alg32SubstitutionLadderSvg()`.

---

# SPEC seat 3.3 — 'Binary Search: the Minimal Case' (part-alg33-a/b/c.ts, blocks33a/b/c)

**Lesson meta:** id alg-binary-search-minimal, number 3.3. Sources: cs-alg-clrs3e-ch4 (the recurrence frame) + the banked ch.2 halving census.

**Arc (sections):**
1. Opening — the minimal divide-and-conquer: ONE subproblem, the constant combine (discard half); the halving hunt of ch.1-2 becomes a recurrence.
2. THE MINIMAL RECURRENCE (pin C): T(n) = T(n/2) + 1, T(1) = 1 — the master method: n^lg 1 = 1, f = Θ(1) = Θ(n^lg a), case 2 → Θ(lg n); the halving quartet quoted (16 → 5, 1,000 → 10, 10⁶ → 20, 10⁹ → 30 — banked).
3. THE WALKS PINNED (pin C): on OUR register [12, 28, 33, 47, 55, 91] hunting 91, 28, 47 takes 3 looks; hunting 12 takes 2; the absent key 50 takes exactly 3 — every walk shares the first look at index 2 (33), the register's middle.
4. THE INVARIANT (pin C): if the key is present it lies in the live range [lo, hi] — initialization (the full range), maintenance (the discard is lawful only because the register is sorted), termination (the range empties or the key is found).
5. THE DECISION-TREE HONESTY: n sorted keys → n+1 outcomes → tree height ≥ lg(n+1) — binary search within one look of the floor.
6. Close — the minimal case priced; the next seat's census runs the full three-step frame on real problems. GATE lens: binary search recurrences and invariants are repeat marks.

**Pinned witnesses:** the Θ(lg n) verdict; the four walk prices (3/3/3/2 + the absent 3); the invariant census; the lg(n+1) floor.

**Quiz key (V-ALG33): [2, 4, 1, 0, 2].**

**Figure plan:** body: (1) THE LIVE-RANGE LADDER — hunting 47 as the range halves 6 → 3 → 1 with the looks marked; (2) THE DECISION TREE — the register's seven outcomes as a height-3 tree. SOLUTION figures (2-3): the absent-key walk (hunting 50, the range emptying); the lg(n+1) bound panel (the 6-key register against the floor).

**Illustrations:** Illustration 1 the live-range walk; Illustration 2 the decision tree read. Word floor 7,300.

**Builder-name registry:** part-a: `alg33LiveRangeSvg()`, `alg33DecisionTreeSvg()`; part-c: `alg33AbsentKeySvg()`.

---

# SPEC seat 3.4 — 'The Census: Subarray, Strassen, Closest Pair' (part-alg34-a/b/c.ts, blocks34a/b/c)

**Lesson meta:** id alg-dc-census-flagships, number 3.4. Sources: cs-alg-clrs3e-ch4 (4.1 the maximum-subarray, 4.2 Strassen) + cs-alg-clrs3e-ch34 (33.4 the closest pair — the banked clrs3e-ch34-ref.txt).

**Arc (sections):**
1. Opening — three flagships price the frame on real problems: a sum, a product, a distance.
2. THE MAXIMUM SUBARRAY (pin D): OUR register [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5] — the best window sums 10 over days 5-13 (1-indexed; [6, -1, 2, -3, 5, -4, 3, -6, 8]); the brute force O(n²) against the divide T(n) = 2T(n/2) + Θ(n) = Θ(n lg n) — the crossing-window census (wholly left / wholly right / crossing).
3. STRASSEN (pin D): OUR matrices A = [[3,1],[2,4]], B = [[5,2],[1,6]] — the classical C = [[16,12],[14,28]] at 8 mults + 4 adds; the seven products M1..M7 = 77, 30, −12, −16, 24, −7, −21 reproduce it (16 = 77−16−24−21, 12 = −12+24, 14 = 30−16, 28 = 77−30−12−7) at 7 mults + 18 adds; recursively T(n) = 7T(n/2) + Θ(n²) = Θ(n^lg 7).
4. THE EXPONENT MARGIN: at n = 2¹⁰: 7¹⁰ = 282,475,249 vs 8¹⁰ = 1,073,741,824 — the factor 3.801, growing without limit; lg 7 = 2.807355 against the classical n³.
5. THE CLOSEST PAIR (pin D): OUR 8 points — the closest pair (2,3)-(3,4) at √2 = 1.4142, the second 3.6056; the divide census (sort by x, split at the median, δ = min of halves, the δ/2-strip with the 7-point window) — T(n) = 2T(n/2) + Θ(n) = Θ(n lg n).
6. Close — the census read: three problems, one frame, one instrument (the master method) pricing them all. GATE lens: the maximum-subarray and the master verdicts are repeat marks.

**Pinned witnesses:** the subarray census (sum 10, days 5-13); Strassen's seven products and the classical C; the 3.801 margin; the closest pair at √2 with the second at 3.6056.

**Quiz key (V-ALG34): [3, 2, 4, 1, 3].**

**Figure plan:** body: (1) THE DELTA REGISTER — the 16-day net-checkout line with the best window shaded (days 5-13); (2) THE STRASSEN PANEL — the 2×2 matrices with the seven products as a ledger. SOLUTION figures (2-3): the crossing-window diagram (the three-case census); the δ-strip panel (the 8 points, the strip, the 7-point window).

**Illustrations:** Illustration 1 the subarray window priced; Illustration 2 the seven products reproduced. Word floor 7,300.

**Builder-name registry:** part-a: `alg34DeltaRegisterSvg()`, `alg34StrassenPanelSvg()`; part-c: `alg34DeltaStripSvg()`.
