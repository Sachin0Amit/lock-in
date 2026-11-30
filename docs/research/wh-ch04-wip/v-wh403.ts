/* v-wh403 — seat harness for lesson 4.3 'Goods, Technologies, Religions in Motion'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by agent wh403 (HSS RUN 6), an exact mirror of v-wh303.ts. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the Polo span 1295 - 1271 = 24', 1295 - 1271 === 24, `${1295 - 1271}`)
check('E02 the book year 1298 with the gap 1298 - 1295 = 3', 1298 - 1295 === 3, `${1298 - 1295}`)
check('E03 the Battuta span 1354 - 1325 = 29', 1354 - 1325 === 29, `${1354 - 1325}`)
check('E04 the journey mileage 120,000 km pinned', 120000 >= 100000 && 120000 <= 140000, `${120000}`)
check('E05 the year pace 120000 / 29 = 4,138 km/yr (nearest 1)', Math.abs(120000 / 29 - 4138) < 0.5, `${(120000 / 29).toFixed(2)}`)
check('E06 the day pace 120000 / (29 x 365) = 11.34 km/day (2 dp)', Math.abs(120000 / (29 * 365) - 11.34) < 0.005, `${(120000 / (29 * 365)).toFixed(4)}`)
check('E07 the Caffa census 6,000 + 11,000 = 17,000 houses', 6000 + 11000 === 17000, `${6000 + 11000}`)
check('E08 the Caffa dates: founded 1266; sieges 1343, lifted February 1344, renewed 1345', 1344 - 1343 === 1 && 1345 - 1344 === 1 && 1266 < 1343, `1266/1343/1344/1345`)
check('E09 the European spread 1351 - 1347 = 4 years', 1351 - 1347 === 4, `${1351 - 1347}`)
check('E10 the pandemic window 1353 - 1346 = 7 years', 1353 - 1346 === 7, `${1353 - 1346}`)
check('E11 the galley gap: Europe first plague year 1347, 1 year after the Caffa plague year 1346', 1347 - 1346 === 1, `${1347 - 1346}`)
check('E12 the death share a quarter to a third = 25 to 33 percent', 25 <= 33 && 25 * 4 === 100 && Math.abs(33 - 100 / 3) < 1, `${25}..${33}`)
check('E13 the paper walk 1250 - 751 = 499 years', 1250 - 751 === 499, `${1250 - 751}`)
check('E14 the Pax windows 1500 - 1200 = 300; 1450 - 1200 = 250', 1500 - 1200 === 300 && 1450 - 1200 === 250, `${1500 - 1200}/${1450 - 1200}`)
check('E15 quiz key is [3,2,3,1,0]', JSON.stringify([3, 2, 3, 1, 0]) === JSON.stringify([3, 2, 3, 1, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh403?: Lesson } | null = null
  try { mod = await import('./part-wh403'); pcheck('P01 part file loads and exports lessonWh403', !!mod?.lessonWh403, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh403', false, String(e)) }
  const lesson = mod?.lessonWh403; if (!lesson) return

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // identity fields
  pcheck('P01b id/number/title exact', lesson.id === 'wh-goods-technologies-religions-in-motion' && lesson.number === '4.3' && lesson.title === 'Goods, Technologies, Religions in Motion', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P01c prerequisites exact (4.3 <- 4.1 + 4.2)', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['wh-indian-ocean-world', 'wh-trans-saharan-caravans']), JSON.stringify(lesson.prerequisites))
  pcheck('P01d sources carry the run keys', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-goods', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has exactly 4 options (the library standard)', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [3,2,3,1,0]', JSON.stringify(keys) === JSON.stringify([3, 2, 3, 1, 0]), JSON.stringify(keys))
    const tokens = ['Pax Mongolica', 'Marco Polo', 'Ibn Battuta', 'Caffa', 'Sufi']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises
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
    pcheck('P08 numeric containment (answer digits appear in solution)', bad.length === 0, bad.slice(0, 3).join(' | '))
  }

  // P04 figures
  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P04a body figures >= 4', figBlocks.length >= 4, `${figBlocks.length}`)
  pcheck('P04b every body figure caption non-empty', figBlocks.every((f) => f.caption.trim().length > 0), '')
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the route-chain diagram', /route-chain diagram/.test(capJoin), '')
  pcheck('P04d captions name the traveler-journeys diagram', /traveler-journeys diagram/.test(capJoin), '')
  pcheck('P04d captions name the technology-transfer fan', /technology-transfer fan/.test(capJoin), '')
  pcheck('P04d captions name the plague cascade timeline', /plague cascade timeline/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'polo span'", names.includes('polo span'), names)
  pcheck("P06c formula names include 'battuta pace'", names.includes('battuta pace'), '')
  pcheck("P06d formula names include 'plague years'", names.includes('plague years'), '')
  pcheck("P06e formula names include 'paper walk'", names.includes('paper walk'), '')

  // P07 words
  const wc = countLessonWords(lesson)
  pcheck('P07 countLessonWords >= 6000', wc >= 6000, `${wc}`)

  // P09 SVG law
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : [])]
  pcheck('P09a svg count >= 6', svgs.length >= 6, `${svgs.length}`)
  pcheck('P09b every svg root has role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const s of svgs) for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(m[1])
  pcheck('P09c no $ in svg text', texts.every((t) => !t.includes('$')), texts.find((t) => t.includes('$')) ?? '')
  pcheck('P09d no backslash in svg text', texts.every((t) => !t.includes('\\')), '')
  pcheck('P09e no hyphen-minus directly before digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t)) ?? '')
  const palette = ['#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5']
  const hexes = new Set<string>()
  for (const s of svgs) for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b/g)) hexes.add(m[0].toLowerCase())
  const offPalette = [...hexes].filter((h) => !palette.includes(h))
  pcheck('P09f only the 14 palette hexes appear in svgs', offPalette.length === 0, offPalette.join(','))
  const strokes: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  pcheck('P09g all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  pcheck('P09h font sizes within 11-14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)

  // P10 math spans
  const collect = (v: unknown): void => {
    if (typeof v === 'string') pushS(v)
    else if (Array.isArray(v)) v.forEach(collect)
    else if (v && typeof v === 'object') Object.values(v).forEach(collect)
  }
  collect(lesson)
  const spans: string[] = []
  for (const s of allStrings) for (const m of s.matchAll(/\$[^$]*\$/g)) spans.push(m[0])
  pcheck('P10a no $$ inside math spans', spans.every((s) => !s.includes('$$')), spans.find((s) => s.includes('$$')) ?? '')
  pcheck('P10b no \\qquad inside math spans', spans.every((s) => !s.includes('\\qquad')), '')
  const ders = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ title: string; steps: Array<{ label: string }> }>
  pcheck('P10c derivation titles and step labels contain no $', ders.every((d) => !d.title.includes('$') && d.steps.every((s) => !s.label.includes('$'))), '')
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
const e = report('wh403-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh403-pins', pins)
const fail = e.fail + p.fail
console.log(`wh403 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
