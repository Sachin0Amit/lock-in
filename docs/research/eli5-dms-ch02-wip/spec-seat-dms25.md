# SEAT dms25 — chapter 02 — lesson 2.5 "Codd’s Twelve Rules, Audited"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch02-wip/part-eli5-dms25.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch02-wip/pins-dms25.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch02-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - rule zero first: a system that cannot manage itself relationally cannot satisfy 1-12
  - the representation block (rules 1-6): information, guaranteed access, systematic nulls, the online catalog, the comprehensive sublanguage, view updating
  - the manipulation + independence block (rules 7-12): set-level manipulation, physical and logical independence, integrity independence, distribution independence, nonsubversion
  - the audit on our own film club: the catalog as tables, the 2-promise (key + column), the m9 refusal as rule 10’s witness, the join as rule 5’s proof
  - the cross-references declared: Distributed Systems owns rule 11’s arc, the OS book’s ch.7 file systems own the layer rule 8 insulates
  - the rules as a map, not a courtroom — most real systems score partial, honestly

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - rule zero
  - representation block
  - independence
  - m9
  - sublanguage
  - Distributed Systems

MECHANICAL FACTS: 58 blocks, quiz key [4, 1, 2, 3, 0], 6 exercise answers pinned, 12 terms.
WORD FLOOR: 9025 (aim +2-5%, ~9295).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 02 25
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch02-wip/part-eli5-dms25.ts
