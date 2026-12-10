# SPEC seat 32 — 'equals and hashCode, Proved Inseparable' (part files part-jav32-a/b/c.ts, blocks32a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-equals-hashcode-inseparable, number 3.2. Sources: cs-jav-cj12e + cs-jav-ej3e.

**Arc (sections):**
1. Opening — two Trail objects meet: t1 = new Trail("Kalsubai", 1646, 500) and t2 = new Trail("Kalsubai", 1646, 500). Identical content, TWO objects. t1 == t2 is false (references compared — the ch.2 two-worlds echo). The question: what SHOULD "the same trail" mean? Object's default equals IS == (identity); the club needs content equality.
2. THE EQUALS CONTRACT: 5 laws — reflexive (x.equals(x)), symmetric (y.equals(x) whenever x.equals(y)), transitive, consistent (equal stays equal across calls), and x.equals(null) is false. Each law priced on a Trail walk; the symmetry break shown honestly (a careless subclass breaking it).
3. THE hashCode CONTRACT + THE PROOF: equal objects MUST have equal hash codes. THE HashSet CENSUS, both ways: WITH hashCode overridden, the set of two "Kalsubai 1,646" Trails holds exactly 1 entry (the hash lands both in the same bucket, equals confirms); WITHOUT it (the bug), the identity hash separates them into different buckets → the set holds BOTH (2 entries) and the membership test consults the hash FIRST — the bug is silent until contains() lies. The bucket walk drawn: hash picks the bucket, equals confirms — two questions, both must agree. EJ item 11: ALWAYS override hashCode when you override equals.
4. THE CRAFT: the good hashCode uses the SAME fields equals uses (for Trail: name and altitude — Objects.hash(name, altitude) the utility); the cheap constant hashCode (legal but collapses every object into one bucket — the O(n) set priced); the instanceof vs getClass debate priced (EJ item 10: instanceof keeps symmetry with subclasses but risks transitivity under inheritance); the mutable-key hazard (mutating a Trail AFTER inserting it strands it — its bucket no longer matches).
5. THE RECORD VERDICT + Close: records get equals/hashCode generated FREE and correct — the whole bug class cannot happen on a record (the next seat's declaration). Forward: the record itself. OCA lens: the contract trivia (which law breaks in a given override), the predict-the-output of set cardinality with/without hashCode, the contains() lie — the standing exam questions.

**Pinned witnesses (pins-jav3.txt PIN B):** t1 == t2 false with identical content; the 5 equals laws; the hashCode law; the proof (1 entry WITH, 2 entries WITHOUT — the identity-hash separation modeled); hash picks the bucket + equals confirms; same fields + Objects.hash; the 6 named artifacts of the record's free equality; the mutable-key stranding; EJ items 10-11.

**Quiz key (V-JAV32): [0, 4, 3, 1, 0]**

**Figure plan:** body: (1) THE TWO TRAILS — t1 and t2 as two heap objects with identical fields, the == arrow between their references crossed out; (2) THE BUCKET BOARD — the HashSet as buckets: WITH hashCode both "Kalsubai" trails land in bucket 7 and collapse to 1 entry; WITHOUT they land in buckets 3 and 9 (2 entries, the silent bug); (3) THE CONTRACT PLATE — the 5 equals laws + the hashCode law as a six-line ledger with each law's Trail witness. SOLUTION figures: the contains() lie (the membership question answered by the broken set honestly: present-but-not-found); the mutable-key stranding (the trail moved after insertion, its bucket arrow now pointing at the wrong room).

**Illustrations:** Illustration 1 walk the HashSet census both ways and count the entries; Illustration 2 break each equals law on a Trail and name what breaks. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav32TrailsSvg()`; part-b: `jav32BucketsSvg()`; part-c: `jav32ContractSvg()`.

---

