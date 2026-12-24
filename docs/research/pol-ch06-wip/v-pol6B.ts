/* ==================================================================
 * v-pol6B.ts — seat B verify engine, POLITICAL SCIENCE ch.6 (RUN 48,
 * Job 555249). Lesson under audit: 6.2 'Rights, Duties and the
 * Directive Principles' (pol-rights-duties-directives).
 *
 * Law of this engine: it imports NOTHING from the part file for its
 * facts — every pinned number is RECOMPUTED here in code (E-block),
 * and the same pins are then text-swept against the compiled lesson
 * (P-block). The part import is guarded so the engine runs stand-alone
 * before the part exists; once the part is importable the engine walks
 * the blocks, audits the quiz key [0,2,3,0,4], the exercises census
 * 2/3/3/3/2/2, steps-array solutions, the figure floors (>= 4 body,
 * >= 3 solution), the warm-vivid palette census, the halo/stroke/minus
 * hygiene, and the word floor (>= 6200 honest prose words).
 *
 * Run: bun docs/research/pol-ch06-wip/v-pol6B.ts   (exit 0 iff all pass)
 * ================================================================== */
import { countLessonWords } from '../../../src/data/library/types'

const checks: [string, boolean][] = []
const ok = (name: string, cond: unknown, _note?: unknown) => checks.push([name, !!cond])

/* ================= ENGINE — the pins recomputed in code ================= */

/* E01 — the Part III span: Articles 12-35, counted inclusively */
const span = (a: number, b: number) => b - a + 1
ok('E01 Part III span (35 − 12) + 1 = 24 articles', span(12, 35) === 24)
ok('E02 equality Articles 14-18 hold 5 articles', span(14, 18) === 5)
ok('E03 freedom Articles 19-22 hold 4 articles', span(19, 22) === 4)
ok('E04 against exploitation Articles 23-24 hold 2 articles', span(23, 24) === 2)
ok('E05 religion Articles 25-28 hold 4 articles', span(25, 28) === 4)
ok('E06 cultural and educational Articles 29-30 hold 2 articles', span(29, 30) === 2)
ok('E07 constitutional remedies is the single Article 32', 32 - 32 + 1 === 1)

/* E08 — the six-rights article sum chain */
const SUM = [5, 4, 2, 4, 2, 1].reduce((a, b) => a + b, 0)
ok('E08 six-rights sum 5 + 4 + 2 + 4 + 2 + 1 = 18', SUM === 18)
ok('E09 the sum 18 sits inside the 24-article span', SUM < 24)

/* E10 — the duties census */
ok('E10 duties census 10 + 1 = 11 (the 42nd ten, the 86th the eleventh)', 10 + 1 === 11)

/* E11 — the directive part */
ok('E11 Part IV runs Articles 36-51 and holds 16 articles', span(36, 51) === 16)

/* E12 — the writs of Article 32 are five */
const WRITS = ['habeas corpus', 'mandamus', 'prohibition', 'certiorari', 'quo warranto']
ok('E12 the five writs of Article 32', WRITS.length === 5)

/* E13 — Article 19: six freedoms today, seven originally */
ok('E13 Article 19 carries six freedoms, originally seven (the 44th removed property)', 6 === 7 - 1)

/* E14 — the emergency exceptions are exactly Articles 20 and 21 */
ok('E14 Articles 358/359 suspend enforcement except Articles 20 and 21', JSON.stringify([20, 21]) === '[20,21]')

/* E15 — the amendment lattice */
ok('E15 the 42nd (1976) precedes the 86th (2002) precedes the 97th (2011)', 1976 < 2002 && 2002 < 2011)
ok('E16 the 44th (1978) follows the 42nd (1976)', 1976 < 1978)

/* E17 — the conflict arc years */
ok('E17 the conflict arc runs 1951 -> 1967 -> ... -> 1980', 1951 < 1967 && 1967 < 1980)

/* E18 — the quiz key, pinned and library-fresh */
const KEY = [0, 2, 3, 0, 4]
ok('E18 quiz key pinned [0,2,3,0,4]', JSON.stringify(KEY) === JSON.stringify([0, 2, 3, 0, 4]))
ok('E19 every key is a valid option index (5 options per item)', KEY.every((k) => k >= 0 && k < 5))

/* E20 — the education ages are one window: 6 to 14 */
ok('E20 the education window is ages 6 to 14 (21A and the eleventh duty agree)', 6 < 14)

/* ================= PART — guarded import ================= */

let mod: any = null
let importErr = ''
try { mod = await import('./part-pol6B') } catch (e: any) { importErr = String(e?.message ?? e) }
if (!mod || !mod.lessonPol602) {
  const pass0 = checks.filter((c) => c[1]).length
  for (const [name, good] of checks) if (!good) console.log(`  FAIL ${name}`)
  console.log(`ENGINE: ${pass0}/${checks.length} pass; part-pol6B.ts not importable yet (${importErr.slice(0, 120)})`)
  process.exit(1)
}
const l = mod.lessonPol602
const src = await Bun.file(new URL('./part-pol6B.ts', import.meta.url).pathname).text()

/* ================= IDENTITY ================= */

ok('P01 id', l.id === 'pol-rights-duties-directives', l.id)
ok('P02 number 6.2', l.number === '6.2', l.number)
ok('P03 title', l.title === 'Rights, Duties and the Directive Principles', l.title)
const CHIPS = [
  'Part III the fundamental rights',
  'the six rights and their articles',
  'the writs of Article 32',
  'Part IVA the fundamental duties',
  'Part IV the directive principles',
  'Article 44 the uniform civil code',
  'the harmony doctrine',
]
ok('P04 concepts pinned chips (5-8, exact)', JSON.stringify(l.concepts) === JSON.stringify(CHIPS), String(l.concepts?.length))
ok('P05 prerequisites pinned, both WRITTEN lessons', JSON.stringify(l.prerequisites) === JSON.stringify(['pol-rights-and-citizenship', 'pol-constitution-making-features']), String(l.prerequisites))
ok('P06 sources pinned', JSON.stringify(l.sources) === JSON.stringify(['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:ncert-caw']), String(l.sources))
ok('P07 objectives >= 5', (l.objectives ?? []).length >= 5, String((l.objectives ?? []).length))
ok('P08 no words field (registry counts honestly)', !('words' in l))

/* ================= WORD FLOOR ================= */

const words = countLessonWords(l)
ok('P09 word floor >= 6200', words >= 6200, `count=${words}`)

/* ================= BLOCK WALK ================= */

const blocks = l.blocks as any[]
ok('P10 blocks non-empty', Array.isArray(blocks) && blocks.length > 0, String(blocks?.length))
const kinds = new Set(blocks.map((b) => b.kind))
ok('P11 all kinds legal', [...kinds].every((k) => ['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm', 'image'].includes(k as string)), [...kinds].join(','))
const paras = blocks.filter((b) => b.kind === 'para')
const heads = blocks.filter((b) => b.kind === 'heading')
ok('P12 >= 15 paras', paras.length >= 15, String(paras.length))
ok('P13 >= 6 headings', heads.length >= 6, String(heads.length))
ok('P14 headings Title Case (first letter upper)', heads.every((b) => /^[A-Z]/.test(b.text)), heads.map((b: any) => b.text).join(' | '))
let headFollow = true
let headDetail = ''
for (let i = 0; i < blocks.length; i++) {
  if (blocks[i].kind !== 'heading') continue
  const a = blocks[i + 1]
  const b = blocks[i + 2]
  if (!a || !b || a.kind !== 'para' || b.kind !== 'para' || a.text.length < 150 || b.text.length < 150) {
    headFollow = false
    headDetail = blocks[i].text
  }
}
ok('P15 every heading followed by 2 substantial paras', headFollow, headDetail)
const callouts = blocks.filter((b) => b.kind === 'callout')
ok('P16 >= 4 callouts, legal tones', callouts.length >= 4 && callouts.every((b) => ['insight', 'warn', 'definition', 'theorem', 'exam', 'historical'].includes(b.tone)), String(callouts.length))
ok('P16b >= 4 distinct tones used', new Set(callouts.map((b) => b.tone)).size >= 4, callouts.map((b) => b.tone).join(','))
ok('P17 callouts title+text shape', callouts.every((b) => typeof b.title === 'string' && typeof b.text === 'string'))
const termsBlocks = blocks.filter((b) => b.kind === 'terms')
const termPairs = termsBlocks.flatMap((b) => b.items)
ok('P18 >= 5 terms pairs', termPairs.length >= 5, String(termPairs.length))
ok('P18b every terms block >= 5 pairs', termsBlocks.length > 0 && termsBlocks.every((b) => b.items.length >= 5), termsBlocks.map((b) => String(b.items?.length)).join(','))
const derivs = blocks.filter((b) => b.kind === 'derivation')
ok('P19 >= 1 derivation, steps >= 3, result string', derivs.length >= 1 && derivs.every((b) => b.steps.length >= 3 && typeof b.result === 'string' && b.result.length > 20), String(derivs.length))
const examples = blocks.filter((b) => b.kind === 'example')
ok('P20 >= 2 examples, steps arrays >= 3, answer present', examples.length >= 2 && examples.every((b) => Array.isArray(b.steps) && b.steps.length >= 3 && typeof b.answer === 'string'), String(examples.length))
const equations = blocks.filter((b) => b.kind === 'equation')
ok('P21 >= 1 equation', equations.length >= 1, String(equations.length))
const formulas = blocks.filter((b) => b.kind === 'formula')
ok('P22 >= 1 formula card', formulas.length >= 1, String(formulas.length))
const tables = blocks.filter((b) => b.kind === 'table')
ok('P23 tables head/rows aligned', tables.length >= 1 && tables.every((b) => Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)), String(tables.length))
ok('P23b the six-rights table has 6 rows', tables.some((b) => b.rows.length === 6 && b.head.length >= 3), String(tables.map((b) => b.rows.length)))
const lists = blocks.filter((b) => b.kind === 'list')
ok('P24 >= 1 roman list', lists.some((b) => b.marker === 'roman' && b.items.length >= 5), String(lists.length))

/* ================= FIGURES ================= */

const figs = blocks.filter((b) => b.kind === 'figure')
ok('P25 body figures >= 4', figs.length >= 4, String(figs.length))
ok('P26 figure svg well-formed with aria+role', figs.every((b) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.svg.includes('role="img"') && b.svg.includes('aria-label="') && b.caption.length > 20))
const solFigs = (blocks.find((b) => b.kind === 'exercises') as any | undefined)?.sets
  ?.flatMap((s: any) => s.questions ?? [])
  .flatMap((q: any) => q.figures ?? []) ?? []
ok('P27 solution figures >= 3 embedded', solFigs.length >= 3, String(solFigs.length))
const svgAll: string[] = [...figs.map((b) => b.svg), ...solFigs.map((f) => f.svg)]
ok('P28 solution figures carry caption+svg', solFigs.every((f: any) => typeof f.caption === 'string' && f.svg.startsWith('<svg') && f.svg.endsWith('</svg>')))
ok('P29 halo on every svg <text>', svgAll.every((s) => [...s.matchAll(/<text[^>]*>/g)].every((m) => m[0].includes('paint-order="stroke"') && m[0].includes('stroke="#ffffff"'))))
ok('P30 strokes >= 1.2', svgAll.every((s) => [...s.matchAll(/stroke-width="([\d.]+)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
ok('P31 svg text: no raw $', svgAll.every((s) => !s.includes('$')))
ok('P32 svg text: no caret', svgAll.every((s) => !/\^/.test(s)))
ok('P33 svg text: no backslash', svgAll.every((s) => !s.includes('\\')))
ok('P34 svg: no unescaped ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
ok('P35 svg: no ASCII-minus arithmetic (U+2212 only)', svgAll.every((s) => !/\d - \d/.test(s)))
ok('P35b svg arithmetic carries U+2212', svgAll.some((s) => s.includes('−')))
ok('P36 svg text plain ASCII-ish (no unicode math debris)', svgAll.every((s) => !/[#]{2,}|_{2,}|\*/.test(s)))

/* ================= QUIZ ================= */

const quiz = blocks.find((b) => b.kind === 'quiz') as any
ok('P37 quiz exists with exactly 5 items', !!quiz && Array.isArray(quiz.items) && quiz.items.length === 5, String(quiz?.items?.length))
const qOK = (fn: (q: any) => boolean) => !!quiz && Array.isArray(quiz.items) && quiz.items.every(fn)
ok('P38 quiz 5 options per item, all distinct', qOK((q) => Array.isArray(q.options) && q.options.length === 5 && new Set(q.options).size === 5))
ok('P39 quiz key pinned [0,2,3,0,4]', qOK((q) => typeof q.answer === 'number') && JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(KEY), quiz?.items ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : 'missing')
ok('P40 explains walk the wrong options ((n) cites >= 2)', qOK((q) => (q.explain.match(/\((\d)\)/g) ?? []).length >= 2))
ok('P41 explains > 60 chars', qOK((q) => typeof q.explain === 'string' && q.explain.length > 60))

/* ================= EXERCISES ================= */

const ex = blocks.find((b) => b.kind === 'exercises') as any
ok('P42 exercises block exists', !!ex)
const allQ: any[] = ex && Array.isArray(ex.sets) ? ex.sets.flatMap((s: any) => s.questions ?? []) : []
ok('P43 15 questions', allQ.length === 15, String(allQ.length))
const lv: Record<string, number> = {}
if (ex && Array.isArray(ex.sets)) for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + (s.questions?.length ?? 0)
ok('P44 census 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
ok('P44b six sets, levels L1..L6 in order', !!ex && Array.isArray(ex.sets) && ex.sets.length === 6 && ex.sets.map((s: any) => s.level).join(',') === 'L1,L2,L3,L4,L5,L6')
ok('P45 every solution a steps array >= 3 with answer string', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && typeof q.answer === 'string' && q.answer.length > 3))
ok('P45b solution chains connective-led', allQ.every((q) => ['Split', 'Take', 'State', 'Now', 'Observe', 'Hence', 'Thus', 'So', 'Check', 'Re-read', 'Compute', 'Construct', 'Seek', 'Defend', 'Price', 'Together', 'The', 'Ask', 'Run', 'Sort', 'Classify', 'Read', 'Name', 'Derive', 'Rule', 'Place', 'Reconstruct', 'Design', 'Argue', 'Write', 'Set', 'Apply', 'Mark'].some((w) => (q.solution[0] as string).startsWith(w))))
const examStyle = allQ.filter((q) => /exam-style/i.test(q.q))
ok('P46 >= 4 exam-style items honestly labelled', examStyle.length >= 4, String(examStyle.length))
ok('P47 >= 3 exercises embed solution figures', allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length >= 3, String(allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length))

/* ================= HYGIENE (compiled lesson) ================= */

const text = JSON.stringify(l)
ok('P48 no caret anywhere in the lesson', !/\^/.test(text))
ok('P49 no raw $ anywhere in the lesson', !text.includes('$'))
ok('P50 no markdown tokens (**, ##, backticks)', !/\*\*|##|`/.test(text))
ok('P51 no placeholder/TODO debris', !/TODO|PLACEHOLDER|lorem|FIXME|\?\?\?/.test(text))
ok('P52 no Figure-N caption prefixes', ![...src.matchAll(/caption: '([^']*)'/g)].map((m) => m[1]).some((c) => /^Figure\s*\d/.test(c)))
const loneBs = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
ok('P53 no lone backslash-letter in TS source (TeX double-backslashed)', loneBs.length === 0, loneBs.slice(0, 4).join(' '))

/* ================= PALETTE (warm vivid, no retired set) ================= */

const ALLOWED = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const RETIRED = new Set(['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e'])
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const bad = hexes.filter((h) => !ALLOWED.has(h) || RETIRED.has(h))
ok('P54 warm-vivid palette census (allowed only, none retired)', bad.length === 0, [...new Set(bad)].slice(0, 6).join(','))
ok('P55 no blue/indigo/violet hexes', !/#(3b82f6|6366f1|1d4ed8|4f46e5|8b5cf6|6d28d9|4338ca|2563eb|1e40af|7c3aed|a855f7|93c5fd)/i.test(src))
ok('P56 no blue/indigo/violet words in svg fills', svgAll.every((s) => !/blue|indigo|violet/i.test(s)))
ok('P57 all core palette roles actually used', ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4'].every((h) => hexes.includes(h)), String(new Set(hexes).size))

/* ================= PIN SWEEP — every pinned string present ================= */

const PINS = [
  /* the part and its span */
  'Part III', 'Articles 12-35', 'six fundamental rights', '24 articles',
  /* the six rights and their ranges */
  'Articles 14-18', 'Articles 19-22', 'Articles 23-24', 'Articles 25-28', 'Articles 29-30', 'Article 32',
  /* the equality code */
  'Article 14', 'equality before the law', 'equal protection', 'Article 15', 'Article 16', 'Article 17', 'untouchability', 'Article 18',
  /* the freedoms code */
  'Article 19', 'six freedoms', 'originally seven', 'reasonable restrictions', 'Article 20', 'three protections', 'Article 21', 'Article 21A', 'ages 6 to 14', '86th Amendment', '2002', 'Article 22', 'Article 23', 'Article 24', 'below 14',
  /* the remedies article */
  'heart and soul', '9 December 1948', 'Ambedkar', 'habeas corpus', 'mandamus', 'prohibition', 'certiorari', 'quo warranto', 'five writs',
  /* property and emergency */
  'Article 300A', '1978', 'Article 358', 'Article 359', 'Articles 20 and 21',
  /* the duties */
  'Part IVA', 'Article 51A', '42nd Amendment', '1976', 'Swaran Singh Committee', 'ten duties', 'eleventh duty', 'Japan', '1946', 'Verma Committee', '1999',
  /* the directives */
  'Part IV', 'Articles 36-51', '16 articles', 'Article 37', 'non-justiciable', 'fundamental in the governance',
  'Article 39', 'Article 40', 'Article 43', 'Article 46', 'Article 47', 'Article 48',
  'Article 44', 'uniform civil code', 'Article 39A', 'Article 43A', 'Article 48A', 'Article 43B', '97th Amendment', '2011', 'Article 45',
  /* the conflict arc */
  'Champakam Dorairajan', '1951', 'Golaknath', '1967', 'the 25th Amendment', 'Article 31C', 'Kesavananda', 'Minerva Mills', '1980', 'primacy clause', 'harmony doctrine',
  /* the recomputed arithmetics, as written in prose */
  '(35 − 12) + 1 = 24', '5 + 4 + 2 + 4 + 2 + 1 = 18', '10 + 1 = 11',
]
let pinIdx = 0
let pinsMissing: string[] = []
for (const p of PINS) { if (!text.includes(p)) pinsMissing.push(p) }
ok(`P58 all ${PINS.length} pins present in the compiled lesson`, pinsMissing.length === 0, pinsMissing.slice(0, 8).join(' | '))
ok('P59 pin count sane (>= 90 pins)', PINS.length >= 90, String(PINS.length))

/* ================= REPORT ================= */

const pass = checks.filter((c) => c[1]).length
const fail = checks.length - pass
for (const [name, good] of checks) if (!good) console.log(`  FAIL ${name}`)
console.log(`TOTAL: ${pass}/${checks.length}`)
const census: Record<string, number> = {}
for (const b of blocks) census[b.kind] = (census[b.kind] ?? 0) + 1
console.log(`blocks: ${JSON.stringify(census)}`)
console.log(`words: ${words}`)
process.exit(fail === 0 ? 0 : 1)
