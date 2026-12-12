# SPEC seat 81 — 'The Creation Idioms' (part files part-jav81-a/b/c.ts, blocks81a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-creation-idioms, number 8.1. Sources: cs-jav-ej3e + cs-jav-tij4e.

**Arc (sections):**
1. Opening — what separates the professional's Java from the student's: not more syntax, better choices. The creation census: how objects come into being, priced door by door.
2. THE STATIC FACTORY (EJ item 1, the 3.1 cash deepened): the conventional names from / of / valueOf / getInstance; THE FIVE WINS priced against the constructor — a NAME (unlike any constructor), no new-object obligation (caching possible), any return TYPE (an interface), instance CONTROL, the provider door; Trail.of("Kalsubai", 1646) building the 3-trail roster (the 4,386-meter census again).
3. THE TELESCOPING PROBLEM (EJ item 2): the Trip constructor growing 2 → 4 → 6 parameters; the 4-arg call Trip("Kalsubai", 500, 12, "Asha") cannot say which number is the fee and which the seats — the ambiguity the compiler cannot catch; the 7.1 silence lesson echoed (a wrong number, not an error).
4. THE BUILDER WALK (EJ item 3): new TripItinerary.Builder("Kalsubai").seats(12).guide("Asha").build() — every parameter NAMED at its call site, the object immutable at the end, the invalid states unrepresentable; THE ITINERARY ARITHMETIC: the trail fee 500 × 12 = 6,000 plus the guide fee 2,400 = 8,400 the honest total.
5. THE CRAFT CLOSE: the utility verdict (EJ item 4: a private constructor for the static-method class — RosterMath); the DI verdict (EJ item 5: pass the resource in, do not reach out); the unnecessary-object census (EJ item 6: the loop-cached box, the concatenation, the autoboxing tax); the obsolete-reference verdict (EJ item 7: a leak the GC cannot see); the cleaner verdict (EJ item 8: finalizers dangerous and slow — the 5.2 try-with-resources was always the answer); THE INTEGER CACHE PIN: valueOf caches −128 to 127 — two boxed 100s compare true, two boxed 200s false; the honest == versus equals answer. OCA lens: the telescoping recognition, the builder choice, the Integer-cache trap are standing exams.

**Pinned witnesses (pins-jav8.txt PIN A):** the five factory wins; the telescoping 2 → 4 → 6; the 4-arg ambiguity; the builder walk; the itinerary 8,400; RosterMath; the DI verdict; the unnecessary objects; the obsolete reference; the cleaner verdict; the Integer cache −128 to 127 (100 true / 200 false); Trail.of with the 4,386 census.

**Quiz key (V-JAV81): [1, 4, 2, 2, 0]**

**Figure plan:** body: (1) THE CREATION DOORS — the constructor door beside the static-factory door, the five wins priced on the factory side; (2) THE TELESCOPING LADDER — the Trip constructor growing 2 → 4 → 6 parameters, the 4-arg call with the ambiguous numbers circled; (3) THE BUILDER WALK — the named call sites chaining to the immutable itinerary (the 8,400 ledger strip). SOLUTION figures: the Integer cache plate (−128 to 127, the two comparisons 100 true / 200 false); the DI bench (the tool handed the ledger vs building its own).

**Illustrations:** Illustration 1 price the constructor against the factory for three club creations; Illustration 2 walk the builder chain and predict the itinerary total. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav81DoorsSvg()`; part-b: `jav81TelescopeSvg()`; part-c: `jav81BuilderSvg()`.

---
