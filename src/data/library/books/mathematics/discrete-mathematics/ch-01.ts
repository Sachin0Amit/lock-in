import type { Chapter, Lesson } from '../../../types'

/**
 * Discrete Mathematics — chapter 1 "The Discrete Viewpoint" (OPENED +
 * CLOSED COMPLETE by the MATHS LANE DM RUN 1, 2026-12-13 — the owner's
 * whole-book directive: author discrete mathematics completely; the
 * whole chapter as a six-seat authoring swarm, one lesson per seat;
 * REBUILT after the sandbox-recycle loss the same day, on the same
 * pins/specs/keys, every seat re-landed and re-gated).
 *
 * The six seats: 1.1 'Continuous versus Discrete' (dm101 — 13,060 words,
 * the measuring-versus-counting contrast, the density witness 7/12, the
 * floor/ceil quartet, the powers-of-two census, the 2,073,600-pixel
 * screen, key 03413); 1.2 'The Logic Toolkit, Assembled' (dm102 — 13,162
 * words, the connective census with the implication's lone false row,
 * De Morgan, the 16 binary connectives, quantifiers over finite domains,
 * key 20412, completed by the orchestrator after the seat died mid-file);
 * 1.3 'Sets, Functions and Sequences at Work' (dm103 — 14,565 words, the
 * algebra of sets, the 40-student inclusion-exclusion census, the
 * function census 2³, AP/GP registers with 2047 = 2¹¹ − 1, the
 * telescoping collapse, key 24021); 1.4 'Implication, Contrapositive and
 * Contradiction' (dm104 — 17,286 words, the four-way census, the parity
 * contrapositive, the √2 descent, the counterexample craft, key 13243);
 * 1.5 'Surjections, Injections, Inverses and Composition' (dm105 — 13,748
 * words, the machine census with the counting laws 64/60/6, socks-and-
 * shoes, the pigeonhole ceiling, mod as the surjection machine, key
 * 40314); 1.6 'Cartesian Products and Power Sets' (dm106 — 14,302 words,
 * the product census, the power-set ladder, the bit-string bijection, the
 * 18-pair divisibility relation, the chapter synthesis close, key 43241).
 *
 * Quiz keys pinned by the library census (scripts/dm1_key_census.ts: 832
 * written lessons, 518 distinct shipped keys, the distinct-digit pool
 * EXHAUSTED — the one-repeat fallback class, the cs-lane precedent):
 * 03413 / 20412 / 24021 / 13243 / 40314 / 43241, all verified
 * library-free and pairwise distinct. Pins engine scripts/pins_dm1.py
 * 107/107 ALL GREEN (the verify-first law); the chapter harness
 * v-dm101.ts 162/162 ALL GREEN; the SVG XML audit 67/67 parse-clean.
 * Lesson ids use the dm- prefix (verified unused). Chapters 2-10
 * planned (ch.2 'Algorithms and Their Growth' next per the cadence).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm101 seat:     */
/* green-ink / teal / amber family, the discrete-census hues; every    */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm101c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm101c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the number lines
  teal: '#0d9488', // vivid teal — curves, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f101 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm101 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const dm101Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm101c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm101Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm101c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm101c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm101Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm101c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm101Dot = (x: number, y: number, color = dm101c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm101Circ = (cx: number, cy: number, r: number, color = dm101c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm101Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm101Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm101Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm101c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm101Line(sx, sy, ex, ey, color, w, dash) + dm101Head(x2, y2, ux, uy, color) +
    (both ? dm101Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm101Badge = (x: number, y: number, s: string, ring = dm101c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm101c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f101}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** code-computed smooth curve through sample points (Catmull-Rom      */
/** converted to cubic Bézier segments — the continuous world drawn)    */
const dm101Smooth = (pts: Array<[number, number]>, color: string, w: number): string => {
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm101Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two worlds side by side: the smooth            */
/* thermometer curve (left, the pinned reading 24.7 °C at 10 a.m. plus */
/* our 25.1 °C and the between-witness 24.9 °C) against the class     */
/* census of 31 as a bar of dots (right, the 30.5 line naming nothing) */
/* ------------------------------------------------------------------ */
const dm101F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE TWO WORLDS — MEASURING ON THE LEFT, COUNTING ON THE RIGHT', 13, dm101c.ink, 'middle', '700'))
  // left panel: the continuous morning
  parts.push(dm101Rect(36, 34, 344, 320, dm101c.panel, 0.55, dm101c.sep, 1.4))
  parts.push(dm101Txt(208, 54, 'MEASURING — temperature through a morning', 11.5, dm101c.tealInk, 'middle', '700'))
  const tx = (h: number): number => 62 + (h - 6) * ((354 - 62) / 6)
  const ty = (t: number): number => 320 - (t - 18) * ((320 - 96) / 10)
  parts.push(dm101Line(58, 320, 362, 320, dm101c.green, 2.4))
  parts.push(dm101Head(366, 320, 1, 0, dm101c.green))
  parts.push(dm101Line(62, 324, 62, 92, dm101c.green, 2.4))
  parts.push(dm101Head(62, 88, 0, -1, dm101c.green))
  for (const h of [6, 8, 10, 12]) {
    parts.push(dm101Line(tx(h), 320, tx(h), 326, dm101c.faint, 1.5))
    parts.push(dm101Txt(tx(h), 339, `${h} am`, 10, dm101c.mid, 'middle'))
  }
  for (const t of [20, 24, 28]) {
    parts.push(dm101Txt(54, ty(t) + 4, `${t}°`, 10, dm101c.mid, 'end'))
  }
  const morning: Array<[number, number]> = [
    [tx(6), ty(18.4)], [tx(6.9), ty(19.1)], [tx(8), ty(20.5)],
    [tx(9), ty(22.3)], [tx(10), ty(24.7)], [tx(10.6), ty(25.1)],
    [tx(11.2), ty(25.9)], [tx(12), ty(27.2)],
  ]
  parts.push(dm101Smooth(morning, dm101c.teal, 3))
  // the pinned reading, our second reading, and the between-witness
  parts.push(dm101Dot(tx(10), ty(24.7), dm101c.orange, 5))
  parts.push(dm101Halo(tx(10) - 8, ty(24.7) - 11, '24.7 °C — the pinned reading', 10.5, dm101c.orange, 'end', '700'))
  parts.push(dm101Dot(tx(10.6), ty(25.1), dm101c.orange, 5))
  parts.push(dm101Halo(tx(10.6) + 8, ty(25.1) - 12, '25.1 °C', 10.5, dm101c.orange, 'start', '700'))
  parts.push(dm101Dot(tx(10.3), ty(24.9), dm101c.white, 8))
  parts.push(dm101Circ(tx(10.3), ty(24.9), 8, dm101c.amber, 2))
  parts.push(dm101Txt(tx(10.3) + 2, ty(24.9) + 22, '24.9 °C — between, and the supply', 10, dm101c.tealInk, 'middle'))
  parts.push(dm101Txt(tx(10.3) + 2, ty(24.9) + 36, 'never runs out', 10, dm101c.tealInk, 'middle'))
  parts.push(dm101Txt(208, 298, 'between ANY two readings a third exists', 10.5, dm101c.tealInk, 'middle', '700'))
  // right panel: the discrete census
  parts.push(dm101Rect(380, 34, 344, 320, dm101c.panel2, 0.55, dm101c.sep, 1.4))
  parts.push(dm101Txt(552, 54, 'COUNTING — the class census, in steps of 1', 11.5, dm101c.tealInk, 'middle', '700'))
  const cx = 470
  for (let n = 1; n <= 31; n++) {
    parts.push(dm101Dot(cx, 330 - (n - 1) * 8.6, n === 31 ? dm101c.orange : dm101c.teal, 3.4))
  }
  parts.push(dm101Txt(cx - 14, 348 - 30 * 8.6, '31', 10.5, dm101c.orange, 'end', '700'))
  parts.push(dm101Txt(cx - 14, 348 - 29 * 8.6, '30', 10.5, dm101c.ink, 'end', '700'))
  // the 30.5 line: between the 30th and the 31st dot, naming nothing
  parts.push(dm101Line(424, 330 - 29.5 * 8.6, 700, 330 - 29.5 * 8.6, dm101c.red, 1.8, '6 4'))
  parts.push(dm101Txt(700, 330 - 29.5 * 8.6 + 18, 'NO 30.5 STUDENTS — the census', 10.5, dm101c.red, 'end', '700'))
  parts.push(dm101Txt(700, 330 - 29.5 * 8.6 + 33, 'steps 30 → 31 with nothing between', 10.5, dm101c.red, 'end', '700'))
  parts.push(dm101Txt(586, 212, 'the class census — 31 students,', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(586, 228, 'one count, the whole story', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(552, 340, 'a countable census: 1, 2, 3, …, 31 — then it STOPS', 10, dm101c.mid, 'middle'))
  // footnotes
  parts.push(dm101Txt(380, 378, 'the left world is continuous: between 24.7 °C and 25.1 °C lies 24.9 °C — and between that pair another; no instrument exhausts the supply', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 394, 'the right world is discrete: the register steps 30, 31, 32 with NOTHING between — no 30.5 students exist, and the word BETWEEN fails on the census', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 410, 'both are number questions; the referee is the word BETWEEN — this book studies the world where it fails', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the number-line census: the nested worlds          */
/* ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, with witnesses in every ring and π outside the       */
/* rationals                                                          */
/* ------------------------------------------------------------------ */
const dm101F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE NUMBER-LINE CENSUS — NESTED WORLDS ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', 13, dm101c.ink, 'middle', '700'))
  // ℝ — the real continuum
  parts.push(dm101Rect(40, 40, 680, 300, dm101c.white, 1, dm101c.mid, 1.6))
  parts.push(dm101Txt(56, 60, 'ℝ — the real continuum', 11.5, dm101c.mid, 'start', '700'))
  // ℚ — the rationals
  parts.push(dm101Rect(66, 66, 628, 248, dm101c.panel, 0.5, dm101c.amber, 2))
  parts.push(dm101Txt(86, 88, 'ℚ — the rationals: every fraction, dense yet countable', 11.5, dm101c.tealInk, 'start', '700'))
  // ℤ — the integers
  parts.push(dm101Rect(96, 96, 568, 188, dm101c.sep, 0.7, dm101c.teal, 2))
  parts.push(dm101Txt(116, 118, 'ℤ — the integers: the negatives added, still in steps of 1', 11.5, dm101c.tealInk, 'start', '700'))
  // ℕ — the counting numbers
  parts.push(dm101Rect(126, 126, 508, 128, dm101c.faint, 0.45, dm101c.green, 2))
  parts.push(dm101Txt(146, 148, 'ℕ — the counting numbers: 0, 1, 2, 3, …', 11.5, dm101c.tealInk, 'start', '700'))
  // witnesses inside ℕ
  for (const [wx, wl] of [[200, '0'], [300, '1'], [400, '2'], [500, '3']] as Array<[number, string]>) {
    parts.push(dm101Dot(wx, 196, dm101c.orange, 5))
    parts.push(dm101Txt(wx, 220, wl, 11.5, dm101c.ink, 'middle', '700'))
  }
  // witnesses in ℤ only (the strip below ℕ)
  for (const [wx, wl] of [[200, '−1'], [300, '−2'], [400, '−3']] as Array<[number, string]>) {
    parts.push(dm101Dot(wx, 266, dm101c.teal, 5))
    parts.push(dm101Txt(wx + 14, 270, wl, 11.5, dm101c.tealInk, 'start', '700'))
  }
  // witnesses in ℚ only (the strip below ℤ)
  for (const [wx, wl] of [[176, '1/2'], [276, '7/12'], [376, '2/3'], [540, '−3/2']] as Array<[number, string]>) {
    parts.push(dm101Dot(wx, 298, dm101c.amber, 5))
    parts.push(dm101Txt(wx + 14, 302, wl, 11.5, dm101c.amber, 'start', '700'))
  }
  // π outside the rationals, inside ℝ
  parts.push(dm101Txt(704, 60, 'π = 3.1415927 — NOT rational', 11.5, dm101c.red, 'end', '700'))
  // the census annotation
  parts.push(dm101Txt(380, 236, 'each inner world is contained in every world that surrounds it —', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 252, 'the census asks: which values exist, what lies between them, and can they be listed?', 10.5, dm101c.ink, 'middle'))
  // footnotes
  parts.push(dm101Txt(380, 362, 'ℕ counts (this book follows the discrete convention 0, 1, 2, 3, …); ℤ adds the negatives in steps of 1 and stays listable: 0, 1, −1, 2, −2, ⋯', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 378, 'ℚ adds every fraction — dense: between 1/2 and 2/3 lies the pinned witness 7/12 = 0.5833333 — yet ℚ is still countable (Set Theory carries the full listing)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 394, 'π lives outside: the rationals are dense but do not own the line — this book works in the inner worlds, where everything is finite or countable', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the density picture: above, the rationals between  */
/* 1/2 and 2/3 with 7/12 = 0.5833333 marked; below, the integer gap    */
/* 3–4 shown EMPTY                                                    */
/* ------------------------------------------------------------------ */
const dm101F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE DENSITY PICTURE — A WITNESS ABOVE, AN EMPTY GAP BELOW', 13, dm101c.ink, 'middle', '700'))
  // top block: the rationals
  parts.push(dm101Txt(380, 46, 'THE RATIONALS — between 1/2 and 2/3 there is ALWAYS another', 11.5, dm101c.tealInk, 'middle', '700'))
  const rx = (v: number): number => 70 + (v - 0.4) * 1550
  parts.push(dm101Rect(rx(0.5), 104, rx(2 / 3) - rx(0.5), 30, dm101c.panel, 0.65, dm101c.sep, 1.2))
  parts.push(dm101Line(60, 118, 700, 118, dm101c.green, 2.6))
  parts.push(dm101Head(704, 118, 1, 0, dm101c.green))
  for (const v of [0.4, 0.5, 0.6, 0.7, 0.8]) {
    parts.push(dm101Line(rx(v), 118, rx(v), 124, dm101c.faint, 1.6))
    parts.push(dm101Txt(rx(v), 138, v.toFixed(1), 10, dm101c.mid, 'middle'))
  }
  parts.push(dm101Dot(rx(0.5), 118, dm101c.orange, 5.5))
  parts.push(dm101Dot(rx(2 / 3), 118, dm101c.orange, 5.5))
  parts.push(dm101Txt(rx(0.5), 96, '1/2 = 0.5', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(rx(2 / 3) + 4, 96, '2/3 = 0.6666667', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Dot(rx(7 / 12), 118, dm101c.white, 10))
  parts.push(dm101Dot(rx(7 / 12), 118, dm101c.amber, 6))
  parts.push(dm101Halo(rx(7 / 12), 78, '7/12 = 0.5833333', 12, dm101c.amber, 'middle', '700'))
  // the average bracket
  parts.push(dm101Line(rx(0.5), 146, rx(0.5), 158, dm101c.amber, 1.8))
  parts.push(dm101Line(rx(2 / 3), 146, rx(2 / 3), 158, dm101c.amber, 1.8))
  parts.push(dm101Line(rx(0.5), 158, rx(2 / 3), 158, dm101c.amber, 1.8))
  parts.push(dm101Txt((rx(0.5) + rx(2 / 3)) / 2, 176, '(1/2 + 2/3) ÷ 2 = 7/12 — the average, strictly between', 10.5, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt((rx(0.5) + rx(2 / 3)) / 2, 192, 'check: 6/12 &lt; 7/12 &lt; 8/12, so the witness is strict', 10, dm101c.ink, 'middle'))
  // separator
  parts.push(dm101Line(40, 210, 720, 210, dm101c.sep, 2.2))
  // bottom block: the integers
  parts.push(dm101Txt(380, 238, 'THE INTEGERS — between 3 and 4 there is NOTHING', 11.5, dm101c.tealInk, 'middle', '700'))
  const ix = (v: number): number => 70 + (v - 2) * 155
  parts.push(dm101Line(60, 300, 700, 300, dm101c.green, 2.6))
  parts.push(dm101Head(704, 300, 1, 0, dm101c.green))
  for (const v of [2, 3, 4, 5]) {
    parts.push(dm101Line(ix(v), 300, ix(v), 306, dm101c.faint, 1.6))
    parts.push(dm101Txt(ix(v), 320, `${v}`, 10, dm101c.mid, 'middle'))
    parts.push(dm101Dot(ix(v), 300, dm101c.teal, 5))
  }
  parts.push(dm101Rect(ix(3), 284, ix(4) - ix(3), 32, dm101c.white, 1, dm101c.red, 2.2, '6 4'))
  parts.push(dm101Txt((ix(3) + ix(4)) / 2, 305, 'EMPTY', 12, dm101c.red, 'middle', '700'))
  parts.push(dm101Txt((ix(3) + ix(4)) / 2, 342, 'no integer strictly between 3 and 4', 10.5, dm101c.red, 'middle', '700'))
  parts.push(dm101Txt(ix(2) - 10, 342, '2', 10.5, dm101c.ink, 'end', '700'))
  parts.push(dm101Txt(ix(5) + 10, 342, '5', 10.5, dm101c.ink, 'start', '700'))
  // footnotes
  parts.push(dm101Txt(380, 366, 'top: the rationals pass the BETWEEN test at every scale — 6/12 &lt; 7/12 &lt; 8/12 pins the witness without decimals at all', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 382, 'bottom: the integers fail it — consecutive integers touch shoulders, and no integer m satisfies 3 &lt; m &lt; 4', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 398, 'density is the rationals’ gift; the gap is the integers’ nature — both worlds live on the same line, and the census tells them apart', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the staircase: the floor/ceiling quartet on one    */
/* number line; the floor staircase with open and closed ends, the    */
/* diagonal y = x faint, witnesses at 2.7 and −2.7 with guides         */
/* ------------------------------------------------------------------ */
const dm101F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE STAIRCASE — THE FLOOR/CEILING QUARTET ON ONE NUMBER LINE', 13, dm101c.ink, 'middle', '700'))
  const px = (x: number): number => 380 + x * 64
  const py = (f: number): number => 250 - f * 34
  // the diagonal reference y = x
  parts.push(dm101Line(px(-4.5), py(-4.5), px(4.5), py(4.5), dm101c.faint, 2, '7 5'))
  parts.push(dm101Txt(px(4.2), py(4.2) - 12, 'y = x', 10.5, dm101c.mid, 'start', '700'))
  // axes
  parts.push(dm101Line(60, 250, 706, 250, dm101c.green, 2.4))
  parts.push(dm101Head(710, 250, 1, 0, dm101c.green))
  parts.push(dm101Line(380, 414, 380, 66, dm101c.green, 1.4))
  parts.push(dm101Head(380, 62, 0, -1, dm101c.green))
  for (const k of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) {
    parts.push(dm101Line(px(k), 245, px(k), 255, dm101c.faint, 1.6))
    parts.push(dm101Txt(px(k), 268, `${k}`.replace('-', '−'), 10, dm101c.mid, 'middle'))
  }
  for (const f of [-3, -2, 2, 3]) {
    parts.push(dm101Txt(372, py(f) + 4, `${f}`.replace('-', '−'), 10, dm101c.mid, 'end', '700'))
  }
  // the floor staircase: on [k, k+1) the height is k
  for (let k = -4; k <= 3; k++) {
    parts.push(dm101Line(px(k) + 2, py(k), px(k + 1) - 2, py(k), dm101c.teal, 3))
    parts.push(dm101Line(px(k + 1), py(k), px(k + 1), py(k + 1), dm101c.teal, 1.4, '3 3'))
    parts.push(dm101Dot(px(k), py(k), dm101c.ink, 3.4))
    parts.push(dm101Dot(px(k + 1), py(k), dm101c.white, 3.2))
    parts.push(dm101Circ(px(k + 1), py(k), 3.2, dm101c.teal, 1.8))
  }
  // witness column at x = 2.7
  parts.push(dm101Arrow(px(2.7), 250, px(2.7), py(3), dm101c.amber, 1.8, '5 4'))
  parts.push(dm101Dot(px(2.7), py(2), dm101c.orange, 5.5))
  parts.push(dm101Halo(px(2.7) - 12, py(2) + 4, '⌊2.7⌋ = 2', 11.5, dm101c.orange, 'end', '700'))
  parts.push(dm101Halo(px(2.7) + 12, py(3) + 4, '⌈2.7⌉ = 3', 11.5, dm101c.amber, 'start', '700'))
  // witness column at x = −2.7
  parts.push(dm101Arrow(px(-2.7), 250, px(-2.7), py(-3), dm101c.amber, 1.8, '5 4'))
  parts.push(dm101Dot(px(-2.7), py(-3), dm101c.orange, 5.5))
  parts.push(dm101Halo(px(-2.7), py(-3) + 26, '⌊−2.7⌋ = −3', 11.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Arrow(px(-2.7), py(-3), px(-2.7), py(-2), dm101c.teal, 1.8, '5 4'))
  parts.push(dm101Halo(px(-2.7) + 12, py(-2) + 4, '⌈−2.7⌉ = −2', 11.5, dm101c.tealInk, 'start', '700'))
  // the trap annotation
  parts.push(dm101Txt(px(-2.7) - 14, py(-2) + 20, 'never toward zero', 10.5, dm101c.red, 'end', '700'))
  // footnotes
  parts.push(dm101Txt(380, 400, 'the staircase is the floor: on each interval [k, k+1) it sits at height k — solid dot at the left end (included), open circle at the right (excluded)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 416, 'the quartet: ⌊2.7⌋ = 2 and ⌈2.7⌉ = 3 — but ⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2: on the negative side DOWN means AWAY from zero (the trap)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 432, 'the faint diagonal is the reference: the floor never rises above it and the ceiling never sinks below — ⌊x⌋ ≤ x ≤ ⌈x⌉ always', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 442, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the powers-of-two census: the 11-bar doubling      */
/* chart 1 → 1024, drawn TRUE TO SCALE (the n = 10 bar 290 px, every   */
/* bar its exact share), the amber doubling curve through the tops     */
/* ------------------------------------------------------------------ */
const dm101F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE POWERS-OF-TWO CENSUS — TRUE TO SCALE, n = 0..10', 13, dm101c.ink, 'middle', '700'))
  const POW: number[] = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
  const base = 366, maxH = 290
  const bx = (n: number): number => 62 + n * 61.8 + 11.9
  const tops: Array<[number, number]> = []
  for (let n = 0; n <= 10; n++) {
    const h = (POW[n] / 1024) * maxH
    const x = bx(n)
    const bar = n === 10 ? dm101c.orange : n === 8 ? dm101c.amber : dm101c.teal
    parts.push(dm101Rect(x, base - h, 38, Math.max(h, 1.2), bar, 0.85, dm101c.tealInk, 1))
    parts.push(dm101Txt(x + 19, base - h - 7, `${POW[n]}`, 11, dm101c.ink, 'middle', '700'))
    parts.push(dm101Line(x + 19, base, x + 19, base + 5, dm101c.faint, 1.4))
    parts.push(dm101Txt(x + 19, base + 20, `${n}`, 10.5, dm101c.mid, 'middle'))
    tops.push([x + 19, base - h])
  }
  parts.push(dm101Txt(380, base + 40, 'n — the number of bits', 10.5, dm101c.ink, 'middle', '600'))
  let dPath = `M ${tops[0][0].toFixed(1)} ${tops[0][1].toFixed(1)}`
  for (let n = 1; n <= 10; n++) dPath += ` L ${tops[n][0].toFixed(1)} ${tops[n][1].toFixed(1)}`
  parts.push(`<path d="${dPath}" fill="none" stroke="${dm101c.amber}" stroke-width="1.8" stroke-dasharray="6 4"/>`)
  parts.push(dm101Txt((bx(8) + 38 + bx(9)) / 2, 252, '×2', 11, dm101c.red, 'middle', '700'))
  parts.push(dm101Txt((bx(9) + 38 + bx(10)) / 2, 150, '×2', 11, dm101c.red, 'middle', '700'))
  parts.push(dm101Halo(bx(8) + 19, base - 98, 'the byte — 2⁸', 10.5, dm101c.amber, 'middle', '700'))
  parts.push(dm101Halo(bx(10) + 38, 53, '10 bits = 1024 patterns', 11, dm101c.orange, 'end', '700'))
  // footnotes
  parts.push(dm101Txt(380, 430, 'true to scale: each bar is drawn at its exact share of the tallest bar’s height — the first four bars nearly vanish, which is the honest shape of doubling', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 446, 'the census n = 0..10: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — each value double its left neighbour, every one engine-pinned', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 458, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the bit-string census as a branching tree: the     */
/* eight = 2³ three-bit strings 000..111 as leaves, each edge labelled  */
/* 0 (teal) or 1 (orange), the string 101 highlighted                  */
/* ------------------------------------------------------------------ */
const dm101F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE BIT-STRING CENSUS — 8 = 2³ STRINGS OF THREE BITS, AS A TREE', 13, dm101c.ink, 'middle', '700'))
  const RX = 85, L1 = 215, L2 = 355, LF = 495
  const leafY = (i: number): number => 55 + i * 45
  const l2Y = (i: number): number => (leafY(2 * i) + leafY(2 * i + 1)) / 2
  const l1Y = (i: number): number => (l2Y(2 * i) + l2Y(2 * i + 1)) / 2
  const rootY = (l1Y(0) + l1Y(1)) / 2
  parts.push(dm101Txt(RX, 44, 'start — the empty string', 10, dm101c.mid, 'middle', '600'))
  parts.push(dm101Txt(L1, 44, '1 bit: 2 strings', 10, dm101c.mid, 'middle', '600'))
  parts.push(dm101Txt(L2, 44, '2 bits: 4 strings', 10, dm101c.mid, 'middle', '600'))
  parts.push(dm101Txt(LF, 44, '3 bits: 8 = 2³ strings', 10, dm101c.mid, 'middle', '600'))
  const edge = (x1: number, y1: number, x2: number, y2: number, bit: string): void => {
    parts.push(dm101Line(x1, y1, x2, y2, bit === '0' ? dm101c.teal : dm101c.orange, 2.2))
    parts.push(dm101Halo((x1 + x2) / 2, (y1 + y2) / 2 + 4, bit, 9.5, bit === '0' ? dm101c.tealInk : dm101c.orange, 'middle', '700'))
  }
  for (let a = 0; a < 2; a++) {
    edge(RX, rootY, L1, l1Y(a), `${a}`)
    for (let b = 0; b < 2; b++) {
      edge(L1, l1Y(a), L2, l2Y(2 * a + b), `${b}`)
      for (let c = 0; c < 2; c++) {
        edge(L2, l2Y(2 * a + b), LF, leafY(4 * a + 2 * b + c), `${c}`)
      }
    }
  }
  parts.push(dm101Dot(RX, rootY, dm101c.ink, 6))
  for (let a = 0; a < 2; a++) parts.push(dm101Dot(L1, l1Y(a), dm101c.teal, 5))
  for (let i = 0; i < 4; i++) parts.push(dm101Dot(L2, l2Y(i), dm101c.teal, 4.5))
  const strs = ['000', '001', '010', '011', '100', '101', '110', '111']
  for (let i = 0; i < 8; i++) {
    const hot = strs[i] === '101'
    parts.push(dm101Dot(LF, leafY(i), hot ? dm101c.amber : dm101c.orange, hot ? 5.5 : 4))
    parts.push(dm101Txt(LF + 16, leafY(i) + 4, strs[i], 11, hot ? dm101c.amber : dm101c.tealInk, 'start', '700'))
  }
  parts.push(dm101Txt(LF + 58, leafY(5) + 4, '— bits 1 and 3 on: a subset in disguise (1.6)', 9.5, dm101c.amber, 'start', '600'))
  // footnotes
  parts.push(dm101Txt(380, 396, 'each level appends one bit — 0 in teal, 1 in orange — and every string splits into two children, so the census doubles: 2, 4, 8', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 412, 'the eight three-bit strings 000 through 111 are the leaves: 8 = 2³ — the byte 2⁸ = 256 and ten bits 2¹⁰ = 1024 continue the same doubling', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 428, 'the tree is the proof made visible: n levels of splitting give 2ⁿ leaves — the derivation turns this picture into a theorem', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 438, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the pixel grid: the screen census 1920 × 1080 =   */
/* 2,073,600, drawn as 16 × 9 = 144 cells each standing for           */
/* 120 × 120 = 14,400 pixels, with one cell zoomed (the magnifier)    */
/* ------------------------------------------------------------------ */
const dm101F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE PIXEL GRID — THE SCREEN CENSUS, DRAWN HONESTLY', 13, dm101c.ink, 'middle', '700'))
  // the screen: 480 × 270 = 16:9, 16 columns × 9 rows of drawn cells
  parts.push(dm101Rect(56, 64, 480, 270, dm101c.paper, 1, dm101c.green, 2.4))
  for (let i = 1; i <= 15; i++) parts.push(dm101Line(56 + 30 * i, 64, 56 + 30 * i, 334, dm101c.faint, 1.2))
  for (let j = 1; j <= 8; j++) parts.push(dm101Line(56, 64 + 30 * j, 536, 64 + 30 * j, dm101c.faint, 1.2))
  parts.push(dm101Txt(296, 352, '1920 columns', 11, dm101c.mid, 'middle', '700'))
  parts.push(dm101Line(48, 64, 48, 334, dm101c.mid, 2))
  parts.push(dm101Line(44, 64, 52, 64, dm101c.mid, 2))
  parts.push(dm101Line(44, 334, 52, 334, dm101c.mid, 2))
  parts.push(dm101Txt(44, 194, '1080', 11, dm101c.mid, 'end', '700'))
  parts.push(dm101Txt(44, 210, 'rows', 11, dm101c.mid, 'end', '700'))
  // the highlighted drawn cell (column 8, row 4) and the zoom connectors
  parts.push(dm101Rect(296, 184, 30, 30, dm101c.sep, 0.9, dm101c.amber, 2))
  parts.push(dm101Line(296, 184, 575, 108, dm101c.amber, 1.6, '5 4'))
  parts.push(dm101Line(326, 214, 719, 252, dm101c.amber, 1.6, '5 4'))
  // the magnifier: one drawn cell zoomed to a 6 × 6 pixel block
  const cols = [dm101c.teal, dm101c.amber, dm101c.sep, dm101c.panel2]
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      parts.push(dm101Rect(575 + 24 * i, 108 + 24 * j, 24, 24, cols[(i + 2 * j) % 4], 0.55, dm101c.tealInk, 0.6))
    }
  }
  parts.push(dm101Rect(575, 108, 144, 144, dm101c.white, 0, dm101c.green, 1.8))
  parts.push(dm101Txt(647, 96, 'one drawn cell, zoomed:', 10.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(647, 276, '120 × 120 = 14,400 pixels', 10.5, dm101c.tealInk, 'middle', '700'))
  // the census callout
  parts.push(dm101Halo(296, 378, '1920 × 1080 = 2,073,600 pixels — the screen is FINITE', 12.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 404, 'the honest arithmetic of the drawing: 16 × 9 = 144 drawn cells, each standing for 120 × 120 = 14,400 real pixels — 144 × 14,400 = 2,073,600 exactly', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 424, 'every image on this screen is a census of finite cells — countable, storable, copyable: a photograph is 2,073,600 counts', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 440, 'the screen is the discrete viewpoint made glass: the smoothest curve you display arrives as a finite list of colored squares', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the book map: the four continents as stations on  */
/* the chapter spine, with the three rails (structures, algorithms,    */
/* proofs) running underneath                                          */
/* ------------------------------------------------------------------ */
const dm101F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'THE BOOK MAP — FOUR CONTINENTS ON ONE SPINE, THREE RAILS UNDERNEATH', 13, dm101c.ink, 'middle', '700'))
  const ST: Array<{ x: number; tag: string; ring: string; l1: string; l2: string; above: boolean }> = [
    { x: 105, tag: '1', ring: dm101c.orange, l1: 'THE DISCRETE VIEWPOINT', l2: 'chapter 1 — you are here', above: true },
    { x: 245, tag: '5', ring: dm101c.teal, l1: 'SETS &amp; RELATIONS', l2: 'ch. 5 — with 1.3 and 1.6', above: false },
    { x: 390, tag: '2', ring: dm101c.amber, l1: 'COUNTING &amp; RECURSION', l2: 'chapters 2–4 — algorithms', above: true },
    { x: 535, tag: '6', ring: dm101c.green, l1: 'GRAPHS &amp; TREES', l2: 'chapters 6–7 — connections', above: false },
    { x: 665, tag: '8', ring: dm101c.tealInk, l1: 'BOOLEAN ALGEBRA', l2: '&amp; MACHINES — ch. 8–9', above: true },
  ]
  parts.push(dm101Line(56, 170, 704, 170, dm101c.green, 4))
  parts.push(dm101Head(710, 170, 1, 0, dm101c.green))
  for (const s of ST) {
    parts.push(dm101Badge(s.x, 170, s.tag, s.ring))
    if (s.above) {
      parts.push(dm101Txt(s.x, 128, s.l1, 11, dm101c.ink, 'middle', '700'))
      parts.push(dm101Txt(s.x, 144, s.l2, 10, dm101c.mid, 'middle', '600'))
    } else {
      parts.push(dm101Txt(s.x, 198, s.l1, 11, dm101c.ink, 'middle', '700'))
      parts.push(dm101Txt(s.x, 214, s.l2, 10, dm101c.mid, 'middle', '600'))
    }
  }
  parts.push(dm101Arrow(105, 104, 105, 120, dm101c.red, 1.8))
  parts.push(dm101Txt(105, 96, 'YOU ARE HERE', 10.5, dm101c.red, 'middle', '700'))
  // the three rails
  const rails: Array<{ y: number; color: string; text: string }> = [
    { y: 282, color: dm101c.teal, text: 'THE STRUCTURES RAIL — WHAT is counted: sets, strings, graphs, orders' },
    { y: 312, color: dm101c.amber, text: 'THE ALGORITHMS RAIL — HOW it runs: growth, recursion, complexity' },
    { y: 342, color: dm101c.red, text: 'THE PROOFS RAIL — WHY it holds: logic, induction, contradiction' },
  ]
  for (const r of rails) {
    parts.push(dm101Line(56, r.y, 704, r.y, r.color, 3))
    parts.push(dm101Txt(60, r.y - 8, r.text, 10.5, r.color, 'start', '700'))
  }
  // footnotes
  parts.push(dm101Txt(380, 376, 'four continents: sets and relations; counting and recursion; graphs and trees; Boolean algebra and machines — the table carries their cargoes', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 392, 'the three rails run under every continent: structures (what is counted), algorithms (how it runs), proofs (why it holds)', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 408, 'this lesson is the departure station — the closing walk names the whole map and hands you the ticket', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the density midpoint computation drawn: the    */
/* average machine at 1/2 and 2/3 (7/12 = 0.5833333), then iterated   */
/* once more (13/24 = 0.5416667) on a line scaled to the interval     */
/* ------------------------------------------------------------------ */
const dm101S1 = (): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'S1 — THE DENSITY MIDPOINT COMPUTATION, DRAWN AND ITERATED', 13, dm101c.ink, 'middle', '700'))
  parts.push(dm101Rect(60, 38, 640, 124, dm101c.panel, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(380, 62, 'STEP 1 — common denominator: 1/2 = 3/6 and 2/3 = 4/6', 11.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 86, 'STEP 2 — add: 3/6 + 4/6 = 7/6', 11.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 110, 'STEP 3 — halve: (7/6) ÷ 2 = 7/12', 11.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 134, 'CHECK — 6/12 &lt; 7/12 &lt; 8/12, and 7/12 = 0.5833333', 11.5, dm101c.tealInk, 'middle', '700'))
  // the line, scaled to [0.45, 0.72]
  const wx = (v: number): number => 70 + (v - 0.45) * 2444
  parts.push(dm101Line(60, 234, 700, 234, dm101c.green, 2.6))
  parts.push(dm101Head(704, 234, 1, 0, dm101c.green))
  for (const v of [0.5, 0.55, 0.6, 0.65, 0.7]) {
    parts.push(dm101Line(wx(v), 234, wx(v), 240, dm101c.faint, 1.6))
    parts.push(dm101Txt(wx(v), 254, v.toFixed(2), 10, dm101c.mid, 'middle'))
  }
  parts.push(dm101Dot(wx(0.5), 234, dm101c.orange, 5.5))
  parts.push(dm101Txt(wx(0.5), 216, '1/2', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Dot(wx(2 / 3), 234, dm101c.orange, 5.5))
  parts.push(dm101Txt(wx(2 / 3), 216, '2/3', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Dot(wx(7 / 12), 234, dm101c.white, 10))
  parts.push(dm101Dot(wx(7 / 12), 234, dm101c.amber, 6))
  parts.push(dm101Halo(wx(7 / 12), 200, '7/12 = 0.5833333', 11.5, dm101c.amber, 'middle', '700'))
  parts.push(dm101Dot(wx(13 / 24), 234, dm101c.white, 8))
  parts.push(dm101Circ(wx(13 / 24), 234, 8, dm101c.teal, 2))
  parts.push(dm101Halo(wx(13 / 24), 276, '13/24 = 0.5416667', 10.5, dm101c.tealInk, 'middle', '700'))
  // brackets: the first average, then the second
  parts.push(dm101Line(wx(0.5), 186, wx(0.5), 178, dm101c.amber, 1.6))
  parts.push(dm101Line(wx(2 / 3), 186, wx(2 / 3), 178, dm101c.amber, 1.6))
  parts.push(dm101Line(wx(0.5), 178, wx(2 / 3), 178, dm101c.amber, 1.6))
  parts.push(dm101Txt((wx(0.5) + wx(2 / 3)) / 2, 168, 'the first average: 7/12', 10, dm101c.ink, 'middle', '600'))
  parts.push(dm101Line(wx(0.5), 296, wx(0.5), 304, dm101c.teal, 1.6))
  parts.push(dm101Line(wx(7 / 12), 296, wx(7 / 12), 304, dm101c.teal, 1.6))
  parts.push(dm101Line(wx(0.5), 304, wx(7 / 12), 304, dm101c.teal, 1.6))
  parts.push(dm101Txt((wx(0.5) + wx(7 / 12)) / 2, 320, 'the second average: 13/24 — closer to 1/2', 10, dm101c.ink, 'middle', '600'))
  // footnotes
  parts.push(dm101Txt(380, 346, 'the supply never runs out: average the left endpoint with the new witness and a further rational appears — 13/24, then 27/48, then …', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 362, 'density is not a search: the average machine produces a strict between-witness at every scale, with zero cleverness', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 374, 'The density midpoint computation drawn: the average of 1/2 and 2/3 computed step by step and marked as 7/12, then iterated to 13/24', 'An amber computation panel with four lines: common denominator, add, halve, check — producing 7/12 = 0.5833333 with the check 6/12 &lt; 7/12 &lt; 8/12. Below, a green number line with orange dots at 1/2 and 2/3, a white-ringed amber dot at 7/12 and a hollow teal dot at 13/24, with brackets marking the first and second averages. Footnotes state that the supply of between-witnesses never runs out and that the average machine needs no cleverness.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the quartet resolved on the negative side:     */
/* the clause test at x = −2.7, the trap candidate −2 refused, the     */
/* positive contrast at 2.7                                            */
/* ------------------------------------------------------------------ */
const dm101S2 = (): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'S2 — THE QUARTET RESOLVED ON THE NEGATIVE SIDE', 13, dm101c.ink, 'middle', '700'))
  // the clause panel
  parts.push(dm101Rect(60, 34, 640, 88, dm101c.panel2, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(380, 56, 'the clause test at x = −2.7, candidate by candidate:', 11, dm101c.ink, 'middle', '700'))
  parts.push(dm101Txt(380, 78, 'm = −3: −3 ≤ −2.7 &lt; −2 — PASSES on both inequalities, so ⌊−2.7⌋ = −3', 11, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt(380, 100, 'm = −2: −2 ≤ −2.7 is FALSE (−2 lies to the RIGHT of −2.7) — the trap dies', 11, dm101c.red, 'middle', '700'))
  // the number line
  const px = (v: number): number => 380 + v * 90
  parts.push(dm101Line(50, 200, 700, 200, dm101c.green, 2.6))
  parts.push(dm101Head(704, 200, 1, 0, dm101c.green))
  for (const k of [-4, -3, -2, -1, 0, 1, 2, 3]) {
    parts.push(dm101Line(px(k), 200, px(k), 206, dm101c.faint, 1.6))
    parts.push(dm101Txt(px(k), 222, `${k}`.replace('-', '−'), 10, dm101c.mid, 'middle'))
    parts.push(dm101Dot(px(k), 200, dm101c.teal, 4))
  }
  // the negative witness
  parts.push(dm101Dot(px(-2.7), 200, dm101c.orange, 6))
  parts.push(dm101Halo(px(-2.7), 182, 'x = −2.7', 11.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Line(px(-2.7), 194, px(-2.7), 142, dm101c.amber, 1.8, '5 4'))
  parts.push(dm101Line(px(-3), 142, px(-2), 142, dm101c.amber, 2))
  parts.push(dm101Txt(px(-2.5), 130, 'the stair below: −3 ≤ −2.7 &lt; −2', 10, dm101c.ink, 'middle', '700'))
  parts.push(dm101Line(px(-2), 194, px(-2), 160, dm101c.red, 1.6, '4 3'))
  parts.push(dm101Txt(px(-2), 252, 'NOT the floor', 10, dm101c.red, 'middle', '700'))
  parts.push(dm101Line(px(-2), 240, px(-2), 244, dm101c.red, 1.4))
  // the positive contrast
  parts.push(dm101Dot(px(2.7), 200, dm101c.orange, 6))
  parts.push(dm101Halo(px(2.7), 182, 'x = 2.7', 11.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Line(px(2.7), 194, px(2.7), 142, dm101c.teal, 1.8, '5 4'))
  parts.push(dm101Line(px(2), 142, px(3), 142, dm101c.teal, 2))
  parts.push(dm101Txt(px(2.5), 130, 'the stair below: 2 ≤ 2.7 &lt; 3', 10, dm101c.ink, 'middle', '700'))
  // the verdicts
  parts.push(dm101Txt(px(-2.7), 276, '⌊−2.7⌋ = −3 (DOWN three, away from zero)', 11, dm101c.amber, 'middle', '700'))
  parts.push(dm101Txt(px(-2.7), 294, '⌈−2.7⌉ = −2 (the stair above)', 11, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt(px(2.7), 276, '⌊2.7⌋ = 2', 11, dm101c.amber, 'middle', '700'))
  parts.push(dm101Txt(px(2.7), 294, '⌈2.7⌉ = 3', 11, dm101c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm101Txt(380, 322, 'the sandwich holds on both sides: ⌊x⌋ ≤ x ≤ ⌈x⌉ — here −3 ≤ −2.7 ≤ −2 and 2 ≤ 2.7 ≤ 3; DOWN is away from zero once x &lt; 0', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(380, 338, 'the quartet completes: ⌊2.7⌋ = 2, ⌈2.7⌉ = 3 on the positive side — the same clauses, no trap', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 352, 'The floor and ceiling quartet resolved on the negative side: the clause test at −2.7 passes m = −3, refuses m = −2, and the positive contrast at 2.7', 'A number line from −4 to 3 with an orange witness dot at −2.7 and another at 2.7. A clause panel above states that m = −3 passes −3 ≤ −2.7 &lt; −2 and m = −2 fails because −2 ≤ −2.7 is false. Amber interval bars mark the stair below each witness, a red dashed mark at −2 stamps NOT the floor, and verdict labels give ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2, ⌊2.7⌋ = 2 and ⌈2.7⌉ = 3. Footnotes state the sandwich ⌊x⌋ ≤ x ≤ ⌈x⌉ and that down means away from zero on the negative side.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the 2ⁿ doubling verified: the 8 strings of     */
/* 3 bits spawning 2 children each into the 16 of 4 bits, with the     */
/* ladder 8 → 1024 drawn as a ×2 chain                                 */
/* ------------------------------------------------------------------ */
const dm101S3 = (): string => {
  const parts: string[] = []
  parts.push(dm101Txt(380, 18, 'S3 — THE DOUBLING CENSUS VERIFIED: 8 STRINGS SPAWN 16', 13, dm101c.ink, 'middle', '700'))
  // left panel: the 8 parents
  parts.push(dm101Rect(56, 40, 300, 240, dm101c.panel, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(206, 60, 'the 8 strings of 3 bits (2³)', 11, dm101c.tealInk, 'middle', '700'))
  const strs = ['000', '001', '010', '011', '100', '101', '110', '111']
  for (let i = 0; i < 8; i++) {
    parts.push(dm101Rect(160, 68 + i * 26, 46, 22, dm101c.teal, 0.18, dm101c.teal, 1))
    parts.push(dm101Txt(183, 84 + i * 26, strs[i], 10.5, dm101c.tealInk, 'middle', '700'))
  }
  // right panel: the 16 children
  parts.push(dm101Rect(416, 40, 288, 240, dm101c.panel2, 0.5, dm101c.sep, 1.4))
  parts.push(dm101Txt(560, 60, 'the 16 strings of 4 bits (2⁴)', 11, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Rect(470, 70, 56, 22, dm101c.amber, 0.25, dm101c.amber, 1))
  parts.push(dm101Txt(498, 86, '0000', 10.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Rect(470, 122, 56, 22, dm101c.amber, 0.25, dm101c.amber, 1))
  parts.push(dm101Txt(498, 138, '0001', 10.5, dm101c.ink, 'middle', '700'))
  parts.push(dm101Arrow(208, 79, 466, 81, dm101c.orange, 1.8))
  parts.push(dm101Txt(340, 66, 'append 0', 9.5, dm101c.orange, 'middle', '700'))
  parts.push(dm101Arrow(208, 79, 466, 133, dm101c.teal, 1.8))
  parts.push(dm101Txt(340, 148, 'append 1', 9.5, dm101c.tealInk, 'middle', '700'))
  parts.push(dm101Txt(560, 196, 'the other 14 children: two per', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(560, 214, 'remaining parent — 7 × 2 + 2 = 16', 10.5, dm101c.ink, 'middle'))
  parts.push(dm101Txt(560, 240, 'every parent is the child minus its', 10, dm101c.tealInk, 'middle'))
  parts.push(dm101Txt(560, 256, 'last bit — no double counting', 10, dm101c.tealInk, 'middle'))
  // the ladder strip: 8 → 1024, seven doublings
  parts.push(dm101Txt(380, 312, 'from 2³ = 8 to 2¹⁰ = 1024 — seven doublings, every value double its left neighbour', 10.5, dm101c.ink, 'middle', '700'))
  for (let k = 0; k <= 7; k++) {
    const v = 8 * Math.pow(2, k)
    const x = 78 + k * 86.5
    parts.push(dm101Rect(x - 26, 330, 52, 24, dm101c.teal, 0.2, dm101c.tealInk, 1.2))
    parts.push(dm101Txt(x, 347, `${v}`, 11, dm101c.ink, 'middle', '700'))
    if (k < 7) parts.push(dm101Txt(x + 43.25, 324, '×2', 9.5, dm101c.red, 'middle', '700'))
  }
  // footnote
  parts.push(dm101Txt(380, 378, 'each added bit doubles the census: 8, 16, 32, 64, 128, 256, 512, 1024 — the byte 2⁸ = 256, ten bits 2¹⁰ = 1024, all engine-pinned', 10.5, dm101c.tealInk, 'middle'))
  return dm101Svg(760, 392, 'The doubling census verified: the eight three-bit strings spawn two children each into the sixteen four-bit strings, with the ladder from 8 to 1024 drawn below', 'Two panels. The left lists the eight three-bit strings 000 through 111 as chips; orange and teal arrows from the first parent lead to chips 0000 and 0001 in the right panel, with a note that the other fourteen children follow two per parent, giving 7 × 2 + 2 = 16. Below, a ladder strip shows chips 8, 16, 32, 64, 128, 256, 512 and 1024 joined by red times-two marks. A footnote states that each added bit doubles the census, with the byte at 256 and ten bits at 1024.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.1 — the book opener, chapter umbrella */
/* ------------------------------------------------------------------ */
export const lessonDm101: Lesson = {
  id: 'dm-continuous-versus-discrete',
  number: '1.1',
  title: 'Continuous versus Discrete',
  concepts: [
    'the discrete viewpoint',
    'counting versus measuring',
    'density of the rationals',
    'floor and ceiling functions',
    'bits and the powers-of-two census',
    'the discrete structures map',
  ],
  objectives: [
    'Distinguish measuring from counting as mathematical acts: witness the temperature 24.7 °C against the class census of 31, meet the word BETWEEN as the referee, and state precisely why no 30.5 students can exist',
    'Survey the nested worlds ℕ ⊂ ℤ ⊂ ℚ: verify the density witness 7/12 = 0.5833333 strictly between 1/2 and 2/3, prove the integer gap empty between 3 and 4, and list ℤ countably as 0, 1, −1, 2, −2, ⋯',
    'Operate the bridge functions floor and ceiling from their formal definitions, run the pinned quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2, and refuse the classic trap of rounding toward zero',
    'Compute the information census: n bits carry 2ⁿ patterns through the doubling ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, a byte carries 256 = 2⁸, and a screen carries 2,073,600 pixels',
    'Tell the book’s whole map in one breath — structures, algorithms, proofs — price the handshake teaser C(10,2) = 45 and the Gauss sum 1 + 2 + ⋯ + 100 = 5050, and place sampling at 44,100 against π = 3.1415927',
    'Classify quantities as continuous or discrete, cross-reference the continuous shelf Foundation Mathematics through Calculus by book name, and read the exam register this book trains: GATE CS plus the university course',
  ],
  prerequisites: ['fm-numbers-digits-place-value', 'ans-architecture-of-counting-successors-order'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the book opens here                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Every mathematics book you have met so far has measured. Foundation Mathematics set the digits in their places and read them off; Arithmetic and Number Systems built the counting numbers up from the successor walk; Advanced Algebra summed its series, and Coordinate Geometry pinned its points to a plane — and above them all, the shelf from Foundation Mathematics through Calculus owns the continuum: the number line with no gaps, the smooth curve, the limit that squeezes ever closer. This book walks the other way. Discrete mathematics is the mathematics of what can be listed — finite sets, integers, strings of bits, graphs of vertices joined by edges — structures whose elements can be counted one after another, with a place to stop. The word DISCRETE names exactly that: separated, distinct, stepped. The continuous world asks HOW MUCH; the discrete world asks HOW MANY. That single swap of question changes every method, every proof, and every examination question from the first page of this book to the last, and it deserves a first lesson of its own.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the contrast itself: 24.7 °C on one side, a class census of 31 on the other — two number questions that differ only under the word BETWEEN. Second, the number-line census: ℕ ⊂ ℤ ⊂ ℚ, the density witness 7/12 = 0.5833333 between 1/2 and 2/3, the empty integer gap, and the countable listing of the integers. Third, the bridges: floor and ceiling — the quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — and sampling at 44,100 samples a second. Fourth, the information census: n bits carry 2ⁿ patterns, a byte 256, ten bits 1024, a screen 2,073,600 pixels. Fifth, the map: the book’s four continents, with the handshake teaser C(10,2) = 45 and the Gauss sum 5050. Sixth, the exam shape and the chapter arc. Every number in this lesson was computed and checked by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. measuring versus counting                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Measuring versus Counting' },
    {
      kind: 'para',
      text: 'Stand in a classroom at ten in the morning and ask two questions. The thermometer on the wall reads 24.7 °C: how warm is it? The register on the desk counts 31 students: how many are present? Both questions are answered by numbers, both answers are exact, and both use arithmetic you have carried since Foundation Mathematics — and yet the two answers live in different mathematical worlds, and the test that separates them is a single word. Ask BETWEEN. Between 24.7 °C and any other reading the thermometer could possibly have given — 25.1 °C, say — there is always a further reading: 24.9 °C lies between the two, 24.8 °C lies between 24.7 °C and 24.9 °C, and the supply never runs out, because the quantity itself has no steps. But between a class of 31 and a class of 32 there is nothing at all. There is no such thing as 30.5 students — not because a school forbids it, but because students come in units: the register steps from 30 to 31 with the whole gap empty.',
    },
    {
      kind: 'para',
      text: 'Both are number questions; only one survives BETWEEN. That is the entire distinction, and it deserves its formal statement now, because everything in this book — every set, every string, every graph, every algorithm — lives on the side of it that counting lives on. The statement comes in two clauses, one per world, and the word said to be does the defining in each: this book defines its terms the way a statute does, and the statute is worth reading slowly twice.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Continuous and discrete quantities',
      text: 'A quantity is said to be continuous if between any two of its possible values a further possible value always exists; a quantity is said to be discrete if its possible values are separated — listable, one after another, with gaps between consecutive values. Thus temperature is continuous (between 24.7 °C and 24.71 °C lies 24.705 °C, and so on without end), while a class census is discrete (its values step 30, 31, 32, and between 30 and 31 there is no register entry at all). The referee between the two worlds is the word BETWEEN: on a continuous quantity it always succeeds; on a discrete quantity it fails between consecutive values.',
    },
    {
      kind: 'figure',
      caption: 'The two worlds side by side, both computed and drawn from the pinned witnesses. Left, the continuous world: a smooth temperature curve through a morning (drawn by code from its sample points), carrying the pinned reading 24.7 °C at 10 a.m., our own second reading 25.1 °C, and the hollow between-witness 24.9 °C — between any two readings a third exists, and the supply never runs out. Right, the discrete world: the class census of 31 drawn as a bar of dots, one dot per student, stepping 1, 2, 3, …, 31 — with the red 30.5 line cutting between the thirtieth and thirty-first dots and naming nothing. The word BETWEEN succeeds on the left and fails on the right; that failure is where this book lives.',
      svg: dm101F1(
        'The two worlds: a smooth thermometer curve with the reading 24.7 °C on the left, and a bar census of 31 dots with the 30.5 line naming nothing on the right',
        'Two panels. The left panel shows a smooth teal temperature curve rising through a morning from about 18.4 to 27.2 degrees, with orange dots at the pinned reading 24.7 degrees at 10 a.m. and a second reading 25.1 degrees, and a hollow amber ring marking 24.9 degrees between them; notes say that between any two readings a third exists. The right panel shows a vertical bar of 31 teal dots, one per student, the topmost dot orange and labelled 31; a dashed red line labelled 30.5 students cuts between the thirtieth and thirty-first dots, with red stamps saying no 30.5 students — the census steps from 30 to 31 with nothing between. Footnotes state that both are number questions and the referee is the word BETWEEN.',
      ),
    },
    {
      kind: 'para',
      text: 'One honest wrinkle, met now so it never troubles you again. The thermometer reports 24.7 °C — one decimal — and no instrument reports infinitely many decimals: every MEASUREMENT is a finite report about a continuous quantity, rounded to what the instrument resolves. That finiteness is ours, not the quantity’s — the temperatures between 24.7 °C and 24.8 °C do not run out; our patience does. A census is different in kind: a class of 31 is not a rounded report of a crowd of 31.4 — the count is COMPLETE, and that completeness is the first payoff of the discrete viewpoint, the quiet reason a computer can own it exactly. The whole art of digital machinery is the conversion of the first kind of quantity into the second: sampling and rounding, the bridges this lesson builds in its third section.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 30.5 trap — decimals on a count name nothing',
      text: 'The classic misread, priced once: meeting a decimal on a count and believing in it. Two sections of 31 and 30 students have an average of 30.5 — the average is honest arithmetic, but it names no student and no possible class: 30.5 students cannot exist, because the register has no entry between 30 and 31. The same holds for the familiar 2.4 children per family: a real census number about counts, attached to no real family. Averages of counts are numbers ABOUT counts, never counts themselves. When an examination option offers you 30.5 — or 31.7 — as a class size, it has smuggled a continuous habit into a discrete world: run the BETWEEN test on it and the option dies twice, once for naming nothing between 30 and 31, and once for forgetting that the register is the whole universe of values.',
    },
    {
      kind: 'para',
      text: 'Now census the number line itself, because the two classroom worlds live inside a larger one. The counting numbers 0, 1, 2, 3, … — this book follows the discrete convention that counts 0 in — are already discrete: between 3 and 4 nothing counting lives, the staircase Arithmetic and Number Systems built from the successor walk. The integers ℤ add the negatives and stay stepped. The rationals ℚ — every fraction — look continuous at first glance, and in one precise sense they nearly are: between any two of them, always, a third. That near-continuity is called DENSITY, and it is where the census turns genuinely surprising: the rationals manage to be dense and COUNTABLE at the same time — the paradox this chapter will ask you to hold, set up honestly in the next section.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the number-line census                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Number-Line Census' },
    {
      kind: 'para',
      text: 'Set the worlds inside one another. The counting numbers ℕ = {0, 1, 2, 3, …} sit innermost: the successor staircase, one value per step, nothing between consecutive values. The integers ℤ = {…, −2, −1, 0, 1, 2, …} wrap around ℕ and add the negatives: still stepped, still gapped. The rationals ℚ wrap around ℤ — every fraction p/q of integers (q never zero) belongs, so 1/2, −3/2, 7/12 and 2/3 all live in this ring. The reals ℝ wrap around everything and complete the line; inside ℝ but outside ℚ live the irrational numbers, π = 3.1415927 to seven decimals among them. Figure F2 draws the nesting. Two census questions organize the picture: WHAT LIES BETWEEN the values of a system, and CAN THE SYSTEM BE LISTED — arranged in a sequence indexed by counting numbers, no element missed? The answers are not what a first glance expects: the integers fail the first test and pass the second; the rationals PASS the first and — though the full demonstration belongs to Set Theory — pass the second too. Density and countability are independent gifts, and the rationals hold both at once.',
    },
    {
      kind: 'figure',
      caption: 'The number-line census: the nested worlds ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, drawn as a census diagram with a witness in every ring. Inside ℕ the witnesses 0, 1, 2, 3 (orange); in the ℤ ring but outside ℕ the negatives −1, −2, −3 (teal); in the ℚ ring but outside ℤ the fractions 1/2, 7/12, 2/3, −3/2 (amber) — the density witness 7/12 flagged by name; and outside ℚ but inside ℝ, in red, π = 3.1415927: the rationals are dense yet still do not own the line. The footnotes carry the census facts this lesson pins: ℤ listable by the alternating walk 0, 1, −1, 2, −2, ⋯; ℚ dense by the average; the book’s universe the inner worlds, where everything is finite or countable.',
      svg: dm101F2(
        'The nested number worlds ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ with witness values in every ring and π outside the rationals',
        'Four nested rectangles. The outermost, labelled ℝ the real continuum, holds a red note π = 3.1415927 not rational. The amber-tinted ring labelled ℚ the rationals holds amber fraction dots 1/2, 7/12, 2/3 and −3/2. Inside it a sepia ring labelled ℤ the integers holds teal dots −1, −2, −3. Innermost, a pale teal rectangle labelled ℕ the counting numbers holds orange dots 0, 1, 2 and 3. Notes below record that ℤ is listable as 0, 1, −1, 2, −2 and so on, that between 1/2 and 2/3 lies the pinned witness 7/12 = 0.5833333, and that this book works where everything is finite or countable.',
      ),
    },
    {
      kind: 'para',
      text: 'Take density first, because it is the test the rationals seem born to fail — they look sparse, mere specks scattered between the integers. The claim says otherwise: between any two distinct rationals, however close, a third rational exists. The engine pins the claim on the pair 1/2 and 2/3: between them lies 7/12. The witness is not magic — it is the average, and the average of two rationals is rational because the rationals are closed under addition and under division by 2. The derivation runs the general argument once and then the pinned pair; watch how little machinery it needs.',
    },
    {
      kind: 'derivation',
      title: 'The density witness, proved by the average',
      statement: 'Claim: between any two distinct rationals r and s with r < s there lies a further rational — witnessed at the pinned pair 1/2 and 2/3 by 7/12 = 0.5833333.',
      steps: [
        {
          label: 'Take two distinct rationals',
          formula: 'r < s, \\qquad r, s \\in \\mathbb{Q}',
          explanation: 'Name the two rationals r and s with r strictly below s. The engine’s pinned case is r = 1/2 and s = 2/3; the argument never uses those values, which is what makes it a proof rather than a check.',
        },
        {
          label: 'Form the average',
          formula: 'm = \\frac{r + s}{2}',
          explanation: 'The rationals are closed under addition (a sum of two fractions is a fraction) and under division by any nonzero integer, 2 included — so m is rational. No search, no cleverness: the average is always available.',
        },
        {
          label: 'The average lies strictly between',
          formula: 'r < \\frac{r + s}{2} < s',
          explanation: 'Because r < s, adding r to both sides gives r + r < r + s and adding s gives r + s < s + s; dividing through by 2 preserves the strict inequalities. The midpoint of two distinct points is strictly inside — geometry’s old truth, now arithmetic.',
        },
        {
          label: 'Run the pinned pair',
          formula: '\\frac{1/2 + 2/3}{2} = \\frac{3/6 + 4/6}{2} = \\frac{7/6}{2} = \\frac{7}{12}',
          explanation: 'Common denominator 6: the sum is 3/6 + 4/6 = 7/6, and halving gives 7/12 — the pinned witness, born from the two endpoints by pure fraction arithmetic.',
        },
        {
          label: 'Check the witness strict',
          formula: '\\frac{6}{12} < \\frac{7}{12} < \\frac{8}{12} \\quad (\\tfrac{1}{2} = \\tfrac{6}{12}, \\; \\tfrac{2}{3} = \\tfrac{8}{12})',
          explanation: 'Over the common denominator 12 the check is integer comparison: 6 < 7 < 8, so 1/2 < 7/12 < 2/3 strictly. As a decimal, 7/12 = 0.5833333 to seven places — the engine computed every digit before this prose existed.',
        },
      ],
      result: 'Between any two distinct rationals a third rational always exists: ℚ is dense. The pinned witness stands forever: between 1/2 and 2/3 lies 7/12 = 0.5833333 — and the same average machine, run on 1/2 and 7/12, produces 13/24 = 0.5416667, then 27/48, and so on: the supply never runs out.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Dense (a set on the line)',
      text: 'A set S of numbers is said to be dense if between any two distinct elements of S there is a further element of S. Thus ℚ is dense — the average supplies the between-element at every scale — while ℤ is not, since nothing integer lies strictly between 3 and 4. Density is a BETWEEN-NESS property: it says the set owns no adjacent pair with empty space between them. It is not a statement about size, and it is not the opposite of countable — the rationals manage to be dense and countable at once, the lesson’s central paradox.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The rationals are dense; the integers are not',
      text: 'Two verdicts, both engine-pinned. THE RATIONALS: for any two distinct rationals r < s, the average (r + s)/2 is rational and satisfies r < (r + s)/2 < s — witnessed at 1/2 and 2/3 by 7/12 = 0.5833333, strictness check 6/12 < 7/12 < 8/12. THE INTEGERS: nothing integer lies strictly between 3 and 4 — if an integer m satisfied 3 < m < 4, then m − 3 would be a positive integer smaller than 1, and no such number exists. Same line, different worlds; the referee between them is the word BETWEEN.',
    },
    {
      kind: 'figure',
      caption: 'The density picture, computed and drawn to scale. Above: the rationals pass the BETWEEN test — 1/2 = 0.5 and 2/3 = 0.6666667 marked in orange on a line scaled 1550 pixels per unit, with the pinned witness 7/12 = 0.5833333 set in a white-ringed amber dot between them, the average bracket (1/2 + 2/3) ÷ 2 = 7/12 beneath, and the integer check 6/12 < 7/12 < 8/12 that proves strictness without a single decimal. Below: the integers fail the test — 2, 3, 4, 5 marked in teal with the interval from 3 to 4 drawn as an EMPTY white box with a dashed red border: no integer lives there. Density above, the gap below; the same line, one referee.',
      svg: dm101F3(
        'The density picture: between the rationals 1/2 and 2/3 the witness 7/12 = 0.5833333 is marked on a number line, and below, the gap between the integers 3 and 4 is shown empty',
        'Two number lines stacked and separated by a gold rule. The upper line, scaled 1550 pixels per unit, carries a tinted band from 1/2 to 2/3 with orange dots at both ends and a larger amber dot ringed in white at 7/12 = 0.5833333 between them; a bracket below the line carries the average computation (1/2 + 2/3) ÷ 2 = 7/12 and the strictness check 6/12 &lt; 7/12 &lt; 8/12. The lower line carries teal dots at the integers 2, 3, 4 and 5, with the interval from 3 to 4 drawn as an empty white rectangle with a dashed red border stamped EMPTY. Footnotes state that the rationals pass the between test at every scale while the integers fail it between consecutive values.',
      ),
    },
    {
      kind: 'para',
      text: 'The lower half of the figure is the integers’ answer, and precision matters: nothing integer lies STRICTLY between 3 and 4 — with strictly doing real work, since 3 and 4 themselves lie at the ends. The gap is no accident: between any two CONSECUTIVE integers the space is empty, because the integers come in steps of one. Between non-consecutive integers there is plenty — between 3 and 7 live 4, 5 and 6 — which is why the census question is always asked of neighbours. For ℚ the answer is never nothing; for ℤ it is never anything. And before instinct crowns the rationals: the machine in front of you lives in the gapped world. Density is not a virtue; it is a property — for storing, indexing and transmitting, gaps are not the defect but the point.',
    },
    {
      kind: 'para',
      text: 'Now the second census question: can a system be LISTED? The counting numbers list themselves — the ticket roll is the set. The integers are the first genuine case, and the listing is the alternating walk: 0, 1, −1, 2, −2, 3, −3, … — start at zero and spiral outward, one new positive, then its negative. The engine’s first eleven tickets read 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5 — every integer from −5 to 5 visited exactly once, no ticket skipped, none double-counted. The walk runs forever, and that forever is the definition’s whole point: a countable set is one whose elements can be arranged in a sequence with every element somewhere on the roll. Every finite set is countable the trivial way, by listing and stopping; ℤ is countable the surprising way, by listing forever but completely. The full theory — which listings exist, and the famous proof that some cannot — belongs to Set Theory, and this book credits the lender by name whenever it borrows.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'ticket 1 carries 0 — the walk starts at the middle of the line',
        'ticket 2 carries 1 and ticket 3 carries −1 — the first pair spirals out',
        'ticket 4 carries 2 and ticket 5 carries −2 — the second pair',
        'ticket 6 carries 3 and ticket 7 carries −3 — the third pair',
        'ticket 8 carries 4 and ticket 9 carries −4 — the fourth pair',
        'ticket 10 carries 5 and ticket 11 carries −5 — the engine-pinned eleventh term',
        '…and so on forever: every integer, exactly one ticket each, none left waiting',
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Countable',
      text: 'A set is said to be countable if its elements can be listed — arranged in a sequence indexed by the counting numbers, with no element missing from the roll. Thus ℤ is countable via the alternating walk 0, 1, −1, 2, −2, ⋯ (eleven engine-pinned terms: 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5), and every finite set is countable by listing it and stopping — the class census of 31 being the smallest case in this lesson. A set that cannot be so listed is called uncountable; the reals are the canonical example, a result Set Theory owns and this book only names.',
    },
    {
      kind: 'para',
      text: 'The book’s universe can now be named in one sentence: discrete mathematics studies structures whose elements are finite or countable in number. A finite set of students; the countably many integers; the strings of bits, each of finite length; the vertices and edges of any graph you will ever draw. And the paradox deserves one more look before it hardens: density makes ℚ FEEL continuous — a between-element at every scale — yet density does not uncount ℚ, which remains listable (Set Theory demonstrates it with a full listing of its own); the outermost ring of Figure F2, the reals, is what a genuinely uncountable world looks like. This book works in the inner rings, and when a continuous quantity must come inside, it crosses by a bridge — the next section’s entire business.',
    },
    {
      kind: 'table',
      caption: 'The number-system census — four worlds, two tests, every verdict engine-pinned. Read the columns as the two census questions of this section: between-ness (what lies between neighbours?) and listability (can the whole system be arranged on a ticket roll?). The rationals are the lesson’s pivot row: they pass both, each in opposite directions — dense like the reals feel, countable like the integers are. The reals fail the second test; that failure is Set Theory’s most famous theorem, named forward and not reproduced here.',
      head: ['system', 'read as', 'between neighbours', 'listable?', 'the pinned witness'],
      rows: [
        ['ℕ', '{0, 1, 2, 3, …}', 'nothing — the successor staircase', 'yes — it is the ticket roll itself', 'between 3 and 4: empty'],
        ['ℤ', '{…, −2, −1, 0, 1, 2, …}', 'nothing — steps of 1', 'yes — 0, 1, −1, 2, −2, ⋯', 'between 3 and 4: still empty'],
        ['ℚ', '{p/q : p, q integers, q ≠ 0}', 'always another — dense', 'yes — Set Theory carries the listing', 'between 1/2 and 2/3: 7/12 = 0.5833333'],
        ['ℝ', 'the whole line', 'always another — dense', 'no — uncountable', 'π = 3.1415927 lives in no smaller ring'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. the bridges: floor, ceiling and sampling                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bridges: Floor, Ceiling and Sampling' },
    {
      kind: 'para',
      text: 'The two worlds trade. A temperature arrives continuous and a thermostat must choose among finitely many steps; a sound wave arrives continuous and an audio file must store a finite census of it; a real number arrives trailing infinitely many decimals and a register must hold finitely many bits. Every such trade needs a bridge — a function accepting a continuous input and returning a discrete output — and the two every discrete course builds first are the FLOOR and the CEILING: functions in the sense Advanced Algebra taught, machines with one input and one output, whose outputs are integers no matter what enters. Both deserve statute-grade definitions, because both carry examination traps in their fine print.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The floor function',
      text: 'The floor of a real number x, written ⌊x⌋, is said to be the integer m if m ≤ x < m + 1 — that is, if x lies on the half-open interval of the number line that begins at m and stops before m + 1. Thus ⌊x⌋ is the greatest integer less than or equal to x: the stair BELOW x on the staircase of Figure F4. The floor never rounds toward zero and never rounds to nearest; it goes DOWN the line, one clause, no exceptions — on the negative side, down means away from zero.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The ceiling function',
      text: 'The ceiling of a real number x, written ⌈x⌉, is said to be the integer n if n − 1 < x ≤ n — that is, if x lies on the half-open interval that stops at n. Thus ⌈x⌉ is the least integer greater than or equal to x: the stair ABOVE x. Where the floor goes down, the ceiling goes up; the two sandwich x between them, ⌊x⌋ ≤ x ≤ ⌈x⌉, with equality on either side exactly when x is itself an integer — an integer is its own floor and its own ceiling.',
    },
    {
      kind: 'equation',
      latex: '\\lfloor x \\rfloor = m \\;\\Longleftrightarrow\\; m \\le x < m + 1, \\qquad \\lceil x \\rceil = n \\;\\Longleftrightarrow\\; n - 1 < x \\le n \\tag{1.2}',
      note: 'The two bridge clauses. Read each as a test the candidate integer must pass on BOTH inequalities: at x = 2.7 the candidate m = 2 passes 2 ≤ 2.7 < 3, so ⌊2.7⌋ = 2; at x = −2.7 the candidate m = −3 passes −3 ≤ −2.7 < −2, so ⌊−2.7⌋ = −3. The half-open interval is the fine print that carries the trap.',
    },
    {
      kind: 'figure',
      caption: 'The staircase, computed and drawn to scale at 64 pixels per unit horizontally and 34 per floor value: the floor staircase over the integers −4 to 4, each tread drawn solid with an ink dot at its closed left end and an open circle at its excluded right end, the dashed teal risers marking the jumps, and the faint diagonal y = x as the reference the floor never rises above. The two witness columns run in amber: at 2.7 the guide drops to the tread at height 2 (⌊2.7⌋ = 2, orange) and continues to the stair above at 3 (⌈2.7⌉ = 3, amber); at −2.7 the guide drops DOWN three floors to the tread at height −3 (⌊−2.7⌋ = −3, orange) and climbs one to −2 (⌈−2.7⌉ = −2, teal) — with the red annotation never toward zero stamping the trap the quartet table prices.',
      svg: dm101F4(
        'The floor staircase with the quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2 marked by witness columns on one number line',
        'A teal staircase over a green number line from −4 to 4, each step solid with a filled dot at its left end and an open circle at its right end, with a faint dashed diagonal line y equals x running behind. A dashed amber guide at x = 2.7 rises to the ceiling level 3 and meets the step at height 2, with labels floor of 2.7 equals 2 and ceiling of 2.7 equals 3. A dashed amber guide at x = −2.7 drops to the step at height −3 labelled floor of −2.7 equals −3, with a red note never toward zero, and a teal arrow up to −2 labelled ceiling of −2.7 equals −2. Footnotes state that on the negative side down means away from zero, and that the floor never rises above the diagonal.',
      ),
    },
    {
      kind: 'para',
      text: 'Run the quartet — the engine pinned all four values before this lesson existed, and Figure F4 shows why each is forced. At x = 2.7: the integers m with m ≤ 2.7 run 2, 1, 0, … and the greatest is 2, so ⌊2.7⌋ = 2; the integers n with n ≥ 2.7 run 3, 4, 5, … and the least is 3, so ⌈2.7⌉ = 3. At x = −2.7 the definitions, not intuitions, decide: the integers m with m ≤ −2.7 run −3, −4, −5, … and the greatest is −3, so ⌊−2.7⌋ = −3; the integers n with n ≥ −2.7 run −2, −1, 0, … and the least is −2, so ⌈−2.7⌉ = −2. The quartet reads ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — and the negative half is the trap: DOWN on the number line means AWAY from zero once the signs turn. The floor follows the line, never the sign.',
    },
    {
      kind: 'table',
      caption: 'The quartet census — the pinned values with the clause that forces each. The last two rows are the boundary cases the definition’s half-open intervals build: an integer is its own floor and its own ceiling, which is why the staircase’s closed dot sits exactly at every integer. The negative row is the examination row; read its clause aloud once and the trap never lands again.',
      head: ['x', '⌊x⌋ — the stair below', '⌈x⌉ — the stair above', 'the clause that forces it'],
      rows: [
        ['2.7', '2', '3', '2 ≤ 2.7 < 3 holds; 3 − 1 < 2.7 ≤ 3 holds'],
        ['−2.7', '−3', '−2', '−3 ≤ −2.7 < −2 holds — DOWN, away from zero'],
        ['3 (an integer)', '3', '3', '3 ≤ 3 < 4 holds; 2 < 3 ≤ 3 holds — equality both sides'],
        ['−3 (an integer)', '−3', '−3', '−3 ≤ −3 < −2 holds — its own floor and ceiling'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The trap: floor never rounds toward zero',
      text: '⌊−2.7⌋ = −3, NOT −2. The classic error rounds toward zero — the habit schoolroom approximation teaches — and the floor forbids it by clause: the candidate m = −2 must satisfy −2 ≤ −2.7, which is FALSE, because −2 sits to the RIGHT of −2.7 on the number line (between −3 and −2 lies −2.7, and betweenness is the referee again). Test every candidate against the clause m ≤ x < m + 1: for m = −3, −3 ≤ −2.7 < −2 holds and the floor is forced; for m = −2 the first inequality fails and the candidacy dies. Minus signs do not make the floor go up. Between-ness decides — the referee of section one returning in formal dress.',
    },
    {
      kind: 'para',
      text: 'The second bridge is SAMPLING, and it converts the smoothest quantity of all — sound — into a census. A microphone’s voltage varies continuously; a digital recorder stores a LIST of numbers, one per tick of a clock. The compact disc era settled the tick rate at 44.1 kHz — forty-four thousand one hundred ticks every second — so one second of audio becomes 44,100 samples: a finite, countable, listable census of a continuous wave. Two seconds double the census; a full minute runs it to 44,100 × 60 = 2,646,000 — a large finite number, and FINITE is the point: the sample list is a set you can store, index, copy and transmit, which the wave itself never was. Sampling is lossy — the study of exactly what it drops belongs to the signal courses, with the probability of samples to the Probability book — but it is exact about being finite, and finite is what the machine needs. Equation (1.3) states the census: the number of samples is the rate times the duration.',
    },
    {
      kind: 'equation',
      latex: '\\text{samples} = \\text{rate} \\times \\text{duration}, \\qquad 44\\,100 \\times 1 = 44\\,100 \\text{ samples per second} \\tag{1.3}',
      note: 'The sampling census at the compact disc rate: 44.1 kHz means 44,100 ticks each second, each tick yielding one stored number — one second of audio, 44,100 samples; a minute, 2,646,000. The waveform was continuous; the recording is a finite list — the bridge crossed in one multiplication.',
    },
    {
      kind: 'para',
      text: 'The third bridge is the oldest of all: rounding a report. π = 3.1415927 to seven decimal places — a rational number standing in for an irrational one, accurate to the last digit shown and silent about the rest. The fraction 22/7 = 3.1428571 pays the same kind of visit from the other direction: a rational (a dense-world resident, as it happens) approximating π from above, correct to two decimals and no further. Every decimal report is a discrete act — finitely many digits, each one of ten symbols, about a quantity whose digits never stop — and the honest grammar matters: when this book writes π = 3.1415927 it means exactly “π to seven decimal places”, never “π is the rational 3.1415927”. That discipline is worth building now, for two reasons: the examination register pays for it, and the information census of the next section will price what such a report costs in bits — why seven decimals of π are cheap and the whole of π is not for sale at any price a register can pay.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the information census                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Information Census' },
    {
      kind: 'para',
      text: 'The census so far asked what can be listed. This section asks what a list can CARRY — and the answer is the most consequential number in the computer age. Enter the BIT: a single unit of information with exactly two values, written 0 and 1. One bit is the atom of this book’s world — indivisible, and everything else built from copies of it — and the first question to ask an atom is how many arrangements it permits. The question generalizes at once: n bits together, a row of n two-valued units — how many distinct patterns can they hold? The answer, 2ⁿ, is called the information census, and this section derives it, tables it, draws it, and then spends it on bytes, digits and screens.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bit and byte',
      text: 'A bit is said to be a single two-valued unit of information — one symbol, drawn from the alphabet {0, 1}. A byte is said to be a group of eight bits. Thus a bit is to information what the unit 1 is to counting: the indivisible standard parcel, over which every larger quantity is counted out. The two symbols are the whole alphabet, and every string written over it — 0, 1, 00, 01, 10, 11, and so on — is a pattern a machine can store. The census question of this section — how many patterns do n bits carry? — is answered by Equation (1.4): exactly 2ⁿ.',
    },
    {
      kind: 'para',
      text: 'Why 2ⁿ? Because each bit that joins the row DOUBLES the census, and the tree of Figure F6 is the doubling made visible. Build strings one bit at a time, left to right. Before any bit is chosen there is a single pattern — the empty string, the census of one. Choose the first bit: two ways, 0 in teal or 1 in orange — the census doubles to 2. Choose the second bit: each of the two strings extends in exactly two ways, so four strings of length 2; choose the third: eight strings of length 3 — the leaves of the tree are the eight three-bit strings 000 through 111, and 8 = 2³. The census is forced by structure, never by luck: every string has exactly two children, so each level holds twice the level before, and n levels hold 2ⁿ leaves. The derivation turns the picture into a theorem; the tree IS the proof, drawn.',
    },
    {
      kind: 'figure',
      caption: 'The bit-string census as a branching tree, computed and drawn from the doubling itself. From the start (the empty string, ink dot) each level appends one bit — 0 along a teal edge, 1 along an orange edge, every edge labelled at its midpoint — so the census doubles at every level: 2 strings of one bit, 4 of two, and 8 = 2³ leaves of three, the strings 000 through 111 set out in orange. The string 101 is highlighted in amber with its footnote: bits 1 and 3 switched on, a subset in disguise — a bijection lesson 1.6 will cash when the eight subsets of a three-element set pair off with these very eight strings. The column headers carry the census; the footnotes carry the theorem.',
      svg: dm101F6(
        'The bit-string census: a binary tree whose three levels build the eight three-bit strings 000 through 111, doubling the census at each level',
        'A left-to-right binary tree. An ink root dot labelled start extends through teal edges marked 0 and orange edges marked 1 to two nodes at one bit, four at two bits, and eight orange leaf dots labelled 000, 001, 010, 011, 100, 101, 110 and 111, with 101 highlighted in amber. Column headers read one bit two strings, two bits four strings, three bits eight strings. Footnotes state that each level doubles the census, that the byte 256 and ten bits 1024 continue the same doubling, and that the tree is the proof made visible.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The doubling census, proved by the two children',
      statement: 'Claim: n bits carry exactly 2ⁿ patterns — witnessed by the ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 for n = 0..10, with the byte at 2⁸ = 256 and ten bits at 2¹⁰ = 1024.',
      steps: [
        {
          label: 'Count the empty string',
          formula: 'n = 0: \\quad \\text{exactly one pattern} \; (= 2^{0} = 1)',
          explanation: 'With no bits chosen there is nothing to vary: the single pattern is the empty string. The census starts at one — the bar of height almost nothing at n = 0 in Figure F5.',
        },
        {
          label: 'Every string has two children',
          formula: 's \;\\mapsto\; s0, \\quad s \;\\mapsto\; s1',
          explanation: 'Append one bit to an existing string s: the new bit is 0 or 1, and nothing else — the alphabet has exactly two symbols, so exactly two children exist, and no two parents share a child (the parent is the child minus its last bit, recoverable).',
        },
        {
          label: 'The census doubles',
          formula: '\\text{count}(n + 1) = 2 \\times \\text{count}(n)',
          explanation: 'Every pattern of length n spawns exactly two of length n + 1, and every pattern of length n + 1 arises from exactly one parent — so the next census is exactly twice the last. Doubling is not a habit the numbers happen to have; it is structural.',
        },
        {
          label: 'Run the ladder',
          formula: '2^{0}, 2^{1}, 2^{2}, \\ldots, 2^{10} = 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024',
          explanation: 'Starting at one and doubling ten times gives the engine-pinned census: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — every value verified before this lesson existed, every value double its left neighbour.',
        },
        {
          label: 'The two milestones',
          formula: '2^{8} = 256 \;\\text{(the byte)}, \\qquad 2^{10} = 1024 \;\\text{(ten bits)}',
          explanation: 'The byte, eight bits, carries 256 patterns; ten bits carry 1024. These two are the machine’s favourite numbers, and the examination register’s: they are asked as reflexes, and the ladder is how the reflex is built honestly.',
        },
      ],
      result: 'n bits carry exactly 2ⁿ patterns. The census is structural — each added bit doubles the count — and the pinned ladder stands: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 from n = 0 to n = 10, with 2⁸ = 256 the byte and 2¹⁰ = 1024 the ten-bit census.',
    },
    {
      kind: 'table',
      caption: 'The powers-of-two census — the engine-pinned ladder n = 0..10, every row verified. Read it as the doubling census of the derivation: each row is double the row above, so the table is as much a chain as a list. The two milestone rows are flagged — the byte at n = 8 and the ten-bit census at n = 10 — and the last column names what each census carries, the empty string at the start being the census’s quiet first citizen.',
      head: ['n — bits', '2ⁿ patterns', 'carries'],
      rows: [
        ['0', '1', 'the empty string — one pattern'],
        ['1', '2', '{0, 1}'],
        ['2', '4', '{00, 01, 10, 11}'],
        ['3', '8', '000 through 111 — the leaves of Figure F6'],
        ['4', '16', 'four bits — a hexadecimal digit’s worth'],
        ['5', '32', 'five bits'],
        ['6', '64', 'six bits'],
        ['7', '128', 'seven bits — the ASCII range’s backbone'],
        ['8', '256', 'THE BYTE — the machine’s standard parcel'],
        ['9', '512', 'nine bits'],
        ['10', '1024', 'TEN BITS — the census every syllabus asks'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The powers-of-two census, drawn TRUE TO SCALE at 290 pixels for the tallest bar: eleven bars for n = 0..10 with heights 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 and 1024 at their exact shares — so the first four bars nearly vanish against the last, which is precisely the honest shape of doubling. The amber bar is the byte (n = 8, 256 = 2⁸), the orange bar is ten bits (n = 10, 1024 = 2¹⁰), the dashed amber curve rides the bar tops, and the red ×2 marks the doublings that never stop. This figure is why the last bar of every exponential chart is the lesson.',
      svg: dm101F5(
        'The powers-of-two census as an eleven-bar doubling chart from 1 to 1024, drawn true to scale, with the byte bar amber and the ten-bit bar orange',
        'Eleven bars on a baseline with value labels 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 and 1024 and n labels 0 through 10. The heights are exact shares of the tallest bar, so the first four bars are almost invisible and the last towers. The eighth bar is amber and labelled the byte 2⁸, the tenth is orange and labelled 10 bits = 1024 patterns, a dashed amber curve runs through the bar tops, and red times-two marks sit between the last bars. Footnotes state the census 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 with each value double its left neighbour.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the contrast that fixes the law: base ten. A DECIMAL DIGIT has ten values, so the same census argument — every symbol-place multiplies the count by the size of the alphabet — reads 10ⁿ for n digits. Three decimal digits carry 10³ = 1000 strings: 000 through 999, the combination lock’s whole world. One law, two bases: a digit alphabet of ten gives 1000 strings in three places; a bit alphabet of two gives eight patterns in three places and 1024 in ten. And the comparison prices the machine’s trade honestly: to carry 1000 patterns you need ten bits, because 2⁹ = 512 falls short while 2¹⁰ = 1024 covers the census with room to spare — the binary alphabet pays for its simplicity in places. Both censuses are finite, both are countable, both are listable — and that shared finiteness, not the base, is what makes both of them information.',
    },
    {
      kind: 'para',
      text: 'The screen you are reading on is the census made glass. A full high-definition frame measures 1920 columns by 1080 rows: 1920 × 1080 = 2,073,600 pixels, every one an addressable cell, every one a countable thing. Figure F7 draws the grid honestly — the drawing shows 16 × 9 = 144 cells, and each drawn cell stands for 120 × 120 = 14,400 real pixels, so the arithmetic of the drawing closes exactly: 144 × 14,400 = 2,073,600. The pedagogical point is the phrase EVERY image: the smoothest photograph, the most graceful curve you will ever display, arrives as exactly this finite census of colored squares — discrete at the bottom, however continuous it looks at the top. The screen does not approximate the discrete viewpoint; it is the discrete viewpoint, manufactured.',
    },
    {
      kind: 'figure',
      caption: 'The pixel grid, drawn with its arithmetic honest. The green frame is a 16:9 screen carrying a faint 16 × 9 drawn grid — 144 drawn cells — with the column ruler 1920 below and the row ruler 1080 at the left. One drawn cell (amber, sepia-filled, column 8 row 4) is connected by dashed amber guides to the magnifier: that single cell zoomed into a 6 × 6 pixel block standing for its true cargo of 120 × 120 = 14,400 pixels. The callout carries the census — 1920 × 1080 = 2,073,600 pixels, the screen is FINITE — and the footnote closes the drawing’s own arithmetic: 144 × 14,400 = 2,073,600, computed before the figure was drawn.',
      svg: dm101F7(
        'The pixel grid: a 16-by-9 drawn screen standing for 1920 by 1080 pixels, with one cell zoomed to show its 14,400 pixels and the census callout 2,073,600',
        'A green-bordered 16:9 rectangle over a faint 16-column by 9-row grid, labelled 1920 columns below and 1080 rows at the left. One amber-bordered cell sits at column 8 row 4 with dashed amber guides running to a magnifier block at the right showing a 6 by 6 grid of colored pixel squares standing for 120 by 120 = 14,400 pixels. A bold callout reads 1920 × 1080 = 2,073,600 pixels, the screen is finite, and footnotes close the arithmetic 144 × 14,400 = 2,073,600 and call the screen the discrete viewpoint made glass.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the machine at the bottom of everything you own is discrete',
      text: 'Why two symbols, and not ten? Because a transistor circuit holds two voltage regions — low and high — far more reliably than any exact voltage: noise forgives a wide gap, and a two-valued alphabet survives interference that would corrupt a ten-valued one. But the deeper reason is this lesson’s whole point. A continuous store — a voltage MEANING 24.7 °C itself — would need infinite precision to be read back perfectly, and every reading would be a measurement: partial information about something finer. A discrete store — 24.7 written out as, say, three digits — can be copied a million times without losing a single symbol: the census is complete, so the copy is exact. THAT is the discrete viewpoint’s reward, exactness, and it is why the machine at the bottom of everything you own is this book’s kind of object, not the Calculus shelf’s.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the structures ahead                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Structures Ahead' },
    {
      kind: 'para',
      text: 'Counting and measuring are the two acts; the structures ahead are what gets counted. This book’s cargo arrives on four continents, and the map is worth learning before the journey because every chapter hands its freight to one of them. SETS AND RELATIONS: the working collections — unions, intersections, functions, sequences, then the deeper theory of relations — with the axiomatics credited to Set Theory and never duplicated. COUNTING AND RECURSION: the algorithms — pseudocode, growth, complexity — and the proof machines of induction, then the advanced census: pigeonhole, inclusion-exclusion, recurrences, with Advanced Algebra’s banked first principles as the shared foundation. GRAPHS AND TREES: vertices and edges, connectivity, traversals, spanning trees — the mathematics of connections. BOOLEAN ALGEBRA AND MACHINES: the two-valued algebra wearing silicon — gates, circuits, and the finite-state machines that end the book at the computer-science doorstep. The table carries the cargoes; Figure F8 draws the spine.',
    },
    {
      kind: 'table',
      caption: 'The continents — the book’s whole map in four rows, the chapter-umbrella census this opener is charged with naming. Read each row as a promise: the structures it meets, and the first question it exists to answer. Chapter 1 is the foyer every row starts from; the numbers in the chapters column are this book’s own, from the planned TOC — not lesson ids, which the master plan never references across books.',
      head: ['continent', 'chapters', 'the structures met', 'the first question it asks'],
      rows: [
        ['sets and relations', '1.3, 1.6, ch. 5', 'sets, functions, sequences, Cartesian products, power sets, relations, partitions, orders', 'what belongs to what — and how many belong?'],
        ['counting and recursion', 'ch. 2–4', 'algorithms, growth of functions, induction, pigeonhole, inclusion-exclusion, recurrences', 'how many — and how fast can the count be run?'],
        ['graphs and trees', 'ch. 6–7', 'vertices, edges, paths, connectivity, traversals, spanning trees', 'what is connected to what?'],
        ['Boolean algebra and machines', 'ch. 8–9', 'Boolean expressions, gates, circuits, finite-state machines', 'what can be computed with two values and no more?'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The book map: the four continents as stations on the chapter spine, with the departure station THE DISCRETE VIEWPOINT (chapter 1, orange ring, stamped YOU ARE HERE in red) on the left. Along the spine: sets and relations (ch. 5, teal), counting and recursion (ch. 2–4, amber), graphs and trees (ch. 6–7, green), and Boolean algebra and machines (ch. 8–9, teal ink). Under the spine run the three rails the closing walk names — the structures rail (what is counted, teal), the algorithms rail (how it runs, amber) and the proofs rail (why it holds, red) — the three currencies in which every continent is paid. This figure is the book’s contract, drawn as a metro line.',
      svg: dm101F8(
        'The book map: four continent stations on a green chapter spine with the departure station the discrete viewpoint marked you are here, and three rails — structures, algorithms, proofs — running underneath',
        'A horizontal green spine with five ring-badge stations. The first, orange and stamped you are here in red, reads the discrete viewpoint chapter 1. Then teal sets and relations chapter 5, amber counting and recursion chapters 2 to 4, green graphs and trees chapters 6 to 7, and teal-ink Boolean algebra and machines chapters 8 to 9. Below the spine three colored rails run the full width, labelled the structures rail what is counted, the algorithms rail how it runs, and the proofs rail why it holds. Footnotes call the figure the book’s contract drawn as a metro line.',
      ),
    },
    {
      kind: 'para',
      text: 'Two teasers, priced now as promises of the counting continents. FIRST, the handshake: ten people meet, and each pair shakes hands exactly once — how many handshakes? The ordered count is 10 × 9 = 90: ten choices for the first hand, nine for the second. But each pair was counted twice — A shaking B, then B shaking A — so the census halves: 90 ÷ 2 = 45. The shorthand writes C(10,2) = 45, the engine-pinned answer, and the move that produced it — count the ordered world, then quotient by the symmetry — is the ancestor of everything the counting chapters will industrialize: permutations, combinations, distributions, all of them censuses corrected for overcounting.',
    },
    {
      kind: 'equation',
      latex: 'C(10, 2) = \\frac{10 \\times 9}{2} = \\frac{90}{2} = 45 \\text{ handshakes} \\tag{1.4}',
      note: 'The handshake teaser: ten people, each unordered pair shaking once. The ordered count is 10 × 9 = 90; each handshake was counted twice (A-then-B and B-then-A), so the unordered census is 90 ÷ 2 = 45 — C(10,2) = 45, engine-pinned. The same move at six people gives 15; the counting chapters grow the general law.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Gauss and 5050, told exactly once',
      text: 'The second teaser is the most famous sum in mathematics, and its story is told here exactly once — as this book’s discipline requires. Brunswick, around 1785: a teacher sets the class the task of adding all the whole numbers from 1 to 100, and the boy Carl Friedrich Gauss — not yet ten, by the story’s telling — answers almost at once: 5050. The method the story credits him with is the pairing you should verify by hand right now: write the sum forwards, write it again underneath in reverse, and read the columns — 1 above 100, 2 above 99, and so on down to 50 above 51: fifty columns, each adding to 101, so the total is 50 × 101 = 5050. The documentary trail of the anecdote is thin — first set down long after the event — but the PAIRING is not a legend: it is a real proof, it generalizes (Equation 1.5), and the habit it names — look for the structure that saves the work — is the whole of mathematics in one move. The general law belongs to the counting chapters; this lesson pins the witness: 1 + 2 + ⋯ + 100 = 5050.',
    },
    {
      kind: 'equation',
      latex: '1 + 2 + \\cdots + 100 = \\frac{100 \\times 101}{2} = 50 \\times 101 = 5050, \\qquad \\text{in general } 1 + 2 + \\cdots + n = \\frac{n(n+1)}{2} \\tag{1.5}',
      note: 'The Gauss pairing: fifty columns each summing to 101 give 50 × 101 = 5050, and the same pairing at general n — n columns each summing to n + 1, halved — gives n(n + 1)/2. Advanced Algebra proved the sum formula as its series ground; the counting chapters will spend it. This lesson pins the witness value and tells the story exactly once.',
    },
    {
      kind: 'para',
      text: 'One honesty note before the map hardens. The handshake count and the Gauss sum are pinned here as TEASERS — worked once at witness scale, not derived in general. The general machinery — combinations in full, the sum formulas in full — belongs to the counting chapters, where Advanced Algebra’s banked first principles get industrialized; when this book returns to them it will not re-derive its teasers but assume you remember that 45 and 5050 were promised and delivered. That is the deal every opener makes with its book: name the destinations once, plainly, and let the chapters cash the cheques. The last section of this lesson names the register in which the cashing is examined.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape and the map                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Map' },
    {
      kind: 'para',
      text: 'The register this book trains you for is two-voiced, and both voices examine this lesson’s numbers. The UNIVERSITY COURSE — the first discrete mathematics course of a computer science degree, taught worldwide on the Rosen scope — asks for working fluency: compute the floor, state the census, classify the quantity, count the small structure, with full working shown. GATE CS — the graduate examination for computer science, the most examined discrete syllabus there is — asks the same material in multiple-choice costume, where the trap options are engineered from exactly the errors this lesson has priced: rounding toward zero, 1000 for 1024, 30.5 students, the ordered 90 standing in for the unordered 45. The callout lists the five costumes; the three illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, every number engine-pinned',
      text: '(1) FLOOR/CEILING EVALUATION: the quartet — ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2; the engineered distractor rounds toward zero and dies on the clause m ≤ x < m + 1. (2) THE INFORMATION CENSUS: n bits carry 2ⁿ patterns — ten bits 1024, a byte 256 = 2⁸; the distractors 1000 (the decimal habit carried into binary) and 1023 (the off-by-one that forgets the all-zero pattern) are the two most profitable wrong answers in the register. (3) CLASSIFICATION: 24.7 °C continuous, the class census of 31 discrete — with 30.5 students as the perennial distractor. (4) SMALL CENSUSES: the handshake C(10,2) = 45 against the ordered 90 — divide by 2 exactly when the pair is unordered. (5) THE SAMPLING CENSUS: 44.1 kHz gives 44,100 samples a second, tested as arithmetic and as classification in the same question. In the GATE register all five arrive as multiple choice; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the full dossier of a reading and a register',
      steps: [
        'Read the thermometer: 24.7 °C — a measurement at one decimal of resolution; the quantity behind it is continuous, so between 24.7 and any other reading a third exists — 24.9 sits between 24.7 and 25.1, and 24.8 between 24.7 and 24.9.',
        'Read the register: 31 students — a census, complete in itself; the quantity is discrete, so nothing lies between 30 and 31: the value 30.5 names no student and no possible class.',
        'Apply the referee: BETWEEN succeeds on the temperature and fails on the register — classify: temperature continuous, class size discrete.',
        'Audit the average trap: two sections of 31 and 30 average 30.5 — honest arithmetic, but no class of 30.5 exists; an average of counts is about counts, never itself a count.',
      ],
      answer: '24.7 °C continuous (between-readings always exist); the census of 31 discrete (nothing between 30 and 31); the average 30.5 names nothing — the word BETWEEN separates the worlds.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the quartet run at both witnesses',
      steps: [
        'State the clauses: ⌊x⌋ = m if and only if m ≤ x < m + 1; ⌈x⌉ = n if and only if n − 1 < x ≤ n.',
        'Run x = 2.7: 2 ≤ 2.7 < 3 holds, so ⌊2.7⌋ = 2; and 2 < 2.7 ≤ 3 holds, so ⌈2.7⌉ = 3.',
        'Run x = −2.7: −3 ≤ −2.7 < −2 holds, so ⌊−2.7⌋ = −3; and −3 < −2.7 ≤ −2 holds, so ⌈−2.7⌉ = −2.',
        'Refuse the trap: ⌊−2.7⌋ cannot be −2, because −2 ≤ −2.7 is false — on the negative side DOWN means away from zero, and the floor goes down.',
        'Sandwich check: ⌊x⌋ ≤ x ≤ ⌈x⌉ at both witnesses — 2 ≤ 2.7 ≤ 3 and −3 ≤ −2.7 ≤ −2 — the staircase bracketing the diagonal.',
      ],
      answer: '⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — the pinned quartet, every value forced by its clause, the trap refused by between-ness.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the census run: bits, bytes, digits',
      steps: [
        'Ten bits: the doubling census gives 2¹⁰ = 1024 patterns — the ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 ends here.',
        'A byte: 2⁸ = 256 patterns — eight bits, the machine’s standard parcel.',
        'Three decimal digits: 10³ = 1000 strings, 000 through 999 — the same census law in base ten.',
        'Compare honestly: 1024 patterns carry more than 1000 strings, so ten bits cover the three-digit census with room to spare; nine bits, at 2⁹ = 512, would fall short.',
      ],
      answer: 'Ten bits → 1024 patterns; a byte → 256 = 2⁸; three decimal digits → 1000 strings (000–999); ten bits cover the decimal census, nine would not.',
    },
    {
      kind: 'para',
      text: 'The chapter ahead, named once so the arc is never a surprise: 1.2 assembles the logic toolkit — connectives, truth tables, quantifiers in working form, with the formal theory credited to Mathematical Logic; 1.3 puts sets, functions and sequences to work — the engine has already pinned its inclusion-exclusion witness, 22 + 18 − 9 = 31, a number this lesson’s class census will meet again; 1.4 trains the proof methods — implication, contrapositive, contradiction — on the classic witnesses; 1.5 classifies the machines — injections, surjections, inverses, composition; 1.6 builds the products — Cartesian pairs and power sets, where the eight subsets of a three-element set pair off with the eight three-bit strings of Figure F6, the bijection the chapter ends on. Six lessons, one viewpoint; the quiz and the ladder below are its first toll.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 3, 4, 1, 3] — PINNED, exact 03413)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A thermometer reads 24.7 °C; the register reads 31 students. Which statement is exactly right?',
          options: [
            'the temperature is continuous — between 24.7 °C and 25.1 °C lies 24.9 °C, and the supply never runs out — while the register is discrete: nothing lies between 30 and 31, and 30.5 names no student',
            'both are continuous, because both are written as decimals — 24.7 and 31.0 differ only in resolution',
            'both are discrete, because the thermometer shows only finitely many digits at a time',
            'the temperature is discrete at 24.7 because the reading stopped there, and the class is continuous because a class can grow',
            'no comparison is possible — one value is a physical quantity and the other an administrative count',
          ],
          answer: 0,
          explain: 'Run the referee: BETWEEN. Between the readings 24.7 °C and 25.1 °C a further reading always exists — 24.9 °C — and between that pair another: the temperature is continuous, option (a). The register steps 30, 31, 32 with nothing between: the census of 31 is discrete, and 30.5 students cannot exist — the average of counts is about counts, never a count. Option (b) confuses the report with the quantity: finitely many digits are OUR resolution, not the temperature’s grain. Option (c) reads the decimal point as a category error — 31.0 is still 31, a whole step. Option (d) mistakes measurement for a census and growth for continuity: the class grows by whole students. Option (e) refuses the census question the whole lesson exists to ask.',
        },
        {
          q: 'Evaluate ⌊−2.7⌋ and ⌈−2.7⌉, and name the law you used.',
          options: [
            '⌊−2.7⌋ = −2 and ⌈−2.7⌉ = −3 — the two machines swap roles on the negative side',
            '⌊−2.7⌋ = −2 and ⌈−2.7⌉ = −2 — both round toward zero, the nearest integer',
            '⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −3 — both round to the integer of larger size',
            '⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2 — floor goes DOWN the number line, away from zero',
            '⌊−2.7⌋ = −2.7 and ⌈−2.7⌉ = −2 — the floor of a non-integer is the value itself',
          ],
          answer: 3,
          explain: 'Test every candidate against the clause m ≤ x < m + 1. For m = −3: −3 ≤ −2.7 < −2 holds, so ⌊−2.7⌋ = −3; for n = −2: −3 < −2.7 ≤ −2 holds, so ⌈−2.7⌉ = −2 — option (d), the pinned quartet’s negative half, and DOWN means away from zero. Option (a) swaps the two machines. Option (b) is the classic toward-zero habit: −2 ≤ −2.7 is FALSE, because −2 lies to the right of −2.7 on the line — between-ness, not the minus sign, decides. Option (c) overcorrects: the ceiling climbs only to −2, since −2 ≥ −2.7 already holds. Option (e) forgets that a floor is an integer by definition — −2.7 can never be one.',
        },
        {
          q: 'How many distinct patterns do 10 bits carry, and how many does a byte carry?',
          options: [
            '10 bits carry 20 patterns and a byte 8 — one pattern per bit',
            '10 bits carry 100 patterns and a byte 10 — the census runs in base ten',
            '10 bits carry 512 patterns and a byte 128 — half the doubling each time',
            '10 bits carry 1000 patterns and a byte 100 — the decimal habit carried into binary',
            '10 bits carry 1024 patterns and a byte 256 = 2⁸ — each added bit doubles the census',
          ],
          answer: 4,
          explain: 'The doubling census: every bit that joins the row doubles the patterns — the ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 for n = 0..10 — so ten bits carry 2¹⁰ = 1024 and a byte 2⁸ = 256: option (e). Option (a) counts the bits, not the patterns — 20 = 2 × 10, the linear habit. Option (b) runs the census in the wrong alphabet: a bit has two values, not ten. Option (c) reads the ladder one step low: 512 = 2⁹ is nine bits and 128 = 2⁷ is seven. Option (d) imports the decimal census wholesale — 1000 is the three-digit string count 000–999, the register’s most profitable wrong answer, but the binary alphabet is smaller and pays in places.',
        },
        {
          q: 'Which listing proves the integers countable?',
          options: [
            '1, 2, 3, 4, 5, ⋯ — the positives alone, the negatives never visited',
            '0, 1, −1, 2, −2, 3, −3, ⋯ — the alternating walk: every integer visited exactly once',
            '0, 1/2, 1, 3/2, 2, ⋯ — the halves, which visit the integers and more besides',
            '1, −1, 2, −2, 3, −3, ⋯ — the alternating walk without zero, the smallest integer missing',
            '0, 1, 2, 3, ⋯ and then −1, −2, −3, ⋯ — all the positives first, then all the negatives',
          ],
          answer: 1,
          explain: 'A listing must give every element a FINITE ticket on the roll. The alternating walk 0, 1, −1, 2, −2, 3, −3, ⋯ — the engine’s first eleven terms read 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5 — does exactly that: zero at the start, every positive m at ticket 2m, every negative −m at ticket 2m + 1, nothing skipped, nothing doubled: option (b). Option (a) leaves every negative unlisted. Option (c) is a genuine listing — of a larger set; listing more than ℤ is not listing ℤ. Option (d) forgets zero, the walk’s own starting point. Option (e) is the famous failure: after the infinitely many positives no finite ticket remains for −1 — the negatives wait forever, and nothing is proved.',
        },
        {
          q: 'One second of audio is sampled at 44.1 kHz. How many samples is that, and what does the number mean?',
          options: [
            '441 samples — the rate counts per hundred seconds',
            '4,410 samples — the decimal point shifts one place left',
            '44,100,000 samples — the rate counts per millisecond',
            '44,100 samples — a finite census: the continuous waveform made discrete, one stored number per tick',
            '2,073,600 samples — the screen census, borrowed for audio',
          ],
          answer: 3,
          explain: 'The sampling census is a multiplication: rate × duration = 44,100 × 1 = 44,100 samples — option (d): a finite, listable census of a continuous wave, one stored number per tick, and a full minute runs it to 2,646,000. Option (a) misreads the kilo: 44.1 kHz means 44,100 ticks per second, not 4.41. Option (b) loses a factor of ten. Option (c) gains three — 44,100,000 would be the census at 44.1 MHz, a rate no ear needs. Option (e) borrows the pixel census 1920 × 1080 = 2,073,600, which belongs to the screen, not the second: two different bridges, two different counts, one census law.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Classify each quantity as continuous or discrete, naming the referee you used: (i) the classroom temperature 24.7 °C; (ii) the class register reading 31; (iii) a 3-digit combination lock; (iv) a 1920 × 1080 screen.',
            solution: [
              'Run the BETWEEN test on each: continuous if a further possible value always exists between two values, discrete if the values step with gaps.',
              'Take (i): between 24.7 °C and 25.1 °C lies 24.9 °C, and between that pair another — continuous.',
              'Take (ii): the register steps 30, 31, 32; nothing lies between 30 and 31, and 30.5 names no student — discrete.',
              'Take (iii): the lock’s whole world is the 1000 strings 000 through 999 — a finite list of separated values — discrete.',
              'Take (iv): the screen owns exactly 1920 × 1080 = 2,073,600 pixels — a finite census — discrete.',
            ],
            answer: '(i) continuous; (ii) discrete; (iii) discrete — 1000 strings; (iv) discrete — 2,073,600 pixels; the referee is the word BETWEEN throughout.',
          },
          {
            q: 'Run the BETWEEN test on each pair and state what it decides: (i) the temperatures 24.7 °C and 25.1 °C; (ii) the class sizes 31 and 32; (iii) the integers 3 and 4.',
            solution: [
              'Recall the referee: between two values of a continuous quantity a third always exists; on a discrete quantity the test fails between consecutive values.',
              'Run (i): 24.9 °C lies between 24.7 and 25.1 — and 24.8 lies between 24.7 and 24.9: the test succeeds at every scale, so temperature is continuous.',
              'Run (ii): class sizes step in whole students — no 31.5 exists — so nothing lies between 31 and 32: discrete.',
              'Run (iii): no integer m satisfies 3 < m < 4, so the gap between consecutive integers is empty: discrete.',
            ],
            answer: '(i) succeeds at every scale — continuous; (ii) fails, nothing between 31 and 32 — discrete; (iii) fails, nothing strictly between 3 and 4 — discrete.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Produce a rational strictly between 1/2 and 2/3 by the average, verify the strictness without decimals, then produce a second witness closer to 1/2.',
            solution: [
              'Form the average: (1/2 + 2/3)/2 — the rationals are closed under addition and halving, so the result is rational.',
              'Compute: common denominator 6 gives (3/6 + 4/6)/2 = (7/6)/2 = 7/12.',
              'Verify strictness: 1/2 = 6/12 and 2/3 = 8/12, and 6 < 7 < 8 over 12, so 1/2 < 7/12 < 2/3; as a decimal, 7/12 = 0.5833333.',
              'Iterate: average 1/2 with 7/12 — (6/12 + 7/12)/2 = (13/12)/2 = 13/24 = 0.5416667, strictly between 1/2 and 7/12, hence also between 1/2 and 2/3.',
              'Conclude: the supply never runs out — the average machine supplies a strict between-witness at every scale.',
            ],
            answer: 'First witness 7/12 = 0.5833333 (check 6/12 < 7/12 < 8/12); second witness 13/24 = 0.5416667 — both strictly between 1/2 and 2/3.',
            figures: [
              {
                caption: 'Solved on the figure: the average machine at 1/2 and 2/3 — the three-step computation panel (common denominator, add, halve) with the strictness check 6/12 < 7/12 < 8/12, and the iteration to 13/24 = 0.5416667 marked on the scaled line.',
                svg: dm101S1(),
              },
            ],
          },
          {
            q: 'Evaluate ⌊2.7⌋, ⌈2.7⌉, ⌊−2.7⌋ and ⌈−2.7⌉ from the clauses alone, and state which value the toward-zero habit would mislabel.',
            solution: [
              'State the clauses: ⌊x⌋ = m if and only if m ≤ x < m + 1; ⌈x⌉ = n if and only if n − 1 < x ≤ n.',
              'At 2.7: 2 ≤ 2.7 < 3 holds, so ⌊2.7⌋ = 2; and 2 < 2.7 ≤ 3 holds, so ⌈2.7⌉ = 3.',
              'At −2.7: −3 ≤ −2.7 < −2 holds, so ⌊−2.7⌋ = −3; and −3 < −2.7 ≤ −2 holds, so ⌈−2.7⌉ = −2.',
              'Name the mislabel: the toward-zero habit answers −2 for the floor — false, because −2 ≤ −2.7 fails: DOWN on the line means away from zero.',
            ],
            answer: '⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2; the habit mislabels ⌊−2.7⌋ as −2.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Prove that no integer lies strictly between 3 and 4, and state what the proof says about between-ness in ℤ generally.',
            solution: [
              'Suppose, for contradiction, that an integer m satisfied 3 < m < 4.',
              'Subtract: m − 3 is then a positive integer (m > 3) that is smaller than 1 (m < 4).',
              'No such number exists: the counting numbers step by 1 with no value between 0 and 1 — the successor staircase Arithmetic and Number Systems built.',
              'The supposition dies: no integer lies strictly between 3 and 4; the same argument runs at every consecutive pair k, k + 1, so ℤ fails the BETWEEN test at every neighbour gap.',
              'Contrast honestly: between 3 and 7 there are integers (4, 5, 6) — the census question is always asked of NEIGHBOURS.',
            ],
            answer: 'No integer m satisfies 3 < m < 4 (else m − 3 would be a positive integer below 1, which cannot exist); in general nothing integer lies strictly between consecutive integers — ℤ is not dense.',
          },
          {
            q: 'Resolve the quartet on the negative side: show by the clause that ⌊−2.7⌋ = −3 and ⌈−2.7⌉ = −2, refute the candidate −2 for the floor, and write the sandwich.',
            solution: [
              'Test the floor candidate m = −3: −3 ≤ −2.7 < −2 holds on both inequalities, and m is the greatest integer below −2.7.',
              'Refute m = −2: the first inequality −2 ≤ −2.7 is false — −2 lies to the RIGHT of −2.7 on the line — so the toward-zero trap dies on the clause.',
              'Test the ceiling: n = −2 satisfies −3 < −2.7 ≤ −2, and no smaller integer qualifies (−2.7 ≤ −3 is false), so ⌈−2.7⌉ = −2.',
              'Write the sandwich: −3 ≤ −2.7 ≤ −2 — floor below, ceiling above, the value between; DOWN is away from zero on the negative side.',
            ],
            answer: '⌊−2.7⌋ = −3 (clause −3 ≤ −2.7 < −2), ⌈−2.7⌉ = −2 (clause −3 < −2.7 ≤ −2); the candidate −2 for the floor fails −2 ≤ −2.7; the sandwich reads −3 ≤ −2.7 ≤ −2.',
            figures: [
              {
                caption: 'Solved on the figure: the clause test at x = −2.7 drawn — the candidate −3 passing on both inequalities, the trap candidate −2 refused in red, and the positive contrast 2 ≤ 2.7 < 3 completing the quartet.',
                svg: dm101S2(),
              },
            ],
          },
          {
            q: 'Verify the doubling census from 2³ = 8 to 2¹⁰ = 1024: build the 16 four-bit strings from the 8 three-bit strings, then run the ladder to the byte and to ten bits.',
            solution: [
              'List the parents: the 8 three-bit strings 000 through 111 — the leaves of Figure F6.',
              'Spawn the children: each parent s has exactly two children of length 4 — s with 0 appended and s with 1 appended: 000 spawns 0000 and 0001, and so on.',
              'Count: 8 parents × 2 children = 16 = 2⁴ strings of length 4, and no two parents share a child, because the parent is the child minus its last bit.',
              'Run the ladder: doubling from 8 gives 8, 16, 32, 64, 128, 256, 512, 1024 — so the byte is 2⁸ = 256 and ten bits 2¹⁰ = 1024.',
            ],
            answer: '16 = 2 × 8 four-bit strings; the ladder 8, 16, 32, 64, 128, 256, 512, 1024 gives the byte 2⁸ = 256 and ten bits 2¹⁰ = 1024.',
            figures: [
              {
                caption: 'Solved on the figure: the parent–child census — the 8 three-bit strings spawning two children each (000 → 0000, 0001 drawn in full; 7 × 2 + 2 = 16 in total), with the ×2 ladder from 8 to 1024 beneath.',
                svg: dm101S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). A register holds 10 bits. The number of distinct patterns it can store is: (a) 20 (b) 100 (c) 512 (d) 1000 (e) 1024. Choose, and refute the four you reject.',
            solution: [
              'Run the census: each added bit doubles the patterns, so n bits carry 2ⁿ — ten bits carry 2¹⁰ = 1024: option (e).',
              'Refute (a): 20 = 2 × 10 counts the bits — the linear habit; patterns grow by doubling, not adding.',
              'Refute (b): 100 = 10² is a base-ten census — wrong alphabet, the register’s has two symbols.',
              'Refute (d): 1000 = 10³ is the three-decimal-digit census (000–999) — the decimal habit imported into binary; ten bits carry more than 1000 patterns.',
              'Refute (c): 512 = 2⁹ is the nine-bit census — one doubling short of the register.',
            ],
            answer: '(e) 1024 = 2¹⁰ patterns; refuted — 20 (linear), 100 (base-ten), 512 (2⁹, one doubling short), 1000 (the decimal census imported).',
          },
          {
            q: 'Exam-style (GATE CS register). Evaluate S = ⌊2.7⌋ + ⌈2.7⌉ + ⌊−2.7⌋ + ⌈−2.7⌉, then the product ⌊−2.7⌋ × ⌈2.7⌉, and name the mirror identity behind the sum.',
            solution: [
              'Run the pinned quartet: ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2.',
              'Sum: S = 2 + 3 + (−3) + (−2) = 5 − 5 = 0.',
              'Name the identity: for every real x, ⌊x⌋ = −⌈−x⌉ — the floor at x mirrors the ceiling at −x (check: ⌊2.7⌋ = 2 and −⌈−2.7⌉ = −(−2) = 2), so the four terms cancel in pairs.',
              'Product: ⌊−2.7⌋ × ⌈2.7⌉ = (−3) × 3 = −9.',
            ],
            answer: 'S = 2 + 3 − 3 − 2 = 0; ⌊−2.7⌋ × ⌈2.7⌉ = −3 × 3 = −9 — the sum cancels by the mirror identity ⌊x⌋ = −⌈−x⌉.',
          },
          {
            q: 'Exam-style (GATE CS register). Ten delegates meet and each pair shakes hands exactly once. The number of handshakes is: (a) 45 (b) 90 (c) 100 (d) 99 (e) 55. Choose, and refute the four you reject.',
            solution: [
              'Count ordered first: 10 choices for the first hand, 9 for the second — 10 × 9 = 90 ordered pairs.',
              'Correct for symmetry: each unordered pair was counted twice (A-then-B and B-then-A), so divide by 2: 90 ÷ 2 = 45 — option (a), C(10,2) = 45.',
              'Refute (b): 90 is the ordered count — the handshake is mutual, one shake per PAIR.',
              'Refute (c): 100 = 10² would allow a delegate to shake their own hand — the diagonal is empty.',
              'Refute (d) and (e): 99 is an off-by-one without a census behind it, and 55 = (10 × 11)/2 is the Gauss formula — the wrong machine, counting eleven arrivals rather than ten people.',
            ],
            answer: '(a) C(10,2) = 45; refuted — 90 (ordered), 100 (self-shakes allowed), 99 (baseless off-by-one), 55 (the Gauss formula, wrong machine).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A recorder samples at 44.1 kHz. Compute the census for one second and for one minute, and compare the minute’s census with the pixel census 1920 × 1080 = 2,073,600: which is larger, and by how much?',
            solution: [
              'One second: rate × duration = 44,100 × 1 = 44,100 samples.',
              'One minute: 44,100 × 60 = 2,646,000 samples.',
              'Compare: 2,646,000 samples against 2,073,600 pixels — the minute of audio is larger by 2,646,000 − 2,073,600 = 572,400.',
              'Classify both: each is a finite census of a continuous quantity — the audio of a wave, the screen of an image — listable, storable, copyable for exactly that reason.',
            ],
            answer: 'One second: 44,100 samples; one minute: 2,646,000 — larger than the screen census 2,073,600 by 572,400; both are finite censuses of continuous quantities.',
          },
          {
            q: 'Run the Gauss pairing to verify 1 + 2 + ⋯ + 100 = 5050, then run the handshake count C(10,2) = 45, and explain the exact relation between the two quotients (100 × 101)/2 and (10 × 9)/2.',
            solution: [
              'Gauss pairing: 1 above 100, 2 above 99, …, 50 above 51 — fifty columns each summing to 101, total 50 × 101 = 5050 = (100 × 101)/2.',
              'Handshake: ordered pairs 10 × 9 = 90; each unordered pair twice, so 90 ÷ 2 = 45 = (10 × 9)/2.',
              'Connect the machines: 1 + 2 + ⋯ + 100 also counts handshakes in a room of 101 — each arrival shakes all already present (1 + 2 + ⋯ + 100), so the sum is C(101,2) = (101 × 100)/2 = 5050.',
              'Hence the relation: one machine, two rooms — (n(n + 1))/2 is the arrival census of n arrivals (a room of n + 1), (n(n − 1))/2 the handshake census of a room of n; Gauss at 100 arrivals and the handshake at 10 people are the same law at different inputs.',
            ],
            answer: '5050 = 50 × 101 = (100 × 101)/2 and 45 = (10 × 9)/2; the link: 1 + 2 + ⋯ + 100 = C(101,2) — the Gauss sum is the handshake census of a 101-person room, the same machine as C(10,2) = 45 on a smaller room.',
          },
          {
            q: 'A lock accepts 3 decimal digits (000–999). How many patterns is that, how many bits are needed to carry at least that many patterns, and why does the answer not come out even?',
            solution: [
              'Decimal census: a digit has 10 values, so 3 digits carry 10³ = 1000 strings — 000 through 999.',
              'Bit requirement: find n with 2ⁿ ≥ 1000; the ladder gives 2⁹ = 512 (falls short) and 2¹⁰ = 1024 (covers).',
              'Hence 10 bits — the smallest register that carries the lock’s census, with room to spare.',
              'Why uneven: the lock’s census is a power of ten, the register’s a power of two; 1000 is not a power of two (1024 is), so the register must round up — 24 spare patterns.',
              'Name the trade: the two-symbol alphabet pays in places what the ten-symbol alphabet pays in hardware states.',
            ],
            answer: '1000 strings (000–999); 10 bits, since 2⁹ = 512 < 1000 ≤ 1024 = 2¹⁰; uneven because 1000 is a power of ten and only 1024 a power of two — 24 patterns spare.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Argue from the listing 0, 1, −1, 2, −2, ⋯, 5, −5 (eleven engine-pinned terms) that ℤ is countable: show every integer receives a ticket and exactly one, and state honestly what the listing does not prove.',
            solution: [
              'Define the walk: term 1 carries 0; for m ≥ 1 the positive m arrives at ticket 2m and −m at ticket 2m + 1.',
              'Check the pin: the first eleven tickets carry 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5 — exactly the engine’s eleven terms, ending at 5, −5.',
              'Every integer ticketed: for any integer z — if z = 0, ticket 1; if z > 0, ticket 2z; if z < 0, ticket 2|z| + 1 — a finite ticket always exists, so nothing waits.',
              'Exactly once: the three ticket families (ticket 1, the even tickets, the odd tickets ≥ 3) are disjoint, so no integer is listed twice.',
              'State the limits honestly: the listing proves ℤ countable by explicit witness — it does not prove every set countable (the reals cannot be listed; Set Theory owns the proof), and it does not make ℤ finite: countable is not finite.',
            ],
            answer: 'ℤ is countable: the alternating walk tickets 0 at 1, m at 2m, −m at 2m + 1 — every integer exactly once (eleven pinned terms: 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5); it does not prove all sets countable, and countable is not finite.',
          },
          {
            q: 'Prove the rationals dense in general — for any rationals r < s exhibit a rational strictly between — then state the two honest limits: what density does not say about π, and what it does not say about countability.',
            solution: [
              'Form the average: m = (r + s)/2 — rational, since ℚ is closed under addition and under division by nonzero integers.',
              'Prove strictness: r < s forces r + r < r + s < s + s, and halving preserves order — r < m < s.',
              'Iterate: the same machine on r and m yields a further witness — between any two rationals there are infinitely many (at 1/2 and 2/3: 7/12, then 13/24, then ⋯).',
              'First limit: density does not mean everything is rational — π = 3.1415927 to seven decimals is irrational; no fraction equals π, however dense ℚ is around it. Density speaks only of ℚ’s own elements.',
              'Second limit: density does not uncount — ℚ is dense AND countable (Set Theory carries the full listing); the two properties are independent, and ℚ holds both at once.',
            ],
            answer: 'For r < s rational, (r + s)/2 is rational and strictly between — ℚ is dense; but π (3.1415927 to 7 dp) is irrational, and ℚ remains countable — density supplies between-elements, never everything, and never uncountability.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The density average',
      latex: 'a < \\frac{a + b}{2} < b \\qquad (a, b \\in \\mathbb{Q}, \\; a < b)',
      note: 'Between any two distinct rationals the average supplies a third: witness 7/12 = 0.5833333 between 1/2 and 2/3 (check 6/12 < 7/12 < 8/12), then 13/24 = 0.5416667 between 1/2 and 7/12 — the supply never runs out. ℚ dense; ℤ not: nothing lies strictly between 3 and 4.',
    },
    {
      kind: 'formula',
      name: 'The floor and ceiling clauses',
      latex: '\\lfloor x \\rfloor = m \\iff m \\le x < m + 1, \\qquad \\lceil x \\rceil = n \\iff n - 1 < x \\le n',
      note: 'The pinned quartet: ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 — floor DOWN, ceiling UP, ⌊x⌋ ≤ x ≤ ⌈x⌉ always; the trap is rounding toward zero, and the clause kills it. Mirror identity: ⌊x⌋ = −⌈−x⌉.',
    },
    {
      kind: 'formula',
      name: 'The information census',
      latex: 'n \\text{ bits} \\;\\Longrightarrow\\; 2^{n} \\text{ patterns}, \\qquad 2^{8} = 256, \\quad 2^{10} = 1024',
      note: 'Each bit doubles the census: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 for n = 0..10; the byte 256 = 2⁸, ten bits 1024 = 2¹⁰; the decimal contrast 10³ = 1000 strings (000–999) — one census law, two alphabets.',
    },
    {
      kind: 'formula',
      name: 'The decimal string census',
      latex: 'n \\text{ digits} \\;\\Longrightarrow\\; 10^{n} \\text{ strings}, \\qquad 10^{3} = 1000 \\;\\; (000 \\ldots 999)',
      note: 'A digit carries ten values, a bit two — the same doubling law in a bigger alphabet. Carrying 1000 patterns takes ten bits (2⁹ = 512 falls short, 2¹⁰ = 1024 covers), 24 patterns spare: the small alphabet pays in places.',
    },
    {
      kind: 'formula',
      name: 'The Gauss sum',
      latex: '1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}, \\qquad 1 + 2 + \\cdots + 100 = 50 \\times 101 = 5050',
      note: 'Fifty columns each summing to 101, told once at the pinned witness 5050; the same machine is the arrival census of a handshake room — 1 + 2 + ⋯ + n = C(n + 1, 2), the sum of the first n arrivals in a room of n + 1.',
    },
    {
      kind: 'formula',
      name: 'The handshake count',
      latex: 'C(n, 2) = \\frac{n(n-1)}{2}, \\qquad C(10, 2) = \\frac{10 \\times 9}{2} = 45',
      note: 'Ordered pairs n(n − 1), halved because each unordered pair was counted twice; witness C(10,2) = 45 handshakes against the ordered 90 — divide by 2 exactly when the pair is unordered. Six people: 15.',
    },
    {
      kind: 'formula',
      name: 'The sampling census',
      latex: '\\text{samples} = \\text{rate} \\times \\text{duration}, \\qquad 44\\,100 \\times 1 = 44\\,100',
      note: '44.1 kHz means 44,100 ticks a second, one stored number per tick: a finite, countable census of a continuous wave; a minute runs it to 2,646,000. The screen census runs in parallel: 1920 × 1080 = 2,073,600 pixels.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'the discrete viewpoint', def: 'The stance that the objects of study are listable — finite or countable — so that the counting question (HOW MANY) replaces the measuring question (HOW MUCH). This lesson installs it against the continuous shelf (Foundation Mathematics through Calculus, named by book), with the word BETWEEN as referee: it is the book’s founding contrast, and every structure ahead — sets, strings, graphs, machines — is a census object because of it.' },
        { term: 'continuous quantity', def: 'A quantity whose possible values have no gaps: between any two, a further possible value always exists — witness the temperature 24.7 °C, with 24.9 °C between 24.7 °C and 25.1 °C, at every scale. Continuous quantities are measured, and every measurement is a finite, rounded report about something finer.' },
        { term: 'discrete quantity', def: 'A quantity whose possible values are separated — listable, with gaps between consecutive values. Witness the class census of 31: the register steps 30, 31, 32 with nothing between, and 30.5 students cannot exist. Discrete quantities are counted, and a count is complete information.' },
        { term: 'density', def: 'The between-ness property of a set on the line: S is dense if between any two distinct elements of S there is a further element of S. The rationals are dense — the average (a + b)/2 supplies the witness, 7/12 = 0.5833333 between 1/2 and 2/3 — while the integers are not: nothing lies strictly between 3 and 4.' },
        { term: 'floor', def: 'The bridge DOWN: ⌊x⌋ is said to be the integer m if m ≤ x < m + 1 — the greatest integer less than or equal to x, the stair below x on the staircase. It never rounds toward zero: ⌊2.7⌋ = 2 but ⌊−2.7⌋ = −3 — down three floors, away from zero on the negative side.' },
        { term: 'ceiling', def: 'The bridge UP: ⌈x⌉ is said to be the integer n if n − 1 < x ≤ n — the least integer greater than or equal to x, the stair above x. With the floor it sandwiches x, ⌊x⌋ ≤ x ≤ ⌈x⌉, with equality on either side exactly at the integers; an integer is its own floor and its own ceiling.' },
        { term: 'bit', def: 'A single two-valued unit of information: one symbol from the alphabet {0, 1}. The atom of the machine’s world — and n bits carry exactly 2ⁿ patterns, because each added bit doubles the census: 8 = 2³ three-bit strings, 1024 = 2¹⁰ in ten. The two-valued alphabet is what noise forgives and what copying preserves exactly.' },
        { term: 'byte', def: 'A group of eight bits: the machine’s standard parcel, carrying 2⁸ = 256 patterns — the reflex every syllabus tests, the width of a colour channel 0–255, and the reason a kilobyte counts 1024 bytes, not 1000.' },
        { term: 'countable', def: 'Listable: a set is countable if its elements can be arranged in a sequence indexed by counting numbers with none missing — ℤ by the alternating walk 0, 1, −1, 2, −2, ⋯ (eleven pinned terms: 0, 1, −1, 2, −2, 3, −3, 4, −4, 5, −5), every finite set by listing and stopping. The reals are not countable; Set Theory owns that theorem.' },
        { term: 'the information census', def: 'The law that n two-valued units carry 2ⁿ patterns: the doubling ladder 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 (n = 0..10), the byte 256, ten bits 1024, the decimal contrast 10³ = 1000 — applied to the screen (1920 × 1080 = 2,073,600 pixels) and the sampled second (44,100 values): everything finite, countable, listable.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one ran the referee: 24.7 °C against the census of 31, the word BETWEEN succeeding on the temperature and failing on the register, the 30.5 trap priced. Section two took the number-line census: ℕ ⊂ ℤ ⊂ ℚ, the density witness 7/12 = 0.5833333 between 1/2 and 2/3, the empty gap between 3 and 4, and the countable listing 0, 1, −1, 2, −2, ⋯. Section three built the bridges: the quartet ⌊2.7⌋ = 2, ⌈2.7⌉ = 3, ⌊−2.7⌋ = −3, ⌈−2.7⌉ = −2 with the toward-zero trap refused, the sampling census at 44,100 samples a second, and π = 3.1415927 as the rounding honesty. Section four ran the information census: n bits carry 2ⁿ patterns, the ladder to 1024, the byte 256, the decimal contrast 1000, the screen 2,073,600. Section five named the continents — sets and relations, counting and recursion, graphs and trees, Boolean algebra and machines — with the handshake 45 and the Gauss 5050 as teasers; section six read the register, GATE CS and the university course. The book ahead is one sentence now: STRUCTURES to be counted, ALGORITHMS to run the counting, PROOFS to certify the count — and at the end of it a machine, discrete at the bottom, exact all the way up. Lesson 1.2 opens the logic toolkit; the viewpoint is yours.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* with amber/orange accents, the dm logic-toolkit hue set)           */
/* ------------------------------------------------------------------ */
const dm102c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, frames
  teal: '#0d9488', // vivid teal — sweep bars, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — spotlights, accents, verdicts
  red: '#dc2626', // vivid red — the lone F row, warnings, refusals
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators, alt fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f102 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm102 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph)            */
/* ------------------------------------------------------------------ */
const dm102Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm102c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm102Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm102c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm102c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm102Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm102c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm102Dot = (x: number, y: number, color = dm102c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm102Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm102Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm102Circ = (cx: number, cy: number, r: number, color = dm102c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** rounded label chip with centered text — the T/F verdict workhorse */
const dm102Chip = (
  x: number, y: number, w: number, h: number, label: string,
  fill: string, stroke: string, color = dm102c.ink, size = 12,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(Math.min(w, h) / 4).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
  dm102Txt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '700')

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit on
 *  white, colour carried by the RING, never by the digit */
const dm102Badge = (x: number, y: number, s: string, ring = dm102c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm102c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f102}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x, y) pointing along the unit (ux, uy) */
const dm102Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with a head at the far end */
const dm102Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm102c.orange, w = 2.2, dash = '',
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  return dm102Line(x1, y1, x2 - 9 * ux, y2 - 9 * uy, color, w, dash) +
    dm102Head(x2, y2, ux, uy, color)
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, U+2212 only */
const dm102Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the dm102 truth engine — every T and F on every figure below is     */
/* computed by these functions, never typed by hand (pins_dm1.py)      */
/* ------------------------------------------------------------------ */
const dm102Rows: Array<[boolean, boolean]> = [
  [true, true], [true, false], [false, true], [false, false],
]
const dm102TF = (b: boolean): string => (b ? 'T' : 'F')
const dm102Not = (p: boolean): boolean => !p
const dm102And = (p: boolean, q: boolean): boolean => p && q
const dm102Or = (p: boolean, q: boolean): boolean => p || q
const dm102Xor = (p: boolean, q: boolean): boolean => (p || q) && !(p && q)
const dm102Imp = (p: boolean, q: boolean): boolean => !p || q
const dm102Iff = (p: boolean, q: boolean): boolean => p === q

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the proposition sorter: a two-bin gate. Six         */
/* sentences enter, the truth-value test sorts, three land in each bin */
/* ------------------------------------------------------------------ */
const dm102F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE PROPOSITION SORTER — ONE QUESTION: DOES THE SENTENCE OWN A TRUTH VALUE?', 12.5, dm102c.ink, 'middle', '700'))
  const sent: Array<{ s: string; yes: boolean }> = [
    { s: '2 + 2 = 4', yes: true },
    { s: '2 + 2 = 5', yes: true },
    { s: 'Is 7 prime?', yes: false },
    { s: 'Close the door!', yes: false },
    { s: 'x + 1 = 5', yes: false },
    { s: '7 is prime', yes: true },
  ]
  sent.forEach((it, i) => {
    const y = 42 + i * 40
    parts.push(dm102Chip(28, y, 246, 30, it.s, dm102c.paper, dm102c.ink, dm102c.ink, 11.5))
    parts.push(dm102Arrow(278, y + 15, 340, y + 15, it.yes ? dm102c.green : dm102c.red, 2))
    parts.push(dm102Txt(309, y + 10, it.yes ? 'yes' : 'no', 9.5, it.yes ? dm102c.green : dm102c.red, 'middle', '700'))
  })
  // the gate — the truth-value test itself
  parts.push(dm102Rect(346, 122, 136, 130, dm102c.panel2, 0.75, dm102c.amber, 2.6))
  parts.push(dm102Txt(414, 146, 'THE GATE', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(414, 168, 'is the sentence', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(414, 184, 'declarative, and does', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(414, 200, 'it own one definite', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(414, 216, 'truth value, T or F?', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Arrow(482, 152, 556, 104, dm102c.green, 2.2))
  parts.push(dm102Arrow(482, 222, 556, 296, dm102c.red, 2.2))
  // bin 1 — propositions
  parts.push(dm102Rect(562, 52, 176, 116, dm102c.panel, 0.85, dm102c.green, 2.6))
  parts.push(dm102Txt(650, 74, 'PROPOSITIONS', 12, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(650, 98, '2 + 2 = 4 — T', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 118, '2 + 2 = 5 — F (still fine!)', 10, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 138, '7 is prime — T', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 158, 'each owns a verdict', 9.5, dm102c.tealInk, 'middle'))
  // bin 2 — not propositions
  parts.push(dm102Rect(562, 244, 176, 128, dm102c.panel3, 0.85, dm102c.red, 2.6))
  parts.push(dm102Txt(650, 266, 'NOT PROPOSITIONS', 12, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(650, 288, 'Is 7 prime? — asks, never claims', 9.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 306, 'Close the door! — no verdict', 9.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 324, 'x + 1 = 5 — open: no truth', 9.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(650, 342, 'value until x is bound', 9.5, dm102c.ink, 'middle'))
  // footnotes
  parts.push(dm102Txt(380, 392, 'false is fine: the gate asks for a truth VALUE, not for truth — 2 + 2 = 5 is a perfectly good false proposition', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 408, 'the open sentence crosses only when x is bound — the quantifiers of the fifth section are the binding machinery', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 420, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the monolith table: all six connectives on the     */
/* four-row census; the implication's lone F row ringed in red         */
/* ------------------------------------------------------------------ */
const dm102F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE MONOLITH TABLE — SIX CONNECTIVES ON THE FOUR-ROW CENSUS, ENGINE-COMPUTED', 12.5, dm102c.ink, 'middle', '700'))
  const cols: Array<{ h: string; f: (p: boolean, q: boolean) => boolean }> = [
    { h: 'p', f: (p: boolean) => p },
    { h: 'q', f: (_p: boolean, q: boolean) => q },
    { h: '¬p', f: (p: boolean) => dm102Not(p) },
    { h: 'p ∧ q', f: (p: boolean, q: boolean) => dm102And(p, q) },
    { h: 'p ∨ q', f: (p: boolean, q: boolean) => dm102Or(p, q) },
    { h: 'p ⊕ q', f: (p: boolean, q: boolean) => dm102Xor(p, q) },
    { h: 'p → q', f: (p: boolean, q: boolean) => dm102Imp(p, q) },
    { h: 'p ↔ q', f: (p: boolean, q: boolean) => dm102Iff(p, q) },
  ]
  const x0 = 74, cw = 78, hy = 40, hh = 30, rh = 30
  const leakRow = dm102Rows.findIndex(([p, q]) => !dm102Imp(p, q))
  cols.forEach((c, j) => {
    parts.push(dm102Rect(x0 + j * cw, hy, cw, hh, j === 6 ? dm102c.panel3 : dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(x0 + j * cw + cw / 2, hy + 20, c.h, 13, dm102c.ink, 'middle', '700'))
  })
  dm102Rows.forEach((row, i) => {
    const y = hy + hh + i * rh
    parts.push(dm102Badge(40, y + rh / 2, `${i + 1}`, i === leakRow ? dm102c.red : dm102c.teal))
    cols.forEach((c, j) => {
      const v = c.f(row[0], row[1])
      if (i === leakRow && j === 6) {
        parts.push(dm102Rect(x0 + j * cw, y, cw, rh, dm102c.red, 0.3, dm102c.red, 3))
      } else {
        parts.push(dm102Rect(x0 + j * cw, y, cw, rh, i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, dm102c.faint, 1.1))
      }
      parts.push(dm102Txt(x0 + j * cw + cw / 2, y + 20.5, dm102TF(v), 13.5, v ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  })
  const leakX = x0 + 6 * cw + cw / 2
  parts.push(dm102Arrow(leakX, 192, leakX, 212, dm102c.red, 2))
  parts.push(dm102Txt(380, 230, 'ringed in red: the p → q column is false ONLY at (T, F) — the lone leak of the implication', 11, dm102c.red, 'middle', '700'))
  parts.push(dm102Txt(380, 256, 'read the table by COLUMN: a connective is its fingerprint — where its T verdicts fall among the four rows', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 272, '∧ is T at exactly 1 row (T, T); ∨ is F at exactly 1 row (F, F); ⊕ and ↔ are T at exactly 2 rows each', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 288, '⊕ takes the mixed rows (T, F) and (F, T); ↔ takes only the matching rows (T, T) and (F, F) — and the census has four rows because p and q carry two values each', 9.78, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 300, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the row-count doubling: 2, 4, 8, 16 rows for       */
/* 1..4 variables; every new variable DOUBLES the census              */
/* ------------------------------------------------------------------ */
const dm102F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE ROW CENSUS — EVERY NEW VARIABLE DOUBLES THE TABLE', 12.5, dm102c.ink, 'middle', '700'))
  const colX = [96, 264, 452, 652]
  const widths = [76, 96, 116, 136]
  const chipH = [24, 24, 20, 14]
  const fontSizes = [10.5, 10, 9.5, 9]
  const heads = ['p', 'p q', 'p q r', 'p q r s']
  for (let n = 1; n <= 4; n++) {
    const w = widths[n - 1], cx = colX[n - 1], h = chipH[n - 1], fs = fontSizes[n - 1]
    const rows = 2 ** n
    const top = 64
    parts.push(dm102Rect(cx - w / 2, top, w, 24, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(cx, top + 16, heads[n - 1], 11, dm102c.ink, 'middle', '700'))
    for (let i = 0; i < rows; i++) {
      const val = rows - 1 - i
      let pat = ''
      for (let j = 0; j < n; j++) pat += (val >> (n - 1 - j)) & 1 ? 'T' : 'F'
      const y = top + 24 + i * h
      parts.push(dm102Rect(cx - w / 2, y, w, h, i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, dm102c.faint, 1))
      parts.push(dm102Txt(cx, y + h / 2 + fs * 0.36, pat, fs, dm102c.ink, 'middle', '700'))
    }
    const bot = top + 24 + rows * h
    parts.push(dm102Txt(cx, bot + 20, `${n} variable${n > 1 ? 's' : ''}`, 10.5, dm102c.ink, 'middle', '700'))
    parts.push(dm102Txt(cx, bot + 37, `→ ${2 ** n} rows`, 11.5, dm102c.orange, 'middle', '700'))
  }
  for (let k = 0; k < 3; k++) {
    const x1 = colX[k] + widths[k] / 2 + 8
    const x2 = colX[k + 1] - widths[k + 1] / 2 - 8
    parts.push(dm102Arrow(x1, 168, x2, 168, dm102c.amber, 2.4))
    parts.push(dm102Txt((x1 + x2) / 2, 157, '×2', 11.5, dm102c.amber, 'middle', '700'))
  }
  parts.push(dm102Txt(380, 384, 'the census: 2ⁿ rows for n variables — 1 → 2, 2 → 4, 3 → 8, 4 → 16 — the same doubling 1.1 counted on its way to 2¹⁰ = 1024', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 400, 'why doubling: every row of the n-row table returns twice in the (n + 1)-row table — once with the new variable T, once with it F — nothing lost, nothing repeated', 9.83, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the implication as a promise: four lanes, the      */
/* (T, F) leak the only red one — verdicts computed by dm102Imp       */
/* ------------------------------------------------------------------ */
const dm102F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE IMPLICATION AS A PROMISE — ONE LEAK IN FOUR LANES', 12.5, dm102c.ink, 'middle', '700'))
  const noteLines = [
    ['both honest: premise', 'kept, promise kept'],
    ['premise KEPT, promise', 'BROKEN — the leak'],
    ['premise failed — vacuously T'],
    ['premise failed — vacuously T'],
  ]
  dm102Rows.forEach((row, i) => {
    const p = row[0], q = row[1]
    const v = dm102Imp(p, q)
    const y = 56 + i * 62
    const leak = !v
    parts.push(dm102Badge(52, y, `${i + 1}`, leak ? dm102c.red : dm102c.teal))
    parts.push(dm102Txt(52, y + 31, `(${dm102TF(p)}, ${dm102TF(q)})`, 10.5, leak ? dm102c.red : dm102c.ink, 'middle', '700'))
    parts.push(dm102Chip(96, y - 18, 96, 36, `p = ${dm102TF(p)}`, dm102c.paper, dm102c.green, dm102c.ink, 12.5))
    parts.push(dm102Arrow(196, y, 242, y, dm102c.teal, 2.4))
    parts.push(dm102Chip(248, y - 18, 96, 36, `q = ${dm102TF(q)}`, dm102c.paper, dm102c.green, dm102c.ink, 12.5))
    parts.push(dm102Arrow(348, y, 394, y, leak ? dm102c.red : dm102c.teal, 2.4))
    if (leak) {
      parts.push(dm102Chip(400, y - 18, 166, 36, 'F — broken', dm102c.panel3, dm102c.red, dm102c.red, 13))
    } else {
      parts.push(dm102Chip(400, y - 18, 166, 36, p ? 'T — promise kept' : 'T — vacuous', dm102c.panel, dm102c.green, dm102c.ink, 12))
    }
    noteLines[i].forEach((ln, j) => parts.push(dm102Txt(578, y + 4 + j * 14, ln, 10.5, leak ? dm102c.red : dm102c.tealInk, 'start', '600')))
  })
  parts.push(dm102Txt(380, 290, 'the census of the conditional, top to bottom: T, F, T, T — false ONLY at (T, F), the red lane', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 306, 'the two bottom lanes are the vacuous rows: a false premise promises nothing, so F → anything = T — Figure F4 prices the extreme case', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 322, 'the engine\u2019s rewrite, verified row by row in the derivation below: p → q ≡ ¬p ∨ q', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 334, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the vacuous-truth empty room: the scan finds no    */
/* counterexample, so the TRUE verdict is stamped                      */
/* ------------------------------------------------------------------ */
const dm102F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE EMPTY ROOM — VACUOUS TRUTH STAMPED BY THE SCAN', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 40, 'STATED: \u201cEvery dragon in this room is gold.\u201d', 12.5, dm102c.amber, 'middle', '700'))
  parts.push(dm102Txt(380, 58, 'in symbols: ∀x (Dragon(x) → Gold(x)) — a universal claim over the room\u2019s occupants', 11, dm102c.tealInk, 'middle'))
  // the ∀ sweep bracket over the room
  parts.push(dm102Line(90, 74, 350, 74, dm102c.teal, 2.2, '6 4'))
  parts.push(dm102Txt(220, 68, 'the ∀ sweep: check every occupant', 10.5, dm102c.tealInk, 'middle', '600'))
  // the room, its door, and its emptiness
  parts.push(dm102Rect(90, 80, 260, 220, dm102c.paper, 1, dm102c.green, 3))
  parts.push(dm102Rect(200, 258, 40, 42, dm102c.panel3, 0.85, dm102c.amber, 2.4))
  parts.push(dm102Dot(232, 280, dm102c.amber, 2.6))
  parts.push(dm102Txt(220, 100, 'THE ROOM', 10.5, dm102c.mid, 'middle', '700'))
  parts.push(dm102Txt(220, 184, 'EMPTY', 27, dm102c.sep, 'middle', '800'))
  parts.push(dm102Txt(220, 224, 'dragons found: 0', 11.5, dm102c.ink, 'middle', '700'))
  // the verdict stamp
  parts.push(dm102Chip(100, 132, 240, 44, 'VERDICT: TRUE — vacuously', dm102c.panel, dm102c.green, dm102c.ink, 13))
  // the scan machine on the right
  parts.push(dm102Txt(565, 96, 'THE SCAN MACHINE', 12, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(388, 124, '1. list the occupants of the room — there are none', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 142, '2. for each occupant x, ask: is x gold?', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 160, '3. the question never fires — no one is there', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 178, '4. no counterexample can ever be produced', 10.5, dm102c.ink, 'start'))
  parts.push(dm102Txt(388, 202, 'so the ∀ verdict stands: TRUE', 11.5, dm102c.green, 'start', '700'))
  parts.push(dm102Txt(565, 238, 'the vacuous rows of the census:', 10.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Chip(492, 250, 146, 32, '(F, T) → T', dm102c.panel, dm102c.green, dm102c.ink, 12))
  parts.push(dm102Chip(492, 288, 146, 32, '(F, F) → T', dm102c.panel, dm102c.green, dm102c.ink, 12))
  parts.push(dm102Txt(565, 348, 'a false premise promises nothing — F → anything = T', 10.5, dm102c.tealInk, 'middle'))
  // footnotes
  parts.push(dm102Txt(380, 376, 'with no occupant to contradict the claim, the verdict is TRUE — and \u201call dragons in this room are purple\u201d is TRUE too, at the same price', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 392, 'the empty-room witness prices the two vacuous census rows; the empty DOMAIN is lesson 1.4\u2019s ground — named forward, not taught here', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — De Morgan drawn: two 2×2 panels over (E, O), the    */
/* shading computed by the engine — identical on both sides            */
/* ------------------------------------------------------------------ */
const dm102F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'DE MORGAN, DRAWN — TWO PANELS, ONE SHADING', 12.5, dm102c.ink, 'middle', '700'))
  const panels: Array<{ x0: number; head: string; f: (E: boolean, O: boolean) => boolean }> = [
    { x0: 96, head: '¬(E ∧ O)', f: (E: boolean, O: boolean) => dm102Not(dm102And(E, O)) },
    { x0: 492, head: '¬E ∨ ¬O', f: (E: boolean, O: boolean) => dm102Or(dm102Not(E), dm102Not(O)) },
  ]
  const EO: boolean[] = [true, false]
  const cellW = 92, cellH = 84, gy = 96
  for (const pn of panels) {
    parts.push(dm102Txt(pn.x0 + cellW, 74, pn.head, 14, dm102c.amber, 'middle', '700'))
    parts.push(dm102Txt(pn.x0 + cellW / 2, 90, 'O = T', 10.5, dm102c.ink, 'middle', '700'))
    parts.push(dm102Txt(pn.x0 + cellW * 1.5, 90, 'O = F', 10.5, dm102c.ink, 'middle', '700'))
    parts.push(dm102Txt(pn.x0 - 14, gy + cellH / 2 + 4, 'E = T', 10.5, dm102c.ink, 'end', '700'))
    parts.push(dm102Txt(pn.x0 - 14, gy + cellH * 1.5 + 4, 'E = F', 10.5, dm102c.ink, 'end', '700'))
    EO.forEach((E, r) => {
      EO.forEach((O, c) => {
        const v = pn.f(E, O)
        const x = pn.x0 + c * cellW, y = gy + r * cellH
        if (v) parts.push(dm102Rect(x, y, cellW, cellH, dm102c.panel, 0.9, dm102c.green, 2.2))
        else parts.push(dm102Rect(x, y, cellW, cellH, dm102c.paper, 1, dm102c.faint, 1.6))
        parts.push(dm102Txt(x + cellW / 2, y + cellH / 2 + 5, dm102TF(v), 15, v ? dm102c.green : dm102c.red, 'middle', '700'))
        if (E && O) {
          parts.push(dm102Line(x + 12, y + 10, x + cellW - 12, y + cellH - 22, dm102c.red, 3))
          parts.push(dm102Line(x + cellW - 12, y + 10, x + 12, y + cellH - 22, dm102c.red, 3))
          parts.push(dm102Txt(x + cellW / 2, y + cellH - 7, 'no integer here', 9, dm102c.red, 'middle', '700'))
        }
      })
    })
  }
  parts.push(dm102Txt(380, 174, '≡', 34, dm102c.amber, 'middle', '800'))
  parts.push(dm102Txt(380, 202, 'same shading, cell by cell', 10.5, dm102c.tealInk, 'middle', '600'))
  parts.push(dm102Txt(188, 298, 'true at 3 of the 4 cells', 11, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(584, 298, 'true at 3 of the 4 cells', 11, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 326, 'a cell is shaded when its side of the law reads T at that (E, O) assignment — the two grids shade the SAME three cells', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 342, 'the top-left cell — even AND odd at once — is F on both sides, and no integer ever lands there: an integer cannot be both even and odd', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 358, 'so every integer\u2019s verdict falls on a shaded cell: ¬(E ∧ O) ≡ ¬E ∨ ¬O holds of every integer — De Morgan\u2019s parity witness', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 372, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the quantifier scan: six dots, two ∀ sweep bars    */
/* (one clean, one failing at x = 1) and two ∃ spotlights (x = 4      */
/* found; x = 9 nowhere) — verdicts computed from D itself            */
/* ------------------------------------------------------------------ */
const dm102F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const D = [1, 2, 3, 4, 5, 6]
  const xi = (v: number): number => 110 + (v - 1) * 100
  parts.push(dm102Txt(380, 16, 'THE QUANTIFIER SCAN ON D = {1, 2, 3, 4, 5, 6} — SWEEPS AND SPOTLIGHTS', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(88, 44, 'THE UNIVERSAL SWEEP', 11.5, dm102c.ink, 'start', '700'))
  // row A: the clean sweep ∀x (x > 0)
  const vA = D.every((x) => x > 0)
  parts.push(dm102Txt(88, 70, '∀x (x > 0):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Rect(196, 58, 424, 14, dm102c.teal, 0.85, dm102c.teal, 1.6))
  D.forEach((x) => {
    parts.push(dm102Txt(xi(x), 90, x > 0 ? 'T' : 'F', 10, x > 0 ? dm102c.green : dm102c.red, 'middle', '700'))
  })
  parts.push(dm102Chip(650, 54, 82, 26, vA ? 'TRUE' : 'FALSE', vA ? dm102c.panel : dm102c.panel3, vA ? dm102c.green : dm102c.red, vA ? dm102c.ink : dm102c.red, 12))
  // row B: the failing sweep ∀x (x > 2), killed by x = 1
  const vB = D.every((x) => x > 2)
  parts.push(dm102Txt(88, 128, '∀x (x > 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Rect(196, 116, 424, 14, dm102c.teal, 0.85, dm102c.teal, 1.6))
  D.forEach((x) => {
    parts.push(dm102Txt(xi(x), 148, x > 2 ? 'T' : 'F', 10, x > 2 ? dm102c.green : dm102c.red, 'middle', '700'))
  })
  parts.push(dm102Circ(xi(1), 123, 15, dm102c.red, 2.6))
  parts.push(dm102Txt(xi(1) + 22, 111, 'x = 1 fails — the witness', 8.0, dm102c.red, 'start', '700'))
  parts.push(dm102Chip(650, 112, 82, 26, vB ? 'TRUE' : 'FALSE', vB ? dm102c.panel : dm102c.panel3, vB ? dm102c.green : dm102c.red, vB ? dm102c.ink : dm102c.red, 12))
  // the domain line and its six computed dots
  parts.push(dm102Line(70, 204, 656, 204, dm102c.green, 2.8))
  parts.push(dm102Head(662, 204, 1, 0, dm102c.green))
  D.forEach((x) => {
    parts.push(dm102Dot(xi(x), 204, dm102c.green, 9))
    parts.push(dm102Txt(xi(x), 232, `${x}`, 12.5, dm102c.ink, 'middle', '700'))
  })
  parts.push(dm102Txt(70, 190, 'D = {1, 2, 3, 4, 5, 6}', 10.5, dm102c.mid, 'start', '700'))
  // the existential spotlights
  parts.push(dm102Txt(88, 264, 'THE EXISTENTIAL SPOTLIGHT', 11.5, dm102c.ink, 'start', '700'))
  const vC = D.some((x) => x === 4)
  parts.push(dm102Txt(88, 298, '∃x (x = 4):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Poly([[xi(4) - 7, 214], [xi(4) + 7, 214], [xi(4) + 36, 318], [xi(4) - 36, 318]], dm102c.orange, 0.4, dm102c.orange, 2))
  parts.push(dm102Txt(xi(4), 340, 'the beam finds the witness x = 4', 10.5, dm102c.orange, 'middle', '700'))
  parts.push(dm102Chip(650, 286, 82, 26, vC ? 'TRUE' : 'FALSE', vC ? dm102c.panel : dm102c.panel3, vC ? dm102c.green : dm102c.red, vC ? dm102c.ink : dm102c.red, 12))
  const vD = D.some((x) => x === 9)
  parts.push(dm102Txt(88, 386, '∃x (x = 9):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Line(196, 378, 618, 378, dm102c.orange, 2, '8 6'))
  parts.push(dm102Txt(408, 368, 'the sweep finds no 9 anywhere in D', 10.5, dm102c.orange, 'middle', '600'))
  parts.push(dm102Chip(650, 366, 82, 26, vD ? 'TRUE' : 'FALSE', vD ? dm102c.panel : dm102c.panel3, vD ? dm102c.green : dm102c.red, vD ? dm102c.ink : dm102c.red, 12))
  // footnotes
  parts.push(dm102Txt(380, 414, 'the ∀ sweeps ask EVERY element: one failure (x = 1) flips the whole verdict to FALSE; a clean sweep (x > 0) returns TRUE', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 430, 'the ∃ rows stop at the first witness: x = 4 proves ∃x (x = 4) TRUE; no 9 lives in D, so ∃x (x = 9) is FALSE', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 442, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the connective census: all 16 binary truth         */
/* functions as a 4×4 panel of output columns, indexed 0..15 by the    */
/* bit pattern of the column itself; the five lesson columns ringed    */
/* ------------------------------------------------------------------ */
const dm102F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'THE CONNECTIVE CENSUS — ALL 16 BINARY TRUTH FUNCTIONS, INDEXED BY OUTPUT COLUMN', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 36, 'a binary connective IS its 4-row output column; each of the 4 rows offers a free T-or-F choice, so 2 · 2 · 2 · 2 = 16 columns', 10.5, dm102c.tealInk, 'middle', '600'))
  const tags = ['⊥ never T', '↓ NOR', '¬p ∧ q', '¬p', 'p ∧ ¬q', '¬q', '⊕ XOR', '↑ NAND', '∧ AND', '↔ IFF', 'q, ignores p', '← q → p', 'p, ignores q', '→ IMPLIES', '∨ OR', '⊤ always T']
  const famous = [6, 8, 9, 13, 14]
  const colX = [115, 305, 495, 685]
  const rowY = [64, 162, 260, 358]
  const mw = 88, hd = 16, chh = 15
  for (let k = 0; k < 16; k++) {
    const cx = colX[k % 4], top = rowY[Math.floor(k / 4)]
    const hot = famous.includes(k)
    parts.push(dm102Txt(cx, top + 11, `k = ${k}`, 10, dm102c.ink, 'middle', '700'))
    for (let i = 0; i < 4; i++) {
      const v = ((k >> (3 - i)) & 1) === 1
      const y = top + hd + i * chh
      parts.push(dm102Rect(cx - mw / 2, y, mw, chh, v ? dm102c.panel : dm102c.paper, 1, v ? dm102c.green : dm102c.faint, hot ? 2.4 : 1.2))
      parts.push(dm102Txt(cx, y + chh / 2 + 3.5, dm102TF(v), 9.5, v ? dm102c.green : dm102c.red, 'middle', '700'))
    }
    if (hot) parts.push(dm102Rect(cx - mw / 2 - 5, top + hd - 5, mw + 10, 4 * chh + 10, dm102c.teal, 0, dm102c.teal, 3))
    parts.push(dm102Txt(cx, top + hd + 4 * chh + 17, tags[k], hot ? 11 : 10, hot ? dm102c.amber : dm102c.mid, 'middle', '700'))
  }
  parts.push(dm102Txt(380, 474, 'index k, written in binary and read from the top row down, IS the output column: k = 8 reads 1000 — T, F, F, F, the ∧ column; k = 14 reads 1110, the ∨ column', 10.09, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 490, 'the five the lesson names — ∧ at 8, ∨ at 14, ⊕ at 6, → at 13, ↔ at 9 — are ringed in teal and tagged in amber; ⊥, ⊤, p, q, ¬p, ¬q, ↑, ↓ and the two one-way conjunctions fill the census', 8.72, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 506, 'one variable halves the work: 2 rows, 2 · 2 = 4 unary connectives — ¬, the identity, always-T and always-F', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 518, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the ¬p ∨ q equivalence, row by row: the two    */
/* columns computed and compared at all four census rows              */
/* ------------------------------------------------------------------ */
const dm102S1 = (): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — p → q ≡ ¬p ∨ q, ROW BY ROW ON ALL FOUR ROWS', 12.5, dm102c.ink, 'middle', '700'))
  const heads = ['p', 'q', 'p → q', '¬p', '¬p ∨ q', 'same?']
  const widths = [66, 66, 100, 66, 120, 116]
  const x0 = 113, hy = 44, hh = 32, rh = 33
  const colX = (j: number): number => x0 + widths.slice(0, j).reduce((a, b) => a + b, 0)
  heads.forEach((h, j) => {
    parts.push(dm102Rect(colX(j), hy, widths[j], hh, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(colX(j) + widths[j] / 2, hy + 21, h, 12.5, dm102c.ink, 'middle', '700'))
  })
  dm102Rows.forEach((row, i) => {
    const p = row[0], q = row[1]
    const imp = dm102Imp(p, q)
    const npvq = dm102Or(dm102Not(p), q)
    const leak = !imp
    const vals = [dm102TF(p), dm102TF(q), dm102TF(imp), dm102TF(dm102Not(p)), dm102TF(npvq), imp === npvq ? '≡' : '≠']
    vals.forEach((t, j) => {
      const y = hy + hh + i * rh
      parts.push(dm102Rect(colX(j), y, widths[j], rh, leak ? dm102c.panel3 : i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, leak ? dm102c.red : dm102c.faint, leak ? 2.2 : 1.1))
      parts.push(dm102Txt(colX(j) + widths[j] / 2, y + 22, t, 13, j === 5 || t === 'T' ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  })
  parts.push(dm102Chip(280, 226, 200, 34, '≡ on all four rows', dm102c.panel, dm102c.green, dm102c.ink, 12.5))
  parts.push(dm102Txt(380, 282, 'the red-tinted row (T, F) carries the lone F on BOTH sides — the shared leak: premise kept, promise broken', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 300, 'agreement at every row is what the working equivalence means: no row dissents, so the columns share one fingerprint', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 312, 'The equivalence p → q ≡ ¬p ∨ q verified row by row: a six-column table over the four-row census with the two output columns agreeing at every row', 'A table with columns p, q, p → q, ¬p, ¬p ∨ q and same, over four rows, with all values T and F computed and a green equivalence mark in the last column at every row; the (T, F) row is tinted red because both output columns carry their lone false value there, and a green stamp reads equivalent on all four rows.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the satisfiability census: (p ⊕ q) ∧ (p ∨ q)   */
/* computed at all four rows, exactly 2 true                           */
/* ------------------------------------------------------------------ */
const dm102S2 = (): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — THE SATISFIABILITY CENSUS OF (p ⊕ q) ∧ (p ∨ q)', 12.5, dm102c.ink, 'middle', '700'))
  const heads = ['p', 'q', 'p ⊕ q', 'p ∨ q', '(p ⊕ q) ∧ (p ∨ q)']
  const widths = [66, 66, 100, 100, 200]
  const x0 = 114, hy = 44, hh = 32, rh = 35
  const colX = (j: number): number => x0 + widths.slice(0, j).reduce((a, b) => a + b, 0)
  heads.forEach((h, j) => {
    parts.push(dm102Rect(colX(j), hy, widths[j], hh, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(colX(j) + widths[j] / 2, hy + 21, h, j === 4 ? 11.5 : 12.5, dm102c.ink, 'middle', '700'))
  })
  const satCount = dm102Rows.filter((row) => dm102And(dm102Xor(row[0], row[1]), dm102Or(row[0], row[1]))).length
  dm102Rows.forEach((row, i) => {
    const p = row[0], q = row[1]
    const x = dm102Xor(p, q), o = dm102Or(p, q), a = dm102And(x, o)
    const hot = a
    const vals = [dm102TF(p), dm102TF(q), dm102TF(x), dm102TF(o), dm102TF(a)]
    vals.forEach((t, j) => {
      const y = hy + hh + i * rh
      parts.push(dm102Rect(colX(j), y, widths[j], rh, hot ? dm102c.panel : i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, hot ? dm102c.green : dm102c.faint, hot ? 2.2 : 1.1))
      parts.push(dm102Txt(colX(j) + widths[j] / 2, y + 23, t, 13, t === 'T' ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  })
  parts.push(dm102Chip(250, 232, 260, 36, `TRUE at exactly ${satCount} of 4 rows`, dm102c.panel, dm102c.green, dm102c.ink, 12.5))
  parts.push(dm102Txt(380, 292, 'satisfiable — and not a tautology (2 &lt; 4), not a contradiction (2 &gt; 0): contingent, the honest middle of the field', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 310, '⊕ is T on the two mixed rows, and ∨ is T there too — the conjunction keeps exactly those 2 rows, tinted green', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 328, 'the costume is ⊕ itself: wherever ⊕ is true, ∨ adds nothing — the census sees through the disguise', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 342, 'The satisfiability census: the formula (p ⊕ q) ∧ (p ∨ q) evaluated over the four-row census and true at exactly two rows', 'A five-column table with columns p, q, p ⊕ q, p ∨ q and the conjunction, over four rows, with the two rows where the conjunction is true tinted green and a stamp reading TRUE at exactly 2 of 4 rows. Notes classify the formula as satisfiable and contingent, not a tautology and not a contradiction.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the quantifier-negation sweep: ¬∀x (x > 2) ≡   */
/* ∃x (x ≤ 2) on D = {1, 2, 3, 4, 5, 6}, all verdicts computed        */
/* ------------------------------------------------------------------ */
const dm102S3 = (): string => {
  const parts: string[] = []
  const D = [1, 2, 3, 4, 5, 6]
  const xi = (v: number): number => 110 + (v - 1) * 100
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — THE NEGATION SWEEP ON D = {1, 2, 3, 4, 5, 6}', 12.5, dm102c.ink, 'middle', '700'))
  parts.push(dm102Txt(380, 44, 'the domain D = {1, 2, 3, 4, 5, 6}', 10.5, dm102c.mid, 'middle', '700'))
  parts.push(dm102Line(70, 96, 656, 96, dm102c.green, 2.8))
  parts.push(dm102Head(662, 96, 1, 0, dm102c.green))
  D.forEach((x) => {
    parts.push(dm102Dot(xi(x), 96, dm102c.green, 9))
    parts.push(dm102Txt(xi(x), 124, `${x}`, 12.5, dm102c.ink, 'middle', '700'))
  })
  // row 1: the ∀ fails
  const vAll = D.every((x) => x > 2)
  parts.push(dm102Txt(88, 164, '∀x (x > 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Rect(196, 152, 424, 14, dm102c.teal, 0.85, dm102c.teal, 1.6))
  parts.push(dm102Circ(xi(1), 159, 15, dm102c.red, 2.6))
  parts.push(dm102Txt(xi(1) + 22, 147, 'x = 1 fails — the witness', 8.0, dm102c.red, 'start', '700'))
  parts.push(dm102Chip(650, 148, 82, 26, vAll ? 'TRUE' : 'FALSE', vAll ? dm102c.panel : dm102c.panel3, vAll ? dm102c.green : dm102c.red, vAll ? dm102c.ink : dm102c.red, 12))
  // row 2: its negation
  parts.push(dm102Txt(88, 216, '¬∀x (x > 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Txt(430, 216, 'the ∀ above failed — so its negation holds', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Chip(650, 202, 82, 26, vAll ? 'FALSE' : 'TRUE', vAll ? dm102c.panel3 : dm102c.panel, vAll ? dm102c.red : dm102c.green, vAll ? dm102c.red : dm102c.ink, 12))
  // row 3: the ∃ with its witnesses
  const vEx = D.some((x) => x <= 2)
  parts.push(dm102Txt(88, 274, '∃x (x ≤ 2):', 11.5, dm102c.tealInk, 'start', '700'))
  parts.push(dm102Circ(xi(1), 96, 16, dm102c.orange, 2.4, '4 3'))
  parts.push(dm102Circ(xi(2), 96, 16, dm102c.orange, 2.4, '4 3'))
  parts.push(dm102Txt(430, 274, 'witnesses: x = 1 (and x = 2 also satisfies x ≤ 2)', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Chip(650, 260, 82, 26, vEx ? 'TRUE' : 'FALSE', vEx ? dm102c.panel : dm102c.panel3, vEx ? dm102c.green : dm102c.red, vEx ? dm102c.ink : dm102c.red, 12))
  // the equivalence stamp
  parts.push(dm102Chip(210, 304, 340, 34, '¬∀x (x > 2) ≡ ∃x (x ≤ 2)', dm102c.panel2, dm102c.amber, dm102c.ink, 13))
  parts.push(dm102Txt(380, 364, 'one integer, two jobs: x = 1 kills the ∀ and proves the ∃ — the negation law ¬∀ = ∃¬ priced on a real scan', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 382, 'The quantifier negation sweep on the domain 1 to 6: the universal claim failing at x = 1, its negation holding, and the existential claim witnessed by x = 1', 'A green number line with dots 1 to 6. Below it, three scan rows: the universal claim that every x exceeds 2 shown as a teal bar with a red ring on dot 1 and the label x = 1 fails — the witness, verdict FALSE; its negation with verdict TRUE; and the existential claim x at most 2 with dashed orange rings on dots 1 and 2 and verdict TRUE. An amber stamp carries the equivalence of the negation and the existential, and a note says one integer does both jobs.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — De Morgan at three variables: all 8 rows of    */
/* the 3-variable census computed and compared                        */
/* ------------------------------------------------------------------ */
const dm102S4 = (): string => {
  const parts: string[] = []
  parts.push(dm102Txt(380, 16, 'SOLVED ON THE FIGURE — DE MORGAN AT THREE VARIABLES: ALL 8 ROWS AGREE', 12.5, dm102c.ink, 'middle', '700'))
  const heads = ['p', 'q', 'r', 'p∧q∧r', '¬(p∧q∧r)', '¬p', '¬q', '¬r', '¬p∨¬q∨¬r']
  const widths = [52, 52, 52, 92, 108, 52, 52, 52, 136]
  const x0 = 56, hy = 44, hh = 34, rh = 27
  const colX = (j: number): number => x0 + widths.slice(0, j).reduce((a, b) => a + b, 0)
  heads.forEach((h, j) => {
    parts.push(dm102Rect(colX(j), hy, widths[j], hh, dm102c.panel2, 0.9, dm102c.ink, 1.6))
    parts.push(dm102Txt(colX(j) + widths[j] / 2, hy + 22, h, j >= 8 ? 10.5 : 12, dm102c.ink, 'middle', '700'))
  })
  for (let i = 0; i < 8; i++) {
    const val = 7 - i
    const p = ((val >> 2) & 1) === 1, q = ((val >> 1) & 1) === 1, r = (val & 1) === 1
    const and3 = dm102And(dm102And(p, q), r)
    const notand = dm102Not(and3)
    const or3 = dm102Or(dm102Or(dm102Not(p), dm102Not(q)), dm102Not(r))
    const agree = notand === or3
    const vals = [dm102TF(p), dm102TF(q), dm102TF(r), dm102TF(and3), dm102TF(notand), dm102TF(dm102Not(p)), dm102TF(dm102Not(q)), dm102TF(dm102Not(r)), agree ? '≡' : '≠']
    vals.forEach((t, j) => {
      const y = hy + hh + i * rh
      parts.push(dm102Rect(colX(j), y, widths[j], rh, i === 0 ? dm102c.panel3 : i % 2 === 0 ? dm102c.paper : dm102c.sep, 1, i === 0 ? dm102c.red : dm102c.faint, i === 0 ? 2 : 1.1))
      parts.push(dm102Txt(colX(j) + widths[j] / 2, y + 18, t, 11.5, j === 8 || t === 'T' ? dm102c.green : dm102c.red, 'middle', '700'))
    })
  }
  parts.push(dm102Chip(280, 320, 200, 34, '≡ at all 8 rows', dm102c.panel, dm102c.green, dm102c.ink, 12.5))
  parts.push(dm102Txt(380, 378, 'three variables force 2³ = 8 rows — the doubling census of Figure F8 at its third rung; the red-tinted first row (T, T, T) is the only row where the conjunction holds', 10.5, dm102c.ink, 'middle'))
  parts.push(dm102Txt(380, 396, 'the general law: negation flips every ∧ to ∨ (and every ∨ to ∧) — over any number of variables and any 2ⁿ-row census', 10.5, dm102c.tealInk, 'middle'))
  return dm102Svg(760, 412, 'De Morgan at three variables: a nine-column table over all 8 rows of the three-variable census, with the two sides agreeing at every row', 'A table with columns p, q, r, p ∧ q ∧ r, its negation, the three single negations and the disjunction of the negations, over eight rows, with every value computed. The first row (T, T, T) is tinted red as the only row where the conjunction holds, a green stamp reads equivalent at all 8 rows, and notes state the row count 8 and the general flipping law.', parts)
}


/* -- APPEND FIGURES ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.2                                      */
/* ------------------------------------------------------------------ */
export const lessonDm102: Lesson = {
  id: 'dm-the-logic-toolkit-assembled',
  number: '1.2',
  title: 'The Logic Toolkit, Assembled',
  concepts: ['proposition', 'truth table', 'logical connectives', 'implication and its anatomy', 'tautology, satisfiability and contradiction', 'quantifiers over finite domains'],
  objectives: [
    'Sort propositions from non-propositions by the truth-value test, separating declarative sentences from questions, commands and open sentences, and telling atomic propositions from the compounds that connectives build',
    'Build the truth tables of the six working connectives — negation, conjunction, disjunction, exclusive or, conditional and biconditional — on the four-row census of (p, q), with precedence settled and the row census priced at 2ⁿ rows',
    'Read the implication honestly: the lone false row (T, F), the vacuous truth of a false premise priced by the empty room, the disjunctive rewrite verified row by row, and the anatomy of converse, inverse and contrapositive',
    'Classify compound propositions as tautologies, contradictions or satisfiable formulas by exhaustive row census, certifying p ∨ ¬p, p ∧ ¬p and the satisfiability witness (p ⊕ q) ∧ (p ∨ q) at exactly two true rows',
    'Scan finite domains with the universal and existential quantifiers as honest loops, trade ∀ for ∃ under negation, and hunt witnesses on D = {1, 2, 3, 4, 5, 6} — x = 1 and x = 4 included',
    'Assemble the working toolkit: read definitions symbolically through even and odd, count the connective census of 16 binary and 4 unary truth functions, and carry the kit forward to the sets and sequences of lesson 1.3',
  ],
  prerequisites: ['dm-continuous-versus-discrete'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 1.1 and the fold                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.1 drew the line this book lives on: the discrete viewpoint — finite lists, exact integers, censuses you can actually finish — set against the continuous sweep of the reals. This lesson hands that viewpoint a language. Before discrete mathematics can count sets, compose functions or chase sequences, it must say precisely what it is claiming, check what those claims come to, and negate, combine and quantify them without slipping. That language is propositional and quantifier logic — not as a formal theory with axioms and proof calculi, but as a WORKING toolkit: truth tables you can run to their last row, connectives with honest truth conditions, and two quantifiers that behave, over finite domains, as plain loops. The distinction is a fold this lesson keeps in view from start to finish: the working toolkit is learned and drilled here; the formal theory — proof systems, derivations, soundness and completeness — belongs to the Mathematical Logic book, and nothing of it is taught here. Every number, table and figure below was computed by the chapter\u2019s pin engine before any prose was written: the four-row census, the implication\u2019s lone leak, the 16 binary connectives, and the six-element domain scan are all engine-pinned.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, propositions: what counts — declarative sentences owning a truth value — and what does not: questions, commands, open sentences; atoms against compounds. Second, the connectives and their truth tables: ¬, ∧, ∨, ⊕, → and ↔, each priced on the four-row census (T, T), (T, F), (F, T), (F, F), then gathered into one monolith reference table, with precedence settled and the doubling law that grows the census as 2ⁿ. Third, the implication read honestly: the single false row, vacuous truth, the anatomy of converse, inverse and contrapositive, and the rewrite p → q ≡ ¬p ∨ q verified row by row. Fourth, the three verdict classes — tautology, contradiction, satisfiability — with De Morgan verified twice: on the table and on the parity witness. Fifth, quantifiers over finite domains: ∀ and ∃ as honest loops, the negation laws that trade one for the other, and the scan on D = {1, 2, 3, 4, 5, 6}. Sixth, the toolkit at work: reading definitions symbolically, the connective census of 16 binary and 4 unary truth functions, and the road onward — lesson 1.3 puts the kit to work on sets and sequences, and lesson 1.4 returns to the implication with the proof techniques.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The fold — a working toolkit, never a formal theory',
      text: 'Set the boundary once, loudly. This lesson assembles and drills the WORKING toolkit of logic: the vocabulary every later lesson in the discrete book reasons with. The formal theory — proof systems and derivations, soundness and completeness, the model theory of quantifiers — is a book of its own, the Mathematical Logic book, planned later in the library\u2019s mathematics lane, and referenced here by name only. On this side of the fold, a truth table is a finite census you can run to its last row, an equivalence is agreement on every row of that census, and a quantifier over a finite domain is a loop that halts. Nothing outside that working scope is taught, and the boundary will be named again whenever the temptation arises.',
    },

    /* -------------------------------------------------------------- */
    /* 1. propositions                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Propositions' },
    {
      kind: 'para',
      text: 'Begin with the raw material: the proposition. A proposition is a sentence that makes a claim the world can grade — a declarative sentence owning exactly one truth value. \u201c2 + 2 = 4\u201d is a proposition, and its truth value is T. \u201c2 + 2 = 5\u201d is also a proposition, and its truth value is F — and this second example is the one to slow down on, because falsity is not a disqualification: the test asks whether the sentence OWNS a verdict, not whether the verdict is pleasant. \u201c7 is prime\u201d owns the verdict T. \u201cOne second of CD audio at 44.1 kHz holds 44,100 samples\u201d owns the verdict T — lesson 1.1 pinned that census on the engine. Mathematical claims are the natural citizens here, but any declarative sentence with a definite verdict qualifies: the working toolkit does not care what a sentence is about, only that the world has exactly one answer for it. The discrete book leans on propositions because a finite structure can be interrogated claim by claim — every census in this chapter is a stack of propositions with the verdicts computed, never guessed.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proposition and truth value',
      text: 'A proposition is a declarative sentence that carries exactly one truth value: true (T) or false (F) — never both, never neither, never unknown. The truth value is the verdict the sentence owns. Thus, \u201c2 + 2 = 4\u201d is a proposition with truth value T; \u201c2 + 2 = 5\u201d is a proposition with truth value F, and falsity does not disqualify it; and a sentence that is not declarative, or whose verdict is left undetermined, is not a proposition at all — questions, commands and open sentences fail the test in the next paragraph.',
    },
    {
      kind: 'para',
      text: 'Now the refusals, each with its reason. A question — \u201cIs 7 prime?\u201d — asks, and a sentence that asks never claims, so it owns no verdict. A command — \u201cClose the door!\u201d — directs, and nothing in a direction is T or F. An open sentence — \u201cx + 1 = 5\u201d — has a variable standing unbound: substitute x = 4 and it becomes the true proposition \u201c4 + 1 = 5\u201d, substitute x = 6 and it becomes a false one, but as it stands it owns no verdict at all; the sentence is a proposition-FORM, and truth arrives only when the variable is bound. Binding is exactly the work of the quantifiers in the fifth section, so the open sentence is not an outsider here — it is a citizen whose papers are pending. Two more refusals round out the border: sentences of taste (\u201ccoriander tastes better than parsley\u201d) carry no verdict the toolkit can read, and the self-referential liar (\u201cthis sentence is false\u201d) cannot own a consistent verdict at all — the careful study of such sentences is one of the reasons the formal theory exists, and it lives in the Mathematical Logic book, on the far side of this lesson\u2019s fold.',
    },
    {
      kind: 'figure',
      caption: 'The proposition sorter, a two-bin gate: six sentences enter at the left, the amber gate asks its one question — is the sentence declarative, and does it own one definite truth value, T or F? — and the arrows carry the verdicts. The green bin receives \u201c2 + 2 = 4\u201d (T), \u201c2 + 2 = 5\u201d (F — false is fine) and \u201c7 is prime\u201d (T); the red bin receives the question, the command, and the open sentence \u201cx + 1 = 5\u201d, which owns no truth value until x is bound. One gate, one question, two bins — the whole admission policy of propositional logic.',
      svg: dm102F1(
        'The proposition sorter: a two-bin gate sending declarative truth-valued sentences to the proposition bin and questions, commands and open sentences to the refusal bin',
        'Six sentence chips on the left feed an amber gate box asking whether each sentence is declarative and owns a definite truth value. Green yes-arrows carry 2 + 2 = 4, 2 + 2 = 5 and 7 is prime into a green PROPOSITIONS bin listing their truth values T, F and T; red no-arrows carry the question Is 7 prime?, the command Close the door! and the open sentence x + 1 = 5 into a red NOT PROPOSITIONS bin. Notes state that falsity does not disqualify a proposition and that open sentences bind to propositions only when the variable is bound.',
      ),
    },
    {
      kind: 'table',
      caption: 'The sorter\u2019s census in one glance — six sentences, six verdicts, one test. The open sentence is the one to watch: it is not \u201csometimes true\u201d, it is unbound, and no truth value exists until the binding happens.',
      head: ['sentence', 'proposition?', 'why'],
      rows: [
        ['2 + 2 = 4', 'yes — truth value T', 'a declarative claim owning the verdict true'],
        ['2 + 2 = 5', 'yes — truth value F', 'false, but still declarative and still decided — falsity does not disqualify'],
        ['Is 7 prime?', 'no', 'a question asks; it never claims, so it owns no verdict'],
        ['Close the door!', 'no', 'a command directs; nothing is asserted, so nothing is T or F'],
        ['x + 1 = 5', 'not yet', 'an open sentence: no truth value until x is bound — x = 4 makes it T, x = 6 makes it F'],
        ['7 is prime', 'yes — truth value T', 'a declarative claim, decided: 7 admits no divisor but 1 and itself'],
      ],
    },
    {
      kind: 'para',
      text: 'Propositions come in two grades, and the distinction organises everything below. An atomic proposition — an atom — claims something with no logical connective inside it: \u201c5 is prime\u201d, \u201c6 is odd\u201d, \u201cthis roll of the die shows 4\u201d. A compound proposition is built from atoms by connectives: \u201c5 is prime AND 6 is odd\u201d (false, because the second atom is), \u201cIF 7 is prime THEN 7 is not divisible by 4\u201d (true), \u201c6 is even OR 6 is odd\u201d (true — and, for an integer, necessarily so). The book\u2019s working habit is to abbreviate atoms by letters — p, q, r — and let the connectives do the verbs: ¬p for \u201cnot p\u201d, p ∧ q for \u201cp and q\u201d, p ∨ q, p ⊕ q, p → q, p ↔ q. The letters are pronouns; the connectives are the grammar; and the next section prices all six verbs exactly.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The test is truth-VALUED, not true',
      text: 'Priced once, because it costs marks every year: the gate of Figure F1 admits \u201c2 + 2 = 5\u201d without blinking — a false proposition is a perfectly good citizen of the census. What fails the test is not falsity but verdict-lessness: questions, commands, open sentences. And do not rush to bind the variable yourself: \u201cx + 1 = 5\u201d is not \u201csometimes true\u201d — it is not a proposition at all until a substitution or a quantifier binds x, and the fifth section is precisely that binding machinery. Two more habits: write ⊕ for the exclusive or, never a caret — the book\u2019s figures and prose use the ⊕ glyph exclusively; and treat every claim about \u201call\u201d or \u201csome\u201d as a quantifier claim in waiting, even before the symbols arrive.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the connectives and their truth tables                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Connectives and Their Truth Tables' },
    {
      kind: 'para',
      text: 'Stand on the census ground before touching a single connective. Two atomic propositions p and q each carry one of two verdicts, so the pair (p, q) can sit in exactly four states: (T, T), (T, F), (F, T) and (F, F) — the four-row census, the ground every two-variable truth table walks. It is worth pausing on why four is all there is: p has two options, q has two options, and each combination is one row — 2 times 2 = 4, no fifth row possible, no row missing. A truth table is nothing more than this census with a verdict column attached: one row per assignment, the compound\u2019s verdict computed row by row. The discipline of the whole subject lives in that definition — a compound proposition is not what it \u201csounds like\u201d it should mean; it is exactly what its table says, all rows, no exceptions, no intuitions. And when two compounds agree on every row of the census — only then — they are equivalent, written ≡. This section prices the six working connectives one at a time on this ground, gathers them into the single monolith reference table, and closes with the doubling law that grows the census as the variables arrive.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Truth table and the four-row census',
      text: 'A truth table for a compound of the variables p and q is the list of every assignment of truth values to p and q — exactly the four rows (T, T), (T, F), (F, T), (F, F), the four-way census — together with the compound\u2019s verdict on each row. Thus, a two-variable truth table carries exactly 4 rows, a three-variable table 8 rows and a four-variable table 16: the census doubles with every variable, growing as 2ⁿ. Two compounds are equivalent, written ≡, exactly when their verdict columns agree at every row of the census.',
    },
    {
      kind: 'para',
      text: 'The first three connectives are the household ones. Negation ¬ flips a single verdict: ¬p is T exactly when p is F — one variable, two rows, both priced in the first table below. Conjunction ∧ demands both: p ∧ q is T at exactly one row of the census, (T, T), and false as soon as either atom fails. Disjunction ∨ is inclusive — at least one: p ∨ q is F at exactly one row, (F, F), and true on the other three. Note what the census just did for precision: \u201cor\u201d in English wobbles between the inclusive and exclusive readings — \u201ctea or coffee\u201d on a menu is exclusive, \u201crain or snow today\u201d is inclusive — and the two tables split that wobble into two different connectives with two different fingerprints. The disjunction of this toolkit is the inclusive one; the exclusive reading gets its own symbol ⊕ and its own paragraph below. One quiet check while the household is still calm: the ∧ column holds exactly one T, and the ∨ column exactly one F — the two connectives are mirror images on the census.',
    },
    {
      kind: 'table',
      caption: 'Negation — the one-variable flip: two rows, no more.',
      head: ['p', '¬p'],
      rows: [
        ['T', 'F'],
        ['F', 'T'],
      ],
    },
    {
      kind: 'table',
      caption: 'Conjunction — T at exactly 1 of the 4 rows: only (T, T) survives.',
      head: ['p', 'q', 'p ∧ q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'F'],
        ['F', 'T', 'F'],
        ['F', 'F', 'F'],
      ],
    },
    {
      kind: 'table',
      caption: 'Inclusive disjunction — F at exactly 1 of the 4 rows: only (F, F) fails.',
      head: ['p', 'q', 'p ∨ q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'T'],
        ['F', 'T', 'T'],
        ['F', 'F', 'F'],
      ],
    },
    {
      kind: 'para',
      text: 'The exclusive or is the disagreement detector, and this book writes it ⊕ — never a caret, not in the prose, not on the figures, not in the tables. p ⊕ q is true exactly when the two atoms disagree: T at exactly 2 of the 4 rows, the mixed rows (T, F) and (F, T); F on the matching rows. The engine pins the two witnesses the phrase needs: ⊕(T, F) = T — one true atom, one false, disagreement, verdict T; and ⊕(T, T) = F — two true atoms agree, so the exclusive or refuses them. Read ⊕ as \u201cone or the other, but not both\u201d and its census follows at once. It is the connective behind \u201cyou may have tea or coffee, not both\u201d, behind the XOR gate of digital logic, and — the reason it keeps returning in this book — behind parity: an integer is even or odd, never both at once, a fact the fourth section will certify on the four-row census as De Morgan\u2019s parity witness.',
    },
    {
      kind: 'table',
      caption: 'Exclusive or ⊕ — T at exactly 2 of the 4 rows: the mixed rows only.',
      head: ['p', 'q', 'p ⊕ q'],
      rows: [
        ['T', 'T', 'F'],
        ['T', 'F', 'T'],
        ['F', 'T', 'T'],
        ['F', 'F', 'F'],
      ],
    },
    {
      kind: 'para',
      text: 'The conditional p → q is the claim-connective — \u201cif p then q\u201d — and its truth table is the one this lesson spends a whole section on, so here is only its column: p → q is false ONLY at (T, F), true at the other three rows. That lone F is the most consequential single cell in the working toolkit — it is ringed in red in Figure F2, drawn as a leak in Figure F3, and read honestly in the third section. The biconditional p ↔ q is the agreement detector: true only at (T, T) and (F, F), the two matching rows, false at the mixed rows — on this census the exact complement of ⊕. That complementarity deserves one quiet stare: ↔ and ⊕ disagree on every row of the census, which is to say p ↔ q ≡ ¬(p ⊕ q) — agreement is the negation of disagreement. The biconditional carries \u201cif and only if\u201d, the claim that two propositions stand or fall together, and it is the shape every definition in this book takes when read symbolically: \u201cn is even if and only if some integer k has n = 2k\u201d.',
    },
    {
      kind: 'table',
      caption: 'The conditional — F at exactly 1 of the 4 rows: the leak (T, F) alone.',
      head: ['p', 'q', 'p → q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'F'],
        ['F', 'T', 'T'],
        ['F', 'F', 'T'],
      ],
    },
    {
      kind: 'table',
      caption: 'The biconditional — T at exactly 2 of the 4 rows: the matching rows (T, T) and (F, F) only.',
      head: ['p', 'q', 'p ↔ q'],
      rows: [
        ['T', 'T', 'T'],
        ['T', 'F', 'F'],
        ['F', 'T', 'F'],
        ['F', 'F', 'T'],
      ],
    },
    {
      kind: 'table',
      caption: 'The monolith reference table — all six connectives on the four-row census, every value engine-computed before the prose was written. This is the table to keep open while working the quiz and the exercise ladder; Figure F2 draws it with the implication\u2019s lone leak ringed in red.',
      head: ['p', 'q', '¬p', 'p ∧ q', 'p ∨ q', 'p ⊕ q', 'p → q', 'p ↔ q'],
      rows: [
        ['T', 'T', 'F', 'T', 'T', 'F', 'T', 'T'],
        ['T', 'F', 'F', 'F', 'T', 'T', 'F', 'F'],
        ['F', 'T', 'T', 'F', 'T', 'T', 'T', 'F'],
        ['F', 'F', 'T', 'F', 'F', 'F', 'T', 'T'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The monolith table, drawn: the eight columns — p, q, the flip ¬p, then the five binary connectives ∧, ∨, ⊕, →, ↔ — computed row by row from the four-row census, with row badges 1–4 on the left. The implication column reads T, F, T, T from the top, and its lone F — at the row (T, F) — is ringed in red with the leak annotation, the single cell the whole third section pivots on. Every T and F on this figure was computed by the engine\u2019s own boolean functions, never typed by hand.',
      svg: dm102F2(
        'The monolith truth table: all six connectives on the four-row census, with the implication column\u2019s lone false value at (T, F) ringed in red',
        'A reference table of eight columns — p, q, ¬p, p ∧ q, p ∨ q, p ⊕ q, p → q and p ↔ q — over four labelled rows, with true values in green and false values in red. The p → q cell in row 2, where p is T and q is F, is ringed in red and marked by a downward arrow pointing to a note that the implication column is false only at (T, F). Footnotes summarise each column\u2019s fingerprint: conjunction true at one row, disjunction false at one row, exclusive or true at exactly the two mixed rows and the biconditional true at exactly the two matching rows.',
      ),
    },
    {
      kind: 'para',
      text: 'Learn to read a truth table by column, not by row. A connective IS its fingerprint — the pattern of where its T verdicts fall: ¬p splits evenly, 2 and 2; ∧ holds T at exactly 1 row; ∨ leaks F at exactly 1 row; ⊕ takes exactly 2 rows, the mixed ones; → drops F at exactly 1 row, the leak (T, F); ↔ takes exactly 2 rows, the matching ones. The fingerprint habit is the entire skill of the exam register: a question asking \u201cwhich of these is a tautology\u201d is asking \u201cwhose fingerprint is T on all four rows\u201d, and a question asking \u201cwhen is this false\u201d is asking \u201cwhich rows does the F land on\u201d. The quiz and the L4 exercise set below are written exactly that way, and the working equivalence sign ≡ asks the matching question: \u201cdo two columns share one fingerprint\u201d.',
    },
    {
      kind: 'para',
      text: 'Compound formulas grow long, and parentheses cannot always be written without exhaustion, so the toolkit fixes a binding order — the precedence table below. ¬ binds tightest: ¬p ∨ q means (¬p) ∨ q, never ¬(p ∨ q). Next ∧, then ∨, then → — a loose connective — and finally ↔, the loosest of all: p → q ∧ r means p → (q ∧ r), and p ↔ q → r means p ↔ (q → r). When in doubt, parenthesise: no examiner ever marked parentheses wrong. The register tests precedence quietly: a formula like ¬p ∧ q → r reads as (¬p ∧ q) → r by the table, and misreading it as ¬(p ∧ (q → r)) changes the entire census — a different formula with a different fingerprint walks on stage.',
    },
    {
      kind: 'table',
      caption: 'Precedence, tightest to loosest — the binding order that saves the parentheses.',
      head: ['rank', 'connective', 'binds how'],
      rows: [
        ['1 — tightest', '¬', 'negation first: ¬p ∨ q means (¬p) ∨ q'],
        ['2', '∧', 'conjunction before disjunction: p ∨ q ∧ r means p ∨ (q ∧ r)'],
        ['3', '∨', 'disjunction before the conditional'],
        ['4', '→', 'the conditional is loose: p → q ∨ r means p → (q ∨ r)'],
        ['5 — loosest', '↔', 'the biconditional waits until last: p ↔ q → r means p ↔ (q → r)'],
      ],
    },
    {
      kind: 'para',
      text: 'How large do these tables grow? A formula with n variables needs the census of all n assignments, and the count doubles with every variable: 2ⁿ rows. One variable: 2 rows. Two: the 4 rows of this section\u2019s census. Three variables → 8 rows. Four → 16. The reason is the doubling argument, worth saying once exactly: every row of the n-variable table returns twice in the (n + 1)-variable table — once with the new variable T, once with it F — so the row count multiplies by 2 at each rung. Lesson 1.1 counted this same ladder on its way from 2⁰ to 2¹⁰ = 1024 when pricing bytes and bit strings; the truth table lives on the first four rungs of that same ladder. Later rungs return in this book\u2019s own pages: the 8-row census is run in an L6 exercise below, and the 16-row table is the GATE register\u2019s favourite hunting ground.',
    },
    {
      kind: 'equation',
      latex: 'n \\text{ variables} \\;\\Longrightarrow\\; 2^{n} \\text{ rows}, \\qquad 1 \\to 2, \\; 2 \\to 4, \\; 3 \\to 8, \\; 4 \\to 16 \\tag{1.1}',
      note: 'The row census, Equation (1.1): each new variable doubles the table, because every existing row returns twice — once with the newcomer T, once with it F. The four-run ladder of Figure F8 is the working range of this lesson; the doubling itself was 1.1\u2019s pinned census.',
    },
    {
      kind: 'figure',
      caption: 'The row census, drawn as the doubling ladder: four mini truth tables for 1, 2, 3 and 4 variables with their full assignment censuses written out — 2 rows, then 4, then 8, then 16, each table\u2019s patterns computed by the same bit arithmetic the engine uses, and amber ×2 arrows marking every rung. One variable owns 2 rows because a lone verdict has two readings; by four variables the census already carries all 16 assignments — and the count doubles again from there.',
      svg: dm102F8(
        'The row-count doubling: four mini truth tables with 2, 4, 8 and 16 rows for one to four variables, each drawn with its full assignment census and ×2 doubling arrows between them',
        'Four small truth tables in a row, each showing every assignment of T and F to its variables: one variable with 2 rows, two variables with 4 rows, three variables with 8 rows and four variables with 16 rows, each labelled with its variable count and row count. Amber arrows marked ×2 run between consecutive tables, and notes explain that every row of a table returns twice in the next table and that the census grows as 2 to the power n.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: '⊕ is the parity connective',
      text: 'Keep one eye on ⊕ as the book progresses. Exclusive or is disagreement; parity is disagreement with the even/odd pair — an integer carries exactly one of the two verdicts, so the pair never agrees and never both fail. The fourth section prices exactly that fact on the four-row census as De Morgan\u2019s parity witness; the satisfiability census (p ⊕ q) ∧ (p ∨ q) lives on ⊕\u2019s two true rows; and in digital logic ⊕ is the XOR gate. Wherever the phrase \u201cone or the other, never both\u201d recurs in mathematics, ⊕ is its symbol.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the implication, read honestly                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Implication, Read Honestly' },
    {
      kind: 'para',
      text: 'The conditional is the connective that decides whether this book\u2019s proofs stand up, so it gets read honestly, on the census, starting from its one false row. Read p → q as a promise: IF the premise p is delivered, THEN the promise q is delivered. Now walk the four rows as four audits of that promise. Row (T, T): the premise was delivered and the promise kept — the conditional reads T. Row (T, F): the premise was delivered and the promise broken — the conditional reads F, and this is the ONLY row where it does. Rows (F, T) and (F, F): the premise never arrived, no promise was ever activated, nothing was broken — the conditional reads T at both. That is the entire truth condition, and the engine pins it: p → q is false ONLY at (T, F). One row out of four carries all the failure; every proof technique in lesson 1.4 will eventually kneel at this single cell, which is why Figure F2 rings it red and Figure F3 draws it as the leak.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The conditional (implication)',
      text: 'For propositions p (the premise, or antecedent) and q (the conclusion, or consequent), the conditional p → q is the proposition that is false exactly when p is T and q is F, and true at the other three rows of the census. Thus, p → q is false ONLY at (T, F): the premise kept while the promise is broken is the sole failure mode. The synonyms — \u201cp implies q\u201d, \u201cif p then q\u201d, \u201cp is sufficient for q\u201d, \u201cq is necessary for p\u201d — all name the one column that reads T, F, T, T from the top of the census.',
    },
    {
      kind: 'figure',
      caption: 'The implication as a promise, drawn as four lanes: each lane badges its census row, shows the premise box p, the arrow to the promise box q, and the computed verdict chip at the right — all four verdicts computed by the engine\u2019s own conditional function. Lane 2, the (T, F) row, is the red one: premise kept, promise broken, the lone leak. Lanes 3 and 4 are the vacuous rows — a failed premise activates no promise — and their verdicts read T. The footnote census T, F, T, T is the column to memorise.',
      svg: dm102F3(
        'The implication as a promise: four lanes for the four census rows, with the (T, F) lane\u2019s broken promise marked in red as the only false row',
        'Four horizontal lanes, each with a numbered badge and its (p, q) row tag, a green premise box, a teal arrow, a green promise box, a second arrow, and a verdict chip. Lane 1 (T, T) reads T with the note that premise and promise were both kept; lane 2 (T, F) is drawn in red reading F, the leak where the premise was kept but the promise broken; lanes 3 and 4, the rows (F, T) and (F, F), read T vacuously because the premise failed. Footnotes state that the conditional column reads T, F, T, T and is false only at (T, F), and preview the rewrite p → q ≡ ¬p ∨ q.',
      ),
    },
    {
      kind: 'para',
      text: 'The two bottom rows are where every beginner\u2019s intuition files a complaint, so price them with a witness instead of an apology. Take the room you are sitting in and consider the claim: every dragon in this room is gold. Is it true? Run the honest scan — for each occupant x of the room, check Dragon(x) → Gold(x) — and notice the scan\u2019s shape: there are no occupants, the check never fires, and no counterexample can ever be produced. A universal claim dies only by counterexample; with none available, the verdict stands: TRUE. This is vacuous truth — true because the premise never engages. The census prices it twice, F → T = T and F → F = T, which compresses into the working rule F → anything = T. And note what the rule does NOT say: it does not say the conclusion holds. \u201cEvery dragon in this room is gold\u201d claims nothing about any actual gold; it claims only that no dragon broke the rule. Vacuous truth is free truth, and free truth buys nothing — the empty room of Figure F4 stamps exactly this verdict.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Vacuous truth, priced twice',
      text: 'A conditional with a false premise is TRUE: F → anything = T. Thus, \u201cif 3 is even, then 3 is odd\u201d is a true proposition — the row (F, T): the premise failed and the promise about oddness never activated. And \u201cif 7 is even, then 9 is even\u201d is true too — the row (F, F): both atoms false, verdict T. What vacuous truth never licenses is cashing the conclusion: from a false premise the conditional promises nothing and delivers nothing. The empty-room witness of Figure F4 is this rule taken to the extreme — a scan with nothing to scan — and lesson 1.4 will meet the same pricing again when a universal claim runs over an empty domain.',
    },
    {
      kind: 'figure',
      caption: 'The empty room, drawn: the universal claim \u201cevery dragon in this room is gold\u201d — in symbols ∀x (Dragon(x) → Gold(x)) — is swept by the teal ∀ bracket, the scan machine lists its four steps and finds the room EMPTY with dragons found: 0, and the green stamp reads VERDICT: TRUE — vacuously. The two vacuous census rows (F, T) → T and (F, F) → T sit at the right as the engine\u2019s own computed pricing. One claim, no occupants, one true verdict — and the purple-dragon variant is true at the same price.',
      svg: dm102F4(
        'The vacuous-truth empty room: a universal claim over an empty room, with the scan finding no occupants and the verdict TRUE stamped',
        'A green-outlined room containing only the word EMPTY and the counter dragons found: 0, with a door at its base and a teal dashed sweep bracket above it. A green stamp reads VERDICT: TRUE — vacuously, and a scan machine panel on the right lists four steps: list the occupants (there are none), ask of each whether it is gold, note the question never fires, and conclude no counterexample exists. Chips show the two vacuous census rows (F, T) → T and (F, F) → T, and notes add that a false premise promises nothing and that the empty domain is lesson 1.4\u2019s ground.',
      ),
    },
    {
      kind: 'example',
      title: 'Worked scan: the four rows in the wild — even, odd, and the impossible rows',
      steps: [
        'Fix the atoms with real integers: let p be \u201cn is even\u201d and q be \u201cn is odd\u201d, and read the conditional \u201cif n is even, then n is odd\u201d.',
        'Take n = 4: p = T and q = F — the row (T, F), so the conditional is FALSE: the leak, witnessed by an actual integer.',
        'Take n = 3: p = F and q = T — the row (F, T), so the conditional is TRUE, vacuously: the premise never engaged.',
        'Now hunt the other two rows: (T, T) would need an integer both even and odd — impossible; (F, F) would need one that is neither — also impossible.',
        'Hence every integer lands on exactly one of the two mixed rows: evens sit at (T, F) making the conditional false, odds sit at (F, T) making it vacuously true — and the two matching rows of the census stay permanently vacant. That is the parity witness at work, three sections before De Morgan formalises it.',
      ],
      answer: 'n = 4 → F (the row (T, F)); n = 3 → T (the row (F, T)); the rows (T, T) and (F, F) never occur for an integer — every integer is exactly one of even, odd.',
    },
    {
      kind: 'para',
      text: 'The conditional comes with a family, and the family must be named now — named only, because putting the names to proof work is lesson 1.4\u2019s ground, cross-referenced here by number so nothing is stolen from it. Given the conditional p → q: its converse is q → p, premise and conclusion swapped; its inverse is ¬p → ¬q, both atoms negated with the order kept; its contrapositive is ¬q → ¬p, both negated and the order swapped too. The census prices the family sharply: the original p → q and its contrapositive ¬q → ¬p agree on all four rows — they are equivalent — while the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T), the same pair of rows where ⊕ keeps its true values. The anatomy table fixes the names and the fingerprints; the exploitation — proof by contrapositive, proof by contradiction, the converse trap — is 1.4\u2019s to teach. What this section owns is only the warning the census has already earned: a conditional does not hand over its converse. \u201cEvery integer divisible by 4 is even\u201d is true; its converse \u201cevery even integer is divisible by 4\u201d dies at n = 6 — one witness, and the swap is refused.',
    },
    {
      kind: 'table',
      caption: 'The anatomy of the conditional — the family named, the fingerprints priced; the proof techniques belong to lesson 1.4.',
      head: ['name', 'form', 'fingerprint on the census'],
      rows: [
        ['the original', 'p → q', 'F only at (T, F) — the lone leak'],
        ['the converse', 'q → p', 'F only at (F, T) — the mirror leak; disagrees with the original at exactly the mixed rows'],
        ['the inverse', '¬p → ¬q', 'agrees with the converse on all four rows'],
        ['the contrapositive', '¬q → ¬p', 'agrees with the original on all four rows — the equivalence 1.4 exploits'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The disjunctive rewrite, verified row by row',
      statement: 'Claim: p → q ≡ ¬p ∨ q — the two columns agree on all four rows of the census, and both are false only at (T, F).',
      steps: [
        {
          label: 'Row (T, T)',
          formula: '(T \\to T) = T, \\qquad (\\lnot T \\lor T) = (F \\lor T) = T',
          explanation: 'the premise kept and the promise kept — the left side reads T; on the right the failed premise ¬p = F is rescued by the kept promise q = T. Agreement.',
        },
        {
          label: 'Row (T, F)',
          formula: '(T \\to F) = F, \\qquad (\\lnot T \\lor F) = (F \\lor F) = F',
          explanation: 'the leak — premise kept, promise broken; the right side has nothing to rescue it: ¬p = F and q = F. The shared lone F.',
        },
        {
          label: 'Row (F, T)',
          formula: '(F \\to T) = T, \\qquad (\\lnot F \\lor T) = (T \\lor T) = T',
          explanation: 'vacuously true on the left; on the right the negated premise ¬p = T carries the row on its own. Agreement.',
        },
        {
          label: 'Row (F, F)',
          formula: '(F \\to F) = T, \\qquad (\\lnot F \\lor F) = (T \\lor F) = T',
          explanation: 'vacuously true again; the right side is carried by ¬p = T. Agreement — the census closes with four matches in four rows.',
        },
      ],
      result: 'Four rows, four agreements: p → q and ¬p ∨ q are true together and false together at every row — the working meaning of ≡. Both are false only at (T, F), the leak. Equation (1.2) carries the law, the L3 exercise re-runs it on the figure, and the negation ¬(p → q) ≡ p ∧ ¬q is the leak spelled out as a conjunction.',
    },
    {
      kind: 'equation',
      latex: 'p \\to q \\;\\equiv\\; \\lnot p \\lor q \\tag{1.2}',
      note: 'The disjunctive rewrite, Equation (1.2): read every conditional as \u201cthe premise fails or the promise holds\u201d. Verified row by row on all four rows — both columns false only at (T, F) — and the engine\u2019s own conditional function is literally this formula: dm102Imp(p, q) computes ¬p ∨ q.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The converse trap — affirming the consequent',
      text: 'The classic slip, priced once: cashing p → q and then claiming q → p. The census forbids the exchange — the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T). Witness the pair just run: \u201cevery integer divisible by 4 is even\u201d is true, while its converse \u201cevery even integer is divisible by 4\u201d dies at n = 6. In the exam register this slip is called affirming the consequent, and it is the most-trapped single move in GATE logic items. Keep the anatomy table open until 1.4 takes the family to work.',
    },

    /* -------------------------------------------------------------- */
    /* 4. tautology, contradiction, satisfaction                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Tautology, Contradiction, Satisfaction' },
    {
      kind: 'para',
      text: 'A formula\u2019s census entitles it to a verdict about the WHOLE column, not about any single row, and the verdicts come in three classes. A tautology is true at every row — the fingerprint is all T. A contradiction is false at every row — all F. A satisfiable formula is true at at least one row — some T somewhere, the class that contains the tautologies as its extreme case. The classes carve the field completely: every formula is either satisfiable or a contradiction, and the contradictions are exactly the complements of the satisfiable ones. A formula true at some rows and false at others — both verdicts occurring — is called contingent: satisfiable and falsifiable at once, the ordinary citizen of the census. The classification is decidable by brute force for any formula on finitely many variables: build the table, run every row, read the column — the honest-loop spirit of the whole discrete viewpoint, applied to sentences.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Tautology, contradiction, satisfiability',
      text: 'A compound proposition is a TAUTOLOGY when its truth table reads T at every row of the census; a CONTRADICTION when it reads F at every row; and SATISFIABLE when it reads T at at least one row. Thus, p ∨ ¬p is a tautology and p ∧ ¬p is a contradiction; every formula is satisfiable or a contradiction, never both; and a formula with both T and F in its column — true at some rows, false at others — is contingent.',
    },
    {
      kind: 'table',
      caption: 'The three verdict classes, each with its engine-pinned witness on the four-row census.',
      head: ['class', 'column census', 'witness'],
      rows: [
        ['tautology', 'T at all 4 rows', 'p ∨ ¬p — true at every row, the excluded middle in working costume'],
        ['contradiction', 'F at all 4 rows', 'p ∧ ¬p — the demand that p be both true and false; no row can pay it'],
        ['satisfiable, contingent', 'both values occur', '(p ⊕ q) ∧ (p ∨ q) — T at exactly 2 rows, the mixed rows (T, F) and (F, T)'],
        ['satisfiable, leaning', 'T at exactly 1 row', 'p ∧ q — true only where both atoms hold, at (T, T)'],
      ],
    },
    {
      kind: 'example',
      title: 'Worked classification: the three verdicts on one census',
      steps: [
        'Run p ∨ ¬p first: at the rows where p = T, the column reads T ∨ F = T; where p = F, it reads F ∨ T = T — all four rows T, on the (p, q) census just as on the one-variable table: tautology.',
        'Run p ∧ ¬p: where p = T it reads T ∧ F = F; where p = F it reads F ∧ T = F — all four rows F: contradiction.',
        'Run (p ⊕ q) ∧ (p ∨ q): at (T, F), ⊕ reads T and ∨ reads T, so the conjunction reads T; at (F, T) the same T ∧ T = T; at (T, T) and (F, F), ⊕ reads F and the conjunction dies — T at exactly 2 rows.',
        'Read the verdicts: one tautology, one contradiction, one formula true at exactly 2 rows — satisfiable and contingent, both falsifiable rows present.',
      ],
      answer: 'p ∨ ¬p — tautology, T at all four rows; p ∧ ¬p — contradiction, F at all four rows; (p ⊕ q) ∧ (p ∨ q) — satisfiable and contingent, T at exactly the 2 mixed rows.',
    },
    {
      kind: 'para',
      text: 'The satisfiability census deserves one more slow read, because it is the engine\u2019s own pinned witness and the shape the exam register loves. (p ⊕ q) ∧ (p ∨ q) says: the atoms disagree, and at least one of them holds. Walk the four rows. (T, F): ⊕ is T, ∨ is T, conjunction T. (F, T): the same, T. (T, T): ⊕ refuses the agreement, F — the conjunction dies. (F, F): ∨ refuses the double failure, F — the conjunction dies again. So the formula is true at exactly 2 rows, and those two rows are precisely ⊕\u2019s own true rows: wherever ⊕ is T, the ∨ clause is already T, so the conjunction inherits the disagreement pattern unchanged. The formula is ⊕ in a costume — a redundant costume, and the census sees through it. Satisfiable, falsifiable, contingent: two true rows and two false rows, the honest middle of the field.',
    },
    {
      kind: 'para',
      text: 'The last law of the section is the one that moves negation through compounds, and it is verified here twice — on the table and on the integers. De Morgan\u2019s laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q, and dually ¬(p ∨ q) ≡ ¬p ∧ ¬q. Negation passes through ∧ by flipping it to ∨; through ∨ by flipping it to ∧. The table verification runs both sides over the census: ¬(p ∧ q) reads F, T, T, T — false only at (T, T), the one row where the conjunction holds; ¬p ∨ ¬q reads F, T, T, T as well — false only where both negations fail, which is again (T, T). The integer verification is the parity witness: let E mean \u201cx is even\u201d and O mean \u201cx is odd\u201d. An integer cannot be both even and odd, so E ∧ O is false for every integer, and ¬(E ∧ O) holds of every integer; and since every integer fails to be even or fails to be odd — exactly one of the two holds — ¬E ∨ ¬O holds of every integer too. Both sides true along the entire number line: De Morgan verified on the integers, not merely on the table. Figure F5 draws the two grids with identical shadings.',
    },
    {
      kind: 'derivation',
      title: 'De Morgan verified twice: the census and the integers',
      statement: 'Claim: ¬(p ∧ q) ≡ ¬p ∨ ¬q — the two columns agree on all four rows of the census, and both sides hold of every integer for the parity pair E (even), O (odd).',
      steps: [
        {
          label: 'Run the left side',
          formula: '\\lnot (p \\land q): \\; F,\\; T,\\; T,\\; T',
          explanation: 'the negation of the conjunction is false only at (T, T) — the one row where both atoms hold — and true on the other three rows.',
        },
        {
          label: 'Run the right side',
          formula: '\\lnot p \\lor \\lnot q: \\; F,\\; T,\\; T,\\; T',
          explanation: 'the disjunction of the negations is false only where both negations fail — again (T, T), where p and q are both T — and true on the other three rows.',
        },
        {
          label: 'Compare, then dualise',
          formula: '\\lnot (p \\land q) \\equiv \\lnot p \\lor \\lnot q, \\qquad \\lnot (p \\lor q) \\equiv \\lnot p \\land \\lnot q',
          explanation: 'identical columns on all four rows; the dual law checks the same way, both sides false only at (F, F). Negation flips ∧ into ∨ and ∨ into ∧ as it passes through.',
        },
        {
          label: 'The parity witness',
          formula: '\\lnot (E \\land O) \\equiv \\lnot E \\lor \\lnot O',
          explanation: 'no integer is both even and odd, so E ∧ O never holds and the left side holds of every integer; and every integer fails to be even or fails to be odd, so the right side holds of every integer too. The law is witnessed by the whole number line, with 6 and 7 as sample witnesses — 6 fails O, 7 fails E.',
        },
      ],
      result: 'Negation passes through ∧ by flipping it to ∨, and through ∨ by flipping it to ∧ — De Morgan\u2019s laws, verified on all four rows and witnessed on the integers by parity. Figure F5 draws the two grids; the fifth section grows these laws into the quantifier negation laws.',
    },
    {
      kind: 'equation',
      latex: '\\lnot (p \\land q) \\equiv \\lnot p \\lor \\lnot q, \\qquad \\lnot (p \\lor q) \\equiv \\lnot p \\land \\lnot q \\tag{1.3}',
      note: 'De Morgan\u2019s laws, Equation (1.3) — verified row by row on the census and witnessed on the integers by the parity pair: an integer cannot be both even and odd, so ¬(E ∧ O) ≡ ¬E ∨ ¬O holds of every integer. The negation of the satisfiability witness is a one-line drill: ¬((p ⊕ q) ∧ (p ∨ q)) ≡ ¬(p ⊕ q) ∨ ¬(p ∨ q).',
    },
    {
      kind: 'figure',
      caption: 'De Morgan, drawn as two panels: the left grid shades the cells where ¬(E ∧ O) reads T, the right grid shades the cells where ¬E ∨ ¬O reads T — every cell computed by the engine\u2019s own functions, and the two shadings are the same three cells, the top-left (E and O both true) left white on both sides and crossed out in red because no integer ever lands there — an integer cannot be both even and odd. The big ≡ between the panels is the law, witnessed on the whole number line.',
      svg: dm102F5(
        'De Morgan drawn: two 2-by-2 grids over the even/odd pair, one for the negation of the conjunction and one for the disjunction of the negations, with identical shaded regions',
        'Two labelled 2-by-2 grids with rows E = T and E = F and columns O = T and O = F. In each grid the three cells where the displayed formula is true are shaded green with T, and the top-left cell, where both E and O hold, is white with F, crossed out in red and labelled no integer here. A large equivalence sign stands between the grids with the caption same shading, cell by cell, and notes state that both formulas are true at 3 of the 4 cells and hold of every integer.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 5. quantifiers over finite domains                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Quantifiers over Finite Domains' },
    {
      kind: 'para',
      text: 'The first section refused the open sentence \u201cx + 1 = 5\u201d for owning no verdict, and promised that binding was coming. Here it is. An open sentence P(x) becomes a proposition the moment the variable x is bound over a domain — and the two binders of the working toolkit are the universal quantifier ∀ (\u201cfor all\u201d) and the existential quantifier ∃ (\u201cthere exists\u201d). Over a FINITE domain — the only kind this book\u2019s ground floor admits — both quantifiers are honest loops: ∀x P(x) sweeps every element of the domain and asks whether P holds of it; ∃x P(x) sweeps until it finds one element where P holds. Nothing subtler hides inside the symbols at this level: the loop is the meaning. That honesty is the fold\u2019s other face — over infinite domains the loop never halts, and the careful semantics of that case belongs to the Mathematical Logic book; over the finite sets of discrete mathematics, the algorithm below IS the definition.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The universal and the existential quantifier',
      text: 'The UNIVERSAL quantifier ∀ binds the variable of an open sentence P(x) over a domain D: ∀x P(x) is the proposition that is TRUE when P(d) holds for every element d of D, and FALSE when some element fails. The EXISTENTIAL quantifier ∃: ∃x P(x) is TRUE when P(d) holds for at least one element d of D, and FALSE when none does. Thus, over D = {1, 2, 3, 4, 5, 6}, ∀x (x > 0) is TRUE — every element is positive — while ∃x (x = 9) is FALSE — no element is 9. An element d with P(d) true is a WITNESS for the ∃; an element with P(d) false is a COUNTEREXAMPLE that kills the ∀.',
    },
    {
      kind: 'algorithm',
      title: 'The quantifier scan — ∀ and ∃ as honest loops',
      lines: [
        { code: 'input: a finite domain D and a property P(x)', note: 'D is a list you can finish — the discrete ground of 1.1; the property is an open sentence, not yet a proposition' },
        { code: 'FOR-ALL(D, P):                       -- the universal sweep', note: 'the working meaning of ∀' },
        { code: '  verdict <- TRUE', note: '∀ starts optimistic: it claims every element passes, and waits to be contradicted' },
        { code: '  for each x in D, in order:', note: 'the sweep — every element gets asked, none skipped' },
        { code: '    if P(x) is FALSE: verdict <- FALSE; report the witness x; stop', note: 'one failure decides everything — on D = {1, 2, 3, 4, 5, 6}, x = 1 kills ∀x (x > 2) at once' },
        { code: '  return verdict', note: 'a full sweep with no failure returns TRUE — as with ∀x (x > 0)' },
        { code: 'EXISTS(D, P):                       -- the existential sweep', note: 'the working meaning of ∃' },
        { code: '  verdict <- FALSE', note: '∃ starts pessimistic: it claims nothing until a witness appears' },
        { code: '  for each x in D, in order:', note: 'the spotlight sweep' },
        { code: '    if P(x) is TRUE: verdict <- TRUE; report the witness x; stop', note: 'one success decides everything — x = 4 proves ∃x (x = 4) at once' },
        { code: '  return verdict', note: 'a full sweep with no success returns FALSE — as with ∃x (x = 9)' },
      ],
      note: 'Both loops halt because D is finite — the honest-loop reading is exactly what makes the quantifiers computable over discrete domains. Over an infinite domain the sweep never finishes, and there the working reading gives way to the formal theory of the Mathematical Logic book, on the far side of this lesson\u2019s fold.',
    },
    {
      kind: 'figure',
      caption: 'The quantifier scan, drawn on the pinned domain D = {1, 2, 3, 4, 5, 6}: the green number line carries the six elements, the teal ∀ bars sweep above it — the x > 0 sweep passing T at all six dots for TRUE, the x > 2 sweep struck red at the first dot, where x = 1 fails as the witness — and the orange ∃ spotlights work below: the beam on x = 4 certifying ∃x (x = 4) TRUE, and the dashed search for a 9 finding nothing, ∃x (x = 9) FALSE. Every verdict chip is computed from D by the engine\u2019s own every and some loops.',
      svg: dm102F6(
        'The quantifier scan on the domain 1 to 6: two universal sweep bars — one clean and one failing at x = 1 — above a green number line, and two existential spotlights below, one finding x = 4 and one finding no 9',
        'A green horizontal number line carries six labelled dots 1 through 6. Above it, two teal sweep bars: the first, for the claim that every x is greater than 0, shows a green T over each dot and a TRUE verdict; the second, for every x greater than 2, shows a red F over the first dot with a red ring and the label x = 1 fails — the witness, and a FALSE verdict. Below the line, an orange spotlight cone on dot 4 with the label that the beam finds the witness x = 4 and a TRUE verdict, and a dashed orange sweep finding nothing for x = 9 with a FALSE verdict. Notes summarise that one failure flips a universal and one witness proves an existential.',
      ),
    },
    {
      kind: 'para',
      text: 'Now run the scan on the pinned domain — six elements, six honest loops\u2019 worth of ground. The universal pair first. ∀x (x > 0): sweep every element of D = {1, 2, 3, 4, 5, 6} — every one is positive — the clean sweep returns TRUE. ∀x (x > 2): the sweep meets 1 first, 1 > 2 is F, the verdict flips at the very first element — FALSE, with x = 1 the witness, the counterexample that kills the claim in one step. The existential pair next. ∃x (x = 4): the spotlight finds 4 immediately — TRUE, witness x = 4. ∃x (x = 9): the beam sweeps the whole domain and finds nothing — FALSE; an existential dies only when every element has been checked and none qualifies, which is why negating an ∃ demands a ∀. That asymmetry is not an accident of these examples; it is the shape of the negation laws below. Figure F6 draws all four scans, and the table collects the six pinned verdicts.',
    },
    {
      kind: 'table',
      caption: 'The pinned scan on D = {1, 2, 3, 4, 5, 6} — six statements, six verdicts, three witnesses; every row engine-computed.',
      head: ['statement on D', 'verdict', 'witness / reason'],
      rows: [
        ['∀x (x > 0)', 'TRUE', 'every element 1, 2, 3, 4, 5, 6 is positive — the clean sweep'],
        ['∀x (x > 2)', 'FALSE', 'x = 1 fails: 1 > 2 is F — the one-step counterexample'],
        ['¬∀x (x > 2)', 'TRUE', 'the negation of a FALSE claim — one flip'],
        ['∃x (x ≤ 2)', 'TRUE', 'x = 1 witnesses 1 ≤ 2 (x = 2 also qualifies)'],
        ['∃x (x = 4)', 'TRUE', 'x = 4 — the pinned existential witness'],
        ['∃x (x = 9)', 'FALSE', 'no element of D equals 9 — the empty search'],
      ],
    },
    {
      kind: 'para',
      text: 'The negation laws are De Morgan grown to binding strength. To deny that every x passes is to assert that some x fails: ¬∀x P(x) ≡ ∃x ¬P(x). Dually, to deny that some x passes is to assert that every x fails: ¬∃x P(x) ≡ ∀x ¬P(x). The scan prices the first law on real numbers: ¬∀x (x > 2) ≡ ∃x (x ≤ 2) — the left side is TRUE because the ∀ failed, and the right side is TRUE because x = 1 satisfies 1 ≤ 2; the same integer does both jobs, dying as the counterexample and standing as the witness. The working habit the laws buy: when a quantified claim must be negated, trade the quantifier and negate the property — never try to negate the loop itself. The derivation below prices the trade; Equation (1.4) states the pair.',
    },
    {
      kind: 'derivation',
      title: 'The negation law, priced on the scan',
      statement: 'Claim: ¬∀x (x > 2) ≡ ∃x (x ≤ 2) on D = {1, 2, 3, 4, 5, 6} — and the trade is general.',
      steps: [
        {
          label: 'Price the ∀',
          formula: '\\forall x\\,(x > 2): \\; \\text{FALSE, witnessed by } x = 1',
          explanation: 'the universal sweep dies at its first element: 1 > 2 fails, so the claim that every element exceeds 2 is FALSE.',
        },
        {
          label: 'Negate',
          formula: '\\lnot \\forall x\\,(x > 2): \\; \\text{TRUE}',
          explanation: 'the negation of a FALSE claim is TRUE — the left side of the law holds on this domain.',
        },
        {
          label: 'Price the ∃',
          formula: '\\exists x\\,(x \\le 2): \\; \\text{TRUE, witnessed by } x = 1',
          explanation: 'the existential spotlight finds 1 immediately, since 1 ≤ 2 holds — the right side holds too, on the same element.',
        },
        {
          label: 'Name the trade',
          formula: '\\lnot \\forall x\\, P(x) \\;\\equiv\\; \\exists x\\, \\lnot P(x)',
          explanation: 'to deny \u201cevery x passes\u201d is to assert \u201csome x fails\u201d: the failed element IS the witness — one integer, two jobs. Dually, ¬∃x P(x) ≡ ∀x ¬P(x): to deny \u201csome x passes\u201d is to assert \u201cevery x fails\u201d.',
        },
      ],
      result: 'The equivalence holds on the scan, and the argument never used anything about the property beyond its shape: the negation laws, Equation (1.4), are De Morgan\u2019s laws grown from connectives to binders. The witness-hunting craft they license is named forward to lesson 1.4, where it becomes the contradiction technique.',
    },
    {
      kind: 'equation',
      latex: '\\lnot \\forall x\\, P(x) \\equiv \\exists x\\, \\lnot P(x), \\qquad \\lnot \\exists x\\, P(x) \\equiv \\forall x\\, \\lnot P(x) \\tag{1.4}',
      note: 'The quantifier negation laws, Equation (1.4): the quantifier flips and the property negates — priced on D = {1, 2, 3, 4, 5, 6}, where x = 1 kills ∀x (x > 2) and proves ∃x (x ≤ 2) at once. De Morgan\u2019s pair (1.3) is the connective-level shadow of these same laws.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The counterexample craft',
      text: 'The witness economy, learned once and spent forever: a ∀ claim dies to ONE counterexample — x = 1 alone kills ∀x (x > 2) on D — and an ∃ claim lives from ONE witness — x = 4 alone proves ∃x (x = 4). Never audit the whole domain when one element settles the verdict: hunt the witness, name it, stop. Lesson 1.4 turns this craft into proof techniques — the contrapositive rewrite and the contradiction hunt both live on witness-hunting — and the exam register pays for it on every paper.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the toolkit at work                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Toolkit at Work' },
    {
      kind: 'para',
      text: 'The toolkit\u2019s payoff is that definitions stop being prose. Take the oldest pair in the number-theory wing of this book. \u201cn is even\u201d means: some integer k has n = 2k — in symbols ∃k (n = 2k). \u201cn is odd\u201d means: some integer k has n = 2k + 1 — ∃k (n = 2k + 1). Both definitions are existential claims, and the witness economy applies immediately: to certify that 6 is even you PRODUCE the witness k = 3, since 6 = 2 · 3; to certify that 7 is odd you produce k = 3 again, since 7 = 2 · 3 + 1. No witness, no certification — the working meaning of ∃, carried from the table into the arithmetic. Equation (1.5) states the pair, and the example below does the more instructive job: it negates one.',
    },
    {
      kind: 'equation',
      latex: '\\text{even: } \\exists k\\,(n = 2k), \\qquad \\text{odd: } \\exists k\\,(n = 2k + 1) \\tag{1.5}',
      note: 'The parity definitions, Equation (1.5) — the shape every working definition takes: a quantifier, a variable, an equation. Reading definitions this way is the habit the whole discrete book runs on; and the parity pair is the same E/O pair that witnessed De Morgan in the fourth section.',
    },
    {
      kind: 'example',
      title: 'Worked negation: what \u201cn is not even\u201d forces',
      steps: [
        'Write the claim symbolically: \u201cn is even\u201d is ∃k (n = 2k) — an existential with a witness to produce.',
        'Negate it: ¬∃k (n = 2k).',
        'Apply the negation law, ¬∃ = ∀¬: the negation is ∀k (n ≠ 2k) — NO integer doubles to n, and now the burden is universal: every k must fail.',
        'Recognise the verdict: n is odd — failing to be even means being odd, the parity law the fourth section witnessed as De Morgan\u2019s ¬(E ∧ O) ≡ ¬E ∨ ¬O read along the number line.',
        'Check on n = 7: the evens 2, 4, 6, 8, 10 all miss 7, and k = 3 witnesses the odd side, 7 = 2 · 3 + 1 — the negation delivered exactly the odd definition.',
      ],
      answer: '¬∃k (n = 2k) ≡ ∀k (n ≠ 2k) — \u201cnot even\u201d forces \u201codd\u201d; at n = 7 every k fails to double to 7, and k = 3 witnesses 7 = 2 · 3 + 1.',
    },
    {
      kind: 'para',
      text: 'How many connectives COULD there be? The toolkit taught six, but the census question is sharper: how many truth functions exist at each arity — and the answer is computed, not decreed. A unary truth function consumes one variable, so its table has 2 rows, and each row\u2019s output is a free choice between T and F: 2 × 2 = 4 unary connectives in all — negation ¬, the identity that outputs its input, always-T and always-F. A binary truth function consumes two variables, so its table has the 4 census rows, and again each output row is free: $2^{2^{2}} = 16$ binary connectives — sixteen, and Figure F7 draws every one of them, indexed 0 to 15 by the output column read from the top row down. The counting argument is the whole proof, and it is the same doubling 1.1 pinned on its way to 1024: four free binary choices give 2 · 2 · 2 · 2 = 16. Three variables would give 8 rows and 2⁸ = 256 three-place truth functions — the census generalises, with n variables giving $2^{2^{n}}$ n-ary connectives — but the working register lives at the first two rungs, where the five named columns sit at their indices: ∧ at 8, ∨ at 14, ⊕ at 6, → at 13, ↔ at 9, alongside the constants ⊤ and ⊥, the projections p and q, their negations ¬p and ¬q, NAND, NOR, and the two one-way conjunctions ¬p ∧ q and p ∧ ¬q.',
    },
    {
      kind: 'table',
      caption: 'The connective census — computed, not decreed: arity fixes the table height, and each row of output is a free binary choice.',
      head: ['arity', 'rows in the table', 'census of truth functions'],
      rows: [
        ['1 variable (p)', '2 rows', '4 unary connectives: ¬, the identity, always-T, always-F'],
        ['2 variables (p, q)', '4 rows', '16 binary connectives — all sixteen drawn and indexed in Figure F7'],
        ['3 variables (p, q, r)', '8 rows', '256 — the census doubles again at the next rung, and so on without end'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The connective census, drawn in full: all 16 binary truth functions as a 4-by-4 panel of output columns, each mini-column showing its four computed T/F outputs with its index k = 0 to 15 — the index, read in binary from the top row down, IS the output column, so k = 8 reads 1000, the ∧ column, and k = 14 reads 1110, the ∨ column. The five connectives this lesson names — ∧ at 8, ∨ at 14, ⊕ at 6, → at 13, ↔ at 9 — are ringed in teal and tagged in amber; the footnote prices the unary census at 4.',
      svg: dm102F7(
        'The connective census: all sixteen binary truth functions as a four-by-four panel of output columns indexed 0 to 15, with the five lesson connectives ringed',
        'Sixteen mini truth columns arranged four by four, each showing its four computed output values T or F in green and red chips, headed by an index from k = 0 to k = 15 and tagged below by its symbol or role — for example never-true, NOR, not-p, exclusive or, NAND, AND, if-and-only-if, implies, OR and always-true. The columns for AND at index 8, OR at 14, exclusive or at 6, implication at 13 and the biconditional at 9 are ringed in teal with amber tags. Notes explain that each index read in binary from the top row is the output column, and that one variable gives only 4 unary connectives.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam register — GATE CS and the logic items',
      text: 'Logic is a standing fixture of the GATE CS paper and of university entrance alike. Count on four drills, all owned by this lesson: truth-table classification (which option is a tautology, which is satisfiable), the anatomy of the implication and its lone false row, De Morgan rewires, and quantifier negation over small domains. The pocket rules that win the marks: run the four-row census rather than trusting intuition; the leak is only at (T, F); ⊕ is disagreement, ↔ is agreement, each true at exactly 2 rows; and trade ∀ for ∃ under negation with the property flipped. The L4 and L5 exercise sets below are written in exactly that register — exam-style, drilled honestly, never sold as past-paper quotes.',
    },
    {
      kind: 'para',
      text: 'The toolkit is assembled; the rest of the chapter is employment. Lesson 1.3 puts it to work on sets, functions and sequences: the set operations meet De Morgan again, the function properties — one-to-one, onto — are read through ∀ and ∃, and the inclusion–exclusion censuses are priced with the same ∧ and ∨. Lesson 1.4 returns to the implication with the proof techniques — contrapositive and contradiction — that this lesson only pointed at: the anatomy is named here, the exploitation is 1.4\u2019s. And the fold holds to the last line: the formal theory — derivations, soundness, completeness, the semantics of quantifiers over infinite domains — stays in the Mathematical Logic book, referenced by name and never taught here. On this side of the fold the symbols remain instruments, run on finite censuses, and every claim the discrete book will ever make stands on the working kit this lesson assembled.',
    },


    /* -------------------------------------------------------------- */
    /* quiz (key [2, 0, 4, 1, 2] — PINNED, exact 20412)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'How many rows does the truth table of a formula with three propositional variables p, q, r carry?',
          options: [
            '3 — one per variable',
            '6 — each variable contributes two assignments to a shared pool',
            '8 — each of the three variables independently takes T or F, and 2 × 2 × 2 = 8',
            '9 — the three variables pair into three ordered pairs, each read two ways',
            '16 — the census of binary connectives doubles it once more',
          ],
          answer: 2,
          explain: 'The row census is a product census: each variable independently takes two truth values, so three variables give $2 \\times 2 \\times 2 = 8$ rows — option (c), the doubling ladder of Figure F3. Option (a) counts the variables, not the assignments. Option (b) would need the rows to be shared across variables, but assignments are independent — that independence is exactly the multiplication principle at work. Option (d) invents a pairing census that the ladder contradicts: the ladder doubles with each new variable, 2 → 4 → 8, never adding. Option (e) confuses two different censuses: the 16 counts the binary CONNECTIVES (the output columns), while the rows count the INPUT assignments — Figure F7 keeps the two apart.',
        },
        {
          q: 'The implication p → q is FALSE at exactly one of the four rows. Which?',
          options: [
            '(T, F) — the promise was made and then broken: the one leak in the valve',

            '(F, F) — nothing was promised and nothing happened, so the promise broke',
            '(F, T) — the antecedent failed, which voids the promise against the conclusion',
            '(T, T) — a true promise with a true conclusion is somehow void',
            'it is false at two rows, the disagreement rows (T, F) and (F, T)',
          ],
          answer: 0,
          explain: 'The implication is a promise: only a MADE promise that is BROKEN is false — the row (T, F), where p holds and q fails, is the one leak — option (a), the red lane of the monolith table. Option (e) is the strongest possible row: promise made, promise kept. Options (b) and (c) are the vacuous rows — no promise was made (p is false), so the implication is TRUE there, however unnatural it first feels; that is the empty-room honesty priced in section 3. Option (e) hands the implication the XOR census — ⊕ is true at exactly the two disagreement rows, but that is the WRONG connective; disagreement is ⊕\u2019s job, and p → q fails only at one row.',
        },
        {
          q: 'Which formula is a TAUTOLOGY — true on all rows of its table?',
          options: [
            'p ∧ ¬p — a variable and its negation',
            'p → q — the promise',

            'p ⊕ q — disagreement',
            'p ↔ q — agreement',
            'p ∨ ¬p — the excluded middle',
          ],
          answer: 4,
          explain: 'A tautology holds on EVERY row. p ∨ ¬p holds whether p is true or false — the law of the excluded middle, option (e), the classic tautology. Option (b) is its mirror, the contradiction p ∧ ¬p: false on every row. Options (c) and (d) are the two 2-row witnesses: ⊕ true at exactly the disagreement rows, ↔ at exactly the agreement rows — satisfiable, never tautological. Option (e) fails at (T, F), as the previous question just established. The verdict classes: tautology (all rows), contradiction (no rows), satisfiable (some rows) — only (b) clears the all-rows bar.',
        },
        {
          q: 'On the domain D = {1, 2, 3, 4, 5, 6}, the statement ∀x D(x > 2) is FALSE. Which single fact is the cleanest refutation?',
          options: [
            'the witness x = 6: 6 > 2 is true, which somehow disqualifies the claim',

            'the witness x = 1: 1 > 2 is false, so the universal claim already leaks',
            'no refutation exists: all six elements of D exceed 2',
            'the claim is not false but meaningless, because D is a set, not a proposition',
            'the refutation needs two witnesses, x = 1 and x = 2, because a universal needs two failures',
          ],
          answer: 1,
          explain: 'A universal claim falls to ONE counterexample: x = 1 sits in D with 1 > 2 false, so ∀x D(x > 2) is false — option (b), the leftmost dot of the scan figure. One failed instance is the whole refutation; that economy is the point of the craft. Option (a) reads a positive instance as damaging — it confirms rather than refutes. Option (c) is simply wrong about the arithmetic: 1 and 2 do not exceed 2. Option (d) mistakes the domain for a proposition — the QUANTIFIED statement is the proposition, and D is just its universe. Option (e) inflates the requirement: negation trades ONE failing witness (∃x with the property false) — never two — as the law ¬∀x P(x) = ∃x ¬P(x) states.',
        },
        {
          q: 'De Morgan\u2019s law rewrites ¬(p ∧ q). Which option is the equivalent formula?',
          options: [
            '¬p ∧ ¬q — flip each and keep the AND',
            'p ∨ q — drop the negation and hope',
            '¬p ∨ ¬q — flip each and trade the AND for an OR',

            '¬p ↔ ¬q — agreement of the negations',
            '¬(p ∨ q) — the negation migrates inside untouched',
          ],
          answer: 2,
          explain: 'De Morgan: the negation of an AND is the OR of the negations — ¬(p ∧ q) ≡ ¬p ∨ ¬q, option (e), the two-panel figure\u2019s lesson: the NOT-AND region is exactly the union of the NOT-p cells with the NOT-q cells. Option (e) keeps the AND — the classic misremembering; ¬p ∧ ¬q is the negation of p ∨ q, the OTHER panel of the pair. Option (b) drops the negation entirely, leaving a formula false at (F, F) where ¬(p ∧ q) is true. Option (c) migrates the negation without flipping the connective — the error the law exists to prevent. Option (d) imports the biconditional, which shares two rows with the truth but disagrees at (T, F) and (F, T). The parity witness ran the same law in prose: no integer is both even and odd — so each integer is non-even OR non-odd.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Tables, Leaks, Quantifiers',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Classify each sentence as a proposition or not: (i) "5 is prime"; (ii) "Is 5 prime?"; (iii) "x + 1 = 4"; (iv) "Shut the door"; (v) "3 + 4 = 8".',
            solution: [
              'Run the sorter: a proposition must be declarative and carry a definite truth value.',
              'Take (i): "5 is prime" is declarative and TRUE — a proposition.',
              'Take (ii): a question has no truth value — not a proposition.',
              'Take (iii): with x free the sentence is open — not a proposition until x is pinned.',
              'Take (iv): a command has no truth value — not a proposition.',
              'Take (v): "3 + 4 = 8" is declarative and FALSE — still a proposition; truth is required, not politeness.',
            ],
            answer: '(i) proposition (true); (ii) not; (iii) not, x is free; (iv) not; (v) proposition (false).',
          },
          {
            q: 'Write the full truth table column for p → q and mark the leak.',
            solution: [
              'Recall the promise reading: false only when the promise is made and broken.',
              'Row (T, T): promise made, promise kept — T.',
              'Row (T, F): promise made, promise broken — F, THE LEAK.',
              'Row (F, T) and row (F, F): no promise on the table — vacuously T.',
            ],
            answer: 'p → q reads T, F, T, T down the four rows — false at (T, F) alone.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Show by a four-row table that ¬(p ∨ q) and ¬p ∧ ¬q are equivalent.',
            solution: [
              'Build both columns on the census rows (T, T), (T, F), (F, T), (F, F).',
              'Take (T, T): p ∨ q is T, so ¬(p ∨ q) is F; ¬p ∧ ¬q needs both negations true, but p is T — F.',
              'Take (T, F): p ∨ q is T, negation F; ¬p is F — so ¬p ∧ ¬q is F.',
              'Take (F, T): likewise F and F.',
              'Take (F, F): p ∨ q is F, so ¬(p ∨ q) is T; ¬p is T and ¬q is T — the AND is T.',
              'Hence both columns read F, F, F, T — identical on all four rows, which is the definition of equivalence.',
            ],
            answer: 'Both formulas read F, F, F, T on the census — ¬(p ∨ q) ≡ ¬p ∧ ¬q, the second De Morgan panel.',
            figures: [
              {
                caption: 'Solved on the figure: the five-column census with the agreement row (F, F) tinted — the AND of the negations lives exactly where the OR died, on all four rows.',
                svg: dm102S1(),
              },
            ],
          },
          {
            q: 'On D = {1, 2, 3, 4, 5, 6} decide, with a witness when false: (i) ∀x D(x > 0); (ii) ∃x D(x = 4); (iii) ∃x D(x = 9); (iv) ∀x D(x > 2).',
            solution: [
              'Scan the domain dot by dot — the quantifier sweep of the figure.',
              'Take (i): every element 1 through 6 is positive — TRUE, no witness needed beyond the scan itself.',
              'Take (ii): the dot 4 sits in D — TRUE with witness x = 4.',
              'Take (iii): 9 is not among the six dots — FALSE.',
              'Take (iv): the dot 1 fails the test (1 > 2 is false) — FALSE, refuted by the single witness x = 1.',
            ],
            answer: '(i) TRUE; (ii) TRUE (x = 4); (iii) FALSE; (iv) FALSE (witness x = 1).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Verify the equivalence p → q ≡ ¬p ∨ q column by column on all four rows.',
            solution: [
              'Lay the four census rows: (T, T), (T, F), (F, T), (F, F).',
              'Row (T, T): p → q is T; ¬p is F, so ¬p ∨ q is T — match.',
              'Row (T, F): p → q is F; ¬p is F and q is F, so the OR is F — match at the leak.',
              'Row (F, T): p → q is T vacuously; ¬p is T, so the OR is T — match.',
              'Row (F, F): p → q is T; ¬p is T, so the OR is T — match.',
              'Hence four matches on four rows: the implication IS a disjunction in disguise — the rewire every exam option tries to hide.',
            ],
            answer: 'p → q and ¬p ∨ q agree on all four rows — equivalent formulas.',
            figures: [
              {
                caption: 'Solved on the figure: the six-column rewire table with the leak row (T, F) tinted — four matches on four rows, the implication revealed as a disjunction in disguise.',
                svg: dm102S2(),
              },
            ],
          },
          {
            q: 'A formula in three variables has 8 rows. Its truth column has exactly one T. Is it satisfiable? Is it a tautology? Could it be a contradiction?',
            solution: [
              'Recall the three verdict classes by row count: tautology (all rows T), contradiction (no rows T), satisfiable (at least one row T).',
              'The column holds one T among the 8 rows — at least one satisfying assignment exists, so the formula is satisfiable.',
              'A tautology would need all 8 rows T — this column has 7 F\u2019s, so no.',
              'A contradiction would need zero T\u2019s — this column has one, so no.',
              'Hence the verdict: satisfiable and nothing stronger — and the single T row is the witness assignment the solver would hunt.',
            ],
            answer: 'Satisfiable (one T row witnesses it); neither tautology nor contradiction.',
          },
          {
            q: 'Negate each statement into plain words: (i) "every student passed"; (ii) "some student failed"; (iii) "no student failed".',
            solution: [
              'Trade the quantifier and flip the property — ¬∀ = ∃¬ and ¬∃ = ∀¬.',
              'Take (i): the negation of a universal is an existential of the failure — "some student did NOT pass".',
              'Take (ii): the negation of an existential is a universal of the flip — "EVERY student passed".',
              'Take (iii): "no student failed" says ∀x (x did not fail); its negation is ∃x (x failed) — "some student failed".',
            ],
            answer: '(i) some student did not pass; (ii) every student passed; (iii) some student failed.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'exam-style — GATE register. Which of these is a tautology?',
            solution: [
              'Test each against the row census rather than trusting the look of the formula.',
              'Take (a) (p → q) → p: at p = F, q = F the inner p → q is T and the outer T → F is F — not a tautology.',
              'Take (b) p ∨ ¬p: both rows of the p-column leave one disjunct true — tautology on sight, the excluded middle.',
              'Take (c) p → (q → p): read the inner: if q → p were F, then q is T and p is F — but then the outer antecedent p is F, making the whole implication T — in fact also a tautology by the vacuous route.',
              'So the census catches TWO tautologies among the options: (b) and (c) — an exam with a single-answer wording would need (b) as the intended pick; the honest table work is what separates them.',
            ],
            answer: 'p ∨ ¬p is the guaranteed tautology (and p → (q → p) also survives all rows by the vacuous route).',
          },
          {
            q: 'exam-style — GATE register. The formula (p ⊕ q) ∧ (p ∨ q) is true at exactly how many of the four rows? Name them.',
            solution: [
              'Compute the two conjuncts per row.',
              'Row (T, T): ⊕ is F — the conjunction dies; row (F, F): ⊕ is F again — dies.',
              'Row (T, F): ⊕ is T, p ∨ q is T — the formula holds.',
              'Row (F, T): ⊕ is T, the OR is T — holds.',
              'Hence exactly 2 of 4 rows: the disagreement rows — the satisfiability census of the pinned witness.',
            ],
            answer: 'Exactly 2 rows: (T, F) and (F, T).',
          },
          {
            q: 'exam-style — GATE register. Write ¬(∀x (P(x) → Q(x))) as an existential, in words.',
            solution: [
              'Push the negation through the quantifier first: ¬∀ = ∃¬.',
              'So the target becomes ∃x ¬(P(x) → Q(x)).',
              'Now rewire the inner implication by the leak: ¬(P → Q) ≡ P ∧ ¬Q.',
              'Hence ∃x (P(x) ∧ ¬Q(x)) — there exists an x that HAS the property and FAILS the conclusion.',
              'In words: some x satisfies P but not Q — the counterexample craft in one line.',
            ],
            answer: '∃x (P(x) ∧ ¬Q(x)) — some x has property P and fails Q.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'exam-style — GATE register. How many of the 16 binary truth functions are tautologies on their four input rows? How many are contradictions? How many are satisfiable?',
            solution: [
              'A binary truth function is a choice of output column: 4 rows, each T or F — 2 × 2 × 2 × 2 = 16 columns.',
              'A tautology needs all four outputs T — exactly ONE such column exists.',
              'A contradiction needs all four F — exactly one such column again.',
              'A column is satisfiable when at least one T appears: all except the all-F column, so 16 − 1 = 15.',
              'Hence the census: 1 tautology, 1 contradiction, 15 satisfiable — and 14 that are neither extreme.',
            ],
            answer: '1 tautology, 1 contradiction, 15 satisfiable (14 strictly between).',
            figures: [
              {
                caption: 'Solved on the figure: the sixteen output columns drawn in full — the all-F column at the far left is the lone contradiction, the all-T at the far right the lone tautology, and the fourteen between are the satisfiable middle.',
                svg: dm102S3(),
              },
            ],
          },
          {
            q: 'exam-style — GATE register. On the domain {2, 4, 6, 8}, evaluate ∀x ∃y (y > x) and ∃y ∀x (y > x), and explain why the two answers differ.',
            solution: [
              'Read the first with the inner quantifier free to depend on x: for each even input, hunt a bigger one.',
              'Take each x in turn: for 2 pick y = 4; for 4 pick y = 6; for 6 pick y = 8; for 8 pick… the domain tops out — no y exceeds 8.',
              'So ∀x ∃y (y > x) is FALSE — the x = 8 pass fails.',
              'Read the second with ONE y promised first: it must beat every x at once, so y > 8 is required — impossible on this domain.',
              'FALSE as well — but for a different reason: the first fails at the maximal element, the second fails at the order of the quantifiers.',
              'Swap the domain to {2, 4, 6} and the first becomes TRUE (every element has a bigger neighbour) while the second still fails (no single y exceeds all) — the order of ∀ and ∃ is load-bearing.',
            ],
            answer: 'Both FALSE on {2, 4, 6, 8}: the first dies at x = 8, the second needs a y above everything — and on {2, 4, 6} the first lives while the second still dies: quantifier order matters.',
          },
          {
            q: 'exam-style — university register. Three colleagues each assert one of: A: "everyone brought a laptop"; B: "someone did not bring a laptop"; C: "no one forgot a charger". Write each symbolically over the colleague domain and decide which pairs are negations of each other.',
            solution: [
              'Fix the domain D of colleagues; the properties: L(x) = x brought a laptop, C(x) = x forgot a charger.',
              'A says ∀x L(x); B says ∃x ¬L(x); C says ¬∃x C(x), equivalently ∀x ¬C(x).',
              'Compare A with B: ¬∀x L(x) ≡ ∃x ¬L(x) — B is exactly the negation of A.',
              'Compare C with A or B: C speaks about chargers, A and B about laptops — different predicates, no negation relation.',
              'Hence only A and B form a negation pair — and they cannot both be true on the same domain.',
            ],
            answer: 'A: ∀x L(x); B: ∃x ¬L(x); C: ¬∃x C(x) ≡ ∀x ¬C(x); A and B are mutual negations.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Argue that there are exactly $2^{2^n}$ truth functions of n variables, and specialise to n = 2.',
            solution: [
              'A truth function of n variables is defined by its output on each input row.',
              'The input census: n variables each independently T or F give $2^n$ rows — the doubling ladder.',
              'The output census: each of those $2^n$ rows independently takes T or F, giving $2^{2^n}$ distinct output columns.',
              'Two functions are equal exactly when their columns agree row by row, so distinct columns are distinct functions.',
              'Specialise: n = 2 gives $2^{2^2} = 2^4 = 16$ binary truth functions — the census figure drawn in full.',
              'And n = 1 gives $2^{2^1} = 4$ unary functions — the flip ¬p, the identity p, and the two constants.',
            ],
            answer: '$2^{2^n}$ truth functions; 16 at n = 2, 4 at n = 1 — the output-column census.',
          },
          {
            q: 'Prove that ¬(p → q) ≡ p ∧ ¬q using only row-by-row computation, and explain why this is called the counterexample shape.',
            solution: [
              'Compute the left side: ¬(p → q) is true exactly when p → q is false — at the single leak row (T, F).',
              'Compute the right side: p ∧ ¬q needs p true and q false — again exactly (T, F).',
              'Both sides live on the same single row, so the columns agree on all four rows — equivalent.',
              'Now the reading: to REFUTE a universal claim ∀x (P(x) → Q(x)) you must exhibit an x with P(x) true and Q(x) false.',
              'That witness is precisely a row where the implication leaks — and the negation formula p ∧ ¬q names the shape of that witness.',
              'Hence "the counterexample shape": the negation of an implication is not another implication — it is the conjunction of the kept promise and the broken conclusion.',
            ],
            answer: '¬(p → q) ≡ p ∧ ¬q, both true only at (T, F) — the exact shape of a counterexample.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards                                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The implication, rewired',
      latex: 'p \\rightarrow q \\;\\equiv\\; \\neg p \\;\\lor\\; q',
      note: 'false only at the leak row (T, F); every vacuous row reads T — the promise valve in disjunction form, the rewire the GATE options hide.',
    },
    {
      kind: 'formula',
      name: 'De Morgan\u2019s pair',
      latex: '\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q \\qquad \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q',
      note: 'the negation of an AND is the OR of the negations, and vice versa — the law verified on the table and on the parity witness: no integer is both even and odd.',
    },
    {
      kind: 'formula',
      name: 'The quantifier negation laws',
      latex: '\\neg \\forall x\\, P(x) \\equiv \\exists x\\, \\neg P(x) \\qquad \\neg \\exists x\\, P(x) \\equiv \\forall x\\, \\neg P(x)',
      note: 'trade the quantifier, flip the property — one failed witness refutes a universal; one success witnesses an existential.',
    },
    {
      kind: 'formula',
      name: 'The row census',
      latex: '\\text{rows}(n\\text{ variables}) = 2^n',
      note: 'each variable independently T or F — 2 rows at n = 1, 4 at 2, 8 at 3, 16 at 4: the doubling ladder.',
    },
    {
      kind: 'formula',
      name: 'The connective census',
      latex: '\\text{truth functions} = 2^{2^n}',
      note: '16 binary connectives at n = 2, 4 unary at n = 1 — the output-column census; among the binary sixteen sit exactly one tautology and one contradiction.',
    },
    {
      kind: 'formula',
      name: 'The counterexample shape',
      latex: '\\neg(p \\rightarrow q) \\equiv p \\land \\neg q',
      note: 'the negation of an implication is the kept promise AND the broken conclusion — the exact shape of a refuting witness.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'proposition', def: 'A declarative sentence that carries exactly one truth value, true or false. Questions, commands and open sentences (with free variables) are not propositions; a false statement still is. The sorter of Figure F1 runs on this definition alone, and every later structure of the book — sets, functions, graphs — is interrogated through propositions about it.' },
        { term: 'truth table', def: 'The complete census of a formula\u2019s truth value across every assignment to its variables. The row count is 2ⁿ for n variables — 4 rows for p and q, 8 for three variables, doubling with each new variable; the census is finite, which is exactly why the discrete world can run it.' },
        { term: 'connective', def: 'An operator that builds compound propositions from simpler ones: ¬ (negation), ∧ (and), ∨ (or), ⊕ (exclusive or), → (implication), ↔ (biconditional). There are exactly 16 binary connectives and 4 unary ones — the output-column census — and the six in service here cover all the argument shapes the book needs.' },
        { term: 'implication', def: 'The promise p → q: false only when the promise is made and broken — the single leak row (T, F). All three other rows read TRUE, including the vacuous rows where p is false; the anatomy (converse q → p, inverse ¬p → ¬q, contrapositive ¬q → ¬p) is named here and proved in lesson 1.4.' },
        { term: 'vacuous truth', def: 'The honesty that an implication with a false antecedent is true, and a universal over an empty domain is true — "every dragon in this room is asleep" holds because the room has no dragons. The empty set\u2019s universal claims all pass for free; the reader meets the same law again as the empty-room witness of 1.4\u2019s proof costumes.' },
        { term: 'tautology', def: 'A formula true on EVERY row of its truth table — the all-T column. p ∨ ¬p is the standing example; among the sixteen binary connectives exactly one output column is all T. A formula with no T rows is a contradiction; with at least one, satisfiable.' },
        { term: 'satisfiability', def: 'The property of having at least one row where the formula reads TRUE — the one-T census. (p ⊕ q) ∧ (p ∨ q) is satisfiable at exactly the two disagreement rows; a tautology is the maximal case, a contradiction the failure. The satisfiability question is the quietly deep one — the CS shelf\u2019s complexity chapter prices it.' },
        { term: 'quantifier', def: 'The operator that ranges a predicate over a domain: ∀x P(x) asserts P of every element (the sweep bar), ∃x P(x) asserts it of at least one (the spotlight). Over finite domains each is an honest finite scan — a loop, not a leap of faith — and negation trades one for the other with the property flipped.' },
        { term: 'the De Morgan laws', def: 'The two rewires ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q: the negation of an AND is the OR of the negations, and vice versa. Verified row by row on the table and on the parity witness in prose, they return as the set-algebra laws of 1.3 and the Boolean-algebra laws of chapter 8 — the same law read in three costumes.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* the walked close                                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The sorter decided what counts as a proposition and left questions, commands and open sentences outside the gate. The connectives arrived with their four-row census, and the monolith table displayed all six at once: the leak of the implication at (T, F) alone, the disagreement of ⊕ and the agreement of ↔ at exactly two rows each, the excluded middle and its mirror as the standing tautology and contradiction. The implication was read as a promise — vacuous rows and all — and rewired into ¬p ∨ q column by column. De Morgan\u2019s pair was verified twice, on the table and on the parity witness, and the quantifier scan over {1, 2, 3, 4, 5, 6} traded ∀ for ∃ under negation with the property flipped, the witness x = 1 refuting a universal in one stroke. The census closed the account: 2ⁿ rows for n variables, 16 binary connectives, four unary ones, and among the sixteen exactly one tautology and one contradiction. Next lesson the toolkit goes to work: sets meet the builder notation, the algebra of sets meets De Morgan again, and the sequences bring the sigma sums the discrete world runs on. The machinery is assembled; 1.3 switches it on.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm103 seat:     */
/* green-ink / teal / amber family, the discrete-census hues; every    */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm103c and dm103f, never a bare dm)                                 */
/* ------------------------------------------------------------------ */
const dm103c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the set circles
  teal: '#0d9488', // vivid teal — curves, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, region fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const dm103f = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm103 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)       */
/* ------------------------------------------------------------------ */
const dm103Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm103c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm103f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm103Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm103c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm103f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm103c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm103Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm103c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm103Dot = (x: number, y: number, color = dm103c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm103Circ = (cx: number, cy: number, r: number, color = dm103c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm103Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm103Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** a rounded element chip with its label centred inside */
const dm103Chip = (
  x: number, y: number, s: string,
  fill = dm103c.panel, stroke = dm103c.green, color = dm103c.ink, h = 24,
): string => {
  const w = 20 + s.length * 7.4
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>` +
    `<text x="${x}" y="${(y + 4.4).toFixed(1)}" font-family="${dm103f}" font-size="12.5" fill="${color}" text-anchor="middle" font-weight="700">${s}</text>`
}

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm103Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm103Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm103c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm103Line(sx, sy, ex, ey, color, w, dash) + dm103Head(x2, y2, ux, uy, color) +
    (both ? dm103Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm103Badge = (x: number, y: number, s: string, ring = dm103c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm103c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${dm103f}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm103Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two notations: the roster lists on the left    */
/* (E = {0,2,4,6,8} in braces, membership reads); the builder gates    */
/* on the right (U = {0,…,9} through the predicate P(x): x is even,    */
/* the passers to E, the rejected to U − E = the odds)                 */
/* ------------------------------------------------------------------ */
const dm103F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE TWO NOTATIONS — THE ROSTER LISTS, THE BUILDER GATES', 13, dm103c.ink, 'middle', '700'))
  // ---- left panel: the roster
  parts.push(dm103Rect(20, 34, 350, 300, dm103c.panel, 0.5, dm103c.sep, 1.4))
  parts.push(dm103Txt(195, 58, 'THE ROSTER — EVERY ELEMENT LISTED', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(56, 196, '{', 46, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(334, 196, '}', 46, dm103c.green, 'middle', '700'))
  for (let i = 0; i < 5; i++) {
    parts.push(dm103Chip(102 + i * 46, 190, `${2 * i}`, dm103c.panel2, dm103c.orange))
  }
  parts.push(dm103Txt(195, 240, 'E = {0, 2, 4, 6, 8} — five elements', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(195, 262, 'order ignored, repetition ignored:', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(195, 280, '{8, 6, 4, 2, 0} names the same set', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(195, 306, '2 ∈ E — true', 11.5, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(195, 326, '3 ∉ E — 3 fails the even test', 11.5, dm103c.red, 'middle', '700'))
  // ---- right panel: the builder
  parts.push(dm103Rect(390, 34, 350, 300, dm103c.panel2, 0.5, dm103c.sep, 1.4))
  parts.push(dm103Txt(565, 58, 'THE BUILDER — A DOMAIN AND A GATE', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(565, 80, 'U = {0, 1, 2, …, 9} — declared first, honest and local', 10.5, dm103c.tealInk, 'middle', '600'))
  for (let d = 0; d <= 9; d++) {
    parts.push(dm103Chip(424 + d * 31, 108, `${d}`, dm103c.white, d % 2 === 0 ? dm103c.green : dm103c.red))
  }
  parts.push(dm103Rect(404, 134, 322, 30, dm103c.sep, 0.7, dm103c.amber, 1.6))
  parts.push(dm103Txt(565, 154, 'THE GATE — the predicate P(x): x is even', 11.5, dm103c.ink, 'middle', '700'))
  // the two verdict boxes
  parts.push(dm103Rect(404, 196, 150, 92, dm103c.panel, 0.85, dm103c.green, 1.8))
  parts.push(dm103Txt(479, 214, 'PASSES — E', 11, dm103c.green, 'middle', '700'))
  parts.push(dm103Chip(441, 240, '0', dm103c.white, dm103c.green))
  parts.push(dm103Chip(479, 240, '2', dm103c.white, dm103c.green))
  parts.push(dm103Chip(517, 240, '4', dm103c.white, dm103c.green))
  parts.push(dm103Chip(460, 268, '6', dm103c.white, dm103c.green))
  parts.push(dm103Chip(498, 268, '8', dm103c.white, dm103c.green))
  parts.push(dm103Rect(574, 196, 150, 92, dm103c.white, 0.9, dm103c.red, 1.8))
  parts.push(dm103Txt(649, 214, 'REJECTED — U − E', 11, dm103c.red, 'middle', '700'))
  parts.push(dm103Chip(611, 240, '1', dm103c.white, dm103c.red))
  parts.push(dm103Chip(649, 240, '3', dm103c.white, dm103c.red))
  parts.push(dm103Chip(687, 240, '5', dm103c.white, dm103c.red))
  parts.push(dm103Chip(630, 268, '7', dm103c.white, dm103c.red))
  parts.push(dm103Chip(668, 268, '9', dm103c.white, dm103c.red))
  // the arrows: evens pass (teal solid), odds deflect (red dashed)
  for (let d = 0; d <= 9; d++) {
    const x = 424 + d * 31
    if (d % 2 === 0) parts.push(dm103Arrow(x, 122, 479 + (d / 2) * 8, 194, dm103c.teal, 1.6))
    else parts.push(dm103Arrow(x, 122, 649 - ((d - 1) / 2) * 8, 194, dm103c.red, 1.6, '4 3'))
  }
  parts.push(dm103Txt(565, 318, 'x ∈ E exactly when P(x) is TRUE — 1.2\u2019s logic at the gate', 10.5, dm103c.tealInk, 'middle', '600'))
  // ---- footnotes
  parts.push(dm103Txt(380, 356, 'the builder is 1.2\u2019s logic with its sleeves rolled: E = {x ∈ U : x is even} — the domain clause x ∈ U AND the predicate x is even', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 374, 'to ask 2 ∈ E is to evaluate the predicate at 2: TRUE — membership is a truth value, one row of a truth table, computed rather than remembered', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 392, 'the rejected column is the complement: U − E = {1, 3, 5, 7, 9}, the odds — five elements, every one of them a witness that the gate does its work', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 400, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the algebra four-panel: A ∪ B, A ∩ B, A − B,       */
/* A △ B shaded on the pinned rosters A = {1,2,3,4}, B = {3,4,5,6}    */
/* (regions via clipPath; the lens painted back to paper where the     */
/* region excludes it)                                                */
/* ------------------------------------------------------------------ */
const dm103F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE ALGEBRA FOUR-PANEL — THE PINNED PAIR THROUGH THE OPERATIONS', 13, dm103c.ink, 'middle', '700'))
  const panels: Array<{ px: number; py: number; cap: string; mode: 'union' | 'inter' | 'diff' | 'sym'; res1: string; res2: string }> = [
    { px: 16, py: 38, cap: 'A ∪ B — OWNED BY EITHER', mode: 'union', res1: 'A ∪ B = {1, 2, 3, 4, 5, 6}', res2: '|A ∪ B| = 6 = 4 + 4 − 2' },
    { px: 396, py: 38, cap: 'A ∩ B — OWNED BY BOTH', mode: 'inter', res1: 'A ∩ B = {3, 4}', res2: 'the overlap: |A ∩ B| = 2' },
    { px: 16, py: 300, cap: 'A − B — A MINUS THE OVERLAP', mode: 'diff', res1: 'A − B = {1, 2}', res2: 'what A owns and B does not' },
    { px: 396, py: 300, cap: 'A △ B — EXACTLY ONE (SET XOR)', mode: 'sym', res1: 'A △ B = {1, 2, 5, 6}', res2: '|A △ B| = 4 = 4 + 4 − 2·2' },
  ]
  panels.forEach((p, i) => {
    const W = 348, H = 252
    parts.push(dm103Rect(p.px, p.py, W, H, dm103c.paper, 1, dm103c.sep, 1.4))
    parts.push(dm103Txt(p.px + W / 2, p.py + 22, p.cap, 11.5, dm103c.ink, 'middle', '700'))
    const ax = p.px + 122, bx = p.px + 206, cy = p.py + 112, r = 62
    if (p.mode === 'union') {
      parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
    } else if (p.mode === 'inter') {
      parts.push(`<clipPath id="dm103f2c${i}"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.amber}" fill-opacity="0.45" clip-path="url(#dm103f2c${i})"/>`)
    } else {
      parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
      parts.push(`<clipPath id="dm103f2c${i}"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath>`)
      parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.paper}" clip-path="url(#dm103f2c${i})"/>`)
    }
    parts.push(dm103Circ(ax, cy, r, dm103c.green, 2.4))
    parts.push(dm103Circ(bx, cy, r, dm103c.teal, 2.4))
    parts.push(dm103Chip(p.px + 95, cy - 22, '1', dm103c.white, dm103c.green))
    parts.push(dm103Chip(p.px + 95, cy + 22, '2', dm103c.white, dm103c.green))
    parts.push(dm103Chip(p.px + 164, cy - 22, '3', dm103c.white, dm103c.amber))
    parts.push(dm103Chip(p.px + 164, cy + 22, '4', dm103c.white, dm103c.amber))
    parts.push(dm103Chip(p.px + 232, cy - 22, '5', dm103c.white, dm103c.teal))
    parts.push(dm103Chip(p.px + 232, cy + 22, '6', dm103c.white, dm103c.teal))
    parts.push(dm103Txt(p.px + 82, cy + r + 20, 'A', 12.5, dm103c.green, 'middle', '700'))
    parts.push(dm103Txt(p.px + 246, cy + r + 20, 'B', 12.5, dm103c.teal, 'middle', '700'))
    parts.push(dm103Txt(p.px + W / 2, p.py + H - 38, p.res1, 12, dm103c.ink, 'middle', '700'))
    parts.push(dm103Txt(p.px + W / 2, p.py + H - 18, p.res2, 10.5, dm103c.tealInk, 'middle', '600'))
  })
  parts.push(dm103Txt(380, 576, 'the pinned rosters: A = {1, 2, 3, 4}, B = {3, 4, 5, 6} — the overlap {3, 4} is what the + of the counting laws must price, once or twice', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 594, '△ is the set XOR — 1.2\u2019s ⊕ read on sets: exactly one, never both, never neither; the check 4 + 4 − 2 = 6 = |A ∪ B| runs in the lesson\u2019s third section', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 604, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the 40-student Venn: M (22) and C (18) in the      */
/* class of 40; regions 13 maths only / 9 both / 9 CS only / 9 neither */
/* — the census's own double-9 joke; the law's arithmetic at the right  */
/* ------------------------------------------------------------------ */
const dm103F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE 40-STUDENT CENSUS — 22 MATHEMATICS, 18 COMPUTER SCIENCE, 9 BOTH', 13, dm103c.ink, 'middle', '700'))
  // the universe box: the class of 40
  parts.push(dm103Rect(30, 42, 550, 366, dm103c.panel2, 0.35, dm103c.amber, 1.6))
  parts.push(dm103Txt(46, 64, 'U — the class of 40', 11.5, dm103c.ink, 'start', '700'))
  // the two circles
  const Mx = 218, Cx = 364, cy = 226, r = 116
  parts.push(`<circle cx="${Mx}" cy="${cy}" r="${r}" fill="${dm103c.panel}" fill-opacity="0.75"/>`)
  parts.push(`<circle cx="${Cx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.7"/>`)
  parts.push(dm103Circ(Mx, cy, r, dm103c.green, 2.8))
  parts.push(dm103Circ(Cx, cy, r, dm103c.teal, 2.8))
  parts.push(dm103Txt(150, 118, 'M — mathematics, 22', 11.5, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(432, 118, 'C — computer science, 18', 11.5, dm103c.tealInk, 'middle', '700'))
  // the four region counts
  parts.push(dm103Txt(170, 234, '13', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(170, 258, 'maths only', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(291, 234, '9', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(291, 258, 'both', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(416, 234, '9', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(416, 258, 'CS only', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(528, 300, '9', 21, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(528, 324, 'neither', 10, dm103c.red, 'middle', '600'))
  // the arithmetic panel at the right
  parts.push(dm103Rect(598, 84, 152, 216, dm103c.panel, 0.7, dm103c.sep, 1.4))
  parts.push(dm103Txt(608, 108, '|M| = 22 — maths', 11, dm103c.ink, 'start', '600'))
  parts.push(dm103Txt(608, 134, '|C| = 18 — CS', 11, dm103c.ink, 'start', '600'))
  parts.push(dm103Txt(608, 160, '|M ∩ C| = 9 — both', 11, dm103c.ink, 'start', '600'))
  parts.push(dm103Txt(608, 194, '|M ∪ C| = 22 + 18 − 9', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(608, 216, '= 31 — at least one', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(608, 250, 'neither = 40 − 31', 11.5, dm103c.red, 'start', '700'))
  parts.push(dm103Txt(608, 272, '= 9 — outside both', 11.5, dm103c.red, 'start', '700'))
  // footnotes
  parts.push(dm103Txt(380, 428, 'three of the four regions read 9 — both 9, CS only 9, neither 9: the census\u2019s own double-9 joke, and the both-region 13 = 22 − 9 its straight face', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 446, 'the law at work: |M ∪ C| = |M| + |C| − |M ∩ C| = 22 + 18 − 9 = 31 study at least one; 40 − 31 = 9 study neither — every number engine-pinned before the prose', 10.15, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 456, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the inclusion-exclusion arithmetic drawn: the  */
/* naive sum 22 + 18 = 40 pays the both-9 twice (hatched); the repair   */
/* −9 gives the union 31 = 13 + 9 + 9; the class of 40 splits 31 + 9   */
/* ------------------------------------------------------------------ */
const dm103S1 = (): string => {
  const parts: string[] = []
  const U = 11 // px per student
  parts.push(dm103Txt(380, 16, 'S1 — THE INCLUSION-EXCLUSION ARITHMETIC — WHY THE PLUS NEEDS THE MINUS', 13, dm103c.ink, 'middle', '700'))
  // the naive sum: the two raw bars
  parts.push(dm103Txt(380, 42, 'THE NAIVE SUM — 22 + 18 = 40 — PAYS THE BOTH-9 TWICE', 11.5, dm103c.red, 'middle', '700'))
  parts.push(dm103Rect(60, 56, 13 * U, 32, dm103c.sep, 0.9, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 13 * U, 56, 9 * U, 32, dm103c.amber, 0.75, dm103c.green, 1.6))
  parts.push(dm103Txt(52, 76, '|M| = 22', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(60 + 6.5 * U, 76, '13', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 17.5 * U, 76, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Rect(60, 100, 9 * U, 32, dm103c.amber, 0.75, dm103c.teal, 1.6))
  parts.push(dm103Rect(60 + 9 * U, 100, 9 * U, 32, dm103c.sep, 0.9, dm103c.teal, 1.6))
  parts.push(dm103Txt(52, 120, '|C| = 18', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(60 + 4.5 * U, 120, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 13.5 * U, 120, '9', 12, dm103c.ink, 'middle', '700'))
  // hatch the both-9 segments — they are the double payment
  for (let t = 60 + 13 * U + 5; t < 60 + 22 * U; t += 9) parts.push(dm103Line(t, 59, t - 10, 85, dm103c.red, 1.3))
  for (let t = 65; t < 60 + 9 * U; t += 9) parts.push(dm103Line(t, 103, t - 10, 129, dm103c.red, 1.3))
  parts.push(dm103Txt(340, 76, 'the both-9 sits in BOTH bars', 11, dm103c.red, 'start', '700'))
  parts.push(dm103Txt(340, 94, '— hatched twice: paid twice by +', 11, dm103c.red, 'start', '600'))
  parts.push(dm103Txt(340, 120, '22 + 18 = 40 overshoots the union by 9', 11, dm103c.ink, 'start', '600'))
  // the repair
  parts.push(dm103Txt(380, 164, 'THE REPAIR — SUBTRACT ONE PAYMENT: − |M ∩ C| = − 9', 11.5, dm103c.green, 'middle', '700'))
  parts.push(dm103Rect(60, 180, 13 * U, 32, dm103c.sep, 0.9, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 13 * U, 180, 9 * U, 32, dm103c.amber, 0.75, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 22 * U, 180, 9 * U, 32, dm103c.sep, 0.9, dm103c.teal, 1.6))
  parts.push(dm103Txt(52, 199.9, '|M ∪ C|', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(52, 213.9, '= 31', 11.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Txt(60 + 6.5 * U, 200, '13', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 17.5 * U, 200, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 26.5 * U, 200, '9', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(440, 200, 'the overlap paid ONCE — every student counted exactly once', 11, dm103c.ink, 'start', '600'))
  // the class of 40
  parts.push(dm103Txt(380, 244, 'THE CLASS OF 40 = 31 AT LEAST ONE + 9 NEITHER', 11.5, dm103c.ink, 'middle', '700'))
  parts.push(dm103Rect(60, 260, 31 * U, 32, dm103c.sep, 0.9, dm103c.green, 1.6))
  parts.push(dm103Rect(60 + 31 * U, 260, 9 * U, 32, dm103c.panel2, 0.95, dm103c.red, 1.8))
  parts.push(dm103Txt(60 + 15.5 * U, 280, '31 — at least one', 12, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(60 + 35.5 * U, 280, '9 neither', 12, dm103c.red, 'middle', '700'))
  parts.push(dm103Txt(530, 280, '40 − 31 = 9 — the regions 13, 9, 9, 9', 11, dm103c.tealInk, 'start', '600'))
  // footnotes
  parts.push(dm103Txt(380, 322, 'the law: |M ∪ C| = |M| + |C| − |M ∩ C| = 22 + 18 − 9 = 31 — the minus sign does not punish the overlap, it restores a double payment to a single one', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 340, 'engine-pinned: at least one 31, neither 9 — and the three 9-regions of Figure F3 (both, CS only, neither) are the census\u2019s own joke', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 352,
    'The inclusion-exclusion arithmetic drawn: the naive sum 22 + 18 double-pays the both-9, the repair subtracts 9 once, and the class of 40 splits into 31 at least one and 9 neither',
    'Three bar rows. The first row shows the bar for mathematics of 22 units split into 13 only and 9 both, and the bar for computer science of 18 units split into 9 both and 9 only, with both 9-segments hatched in red because the naive sum counts them twice. The second row shows the repaired union bar of 31 units as 13 + 9 + 9 after subtracting one payment of 9. The third row shows the class of 40 as 31 at least one plus 9 neither. Notes state the law and the double-count honesty.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the △ computation on the pinned pair: the      */
/* two exclusive regions shaded, the overlap cleared, the counting      */
/* law and its union-law twin check at the right                        */
/* ------------------------------------------------------------------ */
const dm103S2 = (): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'S2 — THE SYMMETRIC DIFFERENCE COMPUTED ON THE PINNED PAIR', 13, dm103c.ink, 'middle', '700'))
  // the universe frame
  parts.push(dm103Rect(30, 44, 530, 268, dm103c.panel2, 0.3, dm103c.amber, 1.4))
  parts.push(dm103Txt(44, 64, 'U', 11.5, dm103c.ink, 'start', '700'))
  // the two circles with the △ region shaded: fill both, clear the lens
  const ax = 225, bx = 330, cy = 182, r = 88
  parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.sep}" fill-opacity="0.9"/>`)
  parts.push(`<clipPath id="dm103s2a"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm103c.paper}" clip-path="url(#dm103s2a)"/>`)
  parts.push(dm103Circ(ax, cy, r, dm103c.green, 2.8))
  parts.push(dm103Circ(bx, cy, r, dm103c.teal, 2.8))
  // the elements
  parts.push(dm103Chip(170, cy - 18, '1', dm103c.white, dm103c.green))
  parts.push(dm103Chip(170, cy + 20, '2', dm103c.white, dm103c.green))
  parts.push(dm103Chip(277, cy - 18, '3', dm103c.white, dm103c.red))
  parts.push(dm103Chip(277, cy + 20, '4', dm103c.white, dm103c.red))
  parts.push(dm103Chip(390, cy - 18, '5', dm103c.white, dm103c.teal))
  parts.push(dm103Chip(390, cy + 20, '6', dm103c.white, dm103c.teal))
  parts.push(dm103Txt(170, cy + 52, 'A − B', 10.5, dm103c.tealInk, 'middle', '700'))
  parts.push(dm103Txt(277, cy + 52, 'A ∩ B — excluded', 10, dm103c.red, 'middle', '700'))
  parts.push(dm103Txt(390, cy + 52, 'B − A', 10.5, dm103c.tealInk, 'middle', '700'))
  parts.push(dm103Txt(158, 284, 'A = {1, 2, 3, 4}', 11, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(400, 284, 'B = {3, 4, 5, 6}', 11, dm103c.tealInk, 'middle', '700'))
  // the computation column
  parts.push(dm103Rect(580, 44, 172, 268, dm103c.panel, 0.7, dm103c.sep, 1.4))
  parts.push(dm103Txt(590, 68, 'A − B = {1, 2}', 11.5, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 94, 'B − A = {5, 6}', 11.5, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 122, 'A △ B = (A − B) ∪ (B − A)', 10.5, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 144, '= {1, 2, 5, 6}', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(590, 176, '|A △ B| = 4 + 4 − 2·2', 11, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 196, '= 4', 11.5, dm103c.amber, 'start', '700'))
  parts.push(dm103Txt(590, 228, 'check: 4 + 4 − 2 = 6', 11, dm103c.ink, 'start', '700'))
  parts.push(dm103Txt(590, 248, '= |A ∪ B| — the twin law', 10.5, dm103c.tealInk, 'start', '700'))
  // footnotes
  parts.push(dm103Txt(380, 330, '△ is the set XOR — 1.2\u2019s ⊕ read on sets: exactly one membership holds; 3 and 4 hold both and are excluded, 1, 2, 5 and 6 hold one and survive', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 348, 'the union law subtracts the overlap ONCE (the union keeps it); the △ law subtracts it TWICE (△ deletes it) — where the overlap goes, the count follows', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 360,
    'The symmetric difference computed on the pinned pair: the two exclusive regions shaded, the overlap cleared, and the counting law 4 + 4 − 2·2 = 4 with its union-law twin check',
    'A Venn diagram of two overlapping circles labelled A equals the set 1, 2, 3, 4 and B equals the set 3, 4, 5, 6. Both exclusive crescents are shaded amber while the lens is cleared back to paper, with element chips 1 and 2 in the A-only crescent, 3 and 4 in the excluded lens and 5 and 6 in the B-only crescent. A side panel lists the computation: A minus B is the set 1, 2, B minus A is the set 5, 6, the symmetric difference is their union, the set 1, 2, 5, 6, of size 4 + 4 − 2·2 = 4, and the twin check 4 + 4 − 2 = 6 equals the size of the union. Notes call the symmetric difference the set XOR and contrast the two counting laws.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the 8-function census: eight mini arrow-panels,     */
/* one per machine from {a,b,c} to {0,1}, each labelled by its bit      */
/* string f(a)f(b)f(c) = 000 … 111 (arrow to 1 orange, to 0 teal)       */
/* ------------------------------------------------------------------ */
const dm103F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE 8-MACHINE CENSUS — {a, b, c} → {0, 1}, LABELLED BY BIT STRING', 13, dm103c.ink, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const px = 16 + (i % 4) * 186, py = 40 + Math.floor(i / 4) * 232
    const fa = (i >> 2) & 1, fb = (i >> 1) & 1, fc = i & 1
    parts.push(dm103Rect(px, py, 174, 212, dm103c.paper, 1, dm103c.sep, 1.4))
    parts.push(dm103Txt(px + 87, py + 26, `${fa}${fb}${fc}`, 15, dm103c.amber, 'middle', '700'))
    const inY = [py + 74, py + 118, py + 162]
    const outs: Array<[number, number]> = [[px + 132, py + 96], [px + 132, py + 140]]
    const arrows = [fa, fb, fc]
    arrows.forEach((v, j) => {
      const t = outs[v]
      parts.push(dm103Arrow(px + 46, inY[j], t[0] - 10, t[1], v === 1 ? dm103c.orange : dm103c.teal, 1.7))
    })
    for (let j = 0; j < 3; j++) {
      parts.push(dm103Dot(px + 46, inY[j], dm103c.ink, 4.5))
      parts.push(dm103Txt(px + 30, inY[j] + 4, ['a', 'b', 'c'][j], 11.5, dm103c.ink, 'end', '700'))
    }
    outs.forEach((o, v) => {
      parts.push(dm103Dot(o[0], o[1], v === 1 ? dm103c.orange : dm103c.teal, 5.5))
      parts.push(dm103Txt(o[0] + 16, o[1] + 4, `${v}`, 12.5, v === 1 ? dm103c.orange : dm103c.teal, 'start', '700'))
    })
    parts.push(dm103Txt(px + 87, py + 196, 'f(a)f(b)f(c)', 9.5, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Txt(380, 504, 'each machine IS its bit string: three independent choices among two targets, so the census is 2·2·2 = 2³ = 8 — every three-bit string exactly one machine', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 522, 'the 1.6 bridge: the same strings name the subsets of {a, b, c} — 101 names {a, c} and the machine with f(a) = 1, f(b) = 0, f(c) = 1 — the characteristic-function pairing, |P(S)| = 2ⁿ named forward', 8.25, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 536, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the AP ladder: bars 3, 7, 11, …, 39 (terms computed */
/* from a₁ = 3, d = 4) with the Gauss pairing arcs — every pair sums    */
/* 42 — and the two callouts a₁₀ = 39 and S₁₀ = 210                     */
/* ------------------------------------------------------------------ */
const dm103F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE ARITHMETIC LADDER — 3, 7, 11, … , 39, PAIRED TO 210', 13, dm103c.ink, 'middle', '700'))
  const base = 318, u = 6.5
  const cx = (k: number): number => 87 + k * 66
  const sub = ['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉', '₁₀']
  for (let k = 0; k < 10; k++) {
    const t = 3 + 4 * k, h = t * u
    parts.push(dm103Rect(64 + k * 66, base - h, 46, h, k === 9 ? dm103c.sep : dm103c.panel, 0.95, k === 9 ? dm103c.orange : dm103c.green, k === 9 ? 2.2 : 1.5))
    parts.push(dm103Txt(cx(k), base - h - 8, `${t}`, 11.5, k === 9 ? dm103c.orange : dm103c.ink, 'middle', '700'))
    parts.push(dm103Txt(cx(k), base + 20, `a${sub[k]}`, 10, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Line(56, base, 716, base, dm103c.green, 2.4))
  // the callouts
  parts.push(dm103Rect(30, 30, 260, 40, dm103c.panel, 0.8, dm103c.orange, 1.6))
  parts.push(dm103Txt(160, 55, 'a₁₀ = 3 + 9·4 = 39', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(160, 84, 'the tenth rung, four above the ninth', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Rect(330, 30, 400, 40, dm103c.panel2, 0.9, dm103c.amber, 1.6))
  parts.push(dm103Txt(530, 55, 'S₁₀ = 10·(3 + 39)/2 = 210', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(460, 84, 'five pairs, every pair 42 — the Gauss pairing banked by 1.1 at 5050', 8.0, dm103c.tealInk, 'middle', '600'))
  // the pairing arcs below: pair k with 9 − k, all summing 42
  for (let p = 0; p < 5; p++) {
    const y = 348 + p * 13
    parts.push(`<path d="M ${cx(p)} 340 Q 386 ${y + 8} ${cx(9 - p)} 340" fill="none" stroke="${dm103c.teal}" stroke-width="1.6"/>`)
    parts.push(dm103Txt(398, y + 2, '42', 9.5, dm103c.tealInk, 'middle', '700'))
  }
  parts.push(dm103Txt(380, 428, 'the pairing: 3 + 39 = 7 + 35 = 11 + 31 = 15 + 27 = 19 + 23 = 42 — raising one side by d lowers the other by d, so every pair is the first plus the last', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 446, 'the sum: 5 pairs × 42 = 210 = 10 × (3 + 39)/2 — Sₙ = n/2·(first + last), the law the ladder draws', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the geometric doubling bars: 2⁰ … 2¹⁰ drawn to one  */
/* honest scale (the small bars ARE small), the 2047 = 2¹¹ − 1 callout  */
/* ------------------------------------------------------------------ */
const dm103F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE DOUBLING BARS — 1, 2, 4, … , 1024, SUMMING 2047 = 2¹¹ − 1', 13, dm103c.ink, 'middle', '700'))
  const base = 330, u = 0.27
  for (let k = 0; k <= 10; k++) {
    const v = Math.pow(2, k), h = v * u
    parts.push(dm103Rect(58 + k * 62, base - h, 46, h, k === 10 ? dm103c.sep : dm103c.panel, 0.95, k === 10 ? dm103c.orange : dm103c.green, k === 10 ? 2.2 : 1.5))
    parts.push(dm103Txt(81 + k * 62, base - h - 8, `${v}`, 10.5, k === 10 ? dm103c.orange : dm103c.ink, 'middle', '700'))
    parts.push(dm103Txt(81 + k * 62, base + 20, `2${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰'][k]}`, 10, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Line(50, base, 726, base, dm103c.green, 2.4))
  parts.push(dm103Rect(30, 30, 400, 40, dm103c.panel2, 0.9, dm103c.amber, 1.6))
  parts.push(dm103Txt(230, 55, '1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Rect(470, 96, 274, 44, dm103c.panel, 0.85, dm103c.orange, 1.6))
  parts.push(dm103Txt(607, 114, 'the last bar alone: 1024', 11.5, dm103c.orange, 'middle', '700'))
  parts.push(dm103Txt(573, 132, '— bigger than the 1023 every bar before it adds to', 8.0, dm103c.ink, 'middle', '600'))
  parts.push(dm103Txt(380, 372, 'the closed form: (2¹¹ − 1)/(2 − 1) = 2047 — the same law at r = 3 runs the small register 1 + 3 + 9 = 13 = (3³ − 1)/2', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 390, 'honest scale: the first bars are near-invisible because doubling buries its own past — the dm101 ladder drawn to its last rung', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the telescoping collapse: four bands, each term     */
/* split into +1/k and −1/(k+1); the three interior pairs cancel; the   */
/* survivors 1 and −1/5 give 4/5 = 0.8000000                           */
/* ------------------------------------------------------------------ */
const dm103F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE TELESCOPING COLLAPSE — THE MIDDLE CANCELS, THE ENDS SURVIVE', 13, dm103c.ink, 'middle', '700'))
  const terms = ['1/2', '1/6', '1/12', '1/20']
  const pos = ['1', '1/2', '1/3', '1/4']
  const neg = ['1/2', '1/3', '1/4', '1/5']
  for (let k = 0; k < 4; k++) {
    const y = 78 + k * 76
    parts.push(dm103Txt(38, y + 4, `k = ${['1', '2', '3', '4'][k]}`, 10.5, dm103c.tealInk, 'start', '600'))
    parts.push(dm103Chip(120, y, terms[k], dm103c.white, dm103c.green))
    parts.push(dm103Txt(180, y + 4, '=', 12, dm103c.ink, 'middle', '700'))
    parts.push(dm103Chip(258, y, `+ ${pos[k]}`, dm103c.panel, dm103c.teal))
    parts.push(dm103Txt(330, y + 4, '−', 12, dm103c.ink, 'middle', '700'))
    parts.push(dm103Chip(400, y, neg[k], dm103c.panel2, dm103c.red))
    if (k < 3) {
      parts.push(`<path d="M 384 ${y + 12} Q 320 ${y + 42} 282 ${y + 62}" fill="none" stroke="${dm103c.red}" stroke-width="1.8" stroke-dasharray="5 4"/>`)
      parts.push(dm103Head(282, y + 64, -0.42, 0.91, dm103c.red))
      parts.push(dm103Txt(318, y + 44, 'cancel', 9.5, dm103c.red, 'middle', '700'))
    }
  }
  // the survivors ringed
  parts.push(dm103Circ(258, 78, 21, dm103c.green, 2.4, '5 4'))
  parts.push(dm103Circ(400, 306, 21, dm103c.red, 2.4, '5 4'))
  parts.push(dm103Txt(258, 44, 'survives', 10, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(400, 340, 'survives', 10, dm103c.red, 'middle', '700'))
  // the result panel
  parts.push(dm103Rect(556, 96, 188, 168, dm103c.panel2, 0.9, dm103c.amber, 1.8))
  parts.push(dm103Txt(650, 124, 'the survivors only:', 11, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(650, 156, '1 − 1/5', 17, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(650, 190, '= 4/5', 17, dm103c.amber, 'middle', '700'))
  parts.push(dm103Txt(650, 222, '= 0.8000000', 15, dm103c.orange, 'middle', '700'))
  parts.push(dm103Txt(650, 248, 'engine-pinned to 7 dp', 9.5, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(262, 365.4, 'checked at the engine’s own checkpoint k = 4: 1/20 = 1/4 − 1/5 — the split is not a trick, it is arithmetic', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 386, 'the collapse: (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = 4/5 — three interior pairs cancel, the two ends remain', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 404, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the sigma index-shift: the same ten terms 3 … 39    */
/* addressed twice — k = 0…9 under (3 + 4k), k = 1…10 under (4k − 1) —   */
/* both sums 210                                                        */
/* ------------------------------------------------------------------ */
const dm103F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'THE RE-INDEXING CRAFT — THE SAME TEN TERMS, TWO INDEXINGS', 13, dm103c.ink, 'middle', '700'))
  const chipX = (j: number): number => 168 + j * 56
  // row 1
  parts.push(dm103Txt(56, 62, '10', 11, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(56, 90, '∑', 24, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(56, 112, 'k = 0', 10, dm103c.ink, 'middle', '600'))
  parts.push(dm103Txt(116, 90, '(3 + 4k)', 12.5, dm103c.ink, 'middle', '700'))
  for (let j = 0; j < 10; j++) {
    parts.push(dm103Chip(chipX(j), 90, `${3 + 4 * j}`, dm103c.panel, dm103c.green))
    parts.push(dm103Txt(chipX(j), 122, `k = ${j}`, 9.5, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Txt(716, 94, '= 210', 13, dm103c.amber, 'middle', '700'))
  // row 2
  parts.push(dm103Txt(56, 196, '10', 11, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(56, 224, '∑', 24, dm103c.green, 'middle', '700'))
  parts.push(dm103Txt(56, 246, 'k = 1', 10, dm103c.ink, 'middle', '600'))
  parts.push(dm103Txt(116, 224, '(4k − 1)', 12.5, dm103c.ink, 'middle', '700'))
  for (let j = 0; j < 10; j++) {
    parts.push(dm103Chip(chipX(j), 224, `${3 + 4 * j}`, dm103c.panel2, dm103c.orange))
    parts.push(dm103Txt(chipX(j), 256, `k = ${j + 1}`, 9.5, dm103c.tealInk, 'middle', '600'))
  }
  parts.push(dm103Txt(716, 228, '= 210', 13, dm103c.amber, 'middle', '700'))
  // the slide arrows: sample ticks showing k → k + 1
  for (const j of [0, 3, 6, 9]) {
    parts.push(dm103Arrow(chipX(j), 132, chipX(j), 176, dm103c.faint, 1.5, '4 4'))
  }
  parts.push(dm103Txt(380, 158, 'the index slid by one — every term re-addressed, no term changed', 10.5, dm103c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm103Txt(380, 292, 'shift the index j = k + 1 and re-express the summand: 3 + 4k = 3 + 4(j − 1) = 4j − 1 — the formula rewritten, the ten terms untouched', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 310, 'an index has no meaning of its own, only the terms it addresses — both sums are the AP\u2019s own S₁₀ = 10·(3 + 39)/2 = 210', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 326, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the GP sum checked against 2¹¹ − 1: the running */
/* totals ladder (each one under a power of two) against the closed     */
/* form, the sum stopping exactly one short of the next power           */
/* ------------------------------------------------------------------ */
const dm103S3 = (): string => {
  const parts: string[] = []
  parts.push(dm103Txt(380, 16, 'S3 — THE GEOMETRIC SUM CHECKED AGAINST 2¹¹ − 1', 13, dm103c.ink, 'middle', '700'))
  const sup = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹', '¹⁰']
  let run = 0
  for (let k = 0; k <= 10; k++) {
    const v = Math.pow(2, k)
    run += v
    const y = 50 + k * 26
    parts.push(dm103Txt(52, y + 4, `2${sup[k]}`, 11, dm103c.tealInk, 'start', '600'))
    parts.push(dm103Txt(110, y + 4, `${v}`, 11.5, dm103c.mid, 'start', '700'))
    parts.push(dm103Txt(150, y + 4, '+', 11, dm103c.ink, 'middle', '600'))
    parts.push(dm103Txt(196, y + 4, `${run}`, 11.5, k === 10 ? dm103c.amber : dm103c.ink, 'start', k === 10 ? '700' : '600'))
    if (k === 10) parts.push(dm103Rect(186, y - 14, 70, 24, dm103c.sep, 0.7, dm103c.amber, 1.8))
  }
  parts.push(dm103Txt(110, 350, 'term', 10, dm103c.tealInk, 'middle', '600'))
  parts.push(dm103Txt(222, 350, 'running total', 10, dm103c.tealInk, 'middle', '600'))
  // the right panel: the closed form and the one-short check
  parts.push(dm103Rect(430, 40, 314, 250, dm103c.panel, 0.75, dm103c.sep, 1.4))
  parts.push(dm103Txt(587, 68, 'the closed form:', 11.5, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(587, 96, 'S₁₁ = (2¹¹ − 1)/(2 − 1)', 13, dm103c.ink, 'middle', '700'))
  parts.push(dm103Txt(587, 124, '= 2047', 15, dm103c.amber, 'middle', '700'))
  parts.push(dm103Txt(587, 156, 'the check: 2047 + 1 = 2048 = 2¹¹', 11.5, dm103c.ink, 'middle', '700'))
  // the two bars: the sum 2047 against the next power 2048
  parts.push(dm103Rect(456, 182, 260, 22, dm103c.sep, 0.95, dm103c.green, 1.8))
  parts.push(dm103Txt(452, 197, '2047', 10.5, dm103c.ink, 'end', '700'))
  parts.push(dm103Rect(456, 214, 262, 22, dm103c.white, 1, dm103c.red, 1.8, '6 4'))
  parts.push(dm103Txt(452, 229, '2048', 10.5, dm103c.red, 'end', '700'))
  parts.push(dm103Txt(722, 197, '= 2¹¹', 10.5, dm103c.red, 'start', '700'))
  parts.push(dm103Txt(728, 229, '← +1', 10.5, dm103c.red, 'middle', '700'))
  parts.push(dm103Txt(587, 258, 'the sum stops EXACTLY ONE short of the next power', 10.5, dm103c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm103Txt(380, 372, 'the running totals 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047 — each sits exactly one under a power of two: 2¹ − 1, 2² − 1, … , 2¹¹ − 1', 10.5, dm103c.ink, 'middle'))
  parts.push(dm103Txt(380, 390, 'the r = 3 register runs the same law small: 1 + 3 + 9 = 13 = (3³ − 1)/2 — engine-checked both ways, ladder and closed form', 10.5, dm103c.tealInk, 'middle'))
  return dm103Svg(760, 404,
    'The geometric sum checked against 2¹¹ − 1: the ladder of running totals 1, 3, 7, …, 2047 each one under a power of two, against the closed form and the one-short bar check',
    'The left side lists eleven rows, one per power of two from 2 to the power 0 up to 2 to the power 10, each with its term value and the running total 1, 3, 7, 15 and so on up to 2047, the last row highlighted. The right panel states the closed form S equals the quotient of 2 to the power 11 minus 1 over 2 minus 1, equal to 2047, and shows two bars: a solid bar of 2047 and a dashed red bar of 2048 with a plus-one marker, showing the sum stops exactly one short of the next power. Notes list the running totals as each one under a power of two and the r = 3 register 1 + 3 + 9 = 13.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.3                                     */
/* ------------------------------------------------------------------ */
export const lessonDm103: Lesson = {
  id: 'dm-sets-functions-and-sequences-at-work',
  number: '1.3',
  title: 'Sets, Functions and Sequences at Work',
  concepts: [
    'roster and set-builder notation',
    'the algebra of sets',
    'cardinality and inclusion-exclusion for two sets',
    'functions as machines',
    'the function census',
    'arithmetic and geometric sequences',
    'sigma notation and telescoping',
  ],
  objectives: [
    'Read and write sets in both notations: the roster that lists and the builder that gates, membership as the honest primitive, the empty set, and the universal set declared locally before any complement is taken',
    'Operate the algebra of sets — union, intersection, difference, complement and symmetric difference — with formal definitions, Thus-lines, De Morgan read back from 1.2, and the identity census checked on witnesses',
    'Derive and apply the first counting law |A ∪ B| = |A| + |B| − |A ∩ B|, run the 40-student census to its 31 and its 9, and extend the count to |A △ B| = |A| + |B| − 2|A ∩ B|',
    'Count functions between finite sets by the chain of choices nᵐ, list all eight machines from {a, b, c} to {0, 1} as the bit-string census, and run the membership-scan algorithm on rosters',
    'Run arithmetic and geometric sequences with their sum laws — the AP to a₁₀ = 39 and S₁₀ = 210, the GP to 2047 = 2¹¹ − 1 — and shift sigma indices without changing the sum',
    'Collapse telescoping sums by the split 1/(k(k+1)) = 1/k − 1/(k+1) to the pinned 4/5, recall the power sums 385 and 100, and place all five summation crafts in the exam register',
  ],
  prerequisites: ['dm-continuous-versus-discrete', 'dm-the-logic-toolkit-assembled', 'aa-sigma-notation-and-the-classical-power-sums'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the workshop opens                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Two lessons ago the viewpoint; one lesson ago the toolkit; now the workshop opens. Lesson 1.1 drew the line between measuring and counting — the register of 31, the empty gap between 30 and 31, the doubling ladder 1, 2, 4, 8, …, 1024 — and Lesson 1.2 assembled the logic: connectives with truth tables, De Morgan\u2019s laws, quantifiers as honest sweeps. This lesson puts both to work on the three structures the whole book runs on. A SET is a collection regarded as a single whole — the object the discrete world stores, sorts and combines. A FUNCTION is the machine that carries one set into another — the object it computes with. A SEQUENCE is its running total — a list with an index, each term in its place. Two honesty notes, told once. First, sets appear here as WORKING objects: the axiomatic ground — membership as the single primitive, the existence axioms, the paradoxes and their repair — belongs to Set Theory, the planned book that builds that foundation, and this lesson pauses for it no more than a driver pauses for metallurgy. Second, the sequence ground was banked by Advanced Algebra chapter 5 — Arithmetic Progressions: the Constant Climb, Geometric Progressions and the Infinite Tail, Sigma Notation and the Classical Power Sums, Special Series and the Method of Differences — and none of it is re-taught here; it is RUN, as the discrete world\u2019s own bookkeeping, with recursion — each term from the ones before — named forward to chapter 3. Every number in this lesson was computed and checked by the chapter\u2019s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, reading and writing sets: the roster that lists and the builder that gates, membership as the single primitive, the empty set, and the universal set declared honest and local before any complement is taken. Second, the algebra of sets: union, intersection, difference, complement and the symmetric difference — each formally defined, each with its Thus-line, all of them the connectives of 1.2 read again on sets, with De Morgan verified twice on a pinned witness pair. Third, cardinality and the first counting law: the union law derived from the double-count honesty, the 40-student census run to its 31 and its 9, the three-set version named forward to chapter 4, and the symmetric difference\u2019s own counting law. Fourth, functions as machines: the definition recalled from Advanced Algebra, the census nᵐ listed in full at the smallest honest witness — the 2³ = 8 machines from {a, b, c} to {0, 1}, each one a bit string — and the membership scan as this lesson\u2019s one algorithm. Fifth, sequences and summations: the arithmetic ladder to a₁₀ = 39 and S₁₀ = 210, the geometric register to 2047 = 2¹¹ − 1, sigma notation with the re-indexing craft, the telescoping collapse to 4/5, and the power sums 385 and 100. Sixth, the exam shape and the arc ahead. Six moves, one workshop; the toll is a quiz and a fifteen-rung ladder.',
    },

    /* -------------------------------------------------------------- */
    /* 1. reading and writing sets                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading and Writing Sets' },
    {
      kind: 'para',
      text: 'The first skill is literacy. A set is known entirely by its members — what is in, what is out — and everything else about it is negotiable: the order of a listing, the repetitions, the arrangement of the brackets. The two ways of writing a set correspond to the two ways of knowing its members. The ROSTER lists them: A = {1, 2, 3, 4} says, exhaustively, that 1, 2, 3 and 4 are in and everything else is out. The BUILDER gates them: E = {x ∈ U : x is even} says — on a declared universe U — run the even test on each candidate and keep the passers. Neither notation is superior; each is the right tool for a different job. The roster is honest when the set is small and finished; the builder is honest when the set is large, or infinite, or specified by a property rather than an enumeration. This lesson\u2019s running witness universe is the digits U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9} — ten elements, honest and local — and its running example is the evens census E = {0, 2, 4, 6, 8}, a roster exactly five elements long, whose complement among the digits is the odds U − E = {1, 3, 5, 7, 9}.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Set, element, roster notation',
      text: 'A set is a collection of objects regarded as a single whole; the objects are called its elements (or members), and x is said to be an element of A, written x ∈ A, when x is one of the objects collected. A is said to be written in ROSTER (or tabular) notation when its elements are listed between braces and separated by commas. Thus, A = {1, 2, 3, 4} and B = {3, 4, 5, 6} are rosters, {4, 3, 2, 1} names the same set as A — a set is determined by its MEMBERS, never by their order or their repetition — and 3 ∈ A while 5 ∉ A: membership is the single primitive the whole algebra will run on.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Set-builder notation',
      text: 'A set is said to be written in SET-BUILDER notation when it is specified as {x ∈ U : P(x)}, where U is a declared universe and P is a predicate — a sentence with a slot that becomes true or false once x is named. Thus, on the digit universe U = {0, 1, …, 9}, the builder E = {x ∈ U : x is even} names the roster E = {0, 2, 4, 6, 8}, because the predicate x is even is true at exactly 0, 2, 4, 6 and 8 among the digits: the builder is lesson 1.2\u2019s logic with its sleeves rolled, and x ∈ E says nothing more and nothing less than P(x) is TRUE.',
    },
    {
      kind: 'figure',
      caption: 'The two notations side by side, both drawn from the digit universe U = {0, 1, …, 9}. Left, the roster: the evens census E = {0, 2, 4, 6, 8} listed between braces — order ignored, repetition ignored, membership read off at a glance (2 ∈ E true, 3 ∉ E because 3 fails the even test). Right, the builder as a machine: the ten digit chips run through the gate P(x): x is even, the passers collected into E and the rejected into the complement U − E = {1, 3, 5, 7, 9}, the odds. The builder is the domain clause and the predicate joined by AND — 1.2\u2019s logic deciding membership, one row of a truth table at a time.',
      svg: dm103F1(
        'The two notations: the roster listing the evens E = {0, 2, 4, 6, 8} on the left, and the builder gating the digits U = {0 to 9} through the predicate x is even on the right',
        'Two panels. The left panel shows the roster of the evens as five chips between green braces, with membership reads stating 2 is in E and 3 is not. The right panel shows the ten digits as chips above an amber gate labelled the predicate x is even; teal arrows carry the five even chips down to a box reading PASSES, and dashed red arrows carry the five odd chips to a box reading REJECTED, the odds U minus E. Footnotes explain the builder as a domain clause and predicate joined by AND, membership as a truth value, and the rejected column as the complement.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the builder with 1.2\u2019s eyes and it stops being notation and becomes computation. The expression {x ∈ U : P(x)} is a conjunction of two clauses: the DOMAIN clause x ∈ U, and the PREDICATE P(x). Membership in the built set is then nothing but truth: 2 ∈ E because the predicate x is even is true at 2; 3 ∉ E because it is false at 3. Each membership question is one row of a truth table — the machinery 1.2 built for propositions, now run with a single predicate at a single value. The builder also explains the empty set honestly: when the predicate fails at every element of the universe, the gate keeps nothing, and the result is ∅ — as with {x ∈ U : x > 100} on the digits, or {x ∈ U : x ≠ x} on any universe at all, since no object differs from itself. And it prices the vacuous truth 1.2 proved: EVERY element of ∅ passes any test you like, because there is no element to fail it — which is exactly why ∅ ⊆ A holds for every set A, the fact the subset definition stands on.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The empty set and the universal set',
      text: 'The set with no elements at all, written ∅, is called the EMPTY set; it satisfies |∅| = 0, and no x has x ∈ ∅. In a given discussion, a set U containing every object under discussion is declared as the UNIVERSAL set — honest and local: declared before use, never absolute, and never larger than the discussion needs. Thus, on the digit universe U = {0, 1, …, 9}: the evens census is E = {0, 2, 4, 6, 8} with |E| = 5; the odds are exactly U − E = {1, 3, 5, 7, 9}, also five elements; and nothing outside the ten digits is under discussion at all.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Subset and set equality',
      text: 'A is called a SUBSET of B, written A ⊆ B, when every element of A is also an element of B; A and B are called EQUAL, written A = B, when each is a subset of the other. Thus, {3, 4} ⊆ A for the pinned A = {1, 2, 3, 4}, and A ⊆ A always; B ⊆ A is false, witnessed by 5 ∈ B with 5 ∉ A. The subset clause with an empty left side asks for nothing and is therefore always satisfied — ∅ ⊆ A for every set A, the vacuous truth 1.2 proved on the empty domain. Equality by double inclusion — A = B exactly when A ⊆ B and B ⊆ A — is the standard test this book\u2019s proofs will run from chapter 1.4 onward, and the deep study of it (extensionality) is Set Theory\u2019s own ground, named once and left there.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The complement needs its U',
      text: 'The law priced once, because it fails silently in an examination hall: the complement of A — the elements of the universe outside A, written Aᶜ = U − A — is only defined once U is declared. Change the universe and the complement changes: on the digit universe, the complement of the evens is the odds {1, 3, 5, 7, 9}; on the integers, every odd integer — a different and infinite set. A bare phrase like the complement of the evens names NOTHING until the universe is honest and local. Every complement in this lesson is taken on the declared digit universe, where the running law |Aᶜ| = |U| − |A| prices the pinned example |Aᶜ| = 10 − 4 = 6.',
    },
    {
      kind: 'table',
      caption: 'The notation census — reading and writing sets, one row per way of naming or asking. The witnesses all live on the digit universe. The builder row is the deep one: it hands the set to 1.2\u2019s logic and lets truth values decide membership; every later definition of this lesson is a predicate in disguise.',
      head: ['the object', 'written', 'read as', 'witness on the digit universe'],
      rows: [
        ['a set, by roster', 'A = {1, 2, 3, 4}', 'a finished list — every member named', 'the pinned A; also E = {0, 2, 4, 6, 8}'],
        ['a set, by builder', '{x ∈ U : P(x)}', 'the elements of U that pass P', 'E = {x ∈ U : x is even} = {0, 2, 4, 6, 8}'],
        ['membership', 'x ∈ A', 'the primitive question — true or false', '2 ∈ E true; 3 ∉ E (the even test fails)'],
        ['the empty set', '∅', 'no elements at all; |∅| = 0', '{x ∈ U : x ≠ x} = ∅'],
        ['the universal set', 'U, declared', 'honest and local — everything discussed', 'U = {0, 1, …, 9}, ten digits'],
        ['subset', 'A ⊆ B', 'every element of A is an element of B', '{3, 4} ⊆ A; ∅ ⊆ A vacuously'],
      ],
    },
    {
      kind: 'para',
      text: 'The census so far is literacy: two ways to write, one primitive to ask, one universe declared before any complement is taken. But the discrete world is not content to read its objects — it combines them and then counts the results. The combinations need the operations of the next section; the counts need the laws of the section after. And the whole program runs on one habit this table has already priced: NAME THE UNIVERSE FIRST. Every operation below is defined on subsets of a declared U, exactly as every truth table of 1.2 was defined on a declared set of rows. The algebra of sets is next, and it is 1.2 again — the connectives, wearing braces.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the algebra of sets                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Algebra of Sets' },
    {
      kind: 'para',
      text: 'The operations now — five machines that take subsets of a declared universe and build new subsets. Each is defined the modern way, by a MEMBERSHIP CLAUSE: to know a set is to know, for every x, whether x belongs to it, so a definition of a new set is a rule deciding that question. Each definition closes with a Thus-line running the operation on this lesson\u2019s pinned witness pair, A = {1, 2, 3, 4} and B = {3, 4, 5, 6} on the digit universe — the same pair the figures and the exercises reuse, so that the arithmetic accumulates instead of resetting. And one remark before the first definition, the remark that makes the whole section easy: union is 1.2\u2019s ∨, intersection is its ∧, complement is its ¬ — read on the proposition x ∈ A instead of on a letter p. The algebra of sets is the propositional calculus wearing braces: if you proved a law in 1.2, you own its set reading here.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Union and intersection',
      text: 'For sets A and B: the UNION A ∪ B is the set of elements belonging to A or to B (or both) — x ∈ A ∪ B exactly when x ∈ A or x ∈ B; the INTERSECTION A ∩ B is the set of elements belonging to both — x ∈ A ∩ B exactly when x ∈ A and x ∈ B. Thus, on the pinned pair, A ∪ B = {1, 2, 3, 4, 5, 6} and A ∩ B = {3, 4}: the union has size 6 and the intersection size 2, and the two counts are already related — |A ∪ B| = 4 + 4 − 2 = 6 — the arithmetic the next section derives as a law. The ∪ is 1.2\u2019s inclusive or and the ∩ is its and: the two operations are the same connectives, read on membership instead of on truth.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Difference and complement',
      text: 'For sets A and B: the DIFFERENCE A − B is the set of elements of A that are not elements of B — x ∈ A − B exactly when x ∈ A and x ∉ B. The COMPLEMENT of A, written Aᶜ, is the difference U − A taken against the declared universe — x ∈ Aᶜ exactly when x ∉ A. Thus, on the pinned pair, A − B = {1, 2} (what A owns and B does not) and B − A = {5, 6}; and on the digit universe Aᶜ = U − A = {0, 5, 6, 7, 8, 9}, with the complement\u2019s own counting law |Aᶜ| = |U| − |A| = 10 − 4 = 6: the complement\u2019s census is the universe\u2019s census minus the set\u2019s, nothing deeper, never negotiable.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Symmetric difference — the set XOR',
      text: 'For sets A and B, the SYMMETRIC DIFFERENCE A △ B is the set of elements belonging to exactly one of the two sets: A △ B = (A − B) ∪ (B − A), and x ∈ A △ B exactly when exactly one of x ∈ A, x ∈ B holds. Thus, on the pinned pair, A △ B = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}, of size 4 = 4 + 4 − 2·2 — the counting law |A △ B| = |A| + |B| − 2|A ∩ B|, whose twin check reads 4 + 4 − 2 = 6 = |A ∪ B|. The △ is 1.2\u2019s exclusive or ⊕ read on sets — the bridge the L6 exercises drive to the Boolean door of chapter 8.',
    },
    {
      kind: 'figure',
      caption: 'The algebra four-panel: the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6} run through the four region-building operations, the elements placed as chips in their regions. Top left, the union A ∪ B = {1, 2, 3, 4, 5, 6}, both circles shaded — everything either set owns, |A ∪ B| = 6 = 4 + 4 − 2. Top right, the intersection A ∩ B = {3, 4}, only the lens shaded — the overlap both sets own. Bottom left, the difference A − B = {1, 2} — A\u2019s circle shaded with the lens cleared, what A owns and B does not. Bottom right, the symmetric difference A △ B = {1, 2, 5, 6}, both exclusive crescents shaded with the lens cleared — exactly one membership, the set XOR, of size 4 = 4 + 4 − 2·2.',
      svg: dm103F2(
        'The algebra four-panel: union, intersection, difference and symmetric difference shaded as Venn regions on the pinned sets A = {1, 2, 3, 4} and B = {3, 4, 5, 6}',
        'Four Venn panels in a two-by-two grid. Each panel shows two overlapping circles, one green labelled A and one teal labelled B, with element chips 1 and 2 in the A-only crescent, 3 and 4 in the lens and 5 and 6 in the B-only crescent. The union panel shades both circles and reads A union B equals the set 1 to 6 of size 6 = 4 + 4 − 2. The intersection panel shades only the lens and reads the overlap {3, 4}. The difference panel shades A\u2019s circle with the lens cleared and reads {1, 2}. The symmetric difference panel shades both crescents with the lens cleared and reads {1, 2, 5, 6} of size 4 = 4 + 4 − 2·2. Notes call the symmetric difference the set XOR of lesson 1.2.',
      ),
    },
    {
      kind: 'para',
      text: 'One law deserves its own box, because it is the one 1.2 proved twice and this lesson now proves again on sets. De Morgan\u2019s laws say that a negation flips the operation it stands over: not (p or q) is not-p and not-q, and not (p and q) is not-p or not-q. On sets the negation becomes the complement and the connectives become the operations — and the laws can be checked element by element on the pinned pair, which is more than a sanity check: it is the census habit of this book, which believes a law after its witnesses have been walked, every element accounted for.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'De Morgan\u2019s laws on sets',
      text: 'For subsets of a declared universe: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ, and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ — the complement of a union is the intersection of the complements, and vice versa. Verified on the pinned witness at the digit universe: Aᶜ = {0, 5, 6, 7, 8, 9} and Bᶜ = {0, 1, 2, 7, 8, 9}, so Aᶜ ∩ Bᶜ = {0, 7, 8, 9} — and indeed (A ∪ B)ᶜ = U − {1, 2, 3, 4, 5, 6} = {0, 7, 8, 9}: the panels agree, element by element. Likewise (A ∩ B)ᶜ = U − {3, 4} = {0, 1, 2, 5, 6, 7, 8, 9} = Aᶜ ∪ Bᶜ. The negation flips the operation, exactly as 1.2 proved row by row; and the same laws, written again with the bit strings and gates of chapter 8, are the axioms of Boolean algebra. That door is named; this lesson only turns the handle.',
    },
    {
      kind: 'table',
      caption: 'The identity census of the algebra of sets — the laws every manipulation of sets runs on, each checked on the pinned witnesses A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, C = {5, 6, 7} at the digit universe U = {0, 1, …, 9}. Read the check column as the census habit: a law is owned when its witnesses have been walked.',
      head: ['the law', 'the statement', 'the witness check'],
      rows: [
        ['commutativity', 'A ∪ B = B ∪ A, and A ∩ B = B ∩ A', 'both orders read {1, 2, 3, 4, 5, 6} and {3, 4}'],
        ['associativity', '(A ∪ B) ∪ C = A ∪ (B ∪ C)', 'with C = {5, 6, 7}: both sides {1, 2, 3, 4, 5, 6, 7}'],
        ['distributivity', 'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)', 'left {3, 4}; right {3, 4} ∪ ∅ = {3, 4}'],
        ['identity', 'A ∪ ∅ = A, and A ∩ U = A', '{1, 2, 3, 4} — ∅ adds nothing, U keeps everything'],
        ['complement', 'A ∪ Aᶜ = U, and A ∩ Aᶜ = ∅', 'every digit or none — Aᶜ = {0, 5, 6, 7, 8, 9}'],
        ['double complement', '(Aᶜ)ᶜ = A', '{0, 5, 6, 7, 8, 9}ᶜ = {1, 2, 3, 4} — removal restored'],
        ['De Morgan', '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ', 'both sides {0, 7, 8, 9} — 1.2\u2019s law read again on sets'],
        ['idempotence', 'A ∪ A = A, and A ∩ A = A', '{1, 2, 3, 4} — no repetition is created'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The algebra is 1.2 in a mirror',
      text: 'Run the translation consciously once and it never needs running again: replace x ∈ A by the letter p, x ∈ B by q, ∪ by ∨, ∩ by ∧, and Aᶜ by ¬p — every row of the identity table becomes a propositional law of 1.2, and every 1.2 tautology becomes a set identity free of charge. This is not a coincidence to admire; it is a program. Chapter 8 builds Boolean algebra: the single structure of which propositions, sets and bit strings are three costumes — one set of laws, three alphabets. The △ of this lesson is the hook the L6 exercises grab: it behaves on sets exactly as ⊕ behaves on propositions, and its algebra is the hinge of that door. This lesson turns the handle; chapter 8 opens it.',
    },
    {
      kind: 'para',
      text: 'An algebra this clean eventually meets the discrete world\u2019s standing question — HOW MANY? — and the meeting produces this book\u2019s first counting law. The algebra says how to build A ∪ B; the census asks how many elements the result has. The naive answer, add the sizes, overshoots by exactly the overlap, because the plus sign pays every element of each roster, and the elements in both rosters collect two payments. The repair is the law; the law is the next section.',
    },

    /* -------------------------------------------------------------- */
    /* 3. cardinality and the first counting law                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Cardinality and the First Counting Law' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cardinality',
      text: 'For a finite set A, the CARDINALITY of A, written |A|, is the number of elements in A — the census of the roster. Thus |∅| = 0; on the digit universe |U| = 10; and for the pinned pair |A| = 4, |B| = 4, |A ∩ B| = 2 and |A ∪ B| = 6. The naive sum |A| + |B| = 8 overshoots the union by exactly 2 — the elements 3 and 4, each counted once in A\u2019s roster and again in B\u2019s. The first counting law is the repair of exactly this double count, and it deserves to be derived rather than quoted.',
    },
    {
      kind: 'derivation',
      title: 'The two-set inclusion-exclusion law',
      statement: 'Claim: for finite sets A and B, |A ∪ B| = |A| + |B| − |A ∩ B| — the union law, the book\u2019s first counting law, born from the double-count honesty.',
      steps: [
        {
          label: 'Split the union into disjoint pieces',
          formula: 'A \\cup B \\;=\\; (A - B) \\;\\cup\\; (A \\cap B) \\;\\cup\\; (B - A)',
          explanation: 'Three pieces, pairwise disjoint: the part only A owns, the part both own, the part only B owns. Every element of the union lies in exactly one piece — the split is a partition, and partitions are what make counting honest: no element missed, none counted twice within a single pass.',
        },
        {
          label: 'Count each roster through the pieces',
          formula: '|A| = |A - B| + |A \\cap B|, \\qquad |B| = |B - A| + |A \\cap B|',
          explanation: 'A splits along the same seams: its exclusive part plus the overlap. B likewise. Each roster\u2019s census is the sum of its pieces — on the pinned pair, 4 = 2 + 2 twice over.',
        },
        {
          label: 'Add the two censuses',
          formula: '|A| + |B| \\;=\\; |A - B| + |B - A| + 2\\,|A \\cap B|',
          explanation: 'The overlap has now been paid TWICE — once by A\u2019s roster, once by B\u2019s. This is the double-count honesty: a plus sign pays every element of both rosters, so an element in both rosters collects two payments. The naive sum is not wrong arithmetic; it is the right arithmetic applied to the wrong question.',
        },
        {
          label: 'Read the union through the same pieces',
          formula: '|A \\cup B| \\;=\\; |A - B| + |B - A| + |A \\cap B|',
          explanation: 'The same partition, but the overlap is paid ONCE: the union owns each of its elements exactly once, whichever roster it arrived by. This is the number the question actually wants.',
        },
        {
          label: 'Subtract the displayed lines',
          formula: '|A \\cup B| \\;=\\; \\bigl(|A| + |B|\\bigr) \\;-\\; |A \\cap B|',
          explanation: 'The difference of the left sides equals the difference of the right sides, and everything cancels except one refund of the overlap. On the pinned pair: 4 + 4 − 2 = 6 = |A ∪ B| — engine-checked before this prose was written.',
        },
      ],
      result: 'The union law, derived from a partition: the minus sign does not punish the overlap — it restores a double payment to a single one. Every counting formula in this book is an audit of this kind: find what was paid twice, subtract it once. The law\u2019s formal name is INCLUSION-EXCLUSION — include everything, exclude the double-counted — and its three-set career belongs to chapter 4.',
    },
    {
      kind: 'para',
      text: 'Now the law\u2019s flagship witness, worked in full — the census the pin engine banked before this lesson existed. A class of 40 students: 22 study mathematics, 18 study computer science, and 9 study both. The regions first, because a Venn diagram is a partition drawn as a picture: mathematics only = 22 − 9 = 13; both = 9; computer science only = 18 − 9 = 9. Then the law: |M ∪ C| = 22 + 18 − 9 = 31 study at least one of the two — the naive 22 + 18 = 40 would count the 9 both-students twice and declare the whole class enrolled in at least one, erasing the 9 who study neither. And the neither: 40 − 31 = 9 study neither. Walk the audit once more, because examinations are built from exactly these four region counts: 13 + 9 + 9 + 9 = 40 — three of the four regions read 9, the census\u2019s own double-9 joke (both 9, computer science only 9, neither 9), with the mathematics-only 13 as the straight face that keeps the class at 40. Figure F3 draws the census; the law prices it.',
    },
    {
      kind: 'figure',
      caption: 'The 40-student census as a Venn with all four region counts: M (mathematics, 22) and C (computer science, 18) inside the class universe of 40. The regions read 13 mathematics only, 9 both, 9 computer science only, 9 neither — three 9-regions, the census\u2019s own double-9 joke, summing 13 + 9 + 9 + 9 = 40. The side panel carries the law\u2019s arithmetic: |M ∪ C| = 22 + 18 − 9 = 31 at least one, and neither = 40 − 31 = 9. Every number engine-pinned before the figure was drawn.',
      svg: dm103F3(
        'The 40-student census: a Venn diagram of mathematics and computer science with region counts 13, 9, 9 and 9, the law giving 31 at least one and 9 neither',
        'A rounded universe box labelled the class of 40 holds two overlapping circles: a green circle M for mathematics with 22 students and a teal circle C for computer science with 18. The regions carry large counts: 13 mathematics only, 9 both, 9 computer science only, and 9 neither in the corner outside both circles. A side panel lists the arithmetic: M is 22, C is 18, both is 9, the union is 22 + 18 − 9 = 31 at least one, and neither is 40 − 31 = 9. Notes remark that three of the four regions read 9 and that the sum 13 + 9 + 9 + 9 closes to 40.',
      ),
    },
    {
      kind: 'para',
      text: 'The law generalizes, and the generalization is worth naming forward rather than proving here. For three sets: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. The signs alternate — add the singles, subtract the pairs, add the triple — because the same double-count audit runs one level deeper: an element in exactly two of the sets is paid twice and refunded once; an element in all three is paid three times, refunded three times by the pair terms, and paid once more by the triple term, netting exactly one payment. The full derivation, and the counting career it opens, belong to chapter 4 — the counting chapter — where this two-set law reappears as the first row of the inclusion-exclusion family and the three-set version gets its first real workout.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The symmetric difference\u2019s counting law',
      text: 'For finite sets A and B: |A △ B| = |A| + |B| − 2|A ∩ B|. The law falls out of the union law in one line, because A △ B is the union with the overlap DELETED: |A △ B| = |A ∪ B| − |A ∩ B| = |A| + |B| − 2|A ∩ B|. On the pinned witness: |A △ B| = 4 + 4 − 2·2 = 4 — and the twin check reads 4 + 4 − 2 = 6 = |A ∪ B|. The two laws differ only in how the overlap is priced: the union keeps it (refund once), the symmetric difference deletes it (refund twice). Where the overlap goes, the count follows.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: '\u201cOr\u201d is cheaper than \u201c+\u201d',
      text: 'The union law prices the gap between the English word or and the accountant\u2019s plus: mathematics or computer science does not mean 22 + 18 = 40 students, because or lets a student be counted once while belonging to both. This is the first instalment of the inclusion-exclusion principle — the counting engine chapter 4 industrializes — and the reason the multiple-choice registers love it: the engineered distractor is always the naive sum, the answer that adds before auditing. The audit habit — WHAT WAS PAID TWICE? — is worth more than the formula, because it survives to the three-set law, to the surjection counts of chapter 1.5, and to every counting argument this book will ever run.',
    },

    /* -------------------------------------------------------------- */
    /* 4. functions as machines                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Functions as Machines' },
    {
      kind: 'para',
      text: 'Advanced Algebra\u2019s chapter 1 built the machine from the ground up — Relations: the Set-of-Pairs View is the lesson to recall by name. There, a relation from A to B was any subset of the pairing grid A × B, and a FUNCTION was the special relation that is TOTAL (every input paired) and SINGLE-VALUED (no input paired twice); and there the machine census was counted by the chain of choices — each of the m inputs independently picks one of the n targets, so the machines from an m-element domain to an n-element codomain number n × n × ⋯ × n (m factors), the law nᵐ. This lesson recalls the definition formally, runs the census at the smallest honest witness, and adds the move that makes it discrete mathematics proper: the census is a BIT-STRING census. The machines from {a, b, c} to {0, 1} are not merely eight in number — they ARE the eight three-bit strings, and the roster of machines doubles as a roster of bit patterns: the bridge lesson 1.6 crosses in full when it pairs subsets with strings and builds the power set.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Function, domain, codomain, range',
      text: 'A FUNCTION f from A to B, written f : A → B, is a rule assigning to each element x of A exactly one element f(x) of B. The set A is the DOMAIN, B the CODOMAIN, and the set of values actually taken — {f(x) : x ∈ A} — the RANGE. Thus, with A = {a, b, c} and B = {0, 1}, the rule f(a) = 0, f(b) = 0, f(c) = 1 is a function: three assignments, one per input — no input skipped (totality), no input assigned two values (single-valuedness) — and its value table is the triple f(a)f(b)f(c) = 001.',
    },
    {
      kind: 'para',
      text: 'Now count the machines. Build one function from {a, b, c} to {0, 1} choice by choice: a picks a target — 2 ways; b picks — 2 ways; c picks — 2 ways; and the choices are independent, so the chain multiplies: 2·2·2 = 2³ = 8 machines. And the roster is itself the census: write each machine as the bit string f(a)f(b)f(c) — 000, 001, 010, 011, 100, 101, 110, 111 — and all eight three-bit strings appear, each exactly once. A function into {0, 1} IS a bit string, one bit per input; a bit string IS a function, one output per bit position. The contrast is worth pricing: a relation from {a, b, c} to {0, 1} is any subset of the 3 × 2 = 6 pairing pairs, and there are $2^{6} = 64$ such subsets; the two function demands cut the census from 64 to 8. The bit strings also name the subsets of {a, b, c} — 101 names {a, c} — the characteristic-function pairing, the 1.6 bridge named forward: the eight machines, the eight bit strings and the eight subsets are three costumes of one census, and the power-set law |P(S)| = 2ⁿ is its full career.',
    },
    {
      kind: 'figure',
      caption: 'The 8-machine census in full: every function from {a, b, c} to {0, 1} drawn as an arrow panel and labelled by its bit string f(a)f(b)f(c) — 000, 001, 010, 011, 100, 101, 110, 111. Each panel shows the three inputs a, b, c on the left and the two targets 0, 1 on the right; an orange arrow maps to 1, a teal arrow to 0. The census is the chain of choices 2·2·2 = 2³ = 8, and each machine IS its bit string — the same strings that will name the subsets of {a, b, c} in lesson 1.6, the characteristic-function bridge to the power set.',
      svg: dm103F4(
        'The eight-function census: every function from the set {a, b, c} to the set {0, 1} drawn as an arrow panel labelled by its bit string from 000 to 111',
        'Eight small panels in two rows of four. Each panel has three input dots labelled a, b and c on the left and two target dots labelled 0 and 1 on the right, with three arrows from the inputs to their chosen targets — orange arrows for inputs mapped to 1 and teal arrows for inputs mapped to 0. Each panel is titled by its bit string f of a f of b f of c, running 000, 001, 010, 011, 100, 101, 110 and 111. Notes state that the census is 2·2·2 = 2³ = 8 and that the same strings name the subsets of the domain — the bridge to lesson 1.6.',
      ),
    },
    {
      kind: 'algorithm',
      title: 'MEMBER — the membership scan',
      lines: [
        { code: 'input: a roster A and a candidate x', note: 'A is a finite list of elements; x is the candidate whose membership is in question' },
        { code: 'for each y in A, in order:', note: 'walk the roster one element at a time — no shortcuts, no skipping' },
        { code: '  if y = x then return TRUE', note: 'a single match settles it: x ∈ A, found at the scan\u2019s current step' },
        { code: 'return FALSE', note: 'the roster exhausted with no match: x ∉ A, witnessed by the whole failed walk' },
      ],
      note: 'Termination: A is a finite roster, so the walk runs out. Worst case |A| comparisons — the linear scan; the eye performs it on every small roster of this lesson, and the machine performs it identically. This is the honest working meaning of the symbol ∈ on a roster — and the same walk returns in chapter 3 as the base case of recursive definitions, and in chapter 1.5 as the membership test a machine\u2019s inverse must run.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census nᵐ — count by construction',
      text: 'The law nᵐ deserves its box because it is the template for every counting argument to come: COUNT BY CONSTRUCTION. Do not enumerate the objects and tally; build one object choice by choice and multiply the choices. The chain of choices is the same law that priced 1.1\u2019s powers-of-two ladder and its handshake teaser C(10, 2) = 45, and it is the law the 40-student census audited from the other side. Lesson 1.5 grows this census into a classification — of the nᵐ machines, how many waste no input (injections), how many miss no target (surjections), how many do both (bijections) — each answer a chain of choices with constraints. The unclassified total nᵐ is the floor under all of them: every machine, worthy or not.',
    },

    /* -------------------------------------------------------------- */
    /* 5. sequences and summations                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Sequences and Summations' },
    {
      kind: 'para',
      text: 'A SEQUENCE is a list indexed by the counting numbers — a function whose domain is 1, 2, 3, … (this book counts 0 in wherever it helps) — written a₁, a₂, a₃, … with aₙ the nth TERM. The sequence is the discrete world\u2019s running total: where the continuous world integrates, the discrete world adds, and this section runs the additions. The fold\u2019s honesty holds throughout: the classical families were banked by Advanced Algebra chapter 5, and this lesson names each banked lesson and moves — the arithmetic family is the constant climb of Arithmetic Progressions: the Constant Climb; the geometric family is the doubling register of Geometric Progressions and the Infinite Tail; the power-sum closed forms are Sigma Notation and the Classical Power Sums, this lesson\u2019s direct prerequisite; the cancellation craft is Special Series and the Method of Differences. None of it is re-derived; all of it is RUN, on the engine\u2019s pinned witnesses — the AP 3, 7, 11, …, the GP 1, 2, 4, …, 2¹⁰, and the telescoping split 1/(k(k+1)). The third register — recursion, a sequence defined by each term FROM the ones before — is named forward to chapter 3, where the inductive definitions live.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Arithmetic progression',
      text: 'A sequence a₁, a₂, a₃, … is an ARITHMETIC PROGRESSION (AP) when consecutive terms differ by one fixed constant d, the COMMON DIFFERENCE: aₙ = a₁ + (n − 1)d. Thus the pinned AP 3, 7, 11, … has a₁ = 3 and d = 4; its tenth term is a₁₀ = 3 + 9·4 = 39; and its ten rungs read 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 — each four above the last, a staircase of constant slope.',
    },
    {
      kind: 'equation',
      latex: 'a_n = a_1 + (n - 1)d, \\qquad S_n = \\frac{n}{2}\\,\\bigl(a_1 + a_n\\bigr) = \\frac{n}{2}\\,(\\text{first} + \\text{last}) \\tag{1.1}',
      note: 'The AP laws. The sum law is the Gauss pairing: 3 + 39 = 42, 7 + 35 = 42, 11 + 31 = 42 — every pair the same, because raising one side by d lowers the other by d — so five pairs at 42 give S₁₀ = 5 × 42 = 210 = 10·(3 + 39)/2. The same pairing at a₁ = 1, d = 1, n = 100 is the Gauss sum 1 + 2 + ⋯ + 100 = 5050 banked by lesson 1.1: fifty pairs at 101.',
    },
    {
      kind: 'figure',
      caption: 'The arithmetic ladder, drawn from the arithmetic: bars at heights 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 — the terms computed from a₁ = 3 and d = 4, the tenth bar ringed in orange with its callout a₁₀ = 3 + 9·4 = 39. Below the axis, the Gauss pairing arcs: term k paired with term 11 − k, every pair summing 42 — 3 + 39 = 7 + 35 = 11 + 31 = 15 + 27 = 19 + 23 — and five pairs at 42 give S₁₀ = 10·(3 + 39)/2 = 210. The pairing is the same move that priced 1.1\u2019s Gauss sum 5050.',
      svg: dm103F5(
        'The arithmetic ladder: bars for the terms 3 through 39 of the progression with common difference 4, the Gauss pairing arcs each summing 42, and the sum S₁₀ = 210',
        'A bar chart of ten bars with heights 3, 7, 11, 15, 19, 23, 27, 31, 35 and 39 labelled a sub 1 through a sub 10, the last bar highlighted in orange with a callout reading a sub 10 equals 3 + 9 times 4 = 39. Two callout boxes above state the tenth term and the sum 10 times (3 + 39) over 2 equals 210. Below the axis, five teal arcs pair the first bar with the last, the second with the ninth, and so on, each arc labelled 42; notes explain that raising one side by d lowers the other by d, so every pair sums to the first plus the last, and five pairs give 210.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Geometric progression',
      text: 'A sequence a₁, a₂, a₃, … is a GEOMETRIC PROGRESSION (GP) when consecutive terms differ by one fixed ratio r: aₙ = a₁·rⁿ⁻¹, and for r ≠ 1 the sum of the first n terms is Sₙ = a₁(rⁿ − 1)/(r − 1). Thus the doubling register 1, 2, 4, 8, … has a₁ = 1 and r = 2, and its first eleven terms — 2⁰ through 2¹⁰ — sum to S₁₁ = (2¹¹ − 1)/(2 − 1) = 2047 = 2¹¹ − 1, one short of the next power, always; and the r = 3 witness runs the same law small: 1 + 3 + 9 = 13 = (3³ − 1)/2.',
    },
    {
      kind: 'equation',
      latex: 'a_n = a_1 r^{\\,n-1}, \\qquad S_n = \\frac{a_1\\,(r^{\\,n} - 1)}{r - 1} \\quad (r \\neq 1) \\tag{1.2}',
      note: 'The GP laws. Pinned twice: the doubling register 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1 — the sum stops exactly one short of the next power — and the r = 3 register 1 + 3 + 9 = 13 = (3³ − 1)/2. The ladder confirms the closed form: every running total 1, 3, 7, 15, …, 2047 sits exactly one under a power of two.',
    },
    {
      kind: 'figure',
      caption: 'The doubling bars, drawn to one honest scale: 2⁰, 2¹, 2², …, 2¹⁰ as bars of true relative height — the first bars nearly invisible against the last, because doubling buries its own past: the last bar alone (1024) is bigger than the 1023 that every bar before it adds to. The callout carries the pinned sum 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1, and the footnote registers the r = 3 witness of the same law: 1 + 3 + 9 = 13 = (3³ − 1)/2.',
      svg: dm103F6(
        'The doubling bars: the powers of two from 1 to 1024 drawn as bars to one honest scale, with the sum 2047 = 2¹¹ − 1 called out and the last bar dwarfing all before it',
        'Eleven bars of true relative heights for the powers of two from 1 to 1024, the last bar highlighted in orange and labelled 1024, the early bars nearly flat. A callout box reads 1 + 2 + 4 and so on up to 2 to the 10 equals 2047 = 2 to the 11 minus 1, and a note states that the last bar alone is bigger than the 1023 sum of all bars before it. Tick labels run 2 to the 0 through 2 to the 10, and footnotes give the closed form and the r = 3 register 1 + 3 + 9 = 13.',
      ),
    },
    {
      kind: 'para',
      text: 'Sigma notation is the bookkeeping for all of this: ∑ₖ₌₁ⁿ aₖ = a₁ + a₂ + ⋯ + aₙ — the index k runs from the lower bound to the upper, and each value it takes selects one term. The index is a DUMMY, exactly as a bound variable was in 1.2\u2019s quantifiers: ∑ₖ and ∑ⱼ over the same bounds address the same terms. The real craft is RE-INDEXING — the same list of terms addressed from a different starting point — and the pinned AP is the perfect witness: ∑ₖ₌₀⁹ (3 + 4k) with k running 0 to 9, or ∑ₖ₌₁¹⁰ (4k − 1) with k running 1 to 10. The shift j = k + 1 re-expresses the summand — 3 + 4(j − 1) = 4j − 1 — and the ten terms 3, 7, 11, 15, 19, 23, 27, 31, 35, 39 are IDENTICAL under both addressings, so both sums return 210. Examinations test the craft constantly and usually in disguise: a sum stated with bounds 0 to 9 must often be re-addressed to match a formula stated with bounds 1 to n, and the re-indexing move — shift the index, adjust the summand, keep the terms — is the whole of it.',
    },
    {
      kind: 'figure',
      caption: 'The re-indexing craft on the pinned AP: the same ten terms 3, 7, …, 39 addressed twice — under ∑ from k = 0 to 9 of (3 + 4k) on the top row, and under ∑ from k = 1 to 10 of (4k − 1) on the bottom row. The slide arrows show each term re-addressed as k moves to k + 1; the summand is re-expressed (3 + 4(j − 1) = 4j − 1), the terms are untouched, and both sums return 210 — the AP\u2019s own S₁₀ = 10·(3 + 39)/2. An index has no meaning of its own; only the terms it addresses count.',
      svg: dm103F8(
        'The sigma index-shift: the same ten terms 3 through 39 addressed once as the sum of 3 + 4k from k = 0 to 9 and once as the sum of 4k − 1 from k = 1 to 10, both equalling 210',
        'Two rows of ten chips holding the same values 3, 7, 11, 15, 19, 23, 27, 31, 35 and 39. The top row is headed by the sigma notation with k running from 0 to 9 over the summand 3 + 4k, with tick labels k = 0 through k = 9 below its chips; the bottom row is headed by the sigma with k running from 1 to 10 over the summand 4k − 1, with ticks k = 1 through k = 10. Faint dashed arrows connect sample ticks between the rows showing the index sliding by one; both rows equal 210 on the right, and notes state that an index has no meaning of its own, only the terms it addresses.',
      ),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Telescoping',
      text: 'A sum is said to TELESCOPE when its terms split as differences aₖ = bₖ − bₖ₊₁, so that consecutive terms cancel in pairs and only the ends survive: ∑ₖ₌₁ⁿ (bₖ − bₖ₊₁) = b₁ − bₙ₊₁. The pinned split: 1/(k(k+1)) = 1/k − 1/(k+1) — verified at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5. Thus ∑ₖ₌₁⁴ 1/(k(k+1)) = (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = 4/5 = 0.8000000 — and in general the collapse leaves n/(n+1).',
    },
    {
      kind: 'derivation',
      title: 'The telescoping collapse, run at n = 4',
      statement: 'Claim: ∑ₖ₌₁⁴ 1/(k(k+1)) = 4/5 = 0.8000000, by the split 1/(k(k+1)) = 1/k − 1/(k+1) and pairwise cancellation.',
      steps: [
        {
          label: 'Take the split at each k',
          formula: '\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}',
          explanation: 'Partial fractions, checked at the engine\u2019s own checkpoint k = 4: 1/4 − 1/5 = 1/20 — and in general the right side is ((k + 1) − k)/(k(k+1)) = 1/(k(k+1)), so the split is arithmetic, not a trick.',
        },
        {
          label: 'Write the four terms as differences',
          formula: '\\tfrac{1}{2} = 1 - \\tfrac{1}{2}, \\quad \\tfrac{1}{6} = \\tfrac{1}{2} - \\tfrac{1}{3}, \\quad \\tfrac{1}{12} = \\tfrac{1}{3} - \\tfrac{1}{4}, \\quad \\tfrac{1}{20} = \\tfrac{1}{4} - \\tfrac{1}{5}',
          explanation: 'Each term disassembled: the kth term 1/(k(k+1)) becomes the difference of the two reciprocals that bracket it.',
        },
        {
          label: 'Add and align',
          formula: '\\bigl(1 - \\tfrac{1}{2}\\bigr) + \\bigl(\\tfrac{1}{2} - \\tfrac{1}{3}\\bigr) + \\bigl(\\tfrac{1}{3} - \\tfrac{1}{4}\\bigr) + \\bigl(\\tfrac{1}{4} - \\tfrac{1}{5}\\bigr)',
          explanation: 'The interior reciprocals now appear twice with opposite signs: −1/2 with +1/2, −1/3 with +1/3, −1/4 with +1/4 — three cancelling pairs waiting.',
        },
        {
          label: 'Cancel the pairs',
          formula: '= 1 - \\tfrac{1}{5}',
          explanation: 'Every interior term dies; the survivors are the first positive and the last negative — the telescope collapsed to its two ends.',
        },
        {
          label: 'Evaluate',
          formula: '1 - \\tfrac{1}{5} = \\tfrac{4}{5} = 0.8000000',
          explanation: 'The pinned verdict, and the general law follows the same collapse: ∑ₖ₌₁ⁿ 1/(k(k+1)) = 1 − 1/(n+1) = n/(n+1).',
        },
      ],
      result: 'The collapse: 4/5 = 0.8000000, engine-pinned — three interior pairs cancel, two ends survive. This is Special Series and the Method of Differences\u2019 own craft, named and credited: find the split that cancels, keep the boundary terms, audit the closed form against brute addition.',
    },
    {
      kind: 'figure',
      caption: 'The telescoping collapse drawn as four bands: each term 1/2, 1/6, 1/12, 1/20 splits into its two reciprocal chips (+1/2 and −1/2 for the first band, and so on), and the dashed red cancel-arrows pair each −1/(k+1) with the next band\u2019s +1/(k+1). The interior chips all cancel; the two survivors — 1 and −1/5 — are ringed, and the result panel reads 1 − 1/5 = 4/5 = 0.8000000. The k = 4 checkpoint is flagged: 1/20 = 1/4 − 1/5.',
      svg: dm103F7(
        'The telescoping collapse: four bands splitting the terms 1/2, 1/6, 1/12 and 1/20 into reciprocal differences, interior chips cancelling in pairs, survivors 1 and −1/5, result 4/5',
        'Four horizontal bands, one for each term. Each band shows a term chip (1/2, 1/6, 1/12, 1/20), an equals sign, a teal chip with the positive reciprocal (+1, +1/2, +1/3, +1/4), a minus sign and an orange chip with the negative reciprocal (−1/2, −1/3, −1/4, −1/5). Dashed red arrows labelled cancel link each negative chip to the next band\u2019s positive chip. The top positive chip +1 and the bottom negative chip −1/5 are ringed as survivors, and a result panel reads 1 − 1/5 = 4/5 = 0.8000000, with a note verifying the split at k = 4: 1/20 = 1/4 − 1/5.',
      ),
    },
    {
      kind: 'para',
      text: 'Two closed forms complete the register, both banked by the prerequisite Sigma Notation and the Classical Power Sums and both engine-pinned here as witnesses. The squares: 1² + 2² + ⋯ + 10² = 385 = 10·11·21/6 — the formula n(n+1)(2n+1)/6 at n = 10. The cubes: 1³ + 2³ + 3³ + 4³ = 100 = (4·5/2)² — the cubes sum to the SQUARE of the triangular number, 10², a coincidence that becomes an identity by induction when chapter 3 builds the inductive proofs. Neither formula is re-derived; both are recalled and run, which is exactly the relationship with Advanced Algebra this book maintains throughout: bank once, run forever.',
    },
    {
      kind: 'table',
      caption: 'The summation register — every sum law this lesson runs, with its closed form and its engine-pinned witness. The AP and GP rows carry their lessons\u2019 own witnesses; the telescoping row carries the collapse; the power-sum rows carry the two banked closed forms.',
      head: ['the register', 'the closed form', 'the pinned witness'],
      rows: [
        ['AP, nth term', 'aₙ = a₁ + (n − 1)d', 'a₁₀ = 3 + 9·4 = 39'],
        ['AP, sum', 'Sₙ = n/2·(first + last)', 'S₁₀ = 10·(3 + 39)/2 = 210'],
        ['GP, sum', 'Sₙ = a₁(rⁿ − 1)/(r − 1)', '1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1'],
        ['GP at r = 3', 'the same law, small', '1 + 3 + 9 = 13 = (3³ − 1)/2'],
        ['telescoping', '1/(k(k+1)) = 1/k − 1/(k+1)', 'the k = 1 to 4 collapse: 1 − 1/5 = 4/5 = 0.8000000'],
        ['the squares', '1² + ⋯ + n² = n(n+1)(2n+1)/6', '1² + ⋯ + 10² = 385 = 10·11·21/6'],
        ['the cubes', '1³ + ⋯ + n³ = (n(n+1)/2)²', '1³ + ⋯ + 4³ = 100 = (4·5/2)²'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The sum is the discrete integral',
      text: 'Stand back and the section has a shape. The continuous world asks how much accumulates under a curve and answers with the integral; the discrete world asks how much accumulates along a list and answers with the sum — sigma is the integral of the countable. The AP law is the integral of a linear rule (the count times the average of the ends); the GP law is the integral of an exponential rule, and its infinite tail is Geometric Progressions and the Infinite Tail\u2019s own ground; and telescoping is the difference undone — a discrete antiderivative. Advanced Algebra proved these as formulas for their own sake; the discrete viewpoint runs them as the running totals of structures. Chapter 3 returns the favour: the sequences get recursive definitions, and the sums get inductive proofs.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape and the arc                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Arc' },
    {
      kind: 'para',
      text: 'The register this book trains you for was named in lesson 1.1 — GATE CS, the graduate examination for computer science, and the university course on the Rosen scope — and this lesson supplies the syllabus rows both voices examine hardest in a first chapter: set algebra, two-set counting, and the sequence sums. All three are register favourites for the same structural reason: each is a LAW with a short formula and an engineered wrong answer standing one sign away from the right one. The callout lists the five costumes with every pinned number; the three illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in the GATE register. Work them the way the engine worked: compute first, then choose — an option that survives the audit of WHAT WAS PAID TWICE? is the answer, and an option that cannot say where its overlap went is a distractor wearing a correct-looking face.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, every number engine-pinned',
      text: '(1) SET-ALGEBRA EVALUATION: on the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6} — A ∪ B = {1, 2, 3, 4, 5, 6}, A ∩ B = {3, 4}, A − B = {1, 2} and A △ B = {1, 2, 5, 6} with |A △ B| = 4 = 4 + 4 − 2·2; the engineered distractors are the union wearing △\u2019s name and the intersection wearing the difference\u2019s. (2) TWO-SET COUNTING: the 40-student register — 22 + 18 − 9 = 31 at least one, 9 neither; the distractors are the naive sum that enrols the whole class, the +9 error that claims 49, and the region count 13 posing as the union. (3) THE FUNCTION CENSUS: nᵐ by the chain of choices — 2³ = 8 machines from {a, b, c} to {0, 1}; the distractors are 6 = the pairing grid |A × B| and the bit count read in decimal costume. (4) SEQUENCE SUMS: the AP at a₁₀ = 39 and S₁₀ = 210 — the distractor 43 = 3 + 10·4 uses n where n − 1 belongs — and the GP at 2047 = 2¹¹ − 1 against the off-by-one 2048. (5) TELESCOPING: 4/5 = 0.8000000 — the distractors are 1, with the tail forgotten, and 1/20, the last term alone. In the GATE CS register all five arrive as multiple choice; in the university course as working problems — the same mathematics wearing two coats, and never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the algebra dossier of the pinned pair',
      steps: [
        'Read the rosters once: A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, on the declared digit universe U = {0, 1, …, 9} — every operation below is a membership clause applied element by element.',
        'Run the paired operations: A ∪ B = {1, 2, 3, 4, 5, 6} of size 6, and A ∩ B = {3, 4} of size 2 — or and and, read on membership; already |A ∪ B| = 4 + 4 − 2.',
        'Run the pointed ones: A − B = {1, 2}, B − A = {5, 6}, and the complement Aᶜ = {0, 5, 6, 7, 8, 9} with |Aᶜ| = 10 − 4 = 6.',
        'Assemble the symmetric difference: A △ B = (A − B) ∪ (B − A) = {1, 2, 5, 6}, of size 4 = 4 + 4 − 2·2 — the set XOR, 1.2\u2019s ⊕ read on sets.',
        'Check De Morgan on the same witnesses: (A ∪ B)ᶜ = {0, 7, 8, 9} = Aᶜ ∩ Bᶜ — the negation flipped the operation, as 1.2 promised row by row.',
      ],
      answer: 'A ∪ B = {1, 2, 3, 4, 5, 6}; A ∩ B = {3, 4}; A − B = {1, 2}; B − A = {5, 6}; Aᶜ = {0, 5, 6, 7, 8, 9}; A △ B = {1, 2, 5, 6} with |A △ B| = 4 — and De Morgan agreeing on both panels.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the 40-student census, the full audit',
      steps: [
        'Name the sets: M the mathematics students, C the computer science students, inside the universe U of the 40-student class.',
        'Split into regions first: |M − C| = 22 − 9 = 13, |M ∩ C| = 9, |C − M| = 18 − 9 = 9 — the partition of the at-least-one.',
        'Run the law: |M ∪ C| = 22 + 18 − 9 = 31 — the naive 22 + 18 = 40 double-pays the 9 both-students and erases the 9 who study neither.',
        'Take the neither by the complement\u2019s law: |U| − |M ∪ C| = 40 − 31 = 9.',
        'Audit the partition: 13 + 9 + 9 + 9 = 40 — the class closes exactly, three of the four regions reading 9.',
      ],
      answer: '31 study at least one and 9 study neither; the regions read 13, 9, 9 and 9, summing to the class of 40 — the union law and the complement\u2019s law doing the whole audit.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the sequence dossier, one register in one breath',
      steps: [
        'Run the AP: a₁₀ = 3 + 9·4 = 39 and S₁₀ = 10·(3 + 39)/2 = 5·42 = 210 — the Gauss pairing banked by 1.1 at 5050.',
        'Run the GP: 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1, one short of the next power; the r = 3 register runs the same law small: 1 + 3 + 9 = 13 = (3³ − 1)/2.',
        'Run the re-indexing: ∑ from k = 0 to 9 of (3 + 4k) = ∑ from k = 1 to 10 of (4k − 1) = 210 — the terms identical, the index a dummy.',
        'Run the telescope: ∑ from k = 1 to 4 of 1/(k(k+1)) = 1 − 1/5 = 4/5 = 0.8000000 — the split checked at k = 4: 1/20 = 1/4 − 1/5.',
        'Run the power sums: 1² + ⋯ + 10² = 385 = 10·11·21/6 and 1³ + ⋯ + 4³ = 100 = (4·5/2)² — the banked closed forms, run as witnesses.',
      ],
      answer: '39 and 210; 2047 = 2¹¹ − 1 with 13 at r = 3; both indexings at 210; 4/5 = 0.8000000; 385 and 100 — the whole summation register in one breath.',
    },
    {
      kind: 'para',
      text: 'The chapter ahead, named once so the arc is never a surprise. Lesson 1.4 moves the proof methods — implication, contrapositive, contradiction — onto exactly the ground this lesson prepared: the subset clause A ⊆ B becomes the implication x ∈ A ⟹ x ∈ B, equality by double inclusion becomes a pair of implications proved separately, and the double-count honesty becomes the raw material of proofs that count. Lesson 1.5 grows the function census: the eight machines of Figure F4 get classified — injections, surjections, inverses, composition — and the census nᵐ forks into finer counts, each still a chain of choices with constraints. Lesson 1.6 crosses the bit-string bridge in full: Cartesian products, the power set and its law |P(S)| = 2ⁿ, and the bijection that pairs the eight subsets of a three-element set with the eight machines this lesson listed. Beyond the chapter: chapter 3 makes the recursion named forward here into inductive definitions and proofs; chapter 4 industrializes the inclusion-exclusion audit into the full counting engine; chapter 8 opens the Boolean door whose handle the △ algebra turned. Six lessons, one viewpoint: everything that matters can be listed, and what can be listed can be counted.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2, 4, 0, 2, 1] — PINNED, exact 24021)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The builder E = {x ∈ U : x is even}, on the declared universe U = {0, 1, 2, …, 9}, names which roster?',
          options: [
            '{1, 3, 5, 7, 9} — the odds, the elements that fail the gate',
            '{0, 1, 2, …, 9} — the builder gates nothing, so all ten digits pass',
            '{0, 2, 4, 6, 8} — the evens, five elements, with the odds as U − E',
            '{2, 4, 6, 8} — zero is not positive, so it cannot be even',
            '{0, 2, 4, 6, 8, 10} — the evens of the counting line, ten included',
          ],
          answer: 2,
          explain: 'The builder is a domain clause and a predicate joined by AND: x ∈ U restricts to the ten digits, and x is even passes 0, 2, 4, 6 and 8 — so E = {0, 2, 4, 6, 8}, option (c), and the odds U − E = {1, 3, 5, 7, 9} are the rejected column of Figure F1. Option (a) is the complement — the gate\u2019s rejects, not its passers. Option (b) forgets the predicate; a builder with no gate is just the universe wearing braces. Option (d) commits the sign-of-zero error: 0 is even (0 = 2·0), and evenness never asked about positivity. Option (e) passes 10 through, but 10 ∉ U — the domain clause kills it; the universe was declared honest and local, and 10 lives outside the discussion.',
        },
        {
          q: 'A class of 40 students: 22 study mathematics, 18 study computer science, and 9 study both. How many study at least one of the two, and how many study neither?',
          options: [
            '40 study at least one and 0 study neither — adding the two censuses fills the class',
            '22 study at least one and 9 study neither — the mathematics census already contains the both-row',
            '13 study at least one and 27 study neither — only the mathematics-only region counts',
            '49 study at least one and −9 study neither — the both-row added instead of refunded',
            '31 study at least one and 9 study neither — 22 + 18 − 9 = 31, and 40 − 31 = 9',
          ],
          answer: 4,
          explain: 'Run the law: |M ∪ C| = |M| + |C| − |M ∩ C| = 22 + 18 − 9 = 31 at least one — option (e) — and the neither follows by the complement\u2019s count: 40 − 31 = 9, engine-pinned. The regions audit it: 13 + 9 + 9 + 9 = 40. Option (a) is the naive sum 22 + 18 = 40: it double-pays the 9 both-students and erases the 9 who study neither. Option (b) reads the mathematics census as the union — it misses the 9 computer-science-only students. Option (c) is 13 = 22 − 9, the mathematics-only region — one of four regions, not their union. Option (d) adds the overlap a third time (22 + 18 + 9 = 49) — the sign error the audit forbids, and a negative neither is the receipt of the crime.',
        },
        {
          q: 'The sum 1 + 2 + 4 + ⋯ + 2¹⁰ equals',
          options: [
            '2047 = 2¹¹ − 1 — the closed form (2¹¹ − 1)/(2 − 1), eleven terms',
            '2048 = 2¹¹ — the next power of two',
            '1024 = 2¹⁰ — the largest term stands for the whole sum',
            '2046 = 2¹¹ − 2 — the closed form with one boundary subtraction forgotten',
            '1023 = 2¹⁰ − 1 — the ladder one term short, stopping at 2⁹',
          ],
          answer: 0,
          explain: 'Run the GP law at a₁ = 1, r = 2, n = 11 terms: S₁₁ = (2¹¹ − 1)/(2 − 1) = 2047 = 2¹¹ − 1 — option (a) — and the ladder audit confirms it: the running totals 1, 3, 7, 15, …, 2047 each sit exactly one under a power of two. Option (b) is the register\u2019s most profitable wrong answer, the off-by-one: 2048 is one MORE than the sum — what the ladder would reach with one more unit of 1. Option (c) is only the last term — big, since 1024 already beats the 1023 before it, but a term is not a sum. Option (d) subtracts 2 where the law subtracts 1: the denominator r − 1 = 1 leaves the numerator\u2019s single −1 untouched. Option (e) stops the ladder at 2⁹ — ten terms, 1023, the census that forgets the 2¹⁰ term entirely.',
        },
        {
          q: 'With A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, the symmetric difference A △ B is',
          options: [
            '{3, 4} — the elements in both sets',
            '{1, 2, 3, 4, 5, 6} — everything either set owns',
            '{1, 2, 5, 6} — in exactly one of the two sets, of size 4 = 4 + 4 − 2·2',
            '{1, 2} — what A owns and B does not',
            '∅ — the two sets agree on their middle',
          ],
          answer: 2,
          explain: '△ is the set XOR — in exactly one, never both, never neither: A △ B = (A − B) ∪ (B − A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6} — option (c) — of size 4 = 4 + 4 − 2·2, engine-checked. Option (a) is the intersection {3, 4}: the overlap that △ DELETES, not the part it keeps. Option (b) is the union of size 6, and the twin check prices the difference: 4 + 4 − 2 = 6 = |A ∪ B| — the union refunds the overlap once, △ twice. Option (d) is A − B alone, half the story; its twin B − A = {5, 6} supplies the rest. Option (e) would need A = B; the rosters agree only on {3, 4}, so ∅ is impossible for this pair.',
        },
        {
          q: 'The sum of 1/(k(k+1)) from k = 1 to k = 4 equals',
          options: [
            '1/2 — only the first term survives the collapse',
            '4/5 = 0.8000000 — the collapse 1 − 1/5: every interior term cancels',
            '1 — the collapse runs all the way to 1',
            '1/5 = 0.2000000 — the surviving tail without its partner',
            '1/20 — the last term alone, at k = 4',
          ],
          answer: 1,
          explain: 'Take the split 1/(k(k+1)) = 1/k − 1/(k+1) — checked at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5 — and the sum telescopes: (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/5 = 4/5 = 0.8000000 — option (b). Option (a) keeps only the first term 1/2 and forgets the three that follow. Option (c) is the collapse with the tail amputated: the −1/5 is a SURVIVOR, and the general law n/(n+1) reaches 1 only in the limit. Option (d) keeps the tail and drops its partner — half a telescope collapses to nothing honest. Option (e) is the k = 4 term 1/20, one rung of a ladder that sums to 4/5.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Roster, Algebra, Register',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'On the digit universe U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}: write the evens E = {x ∈ U : x is even} and the odds O = {x ∈ U : x is odd} as rosters, give |E| and |O|, and confirm that O = U − E.',
            solution: [
              'Read each builder as a gate: run the predicate over the declared universe and keep the passers.',
              'Take the evens: 0, 2, 4, 6 and 8 pass the even test — E = {0, 2, 4, 6, 8}, the pinned evens census, |E| = 5.',
              'Take the odds: 1, 3, 5, 7 and 9 pass the odd test — O = {1, 3, 5, 7, 9}, |O| = 5.',
              'Check the complement: U − E removes the five evens from the ten digits and leaves exactly the five odds — O = U − E, and |U| = 10 = 5 + 5.',
            ],
            answer: 'E = {0, 2, 4, 6, 8} and O = {1, 3, 5, 7, 9}, each of size 5; O = U − E exactly, so |U − E| = 10 − 5 = 5.',
          },
          {
            q: 'For the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, decide each question, with a witness wherever the answer is no: (i) 3 ∈ A? (ii) 5 ∈ A? (iii) A ⊆ B? (iv) {3, 4} ⊆ A? (v) ∅ ⊆ A?',
            solution: [
              'Membership is the primitive: (i) 3 is listed in A\u2019s roster — 3 ∈ A.',
              '(ii) 5 is not in A\u2019s roster — 5 ∉ A, though 5 ∈ B: the witness cuts both ways.',
              '(iii) A ⊆ B fails — the witness is 1: 1 ∈ A but 1 ∉ B, and one escapee settles the verdict.',
              '(iv) {3, 4} ⊆ A holds — both 3 and 4 are listed in A; and indeed {3, 4} = A ∩ B, the pinned overlap.',
              '(v) ∅ ⊆ A holds vacuously — there is no element of ∅ to fail the test, 1.2\u2019s empty-domain truth read on sets.',
            ],
            answer: '3 ∈ A; 5 ∉ A; A ⊆ B false (witness 1); {3, 4} ⊆ A true; ∅ ⊆ A vacuously true.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'For the pinned pair A = {1, 2, 3, 4} and B = {3, 4, 5, 6}: compute A ∪ B, A ∩ B, A − B, B − A and A △ B, give each size, and verify |A △ B| = 4 + 4 − 2·2 together with the twin check 4 + 4 − 2 = 6 = |A ∪ B|.',
            solution: [
              'Run each membership clause over the two rosters: or, and, in-A-but-not-B, in-B-but-not-A.',
              'Take the results: A ∪ B = {1, 2, 3, 4, 5, 6} of size 6; A ∩ B = {3, 4} of size 2; A − B = {1, 2}; B − A = {5, 6}.',
              'Assemble the symmetric difference: A △ B = (A − B) ∪ (B − A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}.',
              'Verify the law: |A △ B| = 4 + 4 − 2·2 = 4 — the overlap {3, 4} refunded TWICE, because △ contains none of it.',
              'Run the twin check: 4 + 4 − 2 = 6 = |A ∪ B| — the union law on the same witness, the overlap refunded once.',
            ],
            answer: 'A ∪ B = {1, 2, 3, 4, 5, 6} (6); A ∩ B = {3, 4} (2); A − B = {1, 2}; B − A = {5, 6}; A △ B = {1, 2, 5, 6} with |A △ B| = 4 = 4 + 4 − 2·2; the check gives 6 = |A ∪ B|.',
            figures: [
              {
                caption: 'Solved on the figure: the △ computation drawn — both exclusive crescents shaded, the overlap cleared, and the counting law 4 + 4 − 2·2 = 4 set beside its union-law twin 4 + 4 − 2 = 6.',
                svg: dm103S2(),
              },
            ],
          },
          {
            q: 'The arithmetic progression 3, 7, 11, … : state a₁ and d, find the tenth term a₁₀, and compute the sum S₁₀ of the first ten terms.',
            solution: [
              'Read the ladder: a₁ = 3 and d = 7 − 3 = 4 — every rung four above the last.',
              'Take the tenth term by the law: a₁₀ = a₁ + 9·d = 3 + 9·4 = 39.',
              'Take the sum by the pairing: 3 + 39 = 42, 7 + 35 = 42, 11 + 31 = 42 — every pair the same.',
              'So S₁₀ = 10·(3 + 39)/2 = 5·42 = 210 — the Gauss pairing, the move banked at 5050 by 1.1.',
              'Check against the ladder itself: 3 + 7 + 11 + 15 + 19 + 23 + 27 + 31 + 35 + 39 = 210.',
            ],
            answer: 'a₁ = 3, d = 4; a₁₀ = 3 + 9·4 = 39; S₁₀ = 10·(3 + 39)/2 = 210.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A class of 40 students: 22 study mathematics, 18 study computer science, and 9 study both. Give all four region counts, the number studying at least one, and the number studying neither — and name the law that repairs the double count.',
            solution: [
              'Split into regions first: mathematics only = 22 − 9 = 13; both = 9; computer science only = 18 − 9 = 9.',
              'Take the union by the law: |M ∪ C| = 22 + 18 − 9 = 31 — the inclusion-exclusion repair of the double-paid overlap.',
              'Take the neither by the complement\u2019s count: 40 − 31 = 9.',
              'Audit the partition: 13 + 9 + 9 + 9 = 40 — three regions read 9, the census\u2019s own double-9 joke, and the class closes exactly.',
              'Hence the naive sum 22 + 18 = 40 fails by exactly the 9 double-counted both-students — the law refunds it once.',
            ],
            answer: 'Regions 13, 9, 9, 9; at least one 31; neither 9 — by |M ∪ C| = |M| + |C| − |M ∩ C|, the double-count repair.',
            figures: [
              {
                caption: 'Solved on the figure: the inclusion-exclusion arithmetic drawn — the naive sum\u2019s double-paid both-9 hatched, the repair −9, and the class of 40 split into 31 at least one and 9 neither.',
                svg: dm103S1(),
              },
            ],
          },
          {
            q: 'List all eight functions from {a, b, c} to {0, 1} as bit strings f(a)f(b)f(c); explain why the census is 2³ = 8; and say which machine and which subset of {a, b, c} the string 101 names.',
            solution: [
              'Build the census by the chain of choices: a has 2 targets, b has 2, c has 2 — 2·2·2 = 2³ = 8 machines.',
              'List the roster: 000, 001, 010, 011, 100, 101, 110, 111 — every three-bit string exactly once.',
              'Read 101 as a machine: f(a) = 1, f(b) = 0, f(c) = 1 — a and c sent to 1, b sent to 0.',
              'Read 101 as a subset: the elements whose bit reads 1 — {a, c} — the characteristic-function pairing.',
              'Hence the 1.6 bridge: eight machines, eight bit strings, eight subsets — three costumes of one census.',
            ],
            answer: 'The eight strings 000 through 111; the census 2³ = 8 by three independent choices; 101 names the machine f(a) = 1, f(b) = 0, f(c) = 1 and the subset {a, c}.',
          },
          {
            q: 'Write the sum 3 + 7 + 11 + 15 + 19 + 23 + 27 + 31 + 35 + 39 in sigma notation twice — once with the index running k = 0 to 9, once with k = 1 to 10 — and evaluate both to confirm 210.',
            solution: [
              'Take the k = 0 addressing: term k is 3 + 4k — the sum ∑ from k = 0 to 9 of (3 + 4k).',
              'Shift the index: j = k + 1 runs 1 to 10, and 3 + 4(j − 1) = 4j − 1 — the same ten terms as ∑ from j = 1 to 10 of (4j − 1).',
              'Check the endpoints: at j = 1 read 4·1 − 1 = 3; at j = 10 read 4·10 − 1 = 39 — first and last agree, and so does every term between.',
              'Evaluate either sum by the pairing: S₁₀ = 10·(3 + 39)/2 = 210.',
              'Hence both indexings return 210 — the index is a dummy; only the terms count.',
            ],
            answer: '∑ from k = 0 to 9 of (3 + 4k) = ∑ from k = 1 to 10 of (4k − 1) = 210 — the same ten terms, re-addressed.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: '(exam-style) A hostel of 60 students: 35 play cricket, 30 play chess, and 15 play both. How many play at least one game, and how many play neither? The offered options are (a) 65 and 5, (b) 50 and 10, (c) 45 and 15, (d) 60 and 0 — choose, and price the distractor you reject.',
            solution: [
              'Run the union law: |C ∪ H| = 35 + 30 − 15 = 50 play at least one game.',
              'Take the neither by the complement\u2019s count: 60 − 50 = 10.',
              'Choose option (b): 50 and 10.',
              'Price the distractors: (a) 65 = 35 + 30 + 15 ADDS the both-row instead of refunding it — the sign error; (d) 60 and 0 is the naive-sum habit that enrols the whole hostel; (c) 45 would need an overlap of 20, not the given 15.',
            ],
            answer: '50 play at least one and 10 play neither — option (b); the 65 distractor adds the overlap a third time instead of refunding it once.',
          },
          {
            q: '(exam-style) With |A| = 10, |B| = 8 and |A ∩ B| = 5: compute |A ∪ B| and |A △ B|, and state both laws you used.',
            solution: [
              'Run the union law: |A ∪ B| = 10 + 8 − 5 = 13 — the overlap refunded once, because the union keeps it.',
              'Run the △ law: |A △ B| = 10 + 8 − 2·5 = 8 — the overlap refunded twice, because △ deletes it.',
              'Check the twin relation: |A △ B| = |A ∪ B| − |A ∩ B| = 13 − 5 = 8 — consistent.',
              'Hence 13 and 8, from the two-set inclusion-exclusion law and its symmetric-difference twin.',
            ],
            answer: '|A ∪ B| = 13 and |A △ B| = 8 — by |A ∪ B| = |A| + |B| − |A ∩ B| and |A △ B| = |A| + |B| − 2|A ∩ B|.',
          },
          {
            q: '(exam-style) The arithmetic progression 5, 8, 11, … runs to twenty terms. Find a₂₀ and S₂₀.',
            solution: [
              'Read the ladder: a₁ = 5 and d = 8 − 5 = 3.',
              'Take the twentieth term: a₂₀ = a₁ + 19·d = 5 + 19·3 = 62 — the exponent-count trap 5 + 20·3 = 65 is the register\u2019s engineered error: the law uses n − 1.',
              'Take the sum by the pairing: first + last = 5 + 62 = 67, and every pair reads 67 — raising one side by 3 lowers the other by 3.',
              'So S₂₀ = 20·(5 + 62)/2 = 10·67 = 670.',
            ],
            answer: 'a₂₀ = 5 + 19·3 = 62; S₂₀ = 20·(5 + 62)/2 = 670.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: '(exam-style) Derive the law |A △ B| = |A| + |B| − 2|A ∩ B| from the disjoint split A △ B = (A − B) ∪ (B − A); verify it on the pinned pair; and price the engineered distractor that offers |A| + |B| − |A ∩ B| = 6 as |A △ B|.',
            solution: [
              'Take the split: A △ B = (A − B) ∪ (B − A), and the two pieces are disjoint — no element can be in both A − B and B − A.',
              'Count each roster through the pieces: |A| = |A − B| + |A ∩ B| and |B| = |B − A| + |A ∩ B|.',
              'Add and refund: |A − B| + |B − A| = |A| + |B| − 2|A ∩ B| — and the left side is |A △ B|, by disjoint additivity.',
              'Verify on the pinned pair: 4 + 4 − 2·2 = 4 = |{1, 2, 5, 6}| — engine-checked.',
              'Price the distractor: |A| + |B| − |A ∩ B| = 6 is the UNION law wearing △\u2019s name — it refunds the overlap once, but △ contains none of it, so the refund must be double.',
            ],
            answer: '|A △ B| = |A| + |B| − 2|A ∩ B| from the disjoint split; on the pinned pair 4 = 4 + 4 − 2·2; the distractor 6 is the union law in the wrong costume.',
          },
          {
            q: '(exam-style) Compute 1 + 2 + 4 + ⋯ + 2¹⁰ by the closed form and confirm it against the doubling ladder; then run the same two ways on 1 + 3 + 9 + ⋯ + 3⁹; and reconcile the large register with the small one 1 + 3 + 9 = 13 = (3³ − 1)/2.',
            solution: [
              'Run the closed form at a₁ = 1, r = 2, n = 11 terms: S₁₁ = (2¹¹ − 1)/(2 − 1) = 2047 = 2¹¹ − 1.',
              'Confirm by the ladder: the running totals 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047 — each exactly one under a power of two.',
              'Run the r = 3 register, ten terms 3⁰ through 3⁹: S₁₀ = (3¹⁰ − 1)/(3 − 1) = (59049 − 1)/2 = 29524.',
              'Reconcile with the small witness: the same law at three terms gives (3³ − 1)/(3 − 1) = 26/2 = 13 — the pinned register 1 + 3 + 9.',
              'Hence both registers run one law — Sₙ = a₁(rⁿ − 1)/(r − 1) — and the ladder audits it every time.',
            ],
            answer: '1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1; 1 + 3 + 9 + ⋯ + 3⁹ = (3¹⁰ − 1)/2 = 29524; the small register 13 = (3³ − 1)/2 is the same law at three terms.',
            figures: [
              {
                caption: 'Solved on the figure: the GP sum checked against 2¹¹ − 1 — the running-total ladder each one under a power of two, the closed form, and the sum stopping exactly one short of the next power.',
                svg: dm103S3(),
              },
            ],
          },
          {
            q: '(exam-style) Count the functions: (i) from {a, b, c, d} to {0, 1}; (ii) from {a, b, c, d} to {0, 1} with the extra demand f(a) = 0; (iii) from {a, b, c} to {0, 1} with at least one input mapped to 1.',
            solution: [
              'Take (i) by the chain of choices: four inputs, two targets each — 2·2·2·2 = 2⁴ = 16 machines, the bit strings 0000 through 1111.',
              'Take (ii): a\u2019s bit is fixed at 0, so only b, c and d choose — 2³ = 8 machines, exactly the Figure F4 census wearing a leading zero.',
              'Take (iii) by the complement route: of the 2³ = 8 machines from {a, b, c}, exactly one maps every input to 0 — the machine 000.',
              'So at least one 1 means all machines except 000: 8 − 1 = 7.',
              'Check against the roster: 001, 010, 011, 100, 101, 110, 111 — seven strings, and the count agrees.',
            ],
            answer: '(i) 2⁴ = 16; (ii) 2³ = 8 with a\u2019s bit fixed; (iii) 8 − 1 = 7 — the all-zero machine excluded.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove the △ algebra on subsets of a universe U: A △ ∅ = A, A △ A = ∅, A △ U = Aᶜ, and the distributivity of ∩ over △ — A ∩ (B △ C) = (A ∩ B) △ (A ∩ C). Then identify each law as the set reading of a 1.2 ⊕ law, and name the door this algebra opens.',
            solution: [
              'Identity: A △ ∅ = (A − ∅) ∪ (∅ − A) = A ∪ ∅ = A — ∅ owns nothing to differ by; it is the neutral element.',
              'Self-inverse: A △ A = (A − A) ∪ (A − A) = ∅ ∪ ∅ = ∅ — every element of A is in both, and exactly-one excludes them all.',
              'Against the universe: A △ U = (A − U) ∪ (U − A) = ∅ ∪ Aᶜ = Aᶜ.',
              'Distributivity, by the membership table: x ∈ A ∩ (B △ C) exactly when x ∈ A and exactly one of x ∈ B, x ∈ C; and x ∈ (A ∩ B) △ (A ∩ C) exactly when exactly one of (x ∈ A and x ∈ B), (x ∈ A and x ∈ C). If x ∉ A both sides are false; if x ∈ A both sides reduce to the same exclusive-or — the two rows of 1.2\u2019s ⊕ table do the whole proof.',
              'Verify on the pinned witnesses: A △ ∅ = {1, 2, 3, 4}; A △ A = ∅; A △ U = Aᶜ = {0, 5, 6, 7, 8, 9} — the ⊕ parallel is exact: ⊕\u2019s identity 0, its self-inverse p ⊕ p = 0, its negation p ⊕ 1 = ¬p.',
              'Name the door: with △ as addition and ∩ as multiplication, the subsets of U carry a ring-like algebra — the Boolean algebra of chapter 8, with propositions, sets and bit strings as its three costumes.',
            ],
            answer: 'A △ ∅ = A, A △ A = ∅, A △ U = Aᶜ, and ∩ distributes over △ — each the set reading of a 1.2 ⊕ law (identity, self-inverse, negation, distributivity); the door is chapter 8\u2019s Boolean algebra.',
          },
          {
            q: 'The characteristic-function census: show that the functions from a set S to {0, 1} correspond exactly to the subsets of S, by the map f ↦ {x ∈ S : f(x) = 1}. Conclude |P(S)| = 2ⁿ for a 3-element set, list the eight subsets of {a, b, c} against their bit strings, and read the bridge this builds to lesson 1.6.',
            solution: [
              'Define the map: to each machine f : S → {0, 1} assign the subset of the inputs it maps to 1 — the characteristic subset of f.',
              'Injective: if f ≠ g, some input x has f(x) ≠ g(x), so x belongs to exactly one of the two subsets — different machines, different subsets.',
              'Surjective: to any subset T ⊆ S assign its characteristic function, χT(x) = 1 for x ∈ T and 0 otherwise — a genuine machine mapping back to T.',
              'Conclude for S = {a, b, c}: the machines are the 2³ = 8 of Figure F4, so the subsets are exactly 8 — |P(S)| = 2ⁿ at n = 3.',
              'List the roster: ∅ ↔ 000, {c} ↔ 001, {b} ↔ 010, {b, c} ↔ 011, {a} ↔ 100, {a, c} ↔ 101, {a, b} ↔ 110, {a, b, c} ↔ 111.',
              'Read the bridge: subsets ↔ bit strings ↔ machines — one census in three costumes; lesson 1.6 builds the power set on exactly this pairing and counts it at 2ⁿ for every n.',
            ],
            answer: 'f ↦ {x ∈ S : f(x) = 1} is a bijection — distinct machines give distinct subsets, and every subset has its characteristic function — so |P({a, b, c})| = 2³ = 8: the roster ∅, {c}, {b}, {b, c}, {a}, {a, c}, {a, b}, {a, b, c} paired with 000 through 111, the 1.6 bridge.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The two-set union law (inclusion-exclusion)',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
      note: 'The book\u2019s first counting law, derived from the double-count honesty: a plus sign pays every element of both rosters, so the overlap collects two payments and the minus sign restores one. Witnesses: the 40-student census 22 + 18 − 9 = 31 at least one with 40 − 31 = 9 neither; the pinned pair 4 + 4 − 2 = 6 = |A ∪ B|. The audit habit — find what was paid twice, subtract it once — survives to the three-set law of chapter 4.',
    },
    {
      kind: 'formula',
      name: 'The symmetric difference\u2019s counting law',
      latex: '|A \\triangle B| \\;=\\; |A| + |B| - 2\\,|A \\cap B|',
      note: 'The union law\u2019s twin: △ is the union with the overlap deleted, so the refund is double. Witnesses: |A △ B| = 4 + 4 − 2·2 = 4 on A △ B = {1, 2, 5, 6}; the twin check 4 + 4 − 2 = 6 = |A ∪ B|. △ is the set XOR — 1.2\u2019s ⊕ read on sets — and its algebra (∅ identity, self-inverse, ∩ distributing over it) is the handle on chapter 8\u2019s Boolean door.',
    },
    {
      kind: 'formula',
      name: 'The arithmetic progression laws',
      latex: 'a_n = a_1 + (n - 1)\\,d, \\qquad S_n = \\frac{n}{2}\\,(\\text{first} + \\text{last})',
      note: 'Witness the pinned AP 3, 7, 11, …: a₁₀ = 3 + 9·4 = 39 and S₁₀ = 10·(3 + 39)/2 = 210 — five pairs at 42, the Gauss pairing that 1.1 banked at 1 + 2 + ⋯ + 100 = 5050. The full climb is Advanced Algebra\u2019s own ground: Arithmetic Progressions: the Constant Climb.',
    },
    {
      kind: 'formula',
      name: 'The geometric progression sum',
      latex: 'S_n = \\frac{a_1\\,(r^{\\,n} - 1)}{r - 1} \\quad (r \\neq 1)',
      note: 'Witness the doubling register: 1 + 2 + 4 + ⋯ + 2¹⁰ = 2047 = 2¹¹ − 1 — one short of the next power, always; and the r = 3 register 1 + 3 + 9 = 13 = (3³ − 1)/2. The infinite tail, when the ratio stays below 1 in size, is Geometric Progressions and the Infinite Tail\u2019s own ground.',
    },
    {
      kind: 'formula',
      name: 'The telescoping split',
      latex: '\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}, \\qquad \\sum_{k=1}^{n} \\frac{1}{k(k+1)} = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}',
      note: 'Witness the k = 1 to 4 collapse: 1 − 1/5 = 4/5 = 0.8000000, with the split checked at the engine\u2019s own checkpoint k = 4: 1/20 = 1/4 − 1/5. The craft — find the split that cancels, keep the boundary terms, audit against brute addition — is Special Series and the Method of Differences\u2019 own.',
    },
    {
      kind: 'formula',
      name: 'The function census',
      latex: '\\#\\{f : A \\to B\\} = n^{\\,m} \\quad (n(A) = m,\\; n(B) = n)',
      note: 'The chain of choices: each of the m inputs independently picks one of the n targets. Witness: 2³ = 8 machines from {a, b, c} to {0, 1} — the bit strings 000 through 111 — while the pairing grid itself has 3 × 2 = 6 pairs and $2^{6} = 64$ relations. Lesson 1.5 grows the census into injections, surjections and bijections; lesson 1.6 pairs it with the power set |P(S)| = 2ⁿ.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'roster notation', def: 'The way of writing a set by listing its elements between braces, separated by commas: A = {1, 2, 3, 4}. Order and repetition are ignored — {4, 3, 2, 1} names the same set — because a set is determined by its MEMBERS alone. The roster is honest when the set is small and finished; membership is read off at a glance (3 ∈ A, 5 ∉ A), and the membership scan walks it one element at a time.' },
        { term: 'set-builder notation', def: 'The way of writing a set as {x ∈ U : P(x)} — the elements of a declared universe U that pass a predicate P. The builder is 1.2\u2019s logic at work: a domain clause and a predicate joined by AND, with membership decided by a truth value. Witness on the digits: {x ∈ U : x is even} = {0, 2, 4, 6, 8}; a predicate that fails everywhere returns ∅.' },
        { term: 'the empty set', def: 'The set ∅ with no elements at all: |∅| = 0 and no x satisfies x ∈ ∅. It is a subset of every set — ∅ ⊆ A vacuously, 1.2\u2019s empty-domain truth — and the neutral element of union (A ∪ ∅ = A) and of symmetric difference (A △ ∅ = A), the set reading of ⊕\u2019s identity.' },
        { term: 'the universal set', def: 'The set U, declared at the start of a discussion, containing every object under discussion — honest and local, never absolute. The complement Aᶜ = U − A is defined only against a declared universe, and changes when the universe changes: the complement of the evens among the digits is the five odds, among the integers every odd integer. NAME THE UNIVERSE FIRST — the standing law of this lesson.' },
        { term: 'subset and set equality', def: 'A ⊆ B when every element of A is an element of B; A = B when each is a subset of the other — equality by double inclusion, the test this book\u2019s proofs run from 1.4 onward. The empty set is a subset of everything, vacuously; a one-element witness (1 ∈ A, 1 ∉ B) settles A ⊆ B false; the deep study of equality (extensionality) is Set Theory\u2019s ground.' },
        { term: 'cardinality', def: 'For a finite set A, the count |A| of its elements — the census of the roster: |∅| = 0, |{1, 2, 3, 4}| = 4, and 10 for the digit universe. The cardinality laws are the counting laws: |A ∪ B| = |A| + |B| − |A ∩ B|, |A △ B| = |A| + |B| − 2|A ∩ B|, and the complement\u2019s |Aᶜ| = |U| − |A| — the pinned 10 − 4 = 6.' },
        { term: 'symmetric difference', def: 'A △ B = (A − B) ∪ (B − A), the elements belonging to exactly one of the two sets — the set XOR, 1.2\u2019s ⊕ read on membership. Pinned witness: A △ B = {1, 2, 5, 6} of size 4 = 4 + 4 − 2·2, with the twin check 4 + 4 − 2 = 6 = |A ∪ B|. Its algebra — A △ ∅ = A, A △ A = ∅, A △ U = Aᶜ, ∩ distributing over △ — is the handle on chapter 8\u2019s Boolean door.' },
        { term: 'inclusion-exclusion (two sets)', def: 'The counting law |A ∪ B| = |A| + |B| − |A ∩ B|, derived from a partition of the union into three disjoint pieces: the plus sign pays the overlap twice and the minus sign restores one payment. Pinned on the 40-student census: 22 + 18 − 9 = 31 at least one, 40 − 31 = 9 neither, the regions 13, 9, 9, 9. The three-set version is chapter 4\u2019s first workout.' },
        { term: 'the function census nᵐ', def: 'The number of functions from an m-element set to an n-element set: n × n × ⋯ × n (m factors) = nᵐ, counted by the chain of independent choices — each input picks its target. Pinned at the smallest honest witness: 2³ = 8 machines from {a, b, c} to {0, 1}, which ARE the eight three-bit strings 000 through 111 — the bridge lesson 1.6 crosses when it pairs subsets, strings and machines at 2ⁿ.' },
        { term: 'telescoping', def: 'The collapse of a sum whose terms split as differences bₖ − bₖ₊₁: consecutive terms cancel in pairs and only the ends survive. Pinned split: 1/(k(k+1)) = 1/k − 1/(k+1) — checked at k = 4: 1/20 = 1/4 − 1/5 — giving the k = 1 to 4 collapse 1 − 1/5 = 4/5 = 0.8000000, and n/(n+1) in general. The craft\u2019s home is Advanced Algebra\u2019s Special Series and the Method of Differences.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The fold declared sets, functions and sequences the workshop\u2019s three working objects — axiomatics left to Set Theory, the sequence ground credited to Advanced Algebra\u2019s banked lessons, recursion named forward to chapter 3. Reading and writing came first: the roster that lists and the builder that gates, membership as the single primitive, the empty set, the universe declared honest and local, and the subset clause with its vacuous truth. The algebra followed: union, intersection, difference, complement and the symmetric difference — each with its Thus-line on the pinned pair — with De Morgan verified element by element and the identity census tabled, all of it 1.2\u2019s connectives wearing braces, the Boolean door of chapter 8 named. Cardinality turned the algebra into counting: the union law derived from the double-count honesty, the 40-student census run to its 31, its 9 and its three 9-regions, the three-set version named forward to chapter 4, and the △ law priced beside its twin. The machines were recalled from Advanced Algebra and counted: 2³ = 8 functions from {a, b, c} to {0, 1}, the census that is a bit-string census and the 1.6 bridge; the membership scan closed the section as its one algorithm. The register ran the banked sums: 39 and 210 by the Gauss pairing, 2047 = 2¹¹ − 1 by the closed form, the index shift that keeps the terms, the telescoping collapse to 4/5 = 0.8000000, and the power sums 385 and 100. The exam shape priced the five costumes; the arc named 1.4, 1.5 and 1.6. Next lesson the proofs move: implication, contrapositive, contradiction — the tools turning on exactly this ground.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm104 seat:     */
/* green-ink / teal / amber family with orange and red verdict          */
/* accents, the proof-technique hues; every hex pinned by the spec,    */
/* the cross-seat collision law honored — dm104c, never a bare dm)    */
/* ------------------------------------------------------------------ */
const dm104c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, direct route
  teal: '#0d9488', // vivid teal — contrapositive route, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, the descent
  red: '#dc2626', // vivid red — warnings, verdicts, the contradiction
  panel: '#d1fae5', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  panel3: '#ffedd5', // orange tinted fill
  sep: '#ccfbf1', // teal-100 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const dm104f = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm104 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212, no bare < in text content — &lt; where a less-than must     */
/* appear; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const dm104Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm104c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm104f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm104Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm104c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${dm104f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm104c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm104Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm104c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm104Dot = (x: number, y: number, color = dm104c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm104Circ = (cx: number, cy: number, r: number, color = dm104c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm104Disc = (
  cx: number, cy: number, r: number, fill: string, fillOp: number,
  stroke: string, w = 2.4,
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"/>`

const dm104Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm104Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** rounded label chip with centered text — the T/F verdict workhorse */
const dm104Chip = (
  x: number, y: number, w: number, h: number, label: string,
  fill: string, stroke: string, color = dm104c.ink, size = 12,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(Math.min(w, h) / 4).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
  dm104Txt(x + w / 2, y + h / 2 + size * 0.36, label, size, color, 'middle', '700')

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit on
 * white, colour carried by the RING, never by the digit */
const dm104Badge = (x: number, y: number, s: string, ring = dm104c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm104c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${dm104f}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x, y) pointing along the unit (ux, uy) */
const dm104Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with a head at the far end (both = a head at the near end too) */
const dm104Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm104c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm104Line(sx, sy, ex, ey, color, w, dash) + dm104Head(x2, y2, ux, uy, color) +
    (both ? dm104Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm104Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the dm104 truth engine — every T and F on every figure below is     */
/* computed by these functions, never typed by hand (pins_dm1.py)      */
/* ------------------------------------------------------------------ */
const dm104Rows: Array<[boolean, boolean]> = [
  [true, true], [true, false], [false, true], [false, false],
]
const dm104TF = (b: boolean): string => (b ? 'T' : 'F')
const dm104Not = (p: boolean): boolean => !p
const dm104Imp = (p: boolean, q: boolean): boolean => !p || q
const dm104And = (p: boolean, q: boolean): boolean => p && q
/** the four columns of the four-way census, computed once, used everywhere */
const dm104Orig = dm104Rows.map(([p, q]) => dm104Imp(p, q))
const dm104Conv = dm104Rows.map(([p, q]) => dm104Imp(q, p))
const dm104Inv = dm104Rows.map(([p, q]) => dm104Imp(dm104Not(p), dm104Not(q)))
const dm104Contra = dm104Rows.map(([p, q]) => dm104Imp(dm104Not(q), dm104Not(p)))
const dm104RowName = (p: boolean, q: boolean): string =>
  `(${dm104TF(p)}, ${dm104TF(q)})`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the four-way compass: the two equivalence classes  */
/* boxed (original + contrapositive left, converse + inverse right),   */
/* the row spine through the middle carrying green agreement marks on  */
/* rows 1 and 4 and red disagreement marks on rows 2 and 3 — every T/F  */
/* computed by the truth engine above                                  */
/* ------------------------------------------------------------------ */
const dm104F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE FOUR-WAY COMPASS — TWO EQUIVALENCE CLASSES, TWO DISAGREEMENT ROWS', 13, dm104c.ink, 'middle', '700'))
  const rowY = [132, 196, 260, 324]
  // the two equivalence-class panels
  parts.push(dm104Rect(156, 84, 178, 268, dm104c.panel, 0.5, dm104c.green, 2.2))
  parts.push(dm104Rect(438, 84, 178, 268, dm104c.sep, 0.6, dm104c.teal, 2.2))
  parts.push(dm104Txt(245, 100, 'CLASS A — EQUIVALENT', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(527, 100, 'CLASS B — EQUIVALENT', 11.5, dm104c.tealInk, 'middle', '700'))
  // column headers
  parts.push(dm104Txt(200, 122, 'p → q', 12, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(290, 122, '¬q → ¬p', 12, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(470, 122, 'q → p', 12, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(560, 122, '¬p → ¬q', 12, dm104c.tealInk, 'middle', '700'))
  // the row spine: census chips down the middle
  dm104Rows.forEach(([p, q], i) => {
    parts.push(dm104Chip(348, rowY[i] - 15, 64, 30, dm104RowName(p, q), dm104c.paper, dm104c.ink, dm104c.ink, 12))
    // class A chips: original + contrapositive (computed)
    parts.push(dm104Chip(168, rowY[i] - 16, 56, 32, dm104TF(dm104Orig[i]), dm104Orig[i] ? dm104c.panel : dm104c.panel3, dm104Orig[i] ? dm104c.green : dm104c.red, dm104Orig[i] ? dm104c.ink : dm104c.red, 13))
    parts.push(dm104Chip(258, rowY[i] - 16, 56, 32, dm104TF(dm104Contra[i]), dm104Contra[i] ? dm104c.panel : dm104c.panel3, dm104Contra[i] ? dm104c.green : dm104c.red, dm104Contra[i] ? dm104c.ink : dm104c.red, 13))
    // class B chips: converse + inverse (computed)
    parts.push(dm104Chip(448, rowY[i] - 16, 56, 32, dm104TF(dm104Conv[i]), dm104Conv[i] ? dm104c.sep : dm104c.panel3, dm104Conv[i] ? dm104c.teal : dm104c.red, dm104Conv[i] ? dm104c.tealInk : dm104c.red, 13))
    parts.push(dm104Chip(538, rowY[i] - 16, 56, 32, dm104TF(dm104Inv[i]), dm104Inv[i] ? dm104c.sep : dm104c.panel3, dm104Inv[i] ? dm104c.teal : dm104c.red, dm104Inv[i] ? dm104c.tealInk : dm104c.red, 13))
    // the row-to-row comparison marks in the middle corridor
    if (dm104Orig[i] === dm104Conv[i]) {
      parts.push(dm104Line(336, rowY[i], 436, rowY[i], dm104c.green, 2, '5 4'))
      parts.push(dm104Halo(426, rowY[i] + 4, '≡', 15, dm104c.green, 'middle', '700'))
    } else {
      parts.push(dm104Line(336, rowY[i], 436, rowY[i], dm104c.red, 2.4, '5 4'))
      parts.push(dm104Halo(426, rowY[i] + 5, '≠', 15, dm104c.red, 'middle', '700'))
    }
  })
  // the disagreement rows ringed in red at the spine
  parts.push(dm104Circ(380, 196, 22, dm104c.red, 2.2, '4 3'))
  parts.push(dm104Circ(380, 260, 22, dm104c.red, 2.2, '4 3'))
  // verdict chips under each class
  parts.push(dm104Chip(157, 366, 176, 34, 'agree on ALL four rows', dm104c.panel, dm104c.green, dm104c.ink, 12))
  parts.push(dm104Chip(439, 366, 176, 34, 'agree on ALL four rows', dm104c.sep, dm104c.teal, dm104c.tealInk, 12))
  // footnotes
  parts.push(dm104Txt(380, 424, 'every T and F above is computed by the lesson\u2019s own truth engine — the columns never hand-typed; class A reads T, F, T, T and class B reads T, T, F, T', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 440, 'the red rings are the disagreement rows (T, F) and (F, T): the original and the converse part company exactly there, nowhere else', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 456, 'proving any member of a class proves every member; proving a member of one class proves NOTHING about the other — the trap of section (ii)', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 466, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the three-costume flowchart: three horizontal      */
/* lanes, each an ASSUME box on the left, a route of arrows through     */
/* the middle, and a CONCLUDE box on the right; the contradiction      */
/* lane passes through the red impossibility node                      */
/* ------------------------------------------------------------------ */
const dm104F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE THREE COSTUMES — ONE GOAL, THREE ROUTES THROUGH THE CENSUS', 13, dm104c.ink, 'middle', '700'))
  const laneY = [136, 268, 400]
  const laneName = ['COSTUME 1 — DIRECT', 'COSTUME 2 — CONTRAPOSITIVE', 'COSTUME 3 — CONTRADICTION']
  const assume = ['ASSUME  p', 'ASSUME  ¬q', 'ASSUME  ¬(the goal)']
  const assumeSub = ['the premise, free', 'the negated conclusion', 'the goal is FALSE']
  const conclude = ['CONCLUDE  q', 'CONCLUDE  ¬p', 'CONCLUDE  the goal']
  const route = ['march forward: derive, derive, derive', 'march backward: the equivalence does the turn', 'chase until something impossible turns up']
  for (let i = 0; i < 3; i++) {
    const y = laneY[i]
    parts.push(dm104Txt(148, y - 46, laneName[i], 12.5, [dm104c.green, dm104c.tealInk, dm104c.orange][i], 'middle', '700'))
    // assume box
    parts.push(dm104Rect(56, y - 30, 184, 60, dm104c.paper, 1, [dm104c.green, dm104c.teal, dm104c.orange][i], 2.6))
    parts.push(dm104Txt(148, y - 6, assume[i], 13.5, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(148, y + 15, assumeSub[i], 10.5, dm104c.mid, 'middle', '600'))
    // conclude box
    parts.push(dm104Rect(536, y - 30, 168, 60, dm104c.paper, 1, [dm104c.green, dm104c.teal, dm104c.orange][i], 2.6))
    parts.push(dm104Txt(620, y - 6, conclude[i], 13.5, dm104c.ink, 'middle', '700'))
    parts.push(dm104Badge(516, y, `${i + 1}`, [dm104c.green, dm104c.teal, dm104c.orange][i]))
  }
  // lanes 1 and 2: single forward routes
  parts.push(dm104Arrow(244, laneY[0], 530, laneY[0], dm104c.green, 2.6))
  parts.push(dm104Txt(386, laneY[0] - 12, route[0], 11, dm104c.green, 'middle', '700'))
  parts.push(dm104Arrow(244, laneY[1], 530, laneY[1], dm104c.teal, 2.6))
  parts.push(dm104Txt(386, laneY[1] - 12, route[1], 11, dm104c.tealInk, 'middle', '700'))
  // lane 3: through the red impossibility node
  parts.push(dm104Arrow(244, laneY[2], 330, laneY[2], dm104c.orange, 2.6))
  parts.push(dm104Chip(336, laneY[2] - 26, 168, 52, 'P ∧ ¬P — IMPOSSIBLE', dm104c.panel3, dm104c.red, dm104c.red, 12.5))
  parts.push(dm104Arrow(504, laneY[2], 530, laneY[2], dm104c.orange, 2.6))
  parts.push(dm104Txt(286, laneY[2] - 36, route[2], 10.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(386, laneY[2] + 42, 'the negation of the goal detonates — nothing true can entail the impossible', 10.5, dm104c.mid, 'middle', '600'))
  // the census reading of each costume
  parts.push(dm104Txt(380, 462, 'costume 1 rules out the leak row (T, F) by marching from p; costume 2 rules it out by marching backward from ¬q; costume 3 assumes the row exists and burns the whole table down', 8.63, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 478, 'the costumes are interchangeable in power — a provable statement is provable in each — the choice is made for the richness of the assumption, never for the truth', 9.58, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 488, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the parity machine: one input, two lanes; the     */
/* even lane squaring to an even square, the odd lane carrying the     */
/* (2k+1)² expansion box and its regrouped twin; the three pinned      */
/* odd witnesses, the even witness and the census pair all computed    */
/* in code                                                             */
/* ------------------------------------------------------------------ */
const dm104F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE PARITY MACHINE — THE SQUARE INHERITS THE PARITY OF ITS BASE', 13, dm104c.ink, 'middle', '700'))
  // the even lane
  parts.push(dm104Txt(275, 60, 'THE EVEN LANE', 11.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Chip(210, 74, 130, 38, 'n = 2k', dm104c.paper, dm104c.green, dm104c.ink, 13))
  parts.push(dm104Chip(368, 74, 160, 38, 'n² = (2k)² = 4k²', dm104c.paper, dm104c.green, dm104c.ink, 12.5))
  parts.push(dm104Chip(556, 74, 160, 38, 'n² = 2(2k²) — EVEN', dm104c.panel, dm104c.green, dm104c.ink, 12))
  parts.push(dm104Arrow(340, 93, 368, 93, dm104c.green))
  parts.push(dm104Arrow(528, 93, 556, 93, dm104c.green))
  // the even-square witness, computed
  const evBase = 2 * 6
  const evSq = evBase * evBase
  parts.push(dm104Chip(400, 124, 316, 34, `the even-square witness k = 6: ${evBase}² = ${evSq} = 2·${evSq / 2}`, dm104c.sep, dm104c.green, dm104c.tealInk, 12))
  // the input hopper and the parity splitter
  parts.push(dm104Chip(48, 222, 120, 40, 'n — an integer', dm104c.paper, dm104c.ink, dm104c.ink, 12))
  parts.push(dm104Arrow(170, 230, 206, 100, dm104c.mid, 2, '5 4'))
  parts.push(dm104Arrow(170, 254, 206, 310, dm104c.mid, 2, '5 4'))
  parts.push(dm104Txt(214, 172, 'which parity?', 10.5, dm104c.mid, 'middle', '700'))
  // the odd lane
  parts.push(dm104Txt(275, 276, 'THE ODD LANE', 11.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Chip(210, 290, 130, 38, 'n = 2k + 1', dm104c.paper, dm104c.orange, dm104c.ink, 13))
  parts.push(dm104Chip(368, 290, 160, 38, '(2k+1)² = 4k² + 4k + 1', dm104c.panel2, dm104c.amber, dm104c.ink, 11.5))
  parts.push(dm104Chip(556, 290, 160, 38, 'n² = 2(2k²+2k) + 1 — ODD', dm104c.panel3, dm104c.orange, dm104c.ink, 11))
  parts.push(dm104Arrow(340, 309, 368, 309, dm104c.orange))
  parts.push(dm104Arrow(528, 309, 556, 309, dm104c.orange))
  parts.push(dm104Txt(448, 342, 'expand', 10.5, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(636, 342, 'regroup — the 2 comes out front', 10.5, dm104c.amber, 'middle', '700'))
  // the three pinned odd witnesses, computed
  const oddKs = [1, 4, 10]
  oddKs.forEach((k, i) => {
    const n = 2 * k + 1
    const sq = n * n
    const half = 2 * k * k + 2 * k
    parts.push(dm104Chip(48 + i * 240, 354, 224, 34, `k = ${k}: ${n}² = ${sq} = 2·${half} + 1`, dm104c.paper, dm104c.amber, dm104c.ink, 11.5))
  })
  // the census pair, computed
  const sixSq = 6 * 6
  const sevenSq = 7 * 7
  parts.push(dm104Chip(120, 400, 520, 36, `the census pair: 6² = ${sixSq} EVEN (6 even), 7² = ${sevenSq} ODD (7 odd)`, dm104c.panel, dm104c.ink, dm104c.ink, 12))
  // footnotes
  parts.push(dm104Txt(380, 458, 'the odd lane is the contrapositive costume at work: from “n² even → n even” the march moves to “n odd → n² odd”, where the form 2k + 1 is fuel for algebra', 10.03, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 474, 'the expansion (2k+1)² = 4k² + 4k + 1 is the load-bearing rung: both middle terms are even, so the pair factors as 2(2k² + 2k) and the square is 2·(integer) + 1 — odd', 9.72, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 490, 'the census pair is an audit, not a proof — the lemma proves the lane for EVERY integer at once; 1.1’s law recalled: verification is never proof', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 500, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the square-root-two ladder: nine rungs descending  */
/* from the lowest-terms assumption to the both-even contradiction     */
/* stamp, badges numbering the rungs, the descent rung flagged, the     */
/* borrowed parity lemma braced on the left                            */
/* ------------------------------------------------------------------ */
const dm104F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE √2 LADDER — NINE RUNGS DOWN TO THE CONTRADICTION', 13, dm104c.ink, 'middle', '700'))
  parts.push(dm104Chip(486, 40, 254, 34, 'gcd(p, q) = 1 — the promise that will break', dm104c.panel2, dm104c.amber, dm104c.ink, 11))
  const rung: Array<{ s: string; fill: string; st: string; col: string }> = [
    { s: 'ASSUME √2 = p/q in lowest terms', fill: dm104c.panel2, st: dm104c.amber, col: dm104c.ink },
    { s: 'square both sides: p² = 2q²', fill: dm104c.sep, st: dm104c.teal, col: dm104c.tealInk },
    { s: 'so p² is even', fill: dm104c.paper, st: dm104c.ink, col: dm104c.ink },
    { s: 'PARITY LEMMA (iii): p is even', fill: dm104c.panel, st: dm104c.green, col: dm104c.ink },
    { s: 'write p = 2m', fill: dm104c.paper, st: dm104c.ink, col: dm104c.ink },
    { s: 'substitute: 4m² = 2q²', fill: dm104c.sep, st: dm104c.teal, col: dm104c.tealInk },
    { s: 'THE DESCENT STEP — halve: q² = 2m²', fill: dm104c.panel3, st: dm104c.orange, col: dm104c.orange },
    { s: 'PARITY LEMMA again: q is even', fill: dm104c.panel, st: dm104c.green, col: dm104c.ink },
    { s: 'BOTH even — lowest terms is DEAD', fill: dm104c.panel3, st: dm104c.red, col: dm104c.red },
  ]
  rung.forEach((r, i) => {
    const x = i % 2 === 0 ? 120 : 280
    const y = 40 + i * 56
    parts.push(dm104Chip(x, y, 340, 38, r.s, r.fill, r.st, r.col, 12.5))
    parts.push(dm104Badge(x - 26, y + 19, `${i + 1}`, r.st === dm104c.ink ? dm104c.amber : r.st))
    if (i < rung.length - 1) {
      const nx = i % 2 === 0 ? 280 : 120
      parts.push(dm104Arrow(x + 170, y + 38, nx + 170, y + 56, dm104c.mid, 2))
    }
  })
  // the contradiction stamp beside the final rung
  parts.push(dm104Chip(500, 489, 200, 36, 'CONTRADICTION', dm104c.panel3, dm104c.red, dm104c.red, 13))
  // the borrowed-lemma brace: rungs 4 and 8 (both at x = 120)
  parts.push(dm104Line(58, 227, 58, 451, dm104c.green, 2, '5 4'))
  parts.push(dm104Line(50, 227, 66, 227, dm104c.green, 2))
  parts.push(dm104Line(50, 451, 66, 451, dm104c.green, 2))
  parts.push(dm104Txt(44, 322, 'the borrowed', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(44, 336, 'lemma (iii),', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(44, 350, 'worn twice', 10.5, dm104c.green, 'middle', '700'))
  // the descent annotation beside rung 7
  parts.push(dm104Txt(672, 381, 'the hinge', 10.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(672, 395, 'of the proof', 10.5, dm104c.orange, 'middle', '700'))
  // footnotes
  parts.push(dm104Txt(380, 548, 'nine rungs, one borrowed lemma, and a promise broken: every rung is reversible arithmetic except the first — which is why the assumption, not the arithmetic, is what dies', 9.14, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 564, 'the descent step is the hinge: it carries the evenness from the numerator down into the denominator — p = 2m → 4m² = 2q² → q² = 2m²', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 580, 'rungs 4 and 8 wear the parity lemma of section (iii) inside a contradiction costume — proof costumes compose', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 592, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the number-line bracketing: 1.4 and 1.5 with their */
/* exact squares 1.96 and 2.25, the root pinned at 1.4142136, a zoom   */
/* band carrying the digits to ten places; every position computed     */
/* from the scale, never eyeballed                                     */
/* ------------------------------------------------------------------ */
const dm104F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE BRACKETING LINE — WHERE THE ROOT OF 2 LIVES', 13, dm104c.ink, 'middle', '700'))
  const mx = (t: number): number => 80 + (t - 1.3) * (620 / 0.3)
  const r2 = Math.sqrt(2)
  // the zoom band: 1.40 to 1.50 magnified to 480 px
  const zx = (t: number): number => 150 + (t - 1.4) * 4800
  parts.push(dm104Txt(380, 78, 'THE ZOOM BAND — 1.40 TO 1.50 AT 4800 PIXELS PER UNIT', 11, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Rect(150, 88, 480, 82, dm104c.sep, 0.6, dm104c.teal, 1.6))
  for (let i = 0; i <= 10; i++) {
    const t = 1.4 + i * 0.01
    const big = i % 2 === 0
    parts.push(dm104Line(zx(t), 160, zx(t), big ? 148 : 154, dm104c.teal, big ? 1.8 : 1.2))
    if (big) parts.push(dm104Txt(zx(t), 182, t.toFixed(2), 10.5, dm104c.tealInk, 'middle'))
  }
  // the root inside the band, computed
  parts.push(dm104Dot(zx(r2), 125, dm104c.orange, 6))
  parts.push(dm104Halo(zx(r2), 106, '√2 = 1.4142136 (7 dp)', 11.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(zx(r2), 147, 'ten places: 1.4142135624', 10.5, dm104c.ink, 'middle', '600'))
  // the main line
  parts.push(dm104Line(64, 250, 700, 250, dm104c.green, 2.8))
  parts.push(dm104Head(706, 250, 1, 0, dm104c.green))
  for (const t of [1.3, 1.4, 1.5, 1.6]) {
    parts.push(dm104Line(mx(t), 245, mx(t), 255, dm104c.faint, 1.6))
    parts.push(dm104Txt(mx(t), 272, t.toFixed(1), 11, dm104c.mid, 'middle'))
  }
  // the witnesses and the root on the main line
  parts.push(dm104Dot(mx(1.4), 250, dm104c.teal, 5))
  parts.push(dm104Txt(mx(1.4) - 10, 230, '1.4² = 1.96 — exact', 11, dm104c.tealInk, 'end', '700'))
  parts.push(dm104Dot(mx(1.5), 250, dm104c.teal, 5))
  parts.push(dm104Txt(mx(1.5) + 10, 230, '1.5² = 2.25 — exact', 11, dm104c.tealInk, 'start', '700'))
  parts.push(dm104Dot(mx(r2), 250, dm104c.orange, 6.5))
  parts.push(dm104Halo(mx(r2), 214, '√2 — the number whose square is 2', 11.5, dm104c.orange, 'middle', '700'))
  parts.push(dm104Txt(mx(r2), 292, '1.4142136 (7 dp), 1.4142135624 (10 dp)', 10.5, dm104c.ink, 'middle', '600'))
  // the magnifier link from the line up to the band
  parts.push(dm104Circ(mx(r2), 250, 13, dm104c.orange, 2, '4 3'))
  parts.push(dm104Line(mx(r2) - 8, 240, zx(r2) + 8, 135, dm104c.faint, 1.6, '4 4'))
  // the bracketing chip
  parts.push(dm104Chip(140, 310, 480, 36, 'the bracketing with exact decimal witnesses: 1.4² = 1.96 &lt; 2 &lt; 2.25 = 1.5²', dm104c.paper, dm104c.ink, dm104c.ink, 12))
  // footnotes
  parts.push(dm104Txt(380, 368, 'both squares are EXACT decimals — 1.96 and 2.25 are witnesses, not approximations — so the root is pinned strictly between 1.4 and 1.5', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 384, 'the decimals narrow the cage forever but never finish: the proof question is not WHERE the root lives but WHETHER any fraction lands on it — section (iv)', 10.13, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the counterexample dart: the wall “all primes are  */
/* odd” pierced by the even prime 2; the surviving census cannot       */
/* repair the claim                                                    */
/* ------------------------------------------------------------------ */
const dm104F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE COUNTEREXAMPLE DART — ONE WITNESS, ONE WALL', 13, dm104c.ink, 'middle', '700'))
  // the wall of bricks — bricks fully hidden behind the opaque plaque
  // chip (84, 168, 232, 40) are not drawn: the plaque replaces them, and
  // its label then never crosses a brick border
  for (let row = 0; row < 10; row++) {
    const by = 76 + row * 26
    const off = row % 2 === 0 ? 0 : 27
    for (let col = 0; col < 6; col++) {
      const bx = 66 + off + col * 54
      if (bx + 54 <= 336 && !(bx >= 84 && bx + 52 <= 316 && by >= 168 && by + 24 <= 208))
        parts.push(dm104Rect(bx, by, 52, 24, dm104c.panel, 0.7, dm104c.sep, 1.4))
    }
  }
  parts.push(dm104Rect(64, 74, 272, 262, dm104c.paper, 0, dm104c.green, 2.6))
  parts.push(dm104Txt(200, 62, 'THE WALL: A UNIVERSAL CLAIM', 11, dm104c.ink, 'middle', '700'))
  // the plaque on the wall
  parts.push(dm104Chip(84, 168, 232, 40, '∀ primes p : p is odd', dm104c.paper, dm104c.ink, dm104c.ink, 13))
  // the dart: shaft, fletching, tip
  parts.push(dm104Line(688, 92, 296, 205, dm104c.orange, 3))
  parts.push(dm104Poly([[688, 92], [672, 78], [676, 100]], dm104c.orange, 1, dm104c.orange, 0))
  parts.push(dm104Poly([[688, 92], [672, 106], [682, 112]], dm104c.orange, 1, dm104c.orange, 0))
  parts.push(dm104Txt(560, 128, 'the dart: 2 — even AND prime', 12, dm104c.orange, 'middle', '700'))
  // the impact
  parts.push(dm104Circ(296, 205, 14, dm104c.red, 2.4, '3 3'))
  // the verdict stamp, seated below the wall (inside the wall every seat
  // crosses a brick border)
  parts.push(dm104Chip(128, 338, 144, 36, 'REFUTED', dm104c.panel3, dm104c.red, dm104c.red, 14))
  // the surviving census
  parts.push(dm104Rect(380, 180, 360, 158, dm104c.sep, 0.5, dm104c.teal, 1.8))
  parts.push(dm104Txt(560, 200, 'THE SURVIVING CENSUS', 11.5, dm104c.tealInk, 'middle', '700'))
  const survivors = ['3 odd — checks green', '5 odd — checks green', '7 odd — checks green', '11 odd — checks green']
  survivors.forEach((s, i) => {
    parts.push(dm104Chip(460, 210 + i * 28, 200, 24, s, dm104c.paper, dm104c.teal, dm104c.tealInk, 11))
  })
  parts.push(dm104Txt(560, 330, 'a thousand green checks cannot repair one red X', 10.5, dm104c.red, 'middle', '700'))
  // footnotes
  parts.push(dm104Txt(380, 386, 'the refutation law at work: ¬∀x F(x) = ∃x ¬F(x) — the claim dies the moment ONE prime is found even, and 2 is prime (divisors 1 and 2 only)', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 402, 'the wall was built from infinitely many green checks — 3, 5, 7, 11, … all odd — and it took ONE number to knock it down: the witness economy', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the vacuous-truth empty room: the empty domain,    */
/* the scan that finds nothing, the verdict TRUE — vacuously           */
/* ------------------------------------------------------------------ */
const dm104F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE VACUOUS-TRUTH EMPTY ROOM — THE DOMAIN WITH NO ELEMENTS', 13, dm104c.ink, 'middle', '700'))
  // the room
  parts.push(dm104Rect(96, 80, 280, 260, dm104c.paper, 1, dm104c.green, 2.8))
  parts.push(dm104Rect(216, 300, 40, 40, dm104c.sep, 1, dm104c.green, 2))
  parts.push(dm104Txt(236, 66, 'THE EMPTY DOMAIN — ∅', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(236, 214, 'no elements — nothing to scan', 11, dm104c.mid, 'middle', '600'))
  // the sweep arcs inside the room
  parts.push(dm104Circ(236, 214, 44, dm104c.faint, 2, '5 4'))
  parts.push(dm104Circ(236, 214, 78, dm104c.faint, 2, '5 4'))
  parts.push(dm104Chip(136, 252, 200, 32, 'scan: 0 checks, 0 failures', dm104c.paper, dm104c.teal, dm104c.tealInk, 11.5))
  // the claim board and the verdict
  parts.push(dm104Chip(420, 92, 304, 40, 'CLAIM: ∀x ∈ ∅ : x > 100', dm104c.panel2, dm104c.amber, dm104c.ink, 13))
  parts.push(dm104Chip(420, 150, 304, 40, 'VERDICT: TRUE — VACUOUSLY', dm104c.panel, dm104c.green, dm104c.ink, 13.5))
  parts.push(dm104Txt(572, 224, 'rows to audit: 0', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(572, 246, 'failures found: 0', 11.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(572, 268, 'a counterexample needs an x — the room holds none', 10.5, dm104c.mid, 'middle', '600'))
  parts.push(dm104Txt(572, 306, 'the twin oddity, honestly: ∀x ∈ ∅ (x > 100) and', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(572, 322, '∀x ∈ ∅ (x ≤ 100) are BOTH true — no element exists to disagree', 10.5, dm104c.ink, 'middle'))
  // footnotes
  parts.push(dm104Txt(380, 362, '1.2 priced the vacuous ROWS of the census — a false premise activates no promise; this room prices the empty DOMAIN — the two vacuous registers', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 378, 'vacuous truth is not a trick: it is the only reading that keeps the quantifier laws exact on every set, the empty set included', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the proof-decision tree: read the goal’s shape,    */
/* choose the costume                                                  */
/* ------------------------------------------------------------------ */
const dm104F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE PROOF-DECISION TREE — WHICH COSTUME WHEN', 13, dm104c.ink, 'middle', '700'))
  // the root
  parts.push(dm104Chip(240, 46, 280, 44, 'READ THE GOAL’S SHAPE', dm104c.panel2, dm104c.amber, dm104c.ink, 14))
  // the three route chips and the arrows to them
  const routes = [
    { x: 140, s: 'a positive construction', st: dm104c.green },
    { x: 380, s: 'an implication, awkward premise', st: dm104c.teal },
    { x: 620, s: 'a negation / non-existence', st: dm104c.orange },
  ]
  routes.forEach((r) => {
    parts.push(dm104Arrow(380, 90, r.x, 192, dm104c.mid, 2.2))
    parts.push(dm104Chip(r.x - 118, 196, 236, 32, r.s, dm104c.paper, r.st, dm104c.ink, 11))
    parts.push(dm104Arrow(r.x, 228, r.x, 250, r.st, 2.2))
  })
  // the three leaves
  parts.push(dm104Chip(25, 254, 230, 44, 'DIRECT — march from p', dm104c.panel, dm104c.green, dm104c.ink, 12.5))
  parts.push(dm104Chip(265, 254, 230, 44, 'CONTRAPOSITIVE — prove ¬q → ¬p', dm104c.sep, dm104c.teal, dm104c.ink, 11.5))
  parts.push(dm104Chip(505, 254, 230, 44, 'CONTRADICTION — assume ¬(goal)', dm104c.panel3, dm104c.orange, dm104c.ink, 11.5))
  // the micro-classics
  parts.push(dm104Txt(140, 322, 'classic: n even → n² even', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Txt(380, 322, 'classic: n² even → n even', 10.5, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(620, 322, 'classic: √2 is not a fraction p/q', 10.5, dm104c.orange, 'middle', '700'))
  // the honesty note (two wrapped lines inside the chip)
  parts.push(dm104Chip(60, 346, 640, 36, '', dm104c.paper, dm104c.ink, dm104c.ink, 11))
  parts.push(dm104Txt(380, 361, 'the costume is chosen for the convenience of the march — every provable statement', 11, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 375, 'is provable in each costume; pick the one whose assumption is richest', 11, dm104c.ink, 'middle'))
  // footnotes
  parts.push(dm104Txt(380, 402, 'when the goal is an equivalence, prove two implications and read each separately; when it is a disjunction, try the cases first', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 418, 'the fourth costume — induction for infinite families — is the Domino Principle lesson’s ground; this book’s chapter 3 industrializes it', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 430, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the contrapositive row by row: the table every cell of which   */
/* is computed by the truth engine, plus the refutation core strip      */
const dm104S1 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE CONTRAPOSITIVE, ROW BY ROW — EVERY CELL ENGINE-COMPUTED', 12.5, dm104c.ink, 'middle', '700'))
  const colX: Array<{ x: number; h: string }> = [
    { x: 55, h: '(p, q)' }, { x: 120, h: 'p' }, { x: 165, h: 'q' },
    { x: 215, h: '¬q' }, { x: 262, h: '¬p' },
    { x: 390, h: 'contrapositive ¬q → ¬p' }, { x: 540, h: 'original p → q' }, { x: 660, h: 'agree?' },
  ]
  for (const c of colX) parts.push(dm104Txt(c.x, 66, c.h, 10.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Line(40, 78, 720, 78, dm104c.sep, 1.6))
  dm104Rows.forEach(([p, q], i) => {
    const y = 106 + i * 32
    parts.push(dm104Txt(55, y, dm104RowName(p, q), 11.5, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(120, y, dm104TF(p), 12, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(165, y, dm104TF(q), 12, dm104c.ink, 'middle', '700'))
    parts.push(dm104Txt(215, y, dm104TF(dm104Not(q)), 12, dm104c.mid, 'middle', '700'))
    parts.push(dm104Txt(262, y, dm104TF(dm104Not(p)), 12, dm104c.mid, 'middle', '700'))
    parts.push(dm104Txt(390, y, dm104TF(dm104Contra[i]), 12.5, dm104Contra[i] ? dm104c.ink : dm104c.red, 'middle', '700'))
    parts.push(dm104Txt(540, y, dm104TF(dm104Orig[i]), 12.5, dm104Orig[i] ? dm104c.ink : dm104c.red, 'middle', '700'))
    parts.push(dm104Txt(660, y, dm104Orig[i] === dm104Contra[i] ? '≡' : '≠', 13, dm104Orig[i] === dm104Contra[i] ? dm104c.green : dm104c.red, 'middle', '700'))
    parts.push(dm104Line(40, y + 10, 720, y + 10, dm104c.sep, 1))
  })
  parts.push(dm104Txt(380, 246, 'the two columns match on every row — p → q ≡ ¬q → ¬p, and the single shared leak sits at (T, F)', 11, dm104c.ink, 'middle', '700'))
  // the refutation core strip, computed on the same rows
  const notImp = dm104Rows.map(([p, q]) => dm104TF(dm104Not(dm104Imp(p, q)))).join(', ')
  const andNot = dm104Rows.map(([p, q]) => dm104TF(dm104And(p, dm104Not(q)))).join(', ')
  parts.push(dm104Txt(380, 276, 'THE REFUTATION CORE, ON THE SAME FOUR ROWS', 10.5, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Chip(180, 288, 190, 32, `¬(p → q): ${notImp}`, dm104c.paper, dm104c.teal, dm104c.tealInk, 12))
  parts.push(dm104Chip(390, 288, 190, 32, `p ∧ ¬q: ${andNot}`, dm104c.paper, dm104c.teal, dm104c.tealInk, 12))
  parts.push(dm104Txt(380, 344, 'the lone-leak law in one line: to deny the promise is to keep the premise and break the conclusion — the (T, F) row, the counterexample’s birthplace', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 360, 'this strip is the inner half of the refutation law of Equation (1.3) — the outer half is the quantifier swap ¬∀ = ∃¬', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 372, 'The contrapositive computed row by row, with the refutation core showing that not p implies q equals p and not q', 'A table of four rows for the four combinations of p and q, with columns for p, q, not q, not p, the contrapositive not q implies not p, the original p implies q, and an agreement column reading equivalence on every row. Beneath, two chips show that the column of not p implies q and the column of p and not q both read F, T, F, F down the census — the lone-leak law. Footnotes tie the strip to the refutation law.', parts)
}

/* S2 — the descent step drawn with both arrows: substitute forward,   */
/* halve and multiply back — the engine check computed at m = 3        */
const dm104S2 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE DESCENT STEP — DRAWN BOTH WAYS', 12.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Chip(70, 150, 140, 56, 'p = 2m', dm104c.paper, dm104c.green, dm104c.ink, 15))
  parts.push(dm104Chip(305, 150, 150, 56, '4m² = 2q²', dm104c.sep, dm104c.teal, dm104c.tealInk, 15))
  parts.push(dm104Chip(550, 150, 140, 56, 'q² = 2m²', dm104c.panel3, dm104c.orange, dm104c.ink, 15))
  parts.push(dm104Arrow(214, 178, 299, 178, dm104c.green, 2.4))
  parts.push(dm104Txt(256, 134, 'substitute, then square: (2m)² = 4m²', 10.5, dm104c.green, 'middle', '700'))
  parts.push(dm104Arrow(459, 170, 544, 170, dm104c.amber, 2.6))
  parts.push(dm104Arrow(544, 188, 459, 188, dm104c.amber, 2.6))
  parts.push(dm104Txt(501, 132, 'the descent step — halve', 10.5, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(501, 232, 'reverse: multiply back — nothing is lost', 10.5, dm104c.amber, 'middle', '700'))
  // the engine check, computed
  const m = 3
  const left = 4 * m * m
  const right = 2 * (2 * m * m)
  parts.push(dm104Chip(180, 268, 400, 36, `the engine check at m = ${m}: ${left} = ${right} — the halving is exact, both directions`, dm104c.panel, dm104c.green, dm104c.ink, 12))
  parts.push(dm104Txt(380, 330, 'the evenness descends from the numerator p into the denominator q — that is what makes the fraction reduce, and reducing forever is the impossibility', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 346, 'both arrows are the honesty: q² = 2m² multiplies straight back to 4m² = 2q², so no arithmetic dies in the step — only the lowest-terms assumption does', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 362, 'The descent step drawn both ways: from p equals two m to four m squared equals two q squared to q squared equals two m squared, with the halving shown reversible', 'Three boxes in a row: p equals two m, four m squared equals two q squared, and q squared equals two m squared. An arrow from the first to the second is labelled substitute then square; between the second and third, two opposing arrows are labelled the descent step, halve, and reverse, multiply back. An engine check chip confirms the halving is exact at m equal to three. Footnotes explain that the evenness descends from numerator to denominator and that both directions are honest.', parts)
}

/* S3 — the 66/34 census Venn: two overlapping circles, the four       */
/* disjoint rooms, the union and complement computed                   */
const dm104S3 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE 100-PEOPLE CENSUS — FOUR ROOMS, EVERY COUNTED NUMBER COMPUTED', 12.5, dm104c.ink, 'middle', '700'))
  const T = 51, C = 45, B = 30
  const union = T + C - B
  const neither = 100 - union
  const teaOnly = T - B
  const cofOnly = C - B
  parts.push(dm104Rect(70, 72, 620, 284, dm104c.paper, 1, dm104c.ink, 2.4))
  parts.push(dm104Txt(96, 94, 'U — 100 people surveyed', 11, dm104c.ink, 'start', '700'))
  parts.push(dm104Disc(300, 218, 108, dm104c.panel, 0.75, dm104c.teal, 2.6))
  parts.push(dm104Disc(442, 218, 108, dm104c.panel2, 0.7, dm104c.amber, 2.6))
  parts.push(dm104Txt(255, 138, `T — ${T} total`, 12, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(487, 138, `C — ${C} total`, 12, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(262, 224, `tea only ${teaOnly}`, 12.5, dm104c.tealInk, 'middle', '700'))
  parts.push(dm104Txt(371, 224, `both ${B}`, 13.5, dm104c.ink, 'middle', '700'))
  parts.push(dm104Txt(482, 224, `coffee only ${cofOnly}`, 12.5, dm104c.amber, 'middle', '700'))
  parts.push(dm104Txt(380, 330, `neither — ${neither}`, 12.5, dm104c.red, 'middle', '700'))
  parts.push(dm104Chip(110, 378, 300, 38, `at least one: ${T} + ${C} − ${B} = ${union}`, dm104c.panel, dm104c.green, dm104c.ink, 13))
  parts.push(dm104Chip(430, 378, 240, 38, `neither: 100 − ${union} = ${neither}`, dm104c.panel3, dm104c.red, dm104c.red, 13))
  parts.push(dm104Txt(380, 444, `the four-room audit: ${teaOnly} + ${B} + ${cofOnly} + ${neither} = 100 — and the ${neither} refusers are ${neither} standing counterexamples to “everyone drinks at least one”`, 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 460, 'the rooms are disjoint by construction — that is why inclusion–exclusion works: the overlap was counted twice, so it is subtracted once', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 474, 'The tea and coffee census drawn as a Venn diagram of 100 people with 51 tea, 45 coffee, 30 both, 66 at least one and 34 neither', 'A rectangle holding 100 people with two overlapping circles labelled tea 51 and coffee 45. The left-only region reads tea only 21, the overlap reads both 30, the right-only region reads coffee only 15, and the region outside both circles reads neither 34. Two chips beneath give the computations 51 plus 45 minus 30 equals 66 at least one and 100 minus 66 equals 34 neither. Footnotes state the four-room audit sums to 100 and that the rooms are disjoint by construction.', parts)
}

/* S4 — the root-three descent: the template honestly generalized,    */
/* with the primality honesty note (4 divides 2² yet 4 does not        */
/* divide 2 — the rung needs a prime)                                   */
const dm104S4 = (): string => {
  const parts: string[] = []
  parts.push(dm104Txt(380, 16, 'THE √3 DESCENT — THE TEMPLATE, HONESTLY GENERALIZED', 12.5, dm104c.ink, 'middle', '700'))
  // row 1
  parts.push(dm104Chip(30, 76, 160, 40, 'assume √3 = p/q lowest', dm104c.panel2, dm104c.amber, dm104c.ink, 11))
  parts.push(dm104Chip(205, 76, 110, 40, 'p² = 3q²', dm104c.sep, dm104c.teal, dm104c.tealInk, 12.5))
  parts.push(dm104Chip(330, 76, 90, 40, '3 | p²', dm104c.paper, dm104c.ink, dm104c.ink, 12.5))
  parts.push(dm104Chip(435, 76, 130, 40, '3 is PRIME: 3 | p', dm104c.panel, dm104c.green, dm104c.ink, 11.5))
  parts.push(dm104Chip(580, 76, 110, 40, 'p = 3m', dm104c.paper, dm104c.ink, dm104c.ink, 12.5))
  parts.push(dm104Arrow(190, 96, 205, 96, dm104c.mid, 1.8))
  parts.push(dm104Arrow(315, 96, 330, 96, dm104c.mid, 1.8))
  parts.push(dm104Arrow(420, 96, 435, 96, dm104c.green, 1.8))
  parts.push(dm104Arrow(565, 96, 580, 96, dm104c.mid, 1.8))
  // the elbow connector from row 1 to row 2
  parts.push(dm104Line(635, 116, 635, 158, dm104c.mid, 1.8, '5 4'))
  parts.push(dm104Line(635, 158, 155, 158, dm104c.mid, 1.8, '5 4'))
  parts.push(dm104Arrow(155, 158, 155, 176, dm104c.mid, 1.8))
  parts.push(dm104Txt(400, 152, 'substitute p = 3m into p² = 3q², then square', 10.5, dm104c.mid, 'middle', '700'))
  // row 2
  parts.push(dm104Chip(90, 180, 130, 40, '9m² = 3q²', dm104c.sep, dm104c.teal, dm104c.tealInk, 12.5))
  parts.push(dm104Chip(240, 180, 230, 40, 'q² = 3m² — the descent step', dm104c.panel3, dm104c.orange, dm104c.ink, 11.5))
  parts.push(dm104Chip(490, 180, 70, 40, '3 | q', dm104c.paper, dm104c.ink, dm104c.ink, 12.5))
  parts.push(dm104Chip(575, 180, 155, 40, 'BOTH divisible by 3', dm104c.panel3, dm104c.red, dm104c.red, 11.5))
  parts.push(dm104Arrow(220, 200, 240, 200, dm104c.mid, 1.8))
  parts.push(dm104Arrow(470, 200, 490, 200, dm104c.orange, 1.8))
  parts.push(dm104Arrow(560, 200, 575, 200, dm104c.red, 1.8))
  // the contradiction stamp
  parts.push(dm104Chip(170, 250, 420, 38, 'CONTRADICTION — both divisible by 3, lowest terms dead', dm104c.panel3, dm104c.red, dm104c.red, 13))
  // the honesty notes
  parts.push(dm104Txt(380, 316, 'the honest edge of the template: 4 divides 2² = 4, yet 4 does not divide 2 — the divisibility rung NEEDS a prime,', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 332, 'and that is exactly why √4 = 2 is rational while √3 is not — the template transfers only as far as the arithmetic carries it', 10.5, dm104c.ink, 'middle'))
  parts.push(dm104Txt(380, 356, 'the load-bearing fact: if a PRIME divides a product, it divides one of the factors — here the product is p · p, so 3 | p', 10.5, dm104c.tealInk, 'middle'))
  parts.push(dm104Txt(380, 372, 'every rung of the √2 ladder found its √3 twin: the costumes transfer, and the arithmetic must be re-checked at every rung', 10.5, dm104c.tealInk, 'middle'))
  return dm104Svg(760, 388, 'The square root of three descent on the square root of two template, ending in the both-divisible-by-three contradiction', 'Two rows of chips. The first row assumes the square root of three equals p over q in lowest terms, squares to p squared equals three q squared, reads three divides p squared, invokes the primality of three to get three divides p, and writes p equals three m. An elbow connector leads to the second row: nine m squared equals three q squared, the descent step q squared equals three m squared, three divides q, both divisible by three. A red contradiction chip follows. Footnotes note that the divisibility rung needs a prime, witnessed by four dividing two squared without dividing two, and that this is why the square root of four is rational.', parts)
}

/* -- APPEND FIGURES ABOVE THIS LINE -- */

export const lessonDm104: Lesson = {
  id: 'dm-implication-contrapositive-and-contradiction',
  number: '1.4',
  title: 'Implication, Contrapositive and Contradiction',
  concepts: [
    'the contrapositive equivalence',
    'converse and inverse',
    'direct proof',
    'proof by contrapositive',
    'proof by contradiction',
    'the counterexample craft',
  ],
  objectives: [
    'Run the four-way census: verify that p → q and its contrapositive ¬q → ¬p agree on every row, that the converse q → p matches the inverse ¬p → ¬q, and that the two classes part company exactly at (T, F) and (F, T)',
    'Choose a proof costume by reading the goal: direct for positive constructions, contrapositive when the premise is richer negated, contradiction when the goal is a negation — and justify each choice from the census, never from habit',
    'Prove the parity theorem by contrapositive: expand the odd-square lemma (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, verify at k = 1, 4, 10 with the witness 81 = 2·40 + 1, and the even-square twin 144 = 2·72',
    'Reproduce the Euclid descent for √2: assume p/q in lowest terms, derive p² = 2q², run the descent step 4m² = 2q² → q² = 2m², meet the both-even contradiction, and bracket the value with 1.96 < 2 < 2.25',
    'Refute quantified claims with the witness economy: the law ¬∀x(P(x) → Q(x)) = ∃x(P(x) ∧ ¬Q(x)), the prime 2 killing “all primes are odd”, the vacuously true ∀x ∈ ∅ (x > 100), and the 66/34 census',
    'Recognize the exam register — contrapositive equivalence items, the √2 argument structure, counterexample items in GATE CS costume — and credit the Mathematical Logic book and the Domino Principle lesson with the neighbouring theory each borrows',
  ],
  prerequisites: ['dm-the-logic-toolkit-assembled', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from the toolkit and the census        */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.3 closed with censuses: 22 + 18 − 9 = 31 students in the union, 9 in neither, every number priced by the sets-and-functions toolkit that 1.2 assembled. This lesson picks up the one tool 1.2 deliberately left on the bench: the IMPLICATION. Lesson 1.2 read it honestly — the lone leak at (T, F), the vacuous rows, the disjunctive rewrite p → q ≡ ¬p ∨ q — and it named the conditional’s family too: the converse, the inverse, the contrapositive. But it refused to exploit them. The anatomy was set on the table, 1.2 said, and the exploitation was 1.4’s ground. This is 1.4. The family becomes machinery: the contrapositive turns one statement into an exactly equivalent partner for free, and contradiction — the strongest costume — reaches the claims no direct march can touch. The classic witnesses follow: parity, where the contrapositive earns its keep on every integer that ever lived; √2, where contradiction settles a twenty-three-century-old question in nine rungs; and the counterexample craft, where a single number — the prime 2 — executes a claim about infinitely many primes at a stroke. Every number below was computed and checked by the chapter’s pin engine before a word of this prose existed: the four-way census, the 81 and 144 witnesses, the descent step, the 66/34 census. The figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the four-way census: the original, its converse, its inverse and its contrapositive run side by side on the four rows — and the run reveals two equivalence classes, with the original and the converse disagreeing at exactly the two mixed rows, (T, F) and (F, T). Second, the three costumes of proof: direct, contrapositive, contradiction — what each assumes, what each concludes, and how to read a goal’s shape to choose. Third, the classic contrapositive: parity, the odd-square lemma worked at k = 1, 4 and 10 with the 81 witness, and the census 36 even, 49 odd. Fourth, the classic contradiction: √2 bracketed by the exact decimal witnesses 1.96 and 2.25, pinned at 1.4142136, and killed by the full Euclid descent. Fifth, quantified statements and the counterexample craft: the refutation law, the prime 2, the empty set’s vacuous truth, and the 100-people census that lands at 66 and 34. Sixth, the exam shape: the GATE CS register and the chapter arc. One fold is kept in view throughout: this lesson trains proof TECHNIQUES in working form; the formal theory belongs to the Mathematical Logic book; and induction — the fourth great proof technique — belongs to Advanced Algebra’s Domino Principle lesson, which this book’s chapter 3 industrializes. Cross-referenced, never duplicated.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the four-way census                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Four-Way Census' },
    {
      kind: 'para',
      text: 'Recall the ground from 1.2, because every move this lesson makes stands on it. Two atoms p and q generate exactly four rows — (T, T), (T, F), (F, T), (F, F) — the doubling law that grows a truth table as 2ⁿ rows. On those four rows the implication p → q reads T, F, T, T: it leaks — reads FALSE — only at (T, F), the row where the premise is honoured and the promise broken. That lone leak is the entire behaviour of the conditional, and 1.2 named the three relatives of the original at the same time: the CONVERSE q → p, which swaps premise and conclusion; the INVERSE ¬p → ¬q, which negates both and keeps the order; and the CONTRAPOSITIVE ¬q → ¬p, which negates both AND swaps — the conclusion’s negation moves into the premise chair. 1.2 set those names on the table as anatomy. The first move of this lesson is the census that turns the anatomy into law: run all four conditionals on all four rows and read the verdicts side by side.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Converse, inverse and contrapositive',
      text: 'Given a conditional of the form p → q, the statement q → p is said to be its CONVERSE, the statement ¬p → ¬q is said to be its INVERSE, and the statement ¬q → ¬p is said to be its CONTRAPOSITIVE. Thus, for “if n is divisible by 4, then n is even”, the converse is “if n is even, then n is divisible by 4”, the inverse is “if n is not divisible by 4, then n is not even”, and the contrapositive is “if n is not even, then n is not divisible by 4”. The contrapositive performs both operations at once — negate and swap — which is precisely why it lands back inside the original’s meaning, as the census below proves.',
    },
    {
      kind: 'derivation',
      title: 'The contrapositive equivalence, row by row',
      statement: 'Claim: on the four-row census, the implication p → q and its contrapositive ¬q → ¬p take the same verdict on EVERY row — they are equivalent — while the original and its converse q → p disagree at exactly the two mixed rows (T, F) and (F, T). Every column below is computed by the lesson’s own truth engine, the TypeScript twin of the pin engine that checked these values before any prose was written.',
      steps: [
        {
          label: 'Lay the census',
          formula: '(p, q) \\in \\{(T, T),\\; (T, F),\\; (F, T),\\; (F, F)\\}',
          explanation: 'Two atoms give four rows — 1.2’s doubling law at n = 2. These four rows are the complete universe of cases: to compare two conditionals is to compare their verdicts on exactly these rows, and on nothing else.',
        },
        {
          label: 'Compute the original column',
          formula: 'p \\to q \\;\\text{reads}\\; T, F, T, T \\quad \\text{down the four rows}',
          explanation: 'The implication leaks only at (T, F): premise true, conclusion false — the promise made and broken. The other three rows read TRUE, the two vacuous rows included, because a failed premise activates no promise. This is the column memorised in 1.2 and re-pinned here.',
        },
        {
          label: 'Negate both atoms and swap their chairs',
          formula: '\\lnot q \\to \\lnot p',
          explanation: 'The contrapositive demotes the conclusion: ¬q sits in the premise chair, and ¬p must now answer for it. Run the four rows by hand once, slowly. Row (T, F): ¬q = T and ¬p = F, so the row reads T → F — FALSE. Row (F, T): ¬q = F, so the premise fails and the row reads TRUE. Rows (T, T) and (F, F): both atoms flip together, the row reads F → F or T → T — TRUE both times.',
        },
        {
          label: 'Compare, column against column',
          formula: 'p \\to q \\;\\equiv\\; \\lnot q \\to \\lnot p \\quad \\text{on all four rows}',
          explanation: 'Original column T, F, T, T; contrapositive column T, F, T, T. Not one row of disagreement: the same single leak at (T, F), the same three TRUEs around it. The two forms are one statement wearing two grammars — this is the contrapositive equivalence, the load-bearing result of the whole lesson.',
        },
        {
          label: 'Run the converse and the inverse the same way',
          formula: 'q \\to p \\;\\text{reads}\\; T, T, F, T; \\qquad \\lnot p \\to \\lnot q \\;\\text{reads}\\; T, T, F, T',
          explanation: 'The converse swaps without negating; the inverse negates without swapping. Their columns come out identical to each other — a second equivalence class — but the leak has MOVED: it now sits at (F, T), where the converse’s premise q is true and its conclusion p is false.',
        },
        {
          label: 'Locate the disagreement',
          formula: 'p \\to q \\;\\text{vs}\\; q \\to p: \\quad \\text{differ exactly at } (T, F) \\text{ and } (F, T)',
          explanation: 'Compare the first column with the third: agreement on the two matching rows (T, T) and (F, F), disagreement on exactly the two mixed rows. The pin engine’s index check is blunt about it — the disagreement rows are rows 2 and 3 of the census, zero-indexed 1 and 2, and there are no others.',
        },
      ],
      result: 'The census splits the conditional’s family into two equivalence classes: class A = {p → q, ¬q → ¬p}, agreeing with the original on all four rows, and class B = {q → p, ¬p → ¬q}, agreeing with each other on all four rows and with the original only on the two matching rows. The original and the converse disagree at exactly (T, F) and (F, T) — so a proof of the converse is a proof of nothing about the original.',
    },
    {
      kind: 'equation',
      latex: 'p \\to q \\;\\equiv\\; \\lnot q \\to \\lnot p \\tag{1.1}',
      note: 'The contrapositive equivalence — Equation (1.1), verified row by row in the derivation. Read it as a licence to substitute: any statement of the form “if p then q” may be proved by proving “if not q then not p”, and the licence is free. The dual fact — the converse q → p is equivalent to the inverse ¬p → ¬q, and to neither member of class A — is the census’s warning label.',
    },
    {
      kind: 'table',
      caption: 'The four-way census, monolith form — every cell computed by the truth engine before the prose was written. Read the columns in pairs: the original and its contrapositive are one column in two grammars (both read T, F, T, T, leaking only at (T, F)); the converse and the inverse are a second column (both read T, T, F, T, leaking only at (F, T)). The original and the converse disagree exactly at the two mixed rows, (T, F) and (F, T) — the only two rows where a swap can change a verdict, because only there do the atoms disagree with each other.',
      head: ['row', 'p', 'q', 'original p → q', 'contrapositive ¬q → ¬p', 'converse q → p', 'inverse ¬p → ¬q'],
      rows: [
        ['1', 'T', 'T', 'T', 'T', 'T', 'T'],
        ['2', 'T', 'F', 'F', 'F', 'T', 'T'],
        ['3', 'F', 'T', 'T', 'T', 'F', 'F'],
        ['4', 'F', 'F', 'T', 'T', 'T', 'T'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The four-way compass, drawn from the same engine. Left panel, class A: the original p → q beside its contrapositive ¬q → ¬p, boxed as one equivalence — their chips agree on every row. Right panel, class B: the converse q → p beside the inverse ¬p → ¬q, boxed as the other equivalence. Down the spine, the four census rows carry the row-by-row comparison between the classes: green ≡ marks on rows 1 and 4, where the classes happen to agree, and red ≠ marks ringed in red on rows 2 and 3 — the disagreement rows (T, F) and (F, T), the only two rows where swapping the atoms changes a verdict. The verdict chips underneath each panel stamp the law: each class agrees on ALL four rows; the classes do not agree with each other.',
      svg: dm104F1(
        'The four-way compass: two equivalence classes of conditionals compared row by row on the four-row census, with the disagreement rows marked',
        'Two boxed panels flanking a central spine of census row chips. The left panel holds the original p → q and the contrapositive ¬q → ¬p columns as T and F chips agreeing on every row; the right panel holds the converse q → p and the inverse ¬p → ¬q columns, also agreeing with each other. Between the panels, rows one and four carry green equivalence marks and rows two and three carry red not-equal marks, the two disagreement rows ringed in red. Verdict chips under each panel state agreement on all four rows; footnotes state that every value is engine-computed and that proving one class proves nothing about the other.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The contrapositive equivalence',
      text: 'p → q ≡ ¬q → ¬p: engine-verified on all four rows of the census, both columns reading T, F, T, T. Dually q → p ≡ ¬p → ¬q, both columns reading T, T, F, T. And the classes are distinct: the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T). Thus a proof of any member of a class is automatically a proof of every member of that class — and no proof of any member of one class is a proof of anything about the other class. This single theorem is the engine room of the whole lesson: every contrapositive proof in section (iii) is Equation (1.1) cashed, and the √2 descent in section (iv) leans on it twice.',
    },
    {
      kind: 'para',
      text: 'Why do the mixed rows — and only the mixed rows — carry the disagreement? Because a swap can only change a verdict where the two atoms disagree with each other. On (T, T) and (F, F) the atoms sit on the same side of the truth line; swap their chairs and the conditional still reads TRUE either way. But on (T, F) the original leaks — and the swap moves the leak: the converse reads TRUE there and leaks instead at (F, T). The disagreement rows are the census’s fault line, and every converse-trap question in every examination paper is built on it. The compass’s red rings mark exactly those two rows; hold them in view for the rest of the lesson.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'row 1, (T, T): every conditional in the family reads TRUE — total agreement, nothing to learn',
        'row 2, (T, F): the original and the contrapositive leak (F); the converse and the inverse survive (T) — disagreement row number one',
        'row 3, (F, T): the converse and the inverse leak (F); the original and the contrapositive survive (T) — disagreement row number two',
        'row 4, (F, F): every conditional reads TRUE again — vacuous premises on both sides of the family',
        'the census in one line: class A = T, F, T, T; class B = T, T, F, T; the classes differ exactly at rows 2 and 3',
      ],
    },
    {
      kind: 'para',
      text: 'Now the trap, priced on integers where it hurts. The conditional “if n is divisible by 4, then n is even” is TRUE: write n = 4k and then n = 2(2k), an even number — a direct march of one step. Its converse, “if n is even, then n is divisible by 4”, is FALSE, and the census says exactly where to look for the corpse: a disagreement row. To refute the converse, exhibit an n that REALISES the (T, F) row — premise true, conclusion false — and n = 6 does it: 6 is even (premise honoured) and 6 is not divisible by 4 (promise broken). One witness, and the swap is refused. The inverse fails the same way at the same witness: “if n is not divisible by 4, then n is not even” — 6 is not divisible by 4 (true) and 6 is not even (false), so the inverse is FALSE too, exactly as the census promised, since the inverse is equivalent to the converse and must die wherever it dies. Meanwhile the contrapositive, “if n is not even, then n is not divisible by 4”, is TRUE — every odd number escapes divisibility by 4 — standing beside the original in class A, untouched by the carnage next door.',
    },
    {
      kind: 'example',
      title: 'Illustration — the whole family priced at one witness',
      steps: [
        'Fix the original: p = “n is divisible by 4”, q = “n is even”. The conditional p → q is TRUE — the direct march n = 4k gives n = 2(2k), even.',
        'Test the converse q → p at the census’s disagreement rows: needs a case with q true and p false — take n = 6: even, and not divisible by 4. The row (T, F) is realised, so the converse is FALSE.',
        'Test the inverse ¬p → ¬q at the same witness: 6 is not divisible by 4 (¬p true) and 6 is even (¬q false) — the row (T, F) again, so the inverse is FALSE, exactly as the class-B equivalence demands.',
        'Test the contrapositive ¬q → ¬p: an odd n is never divisible by 4, because a number divisible by 4 is even — TRUE, and Equation (1.1) says it could not have been otherwise.',
        'Verdict at one glance: the family splits 2–2 — the original and its contrapositive TRUE, the converse and the inverse FALSE — and one integer, 6, executed the entire false half.',
      ],
      answer: 'Original TRUE, contrapositive TRUE (class A); converse FALSE, inverse FALSE (class B) — the witness n = 6 realises the (T, F) row for both false members.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The converse trap — affirming the consequent',
      text: 'The classic slip, now fully priced: cashing p → q and then claiming q → p. The census forbids the exchange — the original and the converse disagree at exactly (T, F) and (F, T), and the integer witness n = 6 above buries the swap on the spot. In the exam register this slip is called AFFIRMING THE CONSEQUENT: from “if it rains the match is cancelled” and “the match was cancelled”, the reasoner concludes “it rained” — but the match could have been cancelled for a thousand other reasons, so q and p → q together do not deliver p. Every multiple-choice logic item in the GATE CS paper hides one of these swaps among its options; the defence is mechanical — name the family member before reading its verdict, never after.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the three costumes of proof                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Three Costumes of Proof' },
    {
      kind: 'para',
      text: 'What is a proof of a conditional, exactly? The census answers. A statement of the form p → q fails in only one way: the row (T, F) — premise true, conclusion false. So a proof of “for every case, if p then q” is an argument that rules the (T, F) row out for every case at once, leaving the other three rows — where the conditional already reads TRUE — untouched. There are exactly three classic ways to organize that ruling-out, and the working mathematician calls them COSTUMES, because the statement underneath never changes: only the clothes. Costume one marches forward from the premise. Costume two marches backward from the negated conclusion, cashing the contrapositive equivalence just proved. Costume three assumes the goal is false and burns the whole tableau down. Each deserves a statute-grade definition, because each carries its own examination traps in its fine print.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Direct proof',
      text: 'A proof of the conditional p → q is said to be DIRECT when it assumes the premise p and, by a chain of already-established facts, derives the conclusion q. Thus a direct proof of “if n is even, then n² is even” assumes n = 2k, squares to get n² = (2k)² = 4k², and hands over n² = 2(2k²) — the shape of an even number, reached from the premise in two moves. The direct costume is the default and the first to try: it rules out the (T, F) row by marching from p to q, showing that every case honouring the premise must honour the conclusion.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proof by contrapositive',
      text: 'A proof of the conditional p → q is said to be BY CONTRAPOSITIVE when it proves ¬q → ¬p instead — assumes the conclusion FALSE and derives the premise FALSE — and cashes Equation (1.1) for the exchange. Thus proving “if n is odd, then n² is odd” automatically proves “if n² is even, then n is even”: the contrapositive of the second statement IS the first, and the equivalence licence makes the swap lawful. The costume rules out the (T, F) row from the other end: it shows that every case breaking the conclusion must also break the premise, so no case can hold p true and q false at once.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Proof by contradiction',
      text: 'A proof of a statement S is said to be BY CONTRADICTION when it assumes ¬S — the negation of the goal — and derives an impossibility: any pair P and ¬P, a statement both true and false at once. Thus the method has two laws. First, for a conditional goal p → q the negation is exact: ¬(p → q) ≡ p ∧ ¬q — the premise kept, the conclusion broken, the (T, F) row assumed to exist as a case. Second, from an impossible assumption everything follows (the principle the classical tradition called explosion), so when the assumption of ¬S detonates, S must hold: nothing false can entail a truth. Contradiction is the strongest costume — it proves negations directly, which neither other costume can — and its price is honesty about what was assumed: the assumption, never the mathematics, is what dies.',
    },
    {
      kind: 'equation',
      latex: '\\lnot (p \\to q) \\;\\equiv\\; p \\land \\lnot q \\tag{1.2}',
      note: 'The lone-leak law: a conditional fails in exactly one way, so its negation names that way. To deny “if p then q” is not to deny p and not to deny q — it is to hold the premise AND refuse the conclusion, the (T, F) row realised as a single case. The engine ran it: on all four rows, the column ¬(p → q) matches the column p ∧ ¬q exactly (F, T, F, F down the census). Section (v) lifts this law through the quantifiers to become the refutation law, the counterexample craft’s legal basis.',
    },
    {
      kind: 'figure',
      caption: 'The three costumes as routes, drawn from the census’s own geometry. Each lane starts at an ASSUME box on the left and ends at a CONCLUDE box on the right, with the badge of its costume between them. Lane 1, the direct route: assume p and march forward — derive, derive, derive — to q. Lane 2, the contrapositive route: assume ¬q, the negated conclusion, and let Equation (1.1) do the turn — the march ends at ¬p, and the equivalence converts it back to a proof of the original. Lane 3, the contradiction route: assume ¬(the goal), chase consequences until something impossible turns up — the red node P ∧ ¬P — and conclude the goal, because its negation cannot coexist with the truth. All three lanes rule out the same (T, F) row; they differ only in where the march begins.',
      svg: dm104F2(
        'The three costumes of proof as three routes: direct marching from p to q, contrapositive marching from not q to not p, contradiction passing through the impossibility node',
        'Three horizontal lanes. Each lane has an assume box on the left — assume p, assume not q, assume not the goal — and a conclude box on the right — conclude q, conclude not p, conclude the goal — joined by arrows. The first lane is labelled direct and its route says march forward by deriving; the second is labelled contrapositive and says the equivalence does the turn; the third is labelled contradiction, and its route passes through a red node reading P and not P, impossible. Footnotes state that all three routes rule out the same leak row and that the choice between them is made for the richness of the assumption.',
      ),
    },
    {
      kind: 'table',
      caption: 'The costume census — what each costume assumes, what it concludes, when it is the natural choice, and the classic of this lesson that wears it. The fourth row is the lesson’s other headline technique worn where it belongs: not in this lesson’s wardrobe at all. Hold this table open while reading sections (iii) and (iv); each proof there announces its costume before it marches.',
      head: ['costume', 'you assume', 'you conclude', 'the natural prey', 'the classic of this lesson'],
      rows: [
        ['direct', 'p (the premise)', 'q (the conclusion), by derivation', 'positive constructions — when the premise hands you a form to compute with', 'if n is even, then n² is even: n = 2k → n² = 2(2k²)'],
        ['contrapositive', '¬q (the negated conclusion)', '¬p (the negated premise), then swap back by Equation (1.1)', 'implications whose premise is awkward but whose negated conclusion is rich in form', 'if n² is even, then n is even: prove n odd → n² odd instead'],
        ['contradiction', '¬S (the goal false)', 'an impossibility P ∧ ¬P, then S by explosion', 'negations and non-existence claims — “no such thing exists”', '√2 is irrational: assume p/q exists, derive the both-even absurdity'],
        ['induction (not this lesson)', 'P(1) and the step P(k) ⇒ P(k+1)', 'P(n) for every n at once', 'families of statements indexed by n', 'the Domino Principle of Advanced Algebra; chapter 3 industrializes it'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Choosing the costume — read the goal’s shape',
      text: 'The costume is chosen from the STATEMENT, never from habit. Three readings. (1) A POSITIVE CONSTRUCTION — “every even number has an even square” — hands the premise a form (n = 2k) and the march is forward: direct. (2) An IMPLICATION WHOSE PREMISE IS AWKWARD — “n² even” says nothing about n’s form, there is no honest square-root-of-divisibility move — but whose NEGATED CONCLUSION is rich (n odd hands you 2k + 1): contrapositive. The rule of thumb the working mathematician uses: form is fuel; march from whichever end has the form. (3) A NEGATION or NON-EXISTENCE claim — “no fraction squares to 2” — cannot be marched toward directly, because there is nothing to construct: assume the positive exists and hunt the absurdity: contradiction. When the goal is an equivalence or a disjunction, break it into implications first, then read each piece.',
    },
    {
      kind: 'figure',
      caption: 'The proof-decision tree — the choosing craft compressed to one drawing, the lesson’s last figure of the technique sections. Root: READ THE GOAL’S SHAPE. Left branch, the goal is a positive construction: the direct costume, with its micro-classic “n even → n² even” beneath. Middle branch, the goal is an implication with an awkward premise: the contrapositive costume, with its micro-classic “n² even → n even”. Right branch, the goal is a negation or a non-existence claim: the contradiction costume, with its classic “√2 is not a fraction”. The footnote carries the honesty that keeps the tree from becoming dogma: every provable statement is provable in each costume — the tree chooses the CONVENIENT march, not the possible one.',
      svg: dm104F8(
        'The proof-decision tree: read the shape of the goal to choose between the direct, contrapositive and contradiction costumes',
        'A tree with one root chip at the top reading read the goal’s shape, and three arrows down to leaf chips labelled direct, contrapositive and contradiction. Each arrow carries its branch condition — the goal is a positive construction, the goal is an implication with an awkward premise, the goal is a negation or non-existence. Each leaf names a micro-classic of the lesson beneath it. A bottom note states that the costume is chosen for the convenience of the march and that any provable statement is provable in every costume.',
      ),
    },
    {
      kind: 'para',
      text: 'One honesty before the classics. The three costumes are not three strengths of proof — they are three routes through the same census, and every statement provable in one costume is provable in the others. A direct proof can always be re-cut as a contrapositive (turn the conditional around and march from the other end) and a contradiction proof of p → q is only a direct proof of the impossibility of p ∧ ¬q, dressed in the assumption. So why choose at all? Because proofs are written for READERS, and the reader of “if n² is even then n is even” cannot march from n² — the form is missing — while the reader of “if n is odd then n² is odd” holds 2k + 1 from the first line. The costume does not change the truth; it changes the WORK. Choose the costume whose assumption is richest, and say which costume you are wearing before you march — the announcement is not ceremony, it is the reader’s map.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The fold — techniques here, theory elsewhere, induction named',
      text: 'This lesson trains the three proof TECHNIQUES in working form: enough formalism to license every swap (Equation (1.1)), enough craft to choose a costume, and the two classics every examination register expects. The FORMAL theory — proof calculi, formal derivations, soundness and completeness, the semantics that makes “explosion” a theorem rather than a name — is the Mathematical Logic book’s ground, referenced by name here and never duplicated. And the fourth great technique, INDUCTION — proving an infinite family P(1), P(2), P(3), … at once by the base case and the step — is owned by Advanced Algebra’s lesson Mathematical Induction: the Domino Principle (aa-mathematical-induction-the-domino-principle); this book’s chapter 3 industrializes it for sums, structures and algorithms. Cross-referenced, never duplicated: this lesson proves statements about arbitrary integers n one at a time; the domino proves the whole family with one push.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the classic contrapositive: parity                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Classic Contrapositive: Parity' },
    {
      kind: 'para',
      text: 'Here is the theorem, as clean as mathematics gets: FOR EVERY INTEGER n, IF n² IS EVEN, THEN n IS EVEN. Try the direct costume first, because trying it is instructive. The premise hands you n² = 2t for some integer t — a statement about the SQUARE. The conclusion wants the form of n itself: n = 2s. And there is the wall: no move in the arithmetic you own extracts n’s form from n²’s form. A statement about a square does not hand over the base’s shape — the premise is awkward, exactly the second branch of the decision tree. So read the goal’s shape and turn the coat: the negated conclusion — n is ODD — is the richest form in the whole business, because the definition of odd hands you a certificate: n = 2k + 1. Contrapositive costume it is: prove IF n IS ODD, THEN n² IS ODD, and Equation (1.1) converts the win.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Parity — even and odd integers',
      text: 'An integer n is said to be EVEN if there exists an integer k with n = 2k, and ODD if there exists an integer k with n = 2k + 1 — the forms written with ∃ in 1.2’s equation (1.5) and recalled here in working dress. Thus 144 is even (144 = 2·72) and 81 is odd (81 = 2·40 + 1). Every integer is exactly one of the two, never both: this is the division algorithm’s rest-zero-or-not verdict on dividing by 2 — the ground the Arithmetic and Number Systems book owns — and the two classes partition ℤ into the even lane and the odd lane of Figure F3. Parity is the smallest interesting property an integer can carry, and this lesson’s two classics both stand on it.',
    },
    {
      kind: 'derivation',
      title: 'The odd-square lemma — the contrapositive engine, worked',
      statement: 'Lemma: if n is odd, then n² is odd. In symbols: n = 2k + 1 forces n² = 2(2k² + 2k) + 1. The engine’s pinned verification values are k = 1, 4 and 10 — with k = 4 delivering the lesson’s standing witness 9² = 81 = 2·40 + 1.',
      steps: [
        {
          label: 'Take the odd form',
          formula: 'n = 2k + 1',
          explanation: 'The definition of odd is not a label, it is a CERTIFICATE OF FORM: an integer witnessed as odd comes holding the expression 2k + 1 for some integer k. This is the fuel the direct route lacked — the awkward premise n² even never handed over anything like it.',
        },
        {
          label: 'Square the form',
          formula: 'n^{2} = (2k+1)^{2} = 4k^{2} + 4k + 1',
          explanation: 'Expand by the distributive law: (2k)² + 2·(2k)·1 + 1² = 4k² + 4k + 1. Every exponent stays small and every coefficient is honest; this expansion is the load-bearing rung of the whole parity machine, drawn in amber in Figure F3.',
        },
        {
          label: 'Regroup the middle terms',
          formula: '4k^{2} + 4k \\;=\\; 2(2k^{2} + 2k)',
          explanation: 'Both middle terms carry a factor 2: 4k² = 2·(2k²) and 4k = 2·(2k). Factor the pair — the regroup that turns a sum into the shape 2·(integer). This is the move the reader must actually see, and the figure annotates it: the 2 comes out front.',
        },
        {
          label: 'Recognise the odd shape',
          formula: 'n^{2} = 2(2k^{2} + 2k) + 1',
          explanation: 'The square now wears the certificate of oddness itself: two of an integer — namely 2k² + 2k — plus one. So n² is ODD, and the lemma is proved for every odd integer at once: k was never pinned to a value at any point in the march.',
        },
        {
          label: 'Run the pinned witnesses',
          formula: 'k=1:\\; 3^{2} = 9 = 2(4)+1; \\qquad k=4:\\; 9^{2} = 81 = 2(40)+1; \\qquad k=10:\\; 21^{2} = 441 = 2(220)+1',
          explanation: 'The pin engine verified each line as an integer identity before any prose existed: 3² = 9 = 2·4 + 1, 9² = 81 = 2·40 + 1 — the standing witness of the lesson — and 21² = 441 = 2·220 + 1. The witnesses are audits of the lemma, never its proof; the march above is the proof.',
        },
      ],
      result: 'Every odd integer has an odd square: n = 2k + 1 forces n² = 2(2k² + 2k) + 1, odd. Contrapose by Equation (1.1): if n² is even, then n is even — the parity theorem, proved in the contrapositive costume, with the witness 81 = 2·40 + 1 standing at k = 4.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The parity theorem — both directions, both costumes',
      text: 'For every integer n, n² is even IF AND ONLY IF n is even. THE AWKWARD DIRECTION (n² even → n even): proved above in the contrapositive costume — n odd forces n² = 2(2k² + 2k) + 1, odd, and Equation (1.1) turns the coat. THE EASY DIRECTION (n even → n² even): direct costume, two moves — n = 2k gives n² = (2k)² = 4k² = 2(2k²), even; this is the EVEN-SQUARE LEMMA, with its pinned witness at k = 6: 12² = 144 = 2·72. The census pair joins the register: 6² = 36 even (6 even) and 7² = 49 odd (7 odd) — the square inherits the parity of its base, in both directions, for every integer at once. Section (iv) will borrow the awkward direction twice.',
    },
    {
      kind: 'para',
      text: 'Pause on the twin, because the exam register loves it. The even-square lemma — if n is even, then n² is even — is the DIRECT costume’s two-move march: n = 2k, so n² = (2k)² = 4k² = 2(2k²), and the even shape is on the table. Its pinned witness runs at k = 6: the number is 12, its square is 144, and 144 = 2·72 — even, exactly as the lemma demands, with the 72 computed by the same code that drew Figure F3. The two lemmas together give the full parity theorem: odd squares come only from odd numbers, even squares only from even ones. The square CANNOT change sides. When the √2 proof needs “p² is even, therefore p is even” in a moment, it is this theorem being worn inside another proof — a contrapositive costume dressed inside a contradiction one, the composition the flowchart’s footnotes promised.',
    },
    {
      kind: 'figure',
      caption: 'The parity machine, drawn from the arithmetic. One input — n, an integer — meets the parity test and splits into two lanes. The even lane: n = 2k squares to (2k)² = 4k² and regroups to n² = 2(2k²) — even, always, with the pinned witness k = 6 delivering 12² = 144 = 2·72. The odd lane: n = 2k + 1 squares to the amber expansion box (2k+1)² = 4k² + 4k + 1, and the regroup — the 2 comes out front — hands over n² = 2(2k² + 2k) + 1, odd always. Beneath the odd lane, the three pinned witnesses k = 1, 4, 10 computed by the same code: 3² = 9 = 2·4 + 1, 9² = 81 = 2·40 + 1, 21² = 441 = 2·220 + 1. The census pair chip closes the register: 6² = 36 even (6 even), 7² = 49 odd (7 odd).',
      svg: dm104F3(
        'The parity machine: an integer splits into an even lane and an odd lane, and each lane squares to a square of the same parity, with the witnesses 144 = 2·72 and 81 = 2·40 + 1 computed and shown',
        'A flow figure with an input chip on the left labelled n, an integer, and two arrows splitting up and down into two lanes of chips joined by arrows. The even lane, in green, reads n = 2k, then n² = (2k)² = 4k², then n² = 2(2k²) — even, with a witness chip reading k = 6: 12² = 144 = 2·72. The odd lane, in orange, reads n = 2k + 1, then an amber expansion box (2k+1)² = 4k² + 4k + 1, then n² = 2(2k²+2k) + 1 — odd, with three witness chips for k = 1, 4 and 10 reading 9 = 2·4 + 1, 81 = 2·40 + 1 and 441 = 2·220 + 1. A census chip reads 6² = 36 even, 6 even, and 7² = 49 odd, 7 odd. Footnotes state that the odd lane is the contrapositive costume at work and that the census is an audit, not a proof.',
      ),
    },
    {
      kind: 'table',
      caption: 'The parity register — the lemma’s pinned witnesses side by side with the twin’s, every value computed by the figure’s own code. Read the odd rows first: the base 2k + 1, its square, and the engine’s regrouped check 2(2k² + 2k) + 1 agree exactly — 9 = 2·4 + 1, 81 = 2·40 + 1, 441 = 2·220 + 1. Then the even twin at k = 6: 12² = 144 = 2·72. The register’s lesson: the odd squares are all of the form 2·(integer) + 1 and the even square is 2·(integer), which is what “the square inherits the parity of its base” means in arithmetic.',
      head: ['register', 'k', 'the number', 'its square', 'the engine’s check', 'verdict'],
      rows: [
        ['the odd-square lemma', '1', '2k + 1 = 3', '3² = 9', '2·4 + 1 = 9', 'odd'],
        ['the odd-square lemma', '4', '2k + 1 = 9', '9² = 81', '2·40 + 1 = 81', 'odd — the standing witness'],
        ['the odd-square lemma', '10', '2k + 1 = 21', '21² = 441', '2·220 + 1 = 441', 'odd'],
        ['the even-square lemma', '6', '2k = 12', '12² = 144', '2·72 = 144', 'even'],
        ['the census pair', '—', '6 and 7', '36 and 49', '36 even (6 even), 49 odd (7 odd)', 'parity inherited'],
      ],
    },
    {
      kind: 'para',
      text: 'And the census, run honestly, is worth one paragraph of respect. Check the first ten integers and their squares — 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 — and the pattern holds everywhere you look: even bases give even squares, odd bases give odd squares, no exceptions in the sample. But 1.1’s law was named for exactly this moment: VERIFICATION IS NEVER PROOF. Ten green checks, or ten million, cannot rule out an eleventh case gone wrong — the search never finishes, and the unfound counterexample stays unfound. The lemma is what finishes the job: it proves the lane for EVERY integer at once, because its k was arbitrary. The census audits; the lemma guarantees. The working mathematician runs both — the census to catch slips early, the proof to close the case — and the examination register pays for knowing which one is which.',
    },
    {
      kind: 'para',
      text: 'Why was the contrapositive the RIGHT costume here? Read the goal’s shape one more time, slowly. The premise “n² is even” is a statement about a square — no form, no handle, nothing to hang algebra on. The negated conclusion “n is odd” is a certificate: 2k + 1, with the k free to compute with. The contrapositive equivalence moved the march from the handleless end to the handled end, and the proof became four honest lines. That is the whole craft of the costume: Equation (1.1) is free, so the question “where is the form?” decides where the proof starts. Hold the parity theorem close — it is about to be borrowed, twice, by the most famous proof in this book.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the classic contradiction: the root of 2                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Classic Contradiction: √2' },
    {
      kind: 'para',
      text: 'The question is twenty-three centuries old: is there a fraction whose square is exactly 2? Locate the target first, with honest witnesses. Square 1.4 and the answer is 1.4² = 1.96 — an EXACT decimal, no rounding anywhere. Square 1.5 and the answer is 1.5² = 2.25 — exact again. So 1.96 < 2 < 2.25, and the number whose square is 2 — call it √2 — is pinned strictly between 1.4 and 1.5. The pin engine narrows the cage: √2 = 1.4142136 to seven decimal places and 1.4142135624 to ten. But ten thousand decimal places would still not answer the real question, because the real question is not WHERE the root lives on the line — the cage answers that — it is WHETHER any fraction lands exactly on it. A trillion green digits do not close a non-existence claim, and non-existence is precisely what we are being asked to prove: that NO integers p and q, q ≠ 0, satisfy (p/q)² = 2. The decision tree’s third branch: the goal is a negation. The costume is contradiction.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rational number; lowest terms',
      text: 'A number x is said to be RATIONAL if there exist integers p and q, with q ≠ 0, such that x = p/q; a number that is not rational is said to be IRRATIONAL. A fraction p/q is said to be in LOWEST TERMS when no integer greater than 1 divides both p and q — when p and q share no common factor. Thus 6/8 is rational but not lowest; cancelling the common factor 2 gives 3/4, its lowest-terms form; every fraction has exactly one such form, arrived at by cancelling common factors — ground owned by the Arithmetic and Number Systems book, borrowed here in one line. The fine print that matters: whenever this lesson writes p/q, it means the lowest-terms form — and that promise is exactly what the proof below will break.',
    },
    {
      kind: 'figure',
      caption: 'The bracketing line, drawn to scale from the witnesses. Main line, 1.3 to 1.6: teal dots at 1.4 and 1.5 with their exact squares written above — 1.4² = 1.96 and 1.5² = 2.25 — and the orange root pinned between them at √2, the number whose square is 2, with the engine’s values 1.4142136 (7 dp) and 1.4142135624 (10 dp) written beneath. Above, the zoom band magnifies 1.40 to 1.50 at 4800 pixels per unit — the root’s dot and its digits sit inside, and the dashed magnifier link joins the band’s root to the line’s root, every position computed from the scales. The chip at the bottom carries the bracketing with exact decimal witnesses: 1.4² = 1.96 &lt; 2 &lt; 2.25 = 1.5² — both squares exact, the cage strict, and the fraction question still open.',
      svg: dm104F5(
        'The bracketing line: the square root of two pinned between 1.4 and 1.5 by the exact decimal witnesses 1.96 and 2.25, with the value shown to ten places in a zoom band',
        'A number line from 1.3 to 1.6 with teal dots at 1.4 and 1.5 labelled with their exact squares 1.96 and 2.25, and a larger orange dot between them at the square root of two, labelled 1.4142136 to seven places and 1.4142135624 to ten. Above the line, a zoom band magnifies the interval from 1.40 to 1.50 with tick marks every hundredth, the root marked inside by an orange dot. A chip at the bottom reads the bracketing 1.4 squared = 1.96, less than 2, less than 2.25 = 1.5 squared. Footnotes state that both squares are exact decimals and that the decimals never finish the fraction question.',
      ),
    },
    {
      kind: 'para',
      text: 'Why contradiction, in one paragraph, because the choice is the lesson. The goal — “no fraction squares to 2” — is a NEGATION. Try the other costumes on it and watch them stall: a direct proof would need to construct something, and there is nothing to construct toward a “no”; the contrapositive costume serves implications, and a non-existence claim is not an implication. What remains is the strongest costume: ASSUME THE POSITIVE — suppose some fraction p/q DOES square to 2 — and hunt the absurdity. Recall the quantifier law from 1.2 that licenses the reversal: ¬∃x P(x) ≡ ∀x ¬P(x) — to prove no fraction works, rule out every fraction; and the cleanest way to rule out every fraction is to show that even ONE admitted fraction drags an impossibility behind it. The hunt needs exactly one borrowed weapon, already proved: the parity theorem of section (iii). Watch it get worn twice.',
    },
    {
      kind: 'derivation',
      title: '√2 is irrational — the Euclid descent, rung by rung',
      statement: 'Theorem: there are NO integers p, q with q ≠ 0 and (p/q)² = 2 — √2 is irrational. Costume: contradiction. The nine rungs below are drawn as the ladder of Figure F4; the descent step — the hinge — is pinned by the engine as p = 2m → 4m² = 2q² → q² = 2m².',
      steps: [
        {
          label: 'Assume the goal false',
          formula: '\\sqrt{2} = \\frac{p}{q}, \\qquad \\gcd(p, q) = 1',
          explanation: 'Suppose the root IS a fraction after all. Take it in lowest terms — the fully reduced form, in which p and q share no factor: this is the promise, and the proof will break it. Every rational number has such a form (cancel common factors), so nothing is lost by demanding it.',
        },
        {
          label: 'Square both sides',
          formula: '2 = \\frac{p^{2}}{q^{2}}, \\;\\text{ hence }\\; p^{2} = 2q^{2}',
          explanation: 'Multiply through by q² — a reversible move, since q ≠ 0. The equation p² = 2q² is now the working object: one honest relation between two squares.',
        },
        {
          label: 'Read the parity of the square',
          formula: 'p^{2} = 2q^{2} \\;\\Longrightarrow\\; p^{2} \\text{ is even}',
          explanation: 'The right-hand side is two of an integer (namely q²), so p² is even. No arithmetic performed — just the definition of even, read off the equation’s shape.',
        },
        {
          label: 'Wear the parity theorem',
          formula: 'p^{2} \\text{ even} \\;\\Longrightarrow\\; p \\text{ even}',
          explanation: 'Here is the borrowed weapon: section (iii)’s awkward direction — a square that is even has an even base — itself proved in the contrapositive costume. The rung is honest bookkeeping: the contrapositive costume worn INSIDE the contradiction costume. Rung 4 of the ladder.',
        },
        {
          label: 'Write the form of even',
          formula: 'p = 2m \\quad (m \\text{ an integer})',
          explanation: 'The definition of even hands over the certificate: p is two of the integer m. This is the last free move before the hinge.',
        },
        {
          label: 'Substitute',
          formula: '(2m)^{2} = 2q^{2}, \\;\\text{ that is, }\\; 4m^{2} = 2q^{2}',
          explanation: 'Put p = 2m back into p² = 2q². The left side squares the 2 along with the m: 4m². The relation now carries the evenness of p on the left and the old equation on the right.',
        },
        {
          label: 'THE DESCENT STEP — halve',
          formula: 'q^{2} = 2m^{2}',
          explanation: 'Divide both sides by 2: a reversible move (multiply back to check), so nothing is lost. The evenness has DESCENDED from the numerator to the denominator: q² is now two of an integer — q² is even. This is the hinge of the whole proof, the rung the engine pins as p = 2m → 4m² = 2q² → q² = 2m².',
        },
        {
          label: 'Wear the parity theorem again',
          formula: 'q^{2} \\text{ even} \\;\\Longrightarrow\\; q \\text{ even}',
          explanation: 'The same borrowed lemma, second wearing: q² even forces q even. Rung 8. The reader who doubts the rung should re-run section (iii) with the letters renamed — the lemma never cared which letter wore it.',
        },
        {
          label: 'Meet the impossibility',
          formula: '2 \\mid p \\;\\text{ and }\\; 2 \\mid q, \\quad \\text{yet } \\gcd(p, q) = 1',
          explanation: 'Both p and q are even: the integer 2 divides both. But the lowest-terms promise said NO integer greater than 1 divides both. The promise and its violation now stand in the same proof: P and ¬P — the impossible pair. The assumption that detonated is the assumption that dies.',
        },
      ],
      result: 'The assumption that √2 is a fraction leads to an impossibility; therefore no fraction squares to 2: √2 is IRRATIONAL. The value stands pinned — √2 = 1.4142136 to seven decimal places, 1.4142135624 to ten, bracketed by the exact witnesses 1.96 < 2 < 2.25 — but it is the nine rungs, not the digits, that close the case.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: '√2 is irrational',
      text: 'There exist no integers p and q, q ≠ 0, with (p/q)² = 2. Proof: contradiction, nine rungs — assume p/q in lowest terms, square to p² = 2q², read p² even, wear the parity theorem (p even), write p = 2m, substitute to 4m² = 2q², HALVE (the descent step: q² = 2m²), wear the parity theorem again (q even), and meet both-even against lowest terms: contradiction. The bracketing witnesses pin the location — 1.4² = 1.96 < 2 < 2.25 = 1.5², with √2 = 1.4142136 at seven places — but the location was never in doubt; the non-existence was the theorem.',
    },
    {
      kind: 'figure',
      caption: 'The √2 ladder, nine rungs descending from the assumption to the stamp. Rung 1, amber: ASSUME √2 = p/q in lowest terms — with the guard chip above: gcd(p, q) = 1, the promise that will break. Rungs 2 and 3: square both sides (p² = 2q²) and read the parity (p² even). Rung 4, green: the borrowed parity lemma of section (iii) — p is even — and the dashed green brace on the left marks its twin, rung 8, worn twice. Rungs 5 and 6: write p = 2m, substitute to 4m² = 2q². Rung 7, orange, the hinge of the proof: THE DESCENT STEP — halve, q² = 2m². Rung 8: the lemma again — q is even. Rung 9, red: BOTH even — lowest terms is DEAD, stamped beside the CONTRADICTION chip. Every rung is reversible arithmetic except the assumption, which is why the assumption is what dies.',
      svg: dm104F4(
        'The square root of two ladder: nine rungs from the lowest-terms assumption through the descent step to the both-even contradiction',
        'A descending ladder of nine numbered rung chips, alternating left and right. Rung one assumes the square root of two equals p over q in lowest terms, with a guard chip above marking gcd p q equals one. The rungs square both sides, read the square even, apply the parity lemma to get p even, write p equals two m, substitute to get four m squared equals two q squared, halve to the descent step q squared equals two m squared, apply the parity lemma again for q even, and end on a red rung stating both even, lowest terms dead, beside a red contradiction stamp. A dashed green brace on the left marks the borrowed parity lemma worn at rungs four and eight. Footnotes state that every rung is reversible except the assumption.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Euclid, and the legend of the drowned Pythagorean',
      text: 'The argument is ancient: it appears in Euclid’s Elements (around 300 BC), in the book that catalogues incommensurable magnitudes, and the result itself is attributed to the Pythagorean school a century or more earlier. A late and probably unreliable tradition tells of Hippasus of Metapontum, the Pythagorean said to have leaked the secret and been drowned at sea for it — a story this book reports as a story, not as history. What is history is the shock the result carried: a length — the diagonal of the unit square — that no ratio of whole numbers can name, discovered by the very school that had bet the universe on whole-number ratios. The discrete viewpoint has lived with this boundary ever since: the integers are complete for counting, and incomplete for measuring. Lesson 1.1 drew that line; this proof is the line’s oldest certificate.',
    },
    {
      kind: 'para',
      text: 'Read the descent honestly, because the name is earned. The proof does not merely find both p and q even — it makes the fraction REDUCE: cancel the 2, and p/2 over q/2 is another fraction squaring to 2, in lower terms; run the whole proof on THAT pair and both are even again; reduce and repeat, forever. An infinite chain of ever-smaller positive denominators is an impossibility — the descent has no floor — and what stops it is the least-number principle: every nonempty set of positive integers has a least element, the ground the Arithmetic and Number Systems book owns and this proof leans on silently. That is why the argument is called a DESCENT: the evenness slides down the fraction forever, and no fraction can be its own infinite reduction. The exam register calls this structure by its rungs — assumption, descent step, contradiction — and the L4–L5 exercises below drill exactly that naming.',
    },
    {
      kind: 'para',
      text: 'Two footnotes close the classic. First, the costume note: the goal was a negation, so contradiction was the natural choice — but notice what the proof actually wore at rungs 4 and 8: the parity theorem, itself proved in the contrapositive costume. Costumes COMPOSE, and the working mathematician changes coats mid-proof without ceremony. Second, the decimal note: irrational means the decimal expansion of √2 neither terminates nor repeats — 1.4142135624… runs on without pattern forever, because a terminating or repeating decimal converts back to a fraction, and no fraction exists. And yet the rationals crowd the root from both sides at every scale — 1.1’s density witness 7/12 showed the fractions packed tight on the line — they simply never land. The cage has no door: pinned at 1.4142136, approached by fractions from every side, and owned by none of them.',
    },

    /* -------------------------------------------------------------- */
    /* 5. quantified statements and the counterexample craft             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Quantified Statements and the Counterexample Craft' },
    {
      kind: 'para',
      text: 'Every theorem this lesson has proved was a quantified statement wearing plain clothes: “for every integer n, if n² is even then n is even” is ∀n ∈ ℤ (n² even → n even); “√2 is irrational” is a negated existential; the wall of Figure F6 is ∀ primes p (p is odd). 1.2 built the quantifier laws — the loops that read ∀ and ∃ over finite domains, and the swap ¬∀x P(x) ≡ ∃x ¬P(x) — and this section fuses those laws with the lone-leak law of Equation (1.2) into the single most profitable weapon in the working mathematician’s kit: the refutation law, the legal basis of the counterexample craft.',
    },
    {
      kind: 'equation',
      latex: '\\lnot \\forall x \\, \\bigl( P(x) \\to Q(x) \\bigr) \\;\\equiv\\; \\exists x \\, \\bigl( P(x) \\land \\lnot Q(x) \\bigr) \\tag{1.3}',
      note: 'The refutation law: a universal claim dies exactly when SOME element holds the premise and breaks the conclusion — the (T, F) row hunted in the wild. To refute “all primes are odd”, exhibit one prime that is not odd. To refute “everyone drinks tea or coffee”, exhibit one person who drinks neither. The law is the composition of 1.2’s quantifier swap with the lone-leak law of Equation (1.2), and the derivation below builds it in two moves.',
    },
    {
      kind: 'derivation',
      title: 'The refutation law, assembled from two earlier laws',
      statement: 'Claim: ¬∀x (P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x)). The proof composes the quantifier swap of 1.2 with the lone-leak law of Equation (1.2) — two laws this book already owns, one new law earned for free.',
      steps: [
        {
          label: 'Negate the quantifier',
          formula: '\\lnot \\forall x \\, F(x) \\;\\equiv\\; \\exists x \\, \\lnot F(x)',
          explanation: 'The universal loop fails exactly when some element fails: 1.2’s swap. Over a finite domain the reading is literal — sweep the loop, and “no case passes” is the same event as “some case fails”. Over infinite domains the law still holds; its careful semantics is the Mathematical Logic book’s ground, on the far side of this book’s fold.',
        },
        {
          label: 'Name the inner statement',
          formula: 'F(x) \\;=\\; \\bigl( P(x) \\to Q(x) \\bigr)',
          explanation: 'The claim’s inner form is an implication, element by element: for each x, the promise “if P(x) holds of x then Q(x) holds of x”. The negation must now enter this implication.',
        },
        {
          label: 'Negate the inner statement',
          formula: '\\lnot \\bigl( P(x) \\to Q(x) \\bigr) \\;\\equiv\\; P(x) \\land \\lnot Q(x)',
          explanation: 'The lone-leak law, Equation (1.2): a conditional fails in exactly one way — premise honoured, conclusion broken. To deny the promise is to keep P(x) and refuse Q(x). The (T, F) row, realised as a single element.',
        },
        {
          label: 'Compose',
          formula: '\\lnot \\forall x \\, (P(x) \\to Q(x)) \\;\\equiv\\; \\exists x \\, \\bigl( P(x) \\land \\lnot Q(x) \\bigr)',
          explanation: 'Substitute the inner law into the outer swap: the failing element must hold the premise AND break the conclusion. Nothing else counts — an element that fails the premise breaks no promise, and an element that satisfies both sides supports the claim rather than refuting it.',
        },
      ],
      result: 'To kill a ∀-claim, one witness suffices: find an x with P(x) true and Q(x) false. To kill an ∃-claim, no single witness exists — the whole universal negation must be proved. The witness economy is asymmetric, and every examination counterexample item prices the asymmetry.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Counterexample',
      text: 'An element a is said to be a COUNTEREXAMPLE to the claim ∀x (P(x) → Q(x)) when P(a) holds and Q(a) fails — the premise true, the conclusion false, at one named element. Thus the prime 2 is a counterexample to “all primes are odd”: 2 is prime (its only positive divisors are 1 and 2) and 2 is even. A single counterexample refutes a universal claim completely; no number of confirming examples can rescue the claim from one — the two disagreement rows of the census are the small print, and the refutation law is the licence.',
    },
    {
      kind: 'figure',
      caption: 'The counterexample dart. Left: the wall, built of bricks — the universal claim “∀ primes p : p is odd”, set on a plaque. The dart, orange, flies in from the upper right: it is labelled 2 — even AND prime — and its tip strikes the plaque dead centre, ringed in red. The verdict stamp appears beside the impact: REFUTED. Right: the surviving census — 3 odd, 5 odd, 7 odd, 11 odd, every surviving prime checking green — with the honest verdict beneath: a thousand green checks cannot repair one red X. The wall was built from infinitely many green checks, and it took one number to knock it down: 2 is prime, 2 is even, the (T, F) row realised, the claim dead.',
      svg: dm104F6(
        'The counterexample dart: the universal claim that all primes are odd, built as a brick wall and pierced by the dart labelled 2, the even prime',
        'A brick wall on the left carries a plaque reading for all primes p, p is odd. An orange dart labelled 2 — even and prime — flies from the upper right and strikes the plaque, leaving a red ring at the impact and a red stamp reading refuted. A panel on the right lists the surviving odd primes 3, 5, 7 and 11 with green checks, and a caption notes that a thousand green checks cannot repair one red X. Footnotes cite the refutation law and the witness economy.',
      ),
    },
    {
      kind: 'para',
      text: 'Price the dart honestly. The claim “all primes are odd” is supported by every odd prime there has ever been — 3, 5, 7, 11, and uncountably many more of them, every check green. The support is worthless, and the refutation law says exactly why: the claim dies at the first element holding the premise and breaking the conclusion, and such an element exists — the number 2. Is 2 prime? Its positive divisors are 1 and 2, and no others — the definition of prime, satisfied. Is 2 odd? No: 2 = 2·1, the even certificate. So 2 holds the premise (prime) and breaks the conclusion (odd), and the wall falls. The witness economy from 1.2 returns with its full force: a ∀ claim dies to ONE counterexample, an ∃ claim lives from ONE witness — never audit the whole domain when one element settles the verdict. Hunt the witness, name it, stop.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Vacuous truth',
      text: 'A universal claim ∀x ∈ D (P(x)) is said to be VACUOUSLY TRUE when the domain D is empty — true not because elements pass the test but because there are no elements to fail it. Thus ∀x ∈ ∅ (x > 100) is TRUE, and so is its apparent opposite ∀x ∈ ∅ (x ≤ 100): both hold vacuously, and there is no contradiction, because no x exists to disagree with either. The refutation law explains the phenomenon precisely: to refute the claim you need an element of D where the test fails, and the empty set has no elements at all — the hunt for a counterexample cannot even begin. 1.2 priced the vacuous ROWS of the truth table (a failed premise activates no promise); this is the vacuous DOMAIN, the second and stranger register of the same idea.',
    },
    {
      kind: 'figure',
      caption: 'The vacuous-truth empty room. Left: the room — a rectangle, door open, nothing inside, labelled THE EMPTY DOMAIN — ∅; the text inside reads “no elements — nothing to scan”, and the two dashed sweep circles of the audit find nothing at all. The scan chip reports honestly: 0 checks, 0 failures. Right, the claim board: CLAIM: ∀x ∈ ∅ : x > 100 — and beneath it the verdict, green: TRUE — VACUOUSLY. The audit column counts the work: rows to audit 0, failures found 0, and the reason in one line — a counterexample needs an x, and the room holds none. The twin oddity is printed honestly at the bottom right: ∀x ∈ ∅ (x > 100) and ∀x ∈ ∅ (x ≤ 100) are BOTH true. No element exists to disagree with either — the empty room keeps every promise ever made to it.',
      svg: dm104F7(
        'The vacuous truth empty room: an empty domain where the claim that every x exceeds 100 is true vacuously, because there is no element to fail it',
        'An empty room on the left labelled the empty domain, with a door and no elements inside, two dashed sweep circles finding nothing, and a chip reporting zero checks and zero failures. On the right, a claim board reads for all x in the empty set, x exceeds 100, with a green verdict chip reading true, vacuously. Lines state that there are no rows to audit and no failures, that a counterexample needs an element and the room holds none, and that the claims x exceeds 100 and x is at most 100 are both true. Footnotes distinguish the vacuous rows of the census from the empty domain.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the census craft, where the counterexample economy meets counting. A survey of 100 people finds: 51 drink tea, 45 drink coffee, and 30 drink both. The inclusion–exclusion census of 1.3 — there on 40 students with 22 + 18 − 9 = 31 in the union and 9 in neither — lands here on the fuller register: at least one of the two drinks is taken by 51 + 45 − 30 = 66 people, and the tea-and-coffee refusers number 100 − 66 = 34. Every part of the census is a quantifier claim in disguise: “everyone drinks at least one” is a ∀ over the 100 — refuted by any one of the 34 refusers, thirty-four witnesses standing by; “someone drinks both” is an ∃ — proved by any one of the 30; and the exact counts are what turn the logic into arithmetic. The formula earns its place on the card list.',
    },
    {
      kind: 'equation',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B| \\tag{1.4}',
      note: 'Two-set inclusion–exclusion: subtract the overlap once because it was counted twice. The pinned census: |T| = 51, |C| = 45, |T ∩ C| = 30, so |T ∪ C| = 51 + 45 − 30 = 66 at least one, and 100 − 66 = 34 neither. The three-set version and its signs belong to the counting chapters; the exercise ladder runs this two-set form at L5, with the 34 refusers doing the counterexample work.',
    },
    {
      kind: 'table',
      caption: 'The 100-people census, resolved into its four disjoint rooms. Both drinks is the overlap that inclusion–exclusion subtracted; the two “only” rooms are the differences 51 − 30 = 21 and 45 − 30 = 15; and the neither room is the complement of the union, 100 − 66 = 34 — thirty-four standing witnesses against the claim that everyone drinks at least one. The four rooms sum to exactly 100, which is the audit that catches every arithmetic slip in the census: 21 + 30 + 15 + 34 = 100.',
      head: ['room', 'who', 'count', 'the check'],
      rows: [
        ['tea only', 'in T, not in C', '21', '51 − 30 = 21'],
        ['both', 'in T ∩ C', '30', 'the surveyed overlap'],
        ['coffee only', 'in C, not in T', '15', '45 − 30 = 15'],
        ['neither', 'outside T ∪ C', '34', '100 − 66 = 34'],
        ['at least one', 'in T ∪ C', '66', '51 + 45 − 30 = 66'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Census, witness, counterexample — choose the weapon by the quantifier',
      text: 'The three moves of this section, sorted once. A UNIVERSAL claim (∀) is killed by ONE counterexample — the prime 2 kills the prime wall, any of the 34 refusers kills “everyone drinks at least one”. An EXISTENTIAL claim (∃) is PROVED by ONE witness — any of the 30 proves “someone drinks both”, and no census of the other 70 can compete. And when the question asks HOW MANY, no single element suffices: run the census — inclusion–exclusion, the four rooms, the audit that sums to 100. The refutation law is the legal basis of the first two moves; the third is 1.3’s ground, borrowed with credit. In the GATE CS register the three arrive dressed as multiple-choice items; the costume changes, the quantifier does not.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape and the chapter arc                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape and the Chapter Arc' },
    {
      kind: 'para',
      text: 'The register this lesson trains you for is two-voiced, and both voices examine this lesson’s numbers hard. The UNIVERSITY COURSE — the first discrete mathematics course of a computer science degree, taught worldwide on the Rosen scope — asks for working fluency: run the four-way census, write a contrapositive proof of a parity claim, reproduce the √2 descent with every rung named, refute a universal claim with one honest witness, and state which law licenses each move. GATE CS — the graduate examination for computer science, the most examined discrete syllabus there is — asks the same mathematics in multiple-choice costume, where the trap options are engineered from exactly the errors this lesson has priced: the converse smuggled in as the contrapositive, the inverse offered as the equivalent, the census offered as the proof, the bracketing offered as the non-existence. The callout lists the five costumes; the three illustrations run them at full length; the fifteen exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the pinned numbers',
      text: '(1) CONTRAPOSITIVE RECOGNITION: given “if p then q”, the equivalent is “if ¬q then ¬p” — both columns T, F, T, T; the engineered distractors are the converse q → p (FALSE at n = 6 in the divisibility witness) and the inverse ¬p → ¬q, which are equivalent to each other, T, T, F, T, and to nothing in class A. (2) THE PARITY REGISTER: the odd-square lemma (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 with the witness 9² = 81 = 2·40 + 1 at k = 4, and the even-square twin (2k)² = 4k² = 2(2k²) with the witness 12² = 144 = 2·72 at k = 6 — the census pair 36 even (6 even), 49 odd (7 odd) audits both. (3) THE √2 STRUCTURE: know the rungs cold — lowest terms, p² = 2q², the parity lemma, p = 2m, the descent step 4m² = 2q² → q² = 2m², the lemma again, the both-even contradiction — with the bracketing witnesses 1.4² = 1.96 < 2 < 2.25 = 1.5² and the pinned value 1.4142136 (7 dp), 1.4142135624 (10 dp); the distractors swap the descent step for its reverse or forget which promise breaks. (4) COUNTEREXAMPLE ITEMS: one witness kills a ∀ — the prime 2 (even AND prime) executes “all primes are odd”; ∀x ∈ ∅ (x > 100) is vacuously TRUE, not false; and the 66/34 census hands the examiner thirty-four refusers. (5) CENSUS ITEMS: 51 + 45 − 30 = 66 at least one, 100 − 66 = 34 neither, with the four-room audit 21 + 30 + 15 + 34 = 100. In the GATE register all five arrive as multiple choice; in the university course as working problems — the same mathematics wearing two coats.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the recognition item, run and refused',
      steps: [
        'The item offers: “If n² is even, then n is even.” Which of the following is logically equivalent? (a) if n is even, then n² is even — the CONVERSE; (b) if n is odd, then n² is odd — the CONTRAPOSITIVE; (c) if n² is not even, then n is not even; (d) n is even or n² is odd.',
        'Name the family before reading verdicts: the original is p → q with p = “n² even”, q = “n even”; the contrapositive is ¬q → ¬p = “if n is odd then n² is odd”.',
        'Check (b) against the census: the contrapositive column matches the original on all four rows — the equivalence of Equation (1.1), proved row by row.',
        'Refuse (a): the converse — q → p, true here, but equivalence is not truth; the classes disagree at (T, F) and (F, T), and the n = 6 witness of section (i) shows the swap can be fatal in other statements.',
        'Refuse (c): that is the INVERSE wearing a not-quite costume — ¬p → ¬q, class B, not class A. Refuse (d): a disjunctive restatement can be lawful (¬p ∨ q) but this one is the wrong disjunction — it reads q ∨ ¬p, a different animal.',
        'Hence the answer: (b), and the defence is mechanical — write ¬q → ¬p from the statement BEFORE looking at any option.',
      ],
      answer: 'The equivalent is (b) “if n is odd, then n² is odd” — the contrapositive, Equation (1.1); the converse (a) and inverse (c) are class B and prove nothing about the original; (d) is the wrong disjunction.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the √2 structure item, named rung by rung',
      steps: [
        'The item asks: in the proof that √2 is irrational, where exactly does the argument use the lowest-terms assumption, and which rung is the descent step?',
        'Rebuild the ladder: assume √2 = p/q in lowest terms; square to p² = 2q²; read p² even; wear the parity lemma — p even; write p = 2m; substitute to 4m² = 2q²; HALVE — q² = 2m², the descent step; wear the lemma again — q even.',
        'Locate the lowest-terms use: it happens TWICE — once at the start (every fraction has a lowest-terms form, so the assumption is free) and once at the end, where “both p and q even” contradicts “no common factor”: THAT rung is where the promise breaks, and it is the contradiction itself.',
        'Name the descent step: 4m² = 2q² → q² = 2m² — the halving that carries the evenness from the numerator down into the denominator; the engine pins it as p = 2m → 4m² = 2q² → q² = 2m².',
        'Refuse the engineered distractors: “the descent step is dividing by q²” (that was rung 2, the squaring); “lowest terms is used when squaring” (squaring is reversible and needs no promise); “the parity lemma is applied to q first” (the lemma visits p first — order matters to the narrative, not the logic, and the rungs are numbered on the ladder).',
        'Hence the answer: the descent step is the halving 4m² = 2q² → q² = 2m², and lowest terms breaks at the final rung — both even against gcd(p, q) = 1.',
      ],
      answer: 'The descent step is 4m² = 2q² → q² = 2m² (the halving); the lowest-terms promise is broken at the last rung, where both p and q come out even — 2 | p and 2 | q against gcd(p, q) = 1: the contradiction.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the counterexample item, three witnesses',
      steps: [
        'The item asks which of the following universal claims are FALSE, over the integers, and to exhibit a witness for each false one: (i) every prime is odd; (ii) for all n, n² > 0; (iii) every composite number is even; (iv) for all positive n, n² ≥ 2n.',
        'Take (i): the wall of Figure F6 — the witness is 2: prime (divisors 1 and 2 only) and even; premise held, conclusion broken: FALSE.',
        'Take (ii): n = 0 gives 0² = 0, which is not greater than 0: FALSE — the empty-handed witness; note n = 0 is an integer and the claim did not exclude it.',
        'Take (iii): 9 is composite (9 = 3·3) and odd: FALSE — the witness holds the premise (composite) and breaks the conclusion (even).',
        'Take (iv): test the boundary first, n = 1: 1² = 1 and 2·1 = 2, so 1 ≥ 2 fails: FALSE — the smallest positive integer is always the first place to hunt.',
        'Hence all four are false, each killed by ONE named witness — and the craft rule: hunt where the premise is easy to satisfy and the conclusion is hardest to keep; small numbers first, boundary cases always.',
      ],
      answer: 'All four are false: (i) witness 2; (ii) witness 0; (iii) witness 9; (iv) witness n = 1 — one counterexample per claim, per the refutation law ¬∀x(P(x) → Q(x)) = ∃x(P(x) ∧ ¬Q(x)).',
    },
    {
      kind: 'para',
      text: 'The chapter ahead, named once so the arc is never a surprise. Lesson 1.5 runs the function census — surjections, injections, inverses and composition: the machines classified by whether they collide (one-to-one), cover (onto), or fold into each other, with the pinned witnesses g∘f(3) = 16 against f∘g(3) = 10 to remind you that order matters. Lesson 1.6 builds the products and closes the chapter — Cartesian pairs, power sets, and the bijection that pairs the eight subsets of a three-element set with the eight three-bit strings, {1,3} ↔ 101. Both lessons will lean on this one: the one-to-one and onto definitions are read through ∀ and ∃ — quantified implications, exactly the statements whose proofs and refutations this lesson trained — and the injection and surjection arguments of 1.5 are contrapositive and contradiction costumes at work. The proof spine of chapter 1 is now assembled: 1.2 supplied the language, 1.4 the techniques, and the next two lessons spend both.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [1, 3, 2, 4, 3] — PINNED, exact 13243)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the four-row census, which statement about the conditional’s family is exactly right?',
          options: [
            'the original p → q and its converse q → p agree on all four rows — a swap never changes a verdict',
            'the contrapositive ¬q → ¬p agrees with the original p → q on all four rows, while the converse q → p disagrees with the original at exactly the two mixed rows (T, F) and (F, T)',
            'the inverse ¬p → ¬q agrees with the original on all four rows — negating both atoms is the free licence',
            'the contrapositive differs from the original at exactly (T, F) and (F, T) — the disagreement rows belong to every swap',
            'all four conditionals are mutually equivalent on the census — the family is one statement in four grammars',
          ],
          answer: 1,
          explain: 'Run the census column by column: the original reads T, F, T, T and so does the contrapositive — agreement on every row, Equation (1.1); the converse and the inverse both read T, T, F, T; and the first and third columns differ exactly at (T, F) and (F, T) — option (b), the compass’s red rings. Option (a) is the swap fallacy: a swap changes a verdict precisely on the mixed rows, where the atoms disagree. Option (c) hands the inverse the contrapositive’s licence: negating both atoms without swapping stays in class B, equivalent to the converse only. Option (d) blames the wrong family — the mixed rows are where the original and the CONVERSE disagree, not the original and its contrapositive, which never disagree. Option (e) dissolves the two classes into one: the census splits the family 2–2.',
        },
        {
          q: 'The pin engine’s parity register reads: 9² = 81 = 2·40 + 1 and 12² = 144 = 2·72. Which reading of the two witnesses is exactly right?',
          options: [
            '81 witnesses the even-square lemma and 144 the odd-square lemma — each square carries the OPPOSITE parity of its base',
            'both witnesses audit the odd-square lemma — every square is of the form 2·(integer) + 1',
            'the witnesses are checks, so they prove nothing: a census of two values can never support a lemma about all integers',
            '81 = 2·40 + 1 is the odd-square lemma at k = 4 (base 2k + 1 = 9), and 144 = 2·72 is the even-square lemma at k = 6 (base 2k = 12) — each square inherits its base’s parity',
            'the two witnesses contradict each other: a square cannot be both 2·40 + 1 and 2·72 in the same lemma',
          ],
          answer: 3,
          explain: 'Read the bases: 81 is the square of 9 = 2·4 + 1 — an odd base — and 2·40 + 1 is the lemma’s shape 2(2k² + 2k) + 1 at k = 4, so 81 audits the ODD-square lemma; 144 is the square of 12 = 2·6 — an even base — and 2·72 is the twin’s shape 2(2k²) at k = 6: option (d), the 81/144 register in one line. Option (a) reverses the parities — the theorem is that squares INHERIT parity, never flip it; the census pair 36 even (6 even) and 49 odd (7 odd) audits exactly this. Option (b) forgets the twin: even squares are 2·(integer) with no + 1. Option (c) is half right and useless: the witnesses are audits, but the LEMMA — the expansion (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 — is the proof for every k at once. Option (e) invents a conflict between two lemmas about different lanes.',
        },
        {
          q: 'Why was CONTRADICTION the natural costume for proving that √2 is irrational?',
          options: [
            'because the value 1.4142136 is infinite — only contradiction can handle an infinite decimal expansion',
            'because square roots are conventionally proved by contradiction — the costume is the tradition, not the mathematics',
            'because the goal is a NEGATION — no integers p, q with (p/q)² = 2 exist — and a non-existence claim is proved by assuming the existence and deriving an impossibility',
            'because the bracketing 1.96 < 2 < 2.25 fails to pin the value, so a stronger method was needed',
            'because the contrapositive costume cannot prove anything about integers — contradiction is the only costume that can',
          ],
          answer: 2,
          explain: 'Read the goal’s shape: “no fraction squares to 2” is a NEGATED EXISTENTIAL — nothing to construct toward a “no”, so the direct costume has no march; assume the positive (some p/q in lowest terms squares to 2) and hunt the absurdity, which the nine rungs deliver as both-even against lowest terms: option (c). Option (a) confuses proof with digits: the proof never mentions decimals — the bracketing witnesses 1.96 and 2.25 are location work, not proof work. Option (b) is habit, not mathematics: the costume is chosen from the goal’s shape, never from tradition. Option (d) misreads the bracketing: 1.4² = 1.96 < 2 < 2.25 = 1.5² pins the root strictly between 1.4 and 1.5 — the cage was never in doubt; the fraction question was. Option (e) overreaches: the contrapositive proves plenty about integers — the parity theorem itself — it serves implications, and a non-existence claim is not one; the √2 proof wore it twice, at rungs 4 and 8.',
        },
        {
          q: 'The claim “every prime number is odd” stands before you. What settles its fate?',
          options: [
            'the surviving census — 3, 5, 7, 11, … all odd, every check green — confirms the claim',
            'the census of the first thousand primes, which are all odd, settles it up to a thousand and beyond by extrapolation',
            'the vacuous-truth law: primes live in the empty set, so the claim holds vacuously',
            'the parity census 36 even (6 even), 49 odd (7 odd), which shows odd squares dominate',
            'the single witness 2 — prime AND even — one counterexample, and the ∀ claim is dead by the refutation law',
          ],
          answer: 4,
          explain: 'Run the refutation law: ¬∀x (P(x) → Q(x)) = ∃x (P(x) ∧ ¬Q(x)) — the claim dies at one element holding the premise and breaking the conclusion, and 2 is that element: prime (divisors 1 and 2 only) and even — option (e), the dart of Figure F6. Option (a) is the green-check fallacy: infinitely many confirmations cannot rescue a universal from ONE counterexample — the witness economy. Option (b) adds the extrapolation sin: no finite census implies a universal — verification is never proof. Option (c) relocates the primes to a set they do not live in: the primes are infinitely many, not zero — vacuous truth is the empty DOMAIN’s property, priced by the empty room on ∀x ∈ ∅ (x > 100), which is TRUE precisely because no element exists to fail the test. Option (d) is a register from another room: the census pair 36 even and 49 odd audits the parity theorem about squares, not primality.',
        },
        {
          q: 'A survey of 100 people finds 51 drink tea, 45 drink coffee and 30 drink both. How many drink at least one, and how many drink neither?',
          options: [
            '96 at least one and 4 neither — just add: 51 + 45 = 96, the overlap is already inside the counts',
            '36 at least one and 64 neither — the overlap was double-counted, so remove it twice: 96 − 2·30 = 36',
            '81 at least one and 19 neither — average the two counts and add the overlap: (51 + 45)/2 + 30 = 81',
            '66 at least one and 34 neither — inclusion–exclusion: 51 + 45 − 30 = 66, and 100 − 66 = 34',
            '30 at least one and 70 neither — only the both-drinkers are certain; the rest is unverified',
          ],
          answer: 3,
          explain: 'Run the two-set census: |T ∪ C| = 51 + 45 − 30 = 66 at least one, and the complement gives 100 − 66 = 34 neither — option (d), the four rooms 21 + 30 + 15 + 34 auditing to 100. Option (a) forgets the subtraction: the 30 both-drinkers are counted once in the 51 and again in the 45. Option (b) overcorrects — subtracting the overlap twice removes it entirely, but the both-drinkers do drink at least one. Option (c) averages two different censuses — (51 + 45)/2 = 48 is nobody’s census, a number belonging to no room in the diagram. Option (e) confuses “at least one” with “both” — the 30 is the intersection, the smallest room; the union is the largest claim. And the examiner’s counterexample note: the 34 refusers are thirty-four standing witnesses against “everyone drinks at least one” — one would have sufficed.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Proof Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Run the four-way census by hand for the four rows (T, T), (T, F), (F, T), (F, F): compute the original column p → q and the contrapositive column ¬q → ¬p, state where the two columns disagree (if anywhere), and name the single row where both leak.',
            solution: [
              'Lay the four rows: (T, T), (T, F), (F, T), (F, F) — the complete universe of cases.',
              'Original column: p → q leaks only at (T, F), so the column reads T, F, T, T.',
              'Contrapositive column, row by row: at (T, F), ¬q = T and ¬p = F, so the row reads T → F — FALSE; at (F, T), the premise ¬q fails — TRUE; the two matching rows flip together — TRUE. The column reads T, F, T, T.',
              'Compare: the columns match on every row — they disagree NOWHERE — and both leak at exactly the one row (T, F).',
              'Hence the equivalence of Equation (1.1), verified by hand on all four rows.',
            ],
            answer: 'The columns agree on all four rows — p → q ≡ ¬q → ¬p, disagreement nowhere; the single shared leak is the row (T, F), premise true, conclusion false.',
            figures: [
              {
                caption: 'Solved on the figure: the contrapositive computed row by row, every cell engine-computed — the columns match line for line, and the refutation core strip beneath shows ¬(p → q) and p ∧ ¬q agreeing on F, T, F, F.',
                svg: dm104S1(),
              },
            ],
          },
          {
            q: 'Write the converse, the inverse and the contrapositive of each conditional, in words: (i) “if n is divisible by 6, then n is even”; (ii) “if n² is even, then n is even”; (iii) “if a number is prime, then it is greater than 1”.',
            solution: [
              'Recall the anatomy: the converse swaps (q → p); the inverse negates both and keeps order (¬p → ¬q); the contrapositive negates both AND swaps (¬q → ¬p).',
              'Take (i): converse “if n is even then n is divisible by 6” (FALSE, witness 2); inverse “if n is not divisible by 6 then n is not even” (FALSE, same witness); contrapositive “if n is odd then n is not divisible by 6” (TRUE).',
              'Take (ii): converse “if n is even then n² is even” (TRUE — the twin); inverse “if n² is odd then n is odd” (TRUE — the twin’s contrapositive); contrapositive “if n is odd then n² is odd” (TRUE — the odd-square lemma).',
              'Take (iii): converse “if greater than 1 then prime” (FALSE, witness 4); inverse “if not prime then not greater than 1” (FALSE, witness 4); contrapositive “if not greater than 1 then not prime” (TRUE).',
              'Check the class law on each: converse and inverse die together at the same kind of witness — equivalent to each other, never to the original.',
            ],
            answer: '(i) converse “n even → n divisible by 6” (F, witness 2), inverse “n not divisible by 6 → n not even” (F), contrapositive “n odd → n not divisible by 6” (T); (ii) converse “n even → n² even” (T), inverse “n² odd → n odd” (T), contrapositive “n odd → n² odd” (T); (iii) converse “greater than 1 → prime” (F, witness 4), inverse “not prime → not greater than 1” (F, witness 4), contrapositive “not greater than 1 → not prime” (T).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Prove directly, in two moves, that if n is even then n² is even AND 4 divides n²; verify the whole chain at k = 6.',
            solution: [
              'Announce the costume: direct — the premise hands over a form, so march forward: n = 2k.',
              'Square: n² = (2k)² = 4k² = 2(2k²) — even — and n² = 4(k²), so 4 divides it.',
              'Verify the whole chain at k = 6: n = 12, n² = 144 = 2·72 = 4·36 — every number computed.',
            ],
            answer: 'n = 2k gives n² = 4k² = 2(2k²): even, and 4 | n² since n² = 4(k²); verified at k = 6: 12² = 144 = 2·72 = 4·36.',
          },
          {
            q: 'The conditional “if n is divisible by 4 then n is even” is TRUE. Exhibit an integer that REALISES the row (T, F) for the converse, and an integer that realises the row (T, F) for the inverse; then state the verdicts of all four family members.',
            solution: [
              'Write the family: p = “n divisible by 4”, q = “n even”; the original p → q is TRUE (n = 4k = 2(2k)).',
              'Hunt the converse’s (T, F) row — needs q true, p false: take n = 6, even and not divisible by 4. The converse “if n is even then n is divisible by 4” is FALSE, killed by one witness.',
              'Hunt the inverse’s (T, F) row — needs ¬p true, ¬q false: n = 6 again — not divisible by 4, but even. The inverse is FALSE at the same witness.',
              'Class law: the converse and the inverse die together at n = 6, exactly as the census promised — they are equivalent to each other.',
              'The contrapositive “if n is odd then n is not divisible by 4” is TRUE by Equation (1.1).',
            ],
            answer: 'Witness n = 6 realises (T, F) for BOTH the converse and the inverse: even, yet not divisible by 4. Verdicts: original TRUE, contrapositive TRUE (class A); converse FALSE, inverse FALSE (class B).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the odd-square lemma at k = 1, 4 and 10: for each, compute 2k + 1, its square, and the regrouped form 2(2k² + 2k) + 1, and confirm the two agree.',
            solution: [
              'The lemma: n = 2k + 1 forces n² = 2(2k² + 2k) + 1.',
              'k = 1: the number is 3, the square 9, the regrouped form 2·4 + 1 = 9 — agreement.',
              'k = 4: the number is 9, the square 81, the regrouped form 2·40 + 1 = 81 — the standing witness.',
              'k = 10: the number is 21, the square 441, the regrouped form 2·220 + 1 = 441 — agreement.',
              'Hence the register: 9 = 2·4 + 1, 81 = 2·40 + 1, 441 = 2·220 + 1 — three audits of the one lemma, all odd.',
            ],
            answer: 'k = 1: 3² = 9 = 2·4 + 1; k = 4: 9² = 81 = 2·40 + 1; k = 10: 21² = 441 = 2·220 + 1 — the lemma’s shape 2·(integer) + 1 holds at every pinned value.',
          },
          {
            q: 'Run the parity census on the integers 1 through 10: list all ten squares, split them by parity, count each class, and confirm that every square’s parity matches its base’s. What does the census audit, and what does the lemma prove, that the census cannot?',
            solution: [
              'List the squares of 1 through 10: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.',
              'Split: even squares 4, 16, 36, 64, 100 (bases 2, 4, 6, 8, 10); odd squares 1, 9, 25, 49, 81 (bases 1, 3, 5, 7, 9) — no square switched sides.',
              'The engine’s census pair agrees: 6² = 36 even (6 even), 7² = 49 odd (7 odd).',
              'Divide the labour honestly: the census AUDITS the first ten integers; the lemma PROVES the inheritance for ALL integers at once, because its k was arbitrary — verification is never proof.',
            ],
            answer: 'Squares 1, 4, 9, 16, 25, 36, 49, 64, 81, 100: five even (from bases 2, 4, 6, 8, 10) and five odd (from bases 1, 3, 5, 7, 9); the census audits the first ten integers, while the lemma — n odd → n² = 2(2k² + 2k) + 1 — proves the parity inheritance for every integer at once.',
          },
          {
            q: 'Prove by contrapositive: if 5n + 3 is even, then n is odd. Verify at n = 4 and n = 10, and name the costume’s assumption.',
            solution: [
              'Read the shape: premise awkward, negated conclusion rich — contrapositive: prove “if n is even, then 5n + 3 is odd”.',
              'Assume n = 2k and march: 5n + 3 = 10k + 3 = 2(5k + 1) + 1 — odd.',
              'Conclude by Equation (1.1): if 5n + 3 is even, then n is odd — the costume’s assumption was “n even”, the negated conclusion.',
              'Verify: n = 4 gives 23 = 2·11 + 1 and n = 10 gives 53 = 2·26 + 1 — odd, as the contrapositive demands.',
            ],
            answer: 'Contrapositive: n = 2k gives 5n + 3 = 10k + 3 = 2(5k + 1) + 1, odd — so if 5n + 3 is even, n is odd; verified at n = 4 (23 odd) and n = 10 (53 odd); the costume assumed n even, the negated conclusion.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE register). Consider: “If the program compiles, it type-checks.” Which of the following is logically equivalent to this statement? (a) if it type-checks, the program compiles; (b) if the program does not type-check, it did not compile; (c) if the program does not compile, it does not type-check; (d) the program compiles and it type-checks; (e) the program does not compile or it does not type-check. Name each distractor’s family membership and give the answer with your reason.',
            solution: [
              'Write the anatomy before reading verdicts: p = “compiles”, q = “type-checks”; the statement is p → q, so the equivalent must be ¬q → ¬p, by Equation (1.1).',
              '(a) is the CONVERSE q → p; (c) is the INVERSE ¬p → ¬q — class B together, neither equivalent to the original.',
              '(b) is ¬q → ¬p — the CONTRAPOSITIVE, both columns T, F, T, T: the answer.',
              '(d) is a CONJUNCTION — the negation’s shape is p ∧ ¬q, so p ∧ q is a different animal; (e) negates the wrong atom — the lawful rewrite of p → q is ¬p ∨ q.',
            ],
            answer: '(b) “if the program does not type-check, it did not compile” — the contrapositive ¬q → ¬p, equivalent by Equation (1.1); (a) converse and (c) inverse form class B, (d) is a conjunction, (e) negates the wrong atom.',
          },
          {
            q: 'Exam-style (GATE register). In the √2 descent — assume √2 = p/q lowest terms; square to p² = 2q²; conclude p even; write p = 2m; substitute to 4m² = 2q²; halve to q² = 2m²; conclude q even — identify: (i) the rung that uses the parity theorem, (ii) the rung that uses lowest terms, (iii) the descent step, and (iv) why the same argument would NOT work to prove √4 irrational.',
            solution: [
              '(i) The parity rungs: “p² even → p even” and “q² even → q even” — section (iii)’s lemma worn twice, rungs 4 and 8 of the ladder.',
              '(ii) Lowest terms enters at the FINAL rung: both p and q even contradicts gcd(p, q) = 1 — the promise breaks there, and that rung IS the contradiction.',
              '(iii) The descent step: 4m² = 2q² → q² = 2m² — the halving that carries the evenness from the numerator into the denominator; the engine pins the chain p = 2m → 4m² = 2q² → q² = 2m².',
              '(iv) Run the template on √4: p² = 4q²; p = 2m gives 4m² = 4q², so m² = q² — no parity information about q at all. The factor 4 releases both of its 2s at once, no contradiction is reached — and rightly: √4 = 2 IS rational.',
            ],
            answer: '(i) the parity theorem is worn at “p even” and “q even”; (ii) lowest terms breaks at the final rung — both even against gcd(p, q) = 1 — which is the contradiction; (iii) the descent step is 4m² = 2q² → q² = 2m²; (iv) for √4, substituting p = 2m gives 4m² = 4q², so m² = q² — the descent delivers nothing, and rightly: √4 = 2 is rational.',
          },
          {
            q: 'Exam-style (GATE register). Refute each universal claim with a single named witness, and state for each which part of the refutation law the witness satisfies: (i) every prime is odd; (ii) for every integer n, n² > 0; (iii) every composite number is even; (iv) for all positive integers n, n² ≥ 2n.',
            solution: [
              'The licence: ¬∀x (P(x) → Q(x)) = ∃x (P(x) ∧ ¬Q(x)) — the witness holds the premise and breaks the conclusion, one element, named.',
              '(i) witness 2 — prime and even: FALSE. (ii) witness 0 — 0² = 0 is not greater than 0: FALSE; the claim forgot to exclude zero.',
              '(iii) witness 9 — composite (3·3) and odd: FALSE. (iv) witness 1 — 1² = 1 < 2 = 2·1: FALSE.',
              'The hunt rule: small numbers first, boundary cases always — the witness sits where the premise is easy to hold and the conclusion hardest to keep.',
            ],
            answer: '(i) witness 2; (ii) witness 0; (iii) witness 9; (iv) witness 1 — each holds its premise and breaks its conclusion, one counterexample per claim, per the refutation law.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (university register). Prove: if n³ is even, then n is even — by contrapositive — and verify at n = 5 and n = 10.',
            solution: [
              'Announce the costume: contrapositive — prove “if n is odd, then n³ is odd”, and cash Equation (1.1).',
              'Take n = 2k + 1 and cube: n³ = (2k+1)³ = 8k³ + 12k² + 6k + 1.',
              'Regroup: n³ = 2(4k³ + 6k² + 3k) + 1 — two of an integer plus one: ODD.',
              'Conclude: the contrapositive is proved, so if n³ is even then n is even.',
              'Verify: n = 5 gives 5³ = 125 = 2·62 + 1 — odd, as the contrapositive demands; n = 10 gives 10³ = 1000 = 2·500 — the even lane keeps its cubes even.',
            ],
            answer: 'Contrapositive: n = 2k + 1 gives n³ = 8k³ + 12k² + 6k + 1 = 2(4k³ + 6k² + 3k) + 1, odd — hence n³ even forces n even; verified at n = 5 (125 = 2·62 + 1) and n = 10 (1000 = 2·500).',
          },
          {
            q: 'Exam-style (university register). Prove that √2 is irrational, naming the costume, the borrowed lemma, and every rung; state the exact bracketing 1.4² = 1.96 < 2 < 2.25 = 1.5² and the pinned value 1.4142136 (7 dp); and explain why the brackets do not by themselves prove irrationality.',
            solution: [
              'Name the costume: contradiction — the goal is a negation, so assume the positive: √2 = p/q in lowest terms, gcd(p, q) = 1.',
              'Square: p² = 2q², so p² is even; wear the borrowed lemma (the parity theorem, section iii): p is even; write p = 2m.',
              'Substitute: 4m² = 2q²; THE DESCENT STEP — halve: q² = 2m²; so q² is even; wear the lemma again: q is even.',
              'Meet the contradiction: both even against gcd(p, q) = 1 — impossible; the assumption dies; √2 is irrational.',
              'The location work is honest but separate: 1.4² = 1.96 < 2 < 2.25 = 1.5² pins the root (1.4142136 at 7 dp, 1.4142135624 at 10), but no bracket ever excluded a fraction from the cage — only the descent does that.',
            ],
            answer: 'Contradiction: assume p/q lowest terms → p² = 2q² → p even (parity lemma) → p = 2m → 4m² = 2q² → q² = 2m² (the descent step) → q even → both even against gcd(p, q) = 1: contradiction — √2 is irrational; the brackets 1.96 < 2 < 2.25 and the value 1.4142136 locate the root but never exclude a fraction from landing there — only the proof does.',
            figures: [
              {
                caption: 'Solved on the figure: the descent step drawn both ways — substitute p = 2m and square to 4m² = 2q², then the reversible halving to q² = 2m², with the engine check at m = 3 computing 36 = 36.',
                svg: dm104S2(),
              },
            ],
          },
          {
            q: 'Exam-style (university register). A census of 100 people: 51 drink tea, 45 drink coffee, 30 drink both. Compute how many drink at least one, how many drink neither, how many drink tea only and coffee only; audit the four rooms against 100; and answer with a witness: does this census refute the claim “everyone in the survey drinks at least one of the two”?',
            solution: [
              'Run inclusion–exclusion: at least one = 51 + 45 − 30 = 66 — subtract the overlap once because it was counted twice; neither = 100 − 66 = 34.',
              'Run the rooms: tea only = 51 − 30 = 21; both = 30; coffee only = 45 − 30 = 15.',
              'Audit: 21 + 30 + 15 + 34 = 100 — the four disjoint rooms account for every person exactly once.',
              'Answer the refutation question: “everyone drinks at least one” is a ∀ over the 100; it dies at ONE refuser, and 34 stand available — the census refutes the claim with witnesses to spare.',
            ],
            answer: 'At least one 66, neither 34, tea only 21, coffee only 15; audit 21 + 30 + 15 + 34 = 100; and yes — the claim is refuted: any one of the 34 refusers is a counterexample (P(x) = “in the survey”, Q(x) = “drinks at least one”; the refuser holds the premise and breaks the conclusion).',
            figures: [
              {
                caption: 'Solved on the figure: the census as a two-circle Venn diagram — tea 51 and coffee 45 overlapping in the 30, the four rooms 21, 30, 15 and 34 labelled, and the chips computing 66 = 51 + 45 − 30 and 34 = 100 − 66.',
                svg: dm104S3(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research-flavoured. Prove that √3 is irrational on the √2 template, honestly generalizing the descent step: p² = 3q² → p divisible by 3 (because 3 is PRIME) → p = 3m → 9m² = 3q² → q² = 3m² → q divisible by 3 → contradiction. Then explain exactly where the template would break for √4, and why that break is the honest edge of the method.',
            solution: [
              'Announce the costume: contradiction on the negation “no fraction squares to 3” — assume √3 = p/q in lowest terms, gcd(p, q) = 1.',
              'Square: p² = 3q², so 3 divides p².',
              'The primality rung: 3 is PRIME, and a prime dividing the product p·p divides p — so 3 | p; write p = 3m. (For √2 the prime was 2 and the lemma was parity; here it is 3 and primality.)',
              'Substitute and square: p² = 9m² = 3q²; divide by 3: q² = 3m² — THE DESCENT STEP, honestly generalized: the divisibility by 3 descends from the numerator to the denominator.',
              'The primality rung again: 3 | q. Both divisible by 3 against lowest terms: contradiction — √3 is irrational.',
              'Break the template honestly for √4: 4 | p² does NOT force 4 | p — 4 divides 2² = 4 yet 4 does not divide 2 — so the rung needs a PRIME, the template stalls, and rightly: √4 = 2 is rational.',
            ],
            answer: '√3 is irrational: p² = 3q² → 3 | p² → 3 | p (3 prime) → p = 3m → 9m² = 3q² → q² = 3m² (the descent step) → 3 | q → both divisible by 3 against lowest terms: contradiction. For √4 the rung “4 | p² forces 4 | p” is FALSE (4 | 2² but 4 does not divide 2) — the template transfers only through a PRIME divisor, and √4 = 2 is rational.',
            figures: [
              {
                caption: 'Solved on the figure: the √3 descent as the honest twin of the √2 ladder — square to p² = 3q², the primality rung 3 | p, p = 3m, the descent step q² = 3m², both divisible by 3 — with the honesty note: 4 divides 2² yet 4 does not divide 2.',
                svg: dm104S4(),
              },
            ],
          },
          {
            q: 'Research-flavoured. Euclid’s proof that there are infinitely many primes, as a costume study: state the goal as a negation, assume the positive — some finite list p₁, p₂, …, p_k contains every prime — form the number N = p₁p₂⋯p_k + 1, and show that N has a prime divisor outside the list, contradicting the list’s exhaustiveness. Verify the engine of the step on the list 2, 3, 5, 7, 11, 13 by factoring N = 30031, and name the costume and the borrowed fact.',
            solution: [
              'State the goal as a negation: NO finite list contains every prime — a non-existence claim, so the costume is CONTRADICTION.',
              'Assume the positive: the primes ARE finite — list them all as p₁, p₂, …, p_k.',
              'Form N = p₁p₂⋯p_k + 1. N is greater than 1, so N has a prime divisor r (the borrowed fact: every integer greater than 1 owns a prime divisor — the Arithmetic and Number Systems book’s ground).',
              'Chase the absurdity: if r were on the list, r would divide both N and the product, so r would divide their difference 1 — impossible. So r is a prime OUTSIDE the list, contradicting its exhaustiveness.',
              'Verify the engine: 2·3·5·7·11·13 = 30030, so N = 30031 = 59 × 509 — both primes absent from the list, exactly as promised.',
              'Conclude: no finite list exhausts the primes — there are infinitely many.',
            ],
            answer: 'Contradiction: if p₁, …, p_k were all the primes, then N = p₁p₂⋯p_k + 1 would have a prime divisor r, and r cannot be on the list — else r divides both N and the product, so r divides 1: impossible. Hence infinitely many primes; verified on the six-prime list: N = 30030 + 1 = 30031 = 59 × 509, both new primes.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards                                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The contrapositive equivalence',
      latex: 'p \\to q \\;\\equiv\\; \\lnot q \\to \\lnot p',
      note: 'Equation (1.1), verified row by row on the four-row census — both columns T, F, T, T. The licence: prove “if p then q” by proving “if not q then not p”, for free. Dually q → p ≡ ¬p → ¬q (both T, T, F, T); the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T) — the census’s warning label and the trap behind affirming the consequent.',
    },
    {
      kind: 'formula',
      name: 'The lone-leak law',
      latex: '\\lnot (p \\to q) \\;\\equiv\\; p \\land \\lnot q',
      note: 'Equation (1.2): a conditional fails in exactly one way — premise held, conclusion broken, the (T, F) row realised as a case. The engine ran it: ¬(p → q) and p ∧ ¬q both read F, T, F, F down the census. This is the inner half of the refutation law and the exact shape of every counterexample ever hunted.',
    },
    {
      kind: 'formula',
      name: 'The odd-square lemma',
      latex: '(2k+1)^{2} \\;=\\; 4k^{2} + 4k + 1 \\;=\\; 2\\,(2k^{2} + 2k) + 1',
      note: 'The contrapositive engine of the parity theorem: an odd base squares to two of an integer plus one — odd, always. Pinned witnesses: k = 1 → 3² = 9 = 2·4 + 1; k = 4 → 9² = 81 = 2·40 + 1 (the standing witness); k = 10 → 21² = 441 = 2·220 + 1. Contraposed (Equation 1.1): if n² is even then n is even.',
    },
    {
      kind: 'formula',
      name: 'The even-square lemma',
      latex: '(2k)^{2} \\;=\\; 4k^{2} \\;=\\; 2\\,(2k^{2})',
      note: 'The twin: an even base squares to two of an integer — even, always. Pinned witness at k = 6: 12² = 144 = 2·72, audited by the census pair 6² = 36 even (6 even) and 7² = 49 odd (7 odd). Together the two lemmas give the parity theorem: n² is even if and only if n is — the square inherits the parity of its base.',
    },
    {
      kind: 'formula',
      name: 'The refutation law',
      latex: '\\lnot \\forall x \\, (P(x) \\to Q(x)) \\;\\equiv\\; \\exists x \\, (P(x) \\land \\lnot Q(x))',
      note: 'Equation (1.3), composed from 1.2’s quantifier swap and the lone-leak law: a universal claim dies exactly at a witness that holds the premise and breaks the conclusion. Pinned witnesses: the prime 2 (even AND prime) executes “all primes are odd”; ∀x ∈ ∅ (x > 100) is vacuously TRUE because no witness can exist in the empty domain; and in the 100-people census any one of the 34 refusers kills “everyone drinks at least one”.',
    },
    {
      kind: 'formula',
      name: 'Two-set inclusion–exclusion',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
      note: 'Equation (1.4): subtract the overlap once because it was counted twice. The pinned census: 51 tea, 45 coffee, 30 both → 66 at least one, and 100 − 66 = 34 neither; the four rooms 21 + 30 + 15 + 34 audit to 100. The 1.3 pattern (22 + 18 − 9 = 31 of 40) grown to the fuller register; the three-set form belongs to the counting chapters ahead.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'converse', def: 'The conditional q → p obtained from p → q by swapping premise and conclusion: “if n is even, then n is divisible by 4” is the converse of the divisibility original. Equivalent to the inverse (class B) and to neither member of class A: the original and the converse disagree at exactly the two mixed rows (T, F) and (F, T), so proving the converse proves nothing about the original — the trap priced at n = 6 and named, in the exam register, affirming the consequent.' },
        { term: 'inverse', def: 'The conditional ¬p → ¬q obtained from p → q by negating both atoms and keeping the order: “if n is not divisible by 4, then n is not even” is the inverse of the divisibility original — FALSE, killed at the same witness n = 6 where the converse dies. The census proved the pairing: the inverse column T, T, F, T matches the converse column on every row — the two live and die together, always.' },
        { term: 'contrapositive', def: 'The conditional ¬q → ¬p obtained from p → q by negating both atoms AND swapping their chairs: the conclusion’s negation moves into the premise seat. EQUIVALENT to the original — both columns read T, F, T, T, agreeing on every row (Equation 1.1) — so a proof of one is automatically a proof of the other: the free licence behind every proof by contrapositive, and the rung the √2 descent wears twice.' },
        { term: 'direct proof', def: 'A proof of p → q that assumes the premise p and derives the conclusion q by a chain of established facts — the default costume, natural when the premise hands over a form to compute with. The even-square lemma is the house micro-classic: n = 2k → n² = 4k² = 2(2k²), even — two moves, witnessed at k = 6 by 144 = 2·72.' },
        { term: 'proof by contrapositive', def: 'A proof of p → q that proves ¬q → ¬p instead, then cashes the equivalence of Equation (1.1). The costume of choice when the premise is awkward — a statement about n² says nothing about n’s form — while the negated conclusion is rich: n odd hands over the certificate 2k + 1. The parity theorem is the classic: “n odd → n² odd” is four honest lines, and the equivalence turns the win.' },
        { term: 'proof by contradiction', def: 'A proof of a statement S that assumes ¬S and derives an impossibility P ∧ ¬P, concluding S because nothing false can entail a truth (explosion). For a conditional goal the negation is exact by the lone-leak law: assume p ∧ ¬q, the (T, F) row itself. The costume of negations and non-existence claims — nothing can be constructed toward a “no” — and the costume of the √2 classic: the fraction assumption dies at the both-even rung, and only the assumption dies.' },
        { term: 'counterexample', def: 'A named element a that holds the premise and breaks the conclusion of a universal claim — P(a) true, Q(a) false — refuting ∀x (P(x) → Q(x)) completely, by the refutation law. The house witness is the prime 2: prime (premise held) and even (conclusion broken), it executes “all primes are odd” single-handedly, while infinitely many odd primes check green in vain. One counterexample suffices; no number of confirmations repairs the breach.' },
        { term: 'vacuous truth', def: 'The truth of a universal claim over an empty domain: ∀x ∈ ∅ (x > 100) is TRUE — not because elements pass the test but because there are none to fail it, so the hunt for a counterexample cannot even begin. The twin oddity is honest: ∀x ∈ ∅ (x > 100) and ∀x ∈ ∅ (x ≤ 100) are both true, with no contradiction. 1.2 priced the vacuous ROWS; this is the vacuous DOMAIN — the stranger register of the same idea.' },
        { term: 'parity', def: 'The two-way classification of integers: n is EVEN if n = 2k, ODD if n = 2k + 1 — every integer holds exactly one certificate. The parity theorem: n² is even if and only if n is, since (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 is odd and (2k)² = 2(2k²) is even — the square inherits the parity of its base, audited by 36 even (6 even) and 49 odd (7 odd).' },
        { term: 'rational number', def: 'A number x for which integers p and q exist, q ≠ 0, with x = p/q; a non-rational number is IRRATIONAL. Every fraction has exactly one LOWEST-TERMS form, with p and q sharing no factor greater than 1 — the form the √2 proof demands and then breaks when both come out even. The witnesses 1.4² = 1.96 < 2 < 2.25 = 1.5² pin the root’s location at 1.4142136 (7 dp); the descent proves no fraction lands there.' },
        { term: 'the descent step', def: 'The hinge of the √2 proof: from p = 2m and p² = 2q², substitute to 4m² = 2q² and halve to q² = 2m² — the evenness DESCENDS from the numerator into the denominator, making the fraction reducible; re-run the proof on the reduced pair and it reduces again, forever. An infinite chain of ever-smaller denominators is impossible — the least-number principle’s ground. The engine pins the chain as p = 2m → 4m² = 2q² → q² = 2m², drawn with both arrows: the halving is exact and reversible.' },
        { term: 'the witness economy', def: 'The asymmetric arithmetic of quantified claims: a ∀ claim dies to ONE counterexample (the prime 2 kills the prime wall; any of the 34 refusers kills “everyone drinks at least one”); an ∃ claim lives from ONE witness (any of the 30 both-drinkers proves “someone drinks both”); and only a HOW-MANY question needs the whole census (51 + 45 − 30 = 66 at least one, 100 − 66 = 34 neither). Hunt the witness, name it, stop.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The four-way census split the conditional’s family into two equivalence classes — the original with its contrapositive (T, F, T, T, agreeing everywhere), the converse with the inverse (T, T, F, T, agreeing with each other and with nothing said about the original) — and pinned the disagreement rows (T, F) and (F, T) where the swap can change a verdict, with the n = 6 witness burying the converse trap. The three costumes were defined and chosen by reading the goal’s shape: direct for positive constructions, contrapositive when the premise is awkward and the negated conclusion rich, contradiction for negations — with the fold held throughout: techniques here in working form, the formal theory in the Mathematical Logic book, induction in the Domino Principle lesson that chapter 3 industrializes. The parity classic ran the contrapositive engine: (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, witnessed at 9, 81 and 441, twinned by 144 = 2·72, audited by 36 even and 49 odd. The √2 classic ran the contradiction engine: nine rungs from lowest terms through the descent step 4m² = 2q² → q² = 2m² to the both-even contradiction, bracketed by the exact witnesses 1.96 and 2.25, pinned at 1.4142136. And the counterexample craft set the refutation law loose: the prime 2 executing the prime wall, the empty room keeping every promise vacuously, and the 66/34 census counting the witnesses. Next lesson the census turns to the machines themselves — surjections, injections, inverses, composition — and the proof spine assembled here goes to work on the functions of 1.5.',
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm105 seat:     */
/* green-ink / teal / amber family, the machine-census hues; every    */
/* hex pinned by the spec, the cross-seat collision law honored —     */
/* dm105c, never a bare dm; the font is f105)                          */
/* ------------------------------------------------------------------ */
const dm105c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the number lines
  teal: '#0d9488', // vivid teal — dots, secondary structure, wiring
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, moving points
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f105 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm105 SVG helpers (plain text only — no $, no carets, minus is     */
/* U+2212; the halo variant strokes white BEHIND the glyph via        */
/* paint-order, never white fill + white stroke on the same text)     */
/* ------------------------------------------------------------------ */
const dm105Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm105c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm105Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm105c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm105c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm105Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm105c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm105Dot = (x: number, y: number, color = dm105c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm105Circ = (cx: number, cy: number, r: number, color = dm105c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm105Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** rounded chip with centered label — the value-box of the series machine */
const dm105Chip = (
  x: number, y: number, w: number, h: number, s: string,
  fill: string, fillOp: number, stroke: string, size = 13, tcolor = dm105c.ink,
): string =>
  `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="8" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="2"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + size * 0.36).toFixed(1)}" font-family="${f105}" font-size="${size}" fill="${tcolor}" text-anchor="middle" font-weight="700">${s}</text>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm105Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm105Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm105c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm105Line(sx, sy, ex, ey, color, w, dash) + dm105Head(x2, y2, ux, uy, color) +
    (both ? dm105Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm105Badge = (x: number, y: number, s: string, ring = dm105c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm105c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f105}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm105Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the arrow census, four panels: injective-not-       */
/* surjective (a target unwired), surjective-not-injective (a          */
/* collision), bijective (the perfect pairing), neither (both faults)   */
/* ------------------------------------------------------------------ */
const dm105F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE ARROW CENSUS — FOUR MACHINES, FOUR VERDICTS', 13, dm105c.ink, 'middle', '700'))
  const PW = 352, PH = 192
  const px = (col: number): number => 24 + col * (PW + 8)
  const py = (row: number): number => 32 + row * (PH + 14)
  const panel = (
    col: number, row: number, name: string, dom: string[], cod: string[],
    map: Array<[number, number]>, missed: number[], verdict: string, vc: string,
  ): void => {
    const bx = px(col), by = py(row)
    parts.push(dm105Rect(bx, by, PW, PH, dm105c.white, 1, dm105c.sep, 1.5))
    parts.push(dm105Txt(bx + PW / 2, by + 20, name, 11, dm105c.tealInk, 'middle', '700'))
    const dy = (i: number): number => by + 54 + i * 34
    const off = ((4 - cod.length) / 2) * 34
    const cy = (j: number): number => by + 54 + off + j * 34
    for (let i = 0; i < dom.length; i++) {
      parts.push(dm105Dot(bx + 58, dy(i), dm105c.teal, 5))
      parts.push(dm105Txt(bx + 46, dy(i) + 4, dom[i], 11, dm105c.ink, 'end', '700'))
    }
    for (let j = 0; j < cod.length; j++) {
      if (missed.includes(j)) {
        parts.push(dm105Circ(bx + 294, cy(j), 11, dm105c.red, 2.2, '5 4'))
      } else {
        parts.push(dm105Circ(bx + 294, cy(j), 11, dm105c.green, 1.8))
      }
      parts.push(dm105Txt(bx + 312, cy(j) + 4, cod[j], 11, missed.includes(j) ? dm105c.red : dm105c.ink, 'start', '700'))
    }
    for (const pair of map) {
      parts.push(dm105Arrow(bx + 66, dy(pair[0]), bx + 283, cy(pair[1]), dm105c.orange, 1.7))
    }
    for (let j = 0; j < cod.length; j++) {
      const inbound = map.filter((pair) => pair[1] === j).length
      if (inbound >= 2) parts.push(dm105Txt(bx + 274, cy(j) - 11, '×' + inbound, 10.5, dm105c.red, 'end', '700'))
    }
    parts.push(dm105Txt(bx + PW / 2, by + PH - 10, verdict, 10.5, vc, 'middle', '700'))
  }
  panel(0, 0, 'INJECTIVE — NOT SURJECTIVE', ['a', 'b', 'c'], ['1', '2', '3', '4'], [[0, 0], [1, 1], [2, 2]], [3], 'distinct targets — but target 4 is unwired', dm105c.red)
  panel(1, 0, 'SURJECTIVE — NOT INJECTIVE', ['a', 'b', 'c', 'd'], ['0', '1'], [[0, 0], [1, 1], [2, 0], [3, 1]], [], 'every target hit — but inputs collide', dm105c.red)
  panel(0, 1, 'BIJECTIVE', ['a', 'b', 'c'], ['1', '2', '3'], [[0, 0], [1, 1], [2, 2]], [], 'every target exactly one arrow — the pairing', dm105c.green)
  panel(1, 1, 'NEITHER', ['a', 'b', 'c', 'd'], ['1', '2', '3'], [[0, 0], [1, 0], [2, 2], [3, 2]], [1], 'a collision AND a missed target together', dm105c.red)
  // footnotes
  parts.push(dm105Txt(380, 452, 'the arrow readings: INJECTIVE — no two arrows may land on the same target; SURJECTIVE — every target must receive at least one arrow', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 468, 'BIJECTIVE — every target exactly one arrow: the perfect pairing, the machine the inverse of section four can undo', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 484, 'the fourth panel is the honest default: a machine may fail both clauses at once — a fold and a miss, neither verdict exclusive', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 498, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the doubling machine f(x) = 2x on a five-input     */
/* window of ℤ: the evens hit, every odd target ringed as missed,     */
/* the witness 3 annotated                                             */
/* ------------------------------------------------------------------ */
const dm105F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE DOUBLING MACHINE ON ℤ — INJECTIVE, THE ODDS ALL MISSED', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 40, 'f(x) = 2x — each input lands on its double', 11, dm105c.tealInk, 'middle', '700'))
  const X = (v: number): number => 380 + v * 56
  // the input line
  parts.push(dm105Txt(380, 66, 'INPUTS — a five-integer window of the domain ℤ', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Line(60, 118, 700, 118, dm105c.green, 2))
  parts.push(dm105Head(704, 118, 1, 0, dm105c.green))
  for (const v of [-2, -1, 0, 1, 2]) {
    parts.push(dm105Dot(X(v), 118, dm105c.teal, 5.5))
    parts.push(dm105Txt(X(v), 102, `${v}`.replace('-', '−'), 11, dm105c.ink, 'middle', '700'))
  }
  // the arrows down to the outputs
  for (const v of [-2, -1, 0, 1, 2]) {
    parts.push(dm105Arrow(X(v), 126, X(2 * v), 234, dm105c.orange, 1.7))
  }
  // the output line
  parts.push(dm105Txt(380, 226, 'OUTPUTS — the codomain ℤ, evens and odds alike', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Line(60, 242, 700, 242, dm105c.green, 2))
  parts.push(dm105Head(704, 242, 1, 0, dm105c.green))
  for (const v of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) {
    const even = v % 2 === 0
    if (even) {
      parts.push(dm105Dot(X(v), 242, dm105c.orange, 5.5))
      parts.push(dm105Txt(X(v), 266, `${v}`.replace('-', '−'), 11, dm105c.ink, 'middle', '700'))
    } else {
      parts.push(dm105Circ(X(v), 242, 10, dm105c.red, 2.2, '5 4'))
      parts.push(dm105Txt(X(v), 266, `${v}`.replace('-', '−'), 11, dm105c.red, 'middle', '700'))
    }
  }
  // the witness annotation at 3
  parts.push(dm105Line(X(3), 254, X(3), 278, dm105c.red, 1.6, '4 3'))
  parts.push(dm105Txt(X(3), 294, '3 is odd — no integer x solves 2x = 3', 11, dm105c.red, 'middle', '700'))
  // the verdicts
  parts.push(dm105Txt(380, 322, 'INJECTIVE — 2a = 2b cancels to a = b: distinct inputs, distinct even outputs, the machine never folds', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 340, 'NOT SURJECTIVE — the odd targets −3, −1, 1, 3 receive no arrow: the image is the even integers alone', 11, dm105c.red, 'middle', '700'))
  // footnotes
  parts.push(dm105Txt(380, 366, 'the arrow pattern never folds: five inputs, five distinct outputs — but the codomain has nine elements and only five are hit', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 382, 'one missed target is a witness: surjectivity fails at 3, hence at every odd integer — the image is the evens, a proper subset of ℤ', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 398, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the composition pipeline at x = 3: both orders    */
/* wired, f then g against g then f, the badges 16 and 10             */
/* ------------------------------------------------------------------ */
const dm105F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE SERIES MACHINE AT x = 3 — BOTH ORDERS, TWO ANSWERS', 13, dm105c.ink, 'middle', '700'))
  const chip = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(dm105Chip(x, y, 64, 34, s, hot ? dm105c.amber : dm105c.teal, hot ? 0.3 : 0.16, hot ? dm105c.amber : dm105c.tealInk, 14))
  }
  // order one: g∘f — f first
  parts.push(dm105Txt(380, 54, 'ORDER ONE — g∘f : f runs FIRST (read the symbol right to left), its output feeds g', 11, dm105c.tealInk, 'middle', '700'))
  chip(140, 96, '3', false)
  chip(380, 96, '4', false)
  chip(616, 96, '16', true)
  parts.push(dm105Arrow(176, 96, 344, 96, dm105c.orange, 2.2))
  parts.push(dm105Txt(258, 82, 'f : +1', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(414, 96, 580, 96, dm105c.orange, 2.2))
  parts.push(dm105Txt(498, 82, 'g : square', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(380, 140, '(g∘f)(3) = g(3 + 1) = g(4) = 4² = 16', 12.5, dm105c.ink, 'middle', '700'))
  // order two: f∘g — g first
  parts.push(dm105Txt(380, 178, 'ORDER TWO — f∘g : g runs FIRST, its output feeds f', 11, dm105c.tealInk, 'middle', '700'))
  chip(140, 218, '3', false)
  chip(380, 218, '9', false)
  chip(616, 218, '10', true)
  parts.push(dm105Arrow(176, 218, 344, 218, dm105c.teal, 2.2))
  parts.push(dm105Txt(258, 204, 'g : square', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Arrow(414, 218, 580, 218, dm105c.teal, 2.2))
  parts.push(dm105Txt(498, 204, 'f : +1', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 262, '(f∘g)(3) = f(3²) = f(9) = 9 + 1 = 10', 12.5, dm105c.ink, 'middle', '700'))
  // the badges and the verdict
  parts.push(dm105Badge(700, 96, '16', dm105c.amber))
  parts.push(dm105Badge(700, 218, '10', dm105c.red))
  parts.push(dm105Txt(380, 300, '16 ≠ 10 — THE ORDER IS PART OF THE MACHINE: COMPOSITION IS NOT COMMUTATIVE', 12.5, dm105c.red, 'middle', '700'))
  parts.push(dm105Txt(380, 324, 'the same two machines and the same input, differing only in wiring order — the 16-versus-10 register is the priced examination trap', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 340, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — associativity: the chain 2 → 3 → 9 → 27 under     */
/* both bracketings, (h∘g)∘f and h∘(g∘f), both landing at 27          */
/* ------------------------------------------------------------------ */
const dm105F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'ASSOCIATIVITY — ONE CHAIN, BOTH BRACKETINGS, 27 = 27', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 40, 'f(x) = x + 1, g(x) = x², h(x) = 3x — the input 2 runs the chain f, then g, then h', 11, dm105c.tealInk, 'middle', '700'))
  const chip = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(dm105Chip(x, y, 56, 34, s, hot ? dm105c.amber : dm105c.teal, hot ? 0.3 : 0.16, hot ? dm105c.amber : dm105c.tealInk, 14))
  }
  chip(104, 96, '2', false)
  chip(290, 96, '3', false)
  chip(476, 96, '9', false)
  chip(648, 96, '27', true)
  parts.push(dm105Arrow(136, 96, 258, 96, dm105c.orange, 2.2))
  parts.push(dm105Halo(196, 80, 'f : +1', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(322, 96, 444, 96, dm105c.orange, 2.2))
  parts.push(dm105Halo(382, 80, 'g : square', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(508, 96, 616, 96, dm105c.orange, 2.2))
  parts.push(dm105Halo(566, 80, 'h : ×3', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Badge(700, 96, '27', dm105c.amber))
  // brackets below the chain
  const bracket = (x1: number, x2: number, y: number, color: string): void => {
    parts.push(dm105Line(x1, y - 9, x1, y, color, 2))
    parts.push(dm105Line(x1, y, x2, y, color, 2))
    parts.push(dm105Line(x2, y, x2, y - 9, color, 2))
  }
  bracket(322, 616, 136, dm105c.teal)
  parts.push(dm105Txt(380, 156, '(h∘g)∘f — bracket the LAST two: (h∘g)(f(2)) = (h∘g)(3) = h(9) = 27', 11, dm105c.tealInk, 'middle', '700'))
  bracket(136, 444, 196, dm105c.teal)
  parts.push(dm105Txt(380, 216, 'h∘(g∘f) — bracket the FIRST two: h((g∘f)(2)) = h(g(3)) = h(9) = 27', 11, dm105c.tealInk, 'middle', '700'))
  // verdict
  parts.push(dm105Txt(380, 252, 'both bracketings land at 27 — the bracket may move, the chain cannot tell', 12, dm105c.amber, 'middle', '700'))
  // footnote
  parts.push(dm105Txt(380, 280, 'composition is associative: (h∘g)∘f = h∘(g∘f) — brackets are commentary, the chain is the machine', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 296, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the inverse undo: x + 3 against x − 3 as          */
/* opposing arrows on a number line; the register 5x + 15 against     */
/* (x − 15)/5 crossing at 55 ↔ 8                                      */
/* ------------------------------------------------------------------ */
const dm105F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE UNDO — ROUND TRIPS CLOSED IN BOTH DIRECTIONS', 13, dm105c.ink, 'middle', '700'))
  // left panel: the shift machine undone on a number line
  parts.push(dm105Rect(24, 34, 352, 252, dm105c.panel, 0.45, dm105c.sep, 1.5))
  parts.push(dm105Txt(200, 56, 'the shift undone: f(x) = x + 3, f⁻¹(x) = x − 3', 11, dm105c.tealInk, 'middle', '700'))
  const LX = (v: number): number => 68 + (v - 4) * 76
  parts.push(dm105Line(52, 150, 340, 150, dm105c.green, 2))
  parts.push(dm105Head(344, 150, 1, 0, dm105c.green))
  for (const v of [4, 5, 6, 7]) {
    parts.push(dm105Line(LX(v), 150, LX(v), 156, dm105c.faint, 1.5))
    parts.push(dm105Txt(LX(v), 172, `${v}`, 10.5, dm105c.mid, 'middle'))
  }
  parts.push(dm105Dot(LX(4), 150, dm105c.orange, 6))
  parts.push(dm105Dot(LX(7), 150, dm105c.orange, 6))
  parts.push(dm105Arrow(78, 126, 286, 126, dm105c.orange, 2))
  parts.push(dm105Halo(182, 114, 'f : +3', 11, dm105c.orange, 'middle', '700'))
  parts.push(dm105Arrow(286, 194, 78, 194, dm105c.teal, 2))
  parts.push(dm105Halo(182, 214, 'f⁻¹ : −3', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(200, 244, 'the round trip 4 ↦ 7 ↦ 4 returns the input', 10.5, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(200, 264, '— the undo closes', 10.5, dm105c.ink, 'middle', '700'))
  // right panel: the socks-and-shoes register undone
  parts.push(dm105Rect(384, 34, 352, 252, dm105c.panel2, 0.45, dm105c.sep, 1.5))
  parts.push(dm105Txt(560, 56, 'the register undone: g∘f = 5x + 15, (g∘f)⁻¹ = (x − 15)/5', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Chip(448, 150, 64, 36, '8', dm105c.teal, 0.16, dm105c.tealInk, 15))
  parts.push(dm105Chip(668, 150, 64, 36, '55', dm105c.amber, 0.3, dm105c.amber, 15))
  parts.push(dm105Arrow(484, 122, 632, 122, dm105c.orange, 2))
  parts.push(dm105Halo(558, 110, 'g∘f : 5x + 15', 11, dm105c.orange, 'middle', '700'))
  parts.push(dm105Arrow(632, 178, 484, 178, dm105c.teal, 2))
  parts.push(dm105Halo(558, 198, '(g∘f)⁻¹ : (x − 15)/5', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(560, 232, 'at 55: 55/5 − 3 = 8 — the undo returns 8', 11, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(560, 254, 'and forward again: 5·8 + 15 = 55 — the loop closes', 10.5, dm105c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm105Txt(380, 312, 'an inverse must close the loop in BOTH directions — f⁻¹(f(x)) = x and f(f⁻¹(y)) = y — one direction alone is not enough', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 328, 'only bijections can be undone — the existence law of section four, drawn here as the closed loop', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 344, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — socks and shoes: forward f then g, backward g⁻¹   */
/* then f⁻¹ — the order of the undo reverses                          */
/* ------------------------------------------------------------------ */
const dm105F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'SOCKS AND SHOES — THE UNDO REVERSES THE ORDER', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 40, 'dress: socks f(x) = x + 3 first, then shoes g(x) = 5x — undress: shoes off first', 11, dm105c.tealInk, 'middle', '700'))
  // forward row
  parts.push(dm105Txt(380, 68, 'FORWARD — g∘f : the machine 5x + 15', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Chip(150, 104, 64, 34, '8', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(380, 104, 64, 34, '11', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(610, 104, 64, 34, '55', dm105c.amber, 0.3, dm105c.amber, 14))
  parts.push(dm105Arrow(186, 104, 344, 104, dm105c.orange, 2.2))
  parts.push(dm105Halo(265, 90, 'f : +3 — socks on', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Arrow(416, 104, 574, 104, dm105c.orange, 2.2))
  parts.push(dm105Halo(495, 90, 'g : ×5 — shoes on', 10.5, dm105c.mid, 'middle', '700'))
  // the reversal annotation
  parts.push(dm105Txt(380, 152, 'the order REVERSES — the last machine on is the first machine off', 11.5, dm105c.red, 'middle', '700'))
  parts.push(dm105Arrow(380, 164, 380, 194, dm105c.red, 2, '6 4'))
  // backward row
  parts.push(dm105Txt(380, 220, 'BACKWARD — (g∘f)⁻¹ = f⁻¹∘g⁻¹ : the machine (x − 15)/5', 11, dm105c.mid, 'middle', '700'))
  parts.push(dm105Chip(150, 256, 64, 34, '55', dm105c.amber, 0.3, dm105c.amber, 14))
  parts.push(dm105Chip(380, 256, 64, 34, '11', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(610, 256, 64, 34, '8', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Arrow(344, 256, 186, 256, dm105c.teal, 2.2))
  parts.push(dm105Halo(265, 242, 'g⁻¹ : ÷5 — shoes off FIRST', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Arrow(574, 256, 416, 256, dm105c.teal, 2.2))
  parts.push(dm105Halo(495, 242, 'f⁻¹ : −3 — socks off LAST', 10.5, dm105c.tealInk, 'middle', '700'))
  // register lines
  parts.push(dm105Txt(380, 296, '55/5 − 3 = 8 — shoes off (55/5 = 11), then socks off (11 − 3 = 8)', 11, dm105c.ink, 'middle', '700'))
  parts.push(dm105Txt(380, 316, 'the round trip 8 ↦ 55 ↦ 8 — and forward: 5·8 + 15 = 55', 11, dm105c.tealInk, 'middle', '700'))
  // footnote
  parts.push(dm105Txt(380, 344, 'the wrong order prices itself: (55 − 3)/5 = 10.4 — not even an integer; the right order gives 55/5 − 3 = 8', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 360, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the bijection check on f(x) = x + 1: both     */
/* clauses run in panels, then the undo as opposing arrows            */
/* ------------------------------------------------------------------ */
const dm105S1 = (): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'S1 — THE BIJECTION CHECK ON f(x) = x + 1, BOTH CLAUSES RUN', 13, dm105c.ink, 'middle', '700'))
  parts.push(dm105Rect(30, 34, 700, 104, dm105c.panel, 0.5, dm105c.sep, 1.5))
  parts.push(dm105Txt(380, 56, 'THE INJECTIVITY CHECK — no two inputs share an output', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 80, 'assume f(a) = f(b) — that is, a + 1 = b + 1 — and cancel the 1 on both sides: a = b', 11, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 104, 'the fold is impossible: INJECTIVE', 11.5, dm105c.green, 'middle', '700'))
  parts.push(dm105Rect(30, 152, 700, 104, dm105c.panel2, 0.5, dm105c.sep, 1.5))
  parts.push(dm105Txt(380, 174, 'THE SURJECTIVITY CHECK — every target is hit, by exhibit', 11, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 198, 'take any target y in ℤ — the input x = y − 1 reaches it: f(y − 1) = (y − 1) + 1 = y', 11, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 222, 'the equation was solvable in ℤ: SURJECTIVE', 11.5, dm105c.green, 'middle', '700'))
  // the undo strip: opposing arrows between 3 and 4
  parts.push(dm105Chip(300, 306, 56, 34, '3', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Chip(460, 306, 56, 34, '4', dm105c.amber, 0.3, dm105c.amber, 14))
  parts.push(dm105Arrow(332, 290, 428, 290, dm105c.orange, 2))
  parts.push(dm105Halo(380, 280, 'f : +1', 10.5, dm105c.orange, 'middle', '700'))
  parts.push(dm105Arrow(428, 322, 332, 322, dm105c.teal, 2))
  parts.push(dm105Halo(380, 342, 'f⁻¹ : −1', 10.5, dm105c.tealInk, 'middle', '700'))
  parts.push(dm105Txt(380, 372, 'f⁻¹(x) = x − 1 — the loop closes at every integer: (x + 1) − 1 = x and (y − 1) + 1 = y', 11.5, dm105c.amber, 'middle', '700'))
  parts.push(dm105Txt(380, 396, 'bijective = both clauses — injectivity makes the undo single-valued, surjectivity makes it total: a function, read backwards', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 410, 'The bijection check on f of x equals x plus one: injectivity by cancellation, surjectivity by exhibit, and the undo x minus one drawn as opposing arrows', 'Two panels and a strip. The amber panel runs the injectivity check: a plus one equals b plus one cancels to a equals b. The orange panel runs the surjectivity check: the input y minus one reaches any target y. Below, chips 3 and 4 are joined by an orange forward arrow labelled plus one and a teal backward arrow labelled minus one, with the verdict that the inverse is x minus one and that bijective means both clauses.', parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the counting census as register cards: the 64, the  */
/* 60 and the 6, each drawn as one dot per machine                    */
/* ------------------------------------------------------------------ */
const dm105F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE COUNTING CENSUS — THREE REGISTERS, THREE LAWS', 13, dm105c.ink, 'middle', '700'))
  const card = (
    bx: number, name: string, sub: string, formula: string, value: string,
    cols: number, rows: number, note: string,
  ): void => {
    parts.push(dm105Rect(bx, 34, 216, 314, dm105c.white, 1, dm105c.sep, 1.5))
    parts.push(dm105Txt(bx + 108, 56, name, 11.5, dm105c.tealInk, 'middle', '700'))
    parts.push(dm105Txt(bx + 108, 74, sub, 10.5, dm105c.mid, 'middle', '700'))
    parts.push(dm105Txt(bx + 108, 96, formula, 11.5, dm105c.ink, 'middle', '700'))
    parts.push(dm105Badge(bx + 108, 134, value, dm105c.amber))
    const gx = bx + 108 - ((cols - 1) * 13) / 2
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        parts.push(dm105Dot(gx + c * 13, 176 + r * 13, dm105c.teal, 2.6))
      }
    }
    parts.push(dm105Txt(bx + 108, 176 + (rows - 1) * 13 + 36, note, 10, dm105c.tealInk, 'middle'))
  }
  card(24, 'ALL FUNCTIONS', '3-set → 4-set', 'the law: nᵐ = 4³', '64', 8, 8, 'each of 3 inputs picks among 4 targets')
  card(272, 'INJECTIONS', '3-set → 5-set', 'the law: 5·4·3 = 5!/2!', '60', 10, 6, 'targets burn as they are used')
  card(520, 'BIJECTIONS', 'of a 3-set', 'the law: n! = 3!', '6', 6, 1, 'the six permutations — Figure F8')
  // footnotes
  parts.push(dm105Txt(380, 372, 'three censuses, one shape — choices that MULTIPLY: nᵐ every machine, the falling chain the no-reuse ones, n! the perfect pairings', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 388, 'the registers: 4³ = 64 machines 3-set → 4-set; 5·4·3 = 60 = 5!/2! injections 3-set → 5-set; 3! = 6 bijections of a 3-set', 10.5, dm105c.ink, 'middle'))
  parts.push(dm105Txt(380, 404, 'every dot is a machine — drawn by code from the arithmetic, never the other way round', 10.5, dm105c.tealInk, 'middle'))
  return dm105Svg(760, 420, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the permutation lattice: the six bijections of    */
/* {1, 2, 3} as swap-coloured edges down from the identity 123         */
/* ------------------------------------------------------------------ */
const dm105F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'THE PERMUTATION LATTICE — THE SIX BIJECTIONS OF {1, 2, 3}', 13, dm105c.ink, 'middle', '700'))
  const node = (x: number, y: number, s: string, hot: boolean): void => {
    parts.push(dm105Chip(x, y, 52, 28, s, hot ? dm105c.amber : dm105c.teal, hot ? 0.3 : 0.16, hot ? dm105c.amber : dm105c.tealInk, 12.5))
  }
  // level labels
  parts.push(dm105Txt(44, 68, 'level 0 — the identity', 9.5, dm105c.mid, 'start', '700'))
  parts.push(dm105Txt(44, 164, 'level 1 — one swap away', 8.0, dm105c.mid, 'start', '700'))
  parts.push(dm105Txt(44, 272, 'level 2 — two swaps away', 9.5, dm105c.mid, 'start', '700'))
  // nodes
  node(380, 64, '123', true)
  node(170, 160, '132', false)
  node(380, 160, '213', false)
  node(590, 160, '321', false)
  node(275, 268, '312', false)
  node(485, 268, '231', false)
  // edges, coloured by the swap they perform
  parts.push(dm105Line(356, 76, 182, 144, dm105c.orange, 2)) // 123 -> 132 : swap 2,3
  parts.push(dm105Line(380, 78, 380, 146, dm105c.teal, 2)) // 123 -> 213 : swap 1,2
  parts.push(dm105Line(404, 76, 578, 144, dm105c.red, 2)) // 123 -> 321 : swap 1,3
  parts.push(dm105Line(182, 174, 252, 254, dm105c.teal, 2)) // 132 -> 312 : swap 1,2
  parts.push(dm105Line(392, 174, 470, 254, dm105c.orange, 2)) // 213 -> 231 : swap 2,3
  parts.push(dm105Line(566, 174, 312, 250, dm105c.orange, 2)) // 321 -> 312 : swap 2,3
  parts.push(dm105Line(578, 174, 498, 254, dm105c.teal, 2)) // 321 -> 231 : swap 1,2
  // legend
  parts.push(dm105Line(140, 316, 168, 316, dm105c.teal, 2.5))
  parts.push(dm105Txt(176, 320, 'swap 1,2', 10, dm105c.tealInk, 'start', '700'))
  parts.push(dm105Line(250, 316, 278, 316, dm105c.orange, 2.5))
  parts.push(dm105Txt(286, 320, 'swap 2,3', 10, dm105c.ink, 'start', '700'))
  parts.push(dm105Line(360, 316, 388, 316, dm105c.red, 2.5))
  parts.push(dm105Txt(396, 320, 'swap 1,3', 10, dm105c.red, 'start', '700'))
  // verdict
  parts.push(dm105Txt(360, 350, '3·2·1 = 3! = 6 bijections — 123, 132, 213, 231, 312, 321, each exactly once', 11.5, dm105c.amber, 'middle', '700'))
  parts.push(dm105Badge(692, 348, '6', dm105c.amber))
  // footnote
  parts.push(dm105Txt(380, 378, 'each edge swaps two positions; the identity at the top, two swaps reach the bottom — the census 3! = 6 made a lattice', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the injection census 5·4·3 = 60 as three     */
/* choice stages, the burned targets ringed                           */
/* ------------------------------------------------------------------ */
const dm105S2 = (): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'S2 — THE INJECTION CENSUS 5·4·3 = 60, STAGE BY STAGE', 13, dm105c.ink, 'middle', '700'))
  const stage = (bx: number, name: string, burned: number, ways: string): void => {
    parts.push(dm105Rect(bx, 36, 213, 224, dm105c.white, 1, dm105c.sep, 1.5))
    parts.push(dm105Txt(bx + 106, 56, name, 11, dm105c.tealInk, 'middle', '700'))
    for (let t = 0; t < 5; t++) {
      const yy = 84 + t * 30
      if (t < burned) {
        parts.push(dm105Circ(bx + 88, yy, 10, dm105c.red, 2, '5 4'))
        parts.push(dm105Txt(bx + 116, yy + 4, `target ${t + 1} — burned`, 10, dm105c.red, 'start', '700'))
      } else {
        parts.push(dm105Dot(bx + 88, yy, dm105c.teal, 5.5))
        parts.push(dm105Txt(bx + 116, yy + 4, `target ${t + 1} — open`, 10, dm105c.ink, 'start', '700'))
      }
    }
    parts.push(dm105Txt(bx + 106, 244, ways, 13, dm105c.amber, 'middle', '700'))
  }
  stage(24, 'INPUT a — picks first', 0, '5 ways')
  stage(273, 'INPUT b — picks second', 1, '4 ways — one target burned')
  stage(523, 'INPUT c — picks third', 2, '3 ways — two burned')
  // the product strip
  parts.push(dm105Chip(230, 300, 44, 32, '5', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Txt(266, 305, '×', 14, dm105c.ink, 'middle', '700'))
  parts.push(dm105Chip(302, 300, 44, 32, '4', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Txt(338, 305, '×', 14, dm105c.ink, 'middle', '700'))
  parts.push(dm105Chip(374, 300, 44, 32, '3', dm105c.teal, 0.16, dm105c.tealInk, 14))
  parts.push(dm105Txt(410, 305, '=', 14, dm105c.ink, 'middle', '700'))
  parts.push(dm105Badge(456, 300, '60', dm105c.amber))
  parts.push(dm105Txt(560, 305, '= 5!/2! = 120/2', 13, dm105c.ink, 'middle', '700'))
  // footnote
  parts.push(dm105Txt(380, 348, 'the falling chain: each choice burns a target (shown worst case); the product 5·4·3 = 60 counts the injective machines into a 5-set', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 368, 'The injection census 5 times 4 times 3 equals 60 drawn as three choice stages, each burned target ringed, with the product strip and the factorial form 5! over 2! below', 'Three panels, one per input. Each panel lists five targets as dots; the second panel rings the first target in red as burned, the third rings the first two. Counts read 5 ways, 4 ways and 3 ways. Below, chips 5, 4 and 3 multiply to an amber badge 60, with the factorial form 5! over 2! equals 120 over 2 beside it, and a footnote on the falling chain.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the bijection census 3! = 6 as a choice      */
/* table: first element 3 ways, second 2, third 1, the six registers   */
/* ------------------------------------------------------------------ */
const dm105S3 = (): string => {
  const parts: string[] = []
  parts.push(dm105Txt(380, 18, 'S3 — THE BIJECTION CENSUS 3! = 6, AS A CHOICE TABLE', 13, dm105c.ink, 'middle', '700'))
  const ROWS: number[][] = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
  parts.push(dm105Txt(150, 52, 'FIRST — 3 ways', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(310, 52, 'SECOND — 2 ways', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(470, 52, 'THIRD — 1 way', 10.5, dm105c.mid, 'middle', '700'))
  parts.push(dm105Txt(640, 52, 'the bijection', 10.5, dm105c.mid, 'middle', '700'))
  for (let i = 0; i < ROWS.length; i++) {
    const y = 78 + i * 34
    for (let j = 0; j < 3; j++) {
      parts.push(dm105Chip(150 + j * 160, y, 44, 26, `${ROWS[i][j]}`, dm105c.teal, 0.16, dm105c.tealInk, 12))
      parts.push(dm105Txt(150 + j * 160 + 22, y, '·', 12, dm105c.mid, 'middle', '700'))
    }
    parts.push(dm105Txt(555, y + 4, '↦', 12, dm105c.orange, 'middle', '700'))
    parts.push(dm105Chip(640, y, 64, 26, `${ROWS[i][0]}${ROWS[i][1]}${ROWS[i][2]}`, dm105c.amber, 0.3, dm105c.amber, 12))
  }
  // verdict
  parts.push(dm105Txt(356, 296, '3 × 2 × 1 = 3! = 6 — every arrangement exactly once', 12, dm105c.amber, 'middle', '700'))
  parts.push(dm105Badge(700, 294, '6', dm105c.amber))
  // footnote
  parts.push(dm105Txt(380, 326, 'the falling chain runs to the floor when the sizes match: 3·2·1 = 3!; the six registers are the permutations of Figure F8', 10.5, dm105c.ink, 'middle'))
  return dm105Svg(760, 346, 'The bijection census 3 factorial equals 6 as a choice table: three columns for the three positions, six rows listing the permutations 123 through 321', 'A table figure with headers first three ways, second two ways, third one way. Six rows show choice chips reading 1 then 2 then 3, 1 then 3 then 2, 2 then 1 then 3, 2 then 3 then 1, 3 then 1 then 2, and 3 then 2 then 1, each row ending in an amber chip naming the permutation 123, 132, 213, 231, 312 or 321. An amber badge 6 and a verdict state 3 times 2 times 1 equals 3 factorial equals 6.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.5 — the machine census, counted      */
/* ------------------------------------------------------------------ */
export const lessonDm105: Lesson = {
  id: 'dm-surjections-injections-inverses-and-composition',
  number: '1.5',
  title: 'Surjections, Injections, Inverses and Composition',
  concepts: [
    'injective functions',
    'surjective functions',
    'bijections',
    'composition of functions',
    'inverse functions',
    'the counting census of functions',
    'the pigeonhole counting law',
  ],
  objectives: [
    'Define injective, surjective and bijective functions from the formal clauses and the arrow readings, and classify the pinned machines: f(x) = 2x on ℤ, the parity map on {1, …, 6}, and f(x) = x + 1',
    'Argue the three finite cardinality laws from the pigeonhole counting law, running the pinned bounds ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4, and state same size by bijection as the honest definition of equal size',
    'Compose functions in series, evaluate the pinned witnesses g∘f(3) = 16 against f∘g(3) = 10, verify associativity on the chain 2 → 3 → 9 → 27, and price the order trap',
    'State and prove the inverse existence law in both directions, verify the undo witnesses, and run the socks-and-shoes law (g∘f)⁻¹ = f⁻¹∘g⁻¹ on the register 5x + 15 at 55 ↔ 8',
    'Count the machine census — nᵐ functions, the falling chain n(n−1)⋯(n−m+1) injections, n! bijections — at the pinned registers 64, 60 and 6, and enumerate a full census by algorithm',
    'Read the computer-science doorstep: mod as the surjection machine at 17 mod 5 = 2, hashing and the pigeonhole bound as census facts, and the GATE CS register this lesson trains',
  ],
  prerequisites: [
    'dm-sets-functions-and-sequences-at-work',
    'aa-one-one-and-onto-classifying-the-machines',
    'aa-composition-machines-in-series',
    'aa-inverse-functions-the-machine-undone',
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the fold and the counting grid                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Advanced Algebra taught you the words already. One-to-One and Onto: Classifying the Machines installed the classification — some machines fold two inputs onto one output, some leave targets unwired, some do neither wrong; Composition Machines in Series wired machines output-to-input and ran the chain; Inverse Functions: The Machine Undone asked when a machine can be run backwards, and answered with the undo. This lesson folds that vocabulary in — recalled by lesson name, never re-taught — and puts it on the counting grid, where discrete mathematics makes it earn its keep. The questions change register: from IS THIS MACHINE INJECTIVE? to HOW MANY INJECTIVE MACHINES ARE THERE?, from CAN THIS MACHINE BE UNDONE? to WHICH PAIRS OF SETS ADMIT AN UNDOABLE MACHINE AT ALL? The answers are censuses — 64, 60, 6 — computed by the chapter pin engine before a word of this prose existed, and every figure below is drawn by code from that arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the machine census recalled and sharpened: the formal clauses for injective, surjective and bijective, the arrow readings, and the three pinned witnesses — f(x) = 2x on ℤ injective but not surjective, the parity map {1, …, 6} → {0, 1} surjective but not injective, and f(x) = x + 1 on ℤ bijective. Second, the finite cardinality laws: an injection from an m-set to an n-set needs m ≤ n, a surjection needs m ≥ n, a bijection needs m = n — all three argued from the pigeonhole counting law, at ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4. Third, composition: the series machine formal, the 16-versus-10 witness priced, associativity checked at 27 = 27. Fourth, inverses: the existence law — an inverse exists if and only if the machine is bijective, both directions argued — and the socks-and-shoes register 5x + 15 undone by (x − 15)/5, checked at 55 and 8. Fifth, the counting census: nᵐ functions, the falling chain for injections, n! bijections, the six permutations listed, and an algorithm that enumerates a whole census. Sixth, the computer-science doorstep: mod as the surjection machine at 17 mod 5 = 2, hashing as the census in costume, and the examination register this lesson trains.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the machine census, recalled and sharpened                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Machine Census, Recalled and Sharpened' },
    {
      kind: 'para',
      text: 'Recall the machine from Sets, Functions and Sequences at Work: a function f : A → B is a machine that accepts each element of the domain A and returns exactly one element of the codomain B — total on its inputs, single-valued in its outputs, no exceptions in either direction. What 1.3 never asked is what the arrows DO to the sets on either side, and that question is the whole of this lesson. Every input throws exactly one arrow into the codomain; two questions about the arrow cloud classify the machine. May two arrows land on the same target? Must every target receive one? The Advanced Algebra classification named the four answers; discrete mathematics counts them — and to count honestly, the definitions must be statute-grade first. Three clauses, then the witnesses.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Injective functions',
      text: 'A function f : A → B is said to be injective if f(a) = f(a′) always forces a = a′ — that is, if no two distinct inputs of A are ever sent to the same output in B. Thus an injective machine never folds: distinct inputs always receive distinct outputs, and each element of B is used AT MOST once as a value. The arrow reading: no two arrows may land on the same target. The working test: assume f(a) = f(a′), cancel everything cancellable, and check that a = a′ follows — the equation must have no solutions with a ≠ a′.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Surjective functions',
      text: 'A function f : A → B is said to be surjective if for every b in B there exists an a in A with f(a) = b — that is, if every element of the codomain actually occurs as an output. Thus a surjective machine covers its declared target: nothing in B is left unwired, and each element of B is used AT LEAST once as a value. The arrow reading: every target receives at least one arrow. The working test: take an arbitrary b in B and exhibit an a that maps to it — solve f(a) = b and watch whether the solution stays inside the domain.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bijections',
      text: 'A function f : A → B is said to be bijective if it is injective and surjective at once. Thus a bijective machine PAIRS the two sets: each element of B is used EXACTLY once as a value, so the arrows constitute a one-to-one correspondence — every input wired to its own target, every target wired from its own input. The arrow reading: every target receives exactly one arrow. A bijection from a set to itself is called a permutation of that set — a word the counting census of section five will put numbers on, six of them for a three-element set.',
    },
    {
      kind: 'figure',
      caption: 'The arrow census, four machines drawn and four verdicts forced. Each panel wires a domain (left, teal dots) into a codomain (right, ringed targets) with orange arrows. Top left: three inputs into four targets, arrows landing one per target — injective — but target 4 wears the dashed red ring of the unwired: not surjective. Top right: four inputs into two targets, both targets hit — surjective — with ×2 collision marks stamped above each: not injective. Bottom left: three into three, every target exactly one arrow: bijective, the perfect pairing. Bottom right: four into three with a collision and a miss together: neither. The footnotes carry the arrow readings: injective forbids arrows landing together, surjective forbids targets left unwired, bijective demands exactly one arrow per target — and the fourth panel is the honest default, both faults at once.',
      svg: dm105F1(
        'The arrow census: four function machines drawn as arrow panels — injective not surjective, surjective not injective, bijective, and neither',
        'Four panels in a two by two grid. Each panel shows input dots on the left wired by orange arrows to ringed targets on the right. Top left: three inputs each on their own target among four, target 4 dashed in red as unwired. Top right: four inputs into two targets, both hit, with red collision marks times two on each target. Bottom left: three inputs into three targets, one arrow each — the perfect pairing. Bottom right: four inputs into three targets with two arrows on target 1, two on target 3, and target 2 unwired. Footnotes state the three arrow readings and that the fourth panel fails both clauses at once.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the pinned dissection — three machines, each passing or failing its clauses, every number computed before the prose. Take f : ℤ → ℤ, f(x) = 2x, the doubling machine. INJECTIVE: assume f(a) = f(b) — that is, 2a = 2b — and cancel the 2 to conclude a = b; distinct inputs always land on distinct outputs, so the machine never folds. NOT SURJECTIVE: the target 3 is odd, and no integer x satisfies 2x = 3 — the equation’s solution x = 3/2 is rational, not integer, so it lives outside the domain and the target is unreachable. One unwired target is a witness, and the witness generalizes: −3, −1, 1, 3 — every odd integer — is missed, because the image of the doubling machine is the set of even integers alone, a proper subset of the declared codomain ℤ. Figure F2 draws the machine on a five-input window with every missed odd ringed.',
    },
    {
      kind: 'figure',
      caption: 'The doubling machine on a five-integer window, drawn input line to output line. Five inputs −2, −1, 0, 1, 2 (teal dots on the top line) throw their five arrows onto the even outputs −4, −2, 0, 2, 4 (orange dots on the bottom line) — distinct inputs onto distinct outputs, the injective shape made visible. The odd targets −3, −1, 1, 3 wear dashed red rings: no arrow lands on any of them, and the target 3 carries the witness sentence beneath — 3 is odd, and no integer x solves 2x = 3. The verdict lines stamp both clauses, and the footnotes price the asymmetry: five of nine codomain elements are hit, the image is the evens alone, and a single missed target suffices to fail the whole clause.',
      svg: dm105F2(
        'The doubling machine f of x equals 2x on a five-integer window: inputs on the top line, even outputs hit and odd targets missed on the bottom line',
        'Two horizontal green number lines. The top line has teal dots at −2, −1, 0, 1 and 2; orange arrows descend from each to the bottom line, landing on orange dots at −4, −2, 0, 2 and 4. The odd positions −3, −1, 1 and 3 on the bottom line carry dashed red rings with red labels, and a red annotation under the 3 states that no integer x solves 2x = 3. Verdict lines state that the machine is injective by cancellation but not surjective, the image being the even integers alone.',
      ),
    },
    {
      kind: 'para',
      text: 'Take the parity map p : {1, …, 6} → {0, 1}, p(x) = x mod 2 — the remainder when x is divided by 2, division with rest as Arithmetic and Number Systems built it. The roster runs p(1) = 1, p(2) = 0, p(3) = 1, p(4) = 0, p(5) = 1, p(6) = 0. SURJECTIVE: both targets occur as values — p(1) = 1 and p(2) = 0 — so nothing in the codomain is unwired. NOT INJECTIVE: p(1) = p(3) = 1 while 1 ≠ 3, and six arrows into two targets must double up somewhere — the collision is not bad luck but arithmetic, the pigeonhole counting law of the next section arriving one section early. The parity map is also the first computer-science machine of the lesson, the mod machine in its smallest costume; section six meets its bigger sibling at 17 mod 5 = 2 and finds hashing on the doorstep.',
    },
    {
      kind: 'para',
      text: 'Take f : ℤ → ℤ, f(x) = x + 1, the shift machine. INJECTIVE: f(a) = f(b) says a + 1 = b + 1, and cancelling the 1 gives a = b. SURJECTIVE: take any target y in ℤ and exhibit the input that reaches it — x = y − 1, since f(y − 1) = (y − 1) + 1 = y. Both clauses pass, so the machine is BIJECTIVE — and notice what the surjectivity check did that the doubling machine’s check could not: it SOLVED for the input, and the solution stayed inside ℤ because subtraction by 1 is as available in ℤ as addition by 1. That solvability is the undo in embryo — shift by 1 forward, shift by 1 back, f⁻¹(x) = x − 1 — and section four turns the embryo into a theorem proved in both directions.',
    },
    {
      kind: 'table',
      caption: 'The four-way classification census — every machine is exactly one of four things, and the four witnesses cover all four verdicts. Read the middle columns as the two arrow questions: may two arrows land together (injective says no), must every target be hit (surjective says yes). The fourth row, the squaring machine, fails both clauses at once — the fold 2² = (−2)² = 4 kills injectivity, the missed target 3 kills surjectivity — the NEITHER verdict that the fourth panel of Figure F1 draws.',
      head: ['machine', 'injective — arrows never land together?', 'surjective — every target hit?', 'verdict'],
      rows: [
        ['f(x) = 2x on ℤ', 'yes — 2a = 2b cancels to a = b', 'no — the odd target 3 is missed: 2x = 3 has no integer solution', 'injective, not surjective'],
        ['parity {1, …, 6} → {0, 1}', 'no — p(1) = p(3) = 1 with 1 ≠ 3', 'yes — p(1) = 1 and p(2) = 0, both values occur', 'surjective, not injective'],
        ['f(x) = x + 1 on ℤ', 'yes — cancel the 1', 'yes — x = y − 1 always solves', 'bijective — the perfect pairing'],
        ['f(x) = x² on ℤ', 'no — 2² = (−2)² = 4, a fold', 'no — 3 is nobody’s square', 'neither — a fold and a miss'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The codomain is part of the verdict',
      text: 'The doubling machine f(x) = 2x from ℤ to ℤ is not surjective — the target 3 is missed. The SAME formula, from ℤ to the set of even integers, IS bijective — every even target is hit, exactly once. Nothing about the arrows changed; the declared codomain changed, and with it the verdict. Surjectivity is a question about the machine AND its declared target asked together — is every element of THIS B a value? — and the examination register engineers exactly this: options that silently shrink or grow the codomain and hope you will not notice. Injectivity wears no such dependence: it asks only that arrows not land together, whatever the codomain happens to be. Price the asymmetry once, here: INJECTIVE is about the arrows alone; SURJECTIVE is about the arrows and the target together.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the three witnesses, classified by clause',
      steps: [
        'Machine f(x) = 2x on ℤ: injective — assume 2a = 2b and cancel the 2, forcing a = b, so no two inputs share an output. Not surjective — the target 3 is odd, and 2x = 3 has no integer solution (x = 3/2 is not in the domain), so the arrow census leaves 3 unwired.',
        'Machine p : {1, …, 6} → {0, 1}, p(x) = x mod 2: surjective — p(1) = 1 and p(2) = 0, so both elements of the codomain occur as values. Not injective — p(1) = p(3) = 1 with 1 ≠ 3, a collision the sizes force: six inputs, two targets.',
        'Machine f(x) = x + 1 on ℤ: bijective — injective because a + 1 = b + 1 cancels to a = b, and surjective because every target y is reached at x = y − 1, which is an integer whenever y is.',
        'Stamp the census: the three machines realize three different verdicts, and the fourth verdict (neither) already has its witness in the table — the squaring machine f(x) = x² on ℤ, which folds 2 and −2 onto 4 and misses the target 3.',
      ],
      answer: '2x on ℤ is injective but not surjective (the missed 3); the parity map is surjective but not injective (1 and 3 collide); x + 1 is bijective (both clauses pass); x² on ℤ is neither — the four-way census in four machines.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the finite cardinality laws                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Finite Cardinality Laws' },
    {
      kind: 'para',
      text: 'Fix two finite sets, |A| = m and |B| = n, and ask not WHICH machines join them but WHETHER ANY CAN. Three laws answer, and all three are consequences of a single counting principle so useful that chapter 4 devotes real ground to its depth — the pigeonhole principle proper, with its existence questions and its applications. This lesson needs only the counting law itself, the census form, stated here as a theorem and used three times in one derivation: once per law.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pigeonhole counting law',
      text: 'If p pigeons roost in q holes, where q is at least 1, then some hole holds at least ⌈p/q⌉ pigeons — where ⌈x⌉ is the ceiling of x, the least integer at or above x, met in 1.1 at ⌈2.7⌉ = 3. Thus 4 pigeons in 3 holes force some hole to hold at least ⌈4/3⌉ = 2 pigeons, and 10 pigeons in 3 holes force some hole to hold at least ⌈10/3⌉ = 4. The counting idea: if every hole held strictly fewer than the bound — at most ⌈p/q⌉ − 1 each — the whole flock would fall short of p, a contradiction with the census. The deeper forms are chapter 4’s ground, named forward; this lesson runs the census form only.',
    },
    {
      kind: 'derivation',
      title: 'The three size laws, argued from the pigeonhole counting law',
      statement: 'Claim: for finite sets with |A| = m and |B| = n — an injection A → B can exist only if m ≤ n; a surjection A → B can exist only if m ≥ n; a bijection A ↔ B can exist only if m = n.',
      steps: [
        {
          label: 'Injections need m ≤ n',
          formula: 'm > n \\;\\Longrightarrow\\; \\left\\lceil \\frac{m}{n} \\right\\rceil \\ge 2',
          explanation: 'An injective f sends its m inputs as m arrows into the n targets of B, no two arrows on one target. But if m > n then ⌈m/n⌉ ≥ 2 — some target receives at least two arrows, the pinned miniature being 4 pigeons in 3 holes with ⌈4/3⌉ = 2 — and two arrows on one target are exactly the collision that injectivity forbids. So m ≤ n is forced. Witness of failure: no injection from {1, 2, 3, 4} to {1, 2, 3} exists — 4 inputs, 3 targets, a collision guaranteed by the census.',
        },
        {
          label: 'Surjections need m ≥ n',
          formula: 'm \\text{ arrows} \\;\\text{must cover}\\; n \\text{ targets, one arrow per input}',
          explanation: 'A surjective f must land at least one arrow on EACH of the n targets. But a function sends each input to exactly one target, so the m inputs supply exactly m arrows — and one arrow cannot cover two targets. Covering n targets with m arrows forces m ≥ n. Witness: the parity map of section one is legal because 6 ≥ 2; a map {0, 1} → {1, …, 6} can never be surjective — 2 arrows cannot cover 6 targets.',
        },
        {
          label: 'Bijections need m = n',
          formula: 'm \\le n \\;\\text{ and }\\; m \\ge n \\;\\Longrightarrow\\; m = n',
          explanation: 'A bijection is injective AND surjective, so both laws bind at once, and together they clamp m = n. The converse — that m = n makes bijections POSSIBLE — is a different and deeper statement, a counting statement: section five exhibits n! of them for every n, the permutations of the set.',
        },
        {
          label: 'Run the pinned bounds',
          formula: '\\left\\lceil \\frac{4}{3} \\right\\rceil = 2, \\qquad \\left\\lceil \\frac{10}{3} \\right\\rceil = 4',
          explanation: 'The two engine-pinned registers of the law: four pigeons in three holes — some hole holds at least 2; ten pigeons in three holes — some hole holds at least 4. The first is the classic pigeonhole principle in its smallest costume; the second shows the guaranteed load GROW with crowding — the bound tracks the census, not the mere existence of a collision.',
        },
      ],
      result: 'Injections A → B exist only for m ≤ n; surjections only for m ≥ n; bijections only for m = n — all three laws forced by the pigeonhole counting law at the pinned registers ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4.',
    },
    {
      kind: 'table',
      caption: 'The size laws — what each machine demands of the sets it joins. Read the last column as the census refusing the machine, not the machine misbehaving: when the law is broken, the arithmetic itself guarantees a fault — a forced collision for the injection, an uncoverable target for the surjection. The bijection row is the pivot of the whole chapter: m = n is the gate through which every same-size argument must pass, and section five will say how many machines pass it — n!, six for a three-set.',
      head: ['the machine', 'needs', 'forced by', 'the witness that fails'],
      rows: [
        ['an injection A → B', 'm ≤ n', '⌈m/n⌉ ≥ 2 once m > n — a forced collision', '4 inputs into 3 targets: ⌈4/3⌉ = 2 arrows must meet'],
        ['a surjection A → B', 'm ≥ n', 'each of the n targets must receive an arrow', '2 inputs cannot cover 6 targets'],
        ['a bijection A ↔ B', 'm = n', 'both laws at once clamp the sizes equal', 'the 3-set ↔ 3-set pairing — and 3! = 6 of them exist'],
      ],
    },
    {
      kind: 'para',
      text: 'The bijection row earns the honest definition it has been waiting for. Two sets are said to have the SAME SIZE if some bijection joins them — finite or infinite. For finite sets the definition agrees with ordinary counting, because the size laws clamp m = n; but the definition itself never mentions counting, and that is Cantor’s door. Behind it: the even integers carry a bijection from ℤ itself — match every integer n with its double 2n, a matching that is injective (2a = 2b cancels to a = b) and, read onto the evens, surjective (every even integer is somebody’s double) — so ℤ and its proper subset of evens are the SAME SIZE, a thing no finite set can ever do with a proper subset. The rationals turn out countable, the reals strictly bigger than the integers, and the whole corridor of facts belongs to Set Theory, named forward and not entered here. What this lesson keeps is the finite discipline: same size means a bijection exists, and the counting census of section five says how many.',
    },

    /* -------------------------------------------------------------- */
    /* 3. composition                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Composition' },
    {
      kind: 'para',
      text: 'Advanced Algebra wired machines output-to-input — Composition Machines in Series ran the chain and taught the reading. This section makes the wiring statutory and prices its two governing facts. Composition is HOW machines combine; the two facts are that the combination is associative but NOT commutative — the bracket may move, the order may not — and both facts carry engine-pinned witnesses, one at 27 = 27 and one at 16 against 10.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Composition of functions',
      text: 'Let f : A → B and g : B → C be functions whose socket fits — the codomain of f inside the domain of g, so that every output of f is a legal input of g. The composition g∘f is the function from A to C defined by (g∘f)(x) = g(f(x)) for every x in A. Thus g∘f is the series machine: x enters f, the value f(x) feeds g, and g(f(x)) comes out the far end. Read the symbol RIGHT TO LEFT — the machine written nearest the input runs first: g∘f means f first, then g.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chaining law',
      text: 'The composition g∘f is defined exactly when the outputs of f fit the inputs of g — the domain of g must contain the declared codomain of f. When the chain is legal, dom(g∘f) = dom(f) and the codomain of g∘f is the codomain of g: the series machine forgets the middle set. Thus f : ℤ → ℤ and g(x) = x² chain into g∘f : ℤ → ℤ without ceremony; but a machine h whose inputs are words cannot accept f’s integer outputs at all — the socket must fit, and the examination register tests the fit as often as the arithmetic. The chaining law is why typed pipelines work: each machine declares what it accepts, and the declarations do the compatibility check before any value flows.',
    },
    {
      kind: 'figure',
      caption: 'The series machine at x = 3, both orders wired and priced. Order one, g∘f — read the symbol right to left, so f runs first: the input 3 becomes f(3) = 3 + 1 = 4, then g squares the value, g(4) = 4² = 16, the amber badge on the top row. Order two, f∘g — g runs first: g(3) = 3² = 9, then f adds 1, f(9) = 9 + 1 = 10, the red badge on the bottom row. The same two machines, the same input, two different answers: 16 against 10 — the priced witness that composition is not commutative, and the register the examination reuses as its most reliable trap.',
      svg: dm105F3(
        'The series machine at x equals 3: g after f gives 16 while f after g gives 10, two orders, two answers',
        'Two chip rows. The top row runs the value 3 through f plus one to 4, then g square to 16, with an amber badge 16 and the formula g of 3 equals 16. The bottom row runs 3 through g square to 9, then f plus one to 10, with a red badge 10 and the formula f of 3 equals 10. A red verdict states that the order is part of the machine and composition is not commutative.',
      ),
    },
    {
      kind: 'para',
      text: 'Pin the non-commutativity at once, because it is the fact most often priced in examinations. Take f(x) = x + 1 and g(x) = x² on ℤ and feed both orders the same input 3. Order one, g∘f: f runs first — f(3) = 3 + 1 = 4 — and g squares the value: g(4) = 4² = 16. Order two, f∘g: g runs first — g(3) = 3² = 9 — and f adds 1: f(9) = 9 + 1 = 10. One line each: g∘f(3) = (3 + 1)² = 16, while f∘g(3) = 3² + 1 = 10. The same two machines, the same input, two answers: 16 against 10. Composition is NOT commutative — g∘f and f∘g are simply different machines in general — and the 16-versus-10 register is the priced witness this lesson reuses in the quiz, the exercises and the exam callout alike. What IS true is subtler and more useful: the bracket may move.',
    },
    {
      kind: 'derivation',
      title: 'Associativity — the bracket may move',
      statement: 'Claim: for composable machines, (h∘g)∘f = h∘(g∘f) — the bracketing may move, and the chain runs the same. Pinned on f(x) = x + 1, g(x) = x², h(x) = 3x at the input 2: both bracketings land at 27.',
      steps: [
        {
          label: 'Run the chain 2 → 3 → 9 → 27',
          formula: 'f(2) = 3, \\qquad g(3) = 9, \\qquad h(9) = 27',
          explanation: 'f adds 1, so 2 becomes 3; g squares, so 3 becomes 9; h triples, so 9 becomes 27. The chain itself is unambiguous — one input, three machines in series, one output.',
        },
        {
          label: 'Bracket the last two',
          formula: '((h \\circ g) \\circ f)(2) = (h \\circ g)(f(2)) = (h \\circ g)(3) = h(g(3)) = h(9) = 27',
          explanation: 'Bracketing (h∘g) treats the pair g-then-h as one composite machine and runs f before it: 2 enters, f delivers 3, the composite squares then triples: 3 → 9 → 27.',
        },
        {
          label: 'Bracket the first two',
          formula: '(h \\circ (g \\circ f))(2) = h((g \\circ f)(2)) = h(g(f(2))) = h(g(3)) = h(9) = 27',
          explanation: 'Bracketing (g∘f) treats the pair f-then-g as one composite machine and runs h after it: the composite takes 2 to 9, then h triples: 9 → 27.',
        },
        {
          label: 'Agree, always',
          formula: 'h(g(f(x))) \\;\\text{ both ways, every } x',
          explanation: 'Both bracketings unwind to the same nested evaluation h(g(f(x))) — there is only one chain, and brackets only say where you point at it. The argument never used the input 2, so it holds everywhere: 27 = 27 is the pinned witness of a universal law.',
        },
      ],
      result: '(h∘g)∘f = h∘(g∘f), pinned at 27 = 27 on the chain 2 → 3 → 9 → 27 — composition is associative, and brackets may be dropped from any chain.',
    },
    {
      kind: 'figure',
      caption: 'Associativity drawn as one chain under two brackets. The chips run 2 → 3 → 9 → 27: f adds 1 (2 becomes 3), g squares (3 becomes 9), h triples (9 becomes 27), the amber badge stamping the output 27. Below the chain, two brackets: the first spans the LAST two machines — (h∘g)∘f, evaluating (h∘g)(3) = h(9) = 27; the second spans the FIRST two — h∘(g∘f), evaluating h((g∘f)(2)) = h(9) = 27. Both bracketings land at 27, and the verdict is the law: the bracket may move, the chain cannot tell — associativity lets the working mathematician write h∘g∘f with no brackets at all.',
      svg: dm105F4(
        'Associativity: the chain 2 to 3 to 9 to 27 under both bracketings, each landing at 27',
        'A chip chain 2, 3, 9, 27 joined by orange arrows labelled f plus one, g square and h times three, with an amber badge 27. Two brackets below: one spanning the last two machines labelled h after g after f, one spanning the first two labelled h after g after f the other bracketing. Both evaluation lines end at 27, and a verdict states that both bracketings land at 27 and the bracket may move.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The order is not decoration',
      text: 'The examination’s most reliable machine on this material quotes the right arithmetic in the wrong order: it offers 10 for (g∘f)(3) or 16 for (f∘g)(3), and both numbers are honest outputs of the WRONG machine. Discipline: read the composition symbol RIGHT TO LEFT — the machine nearest the input runs first — and evaluate at the input before touching any formula. (g∘f)(3) = g(f(3)) = g(3 + 1) = g(4) = 4² = 16, while (f∘g)(3) = f(g(3)) = f(3²) = f(9) = 9 + 1 = 10. No property of the individual machines rescues the wrong order — 16 ≠ 10 is the register, and the register is the answer.',
    },
    {
      kind: 'para',
      text: 'Together the two facts give series machines their algebra: FREE BRACKETS, PRICED ORDER. Associativity means the unbracketed chain h∘g∘f is meaningful — Figure F4’s chain is one machine whichever bracket you point at. Non-commutativity means the order in that chain is load-bearing — swap two machines and you have built a different machine, 16 versus 10. The next section asks the question composition sets up: when can a chain be run BACKWARDS — and the answer will price the order a second time, because running a chain backwards reverses it.',
    },

    /* -------------------------------------------------------------- */
    /* 4. inverses                                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Inverses' },
    {
      kind: 'para',
      text: 'Inverse Functions: The Machine Undone asked when a machine can be run backwards, and the answer arrived as a fact about the arrow census. This section states that fact as a theorem and proves it in BOTH directions — the only kind of proof an if-and-only-if deserves — then runs the undo on the pinned registers, including the one law every working scientist uses weekly: undoing a chain means reversing it, the socks-and-shoes law. The vocabulary first, one clause and one law.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Inverse functions',
      text: 'Let f : A → B. A function g : B → A is said to be an inverse of f if g(f(x)) = x for every x in A AND f(g(y)) = y for every y in B. Thus an inverse undoes f in both directions: run f then g and the input returns; run g then f and the target returns. When an inverse exists it is unique — two machines cannot both undo f — and it is written f⁻¹, with the round-trip laws f⁻¹∘f = id_A and f∘f⁻¹ = id_B, where id is the identity machine that changes nothing. The superscript in f⁻¹ is a label, never an exponent: it names a different machine, the undo.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The existence law',
      text: 'A function f : A → B has an inverse f⁻¹ : B → A if and only if f is bijective. Both directions carry their own argument. DIRECTION ONE — an inverse forces bijective. Suppose g = f⁻¹ exists. Injective: if f(a) = f(a′), apply f⁻¹ to both sides; the round-trip laws give f⁻¹(f(a)) = a and f⁻¹(f(a′)) = a′, and equal arguments give equal values, so a = a′ — no fold. Surjective: given any b in B, the input a = f⁻¹(b) maps onto it, since f(a) = f(f⁻¹(b)) = b — every target hit. DIRECTION TWO — bijective forces an inverse. Define the candidate undo by the pairing itself: for each b in B, let g(b) be THE a with f(a) = b. Surjectivity of f guarantees such an a EXISTS (every b is a value); injectivity guarantees it is UNIQUE (no two candidates) — and existence plus uniqueness is exactly the definition of a function, so g is a function, and it is f⁻¹. Thus the bijection IS the pairing read backwards.',
    },
    {
      kind: 'equation',
      latex: 'f^{-1} : B \\to A \\text{ exists} \\;\\Longleftrightarrow\\; f \\text{ is bijective} \\tag{1.1}',
      note: 'The existence law. Both halves are needed and each clause of bijectivity supplies one: surjectivity makes the undo total (every target has something to return to), injectivity makes it single-valued (no target has two candidates). Half a bijection gives half an undo — the two failure witnesses of section one price exactly this: the missed 3 kills totality, the parity collision kills single-valuedness.',
    },
    {
      kind: 'para',
      text: 'Run the law on the three machines of section one. The shift x + 1 on ℤ is undone by x − 1, both round trips closing: (x + 1) − 1 = x and (y − 1) + 1 = y — bijective, so an inverse exists, and the surjectivity exhibit x = y − 1 already WAS the inverse in disguise. The doubling machine 2x on ℤ cannot be undone: the missed target 3 has no pre-image, so any would-be f⁻¹ has nothing to return at 3 — the undo fails TOTALITY, exactly as the existence law predicts, because the machine is not surjective. The parity map fails the other way: the collision p(1) = p(3) = 1 means an undo would have to return TWO answers at the value 1 — the undo fails SINGLE-VALUEDNESS, because the machine is not injective. The symmetry is now visible on the arrows: surjectivity IS totality of the undo, injectivity IS single-valuedness of the undo — the definition of a function, read on the reversed arrows.',
    },
    {
      kind: 'figure',
      caption: 'The undo drawn as opposing arrows, both panels closing their loops. Left: the shift machine on a number line — f : x + 3 carries 4 to 7 (orange arrow above the line), and f⁻¹ : x − 3 carries 7 back to 4 (teal arrow below), the round trip 4 ↦ 7 ↦ 4 returning the input. Right: the socks-and-shoes register — the forward machine g∘f = 5x + 15 carries 8 to 55 (orange, above), and the undo (g∘f)⁻¹ = (x − 15)/5 carries 55 back to 8 (teal, below), with both checks written in: 55/5 − 3 = 8 and 5·8 + 15 = 55. The footnotes carry the law: the loop must close in BOTH directions, and only bijections can be undone at all.',
      svg: dm105F5(
        'The inverse undo: the shift x plus 3 against x minus 3 as opposing arrows on a number line, and the register 5x plus 15 against x minus 15 over 5 crossing between 55 and 8',
        'Two panels. The left panel shows a green number line with dots at 4 and 7; an orange arrow above the line labelled f plus 3 goes from 4 to 7, and a teal arrow below labelled f inverse minus 3 returns from 7 to 4, with a note that the round trip returns the input. The right panel shows chips 8 and 55 joined by an orange arrow above labelled g after f is 5x plus 15 and a teal arrow below labelled the inverse is x minus 15 over 5, with the checks 55 over 5 minus 3 equals 8 and 5 times 8 plus 15 equals 55. Footnotes state that the loop must close in both directions and only bijections can be undone.',
      ),
    },
    {
      kind: 'para',
      text: 'SOCKS AND SHOES. Dress the feet: socks first, then shoes — f(x) = x + 3 then g(x) = 5x, the series machine computed as (g∘f)(x) = g(x + 3) = 5(x + 3) = 5x + 15. Undress: the shoes must come off first — the last machine on is the first machine off — so the undo of g∘f is f⁻¹∘g⁻¹: divide by 5 BEFORE subtracting 3, giving (x − 15)/5. The derivation runs the law on the pinned register and checks it twice, once at 55 and once around.',
    },
    {
      kind: 'derivation',
      title: 'The socks-and-shoes law',
      statement: 'Claim: (g∘f)⁻¹ = f⁻¹∘g⁻¹ whenever g∘f and both individual inverses exist — the order of the undo reverses. Pinned on f(x) = x + 3, g(x) = 5x: g∘f is 5x + 15, its inverse is (x − 15)/5, and at 55 the undo returns 8.',
      steps: [
        {
          label: 'Compose forward',
          formula: '(g \\circ f)(x) = g(x + 3) = 5(x + 3) = 5x + 15',
          explanation: 'Socks then shoes: add 3, then multiply by 5 — distributing gives 5(x + 3) = 5x + 15, the pinned forward machine of the register.',
        },
        {
          label: 'Undo in reverse order',
          formula: '((g \\circ f)^{-1})(x) = f^{-1}(g^{-1}(x)) = \\frac{x}{5} - 3 = \\frac{x - 15}{5}',
          explanation: 'Shoes off first: g⁻¹ divides by 5, giving x/5; then socks off: f⁻¹ subtracts 3, giving x/5 − 3 — which is (x − 15)/5 written in one fraction. The undo reads its machines in the OPPOSITE order to the forward chain.',
        },
        {
          label: 'Check at the register 55',
          formula: 'g^{-1}(55) = \\frac{55}{5} = 11, \\qquad f^{-1}(11) = 11 - 3 = 8',
          explanation: 'Run the undo at 55: divide by 5 — 55/5 = 11 — then subtract 3 — 11 − 3 = 8. The undo machine returns 8, exactly the pinned register 55/5 − 3 = 8.',
        },
        {
          label: 'Close the loop forward',
          formula: '(g \\circ f)(8) = 5 \\cdot 8 + 15 = 55',
          explanation: 'And forward again: 5·8 + 15 = 55 — the round trip closes, 8 ↦ 55 ↦ 8, both directions verified on the same numbers.',
        },
        {
          label: 'Why the order must reverse',
          formula: '(f^{-1} \\circ g^{-1}) \\circ (g \\circ f) = f^{-1} \\circ (g^{-1} \\circ g) \\circ f = f^{-1} \\circ \\mathrm{id} \\circ f = \\mathrm{id}',
          explanation: 'A one-line chase using associativity: the undo wired in reverse cancels the forward chain machine by machine from the inside out — the algebra behind the dresser’s rule that the last thing on is the first thing off.',
        },
      ],
      result: '(g∘f)⁻¹ = f⁻¹∘g⁻¹ — the socks-and-shoes law, pinned on the register 5x + 15 undone by (x − 15)/5, with 55 ↦ 8 and back 8 ↦ 55 by 5·8 + 15 = 55.',
    },
    {
      kind: 'figure',
      caption: 'The socks-and-shoes order swap, forward against backward. Forward row: the input 8 takes socks f : +3 to 11, then shoes g : ×5 to 55 — the machine 5x + 15. Backward row: the undo starts at 55, takes the shoes off FIRST — g⁻¹ : ÷5, giving 55/5 = 11 — then the socks off LAST — f⁻¹ : −3, giving 11 − 3 = 8 — the machine (x − 15)/5. The red annotation between the rows names the law — the order REVERSES, the last machine on is the first machine off — and the footnote prices the wrong order: subtracting 3 before dividing by 5 gives (55 − 3)/5 = 10.4, not even an integer, against the right order’s 8.',
      svg: dm105F6(
        'Socks and shoes: the forward chain 8 to 11 to 55 by plus three then times five, and the backward chain 55 to 11 to 8 by divide five then minus three — the undo reverses the order',
        'Two chip rows. The forward row runs 8 through f plus three labelled socks on to 11, then g times five labelled shoes on to 55, the machine 5x plus 15. A red annotation between the rows states that the order reverses, the last machine on being the first machine off. The backward row runs 55 through g inverse divide five labelled shoes off first to 11, then f inverse minus three labelled socks off last to 8, the machine x minus 15 over 5. Register lines give 55 over 5 minus 3 equals 8 and 5 times 8 plus 15 equals 55, and a footnote prices the wrong order at 10.4.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — which machines can be undone?',
      steps: [
        'Machine f(x) = 2x on ℤ: NO inverse — the target 3 is missed (no integer x with 2x = 3), so any undo fails totality at 3. The existence law refuses it: not surjective, hence not bijective.',
        'Machine p : {1, …, 6} → {0, 1}, p(x) = x mod 2: NO inverse — the collision p(1) = p(3) = 1 forces an undo to return two answers at the value 1, failing single-valuedness. The law refuses it: not injective.',
        'Machine f(x) = x + 1 on ℤ: YES — bijective, so f⁻¹(x) = x − 1 exists, both round trips closing: (x + 1) − 1 = x and (y − 1) + 1 = y.',
        'Read the refusals through the law: the missed 3 kills totality of the undo; the parity collision kills single-valuedness — injective and surjective are exactly the two clauses an undo needs to be a function.',
      ],
      answer: '2x on ℤ — no inverse (the missed 3); the parity map — no inverse (the collision); x + 1 — inverse f⁻¹(x) = x − 1, both round trips closing: the existence law decides all three.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the counting census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Counting Census' },
    {
      kind: 'para',
      text: 'Now the questions this lesson was built for. Given |A| = m and |B| = n — HOW MANY machines A → B exist? How many injective ones? How many bijective? The first answer was already banked in 1.3 at the smallest honest witness: the functions from {a, b, c} to {0, 1} were counted by the chain of choices 2·2·2 = 2³ = 8, each machine a bit string — the census this book keeps meeting, and will meet once more in 1.6. The general law is one symbol, and its argument is the count-by-construction craft that 1.3 named: build one machine choice by choice and multiply.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The function census',
      text: 'For finite sets with |A| = m and |B| = n, the number of functions from A to B is nᵐ. The argument: build a machine input by input — each of the m inputs independently picks its target among the n elements of B, and independent choices MULTIPLY. Thus a 3-set into a 4-set admits 4³ = 64 machines — four ways, three times, 4·4·4 — and into a 2-set, 2³ = 8, the bit-string census of 1.3 recalled. Note what the census does NOT require: no size condition at all — functions A → B exist for every m and n, the constant machines among them, so the function census never vanishes.',
    },
    {
      kind: 'para',
      text: 'Forbid reuse and the census falls. An INJECTIVE machine must spend a fresh target on every input: the first input chooses among all n targets; the second arrives with one target burned — n − 1 remain; the third with two burned — n − 2; the m-th input arrives with m − 1 targets burned and n − m + 1 open. The falling chain n(n−1)(n−2)⋯(n−m+1) is the count, and it equals the factorial quotient n!/(n−m)! because the tail of the factorial cancels. Pinned: injections from a 3-set into a 5-set number 5·4·3 = 60 = 5!/2! — five choices, then four, then three, and 120/2 = 60 in factorial dress. The falling chain also prices the size law: once m exceeds n, the chain reaches a zero factor and the census itself declares the count zero — no injection exists, exactly as section two argued by pigeonhole. The algebra and the census audit each other.',
    },
    {
      kind: 'para',
      text: 'Match the sizes and the falling chain runs all the way to the floor: bijections between two n-sets number n(n−1)⋯2·1 = n!, and a bijection from a set to ITSELF is called a permutation. Pinned: a 3-set carries 3! = 6 bijections — the six arrangements 123, 132, 213, 231, 312, 321, every one a perfect pairing, all six listed, none repeated. The factorial ladder starts 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120 — and 5!/2! = 120/2 = 60 already met above as the injection register. Figure F7 sets the three registers side by side, one dot per machine; Figure F8 draws the six permutations as a lattice of swaps down from the identity 123.',
    },
    {
      kind: 'figure',
      caption: 'The counting census as three register cards, every dot a machine, drawn by code from the arithmetic. Card one: ALL FUNCTIONS from a 3-set to a 4-set — the law nᵐ, the register 4³ = 64, an 8-by-8 grid of dots. Card two: INJECTIONS from a 3-set to a 5-set — the falling chain law 5·4·3 = 5!/2!, the register 60, a 10-by-6 grid. Card three: BIJECTIONS of a 3-set — the law n!, the register 3! = 6, six dots for the six permutations. The footnotes carry the shape common to all three: choices that multiply, with the falling chain the no-reuse version and nᵐ and the factorial its run to the floor.',
      svg: dm105F7(
        'The counting census as register cards: 64 functions from a 3-set to a 4-set, 60 injections from a 3-set to a 5-set, and 6 bijections of a 3-set, each drawn as one dot per machine',
        'Three white cards side by side. The first, labelled all functions, 3-set to 4-set, law n to the m equals 4 cubed, carries an amber badge 64 and an eight by eight grid of teal dots. The second, injections, 3-set to 5-set, law 5 times 4 times 3 equals 5 factorial over 2 factorial, carries a badge 60 and a ten by six grid. The third, bijections of a 3-set, law n factorial equals 3 factorial, carries a badge 6 and six dots in a row. Footnotes state that the three censuses share one shape, choices that multiply, and that every dot is a machine.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The permutation lattice: the six bijections of {1, 2, 3} wired by swaps down from the identity. The identity 123 sits at the top (amber); one swap away (level 1) sit 132, 213 and 321; two swaps away (level 2) sit 312 and 231. Every edge is coloured by the swap it performs — teal for swapping positions 1 and 2, orange for 2 and 3, red for 1 and 3 — and the legend decodes the colours. The verdict line stamps the census: 3·2·1 = 3! = 6 bijections, the arrangements 123, 132, 213, 231, 312, 321, each exactly once — the falling chain of the injection census run to the floor.',
      svg: dm105F8(
        'The permutation lattice: the six bijections of the set 1, 2, 3 as swap-coloured edges down from the identity 123 — 132, 213 and 321 at one swap, 312 and 231 at two',
        'A lattice of chips. At the top the amber chip 123, labelled level zero the identity. Below it at level one, chips 132, 213 and 321; below those at level two, chips 312 and 231. Edges are coloured by the swap they perform: teal for swapping positions one and two, orange for two and three, red for one and three, decoded by a legend. A verdict line states 3 times 2 times 1 equals 3 factorial equals 6 bijections, listing 123, 132, 213, 231, 312 and 321, with an amber badge 6.',
      ),
    },
    {
      kind: 'para',
      text: 'And the SURJECTIONS? The honest answer: no one-line closed form at this stage of the book. The count is computed by inclusion–exclusion — the subtraction craft 1.3 previewed on the 40-student census, 22 + 18 − 9 = 31 — and chapter 4 builds that machinery properly; named forward, not ducked. What this lesson can already do is the smallest honest case, a 2-set onto a 2-set, and the algorithm below does it by brute force: of the four functions, the two constant maps each miss a target, so the surjection count is 4 − 2 = 2 — and both of those are the bijections, since 2 = 2 leaves no room for a surjection that is not also an injection. The full surjection register, like the generalized pigeonhole, is chapter 4’s ground.',
    },
    {
      kind: 'algorithm',
      title: 'ENUMERATE-MACHINES — the full census of a 2-set → 2-set',
      lines: [
        { code: 'ENUMERATE-MACHINES(A = {a₁, a₂}, B = {0, 1}):', note: 'the smallest honest census: every function A → B, printed, classified, counted' },
        { code: '  count ← 0', note: 'the census register starts at zero' },
        { code: '  for t₁ in B do', note: 'CHOICE 1 — the input a₁ picks its target t₁, two ways' },
        { code: '    for t₂ in B do', note: 'CHOICE 2 — the input a₂ picks independently, the same two ways' },
        { code: '      count ← count + 1', note: 'a machine is born: the pair (t₁, t₂) IS a function, total and single-valued by construction' },
        { code: '      print [a₁ ↦ t₁, a₂ ↦ t₂]', note: 'the roster, in bit-string dress: 00, 01, 10, 11 — the 2² = 4 machines' },
        { code: '      if t₁ = t₂ then print “collision — not injective”', note: 'both inputs on one target: the fold that kills injectivity' },
        { code: '      if t₁ ≠ t₂ then print “injective — and surjective, hence bijective”', note: 'distinct targets cover all of B when both sets have size 2: the perfect pairing' },
        { code: '  print count', note: 'the census closes: 2 × 2 = 2² = 4 machines — 2 bijections, 2 that are neither' },
      ],
      note: 'Termination: two nested loops over a two-element set — 2·2 = 4 iterations, then it stops. The run confirms the law nᵐ at m = n = 2 and exhibits the four machines as bit strings, the same strings that named the subsets in 1.3 and return in 1.6 as the power set of a two-element set. Brute force is honest at this size; the falling chain and the factorial are what keep the counting honest at every size, because enumeration dies of crowding while the laws do not.',
    },
    {
      kind: 'table',
      caption: 'The counting census registers, all engine-pinned. Read the rows as one law sharpening into the next: the free census nᵐ, the no-reuse falling chain, the perfect pairing n!, and — named forward, not derived here — the onto count that needs chapter 4’s inclusion–exclusion. The registers column carries the numbers every examination quotes; the read column carries the argument in one line each.',
      head: ['the census', 'the law', 'the pinned register', 'the read'],
      rows: [
        ['all functions, 3-set → 4-set', 'nᵐ', '4³ = 64', 'each of 3 inputs picks among 4 targets, independently'],
        ['injections, 3-set → 5-set', 'n(n−1)⋯(n−m+1) = n!/(n−m)!', '5·4·3 = 60 = 5!/2!', 'targets burn as they are used — the chain falls'],
        ['bijections of a 3-set', 'n!', '3! = 6', '123, 132, 213, 231, 312, 321 — the permutations'],
        ['surjections, m-set onto an n-set', 'inclusion–exclusion — chapter 4', '2 onto 2: 4 − 2 = 2', 'named forward; the smallest case enumerated by the algorithm'],
      ],
    },
    {
      kind: 'para',
      text: 'The census and the size laws now audit each other, and the audit closes. The function census nᵐ never vanishes — machines always exist, the constant ones need no size condition. The injection census n!/(n−m)! vanishes exactly when m > n, because the falling chain reaches a zero factor — the algebra agreeing with the pigeonhole, section two’s law re-derived by arithmetic. The bijection census n! lives exactly when the sizes match — m = n, the counting shadow of the size law. Every function is now a census object, counted before it is built — and the next section walks the whole census out the computer-science door.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the CS doorstep                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The CS Doorstep: Mod, Hashing and the Register' },
    {
      kind: 'para',
      text: 'The machine vocabulary of this lesson is the working vocabulary of computer science, and one machine above all earns its keep daily: the remainder machine. Define x mod n — read x modulo n — as the remainder when x is divided by n: division with rest, the craft Arithmetic and Number Systems built in Division with Rest: The Division Algorithm, writes x = qn + r with 0 ≤ r < n, and x mod n names the rest r. As a function, mod n : ℤ → {0, 1, …, n − 1} is the canonical SURJECTION machine: surjective, because every remainder r occurs as a value — the input r itself maps to r — and never injective on any interesting domain, because 12 and 17 both map to 2 once n = 5. Pinned at n = 5: 17 mod 5 = 2. The machine compresses the infinite integer line onto five targets — a many-to-one covering, the surjective shape drawn in the second panel of Figure F1 — and the compression is not loss but ADDRESSING: every integer is filed under its rest.',
    },
    {
      kind: 'equation',
      latex: '17 \\bmod 5 = 2, \\qquad (17 + 8) \\bmod 5 = 25 \\bmod 5 = 0 = (2 + 3) \\bmod 5 \\tag{1.2}',
      note: 'The addition law: (a + b) mod n = ((a mod n) + (b mod n)) mod n — reduce first, add the residues, reduce again. 17 mod 5 = 2 and 8 mod 5 = 3, so (17 + 8) mod 5 = (2 + 3) mod 5 = 5 mod 5 = 0: the same answer arrives without ever forming 25. The law lets remainder arithmetic run piecewise — the ground of modular arithmetic, chapter 5’s bridge, named forward.',
    },
    {
      kind: 'para',
      text: 'Hashing is the surjection machine at work. A hash table with n buckets files each key k under the address h(k) = k mod n — five buckets, say, so the key 17 files under 17 mod 5 = 2, its home forever; and the addition law guarantees the address arithmetic can be run piecewise on a key’s parts. The pigeonhole counting law guarantees the collisions: six keys into five buckets force some bucket to hold at least ⌈6/5⌉ = 2 keys — no hash function can be injective when the keys outnumber the buckets, because an injection needs m ≤ n and 6 > 5. Collisions are not a bug; they are a census fact, known before any code is written, and the data-structures course builds chaining and open addressing precisely because the counting law forbids the collision-free hash. This is the discrete viewpoint earning its keep: the census question HOW MANY answered first, shaping the design of every hash table ever shipped. The full theory of remainders — the congruence relation, the arithmetic of residues — is chapter 5’s bridge, number theory’s ground, named forward and not entered.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The register: GATE CS and the university course',
      text: '(1) COMPOSITION EVALUATION: given f(x) = x + 1 and g(x) = x², the register asks for (g∘f)(3) and (f∘g)(3) — 16 and 10 — and engineers its distractors by quoting each machine’s honest output for the wrong order: read right to left or lose the number. (2) INVERSE EXISTENCE: the answer is the if-and-only-if law — an inverse exists exactly when f is bijective; options offering injective-only (the missed 3 kills 2x) or surjective-only (the collision kills the parity map) quote half a law. (3) THE COUNTING REGISTERS: functions 3-set → 4-set 4³ = 64, injections 3-set → 5-set 5·4·3 = 60 = 5!/2!, bijections of a 3-set 3! = 6 — the distractors swap registers (6 for the function count, 64 for the injections) or run the census upside down (3⁴ = 81, choosing per target instead of per input). The university course asks the same mathematics with working shown; GATE CS asks it in multiple-choice costume; the exam-style items in the ladder below are engineered illustrations in that register, never real past-paper questions.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the register run, three questions',
      steps: [
        'Question one (composition evaluation): f(x) = x + 1, g(x) = x², h(x) = 3x; evaluate h(g(f(2))). Read right to left: f(2) = 3, g(3) = 9, h(9) = 27 — the chain 2 → 3 → 9 → 27, answer 27.',
        'Question two (inverse existence): which of 2x, x + 1, x² on ℤ has an inverse ℤ → ℤ? Only x + 1, by the existence law — bijective; 2x misses the 3 (the undo would not be total), x² folds 2 and −2 (the undo would not be single-valued): the answer is f⁻¹(x) = x − 1.',
        'Question three (the counting registers): functions from a 3-set to a 4-set — 4³ = 64; injections from a 3-set to a 5-set — 5·4·3 = 60; bijections of a 3-set — 3! = 6; each census by its own law, the registers never interchangeable.',
      ],
      answer: 'h(g(f(2))) = 27 on the chain 2 → 3 → 9 → 27; only x + 1, with f⁻¹(x) = x − 1; and the registers 64, 60, 6 — three laws, three numbers.',
    },
    {
      kind: 'para',
      text: 'And the arc, named once so the chapter’s shape is never a surprise: lesson 1.6 closes it with the product and power-set machines — the Cartesian product, where ordered pairs multiply |A × B| = |A|·|B|, and the power set, whose census |P(S)| = 2ⁿ pairs off with the bit strings of 1.1 and the 2³ = 8 machine census recalled here: the same eight objects wearing their third costume — functions, bit strings, subsets — with bijections doing the pairing. The toolkit is now assembled — sets from 1.3, logic from 1.2, proof from 1.4, machines from here — and 1.6 spends it on the last two structures before the counting chapters begin. The toll below is this lesson’s: five quiz questions, fifteen exercises, six levels, every number engine-pinned.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4, 0, 3, 1, 4] — PINNED, exact 40314)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Classify f : ℤ → ℤ, f(x) = 2x, on both clauses of the machine census.',
          options: [
            'bijective — every integer is somebody’s double, and no two integers share a double',
            'surjective but not injective — the doubling folds pairs of inputs onto one output',
            'neither injective nor surjective — it folds inputs and misses targets alike',
            'injective and surjective on the evens, and therefore bijective on ℤ as well',
            'injective but not surjective — 2a = 2b forces a = b, yet the odd target 3 is missed: no integer x has 2x = 3',
          ],
          answer: 4,
          explain: 'Run both clauses. Injective: 2a = 2b cancels to a = b — no fold, so options (b) and (c) die on the cancellation. Surjective: the target 3 is odd and 2x = 3 has no integer solution — x = 3/2 is rational, outside ℤ — so one missed target fails the clause and option (a) dies on the missed 3. Option (d) is the codomain trap priced in section one: 2x is bijective from ℤ ONTO THE EVENS, but the declared codomain here is ℤ, whose odds are all unwired — surjectivity is about the machine and its declared target together. Verdict: (e), injective but not surjective, with the missed 3 as the standing witness.',
        },
        {
          q: 'Let f(x) = x + 1 and g(x) = x² on ℤ. Then (g∘f)(3) and (f∘g)(3) are:',
          options: [
            '16 and 10 — g(f(3)) = g(4) = 4², while f(g(3)) = f(9) = 9 + 1: the two orders disagree',
            '10 and 16 — the answers swap, because g∘f means g runs first',
            '16 and 16 — composition of integer machines is commutative in the end',
            '12 and 12 — compose the formulas first: (x + 1)² and x² + 1 agree at x = 3',
            '8 and 4 — the census doubles the input and squares the rest',
          ],
          answer: 0,
          explain: 'Read the symbol right to left. In g∘f, f runs first — f(3) = 3 + 1 = 4 — then g squares: g(4) = 4² = 16. In f∘g, g runs first — g(3) = 3² = 9 — then f adds 1: f(9) = 9 + 1 = 10. So 16 and 10, option (a). Option (b) evaluates each machine honestly but reads the order backwards — exactly the trap the register exists to price. Option (c) asserts a commutativity the 16-versus-10 witness refutes: the same two machines, the same input, different answers. Option (d) tries to compose the formulas before evaluating — and (x + 1)² is not x² + 1 anyway; spliced at x = 3 they give 16 and 10, not 12 and 12. Option (e) borrows numbers from the wrong census. The register decides: 16 ≠ 10.',
        },
        {
          q: 'A function f : A → B has an inverse function f⁻¹ : B → A exactly when:',
          options: [
            'f is injective — a fold is the only obstacle to undoing',
            'f is surjective — an unwired target is the only obstacle to undoing',
            'f is any function at all — every machine can be undone on its own image',
            'f is bijective — surjectivity supplies each undo’s existence, injectivity its uniqueness: both clauses of functionhood, read backwards',
            'f is injective or surjective — one clause suffices whenever the sets are finite',
          ],
          answer: 3,
          explain: 'The existence law, and it is an if-and-only-if. An inverse is itself a function, so it needs totality — every b in B gets an answer — and single-valuedness — exactly one answer each. Surjectivity of f IS totality of the undo: the missed 3 leaves 2x with nothing to return at 3, which refutes option (a). Injectivity IS single-valuedness: the parity collision p(1) = p(3) = 1 would force two answers at the value 1, which refutes option (b). Option (d) states the whole law — and the converse holds too, because a bijection read backwards IS a function, the pairing itself. Option (c) is the image trap: an inverse defined only on the image of f is a different, weaker object; the lesson’s inverse lives on all of B. Option (e) invents a finite-case amnesty that does not exist — the parity map is finite and still cannot be undone.',
        },
        {
          q: 'The number of injective functions from a 3-set into a 5-set is:',
          options: [
            '125 = 5³ — every machine, the free census',
            '60 = 5·4·3 — the falling chain: 5 targets, then 4, then 3, the used ones burned',
            '6 = 3! — the bijection register, the permutations of the domain',
            '10 = C(5,3) — choose which 3 targets the image uses, and stop there',
            '120 = 5! — all arrangements of the codomain’s elements',
          ],
          answer: 1,
          explain: 'Count by construction: the first input picks among 5 targets, the second among the 4 unburned, the third among the 3 left — 5·4·3 = 60, option (b), which is 5!/2! = 120/2 in factorial dress. Option (a) is the free census nᵐ — ALL 125 machines 3-set → 5-set, with reuse allowed; the injection census forbids reuse. Option (c) swaps in the bijection register 3! = 6 — but bijections need m = n and 3 ≠ 5: the 60 and 6 registers belong to different machines and are never interchangeable. Option (d) counts the possible IMAGES — C(5,3) = 10 — but forgets that each chosen image supports 3! = 6 arrangements; 10 × 6 = 60 is this same census by another road, and stopping at 10 is stopping halfway. Option (e) arranges all five targets — 5! is the census of bijections of a 5-set, a different question altogether.',
        },
        {
          q: 'Let f(x) = x + 3 and g(x) = 5x on ℤ, so (g∘f)(x) = 5x + 15. The inverse (g∘f)⁻¹, and its value at 55, are:',
          options: [
            '5x − 15 — at 55 it gives 260',
            '(x + 15)/5 — at 55 it gives 14',
            '5(x − 15) — at 55 it gives 200',
            '(x − 3)/5 — at 55 it gives 10.4, not even an integer',
            '(x − 15)/5 — the shoes come off first: at 55, 55/5 − 3 = 8, and forward 5·8 + 15 = 55 checks',
          ],
          answer: 4,
          explain: 'Socks and shoes: the undo of g∘f is f⁻¹∘g⁻¹ — divide by 5 first, then subtract 3 — which is (x − 15)/5, option (e), verified on the pinned register: 55/5 − 3 = 11 − 3 = 8, and the loop closes forward at 5·8 + 15 = 55. Option (a) flips the sign of the constant but keeps the multiplication — sign-flipping is not undoing. Option (b) adds 15 where the machine subtracts it. Option (c) subtracts 15 and then multiplies by 5 — the machines in the wrong order twice over, the reverse of an undo. Option (d) is the wrong-order undo priced in Figure F6: subtracting 3 BEFORE dividing gives (55 − 3)/5 = 10.4, and a non-integer answer from an integer machine is the register’s tell that the order was wrong — the true undo returns the integer 8.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder (first half)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Machine Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Classify each machine on both clauses, naming the witness for every failed clause: (i) f : ℤ → ℤ, f(x) = 2x; (ii) the parity map p : {1, …, 6} → {0, 1}, p(x) = x mod 2; (iii) f : ℤ → ℤ, f(x) = x + 1.',
            solution: [
              'Run the injectivity test on (i): assume 2a = 2b and cancel the 2 — a = b follows, so the doubling machine never folds: injective.',
              'Run the surjectivity test on (i): the target 3 is odd and 2x = 3 has no integer solution — not surjective, the missed 3 the witness.',
              'Run both tests on (ii): both values occur, p(1) = 1 and p(2) = 0 — surjective; but p(1) = p(3) = 1 with 1 ≠ 3 — not injective, the collision the witness.',
              'Run both tests on (iii): a + 1 = b + 1 cancels to a = b — injective; and every target y is reached at x = y − 1 — surjective: bijective.',
            ],
            answer: '(i) injective, not surjective (the missed 3); (ii) surjective, not injective (1 and 3 collide); (iii) bijective — both clauses pass.',
          },
          {
            q: 'For f(x) = x + 1, g(x) = x² and h(x) = 3x on ℤ, evaluate (g∘f)(3), (f∘g)(3) and h(g(f(2))), naming the machine that runs first in each.',
            solution: [
              'Evaluate (g∘f)(3): read right to left — f runs first, f(3) = 4 — then g squares, g(4) = 4² = 16.',
              'Evaluate (f∘g)(3): g runs first, g(3) = 3² = 9 — then f adds 1, f(9) = 10.',
              'Compare: 16 against 10 — the same machines, the same input, different answers: composition is not commutative.',
              'Evaluate h(g(f(2))): the chain runs f, then g, then h — f(2) = 3, g(3) = 9, h(9) = 27.',
            ],
            answer: '(g∘f)(3) = 16 and (f∘g)(3) = 10 — the order is part of the machine; h(g(f(2))) = 27 on the chain 2 → 3 → 9 → 27.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Show that f : ℤ → ℤ, f(x) = x + 1 is bijective by running BOTH clauses, verify that f⁻¹(x) = x − 1 undoes it in both directions, and check the register at 3 and 4.',
            solution: [
              'Injectivity: assume f(a) = f(b) — that is, a + 1 = b + 1 — and cancel the 1: a = b. No two inputs share an output.',
              'Surjectivity: take any target y in ℤ and exhibit the input that reaches it — x = y − 1, since f(y − 1) = (y − 1) + 1 = y. The exhibit is the inverse in disguise.',
              'Verify the undo both ways: (x + 1) − 1 = x for every x, and (y − 1) + 1 = y for every y — both round trips close.',
              'Check the register: f(3) = 4 and f⁻¹(4) = 4 − 1 = 3 — the loop 3 ↦ 4 ↦ 3 closes on integers.',
            ],
            answer: 'Bijective — a + 1 = b + 1 cancels (injective) and x = y − 1 always solves (surjective); f⁻¹(x) = x − 1 with both round trips closing; at the register, 3 ↦ 4 ↦ 3.',
            figures: [
              {
                caption: 'Solved on the figure: the two clause panels — injectivity by cancellation (a + 1 = b + 1 forces a = b) and surjectivity by exhibit (x = y − 1 reaches every target y) — with the undo drawn as opposing arrows between 3 and 4, f : +1 up and f⁻¹ : −1 back, the loop closed.',
                svg: dm105S1(),
              },
            ],
          },
          {
            q: 'Run the pigeonhole counting law at both pinned registers — (i) 4 pigeons, 3 holes; (ii) 10 pigeons, 3 holes — computing the ceiling and stating the guaranteed load in each case.',
            solution: [
              'State the law: p pigeons in q holes force some hole to hold at least ⌈p/q⌉ pigeons.',
              'Run (i): ⌈4/3⌉ = 2 — some hole holds at least 2 pigeons; keeping every hole at 1 would house only 3 < 4, so a doubling is forced somewhere.',
              'Run (ii): ⌈10/3⌉ = 4 — some hole holds at least 4; keeping every hole at 3 would house only 9 < 10, so the tenth pigeon crowds a hole into its fourth seat.',
              'Read the pattern: the guaranteed load GROWS with crowding — the bound tracks the census, not the mere existence of a collision; the deeper forms are chapter 4’s ground.',
            ],
            answer: '(i) some hole holds at least ⌈4/3⌉ = 2; (ii) some hole holds at least ⌈10/3⌉ = 4 — the counting law at both pinned registers.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Argue from the pigeonhole counting law that an injection from a 4-set into a 3-set cannot exist and that a surjection from a 2-set onto a 6-set cannot exist; state all three size laws with their inequalities.',
            solution: [
              'Injection law: an injection m → n needs m ≤ n, because m > n forces ⌈m/n⌉ ≥ 2 — some target receives two arrows, a collision.',
              'Apply: 4 inputs into 3 targets — ⌈4/3⌉ = 2, so two arrows must meet and injectivity dies: no injection {1, 2, 3, 4} → {1, 2, 3} exists.',
              'Surjection law: a surjection m → n needs m ≥ n, because the m inputs supply only m arrows and each of the n targets must receive one — one arrow cannot cover two targets.',
              'Apply: 2 inputs supply 2 arrows, which cannot cover 6 targets: no surjection {0, 1} → {1, …, 6} exists.',
              'Assemble: injection m ≤ n, surjection m ≥ n, bijection m = n — both laws at once — which is why the bijection census 3! = 6 lives on a 3-set paired with a 3-set.',
            ],
            answer: 'No injection 4 → 3 (⌈4/3⌉ = 2 forces a collision); no surjection 2 → 6 (2 arrows cannot cover 6 targets); the laws — injection m ≤ n, surjection m ≥ n, bijection m = n.',
          },
          {
            q: 'Count the injections from {a, b, c} into a 5-set by the choice-stage argument, verify the register in both forms 5·4·3 = 60 and 5!/2!, and exhibit one injection together with one non-injection from the same domain.',
            solution: [
              'Stage the choices: input a picks among 5 targets; input b arrives with one target burned — 4 remain; input c with two burned — 3 remain.',
              'Multiply the independent stages: 5·4·3 = 60 injective machines.',
              'Factorial dress: 5·4·3 = 5!/(5 − 3)! = 5!/2! = 120/2 = 60 — the tail 2! = 2·1 cancels from the full 5! = 120.',
              'Exhibit an injection: a ↦ 1, b ↦ 2, c ↦ 3 — a fresh target for every input. A non-injection: a ↦ 1, b ↦ 1, c ↦ 2 — the fold kills it; this machine sits among the 5³ = 125 of the free census but not among the 60.',
            ],
            answer: '5·4·3 = 60 = 5!/2! = 120/2 injections; witness injection a ↦ 1, b ↦ 2, c ↦ 3 against the folded a ↦ 1, b ↦ 1, c ↦ 2 (free census 125, injection census 60).',
            figures: [
              {
                caption: 'Solved on the figure: the three choice stages drawn — 5 open targets for a, one burned when b picks, two burned when c picks — and the product strip 5 × 4 × 3 with the badge 60 and the factorial form 5!/2! = 120/2 beside it.',
                svg: dm105S2(),
              },
            ],
          },
          {
            q: 'List the six bijections of {1, 2, 3} in register notation, verify one of them by the clause test, and confirm the census 3! = 6 by the choice chain.',
            solution: [
              'List the arrangements: 123, 132, 213, 231, 312, 321 — six strings, each naming the machine 1 ↦ first digit, 2 ↦ second, 3 ↦ third.',
              'Verify one by clause: 132 sends 1 ↦ 1, 2 ↦ 3, 3 ↦ 2 — three targets, each hit exactly once: injective (no fold) and surjective (no miss), hence bijective. The same check runs on each of the six.',
              'Count by the chain: the image of 1 — 3 ways; of 2 — 2 ways, one target used; of 3 — 1 way, the last target open: 3·2·1 = 3! = 6.',
              'Cross-check with the size law: bijections need m = n — 3 = 3 opens the gate, and exactly six machines pass through it.',
            ],
            answer: 'The six bijections 123, 132, 213, 231, 312, 321; the census 3·2·1 = 3! = 6 by the choice chain, each arrangement passing the clause test.',
            figures: [
              {
                caption: 'Solved on the figure: the choice table — first position 3 ways, second 2, third 1 — with the six rows 1·2·3, 1·3·2, 2·1·3, 2·3·1, 3·1·2, 3·2·1 and their registers 123 through 321, the badge 6 stamping the census.',
                svg: dm105S3(),
              },
            ],
          },
        ] },

        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). With f(x) = x + 1, g(x) = x² and h(x) = 3x on ℤ, the value of h(g(f(2))) is: (a) 13 (b) 81 (c) 10 (d) 27 (e) 16. Choose, and refute the four you reject.',
            solution: [
              'Run the chain right to left: f(2) = 3, then g(3) = 9, then h(9) = 27 — option (d), the chain 2 → 3 → 9 → 27.',
              'Refute (a): 13 = f(h(g(2))) — g(2) = 4, h(4) = 12, f(12) = 13: the right machines in the wrong order.',
              'Refute (b): 81 = g(h(f(2))) — f(2) = 3, h(3) = 9, g(9) = 81: squaring moved to the end of the chain.',
              'Refute (c) and (e): 10 = f(g(3)) and 16 = g(f(3)) are the 16-versus-10 composition register at the input 3 — honest numbers from the wrong machine and the wrong input.',
            ],
            answer: '(d) 27, the chain 2 → 3 → 9 → 27; refuted — 13 (f∘h∘g at 2), 81 (g∘h∘f at 2), 10 and 16 (the two-order register at the input 3).',
          },
          {
            q: 'Exam-style (GATE CS register). Which of the following functions ℤ → ℤ has an inverse function ℤ → ℤ? (a) f(x) = 2x (b) g(x) = x + 1 (c) h(x) = x² (d) q(x) = x mod 2 (e) none — inverses exist only between finite sets. Choose, and refute the four you reject.',
            solution: [
              'Apply the existence law: an inverse exists if and only if the machine is bijective.',
              'Test (b): a + 1 = b + 1 cancels — injective; x = y − 1 always solves — surjective. Bijective, so g⁻¹(x) = x − 1 exists: option (b).',
              'Refute (a): injective, but the target 3 is missed — 2x = 3 has no integer solution — so not surjective, and the undo would have nothing to return at 3.',
              'Refute (c): 2² = (−2)² = 4 — a fold, not injective; and 3 is nobody’s square — not surjective either: refused twice over. Refute (d): the parity machine collides, q(1) = q(3) = 1, so an undo would need two answers at 1.',
              'Refute (e): the law is about bijectivity, not finiteness — x + 1 on ℤ is the living counterexample.',
            ],
            answer: '(b) g(x) = x + 1, with g⁻¹(x) = x − 1; refuted — 2x (the missed 3), x² (the fold and the miss), x mod 2 (collisions), none (finiteness is not the issue).',
          },
          {
            q: 'Exam-style (GATE CS register). The number of functions from a 3-set to a 4-set is: (a) 12 (b) 60 (c) 64 (d) 6 (e) 81. Choose, and refute the four you reject.',
            solution: [
              'Run the free census: each of 3 inputs picks among 4 targets, independently — 4³ = 64: option (c).',
              'Refute (a): 12 = 4·3 is a falling chain abandoned halfway — the third input’s choices are dropped.',
              'Refute (b): 60 = 5·4·3 is the injection register for a 3-set into a 5-set — the right law on the wrong pair of sets.',
              'Refute (d): 6 = 3! is the bijection register — bijections need m = n, and 3 ≠ 4.',
              'Refute (e): 81 = 3⁴ runs the census upside down — a function gives every INPUT a choice, never every target.',
            ],
            answer: '(c) 64 = 4³; refuted — 12 (the chain abandoned), 60 (the injection register, wrong sets), 6 (the bijection register, m ≠ n), 81 (the census inverted).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, working shown). Let f(x) = x + 3 and g(x) = 5x on ℤ. Compute (g∘f)(x), find (g∘f)⁻¹, verify it at the register 55 in both directions, and state the general law the computation instantiates.',
            solution: [
              'Compose forward, socks then shoes: (g∘f)(x) = g(x + 3) = 5(x + 3) = 5x + 15.',
              'Undo in reverse order by the socks-and-shoes law: (g∘f)⁻¹ = f⁻¹∘g⁻¹ — divide by 5 first, then subtract 3 — so ((g∘f)⁻¹)(x) = x/5 − 3 = (x − 15)/5.',
              'Verify at 55: (g∘f)⁻¹(55) = 55/5 − 3 = 11 − 3 = 8.',
              'Close the loop: (g∘f)(8) = 5·8 + 15 = 55 — both directions check on the same register.',
              'State the law: (g∘f)⁻¹ = f⁻¹∘g⁻¹ — the last machine on is the first machine off.',
            ],
            answer: '(g∘f)(x) = 5x + 15; (g∘f)⁻¹(x) = (x − 15)/5; at 55 the undo returns 8 and 5·8 + 15 = 55 closes the loop — the socks-and-shoes law (g∘f)⁻¹ = f⁻¹∘g⁻¹.',
          },
          {
            q: 'Exam-style (university register, working shown). Enumerate all four functions from {1, 2} to {a, b} — as ENUMERATE-MACHINES does — classify each on both clauses, and read off the surjection count and the bijection count for a 2-set onto a 2-set.',
            solution: [
              'Enumerate by choices: input 1 picks a or b, input 2 picks independently — four machines: [1 ↦ a, 2 ↦ a], [1 ↦ a, 2 ↦ b], [1 ↦ b, 2 ↦ a], [1 ↦ b, 2 ↦ b].',
              'Classify the constants: [a, a] and [b, b] each fold both inputs onto one target — not injective — and each misses the other target — not surjective: neither clause.',
              'Classify the cross machines: [a, b] and [b, a] each use both targets exactly once — bijective.',
              'Read the census: 2² = 4 functions, of which 2 are surjective — both of them the bijections, since with m = n an onto map is automatically one-to-one — so the surjection register at 2 onto 2 is 4 − 2 = 2.',
            ],
            answer: 'Four machines — two constant (neither injective nor surjective), two cross (bijective); surjections 2, bijections 2, functions 4 = 2²: the smallest honest census, algorithm-verified.',
          },
          {
            q: 'Exam-style (GATE CS register, working shown). A hash table has 5 buckets with hash h(k) = k mod 5. Compute h(17); verify the addition law at (17 + 8); show that 17 and 32 collide; and state the pigeonhole guarantee for 6 keys in these 5 buckets.',
            solution: [
              'Compute the address: h(17) = 17 mod 5 = 2 — division with rest: 17 = 3·5 + 2.',
              'Run the addition law: (17 + 8) mod 5 = 25 mod 5 = 0; reducing first, 17 mod 5 = 2 and 8 mod 5 = 3, so (2 + 3) mod 5 = 5 mod 5 = 0 — the same address computed without ever forming 25.',
              'Collide: h(32) = 32 mod 5 = 2 = h(17) — both keys file under bucket 2: the mod machine is surjective and never injective, and hashing lives with it.',
              'State the guarantee: 6 keys into 5 buckets force some bucket to hold at least ⌈6/5⌉ = 2 keys — an injection needs m ≤ n and 6 > 5, so the collision-free hash is forbidden by the census before any code exists.',
            ],
            answer: 'h(17) = 2; (17 + 8) mod 5 = 0 = (2 + 3) mod 5; 17 and 32 share bucket 2; some bucket holds at least ⌈6/5⌉ = 2 of any 6 keys — collisions are a census fact, not a bug.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research-flavoured. Prove the pigeonhole ceiling law — if p pigeons roost in q holes (q at least 1), some hole holds at least ⌈p/q⌉ pigeons — from division with remainder, p = qk + r with 0 ≤ r < q, and verify the law at both pinned registers.',
            solution: [
              'Divide with rest: write p = qk + r with 0 ≤ r < q — the division algorithm, as Arithmetic and Number Systems built it in Division with Rest: The Division Algorithm.',
              'Case r = 0: then q divides p and ⌈p/q⌉ = p/q = k. If every hole held at most k − 1, the total would be at most q(k − 1) = qk − q = p − q < p — the flock is unaccounted for. So some hole holds at least k = ⌈p/q⌉.',
              'Case r ≥ 1: then k < p/q < k + 1 (since 0 < r/q < 1), so ⌈p/q⌉ = k + 1. If every hole held at most k, the total would be at most qk = p − r < p — again a contradiction. So some hole holds at least k + 1 = ⌈p/q⌉.',
              'Verify the registers: p = 4, q = 3 — 4 = 3·1 + 1, r = 1 ≥ 1, bound ⌈4/3⌉ = 2 ✓. p = 10, q = 3 — 10 = 3·3 + 1, r = 1 again, bound ⌈10/3⌉ = 4 ✓.',
              'Note the proof’s shape: both cases contradict a CENSUS — the pigeon count is the whole hypothesis; the generalized forms and applications are chapter 4’s ground.',
            ],
            answer: 'Some hole holds at least ⌈p/q⌉: with p = qk + r, r = 0 gives the bound k (else the total is at most p − q < p) and r ≥ 1 gives k + 1 (else at most p − r < p) — verified at ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4.',
          },
          {
            q: 'Research-flavoured (the Cantor door). Show that n ↦ 2n is a bijection from ℕ onto the even naturals 2ℕ, explain why the finite cardinality laws forbid any bijection between a finite set and a proper subset, and state honestly what this proves about infinite sets and which book owns the corridor.',
            solution: [
              'Injectivity: 2a = 2b cancels to a = b — the same cancellation that made 2x on ℤ injective in section one.',
              'Surjectivity onto the evens: any even natural 2m is the image of m — every declared target is somebody’s double. Read with the codomain 2ℕ (not ℕ), the machine is bijective: the codomain is part of the verdict, the warn callout of section one.',
              'The finite refusal: a proper subset of a finite set is strictly smaller, so no bijection exists — bijections need m = n, and the subset has fewer elements; for finite sets, same size by bijection agrees with counting.',
              'The infinite door: ℕ and 2ℕ are the same size by the honest definition — a bijection joins them — even though 2ℕ is a proper subset of ℕ. For infinite sets this is possible; it marks the difference between the finite and the infinite. The doubling machine on ℤ is injective-not-surjective only because its DECLARED codomain ℤ is larger than the image needs.',
              'State the ownership: the full corridor — countability of ℚ, uncountability of ℝ, Cantor’s theorem that every set is strictly smaller than its power set — belongs to Set Theory, named forward; this exercise stands at the door and reads the inscription.',
            ],
            answer: 'n ↦ 2n is a bijection ℕ → 2ℕ (injective by cancellation, surjective onto the evens); a finite set never bijects with a proper subset (it is strictly smaller), so ℕ ↔ 2ℕ marks the infinite — same size by bijection, Cantor’s door — and Set Theory owns the corridor.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The function census',
      latex: '\\bigl|\\{f : A \\to B\\}\\bigr| = n^{m}, \\qquad |A| = m, \\;\\; |B| = n',
      note: 'Every machine, counted: each of the m inputs independently picks among n targets, and the choices multiply — 4³ = 64 machines from a 3-set to a 4-set, and 2³ = 8 from {a, b, c} to {0, 1}, the bit-string census of 1.3 recalled. No size condition: the constant machines always exist.',
    },
    {
      kind: 'formula',
      name: 'The injection census',
      latex: 'n(n-1)(n-2)\\cdots(n-m+1) = \\frac{n!}{(n-m)!}',
      note: 'The falling chain: targets burn as they are used — 5·4·3 = 60 = 5!/2! = 120/2 injections from a 3-set into a 5-set. Once m exceeds n a zero factor appears and the census itself declares the count zero — the algebra echoing the pigeonhole size law m ≤ n.',
    },
    {
      kind: 'formula',
      name: 'The bijection census',
      latex: 'n! = n(n-1)\\cdots 2 \\cdot 1, \\qquad 3! = 6',
      note: 'The perfect pairings of two n-sets — and a bijection from a set to itself is a permutation: the six of a 3-set are 123, 132, 213, 231, 312, 321. Ladder: 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120.',
    },
    {
      kind: 'formula',
      name: 'The inverse-of-composition law',
      latex: '(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}',
      note: 'Socks and shoes — the last machine on is the first machine off. Pinned register: (g∘f)(x) = 5(x + 3) = 5x + 15 undone by (x − 15)/5, with 55/5 − 3 = 8 and 5·8 + 15 = 55 closing the loop both ways.',
    },
    {
      kind: 'formula',
      name: 'The existence law',
      latex: 'f^{-1} : B \\to A \\;\\text{exists} \\;\\Longleftrightarrow\\; f \\;\\text{is bijective}',
      note: 'Both directions: an inverse forces injectivity (apply it to f(a) = f(a′)) and surjectivity (f(f⁻¹(b)) = b); and a bijection read backwards IS a function — surjectivity makes the undo total, injectivity single-valued. The missed 3 and the parity collision are the two half-law refusers.',
    },
    {
      kind: 'formula',
      name: 'The pigeonhole ceiling bound',
      latex: 'p \\text{ pigeons in } q \\text{ holes} \\;\\Longrightarrow\\; \\text{some hole holds at least } \\left\\lceil \\frac{p}{q} \\right\\rceil',
      note: 'q at least 1: the pinned registers are ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4. Proof by division with remainder, p = qk + r — r = 0 gives the bound k, r ≥ 1 gives k + 1, each case contradicting the census. The generalized principle is chapter 4’s ground.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'injective function', def: 'A function f : A → B is said to be injective if f(a) = f(a′) always forces a = a′ — no two distinct inputs share an output, each element of B used AT MOST once as a value. Arrow reading: no two arrows land together. Witness: f(x) = 2x on ℤ, where 2a = 2b cancels to a = b. The working test: assume f(a) = f(a′), cancel, conclude a = a′.' },
        { term: 'surjective function', def: 'A function f : A → B is said to be surjective if for every b in B there exists an a in A with f(a) = b — every element of the codomain occurs as a value, each used AT LEAST once. Arrow reading: every target receives an arrow. Witness: the parity map {1, …, 6} → {0, 1}, both values hit; anti-witness: 2x on ℤ, the odd target 3 missed. The clause is about the machine AND its declared codomain together.' },
        { term: 'bijection', def: 'A function that is injective and surjective at once — a perfect pairing, every target used EXACTLY once: the machine an inverse needs. Witness: x + 1 on ℤ; the six bijections of a 3-set are its permutations. Two sets are said to have the same size when a bijection joins them — the honest definition that opens Cantor’s door, behind which Set Theory owns the corridor.' },
        { term: 'composition of functions', def: 'The series machine: (g∘f)(x) = g(f(x)), read right to left — the machine nearest the input runs first. Legal exactly when the outputs of f fit the inputs of g (the chaining law), and then dom(g∘f) = dom(f), the chain forgetting the middle set. Associative but NOT commutative: (h∘g)∘f = h∘(g∘f) at 27 = 27 on the chain 2 → 3 → 9 → 27, while g∘f(3) = 16 against f∘g(3) = 10 — the bracket may move, the order may not.' },
        { term: 'inverse function', def: 'The undo: g = f⁻¹ satisfies f⁻¹(f(x)) = x and f(f⁻¹(y)) = y — both round trips closed. Exists if and only if f is bijective: surjectivity makes the undo total (the missed 3 would starve it), injectivity single-valued (the collision would double it). Witness: f⁻¹(x) = x − 1 for the shift machine; on chains the socks-and-shoes law (g∘f)⁻¹ = f⁻¹∘g⁻¹ runs it in reverse: 5x + 15 undone by (x − 15)/5 at 55 ↔ 8.' },
        { term: 'permutation', def: 'A bijection from a set to itself — a rearrangement of the elements. A 3-set carries 3! = 6 of them: 123, 132, 213, 231, 312, 321; the census n! is the falling chain run to the floor, each position choosing from what remains: 3·2·1 = 6. The word returns wherever order is the whole message — sequences, sorting, arrangements.' },
        { term: 'pigeonhole principle', def: 'The counting law: if p pigeons roost in q holes (q at least 1), some hole holds at least ⌈p/q⌉ pigeons — 4 pigeons in 3 holes force ⌈4/3⌉ = 2 together, 10 in 3 force ⌈10/3⌉ = 4. Proof by division with remainder, p = qk + r. The generalized forms and applications are chapter 4’s ground; the census form powers the cardinality laws and every hashing collision.' },
        { term: 'the cardinality laws', def: 'The three size laws, all forced by the pigeonhole counting law: an injection from an m-set to an n-set needs m ≤ n (else a forced collision); a surjection needs m ≥ n (else an uncoverable target); a bijection needs m = n (both laws at once). For finite sets, same size by bijection agrees with counting; the definition extends to infinite sets — ℤ same size as the evens — and that corridor belongs to Set Theory.' },
        { term: 'the counting census of functions', def: 'How many machines A → B? All of them: nᵐ — 4³ = 64 for a 3-set into a 4-set, 2³ = 8 bit-string machines of 1.3 recalled. Injections: the falling chain n!/(n−m)! — 5·4·3 = 60 = 5!/2!. Bijections: n! — 3! = 6, the permutations. Surjections: inclusion–exclusion, chapter 4 forward; the smallest case, 2 onto 2, is 4 − 2 = 2 by enumeration. Count by construction: build one machine choice by choice and multiply.' },
        { term: 'the mod machine (x mod n)', def: 'The remainder machine: division with rest writes x = qn + r with 0 ≤ r < n, and x mod n = r. As a function ℤ → {0, …, n − 1} it is the canonical surjection machine — surjective (r ↦ r), never injective (17 mod 5 = 2 = 32 mod 5). Hashing addresses keys by it; the addition law (17 + 8) mod 5 = 0 = (2 + 3) mod 5 lets the arithmetic run piecewise; chapter 5 builds the full theory.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one recalled the machine vocabulary by its Advanced Algebra lesson names — One-to-One and Onto: Classifying the Machines, Composition Machines in Series, Inverse Functions: The Machine Undone — and sharpened it into clauses: f(x) = 2x on ℤ injective but not surjective (the missed 3), the parity map surjective but not injective (the collision), x + 1 bijective. Section two argued the three cardinality laws from the pigeonhole counting law at ⌈4/3⌉ = 2 and ⌈10/3⌉ = 4, and installed same size by bijection as the honest definition, with Cantor’s door named to Set Theory. Section three made composition statutory — the 16-versus-10 register pricing the order, 27 = 27 certifying the bracket. Section four proved the existence law in both directions and ran the socks-and-shoes law on 5x + 15 at 55 ↔ 8. Section five counted the census — 64, 60, 6 — with the six permutations listed and an algorithm enumerating the smallest register whole. Section six walked the census out the computer-science door: mod as the surjection machine at 17 mod 5 = 2, the addition law (17 + 8) mod 5 = 0 = (2 + 3) mod 5, hashing and the pigeonhole guarantee ⌈6/5⌉ = 2. Lesson 1.6 closes the chapter with the product and power-set machines, where the eight = 2³ census of this lesson returns as the subsets. The quiz and the ladder above are the toll; the viewpoint — structures counted before they are built — is yours.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm106 seat:     */
/* green-ink / teal / amber family, the discrete-census hues; every    */
/* hex pinned by the master plan's seat law, the cross-seat collision */
/* law honored — dm106c / f106, never a bare dm / fdm)                */
/* ------------------------------------------------------------------ */
const dm106c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the grid frames
  teal: '#0d9488', // vivid teal — filled cells, census dots, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, witnesses, highlighted pairs
  red: '#dc2626', // vivid red — warnings, verdicts, traps
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f106 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm106 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; NO bare < in text content — use &lt; or reword; the halo    */
/* variant strokes white BEHIND the glyph via paint-order, never       */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const dm106Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm106c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f106}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm106Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm106c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f106}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm106c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm106Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm106c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm106Dot = (x: number, y: number, color = dm106c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm106Circ = (cx: number, cy: number, r: number, color = dm106c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm106Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm106Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm106Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm106c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm106Line(sx, sy, ex, ey, color, w, dash) + dm106Head(x2, y2, ux, uy, color) +
    (both ? dm106Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const dm106Badge = (x: number, y: number, s: string, ring = dm106c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm106c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f106}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm106Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the product grid: the 3 × 2 grid of {1,2,3} ×     */
/* {x,y} with all six (a,b) labels, the pinned witnesses (1,x) and     */
/* (3,y) ringed, and the census |A × B| = 6 = 3·2 as chips             */
/* ------------------------------------------------------------------ */
const dm106F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE PRODUCT GRID — {1,2,3} × {x,y}: SIX ADDRESSES, ONE CENSUS', 13, dm106c.ink, 'middle', '700'))
  const AS = [1, 2, 3]
  const BS = ['x', 'y']
  const x0 = 236, y0 = 118, cw = 148, ch = 94
  // axis names
  parts.push(dm106Txt(x0 + cw, 68, 'B — the second coordinate', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(x0 - 18, 68, 'A — the first', 10.5, dm106c.mid, 'end', '700'))
  // frame + faint separators
  parts.push(dm106Rect(x0, y0, cw * 2, ch * 3, dm106c.paper, 1, dm106c.green, 2.4))
  parts.push(dm106Line(x0 + cw, y0, x0 + cw, y0 + ch * 3, dm106c.faint, 1.4))
  for (let i = 1; i < 3; i++) parts.push(dm106Line(x0, y0 + ch * i, x0 + cw * 2, y0 + ch * i, dm106c.faint, 1.4))
  // column headers
  for (let j = 0; j < 2; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, y0 - 16, `b = ${BS[j]}`, 12, dm106c.mid, 'middle', '700'))
  // the six cells
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      const cx = x0 + cw * j + cw / 2, cy = y0 + ch * i + ch / 2
      const pinned = (i === 0 && j === 0) || (i === 2 && j === 1)
      parts.push(dm106Dot(cx - 46, cy, pinned ? dm106c.orange : dm106c.teal, pinned ? 7.5 : 6.5))
      if (pinned) parts.push(dm106Circ(cx - 46, cy, 12.5, dm106c.amber, 2.2))
      parts.push(dm106Txt(cx - 28, cy + 5, `(${AS[i]},${BS[j]})`, 14.5, pinned ? dm106c.red : dm106c.ink, 'start', '700'))
    }
    parts.push(dm106Txt(x0 - 14, y0 + ch * i + ch / 2 + 4, `a = ${AS[i]}`, 12, dm106c.mid, 'end', '700'))
  }
  // census panel
  parts.push(dm106Txt(648, 150, '|A × B| = 6 = 3·2', 15, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(648, 176, '3 choices of the first coordinate', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(648, 193, '× 2 choices of the second', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(648, 218, 'one cell per pair — the grid IS the census', 10.5, dm106c.tealInk, 'middle', '700'))
  const chips: Array<[number, string, string]> = [[548, '3', dm106c.teal], [608, '2', dm106c.teal], [668, '6', dm106c.orange]]
  for (const [cxx, s, col] of chips) parts.push(dm106Rect(cxx - 20, 238, 40, 30, col, 0.22, dm106c.tealInk, 1.4))
  for (const [cxx, s] of chips) parts.push(dm106Txt(cxx, 258, s, 13, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(578, 258, '×', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(638, 258, '=', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(648, 292, 'the multiplication principle', 10.5, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(648, 326, 'the roster holds (1, x) and (3, y) —', 10, dm106c.ink, 'middle'))
  parts.push(dm106Txt(648, 342, 'engine-pinned members of the six', 10, dm106c.ink, 'middle'))
  // footnotes
  parts.push(dm106Txt(380, 424, 'each cell is ONE ordered pair — the first coordinate names the row (a from A), the second names the column (b from B)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 440, 'the census is a multiplication: 3 rows × 2 columns = 6 cells — |A × B| = 6 = 3·2, the multiplication principle at witness scale', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 456, 'order is the message: the roster holds (1, x) and (3, y); it does NOT hold (x, 1) — the pair (1, x) ≠ (x, 1)', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the square grid A × A on {0,1,2}: nine cells,      */
/* the diagonal 3 tinted, the 6 off-diagonal ringed, the census       */
/* 3 + 6 = 9 = 3²                                                     */
/* ------------------------------------------------------------------ */
const dm106F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE SQUARE GRID — A × A ON {0,1,2}: NINE CELLS, DIAGONAL 3, RINGED 6', 13, dm106c.ink, 'middle', '700'))
  const V = [0, 1, 2]
  const x0 = 150, y0 = 108, cw = 132, ch = 88
  parts.push(dm106Txt(x0 + cw * 1.5, 66, 'the second coordinate', 10.5, dm106c.mid, 'middle', '700'))
  for (let j = 0; j < 3; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, y0 - 14, `b = ${V[j]}`, 11.5, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const cx = x0 + cw * j + cw / 2, cy = y0 + ch * i + ch / 2
      if (i === j) {
        parts.push(dm106Rect(cx - cw / 2 + 3, cy - ch / 2 + 3, cw - 6, ch - 6, dm106c.panel, 0.85, dm106c.sep, 1.4))
        parts.push(dm106Txt(cx, cy + 5, `(${V[i]},${V[j]})`, 14, dm106c.ink, 'middle', '700'))
      } else {
        parts.push(dm106Rect(cx - cw / 2 + 3, cy - ch / 2 + 3, cw - 6, ch - 6, dm106c.paper, 1, dm106c.faint, 1))
        parts.push(dm106Circ(cx, cy, 37, dm106c.red, 2.2, '6 5'))
        parts.push(dm106Txt(cx, cy + 5, `(${V[i]},${V[j]})`, 14, dm106c.ink, 'middle', '700'))
      }
    }
    parts.push(dm106Txt(x0 - 12, y0 + ch * i + ch / 2 + 4, `a = ${V[i]}`, 11.5, dm106c.mid, 'end', '700'))
  }
  // right-hand annotations
  parts.push(dm106Txt(656, 138, 'THE DIAGONAL — 3', 11.5, dm106c.amber, 'middle', '700'))
  parts.push(dm106Txt(656, 157, '(0,0), (1,1), (2,2)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(656, 173, 'first = second — the identity', 10, dm106c.tealInk, 'middle'))
  parts.push(dm106Txt(656, 212, 'THE RINGED SIX — 6', 11.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(656, 231, 'a ≠ b: distinct elements', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(656, 248, '3 × 2 = 6 = 3·2 ordered pairs', 10.5, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(656, 288, '|A × A| = 9 = 3²', 13, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(656, 308, 'the square census', 10.5, dm106c.mid, 'middle'))
  parts.push(dm106Txt(656, 340, '3 + 6 = 9 — the split', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(656, 356, 'is structural, not lucky', 10.5, dm106c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 424, 'the diagonal three — (0,0), (1,1), (2,2) — are the ordered pairs whose coordinates match: section three names this the IDENTITY relation, one pair per element', 9.97, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 440, 'the ringed six are the ordered pairs of DISTINCT elements: 3 choices for the first coordinate, then 2 for the second — 6 = 3·2 again', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 456, '3 + 6 = 9 = 3² — the square grid is the census of A × A, and both halves of the split are structural', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the order law against the set law: (1,2) ≠ (2,1)  */
/* as two different grid dots on the left; {1,2} = {2,1} as one       */
/* blob on the right                                                  */
/* ------------------------------------------------------------------ */
const dm106F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE ORDER LAW AGAINST THE SET LAW — TWO DOTS VERSUS ONE BLOB', 13, dm106c.ink, 'middle', '700'))
  // left panel: ordered pairs
  parts.push(dm106Rect(44, 46, 336, 268, dm106c.panel, 0.5, dm106c.sep, 1.4))
  parts.push(dm106Txt(212, 68, 'ORDERED PAIRS — the grid keeps them apart', 11.5, dm106c.tealInk, 'middle', '700'))
  const x0 = 118, y0 = 100, cw = 96, ch = 78
  for (let j = 0; j < 2; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, y0 - 8, `a = ${j + 1}`, 10.5, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 2; i++) parts.push(dm106Txt(x0 - 8, y0 + ch * i + ch / 2 + 4, `b = ${i + 1}`, 10.5, dm106c.mid, 'end', '700'))
  const cells: Array<[number, number, string]> = [[0, 1, '(1,2)'], [1, 0, '(2,1)']]
  for (const [j, i, lab] of cells) {
    const cx = x0 + cw * j + cw / 2, cy = y0 + ch * i + ch / 2
    parts.push(dm106Rect(cx - cw / 2 + 3, cy - ch / 2 + 3, cw - 6, ch - 6, dm106c.white, 1, dm106c.orange, 2))
    parts.push(dm106Dot(cx - 26, cy, dm106c.orange, 7))
    parts.push(dm106Txt(cx - 10, cy + 5, lab, 14, dm106c.ink, 'start', '700'))
  }
  parts.push(dm106Txt(214, 184, '≠', 24, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(212, 290, 'two DIFFERENT pairs — swap the', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(212, 306, 'coordinates, change the address', 10.5, dm106c.ink, 'middle'))
  // right panel: the set
  parts.push(dm106Rect(380, 46, 336, 268, dm106c.panel2, 0.5, dm106c.sep, 1.4))
  parts.push(dm106Txt(548, 68, 'SETS — the braces forget the order', 11.5, dm106c.tealInk, 'middle', '700'))
  parts.push(`<ellipse cx="548" cy="170" rx="104" ry="58" fill="${dm106c.faint}" fill-opacity="0.35" stroke="${dm106c.teal}" stroke-width="2.6"/>`)
  parts.push(dm106Txt(516, 176, '1', 16, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(582, 166, '2', 16, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(548, 258, '{1,2} = {2,1} — ONE set, two listings', 12, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(548, 278, 'membership keeps a census, not a sequence', 10, dm106c.ink, 'middle'))
  // the two laws
  parts.push(dm106Txt(380, 346, 'the pair law: (a, b) = (c, d) exactly when a = c AND b = d — so (1, 2) ≠ (2, 1), and (1, x) ≠ (x, 1)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 364, 'the set law: {1, 2} = {2, 1} — one set; order of listing is a courtesy of the writer, not a fact about the set', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 382, 'order is the product’s whole point: the census |A × B| = mn needs the mn pairs DISTINCT, and the pair law is what keeps them so', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the outfit census: the 2 × 3 × 4 branching tree    */
/* with 24 leaves, one highlighted path, and the chip census          */
/* 2 × 3 × 4 = 24                                                     */
/* ------------------------------------------------------------------ */
const dm106F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE OUTFIT CENSUS — 2 × 3 × 4 = 24, AS A TREE', 13, dm106c.ink, 'middle', '700'))
  const leafY = (i: number): number => 66 + i * 14.6
  const trY = (k: number): number => (leafY(4 * k) + leafY(4 * k + 3)) / 2
  const shY = (s: number): number => (trY(3 * s) + trY(3 * s + 2)) / 2
  const rootY = (shY(0) + shY(1)) / 2
  const RX = 78, SX = 222, TX = 404, LX = 566
  // level headers
  parts.push(dm106Txt(RX, 44, 'start', 10, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(SX, 44, '2 shirts', 10, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(TX, 44, '6 = 2·3 pairs', 10, dm106c.mid, 'middle', '600'))
  parts.push(dm106Txt(LX, 44, '24 = 2·3·4 leaves', 10, dm106c.mid, 'middle', '600'))
  // edges
  for (let s = 0; s < 2; s++) parts.push(dm106Line(RX, rootY, SX, shY(s), dm106c.teal, 2.2))
  for (let s = 0; s < 2; s++) for (let k = 0; k < 3; k++) parts.push(dm106Line(SX, shY(s), TX, trY(3 * s + k), dm106c.teal, 1.7))
  for (let k = 0; k < 6; k++) for (let c = 0; c < 4; c++) parts.push(dm106Line(TX, trY(k), LX, leafY(4 * k + c), dm106c.teal, 1.1))
  // one highlighted path: start → shirt 1 → trousers → shoes → one leaf
  parts.push(dm106Line(RX, rootY, SX, shY(0), dm106c.amber, 3.2))
  parts.push(dm106Line(SX, shY(0), TX, trY(1), dm106c.amber, 3.2))
  parts.push(dm106Line(TX, trY(1), LX, leafY(5), dm106c.amber, 3.2))
  // nodes
  parts.push(dm106Dot(RX, rootY, dm106c.ink, 6))
  for (let s = 0; s < 2; s++) parts.push(dm106Dot(SX, shY(s), dm106c.teal, 5.5))
  for (let k = 0; k < 6; k++) parts.push(dm106Dot(TX, trY(k), dm106c.teal, 4.5))
  for (let i = 0; i < 24; i++) parts.push(dm106Dot(LX, leafY(i), i === 5 ? dm106c.orange : dm106c.teal, i === 5 ? 6 : 3.2))
  parts.push(dm106Halo(LX + 16, leafY(5) + 4, 'one outfit = one leaf', 10, dm106c.orange, 'start', '700'))
  // the multipliers between levels
  parts.push(dm106Txt(150, 208, '×2', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(313, 208, '×3', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(485, 208, '×4', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(150, 226, 'shirts', 9.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(313, 226, 'trousers', 9.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(485, 226, 'shoes', 9.5, dm106c.red, 'middle', '700'))
  // the chip census
  const chips: Array<[number, string, string]> = [[268, '2', dm106c.teal], [358, '3', dm106c.teal], [448, '4', dm106c.teal], [548, '24', dm106c.orange]]
  for (const [cxx, s, col] of chips) parts.push(dm106Rect(cxx - 20, 420, 40, 30, col, 0.22, dm106c.tealInk, 1.4))
  for (const [cxx, s] of chips) parts.push(dm106Txt(cxx, 440, s, 13, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(313, 440, '×', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(403, 440, '×', 13, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(498, 440, '=', 13, dm106c.red, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 462, 'each level multiplies: 2 shirts × 3 trousers × 4 shoes — the census at the leaves is 2·3·4 = 24, one leaf per complete outfit', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 478, 'the tree is the multiplication principle drawn: every choice spawns the next level’s choices, and the leaves are the completed censuses', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 494, '24 outfits — engine-pinned — and the SAME law prices the chessboard 8×8 = 64 and the roster 6 = 3·2: one multiplication principle, every register', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 504, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the divisibility relation on D = {1,2,3,4,6,12}   */
/* as a 6 × 6 zero-one matrix: 18 filled cells, row counts            */
/* 6, 4, 3, 2, 2, 1 annotated, diagonal always filled                  */
/* ------------------------------------------------------------------ */
const dm106F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE DIVISIBILITY RELATION — 18 PAIRS ON D = {1,2,3,4,6,12}', 13, dm106c.ink, 'middle', '700'))
  const D = [1, 2, 3, 4, 6, 12]
  const x0 = 196, y0 = 100, cw = 58, ch = 52
  parts.push(dm106Txt(370, 62, 'b — what gets divided', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(188, 62, 'a — the divider', 10.5, dm106c.mid, 'end', '700'))
  for (let j = 0; j < 6; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, 86, `b=${D[j]}`, 10.5, dm106c.mid, 'middle', '700'))
  const counts: number[] = []
  let total = 0
  for (let i = 0; i < 6; i++) {
    let c = 0
    for (let j = 0; j < 6; j++) {
      const cx = x0 + cw * j, cy = y0 + ch * i
      if (D[j] % D[i] === 0) {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.teal, 0.82, i === j ? dm106c.amber : dm106c.tealInk, i === j ? 2.2 : 0.8))
        c++
      } else {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.paper, 1, dm106c.faint, 0.8))
      }
    }
    counts.push(c)
    total += c
  }
  const mults = ['all of D', '2, 4, 6, 12', '3, 6, 12', '4, 12', '6, 12', '12 alone']
  for (let i = 0; i < 6; i++) {
    const cy = y0 + ch * i + ch / 2
    parts.push(dm106Txt(188, cy + 4, `a=${D[i]}`, 10.5, dm106c.mid, 'end', '700'))
    parts.push(dm106Txt(556, cy + 4, `${counts[i]}`, 13, dm106c.orange, 'start', '700'))
    parts.push(dm106Txt(580, cy + 4, `— ${mults[i]}`, 10, dm106c.ink, 'start', '600'))
  }
  parts.push(dm106Txt(370, 438, `6 + 4 + 3 + 2 + 2 + 1 = ${total} filled cells — |R| = ${total} of the 36 cells of D × D`, 11.5, dm106c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 460, 'read a row: 1 divides all 6 elements; 2 divides 4 — the pairs (2,2), (2,4), (2,6), (2,12); 3 divides 3 — (3,3), (3,6), (3,12); 4 divides 2 — (4,4), (4,12)', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 476, 'the last rows: 6 divides 2 — (6,6), (6,12); 12 divides 1 — (12,12) alone; the amber-stroked DIAGONAL is always filled: every element divides itself', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 492, 'a relation is a SUBSET of D × D — 18 of the 36 pairs: the matrix inks exactly its membership, and the row census 6, 4, 3, 2, 2, 1 totals 18', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the power-set ladder: rungs 1 → 2 → 4 → 8 with    */
/* the full rosters at every rung (∅; ∅,{1}; all four; all eight)     */
/* and ×2 doubling arrows at the right                                  */
/* ------------------------------------------------------------------ */
const dm106F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE POWER-SET LADDER — 1 → 2 → 4 → 8, EVERY ROSTER LISTED', 13, dm106c.ink, 'middle', '700'))
  const chip = (x: number, y: number, w: number, label: string, hot = false): string =>
    dm106Rect(x, y - 13, w, 26, hot ? dm106c.panel2 : dm106c.panel, 0.6, hot ? dm106c.orange : dm106c.tealInk, 1.2) +
    dm106Txt(x + w / 2, y + 4.5, label, 11.5, dm106c.ink, 'middle', '700')
  // headers
  parts.push(dm106Txt(160, 50, 'the set A', 10.5, dm106c.mid, 'end', '700'))
  parts.push(dm106Txt(380, 50, 'the roster of ℘(A) — every subset listed', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(690, 50, '|℘(A)|', 10.5, dm106c.mid, 'middle', '700'))
  // rung 0: A = ∅
  const y0 = 88
  parts.push(dm106Txt(160, y0 + 4, 'A = ∅', 11.5, dm106c.ink, 'end', '700'))
  parts.push(chip(170, y0, 30, '∅'))
  parts.push(dm106Txt(690, y0 + 5, '1', 13, dm106c.orange, 'middle', '700'))
  // rung 1: A = {1}
  const y1 = 158
  parts.push(dm106Txt(160, y1 + 4, 'A = {1}', 11.5, dm106c.ink, 'end', '700'))
  parts.push(chip(170, y1, 30, '∅'))
  parts.push(chip(208, y1, 36, '{1}'))
  parts.push(dm106Txt(690, y1 + 5, '2', 13, dm106c.orange, 'middle', '700'))
  // rung 2: A = {1,2} — the full four-roster, the pinned display
  const y2 = 252
  parts.push(dm106Txt(160, y2 + 4, 'A = {1,2}', 11.5, dm106c.ink, 'end', '700'))
  parts.push(chip(170, y2, 32, '∅'))
  parts.push(chip(210, y2, 42, '{1}'))
  parts.push(chip(260, y2, 42, '{2}'))
  parts.push(chip(310, y2, 56, '{1,2}', true))
  parts.push(dm106Txt(388, y2 + 4, '— all four, engine-pinned', 10.5, dm106c.tealInk, 'start', '700'))
  parts.push(dm106Txt(690, y2 + 5, '4', 13, dm106c.orange, 'middle', '700'))
  // rung 3: A = {1,2,3} — all eight
  const y3 = 344
  parts.push(dm106Txt(160, y3 + 4, 'A = {1,2,3}', 11.5, dm106c.ink, 'end', '700'))
  const roster: Array<[number, string, boolean]> = [
    [170, '∅', false], [202, '{1}', false], [250, '{2}', false], [298, '{3}', false],
    [346, '{1,2}', false], [410, '{1,3}', true], [474, '{2,3}', false], [538, '{1,2,3}', false],
  ]
  for (const [cxx, lab, hot] of roster) {
    const w = lab.length * 8 + 18
    parts.push(chip(cxx, y3, w, lab, hot))
  }
  parts.push(dm106Txt(380, 378, '— all eight subsets of {1,2,3}, listed in full', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(690, y3 + 5, '8', 13, dm106c.orange, 'middle', '700'))
  // doubling arrows at the right
  const rungY = [y0, y1, y2, y3]
  for (let r = 0; r < 3; r++) {
    parts.push(dm106Arrow(690, rungY[r] + 14, 690, rungY[r + 1] - 14, dm106c.red, 1.8))
    parts.push(dm106Txt(712, (rungY[r] + rungY[r + 1]) / 2 + 4, '×2', 11, dm106c.red, 'middle', '700'))
  }
  // the doubling strip
  parts.push(dm106Txt(380, 410, 'the doubling census: 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8', 12.5, dm106c.ink, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 438, 'the ladder: 1 → 2 → 4 → 8 — each element added to A DOUBLES the subset census, because every existing subset returns twice: once with the newcomer out, once with it in', 9.03, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 454, 'rung two carries the full roster: ℘({1,2}) = ∅, {1}, {2}, {1,2} — four subsets of a two-element set; rung three lists all eight, with {1,3} highlighted as the bit-string bridge of Figure F7', 8.84, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 470, 'the subset census |℘(A)| = 2ⁿ — argued by the bit-string bijection of section five, and proved by induction in chapter 3, the door named forward', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 484, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the bit-string bijection: the 8 subsets of         */
/* {1,2,3} paired one-to-one with the 8 strings 000…111, the four      */
/* pinned pairings highlighted in amber                                */
/* ------------------------------------------------------------------ */
const dm106F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE BIT-STRING BIJECTION — 8 SUBSETS PAIRED WITH 000 … 111', 13, dm106c.ink, 'middle', '700'))
  const subs = ['∅', '{3}', '{2}', '{2,3}', '{1}', '{1,3}', '{1,2}', '{1,2,3}']
  const strs = ['000', '001', '010', '011', '100', '101', '110', '111']
  const pinned = [true, false, true, false, false, true, false, true]
  parts.push(dm106Txt(170, 48, 'the 8 subsets of {1,2,3}', 10.5, dm106c.mid, 'middle', '700'))
  parts.push(dm106Txt(590, 48, 'the 8 bit strings of length 3', 10.5, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const y = 78 + i * 42
    const hot = pinned[i]
    const wL = subs[i].length * 8 + 18
    parts.push(dm106Rect(170 - wL / 2, y - 13, wL, 26, hot ? dm106c.panel2 : dm106c.panel, 0.6, hot ? dm106c.orange : dm106c.tealInk, 1.2))
    parts.push(dm106Txt(170, y + 4.5, subs[i], 11.5, dm106c.ink, 'middle', '700'))
    parts.push(dm106Arrow(170 + wL / 2 + 8, y, 590 - 30, y, hot ? dm106c.amber : dm106c.teal, hot ? 2.4 : 1.6, '', true))
    parts.push(dm106Rect(590 - 24, y - 13, 48, 26, hot ? dm106c.panel2 : dm106c.panel, 0.6, hot ? dm106c.orange : dm106c.tealInk, 1.2))
    parts.push(dm106Txt(590, y + 4.5, strs[i], 12, hot ? dm106c.red : dm106c.tealInk, 'middle', '700'))
  }
  parts.push(dm106Txt(380, 400, 'a BIJECTION — one arrow per subset, one arrow per string, both directions honest', 11.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(380, 420, 'position 1 · position 2 · position 3 — a 1 means the element is IN the subset, a 0 means it is OUT', 10.5, dm106c.ink, 'middle'))
  // footnotes
  parts.push(dm106Txt(380, 444, 'the dictionary, both directions: ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101, {1,2,3} ↔ 111 — four of the eight pairings, engine-pinned; the other four fill the same table', 10.17, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 460, '8 subsets on the left, 8 strings on the right, ONE pairing between them: the same census 2³ = 8 read on both sides — subsets, functions, strings, one bijection in three costumes', 8.87, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 476, 'the ch.8 door: the right-hand column is the Boolean algebra of chapter 8 — union is OR, intersection is AND, complement is NOT; 1.2’s connectives return as set operations', 9.13, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: the six stations         */
/* 1.1 → 1.6 on the chapter spine above, the book’s ch.2–ch.9 doors     */
/* below, with the ch.5 ground and the ch.8 bridge flagged             */
/* ------------------------------------------------------------------ */
const dm106F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'THE CHAPTER SYNTHESIS MAP — SIX STATIONS, SEVEN DOORS AHEAD', 13, dm106c.ink, 'middle', '700'))
  // the chapter spine
  const stations: Array<{ x: number; tag: string; l1: string; l2: string; ring: string }> = [
    { x: 85, tag: '1.1', l1: 'the viewpoint', l2: 'BETWEEN the referee', ring: dm106c.teal },
    { x: 195, tag: '1.2', l1: 'logic toolkit', l2: 'the 4-row tables', ring: dm106c.teal },
    { x: 305, tag: '1.3', l1: 'sets, functions', l2: '31 by inclusion-exclusion', ring: dm106c.teal },
    { x: 415, tag: '1.4', l1: 'proof costumes', l2: 'contrapositive, √2', ring: dm106c.teal },
    { x: 525, tag: '1.5', l1: 'the machines', l2: 'g∘f(3) = 16 ≠ 10', ring: dm106c.teal },
    { x: 635, tag: '1.6', l1: 'products &amp; power sets', l2: 'THIS LESSON — the close', ring: dm106c.orange },
  ]
  parts.push(dm106Line(50, 122, 706, 122, dm106c.green, 4))
  parts.push(dm106Head(710, 122, 1, 0, dm106c.green))
  for (const s of stations) {
    parts.push(dm106Badge(s.x, 122, s.tag, s.ring))
    parts.push(dm106Txt(s.x, 88, s.l1, 10.5, dm106c.ink, 'middle', '700'))
    parts.push(dm106Txt(s.x, 104, s.l2, 9.5, dm106c.mid, 'middle', '600'))
  }
  parts.push(dm106Txt(50, 64, 'THE CHAPTER — six stations, one spine', 10.5, dm106c.tealInk, 'start', '700'))
  // the flagged arrows from 1.6 to the ch.5 and ch.8 doors
  parts.push(dm106Arrow(635, 141, 380, 258, dm106c.amber, 1.8, '6 4'))
  parts.push(dm106Halo(492, 196, 'ch.5’s ground is laid HERE', 10, dm106c.amber, 'middle', '700'))
  parts.push(dm106Arrow(635, 141, 572, 258, dm106c.orange, 1.8, '6 4'))
  parts.push(dm106Halo(638, 216, 'the bit strings cashed', 10, dm106c.orange, 'middle', '700'))
  // the doors ahead
  parts.push(dm106Txt(380, 252, 'THE BOOK AHEAD — seven doors, one spine', 10.5, dm106c.tealInk, 'middle', '700'))
  const doors: Array<{ x: number; t1: string; t2: string | string[]; ring: string; hot: boolean }> = [
    { x: 92, t1: 'ch.2 — algorithms', t2: 'growth, complexity', ring: dm106c.teal, hot: false },
    { x: 188, t1: 'ch.3 — induction', t2: 'the 2ⁿ proof’s home', ring: dm106c.teal, hot: false },
    { x: 284, t1: 'ch.4 — counting', t2: ['handshakes', 'industrial'], ring: dm106c.teal, hot: false },
    { x: 380, t1: 'ch.5 — relations', t2: 'ground: THIS lesson', ring: dm106c.amber, hot: true },
    { x: 476, t1: 'ch.6–7 — graphs', t2: 'vertices, edges, trees', ring: dm106c.teal, hot: false },
    { x: 572, t1: 'ch.8 — Boolean', t2: 'the strings’ algebra', ring: dm106c.orange, hot: true },
    { x: 668, t1: 'ch.9 — machines', t2: 'finite states, gates', ring: dm106c.teal, hot: false },
  ]
  for (const d of doors) {
    parts.push(dm106Rect(d.x - 46, 266, 92, 56, d.hot ? dm106c.panel2 : dm106c.panel, 0.55, d.ring, d.hot ? 2.2 : 1.4))
    parts.push(dm106Txt(d.x, 288, d.t1, 10.5, dm106c.ink, 'middle', '700'))
    const t2Lines = Array.isArray(d.t2) ? d.t2 : [d.t2]
    const t2y = (j: number): number => (Array.isArray(d.t2) ? 304 + j * 14 : 306)
    t2Lines.forEach((t2, j) => parts.push(dm106Txt(d.x, t2y(j), t2, 9.5, dm106c.mid, 'middle', '600')))
  }
  // footnotes
  parts.push(dm106Txt(380, 352, 'the chapter in one page: 1.1 the viewpoint, 1.2 the logic, 1.3 the sets and functions, 1.4 the proof costumes, 1.5 the machines, 1.6 the products and power sets — six stations, one spine', 8.53, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 368, 'the doors: ch.2 algorithms, ch.3 induction (the 2ⁿ proof’s formal home), ch.4 counting, ch.5 relations (ground laid in this lesson), ch.6–7 graphs and trees, ch.8 Boolean algebra, ch.9 machines', 8.21, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 384, 'the synthesis census table carries the cargoes; the registers 6, 9, 18, 24 and the ladder 1, 2, 4, 8 are the chapter’s cash — every door ahead spends them', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 398, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the 18 worked on the matrix, row by row, with  */
/* the running total 6 → 10 → 13 → 15 → 17 → 18 and the diagonal split  */
/* 6 + 12                                                             */
/* ------------------------------------------------------------------ */
const dm106S1 = (): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'S1 — THE 18 WORKED: ROW BY ROW, WITH THE RUNNING TOTAL', 13, dm106c.ink, 'middle', '700'))
  const D = [1, 2, 3, 4, 6, 12]
  const x0 = 120, y0 = 70, cw = 46, ch = 40
  for (let j = 0; j < 6; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, 60, `${D[j]}`, 10, dm106c.mid, 'middle', '700'))
  let run = 0
  const adds = [6, 4, 3, 2, 2, 1]
  for (let i = 0; i < 6; i++) {
    let c = 0
    for (let j = 0; j < 6; j++) {
      const cx = x0 + cw * j, cy = y0 + ch * i
      if (D[j] % D[i] === 0) {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.teal, 0.82, i === j ? dm106c.amber : dm106c.tealInk, i === j ? 2 : 0.8))
        c++
      } else {
        parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.paper, 1, dm106c.faint, 0.8))
      }
    }
    run += c
    const cy = y0 + ch * i + ch / 2
    parts.push(dm106Txt(112, cy + 4, `${D[i]}`, 10, dm106c.mid, 'end', '700'))
    parts.push(dm106Txt(408, cy + 4, `+${adds[i]}`, 11, dm106c.red, 'start', '700'))
    parts.push(dm106Txt(448, cy + 4, `→ ${run}`, 11.5, dm106c.ink, 'start', '700'))
  }
  parts.push(dm106Halo(588, 190, 'the running total:', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(588, 212, '6 → 10 → 13 → 15 → 17 → 18', 11, dm106c.ink, 'middle', '700'))
  parts.push(dm106Txt(588, 240, '6 + 4 + 3 + 2 + 2 + 1 = 18', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(588, 268, 'the diagonal contributes 6 of', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(588, 284, 'the 18 — every a divides a —', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(588, 300, 'and 12 more pairs off it', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(588, 330, 'identity 3 on a 3-set;', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(588, 346, 'full 9 = |A × A|;', 10.5, dm106c.tealInk, 'middle', '700'))
  parts.push(dm106Txt(588, 362, 'divisibility 18 of 36 on D', 10.5, dm106c.tealInk, 'middle', '700'))
  // footnotes
  parts.push(dm106Txt(380, 392, 'the honest method: take the census row by row — 1 divides all 6; 2 divides 4; 3 divides 3; 4 divides 2; 6 divides 2; 12 divides 1 — and never trust a shortcut over the running total', 8.83, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 408, '18 is not half of 36 by law: it is the SUM of the row counts — a coincidence worth noticing, and worth refusing as a method', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 424, 'The 18 divisibility pairs worked on the matrix: the running total 6, 10, 13, 15, 17, 18 with row additions and the diagonal split of 6 plus 12', 'A six-by-six zero-one matrix with teal filled cells where the row value divides the column value, the diagonal stroked amber. To the right of each row, a red addition label reads plus 6, plus 4, plus 3, plus 2, plus 2 and plus 1, with the running totals 6, 10, 13, 15, 17 and 18. A right-hand panel states the sum 6 + 4 + 3 + 2 + 2 + 1 = 18, that the diagonal contributes 6 of the 18 with 12 off it, and the extremes identity 3, full 9 and divisibility 18 of 36. Footnotes advise the row-by-row method and warn against the half-of-36 shortcut.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the 8-roster listing against the doubling      */
/* ladder: eight subset chips on the left, 1 → 2 → 4 → 8 on the right  */
/* ------------------------------------------------------------------ */
const dm106S2 = (): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'S2 — THE EIGHT ROSTERS AGAINST THE DOUBLING LADDER', 13, dm106c.ink, 'middle', '700'))
  const chip = (x: number, y: number, label: string, w = 0): string => {
    const wd = w || (label.length * 8 + 18)
    return dm106Rect(x, y - 13, wd, 26, dm106c.panel, 0.6, dm106c.tealInk, 1.2) +
      dm106Txt(x + wd / 2, y + 4.5, label, 11.5, dm106c.ink, 'middle', '700')
  }
  parts.push(dm106Txt(190, 48, 'the roster of ℘({1,2,3}) — all eight', 10.5, dm106c.mid, 'middle', '700'))
  const left: Array<[number, number, string]> = [
    [90, 90, '∅'], [220, 90, '{1}'], [90, 150, '{2}'], [220, 150, '{3}'],
    [90, 210, '{1,2}'], [220, 210, '{1,3}'], [90, 270, '{2,3}'], [220, 270, '{1,2,3}'],
  ]
  for (const [cxx, y, lab] of left) parts.push(chip(cxx, y, lab))
  parts.push(dm106Txt(155, 318, 'eight subsets, listed — nothing skipped', 10.5, dm106c.tealInk, 'middle', '700'))
  // the doubling ladder
  parts.push(dm106Txt(580, 48, 'the doubling ladder', 10.5, dm106c.mid, 'middle', '700'))
  const ladder: Array<[number, string, string]> = [[80, '1', '2⁰'], [160, '2', '2¹'], [240, '4', '2²'], [320, '8', '2³']]
  for (const [y, v, sup] of ladder) {
    parts.push(dm106Rect(548, y - 16, 40, 32, dm106c.teal, 0.2, dm106c.tealInk, 1.4))
    parts.push(dm106Txt(568, y + 5, v, 14, dm106c.ink, 'middle', '700'))
    parts.push(dm106Txt(620, y + 4, `= ${sup}`, 11, dm106c.mid, 'start', '700'))
  }
  for (let k = 0; k < 3; k++) {
    parts.push(dm106Arrow(568, ladder[k][0] + 20, 568, ladder[k + 1][0] - 20, dm106c.red, 1.8))
  }
  parts.push(dm106Txt(646, 200, '×2', 11, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(646, 280, '×2', 11, dm106c.red, 'middle', '700'))
  parts.push(dm106Halo(580, 372, 'eight rosters = 2³ = 8 — one census', 11.5, dm106c.red, 'middle', '700'))
  parts.push(dm106Arrow(400, 330, 470, 356, dm106c.amber, 2))
  parts.push(dm106Arrow(400, 200, 470, 176, dm106c.amber, 2))
  // footnotes
  parts.push(dm106Txt(380, 396, 'the listing is the proof of no-overcounting: eight DISTINCT subsets, each appearing exactly once — the roster and the ladder agree at 8, and the bijection of section five explains WHY they must', 8.13, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 412, 'each rung doubles: |℘(∅)| = 1, |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — and the ladder continues 16, 32, 64, ⋯ by the same split', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 428, 'The eight subsets of {1,2,3} listed as chips on the left against the doubling ladder 1, 2, 4, 8 on the right, joined as one census of 8 = 2³', 'A left panel lists the eight subsets as chips: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}, arranged two by four. A right panel shows a vertical ladder of chips 1, 2, 4 and 8 labelled as 2⁰, 2¹, 2² and 2³, joined by red times-two arrows. Amber arrows connect the two panels, and a haloed line reads eight rosters = 2³ = 8 — one census. Footnotes state that the listing proves no overcounting and that each rung doubles.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the handshakes contrast: the 6 × 6 grid with   */
/* 30 ordered off-diagonal cells against the 15 unordered pair chips   */
/* ------------------------------------------------------------------ */
const dm106S3 = (): string => {
  const parts: string[] = []
  parts.push(dm106Txt(380, 18, 'S3 — THE HANDSHAKES CONTRAST: 30 ORDERED VERSUS 15 UNORDERED', 13, dm106c.ink, 'middle', '700'))
  const P = ['A', 'B', 'C', 'D', 'E', 'F']
  const x0 = 88, y0 = 74, cw = 41, ch = 35
  parts.push(dm106Txt(206, 54, 'ordered pairs — the 6 × 6 grid', 10.5, dm106c.mid, 'middle', '700'))
  for (let j = 0; j < 6; j++) parts.push(dm106Txt(x0 + cw * j + cw / 2, 68, P[j], 10, dm106c.mid, 'middle', '700'))
  for (let i = 0; i < 6; i++) {
    parts.push(dm106Txt(80, y0 + ch * i + ch / 2 + 3, P[i], 10, dm106c.mid, 'end', '700'))
    for (let j = 0; j < 6; j++) {
      const cx = x0 + cw * j, cy = y0 + ch * i
      if (i === j) parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.panel, 0.8, dm106c.amber, 1.6))
      else parts.push(dm106Rect(cx + 1, cy + 1, cw - 2, ch - 2, dm106c.orange, 0.55, dm106c.orange, 0.7))
    }
  }
  parts.push(dm106Txt(206, 310, 'off-diagonal: 6·5 = 30 ordered pairs', 11, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(206, 328, 'the diagonal 6 = no self-handshakes', 10.5, dm106c.tealInk, 'middle', '600'))
  // the 15 unordered chips: 3 columns of 5
  parts.push(dm106Txt(578, 54, 'unordered pairs — halved', 10.5, dm106c.mid, 'middle', '700'))
  const pairs = ['AB', 'AC', 'AD', 'AE', 'AF', 'BC', 'BD', 'BE', 'BF', 'CD', 'CE', 'CF', 'DE', 'DF', 'EF']
  for (let k = 0; k < 15; k++) {
    const col = Math.floor(k / 5), row = k % 5
    const cx = 424 + col * 102, cy = 86 + row * 42
    parts.push(dm106Rect(cx, cy - 13, 62, 26, dm106c.panel, 0.6, dm106c.tealInk, 1.2))
    parts.push(dm106Txt(cx + 31, cy + 4.5, pairs[k], 11.5, dm106c.ink, 'middle', '700'))
  }
  parts.push(dm106Txt(578, 310, '30 ÷ 2 = 15 = C(6,2)', 12, dm106c.red, 'middle', '700'))
  parts.push(dm106Txt(578, 328, 'one chip per unordered pair', 10.5, dm106c.tealInk, 'middle', '600'))
  // footnotes
  parts.push(dm106Txt(380, 356, 'each unordered pair was counted TWICE in the grid — (A,B) at one cell and (B,A) at its mirror — so the honest unordered census halves the ordered one', 10.5, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 372, 'the grid is People × People: 36 cells, diagonal 6 (the identity relation in costume), off-diagonal 30 = 6·5 — the product census and the order law doing the counting', 9.66, dm106c.ink, 'middle'))
  parts.push(dm106Txt(380, 388, 'divide by 2 exactly when the pair is unordered — the handshake law, chapter 4’s first client and this lesson’s closing contrast', 10.5, dm106c.tealInk, 'middle'))
  return dm106Svg(760, 402, 'The handshake contrast: a six-by-six ordered grid with 30 orange off-diagonal cells and 6 amber diagonal cells against fifteen unordered pair chips, 30 versus 15', 'Left: a six-by-six grid labelled A through F on both axes, with the thirty off-diagonal cells filled orange and the six diagonal cells filled amber, annotated off-diagonal 6·5 = 30 ordered pairs and the diagonal 6 = no self-handshakes. Right: fifteen chips AB, AC, AD, AE, AF, BC, BD, BE, BF, CD, CE, CF, DE, DF, EF arranged in three columns, annotated 30 ÷ 2 = 15 = C(6,2). Footnotes explain the double counting, the product census reading, and the divide-by-two law for unordered pairs.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 1.6 — the chapter synthesis close       */
/* ------------------------------------------------------------------ */
export const lessonDm106: Lesson = {
  id: 'dm-cartesian-products-and-power-sets',
  number: '1.6',
  title: 'Cartesian Products and Power Sets',
  concepts: [
    'ordered pair',
    'cartesian product',
    'tuples and coordinates',
    'relations as subsets of a product',
    'the power set',
    'the bit-string bijection',
    'the subset census 2ⁿ',
  ],
  objectives: [
    'Define the ordered pair and the cartesian product from their formal clauses, list the six pairs of {1,2,3} × {x,y}, and enforce the order law (1,x) ≠ (x,1) against the set law {1,2} = {2,1}',
    'Run the product censuses: |A × B| = 6 = 3·2 at the pinned roster, the 9 = 3 + 6 diagonal split of A × A on {0,1,2}, and the outfit census 2·3·4 = 24 by the multiplication principle',
    'Read coordinates as addresses on grids — the chessboard’s 8×8 = 64 squares, the plane ℝ × ℝ — and connect the product census to the coordinate-geometry address machine cross-referenced by lesson name',
    'Define a relation from A to B as a subset of A × B, work the divisibility census of 18 pairs on {1,2,3,4,6,12} row by row, and price the extremes — the identity relation’s 3 and the full relation’s 9',
    'Build the power set ℘(A), list every roster up to |℘({1,2,3})| = 8, and argue the subset census |℘(A)| = 2ⁿ through the bit-string bijection {1,3} ↔ 101, ∅ ↔ 000',
    'Harvest the chapter: recite what lessons 1.1 through 1.6 installed, price the handshake contrast 30 versus 15, and name the book’s doors ahead — ch.2 algorithms through ch.8 Boolean algebra',
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'dm-surjections-injections-inverses-and-composition', 'aa-the-fundamental-principle-of-counting'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter synthesis close                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Five lessons ago this chapter opened with one question — HOW MUCH or HOW MANY? — and answered it with the discrete viewpoint: the mathematics of what can be listed. Lesson 1.2 assembled the logic toolkit; 1.3 put sets, functions and sequences to work; 1.4 trained the proof costumes — direct, contrapositive, contradiction; 1.5 classified the machines — injections, surjections, inverses, composition. Each lesson installed a tool and drove it on witness numbers, and the whole time one structure waited offstage: the SET OF PAIRS. A relation needs somewhere to live; a coordinate grid needs something to be made of; a database row, a screen pixel, a truth-table line — each is an ordered listing of values drawn from sets. This closing lesson builds the two constructions the rest of the book stands on, and they are dual in an exact sense: the cartesian product A × B makes ONE set out of MANY — all the ordered pairs, first coordinate from A, second from B — while the power set ℘(A) makes MANY sets out of ONE — all the subsets of A. Build them, count them, and chapter 1 is complete: the toolkit, the costumes, the machines, and now the raw material all of it will be applied to.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the ordered pair and the product: the roster of {1,2,3} × {x,y} — six pairs, |A × B| = 6 = 3·2 — and the order law (1, x) ≠ (x, 1) standing against the set law {1, 2} = {2, 1}. Second, tuples, coordinates and grids: the outfit census 2·3·4 = 24 by the multiplication principle, the chessboard’s 8×8 = 64, and the plane ℝ × ℝ as the continuous neighbour. Third, relations: a relation from A to B defined as a SUBSET of A × B, with the divisibility witness — 18 pairs on D = {1,2,3,4,6,12} — and the extremes, the identity relation’s 3 pairs and the full relation’s 9. Fourth, the power set: the ladder 1, 2, 4, 8 with every roster listed in full. Fifth, the bit-string bijection: the 8 subsets of {1,2,3} paired with the 8 strings 000 through 111 — the bridge to Boolean algebra. Sixth, the chapter in one page: the synthesis census table, the handshake contrast 30 versus 15, and the book’s map re-issued. Every number in this lesson was computed and checked by the chapter’s pin engine before a word of this prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the ordered pair and the product                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ordered Pair and the Product' },
    {
      kind: 'para',
      text: 'Sets, as 1.3 built them, are bags without memory: {1, 2} = {2, 1}, and the order in which you list the elements is a courtesy of the writer, not a fact about the set. But half of mathematics cannot afford that courtesy. An address is a FIRST street and a SECOND street; a point on a graph is a FIRST number and a SECOND number; a database record is a FIRST field and a SECOND field. When order carries information you need a new object, one that remembers which value came first: the ORDERED PAIR. The pair (a, b) is fixed by its two coordinates IN ORDER — the fundamental property reads (a, b) = (c, d) exactly when a = c AND b = d, both coordinates matching — and it fails the moment you swap: (1, 2) ≠ (2, 1), two different pairs, because 1 ≠ 2. The law even crosses alphabets: the pair (1, x) — first a number, then a letter — is not the pair (x, 1), any more than the string 12 is the string 21.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ordered pair and cartesian product',
      text: 'An ordered pair (a, b) is said to be an object with first coordinate a and second coordinate b, governed by the law that (a, b) = (c, d) exactly if a = c and b = d. The cartesian product A × B is said to be the set of all ordered pairs (a, b) with a drawn from A and b drawn from B — in set-builder grammar, A × B = {(a, b) : a ∈ A and b ∈ B}. Thus the product of {1, 2, 3} with {x, y} is the six-pair roster {(1, x), (1, y), (2, x), (2, y), (3, x), (3, y)}: first coordinate from the three numbers, second from the two letters, every combination exactly once.',
    },
    {
      kind: 'para',
      text: 'Run the census on that roster before believing any formula. The first coordinate has 3 choices — 1, 2, 3; each choice leaves the second coordinate 2 choices — x or y; the roster closes at six pairs, and the engine pinned two witnesses inside it: (1, x) and (3, y) are members, while (x, 1) and (y, 3) are not — a pair with a letter in the first slot never belongs to A × B at all. Figure F1 draws the census as a grid: three rows (one per element of A) by two columns (one per element of B), one cell per pair. THE GRID IS THE PRODUCT, made visible — and the count of cells is the count of pairs: |A × B| = 6 = 3·2.',
    },
    {
      kind: 'equation',
      latex: 'A \\times B = \\{(a, b) : a \\in A,\\; b \\in B\\}, \\qquad |A \\times B| = |A| \\cdot |B| \\tag{1.1}',
      note: 'The product clause with its census. At the pinned witness A = {1, 2, 3} and B = {x, y}: 3 · 2 = 6 pairs, one per grid cell in Figure F1 — the roster (1, x), (1, y), (2, x), (2, y), (3, x), (3, y). The census law is proved in the derivation below; the grid is its picture.',
    },
    {
      kind: 'figure',
      caption: 'The product grid, computed and drawn cell by cell: three rows — one per element of {1,2,3} — by two columns — one per element of {x,y} — with every cell carrying its ordered pair: the roster (1,x), (1,y), (2,x), (2,y), (3,x), (3,y), exactly six pairs. The pinned witnesses (1,x) and (3,y) are ringed in amber with orange dots and red labels; the census panel carries |A × B| = 6 = 3·2 as chips — 3 times 2 equals 6 — with the multiplication principle named beneath. The grid IS the product: one cell per pair, and the count of cells is the count of pairs.',
      svg: dm106F1(
        'The product grid for {1,2,3} times {x,y}: a three-row by two-column grid holding the six ordered pairs, with the census 6 = 3·2 as chips at the right',
        'A green-framed grid of three rows labelled a = 1, a = 2, a = 3 and two columns labelled b = x and b = y. Each cell holds a teal dot and its pair label: (1,x), (1,y), (2,x), (2,y), (3,x), (3,y). The cells (1,x) and (3,y) carry orange dots ringed in amber with red labels. A right-hand panel reads |A × B| = 6 = 3·2 with chips 3 times 2 equals 6, the phrase the multiplication principle, and a note that the roster holds (1, x) and (3, y). Footnotes state that each cell is one ordered pair, that the census is a multiplication of 3 rows by 2 columns, and that order is the message since (1, x) is not (x, 1).',
      ),
    },
    {
      kind: 'para',
      text: 'Square the witness. Take A = {0, 1, 2} and form A × A — the product of the set with itself: nine pairs, one square grid of 3 rows by 3 columns, drawn in Figure F2. The nine split along a structural fault line, the DIAGONAL: the three pairs (0, 0), (1, 1), (2, 2) whose coordinates match — tinted in the figure — and the six off-diagonal pairs (a, b) with a ≠ b — ringed. The diagonal three will return in section three as the identity relation, arriving early; the ringed six are the ordered pairs of DISTINCT elements: 3 choices for the first coordinate, then — the first having used up one element — 2 choices left for the second: 6 = 3·2, the multiplication principle counting a second register. The census closes on both halves at once: 3 + 6 = 9 = 3², the square census |A × A| = n².',
    },
    {
      kind: 'figure',
      caption: 'The square grid A × A on {0,1,2}: nine cells — 3 rows by 3 columns — split by the diagonal. The three diagonal pairs (0,0), (1,1), (2,2) sit in amber-tinted cells, first coordinate equal to second; the six off-diagonal pairs are ringed in dashed red: 3 × 2 = 6 = 3·2 ordered pairs of distinct elements. The census closes at 3 + 6 = 9 = 3², the square count |A × A| — and the diagonal three are the identity relation of section three, arriving early.',
      svg: dm106F2(
        'The square grid A times A on {0,1,2}: nine cells with the three diagonal pairs tinted amber and the six off-diagonal pairs ringed in dashed red, totalling 9 = 3²',
        'A three-by-three grid with column headers b = 0, b = 1, b = 2 and row headers a = 0, a = 1, a = 2. The three diagonal cells (0,0), (1,1) and (2,2) are tinted amber; the six off-diagonal cells are ringed in dashed red. Right-hand annotations name the diagonal three as the identity and the ringed six as 3 × 2 = 6 ordered pairs of distinct elements, with the census |A × A| = 9 = 3² and the split 3 + 6 = 9 called structural. Footnotes connect the diagonal to the identity relation and the ringed six to the multiplication principle.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The product census, proved by the multiplication principle',
      statement: 'Claim: for finite sets A and B with |A| = m and |B| = n, the product holds exactly mn pairs — |A × B| = mn. Witnessed at 6 = 3·2 on {1,2,3} × {x,y}, at 9 = 3² on the square grid, and at the chessboard’s 8 × 8 = 64.',
      steps: [
        {
          label: 'Fix the first coordinate',
          formula: 'a \\in A: \\quad m \\text{ choices}',
          explanation: 'Every pair of A × B begins with some a drawn from A — m candidates for the first slot. Think of the grid: choose the row first; there are m rows, one per element of A.',
        },
        {
          label: 'Complete with the second',
          formula: 'b \\in B: \\quad n \\text{ choices per row}',
          explanation: 'With the row fixed, the second coordinate ranges over ALL of B — the row holds exactly n cells, one per element of B. Nothing in the choice of a removed a choice of b: the two coordinates are independent.',
        },
        {
          label: 'Pair the choices',
          formula: '\\text{pairs} = m \\times n',
          explanation: 'Each of the m first choices combines with each of the n second choices, and different choice-pairs give different ordered pairs — if (a, b) and (a′, b′) differ, then either the first coordinates differ or the second do, and the pair law tells the two apart. So no pair is counted twice and none is missed: the census is exactly mn.',
        },
        {
          label: 'Run the witnesses',
          formula: '3 \\cdot 2 = 6, \\quad 3 \\cdot 3 = 9, \\quad 8 \\cdot 8 = 64',
          explanation: 'The pinned registers: {1,2,3} × {x,y} holds 6 = 3·2 pairs; A × A on {0,1,2} holds 9 = 3²; the chessboard holds 8 × 8 = 64 squares. One law, three censuses — and it is exactly Advanced Algebra’s fundamental principle of counting (the lesson aa-the-fundamental-principle-of-counting) wearing a new coat.',
        },
      ],
      result: 'For finite A and B, |A × B| = |A| · |B|: m choices for the first coordinate, n independent choices for the second, mn pairs in all — witnessed at 6 = 3·2, 9 = 3² and 64 = 8·8.',
    },
    {
      kind: 'para',
      text: 'State the contrast once with both laws side by side, because it is the lesson’s first examination trap. AS SETS: {1, 2} = {2, 1} — one set, two listings, membership blind to order. AS PAIRS: (1, 2) ≠ (2, 1) — two pairs, two addresses, the grid keeping them in different cells (Figure F3). The two laws do not fight; they govern different objects. The set law is why 1.3 could write its rosters in any order it pleased; the pair law is why this lesson must not. And the pair law is load-bearing: it is exactly what makes the census |A × B| = mn honest, because it guarantees the mn cells of the grid hold mn DISTINCT pairs — collapse the order and pairs would collide, (a, b) with (b, a), and the census would overcount.',
    },
    {
      kind: 'figure',
      caption: 'The order law against the set law, drawn as a contrast. LEFT: the pair (1,2) and the pair (2,1) as two different grid dots — the grid keeps them in different cells, a red ≠ standing between them; swapping coordinates changes the address. RIGHT: the set {1,2} as one teal blob holding 1 and 2 with no order at all — {1,2} = {2,1}, one set, two listings. The footnotes carry the two laws in one line each: pairs match coordinate for coordinate, sets match member for member.',
      svg: dm106F3(
        'The order law versus the set law: two distinct grid dots for the pairs (1,2) and (2,1) on the left, one blob for the set {1,2} = {2,1} on the right',
        'Two panels. The left panel shows a two-by-two grid with orange-highlighted cells at (1,2) and (2,1), each holding an orange dot and its pair label, with a large red not-equal sign between them. The right panel shows a teal ellipse containing the numerals 1 and 2, labelled {1,2} = {2,1} — one set, two listings. Footlines state the pair law that pairs are equal exactly when both coordinates match, so (1, 2) differs from (2, 1) and (1, x) differs from (x, 1), and the set law that order of listing is not a fact about a set.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Descartes’s name, Kuratowski’s definition',
      text: 'The adjective CARTESIAN honours René Descartes, whose 1637 La Géométrie first paired numbers to plane points and made the pair do the pointing — the ancestor of every grid in this lesson, and of the coordinate plane the Coordinate Geometry book owns. But the ordered pair itself waited three centuries for a set-level definition, and it was Kazimierz Kuratowski who supplied the standard one in 1921: define (a, b) as the set {{a}, {a, b}} — a set of sets, built from 1.3’s materials alone. The definition earns its keep by proving the pair law from the set law: (1, 2) = {{1}, {1, 2}} while (2, 1) = {{2}, {1, 2}}, and these two sets differ — the first contains the singleton {1}, the second contains {2} — so the pairs differ: order recovered, from a world that forgot it. The exercise ladder climbs this construction at Level 6.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The commute trap: A × B ≠ B × A',
      text: 'The product is NOT commutative, and the pinned witness shows it in one line: (1, x) ∈ A × B, but (1, x) ∉ B × A — in B × A the FIRST coordinate must come from B = {x, y}, and 1 is neither x nor y. The swapped product is a different roster, {(x, 1), (x, 2), (x, 3), (y, 1), (y, 2), (y, 3)}: letters first, numbers second. The trap’s profitable half: the SIZES agree — |A × B| = |B × A| = 6 = 3·2 — because the census law only counts, and counting is blind to order. So an option that says A × B = B × A since both have six pairs is half right and wholly wrong: equal censuses, different sets. Test membership, not size, whenever the question asks about the sets themselves.',
    },
    {
      kind: 'para',
      text: 'One boundary law before the tuples. If A is empty, A × B holds no pairs at all — no a exists to start one — so A × B = ∅ and |A × B| = 0; the census law survives at the zero, 0·n = 0, and a single empty factor empties the whole product. The power set will turn out to hold the opposite law: ℘(∅) is never empty — section four pins its census at exactly 1. The two constructions of this lesson disagree about nothing; they simply answer different questions, and the empty set asks each of them a different question first.',
    },

    /* -------------------------------------------------------------- */
    /* 2. tuples, coordinates, grids                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Tuples, Coordinates, Grids' },
    {
      kind: 'para',
      text: 'A pair has two coordinates because a plan needs two. The moment a plan needs three — shirt, trousers, shoes — the pair generalizes to the TUPLE: an ordered list of k coordinates, first to last, each drawn from its own set. The law extends verbatim: two k-tuples are equal exactly when every coordinate matches, so (1, x, 2) and (x, 1, 2) are different 3-tuples just as their front halves were different pairs — the first slot is not the second slot is not the third. Tuples are the grammar of every structured record in computing: a date is a 3-tuple (day, month, year); a colour on this screen is a 3-tuple of channel values; a database row is a k-tuple with one entry per field. Where pairs pair two sets, tuples braid a whole sequence of them — and the product of k sets is the set of all such braids.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Tuples and the k-fold product',
      text: 'An ordered k-tuple (a₁, a₂, …, aₖ) is said to be an object with k coordinates in order — first a₁ from A₁, then a₂ from A₂, and so on to aₖ from Aₖ — governed by the law that two k-tuples are equal exactly when every coordinate matches. The product A₁ × A₂ × ⋯ × Aₖ is said to be the set of all such k-tuples. Thus a wardrobe outfit is a 3-tuple from Shirts × Trousers × Shoes, a truth-table row for three variables is a 3-tuple from {T, F} × {T, F} × {T, F}, and the census of the product multiplies: |A₁ × ⋯ × Aₖ| = n₁·n₂·⋯·nₖ when |Aᵢ| = nᵢ.',
    },
    {
      kind: 'para',
      text: 'Price the census at the wardrobe, the lesson’s pinned witness. A wardrobe holds 2 shirts, 3 trousers and 4 pairs of shoes. An OUTFIT is one choice from each category — a 3-tuple — and the question is how many outfits exist. Build the tuple one coordinate at a time and the multiplication principle does the rest: 2 choices of shirt, each leaving 3 choices of trousers — 2·3 = 6 shirt-and-trouser combinations — each of those leaving 4 choices of shoes: 2·3·4 = 24 outfits, the census pinned by the engine and drawn as a tree in Figure F4. This is Advanced Algebra’s fundamental principle of counting — the lesson aa-the-fundamental-principle-of-counting — stated in its purest form: a census of independent choices MULTIPLIES, never adds. The wrong answer 9 — the sum 2 + 3 + 4 — is the engineered distractor the examination register loves, and it fails because choices combine, they do not queue.',
    },
    {
      kind: 'equation',
      latex: '\\bigl|A_1 \\times A_2 \\times \\cdots \\times A_k\\bigr| = n_1 \\cdot n_2 \\cdots n_k, \\qquad 2 \\cdot 3 \\cdot 4 = 24 \\;\\text{outfits} \\tag{1.2}',
      note: 'The tuple census: k independent coordinates multiply. At the wardrobe: 2 shirts × 3 trousers × 4 shoes = 24 outfits — one leaf per complete 3-tuple on the tree of Figure F4. The same law at two coordinates gives the product census |A × B| = mn of Equation (1.1); the outfit tree is the multiplication principle drawn level by level.',
    },
    {
      kind: 'figure',
      caption: 'The outfit census as a branching tree, computed leaf by leaf. From the start, the 2 shirt choices branch into 2·3 = 6 shirt-and-trouser pairs, and each of those branches into 4 shoe choices — the census multiplies at every level, and the 24 leaves are the 24 complete outfits: 2·3·4 = 24, engine-pinned. One full path is highlighted in amber from start to a single leaf — one outfit is one leaf, one complete 3-tuple — with the red multipliers ×2 shirts, ×3 trousers, ×4 shoes marking the levels and the chip census 2 × 3 × 4 = 24 beneath. The tree is the multiplication principle itself, drawn.',
      svg: dm106F4(
        'The outfit census: a three-level branching tree from start through 2 shirts and 6 shirt-trouser pairs to 24 leaves, with one path highlighted and the census 2 times 3 times 4 equals 24 as chips',
        'A left-to-right tree. An ink root dot labelled start branches in teal to two nodes labelled 2 shirts, which branch to six nodes labelled 6 = 2·3 pairs, which branch to twenty-four small teal leaf dots labelled 24 = 2·3·4 leaves. One amber path runs from the root to a single orange leaf labelled one outfit = one leaf. Red multipliers read times 2 shirts, times 3 trousers, times 4 shoes between the levels, and chips below read 2 times 3 times 4 equals 24. Footnotes state that each level multiplies, that the tree is the multiplication principle drawn, and that the same law prices the chessboard 64 and the roster 6.',
      ),
    },
    {
      kind: 'para',
      text: 'Now read the grid backwards. Every addressing system you have ever used is a cartesian product wearing a costume. THE CHESSBOARD: 8 files by 8 ranks, every square an address like (e, 4) — file first, rank second — and the census is the product census, 8×8 = 64 squares; the board is literally the set Files × Ranks drawn in wood. THE SPREADSHEET: rows × columns, every cell an address (B, 17). THE SCREEN: 1.1’s census 1920 × 1080 = 2,073,600 pixels reread — the pixel set is Columns × Rows, a product all along. THE PLANE: the coordinate plane ℝ × ℝ of the Coordinate Geometry book — the lesson cg-axes-quadrants-and-the-address-of-a-point — where every point is an ordered pair of reals and the address machine is drilled to perfection. That plane is this lesson’s continuous neighbour: its census is not a finite multiplication — the continuum has no last row — but its GRAMMAR is exactly ours: first coordinate, second coordinate, an address is a pair. The discrete grid and the continuous plane differ in census, never in grammar.',
    },
    {
      kind: 'para',
      text: 'One rereading from earlier in the chapter closes the loop. The truth tables of 1.2 were products in disguise: a row of a two-variable table is an assignment (p, q) — a pair from {T, F} × {T, F} — and the four-row census was the product census 2 × 2 = 4 in costume. Three variables give {T, F}³: 2 × 2 × 2 = 8 rows, 1.2’s pinned register; four variables give 2⁴ = 16. The outfit tree of Figure F4 and the truth-table row-count are the same multiplication at different alphabets — wardrobe or truth values, the census multiplies because the coordinates are independent. When chapter 8 returns to the two-valued world with its Boolean algebra, this rereading becomes a construction: the elements of that algebra ARE the tuples of 0s and 1s — which is precisely where the last sections of this lesson are headed.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The grid is everywhere',
      text: 'Stop and count the products you have already met today: the chessboard (8×8 = 64 squares), the spreadsheet (rows × columns), the screen (1920 × 1080 = 2,073,600 pixels), the coordinate plane (ℝ × ℝ), the truth table ({T, F} × {T, F} = 4 rows), the wardrobe (2·3·4 = 24 outfits). Every one of them is a cartesian product, and every census of one of them is a multiplication. This is not a coincidence of examples — it is the definition of an ADDRESSING SYSTEM: to address things by two independent classifications is to build a product, and the size of an addressed world is always the product of its classifiers. The multiplication principle is the toll every grid charges; this lesson is where you learn you have been paying it all along.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A tuple is not a set',
      text: 'The two objects obey different laws, and the examination register prices the confusion. A tuple may REPEAT coordinates — (1, 1, 2) is a perfectly legal 3-tuple, and the diagonal pair (a, a) is how section three builds the identity relation — while a set never repeats: {1, 1, 2} collapses to {1, 2}, one listing of each element. A tuple has POSITIONS — (1, 1, 2) ≠ (1, 2, 1) — while a set has none: {1, 2} = {2, 1}. And the censuses disagree accordingly: the tuple census multiplies because positions are distinguishable, one choice per position; a set from a pool of n elements is chosen once, and its census (the power set, next section) counts differently — 2ⁿ, not n·n·n. Last boundary law: one empty category empties the whole product — Shirts × ∅ × Shoes = ∅, so a wardrobe with zero trousers holds zero outfits, and 2·0·4 = 0. The multiplication principle is honest at the zero.',
    },

    /* -------------------------------------------------------------- */
    /* 3. relations live in products                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Relations Live in Products' },
    {
      kind: 'para',
      text: 'The product is built; now give it its oldest job. Mathematics constantly needs to say that SOME pairs of things stand in a connection and others do not: 2 divides 6 but 2 does not divide 7; point P lies on line ℓ but not on line m; student S enrolled in course C but not in course D. The pattern is always the same — a criterion that some ordered pairs pass and some fail — and the right definition simply DECLARES the passing pairs to be a set. That set lives inside a product, because every pair it holds has a first coordinate from one set and a second from another. The definition is one line, and an entire chapter of this book stands on it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Relation (from a set to a set)',
      text: 'A relation R from A to B is said to be a subset of A × B — a set of ordered pairs, each with first coordinate in A and second in B. A relation ON A is said to be a relation from A to A: a subset of A × A. Thus the divisibility relation on D = {1, 2, 3, 4, 6, 12} is the set of all pairs (a, b) from D × D with a dividing b, and the identity relation on A is the set of pairs (a, a) — the diagonal of the grid, one pair per element. Nothing else is required: ANY subset of A × B is a relation, exactly as any set of numbers is a set.',
    },
    {
      kind: 'para',
      text: 'Run the chapter’s pinned witness in full: DIVISIBILITY on D = {1, 2, 3, 4, 6, 12}, the divisors of 12. The relation R holds the pair (a, b) exactly when a divides b, and the census is best taken row by row, divider first. 1 divides everything: the pairs (1,1), (1,2), (1,3), (1,4), (1,6), (1,12) — 6 pairs. 2 divides the even ones: (2,2), (2,4), (2,6), (2,12) — 4 pairs. 3 divides (3,3), (3,6), (3,12) — 3 pairs. 4 divides (4,4), (4,12) — 2 pairs. 6 divides (6,6), (6,12) — 2 pairs. And 12, the largest, divides only itself: (12,12) — 1 pair. The row census reads 6, 4, 3, 2, 2, 1, and the total is the pinned 18: the divisibility relation on the divisors of 12 holds exactly 18 pairs. Figure F5 draws the whole thing as a zero-one matrix — the grid of D × D with the relation’s 18 cells inked — and the table below lists the census row by row.',
    },
    {
      kind: 'figure',
      caption: 'The divisibility relation on D = {1,2,3,4,6,12} as a 6 × 6 zero-one matrix: rows are dividers a, columns are dividends b, and a cell is filled teal exactly when a divides b — 18 filled cells of the 36, the amber-stroked diagonal always filled since every element divides itself. The row counts are annotated at the right — 6, 4, 3, 2, 2, 1 with their multiple lists (all of D; 2, 4, 6, 12; 3, 6, 12; 4, 12; 6, 12; 12 alone) — and the code-computed total line carries the census: 6 + 4 + 3 + 2 + 2 + 1 = 18 filled cells, |R| = 18 of 36. The matrix is a relation made visible: a subset of D × D, inked cell by cell.',
      svg: dm106F5(
        'The divisibility relation on the set 1, 2, 3, 4, 6, 12 as a six-by-six zero-one matrix with 18 teal filled cells and row counts 6, 4, 3, 2, 2 and 1 annotated at the right',
        'A six-by-six matrix with row headers a = 1, a = 2, a = 3, a = 4, a = 6, a = 12 and matching column headers b = 1 through b = 12. A cell is filled teal when its row value divides its column value: all six cells in row a = 1, four in row a = 2, three in row a = 3, two in row a = 4, two in row a = 6 and one in row a = 12 — eighteen in total, with the diagonal cells stroked amber. Right-hand annotations list the counts and their multiples. A bold line reads 6 + 4 + 3 + 2 + 2 + 1 = 18 filled cells, and footnotes explain the row readings, the always-filled diagonal, and that a relation is a subset of the thirty-six pairs.',
      ),
    },
    {
      kind: 'table',
      caption: 'The divisibility census, row by row — every row engine-pinned, the total the lesson’s 18. Read the divider down the left, what it divides across the middle, and the pair count at the right; the diagonal pairs (a, a) appear in every row because every element divides itself, and the last column sums to |R|. The row census 6, 4, 3, 2, 2, 1 is the register the quiz and the exercise ladder drill.',
      head: ['divider a', 'what a divides in D', 'the pairs of the row', 'row count'],
      rows: [
        ['1', 'all of D — 1, 2, 3, 4, 6, 12', '(1,1), (1,2), (1,3), (1,4), (1,6), (1,12)', '6'],
        ['2', '2, 4, 6, 12', '(2,2), (2,4), (2,6), (2,12)', '4'],
        ['3', '3, 6, 12', '(3,3), (3,6), (3,12)', '3'],
        ['4', '4, 12', '(4,4), (4,12)', '2'],
        ['6', '6, 12', '(6,6), (6,12)', '2'],
        ['12', '12 alone', '(12,12)', '1'],
        ['total', '—', 'the 18 pairs of R', '18'],
      ],
    },
    {
      kind: 'equation',
      latex: 'R \\subseteq A \\times B, \\qquad 0 \\le |R| \\le |A \\times B| = mn \\tag{1.3}',
      note: 'A relation is a SUBSET of the product, so its pair-count runs from 0 (the empty relation) to mn (the full relation). At D × D: between 0 and 36 pairs; divisibility’s 18 sits exactly halfway — a coincidence of this witness, noted honestly, not a law. At a 3-set: between 0 and 9, with the identity relation’s 3 pairs the diagonal minimum that any reflexive relation must contain.',
    },
    {
      kind: 'para',
      text: 'Price the EXTREMES, because they bracket every question the register asks. On a 3-set A = {0, 1, 2}: the EMPTY relation holds no pairs at all — 0, the empty subset; the IDENTITY relation holds exactly the diagonal pairs (0,0), (1,1), (2,2) — 3 pairs, the tinted diagonal of Figure F2 arriving on schedule — and the FULL relation holds all of A × A — 9 pairs, the whole grid, |R| = 9 = |A × A|. Every relation on a 3-set lives between 0 and 9 pairs; every relation on the 6-set D lives between 0 and 36; the divisibility relation’s 18 is one interior point of that range. The identity 3 and the full 9 are the two extremes the examination register quotes as anchors: no relation on a 3-set has fewer than 0 or more than 9 pairs, and the reflexive ones cannot go below the identity’s 3.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The count trap: 18, not 36, not 21, not 6',
      text: 'The engineered distractors for a relation pair-count, priced once each. 36 is the whole product — the answer of a candidate who read “relation on D” as “D × D” and forgot the SUBSET; only the pairs that PASS the criterion belong. 21 is the triangular census 6 + 5 + 4 + 3 + 2 + 1 — the register of an at-most relation, imported where divisibility does not wear it: divisibility is not a comparison of sizes. 6 is the diagonal alone — the reflexive pairs — forgetting that 1, 2, 3, 4 and 6 also divide other elements. And 15 is the unordered handshake C(6,2) — the register of section six, arriving early: a relation on D holds ORDERED pairs (a, b), a first and b second, so the unordered census never applies. The honest method is the row census: 6 + 4 + 3 + 2 + 2 + 1 = 18, one row at a time, exactly as the matrix inks it.',
    },
    {
      kind: 'para',
      text: 'Name the door this section opens, because it is the widest in the book. CHAPTER 5 — RELATIONS — builds its entire theory on the one-line definition above: reflexivity (does the relation hold the diagonal?), symmetry (does (a, b) in R force (b, a) in R?), transitivity (do (a, b) and (b, c) force (a, c)?) — the properties that sort relations into orders and equivalences, the mathematics of databases, of preference, of congruence. Its ground is laid HERE: chapter 5 will not rebuild what a relation is, it will assume this lesson’s subset-of-a-product and spend its pages on what relations DO. The divisibility relation, for the record, will return there wearing a name — a partial order — reflexive, antisymmetric, transitive; those three words are chapter 5’s to define, and this lesson’s to point at. Meanwhile the chapter’s last construction asks the question a relation quietly raises: a relation is a subset of a product — so how many subsets does a set have at all?',
    },

    /* -------------------------------------------------------------- */
    /* 4. the power set                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Power Set' },
    {
      kind: 'para',
      text: 'A relation was a subset of a product, and the product D × D owned 36 pairs of which the relation claimed 18 — a halfway house that raises its own question: how many subsets can a set claim AT ALL? The question deserves a construction of its own, because its answer is not a member count but a count of SETS. Take a set A and gather every subset of A into one new set — the set of sets — and you have built the second great structure of this lesson. Where the cartesian product makes one set out of many (all the pairs from two), the power set makes many sets out of one (all the subsets of A): the two constructions are dual, and the chapter saves the deepest census it owns for this one.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Power set',
      text: 'The power set ℘(A) is said to be the set of all subsets of A — ℘(A) = {S : S ⊆ A}, the set whose elements are exactly the subsets of A, so that S ∈ ℘(A) means S ⊆ A. Thus ℘({1, 2}) = {∅, {1}, {2}, {1,2}}: four elements, each one itself a set — the empty set, the two singletons, and the pair. The empty subset belongs to every power set (∅ ⊆ A always, vacuously — 1.4’s truth), and A itself belongs to its own power set (A ⊆ A): the two extreme subsets bracket all the others.',
    },
    {
      kind: 'para',
      text: 'Climb the ladder rung by rung, roster in hand — the engine pinned every rung, and Figure F6 draws them all. RUNG ZERO: A = ∅. One subset exists — the empty set is a subset of itself, vacuously — so ℘(∅) = {∅} and |℘(∅)| = 1: the power set of the empty set has exactly one element, and that element is the empty set. RUNG ONE: A = {1}. Two subsets — ∅ and {1} — so |℘({1})| = 2. RUNG TWO: A = {1, 2}. Four subsets, all listed: ∅, {1}, {2}, {1,2} — so |℘({1,2})| = 4. RUNG THREE: A = {1, 2, 3}. Eight subsets, all listed: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} — so |℘({1,2,3})| = 8. The rung census reads 1, 2, 4, 8 — which is 2⁰, 2¹, 2², 2³, the doubling census — and the ladder is not done: it continues 16, 32, 64, … exactly as far as you care to climb.',
    },
    {
      kind: 'figure',
      caption: 'The power-set ladder, every roster listed: rung zero |℘(∅)| = 1 (the lone subset ∅), rung one |℘({1})| = 2 (∅, {1}), rung two |℘({1,2})| = 4 with the full roster ∅, {1}, {2}, {1,2} drawn in full — the pinned display — and rung three |℘({1,2,3})| = 8 with all eight subsets as chips: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}, the {1,3} chip highlighted as the bit-string bridge of Figure F7. Red ×2 arrows connect the rung counts 1 → 2 → 4 → 8 at the right, and the doubling strip names the census: 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8.',
      svg: dm106F6(
        'The power-set ladder: four rungs with rosters of one, two, four and eight subsets, doubling arrows between the rung counts, and the census 2 to the n as 1, 2, 4, 8',
        'Four horizontal rungs. Each shows a set A on the left (∅, {1}, {1,2}, {1,2,3}), its power-set roster as chips in the middle — one chip ∅; two chips ∅ and {1}; four chips ∅, {1}, {2}, {1,2}; and eight chips ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} with {1,3} highlighted — and a count on the right: 1, 2, 4, 8, joined by red times-two arrows. A strip reads the doubling census 2⁰, 2¹, 2², 2³ equals 1, 2, 4, 8. Footnotes state that each element added doubles the census because every existing subset returns twice, and that the induction proof belongs to chapter 3.',
      ),
    },
    {
      kind: 'table',
      caption: 'The power-set ladder as a table — the doubling census 1, 2, 4, 8 with every roster in full, every rung engine-pinned. Read it as the ladder of Figure F6 in rows: the set, its size, its complete power set, and the census |℘(A)| = 2ⁿ. The last column doubles all the way down, which is the theorem; the middle column is the honest evidence that nothing was skipped.',
      head: ['the set A', '|A|', 'the roster of ℘(A), in full', '|℘(A)| = 2ⁿ'],
      rows: [
        ['∅', '0', '{∅} — the empty set alone', '1 = 2⁰'],
        ['{1}', '1', '{∅, {1}}', '2 = 2¹'],
        ['{1,2}', '2', '{∅, {1}, {2}, {1,2}}', '4 = 2²'],
        ['{1,2,3}', '3', '{∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}', '8 = 2³'],
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The subset census: |℘(A)| = 2ⁿ',
      text: 'For a finite set A with |A| = n, the power set ℘(A) holds exactly 2ⁿ subsets — witnessed at the ladder 1, 2, 4, 8 for n = 0, 1, 2, 3. The census is structural: a subset S is decided element by element, and each element of A is independently IN or OUT of S — two choices each, n elements, 2 × 2 × ⋯ × 2 = 2ⁿ subsets. The honest bookkeeping is the bijection argument of section five (subsets pair with bit strings); the formal proof by INDUCTION is chapter 3’s ground — the domino chapter exists to certify censuses of exactly this shape, and this one is its first client. Here the chapter owns the census and the witnesses; there it will own the proof.',
    },
    {
      kind: 'equation',
      latex: '\\wp(A) = \\{S : S \\subseteq A\\}, \\qquad |\\wp(A)| = 2^{n} \\;\\text{ for } |A| = n \\tag{1.4}',
      note: 'The power-set clause with its census. The ladder: |℘(∅)| = 1, |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — the doubling census 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8, every rung engine-pinned and every roster listed in Figure F6 and the table above.',
    },
    {
      kind: 'para',
      text: 'See the doubling happen, because the mechanism explains the theorem. When a newcomer joins A, every OLD subset survives untouched — the newcomer is simply not invited — and every old subset also returns with the newcomer IN. Four subsets of {1,2} become the eight of {1,2,3}: ∅ splits into ∅ and {3}; {1} splits into {1} and {1,3}; {2} into {2} and {2,3}; {1,2} into {1,2} and {1,2,3}. Nothing is lost and everything doubles — 4 → 8 — and the same split runs at every rung: 1 → 2 → 4 → 8 → 16 → ⋯. So the subset census and the outfit census are the same principle at different costumes: independent choices multiply. An outfit was shirt AND trousers AND shoes, 2·3·4 = 24; a subset is element 1 in-or-out AND element 2 in-or-out AND element 3 in-or-out, 2·2·2 = 2³ = 8. The multiplication principle does not care whether the choices come from different categories or the same two-valued switch repeated.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The nested-doll trap: ∅ versus {∅}',
      text: 'The empty set wears two costumes and the register prices the confusion. COSTUME ONE: ∅ is a SUBSET of every set — ∅ ⊆ {1,2,3} — so ∅ ∈ ℘(A) for every A. COSTUME TWO: {∅} is a set with exactly one element, namely ∅ — so {∅} ∈ ℘(A) only when ∅ ∈ A, which almost never happens. The two facts together price the classic traps: |℘(∅)| = 1, NOT 0 — the power set of the empty set is {∅}, one element, not empty, because the empty set is a subset of itself; and ℘(∅) ≠ ∅, the two are different sets with different censuses (1 versus 0). Last caution: the elements of ℘({1,2}) are SETS — 1 ∈ {1,2} but 1 ∉ ℘({1,2}), while {1} ∈ ℘({1,2}); membership changes costume as you cross the ℘. Track the braces and the traps die.',
    },
    {
      kind: 'para',
      text: 'The census runs the whole chapter’s doubling ladder, and 1.1 planted every rung. The subsets of a 4-element set: 2⁴ = 16. Of an 8-element set: 2⁸ = 256 — the byte, 1.1’s information census, reread as a power set: a byte’s 256 patterns are the subsets of an 8-element set, one bit per element. Of a 10-element set: 2¹⁰ = 1024, 1.1’s ten-bit register. The powers-of-two ladder that opened the chapter as the census of BIT PATTERNS returns at its close as the census of SUBSETS — and the next section shows these are not two applications of one number but ONE construction read twice: a subset of an n-element set and a bit string of length n are the same object in two costumes, paired by a bijection. That pairing is the bridge to Boolean algebra, and this lesson ends on it.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the bit-string bijection                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bit-String Bijection' },
    {
      kind: 'para',
      text: 'Fix A = {1, 2, 3} in that order, take any subset S, and read it off as a STRING of three bits: position 1 holds 1 if 1 ∈ S and 0 if not; position 2 answers for 2; position 3 for 3. The dictionary works both directions — a subset names a string, a string names a subset — and the engine pinned four of the eight pairings: ∅ ↔ 000 (nothing in), {2} ↔ 010 (only 2 in), {1,3} ↔ 101 (1 and 3 in, 2 out), {1,2,3} ↔ 111 (everything in). The other four fill the same table: {3} ↔ 001, {2,3} ↔ 011, {1} ↔ 100, {1,2} ↔ 110. Eight subsets, eight strings, ONE pairing — Figure F7 draws every arrow. A pairing that runs out of neither side and doubles neither is a BIJECTION, and bijections are the honest way to count anything: two sets in bijection own the same census, whatever they look like.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bit string and the subset dictionary',
      text: 'A bit string of length n is said to be a sequence of n symbols, each 0 or 1. The bit-string dictionary on A = {1, 2, …, n} is said to be the pairing that matches each subset S ⊆ A with the bit string whose i-th position holds 1 exactly when i ∈ S, and 0 otherwise. Thus {1,3} ↔ 101, {2} ↔ 010, ∅ ↔ 000 and {1,2,3} ↔ 111; the pairing is a bijection, and at general n it matches the 2ⁿ subsets of A with the 2ⁿ bit strings of length n — the same census, read on both sides.',
    },
    {
      kind: 'figure',
      caption: 'The bit-string bijection, all eight arrows drawn: the 8 subsets of {1,2,3} on the left — ordered by their strings, ∅, {3}, {2}, {2,3}, {1}, {1,3}, {1,2}, {1,2,3} — paired one-to-one with the 8 bit strings 000 through 111 on the right, with the four engine-pinned pairings ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101 and {1,2,3} ↔ 111 highlighted in amber double-headed arrows. The position legend beneath — position 1, position 2, position 3, a 1 means IN and a 0 means OUT — is the whole grammar; the footnotes carry the bijection verdict, the same census 2³ = 8 on both sides, and the ch.8 door: the right column is Boolean algebra’s element set.',
      svg: dm106F7(
        'The bit-string bijection: eight subsets of {1,2,3} paired by double-headed arrows with the eight bit strings 000 through 111, with the pairings for the empty set, {2}, {1,3} and the full set highlighted',
        'Two columns of eight chips joined by horizontal double-headed arrows. Left column, top to bottom: ∅, {3}, {2}, {2,3}, {1}, {1,3}, {1,2}, {1,2,3}; right column: 000, 001, 010, 011, 100, 101, 110, 111. The arrows for ∅ with 000, {2} with 010, {1,3} with 101 and {1,2,3} with 111 are amber and heavier than the teal rest. A caption calls the pairing a bijection, a legend explains that each position answers for one element with 1 meaning in and 0 meaning out, and footnotes name the census 2³ = 8 on both sides and the chapter 8 Boolean algebra door.',
      ),
    },
    {
      kind: 'para',
      text: 'WHY does the dictionary work — why exactly 8 strings, no more, no fewer? Because each of the three positions is an independent two-valued switch: element 1 in or out, element 2 in or out, element 3 in or out — 2 × 2 × 2 = 8, the multiplication principle a THIRD time in this lesson (6 = 3·2 for pairs, 24 = 2·3·4 for outfits, 8 = 2·2·2 for subsets). And the argument has an ancestor: 1.1’s branching tree — the eight three-bit strings as the leaves of a doubling tree — was this census all along, drawn before the subset language existed to receive it. The tree’s eight leaves ARE the eight subsets; the string 101 highlighted in 1.1’s Figure is the subset {1,3} highlighted here. The chapter has been building one bijection since its opening page, and this section finally names it.',
    },
    {
      kind: 'derivation',
      title: 'The subset census, argued by the bijection',
      statement: 'Claim: for a finite set A with |A| = n, the power set holds exactly 2ⁿ subsets. The argument: the bit-string dictionary is a bijection between ℘(A) and the bit strings of length n, and the strings number 2ⁿ.',
      steps: [
        {
          label: 'Fix an order',
          formula: 'A = \\{a_1, a_2, \\ldots, a_n\\}',
          explanation: 'List A once and for all — the dictionary reads every subset against this fixed order, exactly as {1, 2, 3} was fixed above. An ordered listing exists for every finite set: list and stop.',
        },
        {
          label: 'Encode each subset',
          formula: 'S \\;\\mapsto\\; s_1 s_2 \\ldots s_n, \\quad s_i = 1 \\iff a_i \\in S',
          explanation: 'Position i answers for element aᵢ: 1 if it is in S, 0 if it is out. Every subset yields exactly one string — the dictionary is a well-defined rule, no choices left open.',
        },
        {
          label: 'Different subsets, different strings',
          formula: 'S \\neq T \\;\\Rightarrow\\; \\text{strings differ}',
          explanation: 'If S and T differ, some element aᵢ belongs to one and not the other; the strings then differ at position i. So no two subsets share a string — the pairing is INJECTIVE, and the 2ⁿ strings can cover at most 2ⁿ subsets.',
        },
        {
          label: 'Every string is claimed',
          formula: 's \\;\\mapsto\\; S = \\{a_i : s_i = 1\\}',
          explanation: 'Given any string, gather the elements whose positions hold 1: that subset encodes back to the string. No string is unclaimed — the pairing is SURJECTIVE, and the 2ⁿ strings cover at least 2ⁿ subsets.',
        },
        {
          label: 'Count the strings',
          formula: '\\underbrace{2 \\times 2 \\times \\cdots \\times 2}_{n} = 2^{n}',
          explanation: 'n positions, two independent choices each — the multiplication principle, 1.1’s census: 8 = 2³ at n = 3, witnessed by the eight strings 000 through 111 of Figure F7.',
        },
      ],
      result: 'The dictionary is a bijection, and a bijection preserves censuses: |℘(A)| = the number of bit strings of length n = 2ⁿ. At n = 3: 8 subsets pair with 8 strings — the ladder 1, 2, 4, 8 is structural, and the formal induction belongs to chapter 3.',
    },
    {
      kind: 'para',
      text: 'One more costume completes the trio — and it is 1.3’s, not this lesson’s. A subset S ⊆ A defines a FUNCTION χS : A → {0, 1}, the characteristic function of S: χS(a) = 1 if a ∈ S, and 0 if a ∉ S. Read the definition again: the characteristic function IS the bit string with its positions indexed by elements of A rather than by 1, 2, 3 — one object, two notations. And the census closes in a circle: 1.3 pinned that the functions from a 3-set to a 2-set number 2³ = 8, and this lesson has pinned that the subsets of a 3-set number 8. The SAME census, read twice — 8 subsets, 8 characteristic functions, 8 bit strings — one bijection wearing all three coats. When a counting question surprises you with the same answer from two directions, look for the bijection underneath; this one is the friendliest in the book.',
    },
    {
      kind: 'equation',
      latex: '\\chi_S(a) = 1 \\iff a \\in S \\;\\text{ (else } 0\\text{)}, \\qquad \\bigl|\\{f : A \\to \\{0,1\\}\\}\\bigr| = 2^{n} = |\\wp(A)| \\tag{1.5}',
      note: 'The characteristic function clause — 1.3’s object, recalled — with the double census: functions from an n-set to {0, 1} number 2ⁿ (1.3’s register, 2³ = 8 at a 3-set), and subsets of an n-set number 2ⁿ (this lesson’s theorem). The two 2ⁿs are equal because the objects are paired: S ↦ χS is a bijection, the bit-string dictionary in functional dress.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The ch.8 door: bit strings are Boolean algebra’s elements',
      text: 'The right-hand column of Figure F7 is not just a counting device — it is a STRUCTURE, and chapter 8 builds its algebra on it. Take the strings of length n and define: AND (position-wise, both 1), OR (position-wise, either 1), NOT (flip every position) — these are 1.2’s connectives returning, computed digit by digit, and they mirror the set operations exactly: intersection is AND, union is OR, complement is NOT. That mirrored pair of worlds — subsets with ∩ ∪ ᶜ, strings with AND OR NOT — is a BOOLEAN ALGEBRA, chapter 8’s subject and the machine’s home algebra; this lesson’s bijection is the door, and the dictionary is the key. The census 2ⁿ is chapter 8’s first number, the way 6 = 3·2 is this chapter’s; the bridge you just crossed is the one the book will spend a chapter crossing back over.',
    },
    {
      kind: 'para',
      text: 'Take stock, because the chapter’s constructions are now all on the table. The product assembles pairs and tuples — the grammar of addresses; the relation claims a subset of a product — the grammar of connection; the power set gathers every subset — the grammar of choice; the bijection pairs subsets with strings and functions — the grammar of counting things twice and getting the same answer. Four constructions, one multiplication principle underneath them all. What remains is harvest: to set the whole chapter on one page, price its registers one last time, and name the doors ahead.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the chapter in one page — the synthesis close                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'This lesson is the chapter’s synthesis close, and a close should harvest what the whole season grew. Six lessons installed six cargoes, and every one of them is now a tool you have operated, not a word you have met: 1.1 the viewpoint itself — count, do not measure — with the floor/ceiling bridges and the 2ⁿ information census; 1.2 the logic toolkit — connectives as machines, truth tables, quantifiers; 1.3 the working sets — unions, intersections, functions, sequences; 1.4 the proof costumes — direct, contrapositive, contradiction; 1.5 the classified machines — injections, surjections, inverses, composition, the pigeonhole; and this lesson the raw material — products, tuples, relations, power sets, the bijection. The synthesis census table sets all six on one page, with every pinned witness named and every door ahead that will spend it.',
    },
    {
      kind: 'table',
      caption: 'THE CHAPTER SYNTHESIS CENSUS — what lessons 1.1 through 1.6 installed, the engine-pinned witnesses each carries, and where the book ahead cashes each cargo. Read one row per lesson, then read the last column as the chapter’s hand-offs: the proofs certify the censuses, the machines carry them, and this lesson’s constructions are the ground the biggest door (ch. 5) stands on. Every number in the middle column was computed by the pin engine before its lesson was written.',
      head: ['lesson', 'what it installed', 'the pinned witnesses', 'where the book cashes it'],
      rows: [
        ['1.1 Continuous versus Discrete', 'the discrete viewpoint: BETWEEN as referee; floor and ceiling; the 2ⁿ information census', '24.7 °C vs the census of 31; ⌊−2.7⌋ = −3; 2¹⁰ = 1024, the byte 256', 'ch. 2 growth rates; ch. 8’s two-valued world'],
        ['1.2 The Logic Toolkit, Assembled', 'the connectives as machines; truth tables; quantifiers in working form', 'the 4-row table; 8 rows at three variables; 16 binary connectives', 'every proof ahead; ch. 8’s gates'],
        ['1.3 Sets, Functions and Sequences at Work', 'sets, functions, sequences; inclusion-exclusion at witness scale; the function census', '22 + 18 − 9 = 31 of 40; 2³ = 8 functions; 2047 = 2¹¹ − 1', 'ch. 4 counting; this lesson’s subsets'],
        ['1.4 Implication, Contrapositive and Contradiction', 'the proof costumes: direct, contrapositive, contradiction', 'p→q ≡ ¬q→¬p; √2 = 1.4142136 irrational by descent', 'ch. 3 induction; the counting proofs'],
        ['1.5 Surjections, Injections, Inverses and Composition', 'the machines classified; composition; the pigeonhole', 'g∘f(3) = 16 vs f∘g(3) = 10; 4³ = 64 functions; 17 mod 5 = 2', 'ch. 5 functions as relations; ch. 2 analysis'],
        ['1.6 Cartesian Products and Power Sets — THIS lesson', 'products, tuples, relations as subsets of a product, power sets, the bit-string bijection', '6 = 3·2; 24 = 2·3·4; 18 pairs on D; 8 = 2³ subsets; the ladder 1, 2, 4, 8', 'ch. 5’s ground; ch. 8’s bridge; ch. 3’s first theorem'],
      ],
    },
    {
      kind: 'para',
      text: 'The toolkit in one breath, because a synthesis should also be a recitation. THE REFEREE: between any two values of a continuous quantity a third exists; on a discrete register the word BETWEEN fails — that is 1.1, and it is why this book counts. THE MACHINES: the connectives compute, the truth table audits them, the quantifiers range — that is 1.2, the grammar every proof speaks. THE MATERIAL: sets hold, functions map, sequences run — that is 1.3, and its inclusion-exclusion 22 + 18 − 9 = 31 already counted the unions. THE COSTUMES: to prove an implication, prove its contrapositive; to prove a negative, suppose the positive and descend — that is 1.4, √2 its classic witness. THE CLASSIFICATION: one-to-one, onto, invertible, composable — that is 1.5, with composition refusing to commute at g∘f(3) = 16 vs f∘g(3) = 10. And THE CONSTRUCTIONS: the product, the relation, the power set, the bijection — this lesson, whose registers 6, 9, 18, 24 and ladder 1, 2, 4, 8 the quiz below drills one last time.',
    },
    {
      kind: 'para',
      text: 'One contrast remains to be priced, and it belongs to this closing page because it is the door out. Six people meet, and each pair shakes hands exactly once: how many handshakes? Run the chapter’s whole toolkit on it. The grid is People × People — 6 × 6 = 36 cells, this lesson’s square census. The diagonal 6 cells are forbidden: nobody shakes their own hand, and those diagonal pairs (a, a) are exactly the identity relation wearing a party costume. That leaves the off-diagonal 30 = 6·5 — the ordered pairs of distinct people, the product census at the register 6·5 = 30. But a handshake is MUTUAL: the pair (A, B) and the pair (B, A) are one handshake, not two — the ordered grid counted it twice, once at each mirror cell. So the honest unordered census halves: 30 ÷ 2 = 15, written C(6,2) = 15. The ordered law and the unordered law differ by exactly a division by 2, and knowing WHEN to halve — when the pair is unordered — is the entire question.',
    },
    {
      kind: 'equation',
      latex: '\\text{ordered: } n(n-1) = 6 \\cdot 5 = 30, \\qquad \\text{unordered: } \\frac{n(n-1)}{2} = \\frac{30}{2} = 15 = C(6, 2) \\tag{1.6}',
      note: 'The handshake contrast — chapter 4’s first census, previewed at the chapter close. Ordered pairs of distinct people: 6·5 = 30, the off-diagonal of the 6 × 6 grid; unordered pairs: 30 ÷ 2 = 15 = C(6,2), because each mutual pair was counted at both mirror cells. Divide by 2 exactly when the pair is unordered — the law 1.1 first met as C(10,2) = 45, and chapter 4 will industrialize into permutations and combinations.',
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: the six stations of chapter 1 on one green spine — 1.1 the viewpoint, 1.2 the logic toolkit, 1.3 the sets and functions, 1.4 the proof costumes, 1.5 the machines, 1.6 the products and power sets (orange ring — THIS LESSON, the close) — and, beneath, the book’s seven doors: ch.2 algorithms, ch.3 induction (the 2ⁿ proof’s formal home), ch.4 counting, ch.5 relations (amber door — its ground is laid in this lesson), ch.6–7 graphs and trees, ch.8 Boolean algebra (orange door — the bit strings’ algebra), ch.9 machines. Two dashed flags mark the special hand-offs from 1.6: ch.5’s ground and ch.8’s bridge. The footnotes carry the registers 6, 9, 18, 24 and the ladder 1, 2, 4, 8 as the chapter’s cash.',
      svg: dm106F8(
        'The chapter synthesis map: six station badges 1.1 through 1.6 on a spine, with seven door panels for chapters 2 through 9 below, the relations and Boolean doors flagged from this lesson',
        'A horizontal green spine with six white ring-badges labelled 1.1 to 1.6, each with two caption lines: the viewpoint, logic toolkit, sets and functions, proof costumes, the machines, and products and power sets marked this lesson the close. Below, a row of seven door panels: ch.2 algorithms, ch.3 induction, ch.4 counting, ch.5 relations highlighted amber with the note ground: THIS lesson, ch.6–7 graphs, ch.8 Boolean highlighted orange as the strings’ algebra, and ch.9 machines. Dashed arrows from the 1.6 badge flag ch.5’s ground and the bit strings cashed at ch.8. Footlines recite the six stations and the seven doors.',
      ),
    },
    {
      kind: 'list',
      items: [
        'ch. 2 — ALGORITHMS: pseudocode, growth of functions, complexity — the multiplication censuses of chapter 1 priced in running time',
        'ch. 3 — INDUCTION: the domino proof machine; this lesson’s subset census |℘(A)| = 2ⁿ returns with its formal proof',
        'ch. 4 — COUNTING: permutations, combinations, inclusion-exclusion — the handshake contrast 30 versus 15 industrialized',
        'ch. 5 — RELATIONS: reflexivity, symmetry, transitivity, orders, equivalences — built on THIS lesson’s subset-of-a-product; the ground is laid',
        'ch. 6–7 — GRAPHS AND TREES: vertices, edges, connectivity, traversals — products of vertices with vertices, drawn as diagrams',
        'ch. 8 — BOOLEAN ALGEBRA: the bit strings’ algebra — AND, OR, NOT meeting ∩, ∪, complement through this lesson’s bijection',
        'ch. 9 — MACHINES: gates, circuits, finite states — the book ends at the computer-science doorstep, discrete to the last digit',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register: three censuses, every distractor priced',
      text: '(1) THE PRODUCT CENSUS: |A × B| = mn — witnesses 6 = 3·2, 9 = 3², 64 = 8·8; the engineered distractors are 5 (the off-by-one that forgets a row or column), 9 imported where 6 belongs (the square census dressing as the rectangular one), and 9 = 2 + 3 + 4 (the sum wearing the product’s coat — the outfit register). (2) POWER-SET SIZES: |℘(A)| = 2ⁿ, the ladder 1, 2, 4, 8 at n = 0..3; the distractors are 3 (the set’s own size), 9 (the product census imported), 2n (the linear guess), and 0 for |℘(∅)| (the nested-doll trap — the honest answer is 1, the set {∅}). (3) RELATION PAIR-COUNTS: the divisibility witness holds 18 of 36; the identity on a 3-set has 3 pairs and the full relation 9 = |A × A|; the distractors are 36 (the whole product), 21 (the triangular register), 6 (the diagonal alone) and 15 (the unordered handshake imported). In the GATE register all three arrive as multiple choice with these exact engineered wrong answers; in the university course as working problems with the row census demanded — the same mathematics wearing two coats, and the ladder below drills both.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the product dossier',
      steps: [
        'Take A = {1, 2, 3} and B = {x, y}: the roster is {(1, x), (1, y), (2, x), (2, y), (3, x), (3, y)} — six pairs, |A × B| = 6 = 3·2, with the witnesses (1, x) and (3, y) inside and (x, 1) outside: the pair (1, x) ≠ (x, 1).',
        'Square it: on A = {0, 1, 2}, the product A × A holds 9 = 3² pairs, splitting into the diagonal 3 — (0,0), (1,1), (2,2) — and the off-diagonal 6 = 3·2 of distinct elements.',
        'Scale it: the chessboard is Files × Ranks, 8×8 = 64 squares; the wardrobe is Shirts × Trousers × Shoes, 2·3·4 = 24 outfits; the screen is Columns × Rows, 1920 × 1080 = 2,073,600 pixels.',
        'Refuse the commute trap: A × B ≠ B × A — the roster of B × A reads (x, 1), (x, 2), (x, 3), (y, 1), (y, 2), (y, 3) — but the sizes agree, 6 = 2·3 both ways: equal censuses, different sets.',
      ],
      answer: 'The registers: 6 = 3·2 on the pinned roster; 9 = 3 + 6 on the square; 64 = 8·8 on the board; 24 = 2·3·4 on the wardrobe — one multiplication principle, every product; the order law (1, x) ≠ (x, 1) keeps the cells distinct.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the relation census and its extremes',
      steps: [
        'Define R on D = {1, 2, 3, 4, 6, 12}: R holds (a, b) exactly when a divides b — a subset of the 36-cell grid D × D.',
        'Row census: 1 divides 6 (all of D); 2 divides 4 — 2, 4, 6, 12; 3 divides 3 — 3, 6, 12; 4 divides 2 — 4, 12; 6 divides 2 — 6, 12; 12 divides 1 — 12 alone: the row counts 6, 4, 3, 2, 2, 1.',
        'Total: 6 + 4 + 3 + 2 + 2 + 1 = 18 pairs — the pinned census, drawn cell by cell on the matrix of Figure F5.',
        'Bracket it: on a 3-set the extremes are the empty relation 0, the identity 3 (the diagonal), and the full relation 9 = |A × A| — and every relation on the 6-set D lives between 0 and 36, with 18 one interior point.',
      ],
      answer: '18 pairs on D — the row census 6, 4, 3, 2, 2, 1 totalling 18 of 36; on a 3-set the anchors are identity 3 and full 9, and the halving of 36 is a coincidence, not a law.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the power set and the dictionary',
      steps: [
        'Climb the ladder with rosters: |℘(∅)| = 1 (the roster {∅}); |℘({1})| = 2 (∅, {1}); |℘({1,2})| = 4 (∅, {1}, {2}, {1,2}); |℘({1,2,3})| = 8 — all eight: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}.',
        'Read the doubling: 1, 2, 4, 8 = 2⁰, 2¹, 2², 2³ — each element added doubles the census, every old subset returning twice.',
        'Run the dictionary: ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101, {1,2,3} ↔ 111 — the four pinned pairings, and the other four fill the table.',
        'Read the census twice: 8 subsets, and 1.3’s register says 2³ = 8 functions from {1,2,3} to {0,1} — the same number because the dictionary is a bijection: subsets ARE characteristic functions ARE bit strings.',
      ],
      answer: 'The ladder 1, 2, 4, 8 with every roster listed; the dictionary pinned at ∅ ↔ 000, {2} ↔ 010, {1,3} ↔ 101, {1,2,3} ↔ 111; and the double census 8 = 2³ = 8 — subsets, functions, strings, one bijection.',
    },
    {
      kind: 'para',
      text: 'The chapter walked one last time. 1.1 drew the line between the worlds and priced the byte; 1.2 assembled the logic; 1.3 put the sets to work; 1.4 taught the costumes on √2 = 1.4142136; 1.5 classified the machines at g∘f(3) = 16 vs f∘g(3) = 10; and 1.6 — this lesson — built the product (6 = 3·2, 24 = 2·3·4, 64 = 8·8), housed the relations in it (18 of 36), raised the power set (1, 2, 4, 8) and crossed the bijection to the bit strings ({1,3} ↔ 101), the bridge chapter 8 will spend a chapter crossing back over. The viewpoint is now fully armed: structures to be counted, algorithms to run the counting, proofs to certify it — the continents of 1.1’s map, waiting. Chapter 2 opens with algorithms; the quiz and the ladder below are the chapter’s last toll, and the ticket they buy reads: you can build what mathematics runs on.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4, 3, 2, 4, 1] — PINNED, exact 43241)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'What is |{1,2,3} × {x,y}|, and which entries does the roster hold?',
          options: [
            '3 — one pair per element of the first set: the second coordinate is determined by the first',
            '5 — the six grid cells minus the one corner where both coordinates coincide, an invisible cell until you count',
            '9 = 3² — the square census: any product built from a 3-set holds nine pairs',
            '2 — one pair per element of the second set: the first coordinate merely labels the column',
            '6 = 3·2 — the roster (1,x), (1,y), (2,x), (2,y), (3,x), (3,y), one pair per grid cell',
          ],
          answer: 4,
          explain: 'Run the grid: 3 rows for the elements of {1,2,3}, 2 columns for {x,y}, one cell per ordered pair — |A × B| = 6 = 3·2, option (e), and the roster holds the witnesses (1, x) and (3, y). Option (a) counts only the first coordinates: the second coordinate is FREE, one full column per row — the pair census multiplies, it does not take one choice per element. Option (b) is an off-by-one with no census behind it: the grid’s six cells are structural, and none of them “coincides” — the product holds pairs of DIFFERENT sets, so no diagonal is removed. Option (c) imports the square census 9 = 3², which belongs to A × A on {0,1,2} — the wrong product at the wrong register. Option (d) counts the columns alone, the mirror error of (a).',
        },
        {
          q: 'Under the bit-string dictionary on {1,2,3}, which string codes the subset {1,3}?',
          options: [
            '111 — every position switched on: the full set {1,2,3} itself',
            '110 — the subset’s elements read as a run of 1s from the left, then padded',
            '000 — nothing switched on: the empty set ∅',
            '101 — position 1 on (1 is in), position 2 off (2 is out), position 3 on (3 is in)',
            '010 — the middle position only, which codes {2}',
          ],
          answer: 3,
          explain: 'The dictionary answers position by position: 1 ∈ {1,3}, so position 1 holds 1; 2 ∉ {1,3}, so position 2 holds 0; 3 ∈ {1,3}, so position 3 holds 1 — the string is 101, option (d), one of the four engine-pinned pairings, with ∅ ↔ 000, {2} ↔ 010 and {1,2,3} ↔ 111 its siblings. Option (a) is the full set’s string: 111 codes {1,2,3}, all three elements in. Option (b) invents a run-then-pad rule the dictionary does not own — positions answer for FIXED elements, not for “however many are in”. Option (c) is the empty set’s string, the opposite subset. Option (e) is {2}’s string — the dictionary of 1.6’s Figure F7, read on the wrong row.',
        },
        {
          q: 'How many pairs does the divisibility relation hold on D = {1,2,3,4,6,12}?',
          options: [
            '36 = 6·6 — the whole grid D × D: on divisors, everything divides everything',
            '6 — the diagonal alone: every element divides itself and nothing more',
            '18 — the row census 6 + 4 + 3 + 2 + 2 + 1, one row per divider, only the dividing pairs inked',
            '21 = 6 + 5 + 4 + 3 + 2 + 1 — the triangular register of an at-most relation',
            '12 — half of the outfit census 24, since D has six elements and outfits halve',
          ],
          answer: 2,
          explain: 'A relation is a SUBSET of D × D, so count the filled cells row by row: 1 divides all 6 elements; 2 divides 4 — the pairs (2,2), (2,4), (2,6), (2,12); 3 divides 3; 4 divides 2; 6 divides 2; 12 divides 1 — the row census 6, 4, 3, 2, 2, 1 totalling the pinned 18, option (c). Option (a), 36, is the FULL relation |D × D|: it forgets the subset — most pairs fail the criterion (2 does not divide 3). Option (b), 6, is the identity relation — the diagonal — forgetting that 1, 2, 3, 4 and 6 each divide more than themselves. Option (d), 21, is the triangular census of an at-most relation: divisibility compares multiples, not sizes. Option (e), 12, borrows the outfit register 24 = 2·3·4 and halves it — no law connects wardrobes to divisors.',
        },
        {
          q: 'A wardrobe holds 2 shirts, 3 trousers and 4 pairs of shoes. How many distinct outfits — one choice from each category — exist?',
          options: [
            '9 = 2 + 3 + 4 — the categories pool their choices',
            '6 = 2·3 — the shirt and the trousers decide the outfit; the shoes are an accessory',
            '25 = 24 + 1 — the empty outfit, wearing nothing at all, counts as an outfit too',
            '23 = 24 − 1 — the outfit that repeats yesterday’s choice is not an outfit',
            '24 = 2·3·4 — each coordinate chosen independently, so the censuses multiply',
          ],
          answer: 4,
          explain: 'An outfit is a 3-tuple (shirt, trousers, shoes) with one independent choice per coordinate: 2 choices of shirt, 3 of trousers, 4 of shoes — 2·3·4 = 24, option (e), the pinned census drawn as the 24-leaf tree of Figure F4. Option (a), the sum 9, counts the GARMENTS — choices combine, they do not queue; this is the register’s most profitable wrong answer. Option (b), 6 = 2·3, is the shirt-and-trouser census: the shoe coordinate is as independent as the others and cannot be dropped. Option (c) invents an “empty outfit” — an empty coordinate would make the product itself empty (Shirts × Trousers × ∅ = ∅), not add one. Option (d) subtracts a “repeat” the census never counted: the 24 tuples are distinct, and repetition of an OUTFIT is not a member of the product at all.',
        },
        {
          q: 'Six people meet and each pair shakes hands exactly once. What are the ordered and the unordered censuses?',
          options: [
            '30 ordered and 30 unordered — order is irrelevant to a handshake, so both censuses agree',
            '30 ordered and 15 unordered — the grid counts each mutual pair twice, (A,B) and (B,A), so the honest census halves: 6·5 = 30, C(6,2) = 15',
            '15 ordered and 30 unordered — the mutual pairs double when the listing is made',
            '36 ordered and 18 unordered — all 6 × 6 cells count, then halve',
            '6 ordered and 3 unordered — one shake per person, then halve',
          ],
          answer: 1,
          explain: 'Build the grid People × People: 36 cells, of which the diagonal 6 are the identity pairs (a, a) — no self-handshakes — leaving the off-diagonal 30 = 6·5 ordered pairs of distinct people. Each handshake is mutual, so the grid holds it twice, at (A,B) and at its mirror (B,A): the unordered census halves, 30 ÷ 2 = 15 = C(6,2), option (b). Option (a) refuses the halving: the ORDERED census genuinely counts A-shakes-B and B-shakes-A as two pairs — that is what order means, and the pair law (A,B) ≠ (B,A) enforces it. Option (c) inverts the registers. Option (d) keeps the diagonal: (A,A) names nobody shaking hands. Option (e) counts people, not pairs — chapter 4’s door, priced here and industrialized there.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Product and Power-Set Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'List the roster of {1,2,3} × {x,y} in full, count it, and verify that (1,x) and (3,y) belong while (x,1) does not.',
            solution: [
              'State the clause: A × B holds the ordered pairs (a, b) with a from {1,2,3} and b from {x,y} — first coordinate from the numbers, second from the letters.',
              'List by rows: 1 pairs with x and y — (1,x), (1,y); 2 gives (2,x), (2,y); 3 gives (3,x), (3,y).',
              'Count: 3 rows × 2 columns = 6 cells, one pair each — |A × B| = 6 = 3·2.',
              'Check membership: (1,x) and (3,y) sit in the roster, engine-pinned; (x,1) does not — its first coordinate x is not an element of {1,2,3}, and the pair (1,x) ≠ (x,1).',
            ],
            answer: 'The roster {(1,x), (1,y), (2,x), (2,y), (3,x), (3,y)}; |A × B| = 6 = 3·2; (1,x), (3,y) ∈ A × B while (x,1) ∉ A × B.',
          },
          {
            q: 'List every subset of ∅, of {1}, and of {1,2}, and state the three census values as powers of two.',
            solution: [
              '∅: the empty set is a subset of itself, vacuously — ℘(∅) = {∅}, so |℘(∅)| = 1 = 2⁰.',
              '{1}: the subsets are ∅ and {1} — |℘({1})| = 2 = 2¹.',
              '{1,2}: the subsets are ∅, {1}, {2}, {1,2} — all four listed, |℘({1,2})| = 4 = 2².',
              'Read the ladder: 1, 2, 4 — the doubling census, each rung twice the one below.',
            ],
            answer: '|℘(∅)| = 1 with roster {∅}; |℘({1})| = 2 with roster ∅, {1}; |℘({1,2})| = 4 with roster ∅, {1}, {2}, {1,2} — the census 2⁰, 2¹, 2² = 1, 2, 4.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'For A = {0,1,2}, list the nine pairs of A × A, split them into diagonal and off-diagonal, and verify the total 9 = 3².',
            solution: [
              'List by rows: (0,0), (0,1), (0,2); (1,0), (1,1), (1,2); (2,0), (2,1), (2,2) — nine pairs.',
              'Split: the diagonal (0,0), (1,1), (2,2) — 3 pairs, first coordinate equal to second; the remaining six are off-diagonal.',
              'Price the off-diagonal: 3 choices for the first coordinate, then 2 choices left for the second — 6 = 3·2, ordered pairs of distinct elements.',
              'Total: 3 + 6 = 9 = 3² — the square census |A × A| = |A|².',
            ],
            answer: 'Nine pairs; diagonal 3 — (0,0), (1,1), (2,2); off-diagonal 6 = 3·2; total 3 + 6 = 9 = 3².',
          },
          {
            q: 'A wardrobe holds 2 shirts, 3 trousers and 4 pairs of shoes. Count the outfits by the multiplication principle, name the principle’s home lesson, and refute the sum 2 + 3 + 4 = 9.',
            solution: [
              'An outfit is a 3-tuple (shirt, trousers, shoes) — one independent choice per coordinate.',
              'Multiply: 2·3·4 = 24 outfits — the census drawn as the 24-leaf tree of Figure F4.',
              'Name the principle: the fundamental principle of counting, banked in Advanced Algebra as the lesson aa-the-fundamental-principle-of-counting.',
              'Refute the sum: 9 = 2 + 3 + 4 counts the GARMENTS, not the outfits — independent choices combine multiplicatively, never additively; the register’s most profitable wrong answer.',
            ],
            answer: '24 = 2·3·4 outfits, by the multiplication principle (aa-the-fundamental-principle-of-counting); the sum 9 counts clothes, not combinations.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Work the divisibility relation on D = {1,2,3,4,6,12}: give the row census, the total, and — for contrast — the identity and full relations on a 3-set.',
            solution: [
              'Row by row: 1 divides all 6; 2 divides 4 — the pairs (2,2), (2,4), (2,6), (2,12); 3 divides 3 — (3,3), (3,6), (3,12); 4 divides 2 — (4,4), (4,12); 6 divides 2 — (6,6), (6,12); 12 divides 1 — (12,12) alone.',
              'Total: 6 + 4 + 3 + 2 + 2 + 1 = 18 pairs, of the 36 cells of D × D.',
              'Diagonal check: the 6 pairs (a, a) are always present — every element divides itself — with 12 more pairs off the diagonal.',
              'Contrast the extremes: on a 3-set the identity relation holds 3 pairs (the diagonal) and the full relation 9 = |A × A|; the empty relation 0 brackets everything from below.',
            ],
            answer: 'Row census 6, 4, 3, 2, 2, 1 totalling 18; the diagonal 6 within them; on a 3-set the anchors are identity 3 and full 9, with 0 the floor.',
            figures: [
              {
                caption: 'Solved on the figure: the 18 worked on the matrix — the running total 6 → 10 → 13 → 15 → 17 → 18 with the row additions +4, +3, +2, +2, +1, the diagonal split 6 + 12, and the extremes identity 3, full 9, divisibility 18 of 36 set beside it.',
                svg: dm106S1(),
              },
            ],
          },
          {
            q: 'List all eight subsets of {1,2,3}, pair each with its bit string, and verify the census 8 = 2³ against the doubling ladder 1, 2, 4, 8.',
            solution: [
              'List in dictionary order: ∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3} — eight subsets, nothing skipped.',
              'Pair: ∅ ↔ 000, {1} ↔ 100, {2} ↔ 010, {3} ↔ 001, {1,2} ↔ 110, {1,3} ↔ 101, {2,3} ↔ 011, {1,2,3} ↔ 111.',
              'Count both sides: 8 subsets, 8 strings — the pairing is a bijection, so the censuses must agree.',
              'Check the ladder: |℘(∅)| = 1, |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — the doubling 1, 2, 4, 8 = 2⁰, 2¹, 2², 2³.',
            ],
            answer: 'The eight subsets as listed, paired with 000 through 111; 8 = 2³ on both sides — the bijection forces the agreement, and the ladder 1, 2, 4, 8 confirms it.',
            figures: [
              {
                caption: 'Solved on the figure: the eight rosters against the doubling ladder — the full roster of ℘({1,2,3}) on the left, the chips 1 → 2 → 4 → 8 labelled 2⁰ to 2³ on the right, joined as one census: eight rosters = 2³ = 8.',
                svg: dm106S2(),
              },
            ],
          },
          {
            q: 'On A = {1,2,3}: list the identity relation and the full relation, count each, and explain why every reflexive relation must contain the identity — using the order law (1,2) ≠ (2,1) where it matters.',
            solution: [
              'Identity: {(1,1), (2,2), (3,3)} — 3 pairs, the diagonal of the 3 × 3 grid.',
              'Full: A × A itself — all 9 = |A × A| pairs; no relation on A can hold more.',
              'Reflexivity: a relation is reflexive when every pair (a, a) belongs, so the identity’s 3 diagonal pairs are contained in every reflexive relation — the diagonal is the reflexive floor.',
              'Order law: the identity holds (1,1) but never (1,2); and since (1,2) ≠ (2,1), holding (1,2) does not earn (2,1) — containment of mirrors is a property to CHECK, never a given.',
            ],
            answer: 'Identity 3 pairs — the diagonal; full 9 = |A × A|; every reflexive relation contains the identity’s 3 pairs; and (1,2) ≠ (2,1) means no relation automatically contains the mirror of what it holds.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). For |A| = 3 and |B| = 2, evaluate |A × B|, |B × A|, |A × A| and |B × B|, and state which of the products agree as SETS when A ≠ B.',
            solution: [
              'Rectangular censuses: |A × B| = 3·2 = 6 and |B × A| = 2·3 = 6 — the census commutes even though the sets do not.',
              'Square censuses: |A × A| = 3² = 9 and |B × B| = 2² = 4.',
              'Set equality: A × B ≠ B × A whenever A ≠ B — the pinned witness is membership: (1, x) ∈ A × B but (1, x) ∉ B × A, because the first coordinate of a pair in B × A must come from B.',
              'Verdict: the four SIZES are 6, 6, 9, 4; the only genuine set-agreements are the trivial ones (each product with itself) — equal censuses never force equal sets.',
            ],
            answer: '6, 6, 9, 4 — the four censuses; A × B and B × A agree in size (6 = 2·3) but differ as sets when A ≠ B: membership, not size, decides set equality.',
          },
          {
            q: 'Exam-style (GATE CS register). For |A| = 3, the value of |℘(A)| is: (a) 3 (b) 6 (c) 8 (d) 9 (e) 2n = 6. Choose, refute the four you reject, and evaluate |℘(∅)| besides.',
            solution: [
              'Run the ladder: |℘({1,2,3})| = 8 = 2³ — option (c) — all eight subsets listed in Illustration 3 and Figure F6.',
              'Refute (a) 3: that is |A| itself — the set’s own size, not the count of its subsets.',
              'Refute (b) 6: the rectangular register 3·2 — the product census imported into a power-set question; wrong construction.',
              'Refute (d) 9 = 3²: the square census |A × A| — again the wrong construction; the power set counts subsets, not pairs.',
              'Refute (e) 2n = 6: the linear guess — the true law doubles at every rung, and |℘(∅)| = 1 closes the dossier: NOT 0, the roster is {∅}.',
            ],
            answer: '(c) 8 = 2³, with the ladder 1, 2, 4, 8 behind it; refuted — 3 (|A|), 6 (3·2, the product register), 9 (3², the square register), 2n (the linear guess); and |℘(∅)| = 1.',
          },
          {
            q: 'Exam-style (GATE CS register). A relation on a 6-element set can hold at most how many pairs? (a) 6 (b) 15 (c) 18 (d) 30 (e) 36. Choose, and refute the four you reject.',
            solution: [
              'At most the FULL relation: every cell of the 6 × 6 grid, 6·6 = 36 — option (e).',
              'Refute (c) 18: that is the divisibility witness’s census — one interior relation, not a bound; a relation MAY hold all 36 pairs.',
              'Refute (b) 15: C(6,2) = 15 — the unordered handshake register; relations hold ORDERED pairs, and the register belongs to chapter 4’s door.',
              'Refute (d) 30: the ordered handshake 6·5 — it subtracts the diagonal, but (a, a) is a perfectly legal pair and the full relation keeps it.',
              'Refute (a) 6: the identity relation — the diagonal alone, the minimum a reflexive relation can hold, not the maximum.',
            ],
            answer: '(e) 36 = 6·6, the full relation A × A; refuted — 18 (the divisibility witness, an interior point), 15 (the unordered handshake), 30 (the ordered handshake, diagonal subtracted), 6 (the identity).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Six people meet and each pair shakes hands exactly once. Compute the ordered and the unordered censuses, connect both to the grid People × People, and name the chapter that industrializes the halving.',
            solution: [
              'The grid: People × People holds 6 × 6 = 36 cells; the diagonal 6 are the identity pairs (a, a) — nobody shakes their own hand.',
              'Ordered: the off-diagonal 36 − 6 = 30 = 6·5 ordered pairs of distinct people.',
              'Unordered: each handshake was counted twice — (A,B) and its mirror (B,A) — so the honest census halves: 30 ÷ 2 = 15 = C(6,2).',
              'Name the door: chapter 4 — counting — industrializes the halving into permutations and combinations; the law is divide by 2 exactly when the pair is unordered.',
            ],
            answer: 'Ordered 30 = 6·5 — the off-diagonal of the 36-cell grid; unordered 15 = C(6,2) = 30 ÷ 2, halved because each mutual pair was counted twice; ch. 4 owns the industrial version.',
            figures: [
              {
                caption: 'Solved on the figure: the 30 versus 15 contrast — the 6 × 6 ordered grid with its 30 orange off-diagonal cells and 6 amber diagonal cells on the left, the fifteen unordered pair chips AB through EF on the right, and the halving law 30 ÷ 2 = 15 = C(6,2) between them.',
                svg: dm106S3(),
              },
            ],
          },
          {
            q: 'How many relations exist from A = {1,2,3} to B = {x,y}? Verify by the power-set route, and contrast with 1.3’s function census 2³ = 8.',
            solution: [
              'A relation from A to B is ANY subset of A × B — and |A × B| = 6 = 3·2 pairs.',
              'Count subsets: relations number |℘(A × B)| = 2⁶ = 64 — the power set of a 6-element set.',
              'Cross-check by the dictionary: each of the 6 pairs is independently in or out — 2 × 2 × 2 × 2 × 2 × 2 = 64, the multiplication principle at six switches.',
              'Contrast functions: only 2³ = 8 functions from {1,2,3} to {x,y} exist (1.3’s census, one image per input) — a function is a very special relation, 8 of the 64.',
            ],
            answer: '64 = 2⁶ relations — the subsets of the 6-pair product; of these only 8 = 2³ are functions, 1.3’s census now seen as a count inside the relation census.',
          },
          {
            q: 'Compute the four chapter registers — |{1,2,3} × {x,y}|, |{0,1,2} × {0,1,2}|, the outfit census, and the divisibility census — and name the single principle behind all four.',
            solution: [
              'First: |{1,2,3} × {x,y}| = 6 = 3·2 — the roster of six pairs, Figure F1.',
              'Second: |{0,1,2} × {0,1,2}| = 9 = 3² — the square census, diagonal 3 + off-diagonal 6.',
              'Third: the outfit census 24 = 2·3·4 — the 24 leaves of the tree of Figure F4.',
              'Fourth: the divisibility census 18 = 6 + 4 + 3 + 2 + 2 + 1 — the row census of the matrix of Figure F5.',
              'Name the principle: the multiplication principle, the lesson aa-the-fundamental-principle-of-counting — independent choices multiply, whether the register is pairs, cells, leaves or rows.',
            ],
            answer: '6 = 3·2; 9 = 3² (3 + 6); 24 = 2·3·4; 18 = 6 + 4 + 3 + 2 + 2 + 1 — one principle behind all four: the multiplication principle.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research problem. Argue that |℘(A)| = 2ⁿ for every finite set A via the bit-string bijection, and state exactly what a chapter 3 induction proof would ADD to the argument.',
            solution: [
              'Fix an order: list A = {a₁, …, aₙ}; every subset is read against this fixed order.',
              'Encode and decode: S ↦ its string (position i holds 1 exactly when aᵢ ∈ S), and every string ↦ the set of elements whose positions hold 1 — the two maps are mutual inverses.',
              'Conclude the bijection: injective (subsets differing at some element yield strings differing at that position) and surjective (every string decodes), so subsets and strings share one census.',
              'Count the strings: n independent two-valued positions give 2ⁿ strings — hence |℘(A)| = 2ⁿ, witnessed at the ladder 1, 2, 4, 8 for n = 0, 1, 2, 3.',
              'What induction adds: the bijection is already a proof for each FIXED n; chapter 3’s induction certifies the ladder as ONE law for all n — the base case |℘(∅)| = 1 = 2⁰, and the domino step “true at n implies true at n + 1” via the newcomer-doubling argument: each element added doubles the census, 2ⁿ⁺¹ = 2·2ⁿ.',
            ],
            answer: '|℘(A)| = 2ⁿ by the bijection subsets ↔ bit strings (mutual inverse maps, 2ⁿ strings); induction’s addition is the uniform all-n certificate — base |℘(∅)| = 1, doubling step 2ⁿ⁺¹ = 2·2ⁿ — chapter 3’s first client.',
          },
          {
            q: 'Research problem. Using Kuratowski’s definition (a,b) = {{a},{a,b}}, prove the pair law — (a,b) = (c,d) exactly when a = c and b = d — and derive the order law (1,2) ≠ (2,1) from the SET law {1,2} = {2,1}.',
            solution: [
              'Suppose {{a},{a,b}} = {{c},{c,d}} as sets. Case a = b: the left side is the single-element family {{a}}; equality forces {{c},{c,d}} = {{a}} too, so c = d = a — a = c and b = d hold.',
              'Case a ≠ b: the left family has exactly two members, and {a} is its unique SINGLETON; set equality forces the other family’s singleton to be {a} as well, so {a} = {c} and a = c.',
              'Finish the case: with a = c, the remaining members give {a,b} = {c,d} = {a,d}; since b ≠ a, the element b of {a,b} must be d — so b = d. The converse direction is immediate: matching coordinates give identical families.',
              'Derive the order law: (1,2) = {{1},{1,2}} and (2,1) = {{2},{1,2}}; the singleton members {1} and {2} differ (their elements differ), so the families differ — (1,2) ≠ (2,1).',
              'Note the miracle honestly: the set law {1,2} = {2,1} holds throughout — braces are blind to order — yet the construction recovers order from WHICH singleton appears: order built from sets, exactly as 1.3’s materials promised.',
            ],
            answer: 'The pair law holds: (a,b) = (c,d) forces a = c and b = d — the singleton member pins the first coordinate, the remaining member pins the second; hence (1,2) = {{1},{1,2}} ≠ {{2},{1,2}} = (2,1) even though {1,2} = {2,1}: order recovered from set language.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The product census',
      latex: '|A \\times B| = |A| \\cdot |B|, \\qquad 3 \\cdot 2 = 6, \\;\\; 3^{2} = 9, \\;\\; 8 \\cdot 8 = 64',
      note: 'Pairs multiply: m choices for the first coordinate, n for the second, mn pairs — witnessed at 6 = 3·2, at the square 9 = 3² (diagonal 3 + off-diagonal 6), and at the chessboard’s 8×8 = 64. A × B ≠ B × A in general, yet the SIZES agree: the census commutes, the sets do not.',
    },
    {
      kind: 'formula',
      name: 'The tuple census',
      latex: '|A_1 \\times \\cdots \\times A_k| = n_1 n_2 \\cdots n_k, \\qquad 2 \\cdot 3 \\cdot 4 = 24',
      note: 'Independent coordinates multiply: the wardrobe’s 2·3·4 = 24 outfits, the tree’s 24 leaves; one empty factor empties the product (2·0·4 = 0). Advanced Algebra’s fundamental principle of counting (aa-the-fundamental-principle-of-counting) at every register.',
    },
    {
      kind: 'formula',
      name: 'The subset census',
      latex: '|\\wp(A)| = 2^{n} \\;\\; (|A| = n), \\qquad 2^{0}, 2^{1}, 2^{2}, 2^{3} = 1, 2, 4, 8',
      note: 'The power-set ladder: |℘(∅)| = 1 (the roster {∅} — never 0), |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 — each element added doubles the census; the byte 2⁸ = 256 and ten bits 2¹⁰ = 1024 continue the run; the formal induction is chapter 3’s.',
    },
    {
      kind: 'formula',
      name: 'The bit-string dictionary',
      latex: 'S \\;\\mapsto\\; \\chi_S, \\qquad \\{1,3\\} \\leftrightarrow 101, \\;\\; \\{2\\} \\leftrightarrow 010, \\;\\; \\varnothing \\leftrightarrow 000',
      note: 'Subsets, characteristic functions and bit strings are one object in three costumes: 2ⁿ subsets = 2ⁿ functions A → {0,1} = 2ⁿ strings. The pinned pairings: {1,3} ↔ 101, {2} ↔ 010, ∅ ↔ 000, {1,2,3} ↔ 111 — the bridge chapter 8’s Boolean algebra crosses.',
    },
    {
      kind: 'formula',
      name: 'The ordered/unordered contrast',
      latex: '\\text{ordered } n(n-1) = 30, \\qquad \\text{unordered } \\tfrac{n(n-1)}{2} = 15 = C(6,2)',
      note: 'Six people: the off-diagonal of People × People is 6·5 = 30 ordered pairs; halved — because each mutual pair was counted twice, (A,B) and (B,A) — the unordered census is 30 ÷ 2 = 15 = C(6,2). Divide by 2 exactly when the pair is unordered; chapter 4 industrializes.',
    },
    {
      kind: 'formula',
      name: 'The relation extremes',
      latex: '0 \\le |R| \\le |A \\times B| = mn, \\qquad |R_{\\text{id}}| = n, \\;\\; |R_{\\text{full}}| = n^{2}',
      note: 'A relation is a subset of the product: on a 3-set between 0 and 9 pairs — identity 3 (the diagonal), full 9 = |A × A|; on D = {1,2,3,4,6,12} the divisibility witness holds 18 of 36, row census 6, 4, 3, 2, 2, 1. Count the filled cells, never the whole grid.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'ordered pair', def: 'The object (a, b) with first coordinate a and second coordinate b, governed by the law (a, b) = (c, d) exactly when a = c and b = d — so (1, 2) ≠ (2, 1) and (1, x) ≠ (x, 1): order is the message, and the pair law keeps the product census honest. Kuratowski’s definition {{a}, {a,b}} builds order out of set language alone.' },
        { term: 'cartesian product', def: 'The set A × B of all ordered pairs (a, b) with a from A and b from B — the roster of {1,2,3} × {x,y} holds six pairs, |A × B| = 6 = 3·2. Named for Descartes, whose coordinate pairing is every grid’s ancestor; the census law is the multiplication principle, and A × B ≠ B × A even when the sizes agree.' },
        { term: 'tuple', def: 'An ordered list of k coordinates — first to last, each from its own set — equal exactly when every coordinate matches; (1, 1, 2) ≠ (1, 2, 1), and repetition is legal where sets forbid it. The product A₁ × ⋯ × Aₖ holds all k-tuples, and the census multiplies: 2·3·4 = 24 outfits.' },
        { term: 'relation', def: 'A subset R of a product A × B: a set of ordered pairs, the pairs that pass some criterion. The divisibility relation on {1,2,3,4,6,12} holds 18 of the 36 pairs, row census 6, 4, 3, 2, 2, 1; chapter 5 builds its entire theory — reflexivity, symmetry, transitivity, orders — on this one-line definition, whose ground is this lesson.' },
        { term: 'power set', def: 'The set ℘(A) of ALL subsets of A — a set whose elements are sets. The ladder: |℘(∅)| = 1 (the roster {∅}), |℘({1})| = 2, |℘({1,2})| = 4, |℘({1,2,3})| = 8 with every roster listed — the doubling census 2⁰, 2¹, 2², 2³ = 1, 2, 4, 8, and in general |℘(A)| = 2ⁿ.' },
        { term: 'bit string', def: 'A sequence of n symbols from {0, 1} — 000 through 111 at n = 3, eight strings. The dictionary pairs each subset with its string ({1,3} ↔ 101, ∅ ↔ 000), making the string census and the subset census one census: 2ⁿ on both sides, the bridge chapter 8’s Boolean algebra crosses.' },
        { term: 'characteristic function', def: 'The function χS : A → {0, 1} with χS(a) = 1 exactly when a ∈ S — 1.3’s object recalled, and the bit string in functional dress. The census reads twice: 2³ = 8 functions from a 3-set to {0,1} (1.3’s register) and 8 subsets of a 3-set (this lesson) — the same number because the objects are paired.' },
        { term: 'the subset census', def: 'The law |℘(A)| = 2ⁿ for |A| = n: each element independently in or out — 2 × 2 × ⋯ × 2 = 2ⁿ subsets, witnessed at 1, 2, 4, 8 and argued by the bit-string bijection; the formal induction proof (base 1, doubling step 2ⁿ⁺¹ = 2·2ⁿ) is chapter 3’s first client.' },
        { term: 'the identity relation', def: 'The relation {(a, a) : a ∈ A} — the diagonal of the A × A grid, 3 pairs on a 3-set. Every reflexive relation must contain it (the diagonal is the reflexive floor), and it is the smallest relation from which the off-diagonal census runs: |A × A| = n² splits into n on the diagonal and n(n−1) off it.' },
        { term: 'the full relation', def: 'The relation A × A itself — every pair held, 9 = |A × A| on a 3-set, 36 on the six-element D. It is the maximum a relation on A can hold (the minimum, 0, is the empty relation); the divisibility witness’s 18 of 36 is an interior point, and the halving of 36 is a coincidence, not a law.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one built the ordered pair and the product — the roster of six, the order law (1, x) ≠ (x, 1) against the set law {1, 2} = {2, 1}, the census |A × B| = mn. Section two braided tuples and read grids everywhere: 2·3·4 = 24 outfits, the chessboard’s 8×8 = 64, the plane ℝ × ℝ as the continuous neighbour, the truth tables reread as products. Section three housed the relations in products: the divisibility witness’s 18 pairs, the extremes identity 3 and full 9, chapter 5’s ground laid. Section four raised the power set: the ladder 1, 2, 4, 8 with every roster listed, the trap ∅ versus {∅} refused. Section five crossed the bijection: subsets ↔ strings ↔ characteristic functions, 8 = 2³ read twice, chapter 8’s bridge. Section six harvested the chapter — the synthesis census table, the handshake contrast 30 versus 15, the book’s doors — and closed it. Chapter 1 is complete: the viewpoint, the toolkit, the costumes, the machines, and now the raw material. Chapter 2 opens with algorithms, and the mathematics runs on what you have just built.',
    },

    /* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-discrete-viewpoint',
  title: 'The Discrete Viewpoint',
  summary:
    'What changes when the universe is finite or countable: the contrast with the continuous shelf, the logic toolkit assembled in working form (cross-referenced to Mathematical Logic for the formal theory), sets, functions and sequences as working objects, the three proof costumes (direct, contrapositive, contradiction), the function census with its counting laws, and the product and power-set machines that open the road to relations and Boolean algebra.',
  status: 'complete',
  lessons: [lessonDm101, lessonDm102, lessonDm103, lessonDm104, lessonDm105, lessonDm106],
}
