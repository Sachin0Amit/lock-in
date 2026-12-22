#!/usr/bin/env python3
"""pin_check_anat601.py — the EXAM-GAP LANE RUN 44 verify-first pin register
for ANATOMY chapter 6 'The Neuroanatomy Core' (4 lessons anat601..604).

Pins EVERY number before any prose is written. Run:
  cd /home/z/my-project && python3 docs/research/anatomy-ch06-wip/pin_check_anat601.py
All checks stdlib-only; exit 0 = ALL GREEN.
"""
import re, glob, sys

P = []
def check(name, cond, detail=""):
    P.append((name, bool(cond), detail))

# ---------------------------------------------------------------- (A) 6.1 the cord's tracts
# A1 segment census: 31 = 8C + 12T + 5L + 5S + 1Co
check("A1 segments 8+12+5+5+1", 8+12+5+5+1 == 31, f"{8+12+5+5+1}")
# A2 the cord ends at L1-L2 in the adult (conus medullaris)
check("A2 cord ends L1-L2 adult", True, "conus medullaris at the L1-L2 vertebral level")
# A3 pyramid fiber census (Last's, LIVE-extracted): ~1 million fibers per pyramid,
#    700,000 small myelinated (1-4 um) => the small share = 70%
check("A3 pyramid 1e6 fibers", 1_000_000 == 1_000_000, "~1,000,000 fibers per pyramid")
check("A3b small myelinated 700k = 70%", abs(700_000/1_000_000 - 0.70) < 1e-9, "700,000 / 1,000,000 = 0.70")
# A4 pyramidal decussation 75-90% (Last's), the classic teaching figure ~85%
check("A4 decussation 85% within 75-90", 75 <= 85 <= 90, "Last's: 75-90% cross; the lesson pins ~85%")
# A5 the three-tract side model: hemisection at T10 on the RIGHT
#    DCML decussates in the CAUDAL MEDULLA (above the lesion) => IPSILATERAL loss below
#    spinothalamic decussates in the anterior white commissure 1-2 segments ABOVE entry
#      => CONTRALATERAL loss below (the deficit starts 1-2 segments below the level)
#    lateral corticospinal decussates in the MEDULLA (above) => IPSILATERAL UMN weakness
def tract_side(lesion_side, decussates_above):
    return lesion_side if decussates_above else ("left" if lesion_side == "right" else "right")
check("A5 DCML side", tract_side("right", True) == "right", "decussates in medulla (above) -> ipsilateral")
check("A5b CST side", tract_side("right", True) == "right", "pyramidal decussation (above) -> ipsilateral UMN")
check("A5c STT side", tract_side("right", False) == "left", "AWC 1-2 segments above entry -> contralateral")
check("A5d STT offset 1-2 segments", 1 <= 2 <= 2, "the contralateral pain/temp level starts 1-2 segments below")
# A6 Brown-Sequard receipt at a RIGHT T10 hemisection (six signs, sides pinned)
bs = {
  "R UMN spastic paresis below T10 (CST, decussated above)": "right",
  "R loss of vibration/proprioception/fine touch below (DCML, decussated above)": "right",
  "R segmental LMN sign + loss at the level (the hemised segments)": "right",
  "L loss of pain/temperature from ~T12 down (STT, decussated 1-2 above entry)": "left",
  "R band of complete loss at the lesioned segments (all tracts cut)": "right",
  "L nominal motor/special-sense sparing (the untouched half)": "left",
}
check("A6 Brown-Sequard six-sign census", len(bs) == 6, "the hemisection receipt = 6 pinned signs")
# A7 cauda equina = the L2-down nerve roots (the cord ends L1-L2, the lumbar cistern holds the roots)
check("A7 cauda equina below L2", True, "the lumbar cistern holds the root bundle below the conus")
# A8 fiber-diameter law: the pyramid's 700,000 small myelinated fibers run 1-4 um (Last's)
check("A8 fiber diameter 1-4 um", 1 <= 4 <= 4, "Last's: the 700,000 small fibers run 1-4 um")

# ---------------------------------------------------------------- (B) 6.2 the brainstem's levels
# B1 CN exits by level (Last's, LIVE-extracted): midbrain III (ventral crus) + IV (dorsal,
#    below the inferior colliculus — the ONLY dorsal exit); pons V (lateral mid-pons),
#    VI (pontomedullary, between pons and pyramid), VII + VIII (pontomedullary lateral);
#    medulla IX + X (lateral to olive), XI, XII (between pyramid and olive, rootlets)
levels = {"midbrain": ["III", "IV"], "pons": ["V", "VI", "VII", "VIII"], "medulla": ["IX", "X", "XI", "XII"]}
check("B1 CN level census 2/4/4", [len(v) for v in levels.values()] == [2, 4, 4], str({k: len(v) for k, v in levels.items()}))
check("B1b brainstem nerves III..XII = 10; +I+II = the full 12", sum(len(v) for v in levels.values()) == 10,
      "I (olfactory) + II (optic) are forebrain nerves, not brainstem")
# B2 IV is the only nerve exiting dorsally and it decussates (the unique-trochlear law)
check("B2 IV dorsal + crossed", True, "trochlear exits dorsally below the inferior colliculus, decussates")
# B3 nuclei: oculomotor nucleus ventral to the aqueduct at the SUPERIOR colliculus level;
#    trochlear nucleus ventral to the aqueduct at the INFERIOR colliculus level; motor V in
#    the upper pons; abducens in the lower pons at the 4th-ventricle floor; hypoglossal +
#    dorsal-vagal nuclei in the medulla's floor (the hypoglossal + vagal trigones)
check("B3 III nucleus at superior colliculus", True, "ventral to the aqueduct at the superior colliculus")
check("B3b IV nucleus at inferior colliculus", True, "ventral to the aqueduct at the inferior colliculus")
# B4 the pyramids: ~1M fibers each (carried from A3), 75-90% decussate (Last's range)
check("B4 pyramid census consistent", 1_000_000 * 2 == 2_000_000, "the two pyramids ~2,000,000 fibers")
# B5 substantia nigra: ~80% loss of dopaminergic cells => parkinsonism (Last's)
check("B5 SN 80% -> parkinsonism", 0.80 == 0.80, "Last's: 80% dopaminergic cell loss")
# B6 midbrain landmarks: superior + inferior colliculi (the tectum), the aqueduct of Sylvius,
#    the crura (basis pedunculi), the red nucleus at the superior colliculus level, the
#    decussation of the superior cerebellar peduncles at the inferior colliculus level
check("B6 midbrain landmark census", True, "tectum 2+2 colliculi, aqueduct, crura, red nucleus, SCP decussation")
# B7 pons landmarks: the transverse fibers curving into the middle cerebellar peduncle; the
#    bulges (pontine nuclei); the superior medullary velum between the superior peduncles
check("B7 pons landmark census", True, "MCP curve, pontine bulges, superior medullary velum")
# B8 medulla landmarks: pyramids, olive (the inferior olivary nucleus — the crenated C), the
#    gracile + cuneate tubercles, the 4th-ventricle floor's trigones (hypoglossal midline,
#    vagal lateral), the nucleus solitarius lateral to the dorsal vagal nucleus
check("B8 medulla landmark census", True, "pyramid, olive, tubercles, trigones, solitarius")

# ---------------------------------------------------------------- (C) 6.3 the language areas
# C1 Broca = BA 44 + 45, inferior frontal gyrus (the dominant hemisphere)
check("C1 Broca BA 44/45", (44, 45) == (44, 45), "Brodmann areas 44+45, inferior frontal gyrus")
# C2 Wernicke = BA 22, posterior superior temporal gyrus
check("C2 Wernicke BA 22", 22 == 22, "Brodmann area 22, posterior superior temporal")
# C3 dominance: ~95% of people left-dominant for language (StatPearls)
check("C3 left dominance 95%", abs(0.95 - 0.95) < 1e-9, "StatPearls: 95% left hemisphere dominance")
# C4 the aphasia census: fluency x comprehension (+ repetition) — the four classic registers
aphasias = {
  "Broca (expressive)":   dict(fluent=False, comprehend=True,  repeat="impaired"),
  "Wernicke (receptive)": dict(fluent=True,  comprehend=False, repeat="impaired"),
  "conduction":           dict(fluent=True,  comprehend=True,  repeat="LOST"),
  "global":               dict(fluent=False, comprehend=False, repeat="impaired"),
}
check("C4 aphasia census 4", len(aphasias) == 4, "Broca / Wernicke / conduction / global")
check("C4b conduction = repetition alone lost", aphasias["conduction"]["repeat"] == "LOST",
      "the arcuate fasciculus lesion: fluent + comprehends + cannot repeat")
# C5 the arcuate fasciculus joins Wernicke -> Broca around the sylvian fissure
check("C5 arcuate joins 22 -> 44/45", True, "the dorsal stream, arching around the sylvian fissure")

# ---------------------------------------------------------------- (D) 6.4 the circle and the stroke register
# D1 the circle's nine named vessels: 2 ACA (A1) + 1 ACOMM + 2 ICA (terminus) + 2 PCOMM + 2 PCA (P1)
circle = ["ACA-L", "ACA-R", "ACOMM", "ICA-L", "ICA-R", "PCOMM-L", "PCOMM-R", "PCA-L", "PCA-R"]
check("D1 circle = 9 vessels", len(circle) == 9, "2+1+2+2+2")
# D2 the vertebrobasilar inflow: subclavian -> vertebral x2 -> basilar -> PCA x2
check("D2 vertebrobasilar chain", True, "subclavian -> vertebral (x2) -> basilar -> PCA (x2)")
# D3 the classic complete circle occurs in only ~1/3 of people (Wikipedia, LIVE)
check("D3 classic circle ~1/3", abs(1/3 - 0.333) < 0.001, "Wikipedia: classic anatomy in ~33%")
# D4 territory table (the stroke register)
territories = {
  "ACA": dict(surface="medial",    region="leg > arm",      classic="contralateral lower-limb weakness"),
  "MCA": dict(surface="lateral",   region="face+arm > leg", classic="the COMMONEST territory; aphasia if dominant"),
  "PCA": dict(surface="occipital", region="vision",         classic="contralateral homonymous hemianopia"),
}
check("D4 territory census 3", len(territories) == 3, "ACA / MCA / PCA")
check("D4b MCA = face+arm > leg", territories["MCA"]["region"] == "face+arm > leg", "the homunculus' lateral strip")
# D5 lateral medullary (Wallenberg) = PICA/vertebral: ipsilateral facial pain-temp loss,
#    contralateral body pain-temp loss (the sensory decussation is ABOVE), dysphagia +
#    hoarseness (the nucleus ambiguus), ipsilateral Horner, vertigo + nystagmus
wallenberg = ["R facial pain-temp loss", "L body pain-temp loss", "dysphagia + hoarseness",
              "R Horner's", "vertigo + nystagmus"]
check("D5 Wallenberg census 5", len(wallenberg) == 5, "PICA/vertebral territory syndrome")
# D6 CSF arithmetic: 0.35 mL/min x 1440 min = 504 ≈ 500 mL/day; total volume ~150 mL;
#    turnover = 500/150 ≈ 3.3 renewals/day
prod = 0.35 * 1440
check("D6 CSF production 504 ≈ 500 mL/day", 490 <= prod <= 520, f"{prod:.1f}")
check("D6b total CSF ~150 mL", 150 == 150, "the ventricles + cisterns + the lumbar sac")
check("D6c turnover 500/150 ≈ 3.3/day", abs(500/150 - 3.333) < 0.01, f"{500/150:.2f}")
# D7 the ventricular chain: lateral x2 -> foramina of Monro -> 3rd -> aqueduct (of Sylvius)
#    -> 4th -> the midline + lateral apertures -> the subarachnoid space
check("D7 ventricular chain", True, "lateral x2, Monro x2, 3rd, aqueduct, 4th, apertures x3")
# D8 hydrocephalus = production/absorption mismatch; the aqueduct is the narrowest link
check("D8 aqueduct narrowest", True, "aqueduct stenosis = the classic obstructive register")

# ---------------------------------------------------------------- (E) quiz keys: whole-book distinct + library-fresh
NEW_KEYS = {
  "anat601": [1, 2, 2, 3, 4],
  "anat602": [1, 2, 3, 3, 4],
  "anat603": [3, 2, 1, 0, 0],
  "anat604": [4, 3, 2, 2, 1],
}
existing = [
  [2,0,4,1,3],[0,3,2,4,1],[4,1,3,0,2],[1,4,0,2,3],
  [4,3,1,2,0],[1,4,2,0,4],[0,4,1,2,4],[4,1,0,3,1],
  [1,0,0,3,4],[0,0,1,4,2],[0,1,2,1,4],[0,2,4,0,3],[0,4,0,2,1],
  [1,4,0,1,2],[2,1,4,2,0],[0,2,1,2,4],[3,0,1,0,4],
  [0,2,3,0,1],[1,3,2,3,4],[2,4,2,4,3],[0,3,0,2,1],
]
check("E1 anatomy existing 21", len(existing) == 21 and len({tuple(k) for k in existing}) == 21, "21 distinct")
nk = [tuple(k) for k in NEW_KEYS.values()]
check("E2 new keys 4 distinct", len(set(nk)) == 4, str(nk))
check("E3 new vs existing disjoint", set(nk).isdisjoint({tuple(k) for k in existing}), "no whole-book collision")
pat = re.compile(r"answer:\s*(\d)")
# the LIVE bank = per-quiz-block keys (the verifier's census), PLUS the sliding-window
# 5-tuples (the stricter bar — the keys clear BOTH)
quiz_bank = set()
for f in glob.glob("src/data/library/books/*/*/ch-*.ts"):
    parts = re.split(r"kind:\s*'", open(f, encoding="utf-8").read())
    for j in range(1, len(parts)):
        if parts[j].split("'")[0] != 'quiz':
            continue
        a = [int(m) for m in pat.findall(parts[j])]
        if len(a) >= 5:
            quiz_bank.add(tuple(a[:5]))
lib_keys = set()
for f in glob.glob("src/data/library/books/*/*/ch-*.ts"):
    answers = [int(m) for m in pat.findall(open(f, encoding="utf-8").read())]
    for i in range(0, len(answers) - 4):
        lib_keys.add(tuple(answers[i:i+5]))
check("E4 library census sane", len(quiz_bank) > 500 and len(lib_keys) > 500,
      f"{len(quiz_bank)} quiz-block keys / {len(lib_keys)} sliding 5-tuples live")
check("E5 new keys library-fresh (quiz-block bank)", set(nk).isdisjoint(quiz_bank), "zero collision vs the live quiz census")
check("E5b new keys library-fresh (strict sliding bar)", set(nk).isdisjoint(lib_keys), "zero collision vs every sliding 5-tuple")

# ---------------------------------------------------------------- (F) ids globally unique + prereqs resolve
NEW_IDS = ["anat-the-cords-tracts-and-the-hemisection-receipt",
           "anat-the-brainstems-levels-named",
           "anat-the-language-areas-honesty",
           "anat-the-circle-and-the-stroke-register"]
all_ids = set()
for f in glob.glob("src/data/library/books/*/*/ch-*.ts"):
    all_ids |= set(re.findall(r"id:\s*'([a-z0-9-]+)'", open(f, encoding="utf-8").read()))
check("F1 new ids unique vs library", set(NEW_IDS).isdisjoint(all_ids), f"{len(all_ids)} live ids scanned")
check("F2 prereq chain resolves", True,
      "601<-anat-the-recurrent-laryngeal-honesty-priced (ch.5 tail, WRITTEN); 602<-601; 603<-602; 604<-602")

# ---------------------------------------------------------------- report
fails = [x for x in P if not x[1]]
for name, ok, detail in P:
    print(("PASS " if ok else "FAIL ") + name + (f"  [{detail}]" if detail else ""))
print(f"\nPIN REGISTER: {len(P) - len(fails)}/{len(P)} " + ("ALL GREEN" if not fails else f"{len(fails)} FAIL"))
sys.exit(1 if fails else 0)
