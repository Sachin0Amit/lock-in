/**
 * v-qchem401.ts — the bun-runnable verify engine for EXAM-GAP LANE RUN 53,
 * seat A: lesson 4.1 'The Spherical Separation' (quantum-chemistry ch.4).
 *
 * Recomputes EVERY pinned number of the seat-A register from the NIST
 * CODATA-2018 spine: the reduced mass mu/m_e = 0.999456, R_H = 10967758.34
 * m^-1, the bare 13.605693 eV vs the corrected 13.598287 eV ionization
 * energy, E_2(H) = 3.399572 eV, the Bohr radii a0 = 0.5291772 A vs
 * a_red = 0.5294654 A, the positronium halving 6.802847 eV, the H-D
 * Balmer-alpha doublet 656.4696 / 656.2910 nm with the 1.786 A shift, the
 * muonic-atom register (185.840835, 2528.5 eV, 0.285 pm), the spherical
 * harmonics Y00 = 0.28209479 and the Phi norm 0.39894228, the |L| ladder
 * 1.414214 / 2.449490 / 3.464102 h-bar, the magic angles 45.00 / 135.00 /
 * 35.2644 / 65.9052 deg, the Y10 prefactor 0.48860251, the periodicity
 * witness for integer m, and the angular normalization integrals — then
 * audits the lesson object itself: identity, quiz 5x5 key [0,1,2,4,2],
 * exercise census 15 = 2/3/3/3/2/2 with every solution a steps array whose
 * first line starts with 'Sol. ', figure counts, solution figures, the
 * >= 6000 word census, the vivid-palette law, SVG text hygiene, prose
 * caret hygiene and TeX double-backslash hygiene (reads the raw source).
 *
 * LAW: ENGINE WINS OVER PROSE — every number quoted in part-qchem401.ts
 * must appear in one of the checks below.
 *
 * Run:  bun docs/research/qchem-ch04-wip/v-qchem401.ts
 * End:  qchemA TOTAL: N pass, M fail   (exit 1 on any fail)
 */
import { readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonQchemA } from './part-qchem401'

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
const mmu = 1.883531627e-28     // kg (muon)
const md = 3.3435837724e-27     // kg (deuteron)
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
const mud = (me * md) / (me + md)         // kg, electron-deuteron
const redD = mud / me                     // 0.999728
const mum = (mmu * mp) / (mmu + mp)       // kg, muon-proton
const muonRatio = mum / me                // 185.840835

/* ------------------------------------------------------------------ */
/* 1 — the constants register (k, hbar, hc, a0 all re-derived)         */
/* ------------------------------------------------------------------ */
eq('hc in eV nm', rnd(hcEvNm, 6), 1239.841984, 1e-5)
truth('hc tight', Math.abs(hcEvNm - 1239.841984) < 1e-5)
eq('hbar = h/2pi (9dp, tol 1e-8)', rnd(hbar * 1e34, 9), 1.054571817, 1e-8)
eq('hbar register 8dp', rnd(hbar * 1e34, 8), 1.05457182, 1e-9)
const kC = 1 / (4 * Math.PI * eps0)
eq('Coulomb k = 1/(4 pi eps0) x1e-9', rnd(kC / 1e9, 9), 8.987551792, 2e-6)
truth('kC register 8.9875517923e9 N m^2 C^-2', Math.abs(kC - 8.9875517923e9) < 2e3)
const a0d = (4 * Math.PI * eps0 * hbar * hbar) / (me * eC * eC)
eq('a0 derived from spine (m, rel 2e-9)', rnd(a0d, 21), rnd(a0, 21), 1e-19)
eq('a0 in pm (4dp)', rnd(a0 * 1e12, 4), 52.9177, 1e-4)
eq('a0 in A (7dp)', rnd(a0 * 1e10, 7), 0.5291772, 1e-7)
group('constants')

/* ------------------------------------------------------------------ */
/* 2 — the reduced-mass register                                       */
/* ------------------------------------------------------------------ */
eq('mu/m_e (6dp = red_ratio)', rnd(redRatio, 6), 0.999456, 5e-7)
eq('mu/m_e (8dp witness)', rnd(redRatio, 8), 0.99945568, 5e-9)
truth('red_ratio tight', Math.abs(redRatio - 0.9994556794247658) < 1e-12)
eq('R_H (2dp = register)', rnd(RH, 2), 10967758.34, 0.005)
truth('R_H tight', Math.abs(RH - 10967758.340280352) < 0.005)
eq('E_inf bare eV (6dp)', rnd(Einf, 6), 13.605693, 2e-6)
eq('E_H corrected eV (6dp = ionization)', rnd(EH, 6), 13.598287, 2e-6)
truth('E_H below bare E_inf', EH < Einf)
eq('E_2(H) eV (6dp)', rnd(EH / 4, 6), 3.399572, 2e-6)
eq('E_3(H) eV (6dp)', rnd(EH / 9, 6), 1.510921, 2e-6)
eq('a0 in A vs a_red in A (7dp)', rnd(a0 * 1e10 / redRatio, 7), 0.5294654, 1e-7)
eq('a_red tight witness', rnd(a0 * 1e10 / redRatio, 10), 0.5294654098, 1e-9)
eq('m_p/m_e (2dp)', rnd(mp / me, 2), 1836.15, 0.005)
group('reduced mass')

/* ------------------------------------------------------------------ */
/* 3 — exotic two-body atoms: positronium + muonic hydrogen            */
/* ------------------------------------------------------------------ */
eq('positronium E1 = E_inf/2 (6dp)', rnd(Einf / 2, 6), 6.802847, 2e-6)
eq('positronium a = 2 a0 (A, 7dp)', rnd(a0 * 1e10 * 2, 7), 1.0583544, 1e-7)
eq('muonic mu/m_e (6dp)', rnd(muonRatio, 6), 185.840835, 1e-5)
truth('muon ratio tight', Math.abs(muonRatio - 185.84083460965076) < 1e-6)
eq('muonic E1 (1dp = 2528.5)', rnd(Einf * muonRatio, 1), 2528.5, 0.05)
eq('muonic a (pm, 3dp = 0.285)', rnd((a0 / muonRatio) * 1e12, 3), 0.285, 5e-4)
eq('muonic a (A, 7dp)', rnd((a0 * 1e10) / muonRatio, 7), 0.0028475, 1e-8)
eq('muonic shrink factor (1dp)', rnd(muonRatio, 1), 185.8, 0.05)
group('exotic atoms')

/* ------------------------------------------------------------------ */
/* 4 — the H-D Balmer-alpha isotope shift                              */
/* ------------------------------------------------------------------ */
const lamH = (1.0 / (RH * (1 / 4 - 1 / 9))) * 1e9          // nm
const lamD = (1.0 / (Rinf * redD * (1 / 4 - 1 / 9))) * 1e9 // nm
const shiftA = (lamH - lamD) * 10.0                        // A
eq('lambda_Ha (4dp = 656.4696)', rnd(lamH, 4), 656.4696, 1e-4)
eq('lambda_Da (4dp = 656.2910)', rnd(lamD, 4), 656.2910, 1e-4)
eq('H-D shift (A, 3dp = 1.786)', rnd(shiftA, 3), 1.786, 5e-4)
eq('red_d (6dp)', rnd(redD, 6), 0.999728, 5e-7)
eq('E1(D) (6dp)', rnd(Einf * redD, 6), 13.601987, 2e-6)
eq('a(D) (A, 7dp)', rnd((a0 * 1e10) / redD, 7), 0.5293214, 1e-7)
const dEHa = EH * (1 / 4 - 1 / 9)
eq('Balmer-alpha gap eV (6dp)', rnd(dEHa, 6), 1.888651, 2e-6)
eq('lambda_Ha via hc/dE (4dp cross-check)', rnd(hcEvNm / dEHa, 4), 656.4696, 1e-4)
eq('shift is 1 part in 3676 of lambda', rnd(lamH / (lamH - lamD), 0), 3676, 1)
truth('D line bluer than H line', lamD < lamH)
group('isotope shift')

/* ------------------------------------------------------------------ */
/* 5 — the angular-momentum register + spherical harmonics             */
/* ------------------------------------------------------------------ */
eq('|L| for l=1 in hbar (6dp)', rnd(Math.sqrt(2), 6), 1.414214, 5e-7)
eq('|L| for l=2 in hbar (6dp)', rnd(Math.sqrt(6), 6), 2.44949, 5e-7)
eq('|L| for l=3 in hbar (6dp)', rnd(Math.sqrt(12), 6), 3.464102, 5e-7)
eq('Lz/|L| for l=1,m=1 (6dp)', rnd(1 / Math.sqrt(2), 6), 0.707107, 5e-7)
eq('magic angle l=1,m=1 (2dp = 45.00)', rnd((Math.acos(1 / Math.sqrt(2)) * 180) / Math.PI, 2), 45.0, 1e-6)
eq('mirror angle l=1,m=-1 (2dp = 135.00)', rnd((Math.acos(-1 / Math.sqrt(2)) * 180) / Math.PI, 2), 135.0, 1e-6)
eq('l=2,m=2 tilt (4dp = 35.2644)', rnd((Math.acos(2 / Math.sqrt(6)) * 180) / Math.PI, 4), 35.2644, 1e-4)
eq('l=2,m=1 tilt (4dp = 65.9052)', rnd((Math.acos(1 / Math.sqrt(6)) * 180) / Math.PI, 4), 65.9052, 1e-4)
eq('l=2,m=2 ratio (6dp)', rnd(2 / Math.sqrt(6), 6), 0.816497, 5e-7)
const Y00 = 1 / Math.sqrt(4 * Math.PI)
eq('Y00 (8dp)', rnd(Y00, 8), 0.28209479, 5e-9)
eq('4 pi Y00^2 = 1 (normalization)', 4 * Math.PI * Y00 * Y00, 1, 1e-12)
const phiNorm = 1 / Math.sqrt(2 * Math.PI)
eq('Phi eigenfunction norm (8dp)', rnd(phiNorm, 8), 0.39894228, 5e-9)
eq('2 pi norm^2 = 1 (Phi normalization)', 2 * Math.PI * phiNorm * phiNorm, 1, 1e-12)
const Y10pref = Math.sqrt(3 / (4 * Math.PI))
eq('Y10 prefactor (8dp)', rnd(Y10pref, 8), 0.48860251, 5e-9)
// numeric witness: integral of cos^2 theta sin theta over [0, pi] = 2/3
let sQ = 0
const NP = 20001
for (let i = 1; i < NP; i++) {
  const th = (Math.PI * i) / NP
  sQ += Math.cos(th) * Math.cos(th) * Math.sin(th)
}
sQ *= Math.PI / NP
eq('integral cos^2 sin = 2/3 (midpoint)', rnd(sQ, 4), 0.6667, 1e-3)
eq('Y10 norm = (3/4pi)(2pi)(2/3) = 1', Y10pref * Y10pref * 2 * Math.PI * (2 / 3), 1, 1e-9)
// the single-valuedness witness: exp(i 2 pi m) returns to 1 iff m is an integer
const ei = (m: number): number => Math.hypot(Math.cos(2 * Math.PI * m) - 1, Math.sin(2 * Math.PI * m))
eq('witness m = 3 returns to 1', rnd(ei(3), 12), 0, 1e-9)
eq('witness m = 0.5 misses 1 by 2', rnd(ei(0.5), 9), 2, 1e-9)
truth('m = 3 closed, m = 0.5 open', ei(3) < 1e-9 && ei(0.5) > 1)
eq('E2 bare (no correction) for contrast (6dp)', rnd(Einf / 4, 6), 3.401423, 2e-6)
eq('magic family 54.7356 (4dp)', rnd((Math.acos(1 / Math.sqrt(3)) * 180) / Math.PI, 4), 54.7356, 1e-4)
eq('muon/electron mass ratio (2dp)', rnd(mmu / me, 2), 206.77, 5e-3)
eq('reduction deficit in ppm (0dp)', rnd((1 - redRatio) * 1e6, 0), 544, 0.5)
eq('deuteron/proton mass ratio (3dp)', rnd(md / mp, 3), 1.999, 5e-4)
eq('l=3 top-rung tilt (2dp = 30.00)', rnd((Math.acos(3 / Math.sqrt(12)) * 180) / Math.PI, 2), 30.0, 1e-6)
eq('l=3 top-rung ratio (6dp)', rnd(3 / Math.sqrt(12), 6), 0.866025, 5e-7)
eq('bare-corrected gap eV (6dp)', rnd(Einf - EH, 6), 0.007406, 2e-6)
eq('2->1 gap eV (6dp)', rnd(EH * 0.75, 6), 10.198715, 2e-6)
eq('Bohr shortfall percent (1dp)', rnd((Math.sqrt(2) - 1) * 100, 1), 41.4, 0.05)
eq('l=2 mirror tilt (4dp)', rnd(180 - (Math.acos(2 / Math.sqrt(6)) * 180) / Math.PI, 4), 144.7356, 1e-4)
group('angular register')

/* ------------------------------------------------------------------ */
/* 6 — the lesson object: identity                                     */
/* ------------------------------------------------------------------ */
const lesson: Lesson = lessonQchemA
eq('lesson id', lesson.id, 'qchem-spherical-separation')
eq('lesson number', lesson.number, '4.1')
eq('lesson title', lesson.title, 'The Spherical Separation')
truth('prerequisites exact',
  lesson.prerequisites?.length === 2 &&
  lesson.prerequisites![0] === 'qchem-the-box-solved' &&
  lesson.prerequisites![1] === 'qchem-oscillator-and-rotor')
truth('concepts = the 8 pinned terms', JSON.stringify(lesson.concepts) === JSON.stringify([
  'spherical polar coordinates', 'separated wavefunction', 'reduced mass', 'radial equation',
  'angular equation', 'spherical harmonic', 'orbital angular momentum', 'magnetic quantum number']))
truth('objectives exactly 5', lesson.objectives?.length === 5)
truth('sources exact', JSON.stringify(lesson.sources) === JSON.stringify(
  ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']))
truth('no words field (registry computes it)', lesson.words === undefined)
truth('lesson has blocks', Array.isArray(lesson.blocks) && lesson.blocks.length > 0)
group('identity')

/* ------------------------------------------------------------------ */
/* 7 — quiz census: 5 items x 5 options, key EXACTLY [0,1,2,4,2]       */
/* ------------------------------------------------------------------ */
const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz')
truth('exactly one quiz block', quizBlocks.length === 1)
const KEY = [0, 1, 2, 4, 2]
if (quizBlocks.length === 1) {
  const items = (quizBlocks[0] as { items: { q: string; options: string[]; answer: number; explain: string }[] }).items
  eq('quiz item count', items.length, 5)
  items.forEach((it, i) => {
    eq(`quiz ${i + 1} option count`, it.options.length, 5)
    eq(`quiz ${i + 1} answer`, it.answer, KEY[i])
    truth(`quiz ${i + 1} options distinct`, new Set(it.options).size === 5)
    truth(`quiz ${i + 1} explain >= 40 chars`, typeof it.explain === 'string' && it.explain.length >= 40,
      `got ${it.explain?.length}`)
    truth(`quiz ${i + 1} answer option non-empty`, it.options[it.answer]?.length > 0)
  })
}
group('quiz census')

/* ------------------------------------------------------------------ */
/* 8 — exercise census: 15 questions, levels L1..L6 = 2/3/3/3/2/2      */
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
/* 9 — figure census: >= 4 body figures                                */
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
/* 10 — word census: >= 6000 honest words                              */
/* ------------------------------------------------------------------ */
const words = countLessonWords(lesson)
truth('lesson word census >= 6000', words >= 6000, `got ${words}`)
group(`word census (${words} words)`)

/* ------------------------------------------------------------------ */
/* 11 — SVG hygiene: vivid palette ONLY, plain text, no carets         */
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
  truth(`svg ${i + 1} has title text`, svg.includes('<text'))
})
truth('>= 7 svg figures audited (4 body + 3 solution)', svgs.length >= 7, `got ${svgs.length}`)
for (const hex of BANNED) {
  truth(`retired hex ${hex} absent from lesson`, !JSON.stringify(lesson).includes(hex))
}
truth('no blue/indigo anywhere in lesson', !/blue|indigo/i.test(JSON.stringify(lesson)))
group('svg + palette hygiene')

/* ------------------------------------------------------------------ */
/* 12 — prose caret hygiene: NO '^' in any plain (non-KaTeX) string    */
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
  truth(`prose ${i + 1} no lone TeX command`, !/(?<!\\)\\(frac|hbar|sqrt|pi|mu|theta|varphi|lambda|alpha|Delta|nabla|partial|sin|cos|text|left|right|cdot|times|pm|mp|quad|qquad|infty|langle|rangle|hat|vec|omega|varepsilon|int|sum)\b/.test(plain))
})
truth('prose strings audited', prose.length >= 80, `got ${prose.length}`)
group('prose caret hygiene')

/* ------------------------------------------------------------------ */
/* 13 — TeX hygiene: every backslash run in the source has even length */
/* ------------------------------------------------------------------ */
const src = readFileSync(new URL('./part-qchem401.ts', import.meta.url), 'utf-8')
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
truth('no banned hex in source', !BANNED.some((bx) => src.includes(bx)))
truth('STUDY-NEVER-REPRODUCE banner present', src.includes('STUDY-NEVER-REPRODUCE'))
group('TeX + source hygiene')

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
for (const [name, n] of GROUP) console.log(`qchemA ${name}: ${n} pass`)
console.log(`qchemA TOTAL: ${pass} pass, ${fails.length} fail`)
if (fails.length > 0) {
  for (const f of fails) console.log('FAIL:', f)
  process.exit(1)
}
