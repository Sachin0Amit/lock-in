import { lessonCg106 } from './part-cg106'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg106.ts — the RUN 149 staged-seat harness for seat 148-f (cg106),
 * the ONLY remaining seat of coordinate-geometry ch.1, authored by the
 * swarm agent this fire (the file banked whole via staged saves).
 *
 * PIN AUDITS (pin_check_cg148.py values re-checked against the part):
 * identity verbatim, quiz key 13431 exact, word floor (the REAL
 * countLessonWords >= 8600), figure counts (>= 8 body + >= 3 solution),
 * exercise ladder (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15), the pinned
 * engine witnesses grep-verified, the equation tags (1.26)-(1.30), the
 * terms census (10, sibling parity), and the format laws.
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
const quizKey = (l: { blocks: Array<{ kind: string }> }): string => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
  return qb ? qb.items.map((i) => i.answer).join('') : 'none'
}
const exerciseCensus = (l: { blocks: Array<{ kind: string }> }): { n: number; ladder: string; solFigs: number } => {
  const ex = l.blocks.find((b) => b.kind === 'exercises') as unknown as { sets?: Array<{ level: string; questions: Array<{ figures?: unknown[] }> }> } | undefined
  let n = 0
  let solFigs = 0
  const ladder: Record<string, number> = {}
  if (ex?.sets) for (const s of ex.sets) { ladder[s.level] = s.questions.length; n += s.questions.length; for (const q of s.questions) solFigs += (q.figures ?? []).length }
  return { n, ladder: JSON.stringify(ladder), solFigs }
}
const bodyFigs = (l: { blocks: Array<{ kind: string }> }): number => l.blocks.filter((b) => b.kind === 'figure').length
const blockKinds = (l: { blocks: Array<{ kind: string }> }): Set<string> => new Set(l.blocks.map((b) => b.kind))

console.log('SEAT cg106 — 1.6 Cartesian Coordinates')
chk('identity id verbatim', lessonCg106.id === 'cg-cartesian-coordinates', lessonCg106.id)
chk('number 1.6', lessonCg106.number === '1.6', lessonCg106.number)
chk('title verbatim', lessonCg106.title === 'Cartesian Coordinates', lessonCg106.title)
const w6 = countLessonWords(lessonCg106)
console.log(`  words: ${w6}`)
chk('word floor >= 8600 (real counter)', w6 >= 8600, String(w6))
chk('quiz key 13431', quizKey(lessonCg106) === '13431', quizKey(lessonCg106))
const c6 = exerciseCensus(lessonCg106)
chk('exercises 15 in the pinned ladder', c6.n === 15 && c6.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c6.ladder)
chk('solution figures >= 3', c6.solFigs >= 3, String(c6.solFigs))
chk('body figures >= 8', bodyFigs(lessonCg106) >= 8, String(bodyFigs(lessonCg106)))
const k6 = blockKinds(lessonCg106)
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((k) => k6.has(k)), JSON.stringify([...k6]))
chk('prerequisites pinned', JSON.stringify(lessonCg106.prerequisites ?? []) === JSON.stringify(['cg-distance-section-and-the-area-of-a-polygon', 'cg-the-centres-of-a-triangle-in-coordinates', 'al-slope-the-steepness-theorem']), JSON.stringify(lessonCg106.prerequisites))
chk('sources pinned', JSON.stringify(lessonCg106.sources ?? []) === JSON.stringify(['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground']), JSON.stringify(lessonCg106.sources))
const concepts6 = lessonCg106.concepts ?? []
chk('concepts 5-8', concepts6.length >= 5 && concepts6.length <= 8, String(concepts6.length))
chk('objectives >= 5', (lessonCg106.objectives ?? []).length >= 5, String((lessonCg106.objectives ?? []).length))
const terms6 = lessonCg106.blocks.filter((b) => (b as { kind: string }).kind === 'terms').reduce((a, b) => a + ((b as unknown as { items: unknown[] }).items.length), 0)
chk('terms census 10 (sibling parity, spec band 8-10)', terms6 === 10, String(terms6))
const formula6 = lessonCg106.blocks.filter((b) => (b as { kind: string }).kind === 'formula').length
chk('formula cards 5-6', formula6 >= 5 && formula6 <= 6, String(formula6))
/* the pinned engine witnesses, grep-verified in the part source */
const src6 = JSON.stringify(lessonCg106)
chk('pin: shift of origin (2,3): (7,10) -> (5,7)', src6.includes('(5, 7)'))
chk('pin: inverse (5,7) -> (7,10)', src6.includes('(7, 10)'))
chk('pin: old origin re-badged (−h,−k) = (−2, −3)', src6.includes('(−2, −3)'))
chk('pin: circle constants 4 + 9 − 8 − 18 − 3 = −16 -> X²+Y²=16', src6.includes('−16') && src6.includes('X² + Y² = 16'))
chk('pin: centre (2,3), r² = 4+9+3 = 16, r = 4', src6.includes('r = 4') && src6.includes('(2, 3)'))
chk('pin: distance survives sqrt(32) = 5.6568542 both frames', src6.includes('5.6568542'))
chk('pin: slope survives: 1 in both frames', src6.includes('1 in both frames') || src6.includes('slope 1'))
chk('pin: shoelace survives: area 6 both frames', src6.includes('6 in both frames') || src6.includes('area 6'))
chk('pin: completing the square y = x²+4x+5 = (x+2)²+1, vertex (−2,1)', src6.includes('(x + 2)² + 1') && src6.includes('(−2, 1)'))
chk('pin: slope 4/3 = 1.3333333, inclination 53.1301024 deg', src6.includes('1.3333333') && src6.includes('53.1301024'))
chk('pin: (−3,−3) direction slope 1, inclination 45 deg', src6.includes('45°'))
chk('pin: vertical x = 3 slope undefined', src6.toLowerCase().includes('undefined'))
chk('pin: 2x+3y=6 -> m = −2/3 = −0.6666667, intercepts (3,0),(0,2)', src6.includes('−0.6666667') && src6.includes('(3, 0)') && src6.includes('(0, 2)'))
chk('pin: perpendicular 1 + (4/3)(−3/4) = 0 -> 90°', src6.includes('−3/4') && src6.includes('90°'))
chk('pin: angle between 1/2 and 2: tan θ = 0.75 -> 36.8698976 deg', src6.includes('0.75') && src6.includes('36.8698976'))
chk('pin: parallel m1 = m2 -> 0°', src6.includes('0°'))
chk('pin: collinearity (2,3),(1,1),(−1,−3): slopes 2 and 2', src6.includes('2 and 2'))
chk('pin: rotation 30 deg preview (1,0) -> (0.8660254, −0.5000000)', src6.includes('0.8660254') && src6.includes('−0.5000000'))
chk('fold: the chapter map synthesis (the six lessons as one instrument)', src6.includes('chapter map') || src6.includes('machine map'))
chk('equation tags (1.26)-(1.30) present', ['1.26', '1.27', '1.28', '1.29', '1.30'].every((t) => src6.includes(`(${t})`)))
chk('format: no placeholder markers', !src6.includes('TODO') && !src6.includes('XXX') && !src6.includes('placeholder'))
/* SVG format laws: no caret in svg strings; no ASCII hyphen-minus in svg TEXT runs */
const svgParts = (lessonCg106.blocks.filter((b) => (b as { kind: string }).kind === 'figure') as unknown as Array<{ svg: string }>)
  .map((b) => b.svg)
  .concat(lessonCg106.blocks.filter((b) => (b as { kind: string }).kind === 'exercises').flatMap((b) => {
    const ex = b as unknown as { sets?: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }
    return (ex.sets ?? []).flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg)))
  }))
let caret = 0
let asciiMinus = 0
for (const s of svgParts) {
  if (s.includes('^')) caret++
  const texts = s.match(/<text[^>]*>.*?<\/text>/gs) ?? []
  for (const t of texts) if (/-(\d|[.,)\s<])/u.test(t.replace(/stroke-width|stroke-dasharray|font-size|<line|<\/|fill-opacity|stroke-opacity|aria|http/g, ''))) asciiMinus++
}
chk('svg law: no caret ^ in any figure svg', caret === 0, String(caret))
chk('svg law: no ASCII hyphen-minus inside svg text runs', asciiMinus === 0, String(asciiMinus))

console.log('')
console.log(`============ v-cg106: ${pass} pass, ${fail} fail ============`)
if (fail > 0) process.exit(1)
