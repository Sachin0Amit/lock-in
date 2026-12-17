import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 3 "Membranes and Transport" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 30, 2026-12-18 — the ALL-SUBJECTS
 * rotation slot 2: biology; the whole chapter as a four-seat swarm, one
 * lesson per seat, on the ch.1/ch.2 shape — and THE FIRST-TRY SWARM:
 * all four seats landed whole on first reports after nine consecutive
 * fires of empty deaths).
 *
 * The four seats: 3.1 'The Fluid Mosaic's Sea' (cell301 — 95/95;
 * 9,026 words, 4 + 3 figures; the evidence chain Gorter-Grendel 1925
 * monolayer = 2x cell surface -> the bilayer, the ~7.5 nm unit membrane
 * inside the 7-10 nm band, Frye-Edidin 1970 human-mouse fusion mixed
 * ~40 min at 37 C and arrested below ~15 C, Singer & Nicolson 1972
 * Science 175:720-731, the amphipath self-assembly, integral vs
 * peripheral proteins with the 3 nm / 22-residue helix, the fluidity
 * census D ~ 1e-8 cm2/s = ~2 um/s lateral wander with FRAP, cholesterol
 * the ~1:1 moderator, and the permeability ladder O2 1e-2 > H2O 1e-3 >
 * glucose 1e-7 > Cl- 1e-10 cm/s); 3.2 'The Tonicity Arithmetic'
 * (cell302 — 120/120; 8,569 words, 4 + 3 figures; Fick J = D*A*dC/dx
 * with the 1.33e-14 mol/s worked census (the engine caught the spec's
 * dC gloss: 1e-4 mol/cm3 is 100 mM, honoured in prose), the x^2/(2D)
 * time law 0.5 s for 10 um vs 5.79 days for 1 cm, the tonicity matrix
 * plant turgid/flaccid/plasmolyzed x animal swell/normal/crenate, the
 * 0.9% NaCl = 154 mM = 308 mOsm/L standard, van't Hoff 0.3 M at 300 K
 * = 7.39 atm, the NCERT water potential Psi_s = -iCRT = -2.49 bar with
 * Psi_p +2.0 -> -0.49 bar, channels (AQP1 3e9 H2O/s) vs carriers
 * (1e2-1e4/s, saturable)); 3.3 'The Pumps and the Gradient' (cell303 —
 * 87/87; 7,826 words, 4 + 4 solution figures; the ion census Na 12/145
 * and K 140/4 mM, the 3 Na+ out / 2 K+ in per ATP pump with the
 * electrogenic audit 3-2=1 (Skou 1957, Nobel 1997), the Nernst ladder
 * E_K = 61.5 log10(4/140) = -95 mV, E_Na = +66.5 mV, the resting -70
 * between them, the honest 20-50% ATP-share band, SGLT1 2:1, SERCA 2
 * Ca/ATP, the lysosome's pH 4.5-5.0, the ouabain record, and the
 * physiology cross-reference); 3.4 'Endocytosis and Exocytosis'
 * (cell304 — 112/112; 7,742 words, 4 + 4 figures; the three
 * endocytoses, the LDL cycle — the ~22 nm particle, the 6-chain
 * clathrin triskelion, the 50-100 nm cage, the receptor's recycling,
 * Brown & Goldstein 1985, the ~6x FH audit — exocytosis regulated vs
 * constitutive, the ~50 nm synaptic vesicle's 5,000-10,000 molecules,
 * and the membrane-area balance 3.14e4 nm^2 per vesicle with the
 * 2.0e4/4.0e4 counters).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch03-wip/pin_check_cell301.py
 * (80/80 GREEN, pre-prose and re-run post-fix) pins every number the
 * chapter prints; the four quiz keys [0,1,3,1,4] / [0,2,1,1,4] /
 * [0,1,4,3,0] / [0,1,2,4,1] are pairwise distinct, distinct from ch.1's
 * and ch.2's four (12 whole-book keys), and library-fresh against the
 * banked 960-key census (statistics ch.4's reserved [4,3,1,2,0]
 * untouched). Engine law held: all four engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (cell3A..cell3D);
 * the shipped lesson objects are byte-pass-through from the parts.
 *
 * THE CHAPTER NOTE: the planned pool carried exactly these FOUR lines
 * and all four seats landed whole — no expansion, no fold; the planned
 * object is replaced at the swap exactly as planned.
 */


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


/**
 * part-cell303.ts — the part file for CELL-BIOLOGY lesson 3.3
 * "The Pumps and the Gradient" (EXAM-GAP LANE RUN 30, task 1-c).
 *
 * The lesson: the movement the cell PAYS for. 3.2 priced the free
 * movement (the permeability ladder, Fick, osmosis); this lesson prices
 * the transport the cell buys with ATP — and the gradient the payment
 * buys. The cell's salt paradox: the cytoplasm is a K⁺ lake (140 mM)
 * floating in a Na⁺ ocean (145 mM outside, only 12 mM inside — the
 * 12.08-fold gradient; K⁺ runs 140/4 = the 35-fold gradient; the
 * outside monovalent pair is 149 mM). The sodium-potassium pump walks
 * its E1→E2 cycle — 3 Na⁺ OUT / 2 K⁺ IN per ATP, the electrogenic
 * audit 3 − 2 = 1 net positive charge out per cycle (Skou 1957, the
 * 1997 Nobel) — and the Nernst ladder prices the gradient it builds:
 * the 61.5 mV factor (RT/F ln10 at 37 °C), E_K = 61.5 log10(4/140) ≈
 * −95 mV, E_Na = 61.5 log10(145/12) ≈ +66.5 mV, the resting −70 mV
 * between them; the pump's honest 20–50% ATP share. Then the gradient
 * as currency: secondary transport (SGLT1 2 Na⁺ : 1 glucose; the
 * Na⁺/Ca²⁺ exchanger), the taxonomy tree (passive vs active — primary
 * pumps and the lysosome's proton pump at pH 4.5–5.0, secondary
 * symport/antiport), the cardiac-glycoside clinical record (ouabain
 * binds the extracellular K⁺ site), and the honesty that the nerve
 * impulse belongs to the physiology register.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch03-wip/
 * pin_check_cell301.py section (D) (80/80 GREEN) and re-audited by
 * v-cell303.ts. Palette + helper discipline: the vivid warm table
 * copied verbatim from the ch.2 exemplar renamed c33, helpers prefixed
 * cell3C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c33 = {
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
const f33 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell3C SVG helpers (plain text only — no dollar signs in content:   */
/* ranges use                                                          */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r3C = (v: number): number => Math.round(v * 10) / 10

const cell3CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c33.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3C(x)}" y="${r3C(y)}" font-family="${f33}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

/* the amendment-16 no-halo variant: white text on a saturated fill rides
   BOLD and UNHALOED (a white halo under white fill smudges the counters) */
const cell3CTxtNoHalo = (
  x: number, y: number, s: string,
  size = 12.5, color = c33.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3C(x)}" y="${r3C(y)}" font-family="${f33}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c33.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(x2)}" y2="${r3C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3CDot = (x: number, y: number, color = c33.ink, r = 3.4): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${color}"/>`

const cell3CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3CBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3CRect = (x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" rx="${r3C(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3CPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<path d="M ${r3C(p1[0]!)} ${r3C(p1[1]!)} L ${r3C(x)} ${r3C(y)} L ${r3C(p2[0]!)} ${r3C(p2[1]!)}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`
}

/* ------------------------------------------------------------------ */
/* figure builders — plain text labels only (the BOOK_FORMAT law)      */
/* ------------------------------------------------------------------ */

/* F1 — the ion census: horizontal bars from the membrane line */
const fig33C1 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(320, 26, 'The ion census — a K⁺ lake inside, a Na⁺ ocean outside', 15, c33.ink, 'middle', '700'))
  // the membrane band (vertical) at x = 340
  parts.push(cell3CBlock(334, 55, 12, 200, c33.panel, c33.amber, 1.6))
  parts.push(cell3CTxt(340, 272, 'the membrane', 10.5, c33.amber, 'middle', '600'))
  // Na row: outside bar left, inside bar right (1 mM = 1.9 px)
  parts.push(cell3CTxt(200, 66, 'Na⁺', 15, c33.ink, 'middle', '700'))
  parts.push(`<rect x="${r3C(64.5)}" y="${r3C(75)}" width="${r3C(275.5)}" height="${r3C(36)}" fill="${c33.orange}" stroke="${c33.amber}" stroke-width="1.6"/>`)
  parts.push(cell3CTxtNoHalo(200, 98, '145 mM', 12.5, c33.white, 'middle', '700'))
  parts.push(`<rect x="340" y="${r3C(75)}" width="${r3C(22.8)}" height="${r3C(36)}" fill="${c33.green}" stroke="${c33.amber}" stroke-width="1.6"/>`)
  parts.push(cell3CTxt(372, 98, '12 mM', 12, c33.ink, 'start', '700'))
  parts.push(cell3CTxt(200, 132, 'out / in = 145 / 12 ≈ 12.08 — the ocean outside', 11.5, c33.orange, 'middle', '700'))
  // K row
  parts.push(cell3CTxt(473, 164, 'K⁺', 15, c33.ink, 'middle', '700'))
  parts.push(`<rect x="${r3C(332.4)}" y="${r3C(175)}" width="${r3C(7.6)}" height="${r3C(36)}" fill="${c33.orange}" stroke="${c33.amber}" stroke-width="1.2"/>`)
  parts.push(cell3CTxt(324, 198, '4 mM', 12, c33.ink, 'end', '700'))
  parts.push(`<rect x="340" y="${r3C(175)}" width="${r3C(266)}" height="${r3C(36)}" fill="${c33.green}" stroke="${c33.amber}" stroke-width="1.6"/>`)
  parts.push(cell3CTxtNoHalo(473, 198, '140 mM', 12.5, c33.white, 'middle', '700'))
  parts.push(cell3CTxt(473, 232, 'in / out = 140 / 4 = 35 — the lake inside', 11.5, c33.green, 'middle', '700'))
  // the honesty strip
  parts.push(cell3CBlock(70, 290, 500, 34, c33.paper, c33.sep, 1.4))
  parts.push(cell3CTxt(320, 304, 'The outside pair: Na⁺ 145 + K⁺ 4 = 149 mM — nearly equal,', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(320, 318, 'the osmotic balance lesson 3.2 priced. The imbalance is INSIDE each ion.', 11.5, c33.ink, 'middle', '600'))
  return `<svg viewBox="0 0 640 332" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ion census: sodium 12 inside against 145 outside, potassium 140 inside against 4 outside">${parts.join('')}</svg>`
}

/* F2 — the pump cycle E1 -> E2 */
const fig33C2 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(350, 24, 'The sodium–potassium pump — one cycle, one ATP', 15, c33.ink, 'middle', '700'))
  // the membrane band
  parts.push(cell3CBlock(40, 140, 620, 28, c33.panel, c33.amber, 1.4))
  parts.push(cell3CTxt(56, 62, 'OUTSIDE', 12, c33.tealInk, 'start', '700'))
  /* moved off the audit badge (the round-1 finding): the free cytoplasm
     margin left of the E1 box carries the side label */
  parts.push(cell3CTxt(20, 200, 'CYTOPLASM', 12, c33.tealInk, 'start', '700'))
  // E1 (faces the cytoplasm) and E2 (faces the outside)
  parts.push(cell3CRect(110, 112, 140, 86, 14, c33.paper, c33.green, 2.6))
  parts.push(cell3CTxt(180, 156, 'E1', 16, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(180, 176, 'faces in', 10, c33.teal, 'middle', '400'))
  parts.push(cell3CRect(450, 112, 140, 86, 14, c33.paper, c33.green, 2.6))
  parts.push(cell3CTxt(520, 156, 'E2', 16, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(520, 176, 'faces out', 10, c33.teal, 'middle', '400'))
  // 3 Na+ board from the cytoplasm into E1
  for (const x of [140, 180, 220]) {
    parts.push(cell3CDot(x, 262, c33.orange, 5.5))
    parts.push(cell3CLine(x, 254, x, 206, c33.orange, 2.2))
    parts.push(cell3CHead(x, 204, -90, c33.orange, 8))
  }
  parts.push(cell3CTxt(180, 292, '3 Na⁺ board inside', 11.5, c33.orange, 'middle', '700'))
  // ATP payment
  parts.push(cell3CLine(300, 268, 236, 204, c33.amber, 2.2))
  parts.push(cell3CHead(234, 202, -132, c33.amber, 8))
  parts.push(cell3CTxt(360, 292, 'ATP hydrolysed — the pump is phosphorylated', 11.5, c33.amber, 'middle', '700'))
  // the shape change arc E1 -> E2 (top)
  parts.push(cell3CPath('M 256 128 C 320 94, 386 94, 444 128', c33.green, 3))
  parts.push(cell3CHead(444, 128, 20, c33.green, 9))
  parts.push(cell3CTxt(350, 88, 'the shape change: E1 → E2', 12, c33.green, 'middle', '700'))
  // the return arc E2 -> E1 (bottom)
  parts.push(cell3CPath('M 444 186 C 386 226, 320 226, 256 186', c33.teal, 3, '6 4'))
  parts.push(cell3CHead(256, 186, 200, c33.teal, 9))
  parts.push(cell3CTxt(350, 240, 'after 2 K⁺ release inside: E2 → E1', 12, c33.teal, 'middle', '700'))
  // 3 Na+ released out of E2
  for (const x of [470, 500, 530]) {
    parts.push(cell3CDot(x, 70, c33.orange, 5.5))
    parts.push(cell3CLine(x, 108, x, 80, c33.orange, 2.2))
    parts.push(cell3CHead(x, 78, -90, c33.orange, 8))
  }
  parts.push(cell3CTxt(500, 52, '3 Na⁺ released OUT', 11.5, c33.orange, 'middle', '700'))
  // 2 K+ board from the outside into E2
  for (const [x, tx] of [[618, 574], [644, 588]] as Array<[number, number]>) {
    parts.push(cell3CRing(x, 70, 6, c33.paper, c33.green, 2.4))
    parts.push(cell3CLine(x, 80, tx, 108, c33.green, 2.2))
    parts.push(cell3CHead(tx, 110, 65, c33.green, 8))
  }
  parts.push(cell3CTxt(631, 52, '2 K⁺ board outside', 11.5, c33.green, 'middle', '700'))
  // the audit badge
  parts.push(cell3CBlock(70, 310, 560, 30, c33.paper, c33.sep, 1.4))
  parts.push(cell3CTxt(350, 330, 'per ATP: 3 Na⁺ OUT · 2 K⁺ IN · one net + charge leaves — the electrogenic audit', 12, c33.ink, 'middle', '700'))
  return `<svg viewBox="0 0 700 348" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pump cycle: three sodium ions board inside, ATP is hydrolysed, the shape changes from E1 to E2, three sodium ions are released outside, two potassium ions board, and the pump returns">${parts.join('')}</svg>`
}

/* F3 — the Nernst ladder on one mV axis */
const fig33C3 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(320, 24, 'The Nernst ladder — the two gradients on one mV axis', 15, c33.ink, 'middle', '700'))
  // the vertical axis: 0 mV at y = 190, 1.6 px per mV
  parts.push(cell3CLine(160, 46, 160, 348, c33.ink, 2.2))
  parts.push(cell3CHead(160, 42, -90, c33.ink, 9))
  const rung = (mv: number, y: number, col: string, label: string, tick: string) => {
    parts.push(cell3CLine(160, y, 560, y, col, 1.6, '5 4'))
    parts.push(cell3CTxt(150, y + 4, tick, 11, c33.amber, 'end', '700'))
    parts.push(cell3CTxt(172, y - 8, label, 12.5, col, 'start', '700'))
  }
  rung(66.5, 84, c33.tealInk, 'E_Na = +66.5 mV — Na⁺: 145 out / 12 in', '+66.5')
  parts.push(cell3CLine(154, 190, 166, 190, c33.amber, 2.2))
  parts.push(cell3CTxt(150, 194, '0', 11, c33.amber, 'end', '700'))
  rung(-70, 302, c33.orange, 'the resting potential ≈ −70 mV — between them', '−70')
  rung(-95, 342, c33.green, 'E_K = −95 mV — K⁺: 4 out / 140 in', '−95')
  // the annotation box
  parts.push(cell3CBlock(360, 116, 240, 96, c33.paper, c33.sep, 1.4))
  parts.push(cell3CTxt(480, 140, 'At the resting −70 the leaks run:', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(480, 160, 'K⁺ leaks out (its pull sits at −95),', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(480, 180, 'Na⁺ leaks in (its pull at +66.5) —', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(480, 200, 'the pump undoes both, paying ATP.', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(160, 372, 'voltage inside relative to outside (mV)', 11, c33.teal, 'middle', '400'))
  return `<svg viewBox="0 0 640 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Nernst ladder: E of plus 66.5 millivolts for sodium, the resting minus 70, and E of minus 95 for potassium on one vertical axis">${parts.join('')}</svg>`
}

/* F4 — the transport taxonomy tree */
const fig33C4 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(350, 24, 'The transport taxonomy — who pays, and how', 15, c33.ink, 'middle', '700'))
  // root
  parts.push(cell3CRect(270, 40, 160, 34, 10, c33.paper, c33.green, 2.2))
  parts.push(cell3CTxt(350, 62, 'membrane transport', 13, c33.green, 'middle', '700'))
  // branches
  parts.push(cell3CLine(350, 74, 180, 108, c33.teal, 2))
  parts.push(cell3CLine(350, 74, 520, 108, c33.orange, 2))
  parts.push(cell3CRect(60, 108, 240, 34, 10, c33.paper, c33.teal, 2.2))
  parts.push(cell3CTxt(180, 130, 'PASSIVE — down the gradient, no ATP', 11.5, c33.tealInk, 'middle', '700'))
  parts.push(cell3CRect(400, 108, 240, 34, 10, c33.panel, c33.orange, 2.2))
  parts.push(cell3CTxt(520, 130, 'ACTIVE — the cell pays', 12, c33.orange, 'middle', '700'))
  // passive leaves
  parts.push(cell3CLine(180, 142, 175, 178, c33.teal, 1.6))
  parts.push(cell3CLine(180, 142, 175, 250, c33.teal, 1.6))
  parts.push(cell3CBlock(40, 178, 270, 56, c33.paper, c33.faint, 1.6))
  parts.push(cell3CTxt(175, 200, 'simple diffusion', 11.5, c33.ink, 'middle', '700'))
  parts.push(cell3CTxt(175, 218, 'O₂, CO₂ — straight through the lipid', 10.5, c33.teal, 'middle', '400'))
  parts.push(cell3CBlock(40, 250, 270, 56, c33.paper, c33.faint, 1.6))
  parts.push(cell3CTxt(175, 272, 'facilitated diffusion', 11.5, c33.ink, 'middle', '700'))
  parts.push(cell3CTxt(175, 290, 'channels and carriers — 3.2\u2019s ladder', 10.5, c33.teal, 'middle', '400'))
  // active primary box
  parts.push(cell3CLine(520, 142, 535, 174, c33.orange, 1.6))
  parts.push(cell3CLine(520, 142, 535, 284, c33.orange, 1.6))
  parts.push(cell3CBlock(390, 174, 290, 96, c33.paper, c33.green, 1.8))
  parts.push(cell3CTxt(535, 194, 'PRIMARY — the pumps split ATP', 11.5, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(535, 216, 'the Na⁺/K⁺ pump — 3 Na⁺ : 2 K⁺ : 1 ATP', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(535, 236, 'SERCA — 2 Ca²⁺ per ATP into the ER', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(535, 256, 'the lysosome\u2019s H⁺ pump — pH 4.5–5.0', 10.5, c33.ink, 'middle', '400'))
  // active secondary box
  parts.push(cell3CBlock(390, 284, 290, 84, c33.panel, c33.amber, 1.8))
  parts.push(cell3CTxt(535, 304, 'SECONDARY — riding the Na⁺ gradient', 11.5, c33.orange, 'middle', '700'))
  parts.push(cell3CTxt(535, 326, 'symport — SGLT1: 2 Na⁺ : 1 glucose', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(535, 346, 'antiport — the Na⁺/Ca²⁺ exchanger, 3 : 1', 10.5, c33.ink, 'middle', '400'))
  // the closing strip
  parts.push(cell3CTxt(350, 396, 'The Na⁺ gradient is the common currency — the pump built it, the secondary transporters spend it.', 11.5, c33.ink, 'middle', '700'))
  return `<svg viewBox="0 0 700 412" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The transport taxonomy tree: passive simple and facilitated diffusion, active primary pumps and secondary symport and antiport">${parts.join('')}</svg>`
}

/* S1 — the electrogenic audit ledger (solution figure) */
const sol33C1 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(190, 22, 'The electrogenic audit — 100 cycles', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CBlock(30, 36, 320, 34, c33.paper, c33.amber, 1.4))
  parts.push(cell3CTxt(190, 58, '3 Na⁺ out × 100 cycles = 300 out', 12, c33.ink, 'middle', '600'))
  parts.push(cell3CBlock(30, 76, 320, 34, c33.paper, c33.amber, 1.4))
  parts.push(cell3CTxt(190, 98, '2 K⁺ in × 100 cycles = 200 in', 12, c33.ink, 'middle', '600'))
  parts.push(cell3CBlock(30, 116, 320, 38, c33.panel, c33.orange, 1.6))
  parts.push(cell3CTxt(190, 140, 'net: 300 − 200 = 100 charges leave', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CTxt(190, 172, 'the pump is electrogenic — one net + out per cycle', 11.5, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(190, 188, 'a tiny direct current; the main gift is the gradient', 10.5, c33.teal, 'middle', '400'))
  return `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The audit ledger: 300 charges out minus 200 in leaves 100 net charges over 100 cycles">${parts.join('')}</svg>`
}

/* S2 — the Nernst computation ladder (solution figure) */
const sol33C2 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(210, 22, 'E_K end to end — the four-step ladder', 12.5, c33.ink, 'middle', '700'))
  const step = (y: number, txt: string, col: string, stroke: string, fill = c33.paper) => {
    parts.push(cell3CBlock(40, y, 250, 34, fill, stroke, 1.6))
    parts.push(cell3CTxt(165, y + 22, txt, 11.5, col, 'middle', '600'))
  }
  step(36, 'the ratio: out / in = 4 / 140 = 0.0286', c33.ink, c33.amber)
  step(80, 'the log: log₁₀(0.0286) = −1.544', c33.ink, c33.amber)
  step(124, 'the factor: −1.544 × 61.5 mV', c33.ink, c33.amber)
  step(168, 'the answer: E_K ≈ −95 mV', c33.green, c33.green, c33.panel)
  for (const y of [72, 116, 160]) {
    parts.push(cell3CLine(165, y + 2, 165, y + 6, c33.orange, 2))
    parts.push(cell3CHead(165, y + 8, 90, c33.orange, 7))
  }
  parts.push(cell3CTxt(340, 62, 'out / in < 1,', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CTxt(340, 80, 'so E is negative', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CTxt(340, 150, 'z = +1 — no', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CTxt(340, 168, 'division needed', 10.5, c33.amber, 'middle', '600'))
  return `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The four-step ladder from the ratio 4 over 140 to E of about minus 95 millivolts">${parts.join('')}</svg>`
}

/* S3 — the taxonomy answer map (solution figure) */
const sol33C3 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(190, 22, 'The answer map — who pays?', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CBlock(30, 40, 150, 104, c33.paper, c33.teal, 1.8))
  parts.push(cell3CTxt(105, 62, 'PASSIVE', 12, c33.tealInk, 'middle', '700'))
  parts.push(cell3CTxt(105, 84, 'simple diffusion', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(105, 102, 'facilitated diffusion', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(105, 124, 'no ATP — straight down', 10, c33.teal, 'middle', '400'))
  parts.push(cell3CTxt(105, 138, 'the gradient', 10, c33.teal, 'middle', '400'))
  parts.push(cell3CBlock(200, 40, 150, 104, c33.panel, c33.orange, 1.8))
  parts.push(cell3CTxt(275, 62, 'ACTIVE', 12, c33.orange, 'middle', '700'))
  parts.push(cell3CTxt(275, 84, 'primary — ATP direct:', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 100, 'Na⁺/K⁺ pump, SERCA,', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 114, 'the lysosome H⁺ pump', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 134, 'secondary — rides Na⁺:', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 148, 'symport · antiport', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(190, 174, 'every active road ends at ATP or at the Na⁺ gradient', 10.5, c33.ink, 'middle', '600'))
  return `<svg viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The answer map: passive without ATP against active primary and secondary">${parts.join('')}</svg>`
}

/* S4 — the mirror check (solution figure) */
const sol33C4 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(190, 22, 'The mirror check — both leaks run at rest', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CLine(40, 100, 340, 100, c33.teal, 2))
  parts.push(cell3CDot(49, 100, c33.green, 5))
  parts.push(cell3CTxt(49, 122, '−95', 11, c33.green, 'middle', '700'))
  parts.push(cell3CDot(93, 100, c33.orange, 5))
  parts.push(cell3CTxt(93, 122, '−70', 11, c33.orange, 'middle', '700'))
  parts.push(cell3CLine(217, 94, 217, 106, c33.amber, 1.6))
  parts.push(cell3CTxt(217, 122, '0', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CDot(334, 100, c33.tealInk, 5))
  parts.push(cell3CTxt(330, 122, '+66.5', 11, c33.tealInk, 'middle', '700'))
  parts.push(cell3CLine(60, 60, 160, 60, c33.orange, 2.2))
  parts.push(cell3CHead(160, 60, 0, c33.orange, 8))
  parts.push(cell3CTxt(190, 48, 'Na⁺ leaks IN — its pull sits at +66.5', 10.5, c33.orange, 'middle', '600'))
  parts.push(cell3CLine(160, 140, 60, 140, c33.green, 2.2))
  parts.push(cell3CHead(60, 140, 180, c33.green, 8))
  parts.push(cell3CTxt(190, 154, 'K⁺ leaks OUT — its pull sits at −95', 10.5, c33.green, 'middle', '600'))
  parts.push(cell3CTxt(190, 176, 'the pump undoes both leaks, paying ATP each cycle', 10.5, c33.ink, 'middle', '600'))
  return `<svg viewBox="0 0 380 188" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The mirror check on one voltage line: sodium leaks in toward plus 66.5, potassium leaks out toward minus 95, the resting minus 70 between">${parts.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */


/**
 * part-cell304.ts — the part file for CELL-BIOLOGY lesson 3.4
 * "Endocytosis and Exocytosis" (EXAM-GAP LANE RUN 30, seat cell304,
 * task 1-d).
 *
 * The lesson: what the cell does with LUMPS of matter — the bacterium,
 * the droplet, the cholesterol parcel — that no channel or carrier can
 * price. The three endocytoses (phagocytosis eating, pinocytosis
 * drinking, receptor-mediated endocytosis the parcel service), the LDL
 * receptor cycle as the spine (the 22 nm parcel, the clathrin-coated
 * pit, the six-chain triskelion, uncoating, the lysosome rendezvous,
 * receptor recycling; Brown & Goldstein's 1985 Nobel; the untreated-FH
 * audit 700/120 ~ 6x), exocytosis (regulated insulin on demand vs
 * constitutive renewal; the ~50 nm synaptic vesicle and its honest
 * 5,000–10,000 band), and the closing derivation — the membrane-area
 * balance: one vesicle carries 31,416 nm², the 10 μm cell carries
 * 1.257 × 10⁹ nm², ~40,000 vesicles DOUBLE the surface and ~20,000 ADD
 * one full surface, and the surface stays constant because retrieval
 * matches delivery.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch03-wip/
 * pin_check_cell301.py section (E) (80/80 GREEN) and re-audited by
 * v-cell304.ts. Palette + helper discipline: vivid warm table only,
 * prefixed helpers cell3D so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c34 = {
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
const f34 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell3D SVG helpers (plain text only — no $, no caret; NO ASCII      */
/* hyphen in <text> content: ranges use the en dash, minus U+2212)     */
/* ------------------------------------------------------------------ */
const r3D = (v: number): number => Math.round(v * 10) / 10

const cell3DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c34.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3D(x)}" y="${r3D(y)}" font-family="${f34}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c34.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(x2)}" y2="${r3D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3DRing = (cx: number, cy: number, r: number, fill: string, stroke: string, w = 1.8, dash = ''): string =>
  `<circle cx="${r3D(cx)}" cy="${r3D(cy)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r3D(cx)}" cy="${r3D(cy)}" rx="${r3D(rx)}" ry="${r3D(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, rx = 0): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" ${rx ? `rx="${rx}"` : ''}fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3DPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r3D(x)},${r3D(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell3DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c34.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell3DLine(x1, y1, x2, y2, color, w, dash) + cell3DHead(x2, y2, a, color, 8.5)
}

const cell3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the three endocytoses side by side, one scale across panels    */
/* ------------------------------------------------------------------ */
const cell3DFig1 = (o: { aria: string }): string => {
  const W = 980, H = 440
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the three endocytoses, side by side', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'one scale across the panels: the phagosome dwarfs the pinosome; the cage rides the 50\u2013100 nm band', 11.5, c34.tealInk, 'middle', '700'))
  /* panel dividers */
  parts.push(cell3DLine(330, 70, 330, 360, c34.sep, 1.4))
  parts.push(cell3DLine(650, 70, 650, 360, c34.sep, 1.4))
  /* panel 1 — phagocytosis: the cell with pseudopodia wrapping a rod */
  parts.push(cell3DTxt(170, 84, 'phagocytosis: EATING', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DEllipse(170, 225, 95, 78, c34.panel2, c34.green, 2.6))
  parts.push(cell3DPath('M 108 175 Q 120 118 168 122', c34.green, 3))
  parts.push(cell3DPath('M 232 175 Q 220 118 172 122', c34.green, 3))
  parts.push(cell3DEllipse(170, 138, 24, 11, c34.white, c34.amber, 2.2))
  parts.push(cell3DRing(162, 136, 2.2, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(178, 140, 2.2, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(170, 232, 30, c34.panel, c34.orange, 2.4))
  parts.push(cell3DRing(162, 230, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(178, 236, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DTxt(170, 330, 'pseudopodia wrap the particle', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(170, 350, 'the vacuole meets a lysosome', 11.5, c34.tealInk, 'middle'))
  /* panel 2 — pinocytosis: cups and droplets */
  parts.push(cell3DTxt(490, 84, 'pinocytosis: DRINKING', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DEllipse(490, 225, 95, 78, c34.panel2, c34.green, 2.6))
  parts.push(cell3DPath('M 420 168 Q 438 188 456 168', c34.green, 3))
  parts.push(cell3DPath('M 472 164 Q 490 186 508 164', c34.green, 3))
  parts.push(cell3DPath('M 524 168 Q 542 188 560 168', c34.green, 3))
  parts.push(cell3DRing(440, 146, 5, c34.panel, c34.amber, 1.8))
  parts.push(cell3DRing(490, 140, 6, c34.panel, c34.amber, 1.8))
  parts.push(cell3DRing(540, 146, 5, c34.panel, c34.amber, 1.8))
  parts.push(cell3DRing(448, 218, 7, c34.white, c34.amber, 1.8))
  parts.push(cell3DRing(490, 224, 8, c34.white, c34.amber, 1.8))
  parts.push(cell3DRing(532, 218, 7, c34.white, c34.amber, 1.8))
  parts.push(cell3DTxt(490, 330, 'droplets of extracellular fluid', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(490, 350, 'the small unspecific sip', 11.5, c34.tealInk, 'middle'))
  /* panel 3 — receptor mediated: coated pit, LDL parcel, formed cage */
  parts.push(cell3DTxt(810, 84, 'receptor mediated: PARCELS', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DLine(680, 180, 950, 180, c34.green, 2.6))
  parts.push(cell3DPath('M 780 180 Q 810 205 840 180', c34.green, 2.6))
  parts.push(cell3DRing(790, 181, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(810, 187, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(830, 181, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(810, 162, 7, c34.orange, c34.orange, 1.6))
  for (const a of [210, 250, 290, 330]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(810 + Math.cos(rad) * 16, 196 + Math.sin(rad) * 12, 810 + Math.cos(rad) * 23, 196 + Math.sin(rad) * 17, c34.amber, 1.6))
  }
  parts.push(cell3DRing(810, 200, 15, c34.white, c34.amber, 2.4))
  parts.push(cell3DRing(895, 250, 13, c34.white, c34.amber, 2.4))
  for (const a of [140, 200, 260, 320]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(895 + Math.cos(rad) * 13, 250 + Math.sin(rad) * 13, 895 + Math.cos(rad) * 19, 250 + Math.sin(rad) * 19, c34.amber, 1.6))
  }
  parts.push(cell3DTxt(810, 330, 'receptors wait in coated pits', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(810, 350, 'the cage: 50\u2013100 nm across', 11.5, c34.tealInk, 'middle'))
  /* verdict band */
  parts.push(cell3DRect(40, 375, 900, 52, c34.panel, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(490, 396, 'the membrane itself is the moving part \u2014 the cell swallows, sips and signs for parcels in vesicles', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(490, 417, 'sizes drawn to one scale: a phagosome may exceed the cell\u2019s own diameter; the coated vesicle stays in its 50\u2013100 nm band', 11.5, c34.tealInk, 'middle'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the LDL receptor cycle drawn as a loop: surface pit, coated    */
/* bud, uncoating, the lysosome rendezvous, receptor return            */
/* ------------------------------------------------------------------ */
const cell3DFig2 = (o: { aria: string }): string => {
  const W = 980, H = 470
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the LDL receptor cycle: the parcel service, door to door', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'the receptor waits in a clathrin coated pit; the parcel travels; the coat sheds; the lysosome digests; the receptor returns', 11.5, c34.tealInk, 'middle', '700'))
  /* the plasma membrane strip along the top */
  parts.push(cell3DLine(140, 95, 840, 95, c34.green, 2.6))
  /* station 1 — the coated pit (a dip in the membrane) */
  parts.push(cell3DPath('M 220 95 Q 250 122 280 95', c34.green, 2.6))
  parts.push(cell3DRing(238, 100, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(252, 106, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(266, 100, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(250, 84, 7, c34.orange, c34.orange, 1.8))
  parts.push(cell3DTxt(250, 69, 'the 22 nm LDL parcel', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(250, 135, '1 the coated pit', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(250, 155, 'receptors wait here', 11.5, c34.tealInk, 'middle'))
  /* station 2 — the coated bud (a bulge caged by triskelion spikes) */
  parts.push(cell3DPath('M 700 95 Q 730 138 760 95', c34.green, 2.6))
  for (const a of [200, 240, 270, 300, 340]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(730 + Math.cos(rad) * 24, 110 + Math.sin(rad) * 22, 730 + Math.cos(rad) * 31, 110 + Math.sin(rad) * 28, c34.amber, 1.6))
  }
  parts.push(cell3DRing(730, 108, 7, c34.orange, c34.orange, 1.8))
  parts.push(cell3DTxt(730, 135, '2 the coated bud', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(730, 155, 'the triskelion cage: 3 heavy + 3 light', 11.5, c34.tealInk, 'middle'))
  /* station 3 — uncoating */
  parts.push(cell3DRing(855, 250, 24, c34.white, c34.green, 2.6))
  for (const a of [150, 190, 230, 270, 310]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(890 + Math.cos(rad) * 7, 226 + Math.sin(rad) * 7, 890 + Math.cos(rad) * 14, 226 + Math.sin(rad) * 14, c34.amber, 1.6))
  }
  parts.push(cell3DTxt(855, 300, '3 uncoating', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(855, 320, 'the coat sheds', 11.5, c34.tealInk, 'middle'))
  /* station 4 — the lysosome rendezvous */
  parts.push(cell3DEllipse(560, 380, 55, 30, c34.panel, c34.orange, 2.6))
  parts.push(cell3DRing(545, 375, 3.5, c34.amber, c34.amber, 1.4))
  parts.push(cell3DRing(562, 386, 3.5, c34.amber, c34.amber, 1.4))
  parts.push(cell3DRing(577, 374, 3.5, c34.amber, c34.amber, 1.4))
  parts.push(cell3DTxt(560, 430, '4 the lysosome rendezvous', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(560, 450, 'acid hydrolases free the cholesterol', 11.5, c34.tealInk, 'middle'))
  /* station 5 — the receptor returns */
  parts.push(cell3DRing(250, 380, 20, c34.white, c34.amber, 2.6))
  parts.push(cell3DPath('M 242 374 q 8 \u22126 16 0', c34.amber, 2))
  parts.push(cell3DTxt(250, 430, '5 the receptor returns', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(250, 450, 'recycled for the next parcel', 11.5, c34.tealInk, 'middle'))
  /* the flow arrows */
  parts.push(cell3DArrow(320, 82, 655, 82, c34.amber, 2.4))
  parts.push(cell3DArrow(730, 165, 842, 230, c34.amber, 2.4))
  parts.push(cell3DArrow(835, 278, 625, 356, c34.amber, 2.4))
  parts.push(cell3DArrow(495, 380, 322, 380, c34.amber, 2.4))
  parts.push(cell3DArrow(245, 354, 245, 170, c34.amber, 2.4))
  /* the center honesty note */
  parts.push(cell3DTxt(490, 270, 'the recycling economy: the receptor works; the cargo is consumed', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(490, 300, 'Brown & Goldstein, the 1985 Nobel', 11.5, c34.tealInk, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the area ledger: the 10 um cell disk, one vesicle, the         */
/* magnified patch, and the 20,000 / 40,000 counters                   */
/* ------------------------------------------------------------------ */
const cell3DFig3 = (o: { aria: string }): string => {
  const W = 980, H = 460
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the area ledger: one vesicle patch against the whole cell surface', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'exocytosis adds membrane, endocytosis retrieves it \u2014 the surface stays constant because delivery equals retrieval', 11.5, c34.tealInk, 'middle', '700'))
  /* the cell disk */
  parts.push(cell3DRing(210, 210, 110, c34.white, c34.green, 3))
  parts.push(cell3DTxt(210, 205, 'the 10 \u03bcm cell', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(210, 235, 'surface: 1.257 \u00d7 10\u2079 nm\u00b2', 11.5, c34.amber, 'middle', '700'))
  /* one vesicle, to scale */
  parts.push(cell3DRing(620, 120, 14, c34.panel2, c34.orange, 2.4))
  parts.push(cell3DTxt(620, 92, 'one 50 nm vesicle: 31,416 nm\u00b2', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(620, 147, 'the patch below is magnified', 11.5, c34.tealInk, 'middle'))
  /* the magnified patch panel */
  parts.push(cell3DRect(430, 170, 500, 130, c34.paper, c34.green, 2))
  parts.push(cell3DLine(450, 220, 910, 220, c34.green, 2.6))
  parts.push(cell3DRing(520, 236, 16, c34.panel2, c34.orange, 2.4))
  parts.push(cell3DArrow(520, 214, 520, 196, c34.orange, 2.4))
  parts.push(cell3DRing(790, 236, 16, c34.white, c34.amber, 2.4))
  for (const a of [210, 250, 290, 330]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(790 + Math.cos(rad) * 17, 236 + Math.sin(rad) * 16, 790 + Math.cos(rad) * 23, 236 + Math.sin(rad) * 21, c34.amber, 1.6))
  }
  parts.push(cell3DArrow(790, 210, 790, 190, c34.amber, 2.4, '5 4'))
  parts.push(cell3DTxt(520, 288, 'exocytosis ADDS 31,416 nm\u00b2', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(790, 288, 'endocytosis RETRIEVES the patch', 11.5, c34.tealInk, 'middle', '700'))
  /* the counters */
  parts.push(cell3DRect(60, 320, 400, 62, c34.panel, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(260, 345, 'ADD one full surface: 20,000 vesicles', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(260, 368, 'DOUBLE the surface: 40,000 vesicles', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DRect(520, 320, 400, 62, c34.panel2, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(720, 345, 'the balance law: retrieval = delivery', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(720, 368, 'the surface stays constant', 12, c34.tealInk, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the chapter panorama: one membrane carrying every mechanism    */
/* of ch.3, each labelled with its lesson number                       */
/* ------------------------------------------------------------------ */
const cell3DFig4 = (o: { aria: string }): string => {
  const W = 980, H = 440
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the chapter on one membrane: every mechanism, its lesson number', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'the barrier (3.1), the free movement (3.2), the paid movement (3.3), the bulk movement (3.4)', 11.5, c34.tealInk, 'middle', '700'))
  /* the bilayer: two leaflets with head dots */
  parts.push(cell3DLine(50, 230, 930, 230, c34.green, 2.4))
  parts.push(cell3DLine(50, 246, 930, 246, c34.green, 2.4))
  for (let x = 70; x <= 910; x += 40) parts.push(cell3DRing(x, 238, 2.2, c34.faint, c34.faint, 1.2))
  /* station glyphs */
  parts.push(cell3DRect(100, 218, 20, 40, c34.paper, c34.green, 2)) // bilayer emphasis
  parts.push(cell3DRect(225, 218, 20, 40, c34.paper, c34.teal, 2)) // channel
  parts.push(cell3DArrow(235, 214, 235, 262, c34.amber, 2.2))
  parts.push(cell3DRect(350, 218, 20, 40, c34.paper, c34.teal, 2)) // aquaporin
  parts.push(cell3DRing(345, 240, 3, c34.teal, c34.teal, 1.2))
  parts.push(cell3DRing(360, 240, 3, c34.teal, c34.teal, 1.2))
  parts.push(cell3DRing(375, 240, 3, c34.teal, c34.teal, 1.2))
  parts.push(cell3DRing(490, 238, 22, c34.panel2, c34.orange, 2.4)) // pump
  parts.push(cell3DArrow(490, 268, 490, 212, c34.orange, 2.6))
  parts.push(cell3DRect(610, 218, 20, 40, c34.paper, c34.amber, 2)) // GLUT
  parts.push(cell3DRing(605, 240, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(620, 240, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(635, 240, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DPath('M 735 246 Q 760 285 785 246', c34.green, 2.6)) // clathrin pit budding inward
  for (const a of [200, 240, 270, 300, 340]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(760 + Math.cos(rad) * 30, 258 + Math.sin(rad) * 26, 760 + Math.cos(rad) * 37, 258 + Math.sin(rad) * 32, c34.amber, 1.6))
  }
  parts.push(cell3DArrow(760, 292, 760, 330, c34.amber, 2.4))
  parts.push(cell3DRing(880, 300, 20, c34.panel2, c34.orange, 2.4)) // secretory vesicle fusing
  parts.push(cell3DArrow(880, 276, 880, 226, c34.orange, 2.6))
  /* station labels, two alternating rows above the membrane */
  parts.push(cell3DTxt(110, 196, 'bilayer (3.1)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(235, 168, 'channel (3.2)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(360, 196, 'aquaporin (3.2)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 168, 'pump (3.3)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(620, 196, 'GLUT (3.2)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(760, 168, 'clathrin pit (3.4)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(880, 196, 'secretory (3.4)', 11.5, c34.ink, 'middle', '700'))
  /* flow annotations below, two alternating rows */
  parts.push(cell3DTxt(110, 340, 'the barrier itself', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(235, 368, 'free diffusion through the gate', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(360, 340, 'water shoots through', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(490, 368, 'ATP spent \u2014 the gradient is paid', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(620, 340, 'glucose rides the carrier', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(760, 368, 'bulk IN \u2014 the pit buds off', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(880, 340, 'bulk OUT \u2014 vesicle fuses', 11.5, c34.orange, 'middle', '700'))
  /* verdict band */
  parts.push(cell3DRect(90, 393, 800, 44, c34.panel, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(490, 408, 'four lessons, one membrane: the sea (3.1), the swimmers (3.2), the toll (3.3), the freight (3.4)', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(490, 429, 'channels and carriers price MOLECULES; vesicles move the LUMP', 11.5, c34.tealInk, 'middle'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the area ledger counters as bars              */
/* ------------------------------------------------------------------ */
const cell3DS1 = (o: { aria: string }): string => {
  const W = 760, H = 210
  const parts: string[] = []
  parts.push(cell3DTxt(380, 22, 'the area ledger: the counters', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(60, 42, 'the cell surface: 1.257 \u00d7 10\u2079 nm\u00b2', 11.5, c34.ink, 'start', '700'))
  parts.push(cell3DRect(60, 50, 640, 22, c34.white, c34.green, 2.4))
  parts.push(cell3DTxt(700, 65, 'one surface', 11, c34.tealInk, 'end'))
  parts.push(cell3DTxt(60, 90, '20,000 vesicles = one full surface', 11.5, c34.amber, 'start', '700'))
  parts.push(cell3DRect(60, 95, 640, 22, c34.panel, c34.amber, 2.4))
  parts.push(cell3DTxt(60, 135, '40,000 vesicles = DOUBLE the surface', 11.5, c34.orange, 'start', '700'))
  parts.push(cell3DRect(60, 140, 640, 22, c34.white, c34.orange, 2.4))
  parts.push(cell3DRect(60, 185, 2, 10, c34.orange, c34.orange, 1.2))
  parts.push(cell3DTxt(70, 195, 'one vesicle: 31,416 nm\u00b2 = 1/40,000 of the surface (2 px drawn)', 11, c34.tealInk, 'start'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the LDL cycle as a five stop strip            */
/* ------------------------------------------------------------------ */
const cell3DS2 = (o: { aria: string }): string => {
  const W = 760, H = 230
  const parts: string[] = []
  parts.push(cell3DTxt(380, 24, 'the LDL cycle in five stops', 12, c34.ink, 'middle', '700'))
  const xs = [100, 230, 360, 490, 620]
  for (const x of xs) parts.push(cell3DRing(x, 110, 26, c34.white, c34.green, 2.4))
  parts.push(cell3DPath('M 88 106 Q 100 122 112 106', c34.green, 2.2))
  parts.push(cell3DPath('M 218 100 Q 230 124 242 100', c34.green, 2.2))
  parts.push(cell3DRing(230, 108, 5, c34.orange, c34.orange, 1.4))
  for (const a of [30, 90, 150, 210, 270, 330]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(360 + Math.cos(rad) * 26, 110 + Math.sin(rad) * 26, 360 + Math.cos(rad) * 33, 110 + Math.sin(rad) * 33, c34.amber, 1.4))
  }
  parts.push(cell3DRing(490, 110, 26, c34.panel, c34.orange, 2.4))
  parts.push(cell3DRing(482, 106, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(496, 114, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DPath('M 610 100 q \u22128 \u22126 \u221216 0', c34.amber, 2.2))
  for (let i = 0; i < 4; i++) parts.push(cell3DArrow(xs[i]! + 26, 110, xs[i + 1]! - 26, 110, c34.amber, 2.4))
  parts.push(cell3DPath('M 620 80 Q 360 28 106 80', c34.teal, 2.2, '6 5'))
  parts.push(cell3DHead(106, 80, 200, c34.teal, 8))
  parts.push(cell3DTxt(360, 52, 'the receptor recycles', 11.5, c34.tealInk, 'middle', '700'))
  const names = ['1 pit', '2 bud', '3 uncoat', '4 lysosome', '5 return']
  const subs = ['receptors wait', 'cage 50\u2013100 nm', 'coat sheds', 'cholesterol freed', 'receptor reused']
  for (let i = 0; i < 5; i++) {
    parts.push(cell3DTxt(xs[i]!, 160, names[i]!, 11.5, c34.ink, 'middle', '700'))
    parts.push(cell3DTxt(xs[i]!, 180, subs[i]!, 11, c34.tealInk, 'middle'))
  }
  parts.push(cell3DRect(80, 200, 600, 26, c34.panel, c34.amber, 1.6, 8))
  parts.push(cell3DTxt(380, 218, 'one receptor, many parcels \u2014 the recycling economy', 11, c34.orange, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the volume comparison bars (vesicle vs LDL)   */
/* ------------------------------------------------------------------ */
const cell3DS3 = (o: { aria: string }): string => {
  const W = 760, H = 200
  const parts: string[] = []
  parts.push(cell3DTxt(380, 24, 'the volume comparison: vesicle against LDL', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(60, 47, 'the 50 nm vesicle: 5.24 \u00d7 10\u2075 nm\u00b3', 11.5, c34.ink, 'start', '700'))
  parts.push(cell3DRect(60, 55, 640, 24, c34.white, c34.green, 2.4))
  parts.push(cell3DTxt(75, 95, 'the 22 nm LDL: 5.58 \u00d7 10\u00b3 nm\u00b3 (drawn 7 px; truly 1/94 of the vesicle)', 11, c34.orange, 'start', '700'))
  parts.push(cell3DRect(60, 100, 7, 24, c34.orange, c34.orange, 1.4))
  parts.push(cell3DRect(60, 143, 640, 40, c34.panel, c34.amber, 1.6, 8))
  parts.push(cell3DTxt(380, 158, 'one vesicle swallows ~94 LDL volumes', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(380, 178, 'why bulk transport needs vesicles, not carriers', 11.5, c34.tealInk, 'middle'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the transmitter fill band with the honest mid */
/* ------------------------------------------------------------------ */
const cell3DS4 = (o: { aria: string }): string => {
  const W = 760, H = 200
  const parts: string[] = []
  parts.push(cell3DTxt(380, 24, 'the transmitter fill band: honest, not exact', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(380, 46, 'the ~50 nm synaptic vesicle carries 5,000\u201310,000 molecules', 11.5, c34.tealInk, 'middle', '700'))
  parts.push(cell3DRect(327, 110, 266, 26, c34.panel, c34.orange, 2))
  parts.push(cell3DLine(60, 150, 700, 150, c34.ink, 2.4))
  for (const x of [60, 327, 460, 593]) parts.push(cell3DLine(x, 144, x, 156, c34.ink, 1.8))
  parts.push(cell3DLine(460, 104, 460, 146, c34.red, 2.4))
  parts.push(cell3DTxt(460, 100, '7,500 \u2014 the honest mid', 11.5, c34.red, 'middle', '700'))
  parts.push(cell3DTxt(60, 168, '0', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(327, 168, '5,000', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(460, 168, '7,500', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(593, 168, '10,000', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(380, 190, 'the fill varies vesicle to vesicle \u2014 the band, not a point', 11.5, c34.tealInk, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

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

export const lessonCell303: Lesson = {
  id: 'cell-the-pumps-and-the-gradient',
  number: '3.3',
  title: 'The Pumps and the Gradient',
  concepts: [
    'active transport',
    'sodium-potassium pump',
    'electrogenic',
    'electrochemical gradient',
    'Nernst equation',
    'secondary transport',
    'symport',
    'proton pump',
  ],
  objectives: [
    'Recompute the ion census and the two gradients (Na⁺ 12.08-fold, K⁺ 35-fold) from the in/out table',
    'Walk the pump\u2019s E1→E2 cycle and audit its electrogenic stoichiometry (3 out, 2 in, 1 net + per ATP)',
    'Convert any census ratio into a voltage with the Nernst ladder (61.5 mV × log₁₀ of out/in) and place E_K ≈ −95 mV and E_Na ≈ +66.5 mV around the resting −70 mV',
    'Sort the transporters into passive, primary active and secondary active, and price SGLT1\u2019s 2 Na⁺ : 1 glucose trade',
    'State the cardiac-glycoside record honestly: what ouabain binds, what slows, what strengthens, and why the dose is the poison',
  ],
  prerequisites: ['cell-the-tonicity-arithmetic'],
  sources: ['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'skou-1997-pump', 'guyton-ion-census'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.2 priced the movement that costs the cell nothing: gases and lipids slipping straight through the bilayer, water racing down its channels, glucose riding its carriers — every one of them moving DOWN a gradient, paying nothing because physics pays. But look one level deeper and the free ride carries a hidden invoice. The gradients themselves — the concentration differences every passive flow consumes — are not natural constants. They are manufactured. Left alone, diffusion smears every difference flat; a cell that merely let its ions diffuse would end as the same salt soup inside and out, and every one of 3.2\u2019s passive mechanisms would fall silent for want of a slope to slide down. Something must keep rebuilding the slope, and rebuilding costs energy. This lesson prices that payment: the pumps the cell runs on ATP, and the gradient the payment buys.',
    },
    {
      kind: 'para',
      text: 'The manufactured slope shows up in the strangest census in cell biology. Dissolve a mammalian cell\u2019s cytoplasm and read the salt: it is a potassium lake — K⁺ at about 140 mM, the dominant cation inside — floating in a sodium ocean, for the world outside holds Na⁺ at about 145 mM while the cytoplasm keeps barely 12 mM. The directions are opposite for the two ions, and neither matches the dilute equilibrium diffusion would settle for: Na⁺ is 12-fold more concentrated outside than in, K⁺ is 35-fold more concentrated inside than out. A cell is not a bag of slightly salty water; it is a chemically polarized object, negative inside and potassium-rich, holding itself deliberately unlike its surroundings. That polarization is the theme of everything that follows — the pump that maintains it, the voltages it stores, and the transporters that spend it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The salt paradox in one sentence',
      text: 'A cell is a K⁺ lake in a Na⁺ ocean — and the border between lake and ocean is a membrane that leaks. Every minute, Na⁺ seeps in down its gradient and K⁺ seeps out down its own; the cell\u2019s steady state is not equilibrium but a standing quarrel between leaks and pumps. The pumps lose the quarrel the moment ATP stops — and the gradients, the membrane voltage and eventually the cell\u2019s volume all go with them.',
    },
    { kind: 'heading', text: 'The Ion Census' },
    {
      kind: 'para',
      text: 'The census deserves a table, because the exam asks it as a table and the rest of the lesson computes from it. Concentrations are quoted in millimoles per litre (mM) for a typical mammalian cell at 37 °C; the exact figures drift a few millimolar by tissue, but the shape never varies — Na⁺ and Cl⁻ dominant outside, K⁺ and fixed anions dominant inside. Two readings of the table are worth pinning before the pump arrives. First, the imbalances are mirror images: the cell is Na⁺-poor and K⁺-rich, each ion carrying a gradient of more than an order of magnitude pointing the opposite way. Second, the OUTSIDE totals nearly balance — Na⁺ at 145 plus K⁺ at 4 gives the monovalent pair 149 mM, matched inside by K⁺ at 140 plus Na⁺ at 12 — which is why the cell does not osmotically burst: the total solute is balanced even though each ion is wildly asymmetric. The asymmetry is chemical and electrical; the balance is osmotic. Lesson 3.2 priced the balance; this lesson prices the asymmetry.',
    },
    {
      kind: 'table',
      caption: 'The ion census of a typical mammalian cell (mM) — the numbers every result in this lesson prices',
      head: ['ion', 'inside (mM)', 'outside (mM)', 'the ratio', 'the verdict'],
      rows: [
        ['Na⁺', '12', '145', '145 / 12 ≈ 12.08', 'the ocean outside — Na⁺ floods in when a path opens'],
        ['K⁺', '140', '4', '140 / 4 = 35', 'the lake inside — the steeper gradient of the pair'],
        ['the outside pair', '—', '145 + 4 = 149', '—', 'the monovalent totals nearly match across the membrane: the osmotic balance 3.2 priced'],
      ],
    },
    {
      kind: 'figure',
      svg: fig33C1(),
      caption: 'The ion census drawn as two tides: the Na⁺ ocean outside (145 mM against 12 — a 12.08-fold push inward) and the K⁺ lake inside (140 mM against 4 — the 35-fold gradient pointing the other way). The outside pair totals 149 mM, so the osmotic balance holds while each ion sits wildly off equilibrium.',
    },
    {
      kind: 'para',
      text: 'Read the ratios once more, because they are the raw material of the whole lesson. The Na⁺ gradient runs 145/12 ≈ 12.08 — an order-of-magnitude push inward waiting for a path. The K⁺ gradient runs 140/4 = 35 — even steeper, and pointing the other way. The pump\u2019s stoichiometry spends ATP to hold exactly these two numbers; the Nernst ladder below converts them into voltages; and the secondary transporters of the later sections spend them to carry glucose and calcium. Note the honest asymmetry of the pair: the K⁺ gradient is the steeper one (35 against 12.08), a fact the exam likes because it is counter-intuitive — the ion with the LOWER absolute concentration outside (a mere 4 mM) owns the bigger ratio.',
    },
    { kind: 'heading', text: 'The Sodium-Potassium Pump' },
    {
      kind: 'para',
      text: 'Into this census walks the single most expensive protein in your body. The sodium–potassium pump — formally the Na⁺/K⁺-ATPase — is an enzyme that hydrolyses ATP and spends the cash swapping ions against both their gradients: three Na⁺ out of the cell and two K⁺ in, every cycle, in exactly the directions that make the census table worse for entropy and better for the cell. It sits in the plasma membrane of essentially every animal cell, in many copies — thousands to millions per cell by tissue — and it runs continuously for the lifetime of the cell. It is the archetypal PRIMARY active transporter: the ATP is split by the transporter itself, directly, with no intermediate currency.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The sodium–potassium pump — the definition',
      text: 'The Na⁺/K⁺-ATPase is a primary active transporter that hydrolyses one ATP per cycle and uses the free energy to export 3 Na⁺ and import 2 K⁺, each against its electrochemical gradient. Its stoichiometry is fixed: 3 Na⁺ OUT, 2 K⁺ IN, 1 ATP per cycle. Because the two ion tallies differ by one, the pump is ELECTROGENIC — every cycle exports one net positive charge.',
    },
    {
      kind: 'para',
      text: 'The discovery is one of the cleanest in biochemistry. In 1957 the Danish physician Jens Christian Skou, working with membrane fragments from crab leg nerves, described an ATPase with an unusual appetite: it split ATP only when Na⁺ AND K⁺ were both present, and a cardiac glycoside shut it off. That triple signature — sodium-dependent, potassium-dependent, glycoside-sensitive — was the pump caught in the act: an enzyme that burns ATP only when fed the two ions it ferries. The inhibitor and the ion dependence together WERE the assay, and they pinned the stoichiometry before a structure existed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1957 → 1997 — the pump\u2019s two dates',
      text: 'Jens Skou published the Na⁺/K⁺-ATPase in 1957: an ATPase from crab nerve that turned over only with Na⁺ and K⁺ both present, and that the cardiac glycoside ouabain switched off. The first ion pump was discovered by its inhibitor and its ion dependence at once. The 1997 Nobel Prize in Chemistry crowned the work; every electrogenic pump found since — SERCA, the gastric H⁺/K⁺-ATPase, the lysosomal proton pump — is read against that 1957 template.',
    },
    {
      kind: 'para',
      text: 'The cycle itself is a shape story, and Figure F2 walks it. The pump is a large membrane protein (a catalytic subunit plus a glycoprotein partner) with exactly two postures. In posture E1 the ion sites face the cytoplasm with high affinity for Na⁺: three Na⁺ board from inside. ATP then phosphorylates the pump — the ATPase in its name is literal — and phosphorylation plus the bound sodium reorganize the architecture: the pump swings to posture E2, the Na⁺ sites open outward and lose affinity, and the three Na⁺ are released into the ocean. Now the E2 sites face outside with high affinity for K⁺: two K⁺ board from outside. K⁺ binding triggers dephosphorylation, the pump relaxes back to E1, and the two K⁺ are released inside. One ATP, three Na⁺ out, two K⁺ in, the shape back where it started — ready to charge again.',
    },
    {
      kind: 'figure',
      svg: fig33C2(),
      caption: 'The pump cycle at one glance: 3 Na⁺ board inside on E1, ATP is hydrolysed, the shape change carries them out as E2 opens outward, 2 K⁺ board outside, dephosphorylation returns E1 and releases the K⁺ inside. Per cycle: 3 Na⁺ OUT · 2 K⁺ IN · 1 ATP — and one net positive charge exported.',
    },
    {
      kind: 'para',
      text: 'Now audit the charge. Each exported Na⁺ carries +1; each imported K⁺ also carries +1. Three positives leave, two positives enter — the accounting is a subtraction, and the subtraction is the pump\u2019s electrical personality. Run the audit honestly, at single-cycle scale and at hundred-cycle scale, and the pump\u2019s whole electrical character falls out of three lines of arithmetic.',
    },
    {
      kind: 'derivation',
      title: 'The electrogenic audit — one net positive charge leaves per cycle',
      statement: 'Show that the sodium–potassium pump is electrogenic: with 3 Na⁺ out and 2 K⁺ in per ATP, one net positive charge leaves the cell each cycle.',
      steps: [
        { label: 'count the exits and the entries', explanation: 'One cycle exports 3 Na⁺ (each +1) and imports 2 K⁺ (each +1). The per-cycle charge ledger is 3 out against 2 in — a difference, not a balance.' },
        { label: 'the per-cycle difference', explanation: '3 − 2 = 1: one net positive charge leaves the cytoplasm per cycle. The inside loses one unit of positive charge per ATP spent — that is what ELECTROGENIC means, and it is a property of the stoichiometry alone.' },
        { label: 'scale to 100 cycles', explanation: 'Over 100 cycles the pump carries 300 Na⁺ out and 200 K⁺ in: 300 − 200 = 100 net positive charges exported. The audit scales linearly — 100 cycles cost 100 ATP and export 100 net charges.' },
        { label: 'the verdict', explanation: 'A net charge flux across a membrane is an electric current: the pump contributes a small steady outward (hyperpolarizing) current wherever it runs. The direct effect is a few millivolts; the indirect effect — holding the two gradients every voltage is computed from — is the whole electrical economy of the cell.' },
      ],
      result: 'Per cycle $3 - 2 = 1$ net positive charge leaves; over 100 cycles $300 - 200 = 100$ charges out — the pump is electrogenic.',
    },
    {
      kind: 'para',
      text: 'Size the direct effect before the exam inflates it. One cycle\u2019s single net charge is tiny; even at a hard-working rate of about 100 cycles per second, ONE pump exports 300 Na⁺/s, imports 200 K⁺/s and delivers a net outward current of 100 charges per second — real, but a whisper against the ion floods a single channel passes (3.2\u2019s census: a fast channel moves of the order of 10⁸ ions per second). The direct electrogenic nudge on the resting voltage is a few millivolts. The pump\u2019s real electrical power is indirect: without the gradients it maintains, there is no voltage to nudge. Keep the two claims separate — electrogenic directly, indispensable indirectly — and neither exam trap can catch you.',
    },
    { kind: 'heading', text: 'Why the Pump Matters: the Nernst Ladder' },
    {
      kind: 'para',
      text: 'Why does the census matter? Because the two gradients are stored energy — a battery charged in concentration units — and there is a standard exchange rate between concentration ratios and volts. The exchange rate is the Nernst equation, and it is the spine of this lesson: everything the pump does is priced twice, once in ATP and once in millivolts. The idea is a force balance. An ion crossing the membrane feels two pushes at once: the CHEMICAL push down its concentration gradient, and the ELECTRICAL push from the membrane voltage (a negative interior attracts cations and repels anions). The electrochemical gradient is the SUM of the two. At one particular voltage the pushes cancel exactly and the ion\u2019s net flux is zero — that voltage is the ion\u2019s equilibrium potential, the voltage its gradient is worth.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equilibrium potential — the definition',
      text: 'An ion\u2019s EQUILIBRIUM POTENTIAL (its Nernst potential) E is the membrane voltage at which the electrical force on the ion exactly balances the chemical force, so the ion\u2019s net flux is zero. For an ion of valence z at absolute temperature T: E = (RT/zF) ln([out]/[in]), with R the gas constant and F the Faraday constant. For a monovalent cation at 37 °C this collapses to the one-factor form: E = 61.5 mV × log₁₀([out]/[in]).',
    },
    {
      kind: 'derivation',
      title: 'The Nernst ladder — from RT/F ln10 to the 61.5 mV factor',
      statement: 'Derive the one-factor form this lesson prices: at 37 °C, for a monovalent cation, E = 61.5 mV × log₁₀(out/in).',
      steps: [
        { label: 'set the forces against each other', explanation: 'For one mole of ion, the chemical push down the concentration difference is RT ln([out]/[in]); the electrical push opposing it is zF volts. Setting them equal at zero net flux gives E = (RT/zF) ln([out]/[in]) — the Nernst equation in its natural-log form.' },
        { label: 'insert the constants at body temperature', explanation: 'At T = 310.15 K, with R = 8.314 J mol⁻¹ K⁻¹ and F = 96 485 C mol⁻¹, the ratio RT/F = 8.314 × 310.15 / 96 485 ≈ 0.0267 V = 26.7 mV. That is the exchange rate between natural-log ratios and millivolts.' },
        { label: 'convert to base-ten logs', explanation: 'Base-ten logs are what the exam computes with, and switching costs one multiplier: log₁₀(x) = ln(x) / ln 10. So RT/F × ln 10 = 26.7 × 2.303 ≈ 61.5 mV — the lesson\u2019s one-factor constant, good for any monovalent cation at 37 °C.' },
        { label: 'read the sign discipline', explanation: 'For z = +1 the ratio out/in below 1 drives E negative (K⁺: 4/140), above 1 drives E positive (Na⁺: 145/12). An anion carries z = −1, which flips the sign — chloride\u2019s ladder runs the other way. The z discipline is part of the formula, never an afterthought.' },
      ],
      result: 'At 37 °C and z = +1: $E = 61.5\\ \\text{mV} \\times \\log_{10}(\\text{out/in})$ — the factor is $RT/F \\times \\ln 10$.',
    },
    {
      kind: 'formula',
      name: 'The Nernst ladder (37 °C, monovalent cation)',
      latex: 'E = 61.5\\ \\text{mV} \\times \\log_{10}\\!\\left(\\frac{[\\text{out}]}{[\\text{in}]}\\right)',
      note: 'the factor is RT/F ln10 at 37 °C; divide by z for other valences — an anion (z = −1) flips the sign',
    },
    {
      kind: 'para',
      text: 'Run the ladder for potassium and read every step, because the exam grades the steps. The ratio is out/in = 4/140 = 0.0286 — below 1, so the log is negative: log₁₀(0.0286) = −1.544. Multiply by the factor: E_K = 61.5 × (−1.544) ≈ −94.9 mV, which the exam rounds honestly to −95 mV. The sign is the biology: K⁺ is 35-fold concentrated INSIDE, so its chemical push points outward; to cancel an outward chemical push the electrical pull must point inward, and for a cation an inward electrical pull means a negative interior. Potassium\u2019s battery, unopposed, would drag the membrane to −95 mV — the cell\u2019s natural resting pole if K⁺ leaking were the whole story.',
    },
    {
      kind: 'para',
      text: 'Sodium runs the mirror image. The ratio is out/in = 145/12 ≈ 12.08 — above 1, so the log is positive: E_Na = 61.5 × log₁₀(12.08) = 61.5 × 1.082 ≈ +66.5 mV. Sodium\u2019s battery is double-barrelled: at any negative membrane voltage BOTH of its forces point inward — the 12-fold chemical push and the electrical attraction of the negative interior. And now the ladder\u2019s punchline: the cell\u2019s actual resting voltage, about −70 mV, sits BETWEEN the two rungs — closer to E_K (−95) than to E_Na (+66.5), because at rest the membrane leaks mostly K⁺. The resting potential is not a third independent number; it is the weighted middle of the two batteries, set by which leaks dominate. Figure F3 draws the ladder; the table prices it.',
    },
    {
      kind: 'figure',
      svg: fig33C3(),
      caption: 'The Nernst ladder: E_Na at +66.5 mV, the resting potential at about −70 mV, E_K at −95 mV — one axis, two batteries, and the resting voltage hanging between them, held there by a pump that repays every leak.',
    },
    {
      kind: 'table',
      caption: 'The Nernst ladder at 37 °C: each rung priced from its census ratio',
      head: ['the rung', 'the ratio (out/in)', 'the computation', 'the value'],
      rows: [
        ['E_Na — sodium', '145 / 12 ≈ 12.08', '61.5 × log₁₀(12.08) = 61.5 × 1.082', '+66.5 mV'],
        ['the resting membrane', '—', 'the leak-weighted middle of the two rungs', '≈ −70 mV'],
        ['E_K — potassium', '4 / 140 = 0.0286', '61.5 × log₁₀(0.0286) = 61.5 × (−1.544)', '≈ −95 mV'],
      ],
    },
    {
      kind: 'para',
      text: 'The between-verdict rewards a slow read. At −70 mV, K⁺ sits about 25 mV above its equilibrium (−95): the electrical inward pull is too weak to cancel K⁺\u2019s outward chemical push, so K⁺ trickles OUT, dragging the membrane voltage down toward its own battery. Na⁺ sits about 136 mV below its equilibrium (+66.5): both of its forces point in, and Na⁺ trickles IN at full interest. Left alone, the leaks would run both batteries flat — Na⁺ in, K⁺ out — in minutes to hours, depending on the tissue. The pump is the charger: one ATP per cycle pushes the leaks backwards, and the system settles into the steady state the census table records. Battery, load, charger: the cell\u2019s electrical economy is an honest circuit, and the resting −70 mV is the voltage at which that circuit\u2019s books balance.',
    },
    {
      kind: 'para',
      text: 'What does the charger cost? The honest answer is a band, not a census: across tissues the Na⁺/K⁺ pump consumes roughly 20–50% of the resting cell\u2019s ATP — about a fifth in a quiet liver cell, up to half or more in brain, where neurons fire constantly and every impulse spends gradient the pump must repay. Resist the temptation to quote one universal number: the share depends on tissue, temperature and activity, and any source that pins a single figure for all cells is overselling precision. What IS universal is the ranking — in most animal cells the pump is the largest single line item on the energy budget, the standing price of being a K⁺ lake in a Na⁺ ocean.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Battery, load, charger',
      text: 'The gradients are the battery (charged by the pump, one ATP per cycle), the leaks are the load (always running, K⁺ out and Na⁺ in at rest), and the pump is the charger (consuming 20–50% of the resting ATP budget). The secondary transporters of the next section are simply more loads on the same battery — loads that buy something useful with the current they draw.',
    },
    { kind: 'heading', text: 'The Gradient as Currency: Secondary Transport' },
    {
      kind: 'para',
      text: 'A battery this well charged invites customers. The Na⁺ gradient — 12.08-fold, plus a cell interior about 70 mV negative — is a store of free energy sitting across the membrane, and the cell spends it the way a city spends water pressure: open a pipe and the flow through it does work. SECONDARY active transport is the art of opening such pipes: a transporter binds Na⁺ on its high-concentration side, lets Na⁺ flood DOWN its gradient, and uses the energy of that flood to drag a second passenger across AGAINST its own gradient. No ATP is split by the transporter itself — but the transport is active all the same, because the passenger moves uphill, and the ATP was spent upstream by the pump that charged the battery. The pump is the power station; the secondary transporters are the machinery wired to it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Secondary active transport — the definition',
      text: 'Secondary active transport is said to occur when a transporter moves a solute AGAINST its concentration gradient using the electrochemical gradient of a SECOND solute (almost always Na⁺) as the energy source, rather than splitting ATP directly. When both solutes cross in the SAME direction the transporter is a SYMPORTER; when they cross in OPPOSITE directions it is an ANTIPORTER. Primary active transport (the pump itself) splits ATP; secondary transport spends the gradient the primary pump bought.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'electrochemical gradient', def: 'the total driving force on an ion across a membrane — its concentration difference (the chemical part) plus the membrane voltage acting on its charge (the electrical part)' },
        { term: 'equilibrium potential (E)', def: 'the membrane voltage at which the electrical and chemical forces on an ion cancel and its net flux is zero; priced by the Nernst ladder at 61.5 mV × log₁₀(out/in) for a monovalent cation' },
        { term: 'symport', def: 'secondary transport in which the driving ion and the passenger cross in the same direction — SGLT1 takes 2 Na⁺ and 1 glucose into the cell together' },
        { term: 'antiport', def: 'secondary transport in which the two solutes cross in opposite directions — the Na⁺/Ca²⁺ exchanger takes 3 Na⁺ in to push 1 Ca²⁺ out' },
        { term: 'primary active transport', def: 'transport powered by ATP split by the transporter itself — the Na⁺/K⁺ pump, SERCA (2 Ca²⁺ per ATP), the lysosomal proton pump' },
        { term: 'secondary active transport', def: 'transport powered by the Na⁺ gradient the primary pump built — symport and antiport, no ATP split at the transporter' },
      ],
    },
    {
      kind: 'para',
      text: 'The flagship symporter is SGLT1, the gut\u2019s glucose gate. An intestinal epithelial cell must absorb glucose from the intestinal lumen even when luminal glucose is LOWER than blood glucose — absorption must often run uphill, and no passive carrier can climb. SGLT1 solves it with a fixed trade: 2 Na⁺ bind from the lumen, 1 glucose binds, both cross INTO the cell together, and the two-Na⁺ flood down the 12.08-fold gradient pays the freight for the glucose\u2019s uphill ride. The glucose then exits the other side by facilitated diffusion (3.2\u2019s carrier register) into the blood. The bookkeeping is honest at every step: Na⁺ has flooded down its gradient, and the pump — spending ATP — will later push that Na⁺ back out. The ATP bill for glucose absorption is paid by the Na⁺/K⁺ pump indirectly, which is exactly why inhibiting the pump eventually kills glucose uptake too.',
    },
    {
      kind: 'para',
      text: 'The flagship antiporter runs the heart. The Na⁺/Ca²⁺ exchanger trades 3 Na⁺ IN against 1 Ca²⁺ OUT, using the sodium flood to purge calcium from a cardiac muscle cell each beat. Audit its charges as honestly as the pump\u2019s: three cations in, one divalent cation out — 3 − 1 = 2 net positive charges move IN per exchange, an inward depolarizing current, the mirror image of the pump\u2019s outward one. This is the exchanger the cardiac glycosides ultimately corner (the clinical section below): block the pump, Na⁺ accumulates inside, the exchanger loses its sodium flood, and Ca²⁺ lingers — which is precisely how the heart\u2019s contraction strengthens and also how it poisons.',
    },
    {
      kind: 'figure',
      svg: fig33C4(),
      caption: 'The transport taxonomy tree: passive transport (simple and facilitated diffusion — 3.2\u2019s register) needs no ATP; active transport is primary (the pump splits ATP itself — the Na⁺/K⁺ pump, SERCA\u2019s 2 Ca²⁺ per ATP, the lysosome\u2019s H⁺ pump holding pH 4.5–5.0) or secondary (symport and antiport riding the Na⁺ gradient the pump built).',
    },
    {
      kind: 'para',
      text: 'Walk the tree once slowly, because the exam sorts transporters by it. PASSIVE transport (3.2\u2019s register) runs down the gradient and pays nothing: simple diffusion through the lipid itself for the small nonpolar molecules, facilitated diffusion through channels and carriers for the ions and sugars. ACTIVE transport runs uphill and pays: PRIMARY when the transporter splits ATP directly — the Na⁺/K⁺ pump of this lesson, SERCA burying 2 Ca²⁺ per ATP in the ER, and the lysosome\u2019s proton pump, which burns ATP to stuff H⁺ into the organelle until its interior sits at pH 4.5–5.0, the acid bath its digestive enzymes demand; SECONDARY when the transporter spends the Na⁺ gradient instead — the SGLT1 symport and the Na⁺/Ca²⁺ antiport just priced. Every active leaf of the tree, traced backwards, ends at an ATP molecule: directly, or one remove away through the sodium battery.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The four confusions the exam plants',
      text: 'FIRST: the pump is electrogenic — 3 out, 2 in, 1 net positive charge OUT per cycle; calling it electrically neutral is the classic error. SECOND: the stoichiometry\u2019s directions — 3 Na⁺ OUT and 2 K⁺ IN; reversing either flunks the audit. THIRD: the Nernst sign — the ratio is out/in; flip it upside down and the sign of E flips with it. FOURTH: secondary transport IS active transport even though no ATP is split at the transporter — the ATP was spent by the pump upstream; \u201cno ATP directly\u201d is not \u201cno ATP\u201d.',
    },
    { kind: 'heading', text: 'The Clinical Record: the Cardiac Glycosides' },
    {
      kind: 'para',
      text: 'The pump\u2019s pharmacology is centuries older than the pump. Physicians have prescribed the foxglove (Digitalis) for the failing heart since the 1700s, and its active principles — the cardiac glycosides digoxin and digitoxin, with the research tool ouabain beside them — bind the Na⁺/K⁺ pump with exquisite specificity. The binding site is the pump\u2019s EXTRACELLULAR K⁺-binding face: ouabain docks where K⁺ would board on the outside, and K⁺ binding and glycoside binding are mutually exclusive. This is why clinical potassium matters: high extracellular K⁺ competes the glycoside off and weakens the drug; low extracellular K⁺ leaves the site bare and tips the patient toward toxicity. The same lock explains the pump\u2019s own 1957 assay — glycoside sensitivity was the fingerprint that identified it.',
    },
    {
      kind: 'para',
      text: 'The mechanism runs through the exchanger, and every link is arithmetic this lesson has already priced. Block a fraction of the pumps and Na⁺ export slows; intracellular Na⁺ creeps up; the Na⁺/Ca²⁺ exchanger — which needs the sodium flood to purge calcium — loses its driving force, so intracellular Ca²⁺ accumulates; and in cardiac muscle calcium IS the contraction trigger, so the heart beats more forcibly. That is the positive-inotrope register that makes digitalis a heart-failure drug. The same chain, pushed further, is the poison: Na⁺ keeps rising, the pump\u2019s remaining capacity sags, the gradients that hold the resting voltage drain, and the electrical system fails. The dose is the poison, and the therapeutic window is the narrow band of dose between the heart that beats stronger and the heart that stops — one of the narrowest in the pharmacopoeia.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest therapeutic window',
      text: 'The glycosides are a two-edged record: therapeutic doses strengthen the failing heart through the Na⁺ → Ca²⁺ chain; toxic doses collapse the pump\u2019s gradients and the heart\u2019s rhythm. The margin between them is narrow and potassium-dependent — hypokalaemia (low extracellular K⁺) leaves more pump sites bare and pushes patients over the edge. Never quote the glycosides as a simple \u201cpump inhibitor = good\u201d or \u201cinhibitor = poison\u201d: the record is dose-shaped, and the exam prices the shape.',
    },
    { kind: 'heading', text: 'Where This Register Ends' },
    {
      kind: 'para',
      text: 'One boundary closes the lesson honestly. The most famous consequence of the gradients this lesson builds — the NERVE IMPULSE, the action potential that spends the Na⁺ and K⁺ batteries in a millisecond cascade of gated channels and repays them afterwards — does not live here. The impulse belongs to the physiology register, where gated channels, threshold and refractory behaviour are priced in full; this lesson supplies its bank account and stops at the vault door. Likewise the details of channel gating (3.2\u2019s facilitated register covered the passive half) and the full electrocardiographic story are other lessons\u2019 debts. Name the boundary once, price the battery here, and let the physiology book spend it — that is the cross-reference discipline, and it keeps each lesson\u2019s arithmetic load-bearing instead of decorative.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson is asked',
      text: 'NEET Unit III asks this lesson line for line: active transport versus passive, the Na⁺/K⁺ pump\u2019s 3:2:1 stoichiometry and its ATP cost are direct NCERT sentences, and the \u201cK⁺ lake in a Na⁺ ocean\u201d census is the standard matching item. IB, A-Level and AP Biology price the Nernst reasoning and the secondary-transport taxonomy; the MCAT wraps the ladder in bioelectricity passages and the cardiac-glycoside chain in pharmacology vignettes. Compute, never quote: every exam variant of this lesson grades the arithmetic — 12.08, 35, 3 − 2 = 1, 61.5 × log₁₀ — not the vocabulary.',
    },
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 — the electrogenic audit: pricing 100 pump cycles, then 1 second of pumping',
      steps: [
        'Take: the pump\u2019s fixed stoichiometry — 3 Na⁺ OUT, 2 K⁺ IN, 1 ATP per cycle.',
        'Split: audit the charge per cycle — 3 Na⁺ (each +1) leave, 2 K⁺ (each +1) enter.',
        'Compute: 3 − 2 = 1 — one net positive charge leaves the cell per cycle; the pump is electrogenic.',
        'Now, scale to 100 cycles: Na⁺ out = 3 × 100 = 300; K⁺ in = 2 × 100 = 200.',
        'Compute: the net ledger is 300 − 200 = 100 positive charges exported, at a cost of 100 ATP.',
        'Check: at a working rate of 100 cycles per second, one pump exports 300 Na⁺/s, imports 200 K⁺/s, and carries a net outward current of 100 charges per second.',
        'Hence the audit: 3:2:1 per cycle, 300 − 200 = 100 per 100 cycles — a tiny direct current carrying an enormous indirect value, the gradients themselves.',
      ],
      answer: '3 − 2 = 1 net + out per cycle; 100 cycles → 300 Na⁺ out, 200 K⁺ in, 100 net charges out, 100 ATP spent',
      figures: [
        { caption: 'The audit ledger for 100 cycles: 300 out against 200 in leaves 100 net positive charges exported.', svg: sol33C1() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — E_K end to end: from the census ratio to −95 mV',
      steps: [
        'Take: the census for potassium — 4 mM outside, 140 mM inside — and the ladder\u2019s factor, 61.5 mV for a monovalent cation at 37 °C.',
        'Split: form the ratio out/in = 4/140 = 0.0286 — below 1, so the logarithm must come out negative.',
        'Compute: log₁₀(0.0286) = −1.544 — the chemical push outward is worth 1.544 decades.',
        'Now, multiply by the factor: E_K = 61.5 × (−1.544) ≈ −94.9 mV — the exam\u2019s honest −95 mV.',
        'Check: the sign — a cation concentrated inside drives its equilibrium negative, so the inside must go negative to hold K⁺ still; −95 mV passes the test.',
        'Hence E_K ≈ −95 mV: potassium\u2019s battery is wired to pull the membrane to its own negative pole.',
      ],
      answer: 'E_K = 61.5 × log₁₀(4/140) ≈ −95 mV (−94.9 unrounded)',
      figures: [
        { caption: 'The four-step computation ladder: ratio, log, factor, answer.', svg: sol33C2() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the E_Na mirror and the between-verdict',
      steps: [
        'Take: the census for sodium — 145 mM outside, 12 mM inside — and the same 61.5 mV factor.',
        'Split: the ratio out/in = 145/12 ≈ 12.08 — above 1, so the logarithm comes out positive.',
        'Compute: log₁₀(12.08) ≈ 1.082; E_Na = 61.5 × 1.082 ≈ +66.5 mV.',
        'Now, read the mirror: K⁺ gave −95 mV, Na⁺ gives +66.5 mV — the two batteries point at opposite poles.',
        'Check the verdict: the resting potential of about −70 mV satisfies −95 < −70 < +66.5 — it lies between the rungs, nearer E_K because the resting membrane leaks mostly K⁺.',
        'Hence the ladder\u2019s punchline: the resting −70 mV is the leak-weighted middle of the two gradients — and the pump holds it there, one ATP at a time.',
      ],
      answer: 'E_Na ≈ +66.5 mV; and −95 < −70 < +66.5 — the resting voltage sits between the two batteries',
      figures: [
        { caption: 'The mirror check on one voltage line: Na⁺ leaks in toward +66.5, K⁺ leaks out toward −95, the resting −70 between.', svg: sol33C4() },
      ],
    },
    {
      kind: 'para',
      text: 'From the above discussion, the lesson\u2019s ledger closes itself — harvest it once, in order, before the drill set:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the census: Na⁺ 12 in / 145 out (12.08-fold against the cell), K⁺ 140 in / 4 out (35-fold for the cell), the outside pair 149 mM — osmosis balanced, chemistry polarized;',
        'the pump: one ATP buys 3 Na⁺ OUT and 2 K⁺ IN — the electrogenic audit 3 − 2 = 1 net positive charge out per cycle, 300 − 200 = 100 over 100 cycles, 300 Na⁺/s and 200 K⁺/s at 100 cycles per second;',
        'the ladder: at 37 °C, E = 61.5 mV × log₁₀(out/in) for a monovalent cation — E_K ≈ −95 mV, E_Na ≈ +66.5 mV, the resting −70 mV between them, nearer E_K;',
        'the price: the pump takes an honest 20–50% of the resting ATP budget — the standing fee on the salt paradox;',
        'the spending: secondary transport rides the Na⁺ gradient — SGLT1 symports 2 Na⁺ : 1 glucose uphill into the gut cell, the Na⁺/Ca²⁺ exchanger antiports 3 Na⁺ : 1 Ca²⁺ and carries a depolarizing current;',
        'the record: the cardiac glycosides bind the pump\u2019s extracellular K⁺ face — strengthen at a therapeutic dose, poison beyond it; and the impulse that spends all of this belongs to the physiology register.',
      ],
    },
    {
      kind: 'formula',
      name: 'The pump ledger',
      latex: '3\\ \\text{Na}^+ \\text{ out} : 2\\ \\text{K}^+ \\text{ in} : 1\\ \\text{ATP} \\;\\Rightarrow\\; 3 - 2 = 1\\ \\text{net charge out per cycle}',
      note: 'electrogenic; at 100 cycles/s per pump: 300 Na⁺/s out, 200 K⁺/s in, 100 net charges/s',
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the pump and the ladder',
      items: [
        {
          q: 'The sodium–potassium pump\u2019s stoichiometry — per ATP hydrolysed — is:',
          options: [
            '3 Na⁺ out and 2 K⁺ in — one net positive charge exported',
            '2 Na⁺ out and 3 K⁺ in',
            '3 Na⁺ out and 3 K⁺ in — electrically neutral',
            '1 Na⁺ out and 1 K⁺ in',
            '2 Na⁺ in and 2 K⁺ out',
          ],
          answer: 0,
          explain: 'The pump exports 3 Na⁺ and imports 2 K⁺ per ATP; the tallies differ by one, so each cycle exports one net positive charge — the pump is electrogenic. The 2-out/3-in pair reverses both directions; 3:3 would make the pump neutral, which the audit forbids; 1:1 and 2:2 are invented stoichiometries with no ATP arithmetic behind them.',
        },
        {
          q: 'At 37 °C, for a monovalent cation, the Nernst factor — the value of RT/F ln10 — is:',
          options: [
            '25 mV',
            '61.5 mV',
            '12.08 mV',
            '95 mV',
            '149 mV',
          ],
          answer: 1,
          explain: 'At 37 °C the thermal volt RT/F = 26.7 mV, and multiplying by ln 10 ≈ 2.303 gives 61.5 mV — the exchange rate that turns one decade of ratio into 61.5 mV. The 25 mV figure is the room-temperature natural-log form; 12.08 and 149 are census numbers wearing volt clothes; 95 mV is E_K\u2019s value, not the factor.',
        },
        {
          q: 'A transporter carries 2 Na⁺ INTO the cell together with 1 glucose, driving the glucose against its gradient. The transporter is:',
          options: [
            'a primary antiporter splitting ATP directly',
            'a passive channel',
            'a facilitated-diffusion carrier',
            'a primary symporter',
            'a secondary symporter riding the Na⁺ gradient',
          ],
          answer: 4,
          explain: 'Two solutes crossing together in the SAME direction is symport, and the energy source is the Na⁺ gradient rather than ATP split at the transporter — secondary active transport, the SGLT1 pattern. Antiport moves the pair in opposite directions; channels and facilitated carriers only run DOWN gradients; \u201cprimary\u201d would require the transporter itself to hydrolyse ATP.',
        },
        {
          q: 'Ouabain inhibits the pump. Which binding statement is correct?',
          options: [
            'it binds the pump\u2019s intracellular Na⁺ site',
            'it binds the ATP-binding site on the cytoplasmic head',
            'it binds K⁺ ions free in the cytoplasm',
            'it binds the pump\u2019s extracellular K⁺-binding face',
            'it dissolves the membrane bilayer',
          ],
          answer: 3,
          explain: 'The cardiac glycosides dock on the pump\u2019s OUTSIDE face at the K⁺-binding site — K⁺ and ouabain compete for the same extracellular seat, which is why low extracellular potassium deepens the drug\u2019s effect and toxicity. The Na⁺ and ATP sites are cytoplasmic and untouched, and ouabain is a pump ligand, not a membrane detergent.',
        },
        {
          q: 'With the census of this lesson, where does the resting potential (≈ −70 mV) sit on the Nernst ladder?',
          options: [
            'between E_K (−95 mV) and E_Na (+66.5 mV), nearer E_K',
            'above E_Na (+66.5 mV)',
            'below E_K (−95 mV)',
            'exactly at E_K',
            'exactly halfway between the two rungs',
          ],
          answer: 0,
          explain: 'The resting membrane leaks mostly K⁺, so its voltage hugs potassium\u2019s rung: −95 < −70 < +66.5, and nearer −95 than +66.5. Above E_Na or below E_K would put the membrane outside both batteries\u2019 spans; exactly at E_K would demand a zero Na⁺ leak; the halfway value ignores the leak mix that pulls the resting voltage toward potassium.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The pump and the ladder — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the sodium–potassium pump\u2019s stoichiometry in one line: what leaves, what enters, what is spent.',
              solution: [
                'Take: the pump is the primary active transporter of the plasma membrane.',
                'Split: per cycle it exports 3 Na⁺, imports 2 K⁺, and hydrolyses 1 ATP.',
                'Check: the directions run against both gradients — Na⁺ out of the ocean it already dominates, K⁺ into the lake it already fills.',
                'Hence: 3 Na⁺ out, 2 K⁺ in, 1 ATP per cycle.',
              ],
              answer: '3 Na⁺ out, 2 K⁺ in, 1 ATP per cycle',
            },
            {
              q: 'From the census, compute the K⁺ gradient as a ratio and state which side holds the higher concentration.',
              solution: [
                'Take: the census gives K⁺ 140 mM inside and 4 mM outside.',
                'Split: the in/out ratio is 140 / 4.',
                'Compute: 140 / 4 = 35 — the 35-fold gradient.',
                'Hence: K⁺ is 35-fold more concentrated INSIDE the cell than outside.',
              ],
              answer: '140/4 = 35-fold, higher inside',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The census lists Na⁺ at 12 mM inside and 145 mM outside. Compute the out/in ratio and state which way the chemical push on Na⁺ points at rest.',
              solution: [
                'Take: the ratio the census quotes is out/in.',
                'Compute: 145 / 12 ≈ 12.08 — the 12.08-fold gradient.',
                'Split: Na⁺ is far more concentrated outside, so the chemical push drives Na⁺ INWARD, into the cell.',
                'Hence: out/in ≈ 12.08, and the chemical push on Na⁺ points into the cytoplasm.',
              ],
              answer: '145/12 ≈ 12.08; the push is inward',
            },
            {
              q: 'Sort the four travellers into the taxonomy and name each payment: (a) O₂ crossing the lipid core, (b) SGLT1 in the gut, (c) SERCA in the ER membrane, (d) glucose through GLUT into a liver cell.',
              solution: [
                'Take: the tree — passive (simple, facilitated) versus active (primary, secondary).',
                'Split (a): O₂ crosses the bilayer straight through the lipid, down its gradient — simple diffusion, payment: none.',
                'Split (b): SGLT1 carries glucose against its gradient on a 2 Na⁺ : 1 glucose flood — secondary symport; payment: the Na⁺ gradient the pump built.',
                'Split (c): SERCA buries 2 Ca²⁺ per ATP in the ER — primary active; payment: ATP split at the transporter itself.',
                'Split (d): GLUT runs glucose down its gradient through a carrier — facilitated diffusion; payment: none.',
                'Hence: (a) passive simple, (b) secondary symport, (c) primary active, (d) passive facilitated.',
              ],
              answer: '(a) simple diffusion, (b) secondary symport, (c) primary active (2 Ca²⁺/ATP), (d) facilitated diffusion',
              figures: [{ caption: 'The answer map: who pays, and how — passive against the two active branches.', svg: sol33C3() }],
            },
            {
              q: 'Audit the Na⁺/Ca²⁺ exchanger (3 Na⁺ in, 1 Ca²⁺ out): how many net charges move per exchange, which way, and what kind of current is that?',
              solution: [
                'Take: the trade — 3 Na⁺ (each +1) enter, 1 Ca²⁺ (+2) leaves.',
                'Split: charge IN = 3 × (+1) = 3 units; charge OUT = 1 × (+2) = 2 units.',
                'Compute: 3 − 2 = 1 net positive charge moves IN per exchange.',
                'Hence: one net charge inward per exchange — an inward, depolarizing current, the mirror image of the pump\u2019s outward one.',
              ],
              answer: '1 net positive charge IN per exchange — an inward depolarizing current',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Price 100 pump cycles completely: Na⁺ exported, K⁺ imported, net charges exported, ATP spent.',
              solution: [
                'Take: the stoichiometry 3 out : 2 in : 1 ATP per cycle.',
                'Compute: Na⁺ out = 3 × 100 = 300.',
                'Compute: K⁺ in = 2 × 100 = 200.',
                'Split: the electrogenic audit is the difference — 300 − 200 = 100 net positive charges exported.',
                'Compute: ATP spent = 100 × 1 = 100.',
                'Hence: 300 Na⁺ out, 200 K⁺ in, 100 net charges out, 100 ATP spent.',
              ],
              answer: '300 out, 200 in, 100 net charges, 100 ATP',
              figures: [{ caption: 'The audit ledger: 300 − 200 = 100 over 100 cycles.', svg: sol33C1() }],
            },
            {
              q: 'One pump works at 100 cycles/s. How many Na⁺ and K⁺ does it move per second, and how does that compare with a fast channel\u2019s of the order of 10⁸ ions/s? Name the honest verdict about the two rates.',
              solution: [
                'Take: the rate census — 100 cycles per second.',
                'Compute: Na⁺ = 3 × 100 = 300 ions/s out; K⁺ = 2 × 100 = 200 ions/s in.',
                'Split: the channel\u2019s 10⁸ ions/s against the pump\u2019s ~500 ions/s total is a gap of five orders of magnitude.',
                'Check: the comparison is honest only with directions attached — the channel runs DOWN a gradient; the pump runs UP two of them.',
                'Hence: ~300 Na⁺/s and ~200 K⁺/s per pump — five orders slower than a channel per protein, because every ion it moves is climbing.',
              ],
              answer: '300 Na⁺/s out, 200 K⁺/s in — about five orders below a channel\u2019s flood, because the pump climbs',
            },
            {
              q: 'A lysosome holds its lumen at pH 4.5–5.0 while the cytoplasm sits near pH 7.2. Which branch of the taxonomy owns the acidifying transporter, and what does it spend? Name the transporter.',
              solution: [
                'Take: H⁺ must move from pH 7.2 (low [H⁺]) into pH 4.5–5.0 (high [H⁺]) — against both the chemical gradient of H⁺ and the electrical one (a lumen pumped full of cations turns positive).',
                'Split: uphill transport with ATP split at the transporter itself is PRIMARY active transport.',
                'Now, name it: the lysosomal (V-type) PROTON PUMP — the proton pump of the taxonomy\u2019s primary branch.',
                'Compute the sense of the climb: pH 7.2 to 4.7 is roughly a 300-fold [H⁺] climb (pH 4.5–5.0 is the honest band, 4.7 a fair instance).',
                'Hence: the proton pump — primary active, spending ATP to force H⁺ into the lysosome until the acid bath its digestive enzymes demand holds.',
              ],
              answer: 'primary active transport — the V-type proton pump, spending ATP against a ~300-fold H⁺ climb',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Compute E_K end to end with the 61.5 mV factor, showing the ratio, the log, the sign test and the answer.',
              solution: [
                'Take: the census — K⁺ 4 mM out, 140 mM in — and the factor 61.5 mV (37 °C, z = +1).',
                'Split: ratio = out/in = 4/140 = 0.0286.',
                'Compute: log₁₀(0.0286) = −1.544 — negative because the ratio is below 1.',
                'Compute: E_K = 61.5 × (−1.544) ≈ −94.9 mV ≈ −95 mV.',
                'Check the sign: a cation concentrated inside must have a NEGATIVE equilibrium — the inside goes negative to hold K⁺ still; −95 mV passes.',
                'Hence: E_K ≈ −95 mV.',
              ],
              answer: 'E_K = 61.5 × log₁₀(4/140) ≈ −95 mV (−94.9 unrounded)',
              figures: [{ caption: 'The four-step ladder: ratio, log, factor, answer.', svg: sol33C2() }],
            },
            {
              q: 'Compute E_Na and verify the between-verdict: does the resting −70 mV sit between the two rungs?',
              solution: [
                'Take: Na⁺ 145 mM out, 12 mM in; factor 61.5 mV.',
                'Split: ratio = 145/12 ≈ 12.08.',
                'Compute: log₁₀(12.08) ≈ 1.082; E_Na = 61.5 × 1.082 ≈ +66.5 mV.',
                'Now, line the ladder up: E_K ≈ −95 mV, resting ≈ −70 mV, E_Na ≈ +66.5 mV.',
                'Check: −95 < −70 < +66.5 — the resting voltage sits between the rungs, nearer E_K because the resting membrane leaks mostly K⁺.',
                'Hence: E_Na ≈ +66.5 mV and the between-verdict holds.',
              ],
              answer: 'E_Na ≈ +66.5 mV; −95 < −70 < +66.5 — the verdict holds',
              figures: [{ caption: 'The mirror check: both leaks run at rest, the pump repays them.', svg: sol33C4() }],
            },
            {
              q: 'A student computes chloride\u2019s equilibrium potential as 61.5 × log₁₀(out/in) and, finding Cl⁻ concentrated outside, expects a large POSITIVE voltage. Find the error and fix it.',
              solution: [
                'Take: the full Nernst form — E = (RT/zF) ln(out/in) — carries the valence z.',
                'Split: the 61.5 mV factor already assumes z = +1; chloride carries z = −1.',
                'Compute the fix: E_Cl = (61.5 / −1) × log₁₀(out/in) = −61.5 × log₁₀(out/in).',
                'Check: with Cl⁻ concentrated outside (out/in > 1, log positive), the flipped sign makes E_Cl NEGATIVE — the inside must go negative to repel the anion and hold it still.',
                'Hence: the error is the dropped z; the fix is E_Cl = −61.5 × log₁₀(out/in) — the anion\u2019s ladder runs the other way.',
              ],
              answer: 'divide by z = −1: E_Cl = −61.5 × log₁₀(out/in), negative for chloride concentrated outside',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Therapeutic dose of a cardiac glycoside: walk the four-link chain from \u201cpump partially blocked\u201d to \u201cheart beats more forcibly\u201d, naming the quantity that changes at each link, and state what widens the drug\u2019s toxicity.',
              solution: [
                'Take: ouabain docks the pump\u2019s extracellular K⁺ face; a therapeutic dose slows a FRACTION of pumps, it does not abolish them.',
                'Split, link 1: Na⁺ export falls below the leak, so intracellular Na⁺ rises.',
                'Split, link 2: the Na⁺/Ca²⁺ exchanger (3 Na⁺ in : 1 Ca²⁺ out) loses its sodium flood, so Ca²⁺ export slows.',
                'Split, link 3: intracellular Ca²⁺ accumulates — and in cardiac muscle Ca²⁺ IS the contraction trigger.',
                'Split, link 4: the next beat releases more Ca²⁺ to the contractile machinery — the heart beats more forcibly (positive inotropy).',
                'Check the danger side: further blockade drains the gradients themselves — the resting voltage collapses; and LOW extracellular K⁺ leaves more pump sites bare, widening the toxicity.',
                'Hence: Na⁺ up → Ca²⁺ up → stronger beat; the window is dose-shaped and potassium-dependent.',
              ],
              answer: 'pump slowed → Na⁺ in rises → exchanger stalls → Ca²⁺ in rises → stronger beat; low K⁺ widens the toxicity',
            },
            {
              q: 'A revision sheet claims the pump consumes \u201cexactly 30%\u201d of a cell\u2019s resting ATP. Assess the claim honestly and give the defensible statement, naming two tissues that sit at the band\u2019s edges.',
              solution: [
                'Take: the honest measure across tissues is a band, not a point.',
                'Split: the defensible statement is roughly 20–50% of the resting ATP budget, tissue- and activity-dependent.',
                'Now, the edges: a quiet liver cell sits near the low end (about a fifth); active brain — neurons firing constantly — approaches or passes the half.',
                'Check: \u201cexactly 30%\u201d is a fair INSTANCE inside the band but a false CENSUS; quoting it as universal oversells the precision the data never had.',
                'Hence: claim the band 20–50% (an instance near 30% is honest), with liver low and brain high.',
              ],
              answer: 'the honest band is 20–50% of resting ATP (30% is an instance, not a census); liver low, brain high',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Poison every pump with ouabain at full dose and walk the census forward in time order: intracellular Na⁺, the K⁺ gradient, E_K, the resting voltage, and finally cell volume. Name the time scale honestly.',
              solution: [
                'Take: the steady state is a quarrel between leaks (always running) and pumps (now stopped).',
                'Split, first: Na⁺ export ceases, so intracellular Na⁺ climbs toward its 145 mM ocean; K⁺ import ceases, so intracellular K⁺ drains toward its 4 mM sea.',
                'Split, second: as out/in for K⁺ rises toward 1, log₁₀(out/in) → 0, so E_K climbs from −95 mV toward 0 — the potassium battery discharges.',
                'Split, third: with both batteries flat the resting voltage runs toward 0 mV — the cell depolarizes; every voltage-driven process fails.',
                'Split, fourth: osmotically, the collapsing Na⁺ gradients take 3.2\u2019s tonicity arithmetic with them — solute accumulates inside, water follows, and the cell swells toward lysis.',
                'Check the clock: minutes to hours, not milliseconds — the gradients are a large battery and the leaks a slow load.',
                'Hence: Na⁺ up, K⁺ gradient flat, E_K → 0, resting voltage → 0, then swelling — the pump was the wall holding both the voltage and the volume.',
              ],
              answer: 'Na⁺ climbs, E_K decays toward 0, the resting voltage collapses, the cell swells — minutes to hours',
            },
            {
              q: 'Design argument: a hypothetical pump with a 2 Na⁺ : 2 K⁺ : 1 ATP stoichiometry would still hold both census numbers. What does the REAL 3:2 stoichiometry buy that a neutral 2:2 pump cannot contribute? Argue from the electrogenic audit and the between-verdict.',
              solution: [
                'Take: both stoichiometries maintain the census — the difference is the charge ledger.',
                'Split: 2:2 audits to 2 − 2 = 0 — electrically neutral, no net charge moved; 3:2 audits to 3 − 2 = 1 — one net positive charge OUT per cycle.',
                'Now, the real pump\u2019s purchase: a steady hyperpolarizing current that nudges the resting voltage a few millivolts NEGATIVE — toward E_K — at zero extra ATP cost.',
                'Check the between-verdict: the resting voltage is the leak-weighted middle of the two batteries; a direct negative nudge from the pump helps hold −70 nearer the K⁺ pole, where the leak mix wants it.',
                'Split the cost side: the neutral 2:2 pump contributes NOTHING directly — all its electrical work would be indirect, through the gradients alone.',
                'Hence: the odd stoichiometry buys a free hyperpolarizing current — one net charge per ATP — a direct, if small, vote for the negative pole that a neutral pump could never cast.',
              ],
              answer: 'the 3:2 pump is electrogenic — one net + out per ATP gives a direct hyperpolarizing nudge toward E_K that a neutral 2:2 pump cannot',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCell304: Lesson = {
  id: 'cell-endocytosis-and-exocytosis',
  number: '3.4',
  title: 'Endocytosis and Exocytosis',
  concepts: [
    'endocytosis',
    'phagocytosis',
    'pinocytosis',
    'receptor-mediated endocytosis',
    'clathrin',
    'exocytosis',
    'secretory vesicle',
    'membrane recycling',
  ],
  objectives: [
    'Define bulk transport and price the vesicle geometry: a 50 nm-radius vesicle carries 4\u03c0r\u00b2 = 31,416 nm\u00b2 of membrane; the 10 \u03bcm cell carries 1.257 \u00d7 10\u2079 nm\u00b2; ~40,000 such vesicles DOUBLE the surface and ~20,000 ADD one full surface',
    'Distinguish the three endocytoses \u2014 phagocytosis eating, pinocytosis drinking, receptor-mediated endocytosis the parcel service \u2014 and give each its craft, its cargo and its vesicle',
    'Retell the LDL receptor cycle stage by stage: the 22 nm parcel, the clathrin-coated pit, the six-chain triskelion (3 heavy + 3 light) caging a 50\u2013100 nm coated vesicle, uncoating, the lysosome rendezvous, receptor recycling \u2014 and Brown & Goldstein\u2019s 1985 Nobel',
    'Audit the medical consequence: untreated familial hypercholesterolemia runs 700 against 120 mg/dL \u2014 the ratio 5.83, framed honestly as about 6x',
    'Compute the volume honesty (5.24 \u00d7 10\u2075 against 5.58 \u00d7 10\u00b3 nm\u00b3 \u2014 the ~94 swallow ratio) and state the membrane-area balance law that keeps the surface constant',
  ],
  prerequisites: ['cell-the-pumps-and-the-gradient'],
  sources: ['brown-goldstein-1985', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'alberts-transport-register'],
  blocks: [
    /* ================================================================ */
    /* 1. opening — why bulk transport needs vesicles                   */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Three lessons have priced the movement of MOLECULES across the membrane. Lesson 3.1 built the barrier — the fluid mosaic, a bilayer 7–10 nm thick that hides its interior from water. Lesson 3.2 priced the free movement — diffusion, osmosis, the channels and aquaporins that let the cell\u2019s small cargo ride gradients for nothing. Lesson 3.3 priced the paid movement — the pumps and cotransporters that spend ATP to build the sodium gradient and then spend it again to haul glucose against its own. Every mechanism so far has one thing in common: it prices ONE molecule at a time. A channel gates for single ions; a carrier binds single sugars. The census of 3.2 put numbers on this: even a fast carrier runs perhaps 10\u2074 turns per second, and each turn moves one molecule.',
    },
    {
      kind: 'para',
      text: 'But the cell\u2019s shopping list is not always written in single molecules. It sometimes wants the LUMP: a whole bacterium to digest, a droplet of extracellular fluid to sample, a 22 nm parcel of cholesterol delivered to the door. No channel widens to swallow a bacterium; no carrier folds around a droplet. For freight of this size the cell uses a different instrument entirely — it moves the CONTAINER, not the contents. The membrane itself bends, cups, buds and fuses, and the vesicle that carries the cargo inside is made of the very stuff lesson 3.1 taught us to draw. This is BULK TRANSPORT: endocytosis to bring lumps in, exocytosis to ship them out, and the moving part is the membrane itself.',
    },
    {
      kind: 'para',
      text: 'The arithmetic that makes bulk transport inevitable is worth pricing now, because the whole lesson rests on it. Take the LDL particle — the cholesterol parcel this lesson follows — a sphere about 22 nm across. Its volume works out to $5.58 \\times 10^{3}\\ \\text{nm}^3$. Now take one modest transport vesicle of radius 50 nm: its volume is $5.24 \\times 10^{5}\\ \\text{nm}^3$ — about NINETY-FOUR times the parcel\u2019s volume. One vesicle sip swallows what ~94 LDL-sized particles would occupy. Figure 1 shows the three ways the cell performs such sips, and the sections that follow price each of them, follow the cholesterol parcel door to door, and close with the balance law that keeps the cell\u2019s surface constant while the traffic runs both ways.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The moving part is the membrane',
      text: 'In diffusion, osmosis and active transport the membrane sits still and the MOLECULE moves. In bulk transport the roles reverse: the membrane itself is the moving part, and the cargo rides inside a vesicle pinched from it. That is why bulk transport can move matter no protein channel could ever price — a bacterium, a droplet, a lipoprotein parcel. The cost shifts too: no ATP is spent pushing the cargo through a gate; the spending goes into bending and pinching the bilayer, and into the receptor machinery that decides WHAT gets swallowed.',
    },

    /* ================================================================ */
    /* 2. the three endocytoses                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Three Endocytoses: Eating, Drinking, The Parcel Service' },
    {
      kind: 'para',
      text: 'Endocytosis is one word for three quite different crafts, and the examination boards price all three. The NCERT text names them directly: the cell eats by phagocytosis, drinks by pinocytosis, and signs for specific deliveries by receptor-mediated endocytosis. What unites them is the instrument — in every case the plasma membrane folds around the cargo and pinches off as an intracellular vesicle, so the cargo never crosses the bilayer at all. What separates them is the cargo and the specificity. Figure 1 draws the three side by side at one scale, and the census table beneath it is the section\u2019s exam register.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Phagocytosis — the formal statement',
      text: 'A cell is said to perform PHAGOCYTOSIS (cell eating) when it extends pseudopodia — false feet of flowing cytoplasm — around a large SOLID particle, encloses it in a membrane-bound food vacuole (phagosome), and the vacuole then fuses with a lysosome whose enzymes digest the contents. Thus, phagocytosis = pseudopodial engulfment + lysosomal digestion: the vesicle formed is the largest the cell makes, because the particle it wraps is large.',
    },
    {
      kind: 'para',
      text: 'The craft has two famous practitioners, and both are direct NCERT lines. The Amoeba obtains its food by phagocytosis — protist craft, the original etymology, the organism every textbook draws extending its false feet around a prey cell. The macrophage of your own immune system does the same work in the same way — it crawls to bacteria, dead cells and debris and wraps them, one engulfment at a time; a working macrophage may swallow a substantial fraction of its own volume in a day of such meals. Note the honest scale in Figure 1: the phagosome can rival the cell\u2019s own diameter — this is freight, not sipping.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pinocytosis — the formal statement',
      text: 'A cell is said to perform PINOCYTOSIS (cell drinking) when the plasma membrane cups small droplets of extracellular fluid — with whatever solutes the fluid carries — into tiny vesicles (pinosomes) that pinch off into the cytoplasm. Thus, pinocytosis = the small, UNSPECIFIC sip: no receptor chooses the cargo, and the cell samples the pond it lives in, droplet by droplet.',
    },
    {
      kind: 'para',
      text: 'Pinocytosis is bulk trade in the literal sense: whatever is dissolved in the extracellular fluid rides in with the droplet, useful or not. Cells that line capillaries and cells of the immune system are constant pinocytotic sippers, and the process runs continuously as part of the membrane\u2019s housekeeping — which, as the closing derivation will show, is precisely why the cell must also keep RETRIEVING membrane or its surface would grow without bound.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Receptor-mediated endocytosis — the formal statement',
      text: 'A cell is said to perform RECEPTOR-MEDIATED ENDOCYTOSIS when a specific extracellular molecule (the ligand) binds a receptor protein in the plasma membrane, the receptor-ligand complex drifts into a clathrin-coated pit, and the pit buds off as a coated vesicle carrying ONLY the cargo the receptors signed for. Thus, receptor-mediated endocytosis = specific uptake: one receptor, one cargo, one address — the parcel service.',
    },
    {
      kind: 'para',
      text: 'The specificity is the whole economy of the method. The receptors wait in clathrin-coated pits — patches of membrane on the cytoplasmic face already studded with the protein clathrin — and their ligands are concentrated into the pit before it buds, so the cell swallows a hundred-fold enrichment of the wanted molecule at a tiny cost in unwanted fluid. The flagship parcel, and the lesson\u2019s spine, is cholesterol riding its LDL particle; the next section follows it door to door. Figure 1\u2019s third panel shows the pit, the docked parcel and the formed cage; the cage\u2019s band, 50–100 nm across, is the vesicle census the examination quotes.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the three endocytoses side by side at one scale: phagocytosis with pseudopodia wrapping a particle into a food vacuole that will meet a lysosome; pinocytosis cupping droplets of extracellular fluid into tiny pinosomes; receptor-mediated endocytosis with receptors waiting in a clathrin-coated pit, an LDL parcel docked, and the 50–100 nm coated vesicle — with the verdict that the membrane itself is the moving part.',
      svg: cell3DFig1({ aria: 'The three endocytoses side by side: phagocytosis with pseudopodia wrapping a particle into a food vacuole that meets a lysosome, pinocytosis with membrane cups drinking droplets of extracellular fluid into small pinosomes, and receptor mediated endocytosis with a docked LDL parcel in a clathrin coated pit budding a 50 to 100 nm cage, all at one scale with a verdict band.' }),
    },
    {
      kind: 'table',
      caption: 'The endocytosis census — three modes, one register. The vesicle column is honest: only the receptor-mediated cage carries a pinned size band in this lesson.',
      head: ['Mode', 'The craft', 'The cargo', 'Specificity', 'The vesicle'],
      rows: [
        ['Phagocytosis', 'EATING — pseudopodia wrap the particle', 'solids: bacteria, debris, the Amoeba\u2019s meal', 'low — the wrap is not receptor-docked', 'the food vacuole (phagosome), the largest cup'],
        ['Pinocytosis', 'DRINKING — droplets sipped in', 'extracellular fluid with its dissolved solutes', 'none — the small unspecific sip', 'the pinosome, tiny'],
        ['Receptor-mediated', 'the PARCEL SERVICE — receptors dock the parcel', 'cholesterol (LDL), iron, hormones', 'high — one receptor, one cargo', 'the coated vesicle, 50\u2013100 nm band'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The phago/pino trap',
      text: 'The standing examination trap: calling pinocytosis the eating of solids, or phagocytosis the drinking of droplets. Sort the pair by the Greek: phagein is to EAT, and the meal is SOLID; pinein is to DRINK, and the drink is FLUID. The second trap is specificity: neither phagocytosis nor pinocytosis is receptor-docked — only receptor-mediated endocytosis signs for its cargo. And the third: pseudopodia are cytoplasmic extensions, not protein claws — the \u201cfalse feet\u201d are flowing cytoplasm wearing a membrane.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'endocytosis', def: 'Uptake of matter by folding the plasma membrane around the cargo and pinching the fold off as an intracellular vesicle; the cargo never crosses the bilayer — the membrane moves around it.' },
        { term: 'phagocytosis', def: 'Cell eating: pseudopodia wrap a large solid particle into a food vacuole (phagosome) that fuses with a lysosome; the Amoeba\u2019s craft and the macrophage\u2019s immune craft.' },
        { term: 'pinocytosis', def: 'Cell drinking: the membrane cups small droplets of extracellular fluid into tiny pinosomes; the small, unspecific sip that samples whatever the fluid carries.' },
        { term: 'receptor-mediated endocytosis', def: 'Specific uptake in which a ligand binds its membrane receptor, the complex gathers in a clathrin-coated pit, and the pit buds off as a coated vesicle carrying only the signed-for cargo.' },
        { term: 'food vacuole', def: 'The phagosome formed by phagocytosis; a membrane-bound sac that fuses with a lysosome so its solid cargo can be digested.' },
        { term: 'pinosome', def: 'The tiny vesicle formed by pinocytosis, carrying a droplet of extracellular fluid and its dissolved solutes.' },
      ],
    },

    /* ================================================================ */
    /* 3. the LDL story — receptor-mediated endocytosis as the spine    */
    /* ================================================================ */
    { kind: 'heading', text: 'The LDL Story: The Parcel Service Door to Door' },
    {
      kind: 'para',
      text: 'Cholesterol is the lesson\u2019s flagship parcel, and it travels in disguise. The molecule itself is hydrophobic — a lipid that could never cross an aqueous current alone — so the body packs it, with a few proteins on the surface, into a lipoprotein sphere: low-density lipoprotein, LDL, about 22 nm across. That 22 nm sphere is the parcel; the protein on its skin is the address label the cell\u2019s receptors read. Cells everywhere need cholesterol for their membranes (3.1\u2019s census priced it at up to one-to-one with phospholipid) and for making hormones, so the LDL delivery service runs constantly — and the door it knocks on is a clathrin-coated pit.',
    },
    {
      kind: 'para',
      text: 'Follow Figure 2 around the loop. At the surface, LDL receptors sit clustered in pits whose cytoplasmic face is already painted with clathrin. The LDL parcel docks; the pit deepens and buds inward; and the cage that shapes the bud is built from one protein unit repeated — the CLATHRIN TRISKELION, a three-legged pinwheel assembled from three heavy chains plus three light chains, six chains per triskelion. Dozens of triskelions interlock into a geodesic cage around the forming vesicle, and the finished coated vesicle rides the band 50–100 nm across — the 75 nm instance is the register the lesson quotes.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the LDL receptor cycle as a loop: the 22 nm LDL parcel docking in a clathrin-coated pit; the pit budding as a coated vesicle caged by six-chain triskelions; uncoating as the coat sheds; the lysosome rendezvous where acid hydrolases free the cholesterol; and the receptor returning to the surface for the next parcel — the recycling economy that earned Brown and Goldstein the 1985 Nobel.',
      svg: cell3DFig2({ aria: 'The LDL receptor cycle as a loop with five labelled stations: the 22 nm LDL parcel docking in a coated pit, the coated bud with the triskelion cage of three heavy and three light chains, uncoating as the coat sheds, the lysosome rendezvous releasing cholesterol, and the receptor returning to the surface, with the recycling economy and the 1985 Nobel noted.' }),
    },
    {
      kind: 'para',
      text: 'Inside the cell the coat comes off. The clathrin cage has done its shaping work, and ATP-using machinery strips it away — uncoating — leaving a naked vesicle whose cargo now travels to its rendezvous with the lysosome. The lysosome (3.3\u2019s census priced its pH band at 4.5–5.0) is the cell\u2019s acid digestion plant: its hydrolases take the LDL parcel apart, freeing the cholesterol for the cell\u2019s own uses. And the crucial last leg of the loop: the LDL receptors do NOT go to the lysosome. They separate from the cargo in the sorting vesicle and RETURN to the plasma membrane, ready for the next parcel. One receptor, many parcels — the recycling economy is what makes the service affordable.',
    },
    {
      kind: 'derivation',
      title: 'The untreated-FH ratio: the 700 against 120 audit',
      statement: 'In familial hypercholesterolemia (FH) the LDL receptor is defective, and the parcel service stalls. Untreated FH blood carries LDL near 700 mg/dL against a normal level near 120 mg/dL. Price the ratio.',
      steps: [
        {
          label: 'Form the ratio',
          formula: '\\frac{700}{120} = 5.8333',
          explanation: 'Divide the untreated level by the normal level: the answer is 5.8333, or 5.83 at two decimals.',
        },
        {
          label: 'Frame it honestly',
          formula: '5.83 \\approx 6',
          explanation: 'The measured ratio is not an exact six, but the honest framing the medical literature and the examination use is ABOUT SIX TIMES normal.',
        },
        {
          label: 'Name the cause',
          formula: '\\text{defect: the LDL receptor}',
          explanation: 'The LDL itself is made normally — the liver still packs the parcels; the DEFECT sits in the receptor, so the parcels circulate uncollected and the blood level climbs.',
        },
        {
          label: 'Close the register',
          formula: '1985',
          explanation: 'Michael Brown and Joseph Goldstein worked out the LDL receptor and its cycle, and the discovery carried the 1985 Nobel Prize in Physiology or Medicine — the citation the lesson\u2019s sources key.',
        },
      ],
      result: '$700/120 = 5.83$ — untreated familial hypercholesterolemia runs LDL about $6\\times$ normal because the DEFECTIVE RECEPTOR cannot collect the parcels; Brown and Goldstein, the 1985 Nobel.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Brown and Goldstein, 1985',
      text: 'Michael Brown and Joseph Goldstein traced familial hypercholesterolemia to its root — the LDL receptor — and in doing so wrote the receptor-mediated endocytosis cycle into biology: pit, cage, uncoating, lysosome, receptor recycling. The 1985 Nobel Prize in Physiology or Medicine crowned the work, and the medical payoff was direct: the statin drugs that followed work the receptor\u2019s side of the economy, clearing parcels faster by making the liver hungrier for them. The examination prices the citation year and the disease-molecule pair together.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The FH trap',
      text: 'Two traps ship with this story. First, the defect is the RECEPTOR, not the LDL: the parcel is normal, the door is broken. Second, the ratio: the measured 700/120 = 5.83 is quoted in examinations as about 6x — write the exact 5.83 in a calculation, write about six in prose, and never write that LDL itself is absent or halved; the whole pathology is UNCOLLECTED parcels circulating.',
    },
    {
      kind: 'example',
      title: 'The LDL audit — the 22 nm parcel, the six-chain cage, the ~6x consequence',
      steps: [
        'Sol. One parcel, one cage, one medical consequence — three audits in one chain.',
        'Take the parcel: the LDL particle is about 22 nm across, so $r = 11$ nm and its volume is $(4/3)\\pi \\times 11^{3} \\approx 5.58 \\times 10^{3}\\ \\text{nm}^{3}$.',
        'Now the cage: one clathrin triskelion carries 3 heavy + 3 light = 6 chains, and the coated vesicle rides the 50\u2013100 nm band; the lesson\u2019s instance is 75 nm.',
        'So the wall of the 75 nm cage: $r = 37.5$ nm and $4\\pi \\times 37.5^{2} \\approx 17{,}671\\ \\text{nm}^{2}$ of membrane per coated vesicle.',
        'And the consequence: with the receptor defective, untreated LDL runs near 700 mg/dL against a normal near 120, and $700/120 = 5.83$, framed honestly as about 6x.',
        'Hence the 22 nm parcel rides the six-chain cage (75 nm instance, wall about 17,671 nm\u00b2); the receptor\u2019s failure lifts LDL to about six times normal \u2014 Brown & Goldstein, the 1985 Nobel.',
      ],
      answer: 'LDL ~22 nm across (volume 5.58 \u00d7 10\u00b3 nm\u00b3); triskelion 6 chains; the 75 nm cage wall 17,671 nm\u00b2; untreated FH 700/120 = 5.83, about 6x; Nobel 1985',
    },
    {
      kind: 'terms',
      items: [
        { term: 'clathrin', def: 'The cytoplasmic protein that paints the inner face of a coated pit and cages the budding vesicle; the coat is what \u201cclathrin-coated\u201d prices.' },
        { term: 'triskelion', def: 'The clathrin building block: a three-legged pinwheel assembled from three heavy chains plus three light chains \u2014 six chains per triskelion; many interlock into the geodesic cage.' },
        { term: 'coated vesicle', def: 'The vesicle budded from a coated pit, still wearing its clathrin cage; the cage sets the 50\u2013100 nm size band (75 nm instance) and is stripped at uncoating.' },
        { term: 'LDL receptor', def: 'The membrane protein that reads the address label on an LDL parcel and concentrates it into coated pits; defective in familial hypercholesterolemia, and recycled to the surface after every delivery.' },
        { term: 'familial hypercholesterolemia', def: 'The inherited LDL-receptor defect that stalls the parcel service; untreated LDL runs near 700 mg/dL against a normal near 120 \u2014 about six times normal.' },
        { term: 'exocytosis', def: 'The shipping side of bulk transport: a secretory vesicle fuses with the plasma membrane and spills its cargo outside, ADDING its membrane to the cell surface.' },
      ],
    },

    /* ================================================================ */
    /* 4. exocytosis — the shipping side                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Exocytosis: The Shipping Side' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Exocytosis — the formal statement',
      text: 'A cell is said to perform EXOCYTOSIS when a secretory vesicle moves to the plasma membrane, its membrane fuses with the cell\u2019s own, and the vesicle\u2019s contents are spilled outside while the vesicle\u2019s membrane is added to the cell surface. Thus, exocytosis = fusion + release: the cargo goes out AND the surface grows by one vesicle\u2019s worth of membrane per event — the ADD side of the area ledger.',
    },
    {
      kind: 'para',
      text: 'The shipping side runs in two registers, and the distinction is a favourite examination line. REGULATED secretion warehouses its cargo: the secretory vesicles stand packed and ready, and they fuse only when a specific signal arrives. The pancreas\u2019s beta cell is the named example — insulin is manufactured, stored, and released ON DEMAND when blood glucose rises. CONSTITUTIVE secretion runs without any signal at all: vesicles from the Golgi fuse continuously, delivering fresh membrane and protein to the surface simply to keep the cell renewed. The first is a decision; the second is housekeeping.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Regulated secretion — insulin on demand: the beta cell\u2019s vesicles wait for the glucose signal before they fuse; the trigger, and the calcium spark that fires it, belong to the physiology register.',
        'Constitutive secretion — the membrane\u2019s constant renewal: untriggered fusion keeps fresh lipid and protein flowing to the surface, balancing the wear of use.',
        'The synaptic special case — the neuron\u2019s ~50 nm vesicles, each carrying its dose of transmitter, are the smallest and fastest regulated shippers in the body; their release is the nerve impulse\u2019s handoff to the next cell.',
      ],
    },
    {
      kind: 'para',
      text: 'The synaptic vesicle deserves its own paragraph, because the examination quotes its census. A synaptic vesicle is about 50 nm across — half the diameter of the coated vesicle of the LDL cycle — and it carries one pre-loaded dose of neurotransmitter. The honest count is a BAND, not a point: roughly 5,000 to 10,000 transmitter molecules per vesicle, with 7,500 the mid of the band. The fill varies from vesicle to vesicle and from terminal to terminal, which is exactly why the honest form is the range; any single number would be a precision the biology does not have. What is certain is the shape of the trade: one vesicle, one quantum of cargo, one fusion event.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest band',
      text: 'When a question asks how many transmitter molecules a synaptic vesicle carries, the correct answer is the band — about 5,000\u201310,000, mid 7,500. A single precise figure is the trap: fills vary, and the honest register is the range. And keep the cross-reference honest in the other direction: the calcium trigger that UNLOADS these vesicles belongs to the physiology register — here we price only the vesicle, its ~50 nm hull and its 5,000\u201310,000 molecule cargo.',
    },
    {
      kind: 'para',
      text: 'One bookkeeping point ties this section to the closing derivation. Every exocytosis is a membrane transaction: the vesicle\u2019s whole skin is added to the cell surface. Every endocytosis is the reverse transaction: a vesicle\u2019s worth of skin is removed. A cell that ships without retrieving would balloon; a cell that retrieves without shipping would starve its surface. The surface the reader sees in every micrograph of a resting cell is the balance of two heavy traffic streams — and the balance can be priced exactly.',
    },

    /* ================================================================ */
    /* 5. the membrane-area balance — the closing derivation            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Membrane-Area Balance: The Closing Ledger' },
    {
      kind: 'para',
      text: 'Now the arithmetic that closes the chapter. Take the workhorse vesicle of this lesson\u2019s census — a sphere of radius 50 nm — and the reference cell — a sphere of radius 10 μm, i.e. 10\u2074 nm. The vesicle\u2019s skin and the cell\u2019s skin are both $4\\pi r^{2}$, so everything reduces to one division — and Figure 3 draws the ledger.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the area ledger: the 10 μm cell (surface 1.257 × 10⁹ nm²) against one 50 nm vesicle (patch 31,416 nm²); a magnified membrane patch showing exocytosis ADDING 31,416 nm² and endocytosis RETRIEVING the same; and the two counters — 20,000 vesicles ADD one full surface, 40,000 DOUBLE it — with the balance law that retrieval equals delivery keeps the surface constant.',
      svg: cell3DFig3({ aria: 'The area ledger: a large cell disk labelled 10 micron with surface 1.257 times 10 to the 9 square nanometres, one small 50 nm vesicle labelled 31,416 square nanometres, a magnified patch showing exocytosis adding and endocytosis retrieving one vesicle patch, and two counter boxes reading add one full surface with 20,000 vesicles and double the surface with 40,000 vesicles under the balance law retrieval equals delivery.' }),
    },
    {
      kind: 'derivation',
      title: 'The membrane-area balance: one vesicle against one cell',
      statement: 'A transport vesicle is a sphere of radius 50 nm; the reference cell is a sphere of radius 10 \u03bcm = 10\u2074 nm. How much membrane does one vesicle add, how many vesicles DOUBLE the surface, and how many ADD one full surface?',
      steps: [
        {
          label: 'The vesicle patch',
          formula: 'A_v = 4\\pi r^2 = 4\\pi \\times 50^2 = 10{,}000\\pi \\approx 31{,}416\\ \\text{nm}^2',
          explanation: 'The skin of a 50 nm-radius vesicle carries 31,416 nm\u00b2 of membrane — about 3.14 \u00d7 10\u2074 nm\u00b2, the patch every fusion event adds or retrieves.',
        },
        {
          label: 'The cell surface',
          formula: 'A_c = 4\\pi (10^4)^2 = 4\\pi \\times 10^8 \\approx 1.257 \\times 10^9\\ \\text{nm}^2',
          explanation: 'The 10 \u03bcm cell carries about 1.257 \u00d7 10\u2079 nm\u00b2 of surface — the book the traffic keeps, forty thousand times bigger than the vesicle\u2019s patch because areas scale as the square of the radius.',
        },
        {
          label: 'The doubling counter',
          formula: '\\frac{A_c}{A_v} = \\frac{1.257 \\times 10^9}{31{,}416} \\approx 4.0 \\times 10^4',
          explanation: 'Forty thousand fusions supply one complete extra surface \u2014 enough to DOUBLE the cell\u2019s surface. The square-law check: (10\u2074/50)\u00b2 = 200\u00b2 = 4.0 \u00d7 10\u2074.',
        },
        {
          label: 'The adding counter',
          formula: '\\frac{1}{2} \\times 4.0 \\times 10^4 = 2.0 \\times 10^4',
          explanation: 'Half the doubling count \u2014 about 20,000 vesicles \u2014 is the ADD counter: the pinned ledger quotes 2.0 \u00d7 10\u2074 fusions to add one full surface\u2019s worth of turnover when every delivery is answered by a retrieval, and the same 20,000 delivered with nothing retrieved would grow the surface halfway to doubling.',
        },
        {
          label: 'The balance law',
          formula: '\\text{delivery} = \\text{retrieval} \\Rightarrow \\text{surface constant}',
          explanation: 'Exocytosis ADDS 31,416 nm\u00b2 per event; endocytosis RETRIEVES it. The surface of a living cell stays constant because the two counters match \u2014 the balance law this chapter closes on.',
        },
      ],
      result: '$A_v = 31{,}416\\ \\text{nm}^2$, $A_c = 1.257 \\times 10^9\\ \\text{nm}^2$, $A_c/A_v = 4.0 \\times 10^4$ \u2014 ~40,000 vesicles DOUBLE the surface, ~20,000 ADD one full surface, and the balance law (retrieval matches delivery) keeps the count constant.',
    },
    {
      kind: 'equation',
      latex: '\\frac{A_{cell}}{A_{vesicle}} = \\frac{4\\pi(10^4)^2}{4\\pi \\times 50^2} = \\left(\\frac{10^4}{50}\\right)^2 = 4.0 \\times 10^4 \\tag{3.4}',
      note: 'The doubling counter of the area ledger: forty thousand 50 nm vesicles carry one complete extra cell surface.',
    },
    {
      kind: 'example',
      title: 'The area ledger end to end — the 50 nm vesicle against the 10 \u03bcm cell',
      steps: [
        'Sol. Set the two radii side by side and let every step carry one move: the patch, the surface, the doubling count, the adding count, the check.',
        'Take the vesicle: $A_v = 4\\pi \\times 50^2 = 31{,}416\\ \\text{nm}^2$ \u2014 about $3.14 \\times 10^4\\ \\text{nm}^2$ of membrane per vesicle.',
        'Now the cell: $A_c = 4\\pi \\times (10^4)^2 = 1.2566 \\times 10^9\\ \\text{nm}^2 \\approx 1.257 \\times 10^9\\ \\text{nm}^2$.',
        'So the doubling count: $A_c / A_v = 1.257 \\times 10^9 / 31{,}416 = 4.0 \\times 10^4$ \u2014 forty thousand vesicles DOUBLE the surface.',
        'And the adding counter: $4.0 \\times 10^4 / 2 = 2.0 \\times 10^4$ \u2014 twenty thousand vesicles ADD one full surface.',
        'Check the square law: areas go as $r^2$, and $(10^4/50)^2 = 200^2 = 4.0 \\times 10^4$ \u2014 the same forty thousand from the other side.',
        'Hence one vesicle adds 31,416 nm\u00b2; 40,000 double the surface; 20,000 add one full surface \u2014 and retrieving what is delivered keeps the ledger closed.',
      ],
      answer: 'A_v = 31,416 nm\u00b2; A_c = 1.257 \u00d7 10\u2079 nm\u00b2; 40,000 vesicles double the surface; 20,000 add one full surface; retrieval matches delivery',
    },
    { kind: 'formula', name: 'Vesicle surface area', latex: 'A = 4\\pi r^2', note: 'The skin of a spherical vesicle of radius r; r = 50 nm gives 31,416 nm\u00b2 \u2014 the patch every exocytosis adds and every endocytosis retrieves.' },
    { kind: 'formula', name: 'Vesicle volume', latex: 'V = \\tfrac{4}{3}\\pi r^3', note: 'The cargo space of a spherical vesicle; r = 50 nm gives 5.24 \u00d7 10\u2075 nm\u00b3 \u2014 about 94 LDL parcels per vesicle.' },
    { kind: 'formula', name: 'The balance counters', latex: '\\frac{A_{cell}}{A_{vesicle}} = 4.0 \\times 10^4 \\;\\Rightarrow\\; 2.0 \\times 10^4 \\text{ adds one surface}', note: '40,000 vesicles double the surface; 20,000 add one full surface\u2019s worth; the surface stays constant because retrieval matches delivery.' },
    { kind: 'formula', name: 'The FH ratio', latex: '\\frac{700}{120} \\approx 5.8', note: 'Untreated familial hypercholesterolemia against normal LDL \u2014 framed honestly as about 6x, never as an exact six.' },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the surface never balloons',
      text: 'The counters make the balance law vivid. If a secretory cell shipped 40,000 vesicles and retrieved nothing, its surface would DOUBLE in one episode — a catastrophically different cell. Living cells avoid the catastrophe because the two streams run as a pair: for every vesicle that fuses, a vesicle is pinched back somewhere else on the surface. The 20,000/40,000 counters are therefore not just growth arithmetic; they are the per-second traffic of the balanced cell, and membrane recycling — the lesson\u2019s last concept — is the law\u2019s name in the literature.',
    },

    /* ================================================================ */
    /* 6. the volume honesty                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Volume Honesty: Why Carriers Cannot Do Bulk' },
    {
      kind: 'para',
      text: 'One question is left hanging from the opening: WHY can no channel or carrier price the lump? The answer is a volume division, and it is the lesson\u2019s priced aside. The vesicle\u2019s cargo space and the LDL parcel\u2019s cargo space are both spheres, so the comparison reduces to cubing a ratio of diameters.',
    },
    {
      kind: 'derivation',
      title: 'The volume honesty: one vesicle against one LDL parcel',
      statement: 'A 50 nm-radius vesicle encloses $(4/3)\\pi r^3$ of cargo space; the LDL parcel is ~22 nm across (r = 11 nm). How many LDL volumes fit inside one vesicle?',
      steps: [
        {
          label: 'The vesicle volume',
          formula: 'V_v = \\tfrac{4}{3}\\pi \\times 50^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3',
          explanation: 'Cubing the radius multiplies by 125,000: one vesicle holds 5.24 \u00d7 10\u2075 nm\u00b3 of cargo space.',
        },
        {
          label: 'The parcel volume',
          formula: 'V_{LDL} = \\tfrac{4}{3}\\pi \\times 11^3 \\approx 5.58 \\times 10^3\\ \\text{nm}^3',
          explanation: 'The 22 nm LDL parcel holds 5.58 \u00d7 10\u00b3 nm\u00b3.',
        },
        {
          label: 'The swallow ratio',
          formula: '\\frac{V_v}{V_{LDL}} = \\frac{5.24 \\times 10^5}{5.58 \\times 10^3} \\approx 93.9',
          explanation: 'One vesicle\u2019s sip swallows the volume of about 94 LDL parcels \u2014 the honest arithmetic behind the phrase \u201cbulk transport\u201d.',
        },
        {
          label: 'The cube-law check',
          formula: '\\left(\\frac{100}{22}\\right)^3 \\approx 4.545^3 \\approx 93.9',
          explanation: 'Volumes scale as the cube of the diameter, so (100/22)\u00b3 confirms the same ninety-four \u2014 two routes, one verdict.',
        },
        {
          label: 'The cell-scale honesty',
          formula: '\\left(\\frac{10^4}{50}\\right)^3 = 200^3 = 8 \\times 10^6',
          explanation: 'The 10 \u03bcm cell could swallow eight million vesicle-volumes whole \u2014 a scale of freight no molecule-by-molecule carrier can ever price.',
        },
      ],
      result: '$V_v = 5.24 \\times 10^5\\ \\text{nm}^3$, $V_{LDL} = 5.58 \\times 10^3\\ \\text{nm}^3$, ratio $\\approx 94$ \u2014 one vesicle swallows ~94 LDL volumes; the cell encloses $8 \\times 10^6$ vesicle-volumes.',
    },
    {
      kind: 'example',
      title: 'The volume comparison — how many LDL parcels fit in one vesicle',
      steps: [
        'Sol. Two spheres, one division \u2014 then the verdict for bulk transport.',
        'Take the vesicle: $V_v = (4/3)\\pi \\times 50^3 = 523{,}598.78\\ \\text{nm}^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3$.',
        'Take the parcel: $V_{LDL} = (4/3)\\pi \\times 11^3 = 5{,}575.28\\ \\text{nm}^3 \\approx 5.58 \\times 10^3\\ \\text{nm}^3$.',
        'Now the ratio: $523{,}598.78 / 5{,}575.28 = 93.9$ \u2014 about 94 LDL volumes inside one vesicle.',
        'Check by the cube law: diameters 100 nm against 22 nm give $(100/22)^3 \\approx 93.9$ \u2014 the same ninety-four.',
        'Hence the vesicle swallows ~94 LDL volumes (5.24 \u00d7 10\u2075 against 5.58 \u00d7 10\u00b3 nm\u00b3) \u2014 the lump moves by vesicle, never by carrier.',
      ],
      answer: 'V_vesicle = 5.24 \u00d7 10\u2075 nm\u00b3; V_LDL = 5.58 \u00d7 10\u00b3 nm\u00b3; ratio 93.9 \u2014 ~94 LDL volumes per vesicle',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Carriers price molecules; vesicles swallow lumps',
      text: 'Put the three lessons\u2019 rates in one line. A fast carrier turns over perhaps 10\u2074 molecules per second, one molecule per turn. A vesicle fuses in milliseconds and delivers ~94 LDL volumes \u2014 or a bacterium, or a droplet \u2014 in ONE event. And at the cell scale the vesicle itself is dwarfed: the 10 \u03bcm cell encloses 8 \u00d7 10\u2076 vesicle-volumes. The honest conclusion is not that vesicles are merely faster; it is that they operate in a different SIZE CLASS entirely. Channels and carriers price the molecule; bulk transport prices the lump.',
    },

    /* ================================================================ */
    /* 7. the chapter synthesis                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Chapter\u2019s Synthesis: Four Lessons, One Membrane' },
    {
      kind: 'para',
      text: 'Chapter 3 is now complete, and Figure 4 gathers all four lessons onto the one membrane they share. Lesson 3.1 built the barrier — the bilayer sea itself, 7–10 nm of fluid mosaic. Lesson 3.2 filled it with the free movement: channels, aquaporins, GLUT carriers — the swimmers that ride gradients for nothing. Lesson 3.3 added the paid movement: the pumps that spend ATP to build gradients and the cotransporters that spend those gradients. And lesson 3.4 moved the lump: the clathrin pit budding inward and the secretory vesicle fusing outward — the freight lane that carries what no gate can price. Every arrow in the panorama is a mechanism you have now walked, labelled with its lesson number.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the chapter panorama: one bilayer carrying every mechanism of chapter 3, each labelled with its lesson number — the bilayer barrier itself (3.1); the channel, aquaporin and GLUT of the free movement (3.2); the ATP-spending pump of the paid movement (3.3); and the two bulk lanes, the clathrin pit budding IN and the secretory vesicle fusing OUT (3.4) — with the verdict that channels and carriers price molecules while vesicles move the lump.',
      svg: cell3DFig4({ aria: 'The chapter panorama: one bilayer carrying the barrier itself labelled 3.1, a channel and aquaporin and GLUT labelled 3.2 for free movement, the ATP spending pump labelled 3.3 for paid movement, and two bulk lanes labelled 3.4, the clathrin pit budding inward and the secretory vesicle fusing outward, with the verdict that channels and carriers price molecules while vesicles move the lump.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One membrane, four economies',
      text: 'The panorama teaches the chapter\u2019s deepest habit of mind: the SAME bilayer plays every role. It is the barrier (3.1), the selective gate (3.2), the battery the pumps charge (3.3), and the freight container itself (3.4). Bulk transport closes the chapter because it is the one mechanism that consumes the membrane as its instrument — and the area ledger is the bookkeeping that keeps the instrument whole: what exocytosis adds, endocytosis retrieves, and the surface stays constant.',
    },

    /* ================================================================ */
    /* 8. the pinned register + exam corner                             */
    /* ================================================================ */
    {
      kind: 'table',
      caption: 'The lesson\u2019s pinned numbers — every value engine-verified in v-cell304.ts; learn the table as the examination\u2019s one-page register.',
      head: ['The census', 'The value', 'The claim it carries'],
      rows: [
        ['Vesicle wall (r = 50 nm)', '4\u03c0r\u00b2 = 31,416 nm\u00b2', 'the patch one fusion adds or retrieves'],
        ['Cell surface (r = 10\u2074 nm)', '1.257 \u00d7 10\u2079 nm\u00b2', 'the book the ledger keeps'],
        ['Doubling counter', '~40,000 vesicles', 'fusions to DOUBLE the surface'],
        ['Adding counter', '~20,000 vesicles', 'fusions to ADD one full surface\u2019s worth'],
        ['Vesicle volume', '5.24 \u00d7 10\u2075 nm\u00b3', 'the cargo space of one 50 nm vesicle'],
        ['LDL volume (22 nm across)', '5.58 \u00d7 10\u00b3 nm\u00b3', 'the parcel\u2019s cargo space'],
        ['The swallow ratio', '~94', 'LDL volumes inside one vesicle'],
        ['Untreated FH audit', '700/120 = 5.83', 'about 6x normal LDL'],
        ['Coated-vesicle cage', '50\u2013100 nm, 75 the instance', 'the clathrin cage band'],
        ['Synaptic vesicle fill', '5,000\u201310,000, mid 7,500', 'transmitter molecules per ~50 nm vesicle'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson is asked',
      text: 'NEET Unit III: endocytosis and exocytosis are direct NCERT lines — \u201cAmoeba obtains its food by phagocytosis\u201d is a quotable definition, and the three-way phagocytosis/pinocytosis/receptor-mediated split plus the two secretion registers are one-mark taps. IB and A-Level biology ask the LDL cycle as an annotated-diagram question: pit, cage, uncoating, lysosome, recycling \u2014 five stations, five marks. AP Biology prices the specificity economy: why receptor-mediated uptake concentrates cargo. MCAT passages love the cholesterol story end to end \u2014 the 22 nm parcel, the defective receptor, the ~6x untreated LDL level \u2014 and expect the balance law\u2019s counter-logic (delivery minus retrieval) to be applied to unfamiliar vesicle sizes.',
    },

    /* ================================================================ */
    /* 9. quiz                                                          */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself' },
    {
      kind: 'quiz',
      title: 'Endocytosis and Exocytosis \u2014 five quick checks',
      items: [
        {
          q: 'Amoeba surrounds a food particle with pseudopodia, encloses it in a vacuole, and the vacuole later meets a lysosome. The process is:',
          options: [
            'phagocytosis \u2014 the cell EATS: pseudopodia wrap the solid particle into a food vacuole that fuses with a lysosome',
            'pinocytosis \u2014 the cell DRINKS: droplets of extracellular fluid are sipped into small unspecific vesicles',
            'receptor-mediated endocytosis \u2014 receptors in clathrin-coated pits dock one specific cargo',
            'exocytosis \u2014 a secretory vesicle fuses with the plasma membrane and spills its cargo',
            'osmosis \u2014 water crosses the membrane down its water potential',
          ],
          answer: 0,
          explain: 'Pseudopodia wrapping a SOLID particle into a food vacuole that meets a lysosome is the definition of phagocytosis \u2014 the first option. Option B is pinocytosis, the drinking of fluid droplets, not the engulfing of solids. Option C requires specific receptors docking a parcel; the Amoeba\u2019s meal is not receptor-docked. Option D ships cargo OUT. Option E is water movement, a 3.2 mechanism with no vesicle at all.',
        },
        {
          q: 'The clathrin triskelion \u2014 the building block that cages a coated pit \u2014 is built from:',
          options: [
            'a single heavy chain with no light partner',
            'three heavy chains plus three light chains \u2014 a six-chain pinwheel',
            'two heavy chains plus two light chains',
            'nine heavy chains, one per cage vertex',
            'protein-free lipid scaffolds assembled by the bilayer alone',
          ],
          answer: 1,
          explain: 'One triskelion = three heavy chains + three light chains, a six-chain pinwheel \u2014 the second option. Option A drops the light chains. Option C halves both counts. Option D confuses the triskelion with the many-vertex cage it helps build. Option E denies the protein coat entirely \u2014 clathrin IS the coat, which is what the name clathrin-coated prices.',
        },
        {
          q: 'After an LDL-coated vesicle sheds its clathrin coat, where does the cargo go next?',
          options: [
            'the nucleus, where LDL switches the cholesterol genes on directly',
            'the Golgi, which repackages LDL for a second export round',
            'the lysosome, whose acid hydrolases release the cholesterol while the receptor returns to the surface',
            'the mitochondrion, which oxidises LDL whole for ATP',
            'back out through a channel, LDL crossing the bilayer molecule by molecule',
          ],
          answer: 2,
          explain: 'Uncoating hands the vesicle to the endosome\u2013lysosome line: the pH 4.5\u20135.0 acid bath releases the cholesterol, and the receptor RECYCLES to the surface \u2014 the third option. Option A invents nuclear import of LDL. Option B sends the cargo to the wrong address and re-exports it. Option C burns what the cell imports in order to store. Option D is impossible: a 22 nm particle cannot pass a channel \u2014 that is what vesicles are for.',
        },
        {
          q: 'A 50 nm-radius vesicle carries 31,416 nm\u00b2 of membrane; a 10 \u03bcm-radius cell (r = 10\u2074 nm) carries 1.257 \u00d7 10\u2079 nm\u00b2. How many such vesicles ADD one full surface by exocytosis?',
          options: [
            'about 2,000',
            'about 4,000',
            'about 10,000',
            'about 40,000 \u2014 the doubling count itself',
            'about 20,000 \u2014 half the 40,000 doubling count',
          ],
          answer: 4,
          explain: 'The ledger: 1.257 \u00d7 10\u2079 / 31,416 = 40,000, so 40,000 vesicles DOUBLE the surface and HALF of that \u2014 about 20,000 \u2014 is the ADD counter: the fifth option. Option D quotes the doubling counter, not the adding counter. Options A\u2013C undercount by factors of five to twenty \u2014 the square law (areas go as r\u00b2, and 200\u00b2 = 40,000) sets the arithmetic, not intuition.',
        },
        {
          q: 'In untreated familial hypercholesterolemia the LDL receptor is defective. Blood LDL runs roughly:',
          options: [
            'unchanged \u2014 cholesterol enters cells by diffusion, no receptor needed',
            'about six times normal \u2014 near 700 mg/dL against the normal near 120',
            'about half normal \u2014 the cell compensates by making more receptors',
            'zero \u2014 without the receptor the liver cannot make LDL at all',
            'about ten times normal \u2014 near 1,200 mg/dL against 120',
          ],
          answer: 1,
          explain: 'With the receptor defective the 22 nm parcel cannot dock: receptor-mediated uptake stalls and blood LDL climbs to about six times normal \u2014 near 700 mg/dL against the normal near 120, since 700/120 = 5.83: the second option. Option A denies the receptor\u2019s job. Option C inverts the defect \u2014 the liver makes LDL fine; it simply cannot RETRIEVE it. Options D and E misprice the arithmetic: LDL is still made, and 1,200 would be tenfold, not the measured untreated level.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises — 15 questions, L1..L6 = 2/3/3/3/2/2               */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'Endocytosis and Exocytosis \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The taxonomy match. Name the three endocytoses, pair each with its craft (the wrap, the sip, the parcel service), and state the two registers of exocytosis.',
              solution: [
                'Sol. Walk Figure 1\u2019s three panels in order, then cross to the shipping side.',
                'Take the wrap: PHAGOCYTOSIS is cell eating \u2014 pseudopodia wrap a solid particle into a food vacuole that meets a lysosome; the Amoeba\u2019s craft and the macrophage\u2019s immune craft.',
                'Now the sip: PINOCYTOSIS is cell drinking \u2014 small droplets of extracellular fluid, with their solutes, cupped into tiny pinosomes; the small unspecific sip.',
                'Now the parcel: RECEPTOR-MEDIATED endocytosis docks a specific ligand on its receptor in a clathrin-coated pit and buds a coated vesicle carrying only the signed-for cargo.',
                'And the shipping side: exocytosis runs in two registers \u2014 REGULATED secretion (insulin on demand) and CONSTITUTIVE secretion (the membrane\u2019s constant renewal).',
                'Hence phagocytosis = eating (the wrap), pinocytosis = drinking (the sip), receptor-mediated = the parcel service; exocytosis = regulated + constitutive.',
              ],
              answer: 'phagocytosis = eating (the wrap); pinocytosis = drinking (the sip); receptor-mediated endocytosis = the parcel service; exocytosis = regulated + constitutive',
            },
            {
              q: 'The vesicle\u2019s skin. A transport vesicle is a sphere of radius 50 nm. Compute the membrane its wall carries (A = 4\u03c0r\u00b2) and state the result to two significant figures.',
              solution: [
                'Sol. One formula, one substitution, one rounding.',
                'Take the formula: the skin of a sphere is $A = 4\\pi r^2$, with $r = 50$ nm.',
                'Now substitute: $A = 4\\pi \\times 50^2 = 4\\pi \\times 2{,}500 = 10{,}000\\pi$.',
                'So the value: $10{,}000\\pi = 31{,}415.93\\ \\text{nm}^2 \\approx 31{,}416\\ \\text{nm}^2$ \u2014 about $3.14 \\times 10^4\\ \\text{nm}^2$ at two significant figures.',
                'Read it: this patch is the unit of the area ledger \u2014 every exocytosis ADDS one such patch, every endocytosis RETRIEVES one.',
                'Hence a 50 nm-radius vesicle carries 31,416 nm\u00b2 (about 3.14 \u00d7 10\u2074 nm\u00b2) of membrane.',
              ],
              answer: '31,416 nm\u00b2 (about 3.14 \u00d7 10\u2074 nm\u00b2 of membrane per 50 nm vesicle)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The cell\u2019s surface. An epithelial cell is modelled as a sphere of radius 10 \u03bcm = 10\u2074 nm. Compute its surface area in nm\u00b2 and in scientific form.',
              solution: [
                'Sol. The same sphere formula at a thousand times the radius.',
                'Take the formula: $A = 4\\pi r^2$, with $r = 10^4$ nm.',
                'Now substitute: $A = 4\\pi \\times (10^4)^2 = 4\\pi \\times 10^8$.',
                'So the value: $4\\pi \\times 10^8 = 1.2566 \\times 10^9\\ \\text{nm}^2 \\approx 1.257 \\times 10^9\\ \\text{nm}^2$.',
                'Check the scale: a thousandfold radius gives a millionfold (10\u2076) area \u2014 the square law of 3.1\u2019s geometry.',
                'Hence the 10 \u03bcm cell carries 1.257 \u00d7 10\u2079 nm\u00b2 of surface.',
              ],
              answer: '1.257 \u00d7 10\u2079 nm\u00b2 (1.2566 \u00d7 10\u2079 nm\u00b2 exactly, to four decimals)',
            },
            {
              q: 'The doubling counter. Using the vesicle patch (31,416 nm\u00b2) and the cell surface (1.257 \u00d7 10\u2079 nm\u00b2), compute how many 50 nm vesicles must fuse with the plasma membrane to DOUBLE the cell\u2019s surface.',
              solution: [
                'Sol. One division \u2014 then the verdict.',
                'Now the ratio: $1.257 \\times 10^9 / 31{,}416 = 40{,}000$ (the exact value 1.2566 \u00d7 10\u2079 / 31,415.93 = 40,000.0).',
                'So 40,000 vesicle patches equal ONE complete cell surface \u2014 supplying one extra full surface takes the surface from 1\u00d7 to 2\u00d7.',
                'Check the square law: $(10^4/50)^2 = 200^2 = 40{,}000$ \u2014 the same count from the radii alone.',
                'Hence about 40,000 vesicles DOUBLE the cell\u2019s surface.',
              ],
              figures: [
                {
                  caption: 'The area ledger counters as bars: the cell surface (1.257 \u00d7 10\u2079 nm\u00b2 = one full surface), the 20,000-vesicle ADD row, the 40,000-vesicle DOUBLE row, and the one-vesicle sliver \u2014 31,416 nm\u00b2 = 1/40,000 of the surface (2 px drawn).',
                  svg: cell3DS1({ aria: 'Three bars for the area ledger: the full cell surface bar at 1.257 times 10 to the 9 square nanometres, the 20,000 vesicle row labelled one full surface, the 40,000 vesicle row labelled double the surface, and a 2 pixel sliver labelled one vesicle at 31,416 square nanometres, one forty thousandth of the surface.' }),
                },
              ],
              answer: 'about 40,000 vesicles \u2014 one full extra surface\u2019s worth, which doubles the surface',
            },
            {
              q: 'The adding counter. From the same ledger, state how many 50 nm vesicles the pinned register quotes to ADD one full surface\u2019s worth, and what the balance law requires of retrieval.',
              solution: [
                'Sol. Halve the doubling counter, then close the ledger.',
                'Now the half-count: $40{,}000 / 2 = 20{,}000$ \u2014 the pinned ADD counter of the area ledger.',
                'So 20,000 vesicles ADD one full surface\u2019s worth in the balanced register, where every delivery is answered by a retrieval.',
                'Read the balance law: exocytosis ADDS 31,416 nm\u00b2 per event and endocytosis RETRIEVES it \u2014 the surface stays constant because retrieval matches delivery.',
                'Hence 20,000 vesicles add one full surface\u2019s worth, and the same traffic retrieved keeps the surface constant.',
              ],
              answer: '20,000 vesicles ADD one full surface\u2019s worth; retrieval must match delivery for the surface to stay constant',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The vesicle\u2019s cargo space. Compute the volume a 50 nm-radius vesicle encloses (V = (4/3)\u03c0r\u00b3), in nm\u00b3 and in scientific form.',
              solution: [
                'Sol. One formula, one cubing, one rounding.',
                'Take the formula: $V = (4/3)\\pi r^3$, with $r = 50$ nm.',
                'Now the cube: $50^3 = 125{,}000$, so $V = (4/3)\\pi \\times 125{,}000$.',
                'So the value: $V = 523{,}598.78\\ \\text{nm}^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3$.',
                'Read it: this is the cargo space that makes bulk transport possible \u2014 the swallow ratio\u2019s numerator.',
                'Hence the vesicle encloses 5.24 \u00d7 10\u2075 nm\u00b3 (523,598.78 nm\u00b3 exactly to two decimals).',
              ],
              answer: '5.24 \u00d7 10\u2075 nm\u00b3 (523,598.78 nm\u00b3)',
            },
            {
              q: 'The swallow ratio. The LDL particle is ~22 nm across (r = 11 nm). Compute its volume, then how many LDL volumes fit inside one 50 nm-radius vesicle.',
              solution: [
                'Sol. Two spheres, one division \u2014 the volume honesty\u2019s whole arithmetic.',
                'Now the parcel: $V_{LDL} = (4/3)\\pi \\times 11^3 = (4/3)\\pi \\times 1{,}331 = 5{,}575.28\\ \\text{nm}^3 \\approx 5.58 \\times 10^3\\ \\text{nm}^3$.',
                'And the vesicle: $V_v = 523{,}598.78\\ \\text{nm}^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3$ (the L3 computation above).',
                'So the ratio: $523{,}598.78 / 5{,}575.28 = 93.9$ \u2014 about 94 LDL volumes per vesicle.',
                'Check the cube law: $(100/22)^3 \\approx 93.9$ \u2014 the same ninety-four from the diameters.',
                'Hence the LDL holds 5.58 \u00d7 10\u00b3 nm\u00b3 and the vesicle swallows ~94 LDL volumes.',
              ],
              figures: [
                {
                  caption: 'The volume comparison bars: the vesicle\u2019s 5.24 \u00d7 10\u2075 nm\u00b3 as the full bar, the LDL\u2019s 5.58 \u00d7 10\u00b3 nm\u00b3 as a 7 px sliver (truly 1/94), and the verdict \u2014 one vesicle swallows ~94 LDL volumes.',
                  svg: cell3DS3({ aria: 'Two bars for the volume comparison: the 50 nm vesicle volume 5.24 times 10 to the 5 cubic nanometres as the full green bar, the 22 nm LDL volume 5.58 times 10 to the 3 cubic nanometres as a thin orange sliver drawn 7 pixels, and a verdict band reading one vesicle swallows about 94 LDL volumes.' }),
                },
              ],
              answer: 'V_LDL = 5.58 \u00d7 10\u00b3 nm\u00b3; the vesicle swallows ~94 LDL volumes',
            },
            {
              q: 'The coated-vesicle audit. The clathrin cage band is 50\u2013100 nm across; the lesson\u2019s instance is 75 nm. (a) Its radius. (b) The membrane area of its own wall (A = 4\u03c0r\u00b2) to the nearest whole nm\u00b2. (c) The chain census of one triskelion.',
              solution: [
                'Sol. Halve the diameter, square it, and count the pinwheel.',
                'Now (a): the 75 nm cage has radius $r = 75/2 = 37.5$ nm.',
                'So (b): $A = 4\\pi \\times 37.5^2 = 4\\pi \\times 1{,}406.25 = 17{,}671.46 \\approx 17{,}671\\ \\text{nm}^2$ of membrane per coated vesicle.',
                'And (c): one clathrin triskelion carries 3 heavy + 3 light = 6 chains \u2014 the six-chain pinwheel that interlocks into the cage.',
                'Compare: the cage wall (17,671 nm\u00b2) is about half the workhorse vesicle\u2019s 31,416 nm\u00b2 patch \u2014 coating costs membrane too.',
                'Hence (a) 37.5 nm; (b) about 17,671 nm\u00b2; (c) 6 chains \u2014 3 heavy + 3 light.',
              ],
              answer: '(a) 37.5 nm; (b) 17,671 nm\u00b2 (17,671.46 exactly); (c) 6 chains \u2014 3 heavy + 3 light',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The FH audit. Untreated familial hypercholesterolemia runs LDL near 700 mg/dL; normal runs near 120. Compute the ratio, frame it as the examinations do, and name the defective molecule and the Nobel year.',
              solution: [
                'Sol. One division, one honest framing, one attribution.',
                'Now the ratio: $700 / 120 = 5.8333 \\approx 5.83$ at two decimals.',
                'So the framing: the measured 5.83 is quoted as ABOUT SIX TIMES normal \u2014 the honest prose form, never an exact six.',
                'And the cause: the DEFECT is the LDL receptor \u2014 the parcel is normal, the door is broken \u2014 discovered by Brown & Goldstein, the 1985 Nobel.',
                'Hence 5.83 (about 6x normal); the LDL receptor is defective; Brown & Goldstein, Nobel 1985.',
              ],
              answer: '5.83 (about 6x normal); the LDL receptor is defective; Brown & Goldstein, the 1985 Nobel',
            },
            {
              q: 'The LDL cycle in order. Put the five stations of the LDL receptor cycle in order and name the molecular actor at each stop.',
              solution: [
                'Sol. Walk Figure 2\u2019s loop clockwise, one stop per line.',
                'Stop 1: the COATED PIT \u2014 LDL receptors wait clustered in a pit whose cytoplasmic face is painted with clathrin; the 22 nm parcel docks.',
                'Stop 2: the COATED BUD \u2014 the pit deepens and buds inward; triskelions (3 heavy + 3 light each) cage the forming vesicle (50\u2013100 nm band).',
                'Stop 3: UNCOATING \u2014 the clathrin cage is stripped; the naked vesicle carries the cargo inward.',
                'Stop 4: the LYSOSOME RENDEZVOUS \u2014 the pH 4.5\u20135.0 acid bath\u2019s hydrolases free the cholesterol from the parcel.',
                'Stop 5: RECEPTOR RECYCLING \u2014 the receptor returns to the plasma membrane for the next parcel; one receptor, many parcels.',
                'Hence coated pit \u2192 coated bud (triskelion cage) \u2192 uncoating \u2192 lysosome rendezvous \u2192 receptor recycling.',
              ],
              figures: [
                {
                  caption: 'The LDL cycle as a five-stop strip: pit (receptors wait), bud (cage 50\u2013100 nm), uncoat (coat sheds), lysosome (cholesterol freed), return (receptor reused) \u2014 with the recycling arrow closing the loop.',
                  svg: cell3DS2({ aria: 'The LDL cycle as five circles in a row labelled one pit, two bud, three uncoat, four lysosome and five return, with sub labels receptors wait, cage 50 to 100 nm, coat sheds, cholesterol freed and receptor reused, arrows between stops and a dashed recycling arrow back to the first stop.' }),
                },
              ],
              answer: 'coated pit \u2192 coated bud (triskelion cage) \u2192 uncoating \u2192 lysosome rendezvous \u2192 receptor recycling',
            },
            {
              q: 'The transmitter band. A synaptic vesicle is ~50 nm across and carries 5,000\u201310,000 transmitter molecules. Compute the honest mid of the band and explain why the band \u2014 not a single number \u2014 is the honest form.',
              solution: [
                'Sol. One midpoint, then the honesty argument.',
                'Now the mid: $(5{,}000 + 10{,}000)/2 = 7{,}500$ \u2014 the exact midpoint of the pinned band.',
                'So 7,500 molecules is the bookkeeping anchor of the register.',
                'Why the band: the fill varies vesicle to vesicle and terminal to terminal \u2014 no single measured count would be honest; the range is the claim the biology supports.',
                'Keep the cross-reference: the calcium trigger that unloads the vesicle belongs to the physiology register; here we price only the ~50 nm hull and its 5,000\u201310,000 dose.',
                'Hence the honest mid is 7,500 molecules, and the band 5,000\u201310,000 is the honest form.',
              ],
              figures: [
                {
                  caption: 'The transmitter fill band on a 0\u201312,000 axis: the 5,000\u201310,000 band shaded, the 7,500 mid ticked in red \u2014 the band, not a point.',
                  svg: cell3DS4({ aria: 'A number axis from 0 to 12,000 with the 5,000 to 10,000 transmitter band shaded, a red tick at 7,500 labelled the honest mid, and a note that the fill varies vesicle to vesicle so the band rather than a point is honest.' }),
                },
              ],
              answer: '7,500 molecules \u2014 the exact mid of the honest 5,000\u201310,000 band',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The balance-law essay. State the membrane-area balance law and defend it with the ledger numbers (31,416 nm\u00b2 per vesicle; 1.257 \u00d7 10\u2079 nm\u00b2 per cell; the 40,000/20,000 counters). What would break if retrieval failed for a day?',
              solution: [
                'Sol. State the law, price both streams, then run the failure thought-experiment.',
                'The law: exocytosis ADDS membrane and endocytosis RETRIEVES it; the surface stays constant because retrieval matches delivery.',
                'Price the unit: each event moves 31,416 nm\u00b2 \u2014 the 50 nm vesicle\u2019s patch.',
                'Price the book: the 10 \u03bcm cell carries 1.257 \u00d7 10\u2079 nm\u00b2, so 40,000 deliveries DOUBLE the surface and 20,000 are the ADD counter of the balanced register.',
                'Run the failure: a day of unretrieved shipping would march the surface toward doubling \u2014 a cell forty thousand fusions fatter, unable to hold its shape or its traffic; living cells avoid this because the two streams run as a pair.',
                'Hence the balance law \u2014 delivery equals retrieval \u2014 is what keeps the surface constant; failed retrieval means unbounded growth.',
              ],
              answer: 'the surface stays constant because retrieval matches delivery \u2014 40,000 deliveries double the surface, 20,000 is the ADD counter; failed retrieval means unbounded growth',
            },
            {
              q: 'The LDL story in five sentences. Retell the parcel\u2019s journey \u2014 the parcel, the pit, the cage, the rendezvous, the return \u2014 and close with the medical consequence and the Nobel year.',
              solution: [
                'Sol. One sentence per station, then the consequence.',
                'The parcel: cholesterol rides a 22 nm LDL sphere whose surface protein is the address label.',
                'The pit: the parcel docks on LDL receptors clustered in a clathrin-coated pit.',
                'The cage: triskelions \u2014 3 heavy + 3 light chains each \u2014 cage the budding vesicle (50\u2013100 nm band, 75 the instance).',
                'The rendezvous: after uncoating, the lysosome\u2019s acid hydrolases free the cholesterol; the RETURN: the receptor recycles to the surface.',
                'The consequence: with the receptor defective (familial hypercholesterolemia), LDL runs 700 against 120 mg/dL \u2014 5.83, about 6x; Brown & Goldstein, the 1985 Nobel.',
                'Hence the five-station cycle plus the 6x consequence \u2014 the lesson\u2019s spine in one chain.',
              ],
              answer: 'the 22 nm parcel rides the coated pit, the triskelion cage, uncoating, the lysosome rendezvous and the recycled receptor; defective receptor \u2192 LDL 5.83, about 6x; Nobel 1985',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The ten-percent design. A membrane engineer wants to add exactly 10% of the cell\u2019s surface by exocytosis, then restore the original area by retrieval. Using the ledger (31,416 nm\u00b2 per vesicle; 1.257 \u00d7 10\u2079 nm\u00b2 per cell), compute both vesicle counts and state the balance condition.',
              solution: [
                'Sol. Ten percent of the book, divided by the patch \u2014 then the restoration.',
                'Now the target: $0.10 \\times 1.257 \\times 10^9 = 1.2566 \\times 10^8\\ \\text{nm}^2$ of new membrane.',
                'So the delivery count: $1.2566 \\times 10^8 / 31{,}416 = 4{,}000$ vesicles \u2014 exactly one tenth of the 40,000 doubling counter.',
                'And the restoration: retrieving 4,000 vesicles\u2019 worth removes the same $1.2566 \\times 10^8\\ \\text{nm}^2$, returning the surface to its original area.',
                'State the balance condition: surface area constant \u21d4 delivery = retrieval, vesicle for vesicle.',
                'Hence 4,000 vesicles to add 10% and 4,000 retrieved to restore \u2014 delivery equals retrieval is the balance condition.',
              ],
              answer: '4,000 vesicles to add 10% of the surface; 4,000 retrieved to restore it \u2014 the balance condition is delivery = retrieval',
            },
            {
              q: 'The volume-honour essay. Why can no carrier protein price the lump? Answer with the volume ledger (5.24 \u00d7 10\u2075 against 5.58 \u00d7 10\u00b3 nm\u00b3; the ~94), the 8 \u00d7 10\u2076 cell-scale honesty, and name the endocytosis class that keeps specificity anyway.',
              solution: [
                'Sol. Price the size classes, then restore the specificity economy.',
                'Take the carrier: it binds ONE molecule per turn \u2014 even at 10\u2074 turns per second it prices molecules, never lumps.',
                'Take the vesicle: one fusion delivers $5.24 \\times 10^5\\ \\text{nm}^3$ against the LDL parcel\u2019s $5.58 \\times 10^3\\ \\text{nm}^3$ \u2014 the swallow ratio 93.9, about 94 volumes in ONE event.',
                'Scale to the cell: the 10 \u03bcm cell encloses $(10^4/50)^3 = 8 \\times 10^6$ vesicle-volumes \u2014 bulk freight at a scale no carrier can touch.',
                'Restore the economy: specificity is not lost \u2014 RECEPTOR-MEDIATED endocytosis signs for each parcel at the coated pit, so bulk uptake keeps a specific address.',
                'Hence carriers price molecules while vesicles swallow lumps (~94 LDL volumes; 8 \u00d7 10\u2076 vesicle-volumes of cell), and receptor-mediated endocytosis keeps the specificity.',
              ],
              answer: 'carriers price molecules; vesicles swallow lumps \u2014 ~94 LDL volumes per vesicle, 8 \u00d7 10\u2076 vesicle-volumes of cell; receptor-mediated endocytosis keeps the specificity',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'membranes-and-transport',
  title: 'Membranes and Transport',
  summary:
    'The boundary’s craft: the fluid-mosaic model — phospholipid bilayer as the sea, proteins as the icebergs with their two orientations, cholesterol as the temperature’s moderator; the selective permeability logic; passive transport’s census (simple diffusion, osmosis with its tonicity arithmetic — hypotonic, isotonic, hypertonic in plant and animal cells; facilitated diffusion through channels and carriers); active transport’s engine (the sodium-potassium pump as the nerve’s battery charger, electrochemical gradients); and bulk transport — endocytosis and exocytosis as the cell’s swallowing and shipping.',
  status: 'complete',
  lessons: [lessonCell301, lessonCell302, lessonCell303, lessonCell304],
}
