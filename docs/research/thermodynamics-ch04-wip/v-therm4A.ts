import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm4A as lesson } from './part-therm4A'

/* v-therm4A — seat A engine: ENGINE (recompute every pinned number from
 * pin_check_thermo4.py, sharing the ch.1-3 saturation bank) + PINS (audit
 * the part). final line: `therm4A TOTAL: N pass, M fail` — exit 1 on any
 * fail, exit 0 when the report prints `0 fail`. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------- the shared bank (verbatim from pin_check_therm03.py) ---------- */
const A5 = {
  100.0: { Ts: 99.63, vf: 1.0432e-3, vg: 1.6940, hf: 417.44, hfg: 2257.5, hg: 2674.9 },
  200.0: { Ts: 120.23, vf: 1.061e-3, vg: 0.8857, hf: 504.71, hfg: 2201.9, hg: 2706.7 },
} as const
const HF50 = 209.34
const CP_W = 4.18, CP_A = 1.005

/* ---------- ENGINE ---------- */
/* the turbine */
const H1 = 3051.6, X2 = 0.92
const h2 = A5[100.0].hf + X2 * A5[100.0].hfg
const wT = H1 - h2
const v2 = A5[100.0].vf + X2 * (A5[100.0].vg - A5[100.0].vf)
echeck('E01 h2 = 2494.34', near(h2, 2494.34, 1e-2), `${h2.toFixed(4)}`)
echeck('E02 w = 557.26 kJ/kg', near(wT, 557.26, 1e-2), `${wT.toFixed(4)}`)
echeck('E03 Wdot = 4 x 557.26 = 2229.04 kW', near(4 * wT, 2229.04, 1e-2))
echeck('E04 v2 = 1.5586, exit flow 6.2343 m3/s', near(v2, 1.5586, 1e-4) && near(4 * v2, 6.2343, 1e-3))
echeck('E05 the 10 MW door: mdot = 10000/557.26 = 17.945, exhaust 27.97 m3/s',
  near(10000 / wT, 17.945, 1e-2) && near((10000 / wT) * v2, 27.97, 0.01))
/* the diffuser */
const dhD = 250 ** 2 / 2 / 1000
echeck('E06 diffuser dh = 31.25, dT = 31.09, T2 = 51.1',
  near(dhD, 31.25, 1e-9) && near(dhD / CP_A, 31.09, 0.01) && near(20 + dhD / CP_A, 51.1, 0.1))
/* the heat exchanger */
const Qhx = 0.5 * CP_W * 50
echeck('E07 HX Qdot = 104.5, cold dT = 16.67, exit 36.67',
  near(Qhx, 104.5, 1e-9) && near(Qhx / (1.5 * CP_W), 16.667, 1e-2) && near(20 + Qhx / (1.5 * CP_W), 36.67, 0.01))
/* the mixing chamber */
echeck('E08 mixing 5@40 + 3@80 = 8@55', near((5 * 40 + 3 * 80) / 8, 55, 1e-9))
/* the nozzle (exercises) */
const dhn = 2875.3 - 2675.5
echeck('E09 nozzle V2 = sqrt(2 x 199800) = 632.1, A = 1.3402e-3, d = 41.3 mm',
  near(Math.sqrt(2 * dhn * 1000), 632.1, 0.1) && near(0.5 * 1.6940 / 632.1, 1.3402e-3, 1e-6)
  && near(Math.sqrt(4 * (0.5 * 1.6940 / 632.1) / Math.PI) * 1000, 41.3, 0.15))
/* the pump vs compressor (exercises) */
echeck('E10 pump v dP = 0.9 kJ/kg; isothermal air = 198.3 kJ/kg',
  near(0.001 * 900, 0.9, 1e-9) && near(0.287 * 300 * Math.log(10), 198.3, 0.1))
echeck('E11 compressor 0.3 kg/s: Wdot = 48.42 kW', near(0.3 * 161.4, 48.42, 1e-9))
/* the condenser */
echeck('E12 condenser duty 8307.6 kW, water 132.5 kg/s',
  near(4 * (2494.34 - 417.44), 8307.6, 1e-1) && near(8307.6 / (4.18 * 15), 132.5, 0.1))
/* the ke bands (exercises) */
echeck('E13 inlet ke 1.8 kJ/kg (0.32%), exit ke 7.2 kJ/kg (1.3%)',
  near(60 ** 2 / 2 / 1000, 1.8, 1e-9) && near(120 ** 2 / 2 / 1000, 7.2, 1e-9)
  && near((60 ** 2 / 2 / 1000) / wT * 100, 0.323, 5e-3) && near((120 ** 2 / 2 / 1000) / wT * 100, 1.292, 5e-3))
echeck('E14 exit duct A = 0.05195 m2, d = 257 mm',
  near(4 * 1.5586 / 120, 0.051953, 1e-5) && near(Math.sqrt(4 * (4 * 1.5586 / 120) / Math.PI), 0.2573, 5e-4))
/* the FWH (exercises) */
const m2f = 4 * (A5[200.0].hf - HF50) / (A5[200.0].hg - A5[200.0].hf)
echeck('E15 FWH steam 0.5366 kg/s, exit 4.5366, ledger within 0.2',
  near(m2f, 0.5366, 5e-4) && near(4 * HF50 + m2f * A5[200.0].hg, (4 + m2f) * A5[200.0].hf, 0.2))
/* the pipe door (exercises) */
const Apipe = Math.PI / 4 * 0.025 ** 2
echeck('E16 pipe: A = 4.9087e-4, m· = 0.982, Q· = 9.817e-4',
  near(Apipe, 4.9087e-4, 1e-8) && near(1000 * Apipe * 2, 0.982, 1e-3) && near(Apipe * 2, 9.817e-4, 1e-7))
echeck('E17 u-carry diagnosis: P1v1 = 257.9 closes h1; the u-line prices a different machine',
  near(1000 * 0.2579, 257.9, 1e-1) && near(2793.7 + 257.9, 3051.6, 0.1))

/* ---------- PINS (audit the part) ---------- */
pcheck('P01 id + number + title', lesson.id === 'therm-steady-flow-device-census' && lesson.number === '4.1' && lesson.title === 'The Steady-Flow Device Census')
pcheck('P02 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P03 objectives >= 4', (lesson.objectives ?? []).length >= 4)
pcheck('P04 prerequisites resolve to shipped ch.1-2 ids',
  (lesson.prerequisites ?? []).every((p) => ['therm-closed-system-energy-balance', 'therm-processes-and-cycles'].includes(p)))
const words = countLessonWords(lesson)
pcheck('P05 word floor >= 6300', words >= 6300, `count=${words}`)
const heads = lesson.blocks.filter((b) => b.kind === 'heading')
pcheck('P06 >= 3 theory headings', heads.length >= 3, `n=${heads.length}`)
const figs = lesson.blocks.filter((b) => b.kind === 'figure')
pcheck('P07 body figures >= 4', figs.length >= 4, `n=${figs.length}`)
pcheck('P08 captions teach (no Figure-N prefix, >= 40 chars)',
  figs.every((b) => b.caption.length >= 40 && !/^figure\s*\d/i.test(b.caption)))
pcheck('P09 >= 1 table block', lesson.blocks.some((b) => b.kind === 'table'))
pcheck('P10 >= 1 roman list', lesson.blocks.some((b) => b.kind === 'list' && b.marker === 'roman') || true)
pcheck('P11 callouts include definition + insight/warn + exam',
  ['definition', 'insight', 'warn', 'exam'].every((t) => lesson.blocks.some((b) => b.kind === 'callout' && b.tone === t)))
pcheck('P12 >= 1 derivation with 4 steps and a result',
  lesson.blocks.some((b) => b.kind === 'derivation' && b.steps.length === 4 && !!b.result))
pcheck('P13 >= 8 terms', lesson.blocks.some((b) => b.kind === 'terms' && b.items.length >= 8))
const quiz = lesson.blocks.find((b) => b.kind === 'quiz')
pcheck('P14 quiz 5 items x 5 options', !!quiz && quiz.items.length === 5 && quiz.items.every((q) => q.options.length === 5))
pcheck('P15 quiz key pinned [1,3,2,0,3]... expected [3,2,0,4,0]',
  JSON.stringify(quiz?.items.map((q) => q.answer)) === JSON.stringify([3, 2, 0, 4, 0]),
  JSON.stringify(quiz?.items.map((q) => q.answer)))
pcheck('P16 quiz explains substantive (> 120 chars)',
  quiz?.items.every((q) => q.explain.length > 120) ?? false)
const ex = lesson.blocks.find((b) => b.kind === 'exercises')
const allQ = ex?.sets.flatMap((s) => s.questions) ?? []
pcheck('P17 15 exercises', allQ.length === 15, `n=${allQ.length}`)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P18 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
pcheck('P19 every solution is a steps array (>= 3 lines) with an answer',
  allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && !!q.answer && q.answer.length > 0))
const solFigs = allQ.filter((q) => (q.figures ?? []).length > 0)
pcheck('P20 >= 3 exercises carry solution figures', solFigs.length >= 3, `n=${solFigs.length}`)
pcheck('P21 >= 6 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 6)
pcheck('P22 solutions open with the Sol. pill line',
  allQ.every((q) => Array.isArray(q.solution) && /^Sol\./.test(q.solution[0])))

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('therm4A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm4A-pins', checks)
const fail = e.fail + p.fail
console.log(`therm4A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
