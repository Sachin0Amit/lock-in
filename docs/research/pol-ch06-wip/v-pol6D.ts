// v-pol6D.ts — the ORCHESTRATOR-BUILT verify engine for POLITICAL SCIENCE
// 6.4 "The Amendments' Census" (seat D landed part-only on the
// amendment-5 ladder after two empty deaths; RUN 48 builds its engine here).
// Re-derives every pinned number from literals and walks the part's blocks.
import { lessonPol604 } from './part-pol6D'

const src = await Bun.file(new URL('./part-pol6D.ts', import.meta.url)).text()
let P = 0, F = 0
const chk = (id: string, ok: boolean, note = '') => { if (ok) P++; else { F++; console.log(`FAIL ${id} ${note}`) } }

// identity
chk('D-id', lessonPol604.id === 'pol-amendments-census')
chk('D-number', lessonPol604.number === '6.4')
chk('D-title', lessonPol604.title === 'The Amendments\u2019 Census')
chk('D-prereqs', JSON.stringify(lessonPol604.prerequisites) === JSON.stringify(['pol-constitution-making-features', 'pol-basic-structure-earned']))
chk('D-sources', lessonPol604.sources?.[0] === 'source:pol-run48-ground' && (lessonPol604.sources ?? []).length === 4)

// quiz key pinned [1,0,4,0,3]
const quiz = lessonPol604.blocks.find((b) => b.kind === 'quiz') as Extract<typeof lessonPol604.blocks[number], { kind: 'quiz' }>
chk('D-quiz-items', quiz.items.length === 5)
chk('D-quiz-options', quiz.items.every((it) => it.options.length === 5 && !!it.explain))
chk('D-quiz-key', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([1, 0, 4, 0, 3]))

// exercises census 2/3/3/3/2/2 with steps solutions
const ex = lessonPol604.blocks.find((b) => b.kind === 'exercises') as Extract<typeof lessonPol604.blocks[number], { kind: 'exercises' }>
const counts = Object.fromEntries(ex.sets.map((s) => [s.level, s.questions.length]))
chk('D-ex-census', JSON.stringify(counts) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), JSON.stringify(counts))
chk('D-ex-steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution))))
chk('D-ex-figures', ex.sets.flatMap((s) => s.questions).filter((q) => (q.figures ?? []).length > 0).length >= 3)

// figures >= 4 body + hygiene
const figs = lessonPol604.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; svg: string; caption: string }>
chk('D-body-figs>=4', figs.length >= 4, `${figs.length}`)
chk('D-figs-aria', figs.every((f) => f.svg.includes('aria-label=')))
chk('D-figs-halo', figs.every((f) => f.svg.includes('paint-order="stroke"')))
chk('D-figs-no-blue', figs.every((f) => !/#2563eb|#3b82f6|#1d4ed8|#4f46e5|#6366f1|#4338ca|#60a5fa|#7c3aed/i.test(f.svg)))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
chk('D-figs-no-retired', figs.every((f) => retired.every((h) => !f.svg.includes(h))))

// the pinned number register
const allText = JSON.stringify(lessonPol604)
for (const pin of ['Article 368', 'two-thirds', '107', '20 Sep', '21 Sep', '28 Sep', '330A', '332A', '334A', '16 April 2026', '363', '166', '177', '65', '10 December 2026', '12 December 2026', '2051', '2011 census', '80', '1951', '1956', '1971', '1976', '1978', '1985', '1989', '1992', '2002', '2003', '2011', '2014', '2015', '2016', '2018', '2019', '2020', '2021', '2023', '2026', '15(6)', '16(6)', '246A', '269A', '279A', '43B', '21A', '29', '18', '47', '10%', '15%'])
  chk(`D-pin:${pin}`, allText.includes(pin))

// the 23 landmark acts named in order-ish presence
for (const act of ['1st', '7th', '24th', '25th', '26th', '42nd', '44th', '52nd', '61st', '73rd', '74th', '86th', '91st', '97th', '99th', '100th', '101st', '102nd', '103rd', '104th', '105th', '106th', '107th'])
  chk(`D-act:${act}`, allText.includes(act))

// hygiene
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('D-no-caret', (stripped.match(/\^/g) ?? []).length === 0)
const noComment = src.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^\s*\/\/.*$/gm, ' ')
const stripped2 = noComment.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('D-no-markdown', !/\*\*/.test(stripped2))
chk('D-svg-plain-text', figs.every((f) => !/\$|\\tfrac|\\times|\\text\{/.test(f.svg)))

// word floor
const { countLessonWords } = await import('../../../src/data/library/types')
chk('D-words>=6200', countLessonWords(lessonPol604) >= 6200, `${countLessonWords(lessonPol604)}`)

console.log(`ENGINE: ${P} PASS / ${F} FAIL`)
process.exit(F === 0 ? 0 : 1)
