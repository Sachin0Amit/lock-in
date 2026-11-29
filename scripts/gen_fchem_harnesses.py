#!/usr/bin/env python3
"""gen_fchem_harnesses.py — generate the seat harnesses v-fchem101..v-fchem1R
(the gen_pf_harnesses.py pattern: ENGINE recomputes pins, PINS audit the part
file, redirectable import line, bottom harness labels)."""

import os

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch01-wip"

SEATS = [
    # (sid, num, title, id, export, key, floor, sources)
    ("101", "1.1", "The Classification", "fchem-the-classification", "lessonFchem101",
     [1, 3, 0, 2, 0], 6000, ["ncert-class9-matter-pure", "ncert-class11-chem-u1"]),
    ("102", "1.2", "The Particulate Nature of Matter", "fchem-particulate-nature", "lessonFchem102",
     [3, 0, 2, 1, 3], 6000, ["ncert-class9-matter-pure", "ncert-class11-chem-u1"]),
    ("103", "1.3", "Pure against Mixed", "fchem-pure-against-mixed", "lessonFchem103",
     [0, 2, 1, 3, 2], 6000, ["ncert-class9-matter-pure", "ck12-colloids"]),
    ("104", "1.4", "The Separation Census", "fchem-separation-census", "lessonFchem104",
     [2, 1, 3, 0, 1], 6000, ["ncert-class9-matter-pure", "wiki-solubility-table"]),
    ("105", "1.5", "Properties Read", "fchem-properties-read", "lessonFchem105",
     [1, 0, 3, 2, 0], 6000, ["ncert-class9-matter-pure", "ncert-class11-chem-u1"]),
    ("1R", "1.R", "Unit 1 Completion Review", "fchem-unit-1-review", "lessonFchem1R",
     [0, 1, 3, 2, 1], 4000, ["ncert-class9-matter-pure", "ncert-class11-chem-u1"]),
]

ENGINE_BY_SEAT: dict[str, list[str]] = {
    "101": [
        "check('E01 ice 0.917 < water 1.000 (ice floats)', 0.917 < 1.000)",
        "check('E02 steam density ~0.0006 g/cm3 (18.015 g / 30.6 L)', Math.abs(18.015 / 30.6 / 1000 - 0.0006) < 0.0001)",
        "check('E03 mercury liquid span -38.8 < 25 < 356.7', -38.8 < 25 && 25 < 356.7)",
        "check('E04 bp ladder N2 < O2 < acetone < ethanol < water', -195.8 < -183 && -183 < 56 && 56 < 78.4 && 78.4 < 100)",
        "check('E05 pressure cooker 100 + 20 = ~120 at 2 atm', Math.abs(100 + 20 - 120) < 0.01)",
        "check('E06 air census 78.08+20.95+0.93+0.04 = 100.00', Math.abs(78.08 + 20.95 + 0.93 + 0.04 - 100) < 0.001)",
        "check('E07 seawater 96.5+3.5 = 100; 35 g per L', Math.abs(96.5 + 3.5 - 100) < 0.001 && Math.abs(3.5 / 100 * 1000 - 35) < 0.01)",
        "check('E08 glass census 35 * 0.25 = 8.75', Math.abs(35 * 0.25 - 8.75) < 0.001)",
        "check('E09 tyre 2.0 * 1.2 = 2.4 g', Math.abs(2 * 1.2 - 2.4) < 0.001)",
        "check('E10 slab density 13600/1000 = 13.6', Math.abs(13600 / 1000 - 13.6) < 0.001)",
        "check('E11 slab same-volume water 1.00 kg / aluminium 2.70 kg', Math.abs(1000 * 1.0 / 1000 - 1) < 0.001 && Math.abs(1000 * 2.7 / 1000 - 2.7) < 0.001)",
        "check('E12 water thinning 1.00/0.0006 ~ 1500x', Math.abs(1.0 / 0.0006 - 1666.7) < 200)",
    ],
    "102": [
        "check('E01 expansion 22400/18 = 1244.4', Math.abs(22400 / 18 - 1244.4) < 0.5)",
        "check('E02 v_rms N2 25C ~515 m/s', Math.abs(Math.sqrt(3 * 8.314 * 298.15 / 0.028) - 515.3) < 2)",
        "check('E03 molecules in 1 mL water ~3.34e22', Math.abs(1 / 18.015 * 6.022e23 - 3.34e22) < 0.01e22)",
        "check('E04 Graham ratio sqrt(36.46/17.03) = 1.463', Math.abs(Math.sqrt(36.46 / 17.03) - 1.463) < 0.002)",
        "check('E05 ring 59.4 cm NH3 / 40.6 cm HCl on 1.00 m', Math.abs((1 / (1 + Math.sqrt(36.46 / 17.03))) * Math.sqrt(36.46 / 17.03) - 0.594) < 0.002)",
        "check('E06 latent ratio 2257/334 = 6.76', Math.abs(2257 / 334 - 6.76) < 0.01)",
        "check('E07 1.50 m tube 89.1/60.9 cm', Math.abs(1.5 * (Math.sqrt(36.46 / 17.03) / (1 + Math.sqrt(36.46 / 17.03))) - 0.891) < 0.003)",
        "check('E08 2.50 mol steam STP 56.0 L vs liquid 45.0 mL', Math.abs(2.5 * 22.4 - 56) < 0.01 && Math.abs(2.5 * 18 - 45) < 0.01)",
        "check('E09 melt 2.0 kg ice = 668 kJ', Math.abs(2.0 * 334 - 668) < 0.01)",
        "check('E10 boil 2.0 kg water = 4514 kJ', Math.abs(2.0 * 2257 - 4514) < 0.5)",
        "check('E11 v(O2)/v(N2) = sqrt(28.02/32.00) = 0.936', Math.abs(Math.sqrt(28.02 / 32.0) - 0.936) < 0.002)",
    ],
    "103": [
        "check('E01 water H 11.19% / O 88.81%, ratio 7.94', Math.abs(2.016 / 18.015 * 100 - 11.19) < 0.01 && Math.abs(88.81 / 11.19 - 7.94) < 0.01)",
        "check('E02 FeS from 7 g Fe + 4 g S = 11.0 g (S limiting)', Math.abs(4 / 32.06 * 87.905 - 10.97) < 0.05)",
        "check('E03 Fe leftover ~0.03 g', Math.abs((7 / 55.845 - 4 / 32.06) * 55.845 - 0.032) < 0.005)",
        "check('E04 air census sums 100.00', Math.abs(78.08 + 20.95 + 0.93 + 0.04 - 100) < 0.001)",
        "check('E05 O2 in 250 L air = 52.4 L', Math.abs(250 * 0.2095 - 52.4) < 0.05)",
        "check('E06 O2 in 500 L air = 104.8 L', Math.abs(500 * 0.2095 - 104.8) < 0.05)",
        "check('E07 brass 70+30; stainless 74+18+8', 70 + 30 === 100 && 74 + 18 + 8 === 100)",
        "check('E08 36.0 g water carries 4.03 g H', Math.abs(36 * 0.1119 - 4.03) < 0.01)",
        "check('E09 size census 1/1000 nm windows', (0.5 < 1) && (3 >= 1 && 3 <= 1000) && (250 >= 1 && 250 <= 1000))",
    ],
    "104": [
        "check('E01 KNO3 spread 246/13.3 = 18.5x', Math.abs(246 / 13.3 - 18.5) < 0.1)",
        "check('E02 NaCl spread 39.2/35.7 = 1.10x', Math.abs(39.2 / 35.7 - 1.098) < 0.01)",
        "check('E03 yield 60->20C = 110 - 31.6 = 78.4 g', Math.abs(110 - 31.6 - 78.4) < 0.1)",
        "check('E04 yield from 500 g water = 392 g', Math.abs(78.4 * 5 - 392) < 0.5)",
        "check('E05 yield 80->20C = 169 - 31.6 = 137.4 g', Math.abs(169 - 31.6 - 137.4) < 0.1)",
        "check('E06 Rf 4.2/6.0 = 0.70 and 2.7/6.0 = 0.45', Math.abs(4.2 / 6.0 - 0.7) < 0.001 && Math.abs(2.7 / 6.0 - 0.45) < 0.001)",
        "check('E07 Rf 3.15/5.0 = 0.63', Math.abs(3.15 / 5.0 - 0.63) < 0.001)",
        "check('E08 gaps 44 / 21.6 / 12.8 C', Math.abs(100 - 56 - 44) < 0.01 && Math.abs(100 - 78.4 - 21.6) < 0.05 && Math.abs(-183 + 195.8 - 12.8) < 0.05)",
        "check('E09 tower span 400 - 25 = 375 C', Math.abs(400 - 25 - 375) < 0.01)",
        "check('E10 seawater 10 L -> 350 g salts', Math.abs(10 * 35 - 350) < 0.01)",
    ],
    "105": [
        "check('E01 MgO 24.305 + 15.999 = 40.304', Math.abs(24.305 + 15.999 - 40.304) < 0.001)",
        "check('E02 Mg:O ratio 1.519', Math.abs(24.305 / 15.999 - 1.519) < 0.001)",
        "check('E03 O2 for 4.86 g Mg = 3.20 g', Math.abs(4.86 / 24.305 * 15.999 - 3.2) < 0.02)",
        "check('E04 product 8.06 g', Math.abs(4.86 + 3.2 - 8.06) < 0.03)",
        "check('E05 6.08 g Mg + 4.00 g O -> 10.08 g MgO', Math.abs(6.08 + 4.0 - 10.08) < 0.001 && Math.abs(6.08 / 24.305 * 15.999 - 4.0) < 0.02)",
        "check('E06 gold/iron 2.45', Math.abs(19.3 / 7.87 - 2.452) < 0.01)",
        "check('E07 ice floats 0.917 < 1.000', 0.917 < 1.0)",
        "check('E08 pure melts within ~0.5 C; impure 118-122', 122.3 - 121.9 < 0.5 && 122 - 118 > 3)",
        "check('E09 mercury 10 mL and 20 mL both 13.6 g/cm3', Math.abs(136 / 10 - 13.6) < 0.01 && Math.abs(272 / 20 - 13.6) < 0.01)",
    ],
    "1R": [
        "check('E01 expansion x1244', Math.abs(22400 / 18 - 1244.4) < 0.5)",
        "check('E02 air census 100.00', Math.abs(78.08 + 20.95 + 0.93 + 0.04 - 100) < 0.001)",
        "check('E03 water ratio 1 : 7.94 ~ 1:8', Math.abs(88.81 / 11.19 - 7.94) < 0.01)",
        "check('E04 spreads 18.5x vs 1.10x', Math.abs(246 / 13.3 - 18.5) < 0.1 && Math.abs(39.2 / 35.7 - 1.098) < 0.01)",
        "check('E05 yield 78.4 per 100 g water', Math.abs(110 - 31.6 - 78.4) < 0.1)",
        "check('E06 Rf 0.70 / 0.45', Math.abs(4.2 / 6.0 - 0.7) < 0.001 && Math.abs(2.7 / 6.0 - 0.45) < 0.001)",
        "check('E07 MgO ledger 40.304', Math.abs(24.305 + 15.999 - 40.304) < 0.001)",
        "check('E08 benzoic acid 122.4 sharp', Math.abs(122.4 - 122.4) < 0.01)",
        "check('E09 colloid window 1-1000 nm', 1 <= 250 && 250 <= 1000)",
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
  pcheck('P11a body figures >= {FIGFLOOR}', figs.length >= {FIGFLOOR}, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\\s*\\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox and role="img"', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"')), '')

  // leak-line law (the Drive-TOC leaks trimmed from this chapter)
  const leakWords = ['TO THE STUDENT', 'A1.2 Logarithms', "Comparison Between", 'Isolation Of Metals', 'Principles Of Stereochemistry', 'Interdisciplinary topics']
  const joined = JSON.stringify(lesson)
  pcheck('P12 no Drive-TOC leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))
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
    figfloor = 4 if sid != "1R" else 2
    text = TEMPLATE.format(
        SID=sid, NUM=num, TITLE=title, ID=lid, EXPORT=export,
        SOURCES="[" + ", ".join(f"'{s}'" for s in sources) + "]",
        FLOOR=floor, ENGINE_CHECKS=engine_checks, KEY_JS=key_js, FIGFLOOR=figfloor,
    )
    out = os.path.join(WIP, f"v-fchem{sid}.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(f"wrote {out} ({len(text):,} bytes)")
print("done")
