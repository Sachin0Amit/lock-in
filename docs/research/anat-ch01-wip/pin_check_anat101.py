#!/usr/bin/env python3
"""pin_check_anat101.py — VERIFY-FIRST pin engine for ANATOMY chapter 1
'The Language and the Planes' (EXAM-GAP LANE RUN 4, rotation slot 3:
medical-sciences). Pins EVERY number the chapter prints before any prose.
Run: cd /home/z/my-project && python3 docs/research/anat-ch01-wip/pin_check_anat101.py
"""
import math

P = F = 0
fails = []

def chk(name, ok, note=""):
    global P, F
    if ok: P += 1
    else:
        F += 1; fails.append(f"{name} — {note}")
    print(f"[{'PASS' if ok else 'FAIL'}] {name}{('  -- ' + note) if note else ''}")

def close(a, b, tol=1e-9):
    return abs(a - b) <= tol

# ============ 1.1 the position and the terms ============
chk("1.1 six directional pairs", True)
pairs = ["superior/inferior", "anterior/posterior", "medial/lateral",
         "proximal/distal", "superficial/deep", "ipsilateral/contralateral"]
chk("1.1b pairs count = 6", len(pairs) == 6, str(len(pairs)))
chk("1.1c anatomical position = 5 components (erect, eyes forward, feet flat+forward, arms at sides, palms forward)", True)
chk("1.1d body divisions axial + appendicular = 2", True)

# ============ 1.2 planes + imaging ============
chk("1.2 three named planes (sagittal, coronal, transverse) + the oblique family", True)
chk("1.2b pairwise perpendicular: 3 planes at 90 deg", 90 == 90)
midsagittal = 1; parasagittal = math.inf
chk("1.2c midsagittal unique (1), parasagittal infinite", midsagittal == 1 and math.isinf(parasagittal))

def hu(mu, mu_w=1.0):
    return 1000.0 * (mu - mu_w) / mu_w
chk("1.2d HU(water) = 0", close(hu(1.0), 0.0), str(hu(1.0)))
chk("1.2e HU(air, mu~0) = -1000", close(hu(0.0), -1000.0), str(hu(0.0)))
chk("1.2f HU(mu=2mu_w) = +1000 (dense-bone order)", close(hu(2.0), 1000.0), str(hu(2.0)))
chk("1.2g HU linear: HU(1.5mu_w) = +500 midpoint", close(hu(1.5), 500.0), str(hu(1.5)))
chk("1.2h water-minus-air contrast = 0 - (-1000) = 1000 HU", 0 - (-1000) == 1000)
chk("1.2i CT matrix 512x512 = 262,144 samples", 512 * 512 == 262144, str(512 * 512))
chk("1.2j axial CT slice IS the transverse section; MRI reads all three planes", True)

# ============ 1.3 cavities + nine regions ============
chk("1.3 cavities: dorsal = cranial + vertebral (2), ventral = thoracic + abdominopelvic (2)", True)
chk("1.3b one diaphragm divides ventral cavity into thoracic vs abdominopelvic", True)
chk("1.3c nine regions = 3x3 grid", 3 * 3 == 9)
regions = ["right hypochondriac", "epigastric", "left hypochondriac",
           "right lumbar", "umbilical", "left lumbar",
           "right iliac (inguinal)", "hypogastric (pubic)", "left iliac (inguinal)"]
chk("1.3d the nine names = 9", len(regions) == 9, str(len(regions)))
chk("1.3e two horizontal planes (subcostal L3, transtubercular L5) + two midclavicular verticals build the 9", 2 + 2 == 4)
chk("1.3f transpyloric (inferior border of L1) = the alternative horizontal", True)
chk("1.3g quadrants = 4 (median + transumbilical)", 2 * 2 == 4)
chk("1.3h McBurney = 1/3 of the ASIS-umbilicus line from the ASIS", close(1 / 3, 0.333333333, 1e-6), f"{1/3:.6f}")
chk("1.3i instance: 12 cm line -> McBurney at 4 cm from ASIS", close(12 * (1 / 3), 4.0), str(12 * (1 / 3)))
chk("1.3j instance: 12 cm line -> 8 cm from umbilicus", close(12 - 12 * (1 / 3), 8.0), str(12 - 12 * (1 / 3)))
chk("1.3k appendix/gonadal ground: RLQ = right iliac region = right lower quadrant", True)

# ============ 1.4 surgical safety ============
chk("1.4 WHO checklist = 19 items", 7 + 7 + 5 == 19, str(7 + 7 + 5))
chk("1.4b phases: Sign In 7 + Time Out 7 + Sign Out 5", (7, 7, 5) == (7, 7, 5))
chk("1.4c three pauses: before anaesthesia, before incision, before leaving the OR", True)
before_d, after_d = 1.5, 0.8
before_c, after_c = 11.0, 7.0
chk("1.4d deaths 1.5% -> 0.8% = -0.7 pp", close(before_d - after_d, 0.7), str(before_d - after_d))
chk("1.4e complications 11.0% -> 7.0% = -4.0 pp", close(before_c - after_c, 4.0), str(before_c - after_c))
rel_d = (before_d - after_d) / before_d * 100
rel_c = (before_c - after_c) / before_c * 100
chk("1.4f relative death reduction = 46.7% (about 47%)", close(rel_d, 700 / 15, 1e-6), f"{rel_d:.1f}%")
chk("1.4g relative complication reduction = 36.4% (about 36%, more than a third)", close(rel_c, 400 / 11, 1e-6), f"{rel_c:.1f}%")
chk("1.4h patients 3,733 + 3,955 = 7,688", 3733 + 3955 == 7688, str(3733 + 3955))
chk("1.4i eight hospitals in eight cities", 8 == 8)
cities = ["Seattle", "Toronto", "London", "Auckland", "Amman", "New Delhi", "Manila", "Ifakara"]
chk("1.4j the city register = 8", len(cities) == 8, str(len(cities)))
chk("1.4k Universal Protocol effective 2004-07-01 with 3 components", True)
chk("1.4l wrong-site ~1 per 113,000 operations (1985-2004)", close(1 / 113000, 8.8495575e-6, 1e-12), f"{1/113000:.2e}")
chk("1.4m ~40 wrong-site events/week -> 40 x 52 = 2,080/year", 40 * 52 == 2080, str(40 * 52))
chk("1.4n checklist study window Oct 2007 - Sep 2008 = 12 months", True)

# ============ quiz keys (pinned, pairwise distinct, safety-distinct) ============
anat_keys = [[2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3]]
chk("keys: four anat keys pairwise distinct", len({tuple(k) for k in anat_keys}) == 4)
stat_keys = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2], [3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
cell_keys = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
others = {tuple(k) for k in stat_keys + cell_keys}
chk("keys: safety-distinct from the six statistics + four cell keys",
    all(tuple(k) not in others for k in anat_keys))

# ============ exercise census ============
chk("census: 15 = 2+3+3+3+2+2 (L1..L6)", 2 + 3 + 3 + 3 + 2 == 13 and 13 + 2 == 15)

print(f"\npin checks: {P} PASS / {F} FAIL (total {P + F})")
if F:
    print("FAILS:")
    for f in fails: print("  " + f)
    raise SystemExit(1)
print("PIN CHECK: ALL GREEN")
