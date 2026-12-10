import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat304.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 3.4
 * "The Coefficient of Variation" (EXAM-GAP LANE RUN 10, agent stat304).
 *
 * DISCIPLINE: the engine wins over the spec. Every CV, sigma, mean and
 * verdict the prose prints is recomputed here FIRST, against the ground
 * truth of pin_check_stat301.py (202/202 GREEN); where engine and prose
 * disagree, the prose is fixed to the engine's value and the catch is
 * flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the A/B
 *     pair (same sigma 5*sqrt(2), CVs 10*sqrt(2) ~ 14.14% vs 12.5*sqrt(2)
 *     ~ 17.68%), the X/Y pair (same mean 55, sigma 10 vs 5*sqrt(2), CVs
 *     18.18% vs 100*sqrt(2)/11 ~ 12.86%), the Celsius/Fahrenheit zero-shift
 *     trap (20C/5C -> 25% vs 68F/9F -> 13.24%, SAME climate), the grouped
 *     CVs (G1: 5*sqrt(6)/35*100 ~ 34.99%; the ch.2 40-student table:
 *     sigma^2 = 224.4375 by BOTH routes, sigma ~ 14.9812, CV ~ 48.72%),
 *     the scale law (CV invariant under kx) and shift law (CV drifts under
 *     x + c), every exercise answer Ex1..Ex15, and the quiz-key self-check
 *     [4,3,1,0,2] with whole-book distinctness.
 *   PIN SECTION (P01...) — dynamically imports ./part-stat304 and audits the
 *     lesson object per spec: identity fields exact, word floor 6000, quiz
 *     key [4,3,1,0,2] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with steps-array solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 examples >= 4 steps,
 *     >= 2 derivations, callout tones definition+exam+warn+insight, and all
 *     hygiene scans (KaTeX escape law, SVG laws, palette law, no words field).
 */

/* ------------------------------------------------------------------ */
/* check harness (copied from v-stat201.ts)                            */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const eqArr = (a: number[], b: number[]): boolean => a.length === b.length && a.every((v, i) => v === b[i])
const meanOf = (xs: number[]): number => xs.reduce((s, x) => s + x, 0) / xs.length
const varOf = (xs: number[], m?: number): number => {
  const mm = m ?? meanOf(xs)
  return xs.reduce((s, x) => s + (x - mm) * (x - mm), 0) / xs.length
}
const cvOf = (xs: number[]): number => {
  const m = meanOf(xs)
  return (Math.sqrt(varOf(xs, m)) / m) * 100
}

/* ================================================================== */
/* ENGINE SECTION 1 — the A/B pair: same sigma, different mean         */
/* ================================================================== */
const PA = [40, 45, 50, 55, 60]
const PB = [30, 35, 40, 45, 50]
const mA = meanOf(PA)
const mB = meanOf(PB)
check('E01 A mean = 50 exactly', close(mA, 50), f4(mA))
check('E02 B mean = 40 exactly', close(mB, 40), f4(mB))
const vA = varOf(PA, mA)
const vB = varOf(PB, mB)
check('E03 A sigma^2 = 50 exactly', close(vA, 50), f4(vA))
check('E04 B sigma^2 = 50 exactly (SAME absolute spread)', close(vB, 50), f4(vB))
check('E05 sigma = 5*sqrt(2) (~7.0711) for BOTH', close(Math.sqrt(vA), 5 * Math.SQRT2) && close(Math.sqrt(vB), 5 * Math.SQRT2), f4(Math.sqrt(vA)))
check('E06 the deviation multiset A = [-10,-5,0,5,10]', eqArr(PA.map((x) => x - mA), [-10, -5, 0, 5, 10]), '')
check('E07 the deviation multiset B = [-10,-5,0,5,10] (identical shape)', eqArr(PB.map((x) => x - mB), [-10, -5, 0, 5, 10]), '')
const cvA = cvOf(PA)
const cvB = cvOf(PB)
check('E08 CV_A = 5*sqrt(2)/50 * 100 = 10*sqrt(2) (~14.1421%)', close(cvA, 14.1421356, 1e-6), f4(cvA))
check('E09 CV_B = 5*sqrt(2)/40 * 100 = 12.5*sqrt(2) (~17.6777%)', close(cvB, 17.6776695, 1e-6), f4(cvB))
check('E10 B is relatively wilder (17.68% > 14.14%) though sigma is identical', cvB > cvA, `${f4(cvB)} vs ${f4(cvA)}`)
check('E11 the CV ratio is the inverse mean ratio: CV_B/CV_A = 50/40 = 1.25', close(cvB / cvA, 1.25, 1e-9), f4(cvB / cvA))

/* ================================================================== */
/* ENGINE SECTION 2 — the X/Y pair: same mean, different sigma         */
/* ================================================================== */
const PX = [40, 60, 70, 50, 55]
const PY = [55, 45, 50, 60, 65]
const mX = meanOf(PX)
const mY = meanOf(PY)
check('E12 X mean = 55 exactly', close(mX, 55), f4(mX))
check('E13 Y mean = 55 exactly (SAME centre)', close(mY, 55), f4(mY))
const vX = varOf(PX, mX)
const vY = varOf(PY, mY)
check('E14 X sigma^2 = 100, sigma = 10', close(vX, 100) && close(Math.sqrt(vX), 10), f4(Math.sqrt(vX)))
check('E15 Y sigma^2 = 50, sigma = 5*sqrt(2) (~7.0711)', close(vY, 50) && close(Math.sqrt(vY), 5 * Math.SQRT2), f4(Math.sqrt(vY)))
const cvX = cvOf(PX)
const cvY = cvOf(PY)
check('E16 CV_X = 10/55 * 100 = 200/11 (~18.1818%)', close(cvX, 18.1818182, 1e-6), f4(cvX))
check('E17 CV_Y = 5*sqrt(2)/55 * 100 = 100*sqrt(2)/11 (~12.8565%)', close(cvY, 12.8564869, 1e-6), f4(cvY))
check('E18 Y is the more consistent (12.86% < 18.18%) at the SAME mean', cvY < cvX, `${f4(cvY)} vs ${f4(cvX)}`)
check('E19 at equal means the sigma comparison agrees: 7.0711 < 10', Math.sqrt(vY) < Math.sqrt(vX), '')

/* ================================================================== */
/* ENGINE SECTION 3 — the zero-shift trap (Celsius vs Fahrenheit)      */
/* ================================================================== */
check('E20 20 deg C = 68 deg F exactly: 32 + 1.8*20 = 68', close(32 + 1.8 * 20, 68), '')
check('E21 sigma 5 deg C = 9 deg F exactly (pure rescale of the SPREAD)', close(1.8 * 5, 9), '')
const cvC = (5 / 20) * 100
const cvF = (9 / 68) * 100
check('E22 CV in Celsius = 5/20 * 100 = 25% exactly', close(cvC, 25), f4(cvC))
check('E23 CV in Fahrenheit = 9/68 * 100 (~13.2353%)', close(cvF, 13.2352941, 1e-6), f4(cvF))
check('E24 SAME climate, CV collapsed 25% -> 13.24% because the ZERO moved', cvC > cvF, `${f4(cvC)} vs ${f4(cvF)}`)
check('E25 the collapse factor: CV_F/CV_C = (9/68)/(5/20) = 36/68 = 9/17 (~0.5294)', close(cvF / cvC, 9 / 17, 1e-12), f4(cvF / cvC))
check('E26 the sigma ratio alone is the honest 1.8: sigma_F/sigma_C = 9/5', close(9 / 5, 1.8), 'CV ignores this and adds the +32 shift into the denominator')

/* ================================================================== */
/* ENGINE SECTION 4 — the grouped CVs (G1 + the ch.2 40-student table) */
/* ================================================================== */
const G1_F = [6, 8, 10, 12, 4]
const G1_MID = [15, 25, 35, 45, 55]
const G1_N = G1_F.reduce((s, f) => s + f, 0)
const G1_SFX = G1_F.reduce((s, f, i) => s + f * G1_MID[i]!, 0)
check('E27 G1 n = 40, sum(fx) = 1400, mean = 35 exactly', G1_N === 40 && G1_SFX === 1400 && close(G1_SFX / G1_N, 35), f4(G1_SFX / G1_N))
const G1_SS = G1_F.reduce((s, f, i) => s + f * (G1_MID[i]! - 35) ** 2, 0)
check('E28 G1 sum(f(x-35)^2) = 6000 -> sigma^2 = 150', G1_SS === 6000 && close(G1_SS / G1_N, 150), f4(G1_SS / G1_N))
const G1_SIG = Math.sqrt(G1_SS / G1_N)
check('E29 G1 sigma = sqrt(150) = 5*sqrt(6) (~12.2474)', close(G1_SIG, 5 * Math.sqrt(6), 1e-12), f4(G1_SIG))
const CV_G1 = (G1_SIG / 35) * 100
check('E30 G1 CV = 5*sqrt(6)/35 * 100 (~34.9927%)', close(CV_G1, 34.9927, 1e-3), f4(CV_G1))
// the ch.2 40-student table (classes 0-60), reused
const FC = [4, 6, 10, 8, 7, 5]
const MIDC = [5, 15, 25, 35, 45, 55]
const CN = FC.reduce((s, f) => s + f, 0)
const CSFX = FC.reduce((s, f, i) => s + f * MIDC[i]!, 0)
check('E31 ch.2 table n = 40, sum(fx) = 1230, mean = 30.75', CN === 40 && CSFX === 1230 && close(CSFX / CN, 30.75), f4(CSFX / CN))
const CMEAN = CSFX / CN
const CSS1 = FC.reduce((s, f, i) => s + f * (MIDC[i]! - CMEAN) ** 2, 0)
check('E32 route 1: sum(f(x-30.75)^2) = 8977.5 -> sigma^2 = 224.4375', close(CSS1, 8977.5, 1e-9) && close(CSS1 / CN, 224.4375, 1e-9), f4(CSS1))
const C_SIG = Math.sqrt(CSS1 / CN)
check('E33 sigma ~ 14.9812', close(C_SIG, 14.9812, 1e-3), f4(C_SIG))
{
  const A = 25
  const fd = FC.reduce((s, f, i) => s + f * (MIDC[i]! - A), 0)
  const fd2 = FC.reduce((s, f, i) => s + f * (MIDC[i]! - A) ** 2, 0)
  check('E34 route 2 (assumed mean 25): sum(fd) = 230, sum(f(x-25)^2) = 10300', fd === 230 && fd2 === 10300, `sum(fd) = ${fd}, sum(fd^2) = ${fd2}`)
  const s2r2 = fd2 / CN - (fd / CN) ** 2
  check('E35 route 2 lands on the same sigma^2: 257.5 - 33.0625 = 224.4375 (routes agree)', close(s2r2, 224.4375, 1e-9), f4(s2r2))
}
const CV_C2 = (C_SIG / CMEAN) * 100
check('E36 the ch.2 group CV ~ 48.7195%', close(CV_C2, 48.719474, 1e-6), f4(CV_C2))
check('E37 the verdict: the ch.2 group is relatively more spread (48.72% > 34.99%)', CV_C2 > CV_G1, `${f4(CV_C2)} vs ${f4(CV_G1)}`)

/* ================================================================== */
/* ENGINE SECTION 5 — the scale law and the shift law of CV            */
/* ================================================================== */
const PA2 = PA.map((x) => 2 * x)
const PA10 = PA.map((x) => x + 10)
check('E38 scale law: 2A has mean 100, sigma^2 = 200, sigma = 10*sqrt(2)',
  close(meanOf(PA2), 100) && close(varOf(PA2), 200) && close(Math.sqrt(varOf(PA2)), 10 * Math.SQRT2), f4(Math.sqrt(varOf(PA2))))
check('E39 scale law: CV(2A) = CV(A) = 14.1421% EXACTLY (CV is scale-invariant)', close(cvOf(PA2), cvA, 1e-9), f4(cvOf(PA2)))
check('E40 shift law: A+10 keeps sigma = 5*sqrt(2) but moves the mean to 60',
  close(meanOf(PA10), 60) && close(varOf(PA10), 50), f4(meanOf(PA10)))
check('E41 shift law: CV(A+10) = 5*sqrt(2)/60 * 100 (~11.7851%) — the CV DRIFTS under shifts', close(cvOf(PA10), 11.7851130, 1e-6), f4(cvOf(PA10)))

/* ================================================================== */
/* ENGINE SECTION 6 — every exercise answer Ex1..Ex15                  */
/* ================================================================== */
// Ex1 — CV of [10, 20, 30, 40, 50]
{
  const d = [10, 20, 30, 40, 50]
  const m = meanOf(d)
  check('E42 Ex1: mean 30, sigma^2 200, sigma = 10*sqrt(2), CV ~ 47.1405%',
    close(m, 30) && close(varOf(d, m), 200) && close(cvOf(d), 47.1404521, 1e-6), f4(cvOf(d)))
}
// Ex2 — sigma 4 on mean 25 vs sigma 5 on mean 50
check('E43 Ex2: CVs 16% vs 10% — the first is relatively more variable', close((4 / 25) * 100, 16) && close((5 / 50) * 100, 10) && (4 / 25) * 100 > (5 / 50) * 100, '')
// Ex3 — mean 32, sigma 4
check('E44 Ex3: CV = 4/32 * 100 = 12.5% exactly', close((4 / 32) * 100, 12.5), '')
// Ex4 — P (45, 9) vs Q (30, 7.5)
check('E45 Ex4: CV_P = 20%, CV_Q = 25% — P is the more consistent', close((9 / 45) * 100, 20) && close((7.5 / 30) * 100, 25) && (9 / 45) * 100 < (7.5 / 30) * 100, '')
// Ex5 — CV 25%, mean 80 -> sigma
check('E46 Ex5: sigma = 25% * 80 = 20', close(0.25 * 80, 20), '')
// Ex6 — the pinned A pair
check('E47 Ex6: A gives sigma^2 50, sigma 5*sqrt(2), CV ~ 14.1421% (E05/E08 recomputed)', close(cvA, 14.1421356, 1e-6), '')
// Ex7 — the pinned X/Y pair
check('E48 Ex7: X ~ 18.1818%, Y ~ 12.8565% — Y more consistent (E16-E18 recomputed)', cvY < cvX, '')
// Ex8 — same sigma 9, means 36 and 72
check('E49 Ex8: CVs 9/36 = 25% and 9/72 = 12.5% — the higher level halves the relative spread',
  close((9 / 36) * 100, 25) && close((9 / 72) * 100, 12.5), '')
// Ex9 — the shift witness [12,15,18] -> +30
{
  const d = [12, 15, 18]
  check('E49b Ex9 setup: [12,15,18] mean 15, sigma^2 = 6, sigma = sqrt(6) (~2.4495), CV ~ 16.3299%',
    close(meanOf(d), 15) && close(varOf(d), 6) && close(cvOf(d), 16.3299316, 1e-6), f4(cvOf(d)))
  const d2 = d.map((x) => x + 30)
  check('E50 Ex9: after +30 the sigma is STILL sqrt(6) but CV ~ 5.4433% (exactly CV/3: the mean tripled, the zero moved)',
    close(Math.sqrt(varOf(d2)), Math.sqrt(6)) && close(cvOf(d2), 5.4433105, 1e-6) && close(cvOf(d) / cvOf(d2), 3, 1e-9), f4(cvOf(d2)))
}
// Ex10 — a colder city: 10 deg C / 4 deg C vs 50 deg F / 7.2 deg F
check('E51 Ex10: CV_C = 40%; CV_F = 7.2/50 * 100 = 14.4% (1.8*10 = 18? no: 10 deg C = 50 deg F exactly)',
  close(32 + 1.8 * 10, 50) && close((4 / 10) * 100, 40) && close((7.2 / 50) * 100, 14.4), '')
// Ex11 — the pinned G1
check('E52 Ex11: G1 CV ~ 34.9927% (E30 recomputed)', close(CV_G1, 34.9927, 1e-3), '')
// Ex12 — the pinned ch.2 table
check('E53 Ex12: ch.2 table CV ~ 48.7195% with sigma^2 = 224.4375 by both routes (E32-E36 recomputed)', close(CV_C2, 48.719474, 1e-6), '')
// Ex13 — batsmen: A (45, 9) vs B (60, 10.5)
check('E54 Ex13: CV_A = 20%, CV_B = 17.5% — B more consistent DESPITE the larger sigma 10.5 > 9',
  close((9 / 45) * 100, 20) && close((10.5 / 60) * 100, 17.5) && (10.5 / 60) * 100 < (9 / 45) * 100 && 10.5 > 9, '')
// Ex14 — the zero-shift proof instance (the pinned trap, E22-E24 recomputed)
check('E55 Ex14: 25% vs ~13.2353% — the CV is honest only on ratio scales', close(cvC, 25) && close(cvF, 13.2352941, 1e-6), '')
// Ex15 — the scale law on A (E39 recomputed)
check('E56 Ex15: CV(2A) = CV(A) = 14.1421% unchanged', close(cvOf(PA2), cvA, 1e-9), '')

/* ================================================================== */
/* ENGINE SECTION 7 — the quiz-key self-check                          */
/* ================================================================== */
const K = [4, 3, 1, 0, 2]
check('E57 quiz key = [4,3,1,0,2], 5 indices in 0..4, a permutation', K.length === 5 && [...K].sort().join(',') === '0,1,2,3,4', K.join(','))
const K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
const K2 = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
const K3SIB = [[3, 2, 0, 4, 1], [4, 2, 3, 1, 0], [4, 3, 0, 1, 2]]
check('E58 the key is distinct from every banked ch.1 / ch.2 key and its ch.3 siblings',
  ![...K1, ...K2, ...K3SIB].some((k) => k.join(',') === K.join(',')), K.join(','))
check('E59 the key is library-fresh vs the exam-gap pool',
  ![[0, 2, 4, 1, 3], [3, 4, 0, 1, 2], [4, 3, 2, 0, 1], [4, 1, 3, 2, 0], [2, 4, 0, 1, 3], [1, 0, 3, 4, 2]].some((k) => k.join(',') === K.join(',')), '')

/* ================================================================== */
/* PIN SECTION — audit the part file                                   */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat304?: Lesson } | undefined
  try {
    mod = await import('./part-stat304')
    pcheck('P01 part file loads and exports lessonStat304', !!mod?.lessonStat304, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat304', false, String(e))
  }
  const lesson = mod?.lessonStat304
  if (!lesson) return

  // P02 — quiz keys [4,3,1,0,2], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,3,1,0,2]', JSON.stringify(keys) === JSON.stringify([4, 3, 1, 0, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 5 options', quizBlock.items.every((i) => i.options.length === 5), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['20%', '12.86', 'true zero', '34.99', 'unchanged']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: 15 questions, census L1..L6 = 2/3/3/3/2/2, steps-array solutions
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const byLevel = new Map<string, number>()
    for (const s of exBlock.sets) byLevel.set(s.level, (byLevel.get(s.level) ?? 0) + s.questions.length)
    const censusOk = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => byLevel.get(L) === { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }[L])
    pcheck('P03a exercise census L1..L6 = 2/3/3/3/2/2 (15 questions)', censusOk, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((L) => `${L}:${byLevel.get(L) ?? 0}`).join(' '))
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a steps-array solution (>= 3 moves) and a non-empty answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++
      else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', '47.14'], ['Ex2', '16'], ['Ex3', '12.5'], ['Ex4', '20'], ['Ex5', '80'],
      ['Ex6', '14.14'], ['Ex7', '12.86'], ['Ex8', '25'], ['Ex9', '5.44'], ['Ex10', '14.4'],
      ['Ex11', '34.99'], ['Ex12', '48.72'], ['Ex13', '17.5'], ['Ex14', '13.24'], ['Ex15', '14.14'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the face-off fragment, the band fragment, the CV bars)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (two rulers, face-off, thermometers, CV bars)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['coefficient of variation', 'relative spread', 'consisten', 'ratio scale', 'zero-shift', 'more consistent', 'grouped coefficient', 'standard deviation']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards (definition, consistency verdict, scale law, grouped CV)',
    formulas.length >= 3 && formulas.some((f) => /coefficient of variation|cv/i.test(f.name)) && formulas.some((f) => /consisten|verdict/i.test(f.name)) && formulas.some((f) => /scale/i.test(f.name)) && formulas.some((f) => /grouped/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 8000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — SVG laws
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >= 7 SVGs collected (>= 4 body + >= 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 or en dash only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (no retired muted hexes, no blue/indigo)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) {
      clipFails.push('no viewBox')
      continue
    }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) {
        clipFails.push(`unparsed text "${t.slice(0, 20)}"`)
        continue
      }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  const collisionFails: string[] = []
  for (const s of svgs) {
    const labels = [...s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => {
      const attrs = m[1]!
      const t = m[2]!
      const x = parseFloat(/x="([0-9.]+)"/.exec(attrs)![1]!)
      const y = parseFloat(/y="([0-9.]+)"/.exec(attrs)![1]!)
      const fs = parseFloat(/font-size="([0-9.]+)"/.exec(attrs)![1]!)
      const anch = /text-anchor="(start|middle|end)"/.exec(attrs)?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      return { l, r, top: y - fs, bot: y + fs * 0.25, t }
    })
    for (let i = 0; i < labels.length; i++) for (let k = i + 1; k < labels.length; k++) {
      const a = labels[i]!, b = labels[k]!
      const hit = a.l - 2 < b.r + 2 && b.l - 2 < a.r + 2 && a.top - 2 < b.bot + 2 && b.top - 2 < a.bot + 2
      if (hit) collisionFails.push(`"${a.t.slice(0, 18)}" × "${b.t.slice(0, 18)}"`)
    }
  }
  pcheck('P09i label clearance: no two SVG label boxes collide', collisionFails.length === 0, collisionFails.slice(0, 6).join(' ; '))

  // P10 — math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') {
      const c = b as { title: string; text: string }
      collect(c.title)
      collect(c.text)
    }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) {
      collect(it.q)
      it.options.forEach(collect)
      collect(it.explain)
    }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) {
      collect(t.term)
      collect(t.def)
    }
    if (b.kind === 'derivation') {
      const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }
      collect(d.title)
      collect(d.statement)
      collect(d.result)
      for (const s of d.steps) {
        collect(s.label)
        collect(s.explanation)
      }
    }
    if (b.kind === 'example') {
      const e = b as { title: string; steps: string[] }
      collect(e.title)
      e.steps.forEach(collect)
    }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) {
      collect(q.q)
      q.solution.forEach(collect)
      collect(q.answer ?? '')
    }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') {
      const t = b as { head: string[]; rows: string[][]; caption?: string }
      if (t.caption) collect(t.caption)
      t.head.forEach(collect)
      t.rows.flat().forEach(collect)
    }
    if (b.kind === 'formula') {
      const fo = b as { name: string; note?: string }
      collect(fo.name)
      if (fo.note) collect(fo.note)
    }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P10e — THE KATEX ESCAPE LAW on the part SOURCE
  try {
    const src = await Bun.file(new URL('./part-stat304.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-the-coefficient-of-variation' && lesson.number === '3.4' && lesson.title === 'The Coefficient of Variation', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-variance-and-standard-deviation-derived, stat-the-mean-ungrouped-and-grouped]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-variance-and-standard-deviation-derived', 'stat-the-mean-ungrouped-and-grouped']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned seven), objectives 4-6
  const pinnedConcepts = ['coefficient', 'relative', 'consisten', 'unit-free', 'zero', 'grouped', 'verdict']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc)))
  pcheck('P14 concepts 5-8 covering the pinned seven + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 2 derivation blocks (the scale law; the shift law / zero-shift)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — callout tone census: definition + exam + warn + insight
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P18 callout tones definition + exam + warn + insight all present', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // P19 — the ch.2 grouped table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const groupedTable = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/))
    return ['4', '6', '10', '8', '7', '5', '5', '15', '25', '35', '45', '55', '1230', '30.75', '8977.5', '224.4375'].every((v) => toks.has(v))
  })
  pcheck('P19 the ch.2 grouped table exists with the pinned census (f 4/6/10/8/7/5, marks 5..55, 1230, 30.75, 8977.5, 224.4375)',
    !!groupedTable && groupedTable.rows.length >= 6, groupedTable ? `${groupedTable.rows.length} rows` : 'missing')
  // P20 — the pinned CV values appear in the body prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout', 'heading', 'example'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const cvTokens = ['14.14', '17.68', '18.18', '12.86', '13.24', '34.99', '48.72', '224.4375']
  const missingCv = cvTokens.filter((t) => !proseAll.includes(t))
  pcheck('P20 every pinned CV token (14.14, 17.68, 18.18, 12.86, 13.24, 34.99, 48.72, 224.4375) appears in the prose', missingCv.length === 0, `missing: ${missingCv.join(', ')}`)
  // P21 — every figure family is referenced in the prose
  const fams = ['two-ruler', 'face-off', 'thermometer', 'bars']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P21 every figure family named in the prose (two-ruler, face-off, thermometer, bars)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('stat304-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat304-pins', pins)
const fail = e.fail + p.fail
console.log(`stat304 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
