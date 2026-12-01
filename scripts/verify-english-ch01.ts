import { chapter1, lessonEng101, lessonEng102, lessonEng103, lessonEng104 } from '../src/data/library/books/languages/english/ch-01'
import { english } from '../src/data/library/books/languages/english/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * verify-english-ch01.ts — the chapter verifier for ENGLISH (book #1 of the
 * Languages shelf), chapter 1 "The Ladder and the Basics" — CLOSED COMPLETE
 * 4 of 4 (1.1 shipped by LANG RUN 1; 1.2-1.4 authored whole by LANG RUN 2
 * from the banked specs).
 * VERIFY-FIRST: every check re-reads the SHIPPED file (ch-01.ts) and book.ts.
 *   (seat)   identity + prose floor + block census + quiz keys + SVG law — per seat
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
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

const PALETTE = ['#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5']

function seatChecks(tag: string, lesson: Lesson, wantId: string, wantNumber: string, wantKey: number[], minWord = 6000): void {
  const wc = countLessonWords(lesson)
  console.log(`== seat ${tag} — ${lesson.id} ==`)
  p(`${tag}.id`, lesson.id === wantId, lesson.id)
  p(`${tag}.number`, lesson.number === wantNumber, lesson.number)
  p(`${tag}.word-floor >= ${minWord}`, wc >= minWord, `${wc}`)
  const blocks: Lesson['blocks'] = lesson.blocks
  const count = (k: string) => blocks.filter((b) => b.kind === k).length
  p(`${tag}.body-blocks >= 10`, blocks.length >= 10, `${blocks.length}`)
  p(`${tag}.paras >= 8`, count('para') >= 8, `${count('para')}`)
  p(`${tag}.terms`, count('terms') >= 1)
  const quiz = blocks.find((b) => b.kind === 'quiz') as { items: { options: string[]; answer: number; explain: string }[] } | undefined
  p(`${tag}.quiz-present`, !!quiz)
  if (quiz) {
    p(`${tag}.quiz-5-items`, quiz.items.length === 5, `${quiz.items.length}`)
    p(`${tag}.quiz-4-options`, quiz.items.every((i) => i.options.length === 4))
    const keys = quiz.items.map((i) => i.answer)
    p(`${tag}.quiz-key`, JSON.stringify(keys) === JSON.stringify(wantKey), JSON.stringify(keys))
    p(`${tag}.quiz-in-range`, quiz.items.every((i) => i.answer >= 0 && i.answer < 4))
    p(`${tag}.quiz-explains`, quiz.items.every((i) => i.explain.length > 60))
  }
  const ex = blocks.filter((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; answer?: string; figures?: unknown[] }[] }[] }[]
  const sets = ex.flatMap((b) => b.sets)
  p(`${tag}.exercises-L1-L6`, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => sets.some((s) => s.level === l)), sets.map((s) => s.level).join(','))
  const qs = sets.flatMap((s) => s.questions)
  p(`${tag}.exercise-answers`, qs.every((q) => !!q.answer && q.answer.length >= 2))
  const solFigs = qs.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
  p(`${tag}.solution-figures >= 3`, solFigs >= 3, `${solFigs}`)
  const svgs: string[] = []
  for (const b of blocks as Array<Record<string, unknown>>) {
    if (b.kind === 'figure') svgs.push(b.svg as string)
    if (b.kind === 'exercises') for (const s of (b as { sets: { questions: { figures?: { svg: string } }[] }[] }).sets) for (const q of s.questions) if (q.figures) for (const f of q.figures) svgs.push(f.svg)
    if (b.kind === 'example' && (b as { figures?: { svg: string }[] }).figures) for (const f of (b as { figures: { svg: string }[] }).figures) svgs.push(f.svg)
  }
  p(`${tag}.svg-count >= 7`, svgs.length >= 7, `${svgs.length}`)
  p(`${tag}.svg-viewBox`, svgs.every((s) => s.includes('viewBox=')))
  p(`${tag}.svg-aria`, svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=')))
  p(`${tag}.svg-no-dollar`, svgs.every((s) => !s.includes('$')))
  const hexes = Array.from(new Set((CH_SRC.match(/'#[0-9a-fA-F]{6}'/g) ?? []).map((h) => h.slice(1, -1))))
  p(`${tag}.palette-14-allowlist`, hexes.every((h) => PALETTE.includes(h)), `${hexes.length} unique hexes`)
}

seatChecks('eng101', lessonEng101, 'eng-cefr-six-rungs', '1.1', [1, 3, 0, 2, 3])
seatChecks('eng102', lessonEng102, 'eng-where-the-reader-starts', '1.2', [2, 0, 1, 3, 0])
seatChecks('eng103', lessonEng103, 'eng-sentence-first-anatomy', '1.3', [3, 1, 2, 0, 2])
seatChecks('eng104', lessonEng104, 'eng-learning-method-register', '1.4', [0, 2, 3, 1, 1])

/* ---------------- escape + math-span law (whole shipped file) ---------------- */
p('K.no-math-spans', !/\$[^$]+\$/.test(CH_SRC.replace(/\$\{[^}]*\}/g, '')))
p('K.no-lone-backslash-escapes', !/\\[a-zA-Z]/.test(CH_SRC
  .replace(/\\u[0-9a-fA-F]{4}/g, '')
  .replace(/\\\$/g, '')
  .replace(/\\\\[a-zA-Z]+/g, '')))
p('K.captions-not-figure-N', !/caption:\s*'Figure \d/.test(CH_SRC))

/* ---------------- (Z) the CLOSED census ---------------- */
console.log('== SECTION Z: the CLOSED chapter census (4 of 4 honest) ==')
p('Z01.chapter-complete', chapter1.status === 'complete', chapter1.status)
p('Z02.lessons-4', chapter1.lessons.length === 4, `${chapter1.lessons.length}`)
p('Z03.plannedLessons-empty', JSON.stringify(chapter1.plannedLessons ?? []) === JSON.stringify('[]' as unknown as string[]) || (chapter1.plannedLessons ?? []).length === 0, JSON.stringify(chapter1.plannedLessons ?? []))
p('Z04.identities-exact',
  chapter1.lessons[0]?.id === 'eng-cefr-six-rungs' && chapter1.lessons[0]?.number === '1.1'
  && chapter1.lessons[1]?.id === 'eng-where-the-reader-starts' && chapter1.lessons[1]?.number === '1.2'
  && chapter1.lessons[2]?.id === 'eng-sentence-first-anatomy' && chapter1.lessons[2]?.number === '1.3'
  && chapter1.lessons[3]?.id === 'eng-learning-method-register' && chapter1.lessons[3]?.number === '1.4',
  chapter1.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
const allKeys = chapter1.lessons.map((l) => {
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  return q ? q.items.map((i) => i.answer).join('') : 'none'
})
p('Z05.keys-[13023,20130,31202,02311]', JSON.stringify(allKeys) === JSON.stringify(['13023', '20130', '31202', '02311']), JSON.stringify(allKeys))
p('Z06.keys-pairwise-distinct', new Set(allKeys).size === 4, JSON.stringify(allKeys))
const chapterWords = chapter1.lessons.reduce((m, l) => m + countLessonWords(l), 0)
console.log(`  Z chapter word count: ${chapterWords}`)
p('Z07.chapter-words > 24000', chapterWords > 24000, `${chapterWords}`)
p('Z08.book-import', BOOK_SRC.includes("from './ch-01'"))
p('Z09.book-in-progress', english.status === 'in-progress', english.status)
const leaks = ['Ing and to', 'Be/get used to', 'Countable and uncountable', 'The phonetic alphabet', 'Apposition', 'Fractions and decimals', "'Addresses'", "'Points'", 'The order of other elements', 'Describing Where Things Are']
const leakHits = leaks.filter((l) => BOOK_SRC.includes(l))
p('Z10.leaks-gone (all 10 trimmed lines absent)', leakHits.length === 0, leakHits.join(' | ') || 'all 10 absent')
p('Z11.chapter-slug', chapter1.slug === 'the-ladder-and-the-basics')
p('Z12.eng-prefix', chapter1.lessons.every((l) => l.id.startsWith('eng-')))
p('Z13.exports-defined-once', ['lessonEng101', 'lessonEng102', 'lessonEng103', 'lessonEng104'].every((n) => CH_SRC.split(`export const ${n}`).length - 1 === 1))
p('Z14.sources-carried', chapter1.lessons.every((l) => (l.sources?.length ?? 0) >= 1), chapter1.lessons.map((l) => `${l.number}:${(l.sources ?? []).length}`).join(' '))

console.log(`\n${pass}/${pass + fail} GREEN`)
if (fail > 0) {
  console.log('RESULT: NOT ALL GREEN')
  process.exit(1)
}
console.log('RESULT: ALL GREEN — chapter 1 CLOSED COMPLETE (4 of 4 shipped).')
