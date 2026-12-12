/* v-wh601 — seat harness for lesson 6.1 'The Enlightenment and Its Ideas'
 * Engine section recomputes every number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 hand-off gap 1789 - 1492 = 297', 1789 - 1492 === 297, `${1789 - 1492}`)
check('E02 Locke to Montesquieu 1748 - 1689 = 59', 1748 - 1689 === 59, `${1748 - 1689}`)
check('E03 Montesquieu to Rousseau 1762 - 1748 = 14', 1762 - 1748 === 14, `${1762 - 1748}`)
check('E04 Rousseau to Beccaria 1764 - 1762 = 2', 1764 - 1762 === 2, `${1764 - 1762}`)
check('E05 Beccaria to Smith 1776 - 1764 = 12', 1776 - 1764 === 12, `${1776 - 1764}`)
check('E06 Smith to Kant 1784 - 1776 = 8 and Kant to Wollstonecraft 1792 - 1784 = 8', 1784 - 1776 === 8 && 1792 - 1784 === 8, `${1784 - 1776}/${1792 - 1784}`)
check('E07 six gaps sum 59 + 14 + 2 + 12 + 8 + 8 = 103 and the span 1792 - 1689 = 103', 59 + 14 + 2 + 12 + 8 + 8 === 103 && 1792 - 1689 === 103, `${59 + 14 + 2 + 12 + 8 + 8}/${1792 - 1689}`)
check('E08 Locke to the Declaration 1776 - 1689 = 87', 1776 - 1689 === 87, `${1776 - 1689}`)
check('E09 Encyclopédie volumes 17 + 11 = 28', 17 + 11 === 28, `${17 + 11}`)
check('E10 Encyclopédie run 1772 - 1751 = 21', 1772 - 1751 === 21, `${1772 - 1751}`)
check('E11 first volume to the revolution 1789 - 1751 = 38', 1789 - 1751 === 38, `${1789 - 1751}`)
check('E12 about 25,000 sets by 1789', 25000 > 20000, `${25000}`)
check('E13 Declaration to Bastille 1789 - 1776 = 13, Bill of Rights 10 of 12 in 1791 (1791 - 1787 = 4)', 1789 - 1776 === 13 && 1791 - 1787 === 4, `${1789 - 1776}/${1791 - 1787}`)
check('E14 quiz key is [1,2,0,3,2]', JSON.stringify([1, 2, 0, 3, 2]) === JSON.stringify([1, 2, 0, 3, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh601?: Lesson } | null = null
  try { mod = await import('./part-wh601'); pcheck('P01 part file loads and exports lessonWh601', !!mod?.lessonWh601, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh601', false, String(e)) }
  const lesson = mod?.lessonWh601; if (!lesson) return

  // collect helpers
  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [1,2,0,3,2]', JSON.stringify(keys) === JSON.stringify([1, 2, 0, 3, 2]), JSON.stringify(keys))
    const tokens = ['Locke', 'Montesquieu', 'Rousseau', 'Encyclopédie', 'Sapere aude']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ answer containment, solution figures)
  const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P03a exercises block exists', !!ex, '')
  if (ex) {
    const levels = ex.sets.map((s) => s.level)
    pcheck('P03b sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), levels.join(','))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P03c exactly 15 questions', total === 15, `${total}`)
    const dist = Object.fromEntries(levels.map((l, i) => [l, i === 0 ? 3 : i === 1 ? 3 : i === 2 ? 3 : 2]))
    const counts: Record<string, number> = {}
    for (const s of ex.sets) counts[s.level] = s.questions.length
    pcheck('P03d distribution is 3/3/3/2/2/2', counts['L1'] === 3 && counts['L2'] === 3 && counts['L3'] === 3 && counts['L4'] === 2 && counts['L5'] === 2 && counts['L6'] === 2, JSON.stringify(counts) + ' target ' + JSON.stringify(dist))
    pcheck('P03e every solution is array >= 3 non-empty lines', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.filter((l) => l.trim().length > 0).length >= 3)), '')
    pcheck('P03f every answer non-empty', ex.sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.trim().length > 0)), '')
    const bad: string[] = []
    for (const s of ex.sets) for (const q of s.questions) {
      const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
      const toks = ((q.answer ?? '').match(/\d+/g) ?? []).filter((t) => t.length >= 2)
      for (const t of toks) if (!sol.includes(t)) bad.push(`${t} not in solution of: ${q.q.slice(0, 40)}`)
    }
    pcheck('P03g answer containment (answer digits appear in the solution text)', bad.length === 0, bad.slice(0, 3).join(' | '))
    const exFigs = ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => ({ ...f, sol: (Array.isArray(q.solution) ? q.solution.join(' ') : q.solution) + ' ' + (q.answer ?? '') }))))
    pcheck('P03h solution figures >= 3', exFigs.length >= 3, `${exFigs.length}`)
    const capTokens = ['28-volume stack bar', 'gaps-between ladder', '25,000-sets bar']
    for (const t of capTokens) {
      const hit = exFigs.find((f) => f.caption.toLowerCase().includes(t))
      pcheck(`P03i a solution figure names the '${t}'`, !!hit, hit ? hit.caption.slice(0, 50) : 'missing')
      pcheck(`P03j the '${t}' figure is referenced by its solution text`, !!hit && hit.sol.toLowerCase().includes(t), '')
    }
  }

  // P04 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P04a terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')
  if (terms) {
    const joined = terms.items.map((t) => t.term).join(' | ').toLowerCase()
    for (const t of ['the republic of letters', 'natural rights', 'the separation of powers', 'the general will', 'sapere aude', 'the encyclopédie', 'salon', 'toleration']) pcheck(`P04b terms include '${t}'`, joined.includes(t), '')
  }

  // P05 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P05a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' | ').toLowerCase()
  pcheck('P05b formula names include the hand-off span', names.includes('hand-off span'), '')
  pcheck('P05c formula names include the gaps-between ladder', names.includes('gaps-between ladder'), '')
  pcheck('P05d formula names include Locke to the Declaration', names.includes('locke to the declaration'), '')
  pcheck('P05e formula names include the Encyclopédie ledger', names.includes('encyclopédie ledger'), '')
  pcheck('P05f one more card beyond the four pinned names', formulas.length >= 5, `${formulas.length}`)

  // P06 words
  const wc = countLessonWords(lesson)
  pcheck('P06 countLessonWords >= 6500', wc >= 6500, `${wc}`)

  // P07 body figures
  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P07 body figure blocks >= 6', figBlocks.length >= 6, `${figBlocks.length}`)

  // P08 SVG laws
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : [])]
  pcheck('P08a svg count >= 6', svgs.length >= 6, `${svgs.length}`)
  pcheck('P08b every svg root has role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const s of svgs) for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(m[1])
  pcheck('P08c no $ in svg text', texts.every((t) => !t.includes('$')), texts.find((t) => t.includes('$')) ?? '')
  pcheck('P08d no backslash in svg text', texts.every((t) => !t.includes('\\')), '')
  pcheck('P08e no hyphen-minus directly before digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t)) ?? '')
  const palette = ['#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5']
  const hexes = new Set<string>()
  for (const s of svgs) for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b/g)) hexes.add(m[0].toLowerCase())
  const offPalette = [...hexes].filter((h) => !palette.includes(h))
  pcheck('P08f only the 14 palette hexes appear in svgs', offPalette.length === 0, offPalette.join(','))
  const strokes: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  pcheck('P08g all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  pcheck('P08h font sizes within 11-14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)

  // P09 caption law
  const caps = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])]
  pcheck('P09 no caption begins "Figure N."', caps.every((c) => !/^figure\s*\d/i.test(c)), caps.find((c) => /^figure\s*\d/i.test(c)) ?? '')

  // P10 identity
  pcheck('P10a prerequisites are exactly the ch.5 silver-economy lesson', JSON.stringify(lesson.prerequisites) === JSON.stringify(['wh-first-global-silver-economy']), JSON.stringify(lesson.prerequisites ?? []))
  pcheck('P10b sources are exactly the enlightenment trio', JSON.stringify(lesson.sources) === JSON.stringify(['wh-web-enlightenment', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources ?? []))
  pcheck('P10c id, number and title are exact', lesson.id === 'wh-enlightenment-and-its-ideas' && lesson.number === '6.1' && lesson.title === 'The Enlightenment and Its Ideas', `${lesson.id}/${lesson.number}/${lesson.title}`)

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson’s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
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
const e = report('wh601-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh601-pins', pins)
const fail = e.fail + p.fail
console.log(`wh601 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
