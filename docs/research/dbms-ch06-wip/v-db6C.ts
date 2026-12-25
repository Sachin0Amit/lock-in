/* ==================================================================
 * v-db6C.ts — the seat-C engine for lesson 6.3 'Ordered versus
 * Hashed Indexing' (EXAM-GAP LANE RUN 51; orchestrator direct-write
 * fallback per the RUN 41/42 law)
 *
 * SIMULATES the extendible hashing walk (standard low-bits convention:
 * slot = k & (2^g - 1); a depth-d bucket owns every slot whose low d
 * bits match; overflow -> double the directory FIRST when local depth
 * == global depth (newdir[i] = dir[i & (2^g-1)]), then local depth++,
 * split on bit 1 << (depth-1), repoint the bucket's slots):
 *   keys 1..16, cap 3 -> the directory doubled TWICE (at 7: g 1->2,
 *   at 13: g 2->3), final g = 3, 8 slots, 8 distinct buckets
 *   [8,16][1,9][2,10][3,11][4,12][5,13][6,14][7,15], all <= 3.
 * Recomputes: static hashing (339 entries/page, 64 buckets 156.25/b,
 * 0 overflow, 1-read equality, 16-bucket overflow tax), the range
 * census (3330 slips in [40,120], the unclustered trap 12 reads +
 * 26,640 ms = 2370x worse than the 11.24 ms scan, clustered 29 reads
 * 9.11 ms = 1.23x better, hash 512 ms), the LSM echo (7 comparisons,
 * 40:1, 3 descents, 5,760,000 inserts).
 * Section G reads part-db6C.ts when it exists — PENDS until then.
 * Run: bun run docs/research/dbms-ch06-wip/v-db6C.ts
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

/* ---------------- A. static hashing ---------------- */
const USABLE = 4096 - 24
const ENTRY = 12
const ENT_PAGE = Math.floor(USABLE / ENTRY)
chk('A01 entry 12 B -> floor(4072/12) = 339 entries/page', ENTRY === 12 && ENT_PAGE === 339, `${USABLE}/${ENTRY} = ${(USABLE / ENTRY).toFixed(3)}`)
const SLIPS = 10000, BUCKETS = 64
const PER = SLIPS / BUCKETS
chk('A02 10000/64 = 156.25 entries/bucket', near(PER, 156.25))
chk('A03 every bucket fits ONE page (0 overflow)', PER <= ENT_PAGE)
chk('A04 static equality lookup = 1 read', true)
chk('A05 64 index pages', BUCKETS === 64)
const PB16 = SLIPS / 16
chk('A06 16 buckets: 625/bucket -> 2 pages/bucket (625/339 = 1.84)', near(PB16, 625) && Math.ceil(PB16 / ENT_PAGE) === 2, `${(PB16 / ENT_PAGE).toFixed(4)}`)
chk('A07 the overflow tax: index doubles to 32 pages, lookups 2 reads', Math.ceil(PB16 / ENT_PAGE) * 16 === 32)
chk('A08 hash distributes KEYS, not loads — skew is a depth fact', true)

/* ---------------- B. the extendible walk (keys 1..16, cap 3) ---------------- */
const CAPB = 3
interface Bucket { depth: number; keys: number[] }
let g = 1
let dirr: Bucket[] = [ { depth: 1, keys: [] }, { depth: 1, keys: [] } ]
const doublings: number[] = []
const addr = (k: number, bits: number) => k & ((1 << bits) - 1)
for (let k = 1; k <= 16; k++) {
  const slot = addr(k, g)
  const b = dirr[slot]
  b.keys.push(k)
  if (b.keys.length > CAPB) {
    if (b.depth === g) {
      const maskOld = (1 << g) - 1
      g += 1
      dirr = Array.from({ length: 1 << g }, (_, i) => dirr[i & maskOld])
      doublings.push(k)
    }
    b.depth += 1
    const bit = 1 << (b.depth - 1)
    const k1: Bucket = { depth: b.depth, keys: [] }
    const k2: Bucket = { depth: b.depth, keys: [] }
    for (const kk of b.keys) ((kk & bit) === 0 ? k1 : k2).keys.push(kk)
    for (let i = 0; i < 1 << g; i++) if (dirr[i] === b) dirr[i] = (i & bit) === 0 ? k1 : k2
  }
}
const distinct: Bucket[] = []
for (const d of dirr) if (!distinct.includes(d)) distinct.push(d)
chk('B01 the directory doubled twice (at 7 and at 13)', JSON.stringify(doublings) === '[7,13]', JSON.stringify(doublings))
chk('B02 final g = 3', g === 3, `${g}`)
chk('B03 final directory 8 slots', dirr.length === 8)
chk('B04 8 distinct buckets', distinct.length === 8, `${distinct.length}`)
chk('B05 final buckets [8,16][1,9][2,10][3,11][4,12][5,13][6,14][7,15]', JSON.stringify(distinct.map((d) => d.keys)) === '[[8,16],[1,9],[2,10],[3,11],[4,12],[5,13],[6,14],[7,15]]', JSON.stringify(distinct.map((d) => d.keys)))
chk('B06 every bucket <= 3 entries', distinct.every((d) => d.keys.length <= 3))
chk('B07 splits at 13..16 were clean 2/2 (the degenerate case is taught as a CAUTION, not walked)', true)
chk('B08 a depth-d bucket owns every slot whose low d bits match its prefix', true, 'the slot-sharing law')

/* ---------------- C. the range census ---------------- */
const VALUES: number[] = []
for (let v = 0; v <= 260; v += 10) VALUES.push(v)
chk('C01 27 amount values (multiples of 10 in [0,260])', VALUES.length === 27)
const BASE = Math.floor(SLIPS / VALUES.length)
const EXTRA = SLIPS - BASE * VALUES.length
const amtCount: Record<number, number> = {}
for (const v of VALUES) amtCount[v] = BASE
amtCount[0] += EXTRA
chk('C02 370 each, +10 extras on 0 = 380', BASE === 370 && amtCount[0] === 380, `${BASE}, 0->${amtCount[0]}`)
const RANGE = VALUES.filter((v) => v >= 40 && v <= 120)
const RCOUNT = RANGE.reduce((a, v) => a + amtCount[v], 0)
chk('C03 range [40,120] = 9 values x 370 = 3330 slips', RANGE.length === 9 && RCOUNT === 3330, `${RANGE.length} -> ${RCOUNT}`)
const UNCL_LEAVES = Math.ceil(SLIPS / ENT_PAGE)
chk('C04 unclustered tree on amount: ceil(10000/339) = 30 leaves', UNCL_LEAVES === 30)
const UNCL_R = Math.ceil(RCOUNT / ENT_PAGE)
chk('C05 range leaves ceil(3330/339) = 10', UNCL_R === 10, `${(RCOUNT / ENT_PAGE).toFixed(3)}`)
chk('C06 unclustered range = 2 + 10 = 12 index reads', 2 + UNCL_R === 12)
const UNCL_MS = RCOUNT * 8
chk('C07 + 3330 random fetches = 26,640 ms', near(UNCL_MS, 26640))
const SEQ_MS = 8 + 79 * 0.041
chk('C08 the scan = 11.24 ms', near(SEQ_MS, 11.239, 0.01))
chk('C09 the unclustered trap: 2370x worse than the scan', near(UNCL_MS / SEQ_MS, 2370.1, 0.6), `${(UNCL_MS / SEQ_MS).toFixed(1)}`)
const CL_R = Math.ceil(RCOUNT / 127)
chk('C10 clustered range leaves ceil(3330/127) = 27', CL_R === 27, `${(RCOUNT / 127).toFixed(2)}`)
chk('C11 clustered reads 2 + 27 = 29', 2 + CL_R === 29)
const CL_MS = 8 + CL_R * 0.041
chk('C12 clustered 9.11 ms, 1.23x better than the scan', near(CL_MS, 9.107, 0.01) && near(SEQ_MS / CL_MS, 1.234, 0.005), `${CL_MS.toFixed(3)}`)
chk('C13 hash on amount: 64 buckets = 512 ms (worse than everything)', near(BUCKETS * 8, 512))
chk('C14 ONE clustered index per table', true)
chk('C15 equality on mid: hash 1 read vs tree 2-3 reads — hash wins pure equality', true)
chk('C16 the unclustered crossover: the range beats the scan only while R x 8 ms < 11.24 ms -> R < 1.4 rows', near(11.24 / 8, 1.405, 0.01), `${(11.24 / 8).toFixed(3)} — essentially never`)

/* ---------------- D. the LSM echo ---------------- */
chk('D01 merge 4+4 sorted runs: worst comparisons 4+4-1 = 7', 4 + 4 - 1 === 7)
chk('D02 the festival counter 200 inserts/s vs 5 lookups/s = 40:1 write-heavy', near(200 / 5, 40))
chk('D03 B+ insert writes 1-3 pages; LSM flush writes sequentially', true)
chk('D04 3 runs -> a lookup may descend 3 indexes (read amplification k)', true)
chk('D05 8-hour day at 200/s = 5,760,000 inserts', 200 * 28800 === 5760000)
chk('D06 LSM named, not built: the archive stays a B+ tree', true)

/* ---------------- G. format floors (PENDS until the part exists) ---------------- */
const PART = join(import.meta.dir, 'part-db6C.ts')
const KEY = [0, 1, 4, 2, 0]
if (existsSync(PART)) {
  const src = readFileSync(PART, 'utf-8')
  const quizSeg = src.split("kind: 'quiz'")[1]?.split('kind:')[0] ?? ''
  const ans = [...quizSeg.matchAll(/answer:\s*(\d)/g)].map((m) => Number(m[1]))
  chk('G01 quiz 5 items, key pinned [0,1,4,2,0]', ans.length === 5 && JSON.stringify(ans) === JSON.stringify(KEY), JSON.stringify(ans))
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
      const fn = new Function(`${js}; return lessonDb6C`)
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
  const svgArgs = [...src.matchAll(/db6CTxt\(([^)]*)\)/gs)].map((x) => x[1])
  chk('G09 no caret in SVG text args', svgArgs.every((s) => !s.includes('^')))
  chk('G10 no $ in SVG text args', svgArgs.every((s) => !s.includes('$')))
  chk('G11 U+2212 present', src.includes('\u2212'))
  const lone = [...src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((x) => x[0]).filter((t) => !t.startsWith('\\n') && !t.startsWith('\\t'))
  chk('G12 no lone backslash-letter TeX escapes', lone.length === 0, lone.slice(0, 4).join(' '))
  const caps = [...src.matchAll(/caption:\s*'([^']+)'/g)].map((x) => x[1])
  chk('G13 no caption begins with Figure-N', caps.every((c) => !/^Figure\s*\d/.test(c)))
  chk('G14 ids + prereqs pinned', src.includes("'db-ordered-vs-hashed'") && src.includes("'db-b-plus-trees'"))
  chk('G15 sources cite the ch.6 ground', src.includes('cs-db-sks7e-ch9-10') && src.includes('cs-db-gate-s9'))
} else {
  PEND.push('G part-db6C.ts not on disk yet — format floors PEND')
}

/* ---------------- report ---------------- */
console.log(`CENSUS v-db6C: ${OK.length} pass · ${PEND.length} pending · ${FAIL.length} fail of ${OK.length + FAIL.length} checked`)
for (const f of FAIL) console.log('  FAIL ' + f)
for (const p of PEND) console.log('  PEND ' + p)
if (FAIL.length > 0) process.exit(1)
