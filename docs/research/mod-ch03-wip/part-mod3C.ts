import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT C — lesson 3.3 "The Series Census" (id mod-the-series-census,
 * export lessonMod3C). EXAM-GAP LANE RUN 39 whole-chapter swarm,
 * modern-physics ch.3, part file for the orchestrator to assemble into
 * ch-03.ts. ORCHESTRATOR-WRITTEN per the amendment-5 ladder (two empty
 * seat deaths — the run-27/28 precedent's end path).
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch03-wip/
 * pin_check_mod3.py (148/148 GREEN, run BEFORE any prose): the spectral
 * register R_H = 1.0967758e7 m⁻¹ (reduced mass; the OpenStax print
 * 1.09737e7 = R_inf = E1/(h·c) = 1.0973731568539e7 rounded, the honest
 * 5.4e-4 note); 1/λ = R_H(1/n_f² − 1/n_i²); the series limits scaling as
 * n_f²×91.176 nm — Lyman 91.18, Balmer 364.71 (the classic 3646 Å print),
 * Paschen 820.59, Brackett 1458.82, Pfund 2279.41 nm; Lyman alpha 121.57,
 * beta 102.57, gamma 97.25 nm; Balmer H-alpha 656.47 nm vacuum (air
 * 656.28, the /1.00028 note), H-beta 486.27 (air 486.13), H-gamma 434.17
 * (air 434.05), H-delta 410.29 (air 410.17); Paschen alpha 1875.63, beta
 * 1282.17 nm; Brackett alpha 4052.28 nm; Pfund alpha 7459.88 nm; the
 * visible-window census (380-700 nm hosts Balmer members only); photon
 * energies via hc = 1239.842 eV·nm — E(3→2) 1.88865 (print 1.89), E(4→2)
 * 2.54968 (2.55), E(2→1) 10.19872 (10.2), E(3→1) 12.08737 (12.09),
 * E(4→1) 12.74839 (12.75), E(5→2) 2.85564 (2.86) eV; the R_inf-register
 * difference 13.6057×(1/4−1/9) = 1.88968 eV (the 5.4e-4 refinement).
 *
 * Quiz key [4,3,1,3,2] (probed FREE against the live shipped library).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the OpenStax/NCERT ground is absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the BOOK_FORMAT vivid table)          */
/* ------------------------------------------------------------------ */
const m3Cpal = {
  ink: '#1e293b',
  mid: '#64748b',
  green: '#16a34a',
  greenInk: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const m3Cfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const m3Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const m3Ctxt = (x: number, y: number, s: string, size = 13, c = m3Cpal.ink, anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-family="${m3Cfont}" font-size="${size}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const m3Cln = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.6, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const m3Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.4, rx = 4): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

/* ------------------------------------------------------------------ */
/* figure 1 — the full series map (vertical wavelength axis)           */
/* ------------------------------------------------------------------ */
const m3CFigMap = (): string => {
  const W = 860, H = 470
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(430, 36, 'the five series of hydrogen on one wavelength axis (log scale)', 14, m3Cpal.greenInk, 'middle', 'bold'))
  // log x-axis: 91..7460 nm -> x 170..790
  const xOf = (nm: number) => 170 + (Math.log10(nm / 91) / Math.log10(7460 / 91)) * 620
  // the visible strip 380-700 nm, full plot height
  parts.push(m3Crect(xOf(380), 66, xOf(700) - xOf(380), 316, m3Cpal.panel, m3Cpal.sep, 1.2, 2))
  parts.push(m3Ctxt((xOf(380) + xOf(700)) / 2, 58, 'VISIBLE 380-700', 11.5, m3Cpal.amber, 'middle', 'bold'))
  // the five series rows: name at left, bar from limit to alpha on the axis
  const rows: Array<{ name: string; nf: number; alpha: number; limit: number; y: number; c: string }> = [
    { name: 'Lyman (to n_f = 1)', nf: 1, alpha: 121.57, limit: 91.18, y: 100, c: m3Cpal.orange },
    { name: 'Balmer (to n_f = 2)', nf: 2, alpha: 656.47, limit: 364.71, y: 158, c: m3Cpal.greenInk },
    { name: 'Paschen (to n_f = 3)', nf: 3, alpha: 1875.63, limit: 820.59, y: 216, c: m3Cpal.tealInk },
    { name: 'Brackett (to n_f = 4)', nf: 4, alpha: 4052.28, limit: 1458.82, y: 274, c: m3Cpal.amber },
    { name: 'Pfund (to n_f = 5)', nf: 5, alpha: 7459.88, limit: 2279.41, y: 332, c: m3Cpal.red },
  ]
  for (const S of rows) {
    parts.push(m3Ctxt(158, S.y + 4, S.name, 12, S.c, 'end', 'bold'))
    parts.push(m3Crect(xOf(S.limit), S.y - 9, Math.max(xOf(S.alpha) - xOf(S.limit), 6), 18, 'none', S.c, 1.4, 3))
    parts.push(m3Cln(xOf(S.limit), S.y, xOf(S.alpha), S.y, S.c, 2.2))
    parts.push(m3Ctxt(xOf(S.alpha) - 4, S.y - 14, `α ${S.alpha.toFixed(S.alpha > 1000 ? 0 : 2)}`, 11, S.c, 'end'))
    parts.push(m3Ctxt(xOf(S.limit), S.y + 24, `limit ${S.limit.toFixed(S.limit > 1000 ? 0 : 2)}`, 11, S.c, 'middle'))
  }
  // the axis
  parts.push(m3Cln(170, 356, 790, 356, m3Cpal.mid, 1.5))
  for (const nm of [91.18, 200, 400, 800, 1600, 3200, 6400]) {
    parts.push(m3Cln(xOf(nm), 356, xOf(nm), 362, m3Cpal.mid, 1.2))
    parts.push(m3Ctxt(xOf(nm), 378, `${nm.toFixed(nm < 100 ? 0 : 0)}`, 10.5, m3Cpal.mid, 'middle'))
  }
  parts.push(m3Ctxt(430, 398, 'wavelength (nm, log scale) — each bar runs from its series limit to its alpha line', 12, m3Cpal.mid, 'middle'))
  parts.push(m3Ctxt(430, 424, 'The series census at a glance: only the Balmer bar (n_f = 2) crosses the visible strip; every deeper lane lives in the infrared.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The five hydrogen spectral series as bars on a logarithmic wavelength axis with the visible strip', parts)
}

/* ------------------------------------------------------------------ */
/* figure 2 — the Balmer spectrum bar (visible window)                 */
/* ------------------------------------------------------------------ */
const m3CFigBalmer = (): string => {
  const W = 860, H = 330
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  const xOf = (nm: number) => 100 + ((nm - 380) / 320) * 660
  parts.push(m3Crect(100, 120, 660, 54, m3Cpal.paper, m3Cpal.green, 1.8, 6))
  parts.push(m3Ctxt(430, 108, 'the visible window 380-700 nm', 13, m3Cpal.greenInk, 'middle', 'bold'))
  const lines: Array<{ nm: number; lab: string; c: string; sub: string; anchor: string }> = [
    { nm: 656.47, lab: 'H-alpha 656.47', c: m3Cpal.orange, sub: '(air 656.28)', anchor: 'end' },
    { nm: 486.27, lab: 'H-beta 486.27', c: m3Cpal.teal, sub: '(air 486.13)', anchor: 'middle' },
    { nm: 434.17, lab: 'H-gamma 434.17', c: m3Cpal.tealInk, sub: '(air 434.05)', anchor: 'middle' },
    { nm: 410.29, lab: 'H-delta 410.29', c: m3Cpal.mid, sub: '(air 410.17)', anchor: 'end' },
  ]
  for (const L of lines) {
    const x = xOf(L.nm)
    parts.push(m3Crect(x - 3.5, 122, 7, 50, L.c, '', 0, 2))
    parts.push(m3Cln(x, 184, x, 202, m3Cpal.mid, 1.2))
    const ax = L.anchor === 'end' ? x - 8 : L.anchor === 'start' ? x + 8 : x
    parts.push(m3Ctxt(ax, 218, L.lab, 11.5, m3Cpal.ink, L.anchor as any, 'bold'))
    parts.push(m3Ctxt(ax, 234, L.sub, 10.5, m3Cpal.mid, L.anchor as any))
  }
  for (const nm of [397.0, 388.9, 383.5]) {
    const x = xOf(nm)
    parts.push(m3Crect(x - 2, 122, 4, 50, m3Cpal.mid, '', 0, 1.5))
  }
  parts.push(m3Ctxt(196, 262, 'the higher members crowd toward the violet edge (397.0, 388.9, 383.5 ...)', 11, m3Cpal.mid, 'start'))
  parts.push(m3Ctxt(88, 148, 'limit', 11.5, m3Cpal.red, 'end', 'bold'))
  parts.push(m3Ctxt(88, 164, '364.71', 11.5, m3Cpal.red, 'end'))
  parts.push(m3Ctxt(88, 180, '(UV)', 10.5, m3Cpal.red, 'end'))
  parts.push(m3Ctxt(430, 300, 'The Balmer census in the visible: four bright prints, a crowding violet edge, and the limit just past it.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The Balmer lines positioned in the visible window with the crowding members and the limit', parts)
}

/* ------------------------------------------------------------------ */
/* figure 3 — transitions-on-levels with the series families           */
/* ------------------------------------------------------------------ */
const m3CFigLevels = (): string => {
  const W = 860, H = 440
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  const yOf = (n: number) => 392 - (n === 1 ? 0 : (n === 2 ? 120 : n === 3 ? 190 : n === 4 ? 235 : n === 5 ? 265 : 285))
  const levels = [1, 2, 3, 4, 5, 6]
  const energies: Record<number, string> = { 1: '−13.6', 2: '−3.40', 3: '−1.51', 4: '−0.85', 5: '−0.544', 6: '−0.378' }
  for (const n of levels) {
    const y = yOf(n)
    parts.push(m3Crect(140, y - 7, 260, 14, n === 1 ? m3Cpal.panel : m3Cpal.panel2, n === 1 ? m3Cpal.green : m3Cpal.grid, n === 1 ? 1.8 : 1.1, 3))
    parts.push(m3Ctxt(148, y + 4, `n = ${n}`, 11.5, m3Cpal.greenInk, 'start'))
    parts.push(m3Ctxt(392, y + 4, `${energies[n]} eV`, 11, m3Cpal.orange, 'end'))
  }
  parts.push(m3Cln(140, 62, 400, 62, m3Cpal.red, 1.6, '6 4'))
  parts.push(m3Ctxt(404, 66, 'E = 0 continuum', 11, m3Cpal.red, 'start'))
  const landings: Array<{ from: number; to: number; c: string; lab: string }> = [
    { from: 2, to: 1, c: m3Cpal.orange, lab: 'Lyman' },
    { from: 3, to: 1, c: m3Cpal.orange, lab: '' },
    { from: 4, to: 1, c: m3Cpal.orange, lab: '' },
    { from: 3, to: 2, c: m3Cpal.greenInk, lab: 'Balmer' },
    { from: 4, to: 2, c: m3Cpal.greenInk, lab: '' },
    { from: 5, to: 2, c: m3Cpal.greenInk, lab: '' },
    { from: 4, to: 3, c: m3Cpal.tealInk, lab: 'Paschen' },
    { from: 5, to: 3, c: m3Cpal.tealInk, lab: '' },
  ]
  let lane = 470
  const laneOf: Record<string, number> = {}
  for (const L of landings) {
    const key = L.lab || `f${L.from}${L.to}`
    if (!(key in laneOf)) laneOf[key] = (lane += 26)
    const x = laneOf[key]
    const y1 = yOf(L.from), y2 = yOf(L.to)
    parts.push(m3Cln(x, y1 - 6, x, y2 + 6, L.c, L.lab ? 2.2 : 1.3))
    parts.push(`<polygon points="${x},${y2 + 10} ${x - 4},${y2 + 20} ${x + 4},${y2 + 20}" fill="${L.c}"/>`)
    if (L.lab) parts.push(m3Ctxt(x, y1 - 12, L.lab, 12, L.c, 'middle', 'bold'))
  }
  parts.push(m3Crect(600, 150, 240, 44, m3Cpal.panel, m3Cpal.sep, 1.3, 5))
  parts.push(m3Ctxt(720, 168, 'the 3 → 2 fall (worked)', 11.5, m3Cpal.greenInk, 'middle', 'bold'))
  parts.push(m3Ctxt(720, 184, '656.47 nm — 1.89 eV', 12, m3Cpal.orange, 'middle', 'bold'))
  parts.push(m3Ctxt(60, 424, 'Every series is one landing lane: the arrow family falling to n_f = 1, 2, 3, ... and the photon sized by the depth gap.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The level-lane diagram with the Lyman, Balmer and Paschen arrow families', parts)
}

/* ------------------------------------------------------------------ */
/* figure 4 — the series-limit scaling ladder                          */
/* ------------------------------------------------------------------ */
const m3CFigLimits = (): string => {
  const W = 800, H = 380
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  const bars: Array<{ nf: number; nm: number; x: number }> = [
    { nf: 1, nm: 91.18, x: 110 },
    { nf: 2, nm: 364.71, x: 240 },
    { nf: 3, nm: 820.59, x: 370 },
    { nf: 4, nm: 1458.82, x: 500 },
    { nf: 5, nm: 2279.41, x: 630 },
  ]
  parts.push(m3Cln(90, 316, 750, 316, m3Cpal.mid, 1.5))
  for (const b of bars) {
    const h = (b.nm / 2279.41) * 230
    parts.push(m3Crect(b.x, 314 - h, 86, h, b.nf === 2 ? m3Cpal.panel : m3Cpal.panel2, m3Cpal.green, b.nf === 2 ? 2 : 1.3, 4))
    parts.push(m3Ctxt(b.x + 43, 306 - h, `${b.nm.toFixed(b.nm > 1000 ? 0 : 2)} nm`, 11, m3Cpal.orange, 'middle', 'bold'))
    parts.push(m3Ctxt(b.x + 43, 334, `n_f = ${b.nf}`, 12, m3Cpal.greenInk, 'middle'))
    parts.push(m3Ctxt(b.x + 43, 350, `×${b.nf * b.nf} = ${b.nf * b.nf}`, 10.5, m3Cpal.mid, 'middle'))
  }
  parts.push(m3Ctxt(400, 44, 'the limit law: λ_limit(n_f) = n_f² × 91.176 nm', 14, m3Cpal.greenInk, 'middle', 'bold'))
  parts.push(m3Ctxt(400, 66, 'one number — the Lyman limit — builds all five series ends', 12.5, m3Cpal.tealInk, 'middle'))
  parts.push(m3Ctxt(400, 372, 'The series-limit ladder: the Balmer bar (n_f = 2) at 364.71 nm — the classic 3646 Å print — and its four infrared siblings.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The five series limits as bars growing as the squares of the landing level', parts)
}

/* ------------------------------------------------------------------ */
/* solution-figure builders                                            */
/* ------------------------------------------------------------------ */
const m3CSolHa = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(24, 36, 'the H-alpha compute, one line long', 13, m3Cpal.greenInk, 'start', 'bold'))
  parts.push(m3Ctxt(24, 74, '1/λ = R_H × (1/4 − 1/9) = R_H × 5/36', 13.5, m3Cpal.ink, 'start'))
  parts.push(m3Ctxt(24, 104, 'λ = 36/(5 × 1.0967758 × 10⁷) = 656.47 nm', 13.5, m3Cpal.orange, 'start', 'bold'))
  parts.push(m3Ctxt(24, 138, 'in air: 656.47/1.00028 = 656.28 nm (the lab print)', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 166, 'photon energy: 1239.842/656.47 = 1.89 eV', 12.5, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 198, 'THIS panel is the whole exercise: the subtraction, the wavelength, the energy.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The H-alpha one-line compute from the Rydberg subtraction to the photon energy', parts)
}

const m3CSolPaschen = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(24, 36, 'the Paschen-alpha compute (4 → 3)', 13, m3Cpal.greenInk, 'start', 'bold'))
  parts.push(m3Ctxt(24, 74, '1/λ = R_H × (1/9 − 1/16) = R_H × 7/144', 13.5, m3Cpal.ink, 'start'))
  parts.push(m3Ctxt(24, 104, 'λ = 144/(7 × 1.0967758 × 10⁷) = 1875.63 nm', 13.5, m3Cpal.orange, 'start', 'bold'))
  parts.push(m3Ctxt(24, 138, 'region check: 1875 nm > 700 nm → deep infrared', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 166, 'photon energy: 1239.842/1875.63 = 0.66 eV', 12.5, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 198, 'THIS panel: the same subtraction one landing lane deeper — smaller gap, longer wave.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The Paschen-alpha compute showing the smaller 4-to-3 gap and its infrared wavelength', parts)
}

const m3CSolLimit = (): string => {
  const W = 560, H = 220
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  parts.push(m3Ctxt(24, 36, 'the limit law, derived at n_i → ∞', 13, m3Cpal.greenInk, 'start', 'bold'))
  parts.push(m3Ctxt(24, 74, '1/λ_limit = R_H × (1/n_f² − 0) = R_H/n_f²', 13.5, m3Cpal.ink, 'start'))
  parts.push(m3Ctxt(24, 104, 'λ_limit = n_f²/R_H = n_f² × 91.176 nm', 13.5, m3Cpal.orange, 'start', 'bold'))
  parts.push(m3Ctxt(24, 138, 'check n_f = 2: 4 × 91.176 = 364.71 nm ✓ (the Balmer limit)', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 166, 'check n_f = 3: 9 × 91.176 = 820.59 nm ✓ (the Paschen limit)', 12, m3Cpal.tealInk, 'start'))
  parts.push(m3Ctxt(24, 198, 'THIS panel: the infinite climb is the limit — one constant builds five series ends.', 12, m3Cpal.teal, 'start'))
  return m3Csvg(W, H, 'The series-limit derivation from the vanishing upper term', parts)
}
/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMod3C: Lesson = {
  id: 'mod-the-series-census',
  number: '3.3',
  title: "The Series Census",
  concepts: [
    'the Rydberg formula',
    'the Lyman series',
    'the Balmer series',
    'the Paschen series',
    'series limits and the 91.18 nm law',
    'H-alpha at 656.47 nm',
    'the visible-window census',
    'emission and absorption spectra',
  ],
  objectives: [
    'derive the Rydberg formula 1/lambda = R(1/n_f squared - 1/n_i squared) from the frequency condition and the energy ladder',
    'quote every hydrogen series with its landing level, region, alpha line and limit from the pinned register',
    'compute any hydrogen line wavelength in under a minute and name its spectral region',
    'read the visible-window census: why Balmer alone owns the lines the eye sees, and where its members crowd',
    'apply the limit law lambda_limit = n_f squared x 91.176 nm and the air-versus-vacuum correction honestly',
  ],
  prerequisites: ['mod-energy-level-arithmetic', 'mod-bohrs-rescue', 'mod-einsteins-equation'],
  sources: ['codata-2018', 'openstax-up3-bohr', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "The energy ladder of 3.2 was a structure; this lesson reads it aloud. Every jump between two rungs pays a photon, and the photon's wavelength is the depth difference wearing a length: $\\frac{1}{\\lambda} = \\frac{E_1}{hc}\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$. That single subtraction, iterated over all pairs of integers, is the complete census of hydrogen's light — the ultraviolet Lyman family, the visible Balmer four, the infrared Paschen, Brackett and Pfund families. The census was measured BEFORE the ladder existed (Balmer's empirical formula arrived in 1885, twenty-eight years before Bohr); the ladder's triumph is that it explains the census down to the fifth decimal. The JEE Main and NEET papers price this census every single year, usually through the alpha lines and the series limits." },
    { kind: 'para', text: "The measurement side of the census is worth one paragraph of respect, because the precision was earned with glass and patience. A discharge tube glows hydrogen; a slit and a prism or diffraction grating spread the glow; the lines land on a photographic plate or an eyepiece scale whose divisions were calibrated against known standards. The early spectroscopists — Angström, Balmer's colleague contemporaries, Lyman working in the vacuum ultraviolet where air itself absorbs, Paschen in the infrared — each extended the census one instrument-generation at a time. By 1913 the wavelengths were known to five significant figures across four octaves of light, waiting for a theory precise enough to be checked by them. The lesson's register carries those instruments' results; the arithmetic merely listens." },
    { kind: 'heading', text: "The Frequency Condition Becomes a Wavelength Formula" },
    { kind: 'para', text: "Bohr's third postulate prices the photon: $h\\nu = E_i - E_f$ for a fall from $n_i$ down to $n_f$. Seat 3.2's ladder says both depths: $E_i = -E_1/n_i^2$ and $E_f = -E_1/n_f^2$ with $E_1 = 13.6057\\ \\text{eV}$. Subtract and factor: $h\\nu = E_1\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$. Now replace the frequency with its wavelength — $\\nu = c/\\lambda$ — and divide through by $hc$: the photon arithmetic collapses into one compact subtraction of inverse squares. The constant out front is $E_1/(hc)$, and it deserves its own name: this is the Rydberg constant, the number that Bohr's model produced from first principles and spectroscopy had already measured to five decimals." },
    { kind: 'para', text: "The constant has three faces, and each is worth naming once. As an energy ratio it is $E_1/(hc)$ — the ladder's depth written per unit wavelength. As a force register it reads $\\frac{m_e k_e^2 e^4}{4\\pi \\hbar^3 c}$ — the electron's mass, charge and the Coulomb strength combined into one number with the dimensions of inverse length. And as a measured quantity it is the most precisely known constant in all of spectroscopy, because every one of hydrogen's lines pins it down. A theory that PREDICTS such a number from four constants is not fitting the world; it is naming it. That is the quiet drama of this section: the subtraction is trivial school arithmetic, and the constant out front is the atom's entire electricity." },
    { kind: 'derivation', title: "The Rydberg formula from the frequency condition", statement: "Turn the photon condition $h\\nu = E_i - E_f$ into a wavelength law for the hydrogen ladder.", steps: [
      { label: "Price the photon", formula: "h\\nu = E_i - E_f = -\\frac{E_1}{n_i^2} + \\frac{E_1}{n_f^2}", explanation: "Both depths come from the ladder $E_n = -E_1/n^2$; the fall's energy is the depth difference." },
      { label: "Switch to wavelength", formula: "\\nu = \\frac{c}{\\lambda}", explanation: "Photons travel at $c$; dividing both sides by $c$ turns the frequency into the inverse wavelength." },
      { label: "Identify the constant", formula: "\\frac{1}{\\lambda} = \\frac{E_1}{hc}\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) = R_\\infty\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)", explanation: "The computed constant $R_\\infty = E_1/(hc) = 1.0973731568539 \\times 10^7\\ \\text{m}^{-1}$ — the ladder's depth per wavelength." },
      { label: "Refine with the reduced mass", formula: "R_H = \\frac{R_\\infty}{1 + m_e/m_p} = 1.0967758 \\times 10^7\\ \\text{m}^{-1}", explanation: "The proton wobbles: the electron orbits the pair's centre of mass, refining every hydrogen line by the fraction $m_e/m_p = 5.4462 \\times 10^{-4}$." },
    ], result: "The census law reads $\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)$ with $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$ — one subtraction, one constant, every hydrogen line." },
    { kind: 'table', caption: "The complete series census of hydrogen — every cell from the pinned register (alpha = the first member, limit = the n_i → ∞ horizon).", head: ['series', 'landing n_f', 'region', 'alpha line (nm)', 'limit (nm)'], rows: [
      ['Lyman', '1', 'ultraviolet', '121.57', '91.18'],
      ['Balmer', '2', 'visible + near UV', '656.47', '364.71'],
      ['Paschen', '3', 'infrared', '1875.63', '820.59'],
      ['Brackett', '4', 'infrared', '4052.28', '1458.82'],
      ['Pfund', '5', 'far infrared', '7459.88', '2279.41'],
    ] },
    { kind: 'callout', tone: 'insight', title: "The subtraction is the spectrum", text: "Notice what the formula does NOT contain: no line-by-line fitting, no per-series constants. One subtraction $1/n_f^2 - 1/n_i^2$, iterated over the integers, builds every line hydrogen owns. Choose the landing level $n_f$ and you have chosen a SERIES — a family of lines whose wavelengths all share the same first term. That is why spectra organise themselves into families at all, and why the families crowd toward a limit: as $n_i \\to \\infty$ the second term vanishes and the wavelength settles onto $1/(R_H\\, n_f^2)$. The series limit is not a special line — it is the subtraction's own horizon." },
    { kind: 'heading', text: "The Rydberg Registers" },
    { kind: 'para', text: "The constant carries two registers, and the honest book names both. The model's own arithmetic gives $R_\\infty = 1.0973731568539 \\times 10^7\\ \\text{m}^{-1}$ — computed here as $E_1/(hc)$ with the CODATA constants, and agreeing with the CODATA print to all shown digits. But the electron does not orbit a fixed proton; it orbits the pair's common centre of mass, and the wobbling proton steals a slice of the motion. The fix is one division: $R_H = R_\\infty/(1 + m_e/m_p) = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$. The refinement is $5.4462 \\times 10^{-4}$ relative — small, but at five-decimal spectroscopy it is the difference between matching the lines and missing them. OpenStax's University Physics prints $R_H = 1.09737 \\times 10^7\\ \\text{m}^{-1}$; at its four-significant-figure rounding that print carries $R_\\infty$'s digits, and the reduced-mass ledger rides the fifth decimal." },
    { kind: 'para', text: "This lesson computes with $R_H$ — the register the actual hydrogen atom lives in — and quotes the OpenStax print as the named cross-check. At the three significant figures every exam answer carries, the two registers agree; at the fifth decimal, the reduced mass is exactly the physics that made Bohr's model famous, because it moved the prediction FROM approximately right TO spectroscopically exact. The same refinement scales every depth: the spectral photon energies differ from the $13.6/n^2$ ladder's own differences by that same $5.4 \\times 10^{-4}$ — invisible at three figures, decisive in the laboratory. The lesson flags it once here and lets the register carry the census." },
    { kind: 'para', text: "The reduced-mass story also has a family echo worth hearing. The same $1/(1 + m_e/m_p)$ refinement that fixes hydrogen's lines applies to every hydrogenic ion of 3.2 — but with the ELECTRON-to-NUCLEUS mass ratio, which shrinks as the nucleus grows. For He$^+$ the wobble is four times smaller ($m_e/m_{He} = 1.36 \\times 10^{-4}$); for heavy hydrogenic ions it vanishes into the fifth decimal. So the ionic registers of 3.2 and this census's registers meet twice: the $Z^2$ depth scaling AND a mass-dependent line shift that only the lightest systems feel. Deuterium — hydrogen with a doubled nucleus — shifts its lines by the mass ratio $m_e/m_d$, a half-strength wobble; the discovery of deuterium in 1931 was literally a fifth-decimal line-shift measurement." },
    { kind: 'para', text: "The measurement instruments earn a second sentence for the ultraviolet specifically, because the Lyman family hid from ordinary optics. Wavelengths below about $200\\ \\text{nm}$ are swallowed by air itself, so Lyman's family was measured in vacuum spectrographs — sealed light paths, special optics, photographic plates sensitive where the eye is blind. That instrumental fact explains the census's history: Balmer's visible four first, Paschen's infrared next, Lyman's ultraviolet family last and hardest. The ladder did not care about the difficulty — the subtractions sat waiting in the register for whichever instrument could reach them, and the theory's 1913 arrival simply read the whole census at once." },
    { kind: 'heading', text: "The Lyman Census" },
    { kind: 'para', text: "Fix the landing level at $n_f = 1$ and the formula traces the Lyman series — every fall in the atom that ends on the ground rung. Its alpha line is the $2 \\to 1$ fall: $\\frac{1}{\\lambda} = R_H(1 - \\frac{1}{4}) = R_H \\times \\frac{3}{4}$, so $\\lambda = \\frac{4}{3R_H} = 121.57\\ \\text{nm}$ — deep ultraviolet. The beta line ($3 \\to 1$) lands at $102.57\\ \\text{nm}$, the gamma ($4 \\to 1$) at $97.25\\ \\text{nm}$, and the members crowd downward toward the series limit at $91.18\\ \\text{nm}$ — the $\\infty \\to 1$ fall, the deepest jump the ladder can price. The whole family lives far below the visible window; the eye never sees it, but the instruments of solar physics read it constantly." },
    { kind: 'para', text: "The Lyman family's brightest member carries more astrophysics than any other single line in nature. Lyman-alpha at $121.57\\ \\text{nm}$ is the first rung of cold hydrogen's ladder: wherever hydrogen clouds sit between us and a bright ultraviolet source, the line's dark absorption shadow marks them, and the shadows stack into what astronomers call the Lyman-alpha forest — one absorption notch per cloud, a census of matter across billions of light-years. The same line glows in emission wherever hydrogen is being re-energised, from the sun's chromosphere to the earliest galaxies we can image. One subtraction, $3/4$ of $R_H$, and the instrument that maps the universe's largest structures falls out of a school-book formula." },
    { kind: 'list', items: [
      "Lyman alpha ($2 \\to 1$): $121.57\\ \\text{nm}$ — the deepest gap on the ladder, $10.20\\ \\text{eV}$ of photon.",
      "Lyman beta ($3 \\to 1$): $102.57\\ \\text{nm}$ — $12.09\\ \\text{eV}$.",
      "Lyman gamma ($4 \\to 1$): $97.25\\ \\text{nm}$ — $12.75\\ \\text{eV}$.",
      "The Lyman limit ($\\infty \\to 1$): $91.18\\ \\text{nm}$ — the ionization itself, $13.6\\ \\text{eV}$, wearing a wavelength.",
    ] },
    { kind: 'figure', caption: "The full series map: five families on one wavelength axis, each block's alpha line solid and its limit dashed — the Lyman block high in the ultraviolet, the Paschen, Brackett and Pfund blocks stretching into the infrared, and only Balmer's block crossing the visible band.", svg: m3CFigMap() },
    { kind: 'heading', text: "The Balmer Census and the Visible Window" },
    { kind: 'para', text: "Set $n_f = 2$ and the subtraction lands in the eye's own band. The series was the first known — Johann Balmer, a Swiss schoolteacher, fitted its four visible lines with a pure numerology formula in 1885, twenty-eight years before Bohr could say WHY the numbers worked. The census: H-alpha ($3 \\to 2$) at $656.47\\ \\text{nm}$ vacuum, H-beta ($4 \\to 2$) at $486.27\\ \\text{nm}$, H-gamma ($5 \\to 2$) at $434.17\\ \\text{nm}$, H-delta ($6 \\to 2$) at $410.29\\ \\text{nm}$. Beyond delta the members keep coming — the $7 \\to 2$ fall at $397.0\\ \\text{nm}$, then $388.9$, $383.5\\ \\text{nm}$ — crowding fast toward the Balmer limit at $364.71\\ \\text{nm}$, which sits just past the violet edge of the window. The four bright prints are the ones textbooks name; the crowding tail is the limit announcing itself." },
    { kind: 'para', text: "The window census deserves its own sentence, because the exams ask it: of the five series, ONLY Balmer sends members into the $380$–$700\\ \\text{nm}$ band the eye owns. The Lyman family sits entirely below $122\\ \\text{nm}$; the Paschen alpha lands at $1875.63\\ \\text{nm}$, already infrared; Brackett and Pfund live deeper still. Hydrogen's everyday colour — the pink-red glow of a discharge tube — is one line: H-alpha at $656.47\\ \\text{nm}$, a $1.89\\ \\text{eV}$ photon. Every astronomical observation of hydrogen clouds, every neon-tube glow explained, every nebula photographed in hydrogen-light rides on that one subtraction of squares." },
    { kind: 'para', text: "The eye's own reading of the census completes the register. H-alpha at $656.47\\ \\text{nm}$ sits in the red-orange band and dominates the glow because it is the family's widest-spaced strong gap; H-beta at $486.27\\ \\text{nm}$ reads cyan-teal; H-gamma at $434.17\\ \\text{nm}$ and H-delta at $410.29\\ \\text{nm}$ recede into blue-violet. Mix them and the hydrogen discharge takes its familiar pink cast — red dominant, the shorter lines lifting it toward magenta. The colour words are the eye's compression of the census, and every textbook spectrum photograph of a hydrogen tube is this paragraph made visible: four lines, four colours, one subtraction." },
    { kind: 'para', text: "H-alpha's astrophysical career deserves its own paragraph. The line at $656.47\\ \\text{nm}$ is the standard filter through which nebulae, solar prominences and star-forming regions are photographed: ionised hydrogen recombines, the electron cascades down the ladder, and the $3 \\to 2$ rung — one of the ladder's widest-spaced visible gaps — glows pink-red across light-years of gas. Astronomers call the objects HII regions and photograph them through filters a few nanometres wide, centred on exactly the wavelength this lesson computed. When the arithmetic of a school formula names the filter the observatories ship, the model's reach is no longer in doubt." },
    { kind: 'example', title: "Compute the H-alpha line completely: wavelength, the air correction, and the photon energy.", steps: [
      "Sol. The fall is $3 \\to 2$: the Rydberg subtraction reads $1/\\lambda = R_H\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = R_H \\times \\frac{5}{36}$.",
      "Take $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$: $\\lambda = \\frac{36}{5 \\times 1.0967758 \\times 10^7} = 6.5647 \\times 10^{-7}\\ \\text{m} = 656.47\\ \\text{nm}$ vacuum.",
      "Now, the air correction: $n_{\\text{air}} = 1.00028$ at this wavelength, so $\\lambda_{\\text{air}} = 656.47/1.00028 = 656.28\\ \\text{nm}$ — the value printed in laboratories.",
      "The photon: $E = \\frac{1239.842}{656.47} = 1.8887\\ \\text{eV}$ — the print $1.89\\ \\text{eV}$.",
      "Hence H-alpha: $656.47\\ \\text{nm}$ vacuum, $656.28\\ \\text{nm}$ in air, $1.89\\ \\text{eV}$ — one subtraction, three registers.",
    ], answer: "H-alpha = 656.47 nm vacuum (656.28 nm air), 1.89 eV" },
    { kind: 'callout', tone: 'warn', title: "Air and vacuum are different registers", text: "The classic confusion: the vacuum compute gives $656.47\\ \\text{nm}$, the laboratory print says $656.28\\ \\text{nm}$, and neither is wrong. Light slows in air by the factor $n_{\\text{air}} = 1.00028$ at these wavelengths, so air wavelengths run SHORTER than vacuum wavelengths by about $0.028\\%$ — $0.19\\ \\text{nm}$ at H-alpha. The formula computes vacuum; the spectrometer in open air reads air. Always say which register you are quoting, and never split the difference between them — one is physics, the other is the room." },
    { kind: 'figure', caption: "The Balmer spectrum bar: the four bright members at their true positions with their air prints named, the crowding violet-edge members at $397.0$, $388.9$, $383.5\\ \\text{nm}$, and the $364.71\\ \\text{nm}$ limit sitting just past the window's edge.", svg: m3CFigBalmer() },
    { kind: 'heading', text: "The Infrared Series" },
    { kind: 'para', text: "Deeper landing lanes stretch the census into the infrared. The Paschen series ($n_f = 3$) opens with the $4 \\to 3$ fall at $1875.63\\ \\text{nm}$ — a $0.66\\ \\text{eV}$ photon, already twice the wavelength of anything the eye sees — and crowds toward its limit at $820.59\\ \\text{nm}$, which itself sits just beyond the visible red. The Brackett series ($n_f = 4$) runs from $4052.28\\ \\text{nm}$ toward $1458.82\\ \\text{nm}$; the Pfund series ($n_f = 5$) from $7459.88\\ \\text{nm}$ toward $2279.41\\ \\text{nm}$. Each family is the same subtraction with a bigger first term — shallower gaps, longer waves, weaker photons. The ladder's architecture guarantees the ordering: land higher up, and even the deepest fall into your lane carries less energy than the shallowest fall into a lower lane." },
    { kind: 'para', text: "The infrared families are the census's quiet end, but not a barren one. Paschen-alpha at $1875.63\\ \\text{nm}$ sits in a near-infrared window that Earth's atmosphere partly admits, and it is the workhorse line for mapping ionised hydrogen hidden behind dust — star-forming regions that H-alpha's visible light cannot reach. Brackett and Pfund lines ride still deeper windows and are read with specialised instruments. The physics never changed from lane to lane: the same subtraction, the same constant, the gaps simply shallower. What changed is the instrumentation — and that, too, is a lesson: the ladder's full census spans a factor of eighty in wavelength, from $91.18\\ \\text{nm}$ to $7459.88\\ \\text{nm}$, and no single instrument covers it; the census is a community effort." },
    { kind: 'example', title: "Compute the Paschen-alpha line and place it in its region.", steps: [
      "Sol. The fall is $4 \\to 3$: $1/\\lambda = R_H\\left(\\frac{1}{9} - \\frac{1}{16}\\right) = R_H \\times \\frac{7}{144}$.",
      "Compute: $\\lambda = \\frac{144}{7 \\times 1.0967758 \\times 10^7} = 1.8756 \\times 10^{-6}\\ \\text{m} = 1875.63\\ \\text{nm}$.",
      "Place it: $1875.63\\ \\text{nm} > 700\\ \\text{nm}$ — infrared, beyond the visible window's red edge.",
      "The photon: $E = \\frac{1239.842}{1875.63} = 0.661\\ \\text{eV}$ — a shallow-gap photon, as the ladder promised.",
      "Hence Paschen-alpha: $1875.63\\ \\text{nm}$, infrared, $0.66\\ \\text{eV}$ — the same subtraction, one lane deeper.",
    ], answer: "Paschen-alpha = 1875.63 nm (infrared), 0.66 eV" },
    { kind: 'figure', caption: "The transitions-on-levels diagram: the Lyman, Balmer and Paschen arrow families on the level lanes, with the worked $3 \\to 2$ chip carrying $656.47\\ \\text{nm}$ and $1.89\\ \\text{eV}$ — every series is one landing lane.", svg: m3CFigLevels() },
    { kind: 'heading', text: "The Limit-Scaling Law" },
    { kind: 'para', text: "Push the emitted electron's starting level to infinity and the subtraction collapses: $1/\\lambda_{\\text{limit}} = R_H/n_f^2$, so $\\lambda_{\\text{limit}} = \\frac{n_f^2}{R_H} = n_f^2 \\times 91.176\\ \\text{nm}$. One constant — the Lyman limit — builds all five series ends: $91.18\\ \\text{nm}$ for Lyman ($n_f = 1$), $364.71\\ \\text{nm}$ for Balmer, $820.59\\ \\text{nm}$ for Paschen, $1458.82\\ \\text{nm}$ for Brackett, $2279.41\\ \\text{nm}$ for Pfund. The scaling is the squares of the landing levels — the same $1 : 4 : 9 : 16 : 25$ ladder the ionic depths of 3.2 wore. The limit line is the series' horizon: below it (shorter wavelength) no member of that family can fall, because the ladder has no level deeper than the continuum." },
    { kind: 'para', text: "The limit is also where this lesson shakes hands with 3.2's convergence register. Seat 3.2 showed the energy ladder dissolving into the continuum — the rungs crowding as $1/n^2$ until they blend into freedom. The series limit is that dissolution seen in the spectrum: as $n_i \\to \\infty$ the emitted wavelengths pile up at $\\lambda_{\\text{limit}}$ exactly as the depths pile up at $E = 0$. And beyond the limit, the spectrum does not go dark — it continues as a faint CONTINUUM, the direct light of free electrons falling into bound levels from outside. Every hydrogen spectrum shows it: discrete lines crowding toward the limit, then the smooth continuum edge past it. The staircase and the ramp meet precisely where the ladder arithmetic says they must." },
    { kind: 'formula', name: "The Rydberg formula", latex: "\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\quad R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}", note: "the complete census law for hydrogen; $n_i > n_f$, both integers" },
    { kind: 'formula', name: "The limit law", latex: "\\lambda_{\\text{limit}}(n_f) = \\frac{n_f^2}{R_H} = n_f^2 \\times 91.176\\ \\text{nm}", note: "one constant builds every series limit — the exam hall's fastest check" },
    { kind: 'figure', caption: "The series-limit ladder: five bars at $91.18$, $364.71$, $820.59$, $1458.82$ and $2279.41\\ \\text{nm}$ — the Balmer bar highlighted at the classic $3646\\ \\text{Å}$ print.", svg: m3CFigLimits() },
    { kind: 'heading', text: "Reading a Line in Under a Minute" },
    { kind: 'para', text: "The exam questions on this census come in five shapes, and each is one formula away. The line family asks for a wavelength from a transition: run the subtraction $1/n_f^2 - 1/n_i^2$, divide by $R_H$, invert — four buttons of arithmetic. The region family asks where the line lives: compare with $380$–$700\\ \\text{nm}$; the landing level alone usually decides ($n_f = 1$ ultraviolet, $2$ visible, $3+$ infrared). The limit family quotes the law $\\lambda_{\\text{limit}} = n_f^2 \\times 91.176\\ \\text{nm}$ — five values, one multiplication each. The energy family rides the hc ladder $E = 1239.842/\\lambda$ with the wavelength in nanometres. The ionic family rescales everything by the $Z^2$ law for He$^+$ and Li$^{2+}$." },
    { kind: 'para', text: "Two registers save the most marks. First, the three alpha lines and three limits are worth memorising cold: Lyman-alpha $121.57\\ \\text{nm}$, H-alpha $656.47\\ \\text{nm}$, Paschen-alpha $1875.63\\ \\text{nm}$; the limits $91.18$, $364.71$, $820.59\\ \\text{nm}$ — with these six, half the questions are inspection answers, and the rest are interpolations between neighbours. Second, the region triage is a landing-level reflex: ANY Lyman line is ultraviolet, ANY Balmer line is visible or near-ultraviolet, ANY Paschen-or-deeper line is infrared — the landing level fixes the family's region, and the exam's region question answers itself before the arithmetic starts." },
    { kind: 'list', items: [
      "The line family: subtract $1/n_f^2 - 1/n_i^2$, divide by $R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$, invert.",
      "The region family: $n_f = 1$ ultraviolet, $n_f = 2$ visible, $n_f \\geq 3$ infrared — no arithmetic needed.",
      "The limit family: $\\lambda_{\\text{limit}} = n_f^2 \\times 91.176\\ \\text{nm}$ — five perfect squares wearing nanometres.",
      "The energy family: $E(\\text{eV}) = 1239.842/\\lambda(\\text{nm})$ — ch.2's ladder continues unchanged.",
      "The ionic family: He$^+$ rescales every hydrogen wavelength by $1/4$ in photon energy — the $Z^2$ law of 3.2 at work.",
    ] },
    { kind: 'callout', tone: 'exam', title: "Exam corner — the census register", text: "JEE Main asks the series census nearly every year — usually an alpha-line compute, a limit, or a region identification; NEET prefers the visible-window census and the energy of H-alpha. Exam-style: the fastest honest tools are the three memorised alpha lines, the limit law, and the hc ladder; every answer this lesson's register carries is reachable in under a minute by one of the five families above." },
    { kind: 'heading', text: "Emission and Absorption" },
    { kind: 'heading', text: "Emission and Absorption" },
    { kind: 'para', text: "The census reads identically in both directions. An excited gas EMITS the same set of wavelengths its atoms' falls produce: pass a current through rarefied hydrogen and the discharge glows in the exact lines the Rydberg subtraction predicts — a bright-line emission spectrum, the gas's fingerprint. Turn the experiment around — white light through cool hydrogen gas — and the SAME wavelengths vanish from the transmitted beam: every atom that can fall $3 \\to 2$ can also climb $2 \\to 3$, and it absorbs precisely the photon the fall would pay. The result is a dark-line absorption spectrum whose dark lines sit exactly on the emission lines' positions. The Fraunhofer lines in the sun's spectrum are the solar photosphere's absorption census; hydrogen's dark C and F lines are H-alpha and H-beta wearing sunglasses." },
    { kind: 'para', text: "The two spectra share the register but not the story: emission says WHERE the gas is hot, absorption says WHERE the gas is cool. Astronomers read the pairing like a thermometer — a nebula glowing in H-alpha is emitting where its hydrogen is excited; an interstellar cloud's dark Lyman-alpha shadow is absorbing where its hydrogen is cold. Back in the laboratory, the pairing is the census's own verification: the emission lines and the absorption lines land on the same wavelengths to the instrument's precision, exactly as the two-way frequency condition demands. One formula, one constant, two experiments, and the whole architecture of hydrogen's light confirmed from both ends." },
    { kind: 'heading', text: "The Model's Greatest Hour" },
    { kind: 'para', text: "The census is where the rescue of 3.1 stopped being a bold guess and became physics. The facts it explained were already old and famously odd: Balmer's 1885 formula fit the four visible lines with meaningless integers ($3^2, 4^2, 5^2, 6^2$ in the denominators), and by 1906 Lyman's ultraviolet family and Paschen's 1908 infrared family had stretched the same numerology across the whole spectrum. Nobody knew WHY the squares. Bohr's 1913 paper pointed at the puzzle and the ladder dissolved it: the squares were the QUANTISATION ITSELF — angular momentum in packets of $\\hbar$, rungs at $1/n^2$, photons priced by the depth differences. The formula that had been numerology for twenty-eight years became, in one paper, the theory's headline prediction." },
    { kind: 'para', text: "The victory had two layers, and the second is the deeper one. The first layer: the model got every series' STRUCTURE right — five families, the landing-level grouping, the crowding limits, the visible-window exclusivity of Balmer. The second layer: it got the CONSTANT right, and after the reduced-mass refinement of the wobble register, right to the fifth decimal — matching a century of spectroscopy that had measured $R_H$ without understanding it. When the full quantum mechanics of the 1920s re-derived the same $R_H$ from the Schrödinger equation, the number did not move. The census line positions stand today as one of physics' most exact theory-experiment agreements — the rescue's lasting monument, priced here in every line this lesson computed." },
    { kind: 'para', text: "The honest ledger carries the debts too, and they ride the NEXT lesson. The census prices WHERE the lines are; it does not price how BRIGHT each line is (that needs transition probabilities the model does not own), nor the fine-structure splitting that high-resolution instruments see inside H-alpha, nor helium's two-electron spectrum where the Bohr arithmetic has no purchase. Lesson 3.4 reads those debts plainly, then hands the register to the deep books. But nothing in the debts removes the triumph: the line POSITIONS — the census itself — the model owned completely, and the ownership is written in the five families this lesson's table carries." },
    { kind: 'para', text: "One last census before the terms block — the counts this lesson actually took. Five series, five landing levels, five limits spanning $91.18$ to $2279.41\\ \\text{nm}$ — a factor of twenty-five, exactly $5^2$ of course. Nine alpha-and-beta members computed or named across the families, every one a two-term subtraction. Four bright Balmer prints in the eye's window, three alpha lines worth memorising, one constant building everything, and one honest refinement (the reduced mass) holding the fifth decimal. The census is small enough to carry and deep enough to hand the deep books a running start — which is precisely what a survey chapter is for." },
    { kind: 'terms', items: [
      { term: 'the Rydberg formula', def: "$1/\\lambda = R_H(1/n_f^2 - 1/n_i^2)$ — the complete census law of hydrogen's spectrum; one subtraction per line." },
      { term: 'the Rydberg constant', def: "$R_H = 1.0967758 \\times 10^7\\ \\text{m}^{-1}$ (reduced mass) — the ladder's depth $E_1/(hc)$ refined by the proton's wobble; the OpenStax print $1.09737 \\times 10^7\\ \\text{m}^{-1}$ carries $R_\\infty$'s rounding." },
      { term: 'a spectral series', def: "The family of lines sharing one landing level $n_f$: Lyman ($1$), Balmer ($2$), Paschen ($3$), Brackett ($4$), Pfund ($5$) — each a subtraction with a fixed first term." },
      { term: 'a series limit', def: "$\\lambda_{\\text{limit}} = n_f^2 \\times 91.176\\ \\text{nm}$ — the $n_i \\to \\infty$ horizon of each family; the continuum crossing wearing a wavelength." },
      { term: 'H-alpha', def: "The $3 \\to 2$ fall at $656.47\\ \\text{nm}$ vacuum ($656.28\\ \\text{nm}$ air), $1.89\\ \\text{eV}$ — hydrogen's brightest visible line and the pink-red of every discharge tube." },
      { term: 'the visible-window census', def: "Of the five series, only Balmer sends members into the $380$–$700\\ \\text{nm}$ band; the Lyman family is entirely ultraviolet, the Paschen, Brackett and Pfund families entirely infrared." },
      { term: 'emission vs absorption spectra', def: "The same wavelengths read two ways: a hot gas emits bright lines where its atoms fall; a cool gas absorbs dark lines where its atoms climb — the fingerprint and its negative." },
      { term: 'the air/vacuum note', def: "Air wavelengths run shorter than vacuum by $n_{\\text{air}} = 1.00028$: H-alpha is $656.47\\ \\text{nm}$ in vacuum, $656.28\\ \\text{nm}$ in air — both correct, never mixed." },
      { term: 'H-beta', def: "The $4 \\to 2$ fall at $486.27\\ \\text{nm}$ vacuum ($486.13\\ \\text{nm}$ air), $2.55\\ \\text{eV}$ — the second bright Balmer print, cyan-teal to the eye." },
      { term: 'the Lyman-alpha forest', def: "The stacked absorption notches at $121.57\\ \\text{nm}$ from intergalactic hydrogen clouds along a sightline — one subtraction's shadow mapping the universe's matter distribution." },
      { term: 'the continuum edge', def: "The faint smooth spectrum beyond each series limit — free electrons falling into bound levels from outside; the staircase's meeting point with the ramp." },
      { term: 'the hc ladder', def: "$E(\\text{eV}) = 1239.842/\\lambda(\\text{nm})$ — the photon-energy register of chapter 2, continuing unchanged into the census; the fastest route from wavelength to energy." },
    ] },
    { kind: 'quiz', title: 'Self-check — the series census', items: [
      {
        q: 'Which series of hydrogen owns lines in the visible window (380-700 nm)?',
        options: ['Lyman — its whole family sits below 122 nm', 'Paschen — its alpha line is already at 1875.63 nm', 'Brackett — deep infrared, 1458.82 nm limit', 'Pfund — the deepest infrared family', 'Balmer — its members cross 380-700 nm, the only family that does'],
        answer: 4,
        explain: "The visible-window census admits one family: Balmer (n_f = 2), whose alpha line 656.47 nm, beta 486.27 nm, gamma 434.17 nm and delta 410.29 nm all land inside the eye's band. Lyman is entirely ultraviolet (limit 91.18 nm); Paschen, Brackett and Pfund are entirely infrared. This is why a hydrogen discharge tube glows pink-red — one line, H-alpha, does the visible talking.",
      },
      {
        q: 'The Balmer series limit is:',
        options: ['91.18 nm — that is the Lyman limit (n_f = 1)', '121.57 nm — that is Lyman-alpha', '656.47 nm — that is H-alpha, the first member, not the limit', '364.71 nm — n_f squared times 91.176 = 4 × 91.176', '820.59 nm — that is the Paschen limit'],
        answer: 3,
        explain: "The limit law reads lambda_limit = n_f² × 91.176 nm; for Balmer n_f = 2, so 4 × 91.176 = 364.71 nm — the classic 3646 Å print. The limit sits just past the violet edge of the visible window, which is why the Balmer members crowd toward 397.0, 388.9, 383.5 nm and then leave the window.",
      },
      {
        q: 'The Paschen-alpha (4 → 3) line lies at:',
        options: ['121.57 nm — that is Lyman-alpha (2 → 1)', '1875.63 nm — the 4 → 3 fall at 1/9 − 1/16 of R_H', '656.47 nm — that is H-alpha (3 → 2)', '486.27 nm — that is H-beta (4 → 2)', '4052.28 nm — that is Brackett-alpha (5 → 4)'],
        answer: 1,
        explain: "Paschen means landing on n_f = 3: 1/λ = R_H(1/9 − 1/16) = R_H × 7/144, giving λ = 144/(7 × 1.0967758 × 10⁷) = 1875.63 nm — infrared, a 0.66 eV photon. The distractors are the other series' alpha lines; keeping the landing lanes straight is the whole exercise.",
      },
      {
        q: 'The photon energy of the H-beta line (4 → 2) is:',
        options: ['1.89 eV — that is H-alpha (3 → 2)', '10.20 eV — that is Lyman-alpha (2 → 1)', '12.09 eV — that is Lyman-beta (3 → 1)', '2.55 eV — 1239.842/486.27 on the hc ladder', '2.86 eV — that is H-gamma (5 → 2)'],
        answer: 3,
        explain: "H-beta is the 4 → 2 fall at 486.27 nm; the hc ladder prices it at 1239.842/486.27 = 2.5497 eV, printed 2.55 eV. Equivalently the depth difference reads 13.6057 × (1/4 − 1/16) = 2.5511 eV at the 13.6 register — both round to 2.55. The other options are the neighbouring lines' energies.",
      },
      {
        q: 'The Lyman series limit is:',
        options: ['364.71 nm — that is the Balmer limit', '656.47 nm — that is H-alpha', '91.18 nm — the n_f = 1 horizon, 1/R_H', '820.59 nm — that is the Paschen limit', '1458.82 nm — that is the Brackett limit'],
        answer: 2,
        explain: "With n_f = 1 the limit law gives 1² × 91.176 = 91.18 nm — the deepest line the ladder can price, the ∞ → 1 fall whose photon energy is the full ionization 13.6 eV. It is also the constant from which the law builds every other limit: each is the Lyman limit times a perfect square.",
      },
    ] },
    { kind: 'exercises', title: 'Exercises — the census arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the wavelength of the H-alpha line (3 → 2) from the Rydberg formula.', figures: [{ caption: 'The H-alpha compute from subtraction to energy: 1/λ = R_H × 5/36 → 656.47 nm vacuum → 1.89 eV — THIS panel is the entire exercise in one column.', svg: m3CSolHa() }], solution: [
          "Sol. The subtraction for 3 → 2 reads 1/λ = R_H(1/4 − 1/9).",
          "Take the common denominator: 1/4 − 1/9 = 5/36.",
          "Compute: λ = 36/(5 × 1.0967758 × 10⁷) = 6.5647 × 10⁻⁷ m.",
          "Hence H-alpha = 656.47 nm in vacuum — the pink-red of the discharge tube.",
          "Check on the hc ladder in reverse: E = 1239.842/656.47 = 1.89 eV — the depth difference and the photon agree.",
        ], answer: "λ(3→2) = 656.47 nm" },
        { q: 'What photon energy does the Lyman-alpha fall (2 → 1) emit?', solution: [
          "Sol. Price the depths: E₂ = −3.4014 eV, E₁ = −13.6057 eV.",
          "Take the fall's energy: ΔE = E₂ − E₁ = 10.2043 eV.",
          "Check on the hc ladder: 1239.842/10.2043 = 121.5 nm — Lyman-alpha's own wavelength ✓.",
          "Hence 10.20 eV — the deepest gap on the ladder, paid in one ultraviolet photon.",
        ], answer: "10.20 eV" },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the Lyman-alpha wavelength directly from the Rydberg formula.', solution: [
          "Sol. The fall is 2 → 1: 1/λ = R_H(1/1 − 1/4) = R_H × 3/4.",
          "Compute: λ = 4/(3 × 1.0967758 × 10⁷) = 1.2157 × 10⁻⁷ m.",
          "Hence Lyman-alpha = 121.57 nm — ultraviolet, invisible to the eye, bright to every solar instrument.",
          "Check against the memorised register: 121.57 nm ✓ — and the photon 1239.842/121.57 = 10.20 eV matches the depth difference.",
        ], answer: "λ(2→1) = 121.57 nm" },
        { q: 'Evaluate the Balmer series limit and reconcile it with the classic 3646 Å print.', solution: [
          "Sol. The limit law: λ_limit = n_f²/R_H with n_f = 2.",
          "Compute: λ = 4/(1.0967758 × 10⁷) = 3.6471 × 10⁻⁷ m = 364.71 nm.",
          "Convert to angstroms: 364.71 nm = 3647.1 Å ≈ 3646 Å (the classic print's rounding).",
          "Hence the Balmer limit = 364.71 nm — just past the violet edge of the visible window.",
          "Check the scaling law: 364.71 = 4 × 91.18 ✓ — the Lyman limit wearing a perfect square, as promised.",
        ], answer: "λ_limit(Balmer) = 364.71 nm = 3646 Å" },
        { q: 'Compute the Lyman-beta wavelength (3 → 1).', solution: [
          "Sol. The fall is 3 → 1: 1/λ = R_H(1/1 − 1/9) = R_H × 8/9.",
          "Compute: λ = 9/(8 × 1.0967758 × 10⁷) = 1.0257 × 10⁻⁷ m.",
          "Hence Lyman-beta = 102.57 nm — deeper than alpha, as the bigger gap demands.",
        ], answer: "λ(3→1) = 102.57 nm" },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Paschen-alpha wavelength (4 → 3) and name its region.', figures: [{ caption: 'The Paschen-alpha compute: 1/λ = R_H × 7/144 → 1875.63 nm, infrared, 0.66 eV — THIS panel shows the smaller gap wearing a longer wave.', svg: m3CSolPaschen() }], solution: [
          "Sol. The fall is 4 → 3: 1/λ = R_H(1/9 − 1/16) = R_H × 7/144.",
          "Compute: λ = 144/(7 × 1.0967758 × 10⁷) = 1.8756 × 10⁻⁶ m = 1875.63 nm.",
          "Place it: 1875.63 nm exceeds the 700 nm red edge — infrared.",
          "Hence Paschen-alpha = 1875.63 nm (IR), a 0.66 eV photon.",
          "Check the family shape: Paschen-alpha is the family's longest line — every later Paschen member crowds down toward the 820.59 nm limit.",
        ], answer: "λ(4→3) = 1875.63 nm (infrared)" },
        { q: 'Evaluate the H-delta line (6 → 2) and confirm it stays inside the visible window.', solution: [
          "Sol. The subtraction for 6 → 2: 1/4 − 1/36 = 8/36 = 2/9.",
          "Compute: λ = 9/(2 × 1.0967758 × 10⁷) = 4.1029 × 10⁻⁷ m = 410.29 nm.",
          "Check the window: 410.29 nm lies inside 380-700 nm — visible, at the violet end.",
          "Hence H-delta = 410.29 nm — the fourth bright Balmer print, 3.02 eV of photon.",
        ], answer: "λ(6→2) = 410.29 nm (visible)" },
        { q: 'Compute the Brackett-alpha wavelength (5 → 4).', solution: [
          "Sol. The fall is 5 → 4: 1/λ = R_H(1/16 − 1/25) = R_H × 9/400.",
          "Compute: λ = 400/(9 × 1.0967758 × 10⁷) = 4.0523 × 10⁻⁶ m = 4052.28 nm.",
          "Hence Brackett-alpha = 4052.28 nm — deep infrared, a 0.31 eV photon, four times the Paschen-alpha wavelength.",
        ], answer: "λ(5→4) = 4052.28 nm" },
      ] },
      { level: 'L4', questions: [
        { q: 'Verify the limit-scaling law for the Paschen limit (820.59 nm) and the Brackett limit (1458.82 nm).', figures: [{ caption: 'The limit law at work: n_f² × 91.176 nm building 820.59 (×9) and 1458.82 (×16) from the Lyman constant — THIS panel is the scaling check itself.', svg: m3CSolLimit() }], solution: [
          "Sol. The law: λ_limit(n_f) = n_f² × 91.176 nm.",
          "Check n_f = 3: 9 × 91.176 = 820.58 nm ✓ (the Paschen limit).",
          "Check n_f = 4: 16 × 91.176 = 1458.82 nm ✓ (the Brackett limit).",
          "Hence one constant builds every limit — the squares of the landing levels.",
        ], answer: "820.59 nm = 9 × 91.176; 1458.82 nm = 16 × 91.176 ✓" },
        { q: 'What photon energy does the H-gamma line (5 → 2) carry?', solution: [
          "Sol. Compute the wavelength first: 1/4 − 1/25 = 21/100.",
          "Take λ = 100/(21 × 1.0967758 × 10⁷) = 434.17 nm.",
          "Price it on the hc ladder: E = 1239.842/434.17 = 2.8556 eV.",
          "Hence 2.86 eV — H-gamma's photon, printed 2.86 eV in the register.",
          "Check against the depth difference: 13.6057 × 21/100 = 2.8572 eV at the 13.6 register — the 5.4 × 10⁻⁴ reduced-mass whisper, invisible at three figures.",
        ], answer: "E(5→2) = 2.86 eV" },
        { q: 'Compute the Paschen-beta wavelength (5 → 3).', solution: [
          "Sol. The fall is 5 → 3: 1/λ = R_H(1/9 − 1/25) = R_H × 16/225.",
          "Compute: λ = 225/(16 × 1.0967758 × 10⁷) = 1.2822 × 10⁻⁶ m = 1282.17 nm.",
          "Hence Paschen-beta = 1282.17 nm — infrared, shorter than Paschen-alpha because the gap is deeper.",
        ], answer: "λ(5→3) = 1282.17 nm" },
      ] },
      { level: 'L5', questions: [
        { q: 'Convert the computed vacuum H-alpha wavelength into an air wavelength, and state why the two differ.', solution: [
          "Sol. Air slows light by n_air = 1.00028 at these wavelengths.",
          "Take the vacuum compute: 656.47 nm.",
          "Convert: λ_air = 656.47/1.00028 = 656.28 nm.",
          "Hence 656.28 nm in air — the laboratory print; the 0.19 nm shortfall is the room's refraction, not the atom's physics. Never mix the registers.",
        ], answer: "λ_air = 656.28 nm (vacuum 656.47 nm ÷ 1.00028)" },
        { q: 'The Lyman family: compute the gamma line (4 → 1) and verify it sits between beta and the limit.', solution: [
          "Sol. The fall is 4 → 1: 1/λ = R_H(1 − 1/16) = R_H × 15/16.",
          "Compute: λ = 16/(15 × 1.0967758 × 10⁷) = 9.7249 × 10⁻⁸ m = 97.25 nm.",
          "Order check: 121.57 (alpha) > 102.57 (beta) > 97.25 (gamma) > 91.18 (limit) ✓ — the family crowds downward.",
          "Hence Lyman-gamma = 97.25 nm, two steps above the 91.18 nm horizon.",
          "Check the family shape: each Lyman member is shallower than the last — the 15/16 subtraction shrinks toward the limit's bare 1, exactly as the crowding demands.",
        ], answer: "λ(4→1) = 97.25 nm, between beta and the limit ✓" },

      ] },
      { level: 'L6', questions: [
        { q: 'Derive the limit law λ_limit = n_f²/R_H from the Rydberg formula, and explain why no line of a series can fall beyond its limit.', solution: [
          "Sol. Take the Rydberg formula: 1/λ = R_H(1/n_f² − 1/n_i²).",
          "Push the emitter up: as n_i → ∞ the second term vanishes, leaving 1/λ_limit = R_H/n_f².",
          "Invert: λ_limit = n_f²/R_H = n_f² × 91.176 nm.",
          "The beyond-check: for finite n_i the subtraction 1/n_f² − 1/n_i² is STRICTLY LARGER than 1/n_f², so 1/λ > 1/λ_limit and λ < λ_limit always.",
          "Hence the limit is the family's horizon — every member sits on the short-wave side, crowding toward it but never crossing; crossing would need a starting level deeper than the continuum, and the ladder has none.",
        ], answer: "λ_limit = n_f²/R_H; finite members always stay short of it" },
        { q: 'Census the visible window honestly: where do the Balmer members crowd, and which members lie beyond the four bright prints?', solution: [
          "Sol. The window is 380-700 nm; the bright four are 656.47, 486.27, 434.17, 410.29 nm.",
          "Take the next members: 7 → 2 gives 1/4 − 1/49 = 45/196, λ = 196/(45 R_H) = 397.0 nm.",
          "Continue: 8 → 2 gives 388.9 nm; 9 → 2 gives 383.5 nm — all inside the window.",
          "The limit itself sits at 364.71 nm — BELOW the 380 nm violet edge, just outside.",
          "Hence the honest census: Balmer owns the window exclusively, with infinitely many members crowding from 656.47 down toward 364.71; the four bright prints are the wide-spaced low members, the tail crowds at the violet edge, and the family exits the window before its limit arrives.",
        ], answer: "the tail runs 397.0 / 388.9 / 383.5 nm toward the 364.71 nm limit past the violet edge" },
      ] },
    ] },
  ],
}
