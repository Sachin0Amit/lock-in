/* v-wh703 — seat harness for lesson 7.3 'Capitalism, Socialism and the Century's Debate'
 * Engine section recomputes every number; pins section audits the part file.
 * Mirror of v-wh602.ts with the DLD slate palette pin (P12) and the
 * math-span hygiene pin (P13) on the v-wh702 pattern. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute everything) ---------- */
check('E01 the two books 1848 - 1776 = 72', 1848 - 1776 === 72, `${1848 - 1776}`)
check('E02 Smith to Malthus 1798 - 1776 = 22', 1798 - 1776 === 22, `${1798 - 1776}`)
check('E03 Smith to Ricardo 1817 - 1776 = 41', 1817 - 1776 === 41, `${1817 - 1776}`)
check('E04 the League to repeal 1846 - 1839 = 7', 1846 - 1839 === 7, `${1846 - 1839}`)
check('E05 the campaign to institute 1816 - 1810 = 6', 1816 - 1810 === 6, `${1816 - 1810}`)
check('E06 Owen\u2019s hours 11 -> 10.5, demand 8: 8/11 ~ 72.7', Math.round((8 / 11) * 1000) / 10 === 72.7, `${Math.round((8 / 11) * 1000) / 10}`)
check('E07 the achieved fraction 0.5/3 = 1/6 ~ 16.7', Math.round((0.5 / 3) * 1000) / 10 === 16.7, `${Math.round((0.5 / 3) * 1000) / 10}`)
check('E08 the Luddite clock 1838 - 1811 = 27 and 1812 - 1811 = 1', 1838 - 1811 === 27 && 1812 - 1811 === 1, '27/1')
check('E09 Peterloo to repeal 1824 - 1819 = 5; Tolpuddle to Charter 1838 - 1834 = 4', 1824 - 1819 === 5 && 1838 - 1834 === 4, '5/4')
check('E10 the Combination illegality 1824 - 1800 = 24', 1824 - 1800 === 24, `${1824 - 1800}`)
check('E11 the Tolpuddle pardon 1836 - 1834 = 2', 1836 - 1834 === 2, `${1836 - 1834}`)
check('E12 the petition multiple 3.3/1.25 = 2.64', Math.round((3.3 / 1.25) * 100) / 100 === 2.64, `${Math.round((3.3 / 1.25) * 100) / 100}`)
check('E13 the adult inference 3,300,000 x 3 = 9,900,000', 3300000 * 3 === 9900000, `${3300000 * 3}`)
check('E14 the Charter to last petition 1848 - 1838 = 10; the claim gap 5,000,000 - 3,300,000 = 1,700,000', 1848 - 1838 === 10 && 5000000 - 3300000 === 1700000, '10/1,700,000')
check('E15 the international and the book 1864 - 1848 = 16, 1867 - 1848 = 19, 1883 - 1867 = 16', 1864 - 1848 === 16 && 1867 - 1848 === 19 && 1883 - 1867 === 16, '16/19/16')
check('E16 the Reform Acts 1867 - 1832 = 35, 1884 - 1867 = 17, 1884 - 1832 = 52', 1867 - 1832 === 35 && 1884 - 1867 === 17 && 1884 - 1832 === 52, '35/17/52')
check('E17 quiz key is [1,3,0,2,1]', JSON.stringify([1, 3, 0, 2, 1]) === JSON.stringify([1, 3, 0, 2, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh703?: Lesson } | null = null
  try { mod = await import('./part-wh703'); pcheck('P01 part file loads and exports lessonWh703', !!mod?.lessonWh703, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh703', false, String(e)) }
  const lesson = mod?.lessonWh703; if (!lesson) return

  // P02 quiz
  const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P02a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P02b quiz has exactly 5 items', quiz.items.length === 5, `${quiz.items.length}`)
    pcheck('P02c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P02d quiz keys are [1,3,0,2,1]', JSON.stringify(keys) === JSON.stringify([1, 3, 0, 2, 1]), JSON.stringify(keys))
    const tokens = ['Owen', 'Manifesto', '3.3', 'Peterloo', '1846']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ numeric containment)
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
  pcheck('P04d captions name the classical timeline', /classical timeline/.test(capJoin), '')
  pcheck('P04d captions name Owen\u2019s ledger', /owen.s ledger/.test(capJoin), '')
  pcheck('P04d captions name the protest ladder', /protest ladder/.test(capJoin), '')
  pcheck('P04d captions name the petition bars', /petition bars/.test(capJoin), '')
  pcheck('P04d captions name the manifesto-to-kapital span', /manifesto-to-kapital span/.test(capJoin), '')
  pcheck('P04d captions name the reform acts stair', /reform acts stair/.test(capJoin), '')
  pcheck('P04d captions name the 22-and-41 book bars', /22-and-41 book bars/.test(capJoin), '')
  pcheck('P04d captions name the 3.3 million petition bar', /3.3 million petition bar/.test(capJoin), '')
  pcheck('P04d captions name the 1848-to-1867 span bar', /1848-to-1867 span bar/.test(capJoin), '')
  pcheck('P04e no caption begins "Figure N."', [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])].every((c) => !/^figure\s*\d/i.test(c)), '')

  // P05 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P05 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P06 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P06a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck("P06b formula names include 'the book intervals'", names.includes('book intervals'), names)
  pcheck("P06c formula names include 'the petition ladder'", names.includes('petition ladder'), '')
  pcheck("P06d formula names include 'the manifesto-to-kapital span'", names.includes('manifesto-to-kapital span'), '')
  pcheck("P06e formula names include 'the reform acts stair'", names.includes('reform acts stair'), '')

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
  pcheck('P09e no caret in svg text', texts.every((t) => !t.includes('^')), '')
  pcheck('P09f no hyphen-minus directly before digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t)) ?? '')
  const dld = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const hexes = new Set<string>()
  for (const s of svgs) for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b/g)) hexes.add(m[0].toLowerCase())
  const offSvg = [...hexes].filter((h) => !dld.includes(h))
  pcheck('P09g only the 11 DLD slate hexes appear in svgs', offSvg.length === 0, offSvg.join(','))
  const strokes: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  pcheck('P09h all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  pcheck('P09i font sizes within 11-14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')

  // P12 the palette pin: every hex in the part FILE is one of the 11 DLD slate values
  try {
    const partText = readFileSync(new URL('./part-wh703.ts', import.meta.url), 'utf8')
    const fileHexes = (partText.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase())
    const offFile = [...new Set(fileHexes)].filter((h) => !dld.includes(h))
    pcheck('P12a every hex in the part file is one of the 11 DLD slate values', offFile.length === 0, offFile.join(','))
    pcheck('P12b the slate census is complete: all 11 values appear', dld.every((h) => fileHexes.includes(h)), `${new Set(fileHexes).size} distinct`)
  } catch (e) {
    pcheck('P12a every hex in the part file is one of the 11 DLD slate values', false, String(e))
  }

  // P13 math-span hygiene: no $$ inside spans, no raw $ outside spans
  const allStrings: string[] = []
  const collect = (v: unknown): void => {
    if (typeof v === 'string') { if (v.length > 0) allStrings.push(v) }
    else if (Array.isArray(v)) v.forEach(collect)
    else if (v && typeof v === 'object') Object.values(v).forEach(collect)
  }
  collect(lesson)
  const spans: string[] = []
  for (const s of allStrings) for (const m of s.matchAll(/\$[^$]*\$/g)) spans.push(m[0])
  pcheck('P13a no $$ inside math spans', spans.every((s) => !s.includes('$$')), spans.find((s) => s.includes('$$')) ?? '')
  const stripped = allStrings.map((s) => s.replace(/\$[^$]*\$/g, ''))
  const rawDollar = stripped.filter((s) => s.includes('$'))
  pcheck('P13b no raw $ outside math spans', rawDollar.length === 0, rawDollar[0]?.slice(0, 40) ?? '')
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
const e = report('wh703-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh703-pins', pins)
const fail = e.fail + p.fail
const wcNow = ((): number => {
  try {
    const m2 = pins.find((c) => c.name === 'P07 countLessonWords >= 6500')
    return m2 ? Number(m2.detail) : 0
  } catch { return 0 }
})()
console.log(`wh703 census: words ${wcNow} (floor 6500) | body figures = ${(await import('./part-wh703')).lessonWh703?.blocks.filter((b) => b.kind === 'figure').length} | quiz key = [1,3,0,2,1]`)
console.log(`wh703 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('wh703 RESULT: ALL GREEN')
