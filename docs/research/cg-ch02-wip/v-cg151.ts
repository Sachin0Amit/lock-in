import { lessonCg201 } from './part-cg201'
import { lessonCg202 } from './part-cg202'
import { lessonCg205 } from './part-cg205'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg151.ts — the RUN 151 staged-seat harness for the three parts banked
 * this fire: seat A (cg201, 11,127 w), seat B (cg202, staged 142,097 bytes,
 * 13,371 w), seat E (cg205, 12,018 w). Seat D (cg204) keeps its own
 * v-cg204.ts (41/41, RUN 150). Seat C (cg203) died empty three times this
 * fire (relaunch + fast-tier retry + the two-half-seat split, zero bytes
 * each) — it rides RUN 152 per the 35-minute law; no harness here.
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
const ladderOf = (l: any): { n: number; ladder: string; solFigs: number } => {
  const exb = l.blocks.find((b: any) => b.kind === 'exercises')
  let n = 0
  let solFigs = 0
  const ladder: Record<string, number> = {}
  if (exb?.sets)
    for (const st of exb.sets) {
      ladder[st.level] = st.questions.length
      n += st.questions.length
      for (const q of st.questions) solFigs += (q.figures ?? []).length
    }
  return { n, ladder: JSON.stringify(ladder), solFigs }
}
const quizKeyOf = (l: any): string => {
  const qb = l.blocks.find((b: any) => b.kind === 'quiz')
  return qb ? qb.items.map((i: any) => i.answer).join('') : 'none'
}

const RAW: Record<string, string> = {
  cg201: Bun.file('/home/z/my-project/docs/research/cg-ch02-wip/part-cg201.ts').text() as unknown as string,
  cg202: Bun.file('/home/z/my-project/docs/research/cg-ch02-wip/part-cg202.ts').text() as unknown as string,
  cg205: Bun.file('/home/z/my-project/docs/research/cg-ch02-wip/part-cg205.ts').text() as unknown as string,
}
const rawOf = async (k: string): Promise<string> => await (RAW[k] as unknown as Promise<string>)

const allowed = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']

const seat = async (
  tag: string,
  l: any,
  id: string,
  number: string,
  title: string,
  key: string,
  prereqs: string[],
  pins: Array<[string, string[]]>,
  extra?: (s: string) => void,
) => {
  console.log(`SEAT ${tag} — ${number}`)
  chk(`${tag} id verbatim`, l.id === id, l.id)
  chk(`${tag} number`, l.number === number, l.number)
  chk(`${tag} title verbatim`, l.title === title, l.title)
  const w = countLessonWords(l)
  console.log(`  words: ${w}`)
  chk(`${tag} word floor >= 8600`, w >= 8600, String(w))
  chk(`${tag} quiz 5 items, key ${key}`, quizKeyOf(l) === key, quizKeyOf(l))
  const qb = l.blocks.find((b: any) => b.kind === 'quiz')
  chk(`${tag} quiz explains >= 30`, qb && qb.items.every((i: any) => (i.explain ?? '').length >= 30))
  const c = ladderOf(l)
  chk(`${tag} exercises 15 pinned ladder`, c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk(`${tag} solution figures >= 3`, c.solFigs >= 3, String(c.solFigs))
  chk(`${tag} every exercise has answer`, (() => {
    const exb = l.blocks.find((b: any) => b.kind === 'exercises')
    return exb && exb.sets.every((st: any) => st.questions.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0 && Array.isArray(q.solution) && q.solution.length > 0))
  })())
  const bodyFigs = l.blocks.filter((b: any) => b.kind === 'figure').length
  chk(`${tag} body figures >= 8`, bodyFigs >= 8, String(bodyFigs))
  const kinds = new Set(l.blocks.map((b: any) => b.kind))
  chk(`${tag} terms+formula+derivation+example+table+callout+equation`, ['terms', 'formula', 'derivation', 'example', 'table', 'callout', 'equation'].every((k) => kinds.has(k)), [...kinds].join(','))
  chk(`${tag} prerequisites exact`, JSON.stringify(l.prerequisites) === JSON.stringify(prereqs), JSON.stringify(l.prerequisites))
  chk(`${tag} sources exact`, JSON.stringify(l.sources) === JSON.stringify(['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground']))
  const s = JSON.stringify(l)
  for (const [pin, needles] of pins) for (const nd of needles) chk(`${tag} pin: ${pin}`, s.includes(nd), nd)
  const hexes = [...new Set((s.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
  chk(`${tag} DLD slate palette only`, hexes.every((h) => allowed.includes(h)), hexes.join(','))
  const raw = await rawOf(tag)
  const plainCaret = raw
    .split('\n')
    .map((line) => line.replace(/\$\$[^$]*\$\$/g, '').replace(/\$[^$]*\$/g, '').replace(/(formula|latex): '(?:[^'\\]|\\.)*'/g, '').replace(/(formula|latex): "(?:[^"\\]|\\.)*"/g, ''))
    .join('\n')
  chk(`${tag} no visible carets outside $...$`, !plainCaret.includes('^'))
  chk(`${tag} no placeholders`, !s.includes('TODO') && !s.includes('XXX') && !s.includes('待补充'))
  if (extra) extra(s)
}

await seat(
  'cg201',
  lessonCg201,
  'cg-line-slope-and-the-forms-of-its-equation',
  '2.1',
  'Slope and the Forms of a Line’s Equation',
  '32041',
  ['cg-axes-quadrants-and-the-address-of-a-point', 'cg-cartesian-coordinates', 'al-slope-the-steepness-theorem'],
  [
    ['slope witnesses 4/3 and -2/3', ['4/3', '−2/3']],
    ['point-slope line 4x − 3y + 2 = 0', ['4x − 3y + 2 = 0']],
    ['intercept form 2x + 3y − 12 = 0', ['2x + 3y − 12 = 0']],
    ['axis cuts (6, 0) and (0, 4)', ['(6, 0)', '(0, 4)']],
    ['slope-intercept y = −(2/3)x + 4', ['−(2/3)x + 4']],
    ['normal p = 12/5 = 2.4000000', ['2.4000000']],
    ['2x+3y=12 normal p = 3.3282012', ['3.3282012']],
    ['normal cos/sin 0.5547002 / 0.8320503', ['0.5547002', '0.8320503']],
    ['parametric (4.5, 7.3301270)', ['(4.5, 7.3301270)', '7.3301270']],
    ['opposite parametric (−0.5, −1.3301270)', ['−1.3301270']],
    ['collinear witness (7, 10)', ['(7, 10)']],
    ['perp through (1,2) slope product −1', ['−1']],
  ],
)

await seat(
  'cg202',
  lessonCg202,
  'cg-angles-distances-and-concurrency',
  '2.2',
  'Angles, Distances and Concurrency',
  '42310',
  ['cg-line-slope-and-the-forms-of-its-equation', 'cg-distance-section-and-the-area-of-a-polygon'],
  [
    ['angle 45° (m1=2, m2=-3)', ['45°']],
    ['d((1,2), L) = 1/5 = 0.2000000', ['0.2000000']],
    ['d((3,4), 3x−4y−8=0) = 3', ['3x − 4y − 8 = 0']],
    ['parallel distance 9/5 = 1.8000000', ['1.8000000']],
    ['foot (28/25, 54/25) = (1.12, 2.16)', ['1.12', '2.16']],
    ['image (31/25, 58/25) = (1.24, 2.32)', ['1.24', '2.32']],
    ['sides −15 vs +22 opposite', ['−15', '22']],
    ['concurrency I = (3/5, 8/5)', ['(3/5, 8/5)']],
    ['third line 3x+2y−5=0', ['3x + 2y − 5 = 0']],
    ['amplitude bound [−5, 5]', ['−5, 5']],
    ['min/max band 7/5–17/5', ['1.4', '3.4']],
  ],
)

await seat(
  'cg205',
  lessonCg205,
  'cg-rotation-of-axes-and-the-invariants',
  '2.5',
  'Rotation of Axes and the Invariants',
  '43120',
  ['cg-shifting-the-axes-to-the-origin', 'cg-polar-coordinates'],
  [
    ['re-address (4,2)->(4.4641016, −0.2679492)', ['4.4641016', '−0.2679492']],
    ['x−y=0 at 45° -> Y=0, (2,2) reads (2.8284271, 0)', ['2.8284271', '0.0000000']],
    ['x+y=1 at 45° -> X = 0.7071068', ['0.7071068']],
    ['intercept invariant 25/144 = 0.1736111', ['25/144', '0.1736111']],
    ['rotated intercepts 2.6097871 / 6.1096635', ['2.6097871', '6.1096635']],
    ['origin distance 12/5 = 2.4000000 invariant', ['2.4000000']],
    ['cross-term honesty named', ['cross-term']],
    ['chapter synthesis named', ['2.1', '2.5']],
  ],
  (s: string) => {
    chk('cg205 ch.3 handoff named', s.includes('Pair of Straight Lines'))
  },
)

console.log(`v-cg151 HARNESS: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
