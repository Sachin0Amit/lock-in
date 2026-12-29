# SEAT jav61 — chapter 06 — lesson 6.1 "The Collections Census with Costs"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch06-wip/part-eli5-jav61.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch06-wip/pins-jav61.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the roster outgrows the array: the library’s answer to which container for which job; the TWO-FAMILY SPLIT — the Collection family (List / Set / Queue) and the separate Map family (a Map is NOT a Collection; its keys arrive only through views)
  - the List census: ArrayList (O(1) indexed get, O(n) middle insert, the grown-at-the-end array) versus LinkedList (O(1) at the ends, O(n) indexed access); the insertion order law (Asha, Bala, Chetan, Divya, Esha survives every ArrayList walk); the autoboxing warning (a List of Integer, never a List of int — the 4.3 two-worlds echo)
  - the Set census: HashSet (O(1) contains, hash order) versus LinkedHashSet (insertion order) versus TreeSet (O(log n), the NavigableSet sorted walk); the 3.2 HashSet proof CASHED — equals/hashCode is the contract the sets ride, the two Kalsubai copies collapse to 1 entry with the override
  - the Map census: HashMap (O(1) with the bucket story) versus TreeMap (O(log n), sorted keys) versus LinkedHashMap (insertion order); THE SORTED TRAIL WALK — a TreeMap keyed on altitude walks Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646 (the 4,386-meter census; firstKey Rajgad, lastKey Kalsubai)
  - the discipline close: the O-TABLE census (ArrayList get O(1) / middle-insert O(n); LinkedList ends O(1) / get O(n); HashSet contains O(1); TreeSet/TreeMap O(log n)); THE FAIL-FAST TRAP — a for-each remove throws ConcurrentModificationException, the Iterator’s own remove() the legal door; Iterable + for-each (the ch.2 loop was the iterator in disguise); the legacy doors (Vector, Stack, Hashtable — kept, never chosen new)

MECHANICAL FACTS: 69 blocks, quiz key [0, 3, 1, 1, 4], 6 exercise answers pinned, 25 terms.
WORD FLOOR: 11392 (aim +2-5%, ~11733).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 06 61
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch06-wip/part-eli5-jav61.ts
