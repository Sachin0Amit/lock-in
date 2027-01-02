# SEAT dms11 — chapter 01 — lesson 1.1 "Why Files Stop Being Enough"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch01-wip/part-eli5-dms11.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch01-wip/pins-dms11.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch01-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the two-file roster: payroll.txt and benefits.txt, 12 rows, 6 duplicated addresses
  - the update anomaly walked: one move, two copies, one missed — the disagreement witness
  - the duplication census: d copies priced — every update touches d, one miss disagrees
  - the file-problem census: redundancy, inconsistency, isolation
  - the echo census: atomicity, security, integrity named honestly
  - the database contract: one fact stored once

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - payroll.txt
  - benefits.txt
  - 12 rows
  - 6 duplicated
  - d = 2
  - isolation

MECHANICAL FACTS: 57 blocks, quiz key [1, 2, 3, 0, 4], 6 exercise answers pinned, 10 terms.
WORD FLOOR: 8736 (aim +2-5%, ~8998).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 01 11
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch01-wip/part-eli5-dms11.ts
