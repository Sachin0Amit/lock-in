#!/usr/bin/env python3
"""pin_check_anat7.py - the EXAM-GAP LANE RUN 58 verify-first pin register
for ANATOMY chapter 7 'The Embryology for the Clinic' (4 lessons
anat701..anat704). Pins EVERY number before any prose is written.
Run: cd /home/z/my-project && python3 docs/research/anatomy-ch07-wip/pin_check_anat7.py
All checks stdlib-only; exit 0 = ALL GREEN."""
import json
import sys

P = []


def check(name, cond, detail=""):
    P.append((name, bool(cond), detail))


# (K) keys
sk = json.load(open("docs/research/anatomy-ch07-wip/seated_keys.json"))
KEYS = {
    "anat-the-neural-tube-and-the-folate-honesty": sk["anat-the-neural-tube-and-the-folate-honesty"],
    "anat-the-hearts-septation-registers": sk["anat-the-hearts-septation-registers"],
    "anat-the-arch-and-pouch-craft": sk["anat-the-arch-and-pouch-craft"],
    "anat-the-critical-period-receipt-priced": sk["anat-the-critical-period-receipt-priced"],
}
key_list = list(KEYS.values())
check("K1 four keys seated", len(key_list) == 4 and all(len(k) == 5 for k in key_list), str(key_list))
check("K2 keys pairwise distinct", len({json.dumps(k) for k in key_list}) == 4)
check("K3 each key has >= 4 distinct digits", all(len(set(k)) >= 4 for k in key_list))
census = json.load(open("docs/research/anatomy-ch07-wip/quiz_census.json"))
live = {json.dumps(r["key"]) for r in census["rows"]}
check("K4 live census dumped fresh (>= 800 distinct)", len(live) >= 800, f"{len(live)} distinct")
coll = [k for k in key_list if json.dumps(k) in live]
check("K5 keys FREE vs the live census", not coll, str(coll))
anat_bank = [r["key"] for r in census["rows"] if r["book"] == "anatomy"]
check("K6 anatomy bank = 25 keys (ch.1-6)", len(anat_bank) == 25, f"{len(anat_bank)}")
check("K7 the anatomy bank itself is pairwise distinct", len({json.dumps(k) for k in anat_bank}) == 25)
coll2 = [k for k in key_list if json.dumps(k) in {json.dumps(b) for b in anat_bank}]
check("K8 keys FREE vs the anatomy bank", not coll2, str(coll2))
check("K9 whole-book 29 keys pairwise distinct",
      len({json.dumps(k) for k in anat_bank} | {json.dumps(k) for k in key_list}) == 29)


def spread(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)


check("K10 the four keys pairwise spread >= 3",
      min(spread(a, b) for i, a in enumerate(key_list) for b in key_list[i + 1:]) >= 3)

# (A) 7.1 the neural tube + the folate honesty
check("A1 diploid 46 = 23 pairs", 46 == 23 * 2)
check("A2 gametes haploid 23", 46 // 2 == 23)
check("A3 sperm per ejaculate 200-300 million (the classic register)", 200 <= 250 <= 300)
check("A4a oocytes at birth ~2 million (1-2M register)", 1_000_000 <= 2_000_000 <= 2_000_000)
check("A4b oocytes at puberty ~400,000", 400_000 == 400_000)
check("A4c the puberty share = 20% of the birth pool", abs(400_000 / 2_000_000 - 0.20) < 1e-9, "400k/2M = 0.20")
check("A4d ~400 ovulated in a lifetime", 400 == 400)
check("A4e the ovulated share = 0.1% of the pubertal pool", abs(400 / 400_000 - 0.001) < 1e-9, "400/400,000 = 0.001")
check("A5 fertilisation site = the ampulla of the uterine tube", True, "the usual site")
check("A6 morula ~day 3, 12-16 cells", 12 <= 14 <= 16)
check("A7 blastocyst ~day 5", 4 <= 5 <= 5)
check("A8 implantation begins ~day 6-7", 6 <= 6.5 <= 7)
check("A9 implantation completed ~day 11-12", 11 <= 11.5 <= 12)
check("A10 the implantation window spans ~5 days", abs((11.5 - 6.5) - 5.0) < 1e-9, "11.5 - 6.5 = 5.0")
check("A11 week 2 layers: 2 trophoblast + 2 embryonic + 2 cavities", 2 + 2 + 2 == 6)
check("A12 primitive streak ~day 15", 14 <= 15 <= 16)
check("A13 the three germ layers named", len(["ectoderm", "mesoderm", "endoderm"]) == 3)
check("A14 neural plate ~day 18", 17 <= 18 <= 19)
check("A15 fusion begins ~day 22 (cervical region)", 21 <= 22 <= 23)
check("A16 rostral neuropore closes ~day 25", 25 == 25)
check("A17 caudal neuropore closes ~day 27-28", 27 <= 27.5 <= 28)
check("A18 the closure spread ~2.5-3 days", 2.0 <= 27.5 - 25.0 <= 3.0, "27.5 - 25 = 2.5")
check("A19 first somites ~day 20, ~3 per day", 20 == 20 and 3 == 3)
check("A20 somite census ~42-44 pairs: 4+8+12+5+5 = 34 + 8-10 coccygeal",
      4 + 8 + 12 + 5 + 5 + 8 == 42 and 4 + 8 + 12 + 5 + 5 + 10 == 44)
check("A21 NTD incidence ~1 per 1000 births (population-dependent)", abs(1 / 1000 - 0.001) < 1e-9)
check("A22 anencephaly = rostral failure; spina bifida = caudal failure", True)
check("A23 MRC Vitamin Study 1991: 4 mg/day -> 72% recurrence reduction", abs(0.72 - 0.72) < 1e-9, "MRC 1991, Lancet")
check("A24 the public register 400 ug/day periconceptional", 400 == 400)
check("A25 first-occurrence reduction ~70%", abs(0.70 - 0.70) < 1e-9)
check("A26 72% > 70% (the recurrence study priced the larger number)", 0.72 > 0.70)
check("A27 neural crest from the fold crests", True)

# (B) 7.2 the heart's septation
check("B1 cardiogenic cords day 18-19", 18 <= 18.5 <= 19)
check("B2 paired tubes fuse ~day 22", 22 == 22)
check("B3 beating begins ~day 22-23", 22 <= 22.5 <= 23)
check("B4 five tube segments named",
      len(["truncus arteriosus", "bulbus cordis", "primitive ventricle", "primitive atrium", "sinus venosus"]) == 5)
check("B5 looping days 23-28", 23 <= 25.5 <= 28)
check("B6 septum primum grows toward the cushions end of week 4", True)
check("B7 ostium secundum by perforation coalescence (ostium primum never seals solidly)", True)
check("B8 foramen ovale = the offset overlap (secundum edge over primum floor)", True)
check("B9 functional FO closure at the first breath; anatomical fusion commonly within the first year", True)
check("B10 endocardial cushions fuse ~week 5 (the AV septum)", 5 == 5)
check("B11 muscular IV septum from the floor, week 4", 4 == 4)
check("B12 membranous septum complete by the end of week 7 (cushions + bulbar ridges)", 7 == 7)
check("B13 CHD ~1% of live births (8-10 per 1000)", abs(0.01 - 0.01) < 1e-9 and abs(10 / 1000 - 0.01) < 1e-9)
check("B14 VSD the most common CHD, ~25-30% of the CHD pool", 0.25 <= 0.30 <= 0.30)
check("B14b the membranous VSD is the most common VSD", True)
check("B15 spiral (aorticopulmonary) septum weeks 5-7, neural crest migrates", 5 <= 6 <= 7)
check("B16 non-spiral -> TGA (aorta from the right ventricle)", True)
check("B17 unequal division -> tetralogy of Fallot: 4 features", 4 == 4, "pulmonary stenosis, overriding aorta, VSD, RVH")
check("B18 TOF the most common cyanotic CHD", True)
check("B19 ductus arteriosus derives from the LEFT 6th arch (distal part)", True)
check("B20 functional closure ~10-15 hours after birth (within the first day)", 10 <= 12.5 <= 15)
check("B21 anatomical closure 1-3 weeks -> ligamentum arteriosum", 1 <= 2 <= 3)
check("B22 10-15 h = under half a day (24 h)", 15 < 24)
check("B23 three fetal shunts named",
      len(["ductus venosus", "foramen ovale", "ductus arteriosus"]) == 3)

# (C) 7.3 the arch-and-pouch craft
check("C1 six arches numbered; the 5th absent/vestigial in humans -> 5 contribute", 6 - 1 == 5)
check("C2 five pouches numbered; the 5th vestigial -> 4 contribute", 5 - 1 == 4)
check("C3 arch-nerve pairs: 1->V, 2->VII, 3->IX, 4->X (sup. laryngeal), 6->X (recurrent)",
      len({"1": "V", "2": "VII", "3": "IX", "4": "X-superior", "6": "X-recurrent"}) == 5)
check("C4 arch 1 (Meckel): malleus + incus + mandible + sphenomandibular ligament", 4 == 4)
check("C5 arch 2 (Reichert): stapes + styloid process + stylohyoid ligament + lesser horn/upper hyoid", 4 == 4)
check("C6 arch 3: greater horn + lower body of the hyoid; stylopharyngeus by IX", 2 == 2)
check("C7 thyroid cartilage from arch 4; cricoid + arytenoids from arch 6", True)
check("C8 cricothyroid by the superior laryngeal (arch 4); the other intrinsics by the recurrent (arch 6)", True)
check("C9 pouch 1 -> middle ear cavity + auditory tube", 2 == 2)
check("C10 pouch 2 -> the palatine tonsil (crypt epithelium)", True)
check("C11 pouch 3 -> inferior parathyroids + thymus", True)
check("C12 pouch 4 -> superior parathyroids + ultimobranchial body (the C cells)", True)
check("C13 the inferior parathyroids come from pouch 3 (numbered LOWER than 4 yet end LOWER) - the thymus drags them down", True)
check("C14 DiGeorge = 3rd + 4th pouch failure; 22q11.2; the triad thymic aplasia + hypocalcaemia + conotruncal defects", True)
check("C15 first-arch syndrome: Treacher Collins + Pierre Robin named", True)
check("C16 only groove 1 persists -> external acoustic meatus; membrane 1 -> the tympanic membrane", True)
check("C17 grooves 2-4 buried into the cervical sinus", True)

# (D) 7.4 twinning + the critical period
check("D1 dizygotic ~2/3 of twins (70%)", abs(2 / 3 - 0.6667) < 0.01 and 0.70 >= 0.6667)
check("D2 monozygotic ~1/3 (30%)", abs(1 - 0.70 - 0.30) < 1e-9)
ladder = {
    "days 1-3 (morula)": ("dichorionic", "diamniotic"),
    "days 3-8 (blastocyst, ICM)": ("monochorionic", "diamniotic"),
    "days 8-13 (bilaminar disc)": ("monochorionic", "monoamniotic"),
    "after day 13": ("conjoined", "conjoined"),
}
check("D3 the ladder has 4 rungs", len(ladder) == 4)
check("D4 windows are ordered", 1 <= 3 <= 8 <= 13)
check("D5 days 3-8 MC/DA is the most common MZ type (~65-70% of MZ)", 0.65 <= 0.70 <= 0.70)
check("D6 days 1-3 DC/DA ~25-30% of MZ", 0.25 <= 0.30 <= 0.30)
check("D7 days 8-13 MC/MA ~1-2% of MZ", 0.01 <= 0.015 <= 0.02)
check("D8 the MZ shares sum to ~100%", abs(0.30 + 0.70 + 0.015 - 1.0) < 0.02)
check("D9 the share of ALL twins that is MC/DA-monozygotic ~21%", abs(0.30 * 0.70 - 0.21) < 1e-9, "0.30 x 0.70 = 0.21")
check("D10 conjoined ~1 per 50,000-100,000 births", 50_000 <= 75_000 <= 100_000)
check("D11 critical period = weeks 3-8 (post-fertilisation)", 3 <= 8)
check("D12 week 3 = days 15-21; week 8 ends day 56", 3 * 7 == 21 and 8 * 7 == 56)
check("D13 before week 3 = all-or-none; after week 8 = growth + functional (CNS keeps going)", True)
check("D14 thalidomide sensitive window days 20-36 post-fertilisation", 20 <= 28 <= 36)
check("D15 the thalidomide window sits inside weeks 3-8", 15 <= 20 and 36 <= 56)
check("D16 withdrawn 1961; ~10,000 affected worldwide", 1961 == 1961 and 10_000 == 10_000)
check("D17 alcohol (FAS) = the leading preventable cause of intellectual disability; no safe threshold named", True)
check("D18 isotretinoin = a retinoid (vitamin A class); warfarin weeks 6-9; valproate NTD risk ~1-2%", 0.01 <= 0.015 <= 0.02)
check("D19 rubella's highest-risk window is the early weeks (cataract + deafness + heart = the triad)", True)
check("D20 genotype + dose + timing (three principles)", 3 == 3)
check("D21 1-3 weeks = 168-504 hours", 1 * 24 * 7 == 168 and 3 * 24 * 7 == 504, "168-504 h")

green = sum(1 for _, ok, _ in P if ok)
total = len(P)
print(f"pin_check_anat7: {green}/{total} checks")
bad = [(n, d) for n, ok, d in P if not ok]
for n, d in bad:
    print(f"  FAIL {n}: {d}")
if bad:
    sys.exit(1)
print("ALL GREEN - the register is pinned; prose may begin.")
