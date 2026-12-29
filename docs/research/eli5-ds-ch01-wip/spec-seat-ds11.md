# SEAT ds11 — chapter 01 — lesson 1.1 "Why Organisation Beats Brute Force"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch01-wip/part-eli5-ds11.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch01-wip/pins-ds11.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch01-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The linear scan: one probe per passenger, the line walked honestly
  - The sort-honesty: a PNR-sorted manifest buys PNR search only
  - The binary walk: halve the ledger, probe the mid, verdict every step
  - The worst-case law: the 15-roster answered in 4 probes
  - The scale honesty: twenty times the passengers for 5 extra probes

MECHANICAL FACTS: 61 blocks, quiz key [2, 0, 3, 1, 0], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 7872 (aim +2-5%, ~8108).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 01 11
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch01-wip/part-eli5-ds11.ts
