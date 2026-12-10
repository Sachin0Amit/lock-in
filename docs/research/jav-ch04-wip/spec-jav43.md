# SPEC seat 43 — 'Generics: the Type-Erasure Honesty' (part files part-jav43-a/b/c.ts, blocks43a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-generics-type-erasure, number 4.3. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the club wants a shelf of trails: an ArrayList of Trail holding 3 trails, an ArrayList of Member holding 5. The pre-generics world (a shelf of Object; every read a cast; the runtime ClassCastException when the wrong object came off the shelf) priced honestly.
2. THE PARAMETERIZED WORLD: the compiler now knows the difference (adding a Member to the List of Trail is a compile error: 'error: no suitable method found for add(Member)'); the reads need no cast (Trail t = trails.get(0)).
3. THE ERASURE VERDICT: at RUNTIME both lists print the same class — java.util.ArrayList — the type argument is ERASED; the two-sided honesty (the COMPILER adds the checks, the JVM forgets the parameter; the erased class carries Object; the compiler inserts the cast at the boundary). The raw type (the pre-generics 2004 form): List raw = new ArrayList(); compiles with a WARNING; every add accepted, every read needs a cast.
4. WILDCARDS + THE GENERIC METHOD: List of ? extends Trip accepts a List of DayTrip AND a List of Expedition (the producer side); List of ? super DayTrip writes (the consumer side) — the PECS mnemonic (Producer Extends, Consumer Super); the generic method <T> T firstOf(List of T) called with the List of Trail returns a Trail without a cast.
5. THE HONESTY CLOSE: the heap pollution (a cast to List of Trail on a raw list lies to the compiler — the pollution surfaces LATER at an unrelated read); the erasure keeps the FIRST bound; the bridge method named; the collections chapter (ch.6) receiving this ground. OCA lens: the erasure trivia, the raw-type warnings, the PECS recognition are standing exams.

**Pinned witnesses (pins-jav4.txt PIN C):** the 3-trail / 5-member lists; THE ERASURE VERDICT (both java.util.ArrayList at runtime); the compile-time refusal message; the raw type's 2004 warning; the cast at the boundary; PECS; the generic method; the heap pollution; the first bound + the bridge method.

**Quiz key (V-JAV43): [1, 3, 4, 0, 1]**

**Figure plan:** body: (1) THE TWO SHELVES — the pre-generics shelf of Object (every read casting, the wrong-object crash) vs the parameterized shelf (the compiler checking at the door); (2) THE ERASURE PLATE — compile time: two distinct types checked; runtime: one erased java.util.ArrayList plate (the type argument struck through); (3) THE PECS BOARD — producer extends (DayTrip + Expedition lists accepted), consumer super (writes). SOLUTION figures: the heap-pollution timeline (the lying cast, the later read surfacing the ClassCastException away from the crime); the generic-method walk (the type parameter on the method, no cast at the call).

**Illustrations:** Illustration 1 read the erasure verdict on both lists and say what each side knows; Illustration 2 route a DayTrip list and an Expedition list through one method with a wildcard. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav43ShelvesSvg()`; part-b: `jav43ErasureSvg()`; part-c: `jav43PecsSvg()`.

---
