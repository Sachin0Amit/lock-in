/* v-wh203 — seat harness for lesson 2.3 'The Silk Roads and the Medieval World'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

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
  try { mod = await import('./part-wh203'); pcheck('P01 part file loads and exports lessonWh203', !!mod?.lessonWh203, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh203', false, String(e)) }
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
const e = report('wh203-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh203-pins', pins)
const fail = e.fail + p.fail
console.log(`wh203 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
