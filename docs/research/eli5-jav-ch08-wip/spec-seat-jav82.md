# SEAT jav82 — chapter 08 — lesson 8.2 "The Immutability Playbook"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch08-wip/part-eli5-jav82.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch08-wip/pins-jav82.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE RECIPE CASHED (EJ item 17 promoted from 7.3 into the creation craft): (1) no setters; (2) all fields final; (3) the class final OR private constructors + factories; (4) defensive copies for any mutable interior
  - THE BENEFITS CENSUS: immutable objects are SIMPLE (one state, forever), THREAD-SAFE (the 7.3 verdict), FREELY SHARED (no defensive copies needed on read) — and the design cost priced honestly (a new object per change)
  - THE EXPOSURE BUG: a Trip carrying a mutable List of 3 trails exposed through its getter; a caller adds a 4th — the census reads 4 where the construction pinned 3; the silent corruption priced; THE DEFENSIVE-COPY FIX (EJ item 50): the getter returns List.of(trails) — the caller’s add refused with an exception (the loud refusal preferred); the constructor-side copy too (copy in, copy out — both doors guarded)
  - THE EQUALS/HASHCODE CRAFT DEEPENED (EJ items 10-11, the 3.2 proof cashed): the 5 laws + the hashCode law; the recipe — the SAME fields both sides, Objects.hash for the composite, getClass for the strict; equals on (name, altitude) for Trail — two Kalsubai 1,646 trails equal
  - THE RECORD VERDICT (3.3 cashed): a record IS the playbook in one line (final components, no setters, equals/hashCode generated free); THE WITH-PATTERN: itinerary.withSeats(14) returns a NEW itinerary 500 × 14 + 2,400 = 9,400, the old 8,400 untouched

MECHANICAL FACTS: 53 blocks, quiz key [4, 3, 1, 0, 2], 7 exercise answers pinned, 10 terms.
WORD FLOOR: 9641 (aim +2-5%, ~9930).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 08 82
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch08-wip/part-eli5-jav82.ts
