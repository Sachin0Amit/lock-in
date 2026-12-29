# SEAT jav83 — chapter 08 — lesson 8.3 "The Pitfalls Census and the Ecosystem"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch08-wip/part-eli5-jav83.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch08-wip/pins-jav83.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE NULL-RETURN PITFALL (EJ item 54, 6.3 cashed): find returning null forces the check on every caller — one forgotten check is the 3.3 NPE; the Optional door makes the absence visible in the type; THE EMPTY-RETURN CENSUS: return an empty collection, never null — the empty roster is a 0-row list; the caller’s for-each rides empty cleanly
  - THE BOXED-COMPARISON PITFALL: == on boxed types compares REFERENCES — two Integer 200s are false (the 8.1 cache again), two 100s true; the honest == for primitives, equals for boxes; THE CONCATENATION VERDICT (EJ item 63): a loop building one String from thousands of appends re-copies the growing buffer — the quadratic cost; the StringBuilder the linear answer
  - THE FLOAT-EXACTNESS ECHO (EJ item 60, ch.2 cashed): never float or double for exact answers — 0.1 + 0.2 = 0.30000000000000004; the rupee ledger priced in integers
  - THE INTERFACE-REFERENCE VERDICT (EJ item 64): refer to objects by their interfaces — the List variable declared as List whatever the implementation; THE VARARGS HONESTY (EJ item 53): the hidden array creation behind every call — no varargs on the performance-critical path
  - THE ECOSYSTEM TOUR: the build census — Maven (the pom.xml, convention over configuration, 2004) and Gradle (the build.gradle, incremental builds, the Kotlin/Groovy DSL, 2012) named as the two standard doors; the dependency coordinates (the group / artifact / version triple); the test census — JUnit the standard frame: @Test (the 5.3 annotation cashed), the assertion census, the arrange-act-assert discipline, the red-green-refactor cycle; the coverage honesty (what ran is not what was checked); the assert verdict (the −ea debug door versus the test frame)

MECHANICAL FACTS: 71 blocks, quiz key [0, 3, 4, 1, 1], 7 exercise answers pinned, 15 terms.
WORD FLOOR: 10850 (aim +2-5%, ~11175).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 08 83
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch08-wip/part-eli5-jav83.ts
