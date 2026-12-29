# SEAT ds43 — chapter 04 — lesson 4.3 "Expressions: Infix, Prefix, Postfix — Stacks at Work"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch04-wip/part-eli5-ds43.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch04-wip/pins-ds43.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch04-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The notation question: same numbers, different fares (104 against 64)
  - The three forms: infix, postfix, prefix
  - The precedence census: the tiers and the left-to-right tiebreak
  - The shunting yard: the operator stack and the conversion walk
  - The evaluation walk: two pops and a push per operator, one scan

MECHANICAL FACTS: 54 blocks, quiz key [0, 2, 4, 4, 1], 6 exercise answers pinned, 6 terms.
WORD FLOOR: 9377 (aim +2-5%, ~9658).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 04 43
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch04-wip/part-eli5-ds43.ts
