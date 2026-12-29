# SEAT ds71 — chapter 07 — lesson 7.1 "Hash Functions: the Direct-Address Growth"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch07-wip/part-eli5-ds71.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch07-wip/pins-ds71.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch07-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The direct-address promise: the key as the index — one read, O(1)
  - THE DIRECT-ADDRESS WITNESS: 49,752 slots for 15 passengers — the honest waste priced
  - THE DIVISION METHOD h(k) = k mod 7 — the engine census: chains of three at slots 0/2/6, pairs at 3/5, lone keys at 1/4 — 5 of 7 collide
  - The multiplication method named honestly (A ≈ 0.618)
  - The good-modulus honesty: a prime not close to a power of two
  - THE BIRTHDAY CENSUS: 23 people, 365 days — 50.7%

MECHANICAL FACTS: 56 blocks, quiz key [0, 1, 0, 3, 4], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 11128 (aim +2-5%, ~11462).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 07 71
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch07-wip/part-eli5-ds71.ts
