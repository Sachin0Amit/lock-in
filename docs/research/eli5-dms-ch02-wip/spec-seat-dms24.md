# SEAT dms24 — chapter 02 — lesson 2.4 "The Identification Craft: Superkeys to Foreign Keys"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch02-wip/part-eli5-dms24.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch02-wip/pins-dms24.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch02-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - identification as a schema promise: a property of the whole relation, not of any single tuple
  - the patron roster: 5 tuples, 4 attributes, Ravi twice — the name column killed as a key (4 distinct of 5)
  - pid and email the two candidate keys; {pid, name} a superkey only — minimality is the craft
  - the key ladder: superkey → candidate key (minimal) → primary key (chosen) → alternate keys
  - the composite key: screening(hall, hour, film) — 4 tuples over 2 halls × 2 hours, only {hall, hour} identifies a screening
  - the foreign key: loan.mid → member.mid, every borrower ∈ member, the m9 dangling refusal, the schema-diagram arrow and underline conventions

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - patron(
  - Ravi
  - candidate key
  - {hall, hour}
  - m9
  - foreign key

MECHANICAL FACTS: 73 blocks, quiz key [3, 1, 2, 0, 4], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 9474 (aim +2-5%, ~9758).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 02 24
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch02-wip/part-eli5-dms24.ts
