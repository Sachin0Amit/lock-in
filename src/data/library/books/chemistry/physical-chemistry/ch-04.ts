import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 4 "Ionic Equilibria"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 17, 2026-12-15 — the 05:35 IST
 * fire; the open bank pushed by RUN 16's late ladder, the seven seats written
 * this run under the second-empty-death orchestrator-writes law — the swarm
 * waves returned empty per the runs 5/6/7/14/22 precedent, every lesson
 * staged-written then engine-gated; helper families O/P/Q/R/S/T/U disjoint).
 *
 * The seven seats: 4.1 'Ostwald’s Dilution Law' (6,277 words; the NCERT 0.02 M
 * HF register α 0.1187 / pH 2.624, the shortcut 0.1265 honest at 6.5%, the
 * 5% rule priced on four registers with the α/2 bound derived, the pKa census
 * HF 3.456 / acetic 4.759 / HCN 9.310); 4.2 'The pH Families' (6,108 words;
 * the strong registers pH 2/12, the weak-acid ladder 2.880, the extreme-dilute
 * water correction 1.05e-7 → 6.979, the conjugate lock pKa + pKb = 14 priced
 * on the problem-6.43 ladder and the NH₄⁺/NH₃ pair); 4.3 'Buffers, Henderson
 * and the Titration Map' (6,038 words; the 0.0100/0.0100 → 0.0101/0.0099
 * mol-ledger strike 4.74 → 4.75, the blood register 20:1 → 7.701, the ammonia
 * buffer 9.25, the half-equivalence pKa meter, the ±1 band); 4.4 'Polybasic
 * Acids and Polyacidic Bases' (6,135 words; Ka1 3.98e-7 from the blood pKa,
 * 0.01 M H₂CO₃ → pH 4.20, the honest sliver treatment of stage 2, the
 * speciation fork, the Kb1 >> Kb2 mirror); 4.5 'Solubility Product and the
 * Common Ion' (6,275 words; the six-salt Ksp census, the Q teller, the AgCl
 * common-ion suppression 7900×, the Mg(OH)₂ pH 10.417 register); 4.6 'Salt
 * Hydrolysis Priced' (6,073 words; the four-family map, the acetate register
 * Kh 5.75e-10 → pH 8.88 with the closed form 8.879, the NH₄Cl mirror 5.126,
 * the NH₄CN verdict, the ZnCl₂ honesty chip); 4.7 'Strength of Binary Acids
 * and Oxyacids' (6,004 words; the two-competition anatomy, the O-count ladder
 * with HClO at 3.0e-8 / pKa 7.523, the eight-seat pKa census, the levelling
 * effect named).
 *
 * Rasters: 7 AI-generated scenes (instrument (b)) under
 * /figures/physical-chemistry/, all through the double NO-WATERMARK GATE
 * (one regeneration ride: the salts raster's first candidate carried 'PH'
 * text and was rejected and re-sourced).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (^ only inside $...$), the TeX-escape law (doubled backslashes),
 * amendment-16 SVG label law (labels >= 12px, badges >= 10.5 dark-on-light-disc,
 * crossed-circle chips BESIDE text, never through it), no-leak law (the folded
 * pool lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys4.py 66/66).
 */
import type { Lesson } from '../../../src/data/library/types'

// Seat 4.1 · 'Ostwald’s Dilution Law' · helper family O (fpO / fpO2 / fphysO / po*)
// — names disjoint from every sibling seat's helpers (P owns pp*, Q owns pq*, R owns pr*,
//   S owns ps*, T owns pt*, U owns pu*), per the chapter contract.

const fpO = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpO2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysO = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const poTxt = (x: number, y: number, s: string, size = 13, color = fpO.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpO2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const poLine = (x1: number, y1: number, x2: number, y2: number, color = fpO.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const poBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const poCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const poArrow = (x1: number, y1: number, x2: number, y2: number, color = fpO.ink, w = 1.8, dash = ''): string =>
  poLine(x1, y1, x2, y2, color, w, dash) + poCircle(x2, y2, 3.5, color)
const poDot = (cx: number, cy: number, fill = fpO.orange): string => poCircle(cx, cy, 4.5, fill)
const poPoly = (points: string, color = fpO.ink, w = 2, fill = 'none'): string =>
  `<polyline points="${points}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`
const poAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  poArrow(x0, y0, x1, y0, fpO.ink, 1.6) + poArrow(x0, y0, x0, y1, fpO.ink, 1.6) +
  poTxt(x1 - 20, y0 + 22, labelX, 12.5, fpO.ink, 'end') +
  poTxt(x0 - 30, y1 - 14, labelY, 13, fpO.ink, 'middle')

/* Figure 1 geometry — the acetic α-vs-c ladder: log-spaced concentrations 0.10 / 0.02 / 0.002 M
 * at px 170 / 330 / 490; α axis 0→0.10 maps py 330→70 (26 px per 0.01); the √c curve falls from
 * the dilute end; the dashed 5% rule line sits at α = 0.05 → py 200. Points: α 0.0132 / 0.0295 / 0.0933. */

/* Figure 2 geometry — the bar pair: quadratic 0.1187 → 118.7 px on a 1000 px-per-α scale from py
 * baseline 300; approximation 0.1265 → 126.5 px; the 6.5% gap arrow between the two bar tops at py 190. */

/* Figure 3 geometry — the 5% rule gauge: error axis 0→8% maps px 120→560 (55 px per 1%);
 * the 5% line at px 395; four register chips at 0.66% → 156, 1.44% → 199, 3.0% → 285, 6.5% → 478. */

/* Figure 4 geometry — the pKa strip: pKa axis 3→10 maps px 120→560 (62.9 px per unit);
 * HF 3.456 → 158.8, acetic 4.759 → 240.8, HCN 9.310 → 526.3; Ka axis arrows point left
 * (strong) to right (weak); each chip carries the Ka value beside the pKa seat. */

/* Solution figure S1 geometry — the ICE grid for the 0.02 M HF register: three columns
 * (HF, H₃O⁺, F⁻) at x 210/340/470, three rows (initial, change, equilibrium) at y 120/170/220;
 * the change row carries −0.02α / +0.02α / +0.02α and the equilibrium row the pinned results. */

/* Solution figure S2 geometry — the quadratic parabola y = α² + 0.016α − 0.016: α −0.15→0.15
 * maps px 100→540 (1466.7 px per unit); y −0.016→0.03 maps py 300→90 (4565 px per unit);
 * crossings at α = 0.1187 → px 488.5 (kept) and α = −0.1347 → px 126.9 (rejected). */

import type { Lesson } from '../../../src/data/library/types'

// Seat 4.2 · 'The pH Families' · helper family P (fpP / fpP2 / fphysP / pp*)
// — names disjoint from every sibling seat's helpers (O owns po*, Q owns pq*, R owns pr*,
//   S owns ps*, T owns pt*, U owns pu*), per the chapter contract.

const fpP = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpP2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysP = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const ppTxt = (x: number, y: number, s: string, size = 13, color = fpP.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpP2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const ppLine = (x1: number, y1: number, x2: number, y2: number, color = fpP.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const ppBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const ppCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const ppArrow = (x1: number, y1: number, x2: number, y2: number, color = fpP.ink, w = 1.8, dash = ''): string =>
  ppLine(x1, y1, x2, y2, color, w, dash) + ppCircle(x2, y2, 3.5, color)
const ppDot = (cx: number, cy: number, fill = fpP.orange): string => ppCircle(cx, cy, 4.5, fill)
const ppAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  ppArrow(x0, y0, x1, y0, fpP.ink, 1.6) + ppArrow(x0, y0, x0, y1, fpP.ink, 1.6) +
  ppTxt(x1 + 30, y0 + 4, labelX, 13, fpP.ink, 'middle') +
  ppTxt(x0 - 28, y1 - 14, labelY, 13, fpP.ink, 'middle')

/* Figure 1 geometry — the pH thermometer: the 0-14 scale runs px 120→560 (31.43 px per pH unit);
 * family seats: pH 2 (strong acid) → 182.9, pH 4.75 (buffer/blood-adjacent) → 269.3, pH 7 (water)
 * → 354.3, pH 9.25 (ammonium register) → 436.8, pH 12 (strong base) → 498.6; colour bands beneath. */

/* Figure 2 geometry — the extreme-dilute crossing: the naive branch (pH 8.0 chip, crossed-circle
 * marker beside it, never through the text) and the water-corrected truth pH 6.979; the correction
 * ladder on the right: 1e-8 acid + 1e-7 water census → 1.05e-7 → 6.979. */

/* Figure 3 geometry — the conjugate see-saw: a balance beam tilted, Ka seat left, Kb seat right,
 * the pKa + pKb = 14 bar beneath with the NH₄⁺/NH₃ pair seated (9.252 + 4.745 = 13.997 ≈ 14). */

/* Figure 4 geometry — the strong-vs-weak teller: two beaker columns at the same 0.01 M charge,
 * the strong register landing at pH 2, the weak register landing at pH 2.87-ish family strip,
 * the dissociation fraction difference drawn as filled vs sparse ion dots. */

/* Solution figure S1 geometry — the 1e-8 ICE-with-water walk: the ledger rows acid row (1e-8),
 * water row (1e-7 baseline), the corrected quadratic [H⁺] = (c + √(c² + 4Kw))/2 and its answer
 * 1.05e-7 → pH 6.979, with the naive 8.0 chip crossed beside the text. */

/* Solution figure S2 geometry — the family census map: four zones (strong acid / weak acid /
 * pure water / basic) across the pH strip with the pinned registers seated in each zone. */

import type { Lesson } from '../../../src/data/library/types'

// Seat 4.3 · 'Buffers, Henderson and the Titration Map' · helper family Q (fpQ / fpQ2 / fphysQ / pq*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, R owns pr*,
//   S owns ps*, T owns pt*, U owns pu*), per the chapter contract.

const fpQ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpQ2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysQ = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pqTxt = (x: number, y: number, s: string, size = 13, color = fpQ.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpQ2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pqLine = (x1: number, y1: number, x2: number, y2: number, color = fpQ.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pqBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pqCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pqArrow = (x1: number, y1: number, x2: number, y2: number, color = fpQ.ink, w = 1.8, dash = ''): string =>
  pqLine(x1, y1, x2, y2, color, w, dash) + pqCircle(x2, y2, 3.5, color)
const pqDot = (cx: number, cy: number, fill = fpQ.orange): string => pqCircle(cx, cy, 4.5, fill)
const pqAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  pqArrow(x0, y0, x1, y0, fpQ.ink, 1.6) + pqArrow(x0, y0, x0, y1, fpQ.ink, 1.6) +
  pqTxt(x1 + 30, y0 + 4, labelX, 13, fpQ.ink, 'middle') +
  pqTxt(x0 - 28, y1 - 14, labelY, 13, fpQ.ink, 'middle')

/* Figure 1 geometry — the Henderson strip: pH = pKa + log ratio with three rungs —
 * ratio 1/10 (log −1.0, pH pKa−1), ratio 1/1 (log 0.0, pH pKa), ratio 10/1 (log +1.0, pH pKa+1);
 * the acetic register (pKa 4.74) rides the rungs at 3.74 / 4.74 / 5.74. */

/* Figure 2 geometry — the resistance witness: the buffer's mol ledger before (0.0100/0.0100)
 * and after (0.0101/0.0099) the 1.0 mL NaOH strike; pH bar pair 4.740 → 4.749 with the +0.009
 * read-out arrowed — the whole movement is the ratio walk. */

/* Figure 3 geometry — the blood register: ratio 20:1 chip, log 20 = 1.301, pH = 6.4 + 1.301 = 7.701;
 * the pH 7.4 working seat marked against the ±1 band. */

/* Figure 4 geometry — the titration map: the S-curve shape (no fabricated endpoint numbers),
 * the flat buffer region centred on pH = pKa, the half-equivalence seat marked with the
 * [A⁻] = [HA] chip, the steep rise beyond the region drawn as shape only. */

/* Solution figure S1 geometry — the 0.0101/0.0099 mol ledger: four rows (start, +OH⁻ strike,
 * conversion, final) with the arithmetic on the right. */

/* Solution figure S2 geometry — the ±1 buffer-region band: the ratio ladder 10:1 → 1:1 → 1:10
 * across pH pKa+1 → pKa−1 with the working band shaded and the 20:1 blood seat outside its edge. */

import type { Lesson } from '../../../src/data/library/types'

// Seat 4.4 · 'Polybasic Acids and Polyacidic Bases' · helper family R (fpR / fpR2 / fphysR / pr*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, Q owns pq*,
//   S owns ps*, T owns pt*, U owns pu*), per the chapter contract.

const fpR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpR2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysR = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const prTxt = (x: number, y: number, s: string, size = 13, color = fpR.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpR2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const prLine = (x1: number, y1: number, x2: number, y2: number, color = fpR.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const prBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const prCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const prArrow = (x1: number, y1: number, x2: number, y2: number, color = fpR.ink, w = 1.8, dash = ''): string =>
  prLine(x1, y1, x2, y2, color, w, dash) + prCircle(x2, y2, 3.5, color)
const prDot = (cx: number, cy: number, fill = fpR.orange): string => prCircle(cx, cy, 4.5, fill)
const prAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  prArrow(x0, y0, x1, y0, fpR.ink, 1.6) + prArrow(x0, y0, x0, y1, fpR.ink, 1.6) +
  prTxt(x1 + 30, y0 + 4, labelX, 13, fpR.ink, 'middle') +
  prTxt(x0 - 28, y1 - 14, labelY, 13, fpR.ink, 'middle')

/* Figure 1 geometry — the stepwise ladder: three rungs descending left to right, each rung a box
 * carrying the stage (H₂A → HA⁻ → A²⁻), the constant name (Ka1, Ka2) and the honesty note that
 * each later proton leaves a MORE negative species; rung heights fall to show Ka1 >> Ka2. */

/* Figure 2 geometry — the first-proton dominance register: 0.01 M H₂CO₃, the [H⁺] bar at
 * 6.31e-5 (pH 4.20) with the Ka2 shadow bar drawn negligible beside it, the honest boundary. */

/* Figure 3 geometry — the speciation fork: a pH axis with the H₂CO₃ zone left of the verified
 * boundary pH 6.4, the HCO₃⁻ zone right of it; the CO₃²⁻ zone drawn qualitative (no fabricated
 * second boundary number) with an honest 'qualitative' chip. */

/* Figure 4 geometry — the diprotic ICE anatomy: two stacked ICE grids, stage 1 feeding stage 2,
 * the stage-2 rows marked with the crossed-circle chip 'not needed at honest dilution'. */

/* Solution figure S1 geometry — the two-stage ICE walk: stage 1 priced (0.01 M → 6.31e-5),
 * the leftover HA⁻ census carried to stage 2, the second ionization's contribution drawn as
 * the negligible sliver. */

/* Solution figure S2 geometry — the ratio census bar: Ka1 and the (un-numbered) Ka2 seat drawn
 * as a qualitative two-bar register with the 'Ka2 << Ka1' read-out, honest shading, no invented ratio. */

import type { Lesson } from '../../../src/data/library/types'

// Seat 4.5 · 'Solubility Product and the Common Ion' · helper family S (fpS / fpS2 / fphysS / ps*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, Q owns pq*, R owns pr*,
//   T owns pt*, U owns pu*), per the chapter contract.

const fpS = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpS2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysS = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const psTxt = (x: number, y: number, s: string, size = 13, color = fpS.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpS2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const psLine = (x1: number, y1: number, x2: number, y2: number, color = fpS.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const psBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const psCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const psArrow = (x1: number, y1: number, x2: number, y2: number, color = fpS.ink, w = 1.8, dash = ''): string =>
  psLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const psDot = (cx: number, cy: number, fill = fpS.orange): string => psCircle(cx, cy, 4.5, fill)
const psPoly = (points: string, stroke: string, w = 2.4, dash = ''): string =>
  `<polyline points="${points}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const psAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  psArrow(x0, y0, x1, y0, fpS.ink, 1.6) + psArrow(x0, y0, x0, y1, fpS.ink, 1.6) +
  psTxt(x1 + 34, y0 + 4, labelX, 13, fpS.ink, 'middle') +
  psTxt(x0 - 30, y1 - 14, labelY, 13, fpS.ink, 'middle')

/* Figure 1 geometry — the converter map: hub box (24,216,150×64); four branch boxes 400×92 at x=220,
 * rows y 40/146/252/358; census arrows fan from the hub's right edge (174,248) to each box's left edge,
 * living only in the clear strip x 174→220 — no line touches any text. */

/* Figure 2 geometry — the census bars: baseline x=150, 26 px per decade counting up from 10⁻¹⁹;
 * bar ends 177.1 (Hg₂Cl₂), 235.8 (PbCrO₄), 356.7 (Mg(OH)₂), 373.6 (CaF₂), 430.8 (CuBr), 491.0 (Ca(OH)₂);
 * value labels in the fixed column at x=540; axis at y=310 with ticks every two decades. */

/* Figure 3 geometry — the Q gauge: track 80→560 on log(Q÷Ksp) at 120 px per decade, balance point x=320;
 * the AgCl-mix needle at x=535.5 (Q÷Ksp = 62.5, log = 1.796); verdict chips 150 wide at y=236. */

/* Figure 4 geometry — the suppression bars: baseline x=150, 80 px per decade counting up from 10⁻⁹;
 * pure-water bar ends 478.0 (log s = −4.90), NaCl bar ends 166.3 (log s = −8.80);
 * the dashed drop runs at x=478, the return arrow at y=224, carrying the 7900× read-out. */

/* Solution figure S1 geometry — the Ca(OH)₂ cube-root walk: four boxes 340×60 at x=150, y 44/138/232/326,
 * chained by arrows at x=320; numbered badges r=10.5 on the light disc at x=128. */

/* Solution figure S2 geometry — the Mg(OH)₂ pH-register walk: five boxes 360×56 at x=140, y 40/122/204/286/368,
 * chained by arrows at x=320; numbered badges r=10.5 on the light disc at x=118. */

import type { Lesson } from '../../../src/data/library/types'

// Seat 4.6 · 'Salt Hydrolysis Priced' · helper family T (fpT / fpT2 / fphysT / pt*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, Q owns pq*,
//   R owns pr*, S owns ps*, U owns pu*), per the chapter contract.

const fpT = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpT2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysT = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const ptTxt = (x: number, y: number, s: string, size = 13, color = fpT.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpT2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const ptLine = (x1: number, y1: number, x2: number, y2: number, color = fpT.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const ptBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const ptCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const ptArrow = (x1: number, y1: number, x2: number, y2: number, color = fpT.ink, w = 1.8, dash = ''): string =>
  ptLine(x1, y1, x2, y2, color, w, dash) + ptCircle(x2, y2, 3.5, color)
const ptDot = (cx: number, cy: number, fill = fpT.orange): string => ptCircle(cx, cy, 4.5, fill)
const ptAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  ptArrow(x0, y0, x1, y0, fpT.ink, 1.6) + ptArrow(x0, y0, x0, y1, fpT.ink, 1.6) +
  ptTxt(x1 + 30, y0 + 4, labelX, 13, fpT.ink, 'middle') +
  ptTxt(x0 - 28, y1 - 14, labelY, 13, fpT.ink, 'middle')

/* Figure 1 geometry — the four-family map: a 2×2 grid (cation strong/weak × anion strong/weak),
 * each cell carrying its verdict chip (neutral pH 7 / basic / acidic / decided by Ka vs Kb). */

/* Figure 2 geometry — the acetic-salt walk: four chained boxes Kh = Kw/Ka = 5.75e-10 →
 * h = √(Kh/c) = 7.58e-5 → [OH⁻] = c·h = 7.58e-6 → pOH 5.12 → pH 8.88. */

/* Figure 3 geometry — the closed-form strip: pH = 7 + ½(pKa + log c) derivation anatomy,
 * the three inputs (7, 4.759, −1) combining to 8.879 with the h-route value beside it. */

/* Figure 4 geometry — the NH₄CN verdict: a Ka-vs-Kb see-saw, Kb(NH₃) 1.8e-5 tipping against
 * Ka(HCN) 4.9e-10, the verdict chip 'basic' at the heavy end. */

/* Solution figure S1 geometry — the 0.10 M NH₄Cl walk: the cation ladder Ka(NH₄⁺) 5.6e-10 →
 * [H⁺] = √(Ka·c) = 7.48e-6 → pH 5.126, licence note. */

/* Solution figure S2 geometry — the family census table construction: the 2×2 grid filled with
 * named salts (NaCl, CH₃COONa, NH₄Cl, NH₄CN) and their priced pH registers. */

import type { Lesson } from '../../../src/data/library/types'

// Seat 4.7 · 'Strength of Binary Acids and Oxyacids' · helper family U (fpU / fpU2 / fphysU / pu*)
// — names disjoint from every sibling seat's helpers (O owns po*, P owns pp*, Q owns pq*,
//   R owns pr*, S owns ps*, T owns pt*), per the chapter contract.

const fpU = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpU2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysU = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const puTxt = (x: number, y: number, s: string, size = 13, color = fpU.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpU2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const puLine = (x1: number, y1: number, x2: number, y2: number, color = fpU.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const puBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const puCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const puArrow = (x1: number, y1: number, x2: number, y2: number, color = fpU.ink, w = 1.8, dash = ''): string =>
  puLine(x1, y1, x2, y2, color, w, dash) + puCircle(x2, y2, 3.5, color)
const puDot = (cx: number, cy: number, fill = fpU.orange): string => puCircle(cx, cy, 4.5, fill)
const puAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  puArrow(x0, y0, x1, y0, fpU.ink, 1.6) + puArrow(x0, y0, x0, y1, fpU.ink, 1.6) +
  puTxt(x1 + 30, y0 + 4, labelX, 13, fpU.ink, 'middle') +
  puTxt(x0 - 28, y1 - 14, labelY, 13, fpU.ink, 'middle')

/* Figure 1 geometry — the group ladder: HF → HCl → HBr → HI seated left to right on a strength
 * axis, the bond-energy arrow falling as the H–A bond weakens down the group; the labels carry
 * the honest census (HF 3.5e-4 pinned; HCl/HBr/HCarried as the trend, not numbers). */

/* Figure 2 geometry — the period ladder: CH₄ → NH₃ → H₂O → HF with polarity chips rising;
 * the polarity argument (E–H bond polarisation) labels each chip. */

/* Figure 3 geometry — the oxyacid O-count ladder: HClO → HClO₂ → HClO₃ → HClO₄, each rung one
 * more O, the HClO seat marked at Ka 3.0×10⁻⁸ (pKa 7.523) at the weak end; arrow 'strength grows'. */

/* Figure 4 geometry — the strength census strip: the Table 6.6 acids on a log-pKa axis —
 * phenol 9.886 / HCN 9.310 / HClO 7.523 / acetic 4.759 / benzoic 4.187 / HCOOH 3.745 /
 * HF 3.456 / HNO₂ 3.347 — smaller pKa leftward as stronger. */

/* Solution figure S1 geometry — the pKa ordering walk: the eight acids sorted stepwise on the
 * strip with the comparison rule (smaller pKa wins) exercised at each adjacent pair. */

/* Solution figure S2 geometry — the two-competition anatomy: two panels (down-the-group: bond
 * strength wins; across-the-period: polarity wins), each panel's decision chip. */

export const lessonFphys401: Lesson = {
  id: 'pchem-ostwald-dilution',
  number: '4.1',
  title: 'Ostwald’s Dilution Law',
  concepts: ['degree of dissociation α', 'Ostwald dilution law', 'weak-acid approximation', 'the 5% rule', 'quadratic in α', 'pKa ladder', 'NCERT 0.02 M HF register'],
  objectives: [
    'Write the dilution law $K_a = \\frac{c\\alpha^2}{1-\\alpha}$ for a weak monobasic acid and reduce it honestly to $\\alpha = \\sqrt{K_a/c}$ only when the physics allows.',
    'Solve the NCERT 0.02 M HF register end to end: the quadratic $\\alpha^2 + 1.6 \\times 10^{-2}\\alpha - 1.6 \\times 10^{-2} = 0$, α = 0.1187, [H₃O⁺] = 2.375 × 10⁻³ M, pH = 2.624.',
    'Apply the 5% rule as a working test: the approximation held for 0.10 M acetic acid (0.66% error) and failed for 0.02 M HF (6.5% error), and say why in each case.',
    'Convert the Table 6.6 constants to the pKa ladder — HF 3.456, acetic 4.759, HCN 9.310 — and read strength directly off the log scale.',
    'Replay every computed register through the Ostwald form $c\\alpha^2/(1-\\alpha)$ to confirm the constant returns, the professional habit that catches arithmetic slips.',
  ],
  prerequisites: ['pchem-constant-arithmetic', 'pchem-quotient-teller'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'The Acid That Thins Itself' },
    { kind: 'para', text: 'Fill a flask with 0.02 M hydrofluoric acid and the solution looks innocent — a clear, colourless liquid with no drama anywhere. Yet that dilute, harmless-looking liquid holds a live question the strong acids never ask: how much of the HF has actually broken apart into ions? A strong acid answers with “all of it”; a weak acid answers with a fraction, and that fraction is not a fixed property of the acid alone. It depends on how much water the acid sits in. Pour the same acid into ten times more water and the fraction climbs. The number that carries this story is α, the degree of dissociation — the fraction of the original HF molecules that have handed a proton to water and become ions. This lesson builds the law that connects α to the concentration, tests it against the honest registers of NCERT’s equilibrium unit, and marks — with equal care — the exact boundary where its convenient shortcut stops telling the truth.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-1-flask.webp', alt: 'A stoppered conical flask of clear weak acid standing on a laboratory bench beside a rack of glass beakers in soft daylight', caption: 'A stoppered flask of dilute weak acid: nothing about the clear liquid hints whether its molecules are ionized or whole — α is a census only the arithmetic can take.' },
    { kind: 'para', text: 'The photograph is the right place to start because it shows how little the eye can tell. Two flasks on the same bench, both clear, both colourless, could hold a strong acid fully dissociated into ions or a weak acid barely begun dissociating — the liquid itself keeps the secret. The census that distinguishes them is taken by instruments: a pH meter reads the hydrogen-ion concentration, a conductivity bridge counts the ions by how well the solution carries current. Both instruments measure the outcome of dissociation, and both trace back to one number, α. When this lesson computes α = 0.1187 for the 0.02 M HF register, it is taking the census the flask hides — 11.87% of every HF molecule has split into H₃O⁺ and F⁻, and the remaining 88.13% sit intact on the bench, waiting for nothing more than more water to change their minds.' },
    { kind: 'para', text: 'Why should dilution move the census at all? The dynamic picture from the last chapter supplies the intuition. In the flask, two opposing processes run at once: HF molecules hand protons to water, and H₃O⁺ and F⁻ ions collide and recombine. Dilution with water does something asymmetric — it spreads the ions apart, making it harder for them to find each other and recombine, while the intact HF molecules keep meeting water molecules just as before. The forward hand-off barely notices the dilution; the reverse reunion is crippled by it. So the balance shifts: at lower concentration the forward direction wins a bigger share of the traffic, and α climbs. This is Ostwald’s insight, and the law that follows from it is one of the oldest quantitative results in physical chemistry — older than the equilibrium constant formalism it now rests on.' },
    { kind: 'para', text: 'The cleanest way to see the census is to contrast the two acid families directly, because the contrast is what the laboratory instruments actually report. Drop a strong acid — HCl, the classic — into water and every single molecule hands over its proton: the census reads α = 1 by definition, the flask holds no intact HCl to speak of, and the hydrogen-ion concentration is just the formal concentration c. The dilution law has nothing to say; there is no equilibrium to shift. A weak acid is the opposite story: at every instant a definite fraction of its molecules holds its proton back, that fraction responds to the preparation, and the flask is a genuine three-species mixture — intact HA, hydrated H₃O⁺, the conjugate base A⁻ — whose proportions the equilibrium law governs. This is why the whole chapter’s machinery exists: strong registers need no bookkeeping beyond a mole census, weak registers are negotiations, and the dilution law is the treaty that prices them. The instruments agree without being told: a conductivity bridge reads the strong acid near its limiting value at every dilution, while the weak acid’s conductance climbs steadily as dilution walks α uphill — the two curves on the bridge’s dial are the two families drawn in ink.' },
    { kind: 'para', text: 'Ostwald’s own instrument deserves its paragraph, because it shows how the law was first verified without a single pH meter. He measured the conductivity of weak-acid solutions at a ladder of dilutions and took the ratio of each reading to the limiting conductivity at infinite dilution — the value reached when every molecule is ionized and nothing is left to ionize. That ratio, he argued, IS α: the fraction of the current-carrying ions actually present against the total possible. Feeding those measured α values into the dilution law returned stable Ka values for each acid across the whole dilution ladder — the law’s first quantitative confirmation, and the reason conductivity cells lined the walls of every physical chemistry laboratory for the next half-century. The modern lesson reads the same law through pH instead of conductance, but the cross-check survives: any α you compute from the dilution law should predict the conductance ratio, and any conductance ratio should predict the pH, and when the three disagree one of the three computations has a slip in it.' },
    { kind: 'callout', tone: 'insight', title: 'Dilution walks α uphill', text: 'The counter-intuitive core of this lesson: diluting a weak acid makes it a STRONGER weak acid, in the α sense. Halve the concentration and α climbs by a factor of √2; dilute tenfold and α climbs by √10 ≈ 3.16. The acid ionizes more completely the thinner it gets — because its own ions, the recombining partners, have been scattered by the extra water. The hydrogen-ion CONCENTRATION still falls on dilution (fewer ions per litre), but the FRACTION ionized rises. Both statements are true at once, and confusing them is the classic examination wreck.' },
    { kind: 'heading', text: 'Writing the Law: From Ka to α' },
    { kind: 'para', text: 'Set the register up the NCERT way, with the ICE bookkeeping made explicit. A weak monobasic acid HA at formal concentration c hands a proton to water: $\\mathrm{HA + H_2O \\rightleftharpoons H_3O^+ + A^-}$. Start with c of HA and zero ions; let a fraction α dissociate; the equilibrium concentrations are [HA] = c(1 − α), [H₃O⁺] = cα, [A⁻] = cα. Feed these into the definition of the ionization constant: $K_a = \\frac{[\\mathrm{H_3O^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]} = \\frac{(c\\alpha)(c\\alpha)}{c(1-\\alpha)}$. One cancellation collapses the fraction: $K_a = \\frac{c\\alpha^2}{1-\\alpha}$. This is Ostwald’s dilution law in its exact form — one equation binding the three quantities that matter: the acid’s strength Ka, the solution’s concentration c, and the dissociation fraction α. Every register in this lesson is this equation wearing different numbers.' },
    { kind: 'para', text: 'The exact form is a quadratic in α, and solving quadratics for every weak acid would be tedious — which is where the famous shortcut enters. When α is small, the 1 − α in the denominator is nearly 1, and the law collapses to $K_a \\approx c\\alpha^2$, hence $\\alpha \\approx \\sqrt{K_a/c}$. This is the working formula of a thousand examination solutions, and it is honest ONLY when α is genuinely small. How small is the register the whole profession has settled on: if α stays below 0.05 — five percent of the acid dissociated — the error of the shortcut stays tolerable, and this working threshold is called the 5% rule. The rule is not a law of nature; it is a validity licence, and this lesson will price exactly what the licence costs when it is honoured and what it costs when it is forged. The honest habit is to solve the quadratic when in doubt — it is four extra lines — and to reach for the shortcut only when the register earns it.' },
    { kind: 'para', text: 'It pays to notice what the shortcut encodes before using it. Written as $\\alpha = \\sqrt{K_a/c}$, the formula separates the two influences cleanly: Ka belongs to the acid (a fixed molecular property at a given temperature), c belongs to the preparation (whatever the bench worker chose to weigh out). Strength in the numerator, dilution in the denominator — so α grows with the acid’s intrinsic strength and with dilution, exactly as the dynamic picture demands. The square root is the quiet surprise: halve the concentration and α does not halve, it multiplies by √2. The response is always gentler than the insult, a sub-linear law that the first figure will make visible. And the same formula rearranged gives the practical working horse of weak-acid arithmetic, the hydrogen-ion estimate $[\\mathrm{H_3O^+}] = c\\alpha = \\sqrt{K_a\\,c}$ — the expression the next lesson’s pH families will use a hundred times.' },
    { kind: 'figure', caption: 'the α-vs-c ladder for acetic acid (Ka = 1.74 × 10⁻⁵): dilute the acid and the ionized fraction climbs along the √c curve — 0.0132 at 0.10 M, 0.0295 at 0.02 M, 0.0933 at 0.002 M — with the 5% rule line drawn where the shortcut’s licence ends.', svg: fphysO(640, 400, 'Curve of degree of dissociation alpha rising as concentration falls for acetic acid at three concentrations with the five percent rule line', [
      poTxt(320, 28, 'dilution walks α uphill: the acetic family, Ka = 1.74×10⁻⁵', 15, fpO.ink, 'middle', '700'),
      poAxis(110, 330, 580, 70, 'c (mol L⁻¹, log)', 'α'),
      poLine(110, 200, 580, 200, fpO.amber, 1.6, '6 6'),
      poTxt(575, 214, 'α = 0.05 — the 5% rule line', 12, fpO.amber, 'end'),
      poLine(140, 70, 200, 130, fpO.teal, 2.4),
      poLine(200, 130, 280, 215, fpO.teal, 2.4),
      poLine(280, 215, 400, 268, fpO.teal, 2.4),
      poLine(400, 268, 560, 296, fpO.teal, 2.4),
      poCircle(490, 296, 6, fpO.white, fpO.orange, 2.4),
      poTxt(490, 320, '0.10 M: α = 0.0132', 12.5, fpO.orange, 'middle', '700'),
      poCircle(330, 257, 6, fpO.white, fpO.orange, 2.4),
      poTxt(330, 281, '0.02 M: α = 0.0295', 12.5, fpO.orange, 'middle', '700'),
      poCircle(170, 87, 6, fpO.white, fpO.orange, 2.4),
      poTxt(170, 111, '0.002 M: α = 0.0933', 12.5, fpO.orange, 'middle', '700'),
      poTxt(320, 366, 'tenfold dilution → α climbs ×3.16 (√10) — the square root tames the insult', 12.5, fpO.tealInk, 'middle'),
      poTxt(320, 388, 'the 0.002 M point crosses the 5% line: the shortcut’s licence is expiring', 12.5, fpO.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 plots the acetic family across a hundred-fold dilution range, and the shape is the lesson. At 0.10 M the acid sits far below the 5% line with α = 0.0132 — barely one percent of its molecules ionized, the shortcut fully licensed. At 0.02 M the census has risen to α = 0.0295, still under the line but visibly climbing. At 0.002 M the acid crosses the line entirely, α = 0.0933: nearly one molecule in ten is now ionized, and the shortcut that ignores the 1 − α denominator is no longer innocent. The curve’s flattening shape is the √ law itself — each tenfold dilution lifts α by 3.16, never by 10, so the climb decelerates even as it continues. The dashed amber line is not decoration; it is the licence boundary, and every register this lesson prices will be judged against it.' },
    { kind: 'heading', text: 'The Quadratic Register: NCERT’s 0.02 M HF' },
    { kind: 'para', text: 'Now the law earns its keep on NCERT’s own worked register — problem 6.18 of the equilibrium unit, quoted here with the honest refinement the pin engine carries. Hydrofluoric acid, Ka = 3.2 × 10⁻⁴ (the problem’s stated constant), at c = 0.02 M. The ICE table runs: initial 0.02 of HF and zero ions; change −0.02α of HF, +0.02α of each ion; equilibrium 0.02(1 − α) of HF and 0.02α of H₃O⁺ and F⁻. Substituting into the mass-action definition gives the dilution law directly: $3.2 \\times 10^{-4} = \\frac{0.02\\,\\alpha^2}{1-\\alpha}$. Clear the fraction and divide through by 0.02, and the quadratic the NCERT text prints appears: $\\alpha^2 + 1.6 \\times 10^{-2}\\,\\alpha - 1.6 \\times 10^{-2} = 0$. Notice what the division bought us — the coefficient 1.6 × 10⁻² is nothing but Ka/c, the strength-to-dilution ratio that alone decides the answer.' },
    { kind: 'para', text: 'The quadratic formula finishes the register. With $k = 1.6 \\times 10^{-2}$, the roots are $\\alpha = \\frac{-k + \\sqrt{k^2 + 4k}}{2}$: the discriminant is $k^2 + 4k = 0.064256$, its square root 0.2535, and the two roots land at α = 0.1187 and α = −0.1347. The negative root describes minus thirteen percent of the acid dissociated — ions unmaking themselves before existing — and is rejected exactly as the last chapter’s negative roots were rejected: on physical grounds, with the reason stated. The honest root is α = 0.1187: nearly 12% of all the HF in the flask has ionized. The species census follows at once — [H₃O⁺] = [F⁻] = cα = 0.02 × 0.1187 = 2.375 × 10⁻³ M, and [HF] = c(1 − α) = 0.02 × 0.8813 = 1.76 × 10⁻² M. The pH of the flask is −log(2.375 × 10⁻³) = 2.624. The NCERT text prints its own rounded reading — α ≈ 0.12, [H₃O⁺] ≈ 2.4 × 10⁻³ M, pH 2.62 — the same register one rounding step earlier; our refinement keeps four figures because the comparison to the shortcut that follows lives in the third decimal.' },
    { kind: 'example', title: 'The 0.02 M HF register, end to end', steps: ['Set the law: Ka = 3.2 × 10⁻⁴, c = 0.02 M; the ICE census gives $3.2 \\times 10^{-4} = \\frac{0.02\\,\\alpha^2}{1-\\alpha}$.', 'Rearrange: dividing by 0.02 turns the register into the printed quadratic $\\alpha^2 + 1.6 \\times 10^{-2}\\alpha - 1.6 \\times 10^{-2} = 0$, with k = Ka/c = 1.6 × 10⁻².', 'Solve: $\\alpha = \\frac{-0.016 + \\sqrt{0.064256}}{2} = 0.1187$; the root −0.1347 is rejected as physically meaningless.', 'Take the census: [H₃O⁺] = [F⁻] = 0.02 × 0.1187 = 2.375 × 10⁻³ M and [HF] = 1.76 × 10⁻² M.', 'Read the flask: pH = −log(2.375 × 10⁻³) = 2.624, against the NCERT printed roundings α ≈ 0.12 and pH 2.62.'] },
    { kind: 'para', text: 'Now hold the shortcut against this register, because the comparison is the whole point of the exercise. The shortcut says $\\alpha = \\sqrt{K_a/c} = \\sqrt{1.6 \\times 10^{-2}} = 0.1265$ — one clean square root, no quadratic. Against the true α = 0.1187, the shortcut overshoots by 0.0078, an error of 6.5% of the true value. The 5% rule asked whether α would stay below 0.05; it does not — the true α is 0.1187, far past the line — and the measured error confirms the licence has lapsed: 6.5% is past any honest tolerance. Figure 2 draws the two bars side by side so the overshoot can be seen rather than merely computed. The moral is not that the shortcut is forbidden; it is that at this register the shortcut lies by enough to matter — and the quadratic was four honest lines away.' },
    { kind: 'figure', caption: 'the shortcut against the truth for 0.02 M HF: the quadratic bar at α = 0.1187 and the shortcut bar at α = 0.1265, with the 6.5% overshoot arrowed — the 5% rule fails, the quadratic is the honest route.', svg: fphysO(640, 400, 'Bar comparison of quadratic alpha 0.1187 against shortcut alpha 0.1265 for the 0.02 molar hydrofluoric acid register', [
      poTxt(320, 28, 'two routes to α at 0.02 M HF: exact quadratic vs the √ shortcut', 15, fpO.ink, 'middle', '700'),
      poLine(100, 300, 560, 300, fpO.ink, 1.6),
      poBox(150, 181.3, 110, 118.7, fpO.panel, fpO.teal),
      poTxt(205, 169, 'α = 0.1187', 14, fpO.tealInk, 'middle', '700'),
      poTxt(205, 324, 'quadratic (exact)', 12, fpO.tealInk),
      poBox(370, 173.5, 110, 126.5, fpO.panel2, fpO.amber),
      poTxt(425, 161, 'α = 0.1265', 14, fpO.amber, 'middle', '700'),
      poTxt(425, 324, 'shortcut √(Ka/c)', 12, fpO.amber),
      poArrow(265, 165, 365, 165, fpO.red, 2),
      poTxt(320, 146, '+0.0078 — a 6.5% overshoot', 13, fpO.red, 'middle', '700'),
      poTxt(320, 352, 'the true α = 0.1187 already sits past the 0.05 licence line —', 12.5, fpO.ink, 'middle'),
      poTxt(320, 376, 'and the shortcut’s extra 0.0078 is the price of ignoring 1 − α', 12.5, fpO.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 is worth one more read than its bars suggest, because it locates the error physically. The shortcut’s entire sin is dropping the factor (1 − α) from the denominator. At α = 0.1187 that factor is 0.8813 — the shortcut pretends the denominator is 1 when the flask says 0.88, an 11% mis-statement of the denominator that propagates into the roughly 6.5% overshoot of the answer. The exact replay makes the same point from the other side: feed the shortcut’s α = 0.1265 back into the honest Ostwald form $c\\alpha^2/(1-\\alpha)$ and it returns 3.66 × 10⁻⁴ against the registered Ka of 3.2 × 10⁻⁴ — a 14% miss in the constant itself. The quadratic route, by contrast, replays exactly: $0.02 \\times 0.1187^2/(1 - 0.1187) = 3.2 \\times 10^{-4}$, the registered constant to its last digit. That replay discipline — always feed your answer back through the law — is the professional habit this chapter keeps exercising.' },
    { kind: 'para', text: 'The works-side register deserves its own end-to-end walk, because it shows the quadratic and the shortcut arriving at the same destination by different roads. Acetic acid at 0.10 M, Ka = 1.74 × 10⁻⁵: the exact route sets $1.74 \\times 10^{-5} = \\frac{0.10\\,\\alpha^2}{1-\\alpha}$, which rearranges to $\\alpha^2 + 1.74 \\times 10^{-4}\\,\\alpha - 1.74 \\times 10^{-4} = 0$. The quadratic formula gives $\\alpha = \\frac{-1.74 \\times 10^{-4} + \\sqrt{(1.74 \\times 10^{-4})^2 + 4 \\times 1.74 \\times 10^{-4}}}{2}$ — and the discriminant is numerically a hair above 4 × 1.74 × 10⁻⁴, because the shortcut’s discarded k² term here is 3 × 10⁻⁸, five hundred times smaller than the leading term. The root lands at α = 0.013105 against the shortcut’s 0.0132: a 0.66% disagreement, invisible at any laboratory decimal. The hydrogen-ion census follows as 1.31 × 10⁻³ M either way, and the pH reads 2.88. This is what a register looks like when the licence is honoured: the shortcut is not merely permitted but PROFESSIONAL — spending four lines on the quadratic to move the third decimal is diligence wasted, and knowing that is as much a skill as solving the quadratic itself.' },
    { kind: 'para', text: 'One more variable belongs in the honest census, and the chapter’s first lesson already taught it: temperature. The dilution law carries Ka, and Ka is renegotiated at every new temperature — ionization is a reaction with its own enthalpy, so heating the flask shifts the constant and with it α. The direction is readable from the thermodynamics the earlier chapters priced: for most weak acids the ionization is mildly endothermic, so warming pushes the ionization forward and α climbs at fixed concentration. The effect is real but gentle at the registers this chapter uses — a few kelvin around room temperature move the third decimal, not the first — which is why every constant in this lesson carries its temperature silently at 298 K and every register reads as if the flask sat in a thermostatted bath. But the habit of stating the temperature belongs in every quotation, because at larger excursions the licence check itself moves: the 5% line does not travel, yet Ka does, and a register honest at 298 K can drift toward the edge on a summer bench.' },
    { kind: 'heading', text: 'The 5% Rule, Priced on Both Sides' },
    { kind: 'para', text: 'A rule deserves a census of its own, and the honest one prices the shortcut’s error on registers where it works as well as where it fails. The works side first: 0.10 M acetic acid, Ka = 1.74 × 10⁻⁵ from Table 6.6. The shortcut gives $\\alpha = \\sqrt{1.74 \\times 10^{-5}/0.10} = \\sqrt{1.74 \\times 10^{-4}} = 0.0132$. The quadratic refines it to α = 0.013105 — and the error is 0.66%, comfortably inside any tolerance. Here the shortcut is not merely convenient but honest: α sits deep below the 0.05 line, the factor (1 − α) is 0.9869, and ignoring it costs two-thirds of one percent. The pH this register produces — −log(1.32 × 10⁻³) ≈ 2.88 — is the figure the next lesson’s pH families will carry forward as the weak-acid family seat. Between the two lies the middle ground: 0.10 M HF runs the shortcut to α = 0.0592 against a quadratic truth of 0.0574, an error of 3.0% — inside the licence, but visibly closer to its edge.' },
    { kind: 'derivation', title: 'Why the error is α/2 — the licence bound made quantitative', statement: 'The shortcut drops the factor (1 − α) from the denominator; its relative error is approximately α/2, which is why the 0.05 licence line keeps the error near 2.5%.', steps: [{ label: 'Write both routes', explanation: 'The exact law rearranges to $\\alpha^2 + k\\alpha - k = 0$ with $k = K_a/c$; the shortcut skips the middle term and returns $\\alpha_0 = \\sqrt{k}$.', formula: '\\alpha^2 + k\\alpha - k = 0,\\quad \\alpha_0 = \\sqrt{k}' }, { label: 'Compare the two roots', explanation: 'For small k the exact root exceeds the shortcut root by very nearly $\\alpha/2$ — the first-order correction of the quadratic formula, the discarded k² term halved against the leading term.', formula: '\\alpha - \\alpha_0 \\approx \\frac{k^2}{2\\sqrt{k}} = \\frac{\\alpha}{2}' }, { label: 'Read the bound', explanation: 'Relative error ≈ α/2 × 100%. At α = 0.05 the predicted error is 2.5% — comfortably honest — while at α = 0.12 the prediction is 6%, and the measured 6.5% at the 0.02 M register agrees to rounding. The licence line encodes the error, not a superstition.', formula: '\\text{error} \\approx \\frac{\\alpha}{2} \\times 100\%' }, { label: 'Audit against the table', explanation: 'The works register: α = 0.0132 predicts 0.66% — the measured error is exactly 0.66%. The middle registers predict 1.45% and 2.9% against measured 1.44% and 3.0%. The bound is honest to first order across the whole table.', formula: '' }], result: 'the 5% rule is the α/2 error bound in disguise — honouring it keeps the shortcut within about 2.5% of the truth' },
    { kind: 'para', text: 'The derivation repays a careful read because it converts the 5% rule from folklore into arithmetic. The shortcut’s whole offence is dropping the middle term of the quadratic, and the size of that term relative to the leading one is exactly what the quadratic formula’s first-order correction prices: half the discarded piece. Since the discarded piece is roughly α² worth of root, the error lands near α/2 — which at the licence boundary of 0.05 is 2.5%, a genuinely tolerable miss, and at the 0.02 M register’s α = 0.12 is 6%, matching the measured overshoot to rounding. Every row of the error table above can now be PREDICTED before it is computed: read α, halve it, and you have the shortcut’s expected miss. The reverse reading is the one to carry into the examination hall: if your register’s α is unknown, compute the shortcut first and halve it for the expected error — if that predicted error exceeds 5%, the shortcut has convicted itself and the quadratic must follow.' },
    { kind: 'para', text: 'There is also an inverse route worth naming, because laboratory work usually arrives from it: reading α from a measured pH instead of computing it from Ka. The 0.02 M flask reads pH 2.624 on the meter, which is [H₃O⁺] = 2.375 × 10⁻³ M; dividing by the formal concentration gives α = 0.1187 directly — no quadratic, no shortcut, no licence question. The dilution law then runs in REVERSE as a strength meter: feed the measured α and the known c back into $K_a = \\frac{c\\alpha^2}{1-\\alpha}$ and the constant returns 3.2 × 10⁻⁴. This inverse register is how Ka values were first measured for the Table 6.6 census — every constant in this chapter’s ladder was once the OUTPUT of exactly this loop: pH measured, α divided out, Ka replayed. The forward route predicts the flask; the inverse route measures the acid; the dilution law is the hinge both directions turn on.' },
    { kind: 'table', caption: 'The 5% rule priced across four registers — every error computed from the quadratic truth', head: ['Register', 'Ka', 'α (quadratic)', 'α (shortcut)', 'Error', 'Verdict'], rows: [['0.10 M acetic', '1.74 × 10⁻⁵', '0.013105', '0.0132', '0.66%', 'the rule HOLDS — shortcut honest'], ['0.02 M acetic', '1.74 × 10⁻⁵', '0.02908', '0.0295', '1.44%', 'the rule HOLDS'], ['0.10 M HF', '3.5 × 10⁻⁴', '0.0574', '0.0592', '3.0%', 'the rule HOLDS, near the edge'], ['0.02 M HF', '3.2 × 10⁻⁴', '0.1187', '0.1265', '6.5%', 'the rule FAILS — solve the quadratic']] },
    { kind: 'figure', caption: 'the 5% rule gauge: the shortcut’s error seated on one axis — 0.66%, 1.44%, 3.0% safely left of the 5% line, 6.5% past it — with the failing register flagged.', svg: fphysO(640, 340, 'Gauge of shortcut error for four registers against the five percent rule line with one register past the line', [
      poTxt(320, 28, 'the 5% rule gauge: how far the shortcut misses the truth', 15, fpO.ink, 'middle', '700'),
      poLine(110, 200, 570, 200, fpO.ink, 1.6),
      poLine(395, 140, 395, 240, fpO.amber, 2, '6 5'),
      poTxt(395, 128, 'the 5% line', 12.5, fpO.amber, 'middle'),
      poCircle(156, 200, 6, fpO.white, fpO.green, 2.4),
      poTxt(156, 244, '0.10 M acetic', 12, fpO.green, 'middle', '700'),
      poTxt(156, 262, 'error 0.66%', 12, fpO.ink),
      poCircle(199, 200, 6, fpO.white, fpO.green, 2.4),
      poTxt(199, 160, '0.02 M acetic', 12, fpO.green, 'middle', '700'),
      poTxt(199, 142, 'error 1.44%', 12, fpO.ink),
      poCircle(285, 200, 6, fpO.white, fpO.teal, 2.4),
      poTxt(285, 244, '0.10 M HF', 12, fpO.tealInk, 'middle', '700'),
      poTxt(285, 262, 'error 3.0%', 12, fpO.ink),
      poCircle(478, 200, 6, fpO.white, fpO.red, 2.4),
      poTxt(478, 160, '0.02 M HF', 12, fpO.red, 'middle', '700'),
      poTxt(478, 142, 'error 6.5%', 12, fpO.ink),
      poTxt(200, 300, 'shortcut licensed:', 12.5, fpO.green, 'middle'),
      poTxt(470, 300, 'shortcut unlicensed:', 12.5, fpO.red, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 3 turns the table into a single picture, and the picture carries the verdict the examination hall wants: the 5% line is not a suggestion but a working boundary with real registers on both sides. Three of the four census points sit left of the line — the shortcut’s error there is between half a percent and three percent, the kind of slip no examiner marks — and one sits right of it, where the honest quadratic and the lazy shortcut part company by enough to change the third decimal of every downstream number. Note the pattern in which registers fail: it is the combination of a LARGE Ka with a SMALL c that breaks the licence — strength in the numerator, dilution in the denominator, both pushing α upward together. A weak acid at high concentration earns the shortcut effortlessly; a stronger acid diluted thin never does.' },
    { kind: 'callout', tone: 'warn', title: 'The 5% rule is a licence, not a law', text: 'The shortcut α = √(Ka/c) is a derivable approximation, not an identity — it smuggles in the assumption that 1 − α ≈ 1. State the licence check in your write-up: if the computed α lands past 0.05, the shortcut is void and the quadratic must be solved. At the 0.02 M HF register the shortcut’s α = 0.1265 overshoots the true 0.1187 by 6.5% — and the whole downstream census ([H₃O⁺], pH) inherits the overshoot. Examiners mark the stated check; calculators do not run it for you.' },
    { kind: 'heading', text: 'pKa: the Ladder in Log Form' },
    { kind: 'para', text: 'Constants like 3.5 × 10⁻⁴ and 4.9 × 10⁻¹⁰ are honest but clumsy to compare — the eye struggles to rank numbers that differ by six orders of magnitude. The working solution is the same one pH applied to hydrogen-ion concentrations: take the negative logarithm. Define $pK_a = -\\log K_a$, and every acid takes one seat on a single ladder. The Table 6.6 census converts cleanly: HF, Ka = 3.5 × 10⁻⁴, takes pKa = 3.456; acetic acid, Ka = 1.74 × 10⁻⁵, takes pKa = 4.759; HCN, Ka = 4.9 × 10⁻¹⁰, takes pKa = 9.310. The reading rule runs backwards from what the number suggests: SMALLER pKa means LARGER Ka means the stronger acid. HF at 3.456 is the strongest of the three, acetic at 4.759 stands in the middle, HCN at 9.310 is by far the weakest — a factor of nearly 10⁶ in Ka compressed into a gap of six pKa units.' },
    { kind: 'figure', caption: 'the pKa strip from the Table 6.6 census: HF 3.456, acetic 4.759, HCN 9.310 — smaller pKa reads leftward as stronger acid, with each Ka riding its seat.', svg: fphysO(640, 320, 'Logarithmic pKa strip seating hydrofluoric acetic and hydrogen cyanide acids from strong to weak', [
      poTxt(320, 28, 'the pKa ladder: strength runs right to left', 15, fpO.ink, 'middle', '700'),
      poLine(110, 180, 570, 180, fpO.ink, 1.6),
      poArrow(320, 180, 150, 180, fpO.red, 2),
      poTxt(200, 164, 'stronger (Ka grows)', 12, fpO.red, 'middle', '700'),
      poTxt(430, 164, 'weaker (Ka shrinks)', 12, fpO.tealInk, 'middle', '700'),
      poCircle(158.8, 180, 7, fpO.white, fpO.orange, 2.4),
      poTxt(158.8, 206, 'HF', 13, fpO.orange, 'middle', '700'),
      poTxt(158.8, 224, 'pKa 3.456', 12, fpO.ink),
      poTxt(158.8, 242, 'Ka 3.5×10⁻⁴', 12, fpO.ink),
      poCircle(240.8, 180, 7, fpO.white, fpO.amber, 2.4),
      poTxt(240.8, 206, 'acetic', 13, fpO.amber, 'middle', '700'),
      poTxt(240.8, 224, 'pKa 4.759', 12, fpO.ink),
      poTxt(240.8, 242, 'Ka 1.74×10⁻⁵', 12, fpO.ink),
      poCircle(526.3, 180, 7, fpO.white, fpO.teal, 2.4),
      poTxt(526.3, 206, 'HCN', 13, fpO.tealInk, 'middle', '700'),
      poTxt(526.3, 224, 'pKa 9.310', 12, fpO.ink),
      poTxt(526.3, 242, 'Ka 4.9×10⁻¹⁰', 12, fpO.ink),
      poTxt(320, 292, 'one pKa unit = one factor of 10 in Ka — the ladder compresses a million-fold spread into six steps', 12.5, fpO.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 4 is the strip to carry into every later lesson of this chapter, because the buffers, the pH families and the titration map all live on pKa seats. Two reading habits belong with it. First, the direction: pKa runs OPPOSITE to Ka — a smaller pKa is a stronger acid — and the arrow on the strip is there because every student mis-reads the direction exactly once. Second, the spacing: equal steps on the strip are equal RATIOS of Ka, since the scale is logarithmic. The gap between acetic (4.759) and HF (3.456) is 1.303 units, so acetic is weaker than HF by $10^{1.303} \\approx 20$-fold; the gap from acetic to HCN (9.310) is 4.551 units, a 35,000-fold weakening. The pKa arithmetic will also price conjugate pairs in the next lesson, where the identity pKa + pKb = pKw turns every acid seat into a base seat on the same strip.' },
    { kind: 'table', caption: 'The Table 6.6 census in both currencies, with the 0.10 M hydrogen-ion estimate the shortcut licenses', head: ['Acid', 'Ka (Table 6.6)', 'pKa', '[H₃O⁺] at 0.10 M (√(Ka·c))'], rows: [['HF', '3.5 × 10⁻⁴', '3.456', '5.9 × 10⁻³ M'], ['acetic acid', '1.74 × 10⁻⁵', '4.759', '1.32 × 10⁻³ M'], ['HCN', '4.9 × 10⁻¹⁰', '9.310', '7.0 × 10⁻⁶ M']] },
    { kind: 'callout', tone: 'historical', title: 'Ostwald’s chain of reasoning', text: 'Friedrich Wilhelm Ostwald published the dilution law in 1888, building on the Arrhenius ionization hypothesis of 1887 — the idea that dissolved electrolytes split into ions to a degree that varies with concentration. Measuring conductivity across dilutions, Ostwald showed the dilution law held for weak electrolytes and — crucially — FAILED for strong ones, a failure that awaited the interionic-attraction theories of the 1920s to explain. The dilution law’s valid half became a founding pillar of physical chemistry; Ostwald received the 1909 Nobel Prize in chemistry for catalysis and chemical equilibria. Every weak-acid register in this chapter runs on his 1888 equation.' },
    { kind: 'callout', tone: 'exam', title: 'Quote the register with its licence', text: 'A bare “α = 0.1265” earns half marks at best. The full sentence — “0.02 M HF, Ka = 3.2 × 10⁻⁴ at 298 K: α(quadratic) = 0.1187, [H₃O⁺] = 2.375 × 10⁻³ M, pH = 2.624; the shortcut’s 0.1265 is unlicensed (6.5% error) at this register” — earns full marks, because it carries the concentration, the constant, the route taken, the licence check and the census in one line. Examiners across this chapter’s whole register hunt for exactly those five items; make the sentence a reflex and every weak-acid problem becomes a form to fill in rather than a puzzle to fear.' },
    { kind: 'heading', text: 'The Replay Habit and the Road Ahead' },
    { kind: 'para', text: 'One habit closes the lesson, because it is the one that separates registers that can be trusted from registers that merely look finished. Every computed α should be fed back through the exact Ostwald form: does $c\\alpha^2/(1-\\alpha)$ return the registered Ka? For the honest 0.02 M HF route the replay is exact — $0.02 \\times 0.1187^2 / 0.8813 = 3.2 \\times 10^{-4}$, the registered constant to rounding. For the works-side register the replay also closes: 0.10 × 0.013105² / 0.986895 = 1.74 × 10⁻⁵, the acetic constant. The replay costs one line, needs no new data, and catches every slip of arithmetic, algebra or slot-assignment that the forward computation can hide. Make it reflexive: in this chapter’s exercises and in every examination solution, the last line is the replay line, and an answer that cannot survive it is not an answer yet.' },
    { kind: 'para', text: 'The road ahead runs through α to the quantity the whole chapter is really chasing. The next lesson opens with what α buys directly — the hydrogen-ion concentration $[\\mathrm{H_3O^+}] = c\\alpha = \\sqrt{K_a\\,c}$ — and builds the pH families on it: the strong registers where the acid hands over everything, the weak registers where this lesson’s law sets the census, and the extreme-dilute corner where the water itself joins the bookkeeping and the naive answer turns wrong. The pKa strip of Figure 4 is that lesson’s furniture, the 5% rule is its honesty licence, and the 0.02 M HF quadratic is its worked precedent. Master the three, and the families assemble themselves.' },
    { kind: 'para', text: 'Two widening applications belong in the survey before the road turns. First, polybasic acids — the seat that arrives later in this chapter — run the same law once per proton, each step with its own Ka and its own licence check, and the dilution-law structure survives intact: first the strongest hand-off prices the hydrogen-ion census, then the later steps negotiate their own smaller α values under the same equation. Second, the same law runs in reverse for weak bases: the hydroxide census of ammonia water obeys $K_b = \\frac{c\\beta^2}{1-\\beta}$ in a β of its own, the shortcut and the licence check carry across verbatim, and the conjugate identities of the next lesson tie the two bookkeepings together. The dilution law is thus not a weak-acid curiosity but the general shape of every weak-electrolyte register in the shelf — acids, bases and (as the salt-hydrolysis lesson will price) the ions that salts release into water. One equation, three families, one licence rule; the chapter simply changes the letter on the census each time.' },
    { kind: 'para', text: 'And one register from this lesson deserves a second look before the families arrive, because it quietly teaches the shape of the whole chapter. The 0.10 M HF case — shortcut honest at 3.0% error but near the edge — sits between the acetic world and the 0.02 M failure. Registers do not split cleanly into “shortcut always works” and “shortcut never works”; they slide along a continuum priced by the single ratio Ka/c, with the 5% line drawn where the profession judged the trade-off tips. Every register you will ever meet lands somewhere on that continuum, and this lesson’s gauge tells you which side of the line your register lives on before you compute anything else. That is the dilution law’s real gift: not a formula, but a validity census that tells you which formula to trust.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'For the NCERT 0.02 M HF register (Ka = 3.2 × 10⁻⁴), the shortcut $\\alpha = \\sqrt{K_a/c}$ returns —',
        options: ['0.0119 — the square root taken of the constant alone', '0.1187 — the shortcut is exact at this register', '0.1265 — √(1.6 × 10⁻²), the shortcut’s overshoot past the truth', '1.265 — the shortcut without the 10⁻² scaling'],
        answer: 2,
        explain: 'The ratio Ka/c = 3.2 × 10⁻⁴ / 0.02 = 1.6 × 10⁻², and √(1.6 × 10⁻²) = 0.1265 — the shortcut’s answer, which overshoots the quadratic truth of 0.1187 by 6.5%. The 0.1187 figure belongs to the exact quadratic route, and the other two options garble the arithmetic of the square root.' },
      { q: 'The 5% rule: on which register does the weak-acid shortcut genuinely hold?',
        options: ['0.10 M acetic acid (Ka 1.74 × 10⁻⁵) — the error is 0.66%, far under the line', '0.02 M HF (Ka 3.2 × 10⁻⁴) — the error is 6.5%, comfortably under the line', 'any register at all, because α = √(Ka/c) is an exact identity', '0.002 M acetic acid — dilution makes every shortcut exact'],
        answer: 0,
        explain: 'At 0.10 M acetic the quadratic truth is α = 0.013105 against the shortcut’s 0.0132 — a 0.66% error, deep inside the licence. The 0.02 M HF register fails at 6.5%, the shortcut is an approximation and never an identity, and dilution pushes α UP toward the line rather than making the shortcut safer.' },
      { q: 'The dilution law says what happens to α when a weak acid is diluted tenfold?',
        options: ['α falls by a factor of ten', 'α stays the same — it depends only on Ka', 'α doubles', 'α climbs by a factor of √10 ≈ 3.16'],
        answer: 3,
        explain: 'With α = √(Ka/c), dividing c by 10 divides α by √(1/10) — that is, multiplies it by √10 ≈ 3.16. The ionized fraction rises on dilution because the recombining ions scatter; the square root is why the response is gentler than the tenfold insult. The hydrogen-ion CONCENTRATION still falls, but the FRACTION ionized climbs.' },
      { q: 'The Ostwald replay: with α = 0.1187 and c = 0.02 M, the form cα²/(1 − α) returns —',
        options: ['1.6 × 10⁻² — the printed quadratic coefficient', '2.375 × 10⁻³ — the hydrogen-ion census', '3.2 × 10⁻⁴ — the registered Ka; the replay closes', '2.62 — the pH of the flask'],
        answer: 2,
        explain: 'Feeding the honest root back: 0.02 × (0.1187)² / (1 − 0.1187) = 3.2 × 10⁻⁴, exactly the registered constant — which is the whole point of the replay habit. The 1.6 × 10⁻² figure is the Ka/c ratio (an input, not the replay), 2.375 × 10⁻³ is cα, and 2.62 is the pH — each a different bookkeeping line entirely.' },
      { q: 'Reading the pKa ladder: which acid of the Table 6.6 census is the STRONGEST?',
        options: ['HCN at pKa 9.310 — the largest number is the strongest acid', 'acetic acid at pKa 4.759 — the middle seat', 'they tie — equal spacing means equal strength', 'HF at pKa 3.456 — the smallest pKa carries the largest Ka'],
        answer: 3,
        explain: 'pKa = −log Ka runs OPPOSITE to strength: the smallest pKa is the strongest acid. HF at 3.456 (Ka = 3.5 × 10⁻⁴) beats acetic at 4.759, which beats HCN at 9.310 — a million-fold spread in Ka compressed into six pKa units. Reading pKa as “bigger is stronger” is the classic direction slip this lesson’s strip was drawn to kill.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute α and the pH of 0.05 M HF (Ka = 3.2 × 10⁻⁴) by the shortcut, then decide from the 5% rule whether the shortcut may be trusted.',
          solution: ['Shortcut: $\\alpha = \\sqrt{K_a/c} = \\sqrt{3.2 \\times 10^{-4}/0.05} = \\sqrt{6.4 \\times 10^{-3}} = 0.0800$.', 'Licence check: α = 0.080 sits past the 0.05 line — the shortcut is not licensed here.', 'The quadratic refines: $\\alpha^2 + 6.4 \\times 10^{-3}\\alpha - 6.4 \\times 10^{-3} = 0$ gives α = 0.0766, an error of 4.4% in the shortcut.', 'pH from the honest root: [H₃O⁺] = 0.05 × 0.0766 = 3.83 × 10⁻³ M, pH = 2.42.'],
          answer: 'α(shortcut) = 0.0800 — unlicensed; exact α = 0.0766, pH = 2.42' },
        { q: 'Verify the Ostwald replay for the works-side register: 0.10 M acetic acid with α = 0.013105 (Ka = 1.74 × 10⁻⁵).',
          solution: ['Feed back: $c\\alpha^2/(1-\\alpha) = 0.10 \\times (0.013105)^2 / (1 - 0.013105)$.', 'Numerator: 0.10 × 1.7174 × 10⁻⁴ = 1.7174 × 10⁻⁵.', 'Denominator: 1 − 0.013105 = 0.986895.', 'Divide: 1.7174 × 10⁻⁵ / 0.986895 = 1.74 × 10⁻⁵ — the registered Ka returns.'],
          answer: 'the replay closes: 1.74 × 10⁻⁵, the registered constant' },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the full NCERT 0.02 M HF register: set up the ICE table in α, derive the printed quadratic, solve it, quote the species census and the pH, and reject the negative root with its reason.',
          solution: ['ICE: initial 0.02 of HF; change −0.02α, +0.02α, +0.02α; equilibrium 0.02(1−α), 0.02α, 0.02α.', 'Impose the law: $3.2 \\times 10^{-4} = \\frac{0.02\\alpha^2}{1-\\alpha}$; divide by 0.02: $\\alpha^2 + 1.6 \\times 10^{-2}\\alpha - 1.6 \\times 10^{-2} = 0$.', 'Solve: $\\alpha = \\frac{-0.016 + \\sqrt{0.064256}}{2} = 0.1187$; the root −0.1347 would need negative ions to exist and is rejected on physical grounds.', 'Census: [H₃O⁺] = [F⁻] = 2.375 × 10⁻³ M; [HF] = 0.02 × 0.8813 = 1.76 × 10⁻² M.', 'pH = −log(2.375 × 10⁻³) = 2.624, against the NCERT printed roundings α ≈ 0.12 and pH 2.62.'],
          answer: 'α = 0.1187; [H₃O⁺] = [F⁻] = 2.375 × 10⁻³ M; [HF] = 1.76 × 10⁻² M; pH = 2.624' },
        { q: 'Dilution ladder on acetic acid (Ka = 1.74 × 10⁻⁵): compute α (shortcut) and the honest error at 0.10 M, 0.02 M and 0.002 M, and state where the ladder crosses the 5% licence line.',
          solution: ['At 0.10 M: α = √(1.74 × 10⁻⁴) = 0.0132; the quadratic gives 0.013105 — error 0.66%, licensed.', 'At 0.02 M: α = √(8.7 × 10⁻⁴) = 0.0295; the quadratic gives 0.02908 — error 1.44%, licensed.', 'At 0.002 M: α = √(8.7 × 10⁻³) = 0.0933; the quadratic gives 0.08903 — error 4.77%, inside the line but the α itself now sits past 0.05.', 'Reading: the error grows roughly as √c shrinks — each tenfold dilution multiplies the strain by about 3, and the ladder runs out of licence near the dilute end.'],
          answer: 'α = 0.0132 / 0.0295 / 0.0933 with errors 0.66% / 1.44% / 4.77% — licence expiring at 0.002 M' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full honesty audit of 0.02 M HF: solve the quadratic for α, compute [H₃O⁺] and pH both ways (quadratic and shortcut), quantify the shortcut’s error in α, in pH, and in the replayed constant, and deliver the verdict on which route ships.',
          solution: ['Quadratic: α = 0.1187 → [H₃O⁺] = 2.375 × 10⁻³ M, pH = 2.624.', 'Shortcut: α = 0.1265 → [H₃O⁺] = 2.53 × 10⁻³ M, pH = 2.597.', 'Error in α: (0.1265 − 0.1187)/0.1187 = 6.5% — past the 5% licence line.', 'Error in the replayed constant: feeding 0.1265 into cα²/(1−α) returns 3.66 × 10⁻⁴ against the registered 3.2 × 10⁻⁴ — a 14% miss.', 'Verdict: the shortcut is unlicensed at this register; the quadratic route ships, and the replay confirms it returns the constant exactly.'],
          figures: [{ caption: 'the ICE grid of the 0.02 M HF register — the α bookkeeping that feeds the quadratic, with the equilibrium row carrying the honest census.', svg: fphysO(640, 300, 'ICE grid for the 0.02 molar hydrofluoric acid register with initial change and equilibrium rows', [
            poTxt(320, 28, 'the ICE grid: 0.02 M HF, Ka = 3.2×10⁻⁴', 15, fpO.ink, 'middle', '700'),
            poTxt(120, 78, 'row', 12.5, fpO.tealInk, 'middle', '700'),
            poTxt(210, 78, 'HF', 13, fpO.ink, 'middle', '700'),
            poTxt(340, 78, 'H₃O⁺', 13, fpO.ink, 'middle', '700'),
            poTxt(470, 78, 'F⁻', 13, fpO.ink, 'middle', '700'),
            poLine(80, 92, 560, 92, fpO.ink, 1.6),
            poTxt(120, 122, 'initial', 12.5, fpO.ink, 'middle'),
            poTxt(210, 122, '0.02', 13, fpO.ink, 'middle'),
            poTxt(340, 122, '0', 13, fpO.ink, 'middle'),
            poTxt(470, 122, '0', 13, fpO.ink, 'middle'),
            poLine(80, 140, 560, 140, fpO.sep, 1.4, '5 5'),
            poTxt(120, 172, 'change', 12.5, fpO.ink, 'middle'),
            poTxt(210, 172, '−0.02α', 13, fpO.orange, 'middle'),
            poTxt(340, 172, '+0.02α', 13, fpO.orange, 'middle'),
            poTxt(470, 172, '+0.02α', 13, fpO.orange, 'middle'),
            poLine(80, 190, 560, 190, fpO.sep, 1.4, '5 5'),
            poTxt(120, 222, 'equilibrium', 12.5, fpO.ink, 'middle'),
            poTxt(210, 222, '0.02(1−α)', 13, fpO.tealInk, 'middle', '700'),
            poTxt(340, 222, '0.02α', 13, fpO.tealInk, 'middle', '700'),
            poTxt(470, 222, '0.02α', 13, fpO.tealInk, 'middle', '700'),
            poTxt(320, 268, 'the law reads the equilibrium row: 3.2×10⁻⁴ = 0.02α²/(1−α)', 12.5, fpO.ink, 'middle'),
          ]) }] ,
          answer: 'α = 0.1187, pH = 2.624 (exact) vs pH = 2.597 (shortcut, 6.5% α-error, 14% constant-error) — the quadratic ships' },
        { q: 'Build the quadratic from scratch for 0.02 M HF: start at the mass-action definition, arrive at α² + 1.6 × 10⁻²α − 1.6 × 10⁻² = 0, solve it by the quadratic formula, reject the negative root with its reason, and replay the positive root through the Ostwald form.',
          solution: ['Definition: $K_a = \\frac{(c\\alpha)(c\\alpha)}{c(1-\\alpha)} = \\frac{c\\alpha^2}{1-\\alpha}$ with c = 0.02, Ka = 3.2 × 10⁻⁴.', 'Cross-multiply: 3.2 × 10⁻⁴ (1 − α) = 0.02 α², i.e. 0.02α² + 3.2 × 10⁻⁴α − 3.2 × 10⁻⁴ = 0.', 'Divide by 0.02: $\\alpha^2 + 1.6 \\times 10^{-2}\\alpha - 1.6 \\times 10^{-2} = 0$ — the NCERT printed form.', 'Formula: roots $\\alpha = \\frac{-1.6 \\times 10^{-2} \\pm \\sqrt{(1.6 \\times 10^{-2})^2 + 4 \\times 1.6 \\times 10^{-2}}}{2} = 0.1187$ or −0.1347.', 'Reject: α = −0.1347 demands −13% dissociation, ions unmaking themselves before existing — unphysical. Replay: 0.02 × 0.1187²/0.8813 = 3.2 × 10⁻⁴, the registered Ka.'],
          figures: [{ caption: 'the quadratic as a picture: y = α² + 0.016α − 0.016 crosses zero at α = 0.1187 (the honest root) and at α = −0.1347 (rejected) — one crossing is a flask, the other is nowhere.', svg: fphysO(640, 380, 'Parabola of alpha squared plus 0.016 alpha minus 0.016 crossing zero at alpha equals 0.1187 and minus 0.1347', [
            poTxt(320, 28, 'the 0.02 M HF quadratic as a picture', 15, fpO.ink, 'middle', '700'),
            poTxt(320, 50, 'y = α² + 1.6×10⁻²α − 1.6×10⁻²', 13, fpO.tealInk, 'middle'),
            poLine(90, 240, 560, 240, fpO.sep, 1.4, '6 6'),
            poTxt(552, 256, 'y = 0', 12, fpO.tealInk, 'end'),
            poPoly('100,90 130,152 170,208 220,252 270,278 310,285 350,279 400,258 450,222 490,182 540,120', fpO.teal, 2.4),
            poCircle(126.9, 240, 6, fpO.white, fpO.red, 2.4),
            poTxt(126.9, 264, 'α = −0.1347', 12.5, fpO.red, 'middle', '700'),
            poTxt(126.9, 282, 'rejected', 12, fpO.red),
            poCircle(488.5, 240, 6, fpO.white, fpO.orange, 2.4),
            poTxt(488.5, 208, 'α = 0.1187', 12.5, fpO.green, 'middle', '700'),
            poTxt(488.5, 190, 'the honest root', 12, fpO.green),
            poTxt(320, 330, 'chemistry lives only on the right half of the α line', 12.5, fpO.ink, 'middle'),
            poTxt(320, 354, 'the vertex dips to y = −0.0159 at α = −0.008 — below water, as every quadratic dives', 12, fpO.tealInk, 'middle'),
          ]) }],
          answer: 'α = 0.1187 (the root −0.1347 rejected); the replay returns Ka = 3.2 × 10⁻⁴ exactly' },
      ] },
    ] },
  ],
}

export const lessonFphys402: Lesson = {
  id: 'pchem-ph-families',
  number: '4.2',
  title: 'The pH Families',
  concepts: ['pH and pOH', 'pKw = 14 at 298.15 K', 'strong-acid and strong-base registers', 'the weak-acid pH ladder', 'conjugate pair identities pKa + pKb = pKw', 'the extreme-dilute water correction', 'the NH₄⁺/NH₃ register'],
  objectives: [
    'Run the strong registers without machinery: 0.01 M HCl to pH 2, 0.01 M NaOH to pH 12, and say why no constant is needed.',
    'Seat the weak-acid family on its pH ladder using $[\\mathrm{H_3O^+}] = \\sqrt{K_a\\,c}$ — acetic at 0.10 M to pH 2.880 — with the licence check from the previous lesson attached.',
    'Carry the conjugate identities: pKa + pKb = pKw at 298.15 K, priced on the NCERT problem-6.43 ladder (Kb(F⁻) = 1.47 × 10⁻¹¹, Kb(HCOO⁻) = 5.56 × 10⁻¹¹, Kb(CN⁻) = 2.08 × 10⁻⁶) and on the NH₄⁺/NH₃ register (5.6 × 10⁻¹⁰ × 1.8 × 10⁻⁵ = 1.008 × 10⁻¹⁴).',
    'Solve the extreme-dilute register honestly: 1 × 10⁻⁸ M HCl needs the water correction, $[\\mathrm{H^+}] = (c + \\sqrt{c^2 + 4K_w})/2 = 1.05 \\times 10^{-7}$, pH = 6.979 — the acid never makes anything basic.',
    'Read any pH against the 0-14 thermometer and name the family — strong, weak, neutral, basic — that owns that seat.',
  ],
  prerequisites: ['pchem-ostwald-dilution', 'pchem-phase-rule'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'One Number, Five Families' },
    { kind: 'para', text: 'pH is the most quoted number in chemistry and the least understood. Written as $\\mathrm{pH} = -\\log[\\mathrm{H^+}]$ (with the bracket reading the hydrogen-ion concentration in mol L⁻¹), it compresses ten million-fold ranges of acidity into a strip of fourteen units. But a pH value by itself is like a temperature without knowing whether the thermometer sits in a fever or a furnace: the number means little until you know which FAMILY of solution produced it. A pH of 2 from hydrochloric acid tells one story — every acid molecule has delivered its proton, and the arithmetic was a mole census. A pH of 2.88 from acetic acid at the same order of concentration tells another — a constant negotiated the census, and the dilution law priced it. A pH of 6.98 from an acid diluted almost to nothing tells a third — the water itself entered the ledger and rewrote the answer. This lesson tours the whole map: five families of solution, each with its own route to pH, each leaving its own signature in the arithmetic.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-2-indicator.webp', alt: 'A rack of glass pH indicator vials showing a gradient of colours from red through green to deep blue on a laboratory bench', caption: 'Indicator vials staging the pH scale as colour: each family of solutions lands in its own band — the map this lesson draws in numbers.' },
    { kind: 'para', text: 'The photograph is the oldest face of the map: long before electrodes read pH, chemists read it in colour, dipping indicator solutions into unknown flasks and matching the hue against a chart. Each vial in the rack changes its colour across a band of the scale — red through green to blue — and the bands tile the whole range from 0 to 14. The families this lesson prices occupy those same bands: the strong-acid registers pin the deep-red end, the weak-acid family holds the orange-to-yellow middle, the neutral register sits on the green of pure water, and the basic registers climb through blue to violet. The colours are the signposts; the numbers behind them are what the next four sections build — and one number in the set, the extreme-dilute register, will refuse its naive colour entirely, which is the surprise the lesson saves for its middle act.' },
    { kind: 'para', text: 'One identity rules the whole map from above: the water auto-ionization register, $K_w = [\\mathrm{H_3O^+}][\\mathrm{OH^-}] = 1.0 \\times 10^{-14}$ at 298.15 K. Take negative logarithms of both sides and it becomes the map’s spine: $\\mathrm{p}K_w = \\mathrm{pH} + \\mathrm{pOH} = 14$. Every solution on the strip carries BOTH a pH and a pOH, and they must sum to 14 — a constraint that ties the acid half of the scale to the base half, and converts any hydrogen-ion census into a hydroxide census by one subtraction. Pure water itself sits at the exact centre: 10⁻⁷ M of each ion, pH 7.000 and pOH 7.000. Every register this lesson prices can be checked against the spine — if pH plus pOH lands anywhere but 14 at 298.15 K, the bookkeeping has slipped. The spine is also why the scale runs to fourteen at all: 1 M of hydrogen ion takes pH 0, 1 M of hydroxide takes pOH 0 and pH 14, and the two extremes are the same constraint read from opposite ends.' },
    { kind: 'callout', tone: 'insight', title: 'pH plus pOH is a conservation law', text: 'Treat pH + pOH = 14 the way a physicist treats a conservation law: it holds in EVERY solution on the strip, from battery acid to drain cleaner, at 298.15 K. Compute one and you own the other by subtraction. The identity comes from nothing but pKw = 14 — the water auto-ionization constant — and it quietly powers half the conversions in this chapter: every [OH⁻] is one subtraction and one power of ten away from any [H⁺] you already hold. When an exercise hands you a pH and asks about the hydroxide side, do not recompute anything — subtract and convert.' },
    { kind: 'heading', text: 'The Strong Registers: pH Without Machinery' },
    { kind: 'para', text: 'The first family needs no equilibrium constant at all, because a strong acid holds nothing back. Hydrochloric acid at 0.01 M delivers its full charge: every HCl molecule has handed its proton to water, so $[\\mathrm{H_3O^+}]$ equals the formal concentration, 1 × 10⁻² M, and the pH follows by one logarithm: $\\mathrm{pH} = -\\log(10^{-2}) = 2.000$. The mirror register prices the strong base: 0.01 M NaOH dissociates completely into 1 × 10⁻² M of hydroxide, so pOH = 2.000 and the spine hands over pH = 14 − 2 = 12.000. Two registers, two one-line computations — and that brevity is the family’s fingerprint. No ICE table, no quadratic, no licence check: a strong register is a mole census wearing a logarithm. When an examination problem hands you a strong acid or base, the ONLY bookkeeping is the stoichiometric split (watch diprotic bases like barium hydroxide, which pay out two hydroxides per formula) and the log.' },
    { kind: 'para', text: 'The strong family’s freedom from machinery is worth pausing on, because it marks the exact boundary this chapter’s constants live behind. Ka for hydrochloric acid is enormous — so large that no measurable flask can hold an intact HCl census to price it — and that is WHY the census route works: the equilibrium is pushed so far right that the reverse reaction’s claim on the composition is negligible at every honest dilution. The weak families live the other side of that boundary. Their constants are finite and their ionizations negotiable, which is why they needed the dilution law, the quadratic and the licence check of the previous lesson. The pH thermometer seats the two worlds side by side: 0.01 M of the strong acid lands at pH 2.000, while 0.10 M of the weak acetic acid — ten times MORE concentrated — lands at pH 2.880, higher on the strip. Concentration and strength are different currencies, and the thermometer accepts only the hydrogen-ion coin.' },
    { kind: 'figure', caption: 'the strong-versus-weak teller: the same 0.01 M order of charge, two destinations — the strong register lands at pH 2.000 by pure census, the weak register pays the constant’s toll and lands higher on the strip.', svg: fphysP(640, 400, 'Two beaker columns comparing strong acid landing at pH 2 against weak acid landing near pH 3 at the same molar order', [
      ppTxt(320, 28, 'same charge, two destinations: strength sets the pH, not concentration alone', 15, fpP.ink, 'middle', '700'),
      ppLine(100, 340, 560, 340, fpP.ink, 1.6),
      ppBox(150, 130, 130, 210, fpP.panel, fpP.teal),
      ppTxt(215, 118, '0.01 M HCl', 13, fpP.tealInk, 'middle', '700'),
      ppTxt(215, 160, 'pH 2.000', 15, fpP.tealInk, 'middle', '700'),
      ppTxt(215, 184, 'census route', 12, fpP.ink, 'middle'),
      ppCircle(180, 230, 4.5, fpP.teal), ppCircle(198, 230, 4.5, fpP.teal), ppCircle(216, 230, 4.5, fpP.teal),
      ppCircle(234, 230, 4.5, fpP.teal), ppCircle(252, 230, 4.5, fpP.teal),
      ppTxt(215, 264, 'every molecule paid', 11.5, fpP.tealInk, 'middle'),
      ppTxt(215, 328, 'strong family', 12, fpP.ink, 'middle', '700'),
      ppBox(370, 130, 130, 210, fpP.panel2, fpP.amber),
      ppTxt(435, 118, '0.01 M weak acid', 13, fpP.amber, 'middle', '700'),
      ppTxt(435, 160, 'pH ≈ 3.4', 15, fpP.amber, 'middle', '700'),
      ppTxt(435, 184, 'constant route', 12, fpP.ink, 'middle'),
      ppCircle(400, 230, 4.5, fpP.amber), ppCircle(470, 230, 4.5, fpP.amber),
      ppTxt(435, 264, 'only a fraction pays', 11.5, fpP.amber, 'middle'),
      ppTxt(435, 328, 'weak family', 12, fpP.ink, 'middle', '700'),
      ppArrow(288, 200, 362, 200, fpP.red, 2),
      ppTxt(325, 186, 'the toll', 12, fpP.red, 'middle', '700'),
      ppTxt(320, 372, 'the weak register’s pH rides on Ka — the strong register’s rides on nothing but the mole count', 12.5, fpP.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 stages the boundary as two beakers charged at the same 0.01 M order. The strong register pays its whole census — five filled ion dots, pH 2.000, one line of arithmetic. The weak register at the same charge pays only the fraction its constant licenses — two sparse dots, a pH that lands visibly higher on the strip — and the only way to know the fraction is to negotiate with Ka. The gap between the two beakers is the entire subject of the weak families to come. And the figure quietly teaches the reading habit this lesson keeps repeating: never quote a pH without naming the family that produced it, because the same number carries different machinery behind it — census for one, constant for another, water correction for the third. The pH is the receipt; the family is the transaction.' },
    { kind: 'heading', text: 'The Weak-Acid Ladder: √(Ka·c) on the Strip' },
    { kind: 'para', text: 'The second family reuses the previous lesson’s ending. For a weak acid honouring its licence, the dilution law collapsed to the working horse $[\\mathrm{H_3O^+}] = c\\alpha = \\sqrt{K_a\\,c}$, and pH is one logarithm away. The family’s named register: acetic acid, Ka = 1.74 × 10⁻⁵, at 0.10 M. The estimate gives $[\\mathrm{H_3O^+}] = \\sqrt{1.74 \\times 10^{-5} \\times 0.10} = \\sqrt{1.74 \\times 10^{-6}} = 1.32 \\times 10^{-3}$ M, and the pH reads −log(1.32 × 10⁻³) = 2.880. The licence check rides along as always: α = √(Ka/c) = 0.0132, the quadratic truth 0.013105, the error 0.66% — the shortcut is licensed at this register and the pH figure carries it honestly. One constant, one concentration, one square root, one logarithm: the whole weak-acid family moves on that four-beat rhythm.' },
    { kind: 'para', text: 'The rhythm generalizes down the Table 6.6 census. Formic acid, Ka = 1.8 × 10⁻⁴, at 0.01 M: $[\\mathrm{H_3O^+}] = \\sqrt{1.8 \\times 10^{-6}} = 1.34 \\times 10^{-3}$ M, pH = 2.872 — nearly the same seat as the more-concentrated acetic register, because formic is the stronger acid. Hydrofluoric acid at 0.10 M: $[\\mathrm{H_3O^+}] = \\sqrt{3.5 \\times 10^{-5}} = 5.92 \\times 10^{-3}$ M, pH = 2.228 — and here the licence check flags caution, since the HF register’s α = 0.0574 sits near the edge and the honest quadratic lands the pH at 2.241. The pattern the ladder teaches: STRONGER acid or GREATER concentration walk the pH down the strip, but strength moves logarithmically — a hundred-fold stronger acid moves the pH by one unit, not by a hundred. The families interleave on the strip precisely because the two dials trade against each other, and the thermometer’s colour bands do not respect acid names, only hydrogen-ion censuses.' },
    { kind: 'figure', caption: 'the pH thermometer with the pinned families seated: the strong registers at 2 and 12, the weak-acid family near 2.9, the buffer seat at 4.75, pure water at 7, the ammonium register at 9.25 — one strip, every family’s address.', svg: fphysP(640, 360, 'pH thermometer scale from 0 to 14 seating strong acid buffer water ammonium and strong base family registers', [
      ppTxt(320, 28, 'the pH thermometer: every family has an address', 15, fpP.ink, 'middle', '700'),
      ppLine(110, 150, 570, 150, fpP.ink, 2),
      ppBox(110, 170, 143, 34, fpP.panel, fpP.red),
      ppBox(253, 170, 101, 34, fpP.panel2, fpP.orange),
      ppBox(354, 170, 101, 34, fpP.panel, fpP.mid),
      ppBox(455, 170, 115, 34, fpP.panel2, fpP.teal),
      ppTxt(181, 192, 'acidic', 12.5, fpP.red, 'middle', '700'),
      ppTxt(304, 192, 'buffer zone', 12, fpP.amber, 'middle', '700'),
      ppTxt(404, 192, 'neutral', 12.5, fpP.mid, 'middle', '700'),
      ppTxt(512, 192, 'basic', 12.5, fpP.tealInk, 'middle', '700'),
      ppLine(182.9, 120, 182.9, 150, fpP.teal, 2),
      ppTxt(182.9, 108, '2.000', 12.5, fpP.tealInk, 'middle', '700'),
      ppTxt(182.9, 90, '0.01 M HCl', 11.5, fpP.ink, 'middle'),
      ppLine(354.3, 120, 354.3, 150, fpP.mid, 2),
      ppTxt(354.3, 108, '7.000', 12.5, fpP.mid, 'middle', '700'),
      ppTxt(354.3, 90, 'pure water', 11.5, fpP.ink, 'middle'),
      ppLine(269.3, 228, 269.3, 258, fpP.amber, 2),
      ppTxt(269.3, 276, '4.74 — the buffer seat', 12, fpP.amber, 'middle', '700'),
      ppTxt(269.3, 294, 'next lesson’s register', 11.5, fpP.ink, 'middle'),
      ppLine(436.8, 228, 436.8, 258, fpP.teal, 2),
      ppTxt(436.8, 276, '9.25 — NH₄⁺ register', 12, fpP.tealInk, 'middle', '700'),
      ppTxt(436.8, 294, 'the weak-base family seat', 11.5, fpP.ink, 'middle'),
      ppLine(498.6, 120, 498.6, 150, fpP.teal, 2),
      ppTxt(530, 108, '12.000', 12.5, fpP.tealInk, 'middle', '700'),
      ppTxt(530, 90, '0.01 M NaOH', 11.5, fpP.ink, 'middle'),
      ppTxt(320, 336, 'acetic 0.10 M → 2.880; formic 0.01 M → 2.872 — strength trades against concentration', 12, fpP.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 is the map to keep: the 0-14 strip with the five family addresses pinned at 2.000, 2.880-ish, 4.74, 7.000, 9.25 and 12.000. Two of the seats — the buffer register at 4.74 and the ammonium register at 9.25 — belong to lessons that follow, but seating them now shows the strip’s full economy: the whole chapter’s registers tile one thermometer, each family claiming its band, no two families needing the same address. The reading habit the figure builds: given any pH, name the band first, then choose the machinery the band demands — census for the ends, the dilution law for the weak-acid band, the Henderson craft for the buffer zone, the water correction (coming next) for the near-neutral dilute corner. Machinery follows family, never the other way round.' },
    { kind: 'heading', text: 'The Conjugate Ledger: pKa + pKb = pKw' },
    { kind: 'para', text: 'Every acid in the census drags a partner: its conjugate base, the species left holding the proton the acid gave up. HF owns F⁻; acetic acid owns CH₃COO⁻; the ammonium ion NH₄⁺ owns ammonia NH₃. The two partners share a single equilibrium — HA + H₂O ⇌ H₃O⁺ + A⁻ running one way, A⁻ + H₂O ⇌ OH⁻ + HA running the other — and their constants are therefore locked together. Multiply them and the common water term cancels, leaving exactly Kw: $K_a \\times K_b = K_w$. In logarithmic dress the lock reads $\\mathrm{p}K_a + \\mathrm{p}K_b = \\mathrm{p}K_w = 14$ at 298.15 K. The lock is the single most useful identity in acid-base arithmetic: it converts every acid strength into its partner base strength by one subtraction, and it is the reason a table of Ka values silently contains every Kb the profession needs.' },
    { kind: 'para', text: 'NCERT’s own problem register prices the lock across three pairs — problem 6.43’s conjugate ladder, quoted here with its own constants. Fluoride: the problem’s Ka(HF) = 6.8 × 10⁻⁴, so $K_b(\\mathrm{F^-}) = K_w/K_a = 10^{-14}/6.8 \\times 10^{-4} = 1.47 \\times 10^{-11}$ — a feeble base, as the partner of a strong-ish acid must be. Formate: Ka(HCOOH) = 1.8 × 10⁻⁴ gives $K_b(\\mathrm{HCOO^-}) = 5.56 \\times 10^{-11}$, also feeble. Cyanide: Ka(HCN) = 4.8 × 10⁻⁹ gives $K_b(\\mathrm{CN^-}) = 2.08 \\times 10^{-6}$ — three hundred times stronger than fluoride as a base, because HCN is the feeblest acid of the three. The see-saw is the lesson: STRENGTH TRAVELS IN OPPOSITE DIRECTIONS across a conjugate pair. The stronger the acid, the weaker its conjugate base, with the product of their strengths pinned at 10⁻¹⁴ — and every basic salt’s behaviour in this chapter’s later lessons is this see-saw wearing a solution’s clothes.' },
    { kind: 'figure', caption: 'the conjugate see-saw: strength travels in opposite directions across a pair, with pKa + pKb = 14 as the pivot — the NH₄⁺/NH₃ pair seated at 9.252 + 4.745, and the problem-6.43 ladder priced beneath.', svg: fphysP(640, 420, 'Balance beam see-saw of conjugate acid and base strength with the pKa plus pKb equals 14 pivot bar', [
      ppTxt(320, 28, 'the conjugate see-saw: one strength rises, the other falls', 15, fpP.ink, 'middle', '700'),
      ppLine(170, 160, 470, 130, fpP.ink, 2.4),
      ppCircle(320, 148, 10.5, fpP.white, fpP.teal, 2.5),
      ppTxt(320, 152, '14', 11, fpP.tealInk, 'middle', '700'),
      ppTxt(320, 176, 'pKa + pKb = 14 at 298.15 K', 12.5, fpP.tealInk, 'middle', '700'),
      ppBox(110, 128, 110, 26, fpP.panel, fpP.amber),
      ppTxt(165, 145, 'acid up', 12, fpP.amber, 'middle', '700'),
      ppBox(450, 100, 110, 26, fpP.panel2, fpP.teal),
      ppTxt(505, 117, 'base down', 12, fpP.tealInk, 'middle', '700'),
      ppLine(110, 250, 570, 250, fpP.ink, 1.6),
      ppLine(526.3, 228, 526.3, 250, fpP.teal, 2),
      ppTxt(526.3, 216, 'pKa 9.252', 12, fpP.tealInk, 'middle', '700'),
      ppTxt(526.3, 272, 'NH₄⁺ (the acid end)', 12.5, fpP.ink, 'middle', '700'),
      ppLine(153.7, 228, 153.7, 250, fpP.amber, 2),
      ppTxt(153.7, 216, 'pKb 4.745', 12, fpP.amber, 'middle', '700'),
      ppTxt(153.7, 272, 'NH₃ (the base end)', 12.5, fpP.ink, 'middle', '700'),
      ppArrow(200, 305, 130, 305, fpP.red, 1.8),
      ppTxt(320, 309, 'stronger acid ← → stronger base', 12.5, fpP.ink, 'middle', '700'),
      ppArrow(440, 305, 510, 305, fpP.teal, 1.8),
      ppBox(90, 340, 460, 62, fpP.white, fpP.sep),
      ppTxt(320, 362, 'the problem-6.43 ladder: Kb(F⁻) = 1.47×10⁻¹¹ · Kb(HCOO⁻) = 5.56×10⁻¹¹ · Kb(CN⁻) = 2.08×10⁻⁶', 12, fpP.ink),
      ppTxt(320, 388, 'Ka × Kb = 1.008×10⁻¹⁴ for the NH₄⁺/NH₃ pair — the lock closes to rounding', 12.5, fpP.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 3 carries the lock twice over. The beam above pivots on the number 14: seat an acid’s pKa on one end and its partner’s pKb MUST land where the balance holds. The ammonium pair is seated explicitly — NH₄⁺ at pKa 9.252 and NH₃ at pKb 4.745, summing to 13.997, the 14.000 pivot held to rounding because the constants themselves (5.6 × 10⁻¹⁰ and 1.8 × 10⁻⁵) multiply to 1.008 × 10⁻¹⁴, a half-percent rounding in the tabulated inputs. The bar below prices the three-pair ladder of problem 6.43, and its pattern is the see-saw read left to right: as the acids weaken down the census (HF strongest, HCN weakest), their partner bases strengthen (fluoride feeblest at 1.47 × 10⁻¹¹, cyanide strongest at 2.08 × 10⁻⁶). No new measurements were needed for any of it — one subtraction per pair off the 14.000 spine.' },
    { kind: 'callout', tone: 'exam', title: 'The lock converts, the ladder compares', text: 'Two skills ride on pKa + pKb = 14, and examinations price them separately. Skill one — CONVERSION: handed Ka for acetic acid (1.74 × 10⁻⁵), produce Kb for acetate: pKa = 4.759, so pKb = 14 − 4.759 = 9.241, Kb = 5.75 × 10⁻¹⁰. One subtraction, no ICE table. Skill two — COMPARISON: asked which of F⁻ or CN⁻ is the stronger base, do not compute anything; compare their parent acids (HF stronger than HCN), flip the see-saw, and answer CN⁻ — with the ladder’s own values (2.08 × 10⁻⁶ against 1.47 × 10⁻¹¹) as the receipt. Mixing the two skills wastes time; missing the flip wastes marks.' },
    { kind: 'para', text: 'The base half of the map deserves its own walk, because it mirrors the acid families exactly — with the census running on hydroxide. Any strong base prices by census: sodium hydroxide at any honest dilution splits fully, so pOH = −log[OH⁻] and the spine converts. Weak bases price by their own ladder: the base B takes a proton from water, $\\mathrm{B + H_2O \\rightleftharpoons BH^+ + OH^-}$, carries its Kb, and the dilution law rearranges identically — $[\\mathrm{OH^-}] = \\sqrt{K_b\\,c}$ under the same α-style licence. Ammonia at 0.10 M is the named register: $[\\mathrm{OH^-}] = \\sqrt{1.8 \\times 10^{-5} \\times 0.10} = \\sqrt{1.8 \\times 10^{-6}} = 1.34 \\times 10^{-3}$ M, pOH = 2.872, pH = 11.128. Notice the symmetry with the acid ladder: the same four-beat rhythm, the same licence check, one letter swapped — and the result seated at the far end of the thermometer from its acid cousin. The see-saw’s lock then prices the pair’s other half: pKa(NH₄⁺) = 14 − 4.745 = 9.252, which is where the buffer lesson will pick the family up.' },
    { kind: 'para', text: 'A second symmetry completes the base census: the extreme-dilute corner has a base side too. Dilute sodium hydroxide to 1 × 10⁻⁸ M and the naive census claims pH 6.0 — acidic, from a base! — by exactly the error class the acid side committed: the census dropped water’s own 10⁻⁷ M hydroxide voice. The correction is the same quadratic with OH⁻ in the lead role: $[\\mathrm{OH^-}] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2} = 1.05 \\times 10^{-7}$ M, pOH = 6.979, pH = 7.021 — barely basic, overwhelmingly water, and never acidic. The neutrality line is uncrossable from BOTH sides: dilution approaches 7 from the direction the solute comes from and stops there. The corner of the map is symmetric, the correction is symmetric, and the physics is one sentence: water’s own ions dominate wherever the solute’s census falls below 10⁻⁷ M, whatever the solute’s sign.' },
    { kind: 'callout', tone: 'historical', title: 'Sørensen’s aquarium problem', text: 'The pH notation was born outside pure chemistry: S. P. L. Sørensen, director of the Carlsberg Laboratory’s chemical department in Copenhagen, introduced it in 1909 while chasing a practical problem — how acidity controlled enzyme behaviour in brewing and aquarium water. His logarithmic scale replaced the unwieldy 0.0000001 M style of quoting hydrogen-ion concentrations, and the colorimetric indicator series that the photograph’s vials descend from was his calibration kit. The electrode meter arrived two decades later, but Sørensen’s core move — quote the LOGARITHM, read the band, name the family — is exactly the reading habit this lesson teaches.' },
    { kind: 'heading', text: 'The Extreme-Dilute Register: When Water Outvotes the Acid' },
    { kind: 'para', text: 'Now the surprise the lesson promised. Dilute hydrochloric acid to 1 × 10⁻⁸ M — a billion-fold thinner than the strong register — and apply the naive census route: [H⁺] = 1 × 10⁻⁸, pH = 8.0. The answer is WRONG, and not subtly: pH 8.0 is BASIC, and no amount of hydrochloric acid in water makes the solution basic. The error is the census itself — the naive route counted only the acid’s protons and forgot that water carries its OWN hydrogen-ion census, 1 × 10⁻⁷ M from auto-ionization, ten times LARGER than the acid’s contribution at this dilution. The flask’s hydrogen-ion concentration is the sum of two sources, acid and water, and at ordinary concentrations the acid outvotes the water a million-fold; at 10⁻⁸ M the vote flips and the water runs the flask.' },
    { kind: 'para', text: 'The honest bookkeeping writes both sources into one ledger. Charge conservation ties the two: the solution must carry [H⁺] = c + [OH⁻] — the acid’s contribution c plus water’s hydroxide census — and Kw ties [H⁺][OH⁻] = 10⁻¹⁴. Substituting gives the quadratic in [H⁺]: $[\\mathrm{H^+}]^2 - c\\,[\\mathrm{H^+}] - K_w = 0$, whose positive root is the working formula $[\\mathrm{H^+}] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}$. At c = 10⁻⁸: the discriminant is $\\sqrt{10^{-16} + 4 \\times 10^{-14}} = \\sqrt{4.01 \\times 10^{-14}} = 2.00025 \\times 10^{-7}$, so $[\\mathrm{H^+}] = (10^{-8} + 2.00025 \\times 10^{-7})/2 = 1.05 \\times 10^{-7}$ M. The pH reads −log(1.05 × 10⁻⁷) = 6.979 — barely acid, overwhelmingly water-flavoured, and never basic. The acid DID contribute: the pH sits below 7 by 0.021 units, exactly the acid’s ten-percent voice in a census water dominates.' },
    { kind: 'figure', caption: 'the extreme-dilute crossing: the naive pH 8.0 answer marked wrong beside the crossed-circle chip (never through the text), the water-corrected truth at 6.979, and the census ladder that prices who runs the flask.', svg: fphysP(640, 420, 'Extreme dilute register showing naive pH 8 answer crossed out beside water corrected truth 6.979 with census ladder', [
      ppTxt(320, 28, '1 × 10⁻⁸ M HCl: who runs the flask?', 15, fpP.ink, 'middle', '700'),
      ppBox(80, 70, 200, 60, fpP.panel2, fpP.amber),
      ppCircle(96, 88, 9, fpP.white, fpP.amber, 2.2),
      ppLine(90, 82, 102, 94, fpP.amber, 2),
      ppLine(90, 94, 102, 82, fpP.amber, 2),
      ppTxt(112, 92, 'naive census', 12, fpP.amber, 'start', '700'),
      ppTxt(180, 114, 'pH = −log(10⁻⁸) = 8.0 — BASIC?!', 13, fpP.amber),
      ppTxt(180, 136, 'wrong: the acid never makes water basic', 12, fpP.red),
      ppArrow(320, 100, 320, 160, fpP.red, 2),
      ppBox(80, 170, 200, 60, fpP.panel, fpP.teal),
      ppTxt(180, 192, 'the water correction', 12.5, fpP.tealInk, 'start', '700'),
      ppTxt(180, 214, '[H⁺] = (c + √(c² + 4Kw))/2', 13, fpP.tealInk),
      ppTxt(180, 236, '= 1.05 × 10⁻⁷ M', 13, fpP.ink, 'start', '700'),
      ppBox(360, 170, 210, 60, fpP.white, fpP.green),
      ppTxt(465, 192, 'pH = −log(1.05 × 10⁻⁷) = 6.979', 13, fpP.green, 'middle', '700'),
      ppTxt(465, 214, 'acid-tinged water — never basic', 12, fpP.ink, 'middle'),
      ppLine(370, 320, 570, 320, fpP.ink, 1.6),
      ppTxt(470, 300, 'the two-source census', 12.5, fpP.ink, 'middle', '700'),
      ppBox(380, 330, 70, 26, fpP.panel2, fpP.amber),
      ppTxt(415, 348, 'acid 10⁻⁸', 11.5, fpP.amber, 'middle', '700'),
      ppBox(460, 330, 100, 26, fpP.panel, fpP.teal),
      ppTxt(510, 348, 'water 10⁻⁷', 11.5, fpP.tealInk, 'middle', '700'),
      ppTxt(470, 378, 'water outvotes the acid ten to one —', 12.5, fpP.tealInk, 'middle'),
      ppTxt(470, 398, 'the flask is water’s, acid-tinged', 12.5, fpP.tealInk, 'middle'),
      ppTxt(185, 388, 'pH 8.0 claimed; pH 6.979 true — a 1.02-unit correction', 12.5, fpP.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 4 tells the whole story in one frame. The naive branch claims pH 8.0 — and the crossed-circle chip sits BESIDE the claim, marking the verdict without defacing the text. The corrected branch carries the quadratic and its 1.05 × 10⁻⁷ census, landing at pH 6.979. The bottom-right ledger shows why: a 10⁻⁸ M acid chip beside a 10⁻⁷ M water chip — the water outvotes the acid ten to one, so the flask’s hydrogen-ion census is 1.1 parts acid-voice in a 10-part water choir, rounded to 1.05 × 10⁻⁷. The pH moves 1.02 units from the naive answer, and the direction of the correction is the whole physics: DOWN toward acid, never up toward base. This register is also the honest face of a general rule: the water correction matters whenever c approaches 10⁻⁷ M — at 10⁻⁶ M the naive answer is wrong by 0.5 pH units, at 10⁻⁵ by only 0.05. The correction has a corner of the map, and the corner is precisely the extreme-dilute register.' },
    { kind: 'callout', tone: 'warn', title: 'Dilution cannot cross the neutrality line', text: 'The general law the register teaches: diluting ANY acid approaches pH 7 from below and never crosses it; diluting any base approaches 7 from above. The naive census route violates this for c < 10⁻⁶ M because it drops water’s own 10⁻⁷ M hydrogen-ion census — a term that dominates exactly where the naive answer fails. If an examination answer puts a diluted acid on the basic side of 7, the water correction is missing; write the quadratic, take the positive root, and the physics repairs itself. The acid’s voice never flips sign — it only fades.' },
    { kind: 'table', caption: 'The family census: every register this lesson prices, with its machinery and its pH seat', head: ['Register', 'Machinery needed', 'pH'], rows: [['0.01 M HCl (strong acid)', 'mole census only', '2.000'], ['acetic 0.10 M (weak acid)', '√(Ka·c) + licence check', '2.880'], ['1 × 10⁻⁸ M HCl (extreme dilute)', 'water-correction quadratic', '6.979'], ['pure water', 'Kw auto-ionization', '7.000'], ['NH₄⁺/NH₃ pair at equal ratio', 'pKa(NH₄⁺) = 9.252', '9.25 (preview)'], ['0.01 M NaOH (strong base)', 'census + pOH subtraction', '12.000']] },
    { kind: 'example', title: 'The extreme-dilute register, end to end', steps: ['Charge the flask: c = 1 × 10⁻⁸ M HCl; the naive census would say pH 8.0 — flagged wrong before any arithmetic.', 'Write both sources: charge conservation $[\\mathrm{H^+}] = c + [\\mathrm{OH^-}]$ with Kw = 10⁻¹⁴ gives $[\\mathrm{H^+}]^2 - c[\\mathrm{H^+}] - K_w = 0$.', 'Solve: $[\\mathrm{H^+}] = \\frac{10^{-8} + \\sqrt{10^{-16} + 4 \\times 10^{-14}}}{2} = \\frac{10^{-8} + 2.00025 \\times 10^{-7}}{2} = 1.05 \\times 10^{-7}$ M.', 'Read: pH = −log(1.05 × 10⁻⁷) = 6.979 — below 7, acid-tinged, and the acid’s contribution is the 5% above the pure-water 10⁻⁷.', 'Audit the spine: pOH = 14 − 6.979 = 7.021, [OH⁻] = 9.52 × 10⁻⁸ — the hydroxide survives too; both ions barely move off their water seats.'] },
    { kind: 'derivation', title: 'The water-correction quadratic, derived from two laws', statement: 'Charge conservation and the water constant together force the hydrogen-ion census of a dilute strong acid to [H⁺] = (c + √(c² + 4Kw))/2.', steps: [{ label: 'Write charge conservation', explanation: 'The solution’s positive charge is the hydrogen-ion census [H⁺]; the negative charge is the acid’s anion at concentration c plus water’s hydroxide [OH⁻]. Electroneutrality demands the two balance:', formula: '[H^+] = c + [OH^-]' }, { label: 'Impose the water constant', explanation: 'The hydroxide census is not free — it obeys Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 298.15 K. Solve it for [OH⁻] and substitute into the conservation line:', formula: '[H^+] = c + \\frac{K_w}{[H^+]}' }, { label: 'Clear the fraction', explanation: 'Multiply through by [H⁺] and collect: the census satisfies its own quadratic, with the acid concentration c entering as the linear coefficient and Kw as the constant term.', formula: '[H^+]^2 - c\\,[H^+] - K_w = 0' }, { label: 'Take the positive root', explanation: 'The quadratic formula gives two roots; the negative one describes a negative ion census and is rejected on physical grounds. What survives is the working formula the extreme-dilute register runs on:', formula: '[H^+] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}' }, { label: 'Check the limits', explanation: 'At ordinary c (say 10⁻² M) the root collapses to c itself — the census route — because c² drowns 4Kw. At c = 0 it returns √Kw = 10⁻⁷, the pure-water seat. The formula interpolates smoothly between the two families the lesson mapped separately.', formula: '' }], result: '[H⁺] = (c + √(c² + 4Kw))/2 — one formula that is the strong census at large c and the water seat at c = 0' },
    { kind: 'para', text: 'The derivation’s limit check deserves its own paragraph, because it shows the two families were never separate machinery at all. Push c upward — c = 0.01, say — and the square-root term collapses: c² = 10⁻⁴ against 4Kw = 4 × 10⁻¹⁴, a ten-billion-fold dominance, so the root returns c to fifteen decimal places and the strong register’s census is recovered exactly. Push c to zero and the formula returns √Kw = 10⁻⁷ — the pure-water seat, pH 7.000. The extreme-dilute register is not a third family with new machinery; it is the SAME physics observed where the two limiting cases trade dominance, and the quadratic is the single law that covers the whole continuum. Every family boundary on the pH map is soft in this sense — the machinery changes as the arithmetic’s dominant terms change, but the underlying charge-and-Kw physics never does.' },
    { kind: 'heading', text: 'The Ammonium Register and the Road to the Buffers' },
    { kind: 'para', text: 'One family previews the next lesson because it breaks the single-species pattern: the ammonium register. Dissolve an ammonium salt and the NH₄⁺ ion is itself a weak ACID — the conjugate partner of ammonia — with Ka = 5.6 × 10⁻¹⁰ from the named register. A 0.10 M ammonium solution therefore prices by the weak-acid ladder: $[\\mathrm{H_3O^+}] = \\sqrt{5.6 \\times 10^{-10} \\times 0.10} = \\sqrt{5.6 \\times 10^{-11}} = 7.48 \\times 10^{-6}$ M, pH = 5.126 — mildly acidic, exactly as a weak-acid cation must be. The salt-hydrolysis lesson later in this chapter takes this register as its named example and prices the full family of salt solutions; here it serves as the ladder’s proof that the machinery carries to ions as well as molecules — ANY species that can hand a proton to water, whatever its address on the periodic table, runs on the same four-beat rhythm.' },
    { kind: 'para', text: 'The ammonium register also seats the see-saw’s most famous pair. Ammonia itself is a weak base with Kb = 1.8 × 10⁻⁵; the lock converts: pKb = 4.745, so pKa(NH₄⁺) = 14 − 4.745 = 9.252. When a solution holds BOTH partners at comparable concentrations — ammonium and ammonia together — the pH settles near the pair’s pKa, at 9.25 for the equal-ratio case. That two-partner solution is the definition of a BUFFER, and the Henderson craft that prices it is the next lesson’s entire business. The pH thermometer of Figure 2 seated the register at 9.25 in advance; now the seating is earned: the pKa came from the lock, the lock came from Kw, and the whole chain hangs from the water constant this lesson opened with. Every family address on the strip traces back to pKw = 14 — which is why the spine, not any single register, is the lesson’s true protagonist.' },
    { kind: 'para', text: 'One practical register belongs in the survey, because it is how the pH numbers get MEASURED rather than computed. The glass-electrode meter reads the hydrogen-ion activity directly through the voltage across a thin glass membrane — a Nernst-type response of 59.16 millivolts per pH unit at 298.15 K — and calibrates against buffers of known pH before each bench session. The meter reports the ACTIVITY, not the bare concentration, which at these dilute registers differ by a few percent; the distinction is the same activity refinement the quotient lesson’s prerequisite chain flagged, and at every ionic strength this chapter’s registers carry, the two readings agree to the decimals the exercises quote. What the meter cannot do is choose the family for you: pH 2.880 reads identically whether it came from acetic acid, from formic acid, or from some mixture — the family attribution is always the arithmetic’s job, and this lesson’s map is what makes that attribution honest.' },
    { kind: 'para', text: 'The polybasic preview belongs here too, because it extends the ladder in a direction the chapter visits later. An acid with TWO ionizable protons — the carbonate family is the named case — prices its first proton by the usual ladder with Ka1, and its second proton under a second constant Ka2 that is always the smaller. For the hydrogen-ion census at honest dilution, the FIRST step’s output dominates so thoroughly that the pH is priced by $\\sqrt{K_{a1}\\,c}$ alone, the second stage contributing a correction buried under the first — the pattern the polybasic lesson will price exactly. The point to bank now: the weak-acid ladder is not one formula but a TEMPLATE, applied once per ionizable proton with its own constant, and the strongest hand-off always speaks loudest in the census. Every family on the pH map — monobasic, polybasic, cation-acid like ammonium — runs on that one template with its constants slotted in.' },
    { kind: 'para', text: 'The survey closes where it opened, on the map. Five families now hold named addresses: the strong registers at the strip’s ends, priced by census; the weak-acid family in the 2-to-4 band, priced by √(Ka·c) under licence; the extreme-dilute corner just left of 7, priced by the water-correction quadratic; the pure-water seat at 7.000, priced by Kw itself; and the two-partner buffer family at 4.74 and 9.25, whose pricing is the next lesson’s promise. The machinery differed family to family, but the spine held everywhere: pH + pOH = 14, Ka × Kb = 10⁻¹⁴, and the acid-never-crosses-neutrality law at the dilute corner. One identity, one see-saw, one correction — and the whole 0-14 strip is negotiable arithmetic.' },
    { kind: 'callout', tone: 'insight', title: 'The three traps this map kills', text: 'Trap one — confusing strength with concentration: 0.10 M acetic (pH 2.880) is WEAKER on the strip than 0.01 M HCl (pH 2.000) despite ten times the concentration; strength is the constant, concentration is the preparation. Trap two — reading pKa as a pH: pKa 4.759 seats the ACID on the conjugate strip; the 0.10 M solution’s pH is 2.880, and the two numbers differ by two units and by meaning. Trap three — carrying the census route past its boundary: the moment c nears 10⁻⁷ M, water’s own ions enter the ledger, and the quadratic — not the census — owns the answer. The map’s whole discipline is knowing which machinery a band demands before computing anything.' },
    { kind: 'para', text: 'A final word on mixtures, because the bench rarely hands over pure families. When a solution holds TWO acid sources — say a little acetic acid and a little HCl — the hydrogen-ion census is shared, and the STRONG source sets the tone: the HCl’s full census dominates the strip, while the weak acid’s contribution is compressed by the common hydrogen-ion seat (its ionization is suppressed exactly as the quotient logic of the earlier chapters predicts, since the mass-action ratio must hold with a larger [H₃O⁺] already present). The honest rule of thumb for this chapter’s registers: price the strong source first; add the weak source only if its √(Ka·c) estimate is not negligible against the strong census. The same suppression logic will reappear under the name “common ion” when the solubility lesson prices salts into ionic media — the pH map and the solubility map run on the same equilibrium machinery, and the habits built here are the ones that lesson will spend.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The pH of 0.01 M NaOH at 298.15 K is —',
        options: ['2.000 — the strong base pays its full census', '12.000 — pOH 2 from the census, then pH = 14 − 2', '7.000 — NaOH is neutral like water', '10.000 — the hydroxide census halved'],
        answer: 1,
        explain: 'The strong register runs on the census: 0.01 M NaOH delivers [OH⁻] = 10⁻² M, so pOH = 2.000 and the spine hands over pH = 14 − 2 = 12.000. Option A misreads the hydroxide census as a pH, C forgets the base entirely, and D halves the census for no stoichiometric reason — NaOH pays one hydroxide per formula unit.' },
      { q: 'The pH of 1 × 10⁻⁸ M HCl, computed honestly, is —',
        options: ['8.000 — the naive census of the acid alone', '7.000 — so dilute the acid does nothing', '6.999 — the acid’s voice at full strength', '6.979 — the water-corrected census, (c + √(c² + 4Kw))/2 = 1.05 × 10⁻⁷'],
        answer: 3,
        explain: 'At c = 10⁻⁸ M the water’s own 10⁻⁷ M hydrogen-ion census outvotes the acid ten to one, so the honest quadratic gives [H⁺] = (10⁻⁸ + √(10⁻¹⁶ + 4×10⁻¹⁴))/2 = 1.05 × 10⁻⁷ M and pH = 6.979. The naive 8.0 is wrong because it drops the water term — and no acid makes water basic, which is the tell that 8.0 cannot be right.' },
      { q: 'The conjugate lock: given Ka(CH₃COOH) = 1.74 × 10⁻⁵, what is Kb(CH₃COO⁻) at 298.15 K?',
        options: ['1.74 × 10⁻⁵ — the pair shares one constant', '1.74 × 10⁻⁹ — the constant divided by 10⁴', '5.75 × 10⁻⁴ — pKb added instead of subtracted', '5.75 × 10⁻¹⁰ — from pKb = 14 − 4.759'],
        answer: 3,
        explain: 'pKa = −log(1.74 × 10⁻⁵) = 4.759; the lock pKa + pKb = 14 gives pKb = 9.241, and 10⁻⁹·²⁴¹ = 5.75 × 10⁻¹⁰. A conjugate pair shares ONE equilibrium, not one constant — Ka × Kb is pinned at Kw = 10⁻¹⁴, so the partner’s strength is always one subtraction away.' },
      { q: 'The see-saw: which is the stronger BASE, F⁻ or CN⁻, and why?',
        options: ['CN⁻ — its parent acid HCN is the weaker, so the partner base is stronger (Kb 2.08 × 10⁻⁶ vs 1.47 × 10⁻¹¹)', 'F⁻ — fluoride is the ion of the stronger parent acid', 'they tie — both are halide-family ions with equal basicity', 'neither — anions of acids are always neutral in water'],
        answer: 0,
        explain: 'Strength travels in opposite directions across a conjugate pair: the weaker the acid, the stronger its partner base. HCN (Ka 4.8 × 10⁻⁹ in the problem-6.43 register) is far weaker than HF (6.8 × 10⁻⁴), so CN⁻ (Kb 2.08 × 10⁻⁶) outbases F⁻ (1.47 × 10⁻¹¹) by five orders of magnitude. The comparison needs no computation — flip the see-saw.' },
      { q: 'The pH of 0.10 M acetic acid (Ka = 1.74 × 10⁻⁵) via the licensed ladder is —',
        options: ['2.880 — from [H₃O⁺] = √(Ka·c) = 1.32 × 10⁻³ M', '4.759 — the pKa itself, read as a pH', '3.760 — half the pKa, because the acid is half-strong', '1.000 — the full census of a strong acid'],
        answer: 0,
        explain: 'The weak-acid ladder runs [H₃O⁺] = √(Ka·c) = √(1.74 × 10⁻⁵ × 0.10) = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³ M, pH = −log(1.32 × 10⁻³) = 2.880, with the licence check passing (α = 0.0132, error 0.66%). The pKa 4.759 is the acid’s strength seat on the conjugate strip, not this solution’s pH.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price the strong registers: the pH of 0.005 M HCl, and the pH of 0.002 M Ba(OH)₂ (which pays two hydroxides per formula).',
          solution: ['Split: 0.005 M HCl → [H₃O⁺] = 5 × 10⁻³ M (census, no constant).', 'pH = −log(5 × 10⁻³) = 3 − log 5 = 3 − 0.699 = 2.301.', 'Barium hydroxide pays TWO hydroxides: [OH⁻] = 2 × 0.002 = 4 × 10⁻³ M.', 'pOH = −log(4 × 10⁻³) = 2.398; the spine converts: pH = 14 − 2.398 = 11.602.'],
          answer: 'pH 2.301 (the acid); pH 11.602 (the base — the two-hydroxide census is the trap)' },
        { q: 'Convert down the lock: given pKa(HF) = 3.456 (Table 6.6), find pKb and Kb of F⁻; then repeat for CN⁻ using the problem-6.43 register Ka(HCN) = 4.8 × 10⁻⁹.',
          solution: ['Fluoride: pKb = 14 − 3.456 = 10.544; Kb = 10⁻¹⁰·⁵⁴⁴ = 2.86 × 10⁻¹¹ in the Table-6.6 register.', 'The problem-6.43 register quotes Ka(HF) = 6.8 × 10⁻⁴ directly: Kb(F⁻) = 10⁻¹⁴/6.8 × 10⁻⁴ = 1.47 × 10⁻¹¹.', 'Cyanide: pKa = −log(4.8 × 10⁻⁹) = 8.319; pKb = 14 − 8.319 = 5.681; Kb = 2.08 × 10⁻⁶.', 'Compare: cyanide outbases fluoride by three orders of magnitude — the see-saw of the weaker parent acid.'],
          answer: 'pKb(F⁻) = 10.544; Kb(CN⁻) = 2.08 × 10⁻⁶ — cyanide is the stronger base' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the weak-acid ladder for formic acid (Ka = 1.8 × 10⁻⁴) at 0.01 M: the hydrogen-ion census, the pH, the licence check, and the honest verdict on the shortcut.',
          solution: ['Estimate: $[\\mathrm{H_3O^+}] = \\sqrt{K_a c} = \\sqrt{1.8 \\times 10^{-4} \\times 0.01} = \\sqrt{1.8 \\times 10^{-6}} = 1.342 \\times 10^{-3}$ M.', 'pH = −log(1.342 × 10⁻³) = 2.872.', 'Licence: α = √(Ka/c) = √(1.8 × 10⁻²) = 0.1342 — past the 0.05 line; the shortcut is NOT licensed.', 'The quadratic corrects: α² + 0.018α − 0.018 = 0 gives α = 0.1250, [H₃O⁺] = 1.25 × 10⁻³ M, pH = 2.903.', 'Verdict: the shortcut overshoots by 7.4% here — quote pH 2.903 from the quadratic, or state the licence failure and correct it.'],
          answer: 'pH = 2.903 (quadratic; the shortcut’s 2.872 is unlicensed at α = 0.125)' },
        { q: 'The extreme-dilute ladder: compute the honest pH of 1 × 10⁻⁶ M HCl and of 1 × 10⁻⁵ M HCl using the water-correction quadratic, and state at which register the correction stops mattering.',
          solution: ['At c = 10⁻⁶: [H⁺] = (10⁻⁶ + √(10⁻¹² + 4 × 10⁻¹⁴))/2 = (10⁻⁶ + 1.0198 × 10⁻⁶)/2 = 1.0099 × 10⁻⁶ M.', 'pH = −log(1.0099 × 10⁻⁶) = 5.996 — the naive 6.000 is off by 0.004, small but real.', 'At c = 10⁻⁵: [H⁺] = (10⁻⁵ + √(10⁻¹⁰ + 4 × 10⁻¹⁴))/2 = (10⁻⁵ + 1.002 × 10⁻⁵)/2 = 1.001 × 10⁻⁵ M.', 'pH = −log(1.001 × 10⁻⁵) = 4.9996 — the naive 5.000 misses by 0.0004.', 'Reading: the correction scales as Kw/c — at 10⁻⁵ M it is a whisper, at 10⁻⁶ a rounding, at 10⁻⁸ the whole answer. The corner of the map is c ≤ 10⁻⁶ M.'],
          answer: 'pH 5.996 at 10⁻⁶ M; pH 4.9996 at 10⁻⁵ M — the correction matters only in the extreme-dilute corner' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full extreme-dilute monster: prove from charge conservation and Kw that the hydrogen-ion census of a dilute strong acid is [H⁺] = (c + √(c² + 4Kw))/2, evaluate it at 1 × 10⁻⁸ M, and show the answer can never cross pH 7 for any c > 0.',
          solution: ['Charge conservation: the solution’s positive charge is [H⁺]; the negative charge is the anion c plus [OH⁻] — so [H⁺] = c + [OH⁻].', 'Substitute Kw: [OH⁻] = Kw/[H⁺], so [H⁺] = c + Kw/[H⁺]; multiply through: [H⁺]² − c[H⁺] − Kw = 0.', 'Quadratic formula (positive root only — the negative root is unphysical): $[\\mathrm{H^+}] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}$.', 'At c = 10⁻⁸: $[\\mathrm{H^+}] = \\frac{10^{-8} + 2.00025 \\times 10^{-7}}{2} = 1.05 \\times 10^{-7}$ M, pH = 6.979.', 'No crossing: for every c > 0 the root exceeds √Kw = 10⁻⁷ (the c-term adds positive), so [H⁺] > 10⁻⁷ and pH < 7 always — dilution approaches 7 from below and never crosses.'],
          figures: [{ caption: 'the ICE-with-water walk for the 1 × 10⁻⁸ M register — both sources in one ledger, the naive claim crossed beside the text, the honest census at the bottom.', svg: fphysP(640, 330, 'Ledger walk for the 1e-8 molar hydrochloric acid register with water correction and final census', [
            ppTxt(320, 28, 'the two-source ledger: 1 × 10⁻⁸ M HCl', 15, fpP.ink, 'middle', '700'),
            ppBox(70, 58, 240, 54, fpP.panel2, fpP.amber),
            ppCircle(88, 76, 8.5, fpP.white, fpP.amber, 2),
            ppLine(82, 71, 94, 81, fpP.amber, 1.8),
            ppLine(82, 81, 94, 71, fpP.amber, 1.8),
            ppTxt(104, 80, 'naive: [H⁺] = 10⁻⁸', 12, fpP.amber, 'start', '700'),
            ppTxt(190, 102, 'pH 8.0 — drops water’s 10⁻⁷ entirely', 11.5, fpP.red),
            ppBox(70, 130, 240, 54, fpP.panel, fpP.teal),
            ppTxt(190, 152, 'honest: [H⁺] = c + [OH⁻]', 12.5, fpP.tealInk, 'start', '700'),
            ppTxt(190, 174, 'with [H⁺][OH⁻] = 10⁻¹⁴', 12, fpP.ink),
            ppBox(360, 90, 210, 74, fpP.white, fpP.green),
            ppTxt(465, 116, 'the quadratic in [H⁺]', 12.5, fpP.ink, 'middle', '700'),
            ppTxt(465, 140, '[H⁺]² − c[H⁺] − Kw = 0', 13, fpP.tealInk, 'middle'),
            ppTxt(465, 158, 'root: (c + √(c² + 4Kw))/2', 12, fpP.ink, 'middle'),
            ppArrow(320, 180, 320, 220, fpP.mid, 2),
            ppTxt(320, 208, 'evaluate at c = 10⁻⁸', 12, fpP.ink, 'middle'),
            ppBox(120, 230, 400, 56, fpP.panel, fpP.teal),
            ppTxt(320, 254, '[H⁺] = (10⁻⁸ + 2.00025 × 10⁻⁷)/2 = 1.05 × 10⁻⁷ M', 13.5, fpP.tealInk, 'middle', '700'),
            ppTxt(320, 276, 'pH = 6.979 — acid-tinged water, never basic', 12.5, fpP.green, 'middle', '700'),
            ppTxt(320, 314, 'for every c > 0: [H⁺] > 10⁻⁷, so pH < 7 — the line is uncrossable from the acid side', 12, fpP.ink, 'middle'),
          ]) }],
          answer: '[H⁺] = 1.05 × 10⁻⁷ M, pH = 6.979; the pH stays below 7 for every positive concentration' },
        { q: 'The family census monster: a bench holds four unlabelled flasks with these honest pH readings — 2.000, 2.880, 6.979, 12.000. For each, name the family, the machinery that produced the number, and one solution (species + concentration) consistent with the reading, using this lesson’s named registers.',
          solution: ['pH 2.000: the strong-acid register — census machinery; 0.01 M HCl fits exactly ([H₃O⁺] = 10⁻²).', 'pH 2.880: the weak-acid family — √(Ka·c) machinery under licence; 0.10 M acetic (Ka 1.74 × 10⁻⁵) fits: √(1.74 × 10⁻⁶) = 1.32 × 10⁻³.', 'pH 6.979: the extreme-dilute corner — water-correction quadratic; 1 × 10⁻⁸ M HCl fits: (10⁻⁸ + 2.00025 × 10⁻⁷)/2 = 1.05 × 10⁻⁷.', 'pH 12.000: the strong-base register — census plus the spine; 0.01 M NaOH fits: pOH 2.000, pH 12.000.', 'The reading habit: machinery follows family, family follows the pH band — and no two families share an address on this lesson’s strip.'],
          figures: [{ caption: 'the family census map: the four readings seated in their zones across the 0-14 strip, each zone labelled with its machinery.', svg: fphysP(640, 300, 'Family census map seating four pH readings in strong acid weak acid extreme dilute and strong base zones', [
            ppTxt(320, 28, 'the family census map', 15, fpP.ink, 'middle', '700'),
            ppLine(100, 190, 580, 190, fpP.ink, 2),
            ppBox(100, 100, 120, 60, fpP.panel, fpP.red),
            ppTxt(160, 124, 'strong acid', 12.5, fpP.red, 'middle', '700'),
            ppTxt(160, 144, 'census only', 11.5, fpP.ink, 'middle'),
            ppTxt(160, 218, '2.000', 12.5, fpP.red, 'middle', '700'),
            ppBox(230, 100, 120, 60, fpP.panel2, fpP.amber),
            ppTxt(290, 124, 'weak acid', 12.5, fpP.amber, 'middle', '700'),
            ppTxt(290, 144, '√(Ka·c) + licence', 11.5, fpP.ink, 'middle'),
            ppTxt(290, 218, '2.880', 12.5, fpP.amber, 'middle', '700'),
            ppBox(360, 100, 120, 60, fpP.panel, fpP.mid),
            ppTxt(420, 124, 'extreme dilute', 12, fpP.mid, 'middle', '700'),
            ppTxt(420, 144, 'water quadratic', 11.5, fpP.ink, 'middle'),
            ppTxt(420, 218, '6.979', 12.5, fpP.mid, 'middle', '700'),
            ppBox(490, 100, 90, 60, fpP.panel2, fpP.teal),
            ppTxt(535, 124, 'strong base', 12.5, fpP.tealInk, 'middle', '700'),
            ppTxt(535, 144, 'census + spine', 11.5, fpP.ink, 'middle'),
            ppTxt(535, 218, '12.000', 12.5, fpP.tealInk, 'middle', '700'),
            ppTxt(320, 262, 'machinery follows family; family follows the band — the strip’s whole economy in one line', 12, fpP.ink, 'middle'),
          ]) }],
          answer: '2.000 → 0.01 M HCl (census); 2.880 → 0.10 M acetic (√(Ka·c)); 6.979 → 1 × 10⁻⁸ M HCl (water quadratic); 12.000 → 0.01 M NaOH (census + spine)' },
      ] },
    ] },
  ],
}

export const lessonFphys403: Lesson = {
  id: 'pchem-buffers-henderson',
  number: '4.3',
  title: 'Buffers, Henderson and the Titration Map',
  concepts: ['buffer solutions', 'the Henderson-Hasselbalch equation', 'equal-ratio seat pH = pKa', 'the mol-ledger walk', 'blood bicarbonate register', 'half-equivalence and the titration map', 'the pKa ± 1 working band'],
  objectives: [
    'Write the Henderson-Hasselbalch relation $\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\mathrm{A^-}]/[\\mathrm{HA}])$ and read it as a ratio-to-pH converter with the equal-ratio seat pH = pKa.',
    'Price the OpenStax register: 0.10 M acetic + 0.10 M acetate holds pH 4.74, and the 1.0 mL of 0.10 M NaOH strike into 100 mL moves it only to 4.75 — the resistance witness.',
    'Run the mol ledger honestly: 0.0100 mol of each partner, 0.0001 mol of hydroxide consumed, 0.0101/0.0099, log 1.0202 = 0.0087, pH 4.749.',
    'Carry the named registers — the blood bicarbonate buffer at pH 7.701 from ratio 20:1, the ammonia buffer at pH 9.25 = pKa(NH₄⁺) — and name the NCERT/OpenStax pKa rounding honestly.',
    'Read the titration map: at half-equivalence [A⁻] = [HA] and pH = pKa exactly; the working band spans pKa ± 1; the S-curve shape is the pKa meter.',
  ],
  prerequisites: ['pchem-ph-families', 'pchem-the-gibbs-engine'],
  sources: ['openstax-chemistry-2e', 'ncert-class11-chem-equilibrium'],
  blocks: [
    { kind: 'heading', text: 'The Solution That Refuses to Move' },
    { kind: 'para', text: 'Add one millilitre of strong base to a litre of pure water and the pH leaps — the water has no defences, and the strip moves whole units at a touch. Now add the same drop to a flask holding acetic acid and sodium acetate together — both partners present, roughly half-and-half — and the pH barely twitches. That stillness is not inertia; it is chemistry working. A buffer is a solution holding BOTH members of a conjugate pair at once: the acid HA ready to consume any base that arrives, the base A⁻ ready to consume any acid. The two partners stand guard in opposite directions, and as long as both are stocked the pH stays pinned near the pair’s characteristic seat. This lesson builds the equation that prices that pinning — the Henderson-Hasselbalch relation — runs it through the named registers of the profession, and reads the titration curve as the map the equation draws.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-3-buffer.webp', alt: 'Two laboratory beakers holding pale buffer solutions with a graduated pipette delivering titrant between them on a white bench', caption: 'A buffer pair on the bench: acid partner and base partner in one flask, the pipette poised — the drop that would wreck plain water lands here as a rounding.' },
    { kind: 'para', text: 'The photograph stages the lesson’s whole drama in glassware. The flask holds a pale solution in which two species coexist — the acid partner and its conjugate base — and the pipette carries the challenger: a strong acid or base delivered drop by drop. In plain water the challenger wins outright; in the buffer the first drop is consumed by the standing partner (hydroxide is neutralized by HA, hydrogen ion by A⁻), and the pH moves only as much as the consumption shifts the balance between the guards. The distance a buffer can hold depends on how much of each guard is stocked — the buffer capacity — but the POSITION it holds at is fixed by the pair itself, by the pKa the previous lessons seated on the strip. Position and capacity are different properties, priced by different pieces of the equation, and confusing them is the classic examination slip.' },
    { kind: 'para', text: 'Why do the two guards consume the challengers so cleanly? Each neutralization is an equilibrium the standing partner wins at once. Incoming hydroxide meets the acid partner and the reaction HA + OH⁻ → A⁻ + H₂O runs to completion — the base strength gap is enormous, since OH⁻ is a far stronger base than A⁻. Incoming hydrogen ion meets the base partner and A⁻ + H₃O⁺ → HA + H₂O likewise finishes. So the challengers never accumulate; they are converted into MORE OF THE OTHER PARTNER. The drop of NaOH consumed 0.0001 mol of HA and manufactured 0.0001 mol of A⁻ — the guards trade places slightly, the RATIO shifts, and the pH moves only as far as that ratio moved. This is why buffers are stocked with both partners at honest, comparable amounts: the guard that runs out is the guard that fails, and past that point the solution is just another unguarded mixture.' },
    { kind: 'callout', tone: 'insight', title: 'A buffer is a pair, not a liquid', text: 'The word “buffer” names a RELATIONSHIP, not a substance: conjugate partners coexisting at comparable amounts. Acetic acid alone is not a buffer; sodium acetate alone is not a buffer; the two TOGETHER are. The same logic prices every named buffer — phosphate in cellular fluid, bicarbonate and carbonic acid in blood, ammonium and ammonia in cleaning solutions — each is a conjugate pair stocked on both sides. When you read “a buffer at pH X”, translate at once: a pair whose pKa and ratio seat it at X.' },
    { kind: 'heading', text: 'The Henderson-Hasselbalch Relation: pH as a Ratio Reading' },
    { kind: 'para', text: 'The pricing equation falls out of the mass-action law in three moves. For the pair HA ⇌ H₃O⁺ + A⁻ with constant $K_a = \\frac{[\\mathrm{H_3O^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}$, solve for the hydrogen-ion census: $[\\mathrm{H_3O^+}] = K_a \\times \\frac{[\\mathrm{HA}]}{[\\mathrm{A^-}]}$. Take negative logarithms and the constant turns into pKa while the concentration ratio flips sign: $\\mathrm{pH} = \\mathrm{p}K_a + \\log\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}$. That is the Henderson-Hasselbalch relation — the single most-used equation in applied acid-base chemistry. It reads as a converter: hand it the pair’s pKa and the ratio of base-guard to acid-guard, and it returns the pH. Because the ratio enters under a LOGARITHM, ten-fold changes in the ratio move the pH by one unit — gentle, logged arithmetic — and when the guards are equal the logarithm vanishes and the pH IS the pKa.' },
    { kind: 'para', text: 'The equal-ratio seat deserves its own emphasis, because it anchors everything else. Mix 0.10 M acetic acid with 0.10 M sodium acetate — equal concentrations, hence equal ratio, hence log 1 = 0 — and the equation collapses to pH = pKa exactly. The OpenStax register prices it: pKa = 4.74, so the mixture holds pH 4.74. NCERT’s table value for the same constant, 1.74 × 10⁻⁵, converts to pKa = 4.759 ≈ 4.76 — and the two books’ registers differ only by rounding of the same constant, a half-hundredth of a pH unit. This lesson carries BOTH honestly: the OpenStax worked register runs on 4.74, the NCERT census on 4.76, and the difference is a rounding note, not a disagreement. The equal-ratio seat is also the design tool: to MAKE a buffer at any target pH, pick the pair whose pKa sits nearest the target and stock the ratio the equation demands — the ratio is 10 raised to (target − pKa). A target pH within one unit of some pKa is always reachable with a ratio between 10 and 1/10, which is why real buffers live within their pKa ± 1 band.' },
    { kind: 'figure', caption: 'the Henderson strip: pH = pKa + log([A⁻]/[HA]) with its three ratio rungs — 1:10 drops the pH one unit below pKa, 1:1 lands exactly on pKa, 10:1 lifts one unit above; the acetic register rides the rungs at 3.74 / 4.74 / 5.74.', svg: fphysQ(640, 400, 'Three-rung Henderson strip showing ratio to pH conversion for the acetic buffer register', [
      pqTxt(320, 28, 'the Henderson strip: pH = pKa + log([A⁻]/[HA])', 15, fpQ.ink, 'middle', '700'),
      pqLine(100, 320, 560, 320, fpQ.ink, 2),
      pqLine(220, 200, 220, 320, fpQ.teal, 2),
      pqTxt(220, 188, 'pH 3.74', 13.5, fpQ.tealInk, 'middle', '700'),
      pqTxt(220, 168, 'ratio 1:10 (log = −1)', 12, fpQ.ink),
      pqTxt(220, 344, 'acid-heavy', 12, fpQ.ink),
      pqLine(330, 200, 330, 320, fpQ.amber, 2),
      pqTxt(330, 188, 'pH 4.74', 13.5, fpQ.amber, 'middle', '700'),
      pqTxt(330, 168, 'ratio 1:1 (log = 0)', 12, fpQ.ink),
      pqTxt(330, 344, 'the equal seat', 12, fpQ.ink),
      pqLine(440, 200, 440, 320, fpQ.orange, 2),
      pqTxt(440, 188, 'pH 5.74', 13.5, fpQ.orange, 'middle', '700'),
      pqTxt(440, 168, 'ratio 10:1 (log = +1)', 12, fpQ.ink),
      pqTxt(440, 344, 'base-heavy', 12, fpQ.ink),
      pqLine(130, 240, 550, 240, fpQ.sep, 1.4, '6 6'),
      pqTxt(545, 256, 'pKa 4.74 rides the middle rung', 11.5, fpQ.tealInk, 'end'),
      pqTxt(320, 380, 'ten-fold ratio moves = one pH unit — the logarithm makes buffer arithmetic gentle', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 is the equation drawn as a ladder, and its three rungs are worth memorizing as a unit. The middle rung is the anchor: equal guards, log zero, pH = pKa — the seat the pair ‘wants’. Slide the ratio ten-fold toward the acid side and the pH steps DOWN exactly one unit; slide it ten-fold toward the base side and it steps UP one unit. Everything between the rungs is interpolation by logarithm, and the whole strip is the titration curve’s flat region in miniature. The rungs also price the design question in reverse: a physiologist wanting pH 7.4 from a pair with pKa 6.4 needs the ratio $10^{7.4 - 6.4} = 10$ — the blood register, arriving in three sections, is exactly that seat.' },
    { kind: 'heading', text: 'The Resistance Witness: One Drop Against the Buffer' },
    { kind: 'para', text: 'Now the named register, priced honestly ledger-first. The OpenStax working example: 100 mL of buffer holding 0.10 M acetic acid and 0.10 M acetate. The mol census: 0.100 L × 0.10 M = 0.0100 mol of HA and 0.0100 mol of A⁻ — equal guards, pH at the equal seat, 4.74. The challenge: 1.0 mL of 0.10 M NaOH, carrying 0.0010 L × 0.10 M = 0.0001 mol of hydroxide. The hydroxide cannot survive — the acid guard consumes it instantly, converting 0.0001 mol of HA into 0.0001 mol of A⁻. The after-census: HA = 0.0100 − 0.0001 = 0.0099 mol; A⁻ = 0.0100 + 0.0001 = 0.0101 mol. The ratio runs from 1.000 to 1.0101/0.0099 = 1.0202 — a two-percent shift of the guards.' },
    { kind: 'para', text: 'The pH follows the ratio, and the ratio barely moved. log(1.0202) = 0.0087, so the new pH = 4.74 + 0.0087 = 4.7487 ≈ 4.749 — the register rounds to 4.75. ONE HUNDREDTH of a pH unit, spent against a strike that would have moved plain water by five units (7.000 → past 11). Compare the fates: the same 0.0001 mol of hydroxide in 100 mL of unbuffered water (or in the acid-alone solution) moves the pH catastrophically; in the buffer it moves the ratio two percent and the pH a hundredth. The equation’s structure explains the mercy completely — pH rides the LOG of the ratio, and the log of a near-one ratio is tiny. The resistance is not the guards’ toughness; it is the logarithm’s gentleness, and the guards’ job is only to keep the ratio near one where the logarithm is gentlest.' },
    { kind: 'figure', caption: 'the resistance witness: the mol ledger 0.0100/0.0100 → 0.0101/0.0099 under the 1.0 mL NaOH strike, and the pH bars 4.740 → 4.749 — the +0.009 movement is the whole story.', svg: fphysQ(640, 420, 'Mol ledger and pH bars showing buffer resistance against the one millilitre sodium hydroxide strike', [
      pqTxt(320, 28, 'the resistance witness: 1.0 mL of 0.10 M NaOH vs 100 mL of buffer', 15, fpQ.ink, 'middle', '700'),
      pqBox(60, 60, 240, 130, fpQ.panel, fpQ.teal),
      pqTxt(180, 84, 'the mol ledger', 13, fpQ.tealInk, 'middle', '700'),
      pqTxt(180, 112, 'before: HA 0.0100 · A⁻ 0.0100', 12.5, fpQ.ink),
      pqTxt(180, 136, '+ 0.0001 mol OH⁻ strike', 12.5, fpQ.orange),
      pqTxt(180, 160, 'after: HA 0.0099 · A⁻ 0.0101', 12.5, fpQ.ink),
      pqTxt(180, 182, 'ratio 1.000 → 1.0202', 12.5, fpQ.tealInk, 'middle', '700'),
      pqArrow(310, 125, 350, 125, fpQ.mid, 2),
      pqLine(100, 330, 560, 330, fpQ.ink, 1.6),
      pqBox(370, 190, 60, 140, fpQ.panel2, fpQ.teal),
      pqTxt(400, 172, 'pH 4.740', 12.5, fpQ.tealInk, 'middle', '700'),
      pqTxt(400, 352, 'before', 12, fpQ.ink),
      pqBox(470, 183, 60, 147, fpQ.panel2, fpQ.amber),
      pqTxt(500, 165, 'pH 4.749', 12.5, fpQ.amber, 'middle', '700'),
      pqTxt(500, 352, 'after', 12, fpQ.ink),
      pqArrow(540, 180, 550, 172, fpQ.red, 1.6),
      pqTxt(556, 152, '+0.009', 12, fpQ.red, 'end', '700'),
      pqTxt(320, 388, 'the same strike on plain water: pH 7.000 → beyond 11 — five whole units, against the buffer’s hundredth', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 carries the witness in two panels. The ledger panel is the part to internalize as a HABIT: buffers are priced in MOLES, not concentrations — the strike changes the mole amounts, the volume (100 → 101 mL) changes both partners equally and cancels in the ratio, so the ratio arithmetic runs on moles alone. The bar panel prices the outcome: 4.740 to 4.749, the +0.009 arrowed, against the plain-water comparison printed at the foot. The worked walk also runs in reverse for an acid strike: 1.0 mL of 0.10 M HCl converts 0.0001 mol of A⁻ into HA, the ratio falls to 0.0099/0.0101, the log is −0.0087, and the pH lands at 4.731 — the same hundredth of mercy in the other direction. A buffer resists from both sides, which is precisely why it is stocked with both guards.' },
    { kind: 'example', title: 'The 0.0101/0.0099 mol ledger, end to end', steps: ['Census the guards: 100 mL of 0.10 M each → 0.0100 mol HA and 0.0100 mol A⁻; equal ratio, pH = pKa = 4.74.', 'Price the strike: 1.0 mL of 0.10 M NaOH = 0.0001 mol OH⁻; consumed by HA instantly.', 'Convert: HA → 0.0100 − 0.0001 = 0.0099 mol; A⁻ → 0.0100 + 0.0001 = 0.0101 mol.', 'Ratio: 0.0101/0.0099 = 1.0202; log(1.0202) = 0.0087.', 'pH = 4.74 + 0.0087 = 4.7487 ≈ 4.75 — a hundredth of a unit against a five-unit unbuffered leap.'] },
    { kind: 'callout', tone: 'exam', title: 'Moles in the ledger, volumes cancel', text: 'The single most-marked trick in buffer work: run the mol ledger, not the concentration ledger. A strike changes the moles of each guard; the volume change dilutes both equally and cancels inside the ratio. Writing 0.0101/101 mL and 0.0099/101 mL and then dividing re-derives 0.0101/0.0099 the long way — correct but slow, and one arithmetic slip in the volumes wrecks the ratio. Census in moles, take the ratio directly, add its log to pKa. And quote the pKa you used: 4.74 (OpenStax) or 4.76 (NCERT’s Table 6.6 rounding) — both are the same constant honestly rounded, and the answer differs in the second decimal only.' },
    { kind: 'heading', text: 'The Blood Register: pH 7.70 from a 20-to-1 Ratio' },
    { kind: 'para', text: 'The most consequential buffer in human physiology prices by the same three moves. Blood carries its bicarbonate buffer: the carbonic-acid partner H₂CO₃ (the dissolved carbon dioxide register) and the bicarbonate partner HCO₃⁻. The named register from OpenStax’s own worked example: pKa = 6.4 for the carbonic pair, with the blood’s actual censuses 0.024 M of bicarbonate against 0.0012 M of carbonic acid. The ratio is 0.024/0.0012 = 20 — the guards are stocked twenty-to-one toward the base side, nowhere near equal. The Henderson equation prices it without hesitation: pH = 6.4 + log(20) = 6.4 + 1.301 = 7.701. The register lands two rungs off the equal seat — and that off-centre seating is the design, not an accident: blood must hold its working pH in the alkaline band, and a 20:1 stocking of the carbonic pair is exactly how the body parks it there.' },
    { kind: 'para', text: 'The blood register also teaches the trade-off the equal-ratio lesson hinted at. A buffer resists BEST at its equal seat — the ratio near one, where the logarithm is gentlest and the guards are most interchangeable — and every unit of pH away from pKa costs one power of ten in the ratio. At 20:1 the buffer still works (7.70 is a held position, and the body actively maintains the ratio), but its margin is thinner: consuming the same small dose moves a 20:1 ratio by proportionally less than a 1:1 ratio — log(20.1/19.9) is even smaller than log(1.0202) — while a strike that consumes a LARGE fraction of the minority guard breaks the buffer entirely. The physiological reading is sharp: the carbonic pair’s working band at ratio 20:1 is centred on pH 7.70 with its ±1 band spanning 6.70 to 8.70 — blood’s healthy range (7.35 to 7.45 in the medical registers) sits inside the band but off-centre, which is why respiratory and metabolic challenges to the ratio are sensed so keenly: the body must actively defend the 20:1 stocking, not just the pH.' },
    { kind: 'figure', caption: 'the blood register: ratio 20:1, log 20 = 1.301, pH = 6.4 + 1.301 = 7.701 — the carbonic pair parked two-tenths into its alkaline band, the healthy 7.4 strip seated beside.', svg: fphysQ(640, 360, 'Blood bicarbonate register with 20 to 1 ratio producing pH 7.701 beside the healthy 7.4 band', [
      pqTxt(320, 28, 'the blood register: H₂CO₃ / HCO₃⁻ at 20:1', 15, fpQ.ink, 'middle', '700'),
      pqBox(120, 70, 200, 56, fpQ.panel2, fpQ.amber),
      pqTxt(220, 92, 'ratio 0.024 / 0.0012 = 20', 13, fpQ.amber, 'middle', '700'),
      pqTxt(220, 114, 'log 20 = 1.301', 12.5, fpQ.ink),
      pqArrow(330, 98, 370, 98, fpQ.mid, 2),
      pqBox(380, 70, 200, 56, fpQ.panel, fpQ.teal),
      pqTxt(480, 92, 'pH = 6.4 + 1.301', 13, fpQ.tealInk, 'middle', '700'),
      pqTxt(480, 114, 'pH = 7.701', 13.5, fpQ.ink, 'middle', '700'),
      pqLine(100, 260, 560, 260, fpQ.ink, 2),
      pqBox(200, 280, 320, 26, fpQ.panel, fpQ.teal),
      pqTxt(360, 322, 'the ±1 working band: 6.70 → 8.70', 12, fpQ.tealInk, 'middle'),
      pqLine(323, 238, 323, 260, fpQ.red, 2.4),
      pqTxt(323, 226, '7.40 — the healthy strip', 12, fpQ.red, 'middle', '700'),
      pqLine(468, 238, 468, 260, fpQ.amber, 2.4),
      pqTxt(468, 226, '7.70 — this register', 12, fpQ.amber, 'middle', '700'),
      pqTxt(320, 356, 'twenty-to-one stocking parks the pH two-thirds of a unit above pKa — and the body defends the ratio itself', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 3 seats the register against its band, and the seating is the physiology. The carbonic pair’s pKa 6.4 anchors the strip; the 20:1 ratio parks the pH at 7.701, two-thirds of a unit into the alkaline half of the working band; the healthy-blood strip at 7.35-7.45 is drawn beside it, inside the band but noticeably below the 20:1 seat — the real blood buffer runs at a somewhat smaller ratio than the textbook example, and the medical registers carry the finer census. The teaching point is structural, not physiological: the Henderson equation prices ANY seating on the band, equal or not, and the ratio is the parking control. Park at 1:1 for pH = pKa; park at 10:1 for pKa + 1; park at 20:1 for pKa + 1.301. The body’s buffers, the laboratory’s buffers and the examination’s buffers all run on that one dial.' },
    { kind: 'heading', text: 'The Ammonia Buffer and the Named Pair' },
    { kind: 'para', text: 'NCERT’s own named buffer closes the family tour, and it lives on the BASIC half of the strip: the ammonium/ammonia pair. Stock NH₄⁺ (the acid guard, from ammonium chloride) with NH₃ (the base guard) and the pair’s pKa is 9.252 — priced in the previous lesson from the lock, Ka(NH₄⁺) = 5.6 × 10⁻¹⁰. At the equal-ratio seat the buffer holds pH 9.25, which is NCERT’s quoted register for the ammonia buffer, and the lock closes the loop: the base-guard strength Kb(NH₃) = 1.8 × 10⁻⁵ and the acid-guard strength Ka(NH₄⁺) = 5.6 × 10⁻¹⁰ multiply to 1.008 × 10⁻¹⁴, the water constant to rounding. The same equation, the same rungs, the same mol-ledger craft — transplanted to the alkaline band. A laboratory wanting a basic buffer picks the pair whose pKa sits near the target (the ammonium pair for 9.25, the carbonate pair for 10.3), stocks the ratio, and the Henderson equation does the rest. There is no separate machinery for basic buffers; there is only the strip, and the pairs seated along it.' },
    { kind: 'para', text: 'The two named registers — acetic at 4.74 and ammonium at 9.25 — also bracket the design rule worth carrying: every pair owns its ±1 working band (3.74-5.74 for the acetate pair, 8.25-10.25 for the ammonium pair), and the union of the bands tiles most of the strip. A target pH of 7.0 sits in the gap between the acetate band’s ceiling and the ammonium band’s floor — and indeed the common pairs struggle there, which is why the phosphate pair (pKa 7.2 for its middle step, the polybasic lesson’s preview) and the carbonic pair (6.4, and at 20:1 reaching 7.7) hold the neutral-to-alkaline duties in practice. Buffer DESIGN is band-matching: find the pair whose pKa is within a unit of the target, then stock the ratio. The equation prices any target within reach; the pKa census is what decides which targets are reachable at all.' },
    { kind: 'figure', caption: 'the working band in detail: the ratio ladder from 10:1 down to 1:10 spans pH pKa+1 to pKa−1 — the whole titration curve’s flat region compressed into one strip, with the blood seat and the ammonia seat placed.', svg: fphysQ(640, 340, 'Buffer working band from pKa minus 1 to pKa plus 1 with ratio ladder and named seats', [
      pqTxt(320, 28, 'the pKa ± 1 working band', 15, fpQ.ink, 'middle', '700'),
      pqLine(110, 200, 570, 200, fpQ.ink, 2),
      pqBox(150, 210, 380, 30, fpQ.panel, fpQ.teal),
      pqTxt(340, 230, 'the band where both guards survive honestly', 12, fpQ.tealInk, 'middle'),
      pqLine(150, 178, 150, 200, fpQ.orange, 2),
      pqTxt(150, 166, 'pKa + 1', 12, fpQ.orange, 'middle', '700'),
      pqTxt(150, 148, 'ratio 1:10', 11.5, fpQ.ink),
      pqLine(340, 178, 340, 200, fpQ.amber, 2),
      pqTxt(340, 166, 'pKa', 12.5, fpQ.amber, 'middle', '700'),
      pqTxt(340, 148, 'ratio 1:1', 11.5, fpQ.ink),
      pqLine(530, 178, 530, 200, fpQ.teal, 2),
      pqTxt(530, 166, 'pKa − 1', 12, fpQ.tealInk, 'middle', '700'),
      pqTxt(530, 148, 'ratio 10:1', 11.5, fpQ.ink),
      pqCircle(238, 262, 7, fpQ.white, fpQ.red, 2.4),
      pqTxt(210, 284, 'blood: 7.70 (20:1)', 11.5, fpQ.red, 'middle'),
      pqCircle(470, 262, 7, fpQ.white, fpQ.amber, 2.4),
      pqTxt(470, 284, 'ammonia buffer: 9.25 (equal seat)', 11.5, fpQ.amber, 'middle'),
      pqTxt(320, 318, 'outside the band one guard starves — the ratio between 10:1 and 1:10 is where buffers live', 12.5, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'derivation', title: 'The Henderson-Hasselbalch relation, derived from the mass-action law', statement: 'Three moves turn the acid constant Ka into the ratio-to-pH converter the whole lesson runs on.', steps: [{ label: 'Start at the constant', explanation: 'The conjugate pair obeys its mass-action definition, with both guards present at honest, comparable amounts:', formula: 'K_a = \\frac{[\\mathrm{H_3O^+}][\\mathrm{A^-}]}{[\\mathrm{HA}]}' }, { label: 'Solve for the hydrogen-ion census', explanation: 'Algebra that any register from the first two lessons permits: divide both sides by the base-guard concentration and multiply by the acid-guard concentration.', formula: '[\\mathrm{H_3O^+}] = K_a\\,\\frac{[\\mathrm{HA}]}{[\\mathrm{A^-}]}' }, { label: 'Take the negative logarithm', explanation: 'The log of a product is the sum of the logs; the log of the inverted concentration ratio flips sign, and the log of Ka is minus pKa — the signs cancel into the working form.', formula: '\\mathrm{pH} = \\mathrm{p}K_a + \\log\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}' }, { label: 'Read the seat', explanation: 'The equation is a converter with one dial: the ratio. Ratio 1 kills the logarithm (pH = pKa); every ten-fold step in the ratio moves the pH one unit. The mol ledger of the strike register supplies the ratio; the converter does the rest.', formula: '' }], result: 'pH = pKa + log([A⁻]/[HA]) — one dial, one logarithm, licensed inside the ±1 band' },
    { kind: 'para', text: 'The derivation is three lines, but its licence deserves the same honesty the dilution law received. The equation presumes the equilibrium can be read on CONCENTRATIONS — that the guards behave ideally and the water’s own census is negligible against theirs. Inside the band, where both guards sit at millimolar amounts or better, both presumptions hold to the decimals this chapter quotes, and the register’s replay confirms it: feed pH 4.749 back through the mass-action form and the hydrogen-ion census implied by the ratio matches the one implied by Ka. Near the band’s edges — a thousand-to-one ratio, or a buffer diluted so thin the guards approach water’s 10⁻⁷ M census — the presumptions fray exactly as they did in the extreme-dilute register, and the full equilibrium machinery takes over. The professional habit is the same one the whole chapter runs: state the licence, compute inside it, and let the replay confirm.' },
    { kind: 'heading', text: 'The Titration Map: Half-Equivalence Is the pKa Meter' },
    { kind: 'para', text: 'The same equation also reads the experiment where buffers are born: the titration of a weak acid by a strong base. Run NaOH into acetic acid and plot pH against the base added: the curve rises gently through an early plateau, sweeps steeply through the stoichiometric point, and levels into the basic excess — the S-shape every analytical chemistry course draws. The Henderson equation explains the plateau and the steepness with one idea: at every point along the early curve the flask IS a buffer — unconverted HA plus accumulated A⁻ coexisting — so the pH tracks the ratio, and the ratio changes slowly while both guards are stocked. The titration curve’s flat middle is the buffer band walked in slow motion, and its position on the pH axis is fixed by the pair’s pKa.' },
    { kind: 'para', text: 'The curve’s most useful landmark is the half-way seat. When the base added has converted EXACTLY HALF the acid — half-equivalence — the flask holds equal moles of HA and A⁻, the ratio is 1:1, the logarithm is zero, and the pH IS the pKa. This identity is the pKa meter of analytical chemistry: to measure an unknown acid’s constant, titrate it, read the pH at half the stoichiometric volume, and the meter hands over pKa directly — no algebra, no ICE table, one reading. (The curve itself is the shape drawn in Figure 4; the lesson carries no fabricated endpoint numbers, because the exact stoichiometric pH depends on the concentration and is the analytical course’s own register — the HALF-way seat, by contrast, is exact and concentration-free.) The identity also runs the design direction: a buffer at any target within the band is made by titrating to the matching ratio and stopping — half-equivalence for the pKa seat itself.' },
    { kind: 'figure', caption: 'the titration map (shape only): the S-curve’s flat buffer region centred on pH = pKa, the half-equivalence seat where [A⁻] = [HA], the steep sweep past the band — the curve is the Henderson strip walked by a burette.', svg: fphysQ(640, 420, 'Titration curve shape showing flat buffer region centred on pKa with half equivalence seat marked', [
      pqTxt(320, 28, 'the titration map: the buffer band walked by a burette', 15, fpQ.ink, 'middle', '700'),
      pqAxis(90, 360, 580, 70, 'base', 'pH'),
      pqLine(90, 90, 130, 96, fpQ.teal, 2.4),
      pqLine(130, 96, 190, 110, fpQ.teal, 2.4),
      pqLine(190, 110, 250, 130, fpQ.teal, 2.4),
      pqLine(250, 130, 310, 165, fpQ.teal, 2.4),
      pqLine(310, 165, 370, 250, fpQ.orange, 2.4),
      pqLine(370, 250, 430, 310, fpQ.orange, 2.4),
      pqLine(430, 310, 500, 335, fpQ.amber, 2.4),
      pqLine(500, 335, 570, 342, fpQ.amber, 2.4),
      pqBox(150, 128, 220, 84, fpQ.panel, fpQ.teal),
      pqTxt(260, 154, 'the buffer region', 12.5, fpQ.tealInk, 'middle', '700'),
      pqTxt(260, 178, 'both guards stocked —', 11.5, fpQ.ink, 'middle'),
      pqTxt(260, 194, 'pH walks the ratio slowly', 11.5, fpQ.ink, 'middle'),
      pqCircle(104, 180, 10.5, fpQ.white, fpQ.amber, 2.5),
      pqTxt(104, 184, '½', 11, fpQ.amber, 'middle', '700'),
      pqTxt(320, 120, 'half-equivalence: [A⁻] = [HA] → pH = pKa', 12, fpQ.amber, 'start', '700'),
      pqTxt(400, 252, 'the stoichiometric sweep', 12, fpQ.orange, 'start'),
      pqTxt(520, 300, 'excess base —', 11.5, fpQ.amber, 'start'),
      pqTxt(520, 316, 'the guards are spent', 11.5, fpQ.amber, 'start'),
      pqTxt(320, 386, 'the flat middle IS the pKa ± 1 band; the half-way seat IS the pKa meter', 12, fpQ.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 4 closes the loop with the previous lessons: the titration curve is the Henderson strip stretched along the burette’s axis. Its flat region is the ±1 band — both guards stocked, the ratio moving gently, the pH logging along. Its half-way seat is the equal-ratio rung, pH = pKa, the concentration-free landmark that measures constants. Past the band the guards are spent, the solution is the conjugate’s salt solution plus excess base, and the curve sweeps — the salt-hydrolysis lesson prices exactly that region for the acetate end. The map also prices buffer CAPACITY honestly: the band’s width is fixed by the ±1 ratio window (a ten-fold guard census either way), and the plateau’s LENGTH — how much base the buffer can absorb before the sweep — is set by how many moles of guards were stocked. Position from pKa and the ratio; capacity from the stock sizes. Two dials, one equation, one map.' },
    { kind: 'callout', tone: 'warn', title: 'The equation has a working range', text: 'Henderson-Hasselbalch is a licensed approximation, like the dilution law before it: it presumes both guards are stocked at comparable, honest amounts, so the ratio stays inside roughly the 10:1 to 1:10 window. Outside the band — at ratio 1000:1, say — the minority guard is a trace species, activity corrections and water’s own census stop being negligible, and the equation drifts. Quote buffer pH from the equation only inside the band; outside it, the full equilibrium register (the ICE machinery of the first lessons) takes over. Examiners rarely test the edge, but the honest habit of stating the licence costs nothing and marks well.' },
    { kind: 'table', caption: 'The named registers of the lesson, priced by one equation', head: ['Register', 'Pair', 'pKa', 'Ratio', 'pH'], rows: [['OpenStax acetate buffer (equal)', 'CH₃COOH / CH₃COO⁻', '4.74', '1:1', '4.74'], ['after 1.0 mL NaOH / 100 mL', 'same pair', '4.74', '0.0099 : 0.0101 → 1:1.0202', '4.75'], ['blood bicarbonate (the named example)', 'H₂CO₃ / HCO₃⁻', '6.4', '1:20', '7.701'], ['NCERT ammonia buffer', 'NH₄⁺ / NH₃', '9.252', '1:1', '9.25']] },
    { kind: 'example', title: 'Designing a buffer to order', steps: ['Target: a laboratory buffer at pH 5.00 from the acetate pair (pKa 4.74 OpenStax census).', 'Ratio: the equation rearranges to $\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]} = 10^{\\mathrm{pH} - \\mathrm{p}K_a} = 10^{0.26} = 1.82$ — stock acetate at 1.82 times the acid.', 'Check the band: the ratio 1.82 sits inside 10:1 → 1:10; the design is licensed.', 'Stock example: 0.10 mol HA needs 0.182 mol A⁻ — e.g. 0.100 mol acetic acid + 0.182 mol sodium acetate made up to a litre.', 'Audit: pH = 4.74 + log(1.82) = 4.74 + 0.26 = 5.00 — the equation replays the target exactly.'] },
    { kind: 'example', title: 'Reading the ΔpH arithmetic in both directions', steps: ['The acid strike: 1.0 mL of 0.10 M HCl converts 0.0001 mol of A⁻ into HA — the ratio falls from 1.000 to 0.9802.', 'log(0.9802) = −0.0087: the pH lands at 4.74 − 0.0087 = 4.731 — a hundredth down.', 'The base strike: the same dose converts HA into A⁻ — the ratio climbs to 1.0202, log +0.0087, pH 4.749.', 'Symmetry audit: the two movements are equal and opposite — 4.74 ± 0.009 — because the strikes are equal and the ledger is symmetric.', 'General form: ΔpH = log(ratio-after / ratio-before); a ten-fold relative change of either guard moves the pH by one unit, and any smaller strike prices proportionally.'] },
    { kind: 'para', text: 'The ΔpH arithmetic generalizes, and the general form is worth one careful sentence: the pH movement of ANY strike equals the logarithm of the ratio’s relative change. A strike that consumes a TENTH of the acid guard moves the ratio by a factor of about 1.11 — a movement of 0.046 units. A strike that consumes half the guard moves the ratio two-fold — 0.301 units. A strike that consumes NINE-TENTHS moves the ratio ten-fold — a full unit, at the band’s edge where the licensed equation is expiring. The pattern teaches capacity intuitively: the buffer’s mercy is logarithmic, so each additional decade of protection costs ten times the stock. Real buffer recipes price this directly: a “high-capacity” buffer is simply a CONCENTRATED one, and the recipe’s molarity is the capacity in disguise.' },
    { kind: 'callout', tone: 'exam', title: 'The three-sentence buffer answer', text: 'Examination answers on buffers earn full marks with a fixed structure: sentence one, the census — “the flask holds 0.0100 mol of each guard.” Sentence two, the ledger — “the strike’s 0.0001 mol of OH⁻ converts HA to A⁻, giving 0.0099 and 0.0101 mol.” Sentence three, the converter — “ratio 1.0202, log 0.0087, pH = 4.74 + 0.0087 = 4.749 ≈ 4.75.” Every mark-scheme line in buffer work is one of those three sentences; missing the census loses the ledger, missing the ledger loses the ratio, and quoting a pH without its sentence three is a guess with a decimal point.' },
    { kind: 'para', text: 'The lesson closes by gathering its three instruments into one habit. The Henderson-Hasselbalch equation is the converter — ratio to pH, one logarithm, licensed inside the ±1 band. The mol ledger is the accountant — strikes and conversions booked in moles, volumes cancelling, the ratio carried to the converter. The titration map is the picture — the band walked by the burette, the half-way seat measuring pKa for free. Together they price every named register on the strip: the acetate buffer at 4.74 resisting a strike to 4.75, the blood pair parked at 7.70 by a 20:1 stocking, the ammonia buffer seated at its 9.25 equal-ratio home. The next lesson leaves the two-guard world for acids with two protons to give — and the titration map’s S-curve grows a second step, priced by the same machinery twice over.' },
    { kind: 'callout', tone: 'historical', title: 'Henderson’s blood, Hasselbalch’s logarithm', text: 'The equation carries two names because it was assembled in two pieces. Lawrence Joseph Henderson, the Harvard biochemist, worked out the ratio form for the bicarbonate system in 1908 while pricing exactly the blood register this lesson carries — his 1913 book “Blood: A Study in General Physiology” built the whole treatment. Karl Albert Hasselbalch, the Danish physician, recast it in logarithmic form in 1916-17 for ease of use at the bench. The logarithm was the practical stroke: a ratio in a log is a pH in a subtraction. One equation, two countries, one blood sample — and it still prices every buffer on every bench a century later.' },
    { kind: 'para', text: 'The practical craft of MAKING a buffer deserves its paragraph, because the examination registers and the laboratory registers meet there. The design walk runs: pick the pair whose pKa sits nearest the target (the census of named pairs — acetate 4.74, phosphate 7.2, ammonium 9.25 — is the catalogue); compute the ratio from the rearranged equation, ratio $= 10^{\\mathrm{target} - \\mathrm{p}K_a}$; stock the guards at that ratio, choosing the absolute amounts to fix the capacity; and verify with the meter, adjusting the ratio if the activity corrections of real solutions drift the reading. The lab’s honest footnote: the equation prices the ideal census, and real buffers at 0.1 M carry small activity offsets — which is why every protocol ends with “adjust to the meter”. The arithmetic gets you within a few hundredths; the final calibration is experimental. The examination registers this lesson prices — 4.74, 4.75, 7.701, 9.25 — are the ideal-census values, and the craft is knowing both layers.' },
    { kind: 'para', text: 'One more connection ties this lesson to the chapters before and after: the common ion. The acetate buffer’s base guard IS the salt of a weak acid — sodium acetate dissolved in water would, alone, hydrolyze to a mildly basic solution (the salt-hydrolysis lesson prices it at pH 8.88 for 0.10 M). What the acid guard’s presence does is SUPPRESS that hydrolysis: the shared acetate sits in the mass-action ratio at a high concentration, forcing the equilibrium hard toward the acid partner, and the solution lands at 4.74 instead of 8.88. The same suppression logic prices the common-ion effect in the solubility lesson (a chloride stock crushing silver chloride’s solubility) — one law, wearing two coats. When the later lesson writes “the common ion suppresses the ionization”, the buffer is the worked precedent: both guards stocked, the ratio dialled, the pH pinned where the stock decides.' },
    { kind: 'table', caption: 'The ratio ladder for any pair — ten-fold steps on one dial', head: ['Ratio [A⁻]/[HA]', 'log', 'pH offset from pKa', 'Guard state'], rows: [['100:1', '+2', '+2.00', 'base guard dominates — past the licensed band'], ['10:1', '+1', '+1.00', 'band edge — base-heavy'], ['2:1', '+0.301', '+0.30', 'inside the band'], ['1:1', '0', '0.00', 'the equal seat, pH = pKa'], ['1:2', '−0.301', '−0.30', 'inside the band'], ['1:10', '−1', '−1.00', 'band edge — acid-heavy'], ['1:100', '−2', '−2.00', 'acid guard dominates — past the licensed band']] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A buffer holds 0.20 M acetic acid and 0.20 M sodium acetate (pKa 4.74). Its pH is —',
        options: ['4.74 — equal guards, the logarithm is zero', '4.44 — the doubled concentrations drop half a unit', '5.04 — doubled concentrations add half a unit', '0.301 — the log of the ratio itself, read as a pH'],
        answer: 1,
        explain: 'The equal-ratio seat: ratio 0.20/0.20 = 1, log 1 = 0, so pH = pKa = 4.74 exactly. Concentrations enter only through the RATIO — doubling both guards together leaves the pH untouched (it doubles the capacity instead). Option D quotes the log of the ratio without adding pKa — the equation’s two terms are not optional.' },
      { q: 'The OpenStax strike register: 1.0 mL of 0.10 M NaOH into 100 mL of the 0.10/0.10 acetate buffer. The honest pH after the strike is —',
        options: ['4.84 — the strike adds a tenth of a unit per millimole', '7.49 — the strike’s own base census, diluted in', '12.00 — a strong base sets the pH outright', '4.75 — the ratio walks 1.000 → 1.0202, log 0.0087, pH 4.749'],
        answer: 3,
        explain: 'The mol ledger: 0.0100 mol of each guard, the strike carries 0.0001 mol OH⁻, consumed by HA → 0.0099 mol HA and 0.0101 mol A⁻. Ratio 1.0202, log 0.0087, pH = 4.74 + 0.0087 = 4.749 ≈ 4.75. Options A and C forget the guards consume the strike entirely; B ignores the buffer machinery altogether.' },
      { q: 'The blood register: H₂CO₃/HCO₃⁻ with pKa 6.4 and censuses 0.0012 M and 0.024 M. The Henderson equation prices the blood’s pH at —',
        options: ['6.4 — the equal-ratio seat, since the pair is a buffer', '7.70 — 6.4 + log(20) = 6.4 + 1.301', '5.10 — 6.4 minus the log of the ratio', '8.70 — the band’s ceiling, where buffers cap'],
        answer: 1,
        explain: 'The ratio is 0.024/0.0012 = 20, log 20 = 1.301, so pH = 6.4 + 1.301 = 7.701. The equal seat 6.4 would need equal guards — blood stocks its base guard twenty-fold to park the pH in the alkaline band. Option C subtracts when the base-heavy ratio ADDS; D is the band edge, not this register’s seat.' },
      { q: 'At half-equivalence on the weak-acid titration curve, the pH equals —',
        options: ['pKa exactly — [A⁻] = [HA], the logarithm vanishes', '7.00 — neutrality, always', 'the stoichiometric point’s pH, whatever it is', '14 − pKb, needing the base constant first'],
        answer: 0,
        explain: 'Half the acid converted means equal moles of HA and A⁻: the ratio is 1:1, log 1 = 0, and pH = pKa exactly — concentration-free, the curve’s pKa meter. The stoichiometric point (option C) arrives later and lands ABOVE 7 for a weak acid (its conjugate’s salt solution); neutrality is the STRONG-acid register’s seat.' },
      { q: 'A buffer’s capacity — how much acid or base it can absorb before the pH runs — is set by —',
        options: ['the STOCKED AMOUNTS of both guards — moles available to consume the strike', 'the pKa alone — stronger pairs hold more', 'the ratio alone — a 10:1 buffer absorbs most', 'the pH of the solution'],
        answer: 0,
        explain: 'Capacity is the moles of guards stocked: a litre of 1.0 M/1.0 M acetate buffer absorbs ten times the strike that 0.10 M/0.10 M does at the SAME pH 4.74 — the two-buffer comparison priced it at ten-fold different movement. Position and capacity are independent dials: the pKa and ratio set WHERE the buffer holds; the stock sizes set HOW MUCH it can hold.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price these equal-ratio buffers by the Henderson seat: (a) acetate pair at pKa 4.74; (b) ammonium pair at pKa 9.252; (c) formate pair at pKa 3.745.',
          solution: ['Equal ratio means the logarithm is zero in every case: pH = pKa + log(1) = pKa + 0.', '(a) pH = 4.74 — the OpenStax acetate seat.', '(b) pH = 9.252 — the NCERT ammonia-buffer register, 9.25 to rounding.', '(c) pH = 3.745 — the formic/formate seat from the Table 6.6 census.'],
          answer: '(a) 4.74; (b) 9.25 (9.252); (c) 3.745 — the equal seat is always the pKa' },
        { q: 'Convert ratios to pH for the acetate pair (pKa 4.74): (a) [A⁻]/[HA] = 1:10; (b) 10:1; (c) 2:1.',
          solution: ['(a) log(1/10) = −1.00: pH = 4.74 − 1.00 = 3.74 — the acid-heavy rung.', '(b) log(10/1) = +1.00: pH = 4.74 + 1.00 = 5.74 — the base-heavy rung.', '(c) log 2 = 0.301: pH = 4.74 + 0.301 = 5.04 — between the rungs, priced by the same logarithm.'],
          answer: '(a) 3.74; (b) 5.74; (c) 5.04 — ten-fold ratio per pH unit, exactly' },
      ] },
      { level: 'L3', questions: [
        { q: 'The strike in reverse: 1.0 mL of 0.10 M HCl is added to 100 mL of the 0.10/0.10 acetate buffer. Run the mol ledger and price the pH after.',
          solution: ['Strike census: 0.0001 mol H₃O⁺ consumed by the base guard A⁻.', 'Convert: A⁻ → 0.0100 − 0.0001 = 0.0099 mol; HA → 0.0100 + 0.0001 = 0.0101 mol.', 'Ratio: [A⁻]/[HA] = 0.0099/0.0101 = 0.9802; log(0.9802) = −0.0087.', 'pH = 4.74 − 0.0087 = 4.731 — the same hundredth of mercy, in the acidic direction.'],
          answer: 'pH 4.731 (≈ 4.73) — the buffer resists from both sides' },
        { q: 'A physiologist needs a bicarbonate working buffer at pH 7.40 from a pair with pKa 6.4. What ratio of HCO₃⁻ to H₂CO₃ parks the pH there, and how does it compare with the named 20:1 register?',
          solution: ['Rearrange: $\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]} = 10^{\\mathrm{pH} - \\mathrm{p}K_a} = 10^{7.40 - 6.4} = 10^{1.00} = 10$.', 'The 10:1 ratio parks the pH exactly one unit above pKa — a band-edge seat.', 'The named register’s 20:1 parks at 6.4 + log 20 = 7.701 — two-thirds of a unit up.', 'Reading: pH 7.40 needs the pair stocked at 10:1; the named register’s 20:1 rides higher — the body’s finer census holds 7.40 with the actual blood ratios, and this textbook register is the worked example, not the physiological census.'],
          answer: '10:1 parks pH 7.40; the named 20:1 register parks 7.70 — one log unit apart is one pH unit' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full resistance monster: 5.0 mL of 0.10 M NaOH strikes 100 mL of the 0.10/0.10 acetate buffer. Run the ledger, price the pH, compare with the 1.0 mL register, and state where the buffer’s mercy ends.',
          solution: ['Strike: 5.0 mL × 0.10 M = 0.0005 mol OH⁻; consumed by HA.', 'Ledger: HA → 0.0100 − 0.0005 = 0.0095 mol; A⁻ → 0.0100 + 0.0005 = 0.0105 mol.', 'Ratio: 0.0105/0.0095 = 1.1053; log = 0.0346; pH = 4.74 + 0.0346 = 4.775.', 'Compare: five times the strike moved the pH five times as far in the ledger (0.0005 mol) but only 0.035 units — the logarithm still absorbs it.', 'The mercy ends when a guard starves: a strike carrying 0.0100 mol OH⁻ consumes ALL the HA; past that point the solution is acetate’s salt solution (the hydrolysis lesson’s register) and the pH sweeps — the buffer band’s honest boundary.'],
          figures: [{ caption: 'the mol ledger for the 5.0 mL strike — the arithmetic that prices the pH and finds the band’s edge.', svg: fphysQ(640, 320, 'Mol ledger for the five millilitre sodium hydroxide strike on the acetate buffer with band edge', [
            pqTxt(320, 28, 'the 5.0 mL strike, booked in moles', 15, fpQ.ink, 'middle', '700'),
            pqLine(90, 70, 560, 70, fpQ.ink, 1.6),
            pqTxt(120, 96, 'start', 12.5, fpQ.ink, 'start', '700'),
            pqTxt(560, 96, 'HA 0.0100 · A⁻ 0.0100', 12.5, fpQ.ink, 'end'),
            pqLine(90, 112, 560, 112, fpQ.sep, 1.2, '5 5'),
            pqTxt(120, 138, 'strike', 12.5, fpQ.orange, 'start', '700'),
            pqTxt(560, 138, '0.0005 mol OH⁻ — consumed by HA', 12.5, fpQ.orange, 'end'),
            pqLine(90, 154, 560, 154, fpQ.sep, 1.2, '5 5'),
            pqTxt(120, 180, 'after', 12.5, fpQ.tealInk, 'start', '700'),
            pqTxt(560, 180, 'HA 0.0095 · A⁻ 0.0105', 12.5, fpQ.tealInk, 'end'),
            pqLine(90, 196, 560, 196, fpQ.sep, 1.2, '5 5'),
            pqTxt(120, 222, 'ratio', 12.5, fpQ.ink, 'start', '700'),
            pqTxt(560, 222, '0.0105/0.0095 = 1.1053 → log 0.0346', 12.5, fpQ.ink, 'end'),
            pqBox(150, 246, 340, 46, fpQ.panel, fpQ.teal),
            pqTxt(320, 264, 'pH = 4.74 + 0.0346 = 4.775', 14, fpQ.tealInk, 'middle', '700'),
            pqTxt(320, 300, 'the band’s edge: a strike of 0.0100 mol starves the HA guard — past it, the sweep', 12, fpQ.ink, 'middle'),
          ]) }],
          answer: 'pH 4.775; the mercy ends when a guard is consumed to nothing (0.0100 mol here)' },
        { q: 'The two-register comparison monster: 100 mL of buffer A is 0.10/0.10 acetate (pH 4.74); 100 mL of buffer B is 0.010/0.010 acetate (pH 4.74). The same 1.0 mL of 0.10 M NaOH strikes both. Price both pH-after values and state what the comparison teaches about position versus capacity.',
          solution: ['Buffer A ledger: 0.0100 mol guards; after the strike 0.0099/0.0101; ratio 1.0202; pH = 4.749.', 'Buffer B ledger: 0.0010 mol guards; the strike’s 0.0001 mol consumes a TENTH of the HA guard: 0.0009/0.0011; ratio 1.2222; log = 0.0872.', 'pH(B) = 4.74 + 0.0872 = 4.827 — ten times the movement of buffer A, at the same starting pH.', 'The lesson: position (pKa and ratio) is identical for both; capacity (stocked moles) differs ten-fold, and the strike prices the difference.', 'General law: the fractional movement of the guards is what the log prices — a fixed strike hurts a thin buffer ten times more than a rich one, whatever the shared pH.'],
          figures: [{ caption: 'the two ledgers side by side — same pH before, ten-fold different movement after, capacity priced in moles.', svg: fphysQ(640, 340, 'Two buffer ledgers compared showing equal starting pH and different strike responses', [
            pqTxt(320, 28, 'same pH, different capacity: A (0.10 M guards) vs B (0.010 M guards)', 15, fpQ.ink, 'middle', '700'),
            pqBox(60, 60, 250, 120, fpQ.panel, fpQ.teal),
            pqTxt(185, 86, 'buffer A — the rich guard', 12.5, fpQ.tealInk, 'middle', '700'),
            pqTxt(185, 112, '0.0100 mol each guard', 12, fpQ.ink),
            pqTxt(185, 136, 'strike consumes 1/100th of HA', 12, fpQ.ink),
            pqTxt(185, 162, 'ratio 1.0202 → pH 4.749', 12.5, fpQ.tealInk, 'middle', '700'),
            pqBox(330, 60, 250, 120, fpQ.panel2, fpQ.amber),
            pqTxt(455, 86, 'buffer B — the thin guard', 12.5, fpQ.amber, 'middle', '700'),
            pqTxt(455, 112, '0.0010 mol each guard', 12, fpQ.ink),
            pqTxt(455, 136, 'strike consumes 1/10th of HA', 12, fpQ.ink),
            pqTxt(455, 162, 'ratio 1.2222 → pH 4.827', 12.5, fpQ.amber, 'middle', '700'),
            pqLine(120, 230, 520, 230, fpQ.ink, 1.6),
            pqTxt(320, 222, 'pH movement: A +0.009 · B +0.087 — ten-fold, from stock sizes alone', 12, fpQ.ink, 'middle'),
            pqTxt(320, 268, 'position = pKa and ratio (both 4.74) · capacity = stocked moles (A ten times B)', 12.5, fpQ.tealInk, 'middle'),
            pqTxt(320, 300, 'the two dials are independent — an examination question prices whichever it names', 12, fpQ.ink, 'middle'),
          ]) }],
          answer: 'A: pH 4.749 (+0.009); B: pH 4.827 (+0.087) — same position, ten-fold different capacity' },
      ] },
    ] },
  ],
}

export const lessonFphys404: Lesson = {
  id: 'pchem-polybasic-acids',
  number: '4.4',
  title: 'Polybasic Acids and Polyacidic Bases',
  concepts: ['stepwise ionization', 'Ka1 and Ka2', 'the Ka2 << Ka1 rule', 'first-proton dominance', 'the carbonic register from the blood pKa', 'speciation zones', 'polyacidic bases run in reverse'],
  objectives: [
    'Write the stepwise ionization of a diprotic acid and state the universal stepwise rule: each successive constant is smaller because the next proton leaves a more negative species.',
    'Price the carbonic register honestly: Ka1 = 10⁻⁶·⁴ = 3.98 × 10⁻⁷ (from the verified blood pKa 6.4), and 0.01 M H₂CO₃ → [H⁺] = √(Ka1·c) = 6.31 × 10⁻⁵, pH 4.20.',
    'Apply the first-proton dominance and say exactly when Ka2 may be ignored — and build the honesty callout: the unverified Table 6.8 rows are NOT fabricated here.',
    'Read the speciation fork: H₂CO₃ left of the verified pH 6.4 boundary, HCO₃⁻ right of it, the CO₃²⁻ zone carried qualitatively.',
    'Run the polyacidic ladder in reverse — carbonate taking two protons with Kb1 >> Kb2 — and connect the cation register (Zn(OH)₂) to the salt-hydrolysis lesson.',
  ],
  prerequisites: ['pchem-buffers-henderson', 'pchem-constant-arithmetic'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Acids With More Than One Proton to Give' },
    { kind: 'para', text: 'Every acid this chapter has priced so far carried exactly one ionizable proton. But the acids of the real bench — and of the real world — often carry two or three: carbonic acid holds two, sulphuric acid holds two, phosphoric acid holds three. Such acids are POLYBASIC, and their extra protons change the bookkeeping in one structural way: they do NOT leave simultaneously. Each proton departs in its own step, with its own equilibrium constant — Ka1 for the first departure, Ka2 for the second, Ka3 where a third exists — and the steps run in strict sequence. The molecule cannot lose its second proton before its first, because the second departure happens from the product of the first. The ionization is a staircase, not a leap, and each stair has its own constant, its own licence check, and its own dominance census. This lesson builds the staircase, prices its named register (the carbonate system, the chemistry of blood and soda water), and states — with unusual care — exactly which numbers the honest text layer carries and which it does not.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-4-carbonate.webp', alt: 'A glass of sparkling water with active streams of carbon dioxide bubbles rising through the liquid toward the surface in bright daylight', caption: 'Soda water runs the carbonate register live: dissolved CO₂ as carbonic acid releasing its first proton — the fizz is the polybasic staircase breathing.' },
    { kind: 'para', text: 'The photograph holds the lesson’s named register in suspension. Every rising bubble is carbon dioxide — the anhydride of carbonic acid — and the dissolved fraction between the bubbles is the acid itself, H₂CO₃, sitting on its two-step staircase: the first proton departing to give HCO₃⁻ under Ka1, the second (far rarer) departing to give CO₃²⁻ under Ka2. The drink’s sharp taste and its pH of roughly 4 sit on the FIRST stair alone; the second stair contributes almost nothing to the hydrogen-ion census at these dilutions. The same staircase, in a different vessel, is blood’s buffer system — the previous lesson priced its bicarbonate half at the 20:1 blood ratio, and this lesson prices the acid half’s stepwise constants. One chemistry, two benches: the fizz and the bloodstream run the same Ka1.' },
    { kind: 'para', text: 'Why do the steps never run together? The physical reason is charge. The first proton leaves a NEUTRAL molecule — H₂CO₃ is uncharged, and separating a positive proton from an uncharged framework costs a definite, modest energy. The second proton leaves a NEGATIVE ion — HCO₃⁻ already carries its minus charge, and pulling yet another positive proton away from a negatively charged framework means tearing against electrostatic attraction that the first departure never faced. The ionized product holds its remaining protons more tightly than the neutral parent held its first. That asymmetry is universal: EVERY polybasic acid’s second constant is smaller than its first, usually by a large factor — the rule Ka2 << Ka1 that organizes the whole lesson. The staircase not only descends; each stair is harder to climb than the last, and the difficulty is readable straight off the charges.' },
    { kind: 'para', text: 'Polybasic acids are not exotic specimens; they are the chemical default of living and industrial matter, and naming their stations is worth a paragraph. Phosphoric acid, H₃PO₄, carries THREE ionizable protons and builds its three-stair ladder into DNA’s backbone (the phosphate diester links), into ATP’s energy currency (the terminal phosphate’s departure prices biology’s energy bookkeeping), and into fertilizers and cola drinks. Sulphuric acid, H₂SO₄, the industrial chemical manufactured in the largest tonnage on Earth, is diprotic — and its FIRST stair is the strongest ionization chemistry carries at scale, while its second stair is merely strong, which is why sulphate salts of alkali metals are neutral and hydrogen-sulphate salts are still mildly acidic. Carbonic acid, the lesson’s register, is the atmosphere’s own acid — every raindrop is a dilute carbonic solution from dissolved CO₂. The staircase is thus not a chapter curiosity but the shape of acid chemistry outside the laboratory: whenever the bench meets biology, weather or industry, the acids it meets are polybasic and the bookkeeping is the one this lesson builds.' },
    { kind: 'para', text: 'The historical layer of the staircase is quick to tell and worth telling. The stepwise view emerged in the same 1880s wave that produced the dilution law: once Ostwald and Arrhenius had established that ionization was partial and measurable, the polybasic acids’ multiple constants were tabulated within a decade, and the observation that successive constants fall by large factors was immediately recognized as the charge argument in data form. Ostwald himself catalogued the constants of dozens of acids — the pKa strip of the pH-families lesson descends from those tables — and the stepwise rule carried his name in the older texts. The modern layer adds nothing to the rule; it refines the numbers and explains the charge argument with electrostatics. The lesson’s honesty habit — quote only constants the verified layer carries — is the same discipline Ostwald ran with his conductivity cells: measure, register, and let the register rule the prose.' },
    { kind: 'callout', tone: 'insight', title: 'Charge prices the staircase', text: 'The Ka2 << Ka1 rule is electrostatics in disguise: the first proton leaves a neutral species, the second leaves an anion, and like charges repel — so the second proton’s departure fights the negative charge already on the molecule. The same logic in reverse organizes polyacidic bases: the first proton ADDED to a neutral base is easy, the second added to a CATION is hard, so Kb1 >> Kb2. Every stepwise census in acid-base chemistry descends from this one sentence: each successive hand-off fights a stronger electrostatic bill.' },
    { kind: 'heading', text: 'The Named Register: Carbonic Acid Priced Honestly' },
    { kind: 'para', text: 'The lesson’s numbers come from the previous lesson’s blood register, and the inheritance is deliberate. The blood buffer was priced with pKa = 6.4 for the carbonic pair — a verified, carried constant — and 6.4 converts to a first constant by one antilogarithm: $K_{a1} = 10^{-6.4} = 3.98 \\times 10^{-7}$. This is the lesson’s Ka1, and its provenance is the point: it descends from the worked blood register, the only carbonic constant the chapter’s honest text layer carries. With Ka1 in hand, the working ladder of the pH-families lesson prices any dilution directly. For a 0.01 M solution of carbonic acid: $[\\mathrm{H^+}] = \\sqrt{K_{a1}\\,c} = \\sqrt{3.98 \\times 10^{-7} \\times 0.01} = \\sqrt{3.98 \\times 10^{-9}} = 6.31 \\times 10^{-5}$ M. The pH reads −log(6.31 × 10⁻⁵) = 4.20. The licence check rides along: α = √(Ka1/c) = √(3.98 × 10⁻⁵) = 0.0063 — comfortably under the 0.05 line, the shortcut licensed, the pH figure honest.' },
    { kind: 'para', text: 'The honesty callout is the heart of this register, and it deserves its own paragraph rather than a footnote. The full NCERT table of stepwise constants (the Table 6.8 register of the source text) lists Ka2 and Ka3 rows for the polybasic census — but those exact rows are NOT in the banked text layer this chapter is built from, and this lesson will not fabricate them. What the verified layer carries: the Ka1 = 3.98 × 10⁻⁷ from the blood pKa; the conjugate ladder’s Kb values for F⁻, HCOO⁻ and CN⁻; and the universal stepwise RULE that Ka2 << Ka1, carried as a rule rather than a number. Every figure and every exercise below is built on that honest foundation: the second stage is DRAWN as the negligible sliver it truly is, labelled qualitatively, and never assigned an invented constant. The teaching point doubles as the chapter’s integrity habit — a register built from what the text layer actually carries is worth more than a register decorated with numbers nobody verified.' },
    { kind: 'para', text: 'The first-proton dominance is the rule that makes the honest omission legitimate, and it can be stated as a census argument. For a diprotic acid at honest dilution, the hydrogen-ion census is supplied overwhelmingly by the FIRST stage: [H⁺] ≈ √(Ka1·c), as priced. The second stage’s contribution is suppressed twice over — once because Ka2 << Ka1, and once because the first stage’s own hydrogen-ion census pushes the second equilibrium backward (the same common-ion suppression the buffer lesson priced, here wearing the stepwise coat). The teaching rule of thumb the source texts carry: the second stage matters only when its constant sits within about a factor of a thousand of the first — a ratio rule — and the carbonic system sits far outside that closeness. So the 0.01 M flask’s pH 4.20 is the FIRST STAIR’S number alone, and the honest second stage adds a correction buried beneath the third decimal. The dilution ladder confirms the first-stage rule: 0.02 M carbonic acid prices to [H⁺] = √(3.98 × 10⁻⁷ × 0.02) = 8.92 × 10⁻⁵, pH 4.049 — the same ladder behaviour as the monobasic family, because the same stair is doing all the work.' },
    { kind: 'figure', caption: 'the first-proton dominance: the 0.01 M carbonic register at [H⁺] = 6.31 × 10⁻⁵ (pH 4.20) with the second stage drawn as the negligible sliver it is — the honest boundary where the unverified table stops and the rule takes over.', svg: fphysR(640, 380, 'First proton dominance register showing hydrogen ion bar with negligible second stage sliver', [
      prTxt(320, 28, '0.01 M H₂CO₃: who supplies the [H⁺]?', 15, fpR.ink, 'middle', '700'),
      prLine(90, 290, 560, 290, fpR.ink, 1.6),
      prBox(140, 175, 130, 115, fpR.panel, fpR.teal),
      prTxt(205, 163, '[H⁺] = 6.31×10⁻⁵', 13, fpR.tealInk, 'middle', '700'),
      prTxt(205, 312, 'stage 1 (Ka1 = 3.98×10⁻⁷)', 12, fpR.tealInk),
      prTxt(205, 330, 'pH 4.20 — the whole census', 12, fpR.ink),
      prBox(380, 272, 130, 18, fpR.panel2, fpR.amber),
      prTxt(445, 262, 'stage 2 (Ka2): the sliver', 12, fpR.amber, 'middle', '700'),
      prTxt(445, 312, 'suppressed twice: Ka2 << Ka1', 12, fpR.ink),
      prTxt(445, 330, '+ the common-ion push-back', 12, fpR.ink),
      prArrow(280, 200, 372, 262, fpR.mid, 1.8),
      prTxt(320, 356, 'the honest boundary: Ka1 carried, the RULE Ka2 << Ka1 — the sliver drawn, never numbered', 12, fpR.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The antilogarithm that produced Ka1 deserves its own line of craft, because it is a skill the examination hall prices separately from the ladder. The blood register carried pKa = 6.4; the conversion runs Ka = $10^{-\\mathrm{p}K_a} = 10^{-6.4}$, and evaluating that cleanly needs the split 10⁻⁶·⁴ = 10⁰·⁶ × 10⁻⁷ = 3.98 × 10⁻⁷ — the fractional exponent read off the standard 10⁰·⁶ ≈ 4 register. (The honest check: 10⁰·⁶ = 3.981, the calculator value; the engine’s register carries 3.98 × 10⁻⁷.) The reverse direction earns marks too: from a Ka to its pKa is one logarithm, and the carbonic pair’s pKa 6.4 is how the buffer lesson received it. Working both directions on the same number — 6.4 to 3.98 × 10⁻⁷ and back — is the fastest way to own the log-antilog pair, and every register in this chapter’s remaining seats assumes the skill.' },
    { kind: 'para', text: 'The dominance census also has a quantitative face worth one paragraph, because it tells you WHEN the honest first-stair treatment could ever fail. The rule of thumb the source texts carry: the second stage matters when its constant sits within about a factor of a thousand of the first. Real polybasic acids almost never come that close — the electrostatic charge argument pushes the constants apart by many powers of ten — which is why the first-stair treatment is not merely convenient but nearly always honest. The rare exceptions (a few organic diacids with two similarly-placed carboxyl groups) are the analytical course’s own register; this chapter’s named systems — carbonic, phosphoric, sulphuric — all descend their stairs with wide gaps. So the honest layer’s rule-based treatment of stage 2 is not a corner-cut: it is the physics-correct treatment for every system the chapter prices, and the falsifiable claim in the exercises names exactly the evidence that would ever force a numbered Ka2 into the register.' },
    { kind: 'heading', text: 'The Speciation Fork: Where Each Form Lives' },
    { kind: 'para', text: 'A diprotic system is not one species but a family — H₂CO₃, HCO₃⁻, CO₃²⁻ — and the pH decides which member dominates. The reading comes straight from the Henderson seat of the previous lesson: when the pH equals a pair’s pKa, its two members coexist equally; when the pH sits below the pKa, the ACID form wins; above it, the BASE form wins. The carbonic system’s verified boundary is pH 6.4 (the blood pKa): left of 6.4 the flask is H₂CO₃ country — and the 0.01 M register’s pH 4.20 sits deep in that zone, consistent with a flask that is mostly intact carbonic acid with a few parts-per-thousand ionized. Right of 6.4 the bicarbonate ion takes over — which is exactly why blood, parked at 7.4-7.7, carries its buffer as bicarbonate with a small carbonic-acid stock: the 20:1 ratio of the previous lesson is the speciation fork READ as a stocking census.' },
    { kind: 'para', text: 'The second fork — where HCO₃⁻ hands over to CO₃²⁻ — belongs to the second stair, and the honest text layer’s treatment is deliberately qualitative: the carbonate zone lies at higher pH than the bicarbonate zone (the second departure fights the negative charge, so it takes a strongly basic flask to strip the second proton), but this lesson draws no fabricated boundary NUMBER for it. The qualitative fork is enough for the chemistry that matters here: washing-soda solutions and carbonate minerals live in strongly basic territory where the CO₃²⁻ form dominates; normal water and blood live around and above the first fork where HCO₃⁻ dominates; soda water and acid rains live below 6.4 where H₂CO₃ dominates. One axis, two forks, three zones — and the verified number pins the first fork exactly where blood and soda water need it.' },
    { kind: 'figure', caption: 'the speciation fork: the H₂CO₃ zone left of the verified pH 6.4 boundary, the HCO₃⁻ zone right of it, the CO₃²⁻ zone drawn qualitatively at high pH — with the lesson’s registers seated (soda water 4.20, blood 7.4-7.7).', svg: fphysR(640, 400, 'Speciation fork showing carbonic acid bicarbonate and carbonate zones along the pH axis', [
      prTxt(320, 28, 'the speciation fork: who dominates at which pH', 15, fpR.ink, 'middle', '700'),
      prLine(100, 230, 580, 230, fpR.ink, 2),
      prBox(100, 120, 180, 80, fpR.panel, fpR.teal),
      prTxt(190, 148, 'H₂CO₃ zone', 13, fpR.tealInk, 'middle', '700'),
      prTxt(190, 172, 'pH < 6.4 (verified boundary)', 11.5, fpR.ink),
      prTxt(190, 192, 'soda water: pH 4.20 sits here', 11.5, fpR.amber),
      prBox(280, 120, 160, 80, fpR.panel2, fpR.mid),
      prTxt(360, 148, 'HCO₃⁻ zone', 13, fpR.mid, 'middle', '700'),
      prTxt(360, 172, 'pH > 6.4', 11.5, fpR.ink),
      prTxt(360, 196, 'blood: 7.4-7.7 here', 11.5, fpR.amber),
      prBox(440, 120, 140, 80, fpR.white, fpR.sep),
      prTxt(510, 148, 'CO₃²⁻ zone', 13, fpR.amber, 'middle', '700'),
      prTxt(510, 172, 'strongly basic —', 11.5, fpR.ink),
      prTxt(510, 196, 'qualitative only', 11, fpR.red),
      prLine(318, 210, 318, 250, fpR.red, 2.4),
      prTxt(300, 264, 'pH 6.4 — the first fork', 12, fpR.red, 'middle', '700'),
      prTxt(318, 282, 'Ka1 = 3.98×10⁻⁷', 12, fpR.tealInk, 'middle', '700'),
      prLine(470, 210, 470, 240, fpR.sep, 2),
      prTxt(500, 262, 'the second fork: drawn, not numbered', 11.5, fpR.amber, 'middle'),
      prTxt(320, 320, 'one axis, two forks, three zones — the first fork pinned exactly, the second carried honestly as shape', 12.5, fpR.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fork also reads the physiology that made the carbonic register famous, and the reading is one sentence per zone. Blood’s carbon dioxide — the waste of respiration — travels mostly AS bicarbonate: dissolved in the plasma right of the 6.4 fork, where the HCO₃⁻ zone dominates and the 20:1 stocking holds the pH. In the tissues, locally higher CO₂ pushes some equilibrium leftward across the fork, the hydrogen-ion census rises, and the buffer lesson’s ratio shifts — the body reads its own chemistry through the fork. In the lungs, CO₂ is blown off, the equilibrium pulls rightward back across the fork, and the census resets. The speciation fork is thus not a diagram on a page but the working mechanism of gas transport: the same two-fork chemistry that fizzes soda water moves every breath’s worth of carbon dioxide through the bloodstream. One ladder, priced at one verified constant, doing atmospheric, physiological and industrial duty at once.' },
    { kind: 'table', caption: 'The speciation census of the carbonate system, seated on the pH axis', head: ['Zone', 'pH territory', 'Dominant form', 'Named resident'], rows: [['acid zone', 'left of 6.4 (verified boundary)', 'H₂CO₃', 'soda water at pH 4.20; ordinary rain'], ['bicarbonate zone', 'right of 6.4, before the qualitative second fork', 'HCO₃⁻', 'blood at 7.4-7.7; the 20:1 buffer register'], ['carbonate zone', 'strongly basic, past the second fork (qualitative)', 'CO₃²⁻', 'washing-soda solutions; carbonate minerals']] },
    { kind: 'heading', text: 'The Diprotic ICE Anatomy: Two Stairs, One Census' },
    { kind: 'para', text: 'The full bookkeeping makes the dominance visible as arithmetic. Stage one runs the familiar ICE census: 0.01 M of H₂CO₃ starts, a fraction α₁ ionizes, and the equilibrium row reads 0.01(1 − α₁) of H₂CO₃ with α₁ × 0.01 of H⁺ and HCO₃⁻. The first constant prices it: $3.98 \\times 10^{-7} = \\frac{(0.01\\,\\alpha_1)^2}{0.01(1-\\alpha_1)}$, solved by the licensed ladder to α₁ = 0.0063 and the 6.31 × 10⁻⁵ M hydrogen-ion census. Stage two starts from stage one’s product: the HCO₃⁻ census (essentially 6.31 × 10⁻⁵ M) now faces its own departure to CO₃²⁻, with its own constant and — crucially — with the stage-one hydrogen ion ALREADY in the flask suppressing it. The second stage’s ICE row would carry [H⁺] = 6.31 × 10⁻⁵ + (the second stage’s own contribution), and that own-contribution is the sliver: suppressed by the rule and by the common ion, it never moves the third decimal of the pH. The anatomy lesson is structural: stage two’s bookkeeping EXISTS and is drawn, but at honest dilution its census rows are dominated by stage one’s inherited numbers — the staircase is real, and the first stair carries the traffic.' },
    { kind: 'figure', caption: 'the diprotic ICE anatomy: stage 1 priced fully, stage 2 drawn with its inherited census and the crossed-circle chip marking where the honest dilution rule retires it.', svg: fphysR(640, 420, 'Diprotic ICE anatomy with two stacked stages and the second stage marked as retired at honest dilution', [
      prTxt(320, 28, 'two stairs, one census: the diprotic ICE anatomy', 15, fpR.ink, 'middle', '700'),
      prBox(90, 60, 460, 130, fpR.panel, fpR.teal),
      prTxt(320, 84, 'STAGE 1 — H₂CO₃ → H⁺ + HCO₃⁻ (Ka1, priced)', 13, fpR.tealInk, 'middle', '700'),
      prTxt(320, 110, 'initial 0.01 M · change −0.01α₁ · equilibrium 0.01(1−α₁)', 12, fpR.ink),
      prTxt(320, 134, 'α₁ = 0.0063 → [H⁺] = 6.31×10⁻⁵ M → pH 4.20', 12.5, fpR.tealInk, 'middle', '700'),
      prTxt(320, 162, 'the licensed ladder: α₁ well under the 0.05 line', 11.5, fpR.ink),
      prArrow(320, 196, 320, 226, fpR.mid, 2),
      prTxt(336, 216, 'the product feeds stage 2', 11.5, fpR.ink, 'start'),
      prBox(90, 232, 460, 120, fpR.panel2, fpR.amber),
      prTxt(320, 256, 'STAGE 2 — HCO₃⁻ → H⁺ + CO₃²⁻ (Ka2, the sliver)', 13, fpR.amber, 'middle', '700'),
      prTxt(320, 282, 'initial: the inherited 6.31×10⁻⁵ M of HCO₃⁻', 12, fpR.ink),
      prTxt(320, 306, 'suppressed by Ka2 << Ka1 AND the common-ion [H⁺]', 12, fpR.ink),
      prCircle(104, 326, 9, fpR.white, fpR.red, 2.2),
      prLine(98, 320, 110, 332, fpR.red, 2),
      prLine(98, 332, 110, 320, fpR.red, 2),
      prTxt(120, 330, 'at honest dilution: retired from the pH census — drawn honestly, never numbered', 11.5, fpR.red, 'start'),
      prTxt(320, 386, 'the staircase is real; the first stair carries the traffic — the second stair’s rows are inherited, not invented', 12.5, fpR.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The anatomy also settles the ladder question with a census: which stage sets the pH at different dilutions? The first stage’s ladder (√(Ka1·c)) runs the whole honest range — 0.01 M to pH 4.20, 0.02 M to pH 4.049 — exactly as a monobasic acid of Ka1 would. The second stage could only matter if the first were somehow exhausted, which at these registers never happens, or if the two constants sat within the closeness ratio the rule of thumb carries — which the electrostatic argument forbids for the carbonic system. So the dilution ladder of the polybasic acid IS the first stair’s ladder, and the monobasic machinery of the chapter’s first lessons prices polybasic flasks without modification. That is the staircase’s gift: the structure doubles the species, but the first stair keeps the arithmetic single.' },
    { kind: 'callout', tone: 'warn', title: 'Do not average the stairs', text: 'The classic polybasic wreck: treat the acid as one species with ONE constant — usually by averaging or guessing — and price the flask from it. The staircase is not a single constant; it is a sequence with a dominant first stair. The honest register: price stage 1 by the licensed ladder, DRAW stage 2 as the suppressed sliver, and state the Ka2 << Ka1 rule as the reason. If a problem hands you explicit Ka1 and Ka2 values in its own text, price both stages and add the censuses — but never invent the constants a register does not carry.' },
    { kind: 'para', text: 'The same anatomy generalizes to the three-stair acids without new machinery, and the honest layer carries the pattern as structure. Phosphoric acid’s three stairs run Ka1 → Ka2 → Ka3, each descending by the charge rule — the first departure from the neutral molecule, the second from the minus-one anion, the third from the minus-two anion, each harder than the last. The hydrogen-ion census of a phosphoric flask is priced by the first stair alone (the ladder of the first lessons), the second stair’s sliver is suppressed by the same double argument, and the third is suppressed twice more. The speciation fork grows a third fork and a fourth zone — H₃PO₄, H₂PO₄⁻, HPO₄²⁻, PO₄³⁻ — with the same reading rule: each fork sits at its stair’s pKa, each zone’s dominant form named by which side of its fork the pH sits. The template scales; nothing about it is specific to two stairs. That scalability is the lesson’s quiet thesis: the stepwise census is ONE idea applied per proton, and the chapter’s monobasic machinery was never replaced — only repeated.' },
    { kind: 'callout', tone: 'exam', title: 'Provenance is part of the answer', text: 'Polybasic problems are where answer-provenance earns its marks. A full-mark solution states WHERE its constants came from: “Ka1 = 10⁻⁶·⁴ = 3.98 × 10⁻⁷, converted from the verified blood pKa 6.4.” It states the RULE that covers the unpriced stage: “stage 2 is suppressed by Ka2 << Ka1 and the common-ion census — drawn, not numbered.” And it refuses fabricated constants explicitly when the register does not carry them. Examiners reading a stepwise solution are watching for exactly these three statements — provenance, rule, refusal — because a polybasic answer decorated with invented constants is worse than no answer at all: it is a register that cannot be checked.' },
    { kind: 'heading', text: 'Polyacidic Bases: The Staircase in Reverse' },
    { kind: 'para', text: 'Turn the staircase around and the same electrostatics organizes bases that accept two protons. The carbonate ion is the named case: dissolved carbonate takes a first proton from water to form HCO₃⁻ (its Kb1 register), and — only afterward — the bicarbonate can take a SECOND proton to form H₂CO₃ (its Kb2). The rule runs in mirror image: Kb1 >> Kb2, because the first addition lands on a negative ion and is easy (opposite charges attract), while the second must force a proton onto an already-neutral molecule — a far harder sale. The reverse staircase means a carbonate solution’s basic census is also first-stair-dominated: the [OH⁻] that prices its pH comes overwhelmingly from the first protonation, the second contributing its sliver exactly as the acid side did. The mirror is exact because the two staircases are the SAME equilibria read from opposite ends — the carbonate system’s Kb ladder is the acid ladder transformed by the conjugate lock (Ka × Kb = Kw per stage), which is why one verified Ka1 prices both directions of the chemistry.' },
    { kind: 'para', text: 'The cation side of the family completes the mirror, and the chapter visits it fully in the salt-hydrolysis lesson — here the honest preview. A metal cation like zinc’s hydrated ion is itself a polyprotic ACID: the hydrated Zn²⁺ can hand off a first proton from its water shell to become the hydroxide-bound form, and a second from there — the stepwise cation ladder of the Zn(OH)₂ family. The same rule organizes it: the first cation proton departs far more easily than the second, so a zinc-salt solution’s acidity is priced by the first cation stair alone, and the salt-hydrolysis lesson carries the family census under that rule without fabricated constants. The pattern to bank: WHATEVER the species — acid molecule, base anion, metal cation — the stepwise census is one template. First stair dominates, later stairs descend, the charge argument explains the descent, and the licensed ladder prices the first stair exactly as the monobasic lessons taught.' },
    { kind: 'figure', caption: 'the two staircases and their mirror: the acid ladder descends Ka1 > Ka2 as charge turns negative; the base ladder descends Kb1 > Kb2 as charge turns positive; one electrostatic sentence drives both.', svg: fphysR(640, 400, 'Acid and base stepwise staircases shown as mirrors with charge notes at each stair', [
      prTxt(320, 28, 'two staircases, one electrostatic sentence', 15, fpR.ink, 'middle', '700'),
      prBox(80, 70, 220, 56, fpR.panel, fpR.teal),
      prTxt(190, 92, 'acid stairs: H₂A → HA⁻ → A²⁻', 12.5, fpR.tealInk, 'middle', '700'),
      prTxt(190, 114, 'Ka1 >> Ka2 — charge turns negative', 11.5, fpR.ink),
      prArrow(300, 98, 340, 98, fpR.mid, 2),
      prBox(360, 70, 220, 56, fpR.panel2, fpR.amber),
      prTxt(470, 92, 'base stairs: A²⁻ ← HA⁻ ← H₂A', 12.5, fpR.amber, 'middle', '700'),
      prTxt(470, 114, 'Kb1 >> Kb2 — charge turns positive', 11.5, fpR.ink),
      prLine(100, 160, 280, 200, fpR.teal, 2.4),
      prLine(280, 200, 460, 240, fpR.teal, 2.4),
      prTxt(160, 178, 'stair 1: easy', 12, fpR.tealInk, 'middle', '700'),
      prTxt(370, 222, 'stair 2: harder', 12, fpR.tealInk, 'middle', '700'),
      prTxt(560, 252, 'each stair fights a bigger electrostatic bill', 12, fpR.amber, 'end'),
      prBox(120, 280, 400, 56, fpR.white, fpR.sep),
      prTxt(320, 302, 'the lock ties the ladders stage by stage: Ka1 × Kb2 = Kw · Ka2 × Kb1 = Kw', 12.5, fpR.ink),
      prTxt(320, 324, '(each stage is its own conjugate pair, priced by the same water constant)', 11.5, fpR.tealInk),
      prTxt(320, 366, 'the carbonate system: one verified Ka1 prices the acid climb AND — through the lock — the basic descent', 12, fpR.ink, 'middle'),
    ]) },
    { kind: 'table', caption: 'The stepwise census at a glance — what the honest layer carries, and what it rules', head: ['Register', 'What is verified here', 'What the rule carries'], rows: [['carbonic acid (the named register)', 'Ka1 = 3.98 × 10⁻⁷ from the blood pKa 6.4', 'Ka2 << Ka1 — drawn as the sliver, never numbered'], ['0.01 M H₂CO₃', '[H⁺] = 6.31 × 10⁻⁵ M, pH 4.20', 'the first stair alone prices the flask'], ['0.02 M H₂CO₃', '[H⁺] = 8.92 × 10⁻⁵ M, pH 4.049', 'same ladder, same stair'], ['carbonate as a base', 'the conjugate lock converts Ka1 to the basic register', 'Kb1 >> Kb2 — the mirror rule'], ['Zn(OH)₂-family cations', 'the stepwise rule itself', 'first cation stair dominates — priced fully in the hydrolysis lesson']] },
    { kind: 'example', title: 'The 0.01 M carbonic register, end to end', steps: ['Provenance: the blood register’s pKa 6.4 converts to Ka1 = 10⁻⁶·⁴ = 3.98 × 10⁻⁷ — the only carbonic constant the honest layer carries.', 'First stair: $[\\mathrm{H^+}] = \\sqrt{K_{a1}\\,c} = \\sqrt{3.98 \\times 10^{-7} \\times 0.01} = 6.31 \\times 10^{-5}$ M.', 'Licence check: α₁ = √(Ka1/c) = 0.0063 — far under 0.05; the shortcut is licensed.', 'pH: −log(6.31 × 10⁻⁵) = 4.20 — the first stair’s number alone.', 'Second stair: drawn as the suppressed sliver (rule Ka2 << Ka1 plus the common-ion push-back); no fabricated Ka2 enters any row.'] },
    { kind: 'example', title: 'The dilution ladder of the first stair', steps: ['Register A: 0.01 M H₂CO₃ — [H⁺] = √(3.98 × 10⁻⁷ × 0.01) = 6.31 × 10⁻⁵ M, pH 4.20, α₁ = 0.0063 licensed.', 'Register B: 0.02 M H₂CO₃ — [H⁺] = √(3.98 × 10⁻⁷ × 0.02) = 8.92 × 10⁻⁵ M, pH 4.049, α₁ = 0.0045 licensed.', 'The ladder reading: doubling the concentration walks the pH DOWN by 0.151 units — the same logarithmic behaviour as the monobasic family.', 'The α reading: doubling the concentration HALVES the ionized fraction (0.0063 → 0.0045, the √c law), exactly as the dilution law taught.', 'The staircase reading: both registers are the FIRST stair’s numbers; the sliver does not move on dilution because its suppression only deepens.'] },
    { kind: 'para', text: 'The industrial face of the reverse staircase closes the survey, because it prices the lesson’s chemistry at scale. Washing soda — sodium carbonate, the classic household base — works because its carbonate anion climbs the basic staircase: the first protonation generates the hydroxide census that gives the solution its grease-cutting basicity, and the mirror rule keeps the second stair’s feeble contribution out of the census. The same ion does industrial duty in glassmaking and water softening, where carbonate’s basic stair precipitates the hardness ions the solubility lesson will price. And the mineral half of the register — limestone and marble, calcium carbonate — sits in the CO₃²⁻ zone of the speciation fork, which is why acid rain (a dilute carbonic-and-sulphuric register left of the first fork) dissolves it: the fork’s zones ARE the weathering chemistry. One staircase — priced at one verified constant, mirrored by one lock identity — runs the household shelf, the factory floor and the weather.' },
    { kind: 'para', text: 'The staircase also carries a reading rule for the examination hall, and it is the fastest three-beat answer the polybasic question allows. Beat one: name the dominant stair — always the first, priced by the licensed ladder under Ka1. Beat two: state the suppression of the later stairs — the charge rule plus the common-ion push-back, drawn as the sliver. Beat three: name the seat the flask occupies on the speciation fork — the zone, hence the dominant species, hence the register the flask actually runs. A question answered in those three beats carries the constants it needs, the rule it refuses to invent, and the zone its flask lives in; every polybasic mark-scheme line is one of the three beats, and the student who owns them owns the whole staircase without memorizing a single unverified number.' },
    { kind: 'para', text: 'The chapter’s arc comes into focus here. The dilution law built the single-stair machinery; the pH families seated the outputs on the strip; the buffer lesson stocked pairs of partners; and this lesson showed the machinery is REPEATABLE — a second stair prices by the same ladder under its own constant, dominated by its first. The speciation fork ties the arc to the real registers: soda water’s fizz, blood’s 20:1 bicarbonate stocking, washing soda’s strongly basic carbonate zone. One template — first stair, sliver stairs, licensed arithmetic, honest provenance — covers molecules with one proton, two protons, or three, and bases climbing the same staircase in reverse. The remaining seats of the chapter price the family’s edges: what salts do to water (hydrolysis), and how the strength census is read off molecular structure itself.' },
    { kind: 'para', text: 'One closing discipline belongs to the register before the chapter moves on: the habit of asking, for every polybasic problem, WHERE the second stair would show itself if it mattered. The answer is always the same three places — at very dilute flasks where the first stair’s census shrinks toward water’s own, in the closeness-ratio systems the rule of thumb excludes, and at the speciation forks where the later zones begin. None of the three appears in this chapter’s named registers, which is why the honest first-stair treatment ships without a fabricated constant. But the habit is the examiner’s favourite probe: asked where Ka2 could ever matter, the student who answers with those three places — and prices none of them without a verified constant — has understood the staircase, not merely memorized its descent. The register, the rule and the refusal are one discipline, and the next lesson runs the same discipline on the salts that carry these ions into water.' },
    { kind: 'derivation', title: 'Why the first stair carries the traffic — the census argument in three moves', statement: 'The second stage’s hydrogen-ion contribution is suppressed twice — by the constants’ separation and by the first stage’s own common-ion census — and both suppressions are priced, not asserted.', steps: [{ label: 'Price the first stair’s census', explanation: 'The licensed ladder gives the first stage’s output for the 0.01 M register: [H⁺]₁ = √(Ka1·c) = 6.31 × 10⁻⁵ M — the number any second-stage contribution must compete against.', formula: '\\\\ [H^+]_1 = \\\\sqrt{K_{a1}\\\\,c} = 6.31 \\\\times 10^{-5}' }, { label: 'Write stage 2’s suppressed equilibrium', explanation: 'Stage 2 ionizes the inherited HCO₃⁻ under Ka2, but the flask already holds [H⁺]₁ from stage 1 — the common ion pushes the second equilibrium backward by the mass-action ratio, exactly as the buffer lesson’s suppression logic prices.', formula: '\\\\ K_{a2} = \\\\frac{[H^+]_1\\\\,[\\\\mathrm{CO_3^{2-}}]}{[\\\\mathrm{HCO_3^-}]}' }, { label: 'Compare the two census scales', explanation: 'Rearranged, the second stage’s own hydrogen-ion output is [H⁺]₂ ≈ Ka2 × [HCO₃⁻]/[H⁺]₁ — a contribution carrying Ka2 (already far below Ka1 by the charge rule) divided by the first stair’s census (10⁻⁵-scale). Both factors shrink it: the sliver claim is arithmetic, not assertion.', formula: '\\\\ [H^+]_2 \\\\approx K_{a2}\\\\,\\\\frac{[\\\\mathrm{HCO_3^-}]}{[H^+]_1} \\\\ll [H^+]_1' }, { label: 'State the census verdict', explanation: 'The pH reads off the first stair alone; the honest layer draws stage 2’s rows and never numbers them, because the two suppressions — constant separation plus common-ion push-back — keep the sliver beneath the third decimal of any register this chapter prices.', formula: '' }], result: 'the first stair’s 6.31 × 10⁻⁵ M census stands; stage 2’s output is the doubly-suppressed sliver the lesson draws unnumbered' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The universal stepwise rule says the second ionization constant of a diprotic acid is smaller than the first because —',
        options: ['the second proton is intrinsically weaker than the first', 'the second proton leaves a NEGATIVE species, fighting the charge already there', 'the first ionization consumes all the acid molecules', 'Ka2 is defined with an inverted ratio'],
        answer: 1,
        explain: 'The first proton departs a neutral molecule; the second departs an ANION, and pulling a positive proton away from a negative framework fights electrostatic attraction the first departure never faced. That is why Ka2 << Ka1 universally — and the same argument mirrored gives Kb1 >> Kb2 for polyacidic bases.' },
      { q: 'The carbonic register this lesson prices: Ka1 comes from —',
        options: ['the Table 6.8 rows, quoted directly', 'the verified blood pKa 6.4, converted: 10⁻⁶·⁴ = 3.98 × 10⁻⁷', 'an average of the stepwise constants', 'the conjugate ladder’s Kb(CN⁻)'],
        answer: 1,
        explain: 'The honest layer carries the blood buffer’s pKa 6.4 from the previous lesson; the antilogarithm converts it to Ka1 = 3.98 × 10⁻⁷. The full Table 6.8 rows are NOT in the banked text layer, and this lesson refuses to fabricate them — provenance is the point of the register.' },
      { q: 'The pH of 0.01 M carbonic acid, priced by the licensed first-stair ladder, is —',
        options: ['2.00 — the strong-acid census at 0.01 M', '5.40 — half the pKa, read as a pH', '4.20 — from [H⁺] = √(Ka1·c) = 6.31 × 10⁻⁵ M', '6.40 — the pKa itself, read as a pH'],
        answer: 2,
        explain: 'The first-stair ladder: [H⁺] = √(3.98 × 10⁻⁷ × 0.01) = √(3.98 × 10⁻⁹) = 6.31 × 10⁻⁵ M, pH = −log(6.31 × 10⁻⁵) = 4.20, with the licence check passing (α₁ = 0.0063). Option D quotes the pKa as a pH — the speciation boundary, not the flask’s reading.' },
      { q: 'At the speciation fork, the boundary between the H₂CO₃-dominant and HCO₃⁻-dominant zones sits at —',
        options: ['pH 6.4 — the verified pKa, where the pair coexists equally', 'pH 4.20 — the 0.01 M flask’s own reading', 'pH 7.00 — neutrality splits the zones', 'a number this lesson fabricates for the second fork'],
        answer: 0,
        explain: 'The fork boundary is the pair’s pKa: at pH 6.4 the H₂CO₃ and HCO₃⁻ censuses are equal (the Henderson equal seat), left of it the acid form wins, right of it the base form wins. The 0.01 M flask at pH 4.20 sits deep in the acid zone, and blood at 7.4-7.7 sits in the bicarbonate zone — which is why blood’s buffer stocks are bicarbonate-heavy.' },
      { q: 'Polyacidic bases (like carbonate taking two protons) obey which rule, and why?',
        options: ['Kb1 >> Kb2 — the first proton lands on a negative ion (easy), the second on a neutral molecule (hard)', 'Kb1 << Kb2 — the second addition releases more energy', 'Kb1 = Kb2 — the staircases of acids and bases are symmetric', 'no rule — each base’s ladder is independent'],
        answer: 0,
        explain: 'The honest rule is Kb1 >> Kb2: the FIRST protonation of a negative ion is easy (opposite charges attract), the SECOND must land on the now-neutral molecule and is hard. Option C confuses the mirror symmetry of the two ladder SYSTEMS with equality within one ladder; each ladder descends, by the same electrostatic bill that makes Ka2 << Ka1.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Convert the blood pKa 6.4 to Ka1 and price the pH of 0.02 M carbonic acid by the licensed ladder.',
          solution: ['Convert: $K_{a1} = 10^{-6.4} = 3.98 \\times 10^{-7}$ — the verified register’s antilogarithm.', 'First stair: $[\\mathrm{H^+}] = \\sqrt{3.98 \\times 10^{-7} \\times 0.02} = \\sqrt{7.96 \\times 10^{-9}} = 8.92 \\times 10^{-5}$ M.', 'Licence: α₁ = √(Ka1/c) = √(1.99 × 10⁻⁵) = 0.0045 — far under 0.05, licensed.', 'pH = −log(8.92 × 10⁻⁵) = 4.049.'],
          answer: 'Ka1 = 3.98 × 10⁻⁷; [H⁺] = 8.92 × 10⁻⁵ M; pH 4.049' },
        { q: 'State the speciation zone of each named register: soda water at pH 4.20, blood at pH 7.4-7.7, washing-soda solution in strongly basic territory.',
          solution: ['Soda water at 4.20 sits left of the verified 6.4 fork: the H₂CO₃ zone — the acid form dominates, consistent with the fizz.', 'Blood at 7.4-7.7 sits right of 6.4: the HCO₃⁻ zone — bicarbonate dominates, hence the 20:1 stocking of the buffer lesson.', 'Washing soda lives at high pH, past the qualitative second fork: the CO₃²⁻ zone — the fully deprotonated form dominates.', 'The reading: one pH axis, two forks, three zones — each named register seats itself by its pH alone.'],
          answer: 'soda water → H₂CO₃ zone; blood → HCO₃⁻ zone; washing soda → CO₃²⁻ zone' },
      ] },
      { level: 'L3', questions: [
        { q: 'Build the stage-1 ICE table for 0.01 M H₂CO₃ in α₁, solve it via the licensed shortcut, verify the licence, and state what stage 2 inherits.',
          solution: ['ICE: initial 0.01 M H₂CO₃; change −0.01α₁, +0.01α₁, +0.01α₁; equilibrium 0.01(1−α₁) and 0.01α₁ of each ion.', 'Impose: $3.98 \\times 10^{-7} = \\frac{(0.01\\alpha_1)^2}{0.01(1-\\alpha_1)} = \\frac{0.01\\,\\alpha_1^2}{1-\\alpha_1}$.', 'Licensed shortcut: α₁ = √(Ka1/c) = √(3.98 × 10⁻⁵) = 0.0063; the licence check passes comfortably.', 'Census: [H⁺] = [HCO₃⁻] = 6.31 × 10⁻⁵ M; [H₂CO₃] ≈ 0.00994 M — mostly intact acid.', 'Stage 2 inherits the 6.31 × 10⁻⁵ M of HCO₃⁻ AND the 6.31 × 10⁻⁵ M of [H⁺] that suppresses it — the sliver rows.'],
          answer: 'α₁ = 0.0063; [H⁺] = [HCO₃⁻] = 6.31 × 10⁻⁵ M; pH 4.20; stage 2 inherits both censuses' },
        { q: 'Two monobasic-looking flasks: A holds 0.01 M of a hypothetical acid with Ka1 = 3.98 × 10⁻⁷ and a SECOND constant claimed equal to Ka1; B holds the real carbonic register (Ka2 << Ka1). Explain why A’s pH cannot be priced by the first-stair ladder alone, and why B’s can.',
          solution: ['The first-stair ladder’s honesty rests on the second stair being negligible — the rule Ka2 << Ka1 plus the common-ion suppression.', 'In B the rule holds: stage 2’s sliver is doubly suppressed, and the pH 4.20 is the first stair’s census alone.', 'In the hypothetical A the second stage is NOT suppressed (Ka2 = Ka1): its contribution would stand alongside the first, the flask would ionize far further, and the single-stair shortcut would undercount the [H⁺] badly.', 'The closeness rule: only when the constants sit within roughly a factor of a thousand does the second stage demand its own pricing — A violates it, B honours it.', 'Moral: the ladder is licensed by the RATIO of the constants, not by the mere existence of a second proton.'],
          answer: 'A needs both stages priced (the closeness rule fails); B’s pH 4.20 is the honest first-stair census' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full carbonic monster: price the 0.01 M register end to end (provenance, stage-1 ICE, licence, pH, speciation seat), draw the stage-2 sliver honestly, and state the falsifiable claim that would force this lesson to fabricate a Ka2.',
          solution: ['Provenance: Ka1 = 10⁻⁶·⁴ = 3.98 × 10⁻⁷ from the verified blood pKa 6.4 — no other constant is carried.', 'Stage-1 ICE: α₁ = 0.0063, [H⁺] = [HCO₃⁻] = 6.31 × 10⁻⁵ M, [H₂CO₃] = 0.00994 M.', 'Licence: α₁ = 0.0063 << 0.05 — the shortcut replays Ka1 exactly within rounding.', 'pH = −log(6.31 × 10⁻⁵) = 4.20; speciation: deep in the H₂CO₃ zone, left of the 6.4 fork.', 'Stage 2: inherited HCO₃⁻ 6.31 × 10⁻⁵ M, doubly suppressed (rule + common ion) — drawn, never numbered.', 'The falsifiable claim: if the banked text layer were extended with a VERIFIED Ka2 row (a table quotation with its source), the sliver would gain a number and the census could be priced in full — until then, the honest register is the one this lesson ships.'],
          figures: [{ caption: 'the two-stage walk priced — stage 1 in full arithmetic, stage 2 drawn as the honest sliver with its inherited censuses.', svg: fphysR(640, 380, 'Two stage walk for the carbonic register with stage one arithmetic and stage two sliver', [
            prTxt(320, 28, 'the 0.01 M carbonic register: two stages, one price', 15, fpR.ink, 'middle', '700'),
            prBox(80, 56, 250, 130, fpR.panel, fpR.teal),
            prTxt(205, 82, 'STAGE 1 (priced)', 13, fpR.tealInk, 'middle', '700'),
            prTxt(205, 108, 'Ka1 = 10⁻⁶·⁴ = 3.98×10⁻⁷', 12, fpR.ink),
            prTxt(205, 132, 'α₁ = 0.0063 → [H⁺] = 6.31×10⁻⁵', 12, fpR.ink),
            prTxt(205, 158, 'pH 4.20 · licence 0.0063 << 0.05', 12, fpR.tealInk),
            prBox(330, 56, 250, 130, fpR.panel2, fpR.amber),
            prTxt(455, 82, 'STAGE 2 (the sliver)', 13, fpR.amber, 'middle', '700'),
            prTxt(455, 108, 'inherits HCO₃⁻ 6.31×10⁻⁵ M', 12, fpR.ink),
            prTxt(455, 132, 'doubly suppressed: rule + common ion', 12, fpR.ink),
            prTxt(455, 158, 'drawn honestly — never numbered', 12, fpR.red),
            prArrow(336, 120, 322, 120, fpR.mid, 2),
            prTxt(320, 216, 'the census line: [H⁺] = 6.31×10⁻⁵ M → pH 4.20', 13.5, fpR.ink, 'middle', '700'),
            prTxt(320, 240, 'the falsifiable claim: a verified Ka2 row would number the sliver', 12, fpR.ink, 'middle'),
            prTxt(320, 300, 'provenance is the lesson’s spine: every number here descends from a worked register', 12.5, fpR.tealInk, 'middle'),
          ]) }],
          answer: 'pH 4.20 from the first stair; the sliver drawn unnumbered; a verified Ka2 row is the claim that would change it' },
        { q: 'The mirror monster: price the carbonate side qualitatively and the lock arithmetic exactly. Given Ka1 = 3.98 × 10⁻⁷ for the carbonic first stair, write the two lock identities that tie the acid ladder to the base ladder, compute the basic register they imply for the FIRST protonation of CO₃²⁻, and state which stair dominates a carbonate solution’s basicity.',
          solution: ['The lock, per stage: the carbonic FIRST stair pairs with the carbonate SECOND protonation (Ka1 × Kb2 = Kw), and the carbonic SECOND stair pairs with the carbonate FIRST protonation (Ka2 × Kb1 = Kw).', 'The verified number prices the first identity exactly: Kb2 = Kw/Ka1 = 10⁻¹⁴/3.98 × 10⁻⁷ = 2.51 × 10⁻⁸ — the (weak) strength of HCO₃⁻ as a BASE, taking its second proton.', 'The mirror identity needs Ka2 — which the honest layer does not carry — so Kb1 (the strength of CO₃²⁻ taking its FIRST proton, the dominant basic stair) stays rule-bound: Kb1 >> Kb2, strongly basic, unnumbered here.', 'Dominance: a carbonate solution’s [OH⁻] comes from the FIRST protonation — the stair the mirror identity would price — and the second stair’s Kb2 = 2.51 × 10⁻⁸ is the feeble sliver.', 'The honest summary: the lock converts the verified Ka1 into the VERIFIED Kb2 of the minor basic stair; the dominant basic stair stays qualitative until a verified Ka2 lands in the layer.'],
          figures: [{ caption: 'the lock’s two identities across the mirror — which one the verified constant prices, and which one waits for a verified Ka2.', svg: fphysR(640, 340, 'Lock identities across the acid and base staircases showing which is priced and which waits', [
            prTxt(320, 28, 'the lock across the mirror: two identities, one verified', 15, fpR.ink, 'middle', '700'),
            prBox(80, 66, 460, 70, fpR.panel, fpR.teal),
            prTxt(310, 92, 'identity 1 (priced): Ka1 × Kb2 = Kw', 13, fpR.tealInk, 'middle', '700'),
            prTxt(310, 118, 'Kb2 = 10⁻¹⁴ / 3.98×10⁻⁷ = 2.51×10⁻⁸ — HCO₃⁻ as a base (the minor stair)', 12, fpR.ink),
            prBox(80, 156, 460, 70, fpR.panel2, fpR.amber),
            prTxt(310, 182, 'identity 2 (waits): Ka2 × Kb1 = Kw', 13, fpR.amber, 'middle', '700'),
            prTxt(310, 208, 'Kb1 needs Ka2 — the honest layer defers it: Kb1 >> Kb2, the dominant stair, rule-bound', 12, fpR.ink),
            prTxt(320, 262, 'a carbonate solution’s basicity rides the FIRST protonation — the stair identity 2 would price', 12, fpR.ink, 'middle'),
            prTxt(320, 296, 'the mirror is exact; the provenance is not yet — and the lesson says so', 12.5, fpR.tealInk, 'middle'),
          ]) }],
          answer: 'Kb2 = 2.51 × 10⁻⁸ (priced); Kb1 rule-bound (>> Kb2, the dominant basic stair) until a verified Ka2 lands' },
      ] },
    ] },
  ],
}

export const lessonFphys405: Lesson = {
  id: 'pchem-solubility-product',
  number: '4.5',
  title: 'Solubility Product and the Common Ion',
  concepts: ['solubility product Ksp', 'molar solubility s', 'the Ksp↔s converter', 'stoichiometry branches s² and 4s³', 'the Q versus Ksp teller', 'the common-ion effect', 'hydroxide salts and the pH register'],
  objectives: [
    'Write Ksp expressions for sparingly soluble salts: exclude the pure solid, census the ions the formula unit releases, and raise each to its coefficient.',
    'Convert between Ksp and molar solubility s across the AB, AB₂, A₂B and A₂B₂ branches, including the cube-root walk that prices Ca(OH)₂ at 6.87×10⁻³ mol L⁻¹.',
    'Read the six-salt census on a log axis and explain why Ksp rankings can disagree with solubility rankings across stoichiometry classes (CaF₂ versus CuBr).',
    'Apply the Q teller — Q > Ksp precipitates, Q = Ksp is saturated, Q < Ksp unsaturated — to the AgCl mix where Q = 1.0×10⁻⁸ against Ksp = 1.6×10⁻¹⁰.',
    'Compute the common-ion suppression of AgCl in 0.10 M NaCl (1.26×10⁻⁵ → 1.6×10⁻⁹ mol L⁻¹, about 7900×) and connect it to Le Châtelier in concentration form.',
    'Walk a hydroxide salt from Ksp to solution pH: Mg(OH)₂ gives s = 1.31×10⁻⁴, [OH⁻] = 2.61×10⁻⁴, pOH 3.583 and pH 10.417.',
  ],
  prerequisites: ['pchem-constant-arithmetic', 'pchem-ph-families'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'The Fur in the Kettle' },
    { kind: 'para', text: 'Boil the same hard water in the same electric kettle for a few weeks and a story gets written on the heating element. A white, stony crust — kettle fur, limescale, the plumber’s recurring invoice — grows where the water sits against hot metal, thickens batch after batch, and then, oddly, stops thickening. Scrub it away and the next boils lay down much the same crust again; leave it alone and it holds a steady thickness. Nothing in the kettle is manufacturing new matter: the salts arrived dissolved in the supply water, and what the crust records is a ceiling. Hot water can hold only so much dissolved calcium salt, and every gram beyond the ceiling has nowhere to go but out of solution, onto the element, as solid. The fur is a solubility limit wearing the disguise of a domestic annoyance — mostly calcium carbonate chemistry, though this lesson runs its numbers through calcium hydroxide, calcium fluoride and their sparingly soluble cousins.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-5-kettle.webp', alt: 'White limescale crust coating the heating element and inner wall of an electric kettle, formed as dissolved calcium salts exceeded their solubility limit in repeatedly boiled hard water', caption: 'Kettle fur: hard-water calcium salts settling onto the element as the water boils past what it can hold dissolved — the household face of a solubility ceiling.' },
    { kind: 'para', text: 'The photograph above deserves a slow read, because it shows the limit as an object rather than a metaphor. The crust is thickest where the element runs hottest, ragged where the water moved, glassy-white where it sat still — and, crucially, it is finite. The water just beside the crust is in contact with the solid and is exactly full: a saturated solution, holding the maximum the solid permits and not one ion more. Every register in this lesson — silver chloride in a beaker, magnesium hydroxide in a bottle of milk of magnesia, limewater in a stoppered flask — is the kettle’s situation in a cleaner costume: a solid and a solution in long contact, with the dissolved load pinned at the ceiling.' },
    { kind: 'para', text: 'Why should a ceiling exist, and why should it be reproducible? Because the contact between solid and solution is a two-way reaction, not a one-way drain. At the crystal surface, ions constantly leave the lattice for the water and constantly return from the water to the lattice. In an unsaturated solution the leaving outpaces the returning and the solid dissolves; past saturation the returning outpaces the leaving and solid grows. The ceiling is the composition at which the two surface processes run at equal rates — which is to say, it is an equilibrium, with all the machinery of the equilibrium constant available to describe it. The kettle stops growing fur for precisely the reason the sealed tube stopped changing colour in the constant-arithmetic lesson: the forward and reverse processes have balanced.' },
    { kind: 'para', text: 'The vocabulary for this situation is worth fixing now, because every register that follows uses it. A solution in contact with undissolved solid is saturated: it carries the maximum dissolved load the solid permits at that temperature, and neither adding solid nor waiting longer will change it. A solution holding less than that maximum is unsaturated — solid placed in it will dissolve until the ceiling is reached. And a solution momentarily holding more is supersaturated: the excess is on borrowed time, and any seed of solid will bring it crashing down to the ceiling. Three words, three regions of one map, and the number that draws the boundary between them is the constant this lesson is named for.' },
    { kind: 'callout', tone: 'insight', title: 'The fur is the equilibrium made visible', text: 'The crust’s plateau is the same plateau the gas registers showed: composition holds steady while ions exchange in both directions at equal rates. What is new here is that one of the two phases is a pure solid — and the moment a pure solid enters an equilibrium expression, it drops out of it, which is the fact the solubility product is built on. The kettle is not merely annoying; it is a bench demonstration of a heterogeneous equilibrium that runs on a kitchen counter.' },
    { kind: 'heading', text: 'Writing Ksp: A Constant for What Barely Dissolves' },
    { kind: 'para', text: 'Write the saturated solution of silver chloride as a reversible equation — AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq) — and the law of mass action applies, exactly as it did for gases. The mass-action ratio would read [Ag⁺][Cl⁻] divided by [AgCl], but here the admission rule from the constant-arithmetic lesson does its quiet work: AgCl is a pure solid, its “concentration” is fixed by the crystal’s density, it cannot be diluted or concentrated, and its constant contribution is absorbed into the equilibrium constant itself. What survives the audit is startlingly spare: $K_{sp} = [\\mathrm{Ag^+}][\\mathrm{Cl^-}]$. This is the solubility product — the product of the dissolved-ion concentrations, each raised to its coefficient, measured at saturation, in a solution that stands in contact with undissolved solid.' },
    { kind: 'para', text: 'Every word of that definition carries weight. The brackets mean molar concentrations in mol L⁻¹, and they mean the saturated values — not whatever happens to be in the beaker, but the ceiling values the solid enforces. The expression contains the dissolved ions and nothing else: add more solid AgCl to a saturated solution and the ion concentrations do not change, because the solid never entered the expression in the first place. The temperature is part of the quotation, as it is for every equilibrium constant — Ksp is renegotiated at each new temperature, and the kettle shows the same dependence in reverse, since hot water holds less dissolved calcium salt than cold, which is exactly why the fur forms where the metal is hottest. And the name says what it computes: a product, one concentration multiplied by another, both tiny.' },
    { kind: 'para', text: 'The size of Ksp is itself a reading. The values in this lesson’s census run from 10⁻¹⁸ to 10⁻⁶ — twelve orders of magnitude — and every one of them is small, because a sparingly soluble salt is defined by the poverty of its dissolved ions. A Ksp of 10⁻¹⁸ describes water that holds almost none of the salt; a Ksp of 10⁻⁶ describes water that holds a little more. But the number is a product, not a solubility, and converting between the two requires one extra piece of bookkeeping — the census of ions each formula unit releases. That census is the next section’s business, and it is the single most common source of examination error in this topic.' },
    { kind: 'para', text: 'One more consequence of the spare expression deserves naming before the census table: the amount of solid does not matter. Because the solid never appears in the expression, a saturated solution of AgCl in contact with a single crystal holds the same [Ag⁺] and [Cl⁻] as one in contact with a kilogram of crystals — the ceiling is a property of the temperature and the solid’s identity, not of the inventory. Conversely, a saturated solution can coexist with solid only while some solid survives: shovel in less than the ceiling demands and every grain dissolves, leaving an unsaturated solution and no equilibrium at all. The expression answers to what is dissolved; the solid’s job is merely to enforce it.' },
    { kind: 'table', caption: 'Writing Ksp: the dissolution census comes first, the expression answers to it', head: ['Salt', 'Dissolution', 'Ion census per formula unit', 'Ksp expression'], rows: [['CuBr', 'CuBr ⇌ Cu⁺ + Br⁻', 'one Cu⁺, one Br⁻', '[Cu⁺][Br⁻]'], ['PbCrO₄', 'PbCrO₄ ⇌ Pb²⁺ + CrO₄²⁻', 'one Pb²⁺, one CrO₄²⁻', '[Pb²⁺][CrO₄²⁻]'], ['CaF₂', 'CaF₂ ⇌ Ca²⁺ + 2F⁻', 'one Ca²⁺, two F⁻', '[Ca²⁺][F⁻]²'], ['Mg(OH)₂', 'Mg(OH)₂ ⇌ Mg²⁺ + 2OH⁻', 'one Mg²⁺, two OH⁻', '[Mg²⁺][OH⁻]²'], ['Hg₂Cl₂', 'Hg₂Cl₂ ⇌ Hg₂²⁺ + 2Cl⁻', 'one dimer cation, two Cl⁻', '[Hg₂²⁺][Cl⁻]²']] },
    { kind: 'para', text: 'One census subtlety deserves its own paragraph, because mercury(I) chloride hides it. The species that dissolves from Hg₂Cl₂ is not Hg⁺ but the dimer cation Hg₂²⁺ — two mercury atoms sharing one charge — so the honest dissolution is Hg₂Cl₂ ⇌ Hg₂²⁺ + 2Cl⁻: an AB₂-shaped release from a formula that looks like A₂B₂. The expression is therefore $K_{sp} = [\\mathrm{Hg_2^{2+}}][\\mathrm{Cl^-}]^2$, one dimer cation times two chlorides, the coefficient 2 becoming an exponent. Read dissolution equations from the species, never from the formula’s shape alone — the formula unit is the ledger’s debit side, the released ions its credit side, and the expression answers to the credit side.' },
    { kind: 'callout', tone: 'warn', title: 'Two classic Ksp slips', text: 'First slip: writing the solid into the constant — [AgCl] has no place beside [Ag⁺][Cl⁻]; the solid is absorbed into Ksp, and including it corrupts every answer downstream. Second slip: forgetting that a coefficient becomes an exponent — fluoride from CaF₂ contributes [F⁻]², with the 2 from the formula, and then in the converter that fluoride concentration is 2s, with the 2 from the stoichiometry. The two 2s are different 2s doing different jobs; merging them is the classic wreck of this topic.' },
    { kind: 'heading', text: 'The Ksp ↔ s Converter: Count the Ions First' },
    { kind: 'para', text: 'Molar solubility, written s, is the number of moles of the formula unit that dissolve per litre of saturated solution — mol L⁻¹ of AgCl, not of Ag⁺. The converter between Ksp and s is a three-line ritual. Write the dissolution equation. Census the ions: each ion’s concentration is its coefficient times s. Multiply into the mass-action form and simplify. For AgCl the census gives [Ag⁺] = s and [Cl⁻] = s, so $K_{sp} = s^2$; for CaF₂ it gives [Ca²⁺] = s and [F⁻] = 2s, so $K_{sp} = s\\,(2s)^2 = 4s^3$. One census, four possible outcomes — the branches are drawn in the map below.' },
    { kind: 'figure', caption: 'the Ksp ↔ s converter map: the formula unit’s ion census picks one of four branches — AB answers s², AB₂ and A₂B answer 4s³, the rare 2 : 2 family answers 16s⁴ — and the inverse run gives s = √Ksp or s = ∛(Ksp ÷ 4).', svg: fphysS(640, 500, 'Decision map converting Ksp to molar solubility across four stoichiometry branches AB, AB2, A2B and A2B2', [
      psTxt(320, 20, 'the Ksp ↔ s converter: count the ions the formula unit releases', 15, fpS.ink, 'middle', '700'),
      psBox(24, 216, 150, 64, fpS.white, fpS.ink),
      psTxt(99, 240, 'the formula unit', 13.5, fpS.ink, 'middle', '700'),
      psTxt(99, 260, 'decides the power', 13.5, fpS.ink, 'middle', '700'),
      psArrow(174, 248, 220, 86, fpS.teal, 2),
      psArrow(174, 248, 220, 192, fpS.mid, 2),
      psArrow(174, 248, 220, 298, fpS.amber, 2),
      psArrow(174, 248, 220, 404, fpS.orange, 2),
      psBox(220, 40, 400, 92, fpS.white, fpS.teal),
      psTxt(420, 62, 'AB ⇌ A⁺ + B⁻', 14, fpS.ink, 'middle', '700'),
      psTxt(420, 84, '[A⁺] = s · [B⁻] = s → Ksp = s × s = s²', 13, fpS.ink, 'middle'),
      psTxt(420, 106, 'inverse: s = √Ksp', 12.5, fpS.tealInk, 'middle'),
      psTxt(420, 124, 'rides here: CuBr · PbCrO₄ · AgCl', 12.5, fpS.tealInk, 'middle'),
      psBox(220, 146, 400, 92, fpS.panel, fpS.mid),
      psTxt(420, 168, 'AB₂ ⇌ A²⁺ + 2B⁻', 14, fpS.ink, 'middle', '700'),
      psTxt(420, 190, '[A²⁺] = s · [B⁻] = 2s → Ksp = s(2s)² = 4s³', 13, fpS.ink, 'middle'),
      psTxt(420, 212, 'inverse: s = ∛(Ksp ÷ 4)', 12.5, fpS.tealInk, 'middle'),
      psTxt(420, 230, 'rides here: CaF₂ · Ca(OH)₂ · Mg(OH)₂ · Hg₂Cl₂', 12.5, fpS.tealInk, 'middle'),
      psBox(220, 252, 400, 92, fpS.panel2, fpS.amber),
      psTxt(420, 274, 'A₂B ⇌ 2A⁺ + B²⁻', 14, fpS.ink, 'middle', '700'),
      psTxt(420, 296, '[A⁺] = 2s · [B²⁻] = s → Ksp = (2s)² × s = 4s³', 13, fpS.ink, 'middle'),
      psTxt(420, 318, 'inverse: s = ∛(Ksp ÷ 4)', 12.5, fpS.tealInk, 'middle'),
      psTxt(420, 336, 'the mirror of AB₂ — same power of s', 12.5, fpS.tealInk, 'middle'),
      psBox(220, 358, 400, 92, fpS.white, fpS.orange),
      psTxt(420, 380, 'A₂B₂ ⇌ 2A⁺ + 2B⁻', 14, fpS.ink, 'middle', '700'),
      psTxt(420, 402, '[A⁺] = 2s · [B⁻] = 2s → Ksp = (2s)² × (2s)² = 16s⁴', 13, fpS.ink, 'middle'),
      psTxt(420, 424, 'inverse: fourth root of (Ksp ÷ 16)', 12.5, fpS.tealInk, 'middle'),
      psTxt(420, 442, 'the rare 2 : 2 family', 12.5, fpS.tealInk, 'middle'),
      psTxt(420, 470, 'Hg₂Cl₂ rides the AB₂ branch — its cation is the dimer Hg₂²⁺,', 12.5, fpS.tealInk, 'middle'),
      psTxt(420, 488, 'so the ion census still prices it 4s³', 12.5, fpS.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the map as a decision tree, not a menu: the formula unit picks the branch, and the branch picks the algebra. AB salts (CuBr, PbCrO₄, AgCl itself) carry Ksp = s²; AB₂ salts (CaF₂, Ca(OH)₂, Mg(OH)₂ — and Hg₂Cl₂ through its dimer cation) carry Ksp = 4s³; A₂B salts mirror the AB₂ case with the identical 4s³, the cation and anion roles merely swapped; and the rare 2 : 2 family, releasing two of each ion, carries Ksp = (2s)²(2s)² = 16s⁴. The powers climb because each released ion multiplies one more factor of s into the product — the census is the exponent-setter. Running the map backwards gives the working forms every calculation uses: s = √Ksp on the AB branch and s = ∛(Ksp ÷ 4) on the AB₂ branch.' },
    { kind: 'example', title: 'Two converters, computed', steps: ['Census: CuBr ⇌ Cu⁺ + Br⁻ is an AB salt — one of each ion per formula unit — so $K_{sp} = s \\cdot s = s^2$.', 'Invert: $s = \\sqrt{K_{sp}} = \\sqrt{6.3 \\times 10^{-9}} = 7.94 \\times 10^{-5}$ mol L⁻¹ — the square root halves the exponent and root-finds the mantissa: $2.51 \\times 10^{-4.5} = 7.94 \\times 10^{-5}$.', 'Census: Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻ is an AB₂ salt, so $K_{sp} = s(2s)^2 = 4s^3$ and $s = \\sqrt[3]{K_{sp}/4}$.', 'Evaluate: $K_{sp}/4 = 1.3 \\times 10^{-6}/4 = 3.25 \\times 10^{-7}$, then $s = \\sqrt[3]{3.25 \\times 10^{-7}} = 6.87 \\times 10^{-3}$ mol L⁻¹.', 'Replay both: $(7.94 \\times 10^{-5})^2 = 6.3 \\times 10^{-9}$ and $4(6.87 \\times 10^{-3})^3 = 1.3 \\times 10^{-6}$ — the constants return, so both walks are honest.'] },
    { kind: 'para', text: 'Three more registers complete the converter’s price list, each quoted with its written form. Calomel: at s = 6.5×10⁻⁷ mol L⁻¹ the dimer-cation ledger gives $K_{sp} = 4s^3 = 4(6.5 \\times 10^{-7})^3 = 1.1 \\times 10^{-18}$ — the most insoluble entry in the census, the reason the salt can sit in contact with water for a very long time while yielding almost nothing. Lead chromate: $K_{sp} = s^2 = (1.4 \\times 10^{-8})^2 = 2.0 \\times 10^{-16}$ at s = 1.4×10⁻⁸ mol L⁻¹ — the pigment yellow’s reluctance made quantitative. Fluorspar: $K_{sp} = 4s^3 = 4(2.15 \\times 10^{-4})^3 = 3.98 \\times 10^{-11}$ at s = 2.15×10⁻⁴ mol L⁻¹. Every one runs the same ritual — dissolution, census, multiply — and every one inverts the same way, as the exercises will demand.' },
    { kind: 'example', title: 'The inverse walk, priced on calomel', steps: ['Census: Hg₂Cl₂ ⇌ Hg₂²⁺ + 2Cl⁻ releases one dimer cation at s and two chlorides at 2s — the AB₂-shaped branch, so $K_{sp} = 4s^3$.', 'Undo the 4: $s^3 = K_{sp}/4 = 1.1 \\times 10^{-18}/4 = 2.75 \\times 10^{-19}$.', 'Cube root: $s = \\sqrt[3]{2.75 \\times 10^{-19}} = 6.5 \\times 10^{-7}$ mol L⁻¹ — a few parts in ten million of the salt dissolved.', 'Replay: $4(6.5 \\times 10^{-7})^3 = 1.1 \\times 10^{-18}$ — the constant comes home, and the census that priced the exponent is the census that undoes it.'] },
    { kind: 'para', text: 'A word on precision before the census is drawn. The six Ksp values are quoted to two or three significant figures, and every solubility computed from them must answer to the same precision — 7.94×10⁻⁵ mol L⁻¹ from CuBr, 6.87×10⁻³ from Ca(OH)₂, 1.31×10⁻⁴ from Mg(OH)₂. Carrying three decimals through a cube root and reporting five significant figures is false precision, not diligence. The replay check — feed the answer back into the branch expression and confirm the constant returns — is the honest audit, and it works precisely because the rounding stays one step deep.' },
    { kind: 'para', text: 'Notice also what the converter does not promise. It does not promise that the two ions stand at equal concentrations — that happens only on the AB branch, or when nothing else feeds either ion. It does not promise that s in mol L⁻¹ equals s in grams per litre — the molar mass must be paid to convert between those currencies, and this lesson keeps its registers in moles precisely so the arithmetic stays clean. And it does not promise that dissolution leaves the water’s acidity untouched: hydroxide salts and carbonate salts shift the pH as they dissolve, a coupling the final section prices. The converter converts; every other question goes back to the census and the ledger.' },
    { kind: 'table', caption: 'The six-salt register: constant, branch and solubility together', head: ['Salt', 'Branch', 'Ksp expression', 'Ksp', 's (mol L⁻¹)'], rows: [['CuBr', 'AB', 's²', '6.3×10⁻⁹', '7.94×10⁻⁵'], ['PbCrO₄', 'AB', 's²', '2.0×10⁻¹⁶', '1.4×10⁻⁸'], ['Hg₂Cl₂', 'AB₂-shaped (dimer cation)', '4s³', '1.1×10⁻¹⁸', '6.5×10⁻⁷'], ['CaF₂', 'AB₂', '4s³', '3.98×10⁻¹¹', '2.15×10⁻⁴'], ['Mg(OH)₂', 'AB₂', '4s³', '8.9×10⁻¹²', '1.31×10⁻⁴'], ['Ca(OH)₂', 'AB₂', '4s³', '1.3×10⁻⁶', '6.87×10⁻³']] },
    { kind: 'heading', text: 'The Salt Census: Twelve Decades of Barely Dissolving' },
    { kind: 'para', text: 'Six pinned values, gathered on one logarithmic axis, make a census worth staring at. From calomel’s 1.1×10⁻¹⁸ to slaked lime’s 1.3×10⁻⁶ the span is more than twelve decades — a factor of over a trillion between the most and the least insoluble salts in the register. A linear axis would flatten calomel, lead chromate and everything else into the baseline; the log axis gives each factor of ten one equal stripe of width, which is the only honest way to display numbers that differ by factors of a trillion. The figure below carries all six, with bar colour recording the converter branch each salt rides.' },
    { kind: 'figure', caption: 'the six-salt census on a logarithmic axis: teal bars are AB salts (Ksp = s²), amber bars are AB₂-type salts (Ksp = 4s³) — calomel at 1.1×10⁻¹⁸ up to slaked lime at 1.3×10⁻⁶, more than twelve decades of barely dissolving.', svg: fphysS(660, 380, 'Logarithmic bar census of six Ksp values from calomel at ten to the minus eighteen up to slaked lime at ten to the minus six', [
      psTxt(330, 24, 'the salt census: six pinned Ksp values on a logarithmic axis', 15, fpS.ink, 'middle', '700'),
      psTxt(140, 68.5, 'Hg₂Cl₂', 13, fpS.ink, 'end'),
      psBox(150, 56, 27.1, 16, fpS.amber, 'none', 8),
      psTxt(540, 68.5, '1.1×10⁻¹⁸', 12.5, fpS.ink, 'start'),
      psTxt(140, 110.5, 'PbCrO₄', 13, fpS.ink, 'end'),
      psBox(150, 98, 85.8, 16, fpS.teal, 'none', 8),
      psTxt(540, 110.5, '2.0×10⁻¹⁶', 12.5, fpS.ink, 'start'),
      psTxt(140, 152.5, 'Mg(OH)₂', 13, fpS.ink, 'end'),
      psBox(150, 140, 206.7, 16, fpS.amber, 'none', 8),
      psTxt(540, 152.5, '8.9×10⁻¹²', 12.5, fpS.ink, 'start'),
      psTxt(140, 194.5, 'CaF₂', 13, fpS.ink, 'end'),
      psBox(150, 182, 223.6, 16, fpS.amber, 'none', 8),
      psTxt(540, 194.5, '3.98×10⁻¹¹', 12.5, fpS.ink, 'start'),
      psTxt(140, 236.5, 'CuBr', 13, fpS.ink, 'end'),
      psBox(150, 224, 280.8, 16, fpS.teal, 'none', 8),
      psTxt(540, 236.5, '6.3×10⁻⁹', 12.5, fpS.ink, 'start'),
      psTxt(140, 278.5, 'Ca(OH)₂', 13, fpS.ink, 'end'),
      psBox(150, 266, 341.0, 16, fpS.amber, 'none', 8),
      psTxt(540, 278.5, '1.3×10⁻⁶', 12.5, fpS.ink, 'start'),
      psArrow(150, 306, 620, 306, fpS.ink, 1.6),
      psLine(176, 302, 176, 310, fpS.ink, 1.2), psLine(228, 302, 228, 310, fpS.ink, 1.2),
      psLine(280, 302, 280, 310, fpS.ink, 1.2), psLine(332, 302, 332, 310, fpS.ink, 1.2),
      psLine(384, 302, 384, 310, fpS.ink, 1.2), psLine(436, 302, 436, 310, fpS.ink, 1.2),
      psLine(488, 302, 488, 310, fpS.ink, 1.2),
      psTxt(176, 324, '10⁻¹⁸', 12, fpS.ink, 'middle'), psTxt(228, 324, '10⁻¹⁶', 12, fpS.ink, 'middle'),
      psTxt(280, 324, '10⁻¹⁴', 12, fpS.ink, 'middle'), psTxt(332, 324, '10⁻¹²', 12, fpS.ink, 'middle'),
      psTxt(384, 324, '10⁻¹⁰', 12, fpS.ink, 'middle'), psTxt(436, 324, '10⁻⁸', 12, fpS.ink, 'middle'),
      psTxt(488, 324, '10⁻⁶', 12, fpS.ink, 'middle'),
      psTxt(330, 350, 'every bar is decade-true: 26 px per factor of ten in Ksp', 12.5, fpS.tealInk, 'middle'),
      psTxt(330, 370, 'calomel to slaked lime spans more than twelve decades — a factor above a trillion', 12.5, fpS.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The bars tell three stories at once. First, the extremes: calomel at ten to the minus eighteen and slaked lime at ten to the minus six bracket everything a chemistry course will ask of you — one dissolves to a few parts in ten million (s = 6.5×10⁻⁷ mol L⁻¹), the other to seven parts in a thousand (s = 6.87×10⁻³ mol L⁻¹). Second, the middle crowd: magnesium hydroxide (8.9×10⁻¹²) and calcium fluoride (3.98×10⁻¹¹) sit one decade apart, while copper(I) bromide (6.3×10⁻⁹) and lead chromate (2.0×10⁻¹⁶) straddle the pack between them. Third — and this is what the bar colours whisper — the two branches interleave: an AB salt and an AB₂ salt can share a decade of Ksp while their solubilities differ by far more than a factor of ten.' },
    { kind: 'para', text: 'The same-branch comparison also earns its keep. Magnesium hydroxide and calcium fluoride both ride the 4s³ branch, so their Ksp ordering is their solubility ordering: CaF₂’s 3.98×10⁻¹¹ stands above Mg(OH)₂’s 8.9×10⁻¹², and CaF₂ dissolves more — 2.15×10⁻⁴ against 1.31×10⁻⁴ mol L⁻¹ — by just the ratio the cube-root arithmetic demands. Within a branch the constant and the solubility rise and fall together; only when a census bar in amber faces one in teal can the ranking flip. The health warning is therefore precise: compare constants within a colour, convert across colours.' },
    { kind: 'para', text: 'That last observation is worth pricing exactly, because it is a standing examination trap. Calcium fluoride’s Ksp (3.98×10⁻¹¹) is smaller than copper(I) bromide’s (6.3×10⁻⁹) — yet CaF₂ dissolves more: s = 2.15×10⁻⁴ mol L⁻¹ against CuBr’s 7.94×10⁻⁵, nearly three times as much. The reason is structural: the 4s³ branch packs three factors of s under one Ksp, so the same product tolerates a larger s. A Ksp ranking is trustworthy only within one stoichiometry branch; across branches, convert to solubility first and rank that. The census bars encode Ksp; the converter map is what turns them into the numbers that matter.' },
    { kind: 'callout', tone: 'exam', title: 'Rank by s, not by Ksp across branches', text: 'When a paper asks “which is more soluble”, it means molar solubility, and the safe route is to convert every candidate to s before comparing — CaF₂ (3.98×10⁻¹¹ on the 4s³ branch) beats CuBr (6.3×10⁻⁹ on the s² branch) despite the smaller constant. When a paper asks “which Ksp is smaller”, it wants the constants compared raw, no conversion. Decide which question was asked before converting anything; half the lost marks in this topic are conversions committed in a question that never wanted one.' },
    { kind: 'heading', text: 'The Q Teller: Will It Precipitate?' },
    { kind: 'para', text: 'Ksp prices the saturated ceiling, but real mixtures are rarely polite enough to start there. Pour silver nitrate solution into sodium chloride solution and, in the instant before any solid forms, the beaker holds Ag⁺ and Cl⁻ at whatever concentrations the mixing and dilution delivered — usually far above what the solid would ever permit at equilibrium. The comparison tool is the reaction quotient Q, fed the same recipe as Ksp but the actual, arbitrary concentrations: for silver chloride, $Q = [\\mathrm{Ag^+}][\\mathrm{Cl^-}]$ computed before any equilibrium is reached. Q against Ksp is the whole verdict — the same three-zone teller the constant-arithmetic lesson previewed, now wearing a solid’s clothes.' },
    { kind: 'para', text: 'The three verdicts partition every possible mixture. Q < Ksp: the ion product sits below the ceiling, the solution is unsaturated, and any solid present keeps dissolving until Q climbs to Ksp. Q = Ksp: the solution is exactly saturated — the ceiling itself, solid and solution in balanced exchange, no net change. Q > Ksp: the ion product exceeds the ceiling, the mixture is supersaturated, and the excess must come out of solution as solid, precipitating until enough ions have been removed that Q falls back to Ksp. The teller needs two numbers and one comparison; it is the fastest verdict in equilibrium chemistry.' },
    { kind: 'figure', caption: 'the Q teller as a gauge: Q < Ksp dissolves further, Q = Ksp is the saturated balance point, Q > Ksp settles solid — and the AgCl mix, whose ion product runs 62.5 times the constant, sits deep in the precipitate zone.', svg: fphysS(640, 324, 'Gauge of Q against Ksp with three verdict zones and the AgCl mix needle 62.5 times past the balance point', [
      psTxt(320, 24, 'the Q teller: three verdicts on one gauge', 15, fpS.ink, 'middle', '700'),
      psBox(80, 96, 224, 48, '#dcfce7', fpS.green),
      psBox(304, 96, 32, 48, fpS.white, fpS.amber),
      psBox(336, 96, 224, 48, '#fee2e2', fpS.red),
      psTxt(192, 116, 'Q < Ksp', 14, fpS.green, 'middle', '700'),
      psTxt(88, 136, 'unsaturated: more can dissolve', 12, fpS.ink, 'start'),
      psTxt(448, 116, 'Q > Ksp', 14, fpS.red, 'middle', '700'),
      psTxt(348, 136, 'supersaturated: solid settles', 12, fpS.ink, 'start'),
      psLine(535.5, 78, 535.5, 152, fpS.orange, 2.4),
      psCircle(535.5, 66, 10.5, fpS.white, fpS.orange, 2.5),
      psTxt(535.5, 70, '!', 12, fpS.orange, 'middle', '700'),
      psTxt(524, 70, 'the AgCl mix: Q = 1.0×10⁻⁸', 12.5, fpS.ink, 'end', '700'),
      psTxt(320, 170, 'Q = Ksp — saturated, no net change', 12.5, fpS.amber, 'middle', '700'),
      psTxt(535.5, 170, '62.5× past balance', 12, fpS.orange, 'middle'),
      psArrow(80, 196, 560, 196, fpS.ink, 1.6),
      psLine(80, 192, 80, 200, fpS.ink, 1.2), psLine(200, 192, 200, 200, fpS.ink, 1.2),
      psLine(320, 192, 320, 200, fpS.ink, 1.2), psLine(440, 192, 440, 200, fpS.ink, 1.2),
      psLine(560, 192, 560, 200, fpS.ink, 1.2),
      psTxt(80, 216, '0.01', 12, fpS.ink, 'middle'), psTxt(200, 216, '0.1', 12, fpS.ink, 'middle'),
      psTxt(320, 216, '1', 12, fpS.ink, 'middle'), psTxt(440, 216, '10', 12, fpS.ink, 'middle'),
      psTxt(560, 216, '100', 12, fpS.ink, 'middle'),
      psLine(155, 226, 155, 234, fpS.ink, 1.2, '3 3'), psLine(320, 226, 320, 234, fpS.ink, 1.2, '3 3'),
      psLine(490, 226, 490, 234, fpS.ink, 1.2, '3 3'),
      psBox(80, 236, 150, 56, '#dcfce7', fpS.green),
      psTxt(155, 258, 'solid keeps', 12.5, fpS.ink, 'middle', '700'),
      psTxt(155, 276, 'dissolving', 12.5, fpS.ink, 'middle', '700'),
      psBox(245, 236, 150, 56, fpS.white, fpS.amber),
      psTxt(320, 258, 'saturated:', 12.5, fpS.ink, 'middle', '700'),
      psTxt(320, 276, 'no net change', 12.5, fpS.ink, 'middle', '700'),
      psBox(410, 236, 150, 56, '#fee2e2', fpS.red),
      psTxt(485, 258, 'solid settles', 12.5, fpS.ink, 'middle', '700'),
      psTxt(485, 276, 'until Q = Ksp', 12.5, fpS.ink, 'middle', '700'),
      psTxt(320, 310, 'gauge in log(Q ÷ Ksp) at 120 px per decade — the AgCl mix sits 1.80 decades past the balance point', 12.5, fpS.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The gauge draws the three zones on a log scale of Q against Ksp, with the balance point as the needle’s home. The OpenStax mixing register lands decisively in the precipitate zone: a mixture whose diluted concentrations come to [Ag⁺] = [Cl⁻] = 1.0×10⁻⁴ mol L⁻¹ gives Q = (1.0×10⁻⁴) × (1.0×10⁻⁴) = 1.0×10⁻⁸, which stands 62.5 times above Ksp = 1.6×10⁻¹⁰ — about 1.80 decades past the balance point. The verdict is not close: silver chloride precipitates, and it keeps precipitating until the ion product falls back to the saturated value. The gauge’s one-decade stripes make the margin visible: nearly two full stripes past balance is not a borderline case.' },
    { kind: 'para', text: 'The margin arithmetic is worth owning, because it tells you how far from borderline a verdict sits. The AgCl mix carries Q 62.5 times above its constant — a margin that survives every reasonable rounding of the inputs, since even a ten-fold error in the estimated concentrations would leave Q far above the ceiling. Verdicts that land within a factor of two or three of the balance point deserve the careful treatment: recompute the dilution, carry an extra significant figure, quote Q and Ksp side by side. Verdicts like this one, sitting nearly two decades past balance, deserve only the one-line comparison — the honest answer to “will it precipitate” here is “catastrophically, yes”.' },
    { kind: 'example', title: 'Running the teller on the AgCl mix', steps: ['Feed the teller the actual, diluted mixture: $[\\mathrm{Ag^+}] = [\\mathrm{Cl^-}] = 1.0 \\times 10^{-4}$ mol L⁻¹, so $Q = (1.0 \\times 10^{-4})(1.0 \\times 10^{-4}) = 1.0 \\times 10^{-8}$.', 'Compare: $Q = 1.0 \\times 10^{-8}$ against $K_{sp} = 1.6 \\times 10^{-10}$ — the ratio is $1.0 \\times 10^{-8}/1.6 \\times 10^{-10} = 62.5$.', 'Verdict: Q > Ksp — the mix is supersaturated, and AgCl precipitates.', 'Consequence: solid remains in contact with the solution, so ions are removed until $Q = K_{sp}$ — the saturated balance point — and the gauge needle comes home.'] },
    { kind: 'callout', tone: 'exam', title: 'One line the teller always earns', text: 'Write the comparison sentence explicitly — “Q = 1.0×10⁻⁸ > Ksp = 1.6×10⁻¹⁰, therefore AgCl precipitates” — and then say what happens next: solid forms until Q = Ksp, that is, until the solution is saturated. Examiners award the verdict and the consequence as separate marks, and the second mark is where the average script stops short. Supersaturation’s metastability (a very clean solution can sit briefly above the ceiling until dust or a scratch nucleates the solid) is a laboratory footnote, not an exception to the verdict.' },
    { kind: 'heading', text: 'The Common Ion: Suppression by Sharing' },
    { kind: 'para', text: 'Shake solid AgCl with pure water and the saturated solution holds [Ag⁺] = [Cl⁻] = s, so $s = \\sqrt{K_{sp}} = \\sqrt{1.6 \\times 10^{-10}} = 1.26 \\times 10^{-5}$ mol L⁻¹. Now shake the same solid with 0.10 M NaCl and the ledger changes shape: chloride arrives from two sources — the dissolution (s) and the salt (0.10) — while silver arrives from the solid alone. The exact bookkeeping is $s(0.10 + s) = 1.6 \\times 10^{-10}$, and immediately the sizes separate: the pure-water root, 1.26×10⁻⁵, stands beside 0.10 as a ratio of about 1.26×10⁻⁴, far too small to disturb the first figures of the sum. So $s \\approx K_{sp}/0.10 = 1.6 \\times 10^{-9}$ mol L⁻¹.' },
    { kind: 'para', text: 'That number is the common-ion effect made quantitative, and it deserves a long stare. The same solid, in the same water, at the same temperature, dissolves to 1.26×10⁻⁵ mol L⁻¹ when its partner ion comes only from itself — and to 1.6×10⁻⁹ mol L⁻¹ when 0.10 mol L⁻¹ of chloride is already present. The ratio: 1.26×10⁻⁵ ÷ 1.6×10⁻⁹ ≈ 7900. Nearly four orders of magnitude of solubility have been erased by adding an ion the solid already contains. The added Cl⁻ pushes the dissolution equilibrium backwards — Le Châtelier’s principle in concentration form — and the solid obeys by dissolving almost not at all. Na⁺, by contrast, is a true spectator: no silver chloride lattice is built from sodium, so sodium’s presence neither pushes nor pulls.' },
    { kind: 'figure', caption: 'the common-ion suppression: AgCl dissolves to 1.26×10⁻⁵ mol L⁻¹ in pure water but only 1.6×10⁻⁹ mol L⁻¹ in 0.10 M NaCl — the two decade-true bars differ by 3.90 decades, a factor of about 7900, with the same Ksp ceiling over both beakers.', svg: fphysS(660, 330, 'Two decade-true bars comparing AgCl solubility in pure water against 0.10 M NaCl with the 7900 fold suppression arrow', [
      psTxt(330, 24, 'the common-ion suppression: AgCl in 0.10 M NaCl', 15, fpS.ink, 'middle', '700'),
      psTxt(330, 46, 'same solid, same Ksp — the shared Cl⁻ pushes the dissolution backwards', 12.5, fpS.tealInk, 'middle'),
      psTxt(140, 124, 'pure water', 13, fpS.ink, 'end', '700'),
      psBox(150, 110, 328, 18, fpS.teal, 'none', 9),
      psDot(478, 119),
      psTxt(490, 124, 's = 1.26×10⁻⁵ mol L⁻¹', 12.5, fpS.ink, 'start'),
      psTxt(140, 204, 'in 0.10 M NaCl', 13, fpS.ink, 'end', '700'),
      psBox(150, 190, 16.3, 18, fpS.amber, 'none', 9),
      psDot(166.3, 199),
      psTxt(178, 204, 's = 1.6×10⁻⁹ mol L⁻¹', 12.5, fpS.ink, 'start'),
      psPoly('478,128 478,224 172,224', fpS.orange, 2.2, '5 5'),
      psCircle(172, 224, 3.5, fpS.orange),
      psTxt(325, 246, '1.26×10⁻⁵ ÷ 1.6×10⁻⁹ ≈ 7900× less dissolves', 13, fpS.orange, 'middle', '700'),
      psTxt(330, 282, 'bars are decade-true: 80 px per factor of ten — the two bars differ by 3.90 decades', 12.5, fpS.tealInk, 'middle'),
      psTxt(330, 306, 'exact ledger: s(0.10 + s) = 1.6×10⁻¹⁰ with s tiny beside 0.10 → s = 1.6×10⁻⁹ mol L⁻¹', 12.5, fpS.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'The figure draws the suppression as two decade-true bars: the pure-water bar stretches 328 px across more than four decades of solubility, while the NaCl bar barely clears the baseline at 16 px. The gap between them is the effect — 3.90 decades, a factor of about 7900 — and no linear drawing could show it at all. What the bars also show is what did not change: the ceiling Ksp = 1.6×10⁻¹⁰ is the same constant in both beakers; only the fulfilment of the product moved. Chloride grew, so silver shrank; the product stayed pinned at the solid’s unblinking number.' },
    { kind: 'para', text: 'The suppression is also a dial, and the dial arithmetic is one division. To push the silver solubility below some ceiling of your own — 1.0×10⁻⁷ mol L⁻¹, say — solve $K_{sp}/[\\mathrm{Cl^-}] < 1.0 \\times 10^{-7}$ for the chloride: [Cl⁻] > 1.6×10⁻³ mol L⁻¹. A background of chloride at a few thousandths molar already holds the dissolved silver to seven decimal places, which is why analytical procedures can prescribe a dilute chloride wash and know the losses are negligible. The same division runs the other way: given any measured suppression, the common ion’s effective concentration is Ksp ÷ s, so the effect audits itself.' },
    { kind: 'para', text: 'The effect is analytical chemistry’s oldest economy. Wash a freshly filtered precipitate with pure water and some of it dissolves into the wash — the gravimetric loss the analyst then weeps over. Wash it with a dilute solution of one of its own ions and the shared ion holds the loss to almost nothing, because the rinse water is already saturated as far as the solid is concerned. The same arithmetic hardens into practice wherever it is needed: a slightly salty rinse for delicate precipitates, the deliberate salting-out of a dissolved substance, the suppressed bleed of a toxic ion from a settling pond. In every case the recipe is identical — find the shared ion, compute the suppressed solubility from the constant and the added concentration, and let the ceiling do the rest.' },
    { kind: 'callout', tone: 'historical', title: 'Workshop knowledge before it had a name', text: 'The gravimetric analysts of the nineteenth century learned the trick empirically, long before equilibrium thermodynamics could explain it: wash your barium sulphate with dilute sulphuric acid rather than water, and the loss on the filter paper nearly vanishes. What the workshop knew as “washing with the precipitant” became, once the mass-action law and the solubility product were in place, a one-line consequence of a shared ion crowding a saturated solution. The name arrived later; the saved milligrams were real the whole time.' },
    { kind: 'callout', tone: 'warn', title: 'The shortcut needs its size check', text: 's = Ksp ÷ [common ion] is an approximation, legal only when the added ion’s concentration dwarfs the dissolution contribution. Run the size check every time: compare the pure-water s against the added concentration — 1.26×10⁻⁵ against 0.10 is a ratio of 1.26×10⁻⁴, comfortably negligible. In a dilute common-ion solution (0.001 M, say) the neglected s can eat into the first significant figure, and the exact ledger s(c + s) = Ksp must be kept. The check is one line; skipping it is how the approximation gets trusted where it lies.' },
    { kind: 'heading', text: 'The pH Side of the Ledger: Hydroxide Salts' },
    { kind: 'para', text: 'Hydroxide salts hand the solubility ledger to the pH families. Dissolve a little Mg(OH)₂ and each formula unit pays out two hydroxides, so the saturated solution’s [OH⁻] is 2s and the pH register computes directly. The converter gives $s = \\sqrt[3]{K_{sp}/4} = \\sqrt[3]{8.9 \\times 10^{-12}/4} = 1.31 \\times 10^{-4}$ mol L⁻¹, so [OH⁻] = 2.61×10⁻⁴ mol L⁻¹. Then the walk the pH families taught: pOH = −log(2.61×10⁻⁴) = 3.583, and pH = 14 − 3.583 = 10.417. A saturated magnesium hydroxide suspension — milk of magnesia, the stomach’s gentle antacid — is mildly basic, and the arithmetic shows exactly why: 10.417, not 13, not 12. The Ksp sets the mildness.' },
    { kind: 'para', text: 'Slaked lime answers on the same register with a louder voice. Ca(OH)₂’s Ksp = 1.3×10⁻⁶ gives s = 6.87×10⁻³ mol L⁻¹ by the identical cube-root walk, so [OH⁻] = 1.37×10⁻² mol L⁻¹, pOH = 1.862, and pH = 12.138. The two hydroxides sit barely four decades apart on the Ksp census (8.9×10⁻¹² against 1.3×10⁻⁶) yet differ by a factor of about 53 in dissolved hydroxide — 1.37×10⁻² ÷ 2.61×10⁻⁴ ≈ 53 — and by 1.72 pH units. Limewater turns red litmus blue and strips carbon dioxide from breath; milk of magnesia soothes. Both behaviours are Ksp arithmetic translated through pOH.' },
    { kind: 'para', text: 'The coupling also runs backwards, and that direction is the common-ion effect again. Raise a solution’s pH — feed it extra OH⁻ — and hydroxide salts respond by dissolving less, since the shared ion crowds the saturated solution exactly as chloride crowded silver chloride. Lower the pH and the hydroxide is consumed into water, the ion product falls below the ceiling, and the solid dissolves further to replace what was taken. This is why acid dissolves what water barely touches: the H⁺ is not attacking the lattice directly, it is removing the anion from the ledger, and the ceiling — indifferent to mechanisms, as every constant is — forces more solid in to pay the bill.' },
    { kind: 'para', text: 'The two hydroxide registers also close the loop with the kettle that opened the lesson. Hard-water fur is carbonate chemistry, but the coupled logic is the same shape: heat and pH shifts push a dissolved load past its ceiling, and a solid appears exactly where the arithmetic says it must. Descaling an element with acid is the backwards coupling in action — the acid removes the anion from the ledger, the ion product collapses below the constant, and the fur dissolves on cue. One ceiling, two directions, and the same product rule deciding which way the ledger moves.' },
    { kind: 'heading', text: 'The Ledger, Read Back' },
    { kind: 'para', text: 'Read the ledger back and the lesson compresses into four moves. Write the dissolution and census the ions — the census picks the branch (s², 4s³, 16s⁴) and both conversions answer to it. Convert: Ksp to s and back, with the replay check as the audit trail. Judge: Q against Ksp, three zones, one verdict — and any solid settles until Q returns to the constant. Suppress: a shared ion crowds the ceiling, solubility falls by the ratio of the ion budgets, and the exact ledger s(c + s) = Ksp stands behind the shortcut. Six pinned constants — calomel’s 1.1×10⁻¹⁸ up to lime’s 1.3×10⁻⁶ — price every register in the set, and the kettle’s crust sits at home in the same arithmetic.' },
    { kind: 'para', text: 'What the dissolved ions do next is the next lesson’s business. Everything dissolved here was treated as a spectator with a concentration — but the cation of a weak base hydrolyzes water, the anion of a weak acid does the same, and the pH a saturated salt actually settles at is the hydrolysis ledger’s to write. The solubility product fixed how much dissolves; salt hydrolysis fixes what the dissolved amount does to the water. Keep the census habit and the replay discipline — they are exactly the habits the hydrolysis arithmetic will demand.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'CuBr has Ksp = 6.3×10⁻⁹. Its molar solubility s in pure water is —',
        options: ['7.94×10⁻⁵ mol L⁻¹ — the square root of Ksp, since CuBr is an AB salt with Ksp = s²', '6.3×10⁻⁹ mol L⁻¹ — the Ksp taken directly as the dissolved concentration', '3.15×10⁻⁹ mol L⁻¹ — Ksp divided between the two ions', '3.97×10⁻¹⁸ mol L⁻¹ — Ksp squared'],
        answer: 0,
        explain: 'CuBr ⇌ Cu⁺ + Br⁻ releases one of each ion, so Ksp = [Cu⁺][Br⁻] = s·s = s² and s = √Ksp = 7.94×10⁻⁵ mol L⁻¹. Taking Ksp itself as the solubility confuses the product with its factors, halving it belongs to no branch of the converter, and squaring runs the algebra backwards into an absurdly smaller number.' },
      { q: 'A saturated solution of CaF₂ holds s mol L⁻¹ of dissolved salt. Which expression is its Ksp?',
        options: ['s² — every salt carries the same square-law form', '4s³ — from [Ca²⁺] = s and [F⁻] = 2s, so Ksp = s(2s)²', '2s³ — the coefficient 2 enters as a plain factor', '8s⁴ — the two fluoride ions multiply twice more'],
        answer: 1,
        explain: 'The census counts what one formula unit releases: one Ca²⁺ at s and two F⁻ at 2s, so Ksp = s × (2s)² = 4s³. The coefficient 4 is the square of the fluoride count — forgetting the exponent (2s³) or inventing a fourth power are the two classic converter slips, and the s² form belongs only to AB salts like CuBr and PbCrO₄.' },
      { q: 'A mixture is made in which [Ag⁺] = [Cl⁻] = 1.0×10⁻⁴ mol L⁻¹ (Ksp of AgCl = 1.6×10⁻¹⁰). What does the Q teller report?',
        options: ['Q = 1.0×10⁻⁸ < Ksp — unsaturated, so more AgCl would dissolve', 'Q = 1.0×10⁻⁸ = Ksp — the mix is exactly saturated', 'No verdict is possible without knowing the mixing volumes', 'Q = 1.0×10⁻⁸ > Ksp — supersaturated, so AgCl precipitates until Q falls to Ksp'],
        answer: 3,
        explain: 'Q = (1.0×10⁻⁴)(1.0×10⁻⁴) = 1.0×10⁻⁸, which exceeds Ksp = 1.6×10⁻¹⁰ by a factor of 62.5, so solid AgCl settles until the ion product drops back to the saturated value. The Q < Ksp and Q = Ksp verdicts misread the comparison, and the teller needs only the concentrations actually present — never the history of how the mixture was made.' },
      { q: 'AgCl (Ksp = 1.6×10⁻¹⁰) is shaken with 0.10 M NaCl instead of pure water. The solubility —',
        options: ['is unchanged — Na⁺ and Cl⁻ are spectators that cannot touch a solubility equilibrium', 'falls to 1.6×10⁻⁹ mol L⁻¹ — Ksp divided by the added Cl⁻, about 7900× below the pure-water value', 'rises — extra ions in the solution help pull the solid apart', 'rises to 0.10 mol L⁻¹ — the solution takes up the added chloride as dissolved AgCl'],
        answer: 1,
        explain: 'The added Cl⁻ is a shared ion: the solid is the only source of Ag⁺, so s = Ksp ÷ 0.10 = 1.6×10⁻⁹ mol L⁻¹, against 1.26×10⁻⁵ mol L⁻¹ in pure water — a suppression factor near 7900. Spectator status belongs to Na⁺ alone, and no amount of extra ions that the lattice does not contain can pull a solid into solution.' },
      { q: 'A saturated Mg(OH)₂ solution has [OH⁻] = 2.61×10⁻⁴ mol L⁻¹. Its pH is —',
        options: ['10.417 — pOH = −log(2.61×10⁻⁴) = 3.583, and pH = 14 − pOH', '7.000 — a sparingly soluble salt cannot move pH', '3.583 — the pOH reported as if it were the pH', '12.000 — every hydroxide-containing solution is pH 12'],
        answer: 0,
        explain: 'The dissolved salt pays out hydroxide, so the pOH register applies: pOH = 3.583, hence pH = 14 − 3.583 = 10.417 — mildly basic, as milk of magnesia genuinely is. Option 2 quotes the pOH in pH clothing, option 1 forgets that any hydroxide at all lifts the pH above 7, and option 3 hard-codes a pH that no arithmetic in this register supports.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Convert Ksp to s for CuBr (Ksp = 6.3×10⁻⁹): write the dissolution, census the ions, and evaluate the molar solubility.',
          solution: ['Census: CuBr ⇌ Cu⁺ + Br⁻ releases one of each ion — an AB salt.', 'Impose the law: $K_{sp} = [\\mathrm{Cu^+}][\\mathrm{Br^-}] = s \\cdot s = s^2$.', 'Invert: $s = \\sqrt{K_{sp}} = \\sqrt{6.3 \\times 10^{-9}} = 7.94 \\times 10^{-5}$ mol L⁻¹.', 'Replay: $(7.94 \\times 10^{-5})^2 = 6.3 \\times 10^{-9}$ — the constant returns, so the walk is honest.'],
          answer: 's = 7.94×10⁻⁵ mol L⁻¹' },
        { q: 'Convert s to Ksp for lead chromate: a saturated solution of PbCrO₄ holds s = 1.4×10⁻⁸ mol L⁻¹. Write the dissolution and evaluate the constant.',
          solution: ['Dissolution: PbCrO₄ ⇌ Pb²⁺ + CrO₄²⁻ — an AB salt, one of each ion per formula unit.', 'At saturation: $[\\mathrm{Pb^{2+}}] = [\\mathrm{CrO_4^{2-}}] = 1.4 \\times 10^{-8}$ mol L⁻¹.', 'Multiply: $K_{sp} = s^2 = (1.4 \\times 10^{-8})^2 = 1.96 \\times 10^{-16}$.', 'Report to the precision of the input: Ksp = 2.0×10⁻¹⁶.'],
          answer: 'Ksp = 2.0×10⁻¹⁶ (from s² = 1.96×10⁻¹⁶)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Slaked lime register: Ca(OH)₂ has Ksp = 1.3×10⁻⁶. Walk the cube root — divide out the coefficient 4, take the cube root, verify by replaying 4s³ — and report s together with the hydroxide concentration of the saturated solution.',
          solution: ['Census: Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻ puts one Ca²⁺ at s and two OH⁻ at 2s, so $K_{sp} = s(2s)^2 = 4s^3$.', 'Undo the 4: $s^3 = K_{sp}/4 = 1.3 \\times 10^{-6}/4 = 3.25 \\times 10^{-7}$.', 'Cube root: $s = \\sqrt[3]{3.25 \\times 10^{-7}} = 6.87 \\times 10^{-3}$ mol L⁻¹.', 'Replay: $4(6.87 \\times 10^{-3})^3 = 1.3 \\times 10^{-6}$ — the walk returns the constant.', 'Hydroxide payout: $[\\mathrm{OH^-}] = 2s = 1.37 \\times 10^{-2}$ mol L⁻¹ — limewater, strongly basic.'],
          answer: 's = 6.87×10⁻³ mol L⁻¹; [OH⁻] = 1.37×10⁻² mol L⁻¹',
          figures: [{ caption: 'The Ca(OH)₂ cube-root walk: census to 4s³, divide out the 4, take the cube root, and replay the constant — each box one move of the ledger.', svg: fphysS(640, 410, 'Four step walk converting the calcium hydroxide solubility product into molar solubility by the cube root', [
            psTxt(320, 24, 'the Ca(OH)₂ cube-root walk: Ksp 1.3×10⁻⁶ → s 6.87×10⁻³', 14, fpS.ink, 'middle', '700'),
            psCircle(128, 74, 10.5, fpS.white, fpS.teal, 2.5),
            psTxt(128, 78, '1', 12, fpS.teal, 'middle', '700'),
            psBox(150, 44, 340, 60, fpS.white, fpS.teal),
            psTxt(320, 66, 'AB₂ census: Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻', 13, fpS.ink, 'middle', '700'),
            psTxt(320, 86, 'Ksp = [Ca²⁺][OH⁻]² = s(2s)² = 4s³', 12.5, fpS.ink, 'middle'),
            psArrow(320, 104, 320, 132, fpS.mid, 2),
            psCircle(128, 168, 10.5, fpS.white, fpS.mid, 2.5),
            psTxt(128, 172, '2', 12, fpS.mid, 'middle', '700'),
            psBox(150, 138, 340, 60, fpS.panel, fpS.mid),
            psTxt(320, 160, 'divide by 4: Ksp ÷ 4 = 3.25×10⁻⁷', 13, fpS.ink, 'middle', '700'),
            psTxt(320, 180, 'this undoes the coefficient 4 on s³', 12, fpS.ink, 'middle'),
            psArrow(320, 198, 320, 226, fpS.mid, 2),
            psCircle(128, 262, 10.5, fpS.white, fpS.amber, 2.5),
            psTxt(128, 266, '3', 12, fpS.amber, 'middle', '700'),
            psBox(150, 232, 340, 60, fpS.panel2, fpS.amber),
            psTxt(320, 254, 'cube root: s = ∛(3.25×10⁻⁷) = 6.87×10⁻³ mol L⁻¹', 12.5, fpS.ink, 'middle', '700'),
            psTxt(320, 274, 'the 4s³ branch answers to a cube root', 12, fpS.ink, 'middle'),
            psArrow(320, 292, 320, 320, fpS.mid, 2),
            psCircle(128, 356, 10.5, fpS.white, fpS.green, 2.5),
            psTxt(128, 360, '4', 12, fpS.green, 'middle', '700'),
            psBox(150, 326, 340, 60, fpS.white, fpS.green),
            psTxt(320, 348, 'replay: 4s³ = 4(6.87×10⁻³)³ = 1.3×10⁻⁶ ✓', 12.5, fpS.ink, 'middle', '700'),
            psTxt(320, 368, 'the constant returns — the walk is honest', 12, fpS.ink, 'middle'),
          ]) }] },
        { q: 'The teller under exam light: 100 mL of 2.0×10⁻⁴ M AgNO₃ is mixed with 100 mL of 2.0×10⁻⁴ M NaCl. Compute Q on the diluted mixture, give the verdict, and compute the ion concentrations once the solid has finished settling.',
          solution: ['Dilute: equal volumes halve each concentration — $[\\mathrm{Ag^+}] = [\\mathrm{Cl^-}] = 1.0 \\times 10^{-4}$ mol L⁻¹ in the mixture.', 'Feed the teller: $Q = (1.0 \\times 10^{-4})(1.0 \\times 10^{-4}) = 1.0 \\times 10^{-8}$ against $K_{sp} = 1.6 \\times 10^{-10}$ — Q stands 62.5 times past the balance point.', 'Verdict: Q > Ksp, so AgCl precipitates.', 'Endpoint: solid remains in contact with the solution and the two ions are removed in equal amounts, so at equilibrium $[\\mathrm{Ag^+}] = [\\mathrm{Cl^-}] = \\sqrt{K_{sp}} = 1.26 \\times 10^{-5}$ mol L⁻¹.', 'Settled fraction: each ion falls from 1.0×10⁻⁴ to 1.26×10⁻⁵ — 87.4 percent of the dissolved salt lands as solid.'],
          answer: 'Q = 1.0×10⁻⁸ > Ksp — AgCl precipitates; at equilibrium [Ag⁺] = [Cl⁻] = 1.26×10⁻⁵ mol L⁻¹ (87.4 percent settled)' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full common-ion register: solid AgCl (Ksp = 1.6×10⁻¹⁰) is shaken with 0.10 M NaCl. Set up the exact ledger s(0.10 + s) = Ksp, justify the approximation that drops s beside 0.10, solve for s, compute the pure-water solubility for comparison, quantify the suppression factor, and state — via the Q teller — why adding more solid AgCl cannot raise s.',
          solution: ['Two chloride sources: dissolution contributes s and the salt contributes 0.10, so $[\\mathrm{Cl^-}] = 0.10 + s$ while $[\\mathrm{Ag^+}] = s$ — the exact ledger is $s(0.10 + s) = 1.6 \\times 10^{-10}$.', 'Size the terms: the pure-water root is $\\sqrt{1.6 \\times 10^{-10}} = 1.26 \\times 10^{-5}$, and against 0.10 that is a ratio of $1.26 \\times 10^{-4}$ — s next to 0.10 shifts nothing in the first four figures, so $s \\approx K_{sp}/0.10$.', 'Solve: $s = 1.6 \\times 10^{-10}/0.10 = 1.6 \\times 10^{-9}$ mol L⁻¹ — self-consistency check: $s/0.10 = 1.6 \\times 10^{-8}$, negligible beside the added chloride.', 'Compare: pure water gives $s_0 = 1.26 \\times 10^{-5}$ mol L⁻¹, so the suppression is $1.26 \\times 10^{-5}/1.6 \\times 10^{-9} = 7900$ — about 3.90 decades of solubility erased by the shared ion.', 'The teller closes it: the solution is already saturated, with $Q = s \\times (0.10 + s) = K_{sp}$ exactly; extra solid adds no ions and changes no concentration, so s stays where the constant put it.'],
          answer: 's = 1.6×10⁻⁹ mol L⁻¹ in 0.10 M NaCl versus 1.26×10⁻⁵ mol L⁻¹ in pure water — a suppression of about 7900×; extra solid changes nothing once Q = Ksp' },
        { q: 'The magnesium hydroxide register end to end: Mg(OH)₂ has Ksp = 8.9×10⁻¹². Compute the molar solubility, the hydroxide concentration, pOH and pH of the saturated solution; then compare against the limewater register (Ca(OH)₂, s = 6.87×10⁻³ mol L⁻¹) and state how many times more hydroxide the calcium salt releases.',
          solution: ['Census: Mg(OH)₂ ⇌ Mg²⁺ + 2OH⁻, so $K_{sp} = s(2s)^2 = 4s^3$.', 'Undo the 4: $8.9 \\times 10^{-12}/4 = 2.225 \\times 10^{-12}$.', 'Cube root: $s = \\sqrt[3]{2.225 \\times 10^{-12}} = 1.31 \\times 10^{-4}$ mol L⁻¹.', 'Hydroxide payout: $[\\mathrm{OH^-}] = 2s = 2.61 \\times 10^{-4}$ mol L⁻¹.', 'pH register: pOH $= -\\log(2.61 \\times 10^{-4}) = 3.583$, so pH $= 14 - 3.583 = 10.417$ — mildly basic, as milk of magnesia should be.', 'Compare: limewater holds $[\\mathrm{OH^-}] = 2 \\times 6.87 \\times 10^{-3} = 1.37 \\times 10^{-2}$ mol L⁻¹, which is $1.37 \\times 10^{-2}/2.61 \\times 10^{-4} = 53$ times more hydroxide.'],
          answer: 's = 1.31×10⁻⁴ mol L⁻¹; [OH⁻] = 2.61×10⁻⁴ mol L⁻¹; pOH 3.583; pH 10.417; limewater carries 53× the hydroxide',
          figures: [{ caption: 'The Mg(OH)₂ register walk: Ksp to s by the cube root, s to [OH⁻] by the payout, then pOH and pH on the 14-rung — five boxes, five honest moves.', svg: fphysS(640, 460, 'Five step walk from the magnesium hydroxide solubility product to the pH of its saturated solution', [
            psTxt(320, 24, 'the Mg(OH)₂ register walk: Ksp → s → [OH⁻] → pH 10.417', 14, fpS.ink, 'middle', '700'),
            psCircle(118, 68, 10.5, fpS.white, fpS.teal, 2.5),
            psTxt(118, 72, '1', 12, fpS.teal, 'middle', '700'),
            psBox(140, 40, 360, 56, fpS.white, fpS.teal),
            psTxt(320, 60, 'dissolution: Mg(OH)₂ ⇌ Mg²⁺ + 2OH⁻', 13, fpS.ink, 'middle', '700'),
            psTxt(320, 78, 'Ksp = 8.9×10⁻¹² = s(2s)² = 4s³', 12.5, fpS.ink, 'middle'),
            psArrow(320, 96, 320, 116, fpS.mid, 2),
            psCircle(118, 150, 10.5, fpS.white, fpS.mid, 2.5),
            psTxt(118, 154, '2', 12, fpS.mid, 'middle', '700'),
            psBox(140, 122, 360, 56, fpS.panel, fpS.mid),
            psTxt(320, 142, 'cube root: s = ∛(8.9×10⁻¹² ÷ 4) = 1.31×10⁻⁴ mol L⁻¹', 12.5, fpS.ink, 'middle', '700'),
            psTxt(320, 160, 'first divide: 8.9×10⁻¹² ÷ 4 = 2.225×10⁻¹²', 12, fpS.ink, 'middle'),
            psArrow(320, 178, 320, 198, fpS.mid, 2),
            psCircle(118, 232, 10.5, fpS.white, fpS.amber, 2.5),
            psTxt(118, 236, '3', 12, fpS.amber, 'middle', '700'),
            psBox(140, 204, 360, 56, fpS.panel2, fpS.amber),
            psTxt(320, 224, 'hydroxide payout: [OH⁻] = 2s = 2.61×10⁻⁴ mol L⁻¹', 12.5, fpS.ink, 'middle', '700'),
            psTxt(320, 242, 'each dissolved unit pays two hydroxides', 12, fpS.ink, 'middle'),
            psArrow(320, 260, 320, 280, fpS.mid, 2),
            psCircle(118, 314, 10.5, fpS.white, fpS.orange, 2.5),
            psTxt(118, 318, '4', 12, fpS.orange, 'middle', '700'),
            psBox(140, 286, 360, 56, fpS.white, fpS.orange),
            psTxt(320, 306, 'pOH = −log(2.61×10⁻⁴) = 3.583', 13, fpS.ink, 'middle', '700'),
            psTxt(320, 324, 'the pOH arithmetic of the pH families, fed by Ksp', 12, fpS.ink, 'middle'),
            psArrow(320, 342, 320, 362, fpS.mid, 2),
            psCircle(118, 396, 10.5, fpS.white, fpS.green, 2.5),
            psTxt(118, 400, '5', 12, fpS.green, 'middle', '700'),
            psBox(140, 368, 360, 56, fpS.white, fpS.green),
            psTxt(320, 388, 'pH = 14 − 3.583 = 10.417', 13, fpS.ink, 'middle', '700'),
            psTxt(320, 406, 'saturated Mg(OH)₂ is mildly basic — milk of magnesia', 12, fpS.ink, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys406: Lesson = {
  id: 'pchem-salt-hydrolysis',
  number: '4.6',
  title: 'Salt Hydrolysis Priced',
  concepts: ['salt hydrolysis', 'the four salt families', 'hydrolysis constant Kh', 'degree of hydrolysis h', 'the closed-form pH = 7 + ½(pKa + log c)', 'the NH₄Cl acidic register', 'the weak-weak verdict register'],
  objectives: [
    'Classify any salt into its family from the strengths of its parent acid and parent base, and name the verdict before any arithmetic — neutral, basic, acidic, or decided by Ka versus Kb.',
    'Price the named basic register end to end: 0.10 M CH₃COONa with Kh = Kw/Ka = 5.75 × 10⁻¹⁰, h = √(Kh/c) = 7.58 × 10⁻⁵, [OH⁻] = 7.58 × 10⁻⁶, pH 8.88.',
    'Derive and replay the closed form pH = 7 + ½(pKa + log c) — 7 + ½(4.759 − 1) = 8.879 — against the h-route census.',
    'Price the acidic mirror: 0.10 M NH₄Cl with [H⁺] = √(Ka·c) = 7.48 × 10⁻⁶, pH 5.126, and carry the ZnCl₂-family honesty (the diacidic-base cation hydrolyzes stepwise, first step dominates, no fabricated constants).',
    'Run the weak-weak verdict register: NH₄CN is basic because Kb(NH₃) 1.8 × 10⁻⁵ outvotes Ka(HCN) 4.9 × 10⁻¹⁰.',
  ],
  prerequisites: ['pchem-solubility-product', 'pchem-ph-families'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Salts Are Not Neutral by Default' },
    { kind: 'para', text: 'Dissolve table salt in water and the solution reads pH 7 — and a generation of students concludes that salt solutions are neutral because they are “just ionic”. The conclusion is wrong for most salts. A salt is the RESIDUE of a neutralization: its cation descends from a base, its anion descends from an acid, and each ion inherits the strength history of its parent. Sodium chloride is neutral only because BOTH its parents were strong — NaOH gave a cation too feeble to react, HCl gave an anion too feeble to react, and the water stays undisturbed. But sodium acetate carries the conjugate base of a WEAK acid, and that anion does react — it takes a proton from water, manufactures hydroxide, and the flask goes basic. Ammonium chloride carries the conjugate acid of a weak base, and ITS cation reacts in the opposite direction, and the flask goes acidic. Hydrolysis is the name for this reaction with water, and pricing it is this lesson’s whole business.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-6-salts.webp', alt: 'Salt crystals dissolving in a beaker of clear water with a pH meter probe immersed beside a stirring rod on a laboratory bench', caption: 'A salt dissolving under a pH meter: the crystal carries its parents’ strength history, and the meter reads the verdict — hydrolysis at work.' },
    { kind: 'para', text: 'The photograph is the experiment in miniature: a salt crystal entering water, a probe already watching. The meter’s reading is the verdict of the family the salt belongs to — and the classification needs NO measurement, only the parents’ strengths. The census rule: look at the cation’s parent base and the anion’s parent acid. Strong parents leave feeble ions (the conjugate of strength is weakness), feeble ions leave water alone, and the solution is neutral. A weak acid leaves a STRONG-ish conjugate base as the anion — hydrolysis toward basic. A weak base leaves a conjugate acid as the cation — hydrolysis toward acidic. And a salt of two weak parents carries TWO reactive ions, whose powers compete — the flask’s verdict is decided by comparing the two constants, Ka against Kb. One glance at the parents, one verdict, then the arithmetic prices the number. That ordering — family first, census second — is the lesson’s structure.' },
    { kind: 'para', text: 'The “conjugate of strength” argument deserves its own careful statement, because it is the engine of the whole verdict system and it runs in one direction only. The stronger the acid, the WEAKER its conjugate base: hydrochloric acid’s chloride ion is so feeble a base that no measurable flask can catch it taking a proton from water — its hydrolysis constant is effectively zero. The weaker the acid, the stronger its conjugate base: acetic acid’s acetate ion is feeble in absolute terms (Kh 5.75 × 10⁻¹⁰) but enormous COMPARED TO chloride, and against water’s own proton-delivery capacity its feebleness is finite — it reacts, slowly but measurably, and the flask climbs to 8.88. The same gradient organizes the cation side: the stronger the parent base, the feebler its conjugate acid, and sodium’s conjugate-acidity is beyond detection while ammonium’s (Ka 5.6 × 10⁻¹⁰) is a working register. So the four-family map is really one gradient read twice: the parent’s strength prices the ion’s feebleness, and only the feeble-but-finite ions — the conjugates of WEAK parents — leave fingerprints in water. Hydrolysis is the fingerprint of inherited weakness.' },
    { kind: 'para', text: 'The everyday shelf is stocked with hydrolysis registers, and naming them fixes the family map in memory. Baking soda — sodium bicarbonate — is family two (its anion descends from the feeble carbonic acid), and its mild basicity is the whole point of it as a kitchen antacid and odour absorber: a pH near 8.3, strong enough to neutralize acids, gentle enough to touch food. Washing soda — sodium carbonate, the stronger family-two register — climbs further up the basic ladder and does the grease-cutting and water-softening duty. Borax, another classic cleaning salt, runs the same logic on a borate anion. On the acidic side, aluminium and iron salts (the water-treatment flocculants) are family-three registers whose cations hydrolyze strongly enough to acidify and to precipitate hydroxides — the chemistry municipal water plants exploit to sweep impurities. None of these products carries a pH meter; all of them run on the family map this lesson prices, because their makers chose the salt for exactly the verdict the map predicts.' },
    { kind: 'callout', tone: 'historical', title: 'Hydrolysis named, priced, and put to work', text: 'The word hydrolysis — “water-loosening” — entered chemistry in the late nineteenth century as the ionization revolution matured, and salt hydrolysis was priced almost immediately after the dilution law: once Ostwald’s conductivity methods could measure the hydroxide census of a salt solution, the hydrolysis constant fell out of the same arithmetic as Ka and Kb. The industrial world had run the chemistry for a century before it carried the name — the Leblanc and Solvay soda processes built entire economies on salts whose hydrolysis the makers understood empirically. The Solvay ammonia-soda process, which still manufactures washing soda, works because ammonium bicarbonate’s hydrolysis register is tuned by partial pressures — the process is this lesson’s family map run at industrial scale, with the gases steering the constants.' },
    { kind: 'callout', tone: 'insight', title: 'The conjugate lock runs the verdicts', text: 'Every hydrolysis verdict is the conjugate lock of the pH-families lesson wearing a solution’s clothes: the anion that hydrolyzes IS the base whose strength the lock computed (Kb = Kw/Ka), and the cation that hydrolyzes IS the acid the lock priced (Ka = Kw/Kb). Nothing new enters the arithmetic — hydrolysis is the pH-families ladder applied to IONS, with the salt’s concentration as c. When this lesson prices 0.10 M sodium acetate at pH 8.88, it is running the weak-base ladder on the acetate ion, whose strength the lock already derived.' },
    { kind: 'heading', text: 'The Four Families: Verdicts Before Arithmetic' },
    { kind: 'para', text: 'The classification grid has four cells, and naming them prices half the examination question instantly. Family one: strong base + strong acid — the NaCl register. Both ions are conjugates of strong species, neither reacts with water, and the flask holds pH 7 at 298.15 K. Family two: weak acid + strong base — the sodium acetate register. The anion is the reactive partner (a base, by the lock), the sodium is furniture, and the flask goes basic. Family three: strong acid + weak base — the ammonium chloride register. Now the cation is reactive (an acid), the chloride is furniture, and the flask goes acidic. Family four: weak acid + weak base — the ammonium cyanide register. BOTH ions react, the verdict belongs to the comparison Ka(anion’s parent acid) against Kb(cation’s parent base), and the arithmetic decides which way the flask tips. The grid is worth internalizing as a reflex: parent strengths in, verdict out, no water touched yet.' },
    { kind: 'figure', caption: 'the four-family map: parent strengths decide the verdict before any arithmetic — both strong lands neutral, the weak-acid salt lands basic, the weak-base salt lands acidic, and the weak-weak salt goes to the Ka-vs-Kb court.', svg: fphysT(640, 420, 'Two by two grid mapping cation and anion parent strength to hydrolysis verdicts with named salts', [
      ptTxt(320, 28, 'the four-family map: verdicts before arithmetic', 15, fpT.ink, 'middle', '700'),
      ptTxt(120, 58, 'anion from', 12, fpT.ink, 'middle', '700'),
      ptTxt(420, 58, 'anion from', 12, fpT.ink, 'middle', '700'),
      ptTxt(120, 76, 'STRONG acid', 12.5, fpT.tealInk, 'middle', '700'),
      ptTxt(420, 76, 'WEAK acid', 12.5, fpT.amber, 'middle', '700'),
      ptBox(40, 96, 250, 130, fpT.panel, fpT.teal),
      ptTxt(165, 124, 'cation from STRONG base', 12.5, fpT.tealInk, 'middle', '700'),
      ptTxt(165, 152, 'NEUTRAL — pH 7', 14, fpT.ink, 'middle', '700'),
      ptTxt(165, 178, 'neither ion reacts', 11.5, fpT.ink),
      ptTxt(165, 202, 'named: NaCl', 12, fpT.ink, 'middle', '700'),
      ptBox(310, 96, 250, 130, fpT.panel2, fpT.amber),
      ptTxt(435, 124, 'cation from STRONG base', 12.5, fpT.tealInk, 'middle', '700'),
      ptTxt(435, 152, 'BASIC — pH > 7', 14, fpT.amber, 'middle', '700'),
      ptTxt(435, 178, 'the anion hydrolyzes', 11.5, fpT.ink),
      ptTxt(435, 202, 'named: CH₃COONa → 8.88', 12, fpT.ink, 'middle', '700'),
      ptBox(40, 246, 250, 130, fpT.panel2, fpT.orange),
      ptTxt(165, 274, 'cation from WEAK base', 12.5, fpT.orange, 'middle', '700'),
      ptTxt(165, 302, 'ACIDIC — pH < 7', 14, fpT.orange, 'middle', '700'),
      ptTxt(165, 328, 'the cation hydrolyzes', 11.5, fpT.ink),
      ptTxt(165, 352, 'named: NH₄Cl → 5.13', 12, fpT.ink, 'middle', '700'),
      ptBox(310, 246, 250, 130, fpT.panel, fpT.red),
      ptTxt(435, 274, 'cation from WEAK base', 12.5, fpT.orange, 'middle', '700'),
      ptTxt(435, 302, 'DECIDED: Ka vs Kb', 14, fpT.red, 'middle', '700'),
      ptTxt(435, 328, 'both ions react', 11.5, fpT.ink),
      ptTxt(435, 352, 'named: NH₄CN → basic', 12, fpT.ink, 'middle', '700'),
      ptTxt(320, 404, 'parent strengths in, verdict out — the arithmetic only prices the number the family already chose', 12.5, fpT.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 is the map to carry, and its economy is the point: the two parent censuses (strength of the acid, strength of the base) fill all four cells without a single constant being consulted. The named salts sit in their cells with their priced verdicts already attached — NaCl at 7, sodium acetate at 8.88, ammonium chloride at 5.13, ammonium cyanide tipped basic — and the lesson prices each named register in the sections that follow. Note what the map does NOT say: it does not say the basic family is “strong” or the acidic family “weak” in any absolute sense — a family verdict is about DIRECTION of the hydrolysis, and the size of the pH displacement is a separate calculation, priced by the constant the lock hands over. Direction from the grid, magnitude from the constant: two steps, never one.' },
    { kind: 'heading', text: 'The Named Register: 0.10 M Sodium Acetate, Priced End to End' },
    { kind: 'para', text: 'Family two’s named register earns the full walk. Sodium acetate dissolves completely — the census starts with 0.10 M of CH₃COO⁻ — and the anion takes a proton from water: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻. The equilibrium constant of THIS reaction is the hydrolysis constant Kh, and the conjugate lock prices it at once: $K_h = K_w/K_a = 10^{-14}/1.74 \\times 10^{-5} = 5.75 \\times 10^{-10}$. The degree of hydrolysis h — the fraction of anions that have taken a proton — follows the dilution-law shape the chapter’s first lesson taught, one letter swapped: $h = \\sqrt{K_h/c} = \\sqrt{5.75 \\times 10^{-10}/0.10} = \\sqrt{5.75 \\times 10^{-9}} = 7.58 \\times 10^{-5}$. The hydroxide census is the ionized fraction times the concentration: $[\\mathrm{OH^-}] = c \\times h = 7.58 \\times 10^{-6}$ M. The pOH reads −log(7.58 × 10⁻⁶) = 5.12, and the spine converts: pH = 14 − 5.12 = 8.88. The flask is mildly, honestly basic — exactly where family two’s verdict promised.' },
    { kind: 'figure', caption: 'the acetic-salt walk: Kh from the lock, h from the dilution-law shape, the hydroxide census, the pOH, the spine — four chained boxes from constant to pH 8.88.', svg: fphysT(640, 380, 'Four step chain from hydrolysis constant to pH for the sodium acetate register', [
      ptTxt(320, 28, 'the acetic-salt walk: 0.10 M CH₃COONa, end to end', 15, fpT.ink, 'middle', '700'),
      ptBox(40, 80, 130, 110, fpT.panel, fpT.teal),
      ptTxt(105, 110, 'the lock', 12.5, fpT.tealInk, 'middle', '700'),
      ptTxt(105, 136, 'Kh = Kw/Ka', 13, fpT.ink, 'middle', '700'),
      ptTxt(105, 164, '5.75 × 10⁻¹⁰', 13, fpT.tealInk, 'middle', '700'),
      ptArrow(172, 135, 200, 135, fpT.mid, 2),
      ptBox(202, 80, 130, 110, fpT.panel2, fpT.amber),
      ptTxt(267, 110, 'the degree', 12.5, fpT.amber, 'middle', '700'),
      ptTxt(267, 136, 'h = √(Kh/c)', 13, fpT.ink, 'middle', '700'),
      ptTxt(267, 164, '7.58 × 10⁻⁵', 13, fpT.amber, 'middle', '700'),
      ptArrow(334, 135, 362, 135, fpT.mid, 2),
      ptBox(364, 80, 130, 110, fpT.panel, fpT.orange),
      ptTxt(429, 110, 'the census', 12.5, fpT.orange, 'middle', '700'),
      ptTxt(429, 136, '[OH⁻] = c·h', 13, fpT.ink, 'middle', '700'),
      ptTxt(429, 164, '7.58 × 10⁻⁶ M', 13, fpT.orange, 'middle', '700'),
      ptArrow(496, 135, 524, 135, fpT.mid, 2),
      ptBox(526, 80, 90, 110, fpT.panel2, fpT.red),
      ptTxt(571, 110, 'the spine', 12.5, fpT.red, 'middle', '700'),
      ptTxt(571, 136, 'pOH 5.12', 13, fpT.ink, 'middle', '700'),
      ptTxt(571, 164, 'pH 8.88', 13, fpT.red, 'middle', '700'),
      ptBox(120, 230, 400, 70, fpT.white, fpT.sep),
      ptTxt(320, 254, 'licence note: h = 7.58 × 10⁻⁵ — the dilution-law licence passes with a huge margin', 12, fpT.ink),
      ptTxt(320, 280, 'the h-census is the acetate ion running the WEAK-BASE ladder, one letter swapped', 12, fpT.tealInk),
      ptTxt(320, 336, 'a NEUTRAL salt at 0.10 M holds pH 7.000 — the displacement is all the anion’s hydrolysis', 12.5, fpT.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 chains the four moves, and the chain is worth reading as ONE ladder with renamed letters. The hydrolysis constant is the base constant the lock computed; the degree h obeys the dilution-law shape with the licence check trivially passed (h = 7.58 × 10⁻⁵, five hundred times under the 0.05 line — the ion barely reacts); the hydroxide census is c·h exactly as the weak-base family’s ladder supplies; and the spine converts to pH. The closed form compresses the same chain into one line, and deriving it is three logarithms: start from $[\\mathrm{OH^-}] = \\sqrt{K_h\\,c}$, substitute the lock $K_h = K_w/K_a$, and take logs — the half-weights appear immediately (the derivation below runs all three moves in full); the punchline is the closed form $\\mathrm{pH} = 7 + \\frac{1}{2}(\\mathrm{p}K_a + \\log c)$, which replays the register to rounding: 7 + ½(4.759 + (−1)) = 7 + ½(3.759) = 7 + 1.8795 = 8.879 — the h-route’s 8.88 held.' },
    { kind: 'figure', caption: 'the closed-form strip: pH = 7 + ½(pKa + log c) — the three inputs (the neutral seat 7, the acetic pKa 4.759, the log of 0.10 = −1) combining to 8.879, replaying the h-route to rounding.', svg: fphysT(640, 360, 'Closed form derivation strip showing pH equals 7 plus half pKa plus log c for the acetate register', [
      ptTxt(320, 28, 'the closed form: pH = 7 + ½(pKa + log c)', 15, fpT.ink, 'middle', '700'),
      ptBox(60, 70, 170, 100, fpT.panel, fpT.teal),
      ptTxt(145, 100, 'the neutral seat', 12.5, fpT.tealInk, 'middle', '700'),
      ptTxt(145, 128, '7.000', 15, fpT.ink, 'middle', '700'),
      ptTxt(145, 152, 'water’s own register', 11.5, fpT.ink),
      ptBox(240, 70, 170, 100, fpT.panel2, fpT.amber),
      ptTxt(325, 100, 'the acid’s pKa', 12.5, fpT.amber, 'middle', '700'),
      ptTxt(325, 128, '4.759', 15, fpT.ink, 'middle', '700'),
      ptTxt(325, 152, 'Table 6.6 census', 11.5, fpT.ink),
      ptBox(420, 70, 170, 100, fpT.panel, fpT.orange),
      ptTxt(505, 100, 'the log of c', 12.5, fpT.orange, 'middle', '700'),
      ptTxt(505, 128, 'log 0.10 = −1', 15, fpT.ink, 'middle', '700'),
      ptTxt(505, 152, 'dilution’s voice', 11.5, fpT.ink),
      ptArrow(230, 120, 270, 190, fpT.mid, 2),
      ptArrow(330, 175, 330, 195, fpT.mid, 2),
      ptArrow(430, 120, 390, 190, fpT.mid, 2),
      ptBox(140, 200, 360, 70, fpT.white, fpT.sep),
      ptTxt(320, 226, 'pH = 7 + ½(4.759 − 1) = 7 + ½(3.759)', 13.5, fpT.ink, 'middle', '700'),
      ptTxt(320, 254, '= 7 + 1.8795 = 8.879 — the h-route’s 8.88 replays', 13.5, fpT.tealInk, 'middle', '700'),
      ptTxt(320, 310, 'one formula, three inputs — the family-two register priced without an ICE table', 12.5, fpT.ink, 'middle'),
    ]) },
    { kind: 'example', title: 'The 0.10 M sodium acetate register, two routes', steps: ['Route one (the census): Kh = Kw/Ka = 5.75 × 10⁻¹⁰ from the lock; h = √(Kh/c) = 7.58 × 10⁻⁵; [OH⁻] = 7.58 × 10⁻⁶ M.', 'pOH = −log(7.58 × 10⁻⁶) = 5.12; the spine: pH = 14 − 5.12 = 8.88.', 'Route two (the closed form): pH = 7 + ½(pKa + log c) = 7 + ½(4.759 − 1) = 8.879.', 'The audit: the two routes agree to rounding — 8.88 held by both.', 'The verdict: family two’s basic displacement is real but gentle — one and a half pH units from neutral, priced honestly by either route.'] },
    { kind: 'derivation', title: 'The closed form derived — three logarithms from the h-route', statement: 'The h-route census compresses into pH = 7 + ½(pKa + log c); the derivation is the lock, the ladder and the spine taken to logarithms.', steps: [{ label: 'Start at the hydroxide census', explanation: 'The h-route’s working expression for the family-two register, with the lock already substituted into the square root:', formula: '\\ [OH^-] = \\sqrt{\\frac{K_w\\,c}{K_a}}' }, { label: 'Take the negative logarithm', explanation: 'The log of a quotient is the difference of logs; splitting the square root gives half-weights on each term — this is where the closed form’s ½ factor is born.', formula: '\\ \\mathrm{pOH} = \\frac{1}{2}\\left(\\mathrm{p}K_a - \\mathrm{p}K_w - \\log c\\right)' }, { label: 'Convert through the spine', explanation: 'pH = pKw − pOH; substituting and collecting halves turns pKw into the neutral seat 7 and leaves the acid’s pKa and the dilution voice as the only chemistry terms:', formula: '\\ \\mathrm{pH} = \\frac{\\mathrm{p}K_w}{2} + \\frac{1}{2}\\left(\\mathrm{p}K_a + \\log c\\right) = 7 + \\frac{1}{2}\\left(\\mathrm{p}K_a + \\log c\\right)' }, { label: 'Replay the register', explanation: 'The acetate register: 7 + ½(4.759 − 1) = 8.879 — the h-route’s 8.88 replays, and the closed form is licensed wherever the hydrolysis census stands above water’s own 10⁻⁷ (the corner the extreme-dilute lesson priced).', formula: '' }], result: 'pH = 7 + ½(pKa + log c) — the h-chain compressed, half-weights and all, licensed above the water corner' },
    { kind: 'para', text: 'The derivation also explains the closed form’s two curious features. The ½ weight on the chemistry terms exists because hydrolysis manufactures the hydroxide at a SQUARE-ROOT pace — the dilution law’s signature — so every input’s influence on pH is halved on its way through the root. And the neutral seat 7 sits as the anchor because the register is measured AGAINST pure water: a family-two salt’s pH is “7 plus half the chemistry”, literally — the chemistry displaces the flask from neutrality by exactly half its constant’s pKa-distance plus half its dilution voice. Read this way, the closed form is not a formula to memorize but a sentence about displacement: how far the salt’s one reactive ion can drag the flask from water’s own seat, at half weight, before the water’s own census stops the drag at the extreme-dilute corner.' },
    { kind: 'heading', text: 'The Acidic Mirror: 0.10 M Ammonium Chloride' },
    { kind: 'para', text: 'Family three runs the same walk with the roles swapped. Ammonium chloride dissolves to 0.10 M of NH₄⁺ — and the cation IS the weak acid the pH-families lesson already priced (Ka = 5.6 × 10⁻¹⁰ from the named register). No new constant is needed: the cation hands a proton to water, NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺, and the hydrogen-ion census follows the weak-acid ladder directly: $[\\mathrm{H_3O^+}] = \\sqrt{K_a\\,c} = \\sqrt{5.6 \\times 10^{-10} \\times 0.10} = \\sqrt{5.6 \\times 10^{-11}} = 7.48 \\times 10^{-6}$ M. The pH reads −log(7.48 × 10⁻⁶) = 5.126. The licence check rides along as always: the ionized fraction is √(Ka/c) = 7.48 × 10⁻⁵, trivially inside the 0.05 line. The mirror is exact: the basic family priced an anion’s base ladder; the acidic family prices a cation’s acid ladder; both run on constants the conjugate lock had already delivered.' },
    { kind: 'para', text: 'The zinc chloride family deserves its honesty paragraph, because it is where the hydrolysis census meets the stepwise staircase of the polybasic lesson. Zinc chloride is the salt of a strong acid and a weak DIACIDIC base — zinc hydroxide can give up TWO hydroxides in its base role, which means the hydrated Zn²⁺ cation is a TWO-STEP acid in its hydrolysis role: the first cation proton departs far more easily than the second (the stepwise rule, Kb1 >> Kb2 read in the acid direction). The honest census: the FIRST step dominates and prices the zinc-salt solution’s acidity; the second step is the suppressed sliver, drawn but never numbered here — the chapter carries no fabricated cation constants. The general lesson is the one the polybasic lesson banked: whatever the species, first stair dominates. The zinc family’s full pricing rides the analytical course’s registers; this lesson carries the rule and the honesty habit.' },
    { kind: 'figure', caption: 'the acidic mirror: 0.10 M NH₄Cl priced in three boxes — the inherited Ka, the weak-acid ladder, the pH 5.126 seat — with the licence note and the zinc-family honesty chip.', svg: fphysT(640, 340, 'Ammonium chloride register priced with licence note and zinc family honesty chip', [
      ptTxt(320, 28, 'the acidic mirror: 0.10 M NH₄Cl', 15, fpT.ink, 'middle', '700'),
      ptBox(70, 70, 150, 100, fpT.panel, fpT.teal),
      ptTxt(145, 100, 'the inherited Ka', 12.5, fpT.tealInk, 'middle', '700'),
      ptTxt(145, 130, '5.6 × 10⁻¹⁰', 14, fpT.ink, 'middle', '700'),
      ptTxt(145, 154, 'from the lock', 11.5, fpT.ink),
      ptArrow(222, 120, 252, 120, fpT.mid, 2),
      ptBox(254, 70, 160, 100, fpT.panel2, fpT.amber),
      ptTxt(334, 100, 'the acid ladder', 12.5, fpT.amber, 'middle', '700'),
      ptTxt(334, 130, '[H⁺] = √(Ka·c)', 13, fpT.ink, 'middle', '700'),
      ptTxt(334, 154, '= 7.48 × 10⁻⁶ M', 12.5, fpT.orange, 'middle', '700'),
      ptArrow(416, 120, 446, 120, fpT.mid, 2),
      ptBox(448, 70, 130, 100, fpT.panel, fpT.orange),
      ptTxt(513, 100, 'the seat', 12.5, fpT.orange, 'middle', '700'),
      ptTxt(513, 130, 'pH 5.126', 14, fpT.orange, 'middle', '700'),
      ptTxt(513, 154, 'mildly acidic', 11.5, fpT.ink),
      ptTxt(320, 210, 'licence: the ionized fraction is 7.48 × 10⁻⁵ — the ladder passes trivially', 12, fpT.ink, 'middle'),
      ptBox(90, 236, 460, 60, fpT.white, fpT.sep),
      ptTxt(320, 258, 'the ZnCl₂ honesty chip: the diacidic-base cation hydrolyzes STEPWISE —', 12, fpT.ink),
      ptTxt(320, 280, 'first cation stair dominates (Kb1 >> Kb2 mirrored); the sliver is drawn, never numbered', 12, fpT.tealInk),
    ]) },
    { kind: 'callout', tone: 'warn', title: 'Furniture ions still book the charge', text: 'The sodium of sodium acetate and the chloride of ammonium chloride are furniture — they do not react — but they are not ABSENT: they hold the charge balance that lets the reactive ion’s census stand alone. A common wreck is pricing the acetate hydrolysis and then double-counting the sodium’s “contribution”. The sodium contributes NOTHING to the pH (its hydrolysis constant is effectively nil); its role is bookkeeping — balancing the anion’s charge so the flask is electroneutral. State the furniture honestly, price the reactive ion, and never add a phantom term for the spectator.' },
    { kind: 'para', text: 'The laboratory preparation of the named registers rewards one practical paragraph, because it explains why the salt shelves are stocked as they are. A family-two register is made by neutralizing the weak acid with EXACTLY one equivalent of strong base and evaporating: the solution passes through the buffer region during the titration, but the dry salt carries only the anion, and re-dissolving it lands the flask at the hydrolysis seat — 8.88 for the acetate register, reproducibly, because the concentration is the only dial. The same one-equivalent rule prices family three: ammonium chloride is made by neutralizing ammonia solution to the single equivalence point, and the dry salt re-dissolves at 5.126. Two-equivalent salts (sodium carbonate from carbonic acid) carry the polybasic preview: the FIRST neutralization’s product is the salt on the shelf, and its hydrolysis is stronger because its anion descends from the feeble second stair. The preparation recipe is thus the family map run backwards — every salt on the shelf is a frozen titration, and re-dissolving it re-runs the hydrolysis the evaporation froze.' },
    { kind: 'para', text: 'The error catalogue of hydrolysis work is short but worth pricing, because each entry is a real examination wreck. Wreck one: pricing the reactive ion with the PARENT’s constant (using Ka for acetate’s hydrolysis instead of the lock’s Kh) — the displacement then comes out absurdly large; the lock’s division by Ka is not optional. Wreck two: forgetting the furniture ion and adding a phantom pH term for the spectator — sodium and chloride contribute nothing beyond charge balance. Wreck three: running the closed form past its licence — at bench concentrations the form is exact to rounding, but the exercises that dilute toward 10⁻⁵ M are probing whether the student knows the water corner takes over. Wreck four, the quiet one: stating the verdict from the FORMULA alone instead of from the constants — the family map runs on strengths, never on elemental intuitions. Every wreck is repaired by the same three-beat structure: family, constant, seat.' },
    { kind: 'heading', text: 'The Weak-Weak Court: NH₄CN and the Ka-versus-Kb Verdict' },
    { kind: 'para', text: 'Family four is the interesting cell: both ions hydrolyze, in OPPOSITE directions, and the flask’s verdict belongs to a comparison. Ammonium cyanide is the named register — the cation NH₄⁺ is an acid (Ka = 5.6 × 10⁻¹⁰ from the lock), the anion CN⁻ is a base (its strength rides its parent HCN, Ka 4.9 × 10⁻¹⁰ in the Table 6.6 census, hence Kb(CN⁻) = Kw/Ka — enormously larger than the cation’s acidity). The court’s procedure: compare the two contesting strengths. The anion’s base strength (descended from HCN’s feebleness) towers over the cation’s acid strength — the anion manufactures hydroxide far faster than the cation manufactures hydrogen ion, and the flask tips basic. The verdict is written by the constants: Kb(the base ion) versus Ka(the acid ion), larger wins, and the winning side sets the direction of the displacement. NH₄CN is basic because cyanide outvotes ammonium by roughly five orders of magnitude.' },
    { kind: 'figure', caption: 'the NH₄CN verdict: the see-saw tips basic — the anion’s base strength (descended from HCN’s feeble Ka 4.9 × 10⁻¹⁰) outvotes the cation’s acid strength (Ka 5.6 × 10⁻¹⁰) by orders of magnitude.', svg: fphysT(640, 380, 'Ka versus Kb see-saw deciding the ammonium cyanide verdict as basic', [
      ptTxt(320, 28, 'the weak-weak court: NH₄CN, both ions contest', 15, fpT.ink, 'middle', '700'),
      ptLine(140, 170, 500, 140, fpT.ink, 2.4),
      ptCircle(320, 158, 10.5, fpT.white, fpT.teal, 2.5),
      ptTxt(320, 162, '?', 11, fpT.tealInk, 'middle', '700'),
      ptTxt(320, 186, 'the pH of the flask — tipped by the heavier side', 12.5, fpT.tealInk, 'middle', '700'),
      ptBox(90, 138, 110, 26, fpT.panel2, fpT.amber),
      ptTxt(145, 155, 'CN⁻ as base', 12, fpT.amber, 'middle', '700'),
      ptBox(450, 108, 110, 26, fpT.panel, fpT.orange),
      ptTxt(505, 125, 'NH₄⁺ as acid', 12, fpT.orange, 'middle', '700'),
      ptTxt(145, 216, 'descended from HCN', 11.5, fpT.ink, 'middle'),
      ptTxt(145, 234, 'Ka(HCN) = 4.9 × 10⁻¹⁰', 12, fpT.ink, 'middle'),
      ptTxt(145, 252, '→ Kb(CN⁻) towers above it', 12, fpT.amber, 'middle', '700'),
      ptTxt(505, 216, 'the cation’s own Ka', 11.5, fpT.ink, 'middle'),
      ptTxt(505, 234, '5.6 × 10⁻¹⁰', 12, fpT.ink, 'middle'),
      ptTxt(505, 252, 'feeble — the lighter side', 12, fpT.orange, 'middle', '700'),
      ptBox(150, 290, 340, 50, fpT.panel, fpT.teal),
      ptTxt(320, 312, 'VERDICT: Kb(anion) >> Ka(cation) — the flask tips BASIC', 13, fpT.tealInk, 'middle', '700'),
      ptTxt(320, 330, 'the anion manufactures OH⁻ faster than the cation manufactures H₃O⁺', 12, fpT.ink),
      ptTxt(320, 364, 'the court compares constants — it never needs the full pH census to name the direction', 12.5, fpT.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 4 prices the court, and the court’s efficiency is the teaching point: the DIRECTION of a weak-weak salt’s pH needs only the comparison, not the full census. The magnitude needs more — the honest weak-weak pH formula combines both constants through a term mixing Ka, Kb and Kw, and its exact pricing belongs to the analytical course’s registers; the direction, however, is fully priced by the see-saw, and the direction is what the examination and the bench both ask first. The census habit generalizes: any salt of two weak parents goes to the court; the court reads the two constants off the lock; the heavier constant wins the direction. Ammonium acetate — the classic borderline case — tips almost exactly neutral because its two constants sit within a whisker of each other (the acetic lock’s Kb 5.75 × 10⁻¹⁰ against the ammonium Ka 5.6 × 10⁻¹⁰), a near-tie the full formula resolves to a whisker-basic flask. The court’s verdicts are honest even at the margins, because they are the constants speaking.' },
    { kind: 'table', caption: 'The named registers of the hydrolysis lesson, priced', head: ['Register', 'Family', 'Constant(s) used', 'Verdict'], rows: [['0.10 M NaCl', 'strong + strong', 'none — both ions are furniture', 'pH 7.000'], ['0.10 M CH₃COONa', 'weak acid + strong base', 'Kh = 5.75 × 10⁻¹⁰ (the lock)', 'pH 8.88 — basic'], ['0.10 M NH₄Cl', 'strong acid + weak base', 'Ka(NH₄⁺) = 5.6 × 10⁻¹⁰', 'pH 5.126 — acidic'], ['0.10 M NH₄CN', 'weak + weak', 'Kb(CN⁻) vs Ka(NH₄⁺)', 'basic — the anion outvotes'], ['ZnCl₂ family', 'weak diacidic base + strong acid', 'the stepwise rule', 'first cation stair dominates — honest sliver']] },
    { kind: 'para', text: 'The salts of polybasic acids extend the census one honest step, and the carbonate family is the named preview. Sodium carbonate is family two, but its anion CO₃²⁻ is the FEEBLE-STAIR end of the polybasic mirror — the strong base stair (the one the polybasic lesson carried rule-bound as Kb1). A carbonate flask’s basicity is therefore STRONGER than an acetate flask’s at the same concentration, because the carbonate’s first-protonation strength descends from the SECOND carbonic stair (the feeble Ka2 side of the lock), and feeble parent means strong anion — the lock runs the verdict again. The full two-stage hydrolysis census (carbonate to bicarbonate, then bicarbonate to carbonic acid, each with its own Kh from its own lock identity) prices the exact number; the chapter’s honest layer carries the direction and the relative strength without fabricating the constants — the same discipline the polybasic lesson banked, wearing salt clothes. The named household consequence: washing soda’s pH outruns baking soda’s, and the difference is the polybasic staircase’s second stair speaking through the lock.' },
    { kind: 'para', text: 'One more symmetry closes the lesson’s theory, and it is the buffer connection stated exactly. The buffer’s Henderson relation and the hydrolysis closed form are the same equation under two stocking policies. Stock BOTH partners at a chosen ratio (the chemist’s policy) and the pH sits where the ratio dictates — the buffer lesson’s dial. Stock ONE partner alone (the salt’s policy, no chemist’s choice) and the ion manufactures enough of its partner to fix its own ratio — the hydrolysis register, where the ratio self-adjusts to √(Kh/c)-scale and the pH lands at 7 + ½(pKa + log c). The two formulas are the one relation with the ratio eliminated or imposed. That is why the chapter ordered the lessons as it did: the buffer taught the relation at the chemist’s dial, the hydrolysis lesson shows the relation running itself. Nothing in the salt flask is new machinery — it is the buffer with the chemist’s hands removed.' },
    { kind: 'callout', tone: 'exam', title: 'The three-beat hydrolysis answer', text: 'The full-mark structure mirrors the polybasic lesson’s three beats. Beat one — the family: name the parents’ strengths and the verdict cell (direction). Beat two — the constant: produce Kh from the lock (basic family) or the cation’s Ka from the lock (acidic family), and run the licensed ladder with the salt’s concentration as c. Beat three — the seat: quote the pH with its route and the licence note. For weak-weak salts, beat two is the see-saw comparison and the direction is the answer. Every hydrolysis mark-scheme line is one of the beats; a pH quoted without its family and constant is a guess wearing a decimal point.' },
    { kind: 'example', title: 'The 0.10 M NH₄Cl walk, priced', steps: ['Family: strong acid (HCl) + weak base (NH₃) — the cation hydrolyzes, the flask goes acidic.', 'Constant: Ka(NH₄⁺) = 5.6 × 10⁻¹⁰ — the lock’s own conversion of Kb(NH₃) 1.8 × 10⁻⁵.', 'Ladder: [H₃O⁺] = √(Ka·c) = √(5.6 × 10⁻¹¹) = 7.48 × 10⁻⁶ M.', 'Licence: the ionized fraction 7.48 × 10⁻⁵ passes the 0.05 line trivially.', 'Seat: pH = −log(7.48 × 10⁻⁶) = 5.126 — the acidic mirror of the acetate register’s 8.88.'] },
    { kind: 'para', text: 'The chapter’s own arc closes here with a symmetry worth naming. The buffer lesson held BOTH partners of a pair and pinned the pH at the stocking’s seat; the hydrolysis lesson holds ONE partner alone — the salt released only one member of each pair into the water — and the pH drifts to the seat that single member dictates: the acetate ion alone settles near its basic register, the ammonium ion alone near its acidic seat. The buffer’s resistance and the salt’s drift are the same equilibria under two stocking policies. And the closed forms are siblings: the buffer’s Henderson relation reads pH = pKa + log(ratio); the hydrolysis closed form reads pH = 7 + ½(pKa + log c) — the second is what the first becomes when the ratio is fixed by hydrolysis instead of by a chemist’s weighing. One lock, one ladder, one spine — the whole ionic register of the chapter, priced twice over.' },
    { kind: 'example', title: 'Reading a register backwards: the ammonium acetate near-tie', steps: ['The salt: ammonium acetate — family four, both ions reactive, the court convenes.', 'The contesting strengths: the acetate’s lock-Kb = 5.75 × 10⁻¹⁰ against the ammonium’s Ka = 5.6 × 10⁻¹⁰.', 'The comparison: the two constants sit within 3% of each other — a genuine near-tie, the closest the named registers come.', 'The verdict: the anion’s edge tips the flask a whisker basic — the direction the constants dictate, not a symmetry assumption.', 'The honesty note: the exact pH needs the full weak-weak formula (the analytical course’s register); the court’s comparison prices the DIRECTION, which is what the examination asks.'] },
    { kind: 'para', text: 'The wider reading of the court extends to the chapter’s neighbours, and it is worth one closing sentence each. To the solubility lesson (already banked): the common-ion suppression there is the same mass-action leverage this lesson’s families exploit — one ion’s presence re-prices another’s equilibrium. To the analytical courses: every indicator transition and every equivalence-point pH is a hydrolysis register in disguise — the salt formed at the stoichiometric point IS a family-two or family-three flask, and its hydrolysis seat decides whether the endpoint sits acidic or basic. And to the biochemistry shelf ahead: phosphate and carbonate salts run the same census in cellular fluid, where the family map holds at body temperature with the constants renegotiated. The court, the map and the lock are portable — the next lesson moves them to the molecular structure question: which acids and bases are strong at all, and why.' },
    { kind: 'para', text: 'A final quantitative habit belongs in the lesson’s toolkit: ordering salts by pH without pricing any of them fully. Given a shelf of family-two salts at the same concentration, the closed form’s structure prices the ordering instantly: pH = 7 + ½(pKa + log c), same c for all, so the ordering follows the pKa census alone — the SALT of the FEEBLEST parent acid sits highest on the strip. Sodium acetate (pKa 4.759) outranks sodium formate (pKa 3.745) by half the pKa gap — 8.88 against 8.37 at 0.10 M, the L1 exercise’s own numbers. The same one-line logic orders family three by the cations’ Ka census: the salt of the feeblest parent BASE reads most acidic. Ordering questions are the examination’s favourite hydrolysis format precisely because they test the STRUCTURE without demanding a single census — and the structure is the closed form, read as a comparison rather than computed as a number. One glance at the pKa census, half the gap, the ordering done.' },
    { kind: 'para', text: 'One more connection earns its place before the court convenes, because it ties the hydrolysis families back to the titration map of the buffer lesson. When a weak acid is titrated past its stoichiometric point, the flask at that exact point is NOT water-plus-nothing: it is the salt solution — family two, priced by this lesson’s closed form. That is why the weak-acid titration’s equivalence-point pH sits ABOVE 7 (the acetate salt’s 8.88-scale seat) while the strong-acid titration’s sits exactly at 7: the equivalence flask’s identity is a hydrolysis register, and the indicator chosen for the titration must match the seat the family predicts. The analytical courses build their indicator-choice rules directly on this lesson’s census — methyl orange for the strong-side seats, phenolphthalein for the weak-acid family’s basic equivalence flasks. The titration map’s steep sweep, the hydrolysis seat at its summit and the indicator’s colour window are one connected story, and this lesson priced the middle of it.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A 0.10 M solution of potassium nitrate (from KOH and HNO₃, both strong) reads —',
        options: ['basic, because nitrate descends from an acid', 'acidic, because potassium descends from a base', 'pH 7.000 — both ions are furniture; neither hydrolyzes', 'decided by comparing Ka and Kb of the two ions'],
        answer: 2,
        explain: 'Both parents are strong, so BOTH ions are their feeble conjugates — neither reacts with water, and the flask holds the neutral seat at pH 7.000. The family map’s first cell prices it before any constant is consulted; options A and B invert the strength logic (a weak PARENT leaves a reactive ion, not a strong one).' },
      { q: 'The hydrolysis constant of the acetate ion (parent Ka = 1.74 × 10⁻⁵) is —',
        options: ['1.74 × 10⁻⁵ — the anion shares its parent’s constant', '5.75 × 10⁻¹⁸ — Kw multiplied by Ka', '1.74 × 10⁻⁹ — the parent constant divided by 10⁴', '5.75 × 10⁻¹⁰ — the lock: Kw/Ka'],
        answer: 3,
        explain: 'The conjugate lock prices the anion’s base strength: Kh = Kb(CH₃COO⁻) = Kw/Ka = 10⁻¹⁴/1.74 × 10⁻⁵ = 5.75 × 10⁻¹⁰. A conjugate pair shares ONE equilibrium, never one constant — the product is pinned at Kw, so the weaker the parent acid, the stronger the hydrolyzing anion.' },
      { q: 'The pH of 0.10 M CH₃COONa, priced by the h-route census, is —',
        options: ['4.74 — the parent acid’s own buffer seat', '7.00 — salts are always neutral', '8.88 — from h = 7.58 × 10⁻⁵, [OH⁻] = 7.58 × 10⁻⁶, pOH 5.12', '11.13 — the strong-base census of 0.10 M hydroxide'],
        answer: 2,
        explain: 'The h-route: h = √(Kh/c) = √(5.75 × 10⁻⁹) = 7.58 × 10⁻⁵, so [OH⁻] = c·h = 7.58 × 10⁻⁶ M, pOH = 5.12, and pH = 14 − 5.12 = 8.88 — the closed form replays it as 8.879. Option A is the buffer seat (needs BOTH partners); D forgets that the hydroxide here comes from hydrolysis, whose Kh is ten thousand times weaker than a strong base’s census.' },
      { q: 'The verdict on 0.10 M NH₄CN, and its reason —',
        options: ['basic — the anion’s base strength (descended from HCN’s feeble Ka 4.9 × 10⁻¹⁰) outvotes the cation’s Ka 5.6 × 10⁻¹⁰', 'neutral — the two ions cancel exactly', 'acidic — ammonium is the stronger species', 'undecidable without measuring the flask'],
        answer: 0,
        explain: 'The weak-weak court compares the contesting strengths: the cyanide’s base strength — descended through the lock from HCN’s feebleness — towers over the ammonium cation’s acid strength, so the anion’s hydroxide production wins and the flask tips basic. The direction is priced by the comparison alone; the measured flask would confirm it.' },
      { q: 'The closed form for the family-two registers, pH = 7 + ½(pKa + log c), replayed for 0.10 M sodium acetate (pKa 4.759) gives —',
        options: ['8.879 — 7 + ½(4.759 − 1), matching the h-route’s 8.88', '9.38 — forgetting to halve the bracket', '7.88 — using log 0.01 by mistake', '6.12 — subtracting the bracket instead of adding'],
        answer: 0,
        explain: 'The inputs: the neutral seat 7, the acetic pKa 4.759, the dilution voice log 0.10 = −1. Half their sum: ½(4.759 − 1) = ½(3.759) = 1.8795, so pH = 8.879 — the h-route’s census (8.88) replays exactly. The closed form is the h-chain compressed, and the two routes agreeing is the replay habit doing its job.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Classify by family and name the verdict before arithmetic: (a) K₂SO₄ from KOH and H₂SO₄ (treat the first ionization as the relevant parent); (b) sodium formate from NaOH and formic acid (Ka 1.8 × 10⁻⁴); (c) methylammonium chloride from a weak base and HCl.',
          solution: ['(a) Strong base + strong acid → family one: both ions furniture, verdict neutral (pH 7).', '(b) Weak acid + strong base → family two: the formate anion hydrolyzes, verdict basic — its Kh = Kw/Ka = 5.56 × 10⁻¹¹ prices a mild displacement.', '(c) Strong acid + weak base → family three: the methylammonium cation hydrolyzes, verdict acidic.', 'The grid decides the direction before any constant is consulted — the constants only size the displacement.'],
          answer: '(a) neutral; (b) basic; (c) acidic — three cells of the four-family map' },
        { q: 'Price the hydroxide census and pH of 0.10 M sodium formate (Kh = 5.56 × 10⁻¹¹ from the lock on Ka 1.8 × 10⁻⁴).',
          solution: ['Degree: h = √(Kh/c) = √(5.56 × 10⁻¹⁰) = 2.36 × 10⁻⁵.', 'Census: [OH⁻] = c·h = 2.36 × 10⁻⁶ M.', 'pOH = −log(2.36 × 10⁻⁶) = 5.63.', 'pH = 14 − 5.63 = 8.37 — mildly basic, closer to neutral than the acetate register because formic acid is the stronger parent.'],
          answer: '[OH⁻] = 2.36 × 10⁻⁶ M; pH 8.37' },
      ] },
      { level: 'L3', questions: [
        { q: 'The dilution ladder of hydrolysis: price [OH⁻] and pH for sodium acetate at 0.10 M, 0.010 M and 0.0010 M (Kh = 5.75 × 10⁻¹⁰), and state how the closed form explains the climb.',
          solution: ['At 0.10 M: h = √(5.75 × 10⁻⁹) = 7.58 × 10⁻⁵, [OH⁻] = 7.58 × 10⁻⁶, pH 8.88.', 'At 0.010 M: [OH⁻] = √(Kh·c) = √(5.75 × 10⁻¹²) = 2.40 × 10⁻⁶, pOH 5.62, pH 8.38.', 'At 0.0010 M: [OH⁻] = √(5.75 × 10⁻¹³) = 7.58 × 10⁻⁷, pOH 6.12, pH 7.88.', 'The closed form prices all three at once: pH = 7 + ½(4.759 + log c) — each ten-fold dilution lifts pH by ½ = 0.5 units toward 7.', 'The reading: hydrolysis, like every weak-electrolyte register, is a dilution law — dilution walks the degree h up and the pH toward the neutral seat, never past it.'],
          figures: [{ caption: 'the closed-form ladder built on the dilution rungs — half a pH unit per ten-fold dilution, the ½ weight of the square root visible in the climb.', svg: fphysT(640, 340, 'Closed form dilution ladder showing pH climbing half unit per tenfold dilution toward seven', [
            ptTxt(320, 28, 'the hydrolysis ladder: half a unit per ten-fold dilution', 15, fpT.ink, 'middle', '700'),
            ptLine(110, 240, 570, 240, fpT.ink, 1.6),
            ptBox(140, 120, 100, 120, fpT.panel, fpT.amber),
            ptTxt(190, 108, 'pH 8.88', 13, fpT.amber, 'middle', '700'),
            ptTxt(190, 262, 'c = 0.10 M', 12, fpT.ink),
            ptBox(300, 150, 100, 90, fpT.panel2, fpT.amber),
            ptTxt(350, 138, 'pH 8.38', 13, fpT.amber, 'middle', '700'),
            ptTxt(350, 262, 'c = 0.010 M', 12, fpT.ink),
            ptBox(460, 180, 100, 60, fpT.panel2, fpT.amber),
            ptTxt(510, 168, 'pH 7.88', 13, fpT.amber, 'middle', '700'),
            ptTxt(510, 262, 'c = 0.0010 M', 12, fpT.ink),
            ptArrow(245, 130, 295, 158, fpT.mid, 1.8),
            ptArrow(405, 160, 455, 188, fpT.mid, 1.8),
            ptTxt(320, 300, 'each ten-fold dilution: +0.5 pH units — the ½ weight of the square-root census', 12.5, fpT.tealInk, 'middle'),
            ptTxt(320, 322, 'the climb approaches 7 and never crosses it — the extreme-dilute law holds for salts too', 12, fpT.ink, 'middle'),
          ]) }],
          answer: 'pH 8.88 → 8.38 → 7.88: half a unit per ten-fold dilution, the closed form’s log c at half weight' },
        { q: 'Run the weak-weak court on three named salts and order them by pH: ammonium acetate (lock-Kb 5.75 × 10⁻¹⁰ vs Ka 5.6 × 10⁻¹⁰), ammonium cyanide (Kb(CN⁻) from HCN 4.9 × 10⁻¹⁰ vs Ka 5.6 × 10⁻¹⁰), and ammonium formate (Kb(HCOO⁻) from Ka 1.8 × 10⁻⁴ vs Ka 5.6 × 10⁻¹⁰).',
          solution: ['Ammonium acetate: Kb 5.75 × 10⁻¹⁰ vs Ka 5.6 × 10⁻¹⁰ — a near-tie, tipped a whisker basic by the anion’s edge.', 'Ammonium formate: Kb(HCOO⁻) = 10⁻¹⁴/1.8 × 10⁻⁴ = 5.56 × 10⁻¹¹ vs Ka 5.6 × 10⁻¹⁰ — the CATION now outvotes by ten-fold: the flask tips acidic.', 'Ammonium cyanide: the cyanide’s base strength towers over 5.6 × 10⁻¹⁰ — strongly tipped basic.', 'The pH order: NH₄CN most basic, then NH₄CH₃COO near-neutral (whisker basic), then NH₄HCOO acidic.', 'The court’s lesson: the same cation pairs with different anions, and the verdict follows the anion’s parent — feeble parent acid, strong hydrolyzing anion, basic flask.'],
          answer: 'NH₄CN (basic) > NH₄CH₃COO (whisker basic) > NH₄HCOO (acidic)' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full two-route monster: price 0.010 M sodium acetate BOTH ways (the h-route census and the closed form), reconcile them, and then find the concentration at which the closed form’s licence expires — where the hydrolysis census falls to water’s own 10⁻⁷ M.',
          solution: ['H-route at 0.010 M: h = √(Kh/c) = √(5.75 × 10⁻⁸) = 2.40 × 10⁻⁴; [OH⁻] = c·h = 2.40 × 10⁻⁶ M.', 'pOH = −log(2.40 × 10⁻⁶) = 5.62; pH = 14 − 5.62 = 8.38.', 'Closed form: pH = 7 + ½(4.759 + log 0.010) = 7 + ½(4.759 − 2) = 7 + 1.3795 = 8.379 — the routes agree to rounding.', 'The licence boundary: the hydrolysis census meets water’s own hydroxide when √(Kh·c) = 10⁻⁷ — that is c = 10⁻¹⁴/Kh = 10⁻¹⁴/5.75 × 10⁻¹⁰ = 1.74 × 10⁻⁵ M.', 'Below that concentration the extreme-dilute quadratic (the pH-families lesson’s register) owns the flask and the closed form drifts; at every honest bench concentration (0.10 M down to ~0.001 M) the licence holds and the two routes price together.'],
          answer: '0.010 M: pH 8.38 by both routes; the licence expires near c = 1.74 × 10⁻⁵ M where the hydrolysis census meets water’s own 10⁻⁷' },
        { q: 'The family census monster: a bench holds four unlabelled 0.10 M salt solutions with these honest pH readings — 7.000, 8.88, 5.126, and a fourth flask tipped basic by its anion. Name the family, the reactive ion, and one consistent salt for each, using this lesson’s named registers.',
          solution: ['pH 7.000: family one — both parents strong; NaCl (or KNO₃) fits; both ions are furniture.', 'pH 8.88: family two — the anion hydrolyzes; 0.10 M CH₃COONa fits (Kh 5.75 × 10⁻¹⁰, h 7.58 × 10⁻⁵, [OH⁻] 7.58 × 10⁻⁶).', 'pH 5.126: family three — the cation hydrolyzes; 0.10 M NH₄Cl fits (Ka 5.6 × 10⁻¹⁰, [H⁺] 7.48 × 10⁻⁶).', 'The fourth flask: family four or two — any anion whose parent acid is feebler than the ammonium cation’s Ka tips basic; NH₄CN fits the named register (Kb(CN⁻) outvotes Ka(NH₄⁺)).', 'The reading habit: family first (direction), constant second (magnitude), seat third (the number) — the map, the lock and the ladder, one salt at a time.'],
          figures: [{ caption: 'the family census construction — the 2×2 grid filled with the named salts and their priced pH registers.', svg: fphysT(640, 380, 'Family census grid filled with named salts and priced pH registers', [
            ptTxt(320, 28, 'the family census, filled and priced', 15, fpT.ink, 'middle', '700'),
            ptBox(50, 70, 260, 120, fpT.panel, fpT.teal),
            ptTxt(180, 98, 'strong cation · strong anion', 12.5, fpT.tealInk, 'middle', '700'),
            ptTxt(180, 128, 'NaCl — pH 7.000', 14, fpT.ink, 'middle', '700'),
            ptTxt(180, 156, 'no reactive ion: pure furniture', 11.5, fpT.ink),
            ptTxt(180, 176, 'the grid’s only constant-free cell', 11.5, fpT.tealInk),
            ptBox(330, 70, 260, 120, fpT.panel2, fpT.amber),
            ptTxt(460, 98, 'strong cation · weak-acid anion', 12.5, fpT.amber, 'middle', '700'),
            ptTxt(460, 128, 'CH₃COONa — pH 8.88', 14, fpT.amber, 'middle', '700'),
            ptTxt(460, 156, 'Kh 5.75 × 10⁻¹⁰ · h 7.58 × 10⁻⁵', 11.5, fpT.ink),
            ptTxt(460, 176, '[OH⁻] = 7.58 × 10⁻⁶ M', 11.5, fpT.ink),
            ptBox(50, 210, 260, 120, fpT.panel2, fpT.orange),
            ptTxt(180, 238, 'weak-base cation · strong anion', 12.5, fpT.orange, 'middle', '700'),
            ptTxt(180, 268, 'NH₄Cl — pH 5.126', 14, fpT.orange, 'middle', '700'),
            ptTxt(180, 296, 'Ka 5.6 × 10⁻¹⁰ · [H⁺] 7.48 × 10⁻⁶', 11.5, fpT.ink),
            ptTxt(180, 316, 'the acidic mirror register', 11.5, fpT.ink),
            ptBox(330, 210, 260, 120, fpT.panel, fpT.red),
            ptTxt(460, 238, 'weak cation · weak anion: the court', 12.5, fpT.red, 'middle', '700'),
            ptTxt(460, 268, 'NH₄CN — basic', 14, fpT.red, 'middle', '700'),
            ptTxt(460, 296, 'Kb(CN⁻) outvotes Ka(NH₄⁺) 5.6 × 10⁻¹⁰', 11.5, fpT.ink),
            ptTxt(460, 316, 'direction by comparison, no census needed', 11.5, fpT.ink),
            ptTxt(320, 362, 'four cells, four named registers — the hydrolysis census complete', 12.5, fpT.tealInk, 'middle'),
          ]) }],
          answer: '7.000 → NaCl (family one); 8.88 → CH₃COONa (family two); 5.126 → NH₄Cl (family three); basic-anion flask → NH₄CN (family four, the court)' },
      ] },
    ] },
  ],
}

export const lessonFphys407: Lesson = {
  id: 'pchem-acid-strength',
  number: '4.7',
  title: 'Strength of Binary Acids and Oxyacids',
  concepts: ['binary acid strength down the group', 'bond strength versus polarity', 'acid strength across the period', 'oxyacid strength and oxygen count', 'the Table 6.6 pKa census', 'the electronegativity-bond-strength competition', 'HClO to HClO₄ ladder'],
  objectives: [
    'State the group rule for binary acids — HF < HCl < HBr < HI — and attribute it to the FALLING bond strength down the group, with polarity outranked.',
    'State the period rule — CH₄ < NH₃ < H₂O < HF — and attribute it to RISING bond polarity across the period, with bond strength outranked.',
    'Read the oxyacid rule — for the same central atom, more oxygen means stronger acid: HClO < HClO₂ < HClO₃ < HClO₄ — and seat HClO on its verified census value (Ka 3.0 × 10⁻⁸, pKa 7.523).',
    'Run the Table 6.6 ordering honestly: HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴) among the same-row family, with the full eight-acid pKa census seated on the strip.',
    'Apply the two-competition anatomy — which force wins where — to predict any binary or oxyacid comparison the register asks for.',
  ],
  prerequisites: ['pchem-salt-hydrolysis', 'pchem-quotient-teller'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Why Is One Acid Stronger Than Another?' },
    { kind: 'para', text: 'The whole chapter has treated the constants as GIVEN — Ka values from a table, priced by ladders and licences. The final lesson asks the question the table never answers: where do the constants come from? Why does hydroiodic acid hand over its proton essentially completely while hydrofluoric acid — the same family, the same charge, one row of the periodic table higher — holds its proton against a constant a billion times smaller? Why does perchloric acid outrank hypochlorous acid when both carry the same central chlorine? The answers are molecular: acid strength is set by how easily the H–A bond surrenders its proton, and that ease is a competition between two forces — the STRENGTH of the bond holding the proton and the POLARITY of the bond tugging it loose. Every acid-strength rule in chemistry is a verdict about which force wins in which comparison, and this lesson runs the two verdicts the register carries: down a group, and across a period, plus the oxyacid rule that the oxygen census decides.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-7-ladder.webp', alt: 'A laboratory fume hood shelf holding a row of clear glass reagent bottles of increasing size with no labels under soft lighting', caption: 'The acid shelf: same family, different strength — the bottles look alike because the verdict lives in the bond, not the glassware.' },
    { kind: 'para', text: 'The photograph makes the honest point that the bench cannot: nothing about a bottle announces the strength of its contents. Four halogen acids, four identical-looking liquids, span a billion-fold range of Ka — and the difference lives entirely in the H–X bond the liquid carries. The instruments that CAN read the difference are the ones this chapter has priced all along: a pH meter on equimolar flasks, a conductivity bridge on the same row of bottles. The chapter’s final lesson closes the loop those instruments opened: the constants they measure are now traced to the bonds that cause them. That trace is chemistry at its most satisfying — the macroscopic ladder of constants resting on the microscopic competition of two forces inside one bond.' },
    { kind: 'para', text: 'One definitional discipline before the rules. “Strength” here means THERMODYNAMIC strength — the size of Ka, the position of the ionization equilibrium — and nothing else. It is not concentration (the preparation’s dial, the very first lesson’s distinction), and it is not corrosiveness or hazard (a separate laboratory register entirely). The hydrogen halides give the cleanest example: HF is the weakest acid of its family by Ka yet the most dangerous to skin, because its damage runs on fluoride’s affinity for tissue, not on its proton delivery. The census habit holds to the end: strength is a constant, quoted with its temperature, seated on the pKa strip — and every rule in this lesson predicts WHERE on the strip an acid lands, from the bond it carries.' },
    { kind: 'callout', tone: 'insight', title: 'Strength is a bond property', text: 'The chapter’s whole ladder of constants — the dilution law, the pH families, the buffers, the hydrolysis — runs on Ka values that this lesson finally prices at their source: the bond. The H–A bond’s strength decides how hard the proton is held; the bond’s polarity decides how hard the solvent pulls. Acid strength is where those two forces balance out, and every trend rule is a statement about which one dominates a given comparison. No new equilibrium machinery appears in this lesson — it is the molecular ground floor under the machinery the chapter already built.' },
    { kind: 'heading', text: 'Down the Group: Bond Strength Wins' },
    { kind: 'para', text: 'The halogen family runs the first rule. Walking down the group — HF, HCl, HBr, HI — the acids grow STRONGER: HF holds its proton with Ka = 3.5 × 10⁻⁴ (the Table 6.6 census, pKa 3.456), while HCl, HBr and HI ionize essentially completely in water — the family crosses into the strong registers somewhere around the chloride. The force that wins this comparison is BOND STRENGTH: the H–F bond is among the strongest single bonds chemistry carries, the H–I bond among the weaker ones, and the trend down the group is the bond’s steady weakening as the halogen grows larger. The physical picture: a bigger halogen holds its bonding electrons in larger, more diffuse orbitals, the H–X overlap thins, and the bond energy falls row by row. A weaker bond surrenders its proton more willingly — the ionization equilibrium shifts right, and Ka climbs.' },
    { kind: 'para', text: 'What makes the group rule interesting is the force that LOSES it. Polarity runs the OPPOSITE way down the group: fluorine is the most electronegative element carried, so the H–F bond is the MOST polarized — the proton carries the largest partial positive charge, and the naive polarity argument would crown HF the strongest acid of the family. The flask says otherwise: the most polarized bond is also the strongest-held, and when the two forces contest, the bond’s grip wins the down-the-group comparison. This is the register the source text’s section 6.11 prices as the electronegativity-bond-strength competition, and the halogens are its cleanest stage: polarity argues for fluorine, bond strength argues for iodine, and the measured constants side with bond strength. The lesson’s first verdict: DOWN a group, bond strength wins — the H–A bond gives way, and the acids strengthen as the bond weakens.' },
    { kind: 'figure', caption: 'the group ladder: HF → HCl → HBr → HI grows stronger down the group as the H–X bond weakens — bond strength wins the down-the-group contest even though polarity runs the other way.', svg: fphysU(640, 380, 'Group ladder of halogen acids growing stronger down the group as bond strength falls', [
      puTxt(320, 28, 'down the group: the bond gives way — HF < HCl < HBr < HI', 15, fpU.ink, 'middle', '700'),
      puLine(100, 300, 570, 300, fpU.ink, 1.6),
      puBox(110, 160, 100, 90, fpU.panel2, fpU.amber),
      puTxt(160, 148, 'HF', 14, fpU.amber, 'middle', '700'),
      puTxt(160, 180, 'Ka 3.5×10⁻⁴', 11.5, fpU.ink),
      puTxt(160, 200, 'pKa 3.456', 11.5, fpU.ink),
      puTxt(160, 322, 'strongest bond', 11.5, fpU.amber),
      puBox(240, 130, 100, 120, fpU.panel, fpU.teal),
      puTxt(290, 148, 'HCl', 14, fpU.tealInk, 'middle', '700'),
      puTxt(290, 180, 'the strong register', 11, fpU.ink),
      puTxt(290, 200, 'begins here', 11, fpU.ink),
      puTxt(290, 322, 'bond thinning', 11.5, fpU.tealInk),
      puBox(370, 100, 100, 150, fpU.panel, fpU.mid),
      puTxt(420, 148, 'HBr', 14, fpU.ink, 'middle', '700'),
      puTxt(420, 180, 'stronger still', 11, fpU.ink),
      puTxt(420, 322, 'overlap fading', 11.5, fpU.tealInk),
      puBox(500, 70, 100, 180, fpU.panel2, fpU.orange),
      puTxt(550, 148, 'HI', 14, fpU.orange, 'middle', '700'),
      puTxt(550, 180, 'essentially full', 11, fpU.ink),
      puTxt(550, 200, 'ionization', 11, fpU.ink),
      puTxt(550, 322, 'weakest bond', 11.5, fpU.orange),
      puArrow(100, 60, 570, 60, fpU.red, 2),
      puTxt(320, 46, 'bond energy falls row by row — bigger halogen, thinner overlap, weaker grip', 12, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'polarity runs the OTHER way (F is most electronegative) — and LOSES this contest', 12.5, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 draws the verdict as the shelf in section order, and its two annotations are the lesson. The rising boxes track the STRENGTH (HI’s essentially complete ionization crowns the family); the falling arrow tracks the BOND ENERGY that causes it. The counter-argument is printed at the foot so the student sees both forces on one picture: polarity favours fluorine, bond strength favours iodine, and the measured Ka census — HF’s 3.5 × 10⁻⁴ against a chloride register beyond complete ionization — settles the contest for bond strength. The physical cause is orbital reach: iodine’s valence shell is huge and diffuse, the H–I overlap is thin, the bond is tired. Fluorine grips its proton with the tightest bond chemistry carries; no amount of partial-charge temptation compensates within this comparison.' },
    { kind: 'heading', text: 'Across the Period: Polarity Wins' },
    { kind: 'para', text: 'Walk the second row instead — CH₄, NH₃, H₂O, HF — and the contest reverses. Bond strength still FALLS across the row if anything (the bonds tighten as the atoms shrink, which would argue for methane’s grip), yet the acids grow steadily STRONGER: methane is no acid at all, ammonia is a feeble one, water is the neutral standard, and hydrofluoric acid carries a real, registered Ka. The force that wins THIS comparison is POLARITY: as the central atom grows more electronegative across the row, the E–H bond’s electrons shift toward it, the proton’s partial positive charge grows, and the solvent’s pull on that proton finds ever more purchase. Methane’s C–H bonds are nearly pure covalency — no polarity to exploit, no acid register. Fluorine’s grip is the strongest bond on the row, but fluorine’s pull on the bonding electrons hands the solvent the handle it needs — and at the row’s end the polarity force carries the verdict.' },
    { kind: 'para', text: 'The two rules together are the two-competition anatomy, and they are worth carrying as one sentence each. DOWN a group, bond strength wins: the bond gives way, acids strengthen. ACROSS a period, polarity wins: the bond polarizes, acids strengthen. The halogen row of Figure 1 and the second-row ladder of Figure 2 are the same contest judged twice with opposite winners, and the reason the winners swap is physical: down a group the orbital-size effect dominates the polarity trend (both forces actually favour strengthening down the group in polarity terms — wait, they do not: polarity weakens down the group too), so the honest statement is that the two forces’ RATES of change differ. Down the group, polarity’s decline is gentle while bond strength’s collapse is steep — bond strength wins. Across the period, bond strength changes gently while polarity’s rise is steep — polarity wins. The rule is not which force is “stronger” in the abstract; it is which force MOVES FASTER across the comparison the register runs.' },
    { kind: 'figure', caption: 'the period ladder: CH₄ → NH₃ → H₂O → HF grows more acidic across the row as the E–H bond polarizes — polarity wins the across-the-period contest, and the polarity chips rise on the picture.', svg: fphysU(640, 380, 'Period ladder from methane to hydrofluoric acid with polarity chips rising across the row', [
      puTxt(320, 28, 'across the period: polarity takes the handle — CH₄ < NH₃ < H₂O < HF', 15, fpU.ink, 'middle', '700'),
      puLine(100, 300, 570, 300, fpU.ink, 1.6),
      puBox(110, 220, 100, 60, fpU.white, fpU.sep),
      puTxt(160, 208, 'CH₄', 14, fpU.ink, 'middle', '700'),
      puTxt(160, 244, 'no acid register', 11, fpU.ink),
      puTxt(160, 322, 'nearly pure covalency', 11.5, fpU.ink),
      puBox(240, 190, 100, 90, fpU.panel, fpU.mid),
      puTxt(290, 178, 'NH₃', 14, fpU.mid, 'middle', '700'),
      puTxt(290, 214, 'feeble acid', 11, fpU.ink),
      puTxt(290, 322, 'slight polarity', 11.5, fpU.mid),
      puBox(370, 160, 100, 120, fpU.panel, fpU.teal),
      puTxt(420, 148, 'H₂O', 14, fpU.tealInk, 'middle', '700'),
      puTxt(420, 184, 'the neutral standard', 11, fpU.ink),
      puTxt(420, 322, 'clear polarity', 11.5, fpU.tealInk),
      puBox(500, 130, 100, 150, fpU.panel2, fpU.orange),
      puTxt(550, 148, 'HF', 14, fpU.orange, 'middle', '700'),
      puTxt(550, 184, 'Ka 3.5×10⁻⁴', 11, fpU.ink),
      puTxt(550, 322, 'strong polarity', 11.5, fpU.orange),
      puArrow(100, 80, 570, 80, fpU.red, 2),
      puTxt(320, 66, 'electronegativity rises left to right — the proton’s partial charge grows with it', 12, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'bond strength changes gently across the row; polarity’s rise is steep — and STEEPNESS wins', 12.5, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'The two verdicts as one comparison', text: 'Examiners price the two rules as a PAIR, because each is only honest against its twin. The question “why is HI stronger than HF?” wants bond strength (down the group). The question “why is HF an acid but CH₄ not?” wants polarity (across the period). Answer the first with polarity or the second with bond strength and the logic inverts — the forces have not swapped, the COMPARISON has. The safe habit: name the axis first (down a group or across a period), then name the force that wins on that axis, then run the trend. The register never asks for both forces at once — it asks which one moves faster on the comparison given.' },
    { kind: 'heading', text: 'The Oxyacid Rule: The Oxygen Census Decides' },
    { kind: 'para', text: 'The second acid family replaces the halogen with a central atom wearing oxygens — and its strength rule reads off the oxygen census. For oxyacids with the SAME central atom, more oxygen means stronger acid: the chlorine family runs HClO < HClO₂ < HClO₃ < HClO₄, each added oxygen stepping the acid up. The verified census seat: hypochlorous acid, the family’s weakest, carries Ka = 3.0 × 10⁻⁸ (pKa 7.523) from the Table 6.6 register — and the perchloric end of the ladder is a strong acid by any register. The mechanism is a pull-through-the-backbone: each additional oxygen on the central atom draws electron density away through the E–O bonds, thinning the electron cover over the O–H bond, raising the proton’s partial charge and easing its departure. The oxygens are not spectators — they are the acid-strength’s wiring, and counting them is counting the pull.' },
    { kind: 'para', text: 'The rule’s reach is wide, and its honest limits deserve their sentence. Same-central comparisons run clean: the chlorine ladder above, the sulphur ladder (sulphurous to sulphuric), the nitrogen ladder (nitrous to nitric). Different-central comparisons mix the oxygen census with the central atom’s own electronegativity and belong to the analytical course’s finer registers — this lesson prices the same-central rule and reads the same-row family comparisons the verified table carries. The Table 6.6 ordering runs: HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴) — three acids of similar constitution ranked by their measured constants, each seat honest, each comparison a verdict the table delivers without extrapolation. The census habit that has governed the chapter closes it here: quote what the register carries, seat it on the strip, and let the structural rules explain — never outrun — the measured seats.' },
    { kind: 'figure', caption: 'the oxyacid O-count ladder: HClO → HClO₂ → HClO₃ → HClO₄ — each oxygen pulls harder through the backbone, and strength climbs rung by rung; the HClO seat carries its verified Ka 3.0 × 10⁻⁸.', svg: fphysU(640, 380, 'Oxyacid ladder from hypochlorous to perchloric acid with strength rising per oxygen rung', [
      puTxt(320, 28, 'the O-count ladder: same central atom, more oxygen, stronger acid', 15, fpU.ink, 'middle', '700'),
      puLine(100, 300, 570, 300, fpU.ink, 1.6),
      puBox(110, 190, 100, 100, fpU.panel2, fpU.amber),
      puTxt(160, 178, 'HClO', 14, fpU.amber, 'middle', '700'),
      puTxt(160, 210, 'Ka 3.0×10⁻⁸', 11.5, fpU.ink),
      puTxt(160, 232, 'pKa 7.523', 11.5, fpU.ink),
      puTxt(160, 322, 'one O — the weak seat', 11.5, fpU.amber),
      puBox(240, 160, 100, 130, fpU.panel, fpU.mid),
      puTxt(290, 148, 'HClO₂', 14, fpU.mid, 'middle', '700'),
      puTxt(290, 210, 'two O', 11.5, fpU.ink),
      puTxt(290, 322, 'pull ×2', 11.5, fpU.mid),
      puBox(370, 130, 100, 160, fpU.panel, fpU.teal),
      puTxt(420, 148, 'HClO₃', 14, fpU.tealInk, 'middle', '700'),
      puTxt(420, 210, 'three O', 11.5, fpU.ink),
      puTxt(420, 322, 'pull ×3', 11.5, fpU.tealInk),
      puBox(500, 100, 100, 190, fpU.panel2, fpU.orange),
      puTxt(550, 148, 'HClO₄', 14, fpU.orange, 'middle', '700'),
      puTxt(550, 210, 'four O — the strong end', 11, fpU.ink),
      puTxt(550, 322, 'pull ×4', 11.5, fpU.orange),
      puArrow(100, 70, 570, 70, fpU.red, 2),
      puTxt(320, 56, 'each added oxygen draws electron density through the backbone — the O–H proton loosens rung by rung', 12, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'the census seats the weak end honestly (Ka 3.0 × 10⁻⁸); the trend carries the rest of the ladder', 12.5, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'One subtlety of the strong end deserves its own paragraph, because it explains a phrase the pH-families lesson used without grounding: why do HCl, HBr and HI get called STRONG — with no Ka quoted — while HF carries a measured constant? The honest answer has two layers. Layer one: their constants are so large that ordinary bench methods cannot price them — the ionization runs essentially to completion in water, and the intact-molecule census the mass-action ratio needs is too small to measure against experimental noise. Layer two, the deeper one: WATER ITSELF LEVELS the comparison — any acid substantially stronger than the hydronium ion simply protonates water quantitatively, and what every strong acid delivers to a water flask is the same species, H₃O⁺, at the same census. The distinct personalities of HCl, HBr and HI vanish in water; they survive only in solvents less willing to accept protons than water is. This levelling effect is why the strip’s strong end has no seats — the solvent has flattened them all to one — and why the strength ladder is only honest below the hydronium line, exactly where the chapter’s constants live.' },
    { kind: 'para', text: 'The structural readings also run in MIRROR, and the mirror ties this lesson back to the hydrolysis lesson’s court. The weaker the acid, the stronger its conjugate base — the lock’s sentence — and the structural forces of this lesson price that mirror: HF’s strong bond holds its proton tight, so the fluoride ion is a relatively strong base (the strongest of the halide bases); HI’s tired bond releases the proton easily, so iodide is feeble. The same mirror prices the oxyacid family: HClO’s feeble acidity leaves its conjugate base (the hypochlorite ion) as a working base — the active species in household bleach — while perchlorate, conjugate of the strong end, is proverbially inert. The reading habit generalizes: every strength comparison in this lesson prices TWO species at once, the acid and its conjugate, and the strip seat of the one is the inverse verdict for the other. The chapter’s conjugate lock was the arithmetic form of this lesson’s bond physics.' },
    { kind: 'heading', text: 'The Strength Census: Eight Acids on One Strip' },
    { kind: 'para', text: 'The chapter’s pKa strip, run to its full verified census, is the lesson’s summary picture. Eight acids from the Table 6.6 register seat themselves: phenol at 9.886, HCN at 9.310, HClO at 7.523, acetic at 4.759, benzoic at 4.187, formic at 3.745, HF at 3.456, and HNO₂ at 3.347. Every structural rule of this lesson lands somewhere on that strip: HClO sits deep in the weak half because its lone oxygen pulls feebly; HNO₂ crowns the measured census because its two oxygens and the nitrogen centre pull hardest; HF sits mid-strip, the strongest BOND of the halogens holding a polarity-pulled proton to a modest constant; the organic pair (benzoic, acetic) sits mid-strip on their carboxyl constitution. The strip is the chapter’s whole argument compressed: one axis, eight verified seats, and the molecular forces of this lesson as the reading rules that say WHY each seat sits where it does.' },
    { kind: 'figure', caption: 'the strength census: the eight verified acids on one log-pKa strip — HNO₂ 3.347 crowns the measured register, phenol 9.886 anchors the weak end, and every seat is a verdict the two-competition anatomy can explain.', svg: fphysU(640, 420, 'Strength census strip seating eight verified acids from strong to weak on a log pKa axis', [
      puTxt(320, 28, 'the strength census: eight seats on one strip', 15, fpU.ink, 'middle', '700'),
      puLine(90, 200, 590, 200, fpU.ink, 2),
      puTxt(320, 178, 'stronger ← → weaker', 12.5, fpU.tealInk, 'middle', '700'),
      puCircle(124, 200, 7, fpU.white, fpU.red, 2.4),
      puTxt(124, 156, 'HNO₂', 12.5, fpU.red, 'middle', '700'),
      puTxt(124, 224, '3.347', 11.5, fpU.ink),
      puCircle(152, 200, 7, fpU.white, fpU.orange, 2.4),
      puTxt(152, 156, 'HF', 12.5, fpU.orange, 'middle', '700'),
      puTxt(152, 224, '3.456', 11.5, fpU.ink),
      puCircle(196, 200, 7, fpU.white, fpU.amber, 2.4),
      puTxt(196, 156, 'HCOOH', 12.5, fpU.amber, 'middle', '700'),
      puTxt(196, 224, '3.745', 11.5, fpU.ink),
      puCircle(262, 200, 7, fpU.white, fpU.amber, 2.4),
      puTxt(262, 156, 'benzoic', 12.5, fpU.amber, 'middle', '700'),
      puTxt(262, 224, '4.187', 11.5, fpU.ink),
      puCircle(316, 200, 7, fpU.white, fpU.mid, 2.4),
      puTxt(316, 156, 'acetic', 12.5, fpU.mid, 'middle', '700'),
      puTxt(316, 224, '4.759', 11.5, fpU.ink),
      puCircle(438, 200, 7, fpU.white, fpU.teal, 2.4),
      puTxt(438, 156, 'HClO', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(438, 224, '7.523', 11.5, fpU.ink),
      puCircle(540, 200, 7, fpU.white, fpU.teal, 2.4),
      puTxt(540, 156, 'HCN', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(540, 224, '9.310', 11.5, fpU.ink),
      puCircle(578, 200, 7, fpU.white, fpU.faint, 2.4),
      puTxt(578, 156, 'phenol', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(578, 224, '9.886', 11.5, fpU.ink),
      puTxt(320, 274, 'the same-row family verdict: HNO₂ (4.5×10⁻⁴) > HF (3.5×10⁻⁴) > HCOOH (1.8×10⁻⁴)', 12.5, fpU.ink, 'middle', '700'),
      puTxt(320, 300, 'HClO’s deep seat is the O-count rule read backwards: one oxygen pulls feebly', 12, fpU.tealInk, 'middle'),
      puTxt(320, 352, 'every seat verified in the Table 6.6 census — the strip is the chapter’s whole argument', 12.5, fpU.ink, 'middle'),
    ]) },
    { kind: 'example', title: 'The pKa ordering walk', steps: ['The census: eight acids, pKa from 3.347 (HNO₂) to 9.886 (phenol) — all verified in the Table 6.6 register.', 'The rule: smaller pKa is stronger — the strip runs right-to-left for strength.', 'Adjacent-pair verdicts: HNO₂ over HF by 0.109 units (a 1.28-fold Ka gap); HF over HCOOH by 0.289; HClO seven units weaker than HF (a 10⁷-fold gap).', 'The structural reading: HNO₂’s two oxygens pull hardest; HClO’s single oxygen pulls feeblest; HF’s bond-grip holds it mid-strip.', 'The habit: seat first from the census, explain second from the structure — never let a rule outrun its verified seat.'] },
    { kind: 'derivation', title: 'Why each added oxygen strengthens the acid — the pull through the backbone', statement: 'The oxyacid rule is an inductive argument: each oxygen on the central atom draws electron density through the E–O bonds, thinning the O–H bond’s electron cover and easing the proton’s departure.', steps: [{ label: 'Read the O–H bond’s charge bookkeeping', explanation: 'In any oxyacid the ionizable proton rides an O–H bond; how easily it departs depends on how much electron density that bond retains — the more the bond holds, the tighter the grip.', formula: '' }, { label: 'Add an oxygen and pull', explanation: 'Each additional oxygen on the central atom is itself electronegative: it draws density through the central atom’s bonds, and the deficit propagates to every O–H bond of the acid — the proton’s partial charge grows and its bond thins.', formula: '' }, { label: 'State the equilibrium consequence', explanation: 'A thinner O–H bond with a more exposed proton shifts the ionization equilibrium right: Ka climbs with each added oxygen — the HClO-to-HClO₄ ladder is the pull counted rung by rung, with the HClO seat verified at Ka 3.0 × 10⁻⁸.', formula: '' }, { label: 'Mark the rule’s reach', explanation: 'The rule is strict for the SAME central atom, where the pull-per-oxygen is comparable; different-central comparisons mix the central atom’s own electronegativity in and belong to the analytical registers. The verified census seats the weak end; the rule carries the ladder’s direction.', formula: '' }], result: 'each oxygen pulls density through the backbone — the O–H proton loosens rung by rung, and Ka climbs the ladder with it' },
    { kind: 'para', text: 'The pull argument also explains the oxyacid rule’s older formal statement, and naming it closes the historical register. Linus Pauling read the same chemistry from formal charges in the 1930s and compressed it into the rule students still meet: the more oxygens beyond the hydroxyls, the stronger the acid — his treatment of the E(OH)ₘ(O)ₙ family showed the strength stepping with n, the count of bare oxygens. The modern layer prices the same physics with the charge bookkeeping the derivation above ran; the conclusion is unchanged across a century of refinement, which is itself the mark of a rule that actually captures the bond physics. The lesson’s honest framing holds either way: the RULE names the direction; the CENSUS seats the numbers this chapter quotes — HClO at its 3.0 × 10⁻⁸ seat, the ladder climbing per rung, the strong end beyond water’s levelling line.' },
    { kind: 'example', title: 'Predicting a seat the census does not carry — honestly', steps: ['The ask: where does HClO₂ sit relative to its family, without a verified Ka of its own?', 'The rule: same central atom, two oxygens — the ladder places it ABOVE HClO (Ka 3.0 × 10⁻⁸) and below HClO₃ and HClO₄.', 'The honest verdict: the strip seat is bracketed — stronger than pKa 7.523, weaker than the strong end — and NO number is invented for it.', 'The fallback: the analytical course’s tables carry the measured Ka; this chapter’s rule prices only the direction and the bracket.', 'The habit, stated once more: rules explain seats, never replace them — a bracketed prediction with its source named beats a fabricated constant every time.'] },
    { kind: 'callout', tone: 'historical', title: 'The strong-acid puzzle that took a century', text: 'The down-the-group rule hid a puzzle that chemistry needed a century to close. In 1909 the Danish chemist Johannes Nicolaus Brønsted and, independently, the Englishman Thomas Martin Lowry gave acidity its modern proton-donor definition, which finally explained WHY water levels the strong acids: every acid stronger than H₃O⁺ simply hands its proton to the solvent, and the flask reads the solvent’s own acid. The levelling insight made the strength ladder measurable at all — acids could only be RANKED in a solvent weaker than themselves — and it turned the halogen ladder from a mystery (all four “looked strong” in water) into a trend readable in glacial acetic acid and other feebler solvents. The chapter’s whole register runs on Brønsted-Lowry ground: every Ka, every hydrolysis, every buffer is the proton hand-off their definition priced.' },
    { kind: 'para', text: 'The same-row family census also deserves its structural reading, because it shows the anatomy working where no single axis runs. Why does HNO₂ (4.5 × 10⁻⁴) edge out HF (3.5 × 10⁻⁴), and why does HCOOH (1.8 × 10⁻⁴) trail both? The honest reading: HNO₂ carries TWO oxygens on its nitrogen — the strongest pull-per-proton constitution of the three — while formic acid’s carboxyl carries its proton on an oxygen whose carbon hosts only one additional oxygen (the carbonyl) and an electron-WEAKENING hydrogen; HF sits on the polarity side of the strip with the strongest bond of the three holding its proton. Three different constitutions, three different force mixes, and the census seats them within half a pKa unit of each other — a reminder that the structural rules explain SEATS, they do not replace them. The examination format follows: given three constants, order them (census); given the structures, explain the order (anatomy); never confuse the layers.' },
    { kind: 'para', text: 'The chapter’s machinery also runs the strip’s seats forward into flasks, and one worked connection closes the loop with the very first lesson. Take HF’s census seat into the dilution law at 0.10 M: the licensed ladder gives α = √(Ka/c) = √(3.5 × 10⁻³) = 0.0592 — past the 0.05 line, licence flagged — and the quadratic corrects to α = 0.0574, [H₃O⁺] = 5.74 × 10⁻³ M, pH = 2.241. Every step of that walk was taught by the chapter’s earlier seats; what THIS lesson adds is the ground floor — the 3.5 × 10⁻⁴ itself now traces to the H–F bond’s stubborn grip fighting fluorine’s maximal pull, the strongest bond on the strip winning its mid-strip seat from polarity’s strongest pull. The chapter’s full arc in one flask: bond to constant, constant to ladder, ladder to licence, licence to honest pH. The student who can run that whole chain owns the ionic register end to end.' },
    { kind: 'heading', text: 'The Competition Anatomy, Applied' },
    { kind: 'para', text: 'The two-competition anatomy earns its keep as a PREDICTION tool, and two worked comparisons show its grammar. Comparison one: H₂S against HCl — same-row central atoms (sulphur, chlorine), so the polarity rule runs; chlorine is more electronegative, the H–Cl bond polarizes harder, and HCl is the stronger acid — the register agrees emphatically. Comparison two: H₂S against H₂Se — down the group within the chalcogens, so the bond-strength rule runs; selenium’s larger orbitals weaken the H–Se bond, and H₂Se is the stronger acid — again the register agrees. The grammar: name the axis, name the winning force, run the trend. Where the axis is ambiguous (diagonal comparisons, mixed constitutions), the honest answer is the census — quote the measured constants and let the structural argument stay qualitative. The anatomy predicts; the register confirms; neither outruns the other.' },
    { kind: 'figure', caption: 'the two-competition anatomy as a decision map: down the group bond strength wins, across the period polarity wins — and where the axis blurs, the verified census speaks.', svg: fphysU(640, 380, 'Decision map for the two force competitions with worked comparisons and census fallback', [
      puTxt(320, 28, 'the two-competition anatomy: name the axis, run the winner', 15, fpU.ink, 'middle', '700'),
      puBox(60, 70, 260, 120, fpU.panel, fpU.teal),
      puTxt(190, 98, 'DOWN the group', 13, fpU.tealInk, 'middle', '700'),
      puTxt(190, 126, 'bond strength wins', 12.5, fpU.ink, 'middle', '700'),
      puTxt(190, 152, 'HF < HCl < HBr < HI', 12.5, fpU.ink, 'middle', '700'),
      puTxt(190, 176, 'worked: H₂S < H₂Se', 12, fpU.ink, 'middle', '700'),
      puBox(330, 70, 260, 120, fpU.panel2, fpU.amber),
      puTxt(460, 98, 'ACROSS the period', 13, fpU.amber, 'middle', '700'),
      puTxt(460, 126, 'polarity wins', 12.5, fpU.ink, 'middle', '700'),
      puTxt(460, 152, 'CH₄ < NH₃ < H₂O < HF', 12.5, fpU.ink, 'middle', '700'),
      puTxt(460, 176, 'worked: H₂S < HCl', 12, fpU.ink, 'middle', '700'),
      puBox(150, 220, 340, 70, fpU.white, fpU.sep),
      puTxt(320, 246, 'the oxyacid rule: same central atom — count the oxygens', 12.5, fpU.ink, 'middle', '700'),
      puTxt(320, 270, 'HClO (Ka 3.0×10⁻⁸) < HClO₂ < HClO₃ < HClO₄', 12.5, fpU.tealInk, 'middle', '700'),
      puTxt(320, 320, 'where the axis blurs, the verified census speaks — rules explain seats, never outrun them', 12.5, fpU.red, 'middle', '700'),
      puTxt(320, 356, 'the chapter’s habit closes: predict from structure, confirm from register, quote both', 12, fpU.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The life-and-industry registers of the census deserve their survey, because the strip’s seats are working species far beyond the bench. Gastric juice runs hydrochloric acid — a strong-acid register, levelled in water, at concentrations that read pH 1.5-2 in the stomach: the body’s strongest working acid, doing protein chemistry the weak-acid family cannot. Household bleach runs the OTHER end: sodium hypochlorite solutions hold the hypochlorite ion — HClO’s conjugate base — as the active oxidizing species, whose existence and mild basicity both descend from HClO’s census seat. Formic acid is the ant’s sting and the leather industry’s tanning register; benzoic acid and its salts are the food-preservative register, effective precisely because its mid-strip seat lets it cross membranes in the protonated form. Eight seats, eight working registers — the census is not an examination abstraction but the shelf chemistry of bodies, households and industry, each seat doing the duty its strength assigns.' },
    { kind: 'para', text: 'Beyond the strip’s weak end lies a regime the lesson can only name honestly, because its constants are the analytical literature’s own: the SUPERACIDS. Mixtures built from fluorinated strong acids and antimony pentafluoride reach acidities orders of magnitude beyond sulphuric — strong enough to protonate hydrocarbons, chemistry that earned George Olah the 1994 Nobel Prize and opened carbocation chemistry to the bench. The register’s honesty note: no superacid carries a Ka seat in this chapter’s verified layer, and the lesson will not invent one — the regime is NAMED, its place on the map is stated (beyond the levelling line, readable only in special solvents), and its numbers stay with the literature that measured them. The naming-without-numbering is the same discipline the polybasic lesson ran on its second stair: an honest register admits what it carries and defers what it does not.' },
    { kind: 'callout', tone: 'exam', title: 'The strength answer’s four-line format', text: 'Full-mark strength answers run a fixed four-line format, worth internalizing now. Line one — the comparison’s axis: “down the group” or “across the period” or “same central atom, count the oxygens.” Line two — the winning force: bond strength, polarity, or the oxygen census. Line three — the trend written out: HF < HCl < HBr < HI, or HClO < HClO₂ < HClO₃ < HClO₄. Line four — the census anchor: the verified seat that grounds the trend (HF 3.5 × 10⁻⁴, HClO 3.0 × 10⁻⁸). Every strength question on every paper this chapter’s format fits; a trend quoted without its axis and anchor is a guess dressed as chemistry.' },
    { kind: 'table', caption: 'The two rules and the oxyacid census, priced on the verified register', head: ['Comparison', 'Winning force', 'The verdict'], rows: [['down the group (HF → HI)', 'bond strength falls — the bond gives way', 'HI essentially fully ionized; HF Ka 3.5 × 10⁻⁴'], ['across the period (CH₄ → HF)', 'polarity rises — the solvent gains the handle', 'HF Ka 3.5 × 10⁻⁴; CH₄ no acid register'], ['same-central oxyacids (HClO → HClO₄)', 'the oxygen census pulls through the backbone', 'HClO Ka 3.0 × 10⁻⁸ (pKa 7.523); the ladder climbs per O'], ['the same-row family (Table 6.6)', 'the measured census decides', 'HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴)']] },
    { kind: 'para', text: 'The chapter’s last synthesis gathers the six lessons into one arc. The dilution law built the ladder; the pH families seated the outputs; the buffers held pairs; the polybasic lesson stacked the stairs; the hydrolysis lesson released single ions into water; and this lesson descended to the bond, where every constant on every strip was minted. The arc’s through-line is the one habit the whole chapter ran: seat first from the verified census, explain second from structure, license every shortcut, replay every register. The strength rules of this lesson are the explanation layer; the constants are the evidence layer; and the reader who can move between them — predicting HF’s seat from its bond, confirming it from the table, then running the dilution law on the flask — owns the chapter entire. The constants were never the point; the READING of constants was, and the reading now runs from bond to flask without a gap.' },
    { kind: 'para', text: 'A closing word on where the seven lessons of this chapter meet, because the meeting point is the chapter’s own definition of mastery. The dilution law priced the weak acid’s census; the pH families seated the outputs; the buffers stocked the pairs; the polybasic lesson stacked the stairs; the hydrolysis lesson released the ions; and this lesson minted the constants from bonds. What binds them is not any single formula but the reading discipline each taught in its own dialect: name the register you are in, quote its verified constants, license your shortcuts, replay your answers. A flask, a strip, a bond and a table are four views of one thing, and the chapter’s exercises have run all four views on the same acids — HF priced from its bond here, from its constant in the pH families, from its licence check in the dilution law, from its salt’s hydrolysis in the lesson before. The student who sees the four views as one sees the whole register — and the examination’s every question, whatever its costume, is asking for one of the four.' },
    { kind: 'para', text: 'The shelf beyond this chapter is already wired: the electrochemistry fold will price the same equilibria at electrodes, the kinetics fold will time them, and the biochemistry shelf will run them at body temperature with renormalized constants. Every one of those registers carries this chapter’s habits forward — the census seat first, the explanation second, the licence always. The ionic register is closed; the reading of it is now the reader’s own.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Down the halogen group, acid strength rises HF < HCl < HBr < HI because —',
        options: ['electronegativity falls, weakening polarity', 'the acids become more concentrated down the group', 'the ions get heavier and ionize faster', 'the H–X bond grows weaker as the halogen grows larger — bond strength wins down the group'],
        answer: 3,
        explain: 'The winning force is BOND STRENGTH: the H–X bond thins as the halogen’s orbitals grow (weakest grip on iodine), so the proton departs most readily from HI. Option A names the LOSING force of this comparison; B confuses strength with concentration; C invents a kinetic criterion — strength is thermodynamic, a Ka size.' },
      { q: 'Across the second period, the acid ladder runs CH₄ < NH₃ < H₂O < HF because —',
        options: ['the bonds grow weaker across the row', 'bond polarity rises with electronegativity — polarity wins across the period', 'the molecules get smaller and hand over protons faster', 'hydrogen bonding assists only the last member'],
        answer: 0,
        explain: 'Across the period the polarity force wins: the E–H bond polarizes harder as the central atom’s electronegativity climbs, giving the solvent more handle on the proton. Methane’s near-pure covalency leaves no handle; fluorine’s pull makes HF a registered acid. The bond-strength force changes gently across the row and loses this contest — the mirror verdict of the down-the-group rule.' },
      { q: 'The oxyacid ladder for the same central atom runs HClO < HClO₂ < HClO₃ < HClO₄. The verified census seat at its weak end is —',
        options: ['Ka(HClO₄) = 3.0 × 10⁻⁸', 'pKa(HClO) = 3.523', 'Ka(HClO) = 3.0 × 10⁻², pKa 1.523', 'Ka(HClO) = 3.0 × 10⁻⁸, pKa 7.523'],
        answer: 3,
        explain: 'The honest reading: Ka(HClO) = 3.0 × 10⁻⁸ converts to pKa = −log(3.0 × 10⁻⁸) = 7.523, the weak-end seat from the Table 6.6 census. Option A seats the constant on the wrong acid; B slips the pKa’s leading digit; C flips the exponent’s sign.' },
      { q: 'The Table 6.6 same-row family ordering reads —',
        options: ['HF > HNO₂ > HCOOH — the halogen leads', 'HNO₂ (4.5 × 10⁻⁴) > HF (3.5 × 10⁻⁴) > HCOOH (1.8 × 10⁻⁴) — the measured census order', 'HCOOH > HF > HNO₂ — the organic acid crowns the row', 'all three tie — same-row acids share one constant'],
        answer: 1,
        explain: 'The honest seat: the measured constants run HNO₂ 4.5 × 10⁻⁴ > HF 3.5 × 10⁻⁴ > HCOOH 1.8 × 10⁻⁴ — the census order, quoted with each constant. The ordering is not predicted by a single rule; it is MEASURED, seated on the strip, and then explained structurally. Option A inverts the top two; C inverts all three.' },
      { q: 'The two-competition anatomy’s honest summary is —',
        options: ['polarity always wins, because electronegativity rules chemistry', 'down the group bond strength wins; across the period polarity wins — the axis decides the winner', 'bond strength always wins, because grip beats pull', 'neither force matters; only concentration sets acid strength'],
        answer: 1,
        explain: 'The two rules are a PAIR with opposite winners, and the comparison’s axis picks the winner: down the group the bond’s grip collapses steeply (bond strength wins); across the period the polarity rises steeply (polarity wins). Options B and C each name one force as universal — both fail on the opposite axis. And strength is thermodynamic: concentration is a separate dial entirely.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Seat the verified census on the strip: convert to pKa and order — HF (3.5 × 10⁻⁴), acetic (1.74 × 10⁻⁵), HCN (4.9 × 10⁻¹⁰).',
          solution: ['HF: pKa = −log(3.5 × 10⁻⁴) = 3.456.', 'Acetic: pKa = −log(1.74 × 10⁻⁵) = 4.759.', 'HCN: pKa = −log(4.9 × 10⁻¹⁰) = 9.310.', 'Order (strongest first): HF 3.456 < acetic 4.759 < HCN 9.310 — the smaller pKa wins each comparison.'],
          answer: 'HF (3.456) > acetic (4.759) > HCN (9.310) on the strength strip' },
        { q: 'Name the winning force for each comparison BEFORE running the trend: (a) HBr vs HF; (b) H₂O vs CH₄; (c) HClO₃ vs HClO.',
          solution: ['(a) Down the group within the halogens — bond strength wins: HBr is the stronger acid.', '(b) Across the period — polarity wins: H₂O carries a real (neutral-standard) register; CH₄ carries none.', '(c) Same-central oxyacids — the oxygen census: HClO₃ (three O) outranks HClO (one O, Ka 3.0 × 10⁻⁸).', 'The grammar: axis first, force second, trend third — the anatomy is only honest when the axis is named.'],
          answer: '(a) bond strength → HBr; (b) polarity → H₂O; (c) O-count → HClO₃' },
      ] },
      { level: 'L3', questions: [
        { q: 'The same-row family census: HNO₂ (4.5 × 10⁻⁴), HF (3.5 × 10⁻⁴), HCOOH (1.8 × 10⁻⁴). Convert all three to pKa, order them, and compute the Ka ratio of the strongest to the weakest.',
          solution: ['pKa(HNO₂) = −log(4.5 × 10⁻⁴) = 3.347.', 'pKa(HF) = −log(3.5 × 10⁻⁴) = 3.456.', 'pKa(HCOOH) = −log(1.8 × 10⁻⁴) = 3.745.', 'Order: HNO₂ (3.347) > HF (3.456) > HCOOH (3.745) — the measured census order, seated within 0.4 pKa units.', 'The ratio: 4.5 × 10⁻⁴ / 1.8 × 10⁻⁴ = 2.5 — the strongest of the row is only two-and-a-half times the weakest, a tight family clustering the narrow pKa band shows.'],
          answer: 'pKa 3.347 / 3.456 / 3.745; HNO₂ > HF > HCOOH; the strength spread is 2.5-fold' },
        { q: 'Two chalcogen comparisons: (a) H₂S vs H₂Se; (b) H₂S vs HCl. Name the axis and the winning force for each, and state the verdict.',
          solution: ['(a) Down the group (S → Se within the chalcogens): bond strength wins — the H–Se bond is weaker (larger orbitals, thinner overlap), so H₂Se is the stronger acid.', '(b) Across the period (S then Cl on the second-and-third-row boundary read as the polarity comparison): polarity wins — chlorine’s greater electronegativity polarizes H–Cl harder, so HCl is the stronger acid by a wide margin.', 'The grammar holds both: same axis named, different winner on each — the two forces never swap their axes.', 'The honest footnote: the exact Ka values for H₂S/H₂Se ride the analytical registers; the DIRECTION is what the anatomy prices.'],
          figures: [{ caption: 'the two-competition anatomy run on the chalcogen pair — one axis, one winner per panel, both verdicts written.', svg: fphysU(640, 340, 'Two competition anatomy run on chalcogen comparisons with verdicts written', [
            puTxt(320, 28, 'the anatomy, run twice: S/Se and S/Cl', 15, fpU.ink, 'middle', '700'),
            puBox(60, 60, 260, 120, fpU.panel, fpU.teal),
            puTxt(190, 88, '(a) DOWN the group: S → Se', 12.5, fpU.tealInk, 'middle', '700'),
            puTxt(190, 116, 'bond strength wins', 12.5, fpU.ink, 'middle', '700'),
            puTxt(190, 144, 'H–Se bond weaker → H₂Se stronger', 12, fpU.ink, 'middle', '700'),
            puTxt(190, 164, 'verdict: H₂S < H₂Se', 12.5, fpU.tealInk, 'middle', '700'),
            puBox(330, 60, 260, 120, fpU.panel2, fpU.amber),
            puTxt(460, 88, '(b) ACROSS: S then Cl', 12.5, fpU.amber, 'middle', '700'),
            puTxt(460, 116, 'polarity wins', 12.5, fpU.ink, 'middle', '700'),
            puTxt(460, 144, 'H–Cl polarizes harder → HCl stronger', 12, fpU.ink, 'middle', '700'),
            puTxt(460, 164, 'verdict: H₂S < HCl', 12.5, fpU.amber, 'middle', '700'),
            puTxt(320, 222, 'same anatomy, two axes, two different winners — the forces never swap their axes', 12.5, fpU.ink, 'middle'),
            puTxt(320, 252, 'directions priced here; exact Ka values ride the analytical registers', 12, fpU.tealInk, 'middle'),
            puTxt(320, 306, 'axis → force → trend: the anatomy’s three-beat grammar, run to its verdicts', 12.5, fpU.ink, 'middle'),
          ]) }],
          answer: '(a) bond strength → H₂Se stronger; (b) polarity → HCl stronger' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full anatomy monster: a student claims “HF must be the strongest acid in chemistry because fluorine is the most electronegative element.” Diagnose the claim with the two-competition anatomy, price what the register actually carries, and state which comparisons the polarity force does and does not win.',
          solution: ['The diagnosis: the claim runs the polarity force on the WRONG axis — fluorine’s electronegativity wins ACROSS the period (CH₄ < NH₃ < H₂O < HF), but DOWN the group bond strength wins, and HF is the WEAKEST of its own halogen family.', 'The register: HF carries Ka 3.5 × 10⁻⁴ (pKa 3.456) — a genuine acid, but the halogen ladder runs HF < HCl < HBr < HI, with HCl and beyond in the strong registers.', 'Where polarity DOES win: the period ladder (the CH₄-to-HF row), where the polarity rise is steep and bond strength moves gently.', 'Where polarity LOSES: the halogen ladder, where bond strength’s collapse outruns polarity’s gentle decline.', 'The synthesis: no force is universal — the axis decides the winner, and the verified census (HF’s own seat, mid-strip) referees every argument the anatomy can construct.'],
          figures: [{ caption: 'the two-competition anatomy for the HF question — which axis the claim ran, and where each force actually wins.', svg: fphysU(640, 360, 'Anatomy diagnosis of the hydrofluoric acid claim showing which axis each force wins', [
            puTxt(320, 28, 'the HF claim, diagnosed', 15, fpU.ink, 'middle', '700'),
            puBox(70, 60, 250, 110, fpU.panel2, fpU.amber),
            puTxt(195, 88, 'the claim ran', 12.5, fpU.amber, 'middle', '700'),
            puTxt(195, 114, '“most electronegative → strongest”', 11.5, fpU.ink, 'middle', '700'),
            puTxt(195, 140, 'that is the ACROSS-axis rule', 11.5, fpU.ink, 'middle', '700'),
            puTxt(195, 158, 'applied to a DOWN-axis family', 11.5, fpU.red, 'middle', '700'),
            puBox(330, 60, 250, 110, fpU.panel, fpU.teal),
            puTxt(455, 88, 'the register answers', 12.5, fpU.tealInk, 'middle', '700'),
            puTxt(455, 114, 'HF < HCl < HBr < HI', 12.5, fpU.ink, 'middle', '700'),
            puTxt(455, 140, 'Ka(HF) = 3.5×10⁻⁴, pKa 3.456', 11.5, fpU.ink, 'middle', '700'),
            puTxt(455, 158, 'bond strength wins down the group', 11.5, fpU.tealInk, 'middle', '700'),
            puTxt(320, 210, 'where polarity DOES win: CH₄ < NH₃ < H₂O < HF (the period ladder)', 12.5, fpU.ink, 'middle'),
            puTxt(320, 240, 'where bond strength wins: HF < HCl < HBr < HI (the group ladder)', 12.5, fpU.ink, 'middle'),
            puTxt(320, 300, 'the axis decides the winner — the census referees every claim', 12.5, fpU.red, 'middle', '700'),
            puTxt(320, 336, 'predict from structure, confirm from register, quote both — the chapter’s last habit', 12, fpU.tealInk, 'middle'),
          ]) }],
          answer: 'the claim crossed the axes; polarity wins across the period, bond strength wins down the group, and the register seats HF at Ka 3.5 × 10⁻⁴ — the weakest of its own family' },
        { q: 'The census monster: build the full eight-seat strip from the verified constants (phenol 1.3 × 10⁻¹⁰, HCN 4.9 × 10⁻¹⁰, HClO 3.0 × 10⁻⁸, acetic 1.74 × 10⁻⁵, benzoic 6.5 × 10⁻⁵, HCOOH 1.8 × 10⁻⁴, HF 3.5 × 10⁻⁴, HNO₂ 4.5 × 10⁻⁴), convert each to pKa, and assign each seat its structural reading (O-count, bond grip, or organic constitution).',
          solution: ['pKa(phenol) = −log(1.3 × 10⁻¹⁰) = 9.886 — the weak end: an aromatic O–H with minimal pull.', 'pKa(HCN) = 9.310 — the C–H acidity of a nitrile constitution, feeble pull.', 'pKa(HClO) = 7.523 — the O-count rule: ONE oxygen pulls feebly through the chlorine.', 'pKa(acetic) = 4.759 and pKa(benzoic) = 4.187 — the carboxyl constitution: two oxygens on the acid carbon, benzoic’s ring pulling slightly harder.', 'pKa(HCOOH) = 3.745 — the same constitution with a stronger pull (no electron-donating methyl).', 'pKa(HF) = 3.456 — the strongest bond on the strip holding a polarity-pulled proton to a mid-strip seat.', 'pKa(HNO₂) = 3.347 — the census crown: two oxygens on nitrogen pulling hardest of the measured register.', 'The reading: each seat explained by its constitution, each explanation subordinate to its measured constant — the chapter’s whole method on one strip.'],
          answer: '9.886 / 9.310 / 7.523 / 4.759 / 4.187 / 3.745 / 3.456 / 3.347 — eight seats, eight structural readings, one verified census' },
      ] },
    ] },
  ],
}



export const chapter4: Chapter = {
  number: 4,
  slug: 'ionic-equilibria',
  title: 'Ionic Equilibria',
  summary:
    'The acid-base register deepened — the Ostwald dilution law for weak electrolytes; pH computed across the families; buffers solved with the Henderson craft; solubility product with common-ion arithmetic; and salt hydrolysis with the titration-curve preview.',
  status: 'complete',
  lessons: [lessonFphys401, lessonFphys402, lessonFphys403, lessonFphys404, lessonFphys405, lessonFphys406, lessonFphys407],
}
