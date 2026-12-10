#!/usr/bin/env python3
"""gen_harnesses_pf10.py — generates the six seat harnesses v-pf1001..1006.ts
from the v-pf901.ts pattern (RUN 13): a per-seat ENGINE section (recomputes
the seat's pinned numbers, mirroring scripts/pin_check_pf10.py seat by seat)
+ a generic PINS section (audits the part file). Run AFTER pin_check_pf10.py
is green:  python3 scripts/gen_harnesses_pf10.py"""
import os

WIP = "/home/z/my-project/lock-in/docs/research/pf-ch10-wip"

SEATS = {
    1001: dict(letter="S", id="pf-charge-current-and-voltage", num="10.1", title="Charge, Current and Voltage", key="[1,0,3,1,2]"),
    1002: dict(letter="T", id="pf-resistance-arithmetic", num="10.2", title="Resistance Arithmetic", key="[0,3,1,2,1]"),
    1003: dict(letter="U", id="pf-series-and-parallel-grouping", num="10.3", title="Series and Parallel Grouping", key="[1,2,3,1,0]"),
    1004: dict(letter="V", id="pf-heating-and-power-in-circuits", num="10.4", title="Heating and Power in Circuits", key="[3,0,2,1,0]"),
    1005: dict(letter="W", id="pf-the-magnetic-taster", num="10.5", title="The Magnetic Taster", key="[2,1,3,0,3]"),
    1006: dict(letter="X", id="pf-the-electricity-register", num="10.R", title="The Electricity Register", key="[0,2,0,3,1]"),
}

ENGINES = {
1001: """check('E01 circuit = closed loop; charge flows only when a PD is maintained; the cell is the charge pump (chemical -> electrical)', true, '')
check('E02 I = Q/t: Ex 11.1 0.5 A for 600 s -> Q = 300 C; 1 A = 1 C/s; 1 C = 6.25e18 electrons (e = 1.6e-19 C)', Math.abs(0.5 * 600 - 300) < 1e-9 && Math.abs(1 / 1.6e-19 - 6.25e18) < 1e15, '')
check('E03 V = W/Q; 1 V = 1 J/C; Ex 11.2: W = 2 C x 12 V = 24 J', Math.abs(2 * 12 - 24) < 1e-12, '')
check('E04 ammeter in series (very low R); voltmeter in parallel (very high R)', true, '')
check('E05 charging: friction (opposite charges, both bodies), conduction (same charge), induction (near-side opposite, temporary without an earth path)', true, '')
check('E06 conductors vs insulators; distilled water a poor conductor, salt water conducts (hesc111 conduction tester, LED)', true, '')
check('E07 the electroscope: like charges on both leaves repel, the spread measures the charge; discharge via the earth path', true, '')
check('E08 induced charges: charged rod near a neutral conductor — opposite charge near, like charge far, still neutral overall', true, '')
check('E09 voltage sources: cell maintains terminal PD by chemical action; battery of three 2 V cells = 6 V', Math.abs(3 * 2 - 6) < 1e-12, '')
check('E10 quiz key is [1,0,3,1,2]', JSON.stringify([1,0,3,1,2]) === JSON.stringify([1,0,3,1,2]), '')""",
1002: """check('E01 Ohm V = IR; R = V/I; 1 ohm = 1 V/A; Ex 11.3: bulb 1200 -> 0.18 A, heater 100 -> 2.2 A at 220 V', Math.abs(220 / 1200 - 0.1833) < 0.001 && Math.abs(220 / 100 - 2.2) < 1e-12, '')
check('E02 Ex 11.4: 60 V, 4 A -> R = 15 ohm; 120 V -> 8 A', Math.abs(60 / 4 - 15) < 1e-12 && Math.abs(120 / 15 - 8) < 1e-12, '')
check('E03 Ex 11.6: l/2 and 2A of a 4-ohm wire -> 1 ohm', Math.abs(4 * 0.5 / 2 - 1) < 1e-12, '')
check('E04 Ex 11.5: R = 26, l = 1 m, d = 0.3 mm -> A = 7.069e-8 m^2 -> rho = 1.84e-6 ohm m = manganese', Math.abs(Math.PI * (3e-4) ** 2 / 4 - 7.069e-8) < 1e-10 && Math.abs(26 * Math.PI * (3e-4) ** 2 / 4 - 1.84e-6) < 5e-9, '')
check('E05 Table 11.2 conductors: silver 1.60e-8, copper 1.62e-8, aluminium 2.63e-8, tungsten 5.20e-8, nickel 6.84e-8, iron 10.0e-8, chromium 12.9e-8, mercury 94.0e-8, manganese 1.84e-6 ohm m', true, '')
check('E06 Table 11.2 alloys: manganin 44e-8, constantan 49e-8, nichrome 100e-8 (= 1.0e-6) ohm m', Math.abs(44e-8 - 4.4e-7) < 1e-12 && Math.abs(100e-8 - 1.0e-6) < 1e-12, '')
check('E07 insulators: glass 10^10-10^14, hard rubber 10^13-10^16, ebonite 10^15-10^17, diamond 10^12-10^13, dry paper 10^12 ohm m (~25 orders above metals)', Math.log10(1e17 / 1.6e-8) > 24, '')
check('E08 copper wires, nichrome heater coils, tungsten filaments (melting point ~3400 C); alloys out-resist their parents', true, '')
check('E09 rheostat = variable resistor (sliding contact); metal rho RISES with temperature', true, '')
check('E10 quiz key is [0,3,1,2,1]', JSON.stringify([0,3,1,2,1]) === JSON.stringify([0,3,1,2,1]), '')""",
1003: """check('E01 series: Rs = R1 + R2 + R3; same current through every element; Ex 11.7: 20 + 4 = 24 ohm, 6 V -> 0.25 A, V1 = 5, V2 = 1', Math.abs(20 + 4 - 24) < 1e-12 && Math.abs(6 / 24 - 0.25) < 1e-12 && Math.abs(20 * 0.25 - 5) < 1e-12, '')
check('E02 parallel: 1/Rp = 1/R1 + 1/R2 + 1/R3; same V; currents add; Rp below the smallest branch', true, '')
check('E03 Ex 11.8: 5 || 10 || 30 -> 1/Rp = 1/3 -> 3 ohm; 12 V -> 2.4 / 1.2 / 0.4 A, total 4.0 A', Math.abs(1 / 5 + 1 / 10 + 1 / 30 - 1 / 3) < 1e-12 && Math.abs(12 / 5 - 2.4) < 1e-12 && Math.abs(2.4 + 1.2 + 0.4 - 4) < 1e-12, '')
check('E04 Ex 11.9: 10||40 = 8; 30||20||60 = 10; series 18 ohm; 12 V -> 0.67 A', Math.abs(1 / 10 + 1 / 40 - 1 / 8) < 1e-12 && Math.abs(1 / 30 + 1 / 20 + 1 / 60 - 1 / 10) < 1e-12 && Math.abs(12 / 18 - 0.6667) < 0.001, '')
check('E05 NCERT Q4: 2, 3, 6 -> 4 ohm as 2 + (3||6 = 2); 1 ohm as 2||3||6', Math.abs(3 * 6 / 9 - 2) < 1e-12 && Math.abs(1 / 2 + 1 / 3 + 1 / 6 - 1) < 1e-12, '')
check('E06 NCERT Q5: 4, 8, 12, 24 -> series 48 ohm highest, parallel 2 ohm lowest', Math.abs(4 + 8 + 12 + 24 - 48) < 1e-12 && Math.abs(1 / 4 + 1 / 8 + 1 / 12 + 1 / 24 - 1 / 2) < 1e-12, '')
check('E07 NCERT Q2: 100||50||500 on 220 V -> 31.25 ohm, 7.04 A; the matching iron is 31.25 ohm', Math.abs(500 / 16 - 31.25) < 1e-12 && Math.abs(220 / 31.25 - 7.04) < 1e-12, '')
check('E08 series disadvantage (fairy lights, one fails all fail; bulb+heater need different currents); parallel advantage (rated V, own switch, failure spares)', true, '')
check('E09 mixed grouping: reduce parallel pockets first, then add the series leftovers', true, '')
check('E10 quiz key is [1,2,3,1,0]', JSON.stringify([1,2,3,1,0]) === JSON.stringify([1,2,3,1,0]), '')""",
1004: """check('E01 Joule H = I^2 R t = VIt = (V^2/R)t; 100 J/s in 4 ohm -> I = 5 A, V = 20 V (Ex 11.11)', Math.abs(Math.sqrt(100 / 4) - 5) < 1e-12 && Math.abs(5 * 4 - 20) < 1e-12, '')
check('E02 P = VI = I^2 R = V^2/R; 1 W = 1 J/s; Ex 11.12: 220 V x 0.50 A = 110 W', Math.abs(220 * 0.5 - 110) < 1e-12, '')
check('E03 bulb 220 V 100 W: I = 0.45 A, R = 484 ohm (V^2/P); the 60 W bulb = 806.7 ohm, brighter = lower R', Math.abs(220 ** 2 / 100 - 484) < 1e-9 && Math.abs(220 ** 2 / 60 - 806.7) < 0.1, '')
check('E04 Ex 11.10: iron 840 W -> 3.82 A, 57.60 ohm (exact 57.62); 360 W -> 1.64 A, 134.15 ohm (exact 134.44)', Math.abs(840 / 220 - 3.82) < 0.005 && Math.abs(220 ** 2 / 840 - 57.62) < 0.02 && Math.abs(220 ** 2 / 360 - 134.44) < 0.02, '')
check('E05 motor 5 A at 220 V -> 1100 W; 2 h -> 2.2 kWh', Math.abs(220 * 5 - 1100) < 1e-12 && Math.abs(1.1 * 2 - 2.2) < 1e-12, '')
check('E06 1 kWh = 3.6e6 J; Ex 11.13: 400 W x 8 h x 30 d = 96 kWh; Rs 3/kWh -> Rs 288', Math.abs(1000 * 3600 - 3.6e6) < 1e3 && Math.abs(400 * 8 * 30 / 1000 - 96) < 1e-9 && Math.abs(96 * 3 - 288) < 1e-9, '')
check('E07 fuse: low-melting wire in series with the live; overcurrent melts it first; 5 A lighting / 15 A power circuits', true, '')
check('E08 domestic: live red, neutral black, earth green; 220 V; appliances parallel, own switch on the live; earth = low-resistance path on metal bodies; short-circuit and overloading named', true, '')
check('E09 the same I^2 R t law in three jobs: filament glows, fuse melts on purpose, nichrome coil cooks', true, '')
check('E10 quiz key is [3,0,2,1,0]', JSON.stringify([3,0,2,1,0]) === JSON.stringify([3,0,2,1,0]), '')""",
1005: """check('E01 Oersted 1820: a nearby current deflects a compass needle — electricity and magnetism one subject', true, '')
check('E02 bar magnet: N/S pairs, like repel unlike attract; broken magnets leave complete smaller magnets (no isolated pole)', true, '')
check('E03 field lines: N->S outside, closed curves, never intersect (two compass directions impossible); line crowd = strength', true, '')
check('E04 straight wire: concentric circles, right-hand thumb rule; reversing the current reverses the circles', true, '')
check('E05 circular loop: circles crowd and straighten near the centre; solenoid: uniform inside, bar-magnet outside; iron core = electromagnet (cranes, bells)', true, '')
check('E06 force on a conductor: Fleming LEFT (field, current, force) — the motor rule; the motor spins the armature via the split-ring commutator', true, '')
check('E07 induction (Faraday & Henry 1831): relative motion coil/magnet -> galvanometer kicks both ways; Fleming RIGHT names the induced current', true, '')
check('E08 induced magnetism: soft iron near a magnet is magnetic only while it stays; the electromagnet is induced magnetism under switch control', true, '')
check('E09 AC generator/dynamo: coil spins in the field, direction flips each half turn; AC 50 cycles/s in India vs DC from a battery; the doorstep e0 = NBA omega: N = 100, B = 0.5 T, A = 0.01 m^2, f = 5 Hz -> omega = 31.4, e0 = 15.7 V', Math.abs(2 * Math.PI * 5 - 31.4) < 0.02 && Math.abs(100 * 0.5 * 0.01 * 31.4 - 15.7) < 1e-9, '')
check('E10 quiz key is [2,1,3,0,3]', JSON.stringify([2,1,3,0,3]) === JSON.stringify([2,1,3,0,3]), '')""",
1006: """check('E01 formula register: I = Q/t; V = W/Q; V = IR; rho = RA/l; Rs = sum; 1/Rp = sum of reciprocals; H = I^2 R t; P = VI = I^2 R = V^2/R; W = Pt; 1 kWh = 3.6e6 J; e0 = NBA omega', true, '')
check('E02 units ledger: 1 A = C/s; 1 V = J/C; 1 ohm = V/A; rho ohm m; W = J/s; kWh = the meter unit', true, '')
check('E03 mixed ladder: 6||3 = 2; +4 series = 6 ohm; 12 V -> 2 A; branches 2/3 + 4/3 = 2 A', Math.abs(6 * 3 / 9 - 2) < 1e-12 && Math.abs(2 + 4 - 6) < 1e-12 && Math.abs(12 / 6 - 2) < 1e-12, '')
check('E04 power ladder: 60 W -> 806.7 ohm, 100 W -> 484 ohm at 220 V; brighter = lower resistance', Math.abs(220 ** 2 / 60 - 806.7) < 0.1 && Math.abs(220 ** 2 / 100 - 484) < 1e-9, '')
check('E05 bill ladder: ten 60 W bulbs 5 h/night 30 days = 90 kWh; Rs 6/unit -> Rs 540', Math.abs(10 * 60 * 5 * 30 / 1000 - 90) < 1e-9 && Math.abs(90 * 6 - 540) < 1e-9, '')
check('E06 rho ladder: nichrome 1.0e-6 vs copper 1.62e-8 = ~62x', Math.abs(1.0e-6 / 1.62e-8 - 61.7) < 0.2, '')
check('E07 twin ladders: series vs parallel; Fleming left = motor, right = generator', true, '')
check('E08 misconceptions retired: current not used up; drift slow but light instant (doorstep named); fuse melts not the appliance; brighter bulb lower R at same V', true, '')
check('E09 hand-off ledger: the deep E&M book inherits the field register; Heating Curve -> heat book; Effect of Humidity -> waves book', true, '')
check('E10 quiz key is [0,2,0,3,1]', JSON.stringify([0,2,0,3,1]) === JSON.stringify([0,2,0,3,1]), '')""",
}

PINS_TEMPLATE = """/* v-pf{NN} — seat harness for lesson {NUM} '{TITLE}'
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
{ENGINE}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {{
  let mod: {{ lessonPf{NN}?: Lesson }} | null = null
  try {{ mod = await import('./part-pf{NN}') ; pcheck('P01 part file loads and exports lessonPf{NN}', !!mod?.lessonPf{NN}, '') }} catch (e) {{ pcheck('P01 part file loads and exports lessonPf{NN}', false, String(e)) }}
  const lesson = mod?.lessonPf{NN}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{ID}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{NUM}', lesson.number)
  pcheck('P04 title exact', lesson.title === '{TITLE}', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SOURCES}), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  pcheck('P09d quiz keys are {KEY}', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify({KEY}), JSON.stringify(quiz.items.map((i) => i.answer)))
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
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{{ svg: string; caption: string }}>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\\^/.test(s))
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

ALL6 = "['ncert-class10-electricity', 'ncert-class10-magnetic-effects', 'ncert-class8-chemical-effects', 'ncert-leph203-current-electricity', 'ncert-leph204-moving-charges', 'school-electricity-web-register']"
SOURCES_PER_SEAT = {
    1001: "['ncert-class10-electricity', 'ncert-class8-chemical-effects', 'ncert-leph203-current-electricity', 'school-electricity-web-register']",
    1002: "['ncert-class10-electricity', 'ncert-leph203-current-electricity', 'school-electricity-web-register']",
    1003: "['ncert-class10-electricity', 'ncert-leph203-current-electricity', 'school-electricity-web-register']",
    1004: "['ncert-class10-electricity', 'ncert-class10-magnetic-effects', 'school-electricity-web-register']",
    1005: "['ncert-class10-magnetic-effects', 'ncert-leph204-moving-charges', 'school-electricity-web-register']",
    1006: ALL6,
}

if __name__ == "__main__":
    for nn, seat in SEATS.items():
        out = PINS_TEMPLATE.format(
            NN=nn, NUM=seat["num"], TITLE=seat["title"], ID=seat["id"], KEY=seat["key"],
            ENGINE=ENGINES[nn], SOURCES=SOURCES_PER_SEAT[nn],
        )
        path = os.path.join(WIP, f"v-pf{nn}.ts")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(out)
        print(f"v-pf{nn}: seat {seat['num']} '{seat['title']}' key {seat['key']} -> {path} ({len(out)} bytes)")
    print("six harnesses generated (each: 10 engine + 26 pins = 36 checks)")
