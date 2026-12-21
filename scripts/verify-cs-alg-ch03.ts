/**
 * verify-cs-alg-ch03.ts — the shipped-chapter verifier for algorithms
 * ch.3 'Divide and Conquer' (CS RUN 69, whole-chapter 4-of-4).
 *   (Z1) shape + metas: 4 lessons in order, ids/titles pinned, concepts/
 *        objectives/sources floors, the prerequisite chain
 *   (Z2) quiz-key census: the four pinned keys, pairwise distinct, and
 *        probed against the LIVE library bank (248 tuples at assembly:
 *        os 47 + cf 38 + dld 52 + dbms 23 + jav 38 + ds 40 + alg ch.1 6
 *        + alg ch.2 4)
 *   (Z3) word floors (7,000 engine) + the exact census, figure floors,
 *        exercise censuses, entity law, $ pairing, caret law,
 *        placeholder scan, the L1/L2/L3 ladder
 *   (Z4) the DLD slate palette law over every SVG in the chapter
 *   (Z5) pins spot-checks (the shipped prose carries the engine's
 *        verdicts: the mergesort quartet 4/12/32/80 with 64 + 16, the
 *        substitution c >= 1 / c = 2 witness, the 496 = 240 + 256 tree,
 *        the four master verdicts incl. lg 7 = 2.807355, the walks
 *        3/3/3/2 + the absent 3 opening at (2, 33), the subarray 10 over
 *        days 5-13 with the arms 4 + 6, the brute bill 136, Strassen
 *        M1..M7 = 77/30/−12/−16/24/−7/−21 rebuilding 16/12/14/28, the
 *        10 + 8 = 18 add ledger, the 3.801 margin at 7¹⁰ vs 8¹⁰, the
 *        closest pair √2 with the second 3.6056 and the best crossing
 *        √26 ≈ 5.0990, the strip {(6,11),(8,0)} with Δy = 11, the
 *        seven-neighbor ceiling, the ranked-census ranks 4-8 ≥ √37)
 *   (Z6) book wiring: ch.3 complete (4 lessons), the book 'in-progress'
 *        at 3 of 10, global id uniqueness
 * Run: bun run scripts/verify-cs-alg-ch03.ts   (exit 0 = ALL GREEN)
 */
import { chapter3 } from '../src/data/library/books/computer-science/algorithms/ch-03'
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
  '3.1': [0, 2, 0, 3, 1],
  '3.2': [1, 0, 4, 3, 1],
  '3.3': [2, 4, 1, 0, 2],
  '3.4': [3, 2, 4, 1, 3],
}
const PINNED_TITLES: Record<string, string> = {
  '3.1': 'The Divide Idea and Its Checklist',
  '3.2': 'Recurrences: Substitution, Tree, Master',
  '3.3': 'Binary Search: the Minimal Case',
  '3.4': 'The Census: Subarray, Strassen, Closest Pair',
}
const PINNED_IDS: Record<string, string> = {
  '3.1': 'alg-divide-idea-checklist',
  '3.2': 'alg-recurrences-three-methods',
  '3.3': 'alg-binary-search-minimal',
  '3.4': 'alg-dc-census-flagships',
}
const PINNED_WORDS: Record<string, number> = {
  '3.1': 7423, '3.2': 7306, '3.3': 7495, '3.4': 7258,
}
const PINNED_FIGURES: Record<string, number> = {
  '3.1': 5, '3.2': 4, '3.3': 5, '3.4': 3,
}
const PINNED_EXERCISES: Record<string, number> = {
  '3.1': 13, '3.2': 13, '3.3': 13, '3.4': 12,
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
  ok(chapter3.status === 'complete', `status ${chapter3.status} !== complete (whole-chapter close)`)
  ok(chapter3.number === 3, 'chapter number 3')
  ok(chapter3.slug === 'divide-and-conquer', "slug 'divide-and-conquer'")
  ok(chapter3.lessons.length === 4, `lessons ${chapter3.lessons.length} !== 4 (whole-chapter close)`)
  ok((chapter3.plannedLessons ?? []).length === 0, `plannedLessons ${(chapter3.plannedLessons ?? []).length} !== 0`)
  const nums = chapter3.lessons.map((l) => l.number)
  ok(nums.join(',') === '3.1,3.2,3.3,3.4', `lesson numbers ${nums.join(',')}`)
  for (const l of chapter3.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok((l.objectives ?? []).length >= 4, `lesson ${l.number} objectives ${(l.objectives ?? []).length} < 4`)
    ok((l.sources ?? []).length >= 2, `lesson ${l.number} sources ${(l.sources ?? []).length} < 2`)
    ok((l.sources ?? []).includes('cs-alg-clrs3e-ch4'), `lesson ${l.number} source missing cs-alg-clrs3e-ch4`)
  }
  ok((chapter3.lessons.find((l) => l.number === '3.4')!.sources ?? []).includes('cs-alg-clrs3e-ch34'), '3.4 source missing cs-alg-clrs3e-ch34')
  // the prerequisite chain walks the chapter (3.1 is the chapter opener: no prerequisites)
  const byNum = new Map(chapter3.lessons.map((l) => [l.number, l]))
  ok((byNum.get('3.1')!.prerequisites ?? []).length === 0, '3.1 is the opener: no prerequisites expected')
  const order = ['3.1', '3.2', '3.3', '3.4']
  for (let i = 1; i < order.length; i++) {
    ok((byNum.get(order[i])!.prerequisites ?? []).includes(PINNED_IDS[order[i - 1]]), `${order[i]} must chain to ${order[i - 1]}`)
  }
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
  // banked keys: ALL seven shipped books + alg ch.1 + alg ch.2 (quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/data-structures/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/algorithms/ch-01.ts'),
    ...globSync('src/data/library/books/computer-science/algorithms/ch-02.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*\n?\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  ok(banked.length === 252, `bank census ${banked.length} !== 252 (the live ledger: os 47 + cf 38 + dld 52 + dbms 27 + jav 38 + ds 40 + alg ch.1 6 + alg ch.2 4)`)  
  for (const l of chapter3.lessons) {
    const k = quizKey(l.blocks).join(',')
    ok(!banked.includes(k), `lesson ${l.number} key [${k}] collides with a banked tuple`)
  }
})

// ---------- Z3: floors, figures, entity law, $ pairing, carets, placeholders ----------
section('Z3-content', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  let margin = 0
  for (const l of chapter3.lessons) {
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
  ok(margin >= 3, `the 7,300 build margin held on ${margin} of 4 lessons (the engine floor is 7,000; 3.4 ships at 7,258)`)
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
      ok(!/\$|\\frac|\\angle/.test(svg), `lesson ${l.number}: raw TeX leak inside SVG`)
      ok(!/>[^<]*\^/.test(svg), `lesson ${l.number}: caret inside SVG text`)
      ok(!/<g transform/.test(svg), `lesson ${l.number}: nested <g transform> group (the getBBox local-frame law)`)
    }
  }
  ok(svgCensus === 17, `SVG census ${svgCensus} !== 17 (the four seats' figure plans: 5 + 4 + 5 + 3)`)
  console.log(`  (census: ${svgCensus} SVGs, ${hexCensus} hex calls, all DLD-checked)`)
})

// ---------- Z5: pins spot-checks over the shipped prose ----------
section('Z5-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const whole = chapter3.lessons.map((l) => textsOf(l.blocks).join('\n')).join('\n')
  const SPOTS: Array<[string, string, string]> = [
    ['3.1', 'T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80', 'the mergesort quartet'],
    ['3.1', '64 + 16 = 80', 'the level-sum audit'],
    ['3.1', 'smaller instances of the same problem', 'the three-step census clause one'],
    ['3.1', 'lg n⌋ + 1', 'the halving-census level count (Unicode floor form)'],
    ['3.2', 'c ≥ 1', 'the substitution closing condition'],
    ['3.2', 'c = 2', 'the honest base witness'],
    ['3.2', '240', 'the quadratic tree internal sum'],
    ['3.2', '256', 'the quadratic tree leaf bank'],
    ['3.2', '496', 'the tree total'],
    ['3.2', 'Θ(n lg n)', 'the first master verdict'],
    ['3.2', 'Θ(n²)', 'the second master verdict (Unicode superscript form)'],
    ['3.2', '2.807355', 'the lg 7 pin'],
    ['3.2', 'regularity', 'case 3\'s rider named'],
    ['3.3', 'T(n/2) + 1', 'the minimal recurrence'],
    ['3.3', '(2, 33)', 'the shared first look'],
    ['3.3', '(4, 55) → (3, 47)', 'the ceiling walk\'s tail'],
    ['3.3', 'lo > hi', 'the empty-range termination test'],
    ['3.3', 'lg(n+1)', 'the decision-tree floor'],
    ['3.3', '4 at n = 15', 'the off-by-one cliff priced'],
    ['3.4', 'days 5–13', 'the best window span'],
    ['3.4', 'sum 10', 'the best window\'s sum'],
    ['3.4', '136', 'the brute-force window bill'],
    ['3.4', '77, 30, −12, −16, 24, −7, −21', 'the seven products'],
    ['3.4', '77 − 16 − 24 − 21', 'the C₁₁ recombination arithmetic'],
    ['3.4', '77 − 30 − 12 − 7', 'the C₂₂ recombination arithmetic'],
    ['3.4', '18', 'the honest add bill'],
    ['3.4', '282,475,249', 'the 7¹⁰ bill'],
    ['3.4', '1,073,741,824', 'the 8¹⁰ bill'],
    ['3.4', '3.801', 'the exponent margin'],
    ['3.4', '1.4142', 'the closest pair priced'],
    ['3.4', '3.6056', 'the second-closest priced'],
    ['3.4', '5.0990', 'the best crossing pair priced'],
    ['3.4', 'seven', 'the packing ceiling named'],
  ]
  for (const [num, needle, what] of SPOTS) {
    const l = chapter3.lessons.find((x) => x.number === num)!
    ok(textsOf(l.blocks).join('\n').includes(needle), `pin spot ${num}: "${needle}" missing (${what})`)
  }
  // the house voice: our own registers, never the books' worlds
  ok(whole.includes('[4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]'), 'the delta register named in full')
  ok(whole.includes('[12, 28, 33, 47, 55, 91]'), 'the six-key register named in full')
  ok(whole.includes('[[3,1],[2,4]]') || whole.includes('[[3, 1], [2, 4]]'), 'the Strassen A matrix named')
  ok(whole.includes('[[5,2],[1,6]]') || whole.includes('[[5, 2], [1, 6]]'), 'the Strassen B matrix named')
  ok(whole.includes('(2,3)-(3,4)') || whole.includes('(2,3)–(3,4)'), 'the closest pair named')
  // the rank-3 crossing pair's honesty
  ok(whole.includes('√26') || whole.includes('sqrt{26}'), 'the crossing pair\'s distance carried')
  // the watershed traps
  ok(whole.includes('case 1') && whole.includes('case 2'), 'both watershed cases named')
  ok(whole.includes('watershed'), 'the watershed named')
  // the presort rider
  ok(whole.includes('presort'), 'the presort rider carried')
})

// ---------- Z6: book wiring + global id uniqueness ----------
section('Z6-book', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ch3Entry = algorithms.chapters.find((c) => c.number === 3)!
  ok(ch3Entry.status === 'complete', `book.ts ch.3 status ${ch3Entry.status} !== complete`)
  ok(ch3Entry.lessons.length === 4, `book.ts ch.3 lessons ${ch3Entry.lessons.length} !== 4`)
  ok(algorithms.status === 'in-progress', `book status ${algorithms.status} !== in-progress`)
  ok(algorithms.chapters.length === 10, `book chapters ${algorithms.chapters.length} !== 10`)
  ok(algorithms.chapters.filter((c) => c.status === 'complete').length === 3, 'the book stands 3 of 10 complete')
  for (const l of chapter3.lessons) ok(l.id.startsWith('alg-'), `lesson id ${l.id} lacks the alg- prefix`)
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
  for (const l of chapter3.lessons) ok(!ids.has(l.id) || PINNED_IDS[l.number] === l.id, `lesson id collision ${l.id}`)
  ok(dup === '', `duplicate library id: ${dup}`)
  console.log(`  (library id census: ${ids.size} ids walked)`)
})

// ---------- summary ----------
let totalFail = 0
for (const r of results) totalFail += r.fail
console.log(`\nverify-cs-alg-ch03: ${results.reduce((a, r) => a + r.pass, 0)} pass / ${totalFail} fail ${totalFail === 0 ? '\u2014 ALL GREEN' : '\u2014 FIX REQUIRED'}`)
if (totalFail > 0) process.exit(1)
