# SEAT dld75 — chapter 07 — lesson 7.5 "Modulo-n counter: a timing example"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch07-wip/part-eli5-dld75.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch07-wip/pins-dld75.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch07-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the timing-signal problem: one-interval, distinguishable, repeating phases
  - the ring counter: the circulating 1 and the zero-decoder economy
  - the lockout defect: rotation preserves weight, the 6-orbit census
  - the Johnson switch-tail: 2n states and the two-orbit census
  - the boundary decode table and the uniform-state honesty
  - the 3-bit mod-6 Johnson: the odd-n trap and the forced reset
  - word-time, duty and the frequency-division census

MECHANICAL FACTS: 70 blocks, quiz key [2, 3, 1, 4, 0], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 11244 (aim +2-5%, ~11581).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 07 75
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch07-wip/part-eli5-dld75.ts
