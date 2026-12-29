# SEAT ds82 — chapter 08 — lesson 8.2 "Representations: Matrix versus List"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch08-wip/part-eli5-ds82.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch08-wip/pins-ds82.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch08-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE MATRIX: the 8 × 8 adjacency matrix — 64 cells, 22 non-zero, 42 zero, the diagonal empty
  - THE LIST: the adjacency list — 22 entries, the eight pinned chains, ch.3’s pointer craft riding
  - THE SPACE PRICE: the dense V² = 64 against the sparse V + 2E = 30 — the list wins on the sparse map
  - THE QUERIES PRICED: the edge query one cell read against the degree walk; the degree query the list’s length
  - The choice table: the two storages priced on space and both queries

MECHANICAL FACTS: 53 blocks, quiz key [1, 3, 0, 4, 0], 7 exercise answers pinned, 8 terms.
WORD FLOOR: 10944 (aim +2-5%, ~11272).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 08 82
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch08-wip/part-eli5-ds82.ts
