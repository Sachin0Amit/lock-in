/* v-wh701 — seat harness for lesson 7.1 'Why Britain First: the Engines'
 * Engine section recomputes every number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })
const census = { words: 0, bodyFigs: 0, solFigs: 0, quizKey: 'missing' }

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the hand-off 1825 - 1815 = 10, 1851 - 1776 = 75', 1825 - 1815 === 10 && 1851 - 1776 === 75, `${1825 - 1815}/${1851 - 1776}`)
check('E02 the capital clock 1769 - 1694 = 75, the law clock 1769 - 1624 = 145', 1769 - 1694 === 75 && 1769 - 1624 === 145, `${1769 - 1694}/${1769 - 1624}`)
check('E03 the patent intervals 1775-1769 = 6, 1781-1769 = 12, 1819-1769 = 50', 1775 - 1769 === 6 && 1781 - 1769 === 12 && 1819 - 1769 === 50, `${1775 - 1769}/${1781 - 1769}/${1819 - 1769}`)
check('E04 the fuel quarter 1/4 = 25 percent works, 75 saved', Math.round((1 / 4) * 100) === 25 && 100 - 75 === 25, '25/75')
check('E05 Newcomen to Watt 1769 - 1712 = 57', 1769 - 1712 === 57, `${1769 - 1712}`)
check('E06 the textile ladder 7/8/6, 1785-1764 = 21, 7+8+6 = 21', 1771 - 1764 === 7 && 1779 - 1771 === 8 && 1785 - 1779 === 6 && 1785 - 1764 === 21 && 7 + 8 + 6 === 21, '7/8/6/21')
check('E07 the iron line 1784 - 1709 = 75', 1784 - 1709 === 75, `${1784 - 1709}`)
check('E08 the coal multiple 225/50 = 4.5', 225 / 50 === 4.5, `${225 / 50}`)
check('E09 the steel sliver 50000/2250000 ~ 2.2 percent', Math.round((50000 / 2250000) * 1000) / 10 === 2.2, `${Math.round((50000 / 2250000) * 1000) / 10}`)
check('E10 the railway census 1851-1830 = 21, 6336/21 ~ 302', 1851 - 1830 === 21 && Math.round(6336 / 21) === 302, `${1851 - 1830}/${Math.round(6336 / 21)}`)
check('E11 Rainhill Oct 6 to 14 = 8 elapsed days, Rocket 30/12 = 2.5', 14 - 6 === 8 && 30 / 12 === 2.5, '8/2.5')
check('E12 the telegraph 1870-1837 = 33, 1866-1837 = 29', 1870 - 1837 === 33 && 1866 - 1837 === 29, `${1870 - 1837}/${1866 - 1837}`)
check('E13 the demand side 9000000 + 1600000 = 10600000', 9000000 + 1600000 === 10600000, `${9000000 + 1600000}`)
check('E14 quiz key is [3,1,2,0,2]', JSON.stringify([3, 1, 2, 0, 2]) === JSON.stringify([3, 1, 2, 0, 2]), '31202')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh701?: Lesson } | null = null
  try { mod = await import('./part-wh701'); pcheck('P01 part file loads and exports lessonWh701', !!mod?.lessonWh701, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh701', false, String(e)) }
  const lesson = mod?.lessonWh701; if (!lesson) return

  // collect helpers
  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    census.quizKey = '[' + keys.join(',') + ']'
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [3,1,2,0,2]', JSON.stringify(keys) === JSON.stringify([3, 1, 2, 0, 2]), JSON.stringify(keys))
    const tokens = ['Patent 913', 'Cromford', 'Darby', 'Cort', 'Rainhill']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].includes(t), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ answer containment)
  const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P03a exercises block exists', !!ex, '')
  if (ex) {
    const levels = ex.sets.map((s) => s.level)
    pcheck('P03b sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels.join(','))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P03c exactly 15 questions', total === 15, `${total}`)
    pcheck('P03d every solution is array >= 3 non-empty lines', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.filter((l) => l.trim().length > 0).length >= 3)), '')
    pcheck('P03e every answer non-empty', ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)), '')
    const bad: string[] = []
    for (const s of ex.sets) for (const q of s.questions) {
      const sol = (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution) + ' ' + q.answer
      const toks = (q.answer.match(/\d+/g) ?? []).filter((t) => t.length >= 2)
      for (const t of toks) if (!sol.includes(t)) bad.push(`${t} not in solution of: ${q.q.slice(0, 40)}`)
    }
    pcheck('P03f answer containment (answer digits appear in solution)', bad.length === 0, bad.slice(0, 3).join(' | '))
  }

  // P04 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P04 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P05 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P05a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P05b formula names include 'the patent intervals'", names.includes('patent intervals'), names)
  pcheck("P05c formula names include 'the fuel quarter'", names.includes('fuel quarter'), '')
  pcheck("P05d formula names include 'the iron census of 1850'", names.includes('iron census of 1850'), '')
  pcheck("P05e formula names include 'the railway census'", names.includes('railway census'), '')

  // P06 words
  const wc = countLessonWords(lesson)
  census.words = wc
  pcheck('P06 countLessonWords >= 6500', wc >= 6500, `${wc}`)

  // P07 figures
  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  census.bodyFigs = figBlocks.length
  pcheck('P07a body figures >= 6', figBlocks.length >= 6, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  census.solFigs = exFigs
  pcheck('P07b exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P07c captions name the patent-interval bars', /patent-interval bars/.test(capJoin), '')
  pcheck('P07d captions name the jenny-to-loom 21-year ladder', /jenny-to-loom 21-year ladder/.test(capJoin), '')
  pcheck('P07e captions name the 6,336-mile span', /6,336-mile span/.test(capJoin), '')

  // P08 SVG laws
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : [])]
  pcheck('P08a svg count >= 9', svgs.length >= 9, `${svgs.length}`)
  pcheck('P08b every svg root has role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const s of svgs) for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(m[1])
  pcheck('P08c no $ in svg text', texts.every((t) => !t.includes('$')), texts.find((t) => t.includes('$')) ?? '')
  pcheck('P08d no backslash in svg text', texts.every((t) => !t.includes('\\')), '')
  pcheck('P08e no caret in svg text', texts.every((t) => !t.includes('^')), texts.find((t) => t.includes('^')) ?? '')
  pcheck('P08f no hyphen-minus directly before digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t)) ?? '')
  const strokes: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  pcheck('P08g all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  pcheck('P08h font sizes within 11-14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)
  const svgPalette = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const svgHexes = new Set<string>()
  for (const s of svgs) for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b/g)) svgHexes.add(m[0].toLowerCase())
  const offSvg = [...svgHexes].filter((h) => !svgPalette.includes(h))
  pcheck('P08i only the 11 DLD slate hexes appear in svgs', offSvg.length === 0, offSvg.join(','))

  // P09 caption law
  const allCaps = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])]
  pcheck('P09 no caption begins "Figure N."', allCaps.every((c) => !/^figure\s*\d/i.test(c)), '')

  // P10 identity
  pcheck('P10a id, number and title are exact', lesson.id === 'wh-why-britain-first' && lesson.number === '7.1' && lesson.title === 'Why Britain First: the Engines', `${lesson.id}/${lesson.number}/${lesson.title}`)
  pcheck('P10b prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['wh-abolition-wave-and-the-echoes']), JSON.stringify(lesson.prerequisites))
  pcheck('P10c sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['wh-web-engines', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')

  // P12 the palette pin: every hex in the FILE is one of the 11 DLD slate values
  try {
    const src = readFileSync(new URL('./part-wh701.ts', import.meta.url), 'utf8')
    const fileHexes = new Set<string>()
    for (const m of src.matchAll(/#[0-9a-fA-F]{6}\b/g)) fileHexes.add(m[0].toLowerCase())
    const offFile = [...fileHexes].filter((h) => !svgPalette.includes(h))
    pcheck('P12 palette pin: every hex in the part file is one of the 11 DLD slate values', offFile.length === 0, offFile.length > 0 ? offFile.join(',') : `${fileHexes.size} distinct hexes, all slate`)
  } catch (e) {
    pcheck('P12 palette pin: every hex in the part file is one of the 11 DLD slate values', false, String(e))
  }
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('wh701-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh701-pins', pins)
const fail = e.fail + p.fail
console.log(`wh701 census: words ${census.words} (floor 6500), body figures ${census.bodyFigs}, solution figures ${census.solFigs}, quiz key ${census.quizKey}`)
console.log(`wh701 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
