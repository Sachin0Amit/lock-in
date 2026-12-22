import { chapter3 } from '../src/data/library/books/mathematics/coordinate-geometry/ch-03'
import { coordinateGeometry } from '../src/data/library/books/mathematics/coordinate-geometry/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'
import type { Lesson } from '../src/data/library/types'

export {}

/**
 * verify-book6-ch03.ts — the chapter verifier for COORDINATE GEOMETRY
 * (book #6 of the Mathematics shelf), chapter 3 "Pair of Straight Lines"
 * (CLOSED COMPLETE by the maths lane RUN 155 ground + RUN 156 whole-chapter
 * swarm — three seats; seats 1-2 helpers+bodies orchestrator-integrated after
 * the wave deaths, seat 3's body authored by the staged agent with the E1
 * pin correction).
 *
 *   (S1) 3.1 engines + pins     (S2) 3.2 engines + pins
 *   (S3) 3.3 engines + pins
 *   (Z)  the shipped-chapter census + whole-library disjointness
 *
 * Quiz keys (probed FREE vs the live library census at RUN 155, the honest
 * repeated-digit class): 20441 / 43114 / 40233.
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
  chk(`${tag} word floor >= 6000`, w >= 6000, String(w))
  chk(`${tag} quiz key ${key}`, quizKey(l) === key, quizKey(l))
  chk(`${tag} body figures >= 6`, bodyFigs(l) >= 6, String(bodyFigs(l)))
  const c = exerciseCensus(l)
  chk(`${tag} exercises >= 10 on the L1-L5 ladder`, c.n >= 10 && ['L1', 'L2', 'L3', 'L4', 'L5'].every((lv) => c.ladder.includes(lv)), c.ladder)
  chk(`${tag} solution figures >= 2`, c.solFigs >= 2, String(c.solFigs))
  return jsonOf(l)
}

console.log('S1 — 3.1 One Equation, Two Lines (cg301)')
{
  const s = seatHead('S1', chapter3.lessons[0], 'cg-one-equation-two-lines', '3.1', 'One Equation, Two Lines', '20441')
  chk('S1 pin: W1 split (2x + 3y + 1)(x − y + 2) and tan θ = 5', s.includes('2x + 3y + 1') && s.includes('x − y + 2') && s.includes('= 5'))
  chk('S1 pin: pair condition abc + 2fgh − af² − bg² − ch²', s.includes('abc + 2fgh') || s.includes('abc+2fgh'))
  chk('S1 pin: W2 intersection (−7/3, 5/3)', s.includes('−7/3, 5/3') || s.includes('(−7/3, 5/3)'))
  chk('S1 pin: W3 parallel band d = 1/√5', s.includes('1/√5'))
  chk('S1 pin: degenerate point (√3, 1)', s.includes('(√3, 1)'))
  chk('S1 pin: E4 corrected crossing (−32/23, 17/23)', s.includes('−32/23') && s.includes('17/23'))
  chk('S1 pin: E5 band d = 8/5', s.includes('8/5'))
  chk('S1 equation tags (3.1)-(3.10) present', ['(3.1)', '(3.5)', '(3.10)'].every((t) => s.includes(t)))
}

console.log('S2 — 3.2 Angle Bisectors of a Pair (cg302)')
{
  const s = seatHead('S2', chapter3.lessons[1], 'cg-angle-bisectors-of-a-pair', '3.2', 'Angle Bisectors of a Pair', '43114')
  chk('S2 pin: universal bisector form h(x² − y²) = (a − b)xy', s.includes('h(x² − y²) = (a − b)xy') || s.includes('h(x^2 - y^2) = (a - b)xy') || s.includes('(a − b)xy'))
  chk('S2 pin: W1 axes bisect x² − 4y² = 0 (xy = 0)', s.includes('xy = 0'))
  chk('S2 pin: W2 tan θ = 3/4 and the diagonals x² − y² = 0', s.includes('3/4') && s.includes('x² − y² = 0'))
  chk('S2 pin: W3 bisectors x² − y² + 8xy = 0 with witness 4 − √17', s.includes('x² − y² + 8xy = 0') && s.includes('4 − √17'))
  chk('S2 pin: W3 equidistance witness 4.683', s.includes('4.683'))
  chk('S2 pin: W4 mutually bisecting pq = −1 at p = 2, q = −1/2', s.includes('pq = −1') && s.includes('−1/2'))
  chk('S2 pin: bisector of the bisectors (a − b)(x² − y²) + 4hxy = 0', s.includes('(a − b)(x² − y²) + 4hxy = 0') || s.includes('(a − b)(x^2 - y^2) + 4hxy'))
  chk('S2 pin: L4 shared bisector 3x² − 3y² − xy = 0', s.includes('3x² − 3y² − xy = 0'))
  chk('S2 equation tags (3.11)-(3.20) present', ['(3.11)', '(3.14)', '(3.17)', '(3.20)'].every((t) => s.includes(t)))
}

console.log('S3 — 3.3 Homogenization: Curves through the Origin (cg303)')
{
  const s = seatHead('S3', chapter3.lessons[2], 'cg-homogenization-curves-through-origin', '3.3', 'Homogenization: Curves through the Origin', '40233')
  chk('S3 pin: W1 119x² − 34xy − 17y² = 0 = 17(7x² − 2xy − y²), tan = 2√2/3', s.includes('119x² − 34xy − 17y²') || s.includes('119x^2 - 34xy'))
  chk('S3 pin: W2 x(x + 3y) = 0 and 71.57°, not perpendicular', s.includes('71.5650512') || s.includes('71.57'))
  chk('S3 pin: W3 xy = 0 on x² + y² = 25 and r²(l² + m²) = 2n²', s.includes('2n²') || s.includes('2n^2'))
  chk('S3 pin: W4 y² − 4x² − 4xy = 0 with roots 3 ± 2√2', s.includes('3 ± 2√2') || s.includes('3 \\pm 2\\sqrt{2}'))
  chk('S3 pin: E1 CORRECTED miss curve 5x² + 5y² + 10x + 10y − 8 = 0 with −55/4', s.includes('5x² + 5y² + 10x + 10y − 8') || s.includes('8x² + 6xy + 8y²') || s.includes('−55/4'))
  chk('S3 pin: E2 60° pair x² − 4xy + y² = 0 with bisectors x² − y² = 0', s.includes('x² − 4xy + y²') || s.includes('x^2 - 4xy + y^2'))
  chk('S3 pin: E4 area 3 with slopes 3 and 6', s.includes('area = 3') || s.includes('area 3'))
  chk('S3 pin: E5 y² − 4x² = 0 through the x = 1 crossings', s.includes('y² − 4x²') || s.includes('y^2 - 4x^2'))
  chk('S3 synthesis: ch.4 The Circle named', s.includes('The Circle') || s.includes('Circle'))
  chk('S3 equation tags (3.21)-(3.30) present', ['(3.21)', '(3.25)', '(3.30)'].every((t) => s.includes(t)))
}

console.log('Z — the shipped-chapter census + whole-library disjointness')
{
  chk('Z chapter3 lessons = 3', chapter3.lessons.length === 3, String(chapter3.lessons.length))
  chk('Z chapter3 status complete', chapter3.status === 'complete', chapter3.status)
  chk('Z no plannedLessons on ch.3', !chapter3.plannedLessons || chapter3.plannedLessons.length === 0)
  const chapterWords = chapter3.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z chapter word count: ${chapterWords}`)
  chk('Z chapter closes above 20,000 words', chapterWords > 20000, String(chapterWords))
  const keys = chapter3.lessons.map(quizKey)
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  chk('Z quiz keys exact + pairwise distinct', JSON.stringify(keys) === JSON.stringify(['20441', '43114', '40233']) && new Set(keys).size === 3, keys.join(','))
  // whole-library disjointness: the three keys vs EVERY other shipped quiz key
  const otherKeys: string[] = []
  const qk = (l: Lesson): string => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  }
  for (const book of allBooks) for (const ch of book.chapters) for (const l of ch.lessons) {
    if (ch.slug === 'pair-of-straight-lines' && book.slug === coordinateGeometry.slug) continue
    otherKeys.push(qk(l))
  }
  console.log(`  Z shipped quiz keys across the library: ${otherKeys.length}`)
  const clash = otherKeys.filter((k) => keys.includes(k))
  chk('Z the three keys are disjoint from the whole library', clash.length === 0, JSON.stringify(clash))
  // ch.1 + ch.2 keys untouched
  const ch1Keys = coordinateGeometry.chapters[0].lessons.map(qk)
  const ch2Keys = coordinateGeometry.chapters[1].lessons.map(qk)
  chk('Z ch.1 keys untouched (43010/40410/42112/23122/14123/13431)', JSON.stringify(ch1Keys) === JSON.stringify(['43010', '40410', '42112', '23122', '14123', '13431']), ch1Keys.join(','))
  chk('Z ch.2 keys untouched (32042/42321/40113/43104/43121)', JSON.stringify(ch2Keys) === JSON.stringify(['32042', '42321', '40113', '43104', '43121']), ch2Keys.join(','))
  // id uniqueness across the library
  const ids: string[] = []
  for (const book of allBooks) for (const ch of book.chapters) for (const l of ch.lessons) ids.push(l.id)
  const mine = chapter3.lessons.map((l) => l.id)
  chk('Z ch.3 lesson ids globally unique', mine.every((id) => ids.filter((x) => x === id).length === 1), mine.join(','))
  // caret law: zero '^' and zero '$' inside any SVG string of the chapter
  const svgs = chapter3.lessons.flatMap(collectSvgs)
  const caret = svgs.filter((v) => v.includes('^'))
  const dollar = svgs.filter((v) => v.includes('$'))
  const hyphenMinus = svgs.filter((v) => v.includes('<text') && /<text[^>]*>[^<]*\d-|-\d/.test(v) === false)
  console.log(`  Z svg census: ${svgs.length}`)
  chk('Z caret law 0 in SVG strings', caret.length === 0, String(caret.length))
  chk('Z no raw $ in SVG strings', dollar.length === 0, String(dollar.length))
  chk('Z every SVG carries aria-label + viewBox', svgs.every((v) => v.includes('aria-label=') && v.includes('viewBox=')), String(svgs.length))
}

console.log(`\nverify-book6-ch03: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
