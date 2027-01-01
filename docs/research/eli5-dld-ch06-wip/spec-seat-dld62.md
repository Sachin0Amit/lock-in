# SEAT dld62 — chapter 06 — lesson 6.2 "Analysis of Clocked Sequential Circuits"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch06-wip/part-eli5-dld62.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch06-wip/pins-dld62.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch06-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - analysis as design run backwards: the four instruments
  - the double-1 detector flagship DA=xB, DB=x, y=xB and its 8-row state table
  - the state diagram with input/output edge labels and the Mealy reading
  - state equations as minterm censuses over (A,B,x)
  - the XOR machine JA=KA=x, JB=KB=A: A(t+1) = x XOR A
  - the two-letter flip-flop input function convention
  - Mealy versus Moore: the 3-state re-encode and the one-clock shift
  - unreachable states as synthesis don’t-cares

MECHANICAL FACTS: 80 blocks, quiz key [1, 3, 0, 2, 4], 6 exercise answers pinned, 6 terms.
WORD FLOOR: 9641 (aim +2-5%, ~9930).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 06 62
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch06-wip/part-eli5-dld62.ts
