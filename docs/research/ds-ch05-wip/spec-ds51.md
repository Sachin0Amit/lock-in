# SPEC seat 51 — 'The Tree Idea and the Traversal Census' (part-ds51-a/b/c.ts, blocks51a/b/c)

**Lesson meta:** id ds-tree-idea-traversal-census, number 5.1. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-unit-4-completion-review.

**Arc:** (1) the branching idea: a node may own many children — the zone hierarchy (root HQ, zones West/East/North, the 8 stations = 12 nodes, 11 edges — THE TREE LAW n−1, no cycles, one parent each; the ch.8 graph doorstep named); (2) the vocabulary census (root/parent/child/leaf/sibling/depth/height — the zone tree's height 2, stations at depth 2); (3) THE TRAVERSALS: preorder (HQ, West, Ambavane, Bhorgiri, Cheladi, East, Dhamane, Ekveera, North, Fagane, Ghodegoan, Hadshi), postorder (stations first, HQ last — pinned), LEVEL ORDER (breadth first, the ch.4 queue at work — pinned); (4) the inorder honesty (a binary-tree census — arrives with 5.2); the recursive census (a tree = a node + subtrees; the preorder IS the recursion read aloud); (5) close — binary trees (5.2). GATE lens: traversal traces.

**Quiz key (V-DS51): [0, 0, 2, 4, 3]**
**Pins:** A01-A09 (the three traversal sequences engine-pinned).
**Builders:** ds51ZoneTreeSvg(), ds51TraversalLadderSvg(), + ds51HeightDepthSvg() (solution), ds51RecursionSvg() (solution).
**Figures:** body: the zone tree drawn; the traversal ladder (three sequences side by side). Solution: the height/depth plate; the recursion walk.
