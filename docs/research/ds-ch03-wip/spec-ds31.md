# SPEC seat 31 — 'The Linked Idea' (part files part-ds31-a/b/c.ts, blocks31a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-the-linked-idea, number 3.1. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisites: ds-arrays-contiguous-contract, ds-strings-as-structures.

**Arc (sections):**
1. Opening — the fixed-capacity door opened: ch.2's coach could not grow mid-journey and charged 67 shifts for one insertion; the coupling answers: each coach carries its berths (the data) and one coupling (the next) — the 8-coach rake IS a singly linked list; the engine owns the first coupling (the head); the guard van's back coupling is null.
2. THE INSERT WITNESS: coupling a new coach X between C3 and C4 costs two re-couplings (C3 → X, X → C4) — the walk on a 5-coach rake (C1 C2 C3 X C4 C5: the other coaches NEVER moved); the delete witness: uncoupling X re-directs one link (C3 → C4); the ch.2 contrast recited (67 shifts vs two links).
3. THE ACCESS HONESTY: reaching coach 5 walks 4 couplings from the engine (C1 → C2 → C3 → C4 → C5); the array reached berth 37 in one stride — access O(n) against O(1); the search census (searching Ck from the head walks k couplings; the binary search CANNOT ride a linked list — no mid to jump to, the honest cost of losing the arithmetic).
4. THE COST TABLE'S SECOND COLUMN: linked access O(n), insert-at-known-node O(1), delete-known-node O(1) — beside the array's column (access O(1), insert O(n)); the trade named: the coupling buys the cheap insert and charges the walk.
5. The null-coupling census (8 links: 7 live + the van's null; doubly 16: 14 + 2); the empty-rake law (the head pointing at null — the empty list is one pointer, not nothing). GATE S4 lens. Close forward — the craft (3.2).

**Pinned witnesses (pins-ds3.txt PIN A01-A08):** the insert walk C1 C2 C3 X C4 C5; the delete walk; 4 hops to C5; the null census 8 = 7 + 1 and 16 = 14 + 2; the empty list as one pointer.

**Quiz key (V-DS31): [0, 3, 1, 4, 3]**

**Figure plan:** body: (1) THE COUPLED RAKE — the 8 coaches as nodes with (data | next) cells, the engine as the head, the van's null coupling marked; (2) THE INSERT WITNESS — X coupled between C3 and C4 with exactly two link re-directions drawn, against the array's 67-shift ripple ghosted beside it. SOLUTION figures: the cost-table plate (the two columns side by side); the access walk (the 4 hops to C5 drawn as coupling arrows).

**Illustrations:** Illustration 1 walk the insert; Illustration 2 walk the access. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds31CoupledRakeSvg()`; part-b: `ds31InsertWitnessSvg()`; part-c: `ds31CostColumnsSvg()` (solution) and `ds31AccessWalkSvg()` (solution).
