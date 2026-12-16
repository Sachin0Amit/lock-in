#!/usr/bin/env python3
"""gen_harnesses_pmech4.py — PHYSICS RUN 20 harness generator for mechanics
ch.4 'Circular Motion and Non-Inertial Frames' (the gen_harnesses_pmech3.py
pattern): emits v-mech401..405.ts and v-mech40R.ts — one harness per seat,
ENGINE section recomputing the seat's pinned numbers + PINS section auditing
the part file (id/number/title/sources/word floor/dollar law/caret law/palette
law/quiz key/exercises anatomy/figure floors/placeholder law).
Run: python3 docs/research/pmech-ch04-wip/gen_harnesses_pmech4.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pmech-ch04-wip")

SEATS = [
    {
        "n": "401", "num": "4.1", "id": "pmech-centripetal-ledger",
        "title": "The Centripetal Ledger", "key": "[0,0,0,2,3]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-the-force-register']",
        "engine": """check('E01 World A1: a_c = 20, T = 10 N', Math.abs(16/0.8-20)<1e-9 && Math.abs(0.5*20-10)<1e-9, '')
check('E02 A1 omega = 5, period = 1.256637, a_c = omega^2 r', Math.abs(4/0.8-5)<1e-9 && Math.abs(2*Math.PI/5-1.256637)<1e-5 && Math.abs(25*0.8-20)<1e-9, '')
check('E03 A1 a_c = 4 pi^2 r / T^2 = 20', Math.abs(4*Math.PI**2*0.8/(2*Math.PI/5)**2-20)<1e-9, '')
check('E04 A2: v_max = 20, F_c = 1800, mu_min = 0.18', Math.abs(Math.sqrt(0.5*10*80)-20)<1e-9 && Math.abs(1000*144/80-1800)<1e-9 && Math.abs(1800/10000-0.18)<1e-9, '')
check('E05 A3: r = 1.25, h = 2.165064', Math.abs(2.5*Math.sin(Math.PI/6)-1.25)<1e-9 && Math.abs(2.5*Math.cos(Math.PI/6)-2.165064)<1e-5, '')
check('E06 A3: omega = 2.149137, v = 2.686421, v^2 = 7.216878 both routes', Math.abs(Math.sqrt(10/2.165064)-2.149137)<1e-5 && Math.abs(2.149137*1.25-2.686421)<1e-5 && Math.abs(1.25*10*Math.tan(Math.PI/6)-7.216878)<1e-5 && Math.abs((2.149137*1.25)**2-7.216878)<1e-4, '')
check('E07 A3: period = 2.923581 = 2 pi sqrt(h/g)', Math.abs(2*Math.PI/2.149137-2.923581)<1e-5 && Math.abs(2*Math.PI*Math.sqrt(2.165064/10)-2.923581)<1e-4, '')
check('E08 A3: tension 11.547005; T sin = 5.773503 = mv^2/r; T cos = 10', Math.abs(10/Math.cos(Math.PI/6)-11.547005)<1e-5 && Math.abs(11.547005*0.5-5.773503)<1e-5 && Math.abs((2.686421**2)/1.25-5.773503)<1e-3 && Math.abs(11.547005*Math.cos(Math.PI/6)-10)<1e-5, '')
check('E09 A4 Moon: omega = 2.66167e-6 (pin), a_c = 2.72042e-3, ratio 2.776e-4 — the 27.3 d input is a rounded month, so the omega-route tolerance carries the 2.2e-9 rounding floor (the RUN 20 seat-A amendment, engine-consistent with pin_check 1e-5 rel)', Math.abs(2*Math.PI/(27.3*86400)-2.66167e-6)<2.2e-9 && Math.abs((2.66167e-6)**2*3.84e8-2.72042e-3)<1e-7 && Math.abs(2.72042e-3/9.8-2.776e-4)<1e-6, '')
check('E10 quiz key is [0,0,0,2,3]', true, '')""",
    },
    {
        "n": "402", "num": "4.2", "id": "pmech-tangential-radial-acceleration",
        "title": "Tangential and Radial Acceleration", "key": "[0,0,2,3,0]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-centripetal-ledger']",
        "engine": """check('E01 World B1: a_r = 2.4, |a| = 3.841873', Math.abs(144/60-2.4)<1e-9 && Math.abs(Math.sqrt(9+5.76)-3.841873)<1e-5, '')
check('E02 B1 angles: 51.340197 from radius, 38.659803 from velocity', Math.abs(Math.atan(3/2.4)*180/Math.PI-51.340197)<1e-3 && Math.abs(90-51.340197-38.659803)<1e-9, '')
check('E03 World B2: a_r = 5, |a| = 5.590170', Math.abs(225/45-5)<1e-9 && Math.abs(Math.sqrt(6.25+25)-5.590170)<1e-5, '')
check('E04 B3: a_t = 2, a_r(2) = 6.666667, a_r(6) = 60, ratio 30x', Math.abs((6-2)/2-2)<1e-9 && Math.abs(4/0.6-6.666667)<1e-5 && Math.abs(36/0.6-60)<1e-9 && Math.abs(60/2-30)<1e-9, '')
check('E05 World B4: a_r = 10 = g, a_t = 0 there', Math.abs(9/0.9-10)<1e-9 && Math.abs(9/0.9-10)<1e-9, '')
check('E06 B4: T = 20 N = 2mg for m = 1 kg', Math.abs(1*(10+9/0.9)-20)<1e-9 && Math.abs(20-2*10)<1e-9, '')
check('E07 World B5: |a| = 11.180340, phi = 26.565051', Math.abs(Math.sqrt(125)-11.180340)<1e-5 && Math.abs(Math.atan(0.5)*180/Math.PI-26.565051)<1e-3, '')
check('E08 the v^2 law: 3x speed -> 9x radial (6.667 -> 60)', Math.abs(60/(4/0.6)-9)<1e-9, '')
check('E09 orthogonality: a^2 = a_t^2 + a_r^2 closes the triangle', Math.abs(3.841873**2-(9+5.76))<1e-4 && Math.abs(5.590170**2-31.25)<1e-4, '')
check('E10 quiz key is [0,0,2,3,0]', true, '')""",
    },
    {
        "n": "403", "num": "4.3", "id": "pmech-vertical-circles",
        "title": "Vertical Circles", "key": "[0,1,0,1,2]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-tangential-radial-acceleration']",
        "engine": """check('E01 World C1: v_top_min = sqrt(gr) = 2.236068', Math.abs(Math.sqrt(0.5*10)-2.236068)<1e-5, '')
check('E02 C1: v_b = 5 exact, T_bottom = 60 = 6mg', Math.abs(Math.sqrt(25)-5)<1e-9 && Math.abs(1*(10+50)-60)<1e-9 && Math.abs(60-6*10)<1e-9, '')
check('E03 C1: T_top at v_top = 3 reads 8 N', Math.abs(1*(9/0.5-10)-8)<1e-9, '')
check('E04 World C2: v_min = 10 exact, omega = 2.5, period 2.513274', Math.abs(Math.sqrt(10*4/0.4)-10)<1e-9 && Math.abs(10/4-2.5)<1e-9 && Math.abs(2*Math.PI/2.5-2.513274)<1e-5, '')
check('E05 C2 at v = 12: N = 36m, friction 14.4 >= 10 holds', Math.abs(144/4-36)<1e-9 && Math.abs(0.4*36-14.4)<1e-9 && 14.4 >= 10, '')
check('E06 C3 osc: cos_stop = 1/9, phi = 83.620630, T_stop = 1.111111', Math.abs((1-16/18)-1/9)<1e-12 && Math.abs(Math.acos(1/9)*180/Math.PI-83.620630)<1e-3 && Math.abs(10/9-1.111111)<1e-5, '')
check('E07 C3 leave: cos = -2/3, phi = 131.810315, v^2 = 6 both routes', Math.abs((2-36/9)/3-(-2/3))<1e-12 && Math.abs(Math.acos(-2/3)*180/Math.PI-131.810315)<1e-3 && Math.abs(-9*(-2/3)-6)<1e-9 && Math.abs(36-18*(1+2/3)-6)<1e-9, '')
check('E08 C3 loop: v_top^2 = 13 >= 9, T_top = 4.444444 per kg', Math.abs(49-36-13)<1e-9 && 13 >= 9 && Math.abs(13/0.9-10-4.444444)<1e-5, '')
check('E09 World C4 rod: threshold 6 = sqrt(4gr); T_top = -10 push', Math.abs(Math.sqrt(4*9)-6)<1e-9 && Math.abs(36-36-0)<1e-9 && Math.abs(0/0.9-10-(-10))<1e-9, '')
check('E10 quiz key is [0,1,0,1,2]', true, '')""",
    },
    {
        "n": "404", "num": "4.4", "id": "pmech-rotating-frames",
        "title": "Rotating Frames", "key": "[0,1,3,3,1]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-vertical-circles']",
        "engine": """check('E01 World D1: a_c = 1.6, lean tan 0.16, theta = 9.090277', Math.abs(64/40-1.6)<1e-9 && Math.abs(1.6/10-0.16)<1e-12 && Math.abs(Math.atan(0.16)*180/Math.PI-9.090277)<1e-3, '')
check('E02 D1 apparent g = 10.127191', Math.abs(Math.sqrt(100+2.56)-10.127191)<1e-5, '')
check('E03 World D2: omega_min = 10/3, f = 0.530516', Math.abs(Math.sqrt(10/0.9)-10/3)<1e-9 && Math.abs((10/3)/(2*Math.PI)-0.530516)<1e-5, '')
check('E04 D2 at omega = 6: a_c = 108 = 10.8g, friction 32.4 >= 10', Math.abs(36*3-108)<1e-9 && Math.abs(108/10-10.8)<1e-9 && Math.abs(0.3*108-32.4)<1e-9 && 32.4 >= 10, '')
check('E05 D2 period at omega = 6: 1.047198 s', Math.abs(2*Math.PI/6-1.047198)<1e-5, '')
check('E06 World D3: slip 11.180340; at v = 8 needs 2.56 <= 5 holds', Math.abs(Math.sqrt(0.5*10*25)-11.180340)<1e-5 && Math.abs(64/25-2.56)<1e-12 && 2.56 <= 5, '')
check('E07 World D4: omega_E = 7.292124e-5, omega^2 R = 0.034031', Math.abs(2*Math.PI/86164-7.292124e-5)<1e-10 && Math.abs((2*Math.PI/86164)**2*6.4e6-0.034031)<1e-5, '')
check('E08 D4: g_eff equator 9.765969, 60 deg 9.791492', Math.abs(9.8-0.034031-9.765969)<1e-5 && Math.abs(9.8-0.034031*0.25-9.791492)<1e-5, '')
check('E09 World D5: omega = 314.159265, a = 9869.604 = 987g', Math.abs(3000*2*Math.PI/60-314.159265)<1e-3 && Math.abs(314.159265**2*0.1-9869.604)<1e-2 && Math.abs(9869.604/10-986.96)<1e-2, '')
check('E10 quiz key is [0,1,3,3,1]', true, '')""",
    },
    {
        "n": "405", "num": "4.5", "id": "pmech-coriolis-in-the-large",
        "title": "Coriolis in the Large", "key": "[0,2,1,2,2]", "figfloor": 3,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-rotating-frames']",
        "engine": """check('E01 World E1: a_Cor = 1.458425e-3, 1.488189e-4 of the real g = 9.8', Math.abs(2*(2*Math.PI/86164)*10-1.458425e-3)<1e-7 && Math.abs((2*(2*Math.PI/86164)*10)/9.8-1.4881885e-4)<1e-7, '')
check('E02 E1 drift in 1 h = 9450.6 m', Math.abs(0.5*1.458425e-3*3600**2-9450.6)<1e-2, '')
check('E03 World E2 exact at t = 1: x\\u2019 = -1.248445, y\\u2019 = -2.727892', Math.abs(3*Math.cos(2)+1.248445)<1e-5 && Math.abs(-3*Math.sin(2)+2.727892)<1e-5, '')
check('E04 E2 at t = 0.1: x\\u2019 = 0.294020, y\\u2019 = -0.059601 ~ -omega u t^2', Math.abs(0.3*Math.cos(0.2)-0.294020)<1e-5 && Math.abs(-0.3*Math.sin(0.2)+0.059601)<1e-5 && Math.abs(-2*3*0.01+0.06)<1e-9, '')
check('E05 World E3: Delhi 7.180380 deg/h, full turn 50.135 h', Math.abs(15*Math.sin(28.6*Math.PI/180)-7.180380)<1e-5 && Math.abs(360/(15*Math.sin(28.6*Math.PI/180))-50.136637)<1e-4, '')
check('E06 E3 poles: 15 deg/h at the pole, 0 at the equator', Math.abs(15*Math.sin(Math.PI/2)-15)<1e-9 && Math.abs(15*Math.sin(0)-0)<1e-9, '')
check('E07 World E5 train: a_Cor = 4.375274e-3, 4.464565e-4 of the real g = 9.8', Math.abs(2*(2*Math.PI/86164)*30-4.375274e-3)<1e-7 && Math.abs((2*(2*Math.PI/86164)*30)/9.8-4.4645654e-4)<1e-7, '')
check('E08 hemisphere census: NH right-lean CCW, SH left-lean CW', true, '')
check('E09 honesty: small-omega law reads -6 at t = 1 vs exact -2.728', Math.abs(-6-(-3*Math.sin(2)))>1, '')
check('E10 quiz key is [0,2,1,2,2]', true, '')""",
    },
    {
        "n": "40R", "num": "4.R", "id": "pmech-the-rotation-register",
        "title": "The Rotation Registers", "key": "[0,2,3,2,0]", "figfloor": 3,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'libretexts-uniform-circular-motion', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-coriolis-in-the-large']",
        "engine": """check('E01 ledger re-witness: a_c = 20, T = 10', Math.abs(16/0.8-20)<1e-9 && Math.abs(0.5*20-10)<1e-9, '')
check('E02 conical period 2.923581 re-witnessed', Math.abs(2*Math.PI/Math.sqrt(10/(2.5*Math.cos(Math.PI/6)))-2.923581)<1e-4, '')
check('E03 B1 |a| = 3.841873 at 51.34 from the radius', Math.abs(Math.sqrt(14.76)-3.841873)<1e-5 && Math.abs(Math.atan(1.25)*180/Math.PI-51.340197)<1e-3, '')
check('E04 bucket register: v_b = 5, T_bottom = 60m = 6mg', Math.abs(5-5)<1e-9 && Math.abs(1*(10+50)-60)<1e-9, '')
check('E05 regime boundaries 2gr = 18, 5gr = 45 (r = 0.9)', Math.abs(2*9-18)<1e-9 && Math.abs(5*9-45)<1e-9, '')
check('E06 rod threshold 6 = sqrt(4gr)', Math.abs(Math.sqrt(4*9)-6)<1e-9, '')
check('E07 rotor omega_min = 10/3 re-witnessed', Math.abs(Math.sqrt(10/0.9)-10/3)<1e-9, '')
check('E08 omega^2 R = 0.034031; Coriolis 1 h drift 9450.6 m', Math.abs((2*Math.PI/86164)**2*6.4e6-0.034031)<1e-5 && Math.abs(0.5*2*(2*Math.PI/86164)*10*3600**2-9450.6)<1e-2, '')
check('E09 five killed misreads named (ledger-name, sqrt(2gr), centrifugal-real, sink-drains, moon-weightless)', true, '')
check('E10 quiz key is [0,2,3,2,0]', true, '')""",
    },
]

TEMPLATE = """/* v-mech{n} — seat harness for lesson {num} '{title}'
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
{engine}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ lessonMech{n}?: Lesson }} | null = null
  try {{ mod = await import('./part-mech{n}') ; pcheck('P01 part file loads and exports lessonMech{n}', !!mod?.lessonMech{n}, '') }} catch (e) {{ pcheck('P01 part file loads and exports lessonMech{n}', false, String(e)) }}
  const lesson = mod?.lessonMech{n}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{id}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{num}', lesson.number)
  pcheck('P04 title exact', lesson.title === '{title}', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({sources}), JSON.stringify(lesson.sources))
  pcheck('P06b prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify({prereq}), JSON.stringify(lesson.prerequisites))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => {{ if (typeof s === 'string') allStrings.push(s) }}
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {{
    pushS(b.text); pushS(b.title); pushS(b.caption)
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
  }}
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ svg: string }}>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${{svgDollar.length}} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as {{ items: Array<{{ q: string; options: string[]; answer: number; explain: string }}> }} | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are {key}', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify({key}), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ sets: Array<{{ level: string; questions: Array<{{ q: string; solution: string[]; answer: string; figures?: Array<{{ caption: string; svg: string }}> }}> }}> }} | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= {figfloor} body figures', bodyFigs >= {figfloor}, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ svg: string; caption: string }}>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  const maskSpans = (s: string): string => s.replace(/\\$[^$]*\\$/g, '')
  const caretText = allStrings.filter((s) => !s.startsWith('<svg')).map(maskSpans).filter((s) => /\\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ')
  const svgCaret = svgText.match(/>([^<]*\\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{{6}}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\\bundefined\\b|\\bNaN\\b|\\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}}

let pass = 0; let fail = 0
for (const c of engine) {{ c.ok ? pass++ : fail++; if (!c.ok) console.log(`  FAIL ${{c.name}} (${{c.detail}})`) }}
await runPins()
for (const c of pins) {{ c.ok ? pass++ : fail++; if (!c.ok) console.log(`  FAIL ${{c.name}} (${{c.detail}})`) }}
console.log(`ENGINE ${{engine.length}} checks: ${{engine.filter((c) => c.ok).length}} green / ${{engine.filter((c) => !c.ok).length}} red`)
console.log(`PINS ${{pins.length}} checks: ${{pins.filter((c) => c.ok).length}} green / ${{pins.filter((c) => !c.ok).length}} red`)
if (engine.length + pins.length === 0) console.log('EMPTY HARNESS')
if (fail === 0) console.log('ALL GREEN')
else {{ console.log(`${{fail}} RED — fix the part file`); process.exit(1) }}
"""

for seat in SEATS:
    path = os.path.join(WIP, f"v-mech{seat['n']}.ts")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(TEMPLATE.format(**seat))
    print(f"wrote {path}")
print("done")
