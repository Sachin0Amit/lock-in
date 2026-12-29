# SEAT ds81 — chapter 08 — lesson 8.1 "The Graph Idea and Its Vocabulary"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch08-wip/part-eli5-ds81.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch08-wip/pins-ds81.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch08-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The network arrives: the 8 stations as vertices, the 11 tracks as edges — the map IS the drawing
  - The vocabulary census: vertex, edge, degree, adjacency, path, cycle, connected, component
  - THE HANDSHAKE: the degree census sums to 22 = 2E — six odd stations, two even
  - THE CYCLE WITNESS: the ring of five — the loop the tree forbids; the cycle rank E − V + 1 = 4
  - The connectivity census: one component — 7 merging unions, 4 refused
  - The Discrete Mathematics cross-reference: the theory owned across the shelf

MECHANICAL FACTS: 51 blocks, quiz key [0, 1, 0, 2, 4], 7 exercise answers pinned, 14 terms.
WORD FLOOR: 9111 (aim +2-5%, ~9384).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 08 81
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch08-wip/part-eli5-ds81.ts
