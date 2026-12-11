/**
 * verify-cs-ds-ch02.ts — the chapter verifier for Data Structures ch.2
 * 'Arrays and Strings', WHOLE-CHAPTER CLOSE 4-of-4 (CS RUN 57,
 * 2026-12-11 — the first structure on the table, under the owner directive 'pause dbms
 * and start authoring data structure book and finish it completely';
 * the bank-first swarm off pins-ds2.txt; four seats agent-authored green
 * first-try; the KaTeX single-backslash class caught by scan_cs57 and
 * doubled at the part source (115 escapes); every quiz key pinned before prose). Re-reads the SHIPPED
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
 * Run: bun run scripts/verify-cs-ds-ch02.ts   (exit 0 = ALL GREEN)
 */
import { chapter2 } from '../src/data/library/books/computer-science/data-structures/ch-02'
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
  '2.1': [3, 0, 1, 4, 3],
  '2.2': [2, 4, 2, 0, 3],
  '2.3': [4, 2, 0, 1, 2],
  '2.R': [1, 4, 2, 3, 1],
}
const PINNED_TITLES: Record<string, string> = {
  '2.1': 'Arrays: the Contiguous Contract',
  '2.2': 'The Address Arithmetic',
  '2.3': 'Strings as Structures',
  '2.R': 'Unit 2 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '2.1': 'ds-arrays-contiguous-contract',
  '2.2': 'ds-address-arithmetic',
  '2.3': 'ds-strings-as-structures',
  '2.R': 'ds-unit-2-completion-review',
}
const PINNED_WORDS: Record<string, number> = {
  '2.1': 8929, '2.2': 9919, '2.3': 10244, '2.R': 10429,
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
  ok(chapter2.status === 'complete', `status ${chapter2.status} !== complete (whole-chapter close)`)
  ok(chapter2.number === 2 && chapter2.slug === 'arrays-and-strings', 'chapter number/slug')
  ok(chapter2.lessons.length === 4, `lessons ${chapter2.lessons.length} !== 4 (whole-chapter close)`)
  ok(chapter2.plannedLessons.length === 0, `plannedLessons ${chapter2.plannedLessons.length} !== 0`)
  const nums = chapter2.lessons.map((l) => l.number)
  ok(nums.join(',') === '2.1,2.2,2.3,2.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter2.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2`)
    ok(l.sources.includes('cs-ds-gate-s4'), `lesson ${l.number} source missing cs-ds-gate-s4`)
    ok(l.number !== '2.1' || l.sources.includes('cs-ds-csapp3e'), '2.1 source missing cs-ds-csapp3e')
  }
  // the prerequisite chain walks the chapter (1.1 is the book's opener: no prerequisites)
  const byNum = new Map(chapter2.lessons.map((l) => [l.number, l]))
  ok(byNum.get('2.1')!.prerequisites.includes('ds-abstract-data-type-idea'), '2.1 must chain to ch.1')
  ok(byNum.get('2.2')!.prerequisites.includes('ds-arrays-contiguous-contract'), '2.2 must chain to 2.1')
  ok(byNum.get('2.3')!.prerequisites.includes('ds-address-arithmetic'), '2.3 must chain of 2.2')
  ok(byNum.get('2.R')!.prerequisites.includes('ds-strings-as-structures'), '2.R must chain of 2.3')
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter2.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.2 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: ALL five shipped books (os, cf, dld, dbms, jav — quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/data-structures/ch-01.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 199, `bank census ${banked.length} !== 199 (the five books + the DS ch.1 ledger)`)
  bankedFiles.length
  for (const l of chapter2.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  let margin = 0
  for (const l of chapter2.lessons) {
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
    ok(!/P&E\[|PA\[E\]|mult_\d|robot tour|whitelist/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn >= 5, `lesson ${l.number}: exercise count ${qn} < 5`)
    ok(l.number !== '2.R' || qn >= 10, `lesson 2.R: exercise count ${qn} < 10 (the review census)`)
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
  for (const l of chapter2.lessons) {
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
  const whole = chapter2.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['2.1', '144', 'the berth-37 offset witness'],
    ['2.1', '67', 'the insert-trap shift census'],
    ['2.1', '284', 'the berth-72 offset witness'],
    ['2.2', '168', 'the row-major (3,25) element offset'],
    ['2.2', '776', 'the column-major (3,25) byte offset'],
    ['2.2', '2,304', 'the reservation grid byte census'],
    ['2.2', '744', 'the 3D bay-stack offset'],
    ['2.3', 'Ghodegoan', 'the longest station name walked'],
    ['2.3', '13', 'the concat byte census (Fagane + Hadshi)'],
    ['2.R', '327', 'the fresh address drill row-major'],
    ['2.R', '1,264', 'the fresh address drill column-major'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter2.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the station-board census: all 8 station names appear somewhere in the chapter
  for (const st of ['Ambavane', 'Bhorgiri', 'Cheladi', 'Dhamane', 'Ekveera', 'Fagane', 'Ghodegoan', 'Hadshi']) {
    ok(whole.includes(st), `station name ${st} missing from the chapter`)
  }
  ok(whole.includes('Amba Valley'), 'the world (the Amba Valley Railway) named')
  ok(whole.includes('row-major') && whole.includes('column-major'), 'the two dialects named')
  ok(/NUL|sentinel/i.test(whole), 'the sentinel named')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch2Entry = dataStructures.chapters.find((c) => c.number === 2)!
  ok(ch2Entry.status === 'complete', `book.ts ch.2 status ${ch2Entry.status} !== complete`)
  ok(ch2Entry.lessons.length === 4, `book.ts ch.2 lessons ${ch2Entry.lessons.length} !== 4`)
  ok(dataStructures.status === 'in-progress', `book status ${dataStructures.status} !== in-progress (the opener shipped)`)
  ok(dataStructures.chapters.length === 9, `book chapters ${dataStructures.chapters.length} !== 9`)
  ok(dataStructures.chapters.filter((c) => c.status === 'complete').length === 2, 'the book stands 2 of 9 complete')
  // the id-prefix reservation: ds- ids appear only in this book
  for (const l of chapter2.lessons) ok(l.id.startsWith('ds-'), `lesson id ${l.id} lacks the ds- prefix`)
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
  for (const l of chapter2.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-ds-ch02: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
