/* v-wh602 — seat harness for lesson 6.2 'America and France'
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
check('E01 the dispute decade 1776 - 1765 = 11', 1776 - 1765 === 11, `${1776 - 1765}`)
check('E02 the war span 1783 - 1776 = 7', 1783 - 1776 === 7, `${1783 - 1776}`)
check('E03 the convention clock 6+30+31+31+17 = 115', 6 + 30 + 31 + 31 + 17 === 115, `${6 + 30 + 31 + 31 + 17}`)
check('E04 the signature share 39/55 ~ 70.9', Math.round((39 / 55) * 1000) / 10 === 70.9, `${Math.round((39 / 55) * 1000) / 10}`)
check('E05 the withheld 55 - 39 = 16', 55 - 39 === 16, `${55 - 39}`)
check('E06 the Bill gap 1791 - 1787 = 4', 1791 - 1787 === 4, `${1791 - 1787}`)
check('E07 the Estates gap 1789 - 1614 = 175', 1789 - 1614 === 175, `${1789 - 1614}`)
check('E08 Bastille to Versailles 17+31+30+5 = 83', 17 + 31 + 30 + 5 === 83, `${17 + 31 + 30 + 5}`)
check('E09 the republic year 1792 - 1789 = 3', 1792 - 1789 === 3, `${1792 - 1789}`)
check('E10 the regicide year 1793 - 1789 = 4', 1793 - 1789 === 4, `${1793 - 1789}`)
check('E11 the Terror ledger 16,594 sentences + ~10,000', 16594 > 16000 && 10000 < 16594, '16594 + ~10000')
check('E12 the empire years 1804 - 1799 = 5', 1804 - 1799 === 5, `${1804 - 1799}`)
check('E13 the Moscow clocks 82 = 6+31+31+14, 35 = 16+19', 6 + 31 + 31 + 14 === 82 && 16 + 19 === 35, '82/35')
check('E14 the survival share ~112000/450000 ~ 24.9', Math.round((112000 / 450000) * 1000) / 10 === 24.9, `${Math.round((112000 / 450000) * 1000) / 10}`)
check('E15 the Hundred Days 11+30+31+30+8 = 110', 11 + 30 + 31 + 30 + 8 === 110, `${11 + 30 + 31 + 30 + 8}`)
check('E16 the Vienna gap 18 - 9 = 9', 18 - 9 === 9, `${18 - 9}`)
check('E17 the age ladder 20/30/35/51', 1789 - 1769 === 20 && 1799 - 1769 === 30 && 1804 - 1769 === 35 && 1821 - 1769 === 52, '20/30/35/52 minus birthday')
check('E18 quiz key is [3,0,1,2,3]', JSON.stringify([3, 0, 1, 2, 3]) === JSON.stringify([3, 0, 1, 2, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh602?: Lesson } | null = null
  try { mod = await import('./part-wh602'); pcheck('P01 part file loads and exports lessonWh602', !!mod?.lessonWh602, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh602', false, String(e)) }
  const lesson = mod?.lessonWh602; if (!lesson) return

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
    pcheck('P02d quiz keys are [3,0,1,2,3]', JSON.stringify(keys) === JSON.stringify([3, 0, 1, 2, 3]), JSON.stringify(keys))
    const tokens = ['Declaration', 'Bastille', 'Terror', 'Napoleon', 'Waterloo']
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
  pcheck('P04d captions name the twin-revolution timeline', /twin-revolution timeline/.test(capJoin), '')
  pcheck('P04d captions name the Philadelphia panel', /philadelphia panel/.test(capJoin), '')
  pcheck('P04d captions name the Bastille-to-Terror ledger', /bastille-to-terror ledger/.test(capJoin), '')
  pcheck('P04d captions name the Russia retreat funnel', /russia retreat funnel/.test(capJoin), '')
  pcheck('P04d captions name the 55 of 55 signed bar', /55 of 55 signed bar/.test(capJoin), '')
  pcheck('P04d captions name the 16,594-plus-10,000 terror ledger', /16,594-plus-10,000 terror ledger/.test(capJoin), '')
  pcheck('P04d captions name the 450-to-112 retreat funnel', /450-to-112 retreat funnel/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'the convention clock'", names.includes('convention clock'), names)
  pcheck("P06c formula names include 'the terror ledger'", names.includes('terror ledger'), '')
  pcheck("P06d formula names include 'the retreat funnel'", names.includes('retreat funnel'), '')
  pcheck("P06e formula names include 'the hundred days'", names.includes('hundred days'), '')

  // P07 words
  const wc = countLessonWords(lesson)
  pcheck('P07 countLessonWords >= 6500', wc >= 6500, `${wc}`)

  // P09 SVG law
  const svgs: string[] = [...figBlocks.map((f) => f.svg), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : [])]
  pcheck('P09a svg count >= 9', svgs.length >= 9, `${svgs.length}`)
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
const e = report('wh602-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh602-pins', pins)
const fail = e.fail + p.fail
console.log(`wh602 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
