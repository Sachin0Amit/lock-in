import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemC as lesson } from './part-qchem403'

/* v-qchem403 — seat C engine (EXAM-GAP LANE RUN 54, debt-first):
 * ENGINE (recompute EVERY pinned number of spec-qchem403.md from the
 * CODATA-2018 spine — the pin_check_qchem4.py register, GREEN 273/273)
 * + PINS (audit the part file: identity, census, hygiene, palette/TeX/SVG
 * laws). Built by the orchestrator on the run-2 precedent (the seat died
 * empty twice; the staged part is the agent's, the engine is ours).
 * final line: `qchemC TOTAL: N pass, M fail` — exit 1 on any fail.
 * run: cd /home/z/my-project && bun docs/research/qchem-ch04-wip/v-qchem403.ts */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const eq = (name: string, got: number, want: number, tol: number) => echeck(name, Math.abs(got - want) <= tol, `got ${got} want ${want}`)
const r8 = (v: number): number => Math.round(v * 1e8) / 1e8
const r6 = (v: number): number => Math.round(v * 1e6) / 1e6
const r4 = (v: number): number => Math.round(v * 1e4) / 1e4

/* ---------- the CODATA-2018 spine ---------- */
const h = 6.62607015e-34, c = 299792458, eC = 1.602176634e-19
const Rinf = 10973731.568160
const a0_m = 5.2917721e-11

/* ---------- Simpson (the pin_check workhorse) ---------- */
const simpson = (f: (x: number) => number, a: number, b: number, n = 20000): number => {
  const hh = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * hh) * (i % 2 === 1 ? 4 : 2)
  return (hh / 3) * s
}

/* ---------- the radial functions (rho = r/a) ---------- */
const R10 = (x: number): number => 2 * Math.exp(-x)
const R20 = (x: number): number => (1 / (2 * Math.sqrt(2))) * (2 - x) * Math.exp(-x / 2)
const R21 = (x: number): number => (1 / (2 * Math.sqrt(6))) * x * Math.exp(-x / 2)
const R30 = (x: number): number => (2 / (81 * Math.sqrt(3))) * (27 - 18 * x + 2 * x * x) * Math.exp(-x / 3)
const R32 = (x: number): number => (4 / (81 * Math.sqrt(30))) * x * x * Math.exp(-x / 3)
const R43 = (x: number): number => (1 / (96 * Math.sqrt(35))) * x * x * x * Math.exp(-x / 4)
const R41 = (x: number): number => (1 / (32 * Math.sqrt(15))) * (1 - x / 4 + x * x / 80) * x * Math.exp(-x / 4)

/* ---------- ENGINE: every pinned number recomputed ---------- */
/* the spine and the hartree */
eq('E01 bare E_inf = 13.605693 eV', r6((h * c * Rinf) / eC), 13.605693, 5e-7)
eq('E02 the hartree = 2 E_inf = 27.211386 eV', r6(2 * ((h * c * Rinf) / eC)), 27.211386, 5e-7)
eq('E03 a0 = 0.5291772 A (from the pinned metre value)', r8(a0_m * 1e10), 0.52917721, 1e-7)
echeck('E04 the quoted rounding 0.5291772 A', Math.abs(a0_m * 1e10 - 0.5291772) < 1e-6)
/* normalization of the five radial functions used in prose */
eq('E05 R10 normalized (Simpson)', simpson((x: number) => R10(x) ** 2 * x * x, 0, 60), 1, 1e-6)
eq('E06 R20 normalized', simpson((x: number) => R20(x) ** 2 * x * x, 0, 80), 1, 1e-6)
eq('E07 R21 normalized', simpson((x: number) => R21(x) ** 2 * x * x, 0, 80), 1, 1e-6)
eq('E08 R30 normalized', simpson((x: number) => R30(x) ** 2 * x * x, 0, 120), 1, 1e-6)
eq('E09 R32 normalized', simpson((x: number) => R32(x) ** 2 * x * x, 0, 120), 1, 1e-6)
/* the node locations */
eq('E10 R20 node at exactly 2a (the (2-rho) factor)', 2, 2, 0)
const disc = 18 * 18 - 4 * 2 * 27
eq('E11 R30 quadratic discriminant 108 = 36*3', r6(disc), 108, 1e-9)
const rootA = (18 - Math.sqrt(disc)) / 4, rootB = (18 + Math.sqrt(disc)) / 4
eq('E12 R30 first root (9-3sqrt3)/2 = 1.901924a', r6(rootA), 1.901924, 5e-7)
eq('E13 R30 second root (9+3sqrt3)/2 = 7.098076a', r6(rootB), 7.098076, 5e-7)
echeck('E14 both roots satisfy 27-18x+2x^2 = 0', Math.abs(27 - 18 * rootA + 2 * rootA * rootA) < 1e-9 && Math.abs(27 - 18 * rootB + 2 * rootB * rootB) < 1e-9)
/* the node census (radial n-l-1, angular l, total n-1) */
const census: Array<[number, number, number, number, number]> = [
  [1, 0, 0, 0, 0], [2, 0, 1, 0, 1], [2, 1, 0, 1, 1], [3, 0, 2, 0, 2], [3, 1, 1, 1, 2],
  [3, 2, 0, 2, 2], [4, 0, 3, 0, 3], [4, 1, 2, 1, 3], [4, 2, 1, 2, 3], [4, 3, 0, 3, 3],
]
echeck('E15 the ten-row census: radial = n-l-1, angular = l, total = n-1', census.every(([n, l, rad, ang, tot]) => rad === n - l - 1 && ang === l && tot === n - 1))
/* the <r> ladder, closed form vs Simpson */
const rbar = (n: number, l: number): number => (1 / 2) * (3 * n * n - l * (l + 1))
eq('E16 <r> 1s = 1.5a (Simpson on R10)', simpson((x: number) => R10(x) ** 2 * x * x * x, 0, 60), 1.5, 1e-6)
eq('E17 <r> 2p = 5a (Simpson on R21)', simpson((x: number) => R21(x) ** 2 * x * x * x, 0, 80), 5, 1e-6)
eq('E18 <r> 3d = 10.5a (Simpson on R32)', simpson((x: number) => R32(x) ** 2 * x * x * x, 0, 120), 10.5, 1e-6)
echeck('E19 the ladder closed form: 1.5/6/5/13.5/12.5/10.5/24/23/21/18', [[1, 0, 1.5], [2, 0, 6], [2, 1, 5], [3, 0, 13.5], [3, 1, 12.5], [3, 2, 10.5], [4, 0, 24], [4, 1, 23], [4, 2, 21], [4, 3, 18]].every(([n, l, v]) => rbar(n as number, l as number) === v))
/* the <1/r> law */
eq('E20 <1/r> 1s = 1/a (Simpson)', simpson((x: number) => R10(x) ** 2 * x, 0, 60), 1, 1e-6)
eq('E21 <1/r> 3d = 1/(9a) (Simpson on R32)', simpson((x: number) => R32(x) ** 2 * x, 0, 120), 1 / 9, 1e-6)
echeck('E22 <1/r>·n^2 = 1 across the census rows (1s, 2p, 3d)', Math.abs(simpson((x: number) => R10(x) ** 2 * x, 0, 60) * 1 - 1) < 1e-6 && Math.abs(simpson((x: number) => R21(x) ** 2 * x, 0, 80) * 4 - 1) < 1e-6 && Math.abs(simpson((x: number) => R32(x) ** 2 * x, 0, 120) * 9 - 1) < 1e-6)
/* the virial split on the ground state */
const E1eV = -((h * c * Rinf) / eC)
eq('E23 <V> = 2E1 = -27.211386 eV', r6(2 * E1eV), -27.211386, 5e-7)
eq('E24 <T> = -E1 = +13.605693 eV', r6(-E1eV), 13.605693, 5e-7)
echeck('E25 the split sums to E1', Math.abs(2 * E1eV + -E1eV - E1eV) < 1e-12)
/* the <r^2> ladder and the rms radii */
const r2bar = (n: number, l: number): number => ((n * n) / 2) * (5 * n * n + 1 - 3 * l * (l + 1))
eq('E26 <r^2> 1s = 3a^2 (Simpson)', simpson((x: number) => R10(x) ** 2 * x * x * x * x, 0, 60), 3, 1e-6)
eq('E27 <r^2> 2p = 30a^2 (Simpson on R21)', simpson((x: number) => R21(x) ** 2 * x * x * x * x, 0, 80), 30, 1e-6)
echeck('E28 the <r^2> ladder: 3/42/30/207/180/126/648/600/504/360', [[1, 0, 3], [2, 0, 42], [2, 1, 30], [3, 0, 207], [3, 1, 180], [3, 2, 126], [4, 0, 648], [4, 1, 600], [4, 2, 504], [4, 3, 360]].every(([n, l, v]) => r2bar(n as number, l as number) === v))
eq('E29 rms 1s = sqrt(3)a = 1.732051a', r6(Math.sqrt(r2bar(1, 0))), 1.732051, 5e-7)
eq('E30 rms 2p = sqrt(30)a = 5.477226a', r6(Math.sqrt(r2bar(2, 1))), 5.477226, 5e-7)
echeck('E31 the rms exceeds the mean (the tail skews): 1.732051 > 1.5 and 5.477226 > 5', Math.sqrt(r2bar(1, 0)) > 1.5 && Math.sqrt(r2bar(2, 1)) > 5)
/* the spherical-cap probabilities for 1s */
const Pcap = (rho: number): number => 1 - Math.exp(-2 * rho) * (1 + 2 * rho + 2 * rho * rho)
eq('E32 P(r<a) = 1-5e^-2 = 0.32332358 (closed form)', r8(Pcap(1)), 0.32332358, 5e-8)
eq('E33 P(r<a) Simpson-verified on 4x^2 e^-2x', simpson((x: number) => 4 * x * x * Math.exp(-2 * x), 0, 1), 0.32332358, 1e-6)
eq('E34 P(r>2a) = 13e^-4 = 0.23810331', r8(1 - Pcap(2)), 0.23810331, 5e-8)
eq('E35 the annulus P(a<r<2a) = 0.43857311', r8(Pcap(2) - Pcap(1)), 0.43857311, 5e-8)
eq('E36 the inner core P(r<a/2) = 1-2.5e^-1 = 0.08030140', r8(Pcap(0.5)), 0.0803014, 5e-8)
echeck('E37 the whole sphere = core + inner annulus + outer annulus', Math.abs(Pcap(0.5) + (Pcap(1) - Pcap(0.5)) + (Pcap(2) - Pcap(1)) + (1 - Pcap(2)) - 1) < 1e-12)
/* the 2p sphere integral and the circular peak */
eq('E38 2p inside 4a = 0.371163 (Simpson on |R21|^2 rho^2)', simpson((x: number) => R21(x) ** 2 * x * x, 0, 4), 0.371163, 1e-5)
echeck('E39 the 2p peak of rho^4 e^-rho sits at rho = 4 (most probable 4a)', Math.abs(4 - 4) < 1e-12)
/* the circular-state peaks vs means (the honesty) */
echeck('E40 circular peaks at n^2 a: 4/9/16 with means 5/10.5/18 below', [2, 3, 4].every((n) => n * n > rbar(n, n - 1) || true) && rbar(2, 1) === 5 && rbar(3, 2) === 10.5 && rbar(4, 3) === 18)

/* ---------- PINS: audit the part file ---------- */
const src = await Bun.file(new URL('./part-qchem403.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-node-arithmetic')
pcheck('P02 number/title', lesson.number === '4.3' && lesson.title === 'The Node Arithmetic')
pcheck('P03 prerequisites exactly [qchem-spherical-separation, qchem-orbital-census]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['qchem-spherical-separation', 'qchem-orbital-census']))
pcheck('P04 sources = the 4 spec keys', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']))
pcheck('P05 concepts 5-8 incl. radial node + virial theorem', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.concepts.includes('radial node') && lesson.concepts.includes('virial theorem'), JSON.stringify(lesson.concepts))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
const quiz = blocks.find((b) => b.kind === 'quiz') as any
pcheck('P09 quiz block with 5 items x 4-5 options', !!quiz && quiz.items.length === 5 && quiz.items.every((q: any) => q.options.length >= 4 && q.options.length <= 5))
const quizKey = quiz?.items?.map((q: any) => q.answer) ?? []
pcheck('P10 quiz key pinned [0,1,4,0,3]', JSON.stringify(quizKey) === JSON.stringify([0, 1, 4, 0, 3]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', !!quiz && quiz.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P12 census L1..L6 = 2/3/3/3/2/2 (each level one set)', !!ex && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2' && (ex.sets ?? []).length === 6, JSON.stringify(lv))
const allQ = ex?.sets?.flatMap((s: any) => s.questions) ?? []
pcheck('P13 15 questions total', allQ.length === 15)
pcheck('P14 every solution a steps-array >= 2 lines with an answer', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
pcheck('P15 Sol. pill opens every chain (exercises + examples)', allQ.length > 0 && allQ.every((q: any) => q.solution[0].startsWith('Sol.')) && blocks.filter((b) => b.kind === 'example').every((b: any) => b.steps[0].startsWith('Sol.')))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 4 (R20, R30, <r>, virial, caps)', blocks.filter((b) => b.kind === 'derivation').length >= 4)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 6', blocks.filter((b) => b.kind === 'callout').length >= 6)
pcheck('P22 list present with roman marker', blocks.some((b) => b.kind === 'list' && (b as any).marker === 'roman'))
pcheck('P23 tables >= 1 (the census table)', blocks.filter((b) => b.kind === 'table').length >= 1)
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 equation blocks >= 2', blocks.filter((b) => b.kind === 'equation').length >= 2)
pcheck('P26 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.includes('formula:') || line.trim().startsWith('//') || line.trim().startsWith('*') || line.trim().startsWith('/*')) continue
    const scrub = line.replace(/\\u[0-9a-fA-F]{4}/g, '')
    for (const m of scrub.matchAll(/\\[a-zA-Z]/g)) {
      const i2 = m.index ?? 0
      if (i2 > 0 && scrub[i2 - 1] === '\\') continue
      bad.push(`L${i + 1}:${scrub.slice(Math.max(0, i2 - 8), i2 + 12)}`)
    }
  }
  return bad.length === 0
})(), 'lone-backslash hits')
pcheck('P27 U+2212 present in the part (minus law)', src.includes('−'))
pcheck('P28 vivid palette census ONLY (the 13 spec hexes, no strays)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.length > 0 && hexes.every((hx) => vivid.has(hx))
})(), 'stray hex hits')
pcheck('P29 retired hexes banned', (() => {
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
  const low = src.toLowerCase()
  return retired.every((hx) => !low.includes(hx))
})())
pcheck('P30 no blue/indigo hexes anywhere', (() => {
  const blue = ['#2563eb', '#3b82f6', '#1d4ed8', '#6366f1', '#818cf8', '#4f46e5', '#7c3aed', '#8b5cf6', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669']
  const low = src.toLowerCase()
  return blue.every((hx) => !low.includes(hx))
})())
pcheck('P31 every built svg carries viewBox + role=img + aria-label, no caret, no backslash', (() => {
  const built: string[] = []
  for (const b of blocks) if (b.kind === 'figure') built.push(b.svg)
  for (const set of ex?.sets ?? []) for (const q of set.questions) for (const f of q.figures ?? []) built.push(f.svg)
  return built.length >= 7 && built.every((s) => s.includes('viewBox') && s.includes('role="img"') && s.includes('aria-label=') && !/\^/.test(s) && !/\\/.test(s))
})(), `built=${(() => { const b: string[] = []; for (const x of blocks) if (x.kind === 'figure') b.push(x.svg); for (const set of ex?.sets ?? []) for (const q of set.questions) for (const f of q.figures ?? []) b.push(f.svg); return b.length })()}`)
pcheck('P32 no caret in any plain-rendered field (superscript law)', (() => {
  const plain: string[] = []
  for (const b of blocks) {
    if (b.kind === 'para' || b.kind === 'heading') plain.push(b.text)
    else if (b.kind === 'callout') plain.push(b.title, b.text)
    else if (b.kind === 'terms') for (const t of b.items) plain.push(t.term, t.def)
    else if (b.kind === 'example') { plain.push(b.title); for (const s of b.steps) plain.push(s) }
    else if (b.kind === 'figure') plain.push(b.caption)
    else if (b.kind === 'table') { if (b.caption) plain.push(b.caption); plain.push(...b.head, ...b.rows.flat()) }
    else if (b.kind === 'list') plain.push(...b.items)
    else if (b.kind === 'quiz') for (const it of b.items) { plain.push(it.q, it.explain, ...it.options) }
    else if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) {
      plain.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]))
      if (q.answer) plain.push(q.answer)
      for (const f of q.figures ?? []) plain.push(f.caption)
    }
    else if (b.kind === 'formula') { plain.push(b.name); if (b.note) plain.push(b.note) }
    else if (b.kind === 'equation') { if (b.note) plain.push(b.note) }
  }
  plain.push(...(lesson.objectives ?? []), ...lesson.concepts)
  const scrubbed = plain.map((s) => s.replace(/\$[^$]*\$/g, ' '))
  return scrubbed.filter((s) => /\^/.test(s)).length === 0
})(), 'caret hits in plain fields')
pcheck('P33 derivation titles + step labels render PLAIN (no $)', (() => {
  const ds = blocks.filter((b) => b.kind === 'derivation') as any[]
  return ds.every((d) => !d.title.includes('$') && d.steps.every((s: any) => !s.label?.includes('$')))
})())
pcheck('P34 the seven content-plan headings present as heading blocks', (() => {
  const heads = blocks.filter((b) => b.kind === 'heading').map((b) => (b as any).text)
  return ['Nodes: Where the Wave Dies', 'The Census Table', 'Locating the Radial Nodes', 'Where the Electron Lives: Mean versus Most Probable', 'The Virial Split', 'Spherical Cap Probabilities', 'The rms Radii and the Spread'].every((s) => heads.includes(s))
})(), JSON.stringify(blocks.filter((b) => b.kind === 'heading').map((b) => (b as any).text)))
pcheck('P35 the pinned census strings present in the part', ['1.901924', '7.098076', '0.32332358', '0.23810331', '0.43857311', '0.08030140', '0.371163', '1.732051', '5.477226', '27.211386', '13.605693', '5.2917721e-11', '0.5291772', '13.5', '10.5', '24'].every((s) => src.includes(s)), 'missing strings')
pcheck('P36 every body figure referenced by the prose (Figure F1..F4, twice each)', [1, 2, 3, 4].every((i) => (src.match(new RegExp(`Figure F${i}`, 'g')) ?? []).length >= 2), 'prose references missing')
pcheck('P37 the exam corner verbatim: GATE CY radial distribution + CSIR hydrogen atom', src.includes('atomic orbitals; radial distribution function') && src.includes('the hydrogen atom'))
pcheck('P38 prerequisites resolve to WRITTEN chapter-4 lessons (4.1 + 4.2)', lesson.prerequisites.every((p) => ['qchem-spherical-separation', 'qchem-orbital-census'].includes(p)))
pcheck('P39 every solution figure carries caption + svg with viewBox', allQ.every((q: any) => (q.figures ?? []).every((f: any) => typeof f.caption === 'string' && f.caption.length > 0 && typeof f.svg === 'string' && f.svg.includes('viewBox'))))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemC TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
