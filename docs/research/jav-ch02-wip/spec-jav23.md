# SPEC seat 23 — 'Strings' Immutability Discipline' (part files part-jav23-a/b/c.ts, blocks23a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-string-immutability, number 2.3. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the club's trail names as the standing world: "Kalsubai" (8 chars), "Rajgad" (6), "Harishchandragad" (16). Strings are so convenient their discipline is easy to miss: they NEVER change. The immutability contract stated first.
2. THE IMMUTABILITY WALK: every String method RETURNS a new string, the original untouched ("Rajgad".toUpperCase() → "RAJGAD", the original stays "Rajgad"); the concat chain "Kalsu" + "bai" = "Kalsubai" (the + as the one sanctioned overload from ch.1's ledger — new object every time); why immutability is a DESIGN BET (the pool can exist, sharing is safe, hash codes cache) and its price (the discarded temporaries in a loop).
3. THE POOL AND THE EQUALITY TRAP: literals intern — "Kalsubai" used twice is ONE object; new String never interns; == compares references, equals compares content (THE classic OCA/AP predict-the-output: str1 == str2 true for literals, false when one side is new); equalsIgnoreCase ("kalsubai" vs "Kalsubai" → true — the ch.1 case law riding here).
4. THE METHOD CENSUS on the trail names: length (8/6/16); charAt (the two ends of "Kalsubai": K at 0, i at 7); substring (the 0-inclusive 10-exclusive law: "Harishchandragad".substring(0, 10) = "Harishchan"); indexOf ("chandra" at 6 — the fort inside the name); the parse walk Integer.parseInt("412") = 412 (String → int, the NumberFormatException risk priced); the format walk (String.format with %s and %d, printf the stream cousin — %.2f = "304.00").
5. THE BUILDER + Close: StringBuilder — 5 trail appends in a loop on ONE builder (34 chars joined: "Kalsubai, Rajgad, Harishchandragad") against 5 discarded temporaries; when the builder wins (loops) and when + is fine (a single expression). Forward: arrays. AP/OCA lens: the == vs equals predict-the-output, the substring index law, the immutability-after-mutation trap (calling toUpperCase and ignoring the return) are the standing questions; AP Unit 2's String methods ride exactly here.

**Pinned witnesses (pins-jav2.txt PIN C):** the lengths 8/6/16; toUpperCase leaves the original; "Kalsu" + "bai"; == vs equals; equalsIgnoreCase true; substring(0, 10) = "Harishchan"; indexOf("chandra") = 6; charAt K/0 and i/7; parseInt("412") = 412; %s %d → "km 412", %.2f → "304.00"; the 34-char builder join; the name lengths 4/4/6/5/4.

**Quiz key (V-JAV23): [1, 3, 3, 0, 3]**

**Figure plan:** body: (1) THE IMMUTABLE CHAIN — "Kalsubai" flowing through toUpperCase/concat/substring calls, each station emitting a NEW string object on a rail, the original plate untouched; (2) THE POOL PLATE — two literal variables pointing at one interned object, a new String variable pointing at a separate object, the == verdicts printed; (3) THE SUBSTRING INDEX LINE — the string drawn as indexed cells 0..15 with the [0, 10) window shaded. SOLUTION figures: the builder-vs-concat loop plate (one builder growing vs five discarded temporaries on the GC rail); the mutation-ignored trap (the call returning a new string that falls on the floor while the variable still holds the original).

**Illustrations:** Illustration 1 walk the == vs equals trap on the pool; Illustration 2 read the substring law on the indexed line. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav23ChainSvg()`; part-b: `jav23PoolSvg()`; part-c: `jav23IndexSvg()`.

---

