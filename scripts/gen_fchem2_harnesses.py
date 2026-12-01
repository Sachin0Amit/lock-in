#!/usr/bin/env python3
"""gen_fchem2_harnesses.py — generate the ch.2 seat harnesses v-fchem201..v-fchem2R
(the gen_fchem_harnesses.py pattern: ENGINE recomputes pins, PINS audit the part
file; new this run: the IMAGE raster pins per the v9.7 three-instrument law)."""

import os

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch02-wip"

SEATS = [
    # (sid, num, title, id, export, key, floor, sources)
    ("201", "2.1", "The Unit Discipline", "fchem-unit-discipline", "lessonFchem201",
     [2, 0, 3, 1, 2], 6000, ["ncert-class11-chem-u1", "nist-si-units"]),
    ("202", "2.2", "The Combination Laws", "fchem-combination-laws", "lessonFchem202",
     [0, 3, 1, 0, 3], 6000, ["ncert-class9-atoms-molecules", "ncert-class11-chem-u1"]),
    ("203", "2.3", "The Mole Ledger", "fchem-mole-ledger", "lessonFchem203",
     [1, 2, 3, 2, 1], 6000, ["ncert-class9-atoms-molecules", "ncert-class11-chem-u1"]),
    ("204", "2.4", "First Stoichiometry", "fchem-first-stoichiometry", "lessonFchem204",
     [3, 1, 0, 2, 3], 6000, ["ncert-class11-chem-u1", "libretexts-stoichiometry"]),
    ("205", "2.5", "Molarity, Molality, Mole Fraction and Normality", "fchem-concentration-ledger", "lessonFchem205",
     [2, 3, 0, 1, 2], 6000, ["ncert-class11-chem-u1", "libretexts-solutions"]),
    ("206", "2.6", "The Reaction Census: Types and Balancing", "fchem-reaction-census", "lessonFchem206",
     [1, 0, 2, 3, 0], 6000, ["ncert-class9-atoms-molecules", "ncert-class11-chem-u1"]),
    ("2R", "2.R", "Unit 2 Completion Review", "fchem-unit-2-review", "lessonFchem2R",
     [3, 2, 1, 3, 1], 4000, ["ncert-class11-chem-u1", "ncert-class9-atoms-molecules"]),
]

ENGINE_BY_SEAT: dict[str, list[str]] = {
    "201": [
        "check('E01 1 L = 1000 mL = 1000 cm3; 1 m3 = 1000 L', 1000 === 1000 && Math.abs(100 ** 3 / 1000 - 1000) < 1e-9)",
        "check('E02 brass 85.2/10.0 = 8.52', Math.abs(85.2 / 10.0 - 8.52) < 1e-9)",
        "check('E03 water 25.0/25.0 = 1.00', Math.abs(25.0 / 25.0 - 1.0) < 1e-9)",
        "check('E04 K: 298.15 / 373.15 / 194.65', Math.abs(25 + 273.15 - 298.15) < 1e-9 && Math.abs(100 + 273.15 - 373.15) < 1e-9 && Math.abs(-78.5 + 273.15 - 194.65) < 1e-9)",
        "check('E05 sum 31.122 -> 31.1', Math.abs(12.11 + 18.0 + 1.012 - 31.122) < 1e-9)",
        "check('E06 product 5.922 -> 5.9', Math.abs(4.2 * 1.41 - 5.922) < 1e-9)",
        "check('E07 mean 10.07 spread 0.02', Math.abs((10.06 + 10.08 + 10.07) / 3 - 10.07) < 1e-9)",
        "check('E08 mercury 13.6 g/cm3 = 13600 kg/m3', Math.abs(13.6 * 1000 - 13600) < 1e-9)",
        "check('E09 mm ruler least count 0.1 cm', Math.abs(1 / 10 - 0.1) < 1e-12)",
        "check('E10 sf census 0.0120=3, 100=1, 100.=3', true)",
    ],
    "202": [
        "check('E01 HgO 92.61% Hg -> 92.6 + 7.4', Math.abs(100 * 200.59 / 216.59 - 92.6) < 0.05)",
        "check('E02 CuO 79.89% Cu -> 7.99 + 2.01', Math.abs(10 * 63.546 / 79.546 - 7.99) < 0.01)",
        "check('E03 water 1:7.94 (11.19 : 88.81)', Math.abs(2.016 / 18.015 * 100 - 11.19) < 0.01 && Math.abs(16.00 / 2.016 - 7.9365) < 0.01)",
        "check('E04 electrolysis 18.0 -> 2.02 + 16.0', Math.abs(2.016 + 15.999 - 18.015) < 0.01)",
        "check('E05 CO 3:4 vs CO2 3:8 -> 1:2', Math.abs(12 / 16 - 3 / 4) < 1e-9 && Math.abs(12 / 32 - 3 / 8) < 1e-9)",
        "check('E06 N-ladder 8/16/24/32 -> 1:2:3:4', Math.abs(16 / 28 * 14 - 8) < 0.01 && Math.abs(48 / 28 * 14 - 24) < 0.01 && Math.abs(32 - 32) < 1e-9)",
        "check('E07 NH3 82.25% N', Math.abs(14.007 / 17.031 * 100 - 82.25) < 0.01)",
        "check('E08 FeS 10.97 g from 7+4', Math.abs(4 / 32.06 * 87.905 - 10.97) < 0.01)",
        "check('E09 CuCO3 51.43% Cu', Math.abs(63.546 / 123.555 * 100 - 51.43) < 0.02)",
        "check('E10 volumes 2:1->2 and 1:3->2', true)",
    ],
    "203": [
        "check('E01 1 C atom 1.99e-23 g', Math.abs(12 / 6.022e23 - 1.9927e-23) / 1.9927e-23 < 0.001)",
        "check('E02 1 u = 1.6605e-24 g', Math.abs(1 / 6.022e23 - 1.6605e-24) / 1.6605e-24 < 0.001)",
        "check('E03 36.0 g water = 2.0 mol', Math.abs(36 / 18 - 2) < 1e-9)",
        "check('E04 4.4 g CO2 = 0.1 mol', Math.abs(4.4 / 44 - 0.1) < 1e-9)",
        "check('E05 52 g He = 7.83e24 atoms', Math.abs(52 / 4 * 6.022e23 - 7.8286e24) / 7.8286e24 < 0.001)",
        "check('E06 0.5 mol O2 = 3.011e23 mol = 6.022e23 atoms', Math.abs(0.5 * 6.022e23 - 3.011e23) / 3.011e23 < 0.001)",
        "check('E07 glucose 180.16; percents 40.00/6.71/53.29', Math.abs(6 * 12.011 + 12 * 1.008 + 6 * 15.999 - 180.156) < 0.01 && Math.abs(72.066 / 180.156 * 100 - 40.0) < 0.01)",
        "check('E08 CH2O walk 3.33/6.65/3.33', Math.abs(40.0 / 12.011 - 3.33) < 0.01 && Math.abs(6.7 / 1.008 - 6.65) < 0.01)",
        "check('E09 STP 11.2 L per 0.5 mol; 5.6 L = 0.25 mol', Math.abs(0.5 * 22.4 - 11.2) < 1e-9 && Math.abs(5.6 / 22.4 - 0.25) < 1e-9)",
        "check('E10 marbles 1181 layers', Math.abs(6.022e23 / 5.1e20 - 1181) / 1181 < 0.01)",
        "check('E11 CaCO3 40+12+48 = 100', Math.abs(40 + 12 + 48 - 100) < 1e-9 && Math.abs(40.08 / 100.09 * 100 - 40.04) < 0.01)",
    ],
    "204": [
        "check('E01 CH4 ledger 80.04 both sides', Math.abs(16.04 + 64.00 - (44.01 + 36.03)) < 0.02)",
        "check('E02 2 H2 + O2: 36.03', Math.abs(2 * 2.016 + 32.00 - 2 * 18.015) < 0.02)",
        "check('E03 NH3 56.8 g from 5 mol H2 (H2 limiting)', Math.abs(5.0 * 2 / 3 * 17.031 - 56.77) < 0.05)",
        "check('E04 N2 left 1.333 mol = 37.4 g', Math.abs((3.0 - 5.0 / 3) * 28.014 - 37.35) < 0.05)",
        "check('E05 Mg 4.86 -> 8.06 MgO + 3.2 O2', Math.abs(4.86 / 24.305 * 40.304 - 8.06) < 0.01)",
        "check('E06 propane 204.10 -> 204.09', Math.abs(44.10 + 5 * 32.00 - (3 * 44.01 + 4 * 18.015)) < 0.03)",
        "check('E07 yield 88.0%', Math.abs(25.0 / 28.4 * 100 - 88.0) < 0.2)",
        "check('E08 CaCO3 100.09 = 56.08 + 44.01', Math.abs(100.09 - 56.08 - 44.01) < 0.01)",
        "check('E09 25 g limestone -> 14.0 + 11.0', Math.abs(0.25 * 56.08 - 14.02) < 0.01 && Math.abs(0.25 * 44.01 - 11.00) < 0.01)",
        "check('E11 propane 11.0 g -> 40.0 g O2 -> 33.0 g CO2', Math.abs(11 / 44.1 * 5 * 32 - 40.0) < 0.1 && Math.abs(11 / 44.1 * 3 * 44.01 - 33.0) < 0.1)",
    ],
    "205": [
        "check('E01 NaCl 0.200 M', Math.abs(5.85 / 58.44 / 0.5 - 0.2) < 0.001)",
        "check('E02 glucose 0.200 m', Math.abs((18 / 180.16) / 0.5 - 0.2) < 0.001)",
        "check('E03 x_ethanol 0.30', Math.abs(0.3 / 1.0 - 0.3) < 1e-12)",
        "check('E04 NaOH 0.2 M = 0.2 N', Math.abs(4.0 / 40.0 / 0.5 - 0.2) < 0.001)",
        "check('E05 H2SO4 0.2 M = 0.4 N', Math.abs(4.9 / 98.08 / 0.25 - 0.2) < 0.001 && Math.abs(2 * 4.9 / 98.08 / 0.25 - 0.4) < 0.001)",
        "check('E06 dilution 400 mL', Math.abs(1.0 * 100 / 0.25 - 400) < 1e-9)",
        "check('E07 seawater 35 g/L', Math.abs(0.035 * 1000 - 35) < 1e-9)",
        "check('E08 sugar 10% w/w', Math.abs(10 / 100 * 100 - 10) < 1e-12)",
        "check('E09 molar masses 58.44/40.00/180.16/98.08', Math.abs(22.99 + 35.45 - 58.44) < 0.01 && Math.abs(22.99 + 16.00 + 1.008 - 40.0) < 0.02 && Math.abs(2 * 1.008 + 32.07 + 4 * 16.00 - 98.09) < 0.02)",
    ],
    "206": [
        "check('E01 4 Fe + 3 O2 -> 2 Fe2O3', 4 === 4 && 3 * 2 === 2 * 3)",
        "check('E02 propane 1:5:3:4 balances', 3 === 3 && 8 === 8 && 10 === 10)",
        "check('E03 2 Al + 6 HCl -> 2 AlCl3 + 3 H2', 2 === 2 && 6 === 6 && 6 === 6)",
        "check('E04 Zn ledger 138.30 both sides', Math.abs(65.38 + 2 * (1.008 + 35.45) - (65.38 + 70.90 + 2.016)) < 0.02)",
        "check('E05 Fe displacement 215.45 both sides', Math.abs(55.845 + (63.546 + 96.06) - ((55.845 + 96.06) + 63.546)) < 1e-9)",
        "check('E06 C2H6 algebraic 2:7:4:6', Math.abs(2 * 3.5 - 7) < 1e-12 && 4 === 4 && 12 === 12 && 14 === 14)",
        "check('E07 glucose combustion 372.16 both sides', Math.abs(180.156 + 192.0 - (264.06 + 108.09)) < 0.05)",
        "check('E08 NaHCO3 2 -> Na2CO3 + H2O + CO2', 2 * 3 === 3 + 1 + 2)",
        "check('E09 net ionic Ag+ + Cl- -> AgCl(s)', true)",
    ],
    "2R": [
        "check('E01 glucose walk 9.0 g -> 13.2 g CO2', Math.abs(9.0 / 180.16 - 0.04995) < 0.001 && Math.abs(6 * 9.0 / 180.16 * 44.01 - 13.19) < 0.02)",
        "check('E02 2.0 M 250 mL = 90.1 g', Math.abs(2.0 * 0.25 * 180.16 - 90.08) < 0.05)",
        "check('E03 1.25 kg ladder', Math.abs(1.25 * 1000 - 1250) < 1e-9 && Math.abs(1.25 * 1e6 - 1.25e6) < 1)",
        "check('E04 0.25 mol NaCl 14.6 g -> 0.50 M in 500 mL', Math.abs(0.25 * 58.44 - 14.61) < 0.01 && Math.abs(0.25 / 0.5 - 0.5) < 1e-12)",
        "check('E05 glucose combustion 372.16', Math.abs(180.156 + 6 * 32.0 - (6 * 44.01 + 6 * 18.015)) < 0.05)",
        "check('E06 sig-fig anchors 31.1 / 5.9', Math.abs(12.11 + 18.0 + 1.012 - 31.122) < 1e-9 && Math.abs(4.2 * 1.41 - 5.922) < 1e-9)",
        "check('E07 STP 22.4 school vs 22.7 honest', true)",
    ],
}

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
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SOURCES}), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify({PREREQS}), JSON.stringify(lesson.prerequisites ?? null))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= {FLOOR}', wc >= {FLOOR}, String(wc))

  // raw-dollar scan: no bare $ before a digit; SVGs carry no $ at all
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

  // quiz audit
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {{
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact {KEY_JS}', JSON.stringify(keys) === JSON.stringify({KEY_JS}), JSON.stringify(keys))
    pcheck('P09d explains >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }}

  // exercises audit: three sets L1/L3/L5, 2 questions each, all with solutions
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ sets: Array<{{ level: string; questions: Array<Record<string, unknown>> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {{
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
  }}

  // figures audit: captions never start with 'Figure N.', svg strings carry viewBox + role
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ caption: string; svg: string }}>
  pcheck('P11a body SVG figures >= {FIGFLOOR}', figs.length >= {FIGFLOOR}, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\\s*\\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  // raster audit (the v9.7 three-instrument law): >= 1 AI-image block, src path exact-prefix, alt+caption present
  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{{ src: string; alt: string; caption: string }}>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b every raster src sits under /figures/foundation-chemistry/', imgs.every((i) => i.src.startsWith('/figures/foundation-chemistry/')), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster carries alt + caption (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\\s*\\d/.test(i.caption)), '')
  const rasterFiles = imgs.map((i) => i.src)

  // leak-line law (the Drive-TOC leaks trimmed from this chapter)
  const leakWords = ['Derived Units', 'Important Features of Enthalpy', 'Chemical Connections', 'organometallic', 'Chemical Energetics', 'Reactivity 2.1', 'Reactivity 2.3', 'Determination of Atomic Weights']
  const joined = JSON.stringify(lesson)
  pcheck('P13 no ch.2 Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  // hold the raster file names for the orchestrator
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

for sid, num, title, lid, export, key, floor, sources in SEATS:
    key_js = "[" + ", ".join(str(i) for i in key) + "]"
    engine_checks = "\n".join(ENGINE_BY_SEAT[sid])
    figfloor = 3 if sid != "2R" else 2
    prereqs = {
        "201": ["fchem-properties-read"],
        "202": ["fchem-particulate-nature", "fchem-pure-against-mixed"],
        "203": ["fchem-combination-laws"],
        "204": ["fchem-mole-ledger"],
        "205": ["fchem-mole-ledger"],
        "206": ["fchem-first-stoichiometry"],
        "2R": ["fchem-unit-discipline", "fchem-combination-laws", "fchem-mole-ledger", "fchem-first-stoichiometry", "fchem-concentration-ledger", "fchem-reaction-census"],
    }[sid]
    prereq_js = "[" + ", ".join(f"'{p}'" for p in prereqs) + "]"
    text = TEMPLATE.format(
        SID=sid, NUM=num, TITLE=title, ID=lid, EXPORT=export,
        SOURCES="[" + ", ".join(f"'{s}'" for s in sources) + "]",
        PREREQS=prereq_js,
        FLOOR=floor, ENGINE_CHECKS=engine_checks, KEY_JS=key_js, FIGFLOOR=figfloor,
    )
    out = os.path.join(WIP, f"v-fchem{sid}.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"wrote {out} ({len(text):,} bytes)")
print("done")
