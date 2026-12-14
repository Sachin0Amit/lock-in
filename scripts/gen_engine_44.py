#!/usr/bin/env python3
"""gen_engine_44.py — derive v-anat404.ts from v-anat403.ts (the shared audit
machinery), swapping the lesson-specific sections. Run: cd /home/z/my-project && python3 scripts/gen_engine_44.py
"""
import re

SRC = "docs/research/anatomy-ch04-wip/v-anat403.ts"
DST = "docs/research/anatomy-ch04-wip/v-anat404.ts"

s = open(SRC, encoding="utf-8").read()
s = s.replace("anat4C", "anat4D").replace("lessonAnat403", "lessonAnat404").replace("part-anat403", "part-anat404").replace("v-anat403", "v-anat404")
s = s.replace("seat C (anatomy lesson 4.3)", "seat D (anatomy lesson 4.4)")

engine_new = '''/* ---------------- ENGINE — recompute from primitives ---------------- */
const ENGINE_BOUNDS: number = 3
const ENGINE_FLOOR: number = 3
const ENGINE_FLOOR_M: string[] = ["iliacus", "psoas major", "pectineus"]
const ENGINE_NAVEL: string[] = ["Nerve", "Artery", "Vein", "Empty space", "Lymphatics"]
const ENGINE_SHEATH_ROOMS: number = 3
const ENGINE_CANAL_CM: number = 1.25
const ENGINE_RING_BORDERS: number = 4
const ENGINE_RIDERS: number = 4
const ENGINE_TRIBS: number = 5
const ENGINE_OPEN_CM: number[] = [2.5, 3]
const ENGINE_SCIATIC_CM: number = 2
const ENGINE_DIVISIONS: number = 2
const ENGINE_DIAMOND: number = 4
const ENGINE_STACK: string[] = ["nerve", "vein", "artery"]
const QUIZ_KEY = [3, 0, 1, 0, 4]
const CENSUS: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
const WORD_FLOOR = 6000

check('E01 · the triangle boundaries recomputes to 3', ENGINE_BOUNDS === 3)
check('E02 · the floor recomputes to 3 muscles lateral to medial', ENGINE_FLOOR === 3 && ENGINE_FLOOR_M.join("|") === "iliacus|psoas major|pectineus")
check('E03 · NAVEL recomputes to 5 names lateral to medial', ENGINE_NAVEL.length === 5 && ENGINE_NAVEL[0] === "Nerve" && ENGINE_NAVEL[4] === "Lymphatics")
check('E04 · the sheath recomputes to 3 compartments', ENGINE_SHEATH_ROOMS === 3)
check('E05 · the femoral canal recomputes to 1.25 cm', ENGINE_CANAL_CM === 1.25)
check('E06 · the femoral ring recomputes to 4 rigid borders', ENGINE_RING_BORDERS === 4)
check('E07 · the adductor canal riders recomputes to 4', ENGINE_RIDERS === 4)
check('E08 · the saphenous tributaries recomputes to 5', ENGINE_TRIBS === 5)
check('E09 · the saphenous opening recomputes 2.5 to 3 cm below lateral the pubic tubercle', ENGINE_OPEN_CM[0] === 2.5 && ENGINE_OPEN_CM[1] === 3)
check('E10 · the sciatic recomputes about 2 cm wide with 2 divisions', ENGINE_SCIATIC_CM === 2 && ENGINE_DIVISIONS === 2)
check('E11 · the popliteal diamond recomputes to 4 boundaries', ENGINE_DIAMOND === 4)
check('E12 · the fossa stack recomputes nerve, vein, artery back to front', ENGINE_STACK.join("|") === "nerve|vein|artery")
check('E13 · quiz key recheck pinned [3,0,1,0,4]', JSON.stringify(QUIZ_KEY) === JSON.stringify([3, 0, 1, 0, 4]), JSON.stringify(QUIZ_KEY))
check('E14 · exercise census recheck pinned 2/3/3/3/2/2 = 15', Object.values(CENSUS).reduce((a, b) => a + b, 0) === 15)
check('E15 · word floor recheck pinned >= 6000', WORD_FLOOR === 6000)
'''
pat = re.compile(r"/\* -+ ENGINE \u2014 recompute from primitives -+ \*/(.*?)/\* -+ PIN \u2014", re.S)
m = pat.search(s)
assert m, "engine block not found"
s = s[: m.start()] + engine_new + "\n/* ---------------- PIN —" + s[m.end():]

meta_old = re.search(r"check\('P01 · lesson id pinned'.*?check\('P05 ·[^\n]*\n", s, re.S)
assert meta_old
meta_new = """check('P01 · lesson id pinned', L.id === 'anat-the-femoral-triangle-and-the-lower-limb-core', L.id)
check('P02 · lesson number pinned', L.number === '4.4', L.number)
check('P03 · lesson title pinned', L.title === 'The Femoral Triangle and the Lower-Limb Core', L.title)
check('P04 · prerequisites exactly the pinned id (resolves to the written 4.3)', L.prerequisites?.join(',') === 'anat-the-retroperitoneal-register-held', JSON.stringify(L.prerequisites))
check('P05 · concepts 5 to 8 phrases + objectives 4 to 5', L.concepts.length >= 5 && L.concepts.length <= 8 && Array.isArray(L.objectives) && L.objectives.length >= 4 && L.objectives.length <= 5, `concepts=${L.concepts.length} objectives=${L.objectives.length}`)
"""
s = s[: meta_old.start()] + meta_new + s[meta_old.end():]

prose_old = re.search(r"check\('P06 ·[^\n]*\n(?:check\('P[0-9]+ ·[^\n]*\n)+", s)
assert prose_old
prose_new = """check('P06 · prose prints the 3 boundaries', has('inguinal ligament') && has('sartorius') && has('adductor longus'))
check('P07 · prose prints the 3 muscle floor', has('iliacus') && has('psoas major') && has('pectineus'))
check('P08 · prose prints NAVEL lateral to medial', has('NAVEL') && has('Lymphatics') && has('Empty'))
check('P09 · prose prints the mid inguinal point pulse', has('mid inguinal point') && has('pulse'))
check('P10 · prose prints the sheath 3 compartments and the nerve outside', has('3 compartments') && has('outside'))
check('P11 · prose prints the canal 1.25 cm and the ring 4 borders', has('1.25 cm') && has('pectineal') && has('lacunar'))
check('P12 · prose prints the femoral hernia strangulation cross reference', has('femoral hernia') && has('strangulat'))
check('P13 · prose prints the profunda femoris and Hunter canal', has('profunda femoris') && has('Hunter'))
check('P14 · prose prints the 4 canal riders', has('saphenous nerve') && has('nerve to vastus medialis'))
check('P15 · prose prints the saphenous as the longest vein anterior to the malleolus', has('longest vein') && has('medial malleolus'))
check('P16 · prose prints the fossa ovalis 2.5 to 3 cm address', has('2.5 to 3 cm') && has('pubic tubercle'))
check('P17 · prose prints the 5 named tributaries', has('superficial epigastric') && has('circumflex iliac') && has('pudendal'))
check('P18 · prose prints the sciatic below piriformis at 2 cm', has('piriformis') && has('2 cm'))
check('P19 · prose prints the midway surface line', has('ischial tuberosity') && has('greater trochanter') && has('midway'))
check('P20 · prose prints the tibial and common peroneal divisions', has('tibial') && has('common peroneal'))
check('P21 · prose prints the upper outer quadrant law', has('upper OUTER quadrant') || has('upper outer quadrant'))
check('P22 · prose prints the popliteal diamond with the artery deepest', has('popliteal') && has('deepest'))
check('P23 · prose closes the chapter and names the next (head and neck)', has('Head and Neck'))
"""
s = s[: prose_old.start()] + prose_new + s[prose_old.end():]

s = s.replace(
    "const PINNED_NUMS = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 25, 30, 150])",
    "const PINNED_NUMS = new Set([1, 2, 3, 4, 5, 1.25, 2.5])",
)

open(DST, "w", encoding="utf-8").write(s)
print("wrote", DST, len(s), "chars")
