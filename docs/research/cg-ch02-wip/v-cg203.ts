import { lessonCg203 } from './part-cg203'
import { countLessonWords } from '/home/z/my-project/src/data/library/types'

export {}

/**
 * v-cg203.ts — the RUN 152 seat-C harness for part-cg203.ts ('The Family
 * of Lines', 2.3, the orchestrator-written seat). Mirrors pins_cg2.py's
 * cg203 section + cg203_geo.py's figure engine (154/154 pre-prose) and the
 * v-cg151.ts seat law: identity verbatim, word floor, quiz key 40113 (the
 * RUN 151 re-key reserve), 15-exercise ladder, solution figures, palette
 * census, no carets outside $...$, no placeholders.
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

const allowed = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']

const l: any = lessonCg203
console.log('SEAT cg203 — 2.3 The Family of Lines (ORCHESTRATOR-WRITTEN, RUN 152)')
chk('id verbatim', l.id === 'cg-the-family-of-lines', l.id)
chk('number', l.number === '2.3', l.number)
chk('title verbatim', l.title === 'The Family of Lines', l.title)
const w = countLessonWords(l)
console.log(`  words: ${w}`)
chk('word floor >= 8600', w >= 8600, String(w))
chk('quiz 5 items, key 40113 (the re-keyed reserve)', quizKeyOf(l) === '40113', quizKeyOf(l))
const qb = l.blocks.find((b: any) => b.kind === 'quiz')
chk('quiz explains >= 30', qb && qb.items.every((i: any) => (i.explain ?? '').length >= 30))
const c = ladderOf(l)
chk('exercises 15 pinned ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
chk('solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
chk('every exercise has answer', (() => {
  const exb = l.blocks.find((b: any) => b.kind === 'exercises')
  return exb && exb.sets.every((st: any) => st.questions.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0 && Array.isArray(q.solution) && q.solution.length > 0))
})())
const bodyFigs = l.blocks.filter((b: any) => b.kind === 'figure').length
chk('body figures >= 8', bodyFigs >= 8, String(bodyFigs))
const kinds = new Set(l.blocks.map((b: any) => b.kind))
chk('terms+formula+derivation+example+table+callout+equation', ['terms', 'formula', 'derivation', 'example', 'table', 'callout', 'equation'].every((k) => kinds.has(k)), [...kinds].join(','))
chk('prerequisites exact', JSON.stringify(l.prerequisites) === JSON.stringify(['cg-angles-distances-and-concurrency']), JSON.stringify(l.prerequisites))
chk('sources exact', JSON.stringify(l.sources) === JSON.stringify(['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground']), JSON.stringify(l.sources))
const s = JSON.stringify(l)

// ---- the engine pins (pins_cg2.py cg203 section + cg203_geo.py) ----
const pins: Array<[string, string[]]> = [
  ['pencil through I(3/5, 8/5) = (0.6, 1.6)', ['(3/5, 8/5)', '(0.6, 1.6)']],
  ['expanded member (2+λ)x + (3−λ)y + (λ−6) = 0', ['(2+λ)x + (3−λ)y + (λ−6) = 0']],
  ['slope machine −(2+λ)/(3−λ)', ['−(2+λ)/(3−λ)']],
  ['fixed point (−1, −1) for a(x+1)+b(y+1)', ['a(x + 1) + b(y + 1)', '(−1, −1)']],
  ['spot checks (1, 1) and (2, 3)', ['(1, 1)', '(2, 3)']],
  ['centroid G(8/3, 8/3) = (2.6666667, 2.6666667)', ['(8/3, 8/3)', '2.6666667']],
  ['identity L(A)+L(B)+L(C) = 3·L(G)', ['3·L(G)']],
  ['witness sum 17 for 2x − y + 3', ['17']],
  ['sum-zero member 16x − 31y + 40 = 0', ['16x − 31y + 40 = 0']],
  ['λ = −22/3 through G', ['−22/3']],
  ['signed values +25/+42/−67', ['25', '42', '−67']],
  ['farthest λ = 37/24 = 1.5416667', ['37/24', '1.5416667']],
  ['farthest member 85x + 35y − 107 = 0', ['85x + 35y − 107 = 0']],
  ['coefficients (85/24, 35/24, −107/24)', ['(85/24)x + (35/24)y − (107/24)']],
  ['distance 13√2/5 = 3.6769553 = |IQ| = √338/5', ['13√2/5', '3.6769553', '√338/5']],
  ['IQ slope 7/17; member slope −17/7', ['7/17', '−17/7']],
  ['24λ = 37 step', ['24λ = 37']],
  ['nearest member 7x − 17y + 23 = 0 at λ = −11/2', ['7x − 17y + 23 = 0', '−11/2']],
  ['L₁(Q) = 11, L₂(Q) = 2', ['11', 'L₂(Q) = 2']],
  ['intercept-sum family → (2, 2)', ['(2, 2)', 'b(x − 2) + a(y − 2)']],
  ['intercept members 2x+y=6, x+y=4, x+2y=6, x+5y=12, 5x+y=12', ['2x + y = 6', 'x + y = 4', 'x + 2y = 6', 'x + 5y = 12', '5x + y = 12']],
  ['slope demand λ = 8 → 10x − 5y + 2 = 0', ['λ = 8', '10x − 5y + 2 = 0']],
  ['perp demand λ = 1/2 → 5x + 5y − 11 = 0', ['1/2', '5x + 5y − 11 = 0']],
  ['distance demand λ² + 10λ − 23 = 0 → λ = −5 ± 4√3', ['λ² + 10λ − 23 = 0', '−5 ± 4√3']],
  ['surd members (−3+4√3)x + (8−4√3)y − (11−4√3) = 0', ['(−3 + 4√3)x + (8 − 4√3)y − (11 − 4√3)']],
  ['surd values 1.9282032 / −11.9282032', ['1.9282032', '−11.9282032']],
  ['surd identity (11 ∓ 4√3)² = 169 ∓ 88√3', ['169 ∓ 88√3']],
  ['slope 1 impossible (−2 = 3 contradiction)', ['−2 = 3']],
  ['equation tags (2.13)-(2.17)', ['(2.13)', '(2.14)', '(2.15)', '(2.16)', '(2.17)']],
  ['intercept relation 8a + 3b = 5ab (L6.2)', ['8a + 3b = 5ab']],
  ['vertical/horizontal limit members', ['x = 3/5', 'y = 8/5']],
]
for (const [pin, needles] of pins) for (const nd of needles) chk(`pin: ${pin}`, s.includes(nd), nd)

// tags present as \tag{2.1x} in the equation blocks
const eqTags = (l.blocks.filter((b: any) => b.kind === 'equation') as any[]).map((b) => b.latex)
for (const t of ['\\tag{2.13}', '\\tag{2.14}', '\\tag{2.15}', '\\tag{2.16}', '\\tag{2.17}']) chk(`tag ${t} in an equation block`, eqTags.some((x) => x.includes(t)), t)

// palette census
const hexes = [...new Set((s.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
chk('DLD slate palette only', hexes.every((h) => allowed.includes(h)), hexes.join(','))

// raw-text laws
const raw = Bun.file('/home/z/my-project/docs/research/cg-ch02-wip/part-cg203.ts').text() as unknown as Promise<string> as unknown as string
const rawText = await raw
const plainCaret = rawText
  .split('\n')
  .map((line) => line.replace(/\$\$[^$]*\$\$/g, '').replace(/\$[^$]*\$/g, '').replace(/(formula|latex): '(?:[^'\\]|\\.)*'/g, '').replace(/(formula|latex): "(?:[^"\\]|\\.)*"/g, ''))
  .join('\n')
chk('no visible carets outside $...$', !plainCaret.includes('^'))
chk('no placeholders', !s.includes('TODO') && !s.includes('XXX') && !s.includes('待补充'))
chk('first line is the type import', rawText.startsWith("import type { Lesson } from '../../../src/data/library/types'"))
chk('SVG text floor >= 10.5 (no font-size below)', !/font-size="(?:10\.[0-4]|[0-9](?:\.[0-9])?)["]/g.test(rawText))

console.log(`v-cg203 HARNESS: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
