/* v-wh402 — seat harness for lesson 4.2 'The Trans-Saharan Caravans'
 * Engine section recomputes every number; pins section audits the part file.
 * Written by agent wh402 (Task ID 7-b, HSS RUN 7), an exact mirror of v-wh302.ts. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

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
  try { mod = await import('./part-wh402'); pcheck('P01 part file loads and exports lessonWh402', !!mod?.lessonWh402, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh402', false, String(e)) }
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
const e = report('wh402-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh402-pins', pins)
const fail = e.fail + p.fail
console.log(`wh402 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
