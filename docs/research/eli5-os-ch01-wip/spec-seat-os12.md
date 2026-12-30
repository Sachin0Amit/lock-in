# SEAT os12 — chapter 01 — lesson 1.2 "System Calls: Kernel versus User"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch01-wip/part-eli5-os12.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch01-wip/pins-os12.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch01-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - dual mode
  - the mode bit
  - privileged instructions
  - the trap
  - system call interface
  - the six categories
  - parameter passing
  - POSIX API versus syscall
  - strace
  - the shell as a program

MECHANICAL FACTS: 68 blocks, quiz key [0, 4, 3, 1, 2], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 10436 (aim +2-5%, ~10749).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 01 12
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch01-wip/part-eli5-os12.ts
