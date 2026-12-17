import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell301.ts — the part file for CELL-BIOLOGY lesson 3.1
 * "The Fluid Mosaic’s Sea" (EXAM-GAP LANE RUN 30, seat cell301, task 1-a).
 *
 * The lesson: the wall every cell hangs between itself and the world, won
 * as an evidence chain. Overton’s 1890s salt-and-dye window (lipid-soluble
 * dyes enter fastest — the boundary is oily); 1925 Gorter & Grendel’s
 * monolayer that came out TWICE the red-cell surface it had to cover
 * (72 cm² over 36 cm² — the only shape that explains a doubling is a
 * bilayer); Robertson’s 1950s unit membrane, ~7.5 nm inside the 7–10 nm
 * band with a ~5 nm lipid core; 1970 Frye & Edidin’s fused human–mouse
 * pair, whose proteins intermix in ~40 minutes at 37 °C and arrest below
 * ~15 °C — a 22-degree span that made the membrane FLUID; and 1972
 * Singer & Nicolson’s synthesis in Science 175:720–731. Then the census:
 * the amphipath phospholipid and the self-assembled sea, the mosaic’s two
 * protein families (integral vs peripheral; ~50% protein by mass; the
 * 3 nm / 22-residue helix), the fluidity arithmetic (D ≈ 1e-8 cm²/s =
 * 1e-12 m²/s; a lipid rambles ≈ 2 µm in 1 s by 2·√(Dt); the 2-µm bacterium
 * crossed in ~1 s; FRAP as the readout), cholesterol the temperature
 * moderator (up to ~1:1 molar), and the selective-permeability ladder
 * (O2 1e-2 > H2O 1e-3 > glucose 1e-7 > Cl⁻ 1e-10 cm/s) that motivates the
 * rest of the chapter.
 *
 * Every number printed here is recomputed by docs/research/cellbio-ch03-wip/
 * v-cell301.ts (the ENGINE-FIRST law of this run). Palette + helper
 * discipline: vivid warm table only, palette block copied verbatim from the
 * ch.2 exemplar renamed c31, helpers prefixed cell3A so sibling seats
 * cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c31 = {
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
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell3A SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r3A = (v: number): number => Math.round(v * 10) / 10

const cell3ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3A(x)}" y="${r3A(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3A(x1)}" y1="${r3A(y1)}" x2="${r3A(x2)}" y2="${r3A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3ADot = (x: number, y: number, color = c31.ink, r = 3.4): string =>
  `<circle cx="${r3A(x)}" cy="${r3A(y)}" r="${r}" fill="${color}"/>`

const cell3ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r3A(x)}" cy="${r3A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r3A(cx)}" cy="${r3A(cy)}" rx="${r3A(rx)}" ry="${r3A(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3ABlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r3A(x)}" y="${r3A(y)}" width="${r3A(w)}" height="${r3A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3APath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const x1 = x - s * Math.cos(a - 0.45)
  const y1 = y - s * Math.sin(a - 0.45)
  const x2 = x - s * Math.cos(a + 0.45)
  const y2 = y - s * Math.sin(a + 0.45)
  return `<path d="M ${r3A(x1)} ${r3A(y1)} L ${r3A(x)} ${r3A(y)} L ${r3A(x2)} ${r3A(y2)} Z" fill="${color}"/>`
}

const cell3AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell3ALine(x1, y1, x2, y2, color, w, dash) + cell3AHead(x2, y2, a, color, 8.5)
}

const cell3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" fill="${c31.paper}"/>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ================================================================== */
/* BODY FIGURES                                                        */
/* ================================================================== */

/* F1 — the bilayer cross-section, drawn to scale */
const cell3AFig1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell3ATxt(W / 2, 28, 'the bilayer, drawn to scale: a ~5 nm lipid core between two headgroup rows inside the 7–10 nm band', 13, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(W / 2, 50, 'heads out to the water on both sides, tails tucked into the middle — no builder required', 11.5, c31.tealInk, 'middle'))

  /* the water regions */
  parts.push(cell3ABlock(70, 84, 470, 46, c31.panel2, c31.teal, 1.6))
  parts.push(cell3ATxt(84, 113, 'WATER — the heads’ home', 12, c31.tealInk, 'start', '700'))
  parts.push(cell3ABlock(70, 306, 470, 46, c31.panel2, c31.teal, 1.6))
  parts.push(cell3ATxt(84, 335, 'WATER — the heads’ home', 12, c31.tealInk, 'start', '700'))

  /* the membrane band: y 130..306 upper head line at 152, midline 218, lower head line 284 */
  const headY1 = 152
  const midY = 218
  const headY2 = 284
  const x0 = 90
  const x1 = 520
  /* tails upper leaflet: pairs from head circles down to the midline */
  for (let i = 0; i < 15; i++) {
    const x = 108 + i * 28
    parts.push(cell3ALine(x - 3, headY1 + 9, x - 4, midY - 2, c31.amber, 2.2))
    parts.push(cell3ALine(x + 3, headY1 + 9, x + 4, midY - 2, c31.amber, 2.2))
    parts.push(cell3ARing(x, headY1, 8.5, c31.panel, c31.orange, 2.2))
    parts.push(cell3ALine(x - 3, headY2 - 9, x - 4, midY + 2, c31.amber, 2.2))
    parts.push(cell3ALine(x + 3, headY2 - 9, x + 4, midY + 2, c31.amber, 2.2))
    parts.push(cell3ARing(x, headY2, 8.5, c31.panel, c31.orange, 2.2))
  }
  /* the midline */
  parts.push(cell3ALine(x0, midY, x1, midY, c31.teal, 1.8, '5 5'))
  parts.push(cell3ATxt(305, midY - 8, 'the hydrophobic midline — where freeze fracture cleaves', 10.5, c31.tealInk, 'middle', '700'))

  /* the transmembrane helix crossing (a 3 nm hydrophobic stretch) */
  const hx = 452
  parts.push(cell3APath(`M ${hx} 108 L ${hx + 7} 128 L ${hx - 7} 148 L ${hx + 7} 168 L ${hx - 7} 188 L ${hx + 7} 208 L ${hx - 7} 228 L ${hx + 7} 248 L ${hx - 7} 268 L ${hx + 7} 288 L ${hx - 4} 302`, c31.green, 3.4))
  parts.push(cell3ATxt(hx - 20, 100, 'one ~3 nm α-helix crossing —', 10.5, c31.green, 'end', '700'))
  parts.push(cell3ATxt(hx - 20, 116, '20–25 hydrophobic residues', 10.5, c31.green, 'end', '700'))

  /* scale brackets on the left */
  parts.push(cell3ALine(76, headY1 - 10, 76, headY2 + 10, c31.red, 2.4))
  parts.push(cell3ATxt(16, 216, '7–10 nm', 10.5, c31.red, 'start', '700'))
  parts.push(cell3ATxt(16, 232, 'whole band', 9, c31.tealInk, 'start'))
  parts.push(cell3ALine(536, headY1 + 12, 536, midY - 2, c31.orange, 2.2))
  parts.push(cell3ALine(536, midY + 2, 536, headY2 - 12, c31.orange, 2.2))
  parts.push(cell3ATxt(540, 172, 'core ≈ 5 nm', 10.5, c31.orange, 'start', '700'))
  parts.push(cell3ATxt(540, 188, 'tails’ span', 9.5, c31.tealInk, 'start'))

  /* the self-assembly note */
  parts.push(cell3ARect(70, 366, 470, 44, c31.panel, c31.green, 2))
  parts.push(cell3ATxt(305, 384, 'SELF-ASSEMBLY: water expels the tails from its grip', 11.5, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(305, 400, 'the 5 nm core + two headgroup rows is the lowest-energy answer', 10.5, c31.tealInk, 'middle'))

  /* the two-face ledger card */
  parts.push(cell3ARect(600, 84, 340, 118, c31.panel, c31.amber, 2))
  parts.push(cell3ATxt(770, 108, 'THE UNIT-MEMBRANE LEDGER', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(770, 132, 'whole membrane: 7–10 nm', 11.5, c31.ink, 'middle'))
  parts.push(cell3ATxt(770, 152, 'classic EM read: ≈ 7.5 nm', 11.5, c31.ink, 'middle'))
  parts.push(cell3ATxt(770, 172, 'lipid core: ≈ 5 nm of tails', 11.5, c31.ink, 'middle'))
  parts.push(cell3ATxt(770, 192, 'protein + stain face: ≈ 2.5 nm', 11.5, c31.ink, 'middle'))

  parts.push(cell3ARect(600, 216, 340, 118, c31.panel2, c31.orange, 2))
  parts.push(cell3ATxt(770, 240, 'THE HELIX RULER', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(770, 264, '3 nm ÷ 22 residues = 0.136 nm', 11.5, c31.orange, 'middle', '700'))
  parts.push(cell3ATxt(770, 284, 'per residue along the helix', 10.5, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(770, 304, '20–25 residues → 2.7–3.4 nm', 11.5, c31.ink, 'middle'))
  parts.push(cell3ATxt(770, 324, 'the ticket that buys the crossing', 10.5, c31.tealInk, 'middle'))

  parts.push(cell3ARect(600, 348, 340, 62, c31.panel, c31.teal, 2))
  parts.push(cell3ATxt(770, 372, 'AMPHIPATHIC: one molecule,', 11.5, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(770, 392, 'two loyalties — head loves water, tails shun it', 11, c31.tealInk, 'middle'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* F2 — the mosaic panorama */
const cell3AFig2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 430
  parts.push(cell3ATxt(W / 2, 28, 'the mosaic panorama: one membrane carrying every family at once — Singer and Nicolson’s tiles in a sea', 13, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(W / 2, 50, 'proteins ≈ 50% of the mass of a typical plasma membrane; the lipids are the fluid it floats in', 11.5, c31.tealInk, 'middle'))

  const topY = 150
  const botY = 262
  /* water labels */
  parts.push(cell3ATxt(24, 96, 'EXTRACELLULAR SIDE', 12.5, c31.tealInk, 'start', '700'))
  parts.push(cell3ATxt(120, 342, 'CYTOPLASMIC SIDE', 12.5, c31.tealInk, 'start', '700'))

  /* generic phospholipid carpet: heads + tails between the big proteins */
  for (let i = 0; i < 26; i++) {
    const x = 92 + i * 30
    if (x > 176 && x < 300) continue
    if (x > 388 && x < 512) continue
    if (x > 604 && x < 700) continue
    parts.push(cell3ALine(x - 3, topY + 9, x - 4, 200, c31.amber, 2))
    parts.push(cell3ALine(x + 3, topY + 9, x + 4, 200, c31.amber, 2))
    parts.push(cell3ARing(x, topY, 8, c31.panel, c31.orange, 1.8))
    parts.push(cell3ALine(x - 3, botY - 9, x - 4, 212, c31.amber, 2))
    parts.push(cell3ALine(x + 3, botY - 9, x + 4, 212, c31.amber, 2))
    parts.push(cell3ARing(x, botY, 8, c31.panel, c31.orange, 1.8))
  }
  /* cholesterol wedges between the tails */
  /* the audit round-1 law: the (246,232) wedge's label would graze the
     channel's inner wall (x=268) — that wedge rides unlabeled, the pointer
     below still teaches it (the pointer itself moved off the glycolipid's
     lipid stalks, which end at y=200) */
  for (const [wx, wy, labeled] of [[336, 178, true], [546, 184, true], [664, 176, true], [246, 232, false], [446, 236, true]] as const) {
    parts.push(cell3APath(`M ${wx - 6} ${wy} L ${wx + 6} ${wy} L ${wx} ${wy - 16} Z`, c31.red, 1.8, '', c31.panel2))
    if (labeled) parts.push(cell3ATxt(wx, wy + 14, 'cholesterol', 9, c31.red, 'middle', '700'))
  }
  parts.push(cell3ATxt(760, 228, '← cholesterol wedges', 10.5, c31.red, 'start', '700'))
  parts.push(cell3ATxt(760, 244, 'sit between the tails', 10, c31.tealInk, 'start'))

  /* the channel — a barrel with a pore */
  parts.push(cell3APath('M 178 92 L 178 320 L 300 320 L 300 92', c31.green, 3))
  parts.push(cell3APath('M 210 92 L 210 320', c31.green, 2.4))
  parts.push(cell3APath('M 268 92 L 268 320', c31.green, 2.4))
  parts.push(cell3AArrow(239, 116, 239, 296, c31.teal, 2.4))
  parts.push(cell3ATxt(239, 80, 'CHANNEL (integral)', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(239, 356, 'a pore through the core — selective traffic', 10.5, c31.tealInk, 'middle'))

  /* the pump — with ATP */
  parts.push(cell3APath('M 388 100 Q 388 76 412 76 L 488 76 Q 512 76 512 100 L 512 312 Q 512 336 488 336 L 412 336 Q 388 336 388 312 Z', c31.orange, 3))
  parts.push(cell3AEllipse(450, 350, 26, 13, c31.panel, c31.amber, 2))
  parts.push(cell3ATxt(450, 354, 'ATP', 10.5, c31.amber, 'middle', '700'))
  parts.push(cell3ATxt(450, 64, 'PUMP (integral)', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(492, 354, 'burns ATP to haul against the gradient', 10.5, c31.tealInk, 'start'))

  /* the glycoprotein marker with a sugar tree */
  parts.push(cell3APath('M 604 160 Q 604 136 628 136 L 676 136 Q 700 136 700 160 L 700 240 L 604 240 Z', c31.green, 3))
  parts.push(cell3APath('M 652 136 L 652 108 L 676 108 M 676 108 L 676 94 M 676 108 L 698 108 L 698 92', c31.amber, 2.6))
  parts.push(cell3ADot(652, 108, c31.sep, 4))
  parts.push(cell3ADot(676, 94, c31.sep, 4))
  parts.push(cell3ADot(698, 92, c31.sep, 4))
  parts.push(cell3ATxt(652, 70, 'GLYCOPROTEIN MARKER (integral)', 11.5, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(652, 86, 'the branching tree = the cell’s ID badge', 10, c31.tealInk, 'middle'))

  /* the peripheral protein on the inner face */
  parts.push(cell3AEllipse(740, 278, 44, 22, c31.panel2, c31.teal, 2.6))
  parts.push(cell3ATxt(740, 282, 'PERIPHERAL', 10, c31.tealInk, 'middle', '700'))
  parts.push(cell3ATxt(740, 296, 'PROTEIN', 10, c31.tealInk, 'middle', '700'))
  parts.push(cell3ALine(700, 262, 716, 272, c31.teal, 2))
  /* the cytoskeleton anchor threads */
  parts.push(cell3APath('M 700 306 Q 780 322 860 306', c31.teal, 2.4))
  parts.push(cell3APath('M 726 314 Q 796 334 872 318', c31.faint, 2.4))
  parts.push(cell3ATxt(806, 348, 'cytoskeleton threads it moors', 10.5, c31.tealInk, 'middle', '700'))

  /* the glycolipid with its tree */
  parts.push(cell3ARing(836, topY, 8, c31.panel, c31.orange, 1.8))
  parts.push(cell3ALine(833, topY + 9, 832, 200, c31.amber, 2))
  parts.push(cell3ALine(839, topY + 9, 840, 200, c31.amber, 2))
  parts.push(cell3APath('M 836 142 L 836 120 L 856 120 M 856 120 L 856 104', c31.amber, 2.6))
  parts.push(cell3ADot(856, 104, c31.sep, 4))
  parts.push(cell3ATxt(860, 132, 'GLYCOLIPID —', 10.5, c31.ink, 'end', '700'))
  parts.push(cell3ATxt(860, 148, 'sugar tree on a lipid stalk', 10, c31.tealInk, 'end'))

  /* the legend card */
  parts.push(cell3ARect(84, 366, 812, 48, c31.panel, c31.green, 2))
  parts.push(cell3ATxt(490, 386, 'TWO PROTEIN FAMILIES: INTEGRAL (embedded, often threaded through) vs PERIPHERAL (parked on a face, chiefly the inner one)', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(490, 406, 'the mosaic: different tiles at different places; the fluid: the lipid sea all of it drifts in — both words earned', 11, c31.tealInk, 'middle'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* F3 — the FRAP curve beside the wandering path */
const cell3AFig3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 420
  parts.push(cell3ATxt(W / 2, 28, 'the fluidity census: FRAP’s bleach-and-refill curve, beside the random walk it actually measures', 13, c31.ink, 'middle', '700'))

  /* ---- left: the FRAP curve ---- */
  const ox = 90
  const oy = 340
  parts.push(cell3ALine(ox, 80, ox, oy, c31.ink, 2.4))
  parts.push(cell3ALine(ox, oy, ox + 330, oy, c31.ink, 2.4))
  parts.push(cell3AArrow(ox, 80, ox, 66, c31.ink, 2))
  parts.push(cell3AArrow(ox + 330, oy, ox + 344, oy, c31.ink, 2))
  parts.push(cell3ATxt(ox - 6, 120, 'relative', 11, c31.ink, 'end'))
  parts.push(cell3ATxt(ox - 6, 136, 'fluorescence', 11, c31.ink, 'end'))
  parts.push(cell3ATxt(ox + 200, oy + 26, 'time (s)', 11.5, c31.ink, 'middle', '700'))
  /* the 100% dashed line */
  parts.push(cell3ALine(ox, 116, ox + 320, 116, c31.faint, 1.8, '5 4'))
  parts.push(cell3ATxt(ox + 296, 108, 'pre-bleach = 100%', 10, c31.tealInk, 'middle'))
  /* the FRAP trace: flat, bleach drop at x=150, exponential recovery to plateau 0.8 */
  parts.push(cell3APath(`M ${ox} 116 L ${ox + 60} 116`, c31.orange, 3.2))
  parts.push(cell3APath(`M ${ox + 60} 116 L ${ox + 74} 268`, c31.orange, 3.2))
  parts.push(cell3APath(`M ${ox + 74} 268 Q ${ox + 110} 262 ${ox + 140} 216 Q ${ox + 180} 168 ${ox + 240} 148 Q ${ox + 290} 138 ${ox + 320} 138`, c31.orange, 3.2))
  parts.push(cell3ADot(ox + 60, 116, c31.red, 5))
  parts.push(cell3ATxt(ox + 60, 292, 'the bleach:', 11, c31.red, 'middle', '700'))
  parts.push(cell3ATxt(ox + 60, 308, 'a laser pulse burns the', 10, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(ox + 60, 324, 'spot’s fluorophores dark', 10, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(320, 300, 'recovery: unbleached lipids', 11, c31.green, 'middle', '700'))
  parts.push(cell3ATxt(320, 316, 'wander in — the slope IS D', 11, c31.green, 'middle', '700'))
  parts.push(cell3ATxt(430, 200, 'the plateau sits below 100%:', 10, c31.amber, 'end'))
  parts.push(cell3ATxt(430, 216, 'some fluorophore never diffuses back', 10, c31.amber, 'end'))
  parts.push(cell3ATxt(ox + 165, 270, 'FRAP = fluorescence recovery', 11.5, c31.orange, 'middle', '700'))
  parts.push(cell3ATxt(ox + 165, 286, 'after photobleaching', 10.5, c31.tealInk, 'middle'))

  /* ---- right: the wandering path ---- */
  const wx0 = 560
  parts.push(cell3ABlock(wx0 - 20, 84, 420, 260, c31.paper, c31.teal, 2))
  parts.push(cell3ATxt(wx0 + 190, 108, 'one lipid’s random walk (1 s)', 12, c31.ink, 'middle', '700'))
  const walk = `M ${wx0 + 10} 300 L ${wx0 + 42} 274 L ${wx0 + 30} 240 L ${wx0 + 64} 226 L ${wx0 + 96} 244 L ${wx0 + 118} 214 L ${wx0 + 150} 230 L ${wx0 + 172} 196 L ${wx0 + 142} 178 L ${wx0 + 176} 158 L ${wx0 + 208} 176 L ${wx0 + 236} 152 L ${wx0 + 270} 168 L ${wx0 + 296} 140 L ${wx0 + 330} 156 L ${wx0 + 356} 128`
  parts.push(cell3APath(walk, c31.amber, 2.6))
  parts.push(cell3ADot(wx0 + 10, 300, c31.green, 6))
  parts.push(cell3ADot(wx0 + 356, 128, c31.red, 6))
  parts.push(cell3ATxt(wx0 - 2, 316, 'start', 10.5, c31.green, 'middle', '700'))
  parts.push(cell3ATxt(wx0 + 366, 118, 'end', 10.5, c31.red, 'middle', '700'))
  parts.push(cell3ALine(wx0 + 10, 322, wx0 + 356, 122, c31.red, 1.6, '4 4'))
  parts.push(cell3ATxt(wx0 + 186, 248, 'the rambled path is long and', 10.5, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(wx0 + 186, 264, 'drunken — the DISPLACEMENT is what D prices', 10.5, c31.tealInk, 'middle'))

  /* the census card */
  parts.push(cell3ARect(wx0 - 20, 356, 420, 50, c31.panel, c31.orange, 2))
  parts.push(cell3ATxt(wx0 + 190, 377, 'D ≈ 10⁻⁸ cm²/s = 10⁻¹² m²/s → 2·√(Dt) ≈ 2 µm in 1 s', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(wx0 + 190, 396, 'a 2-µm bacterium: crossed in ~1 s of pure wandering', 11, c31.tealInk, 'middle'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* F4 — fluidity vs temperature, with and without cholesterol */
const cell3AFig4 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 980
  const H = 420
  parts.push(cell3ATxt(W / 2, 28, 'cholesterol the moderator: the two fluidity-vs-temperature curves, and the buffer window between them', 13, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(W / 2, 50, 'warm side it constrains the tail wobble; cold side it blocks crystal packing — the membrane stays usable', 11.5, c31.tealInk, 'middle'))

  const ox = 110
  const oy = 344
  const top = 92
  parts.push(cell3ALine(ox, top, ox, oy, c31.ink, 2.4))
  parts.push(cell3ALine(ox, oy, ox + 760, oy, c31.ink, 2.4))
  parts.push(cell3AArrow(ox, top, ox, top - 14, c31.ink, 2))
  parts.push(cell3AArrow(ox + 760, oy, ox + 774, oy, c31.ink, 2))
  parts.push(cell3ATxt(ox - 34, 150, 'membrane', 11, c31.ink, 'middle'))
  parts.push(cell3ATxt(ox - 34, 166, 'fluidity', 11, c31.ink, 'middle'))
  parts.push(cell3ATxt(ox - 34, 182, '(arb. units)', 10, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(ox + 686, 334, 'temperature (°C)', 12, c31.ink, 'start', '700'))
  /* temperature ticks: 0 C at ox+80, 15 C at ox+360, 37 C at ox+620 */
  for (const [tx, lab] of [[80, '0'], [360, '15'], [620, '37']] as const) {
    parts.push(cell3ALine(ox + tx, oy, ox + tx, oy + 8, c31.ink, 2))
    parts.push(cell3ATxt(ox + tx, oy + 26, lab + ' °C', 11, c31.ink, 'middle'))
  }
  /* the buffer window shade: the region wedged between the two curves */
  parts.push(cell3APath('M 152 328 Q 262 326 342 320 Q 402 316 432 304 Q 450 240 472 190 Q 522 142 602 130 Q 692 120 768 116 L 768 250 Q 740 254 700 258 Q 560 268 420 282 Q 280 296 152 304 Z', c31.sep, 1.4, '', c31.panel))
  /* curve A: without cholesterol — low flat, sharp rise at Tm (~x 430), high after */
  parts.push(cell3APath('M 150 330 Q 260 328 340 322 Q 400 318 430 306 Q 448 240 470 190 Q 520 140 600 128 Q 690 118 770 114', c31.orange, 3.4))
  /* curve B: with cholesterol — the smooth moderator */
  parts.push(cell3APath('M 150 306 Q 280 296 420 282 Q 560 268 700 258 Q 740 254 770 252', c31.green, 3.4, ''))
  /* Tm marker */
  parts.push(cell3ALine(ox + 430, oy, ox + 430, 220, c31.amber, 1.8, '4 4'))
  parts.push(cell3ATxt(ox + 430, 205, 'the melting transition Tm', 11, c31.amber, 'middle', '700'))
  parts.push(cell3ATxt(ox + 430, 221, '(crystal snaps to liquid)', 10, c31.tealInk, 'middle'))

  parts.push(cell3ATxt(ox + 680, 108, 'WITHOUT cholesterol:', 11.5, c31.orange, 'start', '700'))
  parts.push(cell3ATxt(ox + 680, 124, 'rigid below Tm, soupy above', 10.5, c31.tealInk, 'start'))
  parts.push(cell3ATxt(ox + 500, 300, 'WITH cholesterol:', 11.5, c31.green, 'start', '700'))
  parts.push(cell3ATxt(ox + 500, 316, 'the smooth line — no cliff', 10.5, c31.tealInk, 'start'))
  parts.push(cell3ATxt(ox + 320, 316, 'the buffer window', 11.5, c31.red, 'middle', '700'))
  parts.push(cell3AArrow(ox + 330, 300, ox + 300, 292, c31.red, 1.8))

  /* the census card */
  parts.push(cell3ARect(ox + 40, 374, 720, 38, c31.panel, c31.amber, 2))
  parts.push(cell3ATxt(ox + 400, 392, 'plasma membranes carry cholesterol up to ~1:1 molar with phospholipid — nearly half the lipid molecules', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(ox + 400, 406, 'one wedge, two directions: it lowers fluidity when warm, raises it when cold', 10.5, c31.tealInk, 'middle'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* SOLUTION FIGURES (small, inside exercise figures arrays)            */
/* ================================================================== */

/* S-fig — the monolayer-doubling sketch */
const cell3AS1 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell3ATxt(380, 28, 'the doubling that forced the bilayer: monolayer area against cell surface', 12.5, c31.ink, 'middle', '700'))
  parts.push(cell3ABlock(90, 70, 180, 44, c31.panel2, c31.amber, 2))
  parts.push(cell3ATxt(180, 98, 'cell surface = 36 cm²', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ABlock(90, 150, 360, 44, c31.panel, c31.orange, 2))
  parts.push(cell3ATxt(270, 178, 'monolayer = 72 cm² — twice the surface it must cover', 12, c31.ink, 'middle', '700'))
  parts.push(cell3AArrow(90, 224, 450, 224, c31.teal, 2.4))
  parts.push(cell3ATxt(270, 216, '72 ÷ 36 = 2.0 exactly → two leaflets → a bilayer', 12.5, c31.red, 'middle', '700'))
  parts.push(cell3ATxt(620, 98, 'one leaflet would', 10.5, c31.tealInk, 'start'))
  parts.push(cell3ATxt(620, 114, 'cover 36 cm²;', 10.5, c31.tealInk, 'start'))
  parts.push(cell3ATxt(620, 130, 'two stacked leaflets', 10.5, c31.tealInk, 'start'))
  parts.push(cell3ATxt(620, 146, 'explain the 72', 10.5, c31.tealInk, 'start'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* S-fig — the D-conversion ruler */
const cell3AS2 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 250
  parts.push(cell3ATxt(380, 28, 'the unit ruler for D: square centimetres to square metres, one factor of 10⁻⁴', 12.5, c31.ink, 'middle', '700'))
  parts.push(cell3ABlock(60, 70, 260, 60, c31.panel, c31.green, 2))
  parts.push(cell3ATxt(190, 96, 'D = 10⁻⁸ cm² s⁻¹', 13, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(190, 118, 'the measured lateral diffusion', 10, c31.tealInk, 'middle'))
  parts.push(cell3AArrow(330, 100, 430, 100, c31.amber, 2.4))
  parts.push(cell3ATxt(380, 84, '× 10⁻⁴', 12, c31.orange, 'middle', '700'))
  parts.push(cell3ATxt(380, 122, '1 cm = 10⁻² m,', 9.5, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(380, 136, 'so 1 cm² = 10⁻⁴ m²', 9.5, c31.tealInk, 'middle'))
  parts.push(cell3ABlock(440, 70, 260, 60, c31.panel, c31.green, 2))
  parts.push(cell3ATxt(570, 96, 'D = 10⁻¹² m² s⁻¹', 13, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(570, 118, 'SI units, same physics', 10, c31.tealInk, 'middle'))
  parts.push(cell3ABlock(60, 170, 640, 44, c31.panel2, c31.orange, 2))
  parts.push(cell3ATxt(380, 190, 'then the wander: 2·√(Dt) at t = 1 s gives 2·√(10⁻¹²) m = 2·10⁻⁶ m = 2 µm', 12, c31.ink, 'middle', '700'))
  parts.push(cell3ATxt(380, 208, 'the bacterium is 2 µm long — crossed in ~1 s of drifting', 10.5, c31.tealInk, 'middle'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* S-fig — the FRAP curve, small */
const cell3AS3 = (o: { aria: string }): string => {
  const parts: string[] = []
  const W = 760
  const H = 260
  parts.push(cell3ATxt(380, 28, 'the FRAP readout: bleach the spot, watch the recovery — the slope prices D', 12.5, c31.ink, 'middle', '700'))
  const ox = 90
  const oy = 210
  parts.push(cell3ALine(ox, 60, ox, oy, c31.ink, 2.2))
  parts.push(cell3ALine(ox, oy, ox + 560, oy, c31.ink, 2.2))
  parts.push(cell3ATxt(ox - 16, 92, 'fluorescence', 10.5, c31.ink, 'middle'))
  parts.push(cell3ATxt(ox + 300, oy + 22, 'time (s)', 11, c31.ink, 'middle', '700'))
  parts.push(cell3ALine(ox, 76, ox + 540, 76, c31.faint, 1.6, '5 4'))
  parts.push(cell3ATxt(ox + 452, 68, 'pre-bleach 100%', 9.5, c31.tealInk, 'middle'))
  parts.push(cell3APath(`M ${ox} 76 L ${ox + 120} 76`, c31.orange, 3))
  parts.push(cell3APath(`M ${ox + 120} 76 L ${ox + 138} 182`, c31.orange, 3))
  parts.push(cell3APath(`M ${ox + 138} 182 Q ${ox + 200} 178 ${ox + 250} 140 Q ${ox + 330} 106 ${ox + 420} 96 Q ${ox + 490} 92 ${ox + 540} 92`, c31.orange, 3))
  parts.push(cell3ADot(ox + 120, 76, c31.red, 5))
  parts.push(cell3ATxt(ox + 120, 200, 'the bleach (t = 0)', 10.5, c31.red, 'middle', '700'))
  parts.push(cell3ATxt(ox + 320, 130, 'recovery: unbleached lipids', 11, c31.green, 'middle', '700'))
  parts.push(cell3ATxt(ox + 320, 146, 'wander back in — slope ∝ D', 10.5, c31.tealInk, 'middle'))
  parts.push(cell3ATxt(ox + 470, 110, 'plateau < 100%:', 10, c31.amber, 'start'))
  parts.push(cell3ATxt(ox + 470, 126, 'an immobile residue', 10, c31.amber, 'start'))
  parts.push(cell3ATxt(380, 248, 'fast recovery ⇒ large D ⇒ a fluid sea; no recovery ⇒ the glass of the old models', 11, c31.teal, 'middle', '700'))
  return cell3ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonCell301: Lesson = {
  id: 'cell-the-fluid-mosaics-sea',
  number: '3.1',
  title: 'The Fluid Mosaic’s Sea',
  concepts: [
    'the fluid mosaic model',
    'phospholipid bilayer',
    'amphipathic',
    'integral protein',
    'peripheral protein',
    'membrane fluidity',
    'cholesterol',
    'freeze fracture',
  ],
  objectives: [
    'Replay the evidence chain that won the modern membrane: Overton’s dye window, the Gorter–Grendel doubling, the unit membrane, Frye–Edidin’s fusion, and the 1972 synthesis',
    'Recompute the bilayer’s own arithmetic: 72 cm² of monolayer over 36 cm² of surface = 2.0, and why only a bilayer explains the doubling',
    'Weigh the mosaic’s two protein families and recompute the helix ruler: 3 nm ÷ 22 residues = 0.136 nm per residue, the 20–25 residue window',
    'Run the fluidity census: D = 1e-8 cm²/s = 1e-12 m²/s, the 2·√(Dt) wander of ≈ 2 µm per second, FRAP as its readout',
    'Explain cholesterol’s double action — constraining warm wobble, blocking cold crystal packing — and its ~1:1 molar budget',
    'Recite the selective-permeability ladder (O2 > H2O > glucose > Cl⁻) and say why the transport machinery of the rest of the chapter must exist',
  ],
  prerequisites: ['cell-the-plasmid-and-the-endospore'],
  sources: ['gorter-1925-bilayer', 'singer-nicolson-1972', 'frye-edidin-1970', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register'],
  blocks: [
    /* ================================================================ */
    /* opening                                                           */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Chapter 2 walked inside the prokaryote’s architecture — the nucleoid, the ribosomes, the storage register, the spore. Chapter 3 turns to the wall every cell, prokaryote and eukaryote alike, hangs between itself and the world: the plasma membrane. It is the cell’s skin, its customs border, its power-grid casing and its postcode, all in one film about as thick as a soap bubble’s wall and a hundred times better engineered. This lesson tells the story of how that film was understood — not as a list of facts handed down, but as an evidence chain, each link a measurement that forced the next, ending in the model every textbook now prints: the fluid mosaic.',
    },
    {
      kind: 'para',
      text: 'The chain’s first hint came before there was any membrane chemistry at all. In the 1890s, Charles Overton soaked cells in a window of salt and dye solutions and watched what crossed the boundary fastest. The answer was odd and wonderful: lipid-soluble substances slipped in with ease, while salts and sugars and water-soluble dyes lagged far behind. The membrane, Overton concluded, must itself be oily — it dissolves what dissolves in oil and refuses what does not. That one observation, made with nothing more than patience and a good balance, set the search: if the boundary is lipid, how is the lipid arranged?',
    },
    {
      kind: 'para',
      text: 'The route, in six movements: the evidence chain itself, from 1925 to 1972, laid out as a table and walked link by link; then the amphipath phospholipid and the self-assembled sea it builds; then the mosaic’s two protein families, integral and peripheral, with the arithmetic of the helix that threads the sea; then the fluid part — the diffusion coefficient, the two-micrometre-per-second wander and the FRAP experiment that measures it; then cholesterol, the temperature moderator; and finally the selective-permeability ladder, the sea’s law, which explains why the next lessons of this chapter — diffusion, osmosis, pumps — exist at all.',
    },

    /* ================================================================ */
    /* 1. the evidence chain                                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The Evidence Chain: How the Model Was Won' },
    {
      kind: 'para',
      text: 'Science rarely arrives at a structure by seeing it. The membrane was understood before it was photographed, by measurements whose logic was airtight even when the instruments were blind. The chain has five links, and the table below is its map; the paragraphs that follow walk each link at full stride, because each one contributes a number you are expected to be able to reproduce.',
    },
    {
      kind: 'table',
      caption: 'The evidence chain, link by link: each row is a measurement, each inference forced by the arithmetic.',
      head: ['Year', 'Workers', 'The measurement', 'The forced conclusion'],
      rows: [
        ['1890s', 'Charles Overton', 'lipid-soluble substances cross the boundary fastest', 'the boundary is lipid — it dissolves oil-like things'],
        ['1925', 'Gorter & Grendel', 'red-cell lipid spread as a monolayer covers twice the cell surface (72 vs 36 cm²)', 'the lipid is two molecules thick — a bilayer'],
        ['1950s', 'J. D. Robertson', 'every membrane in the electron microscope shows the same trilamellar profile, ≈ 7.5 nm', 'one universal unit membrane: a lipid core with protein at its faces'],
        ['1970', 'Frye & Edidin', 'fused human–mouse cell: surface proteins intermix in ≈ 40 min at 37 °C; below ≈ 15 °C, mixing stops', 'the membrane is a FLUID — its components drift in the plane'],
        ['1972', 'Singer & Nicolson', 'Science 175:720–731 — the synthesis of fluidity + mosaic', 'the fluid mosaic model: proteins afloat in a lipid sea'],
      ],
    },
    {
      kind: 'para',
      text: 'Now the first link at full stride. In 1925, Evert Gorter and F. Grendel extracted the lipid from red blood cells — chosen because the red cell is a simple bag with no internal membranes to confuse the accounting — and spread that lipid on a water surface in a Langmuir trough, where it flattens into a film exactly one molecule thick. They knew the surface area of the red cells the lipid had come from. The film’s area came out twice the cell surface: 72 cm² of monolayer to cover 36 cm² of cell. Pause on the logic, because it is the chapter’s most famous piece of reasoning. If the membrane were a monolayer, the film would have matched the cell surface exactly. If it were a trilayer, the film would be one-third of the surface. The only arrangement that makes one molecule’s worth of lipid cover twice the cell is two molecules’ worth stacked face to face: a bilayer, with every hydrophobic tail tucked inward and every hydrophilic head facing the water.',
    },
    {
      kind: 'derivation',
      title: 'From monolayer to bilayer: the Gorter–Grendel doubling',
      statement: 'Gorter and Grendel’s 1925 measurement: lipid extracted from 36 cm² of red-cell surface spreads as a monolayer of 72 cm². Show that the ratio forces a bilayer.',
      steps: [
        {
          label: 'Write the measured ratio',
          formula: '\\frac{A_{\\text{monolayer}}}{A_{\\text{cell surface}}} = \\frac{72\\ \\text{cm}^2}{36\\ \\text{cm}^2} = 2.0',
          explanation: 'The trough read 72 cm² of film; the cells it came from presented 36 cm² of surface. The ratio is 2.0 — not 1.5, not 3, a clean doubling.',
        },
        {
          label: 'Ask what each thickness predicts',
          formula: '\\text{monolayer} \\Rightarrow 1.0, \\qquad \\text{bilayer} \\Rightarrow 2.0, \\qquad \\text{trilayer} \\Rightarrow 3.0',
          explanation: 'Extract the lipid from a membrane n molecules thick and spread it one molecule thick: the film area is n times the cell surface. A monolayer membrane would give 1.0; a trilayer, 3.0.',
        },
        {
          label: 'Match the ratio to the shape',
          formula: 'n = 2.0 \\;\\Rightarrow\\; \\text{two stacked leaflets — a bilayer}',
          explanation: 'Only n = 2 survives the measurement. And chemistry demands it: each phospholipid has a water-loving head and water-fearing tails, so the tails must hide together in the middle — which only a two-leaflet sandwich lets them do.',
        },
        {
          label: 'Say what the conclusion survives',
          formula: '72 = 2 \\times 36 \\;\\Rightarrow\\; \\text{bilayer}',
          explanation: 'Their surface areas had small errors (later work showed a roughly 1.8–2.0 band), but every refinement kept the same verdict: the membrane is two lipid molecules thick. The doubling is the load-bearing number, not the decimals.',
        },
      ],
      result: 'The doubling: $\\frac{72\\ \\text{cm}^2}{36\\ \\text{cm}^2} = 2.0$ — the lipid is exactly two molecules thick, and the membrane is a bilayer.',
    },
    {
      kind: 'para',
      text: 'The second link put a ruler on the bilayer. In the 1950s, J. D. Robertson looked at membranes in the electron microscope and found a striking uniformity: every membrane he sectioned — red cell, nerve, bacterial, mitochondrial — showed the same trilamellar profile, two dark lines sandwiching a light one, at a total thickness of about 7.5 nanometres, inside a 7–10 nm band that preparation methods scatter across. He called it the unit membrane: one universal construction. The reading of the profile gave a lipid core of about 5 nm — the tails’ span — with the remaining width contributed at the two faces by protein and stain, about 2.5 nm at the top of the band. The unit membrane was right about the sandwich and wrong about its being uniform protein-glaze on both faces — but its 7.5 nm is still the number printed when the membrane’s thickness is asked for.',
    },
    {
      kind: 'para',
      text: 'The third link made the membrane move. In 1970, Larry Frye and Michael Edidin fused a human cell and a mouse cell into one hybrid, then watched what happened to each species’ surface proteins, labelled with fluorescent antibodies — green for the human markers, and the mouse’s in a second colour. At 37 °C, body temperature, the two colours drifted into each other and within about 40 minutes the hybrid cell’s surface was a uniform blend. The proteins had not been rebuilt — they had WANDERED through the membrane’s plane. And when the experiment was run below about 15 °C, the wandering stopped: the colours stayed parked at their poles. Between free mixing and arrest lies a 22-degree span — 37 versus 15 — and it is temperature that governs it. No model of a static protein-glazed sandwich survives that experiment; only a FLUID lipid sea, in which proteins float and drift, explains mixing that cools into stillness.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1972 — Singer & Nicolson, Science 175:720–731',
      text: 'In February 1972, S. Jonathan Singer and Garth Nicolson published “The Fluid Mosaic Model of the Structure of Cell Membranes” in Science, volume 175, pages 720–731 — twelve pages that ended the argument. Their synthesis took the two hard facts the previous fifty years had won — the bilayer (1925) and the fluidity (1970) — and added the third the electron microscope had been hinting at: the proteins are not a uniform glaze but a MOSAIC, different tiles at different places, many of them spanning the bilayer. The model’s name names its two halves: the fluid lipid sea, and the mosaic of proteins afloat in it. Few biological models have been vindicated so completely by the decades since; the 1972 paper is the membrane’s founding charter, and its citation is worth memorising verbatim.',
    },
    {
      kind: 'para',
      text: 'Notice what kind of story this is. No single experiment was decisive; the chain was. Overton said the boundary is lipid; Gorter and Grendel said the lipid is two molecules thick; Robertson said the sandwich is 7.5 nm and universal; Frye and Edidin said the sandwich is a liquid, not a solid; Singer and Nicolson wrote the model that lets all four statements be true at once. When an examiner asks how the fluid mosaic model was established, the expected answer is exactly this chain, in this order, with the numbers attached.',
    },

    /* ================================================================ */
    /* 2. the amphipath phospholipid and the sea                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Amphipath Phospholipid and the Self-Assembled Sea' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Amphipathic — the word that builds the membrane',
      text: 'A molecule is AMPHIPATHIC (Greek: amphi, both; pathos, feeling) if it carries two opposed affinities in one body. A membrane phospholipid is the canonical case: a hydrophilic head — a charged, polar phosphate-glycerol assembly that loves water — and two hydrophobic tails — long fatty-acid chains that shun it. Thus a phospholipid is said to be amphipathic if and only if one end of the molecule is drawn to water while the other end is driven from it. That double loyalty, not any external scaffold, is what assembles the bilayer.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Phospholipid', def: 'the membrane’s brick: glycerol backbone, two fatty-acid tails, and a phosphate-bearing head. The head is hydrophilic, the tails hydrophobic — one molecule, two loyalties.' },
        { term: 'Hydrophilic head', def: 'the polar, often charged end (phosphate plus alcohol) that hydrogen-bonds with water and therefore faces the aqueous world on either side of the membrane.' },
        { term: 'Hydrophobic tails', def: 'the two fatty-acid chains that water excludes; they bury together in the membrane’s middle, forming the ~5 nm lipid core the electron microscope reads as the light interior.' },
        { term: 'Bilayer', def: 'two leaflets of phospholipid stacked head-to-head, tails-in: the ~7.5 nm sandwich that Gorter and Grendel’s doubling forced and every cell membrane is built on.' },
        { term: 'Self-assembly', def: 'the bilayer forms spontaneously when phospholipids meet water — no enzyme, no blueprint. The hydrophobic effect alone drives it: water squeezes the tails together and leaves the heads out.' },
        { term: 'Lipid sea', def: 'the fluid two-dimensional liquid the bilayer makes: individual lipids drift in their own leaflet, swapping neighbours millions of times per second, the sea every membrane component floats in.' },
      ],
    },
    {
      kind: 'para',
      text: 'Why does the sea assemble itself? Follow the energetics, because it is one clean idea. Water molecules hydrogen-bond with each other in a restless, shifting network; a dissolved oily chain breaks that network and cannot repay the debt. So water pushes the tails out of its grip — the hydrophobic effect — and the only geometry in which a fleet of amphipathic molecules can satisfy both ends at once is the one Figure 1 shows: two leaflets, tails to tails, a ~5 nm core of pure hydrocarbon with headgroup rows facing the water on both sides. Drop phospholipids into water and the bilayer forms in seconds, seals its own edges, and repairs its own holes. The membrane has no builder; it is chemistry finding its lowest-energy shape.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the bilayer cross-section, drawn to scale: two headgroup rows (orange rings) with amber tail pairs meeting at the hydrophobic midline, the ~5 nm lipid core bracketed inside the 7–10 nm band whose classic electron-microscope read is ≈ 7.5 nm; one ~3 nm transmembrane α-helix (20–25 hydrophobic residues) shown crossing at the right. The side ledger carries the unit-membrane arithmetic and the helix ruler: 3 nm ÷ 22 residues = 0.136 nm per residue.',
      svg: cell3AFig1({ aria: 'A to-scale cross-section of a phospholipid bilayer between two bands of water: rows of orange ring headgroups with amber tail pairs meeting at a dashed hydrophobic midline, a green zigzag alpha helix crossing the whole membrane, red and orange scale brackets reading seven to ten nanometres and a five nanometre lipid core, and three side cards giving the unit membrane ledger of seven point five nanometres, the helix ruler of three nanometres over twenty two residues equal to zero point one three six nanometres per residue, and the amphipathic definition.' }),
    },
    {
      kind: 'para',
      text: 'Two rulers live in this figure and exams reach for both. The first is the unit-membrane ruler: the whole sandwich runs 7–10 nm as prepared, the classic read being ≈ 7.5 nm, of which the lipid core claims about 5 nm. The second is the helix ruler, and it answers a question the bilayer immediately raises: how does a protein — a water-loving molecule by birth — bury itself inside an oil slick? The answer is a stretch of α-helix whose outward face is painted entirely with hydrophobic side chains, long enough to span the membrane’s hydrophobic heart. The arithmetic: a helix of 22 residues runs about 3 nm, so one residue buys 3 ÷ 22 ≈ 0.136 nm of span; 20–25 residues therefore reach 2.7–3.4 nm, the crossing’s working window. Those hydrophobic residues are the ticket — a helix without them would be ejected from the core as surely as the free tails would be dragged into it.',
    },

    /* ================================================================ */
    /* 3. the mosaic's two protein families                              */
    /* ================================================================ */
    { kind: 'heading', text: 'The Mosaic’s Two Protein Families' },
    {
      kind: 'para',
      text: 'If the lipids are the sea, the proteins are the mosaic — and the mosaic word earns itself. Membrane proteins are not a uniform coating (the old unit-membrane guess) but different tiles at different places: channels here, pumps there, markers and anchors where the cell needs them. By mass they are roughly half the construction: a typical plasma membrane runs about 50% protein and 50% lipid by weight, though the ratio swings with the membrane’s job — the myelin sheath that merely insulates is lipid-heavy, while the inner mitochondrial membrane, a chemistry factory, runs protein-rich. Half the mass of the cell’s border is machinery.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Integral protein', def: 'a protein embedded IN the bilayer, often threaded through it — amphipathic by construction, with hydrophobic transmembrane stretches (commonly 20–25 residues of α-helix ≈ 3 nm) anchoring it in the core. It cannot be peeled off by salt; it takes a detergent to lift it out.' },
        { term: 'Transmembrane protein', def: 'an integral protein that crosses the whole bilayer and exposes parts on both faces — the channel, pump and receptor families all live here.' },
        { term: 'Peripheral protein', def: 'a protein parked on a membrane FACE (chiefly the inner, cytoplasmic one) without entering the core — bound to the heads’ charge or to other proteins. Salt washes it off. It is the cytoskeleton’s mooring to the membrane.' },
        { term: 'Glycoprotein', def: 'an integral protein carrying a branched sugar tree on its extracellular face — the cell’s ID badge, read by other cells, toxins and the immune system.' },
        { term: 'Glycolipid', def: 'a lipid with a sugar tree where its head should be — membrane markers built on the lipid family instead of the protein family, also facing outward only.' },
        { term: 'Freeze fracture', def: 'the technique that freezes a membrane and cracks it down the hydrophobic midline, exposing the leaflets’ insides — the electron microscope’s proof that proteins sit IN the plane, as particles, not on top of it.' },
      ],
    },
    {
      kind: 'para',
      text: 'The two families differ in their chemistry of attachment, and the difference is examinable in one line: integral proteins enter the core and need detergents to leave it; peripheral proteins never leave the water and salt alone evicts them. An integral transmembrane protein is itself amphipathic — hydrophobic residues where it crosses the core (the 3 nm helix arithmetic of the last section), hydrophilic residues where it faces the water on either side. A peripheral protein is a water-soluble molecule that has docked: on the inner face it chains the membrane to the cytoskeleton’s threads, giving the cell its shape and its ability to change it.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the mosaic panorama: one membrane carrying a channel (integral, a pore), a pump (integral, ATP-driven), a glycoprotein marker with its sugar tree, a glycolipid badge, a peripheral protein on the inner face mooring the cytoskeleton, and cholesterol wedges seated between the tails of the phospholipid carpet. The band’s label carries the mass census: proteins ≈ 50% of a typical plasma membrane.',
      svg: cell3AFig2({ aria: 'A panorama of one plasma membrane: a phospholipid carpet of orange ring heads and amber tails between water above and cytoplasm below, a green channel barrel with an arrow through its pore, an orange pump with an ATP badge, a glycoprotein with an amber sugar tree, a glycolipid badge, red cholesterol wedges seated between the tails, a teal peripheral protein on the inner face mooring cytoskeleton threads, and a legend band naming the two protein families.' }),
    },

    /* ================================================================ */
    /* 4. the fluid part                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Fluid Part: the Census of Drift' },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A sea, measured: the lipid sea is a two-dimensional liquid',
      text: 'Call a membrane fluid and you have committed to numbers, and the numbers are these: a membrane lipid swaps neighbours with its lateral companions about 10⁷ times every second — a million-fold faster than it ever flips from one leaflet to the other. Its lateral diffusion coefficient D is about 1e-8 cm²/s, which in SI units is 1e-12 m²/s. Feed that D to the wander rule — displacement ≈ 2·√(Dt) — and one second of drifting carries a lipid roughly 2 µm from its starting point: the length of an entire bacterium, crossed by aimless rambling in about a second. Fluid is not a metaphor in this lesson; it is a measured coefficient with units.',
    },
    {
      kind: 'para',
      text: 'The unit conversion deserves its own column, because it is the step most often fumbled in examinations. The coefficient is measured in square centimetres per second — the membrane literature is older than SI — but modern problems are posed in metres. The bridge is the square: 1 cm = 10⁻² m, so 1 cm² = (10⁻²)² = 10⁻⁴ m². Multiply 1e-8 cm²/s by 1e-4 and D becomes 1e-12 m²/s. Get the exponent wrong by a factor of two — the classic error — and every downstream number (the wander, the bacterium’s crossing time) is wrong by a thousandfold or more. Equation 3.1 pins the whole chain.',
    },
    {
      kind: 'equation',
      latex: 'D \\approx 10^{-8}\\ \\text{cm}^2\\text{/s} = 10^{-8} \\times 10^{-4}\\ \\text{m}^2\\text{/s} = 10^{-12}\\ \\text{m}^2\\text{/s} \\tag{3.1}',
      note: 'The lateral diffusion coefficient of a membrane lipid: 1 cm² = 10⁻⁴ m², so the cm²/s figure drops four orders of magnitude when re-expressed in m²/s. The 1e-12 that results is the number the wander rule consumes.',
    },
    {
      kind: 'derivation',
      title: 'The wander rule: from D to the two-micrometre stroll',
      statement: 'From D ≈ 1e-12 m²/s, compute how far a membrane lipid rambles from its start in one second of lateral drift, and price the crossing of a 2-µm bacterium.',
      steps: [
        {
          label: 'State the wander rule',
          formula: 'x \\approx 2\\sqrt{D\\,t}',
          explanation: 'For a two-dimensional random walk, the mean displacement from the start grows as the square root of time; the factor 2 is the convention used throughout this book. Diffusion is fast over short spans and hopeless over long ones — the square root is the whole story.',
        },
        {
          label: 'Feed the coefficient at t = 1 s',
          formula: 'x \\approx 2\\sqrt{10^{-12} \\times 1} = 2 \\times 10^{-6}\\ \\text{m}',
          explanation: 'The square root of 10⁻¹² is 10⁻⁶: one microsecond’s worth of units collapses to one micrometre of distance. The displacement after one second is about 2 µm.',
        },
        {
          label: 'Convert to the cell’s own units',
          formula: '2 \\times 10^{-6}\\ \\text{m} = 2\\ \\text{µm}',
          explanation: 'Two micrometres per second of pure drifting — the lipid never intends to go anywhere, yet it crosses a bacterium’s length in a second of rambling.',
        },
        {
          label: 'Price the bacterium’s crossing',
          formula: 't_{\\text{cross}} \\approx \\frac{2\\ \\text{µm}}{2\\ \\text{µm/s}} = 1\\ \\text{s}',
          explanation: 'A 2-µm bacterium is spanned in about a second by a lipid that is merely wandering. This is what fluid buys: no motor, no track — just heat and a liquid bilayer.',
        },
      ],
      result: 'The census: $x \\approx 2\\sqrt{Dt} = 2\\ \\text{µm}$ in 1 s — a lipid rambles one bacterium’s length per second; fluidity is a measured coefficient, $D \\approx 10^{-12}\\ \\text{m}^2\\text{/s}$, not a mood.',
    },
    {
      kind: 'para',
      text: 'How was D measured? By FRAP — fluorescence recovery after photobleaching — and the experiment is worth knowing as a procedure, not a name. Tag the membrane’s lipids (or proteins) with a fluorescent marker; focus a laser on a tiny spot and pulse it, bleaching the fluorophores inside the spot permanently dark; then watch the spot’s fluorescence through the microscope. It is near zero at first, and then it climbs: unbleached molecules wander in from the surroundings and the spot refills. The recovery curve’s steepness prices the diffusion coefficient — a fast refill means a large D, a fluid sea; no refill means the spot’s occupants never move, the glass of the nineteenth-century models. The plateau, typically a little below the pre-bleach level, reports the immobile fraction — the part of the membrane moored to the cytoskeleton and not drifting at all.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the FRAP readout beside the walk it measures: the fluorescence trace (flat at the pre-bleach level, the laser pulse’s cliff, the exponential recovery, the immobile fraction’s shortfall) and, at the right, one lipid’s random walk over one second — long drunken path, short 2 µm displacement — with the census card D ≈ 10⁻⁸ cm²/s = 10⁻¹² m²/s and the bacterium’s one-second crossing.',
      svg: cell3AFig3({ aria: 'A two-part figure: on the left, a fluorescence recovery curve with a flat pre-bleach level, a red cliff at the bleach, an orange exponential recovery to a plateau slightly below one hundred percent, labelled the readout of D; on the right, a boxed random walk of amber segments from a green start dot to a red end dot with a dashed displacement line, above a card reading D about ten to the minus eight square centimetres per second equals ten to the minus twelve square metres per second, two micrometres in one second.' }),
    },
    {
      kind: 'para',
      text: 'Fluidity has levers, and naming them is examinable. Unsaturated tails — kinked by their double bonds — pack loosely and raise fluidity; saturated tails pack straight and lower it. Longer tails tangle with more neighbours and lower it. Cholesterol, the next section’s subject, pulls both directions depending on temperature. And temperature itself is the master lever: cool a membrane and its sea thickens toward a gel; warm it and the sea runs. Which is exactly what Frye and Edidin’s 22-degree span was telling the field in 1970 — the mixing they watched was D, visible in colour.',
    },

    /* ================================================================ */
    /* 5. cholesterol the moderator                                      */
    /* ================================================================ */
    { kind: 'heading', text: 'Cholesterol the Moderator' },
    {
      kind: 'para',
      text: 'Cholesterol is the odd lipid of the family — not a phospholipid at all, but a rigid four-ringed steroid with a tiny hydrophilic head and a short tail, small enough to sit between the phospholipid tails like a wedge slipped between planks. Its budget in plasma membranes is startling: up to about 1:1 molar with the phospholipids — one cholesterol molecule for every phospholipid, nearly half of all the lipid molecules present. No other lipid earns that share, and the share exists because cholesterol does something no phospholipid can: it moderates.',
    },
    {
      kind: 'para',
      text: 'The moderation is double-directional, and this is the exam’s favourite subtlety. When the membrane is warm and its tails are wobbling freely, the rigid cholesterol wedges constrain that wobble — the neighbouring tails cannot swing as widely with a stiff plank between them — and fluidity is LOWERED. When the membrane is cold and its tails would pack into a crystalline, transport-dead gel, cholesterol is in the way: its bulk blocks the tight hexagonal packing and fluidity is RAISED. One molecule, two directions, one effect in sum: the membrane’s fluidity is buffered against temperature change. Cells that live with big temperature swings — and every warm-blooded membrane, every day and night — lean on this buffer to keep their sea usable.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — fluidity against temperature, with and without cholesterol: the orange curve (no cholesterol) sits rigid below its melting transition and turns soupy above it; the green curve (with cholesterol) threads a smooth middle course with no cliff; the shaded band between them is the buffer window. The card carries the molar budget: up to ~1:1 cholesterol with phospholipid.',
      svg: cell3AFig4({ aria: 'A graph of membrane fluidity against temperature in degrees Celsius with ticks at zero, fifteen and thirty seven: an orange curve without cholesterol that stays low and flat then rises steeply at a dashed melting transition and continues high, a green curve with cholesterol that rises smoothly between them, the shaded buffer window between the curves, and a card reading up to one to one molar cholesterol with phospholipid, one wedge two directions.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Read the graph, then read the cell',
      text: 'The two curves of Figure 4 are the temperature experiment of Section 1, redrawn as physics. The orange curve’s cliff is why the old models could imagine a membrane that sets like butter in the cold: below its transition the lipid crystal packs, D collapses, and Frye–Edidin’s colours freeze at their poles — exactly their below-15 °C arrest. Cholesterol is the cell’s answer: it lifts the cold end and caps the warm end, flattening the cliff into the green curve’s gentle slope. A membrane buffered this way keeps a working fluidity across the whole span a cell is likely to meet.',
    },

    /* ================================================================ */
    /* 6. selective permeability — the sea's law                         */
    /* ================================================================ */
    { kind: 'heading', text: 'Selective Permeability — the Sea’s Law' },
    {
      kind: 'para',
      text: 'Everything the membrane does as a border follows from one structural fact: its heart is a 5 nm slab of hydrocarbon, and hydrocarbon dissolves oil-like things and refuses everything else. The ladder of permeability below is the census of that refusal, measured as the speed a substance drifts through pure lipid bilayer (units of centimetres per second). Read it as a fugue of chemistry: the smaller and less polar a molecule, the faster it slips through the oily core.',
    },
    {
      kind: 'table',
      caption: 'The permeability ladder of the lipid core (approximate permeability coefficients, cm/s): from breath-easy to barred.',
      head: ['Substance', 'Permeability (cm/s)', 'Chemistry', 'Reading'],
      rows: [
        ['O2 (oxygen)', '10⁻²', 'small, nonpolar gas', 'dissolves in the core and races through'],
        ['H2O (water)', '10⁻³', 'tiny but polar', 'small enough to leak past, tenfold slower than O2'],
        ['glucose', '10⁻⁷', 'middle-sized, many polar groups', 'essentially barred — needs a transporter'],
        ['Cl⁻ (chloride ion)', '10⁻¹⁰', 'a charged ion, fully hydrated', 'the core is a wall — needs a channel'],
      ],
    },
    {
      kind: 'para',
      text: 'Two spreads in that table are worth memorising as ratios. Water versus chloride is a 10⁷-fold spread — the core slows a charged ion seven orders of magnitude relative to the tiny polar molecule that leaks past it. Oxygen versus chloride is 10⁸-fold — the ladder’s full span. And the middle of the table carries the chapter’s message: glucose, the cell’s primary fuel, crosses at 10⁻⁷ cm/s, effectively never. Every cell on earth is wrapped in a film its own food cannot cross.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The barrier is not a flaw — it is the point',
      text: 'Students read the ladder as a list of failures — the membrane is bad at moving things. Read it as the opposite: the core’s impermeability is the membrane’s JOB. A cell that let glucose and ions drift freely could never hold a composition different from its surroundings, could never power anything, would be less an organism than a puddle. The ladder is why the rest of this chapter exists: 3.2 builds the diffusion and osmosis arithmetic that water obeys; 3.3 builds the pumps that burn ATP to haul glucose and ions against the wall; 3.4 builds the vesicle traffic for freight too big to cross at all. The transport machinery exists BECAUSE the core is a barrier — the sea’s law is the chapter’s engine.',
    },
    {
      kind: 'para',
      text: 'One more instrument closes the case for proteins-in-the-plane: freeze fracture. A membrane is frozen solid, then struck with a blade — and it cracks, not across its faces but down its own hydrophobic midline, the weakest plane in the stack: the tail–tail interface where nothing bonds tail to tail. The fracture plane is the bilayer midline, and the electron microscope then photographs the two newly exposed leaflet interiors. What it saw settled the mosaic question forever: the interiors are studded with particles — protruding proteins, sitting IN the membrane’s plane — exactly the tiles the 1972 model predicted, distributed non-uniformly, some clustered, some solo. A protein merely glazed onto the surface could never appear inside the split; the particles are the mosaic caught in the act.',
    },
    {
      kind: 'formula',
      name: 'The wander rule (lateral diffusion)',
      latex: 'x \\approx 2\\sqrt{D\\,t}',
      note: 'Mean displacement after time t for a diffusing membrane component; with D ≈ 1e-12 m²/s it gives ≈ 2 µm in 1 s. Invert for the crossing time: t ≈ x²/(4D).',
    },
    {
      kind: 'formula',
      name: 'The unit conversion for D',
      latex: '1\\ \\text{cm}^2 = (10^{-2}\\ \\text{m})^2 = 10^{-4}\\ \\text{m}^2',
      note: 'The square is the trap: 1e-8 cm²/s becomes 1e-12 m²/s — four orders, not eight. Every fluidity number in exams rides this bridge.',
    },
    {
      kind: 'formula',
      name: 'The helix ruler',
      latex: '\\frac{3\\ \\text{nm}}{22\\ \\text{residues}} \\approx 0.136\\ \\text{nm per residue}',
      note: 'One α-helix residue buys ≈ 0.136 nm of span; a 3 nm crossing therefore needs ≈ 22 hydrophobic residues, with 20–25 the working window (2.7–3.4 nm).',
    },

    /* ================================================================ */
    /* 7. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Three computations carry this lesson’s numbers, and each is worked here column by column in the book’s house manner: the doubling that built the bilayer, the diffusion census that prices fluidity, and the helix arithmetic that threads proteins through the sea. Every column is recomputed by this lesson’s verify engine; your job is to be able to rebuild each one on paper without it.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the Gorter–Grendel doubling, every column shown',
      steps: [
        'Sol. Four columns: the extraction, the monolayer area, the cell surface, and the ratio that forces the shape.',
        'Column 1 — the extraction: the lipid of a known number of red cells is dissolved out with organic solvent; the red cell is chosen because it has no internal membranes — its lipid is ALL plasma membrane.',
        'Now column 2 — the trough: spread on water, the lipid flattens to a film one molecule thick; the trough gauges its area: $A_{\\text{mono}} = 72\\ \\text{cm}^2$.',
        'So column 3 — the surface: the same red cells’ surface area, measured independently: $A_{\\text{cell}} = 36\\ \\text{cm}^2$.',
        'And column 4 — the ratio: $72 \\div 36 = 2.0$ — the lipid is exactly two molecules’ worth of the surface it came from.',
        'Check the alternatives: a monolayer predicts 1.0, a trilayer predicts 3.0; only 2.0 matches, and chemistry (tails must hide from water) independently demands the two-leaflet shape.',
        'Hence the bilayer: the membrane is two phospholipid molecules thick — heads out, tails in — the 7.5 nm sandwich every later number lives in.',
      ],
      answer: 'A(monolayer)/A(cell surface) = 72/36 = 2.0 → the membrane lipid is two molecules thick: a bilayer.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the diffusion census: D, the wander, the bacterium',
      steps: [
        'Sol. Five moves: the coefficient, the unit bridge, the wander at one second, the units check, and the bacterium’s crossing time.',
        'Move 1 — the coefficient: a membrane lipid’s lateral diffusion coefficient is $D \\approx 10^{-8}\\ \\text{cm}^2\\text{/s}$ (FRAP’s typical read).',
        'Now move 2 — the bridge: $1\\ \\text{cm} = 10^{-2}\\ \\text{m}$, so $1\\ \\text{cm}^2 = 10^{-4}\\ \\text{m}^2$; therefore $D = 10^{-8} \\times 10^{-4} = 10^{-12}\\ \\text{m}^2\\text{/s}$.',
        'So move 3 — the wander: $x \\approx 2\\sqrt{Dt} = 2\\sqrt{10^{-12} \\times 1\\ \\text{s}} = 2 \\times 10^{-6}\\ \\text{m} = 2\\ \\text{µm}$ in one second of drifting.',
        'And move 4 — the sanity check: $2\\ \\text{µm}$ is the length of the chapter 2 census cell — the wander’s scale is the bacterium’s scale.',
        'Then move 5 — the crossing: $t = x^2/(4D)$ with $x = 2\\ \\text{µm}$ gives $t \\approx (2 \\times 10^{-6})^2 / (4 \\times 10^{-12}) = 1\\ \\text{s}$.',
        'Hence the fluidity census: $D \\approx 10^{-12}\\ \\text{m}^2\\text{/s}$; a lipid rambles ≈ 2 µm per second; a bacterium’s length is crossed in ~1 s — the sea is genuinely liquid.',
      ],
      answer: 'D = 1e-8 cm²/s = 1e-12 m²/s; wander 2·√(Dt) ≈ 2 µm in 1 s; a 2-µm bacterium is crossed in ≈ 1 s of drifting.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the helix arithmetic: 3 nm, 22 residues, the 20–25 window',
      steps: [
        'Sol. Four columns: the span to cross, the ruler per residue, the residue count, and the hydrophobic condition that makes the count legal.',
        'Column 1 — the span: a transmembrane α-helix must cross the bilayer’s hydrophobic heart, a run of about $3\\ \\text{nm}$.',
        'Now column 2 — the ruler: 22 residues of α-helix cover that span, so one residue buys $3 \\div 22 \\approx 0.136\\ \\text{nm}$ of length along the helix axis.',
        'So column 3 — the window: 20 residues give $20 \\times 0.136 \\approx 2.7\\ \\text{nm}$ and 25 give $25 \\times 0.136 \\approx 3.4\\ \\text{nm}$ — the 20–25 residue window brackets the 3 nm crossing.',
        'And column 4 — the condition: those 20–25 residues must be hydrophobic; side chains that love water would drag the helix back out of the core. The hydrophobic stretch is the ticket that pays for the crossing.',
        'Check the logic in reverse: meet a protein sequence with a run of 20–25 hydrophobic residues and you can predict, before any microscope, that it spans a membrane — this is how genomes were scanned for membrane proteins.',
        'Hence the ruler: 3 nm ÷ 22 residues ≈ 0.136 nm per residue; 20–25 hydrophobic residues span 2.7–3.4 nm — the standard transmembrane crossing.',
      ],
      answer: '3 nm / 22 residues ≈ 0.136 nm per residue; the crossing window is 20–25 hydrophobic residues (2.7–3.4 nm).',
    },

    /* ================================================================ */
    /* 8. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — the boards’ single favourite diagram',
      text: 'NEET (Unit III, Cell: Structure and Function, following NCERT Class 11 “Cell: The Unit of Life”): the fluid mosaic model is a DIRECT NCERT line — the plasma membrane’s proposed model, widely accepted, with the phospholipid bilayer, the two protein families and the word fluid all quotable; expect “who proposed it and when” (Singer and Nicolson, 1972), the integral-versus-peripheral distinction, and membrane’s function list (transport, enzymatic, receptor roles) as one-mark and three-mark items. IB Biology (AHL 1.3) asks for Davson–Danielli’s falsification and Singer–Nicolson’s evidence — the freeze-fracture micrographs and the Frye–Edidin fusion are its stock answers. A-Level and AP Biology probe the same architecture as structure-function items, and AP’s Unit 2 explicitly names the fluid mosaic with cholesterol’s moderating role. MCAT biological foundations expects the amphipath logic and the permeability ladder’s chemistry. This is an exam-style mapping of syllabus territory, not a quotation of any past paper. The safe formulation for every board: amphipath phospholipid bilayer, self-assembled; integral (embedded, often transmembrane) versus peripheral (surface, inner face) proteins; fluid (components drift in the plane — Frye and Edidin 1970) and mosaic (different tiles at different places — Singer and Nicolson 1972); cholesterol buffering fluidity; and the selective permeability that makes transport proteins necessary.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards’ manner, not a reproduction of any past paper. Three marking habits worth stealing now. First, when a question asks for the model, write BOTH words with their evidence — fluid (Frye and Edidin’s mixing, arrested by cold) and mosaic (the particle-studded fracture faces) — because single-word answers score single-word marks. Second, when a question gives a diffusion coefficient in cm²/s and asks for behaviour in micrometres, convert through 1 cm² = 10⁻⁴ m² BEFORE anything else — half the lost marks in this topic are lost in that square. Third, when a question asks why transport proteins exist, answer with the ladder’s spread, not with a slogan: 10⁷-fold between water and chloride is the reason, and it is a number.',
    },

    /* ================================================================ */
    /* 9. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Fluid Mosaic’s Sea — five quick checks',
      items: [
        {
          q: 'Which single observation forced the conclusion that the membrane’s lipid is arranged as a bilayer?',
          options: [
            'Gorter and Grendel’s 1925 monolayer covered twice the red-cell surface it came from (72 cm² over 36 cm²)',
            'Robertson’s electron micrographs showed a trilamellar profile about 7.5 nm thick',
            'Overton’s lipid-soluble dyes entered cells faster than water-soluble ones',
            'Frye and Edidin’s fused cells mixed their surface proteins in about 40 minutes',
            'freeze-fracture micrographs showed particles studding the split faces',
          ],
          answer: 0,
          explain: 'Only the doubling pins the lipid’s THICKNESS: one monolayer’s worth of lipid covering twice the surface means two stacked leaflets — a bilayer. Option C (Overton) says only that the boundary is lipid, nothing about its arrangement. Option B measures thickness but not molecular count. Options D and E speak to fluidity and to proteins-in-the-plane, respectively — real links of the chain, but not the bilayer’s link.',
        },
        {
          q: 'A membrane lipid has a lateral diffusion coefficient D ≈ 1e-8 cm²/s. In one second of drifting, it rambles from its starting point by roughly:',
          options: [
            '2 nm — about one headgroup’s width',
            '2 µm — the length of a whole bacterium',
            '20 µm — a cell’s full diameter',
            '2 mm — a visible hop',
            '2 cm — across an entire Petri dish',
          ],
          answer: 1,
          explain: 'Convert first: 1 cm² = 10⁻⁴ m², so D = 1e-12 m²/s; then the wander rule x ≈ 2·√(Dt) gives 2·√(1e-12) = 2e-6 m = 2 µm. Option A drops the square root’s scale by three orders. Option C is a tenfold overreach — 2 µm, not 20. Options D and E are the classic “forgot the square root” answers: diffusion’s scale is micrometres per second, never millimetres.',
        },
        {
          q: 'In Frye and Edidin’s 1970 fusion experiment, the intermixing of mouse and human membrane proteins:',
          options: [
            'took about 40 minutes at 15 °C and stopped at 37 °C',
            'happened instantaneously at every temperature tried',
            'required the two nuclei to fuse first',
            'took about 40 minutes at 37 °C and was arrested below about 15 °C',
            'was driven by ATP-dependent motors dragging the proteins',
          ],
          answer: 3,
          explain: 'The pinned result: at body temperature (37 °C) the labelled proteins intermixed in about 40 minutes, while below about 15 °C the mixing stopped — a 22-degree span that proved the membrane is a fluid whose fluidity temperature governs. Option A swaps the temperatures. Option B denies the temperature dependence the experiment exists to show. Option C invents a nuclear requirement. Option E is wrong because the mixing needs no metabolic energy — it is diffusion, which is why cooling arrests it.',
        },
        {
          q: 'The permeability ladder through the lipid core, fastest to slowest, runs:',
          options: [
            'water > O2 > glucose > chloride',
            'O2 (10⁻² cm/s) > water (10⁻³) > glucose (10⁻⁷) > chloride (10⁻¹⁰)',
            'glucose > O2 > water > chloride',
            'chloride > glucose > water > O2',
            'all four cross at essentially the same rate',
          ],
          answer: 1,
          explain: 'The core is hydrocarbon: small and nonpolar goes fastest. O2 (small, nonpolar gas) leads at 10⁻² cm/s; water leaks past tenfold slower at 10⁻³; glucose’s polar bulk lands at 10⁻⁷; the charged, hydrated chloride ion is last at 10⁻¹⁰ — a 10⁷-fold spread between water and chloride. Option A wrongly demotes O2 and promotes water. Options C and D invert the chemistry outright. Option E erases the very selectivity the ladder records.',
        },
        {
          q: 'Cholesterol’s moderating action on membrane fluidity is best summarised as:',
          options: [
            'it raises fluidity at every temperature, like adding oil to butter',
            'it lowers fluidity at every temperature, stiffening the membrane always',
            'it matters only in bacterial membranes, never in eukaryotes',
            'it acts only on membrane proteins, leaving the lipids untouched',
            'it buffers: it lowers fluidity when the membrane is warm and raises it when cold',
          ],
          answer: 4,
          explain: 'Cholesterol is a two-directional moderator: warm, its rigid rings constrain the tails’ wobble and fluidity falls; cold, its bulk blocks crystalline packing and fluidity rises — the buffer that keeps plasma membranes usable across temperature swings. Option A is the cold-side action alone; option B the warm-side action alone. Option C is false — cholesterol is a eukaryotic (and sterol-using) speciality, abundant in plasma membranes at up to ~1:1 molar with phospholipid. Option D reverses its actual chemistry: its client is the lipid phase.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises                                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercise Set — Fifteen Exam-Style Questions, L1 to L6' },
    {
      kind: 'exercises',
      title: 'Exam-style drill: the fluid mosaic’s evidence chain and its arithmetic',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define amphipathic, name the two parts of a membrane phospholipid with their loyalties, and state the shape the sea therefore builds.',
              solution: [
                'Sol. Three parts: the word, the molecule, the shape.',
                'The word: a molecule is amphipathic when it carries two opposed affinities in one body — one region drawn to water, another driven from it.',
                'The molecule: a phospholipid’s hydrophilic head (charged, polar — phosphate plus glycerol) loves water; its two hydrophobic fatty-acid tails shun water.',
                'The shape: dropped into water, the tails hide together and the heads face out — a bilayer, two leaflets stacked tails-to-tails, about 7.5 nm thick.',
                'Hence the answer: amphipathic = two loyalties; head hydrophilic, tails hydrophobic; the bilayer is the shape that satisfies both.',
              ],
              answer: 'Amphipathic: one molecule, two loyalties — a hydrophilic head facing the water, two hydrophobic tails hidden inside; the bilayer (≈ 7.5 nm) is the self-assembled result.',
            },
            {
              q: 'State the fluid mosaic model in one sentence, saying exactly what each of its two words refers to, and name its authors and year.',
              solution: [
                'Sol. One sentence, two words, two evidences, one citation.',
                'The sentence: the membrane is a two-dimensional fluid — a lipid sea roughly two molecules thick — in which a mosaic of proteins floats, different tiles at different places.',
                'Fluid refers to the lipids’ (and proteins’) lateral drift: Frye and Edidin’s 1970 fusion showed surface proteins intermixing in ~40 min at 37 °C, arrested below ~15 °C.',
                'Mosaic refers to the proteins’ non-uniform, embedded arrangement: freeze fracture shows the split faces studded with particles — proteins sitting IN the plane.',
                'The citation: Singer and Nicolson, 1972 (Science 175:720–731).',
                'Hence: fluid = the drifting sea (1970), mosaic = the embedded tiles (fracture faces); proposed by Singer and Nicolson in 1972.',
              ],
              answer: 'A fluid lipid bilayer sea carrying a mosaic of embedded proteins; fluidity shown by Frye–Edidin (1970), the mosaic by freeze fracture; the model is Singer and Nicolson’s, 1972.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Gorter and Grendel spread the lipid of red cells whose total surface was 36 cm² and obtained a one-molecule-thick film of 72 cm². (a) Compute the ratio. (b) What membrane thickness does each of 1.0, 2.0 and 3.0 predict, and which is selected? (c) Name the extra chemical fact that makes the winner inevitable.',
              figures: [{ caption: 'The doubling, drawn as bars: the 36 cm² cell surface against the 72 cm² monolayer — the ratio 2.0 that forces two leaflets.', svg: cell3AS1({ aria: 'A bar diagram with a short bar labelled cell surface thirty six square centimetres and a bar twice as long labelled monolayer seventy two square centimetres, an arrow beneath reading seventy two divided by thirty six equals two exactly, two leaflets, a bilayer, and a side note that one leaflet would cover thirty six and two stacked leaflets explain the seventy two.' }) }],
              solution: [
                'Sol. (a) is a division; (b) is a prediction table; (c) is chemistry closing the case.',
                'Now (a): $72 \\div 36 = 2.0$ — the film is exactly twice the surface it came from.',
                'So (b): spread lipid covers n times the cell surface when the membrane is n molecules thick — 1.0 predicts a monolayer, 2.0 a bilayer (two leaflets), 3.0 a trilayer; the measured 2.0 selects the bilayer.',
                'And (c): phospholipids are amphipathic — water drives the tails together and leaves the heads out, so the two-leaflet sandwich is the only shape both the measurement and the chemistry allow.',
                'Hence: ratio 2.0; thickness 2.0 → bilayer; amphipathy makes tails-in, heads-out the inevitable arrangement.',
              ],
              answer: '(a) 72 ÷ 36 = 2.0; (b) 1.0 → monolayer, 2.0 → bilayer, 3.0 → trilayer; the bilayer wins; (c) amphipathy — hydrophobic tails must hide together, heads face the water.',
            },
            {
              q: 'A membrane lipid’s lateral diffusion coefficient is 1e-8 cm²/s. (a) Convert it to m²/s, showing every factor. (b) Compute the displacement after 1 s by the rule x ≈ 2·√(Dt). (c) Say what cell-scale object that displacement matches.',
              figures: [{ caption: 'The D-conversion ruler: one factor of 10⁻⁴ carries the coefficient from cm² s⁻¹ to m² s⁻¹, then the wander rule turns 10⁻¹² m²/s into 2 µm per second.', svg: cell3AS2({ aria: 'A conversion ruler: a green box reading D equals ten to the minus eight square centimetres per second, an amber arrow labelled times ten to the minus four because one square centimetre is ten to the minus four square metres, a second green box reading D equals ten to the minus twelve square metres per second, and an orange band applying two root D t to get two micrometres in one second, the length of a bacterium.' }) }],
              solution: [
                'Sol. The bridge is a square — say so before any arithmetic.',
                'Now (a): $1\\ \\text{cm} = 10^{-2}\\ \\text{m}$, so $1\\ \\text{cm}^2 = (10^{-2})^2 = 10^{-4}\\ \\text{m}^2$; therefore $D = 10^{-8} \\times 10^{-4} = 10^{-12}\\ \\text{m}^2\\text{/s}$.',
                'So (b): $x \\approx 2\\sqrt{Dt} = 2\\sqrt{10^{-12} \\times 1} = 2 \\times 10^{-6}\\ \\text{m} = 2\\ \\text{µm}$ — one second of drifting carries the lipid two micrometres.',
                'And (c): 2 µm is the length of the census bacterium of chapter 2 — the wander’s one-second scale is an entire prokaryote.',
                'Hence: D = 1e-12 m²/s; the wander is ≈ 2 µm in 1 s; a bacterium’s length is crossed in about a second.',
              ],
              answer: '(a) D = 1e-8 cm²/s = 1e-12 m²/s (1 cm² = 10⁻⁴ m²); (b) x ≈ 2·√(1e-12 × 1) = 2 µm; (c) a 2-µm bacterium.',
            },
            {
              q: 'The unit membrane reads ≈ 7.5 nm thick, with the lipid core ≈ 5 nm. (a) Compute the width contributed at the faces above the core. (b) State the 7–10 nm band’s role and the classic read inside it. (c) What does the trilamellar EM appearance physically consist of?',
              solution: [
                'Sol. A subtraction, a band, and the staining story.',
                'Now (a): $7.5 - 5 = 2.5\\ \\text{nm}$ of face above the core in the classic read — protein and stain; at the top of the band, $10 - 5 = 5\\ \\text{nm}$ split as about 2.5 nm of face per side.',
                'So (b): the 7–10 nm band is the honest range preparation methods scatter across; 7.5 nm is Robertson’s classic unit-membrane read sitting inside it.',
                'And (c): the trilamellar profile is two dark lines (the heavy, stain-avid headgroups and attached protein) sandwiching a light interior (the stain-poor hydrocarbon core of the tails).',
                'Hence: ≈ 2.5 nm of face; the 7–10 nm band with ≈ 7.5 nm the classic read; dark heads + light core + dark heads.',
              ],
              answer: '(a) 7.5 − 5 = 2.5 nm of protein-plus-stain face; (b) 7–10 nm is the band, ≈ 7.5 nm the classic read; (c) the trilamellar profile = dark headgroup lines, light lipid core, dark headgroup lines.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: '(a) Compute the length one α-helix residue buys, given that 22 residues span ≈ 3 nm. (b) Compute the spans of 20-residue and 25-residue helices. (c) State the additional chemical condition a transmembrane helix must satisfy.',
              solution: [
                'Sol. One division, two multiplications, one condition.',
                'Now (a): $3\\ \\text{nm} \\div 22 \\approx 0.136\\ \\text{nm}$ per residue — the helix ruler.',
                'So (b): 20 residues give $20 \\times 0.136 \\approx 2.7\\ \\text{nm}$; 25 give $25 \\times 0.136 \\approx 3.4\\ \\text{nm}$ — the 20–25 window brackets the 3 nm crossing.',
                'And (c): the 20–25 residues must be HYDROPHOBIC — their side chains face the bilayer’s oily core, and any water-loving stretch would drag the helix back into the water.',
                'Hence: 0.136 nm per residue; 2.7–3.4 nm for 20–25 residues; all of them hydrophobic — the ticket that pays for the crossing.',
              ],
              answer: '(a) 3 ÷ 22 ≈ 0.136 nm per residue; (b) 20 → ≈ 2.7 nm, 25 → ≈ 3.4 nm; (c) the residues must be hydrophobic (amphipathic helices cross with hydrophobic faces out).',
            },
            {
              q: 'Using the permeability ladder (O2 10⁻², water 10⁻³, glucose 10⁻⁷, chloride 10⁻¹⁰, all in cm/s): (a) rank the four; (b) compute the water-vs-chloride spread; (c) compute the O2-vs-chloride spread; (d) say in one sentence why this ladder motivates the rest of the chapter.',
              solution: [
                'Sol. Rank, then two ratios of powers of ten, then the logic.',
                'Now (a): $10^{-2} > 10^{-3} > 10^{-7} > 10^{-10}$ — O2, then water, then glucose, then chloride; smaller and less polar crosses faster.',
                'So (b): $\\frac{10^{-3}}{10^{-10}} = 10^{7}$ — the core slows a charged ion seven orders of magnitude relative to water.',
                'And (c): $\\frac{10^{-2}}{10^{-10}} = 10^{8}$ — the ladder’s full span, oxygen to chloride.',
                'Then (d): glucose crosses at 10⁻⁷ and chloride at 10⁻¹⁰ — effectively never — so cells must build transporters, channels and pumps to eat and to hold their ions; that machinery is lessons 3.2–3.4.',
                'Hence: O2 > H2O > glucose > Cl⁻; water vs chloride 10⁷-fold; O2 vs chloride 10⁸-fold; the barrier is why transport proteins exist.',
              ],
              answer: '(a) O2 > H2O > glucose > Cl⁻; (b) 10⁷-fold; (c) 10⁸-fold; (d) the core bars food and ions, so the cell must build the transport machinery of the rest of the chapter.',
            },
            {
              q: 'Reconstruct Frye and Edidin’s 1970 experiment: protocol, the two temperature results with their times, the 22-degree span, and the conclusion — saying why the result does not require metabolic energy.',
              solution: [
                'Sol. Protocol, numbers, span, conclusion, energy check.',
                'The protocol: fuse a human and a mouse cell (Sendai virus), label each species’ surface proteins with different fluorescent antibodies, and watch the two colours on the hybrid.',
                'Now the numbers: at 37 °C the colours intermix in about 40 minutes; below about 15 °C the mixing arrests — the colours stay parked.',
                'So the span: $37 - 15 = 22$ degrees between free mixing and arrest — temperature governs the mixing.',
                'And the conclusion: the proteins WANDER through the membrane’s plane, so the membrane is a FLUID, and its fluidity is a function of temperature (the lipid sea thickens when cooled).',
                'The energy check: cooling arrests diffusion because it stiffens the lipid — not because ATP runs out; the drift is thermal motion down no gradient, needing no motor.',
                'Hence: 40 min at 37 °C, arrested below ~15 °C, a 22-degree span — fluidity demonstrated, no ATP required.',
              ],
              answer: 'Fused human–mouse cell; ~40 min of mixing at 37 °C, arrest below ~15 °C (span 22 °C); conclusion — the membrane is fluid; cooling arrests by stiffening the lipid, not by starving ATP.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: '(a) A lipid wanders ≈ 2 µm in 1 s at D = 1e-12 m²/s. Compute the wander after 4 s and after 100 s, using x ≈ 2·√(Dt). (b) What does the square-root law imply about diffusion across a whole 20-µm cell?',
              solution: [
                'Sol. Two multiplications of the square root, then the verdict the square root forces.',
                'Now (a) at t = 4 s: $x = 2\\sqrt{10^{-12} \\times 4} = 2 \\times 2 \\times 10^{-6} = 4\\ \\text{µm}$ — four times the time, only twice the distance.',
                'And at t = 100 s: $x = 2\\sqrt{10^{-12} \\times 100} = 2 \\times 10 \\times 10^{-6} = 20\\ \\text{µm}$ — a hundredfold of time buys tenfold of distance.',
                'So (b): to cross a 20-µm cell takes about 100 s of aimless drift — the square-root law makes diffusion superb over micrometres and sluggish over tens of them.',
                'Hence: 4 µm at 4 s, 20 µm at 100 s; distance grows as √t — diffusion is a short-range messenger, which is why cells stay small and membranes stay local.',
              ],
              answer: '(a) x(4 s) = 4 µm; x(100 s) = 20 µm; (b) the √t law makes diffusion excellent across micrometres and slow across tens of them — a 20-µm crossing needs ~100 s.',
            },
            {
              q: 'A typical plasma membrane is ≈ 50% protein by mass. (a) In a 10 mg sample of such membrane, how much protein is present? (b) Give one membrane that runs MORE protein-rich and one that runs less, with the reason. (c) Which protein family would a salt wash remove, and which does it leave?',
              solution: [
                'Sol. A share, a contrast, and the salt test.',
                'Now (a): $0.50 \\times 10\\ \\text{mg} = 5\\ \\text{mg}$ of protein — half the sample’s mass is machinery.',
                'So (b): more protein-rich — the inner mitochondrial membrane (a chemistry factory studded with respiratory enzymes); less — the myelin sheath (an insulator, mostly lipid, protein far below half).',
                'And (c): a salt wash strips PERIPHERAL proteins — water-soluble, docked by charge — and leaves INTEGRAL proteins, which bury hydrophobic stretches in the core and surrender only to detergents.',
                'Hence: 5 mg of protein; mitochondrion-rich vs myelin-poor; salt removes peripheral, detergent is needed for integral.',
              ],
              answer: '(a) 5 mg; (b) inner mitochondrial membrane (more protein), myelin (less); (c) salt strips peripheral proteins; integral proteins need detergent.',
            },
            {
              q: 'Describe the FRAP experiment as a procedure and read its curve: what the bleach dip means, what the recovery slope prices, and what the plateau shortfall reports. Then say what a FRAP run on a cholesterol-depleted, cold membrane would look like.',
              figures: [{ caption: 'The FRAP curve, annotated: the pre-bleach level, the laser’s cliff, the recovery whose slope prices D, and the immobile fraction’s shortfall below 100%.', svg: cell3AS3({ aria: 'A small fluorescence recovery graph: a dashed pre-bleach line at one hundred percent, an orange trace that falls at a red dot labelled the bleach, then recovers along a curve labelled the slope prices D, to a plateau slightly below the start labelled an immobile residue, with a caption that fast recovery means a fluid sea and no recovery means the glass of the old models.' }) }],
              solution: [
                'Sol. Procedure first, then the three features of the curve, then the prediction.',
                'The procedure: tag membrane components with a fluorophore, bleach a tiny spot with a laser pulse (fluorescence destroyed permanently), then record the spot’s brightness over time.',
                'Now the dip: the bleach cliff marks t = 0 — the spot’s molecules are dark, its light near zero.',
                'So the slope: unbleached molecules wander in and the spot refills — the recovery’s steepness prices the diffusion coefficient D (fast refill, large D, fluid sea).',
                'And the shortfall: the plateau below the pre-bleach level is the immobile fraction — components moored (cytoskeleton-bound) that never drift back.',
                'The prediction: cholesterol-depleted and cold, the sea thickens toward its crystal — recovery would be slow and shallow (small D), with the curve hugging its floor far longer.',
                'Hence: FRAP = bleach, watch, convert slope to D; plateau shortfall = immobile fraction; a cold, cholesterol-free membrane recovers feebly.',
              ],
              answer: 'FRAP: fluorophore tag → laser bleach of a spot → recovery trace; slope prices D; shortfall below 100% is the immobile fraction; cold without cholesterol, recovery is slow and shallow (small D).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Freeze fracture: (a) name the plane along which the frozen membrane splits and say why that plane is the weak one; (b) state what the electron microscope saw on the split faces and which model claim it proved; (c) contrast what a surface-glaze (old sandwich) model would have predicted instead.',
              solution: [
                'Sol. The weak plane, the particles, the counterfactual.',
                'Now (a): the fracture runs down the bilayer’s hydrophobic MIDLINE — the tail–tail interface — because nothing bonds tail to tail there: no hydrogen bonds, no charges, just two oily surfaces touching; it is the stack’s weakest seam.',
                'So (b): the exposed leaflet interiors are studded with particles — protruding integral proteins seen IN the membrane’s plane, distributed non-uniformly: the mosaic, caught in the act.',
                'And (c): a surface-glaze model (protein coats ON both faces) predicts smooth split interiors — the protein would stay with the heads, never appear inside the split; the particles falsify it.',
                'Hence: the fracture plane is the bilayer midline; the particles prove proteins sit in the plane (mosaic); a glaze model would have shown clean ice.',
              ],
              answer: '(a) the hydrophobic midline — the unbonded tail–tail seam; (b) particle-studded faces = integral proteins in the plane — the mosaic; (c) a glaze model predicts smooth, particle-free interiors.',
            },
            {
              q: 'A membrane lipid with D = 1e-8 cm²/s must be followed across a 10-µm patch. (a) Compute the crossing time with t ≈ x²/(4D), in cm units. (b) Verify the answer in SI units. (c) State the practical lesson cells draw from this arithmetic.',
              solution: [
                'Sol. One formula, two unit systems, one biological consequence.',
                'Now (a): $x = 10\\ \\text{µm} = 10^{-3}\\ \\text{cm}$; so $t \\approx \\frac{x^2}{4D} = \\frac{(10^{-3})^2}{4 \\times 10^{-8}} = \\frac{10^{-6}}{4 \\times 10^{-8}} = 25\\ \\text{s}$.',
                'So (b): in SI, $x = 10^{-5}\\ \\text{m}$ and $D = 10^{-12}\\ \\text{m}^2\\text{/s}$: $t = \\frac{(10^{-5})^2}{4 \\times 10^{-12}} = \\frac{10^{-10}}{4 \\times 10^{-12}} = 25\\ \\text{s}$ — the same answer, as it must be.',
                'And (c): 25 seconds to drift one cell-length — fluid enough for a membrane to remake itself, too slow to move signals across a whole cell quickly; cells keep distances short precisely because diffusion obeys a square-root law.',
                'Hence: t ≈ 25 s by both unit systems; diffusion is trustworthy within a cell and treacherous across it — the design constraint every cell lives under.',
              ],
              answer: '(a) t = (1e-3)²/(4 × 1e-8) = 25 s; (b) same in SI: (1e-5)²/(4 × 1e-12) = 25 s; (c) diffusion serves micrometre spans, not whole-cell rushes — cells are built small on purpose.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Gorter and Grendel’s 1925 areas were not exact: later work showed they underestimated the cell surface and lost some lipid in extraction, landing near ratio 1.8–2.0 rather than a perfect 2.0. Write a critical appraisal: why did the doubling conclusion survive the errors, and what does this case teach about load-bearing measurements?',
              solution: [
                'Sol. Separate the load-bearing number from the decimals; audit each error; draw the method lesson.',
                'The errors, named: the red cell’s biconcave shape was modelled crudely (the true surface is larger than assumed), and some lipid was lost to the solvents — both errors push the ratio OFF 2.0 in opposite directions.',
                'Now the survival logic: the three candidate structures predict 1.0, 2.0 and 3.0 — spread far apart; a measured ratio anywhere in the 1.8–2.0 band excludes 1.0 and 3.0 by a wide margin, so the verdict (two leaflets) is robust to errors far larger than the ones present.',
                'So the case teaches: identify which number a conclusion actually hangs on — here the INTEGER 2, not the decimals — and drive uncertainty against that number; the conclusion holds if the measurement’s error bars cannot reach the rival prediction.',
                'The chemistry lock: independently, amphipathy makes a one-leaflet or three-leaflet arrangement unstable in water — tails would be exposed on both counts; physics and chemistry agreed without conspiring.',
                'Hence: the doubling survived because its rivals sat threefold away, and the amphipath lock closed the door — a model lesson in which measurements are load-bearing and which are decoration.',
              ],
              answer: 'The rivals predicted 1.0 and 3.0; any ratio near 1.8–2.0 excludes both, so the bilayer verdict survives the surface and extraction errors — measure against the load-bearing number, and let independent chemistry (amphipathy) confirm what the arithmetic allows.',
            },
            {
              q: 'Design the fluid-mosaic census for an alien plasma membrane whose lipid diffusion coefficient is four times ours (D = 4e-12 m²/s). (a) Compute its lipid’s one-second wander. (b) Compute its Frye–Edidin-style mixing scale for a 10-µm hybrid cell. (c) State, with reasons, what cholesterol density you would predict it carries and what the permeability ladder would still forbid.',
              solution: [
                'Sol. Scale each pinned number against the new D, then reason the chemistry separately — D changes speed, never the barrier.',
                'Now (a): $x = 2\\sqrt{Dt} = 2\\sqrt{4 \\times 10^{-12} \\times 1} = 2 \\times 2 \\times 10^{-6} = 4\\ \\text{µm}$ in 1 s — twice our wander, because the square root halves the factor of four.',
                'So (b): a 10-µm crossing takes $t = \\frac{x^2}{4D} = \\frac{(10^{-5})^2}{4 \\times 4 \\times 10^{-12}} = \\frac{10^{-10}}{1.6 \\times 10^{-11}} \\approx 6.25\\ \\text{s}$ — mixing at that scale runs about four times faster than our 25 s.',
                'And (c): a faster sea still gels when cold and runs when warm — the temperature problem cholesterol solves is unchanged — so a sterol-like moderator (≈ 1:1 molar budget) remains the sensible prediction; but the LADDER is untouched, because permeability through the hydrocarbon core is set by chemistry (size, polarity, charge), not by lateral D: glucose and ions still cannot cross — the transport machinery is still required.',
                'Hence: wander 4 µm/s; the 10-µm hybrid mixes in ≈ 6.25 s; keep the sterol buffer, keep the ladder — D sets the pace of the sea, not what may swim through it.',
              ],
              answer: '(a) 4 µm in 1 s; (b) ≈ 6.25 s for a 10-µm mixing span; (c) a ~1:1 sterol buffer still pays its way, but the permeability ladder stands — glucose and Cl⁻ still barred, transporters still mandatory.',
            },
          ],
        },
      ],
    },
  ],
}
