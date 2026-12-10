# SPEC seat 21 — 'Primitives versus References: the Two Worlds' (part files part-jav21-a/b/c.ts, blocks21a/b/c)

**Lesson meta (orchestrator fills the Lesson object):** id jav-primitives-versus-references, number 2.1. Sources: cs-jav-cj12e + cs-jav-ap-csa.

**Arc (sections):**
1. Opening — the roster arrives as data: the 5-member table (name, age, city, tier char, annual fee, km logged) walked column by column; every column a TYPE decision. The chapter question: what does a variable actually HOLD? The two worlds: 8 primitive types (byte, short, int, long, float, double, char, boolean — the widths census 8/16/32/64/32/64/16) vs reference types (the object world on the heap).
2. THE PRIMITIVE WORLD: int 32-bit −2,147,483,648 to 2,147,483,647 (the wrap: max + 1 lands at the min — the odometer honesty); integer division 7 / 2 = 3 and 7 % 2 = 1 (the truncation, never rounding); the binary floating-point honesty 0.1 + 0.2 == 0.30000000000000004 (never test doubles with ==); char as a UTF-16 code unit you can see (the tier G is 71, T is 84, M is 77); boolean exactly true/false (no 1/0 aliases); the cast law ((byte) 200 = −56 the 8-bit wrap; (int) 3.99 = 3); literals and underscores in big literals.
3. THE REFERENCE WORLD: a reference holds the ADDRESS of an object on the heap (the DLD two-worlds echo named); String as the first citizen met (literals intern — the pool); what == really compares (references, not content — the equals preview for 2.3); the null value (a reference that points nowhere); assignment copies the ADDRESS, not the object.
4. THE ROSTER AS TYPES (the worked spine): ages {34, 28, 41, 25, 31} sum 159 mean 31.8 (int world); fees sum 10,400 (int); km mean 304.0 (the double world — 1,520 / 5); the tier chars; what breaks if the fee ledger goes double (the 0.1+0.2 lesson priced on rupees); var since Java 10 (local inference — the type is still there, the compiler writes it).
5. Close — the two-worlds discipline as the chapter's spine: every later surprise (== on strings, aliasing, null) traces here. Forward: control flow next. AP/OCA lens: the type-width trivia, the predict-the-output of the wrap and the integer division, the 0.1+0.2 trap are standing exam questions.

**Pinned witnesses (pins-jav2.txt PIN A):** the 8 types + widths; int max/min + the wrap; 7/2=3, 7%2=1, 7.0/2=3.5; 0.1+0.2 == 0.30000000000000004; char codes G=71/T=84/M=77; (byte)200=−56, (int)3.99=3; the literal pool; ages sum 159 mean 31.8; fees 10,400; km 1,520/304.0/412/154; 'var fee = 2400;' (15 chars).

**Quiz key (V-JAV21): [0, 3, 0, 4, 4]**

**Figure plan:** body: (1) THE TWO-WORLDS PANEL — the value world (a box holding 412) beside the reference world (a variable holding an arrow to a heap object); (2) THE WRAP CIRCLE — the 32-bit odometer with max + 1 falling to min (the −56 byte wrap inset); (3) THE ROSTER AS TYPES — the 5-member table with each column typed (int/int/char/String/int). SOLUTION figures: the 0.1+0.2 binary ladder (the decimal 0.3 next to the binary honest sum); the pool plate (two literal variables pointing at ONE interned object, new String pointing elsewhere).

**Illustrations:** Illustration 1 price every roster column as a type; Illustration 2 walk the (byte) 200 wrap arithmetic. Word floor 7,300 (engine floor 7,000).

**Builder-name registry:** part-a: `jav21WorldsSvg()`; part-b: `jav21WrapSvg()`; part-c: `jav21RosterSvg()`.

---

