# SEAT jav41 — chapter 04 — lesson 4.1 "The Constructor Chain Traced"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-jav-ch04-wip/part-eli5-jav41.ts
PINS: /home/z/my-project/docs/research/eli5-jav-ch04-wip/pins-jav41.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-jav-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the roster grows its first subtype: class Guide extends Member — the two tier-G members Asha and Esha become Guide objects (2 of 5); one bloodline, fields and methods inherited, the private fields inherited but not directly reachable (the ch.1 single-inheritance bet cashed)
  - THE CHAIN TRACED: new Guide("Asha", 34, "Pune", 2400, 412) → super("Asha", 34, "Pune", ’G’, 2400, 412) FIRST — the ch.3 ladder gains its parent rungs, the parent fields set before the child body adds leadCount 3; the compiler’s free super() call when you write none
  - OVERRIDING AND DISPATCH: the Guide discount — annualFee() overridden at 20 percent (2,400 × 0.8 = 1,920, both guides); overriding vs overloading (same signature = the contract re-priced, different = a new door); @Override the typo-catcher; THE DISPATCH VERDICT — Member m = new Guide(...); m.annualFee() runs the GUIDE override (dynamic dispatch on the actual object)
  - THE ABSTRACT WALK: abstract class Trip declares abstract int cost(); DayTrip computes fee × seats (Kalsubai 500 × 12 = 6,000); Expedition adds the 2,500 base (Harishchandragad 450 × 10 + 2,500 = 7,000); abstract = shape without body, instantiation refused
  - the craft close: instanceof and the checked downcast (the ClassCastException refusal priced); Guide.equals calls super.equals FIRST then adds the Guide fields; the protected level’s reason (the ch.3 four-level census cashed); the final class named

MECHANICAL FACTS: 67 blocks, quiz key [1, 0, 3, 4, 4], 7 exercise answers pinned, 12 terms.
WORD FLOOR: 11142 (aim +2-5%, ~11476).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_jav_check_seat.py 04 41
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-jav-ch04-wip/part-eli5-jav41.ts
