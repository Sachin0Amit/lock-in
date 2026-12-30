# SEAT os53 — chapter 05 — lesson 5.3 "The Banker’s Algorithm, Worked"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch05-wip/part-eli5-os53.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch05-wip/pins-os53.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the methods census: ignore, prevent, avoid, detect and recover
  - the prevention arcs priced: share it, ask atomically, preempt it, order the total
  - the safe state: a sequence exists that lets every process finish
  - the unsafe state: no such sequence — and unsafe does not mean deadlocked
  - the safety walk on our own ledger: available (4,1,2), P3 the only first move
  - the resource-request protocol: three checks, the pretend-grant, the rollback
  - the unsafe witness: P0 requests (2,1,1), zero B remain, zero safe sequences

MECHANICAL FACTS: 64 blocks, quiz key [2, 4, 3, 0, 1], 7 exercise answers pinned, 9 terms.
WORD FLOOR: 8926 (aim +2-5%, ~9193).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 05 53
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch05-wip/part-eli5-os53.ts
