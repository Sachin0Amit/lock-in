import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat101.ts — verify-first ENGINE + PIN harness for STAT lesson 1.1
 * "Populations, Samples and Data Types" (EXAM-GAP LANE RUN 1, agent stat101).
 *
 * DISCIPLINE: the engine wins over the spec. Every number the prose prints —
 * the 40-height sample's raw order, sum, mean, median, mode, range, the
 * census-vs-poll arithmetic, the caution-box code-mean, the figure dot
 * censuses — is recomputed here FIRST, against the ground truth of
 * pin_check_stat101.py (84/84 GREEN); where engine and prose disagree, the
 * prose is fixed to the engine's value and the catch is flagged.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — embeds the exact raw 40-height order
 *     printed by the pin register and recomputes: sum 6580, mean 164.5,
 *     median 164.5 (20th/21st = 164/165), mode 164 f=4 (six rivals at 3),
 *     range 29 (150..179), the relative-frequency partition Σf/n = 1 over the
 *     22 distinct values, sample fraction 40/800 = 0.05, 240/800 = 0.30,
 *     800−40 = 760 unmeasured, the caution-box arithmetic (24·1+16·2)/40 = 1.4,
 *     the figure arithmetics (800/60 per drawn dot, 25/500 = 5%,
 *     20 blocks × 40 = 800, 6 blocks = 240), the quiz-key self-check
 *     [1,3,0,2,1].
 *   PIN SECTION (P01...) — imports ./part-stat101 + countLessonWords and
 *     audits the lesson object per spec: identity fields exact, word floor
 *     6000, quiz key [1,3,0,2,1], 15 exercises in the L1..L6 census
 *     2/3/3/3/2/2 with full steps solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 Illustrations >= 4 steps,
 *     >= 2 derivations, the roman-list convention, SVG hygiene (vivid palette,
 *     plain text, U+2212 minus, aria-labels, >= 20 px label-to-stroke
 *     clearance computed from coordinates), math-span laws incl. THE KATEX
 *     ESCAPE LAW, the raw-list-introduced-ONCE law, and the figure dot
 *     censuses (40 sample dots + 60 field dots in F1; 80 vs 24 in F3;
 *     25 + 30 in the new-frame figure; 20 strip blocks).
 *
 * Run: cd /home/z/my-project && bun run docs/research/stat-ch01-wip/v-stat101.ts
 */

/* ------------------------------------------------------------------ */
/* check harness (copied from v-mech301.ts)                            */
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
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps

/* ================================================================== */
/* ENGINE SECTION — the school frame, every pin recomputed             */
/* (no part import; the raw order is the register's own printout)      */
/* ================================================================== */
const HEIGHTS_RAW = [
  151, 168, 164, 161, 154, 167, 164, 172, 162, 165, 150, 171, 163, 157, 179, 158,
  169, 164, 166, 168, 163, 169, 171, 167, 163, 173, 156, 165, 162, 158, 176, 160,
  170, 167, 168, 158, 171, 169, 164, 157,
]
const HEIGHTS_SORTED_REF = [
  150, 151, 154, 156, 157, 157, 158, 158, 158, 160, 161, 162, 162, 163, 163, 163,
  164, 164, 164, 164, 165, 165, 166, 167, 167, 167, 168, 168, 168, 169, 169, 169,
  170, 171, 171, 171, 172, 173, 176, 179,
]
const N_POP = 800
const N_SAMPLE = 40

const sortedRaw = [...HEIGHTS_RAW].sort((a, b) => a - b)
check('E01 the embedded raw list carries exactly 40 heights', HEIGHTS_RAW.length === N_SAMPLE, `n=${HEIGHTS_RAW.length}`)
check('E02 the raw order is a fixed permutation of the designed sorted multiset', JSON.stringify(sortedRaw) === JSON.stringify(HEIGHTS_SORTED_REF), 'sorted(raw) == sorted register')
check('E03 every height is an integer in 150..179', HEIGHTS_RAW.every((h) => Number.isInteger(h) && h >= 150 && h <= 179), '')

const S = HEIGHTS_RAW.reduce((a, b) => a + b, 0)
check('E04 the 40 heights sum to 6580', S === 6580, `sum=${S}`)
check('E05 the sample mean is exactly 164.5 (6580/40)', S / N_SAMPLE === 164.5 && S === 6580 && 6580 / 40 === 164.5, `${S}/${N_SAMPLE} = ${S / N_SAMPLE}`)
check('E06 the ordered 20th = 164 and 21st = 165, so the median is exactly 164.5', sortedRaw[19] === 164 && sortedRaw[20] === 165 && (sortedRaw[19]! + sortedRaw[20]!) / 2 === 164.5, `median=${(sortedRaw[19]! + sortedRaw[20]!) / 2}`)

const freq = new Map<number, number>()
for (const h of HEIGHTS_RAW) freq.set(h, (freq.get(h) ?? 0) + 1)
check('E07 the mode is 164 with frequency 4 and every other value occurs at most 3 times', freq.get(164) === 4 && Math.max(...[...freq.entries()].filter(([h]) => h !== 164).map(([, f]) => f)) <= 3, `f(164)=${freq.get(164)}`)
check('E08 exactly six values tie as runners-up at frequency 3 (158, 163, 167, 168, 169, 171)', [...freq.entries()].filter(([, f]) => f === 3).map(([h]) => h).sort((a, b) => a - b).join(',') === '158,163,167,168,169,171', [...freq.entries()].filter(([, f]) => f === 3).map(([h]) => h).sort((a, b) => a - b).join(','))
check('E09 min = 150, max = 179, range = 29', Math.min(...HEIGHTS_RAW) === 150 && Math.max(...HEIGHTS_RAW) === 179 && Math.max(...HEIGHTS_RAW) - Math.min(...HEIGHTS_RAW) === 29, '')
check('E10 the 10th = 160 and 11th = 161; the 30th = 169 and 31st = 169', sortedRaw[9] === 160 && sortedRaw[10] === 161 && sortedRaw[29] === 169 && sortedRaw[30] === 169, '')

check('E11 the 40 heights take 22 distinct values', freq.size === 22, `distinct=${freq.size}`)
let cum = 0
let through163 = 0
for (const h of sortedRaw) {
  cum++
  if (h <= 163) through163 = cum
}
check('E12 the cumulative count reaches 16 by 163 cm and 20 by 164 cm (the median straddles the 164s)', through163 === 16 && sortedRaw.filter((h) => h <= 164).length === 20, `≤163: ${through163}, ≤164: ${sortedRaw.filter((h) => h <= 164).length}`)

const relSum = [...freq.values()].reduce((a, f) => a + f / N_SAMPLE, 0)
check('E13 the relative frequencies sum to exactly 1 (the partition check, Σf/n = 1)', [...freq.values()].reduce((a, f) => a + f, 0) === 40 && close(relSum, 1), `Σf/n = ${relSum}`)
check('E14 relative frequency of the mode 164 is 4/40 = 0.10', (freq.get(164) ?? 0) / 40 === 0.1, '')
check('E15 relative frequency of the minimum 150 is 1/40 = 0.025', (freq.get(150) ?? 0) / 40 === 0.025, '')

check('E16 the sample fraction 40/800 = 0.05 = 5% (exactly 1/20)', N_SAMPLE / N_POP === 0.05 && N_SAMPLE * 20 === N_POP, `40/${N_POP} = ${N_SAMPLE / N_POP}`)
check('E17 a 240-student poll is 240/800 = 0.30 = 30% (exactly 3/10)', 240 / N_POP === 0.3 && 240 * 10 === N_POP * 3, `240/${N_POP} = ${240 / N_POP}`)
check('E18 the poll leaves 800 − 40 = 760 students unmeasured', N_POP - N_SAMPLE === 760, '')

check('E19 the caution-box arithmetic: 24 bus (code 1) and 16 walk (code 2) of 40 give a mean code of exactly 1.4 — and it means nothing', (24 * 1 + 16 * 2) / 40 === 1.4 && 24 + 16 === 40, `(24·1 + 16·2)/40 = ${(24 * 1 + 16 * 2) / 40}`)
check('E20 F1 legend arithmetic: 60 drawn dots for 800 students is a little over 13 per dot (13 < 800/60 < 13.4)', 800 / 60 > 13 && 800 / 60 < 13.4, `800/60 = ${(800 / 60).toFixed(2)}`)
check('E21 the new-frame figure: 25 of 500 households = 0.05 = 5% (the same fraction as the school frame)', 25 / 500 === 0.05 && 25 * 20 === 500, `25/500 = ${25 / 500}`)
check('E22 the strip figure: 20 blocks × 40 students = 800, and 6 blocks = 240 = 30% of 800', 20 * 40 === 800 && 6 * 40 === 240 && 240 / 800 === 0.3, '')

const QUIZ_KEY = [1, 3, 0, 2, 1]
check('E23 the quiz key is pinned [1,3,0,2,1]: five items, every index in 0..3, matching the master-plan register', QUIZ_KEY.length === 5 && QUIZ_KEY.every((k) => Number.isInteger(k) && k >= 0 && k <= 3) && JSON.stringify(QUIZ_KEY) === JSON.stringify([1, 3, 0, 2, 1]), JSON.stringify(QUIZ_KEY))
check('E24 the exercise census is pinned 2/3/3/3/2/2 across L1..L6 (15 questions)', [2, 3, 3, 3, 2, 2].reduce((a, b) => a + b, 0) === 15, 'L1..L6 = 2/3/3/3/2/2')

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat101?: Lesson } | null = null
  try {
    mod = await import('./part-stat101')
    pcheck('P01 part file loads and exports lessonStat101', !!mod?.lessonStat101, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat101', false, String(e))
  }
  const lesson = mod?.lessonStat101
  if (!lesson) return

  // P02 — quiz keys [1,3,0,2,1], 4 options each, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,3,0,2,1]', JSON.stringify(keys) === JSON.stringify([1, 3, 0, 2, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['all 800 students', 'a statistic', 'nominal', 'convenience sample', '5%']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions in the L1..L6 census 2/3/3/3/2/2, full steps + answers
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const want = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']
    const counts = want.map((L) => exBlock.sets.filter((s) => s.level === L).reduce((n, s) => n + s.questions.length, 0))
    pcheck('P03a exercise census is exactly 2/3/3/3/2/2 across L1..L6', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]), `counts=${counts.join('/')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises (new frame, tree fragment, biased cluster, fraction strip)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=4 body figure blocks (population ellipse, data-type tree, bias panel, parameter-statistic flow)', bodyFigs >= 4, `count=${bodyFigs}`)

  // P05 — terms: >= 8 items covering the pinned vocabulary census
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items)
  const need = ['population', 'sample', 'census', 'parameter', 'statistic', 'nominal', 'ordinal', 'discrete', 'continuous', 'sampling bias']
  const joined = allTerms.map((t) => `${t.term} ${t.def}`).join(' ').toLowerCase()
  pcheck('P05 >=8 terms with the pinned vocabulary census (population..sampling bias) present',
    allTerms.length >= 8 && need.every((w) => joined.includes(w)), `${allTerms.length} terms`)

  // P06 — formula cards: >= 3, the pinned three, and the type→instrument map NOT among them
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards incl. the sample fraction, the parameter/statistic grammar pair and the relative-frequency check',
    formulas.length >= 3 &&
    formulas.some((f) => /sample fraction/i.test(f.name)) &&
    formulas.some((f) => /parameter/i.test(f.name) && /statistic/i.test(f.name)) &&
    formulas.some((f) => /relative/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  pcheck('P06b the type→instrument map is a TABLE, not a formula card', formulas.every((f) => !/instrument/i.test(f.name)), formulas.map((f) => f.name).join(' | '))

  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 8000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >=7 SVGs collected (>=4 body + >=3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (+ paper plate #fffdf5)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) { clipFails.push(`unparsed text "${t.slice(0, 20)}"`); continue }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P09i — label-to-label clearance: every pair of label boxes in the same SVG stays disjoint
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
  // P09j — LABEL CLEARANCE >= 20 px between any text box and any stroke (computed from coordinates)
  type Box = { l: number; t: number; r: number; b: number }
  type SegT = [number, number, number, number]
  type StrokeEl =
    | { kind: 'seg'; s: SegT }
    | { kind: 'circle'; cx: number; cy: number; r: number }
    | { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  const ptSeg = (px: number, py: number, s: SegT): number => {
    const [x1, y1, x2, y2] = s
    const dx = x2 - x1, dy = y2 - y1
    const L2 = dx * dx + dy * dy
    if (L2 === 0) return Math.hypot(px - x1, py - y1)
    let t = ((px - x1) * dx + (py - y1) * dy) / L2
    t = t < 0 ? 0 : t > 1 ? 1 : t
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
  }
  const xProd = (ox: number, oy: number, ax: number, ay: number, bx: number, by: number): number => (ax - ox) * (by - oy) - (ay - oy) * (bx - ox)
  const segX = (p: SegT, q: SegT): boolean => {
    const d1 = xProd(q[0], q[1], q[2], q[3], p[0], p[1]), d2 = xProd(q[0], q[1], q[2], q[3], p[2], p[3])
    const d3 = xProd(p[0], p[1], p[2], p[3], q[0], q[1]), d4 = xProd(p[0], p[1], p[2], p[3], q[2], q[3])
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))
  }
  const segSeg = (p: SegT, q: SegT): number =>
    segX(p, q) ? 0 : Math.min(ptSeg(p[0], p[1], q), ptSeg(p[2], p[3], q), ptSeg(q[0], q[1], p), ptSeg(q[2], q[3], p))
  const ptBox = (px: number, py: number, B: Box): number => {
    const dx = Math.max(B.l - px, 0, px - B.r)
    const dy = Math.max(B.t - py, 0, py - B.b)
    return Math.hypot(dx, dy)
  }
  const segBox = (s: SegT, B: Box): number => {
    const inside = (x: number, y: number): boolean => x >= B.l && x <= B.r && y >= B.t && y <= B.b
    if (inside(s[0], s[1]) || inside(s[2], s[3])) return 0
    let d = Math.min(ptSeg(B.l, B.t, s), ptSeg(B.r, B.t, s), ptSeg(B.l, B.b, s), ptSeg(B.r, B.b, s))
    const edges: SegT[] = [[B.l, B.t, B.r, B.t], [B.l, B.b, B.r, B.b], [B.l, B.t, B.l, B.b], [B.r, B.t, B.r, B.b]]
    for (const e of edges) d = Math.min(d, segSeg(s, e))
    return d
  }
  const circleBox = (cx: number, cy: number, r: number, B: Box): number => {
    const dMax = Math.max(Math.hypot(B.l - cx, B.t - cy), Math.hypot(B.r - cx, B.t - cy), Math.hypot(B.l - cx, B.b - cy), Math.hypot(B.r - cx, B.b - cy))
    const dIn = ptBox(cx, cy, B)
    if (dIn === 0) return dMax < r ? r - dMax : 0
    if (dIn >= r) return dMax <= r ? 0 : dIn - r
    return dMax < r ? r - dMax : 0
  }
  const ellipseBox = (cx: number, cy: number, rx: number, ry: number, B: Box): number => {
    let d = Infinity
    for (let i = 0; i < 144; i++) {
      const th = (i / 144) * 2 * Math.PI
      d = Math.min(d, ptBox(cx + rx * Math.cos(th), cy + ry * Math.sin(th), B))
    }
    return d
  }
  const attrOf = (el: string, name: string): string | null => {
    const m = new RegExp(`\\s${name}="([^"]*)"`).exec(el)
    return m ? m[1]! : null
  }
  const strokesOf = (svg: string): StrokeEl[] => {
    const out: StrokeEl[] = []
    const stroked = (el: string): boolean => {
      const st = attrOf(el, 'stroke')
      return !!st && st !== 'none'
    }
    for (const m of svg.matchAll(/<line\b[^>]*\/>/g)) {
      const el = m[0]!
      if (!stroked(el)) continue
      out.push({ kind: 'seg', s: [parseFloat(attrOf(el, 'x1')!), parseFloat(attrOf(el, 'y1')!), parseFloat(attrOf(el, 'x2')!), parseFloat(attrOf(el, 'y2')!)] })
    }
    for (const m of svg.matchAll(/<rect\b[^>]*\/>/g)) {
      const el = m[0]!
      if (!stroked(el)) continue
      const x = parseFloat(attrOf(el, 'x')!), y = parseFloat(attrOf(el, 'y')!)
      const w = parseFloat(attrOf(el, 'width')!), h = parseFloat(attrOf(el, 'height')!)
      out.push({ kind: 'seg', s: [x, y, x + w, y] })
      out.push({ kind: 'seg', s: [x, y + h, x + w, y + h] })
      out.push({ kind: 'seg', s: [x, y, x, y + h] })
      out.push({ kind: 'seg', s: [x + w, y, x + w, y + h] })
    }
    for (const m of svg.matchAll(/<circle\b[^>]*\/>/g)) {
      const el = m[0]!
      if (!stroked(el)) continue
      out.push({ kind: 'circle', cx: parseFloat(attrOf(el, 'cx')!), cy: parseFloat(attrOf(el, 'cy')!), r: parseFloat(attrOf(el, 'r')!) })
    }
    for (const m of svg.matchAll(/<ellipse\b[^>]*\/>/g)) {
      const el = m[0]!
      if (!stroked(el)) continue
      out.push({ kind: 'ellipse', cx: parseFloat(attrOf(el, 'cx')!), cy: parseFloat(attrOf(el, 'cy')!), rx: parseFloat(attrOf(el, 'rx')!), ry: parseFloat(attrOf(el, 'ry')!) })
    }
    return out
  }
  const clearanceFails: string[] = []
  for (const s of svgs) {
    const els = strokesOf(s)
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
      return { l, t: y - fs, r, b: y + fs * 0.25, txt: t }
    })
    for (const lab of labels) for (const el of els) {
      const d = el.kind === 'seg' ? segBox(el.s, lab)
        : el.kind === 'circle' ? circleBox(el.cx, el.cy, el.r, lab)
          : ellipseBox(el.cx, el.cy, el.rx, el.ry, lab)
      if (d < 19.99) clearanceFails.push(`"${lab.txt.slice(0, 20)}" vs ${el.kind} → ${d.toFixed(1)}px`)
    }
  }
  pcheck('P09j label-to-stroke clearance >= 20 px in every SVG (computed from coordinates)', clearanceFails.length === 0, clearanceFails.slice(0, 6).join(' ; '))

  // P21 — the figure dot censuses (the sample's size drawn honestly)
  const svgBy = (needle: string): string | undefined => svgs.find((s) => s.includes(needle))
  const countFill = (s: string | undefined, hex: string): number => (s ? (s.match(new RegExp(`fill="${hex}"`, 'g')) ?? []).length : -1)
  const f1 = svgBy('population ellipse')
  pcheck('P21a F1 (population ellipse): exactly 40 amber sample dots and exactly 60 faint field dots drawn',
    countFill(f1, '#ea580c') === 40 && countFill(f1, '#5eead4') === 60, `orange=${countFill(f1, '#ea580c')}, faint=${countFill(f1, '#5eead4')}`)
  const f3 = svgBy('Monday-morning')
  pcheck('P21b F3 (bias panel): 80 orange dots (40 honest + 40 clustered) and 24 greyed faint dots',
    countFill(f3, '#ea580c') === 80 && countFill(f3, '#5eead4') === 24, `orange=${countFill(f3, '#ea580c')}, faint=${countFill(f3, '#5eead4')}`)
  const s1 = svgBy('households')
  pcheck('P21c the new-frame solution figure: 25 sampled households of a 500-household village (30 faint dots)',
    countFill(s1, '#ea580c') === 25 && countFill(s1, '#5eead4') === 30, `orange=${countFill(s1, '#ea580c')}, faint=${countFill(s1, '#5eead4')}`)
  const s4 = svgBy('strip')
  pcheck('P21d the fraction-strip solution figure: 20 blocks of 40 (= 800), one filled', !!s4 && (s4.match(/<rect/g) ?? []).length === 20, `rects=${s4 ? (s4.match(/<rect/g) ?? []).length : -1}`)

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
    if (b.kind === 'callout') { const c = b as { title: string; text: string }; collect(c.title); collect(c.text) }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) { collect(it.q); it.options.forEach(collect); collect(it.explain) }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) { collect(t.term); collect(t.def) }
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P10e — THE KATEX ESCAPE LAW on the part SOURCE
  try {
    const src = await Bun.file(new URL('./part-stat101.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    // P15b — retired muted hexes must never appear in the part source
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#4d7c0f', '#1f5c4d', '#123f35']
    pcheck('P15b no retired muted hex anywhere in the part source', retired.every((h) => !src.includes(h)), retired.filter((h) => src.includes(h)).join(','))
    // P20 — the raw 40-height list is introduced exactly ONCE
    const rawList = HEIGHTS_RAW.join(', ')
    const occurrences = src.split(rawList).length - 1
    pcheck('P20 the raw 40-height list appears exactly once in the part (introduced ONCE, per spec)', occurrences === 1, `occurrences=${occurrences}`)
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }

  // P11 — identity fields exact
  pcheck('P11 id/number/title exact', lesson.id === 'stat-populations-samples-data-types' && lesson.number === '1.1' && lesson.title === 'Populations, Samples and Data Types', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, pearson-a-level-math-2017-spec]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'pearson-a-level-math-2017-spec']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [fm-collecting-and-tallying-data, fm-mean-median-and-mode]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['fm-collecting-and-tallying-data', 'fm-mean-median-and-mode']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 covering the pinned census + objectives 4-6
  const pinnedConcepts = ['population', 'sample', 'census', 'parameter', 'statistic', 'categorical', 'quantitative', 'nominal', 'ordinal', 'discrete', 'continuous', 'sampling bias']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc)))
  pcheck('P14 concepts 5-8 covering the pinned vocabulary + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — the callout census: exam + warn (the codes Caution) + historical (the Digest)
  const tones = lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone)
  pcheck('P18 the callout census: an exam callout, a warn Caution and a historical note are all present',
    tones.includes('exam') && tones.includes('warn') && tones.includes('historical'), tones.join(','))
  // P19 — the frame-at-a-glance table carries the pinned magnitudes
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const flat = tables.map((t) => t.rows.flat().join(' '))
  pcheck('P19 the frame-at-a-glance table exists with the pinned magnitudes (800, 40, 6580, 164.5, 164, 29)',
    flat.some((f) => ['800', '40', '6580', '164.5', '164', '29'].every((s) => f.includes(s))), flat.length ? `${tables.length} tables` : 'none')
  // P22 — the measurement-level table and the type→instrument table
  pcheck('P22a the measurement-level table names nominal, ordinal, interval and ratio',
    flat.some((f) => /nominal/i.test(f) && /ordinal/i.test(f) && /interval/i.test(f) && /ratio/i.test(f)), '')
  pcheck('P22b the type→instrument table maps types to pictures (bar chart, histogram) and centres (mode, median, mean)',
    flat.some((f) => /bar chart/i.test(f) && /histogram/i.test(f) && /mode/i.test(f) && /median/i.test(f) && /mean/i.test(f)), '')
  // P23 — the Cengage roman-list convention: >= 2 example runs with marker 'roman'
  const romanLists = lesson.blocks.filter((b) => b.kind === 'list' && (b as { marker?: string }).marker === 'roman')
  pcheck('P23 >=2 roman-marker lists (the Cengage (i)(ii)(iii) example runs)', romanLists.length >= 2, `count=${romanLists.length}`)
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
const e = report('stat101-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat101-pins', pins)
const fail = e.fail + p.fail
console.log(`stat101 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
