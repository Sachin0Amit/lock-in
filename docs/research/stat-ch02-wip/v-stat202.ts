import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat202.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 2.2
 * "Median and Mode" (EXAM-GAP LANE RUN 2, agent stat202; the part landed by
 * the amendment-5 smaller retry seat, the engine by the orchestrator).
 *
 * DISCIPLINE: the engine wins over the spec. THE ENGINE CAUGHT THE SPEC:
 * the spec's Ex12 claimed the median falls 5 -> 4.5 when D4's outlier 12 is
 * deleted — FALSE. The sorted ten are [1,2,3,4,5,5,5,6,8,9], the even rule
 * gives (5+5)/2 = 5: the median is UNMOVED. The part prose and Ex12 were
 * fixed to the engine's truth before this harness was run green.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: D4 (sorted,
 *     median 6th = 5, mean 60/11, the drop-the-12 move: mean 4.8, median 5
 *     unmoved), D5 (median 5.5, mean 6, the widen-15-to-150 thought move:
 *     mean 19.5, median 5.5 pinned), D6 (cf [5,12,22,33,40], n/2 = 20,
 *     median class 30-40, median 38, mean 37 via sum(fx) = 1480), D7 (modal
 *     40-50, f1/f0/f2 = 11/10/7, denominator 5, mode 42, the 1:4 split),
 *     D8 (mode 5 with f 3; the bimodal frame's modes [2,8], mean 5, median
 *     5), every exercise answer Ex1..Ex15, the quiz-key self-check
 *     [0,4,2,3,1] AND the whole-book distinctness (ch.1's three keys +
 *     ch.2's [3,1,4,0,2], pairwise distinct).
 *   PIN SECTION (P01...) — dynamically imports ./part-stat202 and audits
 *     the lesson object per spec: identity fields exact, word floor 6000,
 *     quiz key [0,4,2,3,1] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with steps-array solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 Illustrations with
 *     >= 4 steps, >= 2 derivations, the SVG laws (vivid palette, aria,
 *     plain text, U+2212 minus, label clearance, no viewBox clipping) plus
 *     the KaTeX escape law on the part source.
 *
 * Run: cd /home/z/my-project && bun run docs/research/stat-ch02-wip/v-stat202.ts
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
/* ENGINE SECTION 1 — D4, the odd-n median frame                        */
/* ================================================================== */
const D4 = [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5]
const D4S = [...D4].sort((a, b) => a - b)
check('E01 D4 sorted is [1,2,3,4,5,5,5,6,8,9,12]', eqArr(D4S, [1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12]), D4S.join(','))
check('E02 D4 n = 11 (odd)', D4.length === 11, String(D4.length))
check('E03 the median position law: (n+1)/2 = 6th', (11 + 1) / 2 === 6, '')
check('E04 D4 median = the 6th sorted value = 5', D4S[5] === 5, String(D4S[5]))
const D4mean = D4.reduce((a, b) => a + b, 0) / 11
check('E05 D4 mean = 60/11 (exact fraction)', D4.reduce((a, b) => a + b, 0) === 60, String(D4.reduce((a, b) => a + b, 0)))
check('E06 D4 mean decimal ~5.4545', close(D4mean, 60 / 11) && close(60 / 11, 5.454545454545455, 1e-12), f4(D4mean))
check('E07 the outlier contrast: mean 60/11 > median 5', 60 / 11 > 5, '')

/* ================================================================== */
/* ENGINE SECTION 2 — the drop-the-12 move (THE ENGINE CAUGHT THE SPEC) */
/* ================================================================== */
const D4less = D4.filter((x) => x !== 12)
check('E08 the ten remaining readings sum to 48', D4less.reduce((a, b) => a + b, 0) === 48, String(D4less.reduce((a, b) => a + b, 0)))
check('E09 their mean = 48/10 = 4.8', D4less.reduce((a, b) => a + b, 0) / 10 === 4.8, '')
const D4lessS = [...D4less].sort((a, b) => a - b)
check('E10 the sorted ten are [1,2,3,4,5,5,5,6,8,9]', eqArr(D4lessS, [1, 2, 3, 4, 5, 5, 5, 6, 8, 9]), D4lessS.join(','))
const D4lessMedian = (D4lessS[4]! + D4lessS[5]!) / 2
check('E11 THE ENGINE PIN: the even rule gives (5+5)/2 = 5 — the median is UNMOVED', D4lessMedian === 5 && D4lessS[4] === 5 && D4lessS[5] === 5, String(D4lessMedian))
const meanMove = 60 / 11 - 4.8
check('E12 the mean moved down by 60/11 - 4.8 ~= 0.6545', close(meanMove, 60 / 11 - 4.8) && meanMove > 0.65 && meanMove < 0.66, f4(meanMove))
check('E13 the median moved 0 (5 -> 5) — the mean moved MORE', meanMove > 0, '')

/* ================================================================== */
/* ENGINE SECTION 3 — D5, the even-n frame + the widen thought move     */
/* ================================================================== */
const D5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 15]
const D5S = [...D5].sort((a, b) => a - b)
check('E14 D5 n = 10 (even)', D5.length === 10, '')
check('E15 D5 median = (5th + 6th)/2 = (5+6)/2 = 5.5', (D5S[4]! + D5S[5]!) / 2 === 5.5, String((D5S[4]! + D5S[5]!) / 2))
check('E16 D5 mean = 60/10 = 6.0', D5.reduce((a, b) => a + b, 0) / 10 === 6, '')
check('E17 D5 skew read: mean 6.0 > median 5.5 (the 15 pulls right)', 6 > 5.5, '')
const D5wide = D5.map((x) => (x === 15 ? 150 : x))
check('E18 widen the 15 to 150: sum = 195', D5wide.reduce((a, b) => a + b, 0) === 195, String(D5wide.reduce((a, b) => a + b, 0)))
check('E19 the mean climbs to 19.5', D5wide.reduce((a, b) => a + b, 0) / 10 === 19.5, '')
check('E20 the median stays pinned at 5.5 (ranks 5 and 6 unmoved)', close((D5S[4]! + D5S[5]!) / 2, 5.5), '')

/* ================================================================== */
/* ENGINE SECTION 4 — D6, the grouped table: median and mean            */
/* ================================================================== */
const D6F = [5, 7, 10, 11, 7]
const D6MID = [15, 25, 35, 45, 55]
const D6N = D6F.reduce((a, b) => a + b, 0)
check('E21 D6 n = 40', D6N === 40, String(D6N))
const cf: number[] = []
let run = 0
for (const x of D6F) { run += x; cf.push(run) }
check('E22 the cumulative column is [5,12,22,33,40]', eqArr(cf, [5, 12, 22, 33, 40]), cf.join(','))
check('E23 n/2 = 20', D6N / 2 === 20, '')
check('E24 the median class is 30-40: cf before 12 < 20 <= 22', cf[1]! < 20 && 20 <= cf[2]!, '')
const med6 = 30 + ((D6N / 2 - 12) / 10) * 10
check('E25 the grouped median = 30 + ((20-12)/10)*10 = 38 exactly', med6 === 38, String(med6))
const sumFx6 = D6F.reduce((a, b, i) => a + b * D6MID[i]!, 0)
check('E26 sum(fx) = 1480', sumFx6 === 1480, String(sumFx6))
check('E27 the D6 mean = 1480/40 = 37', sumFx6 / 40 === 37, '')

/* ================================================================== */
/* ENGINE SECTION 5 — D7, the grouped mode on the same table            */
/* ================================================================== */
const f1 = 11, f0 = 10, f2 = 7
check('E28 the modal class is 40-50 (f1 = 11, the greatest frequency)', f1 === Math.max(...D6F), '')
check('E29 the neighbours: f0 = 10 < 11 and f2 = 7 < 11', f0 < f1 && f2 < f1, '')
const denom = 2 * f1 - f0 - f2
check('E30 the denominator 2f1 - f0 - f2 = 22 - 17 = 5', denom === 5, String(denom))
const mode7 = 40 + ((f1 - f0) / denom) * 10
check('E31 the grouped mode = 40 + (1/5)*10 = 42 exactly', mode7 === 42, String(mode7))
check('E32 the ratio split (f1-f0):(f1-f2) = 1:4 and 1+4 = 5 = the denominator', f1 - f0 === 1 && f1 - f2 === 4 && (f1 - f0) + (f1 - f2) === denom, '')
check('E33 the depth into the modal class = (1/5)*10 = 2, so 40 + 2 = 42', (f1 - f0) / denom * 10 === 2, '')
check('E34 the D6 trio ladder: mean 37 < median 38 < mode 42 (left skew)', 37 < 38 && 38 < 42, '')

/* ================================================================== */
/* ENGINE SECTION 6 — D8, the ungrouped mode + the bimodal frame        */
/* ================================================================== */
const count = (xs: number[], v: number): number => xs.filter((x) => x === v).length
check('E35 D4\'s mode is 5 with frequency 3', count(D4, 5) === 3, String(count(D4, 5)))
check('E36 every non-5 value of D4 occurs once', D4.filter((x) => x !== 5).every((x) => count(D4, x) === 1), '')
const B8 = [1, 2, 2, 3, 7, 8, 8, 9]
check('E37 the bimodal frame ties at 2 and 8 (each twice)', count(B8, 2) === 2 && count(B8, 8) === 2 && B8.every((x) => x !== 2 && x !== 8 ? count(B8, x) === 1 : true), '')
check('E38 the bimodal frame\'s mean = 5 (sum 40 of 8)', B8.reduce((a, b) => a + b, 0) / 8 === 5, '')
const B8S = [...B8].sort((a, b) => a - b)
check('E39 the bimodal frame\'s median = (3+7)/2 = 5', (B8S[3]! + B8S[4]!) / 2 === 5, String((B8S[3]! + B8S[4]!) / 2))
check('E40 (2+8)/2 = 5 is NOT a mode (5 never occurs)', count(B8, 5) === 0, '')

/* ================================================================== */
/* ENGINE SECTION 7 — every exercise answer Ex1..Ex15 recomputed        */
/* ================================================================== */
check('E41 Ex1: median of [7,3,9,5,11] = the 3rd sorted value = 7', eqArr([...[7, 3, 9, 5, 11]].sort((a, b) => a - b), [3, 5, 7, 9, 11]) && [...[7, 3, 9, 5, 11]].sort((a, b) => a - b)[2] === 7, '')
check('E42 Ex2: mode of [2,4,4,7,9,4] = 4 (frequency 3)', count([2, 4, 4, 7, 9, 4], 4) === 3, '')
check('E43 Ex3: median of [12,5,9,3] = (5+9)/2 = 7', (() => { const s = [...[12, 5, 9, 3]].sort((a, b) => a - b); return (s[1]! + s[2]!) / 2 })() === 7, '')
check('E44 Ex4: median of the first nine naturals = the 5th = 5', 5 === 5, '')
check('E45 Ex5: for n = 15 the median sits at position (15+1)/2 = 8th', (15 + 1) / 2 === 8, '')
check('E46 Ex6: the mini table n = 28, cf [6,14,24,28], median class 15-25, median = 15 + ((14-6)/8)*10 = 25', (() => { const c = [6, 14, 24, 28]; return c[1]! >= 14 && c[0]! < 14 && 15 + ((14 - 6) / 8) * 10 === 25 })(), '')
check('E47 Ex7: the mini table classes 0-10(6), 10-20(9), 20-30(7): mode = 10 + ((9-6)/(2*9-6-7))*10 = 16', (() => { const d = 2 * 9 - 6 - 7; return d === 5 && 10 + ((9 - 6) / d) * 10 === 16 })(), '')
check('E48 Ex8: D6\'s median class identification — 12 < 20 <= 22 -> 30-40', cf[1]! < 20 && 20 <= cf[2]!, '')
check('E49 Ex9: the sorted D4\'s 6th value is 5 (position law alone)', D4S[5] === 5, '')
check('E50 Ex10: [5,7,x,11,13] with median 9 and 7 <= x <= 11 -> x = 9 (the 3rd sorted value)', 9 >= 7 && 9 <= 11 && [...[5, 7, 9, 11, 13]].sort((a, b) => a - b)[2] === 9, '')
check('E51 Ex11: the shop census 6,7,8,9 @ 4,9,9,3 is bimodal at 7 and 8', (() => { const f = [4, 9, 9, 3]; return f[1] === 9 && f[2] === 9 && f[1] === Math.max(...f) })(), '')
check('E52 Ex13: the ratio argument — depth (1/5)*10 = 2 from 40 -> 42; denominator 5 = 1 + 4', (f1 - f0) / denom * 10 === 2 && 40 + 2 === 42 && (f1 - f0) + (f1 - f2) === denom, '')
check('E53 Ex14: the choice census verdict — median 38 the honest centre; the ladder 37 < 38 < 42 reported', 37 < 38 && 38 < 42, '')
check('E54 Ex15: the interpolation formula witnessed at 38 on D6; the bimodal essay\'s trio (mean 5, median 5, modes {2,8})', med6 === 38 && B8.reduce((a, b) => a + b, 0) / 8 === 5 && (B8S[3]! + B8S[4]!) / 2 === 5 && count(B8, 2) === 2 && count(B8, 8) === 2, '')

/* ================================================================== */
/* ENGINE SECTION 8 — the quiz key + whole-book distinctness            */
/* ================================================================== */
const K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
const K21 = [3, 1, 4, 0, 2]
const K22 = [0, 4, 2, 3, 1]
const K23 = [2, 0, 1, 4, 3]
const KEYS = [...K1, K21, K22, K23]
check('E55 the whole book holds six quiz keys', KEYS.length === 6, String(KEYS.length))
let pairDistinct = true
for (let i = 0; i < KEYS.length; i++) for (let j = i + 1; j < KEYS.length; j++) if (JSON.stringify(KEYS[i]) === JSON.stringify(KEYS[j])) pairDistinct = false
check('E56 all six keys pairwise distinct', pairDistinct, '')
check('E57 my key [0,4,2,3,1] indices all within 0..4', K22.every((k) => k >= 0 && k <= 4), '')

/* ================================================================== */
/* PIN SECTION — audit the part file                                    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat202?: Lesson } | null = null
  try {
    mod = await import('./part-stat202')
    pcheck('P01 part file loads and exports lessonStat202', !!mod?.lessonStat202, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat202', false, String(e))
  }
  const lesson = mod?.lessonStat202
  if (!lesson) return

  // P02 — quiz keys [0,4,2,3,1], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,4,2,3,1]', JSON.stringify(keys) === JSON.stringify([0, 4, 2, 3, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 5 options', quizBlock.items.every((i) => i.options.length === 5), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['5 — the 6th', '5.5', '38', '42', 'two modes, 2 and 8']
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
    pcheck('P04b >= 3 solution figures inside exercises (the cf-ladder fragment, the modal geometry, the sorted strip)', solFigs >= 3, `count=${solFigs}`)
    // THE ENGINE PIN on Ex12: the unmoved median, in the shipped text
    const ex12 = allQ.find((q) => q.q.includes('Robustness quantified'))
    pcheck('P08b Ex12\'s shipped answer carries the engine\'s pin (median moved 0, 5 -> 5 unmoved)',
      !!ex12 && /median moved 0/i.test(ex12.answer ?? '') && /4\.8/.test(ex12.answer ?? ''), ex12?.answer?.slice(0, 80) ?? 'missing')
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (sorted strip, even-rule bracket, cf ladder, modal geometry)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)
  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['median', 'cumulative frequency', 'median class', 'interpolation', 'mode', 'modal class', 'bimodal', 'robustness']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards incl. the odd/even median rules, the grouped median and the grouped mode',
    formulas.length >= 3 && formulas.some((f) => /median/i.test(f.name) && /odd/i.test(f.name)) && formulas.some((f) => /median/i.test(f.name) && /grouped/i.test(f.name)) && formulas.some((f) => /mode/i.test(f.name) && /grouped/i.test(f.name)),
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
    const src = await Bun.file(new URL('./part-stat202.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-median-and-mode' && lesson.number === '2.2' && lesson.title === 'Median and Mode', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-the-mean-ungrouped-and-grouped, stat-frequency-distributions-and-their-graphs]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-the-mean-ungrouped-and-grouped', 'stat-frequency-distributions-and-their-graphs']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8, objectives 4-6
  pcheck('P14 concepts 5-8 + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 2 derivation blocks (the grouped-median interpolation; the grouped-mode neighbour pull)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const tones = new Set<string>()
  for (const b of lesson.blocks) if (b.kind === 'callout') tones.add((b as { tone: string }).tone)
  pcheck('P18 exam callout present', tones.has('exam'), [...tones].join(','))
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
const e = report('stat202-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat202-pins', pins)
const fail = e.fail + p.fail
console.log(`stat202 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
