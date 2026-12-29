# SEAT ds61 — chapter 06 — lesson 6.1 "The Heap Property and Array Encoding"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch06-wip/part-eli5-ds61.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch06-wip/pins-ds61.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch06-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The debt recited: ch.4’s priority waitlist scanned O(n) per serve — this chapter’s promise
  - The monsoon waitlist census: 10 passengers with priorities, arrival order pinned
  - THE HEAP PROPERTY (max form): every node ≥ its children — the root holds the most urgent; the min form mirrors
  - THE ARRAY ENCODING (ch.5’s B07 kept): parent ⌊i/2⌋, children 2i and 2i + 1
  - The leaf band ⌊n/2⌋ + 1 … n and the height law ⌊log₂ n⌋
  - The root found in one read — O(1)

MECHANICAL FACTS: 52 blocks, quiz key [0, 0, 1, 2, 4], 6 exercise answers pinned, 10 terms.
WORD FLOOR: 10229 (aim +2-5%, ~10536).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 06 61
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch06-wip/part-eli5-ds61.ts
