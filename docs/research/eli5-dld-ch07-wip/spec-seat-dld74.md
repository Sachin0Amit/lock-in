# SEAT dld74 — chapter 07 — lesson 7.4 "Register-Transfer: the Machine Language of Design"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch07-wip/part-eli5-dld74.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch07-wip/pins-dld74.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch07-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the notation wall: why logic diagrams stop communicating
  - the statement grammar: control function, colon, microoperation
  - the timing law: an operation fires at a clock pulse when its control is 1
  - the shared bus and the multiplexer select census
  - the microoperation triad: arithmetic, logic, shift
  - the four-shift distinction: the wrap bit is the whole difference
  - the doubling program and the truncation-overflow witness

MECHANICAL FACTS: 71 blocks, quiz key [3, 1, 4, 0, 2], 6 exercise answers pinned, 14 terms.
WORD FLOOR: 10934 (aim +2-5%, ~11262).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 07 74
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch07-wip/part-eli5-dld74.ts
