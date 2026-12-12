# SPEC seat 74 — 'Executors and the Concurrent Census' (part files part-jav74-a/b/c.ts, blocks74a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-executors-concurrent-census, number 7.4. Sources: cs-jav-cj12e + cs-jav-jcip.

**Arc (sections):**
1. Opening — the club stops hiring threads and starts submitting tasks. THE EXECUTOR VERDICT: tasks, not threads — the Executor owns the lifecycle; the task census (Runnable the fire-and-forget, Callable the value-returning); the pool census: newFixedThreadPool(2) — two desks, two workers; the submit census (submit, invokeAll).
2. THE FUTURE CENSUS: submit returns a Future — the receipt for an in-flight result; get() blocks until the answer exists. THE TWO-CALLABLE WALK: the trip costs computed in parallel — the Kalsubai DayTrip 500 × 12 = 6,000 and the Harishchandragad Expedition 450 × 10 + 2,500 = 7,000 arrive as two Futures, the merged census 13,000.
3. THE LIFECYCLE DISCIPLINE: submit while open; shutdown refuses new work; isTerminated the all-done verdict; awaitTermination the honest close; the pool of 2 with 1,000 tasks each — 2,000 tasks, 2 workers, the pool drains in order of completion, not submission. THE DEADLOCK WARNING: two locks taken in opposite orders by two desks — each holds one, each waits, neither moves; the all-or-nothing lock ordering rule.
4. THE CONCURRENT COLLECTIONS CENSUS: ConcurrentHashMap (the lock-striped, no-full-table-lock map — the fee ledger read and written by both desks; get is lock-free; putIfAbsent the atomic compound a plain HashMap cannot promise; size is an ESTIMATE under concurrency — the honesty), CopyOnWriteArrayList (the subscriber list — mutations copy, readers never lock), BlockingQueue (the registration QUEUE — offer/poll/take, the desks handing work to the trip desk through it). THE FAIL-FAST ECHO: 6.1's ConcurrentModificationException priced again — the plain HashMap iterated while written throws; the ConcurrentHashMap iterates WITHOUT throwing (weakly consistent iteration). The synchronized wrappers named (Collections.synchronizedMap — the legacy door).
5. THE MODERN DOORSTEPS: CompletableFuture (the compositional future — thenApply the map, thenCombine the merge, the 6.2 pipeline echo) priced briefly; the virtual threads named (Java 21: Thread.ofVirtual, the millions-of-light-threads direction of the platform, the LTS honesty). OCP lens: the executor lifecycle, the putIfAbsent recognition, the deadlock ordering are standing exams.

**Pinned witnesses (pins-jav7.txt PIN D):** the executor verdict; the task census; newFixedThreadPool(2); the Future receipt; the two-callable walk 6,000 + 7,000 = 13,000; the shutdown discipline; the deadlock warning; ConcurrentHashMap / CopyOnWriteArrayList / BlockingQueue; putIfAbsent; size-is-an-estimate; the fail-fast echo; synchronizedMap the legacy door; CompletableFuture; the virtual doorstep.

**Quiz key (V-JAV74): [3, 0, 1, 1, 4]**

**Figure plan:** body: (1) THE POOL — two workers taking 2,000 tasks from the submission queue, the order-of-completion honesty strip; (2) THE TWO FUTURES — the Kalsubai 6,000 and the Harishchandragad 7,000 computed in parallel, the receipts merging to 13,000; (3) THE CONCURRENT CENSUS — the three concurrent collections as three doors (the striped map, the copy-on-write list, the blocking queue). SOLUTION figures: the deadlock diamond (two desks, two locks, opposite orders, neither moves); the putIfAbsent walk (the check-and-put that a plain HashMap cannot promise).

**Illustrations:** Illustration 1 route two trip-cost callables through the pool and predict the merged census; Illustration 2 choose the right concurrent collection for three club jobs. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav74PoolSvg()`; part-b: `jav74FuturesSvg()`; part-c: `jav74CensusSvg()`.

---
