# SPEC seat 12 — 'The Abstract Data Type Idea' (part files part-ds12-a/b/c.ts, blocks12a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-abstract-data-type-idea, number 1.2. Sources: cs-ds-sedgewick4e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisite: ds-why-organisation-beats-brute-force.

**Arc (sections):**
1. Opening — what a structure PROMISES versus HOW it happens to keep the promise: the ticket-counter window (you may ask for these five things; how the coach behind it is coupled is not your business); the definition set honest — an abstract data type is a named set of OPERATIONS (the what) with the REPRESENTATION deliberately hidden (the how never promised).
2. THREE CONTRACTS ON THE PLATFORM: THE STACK (push, pop, peek, isEmpty) — the buffet coach's plate dispenser walked: push thali-1, thali-2, thali-3, thali-4 → pop four serves thali-4, thali-3, thali-2, thali-1 (the last-in plate serves first); THE QUEUE (enqueue, dequeue, front, isEmpty) — the Ambavane tea-stall line walked: enqueue Anaya, Bhaskar, Chinmay, Divya → dequeue serves Anaya (first in, first served), front reads Bhaskar, length 3; THE LIST (access(i), insert(i,x), delete(i), search(x), length()) — the manifest's five verbs, the operations 1.1's walks actually performed.
3. THE CONTRACT IS NOT THE IMPLEMENTATION: one List ADT, two futures priced — the array future (access(i) in O(1) — the berth arithmetic preview; insert at the head in O(n) — every berth shifts); the linked future (access(i) in O(n) — walk the couplings; insert at the head in O(1) — re-couple two links); the SAME operations, DIFFERENT price tags — the honest cost table is the difference an engineer buys; the ch.2/ch.3 doorstep named.
4. THE STRUCTURE CENSUS: the book's map announced — 9 structures each named with its contract in one line: array (indexing), linked list (coupling), stack (LIFO), queue (FIFO), tree (hierarchy), heap (priority), hash table (keying), graph (adjacency), disjoint set (membership); the cross-references named: red-black trees live in Algorithms, B+ trees grow in Database Management Systems, graph/set THEORY lives in the Mathematics shelf's Discrete Mathematics — cross-referenced, never duplicated.
5. Close — why contracts travel: the client code written against the contract survives the implementation swap (the tea-stall counter never rebuilds when the coach is re-coupled); the ADT is the discipline that lets 1.1's organisation question be asked per-structure. GATE S4 lens: the structures named in the exam roster. Close forward — 1.3 prices every contract on one borrowed vocabulary.

**Pinned witnesses (pins-ds1.txt PIN B01-B10):** the operations censuses (List 5, Stack 4, Queue 4); the plate walk t4→t1; the tea-stall walk (Anaya out first, Bhaskar at front, length 3); the two-prices preview; the 9-structure census; the GATE S4 roster.

**Quiz key (V-DS12): [1, 3, 0, 4, 3]**

**Figure plan:** body: (1) THE CONTRACT PLATE — the List ADT as an interface strip (the 5 operations named) sitting ABOVE two implementation doors (array / linked), each door priced with its access and head-insert costs; (2) THE STACK AND THE QUEUE — the buffet plate dispenser (LIFO, the top arrow) beside the tea-stall window (FIFO, the through arrows), the thali walk and the Anaya walk drawn. SOLUTION figures: the operations-census table drawn as a plate (List/Stack/Queue × their verbs); the swap-survival panel (the client call unchanged above two swapped doors).

**Illustrations:** Illustration 1 walk the plate dispenser; Illustration 2 walk the tea-stall line. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds12ContractPlateSvg()`; part-b: `ds12StackQueueSvg()`; part-c: `ds12OpCensusSvg()` (solution) and `ds12SwapSurvivalSvg()` (solution).

---
