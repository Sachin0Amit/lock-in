# SEAT dms23 — chapter 02 — lesson 2.3 "Relational Calculus: the Tuple and Domain Flavors"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch02-wip/part-eli5-dms23.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch02-wip/pins-dms23.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch02-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the procedural against the declarative: the algebra says HOW, the calculus says WHAT
  - the tuple flavor: { t | t ∈ loan ∧ t.due = 03-02 } — the walk computed, 2 loans (Sahib m1, Vastra m3)
  - the domain flavor: ⟨f⟩ under ∃m,g,d — the same 2 films from the shared attribute, attributes bound where tuples ranged
  - the free-variable discipline: what is not bound is the answer
  - the completeness equivalence: every algebra expression has a calculus mirror and back — the σ/π/⋈ mirrors written out
  - the quantifier census: ∈ and ∃ so far, the ∀ of the universal shown on the no-loan walk, the safety boundary named

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - 03-02
  - Sahib
  - Vastra
  - domain
  - completeness
  - ∃

MECHANICAL FACTS: 66 blocks, quiz key [3, 1, 0, 4, 2], 6 exercise answers pinned, 14 terms.
WORD FLOOR: 9913 (aim +2-5%, ~10210).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 02 23
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch02-wip/part-eli5-dms23.ts
