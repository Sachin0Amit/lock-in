# SEAT alg53 — chapter 05 — lesson 5.3 "Augmenting Structures: Order Statistics and Intervals"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch05-wip/part-eli5-alg53.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch05-wip/pins-alg53.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch05-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The augmentation principle: one extra field, subtree-local, maintained in O(1) under rotation — the guaranteed tree from 5.2 taught to carry data
  - The size-augmented witness (20, 8, 26, 3, 12, 23, 31): sizes {20:7, 8:3, 26:3, leaves 1} — order-statistic trees answer select and rank at O(lg n)
  - The select walks: select(4) = 20 (the root, left size 3), select(2) = 8 (i = 2 = 1 + 1), select(6) = 26 — three cases priced
  - The rank walks: rank(23) = 5, rank(12) = 3, rank(31) = 7 — the accumulator adds left-subtree sizes plus one per right turn
  - The rotation audit: after the root rotation the sizes re-derive ONLY at the two touched nodes (8 → 7, 20 → 5) — five chips untouched, the O(1) claim honest
  - Interval trees: max-high augmentation on the six intervals [4,9],[1,6],[16,21],[8,12],[19,24],[11,15] — overlap queries [7,10] → {[4,9],[8,12]}, [13,18] → {[11,15],[16,21]}, [5,5] → {[1,6],[4,9]}, [22,26] → {[19,24]}


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 62 blocks, quiz key [0, 2, 3, 1, 4], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 11856 (aim +2-5%, ~12211).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 05 53
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch05-wip/part-eli5-alg53.ts
