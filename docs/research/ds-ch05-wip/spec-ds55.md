# SPEC seat 55 — 'The Threaded Binary Tree, Named' (part-ds55-a/b/c.ts, blocks55a/b/c)

**Lesson meta:** id ds-threaded-binary-tree, number 5.5. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-avl-balance-problem.

**Arc:** (1) the wasted-pointer census: a binary tree of n nodes carries n + 1 null links — the balanced 15-node tree's 16 nulls named; (2) THE THREAD IDEA: the null right link → the inorder successor, the null left → the predecessor (the 16 nulls become 16 threads); (3) THE STACKLESS WALK: the inorder traversal rides threads with no stack, no recursion — the successor always one hop away (the recursion's cost replaced by the threads' memory); (4) the tag census (child-or-thread per link — 2 bits per node in the classic encoding; the representation cost named honestly); (5) the CUET/UGC register (the 2026-11-15 audit's own routing — threaded trees are a named exam family). GATE lens.

**Quiz key (V-DS55): [3, 2, 4, 3, 1]**
**Pins:** E01-E05.
**Builders:** ds55NullCensusSvg(), ds55ThreadWalkSvg(), + ds55SuccessorHopSvg() (solution), ds55TagPlateSvg() (solution).
