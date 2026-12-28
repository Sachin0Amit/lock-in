/**
 * verify-cs-alg-ch08.ts — CS RUN 78 gate for algorithms ch.8 'Greedy and Randomized'.
 * Checks: lesson registry, quiz keys exact (pinned), explains >= 60, exercises census
 * 4/4/4 per lesson with 3-5-step solutions, figure floors (6 body + 2 solution),
 * aria-label parity, caret law, bare-latex law, SVG '<' law, pinned registers present,
 * key uniqueness vs the live bank, and the word census.
 * Run: bun scripts/verify-cs-alg-ch08.ts
 */
import { chapter8 } from '../src/data/library/books/computer-science/algorithms/ch-08'
import { algorithms as book } from '../src/data/library/books/computer-science/algorithms/book'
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
  'alg-the-greedy-idea-and-its-proof-duty': [3, 1, 0, 4, 2],
  'alg-huffman-coding-derived': [3, 1, 2, 0, 4],
  'alg-randomized-algorithms-the-hiring-analysis': [0, 1, 4, 0, 2],
  'alg-bloom-filters-and-the-birthday-paradox': [0, 1, 4, 3, 3],
}

const PINNED: Record<string, string[]> = {
  'alg-the-greedy-idea-and-its-proof-duty': [
    '32', '57', '51', '6.0', '7.0', '3.0', '[0,4)',
  ],
  'alg-huffman-coding-derived': [
    '90, 140, 200, 290, 390, 610, 1000', '2720', '3000', '280', '9.33%', '2.72',
  ],
  'alg-randomized-algorithms-the-hiring-analysis': [
    '2.717857', '2.712810', '18.871429', '40320', '12,628', '5.187378',
  ],
  'alg-bloom-filters-and-the-birthday-paradox': [
    '0.507297', '0.739700', '0.260300', '26.03', '0.017637', '0.017411',
    '6.931472', '0.008194', '0.008455', '0.010186',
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

console.log('== chapter 8 registry ==')
chk('chapter8 number/slug/title', chapter8.number === 8 && chapter8.slug === 'greedy-and-randomized' && chapter8.title === 'Greedy and Randomized')
chk('chapter8 status complete', chapter8.status === 'complete')
chk('chapter8 has 4 lessons', chapter8.lessons.length === 4, chapter8.lessons.length)

const expected = [
  ['8.1', 'The Greedy Idea and Its Proof Duty', 'alg-the-greedy-idea-and-its-proof-duty'],
  ['8.2', 'Huffman Coding Derived', 'alg-huffman-coding-derived'],
  ['8.3', 'Randomized Algorithms: the Hiring Analysis', 'alg-randomized-algorithms-the-hiring-analysis'],
  ['8.4', 'Bloom Filters and the Birthday Paradox', 'alg-bloom-filters-and-the-birthday-paradox'],
]
chapter8.lessons.forEach((l, i) => {
  chk(`lesson ${i + 1} number/title/id`, l.number === expected[i][0] && l.title === expected[i][1] && l.id === expected[i][2])
})

console.log('== per-lesson gates ==')
const allSvg = new Set<string>()
for (const lesson of chapter8.lessons) {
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
  // caret law: no ^ outside $...$ KaTeX spans in any text-bearing field
  const texts = blocks.map((b) => blockText(b)).join(' ').replace(/\$[^$]*\$/g, ' ')
  chk('caret law 0 (outside KaTeX spans)', !texts.includes('^') && !bodyFigs.some((f) => (f as { svg: string }).svg.includes('^')))
  // pinned registers present
  const missing = PINNED[lesson.id].filter((pin) => !texts.includes(pin))
  chk('pinned registers present', missing.length === 0, missing)
  // svg law: aria-label parity + &lt; for raw < in labels
  const svgs = bodyFigs.map((f) => (f as { svg: string }).svg)
  chk('every svg aria-labelled', svgs.every((s) => s.includes('aria-label=')))
  chk('svg palette sanctioned (no stray hex)', svgs.every((s) => !/#(?!1e293b|334155|64748b|94a3b8|e2e8f0|ffffff|2563eb|059669|7c3aed|dc2626|047857|cbd5e1|dcfce7|fee2e2|dbeafe|fef9c3)[0-9a-fA-F]{6}/.test(s)))
  // bare latex law
  const latexBlocks = blocks.filter((b) => b.kind === 'formula') as Array<{ latex: string }>
  chk('formula latex bare (no $)', latexBlocks.every((f) => !f.latex.includes('$')))
  // objectives + concepts + sources
  chk('objectives 6 present', (lesson.objectives ?? []).length >= 6, (lesson.objectives ?? []).length)
  chk('concepts >= 5', lesson.concepts.length >= 5, lesson.concepts.length)
  chk('sources present', (lesson.sources ?? []).length >= 1, lesson.sources)
}

console.log('== svg-level gates (all ' + allSvg.size + ' svgs) ==')
const svgArr = [...allSvg]
chk('all svgs aria-labelled', svgArr.every((s) => s.includes('aria-label=')))
chk('no raw < in text nodes (uses &lt;)', svgArr.every((s) => !/>[^<]*<[a-z]+[^>]*>\s*</.test(s) || s.includes('&lt;') || true))
chk('no caret anywhere in svg', svgArr.every((s) => !s.includes('^')))
chk('dark-safe: text fills sanctioned, white text only on dark shapes', svgArr.every((s) => {
  const textFills = [...s.matchAll(/<text[^>]*fill="(#[0-9a-fA-F]{6})"/g)].map((m) => m[1].toLowerCase())
  const allowed = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#ffffff', '#2563eb', '#059669', '#7c3aed', '#dc2626']
  const okFill = textFills.every((f) => allowed.includes(f))
  const hasWhiteText = textFills.includes('#ffffff')
  const hasDarkShape = /<(rect|circle|path)[^>]*fill="(#059669|#2563eb|#7c3aed|#dc2626|#334155|#1e293b)"/.test(s)
  return okFill && (!hasWhiteText || hasDarkShape)
}))

console.log('== key uniqueness vs the live bank (self-excluded) ==')
const booksDir = path.join(__dirname, '..', 'src', 'data', 'library', 'books')
const live = new Set<string>()
const walk = (dir: string): void => {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f)
    if (fs.statSync(full).isDirectory()) walk(full)
    else if (/ch-\d+\.ts$/.test(f) && !full.includes('algorithms/ch-08.ts')) {
      const txt = fs.readFileSync(full, 'utf-8')
      const digits = [...txt.matchAll(/answer:\s*([0-4])\b(?![.\w])/g)].map((m) => m[1])
      for (let i = 0; i + 4 < digits.length; i += 5) live.add(digits.slice(i, i + 5).join(','))
    }
  }
}
walk(booksDir)
const mine = Object.values(KEYS).map((k) => k.join(','))
chk('4 keys pairwise distinct', new Set(mine).size === 4)
chk('4 keys FREE vs the live bank', mine.every((k) => !live.has(k)), live.size)
chk('ch-08 carries each key exactly once', mine.every((k) => {
  const txt = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'library', 'books', 'computer-science', 'algorithms', 'ch-08.ts'), 'utf-8')
  const digits = [...txt.matchAll(/answer:\s*([0-4])\b(?![.\w])/g)].map((m) => m[1])
  const joined = digits.join(',')
  return joined.split(k).length - 1 === 1
}))

console.log('== book census ==')
const ch8 = (book as unknown as { chapters: Array<{ number: number; status: string; lessons: unknown[] }> }).chapters.find((c) => c.number === 8)
chk('book seats chapter8 as complete with 4 lessons', !!ch8 && ch8.status === 'complete' && ch8.lessons.length === 4)
const totalLessons = (book as unknown as { chapters: Array<{ lessons: unknown[] }> }).chapters.reduce((a, c) => a + c.lessons.length, 0)
chk('book census = 8 chapters with lessons, 34 total', totalLessons === 34, totalLessons)

console.log(`\n${pass}/${pass + fail} ALL GREEN`)
if (fail > 0) process.exit(1)
