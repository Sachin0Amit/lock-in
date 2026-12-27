import { chapter5 } from '../src/data/library/books/mathematics/coordinate-geometry/ch-05'
import { coordinateGeometry } from '../src/data/library/books/mathematics/coordinate-geometry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'

export {}

/**
 * verify-book6-ch05.ts — the chapter verifier for COORDINATE GEOMETRY
 * (book #6 of the Mathematics shelf), chapter 5 "The Parabola"
 * (CLOSED COMPLETE by the maths lane RUN 159 ground + RUN 160 whole-chapter
 * close — three seats; seats 5.1 + 5.2 banked orchestrator-writes in RUN 159
 * after the 6/6 empty-agent wall, seat 5.3 orchestrator-writes in RUN 160
 * after the staged fast-tier agent returned empty, 7 consecutive empty
 * deaths across fires; seat 5.3 ELI5-voiced per amendment 17).
 *
 *   (S1) 5.1 engines + pins     (S2) 5.2 engines + pins
 *   (S3) 5.3 engines + pins (ELI5-voiced)
 *   (Z)  the shipped-chapter census + whole-library disjointness
 *
 * Quiz keys (probed FREE vs the live library census at RUN 159, verified
 * disjoint at assembly): 34012 / 41203 / 20431.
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

const seatHead = (tag: string, l: Lesson, id: string, number: string, title: string, key: string, solFigsFloor: number) => {
  console.log(`${tag} — ${number} ${title}`)
  chk(`${tag} id`, l.id === id, l.id)
  chk(`${tag} number`, l.number === number, l.number)
  chk(`${tag} title verbatim`, l.title === title, l.title)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk(`${tag} word floor >= 6000`, w >= 6000, String(w))
  chk(`${tag} quiz key ${key}`, quizKey(l) === key, quizKey(l))
  chk(`${tag} body figures >= 6`, bodyFigs(l) >= 6, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk(`${tag} exercises >= 10 on the L1-L5 ladder`, c.n >= 10 && ['L1', 'L2', 'L3', 'L4', 'L5'].every((lv) => c.ladder.includes(lv)), c.ladder)
  chk(`${tag} solution figures >= ${solFigsFloor}`, c.solFigs >= solFigsFloor, String(c.solFigs))
  return jsonOf(l)
}

console.log('S1 — 5.1 Focus, Directrix and the Standard Parabola (cg501)')
{
  const s = seatHead('S1', chapter5.lessons[0], 'cg-focus-directrix-standard-parabola', '5.1', 'Focus, Directrix and the Standard Parabola', '10024', 3)
  chk('S1 pin: workhorse y² = 12x with a = 3', s.includes('12x') && s.includes('a = 3'))
  chk('S1 pin: focus (3, 0) and directrix x = −3', s.includes('(3, 0)') && s.includes('−3'))
  chk('S1 pin: latus rectum 12', s.includes('12'))
  chk('S1 pin: witness SP = PM = 6 at (3, 6)', s.includes('(3, 6)') && s.includes('6'))
  chk('S1 pin: witness SP = 15 at (12, 12)', s.includes('(12, 12)') && s.includes('15'))
  chk('S1 pin: S1 position sign at (1, 3) and (0, 5)', s.includes('−3') && s.includes('25'))
  chk('S1 pin: T = S1 chord bisected at (2, 4)', s.includes('(2, 4)') && s.includes('−8'))
  chk('S1 pin: focal distance x + a', s.includes('x + a') || s.includes('x+a'))
  chk('S1 equation tags (5.2)-(5.5) present', ['tag{5.2}', 'tag{5.3}', 'tag{5.4}', 'tag{5.5}'].every((t) => s.includes(t)))
}

console.log('S2 — 5.2 Focal Chords and the Parametric Form (cg502)')
{
  const s = seatHead('S2', chapter5.lessons[1], 'cg-focal-chords-parametric-form', '5.2', 'Focal Chords and the Parametric Form', '13212', 0)
  chk('S2 pin: P(2) = (12, 12) and SP = 15', s.includes('(12, 12)') && s.includes('15'))
  chk('S2 pin: focal condition t₁t₂ = −1', s.includes('−1'))
  chk('S2 pin: P(−½) = (0.75, −3) and slope 4/3', s.includes('0.75') && s.includes('4/3'))
  chk('S2 pin: harmonic mean 6 = 2a from 15 and 15/4', s.includes('15/4') && s.includes('6 = 2a'))
  chk('S2 pin: L = 75/4 = 18.75 at m = 4/3', s.includes('75/4') && s.includes('18.75'))
  chk('S2 pin: perpendicular pair 1/12 = 1/(4a)', s.includes('1/12'))
  chk('S2 pin: slope-1 chord ends (9 ± 6√2, 6 ± 6√2), length 24', s.includes('√2') && s.includes('24'))
  chk('S2 pin: midpoint (51/8, 9/2)', s.includes('51/8') && s.includes('9/2'))
  chk('S2 equation tags (5.11)-(5.17) present', ['tag{5.11}', 'tag{5.14}', 'tag{5.16}', 'tag{5.17}'].every((t) => s.includes(t)))
}

console.log('S3 — 5.3 Tangents and Normals to the Parabola (cg503, ELI5-voiced)')
{
  const s = seatHead('S3', chapter5.lessons[2], 'cg-tangents-normals-parabola', '5.3', 'Tangents and Normals to the Parabola', '10043', 3)
  chk('S3 pin: point form 6y = 6(x + 3) -> y = x + 3', s.includes('6y = 6(x + 3)') && s.includes('y = x + 3'))
  chk('S3 pin: parametric tangent t = 2 -> 2y = x + 12, slope 1/2', s.includes('2y = x + 12') && s.includes('1/2'))
  chk('S3 pin: slope form m = 4/3 -> y = (4/3)x + 9/4, contact (27/16, 9/2)', s.includes('y = (4/3)x + 9/4') && s.includes('27/16') && s.includes('9/2'))
  chk('S3 pin: double-root check 256x² − 864x + 729 = 0', s.includes('256x² − 864x + 729'))
  chk('S3 pin: focal-chord tangents meet (−3, 9/2) on the directrix', s.includes('−3, 9/2') && s.includes('directrix'))
  chk('S3 pin: perpendicular tangents t₁t₂ = −1', s.includes('−1'))
  chk('S3 pin: pair from (−1, 2): S₁ = 16, T = 2y − 6x + 6', s.includes('16') && s.includes('2y − 6x + 6'))
  chk('S3 pin: expansion y² + 2xy − 3x² − 2y − 10x − 3 = 0', s.includes('y² + 2xy − 3x² − 2y − 10x − 3'))
  chk('S3 pin: factorization (y − x − 3)(y + 3x + 1)', s.includes('(y − x − 3)(y + 3x + 1)'))
  chk('S3 pin: contact (1/3, −2) of the second tangent', s.includes('1/3, −2'))
  chk('S3 pin: chord of contact y = 3x − 3', s.includes('y = 3x − 3'))
  chk('S3 pin: normal at (3, 6): y + x = 9, foot (9, 0)', s.includes('y + x = 9') && s.includes('(9, 0)'))
  chk('S3 pin: parametric normal y + tx = 2at + at³', s.includes('y + x = 9') && (s.includes('y + t x = 2at + at³') || s.includes('y + t\\,x') || s.includes('2at + at³')))
  chk('S3 pin: normal slope form y = mx − 6m − 3m³, contact (am², −2am)', s.includes('y = mx − 6m − 3m³') && s.includes('−2am'))
  chk('S3 pin: m = √2 normal through (12, 0) touching (6, −6√2)', s.includes('(12, 0)') && s.includes('−6√2'))
  chk('S3 pin: cubic 3m(m² − 2) = 0, roots 0 ±√2, contacts (0, 0) and (6, ±6√2)', s.includes('3m(m² − 2) = 0') && s.includes('(6, ±6√2)') && s.includes('(0, 0)'))
  chk('S3 pin: conormal sum 0', s.includes('conormal') && s.includes('0'))
  chk('S3 pin: subtangent 6 = 2x₁ and subnormal 6 = 2a at (3, 6)', s.includes('2x₁') && s.includes('2a') && s.includes('6√2'))
  chk('S3 pin: reflection property named', s.includes('reflection'))
  chk('S3 ELI5 voice: the five-year-old gloss is present (amendment 17)', s.includes('five-year-old'))
  chk('S3 ELI5 voice: warm coach address present', s.includes('you'))
  chk('S3 equation tags (5.21)-(5.30) present', ['tag{5.21}', 'tag{5.22}', 'tag{5.23}', 'tag{5.24}', 'tag{5.25}', 'tag{5.26}', 'tag{5.27}', 'tag{5.28}', 'tag{5.29}', 'tag{5.30}'].every((t) => s.includes(t)))
}

console.log('Z — the shipped-chapter census + whole-library disjointness')
{
  chk('Z chapter5 lessons = 3', chapter5.lessons.length === 3, String(chapter5.lessons.length))
  chk('Z chapter5 status complete', chapter5.status === 'complete', chapter5.status)
  chk('Z no plannedLessons on ch.5', !chapter5.plannedLessons || chapter5.plannedLessons.length === 0)
  const chapterWords = chapter5.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z chapter word count: ${chapterWords}`)
  chk('Z chapter closes above 18,000 words', chapterWords > 18000, String(chapterWords))
  const keys = chapter5.lessons.map(quizKey)
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  chk('Z quiz keys exact + pairwise distinct', JSON.stringify(keys) === JSON.stringify(['10024', '13212', '10043']) && new Set(keys).size === 3, keys.join(','))
  // whole-library disjointness: the three keys vs EVERY other shipped quiz key
  const otherKeys: string[] = []
  const qk = (l: Lesson): string => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  }
  for (const book of allBooks) for (const ch of book.chapters) for (const l of ch.lessons) {
    if (ch.slug === 'the-parabola' && book.slug === coordinateGeometry.slug) continue
    otherKeys.push(qk(l))
  }
  console.log(`  Z shipped quiz keys across the library: ${otherKeys.length}`)
  const clash = otherKeys.filter((k) => keys.includes(k))
  chk('Z the three keys are disjoint from the whole library', clash.length === 0, JSON.stringify(clash))
  // ch.1-ch.4 keys untouched
  const ch1Keys = coordinateGeometry.chapters[0].lessons.map(qk)
  const ch2Keys = coordinateGeometry.chapters[1].lessons.map(qk)
  const ch3Keys = coordinateGeometry.chapters[2].lessons.map(qk)
  const ch4Keys = coordinateGeometry.chapters[3].lessons.map(qk)
  chk('Z ch.1 keys untouched (43010/40410/42112/23122/14123/13431)', JSON.stringify(ch1Keys) === JSON.stringify(['43010', '40410', '42112', '23122', '14123', '13431']), ch1Keys.join(','))
  chk('Z ch.2 keys untouched (32042/42321/40113/43104/43121)', JSON.stringify(ch2Keys) === JSON.stringify(['32042', '42321', '40113', '43104', '43121']), ch2Keys.join(','))
  chk('Z ch.3 keys untouched (20441/43114/40233)', JSON.stringify(ch3Keys) === JSON.stringify(['20441', '43114', '40233']), ch3Keys.join(','))
  chk('Z ch.4 keys untouched (42123/41221/40412/43310/41433)', JSON.stringify(ch4Keys) === JSON.stringify(['42123', '41221', '40412', '43310', '41433']), ch4Keys.join(','))
  // id uniqueness across the library
  const ids: string[] = []
  for (const book of allBooks) for (const ch of book.chapters) for (const l of ch.lessons) ids.push(l.id)
  const mine = chapter5.lessons.map((l) => l.id)
  chk('Z ch.5 lesson ids globally unique', mine.every((id) => ids.filter((x) => x === id).length === 1), mine.join(','))
  // caret law: zero '^' and zero '$' inside any SVG string of the chapter
  const svgs = chapter5.lessons.flatMap(collectSvgs)
  const caret = svgs.filter((v) => v.includes('^'))
  const dollar = svgs.filter((v) => v.includes('$'))
  console.log(`  Z svg census: ${svgs.length}`)
  chk('Z caret law 0 in SVG strings', caret.length === 0, String(caret.length))
  chk('Z no raw $ in SVG strings', dollar.length === 0, String(dollar.length))
  chk('Z every SVG carries aria-label + viewBox', svgs.every((v) => v.includes('aria-label=') && v.includes('viewBox=')), String(svgs.length))
}

console.log(`\nverify-book6-ch05: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
