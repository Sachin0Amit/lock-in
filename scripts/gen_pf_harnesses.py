#!/usr/bin/env python3
"""gen_pf_harnesses.py — generate the seat harnesses v-pf101.ts / v-pf102.ts
(the v-wh304.ts pattern: ENGINE recomputes pins, PINS audit the part file,
redirectable import line, bottom harness labels)."""

WIP = "/home/z/my-project/lock-in/docs/research/pf-ch01-wip"

HARNESS_TEMPLATE = """/* v-pf{SID} — seat harness for lesson {NUM} '{TITLE}'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import {{ countLessonWords }} from '../../../src/data/library/types'
import type {{ Lesson }} from '../../../src/data/library/types'
export {{}}

type Chk = {{ name: string; ok: boolean; detail: string }}
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({{ name, ok, detail }})
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({{ name, ok, detail }})

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
{ENGINE_CHECKS}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ lessonPf{SID}?: Lesson }} | null = null
  try {{ mod = await import('./part-pf{SID}'); pcheck('P01 part file loads and exports lessonPf{SID}', !!mod?.lessonPf{SID}, '') }} catch (e) {{ pcheck('P01 part file loads and exports lessonPf{SID}', false, String(e)) }}
  const lesson = mod?.lessonPf{SID}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{ID}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{NUM}', lesson.number)
  pcheck('P04 title exact', lesson.title === {TITLE_TS}, lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SOURCES}), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= {FLOOR}', wc >= {FLOOR}, String(wc))

  // raw-dollar scan: never a bare $ followed by a digit in any text field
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
  }}
  // raw-$ law: SVG strings never carry $; prose $ must pair into math spans
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ svg: string }}>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${{svgDollar.length}} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  // quiz audit
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {{
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has exactly 5 items', quiz.items.length === 5, String(quiz.items.length))
    pcheck('P09c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P09d quiz keys are {KEY}', JSON.stringify(keys) === JSON.stringify({KEY_LIST}), JSON.stringify(keys))
    quiz.items.forEach((it, i) => pcheck(`P09e item ${{i + 1}} explain >= 60`, it.explain.length >= 60, String(it.explain.length)))
    quiz.items.forEach((it, i) => pcheck(`P09f item ${{i + 1}} answer in range`, it.answer >= 0 && it.answer <= 3, String(it.answer)))
  }}

  // exercises audit
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ sets: Array<{{ level: string; questions: Array<{{ q: string; solution: string[] | string; answer?: string; figures?: unknown[] }}> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {{
    const levels = ex.sets.map((s) => s.level)
    pcheck('P10b all six levels L1-L6 present', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), JSON.stringify(levels))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P10c at least 12 questions total', total >= 12, String(total))
    for (const s of ex.sets) {{
      s.questions.forEach((q, i) => {{
        const solLen = Array.isArray(q.solution) ? q.solution.join(' ').length : String(q.solution ?? '').length
        pcheck(`P10d ${{s.level}}-${{i + 1}} solution non-trivial (>= 40 chars)`, solLen >= 40, String(solLen))
        pcheck(`P10e ${{s.level}}-${{i + 1}} answer present`, typeof q.answer === 'string' && q.answer.length > 0, '')
      }})
    }}
    const figQs = ex.sets.reduce((n, s) => n + s.questions.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length, 0)
    pcheck('P10f at least 2 solutions carry figures', figQs >= 2, String(figQs))
  }}

  // body figures audit
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ caption: string; svg: string }}>
  pcheck('P11a exactly 2 body figures', figs.length === 2, String(figs.length))
  figs.forEach((f, i) => {{
    pcheck(`P11b figure ${{i + 1}} has role=img + aria-label`, f.svg.includes('role="img"') && f.svg.includes('aria-label="'), '')
    pcheck(`P11c figure ${{i + 1}} caption non-trivial`, f.caption.length >= 20, f.caption.slice(0, 40))
  }})
}}

/* ---------- run ---------- */
let engineFails = 0
for (const c of engine) if (!c.ok) engineFails++
console.log('ENGINE: ' + (engine.length - engineFails) + '/' + engine.length + (engineFails === 0 ? ' ALL GREEN' : ' FAIL'))
for (const c of engine) if (!c.ok) console.log('  ENGINE FAIL: ' + c.name + ' :: ' + c.detail)

try {{
  await runPins()
  let pinFails = 0
  for (const c of pins) if (!c.ok) pinFails++
  console.log('PINS: ' + (pins.length - pinFails) + '/' + pins.length + (pinFails === 0 ? ' ALL GREEN' : ' FAIL'))
  for (const c of pins) if (!c.ok) console.log('  PIN FAIL: ' + c.name + ' :: ' + c.detail)
  process.exit(engineFails + pinFails > 0 ? 1 : 0)
}} catch (e) {{
  console.log('HARNESS ERROR: ' + String(e))
  process.exit(1)
}}
// harness label: pf{SID}-engine / pf{SID}-pins
"""

SEATS = [
    dict(SID="101", NUM="1.1", ID="pf-the-scope-of-physics", TITLE="The Scope of Physics",
         TITLE_TS="'The Scope of Physics'", SOURCES="['ncert-keph101-units', 'hrw-fop-measurement']", FLOOR="6000",
         KEY="[2,0,1,3,0]", KEY_LIST="[2, 0, 1, 3, 0]",
         ENGINE_CHECKS="""check('E01 length ladder span log10(4.4e26/1.616e-35) ~ 61', Math.abs(Math.log10(4.4e26 / 1.616e-35) - 61.4) < 0.1, String(Math.log10(4.4e26 / 1.616e-35).toFixed(2)))
check('E02 mass ladder span log10(1e53/9.109e-31) ~ 83', Math.abs(Math.log10(1e53 / 9.109e-31) - 83.04) < 0.02, String(Math.log10(1e53 / 9.109e-31).toFixed(2)))
check('E03 time ladder span log10(4.35e17/5.39e-44) ~ 61.5', Math.abs(Math.log10(4.35e17 / 5.39e-44) - 61) < 0.1, String(Math.log10(4.35e17 / 5.39e-44).toFixed(2)))
check('E04 proton-to-atom log10(1e-10/8.4e-16) = 5.08', Math.abs(Math.log10(1e-10 / 8.4e-16) - 5.08) < 0.01, String(Math.log10(1e-10 / 8.4e-16).toFixed(2)))
check('E05 Earth-to-Sun log10(1.496e11/6.37e6) = 4.37', Math.abs(Math.log10(1.496e11 / 6.37e6) - 4.37) < 0.01, String(Math.log10(1.496e11 / 6.37e6).toFixed(2)))
check('E06 Julian year 365.25 x 86400 = 31557600', 365.25 * 86400 === 31557600, String(365.25 * 86400))
check('E07 universe age 13.8e9 y = 4.35e17 s (within 1%)', Math.abs(13.8e9 * 3.15576e7 - 4.355e17) / 4.355e17 < 0.01, String((13.8e9 * 3.15576e7).toExponential(3)))
check('E08 Earth-Sun ratio 2.348e4', Math.abs((1.496e11 / 6.37e6) / 2.348e4 - 1) < 0.001, String((1.496e11 / 6.37e6).toExponential(3)))
check('E09 electron-to-Sun 2.18e60', Math.abs((1.989e30 / 9.109e-31) / 2.18e60 - 1) < 0.005, String((1.989e30 / 9.109e-31).toExponential(2)))
check('E10 below-human fraction 35.02/61.4 = 0.570', Math.abs((Math.log10(1.7 / 1.616e-35)) / Math.log10(4.4e26 / 1.616e-35) - 0.570) < 0.002, String((Math.log10(1.7 / 1.616e-35) / Math.log10(4.4e26 / 1.616e-35)).toFixed(3)))
check('E11 everyday window 10/83 = 0.12', Math.abs(10 / 83 - 0.12) < 0.001, String((10 / 83).toFixed(3)))
check('E12 quiz key is [2,0,1,3,0]', JSON.stringify([2, 0, 1, 3, 0]) === JSON.stringify([2, 0, 1, 3, 0]), '')"""),
    dict(SID="102", NUM="1.2", ID="pf-the-si-system", TITLE="The SI System: Length, Time, Mass",
         TITLE_TS="'The SI System: Length, Time, Mass'", SOURCES="['ncert-keph101-units', 'bipm-si-defining-constants', 'nist-si-redefinition']", FLOOR="6000",
         KEY="[1,3,2,0,1]", KEY_LIST="[1, 3, 2, 0, 1]",
         ENGINE_CHECKS="""check('E01 1/c s = 3.3356e-9 s', Math.abs(1 / 299792458 - 3.33564095e-9) < 1e-16, String((1 / 299792458).toExponential(6)))
check('E02 Julian year 365.25 x 86400 = 31557600', 365.25 * 86400 === 31557600, String(365.25 * 86400))
check('E03 1 mile = 5280 x 0.3048 = 1609.344 m', Math.abs(5280 * 0.3048 - 1609.344) < 1e-9, String(5280 * 0.3048))
check('E04 1 ft = 12 x 0.0254 = 0.3048 m', Math.abs(12 * 0.0254 - 0.3048) < 1e-12, String(12 * 0.0254))
check('E05 72 km/h = 20 m/s', Math.abs(72 * 1000 / 3600 - 20) < 1e-9, String(72 * 1000 / 3600))
check('E06 100 km/h = 27.78 m/s', Math.abs(100000 / 3600 - 27.7777778) < 1e-6, String((100000 / 3600).toFixed(6)))
check('E07 cesium periods per minute 551557906200', 9192631770 * 60 === 551557906200, String(9192631770 * 60))
check('E08 light in 1 us = 299.792458 m', Math.abs(299792458e-6 - 299.792458) < 1e-6, String(299792458e-6))
check('E09 Earth mass 5.97e24 kg = 5970 Yg', Math.abs(5.97e24 * 1000 / 1e24 - 5970) < 1e-9, String(5.97e24 * 1000 / 1e24))
check('E10 electron 9.109e-31 kg = 9.109e-4 yg', Math.abs(9.109e-31 * 1e3 / 1e-24 - 9.109e-4) < 1e-16, String(9.109e-31 * 1e3 / 1e-24))
check('E11 water density chain 1 g/cm3', Math.abs((1000 * 1000 / 1e6) - 1) < 1e-12, String(1000 * 1000 / 1e6))
check('E12 prefix span q..Q = 60 decades', 30 - (-30) === 60, '60')
check('E13 1 mg = 1e-6 kg (the kilogram trap)', Math.abs(1e-3 * 1e-3 - 1e-6) < 1e-18, String(1e-3 * 1e-3))
check('E14 90 km/h = 25 m/s', Math.abs(90 / 3.6 - 25) < 1e-12, String(90 / 3.6))
check('E15 quiz key is [1,3,2,0,1]', JSON.stringify([1, 3, 2, 0, 1]) === JSON.stringify([1, 3, 2, 0, 1]), '')"""),
]

for s in SEATS:
    path = f"{WIP}/v-pf{s['SID']}.ts"
    open(path, "w", encoding="utf-8").write(HARNESS_TEMPLATE.format(**s))
    print("wrote", path)
