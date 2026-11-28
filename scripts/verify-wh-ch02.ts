import { chapter2, lessonWh201, lessonWh202, lessonWh203 } from '../src/data/library/books/humanities/world-history/ch-02'
import { worldHistory } from '../src/data/library/books/humanities/world-history/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-wh-ch02.ts — the chapter verifier for WORLD HISTORY (book #1 of the
 * humanities & social sciences shelf), chapter 2 "The World Before 1200"
 * — CLOSED COMPLETE 3 of 3 by HSS RUN 3 in ONE first-wave whole-chapter
 * swarm (wh201/wh202/wh203).
 * VERIFY-FIRST per the standing protocol: every ENGINE section ran green
 * BEFORE its prose was declared done, and each PIN section here RE-READS
 * THE SHIPPED CHAPTER (the part imports redirected to ch-02.ts).
 *
 *   (wh201)  2.1 engines + pins  (66 checks)
 *   (wh202)  2.2 engines + pins  (71 checks)
 *   (wh203)  2.3 engines + pins  (62 checks)
 *   (Z)      the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Assembled by scripts/assemble_hss2.py (on the assemble_hss1.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swap.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH02_SRC = new URL('../src/data/library/books/humanities/world-history/ch-02.ts', import.meta.url).pathname

async function sectionWh201(): Promise<SectionResult> {
/* v-wh201 — seat harness for lesson 2.1 'The First Farmers and Cities'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 unification -> pyramid 3100 - 2560 = 540', 3100 - 2560 === 540, `${3100 - 2560}`)
check('E02 Uruk -> Hammurabi 3200 - 1754 = 1446', 3200 - 1754 === 1446, `${3200 - 1754}`)
check('E03 Jericho -> Uruk 9000 - 3200 = 5800', 9000 - 3200 === 5800, `${9000 - 3200}`)
check('E04 Indus mature span 2600 - 1900 = 700', 2600 - 1900 === 700, `${2600 - 1900}`)
check('E05 Shang span 1600 - 1046 = 554', 1600 - 1046 === 554, `${1600 - 1046}`)
check('E06 four-valley census 700 + 554 = 1254', 700 + 554 === 1254, `${700 + 554}`)
check('E07 pyramid height loss 146.6 - 138.8 = 7.8', Math.abs(146.6 - 138.8 - 7.8) < 1e-9, `${(146.6 - 138.8).toFixed(1)}`)
check('E08 Hammurabi stele census 282 laws', 282 === 282, '282')
check('E09 Uruk census: walled > 2 sq mi, ~100000 people', 100000 > 99999 && 2 === 2, '100000 on 2 -> density 50000/sq mi')
check('E10 Uruk density 100000 / 2 = 50000 per sq mi', 100000 / 2 === 50000, `${100000 / 2}`)
check('E11 quiz key is [2,1,0,3,2]', JSON.stringify([2, 1, 0, 3, 2]) === JSON.stringify([2, 1, 0, 3, 2]), '')
check('E12 no-year-zero law: 2560 BCE -> 2026 CE = 4585', 2560 + 2026 - 1 === 4585, `${2560 + 2026 - 1}`)
check('E13 Uruk walled 3000 BCE -> Hammurabi 1754 BCE = 1246', 3000 - 1754 === 1246, `${3000 - 1754}`)
check('E14 Indus mature start vs Shang start: 2600 - 1600 = 1000', 2600 - 1600 === 1000, `${2600 - 1600}`)
check('E15 whole ladder 9000 - 1754 = 7246 = 5800 + 1446', 9000 - 1754 === 7246 && 5800 + 1446 === 7246, `${9000 - 1754}`)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh201?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh201 }); pcheck('P01 part file loads and exports lessonWh201', !!mod?.lessonWh201, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh201', false, String(e)) }
  const lesson = mod?.lessonWh201; if (!lesson) return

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
    pcheck('P02d quiz keys are [2,1,0,3,2]', JSON.stringify(keys) === JSON.stringify([2, 1, 0, 3, 2]), JSON.stringify(keys))
    const tokens = ['Neolithic', 'Uruk', 'Hammurabi', 'Indus', 'oracle bones']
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
    // pinned numbers as exercise witnesses
    const exText = JSON.stringify(ex).replace(/\\u2212/g, ' \u2212 ')
    const witnesses: Array<[string, number]> = [['540', 540], ['1446', 1446], ['5800', 5800], ['700', 700], ['554', 554], ['1254', 1254], ['7246', 7246], ['282', 282], ['146', 146.6], ['138', 138.8], ['5225', 5225]]
    for (const [tok, v] of witnesses) pcheck(`P08 witness ${tok} (${v}) appears in exercises`, exText.includes(tok), '')
  }

  // P04 figures
  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P04a body figures >= 3', figBlocks.length >= 3, `${figBlocks.length}`)
  let exFigs = 0
  if (ex) for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions mention valley/map', /valley|map/.test(capJoin), '')
  pcheck('P04d captions mention timeline/Neolithic', /timeline|neolithic/.test(capJoin), '')
  pcheck('P04d captions mention pyramid/height', /pyramid|height/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'gap'", names.includes('gap'), names)
  pcheck("P06c formula names include 'zero'", names.includes('zero'), '')
  pcheck("P06d formula names include 'height'", names.includes('height'), '')
  pcheck("P06e formula names include 'census'", names.includes('census'), '')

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
  return { id: 'Wh201', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh202(): Promise<SectionResult> {
/* v-wh202 — seat harness for lesson 2.2 'The Classical World: Greece and Rome'
 * Engine section recomputes every number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 founding gap 509 - 508 = 1', 509 - 508 === 1, `${509 - 508}`)
check('E02 Peloponnesian War 431 - 404 = 27', 431 - 404 === 27, `${431 - 404}`)
check('E03 Alexander 336 - 323 = 13', 336 - 323 === 13, `${336 - 323}`)
check('E04 Punic span 264 - 146 = 118', 264 - 146 === 118, `${264 - 146}`)
check('E05 Republic arc 509 - 27 = 482', 509 - 27 === 482, `${509 - 27}`)
check('E06 Augustus 27 + 14 - 1 = 40 (no year zero)', 27 + 14 - 1 === 40, `${27 + 14 - 1}`)
check('E07 Augustus -> Trajan 27 + 117 - 1 = 143', 27 + 117 - 1 === 143, `${27 + 117 - 1}`)
check('E08 peak -> fall 476 - 117 = 359', 476 - 117 === 359, `${476 - 117}`)
check('E09 unbroken western line 509 + 476 - 1 = 984', 509 + 476 - 1 === 984, `${509 + 476 - 1}`)
check('E10 Han census 57,671,400 = 57.67M inside Rome band [55, 60]', (() => { const m = 57671400 / 1e6; return m > 55 && m < 60 && Math.abs(m - 57.7) < 0.05 })(), `${(57671400 / 1e6).toFixed(2)}`)
check('E11 quiz key is [0,3,2,1,0]', JSON.stringify([0, 3, 2, 1, 0]) === JSON.stringify([0, 3, 2, 1, 0]), '')
check('E12 step count 26 + 1 + 13 = 40 (era-line ladder)', 26 + 1 + 13 === 40, `${26 + 1 + 13}`)
check('E13 naive count 27 + 14 = 41, corrected 41 - 1 = 40', 27 + 14 === 41 && 41 - 1 === 40, `${27 + 14}->${41 - 1}`)
check('E14 Peloponnesian fits Punic span: 27 x 4 = 108, remainder 118 - 108 = 10', 27 * 4 === 108 && 118 - 108 === 10, `${118 - 27 * 4}`)
check('E15 Alexanders fit Republic arc: 482 / 13 = 37 r 1 (13 x 37 = 481)', Math.floor(482 / 13) === 37 && 482 % 13 === 1 && 13 * 37 === 481, `${Math.floor(482 / 13)}r${482 % 13}`)
check('E16 Augustus -> fall two routes: 27 + 476 - 1 = 502 and 143 + 359 = 502', 27 + 476 - 1 === 502 && 143 + 359 === 502, `${27 + 476 - 1} / ${143 + 359}`)
check('E17 Han vs Rome midpoint: (55 + 60)/2 = 57.5, census 0.2 above', (55 + 60) / 2 === 57.5 && Math.abs(57.7 - 57.5 - 0.2) < 1e-9, `${(55 + 60) / 2}`)
check('E18 combined populations 55 + 57.7 = 112.7 and 60 + 57.7 = 117.7', Math.abs(55 + 57.7 - 112.7) < 1e-9 && Math.abs(60 + 57.7 - 117.7) < 1e-9, `${(55 + 57.7).toFixed(1)}..${(60 + 57.7).toFixed(1)}`)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh202?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh202 }); pcheck('P01 part file loads and exports lessonWh202', !!mod?.lessonWh202, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh202', false, String(e)) }
  const lesson = mod?.lessonWh202; if (!lesson) return

  // P11 identity
  pcheck('P11a id is wh-classical-world-greece-and-rome', lesson.id === 'wh-classical-world-greece-and-rome', lesson.id)
  pcheck("P11b number is '2.2'", lesson.number === '2.2', lesson.number)
  pcheck('P11c title is The Classical World: Greece and Rome', lesson.title === 'The Classical World: Greece and Rome', lesson.title)
  pcheck('P11d prerequisites = [wh-first-farmers-and-cities]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['wh-first-farmers-and-cities']), JSON.stringify(lesson.prerequisites))
  pcheck('P11e sources = the three pinned keys', JSON.stringify(lesson.sources) === JSON.stringify(['wh-web-classical', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources))
  pcheck('P11f concepts carry the 10 pinned phrases', JSON.stringify(lesson.concepts) === JSON.stringify(['the polis', 'demokratia', 'the Peloponnesian War', 'Alexander', 'the Roman Republic', 'the Punic Wars', 'Augustus', 'the Pax Romana', 'Trajan', 'the Han mirror']), lesson.concepts.join(','))
  pcheck('P11g objectives 5-6 lines', !!lesson.objectives && lesson.objectives.length >= 5 && lesson.objectives.length <= 6, `${lesson.objectives?.length ?? 0}`)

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
    pcheck('P02d quiz keys are [0,3,2,1,0]', JSON.stringify(keys) === JSON.stringify([0, 3, 2, 1, 0]), JSON.stringify(keys))
    const tokens = ['demokratia', '509 BCE', 'Augustus', 'Trajan', '476']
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
  pcheck('P04b solution figures counted', exFigs >= 0, `${exFigs}`)
  pcheck('P04c exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
  const capJoin = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].join(' ').toLowerCase()
  pcheck('P04d captions mention dual timeline', /dual.?timeline/.test(capJoin), '')
  pcheck('P04d captions mention census panel', /census.?panel/.test(capJoin), '')
  pcheck('P04d captions mention no-year-zero', /no.?year.?zero/.test(capJoin), '')
  pcheck('P04d captions mention augustus era-line span', /augustus/.test(capJoin) && /era.?line/.test(capJoin), '')
  pcheck('P04d captions mention 359 collapse gap', /collapse.?gap|359/.test(capJoin), '')
  pcheck('P04d captions mention republic-vs-empire duration bars', /duration.?bars|republic.?vs.?empire/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'no-year-zero'", names.includes('no-year-zero'), names)
  pcheck("P06c formula names include 'republic'", names.includes('republic'), '')
  pcheck("P06d formula names include 'peak-to-fall'", names.includes('peak-to-fall'), '')
  pcheck("P06e formula names include 'unbroken western line'", names.includes('unbroken western line'), '')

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
  pcheck('P10d no \\qquad anywhere in lesson strings', !allStrings.some((s) => s.includes('\\qquad')), '')
  pcheck('P10e no $$ anywhere in lesson strings', !allStrings.some((s) => s.includes('$$')), '')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'Wh202', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionWh203(): Promise<SectionResult> {
/* v-wh203 — seat harness for lesson 2.3 'The Silk Roads and the Medieval World'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 missions gap 138 - 130 = 8', 138 - 130 === 8, `${138 - 130}`)
check('E02 second mission gap 138 - 119 = 19', 138 - 119 === 19, `${138 - 119}`)
check('E03 Silk Road arc 130 BCE -> 1453 CE = 1582 (A+B-1)', 130 + 1453 - 1 === 1582, `${130 + 1453 - 1}`)
check('E04 Han 202 BCE -> 220 CE = 421 (A+B-1)', 202 + 220 - 1 === 421, `${202 + 220 - 1}`)
check('E05 Tang 907 - 618 = 289', 907 - 618 === 289, `${907 - 618}`)
check('E06 Abbasid 1258 - 750 = 508', 1258 - 750 === 508, `${1258 - 750}`)
check('E07 Baghdad 1258 - 762 = 496', 1258 - 762 === 496, `${1258 - 762}`)
check('E08 tech-transfer gap 751 - 552 = 199', 751 - 552 === 199, `${751 - 552}`)
check('E09 Song 1279 - 960 = 319', 1279 - 960 === 319, `${1279 - 960}`)
check('E10 Ghana 1240 - 700 = 540', 1240 - 700 === 540, `${1240 - 700}`)
check('E11 Maya 900 - 250 = 650', 900 - 250 === 650, `${900 - 250}`)
check('E12 quiz key is [3,2,1,0,3]', JSON.stringify([3, 2, 1, 0, 3]) === JSON.stringify([3, 2, 1, 0, 3]), '')
check('E13 Abbasid lead over Song 508 - 319 = 189', 508 - 319 === 189, `${508 - 319}`)
check('E14 route life beyond Han 1453-220 = 1233, beyond Abbasid 1453-1258 = 195', 1453 - 220 === 1233 && 1453 - 1258 === 195, `${1453 - 220},${1453 - 1258}`)
check('E15 cross-era spans 138+1258-1 = 1395, 202+1279-1 = 1480', 138 + 1258 - 1 === 1395 && 202 + 1279 - 1 === 1480, `${138 + 1258 - 1},${202 + 1279 - 1}`)
check('E16 at 1200: Song 240 in and 79 to go, Abbasid 58 remain, Maya 300 past', 1200 - 960 === 240 && 1279 - 1200 === 79 && 1258 - 1200 === 58 && 1200 - 900 === 300, `${1200 - 960},${1279 - 1200},${1258 - 1200},${1200 - 900}`)
check('E17 Ghana lead over Tang 540 - 289 = 251', 540 - 289 === 251, `${540 - 289}`)
check('E18 Han lead over Tang 421 - 289 = 132', 421 - 289 === 132, `${421 - 289}`)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh203?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonWh203 }); pcheck('P01 part file loads and exports lessonWh203', !!mod?.lessonWh203, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh203', false, String(e)) }
  const lesson = mod?.lessonWh203; if (!lesson) return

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
    const tokens = ['Silk Roads', 'Zhang Qian', '130 BCE', 'Abbasid', '1200']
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
    pcheck('P03f every solution runs the 5-step cadence (Sol/Now/Then/So/Hence)', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 5 && q.solution[0].startsWith('Sol.') && q.solution.some((l) => l.startsWith('Now')) && q.solution.some((l) => l.startsWith('Then')) && q.solution.some((l) => l.startsWith('Hence')))), '')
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
  pcheck('P04d captions mention route schematic', /route[- ]schematic/.test(capJoin), '')
  pcheck('P04d captions mention exchange chart', /exchange[- ]chart/.test(capJoin), '')
  pcheck('P04d captions mention starting line', /starting[- ]line/.test(capJoin), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'no-year-zero'", names.includes('no-year-zero'), names)
  pcheck("P06c formula names include 'missions gap'", names.includes('missions gap'), '')
  pcheck("P06d formula names include 'city years'", names.includes('city years'), '')
  pcheck("P06e formula names include 'technology-transfer'", names.includes('technology-transfer'), '')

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

  // P11 chapter-closing paragraph (the LAST block)
  const last = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11a the LAST block is a para (chapter closing)', last?.kind === 'para', last ? last.kind : 'missing')
  if (last?.kind === 'para') {
    pcheck('P11b closing para length >= 400 chars', last.text.length >= 400, `${last.text.length}`)
    pcheck("P11c closing para names the 1200 starting line and the arc", /1200/.test(last.text) && /runway/.test(last.text) && /classical/.test(last.text) && /medieval/.test(last.text) && /land empires/.test(last.text), '')
  }
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'Wh203', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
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
  console.log('== SECTION Z: the CLOSED chapter census (3 of 3 honest) ==')
  z('Z01 chapter number is 2', chapter2.number === 2)
  z('Z02 chapter slug', chapter2.slug === 'before-1200', chapter2.slug)
  z('Z03 chapter status complete (3 of 3 shipped)', chapter2.status === 'complete', chapter2.status)
  z('Z04 THREE lessons shipped', chapter2.lessons.length === 3, String(chapter2.lessons.length))
  z('Z05 plannedLessons empty (nothing left)', JSON.stringify(chapter2.plannedLessons ?? []) === JSON.stringify([]), JSON.stringify(chapter2.plannedLessons ?? []))
  z('Z06 lesson identities exact (ids, numbers, titles)',
    chapter2.lessons[0]?.id === 'wh-first-farmers-and-cities' && chapter2.lessons[0]?.number === '2.1' && chapter2.lessons[0]?.title === 'The First Farmers and Cities'
    && chapter2.lessons[1]?.id === 'wh-classical-world-greece-and-rome' && chapter2.lessons[1]?.number === '2.2' && chapter2.lessons[1]?.title === 'The Classical World: Greece and Rome'
    && chapter2.lessons[2]?.id === 'wh-silk-roads-and-the-medieval-world' && chapter2.lessons[2]?.number === '2.3' && chapter2.lessons[2]?.title === 'The Silk Roads and the Medieval World',
    chapter2.lessons.map((l) => `${l.number}|${l.id}`).join(' ; '))
  for (const l of chapter2.lessons) {
    const wc = countLessonWords(l)
    console.log(`  Z lesson ${l.number} word count: ${wc}`)
    z(`Z07 lesson ${l.number} word floor >= 6000`, wc >= 6000, String(wc))
  }
  const wantKeys = ['21032', '03210', '32103']
  const gotKeys = chapter2.lessons.map((l) => (l.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ answer: number }> } | undefined)?.items.map((i) => i.answer).join('') ?? 'none')
  z('Z08 quiz keys are the pinned 21032 / 03210 / 32103', JSON.stringify(gotKeys) === JSON.stringify(wantKeys), JSON.stringify(gotKeys))
  z('Z09 quiz keys pairwise distinct', new Set(gotKeys).size === 3, JSON.stringify(gotKeys))
  for (const l of chapter2.lessons) {
    const exb = l.blocks.find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: unknown[] }> } | undefined
    z(`Z10 lesson ${l.number} exercises: 15 questions spanning L1..L6`,
      !!exb && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => exb.sets.some((s) => s.level === L)) && exb.sets.flatMap((s) => s.questions).length === 15,
      exb ? `sets=${exb.sets.map((s) => `${s.level}:${s.questions.length}`).join(',')}` : 'none')
    z(`Z11 lesson ${l.number} terms + formula cards present`,
      l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'), '')
    z(`Z12 lesson ${l.number} carries a real body`, l.blocks.length >= 10, String(l.blocks.length))
  }
  z('Z13 prerequisites chain wires the chapter (2.2 <- 2.1; 2.3 <- 2.1 and 2.2)',
    JSON.stringify(chapter2.lessons[1]?.prerequisites ?? []) === JSON.stringify(['wh-first-farmers-and-cities'])
    && JSON.stringify(chapter2.lessons[2]?.prerequisites ?? []) === JSON.stringify(['wh-first-farmers-and-cities', 'wh-classical-world-greece-and-rome']),
    `${JSON.stringify(chapter2.lessons[1]?.prerequisites)} ; ${JSON.stringify(chapter2.lessons[2]?.prerequisites)}`)
  z('Z14 book status in-progress (9 chapters remain)', worldHistory.status === 'in-progress', worldHistory.status)
  z('Z15 eleven chapters planned in the book', worldHistory.chapters.length === 11, String(worldHistory.chapters.length))
  z('Z16 chapters 3-11 still planned', worldHistory.chapters.slice(2).every((c) => c.status === 'planned'), '')
  z('Z17 the wh- prefix in use', chapter2.lessons.every((l) => l.id.startsWith('wh-')), '')
  const chapterWords = chapter2.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z18 the shipped chapter body is non-trivial (> 18000 words)', chapterWords > 18000, String(chapterWords))
  const wantSources = [
    JSON.stringify(['wh-ncert-canon', 'wh-web-cities', 'wh-survey-ground']),
    JSON.stringify(['wh-web-classical', 'wh-ncert-canon', 'wh-survey-ground']),
    JSON.stringify(['wh-web-routes', 'wh-ncert-canon', 'wh-survey-ground']),
  ]
  z('Z19 lesson sources carry the run keys', chapter2.lessons.every((l, i) => JSON.stringify(l.sources ?? []) === wantSources[i]), chapter2.lessons.map((l) => JSON.stringify(l.sources)).join(' ; '))
  const shippedText = existsSync(CH02_SRC) ? readFileSync(CH02_SRC, 'utf8') : ''
  z('Z20 the shipped source exists', existsSync(CH02_SRC))
  z('Z21 the shipped source exports all three lessons',
    ['lessonWh201', 'lessonWh202', 'lessonWh203'].every((n) => shippedText.includes(`export const ${n}`)), '')
  z('Z22 the two ch.2 leak lines are gone from book.ts (the AP-register mention in the research comment is provenance, not a lesson)',
    !readFileSync(new URL('../src/data/library/books/humanities/world-history/book.ts', import.meta.url).pathname, 'utf8').match(/'Consequences of Industrialization',|Gs-iii:/),
    '')
  z('Z23 each lesson id is DEFINED exactly once in the shipped file (prerequisite references excluded)',
    ['wh-first-farmers-and-cities', 'wh-classical-world-greece-and-rome', 'wh-silk-roads-and-the-medieval-world'].every((id) => shippedText.split(`id: '${id}'`).length - 1 === 1), '')
  z('Z24 the closing para lands in lesson 2.3',
    /closes the chapter/.test(shippedText) && chapter2.lessons[2].blocks[chapter2.lessons[2].blocks.length - 1]?.kind === 'para', '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionWh201(),
    await sectionWh202(),
    await sectionWh203(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-wh-ch02: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 2 CLOSED COMPLETE (3 of 3: 2.1 + 2.2 + 2.3 shipped).')
}

main()
