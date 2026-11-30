# spec-dld13 — seat 1.3 'Complements and Signed Representation' (agent DLD13)

- id: `dld-complements-and-signed-representation` · number: `1.3` · title: `Complements and Signed Representation`
- concepts: r's complement, (r-1)'s complement, two's-complement arithmetic, subtraction via addition, signed ranges TMin/TMax/UMax, sign-magnitude vs 1's vs 2's, sign extension, overflow
- objectives: compute complements in any base; do subtraction by adding complements; explain why 2's complement won; detect overflow
- sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2']
- quiz key (pinned): `[0,2,4,3,1]` · word floor 7,500
- prerequisites: ['dld-number-base-conversions']

ARC (8 sections):
1. 'Subtraction Without Subtracting' — the chapter's first great economy: hardware subtracts by adding; r's complement = r^n - N; (r-1)'s = r^n - 1 - N; definition callouts both.
2. 'The Decimal Complements' — 10's complement of (5470)10 = 4530; 9's = 4529; (725.30) -> 274.70 (r^n with n integer digits); worked examples both directions.
3. 'Subtraction by Ten's Complement' — 8340 - 4520: 8340 + 5480 = 13820 -> discard end carry -> 3820; 4520 - 8340: 4520 + 1660 = 6180 -> no carry -> -(10000-6180) = -3820; figure 1: the two-case flow (carry vs no-carry) as a decision diagram.
4. 'The Binary Complements' — 2's complement of (10110100)2 (180) = (01001100)2 (76); 1's = (01001011)2 (75); the invert-and-add-1 recipe; figure 2: invert-then-increment bit strip.
5. 'Subtraction by Two's Complement' — 84-67: 84 + 189 = 273 -> carry discarded -> 17 = (00010001)2; 67-84: 67 + 172 = 239 -> no carry -> -(256-239) = -17; table: both cases side by side.
6. 'Signed Machines: Three Encodings' — sign-magnitude, 1's, 2's of -6 = 10000110 / 11111001 / 11111010 (0xFA), -1 = 10000001 / 11111110 / 11111111 (0xFF); -128 exists only in 2's (10000000); zero's double identity in sign-mag and 1's vs 2's uniqueness; ranges w=4/8/16/32 from pins (TMin -2^(w-1), TMax 2^(w-1)-1, UMax 2^w-1); figure 3: the 8-bit signed number line (0x80..0x7F) with TMin/TMax marked.
7. 'Sign Extension and the Weighted Sum' — -5: (1011) -> (11111011); the weighted-code identity: signed value = b7 x (-128) + sum of the rest; (11011010)2 = -38; insight callout: this identity is why arithmetic just works.
8. 'Overflow: When the Answer Lies' — 64+64: 0x40+0x40 = 0x80 reads as -128 (overflow, pos+pos=neg); -128 + -128 -> 0x00 (neg+neg=pos); 100+27 = 127 sits exactly on TMax (no overflow); -100 + -27 = -127 fits; the rule callout; exam-tone callout (GATE's favourite trap). Quiz (keys [0,2,4,3,1]) + Exercises (6 Qs L1/L2/L3; 3 solution figures: two-case flow reuse, number line, overflow flag map).

PIN RULES: every byte pattern above is pinned; CS:APP's UMax/TMin/TMax naming credited in prose.
