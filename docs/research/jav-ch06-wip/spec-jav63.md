# SPEC seat 63 — 'Optional, Named Honestly' (part files part-jav63-a/b/c.ts, blocks63a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-optional-named-honestly, number 6.3. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the null problem priced: the old find-returns (return null when absent) force every caller to remember the check; the forgotten check is the 3.3 NPE; the search that returns null is a contract the type system cannot see.
2. THE OPTIONAL VERDICT: a container that either holds a value or is empty — the type system carries the absence so the caller CANNOT forget; THE THREE FACTORIES: Optional.of (never null — the NPE at the factory door), Optional.ofNullable (the honest one), Optional.empty (the explicit absence).
3. THE FINDFIRST WALKS: the first tier-G guide is Asha (the roster order holds); the first member from Delhi is Divya (Asha Pune, Bala Nashik, Chetan Pune, Divya Delhi — the fourth is first); the first tier-M member is Chetan; a search for a tier-Z member finds nothing — Optional.empty (NOT null, NOT an exception — the empty pipeline verdict).
4. THE CONSUMPTION CENSUS: isPresent / isEmpty (Java 11), ifPresent (the consumer rides the presence), orElse / orElseGet (the fallback — priced on the tier-Z walk), orElseThrow (the exception door — the 5.1 classes reborn); the chaining: optional.map (the transform rides the presence) and flatMap (the nested Optional collapses one level).
5. THE HONESTY CLOSE: the anti-pattern census — never .get() without the check (the blind unwrap), never a field, never a parameter (the three doors never to open); the EJ item 55 verdict: return optionals judiciously — the return type where absence is a normal outcome, never for fields, never for parameters, never as map keys; the primitives honesty: OptionalInt / OptionalDouble / OptionalLong for the primitive streams (the 4.3 two-worlds echo — an Optional of Integer is a box). OCA lens: the factory recognition, the orElse-versus-orElseGet distinction, the anti-pattern recognition are standing exams.

**Pinned witnesses (pins-jav6.txt PIN C):** the null problem; the Optional verdict; the three factories; Asha the first guide / Divya the first Delhi member / Chetan the tier-M; the tier-Z empty verdict; the consumption census; the anti-pattern census; EJ item 55; map/flatMap; OptionalInt/OptionalDouble/OptionalLong.

**Quiz key (V-JAV63): [4, 0, 3, 2, 2]**

**Figure plan:** body: (1) THE ABSENCE CARRIED — the null-return world (the caller forgetting the check, the NPE) versus the Optional box (the presence or the emptiness in the type); (2) THE FINDFIRST WALK — the roster order with the first guide (Asha) and the first Delhi member (Divya) marked, the tier-Z search landing in the empty box; (3) THE CONSUMPTION BOARD — the isPresent/isEmpty/ifPresent/orElse/orElseThrow doors as a panel. SOLUTION figures: the orElse fallback ladder (the tier-Z walk returning the fallback); the flatMap collapse (the nested Optional flattened one level).

**Illustrations:** Illustration 1 route three searches through findFirst and predict the box each returns; Illustration 2 price the orElse/orElseGet distinction on the tier-Z walk. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav63AbsenceSvg()`; part-b: `jav63FindFirstSvg()`; part-c: `jav63BoardSvg()`.

---
