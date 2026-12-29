# SEAT ds73 — chapter 07 — lesson 7.3 "The Load-Factor Arithmetic and Rehashing"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch07-wip/part-eli5-ds73.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch07-wip/pins-ds73.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch07-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE LOAD FACTOR α = n/m — 15/31 ≈ 0.48, the honest half-full register
  - THE PROBE-COST FORMULA 1/(1 − α) ≈ 1.94 — the witnesses ride the bound
  - The chaining bill 1 + α — 3.14 over-full, 1.48 grown
  - REHASHING 7 → 31 — every key re-seated once, the honest slot-25 census
  - The growth law: the amortized honesty keeps every insert O(1) on average

MECHANICAL FACTS: 51 blocks, quiz key [2, 0, 3, 0, 4], 6 exercise answers pinned, 7 terms.
WORD FLOOR: 10997 (aim +2-5%, ~11327).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 07 73
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch07-wip/part-eli5-ds73.ts
