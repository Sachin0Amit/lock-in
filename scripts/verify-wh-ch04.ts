import { chapter4, lessonWh401, lessonWh402, lessonWh403, lessonWh404 } from '../src/data/library/books/humanities/world-history/ch-04'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch04.ts — the chapter verifier for WORLD HISTORY (book #1 of
 * the Humanities & Social Sciences shelf), chapter 4 "Networks of Exchange"
 * — CLOSED COMPLETE 4 of 4 (wh401/wh402/wh403/wh404; opened HSS RUN 6
 * 2026-11-30, closed HSS RUN 7 2026-12-01).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-04.ts).
 *
 *   (WH401)  4.1 engines + pins
 *   (WH402)  4.2 engines + pins
 *   (WH403)  4.3 engines + pins  (the RUN 6 bank seat)
 *   (WH404)  4.4 engines + pins
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
 *            + the leak-lines-gone assertion (the two Drive-TOC leaks
 *              'ABOUT THE AUTHOR' and 'Part I. The Pre-Socratics' must
 *              be gone from book.ts)
 *
 * Assembled by scripts/assemble_hss4.py (on the assemble_hss3.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH04_SRC = new URL('../src/data/library/books/humanities/world-history/ch-04.ts', import.meta.url).pathname

async function sectionWh401(): Promise<SectionResult> {
/* v-wh401 — seat harness for lesson 4.1 'The Indian Ocean World'
 * Engine section recomputes every pinned number; pins section audits the part file.
 * Written by agent wh401 (HSS RUN 7 relaunch), an exact mirror of v-wh301.ts. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the reversal law: 12 // 2 = 6', Math.floor(12 / 2) === 6, `${Math.floor(12 / 2)}`)
check('E02 the SW monsoon peak June..September = 4 months', [6, 7, 8, 9].length === 4, `${[6, 7, 8, 9].length}`)
check('E03 the NE monsoon peak Dec+Jan+Feb+Mar = 4 months', new Set([12, 1, 2, 3]).size === 4, `${new Set([12, 1, 2, 3]).size}`)
check('E04 the fleet window 1433 - 1405 = 28 years', 1433 - 1405 === 28, `${1433 - 1405}`)
check('E05 seven voyages pinned (the count itself)', [1, 2, 3, 4, 5, 6, 7].length === 7, `${[1, 2, 3, 4, 5, 6, 7].length}`)
check('E06 average spacing 28 // 7 = 4 years', Math.floor(28 / 7) === 4, `${Math.floor(28 / 7)}`)
check('E07 crew window 27,000..28,000 is ordered and 4 digits deep', 27000 <= 28000 && 27000 >= 10000, `${27000}..${28000}`)
check('E08 fleet census 200..300 ships is ordered', 200 <= 300 && 300 - 200 === 100, `${200}..${300}`)
check('E09 hull lengths 120 m vs 26 m pinned (against 400 ft and 85 ft records)', 120 > 26 && Math.abs(120 / 400 - 0.3) < 0.01 && Math.abs(26 / 85 - 0.3) < 0.01, `${120} vs ${26}`)
check('E10 the scale ratio round(120/26, 1) = 4.6', Math.round((120 / 26) * 10) / 10 === 4.6, `${Math.round((120 / 26) * 10) / 10}`)
check('E11 Malacca founded c. 1400 (pinned year)', 1400 % 100 === 0, `${1400}`)
check('E12 the founding gap 1405 - 1400 = 5 years', 1405 - 1400 === 5, `${1405 - 1400}`)
check('E13 the Portuguese seizure 1511 - 1400 = 111 years after founding', 1511 - 1400 === 111, `${1511 - 1400}`)
check('E14 da Gama at Calicut 1498 - 1405 = 93 years after the first voyage', 1498 - 1405 === 93, `${1498 - 1405}`)
check('E15 quiz key is [1,3,2,0,1]', JSON.stringify([1, 3, 2, 0, 1]) === JSON.stringify([1, 3, 2, 0, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh401?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh401 }); pcheck('P01 part file loads and exports lessonWh401', !!mod?.lessonWh401, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh401', false, String(e)) }
  const lesson = mod?.lessonWh401; if (!lesson) return

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // identity fields
  pcheck('P01b id/number/title exact', lesson.id === 'wh-indian-ocean-world' && lesson.number === '4.1' && lesson.title === 'The Indian Ocean World', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P01c prerequisites carry the silk-roads seat', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['wh-silk-roads-and-the-medieval-world']), JSON.stringify(lesson.prerequisites))
  pcheck('P01d sources carry the run keys', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-monsoon', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))
  pcheck('P01e body has >= 10 blocks', lesson.blocks.length >= 10, `${lesson.blocks.length}`)

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [1,3,2,0,1]', JSON.stringify(keys) === JSON.stringify([1, 3, 2, 0, 1]), JSON.stringify(keys))
    const tokens = ['monsoon', 'Kilwa', 'Sofala', 'Malacca', 'Zheng He']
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
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04b exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const allCaps = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])]
  pcheck('P04c no caption begins "Figure N."', allCaps.every((c) => !/^Figure\s*\d/.test(c)), allCaps.find((c) => /^Figure\s*\d/.test(c)) ?? '')
  const capJoin = allCaps.join(' ').toLowerCase()
  pcheck('P04d captions name the monsoon-calendar wheel', /monsoon-calendar wheel/.test(capJoin), '')
  pcheck('P04d captions name the Swahili-coast schematic', /swahili-coast schematic/.test(capJoin), '')
  pcheck('P04d captions name the port-chain map', /port-chain map/.test(capJoin), '')
  pcheck('P04d captions name the fleet-scale diagram', /fleet-scale diagram/.test(capJoin), '')
  pcheck('P04d captions name the monsoon round-trip timeline', /monsoon round-trip timeline/.test(capJoin), '')
  pcheck('P04d captions name the Zheng He window bar', /zheng he window bar/.test(capJoin), '')
  pcheck('P04d captions name the strait choke-point schematic', /strait choke-point schematic/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'reversal'", names.includes('reversal'), names)
  pcheck("P06c formula names include 'round-voyage'", names.includes('round-voyage'), '')
  pcheck("P06d formula names include 'fleet window'", names.includes('fleet window'), '')
  pcheck("P06e formula names include 'scale ratio'", names.includes('scale ratio'), '')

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
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH401] ${c.name} — ${c.detail}`)
  return { id: 'WH401', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh402(): Promise<SectionResult> {
/* v-wh402 — seat harness for lesson 4.2 'The Trans-Saharan Caravans'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by agent wh402 (Task ID 7-b, HSS RUN 7), an exact mirror of v-wh302.ts. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the pace at 90 days: 2400 / 90 = 26.67 (2dp)', Math.round((2400 / 90) * 100) / 100 === 26.67, `${Math.round((2400 / 90) * 100) / 100}`)
check('E02 the pace at 80 days: 2400 / 80 = 30.0', 2400 / 80 === 30, `${2400 / 80}`)
check('E03 the pace at 70 days: 2400 / 70 = 34.29 (2dp)', Math.round((2400 / 70) * 100) / 100 === 34.29, `${Math.round((2400 / 70) * 100) / 100}`)
check('E04 the pace bracket 26.7 to 34.3 (1dp)', Math.round((2400 / 90) * 10) / 10 === 26.7 && Math.round((2400 / 70) * 10) / 10 === 34.3, `${Math.round((2400 / 90) * 10) / 10}..${Math.round((2400 / 70) * 10) / 10}`)
check('E05 400 lb converts to 181 kg (0.4536 kg/lb)', Math.round(400 * 0.4536) === 181, `${Math.round(400 * 0.4536)}`)
check('E06 1,200 lb converts to 544 kg (0.4536 kg/lb)', Math.round(1200 * 0.4536) === 544, `${Math.round(1200 * 0.4536)}`)
check('E07 the 3x ratio: 544 / 181 ≈ 3', 544 / 181 >= 3 && 544 / 181 < 3.1, `${(544 / 181).toFixed(3)}`)
check('E08 the broadcast gap 1375 - 1324 = 51', 1375 - 1324 === 51, `${1375 - 1324}`)
check('E09 the depression band width 12 - 10 = 2, midpoint 11', 12 - 10 === 2 && (10 + 12) / 2 === 11, `${12 - 10} / ${(10 + 12) / 2}`)
check('E10 the band sits inside "about a decade" (11 within 10..12)', (10 + 12) / 2 >= 10 && (10 + 12) / 2 <= 12, `${(10 + 12) / 2}`)
check('E11 the reported entourage 60,000 (reported, not census)', 60000 === 60000, `${60000}`)
check('E12 the gold-camel window 80 to 100, midpoint 90', 100 - 80 === 20 && (80 + 100) / 2 === 90, `${(80 + 100) / 2}`)
check('E13 the atlas: 6 leaves and about 10 feet wide', 6 === 6 && 10 >= 9 && 10 <= 11, `6 leaves / ${10} feet`)
check('E14 quiz key is [2,0,1,3,2]', JSON.stringify([2, 0, 1, 3, 2]) === JSON.stringify([2, 0, 1, 3, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh402?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh402 }); pcheck('P01 part file loads and exports lessonWh402', !!mod?.lessonWh402, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh402', false, String(e)) }
  const lesson = mod?.lessonWh402; if (!lesson) return

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string' && s.length > 0) allStrings.push(s) }

  // identity fields
  pcheck('P01b id/number/title exact', lesson.id === 'wh-trans-saharan-caravans' && lesson.number === '4.2' && lesson.title === 'The Trans-Saharan Caravans', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P01c prerequisites exact (4.2 <- 4.1)', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['wh-indian-ocean-world']), JSON.stringify(lesson.prerequisites))
  pcheck('P01d sources carry the run keys', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-sahara', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [2,0,1,3,2]', JSON.stringify(keys) === JSON.stringify([2, 0, 1, 3, 2]), JSON.stringify(keys))
    const tokens = ['Taghaza', 'camel', 'Sijilmasa', 'Mansa Musa', 'Catalan Atlas']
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
  let exFigs = 0
  let exFigQs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) { const n = (q.figures ?? []).length; exFigs += n; if (n > 0) exFigQs++ }
  pcheck('P04b exercise questions carrying a solution figure >= 3', exFigQs >= 3, `${exFigQs}`)
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions name the camel-load diagram', /camel-load diagram/.test(capJoin), '')
  pcheck('P04d captions name the western-route caravan map', /western-route caravan map/.test(capJoin), '')
  pcheck('P04d captions name the salt-gold duality crossing', /salt-gold duality crossing/.test(capJoin), '')
  pcheck('P04d captions name the hajj-to-Catalan ladder', /hajj-to-catalan ladder/.test(capJoin), '')
  pcheck('P04d captions name the pace bracket', /pace bracket/.test(capJoin), '')
  pcheck('P04d captions name the depression band', /depression band/.test(capJoin), '')
  pcheck('P04d captions name the camel-load budget', /camel-load budget/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'pace law'", names.includes('pace law'), names)
  pcheck("P06c formula names include 'load law'", names.includes('load law'), '')
  pcheck("P06d formula names include 'broadcast gap'", names.includes('broadcast gap'), '')
  pcheck("P06e formula names include 'depression band'", names.includes('depression band'), '')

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
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH402] ${c.name} — ${c.detail}`)
  return { id: 'WH402', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh403(): Promise<SectionResult> {
/* v-wh403 — seat harness for lesson 4.3 'Goods, Technologies, Religions in Motion'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by agent wh403 (HSS RUN 6), an exact mirror of v-wh303.ts. */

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
  try { mod = await Promise.resolve({ lessonWh403 }); pcheck('P01 part file loads and exports lessonWh403', !!mod?.lessonWh403, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh403', false, String(e)) }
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH403] ${c.name} — ${c.detail}`)
  return { id: 'WH403', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh404(): Promise<SectionResult> {
/* v-wh404 — seat harness for lesson 4.4 'The Land and Sea Route Comparison'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 deep-desert load 181 kg = 0.181 t', Math.round((181 / 1000) * 1000) / 1000 === 0.181, `${181 / 1000}`)
check('E02 short-haul peak 544 kg = 0.544 t', Math.round((544 / 1000) * 1000) / 1000 === 0.544, `${544 / 1000}`)
check('E03 length ratio round(120/26, 1) = 4.6', Math.round((120 / 26) * 10) / 10 === 4.6, `${Math.round((120 / 26) * 10) / 10}`)
check('E04 hold proxy round((120/26)**2, 1) = 21.3', Math.round((120 / 26) ** 2 * 10) / 10 === 21.3, `${Math.round((120 / 26) ** 2 * 10) / 10}`)
check('E05 quarter-year law 365//4 = 91', Math.floor(365 / 4) === 91, `${Math.floor(365 / 4)}`)
check('E06 window span 1433 - 1405 = 28', 1433 - 1405 === 28, `${1433 - 1405}`)
check('E07 seven voyages, spacing 28//7 = 4', Math.floor(28 / 7) === 4, `${Math.floor(28 / 7)}`)
check('E08 hand-off gap 1498 - 1492 = 6', 1498 - 1492 === 6, `${1498 - 1492}`)
check('E09 hand-off gap 1498 - 1433 = 65', 1498 - 1433 === 65, `${1498 - 1433}`)
check('E10 frame 1500 - 1200 = 300 and AP window 1450 - 1200 = 250', 1500 - 1200 === 300 && 1450 - 1200 === 250, `${1500 - 1200}/${1450 - 1200}`)
check('E11 caravan leg band 70-90 days on a 2,400 km leg', 70 <= 90 && 2400 > 0, `${70}-${90}`)
check('E12 ladder remainder 1500 - 1450 = 50', 1500 - 1450 === 50, `${1500 - 1450}`)
check('E13 hold proxy in tonnes round(0.181*21.3, 1) = 3.9', Math.round(0.181 * 21.3 * 10) / 10 === 3.9, `${Math.round(0.181 * 21.3 * 10) / 10}`)
check('E14 quiz key is [0,1,3,2,0]', JSON.stringify([0, 1, 3, 2, 0]) === JSON.stringify([0, 1, 3, 2, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh404?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh404 }); pcheck('P01 part file loads and exports lessonWh404', !!mod?.lessonWh404, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh404', false, String(e)) }
  const lesson = mod?.lessonWh404; if (!lesson) return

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
    pcheck('P02d quiz keys are [0,1,3,2,0]', JSON.stringify(keys) === JSON.stringify([0, 1, 3, 2, 0]), JSON.stringify(keys))
    const tokens = ['capacity', 'choke point', 'monsoon', 'Zheng He', 'da Gama']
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
  pcheck('P04d captions name the capacity diagram', /capacity diagram/.test(capJoin), '')
  pcheck('P04d captions name the speed bracket diagram', /speed bracket diagram/.test(capJoin), '')
  pcheck('P04d captions name the choke-points vs oasis-nodes map', /choke-points vs oasis-nodes map/.test(capJoin), '')
  pcheck('P04d captions name the sea-empire vs land-empire comparison chart', /sea-empire vs land-empire comparison chart/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'capacity proxy'", names.includes('capacity proxy'), names)
  pcheck("P06c formula names include 'quarter-year'", names.includes('quarter-year'), '')
  pcheck("P06d formula names include 'window'", names.includes('window'), '')
  pcheck("P06e formula names include 'hand-off'", names.includes('hand-off'), '')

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
  for (const c of engine.concat(pins)) if (!c.ok) console.log(`  FAIL [WH404] ${c.name} — ${c.detail}`)
  return { id: 'WH404', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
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
  z('Z01 chapter number is 4', chapter4.number === 4)
  z('Z02 chapter slug', chapter4.slug === 'networks-of-exchange', chapter4.slug)
  z('Z03 chapter status complete (4 of 4 shipped)', chapter4.status === 'complete', chapter4.status)
  z('Z04 FOUR lessons shipped', chapter4.lessons.length === 4, String(chapter4.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter4.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter4.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter4.lessons[0]?.id === 'wh-indian-ocean-world' && chapter4.lessons[0]?.number === '4.1' && chapter4.lessons[0]?.title === 'The Indian Ocean World'
    && chapter4.lessons[1]?.id === 'wh-trans-saharan-caravans' && chapter4.lessons[1]?.number === '4.2' && chapter4.lessons[1]?.title === 'The Trans-Saharan Caravans'
    && chapter4.lessons[2]?.id === 'wh-goods-technologies-religions-in-motion' && chapter4.lessons[2]?.number === '4.3' && chapter4.lessons[2]?.title === 'Goods, Technologies, Religions in Motion'
    && chapter4.lessons[3]?.id === 'wh-land-and-sea-route-comparison' && chapter4.lessons[3]?.number === '4.4' && chapter4.lessons[3]?.title === 'The Land and Sea Route Comparison',
    chapter4.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter4.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['13201', '20132', '32310', '01320']
  const gotKeys = chapter4.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 13201 / 20132 / 32310 / 01320', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 4, JSON.stringify(gotKeys))
  z('Z09b every quiz item carries exactly FOUR options',
    chapter4.lessons.every((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ options: string[] }> } | undefined)?.items.every((i) => i.options.length === 4)), '')
  for (const l of chapter4.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (4.1 <- the ch.2 routes lesson; 4.2 <- 4.1; 4.3 <- 4.1+4.2; 4.4 <- 4.3)',
    JSON.stringify(chapter4.lessons[0]?.prerequisites ?? []) === JSON.stringify(['wh-silk-roads-and-the-medieval-world'])
    && JSON.stringify(chapter4.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-indian-ocean-world'])
    && JSON.stringify(chapter4.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-indian-ocean-world', 'wh-trans-saharan-caravans'])
    && JSON.stringify(chapter4.lessons[3]?.prerequisites ?? []) === JSON.stringify(['wh-goods-technologies-religions-in-motion']),
    chapter4.lessons.map((l) => JSON.stringify(l.prerequisites)).join(' ; '))
  z('Z14 book status in-progress', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 the wh- prefix in use', chapter4.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter4.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z16 the shipped chapter body is non-trivial (> 24000 words)', chapterWords > 24000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-web-monsoon', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-sahara', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-goods', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-compare', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z17 lesson sources carry the run keys', chapter4.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter4.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH04_SRC) ? readFileSync(CH04_SRC, 'utf8') : ''
  z('Z18 the shipped source exists', existsSync(CH04_SRC))
  z('Z19 the shipped source exports all four lessons',
    ['lessonWh401', 'lessonWh402', 'lessonWh403', 'lessonWh404'].every((n) => shippedText.includes(`export const ${n}`)), '')
  const bookText = readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8')
  z('Z20 the inline ch.4 planned object is gone from book.ts (replaced by the chapter4 import)',
    bookText.includes("import { chapter4 } from './ch-04'") && !bookText.includes("'The Land and Sea Route Comparison',"), '')
  z('Z21 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-indian-ocean-world', 'wh-trans-saharan-caravans', 'wh-goods-technologies-religions-in-motion', 'wh-land-and-sea-route-comparison'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z22 the chapter closes on its graded census (lesson 4.4 ends with the exercises block)',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind === 'exercises',
    chapter4.lessons[3].blocks[chapter4.lessons[3].blocks.length - 1]?.kind ?? 'none')
  z('Z23 the two Drive-TOC leak lines are GONE from book.ts',
    !bookText.includes("'ABOUT THE AUTHOR',") && !bookText.includes("'Part I. The Pre-Socratics'"), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh401(),
    await sectionWh402(),
    await sectionWh403(),
    await sectionWh404(),
    await sectionZ(),
  ]
  console.log('')
  console.log('============ verify-wh-ch04: verdict ============')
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
  console.log('RESULT: ALL GREEN — chapter 4 CLOSED COMPLETE (4 of 4: 4.1 + 4.2 + 4.3 + 4.4 shipped).')
}

main()
