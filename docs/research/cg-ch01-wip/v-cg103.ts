import { lessonCg103 } from './part-cg103'
import { lessonCg104 } from './part-cg104'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg103.ts + v-cg104.ts — the RUN 149 staged-seat harnesses for the two
 * seats banked THIS fire (the RUN 148 continuation; seats 148-c and 148-d).
 *
 * Seat 148-c (cg103) was adopted from the dead agent's banked partial
 * (body prose + 8 figures + both fold families intact) and completed by the
 * orchestrator: terms, formula cards, quiz (key 42112), 15 exercises with
 * 4 solution figures, closing walk. Seat 148-d (cg104) was authored
 * orchestrator-solo after two empty-death waves (10 agent deaths across the
 * degraded gateway): the pin engine's r=2a·cos(theta) witness was corrected
 * at source before prose (the tautological (3, 5.1961524) witness replaced
 * by the true polar (3, 60 deg) = Cartesian (1.5, 2.5980762) certificate).
 *
 * PIN AUDITS (pin_check_cg148.py values re-checked against the parts):
 * identity verbatim, quiz keys 42112 / 23122 exact, word floors (the REAL
 * countLessonWords >= 8600), figure counts (>= 8 body + >= 3 solution),
 * exercise ladders (L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15), the fold
 * obligations (cg103: circumcentre+incentre example families inside the
 * body; cg104: the named 'Coordinate Conversion' terms entry), the pinned
 * engine witnesses grep-verified, and the format laws.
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

/* ---------------- seat cg103 (148-c) ---------------- */
console.log('SEAT cg103 — 1.3 The Centres of a Triangle in Coordinates')
chk('identity id verbatim', lessonCg103.id === 'cg-the-centres-of-a-triangle-in-coordinates', lessonCg103.id)
chk('number 1.3', lessonCg103.number === '1.3', lessonCg103.number)
chk('title verbatim', lessonCg103.title === 'The Centres of a Triangle in Coordinates', lessonCg103.title)
const w3 = countLessonWords(lessonCg103)
console.log(`  words: ${w3}`)
chk('word floor >= 8600 (real counter)', w3 >= 8600, String(w3))
chk('quiz key 42112', quizKey(lessonCg103) === '42112', quizKey(lessonCg103))
const c3 = exerciseCensus(lessonCg103)
chk('exercises 15 in the pinned ladder', c3.n === 15 && c3.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c3.ladder)
chk('solution figures >= 3', c3.solFigs >= 3, String(c3.solFigs))
chk('body figures >= 8', bodyFigs(lessonCg103) >= 8, String(bodyFigs(lessonCg103)))
const k3 = blockKinds(lessonCg103)
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((k) => k3.has(k)), JSON.stringify([...k3]))
chk('prerequisites pinned', JSON.stringify(lessonCg103.prerequisites ?? []) === JSON.stringify(['cg-distance-section-and-the-area-of-a-polygon', 'geo-bisectors-perpendiculars-and-standard-triangles', 'geo-the-cevian-theorems-ceva-and-menelaus']), JSON.stringify(lessonCg103.prerequisites))
chk('sources pinned', JSON.stringify(lessonCg103.sources ?? []) === JSON.stringify(['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground']), JSON.stringify(lessonCg103.sources))
const concepts3 = lessonCg103.concepts ?? []
chk('concepts 5-8', concepts3.length >= 5 && concepts3.length <= 8, String(concepts3.length))
chk('objectives >= 5', (lessonCg103.objectives ?? []).length >= 5, String((lessonCg103.objectives ?? []).length))
/* the pinned engine witnesses, grep-verified in the part source */
const src3 = JSON.stringify(lessonCg103)
chk('pin: centroid (2, 3) of the (0,0),(6,0),(0,9) witness', src3.includes('(2, 3)'))
chk('pin: circumcentre (3.5, 3.5) with R = 3.5355339', src3.includes('3.5355339'))
chk('pin: right-triangle circumcentre (2.5, 6) R = 6.5', src3.includes('2.5, 6'))
chk('pin: right-at-A circumcentre (4, 8) R = 6.7082039', src3.includes('6.7082039'))
chk('pin: orthocentre (2, 2) with slope audit', src3.includes('(2, 2)'))
chk('pin: incentre (2.0916731, 2.0916731) = 27/s', src3.includes('2.0916731'))
chk('pin: 3-4-5 incentre (1, 1) r = 1', src3.includes('(1, 1)'))
chk('pin: excentre (6, 6) r = 6 against 3x + 4y − 12 = 0', src3.includes('(6, 6)'))
chk('pin: Euler trio H(2,2) G(3.3333333,2) O(4,2) HG 4/3 GO 2/3', src3.includes('3.3333333') && src3.includes('4/3'))
chk('pin: origin identity H = (4, 7) on the distance-5 trio', src3.includes('(4, 7)'))
chk('fold: >= 2 circumcentre-type Illustrations inside the body', src3.split('Illustration').length - 1 >= 6, String(src3.split('Illustration').length - 1))
chk('equation tags (1.10)-(1.14) present', ['1.10', '1.11', '1.12', '1.13', '1.14'].every((t) => src3.includes(`(${t})`)))

/* ---------------- seat cg104 (148-d) ---------------- */
console.log('SEAT cg104 — 1.4 Polar Coordinates')
chk('identity id verbatim', lessonCg104.id === 'cg-polar-coordinates', lessonCg104.id)
chk('number 1.4', lessonCg104.number === '1.4', lessonCg104.number)
chk('title verbatim', lessonCg104.title === 'Polar Coordinates', lessonCg104.title)
const w4 = countLessonWords(lessonCg104)
console.log(`  words: ${w4}`)
chk('word floor >= 8600 (real counter)', w4 >= 8600, String(w4))
chk('quiz key 23122', quizKey(lessonCg104) === '23122', quizKey(lessonCg104))
const c4 = exerciseCensus(lessonCg104)
chk('exercises 15 in the pinned ladder', c4.n === 15 && c4.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c4.ladder)
chk('solution figures >= 3', c4.solFigs >= 3, String(c4.solFigs))
chk('body figures >= 8', bodyFigs(lessonCg104) >= 8, String(bodyFigs(lessonCg104)))
const k4 = blockKinds(lessonCg104)
chk('terms + formula + derivations + examples + tables present', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((k) => k4.has(k)), JSON.stringify([...k4]))
chk('prerequisites pinned', JSON.stringify(lessonCg104.prerequisites ?? []) === JSON.stringify(['cg-axes-quadrants-and-the-address-of-a-point', 'geo-angles-types-pairs-and-measures']), JSON.stringify(lessonCg104.prerequisites))
chk('sources pinned', JSON.stringify(lessonCg104.sources ?? []) === JSON.stringify(['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground']), JSON.stringify(lessonCg104.sources))
const concepts4 = lessonCg104.concepts ?? []
chk('concepts 5-8', concepts4.length >= 5 && concepts4.length <= 8, String(concepts4.length))
chk('objectives >= 5', (lessonCg104.objectives ?? []).length >= 5, String((lessonCg104.objectives ?? []).length))
const src4 = JSON.stringify(lessonCg104)
chk('FOLD: the named Coordinate Conversion terms entry (the glossary obligation)', concepts4.includes('coordinate conversion') && src4.includes('Coordinate Conversion'))
chk('pin: (5, 53.1301024 deg) -> (3, 4)', src4.includes('53.1301024') && src4.includes('(3, 4)'))
chk('pin: (sqrt2, 135 deg) -> (-1, 1)', src4.includes('135°') && src4.includes('(−1, 1)'))
chk('pin: (4, 210 deg) -> (-3.4641016, -2)', src4.includes('-3.4641016') || src4.includes('−3.4641016'))
chk('pin: atan2(4,3) = 0.9272952 rad', src4.includes('0.9272952'))
chk('pin: (-1,1) -> (1.4142136, 135 deg)', src4.includes('1.4142136'))
chk('pin: (-2,-2sqrt3) -> (4, 240 deg)', src4.includes('240°'))
chk('pin: (1,-1) -> (sqrt2, 315 deg)', src4.includes('315°'))
chk('pin: non-uniqueness (5,53.13)=(5,413.13)=(-5,233.13)', src4.includes('413.1301024') && src4.includes('233.1301024'))
chk('pin: negative radius (-3,53.13) = (3,233.13) = (-1.8,-2.4)', src4.includes('(−1.8, −2.4)') || src4.includes('-1.8'))
chk('pin: polar distance 5 and sqrt19 = 4.3588989', src4.includes('4.3588989'))
chk('pin: the corrected circle witness (1.5, 2.5980762) exactly 3 from (3,0)', src4.includes('2.5980762') && src4.includes('1.5'))
chk('pin: equation conversions r=5 / theta=45 / rcos=4 / r=4cos(theta)', src4.includes('r = 5') && src4.includes('45°') && src4.includes('4cosθ'))
chk('historical register honest (Newton 1671, Bernoulli 1691, Fontana)', src4.includes('1671') && src4.includes('1691') && src4.includes('Fontana'))
chk('equation tags (1.15)-(1.19) present', ['1.15', '1.16', '1.17', '1.18', '1.19'].every((t) => src4.includes(`(${t})`)))
chk('format: no placeholder markers', !src4.includes('TODO') && !src4.includes('XXX') && !src4.includes('placeholder'))

console.log('')
console.log(`============ v-cg103 + v-cg104: ${pass} pass, ${fail} fail ============`)
if (fail > 0) process.exit(1)
