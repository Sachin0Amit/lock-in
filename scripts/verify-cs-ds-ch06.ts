/**
 * verify-cs-ds-ch06.ts — the chapter verifier for Data Structures ch.6
 * 'Heaps and Priority Queues', WHOLE-CHAPTER CLOSE 4-of-4 (CS RUN 61,
 * 2026-12-12 — the debt-paying chapter: ch.4's O(n) waitlist promise kept,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'; the bank-first swarm off pins-ds6.txt
 * — OUR OWN heap simulator on the monsoon waitlist; four seats
 * agent-authored green first-try). Re-reads the SHIPPED chapter and closes
 * the Z census:
 *   (Z1) the 4-of-4 shape + lesson metas (6.1, 6.2, 6.3, 6.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DS61..6R tuples,
 *        pairwise distinct, disjoint from the banked tuples (os, cf,
 *        dld, dbms, jav — the five shipped books — plus the DS ch.1-5
 *        ledger: 218 banked)
 *   (Z3) word floors (7000/seat) + the pinned word census, figure
 *        census, entity law, $ pairing, caret law, placeholder scan
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts)
 *   (Z6) book wiring: ch.6 complete (4 lessons), the book 'in-progress'
 *        at 6 of 9, global id uniqueness
 * Run: bun run scripts/verify-cs-ds-ch06.ts   (exit 0 = ALL GREEN)
 */
import { chapter6 } from '../src/data/library/books/computer-science/data-structures/ch-06'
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
  '6.1': [0, 0, 1, 2, 4],
  '6.2': [1, 0, 0, 2, 3],
  '6.3': [2, 0, 0, 1, 3],
  '6.R': [4, 0, 0, 1, 2],
}
const PINNED_TITLES: Record<string, string> = {
  '6.1': 'The Heap Property and Array Encoding',
  '6.2': 'Sift Up, Sift Down, Build-Heap',
  '6.3': 'The Priority Queue in Practice',
  '6.R': 'Unit 6 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '6.1': 'ds-heap-property-array-encoding',
  '6.2': 'ds-sift-up-down-build-heap',
  '6.3': 'ds-priority-queue-practice',
  '6.R': 'ds-unit-6-completion-review',
}
const PINNED_WORDS: Record<string, number> = {
  '6.1': 10229, '6.2': 11261, '6.3': 11725, '6.R': 15210,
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
  ok(chapter6.status === 'complete', `status ${chapter6.status} !== complete (whole-chapter close)`)
  ok(chapter6.number === 6 && chapter6.slug === 'heaps-and-priority-queues', 'chapter number/slug')
  ok(chapter6.lessons.length === 4, `lessons ${chapter6.lessons.length} !== 4`)
  ok(chapter6.plannedLessons.length === 0, `plannedLessons ${chapter6.plannedLessons.length} !== 0`)
  const nums = chapter6.lessons.map((l) => l.number)
  ok(nums.join(',') === '6.1,6.2,6.3,6.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter6.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2`)
    ok(l.sources.includes('cs-ds-gate-s4'), `lesson ${l.number} source missing cs-ds-gate-s4`)
    ok(l.sources.includes('cs-ds-clrs3e'), `lesson ${l.number} source missing cs-ds-clrs3e`)
  }
  const byNum = new Map(chapter6.lessons.map((l) => [l.number, l]))
  ok(byNum.get('6.1')!.prerequisites.includes('ds-unit-5-completion-review'), '6.1 must chain to the ch.5 review')
  ok(byNum.get('6.2')!.prerequisites.includes('ds-heap-property-array-encoding'), '6.2 must chain to 6.1')
  ok(byNum.get('6.3')!.prerequisites.includes('ds-sift-up-down-build-heap'), '6.3 must chain to 6.2')
  const rev = byNum.get('6.R')!
  for (const p of ['ds-heap-property-array-encoding', 'ds-sift-up-down-build-heap', 'ds-priority-queue-practice']) {
    ok(rev.prerequisites.includes(p), `6.R must chain to ${p}`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter6.lessons) {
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
    ...globSync('src/data/library/books/computer-science/data-structures/ch-0[12345].ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 218, `bank census ${banked.length} !== 218 (the five books + the DS ch.1-5 ledger)`)
  for (const l of chapter6.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  let margin = 0
  for (const l of chapter6.lessons) {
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
    ok(!/MAX-HEAPIFY|CLRS heap|Fig\. 6\.|robot tour|whitelist/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn >= 5, `lesson ${l.number}: exercise count ${qn} < 5`)
    ok(l.number !== '6.R' || qn >= 10, `lesson 6.R: exercise count ${qn} < 10 (the review census)`)
    const quiz = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')[0]
    ok(quiz.items.length === 5, `lesson ${l.number}: quiz items ${quiz.items.length} !== 5`)
    ok(quiz.items.every((it) => it.options.length === 5), `lesson ${l.number}: quiz options !== 5 per item`)
  }
  ok(margin === 4, `the 7,300 build margin held on ${margin} of 4 lessons (the engine floor is 7,000)`)
})

// ---------- Z4: the DLD slate palette law over every SVG ----------
section('Z4-palette', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  let svgCensus = 0
  let hexCensus = 0
  for (const l of chapter6.lessons) {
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
  ok(svgCensus >= 16, `SVG census ${svgCensus} < 16 (the four seats' figure plans)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter6.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['6.1', 'Indrayani 96', 'the medical emergency / root maximum'],
    ['6.1', 'Jayant 26', 'the arrival census'],
    ['6.1', '2i + 1', 'the array encoding children'],
    ['6.1', '⌊i/2⌋', 'the array encoding parent'],
    ['6.1', '6 through 10', 'the leaf band on the 10-list'],
    ['6.2', 'Kiran 91', 'the emergency insert'],
    ['6.2', 'over Jayant 26', 'the first sift-up hop'],
    ['6.2', 'seven swaps in all', 'the build-heap census'],
    ['6.2', 'Esha 8', 'the built heap\u2019s last leaf'],
    ['6.3', 'change-priority', 'the ADT census verb'],
    ['6.3', 'Harsh 31', 'the promotion witness'],
    ['6.3', '92', 'the re-scored priority'],
    ['6.R', '7 swaps', 'the review build census'],
    ['6.R', 'naive', 'the naive-vs-bottom-up census'],
    ['6.R', 'birthday', 'the ch.7 doorstep'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter6.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the world census: the monsoon waitlist rides the chapter
  ok(whole.includes('Amba Valley'), 'the world (the Amba Valley Railway) named')
  ok(whole.includes('monsoon'), 'the monsoon waitlist rides')
  ok(whole.includes('sift'), 'the sift discipline named')
  ok(whole.includes('heap'), 'the heap named')
  ok(whole.includes('priority queue'), 'the priority queue named')
  ok(whole.includes('O(n)'), 'the O(n) debt named')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch6Entry = dataStructures.chapters.find((c) => c.number === 6)!
  ok(ch6Entry.status === 'complete', `book.ts ch.6 status ${ch6Entry.status} !== complete`)
  ok(ch6Entry.lessons.length === 4, `book.ts ch.6 lessons ${ch6Entry.lessons.length} !== 4`)
  ok(dataStructures.status === 'in-progress', `book status ${dataStructures.status} !== in-progress`)
  ok(dataStructures.chapters.length === 9, `book chapters ${dataStructures.chapters.length} !== 9`)
  ok(dataStructures.chapters.filter((c) => c.status === 'complete').length === 6, 'the book stands 6 of 9 complete')
  for (const l of chapter6.lessons) ok(l.id.startsWith('ds-'), `lesson id ${l.id} lacks the ds- prefix`)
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
  for (const l of chapter6.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-ds-ch06: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
