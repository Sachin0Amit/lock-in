import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat201.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 2.1
 * "The Mean, Ungrouped and Grouped" (EXAM-GAP LANE RUN 2, agent stat201).
 *
 * DISCIPLINE: the engine wins over the spec. Every sum, mean, deviation
 * column, weighted contrast, shift law and exercise answer the prose prints
 * is recomputed here FIRST, against the ground truth of
 * pin_check_stat201.py (79/79 GREEN); where engine and prose disagree, the
 * prose is fixed to the engine's value and the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: D1 (sum 60,
 *     mean 6, the deviation multiset, the identity, the A = 5 craft), D2
 *     (n = 40, sum(fx) = 1230, mean 30.75, the d column, sum(fd) = 230, the
 *     u column, sum(fu) = 23, three-methods agreement, the grouped identity),
 *     D3 (843/10 = 84.3 vs the simple 85), the shift law (12 -> 15, and the
 *     doubling 24) on the pinned instance, the outlier-pull instance
 *     (7 -> 9), every exercise answer Ex1..Ex15, and the quiz-key self-check
 *     [3,1,4,0,2] with whole-book distinctness against ch.1's
 *     [[1,3,0,2,1],[2,0,3,1,3],[0,2,1,3,2]] and ch.2's siblings.
 *   PIN SECTION (P01...) — dynamically imports ./part-stat201 and audits the
 *     lesson object per spec: identity fields exact, word floor 6000, quiz
 *     key [3,1,4,0,2] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with steps-array solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 examples >= 4 steps,
 *     >= 2 derivations, and all hygiene scans (KaTeX escape law, SVG laws,
 *     palette law, heading law, no words field).
 */

/* ------------------------------------------------------------------ */
/* check harness (copied from v-stat102.ts)                            */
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

/* ================================================================== */
/* ENGINE SECTION 1 — D1, the ungrouped frame                          */
/* ================================================================== */
const D1 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
check('E01 D1 has n = 10 values', D1.length === 10, `n = ${D1.length}`)
const S1 = D1.reduce((s, x) => s + x, 0)
check('E02 D1 sum = 60', S1 === 60, `sum = ${S1}`)
check('E03 D1 mean = 60/10 = 6 exactly', close(S1 / 10, 6), f4(S1 / 10))
const DEV1 = D1.map((x) => x - 6)
check('E04 D1 deviations from 6 = [-3, -1, 1, -2, 0, -4, 3, 2, -1, 5]',
  eqArr(DEV1, [-3, -1, 1, -2, 0, -4, 3, 2, -1, 5]), DEV1.join(', '))
check('E05 D1 deviations sum to 0 (the identity, on the data)',
  DEV1.reduce((s, d) => s + d, 0) === 0, `sum = ${DEV1.reduce((s, d) => s + d, 0)}`)
check('E06 D1 deviation multiset sorted = [-4, -3, -2, -1, -1, 0, 1, 2, 3, 5]',
  eqArr([...DEV1].sort((a, b) => a - b), [-4, -3, -2, -1, -1, 0, 1, 2, 3, 5]), '')
{
  const A = 5
  const d5 = D1.map((x) => x - A)
  const sd = d5.reduce((s, d) => s + d, 0)
  check('E07 D1 assumed-mean craft, A = 5: d column sums to 10', sd === 10, `sum(d) = ${sd}`)
  check('E08 D1 mean = A + sum(d)/n = 5 + 10/10 = 6 (same answer)', close(A + sd / 10, 6), f4(A + sd / 10))
  const left = DEV1.filter((d) => d < 0).reduce((s, d) => s + d, 0)
  const right = DEV1.filter((d) => d > 0).reduce((s, d) => s + d, 0)
  check('E09 D1 balance arms: negative deviations sum to −11, positive to +11 (the see-saw balances)',
    left === -11 && right === 11 && left + right === 0, `left = ${left}, right = +${right}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — D2, the grouped frame (three methods agree)      */
/* ================================================================== */
const D2_CLASSES = ['0-10', '10-20', '20-30', '30-40', '40-50', '50-60']
const F2 = [4, 6, 10, 8, 7, 5]
const MID2 = [5, 15, 25, 35, 45, 55]
const N2 = F2.reduce((s, f) => s + f, 0)
check('E10 D2 frequencies sum to n = 40', N2 === 40, `n = ${N2}`)
check('E11 D2 class marks are the midpoints 5, 15, 25, 35, 45, 55 (each = (lo + hi)/2)',
  eqArr(MID2, D2_CLASSES.map((c) => c.split('-').map(Number)).map(([lo, hi]) => (lo! + hi!) / 2)), MID2.join(', '))
check('E12 D2 classes have equal width h = 10 (the step method\'s licence)',
  D2_CLASSES.every((c, i) => i === 0 || Number(c.split('-')[0]) - Number(D2_CLASSES[i - 1]!.split('-')[0]) === 10), '')
const SFX = F2.reduce((s, f, i) => s + f * MID2[i]!, 0)
check('E13 D2 sum(fx) = 1230', SFX === 1230, `sum = ${SFX}`)
check('E14 D2 direct mean = 1230/40 = 30.75 exactly', close(SFX / N2, 30.75), f4(SFX / N2))
{
  const A = 25
  const d = MID2.map((m) => m - A)
  const sfd = F2.reduce((s, f, i) => s + f * d[i]!, 0)
  check('E15 D2 d = x − 25 column = [-20, -10, 0, 10, 20, 30]', eqArr(d, [-20, -10, 0, 10, 20, 30]), d.join(', '))
  check('E16 D2 sum(fd) = 230', sfd === 230, `sum = ${sfd}`)
  check('E17 D2 assumed-mean mean = 25 + 230/40 = 30.75 (agrees with direct)', close(A + sfd / N2, 30.75), f4(A + sfd / N2))
  const h = 10
  const u = d.map((v) => v / h)
  const sfu = F2.reduce((s, f, i) => s + f * u[i]!, 0)
  check('E18 D2 u = (x − 25)/10 column = [-2, -1, 0, 1, 2, 3] (all integers — h = the class width)', eqArr(u, [-2, -1, 0, 1, 2, 3]), u.join(', '))
  check('E19 D2 sum(fu) = 23', sfu === 23, `sum = ${sfu}`)
  check('E20 D2 step-deviation mean = 25 + (23/40)·10 = 30.75 (agrees again)', close(A + (sfu / N2) * h, 30.75), f4(A + (sfu / N2) * h))
  check('E21 three-methods agreement: 1230/40 = 25 + 230/40 = 25 + (23/40)·10 (all exactly 30.75)',
    close(SFX / N2, 30.75) && close(A + sfd / N2, 30.75) && close(A + (sfu / N2) * h, 30.75), f4(SFX / N2))
  const gid = F2.reduce((s, f, i) => s + f * (MID2[i]! - 30.75), 0)
  check('E22 D2 grouped identity: sum f(x − 30.75) = 0 (tolerance 1e-9)', close(gid, 0, 1e-9), f4(gid))
  check('E23 the labour accounting: the direct method adds products up to 45·7 = 315 (scale 1230); the d column products top at 30·5 = 150 (scale 230); the u column products top at 3·5 = 15 (scale 23)',
    Math.max(...MID2.map((m, i) => m * F2[i]!)) === 315 && Math.max(...d.map((v, i) => v * F2[i]!)) === 150 && Math.max(...u.map((v, i) => v * F2[i]!)) === 15, 'max products 315 / 150 / 15')
}

/* ================================================================== */
/* ENGINE SECTION 3 — D3, the weighted frame                           */
/* ================================================================== */
{
  const W = [3, 4, 3]
  const G = [85, 78, 92]
  const sw = W.reduce((s, w) => s + w, 0)
  const swx = W.reduce((s, w, i) => s + w * G[i]!, 0)
  check('E24 D3 credits sum to 10', sw === 10, `sum(w) = ${sw}`)
  check('E25 D3 sum(wx) = 255 + 312 + 276 = 843', swx === 843, `sum = ${swx}`)
  check('E26 D3 weighted mean = 843/10 = 84.3 exactly', close(swx / sw, 84.3), f4(swx / sw))
  const simple = G.reduce((s, g) => s + g, 0) / 3
  check('E27 D3 simple mean = (85 + 78 + 92)/3 = 85 — the honest contrast 84.3 vs 85',
    close(simple, 85) && close(85 - swx / sw, 0.7), f4(simple))
  check('E28 the 4-credit 78 wins: weighted = (3·85 + 4·78 + 3·92)/10; the 78 term (312) is the largest single product',
    3 * 85 === 255 && 4 * 78 === 312 && 3 * 92 === 276 && 312 === Math.max(255, 312, 276), '')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the shift law and the outlier pull               */
/* ================================================================== */
{
  const X = [8, 10, 12, 14, 16]
  const m0 = X.reduce((s, x) => s + x, 0) / X.length
  check('E29 shift instance [8, 10, 12, 14, 16]: sum 60, mean 12', X.reduce((s, x) => s + x, 0) === 60 && close(m0, 12), f4(m0))
  const shifted = X.map((x) => x + 3)
  const m1 = shifted.reduce((s, x) => s + x, 0) / shifted.length
  check('E30 every value +3: sum 75, mean 15 (the mean shifts by exactly +3)',
    shifted.reduce((s, x) => s + x, 0) === 75 && close(m1, 15) && close(m1 - m0, 3), f4(m1))
  const doubled = X.map((x) => 2 * x)
  const m2 = doubled.reduce((s, x) => s + x, 0) / doubled.length
  check('E31 every value doubled: mean 24 = 2 × 12 (scaling law)', close(m2, 24) && close(m2, 2 * m0), f4(m2))
  const shifted2 = X.map((x) => x - 5)
  check('E32 the law cuts both ways: every value −5 moves the mean to 7',
    close(shifted2.reduce((s, x) => s + x, 0) / 5, 7), '')
}
{
  const base = [4, 6, 8, 7, 10]
  const m0 = base.reduce((s, x) => s + x, 0) / 5
  const pulled = [4, 6, 8, 7, 20]
  const m1 = pulled.reduce((s, x) => s + x, 0) / 5
  check('E33 outlier-pull instance [4, 6, 8, 7, 10]: mean 35/5 = 7', close(m0, 7), f4(m0))
  check('E34 replacing the 10 by an orange 20: mean 45/5 = 9 (pulled +2 = (20 − 10)/5)',
    close(m1, 9) && close(m1 - m0, (20 - 10) / 5), f4(m1))
}

/* ================================================================== */
/* ENGINE SECTION 5 — the exercise register, Ex1..Ex15 recomputed      */
/* ================================================================== */
{
  // Ex1 (L1)
  const e1 = [4, 8, 6, 10, 7]
  check('E35 Ex1 mean of [4, 8, 6, 10, 7] = 35/5 = 7', e1.reduce((s, x) => s + x, 0) === 35 && close(e1.reduce((s, x) => s + x, 0) / 5, 7), '')
  // Ex2 (L1)
  const e2 = Array.from({ length: 10 }, (_, i) => i + 1)
  check('E36 Ex2 mean of the first 10 natural numbers = 55/10 = 5.5', e2.reduce((s, x) => s + x, 0) === 55 && close(55 / 10, 5.5), '')
  // Ex3 (L2)
  const e3 = [12, 15, 18, 20, 25]
  const e3sum = e3.reduce((s, x) => s + x, 0)
  const e3d = e3.map((x) => x - 15)
  const e3sd = e3d.reduce((s, d) => s + d, 0)
  const e3dev = e3.map((x) => x - 18)
  check('E37 Ex3 sum 90, d = x − 15 = [-3, 0, 3, 5, 10], sum(d) = 15, mean = 15 + 15/5 = 18',
    e3sum === 90 && eqArr(e3d, [-3, 0, 3, 5, 10]) && e3sd === 15 && close(15 + e3sd / 5, 18), `d sums to ${e3sd}`)
  check('E38 Ex3 the identity witnesses the same 18: deviations from 18 sum to 0',
    eqArr(e3dev, [-6, -3, 0, 2, 7]) && e3dev.reduce((s, d) => s + d, 0) === 0, '')
  // Ex4 (L2)
  check('E39 Ex4 mean of [5, 7, x, 11, 10] is 8: required sum 40, known 33, x = 7',
    5 * 8 === 40 && 5 + 7 + 11 + 10 === 33 && 40 - 33 === 7, '')
  // Ex5 (L2) — the shift law instance pinned in E29-E31 (12 -> 15, doubled 24)
  check('E40 Ex5 the pinned instance: mean 12; +3 -> 15; doubled -> 24',
    close(12 + 3, 15) && close(12 * 2, 24) && close((60 + 5 * 3) / 5, 15) && close(120 / 5, 24), 'see E29/E30/E31')
  // Ex6 (L3) — the D2 step-deviation recompute (pinned in E15-E20)
  check('E41 Ex6 the u column re-verified: u = [-2, -1, 0, 1, 2, 3], sum(fu) = 23, mean = 25 + (23/40)·10 = 30.75',
    eqArr([-20 / 10, -10 / 10, 0 / 10, 10 / 10, 20 / 10, 30 / 10], [-2, -1, 0, 1, 2, 3]) && 4 * -2 + 6 * -1 + 10 * 0 + 8 * 1 + 7 * 2 + 5 * 3 === 23, '')
  // Ex7 (L3)
  check('E42 Ex7 weighted 30%/70% of 72 and 86: 0.3·72 + 0.7·86 = 21.6 + 60.2 = 81.8 (weights sum to 1)',
    close(0.3 * 72 + 0.7 * 86, 81.8) && close(0.3 + 0.7, 1), f4(0.3 * 72 + 0.7 * 86))
  // Ex8 (L3)
  const e8 = [-4, -1, 2, 6]
  const e8x = -e8.reduce((s, d) => s + d, 0)
  check('E43 Ex8 deviations [-4, -1, 2, 6, x]: known sum 3, so x = −3 and the five deviations balance',
    e8.reduce((s, d) => s + d, 0) === 3 && e8x === -3 && e8.reduce((s, d) => s + d, 0) + e8x === 0, `x = ${e8x}`)
  // Ex9 (L3)
  const e9f = [3, 5, 2]
  const e9m = [2, 7, 12]
  const e9fx = e9f.reduce((s, f, i) => s + f * e9m[i]!, 0)
  check('E44 Ex9 mini-table midpoints 2/7/12, sum(fx) = 6 + 35 + 24 = 65, mean 65/10 = 6.5',
    eqArr(e9m, [2, 7, 12]) && e9fx === 65 && close(e9fx / 10, 6.5), `sum(fx) = ${e9fx}`)
  // Ex10 (L4)
  check('E45 Ex10 nine observations mean 8: sum 72; ten observations mean 9: sum 90; the 10th = 90 − 72 = 18',
    9 * 8 === 72 && 10 * 9 === 90 && 90 - 72 === 18, '')
  // Ex11 (L4)
  check('E46 Ex11 weighted 80 (weight 2) and 90 (weight 3): (160 + 270)/5 = 430/5 = 86',
    2 * 80 === 160 && 3 * 90 === 270 && close(430 / 5, 86), '')
  // Ex12 (L4)
  check('E47 Ex12 twenty numbers mean 30: sum 600; replace 5 and 7 by 11 and 9: 600 − 12 + 20 = 608; new mean 608/20 = 30.4',
    20 * 30 === 600 && 600 - (5 + 7) + (11 + 9) === 608 && close(608 / 20, 30.4), f4(608 / 20))
  // Ex13 (L5)
  check('E48 Ex13 D3 as a combined mean: groups of sizes 3/4/3 with means 85/78/92 combine to 843/10 = 84.3, while the size-blind average of the means is 85',
    close((3 * 85 + 4 * 78 + 3 * 92) / 10, 84.3) && close((85 + 78 + 92) / 3, 85), '')
  // Ex14 (L5) — the open-class frame
  {
    const fOpen = [4, 5, 3] // below 20, 20-40, above 60
    const n = fOpen.reduce((s, f) => s + f, 0)
    const sum65 = 4 * 10 + 5 * 30 + 3 * 65 // assumed midpoints 10, 30, 65
    const sum70 = 4 * 10 + 5 * 30 + 3 * 70 // the "above 60" midpoint moved to 70
    check('E49 Ex14 open-class frame n = 12; midpoints 10/30/65 give sum 385, mean 385/12 ≈ 32.0833',
      n === 12 && sum65 === 385 && close(385 / 12, 32.0833333333, 1e-6), f4(385 / 12))
    check('E50 Ex14 moving the "above 60" midpoint from 65 to 70: sum 400, mean 400/12 ≈ 33.3333; the shift is f·5/n = 3·5/12 = 1.25 exactly',
      sum70 === 400 && close(400 / 12, 33.3333333333, 1e-6) && close(400 / 12 - 385 / 12, (3 * 5) / 12) && close(400 / 12 - 385 / 12, 1.25), f4(400 / 12 - 385 / 12))
  }
  // Ex15 (L6) — the balance proof + the mean-of-codes tie-back
  {
    const witness = D1.map((x) => x - S1 / 10)
    const witness2 = F2.map((f, i) => f * (MID2[i]! - SFX / N2)).reduce((s, v) => s + v, 0)
    check('E51 Ex15 the balance law witnesses: D1 sum(x − 6) = 0 and D2 sum f(x − 30.75) = 0',
      witness.reduce((s, d) => s + d, 0) === 0 && close(witness2, 0, 1e-9), '')
    const codesA = [1, 2, 2, 4, 3] // five colours coded one way
    const codesB = [4, 3, 3, 1, 2] // the same colours, coding reversed
    check('E52 Ex15 the mean-of-codes fraud: the same five colours coded two ways give means 2.4 and 2.6 — the "mean" is an artifact of the coding, not of the data',
      close(codesA.reduce((s, x) => s + x, 0) / 5, 2.4) && close(codesB.reduce((s, x) => s + x, 0) / 5, 2.6) && (2.4 as number) !== (2.6 as number), '')
  }
}

/* ================================================================== */
/* ENGINE SECTION 6 — the quiz key and whole-book distinctness          */
/* ================================================================== */
{
  const KEY = [3, 1, 4, 0, 2]
  check('E53 quiz key 2.1 pinned [3,1,4,0,2]', JSON.stringify(KEY) === JSON.stringify([3, 1, 4, 0, 2]), KEY.join(''))
  check('E54 every quiz index in range for 5-option items', KEY.every((i) => i >= 0 && i <= 4), '')
  const K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const K2 = [KEY, [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
  const all = [...K1, ...K2]
  check('E55 six quiz keys across the whole book', all.length === 6, '')
  let distinct = true
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (JSON.stringify(all[i]) === JSON.stringify(all[j])) distinct = false
  check('E56 the six keys are pairwise distinct (2.1 disjoint from ch.1 and from its ch.2 siblings)', distinct, '')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat201?: Lesson } | null = null
  try {
    mod = await import('./part-stat201')
    pcheck('P01 part file loads and exports lessonStat201', !!mod?.lessonStat201, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat201', false, String(e))
  }
  const lesson = mod?.lessonStat201
  if (!lesson) return

  // P02 — quiz keys [3,1,4,0,2], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [3,1,4,0,2]', JSON.stringify(keys) === JSON.stringify([3, 1, 4, 0, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 5 options', quizBlock.items.every((i) => i.options.length === 5), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['30.75', '230', '84.3', '15', '0']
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
    // the register: each pinned answer token appears somewhere in the exercises block
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', '7'], ['Ex2', '5.5'], ['Ex3', '18'], ['Ex4', '7'], ['Ex5', '15'],
      ['Ex6', '30.75'], ['Ex7', '81.8'], ['Ex8', '-3'], ['Ex9', '6.5'], ['Ex10', '18'],
      ['Ex11', '86'], ['Ex12', '30.4'], ['Ex13', '84.3'], ['Ex14', '1.25'], ['Ex15', '0'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the u ladder, the weighted bars, the balance fragment)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (see-saw, methods ladder, weighted bars, outlier strip)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['mean', 'deviation', 'assumed mean', 'step deviation', 'class mark', 'class interval', 'weighted mean', 'open-ended']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards (direct, assumed-mean, step-deviation, weighted)',
    formulas.length >= 3 && formulas.some((f) => /direct|ungrouped/i.test(f.name)) && formulas.some((f) => /assumed/i.test(f.name)) && formulas.some((f) => /step/i.test(f.name)) && formulas.some((f) => /weighted/i.test(f.name)),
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
  // P09i — LABEL CLEARANCE: every pair of label boxes in the same SVG stays disjoint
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
    const src = await Bun.file(new URL('./part-stat201.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-the-mean-ungrouped-and-grouped' && lesson.number === '2.1' && lesson.title === 'The Mean, Ungrouped and Grouped', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-populations-samples-data-types, fm-mean-median-and-mode]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-populations-samples-data-types', 'fm-mean-median-and-mode']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['arithmetic mean', 'deviation identity', 'assumed mean', 'step deviation', 'class mark', 'grouped frequency', 'weighted mean', 'open-ended']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc.split(' ')[0]!.toLowerCase())))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 2 derivation blocks (the deviation identity; the assumed-mean craft)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the D2 grouped table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const groupedTable = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/))
    return ['4', '6', '10', '8', '7', '5', '5', '15', '25', '35', '45', '55', '1230', '30.75'].every((v) => toks.has(v))
  })
  pcheck('P19 the D2 grouped table exists with the pinned census (f 4/6/10/8/7/5, marks 5..55, 1230, 30.75)',
    !!groupedTable && groupedTable.rows.length >= 6, groupedTable ? `${groupedTable.rows.length} rows` : 'missing')
  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['see-saw', 'ladder', 'weighted', 'outlier']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P24 every figure family named in the prose (see-saw, ladder, weighted, outlier)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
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
const e = report('stat201-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat201-pins', pins)
const fail = e.fail + p.fail
console.log(`stat201 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
