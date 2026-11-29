import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat203.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 2.3
 * "The Empirical Relation and Combined Means" (EXAM-GAP LANE RUN 2, agent
 * stat203, seat 13).
 *
 * DISCIPLINE: the engine wins over the spec. Every measure, prediction,
 * merge, reverse solve and census the prose prints is recomputed here FIRST,
 * against the ground truth of pin_check_stat201.py (79/79 GREEN); where
 * engine and prose disagree, the prose is fixed to the engine's value and
 * the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the D6 trio
 *     (frequencies [5,7,10,11,7], n = 40, sum(fx) = 1480, mean 37, median 38,
 *     mode 42, the ordered ladder), E1 the empirical relation (witness 1 on
 *     D6: predicted 40 vs actual 42, error 2, relative 2/42; witness 2 on D4:
 *     predicted 45/11 exact vs actual 5, error 10/11, relative 2/11 — the
 *     approximation DEGRADES on the small sample), E2 the skew law (D4
 *     60/11 > 5; D5 6 > 5.5; D6 37 < 38 < 42), E3 the combined-mean algebra
 *     (totals 1860/1480, combined 66.8, the naive trap 68, the equal-size
 *     law 68, the reverse solves 74 and 62, the three-group merge 64 with
 *     the sum check 3200, the before/after merge 187/3), the unification
 *     84.3 from credits, every exercise answer Ex1..Ex15, the quiz-key
 *     self-check [2,0,1,4,3] AND the whole-book distinctness (ch.1's three
 *     keys + ch.2's two other keys hardcoded, pairwise distinct).
 *   PIN SECTION (P01...) — dynamically imports ./part-stat203 and audits the
 *     lesson object per spec: identity fields exact, word floor 6000, quiz
 *     key [2,0,1,4,3] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with steps-array solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 Illustrations with
 *     >= 4 steps, >= 2 derivations, the SVG laws (vivid palette, aria,
 *     plain text, U+2212 minus, label clearance, no viewBox clipping) plus
 *     the KaTeX escape law on the part source.
 *
 * Run: cd /home/z/my-project && bun run docs/research/stat-ch02-wip/v-stat203.ts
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
/* ENGINE SECTION 1 — the D6 trio and its ground (2.2's table)          */
/* ================================================================== */
const F6 = [5, 7, 10, 11, 7]
const CLS6 = ['10–20', '20–30', '30–40', '40–50', '50–60']
const MID6 = [15, 25, 35, 45, 55]
check('E01 D6 frequencies [5,7,10,11,7] sum to n = 40', F6.reduce((s, f) => s + f, 0) === 40, `n = ${F6.reduce((s, f) => s + f, 0)}`)
check('E02 D6 class marks = [15,25,35,45,55] (midpoints of the five classes)', eqArr(MID6, [15, 25, 35, 45, 55]) && MID6.every((m, i) => m === 10 + 10 * i + 5), MID6.join(', '))
const CUM6: number[] = []
{
  let run = 0
  for (const f of F6) {
    run += f
    CUM6.push(run)
  }
}
check('E03 D6 cumulative frequencies = [5,12,22,33,40]', eqArr(CUM6, [5, 12, 22, 33, 40]), `cf = [${CUM6.join(', ')}]`)
const SFX = F6.reduce((s, f, i) => s + f * MID6[i]!, 0)
check('E04 D6 sum(fx) = 75+175+350+495+385 = 1480', SFX === 1480, `sum(fx) = ${SFX}`)
const MEAN6 = SFX / 40
check('E05 D6 mean = 1480/40 = 37 exactly', close(MEAN6, 37), f4(MEAN6))
{
  const half = 40 / 2
  const idx = CUM6.findIndex((c) => half <= c)
  const L = 30, cfB = CUM6[idx! - 1]!, fm = F6[idx]!, h = 10
  const med = L + ((half - cfB) / fm) * h
  check('E06 D6 median = 30 + ((20 − 12)/10) × 10 = 38 exactly (median class 30–40, cf 12 < 20 ≤ 22)',
    idx === 2 && close(med, 38), `median class index ${idx}, median = ${f4(med)}`)
}
{
  const i1 = F6.indexOf(Math.max(...F6))
  const f1 = F6[i1]!, f0 = F6[i1 - 1]!, f2 = F6[i1 + 1]!
  const denom = 2 * f1 - f0 - f2
  const mode = 40 + ((f1 - f0) / denom) * 10
  check('E07 D6 mode = 40 + ((11 − 10)/(2·11 − 10 − 7)) × 10 = 40 + (1/5) × 10 = 42 exactly (modal class 40–50)',
    i1 === 3 && denom === 5 && close(mode, 42), `modal class index ${i1}, denom ${denom}, mode = ${f4(mode)}`)
}
check('E08 the D6 ladder orders mean 37 < median 38 < mode 42', MEAN6 < 38 && 38 < 42, '37 < 38 < 42')

/* ================================================================== */
/* ENGINE SECTION 2 — E1: the empirical relation, both witnesses        */
/* ================================================================== */
{
  const pred = 3 * 38 - 2 * 37
  const err = 42 - pred
  check('E09 E1 witness 1 (D6): predicted mode = 3(38) − 2(37) = 114 − 74 = 40', pred === 40, `predicted = ${pred}`)
  check('E10 witness 1 honest error: actual 42 − predicted 40 = 2, relative 2/42 = 1/21 ≈ 4.76% of the mode',
    err === 2 && close(2 / 42, 1 / 21, 1e-12) && close((2 / 42) * 100, 4.7619047619, 1e-6), `error ${err}, relative ${f4((err / 42) * 100)}%`)
}
const D4 = [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5]
const D4S = [...D4].sort((a, b) => a - b)
const D4_SUM = D4.reduce((s, v) => s + v, 0)
check('E11 the D4 frame: n = 11, sum 60, mean 60/11, median the 6th sorted value = 5',
  D4.length === 11 && D4_SUM === 60 && close(D4_SUM / 11, 60 / 11, 1e-12) && D4S[5] === 5, `sum = ${D4_SUM}, mean = ${f4(D4_SUM / 11)}`)
{
  const pred = 3 * 5 - (2 * 60) / 11
  check('E12 E1 witness 2 (D4): predicted mode = 3(5) − 2(60/11) = 15 − 120/11 = 45/11 exactly',
    close(pred, 45 / 11, 1e-12) && close(pred, 4.0909090909, 1e-9), `45/11 = ${f4(pred)}`)
  const err = 5 - pred
  check('E13 witness 2 honest error: actual 5 − 45/11 = 10/11 ≈ 0.909, relative (10/11)/5 = 2/11 ≈ 18.18%',
    close(err, 10 / 11, 1e-12) && close(err / 5, 2 / 11, 1e-12) && close((err / 5) * 100, 18.1818181818, 1e-6), `error ${f4(err)}, relative ${f4((err / 5) * 100)}%`)
  check('E14 the approximation DEGRADES on the small sample: relative error 2/11 > 1/21 (18.2% vs 4.8%)',
    2 / 11 > 1 / 21, `${f4((2 / 11) * 100)}% > ${f4((1 / 21) * 100)}%`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — E2: the skew-direction law                        */
/* ================================================================== */
const D5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 15]
const D5_SUM = D5.reduce((s, v) => s + v, 0)
const D5_MED = (D5[4]! + D5[5]!) / 2
check('E15 the D5 frame: n = 10, sum 60, mean 6.0, median (5 + 6)/2 = 5.5',
  D5.length === 10 && D5_SUM === 60 && close(D5_SUM / 10, 6) && close(D5_MED, 5.5), `mean ${f4(D5_SUM / 10)}, median ${D5_MED}`)
check('E16 E2 positive (right) skew: D4 mean 60/11 ≈ 5.4545 > median 5', 60 / 11 > 5, `60/11 = ${f4(60 / 11)}`)
check('E17 E2 positive (right) skew: D5 mean 6.0 > median 5.5 (the 15 pulls the tail right)', 6 > 5.5, '')
check('E18 E2 negative (left) skew: D6 ladder 37 < 38 < 42 — the mean chases the left tail',
  37 < 38 && 38 < 42, '37 < 38 < 42')
check('E19 the sign law: mean − median is + on D4 and D5 (right skew), − on D6 (left skew)',
  60 / 11 - 5 > 0 && 6 - 5.5 > 0 && 37 - 38 < 0, '+, +, −')

/* ================================================================== */
/* ENGINE SECTION 4 — E3: the combined-mean algebra                     */
/* ================================================================== */
const N1 = 30, N2 = 20, M1 = 62, M2 = 74
check('E20 the group totals: 30 × 62 = 1860 and 20 × 74 = 1480', N1 * M1 === 1860 && N2 * M2 === 1480, `1860, ${N2 * M2}`)
const TOT = N1 * M1 + N2 * M2
check('E21 the merged total = 1860 + 1480 = 3340', TOT === 3340, `total = ${TOT}`)
const COMB = TOT / (N1 + N2)
check('E22 the combined mean = 3340/50 = 66.8 exactly', close(COMB, 66.8), f4(COMB))
const NAIVE = (M1 + M2) / 2
check('E23 the naive trap: (62 + 74)/2 = 68, and the true 66.8 sits 1.2 below it (the larger, slower group weighs more)',
  close(NAIVE, 68) && close(68 - COMB, 1.2), `naive ${f4(NAIVE)}, gap ${f4(68 - COMB)}`)
{
  const n = 25
  const eqLaw = (n * M1 + n * M2) / (2 * n)
  check('E24 the equal-size law: (25·62 + 25·74)/50 = (3100 − 0 + 1850)/50 = 68 = the simple average — legal exactly when n1 = n2',
    close(eqLaw, 68) && close(eqLaw, NAIVE), `equal-size combined = ${f4(eqLaw)}`)
  check('E25 the equal-size algebra in general: (n·m1 + n·m2)/(2n) = (m1 + m2)/2 — verified at n = 7, m1 = 20, m2 = 30 → 25',
    close((7 * 20 + 7 * 30) / 14, 25), 'symbolic identity holds')
}
check('E26 the reverse problem: B = (3340 − 1860)/20 = 1480/20 = 74', close((3340 - 1860) / 20, 74), '')
check('E27 the reverse, other side: A = (3340 − 1480)/30 = 1860/30 = 62', close((3340 - 1480) / 30, 62), '')
{
  const ns = [10, 20, 20], ms = [50, 60, 75]
  const parts = ns.map((n, i) => n * ms[i]!)
  const ksum = parts.reduce((s, p) => s + p, 0)
  check('E28 the three-group extension: 10×50 + 20×60 + 20×75 = 500 + 1200 + 1500 = 3200 exactly',
    eqArr(parts, [500, 1200, 1500]) && ksum === 3200, `parts ${parts.join(', ')}, sum ${ksum}`)
  check('E29 the three-group combined mean = 3200/50 = 64 exactly', close(ksum / 50, 64), f4(ksum / 50))
}
{
  const newTot = 3340 + 10 * 40
  check('E30 the before/after merge: (3340 + 10 × 40)/60 = 3740/60 = 187/3 exactly ≈ 62.3333',
    newTot === 3740 && close(newTot / 60, 187 / 3, 1e-12) && close(187 * 20, 3740) && close(newTot / 60, 62.3333333333, 1e-9),
    `3740/60 = ${f4(newTot / 60)} = 187/3`)
}
{
  const w = [3, 4, 3], g = [85, 78, 92]
  const parts = w.map((x, i) => x * g[i]!)
  const wsum = parts.reduce((s, p) => s + p, 0)
  check('E31 the unification: credits (3,4,3) read as group sizes on grades (85,78,92) → (3·85 + 4·78 + 3·92)/10 = 843/10 = 84.3',
    eqArr(parts, [255, 312, 276]) && wsum === 843 && close(wsum / 10, 84.3), `843/10 = ${f4(wsum / 10)}`)
  check('E32 the weighted mean IS a combined mean: 84.3 ≠ the simple 85 (the 3-credit 78 weighs in)',
    close(84.3, wsum / 10) && close(wsum / 10, (255 + 312 + 276) / 10) && (84.3 as number) !== (85 as number), '')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the exercise register Ex1..Ex15                   */
/* ================================================================== */
check('E33 Ex1: mean 10, median 11 → predicted mode = 3(11) − 2(10) = 13', 3 * 11 - 2 * 10 === 13, '')
check('E34 Ex2: mean 12 > median 10 → positive (right) skew', 12 > 10, '')
check('E35 Ex3: the D6 ladder 37 < 38 < 42 → negative (left) skew, the mode the largest of the three', 37 < 38 && 38 < 42 && 42 === Math.max(37, 38, 42), '')
check('E36 Ex4: (10×20 + 10×30)/20 = (200 + 300)/20 = 25 = the simple average (equal sizes, legally)', (10 * 20 + 10 * 30) / 20 === 25 && (20 + 30) / 2 === 25, '')
check('E37 Ex5: (10×20 + 30×30)/40 = (200 + 900)/40 = 1100/40 = 27.5', (10 * 20 + 30 * 30) / 40 === 27.5, '')
{
  const naive = (55 + 85) / 2
  const truth = (40 * 55 + 10 * 85) / 50
  check('E38 Ex6: naive (55 + 85)/2 = 70 vs true (2200 + 850)/50 = 3050/50 = 61 — the fraud is 9 marks',
    close(naive, 70) && close(truth, 61) && close(naive - truth, 9), `naive ${naive}, true ${truth}, fraud ${naive - truth}`)
}
check('E39 Ex7 (exam-style): total 60 × 50 = 3000; A pays 30 × 54 = 1620; B = (3000 − 1620)/20 = 1380/20 = 69',
  60 * 50 === 3000 && 30 * 54 === 1620 && (3000 - 1620) / 20 === 69, '')
check('E40 Ex8: the empirical prediction on D6 = 40 vs actual 42, error 2', 3 * 38 - 2 * 37 === 40 && 42 - 40 === 2, '')
check('E41 Ex9: the equal-size instance (25·62 + 25·74)/50 = 68 = (62 + 74)/2', (25 * 62 + 25 * 74) / 50 === 68 && (62 + 74) / 2 === 68, '')
check('E42 Ex10: A = (3340 − 20 × 74)/30 = (3340 − 1480)/30 = 62', (3340 - 20 * 74) / 30 === 62, '')
check('E43 Ex11: the credit unification (3·85 + 4·78 + 3·92)/10 = 843/10 = 84.3', (3 * 85 + 4 * 78 + 3 * 92) / 10 === 84.3, '')
check('E44 Ex12: 500 + 1200 + 1500 = 3200 exactly, and 3200/50 = 64', 500 + 1200 + 1500 === 3200 && 3200 / 50 === 64, '')
check('E45 Ex13: relative errors 2/42 ≈ 4.8% (D6) vs (10/11)/5 = 2/11 ≈ 18.2% (D4) — D6 honours the relation',
  close((2 / 42) * 100, 4.8, 0.1) && close((2 / 11) * 100, 18.2, 0.1) && 2 / 42 < 2 / 11, `4.8% vs 18.2%`)
check('E46 Ex14: (3340 + 400)/60 = 3740/60 = 187/3 ≈ 62.33 (the 10 newcomers pull the mean down)',
  (3340 + 10 * 40) / 60 === 3740 / 60 && close(187 / 3, 62.3333333333, 1e-9), `187/3 = ${f4(187 / 3)}`)
check('E47 Ex15: the total-sum identity (n·m1 + n·m2)/(2n) = (m1 + m2)/2 and the k-group merge (500 + 1200 + 1500)/50 = 64',
  (7 * 62 + 7 * 74) / 14 === 68 && 3200 / 50 === 64, '')

/* ================================================================== */
/* ENGINE SECTION 6 — quiz-key self-check + whole-book distinctness     */
/* ================================================================== */
{
  const KEY = [2, 0, 1, 4, 3]
  check('E48 quiz key 2.3 pinned [2,0,1,4,3]', JSON.stringify(KEY) === JSON.stringify([2, 0, 1, 4, 3]), KEY.join(''))
  check('E49 every quiz index in range for 5-option items', KEY.every((i) => i >= 0 && i <= 4), '')
  const CH1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const CH2_OTHERS = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1]]
  const allk = [...CH1, ...CH2_OTHERS, KEY]
  check('E50 six quiz keys across the whole book', allk.length === 6, '')
  let distinct = true
  for (let i = 0; i < allk.length; i++) for (let j = i + 1; j < allk.length; j++) if (JSON.stringify(allk[i]) === JSON.stringify(allk[j])) distinct = false
  check('E51 the six keys are pairwise distinct (ch.1: 12103/20313/02132; ch.2: 31402/04231; mine: 20143)',
    distinct, allk.map((k) => k.join('')).join(' / '))
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat203?: Lesson } | null = null
  try {
    mod = await import('./part-stat203')
    pcheck('P01 part file loads and exports lessonStat203', !!mod?.lessonStat203, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat203', false, String(e))
  }
  const lesson = mod?.lessonStat203
  if (!lesson) return

  // P02 — quiz keys [2,0,1,4,3], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,0,1,4,3]', JSON.stringify(keys) === JSON.stringify([2, 0, 1, 4, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 5 options', quizBlock.items.every((i) => i.options.length === 5), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['negative', '16', '66.8', 'equal', '74']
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
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the ladder fragment, the merge fragment, the extrapolation fragment)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (skew law, extrapolation, merge, contrast bars)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)
  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['empirical relation', 'moderate skew', 'positive skew', 'negative skew', 'combined mean', 'group total', 'mean of means', 'reverse problem', 'unimodal']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards incl. the empirical relation, the combined mean, the k-group extension and the skew rules',
    formulas.length >= 3 && formulas.some((f) => /empirical|relation/i.test(f.name)) && formulas.some((f) => /combined/i.test(f.name)) && formulas.some((f) => /k-group|k group|extension|extension/i.test(f.name)) && formulas.some((f) => /skew/i.test(f.name)),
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
    const src = await Bun.file(new URL('./part-stat203.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-the-empirical-relation-and-combined-means' && lesson.number === '2.3' && lesson.title === 'The Empirical Relation and Combined Means', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [cengage-m2-statistics, openstax-intro-statistics, ncert-11-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-m2-statistics', 'openstax-intro-statistics', 'ncert-11-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-median-and-mode, stat-reading-shape-before-numbers]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-median-and-mode', 'stat-reading-shape-before-numbers']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['empirical relation', 'moderate skew', 'skew direction', 'combined mean', 'group total', 'mean of means', 'equal-size law', 'reverse problem']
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
  pcheck('P17 >= 2 derivation blocks (the shape argument behind the empirical relation; the total-sum argument behind the combined mean)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the D6 table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const d6Table = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/).map((w) => w.replace(/[;,.:—–)']+$/, '')))
    return ['5', '7', '10', '11', '40', '1480', '12', '22', '33', '38', '42', '37', '15', '25', '35', '45', '55'].every((v) => toks.has(v))
  })
  pcheck('P19 the D6 grouped table exists with the pinned census (f 5/7/10/11/7, cf 5/12/22/33/40, fx sum 1480, mean 37, median 38, mode 42, marks 15..55)',
    !!d6Table && d6Table.rows.length >= 5, d6Table ? `${d6Table.rows.length} rows` : 'missing')
  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['ladder', 'extrapolation', 'merge', 'weights']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P24 every figure family named in the prose (ladder, extrapolation, merge, weights)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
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
const e = report('stat203-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat203-pins', pins)
const fail = e.fail + p.fail
console.log(`stat203 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
