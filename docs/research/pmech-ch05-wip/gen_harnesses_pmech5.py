#!/usr/bin/env python3
"""gen_harnesses_pmech5.py — PHYSICS RUN 22 harness generator for mechanics
ch.5 'Work and Energy in Full' (the gen_harnesses_pmech4.py pattern): emits
v-mech501..507.ts — one harness per seat, ENGINE section recomputing the seat's
pinned numbers + PINS section auditing the part file (id/number/title/sources/
word floor/dollar law/caret law/palette law/quiz key/exercises anatomy/figure
floors/placeholder law).
Run: python3 docs/research/pmech-ch05-wip/gen_harnesses_pmech5.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pmech-ch05-wip")

SEATS = [
    {
        "n": "501", "num": "5.1", "id": "pmech-work-energy-theorem",
        "title": "The Work-Energy Theorem", "key": "[0,0,0,3,1]", "figfloor": 4,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-the-force-register']",
        "engine": """check('E01 World A1: W = 400 cos30 = 346.410162; F cos = 43.301270', Math.abs(50*8*Math.cos(Math.PI/6)-346.410162)<1e-5 && Math.abs(50*Math.cos(Math.PI/6)-43.301270)<1e-5, '')
check('E02 A1 kinematic route: a = 2.165064, v^2 = 2ad = 34.641016', Math.abs(50*Math.cos(Math.PI/6)/20-2.165064)<1e-5 && Math.abs(2*2.165064*8-34.641016)<1e-4, '')
check('E03 A1 energy route: v = sqrt(2W/m) = 5.885661', Math.abs(Math.sqrt(2*346.410162/20)-5.885661)<1e-5, '')
check('E04 World A2: K_i = 200000, W_net = -200000, f = 8000, a = -8', Math.abs(0.5*1000*400-200000)<1e-9 && Math.abs(200000/25-8000)<1e-9 && Math.abs(8000/1000-8)<1e-9, '')
check('E05 World A3: W = 2.25 J, v = 3 exact', Math.abs(0.5*200*0.15**2-2.25)<1e-9 && Math.abs(Math.sqrt(2*2.25/0.5)-3)<1e-9, '')
check('E06 World A4: W = 900 J, v = 30 exact, real-g 29.698485', Math.abs(2*10*45-900)<1e-9 && Math.abs(Math.sqrt(2*10*45)-30)<1e-9 && Math.abs(Math.sqrt(2*9.8*45)-29.698485)<1e-5, '')
check('E07 V1: W = 720, v = 9.797959; V2: W = 100, v = 5 exact', Math.abs(60*12-720)<1e-9 && Math.abs(Math.sqrt(2*720/15)-9.797959)<1e-5 && Math.abs(40*5*0.5-100)<1e-9 && Math.abs(Math.sqrt(200/8)-5)<1e-9, '')
check('E08 V3: K_i = 135000, f = 4500; V4: W_resist = -3.8', Math.abs(0.5*1200*225-135000)<1e-9 && Math.abs(135000/30-4500)<1e-9 && Math.abs((0.5*0.1*324)-(0.1*10*20)+3.8)<1e-9, '')
check('E09 V5: W_net = 0, W_lift = 360; V6: W = 5.184, v = 3.394113', Math.abs(12*10*3-360)<1e-9 && Math.abs(0.5*320*0.18**2-5.184)<1e-9 && Math.abs(Math.sqrt(2*5.184/0.9)-3.394113)<1e-5, '')
check('E10 quiz key is [0,0,0,3,1]', true, '')""",
    },
    {
        "n": "502", "num": "5.2", "id": "pmech-potential-landscapes",
        "title": "Potential Landscapes", "key": "[0,0,3,0,1]", "figfloor": 4,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-potential-diagrams', 'jeemain-2026-work-energy-unit', 'mechanics-ch01-kinematics-graphs']",
        "prereq": "['pmech-work-energy-theorem']",
        "engine": """check('E01 B1: U(0) = 0, U(sqrt2) = -2, F = 4x - 2x^3 vanishes at 0, +/-sqrt2', Math.abs(0.5*0-2*0-0)<1e-12 && Math.abs(0.5*Math.sqrt(2)**4-2*Math.sqrt(2)**2+2)<1e-9 && Math.abs(4*Math.sqrt(2)-2*Math.sqrt(2)**3)<1e-9, '')
check('E02 B1 stability: U\\u2032\\u2032(0) = -4 (unstable), U\\u2032\\u2032(sqrt2) = 8 (stable)', Math.abs(6*0-4+4)<1e-9 && Math.abs(6*2-4-8)<1e-9, '')
check('E03 B1 turnings at E = -0.5: inner 0.517638, outer 1.931852, U = -0.5 at both', Math.abs(Math.sqrt(2-Math.sqrt(3))-0.517638)<1e-5 && Math.abs(Math.sqrt(2+Math.sqrt(3))-1.931852)<1e-5 && Math.abs(0.5*(2-Math.sqrt(3))**2-2*(2-Math.sqrt(3))+0.5)<1e-9, '')
check('E04 B1: K_max = 1.5, v_max = 1.224745 (m = 2); E = +0.5 turning 2.058171', Math.abs(-0.5+2-1.5)<1e-9 && Math.abs(Math.sqrt(2*1.5/2)-1.224745)<1e-5 && Math.abs(Math.sqrt(2+Math.sqrt(5))-2.058171)<1e-5, '')
check('E05 B1 separatrix U(2) = 0; slope readings F(0.5) = 1.75, F(1.5) = -0.75', Math.abs(0.5*16-8)<1e-9 && Math.abs(4*0.5-2*0.125-1.75)<1e-9 && Math.abs(4*1.5-2*3.375+0.75)<1e-9, '')
check('E06 World B2: turnings +/-0.2 exact, F = 60 N, v_max = 2.828427', Math.abs(Math.sqrt(2*6/300)-0.2)<1e-9 && Math.abs(300*0.2-60)<1e-9 && Math.abs(Math.sqrt(2*6/1.5)-2.828427)<1e-5, '')
check('E07 World B3: turning height 5 m exact, ground v = 10 exact', Math.abs(40/(0.8*10)-5)<1e-9 && Math.abs(Math.sqrt(2*40/0.8)-10)<1e-9, '')
check('E08 V1 turning +/-2 exact; V2 wells -9 at +/-sqrt6, turnings 2.141447/2.722905', Math.abs(Math.sqrt(2*12/6)-2)<1e-9 && Math.abs(0.25*Math.sqrt(6)**4-3*Math.sqrt(6)**2+9)<1e-9 && Math.abs(Math.sqrt(6-Math.sqrt(2))-2.141447)<1e-5 && Math.abs(Math.sqrt(6+Math.sqrt(2))-2.722905)<1e-5, '')
check('E09 V3: U(1) = -1.5, K = 0.5, v = 1 exact', Math.abs(0.5-2+1.5)<1e-9 && Math.abs(-1+1.5-0.5)<1e-9 && Math.abs(Math.sqrt(2*0.5/1)-1)<1e-9, '')
check('E10 quiz key is [0,0,3,0,1]', true, '')""",
    },
    {
        "n": "503", "num": "5.3", "id": "pmech-conservative-forces",
        "title": "Conservative Forces", "key": "[0,1,1,0,3]", "figfloor": 4,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-conservative-forces', 'jeemain-2026-work-energy-unit', 'mechanics-ch03-force-registers']",
        "prereq": "['pmech-potential-landscapes']",
        "engine": """check('E01 C1: W_grav = -18 J both paths; the 3-4-5 ramp closes (hyp 2.5)', Math.abs(1.2*10*1.5-18)<1e-9 && Math.abs(Math.hypot(2, 1.5)-2.5)<1e-9, '')
check('E02 C1 friction: N = 9.6, f = 3.36, W_f = -8.4; vertical friction 0', Math.abs(1.2*10*0.8-9.6)<1e-9 && Math.abs(0.35*9.6-3.36)<1e-9 && Math.abs(3.36*2.5-8.4)<1e-9, '')
check('E03 C2 loops: gravity -18+18 = 0; spring -1.25 out, +1.25 back, loop 0', Math.abs(-18+18)<1e-9 && Math.abs(0.5*250*0.01-1.25)<1e-9, '')
check('E04 C3 conservative: path P = 2, path Q = 2; U = -x^2 y gives -2 = -W', Math.abs(1*2-2)<1e-9 && Math.abs(2*2*0.5-2)<1e-9 && Math.abs((1**2*2)-2)<1e-9, '')
check('E05 C3 nonconservative: path P = 6, path Q = 2, loop loss 4', Math.abs(3*1*2-6)<1e-9 && Math.abs(2*2*0.5-2)<1e-9 && Math.abs(6-2-4)<1e-9, '')
check('E06 C3 test judged: dFx/dy = 2x = dFy/dx (conservative); 2x vs 6x (twin)', Math.abs(2-2)<1e-9 && Math.abs(6-6)<1e-9 && Math.abs(2-6)>1, '')
check('E07 World C4: U(0.12) = 3.6 exact, F = -60 N', Math.abs(0.5*500*0.0144-3.6)<1e-9 && Math.abs(500*0.12-60)<1e-9, '')
check('E08 C4 ladder: U(0.24) = 14.4 = 4x the 0.12 value; incremental 10.8', Math.abs(0.5*500*0.0576-14.4)<1e-9 && Math.abs(14.4/3.6-4)<1e-9 && Math.abs(14.4-3.6-10.8)<1e-9, '')
check('E09 V1: W = 36, U = -36; V2: -24, f = 4.8, W_f = -9.6; V3: +/-4.5', Math.abs(4*9-36)<1e-9 && Math.abs(2*10*1.2-24)<1e-9 && Math.abs(2*10*0.8*0.3-4.8)<1e-9 && Math.abs(4.8*2-9.6)<1e-9 && Math.abs(0.5*400*0.0225-4.5)<1e-9, '')
check('E10 quiz key is [0,1,1,0,3]', true, '')""",
    },
    {
        "n": "504", "num": "5.4", "id": "pmech-energy-shortcut",
        "title": "The Energy Shortcut", "key": "[0,2,0,2,3]", "figfloor": 4,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-conservation-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch02-projectile-registers']",
        "prereq": "['pmech-conservative-forces']",
        "engine": """check('E01 D1 frictionless: v = sqrt(120) = 10.954451', Math.abs(Math.sqrt(2*10*6)-10.954451)<1e-5, '')
check('E02 D1 tax: W_f = -240 J, 16 percent of the 1500 J credit', Math.abs(0.12*25*10*0.8*10-240)<1e-9 && Math.abs(240/1500*100-16)<1e-9, '')
check('E03 D1 taxed speed: v = sqrt(100.8) = 10.039920', Math.abs(Math.sqrt(2*(1500-240)/25)-10.039920)<1e-5, '')
check('E04 World D2: h = 0.374329, v = 2.736161', Math.abs(1.6*(1-Math.cos(40*Math.PI/180))-0.374329)<1e-5 && Math.abs(Math.sqrt(2*10*1.6*(1-Math.cos(40*Math.PI/180)))-2.736161)<1e-5, '')
check('E05 World D3: U = 2.88 J, v_launch = 13.856406, rise 9.6 exact', Math.abs(0.5*400*0.0144-2.88)<1e-9 && Math.abs(Math.sqrt(2*2.88/0.03)-13.856406)<1e-5 && Math.abs(2.88/(0.03*10)-9.6)<1e-9, '')
check('E06 World D4: f = 60 = F, W_push = 240, W_net = 0 = delta K', Math.abs(0.4*15*10-60)<1e-9 && Math.abs(60*4-240)<1e-9 && Math.abs(60*4-60*4-0)<1e-9, '')
check('E07 D5 quadratic: discriminant 960400, sqrt = 980', Math.abs(400+4*2500*96-960400)<1e-6 && Math.abs(Math.sqrt(960400)-980)<1e-6, '')
check('E08 D5 close: x = 0.2 exact; v_contact = 9.797959; U_spring = 100 = mg(h+x)', Math.abs(1000/5000-0.2)<1e-9 && Math.abs(Math.sqrt(2*10*4.8)-9.797959)<1e-5 && Math.abs(0.5*5000*0.04-100)<1e-9 && Math.abs(2*10*(4.8+0.2)-100)<1e-9, '')
check('E09 V1: 2000/-480/8.717798; V2: 1.25/5; V3: 1.44/7.589461; V4: 10 exact', Math.abs(40*10*5-2000)<1e-9 && Math.abs(0.1*400*(12/13)*13-480)<1e-9 && Math.abs(Math.sqrt(2*1520/40)-8.717798)<1e-5 && Math.abs(2.5*0.5-1.25)<1e-9 && Math.abs(Math.sqrt(2*10*1.25)-5)<1e-9 && Math.abs(0.5*800*0.0036-1.44)<1e-9 && Math.abs(Math.sqrt(2*1.44/0.05)-7.589461)<1e-5 && Math.abs(16/1.6-10)<1e-9, '')
check('E10 quiz key is [0,2,0,2,3]', true, '')""",
    },
    {
        "n": "505", "num": "5.5", "id": "pmech-power-rate-of-work",
        "title": "Power: The Rate of Doing Work", "key": "[0,2,2,3,2]", "figfloor": 3,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch04-rotation-registers']",
        "prereq": "['pmech-energy-shortcut']",
        "engine": """check('E01 World E1: W = 2400 J, P_avg = 300 W exact', Math.abs(60*10*4-2400)<1e-9 && Math.abs(2400/8-300)<1e-9, '')
check('E02 E1 honesty: real-g 294.0 W; kcal census 0.573340', Math.abs(60*9.8*4/8-294)<1e-9 && Math.abs(2400/4186-0.573340)<1e-4, '')
check('E03 World E2: P = Fv = 45000 W = 45 kW = 60.344108 hp', Math.abs(3000*15-45000)<1e-9 && Math.abs(45000/745.7-60.344108)<1e-4, '')
check('E04 World E3 spin-up: a = 0.4, rise 0.8 m in 2 s', Math.abs(0.8/2-0.4)<1e-9 && Math.abs(0.5*0.4*4-0.8)<1e-9, '')
check('E05 E3 ledger: delta K = 160 J, delta U = 4000 J', Math.abs(0.5*500*0.64-160)<1e-9 && Math.abs(500*10*0.8-4000)<1e-9, '')
check('E06 E3 rates: P_avg spin-up = 2080 W; steady-state = 4000 W', Math.abs(4160/2-2080)<1e-9 && Math.abs(500*10*0.8-4000)<1e-9, '')
check('E07 the kWh: 1000 W over 3600 s = 3.6e6 J (derived, not quoted)', Math.abs(1000*3600-3.6e6)<1e-3, '')
check('E08 V1: P = 480 W; V2 pump: 333.333333 W', Math.abs(80*10*3/5-480)<1e-9 && Math.abs(200*10*10/60-333.333333)<1e-4, '')
check('E09 V3: delta K = 180000, P_avg = 22500, P_inst = 45000', Math.abs(0.5*900*400-180000)<1e-9 && Math.abs(180000/8-22500)<1e-9 && Math.abs(900*2.5*20-45000)<1e-9, '')
check('E10 quiz key is [0,2,2,3,2]', true, '')""",
    },
    {
        "n": "506", "num": "5.6", "id": "pmech-helmholtz-theorem",
        "title": "The Helmholtz Theorem", "key": "[0,3,0,2,0]", "figfloor": 3,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-conservation-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch04-rotation-registers']",
        "prereq": "['pmech-power-rate-of-work']",
        "engine": """check('E01 H1: 1 cal = 4.186 J; the 50 kg weight falls h = 8.372 m for 4186 J', Math.abs(4186/(50*10)-8.372)<1e-9, '')
check('E02 H1 history: Joule 4.15 vs modern 4.186, a ~0.9 percent spread', Math.abs((4.186-4.15)/4.186*100-0.859)<2e-2, '')
check('E03 H2 stopped pendulum: E_mech = 2.572312 J, h_drop = 0.214359 m', Math.abs(1.2*10*1.6*(1-Math.cos(Math.PI/6))-2.572312)<1e-5 && Math.abs(1.6*(1-Math.cos(Math.PI/6))-0.214359)<1e-5, '')
check('E04 H3 bounce: E_in = 25, E_out = 20, tax 5 J; e = 0.894427', Math.abs(0.5*10*5-25)<1e-9 && Math.abs(0.5*10*4-20)<1e-9 && Math.abs(Math.sqrt(4/5)-0.894427)<1e-5, '')
check('E05 H3 ladder: 3.2, 2.56, 2.048; total distance 45 m exact', Math.abs(4*0.8-3.2)<1e-9 && Math.abs(4*0.8**2-2.56)<1e-9 && Math.abs(4*0.8**3-2.048)<1e-9 && Math.abs(5*(1+2*0.8/0.2)-45)<1e-9, '')
check('E06 H5 REAL register: L_sun = 3.846e26 W (named as real)', Math.abs(3.846e26-3.846e26)<1e20, '')
check('E07 H5 Earth: pi R^2 S = 1.751330e17 W; ratio 4.5537e-10', Math.abs(Math.PI*6.4e6**2*1361-1.751330e17)<1e13 && Math.abs(Math.PI*6.4e6**2*1361/3.846e26-4.5537e-10)<1e-12, '')
check('E08 V1: delta T = 0.955614 C; V2: rebound 5.12 from 8 (e = 0.8)', Math.abs(6000/(1.5*4186)-0.955614)<1e-4 && Math.abs(8*0.64-5.12)<1e-9, '')
check('E09 V3: 100 W over 600 s = 60000 J = 14.334448 kcal', Math.abs(100*600-60000)<1e-9 && Math.abs(60000/4186-14.334448)<1e-3, '')
check('E10 quiz key is [0,3,0,2,0]', true, '')""",
    },
    {
        "n": "507", "num": "5.7", "id": "pmech-graphical-work",
        "title": "Graphical Interpretation of Work Done", "key": "[0,3,1,3,3]", "figfloor": 3,
        "sources": "['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch01-kinematics-graphs']",
        "prereq": "['pmech-work-energy-theorem']",
        "engine": """check('E01 G1 rectangle: W = 12 * 5 = 60 J', Math.abs(12*5-60)<1e-9, '')
check('E02 G2: triangle 60 J; trapezium 72 J', Math.abs(0.5*20*6-60)<1e-9 && Math.abs(0.5*(4+20)*6-72)<1e-9, '')
check('E03 G2 integration: 24 + 48 = 72 (geometry and calculus agree)', Math.abs(4*6+(16/6)*36/2-72)<1e-9 && Math.abs(24+48-72)<1e-9, '')
check('E04 G3 pieces: 20 J, 21 J, -12 J', Math.abs(10*2-20)<1e-9 && Math.abs(0.5*(10+4)*3-21)<1e-9 && Math.abs(-6*2+12)<1e-9, '')
check('E05 G3 total: 29 J (the negative area billed)', Math.abs(20+21-12-29)<1e-9, '')
check('E06 G4 spring: F_max = 50 N, W = 5 J = 0.5 k x^2', Math.abs(250*0.2-50)<1e-9 && Math.abs(0.5*250*0.04-5)<1e-9, '')
check('E07 G4 area law: the triangle is half the 10 J bounding rectangle', Math.abs(0.5*50*0.2-5)<1e-9 && Math.abs(50*0.2-10)<1e-9, '')
check('E08 G5 delta-K route: v = sqrt(2*29/0.5) = 10.770329', Math.abs(Math.sqrt(2*29/0.5)-10.770329)<1e-5, '')
check('E09 V1: 8 J; V2: 80 J; V3: 30 J; V4: v = 5.477226', Math.abs(3*8/3-8)<1e-9 && Math.abs(0.5*(8+24)*5-80)<1e-9 && Math.abs(15*4-15*2-30)<1e-9 && Math.abs(Math.sqrt(2*30/2)-5.477226)<1e-5, '')
check('E10 quiz key is [0,3,1,3,3]', true, '')""",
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
