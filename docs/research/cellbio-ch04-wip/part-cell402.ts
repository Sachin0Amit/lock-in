import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell402.ts — the part file for CELL-BIOLOGY lesson 4.2
 * "The Two Faces of the ER" (EXAM-GAP LANE RUN 43, seat cell402, task 5-b).
 *
 * The lesson: the envelope’s second face. Lesson 4.1 walked the nuclear
 * envelope and its pores — the gates that decide what traffic passes INTO
 * the envelope. This one steps through the far wall, because the envelope’s
 * outer membrane runs continuously into a second, vaster face spread across
 * the whole cytoplasm: the endoplasmic reticulum. The ER claims MORE THAN
 * HALF of a typical cell’s total membrane (100 units total, the ER alone
 * more than 50) and manufactures nearly everything the endomembrane system
 * later ships. The rough face (ribosome-studded): every protein of the
 * secretory path lands here first, threading the Sec61 translocon as it is
 * made — the handshake named here, priced fully in 4.5. The smooth face’s
 * three trades: ALL membrane phospholipids built on the cytosolic leaflet
 * with flippases evening the books (the bilayer’s balanced growth); the
 * hepatic detox line, cytochrome P450 — 57 functional human CYP genes
 * oxidising hydrophobic poisons water-soluble (CYP3A4 the workhorse,
 * grapefruit juice its famous inhibitor); and the muscle’s ER, the
 * sarcoplasmic reticulum, whose calcium ladder runs 1,000-fold — 0.1 µM
 * free Ca²⁺ at rest against ~100 µM in the lumen, SERCA pumping uphill at
 * 1 ATP per 2 ions, release channels firing the store back in milliseconds
 * — the twitch’s electricity.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell402.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: the vivid warm block copied verbatim from the ch.3 exemplar
 * renamed c42/f42, helpers prefixed cell4 so no sibling seat collides;
 * SVG text is PLAIN — en dashes for ranges, U+2212 for minus, Unicode
 * superscripts, never a caret, never a dollar sign.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c42 = {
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
const f42 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use    */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r4 = (v: number): number => Math.round(v * 10) / 10

const cell4Txt = (
  x: number, y: number, s: string,
  size = 12.5, color = c42.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4(x)}" y="${r4(y)}" font-family="${f42}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c42.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4(x1)}" y1="${r4(y1)}" x2="${r4(x2)}" y2="${r4(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Dot = (x: number, y: number, color = c42.ink, r = 3.4): string =>
  `<circle cx="${r4(x)}" cy="${r4(y)}" r="${r}" fill="${color}"/>`

const cell4Ring = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r4(x)}" cy="${r4(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r4(cx)}" cy="${r4(cy)}" rx="${r4(rx)}" ry="${r4(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4Rect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Block = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4(x)}" y="${r4(y)}" width="${r4(w)}" height="${r4(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4Path = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r4(x1)} ${r4(y1)} L ${r4(x)} ${r4(y)} L ${r4(x2)} ${r4(y2)} Z" fill="${color}"/>`
}

const cell4Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c42.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4Line(x1, y1, x2, y2, color, w, dash) + cell4Head(x2, y2, a, color, 8.5)
}

const cell4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c42.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the ER as a city map: nucleus, rough quarter, smooth quarter, SR district */
const cell4Fig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4Txt(W / 2, 26, 'the ER as a city map: one continuous network with three working districts', 13, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 48, 'the envelope’s outer membrane is its northern face; the SR is the muscle’s own district, reservoir and all', 11.5, c42.tealInk, 'middle'))

  /* the nucleus, continuous with the network */
  parts.push(cell4Ring(160, 140, 72, c42.panel, c42.teal, 2.4))
  parts.push(cell4Txt(160, 132, 'NUCLEUS', 12, c42.tealInk, 'middle', '700'))
  parts.push(cell4Txt(160, 150, 'the envelope’s outer', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(160, 164, 'membrane = the ER’s', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(160, 178, 'northern face', 10.5, c42.tealInk, 'middle'))
  for (let i = 0; i < 8; i++) {
    const a = (-0.7 + i * 0.4) * Math.PI
    parts.push(cell4Dot(160 + 72 * Math.cos(a), 140 + 72 * Math.sin(a), c42.amber, 3.6))
  }
  parts.push(cell4Txt(160, 236, 'pores (from 4.1)', 9.5, c42.amber, 'middle', '700'))

  /* the rough quarter: studded cisternae */
  parts.push(cell4Rect(290, 84, 330, 150, c42.panel2, c42.green, 2))
  parts.push(cell4Txt(455, 106, 'THE ROUGH QUARTER', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(455, 122, 'ribosome-studded sheets — the secretory path lands here first', 10, c42.tealInk, 'middle'))
  for (let r = 0; r < 3; r++) {
    const y = 150 + r * 24
    parts.push(cell4Path(`M 310 ${y} C 350 ${y - 9}, 390 ${y + 9}, 440 ${y} S 530 ${y - 9}, 600 ${y}`, c42.green, 2.6))
    for (let i = 0; i < 8; i++) {
      const x = 316 + i * 36
      parts.push(cell4Dot(x, y - 7, c42.orange, 4.2))
    }
  }
  parts.push(cell4Txt(455, 220, 'studs = ribosomes · translocon = Sec61 (priced in 4.5)', 10, c42.amber, 'middle', '700'))

  /* the smooth quarter: tubules + three trade badges */
  parts.push(cell4Rect(290, 258, 330, 168, c42.panel, c42.orange, 2))
  parts.push(cell4Txt(455, 280, 'THE SMOOTH QUARTER', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(455, 296, 'tubular, ribosome-free — three trades under one roof', 10, c42.tealInk, 'middle'))
  parts.push(cell4Path('M 310 318 C 350 306, 390 330, 440 318 S 530 306, 600 318', c42.orange, 2.6))
  parts.push(cell4Path('M 310 340 C 360 328, 410 352, 470 340 S 550 328, 600 340', c42.orange, 2.6))
  const badges: [string, string, string][] = [
    ['LIPID', 'builds every', 'membrane phospholipid'],
    ['P450', 'oxidises poisons', 'water-soluble'],
    ['Ca²⁺', 'the SR ladder’s', 'home ledger'],
  ]
  for (let i = 0; i < 3; i++) {
    const bx = 302 + i * 104
    parts.push(cell4Rect(bx, 354, 96, 60, c42.panel2, c42.amber, 2))
    parts.push(cell4Txt(bx + 48, 374, badges[i]![0], 11.5, c42.ink, 'middle', '700'))
    parts.push(cell4Txt(bx + 48, 390, badges[i]![1], 8.5, c42.tealInk, 'middle'))
    parts.push(cell4Txt(bx + 48, 404, badges[i]![2], 8.5, c42.tealInk, 'middle'))
  }

  /* the SR district */
  parts.push(cell4Rect(660, 84, 280, 342, c42.panel, c42.red, 2))
  parts.push(cell4Txt(800, 106, 'THE SR DISTRICT', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 122, 'the muscle’s ER — the sarcoplasmic reticulum', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Rect(690, 140, 220, 56, c42.panel2, c42.amber, 2))
  parts.push(cell4Txt(800, 172, 'the myofibril it sleeves', 10.5, c42.amber, 'middle', '700'))
  parts.push(cell4Rect(690, 214, 220, 92, c42.white, c42.green, 2.4))
  parts.push(cell4Rect(690, 214, 220, 62, c42.panel, c42.green, 2.4))
  parts.push(cell4Txt(800, 252, 'LUMEN: ~100 µM free Ca²⁺', 11, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 296, 'CYTOSOL: ~0.1 µM — the floor', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(800, 326, 'the 1,000-fold ladder lives here', 10.5, c42.red, 'middle', '700'))
  parts.push(cell4Txt(800, 360, 'SERCA up · release channels down', 10, c42.amber, 'middle', '700'))
  parts.push(cell4Txt(800, 390, 'the twitch is this ladder’s electricity', 10, c42.tealInk, 'middle'))

  /* connector: the network feeds the district — one lumen */
  parts.push(cell4Arrow(622, 342, 658, 342, c42.teal, 2.2))
  parts.push(cell4Txt(640, 330, 'one', 8.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(640, 360, 'lumen', 8.5, c42.tealInk, 'middle'))

  parts.push(cell4Rect(70, 436, 870, 26, c42.panel, c42.teal, 1.6))
  parts.push(cell4Txt(505, 454, 'one network, three economies — protein exit · lipid + detox · the calcium ladder — manufactured here, shipped everywhere', 11.5, c42.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F2 — the SR’s calcium ladder as a log-scale bar pair */
const cell4Fig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4Txt(W / 2, 26, 'the SR’s calcium ladder on a log scale: a 1,000-fold climb priced in three decades', 13, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 48, 'each gridline is a tenfold step — the floor sits at 10⁻⁷ M, the ceiling at 10⁻⁴ M, the trigger in between', 11.5, c42.tealInk, 'middle'))

  const ox = 130
  const px = 150 // pixels per decade
  const axisY = 340
  parts.push(cell4Line(ox, axisY, ox + 5 * px, axisY, c42.ink, 2.4))
  parts.push(cell4Arrow(ox + 5 * px, axisY, ox + 5 * px + 16, axisY, c42.ink, 2))
  const ticks: [number, string][] = [[0, '10⁻⁸'], [1, '10⁻⁷'], [2, '10⁻⁶'], [3, '10⁻⁵'], [4, '10⁻⁴'], [5, '10⁻³']]
  for (const [d, lab] of ticks) {
    const tx = ox + d * px
    parts.push(cell4Line(tx, axisY, tx, axisY + 8, c42.ink, 2))
    parts.push(cell4Txt(tx, axisY + 26, lab + ' M', 11, c42.ink, 'middle'))
  }
  parts.push(cell4Txt(ox + 2.5 * px, axisY + 46, 'free Ca²⁺ concentration (molar, log scale)', 11, c42.ink, 'middle', '700'))

  /* the cytosol bar: one decade of log length */
  parts.push(cell4Block(ox, 120, px, 34, c42.panel2, c42.orange, 2.4))
  parts.push(cell4Txt(ox + px + 14, 136, 'resting cytosol — 0.1 µM (10⁻⁷ M): the floor', 12, c42.orange, 'start', '700'))
  parts.push(cell4Txt(ox + px + 14, 152, 'tenfold below the trigger — the headroom that keeps rest quiet', 10, c42.tealInk, 'start'))

  /* the trigger marker */
  parts.push(cell4Line(ox + 2 * px, 92, ox + 2 * px, 338, c42.amber, 2, '5 4'))
  parts.push(cell4Txt(ox + 2 * px, 84, 'trigger threshold ~1 µM (10⁻⁶ M)', 11, c42.amber, 'middle', '700'))

  /* the lumen bar: four decades */
  parts.push(cell4Block(ox, 228, 4 * px, 34, c42.panel, c42.green, 2.4))
  parts.push(cell4Txt(ox + 4 * px + 14, 244, 'SR lumen — 100 µM (10⁻⁴ M): the ceiling', 12, c42.green, 'start', '700'))
  parts.push(cell4Txt(ox + 4 * px + 14, 260, 'the store the channels empty in milliseconds', 10, c42.tealInk, 'start'))

  /* SERCA up, release down */
  parts.push(cell4Arrow(ox + 245, 220, ox + 245, 166, c42.green, 2.6))
  parts.push(cell4Txt(ox + 258, 190, 'SERCA pumps uphill — 1 ATP per 2 Ca²⁺', 11, c42.green, 'start', '700'))
  parts.push(cell4Arrow(ox + 640, 166, ox + 640, 220, c42.red, 2.6))
  parts.push(cell4Txt(ox + 652, 196, 'release channels fire it', 11, c42.red, 'start', '700'))
  parts.push(cell4Txt(ox + 652, 210, 'back — milliseconds', 11, c42.red, 'start', '700'))

  /* the ratio bracket */
  parts.push(cell4Line(ox, 296, ox + 4 * px, 296, c42.mid, 1.8))
  parts.push(cell4Line(ox, 292, ox, 300, c42.mid, 1.8))
  parts.push(cell4Line(ox + 4 * px, 292, ox + 4 * px, 300, c42.mid, 1.8))
  parts.push(cell4Txt(ox + 2 * px, 284, '×1,000 — exactly three decades', 12, c42.mid, 'middle', '700'))

  parts.push(cell4Rect(70, 392, 840, 30, c42.panel, c42.amber, 2))
  parts.push(cell4Txt(490, 406, '0.1 µM × 1,000 = 100 µM — the ladder the twitch runs on', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(490, 418, 'up by pump (slow, ATP-bought) · down by channel (fast, gate-swung)', 10, c42.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F3 — the flippase bilayer: one-sided synthesis, the flip that evens the books */
const cell4Fig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4Txt(W / 2, 26, 'the balanced bilayer: synthesis lays ONE leaflet, flippase evens the books', 13, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 48, 'all new membrane phospholipids are built on the ER’s cytosolic leaflet — the far leaflet is stocked by movers', 11.5, c42.tealInk, 'middle'))

  /* water regions: cytosol above, lumen below */
  parts.push(cell4Block(70, 76, 560, 52, c42.panel2, c42.teal, 1.6))
  parts.push(cell4Txt(88, 106, 'CYTOSOL — the synthesis enzymes’ side', 12, c42.tealInk, 'start', '700'))
  parts.push(cell4Block(70, 280, 560, 52, c42.panel2, c42.teal, 1.6))
  parts.push(cell4Txt(88, 310, 'ER LUMEN — the far side, stocked by the flip', 12, c42.tealInk, 'start', '700'))

  /* the bilayer: cytosolic heads at 152, midline 210, luminal heads 268 */
  const headY1 = 152
  const midY = 210
  const headY2 = 268
  for (let i = 0; i < 14; i++) {
    const x = 106 + i * 36
    const isNew = i === 3 || i === 8 || i === 12
    parts.push(cell4Line(x - 3, headY1 + 9, x - 4, midY - 2, c42.amber, 2.2))
    parts.push(cell4Line(x + 3, headY1 + 9, x + 4, midY - 2, c42.amber, 2.2))
    parts.push(cell4Ring(x, headY1, 8.5, isNew ? c42.panel : c42.panel2, isNew ? c42.red : c42.orange, isNew ? 2.6 : 2.2))
    parts.push(cell4Line(x - 3, headY2 - 9, x - 4, midY + 2, c42.amber, 2.2))
    parts.push(cell4Line(x + 3, headY2 - 9, x + 4, midY + 2, c42.amber, 2.2))
    parts.push(cell4Ring(x, headY2, 8.5, c42.panel2, c42.orange, 2.2))
  }
  parts.push(cell4Line(90, midY, 630, midY, c42.teal, 1.8, '5 5'))
  parts.push(cell4Txt(360, 202, 'the hydrophobic midline', 10, c42.tealInk, 'middle', '700'))

  /* the new-lipid callout */
  parts.push(cell4Arrow(214, 126, 214, 142, c42.red, 2))
  parts.push(cell4Txt(360, 120, 'the ringed heads: ALL new lipids land HERE — cytosolic leaflet only', 10.5, c42.red, 'middle', '700'))

  /* the flippase: a pump straddling the membrane, flipping one lipid across */
  parts.push(cell4Ellipse(500, 210, 17, 36, c42.panel, c42.green, 2.4))
  parts.push(cell4Txt(500, 206, 'F', 11, c42.green, 'middle', '700'))
  parts.push(cell4Txt(500, 220, 'flip', 8, c42.green, 'middle'))
  parts.push(cell4Path('M 470 152 C 442 190, 442 238, 470 268', c42.green, 2.4))
  parts.push(cell4Head(473, 271, 47, c42.green, 9))
  parts.push(cell4Txt(522, 186, 'flippase — ATP-driven,', 10.5, c42.green, 'start', '700'))
  parts.push(cell4Txt(522, 202, 'one-way, headgroup-choosy', 9.5, c42.tealInk, 'start'))
  parts.push(cell4Txt(522, 222, 'ATP spent per cargo carried', 9.5, c42.tealInk, 'start'))

  /* the side cards */
  parts.push(cell4Rect(660, 76, 280, 84, c42.panel, c42.green, 2))
  parts.push(cell4Txt(800, 100, 'FLIPPASE', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 120, 'ATP-driven · one-way · selective', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(800, 138, 'the named mover — evens the books', 10.5, c42.tealInk, 'middle'))

  parts.push(cell4Rect(660, 172, 280, 84, c42.panel2, c42.amber, 2))
  parts.push(cell4Txt(800, 196, 'SCRAMBLASE', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 216, 'ATP-free · two-way · non-selective', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(800, 234, 'the fast equilibrator of the two leaflets', 10.5, c42.tealInk, 'middle'))

  parts.push(cell4Rect(660, 268, 280, 110, c42.panel, c42.red, 2))
  parts.push(cell4Txt(800, 292, 'WITHOUT THE FLIP', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 312, 'the cytosolic leaflet outgrows the luminal', 10, c42.tealInk, 'middle'))
  parts.push(cell4Txt(800, 330, 'the bilayer buckles toward the cytosol', 10, c42.tealInk, 'middle'))
  parts.push(cell4Txt(800, 350, '(qualitative geometry — no number invented)', 9, c42.tealInk, 'middle'))

  parts.push(cell4Rect(70, 392, 870, 30, c42.panel, c42.teal, 1.6))
  parts.push(cell4Txt(505, 406, 'balanced growth: one leaflet built, both leaflets stocked — the ER’s membrane arithmetic', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(505, 418, 'the bilayer’s two faces grow together or the network cannot grow at all', 10, c42.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F4 — the hepatic P450 detox line */
const cell4Fig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 400
  parts.push(cell4Txt(W / 2, 26, 'the hepatic smooth ER’s detox line: hydrophobic in, water-soluble out', 13, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 48, 'cytochrome P450 oxidises — each –OH added buys water solubility and the kidney’s exit', 11.5, c42.tealInk, 'middle'))

  parts.push(cell4Rect(60, 96, 190, 96, c42.panel2, c42.amber, 2))
  parts.push(cell4Txt(155, 120, 'HYDROPHOBIC DRUG', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(155, 140, 'lipid-soluble — it soaks', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(155, 156, 'into every membrane;', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(155, 172, 'water refuses to carry it', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Arrow(252, 144, 286, 144, c42.amber, 2.4))

  parts.push(cell4Rect(286, 84, 220, 120, c42.panel, c42.green, 2))
  parts.push(cell4Txt(396, 106, 'THE P450 STATION', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Ring(396, 140, 26, c42.white, c42.green, 2.4))
  parts.push(cell4Dot(396, 140, c42.amber, 7))
  parts.push(cell4Txt(396, 182, 'cytochrome P450 — oxidase', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(396, 198, 'adds –OH, one oxygen at a time', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Arrow(508, 144, 542, 144, c42.amber, 2.4))

  parts.push(cell4Rect(542, 96, 180, 96, c42.panel2, c42.orange, 2))
  parts.push(cell4Txt(632, 120, 'HYDROXYLATED', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(632, 140, 'drug–OH: now polar,', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(632, 156, 'water accepts it —', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(632, 172, 'solubility bought', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Arrow(724, 144, 758, 144, c42.amber, 2.4))

  parts.push(cell4Rect(758, 96, 182, 96, c42.panel, c42.green, 2))
  parts.push(cell4Txt(849, 120, 'EXCRETABLE', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(849, 140, 'the kidney’s exit —', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(849, 156, 'blood cleared,', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4Txt(849, 172, 'cell safe', 9.5, c42.tealInk, 'middle'))

  parts.push(cell4Rect(60, 236, 430, 92, c42.panel, c42.red, 2.2))
  parts.push(cell4Txt(275, 260, 'THE GRAPEFRUIT TRAP', 11.5, c42.red, 'middle', '700'))
  parts.push(cell4Txt(275, 280, 'grapefruit juice blocks CYP3A4 — the line stalls,', 10, c42.ink, 'middle'))
  parts.push(cell4Txt(275, 296, 'the drug’s blood level rises without any', 10, c42.ink, 'middle'))
  parts.push(cell4Txt(275, 312, 'change of dose — a real, documented interaction', 10, c42.ink, 'middle'))

  parts.push(cell4Rect(520, 236, 420, 92, c42.panel2, c42.amber, 2))
  parts.push(cell4Txt(730, 260, 'THE 57-GENE SUPERFAMILY', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(730, 280, 'CYP3A4 = family 3 · subfamily A · gene 4', 10.5, c42.amber, 'middle', '700'))
  parts.push(cell4Txt(730, 296, 'isoforms overlap, substrates stack —', 10, c42.tealInk, 'middle'))
  parts.push(cell4Txt(730, 312, 'the mix prices every prescription', 10, c42.tealInk, 'middle'))

  parts.push(cell4Rect(70, 352, 870, 34, c42.panel, c42.teal, 1.6))
  parts.push(cell4Txt(505, 366, 'hydrophobic in → hydroxylated → water-soluble → excretable: the smooth face’s quiet pharmacy', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(505, 380, 'the hepatic smooth ER proliferates under drug load — one reason tolerance builds', 10, c42.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside exercise figures arrays)            */
/* ================================================================== */

/* S-fig — the membrane-share bar */
const cell4S1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4Txt(380, 28, 'the register: 100 units of total membrane, the ER alone above 50', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4Block(80, 66, 480, 44, c42.panel, c42.green, 2))
  parts.push(cell4Txt(320, 94, 'ER: more than 50 of the 100 units', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Block(80, 126, 96, 44, c42.panel2, c42.orange, 2))
  parts.push(cell4Txt(80 + 48, 154, 'plasma', 10.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(80 + 48, 168, 'membrane', 10.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(196, 148, '≈ 5–10 units — the ER outweighs it at least fivefold', 11, c42.orange, 'start', '700'))
  parts.push(cell4Arrow(80, 212, 560, 212, c42.teal, 2.4))
  parts.push(cell4Txt(320, 234, 'rivals COMBINED hold under 50 — the dominance is arithmetic', 11.5, c42.teal, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the calcium ladder, small */
const cell4S2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell4Txt(380, 28, 'the ladder in three moves: floor, factor, ceiling', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4Block(60, 66, 200, 52, c42.panel2, c42.orange, 2))
  parts.push(cell4Txt(160, 88, 'floor: 0.1 µM', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(160, 106, '(10⁻⁷ M at rest)', 10, c42.tealInk, 'middle'))
  parts.push(cell4Arrow(268, 92, 352, 92, c42.amber, 2.6))
  parts.push(cell4Txt(310, 78, '×1,000', 12.5, c42.orange, 'middle', '700'))
  parts.push(cell4Txt(310, 112, '3 decades', 10, c42.tealInk, 'middle'))
  parts.push(cell4Block(360, 66, 220, 52, c42.panel, c42.green, 2))
  parts.push(cell4Txt(470, 88, 'ceiling: 100 µM', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(470, 106, '(10⁻⁴ M in the lumen)', 10, c42.tealInk, 'middle'))
  parts.push(cell4Line(60, 150, 700, 150, c42.amber, 1.8, '5 4'))
  parts.push(cell4Txt(380, 170, 'trigger ~1 µM (10⁻⁶ M) — tenfold above the floor: quiet rest, quick fire', 11.5, c42.amber, 'middle', '700'))
  parts.push(cell4Block(60, 196, 640, 44, c42.panel, c42.green, 2))
  parts.push(cell4Txt(380, 216, 'SERCA pays 1 ATP per 2 Ca²⁺ — 0.5 ATP per ion — to hold the floor', 12, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(380, 232, '1,000 stored ions cost ~500 ATP of standing rent', 10, c42.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the flippase leaflet books, small */
const cell4S3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 240
  parts.push(cell4Txt(380, 28, 'the leaflet books: ~1 new lipid per 100 existing per turnover', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(380, 46, 'synthesis lays the cytosolic leaflet only — the flip evens the books (hedged, order-of-magnitude)', 10.5, c42.tealInk, 'middle'))
  for (let i = 0; i < 10; i++) {
    const x = 120 + i * 52
    const isNew = i === 2 || i === 7
    parts.push(cell4Ring(x, 96, 8, isNew ? c42.panel : c42.panel2, isNew ? c42.red : c42.orange, 2.4))
    parts.push(cell4Ring(x, 146, 8, c42.panel2, c42.orange, 2.4))
  }
  parts.push(cell4Line(110, 121, 650, 121, c42.teal, 1.8, '5 5'))
  parts.push(cell4Txt(80, 100, 'cytosolic', 10, c42.ink, 'end', '700'))
  parts.push(cell4Txt(80, 150, 'luminal', 10, c42.ink, 'end', '700'))
  parts.push(cell4Arrow(420, 92, 420, 152, c42.green, 2.6))
  parts.push(cell4Txt(440, 116, 'flippase —', 11, c42.green, 'start', '700'))
  parts.push(cell4Txt(440, 132, 'the ATP-driven mover', 9.5, c42.tealInk, 'start'))
  parts.push(cell4Txt(380, 190, '1 ÷ 100 = 1% of leaflet content per turnover — the flip that keeps growth balanced', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4Txt(380, 212, 'equilibration half-life: minutes scale (hedged honestly)', 10, c42.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonCell402: Lesson = {
  id: 'cell-the-two-faces-of-the-er',
  number: '4.2',
  title: 'The Two Faces of the ER',
  concepts: [
    'rough ER',
    'smooth ER',
    'sarcoplasmic reticulum',
    'cytochrome P450',
    'flippase',
    'phospholipid synthesis',
    'calcium store',
    'ribosome studding',
  ],
  objectives: [
    'Trace the envelope’s second face: how the nuclear envelope’s outer membrane runs continuously into the ER, the network that claims more than half of a typical cell’s total membrane (100 units total, the ER alone more than 50)',
    'Recompute the calcium ladder: 0.1 µM free Ca²⁺ at rest against ~100 µM in the ER/SR lumen — exactly 1,000-fold, three log decades, with the ~1 µM trigger sitting tenfold above the floor',
    'Price the smooth face’s three trades: lipid manufacture on the cytosolic leaflet with flippases evening the books, the hepatic P450 detox line (57 functional human CYP genes), and the sarcoplasmic reticulum’s SERCA/release pair',
    'Explain the flippase bookkeeping: why one-sided synthesis buckles a bilayer, what flippase spends (ATP per cargo), and how flippase differs from scramblase',
    'Walk the P450 chemistry: hydrophobic drug → hydroxylated → water-soluble → excretable, with the CYP3A4 naming craft and the grapefruit-juice trap',
    'Say where every secretory-path protein is born (the rough face, through the Sec61 translocon) and why the muscle twitch is the SR ladder’s electricity',
  ],
  prerequisites: ['cell-the-envelope-and-its-pores'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening                                                           */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Lesson 4.1 ended at the border posts: the nuclear envelope and its pores, the gates that decide which traffic passes INTO the envelope. This lesson walks through the far wall — because the envelope is only the face the nucleus shows the cytoplasm, and its outer membrane does something wonderfully economical: it runs continuously into a second, vaster face, spread in sheets and tubules across the whole cell interior. That face is the **endoplasmic reticulum** — the ER — and it is where the endomembrane system manufactures nearly everything it later ships: the lipids of every membrane in the cell, the proteins of the secretory path, the chemistry that makes poisons water-soluble, and the stored calcium that fires the muscle.',
    },
    {
      kind: 'para',
      text: 'Scale first, because the scale is the headline. Price a typical eukaryotic cell’s membranes as 100 units of total area. The plasma membrane — everything the cell shows the world — carries roughly 5–10 of those units. The ER alone carries **more than 50**: more than half of everything the cell hangs its interior on, folded into a network whose lumen is one continuous space. Every rival organelle combined — Golgi, lysosomes, endosomes, vesicles, peroxisomes, the mitochondria’s two membranes aside — holds under 50. The ER is not an organelle; it is the majority shareholder of the cell’s membrane economy.',
    },
    {
      kind: 'para',
      text: 'And yet the microscope shows it with two faces, which is the lesson’s title. In the electron microscope the network splits into **rough ER** — flattened sheets whose cytosolic surface is studded with dark particles, each a ribosome mid-handshake — and **smooth ER** — branching tubules with no studs at all. The two faces share one lumen and one membrane; what differs is what docks there. The rough face is the secretory path’s entry hall. The smooth face runs three trades at once: lipid manufacture, poison detoxification, and calcium bookkeeping. The route of the lesson follows that split: the rough face, the three trades, the calcium ladder’s craft, the flippase’s books, the P450 chemistry, and then the worked illustrations that turn each claim into arithmetic.',
    },

    /* ================================================================ */
    /* 1. the rough face                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Rough Face: Where the Secretory Path Begins' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rough ER — the ribosome-studded face',
      text: 'A region of endoplasmic reticulum is said to be ROUGH if its cytosolic surface carries bound ribosomes — the studs of the electron micrograph — and thereby serves as the entry hall of the secretory path. Thus a protein is said to enter the secretory path if and only if it is first threaded into the ER lumen across the rough face’s membrane. Every secreted protein, every lysosomal enzyme and every membrane protein of the endomembrane system lands here first; the cytosol makes its own proteins locally and never needs this door.',
    },
    {
      kind: 'para',
      text: 'The studs are the story. Ribosomes occur free in the cytosol and bound to the ER, and the two populations are not different machines — they are the same ribosomes, caught at different jobs. What decides a ribosome’s address is the protein it is making. If the growing chain begins with a **signal peptide** — a stretch of some 15–30 mostly hydrophobic residues — the chain is intercepted, the ribosome is docked onto the ER membrane, and the chain is fed into the lumen as it is synthesised. This is the signal hypothesis, confirmed across decades of work that earned the 1999 Nobel prize, and it is the reason the rough face looks rough: a membrane that happens to be making secretory proteins is a membrane carpeted with ribosomes.',
    },
    {
      kind: 'para',
      text: 'The dock where the chain crosses is not a hole the cell hoped would hold — it is a protein channel, the **Sec61 complex**, the translocon. Name it here; price it fully in lesson 4.5, where the targeting arithmetic — signal peptides, the signal-recognition particle, and the insulin chain that loses 24 residues on its way into the lumen — is done properly. For this lesson the handshake is the point: ribosome and translocon fit mouth to mouth, the growing chain threads through the channel co-translationally, and the ER lumen receives each protein as it is born. No protein of the secretory path is ever released into the cytosol; it is born across a membrane, already inside the system that will carry it out.',
    },
    {
      kind: 'para',
      text: 'What the rough face makes, in one inventory: the enzymes and structural proteins the cell will secrete; the lysosomal hydrolases that 4.4 will meet in their acidic vaults; and the integral proteins of every endomembrane — channels, pumps and receptors that enter the membrane sideways from the same translocon. Inside the lumen, as each chain arrives, the face’s other crafts begin: the chain folds with the help of resident chaperones, disulfide bonds are laid down, and the first sugar tree of glycosylation is attached en bloc. Those luminal chemistries belong to 4.3’s sorting craft; the rough face’s own claim is the crossing. It is the door, the checkpoint and the birthplace — the reason a liver cell that exports protein by the gram is packed with rough ER, and the reason a cell that exports almost nothing shows barely a sheet of it.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Endoplasmic reticulum (ER)', def: 'the continuous network of sheets and tubules spread through the cytoplasm, continuous with the nuclear envelope’s outer membrane; it holds more than half of a typical cell’s total membrane and manufactures most of what the endomembrane system ships.' },
        { term: 'Rough ER', def: 'the ribosome-studded face: sheets carrying bound ribosomes and the Sec61 translocon, where every protein of the secretory path enters the ER lumen as it is made.' },
        { term: 'Smooth ER', def: 'the ribosome-free, tubular face: the site of phospholipid synthesis, drug-detoxifying cytochrome P450 chemistry, and — in muscle, as the sarcoplasmic reticulum — the cell’s calcium store.' },
        { term: 'Signal peptide', def: 'the 15–30-residue hydrophobic leader at the start of a secretory protein; the ticket that docks the ribosome onto the ER membrane and threads the chain into the translocon.' },
        { term: 'Sec61 complex', def: 'the ER’s translocon — the protein channel through which a growing secretory chain crosses the membrane; named here, priced fully in lesson 4.5.' },
        { term: 'ER lumen', def: 'the ER’s interior space, continuous from nuclear envelope through rough and smooth faces to the sarcoplasmic reticulum; chemically outside the cytosol, topologically inside the endomembrane system.' },
      ],
    },

    /* ================================================================ */
    /* 2. the smooth face's three trades                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Smooth Face’s Three Trades' },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1945 — the network gets its name',
      text: 'The endoplasmic reticulum was first seen in 1945, when Keith Porter, Albert Claude and Ernest Fullam photographed cultured cells in the early electron microscope and found a lacework of membranes threading the endoplasm — the cell’s interior — and the name records that sighting: the “reticulum” (little net) of the endoplasm. In the 1950s George Palade’s group showed the network’s two faces — the studded and the smooth — and detailed the ribosomes on the rough one; the same body of work carried Claude, de Duve and Palade to the 1974 Nobel prize. The lysosome register of lesson 4.4 and this lesson’s ER both descend from that one decade of microscopy.',
    },
    {
      kind: 'para',
      text: 'The smooth face is the ER without its studs — branching tubules, often packed into dense interconnecting knots, with ribosomes nowhere in sight. But “smooth” names an appearance, not a job, and the job is three jobs at once. Wherever the cell builds membranes, the smooth face builds them. Wherever the blood carries poisons, the liver’s smooth face destroys them. Wherever a muscle fires, its smooth face — renamed the **sarcoplasmic reticulum** — banks the calcium the twitch spends. The table below is the lesson’s spine; each trade gets its own section and its own arithmetic after it.',
    },
    {
      kind: 'table',
      caption: 'The smooth face’s three trades: one roof, three economies, each with its pinned number.',
      head: ['Trade', 'Where', 'The craft', 'The pinned number'],
      rows: [
        ['Lipid manufacture', 'every cell’s smooth ER', 'ALL membrane phospholipids are built on the ER’s cytosolic leaflet; flippases move them across so both leaflets grow — the bilayer’s balanced growth', '~1 new lipid per 100 existing per turnover (hedged, order-of-magnitude)'],
        ['Detox', 'the liver’s hepatic smooth ER', 'the cytochrome P450 family oxidises hydrophobic poisons until they are water-soluble and excretable', '57 functional human CYP genes; CYP3A4 the workhorse'],
        ['Calcium storage', 'muscle — the sarcoplasmic reticulum', 'SERCA pumps Ca²⁺ uphill into the lumen; release channels fire it back to start the twitch', '0.1 µM in the resting cytosol vs ~100 µM in the lumen — the 1,000-fold ladder'],
      ],
    },
    {
      kind: 'para',
      text: 'Trade one, the lipid works. Every phospholipid in every membrane of the cell — the plasma membrane’s, the Golgi’s, the lysosome’s, the mitochondria’s own — is built on the ER’s smooth face, and, remarkably, all of it is built on ONE side: the enzymes that assemble new phospholipids from glycerol, fatty acids and phosphate-bearing heads have their active sites facing the cytosol, so every finished molecule lands in the ER membrane’s **cytosolic leaflet**. The far leaflet receives nothing directly. How a membrane whose parts arrive on one side grows into a bilayer with two stocked faces is the flippase’s story, told with its bookkeeping in the section after the calcium ladder. What matters here is the headline: the ER does not merely participate in membrane manufacture — it is the membrane foundry, the single works from which every membrane in the cell is stocked.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4.1 — the ER as a city map: the nucleus (its envelope’s outer membrane is the network’s northern face, pore-pierced from 4.1), the ROUGH QUARTER of ribosome-studded sheets where every secretory-path protein lands first (translocon = Sec61, priced in 4.5), the SMOOTH QUARTER of ribosome-free tubules with its three trade badges (lipid · P450 · Ca²⁺), and the SR DISTRICT — the muscle’s ER with its own Ca²⁺ reservoir: ~100 µM in the lumen against a ~0.1 µM cytosolic floor. One continuous lumen runs through all of it.',
      svg: cell4Fig1({ aria: 'A city-map diagram of the endoplasmic reticulum: a nucleus ring with amber pore dots labelled as the envelope outer membrane, the northern face; a rough quarter panel with three green studded cisternae carrying orange ribosome dots and a note naming the translocon Sec61 priced in lesson four point five; a smooth quarter panel with two orange tubule curves and three badges reading lipid, P450 and calcium; and a sarcoplasmic reticulum district on the right showing a myofibril band, a reservoir tank with lumen about one hundred micromolar free calcium above a cytosolic floor of about zero point one micromolar, and the thousand-fold ladder note.' }),
    },
    {
      kind: 'para',
      text: 'Read Figure 4.1 as the map it claims to be. One network, one lumen, three economies: the rough quarter exports protein, the smooth quarter manufactures lipid and runs detox, and the SR district — histologically the same network, in muscle — banks calcium. The continuity is not decorative: it is why a membrane protein made on the rough face can ride the lumen all the way to the sarcoplasmic reticulum without ever crossing a cytosol, and why a lipid built on the smooth face can reach every organelle by the same shipping lanes 4.3 and 4.5 will trace.',
    },

    /* ================================================================ */
    /* 3. the calcium ladder's craft                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'The Calcium Ladder’s Craft' },
    {
      kind: 'para',
      text: 'The third trade deserves the deepest climb. In a resting muscle cell the free calcium of the cytosol sits near 0.1 µM — one-tenth of a micromolar, 10⁻⁷ M — while the sarcoplasmic reticulum’s lumen holds roughly 100 µM, 10⁻⁴ M. The ratio is exactly 1,000-fold: a three-decade climb on the log scale. That ladder is not scenery; it is the muscle’s nervous system. A nerve impulse opens release channels in the SR membrane, the store fires downhill into the cytosol in milliseconds, the cytosolic calcium leaps past the micromolar trigger threshold, and the contractile machinery answers — the twitch. The pump then hauls every ion back uphill, and the muscle relaxes. Contraction is the ladder falling; relaxation is the ladder rebuilt.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two machines, two speeds: the pump and the channel',
      text: 'The SR’s calcium economy runs on two machines built to opposite specifications. SERCA, the pump, climbs: it moves Ca²⁺ from the 0.1 µM cytosol into the ~100 µM lumen, against a 1,000-fold gradient, at a fare of 1 ATP per 2 ions — 0.5 ATP per ion — and its work is slow and continuous, the standing rent on the store. The release channels fall: they open onto a 1,000-fold gradient and empty the store in milliseconds, the twitch’s downstroke. Muscle is the proof that a cell separates what it must hoard (a store held far from equilibrium) from what it must spend fast (a signal fired in an instant): the pump buys the height, the channel spends it.',
    },
    {
      kind: 'derivation',
      title: 'Pricing the ladder: from the 0.1 µM floor to the 100 µM ceiling',
      statement: 'The resting cytosol holds ~0.1 µM free Ca²⁺; the SR lumen holds ~100 µM. Express both in molar units, compute the ratio in decades, and show where the micromolar trigger threshold sits between them.',
      steps: [
        {
          label: 'Convert the floor to molar units',
          formula: '0.1\\ \\mu\\text{M} = 0.1 \\times 10^{-6}\\ \\text{M} = 10^{-7}\\ \\text{M}',
          explanation: 'A micromolar is 10⁻⁶ M, so 0.1 µM is 10⁻⁷ M. The resting floor is a hundred-nanomolar world — the contractile machinery idles below it.',
        },
        {
          label: 'Convert the ceiling to molar units',
          formula: '100\\ \\mu\\text{M} = 100 \\times 10^{-6}\\ \\text{M} = 10^{-4}\\ \\text{M}',
          explanation: 'The SR lumen’s ~100 µM is 10⁻⁴ M. The store is a thousand times more concentrated than the floor it serves.',
        },
        {
          label: 'Compute the ratio in decades',
          formula: '\\frac{10^{-4}}{10^{-7}} = 10^{3} = 1{,}000',
          explanation: 'The ladder spans exactly three orders of magnitude — three decades on the log scale of Figure 4.2. This is the pinned 1,000-fold.',
        },
        {
          label: 'Locate the trigger between floor and ceiling',
          formula: '10^{-6}\\ \\text{M} = 10 \\times 10^{-7}\\ \\text{M} = 0.1 \\times 10^{-4}\\ \\text{M}',
          explanation: 'The ~1 µM trigger threshold sits tenfold above the resting floor — the headroom that keeps rest quiet — and a hundredfold below the ceiling — the depth the twitch spends. A tenfold rise fires the muscle; the store can pay that a hundred times over before it empties.',
        },
        {
          label: 'Price the pump that holds it',
          formula: '1\\ \\text{ATP per 2 Ca}^{2+} \\Rightarrow 0.5\\ \\text{ATP per ion}',
          explanation: 'SERCA hydrolyses one ATP per two ions hauled uphill; keeping 1,000 ions banked has cost ~500 ATP. The ladder’s height is bought continuously and spent in milliseconds — the arithmetic of the twitch.',
        },
      ],
      result: 'The ladder: $0.1\\ \\mu\\text{M} \\times 1000 = 100\\ \\mu\\text{M}$ — exactly 1,000-fold, three log decades, with the trigger tenfold above the floor and SERCA’s fare at $0.5\\ \\text{ATP}$ per ion.',
    },
    {
      kind: 'equation',
      latex: 'C_{\\text{cytosol}} \\approx 0.1\\ \\mu\\text{M} = 10^{-7}\\ \\text{M} \\quad\\Longrightarrow\\quad C_{\\text{lumen}} \\approx 100\\ \\mu\\text{M} = 10^{-4}\\ \\text{M} \\quad\\Longrightarrow\\quad \\frac{C_{\\text{lumen}}}{C_{\\text{cytosol}}} = 10^{3} \\tag{4.2}',
      note: 'The calcium ladder of the sarcoplasmic reticulum: three decades between rest and store. The 1,000-fold span is the pinned register of this lesson; the ~1 µM trigger sits one decade above the floor.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4.2 — the SR’s calcium ladder on a log scale: the resting cytosol’s bar reaches one decade (0.1 µM = 10⁻⁷ M), the SR lumen’s bar four (100 µM = 10⁻⁴ M) — a ×1,000 gap of exactly three decades, with the ~1 µM (10⁻⁶ M) trigger threshold marked between them. SERCA climbs uphill at 1 ATP per 2 Ca²⁺; the release channels fire the store back down in milliseconds.',
      svg: cell4Fig2({ aria: 'A log-scale ladder chart with a molar axis from ten to the minus eighth to ten to the minus third molar; a short orange bar reaching the first decade labelled resting cytosol zero point one micromolar the floor, a tall green bar reaching the fourth decade labelled SR lumen one hundred micromolar the ceiling, a dashed amber trigger line at ten to the minus sixth molar, a green SERCA arrow climbing between the bars labelled one ATP per two calcium ions, and a red release arrow labelled milliseconds.' }),
    },
    {
      kind: 'para',
      text: 'Why must the floor be SO low? Two reasons, and both are worth an exam answer. First, chemistry: calcium is a ferocious cross-linker — it binds phosphate, precipitates it as insoluble salts, and switches on enzymes indiscriminately. A cytosol left at micromolar calcium would be a cytosol precipitating its own phosphate stores and firing its signals at random; 10⁻⁷ M is the quiet level at which the machinery idles clean. Second, signalling: the ladder’s height is the message’s depth. Because the floor sits a full decade below the trigger, a mere tenfold rise — achievable in milliseconds by opening a few channels — is enough to fire the contractile response. The deeper the rest, the louder the fall. The ladder’s 1,000-fold height is thus both a cleaning bill and an amplifier, paid for continuously in ATP at 0.5 per ion.',
    },

    /* ================================================================ */
    /* 4. flippases and the balanced bilayer                             */
    /* ================================================================ */
    { kind: 'heading', text: 'Flippases and the Balanced Bilayer' },
    {
      kind: 'para',
      text: 'Return to trade one with its problem exposed. The ER’s synthesis enzymes face the cytosol, so every new phospholipid lands in the **cytosolic leaflet** — one leaflet only. Now do the arithmetic a membrane cannot escape: if the cytosolic leaflet keeps gaining molecules while the luminal leaflet gains none, the two faces of the bilayer stop matching. A bilayer with one overgrown leaflet is a bilayer under stress — the crowded leaflet is pushed to take the outer curve of every bend, the membrane bows toward the cytosol, tubules and vesicles sprout where none were asked for, and the ER’s neat lumen loses its shape. Qualitatively, the geometry is unforgiving: a bilayer grows straight only while its leaflets grow together.',
    },
    {
      kind: 'para',
      text: 'The cell’s answer is a family of movers built into the ER membrane, and the named one is the **flippase**: an ATP-driven transporter that picks up newly made phospholipids from the cytosolic leaflet and carries them across to the luminal leaflet, so that both faces of the bilayer are stocked from the same one-sided factory. Its complement, the **scramblase**, is a different machine with a different temperament: ATP-free, bidirectional and non-selective, it equilibrates whatever is in excess across the bilayer at speed. The distinction is examinable and worth keeping crisp: the flippase is the slow, choosy, energy-spending mover that maintains a chosen distribution; the scramblase is the fast, indiscriminate equilibrator that erases any imbalance the moment it appears. Between the two, the ER’s bilayer keeps its books balanced while its area doubles and doubles again.',
    },
    {
      kind: 'formula',
      name: 'The bilayer’s balanced growth',
      latex: '\\text{leaflet balance} \\;\\Rightarrow\\; \\text{growth on the cytosolic leaflet} = \\text{stocking of the luminal leaflet}',
      note: 'New lipids land on the cytosolic leaflet only; flippases (ATP-driven) and scramblases (ATP-free) stock the far leaflet. Without the move, the bilayer buckles — the leaflet-area mismatch.',
    },
    {
      kind: 'derivation',
      title: 'The leaflet bookkeeping: one new lipid per 100 existing',
      statement: 'Take the working bookkeeping that for every 100 lipids already in a leaflet, about 1 new lipid is added per turnover (order-of-magnitude, hedged honestly). Show what flip rate keeps the two leaflets even, and hedge the timescale honestly.',
      steps: [
        {
          label: 'State the one-sided supply',
          formula: '\\text{new lipids land only on the cytosolic leaflet}',
          explanation: 'The synthesis enzymes’ active sites face the cytosol, so 100% of new supply arrives on one face. Without movers, the leaflet-area mismatch grows exactly as fast as the membrane does.',
        },
        {
          label: 'Price the imbalance per turnover',
          formula: '\\frac{1}{100} = 1\\% \\;\\text{of leaflet content per turnover}',
          explanation: 'One new lipid per 100 existing is a 1% addition per turnover — hedged honestly as an order-of-magnitude bookkeeping, not a measured constant. One percent per turnover, uncorrected, compounds: over a hundred turnovers the cytosolic leaflet would claim all the growth.',
        },
        {
          label: 'State the flip that evens the books',
          formula: '\\text{flip rate} \\approx \\text{supply rate} \\Rightarrow \\sim 1\\%\\ \\text{of leaflet content moved per turnover}',
          explanation: 'To keep the leaflets even, movers must carry across roughly what synthesis lays down — about 1% of leaflet content per turnover. Flippase does it paying ATP per cargo; scramblase does it free, downhill from crowded to sparse.',
        },
        {
          label: 'Hedge the timescale honestly',
          formula: 't_{1/2}\\ \\text{of equilibration} \\sim \\text{minutes (order-of-magnitude, hedged)}',
          explanation: 'Measured equilibration of newly made lipids across the ER membrane is fast — minutes scale, not seconds, not hours — but the exact half-life depends on leaflet, lipid class and organism, and this lesson does not invent a constant. The honest claim: fast enough that a 1%-per-turnover mismatch never accumulates.',
        },
      ],
      result: 'The books: supply runs $\\sim 1\\%$ of leaflet content per turnover, one-sided; the movers carry $\\sim 1\\%$ across; equilibration runs on a minutes-scale half-life (hedged) — balanced growth, bought with ATP.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4.3 — the balanced bilayer: the ER membrane in cross-section with cytosol above and lumen below; the ringed heads mark new lipids landing on the CYTOSOLIC LEAFLET only. The flippase (straddling the membrane) carries them across, ATP-driven, one-way and headgroup-choosy; the side cards contrast flippase (ATP-driven, one-way, selective) with scramblase (ATP-free, two-way, non-selective) and sketch the failure case — without the flip, the cytosolic leaflet outgrows the luminal and the bilayer buckles toward the cytosol.',
      svg: cell4Fig3({ aria: 'A bilayer cross-section between a cytosol band above and an ER lumen band below; rows of orange head groups with amber tails meet at a dashed midline, three red-ringed new lipids sit only in the upper cytosolic leaflet with an arrow noting that all new lipids land here, a green flippase pump straddles the membrane with a curved arrow flipping one lipid to the lower leaflet, and three side cards compare the ATP driven one way selective flippase, the ATP free two way scramblase, and the failure case where the bilayer buckles toward the cytosol.' }),
    },
    {
      kind: 'para',
      text: 'Figure 4.3 is the trade’s whole ledger in one picture, and it closes the loop with 3.1: the amphipath sea that self-assembles still needs a bookkeeper when a factory feeds it from one side. Note what the flippase’s fare buys. Balancing a growing bilayer is not a luxury — every organelle downstream is stocked from this foundry, and a foundry whose product buckles before shipping starves the whole endomembrane system. The ATP spent per flipped lipid is part of the standing cost of being a cell, in the same ledger as SERCA’s rent on the calcium ladder.',
    },

    /* ================================================================ */
    /* 5. the P450 chemistry                                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The P450 Chemistry: Detox on the Smooth Face' },
    {
      kind: 'para',
      text: 'Trade two is chemistry against the world’s poisons. Most drugs, and most metabolic poisons, are hydrophobic — that is how they crossed the membranes of 3.1 in the first place, and it is why they linger: a hydrophobic molecule dissolves into membrane lipid, out of reach of the water that carries waste away. The liver’s smooth ER carries the assembly line that fixes this, and its workforce is the **cytochrome P450** family: heme-containing oxidases seated in the membrane, doing their chemistry on the hydrophobic tenants that soak into it. The line runs in one direction: hydrophobic drug in; hydroxylated — an –OH group bolted on — now polar; water-soluble; excretable by the kidney. Each oxidation is a small transaction, but the ledger’s scale is not: the human genome carries **57 functional CYP genes**, and their combined output clears the majority of clinically used drugs.',
    },
    {
      kind: 'para',
      text: 'The superfamily’s naming craft is worth learning as a skill, because examiners ask it and clinicians live by it. In **CYP3A4**, the CYP declares the family; the 3 is the gene family; the A is the subfamily; the trailing 4 is the individual gene — family 3, subfamily A, gene 4. Parse CYP2D6 the same way (family 2, subfamily D, gene 6) and the scheme is yours forever. The families overlap in substrate but not in specialty: CYP3A4 alone handles a large share of the drugs on any pharmacy shelf, which is exactly why one particular fruit can upset a prescription.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The grapefruit trap — inhibition is not instruction',
      text: 'Grapefruit juice inhibits CYP3A4. The detox line does not slow politely — it stalls — and a drug the line would have cleared accumulates: the patient’s blood level rises as if the dose had been raised, with no change on the prescription. This is a real, clinically documented interaction, and it is the standard warn-box answer: inhibiting an oxidase is not the same as dosing less, because the body’s clearance arithmetic runs continuously. Any question that couples “grapefruit”, “statin” and “blood level” wants this mechanism — CYP3A4 blocked, oxidation stalled, concentration up — never “the drug became stronger”, which is chemistry fiction.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4.4 — the hepatic smooth ER’s detox line: hydrophobic drug (lipid-soluble, soaking into membranes) → the P450 oxidation station (heme oxidase, adding –OH) → hydroxylated product (polar, water-accepted) → excretable by the kidney. The warn card carries the grapefruit trap — grapefruit juice blocks CYP3A4, the line stalls and the drug’s blood level rises without a dose change; the side card prices the 57-gene superfamily: CYP3A4 = family 3, subfamily A, gene 4.',
      svg: cell4Fig4({ aria: 'A four station detox flow: a hydrophobic drug box noting it soaks into every membrane, an arrow to the P450 station with a heme ring labelled oxidase adding hydroxyl groups, an arrow to a hydroxylated box noting the product is now polar and water accepted, an arrow to an excretable box noting the kidney exit; below, a red grapefruit trap card explaining CYP3A4 blockage raising blood drug levels, and a side card naming the fifty seven gene superfamily with CYP3A4 parsed as family three subfamily A gene four.' }),
    },
    {
      kind: 'para',
      text: 'One further craft of the same face explains tolerance. The hepatic smooth ER is not a fixed installation: sustained exposure to a drug — the classic experimental case is the barbiturates — induces the ER to build MORE smooth membrane and MORE P450 to staff it. The detox line scales with demand; the liver clears the drug faster each week; the same dose does less. This proliferation — smooth-ER membrane expanding under chemical load and re-shrinking when the load lifts — is detox written in architecture, and it is why “tolerance” has a location: not the nerve, first of all, but the membrane that clears the drug. A hepatocyte on barbiturates can roughly double its smooth-ER area; the exercise set below makes that doubling do arithmetic.',
    },

    /* ================================================================ */
    /* 6. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Three registers turn the lesson’s claims into arithmetic: the membrane-share register, the calcium ladder, and the leaflet bookkeeping. Each is worked in full, one move per step, because each is a standard examination construction in its own right.',
    },
    {
      kind: 'example',
      title: 'Price the membrane-share register: of 100 units of total membrane, set the ER against the plasma membrane and against every rival combined.',
      steps: [
        'Sol. Set the units, place the ER, then read off the dominance.',
        'Now set the scale: price the cell’s total membrane area as 100 units — the register’s fixed denominator.',
        'Place the ER: it alone carries more than 50 of those units — more than half the cell’s total membrane, folded into one continuous network.',
        'Place the plasma membrane: roughly 5–10 units of the same 100 — the ER outweighs even its top read at least fivefold, since $50 \\div 10 = 5$.',
        'Place the rivals: every other organelle combined must then hold under $100 - 50 = 50$ units — the ER beats the whole opposition together.',
        'Hence: ER more than 50 of 100; plasma membrane ~5–10; rivals combined under 50 — the endomembrane dominance is arithmetic, not adjectives.',
      ],
      answer: 'Of 100 units of total membrane: the ER alone holds more than 50 (more than half), the plasma membrane roughly 5–10, and every rival organelle combined under 50 — the ER is the majority shareholder.',
    },
    {
      kind: 'example',
      title: 'Run the calcium ladder: express the 0.1 µM floor and the ~100 µM ceiling in molar units, compute the span, and place the ~1 µM trigger within it.',
      steps: [
        'Sol. Convert, divide, then locate the trigger — three moves, one ladder.',
        'Now convert the floor: $0.1\\ \\mu\\text{M} = 10^{-7}\\ \\text{M}$ — the resting cytosol’s free Ca²⁺, a hundred-nanomolar world.',
        'So convert the ceiling: $100\\ \\mu\\text{M} = 10^{-4}\\ \\text{M}$ — the SR lumen’s store.',
        'Now the span: $10^{-4} \\div 10^{-7} = 10^{3}$ — exactly 1,000-fold, three decades on the log scale.',
        'And the trigger: ~1 µM is $10^{-6}\\ \\text{M}$ — tenfold above the floor (quiet rest) and a hundredfold below the ceiling (depth of store). A tenfold rise fires the twitch; the store can pay it repeatedly.',
        'Hence: floor 10⁻⁷ M, ceiling 10⁻⁴ M, span 1,000-fold in three decades, trigger tenfold up from the floor — the ladder priced.',
      ],
      answer: '0.1 µM = 10⁻⁷ M and ~100 µM = 10⁻⁴ M: the SR ladder spans exactly 1,000-fold (three decades), with the ~1 µM trigger sitting tenfold above the resting floor and a hundredfold below the ceiling.',
    },
    {
      kind: 'example',
      title: 'Do the leaflet bookkeeping: synthesis adds ~1 new lipid per 100 existing per turnover on the cytosolic leaflet only — what flip rate keeps the bilayer even, and on what timescale?',
      steps: [
        'Sol. Supply, imbalance, correction, timescale — the ledger’s four lines.',
        'Now the supply: all new phospholipids land on the cytosolic leaflet — the synthesis enzymes’ active sites face the cytosol.',
        'So the imbalance, uncorrected: $1 \\div 100 = 1\\%$ of leaflet content added to ONE face per turnover (order-of-magnitude, hedged) — compounding if never moved.',
        'Now the correction: flippases and scramblases must carry ~1% of leaflet content across per turnover — flippase paying ATP per cargo, scramblase equilibrating free.',
        'And the timescale, hedged honestly: measured equilibration runs on a minutes-scale half-life — fast enough that the 1% mismatch never accumulates; this lesson invents no finer constant.',
        'Hence: ~1% per turnover supplied one-sided, ~1% flipped across, minutes-scale equilibration — the bilayer’s balanced growth, bought with ATP.',
      ],
      answer: 'Supply ≈ 1% of leaflet content per turnover, all one-sided; movers carry ≈ 1% across per turnover; equilibration’s half-life is minutes-scale (hedged) — the leaflets stay even while the membrane grows.',
    },

    /* ================================================================ */
    /* 7. the exam corner                                                */
    /* ================================================================ */
    { kind: 'heading', text: 'The Exam Corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where 4.2 is asked — the register of examinations',
      text: 'NEET (Unit III, Cell: Structure and Function) asks the NCERT line directly: endoplasmic reticulum bearing ribosomes on its surface is rough ER and is the site of PROTEIN synthesis and secretion; the ribosome-free ER is smooth ER and is the site of LIPID synthesis — memorise it verbatim, it has been asked as a straight match. NEET also asks the smooth ER’s detox role and the SR’s calcium storage in one-liners. MCAT biochemistry couples the smooth ER to drug metabolism (the P450 line, induction, and the grapefruit–statin interaction) and the SR to excitation–contraction coupling (the 1,000-fold calcium ladder, SERCA’s ATP fare, the millisecond release). IB, A-Level and AP Biology frame the two faces as structure-to-function: which face, which product, which number — the membrane-share register, the 57 CYP genes and the 0.1 µM vs 100 µM ladder are the expected quantitative anchors.',
    },
    {
      kind: 'para',
      text: 'Two habits will carry the marks. First, answer structure-to-function in that order — name the face, name its product, then attach the number; “smooth ER → lipid” scores, “smooth ER → things” does not. Second, keep the pinned numbers exact: more than 50 of 100 units for the membrane share; 0.1 µM, 100 µM and 1,000-fold for the ladder; 57 for the CYP census; 1 ATP per 2 Ca²⁺ for SERCA. Everything else in this lesson explains those four numbers.',
    },

    /* ================================================================ */
    /* 8. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Self-Check — Five Questions on the Two Faces' },
    {
      kind: 'quiz',
      title: 'Self-check: the two faces of the ER',
      items: [
        {
          q: 'In the electron microscope, the face of the ER whose cytosolic surface carries the ribosome studs — the entry hall of the secretory path — is:',
          options: [
            'the rough ER — ribosome-studded sheets, where every secretory-path protein is threaded into the lumen through the Sec61 translocon',
            'the smooth ER — ribosome-free tubules running lipid manufacture, detox and calcium storage',
            'the sarcoplasmic reticulum — the muscle’s calcium store',
            'the Golgi apparatus — the stacking and sorting station downstream',
            'the inner nuclear membrane — pore-pierced but protein-export silent',
          ],
          answer: 0,
          explain: 'Rough means rough because ribosomes stud its cytosolic face; every protein of the secretory path — secreted enzymes, lysosomal hydrolases, endomembrane proteins — crosses into the ER lumen there, co-translationally, through the Sec61 translocon. Option B names the OTHER face: smooth tubules make lipid and run detox and calcium. Option C is the muscle’s SR, the same network in its calcium district. Option D is downstream — the Golgi ships what the rough face makes. Option E is wrong in role: the envelope’s outer membrane is continuous with the rough ER, but the secretory entry is credited to the ER proper.',
        },
        {
          q: 'The calcium ladder of the sarcoplasmic reticulum spans:',
          options: [
            'two-fold — the lumen holds about twice the cytosol’s free Ca²⁺',
            'ten-fold — a single decade of concentration between rest and store',
            '1,000-fold — 0.1 µM free Ca²⁺ in the resting cytosol against ~100 µM in the lumen',
            'a million-fold — six full decades between floor and ceiling',
            'no gradient at all — lumen and cytosol sit at the same concentration',
          ],
          answer: 2,
          explain: 'The pinned ladder: resting cytosol ~0.1 µM (10⁻⁷ M) against SR lumen ~100 µM (10⁻⁴ M) — a ratio of exactly 1,000, spanning three decades on the log scale, with the ~1 µM trigger threshold sitting tenfold above the floor. Option A and B undersell the span — the ladder’s height IS the muscle’s signal depth. Option D confuses the ladder with the hydrogen-ion gradients some organelles run. Option E erases the whole economy: without the gradient there is no twitch, because SERCA’s uphill pump would have nothing to buy.',
        },
        {
          q: 'All new phospholipids are built on the ER’s cytosolic leaflet. What keeps the two leaflets of the growing bilayer in balance?',
          options: [
            'nothing is needed — the luminal leaflet receives its share directly from the synthesis enzymes',
            'ribosomes hand lipids across the bilayer during translation',
            'the nuclear pores let lipids diffuse in from the nucleoplasm',
            'each leaflet is built separately by two independent enzyme sets facing opposite sides',
            'flippases — ATP-driven movers that carry the new lipids across to the far leaflet, with scramblases equilibrating fast behind them',
          ],
          answer: 4,
          explain: 'The synthesis enzymes’ active sites face the cytosol, so 100% of new supply lands on the cytosolic leaflet; flippases carry roughly that supply across (paying ATP per cargo), and scramblases — ATP-free, two-way, non-selective — erase any residual imbalance fast. Without the move, the cytosolic leaflet outgrows the luminal and the bilayer buckles. Option A denies the one-sided supply that makes the problem real. Option B confuses lipid logistics with protein synthesis. Option C invents a nucleoplasmic lipid route. Option D is factually wrong — one factory, one leaflet, hence the movers.',
        },
        {
          q: 'The hepatic smooth ER’s cytochrome P450 family handles hydrophobic poisons by:',
          options: [
            'storing them unchanged in the lumen until the cell dies',
            'polymerising them into membrane lipids for safekeeping',
            'oxidising them — hydroxylating the hydrophobic molecule until it is water-soluble and excretable by the kidney',
            'pumping them out of the cell across the plasma membrane untouched',
            'digesting them with acid hydrolases borrowed from lysosomes',
          ],
          answer: 2,
          explain: 'The P450 line runs one way: hydrophobic drug → hydroxylated (an –OH added) → water-soluble → excretable. The 57 functional human CYP genes clear most clinically used drugs, and grapefruit juice’s block of CYP3A4 is the classic proof by failure — inhibit the line and the drug’s blood level rises. Option A is the opposite of clearance. Option B invents polymer chemistry. Option D skips the chemistry that makes excretion possible — water carries away only what water can dissolve. Option E misplaces the hydrolases: they belong to the lysosome’s acidic lumen (4.4), not the smooth ER’s detox line.',
        },
        {
          q: 'SERCA, the sarcoplasmic reticulum’s calcium pump:',
          options: [
            'lets Ca²⁺ leak back into the cytosol down its gradient, powered by nothing',
            'pumps Ca²⁺ uphill from the cytosol into the lumen, spending 1 ATP per 2 ions — 0.5 ATP per ion',
            'pumps Ca²⁺ out of the cell across the plasma membrane',
            'exchanges lumen Ca²⁺ for cytosolic Na⁺',
            'manufactures Ca²⁺ ions from phosphate inside the lumen',
          ],
          answer: 1,
          explain: 'SERCA is the ladder’s buyer: it hauls Ca²⁺ uphill from the 0.1 µM cytosol into the ~100 µM lumen at a fare of 1 ATP per 2 Ca²⁺ — 0.5 ATP per ion — rebuilding the store that the release channels empty in milliseconds. Option A describes the RELEASE channels, not the pump — and calls a fast signal a leak. Option C is the plasma membrane’s Ca²⁺-ATPase job. Option D is the sodium–calcium exchanger of other membranes, not the SR’s pump. Option E is chemistry fiction — cells move ions, they do not mint them.',
        },
      ],
    },

    /* ================================================================ */
    /* 9. exercises                                                      */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercise Set — Fifteen Exam-Style Questions, L1 to L6' },
    {
      kind: 'exercises',
      title: 'Exam-style drill: the two faces of the ER — registers, ladders and books',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the rough ER and the smooth ER by their microscope appearance, give each face its headline job, and state the two continuities that make them one organelle.',
              solution: [
                'Sol. Two appearances, two jobs, two continuities.',
                'The rough ER: flattened sheets whose cytosolic surface carries ribosome studs; its job is the secretory path — every secreted protein, lysosomal enzyme and endomembrane protein enters the ER lumen here, co-translationally, through the Sec61 translocon.',
                'The smooth ER: branching tubules with no studs; its jobs are the three trades — phospholipid manufacture on the cytosolic leaflet, cytochrome P450 detox in the liver, and calcium storage (in muscle, as the sarcoplasmic reticulum).',
                'The continuities: both faces share ONE continuous lumen, and both run continuously into the nuclear envelope’s outer membrane — one network, two economies.',
                'Hence: rough = studded, protein; smooth = tubular, lipid + detox + calcium; one lumen and one envelope join them.',
              ],
              answer: 'Rough ER = ribosome-studded sheets, the secretory path’s entry hall (Sec61); smooth ER = ribosome-free tubules, the lipid foundry, detox line and calcium store; one continuous lumen and continuity with the nuclear envelope make them one organelle.',
            },
            {
              q: 'Name the smooth face’s three trades, and for each give its district and its pinned number.',
              solution: [
                'Sol. Three trades — one roof, one number each.',
                'Trade one, lipid manufacture: every cell’s smooth ER; ALL membrane phospholipids are built on the cytosolic leaflet with flippases evening the books — the bookkeeping runs ~1 new lipid per 100 existing per turnover (hedged).',
                'Trade two, detox: the liver’s hepatic smooth ER; the cytochrome P450 family oxidises hydrophobic poisons water-soluble — 57 functional human CYP genes, CYP3A4 the workhorse.',
                'Trade three, calcium: the muscle’s sarcoplasmic reticulum; SERCA pumps Ca²⁺ uphill, release channels fire it back — 0.1 µM cytosol vs ~100 µM lumen, the 1,000-fold ladder.',
                'Hence: lipid (leaflet books), detox (57 genes), calcium (1,000-fold) — the spine of 4.2.',
              ],
              answer: 'Lipid manufacture — cytosolic leaflet, flippases, ~1 per 100 per turnover; detox — hepatic smooth ER, 57 CYP genes, CYP3A4; calcium — the SR, 0.1 µM vs ~100 µM = 1,000-fold.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The membrane-share register: price a cell’s total membrane as 100 units. (a) Give the ER’s share and the plasma membrane’s share. (b) Compute the least ratio of ER membrane to plasma membrane. (c) What can every rival organelle combined hold, and why does the ER’s majority therefore hold?',
              figures: [{ caption: 'The register drawn as bars: the ER’s bar above 50 of 100 units, the plasma membrane’s bar at ~5–10 — the fivefold edge made visible.', svg: cell4S1({ aria: 'A bar diagram with a long green bar labelled ER more than fifty of the hundred units, a short orange bar labelled plasma membrane about five to ten units, a caption that the ER outweighs it at least fivefold, and a footnote that rivals combined hold under fifty — the dominance is arithmetic.' }) }],
              solution: [
                'Sol. A placement, a division, a remainder — the register in three moves.',
                'Now (a): the ER alone carries more than 50 of the 100 units — more than half the cell’s total membrane; the plasma membrane carries roughly 5–10 units.',
                'So (b): the least edge is taken at the plasma membrane’s top read — $50 \\div 10 = 5$; the ER outweighs the plasma membrane at least fivefold (more if the membrane is 5).',
                'And (c): rivals combined hold under $100 - 50 = 50$ units — strictly less than the ER’s share — so the ER is the majority shareholder of the membrane economy.',
                'Hence: ER more than 50; PM ~5–10; ER:PM at least 5:1; rivals combined under 50 — the dominance is arithmetic, not adjectives.',
              ],
              answer: '(a) ER more than 50 of 100; plasma membrane ~5–10. (b) 50 ÷ 10 = 5 — at least a fivefold edge. (c) Rivals combined hold under 50 (100 − 50), so the ER’s majority stands.',
            },
            {
              q: 'The calcium ladder: (a) express 0.1 µM and ~100 µM in molar units; (b) compute the ratio and the decades; (c) state where the ~1 µM trigger sits and what headroom it leaves.',
              figures: [{ caption: 'The ladder in three moves: floor 10⁻⁷ M, ×1,000, ceiling 10⁻⁴ M — with the trigger tenfold above the floor.', svg: cell4S2({ aria: 'A ladder diagram with an orange floor box reading zero point one micromolar, ten to the minus seventh molar, an amber arrow times one thousand spanning three decades, a green ceiling box reading one hundred micromolar, ten to the minus fourth molar, a dashed trigger line at one micromolar ten to the minus sixth molar, and a band pricing SERCA at one ATP per two calcium ions.' }) }],
              solution: [
                'Sol. Convert both ends, divide once, then place the trigger.',
                'Now (a): the floor, $0.1\\ \\mu\\text{M} = 10^{-7}\\ \\text{M}$; the ceiling, $100\\ \\mu\\text{M} = 10^{-4}\\ \\text{M}$ — a micromolar is 10⁻⁶ M.',
                'So (b): $10^{-4} \\div 10^{-7} = 10^{3}$ — exactly 1,000-fold, three decades on the log scale.',
                'And (c): the trigger ~1 µM = 10⁻⁶ M sits tenfold above the floor (quiet rest) and a hundredfold below the ceiling — a tenfold rise fires the twitch while the store can pay a hundred such twitches before emptying.',
                'Hence: 10⁻⁷ M to 10⁻⁴ M, 1,000-fold in three decades, trigger tenfold up from the floor — the ladder, priced.',
              ],
              answer: '(a) 0.1 µM = 10⁻⁷ M; 100 µM = 10⁻⁴ M. (b) 10³ = 1,000-fold — three decades. (c) The trigger (10⁻⁶ M) sits tenfold above the floor and a hundredfold below the ceiling.',
            },
            {
              q: 'Two proteins are made at the same instant in a liver cell — one destined for secretion, one for the cytosol. State where each is synthesised and why, naming the machinery that decides the difference.',
              solution: [
                'Sol. One ticket — the signal peptide — sorts the two.',
                'Now the secretory protein: it begins with a signal peptide of 15–30 hydrophobic residues; the growing chain is intercepted, the ribosome docks onto the ER membrane, and the chain threads the Sec61 translocon into the lumen as it is made — it is never released into the cytosol.',
                'So the cytosolic protein: it carries no such leader; the ribosome stays free in the cytosol and finishes the chain there — the cytosol’s proteins are born where they work.',
                'And the machinery: the SAME ribosomes serve both fates — the signal peptide alone decides the address, which is why the rough face looks studded only where secretory chains are being made.',
                'Hence: secretory → rough face, translocon, lumen first; cytosolic → free ribosome, cytosol; the signal peptide is the ticket.',
              ],
              answer: 'The secretory protein is made on the rough ER (signal peptide → ribosome docks → Sec61 translocon → lumen, co-translationally); the cytosolic protein is made by free ribosomes in the cytosol; the signal peptide’s presence or absence decides the address.',
            },
          ],
        },

        {
          level: 'L3',
          questions: [
            {
              q: 'SERCA runs at 1 ATP per 2 Ca²⁺ ions. (a) Compute the ATP cost of refilling 1,000 stored ions. (b) Compute the fare per ion. (c) Explain why the cell accepts a standing rent this steep for the calcium ladder.',
              solution: [
                'Sol. Two divisions and one justification.',
                'Now (a): $1000 \\div 2 = 500$ ATP — moving 1,000 ions uphill at 2 ions per ATP costs 500 ATP.',
                'So (b): $1 \\div 2 = 0.5$ ATP per ion — the fare the pump pays per ion hauled against the 1,000-fold gradient.',
                'And (c): the rent buys the signal’s depth. Because the floor sits at 10⁻⁷ M and the trigger at 10⁻⁶ M, a mere tenfold rise — milliseconds of channel opening — fires the twitch; the deeper the rest, the louder the fall, and only a 1,000-fold ladder delivers that amplifier.',
                'Hence: 500 ATP per 1,000 ions; 0.5 ATP per ion; the rent is the price of an amplifier the muscle spends in milliseconds.',
              ],
              answer: '(a) 1,000 ÷ 2 = 500 ATP. (b) 0.5 ATP per ion. (c) The standing rent buys the 1,000-fold ladder whose depth makes a tenfold, millisecond rise a full signal — the amplifier the twitch runs on.',
            },
            {
              q: 'The leaflet bookkeeping: synthesis adds ~1 new lipid per 100 existing per turnover, all on the cytosolic leaflet. (a) Express the imbalance as a percentage. (b) State the flip rate that keeps the leaflets even, naming the two movers and what each spends. (c) Hedge the equilibration timescale honestly.',
              figures: [{ caption: 'The books, drawn: new lipids (ringed) on the cytosolic leaflet only, the flippase arrow carrying ~1% across, the equilibration hedged at minutes scale.', svg: cell4S3({ aria: 'A small bilayer sketch with two rows of head groups labelled cytosolic and luminal, two red ringed new lipids sitting only on the cytosolic row, a green flippase arrow carrying one lipid across, and captions stating one new lipid per hundred existing per turnover, one percent flipped across, and a minutes scale half life hedged honestly.' }) }],
              solution: [
                'Sol. Supply, percentage, movers, timescale — four lines, one ledger.',
                'Now (a): $1 \\div 100 = 1\\%$ of leaflet content per turnover — the imbalance the one-sided factory adds each turn, compounding if never corrected.',
                'So (b): the movers must carry ~1% of leaflet content across per turnover — flippase, ATP-driven, one-way and headgroup-choosy, paying ATP per cargo; scramblase, ATP-free, two-way and non-selective, equilibrating whatever remains downhill.',
                'And (c): the honest hedge — measured equilibration runs on a minutes-scale half-life (order-of-magnitude; it depends on leaflet, lipid class and organism, and no finer constant is invented here); fast enough that the 1% never accumulates.',
                'Hence: 1% one-sided per turnover, ~1% flipped across, minutes-scale equilibration — balanced growth bought with ATP.',
              ],
              answer: '(a) 1 ÷ 100 = 1% per turnover, one-sided. (b) Movers carry ~1% across: flippase (ATP-driven, one-way, selective) and scramblase (ATP-free, two-way, fast). (c) Minutes-scale half-life, hedged honestly.',
            },
            {
              q: 'Parse the CYP naming craft: expand CYP3A4 and CYP2D6 into family, subfamily and gene, and explain why the superfamily needs 57 functional genes rather than one universal oxidase.',
              solution: [
                'Sol. The name is an address — read it digit by digit.',
                'Now CYP3A4: CYP declares the cytochrome P450 family; 3 is the gene family; A is the subfamily; 4 is the individual gene — family 3, subfamily A, gene 4.',
                'So CYP2D6: family 2, subfamily D, gene 6 — the same scheme, a different address.',
                'And the census: 57 functional human CYP genes exist because the substrates do not hand over cleanly — drugs and poisons come in thousands of shapes, and each isoform’s active site is tuned for a family of them; overlapping specialities beat one universal enzyme that would be too slow for any of them and a single point of failure besides.',
                'Hence: CYP3A4 = family 3, subfamily A, gene 4; CYP2D6 = family 2, subfamily D, gene 6; 57 genes because chemical diversity demands a workforce, not a generalist.',
              ],
              answer: 'CYP3A4 = family 3, subfamily A, gene 4; CYP2D6 = family 2, subfamily D, gene 6; the 57-gene superfamily exists because substrates are chemically diverse and overlapping specialists clear them faster and more safely than one universal oxidase could.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A patient takes a statin cleared by CYP3A4 and drinks grapefruit juice daily. (a) State the mechanism of the interaction, naming the enzyme and the step that stalls. (b) Predict the consequence for the drug’s blood level, and why the prescription has not changed. (c) Say why “the drug became stronger” is the wrong reading.',
              solution: [
                'Sol. Block the line, then read the ledger — and refuse the fiction.',
                'Now (a): grapefruit juice inhibits CYP3A4 — the hydroxylation step of the smooth ER’s detox line stalls; the drug is no longer oxidised toward its water-soluble, excretable form.',
                'So (b): clearance falls, so the drug accumulates — the blood level rises as if the dose had been raised, though the prescription is unchanged; the rise comes from the body’s half of the arithmetic, not the tablet’s.',
                'And (c): the drug’s chemistry is untouched — no molecule grew stronger; what changed is the RATE of removal. Inhibition is not instruction: the liver’s clearance runs continuously, and gating it changes concentration, not potency.',
                'Hence: CYP3A4 blocked → oxidation stalled → blood level rises at the same dose — and “stronger drug” is fiction; the honest reading is slower clearance.',
              ],
              answer: '(a) Grapefruit juice inhibits CYP3A4, stalling the hydroxylation step of hepatic detox. (b) Blood level rises without any dose change — clearance, not dosage, moved. (c) The drug did not become stronger; it is removed more slowly — concentration up, potency unchanged.',
            },
            {
              q: 'The twitch runs on two machines at two speeds. (a) Name them, with their directions across the SR membrane. (b) Compute the timescale contrast between the two. (c) Explain why evolution keeps the slow machine at all when the fast one does the visible work.',
              solution: [
                'Sol. Two machines, two directions, one reason the slow one survives.',
                'Now (a): the release channels — Ca²⁺ falls DOWNHILL from the ~100 µM lumen to the 0.1 µM cytosol; SERCA — Ca²⁺ is pumped UPHILL from cytosol to lumen, 1 ATP per 2 ions.',
                'So (b): the channels fire the store in MILLISECONDS; the pump rebuilds it continuously, ion pair by ion pair at 0.5 ATP per ion — a contrast of a twitch’s instant against the standing rent that holds 10⁻⁷ M against 10⁻⁴ M.',
                'And (c): only the pump maintains the non-equilibrium store the fast machine spends. Channels spend gradients; they cannot build them. Remove SERCA and one twitch would be the last — the ladder would lie flat forever.',
                'Hence: channels down in milliseconds, SERCA up at 0.5 ATP per ion; the slow machine survives because it is the only one that buys the height the fast one sells.',
              ],
              answer: '(a) Release channels: downhill, lumen → cytosol; SERCA: uphill, cytosol → lumen at 1 ATP per 2 Ca²⁺. (b) Milliseconds of release against continuous ATP-bought rebuilding. (c) Channels spend gradients, they do not build them — without SERCA’s rent, the ladder never refills and the twitch dies after one shot.',
            },
            {
              q: 'Leaflet mismatch geometry, qualitative: a flippase poison stops ALL cross-leaflet lipid movement while synthesis continues on the cytosolic leaflet. (a) Describe how the bilayer’s shape must respond. (b) Predict two downstream failures in the endomembrane system. (c) State why the answer stays qualitative.',
              solution: [
                'Sol. One leaflet grows, the other starves — follow the geometry.',
                'Now (a): with synthesis one-sided and no movers, the cytosolic leaflet outgrows the luminal; the crowded leaflet is pushed to take the outer curve of every bend — the membrane bows toward the cytosol, sprouting tubules and vesicles where none were asked for.',
                'So (b): first, the ER’s lumen loses its neat shape as the network balloons and buckles; second, the downstream supply fails — vesicles and tubules bud with the wrong curvature and cargo, so the Golgi, lysosomes and plasma membrane are stocked badly from the foundry.',
                'And (c): the honest hedge — curvature thresholds and buckling points depend on lipid composition and leaflet areas, quantities this lesson has not pinned; the DIRECTION of the response is certain, the exact geometry is not claimed.',
                'Hence: bow toward the cytosol, the lumen deforms, downstream stocking fails — with the direction certain and the geometry honestly left qualitative.',
              ],
              answer: '(a) The overgrown cytosolic leaflet takes the outer curve — the bilayer bows toward the cytosol. (b) ER lumen deformation, and mis-shaped budding that mis-stocks the Golgi, lysosomes and plasma membrane. (c) Direction certain, exact curvature thresholds unpinned — the geometry stays qualitative.',
            },
          ],
        },

        {
          level: 'L5',
          questions: [
            {
              q: 'Barbiturate induction, made arithmetic: a hepatocyte’s total membrane registers 100 units with the ER at more than 50 (take 55 for the working case). Sustained barbiturate exposure roughly DOUBLES the smooth face’s area. (a) Split the ER between its faces (state the assumption). (b) Compute the new totals and the ER’s new share. (c) State what the arithmetic says about tolerance.',
              solution: [
                'Sol. Split, double, re-share — three moves on one register.',
                'Now (a): assume the smooth face holds HALF the ER’s area — an assumption stated before any arithmetic: rough ≈ 27.5 units, smooth ≈ 27.5 units, of the ER’s 55.',
                'So (b): doubling the smooth face adds 27.5 units of new membrane; the ER rises to $55 + 27.5 = 82.5$ units and the cell’s total to $100 + 27.5 = 127.5$; the new share is $82.5 \\div 127.5 \\approx 0.65$ — about 65% of the enlarged total.',
                'And (c): tolerance with a mechanism — the liver now carries MORE detox membrane and MORE P450 staffed on it, clears the barbiturate faster, and the same dose does less; the share arithmetic shows the smooth face’s growth is big enough to change the cell’s whole membrane economy.',
                'Hence: smooth 27.5 → 55; ER ≈ 82.5 of ≈ 127.5 total (~65%); tolerance is detox capacity, built in architecture.',
              ],
              answer: '(a) Assume a 50/50 split: rough 27.5, smooth 27.5 of the ER’s 55. (b) After doubling: ER ≈ 82.5 of ≈ 127.5 total — about 65%. (c) More detox membrane clears the drug faster — tolerance built as architecture.',
            },
            {
              q: 'Design a store budget: a muscle must fire 100 twitches in rapid succession without refilling from the cytosol between beats. Each twitch releases enough Ca²⁺ to raise the cytosol from 0.1 µM to the ~1 µM trigger. (a) How many times may the store pay that rise before emptying, using the ladder’s own arithmetic? (b) Compute the ATP cost of ONE full refill of 1,000 stored ions. (c) State the design lesson.',
              solution: [
                'Sol. Depth, fare, lesson — the store read as a budget.',
                'Now (a): each twitch spends a tenfold rise (10⁻⁷ → 10⁻⁶ M) while the ceiling is 10⁻⁴ M — $10^{-4} \\div 10^{-6} = 100$; the store can pay the trigger rise a HUNDRED times before it is spent, so 100 twitches fit inside one ladder.',
                'So (b): refilling 1,000 stored ions at 2 ions per ATP costs $1000 \\div 2 = 500$ ATP — one full ladder rebuild, whenever it is done.',
                'And (c): the design lesson — the ladder’s height (1,000-fold) is deliberately deep: a hundred trigger-spends fit between floor and ceiling, so the muscle never needs the slow pump mid-burst; SERCA settles the account after the volley, not between beats.',
                'Hence: 100 spends per ladder; 500 ATP per rebuild; depth is the design — the pump pays late so the channel can fire often.',
              ],
              answer: '(a) 10⁻⁴ ÷ 10⁻⁶ = 100 — the store pays a hundred trigger-spends. (b) 1,000 ÷ 2 = 500 ATP per full refill. (c) The ladder’s depth lets the channel fire often while SERCA settles the account after the volley.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Critical appraisal: the ER stocks its bilayer with BOTH a fast free mover (scramblase) and a slow ATP-spending one (flippase). Write a reasoned appraisal: what does each machine’s design buy, why does the ER carry both, and what would go wrong with an ER that carried only one?',
              solution: [
                'Sol. Two machines, two jobs — and two one-machine thought experiments.',
                'The designs: scramblase is ATP-free, two-way and non-selective — it equilibrates whatever is in excess at speed, paying nothing; flippase is ATP-driven, one-way and headgroup-choosy — it can hold a CHOSEN distribution against the equilibrium scramblase would impose, paying ATP per cargo.',
                'Now the ER-only-scramblase experiment: growth would be evened fast — but the leaflets would be driven toward a random, symmetric mix forever, with no way to enrich a chosen lipid class on a chosen face; asymmetry, where the endomembrane system wants it, becomes impossible to maintain.',
                'So the ER-only-flippase experiment: every imbalance would wait on a paid, one-way, choosy mover — too slow for the 1%-per-turnover flood of new supply, and the bilayer would buckle in the gaps between flips.',
                'And the verdict: the pair is a division of labour — scramblase erases bulk imbalance fast and free; flippase maintains chosen asymmetry precisely and at cost. Both survive selection because neither can do the other’s job.',
                'Hence: speed without choice, choice without speed — the ER carries both because balanced growth AND chosen asymmetry are both load-bearing.',
              ],
              answer: 'Scramblase buys speed free but only symmetry; flippase buys chosen asymmetry at an ATP price but too slowly for bulk equilibration. Only-scramblase: asymmetry unmaintainable. Only-flippase: the supply flood outruns the mover and the bilayer buckles. The pair is a division of labour.',
            },
            {
              q: 'An alien muscle stores Ca²⁺ at 250 µM with a resting cytosolic floor of 0.05 µM, firing at the same ~1 µM trigger as ours. (a) Compute its ladder in molar units and decades. (b) Compute its SERCA fare per ion if the pump also runs 1 ATP per 2 ions. (c) Reason: does the ~1 µM trigger give it MORE or LESS headroom than ours, and what trade does the alien ladder embody?',
              solution: [
                'Sol. Same three moves as ours, then the reasoning — a ladder is a trade-off priced.',
                'Now (a): the floor, $0.05\\ \\mu\\text{M} = 5 \\times 10^{-8}\\ \\text{M}$; the ceiling, $250\\ \\mu\\text{M} = 2.5 \\times 10^{-4}\\ \\text{M}$; the ratio, $2.5 \\times 10^{-4} \\div 5 \\times 10^{-8} = 5{,}000$ — a 5,000-fold ladder, about 3.7 decades.',
                'So (b): same machine, same fare — $1 \\div 2 = 0.5$ ATP per ion; but the DEEPER store means refilling 1,000 ions of usable store happens against a steeper climb on average, so the standing rent per twitch is higher.',
                'And (c): headroom — the trigger (10⁻⁶ M) sits $10^{-6} \\div 5 \\times 10^{-8} = 20$-fold above ITS floor (ours: tenfold), so the alien rests quieter and fires with more depth; the trade is rent versus rest — a deeper ladder costs more ATP per ion hauled but buys a bigger amplifier and a quieter resting cytosol.',
                'Hence: 5 × 10⁻⁸ M to 2.5 × 10⁻⁴ M, 5,000-fold; fare still 0.5 ATP per ion with a steeper average climb; twentyfold trigger headroom — the alien chose rest and depth, paid in ATP.',
              ],
              answer: '(a) 5 × 10⁻⁸ M floor to 2.5 × 10⁻⁴ M ceiling — 5,000-fold, ~3.7 decades. (b) 0.5 ATP per ion, steeper average climb. (c) MORE headroom — twentyfold above the floor vs our tenfold — a deeper, quieter, costlier ladder.',
            },
          ],
        },
      ],
    },
  ],
}

