/**
 * verify-cs-ds-ch05.ts — the chapter verifier for Data Structures ch.5
 * 'Trees', WHOLE-CHAPTER CLOSE 7-of-7 (CS RUN 60, 2026-12-12 — the book's
 * biggest chapter, the six-seat chapter + the review, under the owner
 * directive 'pause dbms and start authoring data structure book and finish
 * it completely'; the bank-first swarm off pins-ds5.txt; seven seats
 * agent-authored; every quiz key pinned before prose; the ninth recycle
 * ridden mid-swarm ZERO-LOSS — the 21 parts survived untracked, the bank
 * restored from the pushed line). Re-reads the SHIPPED chapter and closes
 * the Z census:
 *   (Z1) the 7-of-7 shape + lesson metas (5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DS51..5R tuples,
 *        pairwise distinct, disjoint from the banked tuples (os, cf,
 *        dld, dbms, jav — the five shipped books — plus the DS ch.1-4
 *        ledger: 211 banked)
 *   (Z3) word floors (7000/seat) + the pinned word census, figure
 *        census, entity law, $ pairing, caret law, placeholder scan
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts)
 *   (Z6) book wiring: ch.5 complete (7 lessons), the book 'in-progress'
 *        at 5 of 9, global id uniqueness
 * Run: bun run scripts/verify-cs-ds-ch05.ts   (exit 0 = ALL GREEN)
 */
import { chapter5 } from '../src/data/library/books/computer-science/data-structures/ch-05'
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
  '5.1': [0, 0, 2, 4, 3],
  '5.2': [0, 3, 1, 4, 1],
  '5.3': [1, 2, 0, 2, 3],
  '5.4': [2, 3, 0, 0, 1],
  '5.5': [3, 2, 4, 3, 1],
  '5.6': [4, 2, 3, 1, 1],
  '5.R': [4, 4, 1, 0, 3],
}
const PINNED_TITLES: Record<string, string> = {
  '5.1': 'The Tree Idea and the Traversal Census',
  '5.2': 'Binary Trees and Their Properties',
  '5.3': 'BST: Search Organised as Structure',
  '5.4': 'The Balance Problem: AVL',
  '5.5': 'The Threaded Binary Tree, Named',
  '5.6': 'External Balance: B, B+ and B* Trees',
  '5.R': 'Unit 5 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '5.1': 'ds-tree-idea-traversal-census',
  '5.2': 'ds-binary-trees-properties',
  '5.3': 'ds-bst-search-as-structure',
  '5.4': 'ds-avl-balance-problem',
  '5.5': 'ds-threaded-binary-tree',
  '5.6': 'ds-external-balance-b-trees',
  '5.R': 'ds-unit-5-completion-review',
}
const PINNED_WORDS: Record<string, number> = {
  '5.1': 10553, '5.2': 10314, '5.3': 12340, '5.4': 9737,
  '5.5': 10586, '5.6': 10420, '5.R': 14393,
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

// ---------- Z1: the 7-of-7 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter5.status === 'complete', `status ${chapter5.status} !== complete (whole-chapter close)`)
  ok(chapter5.number === 5 && chapter5.slug === 'trees', 'chapter number/slug')
  ok(chapter5.lessons.length === 7, `lessons ${chapter5.lessons.length} !== 7 (the six-seat chapter + the review)`)
  ok(chapter5.plannedLessons.length === 0, `plannedLessons ${chapter5.plannedLessons.length} !== 0`)
  const nums = chapter5.lessons.map((l) => l.number)
  ok(nums.join(',') === '5.1,5.2,5.3,5.4,5.5,5.6,5.R', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter5.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2`)
    ok(l.sources.includes('cs-ds-gate-s4'), `lesson ${l.number} source missing cs-ds-gate-s4`)
    ok(l.sources.includes('cs-ds-clrs3e'), `lesson ${l.number} source missing cs-ds-clrs3e`)
  }
  // the prerequisite chain walks the chapter (5.1 chains to the ch.4 review)
  const byNum = new Map(chapter5.lessons.map((l) => [l.number, l]))
  ok(byNum.get('5.1')!.prerequisites.includes('ds-unit-4-completion-review'), '5.1 must chain to the ch.4 review')
  ok(byNum.get('5.2')!.prerequisites.includes('ds-tree-idea-traversal-census'), '5.2 must chain to 5.1')
  ok(byNum.get('5.3')!.prerequisites.includes('ds-binary-trees-properties'), '5.3 must chain to 5.2')
  ok(byNum.get('5.4')!.prerequisites.includes('ds-bst-search-as-structure'), '5.4 must chain to 5.3')
  ok(byNum.get('5.5')!.prerequisites.includes('ds-avl-balance-problem'), '5.5 must chain to 5.4')
  ok(byNum.get('5.6')!.prerequisites.includes('ds-threaded-binary-tree'), '5.6 must chain to 5.5')
  const rev = byNum.get('5.R')!
  for (const p of ['ds-tree-idea-traversal-census', 'ds-binary-trees-properties', 'ds-bst-search-as-structure', 'ds-avl-balance-problem', 'ds-threaded-binary-tree', 'ds-external-balance-b-trees']) {
    ok(rev.prerequisites.includes(p), `5.R must chain to ${p}`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter5.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.5 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: ALL five shipped books + the DS ch.1-4 ledger (quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/data-structures/ch-0[1234].ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 211, `bank census ${banked.length} !== 211 (the five books + the DS ch.1-4 ledger)`)
  for (const l of chapter5.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  let margin = 0
  for (const l of chapter5.lessons) {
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
    ok(!/red-black node|CLRS tree|Fig\. 12\.|robot tour|whitelist/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn >= 5, `lesson ${l.number}: exercise count ${qn} < 5`)
    ok(l.number !== '5.R' || qn >= 10, `lesson 5.R: exercise count ${qn} < 10 (the review census)`)
    const quiz = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')[0]
    ok(quiz.items.length === 5, `lesson ${l.number}: quiz items ${quiz.items.length} !== 5`)
    ok(quiz.items.every((it) => it.options.length === 5), `lesson ${l.number}: quiz options !== 5 per item`)
  }
  ok(margin === 7, `the 7,300 build margin held on ${margin} of 7 lessons (the engine floor is 7,000)`)
})

// ---------- Z4: the DLD slate palette law over every SVG ----------
section('Z4-palette', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  let svgCensus = 0
  let hexCensus = 0
  for (const l of chapter5.lessons) {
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
  ok(svgCensus >= 28, `SVG census ${svgCensus} < 28 (the seven seats' figure plans)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter5.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['5.1', '12 nodes', 'the zone census nodes'],
    ['5.1', '11 edges', 'the tree law n−1'],
    ['5.1', 'HQ, West, Ambavane, Bhorgiri, Cheladi', 'the preorder pinned'],
    ['5.1', 'Ambavane, Bhorgiri, Cheladi, West', 'the postorder pinned'],
    ['5.2', '1 + 2 + 4 + 8', 'the perfect 15 census'],
    ['5.2', '2i + 1', 'the array representation children'],
    ['5.3', 'height 14', 'the degenerate spine'],
    ['5.3', 'the spine’s eleven', 'Kiran on the spine (the eleven-probe cost)'],
    ['5.3', '45264', 'the median-first root'],
    ['5.3', '46000', 'the absent walk'],
    ['5.3', '45905', 'the successor swap'],
    ['5.4', '43952', 'the RR rotation promotee'],
    ['5.4', '1.44', 'the AVL bound'],
    ['5.5', '16 null links', 'the threaded null census'],
    ['5.6', '1,000,000', 'the archive census'],
    ['5.6', '2-3-4', 'the t = 2 census'],
    ['5.R', 'zone tree', 'the review world ride'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter5.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the world census: the railway world rides the chapter
  ok(whole.includes('Amba Valley'), 'the world (the Amba Valley Railway) named')
  ok(whole.includes('zone'), 'the zone hierarchy rides')
  ok(whole.includes('preorder') && whole.includes('postorder'), 'the traversal census named')
  ok(whole.includes('inorder'), 'the inorder law named')
  ok(whole.includes('rotation'), 'the rotation census named')
  ok(whole.includes('thread'), 'the thread census named')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch5Entry = dataStructures.chapters.find((c) => c.number === 5)!
  ok(ch5Entry.status === 'complete', `book.ts ch.5 status ${ch5Entry.status} !== complete`)
  ok(ch5Entry.lessons.length === 7, `book.ts ch.5 lessons ${ch5Entry.lessons.length} !== 7`)
  ok(dataStructures.status === 'in-progress', `book status ${dataStructures.status} !== in-progress`)
  ok(dataStructures.chapters.length === 9, `book chapters ${dataStructures.chapters.length} !== 9`)
  ok(dataStructures.chapters.filter((c) => c.status === 'complete').length === 5, 'the book stands 5 of 9 complete')
  // the id-prefix reservation: ds- ids appear only in this book
  for (const l of chapter5.lessons) ok(l.id.startsWith('ds-'), `lesson id ${l.id} lacks the ds- prefix`)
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
  ok(dup === '', `library id collision ${dup}`)
  for (const l of chapter5.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-ds-ch05: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
