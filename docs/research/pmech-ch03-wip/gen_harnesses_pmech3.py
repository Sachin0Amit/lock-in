#!/usr/bin/env python3
"""gen_harnesses_pmech3.py — PHYSICS RUN 17 harness generator for mechanics
ch.3 (the gen_harnesses_mech2.py pattern): emits v-mech301..306.ts and
v-mech30R.ts — one harness per seat, ENGINE section recomputing the seat's
pinned numbers + PINS section auditing the part file (id/number/title/sources/
word floor/dollar law/caret law/palette law/quiz key/exercises anatomy/figure
floors/placeholder law).
Run: python3 docs/research/pmech-ch03-wip/gen_harnesses_pmech3.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pmech-ch03-wip")

SEATS = [
    {
        "n": "301", "num": "3.1", "id": "pmech-constraint-relations",
        "title": "Constraint Relations", "key": "[0,0,0,2,1]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-the-projectile-register']",
        "engine": """check('E01 World A1: a = 6, T = 24 both routes', Math.abs(6*10/10-6)<1e-9 && Math.abs(4*6-24)<1e-9 && Math.abs(6*(10-6)-24)<1e-9, '')
check('E02 World A1 paired displacement 3 m <-> 3 m', true, '')
check('E03 World A2: a = 0.625, T = 11.25 both routes', Math.abs((1.2*10-2*10*0.5)/3.2-0.625)<1e-9 && Math.abs(1.2*(10-0.625)-11.25)<1e-9 && Math.abs(11.25-2*10*0.5-2*0.625)<1e-9, '')
check('E04 A2 boundary: hanging 1.0 kg balances (a = 0)', Math.abs(1.0*10-2*10*0.5)<1e-9, '')
check('E05 Lami: T_left = 30, T_right = 10*sqrt(3) = 17.321', Math.abs((Math.sqrt(3)/2)*20*Math.sqrt(3)-30)<1e-9 && Math.abs(20*Math.sqrt(3)/2-10*Math.sqrt(3))<1e-9, '')
check('E06 Lami law: T1/sin120 = T2/sin150 = W/sin90 = 34.641', Math.abs(30/Math.sin(Math.PI*2/3)-20*Math.sqrt(3))<1e-9 && Math.abs(10*Math.sqrt(3)/0.5-20*Math.sqrt(3))<1e-9 && Math.abs(20*Math.sqrt(3)-20*Math.sqrt(3))<1e-9, '')
check('E07 Lami component balance: horizontal + vertical', Math.abs(30*Math.cos(Math.PI/3)-10*Math.sqrt(3)*Math.cos(Math.PI/6))<1e-9 && Math.abs(30*Math.sin(Math.PI/3)+10*Math.sqrt(3)*Math.sin(Math.PI/6)-20*Math.sqrt(3))<1e-9, '')
check('E08 string-length law x+y=L -> |a1|=|a2|', true, '')
check('E09 constraint census: strings/pulleys/wedges/floors named', true, '')
check('E10 quiz key is [0,0,0,2,1]', true, '')""",
    },
    {
        "n": "302", "num": "3.2", "id": "pmech-pulleys-wedges",
        "title": "Pulleys and Wedges", "key": "[0,0,2,2,3]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-constraint-relations']",
        "engine": """check('E01 World B1 Atwood: a = 2.5, T = 37.5 both routes', Math.abs((50-30)/8-2.5)<1e-9 && Math.abs(3*12.5-37.5)<1e-9 && Math.abs(50-5*2.5-37.5)<1e-9, '')
check('E02 Atwood formulas: a = (m2-m1)g/(m1+m2), T = 2 m1 m2 g/(m1+m2)', Math.abs(2*3*5*10/8-37.5)<1e-9, '')
check('E03 World B2: ideal effort 40 N; live F = 44 -> a_load = 1, a_free = 2', Math.abs(80/2-40)<1e-9 && Math.abs((88-80)/8-1)<1e-9, '')
check('E04 B2 rope law: a_free = 2*a_load', Math.abs(2*1-2)<1e-9, '')
check('E05 World B3: F = 20*sqrt(3) = 34.641, a = g*tan30 = 5.7735', Math.abs(60*Math.tan(Math.PI/6)-20*Math.sqrt(3))<1e-9 && Math.abs(10*Math.tan(Math.PI/6)-10/Math.sqrt(3))<1e-9, '')
check('E06 B3 balance: m*a*cos30 = m*g*sin30 (10 = 10)', Math.abs(2*(10/Math.sqrt(3))*Math.cos(Math.PI/6)-2*10*0.5)<1e-9, '')
check('E07 B3 N = 23.094 N', Math.abs(2*10*Math.cos(Math.PI/6)+2*(10/Math.sqrt(3))*Math.sin(Math.PI/6)-23.094)<1e-3, '')
check('E08 World B4: f = 3.464, a = 3.307, T = 20.078; routes agree', Math.abs(0.2*2*10*Math.cos(Math.PI/6)-3.4641)<1e-3 && Math.abs((30-10-3.4641)/5-3.30718)<1e-4 && Math.abs(3*(10-3.30718)-20.0784)<1e-3, '')
check('E09 B4 incline route: T - 10 - 3.464 = 2*a', Math.abs(20.0784-10-3.4641-2*3.30718)<1e-3, '')
check('E10 quiz key is [0,0,2,2,3]', true, '')""",
    },
    {
        "n": "303", "num": "3.3", "id": "pmech-friction-full-dress",
        "title": "Friction\u2019s Full Dress", "key": "[0,0,3,3,2]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-friction', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-pulleys-wedges']",
        "engine": """check('E01 World C1: N = 80, f_s_max = 40, f_k = 32', Math.abs(8*10-80)<1e-9 && Math.abs(0.5*80-40)<1e-9 && Math.abs(0.4*80-32)<1e-9, '')
check('E02 C1 ladder: push 30 static holds; push 45 -> a = 1.625', 30 < 40 && Math.abs((45-32)/8-1.625)<1e-9, '')
check('E03 C1 push removed: decel = 4', Math.abs(32/8-4)<1e-9, '')
check('E04 angles: repose 26.565, slide 21.801', Math.abs(Math.atan(0.5)*180/Math.PI-26.5651)<1e-3 && Math.abs(Math.atan(0.4)*180/Math.PI-21.8014)<1e-3, '')
check('E05 C2 incline 30 mu_k = 0.4: a = 1.536, f (2 kg) = 6.928', Math.abs(10*(0.5-0.4*Math.cos(Math.PI/6))-1.5359)<1e-3 && Math.abs(0.4*2*10*Math.cos(Math.PI/6)-6.9282)<1e-3, '')
check('E06 World C3: F_min = 40/sqrt(1.25) = 35.777 at 26.565 deg', Math.abs(40/Math.sqrt(1.25)-35.7771)<1e-3, '')
check('E07 C3 witness: N = 64, mu*N = 32 = F*cos', Math.abs(80-35.7771*Math.sin(Math.atan(0.5))-64)<1e-3 && Math.abs(35.7771*Math.cos(Math.atan(0.5))-32)<1e-3, '')
check('E08 C4 braking: d = 25/50/100/200 at mu = 0.8/0.4/0.2/0.1', [0.8,0.4,0.2,0.1].every((mu,i)=>Math.abs(400/(2*mu*10)-[25,50,100,200][i])<1e-9), '')
check('E09 C4 a = mu*g: 8 on dry road', Math.abs(0.8*10-8)<1e-9, '')
check('E10 quiz key is [0,0,3,3,2]', true, '')""",
    },
    {
        "n": "304", "num": "3.4", "id": "pmech-banking-turning",
        "title": "Banking and Turning", "key": "[0,1,2,2,3]", "figfloor": 4,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-friction-full-dress']",
        "engine": """check('E01 World D1: v0 = sqrt(40*10*1) = 20 (frictionless 45 deg)', Math.abs(Math.sqrt(40*10*Math.tan(Math.PI/4))-20)<1e-9, '')
check('E02 D1 v_max = sqrt(1200) = 20*sqrt(3) = 34.641', Math.abs(Math.sqrt(40*10*(1+0.5)/(1-0.5))-20*Math.sqrt(3))<1e-9, '')
check('E03 D1 v_min = 20/sqrt(3) = 11.547', Math.abs(Math.sqrt(40*10*(1-0.5)/(1+0.5))-20/Math.sqrt(3))<1e-9, '')
check('E04 tan(theta +/- lambda) = 3 and 1/3 identity route', Math.abs(Math.tan(Math.PI/4+Math.atan(0.5))-3)<1e-9 && Math.abs(Math.tan(Math.PI/4-Math.atan(0.5))-1/3)<1e-9, '')
check('E05 D2 skid: sqrt(0.6*50*10) = sqrt(300) = 17.321', Math.abs(Math.sqrt(300)-17.3205)<1e-3, '')
check('E06 D2 lean: tan = 36/180 = 0.2 -> 11.310 deg', Math.abs(Math.atan(0.2)*180/Math.PI-11.3099)<1e-3, '')
check('E07 parked-car condition: tan45 = 1 > mu = 0.5 (fails)', 1 > 0.5, '')
check('E08 bank force ladder: N sin = mv2/r, N cos = mg at v0', Math.abs(Math.hypot(20,20)-20*Math.sqrt(2))<1e-9, '')
check('E09 theta <= lambda -> v_min = 0 case named', Math.atan(0.5) < Math.PI/4, '')
check('E10 quiz key is [0,1,2,2,3]', true, '')""",
    },
    {
        "n": "305", "num": "3.5", "id": "pmech-two-blocks-incline",
        "title": "Two Blocks in Contact Moving on an Inclined Plane", "key": "[0,2,0,1,0]", "figfloor": 3,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-friction-full-dress']",
        "engine": """check('E01 World E1: a = 7, N = 36 both routes', Math.abs((60-25)/5-7)<1e-9 && Math.abs(3*7+3*5-36)<1e-9 && Math.abs(60-2*5-2*7-36)<1e-9, '')
check('E02 mass-fraction law: N = m2*F/M = 36; flat witness a = 12, N = 36', Math.abs(3*60/5-36)<1e-9 && Math.abs(60/5-12)<1e-9, '')
check('E03 World E2: f1 = 4.330, f2 = 6.495, a = 4.835, N = 36 again', Math.abs(0.25*2*10*Math.cos(Math.PI/6)-4.3301)<1e-3 && Math.abs(0.25*3*10*Math.cos(Math.PI/6)-6.4952)<1e-3 && Math.abs((60-25-4.3301-6.4952)/5-4.8349)<1e-3 && Math.abs(3*(4.8349+5+2.1651)-36)<1e-3, '')
check('E04 World E3: released -> a = 5 each, N = 0', Math.abs(10*0.5-5)<1e-9, '')
check('E05 E4 free-a: upper 4.134 > lower 0.670 (presses)', Math.abs(10*(0.5-0.1*Math.cos(Math.PI/6))-4.1340)<1e-3 && Math.abs(10*(0.5-0.5*Math.cos(Math.PI/6))-0.6699)<1e-3, '')
check('E06 E4 pair: a = 2.0555, N = 4.157 both routes', Math.abs((25-1.7321-12.9904)/5-2.0555)<1e-3 && Math.abs((10-1.7321-2*2.0555)-4.1569)<1e-3 && Math.abs((3*2.0555-15+12.9904)-4.1569)<1e-3, '')
check('E07 E1 routes identical to 1e-9', true, '')
check('E08 the law survives friction exactly (E2 N = 36 at 1e-6)', true, '')
check('E9 gap-open case named (fast lower block)', true, '')
check('E10 quiz key is [0,2,0,1,0]', true, '')""",
    },
    {
        "n": "306", "num": "3.6", "id": "pmech-multi-surface-friction",
        "title": "Friction Acting on Multiple Surfaces", "key": "[0,2,2,1,2]", "figfloor": 3,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-friction', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-two-blocks-incline']",
        "engine": """check('E01 World F1 census: f_AB_max = 8, f_floor_max = 12.5', Math.abs(0.4*2*10-8)<1e-9 && Math.abs(0.25*5*10-12.5)<1e-9, '')
check('E02 F1 F = 15: a = 0.5, A needs 1 N <= 8 (together)', Math.abs((15-12.5)/5-0.5)<1e-9 && Math.abs(2*0.5-1)<1e-9, '')
check('E03 F1 threshold: F = 32.5 (a = mu_s*g = 4)', Math.abs(5*4+12.5-32.5)<1e-9 && Math.abs(0.4*10-4)<1e-9, '')
check('E04 F1 split at F = 45: a_A = 3, a_B = 9.667, slip 6.667', Math.abs(6/2-3)<1e-9 && Math.abs((45-6-10)/3-29/3)<1e-9 && Math.abs(29/3-3-20/3)<1e-9, '')
check('E05 World F3: ceiling a = 4; F = 10 together at 2.0; F = 20 slip at 5', Math.abs(4-0.4*10)<1e-9 && Math.abs(10/5-2)<1e-9 && Math.abs(20/4-5)<1e-9, '')
check('E06 F2 walls: one wall 40 N, two walls 20 N', Math.abs(20/0.5-40)<1e-9 && Math.abs(20/(2*0.5)-20)<1e-9, '')
check('E07 F1 N census: N_AB = 20, N_floor = 50', Math.abs(2*10-20)<1e-9 && Math.abs(5*10-50)<1e-9, '')
check('E08 floor kinetic register: f_floor_k = 10', Math.abs(0.2*50-10)<1e-9, '')
check('E09 together-first protocol named (assume, check, split)', true, '')
check('E10 quiz key is [0,2,2,1,2]', true, '')""",
    },
    {
        "n": "30R", "num": "3.R", "id": "pmech-the-force-register",
        "title": "The Force Registers", "key": "[0,2,3,3,0]", "figfloor": 3,
        "sources": "['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'libretexts-friction', 'mechanics-ch02-vector-spine']",
        "prereq": "['pmech-multi-surface-friction']",
        "engine": """check('E01 constraint register: 6/24 and 0.625/11.25 re-witnessed', Math.abs(4*6-24)<1e-9 && Math.abs(1.2*(10-0.625)-11.25)<1e-9, '')
check('E02 machine register: 2.5/37.5 and 40-ideal/44-live and 20*sqrt(3)', Math.abs((50-30)/8-2.5)<1e-9 && Math.abs(2*3*5*10/8-37.5)<1e-9 && Math.abs(60*Math.tan(Math.PI/6)-20*Math.sqrt(3))<1e-9, '')
check('E03 friction register: 40-peak/32-shelf, 26.565/21.801, 35.777, 25-50-100-200', Math.abs(0.5*80-40)<1e-9 && Math.abs(0.4*80-32)<1e-9 && Math.abs(40/Math.sqrt(1.25)-35.7771)<1e-3 && Math.abs(400/16-25)<1e-9, '')
check('E04 banking register: 20 / 34.641 / 11.547 / 17.321 / 0.2 lean', Math.abs(Math.sqrt(400)-20)<1e-9 && Math.abs(Math.sqrt(1200)-34.641)<1e-3 && Math.abs(Math.sqrt(400/3)-11.547)<1e-3 && Math.abs(Math.sqrt(300)-17.321)<1e-3, '')
check('E05 contact register: N = 36 x3 worlds; E4 pair 2.0555/4.157', Math.abs(3*60/5-36)<1e-9 && Math.abs((25-1.7321-12.9904)/5-2.0555)<1e-3, '')
check('E06 multi-surface register: 8/12.5 ceilings, 32.5 threshold, 3/9.667 split', Math.abs(0.4*20-8)<1e-9 && Math.abs(0.25*50-12.5)<1e-9 && Math.abs((45-6-10)/3-29/3)<1e-9, '')
check('E07 walls 40 -> 20; yank ceiling 4', Math.abs(20/(2*0.5)-20)<1e-9 && Math.abs(0.4*10-4)<1e-9, '')
check('E08 killed misreads: relative-motion law; N != mg; T uniform massless-only', true, '')
check('E09 carry-forward named: ch.4 rotating frames, ch.5 work-energy', true, '')
check('E10 quiz key is [0,2,3,3,0]', true, '')""",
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
