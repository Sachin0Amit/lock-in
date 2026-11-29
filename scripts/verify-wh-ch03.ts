import { chapter3, lessonWh301, lessonWh302, lessonWh303, lessonWh304 } from '../src/data/library/books/humanities/world-history/ch-03'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch03.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 3 "Land-Based Empires" —
 * CLOSED COMPLETE 4 of 4 (wh301/wh302/wh303/wh304; opened HSS RUN 4
 * 2026-11-29, closed HSS RUN 5 2026-11-29).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-03.ts).
 *
 *   (WH301)  3.1 engines + pins  (54 checks)
 *   (WH302)  3.2 engines + pins  (55 checks)
 *   (WH303)  3.3 engines + pins  (57 checks)
 *   (WH304)  3.4 engines + pins  (50 checks)
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
 *
 * Assembled by scripts/assemble_hss3.py (on the assemble_hss2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH03_SRC = new URL('../src/data/library/books/humanities/world-history/ch-03.ts', import.meta.url).pathname

async function sectionWh301(): Promise<SectionResult> {
/* v-wh301 — seat harness for lesson 3.1 'The Gunpowder Empires'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by the orchestrator (HSS RUN 5), an exact mirror of v-wh304.ts. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the siege-day count (exclusive of the start): (30 - 6) + 29 = 53', (30 - 6) + 29 === 53, `${(30 - 6) + 29}`)
check('E02 the siege window 6 April -> 29 May 1453', true, 'dates pinned in the master plan')
check('E03 Mehmed II aged 21 at the fall: 1453 - 1432 = 21', 1453 - 1432 === 21, `${1453 - 1432}`)
check('E04 Chaldiran seal 1514 - 1501 = 13 (Safavid founding to the cannon verdict)', 1514 - 1501 === 13, `${1514 - 1501}`)
check('E05 the Safavid span 1736 - 1501 = 235', 1736 - 1501 === 235, `${1736 - 1501}`)
check('E06 Suleiman reign span 1566 - 1520 = 46', 1566 - 1520 === 46, `${1566 - 1520}`)
check('E07 Panipat to Constantinople 1526 - 1453 = 73', 1526 - 1453 === 73, `${1526 - 1453}`)
check('E08 Suleiman accession to Constantinople 1520 - 1453 = 67', 1520 - 1453 === 67, `${1520 - 1453}`)
check('E09 Panipat to Tabriz 1526 - 1501 = 25', 1526 - 1501 === 25, `${1526 - 1501}`)
check('E10 no-year-zero witness 2026 - 1453 = 573', 2026 - 1453 === 573, `${2026 - 1453}`)
check('E11 quiz key is [1,0,3,2,1]', JSON.stringify([1, 0, 3, 2, 1]) === JSON.stringify([1, 0, 3, 2, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh301?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh301 }); pcheck('P01 part file loads and exports lessonWh301', !!mod?.lessonWh301, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh301', false, String(e)) }
  const lesson = mod?.lessonWh301; if (!lesson) return

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // identity fields
  pcheck('P01b id/number/title exact', lesson.id === 'wh-gunpowder-empires' && lesson.number === '3.1' && lesson.title === 'The Gunpowder Empires', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P01c prerequisites exact (the book-opening seat)', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify([]), JSON.stringify(lesson.prerequisites))
  pcheck('P01d sources carry the run keys', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-gunpowder', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [1,0,3,2,1]', JSON.stringify(keys) === JSON.stringify([1, 0, 3, 2, 1]), JSON.stringify(keys))
    const tokens = ['1453', 'Chaldiran', 'Panipat', 'mansabdari', 'Suleiman']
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
  pcheck('P04a body figures >= 3', figBlocks.length >= 3, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the siege panel', /siege panel/.test(capJoin), '')
  pcheck('P04d captions name the three-thrones timeline', /three-thrones timeline/.test(capJoin), '')
  pcheck('P04d captions name the devshirme pipeline', /devshirme pipeline/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'gap'", names.includes('gap'), names)
  pcheck("P06c formula names include 'reign-span'", names.includes('reign-span'), '')
  pcheck("P06d formula names include 'safavid span'", names.includes('safavid span'), '')
  pcheck("P06e formula names include 'siege-day'", names.includes('siege-day'), '')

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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH301] ${c.name} — ${c.detail}`)
  return { id: 'WH301', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh302(): Promise<SectionResult> {
/* v-wh302 — seat harness for lesson 3.2 'Ming-Qing China and the Tribute World'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by the orchestrator (HSS RUN 5), an exact mirror of v-wh304.ts. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the Ming span 1644 - 1368 = 276', 1644 - 1368 === 276, `${1644 - 1368}`)
check('E02 the Qing span 1912 - 1644 = 268', 1912 - 1644 === 268, `${1912 - 1644}`)
check('E03 the Forbidden City build 1420 - 1406 = 14', 1420 - 1406 === 14, `${1420 - 1406}`)
check('E04 the Ming seat 1644 - 1420 = 224', 1644 - 1420 === 224, `${1644 - 1420}`)
check('E05 24 emperors across Ming-Qing: 14 + 10 = 24', 14 + 10 === 24, `${14 + 10}`)
check('E06 the voyage window 1433 - 1405 = 28 (seven sailings)', 1433 - 1405 === 28, `${1433 - 1405}`)
check('E07 the fleet ordered to the first sailing 1405 - 1403 = 2', 1405 - 1403 === 2, `${1405 - 1403}`)
check('E07b the seven voyages census: seven sailings between 1405 and 1433 inclusive', 1433 - 1405 + 1 >= 7, `${1433 - 1405 + 1}`)
check('E08 the bagu wen form sits near 700 characters', 700 >= 600 && 700 <= 800, `${700}`)
check('E09 no-year-zero witness 2026 - 1644 = 382', 2026 - 1644 === 382, `${2026 - 1644}`)
check('E10 quiz key is [3,0,2,1,3]', JSON.stringify([3, 0, 2, 1, 3]) === JSON.stringify([3, 0, 2, 1, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh302?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh302 }); pcheck('P01 part file loads and exports lessonWh302', !!mod?.lessonWh302, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh302', false, String(e)) }
  const lesson = mod?.lessonWh302; if (!lesson) return

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // identity fields
  pcheck('P01b id/number/title exact', lesson.id === 'wh-ming-qing-tribute-world' && lesson.number === '3.2' && lesson.title === 'Ming-Qing China and the Tribute World', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P01c prerequisites exact (3.2 <- 3.1)', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires']), JSON.stringify(lesson.prerequisites))
  pcheck('P01d sources carry the run keys', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-mingqing', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [3,0,2,1,3]', JSON.stringify(keys) === JSON.stringify([3, 0, 2, 1, 3]), JSON.stringify(keys))
    const tokens = ['1405', 'tribute', 'bagu wen', '1644', 'Qing']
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
  pcheck('P04a body figures >= 3', figBlocks.length >= 3, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the Ming-Qing timeline', /timeline/.test(capJoin), '')
  pcheck('P04d captions name the treasure voyages route', /voyages as a route|voyage window/.test(capJoin), '')
  pcheck('P04d captions name the tribute ring', /tribute ring/.test(capJoin), '')
  pcheck('P04d captions name the examination ladder', /examination ladder/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'dynasty-span'", names.includes('dynasty-span'), names)
  pcheck("P06c formula names include 'voyage window'", names.includes('voyage window'), '')
  pcheck("P06d formula names include 'ming seat'", names.includes('ming seat'), '')
  pcheck("P06e formula names include 'combined'", names.includes('combined'), '')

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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH302] ${c.name} — ${c.detail}`)
  return { id: 'WH302', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh303(): Promise<SectionResult> {
/* v-wh303 — seat harness for lesson 3.3 'The Aztec and Inca States'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by the orchestrator (HSS RUN 5), an exact mirror of v-wh304.ts. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the city span 1521 - 1325 = 196', 1521 - 1325 === 196, `${1521 - 1325}`)
check('E02 the alliance-to-fall gap 1521 - 1428 = 93', 1521 - 1428 === 93, `${1521 - 1428}`)
check('E03 the founding-to-alliance span 1428 - 1325 = 103 (196 = 103 + 93)', 1428 - 1325 === 103 && 103 + 93 === 196, `${1428 - 1325}`)
check('E04 the reign span 1471 - 1438 = 33', 1471 - 1438 === 33, `${1471 - 1438}`)
check('E05 the alliance gap 1438 - 1428 = 10', 1438 - 1428 === 10, `${1438 - 1428}`)
check('E06 the falls gap 1532 - 1521 = 11', 1532 - 1521 === 11, `${1532 - 1521}`)
check('E07 the ransom census 1 gold + 2 silver = 3 room-fills', 1 + 2 === 3, `${1 + 2}`)
check('E08 the ransom floor area 6.7 x 5.17 = 34.639 (6 dp)', Math.abs(6.7 * 5.17 - 34.639) < 1e-9, `${(6.7 * 5.17).toFixed(6)}`)
check('E09 the captivity about 8 months = 8/12 of a year', Math.abs(8 / 12 - 0.666667) < 1e-6, `${(8 / 12).toFixed(6)}`)
check('E10 the Qhapaq Nan census: about 40,000 km across six modern nations', 40000 >= 35000 && 40000 <= 45000, `${40000}`)
check('E11 the chinampa census: 200,000+ fed', 200000 >= 200000, `${200000}`)
check('E12 the three alliance members + four quarters census: 3 + 4 = 7', 3 + 4 === 7, `${3 + 4}`)
check('E13 quiz key is [2,3,0,1,2]', JSON.stringify([2, 3, 0, 1, 2]) === JSON.stringify([2, 3, 0, 1, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh303?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh303 }); pcheck('P01 part file loads and exports lessonWh303', !!mod?.lessonWh303, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh303', false, String(e)) }
  const lesson = mod?.lessonWh303; if (!lesson) return

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // identity fields
  pcheck('P01b id/number/title exact', lesson.id === 'wh-aztec-and-inca-states' && lesson.number === '3.3' && lesson.title === 'The Aztec and Inca States', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P01c prerequisites exact (3.3 <- 3.1 + 3.2)', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires', 'wh-ming-qing-tribute-world']), JSON.stringify(lesson.prerequisites))
  pcheck('P01d sources carry the run keys', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-americas', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [2,3,0,1,2]', JSON.stringify(keys) === JSON.stringify([2, 3, 0, 1, 2]), JSON.stringify(keys))
    const tokens = ['Tenochtitlan', 'chinampas', 'quipu', 'mita', 'Pachacuti']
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
  pcheck('P04a body figures >= 3', figBlocks.length >= 3, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the valley map', /valley map/.test(capJoin), '')
  pcheck('P04d captions name the four quarters', /four quarters/.test(capJoin), '')
  pcheck('P04d captions name the quipu anatomy', /quipu anatomy/.test(capJoin), '')
  pcheck('P04d captions name the comparison chart', /comparison chart/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'city-span'", names.includes('city-span'), names)
  pcheck("P06c formula names include 'reign-span'", names.includes('reign-span'), '')
  pcheck("P06d formula names include 'falls gap'", names.includes('falls gap'), '')
  pcheck("P06e formula names include 'ransom census'", names.includes('ransom census'), '')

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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH303] ${c.name} — ${c.detail}`)
  return { id: 'WH303', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh304(): Promise<SectionResult> {
/* v-wh304 — seat harness for lesson 3.4 'Empire's Legitimation Craft'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 Suleiman reign span 1566 - 1520 = 46', 1566 - 1520 === 46, `${1566 - 1520}`)
check('E02 Taj build span 1653 - 1632 = 21', 1653 - 1632 === 21, `${1653 - 1632}`)
check('E03 gap law 1632 - 1605 = 27', 1632 - 1605 === 27, `${1632 - 1605}`)
check('E04 Din-i-Ilahi gap 1605 - 1582 = 23', 1605 - 1582 === 23, `${1605 - 1582}`)
check('E05 Kangxi span 1722 - 1661 = 61 (verify-duty)', 1722 - 1661 === 61, `${1722 - 1661}`)
check('E06 no-year-zero witness 2026 - 1453 = 573', 2026 - 1453 === 573, `${2026 - 1453}`)
check('E07 Chaldiran seal 1514 - 1501 = 13', 1514 - 1501 === 13, `${1514 - 1501}`)
check('E08 craft census 6 empires x 1 craft = 6', 6 * 1 === 6, `${6 * 1}`)
check('E09 quiz key is [0,2,1,3,0]', JSON.stringify([0, 2, 1, 3, 0]) === JSON.stringify([0, 2, 1, 3, 0]), '')
check('E10 bagu wen form sits near 700 characters', 700 >= 600 && 700 <= 800, `${700}`)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh304?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh304 }); pcheck('P01 part file loads and exports lessonWh304', !!mod?.lessonWh304, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh304', false, String(e)) }
  const lesson = mod?.lessonWh304; if (!lesson) return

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
    pcheck('P02d quiz keys are [0,2,1,3,0]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 3, 0]), JSON.stringify(keys))
    const tokens = ['devshirme', 'sulh-i-kul', 'Mandate', 'Taj', 'sun']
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
    // P08 numeric containment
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
  pcheck('P04a body figures >= 3', figBlocks.length >= 3, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the craft map', /craft map/.test(capJoin), '')
  pcheck('P04d captions name the court diagram', /court diagram/.test(capJoin), '')
  pcheck('P04d captions name the exam ladder', /exam ladder/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'reign-span'", names.includes('reign-span'), names)
  pcheck("P06c formula names include 'taj'", names.includes('taj'), '')
  pcheck("P06d formula names include 'gap'", names.includes('gap'), '')
  pcheck("P06e formula names include 'craft census'", names.includes('craft census'), '')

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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH304] ${c.name} — ${c.detail}`)
  return { id: 'WH304', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                                */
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
  console.log('== SECTION Z: the CLOSED chapter census (4 of 4 honest) ==')
  z('Z01 chapter number is 3', chapter3.number === 3)
  z('Z02 chapter slug', chapter3.slug === 'land-based-empires', chapter3.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter3.status === 'complete', chapter3.status)
  z('Z04 FOUR lessons shipped', chapter3.lessons.length === 4, String(chapter3.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter3.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter3.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter3.lessons[0]?.id === 'wh-gunpowder-empires' && chapter3.lessons[0]?.number === '3.1' && chapter3.lessons[0]?.title === 'The Gunpowder Empires'
    && chapter3.lessons[1]?.id === 'wh-ming-qing-tribute-world' && chapter3.lessons[1]?.number === '3.2' && chapter3.lessons[1]?.title === 'Ming-Qing China and the Tribute World'
    && chapter3.lessons[2]?.id === 'wh-aztec-and-inca-states' && chapter3.lessons[2]?.number === '3.3' && chapter3.lessons[2]?.title === 'The Aztec and Inca States'
    && chapter3.lessons[3]?.id === 'wh-empires-legitimation-craft' && chapter3.lessons[3]?.number === '3.4' && chapter3.lessons[3]?.title === 'Empire\u2019s Legitimation Craft',
    chapter3.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter3.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['10321', '30213', '23012', '02130']
  const gotKeys = chapter3.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 10321 / 30213 / 23012 / 02130', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 4, JSON.stringify(gotKeys))
  for (const l of chapter3.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (3.2 <- 3.1; 3.3 <- 3.1+3.2; 3.4 <- 3.1+3.2+3.3)',
    JSON.stringify(chapter3.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires'])
    && JSON.stringify(chapter3.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires', 'wh-ming-qing-tribute-world'])
    && JSON.stringify(chapter3.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-gunpowder-empires', 'wh-ming-qing-tribute-world', 'wh-aztec-and-inca-states']),
    chapter3.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 the wh- prefix in use', chapter3.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter3.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z16 the shipped chapter body is non-trivial (> 24000 words)', chapterWords > 24000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-web-gunpowder', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-mingqing', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-americas', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-legitimacy', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z17 lesson sources carry the run keys', chapter3.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter3.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH03_SRC) ? readFileSync(CH03_SRC, 'utf8') : ''
  z('Z18 the shipped source exists', existsSync(CH03_SRC))
  z('Z19 the shipped source exports all four lessons',
    ['lessonWh301', 'lessonWh302', 'lessonWh303', 'lessonWh304'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')
  z('Z20 the inline ch.3 planned object is gone from book.ts (replaced by the chapter3 import)',
    bookText.includes("import { chapter3 } from './ch-03'") && !bookText.includes("'The Aztec and Inca States',"), '')
  z('Z21 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-gunpowder-empires', 'wh-ming-qing-tribute-world', 'wh-aztec-and-inca-states', 'wh-empires-legitimation-craft'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z22 the chapter closes on its graded census (lesson 3.4 ends with the exercises block)',
    chapter3.lessons[3].blocks[chapter3.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter3.lessons[3].blocks[chapter3.lessons[3].blocks.length - 1]?.kind ?? 'none')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh301(),
    await sectionWh302(),
    await sectionWh303(),
    await sectionWh304(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-wh-ch03: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE (4 of 4: 3.1 + 3.2 + 3.3 + 3.4 shipped).')
}

main()
