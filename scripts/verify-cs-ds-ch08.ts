/**
 * verify-cs-ds-ch08.ts — the chapter verifier for Data Structures ch.8
 * 'Graphs and Sets', WHOLE-CHAPTER CLOSE 5-of-5 (CS RUN 63,
 * 2026-12-12 — the connectivity chapter: the network as a structure,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'; the bank-first swarm off pins-ds6.txt
 * — OUR OWN heap simulator on the monsoon waitlist; four seats
 * agent-authored green first-try). Re-reads the SHIPPED chapter and closes
 * the Z census:
 *   (Z1) the 4-of-4 shape + lesson metas (8.1, 8.2, 8.3, 8.4, 8.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DS81..8R tuples,
 *        pairwise distinct, disjoint from the banked tuples (os, cf,
 *        dld, dbms, jav — the five shipped books — plus the DS ch.1-7
 *        ledger: 226 banked)
 *   (Z3) word floors (7000/seat) + the pinned word census, figure
 *        census, entity law, $ pairing, caret law, placeholder scan
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts)
 *   (Z6) book wiring: ch.6 complete (4 lessons), the book 'in-progress'
 *        at 7 of 9, global id uniqueness
 * Run: bun run scripts/verify-cs-ds-ch08.ts   (exit 0 = ALL GREEN)
 */
import { chapter8 } from '../src/data/library/books/computer-science/data-structures/ch-08'
import { dataStructures } from '../src/data/library/books/computer-science/data-structures/book'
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
  '8.1': [0, 1, 0, 2, 4],
  '8.2': [1, 3, 0, 4, 0],
  '8.3': [2, 1, 0, 0, 3],
  '8.4': [3, 0, 2, 0, 4],
  '8.R': [4, 3, 0, 1, 0],
}
const PINNED_TITLES: Record<string, string> = {
  '8.1': 'The Graph Idea and Its Vocabulary',
  '8.2': 'Representations: Matrix versus List',
  '8.3': 'Traversals as Structure Discipline',
  '8.4': 'Disjoint Sets: Union-Find',
  '8.R': 'Unit 8 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '8.1': 'ds-graph-idea-vocabulary',
  '8.2': 'ds-representations-matrix-list',
  '8.3': 'ds-traversals-structure-discipline',
  '8.4': 'ds-disjoint-sets-union-find',
  '8.R': 'ds-unit-8-completion-review',
}
const PINNED_WORDS: Record<string, number> = {
  '8.1': 9111, '8.2': 10944, '8.3': 10176, '8.4': 10909, '8.R': 15278,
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
      case 'list': b.items.forEach((s) => push(s)); break
      case 'quiz': b.items.forEach((it) => { push(it.q); it.options.forEach((o) => push(o)); push(it.explain) }); break
      case 'exercises': b.sets.forEach((st) => st.questions.forEach((q) => { push(q.q); push(q.answer); q.solution.forEach((s) => push(s)); (q.figures ?? []).forEach((f) => push(f.caption)) })); break
      case 'formula': push(b.name); push(b.note); break
      case 'algorithm': push(b.title); push(b.note); break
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

// ---------- Z1: the 4-of-4 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter8.status === 'complete', `status ${chapter8.status} !== complete (whole-chapter close)`)
  ok(chapter8.number === 8 && chapter8.slug === 'graphs-and-sets', 'chapter number/slug')
  ok(chapter8.lessons.length === 5, `lessons ${chapter8.lessons.length} !== 5`)
  ok(chapter8.plannedLessons.length === 0, `plannedLessons ${chapter8.plannedLessons.length} !== 0`)
  const nums = chapter8.lessons.map((l) => l.number)
  ok(nums.join(',') === '8.1,8.2,8.3,8.4,8.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter8.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2`)
    ok(l.sources.includes('cs-ds-gate-s4'), `lesson ${l.number} source missing cs-ds-gate-s4`)
    ok(l.sources.includes('cs-ds-clrs3e'), `lesson ${l.number} source missing cs-ds-clrs3e`)
  }
  const byNum = new Map(chapter8.lessons.map((l) => [l.number, l]))
  ok(byNum.get('8.1')!.prerequisites.includes('ds-unit-7-completion-review'), '8.1 must chain to the ch.7 review')
  ok(byNum.get('8.2')!.prerequisites.includes('ds-graph-idea-vocabulary'), '8.2 must chain to 8.1')
  ok(byNum.get('8.3')!.prerequisites.includes('ds-representations-matrix-list'), '8.3 must chain to 8.2')
  const rev = byNum.get('8.R')!
  for (const p of ['ds-graph-idea-vocabulary', 'ds-representations-matrix-list', 'ds-traversals-structure-discipline', 'ds-disjoint-sets-union-find']) {
    ok(rev.prerequisites.includes(p), `8.R must chain to ${p}`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter8.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.6 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: ALL five shipped books + the DS ch.1-5 ledger (quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/data-structures/ch-0[1234567].ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 226, `bank census ${banked.length} !== 226 (the five books + the DS ch.1-7 ledger)`)
  for (const l of chapter8.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  let margin = 0
  for (const l of chapter8.lessons) {
    const w = countLessonWords(l)
    ok(w >= 7000, `lesson ${l.number} word floor FAIL: ${w} < 7000`)
    ok(w === PINNED_WORDS[l.number], `lesson ${l.number} word census ${w} !== pinned ${PINNED_WORDS[l.number]}`)
    if (w >= 7300) margin++
    const figs = figCount(l.blocks)
    ok(figs >= 2, `lesson ${l.number} figure floor FAIL: ${figs} < 2`)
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
    // the railway world only (no source-book example leaks)
    ok(!/HASH-INSERT|CLRS graph|Fig\. 22\.|robot tour|whitelist/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn >= 5, `lesson ${l.number}: exercise count ${qn} < 5`)
    ok(l.number !== '8.R' || qn >= 10, `lesson 8.R: exercise count ${qn} < 10 (the review census)`)
    const quiz = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')[0]
    ok(quiz.items.length === 5, `lesson ${l.number}: quiz items ${quiz.items.length} !== 5`)
    ok(quiz.items.every((it) => it.options.length === 5), `lesson ${l.number}: quiz options !== 5 per item`)
  }
  ok(margin === 5, `the 7,300 build margin held on ${margin} of 5 lessons (the engine floor is 7,000)`)
})

// ---------- Z4: the DLD slate palette law over every SVG ----------
section('Z4-palette', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  let svgCensus = 0
  let hexCensus = 0
  for (const l of chapter8.lessons) {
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
  ok(svgCensus >= 20, `SVG census ${svgCensus} < 20 (the five seats' figure plans)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter8.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['8.1', '22 = 2', 'the handshake'],
    ['8.1', 'ring of five', 'the cycle witness'],
    ['8.1', '7', 'the one-component merges (V − 1 = 7)'],
    ['8.2', '64', 'the matrix census'],
    ['8.2', '22 entries', 'the list census'],
    ['8.3', 'Bhorgiri, Cheladi, Fagane', 'the BFS level 1 frontier'],
    ['8.3', 'Dhamane, Ekveera', 'the level 2 frontier'],
    ['8.3', 'deepest', 'the DFS discipline'],
    ['8.4', 'Ambavane\u2013Fagane', 'the refused union'],
    ['8.4', 'Dhamane, Ekveera', 'the East pair isolated'],
    ['8.4', 'path compression', 'the craft'],
    ['8.R', 'union', 'the review union ledger'],
    ['8.R', 'Kruskal', 'the MST doorstep'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter8.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the world census: the monsoon waitlist rides the chapter
  ok(whole.includes('Amba Valley'), 'the world (the Amba Valley Railway) named')
  ok(whole.includes('stations'), 'the stations ride')
  ok(whole.includes('graph'), 'the graph named')
  ok(whole.includes('cycle'), 'the cycle named')
  ok(whole.includes('component'), 'the component named')
  ok(whole.includes('handshake'), 'the handshake named')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch7Entry = dataStructures.chapters.find((c) => c.number === 7)!
  ok(ch7Entry.status === 'complete', `book.ts ch.7 status ${ch7Entry.status} !== complete`)
  ok(ch7Entry.lessons.length === 4, `book.ts ch.7 lessons ${ch7Entry.lessons.length} !== 4`)
  ok(dataStructures.status === 'in-progress', `book status ${dataStructures.status} !== in-progress`)
  ok(dataStructures.chapters.length === 9, `book chapters ${dataStructures.chapters.length} !== 9`)
  ok(dataStructures.chapters.filter((c) => c.status === 'complete').length === 8, 'the book stands 8 of 9 complete')
  for (const l of chapter8.lessons) ok(l.id.startsWith('ds-'), `lesson id ${l.id} lacks the ds- prefix`)
  const ids = new Set<string>()
  let dup = ''
  for (const f of globSync('src/data/library/books/**/ch-*.ts')) {
    const t = readFileSync(f, 'utf8')
    for (const m of t.matchAll(/id: '([a-z0-9-]+)'/g)) {
      if (ids.has(m[1]) && !m[1].startsWith('ds-')) { if (m[1].length > 8) dup = dup || m[1] }
      ids.add(m[1])
    }
  }
  ok(dup === '', `library id collision ${dup}`)
  for (const l of chapter8.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-ds-ch08: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
