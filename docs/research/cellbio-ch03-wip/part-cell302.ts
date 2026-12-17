import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell302.ts — the part file for CELL-BIOLOGY lesson 3.2
 * "The Tonicity Arithmetic" (EXAM-GAP LANE RUN 30, seat cell302, task 1-b).
 *
 * The lesson: the passive census — every way a cell moves matter WITHOUT
 * spending ATP. Fick's law J = D·A·dC/dx with the worked glucose census
 * (1.33 × 10⁻¹⁴ mol/s) and the x²/(2D) time law (0.5 s across 10 µm,
 * 5.79 days across 1 cm — why cells are small); osmosis and the 3×2
 * tonicity matrix (turgid/flaccid/plasmolyzed × swell/normal/crenate);
 * the 0.9% NaCl standard (9 g/L → 154 mM → 308 mOsm/L); van't Hoff's
 * π = MRT (7.39 atm for 0.3 M sucrose at 300 K, a 76 m osmometer head);
 * the NCERT water-potential register (Ψ = Ψs + Ψp, −2.49 bar → −0.49 bar);
 * and facilitated diffusion — channels (10⁸ ions/s, AQP1 3 × 10⁹ H₂O/s)
 * against carriers (10²–10⁴/s, saturable), the 10⁴–10⁶ outrun.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch03-wip/
 * pin_check_cell301.py section (C) (80/80 GREEN) and re-audited by
 * v-cell302.ts (engine-wins-over-prose discipline; the engine's unit
 * catch: dC = 1e-4 mol/cm³ is 100 mM, not the spec gloss's 1 mM).
 * Palette + helper discipline: vivid warm table only, palette block copied
 * verbatim from the ch.2 exemplar renamed c32, helpers prefixed cell3B so
 * sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c32 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f32 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell3B SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts, never a caret)                                        */
/* ------------------------------------------------------------------ */
const r3B = (v: number): number => Math.round(v * 10) / 10

const cell3BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c32.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3B(x)}" y="${r3B(y)}" font-family="${f32}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c32.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3B(x1)}" y1="${r3B(y1)}" x2="${r3B(x2)}" y2="${r3B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3BDot = (x: number, y: number, color = c32.ink, r = 3.4): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${color}"/>`

const cell3BRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r3B(x)}" cy="${r3B(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3BEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r3B(cx)}" cy="${r3B(cy)}" rx="${r3B(rx)}" ry="${r3B(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3BBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r3B(x)}" y="${r3B(y)}" width="${r3B(w)}" height="${r3B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3BPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r3B(x)},${r3B(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell3BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c32.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell3BLine(x1, y1, x2, y2, color, w, dash) + cell3BHead(x2, y2, a, color, 8.5)
}

const cell3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the Fick geometry (the slab, the gradient, J) + the x² law     */
/* ------------------------------------------------------------------ */
const cell3BFig1 = (o: { aria: string }): string => {
  const W = 980, H = 580
  const parts: string[] = []
  parts.push(cell3BTxt(490, 26, 'Fick\u2019s law drawn: the slab census on the left, the squared time law on the right', 13, c32.ink, 'middle', '700'))
  /* ---- LEFT: the slab census ---- */
  parts.push(cell3BTxt(250, 58, 'the slab census: what crosses, how fast', 12, c32.ink, 'middle', '700'))
  parts.push(cell3BRect(40, 100, 120, 200, c32.panel, c32.amber, 2))
  parts.push(cell3BTxt(100, 125, 'outside', 11.5, c32.ink, 'middle'))
  parts.push(cell3BTxt(100, 147, '1 \u00d7 10\u207b\u2074 mol/cm\u00b3', 11.5, c32.amber, 'middle', '700'))
  parts.push(cell3BTxt(100, 260, 'the concentrated side', 11, c32.tealInk, 'middle'))
  parts.push(cell3BRect(240, 80, 16, 280, c32.panel2, c32.green, 2.2))
  parts.push(cell3BRect(236, 150, 24, 70, c32.panel, c32.orange, 2.4))
  parts.push(cell3BTxt(285, 120, 'patch A: 10 \u00b5m \u00d7 10 \u00b5m', 11, c32.orange, 'start', '700'))
  parts.push(cell3BTxt(285, 140, '= 1 \u00d7 10\u207b\u2076 cm\u00b2', 11, c32.orange, 'start', '700'))
  parts.push(cell3BArrow(170, 220, 236, 220, c32.amber, 2.2))
  parts.push(cell3BTxt(196, 208, 'dC', 11, c32.amber, 'middle', '700'))
  parts.push(cell3BArrow(180, 260, 300, 260, c32.orange, 2.6))
  parts.push(cell3BTxt(250, 246, 'net flux J', 11.5, c32.orange, 'middle', '700'))
  parts.push(cell3BRect(390, 180, 110, 120, c32.paper, c32.teal, 2))
  parts.push(cell3BTxt(445, 205, 'inside', 11.5, c32.tealInk, 'middle'))
  parts.push(cell3BTxt(445, 227, '\u2248 0', 11, c32.tealInk, 'middle', '700'))
  parts.push(cell3BTxt(248, 412, 'dx = 7.5 nm', 11.5, c32.green, 'middle', '700'))
  parts.push(cell3BRect(40, 330, 200, 56, c32.paper, c32.amber, 2))
  parts.push(cell3BTxt(140, 352, 'J = 1.33 \u00d7 10\u207b\u00b9\u2074 mol/s', 11.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(140, 374, 'down the gradient, no ATP', 11, c32.teal, 'middle'))
  /* ---- RIGHT: the time law ---- */
  parts.push(cell3BTxt(745, 58, 'the time law: t \u221d x\u00b2 \u2014 why cells are small', 12, c32.ink, 'middle', '700'))
  parts.push(cell3BLine(570, 470, 930, 470, c32.ink, 2.4))
  parts.push(cell3BHead(930, 470, 0, c32.ink, 9))
  parts.push(cell3BLine(570, 470, 570, 100, c32.ink, 2.4))
  parts.push(cell3BHead(570, 100, 270, c32.ink, 9))
  parts.push(cell3BLine(600, 440, 900, 140, c32.green, 2.6))
  parts.push(cell3BLine(660, 396, 660, 470, c32.amber, 1.4, '2 3'))
  parts.push(cell3BLine(880, 180, 880, 470, c32.amber, 1.4, '2 3'))
  parts.push(cell3BDot(660, 396, c32.orange, 4.4))
  parts.push(cell3BDot(880, 180, c32.orange, 4.4))
  parts.push(cell3BTxt(660, 382, '10 \u00b5m \u2192 0.5 s', 11.5, c32.orange, 'middle', '700'))
  parts.push(cell3BTxt(868, 146, '1 cm \u2192 5 \u00d7 10\u2075 s', 11.5, c32.orange, 'middle', '700'))
  parts.push(cell3BTxt(868, 168, '= 5.79 days', 11.5, c32.orange, 'middle', '700'))
  parts.push(cell3BTxt(556, 474, '0', 11, c32.amber, 'end'))
  parts.push(cell3BTxt(556, 404, '0.5 s', 11, c32.amber, 'end'))
  parts.push(cell3BTxt(556, 184, '5 \u00d7 10\u2075 s', 11, c32.amber, 'end'))
  parts.push(cell3BTxt(660, 492, '10 \u00b5m', 11, c32.amber, 'middle'))
  parts.push(cell3BTxt(880, 492, '1 cm', 11, c32.amber, 'middle'))
  parts.push(cell3BTxt(750, 512, 'distance x (log scale)', 11.5, c32.amber, 'middle'))
  parts.push(cell3BTxt(588, 110, 'time t (log scale)', 11.5, c32.amber, 'start'))
  parts.push(cell3BTxt(860, 220, 'the steep slope IS the point', 11, c32.teal, 'middle'))
  /* ---- captions ---- */
  parts.push(cell3BTxt(490, 540, 'the squared law: 1,000 times farther takes 1,000,000 times longer \u2014 diffusion is local', 11.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(490, 562, 'which is why cells are small, and why you have blood', 11, c32.teal, 'middle'))
  return cell3BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the tonicity matrix: six fates from three outside worlds       */
/* ------------------------------------------------------------------ */
const cell3BFig2 = (o: { aria: string }): string => {
  const W = 980, H = 580
  const parts: string[] = []
  parts.push(cell3BTxt(490, 26, 'the tonicity matrix: six fates from three outside worlds', 13, c32.ink, 'middle', '700'))
  const cols = [245, 505, 775]
  const heads = ['HYPOTONIC outside', 'ISOTONIC outside', 'HYPERTONIC outside']
  for (let i = 0; i < 3; i++) parts.push(cell3BTxt(cols[i]!, 64, heads[i]!, 12.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(36, 200, 'PLANT cell', 12, c32.ink, 'start', '700'))
  parts.push(cell3BTxt(36, 420, 'ANIMAL cell', 12, c32.orange, 'start', '700'))
  /* row 1 — the plant cells (wall = outer ring) */
  const verdicts1: Array<[string, string, string, string]> = [
    ['TURGID', c32.green, 'turgor 0.5\u20131 MPa inside the wall', c32.tealInk],
    ['FLACCID', c32.amber, 'limp but alive \u2014 the wall holds shape', c32.tealInk],
    ['PLASMOLYZED', c32.red, 'the protoplast pulls from the wall', c32.tealInk],
  ]
  for (let i = 0; i < 3; i++) {
    const cx = cols[i]!
    parts.push(cell3BRect(cx - 125, 90, 250, 210, i === 1 ? c32.paper : c32.panel, c32.amber, 2))
    const rWall = i === 0 ? 52 : 46
    const rMem = i === 0 ? 48 : i === 1 ? 44 : 26
    parts.push(cell3BRing(cx, 172, rWall, c32.paper, c32.green, 2.4))
    parts.push(cell3BRing(cx, 172, rMem, c32.panel2, c32.tealInk, 2))
    if (i === 0) {
      parts.push(cell3BArrow(cx - 88, 140, cx - 60, 148, c32.orange, 2.2))
      parts.push(cell3BArrow(cx + 88, 140, cx + 60, 148, c32.orange, 2.2))
    } else if (i === 2) {
      parts.push(cell3BArrow(cx - 60, 148, cx - 88, 140, c32.orange, 2.2))
      parts.push(cell3BArrow(cx + 60, 148, cx + 88, 140, c32.orange, 2.2))
      parts.push(cell3BLine(cx - 12, 150, cx + 12, 174, c32.tealInk, 1.4))
      parts.push(cell3BLine(cx + 12, 150, cx - 12, 174, c32.tealInk, 1.4))
    } else {
      parts.push(cell3BLine(cx - 92, 158, cx - 56, 158, c32.teal, 1.6, '4 4'))
      parts.push(cell3BLine(cx + 56, 158, cx + 92, 158, c32.teal, 1.6, '4 4'))
    }
    parts.push(cell3BTxt(cx, 266, verdicts1[i]![0], 12.5, verdicts1[i]![1], 'middle', '700'))
    parts.push(cell3BTxt(cx, 288, verdicts1[i]![2], 11, verdicts1[i]![3], 'middle'))
  }
  /* row 2 — the animal cells (bare membrane, no wall) */
  const verdicts2: Array<[string, string, string, string]> = [
    ['SWELLS', c32.orange, 'may hemolyze \u2014 no wall catches it', c32.tealInk],
    ['NORMAL', c32.green, 'shape held; the fluxes balance', c32.tealInk],
    ['CRENATES', c32.red, 'the membrane puckers into spikes', c32.tealInk],
  ]
  for (let i = 0; i < 3; i++) {
    const cx = cols[i]!
    parts.push(cell3BRect(cx - 125, 316, 250, 210, i === 1 ? c32.paper : c32.panel2, c32.green, 2))
    parts.push(cell3BRing(cx, 400, i === 0 ? 50 : i === 2 ? 34 : 44, i === 2 ? c32.paper : c32.panel, c32.tealInk, 2.2))
    if (i === 0) {
      parts.push(cell3BArrow(cx - 90, 372, cx - 62, 380, c32.orange, 2.2))
      parts.push(cell3BArrow(cx + 90, 372, cx + 62, 380, c32.orange, 2.2))
    } else if (i === 2) {
      parts.push(cell3BArrow(cx - 60, 380, cx - 90, 372, c32.orange, 2.2))
      parts.push(cell3BArrow(cx + 60, 380, cx + 90, 372, c32.orange, 2.2))
      for (const a of [-30, 0, 30]) {
        const rad = (a * Math.PI) / 180
        parts.push(cell3BLine(cx + Math.cos(rad) * 34, 400 + Math.sin(rad) * 34, cx + Math.cos(rad) * 46, 400 + Math.sin(rad) * 46, c32.red, 2))
      }
    } else {
      parts.push(cell3BLine(cx - 92, 388, cx - 56, 388, c32.teal, 1.6, '4 4'))
      parts.push(cell3BLine(cx + 56, 388, cx + 92, 388, c32.teal, 1.6, '4 4'))
    }
    parts.push(cell3BTxt(cx, 492, verdicts2[i]![0], 12.5, verdicts2[i]![1], 'middle', '700'))
    parts.push(cell3BTxt(cx, 514, verdicts2[i]![2], 11, verdicts2[i]![3], 'middle'))
  }
  parts.push(cell3BTxt(490, 556, 'water always moves toward the more negative water potential \u2014 the outside world decides', 11.5, c32.ink, 'middle', '700'))
  return cell3BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the osmometer: van't Hoff's law made visible                   */
/* ------------------------------------------------------------------ */
const cell3BFig3 = (o: { aria: string }): string => {
  const W = 760, H = 500
  const parts: string[] = []
  parts.push(cell3BTxt(380, 26, 'the osmometer: van\u2019t Hoff\u2019s law made visible', 13, c32.ink, 'middle', '700'))
  /* the beaker of pure water */
  parts.push(cell3BRect(60, 330, 260, 110, c32.paper, c32.green, 2.2))
  parts.push(cell3BBlock(62, 362, 256, 76, c32.faint, c32.faint, 1.2))
  parts.push(cell3BTxt(180, 322, 'pure water', 11.5, c32.tealInk, 'middle', '700'))
  /* the funnel with sucrose + the membrane at its mouth */
  parts.push(cell3BPath('M 120 200 L 260 200 L 190 300 Z', c32.amber, 2.2, '', c32.panel))
  parts.push(cell3BLine(120, 200, 260, 200, c32.orange, 2.6, '6 4'))
  parts.push(cell3BTxt(190, 240, '0.3 M sucrose', 11.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(290, 200, 'semipermeable membrane', 11.5, c32.orange, 'start', '700'))
  /* the rising tube */
  parts.push(cell3BRect(182, 60, 16, 140, c32.panel2, c32.amber, 2))
  parts.push(cell3BLine(182, 96, 198, 96, c32.tealInk, 2.6))
  parts.push(cell3BArrow(190, 132, 190, 102, c32.orange, 2.2))
  parts.push(cell3BTxt(210, 80, 'the column climbs', 11.5, c32.tealInk, 'start'))
  /* the pressure head */
  parts.push(cell3BLine(280, 360, 280, 96, c32.amber, 1.4, '2 3'))
  parts.push(cell3BTxt(292, 230, 'head \u2248 76 m of water', 11.5, c32.amber, 'start', '700'))
  /* the pi arrow */
  parts.push(cell3BArrow(160, 158, 160, 194, c32.red, 2.6))
  parts.push(cell3BTxt(140, 178, '\u03c0 = 7.39 atm', 12, c32.red, 'end', '700'))
  /* the arithmetic chip */
  parts.push(cell3BRect(420, 60, 300, 108, c32.panel, c32.amber, 2))
  parts.push(cell3BTxt(570, 86, 'THE ARITHMETIC', 12, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(570, 110, '\u03c0 = MRT = 0.3 \u00d7 0.0821 \u00d7 300', 11.5, c32.ink, 'middle'))
  parts.push(cell3BTxt(570, 132, '= 7.39 atm \u2248 0.75 MPa', 11.5, c32.orange, 'middle', '700'))
  parts.push(cell3BTxt(570, 154, 'enough to lift water 76 m', 11.5, c32.tealInk, 'middle'))
  parts.push(cell3BTxt(380, 470, 'the column climbs until the hydrostatic head balances \u03c0 \u2014 osmosis priced in metres', 11.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(380, 492, 'van\u2019t Hoff, 1901: the first Nobel in Chemistry went to the dilute-solution gas law', 11, c32.teal, 'middle'))
  return cell3BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the kinetics contrast: the channel line vs the carrier ceiling */
/* ------------------------------------------------------------------ */
const cell3BFig4 = (o: { aria: string }): string => {
  const W = 900, H = 490
  const parts: string[] = []
  parts.push(cell3BTxt(450, 26, 'the kinetics contrast: the channel\u2019s line against the carrier\u2019s ceiling', 13, c32.ink, 'middle', '700'))
  parts.push(cell3BLine(110, 420, 850, 420, c32.ink, 2.4))
  parts.push(cell3BHead(850, 420, 0, c32.ink, 9))
  parts.push(cell3BLine(110, 420, 110, 90, c32.ink, 2.4))
  parts.push(cell3BHead(110, 90, 270, c32.ink, 9))
  parts.push(cell3BTxt(480, 446, 'external concentration \u2192', 11.5, c32.amber, 'middle'))
  parts.push(cell3BTxt(118, 104, 'transport rate \u2192', 11.5, c32.amber, 'start'))
  /* the AQP1 record chip */
  parts.push(cell3BRect(90, 62, 380, 30, c32.panel, c32.orange, 1.8))
  parts.push(cell3BTxt(280, 82, 'AQP1: 3 \u00d7 10\u2079 water molecules per second \u2014 the record', 11.5, c32.orange, 'middle', '700'))
  /* the channel line */
  parts.push(cell3BLine(130, 410, 830, 110, c32.green, 2.8))
  parts.push(cell3BTxt(560, 286, 'channels: linear, never saturates', 11.5, c32.ink, 'start', '700'))
  parts.push(cell3BTxt(560, 308, 'up to 10\u2078 ions per second', 11.5, c32.green, 'start', '700'))
  /* the carrier curve + plateau */
  parts.push(cell3BPath('M 130 414 Q 260 400 360 300 Q 440 230 560 216 Q 680 210 830 210', c32.orange, 2.6))
  parts.push(cell3BLine(560, 210, 850, 210, c32.amber, 1.6, '5 4'))
  parts.push(cell3BTxt(700, 232, 'Vmax \u2014 every site occupied', 11.5, c32.amber, 'middle', '700'))
  parts.push(cell3BTxt(150, 132, 'carriers: GLUT-style, saturable', 11.5, c32.ink, 'start', '700'))
  parts.push(cell3BTxt(150, 154, 'plateau at 10\u00b2\u201310\u2074 molecules/s', 11.5, c32.amber, 'start', '700'))
  parts.push(cell3BTxt(450, 474, 'both doors are passive: down the gradient, no ATP \u2014 the difference is capacity and control', 11.5, c32.ink, 'middle', '700'))
  return cell3BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the Fick slab (Ex6)                           */
/* ------------------------------------------------------------------ */
const cell3BS1 = (o: { aria: string }): string => {
  const W = 760, H = 360
  const parts: string[] = []
  parts.push(cell3BTxt(380, 26, 'the Fick census, drawn: one patch of bilayer', 12.5, c32.ink, 'middle', '700'))
  parts.push(cell3BRect(40, 80, 130, 160, c32.panel, c32.amber, 2))
  parts.push(cell3BTxt(105, 105, 'outside', 11, c32.ink, 'middle'))
  parts.push(cell3BTxt(105, 127, '1 \u00d7 10\u207b\u2074 mol/cm\u00b3', 11, c32.amber, 'middle', '700'))
  parts.push(cell3BRect(410, 120, 130, 120, c32.paper, c32.teal, 2))
  parts.push(cell3BTxt(475, 145, 'inside', 11, c32.tealInk, 'middle'))
  parts.push(cell3BTxt(475, 167, '\u2248 0', 11, c32.tealInk, 'middle', '700'))
  parts.push(cell3BRect(270, 60, 14, 200, c32.panel2, c32.green, 2))
  parts.push(cell3BRect(264, 110, 26, 80, c32.panel, c32.orange, 2.2))
  parts.push(cell3BArrow(200, 160, 340, 160, c32.orange, 2.6))
  parts.push(cell3BTxt(270, 148, 'net flux J', 11.5, c32.orange, 'middle', '700'))
  parts.push(cell3BTxt(277, 52, 'dx = 7.5 nm', 11.5, c32.green, 'middle', '700'))
  parts.push(cell3BTxt(300, 96, 'patch A = 1 \u00d7 10\u207b\u2076 cm\u00b2', 11.5, c32.orange, 'start', '700'))
  parts.push(cell3BRect(40, 260, 400, 70, c32.paper, c32.green, 2))
  parts.push(cell3BTxt(240, 286, 'J = 1.33 \u00d7 10\u207b\u00b9\u2074 mol/s', 12, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(240, 310, 'D = 10\u207b\u00b9\u2070 \u00b7 A = 10\u207b\u2076 \u00b7 dC = 10\u207b\u2074 \u00b7 dx = 7.5 nm', 11, c32.teal, 'middle'))
  parts.push(cell3BRect(490, 260, 230, 70, c32.panel, c32.amber, 2))
  parts.push(cell3BTxt(605, 286, 'passive: no ATP', 11.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(605, 310, 'down the gradient', 11.5, c32.tealInk, 'middle'))
  return cell3BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the saline audit bar (Ex12)                   */
/* ------------------------------------------------------------------ */
const cell3BS2 = (o: { aria: string }): string => {
  const W = 760, H = 400
  const parts: string[] = []
  parts.push(cell3BTxt(380, 26, 'the saline audit, drawn: bottle label to bloodstream', 12.5, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(380, 58, 'one bottle label, three numbers', 11.5, c32.teal, 'middle'))
  parts.push(cell3BLine(60, 340, 700, 340, c32.ink, 2.4))
  parts.push(cell3BHead(700, 340, 0, c32.ink, 9))
  parts.push(cell3BBlock(90, 280, 120, 60, c32.panel, c32.amber, 2.2))
  parts.push(cell3BTxt(150, 268, '9 g/L', 12, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(150, 362, 'the bottle label', 11, c32.amber, 'middle'))
  parts.push(cell3BBlock(310, 200, 120, 140, c32.panel2, c32.orange, 2.2))
  parts.push(cell3BTxt(370, 188, '154 mM', 12, c32.ink, 'middle', '700'))
  parts.push(cell3BTxt(370, 362, '9 / 58.44 = 0.154 mol/L', 11, c32.amber, 'middle'))
  parts.push(cell3BBlock(530, 120, 120, 220, c32.green, c32.green, 2.2))
  parts.push(cell3BTxt(590, 148, '308 mOsm/L', 12, c32.white, 'middle', '700'))
  parts.push(cell3BTxt(590, 362, 'Na+ + Cl\u2212: i = 2 doubles the census', 11, c32.amber, 'middle'))
  return cell3BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the water-potential ladder (Ex10)             */
/* ------------------------------------------------------------------ */
const cell3BS3 = (o: { aria: string }): string => {
  const W = 820, H = 440
  const parts: string[] = []
  parts.push(cell3BTxt(410, 26, 'the \u03a8 ladder, drawn: solute pulls down, pressure pushes up', 12.5, c32.ink, 'middle', '700'))
  parts.push(cell3BLine(80, 220, 700, 220, c32.ink, 2.4))
  parts.push(cell3BTxt(72, 224, '\u03a8 = 0', 11, c32.amber, 'end', '700'))
  parts.push(cell3BBlock(140, 220, 120, 150, c32.panel, c32.amber, 2.2))
  parts.push(cell3BTxt(200, 396, '\u03a8s = \u22122.49 bar', 12, c32.amber, 'middle', '700'))
  parts.push(cell3BTxt(200, 414, '0.1 M sucrose, 300 K', 11, c32.teal, 'middle'))
  parts.push(cell3BBlock(320, 100, 120, 120, c32.panel2, c32.green, 2.2))
  parts.push(cell3BTxt(380, 88, '\u03a8p = +2.0 bar', 12, c32.green, 'middle', '700'))
  parts.push(cell3BTxt(380, 66, 'the wall\u2019s push', 11, c32.teal, 'middle'))
  parts.push(cell3BBlock(520, 220, 120, 34, c32.orange, c32.orange, 2.2))
  parts.push(cell3BTxt(580, 280, '\u03a8 = \u22120.49 bar', 12, c32.orange, 'middle', '700'))
  parts.push(cell3BTxt(580, 302, 'the cell\u2019s water potential', 11, c32.teal, 'middle'))
  parts.push(cell3BArrow(700, 360, 700, 260, c32.orange, 2.4))
  parts.push(cell3BTxt(694, 310, 'water in', 11.5, c32.orange, 'start', '700'))
  parts.push(cell3BTxt(410, 436, 'add, don\u2019t subtract: \u03a8 = \u03a8s + \u03a8p = \u22122.49 + 2.0 = \u22120.49 bar', 11.5, c32.ink, 'middle', '700'))
  return cell3BSvg(W, H, o.aria, parts)
}

export const lessonCell302: Lesson = {
  id: 'cell-the-tonicity-arithmetic',
  number: '3.2',
  title: 'The Tonicity Arithmetic',
  concepts: [
    'diffusion',
    'osmosis',
    'tonicity',
    'water potential',
    'plasmolysis',
    'facilitated diffusion',
    'aquaporin',
    'carrier saturation',
  ],
  objectives: [
    'State Fick\u2019s law in words and symbols and compute a membrane flux end to end, from diffusivity and patch geometry to moles per second',
    'Price the squared time law and explain from it why cells are small and why circulatory systems exist',
    'Run the tonicity matrix: three outside worlds against two cell kinds, all six verdicts named',
    'Audit the 0.9% saline standard from grams to millimolar to milliosmolar, and say why the ion count doubles',
    'Compute osmotic pressure with van\u2019t Hoff\u2019s law and water potential with the NCERT register, and read the direction of flow from the sign',
    'Contrast channels with carriers numerically and explain why both are still passive transport',
  ],
  prerequisites: ['cell-the-fluid-mosaics-sea'],
  sources: ['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'agre-2003-aquaporin', 'vant-hoff-osmotic-law'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.1 built the barrier: a phospholipid bilayer 7.5 nanometres thick, fluid enough for its proteins to wander, and selective enough to hold a ten-million-fold spread of permeabilities inside one film \u2014 water slips through a million times faster than chloride, oxygen a hundred times faster than water. But a barrier is only half of a membrane\u2019s story. The other half is traffic: ions, sugars, gases and above all water, crossing constantly, in and out, and almost all of it moving without the cell spending a single molecule of ATP. This lesson prices that traffic. It is the arithmetic of everything that moves DOWN a gradient \u2014 diffusion through the lipid itself, osmosis through a semipermeable film, and facilitated diffusion through the protein doors of the fluid mosaic.',
    },
    {
      kind: 'para',
      text: 'The plan follows the ledger. First, diffusion and Fick\u2019s law: one equation that prices every passive crossing, worked end to end for glucose in a bilayer patch. Second, the squared time law \u2014 the single most consequential consequence of Fick\u2019s arithmetic, because it explains why cells are the size they are and why you possess a bloodstream at all. Third, osmosis and the tonicity matrix: what happens when the traffic is water and the membrane will not let the solute follow, laid out as six fates in three outside worlds. Fourth, the numbers medicine actually uses: the 0.9% saline standard, van\u2019t Hoff\u2019s osmotic law, and the NCERT water-potential register. Fifth, the protein doors \u2014 channels and carriers \u2014 and the rate arithmetic that tells them apart. Three worked illustrations, a self-check quiz and fifteen graded exercises carry the numbers home.',
    },

    /* ================================================================ */
    /* 1. the passive census                                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The Passive Census' },
    {
      kind: 'para',
      text: 'Every crossing in this lesson obeys one master rule, worth stating before any formula appears: matter moves from where it is concentrated to where it is not, and the cell pays nothing. Biologists call the whole family PASSIVE TRANSPORT, and its members are few but mighty: simple diffusion through the lipid phase, osmosis when the mover is water and the film is semipermeable, and facilitated diffusion when a protein provides the door. The pumps and cotransporters that move matter UP a gradient are a different economy entirely, and they belong to lesson 3.3 \u2014 this lesson deliberately stops at the waterline between spending and not spending ATP.',
    },
    {
      kind: 'para',
      text: 'Why does matter move downhill at all? Not because anyone pushes it \u2014 because of statistics. A solute molecule is jostled by the thermal motion of its neighbours, executing millions of random lurches per second with no memory and no direction. Pour such walkers into a tank where the left half is crowded and the right half is empty, and more walkers happen to step from crowded to empty than step back, purely because there are more of them on the crowded side to take the step. The net drift \u2014 small, purposeless, relentless \u2014 is DIFFUSION, and it will not stop until every region holds the same census: equilibrium, where the backward steps exactly cancel the forward ones. Diffusion is a law of probability, not a force, and every equation in this lesson is bookkeeping for that probability.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Diffusion and its census law',
      text: 'Diffusion is said to be the net movement of a substance from a region of higher concentration to a region of lower concentration, driven by the random thermal motion of its molecules and continuing until the concentration is uniform. The rate of crossing is priced by Fick\u2019s law: the flux J through a patch of area A equals the diffusion coefficient D times the area times the concentration gradient \u2014 the concentration difference dC divided by the distance dx it falls across. Thus, $J = D \\, A \\, \\dfrac{dC}{dx}$: more area, more flux; a steeper fall, more flux; a better diffusivity, more flux \u2014 and no ATP anywhere in the equation.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'diffusion', def: 'Net movement of a substance down its concentration gradient by random thermal motion alone, ending at uniform distribution; the cheapest transport a cell owns.' },
        { term: 'flux (J)', def: 'The census rate of crossing: moles moved per unit area per unit time through a specified patch; Fick\u2019s law is the flux equation.' },
        { term: 'concentration gradient', def: 'The difference in concentration (dC) across a distance (dx); the slope that drives passive movement, symbolically dC/dx.' },
        { term: 'passive transport', def: 'Any crossing that runs down a gradient without ATP \u2014 simple diffusion, osmosis and facilitated diffusion are its three members.' },
      ],
    },

    /* ================================================================ */
    /* 2. Fick's law: the worked census                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Diffusion and Fick\u2019s Law' },
    {
      kind: 'para',
      text: 'Fick\u2019s law is one of those rare equations that rewards being read aloud. Take a membrane \u2014 here the 7.5 nm bilayer of lesson 3.1 \u2014 and a patch of it the size the problem specifies. On one side, a solution; on the other, a leaner one. The flux J counts the moles that cross the patch per second. Fick\u2019s law says that count is set by exactly three multiplications: how mobile the molecule is in that medium (D, the diffusion coefficient), how much door there is (A, the patch area), and how hard the concentration falls across the membrane\u2019s thickness (dC/dx, the gradient). Change any factor and the flux changes in proportion \u2014 the law is linear, honest and unforgiving. Figure 1 draws the whole arrangement: the two reservoirs, the slab, the patch, and the flux arrow that carries the arithmetic.',
    },
    {
      kind: 'derivation',
      title: 'Fick\u2019s law from the flux census',
      statement: 'Define the flux through a membrane patch and assemble the law that prices it \u2014 then run the chapter\u2019s worked census for glucose crossing the lipid core.',
      steps: [
        {
          label: 'The census definition',
          formula: 'J = \\frac{\\Delta n}{A\\,\\Delta t}',
          explanation: 'Flux is a bookkeeping unit: moles crossing ($\\Delta n$) divided by patch area and time. Everything else in the law is the physics of what sets that ratio.',
        },
        {
          label: 'The walk statistics',
          formula: 'J \\propto D\\,\\frac{\\Delta C}{\\Delta x}',
          explanation: 'Random walkers produce a net drift only across a gradient, and the drift is proportional to how mobile they are (D) and how steeply the census falls ($\\Delta C/\\Delta x$). Steeper fall, more net crossings per walk.',
        },
        {
          label: 'Assemble the law',
          formula: 'J = D\\,A\\,\\frac{\\Delta C}{\\Delta x}',
          explanation: 'Multiplying by the patch area A makes the count total rather than per-unit. The units force D to carry square centimetres per second \u2014 a diffusivity, the signature of a random walk.',
        },
        {
          label: 'The worked glucose census',
          formula: 'J = 10^{-10} \\times 10^{-6} \\times \\frac{10^{-4}}{7.5 \\times 10^{-7}} = 1.33 \\times 10^{-14}\\ \\text{mol/s}',
          explanation: 'Glucose through the lipid core: D = 10\u207b\u00b9\u2070 cm\u00b2/s (a big sugar in a greasy film), a 10 \u00b5m \u00d7 10 \u00b5m patch (10\u207b\u2076 cm\u00b2), a difference of 10\u207b\u2074 mol/cm\u00b3 \u2014 one hundred millimolar outside against roughly zero inside \u2014 across dx = 7.5 \u00d7 10\u207b\u2077 cm.',
        },
        {
          label: 'Read the result honestly',
          formula: '1.33 \\times 10^{-14}\\ \\text{mol/s} \\approx 8{,}000\\ \\text{molecules/s}',
          explanation: 'Multiply by Avogadro\u2019s number and the census is about eight thousand glucose molecules per second through the patch \u2014 real, measurable, and far too slow to live on, which is exactly why the protein doors of the last section exist.',
        },
      ],
      result: '$J = D\\,A\\,\\frac{dC}{dx} = 1.33 \\times 10^{-14}\\ \\text{mol/s}$ for the glucose census \u2014 passive, linear in every factor, and priced with no ATP.',
    },
    {
      kind: 'para',
      text: 'Sit with the number for a moment, because its smallness is the message. A patch one-hundredth of a millimetre square passes roughly eight thousand glucose molecules per second through pure lipid. A single cell\u2019s metabolism burns millions of glucose molecules per second. The lipid film is therefore a wall for sugars, not a door \u2014 the same wall that lets oxygen and carbon dioxide wander through freely. This contrast, one molecule at a time, is the whole logic of membrane design: the bilayer is a selective resistance, and anything the cell actually needs in bulk must arrive through a protein with a gate, which is the story the last section of this lesson tells. The law also explains the selectivity ladder of lesson 3.1: D differs by orders of magnitude between a dissolved gas and a sugar, so the flux does too.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 \u2014 Fick\u2019s law drawn twice. Left: the slab census \u2014 a concentrated outside (1 \u00d7 10\u207b\u2074 mol/cm\u00b3) against a near-empty inside, the 10 \u00b5m \u00d7 10 \u00b5m patch (1 \u00d7 10\u207b\u2076 cm\u00b2) highlighted on the 7.5 nm bilayer, and the net flux J = 1.33 \u00d7 10\u207b\u00b9\u2074 mol/s crossing down the gradient. Right: the squared time law on log axes \u2014 0.5 s to cross a 10 \u00b5m slab at D = 10\u207b\u2076 cm\u00b2/s, but 5 \u00d7 10\u2075 s (5.79 days) to cross 1 cm; the steep line is the point.',
      svg: cell3BFig1({ aria: 'Two panels. Left, the Fick slab census: a concentrated reservoir labelled one times ten to the minus four moles per cubic centimetre, a thin membrane slab of thickness seven point five nanometres with a highlighted patch of ten micrometres square, a near-empty inside reservoir, and an arrow labelled net flux J crossing down the gradient with the result one point three three times ten to the minus fourteen moles per second. Right, the time law on log axes: a steep straight line through the points ten micrometres takes half a second and one centimetre takes five times ten to the fifth seconds, five point seven nine days, showing time grows with the square of distance.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the law makes free and what it makes dear',
      text: 'Fick\u2019s linearity is a design menu. Want more flux? Widen the patch (A), steepen the gradient (dC/dx), thin the barrier (dx), or pick a faster molecule (D) \u2014 cells use all four levers. Oxygen needs no help: D and solubility are high and demand is met by the lipid alone. Glucose gets a membrane with a 7.5 nm thickness it cannot change and a diffusivity 10\u2077 times worse than water\u2019s permeability \u2014 so the cell must supply area and doors instead. The law tells you where engineering is needed before you ever culture the cell.',
    },

    /* ================================================================ */
    /* 3. the squared time law                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'The Squared Law: Why Cells Are Small' },
    {
      kind: 'para',
      text: 'Flux prices the traffic through a membrane; but diffusion has a second, quieter invoice \u2014 the time it takes to deliver something across a distance entirely by random walking. Einstein\u2019s relation for the random walk says the mean square displacement grows linearly with time: after time t, a diffusivity-D wanderer has typically covered a distance whose square equals 2Dt. Invert it and you get the delivery time for a distance x: $t \\sim x^2/(2D)$ \u2014 the SQUARED LAW. The square is everything. Double the distance and the delivery time quadruples; multiply the distance by a thousand and the time multiplies by a million. No amount of patience buys back a square law.',
    },
    {
      kind: 'derivation',
      title: 'The x-squared time law and its two prices',
      statement: 'Derive the diffusion time law from the random walk and price the two distances this chapter keeps quoting \u2014 one cell-sized, one hand-sized.',
      steps: [
        {
          label: 'Einstein\u2019s walk',
          formula: '\\langle x^2 \\rangle = 2Dt',
          explanation: 'In a random walk with no drift, the mean square displacement after time t is 2Dt. The mean DISPLACEMENT stays zero \u2014 that is why the square is the honest measure of progress.',
        },
        {
          label: 'Invert for the delivery time',
          formula: 't \\sim \\frac{x^2}{2D}',
          explanation: 'Solving for the time to cover a typical distance x gives the squared law. The factor 2 is the walk\u2019s fingerprint; the x\u00b2 is the law\u2019s teeth.',
        },
        {
          label: 'The cell-sized slab',
          formula: 't = \\frac{(10^{-3}\\ \\text{cm})^2}{2 \\times 10^{-6}} = 0.5\\ \\text{s}',
          explanation: 'A 10 \u00b5m slab \u2014 the thickness of a small cell \u2014 at D = 10\u207b\u2076 cm\u00b2/s (a small molecule in water) delivers in half a second. Diffusion across a cell is instant on the chemistry\u2019s clock.',
        },
        {
          label: 'The hand-sized slab',
          formula: 't = \\frac{(1\\ \\text{cm})^2}{2 \\times 10^{-6}} = 5 \\times 10^{5}\\ \\text{s} = 5.79\\ \\text{days}',
          explanation: 'One centimetre is a thousand times farther, so the time is a thousand SQUARED \u2014 a million times \u2014 larger: half a million seconds, 5.79 days. No signal crosses your hand by diffusion in your lifetime.',
        },
        {
          label: 'The biological verdict',
          formula: '\\frac{t_{1\\ \\text{cm}}}{t_{10\\,\\mu m}} = \\left(10^3\\right)^2 = 10^6',
          explanation: 'The ratio is the whole of physiology in one line: 1,000 times farther costs 1,000,000 times longer. Cells stay small; large organisms invented hearts, blood and lungs to do the delivering that diffusion cannot.',
        },
      ],
      result: '$t \\sim x^2/(2D)$: 0.5 s across 10 \u00b5m, 5 \u00d7 10\u2075 s = 5.79 days across 1 cm \u2014 diffusion is local, and that is why cells are small.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The two shapes life built against the square',
      text: 'The squared law explains two inventions at once. It explains SMALLNESS: a cell bigger than a few tens of micrometres cannot feed its middle by diffusion fast enough, so the census caps cell size. And it explains CIRCULATION: the moment multicellular life grew beyond the diffusion reach, it had to build pipes \u2014 hearts and blood vessels in animals, xylem and phloem in plants \u2014 to move matter at bulk speed over big distances. Every biology course that says \u201ccells are small because of the surface-area-to-volume ratio\u201d is quoting the same square from the volume side; the time law is the same fact seen from the delivery side.',
    },

    /* ================================================================ */
    /* 4. osmosis and the tonicity matrix                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Osmosis and the Tonicity Matrix' },
    {
      kind: 'para',
      text: 'Diffusion\u2019s rules change when the moving molecule is water and the film it crosses refuses to let the solutes follow. A membrane that passes the solvent but not the solute is called SEMIPERMEABLE, and through such a film water behaves like a customer who can leave a crowded shop but whose money cannot: it crosses from the dilute side to the concentrated side even while the solute stays put. That one-way solvent traffic has a name \u2014 OSMOSIS \u2014 and it is not a special force of nature but ordinary diffusion with a ratchet: the solute\u2019s inability to follow means the only way to even out the census is for the water to move. The movement dilutes the concentrated side, raises its level or swells its bag, and the pressure that traffic can generate is enormous \u2014 big enough, as the next section prices, to lift a column of water dozens of metres high.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Osmosis, semipermeability and tonicity',
      text: 'Osmosis is said to be the net movement of water across a semipermeable membrane, from the region of higher water concentration (lower solute concentration) to the region of lower water concentration (higher solute concentration), until equilibrium or until opposed by an equal pressure. TONICITY is the practical read-out of that law for a living cell: the relative solute concentration of the solution OUTSIDE the cell compared with the cell\u2019s interior, which decides whether the cell gains water, loses it, or holds steady. Thus, $\\text{outside dilute} \\Rightarrow \\text{water in}$, $\\text{outside matched} \\Rightarrow \\text{no net flow}$, $\\text{outside concentrated} \\Rightarrow \\text{water out}$.',
    },
    {
      kind: 'para',
      text: 'Tonicity sorts every outside world into three cases, and each case lands differently on the two great cell plans \u2014 the walled plant cell and the naked animal cell. The plant cell\u2019s wall is a rigid exoskeleton that cannot stretch much but can hold enormous pressure; the animal cell has no such armour, so its membrane must bear the load alone. The result is a three-by-two matrix \u2014 six fates \u2014 and Figure 2 draws all six. Learn the matrix as a machine: identify the outside world, identify the cell plan, and the verdict pops out. Every question that says \u201cwhat happens to the cell\u201d is grading exactly this machine.',
    },
    {
      kind: 'para',
      text: 'Run the machine once, slowly. In a HYPOTONIC world \u2014 outside leaner than inside \u2014 water flows in. The animal cell swells, and because there is no wall to catch the swelling, it can burst: the red blood cell\u2019s fate in pure water is hemolysis, a literally sanguinary lesson. The plant cell also takes water in, but as its membrane presses outward, the wall pushes back, and the cell goes TURGID \u2014 firm, upright, alive. That push-back is TURGOR PRESSURE, and it is not small: most herbaceous cells hold 0.5\u20131 MPa of it, with about 0.7 MPa a fair typical instance \u2014 roughly seven atmospheres of quiet, vegetable firmness. In an ISOTONIC world the fluxes balance: the animal cell sits normal, the plant cell goes FLACCID \u2014 limp but unharmed. In a HYPERTONIC world water leaves: the animal cell CRENATES, puckering into a spiky ball; the plant cell PLASMOLYZES, its living protoplast shrinking away from the wall it wears \u2014 the wall holds the shape, the cell inside retreats, and the gap fills with the outside solution.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 \u2014 the tonicity matrix: three outside worlds (hypotonic, isotonic, hypertonic) against two cell plans. Plant row: turgid (the wall pushes back, turgor 0.5\u20131 MPa), flaccid (limp but alive), plasmolyzed (the protoplast pulls from the wall). Animal row: swells and may hemolyze (no wall catches it), normal (fluxes balance), crenates (the membrane puckers into spikes). Water always moves toward the more negative water potential.',
      svg: cell3BFig2({ aria: 'A three by two matrix. The three columns are hypotonic, isotonic and hypertonic outside worlds; the two rows are a walled plant cell and a naked animal cell. Plant verdicts: turgid with arrows of water entering and the wall pushing back, flaccid with no net flow, plasmolyzed with water leaving and the protoplast shrunk away from the wall. Animal verdicts: swells and may hemolyze with water entering, normal with balanced fluxes, crenates with water leaving and a puckered spiky outline.' }),
    },
    {
      kind: 'table',
      caption: 'The tonicity matrix as a table \u2014 the exam\u2019s favourite grid. Identify the outside world, read across the row of the cell plan, and the verdict is pinned.',
      head: ['Outside world', 'Plant cell (walled)', 'Animal cell (naked)'],
      rows: [
        ['Hypotonic \u2014 outside leaner than inside', 'TURGID: water enters, the wall pushes back, turgor 0.5\u20131 MPa', 'SWELLS; may hemolyze \u2014 nothing restrains the swelling'],
        ['Isotonic \u2014 outside matches inside', 'FLACCID: no net flow, limp but alive', 'NORMAL: shape held, fluxes balanced'],
        ['Hypertonic \u2014 outside more concentrated', 'PLASMOLYZED: the protoplast pulls from the wall', 'CRENATES: the membrane puckers into spikes'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'osmosis', def: 'Net water movement across a semipermeable membrane toward the higher solute concentration; diffusion of the solvent with the solute unable to follow.' },
        { term: 'tonicity', def: 'The outside solution\u2019s relative solute concentration versus the cell\u2019s interior \u2014 hypotonic, isotonic or hypertonic \u2014 which fixes the cell\u2019s water fate.' },
        { term: 'turgor pressure', def: 'The pressure a walled plant cell builds as water pushes the membrane against the wall; typically 0.5\u20131 MPa in herbaceous tissue, about 0.7 MPa as a fair instance.' },
        { term: 'plasmolysis', def: 'The hypertonic fate of a plant cell: the living protoplast shrinks away from the wall, leaving the wall shape intact but the cell withdrawn.' },
        { term: 'crenation', def: 'The hypertonic fate of an animal cell: the bare membrane puckers inward into a spiky, shrivelled outline.' },
        { term: 'hemolysis', def: 'The bursting of a red blood cell (or animal cell) from swelling in a hypotonic medium \u2014 the brutal endpoint of unresisted osmosis.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ion-count trap: molarity is not osmolarity',
      text: 'Tonicity counts PARTICLES, not grams or formula units. One NaCl formula unit dissociates into Na\u207a and Cl\u2212 \u2014 two particles \u2014 so a 154 mM NaCl solution is 308 milliosmolar, not 154. Sugar solutions do not get this doubling (sucrose stays one particle), which is why 154 mM glucose would be only 154 mOsm/L and hopelessly hypotonic against plasma. Every exam question that mixes grams, millimoles and milliosmoles is fishing for exactly this trap; the next section audits the standard solution where it matters most.',
    },

    /* ================================================================ */
    /* 5. the 0.9% standard                                              */
    /* ================================================================ */
    { kind: 'heading', text: 'The 0.9% Standard' },
    {
      kind: 'para',
      text: 'Medicine\u2019s most-quoted number is a piece of this lesson\u2019s arithmetic. Intravenous saline \u2014 the fluid in almost every drip bag on the ward \u2014 is 0.9% w/v NaCl: 0.9 grams of salt per 100 millilitres of water, which is 9 grams per litre. Divide by sodium chloride\u2019s molar mass, 58.44 g/mol, and the bottle holds 9 / 58.44 = 0.154 mol per litre \u2014 154 mM. But plasma does not count formula units; it counts dissolved particles, and each NaCl contributes two (the Na\u207a and the Cl\u2212). So the ideal osmolarity is 2 \u00d7 154 = 308 mOsm/L \u2014 almost exactly the osmolarity of human plasma. That match is the point: a 0.9% bag is ISOTONIC with blood, so red cells dripped through it neither swell nor crenate. Every hospital bottle of \u201cnormal saline\u201d is this lesson\u2019s matrix, industrialised.',
    },
    {
      kind: 'para',
      text: 'The audit is worth memorising as a chain, because exams set it at every link: grams per litre, then millimolar, then milliosmolar. 9 g/L \u00f7 58.44 g/mol = 0.154 mol/L. As particles: i = 2, so 0.154 \u00d7 2 = 0.308 osmol/L = 308 mOsm/L. And the answer to \u201cwhy 0.9%?\u201d is now complete: it is the concentration whose particle census matches plasma, computed from the ion count, not the salt mass. Illustration 2 walks the chain step by step; exercise 12 re-runs it with a figure.',
    },

    /* ================================================================ */
    /* 6. van't Hoff's law                                               */
    /* ================================================================ */
    { kind: 'heading', text: 'van\u2019t Hoff\u2019s Law' },
    {
      kind: 'para',
      text: 'How much pressure can osmosis actually exert? Jacobus Henricus van\u2019t Hoff asked the question quantitatively in the 1880s and found something almost indecent in its simplicity: a dilute solution\u2019s osmotic pressure obeys the ideal gas law in disguise. Replace the gas pressure with the osmotic pressure \u03c0 and the gas concentration with the molar concentration M of the solute, and the same constant R falls out: $\\pi = MRT$. Solute particles in a dilute solution bounce against a semipermeable membrane the way gas molecules bounce against a container wall \u2014 same statistics, same law, same constant. The osmometer of Figure 3 exists to make the law visible: a sugar solution sealed behind a semipermeable film climbs its own column until the head balances \u03c0. For the law itself, in 1901, van\u2019t Hoff received the first Nobel Prize ever awarded in Chemistry.',
    },
    {
      kind: 'derivation',
      title: 'van\u2019t Hoff\u2019s osmotic law, with the worked instance',
      statement: 'Derive the osmotic-pressure law from the gas-law analogy, compute the chapter\u2019s worked instance, and read the number\u2019s meaning in plant physiology.',
      steps: [
        {
          label: 'The gas-law analogy',
          formula: 'PV = nRT \\Longrightarrow \\frac{n}{V} = \\frac{P}{RT}',
          explanation: 'For an ideal gas, pressure per kelvin is proportional to the particle census n/V. van\u2019t Hoff\u2019s insight: solute particles striking a semipermeable membrane behave the same way.',
        },
        {
          label: 'Translate to the solution',
          formula: '\\pi = MRT',
          explanation: 'Swap the gas pressure for the osmotic pressure \u03c0 and the gas census for the molar concentration M. In particle terms, use the osmolarity (M \u00d7 i for an ionizing solute).',
        },
        {
          label: 'The worked instance',
          formula: '\\pi = 0.3 \\times 0.0821 \\times 300 = 7.39\\ \\text{atm}',
          explanation: 'A 0.3 M sucrose solution (sucrose does not ionize, so M is the particle census) at 300 K, with R = 0.0821 L\u00b7atm/(mol\u00b7K), presses at 7.39 atmospheres.',
        },
        {
          label: 'The pressure head',
          formula: 'h = \\frac{\\pi}{\\rho g} \\approx \\frac{7.39 \\times 101{,}325}{1000 \\times 9.81} \\approx 76\\ \\text{m}',
          explanation: 'That pressure, delivered by a plain sugar solution, can support a column of water about 76 metres high. The osmometer of Figure 3 exists to make this visible.',
        },
        {
          label: 'The turgor bridge',
          formula: '7.39\\ \\text{atm} \\approx 0.75\\ \\text{MPa}',
          explanation: 'Convert once: 1 atm is 0.101325 MPa, so 7.39 atm is 0.75 MPa \u2014 exactly the ball-park of the 0.5\u20131 MPa turgor band. Plant cells are van\u2019t Hoff\u2019s law made flesh: their sugar census is what keeps them standing.',
        },
      ],
      result: '$\\pi = MRT = 0.3 \\times 0.0821 \\times 300 = 7.39$ atm \u2014 a 0.3 M sugar solution at 300 K can lift water 76 m, and plant turgor lives in the same band.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 \u2014 the osmometer: a 0.3 M sucrose solution sealed behind a semipermeable membrane dips into pure water; water enters and the column climbs until the hydrostatic head balances the osmotic pressure. The arithmetic chip carries the worked instance: \u03c0 = MRT = 0.3 \u00d7 0.0821 \u00d7 300 = 7.39 atm \u2248 0.75 MPa \u2014 enough to lift water about 76 m. van\u2019t Hoff, 1901: the first Nobel in Chemistry.',
      svg: cell3BFig3({ aria: 'An osmometer: a beaker of pure water with an inverted funnel of zero point three molar sucrose sealed by a dashed semipermeable membrane, a rising tube whose column climbs, a dashed dimension marking a pressure head of about seventy six metres of water, a red arrow labelled pi equals seven point three nine atmospheres pressing on the membrane, and an arithmetic chip reading pi equals MRT equals zero point three times zero point zero eight two one times three hundred equals seven point three nine atmospheres, about zero point seven five megapascals.' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Read the law\u2019s small print',
      text: 'Three footnotes keep van\u2019t Hoff\u2019s law honest in an exam room. First, it is a DILUTE-solution law \u2014 exact as concentrations approach zero, a good approximation at biological concentrations. Second, M must count particles: for ionizing solutes multiply by the van\u2019t Hoff factor i (NaCl: i = 2; sucrose: i = 1) \u2014 the same census rule as tonicity. Third, \u03c0 is a pressure the solution COULD exert against pure water across a semipermeable film; it is not the pressure inside a bag of plasma. An answer that plugs grams-per-litre straight into MRT has missed the molar-mass and ion-count steps that Illustration 2 will make you practise.',
    },

    /* ================================================================ */
    /* 7. water potential — the NCERT register                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Water Potential: the NCERT Register' },
    {
      kind: 'para',
      text: 'Biology needed a single number that says which way water will move, in any cell, in any solution, in any weather \u2014 and it needed the number in pressure units, because water\u2019s behaviour is set by pressure as much as by solutes. The register biology settled on (and NCERT prints as its own) is WATER POTENTIAL, symbol \u03a8 (psi), measured in pressure units \u2014 bars or megapascals. By convention, pure water at ambient pressure has \u03a8 = 0; anything that dissolves solutes or loses pressure drives \u03a8 NEGATIVE. Water\u2019s verdict is then one line: water moves from higher \u03a8 toward lower (more negative) \u03a8 \u2014 downhill on the potential landscape, always.',
    },
    {
      kind: 'para',
      text: 'The potential is built from two parts. The solute potential \u03a8s counts what the dissolved particles do: solutes bind water and lower its potential, so \u03a8s is negative whenever anything is dissolved, priced by van\u2019t Hoff\u2019s law in bar-units \u2014 $\\Psi_s = -iCRT$, where i is the ion count, C the molar concentration, R = 0.0831 L\u00b7bar/(mol\u00b7K) and T the kelvin temperature. The pressure potential \u03a8p counts what the cell\u2019s physical squeeze does: positive when the wall or a membrane compresses the water (turgor), negative when tension pulls on it. The cell\u2019s water potential is the sum: $\\Psi = \\Psi_s + \\Psi_p$ \u2014 the solute\u2019s pull plus the wall\u2019s push, added as signed numbers. The arithmetic is one addition, but reading the signs is where every mark is won or lost.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The NCERT water-potential register',
      text: 'Water potential (\u03a8) is said to be the potential energy of water per unit volume relative to pure water at ambient pressure, expressed in pressure units (bar or MPa). It is the sum of the solute potential and the pressure potential: $\\Psi = \\Psi_s + \\Psi_p$, with the solute potential $\\Psi_s = -iCRT$ (i = ion count, C = molar concentration, R = 0.0831 L\u00b7bar/(mol\u00b7K), T = kelvin temperature) and the pressure potential \u03a8p positive under compression (turgor) and negative under tension. Pure water at ambient pressure: \u03a8 = 0. Water moves toward the MORE NEGATIVE potential.',
    },
    {
      kind: 'para',
      text: 'Run the register on the chapter\u2019s instance. A cell contains 0.1 M sucrose and sits at 300 K; sucrose does not ionize, so i = 1. Then \u03a8s = \u22121 \u00d7 0.1 \u00d7 0.0831 \u00d7 300 = \u22122.493 bar \u2014 printed, \u22122.49 bar. Now the wall\u2019s contribution: the same cell holds turgor of \u03a8p = +2.0 bar. The cell\u2019s water potential is the signed sum: \u03a8 = \u22122.49 + 2.0 = \u22120.49 bar. Read the verdict: the cell sits BELOW zero but only barely \u2014 its turgor has clawed back most of the solute\u2019s deficit. Put this cell in pure water (\u03a8 = 0) and water would flow OUT, from 0 toward \u22120.49 \u2014 a slightly negative cell loses water to pure water, which surprises everyone the first time. Put it beside a flaccid neighbour at \u03a8 = \u22121.5 bar and water flows from \u22120.49 to \u22121.5 \u2014 from the turgid cell into the limp one. Illustration 3 walks the ladder; Figure 2\u2019s arrows were this same computation drawn as physics.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'water potential (\u03a8)', def: 'The potential energy of water per unit volume relative to pure water at ambient pressure, in bar or MPa; pure water defines \u03a8 = 0, and water moves toward the more negative potential.' },
        { term: 'solute potential (\u03a8s)', def: 'The solutes\u2019 contribution to water potential, always negative when anything is dissolved: \u03a8s = \u2212iCRT with R = 0.0831 L\u00b7bar/(mol\u00b7K).' },
        { term: 'pressure potential (\u03a8p)', def: 'The physical-pressure contribution to water potential: positive under compression (turgor), negative under tension; the wall\u2019s push or a xylem\u2019s pull.' },
      ],
    },

    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the botany book owns the landscape',
      text: 'Water potential is the currency of whole-plant water economy \u2014 soil-to-leaf gradients, stomatal economics, the cohesion tension that lifts sap a hundred metres \u2014 and the Botany book carries that landscape in full. Here the register is used as the cell\u2019s private ledger: \u03a8s prices the cell\u2019s sugar census, \u03a8p prices the wall\u2019s push, and the sum decides which neighbour drinks. Cross-reference the whole-plant story where it belongs; quote the cell ledger here.',
    },

    /* ================================================================ */
    /* 8. facilitated diffusion: channels and carriers                   */
    /* ================================================================ */
    { kind: 'heading', text: 'Facilitated Diffusion: Channels and Carriers' },
    {
      kind: 'para',
      text: 'Fick\u2019s law left a puzzle hanging: glucose crosses the lipid core at a trickle (eight thousand molecules per second through our patch), yet glucose-fuelled cells import millions of molecules per second. The resolution is the third member of the passive family: FACILITATED DIFFUSION \u2014 movement down the gradient, still without ATP, but through a protein that gives the molecule a door. The membrane proteins of lesson 3.1\u2019s mosaic are not decoration; a large fraction of them are doors, and the doors come in two designs with very different personalities: CHANNELS, which are pores, and CARRIERS, which are turnstiles. Both obey the master rule \u2014 downhill only \u2014 but their rate mathematics could hardly differ more, and Figure 4 is the picture to memorise.',
    },
    {
      kind: 'para',
      text: 'A CHANNEL is a hole with taste: a membrane-spanning protein barrel with a water-filled pore, gated but fast. Because the pore is open (or opens briefly), throughput is set by diffusion through a tube, not by any molecular handshake \u2014 so the rates are staggering: up to 10\u2078 ions per second through a single channel, a rate that stays LINEAR with concentration over its working range because nothing in the mechanism can run out. The aquaporins are the water family of this design, and their record holder, AQP1, passes about 3 \u00d7 10\u2079 water molecules per second per channel \u2014 Peter Agre measured it, named it, and shared the 2003 Nobel Prize in Chemistry for it. One AQP1 channel moving three billion water molecules a second is osmosis industrialised: the tonicity matrix\u2019s arrows in Figure 2 all run through barrels like this one.',
    },
    {
      kind: 'para',
      text: 'A CARRIER is a different machine entirely: it BINDS its passenger \u2014 GLUT, the glucose transporter, is the classic \u2014 then changes shape to ferry it across, then resets. The handshake costs time, so the rate per carrier is modest: 10\u00b2 to 10\u2074 molecules per second. But the binding is also a clutch: at low concentration, more passengers means more ferries running, so the rate climbs; as concentration rises, every carrier\u2019s binding sites spend more time occupied, and the rate flattens at a plateau \u2014 the VMAX, the signature of SATURABLE transport. The channel never saturates this way; the carrier always does. And the outrun is enormous: a fast channel at 10\u2078 per second outpaces a fast carrier at 10\u2074 per second by 10\u2074-fold \u2014 ten thousand times \u2014 and a slow carrier at 10\u00b2 per second by 10\u2076-fold \u2014 a million times. Figure 4 draws the two curves: the channel\u2019s straight line against the carrier\u2019s ceiling.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 \u2014 the kinetics contrast: transport rate against external concentration. The channel\u2019s line is straight and steep (linear, up to 10\u2078 ions/s; AQP1\u2019s water record 3 \u00d7 10\u2079 H\u2082O/s rides the same design); the carrier\u2019s curve bends to a Vmax plateau (10\u00b2\u201310\u2074 molecules/s) as its binding sites saturate. Both doors are passive: down the gradient, no ATP \u2014 the difference is capacity and control.',
      svg: cell3BFig4({ aria: 'A kinetics graph with external concentration on the horizontal axis and transport rate on the vertical. A straight steep line labelled channels, linear, never saturates, up to ten to the eight ions per second; a saturating curve labelled carriers, GLUT-style, saturable, plateau at ten to the two to ten to the four molecules per second, with a dashed Vmax line marked every site occupied; a chip noting AQP1 passes three times ten to the nine water molecules per second per channel.' }),
    },
    {
      kind: 'table',
      caption: 'The doors, priced side by side. The outrun band 10\u2074\u201310\u2076 is the number that separates a pore from a turnstile.',
      head: ['Feature', 'Channel (the pore)', 'Carrier (the turnstile)'],
      rows: [
        ['Mechanism', 'a gated, water-filled pore through the membrane', 'binds the passenger, changes shape, ferries it across'],
        ['Named examples', 'ion channels; AQP1 (the water channel)', 'GLUT glucose transporters; the anion exchangers'],
        ['Rate ceiling', 'up to 10\u2078 ions/s; AQP1: 3 \u00d7 10\u2079 H\u2082O/s', '10\u00b2\u201310\u2074 molecules/s'],
        ['Kinetics', 'linear with concentration \u2014 nothing runs out', 'saturable: the rate bends to a Vmax plateau'],
        ['Selectivity', 'tuned to ion species or water by pore chemistry', 'tuned by the binding site \u2014 molecular recognition'],
        ['Cost', 'passive: down the gradient, no ATP', 'passive: down the gradient, no ATP'],
        ['The outrun', '10\u2074\u201310\u2076 times the carrier\u2019s rate', 'the price of the handshake'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'facilitated diffusion', def: 'Passive movement down a gradient through a membrane protein \u2014 a channel or a carrier \u2014 with no ATP spent; diffusion with a door.' },
        { term: 'channel', def: 'A membrane-spanning protein with a gated, water-filled pore; throughput up to 10\u2078 ions/s (AQP1: 3 \u00d7 10\u2079 H\u2082O/s), linear with concentration.' },
        { term: 'carrier', def: 'A transport protein that binds its passenger and changes shape to ferry it across; 10\u00b2\u201310\u2074 molecules/s and saturable.' },
        { term: 'aquaporin', def: 'The water-channel family of membrane proteins; AQP1 passes about 3 \u00d7 10\u2079 water molecules per second per channel (Agre, Nobel 2003).' },
        { term: 'carrier saturation', def: 'The flattening of carrier-mediated flux at Vmax when the binding sites are all occupied \u2014 the kinetics that separates carriers from channels.' },
        { term: 'Vmax', def: 'The plateau rate of a saturating transporter: every site busy, every cycle running; reached at high substrate concentration.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Facilitated is not active',
      text: 'The exam\u2019s cleanest trap is the word \u201cfacilitated\u201d itself: facilitated diffusion is still PASSIVE \u2014 it runs down the gradient and spends no ATP, no matter how elaborate the protein. What makes transport active is the DIRECTION of the net movement against the gradient (lesson 3.3\u2019s economy), not the presence of a protein. A carrier can even run in reverse if the gradient flips; a pump cannot. When a question offers \u201cchannel\u201d and \u201cpump\u201d for the same flux, the gradient \u2014 not the protein \u2014 decides.',
    },

    /* ================================================================ */
    /* 9. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 \u2014 the Fick census: glucose through a bilayer patch, priced end to end',
      steps: [
        'Sol. The setup: glucose crosses the lipid core of a bilayer 7.5 nm thick; the diffusivity is D = 1 \u00d7 10\u207b\u00b9\u2070 cm\u00b2/s, the patch is 10 \u00b5m \u00d7 10 \u00b5m, the outside solution holds 1 \u00d7 10\u207b\u2074 mol/cm\u00b3 against roughly zero inside. Price the flux.',
        'Take the patch geometry first: 10 \u00b5m = 1 \u00d7 10\u207b\u00b3 cm, so the area is $A = (10^{-3})^2 = 1 \\times 10^{-6}$ cm\u00b2 \u2014 one hundred square micrometres of bilayer.',
        'Now, the gradient: the concentration falls by $\\Delta C = 10^{-4}$ mol/cm\u00b3 across $\\Delta x = 7.5 \\times 10^{-7}$ cm, so the drive is $\\Delta C/\\Delta x = 133$ mol/cm\u2074 \u2014 a steep fall across a thin wall.',
        'Assemble Fick\u2019s law: $J = D\\,A\\,\\frac{\\Delta C}{\\Delta x} = 10^{-10} \\times 10^{-6} \\times 133$.',
        'Multiply: $10^{-10} \\times 10^{-6} = 10^{-16}$; $10^{-16} \\times 133 = 1.33 \\times 10^{-14}$ mol/s.',
        'Convert once for intuition: $1.33 \\times 10^{-14} \\times 6.02 \\times 10^{23} \\approx 8{,}000$ molecules per second through the whole patch.',
        'Hence the verdict: $J = 1.33 \\times 10^{-14}$ mol/s \u2014 passive, down the gradient, and far too slow to feed a cell, which is precisely why glucose travels by a carrier, not by the lipid.',
      ],
      answer: 'J = 1.33 \u00d7 10\u207b\u00b9\u2074 mol/s through the patch (about 8,000 glucose molecules per second)',
    },
    {
      kind: 'example',
      title: 'Illustration 2 \u2014 the saline audit: from the bottle label to the bloodstream',
      steps: [
        'Sol. The setup: a bag of intravenous saline is labelled 0.9% w/v NaCl. Audit it: grams per litre, millimolar, milliosmolar, and the verdict against plasma.',
        'Take the concentration first: 0.9% w/v means 0.9 g per 100 mL, so the bottle holds $0.9 \\times 10 = 9$ g of NaCl per litre.',
        'Convert to moles: divide by the molar mass, $9 \\div 58.44 = 0.154$ mol/L \u2014 the solution is 154 mM in NaCl.',
        'Count the particles: NaCl dissociates into Na\u207a and Cl\u2212, so the van\u2019t Hoff factor is i = 2 \u2014 this is the step every wrong answer skips.',
        'Multiply: the ideal osmolarity is $2 \\times 154 = 308$ mOsm/L.',
        'Check against the register: human plasma runs near 308 mOsm/L, so the bag matches the blood \u2014 isotonic.',
        'Hence the verdict: 9 g/L \u2192 154 mM \u2192 308 mOsm/L; red cells through this bottle neither swell nor crenate, which is why it is called normal saline.',
      ],
      answer: '9 g/L = 154 mM, and with i = 2 the osmolarity is 308 mOsm/L \u2014 isotonic with plasma',
    },
    {
      kind: 'example',
      title: 'Illustration 3 \u2014 the water-potential ladder: \u03a8s computed, \u03a8p applied, the verdict read',
      steps: [
        'Sol. The setup: a plant cell contains 0.1 M sucrose at 300 K and holds turgor of +2.0 bar; a flaccid neighbour sits at \u03a8 = \u22121.5 bar. Price the cell\u2019s water potential and decide which way water moves.',
        'Take the solute potential first: sucrose does not ionize, so i = 1, and $\\Psi_s = -iCRT = -1 \\times 0.1 \\times 0.0831 \\times 300$.',
        'Multiply: $0.1 \\times 0.0831 = 0.00831$; $0.00831 \\times 300 = 2.493$; so $\\Psi_s = -2.49$ bar.',
        'Now, apply the pressure: the wall\u2019s turgor is $\\Psi_p = +2.0$ bar, so the cell\u2019s total is $\\Psi = \\Psi_s + \\Psi_p = -2.49 + 2.0$.',
        'Add the signed numbers: $\\Psi = -0.49$ bar \u2014 below zero, but only just; the turgor has clawed back most of the solute deficit.',
        'Read the verdicts: against pure water ($\\Psi = 0$) the cell would LOSE water, from 0 toward \u22120.49; against the flaccid neighbour ($\\Psi = -1.5$ bar) the cell WINS water, from \u22120.49 toward \u22121.5.',
        'Hence the ladder: \u03a8s = \u22122.49 bar, \u03a8p = +2.0 bar, \u03a8 = \u22120.49 bar \u2014 and water flows toward the more negative potential, always.',
      ],
      answer: '\u03a8s = \u22122.49 bar; \u03a8 = \u22120.49 bar; water flows into the flaccid neighbour, not into pure water',
    },

    /* ================================================================ */
    /* 10. the lesson in one frame                                       */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson in One Frame' },
    {
      kind: 'para',
      text: 'From the above discussion, it follows that the passive economy of the membrane can be carried on an index card:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Fick\u2019s law prices every downhill crossing: $J = DA\\,dC/dx$ \u2014 the glucose census gives $1.33 \\times 10^{-14}$ mol/s through a 10 \u00b5m \u00d7 10 \u00b5m patch of 7.5 nm bilayer.',
        'The squared law times the deliveries: $t \\sim x^2/(2D)$ \u2014 0.5 s across 10 \u00b5m, 5 \u00d7 10\u2075 s = 5.79 days across 1 cm; diffusion is local, so cells are small and blood exists.',
        'Osmosis is diffusion of water through a semipermeable film; the tonicity matrix (hypotonic / isotonic / hypertonic \u00d7 plant / animal) yields six verdicts: turgid, flaccid, plasmolyzed; swells, normal, crenates.',
        'The clinical standard is arithmetic: 0.9% NaCl = 9 g/L = 154 mM; with i = 2, 308 mOsm/L \u2014 isotonic with plasma.',
        'van\u2019t Hoff prices osmotic pressure: $\\pi = MRT$ \u2014 0.3 M sucrose at 300 K presses 7.39 atm, a 76 m water column.',
        'The NCERT register reads water\u2019s direction: $\\Psi = \\Psi_s + \\Psi_p$ with $\\Psi_s = -iCRT$ \u2014 the worked cell sits at \u22120.49 bar and loses water even to pure water.',
        'Facilitated diffusion runs through doors: channels (linear, up to 10\u2078 ions/s; AQP1 3 \u00d7 10\u2079 H\u2082O/s) and carriers (saturable, 10\u00b2\u201310\u2074 /s, the Vmax plateau) \u2014 both passive, outrun 10\u2074\u201310\u2076-fold.',
      ],
    },

    /* ================================================================ */
    /* 11. formula cards + exam corner                                   */
    /* ================================================================ */
    { kind: 'heading', text: 'The Formula Shelf' },
    {
      kind: 'formula',
      name: 'Fick\u2019s law of diffusion',
      latex: 'J = D\\,A\\,\\frac{dC}{dx}',
      note: 'Flux = diffusivity \u00d7 area \u00d7 gradient. The glucose census: D = 10\u207b\u00b9\u2070 cm\u00b2/s, A = 10\u207b\u2076 cm\u00b2, dC = 10\u207b\u2074 mol/cm\u00b3, dx = 7.5 \u00d7 10\u207b\u2077 cm \u2192 J = 1.33 \u00d7 10\u207b\u00b9\u2074 mol/s.',
    },
    {
      kind: 'formula',
      name: 'The squared diffusion time law',
      latex: 't \\sim \\frac{x^2}{2D}',
      note: 'Delivery time grows with the SQUARE of distance: 10 \u00b5m \u2192 0.5 s; 1 cm \u2192 5 \u00d7 10\u2075 s = 5.79 days. The reason cells are small and blood exists.',
    },
    {
      kind: 'formula',
      name: 'van\u2019t Hoff\u2019s osmotic-pressure law',
      latex: '\\pi = MRT',
      note: 'R = 0.0821 L\u00b7atm/(mol\u00b7K) in atmospheres. Instance: 0.3 M sucrose at 300 K \u2192 7.39 atm. Count particles: multiply M by i for ionizing solutes.',
    },
    {
      kind: 'formula',
      name: 'The NCERT water-potential register',
      latex: '\\Psi = \\Psi_s + \\Psi_p \\qquad \\Psi_s = -iCRT',
      note: 'R = 0.0831 L\u00b7bar/(mol\u00b7K). Instance: 0.1 M sucrose at 300 K \u2192 \u03a8s = \u22122.49 bar; with \u03a8p = +2.0 bar, \u03a8 = \u22120.49 bar. Water moves toward the more negative \u03a8.',
    },
    {
      kind: 'formula',
      name: 'The saline audit chain',
      latex: '9\\ \\text{g/L} \\div 58.44\\ \\text{g/mol} = 154\\ \\text{mM} \\;\\longrightarrow\\; 2 \\times 154 = 308\\ \\text{mOsm/L}',
      note: '0.9% w/v NaCl, audited link by link: mass \u2192 molarity \u2192 osmolarity (i = 2). The bag matches plasma, so the drip is isotonic.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner: where this lesson is asked',
      text: 'NEET Unit III asks this lesson almost verbatim from NCERT: define osmosis and plasmolysis, the water-potential register $\\Psi = \\Psi_s + \\Psi_p$ with $\\Psi_s = -iCRT$, the numericals on \u03a8s and \u03a8, and the tonicity matrix\u2019s six verdicts are direct lines \u2014 plasmolyzed cells in hypertonic solution and turgid in hypotonic are standing items. IB and A-level Biology set the water-potential numericals and the channels-versus-carriers kinetics graph (the Vmax plateau is a favourite sketch question); AP Biology sets osmolarity problems with the ion-count trap. Campbell\u2019s membrane register supplies the facilitated-diffusion rates. Cross-reference: whole-plant water economy \u2014 soil, sap, stomata \u2014 belongs to the Botany book\u2019s transport chapter; the cell-level ledger taught here is that book\u2019s foundation, not its substitute.',
    },

    /* ================================================================ */
    /* 12. the quiz                                                      */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The tonicity arithmetic, self-checked',
      items: [
        {
          q: 'A 0.3 M sucrose solution at 300 K is separated from pure water by a membrane permeable to water alone. What osmotic pressure does it develop? (R = 0.0821 L\u00b7atm/(mol\u00b7K))',
          options: [
            '7.39 atm \u2014 \u03c0 = MRT = 0.3 \u00d7 0.0821 \u00d7 300',
            '0.74 atm \u2014 an order of magnitude off',
            '73.9 atm \u2014 a decimal slipped',
            '2.49 bar \u2014 that is the water-potential number for 0.1 M, a different register',
            '24.63 atm \u2014 a doubled R',
          ],
          answer: 0,
          explain: '\u03c0 = MRT = 0.3 \u00d7 0.0821 \u00d7 300 = 7.389, printed 7.39 atm \u2014 sucrose does not ionize, so no factor of i. The 2.49 bar distractor is the \u03a8s of a 0.1 M solution in the bar register, a deliberate cross-register trap; the other options are arithmetic slips (missing a digit, shifting a decimal, doubling the constant).',
        },
        {
          q: 'A walled plant cell is placed in a hypertonic solution. What is its fate, and why?',
          options: [
            'It becomes turgid, because the wall pushes back',
            'It swells and may hemolyze, like an animal cell',
            'It becomes plasmolyzed \u2014 water leaves and the protoplast pulls away from the wall',
            'Nothing changes \u2014 the wall blocks water movement',
            'It becomes flaccid, because the fluxes balance',
          ],
          answer: 2,
          explain: 'Hypertonic outside means water flows out; the protoplast shrinks away from the rigid wall \u2014 plasmolysis. Turgid is the hypotonic verdict, flaccid is the isotonic one, hemolysis is an animal cell\u2019s fate (and a wall prevents bursting), and \u201cnothing changes\u201d denies osmosis itself \u2014 walls slow the wall\u2019s stretch, not water\u2019s crossing.',
        },
        {
          q: 'The aquaporin AQP1 \u2014 the water channel Peter Agre characterized \u2014 passes roughly how much water per second per channel?',
          options: [
            'About 3 \u00d7 10\u00b3 water molecules per second',
            'About 3 \u00d7 10\u2079 water molecules per second',
            'About 3 \u00d7 10\u2076 water molecules per second',
            'About 10\u2078 ions per second \u2014 that is an ion channel\u2019s census, not water\u2019s',
            'Unmeasurable \u2014 water crosses only by dissolving in the lipid',
          ],
          answer: 1,
          explain: 'AQP1\u2019s measured throughput is about 3 \u00d7 10\u2079 water molecules per second per channel \u2014 the record that earned Agre a share of the 2003 Nobel Prize in Chemistry. The 10\u2078 figure is the ION rate of a generic channel (different census, wrong unit), the lipid-only route is orders of magnitude too slow, and the other powers are decimal slips.',
        },
        {
          q: 'Physiological saline is 0.9% w/v NaCl (molar mass 58.44 g/mol). What is its ideal osmolarity, and why does it match plasma?',
          options: [
            '154 mOsm/L \u2014 the molarity read as osmolarity',
            '308 mOsm/L \u2014 9 g/L \u00f7 58.44 = 154 mM, and NaCl doubles the particle census',
            '9 mOsm/L \u2014 grams confused with moles',
            '58.44 mOsm/L \u2014 the molar mass read as a concentration',
            '616 mOsm/L \u2014 the doubling applied twice',
          ],
          answer: 1,
          explain: 'The chain is 9 g/L \u00f7 58.44 g/mol = 0.154 mol/L = 154 mM, then i = 2 because each NaCl gives Na\u207a + Cl\u2212, so 2 \u00d7 154 = 308 mOsm/L \u2014 matching plasma\u2019s osmolarity, which is why the drip is isotonic. 154 mOsm/L forgets the ion count; 616 doubles twice; the rest confuse grams, moles and molar mass.',
        },
        {
          q: 'A cell holds \u03a8s = \u22122.49 bar and turgor \u03a8p = +2.0 bar. What is its water potential \u03a8, and which way does water move against pure water (\u03a8 = 0)?',
          options: [
            '\u03a8 = \u22124.49 bar \u2014 the potentials subtracted in the wrong direction',
            '\u03a8 = \u22122.49 bar \u2014 the pressure potential ignored',
            '\u03a8 = +2.0 bar \u2014 only the pressure counted',
            '\u03a8 = 0 bar \u2014 the two parts assumed to cancel',
            '\u03a8 = \u22120.49 bar \u2014 water would flow OUT of the cell into the pure water',
          ],
          answer: 4,
          explain: 'The register is a signed SUM: \u03a8 = \u03a8s + \u03a8p = \u22122.49 + 2.0 = \u22120.49 bar. Pure water sits at \u03a8 = 0, which is HIGHER than \u22120.49, and water moves toward the MORE NEGATIVE potential \u2014 so it flows OUT of the cell into the pure water. Subtracting (\u22124.49), dropping \u03a8p (\u22122.49) or taking only \u03a8p (+2.0) all misread the register.',
        },
      ],
    },

    /* ================================================================ */
    /* 13. the exercises                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'Graded exercises on the passive census',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State Fick\u2019s law of diffusion in words, naming each symbol and its units, and say what happens to the flux if the membrane thickness doubles with everything else fixed.',
              solution: [
                'Sol. The law prices a downhill crossing through a barrier of thickness dx.',
                'Take each symbol in turn: J is the flux \u2014 moles crossing per unit area per unit time; D is the diffusion coefficient \u2014 how mobile the molecule is in that medium, in cm\u00b2/s; A is the patch area; dC/dx is the concentration gradient \u2014 the drop dC over the distance dx.',
                'Assemble: $J = D\\,A\\,\\frac{dC}{dx}$ \u2014 flux equals diffusivity, times area, times the gradient.',
                'Now, double the thickness: dx enters the denominator, so doubling dx HALVES the gradient and halves the flux.',
                'Hence the law\u2019s moral: thin barriers and steep drops are worth exactly their factors \u2014 and no ATP is spent anywhere.',
              ],
              answer: 'J = D \u00d7 A \u00d7 dC/dx; doubling the membrane thickness halves the flux',
            },
            {
              q: 'A plant cell is placed in pure water. Name the tonicity of the medium, the cell\u2019s resulting state, and the pressure that builds inside it.',
              solution: [
                'Sol. Compare the censuses: pure water has zero solutes, the cell has plenty.',
                'So, the medium is HYPOTONIC \u2014 leaner than the cell\u2019s interior.',
                'Osmosis runs water inward, and the swollen protoplast presses on the rigid wall.',
                'The wall pushes back: that pressure is turgor pressure, typically 0.5\u20131 MPa in herbaceous cells (about 0.7 MPa is a fair instance).',
                'Hence the state: the cell is TURGID \u2014 firm, upright, and in no danger of bursting, because the wall catches what an animal cell\u2019s membrane cannot.',
              ],
              answer: 'Hypotonic; the cell becomes turgid, with turgor pressure of about 0.7 MPa typical',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Convert physiological saline\u2019s label \u2014 0.9% w/v NaCl \u2014 into grams per litre and then into millimolar concentration (molar mass 58.44 g/mol).',
              solution: [
                'Sol. The label means 0.9 g dissolved in each 100 mL of solution.',
                'Scale to a litre: $0.9 \\times 10 = 9$ g per litre.',
                'Convert to moles: $9 \\div 58.44 = 0.154$ mol per litre.',
                'Read in millimoles: 0.154 mol/L is 154 mM.',
                'Hence the molarity of the standard bag: 154 mM \u2014 the ion count is a separate step, coming next.',
              ],
              answer: '9 g/L; 9 / 58.44 = 0.154 mol/L = 154 mM',
            },
            {
              q: 'Continuing, compute the ideal osmolarity of physiological saline and state why the bag is safe to drip into blood.',
              solution: [
                'Sol. Osmolarity counts particles, and NaCl dissociates completely into Na\u207a + Cl\u2212.',
                'So the van\u2019t Hoff factor is i = 2 \u2014 two particles per formula unit.',
                'Multiply: $2 \\times 154 = 308$ mOsm/L.',
                'Check against the register: human plasma runs about 308 mOsm/L.',
                'Hence the verdict: the bag is isotonic with blood \u2014 red cells neither swell nor crenate as they pass through.',
              ],
              answer: '2 \u00d7 154 = 308 mOsm/L \u2014 isotonic with plasma',
            },
            {
              q: 'A small molecule with diffusion coefficient D = 1 \u00d7 10\u207b\u2076 cm\u00b2/s must cross a slab 10 \u00b5m thick by diffusion alone. How long does delivery take?',
              solution: [
                'Sol. Use the squared time law: $t \\sim x^2/(2D)$.',
                'Convert the distance: 10 \u00b5m = 1 \u00d7 10\u207b\u00b3 cm.',
                'Square it: $x^2 = 10^{-6}$ cm\u00b2.',
                'Divide by twice the diffusivity: $t = 10^{-6}/(2 \\times 10^{-6}) = 0.5$ s.',
                'Hence the price: half a second across a cell-sized slab \u2014 diffusion is fast exactly where cells are small.',
              ],
              answer: 'About 0.5 s',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The chapter\u2019s census: glucose (D = 1 \u00d7 10\u207b\u00b9\u2070 cm\u00b2/s) crosses a bilayer 7.5 nm thick through a patch of 1 \u00d7 10\u207b\u2076 cm\u00b2, driven by a concentration difference of 1 \u00d7 10\u207b\u2074 mol/cm\u00b3. Compute the flux J.',
              figures: [
                {
                  caption: 'The Fick slab: the concentrated outside, the 7.5 nm bilayer, the highlighted patch, and the flux arrow carrying the computed result.',
                  svg: cell3BS1({ aria: 'The Fick census diagram: a concentrated reservoir of one times ten to the minus four moles per cubic centimetre outside, a membrane slab of thickness dx equals seven point five nanometres with a highlighted patch of area one times ten to the minus six square centimetres, a near-empty inside, an arrow labelled net flux J, and the result J equals one point three three times ten to the minus fourteen moles per second, passive down the gradient.' }),
                },
              ],
              solution: [
                'Sol. Assemble Fick\u2019s law: $J = D\\,A\\,\\frac{\\Delta C}{\\Delta x}$.',
                'Take the drive first: $\\frac{10^{-4}}{7.5 \\times 10^{-7}} = 133$ mol/cm\u2074 \u2014 the fall per unit distance.',
                'Multiply the easy pair: $D \\times A = 10^{-10} \\times 10^{-6} = 10^{-16}$.',
                'Finish: $J = 10^{-16} \\times 133 = 1.33 \\times 10^{-14}$ mol/s.',
                'Sanity-check with Avogadro: about 8,000 molecules per second cross the patch \u2014 real, but far short of a cell\u2019s needs.',
                'Hence the census: $1.33 \\times 10^{-14}$ mol/s through the patch, passive and unhurried.',
              ],
              answer: 'J = 1.33 \u00d7 10\u207b\u00b9\u2074 mol/s',
            },
            {
              q: 'Compute the osmotic pressure of a 0.3 M sucrose solution at 300 K (R = 0.0821 L\u00b7atm/(mol\u00b7K)), and state it also in bar.',
              solution: [
                'Sol. van\u2019t Hoff\u2019s law: $\\pi = MRT$.',
                'Sucrose does not ionize, so M is already the particle census \u2014 no factor of i.',
                'Multiply: $\\pi = 0.3 \\times 0.0821 \\times 300 = 7.389$ atm, printed 7.39 atm.',
                'Convert to the bar register: $7.39 \\times 1.01325 \\approx 7.48$ bar.',
                'Hence the pressure: about 7.39 atm (7.5 bar) \u2014 enough to support a water column of roughly 76 m, and the same band as plant turgor.',
              ],
              answer: '\u03c0 = 7.39 atm \u2248 7.5 bar',
            },
            {
              q: 'How long does diffusion take to deliver across a slab 1 cm thick at D = 1 \u00d7 10\u207b\u2076 cm\u00b2/s \u2014 and how many times longer than the 10 \u00b5m slab of exercise 5 is that?',
              solution: [
                'Sol. Same law, bigger x: $t = x^2/(2D)$ with $x = 1$ cm.',
                'Square: $x^2 = 1$ cm\u00b2.',
                'Divide: $t = 1/(2 \\times 10^{-6}) = 5 \\times 10^5$ s.',
                'Convert to days: $5 \\times 10^5 \\div 86{,}400 = 5.787$, printed 5.79 days.',
                'Take the ratio: the 1 cm slab is 1,000 times farther, so by the squared law the time is $1000^2 = 10^6$ times longer \u2014 0.5 s against 5.79 days.',
                'Hence the lesson of the square: diffusion is local; distances grow by thousands and times grow by millions.',
              ],
              answer: '5 \u00d7 10\u2075 s \u2248 5.79 days \u2014 a million times the 0.5 s of the 10 \u00b5m slab',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Compute the solute potential \u03a8s of a 0.1 M sucrose solution at 300 K (R = 0.0831 L\u00b7bar/(mol\u00b7K)).',
              solution: [
                'Sol. The NCERT register: $\\Psi_s = -iCRT$.',
                'Sucrose does not ionize, so i = 1.',
                'Substitute: $\\Psi_s = -1 \\times 0.1 \\times 0.0831 \\times 300$.',
                'Multiply: $0.1 \\times 0.0831 = 0.00831$, and $0.00831 \\times 300 = 2.493$.',
                'Hence the potential: \u03a8s = \u22122.49 bar \u2014 negative because solutes always pull water\u2019s potential down.',
              ],
              answer: '\u03a8s = \u22122.49 bar',
            },
            {
              q: 'The cell of exercise 9 carries turgor of +2.0 bar. Compute its total water potential \u03a8, and decide whether it gains water from, or loses water to, pure water.',
              figures: [
                {
                  caption: 'The \u03a8 ladder: the solute bar down to \u22122.49, the pressure bar up +2.0, the net bar at \u22120.49 \u2014 and the water arrow.',
                  svg: cell3BS3({ aria: 'A water potential ladder: a bar downward from zero to minus two point four nine bar labelled solute potential of a zero point one molar sucrose solution at three hundred kelvin; a bar upward to plus two point zero bar labelled the wall push; a small net bar to minus zero point four nine bar labelled the cell water potential; an arrow showing water flowing in toward the more negative potential, with the caption add do not subtract.' }),
                },
              ],
              solution: [
                'Sol. The register is a signed sum: $\\Psi = \\Psi_s + \\Psi_p$.',
                'Substitute: $\\Psi = -2.49 + 2.0$.',
                'Add: $\\Psi = -0.49$ bar.',
                'Compare with pure water: pure water sits at \u03a8 = 0, which is HIGHER than \u22120.49.',
                'Water moves toward the more negative potential \u2014 so it flows OUT of the cell into the pure water.',
                'Hence the ladder\u2019s verdict: \u03a8 = \u22120.49 bar, and even a turgid cell loses water to pure water.',
              ],
              answer: '\u03a8 = \u22120.49 bar; the cell loses water to pure water',
            },
            {
              q: 'A fast channel passes 10\u2078 ions per second; a fast carrier passes 10\u2074 molecules per second and a slow carrier 10\u00b2. Compute the two outrun ratios and state the band they define.',
              solution: [
                'Sol. Divide the channel\u2019s rate by each carrier\u2019s.',
                'Fast edge: $10^8 \\div 10^4 = 10^4$ \u2014 the channel outruns the fast carrier ten thousandfold.',
                'Slow edge: $10^8 \\div 10^2 = 10^6$ \u2014 a millionfold against the slow carrier.',
                'So, the band: $10^4$ to $10^6$, i.e. 10,000 to 1,000,000 times \u2014 the price of a carrier\u2019s molecular handshake.',
                'Hence the reading: pores outrun turnstiles by four to six orders of magnitude, yet both stay passive \u2014 the difference is capacity, not cost.',
              ],
              answer: '10\u2074 (10,000) times against the fast carrier and 10\u2076 (1,000,000) times against the slow one \u2014 the 10\u2074\u201310\u2076 band',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Audit the whole saline standard in one pass: 0.9% w/v NaCl to grams per litre to millimolar to milliosmolar, ending with the clinical verdict.',
              figures: [
                {
                  caption: 'The saline audit as three ascending bars: the bottle label 9 g/L, the molarity 154 mM, the osmolarity 308 mOsm/L.',
                  svg: cell3BS2({ aria: 'Three ascending bars auditing physiological saline: a first bar labelled nine grams per litre, the bottle label; a second taller bar labelled one hundred fifty four millimolar from nine divided by fifty eight point four four; a third tallest bar labelled three hundred eight milliosmolar because sodium chloride ionizes into two particles; one bottle label, three numbers.' }),
                },
              ],
              solution: [
                'Sol. Run the chain link by link.',
                'Mass link: 0.9% w/v = 0.9 g per 100 mL = 9 g/L.',
                'Molar link: $9 \\div 58.44 = 0.154$ mol/L = 154 mM.',
                'Particle link: NaCl \u2192 Na\u207a + Cl\u2212, so i = 2 and the osmolarity is $2 \\times 154 = 308$ mOsm/L.',
                'Clinical link: plasma runs about 308 mOsm/L, so the bag matches the blood.',
                'Hence the audit: 9 g/L \u2192 154 mM \u2192 308 mOsm/L \u2014 isotonic with plasma, which is why the drip is called normal.',
              ],
              answer: '9 g/L = 154 mM, osmolarity 308 mOsm/L \u2014 isotonic with plasma',
            },
            {
              q: 'Convert the turgor instance of 0.7 MPa into bar and into atmospheres (1 MPa = 10 bar; 1 atm = 1.01325 bar), and say what such a pressure does for a herbaceous plant.',
              solution: [
                'Sol. Two unit bridges, then the biology.',
                'To bar: $0.7 \\times 10 = 7$ bar.',
                'To atmospheres: $7 \\div 1.01325 \\approx 6.9$ atm.',
                'Compare with van\u2019t Hoff: a 0.3 M sugar solution at 300 K presses 7.39 atm \u2014 the same band; plant turgor is osmotic pressure stored against a wall.',
                'Hence the verdict: 0.7 MPa = 7 bar \u2248 6.9 atm of quiet firmness \u2014 the pressure that keeps seedlings upright and leaves expanded.',
              ],
              answer: '7 bar, about 6.9 atm \u2014 turgor that keeps the plant standing',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A fantasy bacterium grows as a cube 1 cm on a side and must receive a nutrient signal from its surface to its centre by diffusion alone (D = 1 \u00d7 10\u207b\u2076 cm\u00b2/s). Price the delay, compare it with a 10 \u00b5m cell, and conclude why cells are small.',
              solution: [
                'Sol. Apply the squared time law to the fantasy geometry.',
                'Cell-sized first: a 10 \u00b5m slab delivers in $t = (10^{-3})^2/(2 \\times 10^{-6}) = 0.5$ s \u2014 instant on the biology\u2019s clock.',
                'Fantasy-sized: a 1 cm slab delivers in $1/(2 \\times 10^{-6}) = 5 \\times 10^5$ s.',
                'Convert: $5 \\times 10^5$ s is 5.79 days \u2014 the signal arrives before the corpse.',
                'Take the ratio: 1 cm is 1,000-fold farther, and $1000^2$ is 1,000,000-fold slower.',
                'Hence the conclusion: the squared law makes bulk diffusion useless past a few tens of micrometres \u2014 cells stay small, and anything larger builds circulation to do the delivering.',
              ],
              answer: '5.79 days for the 1 cm cube versus 0.5 s for the 10 \u00b5m cell \u2014 a 1,000-fold distance costs a 1,000,000-fold time',
            },
            {
              q: 'One AQP1 channel passes 3 \u00d7 10\u2079 water molecules per second; a GLUT-style carrier manages 10\u2074 molecules per second. How long would each take to pass 3 \u00d7 10\u2079 molecules, and what does the comparison teach about the two door designs?',
              solution: [
                'Sol. Convert each rate into a delivery time for the same consignment.',
                'The channel: $3 \\times 10^9 \\div 3 \\times 10^9$ per second = 1 s \u2014 the consignment crosses in one second.',
                'The carrier: $3 \\times 10^9 \\div 10^4$ per second = $3 \\times 10^5$ s.',
                'Convert the carrier\u2019s time: $3 \\times 10^5 \\div 86{,}400 = 3.47$ days.',
                'Take the ratio: 3.47 days against 1 second \u2014 the 10\u2076-fold outrun of a pore over a turnstile.',
                'Hence the teaching: channels buy speed with a permanently open tube and coarse selectivity; carriers buy selectivity and control with a handshake \u2014 and pay 10\u2074\u201310\u2076-fold in rate.',
              ],
              answer: 'The channel: 1 s; the carrier: about 3.47 days \u2014 the pore\u2019s million-fold outrun made concrete',
            },
          ],
        },
      ],
    },
  ],
}
