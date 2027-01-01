# SEAT dld81 — chapter 08 — lesson 8.1 "Designing Without the Clock"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch08-wip/part-eli5-dld81.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch08-wip/pins-dld81.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch08-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the async block diagram: memory as time-delay devices in the feedback paths
  - the excitation-variable view: Y the excitation, y the secondary, stability iff Y = y
  - the total-state census: 2^n inputs x 2^m secondaries
  - the fundamental-mode contract: one input change at a time, only on a stable circuit
  - the SR latch as a fundamental-mode circuit: the memory column
  - the gated D latch at async level: Y = DE + yE′
  - the oscillation witness: a column with no stable state

MECHANICAL FACTS: 62 blocks, quiz key [3, 0, 1, 4, 2], 6 exercise answers pinned, 9 terms.
WORD FLOOR: 11551 (aim +2-5%, ~11897).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 08 81
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch08-wip/part-eli5-dld81.ts
