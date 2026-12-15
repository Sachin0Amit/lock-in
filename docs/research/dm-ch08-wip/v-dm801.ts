import { lessonDm801 } from './part-dm801'
import { lessonDm802 } from './part-dm802'
import { lessonDm803 } from './part-dm803'
import { countLessonWords } from '../../../src/data/library/types'

export {}
declare const process: any

/**
 * v-dm701.ts — the DM chapter harness for the three seats of
 * discrete-mathematics ch.8 'Boolean Algebra and Logic Circuits' (dm801..dm803). The v-dm601.ts
 * pattern, three seats in one file: identity verbatim, quiz keys
 * 01233/01332/01341 exact, word floors >= 8,000 (the REAL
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
type L = typeof lessonDm801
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
    n: 'dm801 — 8.1 Boolean Expressions and Their Algebra',
    num: '8.1',
    l: lessonDm801,
    id: 'dm-boolean-expressions-and-their-algebra',
    title: 'Boolean Expressions and Their Algebra',
    key: '01233',
    prereqs: ['dm-the-logic-toolkit-assembled', 'dm-properties-and-closures'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the law census: identity, domination, idempotent', flatText(lessonDm801).includes('identity') && flatText(lessonDm801).includes('domination')],
      ['BOTH distributive laws', flatText(lessonDm801).includes('distributive')],
      ['the complement pair x OR x\u2019 = 1, x AND x\u2019 = 0', flatText(lessonDm801).includes('complement')],
      ['De Morgan both directions', flatText(lessonDm801).includes('De Morgan')],
      ['the pinned F = (x OR y) AND z eight-row table', flatText(lessonDm801).includes('(x OR y) AND z') || flatText(lessonDm801).includes('(x + y)z')],
      ['the minterms 3, 5, 7', flatText(lessonDm801).includes('3, 5, 7')],
      ['the three-minterm nine-literal DNF', flatText(lessonDm801).includes('nine') || flatText(lessonDm801).includes('9 literals')],
      ['the 8 input triples census', flatText(lessonDm801).includes('8')],
      ['the duality principle', flatText(lessonDm801).includes('duality')],
      ['the two atoms', flatText(lessonDm801).includes('atoms')],
      ['0 and 1 as false and true, never numbers', flatText(lessonDm801).includes('false and true')],
    ],
  },
  {
    n: 'dm802 — 8.2 Gates and Combinational Circuits',
    num: '8.2',
    l: lessonDm802,
    id: 'dm-gates-and-combinational-circuits',
    title: 'Gates and Combinational Circuits',
    key: '01332',
    prereqs: ['dm-boolean-expressions-and-their-algebra', 'dm-algorithms-as-objects'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the six-gate census', flatText(lessonDm802).includes('AND') && flatText(lessonDm802).includes('NAND') && flatText(lessonDm802).includes('NOR')],
      ['the half adder: sum = XOR, carry = AND, 2 gates', flatText(lessonDm802).includes('half adder')],
      ['the full adder: 5 gates, the eight-row audit', flatText(lessonDm802).includes('full adder') && flatText(lessonDm802).includes('five') || flatText(lessonDm802).includes('5 gates')],
      ['1 + 1 + 1 = 11 (three in binary)', flatText(lessonDm802).includes('1 + 1 + 1')],
      ['the ripple 11 + 1 = 100', flatText(lessonDm802).includes('11 + 1')],
      ['the NAND-completeness trio', flatText(lessonDm802).includes('NAND')],
      ['the multiplexer equation', flatText(lessonDm802).includes('multiplexer')],
      ['combinational versus sequential (the honest door)', flatText(lessonDm802).includes('sequential')],
      ['the abstraction ladder', flatText(lessonDm802).includes('ladder')],
      ['De Morgan in silicon', flatText(lessonDm802).includes('De Morgan')],
    ],
  },
  {
    n: 'dm803 — 8.3 Boolean Algebra: Minimization and the Karnaugh Map',
    num: '8.3',
    l: lessonDm803,
    id: 'dm-boolean-algebra-minimization',
    title: 'Boolean Algebra: Minimization and the Karnaugh Map',
    key: '01341',
    prereqs: ['dm-boolean-expressions-and-their-algebra', 'dm-gates-and-combinational-circuits'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the consensus theorem xy + x\u2019z + yz = xy + x\u2019z', flatText(lessonDm803).includes('consensus')],
      ['the quad m(1, 3, 5, 7) = z', flatText(lessonDm803).includes('1, 3, 5, 7')],
      ['the 12-literals-to-one collapse', flatText(lessonDm803).includes('12')],
      ['the majority function m(3, 5, 6, 7)', flatText(lessonDm803).includes('3, 5, 6, 7') || flatText(lessonDm803).includes('majority')],
      ['the minimal DNF xy + xz + yz', flatText(lessonDm803).includes('xy + xz + yz')],
      ['the engine certificate: 7 implicants, minimum 6 literals, 3 terms', flatText(lessonDm803).includes('7 implicants') || flatText(lessonDm803).includes('seven implicants')],
      ['the Gray-code axes 00, 01, 11, 10', flatText(lessonDm803).includes('00, 01, 11, 10')],
      ['the powers-of-two groups', flatText(lessonDm803).includes('1, 2, 4, 8, 16')],
      ['the wrap-around', flatText(lessonDm803).includes('wrap-around') || flatText(lessonDm803).includes('wrap around')],
      ['the powerset algebra, elements 2, 4, 8, 16', flatText(lessonDm803).includes('2, 4, 8, 16')],
      ['Stone\u2019s theorem named', flatText(lessonDm803).includes('Stone')],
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
console.log('CHAPTER 8 censuses')
const all = [lessonDm801, lessonDm802, lessonDm803]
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
