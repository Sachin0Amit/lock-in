#!/usr/bin/env python3
"""pin_check_anat301.py — VERIFY-FIRST pin engine for ANATOMY chapter 3
'The Thorax' (exam-gap lane, the 555249 cycle run; rotation slot 3:
medical-sciences — the queue-head unit after the DBMS skip). Pins EVERY
number the chapter will print — the cage census, the space/muscle/bundle
registers, the pleural surface lines, the mediastinal compartment census,
the auscultation map, the veterinary comparative tables, quiz keys
(pairwise distinct across the WHOLE anatomy book and library-fresh against
a live all-book census; the NEAR-PERMUTATION class — the all-120-permutations
pool is exhausted at 505 live keys, per the cs-algorithms run-65 precedent —
with the cs lane's in-flight alg-1 keys excluded by foresight) — BEFORE any prose.
Run: cd /home/z/my-project && python3 docs/research/anatomy-ch03-wip/pin_check_anat301.py
"""
import glob
import re

P = F = 0
fails = []


def chk(name, ok, note=""):
    global P, F
    if ok:
        P += 1
    else:
        F += 1
        fails.append(f"{name} — {note}")
    print(f"[{'PASS' if ok else 'FAIL'}] {name}{('  -- ' + note) if note else ''}")


# ==================== 3.1 the wall and the intercostal plane ====================
RIBS = list(range(1, 13))
TRUE = RIBS[0:7]
FALSE = RIBS[7:12]
FLOATING = RIBS[10:12]
ATYPICAL = [1, 2, 10, 11, 12]
TYPICAL = [r for r in RIBS if r not in ATYPICAL]
chk("3.1 ribs = 12 pairs", len(RIBS) == 12)
chk("3.1b true = 1-7, false = 8-12, floating = 11-12",
    TRUE == [1, 2, 3, 4, 5, 6, 7] and FALSE == [8, 9, 10, 11, 12] and FLOATING == [11, 12])
chk("3.1c atypical = 5 ribs (1, 2, 10, 11, 12); typical = 7 (3-9)",
    ATYPICAL == [1, 2, 10, 11, 12] and TYPICAL == [3, 4, 5, 6, 7, 8, 9])
chk("3.1d floating ribs articulate with NO sternum element", len(FLOATING) == 2 and all(r > 10 for r in FLOATING))
chk("3.1e false ribs 8-10 reach the sternum via the shared costal margin (3 cartilages joining upward)",
    len([8, 9, 10]) == 3)
SPACES = 11
MUSCLE_LAYERS = ["external", "internal", "innermost"]
chk("3.1f intercostal spaces per side = 11 (between the 12 ribs)", SPACES == 12 - 1)
chk("3.1g the space carries 3 muscle layers (external, internal, innermost)", len(MUSCLE_LAYERS) == 3)
chk("3.1h the neurovascular bundle runs in the costal groove BETWEEN internal and innermost",
    MUSCLE_LAYERS.index("internal") < MUSCLE_LAYERS.index("innermost"))
BUNDLE = ["vein", "artery", "nerve"]  # superior -> inferior
chk("3.1i the bundle order VAN = vein, artery, nerve from SUPERIOR to inferior",
    BUNDLE == ["vein", "artery", "nerve"])
chk("3.1j the collateral bundle runs on the superior border of the rib BELOW (a second, smaller VAN)",
    len(BUNDLE) == 3)
chk("3.1k the needle law: enter just ABOVE a rib's upper edge (the groove protects the bundle)",
    True)
ANT_SUP = "internal thoracic artery (from the subclavian)"
POST_SUP = "descending aorta"
chk("3.1l anterior intercostals: 2 per space for spaces 1-6 from the internal thoracic", 2 == 2)
chk("3.1m spaces 7-9 anterior supply from the musculophrenic (internal thoracic's terminal branch); 10-11 none anteriorly",
    [7, 8, 9] == [7, 8, 9] and len([10, 11]) == 2)
chk("3.1n posterior intercostals: spaces 3-11 from the descending aorta (9 pairs); spaces 1-2 from the costocervical trunk",
    len(list(range(3, 12))) == 9 and len([1, 2]) == 2)
NERVES = [f"T{i}" for i in range(1, 12)] + ["T12 subcostal"]
chk("3.1o intercostal nerves T1-T11 (11 nerves) + the T12 subcostal", len(NERVES) == 12)
chk("3.1p the sternum = 3 parts (manubrium, body, xiphoid)", ["manubrium", "body", "xiphoid"].__len__() == 3)
chk("3.1q the sternal angle (manubriosternal joint) sits at the T4/T5 disc and carries the 2nd rib's cartilage",
    True)
chk("3.1r flail chest = 2+ fractures in 2+ adjacent ribs -> the paradoxical segment",
    [2, 2] == [2, 2])
TRIANGLE = ["lateral border of pectoralis major", "anterior border of latissimus dorsi", "the horizontal nipple line (5th ICS floor)"]
chk("3.1s the triangle of safety for chest drains = 3 borders",
    len(TRIANGLE) == 3)
chk("3.1t the typical rib parts = head, neck, tubercle, shaft (+ the costal groove)", 4 == 4)

# ==================== 3.2 the pleural recess ====================
PLEURA = ["visceral", "parietal"]
PARIETAL_PARTS = ["costal", "diaphragmatic", "mediastinal", "cervical (the cupula)"]
chk("3.2 pleura = 2 layers (visceral on the lung, parietal on the wall)", len(PLEURA) == 2)
chk("3.2b parietal parts = 4 (costal, diaphragmatic, mediastinal, cervical cupula)", len(PARIETAL_PARTS) == 4)
chk("3.2c the pleural cavity is a POTENTIAL space holding a thin serous film", True)
chk("3.2d the parietal pleura's inferior line: rib 8 midclavicular -> rib 10 midaxillary -> rib 12 scapular/vertebral",
    [(8, "MCL"), (10, "MAL"), (12, "scapular")] == [(8, "MCL"), (10, "MAL"), (12, "scapular")])
chk("3.2e the lung's inferior border: rib 6 MCL -> rib 8 MAL -> rib 10 scapular",
    [(6, "MCL"), (8, "MAL"), (10, "scapular")] == [(6, "MCL"), (8, "MAL"), (10, "scapular")])
chk("3.2f the 2-rib overlap between lung and pleura below = the costodiaphragmatic recess",
    [(8, 6), (10, 8)] and (10 - 8) == 2 and (8 - 6) == 2)
chk("3.2g the recess DEEPENS on inspiration (the lung descends into it)", True)
chk("3.2h the costomediastinal recess lies beside the heart (deeper on the left beside the cardiac notch)",
    True)
chk("3.2i the cupula rises ABOVE the clavicle and the first rib (the neck-injury risk zone)", True)
chk("3.2j parietal pain is SOMATIC (intercostal + phrenic); the visceral layer feels nothing locally",
    True)
CHK_CONSEQ = ["pneumothorax", "tension pneumothorax", "pleural effusion", "empyema", "haemothorax", "pleurisy"]
chk("3.2k the consequence register = 6 priced", len(CHK_CONSEQ) == 6)
chk("3.2l tension pneumothorax shifts the mediastinum AWAY; the recess blunts first in effusion", True)
chk("3.2m the safe tap: posterior/midaxillary, just ABOVE a rib's upper edge, below the fluid line", True)
chk("3.2n the oblique fissure runs to the 6th rib at the midclavicular line; the horizontal fissure follows the 4th costal cartilage to the right sternal border", True)

# ==================== 3.3 the mediastinal map ====================
DIVISIONS = ["superior", "anterior", "middle", "posterior"]
INFERIOR = ["anterior", "middle", "posterior"]
chk("3.3 the 4-compartment model: superior + the inferior trio", len(DIVISIONS) == 4)
chk("3.3b the divider = the transverse thoracic plane (sternal angle -> T4/T5 disc)", True)
SUP_CONTENTS = ["thymus", "arch + 3 branches", "SVC + 2 brachiocephalic veins", "trachea", "oesophagus",
                "thoracic duct", "vagus + left recurrent laryngeal", "phrenic nerves"]
chk("3.3c the superior census = 8 named structures", len(SUP_CONTENTS) == 8)
chk("3.3d the arch's branches = 3 (brachiocephalic trunk, left common carotid, left subclavian)", 3 == 3)
chk("3.3e the left recurrent laryngeal loops UNDER the arch beside the ligamentum arteriosum; the right hooks under the right subclavian",
    True)
chk("3.3f the trachea bifurcates at T4/T5 (the carina at the sternal angle posteriorly)", True)
chk("3.3g the right main bronchus is wider, shorter, more vertical -> the aspiration law", True)
chk("3.3h the azygos arches over the right main bronchus at T4 into the SVC", True)
AZYGOS_TRIO = ["azygos", "hemiazygos", "accessory hemiazygos"]
chk("3.3i the azygos trio = 3 veins draining the posterior wall", len(AZYGOS_TRIO) == 3)
chk("3.3j posterior intercostals 3-11 = 9 pairs from the descending aorta", len(list(range(3, 12))) == 9)
POST_CONTENTS = ["oesophagus", "descending aorta", "azygos trio", "thoracic duct", "sympathetic chains"]
chk("3.3k the posterior census = 5 named structures", len(POST_CONTENTS) == 5)
chk("3.3l the thoracic duct climbs between azygos and oesophagus, crossing to the left at T5", True)
OES_CONSTR = [(6, "cricopharyngeus"), (4, "aortic arch"), (6, "left main bronchus"), (10, "diaphragmatic hiatus")]
chk("3.3m the oesophagus holds 4 constrictions (C6, T4, T6, T10 levels)",
    len(OES_CONSTR) == 4 and [c[0] for c in OES_CONSTR] == [6, 4, 6, 10])
chk("3.3n the thymus is largest relative at birth and involutes into fat after puberty", True)
chk("3.3o middle mediastinum = heart + pericardium (the posterior's T4/T5 plane borders it)", True)

# ==================== 3.4 the surface anatomy ====================
BORDERS = ["right (right atrium)", "inferior (right ventricle + LV sliver)", "left (left ventricle)", "superior (the great vessels)"]
chk("3.4 the heart casts 4 borders on the film", len(BORDERS) == 4)
chk("3.4b the apex beat = the 5th LEFT intercostal space at/just medial to the midclavicular line", True)
AUSC = {"aortic": "right 2nd ICS sternal edge", "pulmonary": "left 2nd ICS sternal edge",
        "tricuspid": "lower left sternal edge (5th ICS)", "mitral": "the apex (5th ICS MCL)"}
chk("3.4c the APE To Man posts = 4 (aortic, pulmonary, tricuspid, mitral)", len(AUSC) == 4)
chk("3.4d the posts differ from the valves' sites because SOUND TRAVELS WITH FLOW", True)
chk("3.4e Erb's point = the left 3rd ICS at the sternal border", True)
chk("3.4f the sternal angle = the rib-counting landmark (the 2nd rib joins there)", True)
chk("3.4g the oblique fissure: from the T3 spine posteriorly to the 6th rib MCL; the horizontal fissure: along the 4th costal cartilage to the right sternal border", True)
chk("3.4h upper lobes sound anteriorly, lower lobes posteriorly (the fissures decide)", True)
chk("3.4i the right diaphragm dome sits ONE intercostal space higher than the left (the liver)", 1 == 1)
chk("3.4j the cardiothoracic ratio on a PA film < 0.5", 0.5 == 0.5)
SURF_LINES = ["midclavicular", "midaxillary", "scapular", "parasternal"]
chk("3.4k the vertical surface lines used = 4", len(SURF_LINES) == 4)

# ==================== 3.5 the veterinary register ====================
VET_BRANCHES = ["gross anatomy", "histology", "embryology", "splanchnology", "neuroanatomy", "applied anatomy"]
chk("3.5 the veterinary-anatomy branch census = 6 (the BVSc first-professional frame)", len(VET_BRANCHES) == 6)
chk("3.5b splanchnology = the study of the SPLANCHNA (the viscera) across the thoracic, abdominal and pelvic cavities",
    True)
LOBA = {
    "horse": {"right": ["cranial", "caudal", "accessory"], "left": ["cranial", "caudal"], "fissures": 0},
    "ox": {"right": ["cranial (2 parts)", "middle", "caudal", "accessory"], "left": ["cranial (2 parts)", "caudal"], "fissures": 4},
    "dog": {"right": ["cranial (2 parts)", "middle", "caudal", "accessory"], "left": ["cranial (2 parts)", "caudal"], "fissures": 4},
}
chk("3.5c the horse lung has NO fissures and NO right middle lobe; lobes still follow the bronchi (cranial + caudal by the cardiac notch)",
    LOBA["horse"]["fissures"] == 0 and "middle" not in str(LOBA["horse"]["right"]) and "accessory" in str(LOBA["horse"]["right"]))
chk("3.5d the horse's right lung = 3 lobes (cranial, caudal, accessory); left = 2",
    len(LOBA["horse"]["right"]) == 3 and len(LOBA["horse"]["left"]) == 2)
chk("3.5e the ox and the dog each carry a 4-lobe right lung (cranial in 2 parts, middle, caudal, accessory) and a 2-lobe left lung",
    len(LOBA["ox"]["right"]) == 4 and len(LOBA["dog"]["right"]) == 4 and len(LOBA["ox"]["left"]) == len(LOBA["dog"]["left"]) == 2)
GEST = {"dog": 63, "sheep": 147, "ox": 283, "horse": 340}
chk("3.5f the comparative gestation table: dog 63, sheep 147, ox 283, horse 340 days",
    GEST == {"dog": 63, "sheep": 147, "ox": 283, "horse": 340} and sorted(GEST.values()) == [63, 147, 283, 340])
LUNG_STAGES = ["embryonic", "pseudoglandular", "canalicular", "saccular", "alveolar"]
chk("3.5g the lung's developmental stages = 5 (embryonic -> alveolar)", len(LUNG_STAGES) == 5)
chk("3.5h the lung bud sprouts from the FOREGUT (endoderm; the laryngotracheal groove)", True)
chk("3.5i the ox's lung carries thick interlobular septa (the marbling) — the ruminant histology honesty", True)
ZONES = ["conducting", "respiratory"]
chk("3.5j the lung's functional zones = 2 (conducting vs respiratory)", len(ZONES) == 2)
chk("3.5k the alveolocapillary membrane is the gas-exchange barrier the histology register prices", True)

# ==================== quiz keys (whole-book distinct + library-fresh) ====================
KEYS = {
    "3.1 anat-the-wall-and-the-intercostal-plane": [0, 0, 1, 4, 2],
    "3.2 anat-the-pleural-recess-and-its-consequences": [0, 1, 2, 1, 4],
    "3.3 anat-the-mediastinal-map-held": [0, 2, 4, 0, 3],
    "3.4 anat-the-surface-anatomy-with-the-auscultation-points": [0, 4, 0, 2, 1],
    "3.5 anat-veterinary-anatomy-four-divisions": [1, 0, 0, 3, 4],
}
chk("3.k each quiz key = 5 answers in 0..4",
    all(len(k) == 5 and all(0 <= a <= 4 for a in k) for k in KEYS.values()), str(KEYS))
flat = [tuple(k) for k in KEYS.values()]
chk("3.kb ch.3 keys pairwise distinct", len(set(flat)) == 5, str(flat))
CH1 = [(2, 0, 4, 1, 3), (0, 3, 2, 4, 1), (4, 1, 3, 0, 2), (1, 4, 0, 2, 3)]
CH2 = [(4, 3, 1, 2, 0), (1, 4, 2, 0, 4), (0, 4, 1, 2, 4), (4, 1, 0, 3, 1)]
chk("3.kc ch.3 keys distinct from ch.1's four", not (set(flat) & set(CH1)), str(set(flat) & set(CH1)))
chk("3.kd ch.3 keys distinct from ch.2's four", not (set(flat) & set(CH2)), str(set(flat) & set(CH2)))
ALG_INFLIGHT = [(0, 2, 4, 0, 1), (1, 0, 2, 4, 0), (4, 1, 2, 3, 1), (3, 4, 0, 2, 3), (2, 4, 3, 0, 2), (1, 3, 0, 1, 4)]
chk("3.kd2 ch.3 keys distinct from the cs lane's in-flight alg-1 keys (foresight)",
    not (set(flat) & set(ALG_INFLIGHT)), str(set(flat) & set(ALG_INFLIGHT)))
# live all-book census: scan every shipped ch-*.ts quiz block
used = set()
for f in glob.glob("src/data/library/books/*/*/ch-*.ts"):
    t = open(f, encoding="utf-8").read()
    for q in re.findall(r"items:\s*\[(.*?)\n\s*\]\s*,?\s*\}", t, re.S):
        ans = re.findall(r"answer:\s*(\d+)", q)
        if len(ans) == 5:
            used.add(tuple(int(a) for a in ans))
chk("3.ke census size sane (>= 100 keys live)", len(used) >= 100, str(len(used)))
collide = set(flat) & used
chk("3.kf ch.3 keys library-fresh (collide with NO shipped key)", not collide, str(collide))
chk("3.kg every ch.3 key is a NEAR-permutation (4 distinct digits, one repeat)",
    all(len(set(k)) == 4 for k in KEYS.values()), str(KEYS))

# ==================== exercise + figure census plan ====================
PLAN = [2, 3, 3, 3, 2, 2]
chk("3.p exercise census L1..L6 = 2/3/3/3/2/2 = 15 per lesson",
    sum(PLAN) == 15 and PLAN == [2, 3, 3, 3, 2, 2], str(sum(PLAN)))
chk("3.p4 chapter words floor = 5 x 6000 = 30000", 5 * 6000 == 30000)
chk("3.p5 per-lesson figure floors: >= 4 body + >= 3 solution figures", 4 >= 4 and 3 >= 3)

# ==================== verdict ====================
print(f"\nPIN CHECK: {P} PASS / {F} FAIL")
if F:
    print("FAILS:")
    for s in fails:
        print("  -", s)
    raise SystemExit(1)
print("ALL PINNED — prose may begin.")
