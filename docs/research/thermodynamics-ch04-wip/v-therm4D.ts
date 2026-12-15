import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm4D as lesson } from './part-therm4D'

/* v-therm4D — seat D engine: ENGINE (recompute every pinned number from
 * pin_check_thermo4.py: the single-stage register, the isothermal floor,
 * the two-stage optimum, the U-curve verdicts, the efficiency ladder, the
 * pump contrast) + PINS (audit the part).
 * final line: `therm4D TOTAL: N pass, M fail` — exit 1 on any fail. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

const CP = 1.005, R = 0.287, G = 1.4, A = (G - 1) / G

/* ---------- ENGINE ---------- */
echeck('E01 the exponent a = 2/7 = 0.285714', near(A, 2 / 7, 1e-6))
echeck('E02 single stage r = 8: T2s = 543.43 K', near(300 * 8 ** A, 543.43, 0.02), `${(300 * 8 ** A).toFixed(2)}`)
echeck('E03 w_s = 244.65 kJ/kg', near(CP * (300 * 8 ** A - 300), 244.65, 0.02))
echeck('E04 isothermal floor: 179.04', near(R * 300 * Math.log(8), 179.04, 0.02))
echeck('E05 the gap: 65.61 kJ/kg', near(CP * (300 * 8 ** A - 300) - R * 300 * Math.log(8), 65.61, 0.02))
echeck('E06 pi_opt = sqrt(80000) = 282.84 kPa', near(Math.sqrt(80000), 282.8427, 1e-3))
echeck('E07 stage ratio 2.8284^a = 1.3459; w_stage = 104.29', near(2.828427 ** A, 1.3459, 1e-4) && near(CP * 300 * (2.828427 ** A - 1), 104.29, 0.02))
echeck('E08 two-stage total 208.58; saving 36.07 = 14.74%',
  near(2 * CP * 300 * (8 ** (A / 2) - 1), 208.58, 0.02)
  && near(CP * (300 * 8 ** A - 300) - 2 * CP * 300 * (8 ** (A / 2) - 1), 36.07, 0.02)
  && near((36.07 / 244.65) * 100, 14.74, 0.02))
echeck('E09 stage exit 403.77 K; duty 104.29', near(300 * 2.828427 ** A, 403.77, 0.02) && near(CP * (300 * 2.828427 ** A - 300), 104.29, 0.02))
echeck('E10 uneven pi = 4: 212.56, worse by 3.98',
  near(CP * 300 * ((4 ** A - 1) + (2 ** A - 1)), 212.56, 0.02)
  && near(CP * 300 * ((4 ** A - 1) + (2 ** A - 1)) - 2 * CP * 300 * (8 ** (A / 2) - 1), 3.98, 0.02))
echeck('E11 eta ladder: w_a = 305.81, T2a = 604.29',
  near(244.65 / 0.8, 305.81, 0.02) && near(300 + (244.65 / 0.8) / CP, 604.29, 0.02))
echeck('E12 the pump: 0.9 kJ/kg at 900 kPa rise; 0.7 at 700; vs 179.04 and 198.3 at ln10',
  near(0.001 * 900, 0.9, 1e-9) && near(0.001 * 700, 0.7, 1e-9)
  && near(R * 300 * Math.log(10), 198.3, 0.1) && near(R * 300 * Math.log(10) / 0.9, 220.3, 0.3))
/* exercise engines */
echeck('E13 r = 4: T2 = 445.8 K', near(300 * 4 ** A, 445.8, 0.1))
echeck('E14 three-stage r = 27: per-stage 3, w_stage 111.17, total 333.52; single-stage 471.62',
  near(27 ** (1 / 3), 3, 1e-9) && near(3 ** A, 1.36874, 1e-4)
  && near(3 * CP * 300 * (3 ** A - 1), 333.52, 0.1)
  && near(CP * 300 * (27 ** A - 1), 471.62, 0.3)
  && near(CP * 300 * (27 ** A - 1) - 3 * CP * 300 * (3 ** A - 1), 138.10, 0.3))
echeck('E15 2 kg/s two-stage: shaft 417.16 kW, duty 208.58 kW',
  near(2 * 208.58, 417.16, 1e-9) && near(2 * 104.29, 208.58, 1e-9))
echeck('E16 actual two-stage: 260.72 total, saving 45.09 (14.74%)',
  near(2 * (104.29 / 0.8), 260.72, 0.02) && near(244.65 / 0.8 - 2 * (104.29 / 0.8), 45.09, 0.02)
  && near(((244.65 / 0.8 - 2 * (104.29 / 0.8)) / (244.65 / 0.8)) * 100, 14.74, 0.02))
echeck('E17 the L5 stage exit: 429.7 K, duty 130.36', near(300 + (104.29 / 0.8) / CP, 429.7, 0.1))

/* ---------- PINS ---------- */
pcheck('P01 id + number + title', lesson.id === 'therm-compressors-intercooling' && lesson.number === '4.4' && lesson.title === 'Compressors and Intercooling')
pcheck('P02 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P03 objectives >= 4', (lesson.objectives ?? []).length >= 4)
pcheck('P04 prerequisites resolve to shipped 4.1/4.3',
  JSON.stringify([...(lesson.prerequisites ?? [])].sort()) === JSON.stringify(['therm-steady-flow-device-census', 'therm-unsteady-filling-emptying']))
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
pcheck('P12 quiz key pinned [3,1,4,2,4]',
  JSON.stringify(quiz?.items.map((q) => q.answer)) === JSON.stringify([3, 1, 4, 2, 4]),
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
pcheck('P18 >= 6 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 6)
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
const e = report('therm4D-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm4D-pins', checks)
const fail = e.fail + p.fail
console.log(`therm4D TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
