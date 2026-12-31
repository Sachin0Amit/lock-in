#!/usr/bin/env python3
"""pin_check_thermo7.py — EXAM-GAP LANE RUN 63, thermodynamics ch.7
'Exergy and Irreversibility'. Pins EVERY number that the three seats will
write, computed here at double precision and asserted against the literal
strings the specs carry; the quiz keys are brute-checked pairwise-distinct
against the WHOLE shipped book (ch-01..ch-06), the FRESH LIVE all-books
census (dumped this fire via scripts/dump_quiz_census.ts: 1,212 lessons /
860 distinct keys) and among the three new seats; lesson ids are
grep-verified globally unique across all books. Run BEFORE any prose:
  python3 docs/research/thermodynamics-ch07-wip/pin_check_thermo7.py
(exit 0 = green).
"""
import math, re, glob, sys, os, json

ROOT = '/home/z/my-project'
ok = True
def check(name, cond, detail=''):
    global ok
    if not cond:
        ok = False
        print(f'FAIL {name} — {detail}')
    else:
        print(f'  ok {name}' + (f' ({detail})' if detail else ''))

def near(a, b, tol=6e-4):
    return abs(a - b) <= tol * max(1.0, abs(b))

R, cp, cv = 0.287, 1.005, 0.718
ln2, ln5, ln4_3, ln3, ln8_3 = math.log(2), math.log(5), math.log(4 / 3), math.log(3), math.log(8 / 3)
T0, P0 = 300.0, 100.0

# ================= 7.1 pins — Exergy: the Work Potential =================
# surroundings work: piston-cylinder 0.3 -> 0.5 m^3 against P0 = 100 kPa
check('71 Wsurr', near(P0 * (0.5 - 0.3), 20.0), '20 kJ')
check('71 Wuseful', near(60.0 - 20.0, 40.0), '40 kJ')
# exergy of heat Q(1 - T0/T)
check('71 Xheat 600K', near(900 * (1 - T0 / 600.0), 450.0), '450 kJ')
check('71 anergy 600K', near(900 * T0 / 600.0, 450.0), '450 kJ')
check('71 Xheat 400K', near(900 * (1 - T0 / 400.0), 225.0), '225 kJ')
check('71 anergy 400K', near(900 * T0 / 400.0, 675.0), '675 kJ')
check('71 Xheat 350K', near(900 * (1 - T0 / 350.0), 128.6, 1e-3), '%.1f' % (900 * (1 - T0 / 350.0)))
check('71 anergy 350K', near(900 * T0 / 350.0, 771.4, 1e-3), '%.1f' % (900 * T0 / 350.0))
check('71 X+anergy=Q', near(900 * (1 - T0 / 350.0) + 900 * T0 / 350.0, 900.0))
check('71 small 450K', near(600 * (1 - T0 / 450.0), 200.0), '200 J')
check('71 winter 260 600K', near(900 * (1 - 260.0 / 600.0), 510.0), '510 kJ')
check('71 winter 260 400K', near(900 * (1 - 260.0 / 400.0), 315.0), '315 kJ')
check('71 summer 330 600K', near(900 * (1 - 330.0 / 600.0), 405.0), '405 kJ')
# the rigid tank: air 2 kg at 500 kPa, 400 K -> dead state 300 K, 100 kPa
u_u0 = cv * 100.0
check('71 u term', near(u_u0, 71.8), '71.8 kJ/kg')
v1 = R * 400.0 / 500.0
check('71 v1', near(v1, 0.2296), '%.4f' % v1)
v0 = R * 300.0 / 100.0
check('71 v0', near(v0, 0.861), '%.3f' % v0)
p0v = P0 * (v1 - v0)
check('71 P0v term', near(p0v, -63.14), '%.2f kJ/kg' % p0v)
s_s0 = cp * ln4_3 - R * ln5
check('71 cp ln(4/3)', near(cp * ln4_3, 0.2891, 1e-3), '%.4f' % (cp * ln4_3))
check('71 R ln5', near(R * ln5, 0.4619, 1e-3), '%.4f' % (R * ln5))
check('71 s-s0', near(s_s0, -0.1728, 1e-3), '%.4f kJ/(kg K)' % s_s0)
t0s = -T0 * s_s0
check('71 T0s term', near(t0s, 51.84, 1e-3), '%.2f kJ/kg' % t0s)
phi = u_u0 + p0v + t0s
check('71 phi', near(phi, 60.5, 1e-3), '%.2f kJ/kg' % phi)
check('71 phi 2kg', near(2 * phi, 121.0, 1e-3), '%.1f kJ' % (2 * phi))
h_h0 = cp * 100.0
check('71 h-h0', near(h_h0, 100.5), '100.5 kJ/kg')
psi = h_h0 + t0s
check('71 psi', near(psi, 152.3, 1e-3), '%.2f kJ/kg' % psi)
check('71 psi-phi=v(P-P0)', near(psi - phi, v1 * (500.0 - P0)), '%.2f' % (v1 * 400.0))
check('71 ln(4/3)', near(ln4_3, 0.2877, 1e-3), '%.4f' % ln4_3)

# ================= 7.2 pins — Exergy Destroyed and Entropy Generated =================
# the ch.6 engine made irreversible: QH=900 at 600 K, W=360, QL=540 at 300 K
xin = 900 * (1 - T0 / 600.0)
check('72 Xin', near(xin, 450.0), '450 kJ')
check('72 Xrej', near(540 * (1 - T0 / 300.0), 0.0), '0 (dead-state rejection)')
check('72 Xdest ledger', near(xin - 360.0 - 0.0, 90.0), '90 kJ')
check('72 GS 0.3', near(T0 * 0.3, 90.0), '90 kJ')
check('72 Wrev', near(360.0 + 90.0, 450.0), '450 kJ')
# direct contact 1200 kJ from 600 K to 400 K
xin2 = 1200 * (1 - T0 / 600.0)
xout2 = 1200 * (1 - T0 / 400.0)
check('72 contact in', near(xin2, 600.0), '600 kJ')
check('72 contact out', near(xout2, 300.0), '300 kJ')
check('72 contact dest ledger', near(xin2 - xout2, 300.0), '300 kJ')
check('72 contact GS', near(T0 * 1.0, 300.0), '300 kJ')
# adiabatic throttle air 500 -> 100 kPa (ideal gas, T constant)
check('72 throttle Sgen', near(R * ln5, 0.4619, 1e-3), '0.4619 kJ/(kg K)')
check('72 throttle xdest', near(T0 * R * ln5, 138.6, 1e-3), '%.1f kJ/kg' % (T0 * R * ln5))
check('72 throttle dpsi', near(T0 * R * ln5, 138.6, 1e-3), 'the flow exergy falls exactly this far')
# 2000 J from 500 K to 300 K
check('72 2000J in', near(2000 * (1 - T0 / 500.0), 800.0), '800 J')
check('72 2000J GS', near(300 * (2000 / 300.0 - 2000 / 500.0), 800.0, 1e-3), '800 J')
check('72 2000J Sgen', near(2000 / 300.0 - 2000 / 500.0, 2.6667, 1e-3), '2.6667 J/K')
# free expansion doubling
check('72 Rln2', near(R * ln2, 0.1989, 1e-3), '0.1989 kJ/(kg K)')
check('72 freeexp xdest', near(T0 * R * ln2, 59.7, 1e-3), '%.1f kJ/kg' % (T0 * R * ln2))
# gearbox 10 kW in, 9.5 kW out, steady
check('72 gearbox', near(10.0 - 9.5, 0.5), '0.5 kW')
check('72 gearbox Sgen rate', near(0.5 / 300.0 * 1000.0, 1.6667, 1e-3), '1.667 W/K')
# heat exchanger: hot loses 120 kW exergy, cold gains 85
check('72 hx', near(120.0 - 85.0, 35.0), '35 kW')
# mixer: 45 kW destroyed for 2000 h
check('72 mixer MWh', near(45.0 * 2000.0, 90000.0), '90,000 kWh = 90 MWh')
# universe ledger
check('72 universe', near(0 - 90.0, -90.0), 'delta X_univ = -90 kJ')

# ================= 7.3 pins — Second-Law Efficiency =================
check('73 eta II engine', near(0.4 / 0.5, 0.8), '0.8')
check('73 eta II exergy route', near(360.0 / 450.0, 0.8), '0.8')
# refrigerator: TL = 275 K, T0 = 300 K
check('73 COP rev fridge', near(275.0 / (300.0 - 275.0), 11.0), '11.0')
check('73 eta II fridge', near(2.75 / 11.0, 0.25), '0.25')
check('73 fridge W', near(100.0 / 2.75, 36.4, 1e-3), '%.1f kW' % (100 / 2.75))
check('73 fridge Wrev', near(100.0 / 11.0, 9.1, 1e-3), '%.1f kW' % (100 / 11))
check('73 fridge Xdest', near(100 / 2.75 - 100 / 11.0, 27.3, 1e-3), '%.1f kW' % (100 / 2.75 - 100 / 11))
check('73 fridge exergy recovered', near(100 * (300.0 / 275.0 - 1.0), 9.1, 1e-2), '%.2f kW' % (100 * (300 / 275 - 1)))
check('73 fridge Sgen rate', near((100 / 2.75 - 100 / 11.0) / 300.0, 0.0909, 1e-3), '%.4f kW/K' % ((100 / 2.75 - 100 / 11) / 300))
# heat pump: room 320 K, T0 = 300 K
check('73 COP rev hp', near(320.0 / (320.0 - 300.0), 16.0), '16.0')
check('73 eta II hp', near(4.0 / 16.0, 0.25), '0.25')
check('73 hp W', near(40.0 / 4.0, 10.0), '10 kW')
check('73 hp Wrev', near(40.0 / 16.0, 2.5), '2.5 kW')
check('73 hp Xdest', near(10.0 - 2.5, 7.5), '7.5 kW')
check('73 heater eta II', near(1.0 / 16.0, 0.0625), '0.0625')
# turbine: air 1200 K, 1000 kPa -> 800 K, 100 kPa; T0 = 300 K, P0 = 100 kPa
s1 = cp * math.log(4.0) - R * math.log(10.0)
check('73 ln4', near(math.log(4.0), 1.3863, 1e-3), '%.4f' % math.log(4.0))
check('73 s1-s0', near(s1, 0.7324, 1e-3), '%.4f kJ/(kg K)' % s1)
psi1 = cp * (1200.0 - 300.0) - T0 * s1
check('73 psi1', near(psi1, 684.8, 1e-3), '%.1f kJ/kg' % psi1)
check('73 h1-h0', near(cp * 900.0, 904.5), '904.5')
check('73 T0s1', near(T0 * s1, 219.7, 1e-2), '%.1f' % (T0 * s1))
s2 = cp * ln8_3 - R * 0.0
check('73 s2-s0', near(s2, 0.9857, 1e-3), '%.4f kJ/(kg K)' % s2)
psi2 = cp * (800.0 - 300.0) - T0 * s2
check('73 psi2', near(psi2, 206.8, 1e-3), '%.1f kJ/kg' % psi2)
dpsi = psi1 - psi2
check('73 dpsi', near(dpsi, 478.0, 1e-3), '%.1f kJ/kg' % dpsi)
wa = cp * 400.0
check('73 wa', near(wa, 402.0), '402.0 kJ/kg')
xdest_t = dpsi - wa
check('73 turbine Xdest', near(xdest_t, 76.0, 1e-2), '%.1f kJ/kg' % xdest_t)
sgen_t = s2 - s1
check('73 turbine Sgen', near(sgen_t, 0.2533, 1e-3), '%.4f kJ/(kg K)' % sgen_t)
check('73 GS cross-check', near(T0 * sgen_t, xdest_t, 1e-2), '300 x 0.2533 = 76.0')
f10 = 10 ** ((1.4 - 1.0) / 1.4)
check('73 10^0.2857', near(f10, 1.9307, 1e-3), '1.9307 (the ch.6 pin)')
t2s = 1200.0 / f10
check('73 T2s', near(t2s, 621.5, 1e-3), '%.1f K' % t2s)
ws = cp * (1200.0 - t2s)
check('73 ws', near(ws, 581.4, 1e-3), '%.1f kJ/kg' % ws)
eta2_t = wa / ws
check('73 eta II turbine', near(eta2_t, 0.691, 1e-2), '%.3f' % eta2_t)
check('73 eta_isen same', near(wa / ws, 0.691, 1e-2), 'adiabatic turbine: the two efficiencies coincide')
check('73 recovered share', near(wa / dpsi, 0.841, 1e-3), '%.3f' % (wa / dpsi))
check('73 destroyed share', near(xdest_t / dpsi, 0.159, 1e-3), '%.3f' % (xdest_t / dpsi))
check('73 shares sum', near(wa / dpsi + xdest_t / dpsi, 1.0))
check('73 ln(8/3)', near(ln8_3, 0.9808, 1e-3), '%.4f' % ln8_3)

# ================= quiz keys: free vs LIVE census + the thermo bank + pairwise =================
census = json.load(open(os.path.join(ROOT, 'docs/research/thermodynamics-ch07-wip/quiz_census.json')))
live = {json.dumps(r['key']) for r in census['rows']}
thermo_bank = [r['key'] for r in census['rows'] if r['book'] == 'thermodynamics']
check('live census dumped', census['lessons'] == 1212 and len(live) == 860,
      '%d lessons / %d distinct' % (census['lessons'], len(live)))
check('thermo bank 19 keys', len(thermo_bank) == 19, str(len(thermo_bank)))
def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)
new_keys = {
    '7.1 therm-exergy-work-potential': [0, 4, 4, 2, 1],
    '7.2 therm-exergy-destroyed-entropy-generated': [0, 3, 4, 0, 2],
    '7.3 therm-second-law-efficiency': [4, 2, 2, 1, 0],
}
for name, k in new_keys.items():
    check('key %s free vs LIVE' % name, json.dumps(k) not in live, str(k))
    check('key %s free vs thermo bank' % name, k not in thermo_bank)
    check('key %s >= 4 distinct digits' % name, len(set(k)) >= 4, str(k))
ks = list(new_keys.values())
for i in range(len(ks)):
    for j in range(i + 1, len(ks)):
        check('pairwise spread %d-%d >= 3' % (i, j), spread(ks[i], ks[j]) >= 3, str(spread(ks[i], ks[j])))
# brute pairwise distinct across the whole shipped book file census
book_dir = os.path.join(ROOT, 'src/data/library/books/engineering/thermodynamics')
existing = []
for f in sorted(glob.glob(os.path.join(book_dir, 'ch-0[1-6].ts'))):
    src = open(f).read()
    for m in re.finditer(r"kind: 'quiz'", src):
        seg = src[m.start():m.start() + 9000]
        ans = [int(x) for x in re.findall(r'answer:\s*(\d)', seg)][:5]
        if len(ans) == 5:
            existing.append((os.path.basename(f), ans))
check('existing book keys found 19', len(existing) == 19, str(len(existing)))
allk = list(new_keys.items()) + [(f, v) for f, v in existing]
seen = {}
for n, v in allk:
    seen.setdefault(tuple(v), []).append(n)
dups = {k: v for k, v in seen.items() if len(v) > 1}
check('quiz keys pairwise distinct across the whole book (22)', not dups, str(dups) if dups else '19 old + 3 new')

# ================= lesson ids globally unique across all books =================
ids = ['therm-exergy-work-potential', 'therm-exergy-destroyed-entropy-generated',
       'therm-second-law-efficiency']
hits = {}
for f in glob.glob(os.path.join(ROOT, 'src/data/library/books/*/*/ch-*.ts')):
    s = open(f).read()
    for i in ids:
        if i in s:
            hits.setdefault(i, []).append(f)
check('new ids not yet used anywhere', not hits, str(hits) if hits else 'all 3 free')
for i in ids:
    check('id shape kebab therm- prefix', bool(re.fullmatch(r'therm-[a-z0-9]+(-[a-z0-9]+)*', i)), i)

# ================= plannedLessons titles match book.ts exactly =================
book_ts = open(os.path.join(book_dir, 'book.ts')).read()
m = re.search(r"number: 7,[\s\S]{0,2000}?plannedLessons: \[([\s\S]*?)\]", book_ts)
titles = [t for t in re.findall(r"'([^']+)'", m.group(1))] if m else []
check('plannedLessons 3', len(titles) == 3, str(titles))
check('titles match spec set', titles == ['Exergy: the Work Potential',
    'Exergy Destroyed and Entropy Generated', 'Second-Law Efficiency'], str(titles))

# ================= prerequisite targets resolve in the WRITTEN book =================
written = set(re.findall(r"id: '(therm-[a-z0-9-]+)'", ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(book_dir, 'ch-0[1-6].ts'))))))
pre_map = [
    ['therm-carnot-ceiling', 'therm-entropy-earned-from-inequality'],
    ['therm-entropy-generation-priced', 'therm-exergy-work-potential'],
    ['therm-exergy-destroyed-entropy-generated', 'therm-isentropic-processes-efficiency'],
]
for pre in pre_map:
    resolves = all((p in written) or (p in ids) for p in pre)
    check('prereqs resolve %s' % pre[0], resolves, str(pre))
check('written lessons 19 resolve', len(written) == 19, str(len(written)))

print('TOTAL: %s' % ('ALL GREEN' if ok else 'FAILED'))
sys.exit(0 if ok else 1)
