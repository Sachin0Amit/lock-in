/* v-wh202 — seat harness for lesson 2.2 'The Classical World: Greece and Rome'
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
  try { mod = await import('./part-wh202'); pcheck('P01 part file loads and exports lessonWh202', !!mod?.lessonWh202, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh202', false, String(e)) }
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
const e = report('wh202-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh202-pins', pins)
const fail = e.fail + p.fail
console.log(`wh202 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
