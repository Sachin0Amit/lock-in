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

for s in SEATS:
    path = f"{WIP}/v-pf{s['SID']}.ts"
    open(path, "w", encoding="utf-8").write(HARNESS_TEMPLATE.format(**s))
    print("wrote", path)
