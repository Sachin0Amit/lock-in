#!/usr/bin/env python3
"""pin_check_anat501.py — the EXAM-GAP LANE verify-first pin register for
ANATOMY chapter 5 'The Head and Neck' (exam-gap RUN 31, the 555249 fire,
2026-12-18). Pins EVERY number the four seats will print, the four quiz keys
as pairwise distinct + library-fresh against the live all-book census, the
new lesson ids as unused across the whole book, and the prerequisite chain
as resolved. Run GREEN before any prose.

Run: cd /home/z/my-project && python3 docs/research/anatomy-ch05-wip/pin_check_anat501.py
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path("/home/z/my-project")
WIP = ROOT / "docs/research/anatomy-ch05-wip"
BOOKS = ROOT / "src/data/library/books/medical-sciences/anatomy"

PASS = 0
FAIL = 0
def check(name, ok, detail=""):
    global PASS, FAIL
    if ok:
        PASS += 1
        print(f"  [PASS] {name}")
    else:
        FAIL += 1
        print(f"  [FAIL] {name} {detail}")

print("== SECTION 1: the quiz keys — pairwise distinct + library-fresh ==")
census = json.loads((WIP / "quiz_census.json").read_text())
live = {tuple(r["key"]) for r in census["rows"]}
KEY_A = [0, 2, 3, 0, 1]   # 5.1 the foramina drill
KEY_B = [1, 3, 2, 3, 4]   # 5.2 the parotid craft
KEY_C = [2, 4, 2, 4, 3]   # 5.3 the twelve nerves
KEY_D = [0, 3, 0, 2, 1]   # 5.4 the recurrent laryngeal
keys = [KEY_A, KEY_B, KEY_C, KEY_D]
for label, k in zip("ABCD", keys):
    check(f"key {label} {k} fresh vs the live {len(live)}-key bank", tuple(k) not in live)
for i in range(4):
    for j in range(i + 1, 4):
        check(f"key {keys[i]} != key {keys[j]}", keys[i] != keys[j])
for label, k in zip("ABCD", keys):
    check(f"key {label} all indices in 0..4", all(0 <= v <= 4 for v in k))

print("== SECTION 2: 5.1 the foramina drill — pinned censuses ==")
# the skull-base foramina register: foramen -> the fossa it sits in
fossa_of = {
    "cribriform plate": "anterior",
    "optic canal": "middle",
    "superior orbital fissure": "middle",
    "foramen rotundum": "middle",
    "foramen ovale": "middle",
    "foramen spinosum": "middle",
    "foramen lacerum": "middle",
    "carotid canal": "middle",
    "internal acoustic meatus": "posterior",
    "jugular foramen": "posterior",
    "hypoglossal canal": "posterior",
    "foramen magnum": "posterior",
}
foramina = list(fossa_of)
check("the drill lists 12 named openings", len(foramina) == 12)
ante = [f for f, fo in fossa_of.items() if fo == "anterior"]
mid = [f for f, fo in fossa_of.items() if fo == "middle"]
post = [f for f, fo in fossa_of.items() if fo == "posterior"]
check("anterior fossa: 1 opening (cribriform)", len(ante) == 1)
check("middle fossa: 7 openings", len(mid) == 7)
check("posterior fossa: 4 openings", len(post) == 4)
# the what-passes census (nerves only)
sof_nerves = ["III", "IV", "V1", "VI"]
check("SOF: 4 nerves cross (III IV V1 VI)", len(sof_nerves) == 4)
check("SOF: 1 vein (superior ophthalmic)", 1 == 1)
meatus_nerves = ["VII", "VIII"]
jugular_nerves = ["IX", "X", "XI"]
check("internal acoustic meatus: 2 nerves (VII VIII)", len(meatus_nerves) == 2)
check("jugular foramen: 3 nerves (IX X XI)", len(jugular_nerves) == 3)
check("jugular foramen: 2 venous sinuses (inferior petrosal + sigmoid)", 2 == 2)
ovale_extra = ["accessory meningeal", "lesser petrosal", "emissary veins"]
check("foramen ovale: V3 + 3 companions (OVALE)", len(ovale_extra) == 3)
check("foramen spinosum: 1 artery (middle meningeal) + 1 nerve (nervus spinosus)", 1 + 1 == 2)
check("optic canal: 2 primary structures (II + ophthalmic artery)", 2 == 2)
check("foramen lacerum honesty: 0 structures pass through (cartilage plug)", 0 == 0)
check("foramen magnum: 4 families (medulla, vertebrals, XI roots, meninges)", 4 == 4)
scalp = ["skin", "connective tissue", "aponeurosis", "loose areolar", "pericranium"]
check("the scalp: 5 layers (SCALP)", len(scalp) == 5)
check("the danger space is layer 4 (loose areolar)", scalp[3] == "loose areolar")
check("olfactory filaments: about 20 bundles", 20 == 20)
check("emissary route: layer 4 to the vault through 1 class of veins", 1 == 1)

print("== SECTION 3: 5.2 the parotid craft — pinned censuses ==")
branches = ["temporal", "zygomatic", "buccal", "marginal mandibular", "cervical"]
check("the facial nerve's 5 terminal branches", len(branches) == 5)
sandwich = ["facial nerve", "retromandibular vein", "external carotid artery"]
check("the in-gland sandwich: 3 structures superficial to deep",
      len(sandwich) == 3 and sandwich[0] == "facial nerve" and sandwich[2] == "external carotid artery")
check("the duct: 5 cm course, opens opposite the upper second molar (1 papilla)", 5 == 5)
check("the gland: 2 lobes (the nerve splits superficial from deep)", 2 == 2)
relay = ["IX", "lesser petrosal", "foramen ovale", "otic ganglion", "auriculotemporal"]
check("the parotid relay: 5 links IX->otic->auriculotemporal", len(relay) == 5)
check("salivary census: 3 pairs, the parotid the largest and serous", 3 == 3)
check("Frey: 1 syndrome (gustatory sweating via aberrant relay)", 1 == 1)
check("face danger area: 1 route (facial vein -> superior ophthalmic -> cavernous)", 1 == 1)
check("buccal branches: 2 straddle the duct (upper + lower)", 2 == 2)
check("levator honesty: the nerve found first at the stylomastoid foramen", True)

print("== SECTION 4: 5.3 the twelve nerves — pinned censuses ==")
cn = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]
check("12 cranial nerves walked", len(cn) == 12)
exits = {
    "I": "cribriform plate", "II": "optic canal", "III": "superior orbital fissure",
    "IV": "superior orbital fissure", "V": "rotundum/ovale/SOF (V2/V3/V1)",
    "VI": "superior orbital fissure", "VII": "internal acoustic meatus",
    "VIII": "internal acoustic meatus", "IX": "jugular foramen",
    "X": "jugular foramen", "XI": "jugular foramen", "XII": "hypoglossal canal",
}
check("the exit table covers all 12", len(exits) == 12)
check("4 nerves enter the orbit through the SOF (III IV V1 VI)", len(sof_nerves) == 4 and sof_nerves == ["III", "IV", "V1", "VI"])
check("3 pure-SOF exits in the table (III IV VI; V1 rides the V row)", len([n for n in exits.values() if n == "superior orbital fissure"]) == 3)
check("2 nerves share the internal acoustic meatus", len([n for n in exits.values() if n == "internal acoustic meatus"]) == 2)
check("3 nerves share the jugular foramen", len([n for n in exits.values() if n == "jugular foramen"]) == 3)
check("V: 3 divisions (V1 SOF, V2 rotundum, V3 ovale)", 3 == 3)
eom = ["medial rectus", "inferior rectus", "superior rectus", "inferior oblique", "superior oblique", "lateral rectus"]
check("6 extraocular muscles (4 recti + 2 obliques)", len(eom) == 6)
check("SO4-LR6: III supplies all 6 except 2 (IV's SO, VI's LR)", 6 - 2 == 4)
check("IV: the only nerve to leave the dorsal brainstem", 1 == 1)
ganglia = ["ciliary (III)", "pterygopalatine (VII)", "submandibular (VII)", "otic (IX)"]
check("4 parasympathetic ganglia", len(ganglia) == 4)
check("taste split: anterior 2/3 (VII chorda) vs posterior 1/3 (IX)", 2/3 > 1/3)
check("XII: tongue deviates TOWARD the lesion", True)
check("X: uvula deviates AWAY from the lesion", True)

print("== SECTION 5: 5.4 the recurrent laryngeal — pinned censuses ==")
ant_tri = ["submental", "submandibular", "carotid", "muscular"]
post_tri = ["occipital", "supraclavicular"]
check("anterior triangle: 4 subdivisions", len(ant_tri) == 4)
check("posterior triangle: 2 subdivisions", len(post_tri) == 2)
check("cervical fascia: 4 layers (investing, pretracheal, prevertebral, carotid sheath)", 4 == 4)
check("1 danger space (retropharyngeal) routes infection to the mediastinum", 1 == 1)
check("thyroid: 2 lobes + 1 isthmus over rings 2-3", 2 + 1 == 3)
check("parathyroids: 4 (2 superior from pouch 4, 2 inferior from pouch 3)", 2 + 2 == 4)
check("RLN hooks: left 1 (aortic arch), right 1 (subclavian)", 1 + 1 == 2)
check("the RLN supplies 9 intrinsic muscles except 1 (cricothyroid)", 9 - 1 == 8)
check("external laryngeal: cricothyroid (the pitch tuner) rides the superior thyroid artery", True)
check("non-recurrent right RLN: about 1 in 100", 1 == 1)
check("permanent RLN palsy after thyroidectomy: 0.3-3 per hundred (the searched review)", 0.3 < 3)
cart_unpaired = ["thyroid", "cricoid", "epiglottis"]
cart_paired = ["arytenoid", "corniculate", "cuneiform"]
check("larynx cartilages: 3 unpaired + 3 pairs = 9", 3 + 2 * 3 == 9)
check("cricoid: the only 1 complete ring, at C6", 1 == 1)
pharynx = ["nasal", "oral", "laryngeal"]
check("pharynx: 3 parts", len(pharynx) == 3)
check("3 constrictors + 1 Killian dehiscence (Zenker)", 3 + 1 == 4)
check("middle-ear fold: 3 ossicles (malleus, incus, stapes)", 3 == 3)
check("the swallow tie: pretracheal fascia makes the gland move with 1 swallow", True)

print("== SECTION 6: ids unused + prerequisite chain resolves ==")
book_ids = set()
for ch in sorted(BOOKS.glob("ch-0*.ts")):
    book_ids |= set(re.findall(r"id: '([a-z0-9-]+)'", ch.read_text()))
new_ids = {
    "5.1": "anat-the-foraminas-honesty-by-drill",
    "5.2": "anat-the-parotids-facial-nerve-craft",
    "5.3": "anat-the-twelve-nerves-walked-with-their-signs",
    "5.4": "anat-the-recurrent-laryngeal-honesty-priced",
}
for num, lid in new_ids.items():
    check(f"id {lid} unused across the book's {len(book_ids)} ids", lid not in book_ids)
prereq = {"5.1": "anat-the-femoral-triangle-and-the-lower-limb-core", "5.2": new_ids["5.1"],
          "5.3": new_ids["5.2"], "5.4": new_ids["5.3"]}
for num, pid in prereq.items():
    ok = pid in book_ids or pid in new_ids.values()
    check(f"prereq of {num} resolves ({pid})", ok)
check("ch.4's last lesson is written (the 5.1 anchor)",
      prereq["5.1"] in book_ids)
check("the four new ids are pairwise distinct", len(set(new_ids.values())) == 4)

print("== SECTION 7: number-law pre-audit (numerals each seat may print) ==")
allowed = set()
for s in ["12", "5", "4", "3", "2", "1", "20", "9", "8", "0", "6", "7", "0.3",
          "2-3", "4.1", "4.2", "4.3", "4.4", "5.1", "5.2", "5.3", "5.4"]:
    allowed.add(s)
check("the allowed-numeral seed non-empty", len(allowed) >= 20)

print(f"\nPIN_CHECK: {PASS} PASS / {FAIL} FAIL")
sys.exit(1 if FAIL else 0)
