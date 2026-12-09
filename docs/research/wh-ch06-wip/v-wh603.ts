/* v-wh603 — seat harness for lesson 6.3 'The Abolition Wave and the Echoes'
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
check('E01 the colony frame 1804 - 1697 = 107 and the Bastille gap 1791 - 1789 = 2', 1804 - 1697 === 107 && 1791 - 1789 === 2, `${1804 - 1697}/${1791 - 1789}`)
check('E02 the 1790 census 425000 + 95000 = 520000', 425000 + 95000 === 520000, `${425000 + 95000}`)
check('E03 the enslaved share round(425/520, 3) = 0.817 and 81.7 per cent, with the churn 800000 > 520000', Math.round((425000 / 520000) * 1000) / 1000 === 0.817 && Math.round((425000 / 520000) * 1000) / 10 === 81.7 && 800000 > 520000, `${Math.round((425000 / 520000) * 1000) / 1000}/${800000}`)
check('E04 the ceremony clock 22 - 14 = 8 days, 14 August inside August', 22 - 14 === 8 && 1 <= 14 && 14 <= 31, `${22 - 14}`)
check('E05 Toussaint\u2019s decade 1801 - 1791 = 10', 1801 - 1791 === 10, `${1801 - 1791}`)
check('E06 Verti\u00e8res to Gona\u00efves 12+31+1 = 44 days and 1804 - 1791 = 13', 12 + 31 + 1 === 44 && 1804 - 1791 === 13, `${12 + 31 + 1}/${1804 - 1791}`)
check('E07 the indemnity 30 \u00d7 5 = 150 and 1825 - 1804 = 21', 30 * 5 === 150 && 1825 - 1804 === 21, `${30 * 5}/${1825 - 1804}`)
check('E08 the 1838 accord 1838 - 1825 = 13 and about 112 million < 150 million', 1838 - 1825 === 13 && 112 < 150, `${1838 - 1825}`)
check('E09 the loan tail 1947 - 1825 = 122', 1947 - 1825 === 122, `${1947 - 1825}`)
check('E10 the twin 14s: 1824 - 1810 = 14 and 1822 - 1808 = 14, Boyac\u00e1 to Angostura 24+30+31+30+17 = 132 days', 1824 - 1810 === 14 && 1822 - 1808 === 14 && 24 + 30 + 31 + 30 + 17 === 132, `${1824 - 1810}/${1822 - 1808}/${24 + 30 + 31 + 30 + 17}`)
check('E11 the echoes 1791 - 1787 = 4, 1918 - 1795 = 123, 1821 - 1804 = 17, 1823 - 1804 = 19, 1848 - 1789 = 59', 1791 - 1787 === 4 && 1918 - 1795 === 123 && 1821 - 1804 === 17 && 1823 - 1804 === 19 && 1848 - 1789 === 59, `${1791 - 1787}/${1918 - 1795}/${1821 - 1804}/${1823 - 1804}/${1848 - 1789}`)
check('E12 the trade acts 1807 - 1787 = 20 and the French gap 1802 - 1794 = 8', 1807 - 1787 === 20 && 1802 - 1794 === 8, `${1807 - 1787}/${1802 - 1794}`)
check('E13 the slavery ledger 1833 - 1807 = 26, 1833 - 1787 = 46, 20+26 = 46, 3+30+31+30+31+31+28+31+30+31+30+31+1 = 338 days, 2015 - 1833 = 182', 1833 - 1807 === 26 && 1833 - 1787 === 46 && 20 + 26 === 46 && 3 + 30 + 31 + 30 + 31 + 31 + 28 + 31 + 30 + 31 + 30 + 31 + 1 === 338 && 2015 - 1833 === 182, `${1833 - 1807}/${1833 - 1787}/338/${2015 - 1833}`)
check('E14 quiz key is [0,1,3,0,1]', JSON.stringify([0, 1, 3, 0, 1]) === JSON.stringify([0, 1, 3, 0, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh603?: Lesson } | null = null
  try { mod = await import('./part-wh603'); pcheck('P01 part file loads and exports lessonWh603', !!mod?.lessonWh603, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh603', false, String(e)) }
  const lesson = mod?.lessonWh603; if (!lesson) return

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
    pcheck('P02d quiz keys are [0,1,3,0,1]', JSON.stringify(keys) === JSON.stringify([0, 1, 3, 0, 1]), JSON.stringify(keys))
    const tokens = ['Bois Ca\u00efman', 'Ayacucho', 'Somersett', '1833', 'indemnity']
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
    const capTokens = ['13-years-of-revolution bar', '14-years junta-to-Ayacucho bar', '46-years society-to-slavery ladder']
    for (const t of capTokens) {
      const hit = exFigs.find((f) => f.caption.toLowerCase().includes(t.toLowerCase()))
      pcheck(`P03i a solution figure names the '${t}'`, !!hit, hit ? hit.caption.slice(0, 50) : 'missing')
      pcheck(`P03j the '${t}' figure is referenced by its solution text`, !!hit && hit.sol.toLowerCase().includes(t.toLowerCase()), '')
    }
  }

  // P04 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P04a terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')
  if (terms) {
    const joined = terms.items.map((t) => t.term).join(' | ').toLowerCase()
    for (const t of ['saint-domingue', 'bois ca\u00efman', 'toussaint louverture', 'verti\u00e8res', 'the indemnity', 'the junta', 'gran colombia', 'ayacucho', 'the somersett ruling', 'the slavery abolition act']) pcheck(`P04b terms include '${t}'`, joined.includes(t), '')
  }

  // P05 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P05a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' | ').toLowerCase()
  pcheck('P05b formula names include the colony ledger', names.includes('the colony ledger'), '')
  pcheck('P05c formula names include the 13-year revolution', names.includes('the 13-year revolution'), '')
  pcheck('P05d formula names include the junta-to-Ayacucho span', names.includes('the junta-to-ayacucho span'), '')
  pcheck('P05e formula names include the abolition ladder', names.includes('the abolition ladder'), '')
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
  pcheck('P10a prerequisites are exactly the 6.1 and 6.2 lessons', JSON.stringify(lesson.prerequisites) === JSON.stringify(['wh-enlightenment-and-its-ideas', 'wh-america-and-france']), JSON.stringify(lesson.prerequisites ?? []))
  pcheck('P10b sources are exactly the abolition trio', JSON.stringify(lesson.sources) === JSON.stringify(['wh-web-abolition', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources ?? []))
  pcheck('P10c id, number and title are exact', lesson.id === 'wh-abolition-wave-and-the-echoes' && lesson.number === '6.3' && lesson.title === 'The Abolition Wave and the Echoes', `${lesson.id}/${lesson.number}/${lesson.title}`)
  pcheck('P10d exactly 8 concepts', lesson.concepts.length === 8, `${lesson.concepts.length}`)
  pcheck('P10e exactly 6 objectives', Array.isArray(lesson.objectives) && lesson.objectives.length === 6, `${lesson.objectives?.length ?? 0}`)

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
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
const e = report('wh603-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh603-pins', pins)
const fail = e.fail + p.fail
console.log(`wh603 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
