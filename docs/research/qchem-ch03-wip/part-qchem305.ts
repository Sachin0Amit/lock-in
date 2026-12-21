import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat N — lesson 3.5 'Delocalization and conjugation'
 * Quantum Chemistry ch.3 'The Schrodinger Craft and the Model Systems'
 * (EXAM-GAP LANE RUN 40, rotation slot 10). The CYCLIC census: the
 * particle on a ring, benzene's 6-electron closed shell, cyclobutadiene's
 * open-shell honesty, and the [10]/[14]annulene length census. Lesson 3.2
 * priced the LINEAR polyenes; this lesson closes the ring register and
 * never re-runs butadiene's arithmetic.
 *
 * Every number below is pinned in pin_check_qchem3.py (SEAT 5 block,
 * 266/266 GREEN) and recomputed by v-qchem305.ts. Ground registers:
 * GATE CY 2026 syllabus ('Rotational motion: Angular momentum operators'),
 * CSIR-NET chemical sciences (cyclic-census register), NIST CODATA-2018
 * constants, Atkins & McQuarrie as discipline maps — never reproduced.
 * STUDY-NEVER-REPRODUCE: every figure, example, quiz item and exercise
 * below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat N palette + font (the vivid census — 13 library-wide hexes)     */
/* ------------------------------------------------------------------ */
const cN = {
  ink: '#166534',      // deep green — titles, axes
  mid: '#16a34a',      // green — secondary strokes
  teal: '#0d9488',     // teal — ring circles, primary curves
  tealInk: '#0f766e',  // deep teal — labels
  amber: '#d97706',    // amber — electrons, highlights
  orange: '#ea580c',   // orange — hot annotations
  red: '#dc2626',      // red — warnings, open-shell marks
  panel: '#fef3c7',    // pale amber fill
  panel2: '#ffedd5',   // pale orange fill
  gold: '#fcd34d',     // gold — filled rungs
  mint: '#5eead4',     // mint — rings, waves
  white: '#ffffff',
}

const fN = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rN = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat N SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const qchemNTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cN.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rN(x)}" y="${rN(y)}" font-family="${fN}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemNLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cN.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rN(x1)}" y1="${rN(y1)}" x2="${rN(x2)}" y2="${rN(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemNDot = (x: number, y: number, color = cN.ink, r = 3.5): string =>
  `<circle cx="${rN(x)}" cy="${rN(y)}" r="${r}" fill="${color}"/>`

const qchemNRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rN(x)}" y="${rN(y)}" width="${rN(w)}" height="${rN(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemNArrow = (x1: number, y1: number, x2: number, y2: number, color = cN.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemNLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rN(x2)},${rN(y2)} ${rN(bx + px * 4.5)},${rN(by + py * 4.5)} ${rN(bx - px * 4.5)},${rN(by - py * 4.5)}" fill="${color}"/>`
}

const qchemNSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned ring constants for seat N's figure arithmetic
 * (mirrors pin_check_qchem3.py SEAT 5) */
const rBzN = 1.40            // A, benzene hexagon radius = C-C length
const EringBzN = 1.9448      // eV, the pinned ring quantum (display register)
const dEBzN = 5.8316         // eV, the pinned benzene HOMO-LUMO gap
const lamBzN = 212.5         // nm, the pinned benzene ring-model wavelength
const lam10N = 323.0         // nm, [10]annulene model prediction
const lam14N = 452.3         // nm, [14]annulene model prediction

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the ring and the m-ladder, with the +m/-m degeneracy drawn */
const qchemNFig1 = (): string => {
  const p: string[] = []
  /* left: the ring itself */
  p.push(`<circle cx="150" cy="210" r="86" fill="none" stroke="${cN.teal}" stroke-width="3.4"/>`)
  p.push(`<circle cx="150" cy="210" r="86" fill="none" stroke="${cN.mint}" stroke-width="1.2" stroke-dasharray="5 6"/>`)
  /* radius spoke + label */
  p.push(qchemNLine(150, 210, 226, 168, cN.tealInk, 1.6, '4 4'))
  p.push(qchemNDot(150, 210, cN.tealInk, 3))
  p.push(qchemNTxt(196, 180, 'r = 1.40 Å', 11.5, cN.tealInk, 'start'))
  p.push(qchemNTxt(150, 214, 'I = mₑr²', 11.5, cN.tealInk))
  /* the delocalized electron: uniform bright ring = constant |psi|^2 */
  p.push(qchemNDot(150, 124, cN.amber, 6))
  p.push(`<path d="M 150 124 A 86 86 0 0 1 222 152" fill="none" stroke="${cN.amber}" stroke-width="2.2"/>`)
  p.push(`<polygon points="222,152 214,146 211,158" fill="${cN.amber}"/>`)
  p.push(qchemNTxt(150, 108, 'ψ(θ) = exp(imθ): one bright, uniform belt —', 11.5, cN.amber))
  p.push(qchemNTxt(150, 124, 'delocalization in its purest dress', 11.5, cN.amber))
  p.push(qchemNTxt(150, 322, 'the only law: ψ(θ + 2π) = ψ(θ)', 12, cN.tealInk, 'middle', '700'))
  p.push(qchemNTxt(150, 340, 'no walls — periodicity quantizes', 11.5, cN.mid))
  /* right: the m-ladder */
  const rx = 468, rungW = 118
  const rung = (y: number, label: string, cap: string, hot: boolean, doublet: boolean): void => {
    if (doublet) {
      p.push(qchemNLine(rx - rungW / 2, y, rx + rungW / 2, y, cN.teal, 3))
      p.push(qchemNLine(rx - rungW / 2, y - 4, rx + rungW / 2, y - 4, cN.amber, 3))
    } else {
      p.push(qchemNLine(rx - rungW / 2, y, rx + rungW / 2, y, cN.teal, 3.4))
    }
    p.push(qchemNTxt(rx - rungW / 2 - 10, y + 4, label, 12, cN.ink, 'end', '700'))
    p.push(qchemNTxt(rx + rungW / 2 + 10, y + 4, cap, 11.5, hot ? cN.orange : cN.tealInk, 'start', '700'))
  }
  rung(318, 'm = 0', 'holds 2 e⁻ — non-degenerate', true, false)
  rung(258, 'm = ±1', 'holds 4 e⁻ — doubly degenerate', false, true)
  rung(198, 'm = ±2', 'holds 4 e⁻ — doubly degenerate', false, true)
  rung(138, 'm = ±3', 'holds 4 e⁻ — doubly degenerate', false, true)
  /* the m^2 spacing on the ladder */
  p.push(qchemNArrow(560, 318, 560, 262, cN.mid, 1.8))
  p.push(qchemNTxt(572, 296, '1×', 10.5, cN.mid, 'start'))
  p.push(qchemNArrow(560, 198, 560, 146, cN.mid, 1.8))
  p.push(qchemNTxt(572, 176, '3×', 10.5, cN.mid, 'start'))
  p.push(qchemNTxt(rx, 70, 'E(m) = m²ħ²/2I — the ladder measured in E_ring = ħ²/2I', 13, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(452, 100, 'two circulation senses, one energy:', 11, cN.amber, 'end'))
  p.push(qchemNTxt(452, 116, '+m and −m share every rung', 11, cN.amber, 'end'))
  p.push(qchemNTxt(320, 382, 'the ring ladder: rungs at m², capacity 2 + 4m — the census chemistry reads', 11.5, cN.tealInk))
  return qchemNSvg(640, 400, 'The particle on a ring beside its energy ladder with the plus-minus m degeneracy drawn as paired rungs', p.join(''))
}

/* Fig 2 — benzene's 6-electron census: the closed shell and the gap */
const qchemNFig2 = (): string => {
  const p: string[] = []
  /* left: the benzene hexagon */
  const cx = 132, cy = 218, R = 84
  const hex: string[] = []
  for (let k = 0; k < 6; k++) {
    const ang = (Math.PI / 3) * k - Math.PI / 2
    hex.push(`${rN(cx + R * Math.cos(ang))},${rN(cy + R * Math.sin(ang))}`)
  }
  p.push(`<polygon points="${hex.join(' ')}" fill="${cN.panel}" stroke="${cN.teal}" stroke-width="3"/>`)
  for (let k = 0; k < 6; k++) {
    const ang = (Math.PI / 3) * k - Math.PI / 2
    p.push(qchemNDot(cx + R * Math.cos(ang), cy + R * Math.sin(ang), cN.amber, 5))
  }
  p.push(qchemNLine(cx, cy, cx + R * Math.cos(-Math.PI / 6), cy + R * Math.sin(-Math.PI / 6), cN.tealInk, 1.4, '4 4'))
  p.push(qchemNTxt(cx + 52, cy + 44, 'r = 1.40 Å', 11, cN.tealInk, 'start'))
  p.push(qchemNTxt(cx, cy + 4, 'benzene', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(cx, cy + 20, '6 π e⁻', 11.5, cN.orange, 'middle', '700'))
  p.push(qchemNTxt(cx, 336, 'hexagon radius = C–C length = 1.40 Å', 11, cN.tealInk))
  p.push(qchemNTxt(cx, 354, 'I = 1.7854 × 10⁻⁵⁰ kg m²', 11.5, cN.ink, 'middle', '700'))
  /* right: the census diagram */
  const bx = 420, bw = 150
  const level = (y: number, label: string, filled: number, tag: string, tagColor: string, dash = false): void => {
    /* two boxes for a degenerate pair; one for m = 0 */
    if (label === 'm = 0') {
      p.push(qchemNRect(bx + 42, y, 66, 34, filled >= 1 ? cN.gold : cN.white, dash ? cN.mid : cN.tealInk, 1.8))
      if (filled >= 1) { p.push(qchemNTxt(bx + 58, y + 23, '↑↓', 13, cN.ink)) }
      p.push(qchemNTxt(bx - 12, y + 23, label, 12, cN.ink, 'end', '700'))
    } else {
      p.push(qchemNRect(bx, y, 66, 34, filled >= 1 ? cN.gold : cN.white, dash ? cN.mid : cN.tealInk, 1.8))
      p.push(qchemNRect(bx + 84, y, 66, 34, filled >= 2 ? cN.gold : cN.white, dash ? cN.mid : cN.tealInk, 1.8))
      if (filled >= 1) p.push(qchemNTxt(bx + 16, y + 23, '↑↓', 13, cN.ink))
      if (filled >= 2) p.push(qchemNTxt(bx + 100, y + 23, '↑↓', 13, cN.ink))
      p.push(qchemNTxt(bx - 12, y + 23, label, 12, cN.ink, 'end', '700'))
    }
    if (tag) p.push(qchemNTxt(bx + 168, y + 23, tag, 11.5, tagColor, 'start', '700'))
  }
  level(96, 'm = ±2', 0, 'LUMO — empty', cN.orange, true)
  level(196, 'm = ±1', 2, 'HOMO — full: 4 e⁻', cN.tealInk)
  level(296, 'm = 0', 1, '2 e⁻', cN.tealInk)
  /* the gap arrow */
  p.push(qchemNArrow(388, 232, 388, 136, cN.amber, 2.6))
  p.push(qchemNTxt(378, 188, 'dE', 12, cN.amber, 'end', '700'))
  p.push(qchemNTxt(bx + 84, 60, "benzene's closed shell", 13, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(bx + 84, 82, 'dE = 3E_ring = 5.8316 eV → 212.5 nm', 12, cN.amber, 'middle', '700'))
  p.push(qchemNTxt(bx + 84, 366, 'every occupied rung full — the 4n+2 census', 11.5, cN.tealInk))
  p.push(qchemNTxt(bx + 84, 388, 'observed: strong 203.5, weak 254 — the model lands between', 11.5, cN.mid))
  return qchemNSvg(640, 406, 'Benzene hexagon with radius 1.40 angstrom beside its six-electron fill map showing the closed shell and the 5.8316 electron-volt gap', p.join(''))
}

/* Fig 3 — cyclobutadiene's open-shell census and the distortion escape */
const qchemNFig3 = (): string => {
  const p: string[] = []
  /* left: the square ring */
  const cx = 116, cy = 212, R = 66
  const sq: string[] = []
  for (let k = 0; k < 4; k++) {
    const ang = (Math.PI / 2) * k + Math.PI / 4
    sq.push(`${rN(cx + R * Math.cos(ang))},${rN(cy + R * Math.sin(ang))}`)
  }
  p.push(`<polygon points="${sq.join(' ')}" fill="${cN.panel2}" stroke="${cN.red}" stroke-width="3"/>`)
  for (let k = 0; k < 4; k++) {
    const ang = (Math.PI / 2) * k + Math.PI / 4
    p.push(qchemNDot(cx + R * Math.cos(ang), cy + R * Math.sin(ang), cN.orange, 5))
  }
  p.push(qchemNTxt(cx, cy + 4, 'C₄H₄', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(cx, cy + 20, '4 π e⁻', 11.5, cN.red, 'middle', '700'))
  p.push(qchemNTxt(cx, 330, 'cyclobutadiene: N = 4 = 4n', 11.5, cN.tealInk))
  p.push(qchemNTxt(cx, 348, 'the square forces a degenerate ±1 pair', 11, cN.mid))
  /* middle: the census diagram */
  const bx = 330
  const box = (x: number, y: number, w: number, fill: string, stroke: string, glyph: string): void => {
    p.push(qchemNRect(x, y, w, 34, fill, stroke, 2))
    if (glyph) p.push(qchemNTxt(x + 16, y + 23, glyph, 13, cN.ink))
  }
  /* LUMO ±2: empty */
  box(bx, 118, 66, cN.white, cN.mid, '')
  box(bx + 84, 118, 66, cN.white, cN.mid, '')
  p.push(qchemNTxt(bx - 12, 141, 'm = ±2', 12, cN.ink, 'end', '700'))
  p.push(qchemNTxt(bx + 168, 141, 'empty', 11.5, cN.mid, 'start'))
  /* HOMO ±1: half-filled, red */
  box(bx, 216, 66, cN.panel, cN.red, '↑')
  box(bx + 84, 216, 66, cN.panel, cN.red, '↑')
  p.push(qchemNTxt(bx - 12, 239, 'm = ±1', 12, cN.ink, 'end', '700'))
  p.push(qchemNTxt(bx + 168, 239, 'half-filled: 2 unpaired', 11.5, cN.red, 'start', '700'))
  /* m = 0: full */
  box(bx + 42, 312, 66, cN.gold, cN.tealInk, '↑↓')
  p.push(qchemNTxt(bx - 12, 335, 'm = 0', 12, cN.ink, 'end', '700'))
  p.push(qchemNTxt(bx + 168, 335, '2 e⁻', 11.5, cN.tealInk, 'start'))
  p.push(qchemNTxt(bx + 75, 84, 'the open shell', 13, cN.red, 'middle', '700'))
  p.push(qchemNTxt(bx + 75, 384, '4 = 2 (m = 0) + 2 (half of ±1): Hund fills singly', 11.5, cN.tealInk))
  /* right: the distortion escape */
  p.push(qchemNRect(548, 118, 56, 56, cN.white, cN.red, 2))
  p.push(qchemNTxt(576, 150, 'square', 10, cN.red))
  p.push(qchemNArrow(576, 186, 576, 228, cN.amber, 2.2))
  p.push(qchemNRect(548, 236, 74, 40, cN.white, cN.teal, 2))
  p.push(qchemNTxt(576, 260, 'rectangle', 10, cN.tealInk))
  p.push(qchemNTxt(576, 300, 'the split ±1 pair', 10.5, cN.amber))
  p.push(qchemNTxt(576, 316, 're-pairs the 2 e⁻', 10.5, cN.tealInk))
  p.push(qchemNTxt(576, 348, 'the model\u2019s honesty:', 11, cN.orange, 'middle', '700'))
  p.push(qchemNTxt(576, 364, 'it predicts the instability', 11, cN.orange, 'middle', '700'))
  p.push(qchemNTxt(576, 380, 'and the way out', 11, cN.orange, 'middle', '700'))
  return qchemNSvg(640, 406, 'Cyclobutadiene square ring with its four-electron open-shell census showing the half-filled degenerate pair and the rectangular distortion that splits it', p.join(''))
}

/* Fig 4 — the annulene lambda bars: 212.5 / 323.0 / 452.3 nm */
const qchemNFig4 = (): string => {
  const p: string[] = []
  const L = 90, R = 596, B = 286
  const xOf = (nm: number): number => L + ((nm - 150) / (500 - 150)) * (R - L)
  /* the visible-region shading from 380 nm up */
  p.push(qchemNRect(xOf(380), B - 132, xOf(500) - xOf(380), 132, cN.panel, cN.panel, 0.5))
  p.push(qchemNTxt((xOf(380) + R) / 2, B - 118, 'visible', 11, cN.amber, 'middle', '700'))
  /* axis */
  p.push(qchemNLine(L, B, R + 6, B, cN.ink, 1.6))
  for (const nm of [200, 250, 300, 350, 400, 450, 500]) {
    p.push(qchemNLine(xOf(nm), B, xOf(nm), B + 5, cN.mid, 1.2))
    p.push(qchemNTxt(xOf(nm), B + 20, String(nm), 10.5, cN.mid))
  }
  p.push(qchemNTxt((L + R) / 2, B + 44, 'wavelength (nm)', 11.5, cN.tealInk))
  /* the three bars */
  const bar = (nm: number, label: string, sub: string, color: string, fill: string): void => {
    const x = xOf(nm)
    p.push(qchemNRect(x - 25, B - 128, 50, 128, fill, color, 2.2))
    p.push(qchemNTxt(x, B - 142, `${label} nm`, 12, color, 'middle', '700'))
    p.push(qchemNTxt(x, B + 38, sub, 11, cN.ink, 'middle', '700'))
  }
  bar(lamBzN, '212.5', 'benzene · 6e · m = 1', cN.teal, cN.mint)
  bar(lam10N, '323.0', '[10] · 10e · m = 2', cN.amber, cN.gold)
  bar(lam14N, '452.3', '[14] · 14e · m = 3', cN.orange, cN.panel2)
  /* the redder arrow */
  p.push(qchemNArrow(xOf(240), 70, xOf(470), 70, cN.red, 2.2))
  p.push(qchemNTxt((xOf(240) + xOf(470)) / 2, 58, 'redder as the ring grows: dE = (2m+1)E_ring(N), E_ring ∝ 1/r², r ∝ N', 12, cN.red, 'middle', '700'))
  p.push(qchemNTxt((L + R) / 2, 386, 'model predictions, honestly labeled — real annulenes bond-alternate and bend', 11.5, cN.tealInk))
  return qchemNSvg(640, 400, 'Bar strip of the three pinned ring wavelengths 212.5, 323.0 and 452.3 nanometres marching redward as the annulene grows', p.join(''))
}

/* Sol fig A — benzene's HOMO-LUMO arrow strip (for the gap-pricing exercise) */
const qchemNSolA = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, 'benzene: HOMO ±1 → LUMO ±2', 13, cN.ink, 'middle', '700'))
  /* LUMO row */
  p.push(qchemNRect(120, 52, 78, 36, cN.white, cN.mid, 1.8))
  p.push(qchemNRect(216, 52, 78, 36, cN.white, cN.mid, 1.8))
  p.push(qchemNTxt(159, 44, 'm = +2', 11, cN.mid))
  p.push(qchemNTxt(255, 44, 'm = −2', 11, cN.mid))
  p.push(qchemNTxt(408, 76, 'LUMO: ±2 — empty', 12, cN.orange, 'start', '700'))
  /* the gap arrow */
  p.push(qchemNArrow(320, 128, 320, 86, cN.amber, 2.6))
  p.push(qchemNArrow(320, 138, 320, 180, cN.amber, 2.6))
  p.push(qchemNTxt(348, 116, 'dE = 3E_ring = 5.8316 eV', 12.5, cN.amber, 'start', '700'))
  p.push(qchemNTxt(348, 134, 'λ = 1239.842/5.8316 ≈ 212.5 nm', 12, cN.amber, 'start'))
  /* HOMO row */
  p.push(qchemNRect(120, 186, 78, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNRect(216, 186, 78, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNTxt(159, 209, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(255, 209, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(159, 238, 'm = +1', 11, cN.tealInk))
  p.push(qchemNTxt(255, 238, 'm = −1', 11, cN.tealInk))
  p.push(qchemNTxt(408, 210, 'HOMO: ±1 — full (4 e⁻)', 12, cN.tealInk, 'start', '700'))
  return qchemNSvg(640, 258, 'Benzene HOMO minus LUMO arrow strip with the 5.8316 electron-volt gap arrow and the 212.5 nanometre wavelength', p.join(''))
}

/* Sol fig B — the r-proportional-to-N geometry (for the [10] exercise) */
const qchemNSolB = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, 'r = N × 1.40 Å / (2π) — the same segment, longer circle', 13, cN.ink, 'middle', '700'))
  /* [10] ring: r = 2.228 A -> 62 px; 10 ticks */
  const c1x = 170, c1y = 148, r1 = 62
  p.push(`<circle cx="${c1x}" cy="${c1y}" r="${r1}" fill="none" stroke="${cN.amber}" stroke-width="3"/>`)
  for (let k = 0; k < 10; k++) {
    const ang = (2 * Math.PI * k) / 10 - Math.PI / 2
    p.push(qchemNDot(c1x + r1 * Math.cos(ang), c1y + r1 * Math.sin(ang), cN.orange, 4))
  }
  p.push(qchemNTxt(c1x, c1y + 4, 'N = 10', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(c1x, c1y + 88, 'r = 14.0/6.2832 = 2.228 Å', 12, cN.amber, 'middle', '700'))
  /* [14] ring: r = 3.119 A -> 87 px; 14 ticks */
  const c2x = 462, c2y = 148, r2 = 87
  p.push(`<circle cx="${c2x}" cy="${c2y}" r="${r2}" fill="none" stroke="${cN.teal}" stroke-width="3"/>`)
  for (let k = 0; k < 14; k++) {
    const ang = (2 * Math.PI * k) / 14 - Math.PI / 2
    p.push(qchemNDot(c2x + r2 * Math.cos(ang), c2y + r2 * Math.sin(ang), cN.tealInk, 4))
  }
  p.push(qchemNTxt(c2x, c2y + 4, 'N = 14', 12.5, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(c2x, c2y + 112, 'r = 19.6/6.2832 = 3.119 Å', 12, cN.teal, 'middle', '700'))
  p.push(qchemNTxt(320, 264, 'ten and fourteen 1.40 Å segments unwound onto circles: I = mₑr², so E_ring falls as 1/r²', 11.5, cN.tealInk))
  return qchemNSvg(640, 284, 'Two ring sketches with ten and fourteen segment ticks and radii 2.228 and 3.119 angstroms', p.join(''))
}

/* Sol fig C — the [10]annulene census strip (for the state-counting exercise) */
const qchemNSolC = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, '[10]annulene: 10 e⁻ = 2 + 4 + 4 — closed shell', 13, cN.ink, 'middle', '700'))
  /* m = 0 */
  p.push(qchemNRect(96, 92, 66, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNTxt(129, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(129, 146, 'm = 0 · 2e', 11, cN.tealInk))
  /* ±1 pair */
  p.push(qchemNRect(216, 92, 66, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNRect(300, 92, 66, 36, cN.gold, cN.tealInk, 1.8))
  p.push(qchemNTxt(249, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(333, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(291, 146, 'm = ±1 · 4e', 11, cN.tealInk))
  /* ±2 pair (HOMO) */
  p.push(qchemNRect(386, 92, 66, 36, cN.gold, cN.amber, 2.2))
  p.push(qchemNRect(470, 92, 66, 36, cN.gold, cN.amber, 2.2))
  p.push(qchemNTxt(419, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(503, 115, '↑↓', 13, cN.ink))
  p.push(qchemNTxt(461, 146, 'm = ±2 · 4e — HOMO', 11, cN.amber, 'middle', '700'))
  /* LUMO note */
  p.push(qchemNRect(386, 34, 66, 30, cN.white, cN.mid, 1.6))
  p.push(qchemNRect(470, 34, 66, 30, cN.white, cN.mid, 1.6))
  p.push(qchemNTxt(560, 54, 'LUMO: ±3 — empty', 11.5, cN.orange, 'start', '700'))
  p.push(qchemNTxt(320, 196, 'filled m = (10 − 2)/4 = 2, so dE = (2×2+1)E_ring = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm', 12, cN.ink, 'middle', '700'))
  p.push(qchemNTxt(320, 218, 'five orbitals × two spins = ten: the census closes exactly', 11.5, cN.tealInk))
  return qchemNSvg(640, 238, 'The ten-electron census strip of decannulene with filled rungs m zero plus minus one and plus minus two and the empty LUMO', p.join(''))
}

/* Sol fig D — the redder-with-length chips (for the law-reading exercise) */
const qchemNSolD = (): string => {
  const p: string[] = []
  p.push(qchemNTxt(320, 30, 'the pinned λ ladder: 212.5 → 323.0 → 452.3 nm', 13, cN.ink, 'middle', '700'))
  const chip = (x: number, name: string, lam: string, color: string, fill: string): void => {
    p.push(qchemNRect(x - 86, 52, 172, 62, fill, color, 2.2))
    p.push(qchemNTxt(x, 76, name, 12.5, cN.ink, 'middle', '700'))
    p.push(qchemNTxt(x, 98, `${lam} nm`, 13, color, 'middle', '700'))
  }
  chip(110, 'benzene (6e)', '212.5', cN.teal, cN.mint)
  chip(320, '[10] (10e)', '323.0', cN.amber, cN.gold)
  chip(530, '[14] (14e)', '452.3', cN.orange, cN.panel2)
  p.push(qchemNArrow(200, 83, 228, 83, cN.red, 2.2))
  p.push(qchemNArrow(410, 83, 438, 83, cN.red, 2.2))
  p.push(qchemNTxt(320, 146, 'every step: dE ∝ (2m+1)/r² with r ∝ N — smaller gap, redder light', 12, cN.red, 'middle', '700'))
  p.push(qchemNTxt(320, 170, '[14] lands at the visible edge — the carotenoid register', 11.5, cN.tealInk))
  return qchemNSvg(640, 192, 'Three wavelength chips 212.5, 323.0 and 452.3 nanometres joined by redward arrows', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonQchemN: Lesson = {
  id: 'qchem-delocalization-conjugation',
  number: '3.5',
  title: 'Delocalization and conjugation',
  concepts: [
    'particle on a ring',
    'angular momentum quantization',
    'cyclic polyene',
    'aromatic 4n+2 census',
    'degeneracy',
    'annulene',
    'delocalization',
  ],
  objectives: [
    'Derive the ring ladder E_m = m²ħ²/2I from single-valuedness ψ(θ + 2π) = ψ(θ), and state why periodicity quantizes without walls.',
    'Read the ±m degeneracy law off the m² dependence: m = 0 non-degenerate, every ±m pair doubly degenerate with capacity 2 + 4m.',
    'Price benzene from the pinned register: I = 1.7854 × 10⁻⁵⁰ kg m², E_ring = 1.9448 eV, dE = 5.8316 eV → 212.5 nm, and place it honestly between the observed 203.5 / 254 nm bands.',
    'Run the cyclic electron census on cyclobutadiene (open shell) and on [10]/[14]annulene (closed shells at 323.0 / 452.3 nm), reading the 4n / 4n+2 rule off the levels.',
    'State the gap-closure law dE ∝ (2m+1)/r² with r ∝ N, and the model\u2019s edges (electron–electron repulsion, bond alternation) that chapter 6\u2019s MO machinery repairs.',
  ],
  prerequisites: ['qchem-conjugation-application', 'qchem-the-box-solved'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'atkins-mqm'],
  blocks: [
    /* ---------- section 1: Around the Ring ---------- */
    { kind: 'heading', text: 'Around the Ring' },
    { kind: 'para', text: 'Lesson 3.2 priced the linear polyenes on a line, and the line did its job well — but chemistry\u2019s most famous delocalized system is not a line. Benzene\u2019s six π electrons do not roam a segment with two ends; they roam a **closed loop**, a circle threaded through six p orbitals, and a circle has no walls to bounce off. So the model-builder\u2019s next craft move is forced on us: put the quantum particle on a **ring**. The construction is the simplest conceivable — one electron of mass $m_e$ constrained to a circle of radius $r$, free to slide anywhere along the loop but never off it — and yet it contains, in one equation, the quantization of angular momentum, the degeneracy structure that makes aromaticity legible, and the color law that lesson 3.2 found on the line. Everything this lesson prices is a consequence of one geometric fact: **the path closes on itself.**' },
    { kind: 'para', text: 'The craft begins with the wavefunction\u2019s shape. On a ring the natural coordinate is not $x$ but the angle $\\theta$, and the free-particle waves become running waves around the loop, $\\psi(\\theta) = A\\,e^{im\\theta}$: one wavelength (or an integer number of them) wrapped around the circle. The probability density $|\\psi|^2 = |A|^2$ is perfectly uniform — the electron belongs to no particular bond, which is *delocalization* stated mathematically. But a wave on a ring must satisfy a condition no linear wave ever faced: when the electron comes back to where it started, the wave must agree with itself. The single-valuedness demand $\\psi(\\theta + 2\\pi) = \\psi(\\theta)$ is the ring\u2019s whole boundary condition — and it does the job that the box\u2019s infinite walls did in lessons 3.1 and 3.2, without a single wall.' },
    { kind: 'derivation', title: 'Periodicity quantizes the ring', statement: 'A particle of mass $m_e$ on a ring of radius $r$ carries $\\psi(\\theta) = A\\,e^{im\\theta}$. Demand single-valuedness, $\\psi(\\theta + 2\\pi) = \\psi(\\theta)$, and read off the energy ladder.', steps: [
      { label: 'Impose the closed loop', formula: 'e^{im(\\theta + 2\\pi)} = e^{im\\theta}\\,e^{i 2\\pi m} = e^{im\\theta} \\;\\Longrightarrow\\; e^{i 2\\pi m} = 1', explanation: 'Shifting once around the circle multiplies the wave by $e^{i2\\pi m}$; agreement with the starting wave forces that factor to be exactly 1.' },
      { label: 'Read the quantum number', formula: 'm = 0, \\pm 1, \\pm 2, \\pm 3, \\ldots', explanation: 'The condition holds only for integer $m$ — positive (clockwise circulation), negative (counterclockwise), or zero (no circulation). Periodicity, not a wall, produced the integers.' },
      { label: 'Normalize on the circle', formula: '|A|^2 \\times 2\\pi = 1 \\;\\Longrightarrow\\; A = \\tfrac{1}{\\sqrt{2\\pi}}', explanation: 'The density is uniform, so one integral around the loop fixes the amplitude: the wavefunction is $\\psi_m(\\theta) = e^{im\\theta}/\\sqrt{2\\pi}$.' },
      { label: 'Apply the Hamiltonian', formula: '\\hat{H} = -\\dfrac{\\hbar^2}{2I}\\,\\dfrac{d^2}{d\\theta^2}, \\qquad I = m_e r^2', explanation: 'With $s = r\\theta$ the kinetic operator carries the moment of inertia $I = m_e r^2$ — the rotational analog of the mass in the box.' },
      { label: 'Read the energy', formula: 'E_m = \\dfrac{m^2 \\hbar^2}{2 I} = m^2\\,E_{ring}, \\qquad E_{ring} \\equiv \\dfrac{\\hbar^2}{2 I}', explanation: 'Each wave is an eigenfunction with eigenvalue $m^2$ times one natural unit — the **ring quantum** $E_{ring}$, the ladder\u2019s currency for the rest of this lesson.' },
    ], result: 'The ring ladder is $E_m = m^2 \\hbar^2/2I$ with $m = 0, \\pm 1, \\pm 2, \\ldots$ and $L_z = m\\hbar$: a quantized angular momentum read straight off the requirement that the wave close on itself.' },
    { kind: 'para', text: 'Now the degeneracy law — the single most consequential feature of the ring, and the one the box never showed us. The energy depends on $m^2$, so $+m$ and $-m$ — the clockwise and counterclockwise circulating waves — are *different states with exactly the same energy*. A perfect ring has no preferred direction of travel, and the Hamiltonian cannot tell the two senses apart. Only $m = 0$ escapes: with no circulation at all there is no second sense to flip, so the ground rung is **non-degenerate**. Count the capacity and the chemistry falls out immediately: $m = 0$ is one orbital holding two electrons of opposite spin; every $\\pm m$ pair is two degenerate orbitals holding four. The ladder\u2019s capacity rule is therefore $2 + 4m$ electrons through rung $m$ — and every aromatic mystery of this chapter reduces to asking whether a molecule\u2019s electron count lands exactly on one of those numbers.' },
    { kind: 'figure', svg: qchemNFig1(), caption: 'Figure 1 — the ring and its ladder. Left: the circle of radius r with the uniform bright belt of the delocalized wave. Right: rungs at m²E_ring, with the ±m degeneracy drawn as paired lines: two circulation senses, one energy. Capacity 2 + 4m is the census chemistry reads.' },
    { kind: 'table', caption: 'The ring ladder register — every row is pinned arithmetic: E_m = m²ħ²/2I, I = mₑr²', head: ['rung m', 'distinct orbitals', 'capacity (e⁻)', 'energy', 'L_z'], rows: [
      ['0', '1 (non-degenerate)', '2', '0', '0'],
      ['±1', '2 (doubly degenerate)', '4', '1 × E_ring', '±ħ'],
      ['±2', '2 (doubly degenerate)', '4', '4 × E_ring', '±2ħ'],
      ['±3', '2 (doubly degenerate)', '4', '9 × E_ring', '±3ħ'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why the ring is the right model here', text: 'The box priced chains; the ring prices cycles — and cycles are where chemistry hides its most valuable signatures. Benzene *is* a ring of p orbitals, so the model is not a cartoon of the molecule but its skeleton. The reading protocol is exactly the one lesson 3.2 taught on the line — count levels, weigh capacity, pour in electrons — but on the ring the census acquires a new verdict word: **degeneracy**. Whether the top occupied rung is full or half-full is the whole difference between benzene\u2019s stability and cyclobutadiene\u2019s reactivity, and the model sees it without ever drawing an orbital shape.' },
    { kind: 'equation', latex: 'E_m = m^2\\,E_{ring}, \\qquad E_{ring} = \\dfrac{\\hbar^2}{2 m_e r^2}, \\qquad L_z = m\\hbar', note: 'the ring register in one line: rungs at m², the unit falls as 1/r², and the angular momentum quantum is ħ' },
    { kind: 'para', text: 'One more piece of bookkeeping before the chemistry: the ladder\u2019s unit. Every energy the ring will ever quote is $m^2 E_{ring}$, and $E_{ring} = \\hbar^2/2I = \\hbar^2/2m_e r^2$ — so the whole ladder densifies as the ring grows, falling as $1/r^2$. Big ring: closely spaced rungs. Small ring: strung-out ladder. That innocent scaling is the ring\u2019s version of the box\u2019s $1/L^2$ law, and in section 4 it becomes the **redder-with-length** rule for annulenes. The angular momentum rides along too: $L_z = m\\hbar$ means the quantum number that sizes the energy also measures the circulation — the same operator the GATE syllabus names under \u201cRotational motion: Angular momentum operators.\u201d The ring is, in fact, the cleanest one-body stage on which that syllabus line plays out.' },

    /* ---------- section 2: Benzene's Census ---------- */
    { kind: 'heading', text: 'Benzene\u2019s Census' },
    { kind: 'para', text: 'Build the model molecule. Benzene\u2019s carbon skeleton is a regular hexagon with every C–C distance 1.40 Å, and for a regular hexagon the circumradius equals the side — so the ring radius is $r = 1.40$ Å exactly. One π electron per carbon gives six electrons to pour onto the ladder. The moment of inertia is the electron\u2019s mass on that circle: $I = m_e r^2 = 9.1093837015 \\times 10^{-31}\\,\\text{kg} \\times (1.40 \\times 10^{-10}\\,\\text{m})^2 = 1.7854 \\times 10^{-50}\\,\\text{kg}\\,\\text{m}^2$ — the pinned register\u2019s first number. The ring quantum follows: $E_{ring} = \\hbar^2/2I = 1.9448$ eV. Everything else in this section is bookkeeping against that currency.' },
    { kind: 'para', text: 'Now the census. Six electrons: two fill $m = 0$; the next four fill the $\\pm 1$ pair to the last spin state. Every occupied rung is **complete** — a closed shell. The highest filled level (the HOMO) is the $\\pm 1$ pair; the first empty one (the LUMO) is $\\pm 2$. The excitation energy is the ladder\u2019s own arithmetic: $\\Delta E = (2^2 - 1^2)\\,E_{ring} = 3\\,E_{ring}$, which the register prices at $\\Delta E = 5.8316$ eV. Convert to light: $\\lambda = hc/\\Delta E = 1239.842/5.8316 \\approx 212.5$ nm — deep ultraviolet. The model has, with no adjustable parameter beyond the 1.40 Å geometry, produced a definite spectroscopic prediction for benzene\u2019s first allowed absorption.' },
    { kind: 'figure', svg: qchemNFig2(), caption: 'Figure 2 — benzene\u2019s 6-electron fill map. The hexagon (radius = side = 1.40 Å) feeds six electrons into the ladder: m = 0 full, ±1 full — a closed shell. The HOMO–LUMO arrow spans 3E_ring = 5.8316 eV → 212.5 nm.' },
    { kind: 'example', title: 'Pricing benzene\u2019s gap from the pinned register', steps: [
      'Take the geometry: hexagon radius = C–C length = 1.40 Å, so I = mₑr² = 9.1093837015 × 10⁻³¹ kg × (1.40 × 10⁻¹⁰ m)² = 1.7854 × 10⁻⁵⁰ kg m².',
      'Now, E_ring = ħ²/2I = 1.9448 eV (pinned register) — the ladder\u2019s unit.',
      'Now, pour 6 electrons: m = 0 holds 2, ±1 holds 4 → closed shell, HOMO ±1, LUMO ±2.',
      'Take the gap: dE = (2² − 1²)E_ring = 3E_ring = 5.8316 eV.',
      'Hence λ = hc/dE = 1239.842/5.8316 ≈ 212.5 nm — the free ring\u2019s benzene line.',
    ], answer: 'dE = 3E_ring = 5.8316 eV → λ ≈ 212.5 nm (pinned register)' },
    { kind: 'callout', tone: 'warn', title: 'The observed-register honesty', text: 'Benzene\u2019s real spectrum shows a strong band near 203.5 nm and a weaker, vibronically structured band near 254 nm. The free ring\u2019s 212.5 nm lands **between** them — a genuinely respectable miss for a model that ignores everything except the circle. What the model misses, honestly: the electron–electron repulsion (each electron here feels only the ring, not its five siblings), the bond-length alternation (real benzene breathes between two Kekulé patterns), and the vibronic progression that dresses the 254 nm band. What the model gets *exactly* right is the census logic itself: the closed shell, the HOMO and LUMO identities, the 4n+2 signature. Quote 212.5 nm as a **model number** — the register\u2019s word, not the spectrometer\u2019s.' },
    { kind: 'para', text: 'The census\u2019s verdict — closed shell — is the model\u2019s first word on the question that named a whole field: why is benzene so *special*? Six electrons, in this arithmetic, is not just one number among many; it is the count that completes the ladder through $m = 1$ with nothing left over and nothing missing. Six equals $4n + 2$ with $n = 1$. The next sections show the rule from both sides: what happens when the count is $4n$ (cyclobutadiene\u2019s open shell), and how the same census scales to rings of ten and fourteen electrons (the annulenes, where the ladder\u2019s $1/r^2$ densification turns the census into a color law). The full molecular-orbital machinery — Hückel\u2019s coefficients, the resonance energies, the delocalization stabilizations — rides in chapter 6; the free ring\u2019s job here is to make the *counting* behind that machinery transparent before any matrix is diagonalized.' },
    /* ---------- section 3: The Open-Shell Honesty ---------- */
    { kind: 'heading', text: 'The Open-Shell Honesty' },
    { kind: 'para', text: 'Pour four electrons instead of six and the census changes its verdict. Cyclobutadiene, $\\mathrm{C_4H_4}$, is a four-membered ring with one π electron per carbon — four electrons for the ladder. Two fill $m = 0$ as before. The remaining two face the $\\pm 1$ pair: two *degenerate* orbitals with room for four electrons, and only two to give. Hund\u2019s rule decides the fill — one electron per orbital, spins parallel — and the census comes back **open shell**: the top occupied rung is half-full, carrying two unpaired electrons. Nothing in the box lessons prepared this verdict, because nothing in the box is degenerate; the ring\u2019s $\\pm$ symmetry manufactures it, and a $4n$ electron count walks straight into it.' },
    { kind: 'figure', svg: qchemNFig3(), caption: 'Figure 3 — cyclobutadiene\u2019s open-shell census. m = 0 full (2e⁻); the degenerate ±1 pair takes only two electrons, one per orbital: two unpaired spins. Right: the molecule\u2019s escape — distort square → rectangle, split the ±1 pair, re-pair the electrons.' },
    { kind: 'para', text: 'Read the rule straight off the levels, because this is the whole 4n / 4n+2 story in census language. The capacity through rung $m$ is $2 + 4m$. An electron count $N = 4n + 2$ lands exactly on capacity $2 + 4n$ — at $m = (N-2)/4$, an integer — so the shell closes with the top rung full. An electron count $N = 4n$ overshoots the last closable rung by two: those two must share a degenerate pair, one electron each, and the shell stays open. Cyclobutadiene is the $n = 1$ case: $m = 0$ full, $\\pm 1$ half-filled. The same reading gives the larger open-shell rings their walk: any square-or-regular $4n$ cycle carries an unpaired-electron ladder into its ground state.' },
    { kind: 'para', text: 'And now the model earns its keep twice. A half-filled degenerate level is not a stable place for a molecule to live — degenerate orbitals, partially filled, invite the Jahn–Teller-style escape: **distort**. Cyclobutadiene does exactly that. The square puckers into a rectangle, the $+1$ and $-1$ rungs split apart, the two unpaired electrons pair up in the lower of the two, and the open-shell census closes itself by breaking the very symmetry that created it. The free ring could never have predicted the rectangle\u2019s bond lengths — but it *did* predict the instability, the unpaired spins, and the incentive to break degeneracy. That is antiaromaticity read off a level diagram, decades of chemistry condensed into a counting argument — and it is why examiners love this census: the 4n/4n+2 rule is not memorized here, it is *derived*, in four lines, from capacity $2 + 4m$.' },
    { kind: 'callout', tone: 'insight', title: 'Hückel-adjacent, honestly', text: 'The full Hückel molecular-orbital treatment of cyclobutadiene (chapter 6) computes the actual splitting, the resonance energies, and the coefficient patterns. The free-ring census carries the *same physics at census resolution*: degenerate pair + partial filling = instability + distortion. When chapter 6\u2019s MO machinery puts numbers on the rectangle\u2019s splitting, the reason it splits at all will be the one this census already stated. Treat the two as zoom levels on one picture, not as rival theories.' },
    { kind: 'callout', tone: 'warn', title: 'The classic trap: m versus n', text: 'Keep the two counters separate or the census collapses. Lowercase m is the ring ladder\u2019s own quantum number \u2014 it labels rungs and carries the ±m degeneracy. Lowercase n is the aromatic-counting integer \u2014 it appears only inside 4n and 4n+2 and never labels a rung. The fill rule joins them cleanly: a 4n+2 electron ring closes at rung m = n, so benzene (n = 1) closes at m = 1 and [14]annulene (n = 3) at m = 3. Papers set the confusion as a trap; the census dissolves it the moment you ask which ladder you are standing on.' },

    /* ---------- section 4: The Annulene Census ---------- */
    { kind: 'heading', text: 'The Annulene Census' },
    { kind: 'para', text: 'Now let the ring grow. An annulene $[N]$ is a monocyclic polyene with $N$ CH units — one 1.40 Å segment per edge in the model\u2019s uniform picture — and the natural radius comes from unwinding the perimeter onto a circle: $r = N \\times 1.40\\,\\text{Å}/(2\\pi)$. (Benzene keeps its pinned $r = 1.40$ Å from the hexagon\u2019s own geometry; the annulene formula is the longer rings\u2019 census convention.) The moment of inertia grows as $r^2$, so the ring quantum falls as $1/r^2$: the ladder packs itself more tightly the longer the ring. Meanwhile the electron count climbs one per segment, and the census question — closed or open? — is answered by the same capacity rule: $N = 4n + 2$ closes the shell at filled $m = (N-2)/4$.' },
    { kind: 'para', text: 'Two pinned members carry the register. **[10]Annulene**: ten electrons, filled $m = (10-2)/4 = 2$, radius $r = 2.228$ Å, ring quantum $E_{ring} = 0.7674$ eV. The gap runs from the HOMO $\\pm 2$ to the LUMO $\\pm 3$: $\\Delta E = (3^2 - 2^2)\\,E_{ring} = 5\\,E_{ring} = 3.8369$ eV, so $\\lambda = 1239.842/3.8369 \\approx 323.0$ nm — a model prediction, honestly labeled. **[14]Annulene**: fourteen electrons, filled $m = 3$, radius $r = 3.119$ Å, ring quantum $E_{ring} = 0.3916$ eV, gap $\\Delta E = (4^2 - 3^2)\\,E_{ring} = 7\\,E_{ring} = 2.7414$ eV, $\\lambda \\approx 452.3$ nm — the violet edge of the visible. Both numbers are the free ring\u2019s own; real annulenes bond-alternate and bulge from planarity, and chapter 6\u2019s machinery prices those corrections. The census\u2019s job is the *trend*, and the trend is unambiguous.' },
    { kind: 'figure', svg: qchemNFig4(), caption: 'Figure 4 — the annulene λ bars: 212.5 → 323.0 → 452.3 nm. Each bar is a free-ring prediction for a closed-shell 4n+2 census (m = 1, 2, 3). The march redward is the gap-closure law on a ring; [14] reaches the visible edge — the carotenoid register.' },
    { kind: 'para', text: 'State the law the bars obey. The gap is $\\Delta E = (2m+1)\\,E_{ring}(N)$ with $E_{ring} = \\hbar^2/2m_e r^2$: the **gap-closure law**, $\\Delta E \\sim (2m+1)/r^2$ with $r \\propto N$. Two effects pull the same way: the ring quantum falls as $1/N^2$, and although the level factor $2m+1$ grows (as $N/2$ at the census point), the $1/r^2$ densification wins — so longer rings absorb at longer wavelengths. Check it against the register\u2019s own pair: $\\Delta E_{14}/\\Delta E_{10} = 2.7414/3.8369 = 0.714$, while the law says $(7/5) \\times (2.228/3.119)^2 = 0.714$ — agreement to a few hundredths of a percent. The same redder-with-length rule that lesson 3.2 found on the linear polyenes reappears here on the closed loop, and [14]\u2019s 452.3 nm lands on the visible edge — the carotenoid register, reached this time by cyclicity instead of by chain length.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the cyclic-census register', text: 'GATE CY 2026 lists \u201cRotational motion: Angular momentum operators\u201d — the particle on a ring is the minimal stage for exactly that line: $L_z = m\\hbar$, the $m^2$ ladder, and the $\\pm m$ degeneracy are its standard one-mark and two-mark questions. CSIR-NET\u2019s chemical-sciences papers work the cyclic census as fill-diagram chains: benzene closed shell, cyclobutadiene open, the annulene $m = (N-2)/4$ and $\\Delta E = (2m+1)E_{ring}$ conversions. The pinned numbers to carry cold: $E_{ring}$ (benzene) = 1.9448 eV, $\\Delta E = 5.8316$ eV → 212.5 nm; [10] → 323.0 nm; [14] → 452.3 nm; and the honest footnote that 212.5 sits between the observed 203.5 / 254 nm bands.' },

    /* ---------- section 5: What Delocalization Is Worth ---------- */
    { kind: 'heading', text: 'What Delocalization Is Worth' },
    { kind: 'para', text: 'Weigh the model. Its worth is that one picture — a wave on a closed loop — does three jobs without a single fitted parameter. Job one: **quantization without walls**. Periodicity alone produced the integers $m$; the ring\u2019s topology is the boundary condition. Job two: **the census**. Levels × capacity × electron count = closed shell or open shell, and that single verdict separates aromatic ($4n+2$: benzene, [10], [14]) from antiaromatic ($4n$: cyclobutadiene) — the rule that organizes a century of ring chemistry, here *derived* rather than recited. Job three: **the color law**. $\\Delta E = (2m+1)E_{ring}$ with $E_{ring} \\propto 1/r^2$ reddens as rings grow, landing [14] at the visible edge. Three jobs, one equation, $E_m = m^2\\hbar^2/2I$.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) quantization without walls — the single-valuedness condition ψ(θ + 2π) = ψ(θ) plays the box walls\u2019 role; the ladder is m²E_ring and L_z = mħ;',
      '(ii) the ±m degeneracy law — every m ≠ 0 rung doubly degenerate (capacity 2 + 4m); the structural fact behind both the closed-shell census and the open-shell escape;',
      '(iii) the census verdicts — 6, 10, 14 electrons close shells (m = 1, 2, 3); 4, 8, 12 leave degenerate pairs half-filled; the 4n/4n+2 rule as a counting theorem;',
      '(iv) the gap-closure law — ΔE = (2m+1)ħ²/2mₑr², verified on the register: 2.7414/3.8369 = 0.714 against the law\u2019s own 0.714; redder with length, [14] at the visible edge.',
    ] },
    { kind: 'para', text: 'Now the edges, because a model\u2019s honesty is measured there. The free ring gives each electron a private circle: electron–electron repulsion is ignored outright, so the absolute gap is a model number (benzene\u2019s 212.5 nm drifting between the observed 203.5 and 254 nm bands is the honest signature of that omission). Bond-length alternation is ignored too — the uniform 1.40 Å segment is an assumption, and real annulenes alternate their bonds and pucker out of plane, which splits and shifts the rungs the census treats as clean. And the census stops short of *amounts*: it says closed or open, stable or driven to distort, but not how many kJ/mol the delocalization is worth — that pricing is chapter 6\u2019s Hückel machinery, which takes exactly this ladder as its starting skeleton. What survives every refinement is the counting logic; what the refinements add is the numbers\u2019 flesh.' },
    { kind: 'para', text: 'So the chapter\u2019s craft now has three model systems in its kit: the box for chains, the oscillator for bonds, and the ring for cycles — and the ring closes the set with the one feature the others lack, degeneracy, which turns out to be the key to the most chemically consequential rule in π-system theory. The exam-facing summary is short enough to carry cold: periodicity quantizes ($m \\in \\mathbb{Z}$); the ladder is $m^2 E_{ring}$ with capacity $2 + 4m$; benzene\u2019s six electrons close the shell at $m = 1$ (gap 5.8316 eV, 212.5 nm, between the observed bands); four electrons cannot close it (cyclobutadiene distorts); and the annulene census marches redward, 212.5 → 323.0 → 452.3 nm, as $r$ grows. Every one of those sentences is a pinned number with an engine behind it — and every one is a question an examiner has asked in some costume.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: how this lesson is asked', text: 'Four question shapes own this register. (1) The derivation: single-valuedness → integer m → E_m = m²ħ²/2I — the full-credit derivation, four lines. (2) The census fill: pour N electrons, name HOMO/LUMO, closed or open — benzene 6e and cyclobutadiene 4e are the canonical pair. (3) The annulene conversion: N → r = N×1.40/2π → E_ring → (2m+1)E_ring → λ, with [10] and [14] as the worked register. (4) The degeneracy question: why ±m share an energy, why m = 0 does not, why a half-filled pair destabilizes. The honest footnotes — 212.5 between 203.5/254, the model-number label on every λ, the distortion escape for 4n rings — are what separate full-mark scripts from formula-only ones.' },
    { kind: 'para', text: 'A last word on portability, because the register travels further than this chapter. The same census reads any conjugated cycle a paper can invent: a five-membered ring with six π electrons (the cyclopentadienyl anion\u2019s closed shell), a seven-membered ring with six (the tropylium cation\u2019s), the heteroaromatic rings that ride the same counting \u2014 all of them answer to capacity 2 + 4m and the 4n+2 closing rule, with the rung radii adjusted for their geometries. The free ring hands over the *counting discipline*; the chapters that follow hand over the numbers\u2019 flesh. Carry the census, and the whole aromatic family reads itself.' },
    /* ---------- closing: worked example, formula cards, terms, quiz ---------- */
    { kind: 'example', title: 'The [14]annulene conversion, end to end', steps: [
      'Take the geometry: r = N × 1.40/(2π) = 14 × 1.40/6.2832 = 3.119 Å (pinned register).',
      'Now, I = mₑr², so E_ring([14]) = ħ²/2I = 0.3916 eV — the ladder densified by the growth of r.',
      'Now, the census: 14 = 4×3 + 2, so filled m = (14 − 2)/4 = 3 — a closed shell with HOMO ±3 and LUMO ±4.',
      'Take the gap: dE = (4² − 3²)E_ring = 7E_ring = 2.7414 eV.',
      'Hence λ = 1239.842/2.7414 ≈ 452.3 nm — the visible edge; the carotenoid register reached by cyclicity.',
    ], answer: 'r = 3.119 Å; E_ring = 0.3916 eV; dE = 7E_ring = 2.7414 eV → λ ≈ 452.3 nm' },
    { kind: 'formula', name: 'The ring ladder', latex: 'E_m = \\dfrac{m^2 \\hbar^2}{2 I}, \\qquad I = m_e r^2', note: 'the particle-on-a-ring spectrum: rungs at m²E_ring, m = 0, ±1, ±2, …; L_z = mħ' },
    { kind: 'formula', name: 'Periodicity quantization', latex: '\\psi(\\theta + 2\\pi) = \\psi(\\theta) \\;\\Longrightarrow\\; e^{i 2\\pi m} = 1 \\;\\Longrightarrow\\; m \\in \\mathbb{Z}', note: 'no walls — the closed loop itself forces the integer quantum numbers' },
    { kind: 'formula', name: 'The capacity and census rules', latex: '\\text{capacity through } m: \\; 2 + 4m; \\qquad \\text{closed shell} \\iff N = 4n + 2, \\; m_{filled} = \\dfrac{N - 2}{4}', note: '6 → m = 1 (benzene), 10 → m = 2 ([10]), 14 → m = 3 ([14]); N = 4n leaves a half-filled degenerate pair' },
    { kind: 'formula', name: 'The benzene gap', latex: '\\Delta E = (2^2 - 1^2)\\,E_{ring} = 3\\,E_{ring} = 5.8316\\ \\text{eV}', note: 'E_ring = ħ²/2I = 1.9448 eV with I = 1.7854 × 10⁻⁵⁰ kg m² at r = 1.40 Å → λ ≈ 212.5 nm, between the observed 203.5 / 254 nm bands' },
    { kind: 'formula', name: 'The gap-closure law (annulenes)', latex: '\\Delta E = (2m + 1)\\,E_{ring}(N), \\qquad E_{ring} = \\dfrac{\\hbar^2}{2 m_e r^2}, \\quad r = \\dfrac{N \\times 1.40\\ \\text{Å}}{2\\pi}', note: 'ΔE ~ (2m+1)/r² with r ∝ N: [10] → 3.8369 eV → 323.0 nm; [14] → 2.7414 eV → 452.3 nm — redder with length' },
    { kind: 'terms', items: [
      { term: 'particle on a ring', def: 'the one-body model of a delocalized electron on a closed circle of radius r: free along the loop, quantized by its own periodicity, with ladder E_m = m²ħ²/2I' },
      { term: 'single-valuedness', def: 'the demand ψ(θ + 2π) = ψ(θ): the wave must agree with itself after one circuit — the ring\u2019s entire boundary condition, and the walls\u2019 replacement' },
      { term: 'ring quantum (E_ring)', def: 'the ladder\u2019s unit, ħ²/2I = ħ²/2mₑr²; falls as 1/r², so longer rings pack their rungs tighter — benzene\u2019s is pinned at 1.9448 eV' },
      { term: '±m degeneracy', def: 'the m² dependence makes +m (clockwise) and −m (counterclockwise) exactly degenerate; m = 0 alone is non-degenerate — capacity 2 + 4m' },
      { term: 'angular momentum quantization', def: 'L_z = mħ on the ring: the circulation quantum is ħ, the same operator the GATE syllabus flags under rotational motion' },
      { term: 'cyclic polyene', def: 'a monocyclic conjugated ring — benzene, cyclobutadiene, the annulenes — whose π electrons fill the ring ladder one rung at a time' },
      { term: 'closed shell', def: 'a census where every occupied rung is full: N = 4n + 2 electrons ending exactly at m = (N−2)/4 — the model\u2019s word for aromatic stability' },
      { term: 'open shell', def: 'a census where a degenerate pair is half-filled: N = 4n electrons leave two unpaired spins — cyclobutadiene\u2019s verdict, and the drive to distort' },
      { term: 'annulene [N]', def: 'a monocyclic polyene with N CH units; the census convention takes uniform 1.40 Å segments, r = N × 1.40/2π, filled m = (N−2)/4 for 4n+2 rings' },
      { term: 'HOMO / LUMO (ring census)', def: 'highest occupied / lowest unoccupied rungs: ±m and ±(m+1) for a closed-shell 4n+2 ring; the gap (2m+1)E_ring prices the first excitation' },
      { term: 'antiaromatic distortion', def: 'the escape open-shell rings take: break the symmetry that made the pair degenerate (square → rectangle), split the rungs, re-pair the electrons' },
      { term: 'delocalization', def: 'electron density owned by the whole loop rather than any one bond — |ψ|² uniform on the ring, the model\u2019s purest picture of conjugation' },
    ] },
    { kind: 'quiz', title: 'Checkpoint — the cyclic census', items: [
      {
        q: 'A quantum particle rides a perfect ring with no walls anywhere. What forces its energies into a discrete ladder?',
        options: [
          'an infinite potential barrier at the ring\u2019s edge, exactly as in the particle-in-a-box',
          'the electron\u2019s spin, which forbids half-integer circulation states',
          'single-valuedness: ψ(θ + 2π) = ψ(θ), so only integer-m waves close on themselves and survive',
          'the electrostatic pull of the carbon nuclei sitting at the ring\u2019s vertices',
          'the uncertainty principle, which makes exact energy eigenstates impossible on a loop',
        ],
        answer: 2,
        explain: 'The ring\u2019s only boundary condition is self-agreement after one circuit: exp(i2πm) = 1 forces m = 0, ±1, ±2, …. No wall exists; the topology does the quantizing. The box-wall story, spin, nuclei, and uncertainty are all stories borrowed from models this ladder never needed.',
      },
      {
        q: 'The m = +1 and m = −1 ring states share exactly the same energy because',
        options: [
          'they are the same state counted twice — a bookkeeping duplicate, not two states',
          'the ring\u2019s radius is the same at every angle, so no state can be preferred',
          'one is the other shifted by half a wavelength, which any Hamiltonian integrates away',
          'the energy is m²ħ²/2I, and (−1)² = (+1)²: the two circulation senses cost the same',
          'spin–orbit coupling locks clockwise and counterclockwise circulation together',
        ],
        answer: 3,
        explain: 'E_m = m²ħ²/2I depends only on m², so +m and −m — distinct waves, circulating in opposite senses — are exactly degenerate; a perfect ring has no preferred direction. They are two different states (hence two orbitals, four electrons), not one counted twice, and no spin effect is needed.',
      },
      {
        q: 'Benzene\u2019s six π electrons fill the free-ring ladder so that',
        options: [
          'm = 0 holds 2 e⁻ and the ±1 pair holds 4 e⁻ — a closed shell with HOMO ±1 and LUMO ±2',
          'all six electrons crowd into m = 0, spin-paired three ways',
          'the ±1 pair is left half-filled, carrying two unpaired electrons',
          'the six electrons fill m = 0, ±1 and ±2 completely, closing at m = 2',
          'the HOMO is m = 0 and the LUMO is the ±1 pair',
        ],
        answer: 0,
        explain: 'Capacity 2 + 4m: six electrons fill m = 0 (2 e⁻) and the ±1 pair (4 e⁻) exactly — every occupied rung complete, HOMO ±1, LUMO ±2, gap 3E_ring = 5.8316 eV. Half-filling is the 4n verdict (cyclobutadiene\u2019s), and closing at m = 2 would need ten electrons.',
      },
      {
        q: 'The free-ring census brands cyclobutadiene an open shell because',
        options: [
          'its four electrons all fit into m = 0, violating the Pauli principle',
          'the ring is too small to support any quantized state at all',
          'm = 0 fills with 2 e⁻ and the degenerate ±1 pair takes only 2 — one electron per orbital, two unpaired',
          'the four electrons pair into two localized double bonds and abandon the ring ladder',
          'the LUMO drops below the HOMO and the census inverts',
        ],
        answer: 2,
        explain: 'Four = 2 (m = 0 full) + 2 (half of the 4-electron ±1 rung): Hund fills the degenerate pair singly, two unpaired spins — the 4n open-shell signature. The model\u2019s next honest sentence is the distortion: the square becomes a rectangle, splitting ±1, re-pairing the electrons.',
      },
      {
        q: 'Across the closed-shell annulene census [6] → [10] → [14], the free ring says',
        options: [
          'the gap widens with length, so the absorption shifts blueward',
          'the census stays at m = 1 no matter how long the ring grows',
          'the gap is independent of N because 1/r² cancels the level-count growth exactly',
          'the model refuses rings beyond benzene — only [6] is a legal census',
          'filled m = (N−2)/4 and dE = (2m+1)E_ring, so the gap shrinks: 212.5 → 323.0 → 452.3 nm',
        ],
        answer: 4,
        explain: 'Filled m = (N−2)/4 = 1, 2, 3; the gap is (2m+1)E_ring with E_ring ∝ 1/r², r ∝ N — the densification wins and λ marches redward through the pinned 212.5, 323.0 and 452.3 nm. [14] lands at the visible edge; the blueshift, m = 1 forever, and cancellation claims all misread the scaling.',
      },
    ] },
    /* ---------- exercises: 15 questions, census 2/3/3/3/2/2 ---------- */
    { kind: 'exercises', title: 'Exercises — the cyclic census, drilled', sets: [
      { level: 'L1', questions: [
        {
          q: 'The ring has no walls. In two lines: what quantizes the particle on a ring, and what is the resulting ladder?',
          solution: [
            'Sol. The ring\u2019s only law is single-valuedness: ψ(θ + 2π) = ψ(θ).',
            'Now, for ψ = exp(imθ) the shift multiplies the wave by exp(i2πm), which equals 1 only when m is an integer.',
            'Hence m = 0, ±1, ±2, … and the ladder reads E_m = m²ħ²/2I — periodicity did what walls do.',
          ],
          answer: 'Periodicity (single-valuedness under θ → θ + 2π) quantizes the ring; E_m = m²ħ²/2I with m ∈ ℤ.',
        },
        {
          q: 'State the capacity of each rung of the ring ladder and the degeneracy of m = 0 versus every other rung.',
          solution: [
            'Sol. Every m ≠ 0 level is doubly degenerate: +m and −m circulate in opposite senses but share E = m²ħ²/2I.',
            'Now, two degenerate orbitals × two spins = 4 electrons on each ±m rung; m = 0 has one orbital and no circulation.',
            'Hence m = 0 holds 2 e⁻ (non-degenerate) and every ±m pair holds 4 e⁻ — capacity 2 + 4m through rung m.',
          ],
          answer: 'm = 0: 2 e⁻, non-degenerate; each ±m pair: 4 e⁻, doubly degenerate; capacity through m is 2 + 4m.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the moment of inertia of the benzene π ring: one electron of mass mₑ on a circle of radius 1.40 Å.',
          solution: [
            'Sol. The ring model places the electron\u2019s mass at radius r: I = mₑr².',
            'Now, insert the pinned geometry: I = 9.1093837015 × 10⁻³¹ kg × (1.40 × 10⁻¹⁰ m)² = 9.1093837015 × 10⁻³¹ × 1.96 × 10⁻²⁰.',
            'Hence I = 1.7854 × 10⁻⁵⁰ kg m² (pinned register) — the benzene ladder\u2019s scale-setting number.',
          ],
          answer: 'I = mₑr² = 1.7854 × 10⁻⁵⁰ kg m².',
        },
        {
          q: 'Pour benzene\u2019s six π electrons onto the ring ladder and name the HOMO and the LUMO.',
          solution: [
            'Sol. Capacity: m = 0 holds 2 e⁻; the doubly degenerate ±1 pair holds 4 e⁻.',
            'Now, six electrons: 2 fill m = 0, the next 4 fill ±1 — every occupied rung is complete.',
            'Hence the census is a closed shell: HOMO = ±1, LUMO = ±2, with nothing half-filled anywhere.',
          ],
          answer: 'Closed shell: m = 0 (2 e⁻) + ±1 (4 e⁻); HOMO ±1, LUMO ±2.',
        },
        {
          q: 'Why is the m = 0 ring state non-degenerate while every ±m pair is doubly degenerate?',
          solution: [
            'Sol. The energy reads E_m = m²ħ²/2I: it depends on m², so the states +m and −m always coincide.',
            'Now, for m = 0 there is only one state — no circulation, no second sense to flip.',
            'Hence m = 0 is non-degenerate (one orbital, 2 e⁻ by spin) and each ±m pair is doubly degenerate (two orbitals, 4 e⁻).',
          ],
          answer: 'E ∝ m² makes +m and −m degenerate; m = 0 has no ± partner, so it stands alone.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'With I = 1.7854 × 10⁻⁵⁰ kg m², evaluate benzene\u2019s ring quantum E_ring = ħ²/2I in joules and in eV.',
          solution: [
            'Sol. Take ħ = 1.054571817 × 10⁻³⁴ J s, so ħ² = 1.1121 × 10⁻⁶⁸ J² s².',
            'Now, 2I = 3.5709 × 10⁻⁵⁰ kg m², and E_ring = ħ²/2I = 3.1144 × 10⁻¹⁹ J.',
            'Now, convert: 3.1144 × 10⁻¹⁹ / 1.602176634 × 10⁻¹⁹ ≈ 1.944 eV.',
            'Hence the register pins E_ring = 1.9448 eV — the ladder\u2019s unit for every benzene question.',
          ],
          answer: 'E_ring = ħ²/2I = 3.1144 × 10⁻¹⁹ J ≈ 1.9448 eV (pinned register).',
        },
        {
          q: 'From the pinned register, price benzene\u2019s HOMO–LUMO gap in eV and in wavelength, and place it against the observed bands.',
          solution: [
            'Sol. The census gives HOMO = ±1 and LUMO = ±2, so dE = (2² − 1²)E_ring = 3E_ring.',
            'Now, with E_ring = 1.9448 eV the pinned gap reads dE = 5.8316 eV.',
            'Now, convert to light: λ = 1239.842/5.8316 ≈ 212.5 nm.',
            'Hence the free ring lands between the observed strong band (203.5 nm) and the weak vibronic band (254 nm) — a model number, honestly labeled.',
          ],
          answer: 'dE = 3E_ring = 5.8316 eV → λ ≈ 212.5 nm, between the observed 203.5 / 254 nm bands.',
          figures: [{ caption: 'The benzene HOMO–LUMO arrow strip: ±1 full (4 e⁻) below, ±2 empty above, the 5.8316 eV gap arrow between, λ ≈ 212.5 nm.', svg: qchemNSolA() }],
        },
        {
          q: 'Build cyclobutadiene\u2019s census (4 π electrons) and state what the free ring predicts for the real molecule.',
          solution: [
            'Sol. Fill: m = 0 takes 2 e⁻; the doubly degenerate ±1 pair takes the remaining 2.',
            'Now, two electrons in two degenerate orbitals: Hund fills one per orbital — two unpaired spins.',
            'Hence the census is an open shell: the 4n signature, no closed-shell stability.',
            'So the model predicts instability, and the molecule\u2019s answer is distortion: square → rectangle, splitting ±1 and re-pairing the electrons.',
          ],
          answer: 'Open shell — m = 0 full, ±1 half-filled, 2 unpaired electrons; the square distorts to a rectangle.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: '[10]Annulene: ten CH segments of 1.40 Å each. Find r, E_ring and the HOMO–LUMO λ the free ring predicts.',
          solution: [
            'Sol. Unwind the perimeter: r = N × 1.40/(2π) = 14.0/6.2832 = 2.228 Å (pinned register).',
            'Now, I = mₑr², so E_ring([10]) = ħ²/2I = 0.7674 eV — the ladder densified as 1/r².',
            'Now, the census fills m = (10 − 2)/4 = 2, so dE = (2×2 + 1)E_ring = 5E_ring = 3.8369 eV.',
            'Hence λ = 1239.842/3.8369 ≈ 323.0 nm — a model prediction, honestly labeled (real [10] bond-alternates).',
          ],
          answer: 'r = 2.228 Å; E_ring = 0.7674 eV; dE = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm.',
          figures: [{ caption: 'The r ∝ N geometry: ten and fourteen 1.40 Å segments unwound onto circles of radius 2.228 Å and 3.119 Å — the bigger ring, the denser ladder.', svg: qchemNSolB() }],
        },
        {
          q: '[14]Annulene: repeat the census with N = 14 and quote the pinned gap and wavelength.',
          solution: [
            'Sol. r = 14 × 1.40/(2π) = 19.6/6.2832 = 3.119 Å — a bigger circle, a tighter ladder.',
            'Now, E_ring([14]) = ħ²/(2mₑr²) = 0.3916 eV (pinned register).',
            'Now, filled m = (14 − 2)/4 = 3, so dE = (2×3 + 1)E_ring = 7E_ring = 2.7414 eV.',
            'Hence λ = 1239.842/2.7414 ≈ 452.3 nm — the visible edge, the carotenoid register.',
          ],
          answer: 'r = 3.119 Å; E_ring = 0.3916 eV; dE = 7E_ring = 2.7414 eV → λ ≈ 452.3 nm.',
        },
        {
          q: 'State the redder-with-length law for rings, and quote the three pinned wavelengths as its evidence.',
          solution: [
            'Sol. The gap reads dE = (2m+1)E_ring with E_ring = ħ²/2mₑr²: the gap falls as (2m+1)/r².',
            'Now, r grows with N (r = N × 1.40/2π) and m grows as (N−2)/4, but the 1/r² densification wins.',
            'Hence longer rings absorb redder: benzene 212.5 nm → [10] 323.0 nm → [14] 452.3 nm, the pinned ladder.',
          ],
          answer: 'dE ∝ (2m+1)/r² with r ∝ N: longer ring → smaller gap → redder λ (212.5 → 323.0 → 452.3 nm).',
          figures: [{ caption: 'The pinned λ ladder as chips: 212.5 → 323.0 → 452.3 nm, each step a smaller gap on a bigger ring.', svg: qchemNSolD() }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Prove that a cyclic π ring with N = 4n + 2 electrons closes its shell, and quote the filled m for N = 6, 10, 14.',
          solution: [
            'Sol. The capacity through rung m is C(m) = 2 + 4m: the non-degenerate 0 plus m doubly-degenerate pairs.',
            'Now, set C(m) = N = 4n + 2: it solves exactly at m = (N − 2)/4 = n, an integer — the top filled rung is complete.',
            'Hence N = 6 → m = 1, N = 10 → m = 2, N = 14 → m = 3: closed shells all, the 4n+2 census.',
          ],
          answer: 'N = 4n+2 closes the shell at filled m = (N−2)/4 = n: 1, 2, 3 for benzene, [10], [14].',
        },
        {
          q: 'Count the orbitals that hold [10]annulene\u2019s ten π electrons, and write its census line with gap and wavelength.',
          solution: [
            'Sol. States: m = 0 (one orbital) + ±1 (two) + ±2 (two) = five orbitals.',
            'Now, five orbitals × two spins = 10 electrons exactly: [10] is a closed shell, HOMO ±2, LUMO ±3.',
            'Hence dE = (3² − 2²)E_ring = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm (pinned register).',
          ],
          answer: '10 e⁻ = 2 + 4 + 4 across five orbitals: closed shell, HOMO ±2, LUMO ±3; dE = 5E_ring = 3.8369 eV → λ ≈ 323.0 nm.',
          figures: [{ caption: 'The [10] census strip: m = 0 (2e⁻), ±1 (4e⁻), ±2 (4e⁻) all full — ten electrons in five orbitals, LUMO ±3 empty.', svg: qchemNSolC() }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Prove the 4n open-shell theorem: any cyclic π census with N = 4n electrons half-fills its top rung. Then read cyclobutadiene as the n = 1 case.',
          solution: [
            'Sol. For N = 4n, the fully filled rungs through m = n − 1 hold C(n−1) = 2 + 4(n−1) = 4n − 2 electrons.',
            'Now, two electrons remain for the doubly degenerate ±n pair — one per orbital, two unpaired spins: an open shell, always.',
            'Hence the census splits the series: N = 4n + 2 closes (aromatic register), N = 4n cannot (antiaromatic register).',
            'Now, cyclobutadiene is n = 1: m = 0 full, ±1 half-filled — and the molecule escapes by distorting square → rectangle, splitting the pair.',
          ],
          answer: 'N = 4n always leaves 2 electrons for a degenerate ±n pair → open shell; cyclobutadiene is the n = 1 case, resolved by distortion.',
        },
        {
          q: 'Verify the gap-closure law numerically on the pinned register: check dE([14])/dE([10]) against the law\u2019s own (2m+1)/r² prediction.',
          solution: [
            'Sol. Left side, from the register: dE14/dE10 = 2.7414/3.8369 = 0.7145.',
            'Now, the law predicts (2×3+1)/(2×2+1) × (r10/r14)² = (7/5) × (2.228/3.119)².',
            'Now, (2.228/3.119)² = 0.5103, and 1.4 × 0.5103 = 0.7144.',
            'Hence 0.7145 against 0.7144 — agreement to 0.02 percent: dE = (2m+1)ħ²/2mₑr² is the whole law, verified on the engine\u2019s own numbers.',
          ],
          answer: '0.7145 vs 0.7144 — the (2m+1)/r² gap-closure law verified to 0.02% on the pinned register.',
        },
      ] },
    ] },
  ],
}
