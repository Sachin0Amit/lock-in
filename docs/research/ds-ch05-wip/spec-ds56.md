# SPEC seat 56 — 'External Balance: B, B+ and B* Trees' (part-ds56-a/b/c.ts, blocks56a/b/c)

**Lesson meta:** id ds-external-balance-b-trees, number 5.6. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-threaded-binary-tree.

**Arc:** (1) the disk demand: memory trees ride pointers, disk reads BLOCKS — the reservation archive's 1,000,000 bookings: a binary tree's height ⌈log₂ 1,000,001⌉ ≈ 20 disk reads against a 100-way B-tree's height 3 (100³ = 1,000,000 — the 3-probe archive); (2) THE B-TREE CENSUS (CLRS 18): minimum degree t ≥ 2; every node t−1..2t−1 keys, t..2t children (t = 2: the 2-3-4 tree); the height law ⌈log_t((n+1)/2)⌉; (3) the B+ variant (all data in the leaves, the internals pure index, the leaf chain for range walks — the fare archive's between-dates query walks the chain once); (4) the B* variant (nodes ≥ 2/3 full — shallower trees, the census named); (5) THE DBMS HAND-OFF: the disk-scale structures are the DBMS book's subject (cross-referenced, never duplicated — the shelf's no-duplication contract). GATE lens: B-tree order/height arithmetic.

**Quiz key (V-DS56): [4, 2, 3, 1, 1]**
**Pins:** F01-F07.
**Builders:** ds56ArchiveFanoutSvg(), ds56BTreeCensusSvg(), + ds56BPlusChainSvg() (solution), ds56HeightLawSvg() (solution).
