# SEAT dms22 — chapter 02 — lesson 2.2 "The Relational Algebra, Proved"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch02-wip/part-eli5-dms22.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch02-wip/pins-dms22.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch02-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the unary pair: σ selection — Pune 2 (Ana, Cara), Delhi 2 (Bala, Esha), predicates compounding with ∧ ∨ ¬
  - π projection — name 5 values, city the 5-to-3 collapse (Pune, Delhi, Nashik), genre 3 — the set-dedup witness
  - the set operations: ∪ the union 4 (m1, m2, m3, m5) under the arity discipline; − the difference {m5}, Esha the alone witness
  - × the cartesian product 25 (5 × 5) and ⋈ the natural join 5 — Cara doubled (the duplication witness), Esha dropped (the drop-out witness)
  - the closure law: every output a relation again — π over σ over ⋈ composes like arithmetic
  - ρ the rename and ← the assignment: temporaries named honestly, the expression census proved on the club

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - Pune
  - Pune, Delhi, Nashik
  - arity
  - 25
  - Cara
  - m5

MECHANICAL FACTS: 93 blocks, quiz key [2, 3, 4, 1, 0], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 9740 (aim +2-5%, ~10032).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 02 22
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch02-wip/part-eli5-dms22.ts
