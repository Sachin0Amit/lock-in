# SPEC seat 54 — 'The Balance Problem: AVL' (part-ds54-a/b/c.ts, blocks54a/b/c)

**Lesson meta:** id ds-avl-balance-problem, number 5.4. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-bst-search-as-structure.

**Arc:** (1) the balance problem recited (the degenerate spine = the linked list); the BF census (height(left) − height(right), legal −1/0/+1); (2) THE ROTATION WITNESS: inserting 41207 → 43952 → 46546 builds a right spine (root BF −2); THE RR ROTATION: the left rotation promotes 43952 (height 1, every BF 0 — three nodes, two links re-directed, one head change); (3) the four cases (LL/RR/LR/RL — read from the two steps of imbalance); (4) the AVL law: |BF| ≤ 1 at every node → the height stays within 1.44·log₂(n+2) (the bound named, the proof not needed); the sorted 15-key spine in an AVL tree keeps the height at 4; every rotation O(1) — pointer craft again; (5) the red-black hand-off (the exam's other balanced tree lives in the Algorithms book — cross-referenced). GATE lens: rotation identification.

**Quiz key (V-DS54): [2, 3, 0, 0, 1]**
**Pins:** D01-D08.
**Builders:** ds54RotationWitnessSvg(), ds54FourCasesSvg(), + ds54BfPlateSvg() (solution), ds54AvlBoundSvg() (solution).
