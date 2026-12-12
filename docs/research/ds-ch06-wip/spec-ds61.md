# SPEC seat 61 — 'The Heap Property and Array Encoding' (part-ds61-a/b/c.ts, blocks61a/b/c)

**Lesson meta:** id ds-heap-property-array-encoding, number 6.1. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-unit-5-completion-review.

**Arc:** (1) the debt recited: ch.4's priority waitlist scanned all n candidates per serve — the O(n) walk named then as this chapter's promise; the heap answers; (2) the monsoon waitlist census (10 passengers, priorities 42/87/19/65/8/53/74/31/96/26 in arrival order; higher = more urgent; Indrayani 96 the medical emergency); (3) THE HEAP PROPERTY (max form): every node ≥ its children — the root holds the most urgent; the min form mirrors; (4) THE ARRAY ENCODING (ch.5's B07 kept): the complete tree lives in an array — parent ⌊i/2⌋, children 2i/2i+1 (node 4's children 8 and 9; node 9's parent 4; node 5's parent 2); the leaf band ⌊n/2⌋+1..n (indices 6..10 hold the five leaves, 1..5 the internal nodes); the height law ⌊log₂ 10⌋ = 3; the level census (levels 0-2 full = 7 nodes, level 3 holds 3, left to right); (5) the root found in one read — O(1); close to the sift discipline (6.2). GATE lens: parent/children arithmetic and heap-property checks on drawn arrays.

**Quiz key (V-DS61): [0, 0, 1, 2, 4]**
**Pins:** A01-A08.
**Builders:** ds61WaitlistSvg() (the arrival array drawn as its complete tree beside the array), ds61EncodingSvg() (the index-arithmetic plate: parent/children arrows on the array, the leaf band shaded), + ds61LevelCensusSvg() (solution), ds61MinFormSvg() (solution).
**Figures:** body: the waitlist drawn tree-beside-array; the encoding plate. Solution: the level census; the min form mirrored.
