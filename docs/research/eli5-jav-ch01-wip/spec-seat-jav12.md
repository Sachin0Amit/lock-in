# SEAT jav12 — chapter 01 — lesson 1.2 "The Design Bets Priced"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch01-wip/part-eli5-jav12.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch01-wip/pins-jav12.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch01-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - every language is a ledger of bets: the 1995 Sun white paper’s 11 buzzwords (Simple, Object-Oriented, Distributed, Robust, Secure, Architecture-Neutral, Portable, Interpreted, High-Performance, Multithreaded, Dynamic) as the design-goal census
  - the removal ledger — 6 bets against C++: no pointer arithmetic, no operator overloading (the + on String the one sanctioned exception), no unsigned types, no goto, no header files, no manual memory management
  - the GC bet priced on the club: a 12-record ledger with 3 abandoned needs no free calls — what GC solves (leaks, dangling pointers, double frees) and what it charges (pauses, overhead)
  - the single-inheritance bet + the interface invention: the diamond of state cannot form when one superclass and many stateless interfaces rule
  - the checked-exceptions bet priced both ways (the compiler demands a recovery list; RuntimeException and Error the unchecked escape) and the threads bet (the booking-counter race named as the ch.7 preview)
  - the release ledger: Oak 1991 → Java 1995, the six-month cadence since 2018, the LTS line 8, 11, 17, 21, 25 — every third release, Java 25 (September 2025) the current LTS in the club year 2026

MECHANICAL FACTS: 58 blocks, quiz key [3, 4, 1, 2, 0], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 8053 (aim +2-5%, ~8294).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 01 12
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch01-wip/part-eli5-jav12.ts
