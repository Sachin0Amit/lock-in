# SPEC seat 53 — 'BST: Search Organised as Structure' (part-ds53-a/b/c.ts, blocks53a/b/c)

**Lesson meta:** id ds-bst-search-as-structure, number 5.3. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-binary-trees-properties.

**Arc:** (1) the BST law (left < node < right, recursively — ch.1's binary search standing upright); (2) THE DEGENERATE WITNESS: inserting the 15 sorted PNRs builds a right spine (height 14; Kiran 47187 found at 11 hops — the naive build's honest failure); (3) THE BALANCED WITNESS: median-first insertion (45264, 42640, 47828, ...) builds height 3; THE SEARCH PATH: Kiran walks 45264 → 47828 → 46546 → 47187 (4 hops); the absent walk 46000: 45264 → 47828 → 46546 → 45905 → null (4 probes); (4) THE INORDER LAW: both trees' inorder = the identical sorted roster; the insert discipline (graft at the null link); (5) THE DELETE CENSUS: three cases (leaf/one child/two children — the inorder successor swap; deleting Harsh 45264 the root swaps in Indrayani 45905). GATE lens.

**Quiz key (V-DS53): [1, 2, 0, 2, 3]**
**Pins:** C01-C10 (the engine-simulated BST: heights, hop counts, the search paths).
**Builders:** ds53TwoWitnessesSvg(), ds53SearchPathSvg(), + ds53DeleteCasesSvg() (solution), ds53InorderLawSvg() (solution).
