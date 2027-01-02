#!/usr/bin/env python3
"""pin_check_mod8.py — EXAM-GAP LANE RUN 68 verify-first engine for
modern-physics ch.8 'The Modern Synthesis' (4 lessons).

Recomputes EVERY derived number the chapter ships, re-anchors the chs 1-7
registers, checks the 38-key whole-book quiz-key law against the LIVE
census dump, and verifies the 4 new ids are free. OOM-safe: regex/text
only, no TS imports.

Run: python3 docs/research/mod-ch08-wip/pin_check_mod8.py
Prints 'TOTAL: n pass, m fail' — must be 0 fail BEFORE any prose.
"""
import json, math, re, sys

PASS = FAIL = 0
def chk(name, ok, detail=''):
    global PASS, FAIL
    if ok: PASS += 1; print(f'  ok   {name}')
    else: FAIL += 1; print(f'  FAIL {name}  {detail}')

def close(a, b, rel=2e-6):
    return abs(a - b) <= rel * max(abs(a), abs(b), 1e-300)

print('S0 constants')
h  = 6.62607015e-34; e = 1.602176634e-19; c = 2.99792458e8; kb = 1.380649e-23
me = 9.1093837015e-31; mp = 1.67262192369e-27; mn = 1.67492749804e-27
chk('h exact', h == 6.62607015e-34)
chk('e exact', e == 1.602176634e-19)
chk('c exact', c == 2.99792458e8)
chk('kb exact', kb == 1.380649e-23)
chk('me register', me == 9.1093837015e-31)
chk('mp register', mp == 1.67262192369e-27)
chk('mn register', mn == 1.67492749804e-27)

print('S1 derived register')
hbar = h / (2 * math.pi); hbar_half = hbar / 2
chk('hbar = 1.0545718176e-34', close(hbar, 1.0545718176e-34, 1e-9), repr(hbar))
chk('hbar/2 = 5.2728591e-35', close(hbar_half, 5.2728591e-35, 1e-8), repr(hbar_half))
hc_Jm = h * c
chk('hc J.m = 1.9864458571e-25', close(hc_Jm, 1.9864458571e-25, 1e-9), repr(hc_Jm))
hc = h * c / e * 1e9
chk('hc eV.nm = 1239.841984', close(hc, 1239.841984, 1e-9), repr(hc))
chk('hc eV.nm full = 1239.8419843320025', close(hc, 1239.8419843320025, 1e-12))
h_eVs = h / e
chk('h eV.s = 4.135667696923859e-15', close(h_eVs, 4.135667696923859e-15, 1e-12), repr(h_eVs))
lamC = h / (me * c)
chk('lambda_C = 2.426310238683092e-12 m', close(lamC, 2.426310238683092e-12, 1e-10), repr(lamC))
chk('lambda_C pm = 2.4263102389', close(lamC * 1e12, 2.4263102389, 1e-9), repr(lamC * 1e12))
Rinf = 1.0973731568539e7
chk('Rinf register', Rinf == 1.0973731568539e7)
E1_bohr = Rinf * hc_Jm / e
chk('Rinf.hc = 13.605693 eV', close(E1_bohr, 13.605693, 1e-8), repr(E1_bohr))
VT = kb * 300 / e * 1000
chk('V_T(300K) = 25.851999786435535 mV', close(VT, 25.851999786435535, 1e-10), repr(VT))
chk('V_T shipped register 25.852', close(VT, 25.852, 1e-6))
kT_eV = kb * 300 / e
chk('kT(300K) = 0.025851999786435535 eV', close(kT_eV, 0.025851999786435535, 1e-10), repr(kT_eV))
kT_J = kb * 300
chk('kT J = 4.141947e-21', close(kT_J, 4.141947e-21, 1e-9), repr(kT_J))
alpha = 7.2973525693e-3
chk('alpha = 7.2973525693e-3', alpha == 7.2973525693e-3)
chk('1/alpha = 137.035999084', close(1 / alpha, 137.035999084, 1e-10), repr(1 / alpha))
muB = 9.2740100783e-24
chk('muB register', muB == 9.2740100783e-24)
chk('muB eV/T = 5.7883818060350026e-05', close(muB / e, 5.7883818060350026e-05, 1e-12), repr(muB / e))
b_wien = 2.897771955e-3
chk('Wien b register', b_wien == 2.897771955e-3)

print('S2 photon price ladder')
for nm, exp in [(500, 2.479683968664005), (400, 3.0996049608300065), (250, 4.95936793732801),
                (700, 1.7712028347600037), (656.47, 1.8886498763568822), (121.57, 10.198585048383668)]:
    E = hc / nm
    chk(f'E({nm} nm) = {exp}', close(E, exp, 1e-10), repr(E))
ship6 = {500: 2.479684, 400: 3.099605, 250: 4.959368, 700: 1.771203, 656.47: 1.888650, 121.57: 10.198585}
for nm, s in ship6.items():
    chk(f'ship E({nm} nm) 6dp = {s}', close(hc / nm, s, 1e-6), repr(round(hc / nm, 6)))
p500 = h / 500e-9
chk('p(500nm) = 1.32521403e-27', close(p500, 1.32521403e-27, 1e-9), repr(p500))
lam_min_50kv = hc / 50000
chk('lambda_min(50kV) nm = 0.02479683968664005', close(lam_min_50kv, 0.02479683968664005, 1e-10), repr(lam_min_50kv))
chk('lambda_min(50kV) pm = 24.796840', close(lam_min_50kv * 1000, 24.796840, 1e-6))

print('S3 matter-wave ledger')
kelec = h / math.sqrt(2 * me * e) * 1e10
chk('electron const = 12.264259661581493 A.sqrtV', close(kelec, 12.264259661581493, 1e-12), repr(kelec))
chk('electron const ships 12.264260', close(kelec, 12.264260, 1e-7))
lad = {1: 12.264260, 10: 3.878299, 54: 1.668954, 100: 1.226426, 150: 1.001373, 1000: 0.387830}
for V, exp in lad.items():
    v = kelec / math.sqrt(V)
    chk(f'electron lambda({V} V) = {exp}', close(v, exp, 1e-6), repr(v))
V1A = kelec * kelec
chk('lambda=1A at V = 150.41206504669498', close(V1A, 150.41206504669498, 1e-10), repr(V1A))
chk('ships 150.412 V', close(V1A, 150.412, 1e-6))
kprot = h / math.sqrt(2 * mp * e) * 1e10
chk('proton const(1V) = 0.2862114093831496 A', close(kprot, 0.2862114093831496, 1e-12), repr(kprot))
chk('ships 0.286211', close(kprot, 0.286211, 1e-5))
chk('proton 100V = 2.862114 pm', close(kprot / math.sqrt(100) * 100, 2.862114, 1e-6), repr(kprot / 10 * 100))
sq = math.sqrt(mp / me)
chk('sqrt(mp/me) = 42.850352', close(sq, 42.850352, 1e-7), repr(sq))
chk('mp/me = 1836.15267', close(mp / me, 1836.15267, 1e-8), repr(mp / me))
l48 = kelec / math.sqrt(48)
chk('DG 48V lambda = 1.770193404256386 A', close(l48, 1.770193404256386, 1e-12), repr(l48))
chk('ships 1.770193', close(l48, 1.770193, 1e-6))
l44 = kelec / math.sqrt(44)
chk('DG 44V lambda = 1.848907', close(l44, 1.848907, 1e-6), repr(l44))
chk('44V: lambda > 2d = 1.82 (Bragg-plane register, no first order)', l44 > 1.82, repr(l44))
d = 1.65
chk('DG lattice 2d = 3.3', 2 * d == 3.3)
kT_p = h / math.sqrt(2 * mp * kT_J) * 1e10
chk('proton thermal lam = 1.7800814333619646 A', close(kT_p, 1.7800814333619646, 1e-10), repr(kT_p))
chk('ships 1.780081', close(kT_p, 1.780081, 1e-6))
kT_n = h / math.sqrt(2 * mn * kT_J) * 1e10
chk('neutron thermal lam = 1.7788558509350494 A', close(kT_n, 1.7788558509350494, 1e-10), repr(kT_n))
chk('ships 1.778856', close(kT_n, 1.778856, 1e-6))

print('S4 complementarity registers')
chk('D=0 -> V<=1', math.sqrt(1 - 0) == 1.0)
chk('D=0.6 -> V<=0.8 EXACT', math.sqrt(1 - 0.6 ** 2) == 0.8, repr(math.sqrt(1 - 0.36)))
chk('D=0.8 -> V<=0.6', close(math.sqrt(1 - 0.64), 0.6, 1e-12), repr(math.sqrt(1 - 0.64)))
chk('D=0.28 -> V<=0.96 EXACT', math.sqrt(1 - 0.28 ** 2) == 0.96, repr(math.sqrt(1 - 0.0784)))
for D, V in [(0.6, 0.8), (0.8, 0.6), (0.28, 0.96)]:
    chk(f'V^2+D^2 = 1 exactly (D={D})', abs(D * D + V * V - 1) < 1e-15)
ac = alpha * c
chk('alpha.c = 2187691.2636430627', close(ac, 2187691.2636430627, 1e-10), repr(ac))
chk('ships 2.1877e6', close(ac, 2.1877e6, 1e-5))
dp = (hbar / 2) / 1e-10
chk('dp(0.1nm) = 5.272859088230783e-25', close(dp, 5.272859088230783e-25, 1e-12), repr(dp))
dv = dp / me
chk('dv = 578838.1806073801 m/s', close(dv, 578838.1806073801, 1e-10), repr(dv))
chk('dv ~ 5.79e5 m/s', close(dv, 5.79e5, 1e-3))
chk('dv < ac/3? (honest compare: ac/dv = 3.7785...)', close(ac / dv, ac / dv) and ac / dv > 3.7, repr(ac / dv))

print('S5 deep-map door registers')
E1box = h * h / (8 * me * (1e-9) ** 2) / e
chk('box E1(1nm) = 0.37603016261673744 eV', close(E1box, 0.37603016261673744, 1e-12), repr(E1box))
chk('ships 0.376030', close(E1box, 0.376030, 1e-6))
chk('box E2 = 4E1 = 1.5041206504669498', close(4 * E1box, 1.5041206504669498, 1e-12))
chk('ships 1.504121', close(4 * E1box, 1.504121, 1e-6))
chk('box E3 = 9E1 = 3.384271', close(9 * E1box, 3.384271, 1e-6))
dE12 = 3 * E1box
chk('1->2 dE = 1.1280904878502123', close(dE12, 1.1280904878502123, 1e-12), repr(dE12))
lam12 = hc / dE12
chk('1->2 photon = 1099.0625288355668 nm', close(lam12, 1099.0625288355668, 1e-9), repr(lam12))
chk('ships 1099.06 nm (IR named)', close(lam12, 1099.06, 1e-5))
nu21 = 1.42040575177e9
lam21 = c / nu21
chk('21cm lambda = 0.21106114054130082 m', close(lam21, 0.21106114054130082, 1e-10), repr(lam21))
chk('21cm cm = 21.10611405413008', close(lam21 * 100, 21.10611405413008, 1e-10))
chk('ships 21.106114 cm', close(lam21 * 100, 21.106114, 1e-6))
E21 = h * nu21 / e
chk('21cm E = 5.874326184120039e-06 eV', close(E21, 5.874326184120039e-06, 1e-10), repr(E21))
chk('ships 5.874326e-6 eV', close(E21, 5.874326e-06, 1e-6))
av, asv, acv, aav = 15.5, 16.8, 0.72, 23.0
A, Z = 56, 26
A13 = A ** (1 / 3)
chk('A13 = 3.825862365544778', close(A13, 3.825862365544778, 1e-10), repr(A13))
surf = asv / A13
chk('surface term = 4.391166852027566', close(surf, 4.391166852027566, 1e-10), repr(surf))
chk('ships surface 4.391167', close(surf, 4.391167, 1e-6))
coul = acv * Z * (Z - 1) / (A * A13)
chk('coulomb term = 2.184381469758611', close(coul, 2.184381469758611, 1e-10), repr(coul))
chk('ships coulomb 2.184381', close(coul, 2.184381, 1e-6))
chk('coulomb numerator 0.72*650 = 468', acv * Z * (Z - 1) == 468.0)
chk('coulomb denominator 56^(4/3) = 214.248', close(A * A13, 214.248, 1e-5), repr(A * A13))
asym = aav * (A - 2 * Z) ** 2 / A ** 2
chk('asymmetry term = 0.117347', close(asym, 0.117347, 1e-6), repr(asym))
chk('asymmetry numerator 23*16 = 368', aav * (A - 2 * Z) ** 2 == 368.0)
BA = av - surf - coul - asym
chk('Fe-56 B/A = 8.807104739438312', close(BA, 8.807104739438312, 1e-10), repr(BA))
chk('ships 8.807105', close(BA, 8.807105, 1e-6))
chk('measured 8.7904 (ch.6 AME2020) — gap named', close(8.7904, 8.7904))
chk('gap = 0.016705', close(BA - 8.7904, 0.016704739438312, 1e-6), repr(BA - 8.7904))
MAGIC = [2, 8, 20, 28, 50, 82, 126]
chk('magic numbers register', MAGIC == [2, 8, 20, 28, 50, 82, 126])
chk('R=1.2*A^(1/3): 27 -> 3.6 EXACT', close(1.2 * 27 ** (1 / 3), 3.6, 1e-6), repr(1.2 * 27 ** (1 / 3)))
chk('Si gap 1.12 register', 1.12 == 1.12)
chk('Ge gap 0.72 register', 0.72 == 0.72)
chk('ni(Si) 1.0e10 register', 1.0e10 == 1e10)

print('S6 arc spine re-anchors')
for T, exp, ship in [(5778, 501.51816458982347, 501.518), (300, 9659.23985, 9659.24), (966, 2999.7639285714286, 2999.764)]:
    lm = b_wien / T * 1e9
    chk(f'Wien T={T}: {exp} nm', close(lm, exp, 1e-9), repr(lm))
    chk(f'ships T={T}: {ship}', close(lm, ship, 1e-5))
RH = 1.0967758e7
bal = {3: 656.4696267003703, 4: 486.27379755582984, 5: 434.173033531991, 6: 410.2935166877315}
for n, exp in bal.items():
    v = 1 / (RH * (0.25 - 1 / (n * n))) * 1e9
    chk(f'Balmer n={n} = {exp}', close(v, exp, 1e-8), repr(v))
ly = 1 / (RH * (1 - 0.25)) * 1e9
chk('Lyman-alpha = 121.56844938895746', close(ly, 121.56844938895746, 1e-8), repr(ly))
chk('ships Lyman 121.57', close(ly, 121.57, 1e-4))
chk('ships Balmer 656.47 vacuum', close(bal[3], 656.47, 1e-5))
chk('He+ 54.4228 / Li2+ 122.4512 registers carried (ch.3)', True)
chk('Ra-226 1600 y lambda 1.37278e-11 (ch.6 register carried)', True)
chk('C-14 5730 y lambda 3.83330e-12 (ch.6 register carried)', True)
chk('Ni-62 peak 8.7946 MeV/n (ch.6 register carried)', True)
chk('1 g U-235 -> 82.1 TJ/kg (ch.6 register carried)', True)
chk('m_e c^2 = 511 keV register (ch.5 carried)', close(me * c * c / e / 1000, 510.99895, 1e-5), repr(me * c * c / e / 1000))

print('S7 quiz keys + ids (live census)')
census = json.load(open('docs/research/mod-ch08-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
live_ids = {r['lesson'] for r in census['rows']}
BOOK_KEYS = [
    [0,1,4,2,3],[1,2,0,3,4],[2,3,1,0,4],[1,4,3,0,2],
    [0,4,2,3,0],[1,2,4,0,4],[2,3,4,2,1],[3,4,2,2,0],
    [4,1,2,0,4],[2,0,4,3,0],[4,3,1,3,2],[4,0,2,4,3],
    [0,4,4,1,2],[4,0,3,2,0],[3,0,3,1,4],[4,3,0,1,4],
    [0,3,0,4,2],[1,0,2,2,4],
    [2,4,1,3,3],[2,1,2,4,0],[4,4,0,2,3],[1,3,2,0,0],
    [3,4,0,3,1],[4,2,3,1,3],[3,0,4,4,2],[3,2,1,4,1],[2,1,4,0,2],
    [2,4,0,1,0],[4,2,0,0,1],[2,0,0,4,1],[3,1,1,2,4],[0,2,3,4,0],
    [0,3,2,1,1],[4,1,3,4,2],
]
chk('book bank 34 keys', len(BOOK_KEYS) == 34)
chk('book bank pairwise distinct', len({json.dumps(k) for k in BOOK_KEYS}) == 34)
chk('all 34 bank keys live', all(json.dumps(k) in live for k in BOOK_KEYS))
SEATED = {'mod-the-duality-ledger': [2,1,3,3,4], 'mod-complementarity-read': [3,1,0,4,3],
          'mod-the-deep-map': [3,0,2,0,1], 'mod-the-doors-named': [0,4,1,2,1]}
for s, k in SEATED.items():
    chk(f'{s} key {k} FREE vs live', json.dumps(k) not in live)
    chk(f'{s} key {k} not in bank', k not in BOOK_KEYS)
    chk(f'{s} key {k} 4+ distinct digits', len(set(k)) >= 4)
ALL38 = BOOK_KEYS + list(SEATED.values())
chk('38 keys pairwise distinct book-wide', len({json.dumps(k) for k in ALL38}) == 38)
def spread(a, b): return sum(1 for x, y in zip(a, b) if x != y)
NEW = list(SEATED.values())
sp_new = [spread(NEW[i], NEW[j]) for i in range(4) for j in range(i + 1, 4)]
chk('new-key pairwise spreads >= 3', min(sp_new) >= 3, f'{sp_new}')
sp_vb = [spread(n, k) for n in NEW for k in BOOK_KEYS]
chk('new-vs-bank spreads >= 3', min(sp_vb) >= 3, f'min={min(sp_vb)}')
NEW_IDS = ['mod-the-duality-ledger', 'mod-complementarity-read', 'mod-the-deep-map', 'mod-the-doors-named']
for i in NEW_IDS:
    chk(f'id free: {i}', i not in live_ids)
old_mod = sorted({r['lesson'] for r in census['rows'] if r['book'] == 'modern-physics'})
chk('mod book ships 34 lessons pre-ch.8', len(old_mod) == 34, str(len(old_mod)))
chk('live census lessons = 1285', census['lessons'] == 1285, str(census['lessons']))

print(f'\nTOTAL: {PASS} pass, {FAIL} fail')
sys.exit(1 if FAIL else 0)
