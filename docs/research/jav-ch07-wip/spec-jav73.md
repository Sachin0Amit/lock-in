# SPEC seat 73 — 'Immutability and Safe Publication' (part files part-jav73-a/b/c.ts, blocks73a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-immutability-safe-publication, number 7.3. Sources: cs-jav-cj12e + cs-jav-jcip + cs-jav-ej3e.

**Arc (sections):**
1. Opening — the lock is a tax every reader pays; there is a design escape. THE IMMUTABLE VERDICT: an object whose state cannot change after construction is thread-safe by CONSTRUCTION — no locks needed, no races possible, every desk reads the same truth forever.
2. THE RECIPE CENSUS (EJ item 17, minimize mutability, cashed for the concurrency craft): (1) no setters; (2) all fields final; (3) the class final OR the constructors private + factories; (4) defensive copies for any mutable interior. THE IMMUTABLE TRIP LEDGER: the final-ledger walk — a final List wrapped at construction (List.of, Java 9), no setters, no mutation doors; the 3 trails pinned as an immutable roster.
3. THE RECORD CASH from 3.3: a record IS the immutable carrier — all components final, no setters by design; the trail roster as records published safely anywhere. THE LOCAL-VARIABLE VERDICT: variables local to a thread (locals, parameters) are NEVER shared — no visibility problem, no race; the desk's own notepad is safe by confinement.
4. THE SAFE-PUBLICATION VERDICT — the four doors: (1) the static initializer; (2) a volatile field; (3) a final field correctly constructed (the JMM guarantee of 7.2); (4) a lock-guarded field. THE THIS-ESCAPE: publishing this (or an inner instance) from inside the constructor leaks a HALF-BUILT object — the registration desk stamping a ledger before the ink dries; the listener-registration-in-constructor is the classic bug.
5. THE CRAFT CLOSE: the mutable-state census — confine it (thread-local / one thread; the ThreadLocal door named with its misuse priced), guard it (locks), or remove it (immutability) — the three treatments of shared mutable state; the best is the third. THE SNAPSHOT WALK: each desk builds its own 1,000-row immutable batch list, publishes once; the merge (List.of(a, b)) is a fresh immutable — 2,000 rows total, no lock anywhere. OCP lens: the immutable-recipe recognition, the this-escape find-the-bug are standing exams.

**Pinned witnesses (pins-jav7.txt PIN C):** the immutable verdict; the recipe (4 rules); the List.of walk; the record cash; the locals-never-shared verdict; the four publication doors; the this-escape; the three treatments (confine / guard / remove); ThreadLocal named; the 2,000-row snapshot merge.

**Quiz key (V-JAV73): [0, 1, 4, 2, 2]**

**Figure plan:** body: (1) THE LOCK TAX VERSUS THE FINAL SEAL — a lock-door taxing every reader beside an immutable object needing no door at all; (2) THE FOUR DOORS — the safe-publication census as four doors (static initializer, volatile, final field, lock-guarded); (3) THE THREE TREATMENTS — confine / guard / remove as three paths to one safe ledger. SOLUTION figures: the this-escape timeline (the constructor publishing this, the half-built read); the snapshot merge (two 1,000-row immutable batches merging to 2,000 rows, no lock).

**Illustrations:** Illustration 1 apply the four-rule recipe to a mutable ledger and say what each rule removes; Illustration 2 choose the treatment (confine, guard, remove) for three club states and justify each. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav73SealSvg()`; part-b: `jav73DoorsSvg()`; part-c: `jav73TreatmentsSvg()`.

---
