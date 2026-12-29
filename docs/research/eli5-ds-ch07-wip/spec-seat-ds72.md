# SEAT ds72 — chapter 07 — lesson 7.2 "Collision Resolution: Chaining versus Probing"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch07-wip/part-eli5-ds72.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch07-wip/pins-ds72.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch07-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - SEPARATE CHAINING on the seven-slot table — the worst walk 3, the average 1 + α
  - THE OPEN-ADDRESSING REFUSAL: the eighth key probes forever — the α < 1 law witnessed
  - LINEAR PROBING on m = 31 — the probe census averaging 2.0 with Omkar’s 5-probe bill
  - THE PRIMARY CLUSTER of 6 — the clustering disease named; quadratic probing named honestly
  - DOUBLE HASHING on the same table — the census averaging 1.53

MECHANICAL FACTS: 61 blocks, quiz key [1, 2, 0, 4, 0], 6 exercise answers pinned, 8 terms.
WORD FLOOR: 10919 (aim +2-5%, ~11247).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 07 72
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch07-wip/part-eli5-ds72.ts
