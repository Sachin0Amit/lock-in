import { chapter1, lessonEng101 } from '../src/data/library/books/languages/english/ch-01'
import { english } from '../src/data/library/books/languages/english/book'
import { countLessonWords, type Block } from '../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * verify-english-ch01.ts — the chapter verifier for ENGLISH (book #1 of the
 * Languages shelf), chapter 1 "The Ladder and the Basics" — IN PROGRESS 1 of 4
 * (seat 1.1 shipped by LANG RUN 1; 1.2-1.4 ride the next fire).
 * VERIFY-FIRST: every check re-reads the SHIPPED file.
 *   (eng101)  1.1 identity + block census + quiz keys + figure law
 *   (Z)       the chapter + book census — the honest 4-lesson shape
 * Run: cd /home/z/my-project/lock-in && bun run scripts/verify-english-ch01.ts
 */

let pass = 0
let fail = 0
const p = (name: string, ok: boolean, detail = '') => {
  if (ok) pass++
  else fail++
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ` — ${detail}` : ''))
}

const CH_SRC = readFileSync(new URL('../src/data/library/books/languages/english/ch-01.ts', import.meta.url), 'utf8')
const BOOK_SRC = readFileSync(new URL('../src/data/library/books/languages/english/book.ts', import.meta.url), 'utf8')

/* ---------------- (eng101) identity ---------------- */
p('L.id', lessonEng101.id === 'eng-cefr-six-rungs', lessonEng101.id)
p('L.number', lessonEng101.number === '1.1')
p('L.title', lessonEng101.title.includes('Six Rungs'))
p('L.concepts-8', lessonEng101.concepts.length >= 5 && lessonEng101.concepts.length <= 8, `${lessonEng101.concepts.length}`)
p('L.objectives', (lessonEng101.objectives?.length ?? 0) >= 4)
p('L.sources-7', (lessonEng101.sources?.length ?? 0) === 7, `${lessonEng101.sources?.length}`)

/* ---------------- prose floor ---------------- */
const wc = countLessonWords(lessonEng101)
p('P07 countLessonWords >= 6000', wc >= 6000, `${wc}`)

/* ---------------- block census + laws ---------------- */
const blocks: Block[] = lessonEng101.blocks
const count = (k: string) => blocks.filter((b) => b.kind === k).length
p('B.heading', count('heading') >= 6, `${count('heading')}`)
p('B.para', count('para') >= 10, `${count('para')}`)
p('B.figure-body >= 4', count('figure') >= 4, `${count('figure')}`)
p('B.terms', count('terms') >= 1)
p('B.table', count('table') >= 1)
p('B.example', count('example') >= 1)
p('B.callout', count('callout') >= 3, `${count('callout')}`)

const quiz = blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] } | undefined
p('Q.present', !!quiz)
if (quiz) {
  p('Q.5-items', quiz.items.length === 5, `${quiz.items.length}`)
  p('Q.4-options', quiz.items.every((i) => i.options.length === 4))
  const keys = quiz.items.map((i) => i.answer)
  p('Q.keys-[1,3,0,2,3]', JSON.stringify(keys) === JSON.stringify([1, 3, 0, 2, 3]), JSON.stringify(keys))
  p('Q.in-range', quiz.items.every((i) => i.answer >= 0 && i.answer < 4))
  p('Q.explain-each', quiz.items.every((i) => i.explain.length > 60))
}

const ex = blocks.filter((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: unknown; answer?: string; figures?: unknown[] }[] }[] }[]
const sets = ex.flatMap((b) => b.sets)
p('X.levels-L1-L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => sets.some((s) => s.level === l)), sets.map((s) => s.level).join(','))
const qs = sets.flatMap((s) => s.questions)
p('X.answers-each', qs.every((q) => !!q.answer && q.answer.length >= 2))
const solFigs = qs.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
p('X.solution-figures >= 3', solFigs >= 3, `${solFigs}`)

/* ---------------- SVG law ---------------- */
const svgs: string[] = []
for (const b of blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) if (q.figures) for (const f of q.figures as { svg: string }[]) svgs.push(f.svg)
  if (b.kind === 'example' && b.figures) for (const f of b.figures) svgs.push(f.svg)
}
p('S.count >= 7', svgs.length >= 7, `${svgs.length}`)
p('S.viewBox-all', svgs.every((s) => s.includes('viewBox=')))
p('S.aria-all', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=')))
p('S.no-dollar-in-svg', svgs.every((s) => !s.includes('$')))
p('S.no-white-bg-rect', svgs.every((s) => !s.includes('fill="#ffffff"') || !s.includes('width="100%"')))

/* ---------------- escape + math-span law ---------------- */
p('K.no-math-spans', !/\$[^$]+\$/.test(CH_SRC.replace(/\$\{[^}]*\}/g, '')) )
p('K.no-lone-backslash-escapes', !/\\[a-zA-Z]/.test(CH_SRC.replace(/\\u[0-9a-fA-F]{4}/g, '').replace(/\\\$/g, '')))

/* ---------------- (Z) the census ---------------- */
p('Z.chapter-in-progress', chapter1.status === 'in-progress')
p('Z.lessons-1', chapter1.lessons.length === 1, `${chapter1.lessons.length}`)
const planned = chapter1.plannedLessons ?? []
p('Z.planned-3-honest', planned.length === 3 && planned[0] === 'Where the Reader Starts' && planned[1] === 'The Sentence\u2019s First Anatomy' && planned[2] === 'The Learning Method\u2019s Register', JSON.stringify(planned))
p('Z.book-import', BOOK_SRC.includes("from './ch-01'"))
p('Z.book-in-progress', english.status === 'in-progress')
const leaks = ['Ing and to', 'Be/get used to', 'Countable and uncountable', 'The phonetic alphabet', 'Apposition', 'Fractions and decimals', "'Addresses'", "'Points'", 'The order of other elements', 'Describing Where Things Are']
const leakHits = leaks.filter((l) => BOOK_SRC.includes(l))
p('Z.leaks-gone', leakHits.length === 0, leakHits.join(' | ') || 'all 10 trimmed lines absent')
p('Z.chapter-slug', chapter1.slug === 'the-ladder-and-the-basics')

console.log(`\n${pass}/${pass + fail} GREEN`)
if (fail > 0) process.exit(1)
