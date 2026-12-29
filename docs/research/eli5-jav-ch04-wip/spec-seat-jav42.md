# SEAT jav42 — chapter 04 — lesson 4.2 "Interfaces and Default Methods"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch04-wip/part-eli5-jav42.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch04-wip/pins-jav42.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the club’s contracts: Permitted (boolean canLead()) and Refundable (the refund policy); the implements walk — class Guide extends Member implements Permitted, ONE bloodline, MANY contracts (the ch.1 diamond bet cashed in code)
  - the interface shape: methods implicitly public abstract; fields implicitly public static final (MAX_SEATS = 24 in the contract); the abstract-class-vs-interface census (state + one bloodline vs no state + many contracts + defaults since Java 8)
  - DEFAULT METHODS: the Java 8 evolution problem (adding a method to a published interface would break every implementor) solved by the default keyword; the walk refundPercent(8) = 100 (full), refundPercent(3) = 50 (half)
  - THE DIAMOND OF DEFAULTS: two interfaces both default refundPercent → the implementing class MUST override (the compiler refuses the ambiguity); the resolution walk (the class picks, or delegates as Refundable.super.refundPercent(days)); the ch.1 diamond-of-state contrast — interfaces carry no state, so only the method diamond exists and it is resolved explicitly
  - the functional + sealed census: exactly ONE abstract method (Runnable, Comparator, the club’s Permitted; @FunctionalInterface verifies); sealed interface Permitted permits Guide, Trekker (Java 17 — the subtypes enumerated, the surprise subclass refused at compile time); the roster implements census (Guide: 2 contracts; the ordinary Trekker: Refundable only)

MECHANICAL FACTS: 62 blocks, quiz key [3, 4, 2, 1, 2], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 8602 (aim +2-5%, ~8860).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 04 42
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch04-wip/part-eli5-jav42.ts
