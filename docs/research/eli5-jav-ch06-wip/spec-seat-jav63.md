# SEAT jav63 — chapter 06 — lesson 6.3 "Optional, Named Honestly"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch06-wip/part-eli5-jav63.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch06-wip/pins-jav63.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the null problem priced: the old find-returns force every caller to remember the check; the forgotten check is the 3.3 NPE; the search that returns null is a contract the type system cannot see
  - THE OPTIONAL VERDICT: a container that either holds a value or is empty — the type system carries the absence so the caller CANNOT forget; THE THREE FACTORIES: Optional.of (never null — the NPE at the factory door), Optional.ofNullable (the honest one), Optional.empty (the explicit absence)
  - THE FINDFIRST WALKS: the first tier-G guide is Asha (the roster order holds); the first member from Delhi is Divya (the fourth is first); the first tier-M member is Chetan; a tier-Z search finds nothing — Optional.empty (NOT null, NOT an exception)
  - the consumption census: isPresent / isEmpty (Java 11), ifPresent (the consumer rides the presence), orElse / orElseGet (the fallback priced on the tier-Z walk), orElseThrow (the exception door — the 5.1 classes reborn); the chaining: map (the transform rides the presence) and flatMap (the nested Optional collapses one level)
  - the honesty close: the anti-pattern census — never .get() without the check, never a field, never a parameter; the EJ item 55 verdict: return optionals judiciously — never for fields, never for parameters, never as map keys; the primitives honesty: OptionalInt / OptionalDouble / OptionalLong (an Optional of Integer is a box)

MECHANICAL FACTS: 63 blocks, quiz key [4, 0, 3, 2, 2], 6 exercise answers pinned, 16 terms.
WORD FLOOR: 9651 (aim +2-5%, ~9940).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 06 63
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch06-wip/part-eli5-jav63.ts
