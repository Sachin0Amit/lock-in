# SEAT dld44 — chapter 04 — lesson 4.4 "Code Converters and Multilevel Circuits"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch04-wip/part-eli5-dld44.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch04-wip/pins-dld44.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch04-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - code converters as compatibility circuits
  - BCD to excess-3 with don-t-care freedom
  - the reverse converter and its different freedom
  - binary to Gray and back
  - the adjacency census
  - multilevel NAND beyond the two-level law
  - the block-method steps
  - multilevel NOR

MECHANICAL FACTS: 68 blocks, quiz key [1, 3, 2, 4, 0], 7 exercise answers pinned, 7 terms.
WORD FLOOR: 8978 (aim +2-5%, ~9247).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 04 44
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch04-wip/part-eli5-dld44.ts
