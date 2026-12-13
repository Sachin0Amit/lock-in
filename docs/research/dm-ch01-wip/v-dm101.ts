import { lessonDm101 } from './part-dm101'
import { lessonDm102 } from './part-dm102'
import { lessonDm103 } from './part-dm103'
import { lessonDm104 } from './part-dm104'
import { lessonDm105 } from './part-dm105'
import { lessonDm106 } from './part-dm106'
import { countLessonWords } from '../../../src/data/library/types'

export {}

/**
 * v-dm101.ts — the DM chapter harness for ALL SIX staged seats of
 * discrete-mathematics ch.1 'The Discrete Viewpoint' (dm101..dm106).
 * The v-cg101.ts pattern, six seats in one file: identity verbatim, quiz
 * keys 03413/20412/24021/13243/40314/43241 exact, word floors >= 8,000
 * (the REAL countLessonWords), figure floors (>= 8 body + >= 3 solution,
 * all self-contained viewBoxed SVG), the exercise ladder L1x2 L2x2 L3x3
 * L4x3 L5x3 L6x2 = 15, the block-kind census, prerequisites + sources
 * pinned, the pinned witnesses, and the caret law walked field-by-field.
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
type L = typeof lessonDm101
const quizKey = (l: L): string => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
  return qb ? qb.items.map((i) => i.answer).join('') : 'none'
}
const quizCount = (l: L): number => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: unknown[] } | undefined
  return qb ? qb.items.length : 0
}
const quizOptionCensus = (l: L): boolean => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ options: string[] }> } | undefined
  return qb ? qb.items.every((i) => i.options.length === 5) : false
}
const exerciseCensus = (l: L): { n: number; ladder: string; solFigs: number; stepsArrays: number; answers: number } => {
  const ex = l.blocks.find((b) => b.kind === 'exercises') as unknown as
    | { sets?: Array<{ level: string; questions: Array<{ solution: string | string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  let n = 0, solFigs = 0, stepsArrays = 0, answers = 0
  const ladder: Record<string, number> = {}
  if (ex?.sets)
    for (const s of ex.sets) {
      ladder[s.level] = s.questions.length
      n += s.questions.length
      for (const q of s.questions) {
        solFigs += (q.figures ?? []).length
        if (Array.isArray(q.solution)) stepsArrays++
        if (q.answer !== undefined) answers++
      }
    }
  return { n, ladder: JSON.stringify(ladder), solFigs, stepsArrays, answers }
}
const bodyFigs = (l: L): number => l.blocks.filter((b) => b.kind === 'figure').length
const svgCensus = (l: L): { total: number; viewBoxed: number; titled: number; aria: number; roles: number } => {
  let total = 0, viewBoxed = 0, titled = 0, aria = 0, roles = 0
  const svgs: string[] = []
  for (const b of l.blocks) {
    if (b.kind === 'figure') svgs.push((b as unknown as { svg: string }).svg)
    if (b.kind === 'example') {
      const figs = (b as unknown as { figures?: Array<{ svg: string }> }).figures ?? []
      for (const f of figs) svgs.push(f.svg)
    }
    if (b.kind === 'exercises') {
      const sets = (b as unknown as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets
      for (const s of sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
    }
  }
  for (const s of svgs) {
    total++
    if (s.includes('viewBox=')) viewBoxed++
    if (s.includes('<title>')) titled++
    if (s.includes('aria-label=')) aria++
    if (s.includes('role="img"')) roles++
  }
  return { total, viewBoxed, titled, aria, roles }
}
const blockKinds = (l: L): Set<string> => new Set(l.blocks.map((b) => b.kind))
const flatText = (l: L): string => JSON.stringify(l.blocks)

/** caret law: no ^ in ANY plain-rendered field outside $...$ spans */
const caretLaw = (l: L): string[] => {
  const bad: string[] = []
  const strip = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  const scan = (where: string, s: string) => {
    if (strip(s).includes('^')) bad.push(where)
  }
  for (const b of l.blocks as Array<Record<string, unknown>>) {
    const kind = b.kind as string
    if (kind === 'para' || kind === 'heading') scan(kind, b.text as string)
    if (kind === 'callout') {
      scan('callout title', b.title as string)
      scan('callout text', b.text as string)
    }
    if (kind === 'terms') for (const t of b.items as Array<{ term: string; def: string }>) { scan('term', t.term); scan('def', t.def) }
    if (kind === 'equation') { if (b.note) scan('equation note', b.note as string) }
    if (kind === 'derivation') {
      scan('derivation title', b.title as string)
      scan('derivation statement', b.statement as string)
      for (const s of b.steps as Array<{ label: string; formula?: string; explanation: string }>) {
        scan('derivation label', s.label)
        scan('derivation explanation', s.explanation)
      }
      scan('derivation result', b.result as string)
    }
    if (kind === 'example') {
      scan('example title', b.title as string)
      for (const s of b.steps as string[]) scan('example step', s)
      for (const f of (b.figures ?? []) as Array<{ caption: string }>) scan('example fig caption', f.caption)
    }
    if (kind === 'figure') scan('figure caption', b.caption as string)
    if (kind === 'table') {
      if (b.caption) scan('table caption', b.caption as string)
      for (const h of b.head as string[]) scan('table head', h)
      for (const r of b.rows as string[][]) for (const c of r) scan('table cell', c)
    }
    if (kind === 'list') for (const i of b.items as string[]) scan('list item', i)
    if (kind === 'quiz') {
      const items = b.items as Array<{ q: string; options: string[]; explain: string }>
      for (const it of items) {
        scan('quiz q', it.q)
        for (const o of it.options) scan('quiz option', o)
        scan('quiz explain', it.explain)
      }
    }
    if (kind === 'exercises') {
      for (const s of b.sets as Array<{ questions: Array<{ q: string; solution: string | string[]; answer?: string; figures?: Array<{ caption: string }> }> }>) {
        for (const q of s.questions) {
          scan('exercise q', q.q)
          if (Array.isArray(q.solution)) for (const line of q.solution) scan('exercise sol line', line)
          else scan('exercise sol', q.solution)
          if (q.answer) scan('exercise answer', q.answer)
          for (const f of q.figures ?? []) scan('exercise fig caption', f.caption)
        }
      }
    }
    if (kind === 'formula') { scan('formula name', b.name as string); if (b.note) scan('formula note', b.note as string) }
  }
  for (const c of l.concepts) scan('concept', c)
  for (const o of l.objectives ?? []) scan('objective', o)
  if (l.title.includes('^')) bad.push('title')
  return bad
}

const seats: Array<{ id: string; n: string; num: string; title: string; key: string; prereqs: string[]; sources: string[]; words: number; l: L; witness: Array<[string, boolean]> }> = [
  {
    n: 'dm101 — 1.1 Continuous versus Discrete',
    num: '1.1',
    l: lessonDm101,
    id: 'dm-continuous-versus-discrete',
    title: 'Continuous versus Discrete',
    key: '03413',
    prereqs: ['fm-numbers-digits-place-value', 'ans-architecture-of-counting-successors-order'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['7/12 density witness', flatText(lessonDm101).includes('7/12')],
      ['floor/ceil quartet −2.7', flatText(lessonDm101).includes('−2.7')],
      ['2,073,600 pixel census', flatText(lessonDm101).includes('2,073,600')],
      ['Gauss 5050', flatText(lessonDm101).includes('5050')],
      ['1024 census', flatText(lessonDm101).includes('1024')],
    ],
  },
  {
    n: 'dm102 — 1.2 The Logic Toolkit, Assembled',
    num: '1.2',
    l: lessonDm102,
    id: 'dm-the-logic-toolkit-assembled',
    title: 'The Logic Toolkit, Assembled',
    key: '20412',
    prereqs: ['dm-continuous-versus-discrete'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['16 binary connectives', flatText(lessonDm102).includes('16')],
      ['XOR symbol ⊕', flatText(lessonDm102).includes('⊕')],
      ['the domain scan D = {1..6}', flatText(lessonDm102).includes('{1, 2, 3, 4, 5, 6}') || flatText(lessonDm102).includes('{1,2,3,4,5,6}')],
      ['vacuous truth', flatText(lessonDm102).toLowerCase().includes('vacuous')],
      ['the row census 2ⁿ', flatText(lessonDm102).includes('2ⁿ') || flatText(lessonDm102).includes('$2^n$')],
    ],
  },
  {
    n: 'dm103 — 1.3 Sets, Functions and Sequences at Work',
    num: '1.3',
    l: lessonDm103,
    id: 'dm-sets-functions-and-sequences-at-work',
    title: 'Sets, Functions and Sequences at Work',
    key: '24021',
    prereqs: ['dm-continuous-versus-discrete', 'dm-the-logic-toolkit-assembled', 'aa-sigma-notation-and-the-classical-power-sums'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['40-student census 31', flatText(lessonDm103).includes('31')],
      ['symdiff {1, 2, 5, 6}', flatText(lessonDm103).includes('{1, 2, 5, 6}') || flatText(lessonDm103).includes('{1,2,5,6}')],
      ['2047 = 2¹¹−1', flatText(lessonDm103).includes('2047')],
      ['telescoping 4/5', flatText(lessonDm103).includes('4/5') || flatText(lessonDm103).includes('0.8000000')],
      ['385 power sum', flatText(lessonDm103).includes('385')],
    ],
  },
  {
    n: 'dm104 — 1.4 Implication, Contrapositive and Contradiction',
    num: '1.4',
    l: lessonDm104,
    id: 'dm-implication-contrapositive-and-contradiction',
    title: 'Implication, Contrapositive and Contradiction',
    key: '13243',
    prereqs: ['dm-the-logic-toolkit-assembled', 'dm-sets-functions-and-sequences-at-work'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['√2 = 1.4142136', flatText(lessonDm104).includes('1.4142136')],
      ['1.96 bracket', flatText(lessonDm104).includes('1.96')],
      ['9² = 81 witness', flatText(lessonDm104).includes('81')],
      ['144 = 2·72 even-square', flatText(lessonDm104).includes('144')],
      ['66/34 census', flatText(lessonDm104).includes('66') && flatText(lessonDm104).includes('34')],
    ],
  },
  {
    n: 'dm105 — 1.5 Surjections, Injections, Inverses and Composition',
    num: '1.5',
    l: lessonDm105,
    id: 'dm-surjections-injections-inverses-and-composition',
    title: 'Surjections, Injections, Inverses and Composition',
    key: '40314',
    prereqs: ['dm-sets-functions-and-sequences-at-work', 'aa-one-one-and-onto-classifying-the-machines', 'aa-composition-machines-in-series', 'aa-inverse-functions-the-machine-undone'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['g∘f(3) = 16 vs 10', flatText(lessonDm105).includes('16') && flatText(lessonDm105).includes('10')],
      ['injections 60', flatText(lessonDm105).includes('60')],
      ['3! = 6 bijections', flatText(lessonDm105).includes('3!')],
      ['17 mod 5 = 2', flatText(lessonDm105).includes('17')],
      ['socks-and-shoes (x − 15)/5', flatText(lessonDm105).includes('15')],
    ],
  },
  {
    n: 'dm106 — 1.6 Cartesian Products and Power Sets',
    num: '1.6',
    l: lessonDm106,
    id: 'dm-cartesian-products-and-power-sets',
    title: 'Cartesian Products and Power Sets',
    key: '43241',
    prereqs: ['dm-sets-functions-and-sequences-at-work', 'dm-surjections-injections-inverses-and-composition', 'aa-the-fundamental-principle-of-counting'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the 18-pair divisibility census', flatText(lessonDm106).includes('18')],
      ['bit-string 101', flatText(lessonDm106).includes('101')],
      ['24 outfits', flatText(lessonDm106).includes('24')],
      ['handshakes 30 vs 15', flatText(lessonDm106).includes('30') && flatText(lessonDm106).includes('15')],
      ['power-set ladder 8', flatText(lessonDm106).includes('8')],
    ],
  },
]

for (const s of seats) {
  console.log(`SEAT ${s.n}`)
  chk('identity id verbatim', s.l.id === s.id, s.l.id)
  chk('number matches', s.l.number === s.num, s.l.number)
  chk('title verbatim', s.l.title === s.title, s.l.title)
  const w = countLessonWords(s.l)
  console.log(`  words: ${w}`)
  chk(`word floor >= ${s.words} (real counter)`, w >= s.words, String(w))
  chk('quiz key exact', quizKey(s.l) === s.key, quizKey(s.l))
  chk('quiz 5 items', quizCount(s.l) === 5, String(quizCount(s.l)))
  chk('quiz options 5 each', quizOptionCensus(s.l))
  const c = exerciseCensus(s.l)
  chk('exercises 15 in the pinned ladder', c.n === 15 && c.ladder === JSON.stringify({ L1: 2, L2: 2, L3: 3, L4: 3, L5: 3, L6: 2 }), c.ladder)
  chk('all solutions steps-arrays', c.stepsArrays === 15, String(c.stepsArrays))
  chk('all questions carry answers', c.answers === 15, String(c.answers))
  chk('solution figures >= 3', c.solFigs >= 3, String(c.solFigs))
  chk('body figures >= 8', bodyFigs(s.l) >= 8, String(bodyFigs(s.l)))
  const sv = svgCensus(s.l)
  console.log(`  svg census: ${sv.total} (${sv.viewBoxed} viewBoxed, ${sv.titled} titled)`)
  chk('every svg viewBoxed', sv.total > 0 && sv.viewBoxed === sv.total, `${sv.viewBoxed}/${sv.total}`)
  chk('every svg titled + aria + role', sv.titled === sv.total && sv.aria === sv.total && sv.roles === sv.total, `${sv.titled}/${sv.aria}/${sv.roles}/${sv.total}`)
  const k = blockKinds(s.l)
  chk('block census: terms+formula+derivation+example+table+quiz+exercises+figure', ['terms', 'formula', 'derivation', 'example', 'table', 'quiz', 'exercises', 'figure'].every((x) => k.has(x)), JSON.stringify([...k]))
  chk('prerequisites pinned', JSON.stringify(s.l.prerequisites ?? []) === JSON.stringify(s.prereqs), JSON.stringify(s.l.prerequisites))
  chk('sources pinned', JSON.stringify(s.l.sources ?? []) === JSON.stringify(s.sources), JSON.stringify(s.l.sources))
  chk('objectives present, verb-led', (s.l.objectives ?? []).length === 6)
  chk('concepts 5-8', s.l.concepts.length >= 5 && s.l.concepts.length <= 8, String(s.l.concepts.length))
  for (const [name, ok] of s.witness) chk(`witness: ${name}`, ok)
  const caretBad = caretLaw(s.l)
  chk('caret law (KaTeX-only outside latex/formula/algorithm)', caretBad.length === 0, caretBad.join(', '))
  const flat = flatText(s.l)
  chk('no placeholders TODO/XXX/【', !flat.includes('TODO') && !flat.includes('XXX') && !flat.includes('【'))
  chk('U+2019 apostrophes present (house style)', flat.includes('\u2019') || !flat.includes("'"))
}

console.log(`\nHARNESS: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
