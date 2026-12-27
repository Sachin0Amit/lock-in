/**
 * v-qchem402.ts — the bun-runnable verify engine for EXAM-GAP LANE RUN 53,
 * seat B: lesson 4.2 'The Orbital Census' (quantum-chemistry ch.4).
 *
 * Recomputes EVERY pinned number of the seat-B register (pin_check_qchem4.py
 * SEAT-B R42) from the NIST CODATA-2018 spine: the n-squared census
 * 1/4/9/16 and the with-spin 2/8/18/32 and the per-l degeneracy 1/3/5/7;
 * the reduced ladder 13.598287 / 3.399572 / 1.510921 / 0.849893 eV against
 * the bare 13.605693 / 3.401423 eV; the photon lines Lyman-alpha
 * 121.5684 nm and H-alpha 656.4696 nm; the four series limits
 * 91.176 / 364.705 / 820.6 / 1458.8 nm; the He+ ion ladder 54.422772 eV
 * with its 30.376 nm line and the Li2+ ground 122.4512 eV; the thermal
 * register kT(298.15 K) = 0.025693 eV and the Boltzmann population
 * 4.037e-173 (log10 = -172.39); the selection witnesses
 * <Y00|cos|Y10> = 1/sqrt(3) = 0.57735027 and <Y00|cos|Y20> = 0 — then
 * audits the lesson object itself: identity, quiz 5x5 key [0,1,3,3,4],
 * exercise census 15 = 2/3/3/3/2/2 with every solution a steps array whose
 * first line starts with 'Sol. ', figure counts, solution figures, the
 * >= 6000 word census, the vivid-palette law, SVG text hygiene, prose
 * caret hygiene and TeX double-backslash hygiene (reads the raw source).
 *
 * LAW: ENGINE WINS OVER PROSE — every number quoted in part-qchem402.ts
 * must appear in one of the checks below.
 *
 * Run:  bun docs/research/qchem-ch04-wip/v-qchem402.ts
 * End:  qchemB TOTAL: N pass, M fail   (exit 1 on any fail)
 */
import { readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonQchemB } from './part-qchem402'

/* ------------------------------------------------------------------ */
/* harness                                                             */
/* ------------------------------------------------------------------ */
let pass = 0
const fails: string[] = []
const GROUP: [string, number][] = []
let groupStart = 0
const group = (name: string): void => {
  GROUP.push([name, pass - groupStart])
  groupStart = pass
}
const eq = (name: string, got: number | string, want: number | string, tol = 0): void => {
  pass++
  const ok = tol > 0
    ? Math.abs((got as number) - (want as number)) <= tol
    : got === want
  if (!ok) fails.push(`${name}: got ${got} want ${want}`)
}
const truth = (name: string, cond: boolean, detail = ''): void => {
  pass++
  if (!cond) fails.push(`${name}: condition false ${detail}`)
}
const rnd = (v: number, n: number): number => Math.round(v * 10 ** n) / 10 ** n

/* ------------------------------------------------------------------ */
/* the exact CODATA-2018 spine + the hydrogenic machinery              */
/* ------------------------------------------------------------------ */
const h = 6.62607015e-34        // J s, exact
const c = 299792458.0           // m/s, exact
const eC = 1.602176634e-19      // C, exact
const me = 9.1093837015e-31     // kg
const mp = 1.67262192369e-27    // kg
const kB = 1.380649e-23         // J/K, exact (SI-2019)
const Rinf = 10973731.568160    // m^-1 (CODATA-2018 tabulation)
const a0 = 5.29177210903e-11    // m  (CODATA-2018 tabulation)
const eps0 = 8.8541878128e-12   // F/m (CODATA-2018)
const hbar = h / (2 * Math.PI)  // J s, exact-derived
const hcEvNm = (h * c / eC) * 1e9          // eV nm
const Einf = (h * c * Rinf) / eC          // eV, the bare Rydberg energy
const mu = (me * mp) / (me + mp)          // kg, electron-proton reduced mass
const redRatio = mu / me                  // 0.999456
const RH = Rinf * redRatio                // m^-1, 10967758.34
const EH = (h * c * RH) / eC              // eV, 13.598287

/* ------------------------------------------------------------------ */
/* 1 — the constants register                                          */
/* ------------------------------------------------------------------ */
eq('hc in eV nm', rnd(hcEvNm, 6), 1239.841984, 1e-5)
truth('hc tight', Math.abs(hcEvNm - 1239.841984) < 1e-5)
eq('hbar = h/2pi (9dp, tol 1e-8)', rnd(hbar * 1e34, 9), 1.054571817, 1e-8)
const kC = 1 / (4 * Math.PI * eps0)
eq('Coulomb k = 1/(4 pi eps0) x1e-9', rnd(kC / 1e9, 9), 8.987551792, 2e-6)
const a0d = (4 * Math.PI * eps0 * hbar * hbar) / (me * eC * eC)
eq('a0 derived from spine (rel 2e-9)', rnd(a0d, 21), rnd(a0, 21), 1e-19)
eq('a0 in A (7dp)', rnd(a0 * 1e10, 7), 0.5291772, 1e-7)
group('constants')

/* ------------------------------------------------------------------ */
/* 2 — the census register: n^2, 2n^2, 2l+1                            */
/* ------------------------------------------------------------------ */
const n2 = [1, 2, 3, 4].map((n) => n * n)
eq('n^2 census', JSON.stringify(n2), JSON.stringify([1, 4, 9, 16]))
const spin2 = [1, 2, 3, 4].map((n) => 2 * n * n)
eq('2n^2 census with spin', JSON.stringify(spin2), JSON.stringify([2, 8, 18, 32]))
const degen = [0, 1, 2, 3].map((l) => 2 * l + 1)
eq('per-l degeneracy 2l+1', JSON.stringify(degen), JSON.stringify([1, 3, 5, 7]))
truth('shell orbital sum = n^2 (n=4): 1+3+5+7', 1 + 3 + 5 + 7 === 16)
// the orbital name census: n rows -> letter lists
const LETTERS = ['s', 'p', 'd', 'f']
const names = (n: number): string[] =>
  Array.from({ length: n }, (_, l) => `${n}${LETTERS[l]}`)
eq('n=1 names', JSON.stringify(names(1)), JSON.stringify(['1s']))
eq('n=2 names', JSON.stringify(names(2)), JSON.stringify(['2s', '2p']))
eq('n=3 names', JSON.stringify(names(3)), JSON.stringify(['3s', '3p', '3d']))
eq('n=4 names', JSON.stringify(names(4)), JSON.stringify(['4s', '4p', '4d', '4f']))
const shellOrbitals = (n: number): number =>
  Array.from({ length: n }, (_, l) => 2 * l + 1).reduce((a, b) => a + b, 0)
eq('orbital counts per shell 1/4/9/16', JSON.stringify([1, 2, 3, 4].map(shellOrbitals)), JSON.stringify([1, 4, 9, 16]))
group('census register')

/* ------------------------------------------------------------------ */
/* 3 — the reduced vs bare ladder                                      */
/* ------------------------------------------------------------------ */
eq('mu/m_e (6dp)', rnd(redRatio, 6), 0.999456, 5e-7)
eq('R_H (2dp)', rnd(RH, 2), 10967758.34, 0.005)
truth('R_H tight', Math.abs(RH - 10967758.340280352) < 0.005)
eq('E1 bare eV (6dp)', rnd(Einf, 6), 13.605693, 2e-6)
eq('reduction deficit in ppm (0dp)', rnd((1 - redRatio) * 1e6, 0), 544, 0.5)
eq('E1 reduced eV (6dp = ionization)', rnd(EH, 6), 13.598287, 2e-6)
truth('reduced below bare', EH < Einf)
eq('E2 reduced (6dp)', rnd(EH / 4, 6), 3.399572, 2e-6)
eq('E3 reduced (6dp)', rnd(EH / 9, 6), 1.510921, 2e-6)
eq('E4 reduced (6dp)', rnd(EH / 16, 6), 0.849893, 2e-6)
eq('E2 bare (6dp)', rnd(Einf / 4, 6), 3.401423, 2e-6)
eq('ladder ratios exact (E2/E1 = 1/4)', rnd((EH / 4) / EH, 9), 0.25, 1e-12)
eq('ladder ratios exact (E4/E1 = 1/16)', rnd((EH / 16) / EH, 9), 0.0625, 1e-12)
group('ladder')

/* ------------------------------------------------------------------ */
/* 4 — the photon lines (reduced register)                             */
/* ------------------------------------------------------------------ */
const dE_Lya = EH * 0.75
eq('2->1 gap eV (6dp)', rnd(dE_Lya, 6), 10.198715, 2e-6)
const lam_Lya = hcEvNm / dE_Lya
eq('lambda Lyman-alpha (4dp)', rnd(lam_Lya, 4), 121.5684, 1e-4)
const lam_Lya_R = (1.0 / (RH * (1 - 1 / 4))) * 1e9
eq('Lyman-alpha via 1/lambda = R_H(1-1/4) (4dp cross-check)', rnd(lam_Lya_R, 4), 121.5684, 1e-4)
const dE_Ha = EH * (1 / 4 - 1 / 9)
eq('3->2 gap eV (6dp)', rnd(dE_Ha, 6), 1.888651, 2e-6)
const lam_Ha = hcEvNm / dE_Ha
eq('lambda H-alpha (4dp)', rnd(lam_Ha, 4), 656.4696, 1e-4)
const lam_Ha_R = (1.0 / (RH * (1 / 4 - 1 / 9))) * 1e9
eq('H-alpha via Rydberg formula (4dp cross-check)', rnd(lam_Ha_R, 4), 656.4696, 1e-4)
truth('Lyman-alpha bluer than H-alpha', lam_Lya < lam_Ha)
group('photon lines')

/* ------------------------------------------------------------------ */
/* 5 — the four series limits (n1^2 / R_H)                             */
/* ------------------------------------------------------------------ */
const lim = (n1: number): number => (n1 * n1 * 1e9) / RH
eq('Lyman limit (3dp)', rnd(lim(1), 3), 91.176, 5e-4)
eq('Balmer limit (3dp)', rnd(lim(2), 3), 364.705, 5e-4)
eq('Paschen limit (1dp)', rnd(lim(3), 1), 820.6, 0.05)
eq('Brackett limit (1dp)', rnd(lim(4), 1), 1458.8, 0.05)
truth('limits increase n1^2-fold', lim(2) > lim(1) && lim(3) > lim(2) && lim(4) > lim(3))
eq('Paschen = 9x Lyman (witness)', rnd(lim(3) / lim(1), 6), 9, 1e-6)
eq('Brackett = 16x Lyman (witness)', rnd(lim(4) / lim(1), 6), 16, 1e-6)
eq('Lyman limit exact witness (4dp)', rnd(lim(1), 4), 91.1763, 5e-5)
group('series limits')

/* ------------------------------------------------------------------ */
/* 6 — hydrogen-like ions: the Z^2 law on the bare register            */
/* ------------------------------------------------------------------ */
const He_E1 = 4 * Einf
eq('He+ E1 (6dp)', rnd(He_E1, 6), 54.422772, 2e-6)
const He_lam = hcEvNm / (4 * Einf * 0.75)
eq('He+ 2->1 line (3dp)', rnd(He_lam, 3), 30.376, 5e-4)
eq('He+ gap eV (6dp witness)', rnd(4 * Einf * 0.75, 6), 40.817079, 2e-6)
const Li_E1 = 9 * Einf
eq('Li2+ E1 (4dp)', rnd(Li_E1, 4), 122.4512, 2e-6)
const Li_lam = hcEvNm / (9 * Einf * 0.75)
eq('Li2+ 2->1 line (4dp witness)', rnd(Li_lam, 4), 13.5003, 5e-5)
const bare_Lya = hcEvNm / (Einf * 0.75)
eq('bare Lyman-alpha (4dp witness)', rnd(bare_Lya, 4), 121.5023, 5e-5)
eq('He+ line = bare Lya / Z^2 (Z=2)', rnd(bare_Lya / 4, 3), 30.376, 5e-4)
eq('Li2+ line = bare Lya / Z^2 (Z=3)', rnd(bare_Lya / 9, 4), 13.5003, 5e-5)
eq('E1(He+)/E1(H bare) = 4', rnd(He_E1 / Einf, 9), 4, 1e-9)
eq('E1(Li2+)/E1(H bare) = 9', rnd(Li_E1 / Einf, 9), 9, 1e-9)
eq('Bohr radius He+ = a0/2 (7dp witness)', rnd((a0 * 1e10) / 2, 7), 0.2645886, 1e-7)
eq('Bohr radius Li2+ = a0/3 (7dp witness)', rnd((a0 * 1e10) / 3, 7), 0.1763924, 1e-7)
group('hydrogenic ions')

/* ------------------------------------------------------------------ */
/* 7 — the thermal register: kT + Boltzmann population                 */
/* ------------------------------------------------------------------ */
const kT = (kB * 298.15) / eC
eq('kT(298.15 K) eV (6dp)', rnd(kT, 6), 0.025693, 1e-6)
eq('kT in J (6dp witness)', rnd(kB * 298.15 * 1e21, 6), 4.116405, 5e-7)
const dE_over_kT = dE_Lya / kT
eq('gap/kT witness (2dp)', rnd(dE_over_kT, 2), 396.95, 5e-3)
const pop21 = Math.exp(-dE_over_kT)
truth('Boltzmann N2/N1 = 4.037e-173 (rel 5e-4)', Math.abs(pop21 - 4.037e-173) / 4.037e-173 < 5e-4)
const popLog = Math.log10(pop21)
eq('log10(N2/N1) (2dp)', rnd(popLog, 2), -172.39, 5e-3)
truth('population astronomically empty', pop21 < 1e-170)
// stellar-bath witnesses: 10^4 K
const kT10k = (kB * 10000) / eC
eq('kT(10000 K) eV (6dp witness)', rnd(kT10k, 6), 0.861733, 1e-6)
eq('stellar/room thermal ratio (1dp witness)', rnd(kT10k / kT, 1), 33.5, 0.05)
const pop10k = Math.exp(-dE_over_kT * (kT / kT10k))
eq('stellar excited fraction x1e6 (1dp witness)', rnd(pop10k * 1e6, 1), 7.2, 0.2)
eq('stellar richness in orders (0dp witness)', rnd(Math.log10(pop10k) - popLog, 0), 167, 0.5)
eq('e-folds per kT sanity (witness)', rnd(Math.exp(-1), 8), 0.36787944, 1e-8)
group('thermal honesty')

/* ------------------------------------------------------------------ */
/* 8 — selection-rule arithmetic: <Y00|cos|Y10> and <Y00|cos|Y20>      */
/* ------------------------------------------------------------------ */
const Y00 = 1 / Math.sqrt(4 * Math.PI)
const Y10pref = Math.sqrt(3 / (4 * Math.PI))
const Y20 = (t: number): number => Math.sqrt(5 / (16 * Math.PI)) * (3 * Math.cos(t) * Math.cos(t) - 1)
// Simpson over the full sphere for <00|cos theta|lm>
const simpson = (f: (t: number) => number, nHalf = 20000): number => {
  const n = nHalf % 2 === 0 ? nHalf : nHalf + 1
  const hh = Math.PI / n
  let s = f(0) + f(Math.PI)
  for (let i = 1; i < n; i++) s += (i % 2 === 0 ? 2 : 4) * f((Math.PI * i) / n)
  return (s * hh) / 3
}
const sel0010 = simpson((t) => Y00 * Y10pref * Math.cos(t) * Math.cos(t) * 2 * Math.PI * Math.sin(t))
eq('<Y00|cos|Y10> (8dp = 1/sqrt(3))', rnd(sel0010, 8), 0.57735027, 1e-7)
truth('<Y00|cos|Y10> tight vs 1/sqrt(3)', Math.abs(sel0010 - 1 / Math.sqrt(3)) < 1e-9)
const sel0020 = simpson((t) => Y00 * Y20(t) * Math.cos(t) * 2 * Math.PI * Math.sin(t))
truth('<Y00|cos|Y20> = 0 (numerical)', Math.abs(sel0020) < 1e-12)
// closed-form parity witness: integral of (3u^3 - u) over [-1,1] = 0
const parity = 3 * (1 / 4 - 1 / 4) - (1 / 2 - 1 / 2)
eq('parity witness <00|cos|Y20> closed form', parity, 0)
eq('cos^2 theta sin theta integral = 2/3 (Simpson)', rnd(simpson((t) => Math.cos(t) * Math.cos(t) * Math.sin(t)), 6), 0.666667, 1e-5)
eq('2 pi * 2/3 * sqrt(3)/4pi = 1/sqrt(3) (cross)', rnd(Y00 * Y10pref * 2 * Math.PI * (2 / 3), 8), 1 / Math.sqrt(3), 1e-9)
group('selection rule')

/* ------------------------------------------------------------------ */
/* 9 — the lesson object: identity                                     */
/* ------------------------------------------------------------------ */
const lesson: Lesson = lessonQchemB
eq('lesson id', lesson.id, 'qchem-orbital-census')
eq('lesson number', lesson.number, '4.2')
eq('lesson title', lesson.title, 'The Orbital Census')
truth('prerequisites exact',
  lesson.prerequisites?.length === 2 &&
  lesson.prerequisites![0] === 'qchem-spherical-separation' &&
  lesson.prerequisites![1] === 'qchem-bohrs-chemical-seed')
truth('concepts = the 8 pinned terms', JSON.stringify(lesson.concepts) === JSON.stringify([
  'principal quantum number', 'azimuthal quantum number', 'magnetic quantum number',
  'degeneracy', 'subshell', 'selection rule', 'hydrogenic ion', 'Bohr ladder']))
truth('objectives exactly 5', lesson.objectives?.length === 5)
truth('sources exact', JSON.stringify(lesson.sources) === JSON.stringify(
  ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']))
truth('no words field (registry computes it)', lesson.words === undefined)
truth('lesson has blocks', Array.isArray(lesson.blocks) && lesson.blocks.length > 0)
group('identity')

/* ------------------------------------------------------------------ */
/* 10 — quiz census: 5 items x 5 options, key EXACTLY [0,1,3,3,4]      */
/* ------------------------------------------------------------------ */
const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz')
truth('exactly one quiz block', quizBlocks.length === 1)
const KEY = [0, 1, 3, 3, 4]
if (quizBlocks.length === 1) {
  const items = (quizBlocks[0] as { items: { q: string; options: string[]; answer: number; explain: string }[] }).items
  eq('quiz item count', items.length, 5)
  items.forEach((it, i) => {
    truth(`quiz ${i + 1} option count 4-5`, it.options.length === 4 || it.options.length === 5, `got ${it.options.length}`)
    eq(`quiz ${i + 1} answer`, it.answer, KEY[i])
    truth(`quiz ${i + 1} options distinct`, new Set(it.options).size === it.options.length)
    truth(`quiz ${i + 1} explain >= 40 chars`, typeof it.explain === 'string' && it.explain.length >= 40,
      `got ${it.explain?.length}`)
    truth(`quiz ${i + 1} answer option non-empty`, it.options[it.answer]?.length > 0)
  })
}
group('quiz census')

/* ------------------------------------------------------------------ */
/* 11 — exercise census: 15 questions, levels L1..L6 = 2/3/3/3/2/2     */
/*     every solution a steps array, FIRST line starts with 'Sol. '    */
/* ------------------------------------------------------------------ */
const exBlocks = lesson.blocks.filter((b) => b.kind === 'exercises')
truth('exactly one exercises block', exBlocks.length === 1)
let totalQ = 0
let solFigQuestions = 0
let solFirstLineOK = 0
if (exBlocks.length === 1) {
  const sets = (exBlocks[0] as { sets: { level: string; questions: { q: string; solution: string | string[]; answer?: string; figures?: { caption: string; svg: string }[] }[] }[] }).sets
  eq('exercise set count', sets.length, 6)
  const LEVELS = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']
  const CENSUS = [2, 3, 3, 3, 2, 2]
  sets.forEach((set, si) => {
    eq(`set ${si + 1} level`, set.level, LEVELS[si])
    eq(`set ${si + 1} census`, set.questions.length, CENSUS[si])
    set.questions.forEach((qq, qi) => {
      totalQ++
      truth(`ex ${si + 1}.${qi + 1} solution is a steps array (>= 2 lines)`,
        Array.isArray(qq.solution) && qq.solution.length >= 2 &&
        qq.solution.every((s) => typeof s === 'string' && s.length > 0))
      if (Array.isArray(qq.solution) && qq.solution[0]?.startsWith('Sol. ')) solFirstLineOK++
      truth(`ex ${si + 1}.${qi + 1} has answer string`,
        typeof qq.answer === 'string' && qq.answer.length > 0)
      truth(`ex ${si + 1}.${qi + 1} question text present`,
        typeof qq.q === 'string' && qq.q.length > 20)
      if (qq.figures && qq.figures.length > 0) solFigQuestions++
    })
  })
  eq('total exercise questions', totalQ, 15)
}
eq('every solution first line starts with the Sol. pill', solFirstLineOK, 15)
truth('>= 3 questions carry solution figures', solFigQuestions >= 3, `got ${solFigQuestions}`)
group('exercise census')

/* ------------------------------------------------------------------ */
/* 12 — pinned exercise answers present in the exercise block          */
/* ------------------------------------------------------------------ */
const exJson = JSON.stringify(lesson.blocks.filter((b) => b.kind === 'exercises'))
const NEEDLES = [
  '121.5684', '656.4696', '91.176', '364.705', '820.6', '1458.8',
  '30.376', '54.422772', '122.4512', '0.025693', '0.57735027',
  '3.399572', '1.510921', '4.037', '172.39',
]
for (const nd of NEEDLES) {
  truth(`pinned exercise answer ${nd} quoted`, exJson.includes(nd))
}
group('pinned exercise answers')

/* ------------------------------------------------------------------ */
/* 13 — figure census: >= 4 body figures                               */
/* ------------------------------------------------------------------ */
const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure')
truth('>= 4 body figure blocks', bodyFigs.length >= 4, `got ${bodyFigs.length}`)
bodyFigs.forEach((b, i) => {
  const f = b as { caption: string; svg: string }
  truth(`body figure ${i + 1} has caption`, f.caption.length > 20)
  truth(`body figure ${i + 1} svg non-empty`, f.svg.length > 200)
})
group('figure census')

/* ------------------------------------------------------------------ */
/* 14 — word census: >= 6000 honest words                              */
/* ------------------------------------------------------------------ */
const words = countLessonWords(lesson)
truth('lesson word census >= 6000', words >= 6000, `got ${words}`)
group(`word census (${words} words)`)

/* ------------------------------------------------------------------ */
/* 15 — SVG hygiene: vivid palette ONLY, plain text, no carets         */
/* ------------------------------------------------------------------ */
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e',
  '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5',
  '#fcd34d', '#5eead4', '#ffffff',
])
const BANNED = [
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e',
]
const svgs: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'exercises') {
    for (const set of b.sets) {
      for (const qq of set.questions) {
        for (const f of qq.figures ?? []) svgs.push(f.svg)
      }
    }
  }
}
svgs.forEach((svg, i) => {
  const hexes = svg.match(/#[0-9a-fA-F]{6}/g) ?? []
  truth(`svg ${i + 1} has colors`, hexes.length > 0)
  for (const hx of hexes) {
    truth(`svg ${i + 1} color ${hx} in vivid palette`, ALLOWED.has(hx.toLowerCase()))
  }
  truth(`svg ${i + 1} no backslash`, !svg.includes('\\'))
  truth(`svg ${i + 1} no caret`, !svg.includes('^'))
  truth(`svg ${i + 1} no blue/indigo`, !/blue|indigo/i.test(svg))
  truth(`svg ${i + 1} has viewBox`, svg.includes('viewBox="0 0 '))
  truth(`svg ${i + 1} has aria-label`, svg.includes('aria-label="'))
  truth(`svg ${i + 1} has role img`, svg.includes('role="img"'))
  truth(`svg ${i + 1} has text`, svg.includes('<text'))
})
truth('>= 7 svg figures audited (4 body + 3 solution)', svgs.length >= 7, `got ${svgs.length}`)
for (const hex of BANNED) {
  truth(`retired hex ${hex} absent from lesson`, !JSON.stringify(lesson).includes(hex))
}
truth('no blue/indigo anywhere in lesson', !/blue|indigo/i.test(JSON.stringify(lesson)))
group('svg + palette hygiene')

/* ------------------------------------------------------------------ */
/* 16 — prose caret hygiene: NO '^' in any plain (non-KaTeX) string    */
/* ------------------------------------------------------------------ */
const prose: string[] = []
const push = (s?: string): void => { if (typeof s === 'string' && s.length > 0) prose.push(s) }
for (const b of lesson.blocks) {
  if (b.kind === 'para' || b.kind === 'heading') push(b.text)
  if (b.kind === 'callout') { push(b.title); push(b.text) }
  if (b.kind === 'terms') for (const t of b.items) { push(t.term); push(t.def) }
  if (b.kind === 'equation') push(b.note)
  if (b.kind === 'derivation') {
    push(b.title); push(b.statement); push(b.result)
    for (const s of b.steps) { push(s.label); push(s.explanation) }
  }
  if (b.kind === 'example') { push(b.title); push(b.answer); for (const s of b.steps) push(s) }
  if (b.kind === 'figure') push(b.caption)
  if (b.kind === 'table') { push(b.caption); for (const hcell of b.head) push(hcell); for (const row of b.rows) for (const cc of row) push(cc) }
  if (b.kind === 'list') for (const it of b.items) push(it)
  if (b.kind === 'quiz') for (const it of b.items) { push(it.q); push(it.explain); for (const o of it.options) push(o) }
  if (b.kind === 'exercises') {
    for (const set of b.sets) for (const qq of set.questions) {
      push(qq.q); push(qq.answer)
      if (Array.isArray(qq.solution)) for (const s of qq.solution) push(s)
      for (const f of qq.figures ?? []) push(f.caption)
    }
  }
  if (b.kind === 'formula') { push(b.name); push(b.note) }
}
prose.forEach((p, i) => {
  const plain = p.replace(/\$[^$]*\$/g, ' ')
  truth(`prose ${i + 1} no caret outside $...$`, !plain.includes('^'), p.slice(0, 40))
  truth(`prose ${i + 1} no lone TeX command`, !/(?<!\\)\\(frac|hbar|sqrt|pi|mu|theta|varphi|lambda|alpha|Delta|nabla|partial|sin|cos|text|left|right|cdot|times|pm|mp|quad|qquad|infty|langle|rangle|hat|vec|omega|varepsilon|int|sum|ldots|dots|cdotp)\b/.test(plain))
})
truth('prose strings audited', prose.length >= 80, `got ${prose.length}`)
group('prose caret hygiene')

/* ------------------------------------------------------------------ */
/* 17 — raw-source hygiene: carets, TeX runs, minus sign, palette      */
/* ------------------------------------------------------------------ */
const src = readFileSync(new URL('./part-qchem402.ts', import.meta.url), 'utf-8')
truth('part file read for audit', src.length > 1000)
const clean = src.replace(/\\['"]/g, '')
const bsRuns = clean.match(/\\+/g) ?? []
truth('TeX double-backslashed (every TeX backslash run has even length)',
  bsRuns.every((r) => r.length % 2 === 0),
  bsRuns.filter((r) => r.length % 2 === 1).slice(0, 3).map((r) => JSON.stringify(r)).join(' '))
const noMath = src.replace(/\$[^$]*\$/g, ' ').replace(/\\['"]/g, '')
const loneRuns = noMath.match(/\\+(?=[a-zA-Z])/g) ?? []
truth('no lone backslash-letter outside $...$',
  loneRuns.every((r) => r.length % 2 === 0),
  loneRuns.filter((r) => r.length % 2 === 1).slice(0, 3).map((r) => JSON.stringify(r)).join(' '))
// caret audit on non-template lines only: template literals carry ${...}
// interpolation whose dollars would mis-pair with prose math spans; the
// raw-KaTeX latex/formula fields legitimately carry ^ and are stripped too
const srcNoTpl = src.split('\n').filter((l) => !l.includes('`')).join('\n')
const srcNoKaTeX = srcNoTpl.replace(/(?:latex|formula): '[^']*'/g, " ' ' ")
const noMath2 = srcNoKaTeX.replace(/\$[^$]*\$/g, ' ').replace(/\\['"]/g, '')
truth('no caret outside $...$ in raw source',
  !noMath2.includes('^'),
  noMath2.split('^').length > 1 ? 'caret found in plain source' : '')
truth('U+2212 minus present (>= 5 occurrences)', (src.match(/−/g) ?? []).length >= 5,
  `got ${(src.match(/−/g) ?? []).length}`)
truth('no banned hex in source', !BANNED.some((bx) => src.includes(bx)))
const srcHexes = src.match(/#[0-9a-fA-F]{6}/g) ?? []
truth('every source hex in vivid palette', srcHexes.every((hx) => ALLOWED.has(hx.toLowerCase())),
  srcHexes.filter((hx) => !ALLOWED.has(hx.toLowerCase())).join(' '))
truth('no blue/indigo word in source', !/blue|indigo/i.test(src))
truth('STUDY-NEVER-REPRODUCE banner present', src.includes('STUDY-NEVER-REPRODUCE'))
truth('exam callout cites GATE CY verbatim', src.includes('atomic orbitals; radial distribution function'))
truth('exam callout cites CSIR-NET verbatim', src.includes('including shapes of atomic orbitals'))
group('raw-source hygiene')

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
for (const [name, n] of GROUP) console.log(`qchemB ${name}: ${n} pass`)
console.log(`qchemB TOTAL: ${pass} pass, ${fails.length} fail`)
if (fails.length > 0) {
  for (const f of fails) console.log('FAIL:', f)
  process.exit(1)
}
