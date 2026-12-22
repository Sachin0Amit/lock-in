import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 4 "The Endomembrane System" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 43, 2026-12-22 — the ALL-SUBJECTS
 * rotation slot 2: biology; the whole chapter as a FIVE-seat swarm, one
 * lesson per seat, on the ch.1/ch.2/ch.3 shape — and THE FIRST-TRY
 * FIVE-SEAT SWARM: all five seats landed whole on first reports).
 *
 * The five seats: 4.1 'The Envelope and Its Pores' (cell401 — 99/99;
 * 8,987 words, 4 + 4 figures; the ~120 MDa NPC against the 4.3 MDa
 * ribosome (x28), ~30 nucleoporins x ~34 copies ~= ~1,000 subunits, the
 * ~40 nm central channel with the 22-25 nm NLS-gold import inside it,
 * the SV40 PKKKRKV NLS (7 residues, 4 lysines), the Ran-GTP gradient,
 * the lamina and the mitotic disassembly/reassembly); 4.2 'The Two
 * Faces of the ER' (cell402 — 91/91; 8,675 words, 4 + 3; the ER's
 * >50%-of-total-membrane register, the smooth face's three trades —
 * lipid manufacture with the flippase leaflet bookkeeping, the hepatic
 * P450 detox line at 57 functional human CYP genes, and the muscle's
 * sarcoplasmic reticulum with the 0.1 uM cytosol vs ~100 uM lumen
 * 1,000-fold Ca2+ ladder and SERCA); 4.3 'The Golgi's Sorting Craft'
 * (cell403 — 94/94; 9,903 words, 4 + 5; the 4-8 cisternae stack, the
 * en-bloc N-linked precursor Glc3Man9GlcNAc2 = 3+9+2 = 14 sugars on the
 * N-X-S/T sequon, the sequential station walk, the mannose-6-phosphate
 * tag with I-cell disease (mucolipidosis II) as the missing
 * GlcNAc-phosphotransferase branch, O-linked as the Golgi-only class);
 * 4.4 'Lysosomes and Vacuoles' (cell404 — 91/91; 9,602 words, 4 + 3;
 * the pH ladder 4.5-5.0 < ~5.5 < 7.2, the >50 hydrolase census, de
 * Duve's 1949 latency observation -> the 1955 naming -> the 1974 Nobel
 * 25 years on, Tay-Sachs as HEXA/GM2 with the ~1/30 Ashkenazi carrier
 * frequency, and the plant vacuole's 90% volume with its turgor
 * register); 4.5 'Membrane Assembly and Protein Targeting' (cell405 —
 * 86/86; 8,341 words, 4 + 3; the signal hypothesis — 15-30 residue
 * signal peptides, the SRP as one 7SL RNA + six proteins, the Sec61
 * translocon, Blobel's 1999 Nobel — the insulin arithmetic 110 -> 86
 * (the 24-aa signal) -> 51 = A(21)+B(30) with the C-peptide's 35, the
 * three coat families COPII/COPI/clathrin in their three directions,
 * the KDEL/KKXX retrieval tags, and the SNARE zipper).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch04-wip/pin_check_cell401.py
 * (ALL GREEN, pre-prose and re-run post-staging) pins every number the
 * chapter prints; the five quiz keys [0,2,0,4,3] / [0,2,4,2,1] /
 * [0,3,1,3,2] / [0,3,2,0,4] / [0,4,2,1,0] are pairwise distinct
 * (Hamming >= 3), distinct from ch.1's, ch.2's and ch.3's twelve (17
 * whole-book keys), and library-fresh against the live census. Engine
 * law held: all five engines green before assembly. The assembler keeps
 * each seat's prefixed helpers (cell4A..cell4E); the shipped lesson
 * objects are byte-pass-through from the parts.
 */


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
const r4A = (v: number): number => Math.round(v * 10) / 10

const cell4ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c41.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4A(x)}" y="${r4A(y)}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c41.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4A(x1)}" y1="${r4A(y1)}" x2="${r4A(x2)}" y2="${r4A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4ADot = (x: number, y: number, color = c41.ink, r = 3.4): string =>
  `<circle cx="${r4A(x)}" cy="${r4A(y)}" r="${r}" fill="${color}"/>`

const cell4ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r4A(x)}" cy="${r4A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r4A(cx)}" cy="${r4A(cy)}" rx="${r4A(rx)}" ry="${r4A(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4ABlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4A(x)}" y="${r4A(y)}" width="${r4A(w)}" height="${r4A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4APath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r4A(x1)} ${r4A(y1)} L ${r4A(x)} ${r4A(y)} L ${r4A(x2)} ${r4A(y2)} Z" fill="${color}"/>`
}

const cell4AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c41.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4ALine(x1, y1, x2, y2, color, w, dash) + cell4AHead(x2, y2, a, color, 8.5)
}

const cell4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c41.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the NPC cross-section, drawn to scale */
const cell4AFig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4ATxt(W / 2, 28, 'the nuclear pore complex, drawn to scale: a ~120 nm scaffold bridging two fused membranes', 13, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(W / 2, 50, 'the ~40 nm central channel; the 30–50 nm perinuclear space between the membranes is continuous with the ER lumen', 11.5, c41.tealInk, 'middle'))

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
  parts.push(cell4ATxt(120, 100, 'CYTOPLASM — the import side', 12.5, c41.tealInk, 'start', '700'))
  parts.push(cell4ATxt(120, 372, 'NUCLEOPLASM — the export side', 12.5, c41.tealInk, 'start', '700'))

  /* the two membranes, interrupted at the pore */
  const membrane = (y1: number, y2: number) => {
    for (const [xa, xb] of [[70, scaL], [scaR, 910]] as const) {
      parts.push(cell4ABlock(xa, y1, xb - xa, y2 - y1, c41.panel2, c41.teal, 1.6))
    }
    parts.push(cell4ALine(70, y1, scaL, y1, c41.teal, 2.2))
    parts.push(cell4ALine(scaR, y1, 910, y1, c41.teal, 2.2))
    parts.push(cell4ALine(70, y2, scaL, y2, c41.teal, 2.2))
    parts.push(cell4ALine(scaR, y2, 910, y2, c41.teal, 2.2))
  }
  membrane(outY, outY2)
  membrane(inY, inY2)
  parts.push(cell4ATxt(150, 128, 'outer membrane', 10.5, c41.tealInk, 'middle', '700'))
  parts.push(cell4ATxt(150, 322, 'inner membrane', 10.5, c41.tealInk, 'middle', '700'))

  /* the perinuclear space shading between the membranes */
  parts.push(cell4ABlock(scaL, outY2, scaR - scaL, inY - outY2, c41.panel, c41.sep, 1.4))
  parts.push(cell4ALine(scaL, outY2, scaL, inY, c41.teal, 1.6, '4 4'))
  parts.push(cell4ALine(scaR, outY2, scaR, inY, c41.teal, 1.6, '4 4'))

  /* the scaffold columns: two rings joined by radial spokes */
  parts.push(cell4ARect(scaL, outY - 12, chL - scaL, inY2 - outY + 24, c41.panel, c41.green, 2.6))
  parts.push(cell4ARect(chR, outY - 12, scaR - chR, inY2 - outY + 24, c41.panel, c41.green, 2.6))
  /* cytoplasmic and nuclear rings */
  parts.push(cell4ARect(scaL, outY - 14, scaR - scaL, 16, c41.panel, c41.green, 2.6))
  parts.push(cell4ARect(scaL, inY2 - 2, scaR - scaL, 16, c41.panel, c41.green, 2.6))
  parts.push(cell4ATxt(490, outY - 20, 'cytoplasmic ring', 10.5, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(490, inY2 + 28, 'nuclear ring', 10.5, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(402, 220, 'scaffold', 11, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(402, 236, 'columns', 11, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(578, 220, 'scaffold', 11, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(578, 236, 'columns', 11, c41.green, 'middle', '700'))

  /* the central channel with a ticketed cargo in transit */
  parts.push(cell4ALine(chL, outY2, chL, inY, c41.orange, 2.2, '5 4'))
  parts.push(cell4ALine(chR, outY2, chR, inY, c41.orange, 2.2, '5 4'))
  parts.push(cell4ARing(490, 218, 26, c41.panel2, c41.orange, 2.4))
  parts.push(cell4ADot(482, 214, c41.amber, 3))
  parts.push(cell4ADot(498, 214, c41.amber, 3))
  parts.push(cell4ADot(490, 226, c41.amber, 3))
  parts.push(cell4ATxt(490, 258, 'importin–cargo', 10, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(490, 272, 'in transit', 10, c41.orange, 'middle'))

  /* the 40 nm channel bracket */
  parts.push(cell4AArrow(chL, 180, chR, 180, c41.orange, 2.2))
  parts.push(cell4AArrow(chR, 180, chL, 180, c41.orange, 2.2))
  parts.push(cell4ATxt(490, 166, 'central channel ≈ 40 nm', 11.5, c41.orange, 'middle', '700'))

  /* the 120 nm scaffold bracket on top */
  parts.push(cell4AArrow(scaL, 66, scaR, 66, c41.green, 2))
  parts.push(cell4AArrow(scaR, 66, scaL, 66, c41.green, 2))
  parts.push(cell4ATxt(490, 86, 'scaffold ≈ 120 nm across — the pore dwarfs the ribosome it stands beside', 11, c41.green, 'middle', '700'))

  /* the perinuclear-space bracket on the left */
  parts.push(cell4ALine(330, outY2, 330, inY, c41.tealInk, 2.2))
  parts.push(cell4ALine(324, outY2, 336, outY2, c41.tealInk, 2.2))
  parts.push(cell4ALine(324, inY, 336, inY, c41.tealInk, 2.2))
  parts.push(cell4ATxt(318, 214, 'perinuclear space', 10.5, c41.tealInk, 'end', '700'))
  parts.push(cell4ATxt(318, 230, '30–50 nm', 11, c41.tealInk, 'end', '700'))

  /* the ER-continuity note on the right */
  parts.push(cell4APath('M 622 218 Q 700 218 760 218', c41.teal, 2, '5 5'))
  parts.push(cell4AArrow(760, 218, 784, 218, c41.teal, 2))
  parts.push(cell4ARect(788, 190, 176, 58, c41.panel, c41.teal, 2))
  parts.push(cell4ATxt(876, 212, 'this space IS the ER lumen —', 10.5, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(876, 228, 'the envelope is regional ER,', 10, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(876, 242, 'ribosomes studding the outer face', 10, c41.tealInk, 'middle'))

  /* the census card */
  parts.push(cell4ARect(70, 396, 840, 56, c41.panel, c41.amber, 2))
  parts.push(cell4ATxt(490, 418, 'THE CENSUS: mass ~120 MDa = the 80S ribosome (4.3 MDa) × 28 — a gate 28 ribosomes heavy', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(490, 440, '~30 distinct nucleoporins × ~34 copies ≈ ~1,000 subunits; a two-way gate running hundreds of events per second', 11, c41.tealInk, 'middle'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* F2 — the import cycle ladder, five stages */
const cell4AFig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 560
  parts.push(cell4ATxt(W / 2, 28, 'the import cycle: five stages a ticketed cargo rides through one pore, and the gradient that ratchets them', 13, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(W / 2, 50, 'import runs down the stages; Ran-GTP and GTP hydrolysis make every arrow one-way', 11.5, c41.tealInk, 'middle'))

  const bx = 100
  const bw = 520
  const bh = 72
  const gap = 18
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
    parts.push(cell4ARect(bx, y, bw, bh, c41.paper, stages[i][2], 2.6))
    parts.push(cell4ATxt(bx + 20, y + 27, stages[i][0], 12.5, stages[i][2], 'start', '700'))
    parts.push(cell4ATxt(bx + 20, y + 50, stages[i][1], 11, c41.ink, 'start'))
    if (i < stages.length - 1) {
      parts.push(cell4AArrow(bx + bw / 2, y + bh + 2, bx + bw / 2, y + bh + gap - 2, stages[i][2], 2.6))
    }
  }
  /* arrow labels */
  const labels = ['the ticket reads', 'Ran-GTP waits inside', 'the return trip', 'GTP → GDP']
  for (let i = 0; i < labels.length; i++) {
    const y = topY + i * (bh + gap) + bh + gap / 2 + 4
    parts.push(cell4ATxt(bx + bw / 2 + 14, y, labels[i], 10, c41.tealInk, 'start'))
  }
  /* the cycle-closing return arrow on the left */
  parts.push(cell4APath(`M ${bx - 26} ${centers[4]} L ${bx - 44} ${centers[4]} L ${bx - 44} ${centers[0]} L ${bx - 26} ${centers[0]}`, c41.green, 2.2, '6 4'))
  parts.push(cell4AArrow(bx - 26, centers[0], bx - 18, centers[0], c41.green, 2.2))
  parts.push(cell4ATxt(bx - 52, (centers[0] + centers[4]) / 2, 'importin β free again — the cycle closes', 10.5, c41.green, 'end', '700'))

  /* the annotation cards on the right */
  parts.push(cell4ARect(650, 78, 300, 116, c41.panel, c41.amber, 2))
  parts.push(cell4ATxt(800, 104, 'THE TICKET', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(800, 126, 'NLS = PKKKRKV', 12.5, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(800, 146, '7 residues, 4 lysines — the SV40', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(800, 162, 'large-T antigen’s nuclear address', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(800, 178, 'a patch, not a cleaved leader', 10, c41.tealInk, 'middle'))

  parts.push(cell4ARect(650, 210, 300, 116, c41.panel2, c41.orange, 2))
  parts.push(cell4ATxt(800, 236, 'THE GRADIENT', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(800, 258, 'Ran-GTP high INSIDE', 12, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(800, 276, 'Ran-GDP high OUTSIDE', 12, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(800, 298, 'the GTP/GDP switch on Ran', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(800, 314, 'points every arrow the right way', 10.5, c41.tealInk, 'middle'))

  parts.push(cell4ARect(650, 342, 300, 116, c41.panel, c41.teal, 2))
  parts.push(cell4ATxt(800, 368, 'THE ENERGY', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(800, 390, 'not a ramp — a ratchet', 12, c41.teal, 'middle', '700'))
  parts.push(cell4ATxt(800, 412, 'GTP hydrolysis in the cytosol', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(800, 428, 'resets the switch, run after run;', 10.5, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(800, 444, 'export mirrors import, ticketed too', 10.5, c41.tealInk, 'middle'))

  /* the summary card */
  parts.push(cell4ARect(100, 490, 850, 52, c41.panel, c41.green, 2))
  parts.push(cell4ATxt(525, 512, 'FIVE STAGES, ONE LAW: cargo in on a ticket, carrier out on Ran-GTP, the switch reset by hydrolysis', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(525, 532, 'the pore itself spends nothing — the gradient does the steering', 11, c41.tealInk, 'middle'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* F3 — the two-way traffic strip */
const cell4AFig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4ATxt(W / 2, 28, 'one pore, two lanes: the traffic census by cargo class — ions, ~5 nm proteins, and 22–25 nm ticketed gold', 13, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(W / 2, 50, 'smallness crosses unattended; bigness buys a ticket; nothing above the channel’s gauge passes at all', 11.5, c41.tealInk, 'middle'))

  /* membranes with a pore mouth at center */
  const poreL = 430
  const poreR = 550
  for (const y of [128, 168, 268, 308]) {
    parts.push(cell4ALine(70, y, poreL, y, c41.teal, 2.2))
    parts.push(cell4ALine(poreR, y, 910, y, c41.teal, 2.2))
  }
  parts.push(cell4ARect(400, 114, 180, 44, c41.paper, c41.green, 2.4))
  parts.push(cell4ARect(400, 272, 180, 44, c41.paper, c41.green, 2.4))
  parts.push(cell4ATxt(490, 108, 'cytoplasmic ring', 10, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(490, 332, 'nuclear ring', 10, c41.green, 'middle', '700'))
  parts.push(cell4ALine(455, 158, 455, 288, c41.orange, 2, '5 4'))
  parts.push(cell4ALine(525, 158, 525, 288, c41.orange, 2, '5 4'))
  parts.push(cell4ATxt(490, 228, 'the ~40 nm', 10, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(490, 242, 'channel', 10, c41.orange, 'middle'))

  /* region labels */
  parts.push(cell4ATxt(120, 100, 'CYTOPLASM', 12.5, c41.tealInk, 'start', '700'))
  parts.push(cell4ATxt(860, 100, 'NUCLEOPLASM', 12.5, c41.tealInk, 'end', '700'))

  /* the import lane and export lane */
  parts.push(cell4AArrow(180, 223, 400, 223, c41.orange, 2.6))
  parts.push(cell4ATxt(290, 210, 'IMPORT LANE', 11.5, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(290, 240, 'in — ticketed', 10, c41.tealInk, 'middle'))
  parts.push(cell4AArrow(560, 223, 780, 223, c41.green, 2.6))
  parts.push(cell4ATxt(670, 210, 'EXPORT LANE', 11.5, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(670, 240, 'out — ticketed too', 10, c41.tealInk, 'middle'))

  /* cargo class 1: ions and small metabolites — tiny dots both ways */
  const ions = [[380, 190], [402, 206], [372, 240], [396, 258], [470, 186], [500, 254], [478, 262], [586, 196], [610, 236], [566, 258], [588, 268]]
  for (const [x, y] of ions) parts.push(cell4ADot(x, y, c41.amber, 2.6))
  parts.push(cell4ATxt(330, 178, 'ions + metabolites —', 10.5, c41.amber, 'end', '700'))
  parts.push(cell4ATxt(330, 194, 'diffuse freely, both ways', 10, c41.tealInk, 'end'))

  /* cargo class 2: ~5 nm proteins — mid rings drifting through */
  const mids = [[416, 232], [452, 210], [508, 216], [472, 244], [546, 232], [580, 214]]
  for (const [x, y] of mids) parts.push(cell4ARing(x, y, 6.5, c41.panel, c41.teal, 1.8))
  parts.push(cell4ATxt(330, 286, 'small proteins ≈ 5 nm —', 10.5, c41.teal, 'end', '700'))
  parts.push(cell4ATxt(330, 302, 'still slip through unattended', 10, c41.tealInk, 'end'))

  /* cargo class 3: the 22–25 nm NLS-gold — big, ticketed */
  parts.push(cell4ARing(490, 175, 15, c41.panel2, c41.orange, 2.6))
  parts.push(cell4ADot(490, 175, c41.amber, 3))
  parts.push(cell4ATxt(652, 168, 'NLS-coated gold, 22–25 nm —', 11, c41.orange, 'start', '700'))
  parts.push(cell4ATxt(652, 184, 'the classic probe: fits the channel,', 10, c41.tealInk, 'start'))
  parts.push(cell4ATxt(652, 200, 'passes ONLY with importins attached', 10, c41.tealInk, 'start'))

  /* the never-passes verdict card */
  parts.push(cell4ARect(70, 356, 840, 56, c41.panel, c41.red, 2))
  parts.push(cell4ATxt(490, 378, 'THE GAUGE: one pore moves traffic BOTH ways — hundreds of events per second, import and export at once', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(490, 400, 'above the gauge nothing passes: big cargo crosses only inside the ticket system, folded and functional', 11, c41.tealInk, 'middle'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* F4 — the lamina in interphase, its mitotic fall and re-knitting */
const cell4AFig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4ATxt(W / 2, 28, 'the lamina and the genome’s shelf: interphase anchoring, the phosphorylated fall at mitosis, the ER-built reassembly', 13, c41.ink, 'middle', '700'))

  /* ---- left panel: interphase ---- */
  parts.push(cell4AEllipse(265, 230, 185, 132, c41.paper, c41.teal, 2.6))
  parts.push(cell4AEllipse(265, 230, 168, 116, c41.panel, c41.teal, 2))
  parts.push(cell4ATxt(265, 66, 'INTERPHASE — the genome’s shelf', 12, c41.ink, 'middle', '700'))
  /* pores studding the envelope */
  for (const [x, y] of [[118, 214], [130, 176], [156, 148], [196, 122], [265, 96], [334, 122], [374, 148], [400, 176], [412, 214], [400, 288], [374, 314], [334, 340], [265, 364], [196, 340], [156, 314], [118, 250]]) {
    parts.push(cell4ARing(x, y, 6, c41.panel2, c41.green, 1.8))
    parts.push(cell4ADot(x, y, c41.amber, 1.8))
  }
  parts.push(cell4ATxt(470, 118, 'pores', 10.5, c41.green, 'end', '700'))
  /* the lamina mesh: a dashed lattice just inside the inner membrane */
  parts.push(cell4APath('M 120 240 Q 170 214 226 206 M 226 206 Q 292 198 352 210 M 352 210 Q 402 220 436 244', c41.amber, 2.2, '6 4'))
  parts.push(cell4APath('M 132 274 Q 190 254 258 250 M 258 250 Q 330 252 408 272', c41.amber, 2.2, '6 4'))
  parts.push(cell4APath('M 168 306 Q 236 290 302 290 M 302 290 Q 356 292 396 302', c41.amber, 2.2, '6 4'))
  parts.push(cell4ATxt(265, 232, 'nuclear lamina — lamins A/C and B,', 11, c41.amber, 'middle', '700'))
  parts.push(cell4ATxt(265, 248, 'the intermediate-filament mesh', 10.5, c41.tealInk, 'middle'))
  /* chromatin loops anchored to the lamina */
  parts.push(cell4APath('M 190 254 Q 214 300 190 320 Q 176 300 190 254', c41.teal, 2))
  parts.push(cell4APath('M 300 258 Q 322 296 302 318 Q 292 288 300 258', c41.teal, 2))
  parts.push(cell4ADot(190, 254, c41.orange, 3.2))
  parts.push(cell4ADot(300, 258, c41.orange, 3.2))
  parts.push(cell4ATxt(265, 342, 'chromatin loops moored at lamina attachment sites', 10.5, c41.tealInk, 'middle', '700'))
  parts.push(cell4ATxt(265, 358, 'the mesh stiffens the inner face and shelves the genome', 10.5, c41.tealInk, 'middle'))

  /* the mitosis arrow */
  parts.push(cell4AArrow(470, 230, 510, 230, c41.red, 2.6))
  parts.push(cell4ATxt(490, 214, 'mitosis', 11, c41.red, 'middle', '700'))

  /* ---- right panel: mitosis + reassembly ---- */
  parts.push(cell4ATxt(735, 66, 'MITOSIS — the wall comes down, then rebuilds', 12, c41.ink, 'middle', '700'))
  /* the fallen mesh: broken dashes */
  for (const [x1, y1, x2, y2] of [[560, 160, 606, 150], [622, 146, 668, 142], [690, 148, 736, 158], [760, 170, 800, 186], [570, 196, 612, 194], [640, 190, 682, 192], [712, 198, 754, 208]] as const) {
    parts.push(cell4ALine(x1, y1, x2, y2, c41.amber, 2, '4 4'))
  }
  parts.push(cell4ATxt(735, 128, 'phosphorylated lamins dissolve the mesh', 10.5, c41.amber, 'middle', '700'))
  /* envelope vesicles drifting to the ER */
  for (const [x, y, r] of [[560, 236, 12], [606, 252, 10], [836, 240, 12], [872, 258, 9], [700, 232, 9], [760, 244, 11]] as const) {
    parts.push(cell4ARing(x, y, r, c41.panel2, c41.teal, 1.8))
  }
  parts.push(cell4ATxt(735, 288, 'the envelope fragments into vesicles that merge with the ER', 10.5, c41.tealInk, 'middle'))
  /* spindle + chromosomes */
  parts.push(cell4ALine(560, 380, 700, 330, c41.green, 2))
  parts.push(cell4ALine(560, 380, 660, 396, c41.green, 2))
  parts.push(cell4ALine(910, 380, 770, 330, c41.green, 2))
  parts.push(cell4ALine(910, 380, 810, 396, c41.green, 2))
  parts.push(cell4ARing(560, 380, 8, c41.panel, c41.green, 2))
  parts.push(cell4ARing(910, 380, 8, c41.panel, c41.green, 2))
  parts.push(cell4APath('M 700 330 L 692 314 M 700 330 L 708 314 M 692 314 L 700 306 M 708 314 L 700 306', c41.red, 2.2))
  parts.push(cell4APath('M 770 330 L 762 314 M 770 330 L 778 314 M 762 314 L 770 306 M 778 314 L 770 306', c41.red, 2.2))
  parts.push(cell4ATxt(735, 416, 'REASSEMBLY: dephosphorylate — ER membranes wrap the daughters,', 11, c41.green, 'middle', '700'))
  parts.push(cell4ATxt(735, 432, 'pores re-insert, the lamina re-knits', 10.5, c41.tealInk, 'middle'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside exercise figures arrays)            */
/* ================================================================== */

/* S-fig — the mass-contrast bars */
const cell4AS1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4ATxt(380, 28, 'the mass contrast, drawn as bars: one pore weighs like 28 ribosomes', 12.5, c41.ink, 'middle', '700'))
  /* bar 1 — the ribosome, 4.3 MDa: width 30 px */
  parts.push(cell4ABlock(60, 62, 30, 40, c41.panel, c41.amber, 2))
  parts.push(cell4ATxt(104, 78, '80S ribosome', 12, c41.ink, 'start', '700'))
  parts.push(cell4ATxt(104, 96, '~4.3 MDa', 12, c41.amber, 'start', '700'))
  /* bar 2 — the NPC, ~120 MDa: width 600 px = 30 × 20 */
  parts.push(cell4ABlock(60, 140, 600, 40, c41.panel2, c41.orange, 2))
  parts.push(cell4ATxt(72, 162, 'nuclear pore complex — ~120 MDa', 12.5, c41.ink, 'start', '700'))
  parts.push(cell4ATxt(72, 178, 'the largest gate in the cell', 10, c41.tealInk, 'start'))
  /* the ×28 arrow */
  parts.push(cell4AArrow(664, 160, 700, 160, c41.red, 2.2))
  parts.push(cell4ATxt(700, 148, '× 28', 13, c41.red, 'middle', '700'))
  parts.push(cell4ATxt(380, 218, '4.3 MDa × 28 = 120.4 MDa ≈ ~120 MDa — the mass contrast, recomputed', 12, c41.ink, 'middle', '700'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* S-fig — the channel-clearance ruler */
const cell4AS2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell4ATxt(380, 28, 'the clearance ruler: a 25 nm cargo inside a 40 nm channel', 12.5, c41.ink, 'middle', '700'))
  /* the channel rails: 40 nm = 480 px at 12 px/nm, x 140..620 */
  parts.push(cell4ALine(140, 70, 620, 70, c41.green, 2.6))
  parts.push(cell4ALine(140, 220, 620, 220, c41.green, 2.6))
  parts.push(cell4ATxt(380, 60, 'channel walls — 40 nm apart', 10.5, c41.green, 'middle', '700'))
  /* the cargo circle: 25 nm = 300 px diameter, centered */
  parts.push(cell4ARing(380, 145, 150, c41.panel2, c41.orange, 2.4))
  parts.push(cell4ATxt(380, 140, 'cargo', 12, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(380, 158, '25 nm', 12, c41.orange, 'middle', '700'))
  /* the clearance gaps */
  parts.push(cell4AArrow(150, 145, 226, 145, c41.teal, 2.2))
  parts.push(cell4AArrow(534, 145, 610, 145, c41.teal, 2.2))
  parts.push(cell4ATxt(188, 132, '7.5 nm', 11, c41.teal, 'middle', '700'))
  parts.push(cell4ATxt(572, 132, '7.5 nm', 11, c41.teal, 'middle', '700'))
  parts.push(cell4ABlock(60, 236, 640, 42, c41.panel, c41.amber, 2))
  parts.push(cell4ATxt(380, 254, 'clearance per side = (40 − 25) ÷ 2 = 7.5 nm — tight even for the biggest legal cargo', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(700, 120, '22 nm cargo?', 10, c41.tealInk, 'start', '700'))
  parts.push(cell4ATxt(700, 136, '(40 − 22) ÷ 2 = 9 nm', 10, c41.tealInk, 'start'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* S-fig — the Ran-gradient cycle */
const cell4AS3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 280
  parts.push(cell4ATxt(380, 28, 'the Ran gradient: GTP-bound inside, GDP-bound outside — the compass of every run', 12.5, c41.ink, 'middle', '700'))
  /* two compartments */
  parts.push(cell4ARect(60, 60, 280, 130, c41.panel2, c41.teal, 2.2))
  parts.push(cell4ATxt(200, 84, 'CYTOSOL', 12, c41.tealInk, 'middle', '700'))
  parts.push(cell4ARect(420, 60, 280, 130, c41.panel, c41.orange, 2.2))
  parts.push(cell4ATxt(560, 84, 'NUCLEUS', 12, c41.orange, 'middle', '700'))
  /* the pore between */
  parts.push(cell4ARect(350, 92, 60, 66, c41.paper, c41.green, 2.2))
  parts.push(cell4ATxt(380, 128, 'pore', 10, c41.green, 'middle', '700'))
  /* Ran dots: GDP (small, teal) outside; GTP (larger, orange) inside */
  const cyto = [[100, 110], [124, 128], [146, 108], [170, 140], [200, 112], [230, 134], [256, 108], [280, 142], [116, 154], [212, 156]]
  for (const [x, y] of cyto) parts.push(cell4ARing(x, y, 4.5, c41.paper, c41.teal, 1.6))
  parts.push(cell4ATxt(200, 176, 'Ran-GDP high — hydrolysis done', 10.5, c41.tealInk, 'middle', '700'))
  const nuc = [[460, 110], [486, 128], [510, 106], [536, 136], [566, 110], [592, 130], [620, 108], [648, 140], [472, 154], [596, 156]]
  for (const [x, y] of nuc) parts.push(cell4ARing(x, y, 6.5, c41.panel2, c41.orange, 1.8))
  parts.push(cell4ATxt(560, 176, 'Ran-GTP high — loaded and waiting', 10.5, c41.orange, 'middle', '700'))
  /* the cycle arrows */
  parts.push(cell4AArrow(200, 210, 560, 210, c41.orange, 2.4, ''))
  parts.push(cell4ATxt(380, 202, 'import: cargo–importin in → Ran-GTP releases the cargo inside', 10.5, c41.orange, 'middle', '700'))
  parts.push(cell4AArrow(560, 240, 200, 240, c41.teal, 2.4, ''))
  parts.push(cell4ATxt(380, 234, 'export: Ran-GTP·importin out → hydrolysis (GTP → GDP) frees importin', 10.5, c41.teal, 'middle', '700'))
  parts.push(cell4ATxt(380, 266, 'the gradient ratchets both lanes — the pore never spends a molecule of ATP', 11, c41.ink, 'middle', '700'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* S-fig — the subunit census grid */
const cell4AS4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell4ATxt(380, 28, 'the subunit census, drawn: ~30 nucleoporin types × ~34 copies each', 12.5, c41.ink, 'middle', '700'))
  /* the grid: 30 columns × 34 rows of tiny dots */
  const x0 = 80
  const y0 = 58
  const pitchX = 8.2
  const pitchY = 5.4
  for (let c = 0; c < 30; c++) {
    for (let r = 0; r < 34; r++) {
      parts.push(`<circle cx="${r4A(x0 + c * pitchX)}" cy="${r4A(y0 + r * pitchY)}" r="1.9" fill="${c % 6 === 0 && r % 6 === 0 ? c41.orange : c41.faint}"/>`)
    }
  }
  parts.push(cell4ARect(74, 52, 30 * pitchX + 12, 34 * pitchY + 12, 'none', c41.green, 2))
  /* the counting card */
  parts.push(cell4ARect(400, 62, 300, 130, c41.panel, c41.amber, 2))
  parts.push(cell4ATxt(550, 88, '~30 TYPES', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(550, 108, '×', 13, c41.amber, 'middle', '700'))
  parts.push(cell4ATxt(550, 130, '~34 COPIES', 12, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(550, 154, '= 1020 subunits', 13, c41.orange, 'middle', '700'))
  parts.push(cell4ATxt(550, 176, '≈ ~1,000 — the honest hedge', 11, c41.tealInk, 'middle'))
  parts.push(cell4ATxt(380, 226, '30 × 34 = 1020 exactly; the “~” lives in the 30 and the 34, whose error bars bracket 952–1088', 11.5, c41.ink, 'middle', '700'))
  parts.push(cell4ATxt(380, 246, 'one dot = one nucleoporin copy; highlighted dots = one type recurring', 10.5, c41.tealInk, 'middle'))
  return cell4ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */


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
const r4B = (v: number): number => Math.round(v * 10) / 10

const cell4BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c42.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r4B(x)}" y="${r4B(y)}" font-family="${f42}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c42.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r4B(x1)}" y1="${r4B(y1)}" x2="${r4B(x2)}" y2="${r4B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4BDot = (x: number, y: number, color = c42.ink, r = 3.4): string =>
  `<circle cx="${r4B(x)}" cy="${r4B(y)}" r="${r}" fill="${color}"/>`

const cell4BRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r4B(x)}" cy="${r4B(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4BEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r4B(cx)}" cy="${r4B(cy)}" rx="${r4B(rx)}" ry="${r4B(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4BBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r4B(x)}" y="${r4B(y)}" width="${r4B(w)}" height="${r4B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4BPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r4B(x1)} ${r4B(y1)} L ${r4B(x)} ${r4B(y)} L ${r4B(x2)} ${r4B(y2)} Z" fill="${color}"/>`
}

const cell4BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c42.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4BLine(x1, y1, x2, y2, color, w, dash) + cell4BHead(x2, y2, a, color, 8.5)
}

const cell4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c42.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the ER as a city map: nucleus, rough quarter, smooth quarter, SR district */
const cell4BFig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4BTxt(W / 2, 26, 'the ER as a city map: one continuous network with three working districts', 13, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(W / 2, 48, 'the envelope’s outer membrane is its northern face; the SR is the muscle’s own district, reservoir and all', 11.5, c42.tealInk, 'middle'))

  /* the nucleus, continuous with the network */
  parts.push(cell4BRing(160, 140, 72, c42.panel, c42.teal, 2.4))
  parts.push(cell4BTxt(160, 132, 'NUCLEUS', 12, c42.tealInk, 'middle', '700'))
  parts.push(cell4BTxt(160, 150, 'the envelope’s outer', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(160, 164, 'membrane = the ER’s', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(160, 178, 'northern face', 9.5, c42.tealInk, 'middle'))
  for (let i = 0; i < 8; i++) {
    const a = (-0.7 + i * 0.4) * Math.PI
    parts.push(cell4BDot(160 + 72 * Math.cos(a), 140 + 72 * Math.sin(a), c42.amber, 3.6))
  }
  parts.push(cell4BTxt(160, 236, 'pores (from 4.1)', 9.5, c42.amber, 'middle', '700'))

  /* the rough quarter: studded cisternae */
  parts.push(cell4BRect(290, 84, 330, 150, c42.panel2, c42.green, 2))
  parts.push(cell4BTxt(455, 106, 'THE ROUGH QUARTER', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(455, 122, 'ribosome-studded sheets — the secretory path lands here first', 10, c42.tealInk, 'middle'))
  for (let r = 0; r < 3; r++) {
    const y = 150 + r * 24
    parts.push(cell4BPath(`M 310 ${y} C 350 ${y - 9}, 390 ${y + 9}, 440 ${y} S 530 ${y - 9}, 600 ${y}`, c42.green, 2.6))
    for (let i = 0; i < 8; i++) {
      const x = 316 + i * 36
      parts.push(cell4BDot(x, y - 7, c42.orange, 4.2))
    }
  }
  parts.push(cell4BTxt(455, 220, 'studs = ribosomes · translocon = Sec61 (priced in 4.5)', 10, c42.amber, 'middle', '700'))

  /* the smooth quarter: tubules + three trade badges */
  parts.push(cell4BRect(290, 258, 330, 168, c42.panel, c42.orange, 2))
  parts.push(cell4BTxt(455, 280, 'THE SMOOTH QUARTER', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(455, 296, 'tubular, ribosome-free — three trades under one roof', 10, c42.tealInk, 'middle'))
  parts.push(cell4BPath('M 310 318 C 350 306, 390 330, 440 318 S 530 306, 600 318', c42.orange, 2.6))
  parts.push(cell4BPath('M 310 340 C 360 328, 410 352, 470 340 S 550 328, 600 340', c42.orange, 2.6))
  const badges: [string, string, string][] = [
    ['LIPID', 'builds every', 'membrane phospholipid'],
    ['P450', 'oxidises poisons', 'water-soluble'],
    ['Ca²⁺', 'the SR ladder’s', 'home ledger'],
  ]
  for (let i = 0; i < 3; i++) {
    const bx = 302 + i * 104
    parts.push(cell4BRect(bx, 354, 96, 60, c42.panel2, c42.amber, 2))
    parts.push(cell4BTxt(bx + 48, 374, badges[i]![0], 11.5, c42.ink, 'middle', '700'))
    parts.push(cell4BTxt(bx + 48, 390, badges[i]![1], 8.5, c42.tealInk, 'middle'))
    parts.push(cell4BTxt(bx + 48, 404, badges[i]![2], 8.5, c42.tealInk, 'middle'))
  }

  /* the SR district */
  parts.push(cell4BRect(660, 84, 280, 342, c42.panel, c42.red, 2))
  parts.push(cell4BTxt(800, 106, 'THE SR DISTRICT', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(800, 122, 'the muscle’s ER — the sarcoplasmic reticulum', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4BRect(690, 140, 220, 56, c42.panel2, c42.amber, 2))
  parts.push(cell4BTxt(800, 172, 'the myofibril it sleeves', 10.5, c42.amber, 'middle', '700'))
  parts.push(cell4BRect(690, 214, 220, 92, c42.white, c42.green, 2.4))
  parts.push(cell4BRect(690, 214, 220, 62, c42.panel, c42.green, 2.4))
  parts.push(cell4BTxt(800, 252, 'LUMEN: ~100 µM free Ca²⁺', 11, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(800, 296, 'CYTOSOL: ~0.1 µM — the floor', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(800, 326, 'the 1,000-fold ladder lives here', 10.5, c42.red, 'middle', '700'))
  parts.push(cell4BTxt(800, 360, 'SERCA up · release channels down', 10, c42.amber, 'middle', '700'))
  parts.push(cell4BTxt(800, 390, 'the twitch is this ladder’s electricity', 10, c42.tealInk, 'middle'))

  /* connector: the network feeds the district — one lumen */
  parts.push(cell4BArrow(622, 342, 658, 342, c42.teal, 2.2))
  parts.push(cell4BTxt(640, 330, 'one', 8.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(640, 360, 'lumen', 8.5, c42.tealInk, 'middle'))

  parts.push(cell4BRect(70, 436, 870, 26, c42.panel, c42.teal, 1.6))
  parts.push(cell4BTxt(505, 454, 'one network, three economies — protein exit · lipid + detox · the calcium ladder — manufactured here, shipped everywhere', 11.5, c42.ink, 'middle', '700'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* F2 — the SR’s calcium ladder as a log-scale bar pair */
const cell4BFig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4BTxt(W / 2, 26, 'the SR’s calcium ladder on a log scale: a 1,000-fold climb priced in three decades', 13, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(W / 2, 48, 'each gridline is a tenfold step — the floor sits at 10⁻⁷ M, the ceiling at 10⁻⁴ M, the trigger in between', 11.5, c42.tealInk, 'middle'))

  const ox = 130
  const px = 150 // pixels per decade
  const axisY = 356
  parts.push(cell4BLine(ox, axisY, ox + 5 * px, axisY, c42.ink, 2.4))
  parts.push(cell4BArrow(ox + 5 * px, axisY, ox + 5 * px + 16, axisY, c42.ink, 2))
  const ticks: [number, string][] = [[0, '10⁻⁸'], [1, '10⁻⁷'], [2, '10⁻⁶'], [3, '10⁻⁵'], [4, '10⁻⁴'], [5, '10⁻³']]
  for (const [d, lab] of ticks) {
    const tx = ox + d * px
    parts.push(cell4BLine(tx, axisY, tx, axisY + 8, c42.ink, 2))
    parts.push(cell4BTxt(tx, axisY + 26, lab + ' M', 11, c42.ink, 'middle'))
  }
  parts.push(cell4BTxt(ox + 2.5 * px, axisY + 48, 'free Ca²⁺ concentration (molar, log scale)', 11, c42.ink, 'middle', '700'))

  /* the cytosol bar: one decade of log length */
  parts.push(cell4BBlock(ox, 120, px, 34, c42.panel2, c42.orange, 2.4))
  parts.push(cell4BTxt(ox + px + 14, 136, 'resting cytosol — 0.1 µM (10⁻⁷ M): the floor', 12, c42.orange, 'start', '700'))
  parts.push(cell4BTxt(ox + px + 14, 152, 'tenfold below the trigger — the headroom that keeps rest quiet', 10, c42.tealInk, 'start'))

  /* the trigger marker */
  parts.push(cell4BLine(ox + 2 * px, 92, ox + 2 * px, 338, c42.amber, 2, '5 4'))
  parts.push(cell4BTxt(ox + 2 * px, 84, 'trigger threshold ~1 µM (10⁻⁶ M)', 11, c42.amber, 'middle', '700'))

  /* the lumen bar: four decades */
  parts.push(cell4BBlock(ox, 228, 4 * px, 34, c42.panel, c42.green, 2.4))
  parts.push(cell4BTxt(ox + 4 * px + 14, 244, 'SR lumen — 100 µM (10⁻⁴ M): the ceiling', 12, c42.green, 'start', '700'))
  parts.push(cell4BTxt(ox + 4 * px + 14, 260, 'the store the release channels empty in milliseconds', 10, c42.tealInk, 'start'))

  /* SERCA up, release down */
  parts.push(cell4BArrow(ox + 245, 220, ox + 245, 166, c42.green, 2.6))
  parts.push(cell4BTxt(ox + 258, 190, 'SERCA pumps uphill — 1 ATP per 2 Ca²⁺', 11, c42.green, 'start', '700'))
  parts.push(cell4BArrow(ox + 640, 166, ox + 640, 220, c42.red, 2.6))
  parts.push(cell4BTxt(ox + 652, 196, 'release channels fire it back — milliseconds', 11, c42.red, 'start', '700'))

  /* the ratio bracket */
  parts.push(cell4BLine(ox, 296, ox + 4 * px, 296, c42.mid, 1.8))
  parts.push(cell4BLine(ox, 292, ox, 300, c42.mid, 1.8))
  parts.push(cell4BLine(ox + 4 * px, 292, ox + 4 * px, 300, c42.mid, 1.8))
  parts.push(cell4BTxt(ox + 2 * px, 284, '×1,000 — exactly three decades', 12, c42.mid, 'middle', '700'))

  parts.push(cell4BRect(70, 392, 840, 30, c42.panel, c42.amber, 2))
  parts.push(cell4BTxt(490, 406, '0.1 µM × 1,000 = 100 µM — the ladder the twitch runs on', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(490, 418, 'up by pump (slow, ATP-bought) · down by channel (fast, gate-swung)', 10, c42.tealInk, 'middle'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* F3 — the flippase bilayer: one-sided synthesis, the flip that evens the books */
const cell4BFig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4BTxt(W / 2, 26, 'the balanced bilayer: synthesis lays ONE leaflet, flippase evens the books', 13, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(W / 2, 48, 'all new membrane phospholipids are built on the ER’s cytosolic leaflet — the far leaflet is stocked by movers', 11.5, c42.tealInk, 'middle'))

  /* water regions: cytosol above, lumen below */
  parts.push(cell4BBlock(70, 76, 560, 52, c42.panel2, c42.teal, 1.6))
  parts.push(cell4BTxt(88, 106, 'CYTOSOL — the synthesis enzymes’ side', 12, c42.tealInk, 'start', '700'))
  parts.push(cell4BBlock(70, 280, 560, 52, c42.panel2, c42.teal, 1.6))
  parts.push(cell4BTxt(88, 310, 'ER LUMEN — the far side, stocked by the flip', 12, c42.tealInk, 'start', '700'))

  /* the bilayer: cytosolic heads at 152, midline 210, luminal heads 268 */
  const headY1 = 152
  const midY = 210
  const headY2 = 268
  for (let i = 0; i < 14; i++) {
    const x = 106 + i * 36
    const isNew = i === 3 || i === 8 || i === 12
    parts.push(cell4BLine(x - 3, headY1 + 9, x - 4, midY - 2, c42.amber, 2.2))
    parts.push(cell4BLine(x + 3, headY1 + 9, x + 4, midY - 2, c42.amber, 2.2))
    parts.push(cell4BRing(x, headY1, 8.5, isNew ? c42.panel : c42.panel2, isNew ? c42.red : c42.orange, isNew ? 2.6 : 2.2))
    parts.push(cell4BLine(x - 3, headY2 - 9, x - 4, midY + 2, c42.amber, 2.2))
    parts.push(cell4BLine(x + 3, headY2 - 9, x + 4, midY + 2, c42.amber, 2.2))
    parts.push(cell4BRing(x, headY2, 8.5, c42.panel2, c42.orange, 2.2))
  }
  parts.push(cell4BLine(90, midY, 630, midY, c42.teal, 1.8, '5 5'))
  parts.push(cell4BTxt(360, 202, 'the hydrophobic midline', 10, c42.tealInk, 'middle', '700'))

  /* the new-lipid callout */
  parts.push(cell4BArrow(214, 122, 214, 140, c42.red, 2))
  parts.push(cell4BTxt(360, 116, 'the ringed heads: ALL new lipids land HERE — cytosolic leaflet only', 10.5, c42.red, 'middle', '700'))

  /* the flippase: a pump straddling the membrane, flipping one lipid across */
  parts.push(cell4BEllipse(500, 210, 17, 36, c42.panel, c42.green, 2.4))
  parts.push(cell4BTxt(500, 206, 'F', 11, c42.green, 'middle', '700'))
  parts.push(cell4BTxt(500, 220, 'flip', 8, c42.green, 'middle'))
  parts.push(cell4BPath('M 470 152 C 442 190, 442 238, 470 268', c42.green, 2.4))
  parts.push(cell4BHead(473, 271, 47, c42.green, 9))
  parts.push(cell4BTxt(545, 186, 'flippase — ATP-driven,', 10.5, c42.green, 'start', '700'))
  parts.push(cell4BTxt(545, 202, 'one-way, headgroup-choosy', 9.5, c42.tealInk, 'start'))
  parts.push(cell4BTxt(545, 222, 'ATP spent per cargo carried', 9.5, c42.tealInk, 'start'))

  /* the side cards */
  parts.push(cell4BRect(660, 76, 280, 84, c42.panel, c42.green, 2))
  parts.push(cell4BTxt(800, 100, 'FLIPPASE', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(800, 120, 'ATP-driven · one-way · selective', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(800, 138, 'the named mover — evens the books', 10.5, c42.tealInk, 'middle'))

  parts.push(cell4BRect(660, 172, 280, 84, c42.panel2, c42.amber, 2))
  parts.push(cell4BTxt(800, 196, 'SCRAMBLASE', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(800, 216, 'ATP-free · two-way · non-selective', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(800, 234, 'the fast equilibrator of the two leaflets', 10.5, c42.tealInk, 'middle'))

  parts.push(cell4BRect(660, 268, 280, 110, c42.panel, c42.red, 2))
  parts.push(cell4BTxt(800, 292, 'WITHOUT THE FLIP', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(800, 312, 'the cytosolic leaflet outgrows the luminal', 10, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(800, 330, 'the bilayer buckles toward the cytosol', 10, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(800, 350, '(qualitative geometry — no number invented)', 9, c42.tealInk, 'middle'))

  parts.push(cell4BRect(70, 392, 870, 30, c42.panel, c42.teal, 1.6))
  parts.push(cell4BTxt(505, 406, 'balanced growth: one leaflet built, both leaflets stocked — the ER’s membrane arithmetic', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(505, 418, 'the bilayer’s two faces grow together or the network cannot grow at all', 10, c42.tealInk, 'middle'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* F4 — the hepatic P450 detox line */
const cell4BFig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 400
  parts.push(cell4BTxt(W / 2, 26, 'the hepatic smooth ER’s detox line: hydrophobic in, water-soluble out', 13, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(W / 2, 48, 'cytochrome P450 oxidises — each –OH added buys water solubility and the kidney’s exit', 11.5, c42.tealInk, 'middle'))

  parts.push(cell4BRect(60, 96, 190, 96, c42.panel2, c42.amber, 2))
  parts.push(cell4BTxt(155, 120, 'HYDROPHOBIC DRUG', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(155, 140, 'lipid-soluble — it soaks', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(155, 156, 'into every membrane;', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(155, 172, 'water refuses to carry it', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BArrow(252, 144, 286, 144, c42.amber, 2.4))

  parts.push(cell4BRect(286, 84, 220, 120, c42.panel, c42.green, 2))
  parts.push(cell4BTxt(396, 106, 'THE P450 STATION', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BRing(396, 140, 26, c42.white, c42.green, 2.4))
  parts.push(cell4BDot(396, 140, c42.amber, 7))
  parts.push(cell4BTxt(396, 182, 'cytochrome P450 — oxidase', 10.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(396, 198, 'adds –OH, one oxygen at a time', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BArrow(508, 144, 542, 144, c42.amber, 2.4))

  parts.push(cell4BRect(542, 96, 180, 96, c42.panel2, c42.orange, 2))
  parts.push(cell4BTxt(632, 120, 'HYDROXYLATED', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(632, 140, 'drug–OH: now polar,', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(632, 156, 'water accepts it —', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(632, 172, 'solubility bought', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BArrow(724, 144, 758, 144, c42.amber, 2.4))

  parts.push(cell4BRect(758, 96, 182, 96, c42.panel, c42.green, 2))
  parts.push(cell4BTxt(849, 120, 'EXCRETABLE', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(849, 140, 'the kidney’s exit —', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(849, 156, 'blood cleared,', 9.5, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(849, 172, 'cell safe', 9.5, c42.tealInk, 'middle'))

  parts.push(cell4BRect(60, 236, 430, 92, c42.panel, c42.red, 2.2))
  parts.push(cell4BTxt(275, 260, 'THE GRAPEFRUIT TRAP', 11.5, c42.red, 'middle', '700'))
  parts.push(cell4BTxt(275, 280, 'grapefruit juice blocks CYP3A4 — the line stalls,', 10, c42.ink, 'middle'))
  parts.push(cell4BTxt(275, 296, 'the drug’s blood level rises without any', 10, c42.ink, 'middle'))
  parts.push(cell4BTxt(275, 312, 'change of dose — a real, documented interaction', 10, c42.ink, 'middle'))

  parts.push(cell4BRect(520, 236, 420, 92, c42.panel2, c42.amber, 2))
  parts.push(cell4BTxt(730, 260, 'THE 57-GENE SUPERFAMILY', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(730, 280, 'CYP3A4 = family 3 · subfamily A · gene 4', 10.5, c42.amber, 'middle', '700'))
  parts.push(cell4BTxt(730, 296, 'isoforms overlap, substrates stack —', 10, c42.tealInk, 'middle'))
  parts.push(cell4BTxt(730, 312, 'the mix prices every prescription', 10, c42.tealInk, 'middle'))

  parts.push(cell4BRect(70, 352, 870, 34, c42.panel, c42.teal, 1.6))
  parts.push(cell4BTxt(505, 366, 'hydrophobic in → hydroxylated → water-soluble → excretable: the smooth face’s quiet pharmacy', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(505, 380, 'the hepatic smooth ER proliferates under drug load — one reason tolerance builds', 10, c42.tealInk, 'middle'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside exercise figures arrays)            */
/* ================================================================== */

/* S-fig — the membrane-share bar */
const cell4BS1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4BTxt(380, 28, 'the register: 100 units of total membrane, the ER alone above 50', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4BBlock(80, 66, 480, 44, c42.panel, c42.green, 2))
  parts.push(cell4BTxt(320, 94, 'ER: more than 50 of the 100 units', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BBlock(80, 126, 96, 44, c42.panel2, c42.orange, 2))
  parts.push(cell4BTxt(80 + 48, 154, 'plasma', 10.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(80 + 48, 168, 'membrane', 10.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(196, 148, '≈ 5–10 units — the ER outweighs it at least fivefold', 11, c42.orange, 'start', '700'))
  parts.push(cell4BArrow(80, 212, 560, 212, c42.teal, 2.4))
  parts.push(cell4BTxt(320, 234, 'rivals COMBINED hold under 50 — the dominance is arithmetic', 11.5, c42.teal, 'middle', '700'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* S-fig — the calcium ladder, small */
const cell4BS2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell4BTxt(380, 28, 'the ladder in three moves: floor, factor, ceiling', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4BBlock(60, 66, 200, 52, c42.panel2, c42.orange, 2))
  parts.push(cell4BTxt(160, 88, 'floor: 0.1 µM', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(160, 106, '(10⁻⁷ M at rest)', 10, c42.tealInk, 'middle'))
  parts.push(cell4BArrow(268, 92, 352, 92, c42.amber, 2.6))
  parts.push(cell4BTxt(310, 78, '×1,000', 12.5, c42.orange, 'middle', '700'))
  parts.push(cell4BTxt(310, 112, '3 decades', 10, c42.tealInk, 'middle'))
  parts.push(cell4BBlock(360, 66, 220, 52, c42.panel, c42.green, 2))
  parts.push(cell4BTxt(470, 88, 'ceiling: 100 µM', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(470, 106, '(10⁻⁴ M in the lumen)', 10, c42.tealInk, 'middle'))
  parts.push(cell4BLine(60, 150, 700, 150, c42.amber, 1.8, '5 4'))
  parts.push(cell4BTxt(380, 170, 'trigger ~1 µM (10⁻⁶ M) — tenfold above the floor: quiet rest, quick fire', 11.5, c42.amber, 'middle', '700'))
  parts.push(cell4BBlock(60, 196, 640, 44, c42.panel, c42.green, 2))
  parts.push(cell4BTxt(380, 216, 'SERCA pays 1 ATP per 2 Ca²⁺ — 0.5 ATP per ion — to hold the floor', 12, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(380, 232, '1,000 stored ions cost ~500 ATP of standing rent', 10, c42.tealInk, 'middle'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* S-fig — the flippase leaflet books, small */
const cell4BS3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 240
  parts.push(cell4BTxt(380, 28, 'the leaflet books: ~1 new lipid per 100 existing per turnover', 12.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(380, 46, 'synthesis lays the cytosolic leaflet only — the flip evens the books (hedged, order-of-magnitude)', 10.5, c42.tealInk, 'middle'))
  for (let i = 0; i < 10; i++) {
    const x = 120 + i * 52
    const isNew = i === 2 || i === 7
    parts.push(cell4BRing(x, 96, 8, isNew ? c42.panel : c42.panel2, isNew ? c42.red : c42.orange, 2.4))
    parts.push(cell4BRing(x, 146, 8, c42.panel2, c42.orange, 2.4))
  }
  parts.push(cell4BLine(110, 121, 650, 121, c42.teal, 1.8, '5 5'))
  parts.push(cell4BTxt(80, 100, 'cytosolic', 10, c42.ink, 'end', '700'))
  parts.push(cell4BTxt(80, 150, 'luminal', 10, c42.ink, 'end', '700'))
  parts.push(cell4BArrow(420, 92, 420, 152, c42.green, 2.6))
  parts.push(cell4BTxt(440, 116, 'flippase —', 11, c42.green, 'start', '700'))
  parts.push(cell4BTxt(440, 132, 'the ATP-driven mover', 9.5, c42.tealInk, 'start'))
  parts.push(cell4BTxt(380, 190, '1 ÷ 100 = 1% of leaflet content per turnover — the flip that keeps growth balanced', 11.5, c42.ink, 'middle', '700'))
  parts.push(cell4BTxt(380, 212, 'equilibration half-life: minutes scale (hedged honestly)', 10, c42.tealInk, 'middle'))
  return cell4BSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */


/**
 * part-cell403.ts — the part file for CELL-BIOLOGY lesson 4.3
 * "The Golgi’s Sorting Craft" (EXAM-GAP LANE RUN 43, seat cell403, task 5-c).
 *
 * The lesson: the ER builds, the Golgi decides. The post-office register:
 * entry at the CIS face, exit at the TRANS face (cis + trans = the two
 * faces), and in between the sugar-writers stamp every departing protein’s
 * address. The spine is the N-linked sugar census — the en-bloc precursor
 * Glc3Man9GlcNAc2 = 3 glucose + 9 mannose + 2 N-acetylglucosamine = 14
 * sugars, transferred whole onto an Asn of the N-X-S/T sequon in the ER and
 * then EDITED station by station down the stack (cis mannosidase I, medial
 * GlcNAc-transferase I, trans galactosyltransferase and sialyltransferase).
 * Then the O-linked craft (Golgi-only, onto Ser/Thr, sugar by sugar), the
 * M6P tag written in the cis Golgi by GlcNAc phosphotransferase and read at
 * the TGN by M6P receptors — whose absence is I-cell disease
 * (mucolipidosis II), the exam’s favourite — the cisternal-maturation vs
 * vesicular-shuttle models, and the KDEL retrieval loop that fetches
 * escaped ER residents home.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell403.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from the
 * ch.3 exemplar renamed c43, helpers prefixed cell4 so sibling seats
 * cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c43 = {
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
const f43 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use    */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r43 = (v: number): number => Math.round(v * 10) / 10

const cell4CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c43.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r43(x)}" y="${r43(y)}" font-family="${f43}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c43.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r43(x1)}" y1="${r43(y1)}" x2="${r43(x2)}" y2="${r43(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4CDot = (x: number, y: number, color = c43.ink, r = 3.4): string =>
  `<circle cx="${r43(x)}" cy="${r43(y)}" r="${r}" fill="${color}"/>`

const cell4CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r43(x)}" cy="${r43(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4CEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r43(cx)}" cy="${r43(cy)}" rx="${r43(rx)}" ry="${r43(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4CBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r43(x)}" y="${r43(y)}" width="${r43(w)}" height="${r43(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4CPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r43(x1)} ${r43(y1)} L ${r43(x)} ${r43(y)} L ${r43(x2)} ${r43(y2)} Z" fill="${color}"/>`
}

const cell4CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c43.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4CLine(x1, y1, x2, y2, color, w, dash) + cell4CHead(x2, y2, a, color, 8.5)
}

const cell4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c43.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the 14-sugar en-bloc tree, drawn and counted */
const cell4CFig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4CTxt(W / 2, 28, 'the en-bloc precursor: Glc3Man9GlcNAc2 — fourteen sugars assembled whole in the ER', 13, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(W / 2, 50, '3 glucose + 9 mannose + 2 N-acetylglucosamine, transferred in one cut onto an Asn of the N-X-S/T sequon', 11.5, c43.tealInk, 'middle'))

  /* the tree: Asn anchor, two GlcNAc, then the mannose arms capped by glucose */
  const asn = { x: 290, y: 408 }
  const g1 = { x: 290, y: 362 }
  const g2 = { x: 290, y: 318 }
  const trunk = { x: 290, y: 276 }
  /* arm level (3 mannose) */
  const aL = { x: 210, y: 232 }
  const aM = { x: 290, y: 222 }
  const aR = { x: 370, y: 232 }
  /* upper tier mannose (4 more) */
  const bL = { x: 165, y: 186 }
  const bM1 = { x: 262, y: 172 }
  const bM2 = { x: 318, y: 172 }
  const bR = { x: 415, y: 186 }
  /* top mannose (1 more) */
  const cM = { x: 290, y: 128 }
  /* the three glucose caps */
  const caps = [{ x: 238, y: 92 }, { x: 290, y: 80 }, { x: 342, y: 92 }]

  /* connectors first */
  parts.push(cell4CLine(asn.x, asn.y - 10, g1.x, g1.y + 12, c43.amber, 2.4))
  parts.push(cell4CLine(g1.x, g1.y - 12, g2.x, g2.y + 12, c43.amber, 2.4))
  parts.push(cell4CLine(g2.x, g2.y - 12, trunk.x, trunk.y + 11, c43.amber, 2.4))
  parts.push(cell4CLine(trunk.x - 10, trunk.y - 8, aL.x + 8, aL.y + 9, c43.amber, 2.2))
  parts.push(cell4CLine(trunk.x, trunk.y - 11, aM.x, aM.y + 10, c43.amber, 2.2))
  parts.push(cell4CLine(trunk.x + 10, trunk.y - 8, aR.x - 8, aR.y + 9, c43.amber, 2.2))
  parts.push(cell4CLine(aL.x - 9, aL.y - 8, bL.x + 8, bL.y + 8, c43.amber, 2))
  parts.push(cell4CLine(aM.x - 8, aM.y - 8, bM1.x + 6, bM1.y + 8, c43.amber, 2))
  parts.push(cell4CLine(aM.x + 8, aM.y - 8, bM2.x - 6, bM2.y + 8, c43.amber, 2))
  parts.push(cell4CLine(aR.x + 9, aR.y - 8, bR.x - 8, bR.y + 8, c43.amber, 2))
  parts.push(cell4CLine(bM1.x, bM1.y - 9, cM.x - 9, cM.y + 9, c43.amber, 2))
  parts.push(cell4CLine(bM2.x, bM2.y - 9, cM.x + 9, cM.y + 9, c43.amber, 2))
  for (const cap of caps) parts.push(cell4CLine(cM.x, cM.y - 10, cap.x, cap.y + 9, c43.orange, 2.2))

  /* nodes */
  parts.push(cell4CRect(asn.x - 30, asn.y - 13, 60, 26, c43.panel, c43.orange, 2))
  parts.push(cell4CTxt(asn.x, asn.y + 5, 'Asn', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4CRing(g1.x, g1.y, 13, c43.panel, c43.amber, 2.2))
  parts.push(cell4CTxt(g1.x, g1.y + 4.5, 'N', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CRing(g2.x, g2.y, 13, c43.panel, c43.amber, 2.2))
  parts.push(cell4CTxt(g2.x, g2.y + 4.5, 'N', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CRing(trunk.x, trunk.y, 11.5, c43.panel2, c43.teal, 2.2))
  parts.push(cell4CTxt(trunk.x, trunk.y + 4.5, 'M', 11.5, c43.tealInk, 'middle', '700'))
  for (const n of [aL, aM, aR]) {
    parts.push(cell4CRing(n.x, n.y, 11, c43.panel2, c43.teal, 2.2))
    parts.push(cell4CTxt(n.x, n.y + 4.5, 'M', 11, c43.tealInk, 'middle', '700'))
  }
  for (const n of [bL, bM1, bM2, bR]) {
    parts.push(cell4CRing(n.x, n.y, 10, c43.panel2, c43.teal, 2))
    parts.push(cell4CTxt(n.x, n.y + 4, 'M', 10.5, c43.tealInk, 'middle', '700'))
  }
  parts.push(cell4CRing(cM.x, cM.y, 10, c43.panel2, c43.teal, 2))
  parts.push(cell4CTxt(cM.x, cM.y + 4, 'M', 10.5, c43.tealInk, 'middle', '700'))
  for (const cap of caps) {
    parts.push(cell4CRing(cap.x, cap.y, 9, c43.white, c43.orange, 2.2))
    parts.push(cell4CTxt(cap.x, cap.y + 4, 'G', 10, c43.orange, 'middle', '700'))
  }

  /* family legend + counts under the tree */
  parts.push(cell4CLine(80, 452, 500, 452, c43.sep, 1.6))
  parts.push(cell4CTxt(80, 444, 'legend:  M = mannose (9 drawn)   N = GlcNAc (2)   G = glucose (3)   —  9 + 2 + 3 = 14, every sugar drawn', 10.5, c43.tealInk, 'start'))

  /* the bar inset on the right: the 3/9/2 census */
  parts.push(cell4CRect(600, 84, 350, 250, c43.panel, c43.teal, 2))
  parts.push(cell4CTxt(775, 112, 'THE 3/9/2 CENSUS, AS BARS', 12.5, c43.ink, 'middle', '700'))
  const bars: { label: string; n: number; color: string }[] = [
    { label: 'mannose', n: 9, color: c43.teal },
    { label: 'glucose', n: 3, color: c43.orange },
    { label: 'GlcNAc', n: 2, color: c43.amber },
  ]
  let by = 140
  for (const b of bars) {
    parts.push(cell4CTxt(618, by + 4, b.label, 11, c43.ink, 'start', '700'))
    parts.push(cell4CBlock(618, by + 10, b.n * 22, 16, b.color, b.color, 1.2))
    parts.push(cell4CTxt(618 + b.n * 22 + 12, by + 23, `${b.n}`, 12.5, b.color, 'start', '700'))
    by += 46
  }
  parts.push(cell4CLine(618, by + 2, 920, by + 2, c43.sep, 1.6))
  parts.push(cell4CTxt(775, by + 26, '3 + 9 + 2 = 14 sugars — the whole tree', 12.5, c43.ink, 'middle', '700'))

  /* the hand-off card */
  parts.push(cell4CRect(600, 356, 350, 96, c43.panel2, c43.orange, 2))
  parts.push(cell4CTxt(775, 384, 'EN BLOC MEANS WHOLESALE', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(775, 406, 'the ER assembles all fourteen at once on a', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(775, 422, 'lipid carrier and transfers them in ONE cut;', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(775, 438, 'the Golgi then EDITS the tree station by station', 11, c43.orange, 'middle', '700'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* F2 — the M6P decision tree: tag written or default secretion */
const cell4CFig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 450
  parts.push(cell4CTxt(W / 2, 28, 'the M6P address: one tag decides lysosome versus secretion — I-cell disease is the missing writer', 13, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(W / 2, 50, 'the tag is written in the CIS Golgi and read at the TGN; untagged enzymes take the default secretory exit', 11.5, c43.tealInk, 'middle'))

  /* arrival box */
  parts.push(cell4CRect(60, 96, 210, 78, c43.panel, c43.teal, 2))
  parts.push(cell4CTxt(165, 126, 'a lysosomal enzyme', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(165, 146, 'arrives from the ER at', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(165, 162, 'the CIS Golgi', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CArrow(270, 135, 330, 135, c43.ink, 2.4))

  /* the writer diamond-ish box */
  parts.push(cell4CRect(330, 88, 260, 94, c43.panel, c43.orange, 2.2))
  parts.push(cell4CTxt(460, 116, 'GlcNAc phosphotransferase', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(460, 136, 'recognises a signal patch and', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(460, 152, 'writes M6P onto the tree', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(460, 172, '— the ADDRESS WRITER', 11, c43.orange, 'middle', '700'))

  /* tagged branch (up-right) */
  parts.push(cell4CArrow(590, 118, 660, 118, c43.green, 2.6))
  parts.push(cell4CTxt(624, 108, 'tag written', 11, c43.green, 'middle', '700'))
  parts.push(cell4CRect(660, 84, 150, 68, c43.panel, c43.green, 2))
  parts.push(cell4CTxt(735, 110, 'M6P receptor', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(735, 128, 'reads it at the TGN', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CArrow(810, 118, 862, 118, c43.green, 2.6))
  parts.push(cell4CRect(862, 84, 88, 68, c43.panel, c43.green, 2.4))
  parts.push(cell4CTxt(906, 112, 'LYSO-', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(906, 128, 'SOME', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(906, 144, 'correct', 9.5, c43.tealInk, 'middle'))

  /* untagged branch (down-right) — I-cell */
  parts.push(cell4CArrow(590, 158, 660, 258, c43.red, 2.6))
  parts.push(cell4CTxt(598, 200, 'no tag: the writer is missing', 11, c43.red, 'middle', '700'))
  parts.push(cell4CRect(660, 232, 290, 78, c43.panel2, c43.red, 2.2))
  parts.push(cell4CTxt(805, 258, 'DEFAULT SECRETORY EXIT', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(805, 278, 'the enzymes bud out of the TGN with the', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(805, 294, 'export traffic and are SECRETED from the cell', 10.5, c43.tealInk, 'middle'))

  /* the consequence band */
  parts.push(cell4CRect(60, 200, 240, 110, c43.panel2, c43.red, 2))
  parts.push(cell4CTxt(180, 228, 'I-CELL DISEASE', 12.5, c43.red, 'middle', '700'))
  parts.push(cell4CTxt(180, 248, '(mucolipidosis II)', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(180, 268, 'no GlcNAc phosphotransferase', 10.5, c43.ink, 'middle'))
  parts.push(cell4CTxt(180, 284, '→ every enzyme untagged', 10.5, c43.ink, 'middle'))
  parts.push(cell4CTxt(180, 300, '→ lysosomes starve', 10.5, c43.red, 'middle', '700'))
  parts.push(cell4CArrow(300, 255, 330, 255, c43.red, 2.2, '4 4'))
  parts.push(cell4CLine(330, 255, 330, 150, c43.red, 2.2, '4 4'))

  /* bottom rail */
  parts.push(cell4CRect(60, 340, 890, 76, c43.panel, c43.teal, 2))
  parts.push(cell4CTxt(505, 368, 'THE ADDRESS LAW:  tag written → lysosome;   no tag → secretion — the default is EXPORT', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(505, 392, 'one missing writer reroutes the ENTIRE hydrolase fleet: the cell builds the enzymes, then mails them to the outside world', 11, c43.tealInk, 'middle'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* F3 — the station ladder: enzyme residency cis → trans */
const cell4CFig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4CTxt(W / 2, 28, 'the station walk: four named enzymes resident on three stations, from the cis face to the TGN', 13, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(W / 2, 50, 'each station edits the tree it receives and passes it on — the sequential-processing register', 11.5, c43.tealInk, 'middle'))

  /* the ladder: four slabs, cis at the bottom */
  const slabs = [
    { y: 330, face: 'CIS', color: c43.teal, enzyme: 'mannosidase I', action: 'trims three mannose off the 14-sugar tree' },
    { y: 252, face: 'MEDIAL', color: c43.amber, enzyme: 'GlcNAc-transferase I', action: 'adds the first GlcNAc — the complex-tree commit' },
    { y: 174, face: 'TRANS', color: c43.orange, enzyme: 'galactosyltransferase', action: 'adds galactose to the growing branch tips' },
    { y: 96, face: 'TGN', color: c43.green, enzyme: 'sialyltransferase + the M6P receptor read', action: 'caps with sialic acid; sorts tagged enzymes to the lysosome' },
  ]
  for (const s of slabs) {
    parts.push(cell4CRect(80, s.y, 560, 62, c43.panel, s.color, 2.2))
    parts.push(cell4CTxt(120, s.y + 28, s.face, 13, s.color, 'start', '700'))
    parts.push(cell4CTxt(120, s.y + 48, s.enzyme, 11.5, c43.ink, 'start', '700'))
    parts.push(cell4CTxt(400, s.y + 28, s.action, 11, c43.tealInk, 'start'))
    parts.push(cell4CTxt(400, s.y + 48, 'resident here — acts before passing the cargo on', 10, c43.tealInk, 'start'))
  }
  /* flow arrows up the left rail */
  parts.push(cell4CArrow(60, 380, 60, 100, c43.ink, 2.6))
  parts.push(cell4CTxt(40, 240, 'cargo', 11, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(40, 256, 'flows', 11, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(360, 414, 'entry at the CIS face → exit past the TRANS face → the TGN', 11.5, c43.ink, 'middle', '700'))

  /* the KDEL side card */
  parts.push(cell4CRect(680, 96, 270, 140, c43.panel2, c43.amber, 2))
  parts.push(cell4CTxt(815, 124, 'THE RETRIEVAL LOOP', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(815, 146, 'ER residents carry the tag KDEL;', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 162, 'any that escape into the Golgi are', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 178, 'recognised and packed into COPI', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 194, 'vesicles and fetched BACK', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 216, 'quality control, not exile', 10.5, c43.amber, 'middle', '700'))

  /* the honesty card */
  parts.push(cell4CRect(680, 258, 270, 134, c43.panel, c43.teal, 2))
  parts.push(cell4CTxt(815, 286, 'TWO MODELS, ONE STACK', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(815, 308, 'cisternal maturation: the rungs', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 324, 'themselves age cis → trans', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 344, 'vesicular shuttle: enzymes hop', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 360, 'between fixed rungs — the', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(815, 376, 'evidence is split; both named', 10.5, c43.tealInk, 'middle'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* F4 — the stack panorama: the post-office register */
const cell4CFig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4CTxt(W / 2, 28, 'the post-office register: cargo enters at the CIS face, is stamped in the stack, exits at the TRANS face', 13, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(W / 2, 50, 'a typical mammalian stack carries 4–8 flattened cisternae — the sorting plates of the endomembrane system', 11.5, c43.tealInk, 'middle'))

  /* the ER donor on the left */
  parts.push(cell4CEllipse(120, 220, 78, 110, c43.panel2, c43.teal, 2.4))
  parts.push(cell4CTxt(120, 210, 'ER', 15, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(120, 232, 'the builder —', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(120, 248, 'hands over raw cargo', 10.5, c43.tealInk, 'middle'))

  /* COPII ferry vesicles */
  for (const v of [{ x: 240, y: 160 }, { x: 262, y: 216 }, { x: 244, y: 272 }]) {
    parts.push(cell4CRing(v.x, v.y, 13, c43.panel, c43.amber, 2.2))
    parts.push(cell4CTxt(v.x, v.y + 4, 'II', 10.5, c43.amber, 'middle', '700'))
  }
  parts.push(cell4CArrow(200, 218, 226, 218, c43.amber, 2.4))
  parts.push(cell4CTxt(232, 320, 'COPII ferries: ER → Golgi, anterograde', 11, c43.amber, 'middle', '700'))

  /* the stack: four curved cisternae, cis at left */
  const cys = [150, 200, 250, 300]
  cys.forEach((y, i) => {
    parts.push(cell4CPath(`M 330 ${y} C 430 ${y - 26} 560 ${y - 26} 660 ${y}`, c43.green, 3.4))
    parts.push(cell4CTxt(495, y - 16, ['cisterna 1', 'cisterna 2', 'cisterna 3', 'cisterna 4'][i]!, 10.5, c43.tealInk, 'middle'))
  })
  parts.push(cell4CTxt(330, 352, 'CIS FACE', 13.5, c43.teal, 'middle', '700'))
  parts.push(cell4CTxt(330, 370, 'entry — the stamping', 10, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(330, 386, 'begins here', 10, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(660, 352, 'TRANS FACE', 13.5, c43.orange, 'middle', '700'))
  parts.push(cell4CTxt(660, 370, 'exit — the addresses', 10, c43.orange, 'middle'))
  parts.push(cell4CTxt(660, 386, 'are final here', 10, c43.orange, 'middle'))

  /* the sugar-writer band above the stack */
  parts.push(cell4CRect(330, 84, 330, 44, c43.panel, c43.orange, 2))
  parts.push(cell4CTxt(495, 104, 'IN BETWEEN: the sugar-writers stamp', 11, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(495, 120, 'every departing protein’s address', 10.5, c43.tealInk, 'middle'))

  /* export vesicles at the right */
  for (const v of [{ x: 726, y: 160 }, { x: 748, y: 216 }, { x: 730, y: 272 }]) {
    parts.push(cell4CRing(v.x, v.y, 13, c43.panel, c43.orange, 2.2))
    parts.push(cell4CTxt(v.x, v.y + 4, '→', 11, c43.orange, 'middle', '700'))
  }
  parts.push(cell4CArrow(700, 218, 724, 218, c43.orange, 2.4))
  parts.push(cell4CTxt(800, 320, 'TGN cargo departs:', 11, c43.orange, 'middle', '700'))
  parts.push(cell4CTxt(800, 336, 'tagged → lysosome;', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(800, 352, 'untagged → the surface', 10.5, c43.tealInk, 'middle'))

  /* the retrograde note */
  parts.push(cell4CRect(700, 84, 250, 44, c43.panel2, c43.amber, 2))
  parts.push(cell4CTxt(825, 104, 'COPI runs the other way:', 10.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(825, 120, 'Golgi → ER, the retrieval lane', 10.5, c43.tealInk, 'middle'))

  /* bottom ledger */
  parts.push(cell4CRect(60, 396, 890, 32, c43.panel, c43.teal, 1.8))
  parts.push(cell4CTxt(505, 417, 'the ER builds; the Golgi decides — every export carries a written address', 11.5, c43.ink, 'middle', '700'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside example/exercise figures arrays)    */
/* ================================================================== */

/* S-fig — the 14-sugar census sum, small */
const cell4CS1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4CTxt(380, 28, 'the census that opens the lesson: three families of sugar, one whole tree', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4CBlock(60, 70, 180, 56, c43.panel2, c43.teal, 2))
  parts.push(cell4CTxt(150, 94, 'mannose', 12, c43.tealInk, 'middle', '700'))
  parts.push(cell4CTxt(150, 114, '9', 14, c43.tealInk, 'middle', '700'))
  parts.push(cell4CBlock(260, 70, 180, 56, c43.panel, c43.orange, 2))
  parts.push(cell4CTxt(350, 94, 'glucose', 12, c43.orange, 'middle', '700'))
  parts.push(cell4CTxt(350, 114, '3', 14, c43.orange, 'middle', '700'))
  parts.push(cell4CBlock(460, 70, 180, 56, c43.panel, c43.amber, 2))
  parts.push(cell4CTxt(550, 94, 'GlcNAc', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(550, 114, '2', 14, c43.ink, 'middle', '700'))
  parts.push(cell4CArrow(300, 150, 300, 178, c43.amber, 2.4))
  parts.push(cell4CArrow(460, 150, 460, 178, c43.amber, 2.4))
  parts.push(cell4CBlock(150, 182, 460, 46, c43.panel, c43.green, 2.2))
  parts.push(cell4CTxt(380, 204, '9 + 3 + 2 = 14 sugars — Glc3Man9GlcNAc2, transferred EN BLOC', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(380, 222, 'the Golgi’s raw material: it receives the whole tree, then edits it station by station', 10.5, c43.tealInk, 'middle'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* S-fig — the M6P decision, small */
const cell4CS2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4CTxt(380, 28, 'the M6P decision, compressed: the writer at the cis Golgi, the reader at the TGN', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4CBlock(50, 80, 170, 60, c43.panel, c43.teal, 2))
  parts.push(cell4CTxt(135, 106, 'enzyme arrives', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(135, 124, 'at the cis Golgi', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CArrow(220, 110, 268, 110, c43.ink, 2.4))
  parts.push(cell4CBlock(268, 80, 200, 60, c43.panel, c43.orange, 2.2))
  parts.push(cell4CTxt(368, 100, 'GlcNAc phospho-', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(368, 116, 'transferase writes M6P', 11, c43.orange, 'middle', '700'))
  parts.push(cell4CArrow(468, 100, 520, 84, c43.green, 2.5))
  parts.push(cell4CArrow(468, 120, 520, 140, c43.red, 2.5))
  parts.push(cell4CTxt(500, 78, 'tag on', 10.5, c43.green, 'middle', '700'))
  parts.push(cell4CTxt(500, 158, 'tag off', 10.5, c43.red, 'middle', '700'))
  parts.push(cell4CBlock(520, 60, 200, 52, c43.panel, c43.green, 2.2))
  parts.push(cell4CTxt(620, 82, 'TGN receptor reads it', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(620, 100, '→ LYSOSOME', 12, c43.green, 'middle', '700'))
  parts.push(cell4CBlock(520, 132, 200, 52, c43.panel2, c43.red, 2.2))
  parts.push(cell4CTxt(620, 154, 'no address → default exit', 11.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(620, 172, '→ SECRETED (I-cell)', 12, c43.red, 'middle', '700'))
  parts.push(cell4CTxt(380, 226, 'the whole disease in one line: lose the writer, and every lysosomal enzyme ships to the outside', 11, c43.teal, 'middle', '700'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* S-fig — the station ladder, small */
const cell4CS3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4CTxt(380, 28, 'the station ladder: the tree is edited in order, one station at a time', 12.5, c43.ink, 'middle', '700'))
  const rows = [
    { y: 60, face: 'CIS', enz: 'mannosidase I', act: 'trims 3 mannose', color: c43.teal },
    { y: 108, face: 'MEDIAL', enz: 'GlcNAc-transferase I', act: 'adds the first GlcNAc', color: c43.amber },
    { y: 156, face: 'TRANS', enz: 'galactosyltransferase', act: 'adds galactose', color: c43.orange },
    { y: 204, face: 'TGN', enz: 'sialyltransferase', act: 'caps with sialic acid', color: c43.green },
  ]
  for (const r of rows) {
    parts.push(cell4CRect(90, r.y, 580, 36, c43.panel, r.color, 2))
    parts.push(cell4CTxt(120, r.y + 23, r.face, 11.5, r.color, 'start', '700'))
    parts.push(cell4CTxt(220, r.y + 23, r.enz, 11.5, c43.ink, 'start', '700'))
    parts.push(cell4CTxt(470, r.y + 23, r.act, 11, c43.tealInk, 'start'))
  }
  parts.push(cell4CArrow(70, 226, 70, 64, c43.ink, 2.5))
  parts.push(cell4CTxt(52, 148, 'cis →', 11, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(720, 148, '→ out', 11, c43.ink, 'middle', '700'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* S-fig — the stack arithmetic, small */
const cell4CS4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell4CTxt(380, 28, 'the stack arithmetic: rungs × stations, hedged honestly between 12 and 24', 12.5, c43.ink, 'middle', '700'))
  parts.push(cell4CBlock(60, 66, 280, 56, c43.panel, c43.teal, 2))
  parts.push(cell4CTxt(200, 90, 'stack rungs: 4–8 cisternae', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(200, 110, '(the pinned mammalian range)', 10, c43.tealInk, 'middle'))
  parts.push(cell4CBlock(420, 66, 280, 56, c43.panel, c43.amber, 2))
  parts.push(cell4CTxt(560, 90, 'processing stations per rung: ~3', 12, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(560, 110, '(cis-acting, medial, trans-acting)', 10, c43.tealInk, 'middle'))
  parts.push(cell4CArrow(340, 94, 420, 94, c43.orange, 2.4))
  parts.push(cell4CTxt(380, 84, '×', 15, c43.orange, 'middle', '700'))
  parts.push(cell4CBlock(150, 146, 460, 52, c43.panel2, c43.orange, 2.2))
  parts.push(cell4CTxt(380, 170, '4 × 3 = 12   …   8 × 3 = 24', 13.5, c43.ink, 'middle', '700'))
  parts.push(cell4CTxt(380, 190, 'dwell opportunities a cargo may meet — a range, not a count', 10.5, c43.tealInk, 'middle'))
  parts.push(cell4CTxt(380, 228, 'honest hedge: the tree’s final shape depends on which stations it actually dwells at', 11, c43.teal, 'middle', '700'))
  return cell4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */


/**
 * part-cell404.ts — the part file for CELL-BIOLOGY lesson 4.4
 * "Lysosomes and Vacuoles" (EXAM-GAP LANE RUN 43, seat cell404, task 5-d).
 *
 * The lesson: what the Golgi’s sorting craft (4.3) was FOR. The M6P tag
 * written in the Golgi routes more than 50 luminal acid hydrolases to one
 * organelle — the lysosome, the cell’s recycling plant, running at pH
 * 4.5–5.0 inside a cytosol of 7.2. The pH ladder (4.5 < 5.0 < 5.5 < 7.2)
 * and the V-ATPase that pays for it; the hydrolase census by substrate
 * class (proteases, lipases, nucleases, phosphatases); the two digestion
 * paths that converge on the stomach (phagocytosis’s food vacuoles and
 * autophagy’s autophagosomes); de Duve’s 1949 acid-phosphatase latency
 * observation, the 1955 naming, the 1974 Nobel with Claude and Palade —
 * 25 years after the observation; Tay-Sachs as the stomach’s failure mode
 * (HEXA deficient, GM2 ganglioside piles up in neurons, the Ashkenazi
 * carrier frequency ~1/30 ≈ 3.3%, the carrier-screening register); and the
 * plant vacuole — the tonoplast, up to ~90% of a mature cell’s volume,
 * turgor pressure of 0.3–1 MPa (several atmospheres), storage of ions,
 * pigments and wastes, and the ~5.5 rung on the ladder.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell404.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from the
 * ch.3 exemplar renamed c44, helpers prefixed cell4 so sibling seats
 * cannot collide. TeX is double-backslashed inside TS strings; SVG text is
 * plain (en dashes for ranges, U+2212 for any minus, Unicode superscripts,
 * no carets, no dollar signs).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c44 = {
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
const f44 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r40 = (v: number): number => Math.round(v * 10) / 10

const cell4DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c44.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r40(x)}" y="${r40(y)}" font-family="${f44}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c44.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r40(x1)}" y1="${r40(y1)}" x2="${r40(x2)}" y2="${r40(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4DDot = (x: number, y: number, color = c44.ink, r = 3.4): string =>
  `<circle cx="${r40(x)}" cy="${r40(y)}" r="${r}" fill="${color}"/>`

const cell4DRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r40(x)}" cy="${r40(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r40(cx)}" cy="${r40(cy)}" rx="${r40(rx)}" ry="${r40(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4DBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r40(x)}" y="${r40(y)}" width="${r40(w)}" height="${r40(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4DPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r40(x1)} ${r40(y1)} L ${r40(x)} ${r40(y)} L ${r40(x2)} ${r40(y2)} Z" fill="${color}"/>`
}

const cell4DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c44.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4DLine(x1, y1, x2, y2, color, w, dash) + cell4DHead(x2, y2, a, color, 8.5)
}

const cell4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c44.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the pH ladder drawn to scale, with the V-ATPase pump */
const cell4DFig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4DTxt(W / 2, 28, 'the pH ladder drawn to scale: the lysosome runs at vinegar strength inside a neutral cell', 13, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(W / 2, 50, 'one pH unit apart = a tenfold step in hydrogen-ion concentration; every rung below 7.2 is bought with ATP', 11.5, c44.tealInk, 'middle'))

  /* the axis: pH 0..8 mapped x = 150 + pH * 92 */
  const x0 = 150
  const oy = 356
  const px = (p: number): number => x0 + p * 92
  parts.push(cell4DLine(x0, 74, x0, oy, c44.ink, 2.4))
  parts.push(cell4DLine(x0, oy, px(8) + 14, oy, c44.ink, 2.4))
  parts.push(cell4DArrow(x0, 74, x0, 60, c44.ink, 2))
  parts.push(cell4DArrow(px(8) + 14, oy, px(8) + 26, oy, c44.ink, 2))
  for (let p = 0; p <= 8; p++) {
    parts.push(cell4DLine(px(p), oy, px(p), oy + 8, c44.ink, 2))
    parts.push(cell4DTxt(px(p), oy + 27, 'pH ' + String(p), 11, c44.ink, 'middle'))
  }
  parts.push(cell4DTxt(px(8) - 30, oy + 46, 'lumen acidity →', 11.5, c44.ink, 'middle', '700'))

  /* the neutral mark at pH 7 */
  parts.push(cell4DLine(px(7), 84, px(7), oy, c44.teal, 1.8, '6 5'))
  parts.push(cell4DTxt(px(7), 100, 'the neutral mark, pH 7.0', 10.5, c44.tealInk, 'middle', '700'))

  /* row tracks */
  const rows = [
    { y: 150, name: 'lysosomal lumen', lo: 4.5, hi: 5.0, fill: c44.orange, note: 'pH 4.5–5.0 — the stomach' },
    { y: 218, name: 'plant vacuole', lo: 5.5, hi: 5.5, fill: c44.teal, note: 'pH ≈ 5.5 — the sap' },
    { y: 286, name: 'cytosol', lo: 7.2, hi: 7.2, fill: c44.green, note: 'pH 7.2 — near neutral' },
  ]
  for (const row of rows) {
    parts.push(cell4DLine(x0, row.y, px(8), row.y, c44.faint, 1.6))
    const bx = px(row.lo)
    const bw = Math.max(px(row.hi) - px(row.lo), 6)
    parts.push(cell4DBlock(bx, row.y - 13, bw, 26, row.fill, c44.ink, 2))
    if (row.hi > row.lo) {
      parts.push(cell4DTxt(bx + bw / 2, row.y - 20, row.note, 11, c44.orange, 'middle', '700'))
    } else {
      parts.push(cell4DTxt(bx + 8, row.y - 20, row.note, 11, row.fill === c44.teal ? c44.tealInk : c44.green, 'start', '700'))
    }
    parts.push(cell4DTxt(bx - 12, row.y + 5, row.name, 11.5, c44.ink, 'end', '700'))
  }

  /* the V-ATPase pump feeding the lysosome band */
  const pumpX = px(3.0)
  parts.push(cell4DRect(pumpX - 34, 128, 68, 44, c44.panel, c44.amber, 2.2))
  parts.push(cell4DTxt(pumpX, 146, 'V-ATPase', 11.5, c44.amber, 'middle', '700'))
  parts.push(cell4DTxt(pumpX, 162, 'burns ATP', 9.5, c44.tealInk, 'middle'))
  for (let i = 0; i < 3; i++) {
    parts.push(cell4DArrow(pumpX + 36, 140 + i * 10, px(4.4), 140 + i * 10, c44.amber, 2.2))
  }
  parts.push(cell4DTxt(pumpX, 118, 'H⁺ pumped in, three arrows', 9.5, c44.amber, 'middle'))

  /* the fold ledger */
  parts.push(cell4DRect(620, 118, 330, 106, c44.panel, c44.green, 2))
  parts.push(cell4DTxt(785, 142, 'THE HYDROGEN-ION LEDGER', 12, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(785, 164, 'pH 7.2 → 4.5: ≈ 500-fold more H⁺', 11.5, c44.orange, 'middle', '700'))
  parts.push(cell4DTxt(785, 184, 'pH 7.2 → 5.5: ≈ 50-fold', 11.5, c44.ink, 'middle'))
  parts.push(cell4DTxt(785, 204, 'pH 7.2 → 4.75 (mid-band): ≈ 280-fold', 11.5, c44.ink, 'middle'))

  parts.push(cell4DRect(620, 240, 330, 100, c44.panel2, c44.orange, 2))
  parts.push(cell4DTxt(785, 264, 'WHY THE LADDER IS BOUGHT', 12, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(785, 286, 'H⁺ leaks back; buffers soak it up;', 11, c44.ink, 'middle'))
  parts.push(cell4DTxt(785, 304, 'so the V-ATPase pumps continuously —', 11, c44.ink, 'middle'))
  parts.push(cell4DTxt(785, 322, 'a running cost, not a one-time fill', 10.5, c44.tealInk, 'middle'))

  parts.push(cell4DRect(40, 386, 900, 42, c44.panel, c44.teal, 2))
  parts.push(cell4DTxt(490, 404, 'THE SPINE: lysosome 4.5–5.0 < vacuole ≈ 5.5 < cytosol 7.2 — every digestive enzyme inside is an ACID hydrolase', 12, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(490, 420, 'take the acid away and the census of more than 50 enzymes goes quiet — pH is the lysosome’s on-switch', 10.5, c44.tealInk, 'middle'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* F2 — the de Duve latency experiment, a four-panel strip */
const cell4DFig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 400
  parts.push(cell4DTxt(W / 2, 28, 'de Duve 1949: the latency experiment — acid-phosphatase activity appears only when the vesicles break', 13, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(W / 2, 50, 'same homogenate, same substrate; the only variable is whether the membrane stays intact', 11.5, c44.tealInk, 'middle'))

  const py = 84
  const ph = 250
  const pw = 218
  const px0 = [28, 266, 504, 742]

  /* panel 1 — intact homogenate */
  parts.push(cell4DRect(px0[0], py, pw, ph, c44.paper, c44.teal, 2))
  parts.push(cell4DTxt(px0[0] + pw / 2, py + 26, 'PANEL 1 — INTACT', 11.5, c44.ink, 'middle', '700'))
  const ves1 = [[px0[0] + 58, py + 86], [px0[0] + 122, py + 78], [px0[0] + 88, py + 150], [px0[0] + 158, py + 142]]
  for (const [vx, vy] of ves1) {
    parts.push(cell4DRing(vx, vy, 24, c44.panel2, c44.orange, 2.2))
    for (const [dx, dy] of [[vx - 8, vy - 6], [vx + 7, vy + 2], [vx - 2, vy + 9]] as const) parts.push(cell4DDot(dx, dy, c44.red, 4))
  }
  parts.push(cell4DTxt(px0[0] + pw / 2, py + 196, 'substrate added outside —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(px0[0] + pw / 2, py + 212, 'the membranes hold it out', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DRect(px0[0] + 24, py + 218, pw - 48, 26, c44.panel, c44.amber, 1.8))
  parts.push(cell4DTxt(px0[0] + pw / 2, py + 236, 'activity: LOW', 12, c44.amber, 'middle', '700'))

  /* panel 2 — sheared homogenate */
  parts.push(cell4DRect(px0[1], py, pw, ph, c44.paper, c44.teal, 2))
  parts.push(cell4DTxt(px0[1] + pw / 2, py + 26, 'PANEL 2 — SHEARED', 11.5, c44.ink, 'middle', '700'))
  const ves2 = [[px0[1] + 58, py + 86], [px0[1] + 122, py + 78], [px0[1] + 88, py + 150], [px0[1] + 158, py + 142]]
  for (const [vx, vy] of ves2) {
    parts.push(cell4DPath(`M ${vx - 24} ${vy} A 24 24 0 1 1 ${vx + 18} ${vy + 15}`, c44.orange, 2.2))
    for (const [dx, dy] of [[vx - 30, vy + 14], [vx + 28, vy - 12], [vx + 6, vy + 26], [vx - 8, vy - 22]] as const) parts.push(cell4DDot(dx, dy, c44.red, 4))
  }
  parts.push(cell4DTxt(px0[1] + pw / 2, py + 196, 'blender breaks the vesicles —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(px0[1] + pw / 2, py + 212, 'the enzyme meets the substrate', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DRect(px0[1] + 24, py + 218, pw - 48, 26, c44.panel, c44.orange, 1.8))
  parts.push(cell4DTxt(px0[1] + pw / 2, py + 236, 'activity: FULL', 12, c44.orange, 'middle', '700'))

  /* panel 3 — the readout bars */
  parts.push(cell4DRect(px0[2], py, pw, ph, c44.paper, c44.teal, 2))
  parts.push(cell4DTxt(px0[2] + pw / 2, py + 26, 'PANEL 3 — THE READOUT', 11.5, c44.ink, 'middle', '700'))
  const bx = px0[2] + 52
  const by = py + 78
  parts.push(cell4DLine(bx, by, bx, by + 128, c44.ink, 2))
  parts.push(cell4DLine(bx, by + 128, bx + 140, by + 128, c44.ink, 2))
  parts.push(cell4DTxt(bx - 10, by + 12, 'activity', 10, c44.ink, 'end'))
  parts.push(cell4DBlock(bx + 26, by + 88, 40, 40, c44.amber, c44.ink, 1.8))
  parts.push(cell4DTxt(bx + 46, by + 78, 'intact', 10.5, c44.amber, 'middle', '700'))
  parts.push(cell4DBlock(bx + 92, by + 18, 40, 110, c44.orange, c44.ink, 1.8))
  parts.push(cell4DTxt(bx + 112, by + 8, 'sheared', 10.5, c44.orange, 'middle', '700'))
  parts.push(cell4DTxt(px0[2] + pw / 2, py + 226, 'same enzyme amount —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(px0[2] + pw / 2, py + 242, 'only access differs', 10.5, c44.tealInk, 'middle'))

  /* panel 4 — the conclusion badge */
  parts.push(cell4DRect(px0[3], py, pw, ph, c44.panel, c44.green, 2.4))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 26, 'PANEL 4 — CONCLUSION', 11.5, c44.ink, 'middle', '700'))
  parts.push(cell4DRect(px0[3] + 22, py + 48, pw - 44, 96, c44.paper, c44.green, 2.2))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 78, 'LATENCY', 15, c44.green, 'middle', '700'))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 102, 'the enzyme was there all along —', 10.5, c44.ink, 'middle'))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 120, 'an intact membrane hid it', 10.5, c44.ink, 'middle'))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 170, 'so the digestive enzymes live', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 186, 'inside membrane-bound sacs,', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 202, 'measured only by breaking them', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(px0[3] + pw / 2, py + 232, 'the lysosome named 1955', 11, c44.orange, 'middle', '700'))

  parts.push(cell4DRect(28, 348, 932, 42, c44.panel2, c44.orange, 2))
  parts.push(cell4DTxt(494, 366, 'THE LOGIC: a difference in ACTIVITY with no difference in ENZYME means a barrier — and the barrier is a membrane', 12, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(494, 382, 'the observation of 1949 becomes the organelle of 1955 and the Nobel of 1974 — 25 years, observation to Stockholm', 10.5, c44.tealInk, 'middle'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* F3 — the turgor register: turgid vs flaccid, the 90% share to scale */
const cell4DFig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 460
  parts.push(cell4DTxt(W / 2, 28, 'the turgor register: a turgid cell against a flaccid one — the vacuole’s share drawn to scale', 13, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(W / 2, 50, 'the wall stays put; the water decides. Up to ~90% of a mature cell’s volume is vacuole', 11.5, c44.tealInk, 'middle'))

  /* LEFT — the turgid cell */
  const lx = 60
  const ly = 84
  const lw = 400
  const lh = 280
  parts.push(cell4DRect(lx, ly, lw, lh, c44.panel2, c44.green, 3))
  parts.push(cell4DRect(lx + 7, ly + 7, lw - 14, lh - 14, c44.paper, c44.teal, 2))
  parts.push(cell4DTxt(lx + lw / 2, ly + 28, 'TURGID — water in', 12.5, c44.green, 'middle', '700'))
  const vcx = lx + lw / 2
  const vcy = ly + lh / 2 + 6
  parts.push(cell4DEllipse(vcx, vcy, 168, 102, c44.panel, c44.orange, 2.6))
  parts.push(cell4DTxt(vcx, vcy - 6, 'the vacuole', 12, c44.orange, 'middle', '700'))
  parts.push(cell4DTxt(vcx, vcy + 14, '≈ 90% of the volume — shaded to scale', 10.5, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(vcx, vcy + 34, 'sap: ions, pigments, wastes, pH ≈ 5.5', 10, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(lx + 14, ly + lh - 34, 'cytoplasm —', 10, c44.tealInk, 'start'))
  parts.push(cell4DTxt(lx + 14, ly + lh - 20, 'the 10% shell', 10, c44.tealInk, 'start'))
  parts.push(cell4DTxt(lx + lw - 14, ly + lh - 20, 'tonoplast = the vacuole’s membrane', 10, c44.amber, 'end', '700'))
  for (let i = 0; i < 3; i++) {
    const ay = ly + 60 + i * 22
    parts.push(cell4DArrow(lx - 18, ay, lx + 6, ay, c44.teal, 2.2))
  }
  parts.push(cell4DTxt(lx - 24, ly + 118, 'water', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4DTxt(lx - 24, ly + 134, 'in', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4DTxt(lx + lw / 2, ly + lh + 24, 'turgor presses the wall: ≈ 0.3–1 MPa (3–10 atmospheres)', 11.5, c44.green, 'middle', '700'))

  /* RIGHT — the flaccid cell */
  const rx = 520
  const ry = 84
  const rw = 400
  const rh = 280
  parts.push(cell4DRect(rx, ry, rw, rh, c44.paper, c44.amber, 3))
  parts.push(cell4DRect(rx + 7, ry + 7, rw - 14, rh - 14, c44.paper, c44.teal, 2, ))
  parts.push(cell4DTxt(rx + rw / 2, ry + 28, 'FLACCID — water out', 12.5, c44.amber, 'middle', '700'))
  const fcx = rx + rw / 2
  const fcy = ry + rh / 2 + 6
  parts.push(cell4DEllipse(fcx, fcy, 96, 58, c44.panel, c44.amber, 2.6))
  parts.push(cell4DTxt(fcx, fcy + 4, 'vacuole shrunk', 11, c44.amber, 'middle', '700'))
  parts.push(cell4DPath(`M ${rx + 9} ${ry + 60} Q ${rx + 40} ${ry + 130} ${rx + 9} ${ry + 200}`, c44.teal, 2.2, '4 4'))
  parts.push(cell4DPath(`M ${rx + rw - 9} ${ry + 60} Q ${rx + rw - 40} ${ry + 130} ${rx + rw - 9} ${ry + 200}`, c44.teal, 2.2, '4 4'))
  parts.push(cell4DTxt(rx + rw - 10, ry + 226, 'membrane pulls from the wall', 10, c44.tealInk, 'end'))
  parts.push(cell4DTxt(rx + 10, ry + rh - 34, 'the wall keeps the shape —', 10, c44.tealInk, 'start'))
  parts.push(cell4DTxt(rx + 10, ry + rh - 20, 'only the press is gone', 10, c44.tealInk, 'start'))
  for (let i = 0; i < 3; i++) {
    const ay = ry + 60 + i * 22
    parts.push(cell4DArrow(rx + rw + 6, ay, rx + rw + 30, ay, c44.teal, 2.2))
  }
  parts.push(cell4DTxt(966, ry + 118, 'water', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4DTxt(966, ry + 134, 'out', 10.5, c44.tealInk, 'end', '700'))
  parts.push(cell4DTxt(rx + rw / 2, ry + rh + 24, 'turgor falls: the leaf wilts, the stem droops', 11.5, c44.amber, 'middle', '700'))

  parts.push(cell4DRect(40, 402, 900, 46, c44.panel, c44.green, 2))
  parts.push(cell4DTxt(490, 421, 'THE WILTING LEAF IS A TURGOR STORY: the cell does not lose its wall, it loses its water — and with it the internal press', 12, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(490, 439, 'water in by osmosis → the vacuole swells → the tonoplast squeezes the cytoplasm against the wall → the wall pushes back: turgor', 10.5, c44.tealInk, 'middle'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* F4 — the two digestion paths converging on the lysosome */
const cell4DFig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4DTxt(W / 2, 28, 'two digestion paths, one stomach: phagocytosis’s food vacuoles and autophagy’s autophagosomes both fuse with the lysosome', 13, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(W / 2, 50, 'either way the ending is identical — acid hydrolases at pH 4.5–5.0, and monomers recycled to the cytosol', 11.5, c44.tealInk, 'middle'))

  /* the lysosome at centre */
  const lcx = 490
  const lcy = 218
  parts.push(cell4DRing(lcx, lcy, 92, c44.panel2, c44.green, 3))
  parts.push(cell4DTxt(lcx, lcy - 34, 'THE LYSOSOME', 13, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(lcx, lcy - 14, 'pH 4.5–5.0', 11.5, c44.orange, 'middle', '700'))
  const hdots = [[-40, -8], [-22, -34], [0, -46], [24, -30], [42, -6], [30, 22], [8, 38], [-18, 30], [-42, 18], [2, -8], [-24, 6], [26, 4]]
  for (const [dx, dy] of hdots) parts.push(cell4DDot(lcx + dx, lcy + dy, c44.red, 5))
  parts.push(cell4DTxt(lcx, lcy + 62, 'more than 50 acid hydrolases', 10.5, c44.red, 'middle', '700'))

  /* LEFT — the phagocytosis path */
  const mx = 96
  parts.push(cell4DLine(mx, 92, mx, 330, c44.ink, 3))
  for (let i = 0; i < 12; i++) parts.push(cell4DDot(mx, 104 + i * 20, c44.teal, 3))
  parts.push(cell4DTxt(mx, 80, 'plasma membrane', 11, c44.ink, 'middle', '700'))
  parts.push(cell4DPath(`M ${mx} 150 Q ${mx + 52} 148 ${mx + 62} 196 Q ${mx + 52} 244 ${mx} 242`, c44.orange, 2.6, '', c44.panel))
  for (const [px2, py2] of [[mx + 34, 188], [mx + 44, 202], [mx + 30, 212]] as const) parts.push(cell4DDot(px2, py2, c44.amber, 5))
  parts.push(cell4DTxt(mx + 92, 178, 'PHAGOCYTOSIS', 12, c44.orange, 'start', '700'))
  parts.push(cell4DTxt(mx + 92, 196, 'the cell engulfs a particle —', 10.5, c44.tealInk, 'start'))
  parts.push(cell4DTxt(mx + 92, 212, 'a FOOD VACUOLE is born', 10.5, c44.tealInk, 'start'))
  parts.push(cell4DArrow(mx + 116, 222, lcx - 104, 240, c44.orange, 2.6))
  parts.push(cell4DTxt(246, 250, 'fusion', 11, c44.orange, 'middle', '700'))

  /* RIGHT — the autophagy path */
  const ax = 884
  parts.push(cell4DEllipse(ax, 196, 54, 40, c44.panel, c44.amber, 2.4))
  parts.push(cell4DPath(`M ${ax - 30} 196 L ${ax - 12} 188 L ${ax + 6} 200 L ${ax + 24} 190`, c44.amber, 2.2))
  parts.push(cell4DTxt(ax, 148, 'a worn mitochondrion', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DEllipse(ax, 196, 70, 54, 'none', c44.green, 2.6))
  parts.push(cell4DEllipse(ax, 196, 62, 47, 'none', c44.green, 2))
  parts.push(cell4DTxt(ax, 268, 'AUTOPHAGY', 12, c44.green, 'middle', '700'))
  parts.push(cell4DTxt(ax, 286, 'a double membrane wraps the organelle —', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(ax, 302, 'the AUTOPHAGOSOME ferries it', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DArrow(ax - 74, 240, lcx + 104, 240, c44.green, 2.6))
  parts.push(cell4DTxt(734, 250, 'fusion', 11, c44.green, 'middle', '700'))

  /* the shared ending */
  parts.push(cell4DArrow(lcx, lcy + 96, lcx, lcy + 132, c44.red, 2.6))
  parts.push(cell4DRect(230, 354, 520, 66, c44.panel, c44.red, 2.2))
  parts.push(cell4DTxt(490, 376, 'THE DIGESTIVE VACUOLE — RECYCLING', 12, c44.red, 'middle', '700'))
  parts.push(cell4DTxt(490, 396, 'polymers cut to monomers: amino acids, sugars, nucleotides cross out to the cytosol', 10.5, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(70, 386, 'residue:', 11, c44.ink, 'start', '700'))
  parts.push(cell4DTxt(70, 402, 'undigested', 10, c44.tealInk, 'start'))
  parts.push(cell4DTxt(70, 416, 'left stored', 10, c44.tealInk, 'start'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES                                                    */
/* ================================================================== */

/* S1 — the pH ladder mini with the H+ folds */
const cell4DS1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 640
  const H = 310
  const x0 = 60
  const px = (p: number): number => x0 + (p - 4) * 116
  const oy = 258
  parts.push(cell4DTxt(W / 2, 26, 'the pH ladder and its hydrogen-ion folds', 12.5, c44.ink, 'middle', '700'))
  parts.push(cell4DLine(x0, 56, x0, oy, c44.ink, 2.2))
  parts.push(cell4DLine(x0, oy, px(8) + 10, oy, c44.ink, 2.2))
  for (let p = 4; p <= 8; p++) {
    parts.push(cell4DLine(px(p), oy, px(p), oy + 7, c44.ink, 2))
    parts.push(cell4DTxt(px(p), oy + 24, 'pH ' + String(p), 10.5, c44.ink, 'middle'))
  }
  const rows = [
    { y: 92, lo: 4.5, hi: 5.0, fill: c44.orange, name: 'lysosome 4.5–5.0' },
    { y: 142, lo: 5.5, hi: 5.5, fill: c44.teal, name: 'vacuole ≈ 5.5' },
    { y: 192, lo: 7.2, hi: 7.2, fill: c44.green, name: 'cytosol 7.2' },
  ]
  for (const row of rows) {
    const bx = px(row.lo)
    const bw = Math.max(px(row.hi) - px(row.lo), 6)
    parts.push(cell4DBlock(bx, row.y - 11, bw, 22, row.fill, c44.ink, 1.8))
    parts.push(cell4DTxt(bx - 10, row.y + 4, row.name, 10.5, c44.ink, 'end', '700'))
  }
  parts.push(cell4DLine(px(4.75), 66, px(4.75), oy, c44.amber, 1.8, '5 4'))
  parts.push(cell4DTxt(px(4.75), 60, 'mid-band 4.75', 10, c44.amber, 'middle', '700'))
  parts.push(cell4DRect(px(5.9), 58, 118, 128, c44.panel, c44.green, 2))
  parts.push(cell4DTxt(px(5.9) + 59, 80, 'H⁺ folds vs cytosol', 10, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(px(5.9) + 59, 102, '4.5: ≈ 500×', 11, c44.orange, 'middle', '700'))
  parts.push(cell4DTxt(px(5.9) + 59, 124, '4.75: ≈ 280×', 11, c44.amber, 'middle', '700'))
  parts.push(cell4DTxt(px(5.9) + 59, 146, '5.5: ≈ 50×', 11, c44.tealInk, 'middle', '700'))
  parts.push(cell4DTxt(px(5.9) + 59, 168, 'one pH unit = tenfold', 9.5, c44.tealInk, 'middle'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* S2 — the latency mini: two bars */
const cell4DS2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 640
  const H = 300
  parts.push(cell4DTxt(W / 2, 26, 'the latency readout: same enzyme, two accesses', 12.5, c44.ink, 'middle', '700'))
  const bx = 90
  const by = 70
  const bh = 170
  parts.push(cell4DLine(bx, by, bx, by + bh, c44.ink, 2.2))
  parts.push(cell4DLine(bx, by + bh, bx + 470, by + bh, c44.ink, 2.2))
  parts.push(cell4DTxt(bx - 12, by + 16, 'activity', 10.5, c44.ink, 'end'))
  parts.push(cell4DBlock(bx + 70, by + 118, 92, 52, c44.amber, c44.ink, 2))
  parts.push(cell4DTxt(bx + 116, by + 108, 'intact vesicles', 11, c44.amber, 'middle', '700'))
  parts.push(cell4DTxt(bx + 116, by + 132, 'LOW', 12, c44.amber, 'middle', '700'))
  parts.push(cell4DBlock(bx + 300, by + 16, 92, 154, c44.orange, c44.ink, 2))
  parts.push(cell4DTxt(bx + 346, by + 6, 'sheared vesicles', 11, c44.orange, 'middle', '700'))
  parts.push(cell4DTxt(bx + 346, by + 32, 'FULL', 12, c44.orange, 'middle', '700'))
  parts.push(cell4DLine(bx + 210, by + 40, bx + 210, by + 130, c44.teal, 1.8, '5 4'))
  parts.push(cell4DTxt(bx + 210, by + 150, 'the gap is the', 10, c44.tealInk, 'middle'))
  parts.push(cell4DTxt(bx + 210, by + 165, 'membrane’s work', 10, c44.tealInk, 'middle'))
  parts.push(cell4DRect(80, 252, 480, 36, c44.panel, c44.green, 2))
  parts.push(cell4DTxt(320, 275, 'activity appears only when the vesicles break = LATENCY', 11.5, c44.ink, 'middle', '700'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* S3 — the turgor pair mini */
const cell4DS3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 640
  const H = 300
  parts.push(cell4DTxt(W / 2, 26, 'the turgor pair: the wall stays, the water decides', 12.5, c44.ink, 'middle', '700'))
  /* turgid */
  parts.push(cell4DRect(50, 56, 240, 160, c44.panel2, c44.green, 2.6))
  parts.push(cell4DEllipse(170, 138, 96, 58, c44.panel, c44.orange, 2.4))
  parts.push(cell4DTxt(170, 134, 'vacuole ≈ 90%', 11, c44.orange, 'middle', '700'))
  parts.push(cell4DTxt(170, 152, 'to scale', 9.5, c44.ink, 'middle'))
  parts.push(cell4DTxt(170, 48, 'TURGID — press on the wall', 11, c44.green, 'middle', '700'))
  for (let i = 0; i < 2; i++) parts.push(cell4DArrow(26, 96 + i * 30, 46, 96 + i * 30, c44.teal, 2.2))
  parts.push(cell4DTxt(24, 90, 'water in', 10, c44.tealInk, 'middle', '700'))
  /* flaccid */
  parts.push(cell4DRect(350, 56, 240, 160, c44.paper, c44.amber, 2.6))
  parts.push(cell4DEllipse(470, 138, 56, 34, c44.panel, c44.amber, 2.4))
  parts.push(cell4DTxt(470, 142, 'vacuole shrunk', 10, c44.amber, 'middle', '700'))
  parts.push(cell4DTxt(470, 48, 'FLACCID — press lost', 11, c44.amber, 'middle', '700'))
  for (let i = 0; i < 2; i++) parts.push(cell4DArrow(594, 96 + i * 30, 614, 96 + i * 30, c44.teal, 2.2))
  parts.push(cell4DTxt(614, 90, 'water out', 10, c44.tealInk, 'middle', '700'))
  parts.push(cell4DRect(60, 240, 520, 44, c44.panel, c44.green, 2))
  parts.push(cell4DTxt(320, 258, 'turgor ≈ 0.3–1 MPa (3–10 atmospheres) in the turgid cell;', 11.5, c44.ink, 'middle', '700'))
  parts.push(cell4DTxt(320, 276, 'lost, the leaf wilts — the wall never left, the water did', 10.5, c44.tealInk, 'middle'))
  return cell4DSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */


/**
 * part-cell405.ts — the part file for CELL-BIOLOGY lesson 4.5
 * "Membrane Assembly and Protein Targeting" (EXAM-GAP LANE RUN 43,
 * seat cell405, task 5-e).
 *
 * The lesson: the chapter's five stations closed into one map — how a
 * protein born at a free ribosome finds the ER. The signal hypothesis is
 * the spine: a NEW protein's N-terminus carries a signal peptide of 15–30
 * hydrophobic residues; the signal recognition particle (one 7SL RNA of
 * ~300 nucleotides + six proteins) grabs it mid-translation, pauses
 * elongation, and docks the ribosome at the ER's Sec61 translocon, where
 * synthesis resumes INTO the lumen. Then the worked spine — insulin's
 * full arithmetic: preproinsulin 110 aa, the 24-aa signal cleaved →
 * proinsulin 86 aa, the 35-residue C-peptide excised → insulin =
 * A(21) + B(30) = 51. Then the traffic: three coat families, three
 * directions — COPII buds ER→Golgi (anterograde, Sar1-GTP), COPI returns
 * Golgi→ER (retrograde, Arf1-GTP, the KDEL/KKXX retrieval run), clathrin
 * buds TGN→endosome and serves plasma-membrane endocytosis. Then the
 * docking craft — v-SNARE/t-SNARE zippering, NSF untangling the zip for
 * reuse, and the escape-and-fetch honesty of a sorting system that is
 * statistical but made honest by retrieval. Blobel's 1999 Nobel closes
 * the register.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch04-wip/
 * v-cell405.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from
 * the ch.3 exemplar renamed c45/f45, helpers prefixed cell4 so sibling
 * seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c45 = {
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
const f45 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell4 SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const cell4ER = (v: number): number => Math.round(v * 10) / 10

const cell4ETxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c45.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${cell4ER(x)}" y="${cell4ER(y)}" font-family="${f45}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell4ELine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c45.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${cell4ER(x1)}" y1="${cell4ER(y1)}" x2="${cell4ER(x2)}" y2="${cell4ER(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4EDot = (x: number, y: number, color = c45.ink, r = 3.4): string =>
  `<circle cx="${cell4ER(x)}" cy="${cell4ER(y)}" r="${r}" fill="${color}"/>`

const cell4ERing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${cell4ER(x)}" cy="${cell4ER(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4EEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${cell4ER(cx)}" cy="${cell4ER(cy)}" rx="${cell4ER(rx)}" ry="${cell4ER(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell4ERect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4EBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${cell4ER(x)}" y="${cell4ER(y)}" width="${cell4ER(w)}" height="${cell4ER(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell4EPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell4EHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${cell4ER(x1)} ${cell4ER(y1)} L ${cell4ER(x)} ${cell4ER(y)} L ${cell4ER(x2)} ${cell4ER(y2)} Z" fill="${color}"/>`
}

const cell4EArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c45.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell4ELine(x1, y1, x2, y2, color, w, dash) + cell4EHead(x2, y2, a, color, 8.5)
}

const cell4ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c45.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the signal handshake: four stages from free ribosome to lumen */
const cell4EFig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4ETxt(W / 2, 28, 'the signal handshake: four stages from a free ribosome to the ER lumen', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(W / 2, 50, 'the address rides at the N-terminus; the SRP reads it and hands the ribosome to Sec61', 11.5, c45.tealInk, 'middle'))

  const px = [40, 272, 504, 736] // panel x origins
  const pw = 204
  const py = 84
  const ph = 300

  /* panels */
  for (let i = 0; i < 4; i++) {
    parts.push(cell4ERect(px[i], py, pw, ph, i >= 2 ? c45.panel2 : c45.panel, i >= 2 ? c45.orange : c45.amber, 2))
    parts.push(cell4ERing(px[i] + 22, py + 22, 12, c45.white, c45.green, 2.2))
    parts.push(cell4ETxt(px[i] + 22, py + 27, `${i + 1}`, 13, c45.green, 'middle', '700'))
  }
  /* connector arrows between panels */
  for (let i = 0; i < 3; i++) parts.push(cell4EArrow(px[i] + pw + 4, py + 150, px[i + 1] - 4, py + 150, c45.green, 2.6))

  /* membrane bands inside panels 3 and 4: membrane at y = py+188, lumen below */
  const memY = py + 188
  for (let i = 2; i < 4; i++) {
    parts.push(cell4EBlock(px[i] + 8, memY, pw - 16, 12, c45.panel, c45.teal, 1.8))
    parts.push(cell4ETxt(px[i] + pw / 2, memY + 30, 'ER membrane', 10.5, c45.tealInk, 'middle', '700'))
    parts.push(cell4ETxt(px[i] + pw / 2, py + ph - 12, 'ER LUMEN', 11, c45.tealInk, 'middle', '700'))
  }

  /* stage 1 — free ribosome, signal emerges */
  const s1 = px[0] + pw / 2
  parts.push(cell4EEllipse(s1 - 6, py + 92, 40, 24, c45.white, c45.amber, 2.4))
  parts.push(cell4EEllipse(s1 - 6, py + 130, 30, 14, c45.white, c45.amber, 2.4))
  parts.push(cell4ETxt(s1 - 6, py + 58, 'free ribosome', 11, c45.ink, 'middle', '700'))
  parts.push(cell4EPath(`M ${s1 + 32} ${py + 84} q 14 -6 18 6 q 4 12 16 8`, c45.mid, 2.6))
  parts.push(cell4EPath(`M ${s1 + 66} ${py + 98} l 8 -7 l 8 7 l 8 -7 l 8 7`, c45.orange, 3))
  parts.push(cell4ETxt(s1, py + 190, 'signal peptide emerges —', 10.5, c45.orange, 'middle', '700'))
  parts.push(cell4ETxt(s1, py + 206, '15–30 hydrophobic residues', 10.5, c45.orange, 'middle', '700'))

  /* stage 2 — SRP binds, elongation paused */
  const s2 = px[1] + pw / 2
  parts.push(cell4EEllipse(s2 - 4, py + 96, 36, 22, c45.white, c45.amber, 2.4))
  parts.push(cell4EEllipse(s2 - 4, py + 130, 26, 13, c45.white, c45.amber, 2.4))
  parts.push(cell4EPath(`M ${s2 - 52} ${py + 88} q 40 -34 78 -6`, c45.amber, 3.4))
  parts.push(cell4EEllipse(s2 + 12, py + 66, 26, 13, c45.panel, c45.amber, 2.2))
  parts.push(cell4ETxt(s2 + 12, py + 70, 'SRP', 10.5, c45.amber, 'middle', '700'))
  parts.push(cell4ETxt(s2, py + 190, 'SRP binds — one 7SL RNA', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(s2, py + 206, '+ six proteins', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4ERect(px[1] + 34, py + 232, pw - 68, 34, c45.white, c45.red, 2))
  parts.push(cell4ETxt(px[1] + pw / 2, py + 254, 'elongation PAUSED', 11, c45.red, 'middle', '700'))

  /* stage 3 — docked at Sec61 */
  const s3 = px[2] + pw / 2
  parts.push(cell4EEllipse(s3 - 4, py + 92, 34, 20, c45.white, c45.amber, 2.4))
  parts.push(cell4EEllipse(s3 - 4, py + 122, 24, 12, c45.white, c45.amber, 2.4))
  parts.push(cell4EPath(`M ${s3 - 50} ${py + 66} q 36 -26 70 -4`, c45.amber, 3))
  parts.push(cell4EBlock(s3 - 12, memY - 26, 22, 30, c45.white, c45.green, 2.4))
  parts.push(cell4ETxt(s3, py + 58, 'ribosome docks on', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(s3, py + 74, 'the Sec61 translocon', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(px[2] + 30, memY + 54, 'Sec61', 10.5, c45.green, 'start', '700'))

  /* stage 4 — synthesis resumes into the lumen */
  const s4 = px[3] + pw / 2
  parts.push(cell4EEllipse(s4 - 4, py + 92, 34, 20, c45.white, c45.amber, 2.4))
  parts.push(cell4EEllipse(s4 - 4, py + 122, 24, 12, c45.white, c45.amber, 2.4))
  parts.push(cell4EBlock(s4 - 12, memY - 26, 22, 30, c45.white, c45.green, 2.4))
  parts.push(cell4EPath(`M ${s4 - 2} ${py + 138} L ${s4 - 2} ${memY - 28} L ${s4 - 2} ${memY + 66}`, c45.mid, 2.8))
  parts.push(cell4EArrow(s4 - 2, memY + 66, s4 - 2, memY + 88, c45.mid, 2.8))
  parts.push(cell4ERing(s4 + 26, memY + 44, 10, c45.panel, c45.orange, 2))
  parts.push(cell4ETxt(s4 + 46, memY + 48, 'signal cleaved', 9.5, c45.orange, 'start', '700'))
  parts.push(cell4ETxt(s4, py + 58, 'translation resumes', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(s4, py + 74, 'INTO the lumen', 10.5, c45.green, 'middle', '700'))

  /* the stakes line */
  parts.push(cell4ERect(40, 404, 900, 46, c45.panel, c45.green, 2))
  parts.push(cell4ETxt(W / 2, 424, 'THE RULE: a protein is targeted by a sequence it carries, not by where it happens to be made', 11.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(W / 2, 442, 'the signal peptide is the address; the SRP is the courier; Sec61 is the gate', 10.5, c45.tealInk, 'middle'))
  return cell4ESvg(W, H, o.aria, parts)
}

/* F2 — the insulin chain arithmetic ladder: 110 → 86 → 51 */
const cell4EFig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell4ETxt(W / 2, 28, 'the insulin arithmetic ladder: 110 aa in, the 51-residue hormone out', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(W / 2, 50, 'two cuts, two discarded pieces — every number verified by rebuild', 11.5, c45.tealInk, 'middle'))

  /* three ladder boxes on the left, descending */
  const lx = 60
  const lw = 400
  parts.push(cell4ERect(lx, 80, lw, 62, c45.panel, c45.amber, 2.2))
  parts.push(cell4ETxt(lx + 24, 106, 'PREPROINSULIN', 12.5, c45.ink, 'start', '700'))
  parts.push(cell4ETxt(lx + 24, 126, '110 amino acids as it leaves the ribosome', 10.5, c45.tealInk, 'start'))

  parts.push(cell4ERect(lx, 186, lw, 62, c45.panel, c45.amber, 2.2))
  parts.push(cell4ETxt(lx + 24, 212, 'PROINSULIN', 12.5, c45.ink, 'start', '700'))
  parts.push(cell4ETxt(lx + 24, 232, '86 amino acids — signal gone, chain folded', 10.5, c45.tealInk, 'start'))

  parts.push(cell4ERect(lx, 292, lw, 62, c45.panel, c45.orange, 2.2))
  parts.push(cell4ETxt(lx + 24, 318, 'INSULIN', 12.5, c45.ink, 'start', '700'))
  parts.push(cell4ETxt(lx + 24, 338, '51 residues = A(21) + B(30), two chains held by S–S bridges', 10.5, c45.tealInk, 'start'))

  /* the two cut arrows with their discarded pieces */
  parts.push(cell4EArrow(lx + lw / 2, 142, lx + lw / 2, 186, c45.red, 2.6))
  parts.push(cell4ETxt(lx + lw / 2 + 12, 158, 'cut 1 — signal peptidase', 10.5, c45.red, 'start', '700'))
  parts.push(cell4ETxt(lx + lw / 2 + 12, 174, 'removes the 24-aa signal peptide', 10, c45.tealInk, 'start'))
  parts.push(cell4ERect(lx + lw + 30, 118, 170, 44, c45.panel2, c45.red, 1.8))
  parts.push(cell4ETxt(lx + lw + 115, 136, 'discarded: 24 aa', 10.5, c45.red, 'middle', '700'))
  parts.push(cell4ETxt(lx + lw + 115, 152, 'the address, spent', 9.5, c45.tealInk, 'middle'))
  parts.push(cell4ELine(lx + lw + 4, 118, lx + lw + 30, 140, c45.red, 1.8, '4 4'))

  parts.push(cell4EArrow(lx + lw / 2, 248, lx + lw / 2, 292, c45.red, 2.6))
  parts.push(cell4ETxt(lx + lw / 2 + 12, 264, 'cut 2 — proteases in the secretory path', 10.5, c45.red, 'start', '700'))
  parts.push(cell4ETxt(lx + lw / 2 + 12, 280, 'excise the C-peptide (35 residues)', 10, c45.tealInk, 'start'))
  parts.push(cell4ERect(lx + lw + 30, 224, 170, 44, c45.panel2, c45.red, 1.8))
  parts.push(cell4ETxt(lx + lw + 115, 242, 'discarded: 35 aa', 10.5, c45.red, 'middle', '700'))
  parts.push(cell4ETxt(lx + lw + 115, 258, 'the C-peptide, excised', 9.5, c45.tealInk, 'middle'))
  parts.push(cell4ELine(lx + lw + 4, 224, lx + lw + 30, 246, c45.red, 1.8, '4 4'))

  /* the ledger card on the right */
  parts.push(cell4ERect(680, 80, 260, 274, c45.panel, c45.green, 2))
  parts.push(cell4ETxt(810, 108, 'THE CHAIN LEDGER', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(810, 140, 'cut 1:  110 − 24 = 86', 12, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(810, 166, 'cut 2:  86 − 35 = 51', 12, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(810, 192, 'hormone:  21 + 30 = 51', 12, c45.green, 'middle', '700'))
  parts.push(cell4ELine(700, 214, 920, 214, c45.sep, 1.6))
  parts.push(cell4ETxt(810, 240, 'rebuild 1:  24 + 51 + 35 = 110', 11, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(810, 264, 'rebuild 2:  21 + 30 + 35 = 86', 11, c45.tealInk, 'middle'))
  parts.push(cell4ELine(700, 284, 920, 284, c45.sep, 1.6))
  parts.push(cell4ETxt(810, 310, 'kept: 51 of 110 ≈ 46.4%', 11.5, c45.orange, 'middle', '700'))
  parts.push(cell4ETxt(810, 334, 'discarded: 24 + 35 = 59 ≈ 53.6%', 11.5, c45.amber, 'middle'))

  parts.push(cell4ERect(60, 374, 880, 40, c45.panel2, c45.orange, 2))
  parts.push(cell4ETxt(W / 2, 400, 'the exam asks the ladder both ways: forward (110 → 86 → 51) and by rebuild (24 + 51 + 35 = 110)', 11.5, c45.ink, 'middle', '700'))
  return cell4ESvg(W, H, o.aria, parts)
}

/* F3 — the three-lane traffic map */
const cell4EFig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 470
  parts.push(cell4ETxt(W / 2, 28, 'the three-lane traffic map: three coat families, three directions', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(W / 2, 50, 'COPII out of the ER, COPI back to it, clathrin down to the endosomes — no lane without its coat', 11.5, c45.tealInk, 'middle'))

  /* the stations */
  parts.push(cell4ERect(60, 96, 300, 190, c45.panel, c45.green, 2.4))
  parts.push(cell4ETxt(210, 130, 'ER — the workshop', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(210, 154, 'synthesis, folding, the Sec61 gate', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(210, 174, 'residents: KDEL (lumen)', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(210, 192, 'KKXX (membrane)', 10.5, c45.tealInk, 'middle'))

  parts.push(cell4ERect(640, 96, 300, 190, c45.panel, c45.green, 2.4))
  parts.push(cell4ETxt(790, 130, 'GOLGI — the sorting office', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(790, 154, 'cis entry, trans exit, tags in between', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(790, 174, 'dispatch desk: the TGN', 10.5, c45.tealInk, 'middle'))

  parts.push(cell4ERect(640, 346, 300, 96, c45.panel2, c45.amber, 2.4))
  parts.push(cell4ETxt(790, 380, 'ENDOSOME', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(790, 402, 'the relay to lysosomes —', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(790, 420, 'lesson 4’s destination', 10.5, c45.tealInk, 'middle'))

  parts.push(cell4ERect(60, 346, 300, 96, c45.panel2, c45.amber, 2.4))
  parts.push(cell4ETxt(210, 380, 'PLASMA MEMBRANE', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(210, 402, 'the cell’s border with the world —', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(210, 420, 'exocytosis out, endocytosis in', 10.5, c45.tealInk, 'middle'))

  /* lane 1 — COPII forward */
  parts.push(cell4EArrow(364, 136, 636, 136, c45.green, 4))
  parts.push(cell4ETxt(500, 120, 'COPII — Sar1-GTP', 11.5, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(500, 158, 'anterograde: new proteins out of the ER', 10, c45.tealInk, 'middle'))

  /* lane 2 — COPI back */
  parts.push(cell4EArrow(636, 214, 364, 214, c45.orange, 4))
  parts.push(cell4ETxt(500, 200, 'COPI — Arf1-GTP', 11.5, c45.orange, 'middle', '700'))
  parts.push(cell4ETxt(500, 238, 'retrograde: escaped residents fetched home (KDEL, KKXX)', 10, c45.tealInk, 'middle'))

  /* lane 3 — clathrin TGN → endosome */
  parts.push(cell4EArrow(790, 290, 790, 342, c45.amber, 4))
  parts.push(cell4ETxt(880, 316, 'clathrin', 11.5, c45.amber, 'middle', '700'))
  parts.push(cell4ETxt(560, 316, 'TGN → endosome: lysosomal', 10, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(560, 332, 'enzymes (M6P-tagged) and secretory cargo', 10, c45.tealInk, 'middle'))

  /* lane 4 — clathrin endocytosis: plasma membrane → endosome */
  parts.push(cell4EArrow(364, 394, 636, 394, c45.amber, 4))
  parts.push(cell4ETxt(500, 380, 'clathrin — endocytosis', 11.5, c45.amber, 'middle', '700'))
  parts.push(cell4ETxt(500, 418, 'LDL particles and receptors carried in', 10, c45.tealInk, 'middle'))

  /* the secretory exit (dashed) */
  parts.push(cell4EPath('M 660 290 L 400 330 L 368 346', c45.mid, 2.4, '6 5'))
  parts.push(cell4EHead(368, 346, 200, c45.mid, 8.5))
  parts.push(cell4ETxt(520, 300, 'exocytosis lane (uncoated vesicles out)', 10, c45.tealInk, 'middle'))

  parts.push(cell4ERect(60, 452 - 34, 880, 34, c45.panel, c45.green, 2))
  parts.push(cell4ETxt(W / 2, 438, 'THE CENSUS: 3 families × 3 directions — COPII forward, COPI back, clathrin down; every vesicle wears one', 11.5, c45.ink, 'middle', '700'))
  return cell4ESvg(W, H, o.aria, parts)
}

/* F4 — the SNARE zipper and the escape-and-fetch loop */
const cell4EFig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 440
  parts.push(cell4ETxt(W / 2, 28, 'docking craft: the SNARE zipper delivers, NSF resets, retrieval makes sorting honest', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(W / 2, 50, 'left — fusion; right — the escape-and-fetch run that polices it', 11.5, c45.tealInk, 'middle'))

  /* left panel — the zipper */
  parts.push(cell4ERect(40, 74, 450, 330, c45.panel, c45.amber, 2))
  parts.push(cell4ETxt(265, 100, 'THE ZIPPER', 12, c45.ink, 'middle', '700'))
  /* vesicle */
  parts.push(cell4EEllipse(200, 170, 72, 46, c45.panel2, c45.orange, 2.6))
  parts.push(cell4ETxt(200, 174, 'vesicle', 11, c45.orange, 'middle', '700'))
  /* v-SNAREs on the vesicle bottom */
  for (const vx of [156, 186, 216, 246]) {
    parts.push(cell4ELine(vx, 214, vx, 244, c45.orange, 3))
    parts.push(cell4ETxt(vx, 260, 'v', 10, c45.orange, 'middle', '700'))
  }
  /* target membrane */
  parts.push(cell4EBlock(70, 280, 400, 12, c45.panel, c45.teal, 1.8))
  parts.push(cell4ETxt(470 - 16, 306, 'target membrane', 10.5, c45.tealInk, 'end', '700'))
  /* t-SNAREs on the membrane */
  for (const tx of [156, 186, 216, 246]) {
    parts.push(cell4ELine(tx, 278, tx, 250, c45.green, 3))
    parts.push(cell4ETxt(tx, 244, 't', 10, c45.green, 'middle', '700'))
  }
  /* zippering arrows */
  parts.push(cell4EArrow(120, 230, 120, 260, c45.red, 2.4))
  parts.push(cell4ETxt(96, 232, 'zipper', 10, c45.red, 'middle', '700'))
  parts.push(cell4ETxt(96, 248, 'closes', 10, c45.red, 'middle', '700'))
  parts.push(cell4ETxt(330, 230, 'v-SNARE + t-SNARE', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(330, 246, 'wind together —', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(330, 262, 'membranes pulled flush', 10.5, c45.tealInk, 'middle'))
  /* fusion result */
  parts.push(cell4EArrow(200, 312, 200, 352, c45.green, 2.8))
  parts.push(cell4ETxt(200, 374, 'fusion — cargo delivered', 11, c45.green, 'middle', '700'))
  /* NSF */
  parts.push(cell4ERing(96, 360, 18, c45.white, c45.red, 2.4))
  parts.push(cell4ETxt(96, 365, 'NSF', 10, c45.red, 'middle', '700'))
  parts.push(cell4ETxt(150, 356, 'NSF untangles the zip', 10.5, c45.red, 'start', '700'))
  parts.push(cell4ETxt(150, 372, 'so the SNAREs can be used again', 10, c45.tealInk, 'start'))

  /* right panel — escape and fetch */
  parts.push(cell4ERect(510, 74, 430, 330, c45.panel2, c45.orange, 2))
  parts.push(cell4ETxt(725, 100, 'ESCAPE AND FETCH', 12, c45.ink, 'middle', '700'))
  /* ER box and Golgi box */
  parts.push(cell4ERect(540, 140, 150, 120, c45.panel, c45.green, 2.4))
  parts.push(cell4ETxt(615, 170, 'ER', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(615, 194, 'KDEL residents', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(615, 212, 'belong here', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ERect(760, 140, 150, 120, c45.panel, c45.amber, 2.4))
  parts.push(cell4ETxt(835, 170, 'GOLGI', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(835, 194, 'an escaped resident', 10.5, c45.tealInk, 'middle'))
  parts.push(cell4ETxt(835, 212, 'turns up here', 10.5, c45.tealInk, 'middle'))
  /* the escapee */
  parts.push(cell4EDot(800, 190, c45.orange, 7))
  parts.push(cell4ETxt(800, 176, 'KDEL cargo', 9.5, c45.orange, 'middle', '700'))
  /* COPI fetch arrow back */
  parts.push(cell4EArrow(756, 200, 694, 200, c45.orange, 4))
  parts.push(cell4ETxt(725, 188, 'COPI fetches', 11, c45.orange, 'middle', '700'))
  parts.push(cell4ETxt(725, 226, 'the KDEL receptor catches the escapee', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(725, 244, 'and a COPI vesicle carries it home', 10.5, c45.ink, 'middle'))
  /* honesty line */
  parts.push(cell4ELine(560, 280, 890, 280, c45.sep, 1.6))
  parts.push(cell4ETxt(725, 306, 'sorting is STATISTICAL — some residents escape every round', 11, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(725, 328, 'retrieval is what makes the system HONEST', 11, c45.green, 'middle', '700'))
  parts.push(cell4ETxt(725, 350, 'delete the tag, or block COPI, and ER residents leak away', 10.5, c45.red, 'middle'))

  parts.push(cell4ERect(40, 404, 450, 16, c45.panel, c45.amber, 1.6))
  parts.push(cell4ETxt(265, 416, 'one zip is one delivery; NSF makes the craft reusable', 10.5, c45.ink, 'middle', '700'))
  return cell4ESvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (compact diagrams inside worked solutions)         */
/* ================================================================== */

/* S1 — the insulin ladder as proportional bars */
const cell4ES1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 720
  const H = 340
  const scale = 2.4 // px per residue
  const x0 = 60
  parts.push(cell4ETxt(W / 2, 26, 'the ladder as bars: 110 → 86 → 51, pieces to scale', 12.5, c45.ink, 'middle', '700'))
  /* bar 1: 110 */
  parts.push(cell4EBlock(x0, 48, 110 * scale, 44, c45.panel, c45.green, 2))
  parts.push(cell4ETxt(x0 + 8, 74, 'preproinsulin 110', 11, c45.ink, 'start', '700'))
  /* bar 2: 86 + discarded 24 */
  parts.push(cell4EBlock(x0, 128, 86 * scale, 44, c45.panel, c45.green, 2))
  parts.push(cell4EBlock(x0 + 86 * scale, 128, 24 * scale, 44, c45.panel2, c45.red, 2))
  parts.push(cell4ETxt(x0 + 8, 154, 'proinsulin 86', 11, c45.ink, 'start', '700'))
  parts.push(cell4ETxt(x0 + 86 * scale + 10, 154, 'signal 24', 10.5, c45.red, 'start', '700'))
  /* bar 3: 51 + discarded 35 */
  parts.push(cell4EBlock(x0, 208, 51 * scale, 44, c45.panel, c45.orange, 2.2))
  parts.push(cell4EBlock(x0 + 51 * scale, 208, 35 * scale, 44, c45.panel2, c45.red, 2))
  parts.push(cell4ETxt(x0 + 8, 234, 'insulin 51 = A(21) + B(30)', 11, c45.ink, 'start', '700'))
  parts.push(cell4ETxt(x0 + 51 * scale + 10, 234, 'C-peptide 35', 10.5, c45.red, 'start', '700'))
  /* the arithmetic */
  parts.push(cell4ELine(x0, 280, x0 + 110 * scale, 280, c45.sep, 1.6))
  parts.push(cell4ETxt(x0 + 8, 306, '110 − 24 = 86;   86 − 35 = 51;   21 + 30 = 51;   24 + 51 + 35 = 110', 11.5, c45.green, 'start', '700'))
  parts.push(cell4ETxt(x0 + 8, 326, 'the discarded pieces (red) total 59 residues — more than half the precursor', 10.5, c45.tealInk, 'start'))
  return cell4ESvg(W, H, o.aria, parts)
}

/* S2 — the three-lane map, compact */
const cell4ES2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 720
  const H = 360
  parts.push(cell4ETxt(W / 2, 26, 'three lanes: predict the coat from the cargo’s direction', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4ERect(50, 56, 220, 110, c45.panel, c45.green, 2.2))
  parts.push(cell4ETxt(160, 100, 'ER', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(160, 126, 'KDEL / KKXX residents', 10, c45.tealInk, 'middle'))
  parts.push(cell4ERect(450, 56, 220, 110, c45.panel, c45.green, 2.2))
  parts.push(cell4ETxt(560, 100, 'GOLGI / TGN', 13, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(560, 126, 'the sorting office', 10, c45.tealInk, 'middle'))
  parts.push(cell4ERect(450, 250, 220, 84, c45.panel2, c45.amber, 2.2))
  parts.push(cell4ETxt(560, 286, 'ENDOSOME', 12, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(560, 308, 'relay to the lysosome', 10, c45.tealInk, 'middle'))
  parts.push(cell4ERect(50, 250, 220, 84, c45.panel2, c45.amber, 2.2))
  parts.push(cell4ETxt(160, 286, 'PLASMA MEMBRANE', 12, c45.ink, 'middle', '700'))
  parts.push(cell4ETxt(160, 308, 'endocytosis in', 10, c45.tealInk, 'middle'))
  parts.push(cell4EArrow(274, 96, 446, 96, c45.green, 3.6))
  parts.push(cell4ETxt(360, 82, 'COPII (Sar1-GTP)', 10.5, c45.green, 'middle', '700'))
  parts.push(cell4EArrow(446, 136, 274, 136, c45.orange, 3.6))
  parts.push(cell4ETxt(360, 158, 'COPI (Arf1-GTP) — fetch home', 10.5, c45.orange, 'middle', '700'))
  parts.push(cell4EArrow(560, 170, 560, 246, c45.amber, 3.6))
  parts.push(cell4ETxt(640, 200, 'clathrin', 10.5, c45.amber, 'middle', '700'))
  parts.push(cell4ETxt(640, 216, 'TGN → endosome', 10, c45.tealInk, 'middle'))
  parts.push(cell4EArrow(274, 292, 446, 292, c45.amber, 3.6))
  parts.push(cell4ETxt(360, 278, 'clathrin endocytosis', 10.5, c45.amber, 'middle', '700'))
  parts.push(cell4ETxt(W / 2, 352, 'secreted enzyme → COPII forward; escaped ER resident → COPI back; LDL at the border → clathrin in', 10.5, c45.ink, 'middle', '700'))
  return cell4ESvg(W, H, o.aria, parts)
}

/* S3 — the SNARE zipper, compact */
const cell4ES3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 720
  const H = 330
  parts.push(cell4ETxt(W / 2, 26, 'docking: v-SNAREs and t-SNAREs zipper the vesicle down', 12.5, c45.ink, 'middle', '700'))
  parts.push(cell4EEllipse(250, 120, 86, 52, c45.panel2, c45.orange, 2.6))
  parts.push(cell4ETxt(250, 124, 'vesicle', 11, c45.orange, 'middle', '700'))
  for (const vx of [204, 236, 268, 300]) parts.push(cell4ELine(vx, 170, vx, 202, c45.orange, 3))
  parts.push(cell4ETxt(348, 186, 'v-SNAREs (vesicle)', 10.5, c45.orange, 'start', '700'))
  parts.push(cell4EBlock(90, 216, 420, 12, c45.panel, c45.teal, 1.8))
  parts.push(cell4ETxt(510, 228, 'target membrane', 10.5, c45.tealInk, 'start', '700'))
  for (const tx of [204, 236, 268, 300]) parts.push(cell4ELine(tx, 214, tx, 184, c45.green, 3))
  parts.push(cell4ETxt(348, 200, 't-SNAREs (target)', 10.5, c45.green, 'start', '700'))
  parts.push(cell4EArrow(150, 190, 150, 214, c45.red, 2.4))
  parts.push(cell4ETxt(120, 196, 'zipper', 10, c45.red, 'middle', '700'))
  parts.push(cell4EArrow(250, 244, 250, 288, c45.green, 2.8))
  parts.push(cell4ETxt(250, 310, 'fusion — the membranes become one; NSF then untangles the zip for reuse', 10.5, c45.ink, 'middle', '700'))
  parts.push(cell4ERing(120, 268, 16, c45.white, c45.red, 2.4))
  parts.push(cell4ETxt(120, 273, 'NSF', 9.5, c45.red, 'middle', '700'))
  return cell4ESvg(W, H, o.aria, parts)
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
    { kind: 'figure', caption: 'The nuclear pore complex in cross-section, drawn to scale: the ~120 nm scaffold bridging the two fused membranes, the ~40 nm central channel, the cytoplasmic and nuclear rings, and the 30–50 nm perinuclear space that pours into the ER lumen. Every bracket is a pinned number.', svg: cell4AFig1({ aria: 'A cross-section of the nuclear pore complex drawn to scale. Two horizontal membranes labelled outer membrane and inner membrane are bridged by a large pore with green scaffold columns, a cytoplasmic ring on top and a nuclear ring below. Between the membranes an amber band is labelled perinuclear space thirty to fifty nanometres, and an arrow carries the label this space is the E R lumen. The central channel between the scaffold columns is marked forty nanometres with an importin cargo complex in transit. A bracket above spans the scaffold at one hundred twenty nanometres, and a census card at the bottom states the mass of one hundred twenty megadaltons equals the ribosome four point three megadaltons times twenty eight, and thirty nucleoporins times thirty four copies is about one thousand subunits.' }) },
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
    { kind: 'figure', caption: 'The import cycle ladder — five stages with labelled arrows: dock at the cytoplasmic face, transit through the ~40 nm channel, release by nuclear Ran-GTP, recycle back to the cytosol, reset by GTP hydrolysis. The return arrow closes the cycle; the cards pin the ticket, the gradient and the energy law.', svg: cell4AFig2({ aria: 'A five-stage ladder of the import cycle. Stage one, dock: cargo with its NLS meets importin alpha and importin beta at the pore cytoplasmic face. Stage two, transit: the complex crosses the forty nanometre channel. Stage three, release: nuclear Ran-G T P grabs importin beta and the cargo pops off. Stage four, recycle: Ran-G T P with importin beta rides back to the cytosol. Stage five, reset: G T P hydrolysis frees importin beta for the next cargo. A return arrow on the left closes the cycle, and three cards pin the ticket P K K K R K V, the gradient Ran-G T P inside and Ran-G D P outside, and the energy law that G T P hydrolysis resets the switch.' }) },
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
    { kind: 'figure', caption: 'The two-way traffic strip — one pore, an import lane and an export lane, cargo drawn to scale by class: ions and metabolites (dots), ~5 nm proteins (small rings), and 22–25 nm NLS-coated gold (the large ring, ticketed). The gauge card pins the two-way rate.', svg: cell4AFig3({ aria: 'A traffic diagram of one nuclear pore drawn as a vertical channel between cytoplasm on the left and nucleoplasm on the right. An orange arrow labelled import lane runs inward and a green arrow labelled export lane runs outward. Tiny amber dots represent ions and metabolites diffusing freely both ways, small teal rings represent five nanometre proteins that slip through unattended, and one large orange ring represents N L S coated gold of twenty two to twenty five nanometres that passes only with importins attached. A card at the bottom states that one pore moves traffic both ways at hundreds of events per second and that above the gauge nothing passes.' }) },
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
    { kind: 'figure', caption: 'The lamina and its fall: interphase — lamins A/C and B as the mesh under the inner membrane, chromatin loops moored at attachment sites; mitosis — phosphorylated lamins dissolve the mesh, the envelope fragments merge with the ER, and reassembly rebuilds the wall from ER membranes around the daughter chromatin.', svg: cell4AFig4({ aria: 'A two-panel figure. Left panel, interphase: an ellipse for the nucleus with pore rings studding its envelope, an amber dashed mesh just inside labelled nuclear lamina, lamins A C and B, and teal chromatin loops anchored to it at orange attachment sites. Right panel, mitosis: broken amber dashes for the dissolved mesh, small vesicles drifting to the E R, a spindle of green lines with red chromosome shapes, and a caption stating that dephosphorylation lets E R membranes wrap the daughter chromatin, pores re insert and the lamina re knits.' }) },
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
              figures: [{ caption: 'The mass contrast, drawn as bars: the 4.3 MDa ribosome against the ~120 MDa pore — the ×28 factor that prices the gate.', svg: cell4AS1({ aria: 'A bar diagram of the mass contrast: a short amber bar labelled eighty S ribosome four point three megadaltons, a long orange bar labelled nuclear pore complex one hundred twenty megadaltons, a red arrow marked times twenty eight, and a caption reading four point three times twenty eight equals one hundred twenty point four megadaltons, the mass contrast recomputed.' }) }],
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
              figures: [{ caption: 'The subunit census, drawn as a grid: 30 types × 34 copies of dots — 1,020 parts, rounded honestly to ~1,000 because the “~” lives on the inputs.', svg: cell4AS4({ aria: 'A grid of thirty columns and thirty four rows of tiny dots, one dot per nucleoporin copy, beside a counting card reading about thirty types times about thirty four copies equals one thousand twenty subunits, about one thousand, the honest hedge, with a note that the error bars bracket nine hundred fifty two to one thousand eighty eight.' }) }],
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
              figures: [{ caption: 'The clearance ruler: a 25 nm cargo circle inside the 40 nm channel rails — (40 − 25) ÷ 2 = 7.5 nm of slack per side, priced honestly.', svg: cell4AS2({ aria: 'A clearance ruler: two green channel rails forty nanometres apart, an orange cargo circle twenty five nanometres across centred between them, teal clearance arrows of seven point five nanometres on each side, and a caption computing forty minus twenty five divided by two equals seven point five nanometres per side.' }) }],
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
              figures: [{ caption: 'The Ran-gradient cycle: Ran-GTP loaded inside (RanGEF on chromatin), Ran-GDP outside (RanGAP), with import riding in on one state and export returning on the other.', svg: cell4AS3({ aria: 'A two-compartment diagram: a teal cytosol box with small rings labelled Ran-G D P high, hydrolysis done, and an orange nucleus box with larger rings labelled Ran-G T P high, loaded and waiting, a green pore between them, an orange import arrow inward and a teal export arrow outward, with a caption that the gradient ratchets both lanes and the pore never spends A T P.' }) }],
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
      svg: cell4BFig1({ aria: 'A city-map diagram of the endoplasmic reticulum: a nucleus ring with amber pore dots labelled as the envelope outer membrane, the northern face; a rough quarter panel with three green studded cisternae carrying orange ribosome dots and a note naming the translocon Sec61 priced in lesson four point five; a smooth quarter panel with two orange tubule curves and three badges reading lipid, P450 and calcium; and a sarcoplasmic reticulum district on the right showing a myofibril band, a reservoir tank with lumen about one hundred micromolar free calcium above a cytosolic floor of about zero point one micromolar, and the thousand-fold ladder note.' }),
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
      svg: cell4BFig2({ aria: 'A log-scale ladder chart with a molar axis from ten to the minus eighth to ten to the minus third molar; a short orange bar reaching the first decade labelled resting cytosol zero point one micromolar the floor, a tall green bar reaching the fourth decade labelled SR lumen one hundred micromolar the ceiling, a dashed amber trigger line at ten to the minus sixth molar, a green SERCA arrow climbing between the bars labelled one ATP per two calcium ions, and a red release arrow labelled milliseconds.' }),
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
      svg: cell4BFig3({ aria: 'A bilayer cross-section between a cytosol band above and an ER lumen band below; rows of orange head groups with amber tails meet at a dashed midline, three red-ringed new lipids sit only in the upper cytosolic leaflet with an arrow noting that all new lipids land here, a green flippase pump straddles the membrane with a curved arrow flipping one lipid to the lower leaflet, and three side cards compare the ATP driven one way selective flippase, the ATP free two way scramblase, and the failure case where the bilayer buckles toward the cytosol.' }),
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
      svg: cell4BFig4({ aria: 'A four station detox flow: a hydrophobic drug box noting it soaks into every membrane, an arrow to the P450 station with a heme ring labelled oxidase adding hydroxyl groups, an arrow to a hydroxylated box noting the product is now polar and water accepted, an arrow to an excretable box noting the kidney exit; below, a red grapefruit trap card explaining CYP3A4 blockage raising blood drug levels, and a side card naming the fifty seven gene superfamily with CYP3A4 parsed as family three subfamily A gene four.' }),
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
              figures: [{ caption: 'The register drawn as bars: the ER’s bar above 50 of 100 units, the plasma membrane’s bar at ~5–10 — the fivefold edge made visible.', svg: cell4BS1({ aria: 'A bar diagram with a long green bar labelled ER more than fifty of the hundred units, a short orange bar labelled plasma membrane about five to ten units, a caption that the ER outweighs it at least fivefold, and a footnote that rivals combined hold under fifty — the dominance is arithmetic.' }) }],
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
              figures: [{ caption: 'The ladder in three moves: floor 10⁻⁷ M, ×1,000, ceiling 10⁻⁴ M — with the trigger tenfold above the floor.', svg: cell4BS2({ aria: 'A ladder diagram with an orange floor box reading zero point one micromolar, ten to the minus seventh molar, an amber arrow times one thousand spanning three decades, a green ceiling box reading one hundred micromolar, ten to the minus fourth molar, a dashed trigger line at one micromolar ten to the minus sixth molar, and a band pricing SERCA at one ATP per two calcium ions.' }) }],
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
              figures: [{ caption: 'The books, drawn: new lipids (ringed) on the cytosolic leaflet only, the flippase arrow carrying ~1% across, the equilibration hedged at minutes scale.', svg: cell4BS3({ aria: 'A small bilayer sketch with two rows of head groups labelled cytosolic and luminal, two red ringed new lipids sitting only on the cytosolic row, a green flippase arrow carrying one lipid across, and captions stating one new lipid per hundred existing per turnover, one percent flipped across, and a minutes scale half life hedged honestly.' }) }],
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

export const lessonCell403: Lesson = {
  id: 'cell-the-golgis-sorting-craft',
  number: '4.3',
  title: 'The Golgi’s Sorting Craft',
  concepts: [
    'cis face',
    'trans face',
    'cisternae',
    'N-linked glycosylation',
    'O-linked glycosylation',
    'mannose-6-phosphate',
    'I-cell disease',
    'vesicular transport',
  ],
  objectives: [
    'Read the Golgi as a post office: entry at the cis face, exit at the trans face, and the sugar-writers stamping every departing protein’s address in between',
    'Recompute the en-bloc sugar census: Glc3Man9GlcNAc2 = 3 glucose + 9 mannose + 2 N-acetylglucosamine = 14 sugars, transferred whole onto an Asn of the N-X-S/T sequon in the ER',
    'Walk the station ladder and name the residents: cis mannosidase I, medial GlcNAc-transferase I, trans galactosyltransferase and sialyltransferase, with the TGN’s M6P-receptor read',
    'Distinguish the two glycosylation crafts: N-linked begins en bloc in the ER and is edited by the Golgi; O-linked is Golgi-only, built sugar by sugar onto Ser/Thr',
    'Trace the M6P address law — tag written in the cis Golgi by GlcNAc phosphotransferase, read at the TGN — and predict the whole I-cell disease phenotype (mucolipidosis II) from the missing writer',
    'State the stack’s geometry honestly: 4–8 cisternae, cisternal maturation versus vesicular shuttle both named, and the KDEL retrieval loop that fetches escaped ER residents home',
  ],
  prerequisites: ['cell-the-two-faces-of-the-er'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening                                                           */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Lesson 4.2 left the endoplasmic reticulum at its most industrious: the rough ER threading proteins through the Sec61 translocon into the lumen, the smooth ER manufacturing lipids, the ER lumen stockpiling calcium. But nothing the ER builds is yet addressed. A freshly made lysosomal enzyme, a membrane receptor, a secreted hormone — all emerge from the ER looking identical to the sorting machinery: folded, checked, cargo. The cell’s next organ exists to answer one question about every single one of them: where do you go? That organ is the Golgi apparatus, and its answer is written in sugar. This lesson is about the writing.',
    },
    {
      kind: 'para',
      text: 'Hold the post-office register in mind throughout. A parcel enters the sorting depot at one dock and leaves from another; in between, clerks stamp addresses onto it. The Golgi is that depot. Cargo enters at the CIS face — the side facing the ER — and exits at the TRANS face, where the trans-Golgi network, the TGN, launches the outgoing vesicles. CIS plus TRANS: those are the two faces, and everything in this lesson happens between them. In between the faces, the clerks are enzymes that remodel the sugar trees every N-linked glycoprotein already carries — trimming some sugars, adding others — until the finished tree IS the address. Mannose-6-phosphate on a lysosomal enzyme is the book’s canonical stamp, and its absence is I-cell disease, one of the great exam questions in cell biology.',
    },
    {
      kind: 'para',
      text: 'The route, in seven movements: the stack’s own geometry — four to eight cisternae, two rival models of how cargo crosses them, both named honestly; the N-linked sugar census, the lesson’s spine — the fourteen-sugar tree built en bloc in the ER and then edited station by station; the O-linked craft, which is Golgi-only and built sugar by sugar; the M6P tag and the I-cell disaster that follows its loss; the station walk, the enzyme-residency ladder from cis mannosidase I to the sialyltransferases, with the KDEL retrieval loop riding alongside; three worked illustrations that turn each register into arithmetic; and the exam corner with the full drill.',
    },

    /* ================================================================ */
    /* 1. the stack's geometry                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'The Stack’s Geometry: Two Faces and Four to Eight Rungs' },
    {
      kind: 'para',
      text: 'Under the electron microscope the Golgi is unmistakable: a pile of flattened membrane sacs, like a stack of pancakes pressed slightly out of round. Each sac is a cisterna (plural: cisternae), a thin lumen enclosed by one membrane, and the whole pile is the Golgi stack. The count matters and is examinable: a typical mammalian stack carries four to eight cisternae. Not one, not twenty — the pile is deep enough to host several distinct processing compartments and shallow enough that cargo crosses it in minutes. Cells that secrete heavily — plasma cells, pancreatic acinar cells — pack their cytoplasm with multiple large stacks; the architecture scales with the workload.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Golgi stack, its two faces, and the cisternae between',
      text: 'The GOLGI APPARATUS is said to be a polarised stack of flattened membrane cisternae if and only if it presents two distinct faces to the cytoplasm: the CIS face, the entry side, oriented toward the ER, which receives vesicular cargo arriving from the ERGIC; and the TRANS face, the exit side, which carries the trans-Golgi network (TGN), the tubular network from which outbound vesicles bud toward the lysosome, the plasma membrane and beyond. Thus: entry at cis, exit at trans — and between the 4–8 cisternae of a typical mammalian stack, the sugar-writers edit every N-linked tree that passes.',
    },
    {
      kind: 'figure',
      caption: 'The post-office register: the ER hands raw cargo to COPII ferries, the stack receives it at the CIS face, the sugar-writers stamp the address in between, and the TRANS face launches the addressed export. A typical mammalian stack carries 4–8 cisternae; COPI runs the reverse lane, Golgi → ER.',
      svg: cell4CFig4({ aria: 'A Golgi stack panorama: an ellipse labelled E R at the left hands cargo through amber rings labelled II to a pile of four curved cisternae labelled cisterna one to four, entered at the C I S face and exited at the T R A N S face, with export vesicles leaving to the right toward either the lysosome or the surface, and a band above the stack reading in between the sugar writers stamp every departing protein address, plus a note that C O P I runs the reverse retrieval lane Golgi to E R.' }),
    },
    {
      kind: 'para',
      text: 'The two faces are not cosmetic — they are the poles of the whole machine. The cis face is where cargo arrives, carried from the ER by COPII-coated vesicles that fuse first into the ERGIC (the ER–Golgi intermediate compartment) and then deliver to the cis cisterna. The trans face is where cargo leaves, from the TGN, whose vesicles carry three addresses in this chapter’s scope: to the lysosome (the M6P-tagged enzymes of this lesson), to the plasma membrane (the default export lane), and back toward the ER (the retrieval lane, COPI-coated, which carries escaped ER residents home — the KDEL loop of the station-walk section). Between entry and exit, the cargo is not simply stored: it is chemically rewritten, rung by rung, by the resident enzymes of the middle of the stack.',
    },
    {
      kind: 'para',
      text: 'How does cargo actually cross the pile? Two models compete, and honest textbooks name both. The cisternal maturation model says the stack itself flows: new cis cisternae form at the entry side, and each cisterna ages forward through the stack, carrying its cargo inside it while its resident enzymes are swapped in and out by retrograde vesicles — a cis cisterna becomes medial, then trans, then fragments away at the far face. The vesicular shuttle model says the cisternae are fixed and the cargo moves: little vesicles bud from one cisterna and carry cargo forward to the next, while the enzymes stay resident. The evidence is split, and the split is examinable. Maturation’s banner exhibit: giant cargo — collagen rods and scale-like protein assemblies too large to fit in shuttle vesicles — has been watched sitting INSIDE cisternae at mid-stack positions, exactly where maturation says they should be. Shuttle’s banner exhibit: vesicles carrying enzymes between cisternae are seen, and some fast-moving proteins outpace any cisterna’s ageing. The modern synthesis is that both run at once — maturation as the bulk flow, vesicles as the fine-tuning — but when an exam asks for the models, name both with their exhibits.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Golgi stack', def: 'the pile of 4–8 flattened cisternae (typical mammalian count) that forms the Golgi apparatus; the stack is polarised — a cis entry face toward the ER and a trans exit face carrying the TGN.' },
        { term: 'Cisterna', def: 'one flattened sac of the stack: a single membrane enclosing a thin lumen. Each cisterna hosts a distinct set of resident processing enzymes — the rungs of the sorting ladder.' },
        { term: 'Cis face', def: 'the stack’s entry pole, facing the ER: cargo arrives here from the ERGIC, and the first edits — including the writing of the M6P tag — happen at or near this face.' },
        { term: 'Trans face', def: 'the stack’s exit pole: the trans-Golgi network (TGN) spreads from it and buds the outbound vesicles that carry addressed cargo to the lysosome, the membrane or the outside.' },
        { term: 'Cisternal maturation', def: 'the model in which the cisternae themselves age and move: a cisterna is born at the cis side and matures forward through the stack, exchanging enzymes by retrograde vesicles while its cargo rides inside.' },
        { term: 'Vesicular shuttle', def: 'the rival model in which the cisternae are fixed compartments and small vesicles carry cargo forward from rung to rung; the evidence is split between the two models, and both are named.' },
        { term: 'ERGIC', def: 'the ER–Golgi intermediate compartment: the way-station between the ER and the cis face where COPII vesicles fuse before delivering cargo into the stack.' },
      ],
    },

    /* ================================================================ */
    /* 2. the N-linked sugar census                                      */
    /* ================================================================ */
    { kind: 'heading', text: 'The N-Linked Sugar Census: Fourteen Sugars, Built En Bloc' },
    {
      kind: 'para',
      text: 'Here is the lesson’s spine, and the cell biology exam’s favourite piece of bookkeeping. When a protein crosses into the ER lumen, its sugar tree — its first glycosylation — is NOT added sugar by sugar. Instead, the ER assembles the entire tree in advance, sugar by sugar, on a lipid carrier embedded in the ER membrane (dolichol phosphate), and then transfers the WHOLE tree in a single enzymatic cut onto an asparagine side chain of the growing protein. The transfer is called en bloc — wholesale, in one block. And the tree has an exact census, worth memorising to the sugar: Glc3Man9GlcNAc2. Three glucose. Nine mannose. Two N-acetylglucosamine. Three plus nine plus two: fourteen sugars, assembled whole, transferred whole.',
    },
    {
      kind: 'para',
      text: 'The census has a grammar. The two N-acetylglucosamine residues sit at the base — the first is the one covalently bolted to the asparagine, and it is the N of N-linked: the bond is N-linked because the first sugar binds the AMINO group of an asparagine side chain, not the hydroxyl of a serine or threonine (that second bond type is O-linked, the craft of the next section). The nine mannoses form the trunk and the three branches — mannose is the tree’s timber, nine of the fourteen sugars. The three glucoses sit at the branch tips, and they are not decoration: the ER’s folding machinery reads them. The calnexin–calreticulin cycle of lesson 4.2 grips the monoglucosylated tree by its one remaining glucose to hold the protein in the folding queue; when the tree loses its last glucose, the protein is released as folded. The 14-sugar tree is therefore both an address form AND a quality-control ticket, and its census is printed at every exam board that touches this material.',
    },
    {
      kind: 'derivation',
      title: 'The en-bloc census: why Glc3Man9GlcNAc2 totals fourteen',
      statement: 'The lipid-linked precursor assembled in the ER carries 3 glucose, 9 mannose and 2 N-acetylglucosamine residues. Show the census sums to 14 and account for each family.',
      steps: [
        {
          label: 'Write the three families',
          formula: 'G = 3 \\text{ (glucose)}, \\quad M = 9 \\text{ (mannose)}, \\quad N = 2 \\text{ (N-acetylglucosamine)}',
          explanation: 'The precursor’s name spells the counts in order: Glc3Man9GlcNAc2. Read the subscripts — they are the census.',
        },
        {
          label: 'Sum the families',
          formula: 'G + M + N = 3 + 9 + 2 = 14',
          explanation: 'Fourteen sugars in the whole tree. The order 3 + 9 + 2 is the name’s order; the sum is the pinned number.',
        },
        {
          label: 'Check the base and the anchor',
          formula: 'N = 2 \\Rightarrow \\text{GlcNAc–GlcNAc base bolted to Asn (N-X-S/T)}',
          explanation: 'The second GlcNAc carries the first mannose; the FIRST GlcNAc is the residue joined to the asparagine side chain of the N-X-S/T sequon. The N in N-linked is that nitrogen bond.',
        },
        {
          label: 'Check the timber and the tips',
          formula: 'M = 9 \\Rightarrow \\text{trunk + three branches}; \\quad G = 3 \\Rightarrow \\text{terminal glucose caps}',
          explanation: 'Nine mannoses build the trunk and three branches; three glucoses cap the tips, and the ER’s calnexin–calreticulin folding cycle reads those caps. Quality control and addressing share one tree.',
        },
        {
          label: 'State the transfer',
          formula: '\\text{dolichol carrier} \\xrightarrow{\\text{one cut}} \\text{Asn of the nascent protein}',
          explanation: 'En bloc: the oligosaccharyltransferase complex clips the whole 14-sugar tree off the lipid carrier and onto the asparagine in one reaction, while the protein is still threading through the translocon.',
        },
      ],
      result: 'The census: $3 + 9 + 2 = 14$ sugars — Glc3Man9GlcNAc2 — built on a dolichol carrier in the ER and transferred en bloc onto an Asn of the N-X-S/T sequon.',
    },
    {
      kind: 'figure',
      caption: 'The 14-sugar en-bloc tree, drawn and counted: the GlcNAc–GlcNAc base bolted to the Asn anchor, nine mannoses as trunk and three branches, three glucose caps at the tips (the caps the ER folding machinery reads). The bar inset prices the 3/9/2 census; the sum is 14.',
      svg: cell4CFig1({ aria: 'A labelled diagram of the fourteen sugar en bloc tree: an Asn anchor box at the bottom joins two ring nodes labelled N for N-acetylglucosamine, then a trunk and three branches of mannose rings labelled M, capped by three glucose rings labelled G at the top; a bar inset on the right shows three bars, mannose nine, glucose three, GlcNAc two, and reads three plus nine plus two equals fourteen sugars; a card notes the whole tree is transferred in one cut and the Golgi then edits it station by station.' }),
    },
    {
      kind: 'para',
      text: 'The sequon deserves its own sentence, because it is the code the tree lands on. An N-linked tree can only be attached at an asparagine that sits in the three-residue sequence N-X-S/T — asparagine, any residue X (with proline the one exception), then serine or threonine. The sequon is necessary but not sufficient: many sequons in a protein stay unglycosylated, because the tree lands only where the machinery can reach the site while the protein is still threading into the lumen. But no sequon, no N-linked tree — the rule holds absolutely, and examiners like asking which residue carries the sugar (asparagine, always, for N-linked) and what the local sequence must read (N, then any-but-Pro, then S or T).',
    },
    {
      kind: 'para',
      text: 'And then the editing begins — because the ER’s 14-sugar tree is a draft, not the final address. The Golgi’s job is to take that standard draft and rewrite it into one of the dozens of finished forms that distinguish a lysosomal enzyme from a blood protein from a membrane receptor. The rewrite runs station by station down the stack: mannosidases in the cis region trim mannoses off; GlcNAc-transferases in the medial region add N-acetylglucosamine; galactosyltransferases and sialyltransferases near the trans face add galactose and then sialic acid, the tree’s terminal sugar. The sequential-processing register below is the lesson’s census table — every enzyme, its station, its move, and what the cargo gains.',
    },
    {
      kind: 'table',
      caption: 'The sequential-processing register: the N-linked draft (Glc3Man9GlcNAc2, 14 sugars) is edited station by station as cargo crosses the stack. Enzyme names and stations are the exam’s expectation.',
      head: ['Station', 'Resident enzymes', 'The move', 'What the tree gains'],
      rows: [
        ['CIS Golgi', 'mannosidase I', 'trims 3 mannose residues off the 14-sugar draft', 'an 11-sugar Man5 tree, ready for complex branching'],
        ['Medial cisternae', 'GlcNAc-transferase I', 'adds the first GlcNAc to a branch — the commit step', 'the complex-type tree is committed; more GlcNAc can follow'],
        ['Medial / trans cisternae', 'mannosidase II, further GlcNAc-transferases', 'trims 2 more mannose, extends the branches', 'a branched, GlcNAc-decorated scaffold'],
        ['Trans cisternae', 'galactosyltransferase', 'adds galactose to the branch tips', 'galactose-terminated branches'],
        ['Trans / TGN', 'sialyltransferase', 'caps the tips with sialic acid — the terminal sugar', 'the finished, negatively charged, addressed tree'],
        ['CIS Golgi (special lane)', 'GlcNAc phosphotransferase', 'stamps mannose-6-phosphate onto lysosomal enzymes only', 'the M6P address — the tag the TGN receptor reads'],
      ],
    },
    {
      kind: 'formula',
      name: 'The en-bloc census',
      latex: '\\text{Glc}_3\\text{Man}_9\\text{GlcNAc}_2 = 3 + 9 + 2 = 14 \\text{ sugars, transferred in one cut onto Asn (N-X-S/T)}',
      note: 'The ER builds the whole tree on a dolichol carrier; the Golgi edits the draft into the final address. The census 3 + 9 + 2 = 14 is the lesson’s pinned number.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a draft-and-edit system instead of writing the address directly?',
      text: 'Because one upstream builder can then serve every downstream address. The ER threads thousands of different proteins through the same translocon; if each needed its own bespoke sugar-writing while it emerged, the ER would need to know every destination in advance. Instead the ER stamps ONE standard 14-sugar draft on everything with a sequon, and the Golgi — the dedicated sorting organ — edits each draft into its destination. Standardisation upstream, customisation downstream: the same division of labour a post office runs, and the reason the Golgi, not the ER, is called the cell’s sorting organelle.',
    },

    /* ================================================================ */
    /* 3. O-linked craft                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The O-Linked Craft: Golgi-Only, Sugar by Sugar' },
    {
      kind: 'para',
      text: 'N-linked glycosylation has a first act in the ER. Its sibling has none. O-linked glycosylation — the O standing for the oxygen of the bond — happens ENTIRELY in the Golgi, sugar by sugar, with no en-bloc precursor and no ER involvement at all. The first sugar (usually N-acetylgalactosamine) is bolted directly onto the hydroxyl oxygen of a serine or threonine side chain by a Golgi-resident transferase, and subsequent sugars are added one at a time, each enzyme passing its product to the next. The contrast with the N-linked craft is the exam’s favourite table: N-linked starts in the ER en bloc onto Asn of N-X-S/T; O-linked is Golgi-only, stepwise, onto Ser/Thr. Two classes, two attachment chemistries, two entirely different build plans.',
    },
    {
      kind: 'para',
      text: 'The O-linked craft’s showcase products are the mucins — the enormously long, densely O-glycosylated proteins that form the slippery, protective mucus coats of the gut, airway and other wet epithelia. A mucin carries hundreds of O-linked trees per molecule, each a few sugars long, and the sheer density of trees both hydrates the protein (sugars are water magnets) and shields it from digestive proteases (a protease must climb past a forest of sugar before it can cut). Mucus, saliva and the protective coatings of the body’s inner surfaces are O-linked glycosylation made visible. The Ser/Thr anchoring matters too: because serines and threonines are common, O-linked sites are NOT dictated by a crisp three-residue code like N-X-S/T — there is no strict sequon for O-linked, which is exactly why the exam contrasts the two crafts by their codes as well as their organs.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'O-linked glycosylation', def: 'the Golgi-only craft: sugars added one at a time onto the hydroxyl oxygen of Ser or Thr side chains — no en-bloc precursor, no ER act, no strict sequon. The mucins’ mucus is its showcase.' },
        { term: 'N-linked glycosylation', def: 'the two-act craft: the ER builds the 14-sugar tree Glc3Man9GlcNAc2 en bloc and transfers it onto an Asn of the N-X-S/T sequon; the Golgi edits the draft into the final address.' },
        { term: 'Sequon (N-X-S/T)', def: 'the three-residue code marking a legal N-linked site: Asn, then any residue except proline, then Ser or Thr. Necessary, not sufficient — the tree lands only where the threading machinery can reach.' },
        { term: 'Dolichol phosphate', def: 'the lipid carrier embedded in the ER membrane on which the 14-sugar tree is assembled sugar by sugar before the one-cut en-bloc transfer.' },
        { term: 'Mucin', def: 'a very large, heavily O-glycosylated protein whose hundreds of small sugar trees hydrate it into mucus and shield its peptide chain from proteases — the gut’s and airway’s slippery armour.' },
        { term: 'Sialic acid', def: 'the terminal, negatively charged sugar the trans-face sialyltransferases cap onto finished N-linked trees — the last sugar added, and the signature of a completed address.' },
      ],
    },

    /* ================================================================ */
    /* 4. the M6P tag and I-cell disease                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The M6P Tag and I-Cell Disease: One Missing Writer' },
    {
      kind: 'para',
      text: 'Now the register’s centrepiece — the address that makes the Golgi a sorting office rather than a sugar factory. Lysosomal enzymes are soluble proteins: synthesised in the ER like any secreted protein, they enter the lumen with the same 14-sugar draft as everything else. Nothing about their peptide chains says lysosome. Their destination is written entirely as a post-translational edit: in the CIS Golgi, an enzyme called GlcNAc phosphotransferase recognises a folded signal patch on the lysosomal hydrolase and stamps mannose-6-phosphate — M6P — onto one or more of the tree’s mannoses. That phosphate is the entire address. Deeper in the stack, at the trans-Golgi network, membrane-spanning M6P receptors protrude into the lumen, bind the tag, and package the enzyme into clathrin-coated vesicles bound for the endosome-lysosome line. The logic is a two-key system: the WRITER at the cis face, the READER at the TGN.',
    },
    {
      kind: 'figure',
      caption: 'The M6P decision tree: a lysosomal enzyme arrives at the cis Golgi; GlcNAc phosphotransferase (the address writer) stamps M6P onto its tree; the M6P receptor (the reader) catches the tag at the TGN and ships the enzyme to the lysosome. If the writer is missing — I-cell disease — every enzyme leaves untagged through the default secretory exit, and the lysosomes starve.',
      svg: cell4CFig2({ aria: 'The M6P decision tree as a flowchart: a box labelled a lysosomal enzyme arrives from the E R at the C I S Golgi leads to the writer box G N GlcNAc phosphotransferase recognises a signal patch and writes M6P onto the tree; the tagged branch goes green through M6P receptor reads it at the T G N to the L Y S O S O M E; the untagged branch drops red to a box reading default secretory exit, enzymes are secreted from the cell; a red card labels I-cell disease mucolipidosis two: no writer, every enzyme untagged, lysosomes starve; a bottom rail states the address law, tag written goes to the lysosome, no tag goes to secretion, the default is export.' }),
    },
    {
      kind: 'para',
      text: 'The reason the system uses a signal PATCH rather than a sequence tag is worth one paragraph, because IBO examiners love the distinction. The phosphotransferase cannot read the enzyme’s primary sequence — lysosomal enzymes share no common peptide motif. Instead the enzyme’s finished 3D fold brings residues from distant parts of the chain together into a conformational patch that the writer recognises. This has two consequences. First, only properly folded lysosomal enzymes get tagged: an unfolded or misfolded hydrolase exposes the wrong geometry and fails the address check — folding proofreading and addressing are coupled. Second, the patch lives on the PROTEIN while the ADDRESS lives on the SUGAR: the protein’s patch selects it, the writer stamps the tree, and the sugar carries the address onward. Two molecules, two roles, one collaboration.',
    },
    {
      kind: 'para',
      text: 'And when the writer itself is missing, the entire register collapses in one specific, predictable, examinable way. I-cell disease — clinically, mucolipidosis II — is an inherited deficiency of GlcNAc phosphotransferase. Walk the logic forward and the phenotype writes itself: no writer, so NO lysosomal enzyme gets the M6P tag; no tag, so the TGN receptors have nothing to bind; nothing bound, so every lysosomal enzyme defaults through the secretory export lane and is SECRETED from the cell; secreted enzymes never reach lysosomes, so the lysosomes fill instead with undegraded material — the inclusion bodies that give the disease its name (the patient’s fibroblasts are stippled with granular inclusions, the I of I-cell); and the debris accumulates until bones, joints, heart and development fail, severely, in early childhood. Meanwhile the secreted enzymes sit at abnormally high levels in the plasma — the diagnostic clue. One missing writer, and every hydrolase the cell carefully builds is mailed to the outside world.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The exam’s favourite trap: the tag is on the SUGAR, and the writer is the enzyme that is missing',
      text: 'Three confusions to kill on sight. (1) I-cell disease is NOT a defect in the M6P receptor — the receptors are present and waiting; the WRITER (GlcNAc phosphotransferase) is what is missing, so the receptors are left idle. (2) The M6P address is carried on the SUGAR TREE (on mannose residues), not on the peptide — the peptide contributes only the signal patch that lets the writer SELECT the enzyme. (3) The default lane is SECRETION: an untagged lysosomal enzyme is not destroyed and not stranded in the Golgi — it ships out of the cell, which is why plasma enzyme levels RISE while lysosomes starve. Say all three correctly and the I-cell question is free marks.',
    },

    /* ================================================================ */
    /* 5. the station walk                                               */
    /* ================================================================ */
    { kind: 'heading', text: 'The Station Walk: Enzyme Residency and the KDEL Retrieval Loop' },
    {
      kind: 'para',
      text: 'Assemble the register’s pieces into the walk a protein actually takes. Cargo arrives at the cis face carrying the ER’s 14-sugar draft. At the cis station, mannosidase I trims three mannoses — the draft drops from 14 sugars to 11. At the medial station, GlcNAc-transferase I adds the first N-acetylglucosamine onto a trimmed branch — the commit step that converts the tree from high-mannose type to complex type; mannosidase II and further transferases extend it. At the trans station, galactosyltransferase adds galactose to the tips, and sialyltransferase caps them with sialic acid — the terminal sugar, the signature of a finished address. Four named enzymes, three stations, one walk. The residency map below is the lesson’s ladder, and naming who lives on which rung is a standing exam request.',
    },
    {
      kind: 'figure',
      caption: 'The station ladder: cargo flows cis → trans while the resident enzymes act in fixed order — mannosidase I at cis, GlcNAc-transferase I at medial, galactosyltransferase and sialyltransferase at trans, with the TGN’s M6P-receptor read as the final sorting act. The side card names the two traffic models; the retrieval card shows the KDEL loop.',
      svg: cell4CFig3({ aria: 'A four slab ladder with cargo flowing upward from the bottom: C I S with mannosidase one trimming three mannose off the fourteen sugar tree, M E D I A L with GlcNAc-transferase one adding the first GlcNAc as the complex tree commit, T R A N S with galactosyltransferase adding galactose to branch tips, and T G N with sialyltransferase capping with sialic acid and the M6P receptor sorting tagged enzymes to the lysosome; a side card names the two models, cisternal maturation and vesicular shuttle, and a retrieval card describes the K D E L loop fetching escaped E R residents back in C O P I vesicles.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the stations stay in order — and what keeps ER residents from getting lost',
      text: 'The station order is enforced by residency: each transferase is retained in its own cisterna (by the length and composition of its membrane-spanning region and by oligomerisation with its neighbours), so cargo must physically move to meet the next enzyme — the enzymes do not chase the cargo. But the system also runs a recovery lane: ER residents that wander into the Golgi with the outbound flow carry the C-terminal tetrapeptide KDEL, a receptor in the cis Golgi and the ERGIC catches the tag, and COPI-coated vesicles ferry the escapee BACK to the ER. KDEL is the retrieval tag of lesson 4.5, named here because it lives on this traffic map: the Golgi’s exit lanes are one-way for cargo that means to leave, and two-way for residents that strayed. Quality control, not exile.',
    },
    {
      kind: 'para',
      text: 'Two further residency facts complete the walk. The TGN’s own resident set includes the M6P receptors — membrane proteins whose lumenal domain binds the tag and whose cytoplasmic tail recruits the clathrin coat — so the final sorting act is itself a residency decision, made at the last rung. And the retrograde lane is busy in BOTH directions: COPI vesicles not only carry KDEL escapees home but also recycle the residency enzymes themselves backward between rungs — the traffic that cisternal maturation needs to swap each cisterna’s enzyme set as it ages. The stack’s order is maintained by the same vesicles that threaten to dissolve it, which is the quiet elegance of the whole design.',
    },

    /* ================================================================ */
    /* 6. the stack arithmetic derivation                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations: Turning the Registers into Arithmetic' },
    {
      kind: 'para',
      text: 'The three registers of this lesson — the sugar census, the M6P address law, the stack geometry — each reduce to arithmetic an examiner can ask and a candidate can reproduce. The illustrations below work each one in full, and the derivation that opens them bounds the stack’s combinatorics honestly, because the honest hedge is itself examinable: the Golgi is a living organ with a range of shapes, and the correct answer to “how many enzyme-dwell opportunities does a stack offer?” is a range, not a count.',
    },
    {
      kind: 'derivation',
      title: 'The stack arithmetic: bounding the dwell opportunities',
      statement: 'A typical mammalian stack carries 4–8 cisternae, and the processing ladder offers roughly three acting stations per crossing (cis-acting, medial, trans-acting to the TGN). Bound the number of enzyme-dwell opportunities a cargo may meet.',
      steps: [
        {
          label: 'Set the low bound',
          formula: '4 \\text{ rungs} \\times 3 \\text{ stations per rung} = 12',
          explanation: 'The shallowest legal stack (4 cisternae) offers 12 dwell opportunities: a 4-rung pile still hosts the cis, medial and trans-acting stations, just compressed.',
        },
        {
          label: 'Set the high bound',
          formula: '8 \\text{ rungs} \\times 3 \\text{ stations per rung} = 24',
          explanation: 'The deepest stack of the pinned range (8 cisternae) offers 24 — twice the shallow pile, with more rungs between the acting stations.',
        },
        {
          label: 'State the honest hedge',
          formula: '12 \\leq \\text{dwell opportunities} \\leq 24',
          explanation: 'The answer is the range 12–24, not a single count. A mid-range 6-rung stack offers about 18. Any exam answer that quotes an exact number for a living stack has overclaimed.',
        },
        {
          label: 'Say what the arithmetic is for',
          formula: '\\text{more rungs} \\Rightarrow \\text{more sequential edits} \\Rightarrow \\text{finer addresses}',
          explanation: 'The dwell count bounds how many station-by-station edits a tree may meet before export — the geometric reason deeper stacks (in professional secretory cells) carry richer glycosylation patterns.',
        },
      ],
      result: 'The stack offers between $12$ and $24$ dwell opportunities ($4\\text{–}8$ rungs × ~3 stations) — a hedged range, because a living organ carries a range of shapes.',
    },

    /* ================================================================ */
    /* 7. the three illustrations                                        */
    /* ================================================================ */
    {
      kind: 'example',
      title: 'Illustration 1 — the 14-sugar census: every column of the en-bloc ledger',
      steps: [
        'Sol. Four columns: the families, the sum, the anchor, and the hand-off to the Golgi.',
        'Column 1 — the families: the precursor’s name reads as the census. $\\text{Glc}_3$ is 3 glucose; $\\text{Man}_9$ is 9 mannose; $\\text{GlcNAc}_2$ is 2 N-acetylglucosamine.',
        'Now column 2 — the sum: $3 + 9 + 2 = 14$ sugars in the whole tree, assembled one sugar at a time on the dolichol lipid carrier inside the ER membrane.',
        'So column 3 — the anchor: the first GlcNAc is bolted to the amino group of an Asn sitting in the N-X-S/T sequon — Asn, any residue except proline, then Ser or Thr. That nitrogen bond is the N of N-linked.',
        'And column 4 — the hand-off: the oligosaccharyltransferase clips the entire 14-sugar tree off the carrier and onto the Asn in ONE cut — en bloc — while the protein is still threading through the translocon.',
        'Check the reading of the caps: the 3 terminal glucoses are the ER folding machinery’s grips (calnexin and calreticulin hold the protein by a remaining glucose); the Golgi then trims and rewrites the draft into the final address.',
        'Hence the ledger: 3 glucose + 9 mannose + 2 GlcNAc = 14 sugars, transferred en bloc in the ER onto an Asn of N-X-S/T — the draft the Golgi edits.',
      ],
      figures: [{ caption: 'The census as a sum: 9 mannose + 3 glucose + 2 GlcNAc = 14 sugars, the whole tree transferred en bloc — the Golgi’s raw material.', svg: cell4CS1({ aria: 'A small census diagram: three boxes reading mannose nine, glucose three, and GlcNAc two, arrows joining into a green box reading nine plus three plus two equals fourteen sugars, Glc3Man9GlcNAc2 transferred en bloc, with a note that the Golgi receives the whole tree and edits it station by station.' }) }],
      answer: 'Glc3Man9GlcNAc2 = 3 + 9 + 2 = 14 sugars; the first GlcNAc anchors to the Asn of an N-X-S/T sequon; the whole tree transfers in one en-bloc cut in the ER.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the M6P address logic: predicting the whole I-cell phenotype',
      steps: [
        'Sol. Five moves: the writer, the stamp, the reader, the default, and the disease the missing writer predicts.',
        'Move 1 — the writer: in the cis Golgi, GlcNAc phosphotransferase recognises a folded signal PATCH on a lysosomal enzyme and stamps mannose-6-phosphate onto the enzyme’s N-linked tree.',
        'Now move 2 — the stamp: the address is M6P on the SUGAR (on mannose residues), not on the peptide — the protein’s patch merely lets the writer SELECT the enzyme.',
        'So move 3 — the reader: at the TGN, M6P receptors bind the tag lumenally and recruit clathrin coats cytoplasmically — tagged cargo buds toward the endosome-lysosome line.',
        'Then move 4 — the default: an UNTAGGED enzyme has no receptor to bind; the default lane for untagged TGN cargo is the secretory exit — the enzyme ships out of the cell.',
        'And move 5 — the disease: remove the writer (I-cell disease, mucolipidosis II) and EVERY enzyme goes untagged at once: the lysosome’s entire enzyme fleet is secreted, plasma enzyme levels rise (the diagnostic clue), lysosomes fill with undegraded inclusion bodies, and bones, joints, heart and development fail in early childhood.',
        'Hence the address law: tag written → lysosome; no tag → secretion — and losing the writer reroutes the whole fleet, which is why the exam asks for the missing enzyme by name: GlcNAc phosphotransferase.',
      ],
      answer: 'Writer (cis, GlcNAc phosphotransferase) → stamp (M6P on the tree’s mannoses) → reader (TGN M6P receptors) → lysosome; no writer (I-cell, mucolipidosis II) → no tag → default secretory exit → lysosomes starve while plasma enzyme levels rise.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the stack arithmetic: rungs, stations and the honest hedge',
      steps: [
        'Sol. Three columns: the rung count, the station count, and the product hedged between its bounds.',
        'Column 1 — the rungs: a typical mammalian stack carries 4–8 cisternae; the pinned range spans five integer rungs, and a mid-range stack carries about 6.',
        'Now column 2 — the stations: the processing ladder offers roughly 3 acting stations per crossing — the cis-acting edit (mannosidase I), the medial commit (GlcNAc-transferase I), and the trans-acting finish (galactosyltransferase, sialyltransferase) with the TGN read.',
        'So column 3 — the product: at the low end $4 \\times 3 = 12$ dwell opportunities; at the high end $8 \\times 3 = 24$; mid-range $6 \\times 3 = 18$.',
        'And the honesty step: a living organ carries a RANGE of shapes — any answer quoting an exact dwell count has overclaimed. The examinable statement is the bound: 12–24, hedged.',
        'Hence the arithmetic: 4–8 rungs × ~3 stations = 12–24 sequential-edit opportunities — the geometric reason deeper stacks in professional secretory cells carry richer, more finely edited trees.',
      ],
      figures: [{ caption: 'The stack arithmetic, drawn: 4–8 rungs times roughly 3 stations per rung gives 12–24 dwell opportunities — a hedged range, not a count.', svg: cell4CS4({ aria: 'A small arithmetic diagram: a green box reading stack rungs four to eight cisternae the pinned mammalian range, times an amber box reading processing stations per rung about three, cis acting medial and trans acting, giving an orange box reading four times three equals twelve through eight times three equals twenty four dwell opportunities, a range not a count, with a caption that the tree’s final shape depends on which stations it dwells at.' }) }],
      answer: '4–8 cisternae × ~3 acting stations = 12–24 dwell opportunities per crossing (mid-range ≈ 18) — quoted as a hedged range, never an exact count.',
    },

    /* ================================================================ */
    /* 8. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1999 — Günter Blobel’s Nobel: proteins carry their own addresses',
      text: 'The 1999 Nobel Prize in Physiology or Medicine went to Günter Blobel for the signal hypothesis — the discovery that proteins carry INTRINSIC signals that direct them to their destinations in the cell. This lesson is that principle, written in sugar. The N-terminal signal peptides of lesson 4.5 get proteins into the ER; the folded signal patches let the cis Golgi’s GlcNAc phosphotransferase SELECT lysosomal enzymes; the M6P stamps, the KDEL retrieval tags and the residency signals of the Golgi enzymes themselves are all the same idea at successive stations: the destination is written into the molecule (or onto its sugar tree), not dictated by a central dispatcher. Blobel’s lecture tracked the lineage from Palade’s secretion work through to the address tags — and every tag this lesson names descends from that one principle.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — the boards’ favourite sorting questions',
      text: 'NEET (Unit III, Cell: Structure and Function, after NCERT Class 11 “Cell: The Unit of Life”): the Golgi apparatus is quotable as the packaging-and-dispatch unit — expect “who coined the term and what does it package” (Camillo Golgi, 1898; glycoproteins and glycolipids), the cis/trans polarity, and one-mark items on glycosylation being a Golgi function. IBO cell biology treats this lesson as a DEEP question bank: the M6P/I-cell causal chain (writer → tag → reader → default secretion), the signal-patch-versus-sequence-tag distinction, and the en-bloc census 3 + 9 + 2 = 14 are all classic IBO eliminations. MCAT biological foundations asks post-translational trafficking: where each glycosylation class starts, what the TGN reads, and what I-cell disease’s plasma-enzyme rise means. IB Biology (AHL 1.3) and A-Level ask the two models of intra-Golgi traffic and the N- versus O-linked contrast. This is an exam-style mapping of syllabus territory, not a quotation of any past paper. The safe formulations: N-linked = ER start, en bloc, Asn of N-X-S/T, Golgi edits; O-linked = Golgi-only, sugar by sugar, Ser/Thr; M6P = written in cis by GlcNAc phosphotransferase, read at TGN; I-cell = the missing WRITER, secretion default, lysosomal starvation.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards’ manner, not a reproduction of any past paper. Three marking habits worth stealing now. First, when a question names a disease, answer with the CAUSAL CHAIN, not the symptom list: for I-cell, “missing GlcNAc phosphotransferase → no M6P → default secretion → lysosomal starvation → inclusions” scores every mark in order. Second, when a question gives a sugar census, write the FAMILY COUNTS before the sum: “3 glucose, 9 mannose, 2 GlcNAc” survives even if the addition fumbles. Third, when a question asks which organ does what, quote the two-face law — ER builds en bloc, Golgi edits and sorts — because the board’s marking schemes allocate marks to the ORGAN and the CRAFT separately.',
    },

    /* ================================================================ */
    /* 9. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Golgi’s Sorting Craft — five quick checks',
      items: [
        {
          q: 'Where and how does a protein acquire its first N-linked sugar tree?',
          options: [
            'in the ER: the 14-sugar tree is assembled en bloc on a dolichol carrier and transferred in one cut onto an Asn of the N-X-S/T sequon',
            'in the cis Golgi: sugars are added one at a time as the protein crosses the first cisterna',
            'in the TGN: the finished tree is attached just before the export vesicle buds',
            'in the lysosome: the tree is assembled there and carried back to the Golgi',
            'nowhere in particular: trees attach wherever a serine or threonine happens to sit',
          ],
          answer: 0,
          explain: 'The pinned craft: the ER builds Glc3Man9GlcNAc2 (3 + 9 + 2 = 14 sugars) on dolichol phosphate and the oligosaccharyltransferase transfers the WHOLE tree en bloc onto an Asn within N-X-S/T while the protein threads through the translocon. Option B describes the Golgi’s EDITING of the draft, not the ER’s building. Option C reverses the order — the TGN reads finished addresses, it does not write first drafts. Option D confuses the destination with the origin. Option E is doubly wrong: serine/threonine anchoring is the O-linked craft, and “wherever it happens” ignores the sequon code.',
        },
        {
          q: 'In I-cell disease, the mutated gene’s product is GlcNAc phosphotransferase. Which statement correctly completes the causal chain?',
          options: [
            'the M6P receptors mutate and can no longer bind mannose-6-phosphate',
            'lysosomal enzymes lose their signal patches and are destroyed in the ER',
            'the Golgi stack collapses because cisternal maturation stops',
            'no M6P tag is written, so lysosomal enzymes default through the secretory exit and the lysosomes starve',
            'the enzymes are tagged correctly but clathrin cannot bud them from the TGN',
          ],
          answer: 3,
          explain: 'The writer is what is missing: without GlcNAc phosphotransferase, NO enzyme receives the M6P stamp, the TGN receptors have nothing to bind, and untagged cargo takes the DEFAULT lane — secretion — so the whole hydrolase fleet ships out while lysosomes fill with undegraded inclusions. Option A names the wrong component: the receptors are present and idle. Option B is wrong twice — the signal patches are intact, and untagged enzymes are not destroyed, they are SECRETED (the plasma-enzyme rise is the diagnostic clue). Option C invents a structural collapse; the stack works fine, it simply cannot address one cargo class. Option E is a budding defect, not a tagging defect — and again the tag is never written.',
        },
        {
          q: 'The en-bloc precursor Glc3Man9GlcNAc2 carries which census?',
          options: [
            '3 mannose, 9 glucose, 2 N-acetylglucosamine',
            '3 glucose, 9 mannose, 2 N-acetylglucosamine — fourteen sugars in all',
            '3 galactose, 9 sialic acid, 2 fucose — fourteen sugars in all',
            '14 glucose residues arranged in three branches',
            '2 glucose, 3 mannose, 9 N-acetylglucosamine',
          ],
          answer: 1,
          explain: 'Read the subscripts as the census: Glc3 = 3 glucose (the caps the folding machinery grips), Man9 = 9 mannose (the trunk and three branches), GlcNAc2 = 2 N-acetylglucosamine (the base, the first bolted to the Asn). Sum: 3 + 9 + 2 = 14. Option A swaps glucose and mannose — the timber of the tree is mannose. Option C names the Golgi’s ADDITION sugars (galactose, sialic acid), which are not in the ER draft. Option D erases the family structure. Option E shuffles the counts; only 3/9/2 in the name’s order is correct.',
        },
        {
          q: 'Which residency map matches the station walk for the N-linked tree?',
          options: [
            'cis: sialyltransferase; medial: mannosidase I; trans: GlcNAc-transferase I',
            'all four named enzymes sit together in the TGN and act simultaneously',
            'cis: galactosyltransferase; medial: sialyltransferase; trans: mannosidase I',
            'cis: mannosidase I; medial: GlcNAc-transferase I; trans: galactosyltransferase then sialyltransferase',
            'the enzymes float free in the cytosol and act on whichever cargo they meet',
          ],
          answer: 3,
          explain: 'The walk runs: cis mannosidase I trims 3 mannose off the 14-sugar draft; medial GlcNAc-transferase I adds the first GlcNAc (the complex-tree commit); trans galactosyltransferase adds galactose, then sialyltransferase caps with sialic acid — finishing just before the TGN’s M6P-receptor sort. Option A and Option C run the ladder backwards (terminal sugars first, trimming last — chemically impossible, the commit step must precede the caps). Option B collapses the stations; the whole point of residency is that each enzyme acts in its own rung. Option E places lumenal enzymes in the cytosol, where no sugar tree is accessible.',
        },
        {
          q: 'Which statement about the two models of traffic across the Golgi stack is correct?',
          options: [
            'cisternal maturation is proven and the vesicular shuttle is falsified',
            'the vesicular shuttle is proven and cisternal maturation is falsified',
            'both are named honestly: giant cargo seen mid-stack inside cisternae supports maturation, while enzyme-hopping vesicles support the shuttle — the evidence is split',
            'neither model involves vesicles; cargo simply diffuses across the stack',
            'both models require the cisternae to remain fixed for life',
          ],
          answer: 2,
          explain: 'The honest verdict: the evidence is split, and both models are taught. Maturation’s banner exhibit is GIANT cargo — collagen rods and scale assemblies too big for shuttle vesicles — watched sitting inside cisternae at mid-stack positions, where maturation says they ride. Shuttle’s banner exhibit is vesicles caught carrying enzymes between cisternae, plus fast-moving proteins that outpace cisternal ageing. Option A and B each claim a falsification that never happened. Option D is false — both models lean on vesicles (maturation needs retrograde COPI to swap enzymes; shuttle uses anterograde vesicles for cargo). Option E describes only the fixed-rung picture, contradicted by maturation’s ageing rungs.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises                                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercise Set — Fifteen Exam-Style Questions, L1 to L6' },
    {
      kind: 'exercises',
      title: 'Exam-style drill: the Golgi’s two faces, the sugar census and the M6P address',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the Golgi stack’s two faces, state which direction cargo moves between them, and give the typical mammalian cisternae count.',
              solution: [
                'Sol. Two faces, one direction of flow, one pinned count.',
                'The two faces: the CIS face — the entry pole, oriented toward the ER — and the TRANS face — the exit pole, which carries the trans-Golgi network (TGN).',
                'The flow: cargo enters at the CIS face (delivered by COPII vesicles via the ERGIC), is edited rung by rung down the stack, and exits at the TRANS face, where the TGN buds the outbound vesicles.',
                'The count: a typical mammalian stack carries $4\\text{–}8$ flattened cisternae — deep enough for distinct processing stations, shallow enough to cross in minutes.',
                'Hence: cis = entry, trans = exit, 4–8 cisternae in a typical mammalian stack.',
              ],
              answer: 'CIS face = entry (from the ER via the ERGIC); TRANS face = exit (the TGN buds outbound vesicles); a typical mammalian stack carries 4–8 cisternae.',
            },
            {
              q: 'State the two classes of glycosylation and give three contrasts between them (where each starts, how the tree is built, and which residue anchors the sugar).',
              solution: [
                'Sol. Two classes, three contrasts, one shared organelle.',
                'Contrast 1 — where it starts: N-linked glycosylation STARTS in the ER (the en-bloc 14-sugar draft is attached there); O-linked glycosylation is GOLGI-ONLY — it never touches the ER.',
                'Contrast 2 — the build plan: N-linked is assembled EN BLOC (the whole 14-sugar tree Glc3Man9GlcNAc2 is built on dolichol and transferred in one cut); O-linked is built SUGAR BY SUGAR, one transferase adding one sugar at a time, with no precursor.',
                'Contrast 3 — the anchor: N-linked trees attach to the amino group of an ASN side chain (the N of N-linked) within the N-X-S/T sequon; O-linked trees attach to the hydroxyl oxygen of a SERINE or THREONINE (the O of O-linked), with no strict sequon.',
                'Hence: N-linked = ER start, en bloc, Asn of N-X-S/T; O-linked = Golgi-only, stepwise, Ser/Thr — and the Golgi edits the N-linked draft while building every O-linked tree.',
              ],
              answer: 'N-linked: starts in the ER, built en bloc as the 14-sugar Glc3Man9GlcNAc2 tree, anchored to an Asn of N-X-S/T; O-linked: Golgi-only, built sugar by sugar, anchored to Ser or Thr hydroxyls.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The ER’s en-bloc precursor carries 3 glucose, 9 mannose and 2 N-acetylglucosamine. (a) Compute the total sugar count. (b) Name each family’s role in the finished tree. (c) Explain what “en bloc” means and why the cell transfers the tree this way.',
              figures: [{ caption: 'The census as a sum: 9 mannose + 3 glucose + 2 GlcNAc = 14 sugars, the whole tree transferred en bloc — the Golgi’s raw material.', svg: cell4CS1({ aria: 'A small census diagram: three boxes reading mannose nine, glucose three, and GlcNAc two, arrows joining into a green box reading nine plus three plus two equals fourteen sugars, Glc3Man9GlcNAc2 transferred en bloc, with a note that the Golgi receives the whole tree and edits it station by station.' }) }],
              solution: [
                'Sol. A sum, a role call, and the meaning of wholesale.',
                'Now (a): $3 + 9 + 2 = 14$ — the precursor Glc3Man9GlcNAc2 carries fourteen sugars, read straight off the name’s subscripts.',
                'So (b): the 2 GlcNAc form the base (the first bolted to the Asn anchor); the 9 mannose form the trunk and three branches (the tree’s timber); the 3 glucose cap the branch tips — the grips the ER folding machinery (calnexin–calreticulin) reads.',
                'And (c): en bloc means WHOLESALE — the entire 14-sugar tree is assembled in advance on the dolichol lipid carrier and transferred in ONE enzymatic cut onto the Asn while the protein still threads through the translocon.',
                'Check the design logic: one standard draft stamped upstream lets the Golgi customise every downstream address — the ER never needs to know each protein’s destination.',
                'Hence: 14 sugars; GlcNAc base, mannose timber, glucose caps; en bloc = one whole-tree, one-cut transfer from the ER’s draft-and-edit division of labour.',
              ],
              answer: '(a) 3 + 9 + 2 = 14 sugars; (b) 2 GlcNAc = the Asn-anchored base, 9 mannose = trunk and three branches, 3 glucose = the folding machinery’s caps; (c) en bloc = the whole tree built on dolichol and transferred in a single cut — a standard draft the Golgi edits.',
            },
            {
              q: 'A textbook stack carries 4–8 cisternae. (a) How many integer rungs does that range span? (b) Name the two rival models of cargo crossing and give each model’s banner exhibit. (c) Which model does the modern synthesis favour?',
              solution: [
                'Sol. A span, two models, and the honest verdict.',
                'Now (a): $8 - 4 + 1 = 5$ — the pinned range spans five integer rungs (4, 5, 6, 7, 8 cisternae).',
                'So (b): the CISTERNAL MATURATION model — the cisternae themselves age and move forward, cargo riding inside while enzymes are swapped by retrograde vesicles — exhibits GIANT cargo (collagen rods, scale-like assemblies) seen mid-stack INSIDE cisternae, too big for any shuttle vesicle.',
                'And (b) continued: the VESICULAR SHUTTLE model — fixed cisternae, cargo hopping forward in small vesicles while enzymes stay resident — exhibits vesicles caught carrying enzymes between rungs, and fast-moving proteins that outpace cisternal ageing.',
                'And (c): the modern synthesis runs BOTH at once — maturation as the bulk flow, vesicles as the fine-tuning — because the evidence is split, and claiming either falsification overstates it.',
                'Hence: 5 rungs; maturation (giant cargo inside the rungs) versus shuttle (enzyme-hopping vesicles); the honest answer is both, with the evidence split.',
              ],
              answer: '(a) 8 − 4 + 1 = 5 rungs; (b) cisternal maturation — giant mid-stack cargo inside cisternae — versus vesicular shuttle — enzyme-hopping vesicles between fixed rungs; (c) the synthesis runs both: maturation as bulk flow, vesicles as fine-tuning.',
            },
            {
              q: 'A protein sequence contains the tripeptide N-P-T and another contains N-A-S. (a) Which is a legal N-linked glycosylation site, and why? (b) Which residue carries the tree? (c) Which residues would anchor an O-linked tree instead?',
              solution: [
                'Sol. One sequon, one exception, two alternative anchors.',
                'Now (a): the sequon is N-X-S/T — asparagine, then any residue X EXCEPT proline, then serine or threonine. N-P-T has proline in the X slot, so it is NOT a legal site; N-A-S (asparagine, alanine, serine) fits the code and IS a legal site.',
                'So (b): the tree always carries on the ASN — its side-chain amino group forms the N-linked bond (the N of N-linked).',
                'And (c): an O-linked tree anchors instead to the hydroxyl oxygen of a SERINE or THREONINE — no strict sequon governs O-linked sites; the Golgi-transferases read local context instead.',
                'Check the necessity clause: a legal sequon is necessary but not sufficient — the tree lands only where the threading machinery can reach the site in the lumen; N-A-S may or may not be glycosylated, but N-P-T never will be.',
                'Hence: N-A-S is the legal site; the Asn carries the tree; Ser/Thr would anchor an O-linked tree.',
              ],
              answer: '(a) N-A-S is legal (N-X-S/T with X = alanine); N-P-T fails because proline cannot occupy the X slot; (b) the asparagine carries the N-linked tree; (c) serine or threonine anchors an O-linked tree.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Order the four named enzymes of the station walk by their residency, from cis to TGN, and give each one’s single move on the N-linked tree.',
              figures: [{ caption: 'The station ladder: mannosidase I trims at cis, GlcNAc-transferase I commits at medial, galactosyltransferase and sialyltransferase finish at trans, and the TGN reads the M6P sort.', svg: cell4CS3({ aria: 'A small four row ladder: C I S with mannosidase one trimming three mannose, M E D I A L with GlcNAc-transferase one adding the first GlcNAc, T R A N S with galactosyltransferase adding galactose, and T G N with sialyltransferase capping with sialic acid; arrows mark the flow from cis to out.' }) }],
              solution: [
                'Sol. Four enzymes, four rungs, one fixed order.',
                'Station 1 — CIS: mannosidase I trims 3 mannose off the 14-sugar draft, dropping the tree to 11 sugars and priming it for complex branching.',
                'Station 2 — MEDIAL: GlcNAc-transferase I adds the FIRST GlcNAc to a trimmed branch — the commit step that converts the tree from high-mannose type to complex type; mannosidase II and further transferases extend it.',
                'Station 3 — TRANS: galactosyltransferase adds galactose to the branch tips, finishing the scaffold.',
                'Station 4 — TRANS/TGN: sialyltransferase caps the tips with sialic acid, the terminal sugar — and the TGN’s M6P receptors read the finished addresses for the lysosomal sort.',
                'Hence the walk: mannosidase I (cis) → GlcNAc-transferase I (medial) → galactosyltransferase (trans) → sialyltransferase (trans/TGN) — trimming first, committing second, finishing last.',
              ],
              answer: 'cis mannosidase I (trims 3 mannose) → medial GlcNAc-transferase I (adds the first GlcNAc — the commit) → trans galactosyltransferase (adds galactose) → trans/TGN sialyltransferase (caps with sialic acid); the TGN then reads M6P for the lysosomal sort.',
            },
            {
              q: 'Write the M6P address law as a two-key system: who writes, where; who reads, where; and what each outcome is. Then state what the DEFAULT lane is for untagged cargo.',
              figures: [{ caption: 'The M6P decision, compressed: the writer at the cis Golgi, the reader at the TGN, and the two outcomes — lysosome for tagged, secretion for untagged.', svg: cell4CS2({ aria: 'A small decision diagram: enzyme arrives at the cis Golgi, G N A c phosphotransferase writes M6P; tag on leads to the T G N receptor reading it and on to the lysosome; tag off leads to the default exit and secretion, labelled I-cell; a caption says lose the writer and every lysosomal enzyme ships to the outside.' }) }],
              solution: [
                'Sol. Two keys, two organs, one default.',
                'Key 1 — the WRITER: GlcNAc phosphotransferase, resident in the CIS Golgi, recognises a folded signal patch on a lysosomal enzyme and stamps mannose-6-phosphate onto the enzyme’s N-linked tree (on its mannose residues).',
                'Key 2 — the READER: M6P receptors, resident in the TGN, bind the tag from the lumen and package the enzyme into clathrin-coated vesicles bound for the endosome-lysosome line.',
                'Outcome 1 — TAG WRITTEN: writer stamps → reader binds → the enzyme ships to the LYSOSOME. This is the addressed lane.',
                'Outcome 2 — NO TAG: nothing for the reader to bind → the enzyme takes the DEFAULT lane, which is the SECRETORY exit — the enzyme is exported from the cell, not destroyed and not stranded.',
                'Hence the address law: tag written → lysosome; no tag → secretion — the default is EXPORT, which is why a missing writer (I-cell disease) mails the entire hydrolase fleet to the outside world.',
              ],
              answer: 'Writer = GlcNAc phosphotransferase at the CIS Golgi (stamps M6P onto the tree); reader = M6P receptors at the TGN (bind, then clathrin-bud to the lysosome); tagged → lysosome; untagged → default SECRETORY exit.',
            },
            {
              q: 'Contrast the N-linked and O-linked crafts across five axes: starting organ, precursor (if any), anchor residue, site code, and showcase product.',
              solution: [
                'Sol. Five axes, two crafts, one table answered in prose.',
                'Axis 1 — starting organ: N-linked STARTS in the ER (the draft is attached there); O-linked is GOLGI-ONLY, never touching the ER.',
                'Axis 2 — precursor: N-linked uses the en-bloc precursor Glc3Man9GlcNAc2 (14 sugars, built on dolichol, transferred in one cut); O-linked has NO precursor — sugars are added one at a time.',
                'Axis 3 — anchor residue: N-linked anchors to the amino group of an ASN; O-linked anchors to the hydroxyl oxygen of a SER or THR.',
                'Axis 4 — site code: N-linked follows the strict sequon N-X-S/T (proline barred in the X slot); O-linked has no strict sequon — context decides.',
                'Axis 5 — showcase product: N-linked’s finished forms are the addressed trees of every secreted and membrane protein (with M6P the lysosomal address); O-linked’s showcase is the MUCINS — the densely glycosylated, protease-shielded, water-holding proteins of mucus.',
                'Hence: N-linked = ER, en bloc, Asn, N-X-S/T, addressed trees; O-linked = Golgi-only, stepwise, Ser/Thr, no code, mucins.',
              ],
              answer: 'N-linked: ER start; en-bloc Glc3Man9GlcNAc2 precursor; Asn anchor; N-X-S/T code; addressed trees (M6P included). O-linked: Golgi-only; no precursor; Ser/Thr anchor; no strict code; the mucins of mucus.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A stack carries 4–8 cisternae and the ladder offers roughly 3 acting stations per crossing. (a) Compute the dwell-opportunity bounds and the mid-range value. (b) Why must the answer be hedged as a range? (c) What does a deeper stack buy the cell?',
              solution: [
                'Sol. Two bounds, one hedge, one dividend.',
                'Now (a) the bounds: at the low end $4 \\times 3 = 12$ dwell opportunities; at the high end $8 \\times 3 = 24$; a mid-range 6-rung stack gives $6 \\times 3 = 18$.',
                'So (b) the hedge: a living organ carries a RANGE of shapes — the count of rungs varies cell to cell and stack to stack, so any single exact number overclaims; the examinable statement is the bound $12 \\leq \\text{dwell opportunities} \\leq 24$.',
                'And (c) the dividend: more rungs means more sequential edits between the cis trim and the trans cap — deeper stacks (in professional secretory cells) carry richer, more finely edited trees, because each extra dwell refines the address further.',
                'Hence: 12–24 dwell opportunities (mid-range ≈ 18); hedged because stacks vary; deeper stacks buy finer addresses.',
              ],
              answer: '(a) 4 × 3 = 12, 8 × 3 = 24, mid-range 6 × 3 = 18; (b) a living stack varies — quote the range, never an exact count; (c) deeper stacks offer more sequential edits, hence richer, more finely addressed trees.',
            },
            {
              q: 'A child’s fibroblasts show membrane-bound inclusions and plasma lysosomal-hydrolase levels far above normal. (a) Name the disease and the missing enzyme. (b) Chain the five causal steps from the missing enzyme to the inclusions. (c) State the diagnostic logic of the plasma finding.',
              solution: [
                'Sol. Name it, chain it, read the plasma.',
                'Now (a): the disease is I-CELL disease (mucolipidosis II) and the missing enzyme is GlcNAc phosphotransferase — the M6P address writer of the cis Golgi.',
                'So (b), the chain: step 1 — no writer; step 2 — NO lysosomal enzyme receives the M6P tag (every hydrolase carries the tag or none does); step 3 — the TGN’s M6P receptors find nothing to bind; step 4 — untagged enzymes take the DEFAULT secretory exit and are exported from the cell; step 5 — the lysosomes, never receiving their fleet, fill with undegraded substrate — the membrane-bound inclusion bodies that name the disease.',
                'And (c) the plasma logic: the exported enzymes accumulate in the extracellular fluid, so plasma hydrolase levels RISE while intracellular lysosomal activity falls — a rise-and-starve signature that points at the addressing step, not the enzymes themselves.',
                'Check the components: the enzymes are made correctly and the receptors are intact — the failure is purely the missing WRITER; supply the writer and the whole chain reverses.',
                'Hence: I-cell disease (mucolipidosis II); no writer → no M6P → idle receptors → default secretion → lysosomal starvation and inclusions; the plasma rise is the exported fleet.',
              ],
              answer: '(a) I-cell disease (mucolipidosis II) — missing GlcNAc phosphotransferase; (b) no writer → no M6P tag → idle TGN receptors → default secretory export → lysosomes starve and form inclusions; (c) plasma hydrolases RISE because the whole fleet is exported — the rise-and-starve signature of an addressing failure.',
            },
            {
              q: 'An ER resident carrying the C-terminal tetrapeptide KDEL is found in the cis Golgi. (a) Name the tag’s reader and the vesicle coat that fetches the escapee home. (b) Which direction does that traffic run? (c) Explain why the cell runs a retrieval lane at all.',
              solution: [
                'Sol. The tag, the reader, the coat, the direction, and the why.',
                'Now (a): the reader is the KDEL receptor, resident in the cis Golgi and the ERGIC; it binds the C-terminal KDEL tetrapeptide and packs the escapee into COPI-coated vesicles.',
                'So (b): COPI runs RETROGRADE — Golgi → ER (with a stop through the ERGIC) — the reverse of the COPII anterograde lane.',
                'And (c): the retrieval lane is quality control, not exile. The ER’s residents (chaperones, folding catalysts) must be CONCENTRATED where folding happens; anterograde bulk flow inevitably leaks some into the Golgi, so a catch-and-return system keeps the workforce at its station without wasting the leaked molecules.',
                'Check the economy: KDEL means the escapee is recognised cheaply and specifically — the cell spends one tag and one receptor instead of rebuilding each escaped protein from scratch.',
                'Hence: the KDEL receptor reads the tag, COPI ferries the escapee back (Golgi → ER, retrograde), and the lane exists to keep ER residents concentrated where folding happens — quality control, not exile.',
              ],
              answer: '(a) the KDEL receptor reads the tag; COPI vesicles carry the escapee; (b) retrograde — Golgi → ER (via the ERGIC); (c) bulk flow inevitably leaks ER residents; retrieval keeps the folding workforce concentrated at the ER — quality control, not exile.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The M6P writer recognises a signal PATCH, not a sequence tag. (a) Explain what a signal patch is and why lysosomal enzymes need one. (b) State the two consequences of patch-based recognition. (c) Say where the address itself ends up living.',
              solution: [
                'Sol. The patch, two consequences, and where the address lives.',
                'Now (a): a signal patch is a set of residues brought together in 3D space by the protein’s finished FOLD — no single stretch of sequence carries the signal. Lysosomal enzymes share no common peptide motif, so a sequence tag cannot exist; the phosphotransferase reads the conformation the fold produces.',
                'So (b), consequence 1: only properly FOLDED enzymes get tagged — a misfolded hydrolase presents the wrong geometry and fails the address check, coupling folding proofreading to addressing.',
                'And (b), consequence 2: the SELECTOR is the protein, but the ADDRESS is the sugar — the patch lets the writer pick the enzyme; the stamp lands on the tree’s mannoses.',
                'And (c): the address lives on the SUGAR TREE (M6P on mannose residues of the N-linked tree), which is why the M6P receptors read sugar, not peptide.',
                'Hence: patch = fold-produced 3D signal, forced by the absence of any shared motif; folding quality and addressing couple; protein selects, sugar addresses.',
              ],
              answer: '(a) a signal patch is a 3D constellation of residues made by the folded enzyme — needed because lysosomal enzymes share no sequence motif; (b) only folded enzymes are tagged (folding proofread coupled to addressing), and the protein selects while the sugar carries the address; (c) the address lives on the tree’s mannose residues — M6P is a sugar tag.',
            },
            {
              q: 'The lesson calls the Golgi’s craft draft-and-edit. (a) State what the draft is and who stamps it. (b) State what the Golgi’s edits accomplish for a lysosomal enzyme end to end. (c) Predict what happens to a protein’s addressing if the Golgi’s editing enzymes were poisoned mid-stack.',
              solution: [
                'Sol. The draft, the edits, and the failure mode.',
                'Now (a): the draft is the standard 14-sugar tree Glc3Man9GlcNAc2, stamped by the ER — assembled on dolichol and transferred en bloc onto the Asn of an N-X-S/T sequon as the protein threads through.',
                'So (b): for a lysosomal enzyme the edits run: cis mannosidase I trims 3 mannose; GlcNAc-transferase I commits the complex tree at medial; trans galactosyltransferase and sialyltransferase finish the tips; and the ADDRESSING edit — GlcNAc phosphotransferase stamping M6P in the cis Golgi — marks the enzyme so the TGN’s receptors ship it to the lysosome.',
                'And (c): poison the editing enzymes and the draft never becomes an address — cargo leaves with unedited, unaddressable trees; M6P is never written, the TGN receptors bind nothing, lysosomal enzymes default to secretion, and every destination loses its specificity. The post office keeps its parcels but loses its stamps.',
                'Check the design lesson: the ER can standardise because the Golgi customises — break the customisation and the standard draft addresses nothing.',
                'Hence: the draft = the ER’s en-bloc 14-sugar tree; the edits = trim, commit, cap, and stamp M6P; poisoned edits = unaddressed cargo fleet-wide — secretion for the lysosomal line, chaos for the rest.',
              ],
              answer: '(a) the draft is the ER’s en-bloc 14-sugar Glc3Man9GlcNAc2 tree on every sequon-bearing protein; (b) the Golgi trims (mannosidase I), commits (GlcNAc-transferase I), caps (galactose, sialic acid) and — for lysosomal enzymes — stamps M6P, so the TGN ships them to the lysosome; (c) poisoned edits leave unaddressed trees: no M6P, idle receptors, default secretion fleet-wide.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design an experiment to prove a candidate protein is a lysosomal enzyme routed by the M6P pathway. Your toolbox: pulse-chase labelling, immunoprecipitation, glycosidase/phosphatase digestion, TGN-receptor binding assays, and cells from an I-cell patient. State the prediction each tool tests and the control that anchors it.',
              solution: [
                'Sol. Four predictions, each tied to a tool, each anchored by a control.',
                'Prediction 1 — the protein is secreted-pathway cargo that ENTERS the endomembrane system: pulse-chase labelling should show the protein synthesised in the ER, glycosylated en bloc, and moving to the Golgi within the chase. Control: a known cytosolic protein stays in the soluble fraction throughout.',
                'Prediction 2 — it carries the M6P tag: immunoprecipitate the protein and digest with phosphatase; M6P-specific binding assays should lose their signal after digestion. Control: digestion of an untagged secreted protein changes nothing.',
                'Prediction 3 — the TGN receptor READS it: the tagged protein should bind immobilised M6P receptors and be competed off by free mannose-6-phosphate. Control: free mannose (no phosphate) should NOT compete.',
                'Prediction 4 — the pathway, not the protein, is what reroutes in disease: in I-cell patient cells (no writer), the same protein should appear in the MEDIUM rather than the lysosomal fraction; expressing wild-type GlcNAc phosphotransferase should RESCUE the routing. Control: transfecting a dead kinase-domain mutant rescues nothing.',
                'Hence the proof chain: synthesis in the ER, a phosphatase-sensitive M6P tag, receptor binding competed by free M6P, and I-cell-dependent misrouting rescued by the writer — the M6P pathway demonstrated end to end.',
              ],
              answer: 'Show ER-to-Golgi entry by pulse-chase; prove a phosphatase-sensitive M6P tag; prove TGN-receptor binding competed by free mannose-6-phosphate; prove I-cell cells secrete the protein while wild-type phosphotransferase rescues the routing — with cytosolic, untagged, mannose-only and dead-enzyme controls anchoring each step.',
            },
            {
              q: 'A mutant cell line builds Golgi stacks of 12 cisternae — half again the deepest normal mammalian stack. (a) Predict the dwell-opportunity count on the standard ~3-station ladder and compare with the normal bound. (b) Predict two consequences for glycosylation and one cost. (c) Appraise whether the 12-rung count falsifies the pinned 4–8 register.',
              solution: [
                'Sol. Scale the ladder, price the consequences, then judge the pin.',
                'Now (a): $12 \\times 3 = 36$ dwell opportunities on the standard ladder — half again the deepest normal bound of 24 (from $8 \\times 3$), and three times the shallowest (12, from $4 \\times 3$).',
                'So (b), two consequences: first, more dwell opportunities means more sequential-edit events — trees can be trimmed, branched and capped more elaborately, so glycans may run richer and more heterogeneous; second, crossing time lengthens — cargo spends longer in the stack, which can SLOW secretion throughput even as it refines addresses.',
                'And (b) continued, the cost: residency must be maintained across twice as many interfaces — more retrograde COPI traffic to keep every rung’s enzyme set correct, and more membrane, energy andsorting overhead per stack.',
                'And (c), the appraisal: the pinned register says a TYPICAL mammalian stack carries 4–8 — a central-tendency statement, not a hard wall. A 12-rung mutant sits outside the typical range without falsifying the pin, the way a 2-metre human sits outside the typical range without falsifying human height.',
                'Hence: 36 dwell opportunities vs the normal 12–24 bound; richer but slower and costlier addressing; the 4–8 pin survives — it describes the typical stack, and this mutant is atypical by construction.',
              ],
              answer: '(a) 12 × 3 = 36 dwell opportunities — half again the normal 24 bound; (b) richer, more elaborate trees but slower crossing and heavier COPI/membrane overhead; (c) no falsification — 4–8 pins the TYPICAL mammalian stack, and an engineered 12-rung mutant is atypical by design.',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCell404: Lesson = {
  id: 'cell-lysosomes-and-vacuoles',
  number: '4.4',
  title: 'Lysosomes and Vacuoles',
  concepts: [
    'lysosome',
    'acid hydrolase',
    'V-ATPase',
    'autophagy',
    'Tay-Sachs',
    'tonoplast',
    'turgor pressure',
    'food vacuole',
  ],
  objectives: [
    'Recompute the pH ladder — lysosomal lumen 4.5–5.0, plant vacuole ≈ 5.5, cytosol 7.2 — and convert each gap into a hydrogen-ion fold (≈ 500-fold, ≈ 50-fold, ≈ 280-fold at the mid-band)',
    'Explain how the V-ATPase buys the ladder, why it must run continuously, and how a cholesterol-free, heavily glycosylated inner face lets the lysosome resist its own lumen',
    'Census the more than 50 luminal acid hydrolases by substrate class and trace the two digestion paths — phagocytosis’s food vacuoles and autophagy’s autophagosomes — to their shared fusion and recycling',
    'Replay de Duve’s 1949 latency experiment as a logic chain — same enzyme, different access — and connect it to the 1955 naming and the 1974 Nobel, 25 years after the observation',
    'Work the Tay-Sachs register: HEXA deficiency, GM2 ganglioside accumulation, the ~1/30 ≈ 3.3% Ashkenazi carrier frequency, the two-carrier 1/4 risk, and what carrier screening buys',
    'Price the plant vacuole: the tonoplast, the up-to-90% volume share and its 10%-shell consequence for the cytoplasm, turgor pressure of 0.3–1 MPa as several atmospheres, and the wilting leaf as a turgor story',
  ],
  prerequisites: ['cell-the-golgis-sorting-craft'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening                                                           */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Lesson 4.3 ended with a tag being written: in the Golgi’s trans cisternae, a phosphate handle called mannose-6-phosphate was stamped onto every enzyme bound for the cell’s digestive organ. This lesson collects the delivery. The stomach those enzymes were addressed to is the lysosome — a membrane sac running at the acidity of vinegar, pH 4.5 to 5.0, floating in a cytosol more than a hundred times less acidic. Everything the cell must dismantle — a bacterium swallowed whole, a worn-out mitochondrion, a misfolded protein clump, the cell’s own surplus storage granules — ends up inside that sac, cut back into the small molecules from which it was first built. The lysosome is the cell’s recycling plant, and like every serious recycling plant, it runs its furnace hot — or in this case, sour.',
    },
    {
      kind: 'para',
      text: 'Two organelles share this lesson because they share one idea: a large, acidic, fluid-filled sac behind a single membrane. In the animal cell the sac is small and destructive — the lysosome, the demolition crew. In the plant cell the same architectural move is scaled up until it dominates the cell: the central vacuole, up to ~90% of a mature cell’s volume, holding water, ions, pigments and wastes, pressing outward on the cell wall with a pressure of several atmospheres. That press — turgor — is why lettuce snaps and wilted lettuce limps. Between them, the two organelles teach the same three lessons in different keys: acidity is a tool that must be purchased with ATP, a membrane must protect the cell from the chemistry it contains, and compartments let incompatible chemistries run side by side.',
    },
    {
      kind: 'para',
      text: 'The route, in six movements: the pH ladder itself, the lesson’s spine, drawn to scale and priced in hydrogen-ion folds; the census of more than 50 acid hydrolases and the two digestion paths that feed them; the discovery register — how Christian de Duve’s 1949 latency observation became the lysosome of 1955 and a Nobel share in 1974; Tay-Sachs disease, the stomach’s failure mode, and the carrier-screening register it founded; the plant vacuole, with turgor arithmetic; and finally three worked illustrations that turn each of the lesson’s numbers into computations you can reproduce under examination conditions.',
    },

    /* ================================================================ */
    /* 1. the pH ladder                                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'The pH Ladder: a Stomach at Vinegar Strength' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Lysosome — the cell’s acid stomach',
      text: 'A LYSOSOME is said to be a membrane-bound organelle filled with acid hydrolases and held at an interior pH of 4.5 to 5.0 by a proton pump. Thus a vesicle counts as a lysosome if and only if it carries (i) a single membrane whose lumenal face faces inward on the digestive machinery, (ii) a complement of hydrolytic enzymes that operate only at acid pH, and (iii) the V-ATPase that maintains the acid. The name is de Duve’s own coinage — lysis, loosening or dissolving; soma, body — the dissolving body.',
    },
    {
      kind: 'para',
      text: 'Begin where every exam question on this organelle begins: the acidity. The pH ladder is the lesson’s spine, and it is worth committing to memory as an ordered list — $4.5 < 5.0 < 5.5 < 7.2$ — because each gap in that list converts into a concrete hydrogen-ion ratio. The lysosomal lumen is held between pH 4.5 and 5.0; the plant vacuole’s sap sits near pH 5.5; the cytosol, the default medium of the cell, holds steady near pH 7.2. Notice what the ladder is NOT: it is not a gradient the cell sits on passively, like temperature in a room. Every rung below neutrality is a deviation that must be actively produced and actively defended, because hydrogen ions leak backward through any membrane and buffers constantly soak up what the pump delivers.',
    },
    {
      kind: 'table',
      caption: 'The pH spine: three compartments, their hydrogen-ion concentrations, and who pays for each reading.',
      head: ['Compartment', 'pH', 'Hydrogen-ion concentration', 'Who maintains it'],
      rows: [
        ['cytosol', '7.2', '≈ 10⁻⁷ M — the near-neutral default', 'buffer systems; nothing needs to pump it far'],
        ['plant vacuole (sap)', '≈ 5.5', '≈ 50-fold the cytosol’s H⁺', 'V-ATPase (and a pyrophosphatase) on the tonoplast'],
        ['lysosomal lumen, upper band', '5.0', 'on the order of 10⁻⁵ M', 'V-ATPase on the lysosomal membrane'],
        ['lysosomal lumen, lower band', '4.5', '≈ 10⁻⁴ to 10⁻⁵ M — about 500-fold the cytosol', 'V-ATPase, running continuously'],
      ],
    },
    {
      kind: 'para',
      text: 'The pump that pays for the ladder is the V-ATPase — the V for vacuolar, because it was first characterised on vacuolar membranes, though the same enzyme family serves every acid compartment of the endomembrane system. It is an ATP-driven proton pump: it hydrolyses ATP, and it uses the released energy to push hydrogen ions from the cytosol, where they are scarce, into the organelle lumen, where they are being made abundant — uphill against the very gradient it is building. Run the arithmetic the other way and the cost becomes vivid. A pH gap of one unit is a factor of ten in hydrogen-ion concentration; a gap of 2.7 units (7.2 down to 4.5) is a factor of about five hundred — the exact power, ten raised to 2.7, is computed in the derivation below. No passive mechanism holds a five-hundred-fold ion ratio across a leaky lipid film; only a continuously running pump does.',
    },
    {
      kind: 'derivation',
      title: 'The hydrogen-ion fold across the ladder',
      statement: 'Convert the pH readings — cytosol 7.2, lysosomal mid-band 4.75, vacuole 5.5, lysosome lower band 4.5 — into hydrogen-ion concentration ratios.',
      steps: [
        {
          label: 'Recall what pH encodes',
          formula: '\\mathrm{pH} = -\\log_{10}[\\mathrm{H}^{+}] \\;\\Rightarrow\\; \\frac{[\\mathrm{H}^{+}]_{A}}{[\\mathrm{H}^{+}]_{B}} = 10^{\\,\\mathrm{pH}_{B} - \\mathrm{pH}_{A}}',
          explanation: 'pH is a logarithmic scale: each unit of pH is a factor of ten in hydrogen-ion concentration. The compartment with the LOWER pH holds the MORE concentrated acid.',
        },
        {
          label: 'Fold at the lysosomal mid-band',
          formula: '10^{\\,7.2 - 4.75} = 10^{2.45} \\approx 280',
          explanation: 'The midpoint of the lysosomal band is 4.75. Ten to the 2.45 is about 282 — the prose keeps the honest rounding ≈ 280-fold. This is the fold an examiner expects when the band, not an endpoint, is quoted.',
        },
        {
          label: 'Fold at the lower band',
          formula: '10^{\\,7.2 - 4.5} = 10^{2.7} \\approx 501 \\approx 500',
          explanation: 'At pH 4.5 the lumen carries roughly five hundred times the hydrogen-ion concentration of the cytosol — the strongest reading on the animal cell’s ladder.',
        },
        {
          label: 'Fold at the vacuole rung',
          formula: '10^{\\,7.2 - 5.5} = 10^{1.7} \\approx 50',
          explanation: 'The plant vacuole’s pH 5.5 is a fifty-fold acidification relative to the cytosol — sour enough for storage chemistry, gentler than the lysosome’s stomach.',
        },
      ],
      result: 'The ladder priced in folds: cytosol → vacuole $10^{1.7} \\approx 50$-fold; cytosol → lysosomal mid-band $10^{2.45} \\approx 280$-fold; cytosol → lysosomal lower band $10^{2.7} \\approx 500$-fold — every fold paid for by the V-ATPase.',
    },
    {
      kind: 'para',
      text: 'Now the paradox that the ladder sets up. The lysosome is a bag of demolition enzymes — proteases that cut proteins, lipases that cut lipids, nucleases that cut nucleic acids — floating at a five-hundred-fold acid edge. Its own membrane is made of the same materials those enzymes digest: proteins and lipids. Why does the stomach not eat itself? The answer is a two-part design, and both parts are examinable. First, the lysosomal membrane is cholesterol-free — an oddity among cellular membranes, since the plasma membrane and the Golgi carry substantial cholesterol; the lack of cholesterol keeps the membrane unusually fluid and, more to the point, changes how its components respond to the lumen’s chemistry. Second, and more visibly, its inner face is heavily glycosylated: the lumenal side of the membrane proteins carries dense forests of sugar chains that project into the lumen like a brush. The hydrolases meet sugar, not protein; the sugars are their own carbohydrates, decorated so densely that the proteases cannot get a purchase. The membrane, in effect, wears armour made of the one material it is not in the business of digesting.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The self-digestion paradox cuts both ways',
      text: 'Examiners like to ask why lysosomal membranes survive their own lumen — but the deeper trap is assuming the protection is chemical magic. It is not: it is architecture. The enzymes are soluble lumen contents; the membrane faces them with glycosylated proteins whose active sites and peptide backbones are shielded by sugar. Break the architecture — isolate the membrane, strip the glycans — and the membrane is digestible like any other. When you answer, name both shields: the cholesterol-free composition AND the heavily glycosylated inner face. Naming one is half a mark.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the pH ladder drawn to scale. The lysosomal band (4.5–5.0), the vacuole rung (≈ 5.5) and the cytosol (7.2) plotted on one axis, with the V-ATPase feeding the lysosome and the hydrogen-ion folds priced on the ledger card.',
      svg: cell4DFig1({ aria: 'The pH ladder drawn to scale: a horizontal axis from pH zero to pH eight with the neutral mark at pH seven, an orange band for the lysosomal lumen between pH four point five and five point zero, a teal marker at pH five point five for the plant vacuole, and a green marker at pH seven point two for the cytosol. A pump box labelled V-ATPase burns ATP and three arrows push hydrogen ions into the lysosomal band. A ledger card prices the folds: about five hundred fold from cytosol to pH four point five, about two hundred eighty fold to the mid-band, about fifty fold to the vacuole. A note explains the pump must run continuously because hydrogen ions leak back and buffers soak them up.' }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'pH ladder', def: 'the lesson’s ordered spine of acidities: lysosomal lumen 4.5–5.0, then the plant vacuole at ≈ 5.5, then the cytosol at 7.2. Each one-unit step on the ladder is a tenfold step in hydrogen-ion concentration.' },
        { term: 'V-ATPase', def: 'the vacuolar-type proton pump: an ATP-hydrolysing rotary enzyme in the lysosomal and tonoplast membranes that pushes H⁺ uphill into the lumen, maintaining every acid reading on the ladder.' },
        { term: 'acid hydrolase', def: 'a hydrolytic enzyme that works only at acid pH — the lysosome’s entire workforce. More than 50 of them share the lumen; the acid pH that optimises them also protects the rest of the cell if one leaks.' },
        { term: 'glycosylated inner face', def: 'the lysosomal membrane’s lumenal surface, carrying dense sugar chains that shield the membrane’s proteins from its own digestive enzymes — half of the answer to the self-digestion paradox.' },
        { term: 'cholesterol-free membrane', def: 'the lysosomal membrane’s odd composition: unlike the plasma membrane and Golgi, it carries essentially no cholesterol — the other half of the self-digestion answer, and a marker the cell uses to sort lysosomal membrane itself.' },
      ],
    },
    {
      kind: 'para',
      text: 'One more consequence of the ladder deserves a line before we move to the enzymes, because it is a favourite viva question: the acid is also a safety catch. Suppose a lysosome ruptures and its hydrolases spill into the cytosol. At pH 7.2 those enzymes are largely inert — acid hydrolases are tuned to work at their acid optimum, and neutral pH shuts them down. The cell that accidentally digests itself with its own leaked enzymes is rare, because the enzymes themselves demand the acidity that the cytosol refuses to provide. The stomach’s danger is contained twice over: once by the membrane, and once by the pH itself.',
    },

    /* ================================================================ */
    /* 2. the hydrolase census and the two digestion paths               */
    /* ================================================================ */
    { kind: 'heading', text: 'The Hydrolase Census and the Two Digestion Paths' },
    {
      kind: 'para',
      text: 'Open the lysosome’s workforce register and the first entry is a population count: the lumen holds more than 50 distinct luminal acid hydrolases, each one a water-using enzyme that cuts a specific class of biological polymer. The census is best memorised not as a list of fifty names — nobody memorises fifty names — but as four families, each named by the substrate class it digests. The naming convention is the exam’s gift: the enzyme’s name tells you its substrate and the -ase suffix tells you it is an enzyme, so the census reads itself.',
    },
    {
      kind: 'table',
      caption: 'The hydrolase census by substrate class: four families cover the cell’s four great polymers.',
      head: ['Family', 'Substrate class', 'Cut product', 'Example job in the lumen'],
      rows: [
        ['proteases', 'proteins', 'amino acids, short peptides', 'dismantles a swallowed bacterium’s flagellin; recycles a worn membrane pump'],
        ['lipases', 'lipids', 'fatty acids, glycerol', 'strips a mitochondrion’s membranes down to breath-sized molecules'],
        ['nucleases', 'DNA and RNA', 'nucleotides', 'digests the genome of an engulfed pathogen; recycles ribosomes'],
        ['phosphatases', 'phosphate esters', 'dephosphorylated product + inorganic phosphate', 'acid phosphatase — de Duve’s marker enzyme, the census’s founding member'],
      ],
    },
    {
      kind: 'para',
      text: 'Two features of the census deserve emphasis. First, its breadth: between the four families, essentially every biological macromolecule has a dedicated enzyme waiting in the lumen — there is no structure the cell can build that its stomach cannot un-build. Second, its specificity: each hydrolase cuts ONE substrate class, which is why the failure of a single enzyme (as we will see with Tay-Sachs) produces one specific pile-up rather than general indigestion. A warehouse with more than 50 specialised demolition tools, not one universal solvent.',
    },
    {
      kind: 'para',
      text: 'Who delivers the freight? Lesson 4.3 supplied the address system: the mannose-6-phosphate tag, written onto the hydrolases in the Golgi’s cis stack by GlcNAc phosphotransferase, read by M6P receptors in the trans Golgi network, and packed into clathrin-coated vesicles bound for endosomes. Follow one tagged enzyme and the route is the sorting craft’s triumph: Golgi → endosome → lysosome, with the vesicle shedding its coat and fusing, and the enzyme arriving in an increasingly acidic lumen that activates it on arrival. I-cell disease — the tag-writer missing — was the proof that the route is the tag: without M6P marks, the hydrolases default to the house’s other address, the secretion pathway, and are dumped uselessly outside the cell while the lysosome stands empty.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the two digestion paths converge on one stomach. Outside-in: phagocytosis engulfs a particle into a food vacuole. Inside-out: autophagy wraps a worn organelle in a double-membraned autophagosome. Both fuse with the lysosome; both end in monomers recycled to the cytosol.',
      svg: cell4DFig4({ aria: 'Two digestion paths converge on a central lysosome drawn as a large circle filled with red enzyme dots and badged pH four point five to five point zero. On the left, the plasma membrane engulfs particles into a food vacuole labelled phagocytosis, with an arrow labelled fusion pointing to the lysosome. On the right, a worn mitochondrion is wrapped in a double membrane labelled autophagy, forming an autophagosome whose arrow labelled fusion also points to the lysosome. Below, an arrow leads from the lysosome to a card reading the digestive vacuole — recycling, with monomers crossing out to the cytosol.' }),
    },
    {
      kind: 'para',
      text: 'The traffic into the stomach runs on two roads, and the figure walks both. The outside-in road is phagocytosis — literally, cell eating. A cell, typically a free-living amoeba or a macrophage of the immune system, flows its plasma membrane around a particle: a bacterium, a fungal spore, food debris. The membrane closes around it and pinches off as a FOOD VACUOLE (also called a phagosome) — a sac of outside-world cargo wearing an inside membrane. The food vacuole then does the single most important move in this lesson: it FUSES with a lysosome, pouring the acid and the enzymes into one continuous lumen. Digestion proceeds inside the merged compartment — sometimes called a digestive vacuole — until the cargo is cut down to monomers that cross the membrane out into the cytosol. What cannot be cut stays stored in the merged vacuole as residual bodies.',
    },
    {
      kind: 'para',
      text: 'The inside-out road is autophagy — literally, self-eating. Here the cargo is the cell’s OWN components: a mitochondrion whose membranes have gone leaky, a ribosome cluster from a stalled translation run, a protein aggregate the chaperones gave up on. A cup-shaped double membrane grows around the cargo and seals into an AUTOPHAGOSOME — the only double-membraned vesicle in this chapter’s cast — with the cargo sitting between its two membranes. The autophagosome then fuses with a lysosome exactly as the food vacuole did; the inner membrane and the cargo are dissolved, and the outer membrane’s lipids join the lysosomal stock. The loop closes: autophagosome → fusion → recycling. The cell is not just eating others; it is eating itself on purpose, the parts it has finished with, and living on the salvage.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Autophagy is why starving cells survive',
      text: 'The recycling loop is not housekeeping vanity — it is a survival line. A cell cut off from food does not begin by dying; it begins by eating itself selectively, digesting its least essential components and living on the released amino acids and fatty acids. The same loop clears damaged organelles in every cell, every day, and its failure is tied to aging and to neurodegeneration. When an examiner asks for the FUNCTION of autophagy, the two-mark answer is: intracellular recycling — salvage of the cell’s own worn parts into reusable monomers, under starvation a source of building blocks and energy.',
    },
    {
      kind: 'para',
      text: 'Keep the two roads’ vocabulary straight, because the exam trades on the confusion: the FOOD VACUOLE is the phagocytosis product, formed at the plasma membrane from outside cargo; the AUTOPHAGOSOME is the autophagy product, formed inside the cytoplasm around inside cargo, and it is double-membraned where the food vacuole is single. Both are pre-lysosomal: neither digests anything until the fusion that admits the acid. The single-membrane bag that has already fused and turned sour is the digestive vacuole; a lysosome that has stockpiled undigested residue is a residual body. The names map the stages of one pipeline.',
    },

    /* ================================================================ */
    /* 3. the discovery register                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Discovery Register: de Duve and the Latency Experiment' },
    {
      kind: 'para',
      text: 'Science in this book is always an evidence chain, and the lysosome’s chain begins with a measurement that refused to make sense. In 1949, Christian de Duve was studying how the liver handles carbohydrate, fractionating rat-liver homogenate in the centrifuge, when a side measurement began to misbehave. He was tracking the enzyme acid phosphatase — a phosphatase that works at acid pH — and its activity in his fractions was erratic: some preparations showed almost none, some showed plenty. A careless chemist would have binned the inconsistency. de Duve instead asked what variable his careless fractions had varied, and the answer was embarrassing in the best scientific way: how much the homogenate had been damaged. Gently prepared homogenate, with vesicles intact, showed LOW acid-phosphatase activity. Homogenate that had been ground hard enough to shear vesicles open showed the FULL activity.',
    },
    {
      kind: 'para',
      text: 'Pause on the logic, because this is the lesson’s most beautiful inference. The enzyme content of the two preparations was the same — the same liver, the same amount of enzyme protein — but the MEASURED activity differed enormously. If activity differs while enzyme amount does not, then something must be HIDING the enzyme from its substrate in the intact preparation. What hides a soluble enzyme from a soluble substrate? A membrane. And so the enzymes must live INSIDE membrane-bound sacs, accessible to the substrate only when those sacs break. de Duve called the phenomenon LATENCY — the activity sleeps behind a membrane until the membrane is broken. The experiment needs only two conditions and one conclusion: intact homogenate, low activity; sheared homogenate, full activity; therefore the enzyme was there all along, packaged behind an intact membrane.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the latency experiment as a four-panel strip. Panel 1: intact homogenate, substrate locked out — activity LOW. Panel 2: sheared homogenate, substrate let in — activity FULL. Panel 3: the readout as bars — same enzyme, different access. Panel 4: the conclusion badge — LATENCY, and the organelle named in 1955.',
      svg: cell4DFig2({ aria: 'The latency experiment as four panels. Panel one, intact homogenate: four vesicle circles each holding red enzyme dots, with substrate added outside unable to enter, and a badge reading activity low. Panel two, sheared homogenate: the vesicles are broken arcs with the red dots spilled out to meet the substrate, badged activity full. Panel three, the readout: a small bar chart with a low intact bar and a tall sheared bar, captioned same enzyme amount, only access differs. Panel four, the conclusion: a badge reading LATENCY, the enzyme was there all along, an intact membrane hid it, and the lysosome named nineteen fifty-five.' }),
    },
    {
      kind: 'para',
      text: 'With latency established, de Duve’s group spent the early 1950s purifying the vesicles themselves — proving they were distinct organelles with their own density, their own membrane, and a lumen loaded with a whole SUITE of acid hydrolases, not just acid phosphatase. By 1955 the organelle had a name: the lysosome. The 1949 observation was six years old; the organelle it implied was now on the books. And the story has one more beat that examiners adore: in 1974, Christian de Duve shared the Nobel Prize in Physiology or Medicine with Albert Claude and George Palade — for the founding of the endomembrane field, the same field this chapter walks. The prize came 25 years after the observation: 1949 to 1974. A quarter of a century between noticing that an enzyme hides, and Stockholm. That interval is itself a lesson: the ground between an anomaly and a cell-biology textbook is measured in decades of fractionation, imaging and argument.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1949 → 1955 → 1974 — the register in three dates',
      text: '1949: de Duve observes acid-phosphatase LATENCY — activity appears only after the vesicles are broken. 1955: the vesicles are purified and characterised; de Duve names them lysosomes, six years after the observation. 1974: the Nobel Prize in Physiology or Medicine goes to Albert Claude, Christian de Duve and George Palade, 25 years after 1949, for the discoveries that founded the endomembrane system as a field. When an exam asks for the dates, give all three and the intervals: naming 6 years after the observation, the Nobel 25 years after it.',
    },
    {
      kind: 'para',
      text: 'Notice what the latency experiment teaches about measurement itself, because the exam sometimes asks for it in general form. Every biochemical assay silently assumes the enzyme and the substrate can meet. If they are separated by a membrane, the assay does not read zero activity — it reads the leakage rate, which is small but not nil, which is exactly why de Duve’s numbers looked ERRATIC rather than empty. The general law: an enzyme’s measured activity is a product of how much enzyme there is and how much ACCESS there is. Fractionation artefacts, latency, the need for detergent in assay buffers — all are that one law wearing different clothes.',
    },

    /* ================================================================ */
    /* 4. Tay-Sachs — the stomach’s failure mode                         */
    /* ================================================================ */
    { kind: 'heading', text: 'Tay-Sachs: the Stomach’s Failure Mode' },
    {
      kind: 'para',
      text: 'The census has more than 50 enzymes, and each one is a single point of failure. Tay-Sachs disease is the exam’s canonical demonstration. The enzyme is beta-hexosaminidase A, written HEXA — a lysosomal hydrolase whose substrate is a particular ganglioside: GM2, a fatty glycolipid of neuronal membranes, with a sugar head whose last sugar HEXA clips off. If the HEXA gene’s product is missing or broken, one specific chemistry stops: GM2 can no longer be trimmed. The fat molecule is not poisonous to anything else — it simply cannot be dismantled. So it accumulates, molecule by molecule, inside the lysosomes of neurons, swelling them into lipid-stuffed balloons that crowd the cell from within. The substrate of the failed enzyme names the disease’s molecular lesion: GM2 ganglioside storage.',
    },
    {
      kind: 'para',
      text: 'The clinical course must be stated honestly, because half-measures here are worse than none. In the classic infantile form, a baby who seemed healthy in the first months begins to miss developmental milestones; an exaggerated startle reflex appears; blindness follows, then seizures, then paralysis. Death usually comes before the fourth birthday. There is, at the time of writing, no cure that reverses the course; care is supportive. The reason a disease of ONE enzyme out of more than 50 is this devastating is anatomical: the substrate GM2 is a major lipid of NEURONAL membranes, so the pile-up happens in exactly the cells the body can least afford to lose and cannot replace.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The exam’s Tay-Sachs trap: name the pair',
      text: 'The single most common lost mark in this topic is swapping the pair: the DEFICIENT enzyme is HEXA (beta-hexosaminidase A) and the ACCUMULATING substrate is GM2 ganglioside — not the other way round, not "hexosaminidase accumulates", not "GM2 is deficient". Write the sentence twice in revision: HEXA deficient, GM2 accumulates, in neurons, autosomal recessive. A fourth trap: Tay-Sachs is recessive, so CARRIERS — one working copy, one broken copy — are healthy; only a child inheriting broken copies from both parents is affected.',
    },
    {
      kind: 'para',
      text: 'Tay-Sachs is also the lesson’s register of population arithmetic and medical ethics. The disease is rare in most populations but concentrated among Ashkenazi Jews — Jews of central and eastern European ancestry — where the carrier frequency is about 1 in 30. Convert that: $1/30 \\times 100 \\approx 3.3$ — about 3.3% of the population carries one broken HEXA copy, and shows no symptoms, because one working copy suffices. Recessive diseases hide in carriers, and only the meeting of two carriers exposes them: if two carriers have a child, each parent hands on their broken copy or their working copy independently, so one pregnancy in four receives both broken copies and is affected. That 1-in-4 figure, matched against the 1-in-30 carrier frequency, is what makes screening powerful: since the 1970s, community carrier-screening programmes among Ashkenazi populations — testing blood or cheek samples for the broken HEXA allele — have cut the disease’s incidence in that population by more than 90%. A stomach enzyme’s failure mode became one of public health’s quiet triumphs, built entirely on arithmetic a school student can reproduce.',
    },
    {
      kind: 'para',
      text: 'The exam’s ethics hook lives here, and it is worth one careful sentence: carrier screening works because the genetics is simple — one gene, one enzyme, recessive inheritance, a definable at-risk population — and because the test is cheap, voluntary and paired with counselling. When an exam question frames Tay-Sachs screening, the expected answer names BOTH the science (recessive inheritance, the 1/30 and 1/4 figures) and the ethics (informed consent, voluntary participation, counselling before and after the test). The same template — one enzyme, one substrate, carriers hidden in a population — generalises to the whole family of lysosomal storage diseases the MCAT loves: each is the stomach failing at ONE tool of its more-than-50 census.',
    },

    /* ================================================================ */
    /* 5. the plant vacuole                                              */
    /* ================================================================ */
    { kind: 'heading', text: 'The Plant Vacuole: Turgor, Storage and the 90% Claim' },
    {
      kind: 'para',
      text: 'Cross the kingdom line and the same architectural idea — one membrane around a large fluid interior — is scaled until it dominates the cell. The plant vacuole is the lysosome’s enormous cousin: a sac bounded by a single membrane called the TONOPLAST, filled with sap rather than enzyme soup, and grown so large that in a mature cell it commonly claims up to ~90% of the cell’s total volume. Run the share the honest way: if the vacuole is 90% of the volume, the remaining cytoplasm — every nucleus, chloroplast and mitochondrion the cell owns — is squeezed into the 10% shell between the tonoplast and the wall. That squeeze is not an accident; it is the design. Concentrating the cytoplasm into a thin shell against the wall shortens diffusion distances and lets a plant cell grow to sizes that would drown an animal cell’s cytoplasm in diffusion time.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'storage: the vacuole holds the cell’s reserves and its chemistry sets — ions such as potassium and chloride, sugars, amino acids, and the wastes the cell needs to sequester away from the cytosol;',
        'pigment and colour: the anthocyanin pigments that colour petals, beetroot and red cabbage are stored vacuolar chemistry — the colour of a flower is the colour of its sap;',
        'waste and defence: bitter alkaloids, tannins and other deterrents are parked in the vacuole, where herbivores chewing the leaf meet them at full concentration;',
        'digestion: the sap is acidic — pH ≈ 5.5, the middle rung of the lesson’s ladder — and the tonoplast carries V-ATPases that maintain it; hydrolases are delivered to it, and the vacuole digests as the lysosome does, if more gently;',
        'water and turgor: above all, the vacuole is the cell’s water tank — and the pressure of that water against the wall is the subject of the next figure.',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the turgor register. Left: a turgid cell with the vacuole’s ≈ 90% volume share shaded to scale, water flowing in, turgor pressing the wall at ≈ 0.3–1 MPa. Right: a flaccid cell after water loss — the wall keeps its shape, the press is gone, the leaf wilts.',
      svg: cell4DFig3({ aria: 'The turgor register: on the left a turgid plant cell drawn as a rounded rectangle with a large shaded vacuole filling about ninety percent of the interior, labelled shaded to scale, with cytoplasm as a thin ten percent shell, arrows showing water flowing in, and a caption that turgor presses the wall at roughly zero point three to one megapascal, three to ten atmospheres. On the right a flaccid cell of the same wall size with a shrunken vacuole, dashed lines showing the membrane pulling away from the wall, arrows showing water flowing out, and a caption that turgor falls and the leaf wilts. A bottom band states the wilting leaf is a turgor story: the cell does not lose its wall, it loses its water.' }),
    },
    {
      kind: 'para',
      text: 'Turgor is the word for the press. A plant cell in water takes water up by osmosis — the sap, loaded with ions and sugars, is a more concentrated solution than the cell’s surroundings, so water flows in through the semipermeable membrane. In an animal cell the inflow would swell and finally burst the cell; the plant cell’s rigid wall forbids the burst. Instead the inflow pressurises the vacuole, and the tonoplast presses the cytoplasm against the wall, and the wall pushes back with an equal and opposite force. That internal hydrostatic pressure — turgor pressure — runs at several atmospheres in a healthy cell: the hedged figure is 0.3 to 1 megapascal, and since one atmosphere is 101.325 kilopascals, that band is roughly 3 to 10 atmospheres. A leaf is a bundle of hydraulic cells; a crisp lettuce leaf is turgor, and a limp one is its absence. The wilting leaf is not losing its wall — the wall is still there, exactly the shape it was. It has lost its water, and with the water, the press.',
    },
    {
      kind: 'derivation',
      title: 'The turgor hedge: from megapascals to atmospheres',
      statement: 'Convert the hedged turgor range 0.3 to 1 MPa into atmospheres, and confirm the phrase "several atmospheres".',
      steps: [
        {
          label: 'Fix the conversion constant',
          formula: '1\\ \\text{atm} = 101325\\ \\text{Pa} = 0.101325\\ \\text{MPa}',
          explanation: 'One standard atmosphere is 101325 pascals by definition, so one megapascal — a million pascals — is just under ten atmospheres.',
        },
        {
          label: 'Convert the top of the band',
          formula: '1\\ \\text{MPa} = \\frac{10^{6}}{101325}\\ \\text{atm} \\approx 9.87\\ \\text{atm} \\approx 10\\ \\text{atm}',
          explanation: 'The strongest turgor readings in the hedge approach ten atmospheres — the pressure a car tyre carries.',
        },
        {
          label: 'Convert the bottom of the band',
          formula: '0.3\\ \\text{MPa} \\approx 0.3 \\times 9.87 \\approx 2.96 \\approx 3\\ \\text{atm}',
          explanation: 'Even the gentlest healthy reading is about three atmospheres — far more than the pressure differences animal cells tolerate.',
        },
        {
          label: 'Judge the phrase',
          formula: '0.3\\text{–}1\\ \\text{MPa} \\approx 3\\text{–}10\\ \\text{atm} \\;\\Rightarrow\\; \\text{several atmospheres}',
          explanation: 'The whole band lies between three and ten atmospheres, so the textbook phrase "several atmospheres" is the honest summary — quote the band when precision is asked for.',
        },
      ],
      result: 'Turgor pressure: $0.3\\text{–}1\\ \\text{MPa} \\approx 3\\text{–}10\\ \\text{atm}$ — several atmospheres pressing the cytoplasm against the wall, and the wall pressing back.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'tonoplast', def: 'the single membrane bounding the plant vacuole — the vacuole’s counterpart of the lysosomal membrane, studded with V-ATPases that hold the sap near pH 5.5 and with transporters that load the stored ions and pigments.' },
        { term: 'turgor pressure', def: 'the hydrostatic pressure inside a plant cell, produced when osmotic inflow swells the vacuole and the rigid cell wall resists. Healthy cells run at 0.3–1 MPa — roughly 3 to 10 atmospheres; its loss is wilting.' },
        { term: 'central vacuole', def: 'the plant cell’s largest organelle, up to ~90% of a mature cell’s volume, forcing the cytoplasm into a thin 10% shell against the wall — the design that keeps diffusion distances short in a huge cell.' },
        { term: 'plasmolysis', def: 'what happens when a turgid plant cell is placed in a solution saltier than its sap: water flows OUT, the vacuole shrinks, and the membrane pulls away from the wall — the flaccid extreme, the classroom demonstration of osmosis.' },
        { term: 'lysosomal storage disease', def: 'the family of failures this lesson’s Tay-Sachs represents: one acid hydrolase of the more-than-50 census missing, its specific substrate accumulating in the lumen. Each disease names its failed enzyme and its stored substrate.' },
      ],
    },

    /* ================================================================ */
    /* 6. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations: the Lesson’s Numbers, Computed' },
    {
      kind: 'para',
      text: 'Three computations carry this lesson’s arithmetic: the hydrogen-ion fold between cytosol and stomach, the carrier arithmetic of a recessive disease, and the volume accounting of the vacuole’s 90% claim. Each is worked below in full, because each is a reproducible examination answer — the kind where the method earns the marks, not the memory.',
    },
    {
      kind: 'example',
      title: 'Compute the hydrogen-ion fold between the cytosol (pH 7.2) and the lysosomal mid-band (pH 4.75), and interpret it.',
      steps: [
        'Setup — the fold between two pH readings rests on the definition of pH: each unit is a factor of ten in hydrogen-ion concentration.',
        'Move 1 — write the difference: $7.2 - 4.75 = 2.45$ pH units separate the cytosol from the mid-band of the lysosomal range 4.5–5.0.',
        'Move 2 — convert units to a ratio: the fold is $10^{7.2-4.75} = 10^{2.45}$.',
        'Move 3 — evaluate: $10^{2.45} \\approx 282$ — the prose keeps the honest rounding ≈ 280-fold.',
        'Check — read the log back: $\\log_{10} 282 \\approx 2.45$, the gap we started with; the arithmetic closes.',
        'Interpret — the lumen at pH 4.75 holds about 280 times the hydrogen-ion concentration of the cytosol, and about 500-fold at the band’s lower edge (pH 4.5, a $10^{2.7}$ gap). The V-ATPase maintains whichever figure is quoted, against leakage, continuously.',
      ],
      answer: 'The cytosol-to-mid-band fold is $10^{2.45} \\approx 280$ — the stomach runs at roughly a 280-fold hydrogen-ion edge over the cytosol it sits in.',
    },
    {
      kind: 'example',
      title: 'A population carries broken HEXA alleles at 1 in 30. Compute the carrier percentage, the risk to the child of two carriers, and the population-wide affected rate if pairing is random.',
      steps: [
        'Setup — three figures, three different questions: how common carriers are, what two carriers risk, and what the population risk is when the two are combined.',
        'Move 1 — carrier frequency as a percentage: $1/30 \\times 100 \\approx 3.3$ — about 3.3% of the population carries one broken copy, with no symptoms, because one working HEXA copy suffices.',
        'Move 2 — the two-carrier risk: each carrier passes the broken allele with probability 1/2; a child of two carriers is affected only if it receives both: $1/2 \\times 1/2 = 1/4$ — one pregnancy in four.',
        'Move 3 — combine honestly: if carriers pair at random, the chance a random couple are BOTH carriers is $(1/30) \\times (1/30) = 1/900$, and the chance such a couple has an affected child is $1/4$; the population-wide rate is therefore $1/900 \\times 1/4 \\approx 1/3600 \\approx 0.03\\%$.',
        'Hedge — the hedge matters: the disease concentrates where carriers are more common or where families share ancestry, which is exactly why community screening among the group where 1/30 holds is effective while a random-pairing national average understates the local risk.',
        'Interpret — screening converts the hidden 3.3% into known carriers: informed couples can plan, and the programme arithmetic — identify carriers, counsel, let choices follow — cut the incidence by more than 90% where it was applied.',
      ],
      answer: 'Carriers: $1/30 \\approx 3.3\\%$; two carriers risk $1/4$ affected pregnancies; random pairing puts the population rate near 1 in 3600 — and the hedge is why the screening register targets the population where the 1/30 holds.',
    },
    {
      kind: 'example',
      title: 'A mature plant cell claims a vacuole of 90% of its volume. Compute the cytoplasm’s share, and explain the surface-to-volume consequence for the shell the organelles live in.',
      steps: [
        'Setup — one number, two readings: what the 90% claim leaves behind, and what the remainder does for the cell.',
        'Move 1 — the shell: if the vacuole holds 90% of the volume, the cytoplasm holds $100 - 90 = 10\\%$ — a thin layer pressed between the tonoplast and the cell wall.',
        'Move 2 — the squeeze factor: compare with a young cell whose vacuole is small: the same cytoplasm that once filled much of the cell now lives in a tenth of it — a tenfold concentration of the living machinery into the shell.',
        'Move 3 — the diffusion consequence: a shell pressed against the wall keeps every chloroplast and mitochondrion within a few micrometres of the outside world; had the cell grown with its cytoplasm filling the whole volume, an organelle at the centre would wait on diffusion across the full radius.',
        'Move 4 — the growth consequence: this is how plant cells get huge. The vacuole can swell almost without limit — water is cheap — and the cell enlarges by inflating a sac, not by making new cytoplasm; the cytoplasm stretches into a thinner and thinner shell while staying close to the wall.',
        'Hence — the 90% claim is a design: the vacuole takes the volume so the cytoplasm can keep the surface.',
      ],
      answer: 'Cytoplasm share: $100 - 90 = 10\\%$ — a tenfold squeeze into a thin wall-hugging shell, which keeps diffusion distances short and lets the cell grow large by inflating the vacuole.',
    },

    /* ================================================================ */
    /* 7. the exam corner                                                */
    /* ================================================================ */
    { kind: 'heading', text: 'The Exam Corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this lesson meets the examinations',
      text: 'NEET: the NCERT phrase "suicide bags of the cell" is the expected descriptor for lysosomes — and the honest correction is expected with it: the bag is a recycling plant that digests the cell’s own worn parts on purpose (autophagy); it digests the WHOLE cell only in programmed death, and the enzymes work only at acid pH, which is why a ruptured lysosome usually does not digest the neutral cytosol. MCAT: lysosomal storage diseases as a family — one missing hydrolase, its substrate stored, recessive inheritance; Tay-Sachs (HEXA, GM2) is the canonical pair. IBO: autophagy as a recycling loop and vacuole turgor as osmotic pressure against a wall — quantitative, with the 0.3–1 MPa hedge. IB and A-Level: the pH ladder with the V-ATPase as an active-transport case study, and de Duve’s latency experiment as experimental design — same enzyme, different access, one inference.',
    },
    {
      kind: 'para',
      text: 'The lesson’s numbers, gathered for revision: the ladder $4.5 < 5.0 < 5.5 < 7.2$; the folds ≈ 500-fold (pH 4.5), ≈ 280-fold (mid-band 4.75), ≈ 50-fold (pH 5.5); the census more than 50 acid hydrolases in four substrate families; the register 1949 → 1955 → 1974, observation to naming in 6 years, observation to Nobel in 25; Tay-Sachs as HEXA deficient and GM2 accumulated, carriers about 1 in 30 ≈ 3.3% among Ashkenazi populations with a 1-in-4 risk for two-carrier couples; the vacuole at up to ~90% of a mature cell’s volume behind the tonoplast; turgor at 0.3–1 MPa, several atmospheres. Each figure has a worked path in this lesson; the exercises that follow drill each path until it is automatic.',
    },
    {
      kind: 'formula',
      name: 'The pH-fold rule',
      latex: '\\frac{[\\mathrm{H}^{+}]_{A}}{[\\mathrm{H}^{+}]_{B}} = 10^{\\,\\mathrm{pH}_{B} - \\mathrm{pH}_{A}}',
      note: 'the fold between two compartments is ten raised to the pH gap; cytosol 7.2 to lysosomal mid-band 4.75 gives a fold of about 280.',
    },
    {
      kind: 'formula',
      name: 'The carrier risk rule',
      latex: 'P(\\text{affected}) = P(\\text{both parents carriers}) \\times \\tfrac{1}{4}',
      note: 'recessive inheritance: carriers at 1/30 pair at random → (1/30)² × 1/4 ≈ 1/3600; two known carriers → exactly 1/4.',
    },
    {
      kind: 'formula',
      name: 'The turgor conversion',
      latex: '1\\ \\text{MPa} \\approx 9.87\\ \\text{atm}',
      note: 'the hedged turgor band 0.3–1 MPa reads ≈ 3–10 atmospheres — the "several atmospheres" of the wilting-leaf story.',
    },

    /* ================================================================ */
    /* 8. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'Lysosomes and Vacuoles — five quick checks',
      items: [
        {
          q: 'What keeps the lysosomal lumen at pH 4.5–5.0, and what does that mechanism consume?',
          options: [
            'the V-ATPase hydrolyses ATP and uses the energy to pump H⁺ into the lumen, against its gradient',
            'acid diffuses passively in from the cytosol, which is naturally more acidic',
            'the Na⁺/K⁺-ATPase of the plasma membrane runs in reverse on the lysosomal membrane',
            'the Golgi donates buffered fluid until the lumen settles at the right pH',
            'the acid hydrolases themselves release hydrogen ions as a by-product of hydrolysis',
          ],
          answer: 0,
          explain: 'Option A is the pinned mechanism: the V-ATPase burns ATP to push H⁺ UP its gradient into the lumen — a five-hundred-fold ratio no passive process can hold, and the pump must run continuously against leakage. Option B fails because the cytosol at pH 7.2 is LESS acidic than the lumen, so diffusion would run the wrong way. Option C names a plasma-membrane ion pump, not a lysosomal one. Option D describes no such mechanism. Option E is invented — hydrolysis does not acidify the lumen to order.',
        },
        {
          q: 'In de Duve\u2019s latency experiment, intact homogenate shows low acid-phosphatase activity while sheared homogenate shows full activity. What follows?',
          options: [
            'the enzyme is synthesised only after the vesicles are broken',
            'the substrate is destroyed by homogenisation unless the vesicles are intact',
            'acid phosphatase prefers neutral pH, so shearing makes the medium more neutral',
            'the enzyme was present all along, packaged behind intact membranes that kept it from the substrate',
            'the lysosome digests its own membrane when sheared, releasing acid',
          ],
          answer: 3,
          explain: 'Option D is the pinned inference: same enzyme amount, different ACCESS — so something hides the enzyme from the substrate, and that something is the vesicle membrane. The activity is LATENT behind an intact membrane. Options A and E invent new chemistry that the control (same homogenate, only broken differently) rules out. Option B contradicts the data — the sheared tube shows MORE activity, not less. Option C misreads the assay: nothing about pH changes with shearing.',
        },
        {
          q: 'Tay-Sachs disease is best described by which molecular pair?',
          options: [
            'GM2 ganglioside is deficient; HEXA accumulates in the lysosome',
            'an autosomal dominant defect of the V-ATPase that over-acidifies neurons',
            'HEXA (beta-hexosaminidase A) is deficient, so GM2 ganglioside accumulates inside neuronal lysosomes',
            'a missing lipase that fails to digest any membrane lipid whatsoever',
            'a plasma-membrane enzyme defect that blocks ganglioside synthesis at the cell surface',
          ],
          answer: 2,
          explain: 'Option C carries the pinned pair: the DEFICIENT enzyme is HEXA, the ACCUMULATING substrate is GM2 ganglioside, the scene of the pile-up is the neuronal lysosome, and the inheritance is autosomal recessive. Option A swaps the pair — the classic lost mark. Option B invents both a wrong gene and a wrong inheritance pattern. Option D overstates the breadth: the census has more than 50 enzymes, and each cuts ONE substrate class, so one failure means one specific pile-up. Option E misplaces the defect at the plasma membrane and in the synthetic direction.',
        },
        {
          q: 'In a mature plant cell, the central vacuole commonly occupies how much of the cell\u2019s total volume?',
          options: [
            'up to about 90%, squeezing the cytoplasm into a thin shell against the wall',
            'about 50%, evenly sharing the interior with the cytoplasm',
            'about 10%, a small storage droplet among the organelles',
            'about 5%, since the chloroplasts fill most of a plant cell',
            'essentially 99%, leaving no cytoplasm at all',
          ],
          answer: 0,
          explain: 'Option A is the pinned claim: up to ~90% of a mature cell\u2019s volume, which leaves the organelles pressed into a 10% shell against the wall — a design that keeps diffusion distances short. Option B describes a young cell, not a mature one. Option C inverts the shares. Option D confuses the vacuole with the chloroplasts, which live in the thin shell. Option E overstates: the cell always keeps a living shell of cytoplasm — the nucleus and the machinery cannot be deleted.',
        },
        {
          q: 'A lettuce leaf left overnight in dry air goes limp. What has actually happened inside each cell?',
          options: [
            'the cell wall has been enzymatically dissolved, so the cell collapses',
            'the vacuole has digested its own hydrolases, so the cell loses its juice',
            'the cytosol has gone acidic, killing the cytoplasm',
            'the tonoplast has burst and spilled the sap into the wall',
            'turgor pressure has fallen — water left the vacuole, and with it the internal press, while the wall itself is unchanged',
          ],
          answer: 4,
          explain: 'Option E is the turgor story: the leaf loses water, the vacuole shrinks, the press against the wall falls, and the wall keeps its shape. A limp leaf is a pressure story, not a structural one. Option A is wrong because the wall is still there, exactly as rigid as before. Option B invents self-digestion of enzymes. Option C invents acidification of the cytosol, which pH homeostasis forbids. Option D describes rupture, which is damage, not wilting.',
        },
      ],
    },

    /* ================================================================ */
    /* 9. exercises                                                      */
    /* ================================================================ */
    {
      kind: 'exercises',
      title: 'Exam-style drill: the stomach, the sap and their arithmetic',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the lysosome in one sentence carrying its three defining features, and name the four substrate-class families of its hydrolase census.',
              solution: [
                'Sol. One sentence, three features; then the census as four families.',
                'The definition: the lysosome is a single-membraned organelle holding more than 50 acid hydrolases at a lumenal pH of 4.5–5.0 maintained by the V-ATPase.',
                'The three features: one membrane, an acid lumen, and a workforce of acid hydrolases.',
                'The census by substrate class: proteases cut proteins; lipases cut lipids; nucleases cut DNA and RNA; phosphatases cut phosphate esters.',
                'Hence: one membrane + acid lumen + acid hydrolases; proteases, lipases, nucleases, phosphatases.',
              ],
              answer: 'A single-membraned organelle with an acid lumen (pH 4.5–5.0, V-ATPase-maintained) holding more than 50 acid hydrolases; the families are proteases, lipases, nucleases and phosphatases.',
            },
            {
              q: 'Name the membrane of the plant vacuole and state three distinct functions of the vacuole in a mature cell.',
              solution: [
                'Sol. The membrane has a name of its own; the functions are best listed by what the sap holds.',
                'The membrane: the TONOPLAST — the single membrane bounding the vacuole, carrying the V-ATPases that hold the sap near pH 5.5.',
                'Function (i): storage — ions, sugars, amino acids and reserves held where the cytosol does not have to carry them.',
                'Function (ii): waste and defence — bitter alkaloids and tannins parked at full concentration away from the cytosol, meeting herbivores at the wall.',
                'Function (iii): water and turgor — the sap draws water in by osmosis, and the resulting press against the wall keeps leaves crisp and stems erect.',
                'Hence: tonoplast; storage, defence-parking, and turgor (with digestion at pH 5.5 a fourth worth naming).',
              ],
              answer: 'The tonoplast; three of — storage of ions and reserves, parking of defensive wastes and pigments, turgor generation, and gentle digestion at pH ≈ 5.5.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Order the four pH readings 4.5, 5.0, 5.5 and 7.2 onto the lesson\u2019s ladder, name the compartment each belongs to, and explain why a hydrolase that leaks into the cytosol is usually harmless.',
              solution: [
                'Sol. Order first, then label, then the leak.',
                'The ladder: $4.5 < 5.0 < 5.5 < 7.2$ — lower pH means more concentrated acid.',
                'The labels: 4.5 and 5.0 are the two edges of the lysosomal band; 5.5 is the plant vacuole\u2019s sap; 7.2 is the cytosol.',
                'The leak: an acid hydrolase is TUNED to its acid optimum; at the cytosol\u2019s pH 7.2 it is largely inert, so a few escaped enzymes find neither their acidity nor their working conditions.',
                'Hence: 4.5 (lysosome, lower edge) < 5.0 (lysosome, upper edge) < 5.5 (vacuole) < 7.2 (cytosol); a leaked hydrolase is a fish out of water — the pH it demands exists only inside the organelle.',
              ],
              answer: '4.5 < 5.0 (both lysosomal band) < 5.5 (plant vacuole) < 7.2 (cytosol); a leaked acid hydrolase is inert at the cytosol\u2019s neutral pH, so the leak is usually survivable.',
            },
            {
              q: 'Reconstruct de Duve\u2019s latency experiment: state the two conditions, the measured difference, and the single conclusion that forced the existence of membrane-bound digestive sacs.',
              figures: [{ caption: 'The latency readout as two bars: the intact tube reads LOW, the sheared tube reads FULL — same enzyme, only access differs.', svg: cell4DS2({ aria: 'A small bar chart titled the latency readout: same enzyme, two accesses. A low amber bar labelled intact vesicles reading LOW, and a tall orange bar labelled sheared vesicles reading FULL, with a dashed gap between their heights labelled the gap is the membrane\u2019s work. A badge beneath reads activity appears only when the vesicles break, LATENCY.' }) }],
              solution: [
                'Sol. Two conditions, one difference, one inference.',
                'Condition 1 — intact: homogenate prepared gently, vesicles whole; substrate added; acid-phosphatase activity reads LOW.',
                'Condition 2 — sheared: the same homogenate ground hard enough to break vesicles; the same substrate now meets the enzyme; activity reads FULL.',
                'The inference: the enzyme AMOUNT did not change — only its ACCESS did — so something membrane-shaped must have hidden the enzyme from its substrate; the activity was LATENT.',
                'Hence: intact → low, sheared → full; the digestive enzymes live inside membrane-bound sacs, and 1955 names them lysosomes.',
              ],
              answer: 'Intact homogenate: low activity; sheared homogenate: full activity; conclusion — the enzyme was packaged behind intact membranes all along (latency), which forced the membrane-bound sac that became the lysosome.',
            },
            {
              q: 'Distinguish the food vacuole from the autophagosome in three respects: origin, membrane count, and cargo. Then name the fusion that ends both their journeys.',
              solution: [
                'Sol. A three-row comparison, then the shared ending.',
                'Origin: the food vacuole forms at the PLASMA membrane, from outside-in flow (phagocytosis); the autophagosome forms INSIDE the cytoplasm, from a growing cup of membrane (autophagy).',
                'Membrane count: the food vacuole is single-membraned; the autophagosome is DOUBLE-membraned — the only double-membraned vesicle in the chapter\u2019s cast.',
                'Cargo: the food vacuole carries outside cargo — bacteria, particles, food; the autophagosome carries the cell\u2019s OWN worn components — a leaky mitochondrion, an aggregate, surplus ribosomes.',
                'The ending: both FUSE with a lysosome, admitting acid and hydrolases into one continuous lumen — the digestive vacuole that recycles monomers to the cytosol.',
                'Hence: outside-in single-membraned particle sac vs inside-made double-membraned organelle sac; both end at lysosomal fusion.',
              ],
              answer: 'Food vacuole: plasma-membrane origin, single membrane, outside cargo; autophagosome: cytoplasmic origin, double membrane, self cargo; both end in fusion with the lysosome.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the hydrogen-ion fold between the cytosol (pH 7.2) and (a) the lysosomal lower band (pH 4.5) and (b) the plant vacuole (pH 5.5). State the rule each computation uses.',
              figures: [{ caption: 'The pH ladder with its hydrogen-ion folds: the lysosomal band, the vacuole rung and the cytosol marker, with the mid-band dashed at 4.75 and the folds ≈ 500×, ≈ 280× and ≈ 50× read off against the cytosol.', svg: cell4DS1({ aria: 'A mini pH ladder: an axis from pH four to pH eight with three rows — an orange band for the lysosome between pH four point five and five, a teal marker at pH five point five for the vacuole, a green marker at pH seven point two for the cytosol — a dashed amber line at pH four point seven five labelled mid-band, and a ledger card reading the hydrogen-ion folds against the cytosol: about five hundred times at pH four point five, about two hundred eighty times at the mid-band, about fifty times at pH five point five, with a note that one pH unit is a tenfold step.' }) }],
              solution: [
                'Sol. One rule does both jobs: the fold is ten raised to the pH gap.',
                'The rule: $\\frac{[\\mathrm{H}^{+}]_{A}}{[\\mathrm{H}^{+}]_{B}} = 10^{\\mathrm{pH}_{B} - \\mathrm{pH}_{A}}$ — each pH unit is a factor of ten.',
                'Now (a): $7.2 - 4.5 = 2.7$, so the fold is $10^{2.7} \\approx 501$ — the lysosome\u2019s lower band carries about 500-fold the cytosol\u2019s hydrogen-ion concentration.',
                'So (b): $7.2 - 5.5 = 1.7$, so the fold is $10^{1.7} \\approx 50$ — the vacuole is the gentler rung, about fifty-fold.',
                'Hence: (a) $10^{2.7} \\approx 500$-fold; (b) $10^{1.7} \\approx 50$-fold; both maintained against leakage by V-ATPases.',
              ],
              answer: '(a) ten to the 2.7, i.e. 10 to the (7.2 minus 4.5) ≈ 500-fold; (b) ten to the 1.7 ≈ 50-fold — one pH unit of gap is one tenfold of fold.',
            },
            {
              q: 'A fractionation lab reports a suspicious result: an acid-phosphatase assay reads activity 12 units on gently prepared homogenate and 96 units on the same homogenate after hard grinding. Interpret with the latency logic, and state what the 8-fold difference measures.',
              solution: [
                'Sol. The numbers are de Duve\u2019s experiment wearing lab-coat clothes.',
                'The read: same homogenate, same enzyme amount, one variable changed — whether the vesicles survived preparation.',
                'The interpretation: 12 units is the LATENT fraction — substrate meeting only leaked enzyme from broken vesicles; 96 units is the full complement once grinding breaks the rest.',
                'What the difference measures: it measures ACCESS, not amount — the 8-fold ratio prices the membrane\u2019s work of hiding the enzyme.',
                'The conclusion it forces: the enzyme lives packaged behind intact membranes — the sac is real, and it will be named the lysosome in 1955.',
                'Hence: the 12 vs 96 gap is latency itself; the missing activity was never missing enzyme — it was missing access.',
              ],
              answer: 'The 12-unit read is latency (vesicles intact, substrate excluded); the 96-unit read is the full enzyme complement (vesicles sheared); the 8-fold gap measures the membrane\u2019s hiding of the enzyme, not its amount.',
            },
            {
              q: 'Name the three moves of the autophagy loop in order, explain why the autophagosome\u2019s membrane is double rather than single, and state what a starving cell gains from running the loop.',
              solution: [
                'Sol. Three moves, one membrane question, one payoff.',
                'The loop: (i) an autophagosome forms — a cup of membrane grows around the worn cargo and seals; (ii) FUSION — the autophagosome merges with a lysosome, admitting acid and hydrolases; (iii) RECYCLING — the cargo is cut to monomers that cross out to the cytosol.',
                'The double membrane: the inner membrane encircles the cargo as the cup closes, and the outer membrane remains to fuse with the lysosome — fusion needs an outside-facing membrane, and the cargo must never touch the cytosol it is being cut from.',
                'The payoff: salvage — amino acids, fatty acids and sugars recovered from the cell\u2019s own least essential parts become building blocks and fuel; the starving cell lives on its own turnover.',
                'Hence: autophagosome → fusion → recycling; two membranes because one wraps the cargo while one does the fusing; the gain is intracellular recycling under starvation.',
              ],
              answer: 'Autophagosome formation → fusion with the lysosome → recycling of monomers; the double membrane separates cargo-wrapping from fusion duty; a starving cell gains building blocks and energy from its own salvage.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'In a population where 1 in 30 people carry a broken HEXA allele: (a) compute the carrier percentage; (b) compute the fraction of affected pregnancies for a couple who are BOTH known carriers; (c) state the hedge that stops these two numbers being multiplied by the uninformed.',
              solution: [
                'Sol. Three parts: one conversion, one Mendelian fraction, one honesty hedge.',
                'Now (a): $1/30 \\times 100 \\approx 3.3$ — about 3.3% of the population carries one broken copy, silently, because one working copy suffices.',
                'So (b): each carrier passes the broken allele with probability 1/2; both must pass it for an affected child: $1/2 \\times 1/2 = 1/4$ — one pregnancy in four.',
                'And (c): the two figures answer DIFFERENT questions — (a) is how common carriers are, (b) is the risk GIVEN two carriers. Multiplying them blindly needs the probability both partners are carriers at all, $(1/30)^2$ under random pairing — and the whole point of screening is that real populations do not pair at random where the 1/30 holds.',
                'Hence: (a) ≈ 3.3%; (b) 1/4; (c) the hedge — conditional vs population risks are different denominators, and screening changes which one applies.',
              ],
              answer: '(a) 1/30 × 100 ≈ 3.3%; (b) 1/4 affected pregnancies; (c) the hedge — (b) is a conditional risk given two carriers, not a population rate; random pairing would give (1/30)² × 1/4 ≈ 1/3600, and screening exists to replace that average with knowledge.',
            },
            {
              q: 'A leaf cell holds turgor pressure of 0.8 MPa. Convert to atmospheres, place the reading inside the lesson\u2019s hedge, and state what happens to the reading — and to the leaf — when the cell loses water.',
              figures: [{ caption: 'The turgor pair: a turgid cell with the vacuole shaded to about 90% of the volume and water flowing in, against a flaccid cell with a shrunken vacuole and water flowing out — the press falls from roughly 0.3–1 MPa to nothing, and the wall stays.', svg: cell4DS3({ aria: 'A mini turgor pair: on the left a turgid plant cell, a rounded rectangle with a large shaded vacuole labelled about ninety percent to scale, arrows showing water in, titled TURGID, press on the wall. On the right a flaccid cell of the same wall size with a small vacuole, arrows showing water out, titled FLACCID, press lost. A band beneath reads turgor roughly zero point three to one megapascal, three to ten atmospheres in the turgid cell; lost, the leaf wilts, the wall never left, the water did.' }) }],
              solution: [
                'Sol. One conversion, one placement, one consequence.',
                'The conversion: $1\\ \\text{MPa} \\approx 9.87\\ \\text{atm}$, so $0.8\\ \\text{MPa} \\approx 0.8 \\times 9.87 \\approx 7.9\\ \\text{atm}$ — about eight atmospheres pressing the cytoplasm against the wall.',
                'The placement: 7.9 atm sits comfortably inside the hedged band 0.3–1 MPa ≈ 3–10 atmospheres — a healthy, fully turgid reading.',
                'The consequence: lose the water and the press is the thing that leaves first — turgor falls toward zero, the vacuole shrinks, and the leaf wilts while the wall keeps its exact shape.',
                'Hence: ≈ 7.9 atmospheres, mid-band of the hedge; water out → press gone → wilt, a pressure story and not a structural one.',
              ],
              answer: '0.8 MPa ≈ 7.9 atmospheres — inside the 0.3–1 MPa (≈ 3–10 atm) hedge; when the cell loses water the turgor falls and the leaf wilts, the wall unchanged.',
            },
            {
              q: 'A young plant cell\u2019s vacuole occupies 50% of the cell volume; the mature cell\u2019s vacuole occupies 90%. Compute the cytoplasm\u2019s share in each and the squeeze factor on the cytoplasm; then state the diffusion benefit of the mature arrangement.',
              solution: [
                'Sol. Two subtractions, one ratio, one consequence.',
                'The young cell: cytoplasm share $= 100 - 50 = 50\\%$ — the machinery has half the cell to spread through.',
                'The mature cell: cytoplasm share $= 100 - 90 = 10\\%$ — the same machinery pressed into a shell against the wall.',
                'The squeeze factor: $50/10 = 5$ — the cytoplasm is fivefold more concentrated into the shell than it was in the young cell.',
                'The diffusion benefit: a wall-hugging shell keeps every chloroplast and mitochondrion a few micrometres from the outside, where a cell that filled its volume with cytoplasm would impose diffusion waits across its full radius.',
                'Hence: 50% → 10%, a fivefold squeeze; the vacuole takes the volume so the cytoplasm can keep the surface.',
              ],
              answer: 'Young: cytoplasm 50%; mature: cytoplasm 10%; squeeze factor 5-fold — and the shell against the wall keeps diffusion distances short as the cell grows huge on cheap water.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The self-digestion paradox: state BOTH architectural shields that let the lysosomal membrane survive its own lumen, and explain what the acid safety catch adds when a lysosome ruptures.',
              solution: [
                'Sol. Two shields on the membrane, one catch in the pH itself.',
                'Shield 1 — composition: the lysosomal membrane is cholesterol-free, unlike the plasma membrane and Golgi; its components are chosen for life at the acid edge.',
                'Shield 2 — armour: the lumenal face is heavily glycosylated — dense sugar forests project into the lumen so the proteases meet carbohydrate, not the membrane\u2019s own peptide backbones.',
                'The catch: even if a lysosome ruptures, the escaped hydrolases demand pH 4.5–5.0 and the cytosol offers 7.2 — roughly five hundred fold LESS acid — so the enzymes arrive largely inert.',
                'Hence: cholesterol-free membrane + glycosylated inner face hold the membrane; the acid optimum of the enzymes themselves holds the cytosol.',
              ],
              answer: 'Shields: a cholesterol-free membrane and a heavily glycosylated lumenal face; safety catch: leaked acid hydrolases are nearly inert at the cytosol\u2019s pH 7.2, so a rupture rarely digests the cell.',
            },
            {
              q: 'Argue why the failure of ONE hydrolase out of more than 50 produces ONE specific disease rather than general indigestion, writing the Tay-Sachs pair correctly, and name the two design features of a screening programme that make it work.',
              solution: [
                'Sol. Specificity in, disease out; then the programme design.',
                'The census logic: each hydrolase cuts ONE substrate class — the census is more than 50 specialised tools, not one solvent — so removing one tool stops exactly one chemistry.',
                'The Tay-Sachs pair: HEXA (beta-hexosaminidase A) deficient; GM2 ganglioside accumulated — in neurons, where GM2 is a major membrane lipid and the loss is irreplaceable.',
                'The disease follows the substrate: GM2 piles up inside neuronal lysosomes, swelling them, because it cannot be trimmed and cannot be exported.',
                'Design feature (i): the genetics is simple and testable — one gene, recessive inheritance, carriers healthy and detectable at 1/30 in the population at risk.',
                'Design feature (ii): the programme is voluntary and counselled — consent before testing, interpretation after, so the 3.3% becomes knowledge and choice, and incidence fell by more than 90% where it ran.',
                'Hence: one enzyme, one substrate, one disease — and screening works on the carrier arithmetic the disease inherits.',
              ],
              answer: 'One hydrolase serves one substrate class, so one failure stops one chemistry: HEXA deficient, GM2 ganglioside accumulated in neurons; screening works because the recessive genetics is testable (carriers ≈ 1/30 ≈ 3.3%) and because the programme is voluntary with counselling — informed choice, then a 90%+ incidence fall.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A tagged hydrolase escapes the lysosome\u2019s delivery route and is released, active, into the cytosol. Argue, using the M6P system, the pH ladder and the latency logic, why the damage is limited; then explain why I-cell disease (no GlcNAc phosphotransferase) empties the stomach anyway.',
              solution: [
                'Sol. Three lines of containment, then the failure that bypasses them.',
                'Line 1 — the pH ladder: the cytosol sits at pH 7.2 and the enzyme demands its acid optimum near pH 4.75; the escaped hydrolase meets roughly a five-hundred-fold DEFICIT of the acidity it needs and works slowly at best.',
                'Line 2 — the latency logic restated: the cell\u2019s hydrolase population evolved to live behind membranes; an enzyme in the cytosol is a workman with no workshop — substrate encounters are few and the turnover is low.',
                'Line 3 — the tag system itself: what escaped is ONE misrouted enzyme, not the lumen — the census stays behind the membrane, so the cytosol never faces the full more-than-50 workforce at once.',
                'The I-cell bypass: without GlcNAc phosphotransferase there is NO M6P tag; the hydrolases are never sorted to the lysosome and default to the secretion pathway — exported into the medium while the lysosome stands empty.',
                'The result: not a leak but a shipping failure — digestion never begins at scale, substrates pile up in every lumen that expected its enzymes, and the disease shows the route IS the tag (lesson 4.3\u2019s law, repriced here).',
                'Hence: single-enzyme escape is contained by pH, by access and by numbers; I-cell disease is worse because it removes the route itself — the stomach is empty, not overfull.',
              ],
              answer: 'Damage is limited because the cytosol\u2019s pH 7.2 shuts the acid enzyme down, access to substrates is poor, and only one enzyme of the census escaped; I-cell disease is worse — no M6P tag means the hydrolases are secreted, the lysosome is empty, and digestion fails wholesale.',
            },
            {
              q: 'The lysosome and the plant vacuole are one design in two scales. Write the synthesis: their shared architecture, their two pH rungs with both hydrogen-ion folds computed, their membrane problems, and the one job each does that the other does not.',
              solution: [
                'Sol. One design, four rows, two folds.',
                'Shared architecture: a single membrane around a large acidic fluid interior, maintained by V-ATPases, loaded with hydrolases, fed by vesicular traffic from the endomembrane system.',
                'The pH rungs: the lysosome runs at 4.5–5.0 — a $10^{1.7} \\approx 50$-fold acidification to the vacuole\u2019s rung at pH 5.5, and $10^{2.7} \\approx 500$-fold to the cytosol; the vacuole is sour storage, the lysosome is a full stomach.',
                'The membrane problem: the lysosome armours itself (cholesterol-free, heavily glycosylated inner face) against its own concentrated digestion; the tonoplast solves a water problem instead — holding a sac that swells and presses at 0.3–1 MPa, several atmospheres, without leaking.',
                'The unique job each: the lysosome DEMOLISHES — its more than 50 hydrolases recycle the cell\u2019s own and others\u2019 polymers through autophagy and phagocytosis; the vacuole STORES and PRESSES — ions, pigments, wastes, and the turgor that shapes the plant.',
                'Hence: one sac, two calibrations — the demolition plant at pH 4.5–5.0 behind armoured glass, the pressurised warehouse at pH 5.5 behind a wall it presses on.',
              ],
              answer: 'Shared: single membrane + acid lumen + V-ATPase + hydrolases + vesicular delivery. Rungs: lysosome 4.5–5.0 (≈ 500-fold H⁺ over cytosol), vacuole ≈ 5.5 (≈ 50-fold). Membranes: armour against self-digestion vs strength under turgor. Unique jobs: demolition-recycling vs storage-turgor.',
            },
          ],
        },
      ],
    },

    /* APPEND-MARKER */
  ],
}

export const lessonCell405: Lesson = {
  id: 'cell-membrane-assembly-and-protein-targeting',
  number: '4.5',
  title: 'Membrane Assembly and Protein Targeting',
  concepts: [
    'signal peptide',
    'signal recognition particle',
    'Sec61 translocon',
    'COPII',
    'COPI',
    'clathrin',
    'KDEL retrieval',
    'SNARE',
  ],
  objectives: [
    'State the signal hypothesis and replay its four stages: signal emergence, SRP capture with elongation paused, docking at Sec61, and synthesis resumed into the lumen',
    'Recompute the insulin arithmetic end to end: 110 − 24 = 86, 86 − 51 = 35, 21 + 30 = 51, and both rebuilds (24 + 51 + 35 = 110; 21 + 30 + 35 = 86)',
    'Assign every vesicle to its coat: COPII forward (ER→Golgi, Sar1-GTP), COPI backward (Golgi→ER, Arf1-GTP), clathrin down (TGN→endosome and plasma-membrane endocytosis)',
    'Explain the retrieval tags KDEL (luminal residents) and KKXX (membrane residents) and argue why statistical sorting plus retrieval is an honest system',
    'Describe the SNARE zipper — v-SNARE and t-SNARE winding together — and NSF’s role in untangling the zip so the machinery can be reused',
    'Close the chapter’s five-station map — envelope gates, ER workshops, Golgi sorting, lysosomal recycling, vesicular traffic — into one answer for the systems question',
  ],
  prerequisites: ['cell-lysosomes-and-vacuoles'],
  sources: ['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* opening — the whole system's traffic rules in one lesson          */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Chapter 4 has walked the endomembrane system station by station: the envelope and its pores, the two faces of the ER, the Golgi’s sorting craft, and the lysosomes that finish the work. One question has been left hanging at every station, and this lesson answers it. How does a protein — a string of amino acids that did not exist a minute ago — know where it belongs? A digestive enzyme must cross two membranes to reach the extracellular space; a lysosomal hydrolase must reach the lysosome; an ER resident must stay in the ER it was made in. The molecules are made at the same kind of ribosome, in the same part of the cytosol, at the same moment. What distinguishes them is not where they are made but what they say about themselves.',
    },
    {
      kind: 'para',
      text: 'The answer, worked out in the 1970s and confirmed in every decade since, is that the address is written into the protein itself, as a stretch of amino acid sequence, and that a set of dedicated reading machines — a particle, a channel, three coats of vesicle protein, and a pair of docking filaments — turns those addresses into traffic. This lesson closes the chapter’s five stations into one map. The envelope gates of lesson 4.1, the ER workshops of lesson 4.2, the Golgi sorting desk of lesson 4.3 and the lysosomal recycling of lesson 4.4 are all, in the end, served by the same courier service: vesicles that bud, wear coats that choose the lane, dock by zippering, and fuse. Here we watch the whole service run at once, and we follow one famous cargo — the hormone insulin — through every station, counting its residues at each cut.',
    },
    {
      kind: 'para',
      text: 'The route, in six movements: the signal hypothesis, the lesson’s spine, which explains how a NEW protein finds the ER while it is still being built; the insulin arithmetic, the chapter’s most-examined piece of bookkeeping, from 110 amino acids to the 51-residue hormone; the coat census, three families of vesicle coat and the three directions they serve; the docking craft, SNAREs and NSF and the retrieval tags that make the system honest; the chapter’s map closed into one table; and the worked illustrations that turn all of it into exam answers.',
    },

    /* ================================================================ */
    /* 2. the signal hypothesis                                          */
    /* ================================================================ */
    { kind: 'heading', text: 'The Signal Hypothesis: the Address Is in the Sequence' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The signal hypothesis',
      text: 'A protein bound for the secretory pathway carries, near its N-terminus, a signal peptide of 15–30 hydrophobic amino acid residues. As this peptide emerges from a free ribosome, the signal recognition particle (SRP) binds it, pauses further translation, and escorts the entire ribosome–chain–SRP complex to the ER membrane, where the SRP docks the ribosome onto the Sec61 translocon. Translation resumes, now through the channel and INTO the ER lumen, and the signal peptide is cleaved off inside. Thus, a protein’s destination is specified by a sequence it carries, not by where it happens to be made.',
    },
    {
      kind: 'para',
      text: 'Walk the four stages slowly, because the exam asks them in order and each stage has a job. Stage one: the ribosome is free in the cytosol, translating a new chain from its messenger RNA. If the protein is cytosolic — a glycolysis enzyme, a cytoskeletal fiber — nothing special happens and the chain folds in the cytosol where it was born. But if the first stretch out of the ribosome is a run of 15–30 mostly hydrophobic residues, something decisive begins: that run is a signal peptide, an address label physically at the chain’s front door. Stage two: the SRP finds it. The SRP is a small but elaborate particle — one molecule of 7SL RNA, about 300 nucleotides long, wrapped with six proteins — and its pocket grips the hydrophobic signal while a second surface grips the ribosome itself. In that bound state elongation PAUSES: the chain stops growing, which is the whole trick, because a secreted protein allowed to finish folding in the watery cytosol would be very hard to smuggle across a membrane later.',
    },
    {
      kind: 'para',
      text: 'Stage three: the paused complex finds the ER. The SRP, ribosome and all, docks at an ER-membrane receptor, and the ribosome is handed to the Sec61 translocon — a gated channel protein complex set into the ER membrane. The translocon is the gate the envelope’s pores were to the nucleus: a hole that opens only for the right customer. Stage four: with the ribosome clamped onto the channel, the pause is released and translation resumes — but the growing chain now threads directly INTO the ER lumen as it is made. The signal peptide, its address served, is cleaved off by an enzyme on the lumenal face, and the rest of the protein is synthesized, folded and in some cases sugar-tagged in the ER’s interior without ever seeing the cytosol. Figure 1 draws all four stages; the pause-and-dock timing is a matter of seconds in the living cell, and the exact span depends on the system studied — the census of the particle, not the stopwatch, is the pinned fact.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the signal handshake. A free ribosome begins a new chain (1); the SRP grips the emerging signal peptide and pauses elongation (2); the complex docks and the ribosome is seated on the Sec61 translocon (3); translation resumes into the lumen and the signal is cleaved (4).',
      svg: cell4EFig1({ aria: 'Four panels. Panel one: a free ribosome with a new chain emerging, an orange signal peptide segment at its front. Panel two: the SRP particle grips the signal and a red badge reads elongation paused. Panel three: the ribosome is seated on a green channel labelled Sec61 set in the ER membrane. Panel four: the chain threads through the channel into the ER lumen, a small orange circle labelled signal cleaved floats free, and a badge reads translation resumed.' }),
    },
    {
      kind: 'para',
      text: 'Notice what the hypothesis claims and does not claim. It does not claim the ER reaches out and pulls proteins in; it claims the protein announces itself, mid-translation, and the machinery responds to the announcement. That is why the same ribosome can make a cytosolic protein and a secreted protein: the difference is entirely in the sequence, and the readers are standing by. It also explains a structural fact from lesson 4.2: the ribosomes stud the ROUGH ER precisely because docked ribosomes are what roughness is. The signal hypothesis therefore closes two loops at once — how a protein finds the ER, and why the ER has two faces at all.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1975 to 1999 — Blobel’s prediction and its prize',
      text: 'Günter Blobel proposed the signal hypothesis in 1975, with David Sabatini: that proteins carry intrinsic “address signals” and that a cellular machinery must exist to read them and thread the chain across the ER membrane. The proposal was audacious because it predicted machines nobody had seen — the SRP was purified only years later, and the Sec61 translocon later still. Twenty-four years after the prediction, the 1999 Nobel Prize in Physiology or Medicine was awarded to Blobel alone, the register’s way of saying the address-in-the-sequence idea had carried the field. Every targeting signal found since — KDEL, KKXX, the M6P tag of lesson 4.3 — is a descendant of that first claim.',
    },
    {
      kind: 'derivation',
      title: 'The window in nanometres: why a signal peptide must be 15–30 residues',
      statement: 'A signal peptide must present a hydrophobic face long enough to be gripped by the SRP and trusted by the Sec61 gate. Using the chapter 3 helix ruler — 3 nm per 22 residues, or about 0.136 nm per residue — price both ends of the 15–30 window and compare it with the bilayer’s ~5 nm core.',
      steps: [
        {
          label: 'Convert the ruler',
          formula: '\\frac{3\\ \\text{nm}}{22\\ \\text{residues}} \\approx 0.136\\ \\text{nm per residue}',
          explanation: 'The chapter 3 arithmetic: an alpha helix raises 0.136 nm per residue along its axis. Any run of residues has a length in nanometres, and hydrophobic runs are no exception.',
        },
        {
          label: 'Price the window’s low end',
          formula: '15 \\times 0.136 \\approx 2.0\\ \\text{nm}',
          explanation: 'Fifteen hydrophobic residues span about 2.0 nm — enough to bury a face deep in the bilayer and present a stable, greasy patch for the SRP pocket.',
        },
        {
          label: 'Price the window’s high end',
          formula: '30 \\times 0.136 \\approx 4.1\\ \\text{nm}',
          explanation: 'Thirty residues span about 4.1 nm — reaching across most of the ~5 nm core, the scale of a membrane-spanning helix; the signal window and the transmembrane window overlap by design.',
        },
        {
          label: 'Reject a stub',
          formula: '5 \\times 0.136 \\approx 0.7\\ \\text{nm}',
          explanation: 'A hypothetical 5-residue signal spans about 0.7 nm — under a tenth of the core’s width and far too short to be gripped or gated; the order of magnitude rules it out.',
        },
      ],
      result: 'The window prices at $15 \\times 0.136 \\approx 2.0\\ \\text{nm}$ to $30 \\times 0.136 \\approx 4.1\\ \\text{nm}$ — hydrophobic runs of tens of residues, exactly the scale a bilayer gate can trust.',
    },

    /* ================================================================ */
    /* 3. insulin — the full arithmetic                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Insulin: the Full Arithmetic of One Address' },
    {
      kind: 'para',
      text: 'Now run the hypothesis on a concrete cargo, the one every exam loves: insulin, the hormone that admits glucose into cells, made by the beta cells of the pancreas and shipped out through the very secretory path this chapter has been describing. Insulin is the cleanest worked example in cell biology because every step of its processing changes a COUNTABLE length, and the counts must balance. The chain as it emerges from the ribosome — the product of one message, one signal peptide included — is called preproinsulin, and it is 110 amino acids long. The first 24 of those are the signal peptide itself: a textbook specimen of the 15–30 hydrophobic window, gripping the SRP, pausing the ribosome, opening Sec61, and then cut away in the lumen.',
    },
    {
      kind: 'derivation',
      title: 'The insulin chain arithmetic: 110 in, 51 out',
      statement: 'Preproinsulin is 110 amino acids. The signal peptide is 24 residues and is cleaved in the ER lumen; later, in the secretory path, the C-peptide is excised and insulin emerges as two chains, A and B. Verify every step and rebuild the precursor.',
      steps: [
        {
          label: 'Cut 1 — the signal peptide leaves',
          formula: '110 - 24 = 86',
          explanation: 'Cleavage of the 24-aa signal peptide inside the ER lumen converts the 110-aa preproinsulin into the 86-aa proinsulin. The address is spent; the remaining chain folds into its working shape.',
        },
        {
          label: 'Cut 2 — the C-peptide leaves',
          formula: '86 - 35 = 51',
          explanation: 'Proinsulin is one chain with three segments: the B chain, a connecting C-peptide, and the A chain. Proteases in the secretory path excise the C-peptide — 35 residues — leaving the mature hormone.',
        },
        {
          label: 'The hormone is two chains',
          formula: '21 + 30 = 51',
          explanation: 'The 51 remaining residues split as the A chain (21 residues) and the B chain (30 residues), held together by disulphide bridges — two between the chains and one within the A chain.',
        },
        {
          label: 'Rebuild — the counts must balance',
          formula: '24 + 51 + 35 = 110, \\qquad 21 + 30 + 35 = 86',
          explanation: 'Signal + hormone + C-peptide rebuilds the precursor; A + B + C-peptide rebuilds proinsulin. An examiner checks the ladder both ways — forward and by rebuild — and both must close.',
        },
      ],
      result: 'The ladder closes: $110 - 24 = 86$, then $86 - 35 = 51$ with $21 + 30 = 51$ — preproinsulin 110 aa, proinsulin 86 aa, insulin 51 residues, the C-peptide carrying the 35 in between.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the insulin arithmetic ladder. Two cuts and two discarded pieces: the 24-aa signal peptide at the ER, the 35-residue C-peptide in the secretory path; the ledger on the right verifies each step and rebuilds both. Kept: 51 of 110 residues (~46.4%). Discarded: 59 (~53.6%).',
      svg: cell4EFig2({ aria: 'A ladder of three boxes on the left: preproinsulin 110 amino acids, proinsulin 86 amino acids, insulin 51 residues A twenty one plus B thirty. Red arrows between the boxes are labelled cut one signal peptidase removes the 24 amino acid signal peptide and cut two proteases excise the 35 residue C peptide, with two red cards listing the discarded pieces. A green ledger card on the right prints cut one 110 minus 24 equals 86, cut two 86 minus 35 equals 51, hormone 21 plus 30 equals 51, and the two rebuilds, plus the kept share 51 of 110 about 46.4 percent and discarded 59 about 53.6 percent.' }),
    },
    {
      kind: 'para',
      text: 'Two details of the ladder deserve their own sentences. First, the C-peptide is not packaging rubbish: it is the spacer that let proinsulin fold correctly in the first place — the A and B chains need the connecting segment between them to align the cysteines that will form the disulphide bridges — and in fact C-peptide is secreted alongside insulin and is clinically useful: measuring it distinguishes real beta-cell insulin production from injected insulin, since injections carry no C-peptide. Second, the arithmetic of shares: the mature hormone keeps 51 of the 110 residues, about 46.4 percent; the discarded pieces — 24 + 35 = 59 residues, about 53.6 percent — are more than half the precursor. The cell spends most of its insulin translation on addresses and spacers, which is the general lesson of this whole lesson: a secreted protein’s sequence is full of instructions that are read and thrown away.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic trap: stopping at proinsulin',
      text: 'The single most common exam error in this topic is computing 110 − 24 = 86 and calling 86 the insulin number. 86 is PROinsulin — the folded one-chain precursor. The hormone is 51: a second cut removes the 35-residue C-peptide, and 51 splits as A(21) + B(30). A second trap is the direction of the rebuild: 24 + 51 + 35 = 110 checks the precursor, while 21 + 30 + 35 = 86 checks proinsulin. Write both, and label which is which.',
    },

    /* ================================================================ */
    /* 4. the coat census                                                */
    /* ================================================================ */
    { kind: 'heading', text: 'The Coat Census: Three Families, Three Directions' },
    {
      kind: 'para',
      text: 'A protein in the ER lumen is at the bus station but not yet on a bus. The buses are vesicles — small membrane bubbles that bud off one compartment and fuse with the next — and every vesicle wears a coat: a cage of protein assembled on the cytosolic face of the membrane that does two jobs at once. The coat shapes the flat membrane into a bud and pinches it off, and it chooses the cargo, since coat proteins bind only the cargo receptors and address tags of their own lane. The census is short enough to memorize and important enough to be asked every year: three coat families, three directions.',
    },
    {
      kind: 'table',
      caption: 'The coat census: each family, its GTP switch, its lane, and the cargo it is famous for carrying.',
      head: ['Coat', 'GTP switch', 'Lane (direction)', 'Typical cargo'],
      rows: [
        ['COPII', 'Sar1-GTP', 'ER → Golgi (anterograde)', 'newly made secretory and membrane proteins leaving the ER'],
        ['COPI', 'Arf1-GTP', 'Golgi → ER (retrograde)', 'escaped ER residents carrying KDEL or KKXX, returned home'],
        ['clathrin', 'Arf-family GTPases at the donor membrane', 'TGN → endosome, and plasma membrane → endosome (endocytosis)', 'M6P-tagged lysosomal enzymes; LDL and receptors at the cell surface'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the three-lane traffic map. COPII (green) carries new proteins forward from ER to Golgi; COPI (orange) carries escaped residents back; clathrin (amber) runs the two downward lanes — TGN to endosome, and endocytosis in from the plasma membrane. A dashed lane marks exocytosis out.',
      svg: cell4EFig3({ aria: 'A traffic map with the ER as a box on the left, the Golgi as a box on the right, the endosome below right and the plasma membrane below left. A thick green arrow labelled COPII Sar1-GTP runs from ER to Golgi; a thick orange arrow labelled COPI Arf1-GTP runs back from Golgi to ER carrying escaped residents with KDEL and KKXX; an amber arrow labelled clathrin runs from the Golgi down to the endosome for M6P-tagged enzymes; a second amber arrow labelled clathrin endocytosis runs from the plasma membrane to the endosome carrying LDL; a dashed line marks the exocytosis lane out.' }),
    },
    {
      kind: 'para',
      text: 'Read the census as physics, not trivia. Each coat assembles when a small GTP-binding protein — Sar1 for COPII, Arf1 for COPI — is loaded with GTP at the donor membrane and flips its tail into the lipid bilayer; the coat builds on that anchor. Because GTP hydrolysis is built into the cycle, budding is self-timing: the coat assembles, captures cargo, pinches off, and then the GTP switch clicks off and the coat sheds, handing a naked vesicle to the docking machinery of the next section. The directions are as pinned as the names. COPII is the only way OUT of the ER — everything that leaves the ER in a vesicle leaves in COPII, which is why the exam phrase is “anterograde transport”. COPI is the way BACK — its famous run is retrieval, picking up ER residents that strayed into the Golgi, and it runs whether or not the Golgi asked. Clathrin never touches the ER-to-Golgi trunk at all: it works at the ends of the system, budding from the trans-Golgi network (TGN) toward the endosomes and budding inward from the plasma membrane in endocytosis.',
    },
    {
      kind: 'para',
      text: 'One family, two territories — that is the clathrin subtlety the exam likes. At the TGN it packs the lysosomal enzymes tagged with mannose-6-phosphate in lesson 4.3, dispatching them toward the endosome–lysosome line; at the plasma membrane it internalizes receptor–ligand pairs, the classic case being the LDL particle and its receptor, cholesterol’s delivery van being swallowed into the cell. Same cage protein, three names in a diagram, two jobs. And note what is NOT on the list: there is no fourth coat for exocytosis itself — the vesicles that leave the Golgi for the plasma membrane travel essentially uncoated after budding, which is why the dashed lane in Figure 3 carries no coat name.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Direction first, name second',
      text: 'Students mislabel the lanes under time pressure: COPII and COPI differ by one letter and by everything else. Lock the directions first — COPII out of the ER (anterograde), COPI back into it (retrograde), clathrin down to the endosomes and in from the surface — then attach the names. If the question says “escaped ER resident returned home”, the answer is COPI before you even finish reading; if it says “new protein leaving the ER”, it is COPII; if it says “LDL uptake” or “M6P enzymes to the lysosome”, it is clathrin.',
    },

    /* ================================================================ */
    /* 5. docking craft                                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Docking Craft: SNAREs, NSF, and the Retrieval Tags' },
    {
      kind: 'para',
      text: 'A naked vesicle in the cytosol is a letter without a stamp — it must still find the right membrane and fuse with it and only it. The craft that accomplishes this is a pair of complementary filament proteins called SNAREs. The vesicle’s membrane carries v-SNAREs; the target membrane carries matching t-SNAREs. When vesicle and target approach, the filaments from the two membranes wind around each other into a four-helix bundle — the zipper. Zipping is not decoration: each turn of the helical bundle physically pulls the two membranes a step closer, wrenching the lipid bilayers flush until they merge and the vesicle’s cargo is delivered. Membrane fusion, which thermodynamically should be nearly impossible — two stable bilayers do not merge on their own — is paid for by this protein zippering, one turn at a time.',
    },
    {
      kind: 'para',
      text: 'But a zipper that cannot be unzipped is a dead machine: after one fusion the SNARE bundle would be locked forever, the vesicle membrane incorporated, and the filaments spent. This is NSF’s job. NSF, with its cofactor SNAPs, pries the post-fusion bundle apart — an ATP-driven untangling — so the separated SNAREs return to their own membranes ready for another round. The docking craft is therefore a cycle, not a consumable: zip (fusion), unzip (NSF + ATP), reuse. The specificity question — what stops a vesicle from zipping with the wrong membrane — is answered by the matching itself: v-SNAREs and t-SNAREs pair like keys and locks, and Rab-family GTPases standing by on both membranes supervise the approach. The pairing is the address system’s last checkpoint.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the system must be honest: escape and fetch',
      text: 'No sorting stage is perfect. Every round of vesicular traffic, a few ER residents ride the wrong vesicle and escape into the Golgi; a few Golgi proteins stray; a few lysosomal enzymes miss the M6P tag. The endomembrane system does not pretend otherwise — its honesty is a second mechanism layered on the first. Residents of the ER lumen carry a C-terminal KDEL tetrapeptide; residents of the ER membrane carry a KKXX motif (two lysines, two arbitrary residues) on their cytosolic tail. A KDEL receptor in the Golgi catches escaped luminal residents, packs them into COPI vesicles, and ships them home; the KKXX motif is likewise read by the COPI machinery on the return lane. Sorting is statistical; retrieval makes it honest. Delete the tag, and the protein leaks away for good — which is exactly how experimenters proved the system exists.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the docking craft and its police. Left: v-SNAREs and t-SNAREs zipper a vesicle onto its target membrane until the bilayers fuse; NSF untangles the bundle so the SNAREs are reusable. Right: the escape-and-fetch run — an escaped KDEL-tagged resident is caught by its receptor in the Golgi and carried home by COPI.',
      svg: cell4EFig4({ aria: 'Two panels. Left panel, the zipper: a vesicle carries four orange v-SNARE pins that wind with four green t-SNARE pins on the target membrane below, a red arrow marks the zipper closing, a green arrow reads fusion cargo delivered, and a red circle labelled NSF stands by with the note that NSF untangles the zip so the SNAREs can be used again. Right panel, escape and fetch: the ER box on the left is labelled home of KDEL residents, the Golgi box on the right holds an escaped KDEL cargo dot; an orange arrow labelled COPI fetches carries it back; the panel ends with the lines sorting is statistical and retrieval makes the system honest, and a warning that deleting the tag or blocking COPI lets ER residents leak away.' }),
    },
    {
      kind: 'para',
      text: 'Assemble the whole craft into one sentence and you have the chapter’s machinery in miniature: a vesicle buds under its coat (which chose the lane and the cargo), sheds the coat, is escorted by Rab tethers to the right target, zippers itself down through v-SNARE and t-SNARE pairing, fuses, and is reset by NSF — while any passenger that took the wrong bus is caught by a retrieval tag and sent home on COPI. Every arrow on the chapter’s map is some part of that sentence.',
    },

    /* ================================================================ */
    /* 6. the chapter's map closed                                       */
    /* ================================================================ */
    { kind: 'heading', text: 'The Chapter’s Map, Closed' },
    {
      kind: 'para',
      text: 'Five lessons, five stations, one connected plant. The table below is the systems question of the exam, pre-answered: read down the columns and every station names its gatekeeper, its job and its hand-off — and notice that the hand-offs are all vesicular, which is why this lesson is the chapter’s closer rather than one more station among five.',
    },
    {
      kind: 'table',
      caption: 'The endomembrane system as five stations: what each station receives, what it does, and how cargo leaves it.',
      head: ['Station (lesson)', 'The job', 'The gate or the craft', 'Cargo leaves by'],
      rows: [
        ['Envelope and pores (4.1)', 'separate nucleus from cytosol; traffic RNA out and proteins in', 'the nuclear pore complex and its NLS signals', 'gated transport, not vesicles'],
        ['ER, two faces (4.2)', 'synthesize proteins (rough) and lipids, detox, store Ca2+ (smooth)', 'the Sec61 translocon fed by the SRP', 'COPII vesicles forward'],
        ['Golgi sorting (4.3)', 'modify sugars; tag lysosomal enzymes with M6P; sort destinations', 'cis entry, trans exit, the TGN dispatch desk', 'COPI back, clathrin down, exocytosis out'],
        ['Lysosomes and vacuoles (4.4)', 'digest and recycle at pH 4.5–5.0; the plant vacuole’s turgor', 'the M6P receptor and the endosome relay', 'content digested; membrane recycled'],
        ['Vesicular traffic (4.5)', 'move cargo between every station; target it; keep residents home', 'coats choosing lanes; SNARE zippering; KDEL and KKXX retrieval', 'fusion with the next station'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'signal peptide', def: 'a run of 15–30 hydrophobic residues at a new protein’s N-terminus that marks it for the ER; read by the SRP and cleaved in the lumen once its address is served.' },
        { term: 'signal recognition particle (SRP)', def: 'the cytosolic reader — one 7SL RNA of about 300 nucleotides plus six proteins — that binds an emerging signal peptide, pauses elongation, and docks the ribosome at the ER.' },
        { term: 'Sec61 translocon', def: 'the gated channel complex in the ER membrane through which a docked ribosome threads a growing chain INTO the lumen.' },
        { term: 'COPII', def: 'the coat, switched by Sar1-GTP, that buds vesicles from the ER to the Golgi — the anterograde lane, the only way out of the ER.' },
        { term: 'COPI', def: 'the coat, switched by Arf1-GTP, that buds vesicles from the Golgi back to the ER — the retrograde lane that runs retrieval.' },
        { term: 'clathrin', def: 'the coat of the system’s ends: budding from the TGN to endosomes (M6P enzymes) and inward from the plasma membrane (endocytosis, LDL).' },
        { term: 'KDEL retrieval', def: 'the C-terminal tetrapeptide marking ER luminal residents; a Golgi receptor catches escapees and COPI returns them home.' },
        { term: 'SNARE', def: 'the paired filament proteins — v-SNARE on the vesicle, t-SNARE on the target — whose zippering pulls two membranes into fusion; NSF untangles the bundle for reuse.' },
      ],
    },
    {
      kind: 'para',
      text: 'The synthesis, in one paragraph. A new protein is born either free in the cytosol (and stays there, or carries a different address for later) or bound for the secretory path, in which case its own first residues — a signal peptide — stop its birth at the ER wall, seat the ribosome on Sec61, and deliver it into the lumen. From there it travels exclusively by vesicle: COPII out of the ER, through the Golgi’s cis-to-trans assembly line, sorted at the TGN by coats and tags — M6P for the lysosome, nothing for the surface — and released or delivered. Every budding is a GTP switch; every docking is a SNARE zipper; every mistake is caught by a retrieval tag. The five stations of this chapter are five jobs, and the traffic is the thing that makes them one system.',
    },

    /* ================================================================ */
    /* 7. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Run the insulin arithmetic: from 110 residues to the 51-residue hormone, with every cut verified',
      steps: [
        'Sol. The setup: one message, one chain — preproinsulin — with a 24-aa signal peptide at its front; the exam wants each cut computed AND the counts rebuilt.',
        'Now, cut 1: the signal peptide is cleaved in the ER lumen, so the chain drops from 110 to $110 - 24 = 86$ residues — this is proinsulin, still one chain.',
        'So, cut 2: in the secretory path, proteases excise the C-peptide; the remaining hormone is $86 - 35 = 51$ residues, and the excised spacer is the 35-residue C-peptide.',
        'Check the split: the 51 residues are the A chain (21) plus the B chain (30) — $21 + 30 = 51$, the two chains held by disulphide bridges.',
        'Then rebuild both: signal + hormone + C-peptide gives $24 + 51 + 35 = 110$ (the precursor), and A + B + C-peptide gives $21 + 30 + 35 = 86$ (proinsulin) — the ladder closes in both directions.',
        'Hence: preproinsulin 110 aa → proinsulin 86 aa → insulin 51 = A(21) + B(30), discarding 24 + 35 = 59 residues on the way.',
      ],
      answer: '110 − 24 = 86 (proinsulin); 86 − 35 = 51 (insulin = A(21) + B(30)); rebuilds: 24 + 51 + 35 = 110 and 21 + 30 + 35 = 86.',
    },
    {
      kind: 'example',
      title: 'The SRP census: what one particle is made of, and what the pause buys — stated honestly',
      steps: [
        'Sol. The census is pinned; the timing is hedged — keep the two apart.',
        'Now the census: the SRP carries exactly one molecule of 7SL RNA, about 300 nucleotides long, and six proteins — $1 + 6 = 7$ parts in all.',
        'So its two grips: the RNA–protein pocket grips the hydrophobic signal peptide as it emerges from the ribosome, while a protein face grips the ribosome itself.',
        'And its one act: in the bound state elongation is PAUSED — the chain stops growing so that a secreted protein never finishes folding loose in the cytosol.',
        'Then the hand-off: the SRP–ribosome complex docks at the ER membrane, the ribosome is seated on the Sec61 translocon, the pause releases, and synthesis resumes into the lumen.',
        'The honest hedge: the pause lasts on the order of seconds, and the exact span varies with the system studied — the examinable facts are the census (1 RNA + 6 proteins) and the ORDER of stages, not a stopwatch reading.',
      ],
      answer: 'SRP = 1 × 7SL RNA (~300 nt) + 6 proteins; it grips signal and ribosome, pauses elongation, docks the ribosome at Sec61, and synthesis resumes into the lumen.',
    },
    {
      kind: 'example',
      title: 'Three cargoes, three lanes: predict the coat and direction for each',
      steps: [
        'Sol. The rule: name the cargo’s address, name its direction, and the coat follows — never the reverse.',
        'Case (i): an ER luminal enzyme carrying KDEL is found in the Golgi. Direction: back toward the ER (retrograde). Coat: COPI — a KDEL receptor packs it and Arf1-GTP powers the return bud.',
        'Case (ii): a digestive enzyme, freshly synthesized and folded, must leave the ER for the Golgi. Direction: forward (anterograde). Coat: COPII — the only vesicle lane out of the ER, switched on by Sar1-GTP.',
        'Case (iii): an LDL particle circulating outside the cell must enter it. Direction: inward from the plasma membrane. Coat: clathrin — the endocytosis lane, carrying the LDL–receptor pair into an endosome.',
        'Cross-check the census: COPII out, COPI back, clathrin down — three families, three directions, and case (iii) shows clathrin’s second territory beyond the TGN-to-endosome run.',
      ],
      answer: '(i) KDEL escapee → COPI, Golgi→ER; (ii) new secretory protein → COPII, ER→Golgi; (iii) LDL → clathrin, plasma membrane→endosome.',
    },

    /* ================================================================ */
    /* formulas + exam corner                                            */
    /* ================================================================ */
    {
      kind: 'formula',
      name: 'The insulin chain ladder',
      latex: '110 \\;\\xrightarrow{-\\,24}\\; 86 \\;\\xrightarrow{-\\,35}\\; 51 = A(21) + B(30)',
      note: 'cut 1 in the ER lumen (signal peptide), cut 2 in the secretory path (C-peptide); rebuilds 24 + 51 + 35 = 110 and 21 + 30 + 35 = 86.',
    },
    {
      kind: 'formula',
      name: 'The coat census',
      latex: '\\text{COPII}: \\text{ER}\\to\\text{Golgi}, \\quad \\text{COPI}: \\text{Golgi}\\to\\text{ER}, \\quad \\text{clathrin}: \\text{TGN}\\to\\text{endosome} + \\text{endocytosis}',
      note: 'Sar1-GTP switches COPII; Arf1-GTP switches COPI; clathrin works at the TGN and the plasma membrane.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson is asked',
      text: 'NEET asks the secretory path as a sequence: signal peptide → SRP → Sec61 → ER → Golgi → vesicle → release, and the insulin ladder as pure arithmetic — 110, 24, 86, 35, 51, with the rebuild as the tiebreaker between options. The MCAT’s biochemistry section asks protein targeting directly: the signal hypothesis is a named MCAT line, and “what if the signal peptide is deleted or left on” is a standard MCAT-style passage question. IBO sets vesicular traffic at the molecular level — coat families and their GTP switches, SNARE zippering, and the KDEL/KKXX retrieval logic as an experimental-design item. IB and A-Level papers ask the “outline the route of a secreted protein” essay, and AP Biology frames the same as a signal-transmission-to-destination question; the five-station table above is the answer skeleton for all of them.',
    },

    /* ================================================================ */
    /* quiz — key pinned [0, 4, 2, 1, 0]                                 */
    /* ================================================================ */
    {
      kind: 'quiz',
      title: 'Membrane Assembly and Protein Targeting — five quick checks',
      items: [
        {
          q: 'The moment the SRP’s pocket binds an emerging signal peptide, what does the SRP do?',
          options: [
            'it pauses translation and escorts the ribosome to the ER membrane',
            'it degrades the signal peptide to stop the protein being made',
            'it speeds up elongation so the chain finishes faster',
            'it adds sugar chains to the growing protein in the cytosol',
            'it folds the protein into its final three-dimensional shape',
          ],
          answer: 0,
          explain: 'The SRP’s bound state PAUSES elongation and its second surface escorts the whole ribosome complex to the ER, where it is handed to Sec61 — that is the entire point of the pause: a secreted protein must not finish folding loose in the cytosol. Option B invents degradation; option C reverses the effect; option D confuses the SRP with ER-lumen glycosylation; option E is chaperone work, not SRP work.',
        },
        {
          q: 'Preproinsulin is 110 amino acids and its signal peptide is 24 residues. After both processing cuts (the signal peptide removed, then the 35-residue C-peptide excised), the mature hormone is:',
          options: [
            '86 residues — one chain',
            '75 residues',
            '61 residues',
            '110 residues — nothing is removed',
            '51 residues — A(21) + B(30)',
          ],
          answer: 4,
          explain: 'Two cuts, two subtractions: 110 − 24 = 86 (proinsulin, one chain), then 86 − 35 = 51, and the 51 splits as the A chain (21) + B chain (30). Option A stops at proinsulin — the classic trap. Options B and C are arithmetic debris that survive no rebuild. Option D ignores both cuts; the rebuild 24 + 51 + 35 = 110 shows exactly 59 residues are discarded.',
        },
        {
          q: 'Which pairing of vesicle coat and traffic direction is correct?',
          options: [
            'COPII buds from the Golgi back to the ER',
            'COPI buds from the ER forward to the Golgi',
            'clathrin buds from the TGN toward the endosome',
            'COPII buds inward from the plasma membrane in endocytosis',
            'clathrin buds from the ER and carries secretory cargo forward',
          ],
          answer: 2,
          explain: 'Clathrin works at the system’s ends: budding from the TGN toward endosomes (M6P-tagged lysosomal enzymes) and inward from the plasma membrane in endocytosis (LDL). Options A and B swap the two trunk lanes — it is COPII that runs ER→Golgi (anterograde) and COPI that returns Golgi→ER (retrograde). Option D gives COPII clathrin’s endocytic territory; option E gives clathrin COPII’s ER exit lane.',
        },
        {
          q: 'An ER luminal enzyme, complete with its KDEL tag, is detected in the Golgi. What happens to it?',
          options: [
            'it is left there, since the Golgi is now its home',
            'a KDEL receptor catches it and a COPI vesicle carries it back to the ER',
            'it is sent to the lysosome and digested as foreign material',
            'clathrin vesicles carry it to the plasma membrane for secretion',
            'Sec61 threads it back out into the cytosol for refolding',
          ],
          answer: 1,
          explain: 'This is the escape-and-fetch design: sorting is statistical, so residents escape every round, and retrieval makes the system honest — the KDEL receptor in the Golgi packs the escapee into a COPI vesicle on the retrograde, Arf1-GTP lane. Option A contradicts the retrieval machinery. Option C invents a degradation verdict. Option D confuses retrieval with secretion. Option E misuses Sec61, whose job is import at synthesis time, not retrieval.',
        },
        {
          q: 'Blobel’s signal hypothesis — the work behind the 1999 Nobel Prize — claims that:',
          options: [
            'a protein’s own N-terminal sequence carries the address that routes it to the ER',
            'the Golgi writes targeting addresses onto proteins after translation ends',
            'the ER recognizes finished proteins by their final three-dimensional shape',
            'vesicles choose their cargo at random and correctness is luck',
            'the signal peptide stays attached to the mature secreted protein forever',
          ],
          answer: 0,
          explain: 'The hypothesis, proposed in 1975, says targeting information is IN the sequence: a 15–30-residue hydrophobic signal peptide at the N-terminus is read mid-translation by the SRP, which routes the ribosome to Sec61. Option B reverses the logic — tags like M6P are added later, but the ER address is intrinsic and read at birth. Option C is false: the shape does not exist yet when targeting happens. Option D contradicts coat-based cargo selection. Option E is wrong — the signal is cleaved off in the lumen once its address is served.',
        },
      ],
    },

    /* ================================================================ */
    /* exercises — 15 questions, L1..L6 = 2/3/3/3/2/2                    */
    /* ================================================================ */
    {
      kind: 'exercises',
      title: 'Exercises — Membrane Assembly and Protein Targeting',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the three vesicle coat families of the endomembrane system and give each one’s lane (source → destination).',
              solution: [
                'Sol. A recall of the census — three families, three directions.',
                'Now, family one: COPII — it buds vesicles FROM the ER TO the Golgi, the anterograde lane, switched by Sar1-GTP.',
                'So, family two: COPI — it buds FROM the Golgi back TO the ER, the retrograde lane, switched by Arf1-GTP.',
                'And, family three: clathrin — it buds from the TGN toward the endosome, and inward from the plasma membrane in endocytosis.',
                'Hence: COPII out, COPI back, clathrin down — three families, three directions.',
              ],
              answer: 'COPII: ER→Golgi (anterograde, Sar1-GTP); COPI: Golgi→ER (retrograde, Arf1-GTP); clathrin: TGN→endosome and plasma-membrane endocytosis.',
            },
            {
              q: 'Preproinsulin is 110 amino acids with a 24-residue signal peptide, and the C-peptide is 35 residues. Compute the length of proinsulin and of the mature hormone, and give the hormone’s two chains.',
              figures: [{ caption: 'The ladder as bars: 110 → 86 → 51 with the discarded pieces (the 24-aa signal, the 35-residue C-peptide) drawn to scale in red.', svg: cell4ES1({ aria: 'Three horizontal bars drawn to one scale: a 110-unit bar labelled preproinsulin, an 86-unit bar labelled proinsulin followed by a 24-unit red segment labelled signal, and a 51-unit bar labelled insulin A twenty one plus B thirty followed by a 35-unit red segment labelled C peptide. Beneath, the arithmetic: 110 minus 24 equals 86, 86 minus 35 equals 51, 21 plus 30 equals 51, and the rebuild 24 plus 51 plus 35 equals 110.' }) }],
              solution: [
                'Sol. Two cuts, two subtractions — the ladder forward.',
                'Now, cut 1: the signal peptide is cleaved in the ER lumen, so proinsulin is $110 - 24 = 86$ amino acids.',
                'So, cut 2: the C-peptide is excised in the secretory path, leaving the hormone at $86 - 35 = 51$ residues.',
                'And the split: the 51 residues form two chains, the A chain of 21 and the B chain of 30, since $21 + 30 = 51$.',
                'Hence: proinsulin 86 aa; insulin 51 residues = A(21) + B(30).',
              ],
              answer: 'Proinsulin = 110 − 24 = 86 aa; insulin = 86 − 35 = 51 residues, as A(21) + B(30).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A newly translated chain begins with a stretch of 22 mostly hydrophobic residues at its N-terminus. Is this within the signal-peptide window, which machinery responds, and what happens to translation?',
              solution: [
                'Sol. One window check, then the machinery in order.',
                'Now the check: signal peptides run 15–30 hydrophobic residues, and 22 lies inside that window — $15 \\le 22 \\le 30$ — so the stretch qualifies as a signal peptide.',
                'So the reader: the SRP — one 7SL RNA plus six proteins — grips the emerging signal as soon as it clears the ribosome.',
                'And the act: elongation is PAUSED while the SRP escorts the ribosome to the ER and seats it on the Sec61 translocon.',
                'Then the release: with the ribosome clamped to the channel, translation resumes into the lumen, and the signal is cleaved off inside.',
                'Hence: yes, 22 residues is a valid signal; SRP capture, pause, dock at Sec61, resume into the lumen.',
              ],
              answer: 'Yes — 22 lies within the 15–30 hydrophobic window; the SRP binds, pauses elongation, docks the ribosome at Sec61, and synthesis resumes into the lumen.',
            },
            {
              q: 'Treat the 110-aa preproinsulin chain as three parts: the 24-aa signal peptide, the 51-residue hormone, and the 35-residue C-peptide. Compute each part’s share of the precursor and verify the parts sum to the whole.',
              solution: [
                'Sol. Three shares, one sum — the precursor as a budget.',
                'Now the signal’s share: $\\frac{24}{110} \\approx 0.218$, about 21.8% of the precursor spent on the address.',
                'So the hormone’s share: $\\frac{51}{110} \\approx 0.464$, about 46.4% — the part the body actually uses.',
                'And the C-peptide’s share: $\\frac{35}{110} \\approx 0.318$, about 31.8% spent on the folding spacer.',
                'Check the sum: $0.218 + 0.464 + 0.318 = 1.000$, or residue-for-residue $24 + 51 + 35 = 110$ — the ladder closes.',
                'Hence: 21.8% + 46.4% + 31.8% = 100% — the address and the spacer together outweigh the hormone.',
              ],
              answer: 'Signal 24/110 ≈ 21.8%; hormone 51/110 ≈ 46.4%; C-peptide 35/110 ≈ 31.8%; the shares sum to 100% (24 + 51 + 35 = 110).',
            },
            {
              q: 'State the SRP’s composition exactly, and explain why pausing elongation — rather than finishing the protein first and importing it later — is the sensible design.',
              solution: [
                'Sol. The census first, then the design argument.',
                'Now the census: the SRP carries one 7SL RNA of about 300 nucleotides and six proteins — $1 + 6 = 7$ parts.',
                'So the design problem: a secreted protein is hydrophobic along much of its length; finished and folded loose in the WATERY cytosol, it would aggregate or misfold, and a folded, bulky particle cannot pass through Sec61.',
                'And the fix: the pause holds the chain small and unfolded at the point where Sec61 can accept it — the chain threads into the lumen AS it is made, co-translational import.',
                'Then the hedge: the pause spans seconds, with the exact timing varying by system — the pinned facts are the census and the order of stages.',
                'Hence: 1 × 7SL RNA (~300 nt) + 6 proteins; the pause keeps the chain threadable — finish-first would strand the protein in the wrong compartment.',
              ],
              answer: 'SRP = one 7SL RNA (~300 nt) + six proteins; pausing keeps the nascent chain short and unfolded so it can thread co-translationally through Sec61 instead of folding (and jamming) in the cytosol.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For each cargo, name the coat and the lane: (i) a lysosomal hydrolase, freshly tagged with M6P, at the TGN; (ii) an ER membrane protein carrying KKXX, found straying in the Golgi membrane; (iii) a newly synthesized membrane protein that has just folded in the ER and must leave it.',
              figures: [{ caption: 'The three-lane map, compact: COPII forward, COPI back, clathrin down — read the cargo’s direction and the coat follows.', svg: cell4ES2({ aria: 'A compact traffic map: the ER box and the Golgi box on top joined by a green arrow labelled COPII Sar1-GTP forward and an orange arrow labelled COPI Arf1-GTP fetch home; below, the endosome box and the plasma membrane box, joined to the Golgi by an amber arrow labelled clathrin TGN to endosome, and to the endosome by a second amber arrow labelled clathrin endocytosis. The caption line reads: secreted enzyme COPII forward, escaped ER resident COPI back, LDL at the border clathrin in.' }) }],
              solution: [
                'Sol. Three cargoes, three directions — assign each before naming the coat.',
                'Case (i): the hydrolase’s M6P tag is the lysosome-bound address, and its position is the TGN — direction downward to the endosome; coat: clathrin.',
                'Case (ii): KKXX is an ER-resident address read on the retrograde lane — direction back to the ER; coat: COPI, switched by Arf1-GTP.',
                'Case (iii): the protein must EXIT the ER — the anterograde lane, the only way out; coat: COPII, switched by Sar1-GTP.',
                'Cross-check: no lane serves two coats — COPII out, COPI back, clathrin down — so each cargo lands on exactly one coat.',
                'Hence: (i) clathrin, TGN→endosome; (ii) COPI, Golgi→ER; (iii) COPII, ER→Golgi.',
              ],
              answer: '(i) clathrin — TGN→endosome; (ii) COPI — Golgi→ER (retrieval); (iii) COPII — ER→Golgi (anterograde).',
            },
            {
              q: 'The two rebuilds of the insulin ladder are 24 + 51 + 35 = 110 and 21 + 30 + 35 = 86. State precisely what each equation says physically, and why an examiner checks the ladder in both directions.',
              solution: [
                'Sol. Two rebuilds, two stories — and the reason both are checked.',
                'Now the first rebuild: $24 + 51 + 35 = 110$ is the PRECURSOR’S ledger — signal peptide (cut away in the ER lumen) + mature hormone + C-peptide (cut away in the secretory path) together rebuild preproinsulin.',
                'So the second: $21 + 30 + 35 = 86$ is PROINSULIN’S ledger — A chain + B chain + C-peptide rebuild the one-chain precursor after the signal is gone.',
                'And the physical reading: the two equations differ by exactly the 24 signal residues, which is the arithmetic fingerprint of cut 1.',
                'Then the examiner’s reason: forward arithmetic (110 → 86 → 51) can be answered by pattern memory; rebuilds force real bookkeeping — a wrong cut length breaks the sum immediately.',
                'Hence: rebuild 1 audits the precursor, rebuild 2 audits proinsulin; the 24-residue gap between them is the signal peptide, counted.',
              ],
              answer: '24 + 51 + 35 = 110 rebuilds preproinsulin (signal + hormone + C-peptide); 21 + 30 + 35 = 86 rebuilds proinsulin (A + B + C-peptide); the 24-residue difference between them is the signal peptide — rebuilds catch cut-length errors the forward ladder hides.',
            },
            {
              q: 'Contrast the two ER retrieval addresses: KDEL and KKXX. For each, state which residents carry it, where the address sits in the protein, who reads it, and which coat performs the fetch.',
              solution: [
                'Sol. Two tags, two compartments of the same organelle — the lumen and the membrane.',
                'Now KDEL: carried by SOLUBLE residents of the ER lumen (chaperones and other housekeeping enzymes), as a C-terminal tetrapeptide — Lys-Asp-Glu-Leu at the chain’s very end, inside the lumen.',
                'So its reader: the KDEL receptor, patrolling the Golgi lumen, binds the escaped resident and packs it into a budding vesicle.',
                'And its courier: COPI — the retrograde, Arf1-GTP lane — carries the receptor–cargo complex back to the ER.',
                'Then KKXX: carried by MEMBRANE residents of the ER, on their cytosolic C-terminal tail — two lysines followed by two arbitrary residues, facing the cytosol where coats can read them.',
                'And its courier: the COPI machinery likewise recognizes the KKXX motif directly on the return lane — no soluble receptor needed for a membrane-embedded address.',
                'Hence: KDEL — luminal residents, C-terminal in the lumen, caught by the KDEL receptor, fetched by COPI; KKXX — membrane residents, cytosolic tail, read by the COPI machinery itself.',
              ],
              answer: 'KDEL: soluble luminal residents, C-terminal tetrapeptide inside the lumen, read by the Golgi KDEL receptor, fetched by COPI. KKXX: membrane residents, cytosolic tail motif (two lysines), read by the COPI machinery directly, same retrograde fetch.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A mutant digestive enzyme is synthesized with NO signal peptide — the coding sequence starts directly at the enzyme’s fold. Trace its fate step by step, and name which of the five stations of the chapter it never visits.',
              solution: [
                'Sol. No address, no reader — trace the default path.',
                'Now the birth: with no signal peptide there is nothing for the SRP to bind, so the ribosome is never paused and never docks at Sec61.',
                'So the synthesis: the whole enzyme is made on a FREE ribosome in the cytosol and folds there — it is a cytosolic protein by default, regardless of what it was meant to be.',
                'And the stations skipped: it never enters the ER lumen (no Sec61 passage), so it is never COPII-loaded, never sees the Golgi’s sugar editors, and never reaches the lysosome relay or the exocytosis lane.',
                'Then the verdict: secretion fails completely — the protein accumulates in the cytosol, and the cell’s secretory machinery is never even told it exists.',
                'Hence: cytosol only; the enzyme never visits the ER, Golgi, endosome or exterior — one missing address strands the entire route.',
              ],
              answer: 'No signal → no SRP capture, no Sec61, no ER entry: the enzyme folds in the cytosol and stays there; it never visits the ER, the Golgi, the lysosomal relay or the extracellular space.',
            },
            {
              q: 'Of the 110 residues of preproinsulin, the mature hormone keeps 51. Compute the discarded residue count and both percentages (kept and discarded), and give one sentence on what the discarded majority buys.',
              solution: [
                'Sol. One subtraction, two shares, one reading.',
                'Now the discard: $24 + 35 = 59$ residues are removed as the signal peptide and the C-peptide.',
                'So the kept share: $\\frac{51}{110} \\approx 0.464$ — about 46.4% of the precursor survives as hormone.',
                'And the discarded share: $\\frac{59}{110} \\approx 0.536$ — about 53.6% is spent, so MOST of the translation is instruction, not product.',
                'Then the reading: the discarded majority buys the passage (the 24-aa address that opened Sec61) and the correct fold (the 35-residue spacer that aligned the disulphide bridges).',
                'Hence: kept 51 (46.4%), discarded 59 (53.6%) — the route and the shape cost more than the product.',
              ],
              answer: 'Discarded = 24 + 35 = 59 residues; kept 51/110 ≈ 46.4%, discarded 59/110 ≈ 53.6%; the majority buys the ER address and the folding spacer.',
            },
            {
              q: 'Explain the SNARE docking cycle as three acts — zip, fuse, reset — saying in each act what the proteins do and what drives it, and why the cycle fails without the reset.',
              figures: [{ caption: 'The zipper, compact: v-SNAREs and t-SNAREs wind together, the membranes fuse, NSF untangles the bundle for the next round.', svg: cell4ES3({ aria: 'A compact docking diagram: a vesicle above carries four orange v-SNARE pins, the target membrane below carries four green t-SNARE pins reaching up, a red arrow marks the zipper closing between them, a green arrow downward reads fusion, and a red circle labelled NSF sits beside the note that NSF untangles the zip so the SNAREs can be reused.' }) }],
              solution: [
                'Sol. Three acts, three drivers — zip, fuse, reset.',
                'Now act 1, zip: vesicle v-SNAREs and target t-SNAREs wind into a four-helix bundle; each turn pulls the membranes one step closer — protein winding is the motor.',
                'So act 2, fuse: the bilayers are wrenched flush and merge, and the vesicle’s cargo is delivered into the target compartment — the thermodynamically hard step, paid for by the zippering.',
                'And act 3, reset: NSF, burning ATP with its SNAP cofactors, pries the post-fusion bundle apart so the SNAREs return to their own membranes.',
                'Then the failure mode: without the reset, every fused SNARE pair is locked forever — one round of traffic would spend the whole docking machinery, and the vesicle fleet would stop after a single delivery.',
                'Hence: zip (pairing drives approach), fuse (zippering forces bilayer merge), reset (NSF + ATP untangles) — a cycle, not a consumable.',
              ],
              answer: 'Zip: v-/t-SNAREs wind into a four-helix bundle, pulling membranes together; fuse: the bilayers merge and cargo delivers; reset: NSF + ATP untangles the bundle for reuse — without the reset the SNAREs lock after one fusion and traffic stops.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: '“Sorting is statistical; retrieval makes it honest.” Write the argument for this claim using the KDEL system: what escapes, who catches it, what carries it home — and predict, with reasons, the fate of a secreted protein engineered to carry a KDEL tag, and of ER residents if COPI is blocked.',
              solution: [
                'Sol. State the statistics, then the fetch, then two predictions.',
                'Now the statistics: vesicle loading is selective but not perfect — every round, some ER luminal residents ride COPII vesicles forward and appear in the Golgi without being addressed there.',
                'So the fetch: the KDEL receptor, patrolling the Golgi, binds the escaped residents’ C-terminal Lys-Asp-Glu-Leu motif and packs them into COPI vesicles on the Arf1-GTP retrograde lane, returning them to the ER.',
                'And prediction one: a secreted protein given a KDEL tag stops being secreted — the receptor cannot know the protein’s history, only its address, so the tagged protein is fetched back to the ER like any resident; the address, not the origin, decides.',
                'Then prediction two: if COPI is blocked, the retrograde lane dies — escapees accumulate in the Golgi and then leak onward to the lysosomes or the surface, and ER residents are steadily drained from the ER.',
                'Hence: the honesty is a second mechanism, not a property of the first — coats sort well, retrieval guarantees the result.',
              ],
              answer: 'Escapees ride forward vesicles by chance; the KDEL receptor catches their C-terminal tag in the Golgi and COPI returns them. A KDEL-tagged secreted protein would be fetched back (address decides, not origin); with COPI blocked, ER residents leak to the Golgi and onward — sorting statistical, retrieval honest.',
            },
            {
              q: 'Follow one insulin molecule from gene product to release, numbering every station of the chapter it passes and every cut it undergoes, and give the total residues discarded with the arithmetic.',
              solution: [
                'Sol. A station-by-station itinerary with a residue count at each cut.',
                'Now the birth: the mRNA is translated, and the 110-aa preproinsulin emerges with its 24-aa signal peptide; the SRP pauses the ribosome and seats it on Sec61 — station: the ER wall (lesson 4.2’s gate).',
                'So into the ER: synthesis resumes into the lumen; the signal peptide is CUT (residues 110 → 86) — the proinsulin chain folds, and its disulphide bridges form in the oxidizing lumen.',
                'And the trunk: COPII buds the proinsulin forward to the Golgi (lesson 4.3’s station), where it is sorted at the TGN for the regulated secretory route.',
                'Then the maturation: in the secretory vesicles on the way out, proteases excise the 35-residue C-peptide (86 → 51) — the mature hormone, A(21) + B(30), is loaded for release; exocytosis at the plasma membrane delivers it.',
                'The arithmetic: $24 + 35 = 59$ residues discarded in total — the address and the spacer — leaving 51 of 110.',
                'Hence: ER gate → lumen (cut 1, −24) → COPII → Golgi/TGN → secretory vesicle (cut 2, −35) → exocytosis; 59 residues spent on the way.',
              ],
              answer: 'Stations: Sec61 gate and ER lumen, COPII to the Golgi/TGN, secretory vesicle, exocytosis. Cuts: signal (110→86) and C-peptide (86→51); total discarded 24 + 35 = 59 residues.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Blobel proposed the signal hypothesis in 1975 and received the Nobel for it in 1999. Write the epistemology of the prize: what exactly the hypothesis predicted, why it was testable before the machinery was purified, and what its confirmation pattern (SRP, then Sec61, then the retrieval tags) teaches about good biological theory.',
              solution: [
                'Sol. The claim, the tests, the lesson — three movements.',
                'Now the claim: the hypothesis predicted (i) that targeting information is written in the protein’s own sequence as a discrete N-terminal segment, and (ii) that a cellular MACHINERY must exist to read it, pause translation, and thread the chain across the ER membrane.',
                'So the testability: both halves were checkable without seeing the machines — a synthetic signal peptide added to a cytosolic protein should redirect it to the ER, and a signal-deleted secreted protein should stay in the cytosol; the sequence, not the organelle, was under experiment.',
                'And the confirmation pattern: the SRP was purified and rebuilt from its parts (1 × 7SL RNA + 6 proteins), the Sec61 translocon was identified as the pore the hypothesis demanded, and the retrieval tags (KDEL, KKXX) fell out as the same logic applied to STAYING home — each finding was predicted in shape before it was seen.',
                'Then the lesson: a good biological theory predicts machines it cannot yet name — that is what made the hypothesis strong rather than lucky — and it generalized: every targeting address found since is a descendant of the 1975 claim.',
                'Hence: 24 years from prediction to prize — the register’s measure of a theory that named its own evidence.',
              ],
              answer: 'The hypothesis predicted an intrinsic N-terminal address plus an unread machinery (SRP, translocon); it was testable by sequence grafting and deletion before any machine was purified; the confirmation order — SRP, Sec61, then retrieval tags — shows a theory strong enough to predict its own evidence.',
            },
            {
              q: 'Design argument: a hypothetical organism’s signal peptides are proposed to be only 5 residues long. Using the pinned 15–30 residue window and the helix arithmetic of chapter 3 (0.136 nm per residue), argue quantitatively why 5 residues cannot serve, what 15–30 residues physically buys, and where honest uncertainty remains.',
              solution: [
                'Sol. Convert the window to nanometres, price the proposal, and hedge what is not pinned.',
                'Now the arithmetic: at 0.136 nm per residue, the pinned window spans $15 \\times 0.136 \\approx 2.0\\ \\text{nm}$ to $30 \\times 0.136 \\approx 4.1\\ \\text{nm}$ — a hydrophobic segment long enough to reach deep into, or fully across, a membrane whose hydrocarbon core is about 5 nm thick.',
                'So the proposal priced: 5 residues span $5 \\times 0.136 \\approx 0.7\\ \\text{nm}$ — under a tenth of the core’s width; a stub that short barely leaves the ribosome’s exit tunnel region and cannot present a stable hydrophobic face for the SRP pocket to grip or for Sec61’s gate to trust.',
                'And the reading: the window’s low end buys a recognizable hydrophobic signal; its upper reaches buy a span that behaves like the 20–25-residue transmembrane helices of chapter 3 — the two windows overlap by design.',
                'Then the honest hedge: the exact residue threshold for SRP recognition is not a single universal number — it varies with hydrophobicity and context — so the argument binds the ORDER OF MAGNITUDE (a few residues cannot; tens can), not a precise cutoff.',
                'Hence: 0.7 nm against a ~5 nm core rules the 5-residue proposal out; 15–30 residues (2.0–4.1 nm) is the pinned, physically sensible window.',
              ],
              answer: '5 residues ≈ 0.7 nm — far too short to span or gate a ~5 nm core or to be gripped by the SRP; the pinned 15–30 window spans ≈ 2.0–4.1 nm, overlapping transmembrane-helix scale; the exact cutoff varies with hydrophobicity, but the order of magnitude is decisive.',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'endomembrane-system',
  title: 'The Endomembrane System',
  summary:
    'The manufacturing network: the nuclear envelope with its pores as the information gate; the endoplasmic reticulum\u2019s two faces (rough with ribosomes as the protein factory, smooth as the lipid-and-detox line); the Golgi apparatus as the postal sorting centre with its cis and trans faces; lysosomes as the recycling stomach with the Tay-Sachs register priced honestly; vacuoles — the plant cell\u2019s water tower; and vesicular traffic as the whole system\u2019s bloodstream, with the secretion path traced from ribosome to plasma membrane.',
  status: 'complete',
  lessons: [lessonCell401, lessonCell402, lessonCell403, lessonCell404, lessonCell405],
}
