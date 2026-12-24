import { lessonHin503 } from './part-hin503'
import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'

export {}

/**
 * v-hin503.ts — the per-seat verify-first engine for hindi ch.5
 * lesson 5.3 "The Idioms and Proverbs Census" (exam-gap RUN 47). Re-checks every pinned
 * number + the format census; prints ENGINE: <N> PASS / 0 FAIL.
 */

const HERE = import.meta.dir
const SRC = `${HERE}/part-hin503.ts`
const src = readFileSync(SRC, 'utf-8')

let PASS = 0
let FAIL = 0
const chk = (name: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else FAIL++
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${note ? '  -- ' + note : ''}`)
}

const lesson = lessonHin503
const id = lesson.id
const number = lesson.number
const title = lesson.title

/* identity */
chk('T1 id pinned', id === 'hin-idioms-proverbs-census', id)
chk('T2 number pinned', number === '5.3', number)
chk('T3 title pinned', title === 'The Idioms and Proverbs Census')
chk('T4 prerequisites pinned', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(["hin-three-storey-house"]))
chk('T5 sources key', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['hin-ch05-ground']))
chk('T6 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
chk('T7 objectives >= 4', (lesson.objectives ?? []).length >= 4)
chk('T8 no words field (honest count)', lesson.words === undefined)

/* word floor */
const wc = countLessonWords(lesson)
chk('T9 word floor >= 6000', wc >= 6000, `${wc}`)

/* quiz census */
const quizzes = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('T10 exactly one quiz', quizzes.length === 1, `${quizzes.length}`)
const quiz = quizzes[0]
const keys = quiz ? quiz.items.map((it) => it.answer) : []
chk('T11 quiz key pinned EXACTLY [1, 4, 0, 2, 2]', JSON.stringify(keys) === JSON.stringify([1, 4, 0, 2, 2]), JSON.stringify(keys))
chk('T12 quiz has 5 items', (quiz?.items.length ?? 0) === 5)
chk('T13 every item 5 options', (quiz?.items ?? []).every((it) => it.options.length === 5))
chk('T14 every item explained', (quiz?.items ?? []).every((it) => typeof it.explain === 'string' && it.explain.length > 20))
chk('T15 every item q non-trivial', (quiz?.items ?? []).every((it) => it.q.length > 20))

/* exercises census */
const exBlocks = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
chk('T16 exactly one exercises block', exBlocks.length === 1)
const ex = exBlocks[0]
const levels = ex ? ex.sets.map((s) => [s.level, s.questions.length] as const) : []
const census = JSON.stringify(levels.map(([, n]) => n)) === JSON.stringify([2, 3, 3, 3, 2, 2])
chk('T17 census L1..L6 = 2/3/3/3/2/2', census, JSON.stringify(levels))
const totalQ = ex ? ex.sets.reduce((a, s) => a + s.questions.length, 0) : 0
chk('T18 15 questions total', totalQ === 15, `${totalQ}`)
const allLevels = ex ? ex.sets.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6' : false
chk('T19 levels in order L1..L6', allLevels)
const allSteps = ex ? ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution))) : false
chk('T20 every solution a steps array', allSteps)
const solLead = ex ? ex.sets.every((s) => s.questions.every((q) => String(q.solution[0] ?? '').startsWith('Sol. '))) : false
chk('T21 every chain opens Sol. ', solLead)
const allAns = ex ? ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)) : false
chk('T22 every question carries an answer string', allAns)
const noPrefix = ex ? ex.sets.every((s) => s.questions.every((q) => !/^(Answer|Hence)\s*:/.test(String(q.answer)))) : false
chk('T23 no Answer:/Hence: literal prefix in answers', noPrefix)
const qLong = ex ? ex.sets.every((s) => s.questions.every((q) => q.q.length > 25)) : false
chk('T24 every question q substantive (> 25 chars)', qLong)

/* solution figures */
let solFigs = 0
if (ex) for (const s of ex.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
chk('T25 solution figures >= 3', solFigs >= 3, `${solFigs}`)
const solSvgOk = ex ? ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.includes('<svg') && f.caption.length > 10))) : false
chk('T26 solution figures carry real svg + captions', solSvgOk)

/* body figures */
const figs = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
chk('T27 body figures >= 4', figs.length >= 4, `${figs.length}`)
chk('T28 every body figure aria-labelled', figs.every((f) => f.svg.includes('aria-label=')))
chk('T29 every body figure has viewBox', figs.every((f) => f.svg.includes('viewBox=')))
chk('T30 captions plain (no "Figure " prefix)', figs.every((f) => !f.caption.startsWith('Figure ')))
chk('T31 captions substantive', figs.every((f) => f.caption.length > 30))

/* craft floors */
const kinds = lesson.blocks.map((b) => b.kind)
const countK = (k: string): number => kinds.filter((x) => x === k).length
chk('T32 terms >= 1', countK('terms') >= 1, `${countK('terms')}`)
chk('T33 derivation >= 1', countK('derivation') >= 1, `${countK('derivation')}`)
chk('T34 formula >= 1', countK('formula') >= 1, `${countK('formula')}`)
chk('T35 example >= 1', countK('example') >= 1, `${countK('example')}`)
chk('T36 table >= 1', countK('table') >= 1, `${countK('table')}`)
chk('T37 paras >= 12 (prose depth)', countK('para') >= 12, `${countK('para')}`)
chk('T38 headings >= 4', countK('heading') >= 4, `${countK('heading')}`)
const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
chk('T39 callouts present >= 4', tones.size >= 1 && countK('callout') >= 4, [...tones].join(','))
chk('T40 lists present', countK('list') >= 1)

/* palette law */
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const allowed = new Set(['#1c1917', '#166534', '#16a34a', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
const stray = [...new Set(hexes.filter((h) => !allowed.has(h)))]
chk('T41 palette: every hex in the warm vivid set', stray.length === 0, stray.join(','))
const blue = /#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa|#4338CA/i
chk('T42 no blue/indigo anywhere', !blue.test(src))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk('T43 no retired hexes', retired.every((h) => !src.includes(h)))

/* escape laws */
const stripped = src
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
chk('T44 no carets outside KaTeX fields', (stripped.match(/\^/g) ?? []).length === 0, `${(stripped.match(/\^/g) ?? []).length}`)
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
chk('T45 no lone backslash-letter TeX', lone.length === 0, lone.slice(0, 4).join(' '))
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('T46 all unicode escapes well-formed', badU.length === 0)

/* Devanagari density */
const dev = (src.match(/[\u0900-\u097F]/g) ?? []).length
chk('T47 Devanagari >= 700 codepoints', dev >= 700, `${dev}`)

/* id uniqueness vs the shipped hindi chapters */
for (const n of ['01', '02', '03', '04']) {
  const shipped = readFileSync(`${HERE}/../../../src/data/library/books/languages/hindi/ch-${n}.ts`, 'utf-8')
  chk(`T48.${n} id unused in shipped ch-${n}`, !shipped.includes(`'${id}'`))
}

/* pinned words present */
chk("I5 the 18-row arithmetic string present", src.includes("12 + 6 = 18"))

// the pinned word rows appear verbatim
const PINNED = ['आँखों का तारा', 'नौ-दो ग्यारह होना', 'अंगूठा दिखाना', 'नाक में दम करना', 'दाल न गलना', 'आसमान से बातें करना', 'पैरों में ज़मीन खिसकना', 'टस से मस न होना', 'ईद का चाँद होना', 'लोहे के चने चबाना', 'गागर में सागर', 'एड़ी-चोटी का ज़ोर लगाना', 'जैसा देश, तैसा वेश', 'बंदर क्या जाने अदरक का स्वाद', 'घर की मुर्गी, दाल बराबर', 'आ बैल, मुझे मार', 'अंधों में काना राजा', 'दूर के ढोल सुहावने']
PINNED.forEach((w, i) => chk(`W.${i} pinned row "${w.slice(0, 12)}" present`, src.includes(w)))

console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL > 0) process.exit(1)
