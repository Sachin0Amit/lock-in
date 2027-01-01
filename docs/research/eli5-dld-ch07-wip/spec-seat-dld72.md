# SEAT dld72 — chapter 07 — lesson 7.2 "Counters: Ripple versus Synchronous"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch07-wip/part-eli5-dld72.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch07-wip/pins-dld72.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch07-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the counter defined: a register that walks a predetermined sequence
  - the ripple family: neighbour-clocked flip-flops and the four-fall witness
  - the ripple timing law: 4 x 50 ns = 200 ns versus the synchronous 70 ns
  - the BCD ripple counter: the 10-state cycle and the 1010 transient
  - the synchronous family: the T law and the up-down censuses
  - the BCD synchronous D-quartet with the two-pulse self-correction
  - parallel-load counters and the ripple-carry output

MECHANICAL FACTS: 71 blocks, quiz key [4, 0, 1, 3, 2], 7 exercise answers pinned, 11 terms.
WORD FLOOR: 11136 (aim +2-5%, ~11470).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 07 72
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch07-wip/part-eli5-dld72.ts
