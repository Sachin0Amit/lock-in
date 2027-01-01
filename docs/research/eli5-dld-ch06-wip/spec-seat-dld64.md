# SEAT dld64 — chapter 06 — lesson 6.4 "The Counter Design Procedure"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch06-wip/part-eli5-dld64.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch06-wip/pins-dld64.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch06-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the condensed design procedure as the sequential twin of 4.1’s six-step discipline
  - the 4-bit binary counter canon and the T law TAk = product of all lower bits (16/16)
  - the reflected-Gray 6-state counter flagship with JK flip-flops
  - the six winning equations J2=Q1Q0, K2=Q1′Q0′, J1=Q0, K1=Q1Q0′, J0=Q2′, K0=Q2Q1 (10 literals, zero inverters)
  - self-correction and lockout: the one-pulse witnesses 010->001 and 101->111
  - the D-route trio and the honest 13-vs-10 comparison
  - the mod-N flip-flop census m = ceil(log2 N)

MECHANICAL FACTS: 94 blocks, quiz key [0, 4, 2, 3, 1], 7 exercise answers pinned, 11 terms.
WORD FLOOR: 12766 (aim +2-5%, ~13148).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 06 64
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch06-wip/part-eli5-dld64.ts
