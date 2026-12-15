import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm4B as lesson } from './part-therm4B'

/* v-therm4B — seat B engine: ENGINE (recompute every pinned number from
 * pin_check_thermo4.py: R-134a rows CoolProp-pinned, water rows the ch.1-3
 * classical bank, IF97 for the compressed-liquid carry) + PINS (audit the
 * part). final line: `therm4B TOTAL: N pass, M fail` — exit 1 on any fail. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------- the pinned rows ---------- */
const A5 = {
  100.0: { Ts: 99.63, hf: 417.44, hfg: 2257.5, hg: 2674.9 },
  200.0: { Ts: 120.23, hf: 504.71, hfg: 2201.9, hg: 2706.7 },
} as const
const HF50 = 209.34
const R134 = { hf8: 243.65, Tsat8: 31.33, hf2: 186.6, hg2: 392.62, Tsat2: -10.08, vg2: 0.3569 }

/* ---------- ENGINE ---------- */
/* the R-134a flash */
const xR = (R134.hf8 - R134.hf2) / (R134.hg2 - R134.hf2)
echeck('E01 R134a x = 0.2769', near(xR, 0.2769, 5e-4), `${xR.toFixed(4)}`)
echeck('E02 T drop 41.41 K', near(R134.Tsat8 - R134.Tsat2, 41.41, 1e-9))
echeck('E03 exit v ≈ x·vg = 0.0988', near(xR * R134.vg2, 0.0988, 1e-3))
/* the water flash */
const HIN_W = 589.13
const xW = (HIN_W - A5[200.0].hf) / A5[200.0].hfg
echeck('E04 water flash x = 0.03833, T drop 19.77', near(xW, 0.03833, 5e-5) && near(140 - A5[200.0].Ts, 19.77, 1e-9))
echeck('E05 the no-flash near-miss: h(1MPa,120C) ≈ 504.4 < 504.71', 504.4 < A5[200.0].hf)
/* mixing */
echeck('E06 mix 5@40 + 3@80 -> 8@55', near((5 * 40 + 3 * 80) / 8, 55, 1e-9))
echeck('E07 mix 6@30 + 2@90 -> 8@45', near((6 * 30 + 2 * 90) / 8, 45, 1e-9))
/* FWH */
const m2f = 4 * (A5[200.0].hf - HF50) / (A5[200.0].hg - A5[200.0].hf)
echeck('E08 FWH m2 = 0.5366; ledger 2289.97 vs 2289.83 (0.14 gap)',
  near(m2f, 0.5366, 5e-4) && near(4 * HF50 + m2f * A5[200.0].hg, (4 + m2f) * A5[200.0].hf, 0.2))
/* exercise engines */
const xCap = (255.5 - 165.44) / (382.6 - 165.44)
echeck('E09 capillary x = 0.4147', near(xCap, 0.4147, 5e-4), `${xCap.toFixed(4)}`)
const xFr = (249.78 - 175.24) / (387.32 - 175.24)
const capFr = 0.02 * (387.32 - 249.78)
echeck('E10 fridge x = 0.3515, capacity 2.751 kW', near(xFr, 0.3515, 5e-4) && near(capFr, 2.751, 1e-3))
const h3a = (0.4 * 300.2 + 0.1 * 607.0) / 0.5
const h3b = (0.4 * 300.2 + 0.2 * 607.0) / 0.6
echeck('E11 air mix T3 = 359.76 K; doubled 400.46 K', near(h3a / 1.005, 359.76, 0.02) && near(h3b / 1.005, 400.46, 0.02))
const m2h = 12 * (561.43 - 376.9) / (2724.9 - 561.43)
echeck('E12 300 kPa FWH: m2 = 1.0235, bleed frac 7.86% vs 11.83%',
  near(m2h, 1.0235, 5e-4) && near(m2h / (12 + m2h), 0.0786, 5e-4) && near(0.5366 / 4.5366, 0.1183, 5e-4))
const hLoss = 2875.3 - 2 / 0.5
echeck('E13 leaky throttle: h2 = 2871.3, still superheated at 100 kPa (> 2674.9)',
  near(hLoss, 2871.3, 1e-9) && hLoss > A5[100.0].hg)
echeck('E14 the strike honesty: 2 kW against 1438 kW carry = 0.14%',
  near(2 / (0.5 * 2875.3) * 100, 0.139, 0.005))
const m2closed = 4 * (504.71 - 209.34) / (2706.7 - 504.71)
echeck('E15 closed exchanger steam demand identical 0.5366', near(m2closed, m2f, 1e-12))
echeck('E16 the near-miss delta: 504.71 − 504.4 = 0.31 kJ/kg to the flash line',
  near(A5[200.0].hf - 504.4, 0.31, 1e-6))

/* ---------- PINS ---------- */
pcheck('P01 id + number + title', lesson.id === 'therm-throttles-mixing-chambers' && lesson.number === '4.2' && lesson.title === 'Throttles and Mixing Chambers')
pcheck('P02 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P03 objectives >= 4', (lesson.objectives ?? []).length >= 4)
pcheck('P04 prerequisite resolves to the shipped 4.1', (lesson.prerequisites ?? []).every((p) => p === 'therm-steady-flow-device-census'))
const words = countLessonWords(lesson)
pcheck('P05 word floor >= 6300', words >= 6300, `count=${words}`)
const figs = lesson.blocks.filter((b) => b.kind === 'figure')
pcheck('P06 body figures >= 4', figs.length >= 4, `n=${figs.length}`)
pcheck('P07 captions teach (no Figure-N prefix, >= 40 chars)',
  figs.every((b) => b.caption.length >= 40 && !/^figure\s*\d/i.test(b.caption)))
pcheck('P08 callouts include definition + insight + warn + exam',
  ['definition', 'insight', 'warn', 'exam'].every((t) => lesson.blocks.some((b) => b.kind === 'callout' && b.tone === t)))
pcheck('P09 >= 1 derivation with steps + result',
  lesson.blocks.some((b) => b.kind === 'derivation' && b.steps.length >= 3 && !!b.result))
pcheck('P10 >= 8 terms', lesson.blocks.some((b) => b.kind === 'terms' && b.items.length >= 8))
const quiz = lesson.blocks.find((b) => b.kind === 'quiz')
pcheck('P11 quiz 5 items x 5 options', !!quiz && quiz.items.length === 5 && quiz.items.every((q) => q.options.length === 5))
pcheck('P12 quiz key pinned [4,0,3,1,0]',
  JSON.stringify(quiz?.items.map((q) => q.answer)) === JSON.stringify([4, 0, 3, 1, 0]),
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
const e = report('therm4B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm4B-pins', checks)
const fail = e.fail + p.fail
console.log(`therm4B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
