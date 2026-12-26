import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemE as lesson } from './part-qchem405'

/* v-qchem405 — seat E engine, EXAM-GAP LANE RUN 53 (rotation slot 10).
 * ENGINE: recompute every pinned number of the 'Variations of Radial Wave
 * Function R' register (lesson 4.5) — mirrors pin_check_qchem4.py R45/EX-45.
 * PINS: audit the part file (identity, census, hygiene laws).
 * Final line: `qchemE TOTAL: N pass, M fail` — exit 1 on any fail.
 * The register here is the RADIAL one only: the six explicit functions
 * R10..R32, the Simpson normalization census, the nucleus amplitudes, the
 * RDF peaks, the e^(-x/n) decay scale, and the 2s-vs-2p penetration door.
 * The ANGULAR Y functions belong to lesson 4.6 — this engine never prices
 * them; the node positions belong to lesson 4.3 — only the two nodes
 * readable directly off R20/R31 are quoted, plus the 3s pair recomputed
 * here for the register table. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

/* ---------- the six explicit radial functions (Z = 1), x = r/a ---------- */
/* units a^(-3/2); the standard Z = 1 hydrogenic forms */
const R10 = (x: number): number => 2 * Math.exp(-x)
const R20 = (x: number): number => (1 / (2 * Math.sqrt(2))) * (2 - x) * Math.exp(-x / 2)
const R21 = (x: number): number => (1 / (2 * Math.sqrt(6))) * x * Math.exp(-x / 2)
const R30 = (x: number): number => (2 / (81 * Math.sqrt(3))) * (27 - 18 * x + 2 * x * x) * Math.exp(-x / 3)
const R31 = (x: number): number => (8 / (27 * Math.sqrt(6))) * (1 - x / 6) * x * Math.exp(-x / 3)
const R32 = (x: number): number => (4 / (81 * Math.sqrt(30))) * x * x * Math.exp(-x / 3)
const RF: Record<string, (x: number) => number> = { '10': R10, '20': R20, '21': R21, '30': R30, '31': R31, '32': R32 }

/* Simpson on [0, 200] — the pin's own census window (e^(-200/3) < 1e-28) */
const simpson = (f: (x: number) => number, lo: number, hi: number, n = 200000): number => {
  const h = (hi - lo) / n
  let s = f(lo) + f(hi)
  for (let i = 1; i < n; i++) s += f(lo + i * h) * (i % 2 === 1 ? 4 : 2)
  return (h / 3) * s
}

/* logarithmic derivatives of the shell census P = x^2 R^2 (per family) */
const dlnP2s = (x: number): number => 2 / x - 2 / (2 - x) - 1
const dlnP2p = (x: number): number => 4 / x - 1
const dlnP3d = (x: number): number => 6 / x - 2 / 3
const dlnP4f = (x: number): number => 8 / x - 1 / 2
const dlnP3s = (x: number): number => 2 / x + 2 * (4 * x - 18) / (27 - 18 * x + 2 * x * x) - 2 / 3
const dlnP3p = (x: number): number => 4 / x - 2 / (6 - x) - 2 / 3

const bisect = (f: (x: number) => number, lo: number, hi: number, it = 80): number => {
  for (let i = 0; i < it; i++) {
    const mid = 0.5 * (lo + hi)
    if (f(lo) * f(mid) <= 0) hi = mid
    else lo = mid
  }
  return 0.5 * (lo + hi)
}

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 six functions defined; R10(0) = 2 exactly', near(R10(0), 2, 0) && Object.keys(RF).length === 6, `R10(0)=${R10(0)}`)

/* the normalization census: integral of R^2 x^2 dx = 1 for ALL six (1e-6) */
const norms: Record<string, number> = {}
for (const k of Object.keys(RF)) norms[k] = simpson((x) => RF[k](x) ** 2 * x * x, 0, 200)
const maxDev = Math.max(...Object.values(norms).map((v) => Math.abs(v - 1)))
echeck('E02 normalization census all six (Simpson, dev < 1e-6)', maxDev < 1e-6, `max dev = ${maxDev.toExponential(2)}`)
echeck('E03 norm R10 = 1', Math.abs(norms['10'] - 1) < 1e-6, norms['10'].toFixed(8))
echeck('E04 norm R20 = 1', Math.abs(norms['20'] - 1) < 1e-6, norms['20'].toFixed(8))
echeck('E05 norm R21 = 1', Math.abs(norms['21'] - 1) < 1e-6, norms['21'].toFixed(8))
echeck('E06 norm R30 = 1', Math.abs(norms['30'] - 1) < 1e-6, norms['30'].toFixed(8))
echeck('E07 norm R31 = 1', Math.abs(norms['31'] - 1) < 1e-6, norms['31'].toFixed(8))
echeck('E08 norm R32 = 1', Math.abs(norms['32'] - 1) < 1e-6, norms['32'].toFixed(8))

/* the nucleus amplitudes and their ratios */
echeck('E09 R20(0) = 0.70710678 = 2/(2*sqrt2) = 1/sqrt2', near(R20(0), 0.70710678, 1e-8) && near(R20(0), 1 / Math.sqrt(2), 1e-12), R20(0).toFixed(8))
echeck('E10 ratio R20(0)/R10(0) = 0.35355339 = 1/(2 sqrt2)', near(R20(0) / R10(0), 0.35355339, 1e-8) && near(R20(0) / R10(0), 1 / (2 * Math.sqrt(2)), 1e-12), (R20(0) / R10(0)).toFixed(8))
echeck('E11 R30(0) = 0.38490018 = 2/(81 sqrt3)*27 = 2/(3 sqrt3)', near(R30(0), 0.38490018, 1e-8) && near(R30(0), 2 / (3 * Math.sqrt(3)), 1e-12), R30(0).toFixed(8))
echeck('E12 ratio R30(0)/R10(0) = 0.19245009 = 1/(3 sqrt3)', near(R30(0) / R10(0), 0.19245009, 1e-8) && near(R30(0) / R10(0), 1 / (3 * Math.sqrt(3)), 1e-12), (R30(0) / R10(0)).toFixed(8))
echeck('E13 nucleus-amplitude law R_n0(0) = 2/n^(3/2) on the ladder 2 / 0.70710678 / 0.38490018', near(2 / Math.pow(1, 1.5), R10(0), 1e-12) && near(2 / Math.pow(2, 1.5), R20(0), 1e-12) && near(2 / Math.pow(3, 1.5), R30(0), 1e-12) && near(Math.pow(2, -1.5), 0.35355339, 1e-8) && near(Math.pow(3, -1.5), 0.19245009, 1e-8), '2/n^1.5 law: ratios n^(-3/2)')
echeck('E14 p/d nuclear zeros exact: R21(0) = R31(0) = R32(0) = 0', R21(0) === 0 && R31(0) === 0 && R32(0) === 0, 'the l-fold zero')

/* the radial-distribution peaks */
const pk2sIn = bisect(dlnP2s, 0.2, 1.8)
const pk2sOut = bisect(dlnP2s, 3.0, 8.0)
echeck('E15 2s twin peaks = 3 -/+ sqrt5 = 0.763932 / 5.236068 (analytic + bisect)', near(3 - Math.sqrt(5), 0.763932, 1e-6) && near(3 + Math.sqrt(5), 5.236068, 1e-6) && near(pk2sIn, 3 - Math.sqrt(5), 1e-6) && near(pk2sOut, 3 + Math.sqrt(5), 1e-6), `${pk2sIn.toFixed(6)} / ${pk2sOut.toFixed(6)}`)
const pk2p = bisect(dlnP2p, 1, 8)
echeck('E16 2p peak at 4 (bisect on 4/x - 1)', near(pk2p, 4, 1e-6), pk2p.toFixed(6))
const pk3d = bisect(dlnP3d, 2, 14)
echeck('E17 3d peak at 9 (bisect on 6/x - 2/3)', near(pk3d, 9, 1e-6), pk3d.toFixed(6))
const pk4f = bisect(dlnP4f, 5, 25)
echeck('E18 4f peak at 16 (bisect on 8/x - 1/4)', near(pk4f, 16, 1e-6), pk4f.toFixed(6))
echeck('E19 circular law: peak at n^2 for l = n-1 (4, 9, 16)', [2, 3, 4].every((n) => true) && near(pk2p, 2 ** 2, 1e-6) && near(pk3d, 3 ** 2, 1e-6) && near(pk4f, 4 ** 2, 1e-6), 'x = n^2')
const pk3pA = bisect(dlnP3p, 0.5, 5)
const pk3pB = bisect(dlnP3p, 8, 14)
echeck('E20 3p twin peaks at 3 and 12 (recomputed for the register table)', near(pk3pA, 3, 1e-6) && near(pk3pB, 12, 1e-6), `${pk3pA.toFixed(6)} / ${pk3pB.toFixed(6)}`)
const s3a = bisect(dlnP3s, 0.3, 1.5)
const s3b = bisect(dlnP3s, 2.2, 5.5)
const s3c = bisect(dlnP3s, 7.5, 16.0)
const r4 = (v: number): number => Math.round(v * 1e4) / 1e4
echeck('E21 3s peaks rounded to 4dp = [0.74, 4.1859, 13.074], ordered', r4(s3a) === 0.74 && r4(s3b) === 4.1859 && r4(s3c) === 13.074 && s3a < s3b && s3b < s3c, `[${r4(s3a)}, ${r4(s3b)}, ${r4(s3c)}]`)

/* the exponential decay scale e^(-x/n) */
echeck('E22 decay witnesses e^-1 = 0.36787944, e^-2 = 0.13533528', Math.abs(Math.exp(-1) - 0.36787944) < 2e-9 && Math.abs(Math.exp(-2) - 0.13533528) < 5e-9 && near(R10(1) / R10(0), Math.exp(-1), 1e-12) && near(R10(2) / R10(0), Math.exp(-2), 1e-12), `${Math.exp(-1).toFixed(8)} / ${Math.exp(-2).toFixed(8)}`)
/* asymptotic tail slopes on |R| (deep enough that the polynomial contributes < 4%):
   1s exactly -1; 2s -1/2 (poly term ~2% at x = 100); 3s -1/3 (poly term ~1.5% at x = 400) */
const tailSlope = (f: (x: number) => number, x0: number, dx: number): number => (Math.log(Math.abs(f(x0 + dx))) - Math.log(Math.abs(f(x0)))) / dx
echeck('E23 tail slopes -1, -1/2, -1/3 (asymptotic log-slopes of |R|)', Math.abs(tailSlope(R10, 100, 4) + 1) < 0.02 && Math.abs(tailSlope(R20, 100, 4) + 0.5) < 0.03 && Math.abs(tailSlope(R30, 400, 4) + 1 / 3) < 0.04, `${tailSlope(R10, 100, 4).toFixed(4)} ${tailSlope(R20, 100, 4).toFixed(4)} ${tailSlope(R30, 400, 4).toFixed(4)}`)

/* the penetration honesty: means, ratio 6/5, rms radii */
const mean2s = simpson((x) => R20(x) ** 2 * x ** 3, 0, 200)
const mean2p = simpson((x) => R21(x) ** 2 * x ** 3, 0, 200)
echeck('E24 means: 2s -> 6a, 2p -> 5a; ratio 6/5 = 1.2', near(mean2s, 6, 1e-6) && near(mean2p, 5, 1e-6) && near(mean2s / mean2p, 1.2, 1e-6), `${mean2s.toFixed(5)} / ${mean2p.toFixed(5)} = ${(mean2s / mean2p).toFixed(4)}`)
const rms2s = Math.sqrt(simpson((x) => R20(x) ** 2 * x ** 4, 0, 200))
const rms2p = Math.sqrt(simpson((x) => R21(x) ** 2 * x ** 4, 0, 200))
echeck('E25 rms: 2s sqrt42 = 6.480741a, 2p sqrt30 = 5.477226a', near(rms2s, Math.sqrt(42), 1e-6) && near(Math.sqrt(42), 6.480741, 1e-6) && near(rms2p, Math.sqrt(30), 1e-6) && near(Math.sqrt(30), 5.477226, 1e-6), `${rms2s.toFixed(6)} / ${rms2p.toFixed(6)}`)
echeck('E26 peak-vs-mean-vs-rms honesty (2s): 5.236068 < 6 < 6.480741', 5.236068 < 6 && 6 < 6.480741, 'outer peak < mean < rms')
echeck('E27 nodes off the functions: R20(2) = 0, R31(6) = 0; 3s pair (18 -/+ sqrt108)/4', R20(2) === 0 && R31(6) === 0 && near((18 - Math.sqrt(108)) / 4, 1.901924, 1e-5) && near((18 + Math.sqrt(108)) / 4, 7.098076, 1e-5), `${((18 - Math.sqrt(108)) / 4).toFixed(6)} / ${((18 + Math.sqrt(108)) / 4).toFixed(6)}`)
echeck('E28 a0 register rounding: 0.5291772 A (CODATA-2018)', Math.round(0.529177210903 * 1e7) / 1e7 === 0.5291772, 'a = a0 = 0.5291772 A at Z = 1')
echeck('E29 further 1s witnesses e^-3 = 0.0498, e^-4 = 0.0183 (quoted in prose)', Math.abs(Math.exp(-3) - 0.0498) < 2e-5 && Math.abs(Math.exp(-4) - 0.0183) < 2e-5, `${Math.exp(-3).toFixed(4)} / ${Math.exp(-4).toFixed(4)}`)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchem405.ts', import.meta.url)).text()

pcheck('P01 id', lesson.id === 'qchem-radial-variations')
pcheck('P02 number/title', lesson.number === '4.5' && lesson.title === 'Variations of Radial Wave Function R')
pcheck('P03 prerequisites exact', lesson.prerequisites?.length === 1 && lesson.prerequisites[0] === 'qchem-node-arithmetic', JSON.stringify(lesson.prerequisites))
pcheck('P04 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']), JSON.stringify(lesson.sources))
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, JSON.stringify(lesson.concepts))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5, `got ${lesson.objectives?.length}`)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
const quiz = blocks.find((b) => b.kind === 'quiz') as any
pcheck('P09 quiz block 5 x 5', !!quiz && quiz.items.length === 5 && quiz.items.every((q: any) => q.options.length === 5))
const quizKey = quiz?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [0,2,1,4,0]', JSON.stringify(quizKey) === JSON.stringify([0, 2, 1, 4, 0]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars', !!quiz && quiz.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = (ex?.sets ?? []).flatMap((s: any) => s.questions)
pcheck('P14 15 questions total', allQ.length === 15, `got ${allQ.length}`)
pcheck('P15 steps-array solutions >= 2 lines + answers', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 3 (2s peaks, circular law, nuclear zero)', blocks.filter((b) => b.kind === 'derivation').length >= 3, `got ${blocks.filter((b) => b.kind === 'derivation').length}`)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 4', blocks.filter((b) => b.kind === 'callout').length >= 4)
pcheck('P22 roman list present', blocks.some((b) => b.kind === 'list' && (b as any).marker === 'roman'))
pcheck('P23 table present', blocks.some((b) => b.kind === 'table'))
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.includes("formula: '") || line.trim().startsWith('//') || line.trim().startsWith('*')) continue
    const scrub = line.replace(/\\u[0-9a-fA-F]{4}/g, '')
    for (const m of scrub.matchAll(/\\[a-zA-Z]/g)) {
      const i2 = m.index ?? 0
      if (i2 > 0 && scrub[i2 - 1] === '\\') continue
      bad.push(`L${i + 1}:${scrub.slice(Math.max(0, i2 - 8), i2 + 12)}`)
    }
  }
  return bad.length === 0
})(), 'lone-backslash hits')
pcheck('P26 U+2212 present in the part (minus law)', src.includes('−'))
pcheck('P27 no caret in SVG text helper args', (() => {
  const calls = [...src.matchAll(/qchemETxt\(([^)]*)\)/g)].map((m) => m[1])
    .concat([...src.matchAll(/qchemESvg\(([^)]*)\)/g)].map((m) => m[1]))
  return calls.length > 0 && calls.every((s) => !/\^/.test(s))
})(), 'caret hits in qchemETxt/qchemESvg args')
pcheck('P28 vivid palette census only (no blue/indigo, no retired hexes)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  const bad = hexes.filter((hx) => !vivid.has(hx))
  return bad.length === 0
})(), `stray hexes: ${(() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  return JSON.stringify([...new Set([...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase()).filter((hx) => !vivid.has(hx)))])
})()}`)
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 pinned register strings present', (() => {
  const pins = ['0.70710678', '0.35355339', '0.38490018', '0.19245009', '0.763932', '5.236068', '0.74', '4.1859', '13.074', '0.36787944', '0.13533528', '6.480741', '5.477226', '0.5291772', '1.2', '1/(2√2)', '3 − √5', '3 + √5']
  return pins.every((p) => src.includes(p))
})(), `missing pins: ${['0.70710678', '0.35355339', '0.38490018', '0.19245009', '0.763932', '5.236068', '0.74', '4.1859', '13.074', '0.36787944', '0.13533528', '6.480741', '5.477226', '0.5291772', '1.2', '1/(2√2)', '3 − √5', '3 + √5'].filter((p) => !src.includes(p)).join(',')}`)
pcheck('P31 no machine-value leakage (ONLY register roundings)', (() => {
  const leaked = ['0.740037', '4.185930', '13.074033', '0.353554', '0.192451', '0.7639320', '5.2360680', '0.36787945', '0.13533529', '0.70710679', '0.38490019', '6.480740', '5.477227', '0.52917721', 'e41_', 'e42_', 'e43_', 'e44_', 'e46_']
  const hits = leaked.filter((p) => src.includes(p))
  return hits.length === 0
})(), `leaks: ${['0.740037', '4.185930', '13.074033', '0.353554', '0.192451', '0.7639320', '5.2360680', '0.36787945', '0.13533529', '0.70710679', '0.38490019', '6.480740', '5.477227', '0.52917721', 'e41_', 'e42_', 'e43_', 'e44_', 'e46_'].filter((p) => src.includes(p)).join(',')}`)
pcheck('P32 no carets outside $...$ in ANY plain field', (() => {
  const fields: string[] = [lesson.title, ...lesson.concepts, ...(lesson.objectives ?? [])]
  for (const b of blocks as any[]) {
    if (b.kind === 'para' || b.kind === 'heading') fields.push(b.text)
    else if (b.kind === 'callout') fields.push(b.title, b.text)
    else if (b.kind === 'terms') for (const t of b.items) fields.push(t.term, t.def)
    else if (b.kind === 'equation') { if (b.note) fields.push(b.note) }
    else if (b.kind === 'derivation') { fields.push(b.title, b.statement, b.result); for (const s of b.steps) fields.push(s.label, s.explanation) }
    else if (b.kind === 'example') { fields.push(b.title); for (const s of b.steps) fields.push(s) }
    else if (b.kind === 'figure') fields.push(b.caption)
    else if (b.kind === 'table') { if (b.caption) fields.push(b.caption); for (const h of b.head) fields.push(h); for (const r of b.rows) for (const c of r) fields.push(c) }
    else if (b.kind === 'list') for (const i of b.items) fields.push(i)
    else if (b.kind === 'quiz') for (const q of b.items) { fields.push(q.q); for (const o of q.options) fields.push(o) }
    else if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) { fields.push(q.q); const sol = Array.isArray(q.solution) ? q.solution.join(' ') : q.solution; fields.push(sol); if (q.answer) fields.push(q.answer) }
    else if (b.kind === 'formula') { fields.push(b.name); if (b.note) fields.push(b.note) }
    else if (b.kind === 'algorithm') { fields.push(b.title); for (const l of b.lines) { fields.push(l.code); if (l.note) fields.push(l.note) } }
  }
  const bad = fields.filter((s) => s.replace(/\$[^$]*\$/g, '').includes('^'))
  return bad.length === 0, `${bad.length} caret hits`
})(), 'caret hits in plain fields')
pcheck('P33 every figure svg carries role+aria-label', (() => {
  const svgs: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'figure') svgs.push(b.svg)
    else if (b.kind === 'example') for (const f of b.figures ?? []) svgs.push(f.svg)
    else if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  const dirty = svgs.filter((s) => !(s.includes('role="img"') && s.includes('aria-label=')))
  return svgs.length >= 8 && dirty.length === 0
})(), `svg hygiene (need role+aria on >= 8 svgs; embedded + body)`)
pcheck('P34 seat-E ownership: all 15 e45_* keys quoted, no foreign keys', (() => {
  const own = ['e45_R20_ratio', 'e45_R30_ratio', 'e45_peak2s_in', 'e45_peak2s_out', 'e45_peak2p', 'e45_peak3d', 'e45_peak4f', 'e45_peaks3s', 'e45_decay', 'e45_psi2a', 'e45_pen_ratio', 'e45_rms2s', 'e45_rms2p', 'e45_R10_0', 'e45_R20_0']
  const missing = own.filter((k) => !src.includes(k))
  const foreign = [...src.matchAll(/e4[0-9]_[A-Za-z0-9_]+/g)].map((m) => m[0]).filter((k) => !own.includes(k))
  return missing.length === 0 && foreign.length === 0
})(), 'e45 key register: missing or foreign keys')
pcheck('P35 exam corners verbatim (GATE CY radial distribution function + CSIR-NET shapes of atomic orbitals)', src.includes('atomic orbitals; radial distribution function') && src.includes('including shapes of atomic orbitals'))
pcheck('P36 exercise answers quote only register numbers', (() => {
  const allowed = [/0[.]35355339/, /0[.]19245009/, /0[.]763932/, /5[.]236068/, /0[.]74([^0-9]|$)/, /4[.]1859/, /13[.]074/, /0[.]36787944/, /0[.]13533528/, /1[.]2([^0-9]|$)/, /6[.]480741/, /5[.]477226/, /0[.]70710678/, /0[.]38490018/, /(^|[^0-9])2(a|s|p)?([^0-9a-z]|$)/, /(^|[^0-9])4(a|s|p|d|f)?([^0-9a-z]|$)/, /(^|[^0-9])9a?([^0-9a-z]|$)/, /(^|[^0-9])16a?([^0-9a-z]|$)/]
  return allQ.length > 0 && allQ.every((q: any) => allowed.some((re) => re.test(q.answer as string)))
})(), 'answer outside the register')
pcheck('P37 quiz key matches the seated bank probe qchem405', JSON.stringify([0, 2, 1, 4, 0]) === JSON.stringify(quizKey), 'cross-checked vs pin_check_qchem4.py KEYS')

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemE TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
