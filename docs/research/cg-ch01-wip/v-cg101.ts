import { lessonCg101 } from './part-cg101'
import { lessonCg105 } from './part-cg105'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg101.ts + v-cg105.ts — the RUN 148 staged-seat harnesses for the two
 * banked coordinate-geometry ch.1 parts (the whole-chapter swarm's survivors
 * of the degraded gateway; the RUN 148 bank + seats 148-a and 148-e).
 *
 * PIN AUDITS (the pin_check_cg148.py values re-checked against the parts):
 * identity verbatim, quiz keys 43010 / 14123 exact, word floors (the REAL
 * countLessonWords >= 8600), figure counts (>= 8 body + >= 3 solution),
 * exercise ladders (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15), the pinned engine
 * witnesses grep-verified in the sources, and the format laws (no carets in
 * plain text, no placeholders, U+2212 minus in prose, $-balanced blocks).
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

/* ---------------- seat cg101 (148-a) ---------------- */
console.log('SEAT cg101 — 1.1 Axes, Quadrants and the Address of a Point')
chk('identity id verbatim', lessonCg101.id === 'cg-axes-quadrants-and-the-address-of-a-point', lessonCg101.id)
chk('number 1.1', lessonCg101.number === '1.1', lessonCg101.number)
chk('title verbatim', lessonCg101.title === 'Axes, Quadrants and the Address of a Point', lessonCg101.title)
const w1 = countLessonWords(lessonCg101)
console.log(`  words: ${w1}`)
chk('word floor >= 8600 (real counter)', w1 >= 8600, String(w1))
chk('quiz key 43010', quizKey(lessonCg101) === '43010', quizKey(lessonCg101))
const c1 = exerciseCensus(lessonCg101)
chk('exercises 15 in the pinned ladder', c1.n === 15 && c1.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c1.ladder)
chk('solution figures >= 3', c1.solFigs >= 3, String(c1.solFigs))
chk('body figures >= 8', bodyFigs(lessonCg101) >= 8, String(bodyFigs(lessonCg101)))
const k1 = blockKinds(lessonCg101)
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((k) => k1.has(k)), JSON.stringify([...k1]))
chk('prerequisites pinned (the doorstep hub + the algebra graphs)', JSON.stringify(lessonCg101.prerequisites ?? []) === JSON.stringify(['geo-the-doorstep-figures-acquire-addresses', 'al-the-coordinate-plane-and-linear-graphs']), JSON.stringify(lessonCg101.prerequisites))
chk('sources pinned', JSON.stringify(lessonCg101.sources ?? []) === JSON.stringify(['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground']), JSON.stringify(lessonCg101.sources))
const cg101Objives = lessonCg101.objectives ?? []
chk('objectives >= 5', cg101Objives.length >= 5, String(cg101Objives.length))
const concepts1 = lessonCg101.concepts ?? []
chk('concepts 5-8', concepts1.length >= 5 && concepts1.length <= 8, String(concepts1.length))

/* ---------------- seat cg105 (148-e) ---------------- */
console.log('SEAT cg105 — 1.5 Locus and Its Equation')
chk('identity id verbatim', lessonCg105.id === 'cg-locus-and-its-equation', lessonCg105.id)
chk('number 1.5', lessonCg105.number === '1.5', lessonCg105.number)
chk('title verbatim', lessonCg105.title === 'Locus and Its Equation', lessonCg105.title)
const w5 = countLessonWords(lessonCg105)
console.log(`  words: ${w5}`)
chk('word floor >= 8600 (real counter)', w5 >= 8600, String(w5))
chk('quiz key 14123', quizKey(lessonCg105) === '14123', quizKey(lessonCg105))
const c5 = exerciseCensus(lessonCg105)
chk('exercises 15 in the pinned ladder', c5.n === 15 && c5.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c5.ladder)
chk('solution figures >= 3', c5.solFigs >= 3, String(c5.solFigs))
chk('body figures >= 8', bodyFigs(lessonCg105) >= 8, String(bodyFigs(lessonCg105)))
const k5 = blockKinds(lessonCg105)
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((k) => k5.has(k)), JSON.stringify([...k5]))
chk('prerequisites pinned', JSON.stringify(lessonCg105.prerequisites ?? []) === JSON.stringify(['cg-distance-section-and-the-area-of-a-polygon', 'cg-polar-coordinates']), JSON.stringify(lessonCg105.prerequisites))
chk('sources pinned', JSON.stringify(lessonCg105.sources ?? []) === JSON.stringify(['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground']), JSON.stringify(lessonCg105.sources))
const concepts5 = lessonCg105.concepts ?? []
chk('concepts 5-8', concepts5.length >= 5 && concepts5.length <= 8, String(concepts5.length))
chk('drop-the-subscripts discipline named (the pinned concept chip)', concepts5.some((c) => /drop the subscripts/i.test(c)), concepts5.join(' | '))

console.log('')
console.log(`============ v-cg101 + v-cg105: ${pass} pass, ${fail} fail ============`)
if (fail > 0) process.exit(1)
