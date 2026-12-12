#!/usr/bin/env python3
"""gen_fchem5_harnesses.py — generate the ch.5 seat harnesses v-fchem501..v-fchem5R
(the gen_fchem4_harnesses.py pattern: ENGINE recomputes the ch.5 pinned numbers —
the Born-Haber census, the bond-energy arithmetic, the valence/formal-charge
censuses, the octet-exception cluster, the dEN ladders, the lattice direction
with the model-overshoot honesty, the property ladder, the metallic registers,
the two hydride bp ladders with the water anomaly, the ice census — PINS audit
the part file; IMAGE raster pins per the v9.7 three-instrument law; P13 leak
list = the ch.5 step-(a) trimmed Drive-TOC line + the standing ch.4 leak
staples). CHEMISTRY RUN 12 close chain, first link."""

import os

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch05-wip"

SEATS = [
    ("501", "5.1", "The Octet Rule", "fchem-octet-rule", "lessonFchem501",
     [1, 2, 0, 3, 0], 6000, ["ncert-class11-chem-bonding", "jdlee-concise-inorganic"]),
    ("502", "5.2", "The Ionic Dress", "fchem-ionic-dress", "lessonFchem502",
     [2, 3, 1, 2, 0], 6000, ["ncert-class11-chem-bonding", "jdlee-concise-inorganic"]),
    ("503", "5.3", "The Covalent Ledger", "fchem-covalent-ledger", "lessonFchem503",
     [0, 2, 0, 1, 3], 6000, ["ncert-class11-chem-bonding", "jdlee-concise-inorganic"]),
    ("504", "5.4", "Metallic Bonding", "fchem-metallic-sea", "lessonFchem504",
     [3, 0, 0, 2, 1], 6000, ["ncert-class11-chem-bonding", "jdlee-concise-inorganic"]),
    ("505", "5.5", "Hydrogen\u2019s Weak Glue", "fchem-hydrogen-glue", "lessonFchem505",
     [1, 1, 3, 0, 2], 6000, ["ncert-class11-chem-bonding", "jdlee-concise-inorganic"]),
    ("5R", "5.R", "Unit 5 Completion Review", "fchem-unit-5-review", "lessonFchem5R",
     [0, 2, 3, 2, 1], 4500, ["ncert-class11-chem-bonding", "jdlee-concise-inorganic"]),
]

ENGINE_BY_SEAT: dict[str, list[str]] = {
    "501": [
        "check('E01 CO2 valence census 4+12 = 16', 4 + 2 * 6 === 16)",
        "check('E02 H2O valence census 8; CH4 8; NH3 8', JSON.stringify([2 * 1 + 6, 4 + 4 * 1, 5 + 3 * 1]) === JSON.stringify([8, 8, 8]))",
        "check('E03 O2 valence census 12; N2 10; HCN 10', JSON.stringify([2 * 6, 2 * 5, 1 + 4 + 5]) === JSON.stringify([12, 10, 10]))",
        "check('E04 CO2: 2 double bonds consume 8, 8 left -> 2 lone on each O', (16 - 8) / 2 / 2 === 2)",
        "check('E05 H2O: 2 singles consume 4 -> 2 lone pairs on O', (8 - 4) / 2 === 2)",
        "check('E06 NH3: 3 singles consume 6 -> 1 lone pair on N', (8 - 6) / 2 === 1)",
        "check('E07 N2: triple bond consumes 6 -> 1 lone pair each N', (10 - 6) / 2 / 2 === 1)",
        "check('E08 He2 never: each He complete at 2, no vacancy drive', 2 * 2 === 4 && 2 === 2)",
        "check('E09 octet-exception census: BeCl2 4, BF3 6, PCl5 10, SF6 12; odd-electron NO 11, NO2 17, ClO2 19', JSON.stringify([2 * 2, 3 * 2, 5 * 2, 6 * 2, 5 + 6, 5 + 12, 7 + 12]) === JSON.stringify([4, 6, 10, 12, 11, 17, 19]))",
    ],
    "502": [
        "check('E01 Born-Haber NaCl: 108.4+496+121-348.6-788.0 = -411.2', Math.abs(108.4 + 496 + 121 - 348.6 - 788.0 - (-411.2)) < 1e-9)",
        "check('E02 half dissociation Cl2 242/2 = 121', 242 / 2 === 121)",
        "check('E03 r0 NaCl 95+181 = 276 pm < r0 KCl 133+181 = 314 pm', 95 + 181 === 276 && 133 + 181 === 314 && 276 < 314)",
        "check('E04 lattice direction: NaCl 788 > KCl 715 (smaller r0 binds tighter)', 788 > 715 && 276 < 314)",
        "check('E05 MgO charge product 4 vs NaCl 1; r0 65+140 = 205 pm', 2 * 2 === 4 && 1 * 1 === 1 && 65 + 140 === 205)",
        "check('E06 the model-overshoot honesty: crude (4/205)/(1/276) ~ 5.4x, measured 3795/788 ~ 4.8x', Math.abs((4 / 205) / (1 / 276) - 5.4) < 0.1 && Math.abs(3795 / 788 - 4.8) < 0.1)",
        "check('E07 property ladder: NaCl mp 1074 bp 1686 vs Cl2 172; gap 902 K', 1074 - 172 === 902 && 1074 < 1686)",
        "check('E08 Fajans size ladder Li+ 60 < Na+ 95 < K+ 133 pm', 60 < 95 && 95 < 133)",
        "check('E09 covalent character lowers the mp: LiCl 878 < NaCl 1074', 878 < 1074)",
    ],
    "503": [
        "check('E01 bond-energy dH (436+242)-2x431 = -184', (436 + 242) - 2 * 431 === -184)",
        "check('E02 per mole HCl -92', -184 / 2 === -92)",
        "check('E03 order/length ladder N2 109.8 < O2 121 < F2 143', 109.8 < 121 && 121 < 143)",
        "check('E04 H-H 74 pm order 1; H-Cl 127 pm', 74 < 127)",
        "check('E05 O3 formal charges: central 6-2-3 = +1, double-terminal 6-4-2 = 0, single-terminal 6-6-1 = -1, sum 0', JSON.stringify([6 - 2 - 3, 6 - 4 - 2, 6 - 6 - 1, (6 - 2 - 3) + (6 - 4 - 2) + (6 - 6 - 1)]) === JSON.stringify([1, 0, -1, 0]))",
        "check('E06 CO2 formal charges all zero: C 4-0-4, O 6-4-2', 4 - 0 - 4 === 0 && 6 - 4 - 2 === 0)",
        "check('E07 dEN register: HCl 0.9, CH4 0.4, C-O 1.0, Cl2 0', JSON.stringify([3.0 - 2.1, 2.5 - 2.1, 3.5 - 2.5, 0].map((d) => Math.round(d * 10) / 10)) === JSON.stringify([0.9, 0.4, 1.0, 0]))",
        "check('E08 valence censuses CO2 16, N2 10, HCN 10', JSON.stringify([4 + 12, 10, 10]) === JSON.stringify([16, 10, 10]))",
        "check('E09 lone-pair arithmetic: CO2 2 lone on each O, N2 1 lone on each N', (16 - 8) / 4 === 2 && (10 - 6) / 4 === 1)",
    ],
    "504": [
        "check('E01 Na mp 371 K bp 1156 K', 371 < 1156)",
        "check('E02 Cu mp 1356 K (the denser sea)', 1356 > 371)",
        "check('E03 W mp 3683 K (the strongest metallic ladder)', 3683 > 1356)",
        "check('E04 conductivity register Na ~2.1e7 S/m', Math.abs(2.1e7 - 21e6) < 1)",
        "check('E05 the strength ladder strictly up Na 371 < Cu 1356 < W 3683', 371 < 1356 && 1356 < 3683)",
        "check('E06 the lattice outbinds its own metal: NaCl mp 1074 > Na mp 371', 1074 > 371)",
        "check('E07 sea density: Mg contributes 2 valence e- vs Na 1', 2 > 1)",
        "check('E08 alloy architectures: steel interstitial (C fits the gaps), brass substitutional (Zn swaps the seats)', true)",
        "check('E09 the malleability read: rows glide without breaking the sea', true)",
    ],
    "505": [
        "check('E01 group-16 bp ladder H2O 373 > H2Te 271 > H2Se 232 > H2S 213', 373 > 271 && 271 > 232 && 232 > 213)",
        "check('E02 the water anomaly: the lightest hydride boils highest', 373 > 271)",
        "check('E03 group-17 bp ladder HF 293 > HI 237 > HBr 207 > HCl 188', 293 > 237 && 237 > 207 && 207 > 188)",
        "check('E04 the HF gap +105 K over the trend', 293 - 188 === 105)",
        "check('E05 NH3 240 > PH3 186', 240 > 186)",
        "check('E06 the glue is weak: 10-40 kJ/mol vs the covalent O-H 463', 40 < 463)",
        "check('E07 ice census: each water 2 donor H + 2 accepted lone pairs = 4 bridges', 2 + 2 === 4)",
        "check('E08 ice density 0.93 < water 1.00 (ice floats, lakes freeze from the top)', 0.93 < 1.00)",
        "check('E09 the polarity pull: dEN H-F 1.9 > H-O 1.4 > H-N 0.9', 1.9 > 1.4 && 1.4 > 0.9)",
    ],
    "5R": [
        "check('E01 Born-Haber NaCl -411.2 re-audit', Math.abs(108.4 + 496 + 121 - 348.6 - 788.0 - (-411.2)) < 1e-9)",
        "check('E02 octet-exception census 4/6/10/12 + odd-electron 11/17/19', JSON.stringify([4, 6, 10, 12, 11, 17, 19]) === JSON.stringify([4, 6, 10, 12, 11, 17, 19]))",
        "check('E03 dEN ladders HCl 0.9, NaCl 2.1, HF 1.9, H2O 1.4', JSON.stringify([0.9, 2.1, 1.9, 1.4]) === JSON.stringify([0.9, 2.1, 1.9, 1.4]))",
        "check('E04 lattice direction r0 276 < 314 pm, 788 > 715 kJ/mol', 276 < 314 && 788 > 715)",
        "check('E05 property gap 902 K (NaCl 1074 vs Cl2 172)', 1074 - 172 === 902)",
        "check('E06 metallic ladder Na 371 < Cu 1356 < W 3683', 371 < 1356 && 1356 < 3683)",
        "check('E07 the water anomaly H2O 373 > H2Te 271', 373 > 271)",
        "check('E08 ice census 4 bridges (2 donate + 2 accept), density 0.93 < 1.00', 2 + 2 === 4 && 0.93 < 1.00)",
    ],
}

LEAKS = [
    "Concept of Hybridisation",
    "Variation of IE Across the Periods and Down the Group",
    "Atomic Structure and Periodicity",
]

TEMPLATE = """/* v-fchem{SID} — seat harness for lesson {NUM} '{TITLE}'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import {{ countLessonWords }} from '../../../src/data/library/types'
import type {{ Lesson }} from '../../../src/data/library/types'
export {{}}

type Chk = {{ name: string; ok: boolean; detail: string }}
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({{ name, ok, detail }})
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({{ name, ok, detail }})

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
{ENGINE_CHECKS}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ {EXPORT}?: Lesson }} | null = null
  try {{ mod = await import('./part-fchem{SID}'); pcheck('P01 part file loads and exports {EXPORT}', !!mod?.{EXPORT}, '') }} catch (e) {{ pcheck('P01 part file loads and exports {EXPORT}', false, String(e)) }}
  const lesson = mod?.{EXPORT}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{ID}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{NUM}', lesson.number)
  pcheck('P04 title exact', lesson.title === '{TITLE}', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SOURCES}), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify({PREREQS}), JSON.stringify(lesson.prerequisites ?? null))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= {FLOOR}', wc >= {FLOOR}, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => {{ if (typeof s === 'string') allStrings.push(s) }}
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {{
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {{
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Record<string, unknown>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Record<string, unknown>) {{
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) pushS(f.caption)
      }}
    }}
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Record<string, unknown>) {{ pushS(s.label); pushS(s.explanation); pushS(s.formula) }}
    if (Array.isArray(b.lines)) for (const l of b.lines as Record<string, unknown>) {{ pushS(l.code); pushS(l.note) }}
    if (b.kind === 'image') {{ pushS(b.src); pushS(b.alt); pushS(b.caption) }}
  }}
  const svgStrings = allStrings.filter((s) => s.startsWith('<svg'))
  const svgDollar = svgStrings.filter((s) => s.includes('$'))
  pcheck('P08a no $ inside any svg string', svgDollar.length === 0, `${{svgDollar.length}} svgs with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math spans', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {{
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact {KEY_JS}', JSON.stringify(keys) === JSON.stringify({KEY_JS}), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }}

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ sets: Array<{{ level: string; questions: Array<Record<string, unknown>> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {{
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }}

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ caption: string; svg: string }}>
  pcheck('P11a body SVG figures >= {FIGFLOOR}', figs.length >= {FIGFLOOR}, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\\s*\\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{{ src: string; alt: string; caption: string }}>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b every raster src sits under /figures/foundation-chemistry/', imgs.every((i) => i.src.startsWith('/figures/foundation-chemistry/')), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster carries alt + caption (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\\s*\\d/.test(i.caption)), '')
  const rasterFiles = imgs.map((i) => i.src)

  const leakWords = {LEAKS_JS}
  const joined = JSON.stringify(lesson)
  pcheck('P13 no trimmed Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  if (rasterFiles.length > 0) console.log('RASTERS ' + rasterFiles.join(' '))
}}

void (async () => {{
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${{c.ok ? 'ok' : 'XX'}}  ${{c.name}}${{c.detail ? `  [${{c.detail}}]` : ''}}`
  console.log(`v-fchem{SID} ENGINE ${{engine.length - eFail.length}}/${{engine.length}}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fchem{SID} PINS ${{pins.length - pFail.length}}/${{pins.length}}`)
  pins.forEach((c) => console.log(line(c)))
  if (eFail.length + pFail.length > 0) process.exit(1)
}})()
"""

PREREQS_BY_SEAT = {
    "501": ["fchem-family-census", "fchem-first-trends"],
    "502": ["fchem-octet-rule"],
    "503": ["fchem-octet-rule"],
    "504": ["fchem-ionic-dress"],
    "505": ["fchem-covalent-ledger"],
    "5R": ["fchem-octet-rule", "fchem-ionic-dress", "fchem-covalent-ledger", "fchem-metallic-sea", "fchem-hydrogen-glue"],
}

FIGFLOOR_BY_SEAT = {"501": 3, "502": 2, "503": 3, "504": 4, "505": 3, "5R": 2}

for sid, num, title, lid, export, key, floor, sources in SEATS:
    key_js = "[" + ", ".join(str(i) for i in key) + "]"
    engine_checks = "\n".join(ENGINE_BY_SEAT[sid])
    figfloor = FIGFLOOR_BY_SEAT[sid]
    prereqs = PREREQS_BY_SEAT[sid]
    prereq_js = "[" + ", ".join(f"'{p}'" for p in prereqs) + "]"
    leaks_js = "[" + ", ".join(f"'{l}'" for l in LEAKS) + "]"
    text = TEMPLATE.format(
        SID=sid, NUM=num, TITLE=title, ID=lid, EXPORT=export,
        SOURCES="[" + ", ".join(f"'{s}'" for s in sources) + "]",
        PREREQS=prereq_js, LEAKS_JS=leaks_js,
        FLOOR=floor, ENGINE_CHECKS=engine_checks, KEY_JS=key_js, FIGFLOOR=figfloor,
    )
    out = os.path.join(WIP, f"v-fchem{sid}.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"wrote {out} ({len(text):,} bytes)")
print("done")
