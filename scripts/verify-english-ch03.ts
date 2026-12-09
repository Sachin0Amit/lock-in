import { chapter3, lessonEng301, lessonEng302, lessonEng303, lessonEng304 } from '../src/data/library/books/languages/english/ch-03'
import { english } from '../src/data/library/books/languages/english/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * verify-english-ch03.ts — the chapter verifier for ENGLISH ch.3 "The Grammar
 * Core II" — CLOSED 4 of 4 (3.2 + 3.3 by LANG RUN 5 orchestrator-solo; 3.1 by
 * LANG RUN 6 solo-relaunch; 3.4 by LANG RUN 7 orchestrator-solo from the
 * banked spec — the pointer's sanctioned orchestrator-writes path).
 * VERIFY-FIRST: every check re-reads the SHIPPED file (ch-03.ts) and book.ts.
 *   (seat)   identity + prose floor + block census + quiz keys + SVG law + raster
 *   (K)      escape + math-span + caption laws (whole shipped file)
 *   (Z)      the CLOSED chapter census — the complete 4-lesson shape + trims
 * Run: cd /home/z/my-project/lock-in && bun run scripts/verify-english-ch03.ts
 */

let pass = 0
let fail = 0
const p = (name: string, ok: boolean, detail = '') => {
  if (ok) pass++
  else fail++
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ` — ${detail}` : ''))
}

const CH_SRC = readFileSync(new URL('../src/data/library/books/languages/english/ch-03.ts', import.meta.url), 'utf8')
const BOOK_SRC = readFileSync(new URL('../src/data/library/books/languages/english/book.ts', import.meta.url), 'utf8')

// the 2284c81f DLD slate 11-color census (the assembly applied the warm->slate pass)
const PALETTE = ['#1e293b', '#64748b', '#059669', '#334155', '#d97706', '#7c3aed', '#dc2626', '#2563eb', '#e2e8f0', '#94a3b8', '#ffffff']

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
}

seatChecks('eng301', lessonEng301, 'eng-modals-register', '3.1', [2, 0, 1, 3, 2])
seatChecks('eng302', lessonEng302, 'eng-conditional-ladder', '3.2', [1, 3, 0, 2, 1])
seatChecks('eng303', lessonEng303, 'eng-reported-speech-tags', '3.3', [3, 1, 2, 0, 3])
seatChecks('eng304', lessonEng304, 'eng-article-preposition-craft', '3.4', [0, 2, 3, 1, 0])

/* ---------------- escape + math-span + caption law (whole shipped file) ---------------- */
p('K.no-math-spans', !/\$[^$]+\$/.test(CH_SRC.replace(/\$\{[^}]*\}/g, '')))
p('K.no-lone-backslash-escapes', !/\\[a-zA-Z]/.test(CH_SRC
  .replace(/\\u[0-9a-fA-F]{4}/g, '')
  .replace(/\\\$/g, '')
  .replace(/\\\\[a-zA-Z]+/g, '')))
p('K.captions-not-figure-N', !/caption:\s*'Figure \d/.test(CH_SRC))
p('K.rasters-exist', ['eng-3-1-modals-desk', 'eng-3-2-ladder-roof', 'eng-3-3-message-relay', 'eng-3-4-spice-stall'].every((n) => CH_SRC.includes(n)))
p('K.palette-slate-11', (() => {
  const hexes = Array.from(new Set((CH_SRC.match(/'#[0-9a-fA-F]{6}'/g) ?? []).map((h) => h.slice(1, -1))))
  return hexes.every((h) => PALETTE.includes(h)) && hexes.length === 11
})(), `${Array.from(new Set((CH_SRC.match(/'#[0-9a-fA-F]{6}'/g) ?? []).map((h) => h.slice(1, -1)))).length} unique hexes`)
const helperCounts = ['const c31', 'const eng3T', 'const eng3Svg'].map((n) => CH_SRC.split(n).length - 1)
p('K.helper-defined-once', helperCounts.every((c) => c === 1), helperCounts.join(','))
p('K.no-caret', !/\^/.test(CH_SRC))

/* ---------------- (Z) the CLOSED chapter census (4 of 4 complete) ---------------- */
console.log('== SECTION Z: the CLOSED chapter census (4 of 4 complete) ==')
p('Z01.chapter-complete', chapter3.status === 'complete', chapter3.status)
p('Z02.lessons-4', chapter3.lessons.length === 4, `${chapter3.lessons.length}`)
p('Z03.plannedLessons-empty', JSON.stringify(chapter3.plannedLessons) === JSON.stringify([]), JSON.stringify(chapter3.plannedLessons))
p('Z04.identities-exact',
  chapter3.lessons[0]?.id === 'eng-modals-register' && chapter3.lessons[0]?.number === '3.1'
  && chapter3.lessons[1]?.id === 'eng-conditional-ladder' && chapter3.lessons[1]?.number === '3.2'
  && chapter3.lessons[2]?.id === 'eng-reported-speech-tags' && chapter3.lessons[2]?.number === '3.3'
  && chapter3.lessons[3]?.id === 'eng-article-preposition-craft' && chapter3.lessons[3]?.number === '3.4',
  chapter3.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
p('Z05.seat-34-present', CH_SRC.includes('eng-article-preposition-craft'), 'the closing seat is shipped')
const allKeys = chapter3.lessons.map((l) => {
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
  return q ? q.items.map((i) => i.answer).join('') : 'none'
})
p('Z06.keys-[20132,13021,31203,02310]', JSON.stringify(allKeys) === JSON.stringify(['20132', '13021', '31203', '02310']), JSON.stringify(allKeys))
p('Z07.keys-pairwise-distinct', new Set(allKeys).size === 4, JSON.stringify(allKeys))
p('Z08.keys-disjoint-ch1', ['13023', '20130', '31202', '02311'].every((k) => !allKeys.includes(k)), 'ch.1 keys untouched')
p('Z09.keys-disjoint-ch2', ['30212', '12031', '03120', '21303'].every((k) => !allKeys.includes(k)), 'ch.2 keys untouched')
const chapterWords = chapter3.lessons.reduce((m, l) => m + countLessonWords(l), 0)
console.log(`  Z chapter word count: ${chapterWords}`)
p('Z10.chapter-words > 24000', chapterWords > 24000, `${chapterWords}`)
p('Z11.book-import', BOOK_SRC.includes("from './ch-03'"))
p('Z12.book-in-progress', english.status === 'in-progress', english.status)
p('Z13.chapter-slug', chapter3.slug === 'grammar-core-ii')
p('Z14.eng-prefix', chapter3.lessons.every((l) => l.id.startsWith('eng-')))
p('Z15.exports-defined-once', ['lessonEng301', 'lessonEng302', 'lessonEng303', 'lessonEng304'].every((n) => CH_SRC.split(`export const ${n}`).length - 1 === 1))
p('Z16.sources-carried', chapter3.lessons.every((l) => (l.sources?.length ?? 0) >= 1), chapter3.lessons.map((l) => `${l.number}:${(l.sources ?? []).length}`).join(' '))
p('Z17.chapter3-in-book-array', /\n  chapter3,\n/.test(BOOK_SRC), 'book.ts chapters array carries chapter3')
p('Z18.no-inline-ch3-left', !/number: 3,/.test(BOOK_SRC.split('chapters')[1] ?? BOOK_SRC), 'the inline object is gone')
p('Z19.prereq-chain', chapter3.lessons[0]?.prerequisites?.includes('eng-first-drills-craft')
  && chapter3.lessons[1]?.prerequisites?.includes('eng-modals-register')
  && chapter3.lessons[2]?.prerequisites?.includes('eng-conditional-ladder')
  && chapter3.lessons[3]?.prerequisites?.includes('eng-reported-speech-tags'),
  chapter3.lessons.map((l) => `${l.number}<-${(l.prerequisites ?? []).join('/')}`).join(' ; '))
p('Z20.pins-shipped', ['an hour', 'an MBA', 'a one-rupee coin', 'depend on the weather', 'Man is mortal', 'the sound law'].every((n) => CH_SRC.includes(n)), 'the pinned article-preposition numbers shipped in prose')
const leaks = ['Question tags (do you?', 'Prefer and would rather', 'Modals and Auxiliary Verbs',
  'Relative Clauses and Reported Speech', 'The modal auxiliaries', 'Have something done']
p('Z21.trims-gone (all 6 planned lines absent)', leaks.every((l) => !BOOK_SRC.includes(l)), leaks.filter((l) => BOOK_SRC.includes(l)).join(' | ') || 'all 6 absent')
p('Z22.relatives-deferred-honestly', CH_SRC.includes('DEFERRED') && CH_SRC.includes('relative clauses'), 'the honest deferral named in 3.4\u2019s close')

console.log(`\n${pass}/${pass + fail} GREEN`)
if (fail > 0) {
  console.log('RESULT: NOT ALL GREEN')
  process.exit(1)
}
console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE 4 of 4.')
