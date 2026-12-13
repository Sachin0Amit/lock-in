import { chapter2 } from '../src/data/library/books/mathematics/coordinate-geometry/ch-02'
import { coordinateGeometry } from '../src/data/library/books/mathematics/coordinate-geometry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'

export {}

/**
 * verify-book6-ch02.ts — the chapter verifier for COORDINATE GEOMETRY
 * (book #6 of the Mathematics shelf), chapter 2 "Straight Lines" (CLOSED
 * COMPLETE by the maths lane RUNS 150-152, 2026-12-10/11 — five lessons,
 * the whole-chapter swarm; seat C orchestrator-written at RUN 152).
 *
 *   (S1) 2.1 engines + pins      (S2) 2.2 engines + pins
 *   (S3) 2.3 engines + pins      (S4) 2.4 engines + pins
 *   (S5) 2.5 engines + pins
 *   (Z)  the shipped-chapter census + whole-library disjointness
 *
 * The RE-KEYED quiz keys (RUN 151, FIRST-SHIPPED-STANDS after the exam-gap
 * lane's statistics ch.3 shipped the originals, 2.2 re-keyed again at RUN 153
 * after the cs B-trees lesson took 42311): 32042 / 42321 / 40113 /
 * 43104 / 43121. The part harnesses (v-cg151 93/93 + v-cg204 41/41 +
 * v-cg203 80/80 = 214/214) validated the WIP parts; this verifier RE-READS
 * THE SHIPPED CHAPTER (ch-02.ts as assembled) and re-runs each seat's
 * engine witnesses + the full Z census, including the whole-library quiz-key
 * disjointness for the five re-keyed keys.
 */

let pass = 0
let fail = 0
const chk = (name: string, ok: boolean, got?: unknown) => {
  if (ok) pass++
  else {
    fail++
    console.log(`  FAIL  ${name}${got !== undefined ? ` (got ${JSON.stringify(got)})` : ''}`)
  }
}

const quizKey = (l: Lesson): string => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
  return qb ? qb.items.map((i) => i.answer).join('') : 'none'
}
const exerciseCensus = (l: Lesson): { n: number; ladder: string; solFigs: number } => {
  const ex = l.blocks.find((b) => b.kind === 'exercises') as unknown as { sets?: Array<{ level: string; questions: Array<{ figures?: unknown[] }> }> } | undefined
  let n = 0
  let solFigs = 0
  const ladder: Record<string, number> = {}
  if (ex?.sets) for (const s of ex.sets) { ladder[s.level] = s.questions.length; n += s.questions.length; for (const q of s.questions) solFigs += (q.figures ?? []).length }
  return { n, ladder: JSON.stringify(ladder), solFigs }
}
const bodyFigs = (l: Lesson): number => l.blocks.filter((b) => b.kind === 'figure').length
const collectSvgs = (l: Lesson): string[] => {
  const out: string[] = []
  for (const b of l.blocks as unknown as Array<{ kind: string; svg?: string; sets?: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }>) {
    if (b.kind === 'figure' && b.svg) out.push(b.svg)
    if (b.kind === 'exercises') for (const s of b.sets ?? []) for (const q of s.questions) for (const f of q.figures ?? []) out.push(f.svg)
    if ((b.kind === 'example') && (b as unknown as { figures?: Array<{ svg: string }> }).figures) for (const f of (b as unknown as { figures: Array<{ svg: string }> }).figures) out.push(f.svg)
  }
  return out
}
const jsonOf = (x: unknown): string => JSON.stringify(x)

const seatHead = (tag: string, l: Lesson, id: string, number: string, title: string, key: string) => {
  console.log(`${tag} — ${number} ${title}`)
  chk(`${tag} id`, l.id === id, l.id)
  chk(`${tag} number`, l.number === number, l.number)
  chk(`${tag} title verbatim`, l.title === title, l.title)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk(`${tag} word floor >= 8600`, w >= 8600, String(w))
  chk(`${tag} quiz key ${key} (re-keyed)`, quizKey(l) === key, quizKey(l))
  chk(`${tag} body figures >= 8`, bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk(`${tag} exercises 15 ladder`, c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk(`${tag} solution figures >= 3`, c.solFigs >= 3, String(c.solFigs))
  return jsonOf(l)
}

console.log('S1 — 2.1 Slope and the Forms of a Line’s Equation (cg201)')
{
  const s = seatHead('S1', chapter2.lessons[0], 'cg-line-slope-and-the-forms-of-its-equation', '2.1', 'Slope and the Forms of a Line’s Equation', '32042')
  chk('S1 pin: slope witnesses 4/3 and −2/3', s.includes('4/3') && s.includes('−2/3'))
  chk('S1 pin: point-slope 4x − 3y + 2 = 0', s.includes('4x − 3y + 2 = 0'))
  chk('S1 pin: intercept 2x + 3y − 12 = 0, cuts (6, 0) and (0, 4)', s.includes('2x + 3y − 12 = 0') && s.includes('(6, 0)') && s.includes('(0, 4)'))
  chk('S1 pin: slope-intercept −(2/3)x + 4', s.includes('−(2/3)x + 4'))
  chk('S1 pin: normal 12/5 = 2.4000000; 2x+3y p = 3.3282012', s.includes('2.4000000') && s.includes('3.3282012'))
  chk('S1 pin: normal cos/sin 0.5547002 / 0.8320503', s.includes('0.5547002') && s.includes('0.8320503'))
  chk('S1 pin: parametric (4.5, 7.3301270) and opposite (−0.5, −1.3301270)', s.includes('7.3301270') && s.includes('−1.3301270'))
  chk('S1 pin: collinear (7, 10)', s.includes('(7, 10)'))
  chk('S1 pin: perp slope product −1', s.includes('−1'))
  chk('S1 equation tags (2.1)-(2.6)', ['(2.1)', '(2.2)', '(2.3)', '(2.4)', '(2.5)', 'tag{2.6}'].every((t) => s.includes(t)))
}

console.log('S2 — 2.2 Angles, Distances and Concurrency (cg202)')
{
  const s = seatHead('S2', chapter2.lessons[1], 'cg-angles-distances-and-concurrency', '2.2', 'Angles, Distances and Concurrency', '42321')
  chk('S2 pin: tan 45° on slopes 2 and −3', s.includes('45°'))
  chk('S2 pin: d((1,2), L) = 1/5 = 0.2000000', s.includes('0.2000000'))
  chk('S2 pin: d((3,4), 3x−4y−8=0) = 3', s.includes('3x − 4y − 8 = 0'))
  chk('S2 pin: parallel gap 9/5 = 1.8000000', s.includes('1.8000000'))
  chk('S2 pin: foot (28/25, 54/25) = (1.12, 2.16); image (31/25, 58/25) = (1.24, 2.32)', s.includes('1.12') && s.includes('2.16') && s.includes('1.24') && s.includes('2.32'))
  chk('S2 pin: sides −15 vs +22 opposite', s.includes('−15') && s.includes('22'))
  chk('S2 pin: concurrency I(3/5, 8/5) with 3x + 2y − 5 = 0', s.includes('(3/5, 8/5)') && s.includes('3x + 2y − 5 = 0'))
  chk('S2 pin: amplitude band [7/5, 17/5] = [1.4, 3.4]', s.includes('1.4') && s.includes('3.4'))
  chk('S2 pin: λ = 1/25 = 0.04', s.includes('0.04'))
  chk('S2 equation tags (2.7)-(2.12)', ['(2.7)', '(2.8)', '(2.9)', '(2.10)', '(2.11)', '(2.12)'].every((t) => s.includes(t)))
}

console.log('S3 — 2.3 The Family of Lines (cg203, the RUN 152 orchestrator seat)')
{
  const s = seatHead('S3', chapter2.lessons[2], 'cg-the-family-of-lines', '2.3', 'The Family of Lines', '40113')
  chk('S3 pin: pencil through I(3/5, 8/5) = (0.6, 1.6)', s.includes('(3/5, 8/5)') && s.includes('(0.6, 1.6)'))
  chk('S3 pin: expanded member (2+λ)x + (3−λ)y + (λ−6) = 0', s.includes('(2+λ)x + (3−λ)y + (λ−6) = 0'))
  chk('S3 pin: slope machine −(2+λ)/(3−λ); slope 1 impossible (−2 = 3)', s.includes('−(2+λ)/(3−λ)') && s.includes('−2 = 3'))
  chk('S3 pin: fixed point (−1, −1) via a(x+1)+b(y+1); spot checks (1, 1), (2, 3)', s.includes('a(x + 1) + b(y + 1)') && s.includes('(−1, −1)') && s.includes('(2, 3)'))
  chk('S3 pin: centroid G(8/3, 8/3) = (2.6666667, 2.6666667); identity 3·L(G); witness 17', s.includes('2.6666667') && s.includes('3·L(G)') && s.includes('17'))
  chk('S3 pin: sum-zero member 16x − 31y + 40 = 0 at λ = −22/3 with +25/+42/−67', s.includes('16x − 31y + 40 = 0') && s.includes('−22/3') && s.includes('25') && s.includes('−67'))
  chk('S3 pin: farthest λ = 37/24 = 1.5416667 → 85x + 35y − 107 = 0 (coefficients (85/24, 35/24, −107/24))', s.includes('37/24') && s.includes('1.5416667') && s.includes('85x + 35y − 107 = 0') && s.includes('(85/24)x + (35/24)y − (107/24)'))
  chk('S3 pin: distance 13√2/5 = √338/5 = 3.6769553 = |IQ|; 24λ = 37; slopes 7/17, −17/7', s.includes('13√2/5') && s.includes('√338/5') && s.includes('3.6769553') && s.includes('24λ = 37') && s.includes('7/17') && s.includes('−17/7'))
  chk('S3 pin: nearest member 7x − 17y + 23 = 0 at λ = −11/2 (L₁(Q) = 11, L₂(Q) = 2)', s.includes('7x − 17y + 23 = 0') && s.includes('−11/2') && s.includes('L₂(Q) = 2'))
  chk('S3 pin: intercept-sum family → (2, 2) with members 2x+y=6, x+y=4, x+2y=6, x+5y=12, 5x+y=12', s.includes('(2, 2)') && s.includes('b(x − 2) + a(y − 2)') && s.includes('2x + y = 6') && s.includes('x + 5y = 12'))
  chk('S3 pin: slope demand λ = 8 → 10x − 5y + 2 = 0; perp demand λ = 1/2 → 5x + 5y − 11 = 0', s.includes('λ = 8') && s.includes('10x − 5y + 2 = 0') && s.includes('5x + 5y − 11 = 0'))
  chk('S3 pin: distance demand λ² + 10λ − 23 = 0 → λ = −5 ± 4√3 (1.9282032 / −11.9282032; surd identity 169 ∓ 88√3)', s.includes('λ² + 10λ − 23 = 0') && s.includes('−5 ± 4√3') && s.includes('1.9282032') && s.includes('−11.9282032') && s.includes('169 ∓ 88√3'))
  chk('S3 pin: intercept relation 8a + 3b = 5ab with limits x = 3/5, y = 8/5', s.includes('8a + 3b = 5ab') && s.includes('x = 3/5') && s.includes('y = 8/5'))
  chk('S3 equation tags (2.13)-(2.17)', ['(2.13)', '(2.14)', '(2.15)', '(2.16)', '(2.17)'].every((t) => s.includes(t)))
}

console.log('S4 — 2.4 Shifting the Axes: Transformation to Origin (cg204)')
{
  const s = seatHead('S4', chapter2.lessons[3], 'cg-shifting-the-axes-to-the-origin', '2.4', 'Shifting the Axes: Transformation to Origin', '43104')
  chk('S4 pin: shift to (2, 3): (5, 7) → (3, 4); (−1, 1) → (−3, −2)', s.includes('(3, 4)') && s.includes('(−3, −2)'))
  chk('S4 pin: L → 3X + 4Y + 6 = 0; new constant ah+bk+c = 6', s.includes('3X + 4Y + 6 = 0'))
  chk('S4 pin: distance cross-check 6/5 = 1.2 both frames', s.includes('1.2'))
  chk('S4 pin: constant-kill (0, 3) → 3X + 4Y = 0', s.includes('(0, 3)'))
  chk('S4 pin: slope −3/4 invariant', s.includes('−3/4'))
  chk('S4 pin: shifted intercepts (−2, 0) and (0, −1.5)', s.includes('(−2, 0)') && s.includes('−1.5'))
}

console.log('S5 — 2.5 Rotation of Axes and the Invariants (cg205)')
{
  const s = seatHead('S5', chapter2.lessons[4], 'cg-rotation-of-axes-and-the-invariants', '2.5', 'Rotation of Axes and the Invariants', '43121')
  chk('S5 pin: rotate 30°: (4, 2) → (4.4641016, −0.2679492)', s.includes('4.4641016') && s.includes('−0.2679492'))
  chk('S5 pin: x − y = 0 at 45° → Y = 0; (2, 2) reads (2.8284271, 0)', s.includes('2.8284271') && s.includes('0.0000000'))
  chk('S5 pin: x + y = 1 at 45° → X = 0.7071068', s.includes('0.7071068'))
  chk('S5 pin: intercept invariant 25/144 = 0.1736111; rotated intercepts 2.6097871 / 6.1096635', s.includes('25/144') && s.includes('0.1736111') && s.includes('2.6097871') && s.includes('6.1096635'))
  chk('S5 pin: origin distance 12/5 = 2.4000000 invariant', s.includes('2.4000000'))
  chk('S5 pin: cross-term honesty + chapter synthesis (2.1..2.5 named)', s.includes('cross-term') && s.includes('2.1') && s.includes('2.5'))
  chk('S5 handoff: Pair of Straight Lines named', s.includes('Pair of Straight Lines'))
}

console.log('Z — the shipped-chapter census + whole-library disjointness')
{
  chk('Z chapter2 lessons = 5', chapter2.lessons.length === 5, String(chapter2.lessons.length))
  chk('Z chapter2 status complete', chapter2.status === 'complete', chapter2.status)
  chk('Z no plannedLessons on ch.2', !chapter2.plannedLessons || chapter2.plannedLessons.length === 0)
  const chapterWords = chapter2.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z chapter word count: ${chapterWords}`)
  chk('Z chapter closes above 60,000 words', chapterWords > 60000, String(chapterWords))
  const keys = chapter2.lessons.map(quizKey)
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  chk('Z quiz keys RE-KEYED + pairwise distinct', JSON.stringify(keys) === JSON.stringify(['32042', '42321', '40113', '43104', '43121']) && new Set(keys).size === 5, keys.join(','))
  const oldKeys = ['32041', '42310', '43012', '43102', '43120', '42311']
  chk('Z the RETIRED original keys ship nowhere in this chapter', !keys.some((k) => oldKeys.includes(k)), keys.join(','))
  // whole-library disjointness: the five re-keyed keys vs EVERY other shipped quiz key
  const otherKeys: string[] = []
  for (const book of allBooks) {
    if (book.id === 'coordinate-geometry') continue
    for (const c of book.chapters) for (const l of c.lessons) {
      const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
      if (qb) otherKeys.push(qb.items.map((i) => i.answer).join(''))
    }
  }
  console.log(`  Z shipped quiz keys across the library: ${otherKeys.length}`)
  const clash = otherKeys.filter((k) => keys.includes(k))
  chk('Z the five re-keyed keys are disjoint from the whole library', clash.length === 0, JSON.stringify(clash))
  // ch.1 keys untouched
  const ch1 = (coordinateGeometry.chapters[0].lessons as Lesson[]).map(quizKey)
  chk('Z ch.1 keys untouched (43010/40410/42112/23122/14123/13431)', JSON.stringify(ch1) === JSON.stringify(['43010', '40410', '42112', '23122', '14123', '13431']), ch1.join(','))
  // global id uniqueness
  const ids: string[] = []
  for (const book of allBooks) for (const c of book.chapters) for (const l of c.lessons) ids.push(l.id)
  chk('Z global lesson id uniqueness', new Set(ids).size === ids.length, `${ids.length} ids`)
  // book integration
  chk('Z book has 13 chapters', coordinateGeometry.chapters.length === 13, String(coordinateGeometry.chapters.length))
  chk('Z book ch.2 is the shipped chapter2 (5 lessons wired)', coordinateGeometry.chapters[1].lessons.length === 5)
  chk('Z book status in-progress', coordinateGeometry.status === 'in-progress', coordinateGeometry.status)
  chk('Z chapters 3-13 still planned', coordinateGeometry.chapters.slice(2).every((c) => c.status === 'planned'))
  // format laws on the shipped chapter
  const allSvgs = chapter2.lessons.flatMap(collectSvgs)
  let caret = 0
  let asciiMinus = 0
  const minusDetails: string[] = []
  for (const s of allSvgs) {
    if (s.includes('^')) caret++
    const texts = s.match(/<text[^>]*>[\s\S]*?<\/text>/g) ?? []
    for (const t of texts) {
      const clean = t.replace(/stroke-width|stroke-dasharray|font-size|<line|<\/|fill-opacity|stroke-opacity|aria|http/g, '')
      const m = /(^|[\s(=:,\[>])-(\d)/u.exec(clean.replace(/stroke-width|stroke-dasharray|font-size/g, ''))
      if (m) { asciiMinus++; if (minusDetails.length < 8) minusDetails.push(clean.slice(Math.max(0, m.index - 20), m.index + 20)) }
    }
  }
  console.log(`  Z svg count: ${allSvgs.length}`)
  chk('Z svg caret law (no ^ in any svg)', caret === 0, String(caret))
  chk('Z svg minus law (U+2212 for unary minus in text runs)', asciiMinus === 0, JSON.stringify(minusDetails))
  const src = jsonOf(chapter2)
  chk('Z no placeholder markers', !src.includes('TODO') && !src.includes('XXX') && !src.includes('placeholder') && !src.includes('__APPEND__'))
  chk('Z no retired palette hexes (blue/indigo family)', !src.includes('#3b82f6') && !src.includes('#6366f1') && !src.includes('#1d4ed8'))
}

console.log('')
console.log(`============ verify-book6-ch02: ${pass} pass, ${fail} fail ============`)
if (fail > 0) process.exit(1)
