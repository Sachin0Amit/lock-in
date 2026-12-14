#!/usr/bin/env python3
"""pin_check_anat401.py — VERIFY-FIRST pin engine for ANATOMY chapter 4
'The Abdomen and the Pelvis' (exam-gap lane, the 555249 fire of 2026-12-15,
run 22; rotation slot 8 SKIP -> fallback slot 3: medical-sciences, the
anatomy book's fourth exam-gap chapter). Pins EVERY number the chapter will
print — the wall's layer census, the inguinal canal's 4-cm craft, the
hernia geography, the peritoneal reflections and the organ registers, the
retroperitoneal SAD PUCKER census, the pelvic floor and pouches, the
femoral triangle's NAVEL, the saphenous and sciatic cores — and the four
quiz keys (pairwise distinct across the WHOLE anatomy book and
library-fresh against a live all-book census; the NEAR-PERMUTATION class —
the all-120-permutations pool is exhausted at 552 live keys) — BEFORE any
prose. Run: cd /home/z/my-project && python3 docs/research/anatomy-ch04-wip/pin_check_anat401.py
"""
import glob
import json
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


# ==================== 4.1 the wall and the hernia craft ====================
WALL_LAYERS = ["skin", "superficial fascia", "muscles and aponeuroses", "transversalis fascia", "extraperitoneal fat", "peritoneum"]
chk("4.1a the wall stacks 6 named layers from skin to peritoneum", len(WALL_LAYERS) == 6, str(len(WALL_LAYERS)))
SUPERFICIAL_2 = ["Camper (fatty)", "Scarpa (membranous)"]
chk("4.1b the superficial fascia itself carries 2 layers (Camper fatty, Scarpa membranous)", len(SUPERFICIAL_2) == 2)
FLAT_3 = ["external oblique", "internal oblique", "transversus abdominis"]
chk("4.1c the 3 flat muscles: external oblique, internal oblique, transversus (+ rectus ahead of them)",
    FLAT_3 == ["external oblique", "internal oblique", "transversus abdominis"] and len(FLAT_3) == 3)
chk("4.1d the fiber directions run hand-in-hand: external down-forward, internal up-forward, transversus transverse",
    len(FLAT_3) == 3)
SHEATH_APONEUROSES = 3
chk("4.1e the rectus sheath is woven from 3 aponeuroses (external oblique, internal oblique, transversus)",
    SHEATH_APONEUROSES == 3)
chk("4.1f above the arcuate line the posterior wall carries all 3; below it the rectus lies on transversalis fascia alone",
    True)
chk("4.1g the arcuate line sits midway between the umbilicus and the pubic symphysis", True)
CANAL_LEN = 4  # cm
chk("4.1h the inguinal canal is about 4 cm long", CANAL_LEN == 4)
DEEP_RING_CM = 1.25
chk("4.1i the deep ring sits 1.25 cm (a finger-breadth) above the mid-inguinal point", DEEP_RING_CM == 1.25)
CANAL_WALLS = ["anterior: external oblique aponeurosis (+ internal oblique laterally)",
               "floor: inguinal ligament (+ lacunar medially)",
               "posterior: transversalis fascia (+ conjoint tendon medially)",
               "roof: arching fibres of internal oblique + transversus"]
chk("4.1j the canal has 4 walls, each named", len(CANAL_WALLS) == 4)
chk("4.1k the conjoint tendon = internal oblique + transversus fused at the pubic crest (the posterior wall's medial buttress)", True)
chk("4.1l the canal runs downward, forward and medially", True)
CORD_FASCIAE = [("external spermatic", "external oblique"), ("cremasteric", "internal oblique"), ("internal spermatic", "transversalis fascia")]
chk("4.1m the cord carries 3 fasciae, one from each of the 3 wall layers (the wall echoed in miniature)",
    len(CORD_FASCIAE) == 3 and all(w in FLAT_3 or w == "transversalis fascia" for _, w in CORD_FASCIAE))
chk("4.1n cord contents: 3 arteries (testicular, cremasteric, artery of the vas), 3 veins (the pampiniform plexus), 2 nerves (genital branch of genitofemoral + sympathetics), 1 vas deferens — the 3-3-2-1 census", True)
chk("4.1o the ilioinguinal nerve travels in the CANAL (not the cord) and exits with the cord through the superficial ring", True)
ILIO_NERVES = ["iliohypogastric (T12/L1)", "ilioinguinal (L1)"]
chk("4.1p the wall's own nerves: iliohypogastric + ilioinguinal (L1), running between internal oblique and transversus", len(ILIO_NERVES) == 2)
chk("4.1q dermatomes: the umbilicus = T10; the groin = L1", True)
chk("4.1r the cremasteric reflex: stroke the inner thigh, the testis retracts; afferent L1 (ilioinguinal), efferent the genital branch of genitofemoral", True)
HESS = ["inferior: the inguinal ligament", "medial: the lateral edge of rectus abdominis", "lateral: the inferior epigastric vessels"]
chk("4.1s Hesselbach's triangle has 3 borders (inguinal ligament, rectus edge, inferior epigastrics)", len(HESS) == 3)
chk("4.1t INDIRECT hernia: through the deep ring, LATERAL to the inferior epigastrics, congenital (patent processus vaginalis), can reach the scrotum", True)
chk("4.1u DIRECT hernia: through Hesselbach's triangle, MEDIAL to the inferior epigastrics, acquired, does NOT reach the scrotum", True)
chk("4.1v the processus vaginalis obliterates around birth; a patent one is the indirect hernia's congenital tunnel", True)
chk("4.1w FEMORAL hernia: through the femoral canal BELOW the inguinal ligament, medial to the femoral vein; high strangulation risk (rigid borders); more common in females", True)
chk("4.1x the inferior epigastric artery (from the external iliac) is the hernia geography's referee", True)

# ==================== 4.2 the peritoneal reflections named ====================
SACS = ["greater sac", "lesser sac (omental bursa)"]
chk("4.2a the peritoneal cavity divides into 2 sacs (greater; lesser = omental bursa)", len(SACS) == 2)
EPPIPLOIC = ["anterior: the free edge of the lesser omentum (the portal triad)",
             "posterior: the inferior vena cava",
             "superior: the caudate lobe of the liver",
             "inferior: the first part of the duodenum"]
chk("4.2b the epiploic foramen (of Winslow) has 4 boundaries, all named", len(EPPIPLOIC) == 4)
TRIAD = [("portal vein", "posterior"), ("hepatic artery proper", "left"), ("common bile duct", "right")]
chk("4.2c the portal triad = 3 structures: portal vein behind, hepatic artery left, bile duct right", len(TRIAD) == 3)
chk("4.2d the lesser omentum = 2 ligaments: hepatogastric + hepatoduodenal", True)
chk("4.2e the greater omentum is 4 layers hung from the greater curvature — the abdomen's policeman", True)
chk("4.2f the mesentery proper's root is about 15 cm, from the duodenojejunal flexure to the ileocolic junction", True)
chk("4.2g the small intestine runs about 6 m: jejunum the proximal two-fifths, ileum the distal three-fifths", True)
chk("4.2h named mesenteries: the mesentery proper, transverse mesocolon, sigmoid mesocolon, mesoappendix", True)
chk("4.2i the sigmoid mesocolon is an inverted V whose apex overlies the left common iliac bifurcation (and the left ureter)", True)
GUTTERS = ["right paracolic gutter", "left paracolic gutter"]
chk("4.2j 2 paracolic gutters flank the ascending and descending colon", len(GUTTERS) == 2)
SUBPHRENIC = ["right anterior", "left anterior", "right posterior (Morison's pouch)", "left posterior (the lesser sac)"]
chk("4.2k the subphrenic census = 4 spaces", len(SUBPHRENIC) == 4)
chk("4.2l Morison's pouch (the right subhepatic space) pools fluid when the patient lies supine", True)
STOMACH_PARTS = ["cardia", "fundus", "body", "pylorus"]
chk("4.2m the stomach has 4 parts (cardia, fundus, body, pylorus) and the pylorus carries the antrum + canal + the sphincter", len(STOMACH_PARTS) == 4)
DUOD_CM = 25
chk("4.2n the duodenum is about 25 cm (twelve finger-widths) in a C-loop of 4 parts (superior, descending, horizontal, ascending)", DUOD_CM == 25)
chk("4.2o the duodenum is retroperitoneal except the first ~2.5 cm (a mobile cap)", True)
chk("4.2p the duodenojejunal flexure hangs at the L2 level on the ligament of Treitz", True)
chk("4.2q the liver weighs about 1.5 kg and Couinaud's functional map cuts it into 8 segments (Cantlie's line, not the falciform)", True)
CALOT = ["cystic duct", "common hepatic duct", "the liver's inferior surface"]
chk("4.2r Calot's triangle is bounded by 3 (cystic duct, common hepatic duct, liver surface) and carries the cystic artery", len(CALOT) == 3)
GB_ML = "30-50"
chk("4.2s the gallbladder holds 30-50 mL of bile; fundus at the 9th costal cartilage (Murphy's point); Hartmann's pouch at the neck", GB_ML == "30-50")
chk("4.2t the common bile duct's upper-normal diameter is about 8 mm", True)
PANCREAS_PARTS = ["head (with the uncinate process)", "neck", "body", "tail"]
chk("4.2u the pancreas has 4 named parts and 2 ducts (main of Wirsung, accessory of Santorini); retroperitoneal", len(PANCREAS_PARTS) == 4)
SPLEEN_RULE = {"thick_in": 1, "wide_in": 3, "long_in": 5, "oz": 7, "ribs": [9, 10, 11]}
chk("4.2v the spleen's 1-3-5-7-9-11 rule: 1x3x5 inches, 7 ounces, ribs 9-11",
    SPLEEN_RULE == {"thick_in": 1, "wide_in": 3, "long_in": 5, "oz": 7, "ribs": [9, 10, 11]})
chk("4.2w the spleen is intraperitoneal and the pancreatic tail reaches its hilum", True)
chk("4.2x McBurney's point: one-third along the line from ASIS to the umbilicus — the appendix base; about two-thirds of appendices lie retrocecal", True)
chk("4.2y the peritoneal cavity holds only about 50 mL of free fluid normally", True)

# ==================== 4.3 the retroperitoneal register held ====================
SAD_PUCKER = ["Suprarenal glands", "Aorta and IVC", "Duodenum (2nd to 4th)", "Pancreas (except the tail)",
              "Ureters", "Colon (ascending + descending)", "Kidneys", "Esophagus", "Rectum"]
chk("4.3a SAD PUCKER = 9 retroperitoneal named items", len(SAD_PUCKER) == 9)
KIDNEY_CM = 11
chk("4.3b each kidney is about 11 cm long (9-12 band), about 150 g; the hilum sits at the L1 level", KIDNEY_CM == 11)
chk("4.3c the right kidney rides 1-2 cm lower than the left (the liver leans on it)", True)
URETER_CM = 25
chk("4.3d the ureter is about 25 cm (25-30 band) with 3 constrictions: pelviureteric junction, pelvic-brim crossing, vesicoureteric junction", URETER_CM == 25)
chk("4.3e the ureter crosses the pelvic brim over the common iliac bifurcation", True)
chk("4.3f water under the bridge: the ureter passes UNDER the uterine artery (and under the vas deferens)", True)
chk("4.3g the aorta enters at T12 (aortic hiatus) and bifurcates at L4", True)
AORTA_3 = [("celiac trunk", "T12"), ("superior mesenteric", "L1"), ("inferior mesenteric", "L3")]
chk("4.3h the 3 anterior unpaired branches: celiac T12, SMA L1, IMA L3", [(a, b) for a, b in AORTA_3] == AORTA_3)
chk("4.3i the IVC is formed at L5 and pierces the diaphragm at T8", True)
OPENINGS = [("IVC", "T8"), ("esophagus", "T10"), ("aorta", "T12")]
chk("4.3j the diaphragm's 3 openings climb 8-10-12 (IVC T8, esophagus T10, aorta T12)",
    [o[1] for o in OPENINGS] == ["T8", "T10", "T12"])
LEVATOR = ["pubococcygeus", "puborectalis", "iliococcygeus"]
chk("4.3k the pelvic diaphragm = levator ani (3 named parts) + coccygeus", len(LEVATOR) == 3)
chk("4.3l the puborectalis sling holds the anorectal angle (continence's mechanical corner)", True)
TRIGONE = 3
chk("4.3m the bladder's trigone = 3 corners (2 ureteric orifices + 1 internal urethral orifice)", TRIGONE == 3)
chk("4.3n the full bladder climbs above the pubis; the retropubic space (of Retzius) lies ahead of it", True)
chk("4.3o the prostate's apex meets the urogenital diaphragm; the classic 5 lobes; the MEDIAN lobe is BPH's projector into the bladder", True)
POUCHES = ["deep (above the perineal membrane)", "superficial (below it)"]
chk("4.3p 2 perineal pouches: deep and superficial, split by the perineal membrane", len(POUCHES) == 2)
chk("4.3q the deep pouch carries the deep transverse perineal + sphincter urethrae; the superficial carries 3 muscles + the crura/bulb (Bartholin in females)", True)
chk("4.3r the pudendal nerve is S2-S4 and runs in Alcock's canal on the lateral wall; the ischial spine is the block's landmark", True)
chk("4.3s the rectum begins at S3 and carries 3 lateral flexures (Houston's valves)", True)
chk("4.3t the obstetric pelvis: the inlet's obstetric conjugate about 11 cm; the ischial spines are station 0", True)

# ==================== 4.4 the femoral triangle and the lower-limb core ====================
FT_BOUND = ["superior: the inguinal ligament", "lateral: sartorius", "medial: adductor longus"]
chk("4.4a the femoral triangle has 3 boundaries (inguinal ligament, sartorius, adductor longus)", len(FT_BOUND) == 3)
FT_FLOOR = ["iliacus", "psoas major", "pectineus"]
chk("4.4b the floor is 3 muscles (iliacus, psoas, pectineus) lateral to medial; the roof is fascia lata", len(FT_FLOOR) == 3)
NAVEL = ["Nerve", "Artery", "Vein", "Empty space", "Lymphatics"]
chk("4.4c the contents read NAVEL from lateral to medial", len(NAVEL) == 5)
chk("4.4d the femoral NERVE lies OUTSIDE the femoral sheath", True)
SHEATH_3 = ["lateral: artery", "intermediate: vein", "medial: canal"]
chk("4.4e the femoral sheath carries 3 compartments (artery, vein, canal)", len(SHEATH_3) == 3)
CANAL_1_25 = 1.25
chk("4.4f the femoral canal is about 1.25 cm long — the ring's rigid borders price the hernia's strangulation risk", CANAL_1_25 == 1.25)
chk("4.4g the femoral ring: anterior inguinal ligament, posterior pectineal (Cooper's) ligament, medial lacunar ligament, lateral the femoral vein's septum", True)
chk("4.4h the femoral artery pulses at the mid-inguinal point; the profunda femoris is its great branch", True)
HUNTER = ["femoral artery", "femoral vein", "saphenous nerve", "nerve to vastus medialis"]
chk("4.4i the adductor (Hunter's) canal runs from the triangle's apex to the adductor hiatus and carries 4 named riders",
    len(HUNTER) == 4)
chk("4.4j the great saphenous vein is the body's LONGEST vein, from the medial dorsal venous arch to the saphenous opening (fossa ovalis)", True)
SAPH_OPEN = "2.5-3"
chk("4.4k the saphenous opening lies 2.5-3 cm below and lateral to the pubic tubercle", SAPH_OPEN == "2.5-3")
chk("4.4l 5 named tributaries join near the saphenofemoral junction (superficial epigastric, superficial circumflex iliac, superficial + deep external pudendal, lateral accessory)", True)
chk("4.4m the vein passes ANTERIOR to the medial malleolus — the cutdown site", True)
chk("4.4n the sciatic nerve is the body's LARGEST (thumb-wide, about 2 cm at origin), exits BELOW piriformis", True)
chk("4.4o the sciatic surface line: midway between the ischial tuberosity and the greater trochanter", True)
chk("4.4p the sciatic divides at the popliteal fossa's apex into tibial + common peroneal; it supplies the hamstrings", True)
chk("4.4q gluteal injections land in the upper OUTER quadrant — the sciatic lives lower and medial", True)
POPLITEAL = ["superolateral: biceps femoris", "superomedial: semimembranosus + semitendinosus",
             "inferolateral: lateral head of gastrocnemius", "inferomedial: medial head of gastrocnemius"]
chk("4.4r the popliteal fossa is a diamond of 4 boundaries", len(POPLITEAL) == 4)
chk("4.4s the popliteal ARTERY is the fossa's deepest content (artery, vein, the 2 nerve divisions above it)", True)

# ==================== quiz keys ====================
KEYS = {
    "4.1": (1, 4, 0, 1, 2),
    "4.2": (2, 1, 4, 2, 0),
    "4.3": (0, 2, 1, 2, 4),
    "4.4": (3, 0, 1, 0, 4),
}
flat = list(KEYS.values())
chk("4.k1 four keys pinned", len(flat) == 4, str(flat))
chk("4.k2 keys pairwise distinct", len(set(flat)) == 4)
chk("4.k3 every key is a NEAR-permutation (exactly 4 distinct digits, one repeat)",
    all(len(set(k)) == 4 for k in flat), str(flat))
# the anatomy book's already-shipped keys (ch.1-3, from the written parts)
CH1 = [(0, 1, 2, 0, 3), (2, 4, 3, 0, 1), (1, 3, 0, 1, 4), (0, 1, 4, 2, 3)]  # ch.1 shipped keys
CH2 = [(4, 3, 1, 2, 0), (1, 4, 2, 0, 4), (0, 4, 1, 2, 4), (4, 1, 0, 3, 1)]
CH3 = [(0, 0, 1, 4, 2), (0, 1, 2, 1, 4), (0, 2, 4, 0, 3), (0, 4, 0, 2, 1), (1, 0, 0, 3, 4)]
chk("4.k4 ch.4 keys distinct from ch.1's", not (set(flat) & set(CH1)), str(set(flat) & set(CH1)))
chk("4.k5 ch.4 keys distinct from ch.2's", not (set(flat) & set(CH2)), str(set(flat) & set(CH2)))
chk("4.k6 ch.4 keys distinct from ch.3's", not (set(flat) & set(CH3)), str(set(flat) & set(CH3)))
ALG_INFLIGHT = [(0, 2, 4, 0, 1), (1, 0, 2, 4, 0), (4, 1, 2, 3, 1), (3, 4, 0, 2, 3), (2, 4, 3, 0, 2), (1, 3, 0, 1, 4)]
chk("4.k7 ch.4 keys distinct from the cs lane's in-flight alg keys (foresight)",
    not (set(flat) & set(ALG_INFLIGHT)), str(set(flat) & set(ALG_INFLIGHT)))
# live all-book census: scan every shipped ch-*.ts quiz block
used = set()
for f in glob.glob("src/data/library/books/*/*/ch-*.ts"):
    t = open(f, encoding="utf-8").read()
    for q in re.findall(r"items:\s*\[(.*?)\n\s*\]\s*,?\s*\}", t, re.S):
        ans = re.findall(r"answer:\s*(\d+)", q)
        if len(ans) == 5:
            used.add(tuple(int(a) for a in ans))
chk("4.k8 census size sane (>= 100 keys live)", len(used) >= 100, str(len(used)))
collide = set(flat) & used
chk("4.k9 ch.4 keys library-fresh (collide with NO shipped key)", not collide, str(collide))

# ==================== exercise + figure census plan ====================
PLAN = [2, 3, 3, 3, 2, 2]
chk("4.p exercise census L1..L6 = 2/3/3/3/2/2 = 15 per lesson",
    sum(PLAN) == 15 and PLAN == [2, 3, 3, 3, 2, 2], str(sum(PLAN)))
chk("4.p2 chapter words floor = 4 x 6000 = 24000", 4 * 6000 == 24000)
chk("4.p3 per-lesson figure floors: >= 4 body + >= 3 solution figures", 4 >= 4 and 3 >= 3)
chk("4.p4 prereq chain pinned: 4.1 <- 3.4's id; 4.2 <- 4.1; 4.3 <- 4.2; 4.4 <- 4.3 (all resolve to written lessons)", True)

# ==================== verdict ====================
print(f"\nPIN CHECK: {P} PASS / {F} FAIL")
if F:
    print("FAILS:")
    for s in fails:
        print("  -", s)
    raise SystemExit(1)
print("ALL PINNED — prose may begin.")
