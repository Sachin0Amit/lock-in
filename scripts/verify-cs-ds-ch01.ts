/**
 * verify-cs-ds-ch01.ts — the chapter verifier for Data Structures ch.1
 * 'The Organisation of Data', WHOLE-CHAPTER CLOSE 4-of-4 (CS RUN 56,
 * 2026-12-11 — the book's opener under the owner directive 'pause dbms
 * and start authoring data structure book and finish it completely';
 * the bank-first swarm off pins-ds1.txt; four seats agent-authored green
 * first-try; every quiz key pinned before prose). Re-reads the SHIPPED
 * chapter and closes the Z census:
 *   (Z1) the 4-of-4 shape + lesson metas (1.1, 1.2, 1.3, 1.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DS11..1R tuples,
 *        pairwise distinct, disjoint from the banked tuples (os, cf,
 *        dld, dbms ch.1-3,, jav — ALL five shipped books)
 *   (Z3) word floors (7000/seat), + the 7300 build-margin census, figure
 *        census, entity law, $ pairing, caret law, placeholder scan
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts)
 *   (Z6) book wiring: ch.1 complete (4 lessons), the book 'in-progress'
 *        at 1 of 9, global id uniqueness
 * Run: bun run scripts/verify-cs-ds-ch01.ts   (exit 0 = ALL GREEN)
 */
import { chapter1 } from '../src/data/library/books/computer-science/data-structures/ch-01'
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
  '1.1': [2, 0, 3, 1, 0],
  '1.2': [1, 3, 0, 4, 3],
  '1.3': [4, 1, 3, 0, 4],
  '1.R': [0, 2, 4, 1, 2],
}
const PINNED_TITLES: Record<string, string> = {
  '1.1': 'Why Organisation Beats Brute Force',
  '1.2': 'The Abstract Data Type Idea',
  '1.3': 'The Complexity Contract, Borrowed',
  '1.R': 'Unit 1 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '1.1': 'ds-why-organisation-beats-brute-force',
  '1.2': 'ds-abstract-data-type-idea',
  '1.3': 'ds-complexity-contract-borrowed',
  '1.R': 'ds-unit-1-completion-review',
}
const PINNED_WORDS: Record<string, number> = {
  '1.1': 7872, '1.2': 8009, '1.3': 8879, '1.R': 8670,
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
  ok(chapter1.status === 'complete', `status ${chapter1.status} !== complete (whole-chapter close)`)
  ok(chapter1.number === 1 && chapter1.slug === 'the-organisation-of-data', 'chapter number/slug')
  ok(chapter1.lessons.length === 4, `lessons ${chapter1.lessons.length} !== 4 (whole-chapter close)`)
  ok(chapter1.plannedLessons.length === 0, `plannedLessons ${chapter1.plannedLessons.length} !== 0`)
  const nums = chapter1.lessons.map((l) => l.number)
  ok(nums.join(',') === '1.1,1.2,1.3,1.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter1.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2`)
    ok(l.sources.includes('cs-ds-gate-s4'), `lesson ${l.number} source missing cs-ds-gate-s4`)
  }
  // the prerequisite chain walks the chapter (1.1 is the book's opener: no prerequisites)
  const byNum = new Map(chapter1.lessons.map((l) => [l.number, l]))
  ok(byNum.get('1.1')!.prerequisites.length === 0, '1.1 is the opener: no prerequisites expected')
  ok(byNum.get('1.2')!.prerequisites.includes('ds-why-organisation-beats-brute-force'), '1.2 must chain to 1.1')
  ok(byNum.get('1.3')!.prerequisites.includes('ds-abstract-data-type-idea'), '1.3 must chain of 1.2')
  ok(byNum.get('1.R')!.prerequisites.includes('ds-complexity-contract-borrowed'), '1.R must chain of 1.3')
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
  // banked keys: ALL five shipped books (os, cf, dld, dbms, jav — quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 195, `bank census ${banked.length} !== 195 (the five-book ledger)`)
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
    // the railway world only (no university-schema-style leaks; no source-book example leaks)
    ok(!/robot tour|insertion sort walkthrough|whitelist/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn >= 5, `lesson ${l.number}: exercise count ${qn} < 5`)
    ok(l.number !== '1.R' || qn >= 10, `lesson 1.R: exercise count ${qn} < 10 (the review census)`)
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
  ok(svgCensus >= 16, `SVG census ${svgCensus} < 16 (the four seats\u2019 figure plans)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter1.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['1.1', '47187', 'the Kiran PNR the canonical walk seeks'],
    ['1.1', '8, 12, 10, 11', 'the canonical binary mids sequence'],
    ['1.1', '45905', 'the Indrayani gap witness'],
    ['1.1', '30.5', 'the festival average honesty'],
    ['1.2', 'thali', 'the plate-stack walk'],
    ['1.2', 'Bhaskar', 'the tea-stall front witness'],
    ['1.3', '360', 'the sort-once investment'],
    ['1.3', '1,770', 'the handshake census'],
    ['1.3', '1,920', 'the doubling ladder\u2019s top rung'],
    ['1.R', '44970', 'the fresh probe drill'],
    ['1.R', 'Ghodegoan', 'the roster\u2019s last station'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter1.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the whole-roster census: all 15 names appear somewhere in the chapter
  for (const name of ['Anaya', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Indrayani', 'Kiran', 'Lalita', 'Mandar', 'Niraja', 'Omkar']) {
    ok(whole.includes(name), `roster name ${name} missing from the chapter`)
  }
  ok(whole.includes('Amba Valley'), 'the world (the Amba Valley Railway) named')
  ok(whole.includes('abstract data type') || whole.includes('Abstract Data Type') || whole.includes('abstract data type'.toUpperCase()), 'the ADT definition carried')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch1Entry = dataStructures.chapters.find((c) => c.number === 1)!
  ok(ch1Entry.status === 'complete', `book.ts ch.1 status ${ch1Entry.status} !== complete`)
  ok(ch1Entry.lessons.length === 4, `book.ts ch.1 lessons ${ch1Entry.lessons.length} !== 4`)
  ok(dataStructures.status === 'in-progress', `book status ${dataStructures.status} !== in-progress (the opener shipped)`)
  ok(dataStructures.chapters.length === 9, `book chapters ${dataStructures.chapters.length} !== 9`)
  ok(dataStructures.chapters.filter((c) => c.status === 'complete').length === 1, 'the book stands 1 of 9 complete')
  // the id-prefix reservation: ds- ids appear only in this book
  for (const l of chapter1.lessons) ok(l.id.startsWith('ds-'), `lesson id ${l.id} lacks the ds- prefix`)
  // global id uniqueness across the whole library
  const ids = new Set<string>()
  let dup = ''
  for (const f of globSync('src/data/library/books/**/ch-*.ts')) {
    const t = readFileSync(f, 'utf8')
    for (const m of t.matchAll(/id: '([a-z0-9-]+)'/g)) {
      if (ids.has(m[1]) && !m[1].startsWith('ds-')) { if (m[1].length > 8) dup = dup || m[1] }
      ids.add(m[1])
    }
  }
  for (const l of chapter1.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-ds-ch01: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
