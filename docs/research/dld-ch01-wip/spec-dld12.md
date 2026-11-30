# spec-dld12 — seat 1.2 'Number Base Conversions: the Honest Craft' (agent DLD12)

- id: `dld-number-base-conversions` · number: `1.2` · title: `Number Base Conversions: the Honest Craft`
- concepts: positional notation, decimal-to-binary ladder, binary fractions, octal and hex as compression, base-r generalization, grouping craft
- objectives: convert any integer/fraction between bases 2/8/10/16 and general r; explain grouping; verify conversions both ways
- sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2']
- quiz key (pinned): `[2,4,0,1,3]` · word floor 7,500
- prerequisites: ['dld-why-two-levels']

ARC (8 sections):
1. 'Positional Notation: the Contract Every Base Signs' — value = sum digit x r^i; table of place values r^i for r=2,10,16 up to 16^4; cross-ref: the maths shelf's 'Arithmetic and Number Systems' met this first — this is the hardware meeting.
2. 'Decimal to Binary: the Division Ladder' — (183)10 -> (10110111)2 with the full ladder pinned from the pins file ((183,1),(91,1),(45,1),(22,0),(11,1),(5,1),(2,0),(1,1)); figure 1: the ladder drawn as a downward staircase with remainders; derivation of why remainders give digits (mod-2 arithmetic).
3. 'Binary to Decimal: the Weighted Sum' — (10110111)2 -> 183; (1101001011110101)2 -> 54,005 = (D2F5)16 = (151365)8; check-back culture: always verify by converting back.
4. 'Fractions: the Multiplication Ladder' — (0.625)10 = (0.101)2 exact (5/8); (0.4)10 = (0.0110) repeating (period 0011 tail); (0.7)10 = (0.1011 0011...) repeating; honesty callout: some decimals never terminate in binary — the seed of seat 1.4's rounding story; figure 2: the multiplication ladder for 0.625.
5. 'Octal and Hexadecimal: Binary in Compression' — group 3 bits per octal digit, 4 per hex digit; (10110111)2 -> (267)8 = (B7)16; (725)10 = (1325)8 = (2D5)16; (2026)10 = (3752)8 = (7EA)16; figure 3: the grouping board (one 16-bit word split into octal triples and hex quads side by side).
6. 'Hexadecimal Hands On' — (F2E9)16 = 62,185; hex place table; why programmers write memory dumps in hex.
7. 'Any Base r: the General Craft' — (243)5 = 73 and back (73)10 -> (243)5; the two ladders generalize (divide by r down, multiply by r down-below).
8. Quiz (keys [2,4,0,1,3]) + Exercises (6 Qs across L1/L2/L3; every answer from the pins; 3 solution figures: division ladder, multiplication ladder, grouping board reuse with our own word).

PIN RULES: all conversions above are pinned; never invent a new conversion without computing it (say only what the pins support).
