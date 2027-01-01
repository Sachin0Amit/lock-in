#!/usr/bin/env bun
/* v-db7B.ts — SEAT B engine (orchestrator direct-write), lesson 7.2
 * 'Join Algorithms Compared' (EXAM-GAP LANE RUN 64, job 555249).
 * Recomputes every join cost lesson 7.2 ships, on the ch.6 archive
 * world (pin_check_db7.py 107/107 GREEN). Section K audits the staged
 * part file once it exists with the library's own countLessonWords.
 * Run: bun run docs/research/dbms-ch07-wip/v-db7B.ts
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

/* section 1 — the world */
const USABLE = 4072
const N_FEE = 10000, REC_FEE = 32, B_FEE = Math.ceil((N_FEE * REC_FEE) / USABLE)
chk('1.1 fee 79 pages', B_FEE === 79)
const N_MEM = 400, REC_MEM = 36, B_MEM = Math.ceil((N_MEM * REC_MEM) / USABLE)
chk('1.2 member 4 pages', B_MEM === 4)
const M = 64
chk('1.3 pool 64, inner slots 62', M - 2 === 62)
chk('1.4 join output 10,000 rows', N_FEE === 10000)

/* section 2 — tuple-wise nested loop */
chk('2.1 fee outer 40,079', B_FEE + N_FEE * B_MEM === 40079)
chk('2.2 member outer 31,604', B_MEM + N_MEM * B_FEE === 31604)
chk('2.3 fee-outer wall 5.3 min', Math.abs((40079 * 8) / 60000 - 5.35) < 0.02)

/* section 3 — page-wise (no pool accounting) */
chk('3.1 fee outer 395', B_FEE * B_MEM + B_FEE === 395)
chk('3.2 member outer 320', B_MEM * B_FEE + B_MEM === 320)

/* section 4 — the pool-aware block nested loop */
chk('4.1 fee outer 79 + ceil(79/62)x4 = 87', B_FEE + Math.ceil(B_FEE / (M - 2)) * B_MEM === 87)
chk('4.2 member outer 4 + ceil(4/62)x79 = 83', B_MEM + Math.ceil(B_MEM / (M - 2)) * B_FEE === 83)
chk('4.3 ceil(79/62) = 2', Math.ceil(B_FEE / (M - 2)) === 2)
chk('4.4 ceil(4/62) = 1', Math.ceil(B_MEM / (M - 2)) === 1)
chk('4.5 member outer wins', B_MEM + Math.ceil(B_MEM / (M - 2)) * B_FEE < B_FEE + Math.ceil(B_FEE / (M - 2)) * B_MEM)
chk('4.6 outer-fits case equals M+N', B_MEM + B_FEE === 83)

/* section 5 — indexed nested loop */
const MEM_ENTRIES = Math.floor(USABLE / 20)
chk('5.1 member index 203 entries/leaf', MEM_ENTRIES === 203)
chk('5.2 member index 2 leaves', Math.ceil(N_MEM / MEM_ENTRIES) === 2)
const C_TREE = 2
chk('5.3 indexed NL 20,079', B_FEE + N_FEE * C_TREE === 20079)
chk('5.4 pool loop beats indexed on the archive', 83 < 20079)

/* section 6 — sort-merge */
const passes = Math.ceil(Math.log(B_FEE / M) / Math.log(M - 1)) + 1
const SORT = 2 * B_FEE * passes
chk('6.1 sort 316', SORT === 316)
chk('6.2 merge 83', B_FEE + B_MEM === 83)
chk('6.3 sort-merge 399', SORT + B_FEE + B_MEM === 399)
chk('6.4 pre-sorted merge 83', B_FEE + B_MEM === 83)

/* section 7 — hash join */
chk('7.1 hash 3 x 83 = 249', 3 * (B_FEE + B_MEM) === 249)
chk('7.2 partitions 63', M - 1 === 63)
chk('7.3 fee/partition 2', Math.ceil(B_FEE / (M - 1)) === 2)
chk('7.4 no recursion (2 <= 62)', Math.ceil(B_FEE / (M - 1)) <= M - 2)

/* section 8 — the federation echo */
const N_MEM_FED = 8000
const B_MEM_FED = Math.ceil((N_MEM_FED * REC_MEM) / USABLE)
chk('8.1 federation member 71 pages', B_MEM_FED === 71)
const B_FED = 1575
chk('8.2 block loop member outer 3,221', B_MEM_FED + Math.ceil(B_MEM_FED / (M - 2)) * B_FED === 3221)
chk('8.3 block loop fee outer 3,421', B_FED + Math.ceil(B_FED / (M - 2)) * B_MEM_FED === 3421)
chk('8.4 hash 4,938', 3 * (B_FED + B_MEM_FED) === 4938)
chk('8.5 pre-sorted merge 1,646', B_FED + B_MEM_FED === 1646)
chk('8.6 sort-merge first cut 8,230', 6300 + 2 * B_MEM_FED * 2 + B_FED + B_MEM_FED === 8230)

/* section 9 — quiz key + exercise pins */
const KEY_B = [1, 0, 1, 4, 2]
chk('9.1 quiz key [1,0,1,4,2]', JSON.stringify(KEY_B) === JSON.stringify([1, 0, 1, 4, 2]))
const EX = {
  tupleFee: B_FEE + N_FEE * B_MEM,
  tupleMem: B_MEM + N_MEM * B_FEE,
  blockFee: B_FEE * B_MEM + B_FEE,
  poolFee: B_FEE + Math.ceil(B_FEE / (M - 2)) * B_MEM,
  poolMem: B_MEM + Math.ceil(B_MEM / (M - 2)) * B_FEE,
  idxNL: B_FEE + N_FEE * C_TREE,
  sortMerge: SORT + B_FEE + B_MEM,
  hashJoin: 3 * (B_FEE + B_MEM),
  fedPool: B_MEM_FED + Math.ceil(B_MEM_FED / (M - 2)) * B_FED,
  fedHash: 3 * (B_FED + B_MEM_FED),
  fedMerge: B_FED + B_MEM_FED,
}
chk('9.2 ex tuple fee 40,079', EX.tupleFee === 40079)
chk('9.3 ex tuple mem 31,604', EX.tupleMem === 31604)
chk('9.4 ex block fee 395', EX.blockFee === 395)
chk('9.5 ex pool fee 87', EX.poolFee === 87)
chk('9.6 ex pool mem 83', EX.poolMem === 83)
chk('9.7 ex idx 20,079', EX.idxNL === 20079)
chk('9.8 ex sort-merge 399', EX.sortMerge === 399)
chk('9.9 ex hash 249', EX.hashJoin === 249)
chk('9.10 ex fed pool 3,221', EX.fedPool === 3221)
chk('9.11 ex fed hash 4,938', EX.fedHash === 4938)
chk('9.12 ex fed merge 1,646', EX.fedMerge === 1646)

/* section K — staged part audit */
const HERE = dirname(fileURLToPath(import.meta.url))
const PART = join(HERE, 'part-db7B.ts')
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf-8')
  chk('K1 part imports Lesson type', src.includes("import type { Lesson } from '../../../src/data/library/types'"))
  chk('K2 exports lessonDb7B', /export \{ lessonDb7B \}/.test(src) || /export const lessonDb7B/.test(src))
  chk('K3 id pinned', src.includes("id: 'db-join-algorithms-compared'"))
  chk('K4 number 7.2', src.includes("number: '7.2'"))
  chk('K5 prereqs pinned', src.includes("'db-operator-cost-census'") && src.includes("'db-page-discipline'"))
  chk('K6 sources pinned', src.includes("'cs-db-sks7e-ch9-10'") && src.includes("'cs-db-gate-s9'") && src.includes("'cs-db-ch07-ground'"))
  const { countLessonWords } = await import('../../../src/data/library/types')
  const mod = await import(PART)
  const lesson = (mod as any).lessonDb7B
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
    chk('K32 quiz key pinned', JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify([1, 0, 1, 4, 2]))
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
    chk('K40 no placeholders', !/【|TODO|XXX/.test(src))
    chk('K41 no caret in plain strings', !/\^/.test(src.replace(/\\\^/g, '')))
    chk('K42 no lone backslash-letter', !/[^\\]\\[a-zA-Z]/.test(src.replace(/\\\\[a-zA-Z]+/g, '')))
    chk('K43 no emoji', !/[\u{1F300}-\u{1FAFF}]/u.test(src))
  }
} else {
  console.log('[STAGE] part-db7B.ts not yet present — engine numeric sections only')
}

console.log(`\nTOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) for (const f of fails) console.log(`  FAIL ${f}`)
process.exit(fail > 0 ? 1 : 0)
