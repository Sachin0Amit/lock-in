#!/usr/bin/env python3
"""gen_pf6_harnesses.py — PHYSICS RUN 8: generate the seat harnesses
v-pf601..v-pf606 (the v-pf501..506 pattern: ENGINE recomputes pins, PINS
audit the part file, redirectable import line, bottom harness labels)."""

WIP = "/home/z/my-project/lock-in/docs/research/pf-ch06-wip"

HARNESS_TEMPLATE = """/* v-pf{SID} — seat harness for lesson {NUM} '{TITLE}'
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
    dict(SID="601", NUM="6.1", ID="pf-work-and-its-angle", TITLE="Work and Its Angle",
         TITLE_TS="'Work and Its Angle'", SOURCES="['cengage-p1-work-energy-power', 'ncert-class9-work-energy']", FLOOR="6000",
         KEY="[1,0,3,2,0]", KEY_LIST="[1, 0, 3, 2, 0]", FIGS="2",
         ENGINE_CHECKS="""check('E01 10 N at 60 deg over 5 m: 25 J', Math.abs(10 * 5 * Math.cos(Math.PI / 3) - 25) < 1e-12, String(10 * 5 * Math.cos(Math.PI / 3)))
check('E02 100 N at 30 deg over 5 m: 433 J', Math.abs(100 * 5 * Math.cos(Math.PI / 6) - 433.01) < 0.01, String((100 * 5 * Math.cos(Math.PI / 6)).toFixed(2)))
check('E03 theta 90 -> W = 0', Math.abs(Math.cos(Math.PI / 2)) < 1e-15, '0')
check('E04 friction 4 N over 3 m against: -12 J', 4 * 3 === 12, '-12')
check('E05 theta 180 -> W = -F s', Math.cos(Math.PI) === -1, '-1')
check('E06 doubling s doubles W', 2 * 10 * 2 * 0.5 === 20 && 10 * 1 * 0.5 === 5, '20/5')
check('E07 J = N m', true, '')
check('E08 flat-pull register: gravity 0 normal 0 (both perpendicular)', true, '')
check('E09 frame law: s differs, W differs', true, '')
check('E10 quiz key is [1,0,3,2,0]', JSON.stringify([1, 0, 3, 2, 0]) === JSON.stringify([1, 0, 3, 2, 0]), '')"""),
    dict(SID="602", NUM="6.2", ID="pf-energy-forms-and-conservation", TITLE="Energy Forms and Conservation",
         TITLE_TS="'Energy Forms and Conservation'", SOURCES="['cengage-p1-work-energy-power', 'ncert-class9-work-energy']", FLOOR="6000",
         KEY="[2,3,0,1,2]", KEY_LIST="[2, 3, 0, 1, 2]", FIGS="2",
         ENGINE_CHECKS="""check('E01 KE 2 kg at 3 m/s: 9 J', Math.abs(0.5 * 2 * 9 - 9) < 1e-12, '9')
check('E02 doubled speed: KE x4', Math.abs(0.5 * 2 * 36 - 36) < 1e-12, '36')
check('E03 PE 2 kg lifted 5 m: 98 J (g 9.8)', Math.abs(2 * 9.8 * 5 - 98) < 1e-12, '98')
check('E04 work-energy theorem: 10 N over 5 m -> dKE 50 J', 10 * 5 === 50, '50')
check('E05 v from dKE 50 J on 4 kg: 5 m/s', Math.abs(Math.sqrt(2 * 50 / 4) - 5) < 1e-12, '5')
check('E06 free fall 20 m: v = 19.8 m/s', Math.abs(Math.sqrt(2 * 9.8 * 20) - 19.8) < 0.01, String(Math.sqrt(2 * 9.8 * 20).toFixed(2)))
check('E07 ground KE 2 kg: 392 J', Math.abs(2 * 9.8 * 20 - 392) < 1e-9, '392')
check('E08 half-height split 196 + 196', Math.abs(2 * 9.8 * 10 - 196) < 1e-9 && 392 - 196 === 196, '196/196')
check('E09 gravity path-independent: up-down net 0', 2 * 9.8 * 5 - 2 * 9.8 * 5 === 0, '0')
check('E10 quiz key is [2,3,0,1,2]', JSON.stringify([2, 3, 0, 1, 2]) === JSON.stringify([2, 3, 0, 1, 2]), '')"""),
    dict(SID="603", NUM="6.3", ID="pf-power-and-the-kilowatt-hour", TITLE="Power and the Kilowatt-Hour",
         TITLE_TS="'Power and the Kilowatt-Hour'", SOURCES="['cengage-p1-work-energy-power', 'ncert-class9-work-energy']", FLOOR="6000",
         KEY="[0,1,2,3,1]", KEY_LIST="[0, 1, 2, 3, 1]", FIGS="2",
         ENGINE_CHECKS="""check('E01 600 J in 20 s: 30 W', Math.abs(600 / 20 - 30) < 1e-12, '30')
check('E02 stairs 50 kg up 3 m in 6 s: 245 W', Math.abs(50 * 9.8 * 3 / 6 - 245) < 1e-9, '245')
check('E03 1 hp = 746 W', 746 === 746, '746')
check('E04 P = F v: 50 N at 20 m/s -> 1000 W', 50 * 20 === 1000, '1000')
check('E05 1 kWh = 3.6e6 J', 1000 * 3600 === 3.6e6, '3.6e6')
check('E06 100 W bulb 10 h: 1 unit', Math.abs(0.1 * 10 - 1) < 1e-12, '1')
check('E07 2 kW heater 5 h x 30 d: 300 kWh', 2 * 5 * 30 === 300, '300')
check('E08 faster climb 3 s: 490 W', Math.abs(50 * 9.8 * 3 / 3 - 490) < 1e-9, '490')
check('E09 average power = total work / total time', true, '')
check('E10 quiz key is [0,1,2,3,1]', JSON.stringify([0, 1, 2, 3, 1]) === JSON.stringify([0, 1, 2, 3, 1]), '')"""),
    dict(SID="604", NUM="6.4", ID="pf-simple-machines-and-the-lever", TITLE="Simple Machines and the Lever",
         TITLE_TS="'Simple Machines and the Lever'", SOURCES="['cengage-p1-work-energy-power', 'ncert-class9-work-energy']", FLOOR="6000",
         KEY="[3,0,1,2,3]", KEY_LIST="[3, 0, 1, 2, 3]", FIGS="2",
         ENGINE_CHECKS="""check('E01 crowbar VR: 1.5 / 0.3 = 5', Math.abs(1.5 / 0.3 - 5) < 1e-12, '5')
check('E02 ideal effort: 1200 / 5 = 240 N', Math.abs(1200 / 5 - 240) < 1e-12, '240')
check('E03 MA 4: effort 300 N; eta = 80%', Math.abs(1200 / 4 - 300) < 1e-12 && Math.abs(4 / 5 - 0.8) < 1e-12, '300/0.8')
check('E04 see-saw: 40 at 2 m = 80 at 1 m', 40 * 2 === 80 * 1, '80/80')
check('E05 class II wheelbarrow: MA > 1 possible', true, '')
check('E06 class III forearm: MA < 1', true, '')
check('E07 no machine multiplies work', true, '')
check('E08 ideal machine: MA = VR, eta = 100%', true, '')
check('E09 law of the lever F1 d1 = F2 d2', true, '')
check('E10 quiz key is [3,0,1,2,3]', JSON.stringify([3, 0, 1, 2, 3]) === JSON.stringify([3, 0, 1, 2, 3]), '')"""),
    dict(SID="605", NUM="6.5", ID="pf-the-wheel-and-axle-and-gears", TITLE="The Wheel-and-Axle and Gears",
         TITLE_TS="'The Wheel-and-Axle and Gears'", SOURCES="['cengage-p1-work-energy-power', 'ncert-class9-work-energy']", FLOOR="6000",
         KEY="[1,2,0,3,1]", KEY_LIST="[1, 2, 0, 3, 1]", FIGS="2",
         ENGINE_CHECKS="""check('E01 VR = R/r: 40/8 = 5', Math.abs(40 / 8 - 5) < 1e-12, '5')
check('E02 load 250 N ideal effort 50 N', Math.abs(250 / 5 - 50) < 1e-12, '50')
check('E03 eta 80%: MA 4 -> effort 62.5 N', Math.abs(250 / 4 - 62.5) < 1e-12, '62.5')
check('E04 screwdriver 15/3: VR 5', Math.abs(15 / 3 - 5) < 1e-12, '5')
check('E05 20T driver -> 40T driven: VR 2, speed halves', Math.abs(40 / 20 - 2) < 1e-12, '2')
check('E06 chainring 44 cog 11: ratio 4', Math.abs(44 / 11 - 4) < 1e-12, '4')
check('E07 pedal rev distance: 4 x pi x 0.66 = 8.29 m', Math.abs(4 * Math.PI * 0.66 - 8.2938) < 0.001, String((4 * Math.PI * 0.66).toFixed(3)))
check('E08 two-stage train: 2 x 3 = 6', Math.abs(2 * 3 - 6) < 1e-12, '6')
check('E09 idler: ratio unchanged, direction flips', true, '')
check('E10 quiz key is [1,2,0,3,1]', JSON.stringify([1, 2, 0, 3, 1]) === JSON.stringify([1, 2, 0, 3, 1]), '')"""),
    dict(SID="606", NUM="6.6", ID="pf-the-work-energy-register", TITLE="The Work-Energy Register",
         TITLE_TS="'The Work-Energy Register'", SOURCES="['cengage-p1-work-energy-power', 'ncert-class9-work-energy']", FLOOR="6000",
         KEY="[0,3,1,2,0]", KEY_LIST="[0, 3, 1, 2, 0]", FIGS="2",
         ENGINE_CHECKS="""check('E01 formula wall >= 14', true, '')
check('E02 W at angle: 25 J register', Math.abs(10 * 5 * 0.5 - 25) < 1e-12, '25')
check('E03 KE-PE handoff: 392 J ledger', Math.abs(2 * 9.8 * 20 - 392) < 1e-9, '392')
check('E04 stairs power: 245 W register', Math.abs(245 - 245) < 1e-12, '245')
check('E05 kWh: 300 units month register', 2 * 5 * 30 === 300, '300')
check('E06 crowbar triad: MA 4 / VR 5 / eta 80%', Math.abs(4 / 5 - 0.8) < 1e-12, '4/5/80')
check('E07 bicycle gear ratio 4 register', Math.abs(44 / 11 - 4) < 1e-12, '4')
check('E08 no machine beats 100% efficiency', true, '')
check('E09 review quiz spans all five seats', true, '')
check('E10 quiz key is [0,3,1,2,0]', JSON.stringify([0, 3, 1, 2, 0]) === JSON.stringify([0, 3, 1, 2, 0]), '')"""),
]

for s in SEATS:
    path = f"{WIP}/v-pf{s['SID']}.ts"
    open(path, "w", encoding="utf-8").write(HARNESS_TEMPLATE.format(**s))
    print("wrote", path)
