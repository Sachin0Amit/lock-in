import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemD as lesson } from './part-qchemD'

/* v-qchemD — seat D engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `qchemD TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

/* ---------- constants (pin_check_qchem1.py section 0) ---------- */
const h = 6.62607015e-34, hbar = 1.054571817e-34, c = 299792458, eC = 1.602176634e-19
const me = 9.1093837015e-31, a0 = 5.29177210903e-11, alpha = 7.2973525693e-3, Rinf = 10973731.568160
const lamE = (V: number): number => h / Math.sqrt(2 * me * eC * V)

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 hc = 1239.841984 eV nm', near(h * c / eC * 1e9, 1239.8419843320025, 1e-10))
echeck('E02 500 nm photon E = 2.4797 eV', near((h * c / eC) / 500e-9, 2.479683968664005, 1e-6), `${(h * c / eC / 500e-9).toFixed(4)}`)
echeck('E03 500 nm photon p = 1.3252e-27 kg m/s', near(h / 500e-9, 1.32521403e-27, 1e-7), `${(h / 500e-9).toExponential(6)}`)
echeck('E04 E = pc for the photon (p c / e = E)', near((h / 500e-9) * c / eC, 2.479683968664005, 1e-9))
echeck('E04b p c in joules = 3.9729e-19 J', near((h / 500e-9) * c, 3.9728917e-19, 1e-6), `${((h / 500e-9) * c).toExponential(6)}`)
echeck('E05 electron rest energy = 510.99895 keV', near(me * c * c / eC / 1000, 510.99895, 1e-7), `${(me * c * c / eC / 1000).toFixed(5)}`)
echeck('E06 the 1.3 shortcut constant = 12.264 A', near(lamE(1) * 1e10, 12.264259661581491, 1e-9))
echeck('E07 100-V electron lambda = 1.2264 A', near(lamE(100) * 1e10, 1.2264, 2e-4), `${(lamE(100) * 1e10).toFixed(4)}`)
echeck('E08 fringe spacing (1.2264 A, L 1 m, d 1 um) = 0.1226 mm', near(1.2264e-10 * 1.0 / 1e-6, 1.2264e-4, 1e-9))
echeck('E09 halving d doubles the spacing (0.1226 mm -> 0.2453 mm)', near((1.2264e-10 * 1.0 / 0.5e-6) / (1.2264e-10 * 1.0 / 1e-6), 2) && near(2 * 1.2264e-4, 2.4528e-4, 1e-9))
echeck('E10 delta_p at a0 confinement = 9.9643e-25 kg m/s', near(hbar / (2 * a0), 9.964259564e-25, 1e-7), `${(hbar / (2 * a0)).toExponential(6)}`)
echeck('E11 the confinement KE floor = 3.4014 eV', near((hbar / (2 * a0)) ** 2 / (2 * me) / eC, 3.4014232766, 1e-7), `${((hbar / (2 * a0)) ** 2 / (2 * me) / eC).toFixed(4)}`)
echeck('E12 4 x 3.4014 = 13.6057 eV = R_inf hc', near(4 * (hbar / (2 * a0)) ** 2 / (2 * me) / eC, Rinf * h * c / eC, 1e-4), `${(4 * (hbar / (2 * a0)) ** 2 / (2 * me) / eC).toFixed(4)}`)
echeck('E13 the m v a0 = hbar link (v1 = alpha c)', near(me * alpha * c * a0, hbar, 1e-6), `${(me * alpha * c * a0).toExponential(6)}`)
echeck('E14 KE_1 bare = m v1^2/2 = 13.605693 eV = R_inf hc', near(me * (alpha * c) ** 2 / 2 / eC, Rinf * h * c / eC, 1e-8), `${(me * (alpha * c) ** 2 / 2 / eC).toFixed(6)}`)
echeck('E15 floor at 2a0 = 0.8504 eV (a quarter)', near((hbar / (4 * a0)) ** 2 / (2 * me) / eC, 0.85035581915, 1e-7), `${((hbar / (4 * a0)) ** 2 / (2 * me) / eC).toFixed(4)}`)
echeck('E16 floor at a0/2 = 13.6057 eV = KE_1', near((hbar / a0) ** 2 / (2 * me) / eC, 13.6056931064, 1e-4), `${((hbar / a0) ** 2 / (2 * me) / eC).toFixed(4)}`)
echeck('E17 54-V electron lambda = 1.6690 A', near(lamE(54) * 1e10, 1.668954, 2e-4), `${(lamE(54) * 1e10).toFixed(4)}`)
echeck('E18 the 54-V lambda spans 3.154 Bohr diameters', near(lamE(54) * 1e10 / 0.529177210903, 3.15367, 1e-3), `${(lamE(54) * 1e10 / 0.529177210903).toFixed(4)}`)
echeck('E19 delta_p census: a0/2 -> 1.9929e-24, 2a0 -> 4.9821e-25',
  near(hbar / a0, 1.9928519128e-24, 1e-7) && near(hbar / (4 * a0), 4.982129782e-25, 1e-7))
echeck('E20 constants exact (h, c, eC) + CODATA (hbar, me, a0, alpha, Rinf)',
  h === 6.62607015e-34 && c === 299792458 && eC === 1.602176634e-19 &&
  hbar === 1.054571817e-34 && me === 9.1093837015e-31 && a0 === 5.29177210903e-11 &&
  alpha === 7.2973525693e-3 && Rinf === 10973731.568160)
echeck('E21 v1 = alpha c = 2.187691e6 m/s', near(alpha * c, 2187691.263643, 1e-9), `${(alpha * c).toFixed(3)}`)
echeck('E22 a0 = 0.5292 A (the spec rounding, 1e-4 honest)', Math.abs(a0 * 1e10 - 0.5292) / 0.529177210903 < 1e-4)
echeck('E23 R_inf hc = 13.605693123 eV', near(Rinf * h * c / eC, 13.605693122994232, 1e-10), `${(Rinf * h * c / eC).toFixed(9)}`)
echeck('E24 floor formula = hbar^2/(8 m (dx)^2) at dx = a0', near(hbar * hbar / (8 * me * a0 * a0) / eC, 3.4014232766, 1e-7))
echeck('E25 the floor is KE_1/4 exactly (hbar^2/8ma0^2 vs hbar^2/2ma0^2)',
  near((hbar * hbar / (8 * me * a0 * a0)) / (hbar * hbar / (2 * me * a0 * a0)), 0.25, 1e-12))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchemD.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-the-dual-register')
pcheck('P02 number/title', lesson.number === '1.4' && lesson.title === 'The Dual Register')
pcheck('P03 prerequisite is qchem-the-wave-honesty', lesson.prerequisites.length === 1 && lesson.prerequisites[0] === 'qchem-the-wave-honesty')
pcheck('P04 sources declared (gate-cy-2026, csir-net-chem, nist-codata)',
  (lesson.sources?.length ?? 0) >= 3 && lesson.sources?.includes('gate-cy-2026') && lesson.sources?.includes('csir-net-chem') && lesson.sources?.includes('nist-codata'))
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `n=${lesson.concepts.length}`)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
const quiz = blocks.find((b) => b.kind === 'quiz') as any
const quizItems: any[] = quiz?.items ?? []
pcheck('P09 quiz block present with 5 items x 5 options', !!quiz && quizItems.length === 5 && quizItems.every((q: any) => q.options.length === 5))
const quizKey = quizItems.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [4,2,0,3,1] (the register permutation)', JSON.stringify(quizKey) === JSON.stringify([4, 2, 0, 3, 1]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', quizItems.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
if (ex) for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = ex ? ex.sets.flatMap((s: any) => s.questions) : []
pcheck('P14 15 questions total', allQ.length === 15)
pcheck('P15 every solution a steps-array >= 2 lines with an answer', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 1 (the confinement floor identification)', blocks.filter((b) => b.kind === 'derivation').length >= 1)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 3', blocks.filter((b) => b.kind === 'callout').length >= 3)
pcheck('P22 roman list present', blocks.some((b) => b.kind === 'list' && (b as any).marker === 'roman'))
pcheck('P23 table present', blocks.some((b) => b.kind === 'table'))
pcheck('P24 formula cards >= 4 (double-backslashed)', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.includes('formula') || line.trim().startsWith('//') || line.trim().startsWith('*')) continue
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
pcheck('P27 no caret in SVG text/aria strings (qchemDTxt + qchemDSvg args)', (() => {
  const calls = [...src.matchAll(/qchemDTxt\(([^)]*)\)/g), ...src.matchAll(/qchemDSvg\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only — the 11 DLD hexes, no strays', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})(), 'stray hexes')
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 pinned census strings all cited', ['2.4797', '1.3252', '0.1226', '3.4014', '9.9643', '13.6057', '511.0', '3.154'].every((s) => src.includes(s)), 'missing strings')
pcheck('P31 U+2212 inside SVG text (the minus law lands in a figure)', [...src.matchAll(/qchemDTxt\(([^)]*)\)/g)].some((m) => m[1].includes('−')))
pcheck('P32 the derivation identifies floor = KE_1/4 with the pinned values', (() => {
  const d = blocks.find((b) => b.kind === 'derivation') as any
  return !!d && d.result.includes('3.4014') && d.result.includes('13.6057') && d.title.includes('KE')
})())

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemD TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
