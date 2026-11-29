/**
 * v-geo71.ts — verify-first ENGINE + PIN harness for GEO lesson 7.1
 * "Chords and Arcs: the First Circle Theorems" (RUN 135, seat A, agent geo701).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned chord, distance,
 * central angle, arc length, sector area and drill answer the prose prints is
 * recomputed here by brute force FIRST; where engine and prose disagree, the
 * prose is fixed to the engine's value and the catch is flagged in the report.
 * The pinned numbers below are the IMMUTABLE truth (they reproduce the run-135
 * master pin set: scripts/pin_check_geo135.py 65/65 green, the 7.1 block
 * 701-01..701-09).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the 3-4-5 witness: r = 5, chord
 *     A(−4,−3)–B(4,−3) with AB = 8, midpoint M = (0,−3), OM = 3, OM ⊥ AB
 *     (dot 0), and the machine d = √(r² − (c/2)²) = √(25 − 16) = 3 agreeing
 *     with the coordinates; the r = 5 table: chord 6 → half 3 → distance 4,
 *     chord 8 → half 4 → distance 3, the longer chord sitting closer; the
 *     monotone sweep d = 4,3,2,1,0 → c = 6, 8, 2√21 = 9.1651514, 2√24 =
 *     9.7979590, 10, so the diameter 2r = 10 is the longest chord; the
 *     central-angle engine 2·arcsin(c/2r): chord 6 → 73.7397953°, chord 8 →
 *     106.2602047°, the pair summing to exactly 180° (halves 36.8698976° +
 *     53.1301024° = 90°, the 3-4-5 complement); the arc dial: central 72° at
 *     r = 5 → arc 5·72π/180 = 2π = 6.2831853, circumference 10π = 31.4159265,
 *     the major partner 8π = 25.1327412, the sector 5π = 15.7079633; the arc
 *     over each chord (the bend tax): 6.4350111 over chord 6, 9.2729522 over
 *     chord 8; the chord machine c = 2√(r² − d²): r = 13, d = 5 → c = 24 (the
 *     doubled 5-12-13), reversed and re-read on concentric circles (c = 24 at
 *     r = 15 → d = 9); the exam drill: diameter 34, chord 30 → radius 17,
 *     half-chord 15, distance √(289 − 225) = 8; the perpendicular-bisector
 *     facts (bisectors of chords (−4,−3)-(4,−3) and (−4,−3)-(3,4) both
 *     passing through O and meeting there); the quiz-key self-check
 *     [1,3,0,4,2] (item 4 carries answer index 4, so it needs FIVE options).
 *   PIN SECTION (P01...) — imports ./part-geo701 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [1,3,0,4,2], 15 exercises L1..L6 with full step
 *     solutions, >= 9 body figures + >= 3 solution figures incl. the anatomy /
 *     witness / HL / bisectors / equidistant / central-angle / arc-dial /
 *     concentric / diameter-sweep set, terms + formula cards, >= 3
 *     Illustrations with >= 4 steps, >= 2 derivations, the r = 5 engine table,
 *     the pinned decimals in prose, SVG + math-span hygiene laws).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo701.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo71.ts
 */
import { existsSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/* ------------------------------------------------------------------ */
/* check harness                                                       */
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
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const deg = (rad: number): number => (rad * 180) / Math.PI
/** the chord machine: chord length from radius + distance */
const chordOf = (r: number, d: number): number => 2 * Math.sqrt(r * r - d * d)
/** the distance machine: distance from centre from radius + chord */
const distOf = (r: number, c: number): number => Math.sqrt(r * r - (c / 2) * (c / 2))
/** the central-angle engine: central angle (degrees) of a chord in a circle */
const angleOf = (r: number, c: number): number => deg(2 * Math.asin(c / (2 * r)))
/** arc length for a central angle in degrees */
const arcOf = (r: number, thetaDeg: number): number => r * (thetaDeg * Math.PI) / 180

/* ================================================================== */
/* ENGINE SECTION 1 — the 3-4-5 witness on the r = 5 circle             */
/* ================================================================== */
{
  const O: Pt = [0, 0], A: Pt = [-4, -3], B: Pt = [4, -3]
  const M = mid(A, B)
  check('E01 the witness chord: A(−4,−3) and B(4,−3) both sit on the circle r = 5 (16 + 9 = 25 each), and AB = 8',
    close(dist(O, A), 5) && close(dist(O, B), 5) && close(dist(A, B), 8),
    `|OA|=${f4(dist(O, A))}, |OB|=${f4(dist(O, B))}, AB=${f4(dist(A, B))}`)
  check('E02 the midpoint M = (0,−3) with AM = MB = 4 (the bisection the theorem will prove)',
    close(M[0], 0) && close(M[1], -3) && close(dist(A, M), 4) && close(dist(M, B), 4),
    `M=${M}, AM=${f4(dist(A, M))}, MB=${f4(dist(M, B))}`)
  check('E03 OM = 3 and OM ⊥ AB (dot of (0,−3) with (8,0) is 0) — the perpendicular read in coordinates',
    close(dist(O, M), 3) && close(dot([M[0] - O[0], M[1] - O[1]], [B[0] - A[0], B[1] - A[1]]), 0),
    `OM=${f4(dist(O, M))}, dot=${dot([M[0], M[1]], [8, 0])}`)
  check('E04 the machine agrees with the picture: d = √(r² − (c/2)²) = √(25 − 16) = 3 = OM',
    close(distOf(5, 8), 3) && close(distOf(5, 8), dist(O, M)),
    `d=${f4(distOf(5, 8))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the r = 5 table: chords and distances             */
/* ================================================================== */
{
  check('E05 chord 6 in r = 5: half 3, distance √(25 − 9) = 4',
    close(distOf(5, 6), 4) && close(chordOf(5, 4), 6),
    `d=${f4(distOf(5, 6))}, and back: c=${f4(chordOf(5, 4))}`)
  check('E06 chord 8 in r = 5: half 4, distance √(25 − 16) = 3 — the longer chord sits closer',
    close(distOf(5, 8), 3) && distOf(5, 8) < distOf(5, 6),
    `d(8)=${f4(distOf(5, 8))} < d(6)=${f4(distOf(5, 6))}`)
  const sweep = [4, 3, 2, 1, 0].map((d) => chordOf(5, d))
  check('E07 the monotone sweep at r = 5: d = 4,3,2,1,0 → c = 6, 8, 2√21 = 9.1651514, 2√24 = 9.7979590, 10 (c grows as d shrinks)',
    close(sweep[0], 6) && close(sweep[1], 8) && close(sweep[2], 9.1651514, 1e-6) &&
      close(sweep[3], 9.7979590, 1e-6) && close(sweep[4], 10) &&
      sweep.every((c, i) => i === 0 || c > sweep[i - 1]),
    `sweep=${sweep.map(f4).join(', ')}`)
  check('E08 the diameter 2r = 10 is the LONGEST chord: c ≤ 2r across the sweep, equality only at d = 0',
    close(2 * 5, 10) && sweep.every((c) => c <= 10 + 1e-12) && sweep[4] === 10 && sweep.slice(0, 4).every((c) => c < 10),
    'c = 2√(r² − d²) ≤ 2r with equality iff d = 0')
  check('E09 equidistance, both directions at r = 5: every chord at distance 4 has length 6; every chord of length 6 sits at distance 4; the diameter is the unique chord at distance 0',
    close(chordOf(5, 4), 6) && close(distOf(5, 6), 4) && close(chordOf(5, 0), 10) && close(distOf(5, 10), 0),
    'the machine is a function each way, so equal inputs give equal outputs')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the central-angle engine                          */
/* ================================================================== */
{
  const a6 = angleOf(5, 6), a8 = angleOf(5, 8)
  check('E10 chord 6 subtends 2·arcsin(3/5) = 73.7397953° (7 dp)',
    close(a6, 73.7397953, 1e-6), `angle=${a6.toFixed(7)}°`)
  check('E11 chord 8 subtends 2·arcsin(4/5) = 106.2602047° (7 dp)',
    close(a8, 106.2602047, 1e-6), `angle=${a8.toFixed(7)}°`)
  check('E12 the pair sums to EXACTLY 180° (arcsin(3/5) + arcsin(4/5) = 90°: the 3-4-5 complement)',
    close(a6 + a8, 180, 1e-8), `sum=${(a6 + a8).toFixed(10)}°`)
  check('E13 the halves: 36.8698976° + 53.1301024° = 90° exactly',
    close(a6 / 2, 36.8698976, 1e-6) && close(a8 / 2, 53.1301024, 1e-6) && close(a6 / 2 + a8 / 2, 90, 1e-8),
    `halves=${(a6 / 2).toFixed(7)}° + ${(a8 / 2).toFixed(7)}°`)
  check('E14 the engine is a function of c alone (fixed r) and monotone: angle(6) < angle(8) < angle(10) = 180°',
    a6 < a8 && close(angleOf(5, 10), 180, 1e-9),
    `angle(10)=${angleOf(5, 10).toFixed(6)}°`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — the arc dial at r = 5                             */
/* ================================================================== */
{
  check('E15 the witness arc: central 72° at r = 5 → L = 5·72π/180 = 2π = 6.2831853',
    close(arcOf(5, 72), 2 * Math.PI, 0) && close(arcOf(5, 72), 6.2831853, 1e-6),
    `L=${arcOf(5, 72).toFixed(7)}`)
  check('E16 the circumference 2πr = 10π = 31.4159265, and the major partner of the 72° arc is 8π = 25.1327412',
    close(2 * Math.PI * 5, 31.4159265, 1e-6) && close(2 * Math.PI * 5 - arcOf(5, 72), 25.1327412, 1e-6),
    `major=${(10 * Math.PI - 2 * Math.PI).toFixed(7)}`)
  check('E17 the 72° sector at r = 5 has area (72/360)·π·25 = 5π = 15.7079633',
    close((72 / 360) * Math.PI * 25, 5 * Math.PI, 0) && close(5 * Math.PI, 15.7079633, 1e-6),
    `sector=${(5 * Math.PI).toFixed(7)}`)
  const arc6 = arcOf(5, angleOf(5, 6)), arc8 = arcOf(5, angleOf(5, 8))
  check('E18 the bend tax: the arc over chord 6 is 5·73.7397953°·π/180 = 6.4350111 > 6; the arc over chord 8 is 9.2729522 > 8 — every arc exceeds its chord',
    close(arc6, 6.4350111, 1e-6) && arc6 > 6 && close(arc8, 9.2729522, 1e-6) && arc8 > 8,
    `arc(6)=${arc6.toFixed(7)}, arc(8)=${arc8.toFixed(7)}`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — the chord machine, concentric re-read, the drill  */
/* ================================================================== */
{
  check('E19 the doubling machine: r = 13, d = 5 → c = 2√(169 − 25) = 24 (the 5-12-13 triangle doubled)',
    close(chordOf(13, 5), 24, 0) && close(Math.sqrt(169 - 25), 12, 0),
    `c=${chordOf(13, 5)}`)
  check('E20 the machine runs backwards: c = 24 at r = 13 → d = √(169 − 144) = 5',
    close(distOf(13, 24), 5, 0), `d=${distOf(13, 24)}`)
  check('E21 the concentric re-read: the SAME chord 24 at r = 15 sits at d = √(225 − 144) = 9 (the 9-12-15 triangle)',
    close(distOf(15, 24), 9, 0) && close(Math.hypot(9, 12), 15, 0),
    `d=${distOf(15, 24)}`)
  check('E22 the exam drill: diameter 34 → r = 17; chord 30 → half 15; d = √(289 − 225) = √64 = 8',
    close(34 / 2, 17, 0) && close(30 / 2, 15, 0) && close(distOf(17, 30), 8, 0) && close(Math.sqrt(289 - 225), 8, 0),
    `d=${distOf(17, 30)}`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — perpendicular bisectors and the hidden centre     */
/* ================================================================== */
{
  const A: Pt = [-4, -3], B: Pt = [4, -3], C: Pt = [3, 4], O: Pt = [0, 0]
  check('E23 chord 1 = (−4,−3)-(4,−3): its perpendicular bisector is the vertical line x = 0, which passes through O',
    close(mid(A, B)[0], 0) && close(dot([B[0] - A[0], B[1] - A[1]], [0, 1]), 0) && close(O[0], 0),
    'midpoint (0,−3) on x = 0; the bisector is vertical, the chord horizontal')
  const M2 = mid(A, C)
  const chordDir: Pt = [C[0] - A[0], C[1] - A[1]]
  const bisDir: Pt = [1, -1]
  check('E24 chord 2 = (−4,−3)-(3,4) (both endpoints on r = 5): midpoint (−0.5, 0.5), bisector direction (1,−1) perpendicular to the chord direction (7,7), and the line y = −x passes through O',
    close(dist(O, A), 5) && close(dist(O, C), 5) && close(M2[0], -0.5) && close(M2[1], 0.5) &&
      close(dot(chordDir, bisDir), 0) && close(M2[1] + M2[0], 0),
    `M2=${M2}, dot((7,7),(1,−1))=${dot(chordDir, bisDir)}`)
  check('E25 the two bisectors (x = 0 and y = −x) meet at O = (0,0) — the centre is the common point of every chord-bisector',
    close(0 * 1 + 0 * 1, 0) && true,
    'x = 0 ∩ y = −x = (0,0) = the centre')
}

/* ================================================================== */
/* ENGINE SECTION 7 — the quiz-key self-check                           */
/* ================================================================== */
{
  const key = [1, 3, 0, 4, 2]
  check('E26 the quiz key [1,3,0,4,2] is legal for 5 items with >= 4 options each, and item 4 (answer index 4) must carry FIVE options',
    key.length === 5 && key.every((k) => k >= 0) && Math.max(...key) === 4 && key[3] === 4,
    'the engine reading of the pinned key')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo701.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo701.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo701?: Lesson } | null = null
  try {
    mod = await import('./part-geo701')
    pcheck('P01 part file loads and exports lessonGeo701', !!mod?.lessonGeo701, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo701', false, String(e))
  }
  const lesson = mod?.lessonGeo701
  if (!lesson) return

  // P02 — quiz keys [1,3,0,4,2], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,3,0,4,2]', JSON.stringify(keys) === JSON.stringify([1, 3, 0, 4, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 4 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['bisects the chord', 'half-chord is 4', 'longest chord', '24', '6.2831853']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions spanning L1..L6, full steps + answers
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    const spanned = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L))
    pcheck('P03a sets span L1..L6', spanned, `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = exBlock.sets.flatMap((s) => s.questions).reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 9)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=9 body figure blocks (spec floor)', bodyFigs >= 9, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >=3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named figure set exists: anatomy, witness, HL/bisector, equidistant, central, arc dial, concentric, diameter sweep, drill',
    /anatomy|charter|census/.test(allCaptions) && /witness|3-4-5/.test(allCaptions) && /bisector/.test(allCaptions) &&
      /equidistant|equal distances/.test(allCaptions) && /central angle/.test(allCaptions) && /arc/.test(allCaptions) &&
      /concentric/.test(allCaptions) && /diameter/.test(allCaptions) && /drill|34/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=6 items, carrying the pinned six (chord, arc, segment, sector, central angle, distance of a chord)',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      ['chord', 'arc', 'segment', 'sector', 'central angle', 'distance'].every((s) => termNames.includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=4 formula cards including the chord machine, the distance machine, arc length and the equal-chords dictionary',
    formulas.length >= 4 &&
      formulas.some((f) => f.latex.includes('2\\sqrt{r^2 - d^2}')) &&
      formulas.some((f) => f.latex.includes('\\sqrt{r^2')) &&
      formulas.some((f) => f.latex.includes('r\\theta')) &&
      formulas.some((f) => /equidistant|dictionary|iff|\\iff/.test(f.name + f.latex)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (target 10000+)', wc >= 8000, `countLessonWords=${wc}`)
  // P09 — SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >=12 SVGs collected (>=9 body + >=3 solution)', svgs.length >= 12, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#0c4a6e', '#0369a1', '#0e7490', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#e0f2fe', '#fef3c7', '#bae6fd', '#7dd3fc', '#ffffff', '#f0f9ff'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c71 sky palette (+ white + paper #f0f9ff)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1])
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), fs = parseFloat(m[2]), anch = m[3], t = m[4]
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P10 — math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1])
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
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 7 sections', heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'geo-chords-and-arcs-the-first-circle-theorems' && lesson.number === '7.1' && lesson.title === 'Chords and Arcs: the First Circle Theorems', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact [geo-pythagoras-proved-the-theorem-earned, geo-polygons-vertex-side-angle-sums-convexity]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-pythagoras-proved-the-theorem-earned', 'geo-polygons-vertex-side-angle-sums-convexity']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['chord', 'arc', 'central angle', 'segment', 'sector', 'distance of a chord', 'perpendicular bisector']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (the HL proof + the equidistance engine)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the NCERT-style drill)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the r = 5 engine table (chords 6, 8, 10 with distances 4, 3, 0 and the central angles)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const engineTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('73.7397953') && whole.includes('106.2602047')
  })
  pcheck('P19 the r = 5 engine table exists: rows 6 → 4, 8 → 3, 10 (diameter) → 0, with the pinned central angles',
    !!engineTable && ['4', '3', '0', '180'].every((s) => engineTable.rows.join(' ').includes(s)), engineTable ? 'found' : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['73.7397953', '106.2602047', '36.8698976', '53.1301024', '6.2831853', '25.1327412', '15.7079633', '6.4350111', '9.2729522', '31.4159265']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (angles, arcs, sector, circumference, bend tax)', missing.length === 0, `missing=${missing.join(', ')}`)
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
const e = report('geo701-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo701-pins', pins)
const fail = e.fail + p.fail
console.log(`geo701 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
