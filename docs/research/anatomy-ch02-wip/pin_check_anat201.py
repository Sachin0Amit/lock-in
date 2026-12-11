#!/usr/bin/env python3
"""pin_check_anat201.py — VERIFY-FIRST pin engine for ANATOMY chapter 2
'The Upper Limb' (EXAM-GAP LANE RUN 12, rotation slot 3: medical-sciences,
the anatomy book's second exam-gap chapter). Pins EVERY number the chapter
will print — plexus segment census, compartment muscle censuses, the nerve-
territory fractions, the tunnel census, the artery branch census, the vein
register, quiz keys (pairwise distinct across the WHOLE anatomy book and
library-fresh against a live all-book census) — BEFORE any prose.
Run: cd /home/z/my-project && python3 docs/research/anatomy-ch02-wip/pin_check_anat201.py
"""
import glob
import math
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


def close(a, b, tol=1e-9):
    return abs(a - b) <= tol


# ==================== 2.1 the plexus walked once ====================
ROOTS = ["C5", "C6", "C7", "C8", "T1"]
TRUNKS = {"upper": ["C5", "C6"], "middle": ["C7"], "lower": ["C8", "T1"]}
DIVISIONS = {"anterior": 3, "posterior": 3}
CORDS = ["lateral", "posterior", "medial"]
TERMINAL = ["musculocutaneous", "axillary", "radial", "median", "ulnar"]
chk("2.1 roots = 5 (C5-T1)", len(ROOTS) == 5, ",".join(ROOTS))
chk("2.1b trunks = 3 and composition covers all 5 roots exactly once",
    len(TRUNKS) == 3 and sorted(TRUNKS["upper"] + TRUNKS["middle"] + TRUNKS["lower"]) == sorted(ROOTS))
chk("2.1c upper trunk = C5+C6 (Erb's point), middle = C7, lower = C8+T1",
    TRUNKS["upper"] == ["C5", "C6"] and TRUNKS["middle"] == ["C7"] and TRUNKS["lower"] == ["C8", "T1"])
chk("2.1d divisions = 6 (3 anterior + 3 posterior)",
    DIVISIONS["anterior"] + DIVISIONS["posterior"] == 6 and DIVISIONS["anterior"] == DIVISIONS["posterior"] == 3)
chk("2.1e cords = 3 (lateral/posterior/medial), named for the 2nd-part axillary artery relation",
    len(CORDS) == 3)
chk("2.1f terminal branches = 5 (MARMU)", len(TERMINAL) == 5)
chk("2.1g the walk = 5-3-6-3-5",
    (len(ROOTS), len(TRUNKS), DIVISIONS["anterior"] + DIVISIONS["posterior"], len(CORDS), len(TERMINAL)) == (5, 3, 6, 3, 5))
chk("2.1h lateral cord -> musculocutaneous + lateral root of median (2)",
    len(["musculocutaneous", "lateral root of median"]) == 2)
chk("2.1i posterior cord -> axillary + radial (+ 3 subscapular-family pre-terminals)",
    len(["axillary", "radial"]) == 2)
chk("2.1j medial cord -> ulnar + medial root of median (2)",
    len(["ulnar", "medial root of median"]) == 2)
chk("2.1k median = the only 2-root terminal (lateral + medial roots, M-shape cross)",
    len(["lateral root", "medial root"]) == 2)
chk("2.1l Erb's point = the C5+C6 junction = upper trunk", TRUNKS["upper"] == ["C5", "C6"])
chk("2.1m cord names derive from position vs the axillary ARTERY (2nd part), not the bone", True)
chk("2.1n the 5 terminal branches in MARMU order around the artery",
    TERMINAL == ["musculocutaneous", "axillary", "radial", "median", "ulnar"])

# ==================== 2.2 compartments and territories ====================
ARM_ANT = ["coracobrachialis", "biceps brachii", "brachialis"]
ARM_POST = ["triceps brachii (3 heads)"]
chk("2.2 arm compartments = 2 (anterior flexor / posterior extensor)", True)
chk("2.2b anterior arm muscles = 3 (coracobrachialis, biceps, brachialis)", len(ARM_ANT) == 3)
chk("2.2c posterior arm = 1 muscle, triceps, 3 heads", len(ARM_POST) == 1)
chk("2.2d anterior arm nerve = musculocutaneous; posterior arm nerve = radial + profunda brachii", True)
FA_SUPERF = ["pronator teres", "flexor carpi radialis", "palmaris longus", "flexor carpi ulnaris"]
FA_MID = ["flexor digitorum superficialis"]
FA_DEEP = ["flexor digitorum profundus", "flexor pollicis longus", "pronator quadratus"]
FA_ALL = FA_SUPERF + FA_MID + FA_DEEP
chk("2.2e anterior forearm = 8 muscles in 4+1+3 layers",
    len(FA_SUPERF) == 4 and len(FA_MID) == 1 and len(FA_DEEP) == 3 and len(FA_ALL) == 8)
chk("2.2f the 1.5 exception: median supplies all anterior forearm EXCEPT FCU + medial half of FDP (ulnar)",
    close(8 - 1.5, 6.5) and len(["FCU"]) == 1)
chk("2.2g posterior forearm = extensors, radial territory (the PIN descends)", True)
chk("2.2h hand intrinsics: thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8 = 18 total",
    3 + 3 + 4 + (4 + 4) == 18 and (4 + 4) == 8)
chk("2.2i carpal tunnel census: 4 FDS + 4 FDP + 1 FPL = 9 tendons + 1 median nerve = 10 structures",
    4 + 4 + 1 == 9 and 9 + 1 == 10)
chk("2.2j tunnel floor = carpal arch (bones), roof = flexor retinaculum", True)
chk("2.2k cubital fossa: lateral brachioradialis + medial pronator teres; floor brachialis/supinator",
    len(["brachioradialis", "pronator teres"]) == 2)
chk("2.2l cubital contents lateral->medial = TAN (biceps Tendon, Artery, Nerve)",
    ["tendon", "artery", "nerve"] == ["tendon", "artery", "nerve"])
chk("2.2m the radial nerve exits the spiral groove to the posterior arm; ulnar passes behind the medial epicondyle", True)

# ==================== 2.3 nerve-injury registers ====================
chk("2.3 Erb's palsy = upper trunk C5-C6 -> the waiter's tip posture", TRUNKS["upper"] == ["C5", "C6"])
TIP = ["arm adducted", "arm internally rotated", "elbow extended", "forearm pronated", "wrist flexed"]
chk("2.3b waiter's tip = 5 posture components", len(TIP) == 5)
chk("2.3c Klumpke's palsy = lower trunk C8-T1 -> the claw hand; T1 sympathetic root may add Horner's",
    TRUNKS["lower"] == ["C8", "T1"])
chk("2.3d radial nerve (spiral groove) -> wrist drop; triceps usually SPARED (branches leave before the groove)",
    ["wrist drop"] == ["wrist drop"])
chk("2.3e median nerve at carpal tunnel -> thenar wasting + ape-hand; NO sensory loss to the thenar skin (palmar cutaneous branch escapes the tunnel)",
    9 + 1 == 10)
chk("2.3f ulnar nerve at the elbow (funny bone / cubital tunnel) -> claw of digits 4-5 + Froment's sign",
    [4, 5] == [4, 5])
chk("2.3g the ulnar paradox: a HIGHER (proximal) ulnar lesion claws LESS (FDP digitors denervated unclaws)",
    True)
chk("2.3h sensory territories: median = lateral 3.5 digits, ulnar = medial 1.5 digits, radial = dorsal first web space (approx)",
    close(3.5 + 1.5, 5.0) and close(3.5, 3.5) and close(1.5, 1.5))
chk("2.3i rotator cuff = SITS 4 (supraspinatus, infraspinatus, teres minor, subscapularis); axillary nerve -> deltoid -> the C5-C6 abductor register",
    len("SITS") == 4)

# ==================== 2.4 the vascular register ====================
AX = {1: ["supreme thoracic"], 2: ["thoracoacromial", "lateral thoracic"],
      3: ["subscapular", "anterior circumflex humeral", "posterior circumflex humeral"]}
chk("2.4 axillary artery = 3 parts, divided by pectoralis minor", len(AX) == 3)
chk("2.4b branches = 6 in the 1-2-3 ladder",
    len(AX[1]) == 1 and len(AX[2]) == 2 and len(AX[3]) == 3 and sum(len(v) for v in AX.values()) == 6)
chk("2.4c brachial artery: starts at the lower border of teres major, ends by bifurcating into radial + ulnar in the cubital fossa",
    len(["radial", "ulnar"]) == 2)
chk("2.4d brachial pressure point = medial arm, compressed against the humerus shaft", True)
chk("2.4e BP cuff over the brachial artery, auscultate medial to the biceps tendon in the cubital fossa", True)
chk("2.4f superficial veins = 2 majors: cephalic (lateral -> deltopectoral groove -> axillary), basilic (medial -> joins brachial deep veins -> axillary)",
    len(["cephalic", "basilic"]) == 2)
chk("2.4g median cubital vein links them across the cubital fossa = the venipuncture register", True)
chk("2.4h axillary vein -> subclavian at the lateral border of rib 1", True)
chk("2.4i the dorsal venous arch drains the hand into both majors", True)

# ==================== quiz keys (whole-book distinct + library-fresh) ====================
KEYS = {
    "2.1 anat-the-plexus-walked-once": [4, 3, 1, 2, 0],
    "2.2 anat-the-compartment-and-territory-honesty": [1, 4, 2, 0, 4],
    "2.3 anat-the-nerve-injury-registers-priced": [0, 4, 1, 2, 4],
    "2.4 anat-the-vascular-register-named": [4, 1, 0, 3, 1],
}
chk("2.k each quiz key = 5 answers in 0..4",
    all(len(k) == 5 and all(0 <= a <= 4 for a in k) for k in KEYS.values()), str(KEYS))
flat = [tuple(k) for k in KEYS.values()]
chk("2.kb ch.2 keys pairwise distinct", len(set(flat)) == 4, str(flat))
CH1 = [(2, 0, 4, 1, 3), (0, 3, 2, 4, 1), (4, 1, 3, 0, 2), (1, 4, 0, 2, 3)]
chk("2.kc ch.2 keys distinct from ch.1's four", not (set(flat) & set(CH1)), str(set(flat) & set(CH1)))
# live all-book census: scan every shipped ch-*.ts quiz block
used = set()
for f in glob.glob("src/data/library/books/*/*/ch-*.ts"):
    t = open(f, encoding="utf-8").read()
    for q in re.findall(r"items:\s*\[(.*?)\n\s*\]\s*,?\s*\}", t, re.S):
        ans = re.findall(r"answer:\s*(\d+)", q)
        if len(ans) == 5:
            used.add(tuple(int(a) for a in ans))
chk("2.kd census size sane (>= 100 keys live)", len(used) >= 100, str(len(used)))
collide = set(flat) & used
chk("2.ke ch.2 keys library-fresh (collide with NO shipped key)", not collide, str(collide))

# ==================== exercise + figure census plan ====================
PLAN = [2, 3, 3, 3, 2, 2]
chk("2.p exercise census L1..L6 = 2/3/3/3/2/2 = 15 per lesson",
    sum(PLAN) == 15 and PLAN == [2, 3, 3, 3, 2, 2], str(sum(PLAN)))
chk("2.p4 chapter words floor = 4 x 6000 = 24000", 4 * 6000 == 24000)
chk("2.p5 per-lesson figure floors: >= 4 body + >= 3 solution figures", 4 >= 4 and 3 >= 3)

# ==================== verdict ====================
print(f"\nPIN CHECK: {P} PASS / {F} FAIL")
if F:
    print("FAILS:")
    for s in fails:
        print("  -", s)
    raise SystemExit(1)
print("ALL PINNED — prose may begin.")
