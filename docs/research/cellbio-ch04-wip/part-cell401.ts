import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell401.ts — the part file for CELL-BIOLOGY lesson 4.1
 * "The Envelope and Its Pores" (EXAM-GAP LANE RUN 43, seat cell401, task 5-a).
 *
 * The lesson: chapter 3 priced the plasma membrane as the cell’s single
 * wall and followed the vesicle traffic that crosses it; lesson 4.1 opens
 * chapter 4 with the eukaryote’s defining complication — the genome sits
 * behind a SECOND wall, the nuclear envelope, and that wall is riddled
 * with gates, the nuclear pore complexes. The census: the vertebrate NPC
 * at ~120 MDa (the 80S ribosome’s ~4.3 MDa × 28 — the mass contrast), ~30
 * distinct nucleoporins in ~34 copies each = 1,020 ≈ ~1,000 subunits, a
 * ~40 nm central channel that admits 22–25 nm NLS-coated gold with 7.5–9
 * nm of clearance per side, a 30–50 nm perinuclear space continuous with
 * the ER lumen, and a two-way gate running hundreds of events per second.
 * The ticket system: the SV40 large-T NLS PKKKRKV (7 residues, 4
 * lysines) read by importin α + importin β, ratcheted by the Ran-GTP
 * (inside) / Ran-GDP (outside) gradient. The lamina: lamins A/C and B,
 * the intermediate-filament mesh that stiffens the inner face, anchors
 * chromatin, and phosphorylates itself apart at mitosis.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell401.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from
 * the ch.3 exemplar renamed c41, helpers prefixed cell4 so sibling seats
 * cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c41 = {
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
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r4 = (v: number): number => Math.round(v * 10) / 10

const cell4Txt = (
  x: number, y: number, s: string,
  size = 12.5, color = c41.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4(x)}" y="${r4(y)}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c41.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4(x1)}" y1="${r4(y1)}" x2="${r4(x2)}" y2="${r4(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4Dot = (x: number, y: number, color = c41.ink, r = 3.4): string =>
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
  color = c41.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4Line(x1, y1, x2, y2, color, w, dash) + cell4Head(x2, y2, a, color, 8.5)
}

const cell4Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c41.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the NPC cross-section, drawn to scale */
const cell4Fig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4Txt(W / 2, 28, 'the nuclear pore complex, drawn to scale: a ~120 nm scaffold bridging two fused membranes', 13, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'the ~40 nm central channel; the 30–50 nm perinuclear space between the membranes is continuous with the ER lumen', 11.5, c41.tealInk, 'middle'))

  /* horizontal scale: 2.2 px per nm — scaffold 120 nm = 264 px (x 358..622), channel 40 nm = 88 px (x 446..534) */
  const scaL = 358
  const scaR = 622
  const chL = 446
  const chR = 534
  const outY = 114
  const outY2 = 134
  const inY = 306
  const inY2 = 326

  /* region labels */
  parts.push(cell4Txt(120, 100, 'CYTOPLASM — the import side', 12.5, c41.tealInk, 'start', '700'))
  parts.push(cell4Txt(120, 372, 'NUCLEOPLASM — the export side', 12.5, c41.tealInk, 'start', '700'))

  /* the two membranes, interrupted at the pore */
  const membrane = (y1: number, y2: number) => {
    for (const [xa, xb] of [[70, scaL], [scaR, 910]] as const) {
      parts.push(cell4Block(xa, y1, xb - xa, y2 - y1, c41.panel2, c41.teal, 1.6))
    }
    parts.push(cell4Line(70, y1, scaL, y1, c41.teal, 2.2))
    parts.push(cell4Line(scaR, y1, 910, y1, c41.teal, 2.2))
    parts.push(cell4Line(70, y2, scaL, y2, c41.teal, 2.2))
    parts.push(cell4Line(scaR, y2, 910, y2, c41.teal, 2.2))
  }
  membrane(outY, outY2)
  membrane(inY, inY2)
  parts.push(cell4Txt(150, 128, 'outer membrane', 10.5, c41.tealInk, 'middle', '700'))
  parts.push(cell4Txt(150, 322, 'inner membrane', 10.5, c41.tealInk, 'middle', '700'))

  /* the perinuclear space shading between the membranes */
  parts.push(cell4Block(scaL, outY2, scaR - scaL, inY - outY2, c41.panel, c41.sep, 1.4))
  parts.push(cell4Line(scaL, outY2, scaL, inY, c41.teal, 1.6, '4 4'))
  parts.push(cell4Line(scaR, outY2, scaR, inY, c41.teal, 1.6, '4 4'))

  /* the scaffold columns: two rings joined by radial spokes */
  parts.push(cell4Rect(scaL, outY - 12, chL - scaL, inY2 - outY + 24, c41.panel, c41.green, 2.6))
  parts.push(cell4Rect(chR, outY - 12, scaR - chR, inY2 - outY + 24, c41.panel, c41.green, 2.6))
  /* cytoplasmic and nuclear rings */
  parts.push(cell4Rect(scaL, outY - 14, scaR - scaL, 16, c41.panel, c41.green, 2.6))
  parts.push(cell4Rect(scaL, inY2 - 2, scaR - scaL, 16, c41.panel, c41.green, 2.6))
  parts.push(cell4Txt(700, 106, 'cytoplasmic ring', 10.5, c41.green, 'middle', '700'))
  parts.push(cell4Txt(490, inY2 + 28, 'nuclear ring', 10.5, c41.green, 'middle', '700'))
  parts.push(cell4Txt(402, 220, 'scaffold', 11, c41.green, 'middle', '700'))
  parts.push(cell4Txt(402, 236, 'columns', 11, c41.green, 'middle', '700'))
  parts.push(cell4Txt(578, 220, 'scaffold', 11, c41.green, 'middle', '700'))
  parts.push(cell4Txt(578, 236, 'columns', 11, c41.green, 'middle', '700'))

  /* the central channel with a ticketed cargo in transit */
  parts.push(cell4Line(chL, outY2, chL, inY, c41.orange, 2.2, '5 4'))
  parts.push(cell4Line(chR, outY2, chR, inY, c41.orange, 2.2, '5 4'))
  parts.push(cell4Ring(490, 218, 26, c41.panel2, c41.orange, 2.4))
  parts.push(cell4Dot(482, 214, c41.amber, 3))
  parts.push(cell4Dot(498, 214, c41.amber, 3))
  parts.push(cell4Dot(490, 226, c41.amber, 3))
  parts.push(cell4Txt(490, 258, 'importin–cargo', 10, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(490, 272, 'in transit', 10, c41.orange, 'middle'))

  /* the 40 nm channel bracket */
  parts.push(cell4Arrow(chL, 180, chR, 180, c41.orange, 2.2))
  parts.push(cell4Arrow(chR, 180, chL, 180, c41.orange, 2.2))
  parts.push(cell4Txt(490, 166, 'central channel ≈ 40 nm', 11.5, c41.orange, 'middle', '700'))

  /* the 120 nm scaffold bracket on top */
  parts.push(cell4Arrow(scaL, 66, scaR, 66, c41.green, 2))
  parts.push(cell4Arrow(scaR, 66, scaL, 66, c41.green, 2))
  parts.push(cell4Txt(490, 86, 'scaffold ≈ 120 nm across — the pore dwarfs the ribosome it stands beside', 11, c41.green, 'middle', '700'))

  /* the perinuclear-space bracket on the left */
  parts.push(cell4Line(330, outY2, 330, inY, c41.tealInk, 2.2))
  parts.push(cell4Line(324, outY2, 336, outY2, c41.tealInk, 2.2))
  parts.push(cell4Line(324, inY, 336, inY, c41.tealInk, 2.2))
  parts.push(cell4Txt(318, 214, 'perinuclear space', 10.5, c41.tealInk, 'end', '700'))
  parts.push(cell4Txt(318, 230, '30–50 nm', 11, c41.tealInk, 'end', '700'))

  /* the ER-continuity note on the right */
  parts.push(cell4Path('M 622 218 Q 700 218 760 218', c41.teal, 2, '5 5'))
  parts.push(cell4Arrow(760, 218, 784, 218, c41.teal, 2))
  parts.push(cell4Rect(788, 190, 176, 58, c41.panel, c41.teal, 2))
  parts.push(cell4Txt(876, 212, 'this space IS the ER lumen —', 10.5, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(876, 228, 'the envelope is regional ER,', 10, c41.tealInk, 'middle'))
  parts.push(cell4Txt(876, 242, 'ribosomes studding the outer face', 10, c41.tealInk, 'middle'))

  /* the census card */
  parts.push(cell4Rect(70, 396, 840, 56, c41.panel, c41.amber, 2))
  parts.push(cell4Txt(490, 418, 'THE CENSUS: mass ~120 MDa = the 80S ribosome (4.3 MDa) × 28 — a gate 28 ribosomes heavy', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(490, 440, '~30 distinct nucleoporins × ~34 copies ≈ ~1,000 subunits; a two-way gate running hundreds of events per second', 11, c41.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F2 — the import cycle ladder, five stages */
const cell4Fig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 560
  parts.push(cell4Txt(W / 2, 28, 'the import cycle: five stages a ticketed cargo rides through one pore, and the gradient that ratchets them', 13, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'import runs down the stages; Ran-GTP and GTP hydrolysis make every arrow one-way', 11.5, c41.tealInk, 'middle'))

  const bx = 100
  const bw = 520
  const bh = 72
  const gap = 14
  const stages: [string, string, string][] = [
    ['STAGE 1 — DOCK', 'cargo bearing its NLS meets importin α + importin β at the pore’s cytoplasmic face', c41.green],
    ['STAGE 2 — TRANSIT', 'the ticketed complex crosses the ~40 nm central channel — no energy spent on the way in', c41.amber],
    ['STAGE 3 — RELEASE', 'inside the nucleoplasm, Ran-GTP grabs importin β — the cargo pops off into the nucleus', c41.orange],
    ['STAGE 4 — RECYCLE', 'Ran-GTP·importin β rides back through the pore, into the cytosol, down the gradient', c41.teal],
    ['STAGE 5 — RESET', 'Ran hydrolyses its GTP to GDP in the cytosol; importin β is freed for the next ticket', c41.red],
  ]
  const topY = 78
  const centers: number[] = []
  for (let i = 0; i < stages.length; i++) {
    const y = topY + i * (bh + gap)
    centers.push(y + bh / 2)
    parts.push(cell4Rect(bx, y, bw, bh, c41.paper, stages[i][2], 2.6))
    parts.push(cell4Txt(bx + 20, y + 27, stages[i][0], 12.5, stages[i][2], 'start', '700'))
    parts.push(cell4Txt(bx + 20, y + 50, stages[i][1], 11, c41.ink, 'start'))
    if (i < stages.length - 1) {
      parts.push(cell4Arrow(bx + bw / 2, y + bh + 2, bx + bw / 2, y + bh + gap - 2, stages[i][2], 2.6))
    }
  }
  /* arrow labels */
  const labels = ['the ticket reads', 'Ran-GTP waits inside', 'the return trip', 'GTP → GDP']
  for (let i = 0; i < labels.length; i++) {
    const y = topY + i * (bh + gap) + bh + gap / 2 + 4
    parts.push(cell4Txt(bx + bw / 2 + 14, y, labels[i], 10, c41.tealInk, 'start'))
  }
  /* the cycle-closing return arrow on the left */
  parts.push(cell4Path(`M ${bx - 26} ${centers[4]} L ${bx - 44} ${centers[4]} L ${bx - 44} ${centers[0]} L ${bx - 26} ${centers[0]}`, c41.green, 2.2, '6 4'))
  parts.push(cell4Arrow(bx - 26, centers[0], bx - 18, centers[0], c41.green, 2.2))
  parts.push(cell4Txt(65, 58, 'importin β', 10, c41.green, 'middle', '700'))
  parts.push(cell4Txt(65, 72, 'free again —', 10, c41.green, 'middle', '700'))
  parts.push(cell4Txt(65, 86, 'the cycle', 10, c41.green, 'middle', '700'))
  parts.push(cell4Txt(65, 100, 'closes', 10, c41.green, 'middle', '700'))

  /* the annotation cards on the right */
  parts.push(cell4Rect(650, 78, 300, 116, c41.panel, c41.amber, 2))
  parts.push(cell4Txt(800, 104, 'THE TICKET', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 126, 'NLS = PKKKRKV', 12.5, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(800, 146, '7 residues, 4 lysines — the SV40', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4Txt(800, 162, 'large-T antigen’s nuclear address', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4Txt(800, 178, 'a patch, not a cleaved leader', 10, c41.tealInk, 'middle'))

  parts.push(cell4Rect(650, 210, 300, 116, c41.panel2, c41.orange, 2))
  parts.push(cell4Txt(800, 236, 'THE GRADIENT', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 258, 'Ran-GTP high INSIDE', 12, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(800, 276, 'Ran-GDP high OUTSIDE', 12, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(800, 298, 'the GTP/GDP switch on Ran', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4Txt(800, 314, 'points every arrow the right way', 10.5, c41.tealInk, 'middle'))

  parts.push(cell4Rect(650, 342, 300, 116, c41.panel, c41.teal, 2))
  parts.push(cell4Txt(800, 368, 'THE ENERGY', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(800, 390, 'not a ramp — a ratchet', 12, c41.teal, 'middle', '700'))
  parts.push(cell4Txt(800, 412, 'GTP hydrolysis in the cytosol', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4Txt(800, 428, 'resets the switch, run after run;', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4Txt(800, 444, 'export mirrors import, ticketed too', 10.5, c41.tealInk, 'middle'))

  /* the summary card */
  parts.push(cell4Rect(100, 500, 850, 52, c41.panel, c41.green, 2))
  parts.push(cell4Txt(525, 522, 'FIVE STAGES, ONE LAW: cargo in on a ticket, carrier out on Ran-GTP, the switch reset by hydrolysis', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(525, 542, 'the pore itself spends nothing — the gradient does the steering', 11, c41.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F3 — the two-way traffic strip */
const cell4Fig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4Txt(W / 2, 28, 'one pore, two lanes: the traffic census by cargo class — ions, ~5 nm proteins, and 22–25 nm ticketed gold', 13, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(W / 2, 50, 'smallness crosses unattended; bigness buys a ticket; nothing above the channel’s gauge passes at all', 11.5, c41.tealInk, 'middle'))

  /* membranes with a pore mouth at center */
  const poreL = 430
  const poreR = 550
  for (const y of [128, 168, 268, 308]) {
    parts.push(cell4Line(70, y, poreL, y, c41.teal, 2.2))
    parts.push(cell4Line(poreR, y, 910, y, c41.teal, 2.2))
  }
  parts.push(cell4Rect(400, 114, 180, 44, c41.paper, c41.green, 2.4))
  parts.push(cell4Rect(400, 272, 180, 44, c41.paper, c41.green, 2.4))
  parts.push(cell4Txt(490, 108, 'cytoplasmic ring', 10, c41.green, 'middle', '700'))
  parts.push(cell4Txt(490, 332, 'nuclear ring', 10, c41.green, 'middle', '700'))
  parts.push(cell4Line(455, 158, 455, 288, c41.orange, 2, '5 4'))
  parts.push(cell4Line(525, 158, 525, 288, c41.orange, 2, '5 4'))
  parts.push(cell4Txt(490, 134, 'the ~40 nm', 10, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(490, 148, 'channel', 10, c41.orange, 'middle'))

  /* region labels */
  parts.push(cell4Txt(120, 100, 'CYTOPLASM', 12.5, c41.tealInk, 'start', '700'))
  parts.push(cell4Txt(860, 100, 'NUCLEOPLASM', 12.5, c41.tealInk, 'end', '700'))

  /* the import lane and export lane */
  parts.push(cell4Arrow(180, 223, 400, 223, c41.orange, 2.6))
  parts.push(cell4Txt(290, 210, 'IMPORT LANE', 11.5, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(290, 240, 'in — ticketed', 10, c41.tealInk, 'middle'))
  parts.push(cell4Arrow(560, 223, 780, 223, c41.green, 2.6))
  parts.push(cell4Txt(670, 216, 'EXPORT LANE', 11.5, c41.green, 'middle', '700'))
  parts.push(cell4Txt(670, 240, 'out — ticketed too', 10, c41.tealInk, 'middle'))

  /* cargo class 1: ions and small metabolites — tiny dots both ways */
  const ions = [[380, 190], [402, 206], [372, 240], [396, 258], [470, 186], [500, 254], [478, 262], [586, 196], [610, 236], [566, 258], [588, 268]]
  for (const [x, y] of ions) parts.push(cell4Dot(x, y, c41.amber, 2.6))
  parts.push(cell4Txt(330, 178, 'ions + metabolites —', 10.5, c41.amber, 'end', '700'))
  parts.push(cell4Txt(330, 194, 'diffuse freely, both ways', 10, c41.tealInk, 'end'))

  /* cargo class 2: ~5 nm proteins — mid rings drifting through */
  const mids = [[416, 232], [452, 210], [508, 216], [472, 244], [546, 232], [580, 214]]
  for (const [x, y] of mids) parts.push(cell4Ring(x, y, 6.5, c41.panel, c41.teal, 1.8))
  parts.push(cell4Txt(330, 286, 'small proteins ≈ 5 nm —', 10.5, c41.teal, 'end', '700'))
  parts.push(cell4Txt(330, 302, 'still slip through unattended', 10, c41.tealInk, 'end'))

  /* cargo class 3: the 22–25 nm NLS-gold — big, ticketed */
  parts.push(cell4Ring(490, 175, 15, c41.panel2, c41.orange, 2.6))
  parts.push(cell4Dot(490, 175, c41.amber, 3))
  parts.push(cell4Txt(652, 168, 'NLS-coated gold, 22–25 nm —', 11, c41.orange, 'start', '700'))
  parts.push(cell4Txt(652, 184, 'the classic probe: fits the channel,', 10, c41.tealInk, 'start'))
  parts.push(cell4Txt(652, 200, 'passes ONLY with importins attached', 10, c41.tealInk, 'start'))

  /* the never-passes verdict card */
  parts.push(cell4Rect(70, 356, 840, 56, c41.panel, c41.red, 2))
  parts.push(cell4Txt(490, 378, 'THE GAUGE: one pore moves traffic BOTH ways — hundreds of events per second, import and export at once', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(490, 400, 'above the gauge nothing passes: big cargo crosses only inside the ticket system, folded and functional', 11, c41.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* F4 — the lamina in interphase, its mitotic fall and re-knitting */
const cell4Fig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4Txt(W / 2, 28, 'the lamina and the genome’s shelf: interphase anchoring, the phosphorylated fall at mitosis, the ER-built reassembly', 13, c41.ink, 'middle', '700'))

  /* ---- left panel: interphase ---- */
  parts.push(cell4Ellipse(265, 230, 185, 132, c41.paper, c41.teal, 2.6))
  parts.push(cell4Ellipse(265, 230, 168, 116, c41.panel, c41.teal, 2))
  parts.push(cell4Txt(265, 66, 'INTERPHASE — the genome’s shelf', 12, c41.ink, 'middle', '700'))
  /* pores studding the envelope */
  for (const [x, y] of [[118, 214], [130, 176], [156, 148], [196, 122], [265, 96], [334, 122], [374, 148], [400, 176], [412, 214], [400, 288], [374, 314], [334, 340], [265, 364], [196, 340], [156, 314], [118, 250]]) {
    parts.push(cell4Ring(x, y, 6, c41.panel2, c41.green, 1.8))
    parts.push(cell4Dot(x, y, c41.amber, 1.8))
  }
  parts.push(cell4Txt(470, 118, 'pores', 10.5, c41.green, 'end', '700'))
  /* the lamina mesh: a dashed lattice just inside the inner membrane */
  parts.push(cell4Path('M 120 240 Q 170 214 226 206 M 226 206 Q 292 198 352 210 M 352 210 Q 402 220 436 244', c41.amber, 2.2, '6 4'))
  parts.push(cell4Path('M 132 274 Q 190 254 258 250 M 258 250 Q 330 252 408 272', c41.amber, 2.2, '6 4'))
  parts.push(cell4Path('M 168 306 Q 236 290 302 290 M 302 290 Q 356 292 396 302', c41.amber, 2.2, '6 4'))
  parts.push(cell4Txt(265, 232, 'nuclear lamina — lamins A/C and B,', 11, c41.amber, 'middle', '700'))
  parts.push(cell4Txt(265, 244, 'the intermediate-filament mesh', 10.5, c41.tealInk, 'middle'))
  /* chromatin loops anchored to the lamina */
  parts.push(cell4Path('M 190 254 Q 214 300 190 320 Q 176 300 190 254', c41.teal, 2))
  parts.push(cell4Path('M 300 258 Q 322 296 302 318 Q 292 288 300 258', c41.teal, 2))
  parts.push(cell4Dot(190, 254, c41.orange, 3.2))
  parts.push(cell4Dot(300, 258, c41.orange, 3.2))
  parts.push(cell4Txt(265, 342, 'chromatin loops moored at lamina attachment sites', 10.5, c41.tealInk, 'middle', '700'))
  parts.push(cell4Txt(265, 358, 'the mesh stiffens the inner face and shelves the genome', 10.5, c41.tealInk, 'middle'))

  /* the mitosis arrow */
  parts.push(cell4Arrow(470, 230, 510, 230, c41.red, 2.6))
  parts.push(cell4Txt(490, 214, 'mitosis', 11, c41.red, 'middle', '700'))

  /* ---- right panel: mitosis + reassembly ---- */
  parts.push(cell4Txt(735, 66, 'MITOSIS — the wall comes down, then rebuilds', 12, c41.ink, 'middle', '700'))
  /* the fallen mesh: broken dashes */
  for (const [x1, y1, x2, y2] of [[560, 160, 606, 150], [622, 146, 668, 142], [690, 148, 736, 158], [760, 170, 800, 186], [570, 196, 612, 194], [640, 190, 682, 192], [712, 198, 754, 208]] as const) {
    parts.push(cell4Line(x1, y1, x2, y2, c41.amber, 2, '4 4'))
  }
  parts.push(cell4Txt(735, 128, 'phosphorylated lamins dissolve the mesh', 10.5, c41.amber, 'middle', '700'))
  /* envelope vesicles drifting to the ER */
  for (const [x, y, r] of [[560, 236, 12], [606, 252, 10], [836, 240, 12], [872, 258, 9], [700, 232, 9], [760, 244, 11]] as const) {
    parts.push(cell4Ring(x, y, r, c41.panel2, c41.teal, 1.8))
  }
  parts.push(cell4Txt(735, 288, 'the envelope fragments into vesicles that merge with the ER', 10.5, c41.tealInk, 'middle'))
  /* spindle + chromosomes */
  parts.push(cell4Line(560, 380, 700, 330, c41.green, 2))
  parts.push(cell4Line(560, 380, 660, 396, c41.green, 2))
  parts.push(cell4Line(910, 380, 770, 330, c41.green, 2))
  parts.push(cell4Line(910, 380, 810, 396, c41.green, 2))
  parts.push(cell4Ring(560, 380, 8, c41.panel, c41.green, 2))
  parts.push(cell4Ring(910, 380, 8, c41.panel, c41.green, 2))
  parts.push(cell4Path('M 700 330 L 692 314 M 700 330 L 708 314 M 692 314 L 700 306 M 708 314 L 700 306', c41.red, 2.2))
  parts.push(cell4Path('M 770 330 L 762 314 M 770 330 L 778 314 M 762 314 L 770 306 M 778 314 L 770 306', c41.red, 2.2))
  parts.push(cell4Txt(735, 416, 'REASSEMBLY: dephosphorylate — ER membranes wrap the daughters,', 11, c41.green, 'middle', '700'))
  parts.push(cell4Txt(735, 432, 'pores re-insert, the lamina re-knits', 10.5, c41.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside exercise figures arrays)            */
/* ================================================================== */

/* S-fig — the mass-contrast bars */
const cell4S1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4Txt(380, 28, 'the mass contrast, drawn as bars: one pore weighs like 28 ribosomes', 12.5, c41.ink, 'middle', '700'))
  /* bar 1 — the ribosome, 4.3 MDa: width 30 px */
  parts.push(cell4Block(60, 62, 30, 40, c41.panel, c41.amber, 2))
  parts.push(cell4Txt(104, 78, '80S ribosome', 12, c41.ink, 'start', '700'))
  parts.push(cell4Txt(104, 96, '~4.3 MDa', 12, c41.amber, 'start', '700'))
  /* bar 2 — the NPC, ~120 MDa: width 600 px = 30 × 20 */
  parts.push(cell4Block(60, 140, 600, 40, c41.panel2, c41.orange, 2))
  parts.push(cell4Txt(72, 162, 'nuclear pore complex — ~120 MDa', 12.5, c41.ink, 'start', '700'))
  parts.push(cell4Txt(72, 178, 'the largest gate in the cell', 10, c41.tealInk, 'start'))
  /* the ×28 arrow */
  parts.push(cell4Arrow(664, 160, 700, 160, c41.red, 2.2))
  parts.push(cell4Txt(700, 148, '× 28', 13, c41.red, 'middle', '700'))
  parts.push(cell4Txt(380, 218, '4.3 MDa × 28 = 120.4 MDa ≈ ~120 MDa — the mass contrast, recomputed', 12, c41.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the channel-clearance ruler */
const cell4S2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell4Txt(380, 28, 'the clearance ruler: a 25 nm cargo inside a 40 nm channel', 12.5, c41.ink, 'middle', '700'))
  /* the channel rails: 40 nm = 480 px at 12 px/nm, x 140..620 */
  parts.push(cell4Line(140, 70, 620, 70, c41.green, 2.6))
  parts.push(cell4Line(140, 220, 620, 220, c41.green, 2.6))
  parts.push(cell4Txt(380, 60, 'channel walls — 40 nm apart', 10.5, c41.green, 'middle', '700'))
  /* the cargo circle: 25 nm = 300 px diameter, centered */
  parts.push(cell4Ring(380, 145, 150, c41.panel2, c41.orange, 2.4))
  parts.push(cell4Txt(380, 140, 'cargo', 12, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(380, 158, '25 nm', 12, c41.orange, 'middle', '700'))
  /* the clearance gaps */
  parts.push(cell4Arrow(150, 145, 226, 145, c41.teal, 2.2))
  parts.push(cell4Arrow(534, 145, 610, 145, c41.teal, 2.2))
  parts.push(cell4Txt(188, 132, '7.5 nm', 11, c41.teal, 'middle', '700'))
  parts.push(cell4Txt(572, 132, '7.5 nm', 11, c41.teal, 'middle', '700'))
  parts.push(cell4Block(60, 236, 640, 42, c41.panel, c41.amber, 2))
  parts.push(cell4Txt(380, 254, 'clearance per side = (40 − 25) ÷ 2 = 7.5 nm — tight even for the biggest legal cargo', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(700, 120, '22 nm cargo?', 10, c41.tealInk, 'start', '700'))
  parts.push(cell4Txt(700, 136, '(40 − 22) ÷ 2 = 9 nm', 10, c41.tealInk, 'start'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the Ran-gradient cycle */
const cell4S3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 280
  parts.push(cell4Txt(380, 28, 'the Ran gradient: GTP-bound inside, GDP-bound outside — the compass of every run', 12.5, c41.ink, 'middle', '700'))
  /* two compartments */
  parts.push(cell4Rect(60, 60, 280, 130, c41.panel2, c41.teal, 2.2))
  parts.push(cell4Txt(200, 84, 'CYTOSOL', 12, c41.tealInk, 'middle', '700'))
  parts.push(cell4Rect(420, 60, 280, 130, c41.panel, c41.orange, 2.2))
  parts.push(cell4Txt(560, 84, 'NUCLEUS', 12, c41.orange, 'middle', '700'))
  /* the pore between */
  parts.push(cell4Rect(350, 92, 60, 66, c41.paper, c41.green, 2.2))
  parts.push(cell4Txt(380, 128, 'pore', 10, c41.green, 'middle', '700'))
  /* Ran dots: GDP (small, teal) outside; GTP (larger, orange) inside */
  const cyto = [[100, 110], [124, 128], [146, 108], [170, 140], [200, 112], [230, 134], [256, 108], [280, 142], [116, 154], [212, 156]]
  for (const [x, y] of cyto) parts.push(cell4Ring(x, y, 4.5, c41.paper, c41.teal, 1.6))
  parts.push(cell4Txt(200, 176, 'Ran-GDP high — hydrolysis done', 10.5, c41.tealInk, 'middle', '700'))
  const nuc = [[460, 110], [486, 128], [510, 106], [536, 136], [566, 110], [592, 130], [620, 108], [648, 140], [472, 154], [596, 156]]
  for (const [x, y] of nuc) parts.push(cell4Ring(x, y, 6.5, c41.panel2, c41.orange, 1.8))
  parts.push(cell4Txt(560, 176, 'Ran-GTP high — loaded and waiting', 10.5, c41.orange, 'middle', '700'))
  /* the cycle arrows */
  parts.push(cell4Arrow(200, 210, 560, 210, c41.orange, 2.4, ''))
  parts.push(cell4Txt(380, 202, 'import: cargo–importin in → Ran-GTP releases the cargo inside', 10.5, c41.orange, 'middle', '700'))
  parts.push(cell4Arrow(560, 240, 200, 240, c41.teal, 2.4, ''))
  parts.push(cell4Txt(380, 234, 'export: Ran-GTP·importin out → hydrolysis (GTP → GDP) frees importin', 10.5, c41.teal, 'middle', '700'))
  parts.push(cell4Txt(380, 266, 'the gradient ratchets both lanes — the pore never spends a molecule of ATP', 11, c41.ink, 'middle', '700'))
  return cell4Svg(W, H, o.aria, parts)
}

/* S-fig — the subunit census grid */
const cell4S4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell4Txt(380, 28, 'the subunit census, drawn: ~30 nucleoporin types × ~34 copies each', 12.5, c41.ink, 'middle', '700'))
  /* the grid: 30 columns × 34 rows of tiny dots */
  const x0 = 80
  const y0 = 58
  const pitchX = 8.2
  const pitchY = 5.4
  for (let c = 0; c < 30; c++) {
    for (let r = 0; r < 34; r++) {
      parts.push(`<circle cx="${r4(x0 + c * pitchX)}" cy="${r4(y0 + r * pitchY)}" r="1.9" fill="${c % 6 === 0 && r % 6 === 0 ? c41.orange : c41.faint}"/>`)
    }
  }
  parts.push(cell4Rect(74, 52, 30 * pitchX + 12, 34 * pitchY + 12, 'none', c41.green, 2))
  /* the counting card */
  parts.push(cell4Rect(400, 62, 300, 130, c41.panel, c41.amber, 2))
  parts.push(cell4Txt(550, 88, '~30 TYPES', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(550, 108, '×', 13, c41.amber, 'middle', '700'))
  parts.push(cell4Txt(550, 130, '~34 COPIES', 12, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(550, 154, '= 1020 subunits', 13, c41.orange, 'middle', '700'))
  parts.push(cell4Txt(550, 176, '≈ ~1,000 — the honest hedge', 11, c41.tealInk, 'middle'))
  parts.push(cell4Txt(380, 226, '30 × 34 = 1020 exactly; the “~” lives in the 30 and the 34, whose error bars bracket 952–1088', 11.5, c41.ink, 'middle', '700'))
  parts.push(cell4Txt(380, 246, 'one dot = one nucleoporin copy; highlighted dots = one type recurring', 10.5, c41.tealInk, 'middle'))
  return cell4Svg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonCell401: Lesson = {
  id: 'cell-the-envelope-and-its-pores',
  number: '4.1',
  title: 'The Envelope and Its Pores',
  concepts: [
    'nuclear envelope',
    'nuclear pore complex',
    'nucleoporin',
    'nuclear localization signal',
    'Ran-GTP gradient',
    'nuclear lamina',
    'importin',
    'perinuclear space',
  ],
  objectives: [
    'Replay the architecture: two membranes fused at the pores, a 30–50 nm perinuclear space continuous with the ER lumen, and the envelope recognised as regional ER specialisation',
    'Recompute the NPC census: ~120 MDa = the 80S ribosome’s 4.3 MDa × 28; ~30 nucleoporins × ~34 copies = 1,020 ≈ ~1,000 subunits; a ~40 nm channel inside a ~120 nm scaffold',
    'Run the ticket system end to end: the PKKKRKV NLS (7 residues, 4 lysines), importin α + importin β, and the Ran-GTP-inside / Ran-GDP-outside gradient that ratchets every run',
    'Price the selectivity’s edge: what diffuses, what needs a ticket, why 22–25 nm NLS-gold proves the mechanism, and why the pore runs hundreds of two-way events per second',
    'Explain the lamina: lamins A/C and B stiffening the inner face, shelving chromatin, and phosphorylating themselves apart at mitosis before the ER rebuilds the wall',
    'Work the clearance arithmetic: (40 − 25) ÷ 2 = 7.5 nm per side, and what that tightness says about folded, functional cargo',
  ],
  prerequisites: ['cell-endocytosis-and-exocytosis'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* 1. opening — the second wall, and the map of the chapter         */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Chapter 3 hung its whole story on one wall. The plasma membrane was priced molecule by molecule — the fluid mosaic’s sea, its pumps and channels, its arthroscopy of gradients — and the traffic across it moved by vesicles: endocytosis swallowing the world, exocytosis shipping from it. That lesson ended with the cell as a bounded chemical economy, its boundary serviced by buds and fusion events. It is a prokaryote’s whole story, and chapter 3 told it completely. But every cell you will cut open on an exam paper past the prokaryotes carries a second wall, one chapter 3 never priced: the genome itself sits behind a membrane of its own, and that wall is punctured by gates — thousands of them — each running traffic in both directions every second of the cell’s life.',
    },
    {
      kind: 'para',
      text: 'That second wall is the subject of this chapter, and its gate is the subject of this lesson. The nuclear envelope, the double membrane sheathing the chromosomes, is not merely a boundary; it is a logistics checkpoint with an attendance policy. Small molecules wander through its gates freely. Mid-sized proteins drift past unchallenged. Anything larger must present a ticket — a specific amino-acid sequence read by specific receptor proteins — and the ticket system is ratcheted by a small GTP-binding protein whose nucleotide state is different on the two sides of the wall. Every arrow in the import cycle points one way because of that state difference, not because of any motor.',
    },
    {
      kind: 'para',
      text: 'The envelope’s wall does not stand alone. It is one station of the **endomembrane system** — the cell’s internal logistics network, a connected estate of membrane-bound compartments that exchange traffic by vesicle and by direct continuity. Chapter 4 walks the network station by station, and it is worth holding the map in view from the first step:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the nuclear envelope and its pores — the checkpoint this lesson opens, the wall around the genome and the gates through it (4.1);',
        'the endoplasmic reticulum — the estate’s factory floor, where secretory and membrane proteins enter the network and most of its lipid is made (4.2);',
        'the Golgi apparatus — the sorting office, which edits the ER’s products and addresses them for their destinations (4.3);',
        'lysosomes and vacuoles — the warehouses and recycling yards, digesting at acid pH on the animal side, swelling to pressure on the plant side (4.4);',
        'membrane assembly and protein targeting — the network’s own rules of construction, from signal peptides to the coats that shape every vesicle (4.5).',
      ],
    },
    {
      kind: 'para',
      text: 'Notice what kind of system this is. The stations are chemically distinct — the lysosome digests at pH 4.5–5.0 while the cytosol it floats in runs at 7.2 — and their distinctness is maintained by the very membranes that divide them, each with its own resident proteins and its own local lipid recipe. Yet the stations are not sealed vaults: the perinuclear space inside the envelope pours directly into the ER lumen, and vesicles carry material from every station to almost every other. One connected network, locally specialised, globally routed — that is the eukaryote’s logistics signature, and the wall around the genome is where a reader should enter it, because the envelope is the most dramatic proof that the network reaches everything: even the chromosomes have been brought inside the estate.',
    },

    /* ================================================================ */
    /* 2. the envelope's architecture                                   */
    /* ================================================================ */
    { kind: 'heading', text: 'The Envelope’s Architecture: Two Membranes, One Wall' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the nuclear envelope',
      text: 'A eukaryotic cell is said to possess a **nuclear envelope** if its genome is enclosed by two parallel membranes — an outer membrane studded with ribosomes and continuous with the endoplasmic reticulum, and an inner membrane lined by the nuclear lamina — which meet and fuse at roughly circular junctions called nuclear pores. Thus, the envelope is a double membrane whose two sheets are one at the pores: not a membrane plus a coat, but a single flattened sac of ER wrapped twice around the chromosomes, perforated by gated channels.',
    },
    {
      kind: 'para',
      text: 'Say that definition back to yourself slowly, because every word carries an exam mark. **Two parallel membranes.** The envelope is a pair of lipid bilayers, each the usual ~7–10 nm sandwich of chapter 3, stacked with a gap between them. **Fused at the pores.** The pair is not simply glued; at each pore the outer and inner sheets curl toward each other and join, so the two lumens merge around the pore’s mouth — one continuous sac, not two separate ones. **Ribosomes on the outer face.** The outer membrane’s cytoplasmic surface is studded with working ribosomes and is, by every chemical test, a patch of rough ER — which is the point of the next number.',
    },
    {
      kind: 'para',
      text: 'The gap between the two sheets is the **perinuclear space**, and it spans **30–50 nm**. That is not a sealed channel of its own: the perinuclear space is continuous with the lumen of the endoplasmic reticulum, because the outer membrane of the envelope IS the ER — a regional specialisation of it, wrapped around the genome. A fluorescent tracer injected into the ER lumen of a living cell walks freely into the perinuclear space; a protein luminal to the ER appears in the space around the chromosomes. The envelope, in other words, is not a neighbour of the endomembrane system. It is a member of it, the estate’s northern province, and its wall is the ER’s wall continued inward.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'nuclear envelope', def: 'the double membrane enclosing the eukaryotic genome — an outer, ribosome-studded membrane continuous with the ER and an inner, lamina-lined membrane, fused at the nuclear pores.' },
        { term: 'perinuclear space', def: 'the 30–50 nm lumen between the envelope’s two membranes; continuous with the ER lumen, and luminal proteins pass freely between the two.' },
        { term: 'nuclear lamina', def: 'the mesh of intermediate filaments (lamins) lining the envelope’s inner face; it stiffens the nuclear surface and provides the chromatin’s anchoring shelf.' },
      ],
    },

    /* ================================================================ */
    /* 3. the NPC's census — the lesson's spine                         */
    /* ================================================================ */
    { kind: 'heading', text: 'A Census of the Nuclear Pore Complex' },
    {
      kind: 'para',
      text: 'Now weigh the gate. The nuclear pore complex — NPC, the structure that fills each fused junction of the envelope — is the largest protein assembly most textbooks ask you to memorise, and its size is best pinned against the protein machine you already know: the ribosome. An 80S eukaryotic ribosome has a mass of about $4.3\\ \\text{MDa}$. A vertebrate nuclear pore complex has a mass of about $120\\ \\text{MDa}$. The ratio between those two numbers is the load-bearing arithmetic of this lesson:',
    },
    { kind: 'figure', caption: 'The nuclear pore complex in cross-section, drawn to scale: the ~120 nm scaffold bridging the two fused membranes, the ~40 nm central channel, the cytoplasmic and nuclear rings, and the 30–50 nm perinuclear space that pours into the ER lumen. Every bracket is a pinned number.', svg: cell4Fig1({ aria: 'A cross-section of the nuclear pore complex drawn to scale. Two horizontal membranes labelled outer membrane and inner membrane are bridged by a large pore with green scaffold columns, a cytoplasmic ring on top and a nuclear ring below. Between the membranes an amber band is labelled perinuclear space thirty to fifty nanometres, and an arrow carries the label this space is the E R lumen. The central channel between the scaffold columns is marked forty nanometres with an importin cargo complex in transit. A bracket above spans the scaffold at one hundred twenty nanometres, and a census card at the bottom states the mass of one hundred twenty megadaltons equals the ribosome four point three megadaltons times twenty eight, and thirty nucleoporins times thirty four copies is about one thousand subunits.' }) },
    {
      kind: 'para',
      text: 'Twenty-eight ribosomes’ worth of protein, in one gate. And the census goes deeper than mass, because the pore is built like a module: it uses only about **30 distinct nucleoporins** — the protein species of the pore, each a different gene product — but it uses each one many times. The pore’s architecture is eight-fold rotationally symmetric, like an octagonal column, so nearly every nucleoporin sits in a copy set of about **34**, and the total part count is the product:',
    },
    {
      kind: 'table',
      caption: 'The NPC census — every line recomputed by this lesson’s verify engine.',
      head: ['Census line', 'Value', 'How it is pinned'],
      rows: [
        ['total mass (vertebrate)', '~120 MDa', 'the 80S ribosome (4.3 MDa) × 28 = 120.4'],
        ['distinct nucleoporins', '~30 types', 'the protein census of purified pore complexes'],
        ['copies per type', '~34', 'set by the pore’s 8-fold rotational architecture'],
        ['total subunits', '30 × 34 = 1020 ≈ ~1,000', 'the type census times the copy census'],
        ['scaffold diameter', '~120 nm', 'electron tomography of the ring’s span'],
        ['central channel', '~40 nm', 'the passive-diffusion gauge; 22–25 nm NLS-gold fits inside'],
        ['perinuclear space', '30–50 nm', 'thin-section electron microscopy between the sheets'],
        ['traffic', 'hundreds of events per second', 'single-pore tracking of labelled cargo, both directions'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The mass contrast: the ribosome as the unit of pore weight',
      statement: 'Show that the vertebrate nuclear pore complex, at ~120 MDa, is the 80S ribosome multiplied by 28 — and say what such a mass means physically.',
      steps: [
        { label: 'The unit', formula: 'M_{\\text{80S}} \\approx 4.3\\ \\text{MDa}', explanation: 'the 80S eukaryotic ribosome — the translation machine of chapter 3 — masses about 4.3 megadaltons; it is the protein assembly every reader already owns a feel for.' },
        { label: 'The contrast factor', explanation: 'the pore’s measured mass, ~120 MDa, divided by the ribosome’s 4.3 MDa, fixes the contrast factor at 28: the pore is 28 ribosomes’ worth of protein in one gate.' },
        { label: 'The product', formula: '4.3 \\times 28 = 120.4', explanation: 'multiply the ribosome mass by the contrast factor and the ledger closes exactly — 120.4 MDa, which is what “about 120 MDa” means.' },
        { label: 'The rounding, priced', explanation: 'the “~” in ~120 MDa covers the honest spread between preparations and species; the factor of 28 is the integer that survives every spread, which is why the contrast is quoted in whole ribosomes.' },
        { label: 'The physical meaning', explanation: '28 ribosomes’ worth of protein is not decoration: the pore must build a gated cylinder spanning two membranes, a ~120 nm scaffold with a ~40 nm hole, and still dock, read and release cargo — machinery on that scale is the price of a selective gate.' },
      ],
      result: '$M_{\\text{NPC}} \\approx 28 \\times M_{\\text{80S}} = 28 \\times 4.3\\ \\text{MDa} = 120.4\\ \\text{MDa} \\approx 120\\ \\text{MDa}$ — the pore outweighs the ribosome by the pinned factor of 28.',
    },
    {
      kind: 'derivation',
      title: 'The subunit census: 30 types, 34 copies, 1,020 parts',
      statement: 'Recompute the part count of one nuclear pore complex from its type census and its copy census, and locate exactly where the “about” lives.',
      steps: [
        { label: 'The type census', formula: 'N_{\\text{types}} \\approx 30', explanation: 'a vertebrate pore uses about 30 distinct nucleoporins — different proteins, each encoded by its own gene; the count is “about” because preparation and species shift it between roughly 28 and 32.' },
        { label: 'The copy census', formula: 'N_{\\text{copies}} \\approx 34', explanation: 'the pore’s 8-fold rotational architecture means each nucleoporin recurs in a fixed copy set — about 34 rings of each type per pore.' },
        { label: 'The product', formula: '30 \\times 34 = 1020', explanation: 'the part count is the product of the two censuses: one thousand and twenty subunits build one gate.' },
        { label: 'The error bars, located', explanation: 'both inputs carry “~”: 28–32 types give 952–1088, and copy sets from 30 to 40 give 900–1,200 — every honest bracket stays in the thousands, so “~1,000 subunits” is the defensible rounding.' },
        { label: 'The design lesson', explanation: 'a pore is not 1,000 different parts but ~30 parts, well-drilled: 8-fold symmetry buys a huge structure from a short parts list, the same economy a brick wall buys from one brick.' },
      ],
      result: '$N_{\\text{subunits}} \\approx 30 \\times 34 = 1020 \\approx 1000$ — about a thousand copies of about thirty proteins, per pore.',
    },
    {
      kind: 'equation',
      latex: 'M_{\\text{NPC}} \\approx 28\\,M_{\\text{80S}} \\approx 120\\ \\text{MDa}, \\qquad N_{\\text{subunits}} \\approx 30 \\times 34 = 1020 \\approx 1000',
      note: 'the pore’s two census numbers — mass in megadaltons, parts in counted copies — pinned by the engine and quoted together',
    },
    {
      kind: 'para',
      text: 'Hold the two census numbers together and the pore’s character appears. It is big — 28 ribosomes, a thousand parts, a ~120 nm ring straddling two membranes — and yet its working heart, the **central transport channel**, is only about **40 nm** across. The rest of the colossus is docking and scaffolding: rings facing the cytoplasm and the nucleoplasm, radial columns anchoring the whole assembly into the fused membranes. The 40 nm figure is not a detail; it is the selectivity law’s gauge, and the next sections price it. First, though, fix the channel in memory beside the pore it lives inside: a hole of 40 nm in a scaffold of 120 nm — one third of the ring, wide enough to pass folded cargo, narrow enough to demand tickets.',
    },

    /* ================================================================ */
    /* 4. the ticket system                                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The Ticket System: NLS, Importins and the Ran Gradient' },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Note — the pore reads sequence, not size',
      text: 'The selectivity of the pore is a chemical read-out, not a turnstile that weighs cargo. The ticket is a **nuclear localization signal** — a short, basic patch of amino acids carried in the cargo’s own sequence — and the ticket-reader is a pair of soluble receptors, the importins, that shuttle between cytosol and nucleus. Size still matters at the channel (nothing bigger than the ~40 nm gauge passes), but between “fits the gauge” and “gets through” stands the whole ticket system: no signal, no passage — even a perfectly sized protein without an NLS stays locked in the cytosol.',
    },
    {
      kind: 'para',
      text: 'The classical ticket was read off a virus. The large-T antigen of simian virus 40 — the viral protein that must enter the host nucleus to run the infection — carries a short stretch, **PKKKRKV**: seven residues, of which four are lysines and one more is arginine. That basic patch IS the nuclear localization signal. Change a single lysine in it and the protein stops entering the nucleus; fuse the patch onto a cytosolic protein and the chimera sails in. The NLS works as a **patch**, not a strand: it is recognised in the middle of a folded protein, it is never cleaved off after delivery (unlike the ER signal peptides of lesson 4.5), and it stays on the protein for life — every nuclear protein carries its address permanently.',
    },
    {
      kind: 'para',
      text: 'The ticket is read by two receptors working as a pair. **Importin α** is the adaptor: its binding pocket grips the basic NLS patch. **Importin β** is the carrier: it binds importin α, then docks the whole cargo–receptor complex into the pore’s cytoplasmic filaments and chaperones it through the ~40 nm channel by handshake after handshake with the phenylalanine-glycine repeats of the nucleoporins lining the channel. Five stages, and every one is pinned in the figure below: dock, transit, release, recycle, reset.',
    },
    { kind: 'figure', caption: 'The import cycle ladder — five stages with labelled arrows: dock at the cytoplasmic face, transit through the ~40 nm channel, release by nuclear Ran-GTP, recycle back to the cytosol, reset by GTP hydrolysis. The return arrow closes the cycle; the cards pin the ticket, the gradient and the energy law.', svg: cell4Fig2({ aria: 'A five-stage ladder of the import cycle. Stage one, dock: cargo with its NLS meets importin alpha and importin beta at the pore cytoplasmic face. Stage two, transit: the complex crosses the forty nanometre channel. Stage three, release: nuclear Ran-G T P grabs importin beta and the cargo pops off. Stage four, recycle: Ran-G T P with importin beta rides back to the cytosol. Stage five, reset: G T P hydrolysis frees importin beta for the next cargo. A return arrow on the left closes the cycle, and three cards pin the ticket P K K K R K V, the gradient Ran-G T P inside and Ran-G D P outside, and the energy law that G T P hydrolysis resets the switch.' }) },
    {
      kind: 'para',
      text: 'What makes stage 3 a release and stage 5 a reset is **Ran**, a small GTP-binding protein that exists in two states with two addresses. Inside the nucleus, Ran carries **GTP**; outside, in the cytosol, it carries **GDP**. The gradient is maintained by geography, not by pumps: the nucleotide-swap enzyme that loads GTP onto Ran (RanGEF, called RCC1) is parked on the chromosomes themselves, so GTP-loading happens only inside; the enzyme that triggers hydrolysis back to GDP (RanGAP) sits in the cytosol, so hydrolysis happens only outside. Two enzymes, two compartments, one gradient — and the gradient does all the steering.',
    },
    {
      kind: 'para',
      text: 'Now the ratchet runs by itself. In the cytosol, importin β holds its cargo; in the nucleus, Ran-GTP pries importin β away from importin α — Ran-GTP binds importin β at the very site the adaptor uses, so the cargo is freed precisely where it belongs. The spent carrier (Ran-GTP·importin β) rides back to the cytosol, where RanGAP forces hydrolysis of GTP to GDP; Ran-GDP lets go of importin β, the carrier is free for the next ticket, and Ran-GDP waits to be reloaded inside. Import runs down the stages on one state of Ran and resets on the other. **Export mirrors import exactly**: a nuclear export signal is read by an exportin, and there Ran-GTP promotes cargo LOADING in the nucleus instead of release — the same gradient, run in reverse, ships RNA–protein complexes and used proteins out.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Historical note — Blobel’s law of addresses (Nobel 1999)',
      text: 'Günter Blobel won the 1999 Nobel Prize in Physiology or Medicine for the signal hypothesis: the idea that proteins carry their own delivery addresses in their sequences — short, specific stretches read by receptors that route each chain to its compartment. The nuclear localization signal is the nuclear chapter of that law: PKKKRKV is an address label, the importins are the postmen, and Ran is the sorting compass. Every compartment this chapter visits — ER, Golgi, lysosome — uses the same principle with different labels, which is why lesson 4.5 reads like a catalogue of Blobel’s law applied.',
    },

        /* ================================================================ */
    /* 5. selectivity's edge                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'Selectivity’s Edge: What Diffuses, What Needs a Ticket' },
    {
      kind: 'para',
      text: 'The channel’s 40 nm gauge sorts the traffic into three classes, and the honest description of the first two is startling: they need no ticket at all. Ions and small metabolites — potassium, nucleotides, amino acids — diffuse through the pore in both directions as if the wall were not there. Small proteins up to roughly **5 nm across** (proteins in the tens-of-kilodaltons range) also drift through unattended, slowly and without direction, because the pore’s channel is never sealed: its interior is a loose mesh of nucleoporin filaments that lets small solutes wander past. The gate spends nothing on them and refuses nothing that fits.',
    },
    {
      kind: 'para',
      text: 'The third class is where the architecture earns its keep. Anything larger than the passive window — a polymerase, a ribosomal subunit, a 22–25 nm gold particle coated in NLS peptide — crosses only in the ticket system, and it crosses FAST. Single-pore measurements of labelled cargo put the traffic through one pore at **hundreds of events per second**, in both directions at once: import and export lanes running simultaneously through the same 40 nm hole. The hedge is deliberate — “hundreds”, not “nine hundred” — because the measured rates spread across preparations and cargo classes; what survives every measurement is the order of magnitude, and it is huge. One pore services several exchanges of its own cargo pool every second, thousands of times a minute, all day.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution — three misconceptions the pore punishes',
      text: 'First, the pore does NOT dilate like a drawbridge: big cargo crosses folded and functional, escorted by importins — a 22–25 nm gold sphere passes the 40 nm channel without being melted down, so any exam answer that unfolds the cargo is wrong. Second, the pore itself spends NO ATP: directionality comes from Ran-GTP hydrolysis in the cytosol, and the translocation steps through the channel are energy-free handshakes with the FG-repeat mesh. Third, the NLS is NOT clipped off after delivery — it is a patch that rides the protein for life, unlike ER signal peptides, which are cut. “Hundreds of events per second” is likewise a hedge to be respected, not a precise figure to be inflated.',
    },
    { kind: 'figure', caption: 'The two-way traffic strip — one pore, an import lane and an export lane, cargo drawn to scale by class: ions and metabolites (dots), ~5 nm proteins (small rings), and 22–25 nm NLS-coated gold (the large ring, ticketed). The gauge card pins the two-way rate.', svg: cell4Fig3({ aria: 'A traffic diagram of one nuclear pore drawn as a vertical channel between cytoplasm on the left and nucleoplasm on the right. An orange arrow labelled import lane runs inward and a green arrow labelled export lane runs outward. Tiny amber dots represent ions and metabolites diffusing freely both ways, small teal rings represent five nanometre proteins that slip through unattended, and one large orange ring represents N L S coated gold of twenty two to twenty five nanometres that passes only with importins attached. A card at the bottom states that one pore moves traffic both ways at hundreds of events per second and that above the gauge nothing passes.' }) },
    {
      kind: 'table',
      caption: 'The traffic census by cargo class — sizes, modes, and the examples the exams quote.',
      head: ['Cargo class', 'Typical size', 'Crossing mode', 'Examples'],
      rows: [
        ['ions + metabolites', 'well under 1 nm', 'free diffusion, both ways, unticketed', 'K⁺, amino acids, nucleotides'],
        ['small proteins', 'up to ~5 nm', 'passive drift through the channel mesh', 'small cytosolic proteins'],
        ['large folded cargo', 'up to 22–25 nm', 'ticketed and fast: NLS + importins (in), NES + exportins (out)', 'polymerases, ribosomal subunits, NLS-gold'],
        ['beyond the gauge', 'over ~40 nm', 'cannot pass at all — assembled structures stay put', 'chromatin; assembled ribosomes in transit'],
      ],
    },
    {
      kind: 'para',
      text: 'Notice the economy of the design. The pore never inspects the small traffic it lets wander, and never lifts the huge traffic it must refuse; all of its active machinery — the docking filaments, the ticket readers, the Ran compass — is spent only on the middle class that matters: the folded, functional, twenty-plus-nanometre machines the cell actually needs to relocate. Selectivity, like every logistics system in this book, is priced: the pore pays for precision only where precision pays back.',
    },

    /* ================================================================ */
    /* 6. the lamina and the genome's shelf                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lamina and the Genome’s Shelf' },
    {
      kind: 'para',
      text: 'Turn from the pores to the wall itself. Lining the envelope’s INNER face — the side that faces the chromosomes, not the cytosol — is a felt of intermediate filaments unlike any other in the cell: the **nuclear lamina**. Its proteins are the **lamins**, and in a typical vertebrate cell there are three major species: **lamins A/C** (two splice-products of one gene) and **lamin B**. Like all intermediate filaments they are two coiled-coil ropes in one, but the lamins weave themselves into a square mesh a few tens of nanometres across, bolted to the inner membrane and to each other — the wall’s rebar, the steel inside the concrete.',
    },
    {
      kind: 'para',
      text: 'The lamina does two jobs, and both are structural. First, it stiffens: a nucleus pushed and pulled by the cytoskeleton holds its shape because the lamina resists, which is why cells whose lamins are broken or mutated deform their nuclei embarrassingly easily. Second, it shelves the genome: the lamina carries **attachment sites** where specific chromatin regions — large, late-replicating, transcriptionally quiet stretches — are moored for generations at a time. Chromosome territories lean against the lamina the way books lean against a bookend; the mesh is not just the wall’s skeleton but the genome’s shelf, and where a gene sits relative to that shelf is part of how it is regulated.',
    },
    { kind: 'figure', caption: 'The lamina and its fall: interphase — lamins A/C and B as the mesh under the inner membrane, chromatin loops moored at attachment sites; mitosis — phosphorylated lamins dissolve the mesh, the envelope fragments merge with the ER, and reassembly rebuilds the wall from ER membranes around the daughter chromatin.', svg: cell4Fig4({ aria: 'A two-panel figure. Left panel, interphase: an ellipse for the nucleus with pore rings studding its envelope, an amber dashed mesh just inside labelled nuclear lamina, lamins A C and B, and teal chromatin loops anchored to it at orange attachment sites. Right panel, mitosis: broken amber dashes for the dissolved mesh, small vesicles drifting to the E R, a spindle of green lines with red chromosome shapes, and a caption stating that dephosphorylation lets E R membranes wrap the daughter chromatin, pores re insert and the lamina re knits.' }) },
    {
      kind: 'para',
      text: 'And then, once per cell cycle, the wall comes down — deliberately. At the start of mitosis, cyclin-dependent kinase phosphorylates the lamins, and the mesh dissolves within minutes; the envelope follows, fragmenting into vesicles that merge back into the endoplasmic reticulum, the estate’s own estate. The chromosomes sprint free on the spindle. The beauty is in the reassembly: as the spindle pulls apart, the phosphorylation marks are stripped off, and the envelope REBUILDS FROM ER MEMBRANES — sheets of the network’s factory floor wrap the daughter chromatin, fuse, re-insert their pores, and the lamins dephosphorylate and re-knit beneath. The nuclear envelope is thus the endomembrane system’s most theatrical act: the ER builds a wall, gates it, and dismantles it on schedule, twice every cell division.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'nuclear pore complex', def: 'the ~120 MDa, ~1,000-subunit assembly filling each pore — an 8-fold symmetric scaffold with a ~40 nm central channel that gates all traffic between nucleoplasm and cytosol.' },
        { term: 'nucleoporin', def: 'one of the ~30 distinct protein species of the NPC, each present in ~34 copies; many line the channel with phenylalanine-glycine repeats that bind (and release) the transport receptors.' },
        { term: 'nuclear localization signal', def: 'the short basic patch — classically PKKKRKV, 7 residues with 4 lysines — that marks a protein for nuclear import; recognised folded, never cleaved.' },
        { term: 'importin', def: 'the soluble ticket-reader: importin α grips the NLS, importin β carries the complex through the pore and is released by nuclear Ran-GTP.' },
        { term: 'Ran-GTP gradient', def: 'the compass of nuclear transport — Ran-GTP concentrated inside the nucleus (RanGEF on chromatin), Ran-GDP outside (RanGAP in cytosol) — that ratchets import and drives export.' },
        { term: 'lamins A/C and B', def: 'the intermediate-filament proteins of the nuclear lamina; phosphorylated at mitosis to dissolve the mesh, dephosphorylated to re-knit it.' },
      ],
    },

    /* ================================================================ */
    /* 7. formulas to carry                                             */
    /* ================================================================ */
    {
      kind: 'formula',
      name: 'NPC mass contrast',
      latex: 'M_{\\text{NPC}} \\approx 28 \\times 4.3\\ \\text{MDa} \\approx 120\\ \\text{MDa}',
      note: 'the pore weighs like 28 ribosomes — quote the factor of 28, hedge the 120',
    },
    {
      kind: 'formula',
      name: 'Subunit census',
      latex: 'N_{\\text{subunits}} \\approx 30 \\times 34 = 1020 \\approx 1000',
      note: 'about 30 nucleoporin types × about 34 copies — the “~” lives on the inputs, not the product',
    },
    {
      kind: 'formula',
      name: 'Channel clearance',
      latex: 'c = \\frac{W_{\\text{channel}} - W_{\\text{cargo}}}{2} = \\frac{40 - 25}{2} = 7.5\\ \\text{nm}',
      note: 'half the slack on each side when a 25 nm cargo rides a 40 nm channel',
    },

        /* ================================================================ */
    /* 8. worked illustrations                                          */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Three computations carry this lesson’s numbers, and each is worked here column by column in the book’s house manner: the mass contrast that prices the pore in ribosomes, the subunit census that counts its parts honestly, and the channel arithmetic that prices the clearance around the biggest cargo it admits. Every column is recomputed by this lesson’s verify engine; your job is to be able to rebuild each one on paper without it.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the mass contrast: pricing one pore in ribosomes',
      steps: [
        'Sol. Four columns: the unit, the contrast factor, the product, and what the product means physically.',
        'Column 1 — the unit: the 80S eukaryotic ribosome, the translation machine of chapter 3, has a mass of $4.3\\ \\text{MDa}$ — the protein assembly whose weight every reader can already feel.',
        'Now column 2 — the factor: purified vertebrate pore complexes weigh about $120\\ \\text{MDa}$; dividing by the unit gives $120 \\div 4.3 \\approx 28$ — the contrast factor, an integer that survives every preparation spread.',
        'So column 3 — the product: $4.3 \\times 28 = 120.4\\ \\text{MDa}$, which rounds honestly to the quoted $\\approx 120\\ \\text{MDa}$ — the ledger closes at both ends.',
        'And column 4 — the meaning: one gate of the nuclear envelope outweighs the ribosome by 28-fold; a nucleus studded with a few thousand pores therefore carries more mass in its gates than in many of its chromosomes’ machines — the checkpoint is the expensive part of the wall.',
        'Hence the mass contrast: $M_{\\text{NPC}} \\approx 28 \\times M_{\\text{80S}} \\approx 120\\ \\text{MDa}$ — quote the factor of 28, hedge the 120.',
      ],
      answer: '4.3 MDa × 28 = 120.4 MDa ≈ ~120 MDa — one nuclear pore weighs like 28 ribosomes.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the subunit census and its honest error bars',
      steps: [
        'Sol. Four columns: the type census, the copy census, the product, and the location of the “about”.',
        'Column 1 — the types: a vertebrate NPC uses about 30 distinct nucleoporins — different gene products, counted from purified pores; preparation and species shift the count between roughly 28 and 32.',
        'Now column 2 — the copies: the pore’s 8-fold rotational symmetry means each type recurs in a fixed copy set, about 34 per pore.',
        'So column 3 — the product: $30 \\times 34 = 1020$ — one thousand and twenty subunits build one gate, exactly.',
        'And column 4 — the hedge, located: the “~” belongs on the INPUTS, not the product; 28–32 types give $28 \\times 34 = 952$ up to $32 \\times 34 = 1088$, and copy sets of 30–40 give 900–1,200 — every honest bracket stays in the thousands, so “~1,000 subunits” is the defensible rounding.',
        'Hence the census: $N_{\\text{subunits}} \\approx 30 \\times 34 = 1020 \\approx 1000$ — a thousand copies of about thirty proteins, and the error bars never threaten the rounding.',
      ],
      answer: '30 × 34 = 1020 ≈ ~1,000 subunits per NPC — with the “~” on the inputs (28–32 types × 30–40 copies bracket 900–1,200), never on the product.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the channel arithmetic: 40 nm, 25 nm, 7.5 nm of slack',
      steps: [
        'Sol. Four columns: the channel, the cargo, the subtraction, and the per-side clearance.',
        'Column 1 — the channel: the pore’s central transport channel is about $40\\ \\text{nm}$ across — the gauge every cargo class is measured against.',
        'Now column 2 — the biggest legal cargo: the NLS-coated gold experiment showed particles of $22\\text{–}25\\ \\text{nm}$ crossing the channel, ticketed by importins; take the 25 nm extreme.',
        'So column 3 — the subtraction: $40 - 25 = 15\\ \\text{nm}$ of total slack remain when the biggest ticketed cargo rides the channel.',
        'And column 4 — the clearance: that slack splits between the two sides, $15 \\div 2 = 7.5\\ \\text{nm}$ per side — with the 22 nm cargo it is $(40 - 22) \\div 2 = 9\\ \\text{nm}$; tight, but real, and only reachable with the ticket system attached.',
        'Hence the channel arithmetic: a 40 nm channel passing a 22–25 nm ticketed cargo leaves 7.5–9 nm of clearance per side — folded, functional cargo rides a narrow corridor, not a wide gate.',
      ],
      answer: '(40 − 25) ÷ 2 = 7.5 nm of clearance per side (9 nm for a 22 nm cargo) — the gauge’s slack, priced.',
    },

    /* ================================================================ */
    /* 9. exam corner                                                   */
    /* ================================================================ */
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where the boards hunt in this lesson',
      text: 'NEET (Unit III, Cell: Structure and Function, following NCERT Class 11 “Cell: The Unit of Life”): the nucleus section names the nuclear envelope as a double membrane with a perinuclear space and pores, and asks the classic one-markers — which membrane carries ribosomes (the outer), what the nuclear pore passes (RNA and proteins), what the nucleolus and chromatin sit inside (the nucleoplasm) — and “cell envelope” questions in the prokaryote section expect you to contrast the bacterial envelope with this eukaryotic wall. MCAT biological foundations asks nuclear transport as structure-function: expect the NLS/importin/Ran chain in passage form and the “signal not cleaved” trap. IB Biology (AHL 1.2/1.3) and A-Level both probe eukaryotic cell structure with the double membrane and pores as the definition of a eukaryote; a data question may hand you the 22–25 nm gold result and ask what it proves. IBO cell biology papers spend roughly a quarter of their theory marks on cell structure and function territory, and NPC selectivity — passive window, ticket, two-way traffic — is a stock mechanism question. This is an exam-style mapping of syllabus territory, not a quotation of any past paper.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards’ manner, not a reproduction of any past paper. Three marking habits worth stealing now. First, when a question says “double membrane”, write BOTH membranes with one distinguishing fact each — outer ribosome-studded and ER-continuous, inner lamina-lined — because the marks live in the distinctions, not the count. Second, when a question gives the census (30 types, 34 copies), multiply before you round: 1,020 is exact and “~1,000” is the honest quote; writing “about a thousand” with the product shown scores, writing “thousands” does not. Third, when a question asks WHY import is directional, answer with Ran’s two addresses (GTP-loaded on chromatin inside, hydrolysed by RanGAP outside) and not with the slogan “because of the gradient” — the gradient’s geography IS the answer.',
    },

    /* ================================================================ */
    /* 10. quiz                                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Envelope and Its Pores — five quick checks',
      items: [
        {
          q: 'Which statement about the nuclear envelope’s architecture is correct?',
          options: [
            'the perinuclear space between its two membranes is continuous with the lumen of the endoplasmic reticulum',
            'the inner membrane carries ribosomes on its nucleoplasmic face',
            'the two membranes are sealed sacs that never join, meeting only across the lamina',
            'the nuclear lamina lines the outer, cytoplasmic face of the envelope',
            'the envelope disappears during interphase and reforms only at mitosis',
          ],
          answer: 0,
          explain: 'The perinuclear space is the lumen of the ER continued inward — the outer membrane IS rough ER wrapped around the genome, so tracers injected into the ER lumen walk freely into the space around the chromosomes. Option B reverses the facts: ribosomes stud the OUTER face. Option C is false at the pores, where the two sheets fuse into one sac. Option D puts the lamina on the wrong side — it lines the inner face. Option E inverts the cell cycle: the envelope stands through interphase and breaks down only at mitosis.',
        },
        {
          q: 'A vertebrate NPC has a mass of ~120 MDa and an 80S ribosome 4.3 MDa; the pore uses ~30 distinct nucleoporins in ~34 copies each. The correct arithmetic is:',
          options: [
            'the pore is ~10 ribosomes heavy, and 30 × 34 = 920 subunits',
            'the pore is ~28 ribosomes heavy, and 30 × 34 = 1,200 subunits',
            'the pore is ~28 ribosomes heavy, and 30 × 34 = 1020 ≈ ~1,000 subunits',
            'the pore is ~56 ribosomes heavy, and ~30 × ~34 ≈ ~2,000 subunits',
            'the pore is ~28 ribosomes heavy, and the subunit count cannot be computed from types × copies',
          ],
          answer: 2,
          explain: 'Both halves must be computed and hedged honestly: 4.3 × 28 = 120.4 MDa fixes the mass contrast at 28 ribosomes, and the part count is the product of the two censuses, 30 × 34 = 1020, honestly rounded to ~1,000 because the “~” lives on the inputs. Option A gets both numbers wrong. Options B and D multiply wrongly (1,200 and 2,000 are not 30 × 34). Option E denies the modular arithmetic the 8-fold symmetry makes legal — types × copies is exactly how the census is built.',
        },
        {
          q: 'The SV40 large-T antigen’s nuclear localization signal PKKKRKV is best described as:',
          options: [
            'a 7-residue basic patch with 4 lysines, recognised folded, never cleaved — mutate one lysine and import fails',
            'a hydrophobic leader of 22 residues, cleaved off on arrival in the nucleus',
            'an acidic patch that binds importin β directly at the pore mouth',
            'a glycosylation tag added in the Golgi that doubles as a nuclear address',
            'an export signal that keeps viral proteins out of the nucleus until replication',
          ],
          answer: 0,
          explain: 'PKKKRKV is 7 residues — proline, four lysines, arginine, valine — and the classical genetics shows a single lysine-to-threonine change abolishes nuclear import: the patch is the ticket. It is recognised in the FOLDED protein and never removed, which is what “patch, not leader” means. Option B confuses it with ER signal peptides (hydrophobic, cleaved). Option C gets the reader wrong: importin α grips the basic patch; importin β carries the pair. Option D invents a Golgi address. Option E reverses the direction of travel.',
        },
        {
          q: 'Where are Ran-GTP and Ran-GDP concentrated, and what maintains that arrangement?',
          options: [
            'Ran-GTP outside and Ran-GDP inside, maintained by the pore’s import of GTP',
            'both nucleotide states are uniformly distributed; only the receptors differ',
            'Ran-GTP inside because the pore pumps GTP into the nucleoplasm',
            'Ran-GDP inside because chromatin hydrolyses the nucleotide pool',
            'Ran-GTP inside — the GTP-loading enzyme (RanGEF/RCC1) sits on the chromosomes — and Ran-GDP outside, where RanGAP triggers hydrolysis',
          ],
          answer: 4,
          explain: 'The gradient is maintained by geography, not by pumps: RCC1, the enzyme that swaps GDP for GTP on Ran, is parked on the chromosomes, so loading happens only inside the nucleus; RanGAP, which stimulates hydrolysis, sits in the cytosol, so the outside pool runs on GDP. Option A inverts the gradient. Option B erases the compartmentalisation that makes the whole ratchet work. Option C invents a pore pump — the pore spends no ATP and pumps no nucleotides. Option D reverses the enzymology: chromatin LOADS GTP, it does not hydrolyse it.',
        },
        {
          q: 'In the classical probe, gold particles coated with NLS peptide (22–25 nm across) entered the nucleus, while uncoated gold of the same size stayed in the cytosol. The correct reading is:',
          options: [
            'the pore dilates to any diameter a cargo demands',
            'gold is small enough to diffuse passively through the channel mesh',
            'cargo must unfold to about 5 nm before any crossing is possible',
            'the channel admits particles at least 22–25 nm wide, but crossing requires the ticket system — the NLS coating made the difference',
            'the experiment actually measured the width of the perinuclear space',
          ],
          answer: 3,
          explain: 'The experiment is a controlled pair: same size (22–25 nm), same material (gold), one variable — the NLS peptide. Coated particles crossed; uncoated ones were refused. So the channel’s gauge admits cargo at least 22–25 nm wide, and the ticket system is what converts “fits” into “passes” — clearance (40 − 25) ÷ 2 = 7.5 nm per side, folded cargo and all. Option A invents dilation the experiment never shows. Option B is contradicted by the uncoated control. Option C contradicts the whole point: the gold crosses folded. Option E confuses the pore with the space between the membranes.',
        },
      ],
    },

    /* ================================================================ */
    /* 11. exercises                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercise Set — Fifteen Exam-Style Questions, L1 to L6' },
    {
      kind: 'exercises',
      title: 'Exam-style drill: the envelope, its pores, and the arithmetic of the gate',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the nuclear envelope and the perinuclear space. State the space’s width range, which membrane carries ribosomes, and the compartment the space is continuous with.',
              solution: [
                'Sol. Two definitions, two pinned facts, one continuity.',
                'The envelope: the nuclear envelope is the double membrane enclosing the eukaryotic genome — an outer membrane, an inner membrane, fused at the nuclear pores into one sac.',
                'The space: the perinuclear space is the lumen between the two sheets, spanning 30–50 nm.',
                'Now the pinned facts: ribosomes stud the OUTER membrane (the inner face is lamina-lined), and the outer membrane is continuous with the endoplasmic reticulum.',
                'Hence: the perinuclear space (30–50 nm) is continuous with the ER lumen — the envelope is regional ER wrapped around the genome.',
              ],
              answer: 'The envelope is a two-membrane sac fused at the pores; the perinuclear space spans 30–50 nm, lies between the sheets, and is continuous with the ER lumen; ribosomes ride the outer membrane.',
            },
            {
              q: 'State the nuclear pore complex’s two census numbers (mass and part count) and name the two cargo classes that pass through its channel unticketed.',
              solution: [
                'Sol. Two census lines, then the passive window.',
                'The mass census: a vertebrate NPC weighs about $120\\ \\text{MDa}$ — the 80S ribosome’s $4.3\\ \\text{MDa}$ × 28.',
                'The part census: about 30 distinct nucleoporins in about 34 copies each — $30 \\times 34 = 1020 \\approx 1000$ subunits.',
                'Now the passive window: ions and small metabolites diffuse freely both ways, and small proteins up to roughly 5 nm drift through unattended.',
                'Hence: ~120 MDa of mass, ~1,000 subunits of parts — and the unticketed classes are the ions-plus-metabolites and the small (≈ 5 nm) proteins.',
              ],
              answer: 'Mass ~120 MDa (ribosome 4.3 MDa × 28); parts 30 × 34 = 1020 ≈ ~1,000 subunits; unticketed traffic = ions/metabolites and small proteins up to ~5 nm.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: '(a) Compute the mass of a vertebrate NPC from the contrast factor: the 80S ribosome is 4.3 MDa and the pore is 28 ribosomes’ worth. (b) Quote the result with its honest hedge. (c) Say what the factor of 28 means physically for the cell.',
              figures: [{ caption: 'The mass contrast, drawn as bars: the 4.3 MDa ribosome against the ~120 MDa pore — the ×28 factor that prices the gate.', svg: cell4S1({ aria: 'A bar diagram of the mass contrast: a short amber bar labelled eighty S ribosome four point three megadaltons, a long orange bar labelled nuclear pore complex one hundred twenty megadaltons, a red arrow marked times twenty eight, and a caption reading four point three times twenty eight equals one hundred twenty point four megadaltons, the mass contrast recomputed.' }) }],
              solution: [
                'Sol. One multiplication, one rounding, one physical reading.',
                'Now (a): $4.3\\ \\text{MDa} \\times 28 = 120.4\\ \\text{MDa}$ — the pore’s mass, computed from the contrast factor.',
                'So (b): quote it as “about 120 MDa” — the “~” covers the spread between preparations and species, while the integer 28 is the part that survives every spread.',
                'And (c): 28 ribosomes’ worth of protein in ONE gate means the checkpoint is the expensive part of the wall — a nucleus with thousands of pores spends more protein on its gates than on many of its enzymes.',
                'Hence: 120.4 MDa ≈ ~120 MDa; the pore is a 28-ribosome investment per unit of the wall.',
              ],
              answer: '(a) 4.3 × 28 = 120.4 MDa; (b) ~120 MDa, the hedge on the measurement, the 28 on the factor; (c) each gate costs 28 ribosomes’ worth of protein — selectivity is the wall’s expensive part.',
            },
            {
              q: '(a) Compute the subunit count of one NPC from its type census (~30 nucleoporins) and copy census (~34 copies each). (b) Give the exact product and its honest rounding. (c) Locate precisely where the “about” lives, with the bracket numbers.',
              figures: [{ caption: 'The subunit census, drawn as a grid: 30 types × 34 copies of dots — 1,020 parts, rounded honestly to ~1,000 because the “~” lives on the inputs.', svg: cell4S4({ aria: 'A grid of thirty columns and thirty four rows of tiny dots, one dot per nucleoporin copy, beside a counting card reading about thirty types times about thirty four copies equals one thousand twenty subunits, about one thousand, the honest hedge, with a note that the error bars bracket nine hundred fifty two to one thousand eighty eight.' }) }],
              solution: [
                'Sol. Two inputs, one product, one located hedge.',
                'Now (a): the part count is the product of the two censuses: $30 \\times 34 = 1020$ subunits per pore.',
                'So (b): the exact product is 1,020; the honest quote is “~1,000 subunits” — same thousands scale, no false precision.',
                'And (c): the “~” belongs on the INPUTS: 28–32 types give $28 \\times 34 = 952$ to $32 \\times 34 = 1088$, and copy sets of 30–40 give 900–1,200; every bracket stays in the thousands, so the rounding is defensible.',
                'Hence: 30 × 34 = 1020 exactly; “~1,000” is the defensible rounding, with the “~” on the census inputs, never on the product.',
              ],
              answer: '(a) N = 30 × 34; (b) 1020 exactly, quoted as ~1,000; (c) the “~” lives on the inputs — 28–32 types bracket 952–1088 and 30–40 copies bracket 900–1,200, all safely “thousands”.',
            },
            {
              q: 'Convert the NPC’s channel width through three scales: express ~40 nm in micrometres and in picometres, and state how many channel-widths span the ~120 nm scaffold.',
              solution: [
                'Sol. Two unit shifts and one ratio.',
                'Now the micrometre shift: $40\\ \\text{nm} = 40 \\div 1000 = 0.04\\ \\text{µm}$ — four hundredths of a micrometre.',
                'So the picometre shift: $40\\ \\text{nm} = 40 \\times 1000 = 40000\\ \\text{pm}$ — the same hole, three scales.',
                'And the ratio: $120 \\div 40 = 3$ — the scaffold spans three channel-widths; the pore is one third hole, two thirds scaffold.',
                'Hence: the channel is 0.04 µm = 40000 pm across, and exactly 3 channel-widths make the ~120 nm ring.',
              ],
              answer: '40 nm = 0.04 µm = 40000 pm; the ~120 nm scaffold is 3 channel-widths across — one third hole, two thirds machinery.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A ticketed cargo of 25 nm rides a ~40 nm channel. (a) Compute the total slack. (b) Compute the clearance per side. (c) Repeat for a 22 nm cargo, and say what the tightness implies about the state of the cargo crossing.',
              figures: [{ caption: 'The clearance ruler: a 25 nm cargo circle inside the 40 nm channel rails — (40 − 25) ÷ 2 = 7.5 nm of slack per side, priced honestly.', svg: cell4S2({ aria: 'A clearance ruler: two green channel rails forty nanometres apart, an orange cargo circle twenty five nanometres across centred between them, teal clearance arrows of seven point five nanometres on each side, and a caption computing forty minus twenty five divided by two equals seven point five nanometres per side.' }) }],
              solution: [
                'Sol. One subtraction, one division, one reading of the state of the cargo.',
                'Now (a): the total slack is $40 - 25 = 15\\ \\text{nm}$ — the channel’s surplus over the cargo.',
                'So (b): the surplus splits evenly, $15 \\div 2 = 7.5\\ \\text{nm}$ of clearance per side.',
                'And (c) for the 22 nm cargo: $40 - 22 = 18$, so $18 \\div 2 = 9\\ \\text{nm}$ per side — still tight; and the tightness implies the cargo crosses FOLDED: a 25 nm sphere of gold, escorted by importins, passes a 40 nm corridor without unfolding, because no drawbridge opens.',
                'Hence: 15 nm of slack, 7.5 nm per side (9 nm at 22 nm); the channel is a narrow corridor for folded, functional cargo — not a wide gate for disassembled parts.',
              ],
              answer: '(a) 40 − 25 = 15 nm of slack; (b) 7.5 nm per side; (c) (40 − 22) ÷ 2 = 9 nm per side — the cargo crosses folded and functional, escorted, through a corridor not a gate.',
            },
            {
              q: 'The SV40 large-T nuclear localization signal is PKKKRKV. (a) Count its residues and its lysines. (b) Distinguish an NLS from an ER signal peptide in two ways. (c) State the classical genetic result that proves the patch is the ticket.',
              solution: [
                'Sol. A count, a two-way contrast, and the mutation result.',
                'Now (a): PKKKRKV runs P–K–K–K–R–K–V: 7 residues, of which 4 are lysines (plus one arginine) — a strongly basic patch.',
                'So (b): an ER signal peptide is hydrophobic and CLEAVED from the protein during entry into the ER; the NLS is basic and NEVER cleaved — it rides the protein for life. Second contrast: the signal peptide acts as a STRAND read during synthesis; the NLS acts as a PATCH read on the folded protein.',
                'And (c): mutate a single lysine of PKKKRKV and the protein fails to enter the nucleus; fuse the intact patch onto a cytosolic protein and the chimera is imported — the patch is necessary and sufficient, which is the genetics of a ticket.',
                'Hence: 7 residues, 4 lysines; patch not leader (folded, never cut); one-lysine mutations abolish import — the patch IS the ticket.',
              ],
              answer: '(a) 7 residues, 4 lysines (+1 arginine); (b) the NLS is basic, recognised folded and never cleaved — unlike the hydrophobic, cleaved ER signal peptide; (c) one lysine mutated → import fails; the patch fused elsewhere → import follows.',
            },
            {
              q: '(a) Rank the three traffic classes of the pore by size and crossing mode. (b) Which classes cross unticketed, and why can the pore ignore them? (c) The two-way rate is quoted as “hundreds of events per second” — defend the hedge.',
              solution: [
                'Sol. A ranking, a passive window, and an honesty defence.',
                'Now (a): smallest to largest — ions and metabolites (well under 1 nm) diffuse freely both ways; small proteins (~5 nm) drift through unattended; large folded cargo (up to 22–25 nm) crosses only with tickets, fast and receptor-escorted.',
                'So (b): the first two classes cross unticketed because the channel is never sealed — its FG-repeat mesh lets small solutes wander past without inspection; there is nothing to check, so nothing is spent checking them.',
                'And (c): “hundreds” is defended because single-pore measurements spread across preparations and cargo classes — the order of magnitude (hundreds, not ones, not millions) is what survives every measurement; quoting 900 or 437 would be precision the data do not own.',
                'Hence: ions → small proteins → ticketed cargo; the passive window is unpoliced by design; the hedge “hundreds of events per second” is the honest quote.',
              ],
              answer: '(a) ions < ~5 nm proteins < 22–25 nm ticketed cargo; (b) the first two pass unticketed — the channel mesh simply lets them wander; (c) “hundreds” survives every preparation spread — the order of magnitude is load-bearing, the exact figure is not.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The Ran system: (a) state the two nucleotide states of Ran and where each concentrates; (b) name the two enzymes that maintain the gradient and their addresses; (c) explain why import releases its cargo precisely inside the nucleus; (d) explain why the pore itself spends no ATP.',
              figures: [{ caption: 'The Ran-gradient cycle: Ran-GTP loaded inside (RanGEF on chromatin), Ran-GDP outside (RanGAP), with import riding in on one state and export returning on the other.', svg: cell4S3({ aria: 'A two-compartment diagram: a teal cytosol box with small rings labelled Ran-G D P high, hydrolysis done, and an orange nucleus box with larger rings labelled Ran-G T P high, loaded and waiting, a green pore between them, an orange import arrow inward and a teal export arrow outward, with a caption that the gradient ratchets both lanes and the pore never spends A T P.' }) }],
              solution: [
                'Sol. Two states, two enzymes, one release law, one energy law.',
                'Now (a): Ran-GTP concentrates INSIDE the nucleus; Ran-GDP concentrates OUTSIDE in the cytosol — two states, two addresses.',
                'So (b): the gradient is maintained by geography — RanGEF (RCC1) sits on the chromosomes and loads GTP only inside; RanGAP sits in the cytosol and triggers hydrolysis only outside.',
                'And (c): import releases inside because nuclear Ran-GTP binds importin β at the very site importin α uses — the carrier’s grip is pried open exactly where the cargo belongs, so release is gradient-driven, not chance.',
                'Then (d): the pore spends no ATP because translocation through the channel is energy-free handshake with the FG-repeat mesh; directionality is bought by Ran-GTP hydrolysis in the cytosol, outside the pore entirely.',
                'Hence: GTP inside, GDP outside; RCC1 on chromatin, RanGAP in cytosol; Ran-GTP pries the carrier open at the destination; the pore steers without spending.',
              ],
              answer: '(a) Ran-GTP inside, Ran-GDP outside; (b) RanGEF/RCC1 on the chromatin loads GTP, RanGAP in the cytosol hydrolyses it; (c) nuclear Ran-GTP displaces importin α from importin β, freeing cargo at its address; (d) translocation is FG-mesh handshake — directionality costs GTP only, spent outside the pore.',
            },
            {
              q: 'Export through the same pore: (a) what is the export ticket and who reads it; (b) how does Ran-GTP’s role in export differ from its role in import; (c) name the cargos the export lane carries in bulk.',
              solution: [
                'Sol. The mirror law, stated stepwise.',
                'Now (a): the export ticket is a nuclear EXPORT signal — a hydrophobic-rich patch — and the reader is an exportin (CRM1 is the classic), a soluble receptor that ferries cargo outward.',
                'So (b): in import, Ran-GTP causes RELEASE of cargo from the carrier inside the nucleus; in export, Ran-GTP promotes LOADING of cargo onto the exportin inside the nucleus — the same loaded state, used with opposite effect, because the export complex is built to hold together in GTP and fall apart where hydrolysis runs (the cytosol).',
                'And (c): the export lane carries ribosomal subunits and RNA–protein complexes in bulk — messenger RNA, transfer RNA, ribosomal RNA all leave as RNP particles through the same two-way gates.',
                'Hence: export = NES + exportin, with Ran-GTP loading inside and hydrolysis releasing outside — the import cycle read backwards through the same gradient.',
              ],
              answer: '(a) a nuclear export signal, read by exportins (CRM1); (b) Ran-GTP LOADS export cargo inside (it RELEASES import cargo); hydrolysis in the cytosol ends the export complex; (c) ribosomal subunits and RNA–protein complexes in bulk.',
            },
            {
              q: 'The lamina’s life cycle: (a) name its protein families and give both of its structural jobs; (b) what event dissolves it at mitosis, and in what chemical language; (c) narrate the reassembly, naming the membranes the new envelope is built from.',
              solution: [
                'Sol. Two jobs, one switch, one rebuild — narrated in order.',
                'Now (a): the lamina is woven from lamins A/C (two splice-products of one gene) and lamin B; its jobs are mechanical stiffening of the nuclear surface and the anchoring (shelving) of chromatin at attachment sites.',
                'So (b): at mitosis the lamins are PHOSPHORYLATED by cyclin-dependent kinase — phosphorylation is the chemical switch; the mesh dissolves, the envelope fragments, and the chromosomes go free on the spindle.',
                'And (c): reassembly runs the switch backwards — the phosphate marks are stripped, ER membranes (the envelope IS regional ER) wrap the daughter chromatin, fuse into a closed sac, re-insert pores, and the lamins re-knit the mesh beneath.',
                'Hence: lamins A/C + B stiffen and shelve; phosphorylation drops the wall; dephosphorylation and ER membranes rebuild it — the envelope is the endomembrane system’s most scheduled act.',
              ],
              answer: '(a) lamins A/C and B; stiffens the nucleus and shelves chromatin at attachment sites; (b) mitotic phosphorylation (CDK-driven) dissolves the mesh; (c) dephosphorylation + ER membranes wrap the daughters, pores re-insert, the lamina re-knits.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Evaluate the NLS-gold experiment as an evidence chain: (a) restate the design and its single variable; (b) state the control and its result; (c) what two facts does the result pin about the channel; (d) why does the folded state of the cargo matter for the conclusion?',
              solution: [
                'Sol. Design, control, pinned facts, and the folded-state payoff.',
                'Now (a): the design is gold particles of a fixed diameter (22–25 nm) coated with NLS peptide, injected into the cytosol — the single variable is the ticket, since size and material are held constant.',
                'So (b): the control is identical gold WITHOUT the NLS coating — it stays in the cytosol; coating, not size, decides passage.',
                'And (c): the result pins two facts — the channel’s gauge admits cargo at least 22–25 nm across (so the ~40 nm channel’s clearance is real, 7.5 nm per side at the 25 nm extreme), and the ticket system is what converts “fits the gauge” into “passes”.',
                'Then (d): the cargo is a solid gold sphere — nothing unfolds — so passage of FOLDED, intact objects is demonstrated directly; the pore is a corridor for functional machines, not a shredder.',
                'Hence: one variable (NLS), one control (uncoated gold refused), two pinned facts (gauge 22–25 nm legal; ticket required), and a folded-cargo conclusion the unfolders cannot escape.',
              ],
              answer: '(a) fixed 22–25 nm gold, NLS coating as the only variable; (b) uncoated gold stays cytosolic; (c) the gauge admits 22–25 nm (7.5 nm clearance per side) AND the ticket system is required; (d) gold cannot unfold — folded, functional cargo crosses intact.',
            },
            {
              q: 'Cross-sectional packing: a 25 nm ticketed cargo rides the circular ~40 nm channel. (a) Compute the ratio of channel cross-section to cargo cross-section. (b) What fraction of the channel’s area does one such cargo occupy? (c) Using the two-way rate (hundreds of events per second), comment on what the clearance numbers imply about concurrent traffic.',
              solution: [
                'Sol. Two squarings and a concurrency reading.',
                'Now (a): cross-sections scale as diameter squared — the ratio is $(40 \\div 25)^2 = 1.6^2 = 2.56$: the channel’s hole is 2.56 times the cargo’s footprint.',
                'So (b): the cargo occupies $1 \\div 2.56 \\approx 0.39$ of the channel’s cross-section — about 39% of the hole blocked by ONE ticketed cargo.',
                'And (c): with hundreds of events per second and ~39% of the cross-section taken by one 25 nm cargo at a time, the traffic must run as short, high-frequency passages — small cargo slips the edges while ticketed machines queue in tight, rapid transits; the 7.5 nm per-side clearance is the margin that keeps BOTH lanes open.',
                'Hence: area ratio 2.56, cargo share ≈ 39% of the cross-section — the clearance arithmetic explains why the pore’s two-way rate is measured in hundreds, not thousands.',
              ],
              answer: '(a) (40 ÷ 25)² = 2.56; (b) 1/2.56 ≈ 0.39 — one 25 nm cargo blocks ~39% of the channel’s cross-section; (c) tight margins + hundreds of events per second = rapid, tight transits with small cargo passing the edges.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Write a critical appraisal of the census claim “one NPC carries ~1,000 subunits”: (a) give the exact product and both input brackets; (b) argue whether the rounding is defensible and what claim it actually load-bears; (c) state what observation would force the census to be rewritten, and what would merely move it within the brackets.',
              solution: [
                'Sol. Exact product, brackets, the load-bearing claim, and a falsifier — the appraisal the examiners quote.',
                'Now (a): the exact product is $30 \\times 34 = 1020$; the input brackets are 28–32 types (giving $28 \\times 34 = 952$ to $32 \\times 34 = 1088$) and 30–40 copies (giving $30 \\times 30 = 900$ to $30 \\times 40 = 1200$).',
                'So (b): the rounding is defensible because every honest bracket stays in the thousands — the claim the number actually load-bears is MODULARITY (a huge structure from ~30 protein species in fixed copy sets) and the thousands scale, not the last digit; 952, 1020 and 1200 all assert the same biology.',
                'And (c): the census would be REWRITTEN only by a structural discovery that breaks the modular arithmetic itself — say, a major nucleoporin class absent from the copy-set logic or an asymmetric component that breaks 8-fold symmetry for most types; a revised count of, say, 31 types or 36 copies merely MOVES the product inside the brackets and changes nothing it load-bears.',
                'Hence: quote 1,020 exact and ~1,000 honest; the claim’s spine is modularity at thousands scale, robust to every input wobble — falsify the architecture, not the arithmetic.',
              ],
              answer: '(a) 30 × 34 = 1020; brackets 952–1088 (28–32 types) and 900–1,200 (30–40 copies); (b) “~1,000” is defensible — it load-bears modularity and the thousands scale, not the digit; (c) only breaking the 8-fold copy-set architecture rewrites the census; ±a few types or copies just moves it inside the brackets.',
            },
            {
              q: 'Design and predict: a new ticketed cargo measures 30 nm across. (a) Compute its clearance per side in the 40 nm channel. (b) Predict — with reasons — whether it crosses, and what its ticket must be. (c) Design the experiment that would test the prediction, naming the control; (d) predict what a RanGEF-inhibited cell would do to ALL ticketed traffic, and why the passive classes survive.',
              solution: [
                'Sol. One clearance number, one prediction with reasons, one controlled design, one gradient-collapse forecast.',
                'Now (a): the clearance is $(40 - 30) \\div 2 = 5\\ \\text{nm}$ per side — half the slack of the 25 nm cargo, and the tightest legal fit this lesson has priced.',
                'So (b): the prediction is YES, it can cross — 30 nm is under the ~40 nm gauge (which demonstrably admits 22–25 nm), and nothing in the selectivity law scales with what the cargo IS, only with its gauge fit and its ticket; the ticket must be a genuine NLS recognised by importin α + importin β, and the cargo should ride like the gold: coated, escorted, folded.',
                'And (c): the test — synthesize 30 nm particles (or a 30 nm protein complex), inject them cytosolically with NLS coating, and image nuclear entry over minutes; the CONTROL is identical particles without NLS and NLS-coated 45 nm particles (over the gauge), which must both stay out — size refusal and ticket requirement separated in one design.',
                'Then (d): inhibit RanGEF and Ran never loads GTP inside — import release fails, export loading fails, and EVERY ticketed class stalls (importins never recycle, cargo never dismounts); the passive classes survive untouched because they never read tickets at all — the gradient collapse is a checkpoint collapse, not a wall collapse.',
                'Hence: 5 nm per side; crossing predicted on gauge and ticket grounds; test it against uncoated and oversized controls; and RanGEF inhibition freezes the ticket system while the diffusers diffuse on.',
              ],
              answer: '(a) (40 − 30) ÷ 2 = 5 nm per side; (b) crosses — under the gauge, ticketed by NLS + importins, folded; (c) NLS-coated 30 nm particles in, with uncoated and 45 nm controls refused; (d) RanGEF inhibition stalls ALL ticketed traffic (no GTP loading, no release, no recycling) while ions and ~5 nm proteins keep diffusing.',
            },
          ],
        },
      ],
    },
  ],
}

