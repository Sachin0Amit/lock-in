# SPEC seat 72 — 'Collision Resolution: Chaining versus Probing' (part-ds72-a/b/c.ts, blocks72a/b/c)

**Lesson meta:** id ds-collision-resolution-chaining-probing, number 7.2. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-hash-functions-direct-address.

**Arc:** (1) SEPARATE CHAINING on the seven-slot table: every slot owns a linked chain (7.1's census) — the worst search walks the longest chain of 3; the average 1 + α with α = 15/7 ≈ 2.14 (the over-full census named honestly — chaining tolerates α > 1); (2) THE OPEN-ADDRESSING REFUSAL: the 15 keys into 7 slots — the table fills at the seventh insert and the eighth probes forever: open addressing demands α < 1 — the refusal witnessed; (3) LINEAR PROBING on m = 31: the probe census Anaya 1, Bhaskar 1, Chinmay 2, Divya 1, Esha 1, Farid 1, Gauri 2, Harsh 2, Indrayani 3, Jayant 2, Kiran 2, Lalita 3, Mandar 2, Niraja 2, Omkar 5 — the average 2.0; (4) THE PRIMARY CLUSTER: the longest run of consecutive occupied cells is 6 — the clustering disease named (Omkar's 5-probe walk is the cluster's bill); QUADRATIC PROBING named honestly (the second clustering); (5) DOUBLE HASHING on the same m = 31, the same keys: the census Anaya 1, Bhaskar 1, Chinmay 3, Divya 1, Esha 1, Farid 1, Gauri 3, Harsh 3, Indrayani 2, Jayant 2, Kiran 1, Lalita 1, Mandar 1, Niraja 1, Omkar 1 — the average 1.53; the comparison census on one plate. GATE lens: probe-sequence traces.

**Quiz key (V-DS72): [1, 2, 0, 4, 0]**
**Pins:** B01-B08 (the engine's own probe simulators).
**Builders:** ds72ChainingSvg() (the seven-slot table with the chains drawn as linked lists), ds72ProbeLedgerSvg() (the m = 31 probe ledger — linear against double, hop by hop), + ds72ClusterSvg() (solution — the 6-cluster drawn), ds72RefusalSvg() (solution — the eighth key probing forever).
**Figures:** body: the chaining table; the probe ledger. Solution: the primary cluster; the refusal.
