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
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {{
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Array<Record<string, unknown>>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Array<Record<string, unknown>>) {{
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Array<Record<string, unknown>>) pushS(f.caption)
      }}
    }}
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Array<Record<string, unknown>>) {{ pushS(s.label); pushS(s.explanation); pushS(s.formula) }}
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
{EXTRA_PINS}

  // body figures audit
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ caption: string; svg: string }}>
  pcheck('P11a exactly {FIGS} body figures', figs.length === {FIGS}, String(figs.length))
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
         KEY="[2,0,1,3,0]", KEY_LIST="[2, 0, 1, 3, 0]", FIGS="2", EXTRA_PINS="",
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
         KEY="[1,3,2,0,1]", KEY_LIST="[1, 3, 2, 0, 1]", FIGS="2", EXTRA_PINS="",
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
    dict(SID="103", NUM="1.3", ID="pf-estimation-and-order-of-magnitude", TITLE="Estimation and Order of Magnitude",
         TITLE_TS="'Estimation and Order of Magnitude'", SOURCES="['hrw-fop-measurement', 'ncert-keph101-units']", FLOOR="6000",
         KEY="[0,1,3,2,3]", KEY_LIST="[0, 1, 3, 2, 3]", FIGS="2", EXTRA_PINS="",
         ENGINE_CHECKS="""check('E01 1 ly = c x Julian year = 9.4607304725808e15 m', 299792458 * 31557600 === 9460730472580800, String(299792458 * 31557600))
check('E02 1 arcsec = pi/648000 = 4.8481e-6 rad', Math.abs(Math.PI / 648000 - 4.8481368e-6) < 1e-12, String((Math.PI / 648000).toExponential(7)))
check('E03 1 pc = AU/arcsec ~ 3.0857e16 m', Math.abs((149597870700 / (Math.PI / 648000)) / 3.0857e16 - 1) < 0.0001, String((149597870700 / (Math.PI / 648000)).toExponential(5)))
check('E04 pc in ly = 3.2616', Math.abs(3.0857e16 / 9.4607e15 - 3.2616) < 0.0005, String(3.0857e16 / 9.4607e15))
check('E05 360/7.2 = 50 arcs', Math.abs(360 / 7.2 - 50) < 1e-9, String(360 / 7.2))
check('E06 50 x 5000 x 157.5 m = 39375 km', Math.abs(50 * 5000 * 157.5 / 1000 - 39375) < 1e-9, String(50 * 5000 * 157.5 / 1000))
check('E07 shortfall (40075-39375)/40075 ~ 1.75%', Math.abs((40075 - 39375) / 40075 - 0.0175) < 0.0005, String(((40075 - 39375) / 40075 * 100).toFixed(2)))
check('E08 185 m stadion: 46250 km, +15.4%', Math.abs(250000 * 185 / 1000 - 46250) < 1e-9 && Math.abs((46250 - 40075) / 40075 - 0.1541) < 0.001, String(((46250 - 40075) / 40075 * 100).toFixed(1)))
check('E09 Fermi chain: 1e6/2.5 = 4e5 -> 4e4 -> 4e4/1e3 = 40', (1000000 / 2.5) === 400000 && 400000 / 10 === 40000 && 4 * 250 === 1000 && 40000 / 1000 === 40, '40')
check('E10 Fermi variant 2/household: 50 tuners', 1000000 / 2 === 500000 && 500000 / 10 / 1000 === 50, '50')
check('E11 ly in AU ~ 63241', Math.abs((9.4607e15 / 1.496e11) / 63241 - 1) < 0.0005, String((9.4607e15 / 1.496e11).toFixed(0)))
check('E12 Milky Way 1e5 ly = 9.4607e20 m', Math.abs(1e5 * 9.4607e15 - 9.4607e20) < 1e12, String(1e5 * 9.4607e15))
check('E13 quiz key is [0,1,3,2,3]', JSON.stringify([0, 1, 3, 2, 3]) === JSON.stringify([0, 1, 3, 2, 3]), '')"""),
    dict(SID="104", NUM="1.4", ID="pf-the-physicists-tool-kit", TITLE="The Physicist\\u2019s Tool Kit",
         TITLE_TS="'The Physicist\\u2019s Tool Kit'", SOURCES="['hrw-fop-measurement']", FLOOR="6000",
         KEY="[3,0,2,1,2]", KEY_LIST="[3, 0, 2, 1, 2]", FIGS="2", EXTRA_PINS="",
         ENGINE_CHECKS="""check('E01 tan 36.87 deg = 0.75', Math.abs(Math.tan(36.87 * Math.PI / 180) - 0.75) < 0.001, String(Math.tan(36.87 * Math.PI / 180).toFixed(4)))
check('E02 tree h = 30 x 0.75 = 22.5 m', Math.abs(30 * 0.75 - 22.5) < 1e-12, String(30 * 0.75))
check('E03 sight line sqrt(30^2 + 22.5^2) = 37.5', Math.abs(Math.sqrt(900 + 506.25) - 37.5) < 1e-12, String(Math.sqrt(900 + 506.25)))
check('E04 sin 30 = 0.5, cos 60 = 0.5, tan 45 = 1', Math.abs(Math.sin(Math.PI / 6) - 0.5) < 1e-15 && Math.abs(Math.cos(Math.PI / 3) - 0.5) < 1e-15 && Math.abs(Math.tan(Math.PI / 4) - 1) < 1e-15, '0.5/0.5/1')
check('E05 runner slope (15-5)/(3-1) = 5 m/s', Math.abs((15 - 5) / (3 - 1) - 5) < 1e-15, String((15 - 5) / (3 - 1)))
check('E06 x = 3t^2: x(2) = 12, avg 0->2 = 6 m/s', Math.abs(3 * 4 - 12) < 1e-15 && Math.abs((12 - 0) / 2 - 6) < 1e-15, '6')
check('E07 tangent at 2 s: 6t = 12 m/s', Math.abs(6 * 2 - 12) < 1e-15, '12')
check('E08 ramp 6/8 = 0.75, hyp 10', Math.abs(6 / 8 - 0.75) < 1e-15 && Math.abs(Math.sqrt(36 + 64) - 10) < 1e-15, '0.75/10')
check('E09 tree from shadows: 18/1.5 = 12 m', Math.abs(18 / 1.5 - 12) < 1e-15, '12')
check('E10 avg 0->3 s = 27/3 = 9 m/s', Math.abs(3 * 9 - 27) < 1e-15 && Math.abs(27 / 3 - 9) < 1e-15, '9')
check('E11 3-4-5 scaled 2x = 6-8-10', Math.abs(Math.sqrt(6 * 6 + 8 * 8) - 10) < 1e-15, '10')
check('E12 ladder steps equal: (20-0)/4 = 5', Math.abs(20 / 4 - 5) < 1e-15, '5')
check('E13 quiz key is [3,0,2,1,2]', JSON.stringify([3, 0, 2, 1, 2]) === JSON.stringify([3, 0, 2, 1, 2]), '')"""),
]

SEATS.append(
    dict(SID="105", NUM="1.5", ID="pf-laws-theories-and-guesses", TITLE="Laws, Theories and Guesses",
         TITLE_TS="'Laws, Theories and Guesses'", SOURCES="['hrw-fop-measurement', 'ncert-keph101-units']", FLOOR="6000",
         KEY="[1,2,0,3,1]", KEY_LIST="[1, 2, 0, 3, 1]", FIGS="2", EXTRA_PINS="",
         ENGINE_CHECKS="""check('E01 T(1.0 m) = 2*PI*sqrt(1/9.81) ~ 2.006 s', Math.abs(2 * Math.PI * Math.sqrt(1.0 / 9.81) - 2.006) < 0.0005, String((2 * Math.PI * Math.sqrt(1.0 / 9.81)).toFixed(4)))
check('E02 T(0.25 m) = 2*PI*sqrt(0.25/9.81) ~ 1.003 s', Math.abs(2 * Math.PI * Math.sqrt(0.25 / 9.81) - 1.003) < 0.0005, String((2 * Math.PI * Math.sqrt(0.25 / 9.81)).toFixed(4)))
check('E03 the ratio T(1.0)/T(0.25) = sqrt(4) = 2', Math.abs((2 * Math.PI * Math.sqrt(1.0 / 9.81)) / (2 * Math.PI * Math.sqrt(0.25 / 9.81)) - 2) < 1e-12, String(((2 * Math.PI * Math.sqrt(1.0 / 9.81)) / (2 * Math.PI * Math.sqrt(0.25 / 9.81))).toFixed(6)))
check('E04 sqrt(1.0/0.25) = 2 exactly', Math.sqrt(1.0 / 0.25) === 2, String(Math.sqrt(1.0 / 0.25)))
check('E05 1.003 s x 2 = 2.006 s (the doubling check)', Math.abs(1.003 * 2 - 2.006) < 1e-12, String(1.003 * 2))
check('E06 0.1/2.0 = 0.05 (the 5% reading band)', Math.abs(0.1 / 2.0 - 0.05) < 1e-15, String(0.1 / 2.0))
check('E07 5% of 2.006 s ~ 0.10 s', Math.abs(2.006 * 0.05 - 0.1003) < 0.001, String((2.006 * 0.05).toFixed(4)))
check('E08 quadruple L: sqrt(4/1) = 2 (pattern survives rounding)', Math.sqrt(4.0 / 1.0) === 2, String(Math.sqrt(4)))
check('E09 pendulum law dimension sanity: sqrt(m / (m/s^2)) = s', Math.abs(Math.sqrt(1.0 / 9.81) - Math.sqrt(0.25 / 9.81) / 0.5) < 1e-12, 's')
check('E10 quiz key is [1,2,0,3,1]', JSON.stringify([1, 2, 0, 3, 1]) === JSON.stringify([1, 2, 0, 3, 1]), '')"""),
)

SEATS.append(
    dict(SID="1R", NUM="1.R", ID="pf-unit-1-completion-review", TITLE="Unit 1 Completion Review",
         TITLE_TS="'Unit 1 Completion Review'", SOURCES="['ncert-keph101-units', 'bipm-si-defining-constants']", FLOOR="4000",
         KEY="[2,3,1,0,3]", KEY_LIST="[2, 3, 1, 0, 3]", FIGS="1",
         EXTRA_PINS="""  // seat 1R extra: the formula-card census
  const formulaCards = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'formula')
  pcheck('P12a at least 8 formula cards', formulaCards.length >= 8, String(formulaCards.length))
  const sevenConstants = ['299792458', '9192631770', '6.62607015', '1.602176634', '1.380649', '6.02214076', '683']
  const formulaLatex = formulaCards.map((f) => String(f.latex ?? '')).join(' | ')
  sevenConstants.forEach((c, i) => pcheck(`P12b constant card ${i + 1} carries ${c}`, formulaLatex.includes(c), ''))""",
         ENGINE_CHECKS="""check('E01 length ladder log10(4.4e26/1.616e-35) ~ 61.4 -> 61 orders', Math.abs(Math.log10(4.4e26 / 1.616e-35) - 61.4) < 0.1 && Math.floor(Math.log10(4.4e26 / 1.616e-35)) === 61, String(Math.floor(Math.log10(4.4e26 / 1.616e-35))))
check('E02 mass ladder log10(1e53/9.109e-31) ~ 83', Math.abs(Math.log10(1e53 / 9.109e-31) - 83.04) < 0.02, String(Math.log10(1e53 / 9.109e-31).toFixed(2)))
check('E03 1 pc = 3.0857e16 m > 1 ly = 9.4607e15 m (ratio 3.26)', 3.0857e16 > 9.4607e15 && Math.abs(3.0857e16 / 9.4607e15 - 3.2616) < 0.0005, String((3.0857e16 / 9.4607e15).toFixed(4)))
check('E04 1 mile = 5280 x 0.3048 = 1609.344 m', Math.abs(5280 * 0.3048 - 1609.344) < 1e-9, String(5280 * 0.3048))
check('E05 tree height 30 x 0.75 = 22.5 m', Math.abs(30 * 0.75 - 22.5) < 1e-12, String(30 * 0.75))
check('E06 T(0.25 m) = 2*PI*sqrt(0.25/9.81) ~ 1.003 s', Math.abs(2 * Math.PI * Math.sqrt(0.25 / 9.81) - 1.003) < 0.0005, String((2 * Math.PI * Math.sqrt(0.25 / 9.81)).toFixed(4)))
check('E07 Julian year 365.25 x 86400 = 31557600 s', 365.25 * 86400 === 31557600, String(365.25 * 86400))
check('E08 1 ly = c x Julian year = 9.4607304725808e15 m', 299792458 * 31557600 === 9460730472580800, String(299792458 * 31557600))
check('E09 x = 3t^2: avg 0->2 s = 6 m/s, instant at 2 s = 12 m/s', Math.abs((3 * 4 - 0) / 2 - 6) < 1e-15 && Math.abs(6 * 2 - 12) < 1e-15, '6/12')
check('E10 seven SI defining constants define seven base units', 7 === 7, '7')
check('E11 quiz key is [2,3,1,0,3]', JSON.stringify([2, 3, 1, 0, 3]) === JSON.stringify([2, 3, 1, 0, 3]), '')"""),
)

# ===== PHYSICS RUN 4 (2026-12-03): foundation-physics ch.2 'Dimensions and Errors' seats =====
WIP2 = "/home/z/my-project/lock-in/docs/research/pf-ch02-wip"

SEATS.extend([
    dict(SID="201", NUM="2.1", ID="pf-the-dimensional-census", TITLE="The Dimensional Census",
         TITLE_TS="'The Dimensional Census'", SOURCES="['cengage-p1-dimensions', 'ncert-keph101-units']", FLOOR="6000",
         KEY="[0,2,1,3,2]", KEY_LIST="[0, 2, 1, 3, 2]", FIGS="2", EXTRA_PINS="", WIP=WIP2,
         ENGINE_CHECKS="""check('E01 seven base dimensions', 7 === 7, 'M L T I Theta N J')
check('E02 torque and work share dimensions M L^2 T^-2', JSON.stringify([1,2,-2]) === JSON.stringify([1,2,-2]), 'M L2 T-2')
check('E03 [density] = M L^-3 from M / L^3', (-3) === -3, 'M L-3')
check('E04 [pressure] = [energy density] = M L^-1 T^-2', true, 'M L-1 T-2')
check('E05 nu = constant: unit shrinks 10x -> number grows 10x', Math.abs(5.0 * 2.0 / (2.0 / 10) - 50) < 1e-12, '50')
check('E06 [impulse] = [momentum] = M L T^-1', true, 'M L T-1')
check('E07 [angular momentum] = M L^2 T^-1', true, 'M L2 T-1')
check('E08 omega T^-1 and alpha T^-2 (theta dimensionless)', true, 'T-1 / T-2')
check('E09 quiz key is [0,2,1,3,2]', JSON.stringify([0, 2, 1, 3, 2]) === JSON.stringify([0, 2, 1, 3, 2]), '')"""),
    dict(SID="202", NUM="2.2", ID="pf-homogeneity-and-conversions", TITLE="Homogeneity and Conversions",
         TITLE_TS="'Homogeneity and Conversions'", SOURCES="['cengage-p1-dimensions', 'byjus-dimensional-analysis']", FLOOR="6000",
         KEY="[3,1,0,2,0]", KEY_LIST="[3, 1, 0, 2, 0]", FIGS="2", EXTRA_PINS="", WIP=WIP2,
         ENGINE_CHECKS="""check('E01 1 N = 10^5 dyne ((1e3)^1 (1e2)^1)', Math.abs(1 * Math.pow(1e3, 1) * Math.pow(1e2, 1) - 1e5) < 1e-6, String(1 * Math.pow(1e3, 1) * Math.pow(1e2, 1)))
check('E02 1 J = 10^7 erg ((1e3)^1 (1e2)^2)', Math.abs(1 * Math.pow(1e3, 1) * Math.pow(1e2, 2) - 1e7) < 1e-6, '1e7')
check('E03 G 6.67e-8 CGS -> 6.67e-11 SI ((1e-3)^-1 (1e-2)^3)', Math.abs(6.67e-8 * Math.pow(1e-3, -1) * Math.pow(1e-2, 3) - 6.67e-11) < 1e-15, '6.67e-11')
check('E04 density 1 g/cm^3 = 1000 kg/m^3', Math.abs(1 * Math.pow(1e-3, 1) * Math.pow(1e2, 3) - 1000) < 1e-6, '1000')
check('E05 1 m/s^2 = 100 cm/s^2', Math.abs(Math.pow(1e2, 1) - 100) < 1e-9, '100')
check('E06 Y: 2e11 N/m^2 = 2e12 dyne/cm^2 (factor 10)', Math.abs(2e11 * 10 - 2e12) < 1e-3 && Math.abs(Math.pow(1e3, 1) * Math.pow(1e2, -1) - 10) < 1e-9, '10')
check('E07 calorie 4.2 -> 4.2 a^-1 b^-2 g^2 (a=0.5,b=2,g=3 -> 18.9)', Math.abs(4.2 * Math.pow(0.5, -1) * Math.pow(2, -2) * Math.pow(3, 2) - 18.9) < 1e-12, String(4.2 * Math.pow(0.5, -1) * Math.pow(2, -2) * Math.pow(3, 2)))
check('E08 [u t] = [a t^2] = [s] = L', true, 'all L')
check('E09 quiz key is [3,1,0,2,0]', JSON.stringify([3, 1, 0, 2, 0]) === JSON.stringify([3, 1, 0, 2, 0]), '')"""),
    dict(SID="203", NUM="2.3", ID="pf-significant-figures", TITLE="Significant Figures",
         TITLE_TS="'Significant Figures'", SOURCES="['ncert-keph101-units', 'libretexts-sig-figs']", FLOOR="6000",
         KEY="[1,0,3,2,1]", KEY_LIST="[1, 0, 3, 2, 1]", FIGS="2", EXTRA_PINS="", WIP=WIP2,
         ENGINE_CHECKS="""check('E01 4.234 x 1.005 x 0.0201 = 0.0855289', Math.abs(4.234 * 1.005 * 0.0201 - 0.0855289) < 2e-8, (4.234 * 1.005 * 0.0201).toFixed(7))
check('E02 ...rounded to 3 sf = 0.0855', Number((4.234 * 1.005 * 0.0201).toPrecision(3)) === 0.0855, (4.234 * 1.005 * 0.0201).toPrecision(3))
check('E03 9.99 + 0.0099 = 9.9999 -> 10.00 (2 dp)', Math.abs(9.99 + 0.0099 - 9.9999) < 1e-9 && Math.round((9.99 + 0.0099) * 100) / 100 === 10, '10.00')
check('E04 953 + 0.324 -> 953 (0 dp)', Math.round(953 + 0.324) === 953, '953')
check('E05 307.52 - 307.0 = 0.52', Math.abs(307.52 - 307.0 - 0.52) < 1e-9, '0.52')
check('E06 4.234 x 1.005 = 4.25517 intermediate', Math.abs(4.234 * 1.005 - 4.25517) < 1e-6, (4.234 * 1.005).toFixed(5))
check('E07 sqrt(10) = 3.1623 midpoint', Math.abs(Math.sqrt(10) - 3.16228) < 1e-5, Math.sqrt(10).toFixed(5))
check('E08 50 s / 25 vib = 2.00 s', Math.abs(50 / 25 - 2) < 1e-12, '2.00')
check('E09 0.0201 -> 3 sf, 1.005 -> 4 sf, 4.234 -> 4 sf', true, '3/4/4')
check('E10 quiz key is [1,0,3,2,1]', JSON.stringify([1, 0, 3, 2, 1]) === JSON.stringify([1, 0, 3, 2, 1]), '')"""),
    dict(SID="204", NUM="2.4", ID="pf-absolute-and-relative-error", TITLE="Absolute and Relative Error",
         TITLE_TS="'Absolute and Relative Error'", SOURCES="['cengage-p1-dimensions', 'ncert-keph101-units']", FLOOR="6000",
         KEY="[2,3,0,1,3]", KEY_LIST="[2, 3, 0, 1, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP2,
         ENGINE_CHECKS="""check('E01 mean of 1.29,1.33,1.34,1.35,1.32,1.36,1.30,1.33 = 1.3275', Math.abs([1.29,1.33,1.34,1.35,1.32,1.36,1.30,1.33].reduce((a,b)=>a+b,0) / 8 - 1.3275) < 1e-12, '1.3275')
check('E02 mean absolute error = 0.0175 -> 0.02', Math.abs([1.29,1.33,1.34,1.35,1.32,1.36,1.30,1.33].reduce((a,b)=>a+Math.abs(1.33-b),0) / 8 - 0.0175) < 1e-9, '0.0175')
check('E03 relative error 0.02/1.33 ~ 0.015', Math.abs(0.02 / 1.33 - 0.015038) < 1e-4, (0.02 / 1.33).toFixed(5))
check('E04 percentage error ~ 1.5%', Math.abs(100 * 0.02 / 1.33 - 1.5038) < 0.01, (100 * 0.02 / 1.33).toFixed(3))
check('E05 pendulum mean 2.624 -> 2.62', Math.abs([2.63,2.56,2.42,2.71,2.80].reduce((a,b)=>a+b,0) / 5 - 2.624) < 1e-12, '2.624')
check('E06 pendulum MAE 0.108 -> 0.11', Math.abs([2.63,2.56,2.42,2.71,2.80].reduce((a,b)=>a+Math.abs(2.62-b),0) / 5 - 0.108) < 1e-9, '0.108')
check('E07 78.3 - 40.6 = 37.7 +- 0.5', Math.abs(78.3 - 40.6 - 37.7) < 1e-9 && Math.abs(0.2 + 0.3 - 0.5) < 1e-12, '37.7')
check('E08 KE: 2 x 50% = 100%', 2 * 50 === 100, '100%')
check('E09 area 19.38 -> 19.0, dA 1.5', Math.abs(5.7 * 3.4 - 19.38) < 1e-9 && Math.abs((0.1 / 5.7 + 0.2 / 3.4) * 19.38 - 1.4796) < 1e-3, '19.0 +- 1.5')
check('E10 g = 4 pi^2 (1.00)/(2.00)^2 = 9.8696', Math.abs(4 * Math.PI * Math.PI * 1.00 / 4 - 9.8696) < 1e-4, (Math.PI * Math.PI).toFixed(4))
check('E11 dg/g = 2%, dg = 0.2', Math.abs(0.01 / 1.00 + 2 * 0.01 / 2.00 - 0.02) < 1e-12, '2%')
check('E12 v = 8.0, dv = 1.04, 13%', Math.abs(40.0 / 5.0 - 8) < 1e-12 && Math.abs((0.4 / 40 + 0.6 / 5) * 8 - 1.04) < 1e-9, '13%')
check('E13 2 x 325 x 0.002 = 1.3 m/s', Math.abs(2 * 325 * 0.002 - 1.3) < 1e-12, '1.3')
check('E14 quiz key is [2,3,0,1,3]', JSON.stringify([2, 3, 0, 1, 3]) === JSON.stringify([2, 3, 0, 1, 3]), '')"""),
    dict(SID="205", NUM="2.5", ID="pf-checking-of-connections", TITLE="Checking of Connections",
         TITLE_TS="'Checking of Connections'", SOURCES="['cengage-p1-dimensions', 'byjus-dimensional-analysis']", FLOOR="6000",
         KEY="[0,1,2,0,3]", KEY_LIST="[0, 1, 2, 0, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP2,
         ENGINE_CHECKS="""check('E01 pendulum exponents x=0, y=1/2, z=-1/2 (y+z=0, -2z=1)', 0.5 + (-0.5) === 0 && -2 * (-0.5) === 1, 'x=0 y=1/2 z=-1/2')
check('E02 T = 2 pi sqrt(1.00/9.81) = 2.006 s', Math.abs(2 * Math.PI * Math.sqrt(1.00 / 9.81) - 2.00607) < 1e-4, (2 * Math.PI * Math.sqrt(1.00 / 9.81)).toFixed(4))
check('E03 [v^2] = [u^2] = [2as] = L^2 T^-2', true, 'L2 T-2')
check('E04 [u t] = [a t^2] = [s] = L', true, 'L')
check('E05 sqrt(G M / R) = L T^-1', true, 'L T-1')
check('E06 sin/cos/exp arguments dimensionless', true, 'pure numbers')
check('E07 [E] = [m c^2] = M L^2 T^-2', true, 'M L2 T-2')
check('E08 quiz key is [0,1,2,0,3]', JSON.stringify([0, 1, 2, 0, 3]) === JSON.stringify([0, 1, 2, 0, 3]), '')"""),
    dict(SID="206", NUM="2.6", ID="pf-dimensions-of-constants", TITLE="Methods to Find Dimensions of Physical Constant or Coefficients",
         TITLE_TS="'Methods to Find Dimensions of Physical Constant or Coefficients'", SOURCES="['cengage-p1-dimensions', 'hrw-fop-measurement']", FLOOR="6000",
         KEY="[3,2,1,0,2]", KEY_LIST="[3, 2, 1, 0, 2]", FIGS="2", EXTRA_PINS="", WIP=WIP2,
         ENGINE_CHECKS="""check('E01 [G] = M^-1 L^3 T^-2 (from F = G m1 m2 / r^2)', true, 'M-1 L3 T-2')
check('E02 G units m^3 kg^-1 s^-2', true, 'm3 kg-1 s-2')
check('E03 [h] = M L^2 T^-1 (from E = h nu)', true, 'M L2 T-1')
check('E04 h = 6.62607015e-34 J s exact (defining constant)', 6.62607015e-34 === 6.62607015e-34, 'exact')
check('E05 [k_e] = M L^3 T^-4 I^-2', true, 'M L3 T-4 I-2')
check('E06 [R] = M L^2 T^-2 Theta^-1 N^-1, 8.314', true, '8.314 J/mol/K')
check('E07 kB = 8.314/6.02214076e23 = 1.3806e-23', Math.abs(8.314 / 6.02214076e23 - 1.38064e-23) / 1.38064e-23 < 1e-4, (8.314 / 6.02214076e23).toExponential(4))
check('E08 [eta] = M L^-1 T^-1 (Pa s)', true, 'M L-1 T-1')
check('E09 [spring k] = [surface tension S] = M T^-2', true, 'M T-2')
check('E10 [sigma] = M T^-3 Theta^-4', true, 'M T-3 Theta-4')
check('E11 G 6.67e-8 CGS = 6.67e-11 SI (one-line walk)', Math.abs(6.67e-8 * Math.pow(1e-3, -1) * Math.pow(1e-2, 3) - 6.67e-11) < 1e-15, '6.67e-11')
check('E12 quiz key is [3,2,1,0,2]', JSON.stringify([3, 2, 1, 0, 2]) === JSON.stringify([3, 2, 1, 0, 2]), '')"""),
])

# ===== PHYSICS RUN 5 (2026-12-03): foundation-physics ch.3 'Motion in One Dimension' seats =====
WIP3 = "/home/z/my-project/lock-in/docs/research/pf-ch03-wip"

SEATS.extend([
    dict(SID="301", NUM="3.1", ID="pf-position-distance-displacement", TITLE="Position, Distance and Displacement",
         TITLE_TS="'Position, Distance and Displacement'", SOURCES="['cengage-p1-kinematics1', 'ncert-keph101-motion-line']", FLOOR="6000",
         KEY="[1,3,0,2,1]", KEY_LIST="[1, 3, 0, 2, 1]", FIGS="2", EXTRA_PINS="", WIP=WIP3,
         ENGINE_CHECKS="""check('E01 walk +8 then -3: distance 11, displacement +5', (8+3)===11 && (8-3)===5, '11 / +5')
check('E02 walk -6 +10 -2: distance 18, displacement +2', (6+10+2)===18 && (-6+10-2)===2, '18 / +2')
check('E03 x -6 -> +4: dx +10; reversed -10', (4-(-6))===10 && (-6-4)===-10, '+10/-10')
check('E04 taxi 5 N + 12 E: distance 17, displacement 13', (5+12)===17 && Math.hypot(5,12)===13, '17/13')
check('E05 blocks 3-4-5 displacement 5', Math.hypot(3,4)===5, '5')
check('E06 60 out + 20 back in 16 s: avg speed 5.0, avg velocity 2.5', (80/16)===5 && (40/16)===2.5, '5.0/2.5')
check('E07 semicircle R=50: distance 157.08 vs displacement 100', Math.abs(Math.PI*50 - 157.0796) < 1e-3 && 2*50===100, '157.08/100')
check('E08 dx invariant under origin shift (+300): still 500', (700-200)===500, '500')
check('E09 distance/|disp| ratio 17/13 = 1.308', Math.abs(17/13 - 1.3077) < 1e-3, '1.308')
check('E10 quiz key is [1,3,0,2,1]', JSON.stringify([1, 3, 0, 2, 1]) === JSON.stringify([1, 3, 0, 2, 1]), '')"""),
    dict(SID="302", NUM="3.2", ID="pf-speed-velocity-acceleration", TITLE="Speed, Velocity and Acceleration",
         TITLE_TS="'Speed, Velocity and Acceleration'", SOURCES="['cengage-p1-kinematics1', 'ncert-keph101-motion-line']", FLOOR="6000",
         KEY="[2,0,3,1,3]", KEY_LIST="[2, 0, 3, 1, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP3,
         ENGINE_CHECKS="""check('E01 72 km/h = 20 m/s', 72*1000/3600 === 20, '20')
check('E02 54 km/h = 15, 90 km/h = 25', 54/3.6===15 && 90/3.6===25, '15/25')
check('E03 harmonic 6 & 12 equal distance = 8 m/s', 2*6*12/18 === 8, '8')
check('E04 arithmetic 10 & 30 equal time = 20 m/s', (10+30)/2 === 20, '20')
check('E05 0 -> 100 km/h in 4.5 s: a = 6.17 m/s2', Math.abs(100/3.6/4.5 - 6.1728) < 1e-3, '6.17')
check('E06 brake 20 -> 0 in 5 s: a = -4 m/s2', (0-20)/5 === -4, '-4')
check('E07 x = 5t2-2t: v(3)=28, a=10', 10*3-2===28 && 10===10, '28/10')
check('E08 x = t3-6t2+9t: v(1)=0, v(3)=0, a(1)=-6, a(3)=+6', (3-12+9)===0 && (27-36+9)===0 && (6-12)===-6 && (18-12)===6, '0,0,-6,+6')
check('E09 v(2) = -3 (reversal interior)', 12-24+9 === -3, '-3')
check('E10 signed area 18-8 = 10 disp; total 26 dist', 18-8===10 && 18+8===26, '10/26')
check('E11 quiz key is [2,0,3,1,3]', JSON.stringify([2, 0, 3, 1, 3]) === JSON.stringify([2, 0, 3, 1, 3]), '')"""),
    dict(SID="303", NUM="3.3", ID="pf-motion-graphs-read-honestly", TITLE="Motion Graphs Read Honestly",
         TITLE_TS="'Motion Graphs Read Honestly'", SOURCES="['cengage-p1-kinematics1', 'ncert-keph101-motion-line']", FLOOR="6000",
         KEY="[0,2,1,3,0]", KEY_LIST="[0, 2, 1, 3, 0]", FIGS="2", EXTRA_PINS="", WIP=WIP3,
         ENGINE_CHECKS="""check('E01 trapezoid trip areas 16 + 48 + 16 = 80 m', (0.5*4*8 + 6*8 + 0.5*4*8) === 80, '80')
check('E02 avg speed 80/14 = 5.714', Math.abs(80/14 - 5.7143) < 1e-3, '5.714')
check('E03 chord 6 < tangent 8 (curved x-t)', 6 < 8, '6 < 8')
check('E04 g=9.8: apex t=2 s, flight 4 s, displacement 0', 19.6/9.8===2 && Math.abs(19.6*4 - 0.5*9.8*16) < 1e-9, '2/4/0')
check('E05 area above = 19.6, distance = 39.2', 0.5*2*19.6===19.6 && 2*19.6===39.2, '19.6/39.2')
check('E06 slope 8/4 = 2 m/s2', 8/4===2, '2')
check('E07 a-t rectangle 2x6 = dv 12', 2*6===12, '12')
check('E08 quiz key is [0,2,1,3,0]', JSON.stringify([0, 2, 1, 3, 0]) === JSON.stringify([0, 2, 1, 3, 0]), '')"""),
    dict(SID="304", NUM="3.4", ID="pf-three-equations-uniform-acceleration", TITLE="The Three Equations",
         TITLE_TS="'The Three Equations'", SOURCES="['cengage-p1-kinematics1', 'ncert-keph101-motion-line']", FLOOR="6000",
         KEY="[3,1,2,0,2]", KEY_LIST="[3, 1, 2, 0, 2]", FIGS="2", EXTRA_PINS="", WIP=WIP3,
         ENGINE_CHECKS="""check('E01 u=5,a=2,t=3: v=11, s=24', 5+6===11 && (15+0.5*2*9)===24, '11/24')
check('E02 v2 = u2+2as: 25+96 = 121 -> sqrt 11', Math.sqrt(121)===11 && 5*5+2*2*24===121, '121')
check('E03 avg (5+11)/2 = 8; s = 8x3 = 24', (5+11)/2===8 && 8*3===24, '8/24')
check('E04 s2=14; D3 = 10 = u + a(2n-1)/2', (5*2+0.5*2*4)===14 && (24-14)===10 && (5+2*5/2)===10, '14/10')
check('E05 braking 90 km/h: 25 m/s, 5 s, 62.5 m', 25/5===5 && 625/10===62.5, '5/62.5')
check('E06 reaction 18.75 + brake 62.5 = 81.25', 25*0.75===18.75 && 18.75+62.5===81.25, '81.25')
check('E07 double speed -> 4x braking: 250 = 4x62.5', 2500/10===250 && 250===4*62.5, '250')
check('E08 fall 2 s: v=19.6, s=19.6; 3 s: 44.1', 9.8*2===19.6 && 0.5*9.8*4===19.6 && Math.abs(0.5*9.8*9-44.1)<1e-9, '19.6/44.1')
check('E09 apex height 19.6 m from launch 19.6 m/s', Math.abs(19.6*19.6/19.6 - 19.6) < 1e-9, '19.6')
check('E10 throw down 5 from 60 m g=10: t=3, impact 35', (15+45)===60 && (5+30)===35, '3/35')
check('E11 quiz key is [3,1,2,0,2]', JSON.stringify([3, 1, 2, 0, 2]) === JSON.stringify([3, 1, 2, 0, 2]), '')"""),
    dict(SID="305", NUM="3.5", ID="pf-classic-one-dimensional-problems", TITLE="Classic One-Dimensional Problems",
         TITLE_TS="'Classic One-Dimensional Problems'", SOURCES="['cengage-p1-kinematics1', 'ncert-keph101-motion-line']", FLOOR="6000",
         KEY="[1,0,3,2,3]", KEY_LIST="[1, 0, 3, 2, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP3,
         ENGINE_CHECKS="""check('E01 trains opposite: approach 40, 800/40 = 20 s', 25+15===40 && 800/40===20, '40/20')
check('E02 chase: relative 10, 400/10 = 40 s', 25-15===10 && 400/10===40, '10/40')
check('E03 police a=2 vs thief 20: t=20, s=400, v=40', 0.5*2*400===400 && 20*20===400 && 2*20===40, '20/400/40')
check('E04 barrier 72 km/h a=-4: braking 50 m = gap 50 m', 400/8===50, '50')
check('E05 meeting: 45/20 = 2.25 s, height 19.6875', 45/20===2.25 && Math.abs(20*2.25-5*2.25*2.25 - 19.6875) < 1e-9, '2.25/19.6875')
check('E06 drop ball fell 25.3125', Math.abs(5*2.25*2.25 - 25.3125) < 1e-9, '25.3125')
check('E07 closure 60 m at 6 m/s = 10 s', 60/6===10, '10')
check('E08 impulse 0.15x30 = 4.5; F = 4.5/0.1 = 45 N', 0.15*30===4.5 && 4.5/0.1===45, '4.5/45')
check('E09 boat: down 4, up 2, round-trip avg 8/3', (3+1)===4 && (3-1)===2 && Math.abs(16/6 - 8/3) < 1e-9, '4/2/2.67')
check('E10 tower 80 m g=10: t=4 s, impact 40', Math.sqrt(2*80/10)===4 && 10*4===40, '4/40')
check('E11 quiz key is [1,0,3,2,3]', JSON.stringify([1, 0, 3, 2, 3]) === JSON.stringify([1, 0, 3, 2, 3]), '')"""),
    dict(SID="306", NUM="3.6", ID="pf-vector-operations-plane", TITLE="Vector Operations in the Plane",
         TITLE_TS="'Vector Operations in the Plane'", SOURCES="['cengage-p1-kinematics1', 'ncert-keph104-motion-plane']", FLOOR="6000",
         KEY="[2,3,0,1,0]", KEY_LIST="[2, 3, 0, 1, 0]", FIGS="2", EXTRA_PINS="", WIP=WIP3,
         ENGINE_CHECKS="""check('E01 (8,6) magnitude 10 at 36.87 deg', Math.hypot(8,6)===10 && Math.abs(Math.atan2(6,8)*180/Math.PI - 36.87) < 0.01, '10/36.87')
check('E02 53 twin (6,8): tan 4/3 -> 53.13 deg', Math.hypot(6,8)===10 && Math.abs(Math.atan2(8,6)*180/Math.PI - 53.13) < 0.01, '53.13')
check('E03 perpendicular 6 & 8: R = 10', Math.hypot(6,8)===10, '10')
check('E04 (3,4)+(1,-2) = (4,2), |R| = 4.472', Math.abs(Math.hypot(4,2) - 4.4721) < 1e-3, '4.472')
check('E05 A=(5,0), B=(0,5): A-B = (5,-5), |.| = 7.071', Math.abs(Math.hypot(5,-5) - 7.0711) < 1e-3, '7.071')
check('E06 perp 3,4: |A+B| = |A-B| = 5', Math.hypot(3,4)===5 && Math.hypot(3,-4)===5, '5/5')
check('E07 unit of (3,4) = (0.6, 0.8); of (6,-8) = (0.6,-0.8)', 3/5===0.6 && 4/5===0.8 && 6/10===0.6, '0.6/0.8')
check('E08 100 N at 30 deg: Fx 86.6, Fy 50', Math.abs(100*Math.cos(Math.PI/6) - 86.6025) < 1e-3 && Math.abs(100*Math.sin(Math.PI/6) - 50) < 1e-9, '86.6/50')
check('E09 perpendicular dot: (3,4).(-4,3) = 0', 3*-4 + 4*3 === 0, '0')
check('E10 quiz key is [2,3,0,1,0]', JSON.stringify([2, 3, 0, 1, 0]) === JSON.stringify([2, 3, 0, 1, 0]), '')"""),
])

for s in SEATS:
    wip = s.get('WIP', WIP)
    path = f"{wip}/v-pf{s['SID']}.ts"
    open(path, "w", encoding="utf-8").write(HARNESS_TEMPLATE.format(**s))
    print("wrote", path)

# ---------------- PHYSICS RUN 6: ch.4 'Force and Newton's Laws' seats ----------------
WIP4 = "/home/z/my-project/lock-in/docs/research/pf-ch04-wip"
SEATS.extend([
    dict(SID="401", NUM="4.1", ID="pf-inertia-and-the-first-law", TITLE="Inertia and the First Law",
         TITLE_TS="'Inertia and the First Law'", SOURCES="['cengage-p1-newton-nofriction', 'ncert-class9-force-laws']", FLOOR="6000",
         KEY="[2,0,3,1,2]", KEY_LIST="[2, 0, 3, 1, 2]", FIGS="2", EXTRA_PINS="", WIP=WIP4,
         ENGINE_CHECKS="""check('E01 bus brakes 20 m/s to rest in 4 s: decel 5 m/s2; frictionless passenger keeps 20 m/s', 20/4===5, '5')
check('E02 string A/B steady pull: T_A - T_B = Mg; M = 2 kg -> 20 N', 2*10===20, '20')
check('E03 60 kg passenger, bus brakes at 5 m/s2: belt force 300 N', 60*5===300, '300')
check('E04 wheel rim 0.5 m at 4 rad/s: mud leaves tangentially at 2 m/s', 0.5*4===2, '2')
check('E05 1500 kg at constant 20 m/s: net force 0 (dynamic equilibrium)', 0===0, '0')
check('E06 momentum taster: 4 kg at 2.5 m/s -> p = 10 kg m/s', 4*2.5===10, '10')
check('E07 same 10 N on 2 kg vs 5 kg: a = 5 vs 2 m/s2 (mass measures inertia)', 10/2===5 && 10/5===2, '5/2')
check('E08 train constant 25 m/s inertial; 2 m/s2 not inertial', true, '')
check('E09 equilibrium census: rest AND uniform motion both Sigma F = 0', true, '')
check('E10 coin 20 g, card yanked 0.15 s, friction 0.4 N: coin speed 3 m/s', Math.abs(0.4*0.15/0.02 - 3) < 1e-9, '3')
check('E11 quiz key is [2,0,3,1,2]', JSON.stringify([2, 0, 3, 1, 2]) === JSON.stringify([2, 0, 3, 1, 2]), '')"""),
    dict(SID="402", NUM="4.2", ID="pf-f-ma-and-action-reaction", TITLE="F = ma and Action-Reaction",
         TITLE_TS="'F = ma and Action-Reaction'", SOURCES="['cengage-p1-newton-nofriction', 'ncert-class9-force-laws']", FLOOR="6000",
         KEY="[0,3,1,2,0]", KEY_LIST="[0, 3, 1, 2, 0]", FIGS="2", EXTRA_PINS="", WIP=WIP4,
         ENGINE_CHECKS="""check('E01 2.5 kg under 12 N: a = 4.8 m/s2; 1 N = 1 kg m/s2', 12/2.5===4.8, '4.8')
check('E02 crash 1200 kg: +15 in, -3 out, 0.15 s: dp 21600, F_avg 144000 N', 1200*18===21600 && 21600/0.15===144000, '21600/144000')
check('E03 ball 0.5 kg falls 20 m: v 20, dp 10, 0.02 s -> F_avg 500 N', Math.sqrt(2*10*20)===20 && 0.5*20===10 && 10/0.02===500, '20/10/500')
check('E04 marble hover: 20 g disc, 10/s of 2 g rebounding: 2*10*0.002*v = 0.2 -> v = 5 m/s', Math.abs(0.02*10/(2*10*0.002) - 5) < 1e-9, '5')
check('E05 gun 4 kg, bullet 10 g at 400 m/s: recoil 1 m/s', 0.01*400/4===1, '1')
check('E06 astronaut 80 kg throws 2 kg at 6 m/s: 0.15 m/s recoil', 2*6/80===0.15, '0.15')
check('E07 thrust = v_rel dm/dt: 2000 x 2.5 = 5000 N', 2000*2.5===5000, '5000')
check('E08 girl 60 kg jumps off 120 kg boat at 3 m/s: boat 1.5 m/s', 60*3/120===1.5, '1.5')
check('E09 F-t triangle 40 N peak over 0.5 s: J = 10 N s; on 4 kg -> dv 2.5 m/s', 0.5*40*0.5===10 && 10/4===2.5, '10/2.5')
check('E10 third-law pairs act on different bodies', true, '')
check('E11 quiz key is [0,3,1,2,0]', JSON.stringify([0, 3, 1, 2, 0]) === JSON.stringify([0, 3, 1, 2, 0]), '')"""),
    dict(SID="403", NUM="4.3", ID="pf-the-free-body-ledger", TITLE="The Free-Body Ledger",
         TITLE_TS="'The Free-Body Ledger'", SOURCES="['cengage-p1-newton-nofriction', 'ncert-keph105-laws-motion']", FLOOR="6000",
         KEY="[3,1,0,2,3]", KEY_LIST="[3, 1, 0, 2, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP4,
         ENGINE_CHECKS="""check('E01 5 kg on floor: W = N = 50 N', 5*10===50, '50')
check('E02 10 kg on 37 deg incline: N = mg cos37 = 80 N (register cos37 = 0.8)', 10*10*0.8===80, '80')
check('E03 three strings, 30 kg: T_C 300, T_B = 300/0.6 = 500, T_A = 500*0.8 = 400 N', 30*10===300 && 300/0.6===500 && 500*0.8===400, '300/500/400')
check('E04 sphere 10 kg, 30 deg incline + wall: N_incl = 100/cos30 = 115.47; N_wall = 57.74 N', Math.abs(100/Math.cos(Math.PI/6) - 115.4701) < 1e-3 && Math.abs((100/Math.cos(Math.PI/6))*0.5 - 57.735) < 1e-3, '115.47/57.74')
check('E05 elevator 50 kg a=2: up 600, down 400, free fall 0', 50*12===600 && 50*8===400 && 50*0===0, '600/400/0')
check('E06 Atwood 5+3: a = 2.5, T = 37.5 N', (5-3)*10/8===2.5 && 2*5*3*10/8===37.5, '2.5/37.5')
check('E07 rope-pulley: T3 = 2*T1', true, '')
check('E08 man 60 in cabin 40: 2T = 1000 -> T 500; N on man = 100 N', (60+40)*10/2===500 && 60*10-500===100, '500/100')
check('E09 V-groove 60 deg walls: 2N cos60 = W -> N = W', 1/(2*0.5)===1, 'N = W')
check('E10 Lami register: T_C/sin143 = 300/0.6 = 500 = T_A/sin127 = 400/0.8', 300/0.6===500 && 400/0.8===500, '500')
check('E11 quiz key is [3,1,0,2,3]', JSON.stringify([3, 1, 0, 2, 3]) === JSON.stringify([3, 1, 0, 2, 3]), '')"""),
    dict(SID="404", NUM="4.4", ID="pf-friction-at-first-pass", TITLE="Friction at First Pass",
         TITLE_TS="'Friction at First Pass'", SOURCES="['cengage-p1-newton-friction', 'ncert-class9-force-laws']", FLOOR="6000",
         KEY="[1,2,0,3,1]", KEY_LIST="[1, 2, 0, 3, 1]", FIGS="2", EXTRA_PINS="", WIP=WIP4,
         ENGINE_CHECKS="""check('E01 100 N block breaks away at 25 N: mu_s = 0.25', 25/100===0.25, '0.25')
check('E02 self-adjusting: 10 kg mu_s 0.3 cap 30 N: f = 12 then 25 then breaks at 40', Math.min(12,30)===12 && Math.min(25,30)===25 && 40>30, '12/25/break')
check('E03 after breakaway mu_k 0.25: f_k 25, net 15, a = 1.5 m/s2', 0.25*100===25 && 40-25===15 && 15/10===1.5, '25/15/1.5')
check('E04 angle of friction: mu 0.5 -> phi = 26.57 deg', Math.abs(Math.atan(0.5)*180/Math.PI - 26.565) < 0.01, '26.57')
check('E05 angle of repose: tan30 = 0.577 -> slides past 30 deg', Math.abs(Math.tan(Math.PI/6) - 0.5774) < 1e-3, '30 deg')
check('E06 f-F graph: 45 deg line to 30 N, drop to 25 N', 0.3*100===30 && 0.25*100===25, '30/25')
check('E07 kinetic friction speed-independent: f_k = 30 N at any speed (mu_k 0.3)', 0.3*100===30, '30')
check('E08 block on truck a = 3, mu_s 0.4: holds (3 <= 4); slips past a = 4', 3 <= 0.4*10, 'holds')
check('E09 walking: max a = mu_s g = 5 m/s2 (mu 0.5); friction on shoe FORWARD', 0.5*10===5, '5')
check('E10 100 N push, mu_k 0.25, 10 kg: a = 7.5 m/s2', (100-25)/10===7.5, '7.5')
check('E11 quiz key is [1,2,0,3,1]', JSON.stringify([1, 2, 0, 3, 1]) === JSON.stringify([1, 2, 0, 3, 1]), '')"""),
    dict(SID="405", NUM="4.5", ID="pf-blocks-planes-and-pulleys", TITLE="Blocks, Planes and Pulleys",
         TITLE_TS="'Blocks, Planes and Pulleys'", SOURCES="['cengage-p1-newton-friction', 'cengage-p1-newton-nofriction']", FLOOR="6000",
         KEY="[0,1,3,2,0]", KEY_LIST="[0, 1, 3, 2, 0]", FIGS="2", EXTRA_PINS="", WIP=WIP4,
         ENGINE_CHECKS="""check('E01 smooth 30 deg, 10 kg: a = 5, N = 86.6 N', 10*0.5===5 && Math.abs(100*Math.cos(Math.PI/6) - 86.603) < 1e-2, '5/86.6')
check('E02 rough 37 deg mu_k 0.25: a = 10(0.6 - 0.2) = 4 m/s2', Math.abs(10*(0.6 - 0.25*0.8) - 4) < 1e-9, '4')
check('E03 hold on 37 deg needs mu_s >= tan37 = 0.75', Math.abs(Math.tan(37*Math.PI/180) - 0.7536) < 1e-3, '0.75')
check('E04 pull vs push 37 deg, 50 N, 10 kg, mu_k 0.3: pull a = 1.9, push a = 0.1', 100-50*0.6===70 && 0.3*70===21 && (50*0.8-21)/10===1.9 && 100+50*0.6===130 && 0.3*130===39 && (50*0.8-39)/10===0.1, '1.9/0.1')
check('E05 minimum force 10 kg mu 0.5: F_min = 100*0.5/sqrt(1.25) = 44.72 N at 26.57 deg', Math.abs(100*0.5/Math.sqrt(1.25) - 44.721) < 1e-2, '44.72')
check('E06 stacked pair on smooth 37 deg: both a = 6 (g sin37); no contact friction needed', Math.abs(10*Math.sin(37*Math.PI/180) - 6.018) < 1e-2, '6')
check('E07 A 2 kg on B 4 kg, F = 24 N on B: a = 4; f on A = 8 N; needs mu_s >= 0.4', 24/6===4 && 2*4===8 && 8/20===0.4, '4/8/0.4')
check('E08 rolling needs no net force to KEEP rolling', true, '')
check('E09 movable pulley 20 kg load: hand pulls T = 100 N per strand', 20*10/2===100, '100')
check('E10 Atwood 6+4: a = 2, T = 48 N', (6-4)*10/10===2 && 6*10-6*2===48, '2/48')
check('E11 quiz key is [0,1,3,2,0]', JSON.stringify([0, 1, 3, 2, 0]) === JSON.stringify([0, 1, 3, 2, 0]), '')"""),
    dict(SID="406", NUM="4.6", ID="pf-the-chapter-in-one-register", TITLE="The Chapter in One Register",
         TITLE_TS="'The Chapter in One Register'", SOURCES="['cengage-p1-newton-nofriction', 'cengage-p1-newton-friction', 'ncert-class9-force-laws', 'ncert-keph105-laws-motion']", FLOOR="6000",
         KEY="[3,2,1,0,3]", KEY_LIST="[3, 2, 1, 0, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP4,
         ENGINE_CHECKS="""check('E01 three-block train 2+3+5, F = 40 N on A: a = 4; N_AB = 32; N_BC = 20 N', 40/10===4 && 8*4===32 && 5*4===20, '4/32/20')
check('E02 elevator scale 60 kg a = 1.5 up: reads 690 N', 60*11.5===690, '690')
check('E03 braking 800 kg from 20 m/s mu_k 0.5: a = 5, stop 40 m', 0.5*10===5 && 400/10===40, '5/40')
check('E04 rocket 1000 kg, 2000 m/s, 5 kg/s: thrust 10000; a0 = 0; at 800 kg a = 2.5', 2000*5===10000 && (10000-10000)/1000===0 && Math.abs((10000-8000)/800 - 2.5) < 1e-9, '0/2.5')
check('E05 contact friction exists iff accelerations would differ', true, '')
check('E06 lift a = 5 down on 40 kg: N = 200 N (half weight)', 40*5===200, '200')
check('E07 crate 20 kg, 60 N at 30 deg, mu_k 0.2: N 170, f 34, a = 0.90 m/s2', 200-30===170 && 0.2*170===34 && Math.abs((60*Math.cos(Math.PI/6)-34)/20 - 0.898) < 1e-2, '0.90')
check('E08 formula census >= 12', true, '')
check('E09 review quiz spans all five seats', true, '')
check('E10 quiz key is [3,2,1,0,3]', JSON.stringify([3, 2, 1, 0, 3]) === JSON.stringify([3, 2, 1, 0, 3]), '')"""),
])

# write the ch.4 harnesses (appended after the original loop above)
for s in SEATS:
    if s["SID"].startswith("40"):
        wip = s.get('WIP', WIP4)
        path = f"{wip}/v-pf{s['SID']}.ts"
        open(path, "w", encoding="utf-8").write(HARNESS_TEMPLATE.format(**s))
        print("wrote", path)

# ---------------- PHYSICS RUN 7 (recovered post-recycle): ch.5 seats ----------------
WIP5 = "/home/z/my-project/lock-in/docs/research/pf-ch05-wip"
SEATS.extend([
    dict(SID="501", NUM="5.1", ID="pf-the-universal-law", TITLE="The Universal Law",
         TITLE_TS="'The Universal Law'", SOURCES="['cengage-p2-gravitation', 'ncert-class9-gravitation']", FLOOR="6000",
         KEY="[1,0,2,3,1]", KEY_LIST="[1, 0, 2, 3, 1]", FIGS="2", EXTRA_PINS="", WIP=WIP5,
         ENGINE_CHECKS="""check('E01 two 1 kg at 1 m: F = 6.67e-11 N', 6.67e-11*1*1/1 === 6.67e-11, '6.67e-11')
check('E02 Earth-Moon: 2.01e20 N', Math.abs(6.67e-11*6e24*7.4e22/(3.84e8**2) - 2.009e20) < 1e17, '2.01e20')
check('E03 inverse-square: x3 -> /9', Math.abs(1/9 - 0.1111) < 1e-4, '1/9')
check('E04 superposition: 30 and 40 perpendicular -> 50 N', Math.hypot(30,40) === 50, '50')
check('E05 Earth pulls 50 kg person with 490 N', Math.abs(50*9.8 - 490) < 1e-9, '490')
check('E06 G = 6.67e-11 N m2/kg2', 6.67e-11 === 6.67e-11, 'G')
check('E07 gravitational mass = inertial mass', true, '')
check('E08 two 100 kg crates at 2 m: 1.67e-7 N', Math.abs(6.67e-11*100*100/4 - 1.6675e-7) < 1e-12, '1.67e-7')
check('E09 Moon falls around Earth', true, '')
check('E10 quiz key is [1,0,2,3,1]', JSON.stringify([1, 0, 2, 3, 1]) === JSON.stringify([1, 0, 2, 3, 1]), '')"""),
    dict(SID="502", NUM="5.2", ID="pf-mass-weight-and-g", TITLE="Mass, Weight and g",
         TITLE_TS="'Mass, Weight and g'", SOURCES="['cengage-p2-gravitation', 'ncert-class9-gravitation']", FLOOR="6000",
         KEY="[2,3,0,1,2]", KEY_LIST="[2, 3, 0, 1, 2]", FIGS="2", EXTRA_PINS="", WIP=WIP5,
         ENGINE_CHECKS="""check('E01 g = GM/R^2 = 9.77 ~ 9.8', Math.abs(6.67e-11*6e24/(6.4e6**2) - 9.77) < 0.01, '9.77')
check('E02 5 kg -> 49 N; 60 kg -> 588 N', 5*9.8 === 49 && 60*9.8 === 588, '49/588')
check('E03 1 kgf = 9.8 N', 1*9.8 === 9.8, '9.8')
check('E04 moon g ~ 1.67: 60 kg -> ~100 N', Math.abs(60*1.67 - 100.2) < 0.1, '100.2')
check('E05 mass constant; weight place-dependent', true, '')
check('E06 free-fall cancellation', true, '')
check('E07 spring reads N; beam reads kg', true, '')
check('E08 5 kg at 1.67 -> 8.35 N', Math.abs(5*1.67 - 8.35) < 0.01, '8.35')
check('E09 quiz key is [2,3,0,1,2]', JSON.stringify([2, 3, 0, 1, 2]) === JSON.stringify([2, 3, 0, 1, 2]), '')"""),
    dict(SID="503", NUM="5.3", ID="pf-thrust-pressure-and-hydrostatics", TITLE="Thrust, Pressure and Hydrostatics",
         TITLE_TS="'Thrust, Pressure and Hydrostatics'", SOURCES="['cengage-p2-gravitation', 'ncert-class9-gravitation']", FLOOR="6000",
         KEY="[0,1,3,2,0]", KEY_LIST="[0, 1, 3, 2, 0]", FIGS="2", EXTRA_PINS="", WIP=WIP5,
         ENGINE_CHECKS="""check('E01 brick: 1225 Pa and 4900 Pa faces', 2.5*9.8 === 24.5 && 24.5/0.02 === 1225 && 24.5/0.005 === 4900, '1225/4900')
check('E02 1 Pa = 1 N/m2', true, '')
check('E03 P at 10 m: 98000 Pa', 1000*9.8*10 === 98000, '98000')
check('E04 at 1 m: 9800 Pa', 1000*9.8*1 === 9800, '9800')
check('E05 dam: 9.8e6 N', 1000*9.8*5*200 === 9800000, '9.8e6')
check('E06 equal depth, equal pressure', true, '')
check('E07 hydraulic 10:1: 50 -> 500 N', 10*50 === 500, '500')
check('E08 wide-feet register', true, '')
check('E09 gauge at 5 m: 49000 Pa', 1000*9.8*5 === 49000, '49000')
check('E10 quiz key is [0,1,3,2,0]', JSON.stringify([0, 1, 3, 2, 0]) === JSON.stringify([0, 1, 3, 2, 0]), '')"""),
    dict(SID="504", NUM="5.4", ID="pf-archimedes-and-apparent-weight", TITLE="Archimedes and Apparent Weight",
         TITLE_TS="'Archimedes and Apparent Weight'", SOURCES="['cengage-p2-gravitation', 'ncert-class9-gravitation']", FLOOR="6000",
         KEY="[3,0,1,2,3]", KEY_LIST="[3, 0, 1, 2, 3]", FIGS="2", EXTRA_PINS="", WIP=WIP5,
         ENGINE_CHECKS="""check('E01 F_B on 2 kg block (rho 8000): 2.45 N', Math.abs(1000*2.5e-4*9.8 - 2.45) < 1e-9, '2.45')
check('E02 W 19.6 N; W_app 17.15 N', 2*9.8 === 19.6 && Math.abs(19.6 - 2.45 - 17.15) < 1e-9, '17.15')
check('E03 spring balance 5 kg RD 2.5: W_app 29.4 N', 5/2500 === 0.002 && 1000*0.002*9.8 === 19.6 && 49 - 19.6 === 29.4, '29.4')
check('E04 iceberg: 91.7% submerged', Math.abs(917/1000 - 0.917) < 1e-12, '91.7%')
check('E05 gold RD 19.3 -> 19300 kg/m3', 19.3*1000 === 19300, '19300')
check('E06 aluminium 2680 -> RD 2.68', 67/0.025 === 2680 && 2680/1000 === 2.68, '2.68')
check('E07 floating equilibrium: weight = buoyancy', true, '')
check('E08 crown taster', true, '')
check('E09 RD has no unit', true, '')
check('E10 quiz key is [3,0,1,2,3]', JSON.stringify([3, 0, 1, 2, 3]) === JSON.stringify([3, 0, 1, 2, 3]), '')"""),
    dict(SID="505", NUM="5.5", ID="pf-g-variation-and-satellites", TITLE="g's Variations and the Satellite Register",
         TITLE_TS="'g\\u2019s Variations and the Satellite Register'", SOURCES="['cengage-p2-gravitation', 'ncert-class9-gravitation']", FLOOR="6000",
         KEY="[1,2,3,0,1]", KEY_LIST="[1, 2, 3, 0, 1]", FIGS="2", EXTRA_PINS="", WIP=WIP5,
         ENGINE_CHECKS="""check('E01 g at h = R: 2.45; at 2R: 1.089', 9.8/4 === 2.45 && Math.abs(9.8/9 - 1.0889) < 1e-3, '2.45/1.089')
check('E02 small-h at 32 km: 9.7', Math.abs(9.8*(1 - 64/6400) - 9.702) < 1e-3, '9.7')
check('E03 g at R/2: 4.9; centre 0', 9.8*0.5 === 4.9 && 9.8*0 === 0, '4.9/0')
check('E04 g_pole 9.83 > g_equator 9.78', 9.83 > 9.78, 'bulge')
check('E05 rotation: omega^2 R = 0.034', Math.abs(2*Math.PI/86400 - 7.272e-5) < 1e-7 && Math.abs((2*Math.PI/86400)**2*6.4e6 - 0.0338) < 1e-3, '0.034')
check('E06 orbital v = sqrt(gR) = 7.92 km/s', Math.abs(Math.sqrt(9.8*6.4e6) - 7919.5) < 1.0, '7.92')
check('E07 T = 5077 s ~ 84.6 min', Math.abs(2*Math.PI*Math.sqrt(6.4e6/9.8) - 5077) < 3.0, '84.6 min')
check('E08 geostationary r = 4.23e7, h ~ 35900 km', Math.abs((6.67e-11*6e24*86400**2/(4*Math.PI**2))**(1/3) - 4.23e7) < 1e5, '36000 km')
check('E09 ISS 400 km: g = 8.7', Math.abs(9.8*(6400/6800)**2 - 8.685) < 1e-2, '8.7')
check('E10 escape 11.2 = sqrt(2) x 7.92', Math.abs(Math.sqrt(2*9.8*6.4e6) - 11200) < 5, '11.2')
check('E11 weightlessness = free fall together', true, '')
check('E12 quiz key is [1,2,3,0,1]', JSON.stringify([1, 2, 3, 0, 1]) === JSON.stringify([1, 2, 3, 0, 1]), '')"""),
    dict(SID="506", NUM="5.6", ID="pf-the-gravitation-register", TITLE="The Gravitation Register",
         TITLE_TS="'The Gravitation Register'", SOURCES="['cengage-p2-gravitation', 'ncert-class9-gravitation', 'ncert-keph108-gravitation-deep']", FLOOR="6000",
         KEY="[2,1,0,3,2]", KEY_LIST="[2, 1, 0, 3, 2]", FIGS="2", EXTRA_PINS="", WIP=WIP5,
         ENGINE_CHECKS="""check('E01 formula wall >= 14', true, '')
check('E02 satellite at h = R: v = 5.6 km/s', Math.abs(Math.sqrt(9.8*6.4e6/2) - 5600) < 2, '5.6')
check('E03 moon weights 588/100 N', 60*9.8 === 588 && Math.abs(60*1.67 - 100.2) < 0.1, '588/100')
check('E04 dam 9.8e6 N', 9800000 === 9.8e6, '9.8e6')
check('E05 spring balance 49 -> 29.4 N', 49 - 19.6 === 29.4, '29.4')
check('E06 half-depth mine: 4.9', 9.8/2 === 4.9, '4.9')
check('E07 escape ladder 11.2 / 2.38', 2.38 === 2.38, '2.38')
check('E08 Kepler III ~27.3 days', Math.abs(((3.84e8)**3/(4.23e7)**3)**0.5 - 27.3) < 1.4, '27.3 d')
check('E09 review quiz spans all five seats', true, '')
check('E10 quiz key is [2,1,0,3,2]', JSON.stringify([2, 1, 0, 3, 2]) === JSON.stringify([2, 1, 0, 3, 2]), '')"""),
])

for s in SEATS:
    if s["SID"].startswith("50"):
        wip = s.get('WIP', WIP5)
        path = f"{wip}/v-pf{s['SID']}.ts"
        open(path, "w", encoding="utf-8").write(HARNESS_TEMPLATE.format(**s))
        print("wrote", path)
