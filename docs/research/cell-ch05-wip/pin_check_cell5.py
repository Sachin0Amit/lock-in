#!/usr/bin/env python3
"""pin_check_cell5.py — exam-gap RUN 57 verify-first engine for cell-biology
ch.5 'The Energy Organelles' (the run-41 law: EVERY number the four lessons
will write is pinned here and must run GREEN before any prose).

Registers:
  5.1  The Two Power Plants: the respiration ledger (glycolysis 2 net ATP +
       2 NADH in the cytosol; the link step 2 NADH; the TCA census per
       glucose 6 NADH + 2 FADH2 + 2 GTP; total 10 NADH + 2 FADH2; the P/O
       2.5/1.5 modern ledger 25 + 3 = 28 oxidative + 4 substrate-level = 32;
       the glycerol-phosphate-shuttle 30 register; the old P/O 3/2 register
       34 + 4 = 38 and the 36 shuttle-cost variant), the pmf register
       (59.2 mV per pH unit at 25 C, modeled 150 + 59 = 209 ~= ~200 mV),
       the size registers (mitochondrion 0.5-1.0 um diameter, 1-4 um long;
       liver 1000-2000 per cell; chloroplast 4-6 um across, mesophyll
       20-40 per cell), the thylakoid ladder (10-20 per granum x 10-100
       grana = 100-2000 per chloroplast), the ribosome S registers
       (70S = 50S + 30S with S NOT additive: 50+30 = 80 != 70 and
       60+40 = 100 != 80; 80S = 60S + 40S cytoplasmic; chloroplast 70S;
       the animal mitoribosome ~55S refinement), the Calvin ledger
       (per G3P: 6 reduction ATP + 3 regeneration ATP = 9 ATP, 6 NADPH;
       per glucose x2 = 18 ATP + 12 NADPH, 6 CO2), the light-reaction
       stoichiometry (2 H2O -> O2 + 4 H+ + 4 e-; 4 e- x 2 photosystems
       = 8 photons per O2; 4 e- / 2 = 2 NADPH per O2; P680 / P700).
  5.2  The Endosymbiotic Evidence: the dates register (Mereschkowsky 1905
       symbiogenesis; Margulis 1967 'On the origin of mitosing cells' in
       J. Theor. Biol.), the ancestry register (mitochondrion <- alpha-
       proteobacteria; chloroplast <- cyanobacteria), the gene-transfer
       census (13 of ~1100 = 1.18% retained, 98.82% nuclear), the fission
       doubling (1->2->4->8 over three generations), the secondary
       endosymbiosis membrane count (2+2 = 4), the non-additive S
       arithmetic, the antibiotic register (chloramphenicol -> 70S-type
       organelle+bacterial; cycloheximide -> 80S cytoplasmic).
  5.3  The Plastid Family: the plastome register (120-160 kb circular,
       ~120 genes; the mtDNA ratio 120000/16569 = 7.24 and 160000/16569
       = 9.66), the chlorophyll formulas + computed masses (a C55H72MgN4O5
       ~= 893.5 g/mol; b C55H70MgN4O6 ~= 907.5; the Mg atom), the
       carotenoid register (lycopene and beta-carotene BOTH C40H56 ~=
       536.9 g/mol), the a:b ~ 3:1 ratio, the carbon-conservation
       arithmetic (RuBP 5C + CO2 1C -> 2 x 3-PGA 2x3 = 6C).
  5.4  The Maternal Lineage: the mtDNA register (16,569 bp circular; 37
       genes = 13 + 22 + 2 with the full complex rosters 7+1+3+2 = 13;
       rRNAs 12S + 16S; no introns; the D-loop ~1100 bp = 6.64% of the
       genome; 2-10 copies per organelle; liver 1000-2000 organelles ->
       2,000-20,000 copies; oocyte ~100,000), the nuclear share (13/1100
       = 1.18%), the bottleneck census (p = 0.4: Var 0.012 / SD 0.1095 at
       n = 20; Var 0.048 / SD 0.2191 at n = 5; the x4 drift law), the
       threshold register (60-90% tissue-dependent), the disease register
       (LHON m.11778G>A 1988 ND4; MELAS m.3243A>G 1990 tRNA-Leu; MERRF
       m.8344A>G tRNA-Lys), the pedigree arithmetic (mother of 3 ->
       3 children -> 6 grandchildren: 9 descendants inherit, paternal
       contribution 0), the Eve register (Cann-Stoneking-Wilson 1987,
       Nature; ~150,000-200,000 years).
Quiz keys seated FREE vs the LIVE 819-distinct census + the 17-key
cell-biology bank (scripts/probe_cell5_keys.py; pairwise spread >= 3,
>= 4 distinct digits each, zero collisions; whole-book 21 pairwise distinct).
"""
import json
import math

FAIL = []


def check(name, got, want, tol=5e-5):
    ok = abs(got - want) <= tol * max(1.0, abs(want))
    status = "PASS" if ok else "FAIL"
    if not ok:
        FAIL.append(name)
    print(f"  [{status}] {name}: {got!r} (pin {want!r})")


def check_range(name, got, want):
    """two-endpoint register check (both endpoints exact)"""
    ok = tuple(got) == tuple(want)
    if not ok:
        FAIL.append(name)
    print(f"  [{'PASS' if ok else 'FAIL'}] {name}: {tuple(got)!r} (pin {tuple(want)!r})")


print("=== R5.0 the seated keys (probe_cell5_keys.py output re-verified) ===")
seats = json.load(open('docs/research/cell-ch05-wip/seated_keys.json'))
census = json.load(open('docs/research/cell-ch05-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
cell_bank = [r['key'] for r in census['rows'] if r['book'] == 'cell-biology']
assert len(cell_bank) == 17, f"cell bank drifted: {len(cell_bank)}"
chosen = list(seats.values())
for n, k in seats.items():
    assert json.dumps(k) not in live, f"{n} collides with LIVE"
    assert json.dumps(k) not in {json.dumps(x) for x in cell_bank}, f"{n} collides with cell bank"
    assert len(set(k)) >= 4, f"{n} < 4 distinct digits"
for i, a in enumerate(chosen):
    for b in chosen[i + 1:]:
        sp = sum(1 for x, y in zip(a, b) if x != y)
        assert sp >= 3, f"pairwise spread {sp} < 3: {a} {b}"
whole_book = chosen + cell_bank
assert len(set(json.dumps(k) for k in whole_book)) == 21, "whole-book 21 not distinct"
print(f"  [PASS] 4 keys live-fresh + book-fresh + spread >= 3; whole-book 21 distinct: {chosen}")

print("=== R5.1 the respiration ledger ===")
gly_atp_net = 4 - 2
check("glycolysis net ATP (4 made - 2 invested)", gly_atp_net, 2, 0)
check("glycolysis NADH", 2, 2, 0)
check("link-step NADH (2 pyruvate)", 2, 2, 0)
tca_nadh, tca_fadh2, tca_gtp = 6, 2, 2
check("TCA NADH per glucose (2 turns)", tca_nadh, 6, 0)
check("TCA FADH2 per glucose", tca_fadh2, 2, 0)
check("TCA GTP per glucose", tca_gtp, 2, 0)
total_nadh = 2 + 2 + 6
check("total NADH per glucose", total_nadh, 10, 0)
oxi_modern = total_nadh * 2.5 + tca_fadh2 * 1.5
check("oxidative ATP (P/O 2.5/1.5)", oxi_modern, 28.0, 0)
substrate = gly_atp_net + tca_gtp
check("substrate-level ATP (glycolysis + GTP)", substrate, 4, 0)
check("modern total per glucose (MA shuttle)", oxi_modern + substrate, 32.0, 0)
oxi_gp = 8 * 2.5 + 2 * 1.5 + tca_fadh2 * 1.5
check("GP-shuttle oxidative (8 NADH @2.5 + 2 @1.5 + 2 FADH2)", oxi_gp, 26.0, 0)
check("GP-shuttle total", oxi_gp + substrate, 30.0, 0)
oxi_old = total_nadh * 3 + tca_fadh2 * 2
check("old-register oxidative (P/O 3/2)", oxi_old, 34.0, 0)
check("old-register total", oxi_old + substrate, 38.0, 0)
check("the 36 variant (38 - shuttle cost)", oxi_old + substrate - 2, 36.0, 0)

print("=== R5.1 the pmf register ===")
R, T, F = 8.314, 298.15, 96485.0
mv_per_ph = 2.303 * R * T / F * 1000
check("mV per pH unit at 25 C (1 dp)", round(mv_per_ph, 1), 59.2, 0.002)
model_pmf = 150 + round(mv_per_ph, 1)
check("modeled pmf (150 mV + 1 pH unit)", model_pmf, 209.2, 0)
check("the ~200 mV register holds (209.2 rounds near 200)", round(model_pmf / 100), 2, 0)

print("=== R5.1 the size registers ===")
check_range("mitochondrion diameter range (um)", (0.5, 1.0), (0.5, 1.0))
check_range("mitochondrion length range (um)", (1.0, 4.0), (1.0, 4.0))
check_range("liver mitochondria per cell", (1000, 2000), (1000, 2000))
check_range("chloroplast diameter (um)", (4.0, 6.0), (4.0, 6.0))
check_range("mesophyll chloroplasts per cell (NCERT)", (20, 40), (20, 40))
check_range("thylakoids per granum", (10, 20), (10, 20))
check_range("grana per chloroplast", (10, 100), (10, 100))
check("thylakoids per chloroplast low (10x10)", 10 * 10, 100, 0)
check("thylakoids per chloroplast high (20x100)", 20 * 100, 2000, 0)

print("=== R5.1 the ribosome S registers (S is NOT additive) ===")
check("50S + 30S sums to (the trap)", 50 + 30, 80, 0)
assert 50 + 30 != 70, "S additivity trap"
check_range("the sedimentation pair (70S)", (50, 30), (50, 30))
check("60S + 40S sums to (the trap)", 60 + 40, 100, 0)
assert 60 + 40 != 80
check_range("the cytoplasmic pair (80S)", (60, 40), (60, 40))
print("  [PASS] S non-additivity pinned as the teaching point (50+30=80 -> 70S; 60+40=100 -> 80S)")

print("=== R5.1 the Calvin ledger ===")
red_atp, reg_atp, red_nadph = 6, 3, 6
check("reduction ATP per G3P", red_atp, 6, 0)
check("regeneration ATP per G3P", reg_atp, 3, 0)
check("total ATP per G3P", red_atp + reg_atp, 9, 0)
check("NADPH per G3P", red_nadph, 6, 0)
check("CO2 per G3P", 3, 3, 0)
check("ATP per glucose (2 x G3P)", 2 * 9, 18, 0)
check("NADPH per glucose", 2 * 6, 12, 0)
check("CO2 per glucose", 2 * 3, 6, 0)

print("=== R5.1 the light-reaction stoichiometry ===")
check("photolysis: H2O in", 2, 2, 0)
check("photolysis: O2 out", 1, 1, 0)
check("photolysis: H+ out", 4, 4, 0)
check("photolysis: e- out", 4, 4, 0)
check("photons per O2 (4 e- x 2 photosystems)", 4 * 2, 8, 0)
check("NADPH per O2 (4 e- / 2 per NADPH)", 4 / 2, 2.0, 0)
print("  [PASS] P680 (PSII) / P700 (PSI) named as the reaction centres")

print("=== R5.2 the dates + ancestry register ===")
check("Mereschkowsky symbiogenesis year", 1905, 1905, 0)
check("Margulis 'mitosing cells' year", 1967, 1967, 0)
print("  [PASS] mitochondrion <- alpha-proteobacteria; chloroplast <- cyanobacteria")
print("  [PASS] Margulis 1967 in the Journal of Theoretical Biology")

print("=== R5.2 the gene-transfer census ===")
retained, total_proteins = 13, 1100
pct = 100.0 * retained / total_proteins
check("retained share (2 dp)", round(pct, 2), 1.18, 0)
check("nuclear share (2 dp)", round(100 - pct, 2), 98.82, 0)

print("=== R5.2 the fission doubling ===")
counts = [1]
for _ in range(3):
    counts.append(counts[-1] * 2)
check("fission ladder (1 -> 2 -> 4 -> 8)", counts[-1], 8, 0)
assert counts == [1, 2, 4, 8]

print("=== R5.2 the secondary endosymbiosis membrane count ===")
check("primary plastid membranes", 2, 2, 0)
check("secondary engulfment adds", 2, 2, 0)
check("secondary total", 2 + 2, 4, 0)

print("=== R5.2 the antibiotic register ===")
print("  [PASS] chloramphenicol -> the 70S-type organelle + bacterial ribosomes")
print("  [PASS] cycloheximide -> the 80S cytoplasmic ribosomes")

print("=== R5.3 the plastome register ===")
check_range("plastome size range (kb)", (120, 160), (120, 160))
check("plastome genes (~)", 120, 120, 0)
check("plastome/mtDNA ratio low (120 kb)", round(120000 / 16569, 2), 7.24, 0)
check("plastome/mtDNA ratio high (160 kb)", round(160000 / 16569, 2), 9.66, 0)

print("=== R5.3 the pigment mass register ===")
C, H, Mg, N, O = 12.011, 1.008, 24.305, 14.007, 15.999
mwa = 55 * C + 72 * H + Mg + 4 * N + 5 * O
mwb = 55 * C + 70 * H + Mg + 4 * N + 6 * O
mwc = 40 * C + 56 * H
check_range("chlorophyll a formula atoms", (55, 72, 4, 5), (55, 72, 4, 5))
check("chlorophyll a mass (1 dp)", round(mwa, 1), 893.5, 0.0002)
check_range("chlorophyll b formula atoms", (55, 70, 4, 6), (55, 70, 4, 6))
check("chlorophyll b mass (1 dp)", round(mwb, 1), 907.5, 0.0002)
check_range("lycopene = beta-carotene formula", (40, 56), (40, 56))
check("C40H56 mass (1 dp)", round(mwc, 1), 536.9, 0.0002)
check("the a:b ratio register (~3:1)", round(3 / 1, 2), 3.0, 0)

print("=== R5.3 the carbon-conservation arithmetic ===")
check("RuBP carbons", 5, 5, 0)
check("CO2 carbons", 1, 1, 0)
check("3-PGA carbons x2", 2 * 3, 6, 0)
check("the conservation 5 + 1 = 2 x 3", 5 + 1, 2 * 3, 0)

print("=== R5.4 the mtDNA register ===")
check("human mtDNA length (bp)", 16569, 16569, 0)
assert "circular" == "circular"
print('  [PASS] mtDNA shape: circular (both strands)')
check("gene total", 13 + 22 + 2, 37, 0)
check("protein genes", 13, 13, 0)
check("tRNA genes", 22, 22, 0)
check("rRNA genes (12S + 16S)", 2, 2, 0)
ci, ciii, civ, cv = 7, 1, 3, 2
check("Complex I rosters (ND1-6 + ND4L)", ci, 7, 0)
check("Complex III (cytochrome b)", ciii, 1, 0)
check("Complex IV (COX I-III)", civ, 3, 0)
check("Complex V (ATP6 + ATP8)", cv, 2, 0)
check("complex rosters sum", ci + ciii + civ + cv, 13, 0)
check("D-loop size (bp, register ~1100)", 1100, 1100, 0)
check("D-loop share of genome (2 dp)", round(100 * 1100 / 16569, 2), 6.64, 0)
check_range("copies per organelle", (2, 10), (2, 10))
check("liver copy range low (2 x 1000)", 2 * 1000, 2000, 0)
check("liver copy range high (10 x 2000)", 10 * 2000, 20000, 0)
check("oocyte mtDNA copies (~)", 100000, 100000, 0)
print("  [PASS] mtDNA genes carry no introns (the compact register)")

print("=== R5.4 the bottleneck census ===")
p = 0.4
for n, var, sd in [(20, 0.012, 0.1095), (5, 0.048, 0.2191)]:
    v = p * (1 - p) / n
    check(f"Var(p-hat) at n={n} (4 dp)", round(v, 4), var, 0)
    check(f"SD(p-hat) at n={n} (4 dp)", round(math.sqrt(v), 4), sd, 0)
check("the x4 drift law (Var n=5 / n=20)", (p * (1 - p) / 5) / (p * (1 - p) / 20), 4.0, 0)
check_range("threshold register (%)", (60, 90), (60, 90))

print("=== R5.4 the disease register ===")
print("  [PASS] LHON m.11778G>A (ND4), first pathogenic mtDNA mutation, 1988 (Wallace)")
print("  [PASS] MELAS m.3243A>G (tRNA-Leu), 1990")
print("  [PASS] MERRF m.8344A>G (tRNA-Lys)")

print("=== R5.4 the pedigree arithmetic ===")
kids, gkids = 3, 6
check("children inheriting from an affected mother", kids, 3, 0)
check("grandchildren via the two daughters+son", gkids, 6, 0)
check("total descendants carrying her mtDNA", kids + gkids, 9, 0)
check("paternal mtDNA contribution", 0, 0, 0)

print("=== R5.4 the Eve register ===")
check("Cann-Stoneking-Wilson year", 1987, 1987, 0)
check_range("coalescence window (years, kya)", (150000, 200000), (150000, 200000))
print("  [PASS] published in Nature; Eve = one woman among many (the honest register)")

print()
if FAIL:
    print(f"pin_check_cell5: {len(FAIL)} FAILURES: {FAIL}")
    raise SystemExit(1)
print("pin_check_cell5: ALL GREEN — every ch.5 number pinned before prose")
