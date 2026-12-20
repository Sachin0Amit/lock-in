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
  // axis: log-ish placement — lambda 90..7500 nm mapped 420..40 px from top
  const yOf = (nm: number) => 420 - (Math.log10(nm / 90) / Math.log10(7500 / 90)) * 380
  // axis line + ticks
  parts.push(m3Cln(150, 30, 150, 432, m3Cpal.mid, 1.4))
  for (const [nm, lab] of [[91.18, '91'], [121.57, '122'], [364.71, '365'], [656.47, '656'], [820.59, '821'], [1458.82, '1459'], [2279.41, '2279'], [7459.88, '7460']] as Array<[number, string]>) {
    parts.push(m3Cln(145, yOf(nm), 155, yOf(nm), m3Cpal.mid, 1.2))
    parts.push(m3Ctxt(140, yOf(nm) + 4, lab, 10.5, m3Cpal.mid, 'end'))
  }
  parts.push(m3Ctxt(150, 446, 'wavelength (nm)', 12, m3Cpal.mid, 'middle'))
  // the visible band 380-700
  parts.push(m3Crect(158, yOf(700), 640, yOf(380) - yOf(700), m3Cpal.panel, m3Cpal.sep, 1.2, 2))
  parts.push(m3Ctxt(790, yOf(540) + 4, 'VISIBLE 380-700', 11, m3Cpal.amber, 'end', 'bold'))
  // the series blocks: each a horizontal chip pair (alpha line + limit)
  const series: Array<{ name: string; nf: number; alpha: number; limit: number; x: number; c: string }> = [
    { name: 'Lyman (to n_f = 1)', nf: 1, alpha: 121.57, limit: 91.18, x: 180, c: m3Cpal.orange },
    { name: 'Balmer (to n_f = 2)', nf: 2, alpha: 656.47, limit: 364.71, x: 200, c: m3Cpal.greenInk },
    { name: 'Paschen (to n_f = 3)', nf: 3, alpha: 1875.63, limit: 820.59, x: 220, c: m3Cpal.tealInk },
    { name: 'Brackett (to n_f = 4)', nf: 4, alpha: 4052.28, limit: 1458.82, x: 240, c: m3Cpal.amber },
    { name: 'Pfund (to n_f = 5)', nf: 5, alpha: 7459.88, limit: 2279.41, x: 260, c: m3Cpal.red },
  ]
  for (const S of series) {
    const ya = yOf(S.alpha), yl = yOf(S.limit)
    parts.push(m3Crect(S.x, Math.min(ya, yl) - 7, 480, Math.abs(yl - ya) + 14, 'none', S.c, 1.3, 3))
    parts.push(m3Cln(S.x + 6, ya, S.x + 480 - 6, ya, S.c, 2.4))
    parts.push(m3Ctxt(S.x + 492, ya + 4, `${S.alpha.toFixed(S.alpha > 1000 ? 0 : 2)}`, 11, S.c, 'start'))
    parts.push(m3Cln(S.x + 6, yl, S.x + 480 - 6, yl, S.c, 1.6, '5 4'))
    parts.push(m3Ctxt(S.x + 10, Math.min(ya, yl) - 11, `${S.name} — limit ${S.limit.toFixed(S.limit > 1000 ? 0 : 2)} nm`, 11.5, S.c, 'start', 'bold'))
  }
  parts.push(m3Ctxt(400, 464, 'The five series of hydrogen: solid line = the alpha member, dashed = the limit; only Balmer owns the visible band.', 12, m3Cpal.teal, 'middle'))
  return m3Csvg(W, H, 'The full map of the five hydrogen spectral series on a wavelength axis', parts)
}

/* ------------------------------------------------------------------ */
/* figure 2 — the Balmer spectrum bar (visible window)                 */
/* ------------------------------------------------------------------ */
const m3CFigBalmer = (): string => {
  const W = 860, H = 330
  const parts: string[] = []
  parts.push(m3Crect(0, 0, W, H, m3Cpal.paper))
  // bar: 380..700 nm -> x 100..760
  const xOf = (nm: number) => 100 + ((nm - 380) / 320) * 660
  parts.push(m3Crect(100, 120, 660, 54, m3Cpal.paper, m3Cpal.green, 1.8, 6))
  parts.push(m3Ctxt(430, 108, 'the visible window 380-700 nm', 13, m3Cpal.greenInk, 'middle', 'bold'))
  const lines: Array<{ nm: number; lab: string; c: string; sub: string }> = [
    { nm: 656.47, lab: 'H-alpha 656.47', c: m3Cpal.orange, sub: '(air 656.28)' },
    { nm: 486.27, lab: 'H-beta 486.27', c: m3Cpal.teal, sub: '(air 486.13)' },
    { nm: 434.17, lab: 'H-gamma 434.17', c: m3Cpal.tealInk, sub: '(air 434.05)' },
    { nm: 410.29, lab: 'H-delta 410.29', c: m3Cpal.mid, sub: '(air 410.17)' },
  ]
  for (const L of lines) {
    const x = xOf(L.nm)
    parts.push(m3Crect(x - 3.5, 122, 7, 50, L.c, '', 0, 2))
    parts.push(m3Cln(x, 184, x, 202, m3Cpal.mid, 1.2))
    const anchor = L.nm > 600 ? 'end' : L.nm < 430 ? 'start' : 'middle'
    parts.push(m3Ctxt(x + (anchor === 'end' ? -8 : anchor === 'start' ? 8 : 0), 218, L.lab, 11.5, m3Cpal.ink, anchor as any, 'bold'))
    parts.push(m3Ctxt(x + (anchor === 'end' ? -8 : anchor === 'start' ? 8 : 0), 234, L.sub, 10.5, m3Cpal.mid, anchor as any))
  }
  // the crowding members toward the violet edge
  for (const nm of [397.0, 388.9, 383.5]) {
    const x = xOf(nm)
    parts.push(m3Crect(x - 2, 122, 4, 50, m3Cpal.mid, '', 0, 1.5))
  }
  parts.push(m3Ctxt(xOf(397.0) - 4, 254, 'the higher members crowd', 11, m3Cpal.mid, 'end'))
  parts.push(m3Ctxt(xOf(397.0) - 4, 268, 'toward the violet edge (397.0, 388.9, 383.5 ...)', 11, m3Cpal.mid, 'end'))
  // the limit arrow beyond the violet edge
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
    parts.push(m3Crect(140, y - 5, 260, 10, n === 1 ? m3Cpal.panel : m3Cpal.panel2, n === 1 ? m3Cpal.green : m3Cpal.grid, n === 1 ? 1.8 : 1.1, 3))
    parts.push(m3Ctxt(148, y + 3.5, `n = ${n}`, 11.5, m3Cpal.greenInk, 'start'))
    parts.push(m3Ctxt(392, y + 3.5, `${energies[n]} eV`, 11, m3Cpal.orange, 'end'))
  }
  parts.push(m3Cln(140, 392 - 330, 400, 392 - 330, m3Cpal.red, 1.6, '6 4'))
  parts.push(m3Ctxt(404, 392 - 326, 'E = 0 continuum', 11, m3Cpal.red, 'start'))
  // Lyman family (to n=1) — arrows from the right of the levels down to n=1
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
  // the worked chip for 3 -> 2
  const x32 = laneOf['Balmer']
  parts.push(m3Crect(x32 - 118, 118, 236, 44, m3Cpal.panel, m3Cpal.sep, 1.3, 5))
  parts.push(m3Ctxt(x32, 136, 'the 3 → 2 fall (worked)', 11.5, m3Cpal.greenInk, 'middle', 'bold'))
  parts.push(m3Ctxt(x32, 152, '656.47 nm — 1.89 eV', 12, m3Cpal.orange, 'middle', 'bold'))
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
