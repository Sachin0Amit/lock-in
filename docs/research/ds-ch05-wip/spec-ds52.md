# SPEC seat 52 — 'Binary Trees and Their Properties' (part-ds52-a/b/c.ts, blocks52a/b/c)

**Lesson meta:** id ds-binary-trees-properties, number 5.2. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-tree-idea-traversal-census.

**Arc:** (1) the binary constraint: at most 2 children (left/right, ordered); the level census (level i ≤ 2^i: 1/2/4/8); (2) THE PERFECT TREE: height 3 holds 2⁴ − 1 = 15 nodes (exactly the roster: 1+2+4+8); the height law (n nodes → height ≥ ⌈log₂(n+1)⌉ − 1: 15 nodes force 3; the 8 stations force 3); (3) the leaf census (≤ 2^h leaves at height h; the perfect 15-node tree's 8 leaves); the full/complete census (the complete tree's shape = the array representation's shape); (4) THE ARRAY REPRESENTATION: parent ⌊i/2⌋, children 2i/2i+1 (node 4's children 8 and 9 — ch.6's heap doorstep named); (5) the skew witness (a chain of n nodes has height n−1 — the linked list in disguise, the balance problem's seed); the binary traversals pre/in/post (the same recursion, the visit moved). GATE lens.

**Quiz key (V-DS52): [0, 3, 1, 4, 1]**
**Pins:** B01-B10.
**Builders:** ds52PerfectTreeSvg(), ds52ArrayMapSvg(), + ds52LevelCensusSvg() (solution), ds52SkewWitnessSvg() (solution).
