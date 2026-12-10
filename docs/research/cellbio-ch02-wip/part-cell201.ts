import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell201.ts — the part file for CELL-BIOLOGY lesson 2.1
 * "The Nucleoid and the Ribosomes" (EXAM-GAP LANE RUN 11, seat cell201,
 * task 11-a2 — the PART-ONLY relaunch: a previous seat died empty, so this
 * file authors the lesson object ONLY; the orchestrator owns the engine).
 *
 * The lesson: inside the E. coli census cell — a rod 0.5 µm wide by 2 µm
 * long, about 0.39 fL by the cylinder model — the two structures that carry
 * the prokaryote's information economy. The nucleoid: the gene region
 * WITHOUT a membrane; 4,639,221 bp of circular chromosome (Blattner et al.
 * 1997, verbatim) stretching to 1,577,335.14 nm ≈ 1.58 mm, folded about 790
 * times by negative supercoiling (DNA gyrase), the nucleoid-associated
 * proteins (HU, IHF, H-NS, Fis) and the classic 50–100 supercoiled loop
 * domains; 4,288 protein-coding genes, 38% unattributed at publication.
 * The 70S ribosome: 70S = 50S + 30S; masses 2.5 = 1.6 + 0.9 MDa (64% / 36%);
 * three rRNAs — 16S 1,542 nt, 23S 2,904 nt, 5S 120 nt, 4,566 nt in all —
 * plus 21 (S1–S21) and 31–34 proteins; rRNA:protein ≈ 65:35 by mass
 * (about 2:1); ~20,000 ribosomes per fast-growing cell, 15,000 at the
 * 60-minute doubling. Then the polysome the missing membrane buys, the
 * inclusion-body storage register (volutin, glycogen, PHB, sulfur granules,
 * gas vacuoles, magnetosomes), and the mesosome told honestly.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by the orchestrator's
 * engine. Palette + helper discipline: vivid warm table only, palette block
 * copied verbatim from the ch.1 exemplar renamed c21, helpers prefixed
 * cell2A so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c21 = {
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
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2A SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r2A = (v: number): number => Math.round(v * 10) / 10

const cell2ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2A(x)}" y="${r2A(y)}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2A(x1)}" y1="${r2A(y1)}" x2="${r2A(x2)}" y2="${r2A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2ADot = (x: number, y: number, color = c21.ink, r = 3.4): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="${r}" fill="${color}"/>`

const cell2ARing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2AEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2A(cx)}" cy="${r2A(cy)}" rx="${r2A(rx)}" ry="${r2A(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2ABlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2APath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2A(x)},${r2A(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell2AArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell2ALine(x1, y1, x2, y2, color, w, dash) + cell2AHead(x2, y2, a, color, 8.5)
}

const cell2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the nucleoid layout: the looped chromosome inside the census   */
/* cell, NAP dots, the gyrase annotation, no membrane anywhere         */
/* ------------------------------------------------------------------ */
const cell2AFig1 = (o: { aria: string }): string => {
  const W = 980, H = 560
  const parts: string[] = []
  parts.push(cell2ATxt(490, 28, 'the nucleoid: one circular chromosome, no membrane, the fold managed by gyrase and hand-tools', 13, c21.ink, 'middle', '700'))
  /* the census cell rod — NO internal boundary drawn, on purpose */
  parts.push(cell2ARect(60, 84, 430, 210, c21.paper, c21.green, 2.8))
  /* ribosome speckles scattered in the cytoplasm around the DNA */
  const rib: Array<[number, number]> = [
    [86, 106], [140, 98], [205, 104], [272, 100], [338, 106], [404, 100], [458, 112],
    [92, 268], [158, 276], [226, 270], [296, 276], [362, 268], [428, 274], [466, 258],
    [76, 180], [470, 190],
  ]
  for (const [rx, ry] of rib) parts.push(cell2ADot(rx, ry, c21.faint, 2.6))
  /* the looped chromosome — a wandering backbone of supercoiled loops */
  parts.push(cell2APath('M 92 185 Q 135 128 182 162 Q 226 194 268 168 Q 312 140 356 172 Q 398 200 442 172', c21.teal, 3))
  const loops: Array<[number, number, number, number]> = [
    [142, 152, 24, 17], [212, 148, 26, 18], [282, 158, 25, 17], [352, 152, 26, 18], [420, 158, 22, 15],
    [178, 208, 22, 15], [248, 212, 25, 16], [318, 208, 24, 15], [388, 206, 22, 14],
  ]
  for (const [lx, ly, lrx, lry] of loops) parts.push(cell2AEllipse(lx, ly, lrx, lry, c21.panel, c21.teal, 2.2))
  /* domain-base ticks: amber pins where loops are constrained */
  const bases: Array<[number, number]> = [[182, 162], [268, 168], [356, 172], [248, 212], [388, 206]]
  for (const [bx, by] of bases) parts.push(cell2ADot(bx, by, c21.amber, 4))
  parts.push(cell2ALine(248, 212, 248, 244, c21.amber, 1.6, '3 3'))
  parts.push(cell2ATxt(248, 258, 'domain bases: each loop constrained at its base', 11, c21.amber, 'middle', '700'))
  /* NAP dots — four colours, four jobs */
  parts.push(cell2ADot(150, 136, c21.amber, 4.4))
  parts.push(cell2ADot(230, 130, c21.amber, 4.4))
  parts.push(cell2ADot(340, 136, c21.amber, 4.4))
  parts.push(cell2ADot(196, 192, c21.orange, 4.4))
  parts.push(cell2ADot(306, 190, c21.orange, 4.4))
  parts.push(cell2ADot(408, 190, c21.orange, 4.4))
  parts.push(cell2ADot(262, 140, c21.red, 4.4))
  parts.push(cell2ADot(376, 226, c21.red, 4.4))
  parts.push(cell2ADot(120, 200, c21.mid, 4.4))
  parts.push(cell2ADot(298, 228, c21.mid, 4.4))
  /* gyrase annotation arrow on one loop */
  parts.push(cell2AArrow(398, 142, 428, 162, c21.red, 2.2))
  /* ribosome legend + no-membrane chip under the rod */
  parts.push(cell2ADot(80, 316, c21.faint, 2.6))
  parts.push(cell2ATxt(92, 320, '70S ribosomes in the cytoplasm', 11, c21.tealInk, 'start'))
  parts.push(cell2ARect(270, 304, 220, 30, c21.panel2, c21.red, 2))
  parts.push(cell2ATxt(380, 324, 'NO MEMBRANE AROUND THE DNA', 11.5, c21.red, 'middle', '700'))
  /* right panel: the four annotation cards */
  parts.push(cell2ARect(520, 84, 420, 74, c21.panel2, c21.red, 2))
  parts.push(cell2ATxt(730, 108, 'THE DEFINING NEGATIVE', 12, c21.red, 'middle', '700'))
  parts.push(cell2ATxt(730, 130, 'the gene region lies bare in the cytoplasm —', 12, c21.ink))
  parts.push(cell2ATxt(730, 148, 'no nuclear membrane, no envelope (NCERT: naked)', 12, c21.ink))
  parts.push(cell2ARect(520, 168, 420, 84, c21.panel, c21.amber, 2))
  parts.push(cell2ATxt(730, 192, 'THE MOTOR: DNA GYRASE', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(730, 214, 'pumps in negative supercoiling — underwinds the helix', 12, c21.ink))
  parts.push(cell2ATxt(730, 234, 'stored strain that helps strand separation', 12, c21.tealInk))
  parts.push(cell2ARect(520, 262, 420, 118, c21.panel, c21.green, 2))
  parts.push(cell2ATxt(730, 286, 'THE HAND-TOOLS: NAPS', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ADot(548, 310, c21.amber, 4.4))
  parts.push(cell2ATxt(562, 314, 'HU — the abundant general bender', 11.5, c21.ink, 'start'))
  parts.push(cell2ADot(548, 330, c21.orange, 4.4))
  parts.push(cell2ATxt(562, 334, 'IHF — the sequence-specific kinker', 11.5, c21.ink, 'start'))
  parts.push(cell2ADot(548, 350, c21.red, 4.4))
  parts.push(cell2ATxt(562, 354, 'H-NS — the bridging silencer', 11.5, c21.ink, 'start'))
  parts.push(cell2ADot(770, 310, c21.mid, 4.4))
  parts.push(cell2ATxt(784, 314, 'Fis — the growth-phase shifter', 11.5, c21.ink, 'start'))
  parts.push(cell2ADot(770, 330, c21.teal, 3.4))
  parts.push(cell2ATxt(784, 334, 'amber pins: domain bases', 11.5, c21.tealInk, 'start'))
  parts.push(cell2ARect(520, 390, 420, 84, c21.panel2, c21.orange, 2))
  parts.push(cell2ATxt(730, 414, 'THE ARCHITECTURE', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(730, 436, 'classic model: 50–100 supercoiled loop domains —', 12, c21.ink))
  parts.push(cell2ATxt(730, 456, 'a nick relaxes only its own loop, not the whole fold', 12, c21.tealInk))
  /* bottom band: the genome spine */
  parts.push(cell2ARect(60, 452, 430, 78, c21.panel, c21.amber, 2))
  parts.push(cell2ATxt(275, 478, 'THE GENOME SPINE', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(275, 500, '4,639,221 bp × 0.34 nm/bp = 1,577,335.14 nm ≈ 1.58 mm', 12, c21.orange, 'middle', '700'))
  parts.push(cell2ATxt(275, 520, 'folded about 790 times (788.7) into the 2-µm cell', 12, c21.tealInk))
  parts.push(cell2ATxt(490, 548, '4,288 protein-coding genes — 38% with no attributed function at publication (Blattner et al. 1997, verbatim)', 12, c21.teal, 'middle', '700'))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the 70S ribosome anatomy: two subunits drawn, the mass ledger  */
/* bars (64/36 subunits, 65/35 rRNA:protein), the rRNA census chips    */
/* ------------------------------------------------------------------ */
const cell2AFig2 = (o: { aria: string }): string => {
  const W = 980, H = 560
  const parts: string[] = []
  parts.push(cell2ATxt(490, 28, 'the 70S ribosome, weighed: two subunits whose masses add, one RNA-dominated machine', 13, c21.ink, 'middle', '700'))
  /* the ribosome drawn to scale-ish: 50S dome on a 30S body */
  parts.push(cell2APath('M 150 210 Q 150 120 250 120 Q 350 120 350 210 Q 350 232 322 238 L 178 238 Q 150 232 150 210', c21.green, 3))
  parts.push(cell2AEllipse(250, 178, 92, 50, c21.panel, c21.green, 2.4))
  parts.push(cell2ATxt(250, 158, '50S', 16, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(250, 180, 'large subunit', 11.5, c21.tealInk))
  parts.push(cell2ATxt(250, 198, '23S + 5S rRNA · 31–34 proteins', 11, c21.tealInk))
  parts.push(cell2ALine(178, 238, 322, 238, c21.amber, 2.4))
  parts.push(cell2ATxt(338, 258, 'the interface: decoding meets chemistry', 10.5, c21.amber, 'start'))
  parts.push(cell2APath('M 186 262 Q 186 262 190 296 Q 196 342 250 342 Q 304 342 310 296 Q 314 262 314 262 Q 314 252 296 250 L 204 250 Q 186 252 186 262', c21.orange, 3))
  parts.push(cell2AEllipse(250, 296, 64, 38, c21.panel2, c21.orange, 2.4))
  parts.push(cell2ATxt(250, 292, '30S', 14, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(250, 310, 'small subunit · 16S + 21 proteins', 10.5, c21.tealInk))
  parts.push(cell2ARect(150, 366, 200, 30, c21.panel, c21.ink, 2))
  parts.push(cell2ATxt(250, 386, '70S monosome · 2.5 MDa', 12.5, c21.ink, 'middle', '700'))
  /* mass bars right side */
  const bx = 540, bw = 380
  parts.push(cell2ATxt(bx + bw / 2, 72, 'the mass ledger: the subunits add exactly', 12.5, c21.ink, 'middle', '700'))
  /* bar 1: subunits 64/36 */
  const w1 = bw * 0.64
  parts.push(cell2ABlock(bx, 84, w1, 34, c21.panel, c21.green, 2))
  parts.push(cell2ABlock(bx + w1, 84, bw - w1, 34, c21.panel2, c21.orange, 2))
  parts.push(cell2ATxt(bx + w1 / 2, 106, '50S · 1.6 MDa · 64%', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + w1 + (bw - w1) / 2, 106, '30S · 0.9 MDa · 36%', 11, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + bw / 2, 136, '1.6 + 0.9 = 2.5 MDa — masses add; S values famously do not', 11.5, c21.tealInk))
  /* bar 2: composition 65/35 */
  parts.push(cell2ATxt(bx + bw / 2, 172, 'the composition: RNA machine, protein scaffolding', 12.5, c21.ink, 'middle', '700'))
  const w2 = bw * 0.65
  parts.push(cell2ABlock(bx, 184, w2, 34, c21.panel, c21.teal, 2))
  parts.push(cell2ABlock(bx + w2, 184, bw - w2, 34, c21.panel2, c21.amber, 2))
  parts.push(cell2ATxt(bx + w2 / 2, 206, 'rRNA ≈ 65% (≈ 1.625 MDa)', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + w2 + (bw - w2) / 2, 204, 'protein', 11, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + w2 + (bw - w2) / 2, 218, '≈ 35% (≈ 0.875 MDa)', 9.5, c21.ink, 'middle'))
  parts.push(cell2ATxt(bx + bw / 2, 236, 'rRNA : protein ≈ 65 : 35 by mass — about 2 : 1', 11.5, c21.tealInk))
  /* rRNA census chips */
  parts.push(cell2ARect(520, 262, 420, 148, c21.panel, c21.green, 2))
  parts.push(cell2ATxt(730, 286, 'THE THREE rRNAs — 4,566 nt IN ALL', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(540, 312, '16S · 1,542 nt — the 30S decoder: reads the codon', 12, c21.ink, 'start'))
  parts.push(cell2ATxt(540, 336, '23S · 2,904 nt — the 50S heart: forges every peptide bond', 12, c21.ink, 'start'))
  parts.push(cell2ATxt(540, 360, '5S · 120 nt — the 50S brace: small, structural, essential', 12, c21.ink, 'start'))
  parts.push(cell2ATxt(730, 392, '1,542 + 2,904 + 120 = 4,566 nt', 12.5, c21.orange, 'middle', '700'))
  /* protein census chips */
  parts.push(cell2ARect(520, 420, 420, 84, c21.panel2, c21.amber, 2))
  parts.push(cell2ATxt(730, 444, 'THE PROTEIN CENSUS', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(540, 468, '30S: 21 proteins, named S1–S21 (the S family)', 11.5, c21.ink, 'start'))
  parts.push(cell2ATxt(540, 488, '50S: 31–34 proteins (the L family)', 11.5, c21.ink, 'start'))
  parts.push(cell2ATxt(730, 482 + 18, 'the range is honest: counting conventions differ', 10.5, c21.tealInk, 'middle'))
  /* the S trap band */
  parts.push(cell2ARect(60, 420, 430, 110, c21.panel2, c21.red, 2))
  parts.push(cell2ATxt(275, 448, 'THE S-VALUE TRAP, PRE-EMPTED', 12, c21.red, 'middle', '700'))
  parts.push(cell2ATxt(275, 472, 'S = Svedberg units: sedimentation speed, not mass', 12, c21.ink))
  parts.push(cell2ATxt(275, 494, '50S + 30S = 70S — NOT 80 (shape matters, they overlap)', 12, c21.ink))
  parts.push(cell2ATxt(275, 516, 'and 70S is not 70 MDa — the mass is 2.5 MDa', 12, c21.tealInk))
  parts.push(cell2ATxt(490, 548, 'the whole census cell carries about 20,000 of these (about 15,000 at the 60-minute doubling) — next movement', 12, c21.teal, 'middle', '700'))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the polysome train: polymerase still writing, five ribosomes   */
/* already reading, polypeptide chains growing along the train         */
/* ------------------------------------------------------------------ */
const cell2AFig3 = (o: { aria: string }): string => {
  const W = 980, H = 430
  const parts: string[] = []
  parts.push(cell2ATxt(490, 28, 'the polysome: one mRNA, five ribosomes — translation running while transcription still is', 13, c21.ink, 'middle', '700'))
  /* the DNA + polymerase at left */
  parts.push(cell2APath('M 70 150 L 150 150 L 178 138 L 206 150 L 240 150', c21.green, 5))
  parts.push(cell2ATxt(96, 130, 'DNA', 12, c21.green, 'middle', '700'))
  parts.push(cell2AEllipse(224, 150, 26, 20, c21.amber, c21.ink, 2.4))
  parts.push(cell2ATxt(224, 186, 'RNA polymerase', 11, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(224, 202, 'still transcribing', 10.5, c21.tealInk))
  /* the nascent mRNA strand across the panel */
  parts.push(cell2APath('M 250 150 L 910 150', c21.teal, 2.6))
  parts.push(cell2ATxt(880, 136, 'nascent mRNA', 11.5, c21.tealInk, 'middle', '700'))
  parts.push(cell2AArrow(910, 150, 934, 150, c21.teal, 2))
  /* five ribosomes as bead pairs, polypeptide chains growing along the train */
  const xs = [330, 450, 566, 682, 798]
  for (let i = 0; i < 5; i++) {
    const x = xs[i]!
    parts.push(cell2AEllipse(x, 138, 17, 12, c21.panel2, c21.orange, 2.2))
    parts.push(cell2AEllipse(x, 162, 17, 12, c21.panel, c21.green, 2.2))
    const w = 8 + i * 3
    const y1 = 18 + i * 10
    const y2 = 16 + i * 9
    parts.push(cell2APath(`M ${x} 174 q ${w} ${10 + i * 6} 2 ${y1} q ${-w - 2} ${8 + i * 5} -2 ${y2}`, c21.red, 2.2))
    parts.push(cell2ADot(x, 174 + y1 + y2, c21.red, 2.6))
    parts.push(cell2ATxt(x, 108, `ribosome ${i + 1}`, 11, c21.ink, 'middle', '700'))
  }
  parts.push(cell2AArrow(900, 244, 806, 278, c21.amber, 1.8))
  parts.push(cell2ATxt(912, 248, 'longest chain: the first boarder', 10.5, c21.amber, 'end', '700'))
  parts.push(cell2ATxt(912, 264, 'has built the most', 10.5, c21.amber, 'end', '700'))
  parts.push(cell2AArrow(278, 178, 330, 166, c21.amber, 1.8))
  parts.push(cell2ATxt(284, 196, 'ribosome 1 boards while the message is still being written', 11, c21.ink, 'start', '700'))
  /* the consequence band */
  parts.push(cell2ARect(60, 300, 860, 96, c21.panel, c21.amber, 2))
  parts.push(cell2ATxt(490, 330, 'THE COUPLED PIPELINE — the polysome is the missing membrane\u2019s dividend', 12.5, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(490, 354, 'no nuclear membrane → ribosomes meet the message before it is finished → many ribosomes on one mRNA', 12, c21.ink))
  parts.push(cell2ATxt(490, 378, 'one transcript feeds a whole train — the cell\u2019s ~20,000 ribosomes are never queued at a door', 12, c21.tealInk))
  parts.push(cell2ATxt(490, 416, 'a eukaryote\u2019s mRNA must be finished, processed and exported first — the polysome\u2019s immediacy is prokaryote-only', 12, c21.teal, 'middle', '700'))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the inclusion-body gallery inside the census cell              */
/* ------------------------------------------------------------------ */
const cell2AFig4 = (o: { aria: string }): string => {
  const W = 980, H = 540
  const parts: string[] = []
  parts.push(cell2ATxt(490, 28, 'the inclusion-body gallery: the census cell\u2019s storage register, drawn where it lives', 13, c21.ink, 'middle', '700'))
  /* the census cell rod */
  parts.push(cell2ARect(60, 84, 430, 300, c21.paper, c21.green, 2.8))
  parts.push(cell2ATxt(275, 112, 'the census cell — 0.5 × 2 µm, ~0.39 fL', 12, c21.green, 'middle', '700'))
  /* volutin cluster: teal dot cluster */
  const vol: Array<[number, number]> = [[140, 160], [152, 150], [164, 162], [150, 172], [136, 172], [170, 174], [158, 186], [142, 186]]
  for (const [vx, vy] of vol) parts.push(cell2ADot(vx, vy, c21.teal, 4.6))
  /* glycogen speckle: many tiny green dots */
  for (let i = 0; i < 14; i++) {
    const gx = 250 + ((i * 37) % 66)
    const gy = 148 + ((i * 23) % 42)
    parts.push(cell2ADot(gx, gy, c21.green, 2.2))
  }
  /* PHB: two big orange blobs */
  parts.push(cell2AEllipse(372, 162, 26, 18, c21.panel2, c21.orange, 2.4))
  parts.push(cell2AEllipse(404, 178, 20, 14, c21.panel2, c21.orange, 2.4))
  /* sulfur granules: sep-yellow dots */
  parts.push(cell2ADot(140, 250, c21.sep, 5.5))
  parts.push(cell2ADot(162, 262, c21.sep, 5.5))
  parts.push(cell2ADot(148, 276, c21.sep, 5.5))
  /* gas vacuoles: three white spindles */
  parts.push(cell2AEllipse(268, 252, 34, 13, c21.white, c21.tealInk, 2.2))
  parts.push(cell2AEllipse(300, 276, 30, 12, c21.white, c21.tealInk, 2.2))
  parts.push(cell2AEllipse(252, 284, 24, 10, c21.white, c21.tealInk, 2.2))
  /* magnetosome chain: a row of dark diamonds */
  for (let i = 0; i < 6; i++) {
    const mx = 350 + i * 16
    parts.push(`<rect x="${mx - 5}" y="248" width="10" height="10" transform="rotate(45 ${mx} 253)" fill="${c21.ink}"/>`)
  }
  parts.push(cell2ALine(344, 276, 446, 276, c21.amber, 1.6, '3 3'))
  parts.push(cell2ATxt(396, 294, 'one crystal chain', 10.5, c21.amber))
  /* leader arrows to the right panel */
  const rows: Array<[string, string, string]> = [
    ['c21.teal', 'PHOSPHATE GRANULES (VOLUTIN)', 'polyphosphate store — metachromatic: shifts methylene blue toward red'],
    ['c21.green', 'GLYCOGEN GRANULES', 'glucose polymer — the general carbon-and-energy store'],
    ['c21.orange', 'PHB DROPLETS', 'poly-beta-hydroxybutyrate — a lipid-like carbon reserve'],
    ['c21.sep', 'SULFUR GRANULES', 'elemental sulfur banked by the H₂S oxidisers'],
    ['c21.tealInk', 'GAS VACUOLES', 'protein-walled floats — buoyancy for the water column'],
    ['c21.ink', 'MAGNETOSOMES', 'magnetite crystal chains — the magnetotactic compass'],
  ]
  let ry = 118
  for (let i = 0; i < rows.length; i++) {
    const colr = rows[i]![0] === 'c21.teal' ? c21.teal : rows[i]![0] === 'c21.green' ? c21.green : rows[i]![0] === 'c21.orange' ? c21.orange : rows[i]![0] === 'c21.sep' ? c21.sep : rows[i]![0] === 'c21.tealInk' ? c21.tealInk : c21.ink
    parts.push(cell2ADot(520, ry - 4, colr, 5))
    parts.push(cell2ATxt(536, ry, rows[i]![1], 11.5, c21.ink, 'start', '700'))
    parts.push(cell2ATxt(536, ry + 18, rows[i]![2], 11.5, c21.tealInk, 'start'))
    ry += 58
  }
  parts.push(cell2ATxt(490, 486, 'the register\u2019s point: stores live in the cytoplasm — non-membrane or lightly bounded aggregates, not organelles', 12, c21.teal, 'middle', '700'))
  parts.push(cell2ATxt(490, 512, 'volutin, glycogen and PHB carry the chemistry; gas vacuoles carry the buoyancy; magnetosomes carry the navigation', 12, c21.teal))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the bp-to-mm ruler (the genome spine)         */
/* ------------------------------------------------------------------ */
const cell2AS1 = (o: { aria: string }): string => {
  const W = 760, H = 320
  const parts: string[] = []
  parts.push(cell2ATxt(380, 26, 'the genome spine as a ruler: base pairs × 0.34 nm → 1.58 mm, then the fold', 12.5, c21.ink, 'middle', '700'))
  /* bp ladder */
  parts.push(cell2ABlock(60, 70, 190, 60, c21.paper, c21.green, 2))
  for (let i = 0; i < 5; i++) {
    parts.push(cell2ALine(84 + i * 34, 84, 100 + i * 34, 116, c21.teal, 2.4))
    parts.push(cell2ADot(84 + i * 34, 84, c21.amber, 2.6))
    parts.push(cell2ADot(100 + i * 34, 116, c21.amber, 2.6))
  }
  parts.push(cell2ATxt(155, 150, '0.34 nm per base pair', 11, c21.tealInk, 'middle', '700'))
  parts.push(cell2ATxt(155, 168, '4,639,221 pairs in all', 11, c21.tealInk))
  parts.push(cell2AArrow(258, 100, 320, 100, c21.amber, 2.2))
  parts.push(cell2ATxt(289, 88, '× 0.34 nm', 11.5, c21.orange, 'middle', '700'))
  /* stretched bar */
  parts.push(cell2ABlock(326, 84, 372, 32, c21.panel, c21.green, 2))
  parts.push(cell2ATxt(512, 106, '1,577,335.14 nm ≈ 1.58 mm', 12.5, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(512, 132, 'the chromosome, stretched straight', 11, c21.tealInk))
  /* the cell bar, comically small — the fold chip */
  parts.push(cell2ABlock(326, 208, 4, 22, c21.panel2, c21.orange, 1.4))
  parts.push(cell2ATxt(348, 224, '2 µm — the census cell that must hold it', 11, c21.ink, 'start', '700'))
  parts.push(cell2AArrow(512, 170, 512, 200, c21.amber, 2))
  parts.push(cell2ATxt(596, 186, '÷ 2,000 nm = 788.67', 12, c21.orange, 'middle', '700'))
  parts.push(cell2ATxt(596, 204, 'say: about 790 times', 12, c21.red, 'middle', '700'))
  parts.push(cell2ATxt(380, 276, 'bars not to scale: at this ruler\u2019s scale the 2-µm bar would be under one pixel — that IS the fold', 11.5, c21.teal, 'middle', '700'))
  parts.push(cell2ATxt(380, 298, 'the gene-density check: 4,639,221 ÷ 4,288 ≈ 1,082 bp per gene', 11.5, c21.tealInk))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the ribosome mass-fraction bars               */
/* ------------------------------------------------------------------ */
const cell2AS2 = (o: { aria: string }): string => {
  const W = 760, H = 300
  const parts: string[] = []
  parts.push(cell2ATxt(380, 26, 'the ribosome\u2019s two splits: subunits by mass, then RNA against protein', 12.5, c21.ink, 'middle', '700'))
  const bx = 70, bw = 620
  /* bar 1 — subunits 64/36 */
  parts.push(cell2ATxt(bx, 56, 'subunits', 12, c21.ink, 'start', '700'))
  const w1 = bw * 0.64
  parts.push(cell2ABlock(bx, 66, w1, 34, c21.panel, c21.green, 2))
  parts.push(cell2ABlock(bx + w1, 66, bw - w1, 34, c21.panel2, c21.orange, 2))
  parts.push(cell2ATxt(bx + w1 / 2, 88, '50S · 1.6 MDa · 64%', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + w1 + (bw - w1) / 2, 88, '30S · 0.9 MDa · 36%', 11, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + bw / 2, 118, '1.6 + 0.9 = 2.5 MDa — masses add, S values do not', 11.5, c21.tealInk))
  /* bar 2 — composition 65/35 */
  parts.push(cell2ATxt(bx, 156, 'composition', 12, c21.ink, 'start', '700'))
  const w2 = bw * 0.65
  parts.push(cell2ABlock(bx, 166, w2, 34, c21.panel, c21.teal, 2))
  parts.push(cell2ABlock(bx + w2, 166, bw - w2, 34, c21.panel2, c21.amber, 2))
  parts.push(cell2ATxt(bx + w2 / 2, 188, 'rRNA ≈ 65% · ≈ 1.625 MDa', 12, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + w2 + (bw - w2) / 2, 186, 'protein ≈ 35%', 11, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(bx + w2 + (bw - w2) / 2, 200, '≈ 0.875 MDa', 10, c21.ink, 'middle'))
  parts.push(cell2ATxt(bx + bw / 2, 218, '65 : 35 ≈ 2 : 1 — an RNA machine with protein parts', 11.5, c21.tealInk))
  parts.push(cell2ATxt(380, 262, 'both ledgers close at 2.5 MDa: 1.625 + 0.875 = 2.5, and 64% + 36% = 100%', 11.5, c21.teal, 'middle', '700'))
  parts.push(cell2ATxt(380, 284, 'the rRNA ledger underneath: 1,542 + 2,904 + 120 = 4,566 nt', 11.5, c21.tealInk))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the fold-ratio ladder                         */
/* ------------------------------------------------------------------ */
const cell2AS3 = (o: { aria: string }): string => {
  const W = 760, H = 300
  const parts: string[] = []
  parts.push(cell2ATxt(380, 26, 'the fold-ratio ladder: one thread, one cell, a factor of about 790', 12.5, c21.ink, 'middle', '700'))
  /* top bar — the stretched genome */
  parts.push(cell2ABlock(70, 60, 620, 36, c21.panel, c21.teal, 2))
  parts.push(cell2ATxt(380, 84, '1.58 mm — the chromosome stretched straight (1,577,335.14 nm)', 12, c21.ink, 'middle', '700'))
  /* middle chip — the division */
  parts.push(cell2AArrow(380, 104, 380, 146, c21.amber, 2.4))
  parts.push(cell2ATxt(430, 130, '÷ 2,000 nm (the cell\u2019s length)', 12, c21.orange, 'start', '700'))
  /* bottom bar — the cell, exaggerated tick */
  parts.push(cell2ABlock(70, 154, 2.2, 36, c21.panel2, c21.orange, 1.2))
  parts.push(cell2ATxt(88, 178, '2 µm — the census cell (drawn as a tick: to scale it is under one pixel)', 11.5, c21.ink, 'start'))
  /* the fold chip */
  parts.push(cell2ARect(70, 214, 620, 40, c21.panel, c21.amber, 2))
  parts.push(cell2ATxt(380, 240, 'fold ratio = 788.67 — prose: about 790 times', 13, c21.red, 'middle', '700'))
  parts.push(cell2ATxt(380, 276, 'the machinery that delivers it: DNA gyrase + HU, IHF, H-NS, Fis + 50–100 loop domains', 11.5, c21.tealInk))
  return cell2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the growth-budget bars                        */
/* ------------------------------------------------------------------ */
const cell2AS4 = (o: { aria: string }): string => {
  const W = 760, H = 300
  const parts: string[] = []
  parts.push(cell2ATxt(380, 26, 'the growth budget: ribosome census tracks the doubling time', 12.5, c21.ink, 'middle', '700'))
  /* bar A — fast growth 20,000 */
  parts.push(cell2ABlock(110, 60, 150, 170, c21.panel, c21.green, 2))
  parts.push(cell2ATxt(185, 52, '≈ 20,000', 12.5, c21.orange, 'middle', '700'))
  parts.push(cell2ATxt(185, 252, 'fast growth', 11.5, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(185, 270, 'the 20-minute doubling', 10.5, c21.tealInk))
  /* bar B — 60-minute doubling 15,000 */
  parts.push(cell2ABlock(330, 97.5, 150, 132.5, c21.panel2, c21.amber, 2))
  parts.push(cell2ATxt(405, 90, '≈ 15,000', 12.5, c21.orange, 'middle', '700'))
  parts.push(cell2ATxt(405, 252, 'slower growth', 11.5, c21.ink, 'middle', '700'))
  parts.push(cell2ATxt(405, 270, 'the 60-minute doubling', 10.5, c21.tealInk))
  /* ratio chip */
  parts.push(cell2ARect(540, 100, 170, 60, c21.panel, c21.amber, 2))
  parts.push(cell2ATxt(625, 128, 'ratio 4 : 3', 14, c21.red, 'middle', '700'))
  parts.push(cell2ATxt(625, 150, '20,000 ÷ 15,000', 11, c21.tealInk))
  parts.push(cell2ATxt(380, 296, 'heights to scale; counts are orders of magnitude — the trend is the law, not the integer', 11.5, c21.teal))
  return cell2ASvg(W, H, o.aria, parts)
}

export const lessonCell201: Lesson = {
  id: 'cell-the-nucleoid-and-the-ribosomes',
  number: '2.1',
  title: 'The Nucleoid and the Ribosomes',
  concepts: [
    'the nucleoid',
    'negative supercoiling',
    'nucleoid-associated proteins',
    'DNA gyrase',
    'the 70S ribosome',
    'the 50S and 30S subunits',
    'polysomes',
    'inclusion bodies',
  ],
  objectives: [
    'Recompute the census cell\u2019s volume by the cylinder model — 0.5 × 2 µm giving about 0.39 fL — and say why the number frames the whole chapter',
    'Rebuild the genome spine: 4,639,221 bp × 0.34 nm/bp = 1,577,335.14 nm ≈ 1.58 mm, folded about 790 times into the 2-µm cell',
    'State the nucleoid\u2019s folding machinery: negative supercoiling by DNA gyrase, the NAPs (HU, IHF, H-NS, Fis), the classic 50–100 loop domains',
    'Recite the 70S ribosome\u2019s ledger cold: 70S = 50S + 30S, 2.5 = 1.6 + 0.9 MDa (64% / 36%), 16S 1,542 + 23S 2,904 + 5S 120 = 4,566 nt, 21 + 31–34 proteins, rRNA:protein ≈ 65:35',
    'Explain the polysome as a consequence of the missing nuclear membrane, and read the ribosome census (20,000 vs 15,000) as the cell\u2019s growth budget',
    'Name the inclusion-body register (volutin, glycogen, PHB, sulfur, gas vacuoles, magnetosomes) and price the mesosome honestly',
  ],
  prerequisites: ['cell-the-two-electron-microscopes', 'cell-the-centrifuges-layers'],
  sources: ['blattner-1997-ecoli-genome', 'bionumbers-ecoli-census', 'ncert-11-cell-unit-of-life', 'campbell-prokaryote-register'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 1 priced the instruments: two electron microscopes to see this world at all, and a family of centrifuges to take it apart. Chapter 2 spends what those tools bought, and it opens on the smallest complete cell — the smallest thing that still does everything a cell must do: hold a genome, read it, eat, grow, and divide. Our reference for the whole chapter is the census cell, Escherichia coli, a rod about 0.5 µm wide and 2 µm long. Inside that one cylinder live the two structures this lesson weighs and censuses: the nucleoid, where four and a half million base pairs of DNA are folded into a region with no membrane around it at all, and a population of some twenty thousand ribosomes, the factories that turn genes into machines. Everything else in the chapter — walls, stains, propellers, spores — is bolted onto the frame laid down here.',
    },
    {
      kind: 'para',
      text: 'Begin by pricing the container itself, because every number in this lesson is a number per container. Model the rod as a cylinder: radius half the width, length the cell\u2019s own. The arithmetic is one line of school geometry, and its result is so small that biology needs a special unit even to say it — the femtolitre, a quadrillionth of a litre. Figure-free, but worth pen and paper: work the cylinder with us once, and the census cell becomes a place you can hold in the mind.',
    },
    {
      kind: 'derivation',
      title: 'The census cell\u2019s volume, by the cylinder model',
      statement: 'The census cell is a rod 0.5 µm wide and 2 µm long. Model it as a cylinder and compute its volume, first in cubic micrometres and then in femtolitres.',
      steps: [
        {
          label: 'Model the rod as a cylinder',
          formula: 'r = 0.25\\ \\mu\\text{m}, \\qquad h = 2\\ \\mu\\text{m}',
          explanation: 'A rod of width 0.5 µm has a circular cross-section of radius half that: 0.25 µm. The cylinder\u2019s height is the cell\u2019s length, 2 µm. The caps add a little, but the cylinder is the honest model the census uses.',
        },
        {
          label: 'Apply the cylinder volume',
          formula: 'V = \\pi r^2 h \\approx \\frac{22}{7} \\times (0.25)^2 \\times 2',
          explanation: 'Square the radius, multiply by the height, multiply by π. With π taken as 22/7: 0.25² = 0.0625, times 2 is 0.125, and 0.125 × 22/7 ≈ 0.3929.',
        },
        {
          label: 'Convert to femtolitres',
          formula: '1\\ \\mu\\text{m}^3 = 1\\ \\text{fL} \\;\\Rightarrow\\; V \\approx 0.39\\ \\text{fL}',
          explanation: 'The unit identity that makes cell biology printable: one cubic micrometre is exactly one femtolitre, a quadrillionth of a litre (10⁻¹⁵ L). So the census cell holds about 0.39 fL of cytoplasm.',
        },
        {
          label: 'Say the number honestly',
          formula: 'V \\approx 0.39\\ \\text{fL} < 0.5\\ \\text{fL}',
          explanation: 'Under half a femtolitre. A drop of water is of the order of 50,000 fL — this whole cell would fit inside one hundred-thousandth of that drop, with room to spare.',
        },
      ],
      result: 'The census cell\u2019s container: $V = \\pi \\times 0.25^2 \\times 2 \\approx 0.3929\\ \\mu\\text{m}^3 \\approx 0.39\\ \\text{fL}$ — under half a femtolitre, the volume in which every number of this lesson lives.',
    },
    {
      kind: 'equation',
      latex: 'V = \\pi r^2 h \\approx \\frac{22}{7} \\times (0.25)^2 \\times 2 \\approx 0.3929\\ \\mu\\text{m}^3 \\approx 0.39\\ \\text{fL} \\tag{2.1}',
      note: 'The census cell\u2019s cylinder model: 0.5 µm wide × 2 µm long gives about 0.39 fL (1 µm³ = 1 fL). The chapter\u2019s shared container.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One volume, everything inside it',
      text: 'Hold the 0.39 fL in the mind as a room. In that room: a chromosome that, stretched straight, would run about 1.58 mm — nearly 790 times the room\u2019s own length — folded without a membrane by enzymes and architectural proteins into a compact region. In that room: about 20,000 ribosomes, each a 2.5-megadalton machine, hammering out proteins. In that room: storage granules of phosphate, carbon and, in other species, magnetite crystals that steer by the earth\u2019s field. The lesson\u2019s discipline is to keep asking of every number: does it live inside the 0.39 fL, and how does it fit?',
    },
    {
      kind: 'para',
      text: 'The route, in six movements: first the nucleoid — the gene region without a membrane — and the genome arithmetic that is this lesson\u2019s spine; then the honest contrast with the eukaryotic nucleus, which keeps its DNA behind a wall; then the 70S ribosome, weighed subunit by subunit and censused RNA molecule by RNA molecule; then the polysome, the assembly line that the missing membrane makes possible, and the growth budget the ribosome census records; then the inclusion bodies, the cell\u2019s storage register; and finally the mesosome, a structure this book teaches with a warning light on.',
    },

    /* ================================================================ */
    /* 1. the nucleoid                                                   */
    /* ================================================================ */
    { kind: 'heading', text: 'The Nucleoid: the Gene Region Without a Membrane' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The nucleoid — the formal definition',
      text: 'The nucleoid (also written nucleoid region, or, in the older literature, the genophore) is the region of a prokaryotic cell that contains the genetic material — in the census cell, one circular chromosome of 4,639,221 base pairs — together with the proteins and enzymes that fold and maintain it (DNA gyrase and the nucleoid-associated proteins). Its defining property is a NEGATIVE: no membrane surrounds it. The nucleoid lies directly in the cytoplasm, in contact with the very ribosomes that will read its genes.',
    },
    {
      kind: 'para',
      text: 'The word is honest about what it is not: nucleoid means nucleus-LIKE, not nucleus. A eukaryotic nucleus is a membrane-bounded compartment, a room with a door; the nucleoid is a region without walls, defined by where the DNA and its folding machinery happen to be concentrated. Chapter 1\u2019s centrifuge could tell the two apart before any microscope did: spin a broken-open eukaryotic cell and the nucleus sediments as a discrete membrane-bounded body; spin a broken-open bacterium and the folded chromosome comes down with the cytoplasm\u2019s fraction, because nothing ever sealed it off. This lesson\u2019s reference cell carries its chromosome the naked way, and every consequence that follows — good and bad — traces to that one missing wall.',
    },
    {
      kind: 'para',
      text: 'Now the genome itself, with the numbers verbatim from the register. In 1997, Blattner and colleagues published the complete nucleotide sequence of E. coli K-12\u2019s chromosome: 4,639,221 base pairs — a number worth memorising exactly, because the whole lesson\u2019s arithmetic hangs from it. The sequence annotated 4,288 protein-coding genes. And the abstract carried a sentence of rare honesty: of those genes, 38% had no attributed function at the time of publication. Nearly two-fifths of the smallest complete cell\u2019s gene catalogue was, in 1997, a list of names without jobs. That percentage has shrunk in the decades since, but the discipline it teaches has not: a census states what is known and labels what is not.',
    },
    {
      kind: 'para',
      text: 'Next, the number that makes the nucleoid a marvel of packaging. A base pair rises 0.34 nm along the double helix — the same 0.34 nm that chemistry fixes for every B-form DNA on earth, bacterial or otherwise. Multiply the base-pair count by the rise per pair and the chromosome\u2019s contour length falls out: 4,639,221 × 0.34 nm = 1,577,335.14 nm. Divide by a million: 1.57733514 mm — call it about 1.58 mm. A millimetre and a half of DNA, a thread you could see with the naked eye if you could stretch it out, folded into a compartment 2 µm long inside a cell 0.39 fL in volume. The fold ratio is 1,577,335.14 ÷ 2,000 = 788.7: the thread is about 790 times longer than the cell itself. This is the lesson\u2019s spine derivation, so walk every column of it.',
    },
    {
      kind: 'derivation',
      title: 'The genome spine: base pairs to millimetres to a fold ratio',
      statement: 'From the pinned census — 4,639,221 bp, 0.34 nm per base pair, a cell 2 µm long — compute the chromosome\u2019s stretched length and the fold ratio that the nucleoid\u2019s machinery must deliver.',
      steps: [
        {
          label: 'Take the base-pair count from the sequence',
          formula: 'L_{\\text{bp}} = 4{,}639{,}221\\ \\text{bp}',
          explanation: 'Blattner et al. 1997, verbatim: the K-12 chromosome is 4,639,221 base pairs. This is the register\u2019s anchor number — every later length, fold and density hangs from it.',
        },
        {
          label: 'Multiply by the rise per base pair',
          formula: '4{,}639{,}221 \\times 0.34\\ \\text{nm} = 1{,}577{,}335.14\\ \\text{nm}',
          explanation: 'Each base pair advances the helix 0.34 nm along its axis, so contour length is a pure multiplication. The product lands on 1,577,335.14 nm exactly as pinned.',
        },
        {
          label: 'Convert nanometres to millimetres',
          formula: '1{,}577{,}335.14\\ \\text{nm} \\div 10^6 = 1.57733514\\ \\text{mm} \\approx 1.58\\ \\text{mm}',
          explanation: 'A million nanometres to the millimetre. The result is worth saying twice: one and a half MILLIMETRES of DNA in a cell you need a microscope to see at all.',
        },
        {
          label: 'Divide by the cell\u2019s length for the fold',
          formula: '1{,}577{,}335.14\\ \\text{nm} \\div 2{,}000\\ \\text{nm} = 788.67 \\approx 790',
          explanation: 'The cell is 2 µm long, i.e. 2,000 nm. The ratio 788.67 is the fold the nucleoid must deliver — in prose, about 790 times. No membrane helps; enzymes and architectural proteins must do it all.',
        },
        {
          label: 'Sanity-check the gene density',
          formula: '4{,}639{,}221 \\div 4{,}288 \\approx 1{,}082\\ \\text{bp per gene}',
          explanation: 'Divide the genome by its gene count: about 1,082 base pairs per protein-coding gene, on average — a little over a kilobase each. The genome is dense, packed with coding sequence at roughly one gene per kilobase.',
        },
      ],
      result: '$4{,}639{,}221\\ \\text{bp} \\times 0.34\\ \\text{nm} = 1{,}577{,}335.14\\ \\text{nm} \\approx 1.58\\ \\text{mm}$, folded $788.67 \\approx 790$ times into the 2-µm cell — at about one protein-coding gene per 1,082 bp.',
    },
    {
      kind: 'equation',
      latex: 'L_{\\text{stretched}} = 4{,}639{,}221 \\times 0.34\\ \\text{nm} = 1{,}577{,}335.14\\ \\text{nm} \\approx 1.58\\ \\text{mm}, \\qquad \\text{fold} = \\frac{1{,}577{,}335.14}{2{,}000} \\approx 788.7 \\tag{2.2}',
      note: 'The genome spine: 4,639,221 bp at 0.34 nm/bp stretches to about 1.58 mm — about 790 times the 2-µm census cell. The nucleoid exists to deliver that fold, membrane-free.',
    },
    { kind: 'figure', caption: 'Figure 1 — the nucleoid layout inside the census cell: the looped chromosome drawn as supercoiled loops pinned at their domain bases, the four nucleoid-associated proteins as colour-coded dots (HU, IHF, H-NS, Fis), the DNA gyrase annotation, and — deliberately — no boundary drawn around the DNA, because there is none. The genome spine band carries the arithmetic: 1.58 mm folded about 790 times into 2 µm.', svg: cell2AFig1({ aria: 'A rod-shaped cell containing a wandering chromosome drawn as supercoiled loops with amber pins at the domain bases and coloured dots for the proteins HU, IHF, H-NS and Fis, ribosome speckles in the cytoplasm, a red chip reading no membrane around the DNA, and annotation cards for DNA gyrase, the nucleoid-associated proteins, the fifty to one hundred loop domains, and the genome spine arithmetic of one point five eight millimetres folded about seven hundred ninety times.' }) },
    {
      kind: 'para',
      text: 'A fold of nearly 800 times does not happen by itself, and it is not random crumpling — it is managed. The first agent is DNA gyrase, the bacterial type II topoisomerase and the only enzyme known that actively introduces NEGATIVE supercoiling into DNA. Supercoiling is coiling-upon-coiling: the double helix, already a spiral, can itself be twisted further or underwound, and underwound DNA compensates by coiling the axis of the helix into higher-order loops — the way a garden hose underwound about its own axis kinks into big loops. Negative supercoiling underwinds: it winds the two strands about each other less tightly than the relaxed helix would sit, and that stored strain is not a defect but a battery — it makes opening the helix cheaper, which is precisely what transcription and replication need. Gyrase cuts the double helix, passes one segment through the break, and reseals — a remarkable piece of molecular rope-work — and it works constantly, because the chromosome\u2019s other processes constantly relax what it builds. (It is also a favourite drug target: the fluoroquinolone antibiotics, ciprofloxacin among them, jam gyrase\u2019s cut-and-paste cycle.)',
    },
    {
      kind: 'para',
      text: 'The second agents are the nucleoid-associated proteins, the NAPs — small, abundant DNA-binding proteins that are to the bacterial chromosome what a carpenter\u2019s hand-tools are to a frame: individually simple, collectively decisive. Four names carry the register. HU is the most abundant, a small dimer that binds DNA nonspecifically, bends it, and shapes curves wherever the architecture needs them. IHF (integration host factor) binds specific sequences and kinks the helix sharply at them — roughly 160 degrees at a single binding site — building precise corners into the fold. H-NS is the silencer: it prefers AT-rich stretches of imported DNA and bridges adjacent segments together, compaction and gene-silencing in one grip. Fis shifts with the growth phase, reshaping the architecture as the cell\u2019s economy changes. None of the four seals anything off; they fold, they bend, they bridge, they mark — and the fold exists because of them.',
    },
    {
      kind: 'para',
      text: 'The third agent is the architecture the first two deliver: the classic model of the bacterial chromosome as a set of about 50–100 supercoiled loop domains, each loop constrained at its base by a anchoring complex of NAPs and gyrase activity. The number is honest as a range — it comes from the classic biochemical analyses, and estimates vary with method — but its logic is exact. Because each domain is constrained at its base, supercoils stay localised: a single-strand nick relaxes only the loop it occurs in, leaving the other fifty-odd loops wound. The loop architecture is damage control, engineered topology: the chromosome holds its 790-fold fold locally so one cut cannot unwind the whole library. Figure 1 shows the layout as the model draws it.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'nucleoid', def: 'The membrane-free region of a prokaryotic cell containing the folded chromosome and its folding machinery; nucleus-like but NOT a nucleus — no envelope separates it from the cytoplasm.' },
        { term: 'supercoiling', def: 'Coiling of the DNA double helix upon itself — overwinding (positive) or underwinding (negative) beyond the relaxed state; the underwound form stores strain that aids strand separation.' },
        { term: 'DNA gyrase', def: 'The bacterial type II topoisomerase that actively introduces negative supercoils by cutting the double helix, passing a segment through, and resealing; the only enzyme known to wind DNA negatively, and the target of fluoroquinolone antibiotics.' },
        { term: 'nucleoid-associated proteins (NAPs)', def: 'The small abundant proteins that fold the bacterial chromosome — HU (general bending), IHF (sequence-specific kinking), H-NS (bridging and silencing), Fis (growth-phase remodelling).' },
        { term: 'loop domain', def: 'One segment of the classic nucleoid model: a stretch of chromosome constrained at its base so its supercoils stay localised; the census cell\u2019s chromosome is modelled as 50–100 such loops.' },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why underwind? The nucleoid as a mechanical battery',
      text: 'A relaxed helix sits at equilibrium; every opening of its strands must be paid for in full. A negatively supercoiled helix is already underwound — strained toward open — so transcription and replication, which both require strand separation, start downhill. The cell pays gyrase\u2019s ATP bill up front and collects the discount every time a gene is read. That is the deep economics of the nucleoid: not storage but pre-payment, folding the chromosome so that reading it is cheap.',
    },

    /* ================================================================ */
    /* 2. the missing membrane                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'The Missing Membrane: What Its Absence Costs and Buys' },
    {
      kind: 'para',
      text: 'Set the two designs side by side, because the contrast is the chapter\u2019s first exam line. A eukaryotic cell keeps its chromosomes inside the nucleus, a double-membraned envelope punctuated by pore complexes — a room with guarded doors, in which transcription happens in one compartment and translation waits in another. A prokaryotic cell does none of this. NCERT\u2019s formulation, worth keeping verbatim in the mind: the prokaryotic genetic material is naked — not enveloped by a nuclear membrane. One circular chromosome, folded as we saw, lying directly in the cytoplasm among the ribosomes. The eukaryotic envelope itself is a story for chapter 4; here we price the absence.',
    },
    {
      kind: 'para',
      text: 'What the absence BUYS is speed through coupling. Because no membrane separates gene from reader, translation can begin while transcription is still running: a ribosome boards the growing mRNA strand and starts forging the polypeptide before RNA polymerase has finished writing the message. The gene\u2019s output is a pipeline, not a relay — and the visible sign of that pipeline is the polysome, a train of ribosomes strung along one mRNA, which movement 4 draws and prices. For an organism whose generation time can be as short as twenty minutes, the coupled pipeline is not a luxury; it is how the schedule is met.',
    },
    {
      kind: 'para',
      text: 'What the absence COSTS is regulation in separate rooms. The eukaryote can transcribe an RNA, splice it, hold it, export it, and only then permit translation — layer after layer of control that the prokaryote simply cannot install, because its message is being read before it is finished. No nuclear membrane means no nuclear-cytoplasmic partitioning of RNA processing, no storage of unfinished messages away from the factories. The prokaryote answers with a different control economics: fast, cheap, transcript-level regulation — operons, repressors, attenuation — the machinery chapter 3\u2019s neighbours examine. Every design is a trade; this one trades compartmental control for immediacy.',
    },
    {
      kind: 'list',
      items: [
        'The buy: coupling — ribosomes translate an mRNA while RNA polymerase is still transcribing it; the polysome train exists only because nothing stands between gene and factory.',
        'The buy: speed — the shortest known generation times (E. coli can double in about twenty minutes on rich medium) rest on the coupled pipeline.',
        'The cost: no separate rooms — no splicing compartment, no RNA storage, no post-transcriptional checkpoint between nucleus and cytoplasm, because there is no nucleus.',
        'The cost: one circular chromosome, naked — exposed to every cytoplasmic chemistry, protected only by its fold (gyrase, NAPs, loop domains) and repair enzymes.',
        'The honesty: the eukaryotic nuclear envelope is deferred to chapter 4 — but its ABSENCE here is already the prokaryote\u2019s defining architectural fact.',
      ],
    },

    /* ================================================================ */
    /* 3. the 70S ribosome                                               */
    /* ================================================================ */
    { kind: 'heading', text: 'The 70S Ribosome: the Protein Factory, Weighed and Censused' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The ribosome — the formal definition',
      text: 'The ribosome is the ribonucleoprotein machine that translates messenger RNA into protein. The bacterial ribosome sediments at 70 Svedberg units (70S) and is built of two subunits: a LARGE subunit sedimenting at 50S and a SMALL subunit at 30S. Its mass is 2.5 megadaltons (the 50S contributes 1.6 MDa, the 30S 0.9 MDa), and its inventory is three ribosomal RNA molecules (16S, 23S and 5S, totalling 4,566 nucleotides) plus 21 proteins in the small subunit (S1–S21) and 31–34 in the large (the L family). By mass it is roughly two-thirds RNA — an RNA machine with protein scaffolding.',
    },
    {
      kind: 'para',
      text: 'First the unit, because the unit is where every examination sets its trap. The S in 70S stands for Svedberg, after Theodor Svedberg, the Nobel chemist who built the analytical ultracentrifuge — and it is a sedimentation coefficient, a measure of how fast a particle sediments in the spin, not a measure of mass or of size. Sedimentation depends on both mass AND shape, which is why S values are not additive: when the 50S and 30S subunits associate into the intact ribosome, the two bodies nestle into each other so compactly that the combined particle sediments at 70S, not 80S. The arithmetic of sedimentation simply does not work by addition. So the classic mnemonic must be learned with its caveat: 70S = 50S + 30S is a STATEMENT OF PARTICLES, not of numbers added.',
    },
    {
      kind: 'para',
      text: 'The masses, on the other hand, add exactly — that is what mass does. The whole 70S ribosome weighs 2.5 megadaltons; the 50S subunit contributes 1.6 MDa and the 30S contributes 0.9 MDa, and 1.6 + 0.9 = 2.5 with nothing left over. As shares: the 50S is 1.6 ÷ 2.5 = 0.64, i.e. 64% of the machine, and the 30S is 0.9 ÷ 2.5 = 0.36, i.e. 36%. Two-thirds of the factory rides in the large subunit — which is where the chemistry happens, as the RNA census is about to show.',
    },
    {
      kind: 'table',
      caption: 'The 70S census — the table to memorise: sedimentation, mass, RNA inventory and protein inventory, subunit by subunit. The masses column adds (1.6 + 0.9 = 2.5); the S column famously does not (50 + 30 = 80, but the particle is 70S).',
      head: ['Particle', 'S value', 'Mass (MDa)', 'Mass share', 'rRNA components (nt)', 'Proteins'],
      rows: [
        ['70S monosome', '70S', '2.5', '100%', '16S + 23S + 5S = 4,566 nt', '21 + 31–34'],
        ['50S large subunit', '50S', '1.6', '64%', '23S (2,904) + 5S (120) = 3,024 nt', '31–34 (L family)'],
        ['30S small subunit', '30S', '0.9', '36%', '16S (1,542 nt)', '21 (S1–S21)'],
      ],
    },
    {
      kind: 'equation',
      latex: 'm_{70S} = 2.5\\ \\text{MDa} = 1.6 + 0.9\\ \\text{MDa}, \\qquad \\frac{1.6}{2.5} = 64\\%\\ (50S), \\quad \\frac{0.9}{2.5} = 36\\%\\ (30S) \\tag{2.3}',
      note: 'The mass ledger: subunit masses add exactly, and the shares are 64% and 36% — two-thirds of the machine in the large subunit.',
    },
    {
      kind: 'para',
      text: 'Now the RNA census, molecule by molecule — three ribosomal RNAs, and each with a job. The small subunit carries the 16S rRNA, 1,542 nucleotides: the decoder, the molecule whose structure monitors the pairing between the mRNA\u2019s codon and the tRNA\u2019s anticodon, and the reason the ribosome is a proofreading machine as well as a factory. The large subunit carries the 23S rRNA, 2,904 nucleotides — the heart of the machine: its active site is the peptidyl transferase centre, the place where every peptide bond of every protein you have ever eaten was forged. And it carries the 5S rRNA, just 120 nucleotides, a small structural brace in the large subunit\u2019s central protuberance. Add them once, slowly: 1,542 + 2,904 + 120 = 4,566 nucleotides of rRNA per ribosome. Notice what the 23S fact means: the ribosome\u2019s catalytic heart is RNA, not protein — the ribosome is a ribozyme, and the rRNA:protein ratio says the same thing in bulk.',
    },
    {
      kind: 'equation',
      latex: '1{,}542 + 2{,}904 + 120 = 4{,}566\\ \\text{nt} \\tag{2.4}',
      note: 'The rRNA inventory: 16S (1,542 nt) decodes in the 30S; 23S (2,904 nt) catalyses in the 50S; 5S (120 nt) braces the 50S — 4,566 nucleotides per ribosome.',
    },
    {
      kind: 'para',
      text: 'The protein census completes the inventory: 21 proteins in the small subunit, named S1 through S21 in order of size, and 31–34 in the large subunit — the L family, printed as a range because the count depends on the strain and the conventions of the counting (some near-identical small proteins are merged or split between catalogues). Between 52 and 55 proteins per ribosome, then. And the bulk ratio that sums the whole design: rRNA to protein is about 65:35 by mass — roughly 2:1, two parts RNA to one part protein. The ribosome is not a protein machine with RNA parts; it is an RNA machine with protein parts — the proteins brace, switch and help, but the decoding and the chemistry belong to the RNA.',
    },
    { kind: 'figure', caption: 'Figure 2 — the 70S ribosome anatomy: the 50S dome (1.6 MDa, 64%) over the 30S body (0.9 MDa, 36%) at the interface where decoding meets chemistry; to the right, the two mass bars — subunits 64/36, composition 65/35 — the three-rRNA census (16S 1,542 + 23S 2,904 + 5S 120 = 4,566 nt), the protein census (21 + 31–34), and the S-value trap pre-empted.', svg: cell2AFig2({ aria: 'A ribosome drawn as a large 50S dome above a small 30S body with the interface marked between them, beside two stacked mass bars showing 64 percent 50S and 36 percent 30S and 65 percent rRNA against 35 percent protein, a panel listing the three ribosomal RNAs of 1542, 2904 and 120 nucleotides totalling 4566, a protein census panel of 21 plus 31 to 34 proteins, and a red panel warning that Svedberg units are sedimentation speeds, not masses.' }) },
    {
      kind: 'derivation',
      title: 'The ribosome mass ledger: subunits, shares and the 65:35 split',
      statement: 'From the pinned masses (2.5 / 1.6 / 0.9 MDa) and the composition ratio (rRNA:protein ≈ 65:35), close the ribosome\u2019s ledger: verify the subunits add, take the shares, and split the machine\u2019s mass between RNA and protein.',
      steps: [
        {
          label: 'Verify the subunits add',
          formula: '1.6 + 0.9 = 2.5\\ \\text{MDa}',
          explanation: 'Mass is conserved when subunits associate — the check passes exactly: 50S (1.6 MDa) plus 30S (0.9 MDa) rebuilds the 70S monosome at 2.5 MDa.',
        },
        {
          label: 'Take the large subunit\u2019s share',
          formula: '1.6 \\div 2.5 = 0.64 \\Rightarrow 64\\%',
          explanation: 'The 50S carries just under two-thirds of the machine\u2019s mass — fitting, since it houses the catalytic 23S rRNA and the bulk of the rRNA.',
        },
        {
          label: 'Take the small subunit\u2019s share',
          formula: '0.9 \\div 2.5 = 0.36 \\Rightarrow 36\\%',
          explanation: 'The 30S carries the remaining 36% — and the shares close the ledger: 64% + 36% = 100%, as any honest share must.',
        },
        {
          label: 'Split the mass between RNA and protein',
          formula: '\\text{rRNA} = 0.65 \\times 2.5 = 1.625\\ \\text{MDa}, \\quad \\text{protein} = 0.35 \\times 2.5 = 0.875\\ \\text{MDa}',
          explanation: 'The 65:35 composition ratio applied to 2.5 MDa gives about 1.625 MDa of RNA and 0.875 MDa of protein — and 1.625 + 0.875 = 2.5, so this ledger closes too.',
        },
        {
          label: 'Read the ratio as a verdict',
          formula: '65 : 35 \\approx 2 : 1\\ \\text{(RNA : protein by mass)}',
          explanation: 'Twice as much RNA as protein: the ribosome is chemically an RNA machine — a ribozyme at its catalytic heart — with protein scaffolding and switches around it.',
        },
      ],
      result: 'The ledger closes: $2.5 = 1.6 + 0.9$ MDa (shares 64% / 36%), and the composition splits $1.625$ MDa rRNA against $0.875$ MDa protein — about $2:1$, an RNA machine.',
    },
    {
      kind: 'formula',
      name: 'The 70S mass ledger',
      latex: '2.5\\ \\text{MDa} = 1.6\\ (50S) + 0.9\\ (30S); \\qquad f_{50S} = 64\\%, \\quad f_{30S} = 36\\%',
      note: 'Subunit masses add exactly; the large subunit is 64% of the machine. S values do NOT add — 50S + 30S sediments at 70S.',
    },
    {
      kind: 'formula',
      name: 'The rRNA inventory of the 70S ribosome',
      latex: '16S\\ 1{,}542 + 23S\\ 2{,}904 + 5S\\ 120 = 4{,}566\\ \\text{nt}',
      note: 'One 16S (decoder, 30S), one 23S (peptidyl-transferase heart, 50S), one 5S (brace, 50S) — three rRNAs, 4,566 nucleotides.',
    },
    {
      kind: 'formula',
      name: 'Composition by mass',
      latex: '\\text{rRNA} : \\text{protein} \\approx 65 : 35 \\approx 2 : 1',
      note: 'About 1.625 MDa of RNA to 0.875 MDa of protein in the 2.5-MDa machine — an RNA machine with protein parts.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The S-value trap — three exam mistakes, killed here',
      text: 'Mistake one: \u201c50S + 30S = 80S, so the ribosome is 80S.\u201d No — sedimentation coefficients are not additive; shape matters, the subunits overlap, and the particle sediments at 70S (80S belongs to the EUKARYOTIC ribosome, a different machine). Mistake two: \u201cS is a mass unit, so 70S = 70 megadaltons.\u201d No — the Svedberg is a sedimentation coefficient; the actual mass is 2.5 MDa. Mistake three: \u201cthe 30S is bigger because its proteins are numbered higher.\u201d No — the 50S is the big one (1.6 MDa, 64%); the S-numbers of proteins (S1–S21) merely order the small subunit\u2019s proteins by size. Every marking scheme reuses at least one of these.',
    },

    /* ================================================================ */
    /* 4. the polysome and the growth budget                             */
    /* ================================================================ */
    { kind: 'heading', text: 'The Polysome and the Growth Budget' },
    {
      kind: 'para',
      text: 'Movement 2 promised the dividend of the missing membrane; here it is, drawn and named. Because ribosomes can reach the mRNA while it is still being made, they do not queue — they pile on. One mRNA molecule carries not one ribosome but a string of them, each a complete 2.5-MDa factory stepping along the message and extruding its own growing polypeptide: a polyribosome, or polysome — beads on a string, the string being the message and every bead a factory. The first ribosome aboard has built the longest chain; the last aboard is just starting; between them the train reads one transcript at many points at once. Figure 3 draws the train in the act — and note the front of the picture, where the polymerase is still writing the very message the train is already reading.',
    },
    { kind: 'figure', caption: 'Figure 3 — the polysome train: RNA polymerase at the left is still transcribing the DNA while five ribosomes ride the nascent mRNA, each extruding a polypeptide chain that grows along the train — the first boarder\u2019s chain is the longest. The dividend band names the causal chain: no nuclear membrane → coupling → polysomes.', svg: cell2AFig3({ aria: 'A diagram of coupled transcription and translation: RNA polymerase on the DNA at the left is still writing the messenger RNA, a strand that runs to the right with five ribosomes riding it as bead pairs, each hanging a polypeptide chain that grows longer toward the first boarder, with a band explaining that the missing nuclear membrane makes the coupled pipeline possible.' }) },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Beads on a string — why the polysome is the fastest protein economics known',
      text: 'One mRNA, many ribosomes: the polysome multiplies the yield of a single transcript without making a single extra RNA molecule. In a eukaryote, one mRNA generally means one ribosome at a time until the message is processed and exported; in a bacterium, the transcript is a shared track from the moment it exists. The polysome is thus the translation-side twin of the coupled pipeline — and the reason a cell carrying about 20,000 ribosomes can double its protein inventory in twenty minutes.',
    },
    {
      kind: 'para',
      text: 'Now the census of the factories themselves, because ribosome counts are growth-rate readings. A fast-growing census cell — doubling in twenty minutes on rich medium — carries of the order of 20,000 ribosomes. Slow the growth to the 60-minute doubling and the census drops to about 15,000. Starve the cell and the count falls further, because ribosomes are expensive inventory: 20,000 machines × 2.5 MDa each is 50,000 MDa of ribosome — some tens of millions of nucleotides of rRNA accounting (20,000 × 4,566 = 91,320,000 nt of rRNA in the fast cell) — and a starving cell cannot afford the maintenance. The principle deserves its own sentence: the ribosome population IS the growth budget. To double faster, a cell needs to make protein faster; to make protein faster, it carries more factories; and it pays for them in RNA first — rRNA is 65% of the machine by mass.',
    },
    {
      kind: 'para',
      text: 'Read the honesty of the numbers before the exams read it for you. These counts are orders of magnitude, not exact integers: the census varies with strain, medium and method, which is why the register says about 20,000 and about 15,000. But the TREND is rock solid and it is the trend that teaches: ribosome number scales with growth rate, smoothly and monotonically. A microbiologist can read a culture\u2019s doubling time off its ribosome content the way an economist reads an economy off its capital stock — the factories are the forecast.',
    },
    {
      kind: 'formula',
      name: 'The growth budget',
      latex: 'N_{\\text{ribosomes}} \\sim 20{,}000\\ \\text{(fast growth)} > 15{,}000\\ \\text{(60-min doubling)} > \\text{fewer when starving}',
      note: 'Ribosome census tracks growth rate: about 20,000 per fast-growing cell, about 15,000 at the 60-minute doubling, fewer when starving. The factories are the forecast.',
    },

    /* ================================================================ */
    /* 5. the inclusion bodies                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'The Storage Register: Inclusion Bodies' },
    {
      kind: 'para',
      text: 'A cell that lives minute to minute still plans for tomorrow — and the prokaryote\u2019s savings accounts are the inclusion bodies: aggregates of stored material lying free in the cytoplasm, not sealed behind organelle membranes (or at most lightly bounded). The eukaryote stores in membrane-bounded organelles — fat in droplets, glycogen in granules behind membranes of their own; the prokaryote, true to its architecture, stores in plain sight. The register has six classic entries, and each entry is an examination answer.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'inclusion body', def: 'A non-membrane-bounded (or lightly bounded) aggregate of stored material in the prokaryotic cytoplasm — reserve phosphate, carbon, energy or sulfur, or a gas-filled buoyancy structure; the prokaryote\u2019s storage organelle-substitute.' },
        { term: 'phosphate granules (volutin)', def: 'Polyphosphate reserves, also called metachromatic granules because stained with methylene blue they shift the dye\u2019s colour toward red-violet — metachromasia, the property that names them.' },
        { term: 'glycogen granules', def: 'Stored polymer of glucose — the general carbon-and-energy reserve, banked when carbon is abundant and spent when it is scarce.' },
        { term: 'poly-beta-hydroxybutyrate (PHB)', def: 'A lipid-like polyester of beta-hydroxybutyrate units, accumulated as a carbon reserve by certain bacteria — chemically closer to a plastic than to a sugar; bioplastics borrow the chemistry.' },
        { term: 'sulfur granules', def: 'Droplets of elemental sulfur banked by the sulfur-oxidising bacteria as they split hydrogen sulfide (H₂S) — an energy reserve of the sulfur economy.' },
        { term: 'gas vacuoles', def: 'Hollow, protein-walled floats that gather gas and give aquatic and planktonic bacteria buoyancy control in the water column — the one inclusion that is a structure, not a stored substance.' },
        { term: 'magnetosomes', def: 'Chains of magnetite (iron oxide) crystals wrapped in membrane invaginations, used by the magnetotactic bacteria as a magnetic compass to swim along field lines.' },
      ],
    },
    { kind: 'figure', caption: 'Figure 4 — the inclusion-body gallery inside the census cell: volutin\u2019s metachromatic polyphosphate cluster, the glycogen speckle, PHB\u2019s lipid-like droplets, sulfur granules, gas-vacuole spindles and a magnetosome crystal chain — all drawn where they live, free in the 0.39-fL cytoplasm, none behind an organelle wall.', svg: cell2AFig4({ aria: 'A rod-shaped census cell containing six kinds of inclusion bodies: a cluster of teal dots for phosphate granules or volutin, a speckle of small green dots for glycogen, two orange droplets for poly-beta-hydroxybutyrate, three yellow dots for sulfur granules, three white spindles for gas vacuoles and a diagonal chain of dark crystals for magnetosomes, with a labelled legend panel on the right describing each store.' }) },
    {
      kind: 'table',
      caption: 'The storage register at a glance — each inclusion body with its store, its users and the exam hook that names it.',
      head: ['Inclusion body', 'What it stores', 'Typical users', 'Exam hook'],
      rows: [
        ['Phosphate granules', 'polyphosphate', 'many bacteria, wide crop of species', 'volutin; METACHROMATIC with methylene blue'],
        ['Glycogen granules', 'glucose polymer', 'general carbon bank', 'the carbon-and-energy reserve'],
        ['PHB droplets', 'poly-beta-hydroxybutyrate', 'PHB-accumulating bacteria', 'a lipid-like (plastic-like) carbon store'],
        ['Sulfur granules', 'elemental sulfur', 'sulfur oxidisers splitting H₂S', 'banked fuel of the sulfur economy'],
        ['Gas vacuoles', 'gas (a float, not a fuel)', 'aquatic, planktonic bacteria', 'protein walls; buoyancy craft'],
        ['Magnetosomes', 'magnetite crystals', 'magnetotactic bacteria', 'the compass of the water column'],
      ],
    },
    {
      kind: 'para',
      text: 'Two of the six deserve an extra line each, because exams reach for them. The metachromatic fact is a stain observation, not a chemistry claim: methylene blue is blue, but polyphosphate shifts the stain\u2019s perceived colour toward red-violet — metachromasia, dyeing-beyond-colour — and that optical trick is how volutin got its second name. And the gas vacuole is the register\u2019s structural oddball: it stores nothing the cell eats, being instead a spindle of hollow protein — a float — whose possession lets a water-column bacterium rise or sink toward its preferred light and oxygen. Buoyancy as metabolism support: evolution\u2019s economy never wastes a structure.',
    },

    /* ================================================================ */
    /* 6. the mesosome, priced honestly                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'The Mesosome, Priced Honestly' },
    {
      kind: 'para',
      text: 'One more structure belongs in this lesson — the one this book teaches with a warning light on. The mesosome of the older textbooks (and of NCERT\u2019s school ladder) is described as a vesicular, tubular infolding of the plasma membrane, characteristically seen in the bacteria, with functions ascribed to it: cell-wall formation, DNA replication, respiration — a bacterial mitochondrion-in-miniature, as the older accounts hinted. Examinations that follow NCERT still expect the term, its description and its function list, and you should be able to write all three.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The mesosome — the honest caveat beside the school line',
      text: 'Here is what the modern register says: mesosomes are best understood as ARTIFACTS of chemical fixation for electron microscopy. Cells prepared by the classical glutaraldehyde–osmium route show these beautiful infoldings; cells preserved by cryo-fixation — frozen so fast that chemistry has no time to rearrange anything — show smooth membranes and no mesosome. The infolding was real IN THE MICROGRAPH, but it was the fixative\u2019s handiwork, not the living cell\u2019s architecture. Learn the school line (vesicular infoldings; functions ascribed), and carry the caveat beside it: the modern view prices the mesosome as a preparation artifact. Define, price, move on — but never let an examiner catch you citing mesosomes as living ultrastructure without the caveat.',
    },

    /* ================================================================ */
    /* 7. worked illustrations                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The 1997 register — when a genome became a census',
      text: 'Blattner and colleagues\u2019 complete sequence of E. coli K-12, published in Science in 1997, was the first full genome of a workhorse of the laboratory: every base pair of the 4,639,221 counted, every gene named. Its abstract carried the honesty this lesson keeps quoting — 4,288 protein-coding genes, 38% of them with no attributed function. A census is not a dictionary of known words only; it is a list of what exists, with the unknowns marked. That mark is not an embarrassment — it is the engine of the next twenty-five years of microbiology, the to-do list an entire field filed under a single percentage.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the genome arithmetic, every column shown',
      steps: [
        'Sol. Five columns, one spine: base pairs, times the rise, nanometres, divide by a million, millimetres — then the fold against the cell.',
        'Column 1 — the anchor: 4,639,221 bp (Blattner et al. 1997, verbatim), each pair rising 0.34 nm along the helix.',
        'Now column 2 — stretch it: $4{,}639{,}221 \\times 0.34\\ \\text{nm} = 1{,}577{,}335.14\\ \\text{nm}$.',
        'So column 3 — rescale: $1{,}577{,}335.14\\ \\text{nm} \\div 10^6 = 1.57733514\\ \\text{mm} \\approx 1.58\\ \\text{mm}$ — a thread visible to the naked eye, produced by an invisible cell.',
        'And column 4 — the fold: $1{,}577{,}335.14 \\div 2{,}000 = 788.67$ against the 2-µm cell; in prose, about 790 times.',
        'Column 5 — the check: 4,639,221 ÷ 4,288 ≈ 1,082 bp per protein-coding gene — the fold must leave every one of 4,288 genes readable.',
        'Hence the nucleoid\u2019s daily assignment: 1.58 mm of DNA folded about 790 times into 0.39 fL, membrane-free, every gene still reachable.',
      ],
      answer: '4,639,221 bp × 0.34 nm/bp = 1,577,335.14 nm ≈ 1.58 mm; fold 1,577,335.14 ÷ 2,000 = 788.67 ≈ about 790 times; gene density ≈ 1,082 bp per gene.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the ribosome mass ledger',
      steps: [
        'Sol. Two ledgers for one machine: the subunit ledger (how the 2.5 MDa divides) and the composition ledger (RNA against protein).',
        'First ledger: the 50S carries 1.6 MDa and the 30S carries 0.9 MDa; add them — $1.6 + 0.9 = 2.5$ MDa, the 70S mass, closed exactly.',
        'Now the shares: $1.6 \\div 2.5 = 64\\%$ for the 50S and $0.9 \\div 2.5 = 36\\%$ for the 30S — two-thirds of the factory rides in the large subunit.',
        'Second ledger: at the composition 65:35, rRNA $= 0.65 \\times 2.5 = 1.625$ MDa and protein $= 0.35 \\times 2.5 = 0.875$ MDa — and $1.625 + 0.875 = 2.5$, so this ledger closes too.',
        'Cross-check the RNA ledger against the nucleotide census: 16S 1,542 + 23S 2,904 + 5S 120 = 4,566 nt — three molecules, one decoder, one catalyst, one brace.',
        'Hence the verdict: a 2.5-MDa machine, 64% of it in the 50S, about two-thirds of it by mass RNA — chemistry done by rRNA (the ribozyme heart), scaffolding and switching done by protein.',
      ],
      answer: '2.5 = 1.6 + 0.9 MDa (shares 64% / 36%); composition splits 1.625 MDa rRNA vs 0.875 MDa protein — 65:35 ≈ 2:1; rRNA census 4,566 nt.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the growth budget, two cells compared',
      steps: [
        'Sol. Two census cells, two growth rates, one question: what does the ribosome census say about each economy?',
        'Cell A, fast growth (the twenty-minute doubling): about 20,000 ribosomes. Cell B, the 60-minute doubling: about 15,000.',
        'Now the ratio: $20{,}000 \\div 15{,}000 = 4/3$ — the fast cell carries one third more factories than the slow one.',
        'So price the inventory through the RNA lens: A holds $20{,}000 \\times 4{,}566 = 91{,}320{,}000$ nt of rRNA; B holds $15{,}000 \\times 4{,}566 = 68{,}490{,}000$ nt — a gap of 22,830,000 nt, the price of speed, paid in RNA.',
        'Check the honesty: both censuses are orders of magnitude — strain, medium and method all move them — so the defensible claim is the trend, not an integer: ribosome number scales with growth rate.',
        'Hence the budget\u2019s law: to double faster, carry more factories — about 20,000 for the fast cell, about 15,000 at the 60-minute doubling, fewer still when starving; the factories are the forecast.',
      ],
      answer: '20,000 vs 15,000 ribosomes (ratio 4:3); rRNA inventory 91,320,000 vs 68,490,000 nt (gap ≈ 22.8 million); ribosome census = growth budget.',
    },

    /* ================================================================ */
    /* 8. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — every board opens here',
      text: 'NEET (Unit I, Diversity in Living World → the structural organisation of cells, following NCERT Class 11 \u201cCell: The Unit of Life\u201d): the prokaryotic cell section is direct ground — the nucleoid (no nuclear membrane, naked genetic material), the 70S ribosome (70S = 50S + 30S), the polysome and polyribosome phrase, and the inclusion-body register (phosphate granules, glycogen granules, oil droplets; gas vacuoles in floating bacteria) are NCERT lines, quotable and examinable. IB Biology and A-Level both probe the prokaryote–eukaryote contrast (naked DNA vs nucleus; 70S vs 80S ribosomes as the discriminators), and AP Biology\u2019s Unit 2 asks the same architecture as structure-function items. MCAT biological foundations expects the 70S/80S distinction and the ribosome\u2019s RNA-dominant chemistry. This is an exam-style mapping of syllabus territory, not a quotation of any past paper. The safe formulation for every board: one circular chromosome, naked and membrane-free; 70S = 50S + 30S with masses 2.5 / 1.6 / 0.9 MDa; three rRNAs of 4,566 nt in total; inclusion bodies as the storage register; and the mesosome with its artifact caveat attached.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards\u2019 manner, not a reproduction of any past paper. Two marking habits worth stealing now. First, when a question says prokaryotic ribosome, write 70S AND the subunits AND the masses — 70S = 50S + 30S, 2.5 = 1.6 + 0.9 MDa — because the marks sit in the complete ledger, not the bare figure. Second, when a question says inclusion bodies, name at least three with their stores — the register\u2019s entries, not the category — because list questions are graded list-wise.',
    },

    /* ================================================================ */
    /* 9. quiz                                                           */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Nucleoid and the Ribosomes — five quick checks',
      items: [
        {
          q: 'The nucleoid of a prokaryotic cell is best described as:',
          options: [
            'a membrane-bounded sac that keeps the DNA apart from the cytoplasm',
            'a protein scaffold on which DNA is stored but never folded',
            'the gene region — DNA plus its folding machinery — lying directly in the cytoplasm with NO membrane around it',
            'a storage granule of reserve phosphate attached to the cell envelope',
            'an infolded vesicular structure of the plasma membrane seen in fixed bacteria',
          ],
          answer: 2,
          explain: 'The nucleoid is the membrane-free gene region: one circular chromosome plus gyrase and NAPs, in direct contact with the cytoplasm. Option A describes a eukaryotic nucleus — the prokaryote has none. Option B is wrong because folding is the nucleoid\u2019s whole business (supercoiling, loops). Option D confuses it with an inclusion body. Option E describes the mesosome — and even that is a fixation artifact.',
        },
        {
          q: 'The stretched length of the E. coli chromosome, from 4,639,221 bp at 0.34 nm per base pair, is:',
          options: [
            'about 0.39 mm — roughly the cell\u2019s own length',
            'about 1.58 mm — nearly 800 times the 2-µm length of the census cell',
            'about 4.6 mm — one millimetre per million base pairs',
            'about 15.8 cm — the length of a school ruler',
            'about 1.58 µm — so the DNA just fits without folding',
          ],
          answer: 1,
          explain: '4,639,221 × 0.34 nm = 1,577,335.14 nm = 1.57733514 mm ≈ 1.58 mm, and 1,577,335.14 ÷ 2,000 = 788.7, about 790-fold. Option A confuses the volume arithmetic (0.39 fL). Option C misprices the ratio (0.34, not 1.0, nm per bp). Option D is a tenfold slip. Option E is a thousandfold slip and denies the fold the lesson exists to explain.',
        },
        {
          q: 'Which statement about the bacterial ribosome\u2019s 70S = 50S + 30S is exactly right?',
          options: [
            'the particle sediments at 70S while its masses add: 1.6 + 0.9 = 2.5 MDa',
            'the subunits are 60S and 40S, as in all cells',
            'the S values add to 80, so the assembled particle is 80S',
            'the 50S is heavier than the whole 70S particle because S values are weights',
            'S values are masses, so 70S means 70 megadaltons',
          ],
          answer: 0,
          explain: 'S values are sedimentation coefficients, not masses: they depend on shape and are NOT additive, so the particle is 70S while the mass ledger closes at 2.5 MDa. Option B names the eukaryotic subunits. Option C is the classic trap (80S belongs to the eukaryotic ribosome). Option D is impossible — a part cannot outweigh its whole. Option E mistakes the unit: the mass is 2.5 MDa.',
        },
        {
          q: 'The ribosomal RNA census of the bacterial 70S ribosome is:',
          options: [
            'one rRNA molecule of 4,566 nt, shared between both subunits',
            'two rRNAs — 16S and 23S — with 5S reserved for eukaryotes',
            'three rRNAs — 16S (1,542 nt) in the 30S; 23S (2,904 nt) + 5S (120 nt) in the 50S; 4,566 nt in all',
            'four rRNAs, one per subunit interface, totalling 4,566 nt',
            'rRNA present only as scaffold; the 5S is a non-functional leftover',
          ],
          answer: 2,
          explain: 'The bacterial ribosome carries exactly three rRNAs: 16S (1,542 nt, the 30S decoder), 23S (2,904 nt, the 50S peptidyl-transferase heart) and 5S (120 nt, a 50S brace) — totalling 4,566 nt. Option A invents a shared molecule. Option B strips the 5S from bacteria, wrongly. Option D invents a fourth. Option E denies that 23S is the catalytic site — the ribosome is a ribozyme.',
        },
        {
          q: 'A fast-growing census cell carries about 20,000 ribosomes; at the 60-minute doubling, about 15,000. What does the register mean?',
          options: [
            'ribosome number is fixed for the species and never varies',
            'the extra 5,000 ribosomes are storage organelles, like inclusion bodies',
            'fast growth needs FEWER ribosomes because each one works faster',
            'ribosome census tracks growth rate: more factories for faster doubling — the ribosome population is the growth budget',
            'the two counts are measurement noise with no biological meaning',
          ],
          answer: 3,
          explain: 'Ribosome number scales with growth rate — about 20,000 when doubling fast, about 15,000 at the 60-minute doubling, fewer when starving — because protein-synthesis capacity is what growth spends. Option A denies the variation the census records. Option B confuses machines with stores. Option C reverses the economics. Option D is the growth-budget law; Option E mistakes orders of magnitude for noise.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises                                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercise Set — Fifteen Exam-Style Questions, L1 to L6' },
    {
      kind: 'exercises',
      title: 'Exam-style drill: the nucleoid and the ribosomes, censused',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Define the nucleoid and state the one structural fact that separates it from a eukaryotic nucleus. Then give NCERT\u2019s word for the state of the prokaryotic genetic material.',
              solution: [
                'Sol. Build the definition from its two halves: what is inside the region, and what is not around it.',
                'Inside: the nucleoid is the region of a prokaryotic cell containing the genetic material — in the census cell, one circular chromosome of 4,639,221 bp — together with the proteins and enzymes that fold it (DNA gyrase and the nucleoid-associated proteins HU, IHF, H-NS and Fis).',
                'Around it: NOTHING — no nuclear membrane, no envelope; the nucleoid lies directly in the cytoplasm, in contact with the ribosomes that read its genes. A eukaryotic nucleus, by contrast, is sealed by a double-membraned envelope with pore complexes (chapter 4\u2019s story).',
                'NCERT\u2019s word: the prokaryotic genetic material is NAKED — not enveloped by a nuclear membrane.',
                'Hence the answer: the nucleoid is the membrane-free gene region, and the separating fact is the absent envelope — naked, in NCERT\u2019s word.',
              ],
              answer: 'Nucleoid: the gene region (circular chromosome + folding machinery) lying bare in the cytoplasm with no membrane around it; NCERT\u2019s word — naked.',
            },
            {
              q: 'Write the 70S ribosome\u2019s assembly in S values, then in masses, and name the three rRNAs with their nucleotide counts.',
              solution: [
                'Sol. Two ledgers for one machine: the particle ledger (S values) and the mass ledger (MDa), then the RNA inventory.',
                'The particle ledger: $70S = 50S + 30S$ — a large subunit at 50S and a small subunit at 30S associate into the intact monosome.',
                'The mass ledger: $2.5 = 1.6 + 0.9$ MDa — the whole ribosome 2.5 MDa, the 50S contributing 1.6 MDa, the 30S contributing 0.9 MDa. The masses add even though the S values famously do not.',
                'The RNA inventory: 16S rRNA of 1,542 nt in the 30S (the decoder); 23S rRNA of 2,904 nt in the 50S (the peptidyl-transferase heart); 5S rRNA of 120 nt in the 50S (the brace). Check: $1{,}542 + 2{,}904 + 120 = 4{,}566$ nt.',
                'Hence: 70S = 50S + 30S; 2.5 = 1.6 + 0.9 MDa; three rRNAs of 4,566 nucleotides in all.',
              ],
              answer: '70S = 50S + 30S; masses 2.5 = 1.6 + 0.9 MDa; rRNAs 16S (1,542 nt), 23S (2,904 nt), 5S (120 nt) — 4,566 nt total.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The census cell is a rod 0.5 µm wide and 2 µm long. Model it as a cylinder (π ≈ 22/7) and compute (a) its volume in µm³ and (b) its volume in femtolitres, using the identity 1 µm³ = 1 fL. (c) Say how the result frames the lesson.',
              solution: [
                'Sol. Cylinder geometry: $V = \\pi r^2 h$, with the radius half the width.',
                'Now (a): $r = 0.25$ µm and $h = 2$ µm, so $V \\approx \\frac{22}{7} \\times 0.25^2 \\times 2 = \\frac{22}{7} \\times 0.0625 \\times 2 \\approx 0.3929$ µm³.',
                'So (b): by the identity $1\\ \\mu\\text{m}^3 = 1\\ \\text{fL}$, the census cell holds about 0.39 fL — under half a femtolitre of cytoplasm.',
                'Check (c): the nucleoid and its 1.58 mm of DNA, the 20,000 ribosomes and every inclusion body of this lesson live inside that 0.39 fL — the chapter is a census of one container.',
                'Hence: (a) about 0.3929 µm³; (b) about 0.39 fL; (c) everything in the lesson sits inside that volume.',
              ],
              answer: '(a) ≈ 0.3929 µm³; (b) ≈ 0.39 fL (under half a femtolitre); (c) the lesson\u2019s whole census lives in that one container.',
            },
            {
              q: 'Add the ribosome\u2019s RNA: 16S = 1,542 nt, 23S = 2,904 nt, 5S = 120 nt. (a) Compute the total. (b) What fraction of the nucleotides sits in the 50S? (c) How many rRNA molecules does one 70S ribosome carry?',
              solution: [
                'Sol. Sum first, then split by subunit — one check and one division.',
                'Now (a): $1{,}542 + 2{,}904 = 4{,}446$, and $4{,}446 + 120 = 4{,}566$ — the three rRNAs total 4,566 nucleotides per ribosome.',
                'So (b): the 50S carries the 23S and the 5S: $2{,}904 + 120 = 3{,}024$ nt of the 4,566. The fraction is $3{,}024 \\div 4{,}566 \\approx 0.662$ — about 66%, two-thirds of the RNA in the large subunit.',
                'And (c): three molecules — one 16S, one 23S, one 5S. One of each, every ribosome.',
                'Hence: 4,566 nt in total; about 66% of the RNA rides in the 50S; three rRNA molecules per ribosome.',
              ],
              answer: '(a) 4,566 nt; (b) 3,024/4,566 ≈ 66% in the 50S; (c) three rRNA molecules (16S, 23S, 5S).',
            },
            {
              q: 'From the pinned masses — 70S 2.5 MDa, 50S 1.6 MDa, 30S 0.9 MDa — compute (a) the 50S\u2019s share and (b) the 30S\u2019s share of the whole, and (c) verify that the shares close.',
              solution: [
                'Sol. Shares are fractions of the whole: divide each subunit mass by the monosome mass.',
                'Now (a): $1.6 \\div 2.5 = 0.64$ — the 50S carries 64% of the machine\u2019s mass.',
                'So (b): $0.9 \\div 2.5 = 0.36$ — the 30S carries the remaining 36%.',
                'Check (c): $64\\% + 36\\% = 100\\%$, and underneath it $1.6 + 0.9 = 2.5$ MDa — the ledger closes exactly, as an honest share must.',
                'Hence: 64% and 36%, summing to 100% because the subunit masses add to the whole.',
              ],
              answer: '(a) 64% (50S); (b) 36% (30S); (c) they close — 64 + 36 = 100, since 1.6 + 0.9 = 2.5 MDa.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Blattner\u2019s sequence gives 4,639,221 bp, each rising 0.34 nm along the helix. (a) Compute the chromosome\u2019s stretched length in nm. (b) Convert to mm. (c) Compare with the census cell\u2019s 2-µm length — how many times longer is the DNA than the cell?',
              solution: [
                'Sol. One multiplication, one conversion, one ratio — the genome spine in three moves.',
                'Now (a): $4{,}639{,}221 \\times 0.34\\ \\text{nm} = 1{,}577{,}335.14\\ \\text{nm}$ — the contour length of the K-12 chromosome.',
                'So (b): divide by $10^6$: $1{,}577{,}335.14\\ \\text{nm} = 1.57733514\\ \\text{mm} \\approx 1.58\\ \\text{mm}$ — a thread visible to the naked eye, if it could be stretched out of a cell that needs a microscope to see.',
                'And (c): $1{,}577{,}335.14 \\div 2{,}000 = 788.67$ — the DNA is about 790 times longer than the cell it folds into.',
                'Hence: 1,577,335.14 nm ≈ 1.58 mm, folded about 790 times into the 2-µm census cell.',
              ],
              figures: [
                {
                  caption: 'The genome spine drawn as a ruler: 4,639,221 base pairs at 0.34 nm each stretch to 1,577,335.14 nm ≈ 1.58 mm, against a 2-µm cell so small that its bar is under one pixel — the fold ratio 788.67 (about 790) is the whole picture.',
                  svg: cell2AS1({ aria: 'A ruler diagram showing five base pairs at 0.34 nanometres each multiplied to a long bar of one point five eight millimetres, above a tick representing the two micrometre cell, with the division chip 788.67 or about seven hundred ninety times, and a note that the bars are not to scale.' }),
                },
              ],
              answer: '(a) 1,577,335.14 nm; (b) ≈ 1.58 mm (1.57733514 mm); (c) 788.67 — about 790 times.',
            },
            {
              q: 'The 1.58-mm chromosome must fold into a nucleoid region inside a cell only 2 µm long. (a) Compute the fold ratio. (b) Express it as an order of magnitude in powers of ten. (c) Name the machinery that manages the fold.',
              solution: [
                'Sol. Divide the thread by the compartment, then re-read the number as a magnitude, then name the agents.',
                'Now (a): $1.57733514\\ \\text{mm} \\div 2\\ \\mu\\text{m} = 1{,}577{,}335.14 \\div 2{,}000 = 788.67$ — in prose, about 790 times.',
                'So (b): $788.67 \\approx 8 \\times 10^2$ — a two-order-of-magnitude fold, just shy of a thousandfold.',
                'And (c): the machinery is threefold — DNA gyrase pumping in negative supercoiling; the NAPs (HU, IHF, H-NS, Fis) bending, kinking and bridging; the classic architecture of about 50–100 supercoiled loop domains constrained at their bases.',
                'Hence: a fold of 788.67 (about 790, near $8 \\times 10^2$), delivered membrane-free by gyrase, four NAPs and the loop-domain architecture.',
              ],
              figures: [
                {
                  caption: 'The fold-ratio ladder: the 1.58-mm stretched chromosome above, the 2-µm census cell drawn as a tick below, and the division chip — 788.67, say about 790 times — with the fold\u2019s machinery named underneath.',
                  svg: cell2AS3({ aria: 'A ladder diagram with a long bar for the one point five eight millimetre stretched chromosome, a tiny tick for the two micrometre cell, an arrow showing the division by two thousand nanometres giving 788.67 or about seven hundred ninety, and a chip naming DNA gyrase, the proteins HU, IHF, H-NS and Fis, and fifty to one hundred loop domains.' }),
                },
              ],
              answer: '(a) 788.67 ≈ about 790 times; (b) ≈ 8 × 10², near a thousandfold; (c) DNA gyrase (negative supercoils) + NAPs HU, IHF, H-NS, Fis + the 50–100 loop domains.',
            },
            {
              q: 'The ribosome\u2019s protein census: 21 proteins in the 30S (named S1–S21) and 31–34 in the 50S. (a) Give the total range per ribosome. (b) Explain, honestly, why the 50S count is a range. (c) Which subunit\u2019s proteins carry the S prefix, and what does the prefix order?',
              solution: [
                'Sol. Add the pinned counts, then explain the spread — the range is information, not vagueness.',
                'Now (a): smallest total $21 + 31 = 52$; largest $21 + 34 = 55$ — between 52 and 55 ribosomal proteins per 70S ribosome.',
                'So (b): the 50S count is printed as a range because catalogues differ — some counts merge or split proteins of near-identical size, and strain differences contribute; honest registers print 31–34 rather than a false precision.',
                'And (c): the small subunit\u2019s proteins carry the S prefix, S1 through S21, numbered in order of DECREASING size (S1 is the largest of them); the 50S family is the L set.',
                'Hence: 52–55 proteins in all; the range reflects counting conventions and strain variation; S1–S21 orders the 30S proteins by size.',
              ],
              answer: '(a) 52–55 proteins in total; (b) conventions of counting (merging/splitting near-identical proteins) plus strain differences — the honest range is 31–34 in the 50S; (c) the 30S proteins are S1–S21, ordered by size.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'From the genome census — 4,288 protein-coding genes in 4,639,221 bp: (a) compute the average base pairs per gene; (b) state what share of the genes had no attributed function at publication (Blattner 1997); (c) explain why that honesty note matters to any census.',
              solution: [
                'Sol. One division, one pinned percentage, one principle.',
                'Now (a): $4{,}639{,}221 \\div 4{,}288 \\approx 1{,}082$ — about 1,082 base pairs per protein-coding gene on average, a little over a kilobase each.',
                'So (b): 38% of the 4,288 protein-coding genes had no attributed function at the time of publication — the abstract\u2019s own honesty.',
                'And (c): a census must mark its unknowns. The 38% tells every later reader that the annotation is provisional — a living document that function-finding (biochemistry, structure, comparative genomics) has been working through ever since. A census that hides its unknowns is not a census.',
                'Hence: about 1,082 bp per gene; 38% unattributed at publication; the honesty is the method.',
              ],
              answer: '(a) ≈ 1,082 bp per gene; (b) 38% with no attributed function (Blattner 1997); (c) a census states its unknowns — annotation is provisional, and the 38% was the field\u2019s to-do list.',
            },
            {
              q: 'The 70S ribosome masses 2.5 MDa with rRNA:protein ≈ 65:35 by mass. (a) Compute the rRNA mass and the protein mass. (b) Verify the split closes. (c) Which class dominates, and what does that make the ribosome, chemically?',
              solution: [
                'Sol. Split the monosome mass by the 65:35 ratio, then read the verdict.',
                'Now (a): rRNA $= 0.65 \\times 2.5 = 1.625$ MDa; protein $= 0.35 \\times 2.5 = 0.875$ MDa.',
                'So (b): $1.625 + 0.875 = 2.5$ MDa — the split closes exactly, as a percentage split must.',
                'And (c): RNA dominates by about 2:1 — the ribosome is chemically an RNA machine (a ribozyme at its peptidyl-transferase heart, the 23S rRNA) with protein scaffolding, switches and aids around it.',
                'Hence: 1.625 MDa of RNA against 0.875 MDa of protein, closing at 2.5 MDa — an RNA machine with protein parts.',
              ],
              figures: [
                {
                  caption: 'The ribosome\u2019s two splits as stacked bars: subunits 64% (50S, 1.6 MDa) against 36% (30S, 0.9 MDa), then composition 65% rRNA (≈ 1.625 MDa) against 35% protein (≈ 0.875 MDa) — both ledgers closing at 2.5 MDa.',
                  svg: cell2AS2({ aria: 'Two stacked mass bars. The first splits sixty four percent for the 50S at 1.6 megadaltons against thirty six percent for the 30S at 0.9 megadaltons. The second splits sixty five percent rRNA at about 1.625 megadaltons against thirty five percent protein at about 0.875 megadaltons, both totalling 2.5 megadaltons.' }),
                },
              ],
              answer: '(a) rRNA ≈ 1.625 MDa, protein ≈ 0.875 MDa; (b) 1.625 + 0.875 = 2.5 MDa — closed; (c) RNA dominates ≈ 2:1 — the ribosome is an RNA machine (ribozyme) with protein parts.',
            },
            {
              q: 'Growth budget: a fast-growing census cell carries about 20,000 ribosomes; at the 60-minute doubling, about 15,000. (a) Compute the ratio. (b) Compute the rRNA nucleotides each census implies, at 4,566 nt per ribosome. (c) State the principle the difference expresses.',
              solution: [
                'Sol. Ratio first, then both censuses through the RNA lens, then the law.',
                'Now (a): $20{,}000 \\div 15{,}000 = 4/3$ — the fast cell carries one third more ribosomes than the 60-minute cell.',
                'So (b): the fast cell holds $20{,}000 \\times 4{,}566 = 91{,}320{,}000$ nt of rRNA; the 60-minute cell holds $15{,}000 \\times 4{,}566 = 68{,}490{,}000$ nt — a difference of 22,830,000 nt, about 22.8 million, the price of speed paid in RNA.',
                'And (c): the ribosome population IS the growth budget — ribosome census tracks growth rate, because protein-synthesis capacity is what doubling spends. Faster doubling means more factories; starving means fewer.',
                'Hence: ratio 4:3; 91,320,000 vs 68,490,000 nt of rRNA; the census is the budget.',
              ],
              figures: [
                {
                  caption: 'The growth budget as two bars to scale: about 20,000 ribosomes in the fast-growing cell against about 15,000 at the 60-minute doubling — ratio 4:3 — with the honesty note that the counts are orders of magnitude and the trend is the law.',
                  svg: cell2AS4({ aria: 'Two vertical bars to scale, the first taller at about twenty thousand ribosomes for fast growth, the second at about fifteen thousand for the sixty minute doubling, with a chip showing the ratio four to three and a note that the trend, not the integer, is the law.' }),
                },
              ],
              answer: '(a) 4:3; (b) 91,320,000 vs 68,490,000 nt of rRNA (gap ≈ 22.8 million); (c) the ribosome census tracks growth rate — the population is the growth budget.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Write the nucleoid\u2019s folding machinery as a register: (a) the enzyme and the sign of the supercoiling it introduces; (b) the four nucleoid-associated proteins with one-line jobs; (c) the classic loop count; (d) why the loops must be constrained at their bases.',
              solution: [
                'Sol. Four entries, each one pinned line — the register format the exams grade.',
                '(a) DNA gyrase, the bacterial type II topoisomerase, introduces NEGATIVE supercoiling — underwinding the helix, storing strain that makes strand separation cheaper for transcription and replication.',
                '(b) HU — the most abundant, a general bender of DNA wherever the architecture needs curvature; IHF — the sequence-specific kinker, building precise corners; H-NS — the bridging silencer of AT-rich (often imported) DNA; Fis — the growth-phase remodeller, shifting the architecture as the economy changes.',
                '(c) The classic model: about 50–100 supercoiled loop domains per chromosome — an honest range, method-dependent, but the architecture is the point.',
                '(d) Constrained bases localise the supercoils: a nick or break relaxes only its own loop, leaving the other domains wound — the loop architecture is damage control, so one cut cannot unwind the whole 1.58-mm library.',
                'Hence the register: gyrase (negative supercoils); HU bend, IHF kink, H-NS bridge, Fis shift; 50–100 loop domains; base-constrained so damage stays local.',
              ],
              answer: '(a) DNA gyrase — negative supercoiling; (b) HU bends, IHF kinks, H-NS bridges/silences, Fis remodels; (c) about 50–100 loop domains; (d) constrained bases localise supercoils so a nick relaxes only its own loop — damage control.',
            },
            {
              q: 'Match each inclusion body to its stored material and its users: phosphate granules (volutin), glycogen granules, PHB droplets, sulfur granules, gas vacuoles, magnetosomes. Then state (a) the metachromatic fact and (b) the one structural distinction of gas vacuoles.',
              solution: [
                'Sol. Six bodies, six stores, then the two exam hooks.',
                'Phosphate granules (volutin): polyphosphate reserves, found across a wide crop of bacterial species — the phosphate bank.',
                'Glycogen granules: a stored polymer of glucose — the general carbon-and-energy reserve, banked when carbon is abundant.',
                'PHB droplets: poly-beta-hydroxybutyrate, a lipid-like polyester — the carbon store of the PHB-accumulating bacteria, chemically closer to a plastic than to a sugar.',
                'Sulfur granules: elemental sulfur banked by the sulfur oxidisers that split hydrogen sulfide (H₂S) — fuel of the sulfur economy.',
                'Gas vacuoles: hollow, protein-walled floats of the aquatic and planktonic bacteria — buoyancy craft, not stored matter.',
                'Magnetosomes: chains of magnetite crystals in the magnetotactic bacteria — a magnetic compass for swimming along field lines.',
                'Now the hooks: (a) volutin is METACHROMATIC — stained with methylene blue, the polyphosphate shifts the dye\u2019s perceived colour toward red-violet, the property that named the granules metachromatic. (b) Gas vacuoles are the one inclusion that is a STRUCTURE, not a stored substance — a spindle of hollow protein used for buoyancy.',
                'Hence the register matched, with the metachromatic fact and the float distinction attached.',
              ],
              answer: 'Volutin = polyphosphate (metachromatic with methylene blue); glycogen = glucose polymer (carbon/energy); PHB = lipid-like polyester carbon store; sulfur = banked elemental sulfur from H₂S; gas vacuoles = protein floats for buoyancy; magnetosomes = magnetite compass chains.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The missing membrane is the polysome\u2019s cause. Write the causal chain in four links — no nuclear membrane → coupled transcription-translation → polysomes → growth economics — giving one number from the lesson\u2019s census to each link.',
              solution: [
                'Sol. Four links, one absence as first cause; pin a number to each link.',
                'Link 1 — no nuclear membrane: the chromosome lies naked in the cytoplasm — 4,639,221 bp folded about 790 times (788.67) into a 2-µm cell, no envelope between gene and reader.',
                'Link 2 — coupling: ribosomes board the mRNA while RNA polymerase is still transcribing it — translation before the message is finished. The eukaryote cannot run this pipeline: its messages must be finished, processed and exported first (chapter 4).',
                'Link 3 — polysomes: many ribosomes ride one message — beads on a string, each a complete 2.5-MDa machine; one transcript feeds a whole train, and the cell carries about 20,000 such machines (three rRNAs of 4,566 nt each).',
                'Link 4 — economics: growth rate scales with translation capacity — about 15,000 ribosomes at the 60-minute doubling, about 20,000 when growth is faster, fewer when starving. The ribosome census is the growth budget, and the missing membrane is what lets the pipeline run unpartitioned.',
                'Hence the chain: naked chromosome → coupling → polysome trains → the growth budget — the membrane\u2019s absence is the growth advantage\u2019s first cause.',
              ],
              answer: 'Naked chromosome (4,639,221 bp folded ≈ 790×) → ribosomes board nascent mRNA (coupling) → polysome trains (one 2.5-MDa machine each, ~20,000 per cell) → census tracks doubling (~15,000 at 60 min): the absent membrane is the growth advantage\u2019s first cause.',
            },
            {
              q: 'The honest-audit essay. Price each of these registers as this lesson does: (a) the mesosome — NCERT\u2019s line AND the modern view; (b) the 38% of genes with no attributed function; (c) the 31–34 protein count of the 50S; and (d) state the rule of honesty the lesson follows.',
              solution: [
                'Sol. Three honesty cases, one rule — audit each register for its provenance and its spread.',
                '(a) The mesosome: NCERT describes vesicular, tubular infoldings of the plasma membrane, characteristically seen in bacteria, with functions ascribed (cell-wall formation, DNA replication, respiration). The modern view, from cryo-fixation studies: mesosomes are artifacts of chemical fixation for electron microscopy — vitrified living cells show smooth membranes. Learn the school line; carry the caveat beside it.',
                '(b) The 38%: at the 1997 publication, 38% of 4,288 protein-coding genes had no attributed function — the abstract\u2019s own honesty. It is not a defect of the census but its discipline: unknowns marked, annotation provisional, the field\u2019s to-do list filed under one percentage.',
                '(c) The 31–34: the 50S protein count is printed as a range because counting conventions (merging or splitting near-identical proteins) and strain differences differ — a range is more honest than false precision.',
                '(d) The rule: print the number WITH its provenance and its spread — verbatim counts (4,639,221 bp), honest percentages (38%), honest ranges (31–34 proteins; 50–100 loops; about 20,000 ribosomes), and artifacts flagged (mesosomes). Every number in this lesson passes that rule; make every number you ever write pass it too.',
                'Hence the audit: a school line with its modern caveat; a percentage that marks its unknowns; a range instead of false precision — one rule: provenance and spread, printed.',
              ],
              answer: '(a) NCERT: vesicular infoldings with ascribed functions; modern view: fixation artifact (cryo-fixation shows smooth membranes) — learn both; (b) 38% unattributed at publication — the abstract\u2019s own honesty; (c) 31–34 printed as a range, not false precision; (d) print every number with its provenance and spread — verbatim counts, honest percentages, honest ranges, artifacts flagged.',
            },
          ],
        },
      ],
    },
  ],
}
