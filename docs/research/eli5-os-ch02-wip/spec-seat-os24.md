# SEAT os24 — chapter 02 — lesson 2.4 "Thread Libraries, Implicit Threading and IPC"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch02-wip/part-eli5-os24.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch02-wip/pins-os24.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the library census: Pthreads IEEE 1003.1c, the Windows API, Java on the host library
  - the summation flagship: 15, 36, 55 and 5,050 across the libraries
  - the strategy census: asynchronous versus synchronous threading
  - the model census: many-to-one, one-to-one, many-to-many
  - the implicit census: thread pools, OpenMP, Grand Central Dispatch
  - the IPC census: shared memory, message passing, pipes half-duplex
  - the 4-slot ring walk 0-1-2-3-0

MECHANICAL FACTS: 78 blocks, quiz key [1, 2, 0, 3, 4], 6 exercise answers pinned, 10 terms.
WORD FLOOR: 10513 (aim +2-5%, ~10828).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 02 24
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch02-wip/part-eli5-os24.ts
