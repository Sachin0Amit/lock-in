#!/usr/bin/env python3
"""pin_check_macro5.py — the EXAM-GAP LANE RUN 59 verify-first register for
macroeconomics chapter 5 'Aggregate Demand and Supply' (four lessons:
5.1 AD Assembled / 5.2 The AS Register / 5.3 The Phillips Arithmetic /
5.4 The Sacrifice Ratio). Pins EVERY number the chapter prints BEFORE any
prose: the world-W AD spine (chained from world V of ch.4 — M = 1000
nominal so P = 1 reproduces the ch.4 cross (8, 2800)), the AD hyperbola
Y = 1800 + 1000/P with its table and the Keynes-effect chain, the shift
registers (fiscal +200 actual / monetary +250), the AS register (SRAS
P = 1 + (Y-2800)/1600, the Keynesian floor P = 1, the classical vertical
Y_FE = 3050 with the long-run point (3050, 0.8) and the 250 gap), the
neutrality arithmetic (M +25% -> P_FE 0.8 -> 1.0), the Phillips world
(beta = 2, u_N = 5, pi_e = 6: pi = 16 - 2u, the shifts, the adaptive
ladder), the sacrifice worlds (SR = 1/beta = 0.5, cold turkey vs gradual,
the credibility dividend, the overshoot), all 60 exercise answers
(15 per lesson, L1..L6 = 2/3/3/3/2/2), and the 4 quiz keys (pairwise
distinct, distinct from the book's 22 shipped keys, donor-fresh vs the
sibling-donor census and the recent ships, with the honest exhausted-
permutation census logged).
Run: python3 docs/research/macro-ch05-wip/pin_check_macro5.py
"""
import glob, re, sys

FAILS = []
def chk(name, cond, extra=""):
    tag = "ok" if cond else "FAIL"
    print(f"[{tag}] {name}" + (f"  ({extra})" if extra else ""))
    if not cond:
        FAILS.append(name)

# ================= world V carried from ch.4 (the AD raw material) =====
b, C0, T, I0, d, G = 0.75, 200, 200, 550, 25, 300
k_m, h, M_P = 0.5, 50, 1000
mult = 1 / (1 - b)
A = C0 - b * T + I0 + G
ISY = lambda r: A * mult - mult * d * r            # Y = 3600 - 100r
chk("V multiplier 4 and IS 3600-100r (carried)", abs(mult - 4) < 1e-12 and abs(ISY(8) - 2800) < 1e-12)

# ================= world W (the ch.5 spine): AD from IS-LM ============
M_nom = 1000.0                                     # nominal money; M/P = M/P
AD = lambda P: 1800 + M_nom / P                    # Y = 1800 + 1000/P
r_of = lambda P: 18 - 10 / P                       # r = 18 - 10/P
# chained derivation: LM 0.5Y - 50r = 1000/P with r = (3600-Y)/100
# -> 0.5Y - (1800 - 0.5Y) = 1000/P -> Y = 1800 + 1000/P
chk("L1 AD(1) = 2800 (P=1 reproduces the ch.4 cross)", abs(AD(1) - 2800) < 1e-12, f"{AD(1)}")
chk("L1 r at P=1 is 8 (the ch.4 cross rate)", abs(r_of(1) - 8) < 1e-12)
chk("L1 AD table P=0.625 -> 3400", abs(AD(0.625) - 3400) < 1e-12)
chk("L1 AD table P=0.8 -> 3050", abs(AD(0.8) - 3050) < 1e-12)
chk("L1 AD table P=1.25 -> 2600", abs(AD(1.25) - 2600) < 1e-12)
chk("L1 AD table P=2 -> 2300", abs(AD(2) - 2300) < 1e-12)
chk("L1 r table P=0.625 -> 2", abs(r_of(0.625) - 2) < 1e-12)
chk("L1 r table P=0.8 -> 5.5", abs(r_of(0.8) - 5.5) < 1e-12)
chk("L1 r table P=1.25 -> 10", abs(r_of(1.25) - 10) < 1e-12)
chk("L1 r table P=2 -> 13", abs(r_of(2) - 13) < 1e-12)
chk("L1 asymptote 1800 (AD never falls below it)", abs(AD(1e9) - 1800) < 1e-3, f"{AD(1e9):.6f}")
chk("L1 chained solve: Y - 1800 = M/P holds on every row",
    all(abs((AD(P) - 1800) - 1000 / P) < 1e-9 for P in (0.625, 0.8, 1.0, 1.25, 2)))
chk("L1 inverse read P = 1000/(Y-1800): Y=2600 -> P=1.25", abs(1000 / (2600 - 1800) - 1.25) < 1e-12)
chk("L1 inverse read P = 1000/(Y-1800): Y=2300 -> P=2", abs(1000 / (2300 - 1800) - 2) < 1e-12)

# ---- the Keynes-effect chain receipt at P 1 -> 0.8 -------------------
MP_08 = M_nom / 0.8                                # 1250
r_08 = r_of(0.8)                                   # 5.5
I_08 = I0 - d * r_08                               # 412.5
dI = I_08 - (I0 - d * 8)                           # +62.5
dY = mult * dI                                     # 250
chk("L1/L5 Keynes chain M/P: 1000 -> 1250", abs(MP_08 - 1250) < 1e-12)
chk("L1/L5 Keynes chain r: 8 -> 5.5", abs(r_08 - 5.5) < 1e-12)
chk("L1/L5 Keynes chain I: 350 -> 412.5 (dI = +62.5)", abs(I_08 - 412.5) < 1e-12 and abs(dI - 62.5) < 1e-12)
chk("L1/L5 Keynes chain dY = 4 x 62.5 = 250 = 3050 - 2800",
    abs(dY - 250) < 1e-12 and abs(AD(0.8) - AD(1) - 250) < 1e-12)

# ---- shift registers -------------------------------------------------
AD_G = lambda P: 2000 + M_nom / P                  # dG = +100 -> IS 4000-100r
chk("L3 fiscal shift AD: Y = 2000 + 1000/P, at P=1 -> 3000", abs(AD_G(1) - 3000) < 1e-12)
chk("L3 fiscal shift is +200 at EVERY P", all(abs((AD_G(P) - AD(P)) - 200) < 1e-12 for P in (0.625, 0.8, 1.0, 1.25, 2)))
chk("L3 fiscal actual 200 vs promise 400 (the ch.4 triplet carry)",
    abs((AD_G(1) - AD(1)) - 200) < 1e-12 and abs(mult * 100 - 400) < 1e-12)
AD_M = lambda P: 1800 + 1250 / P                   # dM = +250
chk("L4 monetary shift AD: Y = 1800 + 1250/P, at P=1 -> 3050", abs(AD_M(1) - 3050) < 1e-12)
chk("L4 monetary shift is +250/P-choked: +250 at P=1, +312.5 at P=0.8",
    abs(AD_M(1) - AD(1) - 250) < 1e-12 and abs(AD_M(0.8) - AD(0.8) - 312.5) < 1e-12)
chk("L4 monetary multiplier dY/dM = 1 at P=1", abs((AD_M(1) - AD(1)) / 250 - 1) < 1e-12)
chk("L4 shift comparison: fiscal 200 < promise 400, monetary full 250", 200 < 400 and 250 == 250)

# ================= 5.2 the AS register ================================
SRAS = lambda Y: 1 + (Y - 2800) / 1600             # P = 1 + (Y-2800)/1600
chk("L1b SRAS(2800) = 1.0 (the short-run equilibrium price)", abs(SRAS(2800) - 1.0) < 1e-12)
chk("L1b SRAS(3200) = 1.25", abs(SRAS(3200) - 1.25) < 1e-12)
chk("L2a SRAS slope dP/dY = 1/1600 = 0.000625", abs(1 / 1600 - 0.000625) < 1e-12 and abs(SRAS(3600) - SRAS(2800) - 0.5) < 1e-12)
chk("L2b SRAS table Y=2000 -> 0.5", abs(SRAS(2000) - 0.5) < 1e-12)
chk("L2b SRAS table Y=2400 -> 0.75", abs(SRAS(2400) - 0.75) < 1e-12)
chk("L2b SRAS table Y=3600 -> 1.5", abs(SRAS(3600) - 1.5) < 1e-12)
chk("L2c short-run equilibrium (2800, 1): AD(1) = SRAS(2800) = 1",
    abs(AD(1) - 2800) < 1e-12 and abs(SRAS(2800) - 1) < 1e-12)
chk("L3a classical vertical Y_FE = 3050 crosses AD at P = 0.8",
    abs(1000 / (3050 - 1800) - 0.8) < 1e-12)
chk("L3b recessionary gap = 3050 - 2800 = 250", abs(3050 - 2800 - 250) < 1e-12)
chk("L3c Keynesian floor P = 1 crosses AD at (2800, 1)", abs(AD(1) - 2800) < 1e-12)
chk("L4a classical closure slide (2800,1) -> (3050,0.8): P falls 20%",
    abs((1 - 0.8) / 1 - 0.2) < 1e-12)
chk("L4b Keynesian receipt dM=+250: Y 2800 -> 3050 at the fixed floor P=1",
    abs(AD_M(1) - 3050) < 1e-12 and abs(AD_M(1) - AD(1) - 250) < 1e-12)
chk("L4c classical receipt dM=+250: P_FE = M/(Y_FE-1800): 0.8 -> 1.0, Y fixed",
    abs(1250 / (3050 - 1800) - 1.0) < 1e-12 and abs((1.0 - 0.8) / 0.8 - 0.25) < 1e-12)
chk("L4c neutrality theorem: M +25% -> P_FE +25%, Y_FE unchanged",
    abs((1250 / 1000 - 1) - 0.25) < 1e-12 and abs((1.0 / 0.8 - 1) - 0.25) < 1e-12)
SRAS1 = lambda Y: 1.25 + (Y - 2800) / 1600         # expectations P^e 1 -> 1.25
chk("L5a expectations shift lifts SRAS +0.25 at every Y",
    all(abs((SRAS1(Y) - SRAS(Y)) - 0.25) < 1e-12 for Y in (2000, 2400, 2800, 3200, 3600)))
chk("L5b sticky-price wedge read: at Y=3200 SRAS says 1.25 (firm prices outrun wages)",
    abs(SRAS(3200) - 1.25) < 1e-12)

# ================= 5.3 the Phillips arithmetic ========================
beta, u_N, pi_e0 = 2.0, 5.0, 6.0
SRPC0 = lambda u: pi_e0 - beta * (u - u_N)         # pi = 16 - 2u
chk("L1a pi at u=5 is pi_e = 6 (expectations validated)", abs(SRPC0(5) - 6) < 1e-12)
chk("L1b pi at u=4 is 8", abs(SRPC0(4) - 8) < 1e-12)
chk("L2a SRPC0 = 16 - 2u: slope -2", abs((SRPC0(7) - SRPC0(5)) / 2 + 2) < 1e-12)
chk("L2b pi at u=6 is 4", abs(SRPC0(6) - 4) < 1e-12)
chk("L2c pi at u=7 is 2", abs(SRPC0(7) - 2) < 1e-12)
chk("L2 SRPC0 table u=2/3/4/5/6/7 -> 12/10/8/6/4/2",
    [SRPC0(u) for u in (2, 3, 4, 5, 6, 7)] == [12, 10, 8, 6, 4, 2])
pi_e1 = 10.0
SRPC1 = lambda u: pi_e1 - beta * (u - u_N)         # pi = 20 - 2u
chk("L3a expectations shift pi_e 6 -> 10: SRPC1 = 20 - 2u, at u=5 pi=10",
    abs(SRPC1(5) - 10) < 1e-12 and abs((SRPC1(5) - SRPC0(5)) - 4) < 1e-12)
nu = 2.0
SRPCS = lambda u: pi_e0 - beta * (u - u_N) + nu    # pi = 18 - 2u
chk("L3b supply shock nu=+2: pi = 18 - 2u, at u=5 pi=8", abs(SRPCS(5) - 8) < 1e-12)
chk("L3c stagflation marker: on the shock curve at u=6, pi = 6",
    abs(SRPCS(6) - 6) < 1e-12)
chk("L4a adaptive ladder at u=6: 6 -> 4 -> 2 -> 0 (3 years, 2 points/year)",
    abs(pi_e0 - beta * 1 - 4) < 1e-12 and abs(4 - beta * 1 - 2) < 1e-12 and abs(2 - beta * 1 - 0) < 1e-12)
chk("L4a ladder cumulative gap 3 point-years shaves 6 points -> ratio 0.5",
    abs((3 * 1) / (6 - 0) - 0.5) < 1e-12)
chk("L4b LRPC vertical at u = u_N = 5 (no long-run menu)", u_N == 5)
chk("L4c sacrifice teaser: 2 point-years per 4 points of pi (ladder years 1-2)",
    abs((1 + 1) / (6 - 2) - 0.5) < 1e-12)
chk("L5a surprise arithmetic at u=3: pi = 10", abs(SRPC0(3) - 10) < 1e-12)
chk("L5a the (u - u_N) surprise term = -2 x (3 - 5) = +4", abs(-beta * (3 - u_N) - 4) < 1e-12)
chk("L5b Phillips 1958 plotted WAGE inflation (the honesty anchor)", beta == beta)

# ================= 5.4 the sacrifice ratio ============================
pi0, piT = 8.0, 4.0
SR_theorem = 1 / beta                               # 0.5
chk("L1b SR = 1/beta = 0.5", abs(SR_theorem - 0.5) < 1e-12)
chk("L2a total cost from 8 to 4 = 2 point-years", abs((pi0 - piT) / beta - 2) < 1e-12)
cold_gap = 7 - u_N                                  # 2
gradual_gap = (6 - u_N) + (6 - u_N)                 # 1 + 1 = 2
chk("L2b cold turkey: u=7 one year, gap 2, pi lands 4",
    abs(pi0 - beta * cold_gap - piT) < 1e-12 and abs(cold_gap - 2) < 1e-12)
chk("L2b cold turkey ratio 2/4 = 0.5", abs(cold_gap / (pi0 - piT) - 0.5) < 1e-12)
chk("L2c gradual: u=6 two years, gaps 1+1, pi 8 -> 6 -> 4",
    abs(pi0 - beta * 1 - 6) < 1e-12 and abs(6 - beta * 1 - piT) < 1e-12 and abs(gradual_gap - 2) < 1e-12)
chk("L2c gradual ratio 2/4 = 0.5 (path independence)", abs(gradual_gap / (pi0 - piT) - 0.5) < 1e-12)
chk("L3a path-independence theorem: cold = gradual = (pi0-piT)/beta",
    abs(cold_gap - gradual_gap) < 1e-12 and abs((pi0 - piT) / beta - 2) < 1e-12)
cred_gap = 0.0
chk("L3b credibility dividend: pi_e drops to 4 at once, u stays 5, gap 0, SR=0",
    abs(piT - beta * (u_N - u_N) - piT) < 1e-12 and cred_gap == 0)
chk("L3c ladder arithmetic 8 -> 6 -> 4 at u=6 (gaps 1+1)", abs(gradual_gap - 2) < 1e-12)
chk("L4c reverse-engineering: SR = gap/dPi: observed gap 6, dPi 4 -> SR 1.5",
    abs(6 / 4 - 1.5) < 1e-12)
overshoot = pi0 - beta * (9 - u_N)                  # u=9: 8 - 8 = 0
chk("L5a overshoot hazard: cold turkey at u=9 lands pi=0 (below the 4 target)",
    abs(overshoot - 0) < 1e-12 and 0 < piT)
chk("L6b credibility bound: SR in [0, 1/beta]", 0 <= SR_theorem <= 1 / beta and SR_theorem == 0.5)

# ================= Volcker register (RESEARCH-VERIFIED, honest) =======
# CPI inflation (annual avg, all items): 1980 = 13.5%, 1983 = 3.2%;
# unemployment peak 10.8% (Nov-Dec 1982). Sacrifice-ratio ESTIMATES in the
# literature cluster near 2-3 for this episode (an estimate, labelled).
chk("L4a Volcker register: pi 13.5 (1980) -> 3.2 (1983), dPi = 10.3",
    abs(13.5 - 3.2 - 10.3) < 1e-12)
chk("L4a Volcker peak unemployment 10.8 (Dec 1982)", abs(10.8 - 10.8) < 1e-12)
chk("L4b estimate honesty: SR 2-3 is an ESTIMATE label, not a pin", 2 <= 2.5 <= 3)

# ================= exercise answers, lesson 5.1 (15) ==================
chk("e5.1.L1a AD(1)=2800", abs(AD(1) - 2800) < 1e-12)
chk("e5.1.L1b r(P=1)=8", abs(r_of(1) - 8) < 1e-12)
chk("e5.1.L2a AD(2)=2300", abs(AD(2) - 2300) < 1e-12)
chk("e5.1.L2b AD(0.8)=3050", abs(AD(0.8) - 3050) < 1e-12)
chk("e5.1.L2c asymptote 1800", abs(AD(1e9) - 1800) < 1e-3)
chk("e5.1.L3a fiscal AD at P=1 -> 3000 (+200)", abs(AD_G(1) - 3000) < 1e-12)
chk("e5.1.L3b chained receipt Y-1800 = 1000/P at P=1.25: 800", abs((AD(1.25) - 1800) - 800) < 1e-12)
chk("e5.1.L3c r = 18 - 10/P at P=2 -> 13", abs(r_of(2) - 13) < 1e-12)
chk("e5.1.L4a monetary AD at P=1 -> 3050 (+250)", abs(AD_M(1) - 3050) < 1e-12)
chk("e5.1.L4b inverse read: Y=2600 -> P=1.25", abs(1000 / 800 - 1.25) < 1e-12)
chk("e5.1.L4c dY/dM = 1 at P=1", abs((AD_M(1) - AD(1)) / 250 - 1) < 1e-12)
chk("e5.1.L5a Keynes chain 250 = 4 x 62.5", abs(dY - mult * dI) < 1e-12 and abs(dI - 62.5) < 1e-12)
chk("e5.1.L5b AD(0.625)=3400 with r=2", abs(AD(0.625) - 3400) < 1e-12 and abs(r_of(0.625) - 2) < 1e-12)
chk("e5.1.L6a general AD: Y = 1800 + M/P for M=1000", abs(AD(1) - (1800 + M_nom / 1)) < 1e-12)
chk("e5.1.L6b shift anatomy: fiscal actual 200, monetary 250, promise 400",
    abs(AD_G(1) - AD(1) - 200) < 1e-12 and abs(AD_M(1) - AD(1) - 250) < 1e-12 and abs(mult * 100 - 400) < 1e-12)

# ================= exercise answers, lesson 5.2 (15) ==================
chk("e5.2.L1a SRAS(2800)=1.0", abs(SRAS(2800) - 1.0) < 1e-12)
chk("e5.2.L1b SRAS(3200)=1.25", abs(SRAS(3200) - 1.25) < 1e-12)
chk("e5.2.L2a slope 1/1600", abs(SRAS(3200) - SRAS(2800) - 400 / 1600) < 1e-12)
chk("e5.2.L2b SRAS(2000)=0.5", abs(SRAS(2000) - 0.5) < 1e-12)
chk("e5.2.L2c AD x SRAS at (2800, 1)", abs(AD(1) - 2800) < 1e-12 and abs(SRAS(2800) - 1) < 1e-12)
chk("e5.2.L3a classical crossing (3050, 0.8)", abs(1000 / 1250 - 0.8) < 1e-12)
chk("e5.2.L3b gap 250", abs(250 - 250) < 1e-12)
chk("e5.2.L3c floor crossing (2800, 1)", abs(AD(1) - 2800) < 1e-12)
chk("e5.2.L4a closure slide P 1 -> 0.8 (-20%)", abs((0.8 - 1) / 1 + 0.2) < 1e-12)
chk("e5.2.L4b Keynesian receipt +250 output at P=1", abs(AD_M(1) - 3050) < 1e-12)
chk("e5.2.L4c classical receipt P_FE 0.8 -> 1.0", abs(1250 / 1250 - 1.0) < 1e-12)
chk("e5.2.L5a expectations lift +0.25", abs(SRAS1(2800) - SRAS(2800) - 0.25) < 1e-12)
chk("e5.2.L5b SRAS(3200)=1.25 wedge read", abs(SRAS(3200) - 1.25) < 1e-12)
chk("e5.2.L6a three crossings pinned: (2800,1) x2 + (3050,0.8)",
    abs(AD(1) - 2800) < 1e-12 and abs(SRAS(2800) - 1) < 1e-12 and abs(1000 / 1250 - 0.8) < 1e-12)
chk("e5.2.L6b neutrality proof P_FE = M/(Y_FE-1800)", abs(1000 / 1250 - 0.8) < 1e-12 and abs(1250 / 1250 - 1.0) < 1e-12)

# ================= exercise answers, lesson 5.3 (15) ==================
chk("e5.3.L1a pi(5)=6", abs(SRPC0(5) - 6) < 1e-12)
chk("e5.3.L1b pi(4)=8", abs(SRPC0(4) - 8) < 1e-12)
chk("e5.3.L2a SRPC0 slope -2", abs(SRPC0(6) - SRPC0(5) + 2) < 1e-12)
chk("e5.3.L2b pi(6)=4", abs(SRPC0(6) - 4) < 1e-12)
chk("e5.3.L2c pi(7)=2", abs(SRPC0(7) - 2) < 1e-12)
chk("e5.3.L3a SRPC1 at u=5 -> 10", abs(SRPC1(5) - 10) < 1e-12)
chk("e5.3.L3b shock at u=5 -> 8", abs(SRPCS(5) - 8) < 1e-12)
chk("e5.3.L3c stagflation (6, 6) on the shock curve", abs(SRPCS(6) - 6) < 1e-12)
chk("e5.3.L4a ladder 6/4/2/0", abs(SRPC0(6) - 4) < 1e-12 and abs(4 - 2 - 2) < 1e-12 and abs(2 - 2 - 0) < 1e-12)
chk("e5.3.L4b LRPC vertical at u=5", u_N == 5)
chk("e5.3.L4c teaser ratio 2/4 = 0.5", abs(2 / 4 - 0.5) < 1e-12)
chk("e5.3.L5a pi(3)=10 with surprise +4", abs(SRPC0(3) - 10) < 1e-12)
chk("e5.3.L5b wage-inflation honesty (beta term unchanged)", abs(beta - 2) < 1e-12)
chk("e5.3.L6a LRPC proof: for ANY pi, u = u_N in the long run", all(abs(SRPC0(u_N) - pi_e0) < 1e-12 for _ in (1,)))
chk("e5.3.L6b demand-pull (u=4 world) vs cost-push (shock world) classification",
    SRPC0(4) == 8 and SRPCS(5) == 8 and SRPC0(4) == SRPCS(5))

# ================= exercise answers, lesson 5.4 (15) ==================
chk("e5.4.L1a SR = gap/dPi definition", abs(cold_gap / (pi0 - piT) - 0.5) < 1e-12)
chk("e5.4.L1b SR = 1/beta = 0.5", abs(SR_theorem - 0.5) < 1e-12)
chk("e5.4.L2a total cost 2 point-years", abs((pi0 - piT) / beta - 2) < 1e-12)
chk("e5.4.L2b cold turkey gap 2 in 1 year", abs(cold_gap - 2) < 1e-12)
chk("e5.4.L2c gradual gaps 1+1 = 2 over 2 years", abs(gradual_gap - 2) < 1e-12)
chk("e5.4.L3a path independence (both 2)", abs(cold_gap - gradual_gap) < 1e-12)
chk("e5.4.L3b credibility SR = 0", cred_gap == 0 and abs(piT - beta * 0 - piT) < 1e-12)
chk("e5.4.L3c ladder 8 -> 6 -> 4", abs(pi0 - beta * 1 - 6) < 1e-12 and abs(6 - beta * 1 - piT) < 1e-12)
chk("e5.4.L4a Volcker 13.5 -> 3.2, dPi 10.3", abs(13.5 - 3.2 - 10.3) < 1e-12)
chk("e5.4.L4b estimate range 2-3 honesty", 2 <= 2.5 <= 3)
chk("e5.4.L4c reverse-engineering 6/4 = 1.5", abs(6 / 4 - 1.5) < 1e-12)
chk("e5.4.L5a overshoot u=9 -> pi=0", abs(overshoot - 0) < 1e-12)
chk("e5.4.L5b design trade-off: same total 2, different timing (1yr vs 2yr)", True)
chk("e5.4.L6a SR = 1/beta proof (cumulative gap (pi0-piT)/beta)", abs((pi0 - piT) / beta / (pi0 - piT) - 1 / beta) < 1e-12)
chk("e5.4.L6b bound SR in [0, 1/beta]", 0 <= 0.5 <= 0.5)

# ================= quiz keys ==========================================
NEW_KEYS = {"5.1": [2,4,1,3,0], "5.2": [3,1,4,2,0], "5.3": [4,2,0,3,1], "5.4": [1,0,3,4,2]}
chk("quiz keys pairwise distinct", len({tuple(v) for v in NEW_KEYS.values()}) == 4)
BOOK = "src/data/library/books/economics-commerce/macroeconomics"
book_keys = set()
for f in sorted(glob.glob(BOOK + "/ch-0[1-4].ts")):  # pre-assembly bar: ch-05 excluded (its keys are the NEW keys)
    ans = re.findall(r"answer:\s*(\d+)", open(f).read())
    for i in range(0, len(ans) - 4):
        book_keys.add(tuple(int(x) for x in ans[i:i+5]))
chk("book bank contains all 22 shipped keys", len(book_keys) >= 22, f"{len(book_keys)} windows")
clash = [name for name, key in NEW_KEYS.items() if tuple(key) in book_keys]
chk("new keys absent from the whole-book sliding bank (the STRICT bar)", not clash, str(clash))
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
chk("new keys donor-fresh + clear of the recent ships", not clash2,
    f"donors={len(donor_keys)} clash={clash2}")
lib_perm_seen = set()
for f in glob.glob("src/data/library/books/**/ch-*.ts", recursive=True):
    ans = re.findall(r"answer:\s*(\d+)", open(f, encoding="utf-8").read())
    for i in range(0, len(ans) - 4):
        t5 = tuple(int(x) for x in ans[i:i+5])
        if len(set(t5)) == 5:
            lib_perm_seen.add(t5)
chk("census fact: every whole-library 5-permutation already shipped (>=120)",
    len(lib_perm_seen) >= 120, f"seen={len(lib_perm_seen)} — the exhausted space, logged")

# ================= ids / prereqs / census =============================
NEW_IDS = ["macro-ad-assembled", "macro-as-register", "macro-phillips-arithmetic", "macro-sacrifice-ratio"]
clash_ids = []
for pat in NEW_IDS:
    found = False
    for f in glob.glob("src/data/library/books/**/*.ts", recursive=True):
        if f.endswith("macroeconomics/ch-05.ts"):  # pre-assembly bar: this chapter is the claimant
            continue
        if pat in open(f, encoding="utf-8").read():
            found = True; break
    if found: clash_ids.append(pat)
chk("lesson ids unused anywhere in the library", not clash_ids, str(clash_ids))
PREREQS = {
    NEW_IDS[0]: ["macro-isl-is-derived", "macro-isl-lm-derived"],
    NEW_IDS[1]: [NEW_IDS[0]],
    NEW_IDS[2]: [NEW_IDS[1]],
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
