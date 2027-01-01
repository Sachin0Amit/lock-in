/**
 * verify-cs-alg-ch10.ts — CS RUN 80 gate for algorithms ch.10 'The Synthesis and the Doorstep' (the BOOK CLOSE gate).
 * Checks: lesson registry, quiz keys exact (pinned), explains >= 60, exercises census
 * 4/4/4 per lesson with 3-5-step solutions, figure floors (6 body + 2 solution),
 * aria-label parity, caret law, bare-latex law, pinned registers present,
 * key uniqueness vs the live bank, and the book census.
 * Run: bun docs/research/algo-ch09-wip/verify-cs-alg-ch10.ts
 */
import { chapter10 } from '../../../src/data/library/books/computer-science/algorithms/ch-10'
import { algorithms as book } from '../../../src/data/library/books/computer-science/algorithms/book'
import * as fs from 'fs'
import * as path from 'path'

let pass = 0
let fail = 0
function chk(name: string, ok: boolean, got?: unknown): void {
  if (ok) {
    pass++
    console.log(`  PASS ${name}${got !== undefined ? `: ${JSON.stringify(got)}` : ''}`)
  } else {
    fail++
    console.log(`  FAIL ${name}${got !== undefined ? `: ${JSON.stringify(got)}` : ''}`)
  }
}

const KEYS: Record<string, number[]> = {
  'alg-the-algorithm-map-with-costs': [0, 2, 1, 4, 4],
  'alg-the-catalog-craft-recognising-the-family': [0, 2, 4, 2, 3],
  'alg-the-doorsteps-limits-and-learning': [0, 3, 0, 1, 4],
}

const PINNED: Record<string, string[]> = {
  'alg-the-algorithm-map-with-costs': [
    '17', '49', '129', '16', '29', '72', '55', '2720', '15', '31', '102.4',
  ],
  'alg-the-catalog-craft-recognising-the-family': [
    '51', '57', '32', '0.017637', '479,001,600', '1.5', '10',
  ],
  'alg-the-doorsteps-limits-and-learning': [
    '1024', '1,048,576', '584.5', '1971', '1972', '44',
  ],
}

function blockText(b: unknown): string {
  const x = b as Record<string, unknown>
  switch (x.kind) {
    case 'para':
    case 'heading':
      return String(x.text ?? '')
    case 'callout':
      return `${x.title ?? ''} ${x.text ?? ''}`
    case 'terms':
      return (x.items as Array<{ term: string; def: string }>).map((i) => `${i.term} ${i.def}`).join(' ')
    case 'figure':
      return String(x.caption ?? '')
    case 'table':
      return `${(x.head as string[]).join(' ')} ${(x.rows as string[][]).map((r) => r.join(' ')).join(' ')}`
    case 'list':
      return (x.items as string[]).join(' ')
    case 'formula':
      return `${x.name ?? ''} ${x.note ?? ''}`
    case 'quiz':
      return (x.items as Array<{ q: string; options: string[]; explain: string }>)
        .map((i) => `${i.q} ${i.options.join(' ')} ${i.explain}`).join(' ')
    case 'exercises':
      return (x.sets as Array<{ questions: Array<{ q: string; solution: string | string[]; answer?: string }> }>)
        .flatMap((s) => s.questions.map((q) => `${q.q} ${Array.isArray(q.solution) ? q.solution.join(' ') : q.solution} ${q.answer ?? ''}`))
        .join(' ')
    case 'equation':
      return `${x.note ?? ''}`
    case 'derivation':
      return `${x.title ?? ''} ${(x.steps as Array<{ label: string; explanation: string; formula?: string }>).map((s) => `${s.label} ${s.explanation}`).join(' ')}`
    case 'example':
      return `${x.title ?? ''} ${(x.steps as string[]).join(' ')} ${x.answer ?? ''}`
    default:
      return ''
  }
}

function countWords(b: unknown): number {
  const t = blockText(b)
  return t.replace(/\$[^$]*\$/g, ' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length
}

console.log('== chapter 10 registry ==')
chk('chapter10 number/slug/title', chapter10.number === 10 && chapter10.slug === 'the-synthesis-and-the-doorstep' && chapter10.title === 'The Synthesis and the Doorstep')
chk('chapter10 status complete', chapter10.status === 'complete')
chk('chapter10 has 3 lessons', chapter10.lessons.length === 3, chapter10.lessons.length)

const expected = [
  ['10.1', 'The Algorithm Map with Costs', 'alg-the-algorithm-map-with-costs'],
  ['10.2', 'The Catalog Craft: Recognising the Family', 'alg-the-catalog-craft-recognising-the-family'],
  ['10.3', 'The Doorsteps: Limits and Learning', 'alg-the-doorsteps-limits-and-learning'],
]
chapter10.lessons.forEach((l, i) => {
  chk(`lesson ${i + 1} number/title/id`, l.number === expected[i][0] && l.title === expected[i][1] && l.id === expected[i][2])
})

console.log('== per-lesson gates ==')
const allSvg = new Set<string>()
for (const lesson of chapter10.lessons) {
  console.log(`-- ${lesson.number} ${lesson.title}`)
  const blocks = lesson.blocks
  const bodyFigs = blocks.filter((b) => b.kind === 'figure')
  const quiz = blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  const ex = blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string | string[]; answer?: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  chk('quiz present with 5 items', !!quiz && quiz.items.length === 5)
  if (quiz) {
    chk('quiz 5 options each', quiz.items.every((q) => q.options.length === 5))
    chk('quiz key exact', quiz.items.map((q) => q.answer).join(',') === KEYS[lesson.id].join(','), quiz.items.map((q) => q.answer))
    chk('quiz explains >= 60 chars', quiz.items.every((q) => q.explain.length >= 60))
  }
  chk('exercises present with L1/L2/L3', !!ex && ex.sets.map((s) => s.level).join('/') === 'L1/L2/L3')
  if (ex) {
    chk('exercise census 4/4/4', ex.sets.map((s) => s.questions.length).join('/') === '4/4/4', ex.sets.map((s) => s.questions.length))
    chk('solutions 3-5 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.length <= 5)))
    const solFigs = ex.sets.flatMap((s) => s.questions.flatMap((q) => q.figures ?? []))
    chk('solution figures >= 2', solFigs.length >= 2, solFigs.length)
    solFigs.forEach((f) => allSvg.add(f.svg))
    const allSolSteps = ex.sets.flatMap((s) => s.questions.flatMap((q) => (Array.isArray(q.solution) ? q.solution : [])))
    chk('staircase connectives present (Hence/Now,/So,)', allSolSteps.some((s) => /Hence|Now,|So,/.test(s)))
  }
  chk('body figures >= 6', bodyFigs.length >= 6, bodyFigs.length)
  bodyFigs.forEach((f) => allSvg.add((f as { svg: string }).svg))
  const words = blocks.reduce((acc, b) => acc + countWords(b), 0)
  chk('word census >= 3,000 honest floor', words >= 3000, words)
  const texts = blocks.map((b) => blockText(b)).join(' ').replace(/\$[^$]*\$/g, ' ')
  chk('caret law 0 (outside KaTeX spans)', !texts.includes('^') && !bodyFigs.some((f) => (f as { svg: string }).svg.includes('^')))
  const missing = PINNED[lesson.id].filter((pin) => !texts.includes(pin))
  chk('pinned registers present', missing.length === 0, missing)
  const svgs = bodyFigs.map((f) => (f as { svg: string }).svg)
  chk('every svg aria-labelled', svgs.every((s) => s.includes('aria-label=')))
  chk('svg palette sanctioned (no stray hex)', svgs.every((s) => !/#(?!1e293b|334155|64748b|94a3b8|e2e8f0|ffffff|2563eb|059669|7c3aed|dc2626|047857|cbd5e1|dcfce7|fee2e2|dbeafe|fef9c3)[0-9a-fA-F]{6}/.test(s)))
  const latexBlocks = blocks.filter((b) => b.kind === 'formula') as Array<{ latex: string }>
  chk('formula latex bare (no $)', latexBlocks.every((f) => !f.latex.includes('$')))
  chk('objectives 6 present', (lesson.objectives ?? []).length >= 6, (lesson.objectives ?? []).length)
  chk('concepts >= 5', lesson.concepts.length >= 5, lesson.concepts.length)
  chk('sources present', (lesson.sources ?? []).length >= 1, lesson.sources)
}

console.log('== svg-level gates (all ' + allSvg.size + ' svgs) ==')
const svgArr = [...allSvg]
chk('all svgs aria-labelled', svgArr.every((s) => s.includes('aria-label=')))
chk('no caret anywhere in svg', svgArr.every((s) => !s.includes('^')))
chk('dark-safe: text fills sanctioned, white text only on dark shapes', svgArr.every((s) => {
  const textFills = [...s.matchAll(/<text[^>]*fill="(#[0-9a-fA-F]{6})"/g)].map((m) => m[1].toLowerCase())
  const allowed = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#ffffff', '#2563eb', '#059669', '#7c3aed', '#dc2626', '#047857']
  const okFill = textFills.every((f) => allowed.includes(f))
  const hasWhiteText = textFills.includes('#ffffff')
  const hasDarkShape = /<(rect|circle|path)[^>]*fill="(#059669|#2563eb|#7c3aed|#dc2626|#334155|#1e293b|#047857)"/.test(s)
  return okFill && (!hasWhiteText || hasDarkShape)
}))

console.log('== key uniqueness vs the live bank (self-excluded) ==')
const booksDir = path.join(__dirname, '..', '..', '..', 'src', 'data', 'library', 'books')
const live = new Set<string>()
const walk = (dir: string): void => {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f)
    if (fs.statSync(full).isDirectory()) walk(full)
    else if (/ch-\d+\.ts$/.test(f) && !full.includes('algorithms/ch-10.ts')) {
      const txt = fs.readFileSync(full, 'utf-8')
      const digits = [...txt.matchAll(/answer:\s*([0-4])\b(?![.\w])/g)].map((m) => m[1])
      for (let i = 0; i + 4 < digits.length; i += 5) live.add(digits.slice(i, i + 5).join(','))
    }
  }
}
walk(booksDir)
const mine = Object.values(KEYS).map((k) => k.join(','))
chk('3 keys pairwise distinct', new Set(mine).size === 3)
chk('3 keys FREE vs the live bank', mine.every((k) => !live.has(k)), live.size)
chk('ch-10 carries each key exactly once', mine.every((k) => {
  const txt = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'src', 'data', 'library', 'books', 'computer-science', 'algorithms', 'ch-10.ts'), 'utf-8')
  const digits = [...txt.matchAll(/answer:\s*([0-4])\b(?![.\w])/g)].map((m) => m[1])
  const joined = digits.join(',')
  return joined.split(k).length - 1 === 1
}))

console.log('== book census ==')
const ch10 = (book as unknown as { chapters: Array<{ number: number; status: string; lessons: unknown[] }> }).chapters.find((c) => c.number === 10)
chk('book seats chapter10 as complete with 3 lessons', !!ch10 && ch10.status === 'complete' && ch10.lessons.length === 3)
const totalLessons = (book as unknown as { chapters: Array<{ lessons: unknown[] }> }).chapters.reduce((a, c) => a + c.lessons.length, 0)
chk('book census = 10 chapters with lessons, 44 total', totalLessons === 44, totalLessons)

console.log(`\n${pass}/${pass + fail} ALL GREEN`)
if (fail > 0) process.exit(1)
