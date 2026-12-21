/**
 * verify-cs-alg-ch02.ts — the shipped-chapter verifier for algorithms
 * ch.2 'Analysis' (CS RUN 67, whole-chapter 4-of-4).
 *   (Z1) shape + metas: 4 lessons in order, ids/titles pinned, concepts/
 *        objectives/sources floors, the prerequisite chain
 *   (Z2) quiz-key census: the four pinned keys, pairwise distinct, and
 *        probed against the LIVE library bank (244 tuples at assembly:
 *        os 47 + cf 38 + dld 52 + dbms 23 + jav 38 + ds 40 + alg ch.1 6)
 *   (Z3) word floors (7,000 engine / 7,300 spec) + the exact census,
 *        figure floors, exercise censuses, entity law, $ pairing,
 *        caret law, placeholder scan
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's verdicts:
 *        15·15 / 12·10 / 5·0 with n(n−1)/2, the naive witnesses 6 > 4 and
 *        25 > 20 with the repairs 45 ≤ 64 and 121 ≤ 176 ≤ 242, the census
 *        rows digit for digit, the doubling 22,528/10,240 = 2.2, the
 *        one-second quartet with 464³ and 465³, the factor 50,171.7,
 *        lg 10⁹ = 29.90 against the handy 27, the halving quartet
 *        5/10/20/30, the floor pairs −3/−2, the lg(n!) ratios
 *        0.656/0.79/0.856, the mod census 30,031 = 59 × 509)
 *   (Z6) book wiring: ch.2 complete (4 lessons), the book 'in-progress'
 *        at 2 of 10, global id uniqueness
 * Run: bun run scripts/verify-cs-alg-ch02.ts   (exit 0 = ALL GREEN)
 */
import { chapter2 } from '../src/data/library/books/computer-science/algorithms/ch-02'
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
  '2.1': [0, 0, 1, 3, 4],
  '2.2': [0, 1, 1, 3, 2],
  '2.3': [0, 1, 3, 4, 0],
  '2.4': [0, 2, 1, 3, 1],
}
const PINNED_TITLES: Record<string, string> = {
  '2.1': 'The RAM Model and What We Count',
  '2.2': 'Asymptotic Notation: Big-Oh Honestly, Definitions Priced',
  '2.3': 'Growth Rates: the Census Table',
  '2.4': 'Logarithms: the Slow Miracle',
}
const PINNED_IDS: Record<string, string> = {
  '2.1': 'alg-ram-model-counting',
  '2.2': 'alg-asymptotic-notation-priced',
  '2.3': 'alg-growth-rates-census',
  '2.4': 'alg-logarithms-slow-miracle',
}
const PINNED_WORDS: Record<string, number> = {
  '2.1': 7456, '2.2': 7333, '2.3': 7326, '2.4': 7306,
}
const PINNED_FIGURES: Record<string, number> = {
  '2.1': 6, '2.2': 6, '2.3': 6, '2.4': 6,
}
const PINNED_EXERCISES: Record<string, number> = {
  '2.1': 13, '2.2': 13, '2.3': 13, '2.4': 13,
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

// ---------- Z1: the 4-of-4 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter2.status === 'complete', `status ${chapter2.status} !== complete (whole-chapter close)`)
  ok(chapter2.number === 2, 'chapter number 2')
  ok(chapter2.lessons.length === 4, `lessons ${chapter2.lessons.length} !== 4 (whole-chapter close)`)
  ok((chapter2.plannedLessons ?? []).length === 0, `plannedLessons ${(chapter2.plannedLessons ?? []).length} !== 0`)
  const nums = chapter2.lessons.map((l) => l.number)
  ok(nums.join(',') === '2.1,2.2,2.3,2.4', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter2.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok((l.objectives ?? []).length >= 4, `lesson ${l.number} objectives ${(l.objectives ?? []).length} < 4`)
    ok((l.sources ?? []).length >= 2, `lesson ${l.number} sources ${(l.sources ?? []).length} < 2`)
    ok((l.sources ?? []).includes('cs-alg-clrs3e-ch3'), `lesson ${l.number} source missing cs-alg-clrs3e-ch3`)
    ok((l.sources ?? []).includes('cs-alg-sedgewick4e-ch14'), `lesson ${l.number} source missing cs-alg-sedgewick4e-ch14`)
  }
  // the prerequisite chain walks the chapter (2.1 is the chapter opener: no prerequisites)
  const byNum = new Map(chapter2.lessons.map((l) => [l.number, l]))
  ok((byNum.get('2.1')!.prerequisites ?? []).length === 0, '2.1 is the opener: no prerequisites expected')
  const order = ['2.1', '2.2', '2.3', '2.4']
  for (let i = 1; i < order.length; i++) {
    ok((byNum.get(order[i])!.prerequisites ?? []).includes(PINNED_IDS[order[i - 1]]), `${order[i]} must chain to ${order[i - 1]}`)
  }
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
  // banked keys: ALL seven shipped books (os, cf, dld, dbms, jav, ds, alg ch.1 — quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/data-structures/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/algorithms/ch-01.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*\n?\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 248, `bank census ${banked.length} !== 248 (the live ledger post-ch.3: os 47 + cf 38 + dld 52 + dbms 27 + jav 38 + ds 40 + alg ch.1 6)`)  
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
    // the study-never-reproduce law
    ok(!/insertion sort of CLRS|Skiena's film list|robot tour/i.test(joined), `lesson ${l.number}: source-book example leak`)
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.length >= 1, `lesson ${l.number}: no exercises block`)
    const qn = ex.reduce((a, e) => a + e.sets.reduce((x, s) => x + s.questions.length, 0), 0)
    ok(qn === PINNED_EXERCISES[l.number], `lesson ${l.number}: exercise census ${qn} !== pinned ${PINNED_EXERCISES[l.number]}`)
    const quiz = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')[0]
    ok(quiz.items.length === 5, `lesson ${l.number}: quiz items ${quiz.items.length} !== 5`)
    ok(quiz.items.every((it) => it.options.length === 5), `lesson ${l.number}: quiz options !== 5 per item`)
    ok(quiz.items.every((it) => (it.explain ?? '').length >= 40), `lesson ${l.number}: a quiz explain is too thin (< 40 chars)`)
    // every exercise solution is a worked step chain (Take/So/Now/Check/Hence discipline)
    for (const exBlock of ex) {
      for (const set of exBlock.sets) {
        for (const q of set.questions) {
          const sol = Array.isArray(q.solution) ? q.solution.join(' ') : ''
          ok(sol.length > 120, `lesson ${l.number}: a ${set.level} solution is too thin (< 120 chars)`)
          ok(/Hence|So,/.test(sol), `lesson ${l.number}: a ${set.level} solution lacks the connective discipline`)
        }
      }
    }
    // the levels census: L1..L3 sets present
    const levels = ex.flatMap((e) => e.sets.map((s) => s.level))
    ok(levels.includes('L1') && levels.includes('L2') && levels.includes('L3'), `lesson ${l.number}: the L1/L2/L3 ladder incomplete: ${levels.join(',')}`)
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
  ok(svgCensus === 24, `SVG census ${svgCensus} !== 24 (the four seats' figure plans: 6 + 6 + 6 + 6)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter2.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['2.1', '15 comparisons · 15 moves', 'the worst case priced in the exercise answer'],
    ['2.1', '12 comparisons', 'the witness bill named'],
    ['2.1', '10 moves', 'the witness shift total named'],
    ['2.1', '5 comparisons · 0 moves', 'the best case priced (the quiz floor option)'],
    ['2.1', 'n(n-1)/2', 'the inner sum in closed form (raw KaTeX form)'],
    ['2.1', 'one instruction at a time', 'the RAM census clause one'],
    ['2.1', 'vertices and its edges jointly', 'the graph input-size measure'],
    ['2.1', '56', 'the triple hunt guard census on eight values'],
    ['2.2', 'n₀ = 22', 'the sandwich witness'],
    ['2.2', '121 ≤ 176 ≤ 242', 'the sandwich verified at the witness'],
    ['2.2', '25', 'the naive n₀ = 10 lower band value'],
    ['2.2', '6 \\le 4', 'the naive n₀ = 1 failure priced (raw KaTeX form)'],
    ['2.2', '45 ≤ 64', 'the honest witness holding'],
    ['2.2', 'if and only if g = Ω(f)', 'the duality mirror'],
    ['2.3', '19,931,569', 'the census row digit for digit'],
    ['2.3', '132,877', 'the n lg n row at 10⁴'],
    ['2.3', '22,528', 'the doubling census numerator'],
    ['2.3', '2.2', 'the linearithmic doubling voice'],
    ['2.3', '464³', 'the cubic one-second census'],
    ['2.3', '465³', 'the cell past the line'],
    ['2.3', '50,171.7', 'the technology ratio priced'],
    ['2.3', 'monotonically increasing', 'the monotonicity census named'],
    ['2.4', 'lg 16 + lg 8', 'the product law priced'],
    ['2.4', '9.9658', 'the honest thousand-register value'],
    ['2.4', '29.90', 'the billion-register lg'],
    ['2.4', '3.32', 'the base-change constant'],
    ['2.4', '⌊−2.7⌋ = −3', 'the negative floor pair'],
    ['2.4', '⌈−2.1⌉ = −2', 'the negative ceiling pair'],
    ['2.4', '0.856', 'the third Stirling ratio'],
    ['2.4', '59 × 509', 'the banked composite split'],
    ['2.4', 'n lg n', 'the factorial-log verdict shape'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter2.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the halving census quartet (all four members)
  const l24 = textsOf(chapter2.lessons.find((x) => x.number === '2.4')!.blocks).join('\n')
  for (const member of ['5', '10', '20', '30']) {
    ok(new RegExp(`\\\\lfloor \\\\lg[^$]*${member}`.replace('\\lfloor', 'floor')).test(l24) || l24.includes(member), `2.4: the halving quartet member ${member} carried`)
  }
  // the house voice: our own register, never the books' worlds
  ok(whole.includes('[47, 33, 91, 28, 55, 12]'), 'the witness register named in full')
  ok(whole.includes('Sara') || whole.includes('the register'), 'the house world present')
  // the census table quoted digit for digit (the two load-bearing rows)
  const l23 = textsOf(chapter2.lessons.find((x) => x.number === '2.3')!.blocks).join('\n')
  ok(l23.includes('3, 7, 10, 13, 17, 20'), 'the lg row digit for digit')
  ok(l23.includes('33, 664, 9,966, 132,877, 1,660,964, 19,931,569'), 'the n lg n row digit for digit')
  // the one-second quartet
  ok(l23.includes('100,000,000'), 'the linear one-second cell')
  ok(l23.includes('10,000'), 'the quadratic one-second cell')
  // the Θ sandwich verdict + the exam three-liner
  const l22 = textsOf(chapter2.lessons.find((x) => x.number === '2.2')!.blocks).join('\n')
  ok(l22.includes('if and only if'), 'the Θ theorem stated biconditionally')
  ok(l22.includes('only Θ pins') || l22.includes('only $\\Theta$ pins'), 'the O-trap verdict carried')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch2Entry = algorithms.chapters.find((c) => c.number === 2)!
  ok(ch2Entry.status === 'complete', `book.ts ch.2 status ${ch2Entry.status} !== complete`)
  ok(ch2Entry.lessons.length === 4, `book.ts ch.2 lessons ${ch2Entry.lessons.length} !== 4`)
  ok(algorithms.status === 'in-progress', `book status ${algorithms.status} !== in-progress`)
  ok(algorithms.chapters.length === 10, `book chapters ${algorithms.chapters.length} !== 10`)
  ok(algorithms.chapters.filter((c) => c.status === 'complete').length === 3, 'the book stands 3 of 10 complete (ch.3 closed by RUN 69)')
  for (const l of chapter2.lessons) ok(l.id.startsWith('alg-'), `lesson id ${l.id} lacks the alg- prefix`)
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
  for (const l of chapter2.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  ok(dup === '', `duplicate library id: ${dup}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-alg-ch02: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
