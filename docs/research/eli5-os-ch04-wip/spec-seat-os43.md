# SEAT os43 — chapter 04 — lesson 4.3 "Monitors: the Structured Discipline"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch04-wip/part-eli5-os43.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch04-wip/pins-os43.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the monitor definition: the ADT whose type enforces the one-active law
  - condition variables: x.wait() releases, x.signal() wakes one
  - signal-and-wait (Hoare) vs signal-and-continue (Brinch Hansen / Mesa)
  - the Mesa recheck law: the while loop is the truth, the signal is a hint
  - the monitor walk: the 8-slot buffer through its six states
  - the Java echo: every object a monitor, synchronized + wait/notify/notifyAll
  - the history census: Dijkstra 1965, Brinch-Hansen 1973, Hoare 1974

MECHANICAL FACTS: 58 blocks, quiz key [0, 3, 4, 1, 2], 9 exercise answers pinned, 9 terms.
WORD FLOOR: 7260 (aim +2-5%, ~7477).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 04 43
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch04-wip/part-eli5-os43.ts
