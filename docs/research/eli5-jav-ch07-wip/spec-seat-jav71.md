# SEAT jav71 — chapter 07 — lesson 7.1 "The Atomicity/Visibility Lesson"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch07-wip/part-eli5-jav71.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch07-wip/pins-jav71.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the club year opens two registration desks: two desks (threads) sharing ONE sign-up counter; the Thread object, the Runnable contract (the 4.2 one-abstract-method echo), start() versus run() (run is an ordinary call; start creates the concurrency); processes own their variables, threads share them
  - THE BROKEN COUNTER: each desk stamps 1,000 sign-ups, the honest total 2,000; the naive counter++ observes FEWER — the number varies run to run, and that variance IS the lesson (no fixed broken number exists); the atomicity census: counter++ is THREE operations (read, add, write), and between any two of them the other desk can interleave
  - THE TINY LOST-UPDATE WALK: both desks read 41, desk A writes 42, desk B writes 42 — the counter holds 42 though 2 sign-ups happened past 41, ONE registration lost (the honest 43 never arrives); the lost update is SILENT — no exception, no warning, just a wrong number (the 5.1 contrast: those exceptions at least announced themselves)
  - THE LOCK DOOR: synchronized — the intrinsic lock, one lock per object; a desk holding the lock excludes the other entirely; the serialised total 2,000 EXACT every run; THE CAS DOOR: AtomicLong / AtomicInteger riding compare-and-swap — the hardware conditional write, 2,000 exact without a lock
  - the visibility lesson and the craft close: a write by one desk may sit un-seen by the other (caching, thread-local copies) — the stale loop; THE VOLATILE VERDICT: volatile guarantees visibility and ordering but NEVER atomicity for compound operations (volatile counter++ still breaks); the stop-flag walk (the un-seen false looping forever); the EJ item 78 verdict: synchronize access to shared mutable data

MECHANICAL FACTS: 66 blocks, quiz key [2, 2, 0, 4, 1], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 8904 (aim +2-5%, ~9171).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 07 71
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch07-wip/part-eli5-jav71.ts
