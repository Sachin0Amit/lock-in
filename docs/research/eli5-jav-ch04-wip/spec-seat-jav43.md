# SEAT jav43 — chapter 04 — lesson 4.3 "Generics: the Type-Erasure Honesty"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch04-wip/part-eli5-jav43.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch04-wip/pins-jav43.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the club wants a shelf of trails: an ArrayList of Trail holding 3 trails, an ArrayList of Member holding 5 — the pre-generics world (a shelf of Object, every read a cast, the runtime ClassCastException) priced honestly
  - the parameterized world: the compiler knows the difference — adding a Member to the List of Trail is a compile error naming the type at the line; the reads need no cast (Trail t = trails.get(0))
  - THE ERASURE VERDICT: at runtime both lists print the same class — java.util.ArrayList — the type argument erased; the two-sided honesty (the COMPILER adds the checks, the JVM forgets the parameter; the erased class carries Object, the compiler inserts the cast at the boundary); the raw type’s warning (the pre-generics 2004 form)
  - wildcards + the generic method: List of ? extends Trip accepts a List of DayTrip AND a List of Expedition (the producer side); List of ? super DayTrip writes (the consumer side) — the PECS mnemonic; <T> T firstOf(List of T) returns a Trail without a cast
  - the honesty close: the heap pollution (a lying cast on a raw list surfaces LATER at an unrelated read); erasure keeps the FIRST bound; the bridge method named; ch.6’s collections receive this ground

MECHANICAL FACTS: 68 blocks, quiz key [1, 3, 4, 0, 1], 7 exercise answers pinned, 17 terms.
WORD FLOOR: 10223 (aim +2-5%, ~10529).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 04 43
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch04-wip/part-eli5-jav43.ts
