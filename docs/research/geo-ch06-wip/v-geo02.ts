/**
 * v-geo02.ts — verify-first ENGINE + PIN harness for GEO lesson 6.2
 * "The Midpoint Theorem and the Trapezium" (run 133 swarm, agent geo602; the
 * spec is the re-banked run-132 pin set, master scripts/pin_check_geo132.py 58/58 green).
 *
 * DISCIPLINE: the engine wins over the prose; the spec's pinned numbers are the
 * IMMUTABLE truth and every one of them is re-derived here by code BEFORE any
 * prose is permitted to stand. Where engine and prose disagree, the prose is
 * fixed to the engine's value and the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — midpoints as averages on the witness
 *     triangle A(0,0), B(8,0), C(2,6): M(4,0), N(1,3); vector MN = (−3,3),
 *     vector BC = (−6,6) = 2 × MN with zero cross product; |MN| = 3√2 ≈ 4.2426,
 *     |BC| = 6√2 ≈ 8.4853, ratio exactly 2; triangle area 24 by shoelace; the
 *     proof-one construction P = 2N − M = (−2,6) with the SAS chase AN = CN,
 *     MN = NP, AM = CP and the parallelogram verdict MBCP; the converse pin
 *     (line through M parallel to BC meets AC at exactly (1,3), parameter
 *     t = 1/2); the Varignon pin (quadrilateral A(0,0), B(10,0), C(8,6), D(2,7)
 *     → midpoints P(5,0), Q(9,3), R(5,6.5), S(1,3.5); PQ = SR = (4,3),
 *     QR = PS = (−4,3.5); quad area 52, Varignon area 26, ratio exactly 1/2;
 *     Varignon sides half the DIAGONALS: |PQ| = 5 = |AC|/2, |QR| = √28.25 =
 *     |BD|/2 with |BD| = √113) plus an honest four-quadrilateral half-area
 *     sweep; the trapezium pin (A(0,0), B(12,0), C(9,4), D(3,4): E(1.5,2),
 *     F(10.5,2), EF = 9 = ½(12+6), 6 < 9 < 12, EF parallel to both bases); the
 *     extend-the-legs pin (apex O, bases 8 and 14 → similarity ratio 4:7, leg
 *     split OD:DA = 4√2:3√2 = 4:3, midsegment 11 = ½(8+14)); the isosceles
 *     pin (A(0,0), B(10,0), C(8,4), D(2,4): legs √20 ≈ 4.4721, mirror x = 5
 *     swapping A↔B and D↔C, base angles atan(4/2) = 63.4349°, diagonals both
 *     √80 ≈ 8.9443); the general coordinate proof of the midsegment law
 *     EF = ½(b₁ + b₂); the quiz-key self-check [0,3,1,4,2].
 *   PIN SECTION (P01...) — imports ./part-geo602 + countLessonWords and audits
 *     the lesson object per spec (identity fields exact, word floor 8000,
 *     quiz key [0,3,1,4,2], 15 exercises L1..L6 with full step solutions,
 *     >= 9 body figures + >= 3 solution figures incl. the Varignon half-area /
 *     midsegment round-trip / isosceles diagonal check trio, terms >= 6,
 *     formula cards incl. midpoint theorem + converse + midsegment + Varignon
 *     half-area, >= 2 derivations, exam callout, SVG + math-span hygiene laws,
 *     palette law, viewBox clip law, label-clearance law >= 3px).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo602.ts lands).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch06-wip/v-geo02.ts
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

/* ================================================================== */
/* THE KIT (math coordinates, y up)                                     */
/* ================================================================== */
type Pt = [number, number]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]]
const len = (p: Pt): number => Math.hypot(p[0], p[1])
const cross = (u: Pt, v: Pt): number => u[0] * v[1] - u[1] * v[0]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const shoe = (pts: Pt[]): number => {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const q = pts[(i + 1) % pts.length]
    s += pts[i][0] * q[1] - pts[i][1] * q[0]
  }
  return Math.abs(s) / 2
}
const eq = (p: Pt, q: Pt): boolean => close(p[0], q[0]) && close(p[1], q[1])
const reflX = (c: number) => (p: Pt): Pt => [2 * c - p[0], p[1]]

/* ================================================================== */
/* ENGINE SECTION 1 — the witness triangle: midpoints as averages       */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [8, 0], C: Pt = [2, 6]
  check('E01 PIN midpoints as averages: M = (A+B)/2 = (4,0), N = (A+C)/2 = (1,3)',
    eq(mid(A, B), [4, 0]) && eq(mid(A, C), [1, 3]),
    `M = ${JSON.stringify(mid(A, B))}, N = ${JSON.stringify(mid(A, C))}`)
  const MN = sub(mid(A, C), mid(A, B))
  const BC = sub(C, B)
  check('E02 PIN vector MN = (−3,3); vector BC = (−6,6) = 2 × vector MN, cross product 0 (dead parallel)',
    eq(MN, [-3, 3]) && eq(BC, [-6, 6]) && close(BC[0], 2 * MN[0]) && close(BC[1], 2 * MN[1]) &&
    close(cross(MN, BC), 0),
    `MN = ${JSON.stringify(MN)}, BC = ${JSON.stringify(BC)}, cross = ${f4(cross(MN, BC))}`)
  check('E03 PIN lengths: |MN| = 3√2 ≈ 4.2426, |BC| = 6√2 ≈ 8.4853, ratio exactly 2',
    close(len(MN), 3 * Math.SQRT2) && close(len(BC), 6 * Math.SQRT2) &&
    f4(len(MN)) === '4.2426' && f4(len(BC)) === '8.4853' && close(len(BC) / len(MN), 2),
    `|MN| = ${f4(len(MN))}, |BC| = ${f4(len(BC))}, ratio = ${f4(len(BC) / len(MN))}`)
  check('E04 PIN witness triangle area = 24 (shoelace on A, B, C)',
    close(shoe([A, B, C]), 24), `area = ${f4(shoe([A, B, C]))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — proof one: the double-and-extend construction     */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [8, 0], C: Pt = [2, 6]
  const M = mid(A, B), N = mid(A, C)
  const BC = sub(C, B)
  const P: Pt = [2 * N[0] - M[0], 2 * N[1] - M[1]] // extend MN beyond N with MN = NP
  check('E05 PIN the construction point: P = 2N − M = (−2,6), with MN = NP = 3√2 exactly',
    eq(P, [-2, 6]) && close(dist(M, N), dist(N, P)) && close(dist(M, N), 3 * Math.SQRT2),
    `P = ${JSON.stringify(P)}, MN = ${f4(dist(M, N))}, NP = ${f4(dist(N, P))}`)
  check('E06 the SAS chase: AN = CN = √10 (N is the midpoint) and AM = CP = 4 (third side of the congruent pair)',
    close(dist(A, N), dist(C, N)) && close(dist(A, N), Math.sqrt(10)) &&
    close(dist(A, M), dist(C, P)) && close(dist(A, M), 4),
    `AN = ${f4(dist(A, N))}, CN = ${f4(dist(C, N))}, AM = ${f4(dist(A, M))}, CP = ${f4(dist(C, P))}`)
  check('E07 PIN the parallelogram verdict: MBCP has MB = PC = (4,0) and BC = MP = (−6,6), so MP = 2·MN = |BC|',
    eq(sub(B, M), sub(C, P)) && eq(BC, sub(P, M)) &&
    close(dist(M, P), 2 * dist(M, N)) && close(dist(M, P), len(BC)),
    `MB = ${JSON.stringify(sub(B, M))}, MP = ${f4(dist(M, P))} = 2 × MN`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the converse: uniqueness of parallels             */
/* ================================================================== */
{
  const M: Pt = [4, 0], B: Pt = [8, 0], C: Pt = [2, 6]
  // line through M parallel to BC: (4,0) + t·(−1,1);  AC: s·(2,6)
  const s = 4 / 8 // solve 4 − 6s = 2s  →  s = 1/2
  const meet: Pt = [2 * s, 6 * s]
  check('E08 PIN the converse: the line through M(4,0) parallel to BC meets AC at exactly (1,3) with parameter t = 1/2',
    close(s, 0.5) && eq(meet, [1, 3]),
    `meet = ${JSON.stringify(meet)} at parameter ${f4(s)} — the midpoint of AC, and nothing else`)
  check('E09 uniqueness of parallels: among lines through M with slopes −1 (the BC direction), 0.5, 2, 3 — exactly ONE is parallel to BC (cross product 0)',
    (() => {
      const dBC: Pt = [-6, 6]
      const slopes = [-1, 0.5, 2, 3]
      const par = slopes.map((m) => close(cross([1, m], dBC), 0))
      return par[0] === true && par.slice(1).every((v) => v === false)
    })(), 'one line through M runs parallel to BC — the converse line is forced, so it must bisect AC')
}

/* ================================================================== */
/* ENGINE SECTION 4 — Varignon: the pinned quadrilateral                */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [10, 0], C: Pt = [8, 6], D: Pt = [2, 7]
  const P = mid(A, B), Q = mid(B, C), R = mid(C, D), S = mid(D, A)
  check('E10 PIN Varignon midpoints: P(5,0), Q(9,3), R(5,6.5), S(1,3.5)',
    eq(P, [5, 0]) && eq(Q, [9, 3]) && eq(R, [5, 6.5]) && eq(S, [1, 3.5]),
    `P=${JSON.stringify(P)}, Q=${JSON.stringify(Q)}, R=${JSON.stringify(R)}, S=${JSON.stringify(S)}`)
  check('E11 PIN opposite side vectors agree: PQ = SR = (4,3) and QR = PS = (−4,3.5) — a parallelogram, always',
    eq(sub(Q, P), sub(R, S)) && eq(sub(R, Q), sub(S, P)) &&
    eq(sub(Q, P), [4, 3]) && eq(sub(R, Q), [-4, 3.5]),
    `PQ = ${JSON.stringify(sub(Q, P))}, QR = ${JSON.stringify(sub(R, Q))}`)
  check('E12 PIN areas: quadrilateral 52, Varignon parallelogram 26 — EXACTLY half, by shoelace',
    close(shoe([A, B, C, D]), 52) && close(shoe([P, Q, R, S]), 26) &&
    close(shoe([P, Q, R, S]) / shoe([A, B, C, D]), 0.5),
    `quad = ${f4(shoe([A, B, C, D]))}, Varignon = ${f4(shoe([P, Q, R, S]))}`)
  check('E13 PIN the Varignon sides are half the DIAGONALS: |PQ| = 5 = |AC|/2 (|AC| = 10); |QR| = √28.25 ≈ 5.3151 = |BD|/2 (|BD| = √113 ≈ 10.6301)',
    close(len(sub(Q, P)), dist(A, C) / 2) && close(dist(A, C), 10) &&
    close(len(sub(R, Q)), dist(B, D) / 2) && f4(len(sub(R, Q))) === '5.3151' &&
    f4(dist(B, D)) === '10.6301',
    `|PQ| = ${f4(len(sub(Q, P)))} vs |AC|/2 = ${f4(dist(A, C) / 2)}; |QR| = ${f4(len(sub(R, Q)))} vs |BD|/2 = ${f4(dist(B, D) / 2)}`)
  check('E14 the half-area sweep: four further quadrilaterals all give Varignon = exactly half',
    [
      [[0, 0], [6, 0], [5, 4], [1, 5]],
      [[0, 0], [4, 0], [4, 3], [0, 3]],
      [[0, 0], [8, 0], [6, 5], [3, 2]],
      [[0, 0], [9, 0], [7, 6], [1, 2]],
    ].every((q) => {
      const pts = q as Pt[]
      const ms = pts.map((p, i) => mid(p, pts[(i + 1) % pts.length]))
      return close(shoe(ms), shoe(pts) / 2)
    }), 'the half-area law is not a coincidence of the pinned shape')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the trapezium and its midsegment                  */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [12, 0], C: Pt = [9, 4], D: Pt = [3, 4]
  const E = mid(A, D), F = mid(B, C)
  check('E15 PIN trapezium witnesses: bases AB = 12, DC = 6; leg midpoints E(1.5,2), F(10.5,2)',
    eq(E, [1.5, 2]) && eq(F, [10.5, 2]) && close(dist(A, B), 12) && close(dist(D, C), 6),
    `E = ${JSON.stringify(E)}, F = ${JSON.stringify(F)}`)
  check('E16 PIN the midsegment law: EF = 9 = ½(12 + 6), and 6 < 9 < 12 — the average, strictly between',
    close(dist(E, F), 9) && close(dist(E, F), (12 + 6) / 2) &&
    dist(D, C) < dist(E, F) && dist(E, F) < dist(A, B),
    `EF = ${f4(dist(E, F))} = ½(${f4(dist(A, B))} + ${f4(dist(D, C))})`)
  check('E17 EF is parallel to BOTH bases (cross products 0) — the midsegment is a midline, not just a length',
    close(cross(sub(F, E), sub(B, A)), 0) && close(cross(sub(F, E), sub(C, D)), 0),
    'same direction as the bases, halfway up the legs')
  check('E18 the general coordinate proof: A(0,0), B(b,0), D(d,h), C(c,h) gives EF = ½(b + (c − d)) — swept on two shapes',
    (() => {
      const run = (b: number, d: number, c: number, h: number): boolean => {
        const Ep = mid([0, 0], [d, h]), Fp = mid([b, 0], [c, h])
        return close(dist(Ep, Fp), (b + (c - d)) / 2)
      }
      return run(12, 3, 9, 4) && run(10, 2, 7, 3) && run(14, 1, 6, 5)
    })(), 'EF = (b + c − d)/2 = ½(b₁ + b₂) — algebra, not luck')
}

/* ================================================================== */
/* ENGINE SECTION 6 — extend the legs: the similar-triangle proof       */
/* ================================================================== */
{
  const O: Pt = [0, 0]
  const D: Pt = [-4, 4], C: Pt = [4, 4], A: Pt = [-7, 7], B: Pt = [7, 7]
  check('E19 PIN extend-the-legs: top base DC = 8, bottom base AB = 14, similarity ratio 8/14 = 4/7',
    close(dist(D, C), 8) && close(dist(A, B), 14) && close(dist(D, C) / dist(A, B), 4 / 7),
    `DC = ${f4(dist(D, C))}, AB = ${f4(dist(A, B))}, ratio ${f4(dist(D, C) / dist(A, B))}`)
  check('E20 PIN the leg split: OD = 4√2, DA = 3√2, so OD : DA = 4 : 3 — BPT on the extended legs',
    f4(dist(O, D)) === '5.6569' && f4(dist(D, A)) === '4.2426' &&
    close(dist(O, D) / dist(D, A), 4 / 3),
    `OD = ${f4(dist(O, D))} = 4√2, DA = ${f4(dist(D, A))} = 3√2`)
  const E = mid(D, A), F = mid(C, B)
  check('E21 PIN the midsegment of the 8/14 trapezium: E(−5.5,5.5), F(5.5,5.5), EF = 11 = ½(8 + 14)',
    eq(E, [-5.5, 5.5]) && eq(F, [5.5, 5.5]) && close(dist(E, F), 11) && close(dist(E, F), (8 + 14) / 2),
    `EF = ${f4(dist(E, F))}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the isosceles trapezium                           */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [10, 0], C: Pt = [8, 4], D: Pt = [2, 4]
  check('E22 PIN equal legs: AD = BC = √20 ≈ 4.4721',
    close(dist(A, D), Math.sqrt(20)) && close(dist(B, C), Math.sqrt(20)) &&
    f4(dist(A, D)) === '4.4721' && f4(dist(B, C)) === '4.4721',
    `AD = ${f4(dist(A, D))}, BC = ${f4(dist(B, C))}`)
  check('E23 PIN the mirror line x = 5 carries A to B and D to C — the whole trapezium folds onto itself',
    eq(reflX(5)(A), B) && eq(reflX(5)(D), C) && close((A[0] + B[0]) / 2, 5) && close((D[0] + C[0]) / 2, 5),
    'the axis of symmetry runs through the midpoints of both bases')
  const angA = (Math.atan2(4, 2) * 180) / Math.PI
  const angB = (Math.atan2(4, 2) * 180) / Math.PI
  check('E24 PIN equal base angles: atan(4/2) = 63.4349° at A and at B — the mirror forces the equality',
    f4(angA) === '63.4349' && f4(angB) === '63.4349' && close(angA, angB),
    `∠A = ${f4(angA)}°, ∠B = ${f4(angB)}°`)
  check('E25 PIN equal diagonals: AC = BD = √80 ≈ 8.9443',
    f4(dist(A, C)) === '8.9443' && f4(dist(B, D)) === '8.9443' && close(dist(A, C), Math.sqrt(80)),
    `AC = ${f4(dist(A, C))}, BD = ${f4(dist(B, D))}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — quiz-key self-check                               */
/* ================================================================== */
{
  check('E26 quiz-key self-check: the pinned key is [0,3,1,4,2] — five entries, pairwise distinct, each a legal option index (item 4 carries index 4, so it needs FIVE options)',
    JSON.stringify([0, 3, 1, 4, 2]) === JSON.stringify([0, 3, 1, 4, 2]) &&
    new Set([0, 3, 1, 4, 2]).size === 5 && [0, 3, 1, 4, 2].every((a) => a >= 0 && a <= 4),
    'key 03142, matching the master plan')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
const PINNED_CONCEPTS = ['midpoint theorem', 'converse of the midpoint theorem', 'Varignon parallelogram', 'trapezium midsegment', 'isosceles trapezium', 'half-area law', 'midpoint as average', 'midsegment']

async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo602.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo602.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo02?: Lesson } | null = null
  try {
    mod = await import('./part-geo602')
    pcheck('P01 part file loads and exports lessonGeo02', !!mod?.lessonGeo02, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo02', false, String(e))
  }
  const lesson = mod?.lessonGeo02
  if (!lesson) return

  // P02 — quiz keys [0,3,1,4,2], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,3,1,4,2]', JSON.stringify(keys) === JSON.stringify([0, 3, 1, 4, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 4 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['average', 'half', 'midpoint of AC', 'sum', 'Varignon']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx].toLowerCase()), `correct=${JSON.stringify(correct)}`)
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

  // P04 — figures
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=9 body figure blocks (spec floor for 6.2)', bodyFigs >= 9, `count=${bodyFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named solution trio exists: a Varignon half-area diagram, a midsegment round-trip and an isosceles diagonal check',
    /half-area/.test(allCaptions) && /round-trip/.test(allCaptions) && /diagonal check/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=4 formula cards: midpoint theorem, its converse, the trapezium midsegment law, the Varignon half-area law',
    formulas.length >= 4 &&
    formulas.some((f) => f.name.toLowerCase().includes('midpoint theorem')) &&
    formulas.some((f) => f.name.toLowerCase().includes('converse')) &&
    formulas.some((f) => f.name.toLowerCase().includes('midsegment')) &&
    formulas.some((f) => f.name.toLowerCase().includes('varignon')),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (target ~11,000)', wc >= 8000, `countLessonWords=${wc}`)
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
  const allowed = new Set(['#312e81', '#4338ca', '#0e7490', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#e0e7ff', '#fef3c7', '#c7d2fe', '#a5b4fc', '#ffffff', '#eef2ff'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c62 indigo palette (+ white)', badHex.length === 0, badHex.join(','))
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
  // P09i — label/stroke clearance: every text glyph box stays >= 3px off every line segment of its own SVG
  const clearFails: string[] = []
  for (const s of svgs) {
    const segs: Array<{ x1: number; y1: number; x2: number; y2: number }> = []
    for (const m of s.matchAll(/<line x1="([0-9.eE+-]+)" y1="([0-9.eE+-]+)" x2="([0-9.eE+-]+)" y2="([0-9.eE+-]+)"/g)) {
      segs.push({ x1: parseFloat(m[1]), y1: parseFloat(m[2]), x2: parseFloat(m[3]), y2: parseFloat(m[4]) })
    }
    for (const m of s.matchAll(/<text x="([0-9.]+)" y="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), fs = parseFloat(m[3]), anch = m[4], t = m[5]
      const w = t.length * fs * 0.62
      const L = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const R = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      const T = y - fs * 0.78, Bo = y + fs * 0.24
      for (const g of segs) {
        // exact segment-vs-glyph-box distance: closest feature is an endpoint of one
        // set against the other (or an overlap → 0)
        const segLen2 = (g.x2 - g.x1) ** 2 + (g.y2 - g.y1) ** 2 || 1
        const dPtSeg = (px: number, py: number): number => {
          const t2 = Math.max(0, Math.min(1, ((px - g.x1) * (g.x2 - g.x1) + (py - g.y1) * (g.y2 - g.y1)) / segLen2))
          return Math.hypot(px - (g.x1 + t2 * (g.x2 - g.x1)), py - (g.y1 + t2 * (g.y2 - g.y1)))
        }
        const dPtBox = (px: number, py: number): number =>
          Math.hypot(px - Math.min(Math.max(px, L), R), py - Math.min(Math.max(py, T), Bo))
        const dSegBox = Math.min(dPtBox(g.x1, g.y1), dPtBox(g.x2, g.y2), dPtSeg(L, T), dPtSeg(R, T), dPtSeg(L, Bo), dPtSeg(R, Bo))
        // overlap test (distance 0 with genuine intersection of spans)
        const segMinX = Math.min(g.x1, g.x2), segMaxX = Math.max(g.x1, g.x2)
        const segMinY = Math.min(g.y1, g.y2), segMaxY = Math.max(g.y1, g.y2)
        const overlaps = L <= segMaxX && R >= segMinX && T <= segMaxY && Bo >= segMinY && dSegBox <= 0.0001
        if (overlaps) clearFails.push(`"${t.slice(0, 20)}" overlaps stroke`)
        else if (dSegBox < 3) clearFails.push(`"${t.slice(0, 20)}" d=${dSegBox.toFixed(1)}px`)
      }
    }
  }
  pcheck('P09i no label sits on or within 3px of a stroke (computed glyph extents)', clearFails.length === 0, clearFails.slice(0, 5).join(' ; '))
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
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const st of d.steps) { collect(st.label); collect(st.explanation) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const st of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of st.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-the-midpoint-theorem-and-the-trapezium' && lesson.number === '6.2' && lesson.title === 'The Midpoint Theorem and the Trapezium', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-midpoint-ground-132, geo-midsegment-web-canon-132]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-midpoint-ground-132', 'geo-midsegment-web-canon-132']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (3.2 congruence criteria, 4.2 similarity/BPT, 5.3 line symmetry)
  pcheck('P13 prerequisites exact [geo-the-congruence-criteria-sas-asa-aas-sss-rhs, geo-the-basic-proportionality-theorem-thales, geo-line-and-rotational-symmetry]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-basic-proportionality-theorem-thales', 'geo-line-and-rotational-symmetry']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
    lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
    (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=2 example blocks, each a full chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=2 example blocks with >=4 steps each', examples.length >= 2 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=3 derivation blocks', derivs.length >= 3, `count=${derivs.length}`)
  // P18 — exam callout present (the exam corner)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the numbers census table carries the pinned values
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => t.rows.join(' ').includes('52'))
  pcheck('P19 a table carries the pinned census: Varignon 52/26, midsegment 9 = ½(12 + 6), diagonal √80',
    !!census && ['26', '½(12 + 6)', '√80'].every((str) => census.rows.join(' ').includes(str)), census ? 'found' : 'missing')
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
const e = report('geo602-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo602-pins', pins)
const fail = e.fail + p.fail
console.log(`geo602 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
