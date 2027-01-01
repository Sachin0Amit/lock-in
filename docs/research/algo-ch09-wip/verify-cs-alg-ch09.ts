/**
 * verify-cs-alg-ch09.ts — CS RUN 79 gate for algorithms ch.9 'The Limits and the Frontier'.
 * Checks: lesson registry, quiz keys exact (pinned), explains >= 60, exercises census
 * 4/4/4 per lesson with 3-5-step solutions, figure floors (6 body + 2 solution),
 * aria-label parity, caret law, bare-latex law, pinned registers present,
 * key uniqueness vs the live bank, and the book census.
 * Run: bun docs/research/algo-ch09-wip/verify-cs-alg-ch09.ts
 */
import { chapter9 } from '../../../src/data/library/books/computer-science/algorithms/ch-09'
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
  'alg-amortized-analysis-the-three-methods': [0, 1, 4, 4, 3],
  'alg-string-matching-kmp-and-rabin-karp': [0, 2, 1, 4, 2],
  'alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation': [0, 2, 2, 1, 4],
  'alg-polynomial-arithmetic-and-the-fft': [0, 2, 4, 3, 0],
  'alg-geometric-algorithms-convex-hull-sweep-line-cross-products': [0, 3, 0, 4, 1],
  'alg-approximation-coping-with-np': [0, 3, 1, 0, 4],
  'alg-the-doorstep-the-proof-theory': [0, 3, 4, 2, 2],
}

const PINNED: Record<string, string[]> = {
  'alg-amortized-analysis-the-three-methods': [
    '15', '31', '1.9375', '17', '2n - m', '30', '1.875',
  ],
  'alg-string-matching-kmp-and-rabin-karp': [
    '16', '0,0,1,2,3,4,0,1', '10', '26', '65',
  ],
  'alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation': [
    '21', '147', '30', '89', '886041711', '60', '1001', '40',
  ],
  'alg-polynomial-arithmetic-and-the-fft': [
    '-2+2i', '-2-2i', '102.4', '13', '9',
  ],
  'alg-geometric-algorithms-convex-hull-sweep-line-cross-products': [
    '+4', '−4', '(3,1)', '(4,4)', '(0,3)', '10', '(2,1)', '(5,5)', '1.0',
  ],
  'alg-approximation-coping-with-np': [
    '4/3', '12', '24', '16', '1.5', '1.791759', '49/20', '20',
  ],
  'alg-the-doorstep-the-proof-theory': [
    '1024', '1,048,576', '3,628,800', '1.074', '1099.5', '584.5', '1971', '1972', '30',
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

console.log('== chapter 9 registry ==')
chk('chapter9 number/slug/title', chapter9.number === 9 && chapter9.slug === 'the-limits-and-the-frontier' && chapter9.title === 'The Limits and the Frontier')
chk('chapter9 status complete', chapter9.status === 'complete')
chk('chapter9 has 7 lessons', chapter9.lessons.length === 7, chapter9.lessons.length)

const expected = [
  ['9.1', 'Amortized Analysis: the Three Methods', 'alg-amortized-analysis-the-three-methods'],
  ['9.2', 'String Matching: KMP and Rabin-Karp', 'alg-string-matching-kmp-and-rabin-karp'],
  ['9.3', 'The Number-Theoretic Toolkit: Euclid, Sieve, Fast Exponentiation', 'alg-the-number-theoretic-toolkit-euclid-sieve-fast-exponentiation'],
  ['9.4', 'Polynomial Arithmetic and the FFT', 'alg-polynomial-arithmetic-and-the-fft'],
  ['9.5', 'Geometric Algorithms: Convex Hull, Sweep Line, Cross Products', 'alg-geometric-algorithms-convex-hull-sweep-line-cross-products'],
  ['9.6', 'Approximation: Coping with NP', 'alg-approximation-coping-with-np'],
  ['9.7', 'The Doorstep: the Proof Theory', 'alg-the-doorstep-the-proof-theory'],
]
chapter9.lessons.forEach((l, i) => {
  chk(`lesson ${i + 1} number/title/id`, l.number === expected[i][0] && l.title === expected[i][1] && l.id === expected[i][2])
})

console.log('== per-lesson gates ==')
const allSvg = new Set<string>()
for (const lesson of chapter9.lessons) {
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
    else if (/ch-\d+\.ts$/.test(f) && !full.includes('algorithms/ch-09.ts')) {
      const txt = fs.readFileSync(full, 'utf-8')
      const digits = [...txt.matchAll(/answer:\s*([0-4])\b(?![.\w])/g)].map((m) => m[1])
      for (let i = 0; i + 4 < digits.length; i += 5) live.add(digits.slice(i, i + 5).join(','))
    }
  }
}
walk(booksDir)
const mine = Object.values(KEYS).map((k) => k.join(','))
chk('7 keys pairwise distinct', new Set(mine).size === 7)
chk('7 keys FREE vs the live bank', mine.every((k) => !live.has(k)), live.size)
chk('ch-09 carries each key exactly once', mine.every((k) => {
  const txt = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'src', 'data', 'library', 'books', 'computer-science', 'algorithms', 'ch-09.ts'), 'utf-8')
  const digits = [...txt.matchAll(/answer:\s*([0-4])\b(?![.\w])/g)].map((m) => m[1])
  const joined = digits.join(',')
  return joined.split(k).length - 1 === 1
}))

console.log('== book census ==')
const ch9 = (book as unknown as { chapters: Array<{ number: number; status: string; lessons: unknown[] }> }).chapters.find((c) => c.number === 9)
chk('book seats chapter9 as complete with 7 lessons', !!ch9 && ch9.status === 'complete' && ch9.lessons.length === 7)
const totalLessons = (book as unknown as { chapters: Array<{ lessons: unknown[] }> }).chapters.reduce((a, c) => a + c.lessons.length, 0)
chk('book census = 9 chapters with lessons, 41 total', totalLessons === 41, totalLessons)

console.log(`\n${pass}/${pass + fail} ALL GREEN`)
if (fail > 0) process.exit(1)
