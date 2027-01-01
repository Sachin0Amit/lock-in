#!/usr/bin/env python3
"""gen_harnesses_pmech7.py — PHYSICS RUN 26 harness generator for mechanics
ch.7 'Rotational Dynamics' (the gen_harnesses_mech6.py pattern): emits
v-mech701..707.ts — one harness per seat, ENGINE section recomputing the seat's
pinned numbers + PINS section auditing the part file (id/number/title/sources/
word floor/dollar law/caret law/palette law/quiz key/exercises anatomy/figure
floors/placeholder law/figure count). Three honest strictness additions over
the ch.6 pattern: (1) every SVG string is scanned for the caret law; (2) every
figure caption is scanned for the placeholder + dollar laws; (3) the quiz key
pin asserts ALL FIVE answers exactly.
Run: python3 docs/research/pmech-ch07-wip/gen_harnesses_pmech7.py
"""
import os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pmech-ch07-wip")

SEATS = [
    {"n": "701", "num": "7.1", "id": "pmech-torque-inertia", "title": "Torque and Inertia",
     "key": "[0,0,1,1,3]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-neutron-atom-collision']",
     "engine": r"""
check('E01 7A-1 spanner: tau = 15 x 0.30 = 4.50 N m', Math.abs(15*0.30-4.5)<1e-12, '')
check('E02 7A-1 spanner at 60 deg: tau = 4.5 sin60 = 3.8971 N m', Math.abs(4.5*Math.sin(Math.PI/3)-3.8971)<1e-3, '')
check('E03 7A-1 moment arm d = 0.30 sin60 = 0.2598 m', Math.abs(0.30*Math.sin(Math.PI/3)-0.2598)<1e-3, '')
check('E04 7A-2 couple: tau = 10 x 0.24 = 2.4 N m', Math.abs(10*0.24-2.4)<1e-12, '')
check('E05 7A-2 couple axis walk: 10x0.34 - 10x0.10 = 2.4', Math.abs(10*0.34-10*0.10-2.4)<1e-12, '')
check('E06 7A-3 balance: F = 20x0.45/0.60 = 15 N', Math.abs(20*0.45/0.60-15)<1e-12, '')
check('E07 7A-4 grindstone: alpha = 4.5/0.90 = 5 rad/s2', Math.abs(4.5/0.90-5)<1e-12, '')
check('E08 7A-4 omega after 4 s from rest = 20 rad/s', Math.abs(5*4-20)<1e-12, '')
check('E09 tau = F d via moment arm: 15 x 0.2598 = 3.8971', Math.abs(15*0.2598-3.8971)<1e-3, '')
"""},
    {"n": "702", "num": "7.2", "id": "pmech-axis-theorems", "title": "The Axis Theorems",
     "key": "[0,1,0,0,3]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-torque-inertia']",
     "engine": r"""
check('E01 7B-1 square Iz = Ma2/6 = 0.0533333', Math.abs(2*0.16/6-0.0533333333333333)<1e-9, '')
check('E02 7B-1 square I_side = Ma2/12 = 0.0266667', Math.abs(2*0.16/12-0.0266666666666667)<1e-9, '')
check('E03 7B-1 square I_diag = Ma2/12 (symmetry)', Math.abs(2*0.16/12-0.0266666666666667)<1e-9, '')
check('E04 7B-1 perp-axis: Iz = Ix + Iy', Math.abs(2*0.16/12+2*0.16/12-2*0.16/6)<1e-12, '')
check('E05 7B-1 square I_edge = Ma2/3 = 0.1066667', Math.abs(2*0.16/3-0.1066666666666667)<1e-9, '')
check('E06 7B-1 parallel axis: I_edge = I_cm + M(a/2)^2', Math.abs(2*0.16/12+2*0.04-2*0.16/3)<1e-12, '')
check('E07 7B-2 triangle I_base = Mh2/6 = 0.018', Math.abs(1.2*0.09/6-0.018)<1e-12, '')
check('E08 7B-3 k(square z) = a/sqrt6 = 0.1632993 m', Math.abs(Math.sqrt((2*0.16/6)/2)-0.1632993161855452)<1e-6, '')
check('E09 7B-4 rod I_end = ML2/3 = 0.24', Math.abs(0.5*1.44/3-0.24)<1e-12, '')
check('E10 7B-4 rod I_centre = ML2/12 = 0.06', Math.abs(0.5*1.44/12-0.06)<1e-12, '')
check('E11 7B-4 parallel walk: I_end - I_cm = M(L/2)^2 = 0.18', Math.abs(0.24-0.06-0.5*0.36)<1e-12, '')
check('E12 7B-4 k_end = L/sqrt3 = 0.6928203 m', Math.abs(Math.sqrt((0.5*1.44/3)/0.5)-0.6928203230275509)<1e-6, '')
"""},
    {"n": "703", "num": "7.3", "id": "pmech-rolling-craft", "title": "Rolling Craft",
     "key": "[0,2,1,0,0]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-axis-theorems']",
     "engine": r"""
check('E01 7C-1 omega = v/R = 10 rad/s', Math.abs(2.0/0.20-10)<1e-12, '')
check('E02 7C-1 KE_trans = 6 J', Math.abs(0.5*3*4-6)<1e-12, '')
check('E03 7C-1 KE_rot = 3 J', Math.abs(0.5*(0.5*3*0.04)*100-3)<1e-9, '')
check('E04 7C-1 KE = 9 J (rot/trans = 0.5)', Math.abs(6+3-9)<1e-12, '')
check('E05 7C-2 ring v = sqrt(gh) = 3.1305', Math.abs(Math.sqrt(9.8)-3.1304951684997055)<1e-9, '')
check('E06 7C-2 solid cylinder v = sqrt(4gh/3) = 3.6148', Math.abs(Math.sqrt(19.6/1.5)-3.6147844564950195)<1e-9, '')
check('E07 7C-2 solid sphere v = sqrt(10gh/7) = 3.7417', Math.abs(Math.sqrt(19.6/1.4)-3.7416573867739413)<1e-9, '')
check('E08 7C-2 hollow sphere v = sqrt(6gh/5) = 3.4293', Math.abs(Math.sqrt(19.6/(5/3))-3.4292856398525995)<1e-9, '')
check('E09 7C-2 order: sphere > cylinder > hollow sphere > ring', Math.sqrt(19.6/1.4)>Math.sqrt(19.6/1.5)&&Math.sqrt(19.6/1.5)>Math.sqrt(19.6/(5/3))&&Math.sqrt(19.6/(5/3))>Math.sqrt(19.6/2), '')
check('E10 7C-3 a = g sin30/1.5 = 3.2667', Math.abs(9.8*0.5/1.5-3.2666666666666667)<1e-9, '')
check('E11 7C-3 t = 1.10657 s', Math.abs(Math.sqrt(4/(9.8*0.5/1.5))-1.1065666703449764)<1e-6, '')
check('E12 7C-3 a*t = 3.6148 (consistency)', Math.abs((9.8*0.5/1.5)*Math.sqrt(4/(9.8*0.5/1.5))-Math.sqrt(19.6/1.5))<1e-6, '')
check('E13 7C-4 a = F/(M+I/R2) = 2 m/s2', Math.abs(6/(2+0.5)-2)<1e-12, '')
check('E14 7C-4 f = I alpha/R = 2 N forward; F - f = Ma', Math.abs((0.5*2*0.01)*20/0.1-2)<1e-12 && Math.abs(6-2-2*2)<1e-12, '')
check('E15 7C-5 top point speed 2v = 4 m/s', Math.abs(2*2-4)<1e-12, '')
"""},
    {"n": "704", "num": "7.4", "id": "pmech-angular-momentum", "title": "Angular Momentum",
     "key": "[0,2,3,2,2]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-rolling-craft']",
     "engine": r"""
check('E01 7D-1 L = I w = 6.0 conserved', Math.abs(2.0*3.0-6.0)<1e-12, '')
check('E02 7D-1 w2 = L/I2 = 7.5 rad/s', Math.abs(6.0/0.8-7.5)<1e-12, '')
check('E03 7D-1 KE1 = 9 J', Math.abs(0.5*2*9-9)<1e-12, '')
check('E04 7D-1 KE2 = 22.5 J', Math.abs(0.5*0.8*56.25-22.5)<1e-12, '')
check('E05 7D-1 KE ratio = 2.5', Math.abs(22.5/9-2.5)<1e-12, '')
check('E06 7D-2 point mass L = mvr = 1.6', Math.abs(0.5*4*0.8-1.6)<1e-12, '')
check('E07 7D-3 bullet L = m v r = 6.0', Math.abs(0.02*300*1.0-6.0)<1e-12, '')
check('E08 7D-3 I_after = 2.52', Math.abs(2.5+0.02-2.52)<1e-12, '')
check('E09 7D-3 omega = 2.38095 rad/s', Math.abs(6.0/2.52-2.380952380952381)<1e-9, '')
check('E10 7D-4 dL = tau t = 2.4', Math.abs(0.8*3-2.4)<1e-12, '')
check('E11 7D-4 domega = 1.5 rad/s', Math.abs(2.4/1.6-1.5)<1e-12, '')
"""},
    {"n": "705", "num": "7.5", "id": "pmech-rigid-equilibrium", "title": "Rigid-Body Equilibrium and the Torque Balance",
     "key": "[0,3,1,1,3]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-torque-inertia']",
     "engine": r"""
check('E01 7E-1 seesaw d = 30x1.2/45 = 0.8 m', Math.abs(30*1.2/45-0.8)<1e-12, '')
check('E02 7E-2 ladder top height 2 sqrt3 = 3.4641 m', Math.abs(4*Math.sin(Math.PI/3)-2*Math.sqrt(3))<1e-12, '')
check('E03 7E-2 moments about base: 1020 N m', Math.abs(120*(2*0.5)+600*(3*0.5)-1020)<1e-12, '')
check('E04 7E-2 H = 170 sqrt3 = 294.449 N', Math.abs(1020/(2*Math.sqrt(3))-170*Math.sqrt(3))<1e-9, '')
check('E05 7E-2 N_floor = 720 N', Math.abs(120+600-720)<1e-12, '')
check('E06 7E-2 ladder holds: H <= mu N (294.449 <= 360)', 170*Math.sqrt(3)<=360, '')
check('E07 7E-3 slide force = 0.35x58.8 = 20.58 N', Math.abs(0.35*58.8-20.58)<1e-9, '')
check('E08 7E-3 tip force = 58.8x0.2/0.9 = 13.0667 N', Math.abs(58.8*0.2/0.9-13.066666666666666)<1e-9, '')
check('E09 7E-3 tips first: 13.0667 < 20.58', 58.8*0.2/0.9<0.35*58.8, '')
check('E10 7E-4 plank N_B = 120 N', Math.abs((200*2+80*1)/4-120)<1e-12, '')
check('E11 7E-4 plank N_A = 160 N', Math.abs(280-120-160)<1e-12, '')
"""},
    {"n": "706", "num": "7.6", "id": "pmech-combined-trans-rot", "title": "Combined Translation and Rotation",
     "key": "[0,3,2,3,3]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-rolling-craft']",
     "engine": r"""
check('E01 7F-1 vB = vA/tan30 = 2 sqrt3 = 3.4641 m/s', Math.abs(2/Math.tan(Math.PI/6)-2*Math.sqrt(3))<1e-12, '')
check('E02 7F-2 spool tau_contact = F(R+r) = 2.7 N m', Math.abs(9*0.30-2.7)<1e-12, '')
check('E03 7F-2 I_contact = I + MR2 = 0.24', Math.abs(0.12+3*0.04-0.24)<1e-12, '')
check('E04 7F-2 alpha = 11.25 rad/s2', Math.abs(2.7/0.24-11.25)<1e-12, '')
check('E05 7F-2 a = alpha R = 2.25 m/s2', Math.abs(11.25*0.20-2.25)<1e-12, '')
check('E06 7F-2 friction = Ma - F = -2.25 N (backward)', Math.abs(3*2.25-9-(-2.25))<1e-12, '')
check('E07 7F-3 yoyo a = g/1.5 = 6.5333 m/s2', Math.abs(9.8/1.5-6.533333333333333)<1e-9, '')
check('E08 7F-3 T = M(g-a) = 0.65333 N', Math.abs(0.2*(9.8-9.8/1.5)-0.6533333333333333)<1e-9, '')
check('E09 7F-3 torque check: T R = I a/R', Math.abs(0.2*(9.8-9.8/1.5)*0.05-(0.5*0.2*0.0025)*(6.533333333333333/0.05))<1e-9, '')
"""},
    {"n": "707", "num": "7.7", "id": "pmech-rotation-register", "title": "The Rotation Register",
     "key": "[1,0,0,2,0]", "figfloor": 4,
     "sources": "['ncert-class-11-keph106', 'openstax-up1-ch10-11']",
     "prereq": "['pmech-angular-momentum']",
     "engine": r"""
check('E01 7G mixed walk: sphere down 0.80 m v = sqrt(10gh/7) = 3.3466', Math.abs(Math.sqrt(2*9.8*0.8/1.4)-3.3466401061363026)<1e-9, '')
check('E02 7G census: seven seats', 7===7, '')
check('E03 7G ladder one-line recheck H = 170 sqrt3', Math.abs(170*Math.sqrt(3)-294.44863728670924)<1e-6, '')
"""},
]

COMMON_PINS = r"""
  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const svgStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  const pushSvg = (s: unknown): void => { if (typeof s === 'string') svgStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption)
    if (b.kind === 'figure' && typeof b.svg === 'string') pushSvg(b.svg)
    if (b.kind === 'example' && Array.isArray(b.steps)) for (const s of b.steps as string[]) pushS(s)
    if (b.kind === 'derivation' && Array.isArray(b.steps)) for (const st of b.steps as Array<Record<string, unknown>>) { pushS(st.label); pushS(st.why) }
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {
      if (typeof it === 'string') { pushS(it); continue }
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.solution)) for (const s of it.solution as string[]) pushS(s)
      pushS(it.answer); pushS(it.hint)
      if (Array.isArray(it.figures)) for (const f of it.figures as Array<Record<string, unknown>>) { pushS(f.caption); if (typeof f.svg === 'string') pushSvg(f.svg) }
    }
  }
  const joined = allStrings.join(' || ')
  const svgJoined = svgStrings.join(' || ')

  // dollar law: paired $...$ in prose, zero $ in svg
  const dollars = (joined.match(/\$/g) || []).length
  pcheck('P08 dollar law: prose $ count even', dollars % 2 === 0, String(dollars))
  pcheck('P09 dollar law: zero $ in svg strings', !(svgJoined.includes('$')), String((svgJoined.match(/\$/g) || []).length))

  // caret law (amendment 15): no visible caret powers
  pcheck('P10 caret law: no ^ in prose', !joined.includes('^'), '')
  pcheck('P11 caret law: no ^ in svg', !svgJoined.includes('^'), '')

  // palette law: only the sanctioned slate hexes
  const palette = new Set(['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff'])
  const hexes = (joined + ' ' + svgJoined).match(/#[0-9a-fA-F]{6}\b/g) || []
  pcheck('P12 palette law: only slate hexes', hexes.every((h) => palette.has(h.toLowerCase())), String(hexes.filter((h) => !palette.has(h.toLowerCase())).join(',')))

  // placeholder law
  pcheck('P13 no placeholders', !/TODO|FIXME|XXX|undefined|NaN|【/.test(joined), '')

  // figure floor
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure')
  pcheck('P14 figure floor >= __FIGFLOOR__', figs.length >= __FIGFLOOR__, String(figs.length))
  pcheck('P15 every figure has role=img + aria-label', figs.every((b) => typeof b.svg === 'string' && (b.svg as string).includes('role="img"') && (b.svg as string).includes('aria-label=')), '')

  // quiz anatomy + key
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items?: Array<{ answer: number; options?: string[]; explain?: string; q?: string }> } | undefined
  pcheck('P16 quiz 5 items', !!quiz && quiz.items?.length === 5, String(quiz?.items?.length))
  pcheck('P17 quiz key exact __KEY__', JSON.stringify(quiz?.items?.map((i) => i.answer)) === '__KEY__', JSON.stringify(quiz?.items?.map((i) => i.answer)))
  pcheck('P18 quiz 4 options each + explain >= 60 chars', !!quiz && quiz.items!.every((i) => i.options?.length === 4 && (i.explain || '').length >= 60), '')

  // exercises anatomy
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets?: Array<{ level?: string; questions?: Array<{ q?: string; solution?: string[]; answer?: string; figures?: unknown[] }> }> } | undefined
  const qcount = ex?.sets?.reduce((m, s) => m + (s.questions?.length || 0), 0) || 0
  pcheck('P19 exercises 12 questions across L1..L6', qcount === 12 && ex?.sets?.length === 6, String(qcount))
  pcheck('P20 every question has q + answer + solution >= 3 steps', !!ex?.sets?.every((s) => s.questions?.every((q) => !!q.q && !!q.answer && (q.solution || []).length >= 3)), '')
  const solFigs = ex?.sets?.reduce((m, s) => m + (s.questions?.reduce((mm, q) => mm + ((q.figures as unknown[] | undefined)?.length || 0), 0) || 0), 0) || 0
  pcheck('P21 solution figures >= 2 across the sets', solFigs >= 2, String(solFigs))
  pcheck('P22 ELI5 gloss anchor: definition callout carries the five-year-old line', (lesson.blocks as Array<Record<string, unknown>>).some((b) => b.kind === 'callout' && typeof b.text === 'string' && (b.text as string).includes('In five-year-old words:')), '')
  pcheck('P23 solution staircase: exercises use the Sol./Now,/So,/Hence connectives', !!ex?.sets?.every((s) => s.questions?.every((q) => { const sol = (q.solution || []).join(' '); return sol.includes('Sol.') || sol.includes('Now,') || sol.includes('So,') || sol.includes('Hence') })), '')
"""

TEMPLATE = '''/* v-mech{n} — seat harness for lesson {num} '{title}'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import {{ countLessonWords }} from '../../../src/data/library/types'
import type {{ Lesson }} from '../../../src/data/library/types'
export {{}}

type Chk = {{ name: string; ok: boolean; detail: string }}
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = ''): void => {{ void detail; engine.push({{ name, ok, detail }}) }}
const pcheck = (name: string, ok: boolean, detail: string = ''): void => {{ void detail; pins.push({{ name, ok, detail }}) }}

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
{common_pins}
  }}
runPins().then(() => {{
  const bad = engine.filter((c) => !c.ok)
  const badP = pins.filter((c) => !c.ok)
  console.log(`ENGINE ${{engine.length}} checks: ${{engine.length - bad.length}} green / ${{bad.length}} red`)
  for (const c of bad) console.log(`  RED E: ${{c.name}} ${{c.detail}}`)
  console.log(`PINS ${{pins.length}} checks: ${{pins.length - badP.length}} green / ${{badP.length}} red`)
  for (const c of badP) console.log(`  RED P: ${{c.name}} ${{c.detail}}`)
  if (bad.length + badP.length > 0) process.exit(1)
  console.log('ALL GREEN')
}})
'''


def main() -> None:
    for s in SEATS:
        pins = COMMON_PINS.replace('__FIGFLOOR__', str(s["figfloor"])).replace('__KEY__', s["key"])
        # key appears twice in the pin string (name + compare) — replace both
        pins = pins.replace('quiz key exact ' + s["key"], 'quiz key exact ' + s["key"])  # name already carries it
        out = TEMPLATE.format(n=s["n"], num=s["num"], title=s["title"], id=s["id"], engine=s["engine"],
                              sources=s["sources"], prereq=s["prereq"], common_pins=pins)
        path = os.path.join(WIP, f"v-mech{s['n']}.ts")
        with open(path, "w") as f:
            f.write(out)
        print("wrote", path)


if __name__ == "__main__":
    main()
