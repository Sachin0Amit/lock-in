# SPEC seat 62 — 'Sift Up, Sift Down, Build-Heap' (part-ds62-a/b/c.ts, blocks62a/b/c)

**Lesson meta:** id ds-sift-up-down-build-heap, number 6.2. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-heap-property-array-encoding.

**Arc:** (1) THE SIFT-UP WITNESS: Kiran 91 (the medical emergency booking the 11:40) joins at index 11 and rides exactly 2 swaps up — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — stopping under Indrayani 96; the heap reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]; (2) THE EXTRACT-MAX WITNESS: serving the root Indrayani 96 moves the last passenger Jayant 26 to index 1 and sifts down exactly 2 swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — landing [91, 87, 74, 65, 26, 53, 19, 31, 42, 8]: the pre-insert shape with Kiran at the root where Indrayani stood; (3) THE BUILD-HEAP WITNESS: the scrambled arrival order heapified bottom-up (i = ⌊10/2⌋ = 5 down to 1) costs exactly 7 swaps and lands [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]; the honest O(n) bound (Σ ⌈n/2^(k+1)⌉ · O(k)) against the naive one-by-one insert's 8 swaps on the same list (the gap grows with n); (4) the heapsort hand-off (the sorting families live in the Algorithms book — cross-referenced, never duplicated); (5) the swap ledgers as tables; the pseudocode as algorithm blocks. GATE lens: heapify traces (the swap walk after one insert or one extract).

**Quiz key (V-DS62): [1, 0, 0, 2, 3]**
**Pins:** B01-B07 (the engine's own heap simulator: swap counts, landing indices, both arrays named).
**Builders:** ds62SiftUpSvg() (Kiran's two hops drawn on the tree), ds62BuildLedgerSvg() (the i = 5..1 bottom-up plate with the swap counts per step), + ds62ExtractSvg() (solution), ds62NaiveVsBottomSvg() (solution).
**Figures:** body: the sift-up walk; the build ledger. Solution: the extract walk; the naive-vs-bottom-up census.
