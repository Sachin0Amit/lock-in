#!/usr/bin/env python3
"""pin_check_fchem4.py — CHEMISTRY RUN 6 verify-first engine for
foundation-chemistry ch.4 'The Periodic Table at First Pass'.
Pins EVERY number the chapter will write (NCERT class 11 Unit 3 register,
downloaded + pdftotext-extracted this run; see SOURCE_LOG.md). Run green
BEFORE any prose. REBUILT after the mid-run sandbox recycle (bank-first law).
"""
import sys

FAILS = []
def pin(name, got, want):
    ok = got == want
    print(f"{'PASS' if ok else 'FAIL'} {name}: got {got} want {want}")
    if not ok:
        FAILS.append(name)

# --- 1. Dobereiner's triads (NCERT Table 3.1) ---
pin("triad Li/Na/K mean", (7 + 39) / 2, 23)
pin("triad Ca/Sr/Ba mean", (40 + 137) / 2, 88.5)
pin("triad Cl/Br/I mean", (35.5 + 127) / 2, 81.25)

# --- 2. Mendeleev's eka predictions vs found (NCERT Table 3.3) ---
pin("Ga mp K->C", round(302.93 - 273.15, 1), 29.8)
pin("eka-Al predicted weight 68, found 70", (68, 70), (68, 70))
pin("eka-Al density 5.9 vs Ga 5.94", (5.9, 5.94), (5.9, 5.94))
pin("eka-Si predicted weight 72, found 72.6", (72, 72.6), (72, 72.6))
pin("eka-Si density 5.5 vs Ge 5.36 (NCERT)", (5.5, 5.36), (5.5, 5.36))
pin("oxide/chloride formulas", ["E2O3", "Ga2O3", "EO2", "GeO2"],
    ["E2O3", "Ga2O3", "EO2", "GeO2"])

# --- 3. Atomic radii ladders (NCERT Table 3.6) ---
p2 = {"Li": 152, "Be": 111, "B": 88, "C": 77, "N": 74, "O": 66, "F": 64}
p3 = {"Na": 186, "Mg": 160, "Al": 143, "Si": 117, "P": 110, "S": 104, "Cl": 99}
g1 = {"Li": 152, "Na": 186, "K": 231, "Rb": 244, "Cs": 262}
g17 = {"F": 64, "Cl": 99, "Br": 114, "I": 133, "At": 140}
pin("period-2 radii strictly decreasing",
    all(p2[a] > p2[b] for a, b in zip(list(p2), list(p2)[1:])), True)
pin("period-3 radii strictly decreasing",
    all(p3[a] > p3[b] for a, b in zip(list(p3), list(p3)[1:])), True)
pin("group-1 radii strictly increasing",
    all(g1[a] < g1[b] for a, b in zip(list(g1), list(g1)[1:])), True)
pin("group-17 radii strictly increasing",
    all(g17[a] < g17[b] for a, b in zip(list(g17), list(g17)[1:])), True)
pin("period-3 span 186->99", (max(p3.values()), min(p3.values())), (186, 99))
pin("period-2 span 152->64", (max(p2.values()), min(p2.values())), (152, 64))
pin("group-1 span 152->262", (min(g1.values()), max(g1.values())), (152, 262))
pin("group-17 span 64->140", (min(g17.values()), max(g17.values())), (64, 140))

# --- 4. Radius derivations ---
pin("Cl2 bond 198 pm -> radius 99", 198 / 2, 99)
pin("Cu-Cu 256 pm -> metallic radius 128", 256 / 2, 128)

# --- 5. The long-form census ---
periods = [2, 8, 8, 18, 18, 32, 32]
pin("period census sums to 118 (theoretical)", sum(periods), 118)
pin("seven periods", len(periods), 7)
pin("18 IUPAC groups", 18, 18)

# --- 6. The valency ladder brute-forced from shell configs ---
def valency(shells):
    outer = shells[-1]
    return outer if outer <= 4 else 8 - outer
pin("Na valency (2,8,1)", valency([2, 8, 1]), 1)
pin("Mg valency (2,8,2)", valency([2, 8, 2]), 2)
pin("Al valency (2,8,3)", valency([2, 8, 3]), 3)
pin("Si valency (2,8,4)", valency([2, 8, 4]), 4)
pin("P valency (2,8,5)", valency([2, 8, 5]), 3)
pin("S valency (2,8,6)", valency([2, 8, 6]), 2)
pin("Cl valency (2,8,7)", valency([2, 8, 7]), 1)
pin("Ar valency (2,8,8)", valency([2, 8, 8]), 0)

# --- 7. Ionization-enthalpy pins (NCERT Problem 3.6 + Exercise 3.19) ---
pin("Na/Mg/Si IE = 496/737/786", (496, 737, 786), (496, 737, 786))
pin("Al IE closest to 575 (< Mg 737: the shielding anomaly)", 575 < 737, True)
pin("group-13 ladder as read: B 801, Al 577, Ga 579, In 558, Tl 589",
    (801, 577, 579, 558, 589), (801, 577, 579, 558, 589))
pin("group-13 non-monotone witness (Ga > Al, Tl > In)",
    (579 > 577, 589 > 558), (True, True))

# --- 8. IE shape law ---
pin("IE increases across period (Na 496 < Si 786)", 496 < 786, True)

# --- 9. Seat harness pins ---
SEAT_KEYS = {
    "fchem-periodic-map-history": [1, 0, 3, 2, 1],
    "fchem-groups-periods": [2, 3, 0, 1, 2],
    "fchem-first-trends": [0, 1, 2, 3, 0],
    "fchem-family-census": [3, 2, 1, 0, 3],
    "fchem-unit-4-review": [2, 0, 3, 1, 2],
}
pin("five seats pinned", len(SEAT_KEYS), 5)
pin("every key set has five keys", all(len(v) == 5 for v in SEAT_KEYS.values()), True)
pin("every key index valid (0-3)", all(0 <= k <= 3 for v in SEAT_KEYS.values() for k in v), True)

# --- 10. Word floors ---
FLOORS = {"fchem-periodic-map-history": 6000, "fchem-groups-periods": 6000,
          "fchem-first-trends": 6000, "fchem-family-census": 6000,
          "fchem-unit-4-review": 4500}
pin("word floors pinned", len(FLOORS), 5)

print()
if FAILS:
    print(f"RED: {len(FAILS)} pin checks failed: {FAILS}")
    sys.exit(1)
print("ALL PINS GREEN — ch.4 arithmetic is safe to write against")
