// v-pol6C.ts — the ORCHESTRATOR-BUILT verify engine for POLITICAL SCIENCE
// 6.3 'pol-basic-structure-earned' (seat C landed part-only on the
// amendment-5 ladder; RUN 48 builds its engine here). Re-derives every
// pinned number from literals and walks the part's blocks.
import { lessonPol603 } from './part-pol6C'

const src = await Bun.file(new URL('./part-pol6C.ts', import.meta.url)).text()
let P = 0, F = 0
const chk = (id: string, ok: boolean, note = '') => { if (ok) P++; else { F++; console.log(`FAIL ${id} ${note}`) } }

// identity
chk('C-id', lessonPol603.id === 'pol-basic-structure-earned')
chk('C-number', lessonPol603.number === '6.3')
chk('C-title', lessonPol603.title === 'The Basic Structure Earned')
chk('C-prereqs', JSON.stringify(lessonPol603.prerequisites) === JSON.stringify(['pol-constitutions-rule-of-law', 'pol-rights-duties-directives']))
chk('C-sources', lessonPol603.sources?.[0] === 'source:pol-run48-ground' && (lessonPol603.sources ?? []).length === 3)

// quiz key pinned [0,4,1,1,2], 5 items x 5 options + explain
const quiz = lessonPol603.blocks.find((b) => b.kind === 'quiz') as Extract<typeof lessonPol603.blocks[number], { kind: 'quiz' }>
chk('C-quiz-items', quiz.items.length === 5)
chk('C-quiz-options', quiz.items.every((it) => it.options.length === 5 && !!it.explain))
chk('C-quiz-key', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 4, 1, 1, 2]))

// exercises census 2/3/3/3/2/2 with steps solutions
const ex = lessonPol603.blocks.find((b) => b.kind === 'exercises') as Extract<typeof lessonPol603.blocks[number], { kind: 'exercises' }>
const counts = Object.fromEntries(ex.sets.map((s) => [s.level, s.questions.length]))
chk('C-ex-census', JSON.stringify(counts) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), JSON.stringify(counts))
chk('C-ex-steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution))))
chk('C-ex-figures', ex.sets.flatMap((s) => s.questions).filter((q) => (q.figures ?? []).length > 0).length >= 3)

// figures >= 4 body + aria + halo + palette + hygiene
const figs = lessonPol603.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; svg: string; caption: string }>
chk('C-body-figs>=4', figs.length >= 4, `${figs.length}`)
chk('C-figs-aria', figs.every((f) => f.svg.includes('aria-label=')))
chk('C-figs-halo', figs.every((f) => f.svg.includes('paint-order="stroke"')))
chk('C-figs-no-blue', figs.every((f) => !/#2563eb|#3b82f6|#1d4ed8|#4f46e5|#6366f1|#4338ca|#60a5fa|#7c3aed/i.test(f.svg)))
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
chk('C-figs-no-retired', figs.every((f) => retired.every((h) => !f.svg.includes(h))))

// pinned numbers present in the rendered strings
const allText = JSON.stringify(lessonPol603)
for (const pin of ['Shankari Prasad', '1951', 'Sajjan Singh', '1965', 'Golaknath', '6-5', 'Kesavananda', '13 judges', '7-6', '24 April 1973', '1975', 'Minerva Mills', '31 July 1980', 'Waman Rao', '1981', 'Bommai', '1994', 'Coelho', '2007', 'NJAC', '2015', '4-1', '24th', '25th', '26th', 'Forty-second', 'Article 368', 'sections 4 and 55', '15', 'Maneka Gandhi', '1978'])
  chk(`C-pin:${pin}`, allText.includes(pin))

// no unpinned loose dates: the only 4-digit years allowed are the pinned chain
const yearScan = allText.replace(/www\.w3\.org\/2000\/svg/g, ' ').replace(/xmlns="[^"]*"/g, ' ')
const years = new Set((yearScan.match(/\b(19|20)\d{2}\b/g) ?? []))
const allowed = new Set(['1951', '1965', '1967', '1971', '1972', '1975', '1976', '1978', '1980', '1981', '1994', '2007', '2015', '1973', '2026'])
chk('C-years-pinned-only', [...years].every((y) => allowed.has(y)), [...years].filter((y) => !allowed.has(y)).join(','))

// hygiene: no caret in plain text, no markdown, no raw $ in prose fields
let stripped = src.replace(/formula:\s*`[^`]*`/g, ' ').replace(/latex:\s*`[^`]*`/g, ' ').replace(/formula:\s*'[^']*'/g, ' ').replace(/latex:\s*'[^']*'/g, ' ').replace(/\$[^$\n]*\$/g, ' ')
chk('C-no-caret', (stripped.match(/\^/g) ?? []).length === 0)
chk('C-no-markdown', !/\*\*|^## /m.test(stripped.replace(/\\u\*\*/g, '')))
chk('C-svg-plain-text', figs.every((f) => !/\$|\\tfrac|\\times|\\text\{/.test(f.svg)))

// word floor >= 6200 by the house counter
const { countLessonWords } = await import('../../../src/data/library/types')
chk('C-words>=6200', countLessonWords(lessonPol603) >= 6200, `${countLessonWords(lessonPol603)}`)

console.log(`ENGINE: ${P} PASS / ${F} FAIL`)
process.exit(F === 0 ? 0 : 1)
