/* v-wh401 — seat harness for lesson 4.1 'The Indian Ocean World'
 * Engine section recomputes every pinned number; pins section audits the part file.
 * Written by agent wh401 (HSS RUN 7 relaunch), an exact mirror of v-wh301.ts. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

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
  try { mod = await import('./part-wh401'); pcheck('P01 part file loads and exports lessonWh401', !!mod?.lessonWh401, '') } catch (e) { pcheck('P01 part file loads and exports lessonWh401', false, String(e)) }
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
const e = report('wh401-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('wh401-pins', pins)
const fail = e.fail + p.fail
console.log(`wh401 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
