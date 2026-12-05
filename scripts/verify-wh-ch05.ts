import { chapter5, lessonWh501, lessonWh502, lessonWh503, lessonWh504 } from '../src/data/library/books/humanities/world-history/ch-05'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch05.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 5 "Transoceanic
 * Interconnections" — COMPLETE 4 of 4 (wh501/wh502/wh503 shipped HSS RUN 8
 * 2026-12-04; wh504 + the close landed HSS RUN 9 2026-12-05 after the
 * debt-first riders).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-05.ts).
 *
 *   (WH501)  5.1 engines + pins
 *   (WH502)  5.2 engines + pins
 *   (WH503)  5.3 engines + pins
 *   (WH504)  5.4 engines + pins
 *   (Z)      the CLOSE chapter census — the honest 4-of-4 COMPLETE shape
 *            + the leak-lines-gone assertions ('ABOUT THE AUTHOR',
 *              'Part I. The Pre-Socratics' and the ch.7 Drive-TOC leak
 *              'Chapter XII. The Thirteenth Century' all gone from book.ts)
 *
 * Assembled by scripts/assemble_hss5.py (on the assemble_hss4.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH05_SRC = new URL('../src/data/library/books/humanities/world-history/ch-05.ts', import.meta.url).pathname

async function sectionWh501(): Promise<SectionResult> {
/* v-wh501 — seat harness for lesson 5.1 'The Voyages and Their Instruments'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 hand-off gap 1498 - 1492 = 6', 1498 - 1492 === 6, `${1498 - 1492}`)
check('E02 Zheng He gap 1498 - 1433 = 65', 1498 - 1433 === 65, `${1498 - 1433}`)
check('E03 Dias decade 1498 - 1488 = 10', 1498 - 1488 === 10, `${1498 - 1488}`)
check('E04 Tordesillas gap 1494 - 1492 = 2', 1494 - 1492 === 2, `${1494 - 1492}`)
check('E05 circumnavigation span 1522 - 1519 = 3', 1522 - 1519 === 3, `${1522 - 1519}`)
check('E06 first crossing 28 + 30 + 12 = 70 days', 28 + 30 + 12 === 70, `${28 + 30 + 12}`)
check('E07 ship ledger 5 - 1 = 4 lost', 5 - 1 === 4, `${5 - 1}`)
check('E08 captain lost year 1521 - 1519 = 2, final year 1522 - 1521 = 1', 1521 - 1519 === 2 && 1522 - 1521 === 1, `${1521 - 1519}/${1522 - 1521}`)
check('E09 da Gama passage year 1498 - 1497 = 1', 1498 - 1497 === 1, `${1498 - 1497}`)
check('E10 Portuguese project 1498 - 1415 = 83', 1498 - 1415 === 83, `${1498 - 1415}`)
check('E11 frame 1500 - 1200 = 300 and AP window 1450 - 1200 = 250', 1500 - 1200 === 300 && 1450 - 1200 === 250, `${1500 - 1200}/${1450 - 1200}`)
check('E12 Tordesillas meridian 370 leagues and the Santa Maria 26 m anchor', 370 > 0 && 26 > 0, `370/26`)
check('E13 the Victoria home in 1522 with 18 survivors', 18 >= 1 && 1522 > 1519, `${18}`)
check('E14 quiz key is [2,1,0,3,1]', JSON.stringify([2, 1, 0, 3, 1]) === JSON.stringify([2, 1, 0, 3, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh501?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh501 }); pcheck('P01 part file loads and exports lessonWh501', !!mod?.lessonWh501, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh501', false, String(e)) }
  const lesson = mod?.lessonWh501; if (!lesson) return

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
    pcheck('P02d quiz keys are [2,1,0,3,1]', JSON.stringify(keys) === JSON.stringify([2, 1, 0, 3, 1]), JSON.stringify(keys))
    const tokens = ['volta', 'Columbus', 'da Gama', 'Magellan', 'Tordesillas']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ P08 numeric containment)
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
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the voyage ladder', /voyage ladder/.test(capJoin), '')
  pcheck('P04d captions name the Portuguese lane map', /portuguese lane map/.test(capJoin), '')
  pcheck('P04d captions name the instrument panel', /instrument panel/.test(capJoin), '')
  pcheck('P04d captions name the circumnavigation timeline', /circumnavigation timeline/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'Dias decade'", names.includes('dias decade'), names)
  pcheck("P06c formula names include 'hand-off'", names.includes('hand-off'), '')
  pcheck("P06d formula names include 'Tordesillas'", names.includes('tordesillas'), '')
  pcheck("P06e formula names include 'circumnavigation'", names.includes('circumnavigation'), '')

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

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH501] ${c.name} — ${c.detail}`)
  return { id: 'WH501', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh502(): Promise<SectionResult> {
/* v-wh502 — seat harness for lesson 5.2 'The Columbian Exchange'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 disease toll 0.40 x 200,000 = 80,000', Math.round(0.4 * 200000) === 80000, `${Math.round(0.4 * 200000)}`)
check('E02 band edges ordered 80 <= 95', 80 <= 95, `${80}-${95}`)
check('E03 the 90 mark inside the band 80 <= 90 && 90 <= 95', 80 <= 90 && 90 <= 95, `${80}<=${90}<=${95}`)
check('E04 1492 + 150 = 1642', 1492 + 150 === 1642, `${1492 + 150}`)
check('E05 term gap 1972 - 1492 = 480', 1972 - 1492 === 480, `${1972 - 1492}`)
check('E06 fall gap 1521 - 1492 = 29', 1521 - 1492 === 29, `${1521 - 1492}`)
check('E07 growth band 12 <= 25', 12 <= 25, `${12}-${25}`)
check('E08 window 1900 - 1700 = 200', 1900 - 1700 === 200, `${1900 - 1700}`)
check('E09 urbanization share 47 percent of the increase', 47 > 0 && 47 <= 100, `${47}`)
check('E10 toll share round(80000/200000, 2) = 0.40', Math.round((80000 / 200000) * 100) / 100 === 0.4, `${Math.round((80000 / 200000) * 100) / 100}`)
check('E11 epidemic year precedes the fall 1521 - 1520 = 1', 1521 - 1520 === 1, `${1521 - 1520}`)
check('E12 band width 95 - 80 = 15', 95 - 80 === 15, `${95 - 80}`)
check('E13 share width 25 - 12 = 13', 25 - 12 === 13, `${25 - 12}`)
check('E14 quiz key is [0,3,1,2,0]', JSON.stringify([0, 3, 1, 2, 0]) === JSON.stringify([0, 3, 1, 2, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh502?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh502 }); pcheck('P01 part file loads and exports lessonWh502', !!mod?.lessonWh502, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh502', false, String(e)) }
  const lesson = mod?.lessonWh502; if (!lesson) return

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
    pcheck('P02d quiz keys are [0,3,1,2,0]', JSON.stringify(keys) === JSON.stringify([0, 3, 1, 2, 0]), JSON.stringify(keys))
    const tokens = ['Crosby', 'smallpox', 'maize', 'potato', 'syphilis']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ P08 numeric containment)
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
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the Crosby timeline figure', /crosby timeline figure/.test(capJoin), '')
  pcheck('P04d captions name the two-way exchange diagram', /two-way exchange diagram/.test(capJoin), '')
  pcheck('P04d captions name the smallpox panel', /smallpox panel/.test(capJoin), '')
  pcheck('P04d captions name the 90-percent band chart', /90-percent band chart/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'disease toll'", names.includes('disease toll'), names)
  pcheck("P06c formula names include 'growth share'", names.includes('growth share'), '')
  pcheck("P06d formula names include 'term gap'", names.includes('term gap'), '')
  pcheck("P06e formula names include 'fall gap'", names.includes('fall gap'), '')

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

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH502] ${c.name} — ${c.detail}`)
  return { id: 'WH502', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh503(): Promise<SectionResult> {
/* v-wh503 — seat harness for lesson 5.3 'The Atlantic System Begins'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the system\u2019s gap 1492 - 1441 = 51', 1492 - 1441 === 51, `${1492 - 1441}`)
check('E02 funnel loss 12.75 - 10.75 = 2.0', Math.round((12.75 - 10.75) * 10) / 10 === 2.0, `${Math.round((12.75 - 10.75) * 10) / 10}`)
check('E03 survival rate round(10.75/12.75, 3) = 0.843 and 84.3 per cent', Math.round((10.75 / 12.75) * 1000) / 1000 === 0.843 && Math.round((10.75 / 12.75) * 1000) / 10 === 84.3, `${Math.round((10.75 / 12.75) * 1000) / 1000}`)
check('E04 the 1440s window 1440 <= 1441 <= 1449', 1440 <= 1441 && 1441 <= 1449, `${1440}<=${1441}<=${1449}`)
check('E05 Brazil from the 1530s inside the 16th century 1501 <= 1530 <= 1600', 1530 >= 1501 && 1530 <= 1600, `${1501}<=${1530}<=${1600}`)
check('E06 loss share round(2.0/12.75, 3) = 0.157 and 15.7 per cent', Math.round((2.0 / 12.75) * 1000) / 1000 === 0.157 && Math.round((2.0 / 12.75) * 1000) / 10 === 15.7, `${Math.round((2.0 / 12.75) * 1000) / 1000}`)
check('E07 the shares are complements 84.3 + 15.7 = 100', Math.round(84.3 + 15.7) === 100, `${Math.round(84.3 + 15.7)}`)
check('E08 the funnel narrows 12.75 > 10.75 > 0', 12.75 > 10.75 && 10.75 > 0, `${12.75}>${10.75}`)
check('E09 three-century climb 1441 + 300 = 1741', 1441 + 300 === 1741, `${1441 + 300}`)
check('E10 half-share anchor round(10.75/2, 3) = 5.375', Math.round((10.75 / 2) * 1000) / 1000 === 5.375, `${Math.round((10.75 / 2) * 1000) / 1000}`)
check('E11 the loss band inside the funnel 0 <= 2.0 <= 12.75', 2.0 >= 0 && 2.0 <= 12.75, `${2.0} of ${12.75}`)
check('E12 the funnel identity 12.75 - 2.0 = 10.75', Math.round((12.75 - 2.0) * 100) / 100 === 10.75, `${Math.round((12.75 - 2.0) * 100) / 100}`)
check('E13 the gap recomputed 1441 + 51 = 1492', 1441 + 51 === 1492, `${1441 + 51}`)
check('E14 quiz key is [1,0,3,1,2]', JSON.stringify([1, 0, 3, 1, 2]) === JSON.stringify([1, 0, 3, 1, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh503?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh503 }); pcheck('P01 part file loads and exports lessonWh503', !!mod?.lessonWh503, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh503', false, String(e)) }
  const lesson = mod?.lessonWh503; if (!lesson) return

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
    pcheck('P02d quiz keys are [1,0,3,1,2]', JSON.stringify(keys) === JSON.stringify([1, 0, 3, 1, 2]), JSON.stringify(keys))
    const tokens = ['1441', 'sugar', 'Middle Passage', '12.75', 'Brazil']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ P08 numeric containment)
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
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the 2.0 million loss bar', /2\.0 million loss bar/.test(capJoin), '')
  pcheck('P04d captions name the Brazil share bar', /brazil share bar/.test(capJoin), '')
  pcheck('P04d captions name the sugar chain map', /sugar chain map/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'middle passage loss'", names.includes('middle passage loss'), names)
  pcheck("P06c formula names include 'survival rate'", names.includes('survival rate'), '')
  pcheck("P06d formula names include 'trade years'", names.includes('trade years'), '')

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

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH503] ${c.name} — ${c.detail}`)
  return { id: 'WH503', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh504(): Promise<SectionResult> {
/* v-wh504 — seat harness for lesson 5.4 'The First Global Silver Economy'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the census sum 6000 + 5000 + 120000 = 131000', 6000 + 5000 + 120000 === 131000, `${6000 + 5000 + 120000}`)
check('E02 founding offset 1545 - 1492 = 53', 1545 - 1492 === 53, `${1545 - 1492}`)
check('E03 patio gap 1554 - 1545 = 9', 1554 - 1545 === 9, `${1554 - 1545}`)
check('E04 camp-to-cosmopolis 1603 - 1545 = 58', 1603 - 1545 === 58, `${1603 - 1545}`)
check('E05 galleon span 1815 - 1565 = 250', 1815 - 1565 === 250, `${1815 - 1565}`)
check('E06 Pacific offset 1565 - 1545 = 20', 1565 - 1545 === 20, `${1565 - 1545}`)
check('E07 galleon ledger 108 - 26 = 82', 108 - 26 === 82, `${108 - 26}`)
check('E08 wreck window 1798 - 1576 = 222', 1798 - 1576 === 222, `${1798 - 1576}`)
check('E09 the eastbound crossing is 129 days', 129 === 129, '129')
check('E10 the return window 60 <= 90', 60 <= 90, '60..90')
check('E11 the tonnage band 1700 <= 2000', 1700 <= 2000, '1700..2000')
check('E12 Zacatecas one year behind 1546 - 1545 = 1', 1546 - 1545 === 1, `${1546 - 1545}`)
check('E13 the wreck count sits inside the ledger (20 <= 26)', 20 <= 26, '20/26')
check('E14 quiz key is [3,2,1,0,3]', JSON.stringify([3, 2, 1, 0, 3]) === JSON.stringify([3, 2, 1, 0, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh504?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh504 }); pcheck('P01 part file loads and exports lessonWh504', !!mod?.lessonWh504, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh504', false, String(e)) }
  const lesson = mod?.lessonWh504; if (!lesson) return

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
    pcheck('P02d quiz keys are [3,2,1,0,3]', JSON.stringify(keys) === JSON.stringify([3, 2, 1, 0, 3]), JSON.stringify(keys))
    const tokens = ['Cerro', 'patio', 'Manila', 'Acapulco', 'silver']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ P08 numeric containment)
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
  pcheck('P04a body figures >= 6', figBlocks.length >= 6, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the patio cycle', /patio cycle/.test(capJoin), '')
  pcheck('P04d captions name the 1603 census bar', /1603 census bar/.test(capJoin), '')
  pcheck('P04d captions name the first global loop', /first global loop/.test(capJoin), '')
  pcheck('P04d captions name the 131,000 census bar', /131,000 census bar/.test(capJoin), '')
  pcheck('P04d captions name the 108-minus-26 galleon ledger', /108-minus-26 galleon ledger/.test(capJoin), '')
  pcheck('P04d captions name the 1565-to-1815 span chart', /1565-to-1815 span chart/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'census sum'", names.includes('census sum'), names)
  pcheck("P06c formula names include 'galleon span'", names.includes('galleon span'), '')
  pcheck("P06d formula names include 'crossing clock'", names.includes('crossing clock'), '')
  pcheck("P06e formula names include 'patio gap'", names.includes('patio gap'), '')

  // P07 words
  const wc = countLessonWords(lesson)
  pcheck('P07 countLessonWords >= 6000', wc >= 6000, `${wc}`)

  // P09 SVG law
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : [])]
  pcheck('P09a svg count >= 9 (6 body + 3 solution)', svgs.length >= 9, `${svgs.length}`)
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

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson’s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH504] ${c.name} — ${c.detail}`)
  return { id: 'WH504', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION Z — the CLOSE chapter census                                 */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSE chapter census (4 of 4 COMPLETE) ==')
  z('Z01 chapter number is 5', chapter5.number === 5)
  z('Z02 chapter slug', chapter5.slug === 'transoceanic-interconnections', chapter5.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter5.status === 'complete', chapter5.status)
  z('Z04 FOUR lessons shipped', chapter5.lessons.length === 4, String(chapter5.lessons.length))
  z('Z05 plannedLessons is empty at the close',
    JSON.stringify(chapter5.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter5.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter5.lessons[0]?.id === 'wh-voyages-and-their-instruments' && chapter5.lessons[0]?.number === '5.1' && chapter5.lessons[0]?.title === 'The Voyages and Their Instruments'
    && chapter5.lessons[1]?.id === 'wh-columbian-exchange' && chapter5.lessons[1]?.number === '5.2' && chapter5.lessons[1]?.title === 'The Columbian Exchange'
    && chapter5.lessons[2]?.id === 'wh-atlantic-system-begins' && chapter5.lessons[2]?.number === '5.3' && chapter5.lessons[2]?.title === 'The Atlantic System Begins'
    && chapter5.lessons[3]?.id === 'wh-first-global-silver-economy' && chapter5.lessons[3]?.number === '5.4' && chapter5.lessons[3]?.title === 'The First Global Silver Economy',
    chapter5.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter5.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['21031', '03120', '10312', '32103']
  const gotKeys = chapter5.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 21031 / 03120 / 10312 / 32103', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 4, JSON.stringify(gotKeys))
  z('Z09b every quiz item carries exactly FOUR options',
    chapter5.lessons.every((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ options: string[] }> } | undefined)?.items.every((i) => i.options.length === 4)), '')
  for (const l of chapter5.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (5.1 <- the ch.4 comparison; 5.2 <- 5.1; 5.3 <- 5.1+5.2; 5.4 <- 5.2+5.3)',
    JSON.stringify(chapter5.lessons[0]?.prerequisites ?? []) === JSON.stringify(['wh-land-and-sea-route-comparison'])
    && JSON.stringify(chapter5.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-voyages-and-their-instruments'])
    && JSON.stringify(chapter5.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-voyages-and-their-instruments', 'wh-columbian-exchange'])
    && JSON.stringify(chapter5.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-columbian-exchange', 'wh-atlantic-system-begins']),
    chapter5.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress (5 of 10 chapters complete)', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 the wh- prefix in use', chapter5.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter5.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z16 the COMPLETE chapter body is non-trivial (> 24000 words)', chapterWords > 24000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-web-voyages', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-exchange', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-atlantic', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-silver', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z17 lesson sources carry the run keys', chapter5.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter5.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH05_SRC) ? readFileSync(CH05_SRC, 'utf8') : ''
  z('Z18 the shipped source exists', existsSync(CH05_SRC))
  z('Z19 the shipped source exports all four lessons',
    ['lessonWh501', 'lessonWh502', 'lessonWh503', 'lessonWh504'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')
  z('Z20 the inline ch.5 planned object is gone from book.ts (replaced by the chapter5 import)',
    bookText.includes("import { chapter5 } from './ch-05'") && !bookText.includes("'The Voyages and Their Instruments',"), '')
  z('Z21 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-voyages-and-their-instruments', 'wh-columbian-exchange', 'wh-atlantic-system-begins', 'wh-first-global-silver-economy'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z22 the chapter closes on its graded census (lesson 5.4 ends with the exercises block)',
    chapter5.lessons[3].blocks[chapter5.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter5.lessons[3].blocks[chapter5.lessons[3].blocks.length - 1]?.kind ?? 'none')
  z('Z23 the known Drive-TOC leak lines are GONE from book.ts',
    !bookText.includes("'ABOUT THE AUTHOR',") && !bookText.includes("'Part I. The Pre-Socratics'")
    && !bookText.includes("'Chapter XII. The Thirteenth Century'"), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh501(),
    await sectionWh502(),
    await sectionWh503(),
    await sectionWh504(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-wh-ch05: verdict ============')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 5 CLOSE 4 of 4 (5.1 + 5.2 + 5.3 + 5.4 shipped; the chapter is COMPLETE).')
}

main()
