# SEAT jav23 — chapter 02 — lesson 2.3 "Strings’ Immutability Discipline"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch02-wip/part-eli5-jav23.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch02-wip/pins-jav23.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the immutability contract: every String method RETURNS a new string, the original untouched — "Rajgad".toUpperCase() → "RAJGAD", the original stays
  - the design bet and its price: the pool can exist, sharing is safe, hash codes cache — but a loop of + manufactures discarded temporaries
  - the pool and the equality trap: literals intern ("Kalsubai" used twice is one object), new String never interns, == compares references while equals compares content — the classic predict-the-output
  - the method census on the trail names: length 8/6/16, charAt the two ends, substring(0, 10) = "Harishchan" (0-inclusive, 10-exclusive), indexOf("chandra") = 6, equalsIgnoreCase
  - the parse and format walks: Integer.parseInt("412") = 412 (the NumberFormatException risk), String.format with %s %d, printf with %.2f → 304.00
  - StringBuilder: 5 trail appends on ONE builder (34 chars joined) against 5 discarded temporaries — when the builder wins (loops) and when + is fine (one expression)

MECHANICAL FACTS: 82 blocks, quiz key [1, 3, 3, 0, 3], 6 exercise answers pinned, 8 terms.
WORD FLOOR: 7952 (aim +2-5%, ~8190).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 02 23
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch02-wip/part-eli5-jav23.ts
