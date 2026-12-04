import { chapter2, lessonEng201, lessonEng202, lessonEng203, lessonEng204 } from '../src/data/library/books/languages/english/ch-02'
import { english } from '../src/data/library/books/languages/english/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * verify-english-ch02.ts — the chapter verifier for ENGLISH ch.2 "The Grammar
 * Core I" — CLOSED 4 of 4 (2.1-2.3 by LANG RUN 3; seat 2.4 by LANG RUN 4
 * from the banked spec).
 * VERIFY-FIRST: every check re-reads the SHIPPED file (ch-02.ts) and book.ts.
 *   (seat)   identity + prose floor + block census + quiz keys + SVG law + raster
 *   (Z)      the CLOSED chapter census — the complete 4-lesson shape
 * Run: cd /home/z/my-project/lock-in && bun run scripts/verify-english-ch02.ts
 */

let pass = 0
let fail = 0
const p = (name: string, ok: boolean, detail = '') => {
  if (ok) pass++
  else fail++
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ` — ${detail}` : ''))
}

const CH_SRC = readFileSync(new URL('../src/data/library/books/languages/english/ch-02.ts', import.meta.url), 'utf8')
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
  p(`${tag}.raster-present`, count('image') === 1, `${count('image')}`)
  p(`${tag}.raster-src-english`, blocks.every((b) => b.kind !== 'image' || (b.src.startsWith('/figures/english/') && b.src.endsWith('.webp'))), '')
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
  const bodyFigs = count('figure')
  p(`${tag}.body-figures >= 4`, bodyFigs >= 4, `${bodyFigs}`)
  const svgs: string[] = []
  for (const b of blocks as Array<Record<string, unknown>>) {
    if (b.kind === 'figure') svgs.push(b.svg as string)
    if (b.kind === 'exercises') for (const s of (b as { sets: { questions: { figures?: { svg: string } }[] }[] }).sets) for (const q of s.questions) if (q.figures) for (const f of q.figures) svgs.push(f.svg)
  }
  p(`${tag}.svg-count >= 7`, svgs.length >= 7, `${svgs.length}`)
  p(`${tag}.svg-viewBox`, svgs.every((s) => s.includes('viewBox=')))
  p(`${tag}.svg-aria`, svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=')))
  p(`${tag}.svg-no-dollar`, svgs.every((s) => !s.includes('$')))
  const hexes = Array.from(new Set((CH_SRC.match(/'#[0-9a-fA-F]{6}'/g) ?? []).map((h) => h.slice(1, -1))))
  p(`${tag}.palette-14-allowlist`, hexes.every((h) => PALETTE.includes(h)), `${hexes.length} unique hexes`)
}

seatChecks('eng201', lessonEng201, 'eng-parts-of-speech-census', '2.1', [3, 0, 2, 1, 2])
seatChecks('eng202', lessonEng202, 'eng-twelve-tenses-built', '2.2', [1, 2, 0, 3, 1])
seatChecks('eng203', lessonEng203, 'eng-voice-and-agreement-traps', '2.3', [0, 3, 1, 2, 0])
seatChecks('eng204', lessonEng204, 'eng-first-drills-craft', '2.4', [2, 1, 3, 0, 3])

/* ---------------- escape + math-span + caption law (whole shipped file) ---------------- */
p('K.no-math-spans', !/\$[^$]+\$/.test(CH_SRC.replace(/\$\{[^}]*\}/g, '')))
p('K.no-lone-backslash-escapes', !/\\[a-zA-Z]/.test(CH_SRC
  .replace(/\\u[0-9a-fA-F]{4}/g, '')
  .replace(/\\\$/g, '')
  .replace(/\\\\[a-zA-Z]+/g, '')))
p('K.captions-not-figure-N', !/caption:\s*'Figure \d/.test(CH_SRC))
p('K.rasters-exist', ['eng-2-1-street-market', 'eng-2-2-kitchen-actions', 'eng-2-3-delivered-parcel', 'eng-2-4-drill-desk'].every((n) => CH_SRC.includes(n)))

/* ---------------- (Z) the CLOSED chapter census (4 of 4 complete) ---------------- */
console.log('== SECTION Z: the CLOSED chapter census (4 of 4 complete) ==')
p('Z01.chapter-complete', chapter2.status === 'complete', chapter2.status)
p('Z02.lessons-4', chapter2.lessons.length === 4, `${chapter2.lessons.length}`)
p('Z03.plannedLessons-empty', JSON.stringify(chapter2.plannedLessons) === JSON.stringify([]), JSON.stringify(chapter2.plannedLessons))
p('Z04.identities-exact',
  chapter2.lessons[0]?.id === 'eng-parts-of-speech-census' && chapter2.lessons[0]?.number === '2.1'
  && chapter2.lessons[1]?.id === 'eng-twelve-tenses-built' && chapter2.lessons[1]?.number === '2.2'
  && chapter2.lessons[2]?.id === 'eng-voice-and-agreement-traps' && chapter2.lessons[2]?.number === '2.3'
  && chapter2.lessons[3]?.id === 'eng-first-drills-craft' && chapter2.lessons[3]?.number === '2.4',
  chapter2.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
p('Z05.seat-24-present', CH_SRC.includes('eng-first-drills-craft'), 'the closing seat is shipped')
const allKeys = chapter2.lessons.map((l) => {
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  return q ? q.items.map((i) => i.answer).join('') : 'none'
})
p('Z06.keys-[30212,12031,03120,21303]', JSON.stringify(allKeys) === JSON.stringify(['30212', '12031', '03120', '21303']), JSON.stringify(allKeys))
p('Z07.keys-pairwise-distinct', new Set(allKeys).size === 4, JSON.stringify(allKeys))
p('Z08.keys-disjoint-from-ch1', ['13023', '20130', '31202', '02311'].every((k) => !allKeys.includes(k)), 'ch.1 keys 13023/20130/31202/02311 untouched')
const chapterWords = chapter2.lessons.reduce((m, l) => m + countLessonWords(l), 0)
console.log(`  Z chapter word count: ${chapterWords}`)
p('Z09.chapter-words > 24000', chapterWords > 24000, `${chapterWords}`)
p('Z10.book-import', BOOK_SRC.includes("from './ch-02'"))
p('Z11.book-in-progress', english.status === 'in-progress', english.status)
p('Z24.drill-numbers-shipped', ['thirty-six slots', 'ninety-five days', 'one hundred and thirty hours', 'five fields'].every((n) => CH_SRC.includes(n)), 'the pinned drill arithmetic shipped in prose')
const leaks = ['Present Perfect and Past Simple', 'Present Continuous and Future Forms', 'Articles, Quantifiers and Determiners', 'Conditionals and Wish', 'Gerunds, Infinitives and Phrasal Verbs', 'If I knew', 'If I had known', 'afraid to do', 'Ing clauses', 'Noun + preposition', 'Pronouns of address', 'Adverbs of manner, viewpoint', 'Adverbs of degree', 'Interrogative adverbs', 'The pluperfect tense', 'common features of form and syntax', 'Conjunctions and subordination', 'Causal conjunctions', 'Conjunctions of purpose and result', 'Concessive conjunctions', 'Conjunctions of manner and degree', 'Main types of adverb', 'Describing Two Activities']
const leakHits = leaks.filter((l) => BOOK_SRC.includes(l))
p('Z12.leaks-gone (all 23 trimmed lines absent)', leakHits.length === 0, leakHits.join(' | ') || 'all 23 absent')
p('Z13.chapter-slug', chapter2.slug === 'grammar-core-i')
p('Z14.eng-prefix', chapter2.lessons.every((l) => l.id.startsWith('eng-')))
p('Z15.exports-defined-once', ['lessonEng201', 'lessonEng202', 'lessonEng203', 'lessonEng204'].every((n) => CH_SRC.split(`export const ${n}`).length - 1 === 1))
p('Z16.sources-carried', chapter2.lessons.every((l) => (l.sources?.length ?? 0) >= 1), chapter2.lessons.map((l) => `${l.number}:${(l.sources ?? []).length}`).join(' '))
p('Z17.chapter2-in-book-array', /\n  chapter2,\n/.test(BOOK_SRC), 'book.ts chapters array carries chapter2')
p('Z18.no-inline-ch2-left', !/number: 2,/.test(BOOK_SRC.split('chapters')[1] ?? BOOK_SRC), 'the inline object is gone')

console.log(`\n${pass}/${pass + fail} GREEN`)
if (fail > 0) {
  console.log('RESULT: NOT ALL GREEN')
  process.exit(1)
}
console.log('RESULT: ALL GREEN — chapter 2 CLOSED COMPLETE 4 of 4.')
