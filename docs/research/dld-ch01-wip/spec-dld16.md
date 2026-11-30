# spec-dld16 — seat 1.6 'Binary Codes and Storage Registers' (agent DLD16)

- id: `dld-binary-codes-and-storage-registers` · number: `1.6` · title: `Binary Codes and Storage Registers`
- concepts: weighted vs non-weighted codes, BCD 8421, the 6 invalid BCD words, BCD addition +6 correction, excess-3 self-complementing, Gray code single-step property, binary<->Gray conversion, ASCII census, UTF-8 byte shapes, packing characters into registers, register transfer
- objectives: encode/decode BCD, excess-3 and Gray by hand; apply the BCD +6 correction law; convert binary<->Gray both directions; pack characters into a 32-bit register; explain what a register transfer does
- sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2']
- quiz key (pinned): `[0,3,4,2,1]` · word floor 4,900
- prerequisites: ['dld-number-base-conversions', 'dld-complements-and-signed-representation']

ARC (8 sections):
1. 'Codes Beyond Counting' — seats 1.2-1.4 priced binary as ARITHMETIC; a code is a LABELING: bit patterns stand for things; weighted (8421) vs non-weighted (excess-3, Gray); definition callout.
2. 'BCD: Binary-Coded Decimal' — the pinned 8421 table (0->0000 ... 9->1001); 279 -> 0010 0111 1001; the census: 16 four-bit states for 10 digits, so 1010-1111 are INVALID (6 of 16); why BCD survives (calculators, money, digital displays).
3. 'BCD Arithmetic: the +6 Correction' — pinned witnesses: 7+8: 0111+1000 = 1111 (>9) -> +0110 = 1 0101 -> 0001 0101 = 15 correct; 8+9: 1000+1001 = 1 0001 (carry) -> +0110 -> 0001 0111 = 17 correct; the two triggers (sum > 9 in a digit, or carry out); example block.
4. 'Excess-3 and the Non-Weighted Family' — 279 -> excess-3 0101 1010 1100 (each digit +3); the self-complementing property (9's complement by bit inversion); where it helped 1950s arithmetic.
5. 'Gray Code: One Step at a Time' — the pinned full 4-bit census (0:0000 1:0001 2:0011 3:0010 4:0110 5:0111 6:0101 7:0100 8:1100 9:1101 10:1111 11:1110 12:1010 13:1011 14:1001 15:1000); adjacent codewords differ in ONE bit; why shaft encoders and K-maps love it; figure 2: the Gray wheel.
6. 'Binary <-> Gray Conversion' — G(i) = B(i+1) XOR B(i); the pinned walk: Gray 10110100 -> binary 11011000 = 216; the round-trip census: all 16 values survive binary->gray->binary OK; worked example both directions.
7. 'Character Codes: ASCII and UTF-8' — ASCII census: 128 codes, 95 printable (32 control + DEL excluded); the pinned letters C=0x43=67, O=0x4F=79, D=0x44=68, E=0x45=69; packed 32-bit register 'CODE' = 0x434F4445; UTF-8: 'A' = 41 (1 byte), U+0905 (अ) = e0 a4 85 (3 bytes) — variable width; figure 3: the 'CODE' register layout.
8. 'Registers: Binary Information in Transit' — an 8-bit register R holds 10110101 = 181; a transfer to R2 copies value 181 (not moves it); a 16-bit register holding -1 (two's complement, seat 1.3 tie) = 1111111111111111 all ones; the register is the medium the whole shelf is written in; COA's register-transfer language doorstep.

FIGURES: body 3 — cf16BcdTableSvg (the 8421 map with the invalid band shaded), cf16GrayWheelSvg (16-step wheel, one-bit steps), cf16CodeRegisterSvg (32-bit 'CODE' = 0x434F4445 byte layout); solutions 3 — cf16BcdAdderSvg (the 7+8 +6-correction walk), cf16GrayConvertSvg (10110100 -> 11011000 XOR ladder), cf16Utf8Svg (अ = e0 a4 85 three-byte shape vs 'A' one byte).

PIN RULES: every codeword, correction step, Gray row, hex value and byte sequence above is pinned in pins-dld1.txt (SEAT 1.6 block); never print a pattern not in that table; the invalid band is exactly 1010-1111.
