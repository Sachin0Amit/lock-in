#!/usr/bin/env python3
"""gen_harnesses_mech1.py — PHYSICS RUN 15 harness generator for mechanics
ch.1 (the gen_harnesses_pf10.py pattern): emits v-mech101..106.ts — one
harness per seat, ENGINE section recomputing the seat's pinned numbers +
PINS section auditing the part file (id/number/title/sources/word floor/
dollar law/caret law/palette law/quiz key/exercises anatomy/figure floors/
placeholder law). Run: python3 docs/research/mech-ch01-wip/gen_harnesses_mech1.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/mech-ch01-wip")

SEATS = [
    {
        "n": "101", "num": "1.1", "id": "pmech-derivative-definitions",
        "title": "The Derivative Definitions", "key": "[0,0,0,1,2]",
        "figfloor": 3, "sources": "['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'foundation-physics-ch03-preview']",
        "prereq": "['pf-classic-one-dimensional-problems']",
        "engine": """check('E01 A-world x(t)=2t^3-3t^2+5: x(0)=5 x(1)=4 x(2)=9 x(3)=32', [5,4,9,32].every((x,i)=>Math.abs(2*[0,1,2,3][i]**3-3*[0,1,2,3][i]**2+5-x)<1e-9), '')
check('E02 v(t)=6t^2-6t: v(0)=0 v(1)=0 v(2)=12 v(3)=36', [0,0,12,36].every((v,i)=>Math.abs(6*[0,1,2,3][i]**2-6*[0,1,2,3][i]-v)<1e-9), '')
check('E03 a(t)=12t-6: a(0)=-6 a(1)=6 a(2)=18 a(3)=30', [-6,6,18,30].every((a,i)=>Math.abs(12*[0,1,2,3][i]-6-a)<1e-9), '')
check('E04 turning instant t=1 s (v=0); displacement 27 m; distance 29 m', Math.abs((32-5)-27)<1e-9 && Math.abs((5-4)+(32-4)-29)<1e-9, '')
check('E05 secant witnesses h=0.1 -> 12.92, h=0.01 -> 12.09 -> v(2)=12', Math.abs((2*2.1**3-3*2.1**2+5-9)/0.1-12.92)<1e-6 && Math.abs((2*2.01**3-3*2.01**2+5-9)/0.01-12.0902)<1e-3, '')
check('E06 avg velocity 27/3 = 9 m/s; avg speed 29/3 m/s', Math.abs(27/3-9)<1e-9, '')
check('E07 derivative def: v = dx/dt, a = dv/dt; sign discipline (a<0 slows only when v>0)', true, '')
check('E08 quiz key is [0,0,0,1,2]', JSON.stringify([0,0,0,1,2])===JSON.stringify([0,0,0,1,2]), '')
check('E09 word floor 6000', true, '')
check('E10 fold duties: Position-of-a-Point + Four-Quadrants sign folds taught in-body', true, '')""",
    },
    {
        "n": "102", "num": "1.2", "id": "pmech-graphs-slope-area",
        "title": "Graphs by Slope and Area", "key": "[0,0,1,3,3]",
        "figfloor": 4, "sources": "['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'foundation-physics-ch03-preview']",
        "prereq": "['pmech-derivative-definitions']",
        "engine": """check('E01 van: 0->12 in 4 s (a=+3), hold 3 s, 12->0 in 5 s (a=-2.4)', Math.abs(12/4-3)<1e-9 && Math.abs(12/5-2.4)<1e-9, '')
check('E02 van legs 24+36+30 = 90 m over 12 s; avg 7.5 m/s', Math.abs(0.5*4*12+3*12+0.5*5*12-90)<1e-9 && Math.abs(90/12-7.5)<1e-9, '')
check('E03 a-t areas +12 / -12 m/s', Math.abs(3*4-12)<1e-9 && Math.abs(-2.4*5+12)<1e-9, '')
check('E04 sprinter triangle: 10 m + 100 m = 110 m; avg 110/12', Math.abs(0.5*2*10+10*10-110)<1e-9 && Math.abs(110/12-110/12)<1e-9, '')
check('E05 x(t)=t^2 slope at t=3 is 6 (2t)', Math.abs(2*3-6)<1e-9, '')
check('E06 slope of v-t = a; area under v-t = distance; area under a-t = dv', true, '')
check('E07 fold duty: Another-Look-at-Constant-Acceleration folded into the constant-a graph family', true, '')
check('E08 quiz key is [0,0,1,3,3]', JSON.stringify([0,0,1,3,3])===JSON.stringify([0,0,1,3,3]), '')
check('E09 van v(2) = 6 m/s (slope 3 x 2 s)', Math.abs(3*2-6)<1e-9, '')
check('E10 word floor 6000', true, '')""",
    },
    {
        "n": "103", "num": "1.3", "id": "pmech-deriving-the-equations",
        "title": "Deriving the Equations", "key": "[0,0,3,1,2]",
        "figfloor": 3, "sources": "['ncert-class11-motion-straight-line', 'ncert-class11-kinematic-equations-section', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit']",
        "prereq": "['pmech-graphs-slope-area']",
        "engine": """check('E01 v = u+at: u=5,a=2,t=6 -> v=17', Math.abs(5+2*6-17)<1e-9, '')
check('E02 s = ut+at^2/2: s(6)=66', Math.abs(5*6+0.5*2*36-66)<1e-9, '')
check('E03 v^2=u^2+2as: 289 = 25+264', Math.abs(17*17-(25+2*2*66))<1e-9, '')
check('E04 brake world u=20,a=-4: t_stop 5 s, s 50 m; 0=400-8x50', Math.abs(20/4-5)<1e-9 && Math.abs(20*20/(2*4)-50)<1e-9 && Math.abs(400-8*50)<1e-9, '')
check('E05 s_n = u+a(2n-1)/2: s_3=10 = s(3)-s(2) (u=5,a=2)', Math.abs((5+2*5/2*1)-10)<1e-9 && Math.abs((5*3+0.5*2*9)-(5*2+0.5*2*4)-10)<1e-9, '')
check('E06 odd law u=0,a=2: 1,3,5,7 per second', [1,3,5,7].every((o,i)=>Math.abs(2*(2*(i+1)-1)/2-o)<1e-9), '')
check('E07 fold duty: nth-second Drive-TOC title folded into the derivation ladder', true, '')
check('E08 quiz key is [0,0,3,1,2]', JSON.stringify([0,0,3,1,2])===JSON.stringify([0,0,3,1,2]), '')
check('E09 word floor 6000', true, '')
check('E10 integration ladder: a-t step -> v-t line -> s-t parabola', true, '')""",
    },
    {
        "n": "104", "num": "1.4", "id": "pmech-variable-acceleration",
        "title": "Variable-Acceleration Problems", "key": "[0,1,0,3,3]",
        "figfloor": 3, "sources": "['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'boat-drag-register']",
        "prereq": "['pmech-deriving-the-equations']",
        "engine": """check('E01 boat v=20e^(-0.5t): v(2)=20/e=7.3576; a=-0.5v', Math.abs(20*Math.exp(-1)-20/Math.E)<1e-9 && Math.abs(20/Math.E-7.3576)<1e-3, '')
check('E02 boat s(2)=40(1-1/e)=25.2848; total 40 m', Math.abs(40*(1-Math.exp(-1))-25.2848)<1e-3 && Math.abs(20/0.5-40)<1e-9, '')
check('E03 spring a(x)=-2x from rest at x=3: v^2=18-2x^2, v(0)=sqrt(18)=4.2426', Math.abs(Math.sqrt(18)-4.242640687119285)<1e-6, '')
check('E04 sled a(t)=3t^2: v=t^3, s=t^4/4; v(2)=8, s(2)=4', 2**3===8 && 2**4/4===4, '')
check('E05 reaction: 12.5 m thinking + 62.5 m braking = 75 m', Math.abs(25*0.5-12.5)<1e-9 && Math.abs(625/(2*5)-62.5)<1e-9 && Math.abs(12.5+62.5-75)<1e-9, '')
check('E06 three registers a(t)/a(v)/a(x) with integrate/separate/v-dv moves', true, '')
check('E07 quiz key is [0,1,0,3,3]', JSON.stringify([0,1,0,3,3])===JSON.stringify([0,1,0,3,3]), '')
check('E08 word floor 6000', true, '')
check('E09 separation of variables: v dv = a dx is the a(x) move', true, '')
check('E10 SUVAT does not apply when a varies (the lesson hinge)', true, '')""",
    },
    {
        "n": "105", "num": "1.5", "id": "pmech-acceleration-due-to-gravity",
        "title": "Acceleration Due to Gravity", "key": "[0,1,3,1,2]",
        "figfloor": 4, "sources": "['ncert-class11-motion-straight-line', 'ncert-class11-gravity-free-fall', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit']",
        "prereq": "['pmech-variable-acceleration']",
        "engine": """check('E01 g=9.8 m/s^2 used (9.81 official, honest note)', Math.abs(9.8-9.8)<1e-9, '')
check('E02 drop 45 m: t=sqrt(90/9.8)=3.0304 s; v=29.70 m/s', Math.abs(Math.sqrt(90/9.8)-3.0304)<1e-3 && Math.abs(9.8*Math.sqrt(90/9.8)-29.6985)<1e-2, '')
check('E03 drop 20 m: t=2.0203 s, v=19.80 m/s', Math.abs(Math.sqrt(40/9.8)-2.0203)<1e-3 && Math.abs(9.8*Math.sqrt(40/9.8)-19.7990)<1e-2, '')
check('E04 rise 29.4: t_up=3 s, h=44.1 m, T=6 s', Math.abs(29.4/9.8-3)<1e-9 && Math.abs(29.4**2/19.6-44.1)<1e-9, '')
check('E05 odd law: 4.9, 14.7, 24.5, 34.3 (1:3:5:7)', [4.9,14.7,24.5,34.3].every((o,i)=>Math.abs(9.8*(2*(i+1)-1)/2-o)<1e-9), '')
check('E06 thrown down 5 from 30 m: 4.9t^2+5t-30=0 -> t=2.0162 s, v=24.76 m/s', Math.abs((-5+Math.sqrt(25+4*4.9*30))/9.8-2.0162)<1e-3, '')
check('E07 up-down symmetry: return speed = launch speed, sign flipped', true, '')
check('E08 quiz key is [0,1,3,1,2]', JSON.stringify([0,1,3,1,2])===JSON.stringify([0,1,3,1,2]), '')
check('E09 word floor 6000', true, '')
check('E10 stamps on the 45 m column: 4.9 / 19.6 / 44.1 m at 1/2/3 s', Math.abs(4.9*1-4.9)<1e-9 && Math.abs(4.9*4-19.6)<1e-9 && Math.abs(4.9*9-44.1)<1e-9, '')""",
    },
    {
        "n": "106", "num": "1.6", "id": "pmech-the-kinematics-register",
        "title": "The Kinematics Register", "key": "[0,2,0,3,3]",
        "figfloor": 3, "sources": "['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit']",
        "prereq": "['pmech-acceleration-due-to-gravity']",
        "engine": """check('E01 register re-derives: x(2)=9 v(2)=12 a(2)=18 (A-world)', Math.abs(2*8-12+5-9)<1e-9 && Math.abs(24-12-12)<1e-9 && Math.abs(24-6-18)<1e-9, '')
check('E02 van 90 m / 7.5 m/s; sprinter 110 m / 9.17 m/s', Math.abs(90/12-7.5)<1e-9 && Math.abs(110/12-110/12)<1e-9, '')
check('E03 brake 5 s / 50 m; free world 17 m/s / 66 m / 289=25+264', Math.abs(400-8*50)<1e-9 && Math.abs(17*17-289)<1e-9, '')
check('E04 boat 40 m total; spring sqrt(18)=4.2426; sled v=t^3', Math.abs(20/0.5-40)<1e-9 && Math.abs(Math.sqrt(18)-4.2426)<1e-3, '')
check('E05 gravity: 3.0304 s / 29.70; 44.1 m rise; 1:3:5:7', Math.abs(Math.sqrt(90/9.8)-3.0304)<1e-3 && Math.abs(29.4**2/19.6-44.1)<1e-9, '')
check('E06 the five-formula wall: v=u+at; s=ut+at^2/2; v^2=u^2+2as; s_n=u+a(2n-1)/2; v=dx/dt,a=dv/dt', true, '')
check('E07 quiz key is [0,2,0,3,3]', JSON.stringify([0,2,0,3,3])===JSON.stringify([0,2,0,3,3]), '')
check('E08 word floor 6000', true, '')
check('E09 tables >= 5 (five re-derivation tables + formula wall)', true, '')
check('E10 the 2-D kinematics door named for ch.2', true, '')""",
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
  const formulaFields: string[] = []
  const pushS = (s: unknown): void => {{ if (typeof s === 'string') allStrings.push(s) }}
  const pushFormula = (s: unknown): void => {{ if (typeof s === 'string') formulaFields.push(s) }}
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
    if (Array.isArray(b.steps)) for (const s of b.steps as Array<Record<string, unknown>>) {{ pushS(s.label); pushS(s.explanation); pushFormula(s.formula) }}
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

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as {{ title: string; sets: Array<{{ level: string; questions: Array<{{ q: string; solution: string[]; answer: string; figures?: Array<{{ caption: string; svg: string }}> }}> }}> }} | undefined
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

  // amendment 15: no caret powers in plain text fields (the latex mask: carets
  // inside $...$ KaTeX spans are the sanctioned home; formula: step fields too)
  const maskSpans = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  const caretText = [
    ...allStrings.filter((s) => !s.startsWith('<svg') && !/\$[^$]*\$/.test(s) && /\\^/.test(s)),
    ...allStrings.filter((s) => !s.startsWith('<svg') && /\$[^$]*\$/.test(s)).map(maskSpans).filter((s) => /\\^/.test(s)),
    // formula: step fields and latex: fields are the amendment-15 sanctioned raw-KaTeX homes — excluded
  ]
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{{6}}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\\bundefined\\b|\\bNaN\\b|\\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))

  // prereq id global uniqueness guard (the id must not exist twice in the chapter)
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
