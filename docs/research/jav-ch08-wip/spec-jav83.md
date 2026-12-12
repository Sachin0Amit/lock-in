# SPEC seat 83 — 'The Pitfalls Census and the Ecosystem' (part files part-jav83-a/b/c.ts, blocks83a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-pitfalls-census-ecosystem, number 8.3. Sources: cs-jav-ej3e + cs-jav-tij4e.

**Arc (sections):**
1. Opening — the traps that survive code review, collected into one census with one fix each. THE PITFALLS TABLE: six traps, six fixes.
2. THE NULL-RETURN PITFALL (EJ item 54, 6.3 cashed): find returning null forces the check on every caller — one forgotten check is the 3.3 NPE; the Optional door makes the absence visible in the type. THE EMPTY-RETURN CENSUS: return an empty collection, never null — the empty roster is a 0-row list; the caller's for-each rides empty cleanly.
3. THE BOXED-COMPARISON PITFALL: == on boxed types compares REFERENCES — two Integer 200s are false (the 8.1 cache again), two 100s true; the honest == is for primitives, equals for boxes. THE CONCATENATION VERDICT (EJ item 63): a loop building one String from thousands of appends re-copies the growing buffer — the quadratic cost; the StringBuilder the linear answer. THE FLOAT-EXACTNESS ECHO (EJ item 60, ch.2 cashed): never float or double for exact answers — 0.1 + 0.2 = 0.30000000000000004; the rupee ledger priced in integers.
4. THE INTERFACE-REFERENCE VERDICT (EJ item 64): refer to objects by their interfaces — the List variable declared as List whatever the implementation (the 6.1 census cashed into the declaration discipline). THE VARARGS HONESTY (EJ item 53): the array creation behind every call — no varargs on the performance-critical path.
5. THE ECOSYSTEM TOUR: the build census — Maven (the pom.xml, convention over configuration, 2004) and Gradle (the build.gradle, incremental builds, the Kotlin/Groovy DSL, 2012) named as the two standard doors; the dependency coordinates (the group / artifact / version triple). The test census — JUnit the standard frame: @Test (the 5.3 annotation cashed) marking a method as a test; the assertion census (assertEquals, assertTrue, assertThrows); the arrange-act-assert discipline; the red-green-refactor cycle; the coverage honesty (what ran is not what was checked). The assert verdict: assert in production code is a debug door (the −ea flag); the test frame is the honest door. OCP lens: the boxed comparison, the null-versus-empty recognition are standing exams.

**Pinned witnesses (pins-jav8.txt PIN C):** the six traps with their fixes; the null return vs the Optional door; empty never null; the boxed comparison (200 false / 100 true); the quadratic loop vs the linear builder; 0.1 + 0.2 = 0.30000000000000004; the interface variable; the hidden array; Maven 2004 / Gradle 2012; the JUnit census (@Test, the assertions, arrange-act-assert, red-green-refactor); the −ea debug door; the coverage honesty.

**Quiz key (V-JAV83): [0, 3, 4, 1, 1]**

**Figure plan:** body: (1) THE PITFALLS TABLE — six traps and their fixes drawn as a bench; (2) THE BUILD DOORS — Maven's pom.xml beside Gradle's build.gradle, the dependency coordinates triple; (3) THE TEST CYCLE — the red-green-refactor loop with arrange-act-assert inside. SOLUTION figures: the boxed-comparison plate (the cache −128 to 127, 100 true / 200 false); the concatenation cost ladder (the quadratic copies vs the linear builder).

**Illustrations:** Illustration 1 match each of the six traps to its fix cold; Illustration 2 read a JUnit test and name its three phases. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav83PitfallsSvg()`; part-b: `jav83BuildSvg()`; part-c: `jav83TestSvg()`.

---
