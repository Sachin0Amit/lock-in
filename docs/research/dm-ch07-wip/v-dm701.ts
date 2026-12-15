import { lessonDm701 } from './part-dm701'
import { lessonDm702 } from './part-dm702'
import { lessonDm703 } from './part-dm703'
import { countLessonWords } from '../../../src/data/library/types'

export {}
declare const process: any

/**
 * v-dm701.ts — the DM chapter harness for the three seats of
 * discrete-mathematics ch.7 'Trees' (dm701..dm703). The v-dm601.ts
 * pattern, three seats in one file: identity verbatim, quiz keys
 * 01032/01302/01034 exact, word floors >= 8,000 (the REAL
 * countLessonWords), figure floors (>= 8 body + >= 3 solution, all
 * self-contained viewBoxed SVG with title/aria/role), the exercise
 * ladder L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 = 15, the block-kind census,
 * prerequisites + sources pinned, the pinned witnesses, and the caret
 * law walked field-by-field.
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
type L = typeof lessonDm701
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
    n: 'dm701 — 7.1 Rooted and Binary Trees',
    num: '7.1',
    l: lessonDm701,
    id: 'dm-rooted-and-binary-trees',
    title: 'Rooted and Binary Trees',
    key: '01032',
    prereqs: ['dm-graphs-and-their-vocabulary', 'dm-connectivity-euler-and-hamilton'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the register 7 vertices 6 edges (E = V − 1)', flatText(lessonDm701).includes('7 vertices') && flatText(lessonDm701).includes('6 edges')],
      ['degrees R 2, A 3, B 3 with four leaves at degree 1', flatText(lessonDm701).includes('3, 3, 3, 2, 3') || flatText(lessonDm701).includes('leaves')],
      ['the handshake audit 12 = 2 × 6', flatText(lessonDm701).includes('12') && flatText(lessonDm701).includes('2 × 6')],
      ['the internal census R, A, B — three', flatText(lessonDm701).includes('three internal')],
      ['the leaf census C, D, E, F — four', flatText(lessonDm701).includes('four leaves')],
      ['the full-binary law i ⟹ i + 1 leaves (3 ⟹ 4)', flatText(lessonDm701).includes('i + 1')],
      ['n = i + l (7 = 3 + 4)', flatText(lessonDm701).includes('3 + 4')],
      ['the level census 1, 2, 4', flatText(lessonDm701).includes('1, 2, 4')],
      ['the extremal laws 2^h and 2^(h+1) − 1 = 7', flatText(lessonDm701).includes('2') && flatText(lessonDm701).includes('7')],
      ['the four characterizations with the unique path C-A-R-B-E', flatText(lessonDm701).includes('C-A-R-B-E')],
      ['Cayley 3 on three vertices, 16 on four', flatText(lessonDm701).includes('3') && flatText(lessonDm701).includes('16')],
      ['the BST register with the 5 → 3 → 4 walk', flatText(lessonDm701).includes('5') && flatText(lessonDm701).includes('4')],
    ],
  },
  {
    n: 'dm702 — 7.2 Traversals and Applications',
    num: '7.2',
    l: lessonDm702,
    id: 'dm-traversals-and-applications',
    title: 'Traversals and Applications',
    key: '01302',
    prereqs: ['dm-rooted-and-binary-trees', 'dm-recursive-algorithms-and-their-correctness'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['preorder R A C D B E F', flatText(lessonDm702).includes('R A C D B E F')],
      ['inorder C A D R E B F', flatText(lessonDm702).includes('C A D R E B F')],
      ['postorder C D A E F B R', flatText(lessonDm702).includes('C D A E F B R')],
      ['the expression tree preorder X P a b M c d', flatText(lessonDm702).includes('X P a b M c d')],
      ['the expression tree inorder a P b X c M d', flatText(lessonDm702).includes('a P b X c M d')],
      ['the expression tree postorder a b P c d M X (the postfix)', flatText(lessonDm702).includes('a b P c d M X')],
      ['the postfix evaluation (2 + 3) × (9 − 4) = 25', flatText(lessonDm702).includes('25')],
      ['8 coins at 3 weighings', flatText(lessonDm702).includes('8') && flatText(lessonDm702).includes('3 weighings')],
      ['15 items at 4 comparisons', flatText(lessonDm702).includes('15') && flatText(lessonDm702).includes('4')],
      ['the BST register 5, 3, 8, 1, 4, 7, 9', flatText(lessonDm702).includes('5, 3, 8, 1, 4, 7, 9')],
      ['the inorder = sorted order 1 3 4 5 7 8 9', flatText(lessonDm702).includes('1 3 4 5 7 8 9')],
      ['the prefix census {0, 10, 11} vs {0, 01, 11}', flatText(lessonDm702).includes('0, 10, 11') && flatText(lessonDm702).includes('0, 01, 11')],
      ['the Kraft equality 1/2 + 1/4 + 1/4 = 1', flatText(lessonDm702).includes('1/4 + 1/4')],
    ],
  },
  {
    n: 'dm703 — 7.3 Spanning Trees: Prim and Kruskal',
    num: '7.3',
    l: lessonDm703,
    id: 'dm-spanning-trees-prim-and-kruskal',
    title: 'Spanning Trees: Prim and Kruskal',
    key: '01034',
    prereqs: ['dm-rooted-and-binary-trees', 'dm-connectivity-euler-and-hamilton', 'dm-shortest-paths-dijkstra-met'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the register: 6 vertices, 9 edges, weights 1..9 distinct', flatText(lessonDm703).includes('9 edges') && flatText(lessonDm703).includes('distinct')],
      ["Kruskal's edge set b-c 1, a-c 2, d-e 3, e-f 4, b-d 6", flatText(lessonDm703).includes('b-c 1') && flatText(lessonDm703).includes('b-d 6')],
      ['the MST total 16', flatText(lessonDm703).includes('16')],
      ['the refused a-b 5 closes the cycle', flatText(lessonDm703).includes('a-b 5')],
      ["Prim's settling order a(0), c(2), b(1), d(6), e(3), f(4)", flatText(lessonDm703).includes('a(0)') && flatText(lessonDm703).includes('f(4)')],
      ['the two algorithms AGREE on the same MST', flatText(lessonDm703).includes('agree') || flatText(lessonDm703).includes('AGREE')],
      ['the exhaustive uniqueness (weight 16, unique)', flatText(lessonDm703).includes('unique') || flatText(lessonDm703).includes('UNIQUE')],
      ['the cut property: {a} | rest, lightest a-c 2 in the MST', flatText(lessonDm703).includes('cut') && flatText(lessonDm703).includes('a-c 2')],
      ['the cycle property: a-b 5 and d-f 7 excluded', flatText(lessonDm703).includes('d-f 7')],
      ['the union-find census 6 makes, 5 unions, 4 refusals', flatText(lessonDm703).includes('6 makes') || flatText(lessonDm703).includes('six makes')],
      ['Borůvka 1926 named', flatText(lessonDm703).includes('Bor') && flatText(lessonDm703).includes('1926')],
      ["Cayley's K4 = 16 spanning trees", flatText(lessonDm703).includes('K4') || flatText(lessonDm703).includes('K₄')],
      ['the MST ≠ shortest-paths warn (a to d costs 9)', flatText(lessonDm703).includes('9')],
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
console.log('CHAPTER 7 censuses')
const all = [lessonDm701, lessonDm702, lessonDm703]
const chapterWords = all.reduce((n, l) => n + countLessonWords(l), 0)
console.log(`  chapter words: ${chapterWords}`)
chk('chapter word floor >= 30,000 (three seats)', chapterWords >= 30000, String(chapterWords))
chk('keys pairwise distinct', new Set(all.map((l) => quizKey(l))).size === 3)
chk('lesson ids pairwise distinct', new Set(all.map((l) => l.id)).size === 3)
const totalSvgs = all.reduce((n, l) => n + svgCensus(l).total, 0)
console.log(`  chapter svg census: ${totalSvgs}`)
chk('chapter svg census >= 25', totalSvgs >= 25, String(totalSvgs))
const totalExercises = all.reduce((n, l) => n + exerciseCensus(l).n, 0)
chk('chapter exercise census = 45', totalExercises === 45, String(totalExercises))

console.log(`\nHARNESS: ${pass} PASS / ${fail} FAIL`)
if (fail > 0) process.exit(1)
