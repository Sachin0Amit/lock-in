# spec-dld14 — seat 1.4 'Floating-Point: the Fraction and the Exponent' (agent DLD14)

- id: `dld-floating-point-fraction-and-exponent` · number: `1.4` · title: `Floating-Point: the Fraction and the Exponent`
- concepts: scientific-notation analogy, IEEE 754 fields (sign/exponent/fraction), bias 127/1023, normalization, machine epsilon, rounding of 0.1+0.2, integer exactness 2^24/2^53, subnormals
- objectives: encode/decode IEEE 754 single values by hand; explain bias; state epsilon and the exact-integer ceilings; read 0.1+0.2's hex honestly
- sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-ieee754']
- quiz key (pinned): `[3,0,1,4,2]` · word floor 7,500
- prerequisites: ['dld-complements-and-signed-representation']

ARC (8 sections):
1. 'Why Fixed Point Runs Out' — a 16-bit signed integer spans 65,536 values (seat 1.3); scientific notation analogy: keep 1.x and a shared exponent; definition callout.
2. 'The IEEE 754 Single: Three Fields' — sign 1 bit, exponent 8 bits (bias 127), fraction 23 bits; value = (-1)^s x 1.f x 2^(e-127); equation + formula blocks; figure 1: the 32-bit field map (1/8/23) with 0.15625's bits filled in: 0 01111100 010000...0 = 0x3E200000.
3. 'Encoding by Hand: Two Witnesses' — 0.15625 = 1.01 x 2^-3 -> exp field 124 -> 0x3E200000 (bits 00111110001000000000000000000000); -110.75 = 1101110.11 = 1.10111011 x 2^6 -> exp field 133 -> 0xC2DD8000 (bits 11000010110111011000000000000000); figure 2: the -110.75 pipeline (decimal -> binary -> normalize -> fields -> hex); derivation of the normalization steps.
4. 'The Exponent's Reach and the Edges' — max single 3.4028235e+38; min normal 2^-126 = 1.1754944e-38; min subnormal 2^-149 = 1.4012985e-45; double: bias 1023, max 1.7976931348623157e+308; subnormals fill the gap; warn callout: TMin has no counterpart symmetry — asymmetric ranges.
5. 'Machine Epsilon: the Smallest Honest Step' — single 2^-23 = 1.1920929e-07; double 2^-52 = 2.2204460492503131e-16; what 'epsilon' prices: relative precision; formula block.
6. 'The 0.1 + 0.2 Witness' — exact hex from pins: 0.1 = 0x3FB999999999999A, 0.2 = 0x3FC999999999999A, sum 0x3FD3333333333334 vs 0.3 = 0x3FD3333333333333 — one ulp apart; 0.1+0.2-0.3 = 6e-17; (0.1)10 = (0.000110011...)2 repeating (period 0011) — the seed planted in seat 1.2 sprouts here; figure 3: the one-ulp gap drawn on the number line near 0.3.
7. 'Integers in Floats: the Exactness Ceilings' — single represents all integers up to 2^24 = 16,777,216; 16777217 rounds DOWN to 16,777,216; double exact to 2^53 = 9,007,199,254,740,992; why: mantissa width; example with the rounding.
8. 'The Doorstep' — COA's arithmetic chapter grows this into ALU design; Cryptography avoids floats entirely (exact integers); quiz (keys [3,0,1,4,2]) + Exercises (6 Qs; hand-encode drills on the two witnesses + epsilon comparisons; 3 solution figures: field map, pipeline, ulp gap).

PIN RULES: every hex pattern, exponent field and epsilon above is pinned; never print a hex you have not seen in pins-dld1.txt.
