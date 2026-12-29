# SEAT ds23 — chapter 02 — lesson 2.3 "Strings as Structures"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch02-wip/part-eli5-ds23.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch02-wip/pins-ds23.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch02-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The length question: where does a string end?
  - The NUL sentinel: len + 1 bytes, the O(n) walk
  - The length prefix: the O(1) read at the same byte price
  - The sentinel trap: an embedded NUL truncates silently
  - The two verdicts: O(1) length against a byte per string

MECHANICAL FACTS: 66 blocks, quiz key [4, 2, 0, 1, 2], 7 exercise answers pinned, 7 terms.
WORD FLOOR: 10244 (aim +2-5%, ~10551).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 02 23
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch02-wip/part-eli5-ds23.ts
