# SEAT jav72 — chapter 07 — lesson 7.2 "The Memory Model’s Happens-Before"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch07-wip/part-eli5-jav72.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch07-wip/pins-jav72.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the JMM verdict: the Java Memory Model is the CONTRACT that says which reads may see which writes — without it the compiler and the CPU may reorder freely and the program has no promises; the broken counter was not bad luck, the machine was ALLOWED
  - the reordering honesty: the compiler may reorder, the CPU may reorder, the caches may delay — the single-threaded illusion is preserved, the multi-threaded program sees through it; a single thread never notices, two desks do
  - THE HAPPENS-BEFORE CENSUS, five rules: (1) program order within one thread; (2) a monitor UNLOCK happens-before every subsequent LOCK of the same monitor; (3) a volatile WRITE happens-before every subsequent read of that field; (4) Thread.start happens-before everything in the started thread; (5) everything in a thread happens-before the join that returns; the piggy-back rule: A before B before C chains — the rules are transitive
  - THE DATA RACE DEFINED: two conflicting accesses (at least one a write) to the same variable, unordered by happens-before — a correctly synchronised program has NONE; THE PUBLICATION WALK: a freshly constructed object published through a non-volatile, non-synchronised field may be seen HALF-BUILT (a default observed before the constructor ran) — an improperly published object
  - the two-desk ledger and the close: the unlock-lock edge carries EVERYTHING desk A did before the release; the final-field guarantee (a properly constructed object with final fields is seen with its final fields set — even through a data race on the publication); the OS cross-reference: Operating Systems owns the scheduling theory, this chapter owns the Java memory contract

MECHANICAL FACTS: 66 blocks, quiz key [1, 3, 3, 0, 4], 7 exercise answers pinned, 14 terms.
WORD FLOOR: 10981 (aim +2-5%, ~11310).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 07 72
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch07-wip/part-eli5-jav72.ts
