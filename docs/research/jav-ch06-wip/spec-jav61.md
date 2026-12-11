# SPEC seat 61 — 'The Collections Census with Costs' (part files part-jav61-a/b/c.ts, blocks61a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-collections-census-costs, number 6.1. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the roster outgrows the array: five members, three trails, trips and fees and cities — the library's answer to "which container for which job". The TWO-FAMILY SPLIT: the Collection family (List / Set / Queue) and the separate Map family (a Map is NOT a Collection; its keys arrive only through views).
2. THE LIST CENSUS: ArrayList (O(1) indexed get, O(n) middle insert, the grown-at-the-end array) versus LinkedList (O(1) at the ends, O(n) indexed access) — the roster lives in an ArrayList of 5; the iteration order law (a List keeps insertion order forever: Asha, Bala, Chetan, Divya, Esha); the autoboxing warning (a List of Integer, never a List of int — the 4.3 two-worlds echo).
3. THE SET CENSUS: HashSet (O(1) contains, hash order) vs LinkedHashSet (insertion order) vs TreeSet (O(log n), the NavigableSet sorted walk) — the 3.2 HashSet proof CASHED (equals/hashCode is the contract the sets ride; the two Kalsubai copies collapse to 1 entry with the override); the trails in a sorted walk.
4. THE MAP CENSUS: HashMap (O(1) get/put, the bucket story) vs TreeMap (O(log n), sorted keys) vs LinkedHashMap (insertion order) — THE SORTED TRAIL WALK: a TreeMap keyed on altitude walks Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (the 4,386-meter census together; firstKey Rajgad, lastKey Kalsubai).
5. THE DISCIPLINE CLOSE: the O-TABLE census (the cost table the exam asks cold: ArrayList get O(1) / middle-insert O(n); LinkedList ends O(1) / get O(n); HashSet contains O(1); TreeSet/TreeMap O(log n)); THE FAIL-FAST TRAP: a for-each remove throws ConcurrentModificationException — the Iterator's own remove() the legal door; Iterable + for-each (the ch.2 loop was the iterator in disguise); the legacy doors named (Vector, Stack, Hashtable — kept, never chosen new). OCA lens: the which-collection recognition, the O-table questions, the fail-fast trivia are standing exams.

**Pinned witnesses (pins-jav6.txt PIN A):** the two-family split; ArrayList/LinkedList census; the three sets; the three maps; the equals/hashCode cash; the sorted walk Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (4,386); the O-table; ConcurrentModificationException; Iterable; the legacy census; the insertion-order law; the autoboxing warning.

**Quiz key (V-JAV61): [0, 3, 1, 1, 4]**

**Figure plan:** body: (1) THE TWO FAMILIES — the Collection family tree (List/Set/Queue) beside the separate Map, the roster and trails placed in their containers; (2) THE SORTED WALK — the TreeMap keyed on altitude, Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, firstKey/lastKey marked, the 4,386-meter census strip; (3) THE COST TABLE — the O-table as a drawn board (the four containers and their O(1)/O(log n)/O(n) cells). SOLUTION figures: the fail-fast timeline (the for-each remove refused, the Iterator's remove accepted); the bucket-board cash (the 3.2 proof reborn as the sets' key discipline).

**Illustrations:** Illustration 1 choose the container for three club jobs and price the choice; Illustration 2 walk the sorted trail census cold. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav61FamiliesSvg()`; part-b: `jav61SortedSvg()`; part-c: `jav61CostSvg()`.

---
