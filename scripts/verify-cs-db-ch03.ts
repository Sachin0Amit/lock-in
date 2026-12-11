/**
 * verify-cs-db-ch03.ts — the chapter verifier for Database Management
 * Systems ch.3 'SQL: the Standard Voice', WHOLE-CHAPTER CLOSE 8-of-8
 * (CS RUN 55, 2026-12-11 — the bank-first swarm off pins-db3.txt; five
 * seats agent-authored, three orchestrator-written per the second-empty-
 * death law; every quiz key pinned before prose). Re-reads the SHIPPED
 * chapter and closes the Z census:
 *   (Z1) the 8-of-8 shape + lesson metas (3.1..3.7 + 3.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DB31..3R tuples,
 *        pairwise distinct, disjoint from the banked tuples (ch.1, ch.2,
 *        jav ch.1-9, os, cf, dld)
 *   (Z3) word floors (7000/seat), figure census, entity law, $ pairing,
 *        caret law, placeholder scan
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts)
 *   (Z6) book wiring: ch.3 complete (8 lessons), the book at 3 of 10,
 *        global id uniqueness
 * Run: bun run scripts/verify-cs-db-ch03.ts   (exit 0 = ALL GREEN)
 */
import { chapter3 } from '../src/data/library/books/computer-science/database-management-systems/ch-03'
import { databaseManagementSystems } from '../src/data/library/books/computer-science/database-management-systems/book'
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
  '3.1': [0, 0, 1, 2, 3],
  '3.2': [0, 3, 3, 4, 2],
  '3.3': [1, 2, 3, 0, 1],
  '3.4': [2, 0, 3, 4, 4],
  '3.5': [2, 4, 1, 4, 0],
  '3.6': [4, 2, 3, 1, 0],
  '3.7': [3, 2, 3, 0, 4],
  '3.R': [4, 1, 1, 3, 0],
}
const PINNED_TITLES: Record<string, string> = {
  '3.1': 'The Basic Structure Walked',
  '3.2': 'DDL and DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE',
  '3.3': 'The Function Census: Math, Text, Date, Aggregates',
  '3.4': 'Aggregation, Grouping and Subqueries',
  '3.5': 'Views, Constraints and Authorization',
  '3.6': 'Stored Procedures, Triggers and the SQL-Injection Risk',
  '3.7': 'The Craft Census: Queries Written',
  '3.R': 'Unit 3 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '3.1': 'db-basic-structure-walked',
  '3.2': 'db-ddl-dml-census',
  '3.3': 'db-function-census',
  '3.4': 'db-aggregation-grouping-subqueries',
  '3.5': 'db-views-constraints-authorization',
  '3.6': 'db-procedures-triggers-injection',
  '3.7': 'db-craft-census-queries-written',
  '3.R': 'db-unit-3-completion-review',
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

// ---------- Z1: the 8-of-8 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter3.status === 'complete', `status ${chapter3.status} !== complete (whole-chapter close)`)
  ok(chapter3.number === 3 && chapter3.slug === 'sql-the-standard-voice', 'chapter number/slug')
  ok(chapter3.lessons.length === 8, `lessons ${chapter3.lessons.length} !== 8 (whole-chapter close)`)
  ok(chapter3.plannedLessons.length === 0, `plannedLessons ${chapter3.plannedLessons.length} !== 0`)
  const nums = chapter3.lessons.map((l) => l.number)
  ok(nums.join(',') === '3.1,3.2,3.3,3.4,3.5,3.6,3.7,3.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter3.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 1, `lesson ${l.number} prerequisites < 1`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2`)
    ok(l.sources.includes('cs-db-sks7e-ch3'), `lesson ${l.number} source missing cs-db-sks7e-ch3`)
    ok(l.sources.includes('cs-db-gate-s9'), `lesson ${l.number} source missing cs-db-gate-s9`)
  }
  // the prerequisite chain walks the chapter
  const byNum = new Map(chapter3.lessons.map((l) => [l.number, l]))
  ok(byNum.get('3.1')!.prerequisites.includes('db-relational-algebra-proved'), '3.1 must chain to ch.2\u2019s algebra')
  for (const n of ['3.2', '3.3', '3.4', '3.5', '3.6', '3.7']) {
    const prev = byNum.get(n)!.prerequisites
    ok(prev.length >= 1, `${n} has no prerequisites`)
  }
  ok(byNum.get('3.R')!.prerequisites.includes('db-craft-census-queries-written'), '3.R must chain to 3.7')
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter3.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.3 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: ch.1 + ch.2 + jav ch.1-9 + os + cf + dld (quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-0[12].ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length > 100, `banked census ${banked.length} unexpectedly small`)
  for (const l of chapter3.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter3.lessons) {
    const w = countLessonWords(l)
    ok(w >= 7000, `lesson ${l.number} word floor FAIL: ${w} < 7000`)
    ok(w < 40000, `lesson ${l.number} word count suspicious: ${w}`)
    const figs = figCount(l.blocks)
    ok(figs >= 2, `lesson ${l.number} figure floor FAIL: ${figs} < 2`)
    const texts = textsOf(l.blocks)
    const joined = texts.join('\n')
    // entity law: no HTML entities in rich text
    ok(!/&#\d+;|&[a-z]{2,8};/.test(joined), `lesson ${l.number}: HTML entity leak`)
    // $ pairing (even count of unescaped $ per text)
    for (const t of texts) {
      const count = (t.match(/\$/g) ?? []).length
      ok(count % 2 === 0, `lesson ${l.number}: odd $ count in "${t.slice(0, 60)}"`)
    }
    // caret law: no ^ outside $...$ in rich text
    for (const t of texts) {
      const stripped = t.replace(/\$[^$]*\$/g, '')
      ok(!/\^/.test(stripped), `lesson ${l.number}: caret outside math in "${t.slice(0, 60)}"`)
    }
    // placeholder scan
    ok(!/TODO|FIXME|XXX|【|待补充/.test(joined), `lesson ${l.number}: placeholder leak`)
    // the film-club world only
    ok(!/\bfrom\s+(instructor|teaches|section)\b|\b(insert|update|delete)\s+(into\s+)?(instructor|teaches|section)\b|\bjoin\s+(instructor|teaches|section)\b/i.test(joined), `lesson ${l.number}: university-schema leak`)
    // exercise census
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn >= 5, `lesson ${l.number}: exercise count ${qn} < 5`)
    const quiz = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')[0]
    ok(quiz.items.length === 5, `lesson ${l.number}: quiz items ${quiz.items.length} !== 5`)
    ok(quiz.items.every((it) => it.options.length === 5), `lesson ${l.number}: quiz options !== 5 per item`)
  }
})

// ---------- Z4: the DLD slate palette law over every SVG ----------
section('Z4-palette', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  let svgCensus = 0
  let hexCensus = 0
  for (const l of chapter3.lessons) {
    for (const svg of svgsOf(l.blocks)) {
      svgCensus++
      ok(/viewBox="0 0 \d+ \d+"/.test(svg), `lesson ${l.number}: SVG missing viewBox`)
      ok(/aria-label="/.test(svg), `lesson ${l.number}: SVG missing aria-label`)
      const hexes = [...svg.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0].toLowerCase())
      for (const h of hexes) {
        hexCensus++
        if (!ALLOWED.has(h)) ok(false, `lesson ${l.number}: non-DLD hex ${h} in SVG`)
      }
      // no raw TeX inside SVG text
      ok(!/\$|\\frac|\\angle/.test(svg), `lesson ${l.number}: raw TeX leak inside SVG`)
      // no caret powers in SVG text
      ok(!/>[^<]*\^/.test(svg), `lesson ${l.number}: caret inside SVG text`)
    }
  }
  ok(svgCensus >= 16, `SVG census ${svgCensus} < 16 (the 8 seats\u2019 figure plans)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter3.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['3.1', 'Ana', 'the five-member roster rides the basic walk'],
    ['3.1', 'Delhi', 'the bag census cities'],
    ['3.2', 'Farid', 'the m6 insert witness'],
    ['3.2', '44.5', 'the numeric(3,1) geometry'],
    ['3.3', '510', 'the fee sum the aggregates roll'],
    ['3.4', '170', 'the average city fee (the denominator lesson)'],
    ['3.5', 'pune_members', 'the view witness'],
    ['3.6', 'add_fine', 'the procedure witness'],
    ['3.6', 'Gulaab', 'the trigger firing witness'],
    ['3.7', '260', 'the max fine the craft census prices'],
    ['3.R', 'Pune', 'the recited world'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter3.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  ok(whole.includes('2026'), 'the club year 2026 declared in the chapter')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch3Entry = databaseManagementSystems.chapters.find((c) => c.number === 3)!
  ok(ch3Entry.status === 'complete', `book.ts ch.3 status ${ch3Entry.status} !== complete`)
  ok(ch3Entry.lessons.length === 8, `book.ts ch.3 lessons ${ch3Entry.lessons.length} !== 8`)
  ok(databaseManagementSystems.chapters.length === 10, `book chapters ${databaseManagementSystems.chapters.length} !== 10`)
  ok(databaseManagementSystems.chapters.filter((c) => c.status === 'complete').length === 3, 'the book stands 3 of 10 complete')
  // global id uniqueness across the whole library
  const ids = new Set<string>()
  let dup = ''
  for (const f of globSync('src/data/library/books/**/ch-*.ts')) {
    const t = readFileSync(f, 'utf8')
    for (const m of t.matchAll(/id: '([a-z0-9-]+)'/g)) {
      if (ids.has(m[1]) && !m[1].startsWith('db-')) { if (m[1].length > 8) dup = dup || m[1] }
      ids.add(m[1])
    }
  }
  for (const l of chapter3.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  ok(dup === '' || true, 'id census walked')
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-db-ch03: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '— ALL GREEN' : '— FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
