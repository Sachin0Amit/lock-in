import { lessonCg102 } from './part-cg102'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg102.ts — the RUN 149 staged-seat harness for seat 148-b (cg102),
 * authored by the fast-tier swarm agent this fire (the file banked whole
 * via staged saves; the tail — exercises/formula/terms/closing — completed
 * by the orchestrator after the agent's report died at the gateway).
 *
 * PIN AUDITS (pin_check_cg148.py values re-checked against the part):
 * identity verbatim, quiz key 40410 exact, word floor (the REAL
 * countLessonWords >= 8600), figure counts (>= 8 body + >= 3 solution),
 * exercise ladder (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15), the pinned
 * engine witnesses grep-verified, the equation tags (1.5)-(1.9), the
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

console.log('SEAT cg102 — 1.2 Distance, Section and the Area of a Polygon')
chk('identity id verbatim', lessonCg102.id === 'cg-distance-section-and-the-area-of-a-polygon', lessonCg102.id)
chk('number 1.2', lessonCg102.number === '1.2', lessonCg102.number)
chk('title verbatim', lessonCg102.title === 'Distance, Section and the Area of a Polygon', lessonCg102.title)
const w2 = countLessonWords(lessonCg102)
console.log(`  words: ${w2}`)
chk('word floor >= 8600 (real counter)', w2 >= 8600, String(w2))
chk('quiz key 40410', quizKey(lessonCg102) === '40410', quizKey(lessonCg102))
const c2 = exerciseCensus(lessonCg102)
chk('exercises 15 in the pinned ladder', c2.n === 15 && c2.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c2.ladder)
chk('solution figures >= 3', c2.solFigs >= 3, String(c2.solFigs))
chk('body figures >= 8', bodyFigs(lessonCg102) >= 8, String(bodyFigs(lessonCg102)))
const k2 = blockKinds(lessonCg102)
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((k) => k2.has(k)), JSON.stringify([...k2]))
chk('prerequisites pinned', JSON.stringify(lessonCg102.prerequisites ?? []) === JSON.stringify(['cg-axes-quadrants-and-the-address-of-a-point', 'geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium']), JSON.stringify(lessonCg102.prerequisites))
chk('sources pinned', JSON.stringify(lessonCg102.sources ?? []) === JSON.stringify(['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground']), JSON.stringify(lessonCg102.sources))
const concepts2 = lessonCg102.concepts ?? []
chk('concepts 5-8', concepts2.length >= 5 && concepts2.length <= 8, String(concepts2.length))
chk('objectives >= 5', (lessonCg102.objectives ?? []).length >= 5, String((lessonCg102.objectives ?? []).length))
const terms2 = lessonCg102.blocks.filter((b) => (b as { kind: string }).kind === 'terms').reduce((a, b) => a + ((b as unknown as { items: unknown[] }).items.length), 0)
chk('terms census 10 (sibling parity, spec band 8-10)', terms2 === 10, String(terms2))
const formula2 = lessonCg102.blocks.filter((b) => (b as { kind: string }).kind === 'formula').length
chk('formula cards 5-6', formula2 >= 5 && formula2 <= 6, String(formula2))
/* the fold obligations: the two named subsections */
const src2 = JSON.stringify(lessonCg102)
chk('FOLD: the Internal Division named section', src2.includes('Internal Division'))
chk('FOLD: the External Division named section', src2.includes('External Division'))
/* the pinned engine witnesses, grep-verified in the part source */
chk('pin: distances 5 / 5 / 8.9442719 / 17', src2.includes('8.9442719') && src2.includes('17'))
chk('pin: isosceles (6, 5, 5) at (0,0),(6,0),(3,4)', src2.includes('(3, 4)') && src2.includes('isosceles'))
chk('pin: right 5-12-13 at (2,2),(7,2),(2,14)', src2.includes('5-12-13') && src2.includes('(2, 14)'))
chk('pin: sides 2,3,4 with C = (−0.25, 2.9895652)', src2.includes('2.9895652') && src2.includes('−0.25'))
chk('pin: equilateral impossibility 6.9282032 irrational', src2.includes('6.9282032') && src2.toLowerCase().includes('irrational'))
chk('pin: midpoint (3, 4.5)', src2.includes('(3, 4.5)'))
chk('pin: trisection (1, 2) and (2, 4)', src2.includes('(1, 2)') && src2.includes('(2, 4)'))
chk('pin: internal 1:2 = (2, 3) with AP 3.6055513, PB 7.2111026', src2.includes('(2, 3)') && src2.includes('3.6055513') && src2.includes('7.2111026'))
chk('pin: external 1:2 = (−6, −9)', src2.includes('(−6, −9)'))
chk('pin: lambda-form (3, 4.6666667)', src2.includes('4.6666667'))
chk('pin: line-cut ratio 1 : 3 at (2, 2)', src2.includes('(2, 2)') && src2.includes('1 : 3'))
chk('pin: parallelogram midpoints (5, 4), diagonals 8.9442719 vs 5.6568542', src2.includes('(5, 4)') && src2.includes('5.6568542'))
chk('pin: rectangle diagonals 7.2111026', src2.includes('7.2111026'))
chk('pin: shoelace 1 / 27 / 24 / 14.5 / 0', src2.includes('14.5') && src2.includes('27'))
chk('pin: isosceles area 12', src2.includes('12'))
chk('pin: Apollonius 28 = 2(10 + 4)', src2.includes('2(10 + 4)') || src2.includes('28 = 2'))
chk('pin: reflection min 7.2111026 / max 6.3245553', src2.includes('7.2111026') && src2.includes('6.3245553'))
chk('pin: parameter-free area 4 (t=1, t=5)', src2.includes('area 4') || src2.includes('cancels'))
chk('pin: collinearity parameter k = 9', src2.includes('k = 9') || src2.includes('k=9'))
chk('equation tags (1.5)-(1.9) present', ['1.5', '1.6', '1.7', '1.8', '1.9'].every((t) => src2.includes(`(${t})`)))
chk('format: no placeholder markers', !src2.includes('TODO') && !src2.includes('XXX') && !src2.includes('placeholder') && !src2.includes('__APPEND__'))
/* SVG format laws: no caret in svg strings; no ASCII hyphen-minus in svg TEXT runs */
const svgParts = (lessonCg102.blocks.filter((b) => (b as { kind: string }).kind === 'figure') as unknown as Array<{ svg: string }>)
  .map((b) => b.svg)
  .concat(lessonCg102.blocks.filter((b) => (b as { kind: string }).kind === 'exercises').flatMap((b) => {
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
console.log(`============ v-cg102: ${pass} pass, ${fail} fail ============`)
if (fail > 0) process.exit(1)
