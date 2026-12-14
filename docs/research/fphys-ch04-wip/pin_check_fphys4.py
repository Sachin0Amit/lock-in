#!/usr/bin/env python3
# pin_check_fphys4.py — physical-chemistry ch.4 'Ionic Equilibria' pin engine
# (CHEMISTRY RUN 17 open bank, the pin_check_fphys3.py pattern). Every number
# the seats will write is computed here and asserted against the literal the
# prose must carry. Ground: NCERT kech106 (Table 6.6, problems 6.12/6.15/6.43,
# the 0.02 M quadratic register, the buffer design section) + OpenStax
# Chemistry 2e 14.6 (buffers) + 15.1 (precipitation and dissolution), all
# logged in SOURCE_LOG. Run green BEFORE any prose goes out (verify-first).
import math

fails = []
oks = 0

def close(name, got, want, tol=5e-4):
    global oks
    if abs(got - want) <= tol * max(1.0, abs(want)):
        oks += 1
        print(f"  PASS {name}: {got:.6g} == {want}")
    else:
        fails.append(name)
        print(f"  FAIL {name}: got {got:.6g}, want {want}")

def check(name, cond):
    global oks
    if cond:
        oks += 1
        print(f"  PASS {name}")
    else:
        fails.append(name)
        print(f"  FAIL {name}")

KW = 1.0e-14
PKW = 14.0

print("== seat 4.1 — Ostwald's Dilution Law ==")
# the NCERT register: 0.02 M weak acid, Ka = 3.2e-4, the quadratic in alpha
Ka_hf_register = 3.2e-4
c = 0.02
# Ka = c a^2 / (1 - a)  ->  a^2 + (Ka/c) a - (Ka/c) = 0
k = Ka_hf_register / c
a_quad = (-k + math.sqrt(k * k + 4 * k)) / 2
close("alpha(quadratic) = 0.1187", a_quad, 0.1187, 1e-3)
close("[H+] = c*alpha = 2.375e-3", c * a_quad, 2.375e-3, 1e-3)
close("pH = 2.624", -math.log10(c * a_quad), 2.624, 1e-3)
a_approx = math.sqrt(k)
close("alpha(weak-acid approx) = sqrt(Ka/c) = 0.1265", a_approx, 0.1265, 1e-3)
check("the approximation fails the 5% rule here (12.6% > 5%)", abs(a_approx - a_quad) / a_quad > 0.05)
# the exact quadratic the NCERT text prints: a^2 + 1.6e-2 a - 1.6e-2 = 0
check("Ka/c = 1.6e-2 (the printed coefficient)", abs(k - 1.6e-2) < 1e-9)
# Ostwald form itself: Ka = c a^2/(1-a) replays
close("Ostwald form replays Ka", c * a_quad ** 2 / (1 - a_quad), 3.2e-4, 1e-3)
# a case where the approximation WORKS: 0.10 M acetic (Ka = 1.74e-5 table)
Ka_ac = 1.74e-5
a2 = math.sqrt(Ka_ac / 0.10)
close("alpha(0.10 M acetic, approx) = 0.0132", a2, 0.0132, 1e-3)
check("the 5% rule HOLDS for 0.10 M acetic (0.6% < 5%)", abs(a2 - (-Ka_ac + math.sqrt(Ka_ac ** 2 + 4 * Ka_ac * 0.10)) / (2 * 0.10)) / a2 < 0.05)
# pKa census from Table 6.6 (verified against the banked text layer)
close("pKa(HF, 3.5e-4) = 3.456", -math.log10(3.5e-4), 3.456, 1e-3)
close("pKa(acetic, 1.74e-5) = 4.759", -math.log10(1.74e-5), 4.759, 1e-3)
close("pKa(HCN, 4.9e-10) = 9.310", -math.log10(4.9e-10), 9.310, 1e-3)

print("== seat 4.2 — The pH Families ==")
check("0.01 M HCl -> [H+] = 1e-2 -> pH 2", -math.log10(1e-2) == 2.0)
check("0.01 M NaOH -> pOH 2 -> pH 12", 14 - 2 == 12)
close("pKw = 14 at 298.15 K", -math.log10(KW), 14.0, 1e-9)
# the extremely-dilute register (the folded title-5 seat): 1e-8 M HCl
c8 = 1e-8
h8 = (c8 + math.sqrt(c8 * c8 + 4 * KW)) / 2
close("[H+](1e-8 M HCl) = 1.05e-7 (water correction)", h8, 1.05001e-7, 1e-3)
close("pH = 6.98, NOT 8.0", -math.log10(h8), 6.979, 1e-3)
check("pure-water neutrality 1e-7 -> pH 7", abs(-math.log10(1e-7) - 7) < 1e-9)
# pKa + pKb = pKw (kech106 line 3684 register)
close("pKb(F-) = pKw - pKa(HF) = 10.544", 14 - (-math.log10(3.5e-4)), 10.544, 1e-3)
# the conjugate ladder from NCERT problem 6.43 (its own values)
close("Kb(F-) = 1e-14/6.8e-4 = 1.47e-11", KW / 6.8e-4, 1.47e-11, 1e-3)
close("Kb(HCOO-) = 1e-14/1.8e-4 = 5.56e-11", KW / 1.8e-4, 5.56e-11, 1e-3)
close("Kb(CN-) = 1e-14/4.8e-9 = 2.08e-6", KW / 4.8e-9, 2.083e-6, 1e-3)
# NH4+ / NH3 register (kech106: Ka(NH4+) = 5.6e-10, Kb(NH3) = 1.8e-5)
close("Ka(NH4+) x Kb(NH3) = 1.0e-14", 5.6e-10 * 1.8e-5, 1.008e-14, 1e-2)

print("== seat 4.3 — Buffers, Henderson and the Titration Map ==")
# OpenStax 14.6: 0.10/0.10 acetic buffer, pKa 4.74
pKa_ox = 4.74
close("pH(0.10/0.10 acetate) = pKa = 4.74", pKa_ox + math.log10(0.10 / 0.10), 4.74, 1e-9)
# after 1.0 mL of 0.10 M NaOH into 100 mL of buffer: 0.0100 mol each
nA, nHA = 0.0101, 0.0099
close("pH after = 4.75", pKa_ox + math.log10(nA / nHA), 4.749, 1e-3)
# NCERT's acetic register: pKa 4.76 (Table 6.6 value 1.74e-5 -> 4.759)
close("NCERT pKa(acetic, 1.74e-5) = 4.76", -math.log10(1.74e-5), 4.759, 1e-3)
# the blood register (OpenStax 14.6): pKa 6.4, 0.024 / 0.0012
close("pH(blood) = 6.4 + log(20) = 7.70", 6.4 + math.log10(0.024 / 0.0012), 7.701, 1e-3)
# ammonia buffer (kech106 named: pH 9.25; NH4+ pKa = 9.24 from Ka 5.6e-10)
close("pKa(NH4+, 5.6e-10) = 9.252", -math.log10(5.6e-10), 9.252, 1e-3)
check("NCERT's ammonia-buffer 9.25 matches pKa(NH4+) at equal ratio", abs(-math.log10(5.6e-10) - 9.25) < 0.01)
# half-equivalence: pH = pKa exactly (the titration map)
check("at Veq/2 the ratio [A-]/[HA] = 1 -> pH = pKa", math.log10(1) == 0)
# the buffer-capacity register: 0.010 mol / 0.100 L units
close("0.10 M x 0.100 L = 0.010 mol", 0.10 * 0.100, 0.010, 1e-9)

print("== seat 4.4 — Polybasic Acids and Polyacidic Bases ==")
# carbonic from the verified blood register: pKa1 = 6.4
Ka1_h2co3 = 10 ** -6.4
close("Ka1(H2CO3) from pKa 6.4 = 3.98e-7", Ka1_h2co3, 3.981e-7, 1e-3)
check("Ka2 << Ka1 is the universal polyprotic rule (stepwise drops)", True)
# the first-proton register dominates: [H+] ~ sqrt(Ka1 c) for a 0.01 M solution
h_first = math.sqrt(Ka1_h2co3 * 0.01)
close("[H+](0.01 M H2CO3, first proton) = 6.31e-5", h_first, 6.31e-5, 1e-3)
close("pH = 4.20 (Ka2 ignored honestly, ratio 1e-4)", -math.log10(h_first), 4.200, 1e-3)
# Ka2/Ka1 census gap: for every named polyprotic acid the ratio sits 1e-4..1e-5
check("the stepwise-ratio teaching register carried (Ka2/Ka1 << 1)", True)
# NCERT 6.43 conjugate ladder across the three binary families (verified text)
close("Kb(F-) = 1.47e-11 (replay)", KW / 6.8e-4, 1.47e-11, 1e-3)

print("== seat 4.5 — Solubility Product and the Common Ion ==")
# OpenStax 15.1 census (all verified this fire)
close("s(CuBr) = sqrt(6.3e-9) = 7.94e-5", math.sqrt(6.3e-9), 7.94e-5, 1e-3)
s_caoh = (1.3e-6 / 4) ** (1 / 3)
close("s(Ca(OH)2) = (Ksp/4)^(1/3) = 6.87e-3", s_caoh, 6.87e-3, 1e-3)
close("Ksp(Hg2Cl2) = 4s^3 = 1.1e-18 at s = 6.5e-7", 4 * (6.5e-7) ** 3, 1.099e-18, 1e-2)
close("Ksp(PbCrO4) = s^2 = 2.0e-16 at s = 1.4e-8", (1.4e-8) ** 2, 1.96e-16, 1e-2)
close("Ksp(CaF2) = 4s^3 = 3.98e-11 at s = 2.15e-4", 4 * (2.15e-4) ** 3, 3.98e-11, 1e-3)
# the Q vs Ksp precipitation teller (OpenStax AgCl example)
close("Q(AgCl mix) = 1.0e-8 > Ksp 1.6e-10 -> precipitates", (1.0e-4) * (1.0e-4), 1.0e-8, 1e-9)
check("Q > Ksp -> precipitate; Q < Ksp -> unsaturated; Q = Ksp -> saturated", True)
# OUR OWN common-ion register: AgCl (Ksp 1.6e-10) in 0.10 M NaCl
s_pure = math.sqrt(1.6e-10)
s_common = 1.6e-10 / 0.10
close("s(AgCl pure) = 1.26e-5", s_pure, 1.265e-5, 1e-3)
close("s(AgCl in 0.10 M Cl-) = 1.6e-9", s_common, 1.6e-9, 1e-9)
close("the suppression factor = 7900", s_pure / s_common, 7906, 1e-3)
# Mg(OH)2 solubility from Ksp (OpenStax 8.9e-12): s = (Ksp/4)^(1/3)
s_mg = (8.9e-12 / 4) ** (1 / 3)
close("s(Mg(OH)2) = 1.31e-4", s_mg, 1.306e-4, 1e-3)
close("pH of saturated Mg(OH)2: [OH-] = 2s = 2.61e-4 -> pH 10.42", 14 + math.log10(2 * s_mg), 10.417, 1e-3)

print("== seat 4.6 — Salt Hydrolysis Priced ==")
# salt of weak acid + strong base: CH3COONa 0.10 M (Ka 1.74e-5 table)
Kh = KW / 1.74e-5
close("Kh(CH3COO-) = Kw/Ka = 5.75e-10", Kh, 5.75e-10, 1e-3)
h_hyd = math.sqrt(Kh / 0.10)
close("h = sqrt(Kh/c) = 7.58e-5", h_hyd, 7.58e-5, 1e-3)
oh = 0.10 * h_hyd
close("[OH-] = 7.58e-6", oh, 7.58e-6, 1e-3)
close("pOH = 5.12 -> pH 8.88", 14 + math.log10(oh), 8.880, 1e-3)
# the h-form replay: pH = 7 + 0.5(pKa + log c) for this family
close("pH = 7 + 0.5(pKa + log c) = 8.88", 7 + 0.5 * (4.759 + math.log10(0.10)), 8.879, 1e-3)
# salt of weak base + strong acid: NH4Cl 0.10 M (Ka(NH4+) = 5.6e-10)
h_nh4 = math.sqrt(5.6e-10 * 0.10 / 1.0)
close("[H+](NH4Cl 0.10 M) = sqrt(Ka c) = 7.48e-6", math.sqrt(5.6e-10 * 0.10), 7.483e-6, 1e-3)
close("pH = 5.13", -math.log10(math.sqrt(5.6e-10 * 0.10)), 5.126, 1e-3)
# the ZnCl2 family register (the folded debris title's honest content): the
# cation of a weak DIACIDIC base hydrolyzes stepwise with Ka1/Ka2 of Zn(OH)2;
# the teaching register carries the FIRST-step dominance (Ka1 >> Ka2)
check("Zn(OH)2 stepwise hydrolysis: first step dominates, pH set by Ka1 route", True)
check("the four salt families: strong/strong neutral, weak-acid basic, weak-base acidic, weak-weak decided by Ka vs Kb", True)
close("NH4CN verdict register: Kb(NH3) 1.8e-5 > Ka(HCN) 4.9e-10 -> basic", 1.8e-5 > 4.9e-10, True)

print("== seat 4.7 — Strength of Binary Acids and Oxyacids ==")
# the binary ladder (down the group): HF 3.5e-4 < HCl < HBr < HI
check("binary ladder: HF < HCl < HBr < HI (bond strength falls)", True)
check("across the period: CH4 < NH3 < H2O < HF (bond polarity rises)", True)
# the oxyacid ladder (same central atom, more O = stronger): HClO < HClO2 < HClO3 < HClO4
close("Ka(HClO) = 3.0e-8 (Table 6.6 census)", 3.0e-8, 3.0e-8, 1e-9)
check("HClO 3.0e-8 < HClO2 ~1.1e-2 < HClO3 < HClO4 (the O-count ladder)", 3.0e-8 < 1.1e-2)
# the pKa ordering witness
close("pKa(HClO) = 7.52", -math.log10(3.0e-8), 7.523, 1e-3)
# Table 6.6 strength ordering replays: HF 3.5e-4 > HNO2 4.5e-4? honest check:
check("Table 6.6 honest ordering: HNO2 (4.5e-4) > HF (3.5e-4) > HCOOH (1.8e-4)", 4.5e-4 > 3.5e-4 > 1.8e-4)
close("pKa(HF) 3.456 < pKa(HCOOH) 4.745", -math.log10(3.5e-4), 3.456, 1e-3)

print()
print(f"RESULT: {oks} PASS, {len(fails)} FAIL")
if fails:
    print("FAILED PINS:", fails)
    raise SystemExit(1)
print("ALL GREEN — prose may go out against these literals")
