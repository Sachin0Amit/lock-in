# SEAT os22 — chapter 02 — lesson 2.2 "Fork and Exec: Creation the Unix Way"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch02-wip/part-eli5-os22.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch02-wip/pins-os22.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the fork census: the address-space copy, both continue, 0/child-pid/-1
  - the exec census: the overlay that does not return
  - the inheritance census: privileges, scheduling attributes, open files
  - the wait/exit pairing and the zombie honesty
  - CreateProcess contrasted: load first, no inheritance
  - the fork-count arithmetic: 2^n processes, 2^n - 1 children, the wait-collapse to n+1
  - the process tree with systemd at the root

MECHANICAL FACTS: 68 blocks, quiz key [0, 3, 4, 2, 0], 7 exercise answers pinned, 11 terms.
WORD FLOOR: 9111 (aim +2-5%, ~9384).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 02 22
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch02-wip/part-eli5-os22.ts
