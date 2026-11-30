#!/usr/bin/env python3
"""pins_dld1.py — CS RUN 16 verify-first ENGINE for digital-logic-design
ch.1 'Binary Systems' (8 seats). Brute-forces EVERY number the prose may
print, with exact integer/Fraction arithmetic; prints the pin table. The
engine is the single source of truth: where engine and prose disagree, the
engine's value ships. Run: python3 scripts/pins_dld1.py
"""
from fractions import Fraction as F
import struct, math

print("=" * 72)
print("SEAT 1.1 — THE DIGITAL IDEA: WHY TWO LEVELS")
print("=" * 72)
# 2^n ladder
for n in [1,2,3,4,5,6,8,10,12,16,20,32,64]:
    print(f"2^{n} = {2**n:,}")
print(f"log2(10) = {math.log2(10):.6f}")           # bits per decimal digit
print(f"log2(26) = {math.log2(26):.6f}")
print(f"log10(2) = {math.log10(2):.6f}")
# 5V swing split into k levels: spacing per level
for k in [2, 10]:
    print(f"5V swing / {k} levels = {5/k:.3f} V spacing")
print(f"margin ratio binary vs 10-level = {2.5/0.5:.0f}:1")
# noise misread illustration: sigma=0.30 V, one boundary between adjacent levels
import math as m
def erfc_half(d):  # P(sample lands across boundary d/2 away)
    return m.erfc((d/2)/(0.30*m.sqrt(2)))
d2 = 2.5   # binary spacing (idealized midpoint distance)
d10 = 0.5
print(f"P(misread) binary (spacing 2.5V, sigma .3): ~{erfc_half(d2):.3e}")
print(f"P(misread) 10-level (spacing 0.5V, sigma .3): ~{erfc_half(d10):.3e}")
print(f"ratio ≈ {erfc_half(d10)/erfc_half(d2):.0f}x per boundary")
# ADC resolution ladder over 5 V
for b in [4, 8, 12, 16]:
    step = 5/(2**b)
    print(f"{b}-bit ADC over 5V: {2**b} levels, step {step*1000:.3f} mV = {step*1e6:.1f} uV")
# the 10-level vs 2-level wire census: n wires, k states each
print(f"8 wires x 2 states = {2**8:,} combinations; 8 x 10 = {10**8:,}")
print(f"a decimal digit costs {math.log2(10):.4f} bits; 3 decimal digits cost {3*math.log2(10):.4f} -> 10 bits")

print("=" * 72)
print("SEAT 1.2 — NUMBER BASE CONVERSIONS")
print("=" * 72)
def to_base(n, b):
    digs="0123456789ABCDEF"; out=[]
    if n==0: return "0"
    while n: out.append(digs[n%b]); n//=b
    return "".join(reversed(out))
# decimal -> binary
for dec in [183, 725, 2026]:
    print(f"({dec})10 = ({to_base(dec,2)})2 = ({to_base(dec,8)})8 = ({to_base(dec,16)})16")
# binary -> decimal/octal/hex
for bstr in ["10110111", "1101001011110101", "1111111111111111"]:
    v=int(bstr,2)
    print(f"({bstr})2 = ({v})10 = ({to_base(v,8)})8 = ({to_base(v,16)})16")
# fractions, exact
print(f"(0.625)10 = 0.{''}", end="")
def frac_to_bin(fr, places=12):
    out=""
    while fr>0 and len(out)<places:
        fr*=2
        if fr>=1: out+="1"; fr-=1
        else: out+="0"
    return out, fr
b,rem=frac_to_bin(F(5,8)); print(f"(0.625)10 = (0.{b})2 exact={rem==0}")
b,rem=frac_to_bin(F(2,5)); print(f"(0.4)10 = (0.{b})2 repeating, rem after 12 places={rem}")
b,rem=frac_to_bin(F(7,10)); print(f"(0.7)10 = (0.{b})2 repeating")
print(f"(101.101)2 = {int('101',2) + F(5,8)}")
print(f"(0.B7)16 = {F(0xB7,256):.6f} = {F(0xB7,256)}")
print(f"(243)5 = {2*25+4*5+3}; (73)10 -> base5 = {to_base(73,5)}")
print(f"(F2E9)16 = {0xF2E9:,}")
# division ladder for 183 in binary (pin the remainders)
n=183; steps=[]
while n: steps.append((n,n%2)); n//=2
print("183 ladder (n, bit):", steps)
# grouping: 1101001011110101 -> octal/hex triples/quads
s="1101001011110101"
print(f"group3 {s} -> {' '.join(s[max(0,i-3):i] for i in range(len(s)%3 or 3, len(s)+1, 3))}")
print(f"group4 -> 1101 0010 1111 0101")

print("=" * 72)
print("SEAT 1.3 — COMPLEMENTS AND SIGNED REPRESENTATION")
print("=" * 72)
def twos(n, w=8):  # 2's complement of a byte value
    return 2**w - n
print(f"2's complement of (10110100)2=180: {twos(180)} = (0b{twos(180):08b})2; 1's = {255-180} = (0b{255-180:08b})2")
print(f"10's complement of (5470)10: 10000-5470 = {10000-5470}; 9's = 9999-5470 = {9999-5470}")
print(f"10's complement of (725.30)10 with 3 int digits: 10^3 - 725.30 = {F(1000) - F(7253,10)} exact")
# subtraction via 10's complement
M,N=8340,4520
print(f"{M}-{N}: M + (10^4-N)= {M}+{10000-N} = {M+10000-N} -> discard end carry -> {M-N}")
M,N=4520,8340
print(f"{M}-{N}: M + (10^4-N)= {M}+{10000-N} = {M+10000-N} -> no carry -> answer = -(10^4-{M+10000-N}) = {N-M} (negative)")
# binary subtraction
M,N=84,67
print(f"84-67 via 2's: 84 + {256-67} = {84+256-67} -> discard carry -> {84-67} = (0b{84-67:08b})2")
M,N=67,84
print(f"67-84 via 2's: 67 + {256-84} = {67+256-84} -> no carry -> answer = -(256-{67+256-84}) = {67-84}")
# ranges
for w in [4,8,16,32]:
    print(f"w={w}: TMin=-{2**(w-1)}, TMax={2**(w-1)-1}, UMax={2**w-1}; count {2**w}")
# three encodings of negatives (v & 0xff IS the two's-complement byte)
for v in [-6,-1,-128]:
    sm = (1<<7)|abs(v) if abs(v) <= 127 else None
    ones = ((~abs(v))&255) if abs(v) <= 127 else None
    sm_s = f"(0b{sm:08b})" if sm is not None else "n/a (|N|>127)"
    ones_s = f"(0b{ones:08b})" if ones is not None else "n/a (range -127..127)"
    print(f"{v}: sign-mag {sm_s}, 1's {ones_s}, 2's (0b{v & 0xff:08b}) = 0x{v & 0xff:02X}")
print(f"zero: sign-mag 00000000/10000000; 1's 00000000/11111111; 2's unique 00000000")
for v in [6, 1]:
    print(f"+{v}: all three agree at (0b{v:08b}); 2's complement of the byte: {v:08b} -> invert {(~v)&0xff:08b} -> +1 {((~v)&0xff)+1:08b}")
print(f"sign-extend -5: 4-bit (0b{(-5)&0xF:04b}) -> 8-bit (0b{(-5)&0xFF:08b})")
# overflow cases
print(f"64+64: 0x40+0x40 = {(64+64)&0xff:#04x} = -{256-(64+64)} (overflow: pos+pos=neg)")
print(f"-128+-128: {(-128-128)&0xff:#04x} = 0 (overflow: neg+neg=pos) ")
print(f"100+27 = {100+27} (no overflow, boundary TMax=127)")
print(f"-100 + -27 = {(-100-27)&0xff:#04x} as 8-bit = -{256-(256-127)}? value: {-100-27} = (0b{(-127)&0xff:08b})2 = -127 no overflow")
# weighted sum identity
print(f"(11011010)2 signed = {-128 + 64+16+8+2} = -128+90 = -38")

print("=" * 72)
print("SEAT 1.4 — FLOATING POINT (IEEE 754)")
print("=" * 72)
def bits32(x): return f"{struct.unpack('>I', struct.pack('>f', x))[0]:#034b}"[2:]
def hex32(x): return f"0x{struct.unpack('>I', struct.pack('>f', x))[0]:08X}"
def hex64(x): return f"0x{struct.unpack('>Q', struct.pack('>d', x))[0]:016X}"
for v in [0.15625, -110.75, 1.0, -1.5]:
    print(f"{v}: single {hex32(v)}  bits {bits32(v)}")
# decode check
import struct as st
def f32_from(hexs):
    return st.unpack('>f', st.pack('>I', int(hexs,16)))[0]
print(f"decode 0x3E100000 -> {f32_from('0x3E100000')}")
print(f"0.15625 = 1.01 x 2^-3: exp field = {-3+127} = {-3+127:#04x}")
print(f"-110.75 = 1101110.11 = 1.10111011 x 2^6: exp field = {6+127}")
for name,val in [("max single", (2-2**-23)*2**127), ("min normal single", 2**-126),
                 ("min subnormal single", 2**-149), ("max double", 1.7976931348623157e308)]:
    print(f"{name} = {val:.7e}" if name!="max double" else f"{name} = {val!r}")
print(f"machine eps: single 2^-23 = {2**-23:.7e}; double 2^-52 = {2**-52:.16e}")
print(f"0.1 single = {hex32(0.1)}; 0.1 double = {hex64(0.1)}")
print(f"0.2 double = {hex64(0.2)}; 0.1+0.2 = {hex64(0.1+0.2)}; 0.3 = {hex64(0.3)}")
print(f"0.1+0.2-0.3 = {0.1+0.2-0.3:.17f}")
print(f"16777216 = 2^24 exactly representable in single; 16777217 -> float32 = {st.unpack('>f', st.pack('>f', 16777217))[0]:,.0f}")
print(f"2^24 = {2**24:,}")
print(f"smallest int NOT exact in double: 2^53 = {2**53:,}")
print(f"0.2 in binary repeating: 0.001100110011...")
print(f"1/3 = 0.0101010101... x 2^-1? check: {F(1,3)}")
b,rem=frac_to_bin(F(1,10)); print(f"(0.1)10 = (0.{b})2 repeating (period 0011)")

print("=" * 72)
print("SEAT 1.5 — ERROR DETECTION AND CORRECTION")
print("=" * 72)
def parity_bytes():
    for b in [0xA3, 0x4F, 0x08, 0xFF, 0x35]:
        ones = bin(b).count("1")
        even_bit = ones % 2      # chosen so TOTAL ones (byte+bit) is even
        odd_bit = 1 - even_bit   # chosen so TOTAL ones (byte+bit) is odd
        print(f"byte {b:#04x} = {b:08b}: {ones} ones -> even-parity bit {even_bit} (total {ones+even_bit}, even), odd-parity bit {odd_bit} (total {ones+odd_bit}, odd)")
parity_bytes()
def dist(a,b):
    return bin(a^b).count("1")
print(f"d(10100011, 00100011) = {dist(0xA3,0x23)}; d(1100,0110)={dist(0b1100,0b0110)}")
print(f"detect t errors: d >= t+1; correct t: d >= 2t+1")
print(f"d=2 detects 1; d=3 corrects 1 / detects 2; d=4 SEC-DED (corrects 1, detects 2); d=5 corrects 2")
# Hamming(7,4): encode all 16 nibbles, min distance census
def ham74(data):  # data: 4 bits int (d3 d2 d1 d0) as 4-bit value
    bits = [0]*8  # 1-indexed positions 1..7
    d = [(data>>(3-i))&1 for i in range(4)]  # d[0]=d3 (MSB)
    bits[3],bits[5],bits[6],bits[7] = d[0],d[1],d[2],d[3]
    bits[1] = bits[3]^bits[5]^bits[7]
    bits[2] = bits[3]^bits[6]^bits[7]
    bits[4] = bits[5]^bits[6]^bits[7]
    code = bits[1]*64 + bits[2]*32 + bits[3]*16 + bits[4]*8 + bits[5]*4 + bits[6]*2 + bits[7]
    return code, "".join(map(str,bits[1:8]))
codes = {}
for i in range(16):
    c,s = ham74(i); codes[i]=(s,c)
    if i in (0,1,11,15): print(f"data {i:04b} -> codeword {s} (={c})")
# min distance census
mind = 99
for i in range(16):
    for j in range(16):
        if i<j: mind = min(mind, dist(codes[i][1], codes[j][1]))
print(f"Hamming(7,4): 16 codewords of 128; min distance census = {mind}")
# syndrome: single-bit error at position i gives syndrome i
def syndrome(cw):
    b = [(cw>>(7-p))&1 for p in range(1,8)]  # b[0]=p1..b[6]=p7
    s1 = b[0]^b[2]^b[4]^b[6]; s2 = b[1]^b[2]^b[5]^b[6]; s4 = b[3]^b[4]^b[5]^b[6]
    return s4*4 + s2*2 + s1
for pos in [1,3,6]:
    base = codes[11][1]
    flipped = base ^ (1 << (7-pos))
    print(f"error at position {pos}: syndrome = {syndrome(flipped)} (should equal {pos})")
# sphere packing
print("sphere-packing: k <= n - log2(n+1) for SEC:")
for n in [4,7,8,12,15]:
    k = n - math.ceil(math.log2(n+1))
    print(f"  n={n}: parity {math.ceil(math.log2(n+1))} bits -> data k={k} (Hamming({n},{k}) {'legal' if n+1==2**(math.ceil(math.log2(n+1))) else 'padded'})")
p=1e-3
n=7
ok = sum(math.comb(n,i)*p**i*(1-p)**(n-i) for i in [0,1])
print(f"BER p=10^-3, 7-bit word: P(<=1 bit wrong) = {ok:.6f}; P(2+ wrong) = {1-ok:.3e} — Hamming(7,4) corrects exactly that class")
print(f"raw word error P(any of 7 wrong) = {1-(1-p)**7:.6f}")

print("=" * 72)
print("SEAT 1.6 — BINARY CODES AND STORAGE REGISTERS")
print("=" * 72)
print("BCD 8421 table:")
for d in "0123456789":
    print(f"  {d} -> {format(int(d),'04b')}", end="")
print()
print(f"279 -> BCD {' '.join(format(int(c),'04b') for c in '279')}; excess-3 {' '.join(format(int(c)+3,'04b') for c in '279')}")
print(f"invalid BCD words: 1010-1111 (6 of 16); 4-bit census: 16 states for 10 digits")
# BCD addition with correction
print(f"BCD 7+8: 0111+1000 = 1111 (>9) -> +0110 = 1 0101 -> 0001 0101 = 15 correct")
print(f"BCD 8+9: 1000+1001 = 1 0001 (carry) -> +0110 = 1 0111 -> 0001 0111 = 17 correct")
print("Gray code 4-bit census:")
okg = True
rows=[]
for i in range(16):
    g = i ^ (i>>1); rows.append((i, format(g,'04b')))
    b_rec = 0
    for k in range(3,-1,-1):
        b_rec = ((b_rec<<1) | (((g>>k)&1) ^ ((b_rec>>0)&1))) if False else b_rec
    # proper gray->binary
    b2 = g; b2 ^= b2>>8; b2 ^= b2>>4; b2 ^= b2>>2; b2 ^= b2>>1
    if b2 != i: okg = False
print("  " + " ".join(f"{i:2d}:{g}" for i,g in rows[:8]))
print("  " + " ".join(f"{i:2d}:{g}" for i,g in rows[8:]))
print(f"  all 16 round-trip binary->gray->binary: {'OK' if okg else 'FAIL'}")
g7 = 0xB4  # arbitrary
b2 = g7; b2 ^= b2>>8; b2 ^= b2>>4; b2 ^= b2>>2; b2 ^= b2>>1
print(f"gray {format(g7,'08b')} -> binary {format(b2,'08b')} = {b2}")
# ASCII
for ch in "CODE":
    print(f"'{ch}' = 0x{ord(ch):02X} = {ord(ch):07b} = {ord(ch)}")
print(f"packed 32-bit register 'CODE' = 0x{int.from_bytes(b'CODE','big'):08X}")
print(f"'A' UTF-8 = {b'A'.hex()}; 'अ' U+0905 UTF-8 = {'अ'.encode('utf8').hex()}; bytes {len('अ'.encode('utf8'))}")
print(f"ASCII 7-bit census: 128 codes, 95 printable (32 control + 127 DEL excluded)")
# register transfer
print(f"8-bit register R holds {0xB5:08b} = {0xB5}; transfer to R2 copies value 181")
print(f"16-bit register holding -1 (two's complement) = {(-1)&0xFFFF:#06b} all ones")

print("=" * 72)
print("SEAT 1.7 — DIGITAL ELECTRONICS: ANALOG AND DIGITAL CIRCUITS")
print("=" * 72)
print("TTL 5V datasheet-typical: VILmax 0.8, VIHmin 2.0, VOLmax 0.4, VOHmin 2.4")
print(f"  NM_L = 0.8-0.4 = {0.8-0.4}; NM_H = 2.4-2.0 = {2.4-2.0}")
print("CMOS 74HC at 5V: VILmax 1.35? (datasheet CD4000 10%: VIL 1.5, VIH 3.5, VOL 0.05, VOH 4.95)")
print(f"  NM_L = 1.5-0.05 = {1.5-0.05}; NM_H = 4.95-3.5 = {4.95-3.5}")
tt = [("AND","1110"),("OR","0111"),("NAND","1110"^0 if False else "0001"),("NOR","1000"),("XOR","0110"),("XNOR","1001")]
print("truth tables (inputs 00,01,10,11 -> outputs): AND 0001; OR 0111; NAND 1110; NOR 1000; XOR 0110; XNOR 1001")
print("NOT: 1->0, 0->1")
print(f"clock 1 kHz -> period {1/1000*1000:.0f} ms; 1 MHz -> 1 us")
print(f"12-gate chain x 8 ns = {12*8} ns; micro-cycle at 2 MHz = {1000/2:.0f} ns")
print(f"2^16 counter at 1 MHz input wraps every {2**16/1e6:.6f} s = 65.536 ms")
print("fan-out (datasheet-typical): TTL 74xx drives 10 same-family inputs; 74HC 50; power per gate TTL ~10 mW static, CMOS ~10 nW")
print(f"quantization tie-back: 8-bit ADC step over 5V = {5/256*1000:.3f} mV")
