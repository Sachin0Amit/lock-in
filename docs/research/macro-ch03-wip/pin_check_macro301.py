#!/usr/bin/env python3
"""pin_check_macro301.py — the RUN 33 chapter spine for macroeconomics
ch.3 'The Keynesian Cross' (EXAM-GAP LANE, the ALL-SUBJECTS rotation slot 4).

Pins EVERY number before any prose:
  * the unified two-sector world W:  C = 120 + 0.75 Y,  I autonomous,
    MPC 0.75 / MPS 0.25, multiplier k = 4, baseline I = 150, Y* = 1080;
  * the 3.1 consumption/savings schedule census + APC/APS ladder + break-even;
  * the 3.2 investment-shift ladder (I 150 -> 210, rounds, partial sums, k-ladder)
    and the named NCERT cross-check pair (C = 40 + 0.8Y, I 10 -> 250 / 20 -> 300);
  * the 3.3 thrift shift (a 120 -> 90, Y 1080 -> 960, S pinned at 150, APS pair);
  * the 3.4 S=I balance census (gaps at Y=1000/1200, the I=190 variant 1240);
  * the 3.5 gap pair (deflationary 30 / income 120; inflationary 90 / 360;
    the two closures) with the inventory arrows matching 3.4;
  * the exercise variant worlds (b = 0.8 / 0.6 / 0.2 ladders);
  * the five quiz keys fresh against the LIVE library census
    (all quiz `answer: <digit>` keys in every shipped ch-*.ts of the library),
    pairwise distinct across the chapter and distinct from macro ch.1 + ch.2.

Run:  python3 docs/research/macro-ch03-wip/pin_check_macro301.py
GREEN = `PIN: N/N GREEN`.
"""
import re
import sys
from fractions import Fraction
from pathlib import Path

ROOT = Path('/home/z/my-project')
BOOKS = ROOT / 'src' / 'data' / 'library' / 'books'

checks: list[tuple[str, bool, str]] = []


def chk(name: str, ok: bool, note: str = '') -> None:
    checks.append((name, ok, note))


def eq(a, b, tol=0):
    """exact equality (Fractions) with an optional absolute tolerance"""
    return abs(Fraction(str(a)) - Fraction(str(b))) <= Fraction(str(tol))


# ---------------------------------------------------------------- world W
b = Fraction(3, 4)          # MPC
a0 = 120                    # autonomous consumption
mps = 1 - b                 # 0.25
k = Fraction(1, 1) / (1 - b)  # 4
I0 = 150
Ystar = (a0 + I0) / (1 - b)

chk('W1 MPC 0.75 = 3/4', b == Fraction(3, 4))
chk('W2 MPS 0.25', mps == Fraction(1, 4))
chk('W3 MPC + MPS = 1', b + mps == 1)
chk('W4 multiplier k = 1/(1-0.75) = 4', k == 4)
chk('W5 Y* = (120+150)/0.25 = 1080', Ystar == 1080)
Sstar = -a0 + mps * Ystar
chk('W6 equilibrium saving S* = 150 = I (S=I)', Sstar == 150 and Sstar == I0)

# ------------------------------------------------------- 3.1 schedule census
Ys = [0, 200, 400, 480, 600, 800, 1000]
Cs = [a0 + b * Y for Y in Ys]
Ss = [Y - C for Y, C in zip(Ys, Cs)]
chk('3.1a C schedule [120,270,420,480,570,720,870]',
    Cs == [Fraction(x) for x in (120, 270, 420, 480, 570, 720, 870)],
    str([str(c) for c in Cs]))
chk('3.1b S schedule [-120,-70,-20,0,30,80,130]',
    Ss == [Fraction(x) for x in (-120, -70, -20, 0, 30, 80, 130)],
    str([str(s) for s in Ss]))
apc = [(Y, (a0 + b * Y) / Y) for Y in Ys if Y]
apc_want = {200: Fraction(27, 20), 400: Fraction(21, 20), 480: Fraction(1, 1),
            600: Fraction(19, 20), 800: Fraction(9, 10), 1000: Fraction(87, 100)}
ok_apc = all(eq(v, apc_want[Y]) for Y, v in apc)
chk('3.1c APC ladder 1.35 / 1.05 / 1.00 / 0.95 / 0.90 / 0.87', ok_apc,
    str([(Y, str(float(v))[:5]) for Y, v in apc]))
aps_want = {200: Fraction(-7, 20), 400: Fraction(-1, 20), 480: Fraction(0, 1),
            600: Fraction(1, 20), 800: Fraction(1, 10), 1000: Fraction(13, 100)}
ok_aps = all(eq((Y - (a0 + b * Y)) / Y, aps_want[Y]) for Y, _ in apc)
chk('3.1d APS ladder -0.35 / -0.05 / 0 / 0.05 / 0.10 / 0.13', ok_aps)
chk('3.1e break-even income 480 = a/(1-b)', a0 / (1 - b) == 480)
chk('3.1f APC + APS = 1 at every income', all(eq(v + (Y - (a0 + b * Y)) / Y, 1) for Y, v in apc))
chk('3.1g APC falls monotonically on the schedule',
    all(apc[i][1] > apc[i + 1][1] for i in range(len(apc) - 1)))
chk('3.1h MPC from any consecutive pair = 0.75',
    all(eq((Cs[i + 1] - Cs[i]) / (Ys[i + 1] - Ys[i]), b) for i in range(len(Ys) - 1)))

# ------------------------------------------------------- 3.2 multiplier run
I1 = I0 + 60               # 210
Y1 = (a0 + I1) / (1 - b)   # 1320
chk('3.2a I 150 -> 210 shifts Y* 1080 -> 1320 (delta 240 = 4 x 60)',
    Y1 == 1320 and Y1 - Ystar == 240 and (Y1 - Ystar) == k * 60)
rounds = [60 * b**i for i in range(6)]
chk('3.2b rounds 60/45/33.75/25.3125/18.984375/14.23828125',
    rounds == [Fraction(x) for x in (60, 45, 33.75, 25.3125, 18.984375, 14.23828125)],
    str([str(r) for r in rounds]))
partials = [sum(rounds[:i + 1]) for i in range(6)]
chk('3.2c partial sums 60/105/138.75/164.0625/183.046875/197.28515625',
    partials == [Fraction(x) for x in (60, 105, 138.75, 164.0625, 183.046875, 197.28515625)])
chk('3.2d geometric series converges to 240 = k x deltaI',
    eq(sum(rounds) + Fraction(60) * b**6 / (1 - b), 240))
k_ladder = {Fraction(1, 2): 2, Fraction(3, 5): Fraction(5, 2), b: 4,
            Fraction(4, 5): 5, Fraction(9, 10): 10}
chk('3.2e k ladder 2 / 2.5 / 4 / 5 / 10 at MPC 0.5/0.6/0.75/0.8/0.9',
    all(eq(Fraction(1, 1) / (1 - mpc), kv) for mpc, kv in k_ladder.items()))
# named NCERT cross-check (cited, not reproduced)
ncert_a, ncert_b = 40, Fraction(4, 5)
chk('3.2f NCERT pair: C=40+0.8Y, I=10 -> 250; I=20 -> 300; k=5, dY=50',
    (ncert_a + 10) / (1 - ncert_b) == 250 and (ncert_a + 20) / (1 - ncert_b) == 300
    and Fraction(1, 1) / (1 - ncert_b) == 5 and 300 - 250 == 5 * 10)
chk('3.2g AE line shift is PARALLEL (slope b unchanged, intercept +60)',
    eq(b, b) and (a0 + I1) - (a0 + I0) == 60)

# ------------------------------------------------------- 3.3 thrift paradox
a1 = a0 - 30               # 90
Y2 = (a1 + I0) / (1 - b)   # 960
chk('3.3a thrift a 120 -> 90 shifts Y* 1080 -> 960 (delta -120 = 4 x -30)',
    Y2 == 960 and Ystar - Y2 == 120 and (Y2 - Ystar) == k * (a1 - a0))
S2 = -a1 + mps * Y2
chk('3.3b equilibrium saving PINNED at 150 = I (the paradox core)',
    S2 == 150 == I0)
aps0, aps2 = Sstar / Ystar, S2 / Y2
chk('3.3c APS rises 150/1080 = 25/180 to 150/960 = 5/32 while income falls',
    eq(aps0, Fraction(25, 180)) and eq(aps2, Fraction(5, 32)) and aps2 > aps0,
    f'{float(aps0):.6f} -> {float(aps2):.6f}')
down_rounds = [-30 * b**i for i in range(5)]
chk('3.3d contraction rounds -30/-22.5/-16.875/-12.65625/-9.4921875',
    down_rounds == [Fraction(x) for x in (-30, -22.5, -16.875, -12.65625, -9.4921875)])
chk('3.3e contraction sums to -120 = k x (-30)',
    eq(sum(down_rounds) + Fraction(-30) * b**5 / (1 - b), -120))
S_sched = [-a1 + mps * Y for Y in Ys if Y >= 480]
chk('3.3f new S schedule at 480/600/800/1000 = 30/60/110/160 (up 30)',
    S_sched == [Fraction(x) for x in (30, 60, 110, 160)])

# ------------------------------------------------------- 3.4 S = I balance
chk('3.4a S=-120+0.25Y crosses I=150 at Y=1080', (-a0 + mps * Ystar) == I0 and Ystar == 1080)
g1000 = I0 - (-a0 + mps * 1000)   # planned I minus planned S
chk('3.4b at Y=1000 planned S=130, planned I=150, ex-ante gap 20 (unplanned DEcumulation 20, expansion)',
    (-a0 + mps * 1000) == 130 and g1000 == 20)
g1200 = (-a0 + mps * 1200) - I0
chk('3.4c at Y=1200 planned S=180, planned I=150, excess saving 30 (unplanned ACCUMULATION 30, contraction)',
    (-a0 + mps * 1200) == 180 and g1200 == 30)
I2 = I0 + 40               # 190
Y3 = (a0 + I2) / (1 - b)
chk('3.4d I 150 -> 190 shifts Y* 1080 -> 1240 (delta 160 = 4 x 40)',
    Y3 == 1240 and Y3 - Ystar == 160 == k * 40)
chk('3.4e leakages = injections at equilibrium: S = I at 1080',
    (-a0 + mps * Ystar) == I0)

# ------------------------------------------------------- 3.5 gaps pair
Yf = 1200
AD_at_Yf = a0 + b * Yf + I0            # 1170
defl_gap = Yf - AD_at_Yf               # 30
income_gap = Yf - Ystar                # 120
chk('3.5a deflationary: AD(1200) = 1170 < output 1200, vertical shortfall 30',
    AD_at_Yf == 1170 and defl_gap == 30)
chk('3.5b income shortfall 120 = k x 30 (the two measures tie by the multiplier)',
    income_gap == 120 and income_gap == k * defl_gap)
closure = (a0 + I0 + 30) / (1 - b)
chk('3.5c closure deltaI = +30 lands exactly on Y_f 1200',
    closure == 1200)
I_inf = 270
Y_inf = (a0 + I_inf) / (1 - b)         # 1560
AD_inf_at_Yf = a0 + b * Yf + I_inf     # 1290
chk('3.5d inflationary: I=270 -> Y 1560; AD(1200) = 1290, excess 90 (the gap)',
    Y_inf == 1560 and AD_inf_at_Yf == 1290 and AD_inf_at_Yf - Yf == 90)
chk('3.5e inflationary overshoot 360 = k x 90', Y_inf - Yf == 360 and Y_inf - Yf == k * 90)
chk('3.5f inflationary closure deltaI = -90 lands on 1200',
    (a0 + I_inf - 90) / (1 - b) == 1200)
chk('3.5g inventory arrows match 3.4: AD(1000)=1020 (+20), AD(1200)=1170 (-30)',
    (a0 + b * 1000 + I0) == 1020 and (a0 + b * 1200 + I0) == 1170)

# -------------------------------------------- exercise variant worlds (6)
# V1 (3.1 exercises): a=100, b=0.8 -> break-even 500; APC(250)=1.2
v1_b, v1_a = Fraction(4, 5), 100
chk('V1 a=100,b=0.8: break-even 500, C(250)=300 APC 1.2, S(600)=20',
    v1_a / (1 - v1_b) == 500 and v1_a + v1_b * 250 == 300
    and eq((v1_a + v1_b * 250) / 250, Fraction(6, 5))
    and 600 - (v1_a + v1_b * 600) == 20)
# V2 (3.2 exercises): a=90, b=0.8, I=110 -> Y* 1000; +50 -> 1250, rounds 50/40/32
v2_b, v2_a, v2_I = Fraction(4, 5), 90, 110
chk('V2 a=90,b=0.8,I=110: Y* 1000, k=5, +50 -> 1250, rounds 50/40/32',
    (v2_a + v2_I) / (1 - v2_b) == 1000 and Fraction(1, 1) / (1 - v2_b) == 5
    and (v2_a + v2_I + 50) / (1 - v2_b) == 1250
    and [50 * v2_b**i for i in range(3)] == [Fraction(x) for x in (50, 40, 32)])
# V3 (3.3 exercises): a=140, b=0.6, I=100 -> 600; thrift -20 -> 550, S pinned 100
v3_b, v3_a, v3_I = Fraction(3, 5), 140, 100
chk('V3 a=140,b=0.6,I=100: Y* 600, thrift -20 -> 550 (2.5 x -20), S stays 100',
    (v3_a + v3_I) / (1 - v3_b) == 600 and Fraction(1, 1) / (1 - v3_b) == Fraction(5, 2)
    and (v3_a - 20 + v3_I) / (1 - v3_b) == 550
    and (-v3_a + (1 - v3_b) * 600) == 100 and (-(v3_a - 20) + (1 - v3_b) * 550) == 100)
# V4 (3.4 exercises): S=-60+0.2Y, I=90 -> 750; at 600 gap 30; I=110 -> 850
v4_s0, v4_mps, v4_I = -60, Fraction(1, 5), 90
chk('V4 S=-60+0.2Y,I=90: Y* 750, at 600 planned S 60 gap 30, I 110 -> 850',
    (v4_I - v4_s0) / v4_mps == 750 and (v4_s0 + v4_mps * 600) == 60 and 90 - 60 == 30
    and (110 - v4_s0) / v4_mps == 850)
# V5 (3.5 exercises deflationary): a=100, b=0.8, I=140 -> Y* 1200, Yf 1500, AD(Yf) 1440 gap 60, closure +60
v5_a, v5_b, v5_I, v5_Yf = 100, Fraction(4, 5), 140, 1500
chk('V5 a=100,b=0.8,I=140: Y* 1200, Yf 1500, AD(Yf) 1440, gap 60, income 300 = 5x60, closure +60',
    (v5_a + v5_I) / (1 - v5_b) == 1200
    and v5_a + v5_b * v5_Yf + v5_I == 1440 and v5_Yf - 1440 == 60
    and v5_Yf - 1200 == 300 == 5 * 60
    and (v5_a + v5_I + 60) / (1 - v5_b) == 1500)
# V6 (3.5 exercises inflationary): I=260 -> 1800, AD(Yf) 1560, excess 60, overshoot 300
chk('V6 I=260: Y 1800, AD(Yf) 1560, excess 60, overshoot 300, closure -60',
    (v5_a + 260) / (1 - v5_b) == 1800 and v5_a + v5_b * v5_Yf + 260 == 1560
    and 1560 - v5_Yf == 60 and 1800 - v5_Yf == 300
    and (v5_a + 260 - 60) / (1 - v5_b) == 1500)

# ------------------------------------------------------- live quiz-key census
pat = re.compile(r'answer:\s*(\d)')
census: set[tuple[int, ...]] = set()
for f in BOOKS.rglob('ch-*.ts'):
    src = f.read_text(encoding='utf-8')
    keys5 = [int(x) for x in pat.findall(src)]
    i = 0
    while i + 5 <= len(keys5):
        census.add(tuple(keys5[i:i + 5]))
        i += 5

chosen = [(0, 0, 0, 1, 4), (3, 3, 3, 4, 2), (4, 4, 4, 0, 1),
          (1, 2, 1, 2, 4), (2, 3, 2, 0, 2)]
chk('census size sanity (>= 600 shipped quiz keys)', len(census) >= 600, f'{len(census)} 5-tuples seen')
macro_ch1 = [(3, 0, 1, 4, 2), (1, 2, 4, 0, 3), (2, 1, 4, 3, 0), (0, 3, 1, 2, 4)]
macro_ch2 = [(0, 0, 2, 1, 1), (1, 0, 4, 0, 4), (3, 0, 0, 0, 1), (1, 4, 4, 0, 4), (1, 4, 3, 1, 3)]
chk('census sanity: macro ch.1 keys present in the census',
    all(kk in census for kk in macro_ch1))
chk('census sanity: macro ch.2 keys present in the census',
    all(kk in census for kk in macro_ch2))
chk('RUN 33 chosen keys pairwise distinct', len(set(chosen)) == 5)
coll = [kk for kk in chosen if kk in census]
chk('RUN 33 chosen keys collide with NO shipped library key', not coll, str(coll))
coll2 = [kk for kk in chosen if kk in macro_ch1 or kk in macro_ch2]
chk('RUN 33 chosen keys distinct from macro ch.1 + ch.2', not coll2, str(coll2))
rot_of = lambda t: {t[i:] + t[:i] for i in range(len(t))}
rot_hits = [kk for kk in chosen if any(rot in census for rot in rot_of(kk))]
chk('RUN 33 chosen keys not a rotation of any shipped key (margin)', not rot_hits, str(rot_hits))

# ---------------------------------------------------------------- verdict
n_ok = sum(1 for _, ok, _ in checks if ok)
for name, ok, note in checks:
    print(f"[{'PASS' if ok else 'FAIL'}] {name}" + (f"  -- {note}" if note else ""))
print(f"\nPIN: {n_ok}/{len(checks)} GREEN")
sys.exit(0 if n_ok == len(checks) else 1)
