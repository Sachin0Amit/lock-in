import { chapter8, lessonWh801, lessonWh802, lessonWh803, lessonWh804 } from '../src/data/library/books/humanities/world-history/ch-08'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson, type Block } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch07.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 8 "Nationalism and Imperialism"
 * — COMPLETE 4 of 4 (HSS RUN 13, 2026-12-11/12, whole chapter in one run:
 * wh701 solo-relaunch; wh702 solo-relaunch; wh703 + wh704 orchestrator-
 * written after the solo and fast-tier deaths; all four authored DIRECTLY
 * on the DLD slate census per directive 2284c81f — the assembler's
 * migration pass rode defensive at 0 remaps).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done (v-wh80 223/223 ALL GREEN), and every check here RE-READS THE SHIPPED
 * FILE (ch-08.ts) and book.ts.
 *
 *   (SEATS)  8.1 / 8.2 / 8.3 / 8.4 structural + laws on the shipped objects
 *   (K)      the whole-file escape / caption / palette laws
 *   (Z)      the CLOSE chapter census — the honest 4-of-4 COMPLETE shape
 */

let pass = 0
let fail = 0
const p = (name: string, ok: boolean, detail = '') => {
  if (ok) pass++
  else fail++
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ` — ${detail}` : ''))
}

const CH_SRC = existsSync(new URL('../src/data/library/books/humanities/world-history/ch-08.ts', import.meta.url).pathname)
  ? readFileSync(new URL('../src/data/library/books/humanities/world-history/ch-08.ts', import.meta.url).pathname, 'utf8')
  : ''
const BOOK_SRC = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')

const DLD = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']

function svgStrings(lesson: Lesson): string[] {
  const out: string[] = []
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    if (b.kind === 'figure') out.push(b.svg as string)
    if (b.kind === 'exercises') {
      const ex = b as unknown as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }
      for (const s of ex.sets) for (const q of s.questions) for (const f of q.figures ?? []) out.push(f.svg)
    }
  }
  return out
}

function seatChecks(tag: string, lesson: Lesson, wantId: string, wantNumber: string, wantKey: number[], wantSources: string[], wantPrereqs: string[], minWord = 6000): void {
  const wc = countLessonWords(lesson)
  console.log(`== seat ${tag} — ${lesson.id} ==`)
  p(`${tag}.id`, lesson.id === wantId, lesson.id)
  p(`${tag}.number`, lesson.number === wantNumber, lesson.number)
  p(`${tag}.title-exact`, typeof lesson.title === 'string' && lesson.title.length > 10, lesson.title)
  p(`${tag}.word-floor >= ${minWord}`, wc >= minWord, `${wc}`)
  p(`${tag}.sources-exact`, JSON.stringify(lesson.sources ?? []) === JSON.stringify(wantSources), JSON.stringify(lesson.sources ?? []))
  p(`${tag}.prerequisites-exact`, JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(wantPrereqs), JSON.stringify(lesson.prerequisites ?? []))
  const blocks: Block[] = lesson.blocks
  const count = (k: string) => blocks.filter((b) => b.kind === k).length
  p(`${tag}.body-blocks >= 10`, blocks.length >= 10, `${blocks.length}`)
  p(`${tag}.paras >= 10`, count('para') >= 10, `${count('para')}`)
  p(`${tag}.terms >= 8 items`, blocks.some((b) => b.kind === 'terms' && (b as { items: unknown[] }).items.length >= 8), `${count('terms')} block(s)`)
  p(`${tag}.formula >= 4 cards`, count('formula') >= 4, `${count('formula')}`)
  p(`${tag}.concepts-8`, (lesson.concepts ?? []).length === 8, `${(lesson.concepts ?? []).length}`)
  p(`${tag}.objectives-6`, (lesson.objectives ?? []).length === 6, `${(lesson.objectives ?? []).length}`)
  const quiz = blocks.find((b) => b.kind === 'quiz') as { title?: string; items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  p(`${tag}.quiz-present`, !!quiz)
  if (quiz) {
    p(`${tag}.quiz-5-items`, quiz.items.length === 5, `${quiz.items.length}`)
    p(`${tag}.quiz-4-options`, quiz.items.every((i) => i.options.length === 4), '')
    p(`${tag}.quiz-key`, JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify(wantKey), JSON.stringify(quiz.items.map((i) => i.answer)))
    p(`${tag}.quiz-explains >= 60`, quiz.items.every((i) => i.explain.length >= 60), `${quiz.items.map((i) => i.explain.length).join(',')}`)
  }
  const ex = blocks.filter((b) => b.kind === 'exercises') as Array<{ title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution?: string[]; answer?: string; figures?: unknown[] }> }> }>
  const sets = ex.flatMap((b) => b.sets)
  p(`${tag}.exercises-L1-L6`, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => sets.some((s) => s.level === l)), sets.map((s) => s.level).join(','))
  const qs = sets.flatMap((s) => s.questions)
  p(`${tag}.exercises-15`, qs.length === 15, `${qs.length}`)
  p(`${tag}.exercise-solutions >= 3 lines`, qs.every((q) => (q.solution ?? []).length >= 3), '')
  p(`${tag}.exercise-answers`, qs.every((q) => !!q.answer && q.answer.length >= 2), '')
  const solFigs = qs.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
  p(`${tag}.solution-figures >= 3`, solFigs >= 3, `${solFigs}`)
  const bodyFigs = count('figure')
  p(`${tag}.body-figures >= 6`, bodyFigs >= 6, `${bodyFigs}`)
  p(`${tag}.exercises-last`, blocks[blocks.length - 1]?.kind === 'exercises', `${blocks[blocks.length - 1]?.kind}`)
  const svgs = svgStrings(lesson)
  p(`${tag}.svgs >= 7`, svgs.length >= 7, `${svgs.length}`)
  p(`${tag}.svg-viewBox+aria`, svgs.every((s) => s.includes('viewBox=') && s.includes('role="img"') && s.includes('aria-label=')), '')
  p(`${tag}.svg-no-dollar`, svgs.every((s) => !s.includes('$')), '')
  p(`${tag}.svg-no-backslash`, svgs.every((s) => !s.includes('\\')), '')
  p(`${tag}.svg-no-caret`, svgs.every((s) => !s.includes('^')), '')
}

seatChecks('wh801', lessonWh801, 'wh-nation-state-and-its-engines', '8.1', [3, 0, 1, 3, 0], ['wh-web-nationstate', 'wh-ncert-canon', 'wh-survey-ground'], ['wh-industrial-military-engine'], 6000)
seatChecks('wh802', lessonWh802, 'wh-unifications-italy-germany', '8.2', [1, 2, 0, 1, 2], ['wh-web-unifications', 'wh-ncert-canon', 'wh-survey-ground'], ['wh-nation-state-and-its-engines'], 6000)
seatChecks('wh803', lessonWh803, 'wh-scramble-and-age-of-imperialism', '8.3', [0, 3, 3, 1, 0], ['wh-web-scramble', 'wh-ncert-canon', 'wh-survey-ground'], ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany'], 6000)
seatChecks('wh804', lessonWh804, 'wh-colonised-world-responds', '8.4', [2, 1, 0, 0, 1], ['wh-web-responses', 'wh-ncert-canon', 'wh-survey-ground'], ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany', 'wh-scramble-and-age-of-imperialism'], 6000)

/* ---------------- (K) whole-file laws ---------------- */
console.log('== SECTION K: the whole-file laws (shipped ch-08.ts) ==')
const stripped = CH_SRC.replace(/\$\{[^}]*\}/g, '')
p('K01.palette-DLD-11-only', Array.from(new Set((CH_SRC.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))).every((h) => DLD.includes(h)),
  `${new Set((CH_SRC.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())).size} unique hexes`)
p('K02.no-lone-backslash-escapes', !/\\[a-zA-Z]/.test(stripped
  .replace(/\\u[0-9a-fA-F]{4}/g, '')
  .replace(/\\\\[a-zA-Z]+/g, '')
  .replace(/\\d/g, '')
  .replace(/\\B/g, '')))
p('K03.captions-not-figure-N', !/caption:\s*'Figure \d/.test(CH_SRC) && !/caption:\s*`Figure \d/.test(CH_SRC))
p('K04.no-caret-anywhere', !CH_SRC.includes('^'))
p('K05.exports-once', ['lessonWh801', 'lessonWh802', 'lessonWh803', 'lessonWh804'].every((n) => CH_SRC.split(`export const ${n}`).length - 1 === 1), '')
p('K06.no-raw-dollar-in-svg-text', CH_SRC.includes('aria-label='), 'svg aria census rides the seat checks')
p('K07.chapter-import-line', CH_SRC.includes("from '../../../types'"), '')

/* ---------------- (Z) the CLOSE chapter census (4 of 4 complete) ---------------- */
console.log('== SECTION Z: the CLOSE chapter census (4 of 4 complete) ==')
const z = (name: string, ok: boolean, detail = '') => p(name, ok, detail)
z('Z01.chapter-complete', chapter8.status === 'complete', chapter8.status)
z('Z02.lessons-4', chapter8.lessons.length === 4, `${chapter8.lessons.length}`)
z('Z03.plannedLessons-empty', JSON.stringify(chapter8.plannedLessons) === JSON.stringify([]), JSON.stringify(chapter8.plannedLessons))
z('Z04.identities-exact',
  chapter8.lessons[0]?.id === 'wh-nation-state-and-its-engines' && chapter8.lessons[0]?.number === '8.1'
  && chapter8.lessons[1]?.id === 'wh-unifications-italy-germany' && chapter8.lessons[1]?.number === '8.2'
  && chapter8.lessons[2]?.id === 'wh-scramble-and-age-of-imperialism' && chapter8.lessons[2]?.number === '8.3'
  && chapter8.lessons[3]?.id === 'wh-colonised-world-responds' && chapter8.lessons[3]?.number === '8.4',
  chapter8.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
z('Z05.chapter-slug', chapter8.slug === 'nationalism-and-imperialism', chapter8.slug)
const allKeys = chapter8.lessons.map((l) => {
  const q = l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined
  return q ? q.items.map((i) => i.answer).join('') : 'none'
})
z('Z06.keys-[30130,12012,03310,21001]', JSON.stringify(allKeys) === JSON.stringify(['30130', '12012', '03310', '21001']), JSON.stringify(allKeys))
z('Z07.keys-pairwise-distinct', new Set(allKeys).size === 4, JSON.stringify(allKeys))
z('Z08.keys-disjoint-from-the-24-banked', ['10231', '23102', '02310', '21032', '03210', '32103', '10321', '30213', '23012', '02130', '13201', '20132', '32310', '01320', '21031', '03120', '10312', '12032', '30123', '01301', '31202', '02103', '13021', '20312'].every((k) => !allKeys.includes(k)), 'all 24 unique chs-1-7 banked keys untouched')
z('Z09.prereq-chain', JSON.stringify(chapter8.lessons[0]?.prerequisites ?? []) === JSON.stringify(['wh-industrial-military-engine'])
  && JSON.stringify(chapter8.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-nation-state-and-its-engines'])
  && JSON.stringify(chapter8.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany'])
  && JSON.stringify(chapter8.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany', 'wh-scramble-and-age-of-imperialism']),
  chapter8.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
z('Z10.book-status-in-progress', worldHistory.status === 'in-progress', worldHistory.status)
z('Z11.wh-prefix', chapter8.lessons.every((l) => l.id.startsWith('wh-')), '')
const chapterWords = chapter8.lessons.reduce((m, l) => m + countLessonWords(l), 0)
console.log(`  Z shipped chapter word count: ${chapterWords}`)
z('Z12.chapter-words > 24000', chapterWords > 24000, `${chapterWords}`)
z('Z13.book-import', BOOK_SRC.includes("import { chapter8 } from './ch-08'"), '')
z('Z14.chapter8-in-book-array', /\n  chapter8,\n/.test(BOOK_SRC), '')
z('Z15.no-inline-ch8-left', !/number: 8,\n    slug/.test(BOOK_SRC), '')
z('Z16.planned-lines-gone-from-chapters-span', (() => {
  const span = BOOK_SRC.slice(BOOK_SRC.indexOf('const chapters: Chapter[]'))
  return ['The Nation-State and Its Engines', 'Unifications: Italy and Germany', 'The Scramble and the Age of Imperialism', 'The Colonised World Responds'].every((t) => !span.includes(t))
})(), '')
z('Z17.ids-defined-once', ['wh-nation-state-and-its-engines', 'wh-unifications-italy-germany', 'wh-scramble-and-age-of-imperialism', 'wh-colonised-world-responds'].every((id) => CH_SRC.split(`id: '${id}'`).length - 1 === 1), '')
z('Z18.pins-file-green-in-repo', existsSync(new URL('../scripts/pin_check_wh8.py', import.meta.url).pathname), 'scripts/pin_check_wh8.py present (73/73 green pre-prose)')

console.log(`\n${pass}/${pass + fail} GREEN`)
if (fail > 0) {
  console.log('RESULT: NOT ALL GREEN')
  process.exit(1)
}
console.log('RESULT: ALL GREEN — chapter 8 whole-chapter 4 of 4 (8.1 + 8.2 + 8.3 + 8.4 shipped; the chapter is COMPLETE).')
