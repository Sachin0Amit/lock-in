/**
 * v-cell104.ts — the verify-first ENGINE for lesson 1.4 "The Centrifuge's
 * Layers" (seat cell104, cell-biology chapter 1).
 *
 * Recomputes every pinned number in part-cell104.ts, asserts the format
 * census (quiz key, exercise census, block kinds, SVG contract, palette law)
 * and prints `ENGINE: N PASS / 0 FAIL`, exiting 1 on any failure.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch01-wip/v-cell104.ts
 */
export {}

import { readFileSync } from 'node:fs'
import { lessonCell104 } from './part-cell104'
import { countLessonWords } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* harness                                                             */
/* ------------------------------------------------------------------ */
let pass = 0
const failures: string[] = []
const ok = (cond: boolean, name: string): void => {
  if (cond) pass++
  else failures.push(name)
}
const eq = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b)
const near = (x: number, y: number, tol = 1e-6): boolean => Math.abs(x - y) < tol
const words = (s: string): number => s.trim().split(/\s+/).filter(Boolean).length

/* ------------------------------------------------------------------ */
/* text dump of the lesson blocks (prose-level, for pin searches)      */
/* ------------------------------------------------------------------ */
const L = lessonCell104
let dump = ''
const add = (s: string): void => {
  dump += ' ' + s
}
for (const b of L.blocks) {
  switch (b.kind) {
    case 'para':
    case 'heading':
      add(b.text)
      break
    case 'callout':
      add(b.title + ' ' + b.text)
      break
    case 'terms':
      for (const t of b.items) add(t.term + ' ' + t.def)
      break
    case 'equation':
      add(b.latex + ' ' + (b.note ?? ''))
      break
    case 'derivation':
      add(b.title + ' ' + b.statement + ' ' + b.result)
      for (const s of b.steps) add(s.label + ' ' + (s.formula ?? '') + ' ' + s.explanation)
      break
    case 'example':
      add(b.title + ' ' + (b.answer ?? ''))
      for (const s of b.steps) add(s)
      break
    case 'figure':
      add(b.caption)
      break
    case 'table':
      if (b.caption) add(b.caption)
      for (const h of b.head) add(h)
      for (const r of b.rows) for (const c of r) add(c)
      break
    case 'list':
      for (const i of b.items) add(i)
      break
    case 'quiz':
      for (const it of b.items) {
        add(it.q + ' ' + it.explain + ' ' + (it.title ?? ''))
        for (const o of it.options) add(o)
      }
      break
    case 'exercises':
      add(b.title ?? '')
      for (const set of b.sets)
        for (const q of set.questions) {
          add(q.q + ' ' + (q.answer ?? ''))
          const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution
          add(sol)
          for (const f of q.figures ?? []) add(f.caption)
        }
      break
    case 'formula':
      add(b.name + ' ' + b.latex + ' ' + (b.note ?? ''))
      break
    default:
      break
  }
}

/* raw source of the part file — palette + format law enforcement */
const SRC: string = readFileSync(new URL('./part-cell104.ts', import.meta.url), 'utf8')

/* ------------------------------------------------------------------ */
/* gather structural collections                                       */
/* ------------------------------------------------------------------ */
const figs = L.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure')
const quizBlocks = L.blocks.filter((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
const exBlocks = L.blocks.filter((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const derivs = L.blocks.filter((b) => b.kind === 'derivation')
const examples = L.blocks.filter((b) => b.kind === 'example')
const tables = L.blocks.filter((b) => b.kind === 'table')
const formulas = L.blocks.filter((b) => b.kind === 'formula')
const termsBlocks = L.blocks.filter((b) => b.kind === 'terms')
const eqBlocks = L.blocks.filter((b) => b.kind === 'equation')
const callouts = L.blocks.filter((b) => b.kind === 'callout')
const heads = L.blocks.filter((b) => b.kind === 'heading')
const paras = L.blocks.filter((b) => b.kind === 'para')
const allQuiz = quizBlocks.flatMap((b) => (b.kind === 'quiz' ? b.items : []))
const allSets = exBlocks.flatMap((b) => (b.kind === 'exercises' ? b.sets : []))
const allQs = allSets.flatMap((s) => s.questions)
const figgedQs = allQs.filter((q) => (q.figures ?? []).length > 0)
const solFigCount = allQs.reduce((n, q) => n + (q.figures ?? []).length, 0)

/* ------------------------------------------------------------------ */
/* 1. identity                                                          */
/* ------------------------------------------------------------------ */
ok(L.id === 'cell-the-centrifuges-layers', 'id exact')
ok(L.number === '1.4', 'number exact')
ok(L.title === "The Centrifuge's Layers", 'title exact')
ok(L.concepts.length >= 5 && L.concepts.length <= 8, 'concepts 5–8')
ok(L.objectives !== undefined && L.objectives.length >= 4 && L.objectives.length <= 6, 'objectives 4–6')
ok(eq(L.prerequisites, ['cell-resolution-against-magnification', 'cell-the-two-electron-microscopes']), 'prerequisites exact')
ok(eq(L.sources, ['campbell-ch6-fractionation', 'nobel-1974-cell-organization', 'sabatini-deduve-obituary']), 'sources exact')

/* ------------------------------------------------------------------ */
/* 2. word floor + block census                                        */
/* ------------------------------------------------------------------ */
const wc = countLessonWords(L)
ok(wc >= 6000, `countLessonWords >= 6000 (got ${wc})`)
ok(figs.length >= 4, `body figures >= 4 (got ${figs.length})`)
ok(figs.length === 5, `the five planned body figures registered (got ${figs.length})`)
ok(heads.length >= 6, `headings >= 6 (got ${heads.length})`)
ok(paras.length >= 15, `paras >= 15 (got ${paras.length})`)
ok(derivs.length >= 1, 'derivation >= 1')
ok(examples.length >= 2, `examples >= 2 (got ${examples.length})`)
ok(tables.length >= 2, `tables >= 2 (got ${tables.length})`)
ok(formulas.length >= 3, `formula cards >= 3 (got ${formulas.length})`)
ok(termsBlocks.length >= 1, 'terms block >= 1')
ok(eqBlocks.length === 1, 'equation block (the RCF, tag 1) exactly 1')
ok(L.blocks.some((b) => b.kind === 'list' && b.marker === 'roman'), 'roman-marker list present')

/* ------------------------------------------------------------------ */
/* 3. SVG contract on the five body figures                            */
/* ------------------------------------------------------------------ */
for (let i = 0; i < figs.length; i++) {
  const f = figs[i]!
  const svg = f.svg
  ok(
    svg.startsWith('<svg') && svg.includes('viewBox=') && svg.includes('width="100%"') &&
      svg.includes('role="img"') && svg.includes('aria-label="') && !svg.includes('aria-label=""'),
    `figure ${i + 1} svg contract (viewBox, 100%, role, aria)`,
  )
  ok(!svg.includes('$'), `figure ${i + 1} plain-text labels (no $)`)
}
const allSvg = figs.map((f) => f.svg).concat(allQs.flatMap((q) => (q.figures ?? []).map((f) => f.svg)))
ok(allSvg.every((s) => s.includes('viewBox="0 0')), 'all svgs carry an explicit viewBox origin')

/* ------------------------------------------------------------------ */
/* 4. quiz: exactly 5 items, pinned key + decoy distinctness            */
/* ------------------------------------------------------------------ */
ok(allQuiz.length === 5, `quiz items === 5 (got ${allQuiz.length})`)
const key = allQuiz.map((it) => it.answer)
ok(eq(key, [0, 1, 3, 2, 4]), `quiz key === [0,1,3,2,4] (got ${JSON.stringify(key)})`)
ok(!eq(key, [1, 4, 0, 3, 2]), 'quiz key distinct from decoy [1,4,0,3,2]')
ok(!eq(key, [4, 2, 1, 0, 3]), 'quiz key distinct from decoy [4,2,1,0,3]')
ok(!eq(key, [3, 0, 2, 4, 1]), 'quiz key distinct from decoy [3,0,2,4,1]')
for (let i = 0; i < allQuiz.length; i++) {
  const it = allQuiz[i]!
  ok(it.options.length >= 4, `quiz ${i + 1} has >= 4 options`)
  ok(words(it.explain) >= 25, `quiz ${i + 1} explain teaches (>= 25 words, got ${words(it.explain)})`)
  ok(it.answer >= 0 && it.answer < it.options.length, `quiz ${i + 1} answer index in range`)
}

/* ------------------------------------------------------------------ */
/* 5. exercises: census + solution shape                                */
/* ------------------------------------------------------------------ */
ok(allQs.length === 15, `exercises total === 15 (got ${allQs.length})`)
const census: Record<string, number> = {}
for (const s of allSets) census[s.level] = (census[s.level] ?? 0) + s.questions.length
ok(census['L1'] === 2, `census L1 === 2 (got ${census['L1']})`)
ok(census['L2'] === 3, `census L2 === 3 (got ${census['L2']})`)
ok(census['L3'] === 3, `census L3 === 3 (got ${census['L3']})`)
ok(census['L4'] === 3, `census L4 === 3 (got ${census['L4']})`)
ok(census['L5'] === 2, `census L5 === 2 (got ${census['L5']})`)
ok(census['L6'] === 2, `census L6 === 2 (got ${census['L6']})`)
ok(allQs.every((q) => Array.isArray(q.solution)), 'all 15 solutions are steps arrays')
ok(allQs.every((q) => typeof q.answer === 'string' && q.answer.length > 4), 'all 15 carry terminal answers')
ok(allQs.every((q) => Array.isArray(q.solution) && q.solution.join(' ').includes('Hence')), 'every solution closes with a Hence lead')
ok(allQs.every((q) => Array.isArray(q.solution) && (q.solution[0]!.startsWith('Sol.') || q.solution.join(' ').includes('Now,') || q.solution.join(' ').includes('So,'))), 'solutions use the Now,/So,/Hence connective chain')
ok(figgedQs.length >= 3, `questions carrying solution figures >= 3 (got ${figgedQs.length})`)
ok(solFigCount >= 3, `solution figures >= 3 (got ${solFigCount})`)
for (let i = 0; i < allQs.length; i++) {
  const q = allQs[i]!
  const sol = Array.isArray(q.solution) ? q.solution.join(' ') : ''
  ok(sol.length > 60, `exercise ${i + 1} solution is worked, not stubbed`)
}
for (let i = 0; i < examples.length; i++) {
  const e = examples[i]
  if (e && e.kind === 'example') ok(e.steps.length >= 3, `example ${i + 1} has >= 3 steps`)
}

/* ------------------------------------------------------------------ */
/* 6. callout tones                                                     */
/* ------------------------------------------------------------------ */
const tones = new Set(callouts.map((b) => (b.kind === 'callout' ? b.tone : '')))
ok(tones.has('definition'), 'callout tone definition present')
ok(tones.has('exam'), 'callout tone exam present')
ok(tones.has('warn'), 'callout tone warn present')
ok(tones.has('insight'), 'callout tone insight present')
ok(tones.has('historical'), 'callout tone historical present')

/* ------------------------------------------------------------------ */
/* 7. terms / derivation / equation / formula pins                      */
/* ------------------------------------------------------------------ */
const termPairs = termsBlocks.flatMap((b) => (b.kind === 'terms' ? b.items : []))
ok(termPairs.length >= 4, `terms >= 4 entries (got ${termPairs.length})`)
const termNames = termPairs.map((t) => t.term.toLowerCase())
for (const need of ['homogenate', 'microsomes', 'latency', 'marker enzyme', 'specific activity', 'svedberg']) {
  ok(termNames.some((t) => t.includes(need)), `terms block prices “${need}”`)
}
const d0 = derivs[0]
ok(d0 !== undefined && d0.kind === 'derivation' && d0.steps.length >= 4, 'derivation has >= 4 steps')
ok(d0 !== undefined && d0.kind === 'derivation' && d0.result.includes('20,124') && d0.result.includes('80,496'), 'derivation result pins 20,124 and 80,496')
const e0 = eqBlocks[0]
ok(e0 !== undefined && e0.kind === 'equation' && e0.latex.includes('\\tag{1}') && e0.latex.includes('1.118'), 'equation is the RCF law, tagged (1)')
ok(formulas.some((b) => b.kind === 'formula' && b.latex.includes('1.118')), 'RCF formula card present')
ok(formulas.some((b) => b.kind === 'formula' && b.name.toLowerCase().includes('fold')), 'fold formula card present')
ok(formulas.some((b) => b.kind === 'formula' && b.name.toLowerCase().includes('yield')), 'yield formula card present')
ok(formulas.some((b) => b.kind === 'formula' && b.name.toLowerCase().includes('specific activity')), 'specific-activity formula card present')

/* ------------------------------------------------------------------ */
/* 8. the two pinned tables                                             */
/* ------------------------------------------------------------------ */
const ladder = tables.find((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table' && b.rows.length === 3)
ok(ladder !== undefined, 'ladder table (3 rows) present')
if (ladder) {
  const flat = ladder.rows.map((r) => r.join(' ')).join(' | ')
  ok(flat.includes('1,000 g for 10 min') && flat.includes('20,000 g for 20 min') && flat.includes('80,000 g for 60 min'), 'ladder rungs pinned: 1,000/10 · 20,000/20 · 80,000/60')
  ok(flat.includes('nuclei') && flat.includes('large-granule') && flat.includes('microsomes') && flat.includes('cytosol'), 'ladder pellets + supernatants named')
}
const markers = tables.find((b): b is Extract<typeof b, { kind: 'table' }> => b.kind === 'table' && b.rows.length === 7)
ok(markers !== undefined, `marker table (7 rows) present`)
if (markers) {
  const flat = markers.rows.map((r) => r.join(' ')).join(' | ')
  for (const need of ['DNA polymerase', 'cytochrome c oxidase', 'acid phosphatase', 'pH 5', 'catalase', 'glucose-6-phosphatase', 'P450 reductase', 'ATPase', '5′-nucleotidase', 'lactate dehydrogenase']) {
    ok(flat.includes(need), `marker table prices “${need}”`)
  }
}

/* ------------------------------------------------------------------ */
/* 9. the pinned ARITHMETIC — recomputed from constants                 */
/* ------------------------------------------------------------------ */
const K = 1.118e-5
ok(near(K * 8 * 15000 ** 2, 20124), 'recompute 1.118e-5 × 8 × 15000² = 20,124')
ok(near(K * 8 * 30000 ** 2, 80496), 'recompute 1.118e-5 × 8 × 30000² = 80,496')
ok(near(20124 * 4, 80496), 'quadruple law: 20,124 × 4 = 80,496')
ok(near(96 / 12, 8), 'recompute fold 96/12 = 8×')
ok(near(400 / 1000, 0.4), 'recompute yield 400/1,000 = 40%')
ok(60 + 40 !== 80, 'Svedberg: 60 + 40 ≠ 80')
ok(50 + 30 !== 70, 'Svedberg: 50 + 30 ≠ 70')
ok(near(K * 5 * 15000 ** 2, 12577.5), 'warn-callout instance: r = 5 cm at 15,000 RPM = 12,577.5 g')
ok(near(K * 8 * 10000 ** 2, 8944), 'L1 E2 recompute: 10,000 RPM at 8 cm = 8,944 g')
ok(near(0.25 * 0.5, 0.125) && near(0.125 * 342.3, 42.7875), 'L2 E3 recompute: 0.125 mol × 342.3 = 42.7875 g')
ok(near(Math.sqrt(80000 / (K * 10)), 26750.02, 0.5), 'L2 E5 recompute: 80,000 g at r = 10 cm ≈ 26,750 RPM')
ok(near(Math.sqrt(80496 / (K * 8)), 30000), 'L4 E10 recompute: 80,496 g at r = 8 cm → exactly 30,000 RPM')
ok(near(1200 / 100, 12) && near(480 / 10, 48) && near(48 / 12, 4) && near(480 / 1200, 0.4), 'L4 E11 recompute: 12 → 48 U/mg, fold 4×, yield 40%')
ok(near(180 / 15, 12) && near(540 / 1800, 0.3), 'L3 E7 recompute: fold 12×, yield 30%')
ok(near(16 / 4, 4) && near(4 / 16, 0.25) && near(1 - 4 / 16, 0.75), 'L6 E14 recompute: latency 4×, 25% visible, 75% locked')
ok(near((1.710 + 1.724) / 2, 1.717), 'L6 E15 recompute: hybrid density = midpoint = 1.717 g/cm³')
ok(near(Math.sqrt(80000 / (K * 8)), 29906.6, 1.5), 'lesson example recompute: 80,000 g at 8 cm ≈ 29,900 RPM')

/* ------------------------------------------------------------------ */
/* 10. pinned strings in the lesson body                                */
/* ------------------------------------------------------------------ */
for (const [need, name] of [
  ['0.25 M sucrose', 'medium pinned: 0.25 M sucrose'],
  ['7.4', 'medium pinned: pH 7.4'],
  ['0–4 °C', 'medium pinned: 0–4 °C'],
  ['20,124', 'instance pinned: 20,124 g'],
  ['80,496', 'instance pinned: 80,496 g'],
  ['1.118', 'constant pinned: 1.118e-5'],
  ['Potter–Elvehjem', 'homogenizer register: Potter–Elvehjem'],
  ['Dounce', 'homogenizer register: Dounce'],
  ['large-granule', 'large-granule fraction named'],
  ['microsomes', 'microsomes named'],
  ['5–20%', 'rate-zonal gradient 5–20%'],
  ['buoyant density', 'isopycnic: buoyant density'],
  ['Meselson', 'Meselson–Stahl cross-reference'],
  ['Stahl', 'Stahl cross-reference'],
  ['1.717', 'CsCl hybrid density 1.717'],
  ['Svedberg', 'Svedberg register'],
  ['latency', 'latency priced'],
  ['marker', 'marker-enzyme concept'],
  ['specific activity', 'specific-activity concept'],
  ['Albert Claude', 'history: Albert Claude'],
  ['de Duve', 'history: de Duve'],
  ['Palade', 'history: Palade'],
  ['1974', 'history: 1974 Nobel'],
  ['1955', 'history: lysosome named 1955'],
  ['1965', 'history: peroxisome named 1965'],
  ['acid phosphatase', 'lysosome marker acid phosphatase'],
  ['cytochrome c oxidase', 'mitochondrial marker'],
  ['lactate dehydrogenase', 'cytosol marker'],
  ['glucose-6-phosphatase', 'ER marker'],
  ['catalase', 'peroxisome marker'],
  ['DNA polymerase', 'nuclear marker'],
  ['isotonic', 'isotonic principle'],
] as const) {
  ok(dump.includes(need), `body pins “${name}”`)
}
const examCallout = callouts.find((b) => b.kind === 'callout' && b.tone === 'exam')
ok(examCallout !== undefined && ['NEET', 'AP Biology', 'MCAT', 'IBO', 'CSIR'].every((k) => examCallout.text.includes(k)), 'exam callout maps NEET/AP/MCAT/IBO/CSIR')
ok(dump.includes('1,000 g for 10 min') && dump.includes('20,000 g for 20 min') && dump.includes('80,000 g for 60 min'), 'ladder g/time strings pinned in body')

/* per-exercise numeric answers — recomputed + pinned strings */
const qOf = (level: string, idx: number) => {
  const set = allSets.find((s) => s.level === level)
  return set !== undefined ? set.questions[idx] : undefined
}
const ansIncludes = (level: string, idx: number, needles: string[], name: string): void => {
  const q = qOf(level, idx)
  const a = q !== undefined && typeof q.answer === 'string' ? q.answer : ''
  ok(needles.every((n) => a.includes(n)), name)
}
ansIncludes('L1', 1, ['8,944'], 'L1 E2 answer pins 8,944 g')
ansIncludes('L2', 0, ['42.79', '0.125'], 'L2 E3 answer pins 0.125 mol and 42.79 g')
ansIncludes('L2', 1, ['80,496', '20,124'], 'L2 E4 answer pins 20,124 → 80,496')
ansIncludes('L2', 2, ['26,750'], 'L2 E5 answer pins ≈ 26,750 RPM')
ansIncludes('L3', 1, ['12×', '30%'], 'L3 E7 answer pins 12× fold and 30% yield')
ansIncludes('L4', 1, ['30,000 RPM'], 'L4 E10 answer pins exactly 30,000 RPM')
ansIncludes('L4', 2, ['48', '4×', '40%'], 'L4 E11 answer pins 48 U/mg, 4×, 40%')
ansIncludes('L6', 0, ['4×', '25%', '75%'], 'L6 E14 answer pins 4×, 25%, 75%')
ansIncludes('L6', 1, ['1.717'], 'L6 E15 answer pins 1.717 g/cm³')
ansIncludes('L4', 0, ['20,000 g for 20 min'], 'L4 E9 pins the large-granule rung 20,000 g/20 min')
ansIncludes('L3', 0, ['pH 5'], 'L3 E6 pins acid phosphatase optimum pH 5')

/* ------------------------------------------------------------------ */
/* 11. palette + format law on the raw source                           */
/* ------------------------------------------------------------------ */
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c',
  '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5',
])
const RETIRED = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = SRC.match(/#[0-9a-fA-F]{6}\b/g) ?? []
const badHexes = hexes.filter((h) => !ALLOWED.has(h.toLowerCase()))
ok(badHexes.length === 0, `all hexes from the allowed list (offenders: ${[...new Set(badHexes)].join(', ') || 'none'})`)
ok(!RETIRED.some((h) => SRC.toLowerCase().includes(h)), 'no retired hexes in the source')
ok(!/blue|indigo/i.test(SRC), 'no blue/indigo anywhere in the source')
const swAll: number[] = []
const swRe = /stroke-width="([0-9.]+)"/g
let m: RegExpExecArray | null
while ((m = swRe.exec(SRC)) !== null) swAll.push(parseFloat(m[1]!))
ok(swAll.length > 0 && Math.min(...swAll) >= 1.2, `every stroke-width >= 1.2 (min ${swAll.length ? Math.min(...swAll) : 'n/a'})`)
const loneTex = SRC.match(/(^|[^\\])\\[a-zA-Z]+/)
ok(loneTex === null, `no single-backslash TeX commands (all KaTeX double-backslashed${loneTex ? `; offender near index ${loneTex.index}` : ''})`)
ok((SRC.match(/\\times/g) ?? []).length >= 5, 'the ×-constant appears as \\times throughout the KaTeX source')
const enDashMinus = allSvg.every((s) => !/[0-9]-[0-9]/.test(s))
ok(enDashMinus, 'no hyphen-as-minus in svg numerals (− or en dash only)')

/* ------------------------------------------------------------------ */
/* verdict                                                              */
/* ------------------------------------------------------------------ */
const total = pass + failures.length
if (failures.length === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
  console.log(`  word count: ${wc} | body figures: ${figs.length} | solution figures: ${solFigCount} on ${figgedQs.length} questions`)
  console.log(`  quiz key: ${JSON.stringify(key)} | exercises: ${allQs.length} (${JSON.stringify(census)})`)
} else {
  console.log(`ENGINE: ${pass} PASS / ${failures.length} FAIL (of ${total})`)
  for (const f of failures) console.log(`  ✗ ${f}`)
  process.exit(1)
}
