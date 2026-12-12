# SPEC seat 73 — 'The Load-Factor Arithmetic and Rehashing' (part-ds73-a/b/c.ts, blocks73a/b/c)

**Lesson meta:** id ds-load-factor-arithmetic-rehashing, number 7.3. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-collision-resolution-chaining-probing.

**Arc:** (1) THE LOAD FACTOR: α = n/m — the thirty-one-slot table holds 15 keys at α = 15/31 ≈ 0.48 (the honest half-full register); (2) THE PROBE-COST FORMULA: open addressing's unsuccessful search costs at most 1/(1 − α) ≈ 1.94 at α = 0.48 — the witnesses ride the bound (linear 2.0 with its clustering, double 1.53); (3) the chaining formula: the successful search costs 1 + α — 3.14 on the seven-slot table, 1.48 on the grown table; (4) REHASHING: the table grown 7 → 31, every key re-seated by the same division hash (the O(n) census — 15 re-seats, once) — the load factor falls 2.14 → 0.48; the honest census: 10 of 31 slots used, 6 lone keys, 4 colliding slots, the longest direct-hash chain still 3 (slot 25) — the birthday honesty again: the guarantees are on average, not per slot; (5) the growth law: the amortized honesty — the O(n) rehash charged across the inserts that caused it keeps every insert O(1) on average (the doubling ladder named, the arithmetic light); close to the review. GATE lens: the α arithmetic.

**Quiz key (V-DS73): [2, 0, 3, 0, 4]**
**Pins:** C01-C06.
**Builders:** ds73LoadFactorSvg() (the α plate — the half-full table), ds73RehashSvg() (the 7 → 31 growth with every key re-seated), + ds73CostFormulaSvg() (solution — the 1/(1−α) curve with the two witnesses marked), ds73DoublingLadderSvg() (solution).
**Figures:** body: the load-factor plate; the rehash walk. Solution: the cost curve; the doubling ladder.
