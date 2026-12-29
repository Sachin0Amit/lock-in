# SEAT jav74 — chapter 07 — lesson 7.4 "Executors and the Concurrent Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch07-wip/part-eli5-jav74.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch07-wip/pins-jav74.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE EXECUTOR VERDICT: tasks, not threads — the Executor owns the lifecycle; the task census (Runnable the fire-and-forget, Callable the value-returning); the pool census: newFixedThreadPool(2) — two desks, two workers; the submit census (submit, invokeAll)
  - THE FUTURE CENSUS: submit returns a Future — the receipt for an in-flight result; get() blocks until the answer exists; THE TWO-CALLABLE WALK: the trip costs computed in parallel — the Kalsubai DayTrip 500 × 12 = 6,000 and the Harishchandragad Expedition 450 × 10 + 2,500 = 7,000 arrive as two Futures, the merged census 13,000
  - the lifecycle discipline: submit while open; shutdown refuses new work; isTerminated the all-done verdict; awaitTermination the honest close; 2,000 tasks through the pool of 2 drain in order of completion, not submission; THE DEADLOCK WARNING: two locks taken in opposite orders — each holds one, each waits, neither moves; the all-or-nothing lock ordering rule
  - THE CONCURRENT COLLECTIONS CENSUS: ConcurrentHashMap (the lock-striped map — get lock-free; putIfAbsent the atomic compound a plain HashMap cannot promise; size an ESTIMATE under concurrency), CopyOnWriteArrayList (mutations copy, readers never lock — the subscriber list), BlockingQueue (offer/poll/take — the registration queue)
  - the modern doorsteps: CompletableFuture (thenApply the map, thenCombine the merge — the 6.2 pipeline echo); the virtual threads named (Java 21: Thread.ofVirtual — the platform’s direction, the LTS honesty); the fail-fast echo: 6.1’s ConcurrentModificationException priced again — the plain HashMap iterated while written throws, the ConcurrentHashMap iterates WITHOUT throwing (weakly consistent); Collections.synchronizedMap the legacy door

MECHANICAL FACTS: 53 blocks, quiz key [3, 0, 1, 1, 4], 6 exercise answers pinned, 7 terms.
WORD FLOOR: 8401 (aim +2-5%, ~8653).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 07 74
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch07-wip/part-eli5-jav74.ts
