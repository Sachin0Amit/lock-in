import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 2 "The Prokaryotic Architecture" (OPENED +
 * CLOSED COMPLETE by the EXAM-GAP LANE RUN 11, 2026-12-11 — the
 * ALL-SUBJECTS rotation slot 2: biology; the whole chapter as a
 * four-seat swarm, one lesson per seat, on the ch.1 shape).
 *
 * The four seats: 2.1 'The Nucleoid and the Ribosomes' (cell201 —
 * 57/57 orchestrator-built engine after the part-only relaunch; 9,906
 * words, 4 + 4 figures; the E. coli census cell 0.5 x 2 um ~ 0.39 fL,
 * the genome 4,639,221 bp -> 1.58 mm folded ~790 times, 4,288 genes,
 * the 70S = 50S + 30S census with the 2.5/1.6/0.9 MDa ledger and the
 * 1,542/2,904/120-nt rRNAs, ~20,000 ribosomes, the inclusion-body
 * gallery, the mesosome told honestly); 2.2 'The Wall and the Gram
 * Stain' (cell202 — 115/115; 9,530 words, 4 + 4 figures; the NAG-NAM
 * beta-1,4 backbone with the L-Ala-D-Glu-meso-DAP-D-Ala stem,
 * lysozyme 1922 / penicillin 1928, the 20-80 vs 2-7 nm Gram ledger,
 * the 1884 four-step stain, the 10-genre example census); 2.3
 * 'Attachment and Motion' (cell203 — 55/55, ORCHESTRATOR-WRITTEN after
 * two empty seat deaths; 6,015 words, 4 + 4 figures; the capsule/slime
 * census, fimbriae 3-10 nm x 100-500, the sex pilus, the ring census
 * L/P/MS/C vs MS/C, the MotA/MotB proton motor at 18,000 rpm, 25 um/s
 * = 12.5 body lengths/s, run-and-tumble with the Brownian honesty, the
 * -trichous grammar); 2.4 'The Plasmid and the Endospore' (cell204 —
 * 118/118; 8,118 words, 4 + 4 figures; the F/R/Col/Ti plasmid census
 * with the 28.9% pUC copy arithmetic, F+ x F- -> both F+, Cohn 1876,
 * the core/cortex/coat spore cross-section, Ca-DPA 5-15% of dry
 * weight, the 121 C autoclave standard, the one-in-one-out law).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch02-wip/pin_check_cell201.py
 * (123/123 GREEN) pins every number the chapter prints; the four quiz
 * keys [2,1,0,2,3] / [0,4,1,0,3] / [3,3,0,1,4] / [1,0,4,2,2] are
 * pairwise distinct, distinct from ch.1's four, and library-fresh
 * against the 395-tuple banked dump (statistics ch.4's reserved
 * [4,3,1,2,0] untouched). Engine law held: all four engines green
 * before assembly. The assembler keeps each seat's prefixed helpers
 * (cell2A..cell2D); the shipped lesson objects are byte-pass-through
 * from the parts.
 *
 * THE EXPANSION NOTE: the book plan's ch.2 plannedLessons carried
 * THREE lines; the chapter summary's wall-and-peptidoglycan/Gram
 * register was homeless in those titles, so the exam-gap mandate added
 * the second lesson (cell202). The whole planned object is replaced at
 * the swap; recorded here, in WORKLOG and in the pointer history (the
 * run-3 record-don't-trim precedent, in reverse).
 */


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


/**
 * part-cell202.ts — the part file for CELL-BIOLOGY lesson 2.2
 * "The Wall and the Gram Stain" (EXAM-GAP LANE RUN 11, seat cell202, task 11-b).
 *
 * PLANNING NOTE (the expansion this lesson rides): the book plan's chapter 2
 * plannedLessons carried THREE lines, but the chapter's own summary prices the
 * wall-and-peptidoglycan craft together with the Gram stain — a topic the
 * three planned titles left homeless. The exam-gap mandate (include missing
 * topics) adds THIS lesson as the chapter's second seat; the expansion is
 * recorded in the assembler docstring, WORKLOG and pointer history (the
 * run-3 record-don't-trim precedent, in reverse). This file does NOT touch
 * book.ts — the orchestrator owns the swap.
 *
 * The lesson: the boundary of the prokaryotic cell — the three-part envelope
 * ladder (glycocalyx -> wall -> membrane), the peptidoglycan craft (NAG/NAM
 * backbone in beta-1,4 bonds, the NAM tetrapeptide stem
 * L-Ala-D-Glu-meso-DAP-D-Ala, direct vs pentaglycine cross-links, the two
 * knives: lysozyme 1922 and penicillin 1928), the Gram contrast (Gram+
 * 20-80 nm vs Gram- 2-7 nm, the ~2.9x edge ratio, teichoic acids, outer
 * membrane with LPS and porins, periplasm 12-15 nm), and the stain itself
 * (Hans Christian Gram, 1884; crystal violet -> iodine -> decolorizer ->
 * safranin; the purple/pink decision; the ten-genus census; mycoplasma
 * stains neither).
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by v-cell202.ts
 * (engine-wins-over-prose discipline).
 * Palette + helper discipline: vivid warm table only, palette block copied
 * verbatim from the ch.1 exemplar renamed c22, helpers prefixed cell2B so
 * sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c22 = {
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
const f22 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2B SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, the beta-1,4 compound keeps   */
/* its hyphen as a NAME, not an operator)                              */
/* ------------------------------------------------------------------ */
const r2B = (v: number): number => Math.round(v * 10) / 10

const cell2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c22.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2B(x)}" y="${r2B(y)}" font-family="${f22}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c22.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2BDot = (x: number, y: number, color = c22.ink, r = 3.4): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const cell2BRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2BEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2B(cx)}" cy="${r2B(cy)}" rx="${r2B(rx)}" ry="${r2B(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2BBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2BPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2B(x)},${r2B(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell2BArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c22.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell2BLine(x1, y1, x2, y2, color, w, dash) + cell2BHead(x2, y2, a, color, 8.5)
}

const cell2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the peptidoglycan craft: backbone, stems, bridge, two knives   */
/* ------------------------------------------------------------------ */
const cell2BFig1 = (o: { aria: string }): string => {
  const W = 980, H = 540
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the peptidoglycan craft: two sugars, one stem of four, one bridge of five, two knives', 13, c22.ink, 'middle', '700'))
  /* the backbone: 7 alternating boxes (NAG NAM NAG NAM NAG NAM NAG) */
  const bx = [48, 106, 164, 222, 280, 338, 396]
  const names = ['NAG', 'NAM', 'NAG', 'NAM', 'NAG', 'NAM', 'NAG']
  for (let i = 0; i < 7; i++) {
    parts.push(cell2BBlock(bx[i]!, 56, 50, 32, i % 2 === 0 ? c22.paper : c22.panel2, c22.green, 2))
    parts.push(cell2BTxt(bx[i]! + 25, 77, names[i]!, 11.5, i % 2 === 0 ? c22.tealInk : c22.orange, 'middle', '700'))
  }
  /* the beta-1,4 bond callout on junction 2 (between box 1 and box 2) */
  parts.push(cell2BLine(160, 48, 160, 56, c22.amber, 1.6))
  parts.push(cell2BTxt(160, 46, 'beta-1,4 bond', 11, c22.amber, 'middle', '700'))
  /* lysozyme scissors on junction 5 (between box 4 and box 5, x = 334) */
  parts.push(cell2BLine(324, 64, 344, 82, c22.red, 2.4))
  parts.push(cell2BLine(324, 82, 344, 64, c22.red, 2.4))
  parts.push(cell2BLine(348, 82, 426, 102, c22.red, 1.4, '3 3'))
  parts.push(cell2BTxt(430, 108, 'lysozyme cuts here (1922)', 11.5, c22.red, 'start', '700'))
  /* stem 1 under NAM box at x = 106, residues labelled on the LEFT */
  parts.push(cell2BLine(106, 88, 106, 97, c22.amber, 1.8))
  const ys1 = [106, 134, 162, 190]
  const res = ['L-Ala', 'D-Glu', 'meso-DAP', 'D-Ala']
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRing(106, ys1[i]!, 9, c22.paper, c22.green, 2))
    parts.push(cell2BTxt(93, ys1[i]! + 4, res[i]!, 11, c22.ink, 'end'))
  }
  /* stem 2 under NAM box at x = 222, residues labelled on the RIGHT */
  parts.push(cell2BLine(222, 88, 222, 97, c22.amber, 1.8))
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRing(222, ys1[i]!, 9, c22.paper, c22.green, 2))
    parts.push(cell2BTxt(235, ys1[i]! + 4, res[i]!, 11, c22.ink, 'start'))
  }
  /* the pentaglycine bridge: five small circles from stem-1 D-Ala to stem-2 meso-DAP */
  const t = [0.16, 0.32, 0.48, 0.64, 0.8]
  for (const tt of t) {
    const cx = 106 + tt * (222 - 106)
    const cy = 190 - tt * (190 - 162)
    parts.push(cell2BDot(cx, cy, c22.amber, 4))
  }
  parts.push(cell2BTxt(164, 215, 'the pentaglycine bridge', 11.5, c22.amber, 'middle', '700'))
  /* penicillin blocks the seal */
  parts.push(cell2BLine(150, 168, 172, 184, c22.orange, 2.6))
  parts.push(cell2BLine(172, 168, 150, 184, c22.orange, 2.6))
  parts.push(cell2BTxt(164, 236, 'penicillin blocks the seal (1928)', 11.5, c22.orange, 'middle', '700'))
  /* right panel 1 — the two knives */
  parts.push(cell2BRect(620, 56, 330, 124, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(785, 80, 'THE TWO KNIVES', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(636, 104, 'lysozyme hydrolyses the beta-1,4 bond', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 124, '(Fleming, 1922 — before penicillin)', 11.5, c22.tealInk, 'start'))
  parts.push(cell2BTxt(636, 144, 'penicillin blocks the transpeptidation', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 164, '(1928 — the cross-link never seals)', 11.5, c22.tealInk, 'start'))
  /* right panel 2 — the two cross-links */
  parts.push(cell2BRect(620, 196, 330, 124, c22.panel2, c22.green, 2))
  parts.push(cell2BTxt(785, 220, 'THE TWO CROSS-LINKS', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(636, 244, 'Gram-negative: direct, meso-DAP to D-Ala', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 264, 'Gram-positive: through the pentaglycine', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 284, 'bridge — five glycines long (gly5)', 11.5, c22.tealInk, 'start'))
  parts.push(cell2BTxt(636, 304, 'the stem: L-Ala-D-Glu-meso-DAP-D-Ala', 11.5, c22.amber, 'start'))
  /* right panel 3 — the verdict */
  parts.push(cell2BRect(620, 336, 330, 100, c22.paper, c22.orange, 2))
  parts.push(cell2BTxt(785, 360, 'WHY IT MATTERS', 12.5, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(636, 384, 'cut the backbone or block the seal and', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 404, 'the sacculus can no longer hold the', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(636, 424, 'cell against its own turgor pressure', 11.5, c22.tealInk, 'start'))
  /* bottom captions */
  parts.push(cell2BTxt(490, 490, 'the craft: NAG and NAM alternate; each NAM carries the tetrapeptide stem; the bridge seals wall to wall', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(490, 514, 'the two knives cut at the two joints: the backbone bond (lysozyme) and the cross-link seal (penicillin)', 11.5, c22.teal, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the two walls drawn to one scale (1 nm = 2.6 px)               */
/* ------------------------------------------------------------------ */
const cell2BFig2 = (o: { aria: string }): string => {
  const W = 980, H = 560
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the two walls drawn to one scale — 1 nm = 2.6 px — the contrast the Gram stain reads', 13, c22.ink, 'middle', '700'))
  /* ---- LEFT: Gram-positive ---- */
  parts.push(cell2BRect(60, 56, 390, 396, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(255, 84, 'GRAM-POSITIVE — the thick bare sacculus', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BLine(100, 132, 100, 344, c22.amber, 1.8))
  parts.push(cell2BHead(100, 128, 270, c22.amber, 8))
  parts.push(cell2BHead(100, 348, 90, c22.amber, 8))
  parts.push(cell2BTxt(100, 122, '20\u201380 nm', 11.5, c22.amber, 'middle', '700'))
  parts.push(cell2BBlock(110, 136, 290, 52, c22.panel2, c22.green, 2.2))
  parts.push(cell2BTxt(255, 166, 'teichoic + lipoteichoic acids', 11, c22.ink, 'middle', '700'))
  parts.push(cell2BBlock(110, 188, 290, 156, c22.paper, c22.green, 1.6))
  for (let i = 0; i < 4; i++) parts.push(cell2BLine(160 + i * 60, 196, 160 + i * 60, 336, c22.faint, 1.2, '4 4'))
  parts.push(cell2BTxt(255, 270, 'peptidoglycan, up to 80 nm of craft', 11.5, c22.tealInk, 'middle', '700'))
  parts.push(cell2BLine(110, 356, 400, 356, c22.green, 2.4))
  parts.push(cell2BLine(110, 366, 400, 366, c22.green, 2.4))
  parts.push(cell2BTxt(255, 392, 'plasma membrane', 11.5, c22.ink, 'middle'))
  parts.push(cell2BTxt(255, 420, 'holds the stain: PURPLE', 12, c22.orange, 'middle', '700'))
  /* ---- RIGHT: Gram-negative ---- */
  parts.push(cell2BRect(530, 56, 390, 396, c22.panel2, c22.green, 2))
  parts.push(cell2BTxt(725, 84, 'GRAM-NEGATIVE — thin wall plus outer membrane', 12.5, c22.ink, 'middle', '700'))
  /* LPS hairs above the outer membrane */
  for (let i = 0; i < 7; i++) parts.push(cell2BPath(`M ${604 + i * 36} 128 L ${604 + i * 36} 146`, c22.amber, 2))
  parts.push(cell2BTxt(725, 120, 'lipopolysaccharide (LPS)', 11, c22.amber, 'middle', '700'))
  /* outer membrane double line + porins */
  parts.push(cell2BLine(590, 146, 860, 146, c22.tealInk, 2.6))
  parts.push(cell2BLine(590, 154, 860, 154, c22.tealInk, 2.6))
  parts.push(cell2BBlock(656, 140, 18, 20, c22.paper, c22.tealInk, 1.8))
  parts.push(cell2BBlock(796, 140, 18, 20, c22.paper, c22.tealInk, 1.8))
  /* periplasm */
  parts.push(cell2BLine(590, 158, 590, 193, c22.amber, 1.6))
  parts.push(cell2BLine(860, 158, 860, 193, c22.amber, 1.6))
  parts.push(cell2BTxt(725, 180, 'periplasm 12\u201315 nm', 11, c22.ink, 'middle', '700'))
  /* thin PG band */
  parts.push(cell2BBlock(590, 193, 270, 18, c22.panel, c22.green, 1.6))
  parts.push(cell2BTxt(725, 206, 'peptidoglycan 2\u20137 nm', 11, c22.ink, 'middle', '700'))
  /* membrane */
  parts.push(cell2BLine(590, 222, 860, 222, c22.green, 2.4))
  parts.push(cell2BLine(590, 230, 860, 230, c22.green, 2.4))
  parts.push(cell2BTxt(725, 252, 'plasma membrane', 11.5, c22.ink, 'middle'))
  parts.push(cell2BTxt(725, 280, 'loses the complex: PINK', 12, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(725, 306, 'lipid A + core + O antigen', 11, c22.amber, 'middle'))
  parts.push(cell2BTxt(725, 326, 'porins span the outer membrane', 11, c22.tealInk, 'middle'))
  /* shared scale notes */
  parts.push(cell2BTxt(490, 482, 'one scale for both panels: 1 nm = 2.6 px — the Gram+ band is drawn at its 20 nm floor and can reach 80', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(490, 508, 'even the Gram+ floor (20 nm) is about 2.9 times the Gram- ceiling (7 nm): 20/7 = 2.857, printed as 2.9', 11.5, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(490, 532, 'the Gram- envelope spends its thickness on the outer membrane and the periplasm, not on wall', 11.5, c22.teal, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the four-step stain strip: the same smear, the decision drawn  */
/* ------------------------------------------------------------------ */
const cell2BFig3 = (o: { aria: string }): string => {
  const W = 980, H = 540
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the Gram stain, 1884: the same smear through the four steps — the decision drawn', 13, c22.ink, 'middle', '700'))
  const cols = [140, 380, 620, 860]
  const heads = ['1. crystal violet', '2. Gram\u2019s iodine', '3. the decolorizer', '4. safranin']
  for (let i = 0; i < 4; i++) parts.push(cell2BTxt(cols[i]!, 64, heads[i]!, 12.5, c22.ink, 'middle', '700'))
  for (let i = 0; i < 3; i++) parts.push(cell2BArrow(cols[i]! + 88, 60, cols[i + 1]! - 88, 60, c22.amber, 2.2))
  parts.push(cell2BTxt(52, 136, 'Gram+', 12, c22.ink, 'end', '700'))
  parts.push(cell2BTxt(52, 264, 'Gram-', 12, c22.orange, 'end', '700'))
  /* cell states per step: + row and - row */
  const plusFill = [c22.ink, c22.ink, c22.ink, c22.ink]
  const minusFill = [c22.ink, c22.ink, c22.paper, c22.orange]
  for (let c = 0; c < 4; c++) {
    /* Gram+ cell */
    parts.push(cell2BRect(cols[c]! - 75, 100, 150, 72, c22.panel, c22.green, 1.8))
    for (let k = 0; k < 5; k++) {
      parts.push(cell2BEllipse(cols[c]! - 48 + k * 24, 130 + (k % 2) * 10, 9, 6, plusFill[c]!, c22.green, 1.4))
      if (c === 1 || c === 2) parts.push(cell2BDot(cols[c]! - 48 + k * 24, 130 + (k % 2) * 10, c22.amber, 2))
    }
    /* Gram- cell */
    parts.push(cell2BRect(cols[c]! - 75, 228, 150, 72, c22.panel2, c22.green, 1.8))
    for (let k = 0; k < 5; k++) {
      const washed = c >= 2
      parts.push(cell2BEllipse(cols[c]! - 48 + k * 24, 258 + (k % 2) * 10, 9, 6, minusFill[c]!, washed ? c22.tealInk : c22.green, washed ? 1.6 : 1.4))
      if (c === 1 || (c === 2 && k % 2 === 0)) parts.push(cell2BDot(cols[c]! - 48 + k * 24, 258 + (k % 2) * 10, c22.amber, 2))
    }
  }
  /* step verdicts under each column */
  parts.push(cell2BTxt(cols[0]!, 322, 'both take the dye', 11, c22.ink, 'middle'))
  parts.push(cell2BTxt(cols[1]!, 322, 'the complex grows (iodine = mordant)', 11, c22.ink, 'middle'))
  parts.push(cell2BTxt(cols[2]!, 322, 'Gram- leaks: the OM dissolves', 11, c22.red, 'middle', '700'))
  parts.push(cell2BTxt(cols[3]!, 322, 'the verdict: purple vs pink', 11, c22.orange, 'middle', '700'))
  /* why bands */
  parts.push(cell2BRect(70, 344, 400, 88, c22.panel, c22.green, 2))
  parts.push(cell2BTxt(270, 368, 'WHY GRAM+ HOLDS', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(270, 392, 'the thick dehydrating wall traps the', 11.5, c22.ink, 'start'))
  parts.push(cell2BTxt(270, 412, 'crystal-violet\u2013iodine complex inside', 11.5, c22.ink, 'start'))
  parts.push(cell2BRect(510, 344, 400, 88, c22.panel2, c22.red, 2))
  parts.push(cell2BTxt(710, 368, 'WHY GRAM- GOES PINK', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(710, 392, 'the decolorizer dissolves the outer membrane;', 11.5, c22.ink, 'middle'))
  parts.push(cell2BTxt(710, 412, 'the thin PG cannot hold the complex', 11.5, c22.ink, 'middle'))
  /* stand-in annotation + closing line */
  parts.push(cell2BTxt(490, 458, 'palette note: purple is drawn as deep green ink and pink as vivid orange — warm-palette stand-ins, not the true stain colors', 11.5, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(490, 482, 'the chemistry, not the hue, is the exam: + holds the complex, \u2212 loses it at the decolorizer', 11.5, c22.teal, 'middle'))
  parts.push(cell2BTxt(490, 510, 'four steps, one decision — Hans Christian Gram, 1884', 11.5, c22.tealInk, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the thickness ledger: both PG ranges on one nanometre axis     */
/* ------------------------------------------------------------------ */
const cell2BFig4 = (o: { aria: string }): string => {
  const W = 980, H = 430
  const parts: string[] = []
  parts.push(cell2BTxt(490, 26, 'the thickness ledger: both peptidoglycan ranges on one nanometre axis', 13, c22.ink, 'middle', '700'))
  const xS = (nm: number): number => 80 + nm * 9.111
  /* bars */
  parts.push(cell2BBlock(xS(20), 110, xS(80) - xS(20), 46, c22.panel2, c22.green, 2.2))
  parts.push(cell2BTxt((xS(20) + xS(80)) / 2, 138, 'Gram-positive wall: 20\u201380 nm', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BBlock(xS(2), 190, xS(7) - xS(2), 46, c22.green, c22.green, 2))
  parts.push(cell2BLine(xS(7) + 8, 213, 250, 213, c22.amber, 1.6))
  parts.push(cell2BTxt(256, 218, 'Gram-negative PG: 2\u20137 nm', 12, c22.ink, 'start', '700'))
  /* ratio chips */
  parts.push(cell2BRect(600, 188, 300, 34, c22.panel, c22.amber, 1.8))
  parts.push(cell2BTxt(750, 210, 'floor vs ceiling: 20/7 = 2.857 \u2248 2.9', 12, c22.orange, 'middle', '700'))
  parts.push(cell2BRect(600, 230, 300, 34, c22.panel, c22.amber, 1.8))
  parts.push(cell2BTxt(750, 252, 'extreme vs extreme: 80/2 = 40', 12, c22.ink, 'middle', '700'))
  parts.push(cell2BRect(600, 272, 300, 30, c22.paper, c22.amber, 1.6))
  parts.push(cell2BTxt(750, 292, 'midpoints: 50 vs 4.5 = about 11 times', 11.5, c22.tealInk, 'middle'))
  /* drop lines to the axis */
  for (const [x, y1] of [[xS(20), 156], [xS(80), 156], [xS(2), 236], [xS(7), 236]] as Array<[number, number]>) {
    parts.push(cell2BLine(x, y1, x, 330, c22.amber, 1.4, '2 3'))
  }
  /* axis */
  parts.push(cell2BLine(80, 334, 900, 334, c22.ink, 2.4))
  parts.push(cell2BHead(912, 334, 0, c22.ink, 9))
  for (let nm = 0; nm <= 90; nm += 10) {
    parts.push(cell2BLine(xS(nm), 328, xS(nm), 340, c22.ink, 1.6))
    parts.push(cell2BTxt(xS(nm), 358, String(nm), 11, c22.amber, 'middle'))
  }
  parts.push(cell2BTxt(930, 338, 'nm', 11.5, c22.ink, 'start', '700'))
  /* captions */
  parts.push(cell2BTxt(490, 388, 'the honest read: even the thinnest Gram-positive wall clears the thickest Gram-negative peptidoglycan by about 2.9 times', 11.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(490, 412, 'the Gram- envelope spends its extra thickness on the outer membrane and the periplasm, not on wall', 11.5, c22.teal, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the Gram-negative fate, step by step          */
/* ------------------------------------------------------------------ */
const cell2BS1 = (o: { aria: string }): string => {
  const W = 760, H = 400
  const parts: string[] = []
  parts.push(cell2BTxt(380, 26, 'the Gram-negative fate, step by step: where the complex goes', 12.5, c22.ink, 'middle', '700'))
  const nodes = [
    ['step 1 — crystal violet: every cell takes', 'the dye; nothing has been decided yet'],
    ['step 2 — iodine, the mordant: the', 'crystal-violet\u2013iodine complex grows inside'],
    ['step 3 — the decolorizer: the outer membrane', 'dissolves; the thin PG cannot hold the', 'complex, and it leaks away'],
    ['step 4 — safranin, the counterstain:', 'recolors the emptied cell PINK'],
  ]
  const ys = [46, 128, 210, 306]
  const hts = [64, 64, 80, 64]
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRect(190, ys[i]!, 380, hts[i]!, i === 3 ? c22.panel2 : c22.panel, i === 3 ? c22.orange : c22.amber, 2))
    const lines = nodes[i]!
    for (let k = 0; k < lines.length; k++) {
      parts.push(cell2BTxt(380, ys[i]! + 22 + k * 20, lines[k]!, 11.5, i === 2 ? c22.red : c22.ink, 'middle'))
    }
    if (i < 3) parts.push(cell2BArrow(380, ys[i]! + hts[i]! + 2, 380, ys[i + 1]! - 2, c22.amber, 2.2))
  }
  parts.push(cell2BTxt(380, 388, 'the Gram+ path: the same four steps, but the thick wall keeps the complex — purple throughout', 11.5, c22.tealInk, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the census sorter (ten genera, three verdicts)*/
/* ------------------------------------------------------------------ */
const cell2BS2 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const parts: string[] = []
  parts.push(cell2BTxt(390, 26, 'the census sorter: ten genera, three verdicts', 12.5, c22.ink, 'middle', '700'))
  /* purple bin */
  parts.push(cell2BRect(50, 52, 280, 244, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(190, 78, 'PURPLE — Gram-positive', 12.5, c22.ink, 'middle', '700'))
  const gp = ['Staphylococcus aureus', 'Streptococcus', 'Bacillus', 'Clostridium']
  for (let i = 0; i < 4; i++) {
    parts.push(cell2BRect(70, 96 + i * 46, 240, 34, c22.ink, c22.green, 1.6))
    parts.push(cell2BTxt(190, 118 + i * 46, gp[i]!, 11.5, c22.white, 'middle', '700'))
  }
  /* pink bin */
  parts.push(cell2BRect(360, 52, 220, 244, c22.panel2, c22.orange, 2))
  parts.push(cell2BTxt(470, 78, 'PINK — Gram-negative', 12.5, c22.ink, 'middle', '700'))
  const gn = ['E. coli', 'Salmonella', 'Neisseria', 'Vibrio', 'Pseudomonas']
  for (let i = 0; i < 5; i++) {
    parts.push(cell2BRect(375, 94 + i * 38, 190, 30, c22.orange, c22.red, 1.4))
    parts.push(cell2BTxt(470, 114 + i * 38, gn[i]!, 11.5, c22.white, 'middle', '700'))
  }
  /* neither bin */
  parts.push(cell2BRect(610, 52, 130, 244, c22.paper, c22.red, 2))
  parts.push(cell2BTxt(675, 78, 'NEITHER', 12.5, c22.red, 'middle', '700'))
  parts.push(cell2BRect(628, 108, 94, 52, c22.paper, c22.red, 1.8))
  parts.push(cell2BTxt(675, 130, 'mycoplasma', 11.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(675, 150, '100 nm, no wall', 11, c22.tealInk, 'middle'))
  parts.push(cell2BTxt(675, 190, 'no wall,', 11, c22.tealInk, 'middle'))
  parts.push(cell2BTxt(675, 208, 'no verdict', 11, c22.tealInk, 'middle'))
  parts.push(cell2BTxt(390, 322, 'the wall decides: thick PG holds, thin PG leaks, no PG cannot', 11.5, c22.tealInk, 'middle', '700'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the edge ratio at a glance                    */
/* ------------------------------------------------------------------ */
const cell2BS3 = (o: { aria: string }): string => {
  const W = 760, H = 300
  const parts: string[] = []
  parts.push(cell2BTxt(380, 26, 'the edge ratio at a glance: 20 nm against 7 nm', 12.5, c22.ink, 'middle', '700'))
  parts.push(cell2BTxt(80, 70, 'Gram+ floor: 20 nm', 11.5, c22.ink, 'start', '700'))
  parts.push(cell2BBlock(80, 80, 200, 44, c22.panel2, c22.green, 2))
  parts.push(cell2BTxt(80, 170, 'Gram- ceiling: 7 nm', 11.5, c22.ink, 'start', '700'))
  parts.push(cell2BBlock(80, 180, 70, 44, c22.green, c22.green, 2))
  parts.push(cell2BRect(420, 110, 280, 66, c22.panel, c22.amber, 2))
  parts.push(cell2BTxt(560, 142, '20/7 \u2248 2.9', 14, c22.orange, 'middle', '700'))
  parts.push(cell2BTxt(560, 164, 'the honest edge comparison', 11, c22.ink, 'middle'))
  parts.push(cell2BTxt(380, 264, 'the exam question is the EDGES: the thinnest Gram+ wall is still about 2.9 times the thickest Gram- PG', 11.5, c22.tealInk, 'middle'))
  return cell2BSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-cell203.ts — the part file for CELL-BIOLOGY lesson 2.3
 * "Attachment and Motion" (EXAM-GAP LANE RUN 11, task 11-c —
 * ORCHESTRATOR-WRITTEN: the seat died empty twice on the gateway wall,
 * so the orchestrator authored this lesson solo per the runs 5-9
 * precedent; the engine v-cell203.ts is also orchestrator-built).
 *
 * The lesson: everything that hangs OUTSIDE the wall priced in 2.2 —
 * the glycocalyx (capsule organized/attached against the slime layer's
 * loose film), the fimbriae (3-10 nm bristles, 100-500 per cell) and
 * the pili (of pilin; the sex pilus 1-10 per cell, the conjugation
 * bridge whose transfer arithmetic lands in 2.4), and the flagellum —
 * filament ~20 nm of flagellin, the basal-body ring census (Gram-
 * four rings L/P/MS/C against Gram+ two rings MS/C), the MotA/MotB
 * stator driven by H+, up to ~300 revolutions per second (18,000 rpm),
 * of the order of a thousand protons per revolution; the speed ledger
 * at the chapter's census cell: 25 µm/s = 12.5 body lengths per second;
 * then run-and-tumble (runs ~1 s, tumbles ~0.1 s, CCW run / CW tumble)
 * and the -trichous taxonomy census.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by v-cell203.ts.
 * Palette + helper discipline: vivid warm table only, palette block
 * copied verbatim from the ch.1 exemplar renamed c23, helpers prefixed
 * cell2C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c23 = {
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
const f23 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2C SVG helpers (plain text only — no $ in content: ranges use   */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r2C = (v: number): number => Math.round(v * 10) / 10

const cell2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c23.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2C(x)}" y="${r2C(y)}" font-family="${f23}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c23.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2CDot = (x: number, y: number, color = c23.ink, r = 3.4): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const cell2CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2CEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2C(cx)}" cy="${r2C(cy)}" rx="${r2C(rx)}" ry="${r2C(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2CBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2CPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<path d="M ${r2C(p1[0]!)} ${r2C(p1[1]!)} L ${r2C(x)} ${r2C(y)} L ${r2C(p2[0]!)} ${r2C(p2[1]!)}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`
}

/* the census cell: a rod drawn at 1 µm = 58 px */
const cell2CRod = (cx: number, cy: number, lenPx: number, widePx: number, fill: string, stroke: string): string =>
  `<rect x="${r2C(cx - lenPx / 2)}" y="${r2C(cy - widePx / 2)}" width="${r2C(lenPx)}" height="${r2C(widePx)}" rx="${r2C(widePx / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>`

/* ------------------------------------------------------------------ */
/* figure builders — plain text labels only (the BOOK_FORMAT law)      */
/* ------------------------------------------------------------------ */

/* F1 — capsule against slime layer on the same wall */
const fig23C1 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(300, 26, 'The glycocalyx: two coatings on the same wall', 15, c23.ink, 'middle', '700'))
  // left: the capsule — a thick organized coat hugging an E. coli rod
  parts.push(cell2CTxt(190, 58, 'The capsule — organized, firmly attached', 12.5, c23.tealInk, 'middle', '700'))
  parts.push(`<rect x="${r2C(110)}" y="${r2C(80)}" width="${r2C(160)}" height="${r2C(56)}" rx="28" fill="${c23.panel}" stroke="${c23.amber}" stroke-width="2" stroke-dasharray="5 3"/>`)
  parts.push(cell2CRod(190, 108, 116, 28, c23.panel2, c23.green))
  parts.push(cell2CTxt(190, 113, 'cell', 11, c23.tealInk, 'middle', '600'))
  parts.push(cell2CTxt(190, 158, 'the coat hugs the wall in a set shape', 11, c23.teal, 'middle', '400'))
  // right: the slime layer — a loose unorganized film
  parts.push(cell2CTxt(430, 58, 'The slime layer — loose, unorganized', 12.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CRod(430, 108, 116, 28, c23.panel2, c23.green))
  parts.push(cell2CDot(388, 96, c23.amber, 2.6), cell2CDot(402, 128, c23.amber, 2.6), cell2CDot(418, 90, c23.amber, 2.6))
  parts.push(cell2CDot(436, 124, c23.amber, 2.6), cell2CDot(452, 96, c23.amber, 2.6), cell2CDot(466, 120, c23.amber, 2.6))
  parts.push(cell2CDot(474, 88, c23.amber, 2.6), cell2CDot(398, 112, c23.amber, 2.2), cell2CDot(458, 108, c23.amber, 2.2))
  parts.push(cell2CTxt(430, 158, 'the film drips off — biofilm glue', 11, c23.teal, 'middle', '400'))
  // the verdict strip
  parts.push(cell2CBlock(70, 178, 480, 44, c23.paper, c23.sep, 1.4))
  parts.push(cell2CTxt(310, 196, 'Same wall beneath. The capsule is a set coat the cell wears out;', 11.5, c23.ink, 'middle', '600'))
  parts.push(cell2CTxt(310, 212, 'the slime layer is a loose film it sheds into the world.', 11.5, c23.ink, 'middle', '600'))
  return `<svg viewBox="0 0 620 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The capsule against the slime layer">${parts.join('')}</svg>`
}

/* F2 — the appendage census at one scale (1 nm = 0.55 px) */
const fig23C2 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(350, 26, 'The appendage census at one scale', 15, c23.ink, 'middle', '700'))
  // lane 1 — the fimbriae forest (100-500 per cell, 3-10 nm wide)
  parts.push(cell2CRod(120, 96, 84, 34, c23.panel2, c23.green))
  for (let i = 0; i < 12; i++) {
    const x = 84 + (i % 6) * 14
    const y = 74 + Math.floor(i / 6) * 46
    const dy = i % 2 === 0 ? -12 : 12
    parts.push(cell2CLine(x, y, x + 6, y + dy, c23.amber, 1.6))
    parts.push(cell2CDot(x + 6, y + dy, c23.amber, 1.6))
  }
  parts.push(cell2CTxt(120, 152, 'FIMBRIAE — 3\u201310 nm wide, 100\u2013500 per cell', 11.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CTxt(120, 168, 'the grip: attach to tissues and surfaces', 11, c23.teal, 'middle', '400'))
  // lane 2 — the sex pilus (longer, 1-10 per cell)
  parts.push(cell2CRod(340, 96, 84, 34, c23.panel2, c23.green))
  parts.push(cell2CPath('M 382 96 C 420 66, 452 66, 486 96', c23.orange, 4.4))
  parts.push(cell2CDot(486, 96, c23.orange, 3))
  parts.push(cell2CTxt(340, 152, 'SEX PILUS — of pilin, 1\u201310 per cell', 11.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CTxt(340, 168, 'the hand-over: the conjugation bridge (2.4)', 11, c23.teal, 'middle', '400'))
  // lane 3 — the flagellum (filament ~20 nm thick, motor at base)
  parts.push(cell2CRod(560, 96, 84, 34, c23.panel2, c23.green))
  parts.push(cell2CPath('M 518 96 C 496 70, 470 62, 440 70 C 416 78, 402 96, 396 116', c23.red, 5.6))
  parts.push(cell2CRing(518, 96, 8, c23.paper, c23.green, 2))
  parts.push(cell2CTxt(560, 152, 'FLAGELLUM — filament ~20 nm, flagellin', 11.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CTxt(560, 168, 'the swim: the rotary motor at its base', 11, c23.teal, 'middle', '400'))
  // the honesty strip: the appendages are drawn at a COMMON RELATIVE scale
  // (true nm widths cannot share an axis with a 2 um cell on one canvas)
  parts.push(cell2CTxt(350, 200, 'drawn at a common relative scale — widths and counts pinned in the labels', 10.5, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 700 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fimbriae, sex pilus and flagellum at one scale">${parts.join('')}</svg>`
}

/* F3 — the basal-body ring census (Gram-negative four vs Gram-positive two) */
const fig23C3 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(310, 26, 'The ring census: the basal body of both walls', 15, c23.ink, 'middle', '700'))
  // LEFT — Gram-negative: four rings L, P, MS, C through four layers
  parts.push(cell2CTxt(200, 56, 'Gram-negative — FOUR rings', 12.5, c23.tealInk, 'middle', '700'))
  // the envelope layers (top = outside)
  const layers = [
    ['LPS', c23.panel, 66], ['peptidoglycan', c23.panel2, 90], ['plasma membrane', c23.panel, 114],
  ] as Array<[string, string, number]>
  for (const [label, fill, y] of layers) {
    parts.push(cell2CBlock(70, y, 260, 16, fill, c23.amber, 1.4))
    parts.push(cell2CTxt(76, y + 12, label, 9.5, c23.tealInk, 'start', '600'))
  }
  parts.push(cell2CRing(196, 74, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 78, 'L ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CRing(196, 98, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 102, 'P ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CRing(196, 122, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 126, 'MS ring', 10.5, c23.orange, 'start', '700'))
  // the rotor rod + hook + filament below
  parts.push(cell2CLine(200, 114, 200, 168, c23.green, 4))
  parts.push(cell2CRing(200, 114, 7, c23.paper, c23.green, 2))
  parts.push(cell2CRing(200, 150, 7, c23.paper, c23.green, 2))
  parts.push(cell2CRing(196, 150, 7, c23.paper, c23.orange, 2))
  parts.push(cell2CTxt(212, 154, 'C ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CPath('M 200 168 C 200 184, 192 192, 178 198', c23.red, 5))
  parts.push(cell2CTxt(160, 208, 'hook + filament', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CTxt(200, 236, 'L \u00b7 P \u00b7 MS \u00b7 C — a ring for every layer', 11.5, c23.ink, 'middle', '600'))
  // RIGHT — Gram-positive: two rings MS, C
  parts.push(cell2CTxt(480, 56, 'Gram-positive — TWO rings', 12.5, c23.tealInk, 'middle', '700'))
  parts.push(cell2CBlock(350, 66, 260, 16, c23.panel, c23.amber, 1.4))
  parts.push(cell2CTxt(356, 78, 'peptidoglycan (thick, 20\u201380 nm)', 9.5, c23.tealInk, 'start', '600'))
  parts.push(cell2CBlock(350, 90, 260, 16, c23.panel2, c23.amber, 1.4))
  parts.push(cell2CTxt(356, 102, 'plasma membrane', 9.5, c23.tealInk, 'start', '600'))
  parts.push(cell2CTxt(496, 102, 'MS ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CLine(480, 90, 480, 168, c23.green, 4))
  parts.push(cell2CRing(480, 90, 7, c23.paper, c23.green, 2))
  parts.push(cell2CRing(480, 150, 7, c23.paper, c23.green, 2))
  parts.push(cell2CTxt(496, 158, 'C ring', 10.5, c23.orange, 'start', '700'))
  parts.push(cell2CPath('M 480 168 C 480 184, 472 192, 458 198', c23.red, 5))
  parts.push(cell2CTxt(440, 208, 'hook + filament', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CTxt(480, 236, 'MS \u00b7 C — no outer membrane, no outer rings', 11.5, c23.ink, 'middle', '600'))
  // the verdict
  parts.push(cell2CBlock(80, 252, 480, 40, c23.paper, c23.sep, 1.4))
  parts.push(cell2CTxt(320, 270, 'The ring count reads lesson 2.2\u2019s table: the extra L and P rings', 11.5, c23.ink, 'middle', '600'))
  parts.push(cell2CTxt(320, 286, 'are exactly the extra layers the Gram-negative envelope wears.', 11.5, c23.ink, 'middle', '600'))
  return `<svg viewBox="0 0 640 304" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Basal body rings: Gram-negative four, Gram-positive two">${parts.join('')}</svg>`
}

/* F4 — the run-and-tumble path with an attractant gradient */
const fig23C4 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(310, 26, 'Run-and-tumble \u2014 swimming by bias', 15, c23.ink, 'middle', '700'))
  // the gradient: attractant concentration rising to the right
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 52
    parts.push(cell2CBlock(x, 52, 34, 12 + i * 2.4, c23.panel, c23.amber, 1))
    parts.push(cell2CDot(x + 17, 44, c23.orange, 2 + i * 0.16))
  }
  parts.push(cell2CTxt(310, 40, 'the attractant gradient \u2014 concentration rises to the right', 11.5, c23.orange, 'middle', '700'))
  // the path: long runs rightward, short runs leftward, tumbles as dots
  const runs: Array<[number, number, number, number, string]> = [
    [90, 150, 168, 142, 'run'], [168, 142, 246, 118, 'run'], [246, 118, 320, 100, 'run'],
    [320, 100, 372, 108, 'short'], [372, 108, 300, 132, 'tumble-back'], [300, 132, 396, 96, 'run'],
    [396, 96, 500, 76, 'run'], [500, 76, 584, 60, 'run'],
  ]
  for (const [x1, y1, x2, y2, kind] of runs) {
    const w = kind === 'tumble-back' ? 3 : 4.6
    const col = kind === 'tumble-back' ? c23.teal : kind === 'short' ? c23.amber : c23.green
    parts.push(cell2CPath(`M ${x1} ${y1} L ${x2} ${y2}`, col, w))
    parts.push(cell2CHead(x2, y2, (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, col, 8))
    if (kind === 'tumble-back') parts.push(cell2CRing(x2, y2, 6.5, c23.paper, c23.teal, 2))
  }
  parts.push(cell2CTxt(128, 166, 'run ~1 s', 10.5, c23.green, 'middle', '700'))
  parts.push(cell2CTxt(348, 128, 'tumble ~0.1 s', 10.5, c23.teal, 'middle', '700'))
  parts.push(cell2CTxt(540, 92, 'longer runs', 10.5, c23.green, 'middle', '700'))
  // the legend
  parts.push(cell2CBlock(80, 196, 480, 40, c23.paper, c23.sep, 1.4))
  parts.push(cell2CTxt(320, 212, 'CCW bundles the filaments and the cell runs; CW breaks the bundle', 11.5, c23.ink, 'middle', '600'))
  parts.push(cell2CTxt(320, 228, 'and it tumbles. Up the gradient, the runs lengthen \u2014 chemotaxis.', 11.5, c23.ink, 'middle', '600'))
  return `<svg viewBox="0 0 620 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Run-and-tumble path with an attractant gradient">${parts.join('')}</svg>`
}

/* S1 — the ring-count census chart (solution figure) */
const sol23C1 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(200, 22, 'The ring census, side by side', 12.5, c23.ink, 'middle', '700'))
  parts.push(cell2CBlock(60, 40, 36, 60, c23.panel, c23.amber, 1.4))
  parts.push(cell2CTxt(78, 106, 'Gram\u2212: 4 rings', 11, c23.ink, 'middle', '700'))
  parts.push(cell2CTxt(78, 120, 'L, P, MS, C', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CBlock(220, 40, 36, 30, c23.panel2, c23.amber, 1.4))
  parts.push(cell2CTxt(238, 76, 'Gram+: 2 rings', 11, c23.ink, 'middle', '700'))
  parts.push(cell2CTxt(238, 90, 'MS, C', 10, c23.teal, 'middle', '400'))
  parts.push(cell2CLine(56, 130, 280, 130, c23.teal, 1.4))
  parts.push(cell2CTxt(168, 146, 'bar height = ring count', 10, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 340 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ring count bars: four versus two">${parts.join('')}</svg>`
}

/* S2 — the body-lengths-per-second bar (solution figure) */
const sol23C2 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(210, 22, 'Body lengths per second at the pin speed', 12.5, c23.ink, 'middle', '700'))
  // E. coli: 25/2 = 12.5
  parts.push(cell2CBlock(60, 40, 250, 26, c23.panel, c23.green, 1.6))
  parts.push(cell2CTxt(70, 57, 'E. coli (2 µm cell at 25 µm/s) = 12.5', 11, c23.ink, 'start', '700'))
  // sprinter: ~5
  parts.push(cell2CBlock(60, 76, 100, 26, c23.panel2, c23.amber, 1.6))
  parts.push(cell2CTxt(70, 93, 'Olympic sprinter ~ 5', 11, c23.ink, 'start', '700'))
  parts.push(cell2CLine(56, 112, 340, 112, c23.teal, 1.4))
  parts.push(cell2CTxt(210, 130, 'bars to scale: 12.5 vs ~5 body lengths per second', 10, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Body lengths per second bars">${parts.join('')}</svg>`
}

/* S3 — the run/tumble timing strip (solution figure) */
const sol23C3 = (): string => {
  const parts: string[] = []
  parts.push(cell2CTxt(210, 22, 'One second of swimming, timed', 12.5, c23.ink, 'middle', '700'))
  // timeline: run 0-0.7, tumble 0.7-0.8, run 0.8-1.0
  parts.push(cell2CBlock(50, 44, 196, 24, c23.panel, c23.green, 1.6))
  parts.push(cell2CTxt(148, 60, 'run (CCW) 0.7 s', 10.5, c23.ink, 'middle', '700'))
  parts.push(cell2CBlock(246, 44, 28, 24, c23.panel2, c23.teal, 1.6))
  parts.push(cell2CTxt(260, 94, 'tumble (CW) 0.1 s', 10, c23.tealInk, 'middle', '700'))
  parts.push(cell2CBlock(274, 44, 56, 24, c23.panel, c23.green, 1.6))
  parts.push(cell2CTxt(322, 60, 'run', 10.5, c23.ink, 'middle', '700'))
  parts.push(cell2CLine(50, 76, 350, 76, c23.teal, 1.4))
  for (const [x, t] of [[50, '0'], [150, '0.5 s'], [250, '0.8 s'], [350, '1.0 s']] as Array<[number, string]>) {
    parts.push(cell2CLine(x, 70, x, 82, c23.teal, 1.4))
    parts.push(cell2CTxt(x, 112, t, 10, c23.teal, 'middle', '600'))
  }
  parts.push(cell2CTxt(210, 130, 'the run\u2019s distance at 25 µm/s: about 17 µm in 0.7 s, ~25 µm in a full second', 10, c23.teal, 'middle', '400'))
  return `<svg viewBox="0 0 420 142" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Run and tumble timing strip">${parts.join('')}</svg>`
}


/**
 * part-cell204.ts — the part file for CELL-BIOLOGY lesson 2.4
 * "The Plasmid and the Endospore" (EXAM-GAP LANE RUN 11, seat cell204,
 * task 11-d).
 *
 * The lesson: the prokaryote's two OPTIONAL extras — the small extra
 * circle that carries resistance (the plasmid: F, ColE1, pUC18, R, Ti;
 * copy number and the episome; the conjugation payoff of 2.3's sex
 * pilus) and survival's hardest form (the endospore: Bacillus and
 * Clostridium, Cohn 1876, the five-layer cross-section, calcium
 * dipicolinate, the heat ladder from boiling to the autoclave, the
 * one-in-one-out law, the position census).
 *
 * Every number printed here is pinned by docs/research/cellbio-ch02-wip/
 * pin_check_cell201.py (123/123 GREEN) and re-audited by v-cell204.ts.
 * Palette + helper discipline: vivid warm table only, prefixed helpers
 * cell2D so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c24 = {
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
const f24 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell2D SVG helpers (plain text only — no $, no caret; NO ASCII      */
/* hyphen in <text> content: ranges use the en dash, minus U+2212)     */
/* ------------------------------------------------------------------ */
const r2D = (v: number): number => Math.round(v * 10) / 10

const cell2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c24.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2D(x)}" y="${r2D(y)}" font-family="${f24}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c24.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2DRing = (cx: number, cy: number, r: number, fill: string, stroke: string, w = 1.8, dash = ''): string =>
  `<circle cx="${r2D(cx)}" cy="${r2D(cy)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r2D(cx)}" cy="${r2D(cy)}" rx="${r2D(rx)}" ry="${r2D(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell2DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, rx = 0): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" ${rx ? `rx="${rx}"` : ''}fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell2DPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell2DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r2D(x)},${r2D(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell2DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c24.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell2DLine(x1, y1, x2, y2, color, w, dash) + cell2DHead(x2, y2, a, color, 8.5)
}

const cell2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the plasmid gallery: the chromosome circle and its four        */
/* satellites drawn to one log scale (radii ∝ log10 of the length)     */
/* ------------------------------------------------------------------ */
const cell2DFig1 = (o: { aria: string }): string => {
  const W = 980, H = 460
  const parts: string[] = []
  parts.push(cell2DTxt(490, 28, 'the plasmid gallery: the chromosome and its four satellites, one logarithmic scale', 13, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(490, 58, 'radii grow with the logarithm of length; on a linear scale the four plasmids would be dots', 12, c24.tealInk, 'middle', '700'))
  /* the five circles, r = 22 x (log10 bp − 2.6) */
  parts.push(cell2DRing(280, 210, 89.5, c24.white, c24.green, 3))
  parts.push(cell2DRing(450, 210, 59.4, c24.panel2, c24.green, 2.4))
  parts.push(cell2DRing(590, 210, 52.8, c24.panel2, c24.green, 2.4))
  parts.push(cell2DRing(705, 210, 26.9, c24.panel2, c24.green, 2.4))
  parts.push(cell2DRing(800, 210, 18.2, c24.panel2, c24.green, 2.4))
  /* satellite gene dots, a few amber and orange */
  parts.push(`<circle cx="270" cy="196" r="3" fill="${c24.amber}"/>`)
  parts.push(`<circle cx="298" cy="222" r="3" fill="${c24.amber}"/>`)
  parts.push(`<circle cx="262" cy="228" r="2.6" fill="${c24.sep}"/>`)
  parts.push(`<circle cx="286" cy="184" r="2.6" fill="${c24.orange}"/>`)
  /* labels under each circle: name, length, role */
  parts.push(cell2DTxt(280, 330, 'chromosome', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(280, 352, '4,639,221 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(280, 372, 'the fertility register', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(450, 330, 'Ti plasmid', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(450, 352, '~200,000 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(450, 372, 'crown gall genes', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(590, 330, 'F plasmid', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(590, 352, '~100,000 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(590, 372, 'conjugation', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(705, 330, 'ColE1', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(705, 352, '6,646 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(705, 372, 'colicins', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(800, 330, 'pUC18', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(800, 352, '2,686 bp', 12, c24.amber, 'middle'))
  parts.push(cell2DTxt(800, 372, 'cloning workhorse', 11.5, c24.tealInk, 'middle'))
  /* the verdict band */
  parts.push(cell2DRect(40, 398, 900, 50, c24.panel, c24.amber, 1.8, 10))
  parts.push(cell2DTxt(490, 416, 'F is 2.16% of the chromosome\u2019s bp; pUC18 at full copy number reaches 28.9% of the genome\u2019s bp', 12, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(490, 438, 'log scale honest: Ti is twice F; ColE1 is 2.5 times pUC18; the chromosome is 1,727 times pUC18', 11.5, c24.tealInk, 'middle'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the conjugation payoff: F+ donor, sex pilus bridge, one F      */
/* copy crossing, and the census law verdict                           */
/* ------------------------------------------------------------------ */
const cell2DFig2 = (o: { aria: string }): string => {
  const W = 980, H = 420
  const parts: string[] = []
  parts.push(cell2DTxt(490, 28, 'the conjugation payoff: one bridge, one copy, two donors', 13, c24.ink, 'middle', '700'))
  /* the two cells */
  parts.push(cell2DEllipse(240, 200, 110, 85, c24.panel2, c24.green, 2.6))
  parts.push(cell2DEllipse(740, 200, 110, 85, c24.white, c24.green, 2.6))
  parts.push(cell2DRing(240, 200, 16, c24.panel, c24.orange, 1.8))
  parts.push(cell2DTxt(240, 204, 'F', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(240, 88, 'F\u207a donor cell', 12.5, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(740, 88, 'F\u207b recipient cell', 12.5, c24.ink, 'middle', '700'))
  /* the sex pilus bridge + the travelling copy */
  parts.push(cell2DLine(350, 200, 630, 200, c24.amber, 3.5))
  parts.push(cell2DTxt(490, 150, 'the sex pilus bridge of 2.3', 12, c24.amber, 'middle', '700'))
  parts.push(cell2DRing(490, 200, 11, c24.white, c24.orange, 2.4))
  parts.push(cell2DTxt(490, 204, 'F', 11, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(490, 238, 'a copy of F crosses', 12, c24.orange, 'middle', '700'))
  /* sub labels */
  parts.push(cell2DTxt(240, 308, 'builds the sex pilus', 12, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(240, 330, 'hands a copy of F across', 11.5, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(740, 308, 'receives one F copy', 12, c24.tealInk, 'middle'))
  parts.push(cell2DTxt(740, 330, 'becomes F\u207a \u2014 a donor itself', 11.5, c24.tealInk, 'middle'))
  /* verdict band */
  parts.push(cell2DRect(140, 356, 700, 50, c24.panel, c24.amber, 1.8, 10))
  parts.push(cell2DTxt(490, 376, 'THE CENSUS LAW: F\u207a \u00d7 F\u207b \u2192 BOTH F\u207a', 13, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(490, 398, 'a copy of F alone transfers; the 4.64 Mb chromosome stays put', 11.5, c24.tealInk, 'middle'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the endospore cross-section: exosporium, coat, cortex, inner   */
/* membrane, core — every layer labelled, chemistry annotated          */
/* ------------------------------------------------------------------ */
const cell2DFig3 = (o: { aria: string }): string => {
  const W = 980, H = 470
  const parts: string[] = []
  parts.push(cell2DTxt(490, 28, 'the endospore in section: five layers around a dried core', 13, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(490, 54, 'the 2.2 craft revisited: the cortex is peptidoglycan, loosely cross linked', 11.5, c24.tealInk, 'middle'))
  /* nested layers, outermost first */
  parts.push(cell2DRing(300, 235, 150, 'none', c24.teal, 2, '6 5'))
  parts.push(cell2DRing(300, 235, 122, c24.panel2, c24.orange, 2.4))
  parts.push(cell2DRing(300, 235, 95, c24.panel, c24.amber, 2.4))
  parts.push(cell2DRing(300, 235, 70, c24.white, c24.green, 2.4))
  parts.push(cell2DRing(300, 235, 48, c24.green, c24.green, 1.6))
  /* the core's contents: a chromosome squiggle + dipicolinate dots */
  parts.push(cell2DPath('M 272 224 q 14 \u221212 28 0 q 14 12 28 0', c24.sep, 2.4))
  parts.push(`<circle cx="284" cy="246" r="2.6" fill="${c24.sep}"/>`)
  parts.push(`<circle cx="300" cy="250" r="2.6" fill="${c24.sep}"/>`)
  parts.push(`<circle cx="316" cy="246" r="2.6" fill="${c24.sep}"/>`)
  /* right-side layer labels with leaders */
  parts.push(cell2DLine(415, 139, 522, 108, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 105, 'exosporium (some species)', 11.5, c24.tealInk, 'start', '700'))
  parts.push(cell2DLine(411, 183, 522, 173, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 170, 'coat: protein layers', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DLine(395, 227, 522, 233, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 235, 'cortex: loose peptidoglycan', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DLine(366, 259, 522, 288, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 290, 'inner membrane', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DLine(334, 269, 522, 328, c24.amber, 1.6, '3 3'))
  parts.push(cell2DTxt(530, 330, 'core: the dried cytoplasm', 11.5, c24.green, 'start', '700'))
  /* chemistry annotations, bottom left */
  parts.push(cell2DTxt(40, 408, 'calcium dipicolinate: 5\u201315% of the dry weight (pin 10%)', 11.5, c24.amber, 'start', '700'))
  parts.push(cell2DTxt(40, 428, 'core water: 10\u201325% of the vegetative level', 11.5, c24.tealInk, 'start'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the heat ladder: a temperature axis carrying the vegetative    */
/* kill band, the spore survival run through boiling, and the          */
/* autoclave marker at 121 °C                                          */
/* ------------------------------------------------------------------ */
const cell2DFig4 = (o: { aria: string }): string => {
  const W = 980, H = 430
  const parts: string[] = []
  const xT = (t: number): number => 80 + (t - 55) * 10.5
  parts.push(cell2DTxt(490, 28, 'the heat ladder: what each regime kills', 13, c24.ink, 'middle', '700'))
  parts.push(cell2DTxt(490, 52, 'vegetative cells die near 60\u201370 \u00b0C; spores ride through boiling; only the autoclave standard ends them', 11.5, c24.tealInk, 'middle'))
  /* the two surviving/killed bands */
  parts.push(cell2DRect(80, 130, 140, 16, c24.panel2, c24.red, 2))
  parts.push(cell2DTxt(80, 120, 'vegetative cells: killed near 60\u201370 \u00b0C', 11.5, c24.red, 'start', '700'))
  parts.push(cell2DRect(80, 180, 455, 16, c24.panel, c24.amber, 2))
  parts.push(cell2DTxt(80, 170, 'endospores: survive boiling for HOURS', 11.5, c24.amber, 'start', '700'))
  /* boiling line + autoclave marker */
  parts.push(cell2DLine(535, 90, 535, 292, c24.teal, 2, '5 4'))
  parts.push(cell2DTxt(535, 78, 'boiling point: 100 \u00b0C', 11.5, c24.tealInk, 'middle', '700'))
  parts.push(cell2DArrow(751.5, 90, 751.5, 292, c24.red, 3.5))
  parts.push(cell2DTxt(920, 78, 'autoclave: 121 \u00b0C, 15 psi, 15\u201320 min', 12, c24.red, 'end', '700'))
  /* the margin note between the two lines */
  parts.push(cell2DTxt(643, 228, 'the 21 \u00b0C margin: 121 \u2212 100', 11.5, c24.orange, 'middle', '700'))
  /* the temperature axis */
  parts.push(cell2DLine(80, 300, 920, 300, c24.ink, 2.4))
  const ticks: Array<[number, string]> = [[60, '60'], [70, '70'], [80, '80'], [90, '90'], [100, '100'], [110, '110'], [121, '121 \u00b0C']]
  for (const [t, lab] of ticks) {
    parts.push(cell2DLine(xT(t), 294, xT(t), 306, c24.ink, 1.8))
    parts.push(cell2DTxt(xT(t), 322, lab, 11.5, c24.amber, 'middle'))
  }
  parts.push(cell2DTxt(500, 348, 'temperature (\u00b0C)', 11.5, c24.ink, 'middle', '700'))
  /* verdicts */
  parts.push(cell2DTxt(490, 394, 'moist heat under pressure reaches 121 \u00b0C \u2014 the one standard that ends the spore\u2019s run', 11.5, c24.tealInk, 'middle', '700'))
  parts.push(cell2DTxt(490, 414, 'boiling is disinfection, not sterilization \u2014 Cohn\u2019s spores rode through it for hours', 11.5, c24.teal, 'middle'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the plasmid share ruler (F against the        */
/* chromosome, 2.16% slice marked)                                     */
/* ------------------------------------------------------------------ */
const cell2DS1 = (o: { aria: string }): string => {
  const W = 760, H = 175
  const parts: string[] = []
  parts.push(cell2DTxt(380, 40, 'the plasmid share ruler: 100 kb against the 4,639,221 bp chromosome', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DRect(40, 85, 680, 22, c24.white, c24.green, 2.4))
  parts.push(cell2DRect(40, 85, 14.7, 22, c24.orange, c24.orange, 1.6))
  parts.push(cell2DTxt(47, 74, 'F: 2.16%', 11, c24.orange, 'middle', '700'))
  parts.push(cell2DTxt(40, 130, 'the chromosome (100%)', 11.5, c24.ink, 'start'))
  parts.push(cell2DTxt(720, 130, '100%', 11.5, c24.ink, 'end'))
  parts.push(cell2DTxt(40, 150, 'F: 100,000 bp', 11.5, c24.orange, 'start'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the copy number bar (chromosome vs the        */
/* 500 copy pUC18 census vs one circle)                                */
/* ------------------------------------------------------------------ */
const cell2DS2 = (o: { aria: string }): string => {
  const W = 760, H = 230
  const parts: string[] = []
  parts.push(cell2DTxt(60, 50, 'chromosome: 4,639,221 bp', 11.5, c24.ink, 'start'))
  parts.push(cell2DRect(60, 58, 620, 18, c24.white, c24.green, 2.4))
  parts.push(cell2DTxt(60, 110, 'pUC18 at 500 copies: 1,343,000 bp = 28.9%', 11.5, c24.orange, 'start', '700'))
  parts.push(cell2DRect(60, 118, 179.5, 18, c24.panel2, c24.orange, 2))
  parts.push(cell2DTxt(60, 170, 'one pUC18 circle: 2,686 bp (0.058% \u2014 a hairline here)', 11.5, c24.amber, 'start'))
  parts.push(cell2DRect(60, 178, 2, 6, c24.amber, c24.amber, 1.2))
  parts.push(cell2DTxt(380, 210, 'the small circle is not small in census: 28.9% of the genome\u2019s bp', 11.5, c24.tealInk, 'middle', '700'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: boiling against the autoclave, the 21 °C      */
/* margin as two bars                                                  */
/* ------------------------------------------------------------------ */
const cell2DS3 = (o: { aria: string }): string => {
  const W = 760, H = 175
  const parts: string[] = []
  parts.push(cell2DRect(40, 60, 320, 30, c24.panel, c24.amber, 2))
  parts.push(cell2DTxt(200, 80, 'boiling: 100 \u00b0C', 12, c24.ink, 'middle', '700'))
  parts.push(cell2DRect(400, 60, 320, 30, c24.red, c24.red, 2))
  parts.push(cell2DTxt(560, 80, 'autoclave: 121 \u00b0C, 15 psi', 12, c24.white, 'middle', '700'))
  parts.push(cell2DTxt(40, 110, 'spores survive for hours', 11.5, c24.tealInk, 'start'))
  parts.push(cell2DTxt(400, 110, '15\u201320 min ends the spore', 11.5, c24.tealInk, 'start'))
  parts.push(cell2DTxt(380, 150, 'the 21 \u00b0C margin separates hours of survival from a clean kill', 11.5, c24.orange, 'middle', '700'))
  return cell2DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the one in one out ledger (binary fission     */
/* doubling bars against sporulation's flat bar)                       */
/* ------------------------------------------------------------------ */
const cell2DS4 = (o: { aria: string }): string => {
  const W = 760, H = 240
  const parts: string[] = []
  parts.push(cell2DTxt(40, 50, 'binary fission: doubles each generation', 11.5, c24.ink, 'start', '700'))
  const hs = [6, 12, 24, 48, 96]
  const vs = ['1', '2', '4', '8', '16']
  for (let i = 0; i < 5; i++) {
    const h = hs[i]!
    parts.push(cell2DRect(50 + i * 54, 180 - h, 40, h, c24.green, c24.green, 1.4))
    parts.push(cell2DTxt(70 + i * 54, 180 - h - 8, vs[i]!, 11, c24.ink, 'middle'))
  }
  parts.push(cell2DTxt(70, 200, 'gen 1', 11, c24.amber, 'middle'))
  parts.push(cell2DTxt(286, 200, 'gen 5', 11, c24.amber, 'middle'))
  parts.push(cell2DTxt(40, 220, '\u00d71,024 after 10 generations', 11.5, c24.orange, 'start', '700'))
  parts.push(cell2DTxt(430, 50, 'sporulation: one in, one out', 11.5, c24.ink, 'start', '700'))
  parts.push(cell2DRect(560, 174, 60, 6, c24.teal, c24.teal, 1.4))
  parts.push(cell2DTxt(590, 165, '\u00d71', 11, c24.ink, 'middle'))
  parts.push(cell2DTxt(430, 220, 'one cell \u2192 one spore \u2192 one cell', 11.5, c24.tealInk, 'start', '700'))
  return cell2DSvg(W, H, o.aria, parts)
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

export const lessonCell202: Lesson = {
  id: 'cell-the-wall-and-the-gram-stain',
  number: '2.2',
  title: 'The Wall and the Gram Stain',
  concepts: [
    'cell envelope',
    'peptidoglycan',
    'N-acetylmuramic acid',
    'Gram stain',
    'teichoic acid',
    'outer membrane',
    'lipopolysaccharide',
    'periplasm',
  ],
  objectives: [
    'Recite the three-part envelope ladder — glycocalyx, cell wall, plasma membrane — and say what each layer contributes',
    'Derive the peptidoglycan craft from its parts: NAG and NAM in beta-1,4 bonds, the NAM tetrapeptide stem, the two cross-link modes, and the two knives that cut them',
    'Contrast the Gram-positive and Gram-negative envelopes numerically — 20\u201380 nm against 2\u20137 nm, the 2.9-fold edge ratio, the 12\u201315 nm periplasm — and draw both to one scale',
    'Run the four-step Gram stain in order and derive the purple/pink verdict from the wall chemistry of each envelope',
    'Sort the exam\u2019s ten named genera by wall type and explain why mycoplasma stains neither',
    'Connect the wall\u2019s chemistry to the antibiotic register: why penicillin prefers the Gram+ target and what the outer membrane shields',
  ],
  prerequisites: ['cell-the-nucleoid-and-the-ribosomes'],
  sources: ['gram-1884-farbung', 'ncert-11-cell-unit-of-life', 'brock-biology-microorganisms'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 2.1 priced the inside of the prokaryotic cell: a nucleoid folding 1.58 mm of DNA into a body half a micrometre wide, and twenty thousand ribosomes building proteins in the crowded cytoplasm. But an inside is only possible if there is an outside — a boundary that holds the contents together against their own chemical hunger to disperse, and against a world full of things that would eat them. This lesson prices that boundary. It is the chapter\u2019s second seat, added because the wall-and-peptidoglycan craft and the physician\u2019s oldest quick test built upon it deserve a room of their own. By the end you will know the three layers every bacterial envelope is arranged in, the one molecule that makes the wall a wall, the two walls a laboratory can tell apart in four reagents and two minutes, and why a test devised in 1884 still opens every microbiology report on earth.',
    },
    {
      kind: 'para',
      text: 'The plan of the lesson follows the ladder the boundary itself climbs: outermost first, innermost last. We name the three-part envelope; we give the plasma membrane its brief due (its transport census belongs to chapter 3, and we will not poach it); we spend the heart of the lesson on the peptidoglycan craft — the alternating sugars, the tetrapeptide stem, the cross-links, and the two knives that cut them; we set the two great envelope plans, Gram-positive and Gram-negative, side by side at one scale; and we derive the Gram stain itself, step by ordered step, as a piece of applied wall chemistry. Three worked illustrations, a self-check quiz and fifteen graded exercises carry the numbers home.',
    },

    /* ================================================================ */
    /* 1. the envelope and the ladder                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'The Envelope and the Ladder' },
    {
      kind: 'para',
      text: 'Ask what separates a bacterium\u2019s cytoplasm from the world, and the honest answer is not one structure but a layered coat — biologists call the whole array the CELL ENVELOPE. Prokaryotic cells, unlike the eukaryotic cells of chapter 1\u2019s size register, live dangerously: many of them inhabit environments whose osmotic pressure would swell and burst a bare membrane. Their answer is armour in layers, and the layers are not interchangeable — each has a distinct chemistry and a distinct job. NCERT states the arrangement as a ladder, and the ladder is worth memorising in its exact order because everything else in this lesson hangs from it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cell envelope — the three-part ladder',
      text: 'A cell envelope is said to be the complete boundary array of a prokaryotic cell, arranged in three parts from outside in: the GLYCOCALYX (the outermost coat of sugars and sugar-bearing polymers, organized as a capsule or loose as a slime layer), then the CELL WALL (the rigid peptidoglycan layer that holds the cell\u2019s shape and resists turgor pressure), then the PLASMA MEMBRANE (the innermost, selectively permeable barrier that actually encloses the living contents). Thus, going inward: glycocalyx \u2192 cell wall \u2192 plasma membrane. The order matters: every question that says \u201coutermost\u201d or \u201cinnermost\u201d is grading the ladder, not the list.',
    },
    {
      kind: 'para',
      text: 'Read the ladder from the top and each rung answers the question the one below it cannot. The glycocalyx is the cell\u2019s interface with the world — sticky, protective, and (as lesson 2.3 will price in detail) the material of capsules and biofilms. The wall is the cell\u2019s skeleton — a single enormous molecule of peptidoglycan, one bag-shaped macromolecule enclosing the whole cell, rigid enough to hold a rod a rod and a coccus a coccus. The membrane is the cell\u2019s customs officer — everything entering or leaving the cytoplasm is admitted or refused at that bilayer, by the transport machinery chapter 3 catalogues. Three layers, three jobs: interface, skeleton, gate.',
    },
    {
      kind: 'para',
      text: 'One honesty note before we climb down the ladder: not every bacterium wears all three layers with equal pride. The glycocalyx may be a thick capsule, a wispy slime, or practically absent. The wall — as we will meet again in the mycoplasma paragraphs below — may be missing entirely, the only prokaryotes that dare to live without one. The plasma membrane, by contrast, is non-negotiable: no membrane, no cell. The ladder is the full plan, not a uniform; and it is precisely the variation in the wall rung that the second half of this lesson turns into the fastest diagnostic test in medicine.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'cell envelope', def: 'The complete boundary array of a prokaryotic cell: glycocalyx, cell wall and plasma membrane, named outermost to innermost in that ladder order.' },
        { term: 'glycocalyx', def: 'The outermost envelope layer, a coat of sugars and sugar-bearing polymers; organized and firmly attached it is a capsule, loose and unorganized it is a slime layer (its appendage-side story is lesson 2.3\u2019s).' },
        { term: 'cell wall', def: 'The rigid middle rung of the ladder: a layer of peptidoglycan that holds the cell\u2019s shape and resists turgor pressure; the rung whose chemistry the Gram stain reads.' },
        { term: 'plasma membrane', def: 'The innermost rung: the selectively permeable phospholipid bilayer enclosing the cytoplasm; the gate all transport must pass.' },
      ],
    },

    /* ================================================================ */
    /* 2. the membrane's line                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Membrane\u2019s Line' },
    {
      kind: 'para',
      text: 'The innermost rung deserves one honest paragraph and no more, because its deep census is owned elsewhere. The plasma membrane is the selective barrier: a phospholipid bilayer studded with proteins that decides, molecule by molecule, what may enter and leave the cytoplasm. It is the boundary the wall was built to protect, and the boundary whose integrity the wall\u2019s failure would compromise — burst the membrane and the most magnificent peptidoglycan sacculus in biology encloses nothing but spilled cytoplasm.',
    },
    {
      kind: 'para',
      text: 'But the how of that selectivity — diffusion, osmosis, facilitated transport, active pumps, the whole energetics of moving things against gradients — is the subject of chapter 3, Membranes and Transport, and this book does not duplicate its own chapters. Here we take the membrane\u2019s line as given: it holds the contents, it defines the inside, and the two layers above it exist because the membrane alone is too soft and too vulnerable to face the world unarmoured. With the ladder\u2019s bottom rung dispatched, we climb to the rung this lesson exists for.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the wall sits where it sits',
      text: 'The ladder\u2019s order is not taxonomy for its own sake — it is a load path. Turgor pressure pushes from inside, so the layer that resists it (the wall) must sit between the pressure and the world; the layer that does the world\u2019s interfacing (the glycocalyx) sits outermost because its jobs — attachment, invisibility to immune patrol — happen at the surface. Structure follows force: read any envelope diagram from the inside out and ask which layer is answering which physical demand, and the ladder explains itself.',
    },

    /* ================================================================ */
    /* 3. the peptidoglycan craft                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The Peptidoglycan Craft' },
    {
      kind: 'para',
      text: 'The wall rung of the ladder is not a pile of bricks; it is one molecule, and the molecule has a name worth learning exactly: PEPTIDOGLYCAN, sometimes called murein. The name is a compressed recipe — peptido- for the short peptide chains that decorate it, -glycan for the sugar backbone they hang from — and the recipe has three moves, which we will take in order. Move one: build a backbone of two alternating sugars. Move two: hang a four-residue stem from every second sugar. Move three: tie the stems together, wall to wall, until the whole cell is wrapped in one continuous, load-bearing sheet. Figure 1 draws all three moves; the derivation below walks them as an argument.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Peptidoglycan, stated formally',
      text: 'A peptidoglycan is said to be a polymer whose backbone alternates two modified sugars — N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) — joined by beta-1,4 glycosidic bonds, with a tetrapeptide stem of four amino acids (L-alanine, D-glutamate, meso-diaminopimelic acid, D-alanine) attached to each N-acetylmuramic acid, and neighbouring stems cross-linked (directly in Gram-negative walls, through a pentaglycine bridge in many Gram-positive walls) so that the whole layer functions as one continuous macromolecule — the sacculus — that holds the cell\u2019s shape against its own turgor pressure.',
    },
    {
      kind: 'para',
      text: 'Move one, the backbone. The two sugars are close cousins: N-acetylglucosamine (NAG) is the same sugar that builds chitin in insect shells and fungal walls, and N-acetylmuramic acid (NAM) is NAG carrying one extra lactic-acid side chain — the handle the peptide stem will grip. They alternate strictly, NAG then NAM then NAG then NAM, and each join between them is a beta-1,4 glycosidic bond: the number counts the carbons linked (carbon 1 of one sugar to carbon 4 of the next), and the word beta fixes the geometry of the link. That single fact — the bond is beta-1,4 — is about to become the most examinable sentence in this lesson, because one of biology\u2019s most famous enzymes cuts exactly there.',
    },
    {
      kind: 'para',
      text: 'Move two, the stem. Every NAM in the backbone carries a tetrapeptide: four amino-acid residues in a fixed order, L-alanine, then D-glutamate, then meso-diaminopimelic acid (meso-DAP), then D-alanine. Read that order twice, because two things about it are quietly extraordinary. First, the mirror trick: your proteins are built almost entirely of L-handed amino acids, but positions two and four of the stem are D-handed — and meso-DAP is a symmetric amino acid carrying both hands at once. A wall built of D-residues is a wall most proteases cannot digest, an armour of mirror-reversed chemistry. Second, the order is invariant: it is the same four residues in the same sequence from E. coli to Bacillus, which is why examination lists print it as one token, L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala, and expect it back verbatim.',
    },
    {
      kind: 'para',
      text: 'Move three, the cross-links — and here the two great wall plans part company. The stem of one chain must be tied to the stem of a neighbouring chain, and the tie can be a direct amide bond from the D-alanine of one stem to the meso-DAP of the next — the Gram-negative style, no intermediates, as economical as a weld. Or it can run through a BRIDGE: in Staphylococcus aureus and its Gram-positive relatives, five glycine residues — the pentaglycine bridge — span from one stem\u2019s D-alanine to the next stem\u2019s meso-DAP, a rope bridge where the Gram-negative plan has a weld. Five glycines against zero: the bridge adds five residues to every link, and it is one of the census facts the comparative table below will price.',
    },
    {
      kind: 'derivation',
      title: 'The spine derivation: from two sugars to one sacculus',
      statement: 'Build the wall\u2019s logic from its three moves and show why each knife lands where it lands: what exactly does lysozyme cut, what exactly does penicillin block, and why does blocking either one collapse the wall?',
      steps: [
        {
          label: 'Move one — the backbone is a copolymer',
          formula: '\\text{backbone} = [\\text{NAG} - \\text{NAM}]_{n} \\text{ in beta-1,4 bonds}',
          explanation: 'Two sugars alternate and the join is always the beta-1,4 glycosidic bond. One bond type, repeated billions of times, is the wall\u2019s seam — and a seam of one bond type is a seam one enzyme can attack everywhere at once.',
        },
        {
          label: 'Move two — the stem rides on NAM',
          formula: '\\text{stem(NAM)} = \\text{L-Ala} - \\text{D-Glu} - \\text{meso-DAP} - \\text{D-Ala}',
          explanation: 'Four residues, fixed order, hung on every N-acetylmuramic acid. NAG carries no stem; the stem\u2019s handle is NAM\u2019s lactic-acid side chain. Two of the four seats are D-handed and the third is meso — mirror chemistry the cell\u2019s enemies rarely digest.',
        },
        {
          label: 'Move three — the links: weld versus bridge',
          formula: 'n_{\\text{link}}^{-} = 4 \\text{ residues, 0 bridge} \\qquad n_{\\text{link}}^{+} = 4 + 5 = 9 \\text{ with gly5}',
          explanation: 'Gram-negative walls tie stem to stem directly — four residues per stem, no intermediates. Many Gram-positive walls insert the pentaglycine bridge, so sugar-to-sugar the linkage carries 4 + 5 = 9 peptide residues. Same craft, different span.',
        },
        {
          label: 'Knife one — lysozyme cuts the backbone',
          formula: '\\text{lysozyme} + \\text{beta-1,4} \\longrightarrow \\text{hydrolysis (1922)}',
          explanation: 'Lysozyme hydrolyses the beta-1,4 bond between NAG and NAM — the backbone seam itself. With the seam cut, long strands fall to fragments; the wall thins to the point of rupture. Fleming discovered this enzyme in 1922, six years before penicillin.',
        },
        {
          label: 'Knife two — penicillin blocks the seal',
          formula: '\\text{penicillin} \u27f5 \\text{transpeptidation (1928)}',
          explanation: 'Penicillin does not cut anything: it masquerades as the D-alanyl-D-alanine end of the stem and jams the transpeptidase that would seal the cross-link. The strands are made and carried to the wall, but never tied in — a wall assembled from untied yarn.',
        },
        {
          label: 'The common collapse',
          formula: '\\text{seam cut} \\;\\text{or}\\; \\text{seal blocked} \\Longrightarrow \\text{sacculus fails} \\Longrightarrow \\text{cell lyses}',
          explanation: 'Either knife ends the same way: a sacculus that cannot hold turgor pressure bursts, and the cell lyses. The two attacks are chemically unrelated and mechanically identical — which is why the wall, once targeted, is a target from every direction.',
        },
      ],
      result: 'One backbone of alternating NAG and NAM in beta-1,4 bonds; one stem of four residues on every NAM; two ways to tie stems (direct, or through the five-glycine bridge); two knives that cut the craft — lysozyme at the seam (1922), penicillin at the seal (1928) — and either kill by the same collapse: the sacculus fails and the cell lyses.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the peptidoglycan craft: the alternating NAG/NAM backbone joined by beta-1,4 bonds; each NAM carries the tetrapeptide stem L-Ala–D-Glu–meso-DAP–D-Ala; the pentaglycine bridge (five glycines, gly5) ties stem to stem. The red cross marks lysozyme\u2019s cut in the beta-1,4 seam (Fleming, 1922); the orange cross marks the transpeptidation seal penicillin blocks (1928).',
      svg: cell2BFig1({ aria: 'A peptidoglycan diagram: seven alternating NAG and NAM sugar boxes joined by beta-1-4 bonds, two tetrapeptide stems hanging from NAM boxes with residues L-Ala, D-Glu, meso-DAP and D-Ala, a five-glycine pentaglycine bridge tying stem to stem, lysozyme scissors cutting one backbone bond, and penicillin blocking the cross-link seal, with side panels listing the two knives, the two cross-link styles and why the wall matters.' }),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Fleming\u2019s first gift: lysozyme, 1922 — before penicillin, 1928',
      text: 'The popular register says Fleming discovered penicillin and stopped. The honest register gives him two discoveries, in order: in 1922 he noticed that his own nasal mucus, dropped into a bacterial suspension, cleared it — the enzyme lysozyme, which cuts the beta-1,4 backbone of peptidoglycan, was the first natural antibiotic ever described; in 1928, six years later, the famous contaminant mould on his staphylococcal plate yielded penicillin, which blocks the cross-linking seal instead. One man, one wall, two knives at two different joints — and the wall\u2019s chemistry was famous a full six years before the drug that made it a household story.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The bond-count trap',
      text: 'Two misconceptions die here. First: the backbone bond is beta-1,4 — the beta geometry and the 1,4 carbons both matter; an answer that drops either half is marked wrong. Second: lysozyme cuts the SUGAR bond, penicillin blocks the PEPTIDE seal — the two knives do not attack the same joint, and an explanation that has penicillin \u201ccutting the backbone\u201d has confused the enzyme with the antibiotic and the cut with the block. Examiners set this pair precisely because the two names sound like twins; the mechanisms are strangers.',
    },

    /* ================================================================ */
    /* 4. two walls: Gram-positive against Gram-negative                 */
    /* ================================================================ */
    { kind: 'heading', text: 'Two Walls: Gram-positive against Gram-negative' },
    {
      kind: 'para',
      text: 'Once the craft is known, the great envelope plans can be compared like engineering blueprints, because both are built from the same peptidoglycan — what differs is how much of it, and what else is stacked around it. The two plans carry the names of the test that distinguishes them: GRAM-POSITIVE and GRAM-NEGATIVE, after the purple and pink outcomes of Hans Christian Gram\u2019s 1884 stain that section 5 derives. But the stain merely reads a difference that is already there in the wall\u2019s architecture — so we price the architecture first, with numbers, and let the stain explain itself afterwards.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Gram-positive envelope',
      text: 'A Gram-positive envelope is said to be one whose wall is a THICK layer of peptidoglycan, 20\u201380 nm deep — as little as twenty and as much as eighty nanometres of the craft, with no layer outside it but the optional glycocalyx. Anchored in that thickness are TEICHOIC ACIDS (and their membrane-anchored cousins, LIPOSTEICHOIC ACIDS): phosphate-bearing polymers that thread the wall, carry charge, and hand the Gram-positive envelope its surface identity. There is no outer membrane, no lipopolysaccharide, and no periplasmic gap of the Gram-negative kind: the sacculus lies bare against the world, thick enough to be its own armour.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Gram-negative envelope',
      text: 'A Gram-negative envelope is said to be one whose peptidoglycan is a THIN layer, only 2\u20137 nm deep, wrapped inside a second membrane: the OUTER MEMBRANE, a bilayer whose outer leaflet carries LIPOPOLYSACCHARIDE (LPS) — the three-part molecule of lipid A (the endotoxin), core polysaccharide, and O antigen — and whose protein barrel PORINS admit small solutes. Between the outer membrane and the thin wall lies the PERIPLASM, a 12\u201315 nm gap that is a genuine compartment: enzymes, binding proteins and the cell\u2019s quality-control bench for wall assembly all work there. The plan is armour of two membranes with the wall as the thin, inner scaffold.',
    },
    {
      kind: 'para',
      text: 'Set the two blueprints on one scale and the numbers do the arguing. The thickest Gram-negative peptidoglycan is 7 nm; the thinnest Gram-positive wall is 20 nm; even at the honest edges, then, the Gram-positive wall out-thickens its rival by $20/7 \\approx 2.9$ times — call it about threefold, and never less. At the midpoints the gap is steeper still: 50 nm against 4.5, roughly elevenfold. At the wild extremes, 80 against 2, fortyfold. Figure 2 draws both envelopes as cross-sections at one scale (1 nm = 2.6 px) and Figure 4 lays both ranges on one axis; the ledger is one of those facts the eye, once shown, never un-sees.',
    },
    { kind: 'figure', caption: 'Figure 2 — the two envelopes drawn to one scale (1 nm = 2.6 px): the Gram-positive wall a thick bare sacculus of 20–80 nm peptidoglycan threaded with teichoic and lipoteichoic acids; the Gram-negative plan a thin 2–7 nm wall inside an outer membrane carrying LPS (lipid A + core + O antigen) and porins, with the 12–15 nm periplasm between. One scale, two philosophies: thickness versus shelter.', svg: cell2BFig2({ aria: 'Two envelope cross-sections at one scale. Gram-positive: teichoic acids in a thick peptidoglycan band of 20 to 80 nanometres over the plasma membrane, verdict holds the stain purple. Gram-negative: lipopolysaccharide hairs and porins on an outer membrane, a periplasm of 12 to 15 nanometres, a thin peptidoglycan band of 2 to 7 nanometres, then the plasma membrane, verdict loses the complex pink.' }) },
    {
      kind: 'table',
      caption: 'The chapter\u2019s shared table — the two envelope plans, priced. Every row is an exam question; every number is engine-pinned.',
      head: ['Feature', 'Gram-positive', 'Gram-negative'],
      rows: [
        ['Peptidoglycan thickness', '20\u201380 nm (thick)', '2\u20137 nm (thin)'],
        ['Teichoic / lipoteichoic acids', 'present, threaded through the wall', 'absent'],
        ['Outer membrane', 'absent', 'present — the second bilayer'],
        ['Lipopolysaccharide (LPS)', 'absent', 'present: lipid A + core + O antigen'],
        ['Porins', 'not applicable', 'barrel channels of the outer membrane'],
        ['Periplasmic gap', 'absent as a distinct space', '12\u201315 nm, a working compartment'],
        ['Cross-link style', 'through the pentaglycine bridge', 'direct: meso-DAP to D-Ala'],
        ['Named examples', 'Staphylococcus aureus, Streptococcus, Bacillus, Clostridium', 'E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The thickness ledger: what the four edges honestly imply',
      statement: 'Given the pinned ranges — Gram-positive wall 20\u201380 nm, Gram-negative peptidoglycan 2\u20137 nm — derive every comparison the prose and the exercises will print, and mark which comparisons are honest and which are inflations.',
      steps: [
        {
          label: 'The edge ratio, the exam\u2019s favourite',
          formula: '\\frac{20}{7} = 2.857\\ldots \\approx 2.9',
          explanation: 'Thinnest Gram-positive wall against thickest Gram-negative peptidoglycan: 20/7 = 2.857, printed honestly as about 2.9 times. This is the comparison to quote when asked how much thicker a Gram-positive wall is — it compares like with like at the least flattering edges.',
        },
        {
          label: 'The midpoint ratio, the quieter fact',
          formula: '\\frac{50}{4.5} = 11.1\\ldots \\; (\\text{about } 11)',
          explanation: 'Midpoints — 50 nm against 4.5 — make the Gram-positive wall about eleven times thicker. A fair number, but it compares averages rather than guaranteed edges; quote it as the midpoint contrast, never as the headline.',
        },
        {
          label: 'The extreme ratio, the honest inflation',
          formula: '\\frac{80}{2} = 40',
          explanation: 'Widest Gram-positive wall against thinnest Gram-negative wall: fortyfold. True as arithmetic, but it compares each range\u2019s own extremes — a difference of differences. It belongs in exercises as a check of range arithmetic, not in a verdict.',
        },
        {
          label: 'The spans, for scale-setting',
          formula: '80 - 20 = 60, \\quad 7 - 2 = 5, \\quad \\frac{60}{5} = 12',
          explanation: 'The Gram-positive range spans 60 nm, the Gram-negative 5 nm — a twelvefold difference in spread. The Gram-positive wall is not only thicker; its thickness varies twelve times more, because its wall is the variable layer of its plan.',
        },
        {
          label: 'The periplasm against the thin wall',
          formula: '\\frac{13.5}{4.5} = 3',
          explanation: 'The periplasm\u2019s midpoint (13.5 nm) is three times the thin Gram-negative wall\u2019s own midpoint (4.5 nm): the gap is wider than the wall it wraps. The Gram-negative plan spends its envelope budget on space and shelter, not on wall.',
        },
      ],
      result: 'Edge ratio 20/7 = 2.857 ≈ 2.9; midpoints 50 vs 4.5 ≈ 11; extremes 80/2 = 40; spans 60 vs 5, ratio 12; periplasm midpoint 13.5 nm, three times the thin wall\u2019s 4.5 nm. Quote the edge ratio as the headline and let the rest set the scale.',
    },
    { kind: 'figure', caption: 'Figure 4 — the thickness ledger: both peptidoglycan ranges laid on one nanometre axis (Gram+ 20–80 nm, Gram- 2–7 nm), with the ratio chips that carry the comparisons — floor over ceiling 20/7 ≈ 2.9, extremes 80/2 = 40, midpoints 50 vs 4.5 about 11.', svg: cell2BFig4({ aria: 'A thickness ledger on one horizontal nanometre axis: a wide bar for the Gram-positive wall range from 20 to 80 nanometres and a tiny bar for the Gram-negative range from 2 to 7 nanometres, drop lines to the axis, and three chips reading floor versus ceiling 20 over 7 is about 2.9, extremes 80 over 2 is 40, and midpoints 50 versus 4.5 about 11 times.' }) },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two philosophies of armour',
      text: 'The ledger is a design choice, not an accident. The Gram-positive plan bets everything on thickness: one deep sacculus, no second membrane, nothing to decoy the stain or the antibiotic — simple, robust, and exposed. The Gram-negative plan bets on shelter: a wafer of wall inside a second membrane whose LPS outer leaflet and porin gatekeepers control what even reaches the wall. Thickness is honest and vulnerable; shelter is subtle and expensive. Every clinical and staining difference in the rest of this lesson is downstream of that one architectural bet.',
    },

    /* ================================================================ */
    /* 5. the gram stain                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Gram Stain, 1884' },
    {
      kind: 'para',
      text: 'In 1884, a Danish physician named Hans Christian Gram was working on a modest problem — telling pneumococci apart from kidney-cell nuclei in tissue sections — and published the fix that outlived every instrument of his century. His stain is still, one hundred and forty years later, the first test reported on any unknown bacterium: cheap, four reagents, two minutes, and it splits the bacterial world into two halves along the very wall architecture we just priced. The protocol is four steps, and the ORDER is not a convention but the mechanism itself — each step prepares what the next one tests.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The 1884 register',
      text: 'Hans Christian Gram published his staining method in 1884 in a paper on pneumococci in lung tissue — and famously noticed that some bacteria kept his purple while others lost it, without grasping that he had found a universal division of the bacterial world. The classification it carried took its name from him: Gram-positive (retains the purple) and Gram-negative (loses it, taking the counterstain instead). A diagnostic that began as an artifact of tissue staining became the first fork in every identification key ever written since.',
    },
    {
      kind: 'para',
      text: 'Run the protocol as the four-step derivation it is — the same smear carried through four reagents:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Crystal violet — the primary stain. Every cell in the smear goes purple; the dye enters and binds whatever it meets. Nothing has been decided; this step only arms both walls with the same charge.',
        'Gram\u2019s iodine — the mordant. Iodine is the fixative that makes the decision possible: it enters the cells and grows the CRYSTAL-VIOLET\u2013IODINE COMPLEX, a larger, less soluble assembly trapped inside the wall. Both wall types now hold the complex — but with very different grips on it, and the next step is the grip test.',
        'The decolorizer — alcohol or acetone, the step the exam watches. It dehydrates and dissolves lipids as it washes. In the Gram-negative cell it dissolves the outer membrane and the thin 2\u20137 nm wall cannot hold the complex: purple leaks out. In the Gram-positive cell the thick wall dehydrates, its pores constrict, and the complex is locked inside. This is the verdict step — the pink/purple fate is sealed here, not at the last step.',
        'Safranin — the counterstain. It recolors only what lost the complex: the emptied Gram-negative cell goes pink. The Gram-positive cell, still saturated with the complex, ignores it and stays purple. Read the smear: purple is Gram-positive, pink is Gram-negative.',
      ],
    },
    { kind: 'figure', caption: 'Figure 3 — the four-step stain strip: the same smear through crystal violet, Gram\u2019s iodine, the decolorizer and safranin, with the Gram-positive row holding the complex throughout and the Gram-negative row losing it at step 3. Palette note: the purple is drawn as deep green ink and the pink as vivid orange — warm-palette stand-ins, not the true stain colours; the chemistry, not the hue, carries the lesson.', svg: cell2BFig3({ aria: 'The Gram stain as a four column strip: crystal violet, Gram iodine, the decolorizer and safranin, each column showing a Gram-positive smear cell and a Gram-negative smear cell, with the Gram-negative cell washed pale at the decolorizer step and recolored pink by safranin while the Gram-positive cell stays purple, plus two summary bands explaining why each wall holds or loses the crystal violet iodine complex and a note that the purple and pink are warm-palette stand-ins.' }) },
    {
      kind: 'para',
      text: 'Notice what the four steps have really done: they turned wall thickness into a visible binary. The stain does not measure nanometres; it asks one question — does your wall grip the crystal-violet\u2013iodine complex through a lipid-dissolving wash? — and thickness is the only honest answer. The 20\u201380 nm wall grips; the 2\u20137 nm wall does not, and it cannot even rely on its outer membrane, which the decolorizer has just dissolved. The test survived 140 years because it reads the one architectural difference its reagents can actually reach.',
    },
    {
      kind: 'table',
      caption: 'The four steps, priced: reagent, role, and what each does to each wall type.',
      head: ['Step', 'Reagent', 'Role', 'In the Gram+ cell', 'In the Gram- cell'],
      rows: [
        ['1', 'crystal violet', 'primary stain', 'enters and stains', 'enters and stains'],
        ['2', 'Gram\u2019s iodine', 'mordant', 'complex grows, held', 'complex grows, held'],
        ['3', 'alcohol / acetone', 'decolorizer', 'wall dehydrates, complex locked in', 'outer membrane dissolves, complex leaks'],
        ['4', 'safranin', 'counterstain', 'ignored — stays purple', 'taken — goes pink'],
      ],
    },
    {
      kind: 'para',
      text: 'And the census the exam loves — the named genera on each side of the fork. Gram-positive purple: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium. Gram-negative pink: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. With the two exceptions that prove the rule — mycoplasma has no wall at all and therefore stains neither, the 100-nm cell of chapter 1\u2019s size register — ten named genera carry this table through every medical entrance paper in the world.',
    },
    {
      kind: 'table',
      caption: 'The examples census — the exam\u2019s favourite table. Four purple, five pink, one that stains neither.',
      head: ['Verdict', 'Genus', 'Why it sits there'],
      rows: [
        ['purple (Gram+)', 'Staphylococcus aureus', 'thick bare sacculus; the classic cluster-forming coccus'],
        ['purple (Gram+)', 'Streptococcus', 'thick sacculus; chains of cocci'],
        ['purple (Gram+)', 'Bacillus', 'thick sacculus; the rod that also makes endospores (lesson 2.4)'],
        ['purple (Gram+)', 'Clostridium', 'thick sacculus; the anaerobic sporing rod'],
        ['pink (Gram-)', 'E. coli', 'thin wall plus outer membrane; the geneticist\u2019s workhorse'],
        ['pink (Gram-)', 'Salmonella', 'thin wall plus outer membrane; the enteric pathogen'],
        ['pink (Gram-)', 'Neisseria', 'thin wall plus outer membrane; the coffee-bean diplococcus'],
        ['pink (Gram-)', 'Vibrio', 'thin wall plus outer membrane; the comma-shaped rod'],
        ['pink (Gram-)', 'Pseudomonas', 'thin wall plus outer membrane; the porin-rich opportunist'],
        ['neither', 'mycoplasma', 'no peptidoglycan wall at all — nothing traps the complex (the 100-nm cell of ch.1)'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two traps around the census',
      text: 'First trap: mycoplasma is not \u201cGram-negative\u201d. It has NO peptidoglycan wall — the crystal-violet\u2013iodine complex has nothing to trap it and safranin finds no layer to grip — so it stains NEITHER, and writing it into the pink column loses the mark. Second trap: the verdict step is the DECOLORIZER, not safranin. Safranin only reports what step 3 decided; a smear\u2019s fate is sealed the moment the alcohol wash runs. Examiners phrase questions around both traps, and both die the moment the mechanism, not the colour list, is what you memorised.',
    },

    /* ================================================================ */
    /* 6. why the test survived 140 years                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Why the Test Survived 140 Years' },
    {
      kind: 'para',
      text: 'Instruments from 1884 are museum pieces; the Gram stain is on today\u2019s bench. That is a strange survival for any diagnostic, and it has a reason worth stating as the lesson\u2019s central insight: the test reads the wall\u2019s CHEMISTRY, and the wall\u2019s chemistry is the quickest phenotype a physician can read. Sequencing tells you the genotype in days; serology needs reagents and cold chains; but a smear stained in two minutes tells you which of two architectures you are facing — and that single fact steers the first dose of the antibiotic while every slower method is still warming up. The test survived because it sits first in the decision path, not because it sits deepest.',
    },
    {
      kind: 'para',
      text: 'The antibiotic register rides one paragraph deep — enough to see why the wall\u2019s plan matters clinically, and no deeper, because clinical consequences belong to their owning books. Penicillin blocks the transpeptidation seal (section 3), and it prefers the Gram-positive target: the Gram+ sacculus lies bare against the drug, a 20\u201380 nm thickness of untieable seams to jam. The Gram-negative cell is harder to reach for the same structural reason it is hard to decolorize gently — the outer membrane stands in front of the thin wall, and even what passes the porins meets a periplasm of defensive enzymes. And the wall-less mycoplasma turns the logic to its limit case: with no peptidoglycan there is no transpeptidation to block, so penicillin has no target at all. Three envelopes, three antibiotic fortunes, all read off the same ladder.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The test\u2019s deepest trick: it makes thickness binary',
      text: 'A microscope can measure a wall\u2019s thickness only with calibration and patience; the Gram stain converts that continuous 2\u201380 nm register into a single glanceable binary — holds the complex or does not. It is measurement by chemistry: the decolorizer is the measuring instrument, the wall is the dial, and the smear reads itself. Any diagnostic that turns a hard measurement into a colour decision survives; the Gram stain is the oldest one still working.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this lesson is examined',
      text: 'NEET Unit I (Cell: the unit of life) prices the three-part envelope as a direct NCERT line — the glycocalyx \u2192 cell wall \u2192 plasma membrane ladder and the Gram+ / Gram- contrast are quotable marks. NEET PG and FMGE microbiology price the four stain steps in order, the mordant\u2019s role, the decolorizer as the verdict step, and the ten-genus census; A-Level and AP Biology ask the same mechanism as a reasoning chain; CUET biology sets the census as a matching exercise. The numbers — 20\u201380 nm, 2\u20137 nm, 12\u201315 nm, the 2.9-fold edge ratio, 1884, 1922, 1928 — are the difference between a remembered and a merely guessed answer.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'peptidoglycan', def: 'The wall polymer: alternating NAG and NAM sugars in beta-1,4 bonds, each NAM carrying the tetrapeptide stem L-Ala–D-Glu–meso-DAP–D-Ala; cross-linked into one sacculus.' },
        { term: 'N-acetylmuramic acid (NAM)', def: 'The modified sugar whose lactic-acid side chain carries the tetrapeptide stem; the other backbone sugar, N-acetylglucosamine (NAG), carries no stem.' },
        { term: 'tetrapeptide stem', def: 'The four-residue stem on each NAM — L-alanine, D-glutamate, meso-diaminopimelic acid, D-alanine — the D-handed armour that most proteases cannot digest.' },
        { term: 'sacculus', def: 'The single bag-shaped macromolecule the cross-linked peptidoglycan forms around the whole cell; the wall is one molecule, not a brick pile.' },
        { term: 'teichoic acid', def: 'A phosphate-bearing wall polymer threaded through Gram-positive peptidoglycan; the membrane-anchored variant is lipoteichoic acid. Absent from Gram-negative walls.' },
        { term: 'outer membrane', def: 'The Gram-negative second bilayer outside the thin wall; its outer leaflet carries LPS and its porins admit small solutes. Gram-positive envelopes have none.' },
        { term: 'lipopolysaccharide (LPS)', def: 'The outer membrane\u2019s three-part signature molecule: lipid A (the endotoxin), core polysaccharide, and O antigen; named for its lipid-plus-sugar construction.' },
        { term: 'porin', def: 'A barrel-shaped channel protein of the outer membrane that admits small hydrophilic solutes past the LPS leaflet — the gatekeeper the Gram+ plan never needed.' },
        { term: 'periplasm', def: 'The 12–15 nm compartment between the Gram-negative outer membrane and the thin wall: enzymes, binding proteins and wall-assembly quality control work there.' },
        { term: 'mordant', def: 'The reagent that fixes a dye by growing an insoluble complex; in the Gram protocol Gram\u2019s iodine is the mordant, building the crystal-violet–iodine complex.' },
        { term: 'Gram stain', def: 'Hans Christian Gram\u2019s 1884 four-step differential stain — crystal violet, iodine, decolorizer, safranin — that reads wall architecture as purple (Gram-positive) or pink (Gram-negative), and neither for the wall-less.' },
        { term: 'counterstain', def: 'The final stain that recolors what the primary stain lost; safranin turns the decolorized Gram-negative cell pink while the Gram+ cell stays purple.' },
        { term: 'mycoplasma', def: 'The wall-less prokaryote — the 100-nm cell of chapter 1\u2019s size register: no peptidoglycan, so the Gram stain reads neither purple nor pink, and penicillin has no target.' },
      ],
    },
    { kind: 'formula', name: 'The envelope edge ratio', latex: '\\frac{20}{7} = 2.857\\ldots \\approx 2.9', note: 'Thinnest Gram-positive wall (20 nm) over thickest Gram-negative peptidoglycan (7 nm) — the honest headline comparison.' },
    { kind: 'formula', name: 'The midpoint thickness ratio', latex: '\\frac{50}{4.5} \\approx 11.1', note: 'Midpoints of the two ranges (50 nm vs 4.5 nm) — the quieter, larger contrast; quote it as a midpoint, not a headline.' },
    { kind: 'formula', name: 'The Gram+ link span', latex: '4 + 5 = 9 \\text{ residues}', note: 'Tetrapeptide stem (4) plus pentaglycine bridge (5 glycines): the sugar-to-sugar linkage span the Gram+ plan ties, against the direct 0-bridge weld of the Gram- plan.' },

    /* ================================================================ */
    /* 7. illustrations                                                  */
    /* ================================================================ */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 — the thickness ledger: comparing the two walls honestly',
      steps: [
        'Sol. The pinned ranges are Gram-positive wall 20\u201380 nm and Gram-negative peptidoglycan 2\u20137 nm. The craft of this illustration is choosing which edges to compare — like with like, never unlike with unlike.',
        'Take the edge ratio first, the comparison the exam wants: thinnest Gram+ wall over thickest Gram- PG gives $20/7 = 2.857$, printed honestly as about 2.9 times — even the leanest Gram+ wall clears the fattest Gram- wall.',
        'Now the midpoints: $50/4.5 \\approx 11.1$, roughly eleven times — a fair figure that compares averages rather than guaranteed edges, so quote it as the midpoint contrast.',
        'And the extremes: $80/2 = 40$, the wild arithmetic of each range\u2019s own outer edges — true, but a difference of differences; it sets scale, it does not carry the verdict.',
        'Check the spans for completeness: $80 - 20 = 60$ nm against $7 - 2 = 5$ nm, a ratio of 12 — the Gram+ thickness is not only greater but twelve times more variable.',
        'Hence the ledger\u2019s verdict: edge ratio about 2.9 (headline), midpoint ratio about 11 (quiet), extreme ratio 40 (scale), span ratio 12 (spread) — four honest numbers, each with its exact job.',
      ],
      answer: 'Edge ratio 20/7 = 2.857 \u2248 2.9; midpoint ratio 50/4.5 \u2248 11.1; extreme ratio 80/2 = 40; spans 60 nm vs 5 nm, ratio 12.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the stain logic: tracing the complex through all four steps, both walls',
      steps: [
        'Sol. The mechanism is a chain, so walk it cell-state by cell-state: 4 steps for 2 wall types is 8 states to check, and each must follow from the one before.',
        'Step 1, crystal violet: both cells take the dye — Gram+ purple, Gram- purple. Nothing decided; both walls armed.',
        'Step 2, Gram\u2019s iodine: the mordant grows the crystal-violet\u2013iodine complex inside both cells — Gram+ still purple and now loaded; Gram- still purple and loaded. The grip, not the dye, is what differs.',
        'Step 3, the decolorizer: the lipid-dissolving wash. Gram+ — the thick wall dehydrates, pores constrict, complex locked: purple holds. Gram- — the outer membrane dissolves, the 2\u20137 nm wall cannot hold the complex: purple leaks. The verdict has fallen HERE.',
        'Step 4, safranin: the counterstain recolors the emptied Gram- cell pink; the saturated Gram+ cell ignores it and stays purple. Four steps, 8 states, one decision — sealed at step 3.',
        'Hence the chain\u2019s law: the stain decides at the decolorizer; safranin merely reports. Purple = Gram+ = the wall that gripped; pink = Gram- = the wall that could not.',
      ],
      answer: 'Both stain purple (1), both hold the complex (2), Gram+ keeps it while Gram- leaks at the decolorizer (3), safranin shows pink only where the complex was lost (4) — 8 states, 1 verdict at step 3.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the census sorter: placing ten genera with reasons',
      steps: [
        'Sol. The census has three bins and ten genera — 4 purple, 5 pink, 1 neither — and each placement needs its reason, not its colour.',
        'Bin one, purple (Gram+): Staphylococcus aureus, Streptococcus, Bacillus, Clostridium — four genera whose 20\u201380 nm bare sacculus grips the crystal-violet\u2013iodine complex through the wash. Thick wall, no outer membrane: purple.',
        'Bin two, pink (Gram-): E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas — five genera whose 2\u20137 nm wall plus outer membrane lets the decolorizer dissolve the shelter and wash the complex away. Thin wall plus OM: pink.',
        'Bin three, neither: mycoplasma — no peptidoglycan wall at all, so no trap for the complex and no layer for safranin to grip; it reads colourless on this test, the 100-nm cell of chapter 1.',
        'Check the count: 4 + 5 + 1 = 10 genera, and every placement followed from wall architecture — thickness first, shelter second, absence third.',
        'Hence the sorter\u2019s rule: ask what the wall is (thick, thin-plus-OM, or absent) and the colour follows — never the reverse.',
      ],
      answer: 'Purple: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium. Pink: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. Neither: mycoplasma — 4 + 5 + 1 = 10.',
    },

    /* ================================================================ */
    /* 8. the lesson in one frame                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson in One Frame' },
    {
      kind: 'para',
      text: 'Close the frame, because every piece of this lesson belongs to one architecture. The boundary is a three-rung ladder — glycocalyx, cell wall, plasma membrane — and the wall rung is one molecule: peptidoglycan, alternating NAG and NAM in beta-1,4 bonds, every NAM carrying the tetrapeptide stem L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala, stems tied directly (Gram-negative) or through the five-glycine bridge (Gram-positive). Two knives cut the craft — lysozyme at the backbone seam, Fleming 1922; penicillin at the transpeptidation seal, 1928 — and the two great envelope plans answer the same threat differently: Gram-positive with a 20\u201380 nm bare sacculus threaded with teichoic acids, Gram-negative with a 2\u20137 nm wall hidden inside an outer membrane of LPS (lipid A, core, O antigen) and porins, the 12\u201315 nm periplasm between. Even at the honest edges that thickness is $20/7 \\approx 2.9$ times apart. Hans Christian Gram\u2019s 1884 stain reads the difference in four ordered steps — crystal violet, iodine, decolorizer, safranin — sealing its verdict at the wash: purple for the gripping wall, pink for the leaking one, neither for the wall-less mycoplasma. Ten named genera carry the census; the antibiotic register rides the same chemistry; and 140 years on, the quickest phenotype a physician can read is still this one.',
    },

    /* ================================================================ */
    /* 9. exam corner                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Wall and the Gram Stain — five quick checks',
      items: [
        {
          q: 'The backbone of peptidoglycan is a chain of two alternating sugars. What joins them, and which knife cuts that joint?',
          options: [
            'beta-1,4 glycosidic bonds join NAG to NAM — and lysozyme hydrolyses exactly that bond',
            'beta-1,6 glycosidic bonds join NAG to NAM — and lysozyme cuts those instead',
            'peptide bonds join the sugars directly — and penicillin cuts them',
            'ester bonds join NAM to NAM — and no known enzyme attacks them',
            'lipid A joins the sugars — and the decolorizer dissolves it',
          ],
          answer: 0,
          explain: 'The backbone alternates NAG and NAM joined by beta-1,4 glycosidic bonds, and lysozyme hydrolyses exactly that seam — the first option. Option B shifts the linkage to beta-1,6, a bond the wall does not use. Option C confuses the sugar backbone with the peptide stems: the sugars are never peptide-joined, and penicillin blocks, not cuts. Option D invents ester links and an unbreakable wall — the wall is famously breakable, by lysozyme itself. Option E moves lipid A from the outer membrane\u2019s LPS into the backbone, a category error: lipid A belongs to the Gram-negative envelope, not to peptidoglycan.',
        },
        {
          q: 'Even the THINNEST Gram-positive wall (~20 nm) compared with the THICKEST Gram-negative peptidoglycan (~7 nm) is thicker by about:',
          options: [
            '1 time — the two walls are effectively equal',
            '2.9 times — but only when averaged at the midpoints',
            '4 times — the top of one range over its own floor',
            '11 times — the midpoint ratio misread as the edge comparison',
            'about 2.9 times — the edge ratio 20/7 = 2.857, the honest like-with-like comparison',
          ],
          answer: 4,
          explain: 'The question fixes both edges: 20 over 7 gives 20/7 = 2.857, about 2.9 — the fifth option, and the only one that compares like with like. Option A is absurd on the ranges. Option B commits the midpoint confusion: 2.9 is the edge ratio, not an average (the midpoint ratio is 50/4.5, about 11). Option C computes 80/20 = 4, one range\u2019s top over its own floor — a real number about the wrong pair. Option D quotes the midpoint ratio where the question asks for the edges. Edge over edge: 20/7 \u2248 2.9, every time.',
        },
        {
          q: 'In the Gram protocol, which reagent is the mordant — the one that grows the crystal-violet\u2013iodine complex inside the wall?',
          options: [
            'crystal violet, the primary stain',
            'Gram\u2019s iodine — the mordant that builds the complex',
            'the alcohol/acetone decolorizer',
            'safranin, the counterstain',
            'the O antigen of the outer membrane',
          ],
          answer: 1,
          explain: 'The mordant is Gram\u2019s iodine: it enters the stained cell and grows the crystal-violet\u2013iodine complex, the assembly whose grip the decolorizer will test — the second option. Option A is the primary stain that precedes the mordant. Option C is the verdict step that dissolves and washes — the decolorizer destroys grips, it does not build them. Option D is the counterstain that only reports the verdict in pink. Option E names a sugar component of Gram-negative LPS, which plays no role in the stain\u2019s chemistry — the O antigen is on the outside of the outer membrane, and the stain reads the wall.',
        },
        {
          q: 'A smear from a boil shows Gram-positive cocci growing in clusters. Which genus from this lesson\u2019s census fits the smear?',
          options: [
            'Staphylococcus aureus — Gram-positive, purple, the cluster-forming coccus',
            'E. coli — the enteric rod',
            'Salmonella — the enteric pathogen',
            'Vibrio — the comma-shaped rod',
            'Neisseria — the coffee-bean diplococcus',
          ],
          answer: 0,
          explain: 'Three clues agree in the first option: Gram-positive (purple), coccus (round), clusters (staphylo- is Greek for grape-cluster) — Staphylococcus aureus, the boil\u2019s classic owner. Options B, C and D are all Gram-negative rods from the pink column — wrong verdict and wrong shape. Option E is at least Gram-negative cocci, but in pairs (diplococci), never clusters, and it belongs to the pink column. The census is a table of three facts at once — stain, shape, arrangement — and only one genus in it owns all three clues.',
        },
        {
          q: 'Mycoplasma — the 100-nm cell of chapter 1 — reads as NEITHER on the Gram stain because:',
          options: [
            'its outer membrane dissolves the decolorizer before it can act',
            'its LPS blocks the iodine from entering',
            'it is too small for the dye molecules to fit inside',
            'it has no peptidoglycan wall — nothing traps the crystal-violet\u2013iodine complex, and safranin finds no thick layer to hold',
            'it carries teichoic acids that repel both dyes',
          ],
          answer: 3,
          explain: 'The stain is a wall test, and mycoplasma has no wall: no peptidoglycan means no trap for the crystal-violet\u2013iodine complex at the decolorizer and no thickness for safranin to read — the fourth option. Option A invents a dissolving membrane: mycoplasma has a plasma membrane only, and the decolorizer simply finds nothing to act on. Option B imports LPS, a Gram-negative outer-membrane molecule the wall-less cell does not carry. Option C is a size argument that fails on the facts — the 100 nm cell is larger than the dye complexes that stain much smaller viruses\u2019 hosts. Option D is the answer; option E hands it teichoic acids, which are wall polymers — and there is no wall.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises                                                     */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The Wall and the Gram Stain — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The ladder audit. Name the three parts of the prokaryotic cell envelope in the pinned order, outermost to innermost, and give one sentence on the job each rung does.',
              solution: [
                'Sol. Walk the ladder exactly as NCERT pins it, outermost first, and attach one job per rung.',
                'Rung one, outermost: the glycocalyx — the sugar coat that interfaces with the world (capsule or slime, lesson 2.3\u2019s census).',
                'Rung two: the cell wall — the peptidoglycan skeleton that holds shape and resists turgor pressure.',
                'Rung three, innermost: the plasma membrane — the selectively permeable bilayer that encloses the living contents.',
                'Hence the ladder: glycocalyx \u2192 cell wall \u2192 plasma membrane — interface, skeleton, gate, in that order.',
              ],
              answer: 'glycocalyx (outermost) \u2192 cell wall \u2192 plasma membrane (innermost): interface, skeleton, gate.',
            },
            {
              q: 'The first thickness question. The thinnest Gram-positive wall is about 20 nm; the thickest Gram-negative peptidoglycan is about 7 nm. Which is thicker, and by what honest factor?',
              solution: [
                'Sol. Compare like with like: two walls, at their least flattering edges — 20 nm against 7 nm.',
                'Take the ratio: $20/7 = 2.857$, which prints honestly as about 2.9 times.',
                'Check the sense of it: even the leanest Gram-positive sacculus — a single layer of 20\u201380 nm craft — clears the fattest Gram-negative peptidoglycan sheet.',
                'So the Gram+ wall is thicker at every comparable edge; the Gram- plan spends its envelope budget on the outer membrane and periplasm instead.',
                'Hence the Gram-positive wall: 20/7 \u2248 2.9 times thicker than the thickest Gram- PG — the honest edge ratio.',
              ],
              figures: [
                {
                  caption: 'The edge comparison drawn to one bar scale: the Gram+ floor bar (20 nm) against the Gram- ceiling bar (7 nm), with the ratio chip 20/7 \u2248 2.9.',
                  svg: cell2BS3({ aria: 'Two horizontal bars at one scale: a Gram-positive floor bar 20 nanometres long and a Gram-negative ceiling bar 7 nanometres long, with a chip reading the ratio 20 over 7 is about 2.9, the honest edge comparison.' }),
                },
              ],
              answer: 'the Gram+ wall: 20/7 \u2248 2.9 times thicker than the thickest Gram- PG (7 nm).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The backbone audit. Name the two backbone sugars of peptidoglycan in full, give the bond that joins them, and say which sugar carries the tetrapeptide stem.',
              solution: [
                'Sol. Three asks: two names, one bond, one carrier — each pinned by the craft of section 3.',
                'The sugars: N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM), alternating strictly along the backbone.',
                'The bond: beta-1,4 glycosidic — carbon 1 of one sugar to carbon 4 of the next, beta geometry.',
                'The carrier: the stem rides on NAM only — its lactic-acid side chain is the handle; NAG carries no stem.',
                'Hence: NAG and NAM, joined beta-1,4, stem on NAM — the backbone\u2019s three pinned facts.',
              ],
              answer: 'N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM), joined by beta-1,4 bonds; the stem rides on NAM.',
            },
            {
              q: 'The stem census. Write the tetrapeptide stem of peptidoglycan in its exact order, count its residues, and say how many of the named seats are D-handed.',
              solution: [
                'Sol. The order is invariant across bacteria, so write it once, verbatim, then count.',
                'The order: L-alanine, D-glutamate, meso-diaminopimelic acid, D-alanine — printed as L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala.',
                'The count: four residues — hence TETRApeptide.',
                'The hands: positions two and four are explicit D-seats (D-Glu, D-Ala), and the third seat, meso-DAP, carries both hands in one symmetric molecule.',
                'Hence: L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala — 4 residues, 2 explicit D-seats plus a meso third: the mirror-reversed armour.',
              ],
              answer: 'L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala — 4 residues, 2 of them explicit D-residues (and meso-DAP carrying both hands).',
            },
            {
              q: 'The protocol order. List the four Gram-stain steps in their exact order and name each one\u2019s role: which is the primary stain, the mordant, the decolorizer, the counterstain?',
              solution: [
                'Sol. Order is the mechanism here — each step prepares the next — so the roles must ride the sequence.',
                'Step 1: crystal violet — the primary stain; every cell takes it, nothing is decided yet.',
                'Step 2: Gram\u2019s iodine — the mordant; it grows the crystal-violet\u2013iodine complex inside the wall.',
                'Step 3: the decolorizer (alcohol or acetone) — the verdict step; it tests each wall\u2019s grip on the complex.',
                'Step 4: safranin — the counterstain; it recolors only the cells that lost the complex at step 3.',
                'Hence: crystal violet \u2192 iodine \u2192 decolorizer \u2192 safranin — primary, mordant, verdict, counterstain, in that order.',
              ],
              answer: 'crystal violet (primary) \u2192 iodine (mordant) \u2192 decolorizer (the verdict) \u2192 safranin (counterstain).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The spans. The Gram-positive wall range is 20\u201380 nm and the Gram-negative range is 2\u20137 nm. Compute (a) each range\u2019s span and (b) the ratio of the spans, and say what the span contrast tells you about the two plans.',
              solution: [
                'Sol. A span is top minus bottom; compute both, then divide.',
                'Now (a): the Gram+ span is $80 - 20 = 60$ nm; the Gram- span is $7 - 2 = 5$ nm.',
                'So (b): $60/5 = 12$ — the Gram-positive thickness range is twelve times wider.',
                'Read it: the Gram+ wall is not only thicker, it is more variable — its wall is the plan\u2019s whole answer, grown thicker or thinner by species and conditions; the Gram- wall is a fixed thin wafer whose envelope spends elsewhere.',
                'Hence: 60 nm vs 5 nm, ratio 12 — thickness as the Gram+ plan\u2019s only, and variable, strategy.',
              ],
              answer: '(a) 60 nm vs 5 nm; (b) 12 — the Gram+ wall varies twelvefold because thickness is that plan\u2019s whole strategy.',
            },
            {
              q: 'The edges and the extremes. From the pinned ranges (20\u201380 nm, 2\u20137 nm), compute (a) the edge ratio 20/7 and (b) the extreme ratio 80/2, and state which one answers \u201chow much thicker is a Gram-positive wall?\u201d on an examination.',
              solution: [
                'Sol. Two ratios, two jobs: one compares like with like, one sets scale.',
                'Now (a): the edge ratio is $20/7 = 2.857$, printed as about 2.9 — thinnest Gram+ wall over thickest Gram- PG.',
                'So (b): the extreme ratio is $80/2 = 40$ — the widest Gram+ wall over the thinnest Gram- wall.',
                'Decide: the edge ratio answers the question, because it compares the two walls at their least flattering edges — like with like. The extreme ratio compares each range against its own opposite end: true arithmetic, wrong comparison.',
                'Hence: 20/7 \u2248 2.9 is the answer; 80/2 = 40 is scale-setting arithmetic, not a verdict.',
              ],
              figures: [
                {
                  caption: 'The two comparisons separated: the edge bar pair (20 vs 7, ratio about 2.9) against the extreme chips (80 vs 2, ratio 40) — like-with-like versus range-to-range.',
                  svg: cell2BS3({ aria: 'Two horizontal bars at one scale: a Gram-positive floor bar 20 nanometres long and a Gram-negative ceiling bar 7 nanometres long, with a chip reading the ratio 20 over 7 is about 2.9, the honest edge comparison.' }),
                },
              ],
              answer: '(a) 20/7 = 2.857 \u2248 2.9 — the exam\u2019s answer; (b) 80/2 = 40 — honest arithmetic, wrong comparison.',
            },
            {
              q: 'The periplasm ledger. The Gram-negative periplasm measures about 12\u201315 nm. (a) Give its midpoint. (b) Compare it with the midpoint of the Gram-negative peptidoglycan (2\u20137 nm). (c) What does the comparison say about where the Gram- envelope spends its budget?',
              solution: [
                'Sol. Midpoints first, then the comparison, then the architecture lesson.',
                'Now (a): the periplasm\u2019s midpoint is $(12 + 15)/2 = 13.5$ nm.',
                'So (b): the Gram- PG\u2019s midpoint is $(2 + 7)/2 = 4.5$ nm, and $13.5/4.5 = 3$ — the gap is three times the wall it wraps.',
                'Then (c): the Gram-negative plan keeps its wall thin (2\u20137 nm) and invests in the space around it — a 12\u201315 nm working compartment plus the outer membrane — shelter over thickness.',
                'Hence: midpoint 13.5 nm; 13.5/4.5 = 3 — the periplasm outruns the thin wall threefold: the budget went to space, not wall.',
              ],
              answer: '(a) 13.5 nm; (b) 13.5/4.5 = 3 — the periplasm is three times the thin PG midpoint; (c) the Gram- envelope spends on shelter, not wall.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The Gram-negative fate, step by step. Trace one Gram-negative cell through all four stain steps, naming at each step what the reagent does to THAT cell and what colour it shows leaving the step.',
              solution: [
                'Sol. Four steps, one cell, one colour change — and the verdict falls at the third.',
                'Step 1, crystal violet: the dye enters and stains the cell — it leaves purple like every other cell on the smear.',
                'Step 2, Gram\u2019s iodine: the mordant grows the crystal-violet\u2013iodine complex inside — still purple, now loaded, but held only by a 2\u20137 nm wall.',
                'Step 3, the decolorizer: the alcohol dissolves the outer membrane and the thin wall cannot hold the complex — the purple washes out; the cell leaves nearly colourless. The verdict is sealed here.',
                'Step 4, safranin: the counterstain takes on the emptied cell — it leaves PINK, the Gram-negative verdict.',
                'Hence: purple, purple, colourless, pink — and the chemistry of the loss is dissolved shelter plus a wall too thin to grip.',
              ],
              figures: [
                {
                  caption: 'The Gram-negative fate as a four-node chain: stained purple, complex loaded, washed colourless at the decolorizer, recolored pink by safranin — the verdict falling at step 3.',
                  svg: cell2BS1({ aria: 'A vertical flowchart of four boxes tracing the Gram negative cell through crystal violet, iodine, the decolorizer and safranin: stained purple, the crystal violet iodine complex grows, the outer membrane dissolves and the complex leaks away, and safranin recolors the cell pink, with the Gram positive path noted as holding the complex throughout.' }),
                },
              ],
              answer: 'purple \u2192 purple (complex loaded) \u2192 colourless (OM dissolved, complex leaks) \u2192 PINK — the verdict sealed at the decolorizer.',
            },
            {
              q: 'The census sort. Sort the lesson\u2019s ten named genera into purple, pink and neither, and attach the wall reason to each bin.',
              solution: [
                'Sol. Three bins, ten genera, one rule: the wall decides.',
                'Purple (Gram+) — Staphylococcus aureus, Streptococcus, Bacillus, Clostridium: thick 20\u201380 nm bare sacculi that grip the crystal-violet\u2013iodine complex through the wash. Count: 4.',
                'Pink (Gram-) — E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas: thin 2\u20137 nm walls plus an outer membrane the decolorizer dissolves, so the complex leaks. Count: 5.',
                'Neither — mycoplasma: no peptidoglycan wall at all, nothing traps the complex, safranin finds no layer to read. Count: 1.',
                'Check: 4 + 5 + 1 = 10 — the census closes, every placement following from wall architecture.',
                'Hence the sort: thick wall \u2192 purple; thin wall plus OM \u2192 pink; no wall \u2192 neither — ten genera, three verdicts, one rule.',
              ],
              figures: [
                {
                  caption: 'The census as three bins: four purple genera in the Gram+ bin, five pink genera in the Gram- bin, and mycoplasma alone in the neither bin — the wall decides.',
                  svg: cell2BS2({ aria: 'Three sorting bins: the purple Gram positive bin holding Staphylococcus aureus, Streptococcus, Bacillus and Clostridium; the pink Gram negative bin holding E. coli, Salmonella, Neisseria, Vibrio and Pseudomonas; and the neither bin holding mycoplasma alone at 100 nanometres with no wall, captioned the wall decides.' }),
                },
              ],
              answer: 'Purple: Staphylococcus aureus, Streptococcus, Bacillus, Clostridium. Pink: E. coli, Salmonella, Neisseria, Vibrio, Pseudomonas. Neither: mycoplasma — 4 + 5 + 1 = 10 genera.',
            },
            {
              q: 'The two knives. State exactly what lysozyme and penicillin each do to peptidoglycan, give the year of each discovery, and compute the gap between them.',
              solution: [
                'Sol. Two mechanisms, two dates, one subtraction — and a priority honesty the popular story drops.',
                'Knife one: lysozyme HYDROLYSES the beta-1,4 bond between NAG and NAM — it cuts the backbone seam itself. Discovered by Fleming in 1922.',
                'Knife two: penicillin BLOCKS the transpeptidation that seals cross-links — it mimics the D-alanyl-D-alanine stem end and jams the sealing enzyme. Found in 1928.',
                'The gap: $1928 - 1922 = 6$ years — lysozyme came FIRST, six years before penicillin.',
                'The shared collapse: either the seam is cut or the seal is blocked, and the sacculus can no longer hold turgor — the cell lyses.',
                'Hence: lysozyme cuts beta-1,4 (1922); penicillin blocks transpeptidation (1928); six years apart, one collapse.',
              ],
              answer: 'lysozyme hydrolyses the beta-1,4 seam (Fleming, 1922); penicillin blocks transpeptidation (1928); 1928 \u2212 1922 = 6 years.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The antibiotic register. Using only this lesson\u2019s wall chemistry, explain (a) why penicillin prefers Gram-positive targets, (b) why the Gram-negative envelope is harder to reach, and (c) the LPS caution a physician carries when Gram-negative cells die.',
              solution: [
                'Sol. Three answers, one ladder: read each from the envelope plan, not from pharmacology.',
                'Now (a): penicillin blocks transpeptidation, and the Gram+ sacculus is a 20\u201380 nm thickness of bare, untieable seams — no layer between the drug and its target. A thick wall is a big target for exactly the drug that stops it tying.',
                'So (b): the Gram- plan hides the same thin wall behind the outer membrane — LPS outside, porins rationing entry, and a periplasm (12\u201315 nm) of defensive enzymes between the gate and the wall. The shelter that decolorizes in the stain also shields from the drug.',
                'And (c): lipid A is the ENDOTOXIN — released when Gram-negative cells lyse, it can trigger dangerous inflammatory responses. Killing the cell does not disarm its poison; the wall\u2019s chemistry is also a warning label.',
                'Hence: the register reads off the ladder — penicillin loves the bare Gram+ sacculus; the Gram- OM shelters; lipid A makes the Gram- kill itself hazardous.',
              ],
              answer: '(a) the bare 20\u201380 nm Gram+ sacculus is a huge exposed transpeptidation target; (b) the outer membrane, porins and periplasm shield the Gram- wall; (c) lipid A is endotoxin — released on killing.',
            },
            {
              q: 'The wall-less thought experiment. A bacterium loses its wall entirely (as mycoplasma lineages have). Predict its fate in (a) dilute (hypotonic) medium, (b) isotonic medium, and (c) connect the prediction to what the Gram stain and penicillin each see in a wall-less cell.',
              solution: [
                'Sol. The wall resists turgor pressure; remove it and every consequence follows from osmosis and the two wall-reading tools.',
                'Now (a): in hypotonic medium water rushes in and with no sacculus to resist turgor the membrane swells and BURSTS — lysis. The wall was the anti-burst armour.',
                'So (b): in isotonic medium the osmotic pull balances and a membrane-bound, wall-less cell can survive — the protoplast state, viable only while the world stays isotonic.',
                'And (c): the Gram stain finds no peptidoglycan — nothing traps the crystal-violet\u2013iodine complex, safranin finds no layer — so it reads NEITHER; and penicillin finds no transpeptidation to block, so it has no target. One absence, two blind tools.',
                'Hence: (a) lysis; (b) survival as a fragile protoplast; (c) the stain reads neither and penicillin is targetless — wall-less life trades armour for invisibility to both.',
              ],
              answer: '(a) lysis in hypotonic medium — no sacculus against turgor; (b) survival in isotonic medium as a fragile protoplast; (c) the stain reads neither and penicillin has no target.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The causal-chain essay. For Staphylococcus aureus and E. coli, write the full chain from envelope architecture to stain verdict to antibiotic fortune — at least four links, each derived from the one before, and name the single structural difference the whole chain hangs on.',
              solution: [
                'Sol. Two organisms, one chain, run twice: architecture \u2192 stain \u2192 drug \u2192 clinical caution.',
                'Link one, architecture: S. aureus grows a thick bare 20\u201380 nm sacculus (teichoic acids, pentaglycine bridges); E. coli grows a 2\u20137 nm wall inside an outer membrane (LPS, porins) with a 12\u201315 nm periplasm. The single structural difference: an outer membrane — thickness versus shelter.',
                'Link two, the stain: crystal violet and iodine load both cells; the decolorizer dissolves E. coli\u2019s outer membrane and its thin wall leaks the complex (pink), while S. aureus\u2019s thick dehydrating wall locks it (purple). The verdict at step 3 follows from link one.',
                'Link three, the drug: penicillin jams transpeptidation — S. aureus\u2019s bare sacculus is fully exposed to it; E. coli\u2019s outer membrane rations the drug\u2019s approach through porins and a periplasm of enzymes. The antibiotic fortune follows from the same link.',
                'Link four, the caution: when E. coli dies, its lipid A — the endotoxin of its LPS — is released; S. aureus carries no LPS. Even the clinical caution hangs on the outer membrane.',
                'Hence the essay\u2019s verdict: one difference (the outer membrane), four consequences — the stain, the drug, the periplasm, the poison — all downstream of it.',
              ],
              answer: 'S. aureus: thick bare sacculus \u2192 purple \u2192 penicillin-exposed \u2192 no endotoxin. E. coli: thin wall plus outer membrane \u2192 pink \u2192 shielded \u2192 lipid A endotoxin on lysis — one structural difference (the outer membrane) drives all four links.',
            },
            {
              q: 'The mirror-defence essay. The peptidoglycan stem runs L-Ala\u2013D-Glu\u2013meso-DAP\u2013D-Ala, with D-residues where a protein would carry L. Argue why this D-craft is defensive armour: what does it protect against, why does it not handicap the bacterium\u2019s own enzymes, and what classic wall-reading tool still defeats it?',
              solution: [
                'Sol. Claim, mechanism, self-consistency, and the surviving counter — four moves.',
                'Claim: the D-residues are a lock against foreign proteases — enzymes evolved to cut L-proteins.',
                'Mechanism: proteases are hand-specific; their active sites fit L-peptides the way a glove fits one hand. A wall of D-Glu, D-Ala and meso-DAP presents mirror geometry most extracellular proteases cannot bind or cut — the wall resists digestion by handedness alone.',
                'Self-consistency: the bacterium\u2019s own wall enzymes (transglycosylases, transpeptidases) are built to work on exactly this D-craft — its synthesis machinery grew around the mirror chemistry, so the defence costs the owner nothing.',
                'The surviving counter: lysozyme does not cut peptide hands at all — it hydrolyses the beta-1,4 SUGAR bond, a joint where handedness offers no protection. The mirror defence covers the stems, not the backbone.',
                'Hence: the D-craft is armour against L-specific proteases, harmless to the owner\u2019s own D-aware enzymes — and the tool that defeats it reads the sugar seam, which is why lysozyme (1922), not a protease, is the wall\u2019s classic enemy.',
              ],
              answer: 'D-residues make the stem uncuttable by L-specific proteases (hand-specific active sites), cost the owner nothing (its own enzymes are D-aware), and are defeated by the sugar-seam cutter lysozyme — the mirror armour covers peptides, not the beta-1,4 backbone.',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCell203: Lesson = {
  id: 'cell-attachment-and-motion',
  number: '2.3',
  title: 'Attachment and Motion',
  concepts: ['glycocalyx', 'capsule', 'slime layer', 'fimbriae', 'pilus', 'pilin', 'flagellin', 'run-and-tumble'],
  objectives: [
    'Distinguish the capsule from the slime layer and say what each is for',
    'Sort fimbriae, pili and flagella by diameter, number and job',
    'Draw the basal-body ring census and tell the Gram-positive from the Gram-negative motor',
    'Convert the flagellar motor\u2019s rotation into body lengths per second at the census cell',
    'Explain run-and-tumble swimming and why chemotaxis lengthens runs',
  ],
  prerequisites: ['cell-the-wall-and-the-gram-stain'],
  sources: ['berg-motility-register', 'prescott-microbiology-census', 'ncert-11-cell-unit-of-life'],
  blocks: [
    {
      kind: 'para',
      text: 'The wall of lesson 2.2 ended the cell\u2019s wardrobe at its outermost layer \u2014 but a bacterium\u2019s surface does not stop at the wall. Hang outside it the stickiest and the fastest parts of the prokaryotic architecture: a sugary coat that grips surfaces, bristles that anchor to tissues, thin tubes that hand DNA to a neighbour, and the rotary motor that makes the whole cell swim. This lesson prices that surface register, and the chapter\u2019s census cell returns to carry the arithmetic: our E. coli, the rod 0.5 µm wide and 2 µm long from lesson 2.1.',
    },
    {
      kind: 'para',
      text: 'Why does the exam board love this lesson? Because NCERT quotes it line for line: the glycocalyx\u2019s two forms, the small bristle-like fimbriae that sprout from the surface, the elongated tubular pili built of a special protein, and the motile bacteria\u2019s flagella. Every one of those lines becomes a definition below, and each definition becomes a table the examiner can ask.',
    },
    {
      kind: 'para',
      text: 'The route, in five movements: the glycocalyx first \u2014 the capsule\u2019s organized coat against the slime layer\u2019s loose film, with the biofilm register the loose form buys; then the fimbriae, the hundred-strong grip; then the pili, the tubes of exchange and twitching; then the flagellum, the lesson\u2019s spine \u2014 filament, hook, basal body, ring census, proton-driven motor and the speed ledger at the census cell; and finally run-and-tumble with its placement grammar. Keep the census cell in the corner of the eye throughout: every count in this lesson is a count per cell, and the cell is the same 0.5 by 2 µm rod that lesson 2.1 folded a genome inside.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The glycocalyx \u2014 the outermost coating',
      text: 'The glycocalyx is the layer of material that lies OUTSIDE the cell wall, made of polysaccharide (and sometimes protein) secreted by the cell itself. It takes two organized-in-two-ways forms: a CAPSULE, which is organized and firmly attached to the wall in a set shape, and a SLIME LAYER, which is unorganized and loose, dripping off the surface.',
    },
    {
      kind: 'para',
      text: 'The capsule is the coating a pathogen wears to survive: Streptococcus pneumoniae\u2019s polysaccharide capsule is the classic register, with more than ninety serotypes distinguished by their sugar chemistry and the quellung reaction \u2014 the capsule swelling test that types them. Its protective job is antiphagocytic: the coat makes the bacterial cell too slippery for an immune cell to engulf. The same coat makes the rough-colony register of Griffith\u2019s 1928 experiments meaningful \u2014 the strain without the capsule loses the smooth look \u2014 and that story\u2019s DNA sequel belongs to the genetics book; name it once and move on.',
    },
    {
      kind: 'para',
      text: 'The slime layer is the same kind of sugar worn carelessly: loose, unorganized, easy to wash off. Its craft is gluing cells into biofilms \u2014 the dental plaque on a tooth surface, the slippery film on stream pebbles. Between the two forms the rule is organizational, not chemical: what makes a capsule a capsule is that it stays put in a set shape.',
    },
    { kind: 'figure', svg: fig23C1(), caption: 'The glycocalyx\u2019s two forms drawn on the same wall: the capsule\u2019s organized coat (left, the dashed outline) against the slime layer\u2019s loose film (right, the shed dots). The organizational rule, not the sugar chemistry, is what separates them.' },
    {
      kind: 'para',
      text: 'One composition honesty before the functions: the glycocalyx is sugar-first, but not sugar-only. Polysaccharide coats are the rule, and some capsules carry protein in the mix \u2014 the chemistry varies by species and by strain, which is exactly why the capsule\u2019s serotypes multiply into the dozens. What never varies is the JOB: the coating is the cell\u2019s first shield against drying out, the first grip on a surface, and \u2014 for the pathogens \u2014 the first slippery argument against being engulfed. The exam asks the two forms and their separation; the composition detail prices the serology.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'glycocalyx', def: 'the coating outside the cell wall \u2014 capsule when organized and attached, slime layer when loose' },
        { term: 'capsule', def: 'the organized, firmly attached glycocalyx form; antiphagocytic, typed by the quellung reaction' },
        { term: 'slime layer', def: 'the unorganized, loose glycocalyx form; the biofilm\u2019s glue' },
        { term: 'quellung reaction', def: 'the swelling of a capsule on reaction with typing serum \u2014 the capsule\u2019s identity test' },
        ],
    },
    { kind: 'heading', text: 'The Biofilm Register' },
    {
      kind: 'para',
      text: 'The slime layer\u2019s loose craft deserves its own paragraph, because the exam boards have discovered biofilms and will not let go. A biofilm is a community of bacteria glued onto a surface by their own shed glycocalyces \u2014 the plaque on a tooth, the slick on a ship\u2019s hull, the film inside a water pipe. The film is not decoration: inside it, cells trade enzymes, resist antibiotics far better than their planktonic cousins, and swap genes at close quarters. The slime layer, priced as a casual coating in the definition, turns out to be the prokaryote\u2019s social medium \u2014 and the attachment machinery of this lesson is what first puts the community on the wall at all.',
    },
    {
      kind: 'para',
      text: 'The capsule\u2019s organized craft plays the same trick one level up. A capsulate community holds its shape \u2014 the slime holds it together. Both forms are secreted by the cell itself, both are sugar-first, and both are the surface\u2019s first handshake with the world: before any fimbria grips or any pilus hands over, the glycocalyx has already met the surface and chosen a shape to wear.',
    },
    {
      kind: 'para',
      text: 'The desiccation register is worth naming because it is the glycocalyx\u2019s quietest and oldest job. A drying droplet kills naked cells first; a capsulate or slimed cell dries last, its coat holding a film of water against the air. For the soil and water bacteria \u2014 and for every transmission event that crosses a dry moment between hosts \u2014 that held water is survival. The capsule thus serves three masters at once: the shield (drying and engulfment), the grip (the surfaces of this lesson), and the identity (the serology). No other coating in the prokaryote\u2019s wardrobe works so many jobs.',
    },
    {
      kind: 'para',
      text: 'Beneath the glycocalyx sit the appendages proper \u2014 and the honest way to read them is as one census at one scale. Three structures share the surface in this lesson: the fimbriae (many, short, sticky), the pili (few, longer, tubular), and the flagella (the motors). Figure F2 draws all three to one scale before the prose takes them one at a time.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fimbriae \u2014 the bristles of attachment',
      text: 'Fimbriae are small bristle-like fibres that sprout from the cell surface: 3\u201310 nm wide, 100\u2013500 per cell on a fimbriated strain, much shorter than flagella. Their job is ATTACHMENT \u2014 to host tissues, to surfaces, to the rocks in streams.',
    },
    {
      kind: 'para',
      text: 'The count is the point: hundreds of tiny anchors beat one long rope for grip. A fimbriated E. coli clinging to an intestinal wall or a urinary-tract surface holds on by the forest, not by the rope. NCERT\u2019s example is worth carrying to the exam: fimbriae help the cell attach to solid surfaces \u2014 the rock in the stream and the host tissue are the book\u2019s own two witnesses.',
    },
    {
      kind: 'para',
      text: 'The clinical register of the fimbriae is where the census earns its keep. The specific adhesins of fimbriated strains decide WHERE a bacterium can settle \u2014 which tissue, which surface, which host \u2014 and settling is the first act of any infection. Strip the fimbriae and the strain may still swim beautifully and starve anyway: nothing it can grip, nowhere it can stay. That is why the fimbriae are a vaccine and drug target in the literature \u2014 block the bristles and you block the handshake \u2014 and why the exam boards ask the census with the JOBS attached, not the numbers alone.',
    },
    {
      kind: 'para',
      text: 'The forest arithmetic deserves one honest look, because 100\u2013500 bristles is a census, not a decoration. A bristle 3\u201310 nm wide grips with molecular forces; one bristle alone holds almost nothing, and a handful can be washed off. But hundreds of them sharing a cell surface multiply the grip by their number \u2014 the force of attachment scales with the count \u2014 and the forest, unlike the single rope, survives the loss of a few members. Attachment by the hundred is also attachment with redundancy across surfaces: some bristles meet the tissue, some the mucus, some the rock, and the cell does not need every one of them to land successfully.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pili \u2014 the tubes of exchange and twitching',
      text: 'Pili are elongated tubular structures built of a special protein, PILIN: longer and far fewer than fimbriae \u2014 the sex pili come 1\u201310 per cell. The sex pilus builds the conjugation bridge through which DNA transfers (the transfer\u2019s arithmetic lands in lesson 2.4); type IV pili do the opposite job \u2014 grappling-hook motion across a surface, called twitching motility.',
    },
    {
      kind: 'para',
      text: 'The historical anchor is Lederberg and Tatum\u2019s 1946 discovery of bacterial conjugation: two cells met, and genetic markers crossed from one to the other. The bridge they needed was the sex pilus. Keep the 1946 date, keep the pilin name, keep the count 1\u201310 \u2014 the transfer census itself waits for lesson 2.4, where the plasmid that rides it takes the stage.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1946 \u2014 the year bacteria were caught handing things over',
      text: 'Joshua Lederberg and Edward Tatum mixed two auxotrophic E. coli strains and recovered prototrophic cells \u2014 the first proof that bacteria exchange genetic material. The pilus bridge and the F plasmid that rides it were worked out in the decade after; the 1958 Nobel priced the discovery.',
    },
    {
      kind: 'para',
      text: 'One naming honesty before the flagellum: the fimbriae\u2013pili vocabulary is not perfectly tidy across the literature. Some texts use PILI for all the surface tubes and FIMBRIAE for the short ones; others reserve PILUS for the conjugation apparatus and call everything else fimbriae. This book follows the NCERT grammar \u2014 fimbriae the small bristle-like fibres of attachment, pili the elongated tubular structures of exchange \u2014 and pins the sex pili as the pili proper. When an exam question from another board uses the words differently, the counts settle the argument: 100\u2013500 sticky bristles against 1\u201310 conjugation tubes is the distinction no vocabulary can blur.',
    },
    {
      kind: 'para',
      text: 'The twitching motility of the type IV pili is the pili\u2019s second craft, and it earns its name honestly: the pilus extends, docks its tip onto the surface, then retracts like a grappling hook being hauled in \u2014 and the cell drags itself forward in jerks, the twitches the name records. It is NOT swimming: no medium is crossed, only a surface is walked, and the engine is the pilus\u2019s own retraction rather than any rotary motor. Keep the two motion words apart in the exam\u2019s vocabulary: swimming belongs to the flagellum\u2019s screw; twitching belongs to the pilus\u2019s hook.',
    },
    {
      kind: 'para',
      text: 'And then the flagellum \u2014 the surface\u2019s one moving part, and the lesson\u2019s spine. A motile bacterium carries from one to a thousand helical filaments, each a rigid propeller turned at its base by a motor small enough to sit inside the wall the cell already has.',
    },
    {
      kind: 'figure',
      svg: fig23C2(),
      caption: 'The appendage census at one scale: a fimbriae forest (3\u201310 nm wide, 100\u2013500 per cell), a single sex pilus (longer, 1\u201310 per cell) and a flagellum (filament ~20 nm thick, the motor at its base). One cell, three jobs: stick, hand over, swim.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The flagellum \u2014 filament, hook, basal body',
      text: 'The bacterial flagellum is a helical filament about 20 nm thick, built of a single protein, FLAGELLIN. The filament is joined by a flexible HOOK to the BASAL BODY \u2014 the rod-and-rings assembly anchored in the envelope that turns as the motor\u2019s rotor.',
    },
    {
      kind: 'para',
      text: 'The filament\u2019s craft is worth one more paragraph because it explains the flagellum\u2019s growth habit: the filament GROWS AT ITS TIP. Flagellin subunits are not added at the base \u2014 they travel up a hollow channel INSIDE the filament, from the cytoplasm where they are made to the far end where they lock on. The filament is therefore both the propeller and its own delivery tube, and a filament can extend for microns on a cell that is itself two microns long. No other structure in the prokaryote\u2019s wardrobe builds that way, and the exam boards price the fact: the flagellum grows by adding subunits at the tip, through the filament\u2019s own core.',
    },
    {
      kind: 'para',
      text: 'The filament itself never bends under the motor\u2019s torque \u2014 it is a rigid screw; the hook is the universal joint that lets the screw point while the base spins. The basal body\u2019s rings are where the anatomy meets the wall\u2019s chemistry from lesson 2.2, and the census is the exam\u2019s favourite: a Gram-negative cell\u2019s basal body carries FOUR rings \u2014 L in the lipopolysaccharide, P in the peptidoglycan, MS and C in the membrane\u2019s plane and the cytoplasm; a Gram-positive cell has no outer membrane, so its basal body carries only TWO \u2014 MS and C. The extra rings are exactly the extra layers the Gram-negative envelope puts on top of the wall.',
    },
    {
      kind: 'para',
      text: 'What do the rings actually DO? The MS ring is the rotor\u2019s heart \u2014 the turning part \u2014 and the C ring at its cytoplasmic side carries the switch proteins that decide the direction; the L and P rings of the Gram-negative body are bushings: bearings the rotor spins through as it crosses the outer membrane and the peptidoglycan. The stator units (MotA/MotB) stand in the wall, clamped still, and generate the torque across the rotor\u2019s surface. The exam\u2019s shorthand \u2014 four rings versus two \u2014 is therefore not anatomy trivia; it is the motor\u2019s own blueprint reading of the envelope it lives in.',
    },
    { kind: 'figure', svg: fig23C3(), caption: 'The ring census: the Gram-negative basal body turns inside four rings (L, P, MS, C \u2014 one pair per extra envelope layer), the Gram-positive body inside two (MS, C). The count reads the envelope\u2019s own table from lesson 2.2.' },
    {
      kind: 'derivation',
      title: 'The motor \u2014 a proton-driven rotary engine',
      statement: 'Show that the flagellar motor is a proton-driven rotary engine, and convert its top speed honestly.',
      steps: [
        { label: 'the stator', explanation: 'Around the rotor sit the stator units \u2014 MotA/MotB complexes anchored to the peptidoglycan wall, conducting protons (H\u207a) across the plasma membrane.' },
        { label: 'the fuel', explanation: 'Each proton that streams through a stator hands a small pulse of torque to the rotor \u2014 the motor runs on the proton-motive force, the same battery the respiratory chain charges (its chemistry belongs to the metabolism books).' },
        { label: 'the speed', explanation: 'At light load the motor turns up to about 300 revolutions per second \u2014 and the conversion is the exam\u2019s arithmetic: 300 rev/s \u00d7 60 s/min = 18,000 rpm.' },
        { label: 'the cost', explanation: 'At top speed the flow is of the order of a thousand protons per revolution \u2014 an honest magnitude, not a decimal: the motor burns ions by the thousand to turn a screw by the metre.' },
        { label: 'the verdict', explanation: 'Thus one rotary engine, bolted through the envelope, drives the whole filament \u2014 no muscle, no ATP directly at the rotor: proton flow becomes rotation, and rotation becomes swimming.' },
      ],
      result: 'The flagellar motor is a proton-driven rotary engine: MotA/MotB stators, up to $300 \\text{ rev/s} = 18{,}000 \\text{ rpm}$, of the order of $10^3$ protons per revolution.',
    },
    {
      kind: 'para',
      text: 'How fast does the cell actually travel? The swimming register pins a speed of about 20\u201330 µm/s; take the pin at 25 µm/s. At the census cell\u2019s 2 µm length that is $25/2 = 12.5$ body lengths per second \u2014 a fraction the motor\u2019s 300 revolutions per second makes plausible: about one revolution per 12.5 body lengths at the pin speed. A one-second run carries the cell roughly 25 µm, more than twelve of itself ahead. For honesty\u2019s frame: an Olympic sprinter covers about five body lengths per second \u2014 the bacterium doubles it.',
    },
    {
      kind: 'para',
      text: 'Keep the motor\u2019s two ledgers separate in the mind. The ROTATION ledger belongs to the motor alone: up to about 300 revolutions per second, 18,000 rpm, at light load \u2014 the filament\u2019s screw turns hundreds of times each second. The TRANSLATION ledger belongs to the cell: 25 µm of water crossed per second, 12.5 body lengths. The two are coupled by the screw\u2019s geometry \u2014 a freer-spinning screw converts less of each revolution into travel, which is why the 300-revolutions figure and the 12.5-lengths figure are honest TOGETHER but not interchangeable. Examiners like pairing them precisely because conflating them is the standard error.',
    },
    {
      kind: 'formula',
      name: 'The swimming ledger',
      latex: '\\frac{25\\ \\mu\\text{m/s}}{2\\ \\mu\\text{m}} = 12.5\\ \\text{body lengths per second}',
      note: 'speed 20\u201330 µm/s pinned at 25; the census cell is 2 µm long; a ~1 s run spans ~25 µm',
    },
    {
      kind: 'para',
      text: 'The motor\u2019s cleverest trick is that it can turn BOTH ways, and the two directions mean two behaviours \u2014 run-and-tumble, the swimming style the exam boards quote.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Run-and-tumble \u2014 the two-mode swim',
      text: 'Counter-clockwise rotation (CCW) bundles the peritrichous filaments into one screw and the cell RUNS \u2014 for about 1 second, roughly 25 µm. Clockwise rotation (CW) breaks the bundle; the cell TUMBLES in place \u2014 for about 0.1 s \u2014 and leaves pointing a new random direction. Runs carry; tumbles re-aim.',
    },
    { kind: 'figure', svg: fig23C4(), caption: 'The run-and-tumble path: straight runs (~1 s each, ~25 µm at pin speed) joined by near-stationary tumbles (~0.1 s). Up an attractant gradient the runs lengthen \u2014 chemotaxis is the bias, not a new gear.' },
    {
      kind: 'para',
      text: 'Chemotaxis is the honesty on top of the two modes: the cell cannot aim, it can only BIAS. When an attractant\u2019s concentration rises along the run, the relay proteins (CheA and CheY \u2014 named once here, their phosphorylation cascade belongs to ch.9\u2019s signalling) keep the motor counter-clockwise longer: the run lengthens, the tumble waits. Down the gradient the opposite. The path in Figure F4 bends toward the food not by steering but by statistics \u2014 long runs this way, short runs that way.',
    },
    {
      kind: 'para',
      text: 'Why does the smallest cell steer by statistics instead of by aiming? The Brownian honesty: at two microns, the cell is small enough that water itself shakes it \u2014 molecules bombarding the rod rotate it noticeably within a second of swimming, and any fine aim would be blurred before it could be held. A long run followed by a random re-aim is not a design compromise; it is the ONLY navigation a two-micron hull can honestly run. The run-and-tumble grammar is Brownian physics worn as behaviour, and that is the deepest sentence this lesson can print.',
    },
    {
      kind: 'para',
      text: 'One more census closes the lesson \u2014 the placement grammar the exam loves. Where the cell wears its flagella is a naming system of four words, and every one of them is a one-glimpse answer.',
    },
    {
      kind: 'table',
      caption: 'The -trichous census: flagellar placement and its named examples',
      head: ['term', 'the placement', 'the drawn example', 'the exam witness'],
      rows: [
        ['monotrichous', 'a single flagellum at one pole', 'one filament, one end', 'the polar swimmer (Vibrio\u2019s craft)'],
        ['amphitrichous', 'one flagellum at EACH pole', 'two filaments, opposite ends', 'the reversible register'],
        ['lophotrichous', 'a TUFT of flagella at one (or both) pole(s)', 'a bundle at one end', 'the tufted swimmer'],
        ['peritrichous', 'flagella ALL OVER the surface', 'filaments everywhere', 'E. coli and Salmonella \u2014 the census cell\u2019s own craft'],
      ],
    },
    {
      kind: 'para',
      text: 'Our census cell E. coli is peritrichous \u2014 a hundred or so filaments scattered over the rod, bundling counter-clockwise into one effective screw for each run. Salmonella rides the same grammar. The placement words are descriptive, not functional: peritrichous E. coli and polar Vibrio swim equally well; the grammar just names where the motors bolt on.',
    },
    {
      kind: 'para',
      text: 'How does a hundred scattered filaments become ONE screw? The bundle is the answer, and the counter-clockwise sense is its maker: when every motor on the cell turns CCW, the left-handed helical filaments spin in the sense that draws them together behind the swimming rod \u2014 a single coherent bundle pushing the cell straight ahead. Flip any of them to CW and its filament leaves the bundle, the screw disintegrates, and the cell spins in place \u2014 the tumble. Run-and-tumble is therefore not a separate apparatus; it is the same peritrichous forest read at two rotation senses.',
    },
    {
      kind: 'para',
      text: 'So the surface closes its census: the glycocalyx sticks and shields (capsule organized, slime loose), the fimbriae grip by the hundred (3\u201310 nm, 100\u2013500 per cell), the pili exchange and twitch (pilin tubes, 1\u201310 sex pili), and the flagellum swims by rotary proton budget (four rings Gram-negative, two Gram-positive; 18,000 rpm; 12.5 body lengths per second; runs of ~1 s and tumbles of ~0.1 s). The appendix that hangs off all of it \u2014 the plasmid that rides the sex pilus and the spore that outlives the cell \u2014 is lesson 2.4\u2019s register.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two confusions the exam plants',
      text: 'FIRST: fimbriae are not pili \u2014 fimbriae are many (100\u2013500), short and sticky; pili are few (the sex pili 1\u201310), longer and tubular, built of pilin. SECOND: direction decides behaviour \u2014 CCW rotation runs, CW rotation tumbles; a student who reverses the pair fails the chemotaxis question.',
    },
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 \u2014 the motor\u2019s conversion: revolutions per second into revolutions per minute and into body lengths per second',
      steps: [
        'Take: the motor\u2019s top speed at light load, pinned at about 300 revolutions per second.',
        'Split: convert to revolutions per minute \u2014 1 minute is 60 seconds, so multiply by 60.',
        'Compute: 300 \u00d7 60 = 18,000 revolutions per minute \u2014 the flagellar motor\u2019s honest rpm census.',
        'Now, take the swimming speed at the pin value, 25 µm/s, and the census cell\u2019s length, 2 µm.',
        'Split: body lengths per second = swimming speed \u00f7 cell length = 25 \u00f7 2.',
        'Compute: 25 \u00f7 2 = 12.5 body lengths per second.',
        'Check: a one-second run carries the cell 25 µm \u2014 more than twelve of itself ahead; against the human sprinter\u2019s roughly five body lengths per second, the bacterium doubles it.',
        'Hence the motor spins at up to 18,000 rpm and drives the cell at 12.5 body lengths per second.',
      ],
      answer: '300 rev/s = 18,000 rpm; 25 µm/s at a 2 µm cell = 12.5 body lengths per second',
      figures: [
        { caption: 'The conversion\u2019s two bars: the motor\u2019s rpm census and the cell\u2019s body-lengths-per-second ledger.', svg: sol23C2() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 \u2014 one second of swimming: what the run-and-tumble clock covers',
      steps: [
        'Take: runs of about 1 second and tumbles of about 0.1 second, at the pin speed of 25 µm/s.',
        'Split: a full run\u2019s distance = speed \u00d7 time = 25 \u00d7 1.',
        'Compute: 25 µm per run \u2014 more than twelve cell-lengths forward.',
        'Now, a tumble\u2019s cost = 25 \u00d7 0.1.',
        'Compute: 2.5 µm \u2014 a tenth of the run\u2019s ground, spent entirely on changing direction.',
        'Check: a swim of ten tumbles and ten runs spends about 10 \u00d7 0.1 = 1 s tumbling and 10 s running \u2014 direction shopping costs ten percent of the clock.',
        'Hence the run is the investment (25 µm) and the tumble is the premium (2.5 µm) the cell pays to re-aim.',
      ],
      answer: 'a run covers ~25 µm, a tumble ~2.5 µm \u2014 the direction premium is about a tenth of the clock',
      figures: [
        { caption: 'The second\u2019s timing strip: run (CCW), tumble (CW), run \u2014 with the 0.5 s and 0.8 s marks.', svg: sol23C3() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 3 \u2014 the appendage census: sorting the three structures by diameter, count and job',
      steps: [
        'Take: the three surface structures \u2014 fimbriae, pili and flagella.',
        'Split by diameter: fimbriae 3\u201310 nm; the flagellum\u2019s filament about 20 nm; the pilus tube similar in gauge but far longer.',
        'Split by count: fimbriae 100\u2013500 per cell; sex pili 1\u201310 per cell; flagella one to a thousand by species \u2014 our census cell\u2019s hundred or so.',
        'Split by job: fimbriae ATTACH (tissues, rocks); pili EXCHANGE and twitch (the conjugation bridge, the grappling hook); flagella SWIM (the rotary motor).',
        'Now, test the pairs that share a job: none do \u2014 that is the census\u2019s point; each structure owns one verb.',
        'Check: the ring census rides the same table \u2014 four rings (L, P, MS, C) where the envelope has an outer membrane, two (MS, C) where it does not.',
        'Hence the sort: sticky forest (fimbriae), tubular courier (pilus), proton-driven screw (flagellum).',
      ],
      answer: 'fimbriae 100\u2013500 sticky / pili 1\u201310 exchange-and-twitch / flagella ~20 nm screws \u2014 one verb each',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner \u2014 where this lesson is asked',
      text: 'NEET prices the surface register line for line: glycocalyx, fimbriae, pili, flagella and the 70S motility grammar are direct NCERT sentences. The ring census (4 vs 2) and the -trichous matching are medical-entrance staples; A-Level, IB and AP Biology ask the run-and-tumble logic; NEET PG adds the quellung type-test to the capsule register.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself \u2014 the surface census',
      items: [
        {
          q: 'The basal body of a Gram-NEGATIVE flagellum carries how many rings, and which?',
          options: [
            'two rings \u2014 MS and C only',
            'three rings \u2014 L, P and MS',
            'three rings \u2014 L, MS and C',
            'four rings \u2014 L, P, MS and C',
            'five rings \u2014 L, P, M, S and C',
          ],
          answer: 3,
          explain: 'The Gram-negative envelope has an outer membrane and a peptidoglycan layer above the plasma membrane, and the basal body puts one ring in each: L in the LPS, P in the peptidoglycan, MS in the membrane\u2019s plane and C in the cytoplasm. Two rings (MS, C) is the GRAM-POSITIVE count \u2014 their walls lack the outer layers; three-ring lists name rings that do not exist.',
        },
        {
          q: 'At the census cell \u2014 E. coli, 2 µm long \u2014 swimming at the pin speed of 25 µm/s is:',
          options: [
            'about 2.5 body lengths per second',
            'about 6 body lengths per second',
            'about 10 body lengths per second',
            'about 12.5 body lengths per second',
            'about 25 body lengths per second',
          ],
          answer: 3,
          explain: 'Body lengths per second = swimming speed \u00f7 cell length = 25 \u00f7 2 = 12.5. The 25 option confuses µm per second with body lengths; 2.5 divides by the width (0.5 µm would give 50, not 2.5); 6 and 10 are the sprinter\u2019s neighbourhood, and the bacterium doubles it.',
        },
        {
          q: 'Which pairing of glycocalyx form and property is correct?',
          options: [
            'capsule \u2014 organized and firmly attached',
            'capsule \u2014 loose and unorganized',
            'slime layer \u2014 organized and firmly attached',
            'slime layer \u2014 the antiphagocytic register of S. pneumoniae',
            'capsule \u2014 built of flagellin',
          ],
          answer: 0,
          explain: 'The capsule is the ORGANIZED, firmly attached glycocalyx; the slime layer is the loose, unorganized form. B and C swap the properties; D credits the slime layer with the capsule\u2019s antiphagocytic job (S. pneumoniae\u2019s capsule is the classic); flagellin builds flagella, not any glycocalyx.',
        },
        {
          q: 'During run-and-tumble swimming, switching the motor from CCW to CW rotation:',
          options: [
            'speeds the run up the attractant gradient',
            'breaks the filament bundle and re-aims the cell',
            'reverses the proton flow through the MotA/MotB stator',
            'adds the L and P rings to the basal body',
            'stops the motor for a full second',
          ],
          answer: 1,
          explain: 'CCW bundles the peritrichous filaments into one screw (the run); CW breaks the bundle and the cell tumbles in place for about 0.1 s, leaving pointed a new direction. A reverses the chemotaxis logic (attractants lengthen CCW runs); C misreads the switch (the motor reverses direction, not the proton flow); D invents rings on demand; a tumble is ~0.1 s, not a second.',
        },
        {
          q: 'The sex pilus\u2019s job \u2014 whose transfer arithmetic lands in lesson 2.4 \u2014 is:',
          options: [
            'primary attachment to host tissues',
            'twitching motility across a surface',
            'spinning the filament bundle',
            'storing phosphate as volutin granules',
            'building the conjugation bridge for DNA transfer',
          ],
          answer: 4,
          explain: 'The sex pilus (1\u201310 per cell, built of pilin) constructs the conjugation bridge through which plasmid DNA transfers \u2014 F+ \u00d7 F\u2212, the census lesson 2.4 completes. A is the fimbriae\u2019s job; B is type IV pili\u2019s; C is the flagellar bundle\u2019s; volutin is an inclusion body, nothing to do with pili.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The surface census \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the two forms of the glycocalyx and state the ONE property that separates them.',
              solution: [
                'Take: the glycocalyx is the coating outside the cell wall.',
                'Split: the organized, firmly attached form is the CAPSULE; the loose, unorganized form is the SLIME LAYER.',
                'Check: the chemistry is sugar in both \u2014 the separator is organization, not composition.',
                'Hence: capsule organized and attached; slime layer loose and shed.',
              ],
              answer: 'capsule (organized, attached) and slime layer (loose) \u2014 separated by organization',
            },
            {
              q: 'Which protein builds the flagellar filament, and about how thick is it?',
              solution: [
                'Take: the filament is the propeller the motor turns.',
                'Split: it is built of a single protein \u2014 FLAGELLIN.',
                'Compute: the filament\u2019s gauge is about 20 nm.',
                'Hence: flagellin, ~20 nm thick.',
              ],
              answer: 'flagellin; the filament is about 20 nm thick',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Sort the three surface structures \u2014 fimbriae, sex pili, flagella \u2014 by COUNT per cell, and name each one\u2019s job.',
              solution: [
                'Take: the census numbers from the lesson\u2019s table.',
                'Split: fimbriae 100\u2013500 per cell \u2014 the attachment forest.',
                'Split: sex pili 1\u201310 per cell \u2014 the conjugation bridge.',
                'Split: flagella one to a thousand by species (E. coli: a hundred or so) \u2014 the rotary swim.',
                'Hence: hundreds sticky, a few exchanging, the motors swimming \u2014 one verb per structure.',
              ],
              answer: 'fimbriae 100\u2013500 attach; sex pili 1\u201310 conjugate; flagella swim',
              figures: [{ caption: 'The three appendages at their common relative scale \u2014 the count and job under each.', svg: fig23C2() }],
            },
            {
              q: 'A fimbriated E. coli is stripped of its fimbriae by mutation; its flagella are untouched. What everyday functions does it lose, and which does it keep?',
              solution: [
                'Take: fimbriae attach; flagella swim.',
                'Split: WITHOUT fimbriae the cell loses grip \u2014 no anchoring to host tissue, no film on the stream rock.',
                'Now, the flagella are intact, so swimming is untouched: runs and tumbles continue.',
                'Check: the glycocalyx is a separate layer \u2014 capsule or slime survives the mutation.',
                'Hence: it loses attachment, keeps swimming and keeps its coating.',
              ],
              answer: 'loses attachment; keeps swimming and its glycocalyx',
            },
            {
              q: 'Why is the capsule called the physician\u2019s problem rather than the microbiologist\u2019s ornament? One sentence with the register named.',
              solution: [
                'Take: the capsule\u2019s job list \u2014 antiphagocytic, typed by serology.',
                'Split: engulfing cells slip off the coat, so the capsule makes the bacterium harder to clear.',
                'Now, the quellung reaction turns the same coat into an identity test.',
                'Hence: the capsule is a virulence register (S. pneumoniae, 90+ serotypes) AND a diagnostic one \u2014 the physician\u2019s problem and tool at once.',
              ],
              answer: 'antiphagocytic (harder to clear) yet quellung-typed \u2014 virulence and diagnosis in one coat',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Convert a motor speed of 250 revolutions per second into revolutions per minute.',
              solution: [
                'Take: 1 minute = 60 seconds.',
                'Split: rpm = rev/s \u00d7 60.',
                'Compute: 250 \u00d7 60 = 15,000 rpm.',
                'Hence: 250 rev/s is 15,000 rpm \u2014 just under the motor\u2019s pinned top of 18,000.',
              ],
              answer: '15,000 rpm',
            },
            {
              q: 'At the census cell (2 µm long), what swimming speed in µm/s corresponds to 20 body lengths per second? Is it within the pinned 20\u201330 µm/s band?',
              solution: [
                'Take: body lengths per second = speed \u00f7 length.',
                'Split: speed = 20 \u00d7 2 µm/s.',
                'Compute: 40 µm/s.',
                'Check: the pinned band is 20\u201330 µm/s (12.5 body lengths per second at the pin 25).',
                'Hence: 40 µm/s \u2014 above the band; the cell would need to swim faster than its honest census.',
              ],
              answer: '40 µm/s \u2014 outside the 20\u201330 band (too fast for the pinned census)',
            },
            {
              q: 'A Gram-positive cell\u2019s basal body carries two rings; a Gram-negative\u2019s carries four. Name the extra rings and the envelope layers each sits in.',
              solution: [
                'Take: the Gram-negative envelope adds an outer membrane (with LPS) and a peptidoglycan layer above the plasma membrane.',
                'Split: the L ring sits in the lipopolysaccharide; the P ring in the peptidoglycan.',
                'Now, MS and C are the shared pair \u2014 membrane plane and cytoplasm \u2014 present in BOTH walls.',
                'Check: Gram-positive walls have no outer membrane, hence no outer rings.',
                'Hence: the extras are L (LPS) and P (peptidoglycan); the count reads lesson 2.2\u2019s envelope table.',
              ],
              answer: 'L ring in the LPS and P ring in the peptidoglycan \u2014 the Gram-negative extras',
              figures: [{ caption: 'The ring census bars \u2014 four against two, with the ring names.', svg: sol23C1() }],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A student claims: \u201cAn attractant makes the motor spin clockwise, steering the cell toward the food.\u201d Kill the claim with the mechanism, precisely.',
              solution: [
                'Take: the two modes \u2014 CCW runs, CW tumbles.',
                'Split: the cell has NO steering gear; it cannot aim at a gradient.',
                'Now, an attractant rising along the run keeps the motor CCW longer (the CheA/CheY relay biases the switch): the RUN lengthens.',
                'Compute: longer runs toward the food, unchanged tumbles elsewhere \u2014 a statistical bias, not an aim.',
                'Check: CW is the tumble \u2014 promoting it would RE-AIM the cell randomly, not toward anything.',
                'Hence: the claim fails twice \u2014 wrong direction (CW tumbles) and wrong mechanism (bias, not steering).',
              ],
              answer: 'attractants lengthen CCW runs (a bias); CW is the tumble \u2014 there is no steering',
            },
            {
              q: 'Two cultures swim at 25 µm/s: one is the 2 µm census rod, the other a 5 µm rod of the same species. Same speed \u2014 same body-lengths ledger? Compute both.',
              solution: [
                'Take: the ledger is speed \u00f7 length.',
                'Split: the census cell \u2014 25 \u00f7 2 = 12.5 body lengths per second.',
                'Split: the longer rod \u2014 25 \u00f7 5 = 5 body lengths per second.',
                'Now, the µm speeds are identical but the RELATIVE ledgers differ by 2.5\u00d7.',
                'Hence: no \u2014 12.5 against 5; body lengths per second is a per-size currency, not an absolute one.',
              ],
              answer: '12.5 vs 5 body lengths per second \u2014 the ledger is size-relative',
            },
            {
              q: 'Name the placement grammar for a cell with (a) one flagellum at each pole, (b) a tuft at one pole, (c) flagella all over \u2014 and place E. coli.',
              solution: [
                'Take: the four -trichous words.',
                'Split: (a) one at EACH pole \u2014 amphitrichous.',
                'Split: (b) a TUFT at one pole \u2014 lophotrichous.',
                'Split: (c) all over \u2014 peritrichous.',
                'Now, the census cell: flagella scattered over the rod \u2014 peritrichous (Salmonella rides the same word).',
                'Hence: amphitrichous, lophotrichous, peritrichous; E. coli peritrichous.',
              ],
              answer: '(a) amphitrichous, (b) lophotrichous, (c) peritrichous; E. coli peritrichous',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Design the ONE experiment that separates fimbriae\u2019s job from the flagellum\u2019s in a motile, fimbriated strain. State the mutation, the assay and the verdict table.',
              solution: [
                'Take: the two jobs \u2014 attach (fimbriae) and swim (flagella).',
                'Split: mutate ONE structure at a time; never both in one strain.',
                'Now, strain A: fimbriae knocked out, flagella intact. Assay: wash a surface gently \u2014 the cells detach (no grip); swim through a capillary \u2014 they still migrate.',
                'Split: strain B: flagella paralysed (motor dead), fimbriae intact. Assay: the surface grip holds; the capillary shows no migration.',
                'Check: the double mutant detaches AND cannot swim \u2014 the two assays are independent.',
                'Hence: attachment lives in the fimbriae, swimming in the motor \u2014 one mutation, one function lost, each time.',
              ],
              answer: 'single-structure mutants, wash-assay vs capillary-assay \u2014 grip follows fimbriae, swimming follows the motor',
            },
            {
              q: 'The motor turns 300 rev/s and costs of the order of a thousand protons per revolution. Estimate the proton budget per second at top speed, and state what engine this makes the flagellum.',
              solution: [
                'Take: 300 revolutions per second, ~10\u00b3 protons per revolution.',
                'Split: budget = 300 \u00d7 1,000.',
                'Compute: 3 \u00d7 10\u2075 protons per second streamed through the stators.',
                'Now, each proton hands its pulse of torque from the proton-motive force \u2014 the ion gradient, not ATP at the rotor.',
                'Hence: about three hundred thousand protons a second \u2014 the flagellum is a proton-driven rotary engine, the ion-motive register.',
              ],
              answer: '~3 \u00d7 10\u2075 protons per second \u2014 a proton-driven rotary engine',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A mutant\u2019s motor spins CCW continuously (never switches). Predict its path and its chemotactic fate, with the mechanism named at each step.',
              solution: [
                'Take: the switch law \u2014 CCW runs, CW tumbles.',
                'Split: a permanent CCW motor bundles the filaments forever: one unending run.',
                'Now, no tumbles means no re-aiming: the path is a near-straight line with only Brownian wobble.',
                'Split: chemotaxis works BY lengthening runs up gradients \u2014 but a run that never ends cannot be lengthened; the bias has no lever.',
                'Check: the mutant swims fast and goes nowhere useful \u2014 it overshoots every gradient and cannot turn back.',
                'Hence: a straight, purposeless path; chemotaxis dies with the tumble, because the tumble is the aiming event.',
              ],
              answer: 'one endless run \u2014 chemotaxis abolished, for the tumble is the re-aim',
            },
            {
              q: 'Argue from the ring census backwards: a newly discovered bacterium\u2019s basal body carries the MS and C rings plus an L ring but no P ring. What does that predict about its envelope, and how would the Gram stain read it?',
              solution: [
                'Take: the census\u2019s logic \u2014 a ring for each layer the envelope wears.',
                'Split: L sits in lipopolysaccharide \u2014 so an outer membrane EXISTS: the cell is Gram-negative-class.',
                'Split: no P ring means the peptidoglycan sits where a ring was not built \u2014 an unusual wall layout (no ring in that layer).',
                'Now, the stain: an outer membrane with LPS plus a thin peptidoglycan predicts the crystal-violet\u2013iodine complex washes out on decolorization \u2014 PINK, Gram-negative.',
                'Check: the two-ring body (MS, C) would have predicted a Gram-positive purple instead.',
                'Hence: predict an LPS-bearing envelope with an atypical wall; the stain reads Gram-negative \u2014 and the wall\u2019s oddity is exactly what the missing P ring records.',
              ],
              answer: 'an outer membrane exists (L ring) but the wall carries no P ring \u2014 predict a Gram-negative pink stain with an atypical wall',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCell204: Lesson = {
  id: 'cell-the-plasmid-and-the-endospore',
  number: '2.4',
  title: 'The Plasmid and the Endospore',
  concepts: [
    'plasmid',
    'episome',
    'R plasmid',
    'Ti plasmid',
    'copy number',
    'endospore',
    'dipicolinic acid',
    'cortex',
  ],
  objectives: [
    'Define the plasmid precisely — circular double-stranded DNA with its own replication origin — and price the plasmid census: F ~100 kb, ColE1 6,646 bp, pUC18 2,686 bp, Ti ~200 kb',
    'Recompute the copy-number arithmetic: 500 copies \u00d7 2,686 bp = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s base pairs, against the F plasmid\u2019s 2.16%',
    'State the conjugation census law — F\u207a \u00d7 F\u207b \u2192 both F\u207a — and connect it to 2.3\u2019s sex pilus and to the R-plasmid resistance register',
    'Describe the endospore\u2019s five-layer structure in order and explain the chemistry of survival: drying to 10\u201325% of vegetative water plus calcium dipicolinate at 5\u201315% of dry weight',
    'Order the heat ladder — boiling survivable for hours, killed only by the autoclave at 121 \u00b0C, 15 psi, 15\u201320 min — and defend the one-in-one-out law: an endospore is not reproduction',
  ],
  prerequisites: ['cell-attachment-and-motion'],
  sources: ['frost-f-plasmid', 'cohn-1876-spores', 'madigan-brock-spores', 'ncert-11-cell-unit-of-life'],
  blocks: [
    /* ================================================================ */
    /* 1. opening motivation — the architecture priced                  */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Three lessons have now priced the prokaryote from the inside out. Lesson 2.1 opened the cell and censused its interior — the 4,639,221-bp chromosome folded into a nucleoid, the 70S ribosomes stacked in polysomes, the inclusion bodies warehoused in the cytoplasm. Lesson 2.2 priced the boundary — the peptidoglycan craft, the Gram divide, the outer membrane with its LPS. Lesson 2.3 priced the surface — the glycocalyx, the fimbriae, the pili, and the rotary flagellum engines. Every structure so far has been essential: lose the genome, the ribosomes, the wall or the membrane and the cell dies. This lesson prices the two extras that are NOT essential — and that is precisely why the examination boards love them.',
    },
    {
      kind: 'para',
      text: 'The first extra is a small circle of DNA that lives alongside the chromosome and replicates itself: the PLASMID. Strike it from the cell and the bacterium grows perfectly well in a clean flask; give it back and the same bacterium can conjugate, resist antibiotics, or make a plant swell into a tumour. The second extra is the opposite of a structure — it is the cell\u2019s own dismantling: the ENDOSPORE, survival\u2019s hardest form, in which a vegetative cell converts itself into a dried, armoured, almost inert seed that rides through boiling water for hours. One extra buys new genetics; the other buys geological time. Both fit the same theme of this chapter: what the prokaryote does with a genome, a wall and a membrane, given a few spare parts and a hard world.',
    },

    /* ================================================================ */
    /* 2. the plasmid                                                    */
    /* ================================================================ */
    { kind: 'heading', text: 'The Plasmid: The Small Extra Circle' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Plasmid — the formal statement',
      text: 'A plasmid is said to be a plasmid when it is a circular double-stranded DNA molecule that carries its OWN replication origin and replicates independently of the bacterial chromosome. Thus, plasmid $\u228a$ genome: it is an extra replicon, not a fragment of the chromosome, and not a piece that must wait for the cell\u2019s own division cycle to be copied.',
    },
    {
      kind: 'para',
      text: 'The word needs its honesty stated once, plainly. A plasmid is small, but it is a complete replicon: it carries an origin of replication, the landing site for the replication machinery, and so it makes its own copies on its own schedule. The chromosome does not need it; the NCERT line, which is a direct quotation target in examinations, prices what the cell gains by keeping it: plasmids confer unique phenotypic characters such as antibiotic resistance. Resistance is the flagship example, and the gallery below will name the others — fertility, colicins, cloning convenience, crown gall. The common design: one small circle, one set of genes, one new phenotype.',
    },
    {
      kind: 'para',
      text: 'Figure 1 draws the whole gallery to one honest scale. Because the sizes span three orders of magnitude — from the 4,639,221-bp chromosome down to the 2,686-bp pUC18 circle — the radii grow with the LOGARITHM of length; on a linear scale the four plasmids would be dots, which is honest too but useless for teaching. The census table beneath the figure is the chapter\u2019s second shared table: five circles, five registers, every number engine-verified. Learn the table as a unit — name, size, role — because the examination asks it in exactly that triple form.',
    },
    { kind: 'figure', caption: 'Figure 1 — the plasmid gallery: the E. coli chromosome (4,639,221 bp) beside its four satellite circles — Ti (~200,000 bp), F (~100,000 bp), ColE1 (6,646 bp) and pUC18 (2,686 bp) — drawn to one logarithmic scale with each circle\u2019s length and role labelled, and the two census headlines: F at 2.16% of the chromosome\u2019s bp, pUC18 at 28.9% of the genome\u2019s bp when at full copy number.', svg: cell2DFig1({ aria: 'Five circles on one logarithmic scale: the chromosome at 4,639,221 base pairs, the Ti plasmid at about 200,000 base pairs carrying crown gall genes, the F plasmid at about 100,000 base pairs for conjugation, ColE1 at 6,646 base pairs carrying colicins, and pUC18 at 2,686 base pairs the cloning workhorse, with a band stating that F is 2.16 percent of the chromosome and pUC18 at full copy number reaches 28.9 percent of the genome.' }) },
    {
      kind: 'derivation',
      title: 'The F plasmid\u2019s share of the chromosome',
      statement: 'The E. coli K-12 chromosome is 4,639,221 bp (the 2.1 census). The F plasmid is about 100 kb. What fraction of the chromosome\u2019s base pairs does the extra circle carry?',
      steps: [
        {
          label: 'Convert the kilobases',
          formula: '100\\ \\text{kb} = 100{,}000\\ \\text{bp}',
          explanation: 'One kilobase is a thousand base pairs, so the fertility factor is a 100,000-letter circle.',
        },
        {
          label: 'Form the ratio',
          formula: '\\frac{100{,}000}{4{,}639{,}221} = 0.0215553',
          explanation: 'Divide the plasmid\u2019s letters by the chromosome\u2019s letters: the circle is a fiftieth of the genome\u2019s length, since $4{,}639{,}221 / 100{,}000 \\approx 46$.',
        },
        {
          label: 'Convert to a percentage',
          formula: '0.0215553 \\times 100 = 2.15553\\%',
          explanation: 'Multiply by 100. To two decimals the share is 2.16%; rounded once, it reads \u201cabout 2.2%\u201d — the form the prose and the examinations print.',
        },
        {
          label: 'Check from the other side',
          formula: '\\frac{100}{46.39} \\approx 2.16\\%',
          explanation: 'The chromosome is about 46 times the circle, so the circle is one forty-sixth of it — and 100/46.39 returns the same 2.16%. Two routes, one verdict.',
        },
      ],
      result: '$100{,}000/4{,}639{,}221 \\times 100 = 2.15553\\%$ — the F plasmid is $2.16\\%$ of the chromosome\u2019s base pairs, \u201cabout 2.2%\u201d in the prose rounding.',
    },
    {
      kind: 'equation',
      latex: '\\frac{100{,}000}{4{,}639{,}221} \\times 100 = 2.1555\\% \\approx 2.16\\% \\tag{2.4}',
      note: 'The F plasmid\u2019s share of the K-12 chromosome\u2019s base pairs — worth memorising as the plasmid census\u2019s anchor percentage.',
    },
    {
      kind: 'table',
      caption: 'The plasmid census — the chapter\u2019s second shared table. Sizes are engine-verified; the copy column sets up the next section.',
      head: ['Plasmid', 'Size', 'Copy class', 'What it carries', 'The register'],
      rows: [
        ['F plasmid (E. coli)', '~100 kb = 100,000 bp', 'low — 1\u20132 per cell', 'the fertility factor: sex pilus, donor state, conjugation', '2.16% of the chromosome\u2019s bp'],
        ['R plasmids', 'varied', 'varied', 'antibiotic resistance — beta-lactamase and allies', 'the 1950s Japan Shigella register'],
        ['ColE1 (E. coli)', '6,646 bp (~6.6 kb)', 'naturally high-copy', 'colicins — antibacterial proteins', 'the classic copy-control register'],
        ['pUC18 (engineered)', '2,686 bp', 'very high — ~500 copies', 'the cloning workhorse', '28.9% of the genome\u2019s bp at full copy number'],
        ['Ti (Agrobacterium tumefaciens)', '~200 kb = 200,000 bp', 'low', 'crown gall genes — the T-DNA cargo', 'the plant biotechnology vector'],
      ],
    },
    {
      kind: 'para',
      text: 'The R in R plasmid stands for resistance, and the history deserves one careful paragraph because examinations price it. In the 1950s, Japanese hospitals watched Shigella dysentery isolates step across drugs: a strain treatable with sulfonamides one year returned the next resistant to sulfonamides AND tetracycline AND chloramphenicol together. The resistance travelled as packages — R plasmids — and moved between species of the Enterobacteriaceae, which is why the register mattered beyond one ward. The chemistry of the commonest resistance is named: beta-lactamase, an enzyme that hydrolyses the beta-lactam ring of penicillin and its relatives. One circle of DNA carrying one gene made the antibiotic era negotiable; the genetics of how the circle travels is this lesson\u2019s next section, and it rides the very pilus 2.3 built.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'plasmid', def: 'A circular double-stranded DNA molecule with its own replication origin, replicating independently of the chromosome; extra genetic cargo that confers phenotypic characters such as antibiotic resistance.' },
        { term: 'episome', def: 'A plasmid that can also integrate into the chromosome and replicate as part of it — the F plasmid is the named episome; integrated F is the Hfr state, the genetics book’s mapping tool.' },
        { term: 'R plasmid', def: 'A resistance plasmid carrying genes such as beta-lactamase; named from the 1950s Japan Shigella register, where multi-drug resistance moved between enteric bacteria as transferable packages.' },
        { term: 'beta-lactamase', def: 'The resistance enzyme that hydrolyses the beta-lactam ring of penicillins; the named chemistry behind the commonest R-plasmid phenotype.' },
        { term: 'Ti plasmid', def: 'The ~200 kb tumour-inducing plasmid of Agrobacterium tumefaciens; a segment (T-DNA) transfers into the plant genome, causing crown gall — and making Ti the vector of plant biotechnology.' },
        { term: 'colicin', def: 'An antibacterial protein secreted by E. coli strains carrying a Col plasmid such as ColE1 (6,646 bp); the classic register for studying plasmid copy control.' },
      ],
    },

    /* ================================================================ */
    /* 3. copy number and the episome                                   */
    /* ================================================================ */
    { kind: 'heading', text: 'Copy Number and the Episome' },
    {
      kind: 'para',
      text: 'Plasmids fall into two copy classes, and the classes matter more than the sizes. HIGH-COPY plasmids — pUC18 is the textbook member — ride at hundreds of copies per cell because their replication control is loose: the origin fires again and again during the cell\u2019s own cycle. LOW-COPY plasmids — the F plasmid holds 1\u20132 copies — run tight control, often with active partition systems that push one copy into each daughter at cell division. The trade is yield against stability: hundreds of circles give bulk DNA but tax the cell; one or two give faithful inheritance but little inventory. Figure 1\u2019s gallery plus the copy column of the census table now combine into one arithmetic, and the arithmetic is the section\u2019s whole point.',
    },
    {
      kind: 'derivation',
      title: 'The copy-number census: five hundred small circles',
      statement: 'pUC18 is 2,686 bp long and rides at about 500 copies per cell. How much DNA does the fleet carry, and what share of the genome\u2019s base pairs is that?',
      steps: [
        {
          label: 'Total the plasmid DNA',
          formula: '500 \\times 2{,}686 = 1{,}343{,}000\\ \\text{bp}',
          explanation: 'Copies multiply size: five hundred circles of 2,686 letters each make 1,343,000 letters of plasmid DNA in one cell.',
        },
        {
          label: 'Convert to megabases',
          formula: '1{,}343{,}000\\ \\text{bp} = 1.343\\ \\text{Mb} \\approx 1.34\\ \\text{Mb}',
          explanation: 'A megabase is a million bases; the pUC18 fleet is 1.34 Mb of DNA — a third of a chromosome\u2019s worth, inside the plasmid compartment.',
        },
        {
          label: 'Share of the genome',
          formula: '\\frac{1{,}343{,}000}{4{,}639{,}221} \\times 100 = 28.94883\\%',
          explanation: 'Divide by the chromosome\u2019s 4,639,221 bp and multiply by 100: 28.94883%, printed as 28.9% at one decimal.',
        },
        {
          label: 'Compare one copy',
          formula: '\\frac{2{,}686}{4{,}639{,}221} \\times 100 = 0.0579\\%',
          explanation: 'One circle alone is 0.058% of the genome\u2019s base pairs — the copy number, not the circle, makes the census.',
        },
        {
          label: 'State the inversion',
          formula: '1{,}343{,}000 > 200{,}000 > 100{,}000',
          explanation: 'The smallest circle at 500 copies carries more DNA than the Ti circle (200,000 bp) and the F circle (100,000 bp) at their single copies — the small circle is not small in census.',
        },
      ],
      result: '$500 \\times 2{,}686 = 1{,}343{,}000$ bp $= 1.34$ Mb $= 28.9\\%$ of the genome\u2019s base pairs — copy number, not size, sets the plasmid census.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The small circle is not small in census',
      text: 'Two percentages anchor this section: 2.16% and 28.9%. The first is the F plasmid\u2019s share by length; the second is pUC18\u2019s share by INVENTORY — length times copies. The lesson inside the lesson: what counts in a cell is total molecules, not the size of one. A 2,686-bp circle held 500 times is 1,343,000 bp of DNA — 28.9% of the genome\u2019s base pairs — while a circle 37 times larger, held once, is only 2.16%. Copy number is the multiplier that turns the smallest circle in the gallery into the biggest DNA compartment.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The copy-number trap',
      text: 'The standing examination trap: \u201cpUC18 is the smallest plasmid, so it contributes the least DNA.\u201d Exactly backwards. Size is per circle; contribution is per CELL. Compare honestly: one pUC18 circle is 0.058% of the genome\u2019s bp, but 500 copies lift the fleet to 28.9% — while the 37-times-bigger F plasmid, at 1\u20132 copies, never leaves the 2\u20134% range. Whenever a question prices plasmid DNA, ask for the copy number before you answer.',
    },
    {
      kind: 'para',
      text: 'One more word earns its place in the vocabulary: EPISOME. The F plasmid is called an episome because it can live two lives — as an independent circle, replicating in the cytoplasm like any plasmid, or INTEGRATED into the chromosome itself, replicating as part of it. Integration rewrites the conjugation arithmetic of the next section: an integrated F drags the whole chromosome into the transfer, producing the Hfr state (high frequency of recombination) that the genetics book uses to draw chromosome maps. The genetics book owns the mapping; here, name the state once — F integrated is Hfr — and keep the census clean.',
    },
    {
      kind: 'para',
      text: 'Copy control deserves its mechanism sentence, because \u201cloose\u201d and \u201ctight\u201d hide a real craft. A high-copy plasmid regulates itself with a small antisense RNA: the more copies accumulate, the more inhibitor the cell makes, and the fleet settles at its ceiling \u2014 pUC18\u2019s ~500 \u2014 without ever consulting the chromosome. A low-copy plasmid adds active partition: paired sites and motor proteins that push one copy into each daughter at cell division, the same discipline the chromosome\u2019s own segregation uses. The lesson generalises: copy number is not an accident of size but a maintained policy, and the two classes exist because evolution priced yield and stability differently in different niches. pUC18\u2019s policy is a laboratory\u2019s gain; F\u2019s is the cell\u2019s.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the F plasmid\u2019s share, every column shown',
      steps: [
        'Sol. Set the two census numbers side by side and let every column carry one move: size, ratio, percentage, rounding, check.',
        'Take the sizes: the F plasmid is about 100 kb, i.e. $100{,}000$ bp; the K-12 chromosome is $4{,}639{,}221$ bp (the 2.1 census).',
        'Now the ratio: $100{,}000 / 4{,}639{,}221 = 0.0215553$ — the circle is one forty-sixth of the genome\u2019s length, since $4{,}639{,}221 / 100{,}000 \\approx 46$.',
        'So the percentage: $0.0215553 \\times 100 = 2.15553\\%$, printed as 2.16% at two decimals.',
        'Check the rounding: to one decimal the share reads about 2.2% — the form the prose and the examination boards use; and $100/46.39 \\approx 2.16$ confirms it from the chromosome\u2019s side.',
        'Hence the F plasmid is 2.16% (about 2.2%) of the chromosome\u2019s base pairs: one small circle, one fiftieth of the genome.',
      ],
      answer: 'F = 100,000 bp = 2.15553% of 4,639,221 bp — 2.16% at two decimals, about 2.2% rounded once.',
    },

    /* ================================================================ */
    /* 4. the conjugation payoff                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The Conjugation Payoff' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The conjugation census law',
      text: 'In conjugation between an F\u207a donor and an F\u207b recipient, the F plasmid replicates and one copy transfers through the sex pilus bridge into the recipient. The census law: F\u207a \u00d7 F\u207b \u2192 BOTH F\u207a. Thus, the donor keeps its plasmid AND the recipient gains one — the F\u207a state is infectious, spreading without any dilution of the donor.',
    },
    {
      kind: 'para',
      text: 'Lesson 2.3 built the hardware and promised the payoff: sex pili, 1\u201310 per cell, pilin subunits assembled — and the register naming Lederberg and Tatum, 1946, deferred. The promise is paid here. The F\u207a donor extends a sex pilus to an F\u207b recipient; the cells are drawn into contact; a nuclease cuts one strand of the F circle at its origin of transfer; and a single-stranded copy threads across the bridge while the donor re-synthesizes its own strand and the recipient copies the complement. Figure 2 stages the whole event. The result is the census law at the heart of the diagram: the donor remains F\u207a, the recipient converts to F\u207a, and the culture\u2019s F\u207a fraction only grows.',
    },
    { kind: 'figure', caption: 'Figure 2 — the conjugation payoff: the F\u207a donor builds the sex pilus bridge of 2.3, one copy of the F plasmid crosses (the chromosome stays put), and the census law closes the diagram — F\u207a \u00d7 F\u207b \u2192 both F\u207a, the recipient converted into a donor itself.', svg: cell2DFig2({ aria: 'Two bacterial cells joined by a sex pilus bridge: the donor cell labelled F plus carries an F plasmid circle and hands a copy across the bridge to the recipient cell labelled F minus, which becomes F plus itself; a band states the census law that F plus times F minus gives both F plus.' }) },
    {
      kind: 'para',
      text: 'Two consequences carry the section\u2019s exam weight. First, the epidemiological one: an R plasmid that also carries transfer genes spreads through a population exactly like F — every conjugation converts another cell to donor state, which is why the 1950s Japan register escalated from one drug to several so fast. Resistance is not inherited slowly down a lineage; it is transferred horizontally, one pilus bridge at a time. Second, the completeness one: this lesson names the other two bacterial gene traffics — transformation, the uptake of naked DNA, and transduction, DNA moved inside a phage coat — and defers them to the genetics book. The no-duplication contract of this library holds: name, define in one line, cross-reference, and move on.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the copy-number arithmetic, staged as a census',
      steps: [
        'Sol. Census arithmetic: multiply copies by size, convert, divide by the genome, and state the share.',
        'Take the fleet: 500 copies \u00d7 2,686 bp = $1{,}343{,}000$ bp of plasmid DNA.',
        'So in megabases: $1{,}343{,}000$ bp $= 1.343$ Mb — call it 1.34 Mb of DNA inside one cell\u2019s plasmid compartment.',
        'Now the share: $1{,}343{,}000 / 4{,}639{,}221 \\times 100 = 28.94883\\%$ — 28.9% at one decimal.',
        'Compare one copy: $2{,}686 / 4{,}639{,}221 \\times 100 = 0.0579\\%$ — five hundred small percentages compound into the census.',
        'Hence the 2.7-kb circle at 500 copies carries 1,343,000 bp = 28.9% of the genome\u2019s base pairs — more than the Ti and F circles combined at their own copies.',
      ],
      answer: '500 \u00d7 2,686 = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp (one copy alone: 0.058%).',
    },

    /* ================================================================ */
    /* 5. the endospore                                                 */
    /* ================================================================ */
    { kind: 'heading', text: 'The Endospore: Survival\u2019s Hardest Form' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Endospore — the formal statement',
      text: 'An endospore is said to be an endospore when it is a dormant, non-reproductive structure formed INSIDE a vegetative bacterial cell: a dried cytoplasmic core carrying the chromosome, wrapped in an inner membrane, a peptidoglycan cortex, protein coats and (in some species) an exosporium. Thus, endospore $\u2260$ offspring: it is one cell become one spore, built to survive, not to multiply.',
    },
    {
      kind: 'para',
      text: 'The census of spore-formers is short, and examinations price the shortness: essentially two genera of Gram-positive bacteria, BACILLUS and CLOSTRIDIUM, both named in the Gram-positive register of 2.2. Bacillus is aerobic; Clostridium is anaerobic — and the anaerobe\u2019s spores are the clinical register: Clostridium tetani (tetanus), Clostridium botulinum (botulism), Clostridium perfringens (gas gangrene), with Bacillus anthracis (anthrax) holding the aerobic side. The medical logic follows directly from the chemistry to come: a structure that survives boiling for hours survives neglect, dust, and decades in soil, and re-enters a patient when the conditions ripen. The spore is why these names appear in sterilization chapters as often as in pathology ones.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Cohn 1876 — the discovery register, and Tyndall\u2019s answer',
      text: 'In 1876 the German botanist Ferdinand Cohn described heat-resistant bodies in Bacillus subtilis that rode through BOILING — the discovery of the endospore, and the first honest proof that boiling is not sterilization. His contemporary John Tyndall, fighting the same problem in his broth experiments, answered within the year (1876\u20131877) with intermittent boiling — boil, rest to let the survivors germinate into vulnerable vegetative cells, boil again — the procedure still taught as TYNDALLIZATION. The two registers belong together: Cohn found the survivor, Tyndall built the workaround, and both predate the autoclave that finally ended the argument.',
    },
    {
      kind: 'para',
      text: 'Figure 3 draws the cross-section, and the layers should be learned in order, from the inside out, because the examination asks for the order. The CORE is the prize: the dried cytoplasm with the folded chromosome and the calcium dipicolinate, the chemistry of survival itself. Around it the INNER MEMBRANE seals the core. Then the CORTEX — loosely cross-linked peptidoglycan, the 2.2 wall craft revisited with the cross-links deliberately loosened — which keeps the core dehydrated while the spore matures. Then the COAT, layers of tough protein, the spore\u2019s armour. And in some species an outermost flap, the EXOSPORIUM. One cell, five layers, and the water priced at the bottom of the figure.',
    },
    { kind: 'figure', caption: 'Figure 3 — the endospore in section: the green core (dried cytoplasm with the chromosome squiggle and calcium-dipicolinate dots), the inner membrane, the amber cortex of loose peptidoglycan, the orange protein coat and the dashed exosporium of some species — with the two chemistry pins: calcium dipicolinate at 5\u201315% of dry weight (pin about 10%) and core water at 10\u201325% of the vegetative level.', svg: cell2DFig3({ aria: 'Nested cross-section of an endospore: a green core containing a chromosome squiggle and dipicolinate dots, an inner membrane, an amber cortex labelled loose peptidoglycan, an orange protein coat and a dashed exosporium, each with leader labels, plus annotations giving calcium dipicolinate as 5 to 15 percent of dry weight and core water as 10 to 25 percent of the vegetative level.' }) },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'The core — the dried cytoplasm: chromosome folded around calcium dipicolinate, water cut to 10\u201325% of the vegetative level.',
        'The inner membrane — the core\u2019s gatekeeper, a phospholipid bilayer around the dried centre.',
        'The cortex — loosely cross-linked peptidoglycan, the 2.2 craft loosened to keep the core dry.',
        'The coat — layers of tough protein, the spore\u2019s armour against chemicals and lytic enzymes.',
        'The exosporium — an outermost flap present in some species only.',
      ],
    },
    {
      kind: 'derivation',
      title: 'The chemistry of survival: drying and dipicolinate',
      statement: 'Why does a spore ride through boiling? Combine the two pinned chemistry numbers — the core\u2019s water and its calcium dipicolinate — and watch the heat ladder fall out.',
      steps: [
        {
          label: 'The core is dried',
          formula: '10\\%\\text{--}25\\%\\ \\text{of the vegetative water}',
          explanation: 'Sporulation pumps water out: the core holds one tenth to one quarter of the water a growing cell keeps. Enzymes need water to work; a dried core is a paused cell, not a dead one.',
        },
        {
          label: 'The protectant loads in',
          formula: '5\\%\\text{--}15\\%\\ \\text{of spore dry weight} \\; (\\text{pin } 10\\%)',
          explanation: 'Calcium dipicolinate — a Ca\u00b2\u207a ion chelated by dipicolinic acid — is deposited to about 10% of the dry weight. No other cellular compartment carries the chelate at this density.',
        },
        {
          label: 'Why the pair protects',
          formula: '\\text{low water} + \\text{Ca-DPA} \\Rightarrow \\text{proteins and DNA stabilised}',
          explanation: 'The chelate replaces water around proteins and ties up free ions; with the chromosome folded against it, the wet chemistry that denatures at heat has nothing left to denature.',
        },
        {
          label: 'The consequence on the ladder',
          formula: '100\\,^\\circ\\text{C}: \\text{survivable hours} \\quad 121\\,^\\circ\\text{C}: \\text{killed in 15\\text{--}20 min}',
          explanation: 'Boiling cannot break the dried, chelated core; the autoclave\u2019s 121 \u00b0C at 15 psi finally can — 21 \u00b0C beyond boiling, with steam pressure wetting the spore so the heat conducts inward.',
        },
      ],
      result: 'Drying to 10\u201325% of vegetative water plus calcium dipicolinate at 5\u201315% of dry weight (pin about 10%) buys hours at 100 \u00b0C; only the autoclave standard — 121 \u00b0C, 15 psi, 15\u201320 minutes — closes the account.',
    },
    {
      kind: 'para',
      text: 'The heat ladder deserves its own figure because the examination prices its ORDER, not just its endpoints. Figure 4 lays the regimes on one temperature axis. The vegetative cell, plain wet chemistry, dies near 60\u201370 \u00b0C — the pasteurization range. Boiling at 100 \u00b0C kills every vegetative cell in minutes, and yet the spores ride through it for hours: this is Cohn\u2019s 1876 observation restated as a ladder rung. The autoclave runs at 121 \u00b0C — 21 \u00b0C beyond boiling — held for 15\u201320 minutes at 15 psi, and that combination finally denatures the dried core. The pressure is not decoration: steam at 15 psi both reaches 121 \u00b0C and wets the spore, delivering the heat into the core that dry heat alone would struggle to conduct.',
    },
    { kind: 'figure', caption: 'Figure 4 — the heat ladder on one temperature axis: the vegetative kill band near 60\u201370 \u00b0C, the endospores\u2019 survival run straight through the boiling point at 100 \u00b0C, and the autoclave marker at 121 \u00b0C with its settings (15 psi, 15\u201320 min) — the 21 \u00b0C margin between boiling and the autoclave is the ladder\u2019s final rung.', svg: cell2DFig4({ aria: 'A temperature axis from 60 to 121 degrees Celsius with a red band showing vegetative cells killed near 60 to 70 degrees, an amber band showing endospores surviving boiling for hours past the boiling point line at 100 degrees, and a red autoclave marker at 121 degrees with 15 psi for 15 to 20 minutes, the 21 degree margin annotated between the lines.' }) },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The sterilization ladder — the law',
      text: 'Disinfection and sterilization are different rungs, and the endospore draws the line. Boiling (100 \u00b0C) disinfects: it kills vegetative pathogens but leaves endospores alive for hours. Sterilization — the destruction of ALL viable forms including spores — requires the autoclave standard: 121 \u00b0C at 15 psi for 15\u201320 minutes. Pasteurization, boiling, tyndallization and autoclaving form an ordered ladder; a question that offers \u201cboiling sterilizes\u201d is wrong by exactly one rung.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the heat ladder: ordering the sterilization regimes',
      steps: [
        'Sol. Rank the regimes by the temperatures they reach and the targets they kill, then explain the top rung.',
        'Regime one: the vegetative cell — plain wet chemistry, proteins denaturing near 60\u201370 \u00b0C; boiling water (100 \u00b0C) kills every vegetative cell in minutes.',
        'Regime two: boiling against endospores — the dried, dipicolinate-loaded core rides out 100 \u00b0C for hours; Tyndall\u2019s intermittent boiling (1876\u20131877) works by letting survivors germinate, then boiling the vulnerable vegetative cells again.',
        'Regime three: the autoclave — 121 \u00b0C at 15 psi for 15\u201320 minutes; the 21 \u00b0C margin beyond boiling, with steam under pressure wetting the spore, finally denatures the dried core.',
        'So the ordering: pasteurization < boiling < tyndallization < autoclave — each rung bought by temperature, pressure and time, and only the last rung sterilizes.',
        'Hence the exam law: boiling disinfects, the autoclave sterilizes — 121 \u00b0C, 15 psi, 15\u201320 minutes is the standard that ends the spore\u2019s account.',
      ],
      answer: 'vegetative cells die near 60\u201370 \u00b0C; boiling (100 \u00b0C) kills vegetative cells but spores survive hours; the autoclave — 121 \u00b0C, 15 psi, 15\u201320 min — kills the spore.',
    },

    /* ================================================================ */
    /* 6. the one-in-one-out law                                        */
    /* ================================================================ */
    { kind: 'heading', text: 'The One-In-One-Out Law' },
    {
      kind: 'para',
      text: 'Now the law that separates the spore from every reproductive structure a student has met. Binary fission multiplies: one cell becomes two, and the arithmetic compounds. Sporulation does not: ONE vegetative cell converts itself into ONE endospore, and on germination that ONE spore returns exactly one vegetative cell. The population\u2019s count never grows — one in, one out. Compare honestly: ten rounds of binary fission multiply a culture by 2\u00b9\u2070 = 1,024, while ten rounds of sporulation leave it at \u00d71. The endospore is a survival state, a chrysalis, not a birth; the cell that sporulates is the same cell, paused and armoured.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The exam\u2019s trap: \u201cthe spore reproduces\u201d',
      text: 'The standing misconception the examinations recycle: \u201cbacteria reproduce by forming spores.\u201d No. Reproduction multiplies the count; sporulation keeps it at one-for-one — one vegetative cell \u2192 one endospore \u2192 one vegetative cell. The safe formulation for every marking scheme: the endospore is a survival and dormancy structure, NOT a reproductive structure; multiplication in bacteria happens by binary fission. A question offering \u201creproduction\u201d beside \u201cdormancy\u201d wants \u201cdormancy\u201d.',
    },
    {
      kind: 'derivation',
      title: 'The reproduction ledger: fission against sporulation',
      statement: 'Binary fission doubles a population each generation; sporulation does not. Score ten rounds of each and read the law off the ledger.',
      steps: [
        {
          label: 'Fission\u2019s compound interest',
          formula: '2^{10} = 1{,}024',
          explanation: 'Ten doublings multiply the population by 2 ten times over: 1,024 descendants from one cell.',
        },
        {
          label: 'Sporulation\u2019s flat line',
          formula: '1 \\times 1 \\times \\cdots \\times 1 = 1',
          explanation: 'One vegetative cell makes ONE endospore; germination returns one cell. Ten rounds still leave the count where it began.',
        },
        {
          label: 'Five generations, for scale',
          formula: '2^{5} = 32 \\quad \\text{against} \\quad 1',
          explanation: 'Even five doublings outnumber sporulation thirty-two to one — the gap is not marginal, it is exponential against constant.',
        },
        {
          label: 'Read the ledger',
          formula: '\\Delta N_{\\text{spore}} = 0 \\neq \\Delta N_{\\text{fission}}',
          explanation: 'Sporulation changes the cell\u2019s state, not the cell\u2019s count — which is exactly why it is not reproduction.',
        },
      ],
      result: 'Binary fission after 10 generations: $\u00d7\\,1{,}024$. Sporulation after the same ten: $\u00d7\\,1$. The one-in-one-out law is a survival ledger, not a birth register.',
    },
    {
      kind: 'para',
      text: 'Where the spore sits inside the mother cell is the last census, and microscopy reads it directly. The position is diagnostic — Figure 3\u2019s circle is drawn central, but the species place the circle differently — and Table 2 prices the three positions with their named examples. TERMINAL spores sit at the very end of the cell and swell it into a drumstick: Clostridium tetani is the examination\u2019s named case, the drumstick bacillus drawn in every textbook. SUBTERMINAL spores sit just off the end — Clostridium perfringens shows it — and CENTRAL spores occupy the middle, the Bacillus subtilis look. Position plus shape is often enough to put a name on an unstained genus, which is why the table is worth memorising as a triple.',
    },
    {
      kind: 'table',
      caption: 'The position census: where the endospore sits, and the named example each position carries.',
      head: ['Position', 'Where the spore sits', 'The look', 'The named example'],
      rows: [
        ['terminal', 'at the very end of the cell', 'the end swells: the drumstick bacillus', 'Clostridium tetani'],
        ['subterminal', 'just inside the end', 'a bulge off-centre, the end free', 'Clostridium perfringens'],
        ['central', 'the middle of the cell', 'a spindle, ends equal', 'Bacillus subtilis'],
      ],
    },

    /* ================================================================ */
    /* 7. the lesson's cards                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson\u2019s Recall Cards' },
    {
      kind: 'para',
      text: 'Two blocks of carry-out before the examination corner: the definitions the flashcards will harvest, and the formula cards the revision sheet will aggregate. The terms below finish the vocabulary this lesson opened; the cards compress the three arithmetics and the one law that every marking scheme prices.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'endospore', def: 'A dormant, non-reproductive, heat-resistant structure formed inside a vegetative cell of Bacillus or Clostridium: dried core, inner membrane, cortex, coat, exosporium; survives boiling for hours, killed by the autoclave.' },
        { term: 'cortex', def: 'The endospore\u2019s layer of loosely cross-linked peptidoglycan between the inner membrane and the coat; the 2.2 wall craft loosened so the core stays dehydrated.' },
        { term: 'dipicolinic acid', def: 'The chelating acid of the spore core, bound with a Ca\u00b2\u207a ion as calcium dipicolinate — 5\u201315% of the spore\u2019s dry weight (pin about 10%) and a cornerstone of heat resistance.' },
        { term: 'exosporium', def: 'The outermost flap-like layer of the endospore in some species, lying outside the protein coat.' },
        { term: 'tyndallization', def: 'Tyndall\u2019s intermittent boiling (1876\u20131877): boil, rest to let spores germinate into vegetative cells, boil again — repeated rounds that sterilize heat-labile broths without an autoclave.' },
        { term: 'germination', def: 'The return journey: the endospore takes up water, sheds its coat and cortex, and resumes vegetative life — one spore out, one cell back.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The plasmid share of the genome',
      latex: '\\text{share} = \\frac{\\text{plasmid bp}}{\\text{genome bp}} \\times 100, \\qquad \\text{F: } \\frac{100{,}000}{4{,}639{,}221} \\times 100 = 2.16\\%',
      note: 'The F plasmid\u2019s share of the chromosome\u2019s base pairs — 2.15553% exactly, \u201cabout 2.2%\u201d rounded once. The Ti plasmid\u2019s share: 4.3%; ColE1\u2019s: 0.14%.',
    },
    {
      kind: 'formula',
      name: 'The copy-number census',
      latex: '\\text{plasmid bp in cell} = \\text{copies} \\times \\text{bp per copy}, \\qquad 500 \\times 2{,}686 = 1{,}343{,}000\\ \\text{bp} = 28.9\\%',
      note: 'Length times copies gives the census: the smallest circle in the gallery carries 1.34 Mb — 28.9% of the genome\u2019s base pairs — while F, 37 times bigger, holds 2.16%.',
    },
    {
      kind: 'formula',
      name: 'The autoclave standard',
      latex: 'T = 121\\,^\\circ\\text{C}, \\quad P = 15\\ \\text{psi}, \\quad t = 15\\text{--}20\\ \\text{min}, \\quad 121 - 100 = 21\\,^\\circ\\text{C beyond boiling}',
      note: 'The one standard that sterilizes: moist heat under pressure reaches 121 \u00b0C and ends the spore that survives hours at 100 \u00b0C.',
    },
    {
      kind: 'formula',
      name: 'The one-in-one-out ledger',
      latex: '1\\ \\text{cell} \\rightarrow 1\\ \\text{spore} \\rightarrow 1\\ \\text{cell}, \\quad \\Delta N = 0 \\;\\; \\text{vs fission } 2^{10} = 1{,}024',
      note: 'Sporulation changes state, not count: an endospore is NOT reproduction; binary fission is.',
    },

    /* ================================================================ */
    /* 8. exam corner                                                   */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Germination closes the spore\u2019s account, and its timing is worth one paragraph. When water, warmth and a nutrient signal return, the spore commits in minutes: it takes up water, releases its dipicolinate, sheds coat and cortex, and the core swells back into a vegetative cell \u2014 the SAME cell, one out for one in, ready to divide by fission again. That timing is the clinical register: a sterilized dressing can meet a germinating spore within hours of storage, which is why the food and medical industries price spore COUNTS, not just vegetative counts. The endospore is the prokaryote\u2019s patience made structure: nothing in it multiplies, everything in it waits.',
    },
    { kind: 'heading', text: 'Where Examinations Meet This Lesson' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — the two extras are the boards\u2019 favourite',
      text: 'NEET (Unit I, Cell: the Unit of Life) prices the NCERT line almost verbatim — \u201cplasmids confer unique phenotypic characters such as antibiotic resistance\u201d is a direct quotation target, and the episome/Hfr pairing is a one-mark classic. NEET PG and FMGE price the sterilization register hard: boiling versus the autoclave (121 \u00b0C, 15 psi, 15\u201320 min), tyndallization, and the spore position census with C. tetani\u2019s drumstick are recurring one-liners. CUET biology maps the whole lesson, and the Ti plasmid\u2019s crown-gall-to-vector story is the standard bridge question into biotechnology — where the engineering itself belongs to the biotechnology book, not here. This is an exam-style mapping of syllabus territory, not a quotation of any past paper.',
    },
    {
      kind: 'para',
      text: 'A note on labels, because examinations are strict about them: every question in the exercise set below is exam-style — an original question written in the boards\u2019 manner, not a reproduction of any past paper. And one marking-scheme habit worth stealing now: when a question asks for the autoclave standard, write all three numbers — 121 \u00b0C, 15 psi, 15\u201320 minutes — because the pressure and the time are where the honest marks hide, exactly as the temperature is.',
    },

    /* ================================================================ */
    /* 9. the lesson in one frame                                       */
    /* ================================================================ */
    { kind: 'heading', text: 'The Lesson In One Frame' },
    {
      kind: 'para',
      text: 'Close the loop, because both halves of this lesson priced OPTIONALITY. The plasmid: a circular double-stranded DNA replicon with its own origin — F (~100 kb, 2.16% of the chromosome, the fertility factor), ColE1 (6,646 bp, colicins), pUC18 (2,686 bp at ~500 copies, whose fleet is 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp), R plasmids (the 1950s Japan Shigella register, beta-lactamase at their head) and Ti (~200 kb, crown gall, the plant biotechnology vector). The episome F can integrate — Hfr, the genetics book\u2019s mapping tool. The conjugation payoff of 2.3\u2019s sex pilus: F\u207a \u00d7 F\u207b \u2192 both F\u207a (Lederberg and Tatum, 1946 — 70 years after Cohn\u2019s spores), which is also how resistance spreads. The endospore: Bacillus and Clostridium; Cohn 1876 and Tyndall\u2019s intermittent boiling 1876\u20131877; five layers from the dried core (chromosome plus calcium dipicolinate at 5\u201315% of dry weight, water at 10\u201325% of vegetative) through inner membrane, cortex and coat to the exosporium; the heat ladder — vegetative cells die near 60\u201370 \u00b0C, spores survive boiling for hours, only the autoclave (121 \u00b0C, 15 psi, 15\u201320 min) kills; and the one-in-one-out law — one cell, one spore, one cell — which is why an endospore is survival, never reproduction. Two extras, one theme: the prokaryote\u2019s genome, wall and membrane, plus a spare circle and a hard pause, cover every examination question this chapter\u2019s boards ask.',
    },

    /* ================================================================ */
    /* 10. quiz                                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself Before Moving On' },
    {
      kind: 'quiz',
      title: 'The Plasmid and the Endospore — five quick checks',
      items: [
        {
          q: 'A DNA molecule is said to be a plasmid — and not a fragment of the chromosome — because it is:',
          options: [
            'a fragment of the bacterial chromosome that copies only when the cell divides',
            'a circular double-stranded DNA molecule with its own replication origin, replicating independently of the chromosome',
            'a linear RNA molecule carrying a few genes for motility',
            'a protein coat assembled outside the membrane for storing toxins',
            'a membrane-bound vesicle that exchanges lipids with the envelope',
          ],
          answer: 1,
          explain: 'The second option is the definition: circular, double-stranded, its OWN replication origin, independent of the chromosome. Option A is the exact opposite — a chromosome fragment must wait for the cell\u2019s division cycle, and it is not a separate replicon. Option C invents a linear RNA plasmid: plasmids are DNA circles. Option D confuses the plasmid with a virus or a spore coat — it is nucleic acid, not protein. Option E invents a vesicle, which belongs to membranes, not to the cytoplasmic replicon census.',
        },
        {
          q: 'pUC18 is 2,686 bp long and rides at about 500 copies per cell in a 4,639,221-bp genome. The plasmid DNA census is:',
          options: [
            '500 \u00d7 2,686 = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s base pairs',
            '2,686 bp = 0.058% \u2014 the copy number does not change the census',
            '500 \u00d7 2,686 = 1,343,000 bp = 2.16% of the genome',
            'about 100% \u2014 the plasmid fleet equals the chromosome',
            '1,343,000 kb = 1,343 Mb, dwarfing the genome a thousandfold',
          ],
          answer: 0,
          explain: 'Census arithmetic is copies times size: 500 \u00d7 2,686 = 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp — the first option. Option B prices ONE circle (0.058%) and ignores the 500-fold multiplier. Option C computes the fleet correctly but quotes the F plasmid\u2019s percentage (2.16%) \u2014 a cross-census error. Option D invents equality with the chromosome. Option E drops three orders of magnitude by calling the fleet kilobases: 1,343,000 bp is 1.34 Mb, not 1,343 Mb.',
        },
        {
          q: 'In a conjugation cross between an F\u207a donor and an F\u207b recipient, the census law says:',
          options: [
            'both cells remain as they were \u2014 the pilus is only an anchor',
            'the donor converts to F\u207b after giving up its plasmid',
            'both cells end F\u207b, the plasmid having been degraded',
            'only chromosomal genes transfer; the F plasmid never moves',
            'both cells end F\u207a \u2014 a copy of the F plasmid transfers through the bridge',
          ],
          answer: 4,
          explain: 'The census law: the F circle replicates and one copy crosses, so both cells end F\u207a — the fifth option. Option A treats the sex pilus as a mere anchor and misses the transfer entirely. Option B inverts the economics: the donor re-synthesizes its strand and keeps its plasmid. Option C invents degradation \u2014 nothing destroys the circle. Option D describes the Hfr exception as if it were the rule, and even in Hfr the F origin leads the transfer; the plasmid does move.',
        },
        {
          q: 'Endospores survive boiling for hours. The standard procedure that finally kills them is:',
          options: [
            '60 \u00b0C held for 30 minutes',
            '100 \u00b0C held for 10 minutes',
            '121 \u00b0C at 15 psi for 15\u201320 minutes',
            '80 \u00b0C held for 2 hours',
            'repeated freezing and thawing',
          ],
          answer: 2,
          explain: 'The autoclave standard — 121 \u00b0C, 15 psi, 15\u201320 minutes — is the third option, and its steam pressure is what wets the dried core so the extra 21 \u00b0C conducts inward. Options A, B and D are pasteurization-range temperatures: B is literally boiling, which the spore survives for hours (Cohn, 1876). Option E, freezing\u2013thawing, cannot denature the chelated, dried core at all \u2014 spores shrug off cold. Only moist heat beyond boiling, under pressure, closes the account.',
        },
        {
          q: 'Clostridium tetani takes its drumstick appearance from the position of its endospore. That position is:',
          options: [
            'central \u2014 the spore swells the middle of the cell',
            'subterminal \u2014 the spore sits just off the end',
            'terminal \u2014 the spore swells the end into a drumstick',
            'exosporial \u2014 the spore sits outside the cell',
            'none \u2014 C. tetani does not sporulate',
          ],
          answer: 2,
          explain: 'The drumstick look is the terminal position \u2014 the spore at the very end of the cell swells it \u2014 the third option. Option A describes the central position of Bacillus subtilis, which gives a spindle, not a drumstick. Option B is subterminal, the C. perfringens look, with the end left free. Option D invents a position: the endospore is always formed INSIDE the vegetative cell \u2014 that is what the endo- means. Option E is false: C. tetani is a classic spore-former of the Clostridium register.',
        },
      ],
    },

    /* ================================================================ */
    /* 11. exercises — 15 questions, L1..L6 = 2/3/3/3/2/2               */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The Plasmid and the Endospore — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The census match. Pair each circle with its size and its register: (a) F plasmid; (b) ColE1; (c) pUC18; (d) Ti plasmid; (e) R plasmids.',
              solution: [
                'Sol. Walk Figure 1\u2019s gallery in order, pairing each circle with its size and its claim to fame.',
                '(a) F plasmid: about 100 kb (100,000 bp), low copy at 1\u20132 per cell — the fertility factor; it builds the sex pilus and donates itself in conjugation.',
                '(b) ColE1: 6,646 bp (~6.6 kb) — the colicin plasmid of E. coli, the classic copy-control register.',
                '(c) pUC18: 2,686 bp at about 500 copies — the engineered cloning workhorse.',
                '(d) Ti plasmid of Agrobacterium tumefaciens: about 200 kb — crown gall; the plant biotechnology vector.',
                '(e) R plasmids: resistance circles of varied size — the antibiotic-resistance register, with beta-lactamase at their head.',
                'Hence: F ~100 kb, conjugation; ColE1 6,646 bp, colicins; pUC18 2,686 bp, cloning; Ti ~200 kb, crown gall; R varied, resistance.',
              ],
              answer: '(a) F ~100 kb; (b) ColE1 6,646 bp; (c) pUC18 2,686 bp; (d) Ti ~200 kb; (e) R plasmids \u2014 varied, resistance',
            },
            {
              q: 'The share audit. Compute the F plasmid\u2019s share of the E. coli K-12 chromosome (4,639,221 bp), to two decimals, and give the rounded form the prose prints.',
              solution: [
                'Sol. Convert, divide, multiply, round, check \u2014 five columns, one percentage.',
                'Take the sizes: F is about 100 kb, i.e. $100{,}000$ bp; the chromosome is $4{,}639{,}221$ bp.',
                'Now the ratio: $100{,}000 / 4{,}639{,}221 = 0.0215553$.',
                'So the percentage: $0.0215553 \\times 100 = 2.15553\\%$, printed as 2.16% at two decimals.',
                'Rounded once more the prose says about 2.2%; and the chromosome is about 46 times the circle, so $100 / 46.39 \\approx 2.16$ checks it from the other side.',
                'Hence the F plasmid is 2.16% (about 2.2%) of the chromosome\u2019s base pairs.',
              ],
              figures: [
                {
                  caption: 'The plasmid-share ruler: the chromosome bar (4,639,221 bp) with the F plasmid\u2019s 100,000-bp slice marked orange \u2014 2.16% of the length, drawn to scale.',
                  svg: cell2DS1({ aria: 'A horizontal bar representing the chromosome of 4,639,221 base pairs with a small orange slice at the left end representing the F plasmid at 100,000 base pairs, labelled 2.16 percent, with the chromosome labelled 100 percent.' }),
                },
              ],
              answer: '2.16% of the chromosome\u2019s bp (about 2.2% rounded once)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The copy census. pUC18 is 2,686 bp at about 500 copies per cell. Compute the total plasmid DNA in bp and Mb, and its share of the 4,639,221-bp genome\u2019s base pairs.',
              solution: [
                'Sol. Copies multiply size; the genome divides the total; the percentage states the census.',
                'Now the fleet: $500 \\times 2{,}686 = 1{,}343{,}000$ bp of plasmid DNA.',
                'So in megabases: $1{,}343{,}000$ bp $= 1.343$ Mb \u2014 call it 1.34 Mb.',
                'Now the share: $1{,}343{,}000 / 4{,}639{,}221 \\times 100 = 28.94883\\%$ \u2014 28.9% at one decimal.',
                'Check against one copy: $2{,}686 / 4{,}639{,}221 = 0.0579\\%$; five hundred such percentages compound into the census \u2014 the smallest circle outweighs the Ti and F circles combined.',
                'Hence 500 copies of pUC18 carry 1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s base pairs.',
              ],
              figures: [
                {
                  caption: 'The copy-number bar: the chromosome (4,639,221 bp) full length, the 500-copy pUC18 fleet (1,343,000 bp = 28.9%) at about three-tenths of it, and one lone pUC18 circle a hairline wide.',
                  svg: cell2DS2({ aria: 'Three horizontal bars: the chromosome at 4,639,221 base pairs full width, the 500 copy pUC18 census at 1,343,000 base pairs about 28.9 percent of the width, and a single pUC18 circle of 2,686 base pairs a hairline wide, showing the small circle is not small in census.' }),
                },
              ],
              answer: '1,343,000 bp = 1.34 Mb = 28.9% of the genome\u2019s bp',
            },
            {
              q: 'One circle alone. What share of the 4,639,221-bp genome is a single pUC18 molecule (2,686 bp)? Give three decimals, and compare with the 500-copy census.',
              solution: [
                'Sol. One division and one multiplication \u2014 then the contrast.',
                'Now the single circle: $2{,}686 / 4{,}639{,}221 = 0.000579$; times 100 is $0.0579\\%$ \u2014 about 0.058% at three decimals.',
                'So one circle is a two-thousandth of the genome\u2019s length: the chromosome is about 1,727 times one pUC18 molecule.',
                'Compare the fleet: $0.0579\\% \\times 500 \\approx 28.9\\%$ \u2014 copy number, not circle size, makes the census.',
                'Hence a single pUC18 is 0.058% of the genome\u2019s bp; 500 copies lift the fleet to 28.9%.',
              ],
              answer: 'a single circle: 0.058% (0.0579% exactly); 500 copies: 28.9%',
            },
            {
              q: 'The Ti audit. The Ti plasmid is about 200 kb. (a) Its share of the 4,639,221-bp chromosome? (b) How many times the F plasmid (100 kb) is it? (c) How many times smaller than the chromosome is it?',
              solution: [
                'Sol. Three ratios off one genome.',
                'Now (a): $200{,}000 / 4{,}639{,}221 \\times 100 = 4.31107\\%$ \u2014 about 4.3% of the chromosome\u2019s bp.',
                'So (b): $200{,}000 / 100{,}000 = 2$ \u2014 the Ti plasmid is exactly twice the F plasmid.',
                'And (c): $4{,}639{,}221 / 200{,}000 \\approx 23$ \u2014 the chromosome is about 23 times the Ti circle.',
                'Hence Ti is about 4.3% of the chromosome, twice F, and one twenty-third of the genome\u2019s length.',
              ],
              answer: '(a) about 4.3%; (b) 2 times F; (c) about 23 times smaller than the chromosome',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The reproduction ledger. A vegetative culture could double 10 times in one shift; a sporulating culture converts cells to spores instead. Compare the population multipliers and state the law.',
              solution: [
                'Sol. Fission compounds; sporulation does not.',
                'Now fission: $2^{10} = 1{,}024$ \u2014 ten doublings multiply the population a thousandfold.',
                'So sporulation: one vegetative cell \u2192 ONE endospore \u2192 one vegetative cell on germination \u2014 the multiplier is 1, every round.',
                'Compare at five generations: $2^{5} = 32$ against 1 \u2014 the gap is already thirty-two-fold.',
                'Read the law: one cell \u2192 one spore \u2192 one cell; the count never grows, so the endospore is a survival state, not a reproductive one.',
                'Hence fission \u00d7 1,024 in ten generations against sporulation \u00d7 1: the one-in-one-out law \u2014 an endospore is NOT reproduction.',
              ],
              figures: [
                {
                  caption: 'The one-in-one-out ledger: binary fission\u2019s doubling bars (1, 2, 4, 8, 16 across five generations, \u00d71,024 after ten) against sporulation\u2019s flat bar at \u00d71.',
                  svg: cell2DS4({ aria: 'Left, five green bars doubling in height labelled 1, 2, 4, 8 and 16 for generations one to five, with a note that ten generations give 1,024 fold. Right, a single flat teal bar labelled times 1 for sporulation, one cell to one spore to one cell.' }),
                },
              ],
              answer: 'binary fission \u00d71,024 against sporulation \u00d71 \u2014 the one-in-one-out law (not reproduction)',
            },
            {
              q: 'The colicin factor. ColE1 is 6,646 bp. (a) Its share of the 4,639,221-bp chromosome? (b) How many times the pUC18 circle (2,686 bp) is ColE1?',
              solution: [
                'Sol. Two ratios, one circle.',
                'Now (a): $6{,}646 / 4{,}639{,}221 \\times 100 = 0.1432568\\%$ \u2014 about 0.14% of the chromosome\u2019s bp.',
                'So (b): $6{,}646 / 2{,}686 = 2.4743$ \u2014 ColE1 is 2.47 times the pUC18 circle (2.5 at one decimal).',
                'Read it: ColE1 is smaller than F by far (6,646 against 100,000 bp) yet still bigger than the cloning workhorse.',
                'Hence ColE1 is about 0.14% of the chromosome and about 2.47 times pUC18.',
              ],
              answer: '(a) about 0.14%; (b) 2.47 times pUC18 (about 2.5)',
            },
            {
              q: 'Size against copy. (a) How many times the pUC18 circle (2,686 bp) is the F plasmid (100,000 bp)? (b) How many times the F plasmid\u2019s DNA does the 500-copy pUC census carry?',
              solution: [
                'Sol. Two divisions: one on size, one on census.',
                'Now (a): $100{,}000 / 2{,}686 = 37.23$ \u2014 F is about 37 times the pUC18 circle.',
                'So (b): $1{,}343{,}000 / 100{,}000 = 13.43$ \u2014 the pUC census carries 13.4 times the DNA the F plasmid does.',
                'Read the inversion: the bigger circle loses on census because copy number, not length, sets the fleet\u2019s total.',
                'Hence F is about 37 times pUC18 in size, but the 500-copy census outweighs F by 13.4-fold.',
              ],
              answer: '(a) 37.2 times; (b) 13.4 times',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The sterilization audit. A laboratory has a boiling water bath (100 \u00b0C) and an autoclave (121 \u00b0C, 15 psi). (a) The autoclave\u2019s temperature margin over boiling? (b) Which regime sterilizes, and why does boiling fail?',
              solution: [
                'Sol. One subtraction, then the biology of the margin.',
                'Now (a): $121 - 100 = 21$ \u2014 the autoclave runs 21 \u00b0C beyond the boiling point, with steam under 15 psi of pressure.',
                'So (b): the autoclave sterilizes (121 \u00b0C for 15\u201320 minutes); boiling disinfects only.',
                'Why boiling fails: the spore core is dried to 10\u201325% of vegetative water and loaded with calcium dipicolinate (5\u201315% of dry weight), so wet-heat denaturation stalls \u2014 spores ride out 100 \u00b0C for hours, as Cohn watched B. subtilis do in 1876.',
                'The pressure\u2019s role: steam at 15 psi wets the spore and conducts heat, so the 21 \u00b0C margin is delivered into the core.',
                'Hence 21 \u00b0C and pressure close the account: boiling survivable for hours, the autoclave standard (121 \u00b0C, 15 psi, 15\u201320 min) kills.',
              ],
              figures: [
                {
                  caption: 'Boiling against the autoclave: the amber boiling bar (100 \u00b0C) beside the red autoclave bar (121 \u00b0C, 15 psi) \u2014 the 21 \u00b0C margin separates hours of survival from a clean kill.',
                  svg: cell2DS3({ aria: 'Two bars side by side: an amber bar labelled boiling at 100 degrees Celsius under which spores survive for hours, and a red bar labelled autoclave at 121 degrees Celsius and 15 psi under which 15 to 20 minutes ends the spore, with the 21 degree margin noted below.' }),
                },
              ],
              answer: '(a) 21 \u00b0C; (b) the autoclave sterilizes \u2014 boiling leaves spores alive for hours',
            },
            {
              q: 'The dipicolinate audit. Calcium dipicolinate is 5\u201315% of a spore\u2019s dry weight (pin about 10%). For a spore of 1.0 g dry weight, give the mass range and the mid estimate.',
              solution: [
                'Sol. Percent of dry weight is a proportion: multiply the dry weight by each bound.',
                'Now the bounds: $1.0 \\times 0.05 = 0.05$ g and $1.0 \\times 0.15 = 0.15$ g \u2014 the 5\u201315% register.',
                'So the mid estimate: $1.0 \\times 0.10 = 0.10$ g \u2014 about a tenth of the spore\u2019s dry mass is one chelate.',
                'Read it: that much calcium dipicolinate replaces water around proteins and the folded chromosome \u2014 the chemistry behind hours at 100 \u00b0C.',
                'Hence 0.05\u20130.15 g, with the mid estimate 0.10 g of calcium dipicolinate in a 1.0 g spore.',
              ],
              answer: '0.05\u20130.15 g; mid estimate 0.10 g',
            },
            {
              q: 'The history audit. Cohn described the heat-resistant spore in 1876; Tyndall\u2019s intermittent boiling followed in 1876\u20131877; Lederberg and Tatum demonstrated conjugation in 1946. Compute the intervals.',
              solution: [
                'Sol. Three dates, three subtractions.',
                'Now Tyndall after Cohn: $1877 - 1876 = 1$ \u2014 tyndallization followed the discovery within a year; both sit in the 1876\u20131877 register.',
                'So conjugation after Cohn: $1946 - 1876 = 70$ \u2014 seventy years between the spore\u2019s discovery and the plasmid\u2019s traffic being demonstrated.',
                'And conjugation after Tyndall\u2019s last year: $1946 - 1877 = 69$.',
                'Read it: the two halves of this lesson were discovered 70 years apart and are taught here together because the examination boards price them as one topic.',
                'Hence Tyndall one year after Cohn; Lederberg and Tatum 70 years after Cohn (69 after Tyndall\u2019s close).',
              ],
              answer: 'Tyndall 1 year after Cohn; Lederberg & Tatum 70 years after Cohn (69 after 1877)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The structure audit. Name the five layers of a mature endospore in order from inside out, state the chemistry of each, and say where the calcium dipicolinate sits.',
              solution: [
                'Sol. Walk Figure 3\u2019s cross-section from the centre outward, one layer per line.',
                'First the core: the dried cytoplasm itself \u2014 the folded chromosome plus calcium dipicolinate at 5\u201315% of dry weight, water cut to 10\u201325% of the vegetative level.',
                'Next the inner membrane: the core\u2019s gatekeeper, a phospholipid bilayer around the dried centre.',
                'Then the cortex: loosely cross-linked peptidoglycan \u2014 the 2.2 wall craft, loosened so the core stays dry while the coat forms.',
                'Then the coat: layers of tough protein, the spore\u2019s armour; and outside it, in some species only, the exosporium, the outermost flap.',
                'Hence core (the calcium dipicolinate sits here) \u2192 inner membrane \u2192 cortex (peptidoglycan) \u2192 coat (protein) \u2192 exosporium (some species).',
              ],
              answer: 'core (dried cytoplasm + calcium dipicolinate), inner membrane, cortex (peptidoglycan), coat (protein), exosporium (some species)',
            },
            {
              q: 'The copy-policy essay. Cloning wants DNA in bulk; the cell wants stability. Using the census numbers \u2014 pUC18 at 2,686 bp and ~500 copies; F at 100,000 bp and 1\u20132 copies \u2014 argue why the workhorse is small and high-copy while the fertility factor is large and low-copy.',
              solution: [
                'Sol. Price both policies in base pairs, then in risk.',
                'Take the workhorse pUC18: $500 \\times 2{,}686 = 1{,}343{,}000$ bp $= 1.34$ Mb $= 28.9\\%$ of the genome\u2019s bp \u2014 bulk DNA, cheap to extract, easy to amplify.',
                'Take the fertility factor F: $1 \\times 100{,}000$ bp $= 2.16\\%$ of the genome at one copy \u2014 a controlled presence, kept from swamping the cell.',
                'So the trade: high copy maximizes yield but taxes resources and raises deletion risk; low copy maximizes stability and faithful segregation at cell division.',
                'And the lesson\u2019s inversion: the smallest circle in the gallery carries more DNA at full copy number than the Ti and F circles combined \u2014 copy number, not size, sets the census.',
                'Hence the workhorse runs 2,686 bp \u00d7 500 = 1,343,000 bp (28.9%) because cloning buys bulk; F stays at 100,000 bp \u00d7 1\u20132 (2.16%) because conjugation buys fidelity.',
              ],
              answer: 'pUC18: 1,343,000 bp (28.9% of genome bp) \u2014 yield; F: 100,000 bp at 1\u20132 copies (2.16%) \u2014 stability',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design the protocol. A teaching lab must sterilize (a) glass pipettes, (b) a heat-labile sugar solution, and (c) soil suspected of carrying Bacillus endospores \u2014 choosing among boiling, tyndallization and the autoclave. Assign the right regime to each load and justify each choice with the heat ladder.',
              solution: [
                'Sol. Match each load to the rung of the ladder that kills it, spending heat only where the load can bear it.',
                '(a) Glass pipettes: the autoclave \u2014 121 \u00b0C at 15 psi for 15\u201320 minutes; they tolerate heat and moisture, and the standard kills everything, spores included.',
                '(b) The sugar solution: tyndallization \u2014 Tyndall\u2019s intermittent boiling (1876\u20131877): boil, rest to let surviving spores germinate into vulnerable vegetative cells, boil again; repeated rounds sterilize without the sustained 121 \u00b0C that would caramelize the sugar.',
                '(c) The soil: autoclave, and extended \u2014 soil is a spore reservoir (Bacillus and Clostridium persist decades), so boiling would disinfect only; the one-shot 121 \u00b0C standard, held longer, is the honest choice.',
                'State the trap: boiling at 100 \u00b0C leaves endospores alive for hours \u2014 Cohn\u2019s 1876 register \u2014 so boiling alone sterilizes nothing that has met soil.',
                'Hence (a) autoclave; (b) tyndallization; (c) extended autoclave \u2014 and never boiling alone.',
              ],
              answer: '(a) autoclave (121 \u00b0C, 15 psi, 15\u201320 min); (b) tyndallization; (c) extended autoclave \u2014 boiling never alone',
            },
            {
              q: 'The Ti register essay. Agrobacterium tumefaciens carries a Ti plasmid of about 200 kb. Explain crown gall, compute Ti\u2019s share of a 4,639,221-bp genome for scale, and state why the circle became plant biotechnology\u2019s vector \u2014 with the cross-reference.',
              solution: [
                'Sol. Name the disease, price the circle, and follow the engineering across the shelf.',
                'The disease: crown gall \u2014 Agrobacterium transfers a segment of its Ti plasmid (T-DNA) into the plant\u2019s genome, ordering the plant to grow a gall that feeds the bacterium.',
                'Price the circle: $200{,}000 / 4{,}639{,}221 \\times 100 = 4.31107\\%$ \u2014 about 4.3% of the E. coli-sized genome, twice the F plasmid\u2019s share.',
                'The vector: replace the tumour-making genes with a cargo gene and Agrobacterium delivers it into plant DNA \u2014 the Ti plasmid is nature\u2019s gene shuttle into plants.',
                'Cross-reference: the engineering protocol belongs to the biotechnology book; this lesson only prices the circle and names the register.',
                'Hence crown gall is a plasmid disease; Ti is about 4.3% of a 4.64 Mb genome and twice F \u2014 the circle that became plant biotechnology\u2019s vector.',
              ],
              answer: 'crown gall via T-DNA transfer; Ti about 4.3% of a 4.64 Mb genome (2 times F); the vector of plant biotechnology (protocol: the biotechnology book)',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'prokaryote-architecture',
  title: 'The Prokaryotic Architecture',
  summary:
    'The small cell’s honest completeness: the nucleoid as the gene region without a membrane; the ribosomes as the protein factories in their 70S size; the cell wall-and-peptidoglycan craft with the Gram stain as the physician’s oldest quick test; the capsule, the fimbriae and the flagellum as the attachment-and-motion register; the plasmid as the small extra circle that carries resistance — the clinical and biotechnological consequences deferred to their owning books; and the endospore as survival’s hardest form.',
  status: 'complete',
  lessons: [lessonCell201, lessonCell202, lessonCell203, lessonCell204],
}
