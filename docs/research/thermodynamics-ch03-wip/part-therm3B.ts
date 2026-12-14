import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 3.2 'Quality and the Steam Tables'
 * Thermodynamics ch.3 'Properties of Pure Substances' (compact retry,
 * wave 2). The wave-1 spec file was absent at launch; the reconstructed
 * contract is docs/research/thermodynamics-ch03-wip/spec-therm3B.md and
 * the three chapter-1 exemplar parts (seats A, B and C) were read before
 * writing, voice and engine pattern alike.
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch03-wip/pin_check_thermo3.py (93/93 GREEN
 * before prose), which shares the table bank of pin_check_therm03.py
 * (seat A, 57/57) VERBATIM — one book, one table census, zero digit drift.
 * STUDY-NEVER-REPRODUCE: every figure, illustration, quiz item and exercise
 * below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c3B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f3B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r3B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm3B SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm3BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c3B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3B(x)}" y="${r3B(y)}" font-family="${f3B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c3B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(x2)}" y2="${r3B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm3BDot = (x: number, y: number, color = c3B.ink, r = 3.5): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${color}"/>`

const therm3BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm3BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm3BArrow = (x1: number, y1: number, x2: number, y2: number, color = c3B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm3BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r3B(x2)},${r3B(y2)} ${r3B(bx + px * 4.5)},${r3B(by + py * 4.5)} ${r3B(bx - px * 4.5)},${r3B(by - py * 4.5)}" fill="${color}"/>`
}

const therm3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the quality lever on a tie-line */
const therm3BFig1 = (): string => {
  const p: string[] = []
  // the tie-line from saturated liquid (x=0) to saturated vapour (x=1)
  p.push(therm3BTxt(300, 30, 'THE QUALITY LEVER: ONE TIE-LINE, ONE NUMBER', 12.5, c3B.tealInk, 'middle', '700'))
  p.push(therm3BLine(60, 140, 540, 140, c3B.ink, 2.8))
  // endpoints
  p.push(therm3BDot(60, 140, c3B.green, 5))
  p.push(therm3BTxt(60, 166, 'saturated liquid', 11.5, c3B.green, 'middle', '700'))
  p.push(therm3BTxt(60, 184, 'x = 0  (vf = 0.001061 m³/kg)', 11, c3B.mid))
  p.push(therm3BDot(540, 140, c3B.red, 5))
  p.push(therm3BTxt(540, 166, 'saturated vapour', 11.5, c3B.red, 'middle', '700'))
  p.push(therm3BTxt(540, 184, 'x = 1  (vg = 0.8857 m³/kg)', 11, c3B.mid))
  // the state dot at x = 0.25 (position: 60 + 0.25*480 = 180)
  p.push(therm3BDot(180, 140, c3B.orange, 6))
  p.push(therm3BRrect(120, 92, 122, 30, 6, c3B.panel, c3B.orange, 2.2))
  p.push(therm3BTxt(181, 112, 'state: x = 0.25', 12, c3B.orange, 'middle', '700'))
  // lever arms
  p.push(therm3BLine(60, 226, 180, 226, c3B.amber, 2.4))
  p.push(therm3BTxt(120, 244, 'arm (1−x) = 0.75 of the mass is liquid', 11, c3B.amber, 'middle'))
  p.push(therm3BLine(180, 226, 540, 226, c3B.teal, 2.4))
  p.push(therm3BTxt(360, 244, 'arm x = 0.25 of the mass is vapour', 11, c3B.teal, 'middle'))
  p.push(therm3BTxt(300, 272, 'v = (1−x)·vf + x·vg  — the lever rule: every intensive property splits the same way', 12, c3B.tealInk))
  return therm3BSvg(600, 292, 'The quality lever: a two-phase state sits on the tie-line between saturated liquid and saturated vapour, and x places it', p)
}

/* Fig 2 — the table family census */
const therm3BFig2 = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(380, 28, 'THE FOUR TABLES AND THE REGIONS THEY READ', 12.5, c3B.tealInk, 'middle', '700'))
  const cards: Array<{ x: number; head: string; l1: string; l2: string; l3: string; c: string }> = [
    { x: 16, head: 'SATURATION, BY T', l1: 'rows are temperatures', l2: 'gives Psat, vf, vg, hf,', l3: 'hfg, hg at each T', c: c3B.green },
    { x: 204, head: 'SATURATION, BY P', l1: 'rows are pressures', l2: 'gives Tsat, vf, vg, hf,', l3: 'hfg, hg at each P', c: c3B.green },
    { x: 392, head: 'SUPERHEATED', l1: 'rows are (P, T) pairs', l2: 'gives v, u, h, s beyond', l3: 'the saturated-vapour edge', c: c3B.orange },
    { x: 580, head: 'COMPRESSED LIQUID', l1: 'rows are (P, T) pairs', l2: 'gives v, u, h, s below', l3: 'the saturated-liquid edge', c: c3B.amber },
  ]
  for (const card of cards) {
    p.push(therm3BRrect(card.x, 48, 172, 108, 10, c3B.panel, card.c, 2.2))
    p.push(therm3BTxt(card.x + 86, 72, card.head, 12, card.c, 'middle', '700'))
    p.push(therm3BTxt(card.x + 86, 94, card.l1, 11, c3B.tealInk))
    p.push(therm3BTxt(card.x + 86, 114, card.l2, 11, c3B.tealInk))
    p.push(therm3BTxt(card.x + 86, 134, card.l3, 11, c3B.tealInk))
  }
  // the handshake between the two saturation tables
  p.push(therm3BLine(102, 160, 290, 186, c3B.teal, 2))
  p.push(therm3BLine(290, 160, 102, 186, c3B.teal, 2))
  p.push(therm3BTxt(196, 206, 'one dome crossing, two doors:  Tsat at 100 kPa = 99.63 °C  ↔  Psat at 100 °C = 101.42 kPa', 11.5, c3B.teal))
  // the region ladder
  p.push(therm3BLine(102, 228, 666, 228, c3B.sep, 1.6))
  p.push(therm3BTxt(384, 250, 'read left to right:  compressed liquid  →  saturated mixture (x lives here)  →  superheated vapour', 11.5, c3B.mid))
  return therm3BSvg(768, 268, 'The four steam-table families: two saturation tables in handshake, the superheated and compressed-liquid tables on either side', p)
}

/* Fig 3 — the interpolation chord */
const therm3BFig3 = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(320, 28, 'INTERPOLATION: WALK THE CHORD BETWEEN TWO PINNED ROWS', 12.5, c3B.tealInk, 'middle', '700'))
  // rows
  p.push(therm3BLine(70, 90, 250, 90, c3B.green, 2.2))
  p.push(therm3BTxt(64, 94, 'row 1 (T₁)', 11.5, c3B.green, 'end'))
  p.push(therm3BLine(70, 210, 250, 210, c3B.red, 2.2))
  p.push(therm3BTxt(64, 214, 'row 2 (T₂)', 11.5, c3B.red, 'end'))
  // the true curve (bends below the chord)
  p.push(`<path d="M 250 90 C 330 118, 420 165, 520 210" fill="none" stroke="${c3B.mid}" stroke-width="2" stroke-dasharray="5 4"/>`)
  p.push(therm3BTxt(508, 196, 'the true property curve', 11, c3B.mid, 'end'))
  // the chord
  p.push(therm3BLine(250, 90, 520, 210, c3B.amber, 2.4))
  p.push(therm3BTxt(392, 130, 'the chord (what the arithmetic walks)', 11.5, c3B.amber, 'start'))
  // interpolated point on the chord at mid-fraction: (250+520)/2, (90+210)/2 = (385, 150)
  p.push(therm3BDot(385, 150, c3B.orange, 5.5))
  p.push(therm3BTxt(398, 152, 'your interpolated value', 11.5, c3B.orange, 'start', '700'))
  // target fraction marker
  p.push(therm3BLine(385, 150, 385, 236, c3B.sep, 1.6, '4 3'))
  p.push(therm3BTxt(385, 252, 'the target T sits between the rows — at fraction f of the span', 11.5, c3B.tealInk))
  p.push(therm3BTxt(320, 276, 'y = y₁ + f·(y₂ − y₁)   — honest for v, u, h, s; respect Psat (it curves)', 12, c3B.tealInk))
  return therm3BSvg(640, 292, 'Linear interpolation: the chord between two pinned table rows, with the true curve bending away', p)
}

/* Fig 4 — the region-test flowchart */
const therm3BFig4 = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(380, 28, 'THE REGION TESTS: THREE QUESTIONS IN, THREE VERDICTS OUT', 12.5, c3B.tealInk, 'middle', '700'))
  // the state chip
  p.push(therm3BRrect(300, 48, 160, 40, 8, c3B.panel, c3B.ink, 2.2))
  p.push(therm3BTxt(380, 66, 'a state arrives:', 11.5, c3B.tealInk))
  p.push(therm3BTxt(380, 82, '(P, T)  or  (T, v)  or  (P, x)', 11.5, c3B.tealInk, 'middle', '700'))
  // tests down the middle
  p.push(therm3BArrow(380, 88, 380, 116, c3B.ink, 2.2))
  const tests: Array<{ y: number; t: string; c: string }> = [
    { y: 132, t: 'test 1: compare T with Tsat at the given P', c: c3B.green },
    { y: 162, t: 'test 2: compare v with vf..vg at the given P', c: c3B.green },
    { y: 192, t: 'test 3: compare P with Psat at the given T', c: c3B.green },
  ]
  for (const test of tests) {
    p.push(therm3BRrect(170, test.y - 15, 420, 26, 7, c3B.paper, test.c, 1.8))
    p.push(therm3BTxt(380, test.y + 3, test.t, 11.5, c3B.tealInk))
  }
  p.push(therm3BArrow(380, 212, 380, 236, c3B.ink, 2.2))
  // verdicts
  p.push(therm3BRrect(20, 244, 220, 40, 8, c3B.panel, c3B.amber, 2.2))
  p.push(therm3BTxt(130, 260, 'T < Tsat  (or v < vf):', 11, c3B.amber, 'middle', '700'))
  p.push(therm3BTxt(130, 276, 'COMPRESSED LIQUID', 11.5, c3B.amber, 'middle', '700'))
  p.push(therm3BRrect(270, 244, 220, 40, 8, c3B.panel, c3B.green, 2.2))
  p.push(therm3BTxt(380, 260, 'vf < v < vg  (T = Tsat):', 11, c3B.green, 'middle', '700'))
  p.push(therm3BTxt(380, 276, 'SATURATED MIXTURE — x defined', 11.5, c3B.green, 'middle', '700'))
  p.push(therm3BRrect(520, 244, 220, 40, 8, c3B.panel, c3B.red, 2.2))
  p.push(therm3BTxt(630, 260, 'T > Tsat  (or v > vg):', 11, c3B.red, 'middle', '700'))
  p.push(therm3BTxt(630, 276, 'SUPERHEATED VAPOUR', 11.5, c3B.red, 'middle', '700'))
  return therm3BSvg(760, 300, 'The region tests: compare the state with the saturation line and the verdict names the table to open', p)
}

/* Fig 5 — the converging ladders */
const therm3BFig5 = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(380, 28, 'THE DOME CLOSES: vf RISES, vg FALLS, BOTH MEET AT vc', 12.5, c3B.tealInk, 'middle', '700'))
  // T axis 0..200 C maps x 90..660; v (log-ish compressed axis) 0..13 maps y 230..50
  const xOf = (t: number) => 90 + (t / 200) * 570
  const yOf = (v: number) => 230 - (v / 13) * 180
  p.push(therm3BLine(90, 40, 90, 230, c3B.ink, 2.4))
  p.push(therm3BLine(90, 230, 680, 230, c3B.ink, 2.4))
  p.push(therm3BTxt(70, 34, 'v m³/kg', 11, c3B.ink, 'start'))
  p.push(therm3BTxt(688, 244, 'T °C', 11, c3B.ink, 'start'))
  for (const t of [50, 100, 150, 200]) {
    p.push(therm3BLine(xOf(t), 230, xOf(t), 236, c3B.ink, 1.6))
    p.push(therm3BTxt(xOf(t), 250, `${t}`, 11, c3B.mid))
  }
  // vg ladder points: 12.03 at 50C, 1.6720 at 100C, 0.3928 at 150C
  const vgPts: Array<[number, number, string]> = [[50, 12.03, '12.03'], [100, 1.6720, '1.672'], [150, 0.3928, '0.393']]
  p.push(`<path d="M ${xOf(50)} ${r3B(yOf(12.03))} C ${xOf(80)} ${r3B(yOf(5))}, ${xOf(110)} ${r3B(yOf(1.6))}, ${xOf(150)} ${r3B(yOf(0.3928))}" fill="none" stroke="${c3B.red}" stroke-width="2.6"/>`)
  for (const [t, v, s] of vgPts) {
    p.push(therm3BDot(xOf(t), yOf(v), c3B.red, 4.5))
    p.push(therm3BTxt(xOf(t) + 8, yOf(v) - 6, `vg ${s}`, 10.5, c3B.red, 'start'))
  }
  // vf ladder points: 1.0121, 1.0291, 1.043, 1.0905 (all e-3)
  const vfPts: Array<[number, number]> = [[50, 1.0121e-3], [100, 1.043e-3], [150, 1.0905e-3]]
  for (const [t, v] of vfPts) p.push(therm3BDot(xOf(t), yOf(v), c3B.green, 4.5))
  p.push(therm3BTxt(xOf(60), yOf(1.0121e-3) + 14, 'vf ladder: 0.001012 → 0.001043 → 0.001091 (a near-flat line)', 10.5, c3B.green, 'start'))
  // critical point marker
  p.push(therm3BRrect(xOf(200) - 70, 44, 176, 44, 8, c3B.panel, c3B.orange, 2.2))
  p.push(therm3BTxt(xOf(200) + 18, 60, 'the critical point', 11.5, c3B.orange, 'middle', '700'))
  p.push(therm3BTxt(xOf(200) + 18, 78, '373.95 °C, 22.064 MPa, vc = 0.003155', 10.5, c3B.orange))
  p.push(therm3BTxt(384, 272, 'the gap 11900× → 360× → 1: quality has less and less to lever as the dome shuts', 11.5, c3B.tealInk))
  return therm3BSvg(768, 288, 'The converging ladders: saturated-liquid volume nearly flat, saturated-vapour volume collapsing, both meeting at the critical point', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (r3B-prefixed builders, embedded in exercises)     */
/* ------------------------------------------------------------------ */

/* Sol panel — the tank split (0.5 m3, 4 kg at 200 kPa, x = 0.140) */
const r3BSolTank = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(240, 26, '0.5 m³ TANK, 4 kg AT 200 kPa: THE SPLIT THE LEVER RULE PRICES', 11.5, c3B.tealInk, 'middle', '700'))
  // tank
  p.push(therm3BRect(60, 44, 360, 130, c3B.paper, c3B.ink, 2.4))
  // liquid layer at the bottom (0.73% of height)
  p.push(therm3BRect(62, 171, 356, 1.5, c3B.green, c3B.green, 1))
  p.push(therm3BArrow(300, 176, 410, 200, c3B.green, 2))
  p.push(therm3BTxt(414, 204, 'liquid layer: 3.44 kg', 11, c3B.green, 'start'))
  p.push(therm3BTxt(414, 220, 'V_liq = 0.00365 m³ (0.73%)', 11, c3B.green, 'start'))
  // vapour space
  p.push(therm3BTxt(240, 90, 'vapour space: 0.560 kg', 11.5, c3B.red, 'middle', '700'))
  p.push(therm3BTxt(240, 108, 'V_vap = 0.496 m³ (99.3%)', 11.5, c3B.red))
  for (const [dx, dy] of [[110, 70], [150, 95], [200, 66], [250, 88], [300, 72], [180, 118], [330, 100]]) {
    p.push(therm3BDot(dx, dy, c3B.sep, 2.5))
  }
  p.push(therm3BTxt(240, 152, 'x = 0.140 → 86% of the MASS is liquid, yet the liquid fills 0.73% of the VOLUME', 11, c3B.tealInk))
  return therm3BSvg(640, 236, 'The tank split: vapour owns almost the whole volume while liquid owns most of the mass', p)
}

/* Sol panel — the superheat trick (150 C, v = 0.5 beyond vg = 0.3928) */
const r3BSolDome = (): string => {
  const p: string[] = []
  // tie-line at 150 C: vf 0.0010905 to vg 0.3928 maps x 80..420 (log-ish linear on v 0..0.55)
  const xOf = (v: number) => 80 + (v / 0.55) * 340
  p.push(therm3BTxt(310, 26, 'T = 150 °C: THE STATE THAT WALKS OFF THE END OF THE TIE-LINE', 11.5, c3B.tealInk, 'middle', '700'))
  p.push(therm3BLine(xOf(0), 120, xOf(0.3928), 120, c3B.ink, 2.8))
  p.push(therm3BDot(xOf(0.0010905), 120, c3B.green, 4.5))
  p.push(therm3BTxt(xOf(0.0010905) + 6, 140, 'vf = 0.0010905 (x = 0)', 10.5, c3B.green, 'start'))
  p.push(therm3BDot(xOf(0.3928), 120, c3B.red, 4.5))
  p.push(therm3BTxt(xOf(0.3928) - 6, 140, 'vg = 0.3928 (x = 1)', 10.5, c3B.red, 'end'))
  // the state at v = 0.5 — beyond the end
  p.push(therm3BDot(xOf(0.5), 120, c3B.orange, 6))
  p.push(therm3BArrow(xOf(0.3928) + 14, 108, xOf(0.5) - 6, 108, c3B.orange, 2.2))
  p.push(therm3BTxt(xOf(0.5), 96, 'your state: v = 0.5 m³/kg', 11.5, c3B.orange, 'middle', '700'))
  p.push(therm3BTxt(310, 180, 'the lever rule forced past the end: x = (0.5 − 0.0010905)/(0.3928 − 0.0010905) = 1.27', 11.5, c3B.tealInk))
  p.push(therm3BTxt(310, 202, 'x > 1 is not a mistake — it is the verdict: the state is a SUPERHEATED VAPOUR', 12, c3B.red, 'middle', '700'))
  return therm3BSvg(620, 222, 'The superheat trick: a state past the saturated-vapour end returns x greater than one', p)
}

/* Sol panel — the u/h closure bars (h = u + P*v at 200 kPa, x = 0.140) */
const r3BSolBars = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(280, 26, 'THE FIRST LAW CLOSES ON THE TANK STATE: h = u + P·v', 11.5, c3B.tealInk, 'middle', '700'))
  // bar 1: h = 813.2 (full height 160 px for 813.2 kJ/kg)
  const hPx = (v: number) => (v / 813.2) * 150
  p.push(therm3BRect(90, 220 - hPx(813.2), 90, hPx(813.2), c3B.orange, c3B.orange, 1.6))
  p.push(therm3BTxt(135, 236, 'h = 813.2', 12, c3B.orange, 'middle', '700'))
  p.push(therm3BTxt(135, 252, 'kJ/kg', 10, c3B.mid))
  // bar 2: u = 788.2
  p.push(therm3BRect(240, 220 - hPx(788.2), 90, hPx(788.2), c3B.teal, c3B.teal, 1.6))
  p.push(therm3BTxt(285, 236, 'u = 788.2', 12, c3B.teal, 'middle', '700'))
  p.push(therm3BTxt(285, 252, 'kJ/kg', 10, c3B.mid))
  // bar 3: P*v = 25.0
  p.push(therm3BRect(390, 220 - hPx(25.0), 90, hPx(25.0), c3B.amber, c3B.amber, 1.6))
  p.push(therm3BTxt(435, 190, 'P·v = 25.0', 12, c3B.amber, 'middle', '700'))
  p.push(therm3BTxt(435, 236, 'flow energy', 10.5, c3B.mid))
  // the equation
  p.push(therm3BTxt(280, 286, 'u = uf + x·(ug − uf) = 504.50 + 0.140×(2529.56 − 504.50) = 788.2', 11.5, c3B.tealInk))
  p.push(therm3BTxt(280, 306, 'check: h − P·v = 813.2 − 200×0.125 = 788.2 — closed to table rounding', 11.5, c3B.teal))
  return therm3BSvg(560, 322, 'The closure bars: enthalpy 813.2 splits into internal energy 788.2 plus flow energy 25.0', p)
}

/* Sol panel — the 90 C interpolation pair */
const r3BSolChord = (): string => {
  const p: string[] = []
  p.push(therm3BTxt(320, 26, 'THE 90 °C CHORD PAIR: A CURVED PROPERTY AND A STRAIGHT ONE', 11.5, c3B.tealInk, 'middle', '700'))
  // Psat panel: rows 47.4 and 101.42 map y 120..220
  const yP = (v: number) => 220 - ((v - 40) / 70) * 100
  p.push(therm3BTxt(150, 52, 'Psat (curved)', 11.5, c3B.red, 'middle', '700'))
  p.push(therm3BDot(110, yP(47.4), c3B.green, 4.5))
  p.push(therm3BTxt(122, yP(47.4) + 4, '80 °C row: 47.4', 10.5, c3B.green, 'start'))
  p.push(therm3BDot(230, yP(101.42), c3B.red, 4.5))
  p.push(therm3BTxt(242, yP(101.42) + 4, '100 °C row: 101.42', 10.5, c3B.red, 'start'))
  p.push(therm3BLine(110, yP(47.4), 230, yP(101.42), c3B.amber, 2.2))
  // the true curve below the chord: passes through 70.183 at 90C (x=170)
  const yT = yP(70.183)
  p.push(`<path d="M 110 ${r3B(yP(47.4))} C 140 ${r3B(yP(58))}, 170 ${r3B(yT)}, 230 ${r3B(yP(101.42))}" fill="none" stroke="${c3B.mid}" stroke-width="2" stroke-dasharray="5 4"/>`)
  p.push(therm3BDot(170, yP(74.41), c3B.orange, 5))
  p.push(therm3BTxt(182, yP(74.41) - 8, 'chord: 74.41 (+6.02%)', 11, c3B.orange, 'start', '700'))
  p.push(therm3BDot(170, yT, c3B.teal, 5))
  p.push(therm3BTxt(182, yT + 14, 'true row: 70.183', 11, c3B.teal, 'start'))
  // vf panel: rows 1.0291 and 1.043 (e-3) — nearly straight
  p.push(therm3BTxt(490, 52, 'vf (straight)', 11.5, c3B.green, 'middle', '700'))
  const yV = (v: number) => 220 - ((v - 1.025e-3) / 0.03e-3) * 100
  p.push(therm3BDot(430, yV(1.0291e-3), c3B.green, 4.5))
  p.push(therm3BTxt(442, yV(1.0291e-3) + 4, 'row: 0.0010291', 10.5, c3B.green, 'start'))
  p.push(therm3BDot(550, yV(1.043e-3), c3B.red, 4.5))
  p.push(therm3BTxt(430, yV(1.043e-3) - 10, 'row: 0.0010430', 10.5, c3B.red, 'start'))
  p.push(therm3BLine(430, yV(1.0291e-3), 550, yV(1.043e-3), c3B.amber, 2.2))
  p.push(therm3BDot(490, yV(1.03605e-3), c3B.orange, 5))
  p.push(therm3BTxt(502, yV(1.03605e-3) - 8, 'chord: 0.00103605 (+0.005%)', 10.5, c3B.orange, 'start', '700'))
  p.push(therm3BTxt(320, 258, 'same chord, different honesty: liquid lines interpolate; saturation pressures demand respect', 11.5, c3B.tealInk))
  return therm3BSvg(640, 274, 'The 90 C interpolation pair: Psat overshoots 6 percent on the chord while vf lands within 0.005 percent', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
export const lessonTherm3B: Lesson = {
  id: 'therm-quality-and-the-steam-tables',
  number: '3.2',
  title: 'Quality and the Steam Tables',
  concepts: [
    'quality (x)', 'saturated liquid', 'saturated vapour', 'the lever rule',
    'the saturation tables (T-based and P-based)', 'the superheated-vapour table',
    'linear interpolation', 'the compressed-liquid approximation',
  ],
  objectives: [
    'define quality x, state its range, and flag the states where it does not exist at all',
    'run the lever rule for v, u and h of any saturated liquid-vapour mixture and close the first law on it',
    'locate any state in the correct table region with the three region tests before opening a single table',
    'read the saturation tables both ways (by T and by P), verify each row internally, and interpolate with honest error bars',
    'apply the compressed-liquid approximations and say exactly when the pressure correction earns its keep',
  ],
  prerequisites: ['therm-saturation-dome-read-honestly', 'therm-closed-system-energy-balance'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'Where the Tables Begin: One Dome, Two Doors' },
    { kind: 'para', text: 'The previous lesson drew the saturation dome and taught you to name its three neighbourhoods. This lesson teaches the craft that pays for that vocabulary: reading the published tables fluently enough that any state can be pinned to numbers in under a minute. Four tables do the whole job, and each owns exactly one region. The two saturation tables describe the dome’s edge itself — one indexed by temperature, one by pressure, both carrying the same saturated-liquid and saturated-vapour columns (v_f, v_g, h_f, h_fg, h_g, and the u and s families beside them). The superheated table covers everything to the right of the saturated-vapour line; the compressed-liquid table covers everything to the left of the saturated-liquid line. Everything else in this lesson — quality, interpolation, the approximations — is bookkeeping that moves you between those tables honestly.' },
    { kind: 'figure', svg: therm3BFig2(), caption: 'The four-table census: two saturation tables in handshake over the dome’s edge, the superheated and compressed-liquid tables owning the flanks. Every state you will ever be handed lands in exactly one of these books.' },
    { kind: 'para', text: 'The two saturation tables are one fact wearing two indexes, and the handshake between them is the first habit to build. Look up the pressure row at 100 kPa and the temperature column answers Tsat = 99.63 °C; look up the temperature row at 100 °C and the pressure column answers Psat = 101.42 kPa. One dome crossing, two doors. The pressure-table row sits a whisker off the temperature-table row because 100 kPa is not exactly 101.42 kPa — and 101.42 kPa is itself only 0.094% above the standard atmosphere’s 101.325, which is precisely why "the boiling point at one atmosphere" and "100 °C" are the same sentence. When an exam hands you (P, T) both specified, the handshake is the test: compare T against Tsat@P and the region names itself.' },
    { kind: 'table', caption: 'The pinned saturation census, temperature-indexed — the rows this lesson reads aloud (properties per kg; v in m³/kg, h and u in kJ/kg, P in kPa)', head: ['T °C', 'Psat', 'vf ×10⁻³', 'vg', 'hf', 'hfg', 'hg', 'hfg check'], rows: [
      ['0.01', '0.6117', '1.000', '—', '0.00', '2500.9', '—', 'the triple-point row'],
      ['50', '12.35', '1.0121', '12.03', '209.34', '2381.9', '2591.3', '209.34 + 2381.9 = 2591.24 ✓'],
      ['80', '47.4', '1.0291', '—', '334.91', '—', '—', 'the compressed-liquid anchor'],
      ['100', '101.42', '1.043', '1.6720', '419.04', '2256.5', '2675.5', '419.04 + 2256.5 = 2675.54 ✓'],
      ['150', '476.16', '1.0905', '0.3928', '—', '2113.7', '—', 'the superheat-trick row'],
      ['200', '1554.9', '1.1565', '—', '—', '1939.8', '—', 'the ladder’s far end'],
    ] },
    { kind: 'para', text: 'Read that table the way its authors built it, because every row carries an internal audit. The columns obey h_g = h_f + h_fg to within the table’s rounding: at 50 °C the sum reads 2591.24 against a printed 2591.3, at 100 °C it reads 2675.54 against 2675.5. The same discipline closes the u columns: at 100 °C, u_g − u_f = 2506.0 − 418.94 = 2087.06, matching the printed u_fg = 2087.0 to a tenth. Run that audit once on any unfamiliar table and you have calibrated the whole page — a table whose rows close is a table you can interpolate inside with confidence, and a table whose rows do not is a table to replace. This is the thirty-second habit that separates a reader of steam tables from a user of them.' },
    { kind: 'para', text: 'Notice what the vf column is quietly saying. From the triple point to 200 °C the saturated-liquid volume grows only from 0.001000 to 0.0011565 m³/kg — a rise of 15.65% across two hundred degrees — while the vapour column collapses by two orders of magnitude in the same span (12.03 at 50 °C falls to 0.3928 by 150 °C). Liquids barely notice phase-change pressure; vapours are all volume. The near-flat liquid line is the loaded spring behind every compressed-liquid approximation later in this lesson, and the collapsing vapour line is why the dome’s width — and with it quality’s leverage — dies as the critical point approaches.' },
    { kind: 'callout', tone: 'insight', title: 'Why the tables carry this lesson’s whole exam register', text: 'GATE 2026 ME names "thermodynamic property charts and tables" and "properties of pure substances" in its Thermodynamics line, and FE Mechanical topic A opens with properties of pure substances. Every numerical question in that register routes through a table lookup, a quality computation or an interpolation — the three moves this lesson drills. The craft is worth one-minute-per-mark in the exam hall and pays for itself in every chapter that follows, because the Rankine cycle of chapter 9 is nothing but steam-table readings wearing a loop.' },

    { kind: 'heading', text: 'Quality: The One Number the Dome Owns' },
    { kind: 'para', text: 'Inside the dome — and only inside the dome — pressure and temperature stop being independent, and a new coordinate takes over. Quality x is the fraction of the mass that is vapour: x = m_vapour/(m_vapour + m_liquid), running from x = 0 at the saturated-liquid edge to x = 1 at the saturated-vapour edge. It is the dome’s own coordinate, and it exists nowhere else. A compressed liquid has no vapour to count; a superheated vapour has no liquid to count; ask for their quality and the honest answer is that the quantity is undefined, not zero and not one. Examiners exploit exactly this: the fastest marks on a two-phase question are lost by students who compute a "quality" of 1.27 or −0.08 without noticing the number is a verdict, not a value.' },
    { kind: 'callout', tone: 'definition', title: 'Quality (dryness fraction)', text: 'x = m_g/(m_f + m_g): the vapour mass fraction of a saturated liquid-vapour mixture, 0 ≤ x ≤ 1. The complement (1 − x) is the liquid mass fraction. Quality is defined only between v_f and v_g on a tie-line; outside the dome the quantity does not exist. Some references call x the dryness fraction — the drier the mixture, the larger x.' },
    { kind: 'derivation', title: 'The lever rule, earned from a mass balance', statement: 'A tank of mass m = m_f + m_g holds a saturated mixture at a state where the tables give vf and vg. Derive the mixture’s specific volume in terms of x.', steps: [
      { label: 'Split the volume by phase', explanation: 'The tank volume is the sum of what each phase occupies: m·v = m_f·vf + m_g·vg.', formula: 'm\\,v = m_f\\,v_f + m_g\\,v_g' },
      { label: 'Divide through by the total mass', explanation: 'Write m_f = (1 − x)m and m_g = x·m; dividing by m gives the mixture line.', formula: 'v = (1-x)\\,v_f + x\\,v_g' },
      { label: 'Factor into the lever form', explanation: 'Group the saturated-liquid term: v = vf + x·(vg − vf) = vf + x·vfg, where vfg = vg − vf is the property’s vaporization span.', formula: 'v = v_f + x\\,(v_g - v_f) = v_f + x\\,v_{fg}' },
      { label: 'Name the pattern', explanation: 'Nothing in the argument mentioned volume. The identical balance holds for u, h and s — every intensive property of the mixture is the same lever between its saturated-liquid and saturated-vapour values.' },
    ], result: 'v = vf + x·vfg (and u = uf + x·ufg, h = hf + x·hfg, s = sf + x·sfg) — one rule, four properties' },
    { kind: 'figure', svg: therm3BFig1(), caption: 'The quality lever: a tie-line from saturated liquid to saturated vapour with a state at x = 0.25. The lever arms carry the mass fractions, and the same lever serves v, u, h and s at once.' },
    { kind: 'para', text: 'The lever rule is at heart a counting argument, so run it once on counts before trusting it on properties. Seal 4 kg of water in a rigid tank with 3 kg liquid and 1 kg vapour. Then m = 4 kg and x = m_g/m = 1/4 = 0.25 — a quarter of the mass is vapour, and the vapour mass alone is x·m = 1 kg. Swap in the tables’ property columns and the same lever now prices the whole state: at 200 kPa the row gives vf = 0.001061 and vg = 0.8857 m³/kg, so a mixture at x = 0.25 would carry v = 0.001061 + 0.25 × (0.8857 − 0.001061) = 0.2222 m³/kg. One rule, no new physics — and the same three lines deliver u, h and s the moment the mixture needs them.' },
    { kind: 'list', marker: 'roman', items: [
      'Read the state: 4 kg total, 3 kg liquid, 1 kg vapour — the vapour fraction is the counting ratio x = 1/4 = 0.25, and the liquid complement is 0.75.',
      'Read the row: the 200 kPa pressure-table row opens with Tsat = 120.23 °C, vf = 0.001061 and vg = 0.8857 m³/kg — the lever’s two ends.',
      'Run the lever: v = 0.001061 + 0.25 × 0.884639 = 0.2222 m³/kg — the state’s volume card, priced from two table digits and one quality.',
      'Name the limits: x = 0.25 exists because vf < v < vg; push x past 1 and the "mixture" has walked off into the superheated table, as section 4’s trick will show.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Caution: quality is a region, not a ratio', text: 'The single most-common steam-table error in graded scripts is computing x = (v − vf)/(vg − vf) without first confirming vf < v < vg. A v below vf is a compressed liquid (the formula would return a negative "quality"); a v above vg is a superheated vapour (it returns a number above 1). Neither number is a quality — both are flags. Run the region tests of section 4 first, and only then reach for the lever.' },
    { kind: 'para', text: 'One more boundary deserves ink: the tables’ own edges. At x = 0 exactly, the state is saturated liquid and every property reads the liquid column; at x = 1 exactly, saturated vapour and the vapour column. Those edge states belong to the dome, and the dome’s tables serve them — but a state one epsilon beyond the edge belongs to the flank tables, where quality has no meaning. The habit that keeps scripts clean: whenever you write an x, write its provenance beside it — which row, which tests, which span — because a quality without a region is a number wearing a costume.' },

    { kind: 'heading', text: 'The Pressure Table Run: Tank-Scale Accounting' },
    { kind: 'para', text: 'Now run the lever rule at the scale it was built for: a real tank with real kilograms. The pinned pressure-table row at 200 kPa is this lesson’s workhorse, and it reads in full: Tsat = 120.23 °C, vf = 0.001061 m³/kg, vg = 0.8857 m³/kg, hf = 504.71 kJ/kg, hfg = 2201.9 kJ/kg, hg = 2706.7 kJ/kg. Verify it the section-1 way: hf + hfg = 504.71 + 2201.9 = 2706.61 against a printed 2706.7 — the row closes within rounding, so it may be trusted and interpolated inside. Derived columns follow by the definition of enthalpy: uf = hf − P·vf = 504.71 − 200 × 0.001061 = 504.50 kJ/kg, and ug = hg − P·vg = 2706.7 − 200 × 0.8857 = 2529.56 kJ/kg. Four digits in, the entire row is alive.' },
    { kind: 'table', caption: 'The pinned saturation census, pressure-indexed — the two rows this lesson’s tanks live on (v in m³/kg, h in kJ/kg)', head: ['P kPa', 'Tsat °C', 'vf ×10⁻³', 'vg', 'hf', 'hfg', 'hg', 'row check'], rows: [
      ['100', '99.63', '1.0432', '1.6940', '417.44', '2257.5', '2674.9', '417.44 + 2257.5 = 2674.94 ✓'],
      ['200', '120.23', '1.061', '0.8857', '504.71', '2201.9', '2706.7', '504.71 + 2201.9 = 2706.61 ✓'],
    ] },
    { kind: 'para', text: 'The workhorse tank: a rigid vessel of 0.5 m³ holds 4 kg of water at 200 kPa. Nothing is given but volume, mass and pressure — so the first move is the average specific volume, v = V/m = 0.5/4 = 0.125 m³/kg. The region test is immediate: 0.001061 < 0.125 < 0.8857, so the state sits inside the dome and quality exists. The lever rule delivers it: x = (0.125 − 0.001061)/(0.8857 − 0.001061) = 0.123939/0.884639 = 0.140101, call it 0.140. Four kilograms of water at 200 kPa are therefore 0.560 kg of vapour (x·m) and 3.44 kg of liquid — and from here the lesson’s best-kept secret falls out.' },
    { kind: 'para', text: 'Compute what each phase OCCUPIES, not just what it weighs. The vapour holds V_vap = m_g·vg = 0.560405 × 0.8857 = 0.496 m³ of the tank; the liquid holds V_liq = m_l·vf = 3.439595 × 0.001061 = 0.00365 m³. The two volumes sum to 0.5 m³ exactly — a built-in audit that catches any lever slip. Now read the shares: 86% of the mass is liquid, yet the liquid fills just 0.73% of the tank’s volume. The vapour, 14% of the mass, owns 99.3% of the room. This is the two-phase census in one sentence: mass lives downstairs, volume lives upstairs, and quality is the exchange rate between them. It is also why boiler drums carry steam separators — the "water" in a steam line is a mass-fraction statement, not a volume statement.' },
    { kind: 'para', text: 'Enthalpy completes the state. The lever rule on the enthalpy column reads h = hf + x·hfg = 504.71 + 0.140101 × 2201.9 = 813.2 kJ/kg — the mixture sits barely a fifth of the way up its vaporization span, which the small quality already told you. The internal energy follows from the definition: u = uf + x·(ug − uf) = 504.50 + 0.140101 × (2529.56 − 504.50) = 788.2 kJ/kg. And now the audit that proves the whole row consistent: h − P·v = 813.2 − 200 × 0.125 = 788.2 kJ/kg — the definition of enthalpy closes on the tank state to within table rounding, with P·v = 25.0 kJ/kg exactly (the average volume was engineered to be 0.125). Three routes — the lever on u, the lever on h, the definition of h — all land on the same state. That is what a verified row buys you.' },
    { kind: 'derivation', title: 'The ufg bridge: what the tables hide to save a column', statement: 'The pressure table prints hfg but not ufg. Show that ufg = hfg − P·vfg, and verify it on the 200 kPa row.', steps: [
      { label: 'Start from the definition of enthalpy', explanation: 'For each phase, h = u + P·v at the shared (T, P) of the saturation state.', formula: 'h = u + P\\,v' },
      { label: 'Subtract the two phases', explanation: 'The liquid and vapour rows give hg − hf = (ug − uf) + P·(vg − vf). The left side is hfg; the volume bracket is vfg.', formula: 'h_{fg} = u_{fg} + P\\,v_{fg}' },
      { label: 'Solve for the hidden column', explanation: 'Rearranged: ufg = hfg − P·vfg. Any table that prints h, v columns thereby prints u to within the page’s rounding.', formula: 'u_{fg} = h_{fg} - P\\,v_{fg}' },
      { label: 'Verify on the workhorse row', explanation: 'At 200 kPa: ufg = 2201.9 − 200 × 0.884639 = 2024.97 kJ/kg, against ug − uf = 2529.56 − 504.50 = 2025.06 — agreement to 0.09 kJ/kg, the table’s rounding noise. The bridge holds.', formula: '2201.9 - 200 \\times 0.884639 = 2024.97' },
    ], result: 'ufg = hfg − P·vfg = 2025.0 kJ/kg at 200 kPa (matching ug − uf = 2025.1 to rounding) — the tables are one property, not many' },
    { kind: 'para', text: 'The same lever machinery runs in reverse, and the reverse direction is where most exam questions actually live. Given h = 1500 kJ/kg at 200 kPa, the region tests say mixture (hf < h < hg), so the lever solves for quality instead of for the property: x = (1500 − 504.71)/2201.9 = 0.452014, call it 0.452. Then the volume card follows: v = 0.001061 + 0.452 × 0.884639 = 0.4009 m³/kg. Given v = 1.0 m³/kg at 100 °C instead, the temperature table’s row takes over: x = (1.0 − 0.001043)/(1.6720 − 0.001043) = 0.5978, and h = 419.04 + 0.5978 × 2256.5 = 1768 kJ/kg. Same rule, four properties, either unknown — which is why the lever rule is the only formula in this lesson worth memorizing cold.' },

    { kind: 'heading', text: 'The Region Tests: Naming the State Before Reading' },
    { kind: 'para', text: 'Every table disaster in a graded script begins one step earlier than the arithmetic: at the mis-named region. The discipline that prevents it costs three questions, and every state you will ever be handed surrenders to at least one of them. Test one: compare the given T with Tsat at the given P (the pressure table’s second column). Test two: compare the given v with vf and vg at the given P (or T). Test three: compare the given P with Psat at the given T (the temperature table’s first column). T below Tsat means compressed liquid; T above means superheated vapour; equality with the saturation line, or a v landing between vf and vg, means the dome — where quality lives and the saturation tables answer everything.' },
    { kind: 'figure', svg: therm3BFig4(), caption: 'The region-test flowchart: a state arrives as (P, T), (T, v) or (P, x); one comparison against the saturation line names the region and therefore the table. The tests are ordered — the cheapest comparison first.' },
    { kind: 'para', text: 'Run the tests on the workhorse pressure to fix the pattern. Water at 200 kPa and 100 °C: T = 100 sits below Tsat = 120.23, so the state is a compressed liquid (subcooled, in refrigeration dialect) — it wants the compressed-liquid section’s approximations, not the dome. Water at 200 kPa and 150 °C: 150 > 120.23, superheated vapour — the superheated table’s (P, T) grid takes over. Water at exactly 120.23 °C and 200 kPa: on the saturation line, any v between vf and vg is legal and quality describes where. Three temperatures, three regions, one row of a table — and no arithmetic at all. The tests are that cheap; skipping them is how a 0.5 m³/kg liquid gets priced as if it were vapour.' },
    { kind: 'para', text: 'The superheat trick is the region test wearing a disguise, and it appears on papers constantly. A state is specified as T = 150 °C with v = 0.5 m³/kg — temperature and volume, no pressure. Reach for the temperature table at 150 °C: vf = 0.0010905, vg = 0.3928 m³/kg. The given v = 0.5 exceeds vg — the state sits beyond the saturated-vapour end of the tie-line, so it is a superheated vapour and no quality exists. If you force the lever rule anyway, it convicts itself: x = (0.5 − 0.0010905)/(0.3928 − 0.0010905) = 1.27, and x > 1 is the flag. The number 1.27 is not a quality; it is the dome telling you the state has left. The correct next move is the superheated table at 150 °C, hunting the pressure whose v column matches 0.5.' },
    { kind: 'para', text: 'The superheated table itself is a grid, and reading it is a two-key lookup: pick the pressure block, then march across the temperature row. The pinned rows for this book’s census sit at (0.1 MPa, 200 °C) with v = 2.172 m³/kg and h = 2875.3 kJ/kg, and at (1 MPa, 200 °C) with v = 0.2060 m³/kg and h = 2828.3 kJ/kg. Two things to notice as you read them. First, the region check is built in: at 0.1 MPa the saturation temperature is 99.63 °C, so a 200 °C row is deep in superheat — and the volume has climbed from the saturated 1.6940 to 2.172 m³/kg, a factor of 1.28, as the ideal-gas behaviour takes hold. Second, the same temperature at ten times the pressure lands at v = 0.2060 — the pressure squeeze working on the same gas. The grid’s two keys are independent, and the entries between rows belong to the interpolation craft of section 6.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the superheated table begins at the saturated-vapour row', text: 'The first row of every superheated block is the saturated-vapour state at that pressure — for 0.1 MPa that is Tsat = 99.63 °C with v = 1.6940 and h = 2674.9. Reading a superheat entry without subtracting the saturation row’s baseline silently inflates the "superheat" you report. Superheat is a climb FROM the dome’s edge, not a height above sea level; at 0.1 MPa and 200 °C the climb is h = 2875.3 against the edge’s 2674.9.' },
    { kind: 'para', text: 'The same three tests close the loop on the counting census of section 2. A state declared as (200 kPa, x = 0.140) hands you the region by fiat — the dome, third door — and the lever rule runs forward without tests. A state declared as (120.23 °C, 200 kPa) is on the line, and the tables alone cannot say where between vf and vg without one more datum: a volume, a quality, an enthalpy — any one lever coordinate. That is the state postulate of chapter 1 running at full power inside the dome: two independent intensives fix a simple compressible state, but on the tie-line the two given intensives collapse into one, so the second datum must be a quality-family coordinate or the state is under-specified. Examiners love that gap; now it cannot surprise you.' },
    { kind: 'heading', text: 'The Compressed Liquid: The Honest Approximations' },
    { kind: 'para', text: 'Left of the dome the compressed-liquid table is thin, sparse and — in most examinations — absent altogether. The craft that replaces it rests on one observation the vf ladder already made: the saturated-liquid line is nearly flat. From 25 °C (vf = 0.001003 m³/kg) to 100 °C (vf = 0.001043) the liquid grows four percent; pressure, meanwhile, barely moves it at all, because liquids are stiff — water’s bulk modulus runs near 2.2 × 10⁶ kPa, so even two megapascals of extra squeeze shrinks the volume by a fraction in the hundred-thousandths. One kilogram of saturated liquid at 25 °C therefore fills 1.003 L, and at 100 °C fills 1.043 L: the millilitre rule, one litre per kilogram, honest from the kitchen to the boiler feed pump.' },
    { kind: 'para', text: 'The volume approximation follows directly: a compressed liquid at (P, T) carries v ≈ vf at the same T, taken from the saturation table — the pressure row is ignored because the liquid line barely notices it. For water at 200 kPa and 80 °C the answer is v ≈ 0.0010291 m³/kg, straight off the 80 °C row, and the true compressed-liquid table would differ in the fifth decimal (the isothermal squeeze (200 − 47.4)/2.2 × 10⁶ is 0.007% — a number no engineering drawing can express). Where the approximation earns its keep is in the mass-and-volume bookkeeping of feedwater: a pump sized on vf@T is sized right.' },
    { kind: 'derivation', title: 'The pressure-corrected enthalpy: when hf@T needs a rider', statement: 'Show that the compressed-liquid enthalpy is h(P, T) ≈ hf at the same T, plus a correction vf·(P − Psat@T), and say when the correction matters.', steps: [
      { label: 'Write the exact differential of h', explanation: 'For a simple compressible substance, dh = T ds + v dP; along an isotherm the T ds term vanishes and enthalpy moves only through v dP.', formula: 'dh = T\\,ds + v\\,dP' },
      { label: 'Integrate along the isotherm', explanation: 'From the saturation state (Psat@T, hf@T) up to the state pressure P, with v treated as the nearly constant vf@T:', formula: 'h(P, T) \\approx h_{f@T} + v_{f@T}\\,(P - P_{sat@T})' },
      { label: 'Size the correction', explanation: 'At 200 kPa and 80 °C: the correction is 0.0010291 × (200 − 47.4) = 0.157 kJ/kg against hf = 334.91 — 0.05% of the enthalpy, invisible on four digits.', formula: '0.0010291 \\times (200 - 47.4) = 0.157' },
      { label: 'Find the pressure where it wakes up', explanation: 'The correction scales linearly with (P − Psat@T): at 2 MPa the same state carries a 2.01 kJ/kg rider — 0.60% of hf, two decimal places that exam answers and energy balances do notice. Below a few tenths of a megapascal, hf@T alone is honest; past that, the rider is due.' },
    ], result: 'h ≈ hf@T + vf@T·(P − Psat@T): 0.157 kJ/kg (0.05%) at 200 kPa, 2.01 kJ/kg (0.60%) at 2 MPa — a correction with a duty threshold' },
    { kind: 'para', text: 'The ladder of corrections is the exam insight, more than any single number. At atmospheric-scale pressures the compressed-liquid state is simply the saturation row re-read at the given temperature; at megapascal scale the pressure rider enters at the second decimal; at the boiler’s tens of megapascals the compressed-liquid table itself is the only honest book. Asking which rung of that ladder a given problem occupies is a favourite discriminator — the student who quotes hf@T + the rider at 100 kPa has applied a formula without reading its error budget, and the marker knows it instantly.' },
    { kind: 'callout', tone: 'insight', title: 'Why compressed liquids are the tables’ quiet success', text: 'The approximations work because the liquid line’s near-flatness is not an accident but a property of condensed matter: molecules already touch, so pressure cannot pack them much tighter, and temperature must do the expanding. That single physical fact — bulk modulus in the megapascal-millions — underwrites every v ≈ vf@T shortcut in this book, from feedwater pumps to the compressed-liquid inlet states of refrigeration cycles.' },

    { kind: 'heading', text: 'Interpolation: The Craft Between the Rows' },
    { kind: 'para', text: 'No table prints every state, so the working engineer’s most-used tool in the whole subject is linear interpolation: the given state sits between two pinned rows, and the chord between them stands in for the true curve. The geometry is similar triangles, and the derivation is two lines: over the span from row 1 to row 2, the property climbs from y1 to y2; at fraction f of the span, the chord climbs f of the rise, y = y1 + f·(y2 − y1), with f = (x − x1)/(x2 − x1). The craft is not the formula — it is knowing which properties forgive the chord and which do not.' },
    { kind: 'figure', svg: therm3BFig3(), caption: 'The interpolation chord: two pinned rows, the chord the arithmetic walks, and the true curve bending away beneath it. The error is the gap between chord and curve — small for liquid volumes, material for saturation pressures.' },
    { kind: 'derivation', title: 'Linear interpolation from similar triangles', statement: 'Rows (x1, y1) and (x2, y2) are pinned; the target x sits between them. Derive the interpolated y and the error structure.', steps: [
      { label: 'Name the fraction', explanation: 'The target’s position on the span is f = (x − x1)/(x2 − x1) — dimensionless, and the same f for every column of the table.', formula: 'f = \\frac{x - x_1}{x_2 - x_1}' },
      { label: 'Walk the chord', explanation: 'Similar triangles: the chord rises proportionally to the span fraction, so y = y1 + f·(y2 − y1).', formula: 'y = y_1 + f\\,(y_2 - y_1)' },
      { label: 'Bound the error', explanation: 'The true curve bends away from the chord by half the second difference times f(1 − f) — zero at the rows, maximal at mid-span. Tight spans strangle the error; wide spans invite it.' },
      { label: 'Choose the rows honestly', explanation: 'The two rows must be ADJACENT printed rows bracketing the target — never skip a row, never extrapolate past the last row. Extrapolation is the chord walked off the cliff.' },
    ], result: 'y = y1 + f·(y2 − y1) with f = (x − x1)/(x2 − x1) — adjacent rows only, and the error dies as the span narrows' },
    { kind: 'para', text: 'Now the honesty census, which is why this section exists. Interpolate the 90 °C row from the pinned 80 and 100 °C brackets. The pressure chord reads Psat = 47.4 + (101.42 − 47.4)/2 = 74.41 kPa; the true 90 °C row prints 70.183 — the chord overshoots by 6.02%, because saturation pressure curves upward faster than any straight line can follow. The liquid volume chord reads vf = (0.0010291 + 0.001043)/2 = 0.00103605 against the true 0.001036 — an error of 0.005%, invisible. Same chord, same span, three orders of magnitude of difference in honesty: v, u, h and s interpolate freely, while Psat (and near-critical anything) demands dense rows or log-curve respect. Every table you will ever use prints its rows dense enough that adjacent-row interpolation keeps property errors under a fraction of a percent — the craft is simply to stay adjacent.' },
    { kind: 'para', text: 'Two craft notes complete the section. First, the same f serves every column: interpolate the row once, apply the fraction to v, u and h together — three chords, one fraction. Second, the superheated table occasionally demands DOUBLE interpolation — the target pressure sits between two blocks AND the target temperature between two rows — which is two nested chords with the second run inside the first’s results. The procedure is mechanical; the discipline is writing the intermediate chord down as a labelled row of its own, because examiners grade the intermediate line as fiercely as the final one.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: interpolate properties, not the state’s identity', text: 'Interpolation fills in NUMBERS between rows; it never changes the region. A chord walked inside the saturation table answers about a dome-edge state, nothing else — a superheated state at 95 °C is not "interpolated Tsat", it is a different table entirely. And never interpolate P and T against each other on the dome: Tsat and Psat are the curved pair the handshake warning covers. Adjacent rows, property columns, dome-edge only.' },

    { kind: 'heading', text: 'The hfg Ladder and the Two-Table Handshake' },
    { kind: 'para', text: 'The hfg column — the enthalpy of vaporization, the dome’s width tax — deserves its own reading, because it is the number every energy balance in the next four chapters will consume. Across the pinned temperature rows it falls monotonically: 2500.9 at the triple point, 2381.9 at 50 °C, 2256.5 at 100 °C, 2113.7 at 150 °C, 1939.8 at 200 °C. The pressure side repeats the verdict — 2257.5 kJ/kg at 99.63 °C (the 100 kPa row) down to 2201.9 at 120.23 °C (the 200 kPa row). Every added degree of saturation cheapens the phase change; the ladder’s destination is hfg = 0 at the critical point, where boiling costs nothing because there is no distinction left to buy. The falling ladder is why high-pressure boilers superheat: with less latent heat to purchase, sensible superheat is the bargain shelf.' },
    { kind: 'para', text: 'The two saturation tables close on each other, and closing them is the last reading habit of the lesson. At the 100 °C crossing the temperature table says Psat = 101.42 kPa; the pressure table says Tsat = 99.63 °C at 100 kPa. Both describe the same dome crossing from opposite sides, and the mismatch between the two doorways — 101.42 against 101.325, a gap of 0.094% — is the tables’ rounding talking, not physics disagreeing. When an exam hands you (P, T) with T near the crossing, the handshake tells you which door is finer: the pressure table at 100 kPa answers Tsat to two decimals, while the temperature table at 100 °C answers Psat to the same. Use the door that matches the given coordinate, and quote the other as a check.' },
    { kind: 'para', text: 'Quality’s leverage rides the same ladder. The lever rule’s denominator is the vaporization span, and as hfg (with vfg beside it) shrinks toward the critical point, a given uncertainty in v translates into a growing uncertainty in x: the dome is a lever with a shortening arm. At 50 °C the span 12.03 − 0.0010121 makes quality exquisitely sensitive to volume; at 200 °C the span has collapsed and quality is coarser. This is the numerical shadow of the geometry the previous lesson drew, and it is why flash-chamber design happens at low saturation temperatures where the lever still has room to price a state.' },

    { kind: 'heading', text: 'The Critical Point and the Edge of the Tables' },
    { kind: 'para', text: 'Every ladder in this lesson converges on one state. The critical point of water sits at Tc = 373.95 °C — 647.1 K on the absolute scale — at Pc = 22.064 MPa, with critical specific volume vc = 0.003155 m³/kg. There the saturated-liquid and saturated-vapour lines meet: vf = vg = vc, the dome shuts, hfg reaches zero, and the meniscus that defined every reading so far simply ceases to exist. Above the critical point water is a supercritical fluid — no boiling, no latent heat, no two-phase region — and the tables draw it as one continuous page where the distinction between "liquid" and "vapour" loses its meaning in law as well as in practice.' },
    { kind: 'figure', svg: therm3BFig5(), caption: 'The converging ladders: the saturated-liquid volume nearly flat (0.001000 rising to 0.0011565), the saturated-vapour volume collapsing (12.03 down to 0.3928 and onward), both aimed at vc = 0.003155 at 373.95 °C. The gap is the dome’s width, and quality is its exchange rate.' },
    { kind: 'para', text: 'The census of the closing dome is worth running as numbers, because the rate of closure surprises everyone. At 50 °C the tie-line spans a factor of 11,886 — saturated vapour occupies nearly twelve thousand times the volume of its own liquid. At 100 °C the factor is 1603. At 150 °C it is 360. The ladder runs 11,900 → 1600 → 360 → 1 at the critical point: the volume leverage that makes flash evaporators, steam separators and quality measurements practical is a low-temperature luxury, spent entirely by the time a plant climbs toward supercritical boilers. The liquid side, meanwhile, grows just 15.65% from triple point to 200 °C — 1.000 to 1.1565 in the ×10⁻³ column — and vc sits at 2.73× that 200 °C liquid volume: even at the dome’s top, the "liquid" has swollen to nearly three times its cold habit before surrendering.' },
    { kind: 'para', text: 'The practical edge of the tables is a teaching edge too. Below the triple point the vapour side becomes sublimation and the dome divides; above the critical point the dome is gone; between them, the four tables of this lesson read everything an engineer meets. What this lesson banked: the two saturation tables in handshake and their internal audits, quality and the lever rule that serves it at tank scale, the region tests that name a state before any arithmetic, the compressed-liquid approximations with their duty threshold, the interpolation chord with its honesty census, and the converging ladders that end at the critical point. The next chapter hands these states to control volumes — nozzles, turbines, boilers, throttles — where enthalpy h, the lever rule’s favourite passenger, carries the flow work across every boundary. The tables are now yours to read; the machines come next.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note: the tables that industrialized precision', text: 'Printed steam tables are older than the steam turbine’s maturity: the first systematic property compilations of water appeared in the late nineteenth century as power-plant pressures climbed past the point where rules of thumb failed, and successive international skeleton tables through the early twentieth century reconciled laboratories’ readings into single authoritative pages. The modern tables descend from internationally agreed formulations adopted mid-century and refined since — which is why every textbook’s appendix, however differently printed, agrees row for row: the numbers are treaty properties, not one author’s taste.' },

    { kind: 'terms', items: [
      { term: 'quality (dryness fraction)', def: 'x = m_g/(m_f + m_g), the vapour mass fraction of a saturated mixture; defined only on the tie-line, 0 ≤ x ≤ 1, undefined everywhere else' },
      { term: 'saturated liquid', def: 'the dome’s left edge at x = 0; every property reads the vf, hf, uf columns — and the compressed-liquid approximations begin from here' },
      { term: 'saturated vapour', def: 'the dome’s right edge at x = 1; the vg, hg, ug columns — also the first row of every superheated block' },
      { term: 'the lever rule', def: 'v = vf + x·vfg (identically for u, h, s): every intensive property of a mixture rides the same lever between the two edge columns' },
      { term: 'vaporization span (vfg)', def: 'vg − vf, the property’s climb across the tie-line — 0.884639 m³/kg at 200 kPa; the lever’s arm and its shrinking width' },
      { term: 'the saturation tables', def: 'two indexes over one edge: temperature-indexed (row T gives Psat, vf, vg, hf, hfg, hg) and pressure-indexed (row P gives Tsat and the same columns)' },
      { term: 'the Tsat/Psat handshake', def: 'Tsat at 100 kPa = 99.63 °C and Psat at 100 °C = 101.42 kPa — one dome crossing read through two doors, within 0.094% of one atmosphere' },
      { term: 'the superheated-vapour table', def: 'a (P, T) grid right of the dome, entries beginning at the saturated-vapour row; read block-then-row, interpolate between rows' },
      { term: 'the compressed-liquid table', def: 'a (P, T) grid left of the dome; in practice approximated by the saturation row at the same T plus a small pressure rider on h' },
      { term: 'linear interpolation', def: 'the chord between adjacent pinned rows, y = y1 + f·(y2 − y1) at f = (x − x1)/(x2 − x1); honest for v, u, h, s, respectful for Psat' },
      { term: 'the compressed-liquid approximations', def: 'v ≈ vf@T and h ≈ hf@T + vf@T·(P − Psat@T); the correction is 0.05% at 200 kPa but 0.60% at 2 MPa — a duty threshold' },
      { term: 'the critical point', def: 'water’s 373.95 °C, 22.064 MPa, vc = 0.003155 m³/kg: vf = vg, the dome shuts, hfg = 0, quality undefined' },
    ] },
    { kind: 'para', text: 'A closing word on the method this lesson drilled. Nothing above required memorizing a single table — every number quoted was read from a pinned row, audited with an internal identity, and priced with the lever rule or a chord. That is the transferable skill: hand any engineer an unfamiliar appendix and the first minute runs read-row, audit-row, test-region, then compute. The exam register prices exactly that loop; the plant floor prices it faster.' },

    { kind: 'heading', text: 'The Exam Corner: What This Lesson Is Actually Tested On' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME’s Thermodynamics line names "properties of pure substances" and "thermodynamic property charts and tables" — this lesson is that line. FE Mechanical topic A (properties of ideal gases and pure substances) prices the same craft. The classic items: a tank census (the 0.5 m³, 4 kg state at 200 kPa — v = 0.125, x = 0.140, h = 813.2, u = 788.2 with the h − P·v closure); the region-test trick (150 °C with v = 0.5 returning the flag x = 1.27); a compressed-liquid error budget (0.05% at 200 kPa against 0.60% at 2 MPa); and an interpolation with its honesty attached (74.41 vs 70.183 at 90 °C, +6.02%). Exam-style throughout: these are OUR OWN numbers on the pinned rows, not recalled paper questions.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'Quality x is defined for which states?',
        options: ['compressed liquids, left of vf', 'superheated vapours, right of vg', 'the saturated liquid–vapour mixture, between vf and vg', 'every state on the T-v diagram', 'only the critical point itself'],
        answer: 2,
        explain: 'Quality is the dome’s own coordinate: the vapour mass fraction of a mixture, meaningful only while both phases coexist (0 ≤ x ≤ 1 on the tie-line). Compressed liquids have no vapour mass to count and superheated vapours no liquid — the quantity is undefined there, not zero. The critical point is where the dome shuts and the coordinate dies; and no state off the dome carries one.',
      },
      {
        q: 'Water at 200 kPa and 150 °C is best classified as',
        options: ['a compressed liquid, since 100 < 120.23', 'a saturated mixture with x ≈ 0.35', 'a saturated mixture with x ≈ 0.85', 'exactly saturated vapour at the dome edge', 'a superheated vapour, because 150 > Tsat = 120.23 °C'],
        answer: 4,
        explain: 'The region test compares T with Tsat at the given pressure: at 200 kPa the row reads Tsat = 120.23 °C, and 150 > 120.23 puts the state right of the dome — superheated vapour. The compressed-liquid option would need T below Tsat; the mixture options would need T equal to Tsat exactly, and no quality exists off the line.',
      },
      {
        q: 'A 0.5 m³ rigid tank holds 4 kg of water at 200 kPa. The quality is',
        options: ['0.140', '0.560', '0.859', '0.125', '1.27'],
        answer: 0,
        explain: 'v = V/m = 0.5/4 = 0.125 m³/kg, which lands between vf = 0.001061 and vg = 0.8857 — a mixture. The lever rule gives x = (0.125 − 0.001061)/(0.8857 − 0.001061) = 0.140. The 0.560 is the vapour MASS in kg (x·m), 0.859 the liquid mass fraction, 0.125 the average volume itself, and 1.27 is the 150 °C trick flag from another state entirely.',
      },
      {
        q: 'At 200 kPa with x = 0.140, the lever rule prices the enthalpy at',
        options: ['504.71 kJ/kg', '813.2 kJ/kg', '2201.9 kJ/kg', '2706.7 kJ/kg', '104.92 kJ/kg'],
        answer: 1,
        explain: 'h = hf + x·hfg = 504.71 + 0.140101 × 2201.9 = 813.2 kJ/kg. The 504.71 option is hf (x = 0), 2706.7 is hg (x = 1), and 2201.9 is the span hfg itself — the lever needs the x-weighted climb, not either end. 104.92 is the 25 °C compressed-liquid row from the wrong table and the wrong region.',
      },
      {
        q: 'Interpolating Psat at 90 °C between the pinned 80 and 100 °C rows gives',
        options: ['74.41 kPa, exact by construction', '70.183 kPa, no interpolation needed', '74.41 kPa, about 6% above the true 70.183 — pressures curve above the chord', '47.4 kPa, the 80 °C row repeated', '101.42 kPa, the 100 °C row repeated'],
        answer: 2,
        explain: 'The chord reads 47.4 + (101.42 − 47.4)/2 = 74.41 kPa, but the true 90 °C row prints 70.183 — the chord overshoots by 6.02% because saturation pressure curves upward faster than a straight line. Interpolation is honest for v, u, h and s (the liquid chord errs 0.005%) but saturation pressure demands respect: dense rows, or log-curve treatment.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'A rigid tank holds 4 kg of water as 3 kg of saturated liquid and 1 kg of saturated vapour. Compute the quality, the vapour mass by the lever rule, and the liquid mass fraction.',
          solution: [
            'Sol. Split: the definition of quality, then the complements.',
            'Take the definition: x = m_g/(m_f + m_g) = 1/(3 + 1) = 0.25.',
            'Now, the lever on mass: m_g = x·m = 0.25 × 4 = 1 kg — the counting closes the definition.',
            'So, the liquid complement is (1 − x) = 0.75, which is 3 kg of the 4 kg — mass fractions sum to one.',
            'Hence x = 0.25, m_vap = 1 kg, liquid mass fraction 0.75 — a quarter of the mass is vapour.',
          ],
          answer: 'x = 0.25; m_vap = 1 kg; liquid mass fraction 0.75',
        },
        {
          q: 'One kilogram of saturated liquid water sits at 25 °C and is then warmed along the saturation line to 100 °C. Using the pinned rows, state the volume it occupies at each temperature and name the rule of thumb.',
          solution: [
            'Sol. Split: two liquid rows, one rule.',
            'Take the 25 °C row: vf = 0.001003 m³/kg, so 1 kg fills V = 1 × 0.001003 = 1.003 L.',
            'Now, the 100 °C row: vf = 0.001043 m³/kg gives 1.043 L — the liquid grew about 4% for a 75 K climb.',
            'Hence the millilitre rule: saturated water runs at about one millilitre per gram (1 L/kg) across this whole range.',
            'Check, for honesty: the rule bends past 100 °C — by 200 °C the row reads 0.0011565 m³/kg, i.e. 1.16 L/kg.',
          ],
          answer: '1.003 L at 25 °C and 1.043 L at 100 °C — the 1 mL/g millilitre rule',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Read the full pressure-table row at 200 kPa and verify it internally before using it.',
          solution: [
            'Sol. Split: read the columns, then audit the row.',
            'Take the row: Tsat = 120.23 °C, vf = 0.001061 m³/kg, vg = 0.8857 m³/kg, hf = 504.71, hfg = 2201.9, hg = 2706.7 kJ/kg.',
            'Now, the audit: hf + hfg = 504.71 + 2201.9 = 2706.61 against the printed hg = 2706.7.',
            'So, the row closes to 0.09 kJ/kg — the page’s rounding noise — and may be trusted and interpolated inside.',
            'Hence the verified row: the same audit on any unfamiliar page calibrates the whole sheet in half a minute.',
          ],
          answer: 'the 200 kPa row closes (2706.61 vs 2706.7) — verified for use',
        },
        {
          q: 'Water at 100 °C has a specific volume of 1.0 m³/kg. Find the quality and the enthalpy.',
          solution: [
            'Sol. Split: region test, lever, then enthalpy.',
            'Take the region test: at 100 °C the row gives vf = 0.001043 and vg = 1.6720 m³/kg, and 0.001043 < 1.0 < 1.6720 — a mixture.',
            'Now, the lever: x = (1.0 − 0.001043)/(1.6720 − 0.001043) = 0.998957/1.670957 = 0.5978.',
            'So, h = hf + x·hfg = 419.04 + 0.5978 × 2256.5 = 1768 kJ/kg.',
            'Hence x = 0.598 with h = 1768 kJ/kg — three-fifths vapour by mass at 100 °C.',
          ],
          answer: 'x = 0.598; h = 1768 kJ/kg',
        },
        {
          q: 'A state is specified as T = 150 °C with v = 0.5 m³/kg. Run the region test, then attempt the lever rule and interpret what comes out.',
          solution: [
            'Sol. Split: the test first, the formula second, the verdict third.',
            'Take the row: at 150 °C the table prints vf = 0.0010905 and vg = 0.3928 m³/kg.',
            'Now, the test: v = 0.5 exceeds vg = 0.3928 — the state sits beyond the saturated-vapour end of the tie-line.',
            'So, the forced lever: x = (0.5 − 0.0010905)/(0.3928 − 0.0010905) = 0.4989095/0.3917095 = 1.27.',
            'Hence x = 1.27 > 1 is not a quality at all — it is the flag: the state is a superheated vapour, and the superheated table is the book to open next.',
          ],
          figures: [{ caption: 'The superheat trick: the 150 °C tie-line ends at vg = 0.3928 and the state at v = 0.5 walks off the end — the lever returns x = 1.27, a verdict not a value', svg: r3BSolDome() }],
          answer: 'x = 1.27 flags the state as superheated vapour — quality does not exist there',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Water at 200 kPa carries an enthalpy of 1500 kJ/kg. Find the quality and the specific volume.',
          solution: [
            'Sol. Split: region, quality, volume.',
            'Take the region test: hf = 504.71 < 1500 < hg = 2706.7, so the state is a saturated mixture.',
            'Now, the lever on enthalpy: x = (1500 − 504.71)/2201.9 = 995.29/2201.9 = 0.452.',
            'So, v = vf + x·vfg = 0.001061 + 0.452014 × 0.884639 = 0.4009 m³/kg.',
            'Hence x = 0.452 and v = 0.4009 m³/kg — one enthalpy reading priced the whole volume card.',
          ],
          answer: 'x = 0.452; v = 0.4009 m³/kg',
        },
        {
          q: 'A 0.5 m³ rigid tank holds 4 kg of water at 200 kPa. Compute the quality, the mass of vapour, the volume each phase occupies, and the two shares (liquid mass share and liquid volume share).',
          solution: [
            'Sol. Split: average volume, lever, then the phase-by-phase census.',
            'Take the average: v = V/m = 0.5/4 = 0.125 m³/kg, and the test 0.001061 < 0.125 < 0.8857 says mixture.',
            'Now, the lever: x = (0.125 − 0.001061)/(0.8857 − 0.001061) = 0.123939/0.884639 = 0.140.',
            'So, the masses: m_g = 0.140 × 4 = 0.560 kg of vapour and m_f = 3.44 kg of liquid.',
            'Check, the volumes: V_g = 0.560405 × 0.8857 = 0.496 m³ and V_f = 3.439595 × 0.001061 = 0.00365 m³ — the pair sums to the tank’s 0.5 m³ exactly.',
            'Hence the paradox: 86% of the mass is liquid, yet the liquid fills only 0.73% of the volume — mass lives downstairs, volume lives upstairs.',
          ],
          figures: [{ caption: 'The tank split: 0.560 kg of vapour owns 0.496 m³ of the tank while 3.44 kg of liquid huddles in a 0.00365 m³ layer — the two-phase census in one picture', svg: r3BSolTank() }],
          answer: 'x = 0.140; m_vap = 0.560 kg; V_vap = 0.496 m³, V_liq = 0.00365 m³; liquid: 86% of the mass, 0.73% of the volume',
        },
        {
          q: 'Water is held at 200 kPa at each of three temperatures: 100 °C, 120.23 °C and 150 °C. Name the region in each case and the table that reads it.',
          solution: [
            'Sol. Split: one test, three verdicts.',
            'Take test 1 — compare T with Tsat = 120.23 °C at 200 kPa — and run it three times.',
            'Now, the first: 100 < 120.23 — compressed liquid; the compressed-liquid approximations of the saturation row apply.',
            'So, the middle: 120.23 = Tsat exactly — on the saturation line; a volume or quality is needed to place the state along the tie-line.',
            'Hence the last: 150 > 120.23 — superheated vapour; the superheated grid at 200 kPa takes over, block then row.',
          ],
          answer: '100 °C compressed liquid; 120.23 °C on the saturation line; 150 °C superheated vapour',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'For the 0.5 m³, 4 kg tank state at 200 kPa (x = 0.140), compute u two ways — the lever on the u columns, and the definition from h — and confirm they agree.',
          solution: [
            'Sol. Split: derive the u columns, run the lever, then close the definition.',
            'Take the u columns: uf = hf − P·vf = 504.71 − 200 × 0.001061 = 504.50 and ug = 2706.7 − 200 × 0.8857 = 2529.56 kJ/kg.',
            'Now, the lever: u = uf + x·(ug − uf) = 504.50 + 0.140101 × 2025.06 = 788.2 kJ/kg.',
            'So, the definition route: h = 813.2 kJ/kg and P·v = 200 × 0.125 = 25.0 kJ/kg, giving u = h − P·v = 813.2 − 25.0 = 788.2.',
            'Hence the two routes agree to table rounding — and ufg = hfg − P·vfg = 2025.0 kJ/kg is the same bridge wearing a formula.',
          ],
          figures: [{ caption: 'The closure bars: enthalpy 813.2 kJ/kg splits into internal energy 788.2 plus flow energy P·v = 25.0 — the definition of h closing on the tank state', svg: r3BSolBars() }],
          answer: 'u = 788.2 kJ/kg both ways (h − P·v = 813.2 − 25.0 closes it)',
        },
        {
          q: 'Treat water at 200 kPa and 80 °C as a compressed liquid. State the approximate v and h, quantify the pressure correction to h, and compare it with the 2 MPa case.',
          solution: [
            'Sol. Split: the approximations, then the correction ladder.',
            'Take the volume: v ≈ vf@T = 0.0010291 m³/kg — the liquid line barely moves with pressure.',
            'Now, the enthalpy: h ≈ hf@T = 334.91 kJ/kg, plus the rider vf·(P − Psat@T) = 0.0010291 × (200 − 47.4) = 0.157 kJ/kg.',
            'So, the rider is 0.157/334.91 = 0.05% of h — invisible at four digits.',
            'Hence the ladder: 0.05% at 200 kPa against 0.60% (2.01 kJ/kg) at 2 MPa — the correction earns its keep only when megapascals arrive.',
          ],
          answer: 'v ≈ 0.0010291 m³/kg; h ≈ 334.91 kJ/kg (rider 0.157 kJ/kg, 0.05%; 0.60% at 2 MPa)',
        },
        {
          q: 'Derive ufg = hfg − P·vfg from the definition of enthalpy and verify it on the 200 kPa row.',
          solution: [
            'Sol. Split: the two-phase subtraction, then the numeric check.',
            'Take the definition per phase: hg − hf = (ug − uf) + P·(vg − vf), both phases sharing the same T and P on the line.',
            'Now, name the brackets: the left side is hfg and the volume bracket is vfg = 0.8857 − 0.001061 = 0.884639 m³/kg.',
            'So, ufg = hfg − P·vfg = 2201.9 − 200 × 0.884639 = 2024.97 kJ/kg.',
            'Hence the check: ug − uf = 2529.56 − 504.50 = 2025.06 — agreement to 0.09 kJ/kg, the table’s own rounding. The bridge is verified.',
          ],
          answer: 'ufg = 2024.97 kJ/kg, matching ug − uf = 2025.06 to rounding',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Interpolate the 90 °C row between the pinned 80 and 100 °C rows: estimate Psat and vf linearly, then compare each with its true value.',
          solution: [
            'Sol. Split: two chords, two honesties.',
            'Take the pressure chord: Psat = 47.4 + (101.42 − 47.4)/2 = 74.41 kPa at the mid-span fraction.',
            'Now, the truth: the 90 °C row prints Psat = 70.183 — the chord overshoots by (74.41 − 70.183)/70.183 = 6.02%.',
            'So, the volume chord: vf = (0.0010291 + 0.001043)/2 = 0.00103605 against the true 0.001036 — an error of just 0.005%.',
            'Hence the contrast: liquid lines interpolate without ceremony; saturation pressures curve above the chord and demand dense rows or log respect.',
          ],
          figures: [{ caption: 'The 90 °C pair: the Psat chord lands at 74.41 against a true 70.183 (+6.02%) while the vf chord lands within 0.005% — one chord, two honesty budgets', svg: r3BSolChord() }],
          answer: 'Psat: 74.41 vs 70.183 (+6.02%); vf: 0.00103605 vs 0.001036 (+0.005%)',
        },
        {
          q: 'The hfg column is the dome’s width tax. Read hfg at 0.01, 50, 100, 150 and 200 °C, state the direction of travel, and connect the two saturation tables at the 100 °C crossing.',
          solution: [
            'Sol. Split: the ladder, then the handshake.',
            'Take the ladder: hfg reads 2500.9, 2381.9, 2256.5, 2113.7 and 1939.8 kJ/kg across the five pinned rows.',
            'Now, the direction: strictly falling — every added degree of saturation cheapens the phase change (the pressure side agrees: 2257.5 at 99.63 °C down to 2201.9 at 120.23 °C).',
            'So, the trend’s meaning: the dome narrows as it climbs, toward hfg = 0 at the critical point — quality’s leverage dies with it.',
            'Hence the handshake: Tsat at 100 kPa = 99.63 °C and Psat at 100 °C = 101.42 kPa — one crossing, two doors, within 0.094% of a standard atmosphere.',
          ],
          answer: 'hfg falls 2500.9 → 1939.8 kJ/kg toward zero at the critical point; the tables handshake at 99.63 °C / 101.42 kPa',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'State the critical-point census of water and explain, using the vc comparison, why quality dies above it.',
          solution: [
            'Sol. Split: the four numbers, then the death of the lever.',
            'Take the census: Tc = 373.95 °C = 647.1 K, Pc = 22.064 MPa, vc = 0.003155 m³/kg.',
            'Now, the collapse: at the dome’s top vf = vg = vc, so the span (vg − vf) = 0 and the lever rule becomes a division by zero.',
            'So, the comparison: vc is 2.73× the 200 °C liquid volume (0.003155 against 0.0011565) — the liquid has swollen to nearly three times its cold habit before surrendering.',
            'Hence above 22.064 MPa and 373.95 °C there is no boiling, no dome and no quality — the supercritical region is one continuous page.',
          ],
          answer: 'Tc = 373.95 °C (647.1 K), Pc = 22.064 MPa, vc = 0.003155 m³/kg; vf = vg there, so x is undefined',
        },
        {
          q: 'Trace the dome-closing census: compute vg/vf at 50, 100 and 150 °C, and state what the ladder is telling the engineer.',
          solution: [
            'Sol. Split: three ratios, one verdict.',
            'Take the 50 °C row: vg/vf = 12.03/0.0010121 = 11,886 — nearly twelve thousand volumes of separation.',
            'Now, the 100 °C row: 1.6720/0.001043 = 1603 — the gap has collapsed to an eighth of itself in fifty degrees.',
            'So, the 150 °C row: 0.3928/0.0010905 = 360 — the ladder runs 11,900 → 1600 → 360 → 1 at the critical point.',
            'Hence the verdict: the dome shuts fast; the volume leverage that makes flash chambers and separators practical is a low-temperature luxury, spent before supercritical conditions arrive.',
          ],
          answer: 'vg/vf ≈ 11,900 at 50 °C, 1603 at 100 °C, 360 at 150 °C, 1 at Tc — the dome closes',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Quality', latex: 'x = \\frac{m_g}{m_f + m_g},\\quad 0 \\le x \\le 1', note: 'the dome’s own coordinate; undefined for compressed liquids and superheated vapours' },
    { kind: 'formula', name: 'The lever rule', latex: 'v = v_f + x\\,v_{fg}', note: 'identically for u, h, s; vfg = vg − vf (0.884639 m³/kg at 200 kPa)' },
    { kind: 'formula', name: 'Mixture enthalpy', latex: 'h = h_f + x\\,h_{fg}', note: '813.2 kJ/kg at 200 kPa with x = 0.140; u = 788.2 closes h − P·v' },
    { kind: 'formula', name: 'The ufg bridge', latex: 'u_{fg} = h_{fg} - P\\,v_{fg}', note: 'the tables are one property: 2024.97 vs ug − uf = 2025.06 at 200 kPa' },
    { kind: 'formula', name: 'Linear interpolation', latex: 'y = y_1 + \\frac{x - x_1}{x_2 - x_1}\\,(y_2 - y_1)', note: 'adjacent rows only; honest for v, u, h, s — Psat curves above the chord (+6.02% at 90 °C)' },
    { kind: 'formula', name: 'Compressed-liquid enthalpy', latex: 'h \\approx h_{f@T} + v_{f@T}\\,(P - P_{sat@T})', note: 'rider 0.157 kJ/kg (0.05%) at 200 kPa; 2.01 kJ/kg (0.60%) at 2 MPa' },
    { kind: 'formula', name: 'Compressed-liquid volume', latex: 'v \\approx v_{f@T}', note: 'the millilitre rule: 1.003 L/kg at 25 °C, 1.043 L/kg at 100 °C, bending to 1.16 by 200 °C' },
  ],
}
