# SEAT ds84 — chapter 08 — lesson 8.4 "Disjoint Sets: Union-Find"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch08-wip/part-eli5-ds84.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch08-wip/pins-ds84.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch08-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE FLOOD: 4 cross-zone tracks severed, 7 survive — the connectivity question named
  - THE UNION-FIND: FIND and UNION — each station starts its own component
  - THE CONNECTIVITY WITNESS: 6 merging unions and 1 REFUSED — the ring’s closing track
  - THE COMPONENT CENSUS: the East pair isolated, the six-station West+North one
  - The craft: path compression and union by rank — the inverse-Ackermann bound named honestly; the Kruskal doorstep

MECHANICAL FACTS: 56 blocks, quiz key [3, 0, 2, 0, 4], 6 exercise answers pinned, 7 terms.
WORD FLOOR: 10909 (aim +2-5%, ~11236).
NOTE: your part contains ONE pre-existing backtick pair (a reader-facing string about the partition/structure idea) — your re-voice REPLACES it with **bold** markup; after your pass the seat checker's zero-backticks check must pass.
CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 08 84
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch08-wip/part-eli5-ds84.ts
