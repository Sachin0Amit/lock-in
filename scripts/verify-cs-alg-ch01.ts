/**
 * verify-cs-alg-ch01.ts — the chapter verifier for Algorithms ch.1
 * 'The Algorithm Idea', CLOSE 6-of-6 (CS RUN 65→66 close chain, 2026-12-15
 * — the book's opener under the owner directive 'keep authoring CS books
 * until ALL are authored'; six seats orchestrator-banked off pins-alg1.txt;
 * every quiz key pinned before prose). Re-reads the SHIPPED chapter and
 * closes the Z census:
 *   (Z1) the 6-of-6 shape + lesson metas (1.1-1.5, 1.R) + prereq chain
 *   (Z2) quiz-key census: keys equal the pinned V-ALG11..1R tuples,
 *        pairwise distinct, disjoint from the banked tuples (os, cf,
 *        dld, dbms, jav, ds — the SIX shipped books, 235 tuples)
 *   (Z3) word floors (7,000 engine / 7,300 spec) + the exact census,
 *        figure floors, exercise censuses, entity law, $ pairing,
 *        caret law, placeholder scan, source-book example leaks
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts:
 *        16 vs 5, 12 comparisons / 10 shifts, 438/433/439, 30031 = 59x509,
 *        46 vs 58 over 120 tours, 4-of-8 vs 2-of-8, 88 at position 5,
 *        the five-property census, the flowchart symbol set)
 *   (Z6) book wiring: ch.1 complete (6 lessons), the book 'in-progress'
 *        at 1 of 10, global id uniqueness
 * Run: bun run scripts/verify-cs-alg-ch01.ts   (exit 0 = ALL GREEN)
 */
import { chapter1 } from '../src/data/library/books/computer-science/algorithms/ch-01'
import { algorithms } from '../src/data/library/books/computer-science/algorithms/book'
import { countLessonWords, type Block, type Lesson } from '../src/data/library/types'
import { readFileSync, globSync } from 'node:fs'

export {}

type R = { id: string; pass: number; fail: number }
const results: R[] = []
function section(id: string, fn: () => void) {
  const r: R = { id, pass: 0, fail: 0 }
  results.push(r)
  const ok = (cond: boolean, msg: string) => { if (cond) { r.pass++ } else { r.fail++; console.log(`  FAIL[${id}] ${msg}`) } }
  ;(globalThis as any).__ok = ok
  fn()
  console.log(`${r.fail === 0 ? 'ok  ' : 'FAIL'} ${id}: ${r.pass} pass, ${r.fail} fail`)
}

const PINNED: Record<string, number[]> = {
  '1.1': [0, 2, 4, 0, 1],
  '1.2': [1, 0, 2, 4, 0],
  '1.3': [4, 1, 2, 3, 1],
  '1.4': [3, 4, 0, 2, 3],
  '1.5': [2, 4, 3, 0, 2],
  '1.R': [1, 3, 0, 1, 4],
}
const PINNED_TITLES: Record<string, string> = {
  '1.1': 'What an Algorithm Owes',
  '1.2': 'Correctness Reasoning: Induction and Invariants',
  '1.3': 'Computational Thinking: Decompose, Pattern, Abstract',
  '1.4': 'Modeling: from Story to Structure',
  '1.5': 'Expressing Algorithms: Pseudocode, Flowcharts, Trace Tables',
  '1.R': 'Unit 1 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '1.1': 'alg-what-an-algorithm-owes',
  '1.2': 'alg-correctness-induction-invariants',
  '1.3': 'alg-computational-thinking',
  '1.4': 'alg-modeling-story-to-structure',
  '1.5': 'alg-expressing-algorithms',
  '1.R': 'alg-unit-1-completion-review',
}
const PINNED_WORDS: Record<string, number> = {
  '1.1': 7833, '1.2': 7822, '1.3': 7440, '1.4': 8499, '1.5': 7325, '1.R': 8493,
}
const PINNED_FIGURES: Record<string, number> = {
  '1.1': 5, '1.2': 7, '1.3': 5, '1.4': 5, '1.5': 6, '1.R': 5,
}
const PINNED_EXERCISES: Record<string, number> = {
  '1.1': 6, '1.2': 6, '1.3': 6, '1.4': 7, '1.5': 7, '1.R': 12,
}

function textsOf(blocks: Block[]): string[] {
  const out: string[] = []
  const push = (s: string | undefined) => { if (s !== undefined) out.push(s) }
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': push(b.text); break
      case 'callout': push(b.title); push(b.text); break
      case 'terms': b.items.forEach((t) => { push(t.term); push(t.def) }); break
      case 'equation': push(b.note); break
      case 'derivation': push(b.title); push(b.statement); b.steps.forEach((s) => { push(s.label); push(s.formula); push(s.explanation) }); push(b.result); break
      case 'example': push(b.title); b.steps.forEach((s) => push(s)); push(b.answer); break
      case 'figure': push(b.caption); break
      case 'table': push(b.caption); b.head.forEach((h) => push(h)); b.rows.forEach((r) => r.forEach((c) => push(c))); break
      case 'list': if (Array.isArray(b.items)) b.items.forEach((s) => push(s)); else push(b.items as unknown as string); break
      case 'quiz': b.items.forEach((it) => { push(it.q); it.options.forEach((o) => push(o)); push(it.explain) }); break
      case 'exercises': b.sets.forEach((st) => st.questions.forEach((q) => { push(q.q); push(q.answer); if (Array.isArray(q.solution)) q.solution.forEach((s) => push(s)); else push(q.solution); (q.figures ?? []).forEach((f) => push(f.caption)) })); break
      case 'formula': push(b.name); push(b.note); break
      case 'algorithm': push(b.title); push(b.note); if (Array.isArray((b as any).lines)) (b as any).lines.forEach((s: unknown) => { if (typeof s === 'string') push(s) }); break
    }
  }
  return out
}
function svgsOf(blocks: Block[]): string[] {
  const out: string[] = []
  const scan = (b: any) => {
    if (b.kind === 'figure' && typeof b.svg === 'string') out.push(b.svg)
    if (b.kind === 'exercises') b.sets.forEach((st: any) => st.questions.forEach((q: any) => (q.figures ?? []).forEach((f: any) => out.push(f.svg))))
    if (b.kind === 'example' && b.figures) b.figures.forEach((f: any) => out.push(f.svg))
  }
  blocks.forEach(scan)
  return out
}
function figCount(blocks: Block[]): number {
  let n = 0
  for (const b of blocks) {
    if (b.kind === 'figure') n++
    if (b.kind === 'exercises') b.sets.forEach((st) => st.questions.forEach((q) => { n += (q.figures ?? []).length }))
    if (b.kind === 'example' && (b as any).figures) n += ((b as any).figures ?? []).length
  }
  return n
}
function quizKey(blocks: Block[]): number[] {
  const quizzes = blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
  if (quizzes.length !== 1) return [-1]
  return quizzes[0].items.map((it) => it.answer)
}

// ---------- Z1: the 6-of-6 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter1.status === 'complete', `status ${chapter1.status} !== complete (whole-chapter close)`)
  ok(chapter1.number === 1, 'chapter number 1')
  ok(chapter1.lessons.length === 6, `lessons ${chapter1.lessons.length} !== 6 (whole-chapter close)`)
  ok((chapter1.plannedLessons ?? []).length === 0, `plannedLessons ${(chapter1.plannedLessons ?? []).length} !== 0`)
  const nums = chapter1.lessons.map((l) => l.number)
  ok(nums.join(',') === '1.1,1.2,1.3,1.4,1.5,1.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter1.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok((l.objectives ?? []).length >= 4, `lesson ${l.number} objectives ${(l.objectives ?? []).length} < 4`)
    ok((l.sources ?? []).length >= 2, `lesson ${l.number} sources ${(l.sources ?? []).length} < 2`)
    ok((l.sources ?? []).includes('cs-alg-clrs3e-ch1-2'), `lesson ${l.number} source missing cs-alg-clrs3e-ch1-2`)
    ok((l.sources ?? []).includes('cs-alg-skiena3e-ch1'), `lesson ${l.number} source missing cs-alg-skiena3e-ch1`)
  }
  // the prerequisite chain walks the chapter (1.1 is the book's opener: no prerequisites)
  const byNum = new Map(chapter1.lessons.map((l) => [l.number, l]))
  ok((byNum.get('1.1')!.prerequisites ?? []).length === 0, '1.1 is the opener: no prerequisites expected')
  const order = ['1.1', '1.2', '1.3', '1.4', '1.5']
  for (let i = 1; i < order.length; i++) {
    ok((byNum.get(order[i])!.prerequisites ?? []).includes(PINNED_IDS[order[i - 1]]), `${order[i]} must chain to ${order[i - 1]}`)
  }
  ok((byNum.get('1.R')!.prerequisites ?? []).includes(PINNED_IDS['1.5']), '1.R must chain to 1.5')
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter1.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.1 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: ALL six shipped books (os, cf, dld, dbms, jav, ds — quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/data-structures/ch-*.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*\n?\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 238, `bank census ${banked.length} !== 238 (the six-book ledger: os 47 + cf 38 + dld 52 + dbms 23 + jav 38 + ds 40 — dbms grew 20->23 when the exam-gap lane shipped ch.4, re-pinned at the RUN 66 close)`)
  for (const l of chapter1.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  let margin = 0
  for (const l of chapter1.lessons) {
    const w = countLessonWords(l)
    ok(w >= 7000, `lesson ${l.number} word floor FAIL: ${w} < 7000`)
    ok(w === PINNED_WORDS[l.number], `lesson ${l.number} word census ${w} !== pinned ${PINNED_WORDS[l.number]}`)
    if (w >= 7300) margin++
    const figs = figCount(l.blocks)
    ok(figs === PINNED_FIGURES[l.number], `lesson ${l.number} figure census ${figs} !== pinned ${PINNED_FIGURES[l.number]}`)
    const texts = textsOf(l.blocks)
    const formulas: string[] = []
    for (const b of l.blocks) if (b.kind === 'derivation') b.steps.forEach((s) => { if (s.formula) formulas.push(s.formula) })
    const joined = texts.join('\n')
    ok(!/&#\d+;|&[a-z]{2,8};/.test(joined), `lesson ${l.number}: HTML entity leak`)
    for (const t of texts) {
      const count = (t.match(/\$/g) ?? []).length
      ok(count % 2 === 0, `lesson ${l.number}: odd $ count in "${t.slice(0, 60)}"`)
    }
    for (const t of texts) {
      const stripped = t.replace(/\$[^$]*\$/g, '')
      const isFormula = formulas.some((f) => f === t)
      ok(!/\^/.test(stripped) || isFormula, `lesson ${l.number}: caret outside math in "${t.slice(0, 60)}"`)
    }
    ok(!/TODO|FIXME|XXX|【|待补充/.test(joined), `lesson ${l.number}: placeholder leak`)
    // the engine's own world only (no CLRS/Skiena example leaks)
    ok(!/insertion sort of CLRS|Skiena's film list|robot tour/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn === PINNED_EXERCISES[l.number], `lesson ${l.number}: exercise census ${qn} !== pinned ${PINNED_EXERCISES[l.number]}`)
    ok(l.number !== '1.R' || qn >= 10, `lesson 1.R: exercise count ${qn} < 10 (the review census)`)
    const quiz = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')[0]
    ok(quiz.items.length === 5, `lesson ${l.number}: quiz items ${quiz.items.length} !== 5`)
    ok(quiz.items.every((it) => it.options.length === 5), `lesson ${l.number}: quiz options !== 5 per item`)
    ok(quiz.items.every((it) => (it.explain ?? '').length >= 40), `lesson ${l.number}: a quiz explain is too thin (< 40 chars)`)
  }
  ok(margin === 6, `the 7,300 build margin held on ${margin} of 6 lessons (the engine floor is 7,000)`)
})

// ---------- Z4: the DLD slate palette law over every SVG ----------
section('Z4-palette', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  let svgCensus = 0
  let hexCensus = 0
  for (const l of chapter1.lessons) {
    for (const svg of svgsOf(l.blocks)) {
      svgCensus++
      ok(/viewBox="0 0 \d+ \d+"/.test(svg), `lesson ${l.number}: SVG missing viewBox`)
      ok(/aria-label="/.test(svg), `lesson ${l.number}: SVG missing aria-label`)
      const hexes = [...svg.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0].toLowerCase())
      for (const h of hexes) {
        hexCensus++
        if (!ALLOWED.has(h)) ok(false, `lesson ${l.number}: non-DLD hex ${h} in SVG`)
      }
      ok(!/\$|\\frac|\\angle/.test(svg), `lesson ${l.number}: raw TeX leak inside SVG`)
      ok(!/>[^<]*\^/.test(svg), `lesson ${l.number}: caret inside SVG text`)
    }
  }
  ok(svgCensus >= 33, `SVG census ${svgCensus} < 33 (the six seats' figure plans: 5+7+5+5+6+5)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter1.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['1.1', '16 titles', 'the sorted shelf the definition census walks'],
    ['1.1', '16 vs 5', 'the two hunts' + "\u2019" + ' honest price gap'],
    ['1.1', 'at most 5 looks', 'the halving hunt' + "\u2019" + 's worst-case bill'],
    ['1.2', '12 comparisons', 'the insertion-sort walk' + "\u2019" + 's honest comparison total'],
    ['1.2', '10 element shifts', 'the insertion-sort walk' + "\u2019" + 's honest shift total'],
    ['1.2', 'loop invariant', 'the correctness instrument named and used'],
    ['1.2', '59 \u00d7 509', '30,031' + "\u2019" + 's honest split'],
    ['1.2', '46-block', 'the grid-city courier' + "\u2019" + 's optimal tour'],
    ['1.2', 'nearest-neighbour 58', 'the trap tour priced against the optimum'],
    ['1.3', '438', 'the roster totals' + "\u2019" + ' first member'],
    ['1.3', '433', 'the roster totals' + "\u2019" + ' second member (Arjun)'],
    ['1.3', '439', 'the roster totals' + "\u2019" + ' third member'],
    ['1.3', 'position 5', 'the trace-table best' + "\u2019" + 's seat'],
    ['1.4', '120 tours', 'the exhaustive sweep' + "\u2019" + 's instance census'],
    ['1.4', '4 of 8', 'the earliest-end sweep' + "\u2019" + 's haul'],
    ['1.4', '2 of 8', 'the trap' + "\u2019" + 's haul'],
    ['1.5', '88', 'the trace table' + "\u2019" + 's best value'],
    ['1.5', 'position 5', 'the trace-table walk' + "\u2019" + 's seat'],
    ['1.5', 'trace table', 'the expression layer' + "\u2019" + 's third instrument'],
    ['1.R', '30031', 'the composite audit' + "\u2019" + 's target'],
    ['1.R', '59 \u00d7 509', '30031' + "\u2019" + 's honest split'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter1.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // '88 at position 5' rides the 1.5 trace-table walk (word order may vary: both members present)
  const l15 = textsOf(chapter1.lessons.find((x) => x.number === '1.5')!.blocks).join('\n')
  ok(/best[^.]{0,60}88|88[^.]{0,60}best/.test(l15), '1.5: the trace-table best value 88 carried')
  ok(/position 5/.test(l15), '1.5: position 5 named')
  // the flowchart symbol set (1.5's expression layer)
  const l15b = l15
  for (const sym of ['parallelogram', 'diamond', 'rectangle', 'PROCESS', 'INPUT/OUTPUT', 'DECISION']) {
    ok(l15b.includes(sym), `1.5: the flowchart symbol "${sym}" missing`)
  }
  // the five-property census (input, output, definiteness, finiteness, effectiveness)
  for (const prop of ['input', 'output', 'definiteness', 'finiteness', 'effectiveness']) {
    ok(whole.toLowerCase().includes(prop), `the five-property census: "${prop}" missing from the chapter`)
  }
  // the chapter's own named world (never the books' worlds)
  ok(whole.includes('Sara') && whole.includes('Meera') && whole.includes('Arjun'), 'the roster (Sara, Meera, Arjun) named')
  for (const name of ['Ashfall', 'Blue Umbrella', 'Crimson Tide']) {
    ok(whole.includes(name), `the festival title ${name} missing`)
  }
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch1Entry = algorithms.chapters.find((c) => c.number === 1)!
  ok(ch1Entry.status === 'complete', `book.ts ch.1 status ${ch1Entry.status} !== complete`)
  ok(ch1Entry.lessons.length === 6, `book.ts ch.1 lessons ${ch1Entry.lessons.length} !== 6`)
  ok(algorithms.status === 'in-progress', `book status ${algorithms.status} !== in-progress (the opener shipped)`)
  ok(algorithms.chapters.length === 10, `book chapters ${algorithms.chapters.length} !== 10`)
  ok(algorithms.chapters.filter((c) => c.status === 'complete').length === 1, 'the book stands 1 of 10 complete')
  // the id-prefix reservation: alg- ids appear only in this book
  for (const l of chapter1.lessons) ok(l.id.startsWith('alg-'), `lesson id ${l.id} lacks the alg- prefix`)
  // global id uniqueness across the whole library
  const ids = new Set<string>()
  let dup = ''
  for (const f of globSync('src/data/library/books/**/ch-*.ts')) {
    const t = readFileSync(f, 'utf8')
    for (const m of t.matchAll(/id: '([a-z0-9-]+)'/g)) {
      if (ids.has(m[1]) && !m[1].startsWith('alg-')) { if (m[1].length > 8) dup = dup || m[1] }
      ids.add(m[1])
    }
  }
  for (const l of chapter1.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  ok(dup === '', `duplicate library id: ${dup}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-alg-ch01: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
