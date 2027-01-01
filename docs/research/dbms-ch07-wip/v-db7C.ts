#!/usr/bin/env bun
/* ==================================================================
 * v-db7C.ts — SEAT C engine, lesson 7.3 'The Optimizer's Transformation
 * Rules' (EXAM-GAP LANE RUN 64, job 555249, wave 2 retry).
 *
 * Recomputes EVERY derived number lesson 7.3 ships, on the ch.6 archive
 * world pinned by pin_check_db7.py (107/107 GREEN). Section K audits the
 * staged part file (part-db7C.ts) once it exists — format floors, SVG
 * hygiene, palette, quiz key, word count — using the library's own
 * countLessonWords counter, so the engine is a pre-verifier, not a stub.
 *
 * Run:  bun run docs/research/dbms-ch07-wip/v-db7C.ts   (from /home/z/my-project)
 * ================================================================== */
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

let pass = 0
let fail = 0
const fails: string[] = []

function chk(id: string, ok: boolean, note: string): void {
  if (ok) pass++
  else {
    fail++
    fails.push(`${id} — ${note}`)
  }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}  ${note}`)
}

/* ---------- small numeric helpers ---------- */
const ceil = (x: number): number => Math.ceil(x)
const floor = (x: number): number => Math.floor(x)
const round = (x: number, d = 2): number => {
  const f = 10 ** d
  return Math.round(x * f) / f
}
const fmt = (n: number): string => n.toLocaleString('en-US')

/* ---------- the world (GROUND.md / pin_check_db7.py) ---------- */
const PAGE = 4096
const USABLE = 4072 // 4096 − 24 header
const REC_FEE = 32 // slip 4 + mid 4 + ftitle 16 + amount 4 + paid_on 4
const REC_MEM = 36 // mid 4 + mname 16 + mcity 16
const N_FEE = 10000
const N_MEM = 400
const M = 64 // buffer pool pages
const RAND_MS = 8
const SEQ_MS = 0.041
const CITY = { Pune: 120, Delhi: 110, Nashik: 90, Mumbai: 80 }

/* ==================================================================
 * S1 — the archive world
 * ================================================================== */
console.log('== S1 the archive world ==')
chk('A1', USABLE === PAGE - 24, `usable 4072 = ${PAGE} − 24 = ${USABLE}`)
const feeRpp = floor(USABLE / REC_FEE)
const feePages = ceil((N_FEE * REC_FEE) / USABLE)
chk('A2', feeRpp === 127 && feePages === 79, `fee floor(4072/32)=${feeRpp}/page; ceil(10000×32/4072)=${feePages} pages`)
const memRpp = floor(USABLE / REC_MEM)
const memPages = ceil((N_MEM * REC_MEM) / USABLE)
chk('A3', memRpp === 113 && memPages === 4, `member floor(4072/36)=${memRpp}/page; ceil(400×36/4072)=${memPages} pages`)
chk('A4', N_MEM * 25 === N_FEE, `400 members × 25 slips = ${fmt(N_MEM * 25)} fee rows`)
chk('A5', CITY.Pune + CITY.Delhi + CITY.Nashik + CITY.Mumbai === N_MEM, `city census 120+110+90+80 = ${CITY.Pune + CITY.Delhi + CITY.Nashik + CITY.Mumbai}`)
const amountBars = 27
const histTotal = 26 * 370 + 380
chk('A6', amountBars === 27 && histTotal === N_FEE, `27 amount bars; 26×370 + 380 = ${fmt(histTotal)}`)

/* ==================================================================
 * S2 — the plan space (6 left-deep orders; 12 join trees)
 * ================================================================== */
console.log('== S2 the plan space ==')
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1))
chk('B1', fact(3) === 6, `3! = ${fact(3)} left-deep orders`)
const permute = (xs: string[]): string[][] =>
  xs.length <= 1 ? [xs] : xs.flatMap((x, i) => permute([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]))
const perms = permute(['fee', 'member', 'film'])
chk('B2', perms.length === 6 && new Set(perms.map((p) => p.join(','))).size === 6, `enumerated ${perms.length} distinct permutations`)
const catalan = (n: number): number => {
  let c = 1
  for (let i = 0; i < n; i++) c = (c * 2 * (2 * i + 1)) / (i + 2)
  return Math.round(c)
}
chk('B3', catalan(2) === 2, `Catalan(2) = ${catalan(2)} parenthesis shapes for 3 leaves`)

type Tree = { readonly kind: 'leaf'; readonly name: string } | { readonly kind: 'join'; readonly l: Tree; readonly r: Tree }
const genTrees = (rels: string[]): Tree[] => {
  if (rels.length === 1) return [{ kind: 'leaf', name: rels[0] }]
  const out: Tree[] = []
  const n = rels.length
  for (let mask = 1; mask < (1 << n) - 1; mask++) {
    const A: string[] = []
    const B: string[] = []
    for (let i = 0; i < n; i++) (mask & (1 << i) ? A : B).push(rels[i])
    for (const a of genTrees(A)) for (const b of genTrees(B)) out.push({ kind: 'join', l: a, r: b })
  }
  return out
}
const isLeaf = (t: Tree): boolean => t.kind === 'leaf'
const isLeftDeep = (t: Tree): boolean => (t.kind === 'leaf' ? true : isLeaf(t.r) && isLeftDeep(t.l))
const treeStr = (t: Tree): string => (t.kind === 'leaf' ? t.name : `(${treeStr(t.l)} ⋈ ${treeStr(t.r)})`)
const rels3 = ['fee', 'member', 'film']
const trees3 = genTrees(rels3)
const leftDeep3 = trees3.filter(isLeftDeep)
chk('B4', trees3.length === 12, `generated ${trees3.length} join trees over 3 relations (3! × Catalan(2))`)
chk('B5', leftDeep3.length === 6, `left-deep among them: ${leftDeep3.length}`)
chk('B6', genTrees(['fee', 'member']).length === 2 && catalan(1) === 1, `two relations: 2! × Catalan(1) = 2 trees`)
const trees4 = genTrees(['a', 'b', 'c', 'd'])
chk('B7', trees4.length === 120 && catalan(3) === 5, `four relations: 4! × Catalan(3) = ${trees4.length} trees`)
const trees5 = genTrees(['a', 'b', 'c', 'd', 'e'])
chk('B8', trees5.length === 1680 && catalan(4) === 14, `five relations: 5! × Catalan(4) = ${fmt(trees5.length)} trees`)
const big10 = fact(10) * catalan(9)
chk('B9', big10 === 17643225600, `ten relations: 10! × Catalan(9) = ${fmt(big10)} plans — brute force is dead`)

/* ==================================================================
 * S3 — plan P0: join first (87) + the materialization tax (158) = 245
 * ================================================================== */
console.log('== S3 plan P0 ==')
const BH = M - 2 // 62 pool slots for the outer chunks
const poolFeeOut = 79 + ceil(79 / BH) * 4
chk('C1', poolFeeOut === 87, `block nested loop, fee outer: 79 + ceil(79/62)×4 = ${poolFeeOut}`)
const poolMemOut = 4 + ceil(4 / BH) * 79
chk('C2', poolMemOut === 83, `block nested loop, member outer: 4 + ceil(4/62)×79 = ${poolMemOut}`)
chk('C3', poolMemOut === 4 + 79, `outer-fits special case = M+N = ${poolMemOut}`)
const joinRows = N_FEE // every member has exactly 25 slips
chk('C4', joinRows === 10000, `join output ${fmt(joinRows)} rows (each of 400 members holds exactly 25 slips)`)
const matPages = ceil((joinRows * REC_FEE) / USABLE)
chk('C5', matPages === 79, `the 10,000-row intermediate at the fee record's 32 B: ceil(10000×32/4072) = ${matPages} pages`)
const matTax = 2 * matPages
chk('C6', matTax === 158, `materialization tax = write ${matPages} + read ${matPages} = ${matTax} I/Os`)
const P0 = poolFeeOut + matTax
chk('C7', P0 === 245, `P0 join-first materialized = 87 + 158 = ${P0} I/Os`)
chk('C8', poolFeeOut === 87 && P0 - poolFeeOut === 158, `P0 pipelined = ${poolFeeOut} I/Os — pipelining erases the 158 tax`)

/* ==================================================================
 * S4 — plan P1: selection pushdown, pipelined tuple-wise (8,959)
 * ================================================================== */
console.log('== S4 plan P1 ==')
const gt200values = [0, 10, 210].length === 3 ? Array.from({ length: 27 }, (_, i) => i * 10).filter((v) => v > 200) : []
chk('D1', gt200values.length === 6 && gt200values[0] === 210 && gt200values[5] === 260, `amount > 200 shades ${gt200values.length} bars: 210..260 step 10`)
const GT200 = gt200values.length * 370
chk('D2', GT200 === 2220, `6 × 370 = ${fmt(GT200)} fee slips survive σ_amount>200`)
const sel200 = round(GT200 / N_FEE, 3)
chk('D3', sel200 === 0.222, `selectivity 2,220/10,000 = ${sel200}`)
const P1 = 79 + GT200 * 4
chk('D4', P1 === 8959, `P1 pushdown pipelined tuple-wise: 79 + 2,220×4 = ${fmt(P1)}`)
const tupleFeeOut = 79 + N_FEE * 4
chk('D5', tupleFeeOut === 40079, `unpushed tuple-wise fee outer: 79 + 10,000×4 = ${fmt(tupleFeeOut)}`)
const saved = tupleFeeOut - P1
chk('D6', saved === 31120, `pushdown saves (10,000 − 2,220)×4 = ${fmt(saved)} member-page probes`)
const ratio41 = round(tupleFeeOut / P1, 2)
chk('D7', ratio41 === 4.47, `P1 is ${ratio41}× cheaper than the unpushed tuple-wise plan`)
const perFeePage = round(GT200 / feePages, 1)
chk('D8', perFeePage >= 1, `~${perFeePage} qualifying slips per fee page ≥ 1 — the scan still touches all 79 pages (rows, not pages, shrink)`)

/* ==================================================================
 * S5 — plan P2: the amount tree path (2,229), priced and rejected
 * ================================================================== */
console.log('== S5 plan P2 ==')
const rangeLeaves = ceil(GT200 / 339)
chk('E1', rangeLeaves === 7, `range leaves: ceil(2,220/339) = ${rangeLeaves}`)
const idxReads = 2 + rangeLeaves
chk('E2', idxReads === 9, `index reads: 2 (descend) + ${rangeLeaves} (leaves) = ${idxReads}`)
const P2 = idxReads + GT200
chk('E3', P2 === 2229, `P2 tree path: ${idxReads} + 2,220 fetches = ${fmt(P2)} reads`)
chk('E4', feePages < P2, `the optimizer REJECTS P2: the 79-page scan beats 2,229`)
chk('E5', round(P2 / feePages, 1) === 28.2, `read ratio 2,229/79 = ${round(P2 / feePages, 1)}× against the scan`)
const treeWall = round(P2 * RAND_MS, 0)
chk('E6', treeWall === 17832, `P2 wall clock: 2,229 × 8 ms = ${fmt(treeWall)} ms`)
const scanMs = round(RAND_MS + feePages * SEQ_MS, 2)
const wallRatio = round(treeWall / scanMs, 0)
chk('E7', scanMs === 11.24 && wallRatio === 1586, `scan wall ${scanMs} ms; the tree loses ${fmt(wallRatio)}× on time too`)

/* ==================================================================
 * S6 — plan P3: projection pushdown (207); the price ladder
 * ================================================================== */
console.log('== S6 plan P3 and the ladder ==')
const projRow = 4 + 16 + 4 // mid + mname + amount
chk('F1', projRow === 24, `projected row: mid 4 + mname 16 + amount 4 = ${projRow} B`)
const projRpp = floor(USABLE / projRow)
chk('F2', projRpp === 169, `projected rows per page: floor(4072/24) = ${projRpp}`)
const projPages = ceil(joinRows / projRpp)
chk('F3', projPages === 60, `projected intermediate: ceil(10,000/169) = ${projPages} pages`)
const projTax = 2 * projPages
chk('F4', projTax === 120 && matTax - projTax === 38, `tax ${projTax} I/Os — the cut 158 → 120 saves ${matTax - projTax}`)
const P3 = poolFeeOut + projTax
chk('F5', P3 === 207, `P3 projection pushdown materialized = 87 + 120 = ${P3} I/Os`)
const ladder = [poolFeeOut, P3, P0, P2, P1]
chk('F6', ladder.join(',') === '87,207,245,2229,8959', `ladder ascending: ${ladder.join(' < ')}`)
chk('F7', Math.min(P0, P1, P2, P3) === P3, `cheapest MATERIALIZED plan = P3 at ${P3}; cheapest overall = pipelined 87`)

/* ==================================================================
 * S7 — the Pune variant: 0.3 selectivity, tree 123 vs scan 4
 * ================================================================== */
console.log('== S7 the Pune variant ==')
const PUNE = CITY.Pune
chk('G1', PUNE === 120, `Pune holds ${PUNE} of 400 members`)
const selPune = round(PUNE / N_MEM, 1)
chk('G2', selPune === 0.3, `selectivity 120/400 = ${selPune}`)
const mcityCap = floor(USABLE / 20) // 20-byte index entries
chk('G3', mcityCap === 203, `mcity tree capacity: floor(4072/20) = ${mcityCap} entries/leaf`)
const mcityLeaves = ceil(N_MEM / mcityCap)
chk('G4', mcityLeaves === 2, `mcity tree leaves: ceil(400/203) = ${mcityLeaves}`)
const puneLeaves = ceil(PUNE / mcityCap)
chk('G5', puneLeaves === 1, `Pune's 120 entries fit ${puneLeaves} leaf`)
const punePath = 2 + puneLeaves + PUNE
chk('G6', punePath === 123, `tree path: 2 + 1 + 120 = ${punePath} reads`)
chk('G7', memPages < punePath, `the optimizer keeps the 4-page member scan (${memPages} < ${punePath})`)
chk('G8', round(punePath / memPages, 2) === 30.75, `the tree path costs 123/4 = ${round(punePath / memPages, 2)}× the scan`)

/* ==================================================================
 * S8 — the estimate law and the histogram
 * ================================================================== */
console.log('== S8 estimates ==')
const Vfee = N_FEE / N_MEM // 400 distinct mids in fee
const Vmem = N_MEM // 400 distinct mids in member
const joinEst = (N_FEE * N_MEM) / Math.max(Vfee, Vmem)
chk('H1', joinEst === 10000, `estimate law n1×n2/max(V1,V2) = 10,000×400/400 = ${fmt(joinEst)}`)
chk('H2', joinEst === joinRows, `the estimate is EXACT here: ${fmt(joinEst)} predicted, ${fmt(joinRows)} true`)
const uniformEst = round(gt200values.length / amountBars, 4)
chk('H3', round(uniformEst, 3) === 0.222, `bar-count estimate 6/27 = ${uniformEst} → 0.222, matching the census`)
chk('H4', round(0.222 * N_FEE, 0) === GT200, `0.222 × 10,000 = ${fmt(round(0.222 * N_FEE, 0))} — the histogram estimate is exact`)
const skew = CITY.Pune / CITY.Mumbai
chk('H5', skew === 1.5 && histTotal - 26 * 370 === 380, `cities are NOT uniform: Pune/Mumbai = ${skew}×; the 0-bar holds 380 vs 370 — histograms beat uniform guesses`)

/* ==================================================================
 * S9 — the join-order question: 87 vs 83
 * ================================================================== */
console.log('== S9 join order ==')
chk('I1', poolFeeOut === 87 && poolMemOut === 83 && poolMemOut < poolFeeOut, `fee leading 87 vs member leading 83 — the optimizer flips the order`)
chk('I2', poolFeeOut - poolMemOut === 4, `the flip saves ${poolFeeOut - poolMemOut} reads`)
chk('I3', genTrees(['fee', 'member']).length === 2, `two relations: 2 left-deep orders — fee⋈member and member⋈fee`)

/* ==================================================================
 * S10 — pins: Selinger, quiz key, the four plans, the spine query
 * ================================================================== */
console.log('== S10 pins ==')
const SELINGER = { who: 'Selinger et al.', year: 1979, system: 'System R', paper: 'Access Path Selection in a Relational Database Management System' }
chk('J1', SELINGER.year === 1979 && SELINGER.system === 'System R', `the historical anchor: ${SELINGER.who}, ${SELINGER.year}, ${SELINGER.system} — access path selection, bottom-up dynamic programming`)
const QUIZ_KEY = [0, 3, 2, 4, 0]
const census = JSON.parse(readFileSync(join(import.meta.dir, 'quiz_census.json'), 'utf8')) as { lessons: number; rows: { book: string; key: number[] }[] }
const seen = new Set(census.rows.map((r) => r.key.join(',')))
chk('J2', QUIZ_KEY.join(',') === '0,3,2,4,0' && !seen.has(QUIZ_KEY.join(',')) && census.lessons === 1216, `quiz key [${QUIZ_KEY}] is FREE against all ${census.lessons} library keys`)
const fourPlans = new Map([
  ['P0 materialized', P0],
  ['P1 pushdown tuple-wise', P1],
  ['P2 tree path', P2],
  ['P3 projection pushdown', P3],
])
chk('J3', P0 === 245 && P1 === 8959 && P2 === 2229 && P3 === 207, `the four priced plans: P0 ${P0}, P1 ${fmt(P1)}, P2 ${fmt(P2)}, P3 ${P3}`)
const SPINE = 'π_mname(σ_amount>200(fee ⋈ member))'
chk('J4', SPINE === 'π_mname(σ_amount>200(fee ⋈ member))', `the spine query: ${SPINE}`)

/* ==================================================================
 * S11 — part-file audits (run once part-db7C.ts is staged)
 * ================================================================== */
const partPath = join(import.meta.dir, 'part-db7C.ts')
console.log('== S11 part-file audits ==')
if (!existsSync(partPath)) {
  console.log('part-db7C.ts not staged yet — section K deferred (staged-window law)')
} else {
  const { countLessonWords } = (await import('../../../src/data/library/types')) as {
    countLessonWords: (l: unknown) => number
  }
  const mod = (await import(partPath)) as { lessonDb7C: Record<string, unknown> }
  const L = mod.lessonDb7C
  const src = readFileSync(partPath, 'utf8')
  const blocks = (L.blocks ?? []) as Array<Record<string, unknown> & { kind: string }>
  const byKind = (k: string): Array<Record<string, unknown>> => blocks.filter((b) => b.kind === k)
  const wordish = (s: unknown): string => (typeof s === 'string' ? s : '')

  chk('K1', typeof L.id === 'string' && L.id === 'db-optimizer-transform-rules' && L.number === '7.3', `id ${String(L.id)}, number ${String(L.number)}`)
  chk('K2', wordish(L.title).includes('\u2019') && wordish(L.title) === 'The Optimizer\u2019s Transformation Rules', `title uses the Unicode apostrophe: "${wordish(L.title)}"`)
  chk('K3', JSON.stringify(L.prerequisites) === JSON.stringify(['db-join-algorithms-compared', 'db-operator-cost-census']) && JSON.stringify(L.sources) === JSON.stringify(['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground']), `prerequisites + sources exact`)
  const concepts = (L.concepts ?? []) as string[]
  chk('K4', concepts.length >= 5 && concepts.length <= 8 && concepts.join('|') === 'query plan|equivalence rules|selection pushdown|projection pushdown|cost-based optimization|selectivity estimate', `concepts pinned: ${concepts.join(', ')}`)
  const objectives = (L.objectives ?? []) as string[]
  chk('K5', objectives.length >= 4, `${objectives.length} objectives`)

  const paras = byKind('para')
  const headings = byKind('heading')
  chk('K6', paras.length >= 18 && headings.length >= 6, `${paras.length} paras, ${headings.length} headings`)
  let headingsOk = true
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].kind !== 'heading') continue
    let p = 0
    for (let j = i + 1; j < blocks.length && blocks[j].kind === 'para'; j++) p++
    if (p < 2) headingsOk = false
  }
  chk('K7', headingsOk, `every heading is followed by ≥ 2 paras`)

  const callouts = byKind('callout') as Array<{ tone: string; title: string; text: string }>
  const histos = callouts.filter((c) => c.tone === 'historical')
  const defs = callouts.filter((c) => c.tone === 'definition')
  chk('K8', callouts.length >= 4 && histos.length >= 1, `${callouts.length} callouts incl. ${histos.length} historical`)
  chk('K9', defs.length >= 1 && defs.every((c) => c.text.includes('In five-year-old words:')), `all ${defs.length} definition callouts carry the "In five-year-old words:" gloss line`)

  const termsBlocks = byKind('terms') as Array<{ items: { term: string; def: string }[] }>
  const termCount = termsBlocks.reduce((a, t) => a + t.items.length, 0)
  chk('K10', termsBlocks.length >= 1 && termCount >= 5 && termCount <= 8, `${termsBlocks.length} terms block(s), ${termCount} pairs`)

  const derivs = byKind('derivation') as Array<{ title: string; steps: { label: string; formula?: string; explanation: string }[]; result: string }>
  chk('K11', derivs.length >= 1 && derivs.every((d) => d.steps.length >= 3) && derivs.every((d) => d.result.includes('$')) && derivs.every((d) => d.steps.every((s) => !s.label.includes('$'))), `${derivs.length} derivation(s), each ≥ 3 steps, result math in $...$, labels plain`)

  const examples = byKind('example') as Array<{ title: string; steps: string[] }>
  chk('K12', examples.length >= 2 && examples.every((e) => e.steps.length >= 3), `${examples.length} example(s), each ≥ 3 steps`)

  const tables = byKind('table') as Array<{ caption?: string; head: string[]; rows: string[][] }>
  const romanLists = byKind('list') as Array<{ items: string[]; marker?: string }>
  const formulas = byKind('formula')
  const equations = byKind('equation')
  chk('K13', tables.length >= 1, `${tables.length} table(s) — the four priced plans`)
  chk('K14', romanLists.some((l) => l.marker === 'roman'), `a roman list is present`)
  chk('K15', formulas.length >= 3 && equations.length >= 1, `${formulas.length} formula cards, ${equations.length} equation block(s)`)

  const bodyFigs = byKind('figure') as Array<{ caption: string; svg: string }>
  chk('K16', bodyFigs.length >= 4, `${bodyFigs.length} body figures`)

  /* every SVG in the lesson (body + example + exercise solution figures) */
  const PALETTE = new Set(['#1e293b', '#64748b', '#334155', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const svgs: Array<{ svg: string; where: string }> = [
    ...bodyFigs.map((f) => ({ svg: f.svg, where: 'body figure' })),
    ...examples.flatMap((e) => ((e.figures ?? []) as Array<{ svg: string }>).map((f) => ({ svg: f.svg, where: 'example figure' }))),
  ]
  const exSets = byKind('exercises') as Array<{ sets: { level: string; questions: { q: string; solution: unknown; answer?: string; figures?: { svg: string; caption: string }[] }[] }[] }>
  const exQuestions: Array<{ q: string; solution: unknown; answer?: string; figures?: { svg: string; caption: string }[]; level: string }> = []
  for (const s of exSets) for (const set of s.sets) for (const q of set.questions) exQuestions.push({ ...q, level: set.level })
  for (const q of exQuestions) for (const f of q.figures ?? []) svgs.push({ svg: f.svg, where: 'solution figure' })

  let svgOk = true
  let svgWhy = ''
  for (const { svg, where } of svgs) {
    if (!svg.startsWith('<svg') || !svg.endsWith('</svg>')) { svgOk = false; svgWhy = `${where}: svg envelope` }
    if (!svg.includes('role="img"') || !svg.includes('aria-label=')) { svgOk = false; svgWhy = `${where}: role/aria` }
    for (const m of svg.matchAll(/#[0-9a-fA-F]{6}\b/g)) if (!PALETTE.has(m[0].toLowerCase())) { svgOk = false; svgWhy = `${where}: off-palette ${m[0]}` }
    for (const m of svg.matchAll(/stroke-width="([\d.]+)"/g)) if (parseFloat(m[1]) < 1.2) { svgOk = false; svgWhy = `${where}: stroke ${m[1]}` }
    for (const m of svg.matchAll(/font-size="([\d.]+)"/g)) if (parseFloat(m[1]) < 11) { svgOk = false; svgWhy = `${where}: font ${m[1]}` }
    for (const m of svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]
      const content = m[2]
      if (!attrs.includes('fill="#ffffff"') && !(attrs.includes('stroke="#ffffff"') && attrs.includes('stroke-width="3"') && attrs.includes('paint-order="stroke"'))) { svgOk = false; svgWhy = `${where}: unhaleoed text "${content.slice(0, 24)}"` }
      if (/[\^]|->|\$|##/.test(content)) { svgOk = false; svgWhy = `${where}: banned char in text "${content.slice(0, 24)}"` }
    }
  }
  chk('K17', svgOk, `${svgs.length} SVGs audited${svgOk ? '' : ' — ' + svgWhy}`)

  const quizBlocks = byKind('quiz') as Array<{ items: { q: string; options: string[]; answer: number; explain: string }[] }>
  const quizItems = quizBlocks.flatMap((b) => b.items)
  const qKey = quizItems.map((i) => i.answer)
  chk('K18', quizItems.length === 5 && qKey.join(',') === '0,3,2,4,0', `quiz 5 items, key [${qKey.join(', ')}]`)
  chk('K19', quizItems.every((i) => i.options.length === 5 && i.explain.length >= 80 && !i.q.toLowerCase().includes('answer')), `each quiz item: 5 options, explain ≥ 80 chars, no "answer" in the question`)

  const levels = exQuestions.map((q) => q.level)
  chk('K20', exQuestions.length === 15 && levels.join(',') === 'L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6', `15 exercises at ${levels.join('/')}`)
  chk('K21', exQuestions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string'), `every solution is a ≥ 3-step array with a terminal answer`)
  const examStyle = exQuestions.filter((q) => q.q.includes('exam-style')).length
  chk('K22', examStyle >= 4, `${examStyle} exam-style questions`)
  const solFigs = exQuestions.reduce((a, q) => a + (q.figures?.length ?? 0), 0)
  const figQuestions = exQuestions.filter((q) => (q.figures?.length ?? 0) > 0).length
  chk('K23', solFigs === 3 && figQuestions >= 3 && exQuestions.every((q) => (q.figures?.length ?? 0) <= 2), `${solFigs} solution figures across ${figQuestions} questions (0-2 each)`)

  const counted = countLessonWords(L as never)
  const rawWords = src
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .split(/'[^']*'|"[^"]*"|`[^`]*`/)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  chk('K24', counted >= 6300, `counted words (the site's own counter): ${fmt(counted)} ≥ 6,300; source tokens outside SVGs: ~${fmt(rawWords)}`)

  chk('K25', src.includes('export { lessonDb7C }') && src.includes("import type { Lesson } from '../../../src/data/library/types'"), `part exports lessonDb7C, types imported`)

  const pinnedNums = ['245', '8,959', '2,229', '207', '123', '0.222', '0.3', '4.47', 'Selinger', '1979', 'System R']
  const missing = pinnedNums.filter((t) => !src.includes(t))
  chk('K26', missing.length === 0, `all pinned tokens present in prose${missing.length ? ' — missing: ' + missing.join(', ') : ''}`)

  chk('K27', !src.includes('TODO') && !/\^/.test(src) && !src.includes('->') && !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(src), `no TODO, no caret, no ->, no emoji`)
  const loneTex = src.match(/(^|[^\\])\\(pi|sigma|Join|lceil|rceil|lfloor|rfloor|times|cdot|frac|max|approx)\b/m)
  chk('K28', src.includes('\\pi') && src.includes('\\sigma') && src.includes('\\Join') && !loneTex, `TeX commands are double-backslashed in TS strings`)
}

/* ---------- verdict ---------- */
console.log('')
if (fail > 0) for (const f of fails) console.log(`  FAIL ${f}`)
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN — lesson 7.3 may ship every number above')
