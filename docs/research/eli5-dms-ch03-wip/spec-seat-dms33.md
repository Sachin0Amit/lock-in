# SEAT dms33 — chapter 03 — lesson 3.3 "The Function Census: Math, Text, Date, Aggregates"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch03-wip/part-eli5-dms33.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch03-wip/pins-dms33.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch03-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The toolbox: scalar versus aggregate functions
  - The math family: abs, round, ceil, floor, mod, power
  - The text family: concat, upper, length, substring, replace, trim
  - The date family: year, month, day, datediff, date_format, curdate
  - The aggregate five over the fee ledger, with the retention honesty

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - 510

MECHANICAL FACTS: 70 blocks, quiz key [1, 2, 3, 0, 1], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 10279 (aim +2-5%, ~10587).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 03 33
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch03-wip/part-eli5-dms33.ts
