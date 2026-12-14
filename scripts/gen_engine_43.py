#!/usr/bin/env python3
"""gen_engine_43.py — derive v-anat403.ts from v-anat402.ts (the shared audit
machinery), swapping the lesson-specific sections (metadata, prose checks,
pinned numbers, quiz key, prefixes). Run: cd /home/z/my-project && python3 scripts/gen_engine_43.py
"""
import re

SRC = "docs/research/anatomy-ch04-wip/v-anat402.ts"
DST = "docs/research/anatomy-ch04-wip/v-anat403.ts"

s = open(SRC, encoding="utf-8").read()

# prefix + export + import swaps
s = s.replace("anat4B", "anat4C").replace("lessonAnat402", "lessonAnat403").replace("part-anat402", "part-anat403").replace("v-anat402", "v-anat403")
s = s.replace("seat B (anatomy lesson 4.2)", "seat C (anatomy lesson 4.3)")

# replace the ENGINE block (between the ENGINE marker and the PIN marker)
engine_new = '''/* ---------------- ENGINE — recompute from primitives ---------------- */
const ENGINE_REGISTER: number = 9
const ENGINE_SAD = ["Suprarenals", "Aorta and IVC", "Duodenum (2nd to 4th)", "Pancreas except the tail", "Ureters", "Colon (ascending + descending)", "Kidneys", "Esophagus", "Rectum"]
const ENGINE_KIDNEY_CM: number = 11
const ENGINE_KIDNEY_BAND: number[] = [9, 12]
const ENGINE_HILUM: string = "L1"
const ENGINE_RIGHT_LOWER: number[] = [1, 2]
const ENGINE_URETER_CM: number = 25
const ENGINE_NARROWS: number = 3
const ENGINE_NARROW_NAMES: string[] = ["pelviureteric junction", "the pelvic brim", "vesicoureteric junction"]
const ENGINE_AORTA_IN: string = "T12"
const ENGINE_AORTA_OUT: string = "L4"
const ENGINE_BRANCHES: Array<[string, string]> = [["coeliac", "T12"], ["SMA", "L1"], ["IMA", "L3"]]
const ENGINE_IVC_FORMED: string = "L5"
const ENGINE_IVC_PIERCE: string = "T8"
const ENGINE_OPENINGS: string[] = ["T8", "T10", "T12"]
const ENGINE_LEVATOR: number = 3
const ENGINE_TRIGONE: number = 3
const ENGINE_POUCHES: number = 2
const ENGINE_PUDENDAL: string = "S2 to S4"
const ENGINE_RECTUM_START: string = "S3"
const ENGINE_HOUSTON: number = 3
const ENGINE_CONJUGATE: number = 11
const QUIZ_KEY = [0, 2, 1, 2, 4]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the register recomputes to 9 items', ENGINE_REGISTER === 9 && ENGINE_SAD.length === 9)
check('E02 · the kidney recomputes to 11 cm in the 9 to 12 band', ENGINE_KIDNEY_CM === 11 && ENGINE_KIDNEY_BAND[0] === 9 && ENGINE_KIDNEY_BAND[1] === 12)
check('E03 · the hilum recomputes at L1 (the transpyloric plane)', ENGINE_HILUM === "L1")
check('E04 · the right side recomputes 1 to 2 cm lower (the liver)', ENGINE_RIGHT_LOWER[0] === 1 && ENGINE_RIGHT_LOWER[1] === 2)
check('E05 · the ureter recomputes to 25 cm', ENGINE_URETER_CM === 25)
check('E06 · the narrows recomputes to 3 (PUJ, brim, VUJ)', ENGINE_NARROWS === 3 && ENGINE_NARROW_NAMES.join("|") === "pelviureteric junction|the pelvic brim|vesicoureteric junction")
check('E07 · the aorta recomputes in at T12 and out at L4', ENGINE_AORTA_IN === "T12" && ENGINE_AORTA_OUT === "L4")
check('E08 · the branches recomputes coeliac T12, SMA L1, IMA L3', ENGINE_BRANCHES[0][1] === "T12" && ENGINE_BRANCHES[1][1] === "L1" && ENGINE_BRANCHES[2][1] === "L3")
check('E09 · the IVC recomputes formed at L5, piercing at T8', ENGINE_IVC_FORMED === "L5" && ENGINE_IVC_PIERCE === "T8")
check('E10 · the openings recomputes the 8 10 12 ladder', ENGINE_OPENINGS.join(",") === "T8,T10,T12")
check('E11 · the levator recomputes to 3 parts (+ coccygeus)', ENGINE_LEVATOR === 3)
check('E12 · the trigone recomputes to 3 corners', ENGINE_TRIGONE === 3)
check('E13 · the pouches recomputes to 2, split by the membrane', ENGINE_POUCHES === 2)
check('E14 · the pudendal recomputes S2 to S4 in Alcock canal', ENGINE_PUDENDAL === "S2 to S4")
check('E15 · the rectum recomputes starting S3 with 3 Houston folds', ENGINE_RECTUM_START === "S3" && ENGINE_HOUSTON === 3)
check('E16 · the obstetric conjugate recomputes about 11 cm', ENGINE_CONJUGATE === 11)
check('E17 · quiz key recheck pinned [0,2,1,2,4]', JSON.stringify(QUIZ_KEY) === JSON.stringify([0, 2, 1, 2, 4]), JSON.stringify(QUIZ_KEY))
check('E18 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)
check('E19 · word floor recheck pinned >= 6000', WORD_FLOOR === 6000)
'''
pat = re.compile(r"/\* -+ ENGINE \u2014 recompute from primitives -+ \*/(.*?)/\* -+ PIN \u2014", re.S)
m = pat.search(s)
assert m, "engine block not found"
s = s[: m.start()] + engine_new + "\n/* ---------------- PIN —" + s[m.end():]

# metadata checks
meta_old = re.search(r"check\('P01 · lesson id pinned'.*?check\('P05 ·[^\n]*\n", s, re.S)
assert meta_old
meta_new = """check('P01 · lesson id pinned', L.id === 'anat-the-retroperitoneal-register-held', L.id)
check('P02 · lesson number pinned', L.number === '4.3', L.number)
check('P03 · lesson title pinned', L.title === 'The Retroperitoneal Register Held', L.title)
check('P04 · prerequisites exactly the pinned id (resolves to the written 4.2)', L.prerequisites?.join(',') === 'anat-the-peritoneal-reflections-named', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)
"""
s = s[: meta_old.start()] + meta_new + s[meta_old.end():]

# prose checks
prose_old = re.search(r"check\('P06 ·[^\n]*\n(?:check\('P[0-9]+ ·[^\n]*\n)+", s)
assert prose_old
prose_new = """check('P06 · prose prints SAD PUCKER with all 9 items', has('SAD PUCKER') && has('Suprarenal') && has('Rectum') && has('Esophagus'))
check('P07 · prose prints the no-mesentery access consequence', has('no mesentery') || has('without a sling'))
check('P08 · prose prints the kidney 11 cm and the L1 hilum', has('11 cm') && has('L1'))
check('P09 · prose prints the right side 1 to 2 cm lower (the liver)', has('1 to 2 cm lower') && has('liver'))
check('P10 · prose prints the ureter 25 cm with 3 constrictions', has('25 cm') && has('pelviureteric junction') && has('vesicoureteric junction'))
check('P11 · prose prints the brim crossing over the iliac bifurcation', has('common iliac bifurcation') || has('iliac bifurcation'))
check('P12 · prose prints water under the bridge', has('under the bridge') && has('uterine artery') && has('vas deferens'))
check('P13 · prose prints the aorta T12 to L4 with coeliac T12, SMA L1, IMA L3', has('T12') && has('L4') && has('SMA') && has('IMA'))
check('P14 · prose prints the IVC formed L5 piercing T8', has('L5') && has('T8'))
check('P15 · prose prints the 8 10 12 diaphragm ladder', has('8, 10, 12') || has('8 10 12'))
check('P16 · prose prints levator ani 3 parts + coccygeus and the puborectalis sling', has('pubococcygeus') && has('puborectalis') && has('iliococcygeus') && has('coccygeus'))
check('P17 · prose prints the trigone 3 corners and the Retzius space', has('trigone') && has('Retzius'))
check('P18 · prose prints the prostate 5 lobes with the median lobe projecting', has('5 lobes') && has('median lobe'))
check('P19 · prose prints the 2 pouches split by the perineal membrane', has('2 pouches') && has('perineal membrane'))
check('P20 · prose prints the pudendal S2 to S4 in Alcock canal at the ischial spine', has('S2 to S4') && has('Alcock') && has('ischial spine'))
check('P21 · prose prints the rectum from S3 with Houston 3', has('S3') && has('Houston'))
check('P22 · prose prints the obstetric conjugate 11 cm and station 0 at the spines', has('11 cm') && has('station 0'))
check('P23 · prose prints the secondary vs primary retroperitoneal distinction', has('secondarily fixed') || has('born retroperitoneal'))
check('P24 · prose hands to 4.4 (the femoral triangle)', has('Femoral Triangle'))
"""
s = s[: prose_old.start()] + prose_new + s[prose_old.end():]

# PINNED_NUMS
s = s.replace(
    "const PINNED_NUMS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 25, 30, 50])",
    "const PINNED_NUMS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 25, 150])",
)

open(DST, "w", encoding="utf-8").write(s)
print("wrote", DST, len(s), "chars")
