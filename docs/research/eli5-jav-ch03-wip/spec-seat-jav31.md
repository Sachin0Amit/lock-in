# SEAT jav31 — chapter 03 — lesson 3.1 "The Constructor Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch03-wip/part-eli5-jav31.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch03-wip/pins-jav31.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch03-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the roster becomes a type: class Member with 6 fields (name, age, city, tier, fee, km) — 5 roster objects from one blueprint; a Member variable holds a reference to a heap object (the ch.2 two-worlds echo)
  - the THREE-constructor census: the full 6-arg, the 3-arg convenience (fee 0, km 0 honest defaults), the no-arg — this(...) chaining keeps ONE initialization path; the compiler’s free no-arg vanishes the moment you declare any constructor
  - the initialization ladder: static field initializers + static blocks ONCE per class → instance field initializers every object → the constructor body; the static member counter: 5 constructions leave Member.count == 5
  - static factories (EJ item 1): Trail.of("Kalsubai", 1646) names what it builds; from/of/valueOf the conventional names; the wins priced (names, caching, instance control); the EJ builder named with its full treatment at ch.8
  - encapsulation: private fields + public accessors + constructors — the fee-corruption priced at the boundary; the null reference and NullPointerException; the toString discipline (the honest "Asha (G, Pune, 412 km)" against Member@1b6d3586)
  - the fee census 10,400 held through the object world (the ch.2 pin riding the constructors)

MECHANICAL FACTS: 63 blocks, quiz key [3, 0, 4, 2, 3], 6 exercise answers pinned, 7 terms.
WORD FLOOR: 9598 (aim +2-5%, ~9885).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 03 31
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch03-wip/part-eli5-jav31.ts
