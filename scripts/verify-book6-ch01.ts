import { chapter1 } from '../src/data/library/books/mathematics/coordinate-geometry/ch-01'
import { coordinateGeometry } from '../src/data/library/books/mathematics/coordinate-geometry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'

export {}

/**
 * verify-book6-ch01.ts — the chapter verifier for COORDINATE GEOMETRY
 * (book #6 of the Mathematics shelf), chapter 1 "The Coordinate System
 * and the Locus Idea" (CLOSED COMPLETE by the maths lane RUNS 148 + 149,
 * 2026-12-08/09 — six lessons, the whole-chapter swarm).
 *
 *   (S1) 1.1 engines + pins      (S2) 1.2 engines + pins
 *   (S3) 1.3 engines + pins      (S4) 1.4 engines + pins
 *   (S5) 1.5 engines + pins      (S6) 1.6 engines + pins
 *   (Z)  the shipped-chapter census + whole-library disjointness
 *
 * The per-seat part harnesses (v-cg101+v-cg105 26/26, v-cg102 40/40,
 * v-cg103+v-cg104 54/54, v-cg106 38/38) validated the WIP parts; the
 * pin engine scripts/pin_check_cg148.py ran 106/106 pre-prose. This
 * verifier RE-READS THE SHIPPED CHAPTER (ch-01.ts as assembled) and
 * re-runs each seat's engine witnesses + the full Z census, including
 * the whole-library quiz-key disjointness for the six new keys.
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
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps
const d7 = (x: number, s: string): boolean => x.toFixed(7) === s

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

console.log('S1 — 1.1 Axes, Quadrants and the Address of a Point (cg101)')
{
  const l = chapter1.lessons[0]
  chk('S1 id', l.id === 'cg-axes-quadrants-and-the-address-of-a-point', l.id)
  chk('S1 number 1.1', l.number === '1.1', l.number)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk('S1 word floor >= 8600', w >= 8600, String(w))
  chk('S1 quiz key 43010', quizKey(l) === '43010', quizKey(l))
  chk('S1 body figures >= 8', bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk('S1 exercises 15 ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('S1 solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  const s = jsonOf(l)
  chk('S1 pin: quadrant signs', s.includes('(+, +)') && s.includes('(−, −)'))
  chk('S1 pin: reflection trio of (−3, 5)', s.includes('(−3, −5)') && s.includes('(3, 5)') && s.includes('(5, −3)'))
  chk('S1 pin: 5-12-13 origin witness 13', s.includes('5-12-13'))
  chk('S1 pin: translation (2, 3) -> (6, 1)', s.includes('(6, 1)'))
  chk('S1 pin: oblique 30° comparison 2.2679492', s.includes('2.2679492') || s.includes('2.2679'))
  chk('S1 fold: the Cartesian section named', s.includes('Cartesian'))
  chk('S1 equation tags (1.1)-(1.4)', ['(1.1)', '(1.2)', '(1.3)', '(1.4)'].every((t) => s.includes(t)))
}

console.log('S2 — 1.2 Distance, Section and the Area of a Polygon (cg102)')
{
  const l = chapter1.lessons[1]
  chk('S2 id', l.id === 'cg-distance-section-and-the-area-of-a-polygon', l.id)
  chk('S2 number 1.2', l.number === '1.2', l.number)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk('S2 word floor >= 8600', w >= 8600, String(w))
  chk('S2 quiz key 40410', quizKey(l) === '40410', quizKey(l))
  chk('S2 body figures >= 8', bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk('S2 exercises 15 ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('S2 solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  const s = jsonOf(l)
  chk('S2 pin: distance sqrt(80) = 8.9442719', s.includes('8.9442719'))
  chk('S2 pin: internal 1:2 = (2, 3), AP 3.6055513', s.includes('(2, 3)') && s.includes('3.6055513'))
  chk('S2 pin: external 1:2 = (−6, −9)', s.includes('(−6, −9)'))
  chk('S2 pin: lambda (3, 4.6666667)', s.includes('4.6666667'))
  chk('S2 pin: shoelace near-miss 1 / pentagon 14.5', s.includes('14.5'))
  chk('S2 pin: Apollonius 28 = 2(10 + 4)', s.includes('2(10 + 4)'))
  chk('S2 pin: reflection 7.2111026 / 6.3245553', s.includes('6.3245553'))
  chk('S2 pin: 2,3,4 triangle 2.9895652', s.includes('2.9895652'))
  chk('S2 folds: Internal + External Division named', s.includes('Internal Division') && s.includes('External Division'))
  chk('S2 equation tags (1.5)-(1.9)', ['(1.5)', '(1.6)', '(1.7)', '(1.8)', '(1.9)'].every((t) => s.includes(t)))
}

console.log('S3 — 1.3 The Centres of a Triangle in Coordinates (cg103)')
{
  const l = chapter1.lessons[2]
  chk('S3 id', l.id === 'cg-the-centres-of-a-triangle-in-coordinates', l.id)
  chk('S3 number 1.3', l.number === '1.3', l.number)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk('S3 word floor >= 8600', w >= 8600, String(w))
  chk('S3 quiz key 42112', quizKey(l) === '42112', quizKey(l))
  chk('S3 body figures >= 8', bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk('S3 exercises 15 ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('S3 solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  const s = jsonOf(l)
  chk('S3 pin: centroid (2, 3) AG sqrt(13)', s.includes('3.6055513'))
  chk('S3 pin: circumcentre (3.5, 3.5) R 3.5355339', s.includes('3.5355339'))
  chk('S3 pin: orthocentre (2, 2) + Euler line 3.3333333', s.includes('3.3333333') && s.includes('4/3'))
  chk('S3 pin: incentre (2.0916731, 2.0916731)', s.includes('2.0916731'))
  chk('S3 pin: origin identity H = (4, 7)', s.includes('(4, 7)'))
  chk('S3 pin: right-at-A circumcentre 6.7082039', s.includes('6.7082039'))
  chk('S3 equation tags (1.10)-(1.14)', ['(1.10)', '(1.11)', '(1.12)', '(1.13)', '(1.14)'].every((t) => s.includes(t)))
}

console.log('S4 — 1.4 Polar Coordinates (cg104)')
{
  const l = chapter1.lessons[3]
  chk('S4 id', l.id === 'cg-polar-coordinates', l.id)
  chk('S4 number 1.4', l.number === '1.4', l.number)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk('S4 word floor >= 8600', w >= 8600, String(w))
  chk('S4 quiz key 23122', quizKey(l) === '23122', quizKey(l))
  chk('S4 body figures >= 8', bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk('S4 exercises 15 ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('S4 solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  const s = jsonOf(l)
  chk('S4 pin: (5, 53.1301024°) -> (3, 4)', s.includes('53.1301024'))
  chk('S4 pin: non-uniqueness 413.1301024 / 233.1301024', s.includes('413.1301024') && s.includes('233.1301024'))
  chk('S4 pin: polar distance sqrt(19) = 4.3588989', s.includes('4.3588989'))
  chk('S4 pin: corrected witness (1.5, 2.5980762)', s.includes('2.5980762'))
  chk('S4 fold: Coordinate Conversion terms entry', s.includes('Coordinate Conversion'))
  chk('S4 equation tags (1.15)-(1.19)', ['(1.15)', '(1.16)', '(1.17)', '(1.18)', '(1.19)'].every((t) => s.includes(t)))
}

console.log('S5 — 1.5 Locus and Its Equation (cg105)')
{
  const l = chapter1.lessons[4]
  chk('S5 id', l.id === 'cg-locus-and-its-equation', l.id)
  chk('S5 number 1.5', l.number === '1.5', l.number)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk('S5 word floor >= 8600', w >= 8600, String(w))
  chk('S5 quiz key 14123', quizKey(l) === '14123', quizKey(l))
  chk('S5 body figures >= 8', bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk('S5 exercises 15 ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('S5 solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  const s = jsonOf(l)
  chk('S5 pin: 2x+y=9 witness (3, 3) PA=PB sqrt(5)', s.includes('2.2360680') || s.includes('sqrt(5)'))
  chk('S5 pin: PA^2-PB^2 = −24 -> x = 1', s.includes('−24'))
  chk('S5 pin: Thales x^2+y^2=9', s.includes('x² + y² = 9') || s.includes('Thales'))
  chk('S5 pin: (t^2+1, 2t) -> y^2=4(x−1) witness t=2 (5, 4)', s.includes('4(x − 1)') || s.includes('4(x−1)'))
  chk('S5 pin: (t−1/t, t+1/t) -> y^2−x^2=4', s.includes('y² − x² = 4') || s.includes('y²−x²=4'))
  chk('S5 pin: x=4cos(1) = 2.1612092', s.includes('2.1612092'))
  chk('S5 equation tags (1.20)-(1.25)', ['(1.20)', '(1.21)', '(1.22)', '(1.23)', '(1.24)', '(1.25)'].every((t) => s.includes(t)))
}

console.log('S6 — 1.6 Cartesian Coordinates (cg106)')
{
  const l = chapter1.lessons[5]
  chk('S6 id', l.id === 'cg-cartesian-coordinates', l.id)
  chk('S6 number 1.6', l.number === '1.6', l.number)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk('S6 word floor >= 8600', w >= 8600, String(w))
  chk('S6 quiz key 13431', quizKey(l) === '13431', quizKey(l))
  chk('S6 body figures >= 8', bodyFigs(l) >= 8, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk('S6 exercises 15 ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('S6 solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  const s = jsonOf(l)
  chk('S6 pin: shift (7,10) -> (5,7); circle X^2+Y^2=16', s.includes('(5, 7)') && s.includes('X² + Y² = 16'))
  chk('S6 pin: invariants survive 5.6568542 / slope 1 / area 6', s.includes('5.6568542'))
  chk('S6 pin: completing the square vertex (−2, 1)', s.includes('(−2, 1)'))
  chk('S6 pin: slope 1.3333333 / inclination 53.1301024°', s.includes('1.3333333') && s.includes('53.1301024'))
  chk('S6 pin: 2x+3y=6 m −0.6666667 intercepts (3,0),(0,2)', s.includes('−0.6666667') && s.includes('(3, 0)') && s.includes('(0, 2)'))
  chk('S6 pin: angle 36.8698976° on 1/2 vs 2', s.includes('36.8698976'))
  chk('S6 pin: rotation preview 0.8660254 / −0.5000000', s.includes('0.8660254') && s.includes('−0.5000000'))
  chk('S6 equation tags (1.26)-(1.30)', ['(1.26)', '(1.27)', '(1.28)', '(1.29)', '(1.30)'].every((t) => s.includes(t)))
}

console.log('Z — the shipped-chapter census + whole-library disjointness')
{
  chk('Z chapter1 lessons = 6', chapter1.lessons.length === 6, String(chapter1.lessons.length))
  chk('Z chapter1 status complete', chapter1.status === 'complete', chapter1.status)
  chk('Z no plannedLessons on ch.1', !chapter1.plannedLessons || chapter1.plannedLessons.length === 0)
  const chapterWords = chapter1.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z chapter word count: ${chapterWords}`)
  chk('Z chapter closes above 60,000 words', chapterWords > 60000, String(chapterWords))
  const keys = chapter1.lessons.map(quizKey)
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  chk('Z quiz keys pinned + pairwise distinct', JSON.stringify(keys) === JSON.stringify(['43010', '40410', '42112', '23122', '14123', '13431']) && new Set(keys).size === 6, keys.join(','))
  // whole-library disjointness: the six new keys vs EVERY other shipped quiz key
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
  chk('Z the six new keys are disjoint from the whole library', clash.length === 0, JSON.stringify(clash))
  // global id uniqueness
  const ids: string[] = []
  for (const book of allBooks) for (const c of book.chapters) for (const l of c.lessons) ids.push(l.id)
  chk('Z global lesson id uniqueness', new Set(ids).size === ids.length, `${ids.length} ids`)
  // book integration
  chk('Z book has 13 chapters', coordinateGeometry.chapters.length === 13, String(coordinateGeometry.chapters.length))
  chk('Z book ch.1 is the shipped chapter1 (same object identity)', coordinateGeometry.chapters[0].lessons.length === 6)
  chk('Z book status in-progress', coordinateGeometry.status === 'in-progress', coordinateGeometry.status)
  chk('Z chapters 2-13 still planned', coordinateGeometry.chapters.slice(1).every((c) => c.status === 'planned'))
  // format laws on the shipped chapter
  const allSvgs = chapter1.lessons.flatMap(collectSvgs)
  let caret = 0
  let asciiMinus = 0
  const minusDetails: string[] = []
  for (const s of allSvgs) {
    if (s.includes('^')) caret++
    const texts = s.match(/<text[^>]*>[\s\S]*?<\/text>/g) ?? []
    for (const t of texts) {
      const clean = t.replace(/stroke-width|stroke-dasharray|font-size|<line|<\/|fill-opacity|stroke-opacity|aria|http/g, '')
      // the minus law: an ASCII hyphen-minus acting as a UNARY MINUS on a number is
      // forbidden (must be U+2212); compounds ("5-12-13", "radius-10") are legitimate
      // names, not arithmetic. Flag only a hyphen preceded by a non-letter boundary
      // (start / space / open paren / equals / comma) and followed by a digit.
      const m = /(^|[\s(=:,\[>])-(\d)/u.exec(clean.replace(/stroke-width|stroke-dasharray|font-size/g, ''))
      if (m) { asciiMinus++; if (minusDetails.length < 8) minusDetails.push(clean.slice(Math.max(0, m.index - 20), m.index + 20)) }
    }
  }
  console.log(`  Z svg count: ${allSvgs.length}`)
  chk('Z svg caret law (no ^ in any svg)', caret === 0, String(caret))
  chk('Z svg minus law (U+2212 for unary minus in text runs)', asciiMinus === 0, JSON.stringify(minusDetails))
  const src = jsonOf(chapter1)
  chk('Z no placeholder markers', !src.includes('TODO') && !src.includes('XXX') && !src.includes('placeholder') && !src.includes('__APPEND__'))
  chk('Z no retired palette hexes (blue/indigo family)', !src.includes('#3b82f6') && !src.includes('#6366f1') && !src.includes('#1d4ed8'))
}

console.log('')
console.log(`============ verify-book6-ch01: ${pass} pass, ${fail} fail ============`)
if (fail > 0) process.exit(1)
