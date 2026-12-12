# SPEC seat 71 — 'The Atomicity/Visibility Lesson' (part files part-jav71-a/b/c.ts, blocks71a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-atomicity-visibility, number 7.1. Sources: cs-jav-cj12e + cs-jav-jcip.

**Arc (sections):**
1. Opening — the club year opens two registration desks: two desks (threads) sharing ONE sign-up counter. The Thread object, the Runnable contract (the one-abstract-method echo from 4.2), start() versus run() (run is an ordinary call; start creates the concurrency). The shared-data verdict: processes own their variables; threads share them — this sounds risky, and it is.
2. THE BROKEN COUNTER: each desk stamps 1,000 sign-ups; the honest total 2,000; the naive counter++ observes FEWER — the number varies run to run, and that variance IS the lesson (the honesty pin: no fixed broken number exists). The atomicity census: counter++ is THREE operations (read, add, write); between any two of them the other desk can interleave.
3. THE TINY LOST-UPDATE WALK: both desks read 41; desk A writes 42; desk B writes 42; the counter holds 42 though 2 sign-ups happened past 41 — ONE registration lost (the honest 43 never arrives). The interleaving verdict: the scheduler pauses a thread between any two steps; the lost update is SILENT (no exception, no warning, just a wrong number — contrast the 5.1 exceptions which at least announced themselves).
4. THE LOCK DOOR: synchronized — the intrinsic lock, one lock per object; a desk holding the lock excludes the other entirely; the serialised total 2,000 EXACT every run. THE CAS DOOR: AtomicLong / AtomicInteger riding compare-and-swap — the hardware conditional write; 2,000 exact without a lock.
5. THE VISIBILITY LESSON + THE CRAFT CLOSE: a write by one desk may sit un-seen by the other (caching, thread-local copies) — the wrong answer arrives WITHOUT a race on the counter itself; THE VOLATILE VERDICT: volatile guarantees visibility and ordering for the marked field but NEVER atomicity for compound operations (volatile counter++ still breaks); the stop-flag walk (the un-seen false looping forever); the EJ item 78 verdict: synchronize access to shared mutable data. OCP lens: the atomicity trivia, the volatile-vs-synchronized distinction are standing exams.

**Pinned witnesses (pins-jav7.txt PIN A):** the two-desk world; the honest 2,000 against the broken fewer-than-2,000; the 3-operation census; the tiny walk 41 → 42/42 (one lost); the silent wrong number; the synchronized fix (2,000 exact); CAS; the visibility lesson; the volatile verdict; the stop-flag; EJ item 78; start-not-run.

**Quiz key (V-JAV71): [2, 2, 0, 4, 1]**

**Figure plan:** body: (1) THE TWO DESKS — two registration desks stamping one shared counter, the interleaving arrows crossing at the counter; (2) THE LOST-UPDATE WALK — the tiny timeline: both desks reading 41, both writing 42, the honest 43 struck through, one sign-up lost; (3) THE TWO DOORS — the synchronized lock (the one-at-a-time door) beside the CAS door (the compare-and-swap conditional write), both landing on 2,000 exact. SOLUTION figures: the stop-flag walk (the un-seen false, the loop that never ends, the volatile fix); the 3-operation census (the read/add/write ladder with the interleave arrows).

**Illustrations:** Illustration 1 walk the tiny lost-update interleave step by step and say what was lost; Illustration 2 price the three fixes (lock, CAS, volatile) against the broken counter. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav71DesksSvg()`; part-b: `jav71LostSvg()`; part-c: `jav71DoorsSvg()`.

---
