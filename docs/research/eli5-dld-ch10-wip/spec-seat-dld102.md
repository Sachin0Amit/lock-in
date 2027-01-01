# SEAT dld102 — chapter 10 — lesson 10.2 "The Craft Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch10-wip/part-eli5-dld102.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch10-wip/pins-dld102.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch10-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - five crafts, five flagships: the map method, counter design, timing analysis, number-system arithmetic, the modern arm
  - the flagship minimisation: two 4-cell groups, the wrapping group, the XNOR punchline
  - the mod-6 census: 6 states, 3 flip-flops, the unused pair
  - the 200-vs-70 ns law and the worked 6.8 ns witness
  - the complement flagship with the discarded carry
  - the 8-LUT 4-bit adder at depth 4
  - the census table: each craft mapped to its home chapter and its drill

MECHANICAL FACTS: 73 blocks, quiz key [0, 4, 1, 3, 0], 7 exercise answers pinned, 24 terms.
WORD FLOOR: 10737 (aim +2-5%, ~11059).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 10 102
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch10-wip/part-eli5-dld102.ts
