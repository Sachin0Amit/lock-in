# SPEC seat 83 — 'Traversals as Structure Discipline' (part-ds83-a/b/c.ts, blocks83a/b/c)

**Lesson meta:** id ds-traversals-structure-discipline, number 8.3. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-representations-matrix-list.

**Arc:** (1) the walk question: which stations can the parcels inspector reach, and in what order; (2) THE BFS: the queue's discipline (ch.4's ring at work) — from Ambavane the order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; THE FRONTIER LEVELS: level 0 Ambavane, level 1 Bhorgiri/Cheladi/Fagane, level 2 Dhamane/Ekveera/Ghodegoan/Hadshi (the whole network within two hops); (3) THE DFS: the stack's discipline (the deepest first, ch.5's recursion at work) — from Ambavane the order Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane; (4) the order honesty: both walks visit all 8 — the same reachability, two disciplines; both O(V + E) — every station and every track touched once; (5) the discipline census (the traversals as structure discipline, not bookkeeping — BFS's frontier IS the level census, DFS's walk IS the recursion); close to the connectivity question (8.4). GATE lens: BFS/DFS order censuses.

**Quiz key (V-DS83): [2, 1, 0, 0, 3]**
**Pins:** C01-C06.
**Builders:** ds83BfsWalkSvg() (the BFS frontier levels drawn), ds83DfsWalkSvg() (the DFS walk drawn with the numbers), + ds83QueueLedgerSvg() (solution — the queue trace), ds83CompareSvg() (solution — the two orders side by side).
**Figures:** body: the BFS levels; the DFS walk. Solution: the queue trace; the comparison plate.
