# SPEC seat 82 — 'The Immutability Playbook' (part files part-jav82-a/b/c.ts, blocks82a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-immutability-playbook, number 8.2. Sources: cs-jav-ej3e + cs-jav-tij4e.

**Arc (sections):**
1. Opening — 7.3 proved the immutable object thread-safe; this lesson makes it the DESIGN default. THE RECIPE CASHED (EJ item 17 promoted to the creation craft): (1) no setters; (2) all fields final; (3) the class final OR private constructors + factories; (4) defensive copies for any mutable interior.
2. THE BENEFITS CENSUS: immutable objects are SIMPLE (one state, forever), THREAD-SAFE (the 7.3 verdict), FREELY SHARED (no defensive copies needed on read) — and the design cost priced honestly (a new object per change).
3. THE EXPOSURE BUG: a Trip carrying a mutable List of 3 trails exposed through its getter; a caller adds a 4th — the census reads 4 where the construction pinned 3; the silent corruption priced (the invalid state arrived through a legal door). THE DEFENSIVE-COPY FIX (EJ item 50): the getter returns List.of(trails) — the caller's add refused with an exception (the loud refusal preferred over the silent corruption); the constructor-side copy too (copy in, copy out — both doors guarded).
4. THE EQUALS/HASHCODE CRAFT DEEPENED (EJ items 10-11, the 3.2 proof cashed): the 5 laws + the hashCode law; the recipe — the SAME fields both sides, Objects.hash for the composite, getClass for the strict; equals on (name, altitude) for Trail — two Kalsubai 1,646 trails equal, the HashSet census riding the 3.2 proof.
5. THE CLOSE: THE RECORD VERDICT (3.3 cashed — a record IS the playbook in one line: final components, no setters, equals/hashCode generated free); THE WITH-PATTERN: the immutable change is a fresh object — itinerary.withSeats(14) returns a NEW itinerary 500 × 14 + 2,400 = 9,400, the old untouched; the 8,400 ledger carried as an immutable forever. OCA lens: the equals-law questions, the exposure find-the-bug are standing exams.

**Pinned witnesses (pins-jav8.txt PIN B):** the 4-rule recipe; the benefits census (simple / thread-safe / freely shared / a new object per change); the exposure bug (3 + 1 = 4); the defensive-copy fix (copy in, copy out); the 5 laws + the hash law; the same-fields recipe; the record verdict; the with-pattern (the 9,400 fresh itinerary); the 8,400 immutable ledger.

**Quiz key (V-JAV82): [4, 3, 1, 0, 2]**

**Figure plan:** body: (1) THE PLAYBOOK — the four rules drawn as four seals on one object; (2) THE EXPOSURE BUG — the mutable interior leaking through the getter, the caller's 4th trail corrupting the census, the defensive-copy wall; (3) THE WITH-PATTERN — the 8,400 itinerary beside its fresh 9,400 sibling, the old untouched. SOLUTION figures: the equals-craft plate (the 5 laws + the hash law on the Trail walk); the copy-in-copy-out bench (both doors guarded).

**Illustrations:** Illustration 1 apply the four seals to a mutable Trip and say what each removes; Illustration 2 walk the exposure bug and its fix. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav82PlaybookSvg()`; part-b: `jav82ExposureSvg()`; part-c: `jav82WithSvg()`.

---
