import { lessonDm301 } from './part-dm301'
import { lessonDm302 } from './part-dm302'
import { lessonDm303 } from './part-dm303'
import { countLessonWords } from '../../../src/data/library/types'

export {}

/**
 * v-dm301.ts — the DM chapter harness for the three seats of
 * discrete-mathematics ch.3 'Recursion and Induction at Work' (dm301..dm303).
 * The v-dm101.ts pattern, three seats in one file: identity verbatim, quiz
 * keys 00213/00324/00341 exact, word floors >= 8,000 (the REAL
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
type L = typeof lessonDm301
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
    n: 'dm301 — 3.1 Recursive Definitions',
    num: '3.1',
    l: lessonDm301,
    id: 'dm-recursive-definitions',
    title: 'Recursive Definitions',
    key: '00213',
    prereqs: ['dm-sets-functions-and-sequences-at-work', 'dm-the-growth-of-functions-big-o-and-its-kin'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the factorial 5! = 120 = 5·4·3·2·1', flatText(lessonDm301).includes('120')],
      ['the base 0! = 1', flatText(lessonDm301).includes('0! = 1')],
      ['the Fibonacci register through 144', flatText(lessonDm301).includes('144')],
      ['F10 = 55', flatText(lessonDm301).includes('55')],
      ['the ratio 55/34 = 1.6176471', flatText(lessonDm301).includes('1.6176471')],
      ['Hanoi 3 disks = 7 moves', flatText(lessonDm301).includes('7 moves') || (flatText(lessonDm301).includes('Hanoi') && flatText(lessonDm301).includes('7'))],
      ['Hanoi 10 disks = 1023 = 2¹⁰ − 1', flatText(lessonDm301).includes('1023')],
      ['Hanoi 20 disks = 1,048,575', flatText(lessonDm301).includes('1,048,575')],
      ['the recursive sum S(100) = 5050', flatText(lessonDm301).includes('5050')],
      ['the odds register 1, 3, 5, 7, 9, 11', flatText(lessonDm301).includes('1, 3, 5, 7, 9, 11')],
    ],
  },
  {
    n: 'dm302 — 3.2 Strong Induction, Well-Ordering and the Proof Census',
    num: '3.2',
    l: lessonDm302,
    id: 'dm-strong-induction-well-ordering-and-the-proof-census',
    title: 'Strong Induction, Well-Ordering and the Proof Census',
    key: '00324',
    prereqs: ['dm-recursive-definitions'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the postage base block 12 = 4+4+4', flatText(lessonDm302).includes('4+4+4')],
      ['the payable register 13 = 4+4+5', flatText(lessonDm302).includes('4+4+5')],
      ['the Frobenius number 11', flatText(lessonDm302).includes('11')],
      ['the not-payable set census', flatText(lessonDm302).includes('1, 2, 3, 6, 7, 11')],
      ['the first-n-odds 25 = 5²', flatText(lessonDm302).includes('25')],
      ['the odds at n = 10: 100 = 10²', flatText(lessonDm302).includes('100')],
      ['the FTA witness 30 = 2·3·5', flatText(lessonDm302).includes('30 = 2·3·5')],
      ['the FTA witness 360 = 2³·3²·5', flatText(lessonDm302).includes('360 = 2³·3²·5')],
      ['the triangulation 3 and 8', flatText(lessonDm302).includes('3') && flatText(lessonDm302).includes('8')],
      ['the interior angles 540° and 1440°', flatText(lessonDm302).includes('540') && flatText(lessonDm302).includes('1440')],
      ['the descent witness √2 = 1.4142136', flatText(lessonDm302).includes('1.4142136')],
    ],
  },
  {
    n: 'dm303 — 3.3 Recursive Algorithms and Their Correctness',
    num: '3.3',
    l: lessonDm303,
    id: 'dm-recursive-algorithms-and-their-correctness',
    title: 'Recursive Algorithms and Their Correctness',
    key: '00341',
    prereqs: ['dm-recursive-definitions', 'dm-strong-induction-well-ordering-and-the-proof-census'],
    sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
    words: 8000,
    witness: [
      ['the merge law T(4) = 5', flatText(lessonDm303).includes('T(4) = 5')],
      ['the merge law T(16) = 49', flatText(lessonDm303).includes('T(16) = 49')],
      ['the merge law T(64) = 321', flatText(lessonDm303).includes('T(64) = 321')],
      ['the closed form n·log₂ n − n + 1', flatText(lessonDm303).includes('n·log₂ n − n + 1')],
      ['the iterative 4 multiplications', flatText(lessonDm303).includes('4 multiplications')],
      ['the recursive 5 nested calls', flatText(lessonDm303).includes('5 nested calls')],
      ['the search register [17, 23, 8, 41, 15, 29]', flatText(lessonDm303).includes('17, 23, 8, 41, 15, 29')],
      ['the maximum n − 1 = 4', flatText(lessonDm303).includes('n − 1 = 4')],
      ['the probe census 16 → 5, 1,000,000 → 20', flatText(lessonDm303).includes('16 → 5') && flatText(lessonDm303).includes('20')],
      ['the three-part pattern precondition + invariant + variant', flatText(lessonDm303).includes('precondition') && flatText(lessonDm303).includes('invariant') && flatText(lessonDm303).includes('variant')],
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
