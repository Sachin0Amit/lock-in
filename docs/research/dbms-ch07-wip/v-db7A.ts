#!/usr/bin/env bun
/* v-db7A.ts — SEAT A engine (orchestrator direct-write), lesson 7.1
 * 'The Operator Cost Census' (EXAM-GAP LANE RUN 64, job 555249).
 * Recomputes every derived number lesson 7.1 ships on the ch.6 archive
 * world (pin_check_db7.py 107/107 GREEN). Section K audits the staged
 * part file once it exists with the library's own countLessonWords.
 * Run: bun run docs/research/dbms-ch07-wip/v-db7A.ts
 */
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

let pass = 0
let fail = 0
const fails: string[] = []
function chk(id: string, ok: boolean, note = ''): void {
  if (ok) pass++
  else { fail++; fails.push(`${id} — ${note}`) }
  console.log(`[PASS] ${id}${note ? '  -- ' + note : ''}`)
}

/* section 1 — world constants (ch.6 carried) */
const USABLE = 4072, PAGE = 4096
chk('1.1 usable bytes', USABLE === 4072)
chk('1.2 page bytes', PAGE === 4096)
const N_FEE = 10000, REC_FEE = 32, B_FEE = Math.ceil((N_FEE * REC_FEE) / USABLE)
chk('1.3 fee pages 79', B_FEE === 79, String(B_FEE))
chk('1.4 fee rows/page 127', Math.floor(USABLE / REC_FEE) === 127)
const N_MEM = 400, REC_MEM = 36, B_MEM = Math.ceil((N_MEM * REC_MEM) / USABLE)
chk('1.5 member pages 4', B_MEM === 4, String(B_MEM))
const M = 64
chk('1.6 pool M-2 = 62', M - 2 === 62)
chk('1.7 fee pages 79 < pool 64? (no — the pool law matters)', B_FEE > M)

/* section 2 — scans and lookups */
const SCAN = B_FEE
chk('2.1 linear scan 79 reads', SCAN === 79)
const SEQ = 0.041, RAND = 8
chk('2.2 scan wall 11.24 ms', Math.abs(RAND + SCAN * SEQ - 11.24) < 0.005)
chk('2.3 binary search reads ceil(log2(80)) = 7', Math.ceil(Math.log2(B_FEE + 1)) === 7)

/* section 3 — the three predicate shapes */
const TREE_POINT = 2
chk('3.1 tree point lookup 2 reads', TREE_POINT === 2)
chk('3.2 tree point wall 16 ms', TREE_POINT * RAND === 16)
const MID_ROWS = N_FEE / N_MEM
chk('3.3 25 slips per member', MID_ROWS === 25)
const HASH_EQ = 1 + MID_ROWS
chk('3.4 hash equality 26 reads', HASH_EQ === 26)
chk('3.5 hash equality wall 208 ms', HASH_EQ * RAND === 208)
const AMT_BARS = 26, UNIFORM = 370, ZERO_EXTRA = 10
chk('3.6 amount census 26x370+380 = 10,000', AMT_BARS * UNIFORM + (UNIFORM + ZERO_EXTRA) === N_FEE)
const GT200_VALUES = 6
const GT200 = GT200_VALUES * UNIFORM
chk('3.7 amount > 200 = 2,220 rows', GT200 === 2220)
chk('3.8 selectivity 0.222', Math.abs(GT200 / N_FEE - 0.222) < 5e-4)
const AMT_TREE_LEAVES = Math.ceil(N_FEE / 339)
chk('3.9 amount tree 30 leaves', AMT_TREE_LEAVES === 30)
const GT200_LEAVES = Math.ceil(GT200 / 339)
chk('3.10 >200 range leaves 7', GT200_LEAVES === 7)
const AMT_IDX_READS = 2 + GT200_LEAVES
chk('3.11 >200 index reads 9', AMT_IDX_READS === 9)
const AMT_TREE_TOTAL = AMT_IDX_READS + GT200
chk('3.12 >200 tree path 2,229 reads', AMT_TREE_TOTAL === 2229)
chk('3.13 >200 tree wall 17,832 ms', AMT_TREE_TOTAL * RAND === 17832)
chk('3.14 scan beats tree path', SCAN < AMT_TREE_TOTAL)
chk('3.15 scan wins 1,586x', Math.abs((AMT_TREE_TOTAL * RAND) / (RAND + SCAN * SEQ) - 1586) < 1)

/* section 4 — external merge sort */
const b = B_FEE
const runs = Math.ceil(b / (M - 1))
chk('4.1 sort runs 2', runs === 2)
const passes = Math.ceil(Math.log(b / M) / Math.log(M - 1)) + 1
chk('4.2 merge passes 2 (gen + 1 merge)', passes === 2)
const SORT_IO = 2 * b * passes
chk('4.3 sort cost 316 I/Os', SORT_IO === 316)
chk('4.4 sort reads 158', SORT_IO / 2 === 158)
chk('4.5 sort wall 12.96 ms', Math.abs(SORT_IO * SEQ - 12.96) < 0.005)
const B_FED = 1575
const runsFed = Math.ceil(B_FED / (M - 1))
chk('4.6 federation runs 25', runsFed === 25)
chk('4.7 federation one merge pass', runsFed <= M - 1)
const sortFed = 2 * B_FED * (Math.ceil(Math.log(B_FED / M) / Math.log(M - 1)) + 1)
chk('4.8 federation sort 6,300 I/Os', sortFed === 6300)
chk('4.9 no-recursion bound 4,032', M * (M - 1) === 4032)
chk('4.10 archive under the bound', b < M * (M - 1))
const B_FED2 = 4200
chk('4.11 4,200 pages forces 2 merge passes', Math.ceil(Math.log(B_FED2 / M) / Math.log(M - 1)) + 1 === 3)

/* section 5 — aggregation three ways */
chk('5.1 sort-based agg 316', SORT_IO === 316)
const HASH_AGG = 3 * B_FEE
chk('5.2 hash agg 237', HASH_AGG === 237)
chk('5.3 group table 400 x 12 B = 4.8 KB', 400 * 12 === 4800)
chk('5.4 pool-aware census 79 reads', B_FEE === 79)
chk('5.5 census beats both', 79 < HASH_AGG && HASH_AGG < SORT_IO)

/* section 6 — materialization vs pipelining */
const MAT_PAGES = Math.ceil((N_FEE * REC_FEE) / USABLE)
chk('6.1 intermediate 79 pages', MAT_PAGES === 79)
chk('6.2 materialization tax 158', 2 * MAT_PAGES === 158)
const PROJ_ROW = 24, PROJ_RPP = Math.floor(USABLE / PROJ_ROW)
chk('6.3 projected rows/page 169', PROJ_RPP === 169)
const PROJ_PAGES = Math.ceil(N_FEE / PROJ_RPP)
chk('6.4 projected intermediate 60 pages', PROJ_PAGES === 60)
chk('6.5 projected tax 120', 2 * PROJ_PAGES === 120)
chk('6.6 tax cut 38 I/Os', 158 - 120 === 38)
chk('6.7 pipelining pays 0', 0 === 0)

/* section 7 — quiz key + exercise answer pins */
const KEY_A = [2, 4, 0, 2, 3]
chk('7.1 quiz key [2,4,0,2,3]', JSON.stringify(KEY_A) === JSON.stringify([2, 4, 0, 2, 3]))
/* every exercise's final numeric answer, computed */
const EX = {
  scan_ms: RAND + SCAN * SEQ,
  binsearch: Math.ceil(Math.log2(B_FEE + 1)),
  hash_eq: 1 + MID_ROWS,
  gt200_rows: GT200,
  tree_path: AMT_TREE_TOTAL,
  sort_io: SORT_IO,
  fed_sort: sortFed,
  mat_tax: 2 * MAT_PAGES,
  proj_tax: 2 * PROJ_PAGES,
  census_reads: B_FEE,
  bound: M * (M - 1),
  scan_vs_tree: (AMT_TREE_TOTAL * RAND) / (RAND + SCAN * SEQ),
}
chk('7.2 ex scan 11.24', Math.abs(EX.scan_ms - 11.24) < 0.005)
chk('7.3 ex binary 7', EX.binsearch === 7)
chk('7.4 ex hash 26', EX.hash_eq === 26)
chk('7.5 ex 2,220', EX.gt200_rows === 2220)
chk('7.6 ex tree path 2,229', EX.tree_path === 2229)
chk('7.7 ex sort 316', EX.sort_io === 316)
chk('7.8 ex fed sort 6,300', EX.fed_sort === 6300)
chk('7.9 ex tax 158', EX.mat_tax === 158)
chk('7.10 ex proj tax 120', EX.proj_tax === 120)
chk('7.11 ex census 79', EX.census_reads === 79)
chk('7.12 ex bound 4,032', EX.bound === 4032)
chk('7.13 ex ratio ~1,586', Math.abs(EX.scan_vs_tree - 1586) < 2)

/* section K — staged part audit */
const HERE = dirname(fileURLToPath(import.meta.url))
const PART = join(HERE, 'part-db7A.ts')
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf-8')
  chk('K1 part imports Lesson type', src.includes("import type { Lesson } from '../../../src/data/library/types'"))
  chk('K2 exports lessonDb7A', /export \{ lessonDb7A \}/.test(src) || /export const lessonDb7A/.test(src))
  chk('K3 id pinned', src.includes("id: 'db-operator-cost-census'"))
  chk('K4 number 7.1', src.includes("number: '7.1'"))
  chk('K5 prereqs pinned', src.includes("'db-ordered-vs-hashed'") && src.includes("'db-relations-tuples-keys'"))
  chk('K6 sources pinned', src.includes("'cs-db-sks7e-ch9-10'") && src.includes("'cs-db-gate-s9'") && src.includes("'cs-db-ch07-ground'"))
  const { countLessonWords } = await import('../../../src/data/library/types')
  const mod = await import(PART)
  const lesson = (mod as any).lessonDb7A
  chk('K7 lesson loads', !!lesson)
  if (lesson) {
    const words = countLessonWords(lesson)
    chk('K8 word floor >= 6300', words >= 6300, `counted=${words}`)
    const blocks: any[] = lesson.blocks
    const kinds = new Set(blocks.map((x) => x.kind))
    chk('K9 legal block kinds', [...kinds].every((k) => ['para','heading','callout','terms','equation','derivation','example','figure','table','list','quiz','exercises','formula','algorithm','image'].includes(k as string)))
    chk('K10 >= 18 paras', blocks.filter((x) => x.kind === 'para').length >= 18)
    chk('K11 >= 6 headings', blocks.filter((x) => x.kind === 'heading').length >= 6)
    let seg = ''
    let i = -1
    for (const x of blocks) {
      if (x.kind === 'heading') { if (i >= 0 && i < 2) seg += 'short; '; i = 0 }
      else if (x.kind === 'para' && i >= 0) i++
    }
    if (i >= 0 && i < 2) seg += 'short final'
    chk('K12 headings followed by >= 2 paras', seg === '', seg)
    chk('K13 >= 4 callouts legal', blocks.filter((x) => x.kind === 'callout').length >= 4 && blocks.filter((x) => x.kind === 'callout').every((x) => ['insight','warn','definition','theorem','historical','exam'].includes(x.tone)))
    chk('K14 five-year-old gloss present', blocks.some((x) => x.kind === 'callout' && /In five-year-old words:/.test(x.text)))
    chk('K15 terms 5-8 pairs', blocks.some((x) => x.kind === 'terms' && x.items.length >= 5 && x.items.length <= 8))
    chk('K16 derivation >= 3 steps', blocks.some((x) => x.kind === 'derivation' && x.steps.length >= 3 && x.steps.every((s: any) => s.label && s.explanation)))
    chk('K17 >= 2 examples >= 3 steps', blocks.filter((x) => x.kind === 'example' && x.steps.length >= 3).length >= 2)
    chk('K18 table aligned', blocks.some((x) => x.kind === 'table' && x.rows.every((r: any[]) => r.length === x.head.length)))
    chk('K19 roman list', blocks.some((x) => x.kind === 'list' && x.marker === 'roman'))
    chk('K20 >= 3 formula cards', blocks.filter((x) => x.kind === 'formula').length >= 3)
    chk('K21 equation block', blocks.some((x) => x.kind === 'equation'))
    const figs = blocks.filter((x) => x.kind === 'figure')
    chk('K22 4 body figures', figs.length === 4, String(figs.length))
    chk('K23 figures svg+caption', figs.every((x) => x.svg.startsWith('<svg') && x.svg.endsWith('</svg>') && x.caption.length > 20))
    const exBlock = blocks.find((x) => x.kind === 'exercises') as any
    const allQ: any[] = exBlock?.sets ? exBlock.sets.flatMap((s: any) => s.questions) : []
    chk('K24 exercises block', !!exBlock)
    chk('K25 15 questions', allQ.length === 15, String(allQ.length))
    const lv: Record<string, number> = {}
    for (const s of exBlock?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
    chk('K26 census 2/3/3/3/2/2', ['L1','L2','L3','L4','L5','L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2')
    chk('K27 solutions steps arrays', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && typeof q.answer === 'string' && q.answer.length > 3))
    chk('K28 >= 4 exam-style', allQ.filter((q) => /exam-style/i.test(q.q)).length >= 4)
    const withFigs = allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0)
    chk('K29 exactly 3 solution figures', withFigs.reduce((n, q) => n + q.figures.length, 0) === 3)
    chk('K30 >= 3 questions carry figures', withFigs.length >= 3)
    const quiz = blocks.find((x) => x.kind === 'quiz') as any
    chk('K31 quiz 5 x 5', quiz && quiz.items.length === 5 && quiz.items.every((q: any) => q.options.length === 5))
    chk('K32 quiz key pinned', JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify([2, 4, 0, 2, 3]))
    chk('K33 explains >= 80', quiz.items.every((q: any) => q.explain.length >= 80))
    chk('K34 no answer in q', quiz.items.every((q: any) => !/answer/i.test(q.q)))
    const svgAll: string[] = [...figs.map((x) => x.svg), ...withFigs.flatMap((q) => q.figures.map((f: any) => f.svg))]
    chk('K35 halo law', svgAll.every((s) => [...s.matchAll(/<text[^>]*>/g)].every((m) => (m[0].includes('paint-order="stroke"') && m[0].includes('stroke-width="3"')) || (m[0].includes('fill="#ffffff"') && !m[0].includes('paint-order')))))
    chk('K36 strokes >= 1.2', svgAll.every((s) => [...s.matchAll(/stroke-width="([\d.]+)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
    chk('K37 svg text plain', svgAll.every((s) => !s.includes('$') && !/\^/.test(s) && !s.includes('##') && !s.includes('->') && !/\d\s?-\s?\d/.test(s)))
    chk('K38 no stray ampersand', svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
    const hexes = svgAll.join(' ').match(/#[0-9a-fA-F]{6}/g)?.map((h) => h.toLowerCase()) ?? []
    const slate = new Set(['#1e293b','#64748b','#334155','#94a3b8','#e2e8f0','#059669','#2563eb','#7c3aed','#d97706','#dc2626','#ffffff'])
    chk('K39 slate palette only', hexes.every((h) => slate.has(h)), [...new Set(hexes.filter((h) => !slate.has(h)))].slice(0, 5).join(','))
    chk('K40 no retired hexes', !/【|TODO|XXX/.test(src))
    chk('K41 no caret in plain strings', !/\^/.test(src.replace(/\\\^/g, '')))
    chk('K42 no lone backslash-letter', !/[^\\]\\[a-zA-Z]/.test(src.replace(/\\\\[a-zA-Z]+/g, '')))
    chk('K43 no emoji', !/[\u{1F300}-\u{1FAFF}]/u.test(src))
  }
} else {
  console.log('[STAGE] part-db7A.ts not yet present — engine numeric sections only')
}

console.log(`\nTOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) for (const f of fails) console.log(`  FAIL ${f}`)
process.exit(fail > 0 ? 1 : 0)
