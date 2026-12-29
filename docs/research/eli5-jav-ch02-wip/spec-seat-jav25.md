# SEAT jav25 — chapter 02 — lesson 2.5 "Searching, Sorting and Recursion in Java"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch02-wip/part-eli5-jav25.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch02-wip/pins-jav25.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the standing division of labor: the Algorithms shelf owns the theory (the O proofs, the merge proof); this seat owns the JAVA of the loops on the km array
  - linear search: 388 found at index 2 after 3 comparisons; 154 at index 3 after 4; 412 the best case at 1; O(n)
  - binary search on the sorted ledger: 301 found at mid 2 with 1 comparison, 154 in 2 probes; O(log n) — on 1,000,000 sorted entries at most 20 probes; the sorted precondition as the law
  - the sorting census: selection sort on {412, 265, 388, 154, 301} in 4 passes with 3 swaps → {154, 265, 301, 388, 412}; insertion sort the swap-adjacent walk to the same result; merge sort named with its split census (5 → 2 + 3 → singles, 3 levels) with the proof left to Algorithms; Arrays.sort the industrial answer
  - recursion: the 5-call sum (412 + 265 + 388 + 154 + 301 = 1,520 with the base case + 4 unwinds) drawn as a call stack; 5! = 120 down the ladder
  - the base-case law: without a floor, StackOverflowError; the Fibonacci caution (the naive tree recomputes fib(2) three times — the exponential honesty)

MECHANICAL FACTS: 66 blocks, quiz key [4, 4, 0, 3, 1], 6 exercise answers pinned, 17 terms.
WORD FLOOR: 9185 (aim +2-5%, ~9460).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 02 25
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch02-wip/part-eli5-jav25.ts
