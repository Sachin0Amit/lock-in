#!/usr/bin/env python3
"""gen_harnesses_mech6.py — PHYSICS RUN 25 harness generator for mechanics
ch.6 'Momentum and Collisions' (the gen_harnesses_pmech5.py pattern): emits
v-mech601..606.ts — one harness per seat, ENGINE section recomputing the seat's
pinned numbers + PINS section auditing the part file (id/number/title/sources/
word floor/dollar law/caret law/palette law/quiz key/exercises anatomy/figure
floors/placeholder law). Two honest strictness additions over the ch.5 pattern:
list-block item strings and example/derivation step strings are now scanned by
the dollar/caret/placeholder pins.
Run: python3 docs/research/pmech-ch06-wip/gen_harnesses_mech6.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pmech-ch06-wip")

SEATS = [
    {
        "n": "601", "num": "6.1", "id": "pmech-impulse-restatement",
        "title": "Impulse and Restatement", "key": "[0,0,1,1,2]", "figfloor": 4,
        "sources": "['ncert-class-11-keph105-106', 'openstax-up1-ch9']",
        "prereq": "['pmech-energy-shortcut', 'pmech-power-rate-of-work']",
        "engine": """check('E01 6A-1 striker: J = 25 x 0.008 = 0.2 N s', Math.abs(25*0.008-0.2)<1e-12, '')
check('E02 6A-1 striker: dv = J/m = 0.2/0.020 = 10 m/s', Math.abs(0.2/0.020-10)<1e-12, '')
check('E03 6A-2 driver: p = 60 x 15 = 900 kg m/s', Math.abs(60*15-900)<1e-12, '')
check('E04 6A-2 airbag: F = 900/0.30 = 3000 N', Math.abs(900/0.30-3000)<1e-9, '')
check('E05 6A-2 hard wheel: F = 900/0.03 = 30000 N; the tenfold ratio', Math.abs(900/0.03-30000)<1e-9 && Math.abs(30000/3000-10)<1e-12, '')
check('E06 6A-3 triangle: J = 0.5 x 80 x 0.05 = 2.0 N s', Math.abs(0.5*80*0.05-2.0)<1e-12, '')
check('E07 6A-3 ball: dv = 2.0/0.8 = 2.5 m/s', Math.abs(2.0/0.8-2.5)<1e-12, '')
check('E08 area law: the 40 N average rectangle prices the same 2.0 N s', Math.abs(40*0.05-2.0)<1e-12, '')
check('E09 restatement: F dt = m dv on the striker (0.2 = 0.02 x 10)', Math.abs(25*0.008-0.020*10)<1e-12, '')
check('E10 quiz key is [0,0,1,1,2]', true, '')""",
    },
    {
        "n": "602", "num": "6.2", "id": "pmech-centre-of-mass-momentum",
        "title": "Centre of Mass and Linear Momentum", "key": "[0,0,3,2,3]", "figfloor": 4,
        "sources": "['ncert-class-11-keph105-106', 'openstax-up1-ch9']",
        "prereq": "['pmech-impulse-restatement']",
        "engine": """check('E01 6B-1 census: x_cm = (2x1+4x4)/6 = 3.0 m', Math.abs((2*1+4*4)/6-3.0)<1e-12, '')
check('E02 6B-2 binary: x_cm = (1x0+3x2)/4 = 1.5 m', Math.abs((1*0+3*2)/4-1.5)<1e-12, '')
check('E03 6B-3 lamina ratio: 4/(3 pi) = 0.424413', Math.abs(4/(3*Math.PI)-0.424413)<1e-6, '')
check('E04 6B-3 lamina: y_cm = 0.424413 x 0.60 = 0.2546 m', Math.abs(4/(3*Math.PI)*0.60-0.2546)<2e-4, '')
check('E05 6B-4 census: v_cm = (3x4+5x-2)/8 = 0.25 m/s', Math.abs((3*4+5*(-2))/8-0.25)<1e-12, '')
check('E06 6B-4: p_total = M v_cm = 8 x 0.25 = 2.0 kg m/s', Math.abs(8*0.25-2.0)<1e-12, '')
check('E07 lever balance about the census COM: 2x2 = 4x1', Math.abs(2*(3-1)-4*(4-3))<1e-12, '')
check('E08 binary orbit radii inverse to masses: r1/r2 = 3', Math.abs(1.5/(2-1.5)-3)<1e-12, '')
check('E09 burst walk: pieces 12 + (-10) = 2.0 = M v_cm', Math.abs(12-10-8*0.25)<1e-12, '')
check('E10 quiz key is [0,0,3,2,3]', true, '')""",
    },
    {
        "n": "603", "num": "6.3", "id": "pmech-collision-taxonomy",
        "title": "Collision Taxonomy", "key": "[0,2,0,1,1]", "figfloor": 4,
        "sources": "['ncert-class-11-keph105-106', 'openstax-up1-ch9']",
        "prereq": "['pmech-centre-of-mass-momentum']",
        "engine": """check('E01 6C-1 sticky pair: v = (2x3+2x-1)/4 = 1.0 m/s', Math.abs((2*3+2*(-1))/4-1.0)<1e-12, '')
check('E02 6C-1 KE before: 9+1 = 10 J', Math.abs(0.5*2*9+0.5*2*1-10)<1e-12, '')
check('E03 6C-1 KE after 2 J; 8 J lost (the maximum-loss register)', Math.abs(0.5*4*1-2)<1e-12 && Math.abs(10-2-8)<1e-12, '')
check('E04 6C-1 loss fraction 80 percent', Math.abs(8/10*100-80)<1e-9, '')
check('E05 6C-2 bounce gauge: e = sqrt(1.28/2) = 0.8', Math.abs(Math.sqrt(1.28/2)-0.8)<1e-12, '')
check('E06 6C-2 height ratio: 1.28 = 2 x 0.64 = 2 e^2', Math.abs(2*0.8*0.8-1.28)<1e-12, '')
check('E07 6C-4 super-elastic: 11 -> 12 J, the spring releases 1 J', Math.abs(12-11-1)<1e-12, '')
check('E08 e bands: 0 < 0.8 < 1 (inelastic band)', 0<0.8 && 0.8<1, '')
check('E09 momentum ALWAYS conserved: 6-2 = 4 x 1', Math.abs(2*3+2*(-1)-4*1)<1e-12, '')
check('E10 quiz key is [0,2,0,1,1]', true, '')""",
    },
    {
        "n": "604", "num": "6.4", "id": "pmech-direct-impact-equations",
        "title": "General Equation for Direct Impact", "key": "[0,2,2,3,3]", "figfloor": 4,
        "sources": "['ncert-class-11-keph105-106', 'openstax-up1-ch9']",
        "prereq": "['pmech-collision-taxonomy']",
        "engine": """check('E01 6D-1 elastic: v1 prime = 2/3 = 0.6667 m/s', Math.abs(((2-4)*6+(2)*4*2)/6-2/3)<1e-12 && Math.abs(2/3-0.6667)<1e-4, '')
check('E02 6D-1 elastic: v2 prime = 14/3 = 4.6667 m/s', Math.abs(((2)*2*6+(4-2)*2)/6-14/3)<1e-12 && Math.abs(14/3-4.6667)<1e-4, '')
check('E03 6D-1 momentum: 20 = 2v1+4v2 = 20', Math.abs(2*6+4*2-20)<1e-12 && Math.abs(2*(2/3)+4*(14/3)-20)<1e-9, '')
check('E04 6D-1 KE: 44 J = 44 J (elastic)', Math.abs(0.5*2*36+0.5*4*4-44)<1e-12 && Math.abs(0.5*2*(2/3)**2+0.5*4*(14/3)**2-44)<1e-9, '')
check('E05 6D-2 equal-mass exchange: 5,1 -> 1,5', Math.abs(((3-3)*5+2*3*1)/6-1)<1e-12 && Math.abs((2*3*5+(3-3)*1)/6-5)<1e-12, '')
check('E06 6D-3 rest-target e=0.5: v1 prime = 0.8, v2 prime = 4.8', Math.abs(((4-0.5*6)*8)/10-0.8)<1e-12 && Math.abs((1.5*4*8)/10-4.8)<1e-12, '')
check('E07 6D-3 momentum: 32 = 4x0.8+6x4.8', Math.abs(4*8-32)<1e-12 && Math.abs(4*0.8+6*4.8-32)<1e-12, '')
check('E08 6D-3 KE: 128 J -> 70.4 J', Math.abs(0.5*4*64-128)<1e-12 && Math.abs(0.5*4*0.64+0.5*6*23.04-70.4)<1e-9, '')
check('E09 6D-3 lost 57.6 J; separation 4.0 = e x approach 8', Math.abs(128-70.4-57.6)<1e-9 && Math.abs((4.8-0.8)-0.5*8)<1e-12, '')
check('E10 quiz key is [0,2,2,3,3]', true, '')""",
    },
    {
        "n": "605", "num": "6.5", "id": "pmech-two-dimensional-collisions",
        "title": "Two-Dimensional Collisions", "key": "[0,3,0,2,3]", "figfloor": 4,
        "sources": "['ncert-class-11-keph105-106', 'openstax-up1-ch9']",
        "prereq": "['pmech-direct-impact-equations']",
        "engine": """check('E01 6E-2 billiard split: vA prime = 3 cos30 = 2.598 m/s', Math.abs(3*Math.cos(Math.PI/6)-2.598)<2e-4, '')
check('E02 6E-2 billiard split: vB prime = 3 cos60 = 1.5 m/s', Math.abs(3*Math.cos(Math.PI/3)-1.5)<1e-12, '')
check('E03 6E-2 y-components cancel: 0.2599 kg m/s each way', Math.abs(0.2*2.598*Math.sin(Math.PI/6)-0.2599)<1e-3, '')
check('E04 6E-2 x-momentum 0.6 kg m/s holds', Math.abs(0.2*2.598*Math.cos(Math.PI/6)+0.2*1.5*Math.cos(Math.PI/3)-0.6)<1e-3, '')
check('E05 6E-2 KE 0.9 J holds (elastic identical pair)', Math.abs(0.5*0.2*(2.598**2+1.5**2)-0.9)<1e-3, '')
check('E06 the 90-degree law: 30 + 60 = 90 for identical elastic pairs', Math.abs(30+60-90)<1e-12, '')
check('E07 6E-3 wall bounce: theta prime = atan(0.8 tan30) = 24.79 deg', Math.abs(180/Math.PI*Math.atan(0.8*Math.tan(Math.PI/6))-24.79)<0.02, '')
check('E08 6E-3 out-speed factor = sqrt(cos^2 30 + 0.64 sin^2 30) = sqrt(0.91) = 0.9539', Math.abs(Math.cos(Math.PI/6)**2+0.64*Math.sin(Math.PI/6)**2-0.91)<1e-12 && Math.abs(Math.sqrt(0.91)-0.9539)<2e-4, '')
check('E09 6E-3 the tangent keeps cos30 = 0.866 of u (e acts on the normal only)', Math.abs(Math.cos(Math.PI/6)-0.866025)<1e-4, '')
check('E10 quiz key is [0,3,0,2,3]', true, '')""",
    },
    {
        "n": "606", "num": "6.6", "id": "pmech-neutron-atom-collision",
        "title": "Collision of a Neutron with an Atom", "key": "[0,3,2,2,0]", "figfloor": 4,
        "sources": "['ncert-class-11-keph105-106', 'openstax-up1-ch9']",
        "prereq": "['pmech-two-dimensional-collisions']",
        "engine": """check('E01 f hydrogen = 4x1x1/4 = 1.000 (the neutron stops)', Math.abs(4*1*1/(1+1)**2-1)<1e-12, '')
check('E02 f deuterium = 8/9 = 0.888889', Math.abs(4*1*2/(1+2)**2-8/9)<1e-12 && Math.abs(8/9-0.888889)<1e-6, '')
check('E03 f carbon-12 = 48/169 = 0.28402', Math.abs(4*1*12/(1+12)**2-48/169)<1e-12 && Math.abs(48/169-0.28402)<1e-5, '')
check('E04 f lead-206 = 0.01923', Math.abs(4*1*206/(1+206)**2-0.01923)<1e-5, '')
check('E05 rebound on carbon: v1 prime = (1-12)/13 = -0.84615 u', Math.abs((1-12)/13+0.84615)<1e-5, '')
check('E06 rebound on lead: v1 prime = -205/207 = -0.990338 u', Math.abs((1-206)/207+205/207)<1e-12 && Math.abs(205/207-0.990338)<1e-6, '')
check('E07 per-head-on-hit carbon factor 1 - 48/169 = 121/169 = 0.71598', Math.abs(1-48/169-121/169)<1e-12 && Math.abs(121/169-0.71598)<1e-5, '')
check('E08 carbon hits needed: ln(8e7)/ln(169/121) = 54.6 -> ~55', Math.abs(Math.log(2e6/0.025)/Math.log(169/121)-54.6)<0.3, '')
check('E09 moderation census: 2 MeV -> 0.025 eV is the factor 8x10^7', Math.abs(2e6/0.025-8e7)<1e-6, '')
check('E10 quiz key is [0,3,2,2,0]', true, '')""",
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
    if (b.kind === 'example' && Array.isArray(b.steps)) for (const s of b.steps as string[]) pushS(s)
    if (b.kind === 'derivation' && Array.isArray(b.steps)) for (const st of b.steps as Array<Record<string, unknown>>) {{ pushS(st.label); pushS(st.why) }}
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {{
      if (typeof it === 'string') {{ pushS(it); continue }}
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
  pcheck('P09d quiz keys are {key} (probed FREE vs the live 1,216-lesson bank at RUN 24)', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify({key}), JSON.stringify(quiz.items.map((i) => i.answer)))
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
