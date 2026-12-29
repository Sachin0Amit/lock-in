# SEAT jav24 — chapter 02 — lesson 2.4 "Arrays, 2D Arrays and the IO Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch02-wip/part-eli5-jav24.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch02-wip/pins-jav24.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the 1D walk: int[] km = {412, 265, 388, 154, 301} — fixed size at creation (the honest size law), 0-based indexing, km[5] → ArrayIndexOutOfBoundsException (the fence)
  - the aggregate walk: sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya); the enhanced for-each; Arrays.toString and Arrays.sort (the utility bench)
  - the two-worlds echo: an int[] holds VALUES, a String[] holds REFERENCES — the null slot priced
  - the 2D walk (the AP craft): trips[3][2] = {{7, 5}, {2, 4}, {2, 3}} — trips[0][1] = 5 (Kalsubai 2026); the 2026 column 12 (ch.1’s pin held), the 2025 column 11, rows 12/6/5, grand 23
  - row-major vs column-major traversal (the same 6 values, two orders); the row-length honesty trips[r].length; jagged rows legal
  - the IO census: Scanner on System.in (nextInt, nextLine, the newline trap), println, printf with %d %s %.2f

MECHANICAL FACTS: 61 blocks, quiz key [2, 0, 3, 3, 2], 7 exercise answers pinned, 13 terms.
WORD FLOOR: 8971 (aim +2-5%, ~9240).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 02 24
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch02-wip/part-eli5-jav24.ts
