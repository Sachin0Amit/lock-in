# SPEC seat 4.5 — 'Exclusive-OR and Equivalence Functions' (part files part-dld45-a/b/c.ts, blocks45a/b/c)

**Lesson meta (orchestrator fills the Lesson object; you write only blocks + SVG builders):** id dld-xor-equivalence-functions, number 4.5. Sources: cs-dld-mano-ch4 (extract mano-ch4-ref.txt, section 4.9) + cs-dld-nptel-comb.

**Arc (sections):**
1. Opening — THE FAMILY ALBUM: XOR has been quietly running the book: ch.2's 4-NAND XOR construction (2.4, engine re-verified here: the 4-NAND network still equals XOR on all 4 points), ch.3's map cells differing in one variable, 4.2's sum bits (S = x⊕y⊕z), 4.3's Booth pair test and the Gray chains of 4.4. This seat names the family and cashes the census.
2. The identities (all engine-pinned on every point): x⊕0 = x; x⊕1 = x′; x⊕x = 0; x⊕x′ = 1; commutativity; associativity; the SOP form x⊕y = x′y + xy′; the equivalence form x⊙y = xy + x′y′ (XNOR). Present as a table + derivation; note XOR is its own inverse (the cipher/parity intuition — keep it honest, one sentence).
3. THE ODD FUNCTION: an n-input XOR outputs 1 exactly when an odd number of inputs are 1 — engine census: exactly the 8 odd-weight 4-bit words of 16. The even function is its complement. The parity generator: P = d0⊕d1⊕d2 (3 data bits); the checker C = d0⊕d1⊕d2⊕p = 0 exactly when the word is even-parity clean (engine-verified all 16 rows). BRIDGE to 1.5's error detection and Hamming — parity is the 1-bit case; Hamming's multi-bit positioning is 1.5's own ground (cross-reference, do not re-derive).
4. THE CONTROLLED INVERTER: XOR with 0 passes, with 1 complements — engine census: word ⊕ 1111 = bitwise complement, all 16 words. Where it already served: 4.3's Booth subtract (the A −= B step uses the 2's-complement negate-and-add — the controlled inversion inside the adder-subtractor of 4.2) and 1.3's complement method. One honest paragraph tying the three seats.
5. THE EQUALITY DETECTOR: equivalence as agreement — (x≡y) = xy + x′y′; the 4-bit equality detector = four XNORs into one AND — engine census: fires on exactly the 16 equal pairs of 256. Bridge forward to ch.5's magnitude comparator (equality is its middle slice).
6. Close: the XOR census of the unit (the four uses above, one line each); forward to ch.5 (parity inside ROM/PLA data, the comparator) and COA (the ALU's difference bit). GATE lens: XOR identities and parity questions are quick-mark GATE staples.

**Pinned witnesses you may print (all engine-verified in pins-dld4.txt):** all eight identities; the 8-of-16 odd-weight census; the generator/checker law on all 16 rows; the complement census (word ⊕ 1111); the 16-of-256 equality census; the 4-NAND XOR re-verification; both SOP forms (x⊕y = x′y + xy′, x⊙y = xy + x′y′).

**Quiz key (V-DLD45): [3, 0, 1, 2, 4]** — write the 5 quiz items so the correct option INDEXES are exactly these.

**Figure plan:** body: (1) the 4-input parity tree (XOR gates in the tree shape, a real 4-bit word flowing through with each intermediate value labelled); (2) the 4-bit equality detector (four XNOR cells + the AND, a real equal pair and a real unequal pair side by side); (3) the controlled-inverter panel (the same word through control = 0 and control = 1). SOLUTION figures (2-3): the identity ladder (eight rows, each checked on a real point); the odd-function census grid (16 words shaded by parity); the Hamming-bridge panel (the parity bit as the 1-bit case of 1.5's Hamming positions).

**Illustrations:** Illustration 1 the identity derivations; Illustration 2 the parity generator/checker walkthrough; Illustration 3 the equality detector walkthrough; Illustration 4 the controlled inverter. Word floor 7,300 (engine floor 7,000).
