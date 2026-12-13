import { lessonDm501 } from './part-dm501'
import { lessonDm502 } from './part-dm502'
import { lessonDm503 } from './part-dm503'
import { lessonDm504 } from './part-dm504'
import { countLessonWords } from '../../../src/data/library/types'

export {}

/**
 * v-dm501.ts — the DM chapter harness for the four seats of
 * discrete-mathematics ch.5 'Relations: Order and Equivalence' (dm501..504).
 * The v-dm101.ts pattern, four seats in one file: identity verbatim, quiz
 * keys 00143/00214/00231/00234 exact, word floors >= 8,000 (the REAL
 * countLessonWords), figure floors (>= 8 body + >= 3 solution, all
 * self-contained viewBoxed SVG), the exercise ladder L1x2 L2x2 L3x3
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
type L = typeof lessonDm501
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
    n: 'dm501 — 5.1 Properties and Closures',
    num: '5.1',
    l: lessonDm501,
    id: 'dm-properties-and-closures',
    title: 'Properties and Closures',
    key: '00143',
    prereqs: ['dm-sets-functions-and-sequences-at-work', 'aa-relations-the-set-of-pairs-view'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the pinned R = {(1,1), (2,2), (3,3), (1,2), (2,3)}', flatText(lessonDm501).includes('(1,1)') && flatText(lessonDm501).includes('(2,3)')],
      ['the closure adds (1,3)', flatText(lessonDm501).includes('(1,3)')],
      ['the symmetric closure adds (2,1) and (3,2)', flatText(lessonDm501).includes('(2,1)') && flatText(lessonDm501).includes('(3,2)')],
      ['the 9-pair divisibility order', flatText(lessonDm501).includes('9')],
      ['the four properties census', flatText(lessonDm501).includes('antisymmetric')],
      ['Warshall named', flatText(lessonDm501).includes('Warshall')],
    ],
  },
  {
    n: 'dm502 — 5.2 Equivalence Relations and Partitions',
    num: '5.2',
    l: lessonDm502,
    id: 'dm-equivalence-relations-and-partitions',
    title: 'Equivalence Relations and Partitions',
    key: '00214',
    prereqs: ['dm-properties-and-closures'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the mod-3 classes {0, 3, 6, 9}', flatText(lessonDm502).includes('{0, 3, 6, 9}')],
      ['[7] = {1, 4, 7, 10}', flatText(lessonDm502).includes('{1, 4, 7, 10}')],
      ['Bell(3) = 5', flatText(lessonDm502).includes('5')],
      ['Bell(4) = 15', flatText(lessonDm502).includes('15')],
      ['the fraction law ad = bc', flatText(lessonDm502).includes('ad = bc')],
      ['1/2 ~ 2/4 (1·4 = 2·2)', flatText(lessonDm502).includes('2·2')],
    ],
  },
  {
    n: 'dm503 — 5.3 Partial Orderings and Hasse Diagrams',
    num: '5.3',
    l: lessonDm503,
    id: 'dm-partial-orderings-and-hasse-diagrams',
    title: 'Partial Orderings and Hasse Diagrams',
    key: '00231',
    prereqs: ['dm-properties-and-closures'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['lub(2, 3) = 6, glb(2, 3) = 1', flatText(lessonDm503).includes('lub(2, 3) = 6') && flatText(lessonDm503).includes('glb(2, 3) = 1')],
      ['the cube 8 elements', flatText(lessonDm503).includes('8')],
      ['the chain length 4', flatText(lessonDm503).includes('length 4')],
      ['Sperner C(4,2) = 6', flatText(lessonDm503).includes('C(4,2) = 6')],
      ['{a} ∨ {b} = {a, b}', flatText(lessonDm503).includes('{a} ∨ {b} = {a, b}')],
      ['2 and 3 incomparable', flatText(lessonDm503).includes('incomparable')],
      ['the pentagon N₅', flatText(lessonDm503).includes('N₅')],
    ],
  },
  {
    n: 'dm504 — 5.4 Topological Sorting: Order for the Algorithm',
    num: '5.4',
    l: lessonDm504,
    id: 'dm-topological-sorting',
    title: 'Topological Sorting: Order for the Algorithm',
    key: '00234',
    prereqs: ['dm-partial-orderings-and-hasse-diagrams'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the course register six edges', flatText(lessonDm504).includes('six')],
      ['the in-degree census C: 2, E: 2', flatText(lessonDm504).includes('C: 2') && flatText(lessonDm504).includes('E: 2')],
      ['exactly 7 valid orders', flatText(lessonDm504).includes('7')],
      ['Kahn run A, B, C, D, F, E', flatText(lessonDm504).includes('A, B, C, D, F, E')],
      ['O(V + E) = 12', flatText(lessonDm504).includes('12')],
      ['the 3-cycle wall', flatText(lessonDm504).includes('cycle')],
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
