# spec-dld15 — seat 1.5 'Error Detection and Correction: Parity, Hamming' (agent DLD15)

- id: `dld-error-detection-and-correction` · number: `1.5` · title: `Error Detection and Correction: Parity, Hamming`
- concepts: parity (even/odd), XOR as the parity computer, what parity catches/misses, Hamming distance, the d >= t+1 / d >= 2t+1 laws, Hamming(7,4) construction, parity positions 1/2/4, syndrome decoding, sphere-packing bound, reliability math (BER p=10^-3)
- objectives: compute even/odd parity for any byte; state and apply the two distance laws; build and decode Hamming(7,4) by the syndrome; price a code with the sphere-packing table; read the BER arithmetic honestly
- sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2']
- quiz key (pinned): `[4,0,2,1,3]` · word floor 4,900
- prerequisites: ['dld-why-two-levels', 'dld-complements-and-signed-representation']

ARC (8 sections):
1. 'The Unreliable Wire' — tie back to seat 1.1: noise margins price the PER-BIT risk away, not the whole-word risk; define error detection vs correction; definition callout.
2. 'Parity: the One-Bit Sentinel' — even/odd parity; the five pinned bytes (0xa3 = 10100011 has 4 ones -> even-parity bit 0, odd 1; 0x4f = 01001111 has 5 ones -> even 1, odd 0; 0x08 -> even 1, odd 0; 0xff -> even 0, odd 1; 0x35 -> even 0, odd 1); XOR chain computes parity in hardware; equation block.
3. 'What Parity Can and Cannot Catch' — any single flip detected; two flips cancel; the 1-in-9 price; warn callout with the two-flip witness d(10100011, 00100011) = 1.
4. 'Hamming Distance: the Geometry of Codewords' — d(10100011,00100011)=1, d(1100,0110)=2; the two laws: detect t errors needs d >= t+1, correct t needs d >= 2t+1; capability table d=2 detects 1 / d=3 corrects 1 detects 2 / d=4 SEC-DED / d=5 corrects 2; figure 2: the capability ladder.
5. 'Hamming(7,4): Building the Code' — parity at positions 1,2,4 (weights 1,2,4), data at 3,5,6,7; the pinned codewords: 0000->0000000, 0001->1101001, 1011->0110011, 1111->1111111; 16 codewords of 128; min distance census 3; figure 3: the bit-position map.
6. 'The Syndrome: Locating the Error' — error at position i gives syndrome exactly i (pinned: position 1 -> 1, position 3 -> 3, position 6 -> 6); the correction walk; worked example on a received word.
7. 'Sphere-Packing: the Price List' — k <= n - log2(n+1); the pinned table: n=4 -> 3 parity/1 data, n=7 -> 3/4 (legal Hamming(7,4)), n=8 -> 4/4, n=12 -> 4/8, n=15 -> 4/11 (legal Hamming(15,11)); why 3 parity bits is the minimum for 4 data bits.
8. 'Reliability Math and the Doorstep' — BER p=10^-3 on 7 bits: P(<=1 wrong) = 0.999979, P(2+ wrong) = 2.093e-05 — exactly the class Hamming(7,4) corrects; raw word error 0.006979 — the code buys roughly 333x; COA grows this onto memory ECC; Networks swaps CRC in.

FIGURES: body 3 — cf15ParityWalkSvg (byte 0x4f parity generation + check), cf15CapabilityLadderSvg (d=2/3/4/5 capability), cf15HammingMapSvg (positions 1..7 with parity/data roles + cover circles); solutions 3 — cf15SyndromeSvg (syndrome walk on a flipped bit), cf15CodewordGridSvg (the 4 pinned codewords and their pairwise distances), cf15SpherePackSvg (n vs parity bits bars from the pinned table).

PIN RULES: every parity bit, distance, codeword, syndrome and probability above is pinned in pins-dld1.txt (SEAT 1.5 block); never print a codeword, syndrome or probability not in that table; probabilities quoted verbatim (0.999979, 2.093e-05, 0.006979).
