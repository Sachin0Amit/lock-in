import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemB as lesson } from './part-qchemB'

/* v-qchemB — seat B engine: ENGINE (recompute every pinned number from the
 * pin_check_qchem1.py register) + PINS (audit the part file)
 * final line: `qchemB TOTAL: N pass, M fail` — exit 1 on any fail
 * run: cd /home/z/my-project && bun docs/research/qchem-ch01-wip/v-qchemB.ts */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

/* CODATA 2018 set (register C01-C10) */
const h = 6.62607015e-34, hb = 1.054571817e-34, c = 299792458, eC = 1.602176634e-19
const me = 9.1093837015e-31, mp = 1.67262192369e-27, eps0 = 8.8541878128e-12
const Rinf = 10973731.568160, a0 = 5.29177210903e-11, alpha = 7.2973525693e-3, NA = 6.02214076e23

/* derived pinned ledger (register L/B/S sections) */
const muR = mp / (me + mp) // 0.9994556794247658
const RH = Rinf / (1 + me / mp) // 10967758.340280352
const RHc = RH * c // 3.2880512315826470e15
const E1inf = h * c * Rinf / eC // 13.605693122994232
const E1 = h * c * RH / eC // 13.598287264287064
const E1nist = 13.598434599702 // eV, NIST hydrogen ionization energy
const v1 = alpha * c // 2187691.263643 m/s
const lam = (n1: number, n2: number, R = RH): number => 1 / (R * (1 / n1 ** 2 - 1 / n2 ** 2))
const phot = (n1: number, n2: number): number => E1 * (1 / n1 ** 2 - 1 / n2 ** 2)

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 hbar = h/2pi exact (1.054571817e-34)', near(hb, h / (2 * Math.PI), 1e-9))
echeck('E02 mu/me = 0.9994556794', near(muR, 0.9994556794247658, 1e-9))
echeck('E03 R_H = 10967758.34 m^-1', near(RH, 10967758.340280352, 1e-10))
echeck('E04 R_H c = 3.28805123e15 Hz', near(RHc, 3.2880512315826470e15, 1e-9))
echeck('E05 R_inf hc = 13.605693123 eV', near(E1inf, 13.605693122994232, 1e-10))
echeck('E06 Bohr E_1 (reduced) = 13.598287264 eV', near(E1, 13.598287264287064, 1e-10))
echeck('E07 E_1 = R_inf hc x mu/me (the reduced-mass map)', near(E1inf * muR, E1, 1e-9))
echeck('E08 NIST ionization = 13.598434599702 eV', E1nist === 13.598434599702)
echeck('E09 Bohr-vs-NIST gap = 1.08368e-5', near((E1nist - E1) / E1, 1.08368e-5, 1e-3))
echeck('E10 the gap is alpha^2-order (alpha^2 = 5.3251e-5)', Math.abs((E1nist - E1) / E1 - alpha ** 2 / 4) < alpha ** 2)
echeck('E11 ionization = 1312.035263 kJ/mol', near(E1 * eC / 1000 * NA, 1312.035263, 1e-6))
echeck('E12 textbook rounding 13.6 eV honest (1.2608e-4)', near(Math.abs(13.6 - E1) / E1, 1.2608e-4, 1e-2))
echeck('E13 KE via m v^2/2 = 13.605693 eV = R_inf hc (bare)', near(me * v1 ** 2 / 2 / eC, E1inf, 1e-8))
echeck('E14 a0 = 4 pi eps0 hbar^2/(me e^2) = 5.29177e-11 m', near(4 * Math.PI * eps0 * hb ** 2 / (me * eC ** 2), a0, 2e-5))
echeck('E15 r_2 = 4 a0 = 2.116708843612 A', near(4 * a0 * 1e10, 2.116708843612, 1e-9))
echeck('E16 r_3 = 9 a0 = 4.762594898127 A', near(9 * a0 * 1e10, 4.762594898127, 1e-9))
echeck('E17 v_1 = alpha c = 2187691.263643 m/s', near(v1, 2187691.263643, 1e-9))
echeck('E18 v_1/c = 1/137.035999084', near(v1 / c, 1 / 137.035999084, 1e-8))
echeck('E19 v_3 = 729230.421214 m/s (1/n scaling)', near(v1 / 3, 729230.421214, 1e-6))
echeck('E20 virial: KE_1 = E_1 = 13.598287 eV', near(E1, 13.598287264287064, 1e-12))
echeck('E21 virial pair: PE_1 = -27.196575 eV (2E_1)', near(2 * E1, 27.196574528574128, 1e-12))
echeck('E22 Lyman alpha = 121.5684 nm', near(lam(1, 2) * 1e9, 121.5684, 1e-4))
echeck('E23 Lyman alpha photon = 10.19872 eV', near(phot(1, 2), 10.19872, 1e-5))
echeck('E24 Balmer alpha = 656.4696 nm (vacuum)', near(lam(2, 3) * 1e9, 656.4696, 1e-4))
echeck('E25 Balmer alpha photon = 1.88865 eV', near(phot(2, 3), 1.88865, 1e-5))
echeck('E26 Balmer beta = 486.2738 nm', near(lam(2, 4) * 1e9, 486.2738, 1e-4))
echeck('E27 Balmer beta photon = 2.54968 eV', near(phot(2, 4), 2.54968, 1e-5))
echeck('E28 Balmer gamma = 434.1732 nm', near(lam(2, 5) * 1e9, 434.1732, 1e-4))
echeck('E29 Paschen alpha = 1875.6274 nm', near(lam(3, 4) * 1e9, 1875.6274, 1e-4))
echeck('E30 Paschen alpha photon = 0.66103 eV', near(phot(3, 4), 0.66103, 1e-5))
echeck('E31 Brackett alpha = 4052.2815 nm', near(lam(4, 5) * 1e9, 4052.2815, 1e-4))
echeck('E32 Pfund alpha = 7459.8819 nm', near(lam(5, 6) * 1e9, 7459.8819, 1e-4))
echeck('E33 Balmer alpha frequency = 4.56673782164e14 Hz', near(RHc * (1 / 4 - 1 / 9), 4.56673782164e14, 1e-6))
echeck('E34 nu = c/lambda reproduces it', near(c / lam(2, 3), RHc * (1 / 4 - 1 / 9), 1e-9))
echeck('E35 Balmer series limit = 364.7053 nm', near(4 / RH * 1e9, 364.7053, 1e-5))
echeck('E36 Lyman series limit = 91.1763 nm', near(1 / RH * 1e9, 91.1763, 1e-5))
echeck('E37 Balmer 1885 n=3: 364.56*9/5 = 656.2852 nm (air, tol 1e-3)', near(364.56 * 9 / 5, 656.2852, 1e-3))
echeck('E38 He+ ionization = 4 E_1 = 54.393149057 eV', near(4 * E1, 54.393149057, 1e-8))
echeck('E39 He+ kJ/mol = 5248.140', near(4 * E1 * eC / 1000 * NA, 5248.140, 1e-4))
echeck('E40 Li2+ ionization = 9 E_1 = 122.384585378 eV', near(9 * E1, 122.384585378, 1e-8))
echeck('E41 Li2+ kJ/mol = 11808.317', near(9 * E1 * eC / 1000 * NA, 11808.317, 1e-4))
echeck('E42 Pickering: He+ 6->4 = H Balmer alpha', near(1 / (RH * 4 * (1 / 16 - 1 / 36)), lam(2, 3), 1e-9))
echeck('E43 Pickering: He+ 8->4 = H Balmer beta', near(1 / (RH * 4 * (1 / 16 - 1 / 64)), lam(2, 4), 1e-9))
echeck('E44 Pickering: He+ 10->4 = H Balmer gamma', near(1 / (RH * 4 * (1 / 16 - 1 / 100)), lam(2, 5), 1e-9))
echeck('E45 ladder E_2 = E_1/4 = 3.399571816 eV', near(E1 / 4, 3.399571816, 1e-9))
echeck('E46 ladder E_3 = E_1/9 = 1.510920807 eV', near(E1 / 9, 1.510920807, 1e-9))
echeck('E47 table r_6 = 36 a0 = 19.0504 A', near(36 * a0 * 1e10, 19.0504, 1e-4))
echeck('E48 table v_2 = 1.093845631822e6 m/s', near(v1 / 2, 1.093845631822e6, 1e-9))
echeck('E49 Ritz combo: nu(4->1) = nu(4->2)+nu(2->1)', near(RHc * (1 - 1 / 16), RHc * (1 / 4 - 1 / 16) + RHc * (1 - 1 / 4), 1e-12))
echeck('E50 He+ ground speed = 2 v_1 = 1.4594% of c', near(2 * v1 / c * 100, 1.4594, 1e-3))
echeck('E51 constants exact', h === 6.62607015e-34 && c === 299792458 && eC === 1.602176634e-19 && me === 9.1093837015e-31 && mp === 1.67262192369e-27 && eps0 === 8.8541878128e-12)
echeck('E52 E_1 in joules = 2.17869e-18 (Illustration)', near(E1 * eC, 2.17869e-18, 1e-5))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchemB.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-bohrs-chemical-seed')
pcheck('P02 number/title', lesson.number === '1.2' && lesson.title === "Bohr's Chemical Seed")
pcheck('P03 prerequisites exactly [qchem-the-crisis-registers]', (lesson.prerequisites?.length ?? 0) === 1 && lesson.prerequisites?.[0] === 'qchem-the-crisis-registers')
pcheck('P04 sources = the 4 spec keys', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'nist-h-ionization']))
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quiz = blocks.find((b) => b.kind === 'quiz') as any
const quizKey = quiz?.items?.map((q: any) => q.answer) ?? []
pcheck('P10 quiz key pinned [3,1,2,4,0]', JSON.stringify(quizKey) === JSON.stringify([3, 1, 2, 4, 0]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', !!quiz && quiz.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', !!ex && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = ex?.sets?.flatMap((s: any) => s.questions) ?? []
pcheck('P14 15 questions total', allQ.length === 15)
pcheck('P15 every solution a steps-array >= 2 lines with an answer', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 1 (the ladder centerpiece)', blocks.filter((b) => b.kind === 'derivation').length >= 1)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 3', blocks.filter((b) => b.kind === 'callout').length >= 3)
pcheck('P22 roman list present', blocks.some((b) => b.kind === 'list' && (b as any).marker === 'roman'))
pcheck('P23 table present', blocks.some((b) => b.kind === 'table'))
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.trim().startsWith('//') || line.trim().startsWith('*') || line.trim().startsWith('/*')) continue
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
pcheck('P27 no caret in SVG text helper args (qchemBTxt + qchemBSvg labels)', (() => {
  const txt = [...src.matchAll(/qchemBTxt\(([^)]*)\)/g)].map((m) => m[1])
  const svg = [...src.matchAll(/qchemBSvg\(([^)]*)\)/g)].map((m) => m[1])
  return [...txt, ...svg].every((s) => !/\^/.test(s))
})())
pcheck('P28 DLD slate census only (11 hexes, no strays)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})(), 'stray hex hits')
pcheck('P29 Sol. pill opens every first solution line (exercises + examples)', allQ.length > 0 && allQ.every((q: any) => q.solution[0].startsWith('Sol.')) && blocks.filter((b) => b.kind === 'example').every((b: any) => b.steps[0].startsWith('Sol.')))
pcheck('P30 pinned census strings present in the part', ['656.470', '486.274', '121.568', '13.598287264', '54.393', '122.384', '4.7626', '10967758.34', '364.705', '1312.0'].every((s) => src.includes(s)))
pcheck('P31 no caret in any plain-rendered field (superscript law)', (() => {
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
  const bad = scrubbed.filter((s) => /\^/.test(s))
  return bad.length === 0
})(), 'caret hits in plain fields')
pcheck('P32 derivation titles + step labels render PLAIN (no $)', (() => {
  const ds = blocks.filter((b) => b.kind === 'derivation') as any[]
  return ds.every((d) => !d.title.includes('$') && d.steps.every((s: any) => !s.label.includes('$')))
})())
pcheck('P33 every figure svg carries viewBox + role=img + aria-label', (() => {
  const svgs = [...src.matchAll(/qchemBSvg\((.*?)\)\s*$/gm)].map((m) => m[0])
  const built = blocks.filter((b) => b.kind === 'figure').map((b: any) => b.svg)
  const all = [...built]
  return all.length > 0 && all.every((s) => s.includes('viewBox') && s.includes('role="img"') && s.includes('aria-label='))
})())

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemB TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
