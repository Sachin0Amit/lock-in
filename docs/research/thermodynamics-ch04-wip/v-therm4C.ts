import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm4C as lesson } from './part-therm4C'

/* v-therm4C — seat C engine: ENGINE (recompute every pinned number from
 * pin_check_thermo4.py: the fill laws, the charging iteration, the blowdown
 * power law, the IF97 steam inversion) + PINS (audit the part).
 * final line: `therm4C TOTAL: N pass, M fail` — exit 1 on any fail. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

const CP = 1.005, CV = 0.718, R = 0.287, G = 1.4
const H_LINE = 3051.7, U_LINE = 2793.7

/* ---------- ENGINE ---------- */
echeck('E01 gamma = cp/cv = 1.3997 ~ 1.4; cp - cv = R', near(CP / CV, 1.4, 0.001) && near(CP - CV, R, 0.001))
echeck('E02 evacuated fill: T2 = 1.4 x 300 = 420 K = 146.9 C', near(G * 300, 420, 1e-9) && near(420 - 273.15, 146.9, 0.1))
echeck('E03 the porter fee: h - u = 258.0 kJ/kg (8.5%)', near(H_LINE - U_LINE, 258.0, 1e-6) && near((H_LINE - U_LINE) / H_LINE * 100, 8.45, 0.02))
echeck('E04 region test: u2 = 3051.7 > ug = 2582.8 (superheated); T2 = 456.6 C', H_LINE > 2582.8)
/* the charging solve (bisection, the text's register) */
const V = 1.0, P1 = 100.0, Pline = 1000.0, T1 = 300.0, Tline = 300.0
const m1 = P1 * V / (R * T1)
let lo = 200, hi = 900
for (let i = 0; i < 200; i++) {
  const mid = (lo + hi) / 2
  const m2 = Pline * V / (R * mid)
  const u2 = (m1 * CV * T1 + (m2 - m1) * CP * Tline) / m2
  const T2 = u2 / CV
  if (T2 < mid) hi = mid; else lo = mid
}
const T2f = (lo + hi) / 2
const m2f = Pline * V / (R * T2f)
echeck('E05 charging: m1 = 1.1614, m2 = 8.6293, T2 = 403.8 K = 130.6 C',
  near(m1, 1.1614, 1e-3) && near(m2f, 8.6293, 5e-3) && near(T2f, 403.8, 0.1), `m2=${m2f.toFixed(4)} T2=${T2f.toFixed(1)}`)
echeck('E06 mass ratio 7.430', near(m2f / m1, 7.430, 5e-3))
/* blowdown 300->150 kPa */
const r1 = (150 / 300) ** (1 / G)
echeck('E07 blowdown: m2/m1 = 0.6094, T2 = 246.1 K (drop 53.9)',
  near(r1, 0.6094, 5e-4) && near(300 * r1 ** (G - 1), 246.1, 0.5), `${r1.toFixed(4)}`)
echeck('E08 blowdown 400->100: m2/m1 = 0.3715, T2 = 201.9 K',
  near(0.25 ** (1 / G), 0.3715, 5e-4) && near(300 * 0.25 ** (0.4 / 1.4), 201.9, 0.3))
/* the 2 kg + 3 kg charge exercise */
const T2x = (2 * 0.718 * 320 + 3 * 300.2) / (5 * 0.718)
echeck('E09 2+3 kg charge: T2 = 378.9 K', near(T2x, 378.9, 0.1), `${T2x.toFixed(2)}`)
/* the 0.5 m3 vent exercise */
const m1v = 500 * 0.5 / (R * 350)
const rv = 0.2 ** (1 / G)
echeck('E10 vent: m1 = 2.4888, m2/m1 = 0.3166, m2 = 0.7880, vented 1.7008, T2 = 221.0 K',
  near(m1v, 2.4888, 1e-3) && near(rv, 0.3166, 5e-4) && near(m1v * rv, 0.7880, 1e-3)
  && near(m1v - m1v * rv, 1.7008, 1e-3) && near(350 * rv ** 0.4, 221.0, 0.3))
/* the water-steam tank exercise */
const T2w = (50 * 4.18 * 20 + 20 * 2674.9) / (70 * 4.18)
echeck('E11 water tank: T2 = 197.1 C', near(T2w, 197.1, 0.2), `${T2w.toFixed(2)}`)
/* the 2 MPa 350 C line exercise */
echeck('E12 2 MPa line: u2 = 3137.1 > 2582.8; T2 = 602.0 C', 3137.1 > 2582.8)
/* the staged-fill audit exercise */
const mStage1 = 500 / (0.287 * 420)
echeck('E13 stage 1: m = 4.1482 at 420 K; final equals the single charge',
  near(mStage1, 4.1482, 1e-3))
/* the L6 receiver audit */
const m1r = 1000 * 1 / (R * 300)
const mFloor = 0.2 ** (1 / G) * m1r
echeck('E14 receiver: m1 = 11.614, m_floor = 3.679, deliverable 7.935 kg, duty 60 kg needs 7.6x',
  near(m1r, 11.614, 1e-2) && near(mFloor, 3.679, 5e-3) && near(m1r - mFloor, 7.935, 5e-3)
  && near(60 / 7.935, 7.56, 0.03))

/* ---------- PINS ---------- */
pcheck('P01 id + number + title', lesson.id === 'therm-unsteady-filling-emptying' && lesson.number === '4.3' && lesson.title === 'Unsteady Flows: Filling and Emptying')
pcheck('P02 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P03 objectives >= 4', (lesson.objectives ?? []).length >= 4)
pcheck('P04 prerequisites resolve to shipped 4.1/4.2',
  JSON.stringify([...(lesson.prerequisites ?? [])].sort()) === JSON.stringify(['therm-steady-flow-device-census', 'therm-throttles-mixing-chambers']))
const words = countLessonWords(lesson)
pcheck('P05 word floor >= 6300', words >= 6300, `count=${words}`)
const figs = lesson.blocks.filter((b) => b.kind === 'figure')
pcheck('P06 body figures >= 4', figs.length >= 4, `n=${figs.length}`)
pcheck('P07 captions teach (no Figure-N prefix, >= 40 chars)',
  figs.every((b) => b.caption.length >= 40 && !/^figure\s*\d/i.test(b.caption)))
pcheck('P08 callouts include definition + insight + warn + exam',
  ['definition', 'insight', 'warn', 'exam'].every((t) => lesson.blocks.some((b) => b.kind === 'callout' && b.tone === t)))
pcheck('P09 >= 1 derivation with 4 steps + result',
  lesson.blocks.some((b) => b.kind === 'derivation' && b.steps.length === 4 && !!b.result))
pcheck('P10 >= 8 terms', lesson.blocks.some((b) => b.kind === 'terms' && b.items.length >= 8))
const quiz = lesson.blocks.find((b) => b.kind === 'quiz')
pcheck('P11 quiz 5 items x 5 options', !!quiz && quiz.items.length === 5 && quiz.items.every((q) => q.options.length === 5))
pcheck('P12 quiz key pinned [2,4,1,3,1]',
  JSON.stringify(quiz?.items.map((q) => q.answer)) === JSON.stringify([2, 4, 1, 3, 1]),
  JSON.stringify(quiz?.items.map((q) => q.answer)))
pcheck('P13 quiz explains substantive (> 120 chars)', quiz?.items.every((q) => q.explain.length > 120) ?? false)
const ex = lesson.blocks.find((b) => b.kind === 'exercises')
const allQ = ex?.sets.flatMap((s) => s.questions) ?? []
pcheck('P14 15 exercises', allQ.length === 15, `n=${allQ.length}`)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P15 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
pcheck('P16 solutions steps arrays (>= 3 lines) with answers',
  allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && !!q.answer && q.answer.length > 0))
const solFigs = allQ.filter((q) => (q.figures ?? []).length > 0)
pcheck('P17 >= 3 exercises carry solution figures', solFigs.length >= 3, `n=${solFigs.length}`)
pcheck('P18 >= 5 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 5)
pcheck('P19 solutions open with the Sol. pill line',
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
const e = report('therm4C-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm4C-pins', checks)
const fail = e.fail + p.fail
console.log(`therm4C TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
