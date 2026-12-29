# SEAT jav33 — chapter 03 — lesson 3.3 "Records and the Package Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch03-wip/part-eli5-jav33.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch03-wip/pins-jav33.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch03-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the honest data carrier: record Trail(String name, int altitude, int fee) {} — one line writes fields, accessors, equals, hashCode, toString, deconstruction
  - the record census: SIX generated artifacts — the constructor, the component-style accessors (name(), altitude(), fee() — NOT getters), equals, hashCode, toString "Trail[name=Kalsubai, altitude=1646, fee=500]"; the 3.2 verdict cashed: the bug class is dead on a record
  - the compact constructor: validation without a parameter list — if (altitude <= 0) throw new IllegalArgumentException; the implicitly final components (records are immutable data carriers)
  - the package census: package stc.roster with the matching directory; the import census (single-type and on-demand, the ambiguity trap); the FOUR access levels (private, package-private, protected, public)
  - the JAR census: jar cvf roster.jar stc/roster/*.class, the manifest, the classpath walk java -cp roster.jar stc.roster.RosterMain; javadoc from the /** ... */ doc comments
  - the 8-object closing census: 5 Member objects + 3 Trail records walking the chapter

MECHANICAL FACTS: 63 blocks, quiz key [4, 1, 0, 2, 4], 6 exercise answers pinned, 5 terms.
WORD FLOOR: 9396 (aim +2-5%, ~9677).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 03 33
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch03-wip/part-eli5-jav33.ts
