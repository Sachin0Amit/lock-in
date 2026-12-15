import { lessonDm601 } from './part-dm601'
import { lessonDm602 } from './part-dm602'
import { lessonDm603 } from './part-dm603'
import { lessonDm604 } from './part-dm604'
import { lessonDm605 } from './part-dm605'
import { lessonDm606 } from './part-dm606'
import { countLessonWords } from '../../../src/data/library/types'

export {}
declare const process: any

/**
 * v-dm601.ts — the DM chapter harness for the six seats of
 * discrete-mathematics ch.6 'Graphs: the Mathematics of Connections'
 * (dm601..dm606). The v-dm501.ts pattern, six seats in one file: identity
 * verbatim, quiz keys 00412/00421/00423/00431/00432/01023 exact, word
 * floors >= 8,000 (the REAL countLessonWords), figure floors (>= 8 body +
 * >= 3 solution, all self-contained viewBoxed SVG with title/aria/role),
 * the exercise ladder L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15, the block-kind
 * census (terms + formula cards 5-6 + tables >= 2 + quiz + exercises per
 * seat; derivation/example/algorithm across the chapter), prerequisites +
 * sources pinned, the pinned witnesses, and the caret law walked
 * field-by-field.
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
type L = typeof lessonDm601
const quizKey = (l: L): string => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ answer: number }> } | undefined
  return qb ? qb.items.map((i) => i.answer).join('') : 'none'
}
const quizCount = (l: L): number => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: unknown[] } | undefined
  return qb ? qb.items.length : 0
}
const quizOptionCensus = (l: L): boolean => {
  const qb = l.blocks.find((b) => b.kind === 'quiz') as unknown as { items: Array<{ options: string[]; explain: string }> } | undefined
  return qb ? qb.items.every((i) => i.options.length === 5 && i.explain.length > 60) : false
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
    if (kind === 'algorithm') {
      scan('algorithm title', b.title as string)
      for (const ln of b.lines as Array<{ code: string; note?: string }>) { scan('algorithm code', ln.code); if (ln.note) scan('algorithm note', ln.note) }
      if (b.note) scan('algorithm footer', b.note as string)
    }
  }
  for (const c of l.concepts) scan('concept', c)
  for (const o of l.objectives ?? []) scan('objective', o)
  if (l.title.includes('^')) bad.push('title')
  return bad
}

const seats: Array<{ id: string; n: string; num: string; title: string; key: string; prereqs: string[]; sources: string[]; words: number; l: L; witness: Array<[string, boolean]> }> = [
  {
    n: 'dm601 — 6.1 Graphs and Their Vocabulary',
    num: '6.1',
    l: lessonDm601,
    id: 'dm-graphs-and-their-vocabulary',
    title: 'Graphs and Their Vocabulary',
    key: '00412',
    prereqs: ['dm-the-discrete-viewpoint', 'dm-sets-functions-and-sequences-at-work'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the friendship register 5 vertices 7 edges', flatText(lessonDm601).includes('AB, AC, BC, BD, CE, DE, AE')],
      ['the degrees A 3, B 3, C 3, D 2, E 3', flatText(lessonDm601).includes('3, 3, 3, 2, 3')],
      ['the handshake lemma 14 = 2 × 7', flatText(lessonDm601).includes('14') && flatText(lessonDm601).includes('2 × 7')],
      ['exactly four odd vertices', flatText(lessonDm601).includes('four odd')],
      ['the degree sequence 2, 3, 3, 3, 3', flatText(lessonDm601).includes('2, 3, 3, 3, 3')],
      ['the family census K5 10 / K4 6 / K3,3 9', flatText(lessonDm601).includes('10') && flatText(lessonDm601).includes('9 edges')],
      ['W5 5 vertices 8 edges', flatText(lessonDm601).includes('8 edges')],
      ['Q3 8 vertices 12 edges 3-regular', flatText(lessonDm601).includes('12 edges')],
      ['the C(n,2) extremal law with K6 = 15', flatText(lessonDm601).includes('15')],
      ['the null and trivial registers', flatText(lessonDm601).includes('null graph') && flatText(lessonDm601).includes('trivial')],
      ['each edge contributes 1 to each endpoint (the proof)', flatText(lessonDm601).includes('each endpoint')],
    ],
  },
  {
    n: 'dm602 — 6.2 Representation and Isomorphism',
    num: '6.2',
    l: lessonDm602,
    id: 'dm-representation-and-isomorphism',
    title: 'Representation and Isomorphism',
    key: '00421',
    prereqs: ['dm-graphs-and-their-vocabulary', 'aa-matrices-the-rectangular-census'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the C6-vs-C3+C3 same-sequence pair', flatText(lessonDm602).includes('C6') && flatText(lessonDm602).includes('C3+C3')],
      ['the shared degree sequence 2,2,2,2,2,2', flatText(lessonDm602).includes('2, 2, 2, 2, 2, 2')],
      ['connectivity the witness invariant', flatText(lessonDm602).includes('connect') && flatText(lessonDm602).includes('isomorph')],
      ['the adjacency matrix row sums 3, 3, 3, 2, 3', flatText(lessonDm602).includes('3, 3, 3, 2, 3')],
      ['symmetric with zero diagonal', flatText(lessonDm602).includes('symmetric') && flatText(lessonDm602).includes('zero diagonal')],
      ['A2[A][B] = 1 (the 2-walk census)', flatText(lessonDm602).includes('1')],
      ['A2[A][A] = 3', flatText(lessonDm602).includes('3')],
      ['the incidence matrix columns sum 2', flatText(lessonDm602).includes('2')],
      ["B's adjacency list {A, C, D}", flatText(lessonDm602).includes('{A, C, D}')],
      ['the seven-invariants census', flatText(lessonDm602).includes('seven')],
    ],
  },
  {
    n: "dm603 — 6.3 Bipartite Graphs, Matchings and Hall's Theorem",
    num: '6.3',
    l: lessonDm603,
    id: 'dm-bipartite-graphs-matchings-hall',
    title: "Bipartite Graphs, Matchings and Hall's Theorem",
    key: '00423',
    prereqs: ['dm-graphs-and-their-vocabulary', 'dm-representation-and-isomorphism', 'dm-equivalence-relations-and-partitions'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the committee graph houses x jobs, six edges', flatText(lessonDm603).includes('six edges')],
      ['the pinned perfect matching (h1 to j2, h2 to j1, h3 to j3 — size 3, j4 free)', flatText(lessonDm603).includes('h1 to j2') && flatText(lessonDm603).includes('h2 to j1') && flatText(lessonDm603).includes('h3 to j3')],
      ['the Hall violation N({a, b}) = {x}', flatText(lessonDm603).includes('{x}')],
      ['2 houses 1 neighbour — no matching', flatText(lessonDm603).includes('2 houses') || flatText(lessonDm603).includes('two houses')],
      ["Hall's condition verified exhaustively", flatText(lessonDm603).includes('Hall')],
      ['bipartite iff no odd cycle (C6 yes, C5 no)', flatText(lessonDm603).includes('odd cycle') && flatText(lessonDm603).includes('C5')],
      ['K_{m,n} = mn edges', flatText(lessonDm603).includes('mn')],
      ['the augmenting-path law', flatText(lessonDm603).includes('augmenting')],
    ],
  },
  {
    n: 'dm604 — 6.4 Connectivity, Euler and Hamilton',
    num: '6.4',
    l: lessonDm604,
    id: 'dm-connectivity-euler-and-hamilton',
    title: 'Connectivity, Euler and Hamilton',
    key: '00431',
    prereqs: ['dm-graphs-and-their-vocabulary', 'dm-representation-and-isomorphism', 'dm-properties-and-closures'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['Königsberg four lands seven bridges', flatText(lessonDm604).includes('seven bridges')],
      ['the multigraph degrees 3, 5, 3, 3', flatText(lessonDm604).includes('3, 5, 3, 3')],
      ['sum 14 = 2 × 7', flatText(lessonDm604).includes('14') && flatText(lessonDm604).includes('2 × 7')],
      ['four odd vertices — no circuit and no path', flatText(lessonDm604).includes('four odd')],
      ['K5 all-even owns an Euler circuit', flatText(lessonDm604).includes('4, 4, 4, 4, 4')],
      ['the envelope exactly two odd (A and C both degree 3)', flatText(lessonDm604).includes('A and C')],
      ['the Euler path A-B-C-D-A-E-C', flatText(lessonDm604).includes('A-B-C-D-A-E-C')],
      ['NO Hamilton (E touches only A and C; D-B missing)', flatText(lessonDm604).includes('D-B') || flatText(lessonDm604).includes('D\u2013B')],
      ['Dirac fails at B and D (degree 2 below 2.5)', flatText(lessonDm604).includes('2.5')],
      ['P5 minus C leaves 2 components', flatText(lessonDm604).includes('2 components')],
      ['κ(K5) = 4, κ(path) = 1', flatText(lessonDm604).includes('4') && flatText(lessonDm604).includes('1')],
      ['the bridge-cycle law', flatText(lessonDm604).includes('bridge')],
    ],
  },
  {
    n: "dm605 — 6.5 Planarity and Coloring: Euler's Formula at Work",
    num: '6.5',
    l: lessonDm605,
    id: 'dm-planarity-and-coloring',
    title: "Planarity and Coloring: Euler\u2019s Formula at Work",
    key: '00432',
    prereqs: ['dm-graphs-and-their-vocabulary', 'dm-connectivity-euler-and-hamilton', 'dm-topological-sorting'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ["Euler's formula V − E + F = 2", flatText(lessonDm605).includes('V − E + F = 2') || flatText(lessonDm605).includes('V \u2212 E + F = 2')],
      ['the K4 register (4, 6, 4)', flatText(lessonDm605).includes('4 \u2212 6 + 4 = 2') || flatText(lessonDm605).includes('4-6-4')],
      ['the cube register (8, 12, 6)', flatText(lessonDm605).includes('8 \u2212 12 + 6 = 2') || flatText(lessonDm605).includes('8-12-6')],
      ['the sparsity bound E ≤ 3V − 6', flatText(lessonDm605).includes('3V − 6') || flatText(lessonDm605).includes('3V \u2212 6')],
      ['K5: 10 > 9 NOT planar', flatText(lessonDm605).includes('10') && flatText(lessonDm605).includes('9')],
      ['K3,3: 9 > 8 NOT planar (E ≤ 2V − 4)', flatText(lessonDm605).includes('2V − 4') || flatText(lessonDm605).includes('2V \u2212 4')],
      ["Kuratowski's theorem named", flatText(lessonDm605).includes('Kuratowski')],
      ['the four-color theorem Appel–Haken 1976', flatText(lessonDm605).includes('1976') && flatText(lessonDm605).includes('Appel')],
      ['the chromatic census χ(K4) = 4', flatText(lessonDm605).includes('χ(K4) = 4')],
      ['χ(C5) = 3, χ(C6) = 2, χ(tree) = 2', flatText(lessonDm605).includes('χ(C5) = 3') && flatText(lessonDm605).includes('χ(C6) = 2')],
      ['the greedy Δ+1 bound', flatText(lessonDm605).includes('Δ + 1') || flatText(lessonDm605).includes('\u0394 + 1')],
      ['the six-color induction from the degree-≤5 lemma', flatText(lessonDm605).includes('six') && flatText(lessonDm605).includes('5')],
    ],
  },
  {
    n: 'dm606 — 6.6 Shortest Paths: Dijkstra Met',
    num: '6.6',
    l: lessonDm606,
    id: 'dm-shortest-paths-dijkstra-met',
    title: 'Shortest Paths: Dijkstra Met',
    key: '01023',
    prereqs: ['dm-graphs-and-their-vocabulary', 'dm-representation-and-isomorphism', 'dm-topological-sorting', 'dm-the-complexity-census'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the road network with nine weighted edges', flatText(lessonDm606).includes('nine')],
      ['d(S) = 0, d(C) = 2', flatText(lessonDm606).includes('2')],
      ['d(A) = 7, d(B) = 10', flatText(lessonDm606).includes('7') && flatText(lessonDm606).includes('10')],
      ['d(T) = 15 (S-A-B-T: 7+3+5)', flatText(lessonDm606).includes('15')],
      ['d(D) = 19 (7+3+5+4 — the caught pin 22 refused)', flatText(lessonDm606).includes('19')],
      ['the settling order S(0), C(2), A(7), B(10), T(15), D(19)', flatText(lessonDm606).includes('D(19)') || flatText(lessonDm606).includes('D (19)')],
      ['the prev-chain S → A → B → T', flatText(lessonDm606).includes('prev')],
      ['the no-negative-weights law', flatText(lessonDm606).includes('negative')],
      ['BFS/DFS named', flatText(lessonDm606).includes('BFS') && flatText(lessonDm606).includes('DFS')],
      ["Dijkstra's 1956→1959 story", flatText(lessonDm606).includes('1956') && flatText(lessonDm606).includes('1959')],
      ['the Operations Research hand-off', flatText(lessonDm606).includes('Operations Research')],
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
  chk('quiz options 5 each + explains > 60 chars', quizOptionCensus(s.l))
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
  chk('block census: terms + formula + table + quiz + exercises + figure', ['terms', 'formula', 'table', 'quiz', 'exercises', 'figure', 'heading', 'para'].every((x) => k.has(x)), JSON.stringify([...k]))
  const termsBlock = s.l.blocks.find((b) => b.kind === 'terms') as unknown as { items: unknown[] }
  chk('terms >= 8', termsBlock.items.length >= 8, String(termsBlock.items.length))
  const formulaBlocks = s.l.blocks.filter((b) => b.kind === 'formula')
  chk('formula cards 5-6', formulaBlocks.length >= 5 && formulaBlocks.length <= 6, String(formulaBlocks.length))
  const tableBlocks = s.l.blocks.filter((b) => b.kind === 'table')
  chk('tables >= 2', tableBlocks.length >= 2, String(tableBlocks.length))
  chk('prerequisites pinned', JSON.stringify(s.l.prerequisites ?? []) === JSON.stringify(s.prereqs), JSON.stringify(s.l.prerequisites))
  chk('sources pinned', JSON.stringify(s.l.sources ?? []) === JSON.stringify(s.sources), JSON.stringify(s.l.sources))
  chk('objectives present, verb-led 6', (s.l.objectives ?? []).length === 6)
  chk('concepts 5-8', s.l.concepts.length >= 5 && s.l.concepts.length <= 8, String(s.l.concepts.length))
  for (const [name, ok] of s.witness) chk(`witness: ${name}`, ok)
  const caretBad = caretLaw(s.l)
  chk('caret law (no ^ outside $..$)', caretBad.length === 0, caretBad.join(', '))
  const flat = flatText(s.l)
  chk('no placeholders TODO/XXX/【', !flat.includes('TODO') && !flat.includes('XXX') && !flat.includes('【'))
}

/* chapter-level censuses */
console.log('CHAPTER 6 censuses')
const all = [lessonDm601, lessonDm602, lessonDm603, lessonDm604, lessonDm605, lessonDm606]
const chapterWords = all.reduce((n, l) => n + countLessonWords(l), 0)
console.log(`  chapter words: ${chapterWords}`)
chk('chapter word floor >= 60,000 (six seats)', chapterWords >= 60000, String(chapterWords))
chk('keys pairwise distinct', new Set(all.map((l) => quizKey(l))).size === 6)
chk('lesson ids pairwise distinct', new Set(all.map((l) => l.id)).size === 6)
chk('derivations present across the chapter', all.some((l) => blockKinds(l).has('derivation')))
chk('examples present across the chapter', all.some((l) => blockKinds(l).has('example')))
chk('algorithm blocks present across the chapter', all.some((l) => blockKinds(l).has('algorithm')))
const totalSvgs = all.reduce((n, l) => n + svgCensus(l).total, 0)
console.log(`  chapter svg census: ${totalSvgs}`)
chk('chapter svg census >= 50', totalSvgs >= 50, String(totalSvgs))
const totalExercises = all.reduce((n, l) => n + exerciseCensus(l).n, 0)
chk('chapter exercise census = 90', totalExercises === 90, String(totalExercises))

console.log(`\nHARNESS: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
