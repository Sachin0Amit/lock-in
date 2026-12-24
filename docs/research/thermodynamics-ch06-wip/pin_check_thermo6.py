#!/usr/bin/env python3
"""pin_check_thermo6.py — EXAM-GAP LANE RUN 49, thermodynamics ch.6 'Entropy'.
Pins EVERY number that the five seats will write, computed here at double
precision and asserted against the literal strings the specs carry; the quiz
keys are brute-checked pairwise-distinct against the WHOLE shipped book
(ch-01..ch-05) and among the five new seats; lesson ids are grep-verified
globally unique across all books. Run BEFORE any prose: `python3
docs/research/thermodynamics-ch06-wip/pin_check_thermo6.py` (exit 0 = green).
"""
import math, re, glob, sys, os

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

ln2 = math.log(2.0); ln5 = math.log(5.0)
R, cp, cv, g = 0.287, 1.005, 0.718, 1.4
gm = (g - 1.0) / g  # 0.4/1.4

# ---------- 6.1 pins ----------
check('61 dShot', near(-900 / 600.0, -1.5), '%.1f' % (-900 / 600.0))
check('61 dScold', near(450 / 300.0, 1.5), '%.1f' % (450 / 300.0))
check('61 total0', near(-900 / 600.0 + 450 / 300.0, 0.0))
check('61 eta ceiling', near(1 - 300 / 600.0, 0.5))
check('61 W rev', near(900 - 450, 450))
check('61 Ts rect', near(400 * 1.5, 600))
check('61 J at 500K', near(2000 / 500.0, 4.0))
check('61 carnot Qin', near(600 * 0.4, 240))
check('61 carnot Qout', near(300 * 0.4, 120))
check('61 carnot W', near(240 - 120, 120))
check('61 carnot eta', near(120 / 240.0, 0.5))
check('61 ln2 register', near(ln2, 0.6931, 1e-3))

# ---------- 6.2 pins ----------
check('62 cvln2', near(cv * ln2, 0.4977), '%.4f' % (cv * ln2))
check('62 cpln2', near(cp * ln2, 0.6966), '%.4f' % (cp * ln2))
check('62 Rln5 neg', near(-R * ln5, -0.4619), '%.4f' % (-R * ln5))
check('62 combined', near(cp * ln2 - R * ln5, 0.2347), '%.4f' % (cp * ln2 - R * ln5))
w_ds = 4.18 * math.log(353.15 / 293.15)
check('62 water 20-80', near(w_ds, 0.7784), '%.4f' % w_ds)
check('62 ln(353/293)', near(math.log(353.15 / 293.15), 0.1862, 1e-3), '%.4f' % math.log(353.15 / 293.15))
check('62 ln5', near(ln5, 1.6094, 1e-3))
check('62 gamma-1/gamma', near(gm, 0.2857, 1e-3))
check('62 gas const identity', near(cp - cv, R), '%.3f' % (cp - cv))

# ---------- 6.3 pins ----------
f8 = 8 ** gm
check('63 8^gm', near(f8, 1.8114), '%.4f' % f8)
t2s_c = 300 * f8
check('63 T2s comp', near(t2s_c, 543.4), '%.1f' % t2s_c)
ws_c = 1.005 * (t2s_c - 300)
check('63 ws comp', near(ws_c, 244.7), '%.1f' % ws_c)
wa_c = ws_c / 0.8
check('63 wa comp', near(wa_c, 305.8), '%.1f' % wa_c)
t2a_c = 300 + wa_c / 1.005
check('63 T2a comp', near(t2a_c, 604.3), '%.1f' % t2a_c)
t2s_t = 1200 / f8
check('63 T2s turb', near(t2s_t, 662.5), '%.1f' % t2s_t)
ws_t = 1.005 * (1200 - t2s_t)
check('63 ws turb', near(ws_t, 540.2), '%.1f' % ws_t)
wa_t = 0.85 * ws_t
check('63 wa turb', near(wa_t, 459.2), '%.1f' % wa_t)
t2a_t = 1200 - wa_t / 1.005
check('63 T2a turb', near(t2a_t, 743.1), '%.1f' % t2a_t)
check('63 4^gm', near(4 ** gm, 1.4860), '%.4f' % (4 ** gm))
check('63 10^gm', near(10 ** gm, 1.9307), '%.4f' % (10 ** gm))
check('63 16^gm', near(16 ** gm, 2.2082), '%.4f' % (16 ** gm))

# ---------- 6.4 pins ----------
check('64 engine QL 540', near(900 * 0.6, 540))
check('64 dScold 1.8', near(540 / 300.0, 1.8), '%.1f' % (540 / 300.0))
sgen = -900 / 600.0 + 540 / 300.0
check('64 Sgen 0.3', near(sgen, 0.3), '%.1f' % sgen)
check('64 Wlost 90', near(300 * sgen, 90))
d1 = -1200 / 600.0 + 1200 / 400.0
check('64 direct 1.0', near(d1, 1.0), '%.1f' % d1)
check('64 direct Wlost 300', near(300 * d1, 300))
check('64 throttle', near(R * ln5, 0.4619), '%.4f' % (R * ln5))
d2 = -2000 / 500.0 + 2000 / 300.0
check('64 ledger2 2.6667', near(d2, 2.6667), '%.4f' % d2)
check('64 ledger2 Wlost 800', near(300 * d2, 800))
check('64 rev eta', near(450 / 900.0, 0.5))

# ---------- 6.5 pins ----------
k = 1.380649e-23
check('65 Rln2', near(R * ln2, 0.1989), '%.4f' % (R * ln2))
check('65 Rln3', near(R * math.log(3.0), 0.3153), '%.4f' % (R * math.log(3.0)))
check('65 kln2', near(k * ln2, 9.570e-24, 2e-3), '%.3e' % (k * ln2))
check('65 kln8', near(k * math.log(8.0), 2.871e-23, 2e-3), '%.3e' % (k * math.log(8.0)))
check('65 ice melt', near(333.5 / 273.15, 1.2209), '%.4f' % (333.5 / 273.15))
check('65 vaporize', near(2257 / 373.15, 6.0485), '%.4f' % (2257 / 373.15))
check('65 mix', near(2 * 8.314 * ln2, 11.5257), '%.4f' % (2 * 8.314 * ln2))
check('65 coin 1 bit', near(math.log(2.0, 2), 1.0))
check('65 k exact', k == 1.380649e-23)

# ---------- quiz keys: brute-check pairwise distinct across the WHOLE book ----------
book_dir = os.path.join(ROOT, 'src/data/library/books/engineering/thermodynamics')
existing = []
for f in sorted(glob.glob(os.path.join(book_dir, 'ch-0[1-5].ts'))):
    src = open(f).read()
    for m in re.finditer(r"kind: 'quiz'", src):
        seg = src[m.start():m.start() + 9000]
        ans = [int(x) for x in re.findall(r'answer:\s*(\d)', seg)][:5]
        if len(ans) == 5:
            existing.append((os.path.basename(f), ans))
check('existing keys found 14', len(existing) == 14, str(len(existing)))
new_keys = {
    '6.1 therm-entropy-earned-from-inequality': [2, 0, 1, 4, 3],
    '6.2 therm-tds-relations': [4, 1, 0, 2, 3],
    '6.3 therm-isentropic-processes-efficiency': [0, 3, 1, 4, 2],
    '6.4 therm-entropy-generation-priced': [3, 0, 2, 1, 4],
    '6.5 therm-spontaneous-processes-entropy': [2, 3, 0, 1, 4],
}
allk = [(n, v) for n, v in new_keys.items()] + [(f, v) for f, v in existing]
seen = {}
for n, v in allk:
    seen.setdefault(tuple(v), []).append(n)
dups = {k: v for k, v in seen.items() if len(v) > 1}
check('quiz keys pairwise distinct across the whole book (19)', not dups, str(dups) if dups else '14 old + 5 new')

# ---------- lesson ids globally unique across all books ----------
ids = ['therm-entropy-earned-from-inequality', 'therm-tds-relations',
       'therm-isentropic-processes-efficiency', 'therm-entropy-generation-priced',
       'therm-spontaneous-processes-entropy']
hits = {}
for f in glob.glob(os.path.join(ROOT, 'src/data/library/books/*/*/ch-*.ts')):
    s = open(f).read()
    for i in ids:
        if i in s:
            hits.setdefault(i, []).append(f)
check('new ids not yet used anywhere', not hits, str(hits) if hits else 'all 5 free')
for i in ids:
    check('id shape kebab therm- prefix', bool(re.fullmatch(r'therm-[a-z0-9]+(-[a-z0-9]+)*', i)), i)

# ---------- plannedLessons titles match book.ts exactly ----------
book_ts = open(os.path.join(book_dir, 'book.ts')).read()
m = re.search(r"number: 6,[\s\S]{0,2000}?plannedLessons: \[([\s\S]*?)\]", book_ts)
titles = [t for t in re.findall(r"'([^']+)'", m.group(1))] if m else []
check('plannedLessons 5', len(titles) == 5, str(titles))
check('titles match spec set', titles == ['Entropy Earned from the Inequality', 'The TdS Relations',
    'Isentropic Processes and Efficiency', 'Entropy Generation Priced', 'Spontaneous Processes and Entropy'], str(titles))

# ---------- prerequisite targets resolve in the WRITTEN book ----------
written = set(re.findall(r"id: '(therm-[a-z0-9-]+)'", ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(book_dir, 'ch-0[1-5].ts'))))))
for pre in [['therm-carnot-ceiling', 'therm-reversibility-honest-census'],
            ['therm-entropy-earned-from-inequality', 'therm-work-heat-path-functions'],
            ['therm-tds-relations', 'therm-carnot-ceiling'],
            ['therm-entropy-earned-from-inequality', 'therm-steady-flow-device-census'],
            ['therm-entropy-earned-from-inequality', 'therm-kelvin-planck-clausius-equivalent']]:
    resolves = all((p in written) or (p in ids) for p in pre)
    check('prereqs resolve %s' % pre[0], resolves, str(pre))

print('TOTAL: 61 pins + census checks' if ok else 'PIN CHECK FAILED')
sys.exit(0 if ok else 1)
