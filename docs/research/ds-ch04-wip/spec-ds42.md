# SPEC seat 42 — 'The Queue Family: FIFO, the Deque, the Priority Queue' (part files part-ds42-a/b/c.ts, blocks42a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id ds-the-queue-family, number 4.2. Sources: cs-ds-clrs3e + cs-ds-skiena3e + cs-ds-gate-s4. Prerequisites: ds-the-stack-lifo-push-pop.

**Arc (sections):**
1. Opening — the other discipline: the queue is the list with TWO ends, each living one direction (enqueue at the rear, dequeue at the front); FIFO — first in, first out; the tea-stall line walked as a real structure: enqueue Anaya Bhaskar Chinmay Divya → dequeue serves Anaya; front reads Bhaskar; length 3.
2. THE RING: the 8-slot platform bench as a circular array queue — front and rear indices; THE WRAP ARITHMETIC rear = (rear + 1) mod 8 (from slot 7 the next enqueue lands at slot 0); THE FALSE-FULL TRAP: with front = 2 and rear = 1 the ring holds 7 riders in 8 slots and looks full — the honest solutions named: sacrifice one slot (full when (rear + 1) mod 8 = front) or carry a count (full when count = 8, so front = 2, rear = 1, count = 7 is NOT full in the count dialect).
3. THE O(1) CENSUS: the ring's enqueue and dequeue are both O(1) — two index moves, no shifting (the naive linear array queue's dequeue shifting 7 riders named as the counter-witness); the linked queue's tail pointer prices the enqueue O(1) without the walk.
4. THE DEQUE: the platform's two-ended gate — board at the front or the rear, alight at either end (pushFront, pushBack, popFront, popBack — the four verbs); the census that a deque is NOT a stack + queue glued (both ends live).
5. THE PRIORITY QUEUE: the waitlist — the VIP quota and the elderly board BEFORE the FIFO line regardless of arrival; the ADT named (insert with priority, serve the highest); THE HONEST PRICE: serving the highest from an unsorted array costs the full scan O(n) per serve; the heap (ch.6's promise) serves in O(log n) — the improvement named as a doorstep, never delivered early. The application census (the printer spool, the OS ready queue, the BFS frontier — ch.8's cross-reference named). GATE S4 lens (the circular-queue index traces are the standing family). Close forward — the stack at work (4.3).

**Pinned witnesses (pins-ds4.txt PIN B01-B10):** the tea-stall walk; the wrap (7+1) mod 8 = 0; the false-full front=2 rear=1 with 7 riders; the count dialect; the four deque verbs; the O(n)-vs-O(log n) doorstep.

**Quiz key (V-DS42): [3, 0, 2, 1, 3]**

**Figure plan:** body: (1) THE RING — the 8-slot platform bench drawn as a circle with front = 2 and rear = 1 marked, 7 riders seated, the wrap arrow from slot 7 to slot 0, the one empty slot named in both dialects (sacrificed vs countable); (2) THE QUEUE FAMILY PLATE — the FIFO line, the deque's two-ended gate, and the waitlist's priority ladder drawn as three panels. SOLUTION figures: the index-trace table drawn (enqueue/dequeue arithmetic step by step); the ready-queue panel (the OS application with the cross-reference).

**Illustrations:** Illustration 1 walk the ring; Illustration 2 walk the family plate. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `ds42RingSvg()`; part-b: `ds42FamilyPlateSvg()`; part-c: `ds42IndexTraceSvg()` (solution) and `ds42ReadyQueueSvg()` (solution).
