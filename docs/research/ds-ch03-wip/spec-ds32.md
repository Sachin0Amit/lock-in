# SPEC seat 32 — 'The Pointer Craft: Headers, Traversals, Reversal' (part files part-ds32-a/b/c.ts, blocks32a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-pointer-craft, number 3.2. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisites: ds-the-linked-idea.

**Arc (sections):**
1. Opening — the craft the coupling demands: pointers are discipline (never lose the head, never touch a node you have not anchored); the header node — the engine holds no berths but owns the first coupling, so insertions at the head become uniform (insert after the engine, never re-couple the head pointer itself).
2. THE TRAVERSAL DISCIPLINE: the two-pointer walk (prev and curr — the guard with a hand on the coach behind and the coach at hand); the sentinel discipline (never lose the head — a walk that overwrites the head pointer orphans the whole rake, the classic bug witness); the deletion re-direction (prev.next = curr.next, one link).
3. THE REVERSAL: reversing the maintenance rake M1-M2-M3-M4 by turning every coupling around — the walk visits M1 (prev = null), M2 (prev = M1), M3 (prev = M2), M4 (prev = M3) and leaves the head at M4: the rake reads M4-M3-M2-M1; the census: four coaches, four coupling re-directions, ONE head re-assignment — no coach moved in the siding.
4. THE DOUBLY LINKED CRAFT: two couplings per coach (front and back — 16 links on the rake); the backward walk C8 → C1 costs 7 hops; deleting a KNOWN coach costs O(1) (two links re-directed, the neighbours re-coupled to each other); the circular variant named (the valley's loop service couples the van back to the engine — the walk never meets null; the termination discipline changes).
5. Close — the traversal census (walking the whole rake touches every coupling once — the O(n) honesty that generalizes the access); the GATE S4 lens (reversal traces and pointer-rewiring MCQs are the standing families — the exam loves the after-state of a re-coupling sequence). Close forward — the applications (3.3).

**Pinned witnesses (pins-ds3.txt PIN B01-B10):** the header uniformity; the M1-M2-M3-M4 reversal walk with the head at M4; the 4-re-direction census; the 7-hop backward walk; the 16-link doubly census; the circular loop service.

**Quiz key (V-DS32): [4, 1, 0, 3, 3]**

**Figure plan:** body: (1) THE REVERSAL WALK — the maintenance rake at four moments (prev/curr marked at every hop, the couplings turning around, the head re-assigned to M4 at the end); (2) THE TWO-POINTER DISCIPLINE — the guard's prev and curr hands on a 6-coach walk with the deletion re-direction drawn (prev.next = curr.next). SOLUTION figures: the doubly linked plate (front/back couplings on 5 coaches, the backward walk drawn); the circular variant (the loop service's van coupled back to the engine, the stop-at-head discipline marked).

**Illustrations:** Illustration 1 walk the header; Illustration 2 walk the reversal. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds32ReversalWalkSvg()`; part-b: `ds32TwoPointerSvg()`; part-c: `ds32DoublyPlateSvg()` (solution) and `ds32CircularPlateSvg()` (solution).
