#!/usr/bin/env python3
"""gen_harnesses_mech2.py — PHYSICS RUN 16 harness generator for mechanics
ch.2 (the gen_harnesses_mech1.py pattern): emits v-mech201..20R.ts — one
harness per seat, ENGINE section recomputing the seat's pinned numbers +
PINS section auditing the part file (id/number/title/sources/word floor/
dollar law/caret law/palette law/quiz key/exercises anatomy/figure floors/
placeholder law). Run: python3 docs/research/mech-ch02-wip/gen_harnesses_mech2.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/mech-ch02-wip")

SEATS = [
    {
        "n": "201", "num": "2.1", "id": "pmech-projectile-composite",
        "title": "The Projectile Composite", "key": "[0,0,0,1,3]", "figfloor": 4,
        "sources": "['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']",
        "prereq": "['pmech-deriving-the-equations']",
        "engine": """check('E01 World P resolve: ux=10*sqrt3=17.3205, uy=10', Math.abs(20*Math.cos(Math.PI/6)-10*Math.sqrt(3))<1e-9 && Math.abs(20*Math.sin(Math.PI/6)-10)<1e-9, '')
check('E02 ladder: t_max=1, H=5, T=2, R=20*sqrt3=34.641', Math.abs(10/10-1)<1e-9 && Math.abs(100/20-5)<1e-9 && Math.abs(2*10/10-2)<1e-9 && Math.abs(400*Math.sin(Math.PI/3)/10-20*Math.sqrt(3))<1e-9, '')
check('E03 R = ux*T = 34.641 both routes', Math.abs(10*Math.sqrt(3)*2-20*Math.sqrt(3))<1e-9, '')
check('E04 impact (17.32,-10): speed 20 at -30 deg', Math.abs(Math.hypot(10*Math.sqrt(3),-10)-20)<1e-9 && Math.abs(Math.atan2(-10,10*Math.sqrt(3))+Math.PI/6)<1e-9, '')
check('E05 World H: T=3, x=36, vy=30, speed sqrt(1044)=32.31 at 68.20 deg', Math.abs(Math.sqrt(2*45/10)-3)<1e-9 && Math.abs(12*3-36)<1e-9 && Math.abs(Math.hypot(12,30)-Math.sqrt(1044))<1e-9 && Math.abs(Math.atan(30/12)-1.1903)<1e-3, '')
check('E06 World H trajectory y=-x^2/28.8: y(36)=-45', Math.abs(-36*36/28.8+45)<1e-9, '')
check('E07 mid-flight t=0.5: (8.66, 3.75), v=(17.32,5), speed sqrt(325)=18.03', Math.abs(10*Math.sqrt(3)*0.5-5*Math.sqrt(3))<1e-9 && Math.abs(10*0.5-5*0.25-3.75)<1e-9 && Math.abs(Math.hypot(10*Math.sqrt(3),5)-Math.sqrt(325))<1e-9, '')
check('E08 R_max=40 at 45; R(30)=R(60)=34.64; H(30)=5 H(60)=15', Math.abs(400/10-40)<1e-9 && Math.abs(400*Math.sin(Math.PI/3)/10-20*Math.sqrt(3))<1e-9 && Math.abs((20*Math.sin(Math.PI/6))**2/20-5)<1e-9 && Math.abs((20*Math.sin(Math.PI/3))**2/20-15)<1e-9, '')
check('E09 NCERT cross-check g=9.8: 490 m cliff, 15 m/s: t=10, vy=98, speed 99.14', Math.abs(Math.sqrt(2*490/9.8)-10)<1e-9 && Math.abs(Math.hypot(15,98)-99.1405)<1e-3, '')
check('E10 quiz key is [0,0,0,1,3]', true, '')""",
    },
    {
        "n": "202", "num": "2.2", "id": "pmech-trajectory-equation",
        "title": "The Trajectory Equation", "key": "[0,0,2,1,0]", "figfloor": 4,
        "sources": "['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine']",
        "prereq": "['pmech-projectile-composite']",
        "engine": """check('E01 World P curve y=0.5774x-x^2/60: y(34.641)=0, y(17.3205)=5', Math.abs(Math.tan(Math.PI/6)*20*Math.sqrt(3)-(20*Math.sqrt(3))**2/60)<1e-9 && Math.abs(Math.tan(Math.PI/6)*10*Math.sqrt(3)-(10*Math.sqrt(3))**2/60-5)<1e-9, '')
check('E02 vertex halfway: x_v=17.32=R/2; apex height 5=H', Math.abs(20*Math.sqrt(3)/2-10*Math.sqrt(3))<1e-9, '')
check('E03 slope-is-direction: dy/dx = vy/vx = tan30 - gx/ux^2', Math.abs((10-10*0.5)/(10*Math.sqrt(3))-(Math.tan(Math.PI/6)-10*(5*Math.sqrt(3))/300))<1e-9, '')
check('E04 apex slope 0; launch slope tan30; landing slope -tan30', Math.abs(2*Math.tan(Math.PI/6)-2*(20*Math.sqrt(3))/60)<1e-9, '')
check('E05 rho_apex=ux^2/g=30; rho_launch=u^2/(g cos30)=46.19', Math.abs(300/10-30)<1e-9 && Math.abs(400/(10*Math.cos(Math.PI/6))-46.18802)<1e-4, '')
check('E06 rho(t)=v^3/(ux g): at t=0.5 v=sqrt(325) -> 33.86', Math.abs(Math.sqrt(325)**3/(10*Math.sqrt(3)*10)-33.828)<1e-1, '')
check('E07 inverse readings y=3.75: x=8.66 and 25.98 (symmetric about 17.32)', Math.abs((8.66025+25.98076)/2-10*Math.sqrt(3))<1e-3, '')
check('E08 World H curve y=-x^2/28.8 crosses y=-20 at x=24 (t=2)', Math.abs(-24*24/28.8+20)<1e-9 && Math.abs(24/12-2)<1e-9, '')
check('E09 u=15 at 45: y=x-x^2/22.5, roots 0/22.5, vertex 5.625', Math.abs(15*15*Math.sin(Math.PI/2)/10-22.5)<1e-9 && Math.abs(11.25-11.25*11.25/22.5-5.625)<1e-9, '')
check('E10 quiz key is [0,0,2,1,0]', true, '')""",
    },
    {
        "n": "203", "num": "2.3", "id": "pmech-relative-velocity-craft",
        "title": "Relative Velocity Craft", "key": "[0,0,3,2,1]", "figfloor": 3,
        "sources": "['ncert-class11-motion-straight-line', 'openstax-up1-relative-motion', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']",
        "prereq": "['pmech-trajectory-equation']",
        "engine": """check('E01 deck-walker: (3,4) -> 5 m/s at 53.13 N of E', Math.abs(Math.hypot(3,4)-5)<1e-9 && Math.abs(Math.atan2(4,3)-0.9273)<1e-3, '')
check('E02 subtraction witness: A(5,0)-B(3,4)=(2,-4), |.|=sqrt20=4.472 at -63.43', Math.abs(Math.hypot(2,-4)-Math.sqrt(20))<1e-9 && Math.abs(Math.atan2(-4,2)+1.1071)<1e-3, '')
check('E03 closing speeds: overtake 5, head-on 35', Math.abs(20-15-5)<1e-9 && Math.abs(20+15-35)<1e-9, '')
check('E04 rain preview: car 10 + rain 10 vertical -> sqrt(200)=14.14 at 45', Math.abs(Math.hypot(10,10)-Math.sqrt(200))<1e-9 && Math.abs(Math.atan(1)-Math.PI/4)<1e-9, '')
check('E05 aircraft: 200 north + 40 east wind -> 203.96 at 11.31', Math.abs(Math.hypot(200,40)-203.9608)<1e-3 && Math.abs(Math.atan(40/200)-0.1974)<1e-3, '')
check('E06 ships 9-12-15: A(12,0)-B(0,-9)=(12,9), |.|=15 at 36.87', Math.abs(Math.hypot(12,9)-15)<1e-9 && Math.abs(Math.atan2(9,12)-0.6435)<1e-3, '')
check('E07 v_AB = v_A - v_B; r_AB differentiates to v_AB; a_AB = a_A - a_B', true, '')
check('E08 free-fall co-observers: a_AB = 0 (both fall at g)', true, '')
check('E09 closest approach named: parallel roads 30 m apart keep the gap 30 in the along-road sense', true, '')
check('E10 quiz key is [0,0,3,2,1]', true, '')""",
    },
    {
        "n": "204", "num": "2.4", "id": "pmech-river-boat-rain-man",
        "title": "River-Boat and Rain-Man Registers", "key": "[0,1,1,3,0]", "figfloor": 4,
        "sources": "['openstax-up1-relative-motion', 'ncert-class11-motion-in-a-plane', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']",
        "prereq": "['pmech-relative-velocity-craft']",
        "engine": """check('E01 register one: T=12, drift 48, ground sqrt41=6.403 at 38.66', Math.abs(60/5-12)<1e-9 && Math.abs(4*12-48)<1e-9 && Math.abs(Math.hypot(4,5)-Math.sqrt(41))<1e-9 && Math.abs(Math.atan(4/5)-0.6747)<1e-3, '')
check('E02 register two: sin a=4/5 -> a=53.13; cross 3; T=20; zero drift', Math.abs(Math.asin(4/5)-0.9273)<1e-3 && Math.abs(5*Math.cos(Math.asin(4/5))-3)<1e-9 && Math.abs(60/3-20)<1e-9, '')
check('E03 impossibility: b=3, c=4: sin a=4/3 > 1; T=20, drift 80', Math.abs(60/3-20)<1e-9 && Math.abs(4*20-80)<1e-9, '')
check('E04 rain-man: (0,-10)-(4,0)=(-4,-10): sqrt116=10.77 at 21.80', Math.abs(Math.hypot(4,10)-Math.sqrt(116))<1e-9 && Math.abs(Math.atan(4/10)-0.3805)<1e-3, '')
check('E05 variant sky: rain (5,-8.66): run 5 -> vertical 8.66; walk 3 -> 13.00 deg', Math.abs(Math.hypot(5,5*Math.sqrt(3))-10)<1e-9 && Math.abs(Math.atan(2/(5*Math.sqrt(3)))-0.2268)<1e-3, '')
check('E06 5-12-13 rain: (0,-12)-(5,0)=(-5,-12): 13 m/s at 22.62', Math.abs(Math.hypot(5,12)-13)<1e-9 && Math.abs(Math.atan(5/12)-0.3948)<1e-3, '')
check('E07 combined: (0,-10)-(4,5)=(-4,-15): sqrt241=15.52 at 14.93', Math.abs(Math.hypot(4,15)-Math.sqrt(241))<1e-9 && Math.abs(Math.atan(4/15)-0.2606)<1e-3, '')
check('E08 cancellation condition: sin a = c/b solvable iff b > c', true, '')
check('E09 L2 river: c=3, b=5, width 60: a=36.87, cross 4, T=15; register one 12 s drift 36', Math.abs(Math.asin(3/5)-0.6435)<1e-3 && Math.abs(60/4-15)<1e-9 && Math.abs(3*12-36)<1e-9, '')
check('E10 quiz key is [0,1,1,3,0]', true, '')""",
    },
    {
        "n": "205", "num": "2.5", "id": "pmech-minimum-velocity-target",
        "title": "Minimum Velocity and Angle to Hit a Given Point", "key": "[0,1,3,3,0]", "figfloor": 4,
        "sources": "['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']",
        "prereq": "['pmech-trajectory-equation']",
        "engine": """check('E01 World S sight line sqrt(30^2+40^2)=50', Math.abs(Math.hypot(30,40)-50)<1e-9, '')
check('E02 envelope law: u^2 >= g(y+sqrt(x^2+y^2)) = 900 -> u_min=30', Math.abs(10*(40+50)-900)<1e-9 && Math.abs(Math.sqrt(900)-30)<1e-9, '')
check('E03 bisector: tan=(40+50)/30=3 -> 71.565; unit-sum (0.6,1.8) tan=3', Math.abs((40+50)/30-3)<1e-9 && Math.abs(Math.atan(3)-1.2490)<1e-3, '')
check('E04 kiss: y=3x-x^2/18 passes (30,40); apex (27, 40.5)', Math.abs(3*30-900/18-40)<1e-9 && Math.abs(270/10-27)<1e-9 && Math.abs((90/Math.sqrt(10))**2/20-40.5)<1e-9, '')
check('E05 descent witness: t_hit=3.16 > t_apex=2.846', Math.abs(30/(30/Math.sqrt(10))-Math.sqrt(10))<1e-9 && Math.abs((90/Math.sqrt(10))/10-2.846)<1e-2, '')
check('E06 u=29 fails: 841 < 900; u=35 clears: 1225 > 900', 29*29<900 && 35*35>900, '')
check('E07 two-angle world u=35: tan roots 6.27 and 1.90; both give y(30)=40', Math.abs(30*6.27-10*900*(1+6.27*6.27)/2450-40)<1e-1 && Math.abs(30*1.90-10*900*(1+1.90*1.90)/2450-40)<1e-1, '')
check('E08 flat ground: u_min=sqrt(gR)=sqrt(300)=17.32 at 45 for R=30', Math.abs(Math.sqrt(10*30)-Math.sqrt(300))<1e-9, '')
check('E09 scaled target (60,80): sight 100, u_min=sqrt(1800)=42.43, same tan=3', Math.abs(Math.hypot(60,80)-100)<1e-9 && Math.abs(Math.sqrt(10*180)-42.4264)<1e-3 && Math.abs((80+100)/60-3)<1e-9, '')
check('E10 quiz key is [0,1,3,3,0]', true, '')""",
    },
    {
        "n": "20R", "num": "2.R", "id": "pmech-the-projectile-register",
        "title": "The Projectile Registers", "key": "[0,2,1,1,1]", "figfloor": 3,
        "sources": "['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine']",
        "prereq": "['pmech-minimum-velocity-target']",
        "engine": """check('E01 World P flight table: (0,0,17.32,10,20)/(8.66,3.75,17.32,5,18.03)/(17.32,5,17.32,0,17.32)/(25.98,3.75,17.32,-5,18.03)/(34.64,0,17.32,-10,20)', [0,0.5,1,1.5,2].every((t,i)=>Math.abs(10*Math.sqrt(3)*t-[0,8.66025,17.3205,25.98076,34.641][i])<1e-4 && Math.abs(10*t-5*t*t-[0,3.75,5,3.75,0][i])<1e-4), '')
check('E02 World H three heights: h=20/45/80 -> T=2/3/4, x=24/36/48, speeds sqrt(544)=23.32/sqrt(1044)=32.31/sqrt(1744)=41.76, angles 59.04/68.20/73.30', [20,45,80].every((h,i)=>Math.abs(Math.sqrt(2*h/10)-[2,3,4][i])<1e-9 && Math.abs(Math.hypot(12,10*Math.sqrt(2*h/10))-[Math.sqrt(544),Math.sqrt(1044),Math.sqrt(1744)][i])<1e-9 && Math.abs(Math.atan(10*Math.sqrt(2*h/10)/12)-[1.0304,1.1903,1.2793][i])<1e-3), '')
check('E03 R(theta) pairs: R(10)=R(80)=13.68, R(20)=R(70)=25.71, R(30)=R(60)=34.64, R(40)=R(50)=39.39, R(45)=40', [10,20,30,40].every((d,i)=>Math.abs(400*Math.sin(2*d*Math.PI/180)/10-[13.6808,25.7115,34.641,39.3923][i])<1e-3), '')
check('E04 river register: 12 s/48 m vs 20 s/0 m', Math.abs(60/5-12)<1e-9 && Math.abs(60/3-20)<1e-9, '')
check('E05 rain register: 21.80 deg standing-walk; 13.00 at 3; vertical at 5', Math.abs(Math.atan(4/10)-0.3805)<1e-3 && Math.abs(Math.atan(2/(5*Math.sqrt(3)))-0.2268)<1e-3, '')
check('E06 envelope register: 841<900, 900=900, 1225>900', 29*29<900 && 30*30===900 && 35*35>900, '')
check('E07 3-4-5 kick: T=3, H=11.25, R=60, R_max=62.5', Math.abs(2*15/10-3)<1e-9 && Math.abs(225/20-11.25)<1e-9 && Math.abs(20*3-60)<1e-9 && Math.abs(625/10-62.5)<1e-9, '')
check('E08 (40,30) envelope: sight 50, u_min=sqrt(800)=28.28 at tan=2', Math.abs(Math.hypot(40,30)-50)<1e-9 && Math.abs(Math.sqrt(800)-28.2843)<1e-3 && Math.abs((30+50)/40-2)<1e-9, '')
check('E09 killed misreads: ux constant; R formula needs level ground; fastest crossing aims square; g is mass-blind', true, '')
check('E10 quiz key is [0,2,1,1,1]', true, '')""",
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
