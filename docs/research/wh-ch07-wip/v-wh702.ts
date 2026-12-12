/* v-wh702 — seat harness for lesson 7.2 'The Factory World and Its Cities'
 * Engine section recomputes every number; pins section audits the part file. */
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
check('E01 the machine-to-law gap 1833 - 1771 = 62', 1833 - 1771 === 62, `${1833 - 1771}`)
check('E02 the 9-13 band 48 / 8 = 6 (8 h/day over six days)', 48 / 8 === 6, `${48 / 8}`)
check('E03 the Chadwick gaps 52 - 38 = 14 and 38 - 17 = 21', 52 - 38 === 14 && 38 - 17 === 21, `${52 - 38}/${38 - 17}`)
check('E04 the Liverpool gap 35 - 15 = 20', 35 - 15 === 20, `${35 - 15}`)
check('E05 the sanitary calendar 1848 - 1842 = 6, epidemics 1832-1831 and 1849-1848', 1848 - 1842 === 6 && 1832 - 1831 === 1 && 1849 - 1848 === 1, `${1848 - 1842}`)
check('E06 the Manchester stair 300000/75000 = 4, 600000 = 2 x 300000', 300000 / 75000 === 4 && 600000 === 2 * 300000, `${300000 / 75000}`)
check('E07 the borough gap 1838 - 1801 = 37', 1838 - 1801 === 37, `${1838 - 1801}`)
check('E08 the census doubling 17922768/9000000 ~ 2.0', Math.round((17922768 / 9000000) * 10) / 10 === 2.0, `${Math.round((17922768 / 9000000) * 10) / 10}`)
check('E09 the Exhibition span 30+30+31+31+30+15 = 167', 30 + 30 + 31 + 31 + 30 + 15 === 167, `${30 + 30 + 31 + 31 + 30 + 15}`)
check('E10 the one-third share 6039722/17922768 ~ 33.7 percent', Math.round((6039722 / 17922768) * 1000) / 10 === 33.7, `${Math.round((6039722 / 17922768) * 1000) / 10}`)
check('E11 the shilling share 4500000/6039722 ~ 74.5 percent', Math.round((4500000 / 6039722) * 1000) / 10 === 74.5, `${Math.round((4500000 / 6039722) * 1000) / 10}`)
check('E12 the counted days 6039722/42831 ~ 141', Math.round(6039722 / 42831) === 141, `${Math.round(6039722 / 42831)}`)
check('E13 the glass conversion 92000/4000 = 23 acres', 92000 / 4000 === 23, `${92000 / 4000}`)
check('E14 quiz key is [0,2,1,0,3]', JSON.stringify([0, 2, 1, 0, 3]) === JSON.stringify([0, 2, 1, 0, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonWh702?: Lesson } | null = null
  try { mod = await import('./part-wh702'); pcheck('P01 part file loads and exports lessonWh702', !!mod?.lessonWh702, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh702', false, String(e)) }
  const lesson = mod?.lessonWh702; if (!lesson) return
  let solFigs = 0
  let quizKey = 'missing'

  pcheck('P01b identity: id/number/title exact', lesson.id === 'wh-factory-world-and-its-cities' && lesson.number === '7.2' && lesson.title === 'The Factory World and Its Cities', `${lesson.id} ${lesson.number}`)
  pcheck('P01c 8 concepts and 6 objectives', lesson.concepts.length === 8 && (lesson.objectives?.length ?? 0) === 6, `${lesson.concepts.length}/${lesson.objectives?.length}`)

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
    pcheck('P02d quiz keys are [0,2,1,0,3]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 0, 3]), JSON.stringify(keys))
    quizKey = JSON.stringify(keys)
    const tokens = ['Chadwick', '48', 'Snow', '1851', 'Exhibition']
    tokens.forEach((t, i) => pcheck(`P02e item ${i + 1} correct option contains '${t}'`, !!quiz.items[i] && quiz.items[i].options[quiz.items[i].answer].toLowerCase().includes(t.toLowerCase()), quiz.items[i] ? quiz.items[i].options[quiz.items[i].answer] : 'missing'))
    pcheck('P02f every explain >= 60 chars', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
  }

  // P03 exercises (+ answer-containment)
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
    pcheck('P03f answer-containment (answer digits appear in solution)', bad.length === 0, bad.slice(0, 3).join(' | '))
    let exFigs = 0
    for (const s of ex.sets) for (const q of s.questions) exFigs += (q.figures ?? []).length
    solFigs = exFigs
    pcheck('P03g exercise-solution figures >= 3', exFigs >= 3, `${exFigs}`)
    const capJoin = ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))).join(' ').toLowerCase()
    pcheck('P03h captions name the 48 ÷ 8 = 6 days bar', /48 ÷ 8 = 6 days bar/.test(capJoin), '')
    pcheck('P03i captions name the 14-and-21 gap ladder', /14-and-21 gap ladder/.test(capJoin), '')
    pcheck('P03j captions name the one-third bar', /one-third bar/.test(capJoin), '')
  }

  // P04 terms
  const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: Array<{ term: string; def: string }> } | undefined
  pcheck('P04 terms block with >= 8 items', !!terms && terms.items.length >= 8, terms ? `${terms.items.length}` : 'missing')

  // P05 formulas
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ name: string; latex: string; note?: string }>
  pcheck('P05a >= 4 formula cards', formulas.length >= 4, `${formulas.length}`)
  const names = formulas.map((f) => f.name).join(' ').toLowerCase()
  pcheck('P05b formula names include the act\u2019s three bands', names.includes('three bands'), names)
  pcheck('P05c formula names include the age-at-death gaps', names.includes('age-at-death gaps'), '')
  pcheck('P05d formula names include the doubling stair', names.includes('doubling stair'), '')
  pcheck('P05e formula names include the one-third census', names.includes('one-third census'), '')

  // P06 words
  const wc = countLessonWords(lesson)
  pcheck('P06 countLessonWords >= 6000', wc >= 6000, `${wc}`)

  // P07 body figures
  const figBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P07 body figure blocks >= 6', figBlocks.length >= 6, `${figBlocks.length}`)
  console.log(`  info: countLessonWords = ${wc} words | body figures = ${figBlocks.length} | solution figures = ${solFigs} | quiz key = ${quizKey}`)

  // P08 SVG laws
  const svgs: string[] = [
    ...figBlocks.map((f) => f.svg),
    ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))) : []),
  ]
  pcheck('P08a svg count >= 9', svgs.length >= 9, `${svgs.length}`)
  pcheck('P08b every svg root has role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label=') && s.includes('viewBox="0 0')), '')
  const texts: string[] = []
  for (const s of svgs) for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) texts.push(m[1])
  pcheck('P08c no $ in svg text', texts.every((t) => !t.includes('$')), texts.find((t) => t.includes('$')) ?? '')
  pcheck('P08d no backslash in svg text', texts.every((t) => !t.includes('\\')), '')
  pcheck('P08e no caret in svg text', texts.every((t) => !t.includes('^')), texts.find((t) => t.includes('^')) ?? '')
  pcheck('P08f no hyphen-minus directly before digit in svg text', texts.every((t) => !/-\s?\d/.test(t)), texts.find((t) => /-\s?\d/.test(t)) ?? '')
  const dld = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const svgHexes = new Set<string>()
  for (const s of svgs) for (const m of s.matchAll(/#[0-9a-fA-F]{6}\b/g)) svgHexes.add(m[0].toLowerCase())
  const offSvg = [...svgHexes].filter((h) => !dld.includes(h))
  pcheck('P08g only the 11 DLD slate hexes appear in svgs', offSvg.length === 0, offSvg.join(','))
  const strokes: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) strokes.push(parseFloat(m[1]))
  pcheck('P08h all stroke-widths >= 1.2', strokes.every((w) => w >= 1.2), `${Math.min(...strokes, 99)}`)
  const fonts: number[] = []
  for (const s of svgs) for (const m of s.matchAll(/font-size="([\d.]+)"/g)) fonts.push(parseFloat(m[1]))
  pcheck('P08i font sizes within 11 to 14.5', fonts.every((f) => f >= 11 && f <= 14.5), `${Math.min(...fonts, 99)}..${Math.max(...fonts, 0)}`)

  // P09 caption law
  const caps = [...figBlocks.map((f) => f.caption), ...(ex ? ex.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))) : [])]
  pcheck('P09 no caption begins "Figure N."', caps.every((c) => !/^figure\s*\d/i.test(c)), '')

  // P10 prerequisites + sources exact
  pcheck('P10a prerequisites exactly [wh-why-britain-first]', JSON.stringify(lesson.prerequisites ?? []) === JSON.stringify(['wh-why-britain-first']), JSON.stringify(lesson.prerequisites ?? []))
  pcheck('P10b sources exactly [wh-web-factories, wh-ncert-canon, wh-survey-ground]', JSON.stringify(lesson.sources ?? []) === JSON.stringify(['wh-web-factories', 'wh-ncert-canon', 'wh-survey-ground']), JSON.stringify(lesson.sources ?? []))

  // P11 the exercises block is the lesson's LAST block
  const lastBlock = lesson.blocks[lesson.blocks.length - 1]
  pcheck('P11 the exercises block is the lesson\u2019s LAST block', !!lastBlock && lastBlock.kind === 'exercises', lastBlock ? lastBlock.kind : 'missing')

  // P12 the palette pin: every hex in the part FILE is one of the 11 DLD slate values
  try {
    const partText = readFileSync(new URL('./part-wh702.ts', import.meta.url), 'utf8')
    const fileHexes = [...partText.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
    const offFile = [...new Set(fileHexes)].filter((h) => !dld.includes(h))
    pcheck('P12a every hex in the part file is one of the 11 DLD slate values', offFile.length === 0, offFile.join(','))
    pcheck('P12b the slate census is complete: all 11 values appear', dld.every((h) => fileHexes.includes(h)), `${new Set(fileHexes).size} distinct`)
  } catch (e) {
    pcheck('P12a every hex in the part file is one of the 11 DLD slate values', false, String(e))
  }

  // P13 math-span hygiene: no raw $ outside $...$ spans, no $$ inside spans
  const collect = (v: unknown): void => { if (typeof v === 'string') pushS(v); else if (Array.isArray(v)) v.forEach(collect); else if (v && typeof v === 'object') Object.values(v).forEach(collect) }
  collect(lesson)
  const spans: string[] = []
  for (const s of allStrings) for (const m of s.matchAll(/\$[^$]*\$/g)) spans.push(m[0])
  pcheck('P13a no $$ inside math spans', spans.every((s) => !s.includes('$$')), spans.find((s) => s.includes('$$')) ?? '')
  const rawDollar = allStrings.filter((s) => s.replace(/\$[^$]*\$/g, '').includes('$'))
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
const e = report('wh702-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh702-pins', pins)
const fail = e.fail + p.fail
console.log(`wh702 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
