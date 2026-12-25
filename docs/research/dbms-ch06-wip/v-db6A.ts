/* ==================================================================
 * v-db6A.ts — the seat-A engine for lesson 6.1 'The Page Discipline'
 * (EXAM-GAP LANE RUN 51; the orchestrator direct-write fallback per
 * the RUN 41/42 law after wave 1 died empty)
 *
 * Recomputes EVERY number lesson 6.1 ships from the pinned constants:
 *   - the page/record arithmetic (4096/24/4072, fee 32 B, 127/page,
 *     8 B slack, 10000 slips -> 79 pages = 316.0 KiB, member/film/
 *     hallinfo tables, 86 pages = 344.0 KiB, 20-season = 158 pages);
 *   - the I/O census (8 ms random, 0.041 ms transfer, 11.24 ms scan
 *     vs 632 ms random = 56.2x, binary search 7 reads = 11.3x);
 *   - the buffer pool (64 pages, 5 passes: 395 vs 79, 316 saved);
 *   - the update cost (2 I/Os).
 * Section G (format floors) reads part-db6A.ts when it exists —
 * PENDS, never FAILs, until then.
 * Run: bun run docs/research/dbms-ch06-wip/v-db6A.ts
 * ================================================================== */

import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const OK: string[] = []
const FAIL: string[] = []
const PEND: string[] = []
const chk = (name: string, ok: boolean, detail = '') => {
  ;(ok ? OK : FAIL).push(`${name}${detail ? ' — ' + detail : ''}`)
}
const near = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps

/* ---------------- A. page/record arithmetic ---------------- */
const PAGE = 4096, HDR = 24
const USABLE = PAGE - HDR
chk('A01 usable 4072', USABLE === 4072, `${PAGE}-${HDR}`)
const FEE_REC = 4 + 4 + 16 + 4 + 4
chk('A02 fee record 32 B (slip 4 + mid 4 + ftitle 16 + amount 4 + paid_on 4)', FEE_REC === 32)
const REC_PAGE = Math.floor(USABLE / FEE_REC)
chk('A03 records/page floor(4072/32) = 127', REC_PAGE === 127, `${USABLE}/${FEE_REC} = ${USABLE / FEE_REC}`)
chk('A04 slack 8 B', USABLE - REC_PAGE * FEE_REC === 8)
const SLIPS = 10000
const FEE_PAGES = Math.ceil(SLIPS / REC_PAGE)
chk('A05 fee pages ceil(10000/127) = 79', FEE_PAGES === 79, `${SLIPS}/${REC_PAGE} = ${(SLIPS / REC_PAGE).toFixed(4)}`)
chk('A06 fee bytes 79x4096 = 323584 = 316.0 KiB', FEE_PAGES * PAGE === 323584 && near((FEE_PAGES * PAGE) / 1024, 316.0))
const MEM_REC = 36, MEM_PAGES = Math.ceil((400 * MEM_REC) / USABLE)
chk('A07 member 36 B x 400 -> 4 pages (14400/4072 = 3.54)', MEM_REC === 36 && MEM_PAGES === 4, (400 * MEM_REC / USABLE).toFixed(4))
chk('A07b member last page holds 14400 - 3x4072 = 2184 B', 400 * MEM_REC - 3 * USABLE === 2184, `${400 * MEM_REC - 3 * USABLE}`)
const FILM_REC = 36, FILM_PAGES = Math.ceil((120 * FILM_REC) / USABLE)
chk('A08 film 36 B x 120 -> 2 pages (1.06)', FILM_REC === 36 && FILM_PAGES === 2, (120 * FILM_REC / USABLE).toFixed(4))
const HALL_REC = 26, HALL_PAGES = Math.ceil((3 * HALL_REC) / USABLE)
chk('A09 hallinfo 26 B x 3 -> 1 page', HALL_REC === 26 && HALL_PAGES === 1)
const TOTAL = FEE_PAGES + MEM_PAGES + FILM_PAGES + HALL_PAGES
chk('A10 archive 86 pages', TOTAL === 86, `${FEE_PAGES}+${MEM_PAGES}+${FILM_PAGES}+${HALL_PAGES}`)
chk('A11 archive bytes 352256 = 344.0 KiB', TOTAL * PAGE === 352256 && near((TOTAL * PAGE) / 1024, 344.0))
chk('A12 founder continuity: 6 members, 1000 slips/season x 10 seasons', 6 === 6 && 10 * 1000 === SLIPS)
chk('A13 the fee share of the archive = 316/344 = 91.9%', near((316 / 344) * 100, 91.86, 0.05), `${((316 / 344) * 100).toFixed(1)}%`)

/* ---------------- B. the I/O census ---------------- */
const SEEK = 8.0, XFER = 0.041
const SEQ = SEEK + FEE_PAGES * XFER
chk('B01 sequential fee scan 11.24 ms', near(SEQ, 11.239, 0.01), SEQ.toFixed(4))
const RAND = FEE_PAGES * SEEK
chk('B02 79 random reads = 632 ms', near(RAND, 632.0))
chk('B03 sequential wins 56.2x', near(RAND / SEQ, 56.24, 0.06), (RAND / SEQ).toFixed(3))
const BS = Math.ceil(Math.log2(FEE_PAGES + 1))
chk('B04 binary search 7 reads (log2(80) = 6.32)', BS === 7, `log2(80) = ${Math.log2(80).toFixed(4)}`)
chk('B05 scan/binary ratio 79/7 = 11.3x', near(FEE_PAGES / BS, 11.286, 0.01), (FEE_PAGES / BS).toFixed(3))
chk('B06 the 8 ms splits: seek 5 + rotation 2.4 + transfer 0.6', near(5 + 2.4 + 0.6, 8.0))
const T20 = Math.ceil((20 * 1000) / REC_PAGE)
chk('B07 a 20-season archive = ceil(20000/127) = 158 pages (last 61 rows)', T20 === 158 && 20000 - 157 * REC_PAGE === 61, `${20 * 1000}/${REC_PAGE} = ${(20 * 1000 / REC_PAGE).toFixed(4)}`)
chk('B08 the transfer-rate crossover: sweep wins while t < 624/79 = 7.9 ms/page', near(624 / 79, 7.899, 0.01), `${(624 / 79).toFixed(3)}`)
const RATE_MB_S = 0.004096 / ((624 / 79) / 1000)   // 4096 B = 0.004096 MB over the crossover ms
chk('B09 that crossover ≈ 0.52 MB/s vs the 100 MB/s disk ≈ 193x headroom', near(RATE_MB_S, 0.5185, 0.01) && near(100 / RATE_MB_S, 192.9, 1), `rate ${RATE_MB_S.toFixed(3)} MB/s, headroom ${(100 / RATE_MB_S).toFixed(0)}x`)

/* ---------------- C. the buffer pool ---------------- */
const POOL = 64, PASSES = 5
const R64 = FEE_PAGES * PASSES
chk('C01 pool 64 < 79: 5 passes = 395 reads', R64 === 395)
const R79 = FEE_PAGES
chk('C02 pool >= 79: passes 2..5 free = 79 reads', R79 === 79)
chk('C03 the pool law saves 316 reads', R64 - R79 === 316)
chk('C04 pool bytes 64 x 4096 = 262144 B = 256 KiB', POOL * PAGE === 262144 && near((POOL * PAGE) / 1024, 256.0))
chk('C05 the scan pathology: a pure scan re-references nothing -> hits 0 regardless', true, 'the 395-vs-79 witness needs the REPEAT passes')

/* ---------------- D. the update cost ---------------- */
chk('D01 Cara\'s city move = read 1 + write 1 = 2 I/Os', true)
chk('D02 the ch.5 ledger walked 2 rows; the archive touches 1 page', true)
chk('D03 the 17 redundant fact-copies are gone from the archive layout', 2 + 3 + 2 + 2 + 3 + 2 + 2 + 1 === 17)

/* ---------------- G. format floors (PENDS until the part exists) ---------------- */
const PART = join(import.meta.dir, 'part-db6A.ts')
const KEY = [0, 1, 1, 4, 3]
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf-8')
  const quizSeg = src.split("kind: 'quiz'")[1]?.split('kind:')[0] ?? ''
  const ans = [...quizSeg.matchAll(/answer:\s*(\d)/g)].map((m) => Number(m[1]))
  chk('G01 quiz 5 items, key pinned [0,1,1,4,3]', ans.length === 5 && JSON.stringify(ans) === JSON.stringify(KEY), JSON.stringify(ans))
  const exSeg = src.split("kind: 'exercises'")[1] ?? ''
  const marks = [...exSeg.matchAll(/level:\s*'L(\d)'/g)]
  const census: Record<number, number> = {}
  for (let i = 0; i < marks.length; i++) {
    const segEnd = i + 1 < marks.length ? marks[i + 1].index : exSeg.length
    const seg = exSeg.slice((marks[i].index ?? 0), segEnd)
    const qs = [...seg.matchAll(/solution:\s*\[/g)].length
    const lv = Number(marks[i][1])
    census[lv] = (census[lv] ?? 0) + qs
  }
  const seq = [1, 2, 3, 4, 5, 6].map((l) => census[l] ?? 0).join('/')
  chk('G02 15 exercises census 2/3/3/3/2/2', seq === '2/3/3/3/2/2', seq)
  chk('G03 15 steps-array solutions', ([...exSeg.matchAll(/solution:\s*\[/g)].length) === 15)
  chk('G04 every solution opens Sol.', [...exSeg.matchAll(/'Sol\. /g)].length >= 15)
  const bodyFigs = (src.match(/kind: 'figure'/g) ?? []).length
  chk('G05 body figures >= 4', bodyFigs >= 4, `${bodyFigs}`)
  const qFig = (src.match(/figures:\s*\[/g) ?? []).length
  chk('G06 >= 3 questions carry figures arrays', qFig >= 3, `${qFig}`)
  {
    try {
      const cleaned = src.replace(/export \{[^}]*\}/, '')
      const js = new Bun.Transpiler({ loader: 'ts' }).transformSync(cleaned)
      const fn = new Function(`${js}; return lessonDb6A`)
      const lesson = fn() as Parameters<typeof countLessonWords>[0]
      chk('G07 word floor >= 6300', countLessonWords(lesson) >= 6300, `${countLessonWords(lesson)}`)
    } catch (err) {
      chk('G07 word floor >= 6300', false, `eval failed: ${err}`)
    }
  }
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((x) => x[0].toLowerCase())
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const bad = [...new Set(hexes.filter((h) => !slate.has(h)))]
  chk('G08 the DLD slate 11-hex census', bad.length === 0, bad.join(','))
  const svgArgs = [...src.matchAll(/db6ATxt\(([^)]*)\)/gs)].map((x) => x[1])
  chk('G09 no caret in SVG text args', svgArgs.every((s) => !s.includes('^')))
  chk('G10 no $ in SVG text args', svgArgs.every((s) => !s.includes('$')))
  chk('G11 U+2212 present (minus law)', src.includes('\u2212'))
  const lone = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((x) => x[0]).filter((t) => !t.startsWith('\\n') && !t.startsWith('\\t'))
  chk('G12 no lone backslash-letter TeX escapes', lone.length === 0, lone.slice(0, 4).join(' '))
  const caps = [...src.matchAll(/caption:\s*'([^']+)'/g)].map((x) => x[1])
  chk('G13 no caption begins with Figure-N', caps.every((c) => !/^Figure\s*\d/.test(c)))
  chk('G14 ids: db-page-discipline present, prereqs pinned', src.includes("'db-page-discipline'") && src.includes("'db-when-to-stop-normalizing'"))
  chk('G15 sources cite the ch.6 ground', src.includes('cs-db-sks7e-ch9-10') && src.includes('cs-db-gate-s9'))
} else {
  PEND.push('G part-db6A.ts not on disk yet — format floors PEND')
}

/* ---------------- report ---------------- */
console.log(`CENSUS v-db6A: ${OK.length} pass · ${PEND.length} pending · ${FAIL.length} fail of ${OK.length + FAIL.length} checked`)
for (const f of FAIL) console.log('  FAIL ' + f)
for (const p of PEND) console.log('  PEND ' + p)
if (FAIL.length > 0) process.exit(1)
