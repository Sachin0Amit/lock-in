# SEAT dms36 — chapter 03 — lesson 3.6 "Stored Procedures, Triggers and the SQL-Injection Risk"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch03-wip/part-eli5-dms36.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch03-wip/pins-dms36.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch03-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Functions and procedures: the stored logic
  - The add_fine walk and the function-versus-procedure split
  - Triggers: event, condition, action, begin atomic
  - The quote-break: the injection tautology priced at 5 rows
  - The defense census: parameterize, procedure, least privilege, validate

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - add_fine
  - Gulaab

MECHANICAL FACTS: 51 blocks, quiz key [4, 2, 3, 1, 0], 9 exercise answers pinned, 0 terms.
WORD FLOOR: 7126 (aim +2-5%, ~7339).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 03 36
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch03-wip/part-eli5-dms36.ts
