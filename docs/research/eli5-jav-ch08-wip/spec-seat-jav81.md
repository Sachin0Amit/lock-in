# SEAT jav81 — chapter 08 — lesson 8.1 "The Creation Idioms"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch08-wip/part-eli5-jav81.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch08-wip/pins-jav81.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the creation census: how objects come into being, priced door by door; THE STATIC FACTORY (EJ item 1, the 3.1 cash deepened): from / of / valueOf / getInstance the conventional names; THE FIVE WINS priced against the constructor — a NAME (unlike any constructor), no new-object obligation (caching possible), any return TYPE (an interface), instance CONTROL, the provider door; Trail.of building the 3-trail roster (the 4,386-meter census again)
  - THE TELESCOPING PROBLEM (EJ item 2): the Trip constructor growing 2 → 4 → 6 parameters; the 4-arg call cannot say which number is the fee and which the seats — the ambiguity the compiler cannot catch (the 7.1 silent-wrong-number echo)
  - THE BUILDER WALK (EJ item 3): every parameter NAMED at its call site, the object immutable at the end, the invalid states unrepresentable; THE ITINERARY ARITHMETIC: the trail fee 500 × 12 = 6,000 plus the guide fee 2,400 = 8,400 the honest total
  - the craft close: the utility verdict (EJ item 4: a private constructor for the static-method class — RosterMath, the instantiation refusal at the door); the DI verdict (EJ item 5: pass the resource in, do not reach out); the unnecessary-object census (EJ item 6: the loop-cached box, the concatenation, the autoboxing tax); the obsolete-reference verdict (EJ item 7: a leak the GC cannot see); the cleaner verdict (EJ item 8: finalizers dangerous and slow — the 5.2 try-with-resources was always the answer)
  - THE INTEGER CACHE PIN: valueOf caches −128 to 127 — two boxed 100s compare true (cached), two boxed 200s compare false (fresh); the honest == for primitives, equals for boxes

MECHANICAL FACTS: 65 blocks, quiz key [1, 4, 2, 2, 0], 7 exercise answers pinned, 8 terms.
WORD FLOOR: 10111 (aim +2-5%, ~10414).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 08 81
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch08-wip/part-eli5-jav81.ts
