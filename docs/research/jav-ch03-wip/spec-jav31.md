# SPEC seat 31 — 'The Constructor Census' (part files part-jav31-a/b/c.ts, blocks31a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-constructor-census, number 3.1. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the roster becomes a TYPE: class Member with the 6 fields (name, age, city, tier, fee, km); the class as a blueprint, the object as an instance; 5 roster members = 5 objects of one class; the two-worlds echo (a Member variable holds a reference to a heap object).
2. THE CONSTRUCTOR CENSUS: THREE constructors — the full 6-arg (new Member("Asha", 34, "Pune", 'G', 2400, 412)), the 3-arg convenience (new Member("Farid", 26, "Pune") with fee 0, km 0 honest defaults), the no-arg; this(...) chaining (the 3-arg CALLS the 6-arg — one initialization path, never duplicated); the compiler's free no-arg constructor that VANISHES the moment you declare any constructor (the honest trap); overloading resolution by signature.
3. THE INITIALIZATION LADDER: (1) static field initializers + static blocks (ONCE per class), (2) instance field initializers (every object), (3) the constructor body — the ladder walked on a live construction; the static member counter: constructing the 5 roster members leaves Member.count == 5 (the class-level field, shared).
4. STATIC FACTORIES (EJ item 1): Trail.of("Kalsubai", 1646) names what it builds; from/of/valueOf the conventional names; the wins priced (names, caching, control over instances) against the constructor; the EJ builder pattern NAMED (the Itinerary.Builder for the multi-optional-argument trip — new Itinerary.Builder("Kalsubai").date(...).seats(...).fee(...).build()) with its full treatment deferred to ch.8.
5. ENCAPSULATION + NULL + Close: private fields + public accessors (getters) + constructors — the access boundary (why the fee field must be private: the set-fee corruption priced); the null reference and NullPointerException (a Member variable not yet constructed); the toString discipline (the honest override "Asha (G, Pune, 412 km)" against Member@1b6d3586 — the identity hash). Forward: two Trail("Kalsubai", 1646) objects meet and the == question arrives. OCA lens: the constructor-order predict-the-output (what prints when the ladder runs), the static-vs-instance trivia, the default-constructor trap.

**Pinned witnesses (pins-jav3.txt PIN A):** 6 fields + 5 roster objects; the 3-constructor census; the 3-arg defaults (fee 0, km 0); this(...) one path; the ladder (static → instance fields → body); the counter 5; static factory names (of/from/valueOf); the default vanishes; NPE; the toString "Asha (G, Pune, 412 km)"; the fee census 10,400 held through the object world.

**Quiz key (V-JAV31): [3, 0, 4, 2, 3]**

**Figure plan:** body: (1) THE BLUEPRINT AND ITS INSTANCES — one Member blueprint plate stamping 5 roster objects, each carrying its 6 fields; (2) THE INITIALIZATION LADDER — three rungs (static once / instance fields every time / constructor body) walked on one construction; (3) THE CONSTRUCTOR CENSUS — the three constructors as three doors into one room (this(...) arrows converging on the 6-arg). SOLUTION figures: the static counter walk (5 constructions, the class-level counter 0 → 5); the encapsulation boundary (private fee inside a wall, the accessor door, the corruption refused at the gate).

**Illustrations:** Illustration 1 construct the roster through all three doors and predict every field; Illustration 2 walk the ladder on one construction with the counter. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav31BlueprintSvg()`; part-b: `jav31LadderSvg()`; part-c: `jav31CensusSvg()`.

---

