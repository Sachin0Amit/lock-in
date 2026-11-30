# spec-dld1R — seat 1.R 'Unit 1 Completion Review' (agent DLD1R)

- id: `dld-unit-1-completion-review` · number: `1.R` · title: `Unit 1 Completion Review`
- concepts: the unit's arc (digital idea -> conversions -> complements -> floating point -> codes -> error control -> electronics), cross-seat connections, the unit's greatest hits as worked reviews, self-test, the bridge to ch.2
- objectives: recompute the unit's flagship conversions/codes/circuits cold; name the connection each seat feeds the next; pass a whole-unit self-test
- sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2', 'cs-dld-ieee754']
- quiz key (pinned): `[3,4,1,0,2]` · word floor 4,500
- prerequisites: ['dld-why-two-levels', 'dld-number-base-conversions', 'dld-complements-and-signed-representation', 'dld-floating-point-fraction-and-exponent', 'dld-error-detection-and-correction', 'dld-binary-codes-and-storage-registers', 'dld-digital-electronics-analog-digital-circuits']

ARC (7 sections):
1. 'What Unit 1 Built' — the seven-stop tour in one map (figure 1: the concept map); why the order matters: pricing (1.1) -> spelling (1.2) -> negatives (1.3) -> fractions (1.4) -> labeling (1.6) -> protection (1.5) -> physics (1.7).
2. 'The Number Ladder, Recalled' — review drills on the pinned conversions: (183)10 = (10110111)2 = (267)8 = (B7)16; (F2E9)16 = 62,185; the 2^n ladder's rungs; gray 10110100 -> binary 11011000 = 216 as the craft exam.
3. 'Signed Words, Recalled' — -6 in the three encodings (10000110 / 11111001 / 11111010); TMin -128 at 0x80; 64+64 = -128 overflow signature; sign-extend -5: (1011) -> (11111011).
4. 'The Floating-Point Witness, Recalled' — 0.15625 = 0x3E200000; -110.75 = 0xC2DD8000; 0.1+0.2 one ulp above 0.3 (0x3FD3333333333334 vs ...33); epsilon 2^-23 = 1.1920929e-07.
5. 'Codes and Protection, Recalled' — Hamming(7,4) codewords (0000->0000000, 0001->1101001); syndrome = position; parity of 0x4f (5 ones -> even-parity bit 1); BCD 7+8 needs +0110; 'CODE' packed = 0x434F4445; the two distance laws.
6. 'The Electronics Floor, Recalled' — TTL NM_L = NM_H = 0.4 V vs CMOS 1.45 V; AND 0001 / XOR 0110; 12 gates x 8 ns = 96 ns; the 2^16 counter wraps 65.536 ms at 1 MHz.
7. 'The Self-Test and the Bridge' — a whole-unit checklist of skills; what ch.2 'Boolean Algebra and Logic Gates' does with these bits: gates get an ALGEBRA; quiz (keys [3,4,1,0,2]) + whole-unit exercises.

FIGURES: body 2 — cf1RConceptMapSvg (the seven-seat concept map with the ch.2 gate), cf1RSkillLadderSvg (the skill ladder recap); solutions 2 — cf1RConvertSvg (a review conversion ladder), cf1RHammingSvg (a review syndrome walk).

PIN RULES: every recalled number above is already pinned in pins-dld1.txt; the review reprints ONLY pinned values, no new arithmetic.
