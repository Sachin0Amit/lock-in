# SPEC seat 41 — 'The Constructor Chain Traced' (part files part-jav41-a/b/c.ts, blocks41a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-constructor-chain-traced, number 4.1. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the roster grows its first subtype: class Guide extends Member (the two tier-G members Asha and Esha become Guide objects — 2 of 5). The ch.1 bet cashed: one bloodline; what extends actually does (fields + methods inherited; the private fields inherited but not directly reachable).
2. THE CHAIN TRACED: new Guide("Asha", 34, "Pune", 2400, 412) → super("Asha", 34, "Pune", 'G', 2400, 412) FIRST (the ch.3 ladder gains its parent rungs — super's fields set before the child body); the Guide body adds leadCount 3; the compiler's FREE super() call when you write none.
3. OVERRIDING AND DISPATCH: the Guide discount — annualFee() overridden at 20 percent (2,400 × 0.8 = 1,920, Asha and Esha both); overriding vs overloading (SAME signature = re-priced contract, DIFFERENT = a new door); @Override the annotation that turns typos into compile errors; THE DISPATCH VERDICT: Member m = new Guide(...); m.annualFee() runs the GUIDE override (dynamic dispatch on the actual object) — polymorphism priced on the club.
4. THE ABSTRACT WALK: abstract class Trip declares abstract int cost(); DayTrip computes fee × seats (Kalsubai 500 × 12 = 6,000); Expedition adds the 2,500 base (Harishchandragad 450 × 10 + 2,500 = 7,000); abstract = shape without body, instantiation refused.
5. THE CRAFT CLOSE: instanceof and the checked downcast (the ClassCastException refusal priced); the equals inheritance craft (Guide.equals calls super.equals FIRST, then adds the Guide fields); the protected level's reason (the ch.3 four-level census cashed); the final class named. OCA lens: the constructor-order predict-the-output with super, the override-vs-overload recognition, the dispatch questions are standing exams; the AP CS A inheritance units ride here.

**Pinned witnesses (pins-jav4.txt PIN A):** the Guide census 2 of 5; super FIRST; the chain walk; the discount 1,920 both; the dispatch verdict; override vs overload; @Override; DayTrip 6,000 / Expedition 7,000; instanceof/cast; super.equals; the 4 levels.

**Quiz key (V-JAV41): [1, 0, 3, 4, 4]**

**Figure plan:** body: (1) THE PARENT RUNGS — the ch.3 ladder drawn with the super rungs inserted (the Guide construction walking Member's ladder first); (2) THE DISPATCH ARROW — Member m → the Guide object on the heap → the Guide's annualFee() plate (1,920), the parent plate (2,400) greyed; (3) THE ABSTRACT SHAPE — the Trip plate with the hollow cost(), DayTrip and Expedition filling it (6,000 / 7,000). SOLUTION figures: the override-vs-overload bench (same signature / different signature); the downcast gate (the instanceof check before the cast, the ClassCastException refusal).

**Illustrations:** Illustration 1 trace the Guide construction rung by rung; Illustration 2 walk the dispatch on both guides and predict the fee output. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav41RungsSvg()`; part-b: `jav41DispatchSvg()`; part-c: `jav41AbstractSvg()`.

---
