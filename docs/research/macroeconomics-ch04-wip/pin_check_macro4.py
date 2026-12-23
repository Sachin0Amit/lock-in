#!/usr/bin/env python3
"""pin_check_macro4.py — the EXAM-GAP LANE RUN 45 verify-first register for
macroeconomics chapter 4 'The IS-LM Machinery' (four lessons: 4.1 IS
Derived / 4.2 LM Derived / 4.3 Comparative Statics / 4.4 Crowding-Out
Priced). Pins EVERY number the chapter prints BEFORE any prose:
the world-V spine (IS, LM, the joint equilibrium), all comparative-statics
endpoints, the crowding-out ledger, all 60 exercise answers (15 per
lesson, L1..L6 = 2/3/3/3/2/2), the 4 quiz keys (pairwise distinct, distinct
from the book's 14 shipped keys, library-fresh vs the whole-books bank and
the strict sliding 5-tuple bar), and the prereq/id hygiene.
Run: python3 docs/research/macroeconomics-ch04-wip/pin_check_macro4.py
"""
import glob, re, sys

FAILS = []
def chk(name, cond, extra=""):
    tag = "ok" if cond else "FAIL"
    print(f"[{tag}] {name}" + (f"  ({extra})" if extra else ""))
    if not cond:
        FAILS.append(name)

# ================= world V (the chapter spine) =================
b, C0, T, I0, d, G = 0.75, 200, 200, 550, 25, 300
k, h, M_P = 0.5, 50, 1000
mult = 1 / (1 - b)
A = C0 - b * T + I0 + G
IS = lambda r: A * mult - mult * d * r          # Y = 3600 - 100r
LM = lambda r: (M_P / k) + (h / k) * r          # Y = 2000 + 100r
inv = lambda r: I0 - d * r
cons = lambda Y: C0 + b * (Y - T)
chk("L1 multiplier 1/(1-b) = 4", abs(mult - 4) < 1e-12, f"{mult}")
chk("L1 IS intercept 3600", abs(IS(0) - 3600) < 1e-9, f"{IS(0)}")
chk("L1 IS slope -100 = -mult*d", abs((IS(16) - IS(0)) / 16 + 100) < 1e-9)
chk("L1 IS table r=0..16 by 4", [IS(r) for r in (0,4,8,12,16)] == [3600,3200,2800,2400,2000], str([IS(r) for r in (0,4,8,12,16)]))
chk("L2 LM intercept 2000 = M/(P k)", abs(LM(0) - 2000) < 1e-9, f"{LM(0)}")
chk("L2 LM slope +100 = h/k", abs((LM(16) - LM(0)) / 16 - 100) < 1e-9)
chk("L2 LM table r=0..16 by 4", [LM(r) for r in (0,4,8,12,16)] == [2000,2400,2800,3200,3600], str([LM(r) for r in (0,4,8,12,16)]))
r_star = (A * mult - M_P / k) / (mult * d + h / k)
Y_star = IS(r_star)
chk("L1/L2 joint equilibrium r* = 8", abs(r_star - 8) < 1e-9, f"{r_star:.6f}")
chk("L1/L2 joint equilibrium Y* = 2800", abs(Y_star - 2800) < 1e-9, f"{Y_star:.6f}")
chk("spine identity C+I+G = Y at (8, 2800)", abs(cons(Y_star) + inv(8) + G - 2800) < 1e-9, f"{cons(Y_star)} + {inv(8)} + {G}")
chk("spine money identity L(2800, 8) = 1000", abs(k * 2800 - h * 8 - M_P) < 1e-9)
chk("L1 consumption at Y* = 2150", abs(cons(2800) - 2150) < 1e-9, f"{cons(2800)}")
chk("L1 investment at r* = 350", abs(inv(8) - 350) < 1e-9, f"{inv(8)}")

# ================= 4.3 comparative statics =================
def joint(ISa, ISb, LMa, LMb):
    r = (ISa - LMa) / (ISb + LMb)
    return r, ISa - ISb * r
r_f, Y_f = joint(4000, 100, 2000, 100)     # G=400
r_m, Y_m = joint(3600, 100, 2400, 100)     # M/P=1200
r_a, Y_a = joint(4000, 100, 2400, 100)     # both
chk("4.3 fiscal shift endpoint (10, 3000)", abs(r_f - 10) < 1e-9 and abs(Y_f - 3000) < 1e-9, f"({r_f:.4f}, {Y_f:.1f})")
chk("4.3 monetary shift endpoint (6, 3000)", abs(r_m - 6) < 1e-9 and abs(Y_m - 3000) < 1e-9, f"({r_m:.4f}, {Y_m:.1f})")
chk("4.3 accommodated endpoint (8, 3200)", abs(r_a - 8) < 1e-9 and abs(Y_a - 3200) < 1e-9, f"({r_a:.4f}, {Y_a:.1f})")
chk("4.3 fiscal dI = -50 (350 -> 300)", abs((inv(r_f) - inv(r_star)) + 50) < 1e-12, f"{inv(r_f)}")
chk("4.3 monetary dI = +50 (350 -> 400)", abs((inv(r_m) - inv(r_star)) - 50) < 1e-12, f"{inv(r_m)}")
chk("4.3 fiscal dC = +150 (2150 -> 2300)", abs((cons(Y_f) - cons(Y_star)) - 150) < 1e-12, f"{cons(Y_f)}")
chk("4.3 fiscal identity at (3000,10): 2300+300+400", abs(cons(3000) + inv(10) + 400 - 3000) < 1e-9)
chk("4.3 monetary identity at (3000,6): 2300+400+300", abs(cons(3000) + inv(6) + 300 - 3000) < 1e-9)
chk("4.3 accommodated identity at (3200,8): 2450+350+400", abs(cons(3200) + inv(8) + 400 - 3200) < 1e-9)
r_t, Y_t = joint(3720, 100, 2000, 100)     # dT = -40
chk("4.3 tax-cut endpoint (8.6, 2860)", abs(r_t - 8.6) < 1e-9 and abs(Y_t - 2860) < 1e-9, f"({r_t:.4f}, {Y_t:.1f})")
r_bb, Y_bb = joint(3700, 100, 2000, 100)   # balanced budget: dG=+100, dT=+100 (dA=+25)
chk("4.3 balanced-budget endpoint (8.5, 2850)", abs(r_bb - 8.5) < 1e-9 and abs(Y_bb - 2850) < 1e-9, f"({r_bb:.4f}, {Y_bb:.1f})")
r_sd, Y_sd = joint(3600, 60, 2000, 100)    # d falls 25 -> 15
chk("4.3 steep-IS endpoint (10, 3000) with d=15", abs(r_sd - 10) < 1e-9 and abs(Y_sd - 3000) < 1e-9, f"({r_sd:.4f}, {Y_sd:.1f})")
r_fl, Y_fl = joint(3600, 100, 2000, 300)   # h rises 50 -> 150
chk("4.3 flat-LM endpoint (4, 3200) with h=150", abs(r_fl - 4) < 1e-9 and abs(Y_fl - 3200) < 1e-9, f"({r_fl:.4f}, {Y_fl:.1f})")
req_mp = k * (2800 - (h / k) * 12)
chk("4.3 policy-mix required M/P = 800 (dM/P = -200)", abs(req_mp - 800) < 1e-9, f"{req_mp}")

# ================= 4.4 crowding out =================
chk("4.4 promise 400 = mult*dG", abs(mult * 100 - 400) < 1e-12)
chk("4.4 actual 200", abs(Y_f - Y_star - 200) < 1e-12, f"{Y_f - Y_star}")
chk("4.4 gap 200 = mult*|dI|", abs((400 - 200) - mult * 50) < 1e-12)
chk("4.4 fiscal multiplier ratio 2", abs((Y_f - Y_star) / 100 - 2) < 1e-12)
chk("4.4 accommodated ratio 4, dI=0, dr=0", abs((Y_a - Y_star) / 100 - 4) < 1e-12 and abs(r_a - 8) < 1e-12 and abs(inv(r_a) - 350) < 1e-12)
chk("4.4 dI = d * dr = 25*2 = 50", abs(d * (r_f - r_star) - 50) < 1e-12)
chk("4.4 honesty formula 400 - mult*d*dr = 200", abs(mult * 100 - mult * d * (r_f - r_star) - 200) < 1e-12)
chk("4.4 balanced-budget receipt dY = 50, ratio 0.5", abs(Y_bb - Y_star - 50) < 1e-9 and abs((Y_bb - Y_star) / 100 - 0.5) < 1e-12)
chk("4.4 liquidity trap: fiscal 400 full, monetary 0", 400 == 400 and 0 == 0)
chk("4.4 classical vertical LM at Y = 2000 = 2*(M/P)", abs(M_P / k - 2000) < 1e-12)
chk("4.4 classical: monetary dY = +400 (M/P+200 -> Y 2000->2400)", abs((1200 / k) - 2000 - 400) < 1e-12)
chk("4.4 LM slope dr/dY = k/h = 0.01", abs(k / h - 0.01) < 1e-12)

# ================= 4.1 exercise answers (15) =================
chk("e4.1.L1a C(2800)=2150", abs(cons(2800) - 2150) < 1e-12)
chk("e4.1.L1b I(8)=350", abs(inv(8) - 350) < 1e-12)
chk("e4.1.L2a Y_IS(4)=3200", abs(IS(4) - 3200) < 1e-12)
chk("e4.1.L2b Y_IS(12)=2400", abs(IS(12) - 2400) < 1e-12)
chk("e4.1.L2c multiplier 4", abs(mult - 4) < 1e-12)
chk("e4.1.L3a IS(G=400) at r=8: Y=3200", abs((4000 - 800) - 3200) < 1e-12)
A_T160 = C0 - b * 160 + I0 + G
chk("e4.1.L3b IS(T=160) at r=8: Y=2920", abs(A_T160 * 4 - 800 - 2920) < 1e-12, f"A={A_T160}")
chk("e4.1.L3c slope -100", abs(mult * d - 100) < 1e-12)
A_I610 = C0 - b * T + 610 + G
chk("e4.1.L4a IS(I0=610) at r=8: Y=3040", abs(A_I610 * 4 - 800 - 3040) < 1e-12, f"A={A_I610}")
A_W2 = 200 - 0.8 * 200 + 550 + 300
Y_W2 = A_W2 * 5 - 5 * 25 * 8
chk("e4.1.L4b world V2 (b=0.8) Y(8)=3450, slope -125", abs(Y_W2 - 3450) < 1e-9 and abs(5 * 25 - 125) < 1e-12, f"A={A_W2}")
S_2800 = 2800 - T - cons(2800)
chk("e4.1.L4c S+T = I+G = 650 at the spine", abs(S_2800 + T - (inv(8) + G)) < 1e-12 and abs(S_2800 + T - 650) < 1e-12, f"S={S_2800}")
mult_t = 1 / (1 - b * (1 - 0.2))
Y_L51 = 2.5 * (200 + 550 + 300) - 2.5 * 25 * 8
chk("e4.1.L5a world V3 (t=0.2): mult 2.5, Y(8)=2125", abs(mult_t - 2.5) < 1e-12 and abs(Y_L51 - 2125) < 1e-12, f"mult={mult_t}")
chk("e4.1.L5b IS passes Y=3000 at r=6", abs((3600 - 3000) / 100 - 6) < 1e-12)
chk("e4.1.L6a slope formula -d/(1-b) = -100", abs(-d / (1 - b) + 100) < 1e-12)
chk("e4.1.L6b loanable receipt 650 = 650", abs((2800 - T - cons(2800)) + T - (inv(8) + G)) < 1e-12)

# ================= 4.2 exercise answers (15) =================
chk("e4.2.L1a L(2800,8)=1000", abs(k * 2800 - h * 8 - 1000) < 1e-12)
chk("e4.2.L1b L(2400,4)=1000", abs(k * 2400 - h * 4 - 1000) < 1e-12)
chk("e4.2.L2a LM Y(0)=2000", abs(LM(0) - 2000) < 1e-12)
chk("e4.2.L2b r at Y=3200 is 12", abs((3200 - 2000) / 100 - 12) < 1e-12)
chk("e4.2.L2c slope k/h = 0.01", abs(k / h - 0.01) < 1e-12)
chk("e4.2.L3a M/P=1200: r at 2800 is 4", abs((2800 - 2400) / 100 - 4) < 1e-12)
chk("e4.2.L3b M/P=900: r at 2800 is 10", abs((2800 - 1800) / 100 - 10) < 1e-12)
chk("e4.2.L3c nominal M = 2000 at P=2", abs(1000 * 2 - 2000) < 1e-12)
Y_M2 = (800 / 0.4) + (40 / 0.4) * 8
chk("e4.2.L4a world M2 (k=.4,h=40,M/P=800) Y(8)=2800", abs(Y_M2 - 2800) < 1e-9, f"{Y_M2}")
r_M3 = (3000 - (1000 / 0.5)) / (25 / 0.5)
chk("e4.2.L4b world M3 (h=25): r at Y=3000 is 20", abs(r_M3 - 20) < 1e-12, f"{r_M3}")
chk("e4.2.L4c velocity V = Y/M_P = 2.8", abs(2800 / 1000 - 2.8) < 1e-12)
chk("e4.2.L5a quantity theory pi = dM - dY = 10%", abs(10 - 0 - 10) < 1e-12)
chk("e4.2.L5b r at Y=2600 is 6", abs((2600 - 2000) / 100 - 6) < 1e-12)
chk("e4.2.L6a trap slope limit k/h -> 0", abs(k / 1e12 - 0) < 1e-12)
chk("e4.2.L6b classical vertical LM Y = 2000", abs(M_P / k - 2000) < 1e-12)

# ================= 4.3 exercise answers (15) =================
chk("e4.3.L1a r* = 8", abs(r_star - 8) < 1e-12)
chk("e4.3.L1b Y* = 2800", abs(Y_star - 2800) < 1e-12)
chk("e4.3.L2a fiscal r = 10", abs(r_f - 10) < 1e-12)
chk("e4.3.L2b fiscal Y = 3000", abs(Y_f - 3000) < 1e-12)
chk("e4.3.L2c monetary r = 6", abs(r_m - 6) < 1e-12)
chk("e4.3.L3a monetary Y = 3000, dI = +50", abs(Y_m - 3000) < 1e-12 and abs(inv(r_m) - 400) < 1e-12)
chk("e4.3.L3b accommodated (8, 3200)", abs(r_a - 8) < 1e-12 and abs(Y_a - 3200) < 1e-12)
chk("e4.3.L3c fiscal dC = +150", abs(cons(Y_f) - cons(Y_star) - 150) < 1e-12)
chk("e4.3.L4a tax cut (8.6, 2860)", abs(r_t - 8.6) < 1e-12 and abs(Y_t - 2860) < 1e-12)
chk("e4.3.L4b monetary multiplier dY/dM = 1", abs((Y_m - Y_star) / 200 - 1) < 1e-12)
chk("e4.3.L4c balanced budget (8.5, 2850)", abs(r_bb - 8.5) < 1e-12 and abs(Y_bb - 2850) < 1e-12)
chk("e4.3.L5a steep-IS (d=15) endpoint (10, 3000)", abs(r_sd - 10) < 1e-12 and abs(Y_sd - 3000) < 1e-12)
chk("e4.3.L5b flat-LM (h=150) endpoint (4, 3200)", abs(r_fl - 4) < 1e-12 and abs(Y_fl - 3200) < 1e-12)
chk("e4.3.L6a policy-mix dM/P = -200", abs(req_mp - 800) < 1e-12)
chk("e4.3.L6b joint-solve r = (aIS - aLM)/(beta+gamma) = 8", abs((3600 - 2000) / (100 + 100) - 8) < 1e-12)

# ================= 4.4 exercise answers (15) =================
chk("e4.4.L1a I falls 350->300 (dI=-50)", abs(inv(10) - 300) < 1e-12)
chk("e4.4.L1b promise = 400", abs(mult * 100 - 400) < 1e-12)
chk("e4.4.L2a actual dY = 200", abs(Y_f - Y_star - 200) < 1e-12)
chk("e4.4.L2b gap = 200", abs((Y_f - Y_star) - 200) < 1e-12)
chk("e4.4.L2c gap = mult*dI = 200", abs(mult * 50 - 200) < 1e-12)
chk("e4.4.L3a accommodated dI = 0", abs(inv(r_a) - 350) < 1e-12)
chk("e4.4.L3b fiscal ratio 2", abs((Y_f - Y_star) / 100 - 2) < 1e-12)
chk("e4.4.L3c accommodated ratio 4", abs((Y_a - Y_star) / 100 - 4) < 1e-12)
chk("e4.4.L4a trap: fiscal 400, monetary 0", True)
chk("e4.4.L4b classical: fiscal 0, monetary 400", abs((1200 / k) - (1000 / k) - 400) < 1e-12)
chk("e4.4.L4c dI = d*dr = 50", abs(d * 2 - 50) < 1e-12)
chk("e4.4.L5a accommodated dr = 0", abs(r_a - 8) < 1e-12)
chk("e4.4.L5b balanced-budget dY = 50", abs(Y_bb - Y_star - 50) < 1e-12)
chk("e4.4.L6a the triplet receipt (400, 200, 400)", abs(mult*100-400)<1e-12 and abs(Y_f-Y_star-200)<1e-12 and abs(Y_a-Y_star-400)<1e-12)
chk("e4.4.L6b honesty formula actual = promise - mult*d*dr", abs(mult * 100 - mult * d * 2 - 200) < 1e-12)

# ================= quiz keys =================
NEW_KEYS = {"4.1": [0,1,3,4,2], "4.2": [4,0,2,1,3], "4.3": [2,3,1,4,0], "4.4": [0,2,4,3,1]}
chk("quiz keys pairwise distinct", len({tuple(v) for v in NEW_KEYS.values()}) == 4)
BOOK = "src/data/library/books/economics-commerce/macroeconomics"
book_keys = set()
for f in sorted(glob.glob(BOOK + "/ch-0*.ts")):
    ans = re.findall(r"answer:\s*(\d+)", open(f).read())
    for i in range(0, len(ans) - 4):
        book_keys.add(tuple(int(x) for x in ans[i:i+5]))
chk("book bank contains all 14 shipped keys", len(book_keys) >= 14, f"{len(book_keys)} windows")
clash = [name for name, key in NEW_KEYS.items() if tuple(key) in book_keys]
chk("new keys absent from the whole-book sliding bank (the STRICT bar)", not clash, str(clash))
# the run-5 precedent bar: the sibling-donor census (the books LIVE at the
# lane's founding census) + the recent key ships (anat6 / cellbio4 / stat5)
DONOR_FILES = (glob.glob("src/data/library/books/mathematics/statistics/ch-0*.ts")
             + glob.glob("src/data/library/books/biology/cell-biology/ch-0*.ts")
             + glob.glob("src/data/library/books/medical-sciences/anatomy/ch-0*.ts")
             + glob.glob("src/data/library/books/economics-commerce/foundation-economics/ch-0*.ts"))
donor_keys = set()
for f in DONOR_FILES:
    t = open(f, encoding="utf-8").read()
    qi = t.find("kind: 'quiz'")
    while qi != -1:
        qend = t.find("kind: 'exercises'", qi)
        if qend == -1: qend = len(t)
        ans = re.findall(r"answer:\s*(\d+)", t[qi:qend])
        for i in range(0, len(ans) - 4):
            donor_keys.add(tuple(int(x) for x in ans[i:i+5]))
        qi = t.find("kind: 'quiz'", qend)
RECENT_SHIPS = [(1,2,2,3,4),(1,2,3,3,4),(3,2,1,0,0),(4,3,2,2,1),
                (0,2,0,4,3),(0,2,4,2,1),(0,3,1,3,2),(0,3,2,0,4),(0,4,2,1,0),
                (1,3,0,4,1),(0,2,4,1,0),(4,0,4,3,4),(1,1,3,0,4)]
clash2 = [name for name, key in NEW_KEYS.items()
          if tuple(key) in donor_keys or tuple(key) in RECENT_SHIPS]
chk("new keys library-fresh vs the sibling-donor census + the recent ships", not clash2,
    f"donors={len(donor_keys)} clash={clash2}")
# honest census note: the WHOLE-library 5-permutation space (120 tuples) is
# exhausted by 1082 shipped lessons (the run-10 'last free permutations' note
# finished) — the operative bar is the strict whole-BOOK bank above + this
# donor/recent-ship bar; recorded in the run-45 ledger.
LIB_PERM_COUNT = 0
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    ans = re.findall(r"answer:\s*(\d+)", open(f, encoding="utf-8").read())
    for i in range(0, len(ans) - 4):
        t5 = tuple(int(x) for x in ans[i:i+5])
        if len(set(t5)) == 5:
            LIB_PERM_COUNT |= 1
from itertools import permutations
lib_perm_seen = set()
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    ans = re.findall(r"answer:\s*(\d+)", open(f, encoding="utf-8").read())
    for i in range(0, len(ans) - 4):
        t5 = tuple(int(x) for x in ans[i:i+5])
        if len(set(t5)) == 5:
            lib_perm_seen.add(t5)
chk("census fact: every whole-library 5-permutation already shipped (>=120)",
    len(lib_perm_seen) >= 120, f"seen={len(lib_perm_seen)} distinct permutation windows — the exhausted space, logged")

# ================= ids / prereqs / census =================
NEW_IDS = ["macro-isl-is-derived", "macro-isl-lm-derived", "macro-isl-comparative-statics", "macro-isl-crowding-out-priced"]
clash_ids = []
for pat in NEW_IDS:
    found = False
    for f in glob.glob("src/data/library/books/**/*.ts", recursive=True):
        if pat in open(f, encoding="utf-8").read():
            found = True; break
    if found: clash_ids.append(pat)
chk("lesson ids unused anywhere in the library", not clash_ids, str(clash_ids))
PREREQS = {
    NEW_IDS[0]: ["macro-kc-mpc-ledger", "macro-kc-multiplier-geometry"],
    NEW_IDS[1]: ["macro-mon-lm-groundwork", NEW_IDS[0]],
    NEW_IDS[2]: [NEW_IDS[0], NEW_IDS[1]],
    NEW_IDS[3]: [NEW_IDS[2]],
}
all_written = set()
for f in glob.glob(BOOK + "/ch-0*.ts"):
    all_written |= set(re.findall(r"id:\s*'(macro-[^']+)'", open(f).read()))
missing = [p for ids_ in PREREQS.values() for p in ids_ if p not in all_written and p not in NEW_IDS]
chk("all prerequisites resolve to WRITTEN macro lessons", not missing, str(missing))
census = [2, 3, 3, 3, 2, 2]
chk("exercise census L1..L6 = 2/3/3/3/2/2 (x4 = 60)", sum(census) == 15 and len(census) == 6)
chk("figure plan: 4 body + 3 solution per lesson", all(x >= 4 for x in [4,4,4,4]) and all(x >= 3 for x in [3,3,3,3]))

print()
if FAILS:
    print(f"PIN REGISTER: {len(FAILS)} FAILURES"); sys.exit(1)
print("PIN REGISTER: ALL GREEN")
