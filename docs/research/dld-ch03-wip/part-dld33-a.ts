import type { Block } from '../../../src/data/library/types'

/* =====================================================================
 * SEAT 3.3 — NAND and NOR Implementation (CS RUN 22)
 * SVG builders — house palette: ink #1e293b, muted #64748b, accent
 * #2563eb, accent2 #7c3aed, success #059669, warn #d97706 (bubbles),
 * danger #dc2626; fills #ffffff for gate bodies; stroke-width 1.0–2.0;
 * viewBox margins ≥ 8px; every figure aria-labelled.
 * ===================================================================== */

const DLD33_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD33_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

/** AND-shape body: rectangle with a right semicircular cap. */
export function dld33And(x: number, y: number, w: number, h: number, stroke = '#1e293b', fill = '#ffffff', sw = 1.6): string {
  const r = h / 2
  return `<path d="M ${x} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

/** OR-shape body: concave left edge, curved flanks meeting at a right tip. */
export function dld33Or(x: number, y: number, w: number, h: number, stroke = '#1e293b', fill = '#ffffff', sw = 1.6): string {
  return `<path d="M ${x} ${y} Q ${x + 0.62 * w} ${y} ${x + w} ${y + h / 2} Q ${x + 0.62 * w} ${y + h} ${x} ${y + h} Q ${x + 0.42 * h} ${y + h / 2} ${x} ${y} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

/** Inversion bubble — the small circle that marks complementation. */
export function dld33Bubble(cx: number, cy: number, stroke = '#d97706'): string {
  return `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="${stroke}" stroke-width="1.6"/>`
}

/** Wire through points (elbows at right angles); optional dash. */
export function dld33Wire(pts: number[][], sw = 1.4, dash = ''): string {
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#1e293b" stroke-width="${sw}"${d}/>`
}

/** Junction dot: a genuine connection where one wire branches into two. */
export function dld33Dot(cx: number, cy: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#1e293b"/>`
}

/** NOT gate: triangle plus output bubble, input at (x, y). */
export function dld33Not(x: number, y: number, s = 24): string {
  return (
    `<path d="M ${x} ${y - s / 2} L ${x + s} ${y} L ${x} ${y + s / 2} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>` +
    dld33Bubble(x + s + 4.5, y, '#1e293b')
  )
}

/** BODY FIGURE 1 — the two-level law: AND-OR above, NAND-NAND twin below. */
export function dld33TwoLevelLawSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33_HALO}>${s}</text>`
  const p: string[] = []
  // header
  p.push(t(280, 22, 'The two-level law — F = AB + CD, drawn twice', '#1e293b', 13.5, 700))
  p.push(t(280, 40, '(AB + CD) = ((AB)′ · (CD)′)′ — De Morgan, seat 2.2, read as a wiring instruction', '#64748b', 11.5))
  // ---- panel A: AND-OR ----
  p.push(t(36, 66, 'AND-OR — the algebra’s drawing', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[58, 96], [150, 96]]))
  p.push(dld33Wire([[58, 116], [150, 116]]))
  p.push(dld33Wire([[58, 152], [150, 152]]))
  p.push(dld33Wire([[58, 172], [150, 172]]))
  p.push(dld33Wire([[220, 106], [252, 106], [252, 120], [280, 120]]))
  p.push(dld33Wire([[220, 162], [252, 162], [252, 148], [280, 148]]))
  p.push(dld33Wire([[356, 134], [424, 134]]))
  p.push(dld33And(150, 80, 70, 52))
  p.push(dld33And(150, 136, 70, 52))
  p.push(dld33Or(280, 102, 76, 64))
  p.push(t(44, 100, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 120, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 156, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 176, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(t(432, 138, 'F = AB + CD', '#1e293b', 13, 700, 'start'))
  p.push(t(280, 204, 'two ANDs feed one OR — the shape every minimal sum of products wears', '#64748b', 11.5))
  // ---- panel B: NAND-NAND ----
  p.push(t(36, 228, 'NAND-NAND — the silicon’s drawing', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[58, 256], [150, 256]]))
  p.push(dld33Wire([[58, 276], [150, 276]]))
  p.push(dld33Wire([[58, 312], [150, 312]]))
  p.push(dld33Wire([[58, 332], [150, 332]]))
  p.push(dld33Wire([[230, 266], [250, 266], [250, 280], [270.5, 280]]))
  p.push(dld33Wire([[230, 322], [250, 322], [250, 308], [270.5, 308]]))
  p.push(dld33Wire([[356, 294], [424, 294]]))
  p.push(dld33And(150, 240, 70, 52))
  p.push(dld33And(150, 296, 70, 52))
  p.push(dld33Bubble(225.5, 266))
  p.push(dld33Bubble(225.5, 322))
  p.push(dld33Or(280, 262, 76, 64))
  p.push(dld33Bubble(275, 280))
  p.push(dld33Bubble(275, 308))
  p.push(t(44, 260, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 280, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 316, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 336, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(t(432, 298, 'F = AB + CD', '#1e293b', 13, 700, 'start'))
  p.push(t(432, 314, 'identical truth table', '#64748b', 10.5, 400, 'start'))
  // bubble-pairing arcs (dashed)
  p.push(`<path d="M 226 260 C 238 250, 258 262, 271 274" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<path d="M 226 328 C 238 338, 258 326, 271 314" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(t(280, 362, 'first level: AND shapes + output bubbles (a NAND’s primary portrait)', '#64748b', 11.5))
  p.push(t(280, 376, 'output stage: OR shape + input bubbles (the alternate portrait) — bubbles pair, inversions cancel', '#64748b', 11.5))
  // ---- panel C: the two portraits of NAND ----
  p.push(t(280, 400, 'The two portraits of one NAND package', '#1e293b', 12.5, 600))
  p.push(dld33Wire([[96, 424], [110, 424]]))
  p.push(dld33Wire([[96, 440], [110, 440]]))
  p.push(dld33Wire([[175, 432], [190, 432]]))
  p.push(dld33And(110, 412, 56, 40))
  p.push(dld33Bubble(170.5, 432))
  p.push(t(234, 437, '≡', '#1e293b', 17, 700))
  p.push(dld33Wire([[248, 424], [258.5, 424]]))
  p.push(dld33Wire([[248, 440], [258.5, 440]]))
  p.push(dld33Wire([[324, 432], [340, 432]]))
  p.push(dld33Or(268, 412, 56, 40))
  p.push(dld33Bubble(263, 424))
  p.push(dld33Bubble(263, 440))
  p.push(t(138, 466, 'AND shape · output bubble', '#64748b', 10.5))
  p.push(t(296, 466, 'OR shape · input bubbles', '#64748b', 10.5))
  p.push(t(470, 437, '(ab)′ = a′ + b′', '#1e293b', 12.5, 700))
  p.push(t(470, 455, 'engine-verified on all 4 rows', '#64748b', 10))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 478" role="img" aria-label="The two-level law drawn twice: above, an AND-OR circuit with inputs A and B feeding one AND gate and inputs C and D feeding a second AND gate, both AND outputs entering an OR gate that produces F equals AB plus CD; below, the NAND-NAND twin in which the same inputs feed two NAND gates drawn as AND shapes with output bubbles, whose outputs enter a NAND drawn in its alternate portrait, an OR shape with a bubble on each input, with dashed arcs showing each first-level output bubble pairing with an output-stage input bubble; at the bottom, the two portraits of a single NAND package joined by the identity (ab) prime equals a prime plus b prime, engine-verified on all four rows." font-family="${DLD33_FONT}">${p.join('')}</svg>`
}

/** BODY FIGURE 2 — the alternate-symbol panel: NAND and NOR both ways. */
export function dld33AlternateSymbolsSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'One gate, two honest portraits — the De Morgan identities', '#1e293b', 13.5, 700))
  // ---- row 1: NAND ----
  p.push(t(36, 100, 'NAND', '#2563eb', 12.5, 700, 'start'))
  p.push(dld33Wire([[80, 84], [96, 84]]))
  p.push(dld33Wire([[80, 104], [96, 104]]))
  p.push(dld33Wire([[173, 94], [188, 94]]))
  p.push(dld33And(96, 68, 68, 52))
  p.push(dld33Bubble(168.5, 94))
  p.push(t(74, 88, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(74, 108, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(196, 98, '(a·b)′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(258, 99, '≡', '#1e293b', 16, 700))
  p.push(dld33Wire([[272, 84], [282.5, 84]]))
  p.push(dld33Wire([[272, 104], [282.5, 104]]))
  p.push(dld33Wire([[360, 94], [376, 94]]))
  p.push(dld33Or(292, 68, 68, 52))
  p.push(dld33Bubble(287, 84))
  p.push(dld33Bubble(287, 104))
  p.push(t(266, 88, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(266, 108, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(384, 98, 'a′ + b′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(130, 136, 'AND shape · output bubble', '#64748b', 10.5))
  p.push(t(326, 136, 'OR shape · input bubbles', '#64748b', 10.5))
  p.push(t(280, 156, '(ab)′ = a′ + b′ — engine-verified on all 4 rows; two portraits, one package', '#64748b', 12))
  // ---- row 2: NOR ----
  p.push(t(36, 222, 'NOR', '#7c3aed', 12.5, 700, 'start'))
  p.push(dld33Wire([[80, 206], [96, 206]]))
  p.push(dld33Wire([[80, 228], [96, 228]]))
  p.push(dld33Wire([[173, 216], [188, 216]]))
  p.push(dld33Or(96, 190, 68, 52))
  p.push(dld33Bubble(168.5, 216))
  p.push(t(74, 210, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(74, 232, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(196, 220, '(a + b)′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(258, 221, '≡', '#1e293b', 16, 700))
  p.push(dld33Wire([[272, 206], [282.5, 206]]))
  p.push(dld33Wire([[272, 228], [282.5, 228]]))
  p.push(dld33Wire([[360, 216], [376, 216]]))
  p.push(dld33And(292, 190, 68, 52))
  p.push(dld33Bubble(287, 206))
  p.push(dld33Bubble(287, 228))
  p.push(t(266, 210, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(266, 232, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(384, 220, 'a′·b′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(130, 258, 'OR shape · output bubble', '#64748b', 10.5))
  p.push(t(326, 258, 'AND shape · input bubbles', '#64748b', 10.5))
  p.push(t(280, 278, '(a + b)′ = a′·b′ — the dual identity; every NOR wears the same two portraits', '#64748b', 12))
  // ---- row 3: the pairing rule ----
  p.push(t(280, 300, 'The pairing rule — an output bubble feeds an input bubble', '#1e293b', 12.5, 600))
  p.push(dld33Wire([[110, 330], [450, 330]], 1.6))
  p.push(dld33Bubble(170, 330))
  p.push(dld33Bubble(262, 330))
  p.push(`<rect x="156" y="312" width="120" height="36" rx="10" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>`)
  p.push(t(216, 306, 'two bubbles on one wire cancel', '#d97706', 11, 600))
  p.push(t(170, 348, 'output bubble', '#64748b', 10))
  p.push(t(262, 348, 'input bubble', '#64748b', 10))
  p.push(t(102, 334, 'x', '#1e293b', 11.5, 600, 'end'))
  p.push(t(458, 334, 'x — unchanged', '#1e293b', 11.5, 600, 'start'))
  p.push(t(280, 372, 'the discipline: pair every bubble — an unpaired bubble silently changes the function', '#64748b', 11.5))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 384" role="img" aria-label="The alternate graphic symbol panel: row one draws a NAND two ways — an AND shape with an output bubble reading (a times b) prime, identically an OR shape with a bubble on each input reading a prime plus b prime; row two draws a NOR two ways — an OR shape with an output bubble reading (a plus b) prime, identically an AND shape with a bubble on each input reading a prime times b prime; row three shows the pairing rule: two bubbles on one wire, an output bubble followed by an input bubble, cancel and pass the signal x through unchanged." font-family="${DLD33_FONT}">${p.join('')}</svg>`
}

/** BODY FIGURE 3 — the multilevel bubble-push walk in three mini-panels. */
export function dld33BubblePushSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'Multilevel bubble pushing — F = x(y + z′) + y′z in three moves', '#1e293b', 13.5, 700))
  p.push(t(280, 40, 'from three gate types to four NANDs — the net engine-verified equal to F on all 8 rows', '#64748b', 11.5))
  // ---- panel 1: the original mixed circuit ----
  p.push(t(36, 64, '1 · the original mixed circuit — 6 gates, 3 types (NOT, AND, OR)', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[50, 70], [160, 70], [160, 91], [190, 91]]))
  p.push(dld33Dot(110, 70))
  p.push(dld33Wire([[110, 70], [110, 130]]))
  p.push(dld33Not(110, 130, 24))
  p.push(dld33Wire([[143, 130], [240, 130], [240, 153], [260, 153]]))
  p.push(t(152, 124, 'y′', '#64748b', 10, 400, 'start'))
  p.push(dld33Wire([[50, 97], [260, 97]]))
  p.push(dld33Wire([[50, 174], [244, 174], [244, 171], [260, 171]]))
  p.push(dld33Dot(100, 174))
  p.push(dld33Wire([[100, 174], [100, 152], [112, 152]]))
  p.push(dld33Not(112, 152, 24))
  p.push(dld33Wire([[145, 152], [168, 152], [168, 109], [190, 109]]))
  p.push(t(150, 146, 'z′', '#64748b', 10, 400, 'start'))
  p.push(dld33Wire([[252, 100], [256, 100], [256, 115], [260, 115]]))
  p.push(dld33Wire([[320, 106], [348, 106], [348, 126], [380, 126]]))
  p.push(dld33Wire([[320, 162], [348, 162], [348, 146], [380, 146]]))
  p.push(dld33Wire([[442, 136], [478, 136]]))
  p.push(dld33Or(190, 78, 62, 44))
  p.push(dld33And(260, 84, 60, 44))
  p.push(dld33And(260, 140, 60, 44))
  p.push(dld33Or(380, 112, 62, 48))
  p.push(t(44, 74, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 101, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 178, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(246, 134, 'y + z′', '#64748b', 10, 400, 'end'))
  p.push(t(326, 98, 'x(y + z′)', '#64748b', 10, 400, 'start'))
  p.push(t(326, 156, 'y′z', '#64748b', 10, 400, 'start'))
  p.push(t(486, 140, 'F', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 196, 'two NOTs, two ANDs, two ORs — three gate types on one bill of materials', '#64748b', 11))
  // ---- panel 2: the rewrite ----
  p.push(t(36, 216, '2 · the rewrite — y′z = (y + z′)′: the second product is the complement of the sum', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[50, 235], [170, 235]]))
  p.push(dld33Wire([[50, 274], [156, 274], [156, 253], [160.5, 253]]))
  p.push(dld33Bubble(165, 253))
  p.push(dld33Wire([[232, 244], [310, 244], [310, 253], [330, 253]]))
  p.push(dld33Dot(270, 244))
  p.push(dld33Wire([[270, 244], [270, 284], [420.5, 284]]))
  p.push(dld33Bubble(425, 284))
  p.push(dld33Wire([[50, 216], [310, 216], [310, 235], [330, 235]]))
  p.push(dld33Wire([[390, 244], [410, 244], [410, 264], [430, 264]]))
  p.push(dld33Wire([[492, 274], [512, 274]]))
  p.push(dld33Or(170, 222, 62, 44))
  p.push(dld33And(330, 222, 60, 44))
  p.push(dld33Or(430, 250, 62, 48))
  p.push(t(44, 239, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 220, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 278, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(240, 238, 's = y + z′', '#64748b', 10, 400, 'start'))
  p.push(t(398, 238, 'x·s', '#64748b', 10, 400, 'start'))
  p.push(t(352, 278, 's′ = y′z', '#64748b', 10, 400, 'start'))
  p.push(t(518, 278, 'F', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 306, 'the two NOTs and the second AND of panel 1 collapse — one identity does their work', '#64748b', 11))
  p.push(t(280, 320, 'both product terms now hang from the single sum s = y + z′', '#64748b', 11))
  // ---- panel 3: the all-NAND net ----
  p.push(t(36, 340, '3 · the all-NAND net — 4 NANDs, zero other gate types', '#059669', 12, 600, 'start'))
  p.push(dld33Wire([[50, 377], [100, 377]]))
  p.push(dld33Dot(100, 377))
  p.push(dld33Wire([[100, 377], [100, 369], [120, 369]]))
  p.push(dld33Wire([[100, 377], [100, 385], [120, 385]]))
  p.push(dld33Wire([[187, 377], [240, 377], [240, 369], [250, 369]]))
  p.push(dld33Wire([[50, 404], [240, 404], [240, 385], [250, 385]]))
  p.push(dld33Wire([[317, 377], [340, 377]]))
  p.push(dld33Dot(340, 377))
  p.push(dld33Wire([[340, 377], [340, 373], [380, 373]]))
  p.push(dld33Wire([[340, 377], [356, 377], [356, 422], [460, 422]]))
  p.push(dld33Wire([[50, 350], [368, 350], [368, 357], [380, 357]]))
  p.push(dld33Wire([[447, 365], [447, 404], [460, 404]]))
  p.push(dld33Wire([[531, 413], [548, 413]]))
  p.push(dld33And(120, 356, 58, 42))
  p.push(dld33Bubble(182.5, 377))
  p.push(dld33And(250, 356, 58, 42))
  p.push(dld33Bubble(312.5, 377))
  p.push(dld33And(380, 344, 58, 42))
  p.push(dld33Bubble(442.5, 365))
  p.push(dld33And(460, 390, 62, 46))
  p.push(dld33Bubble(526.5, 413))
  p.push(t(44, 381, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 354, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 408, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(543, 404, 'F', '#1e293b', 11.5, 700))
  p.push(t(148, 412, 'g1 = (y·y)′ = y′', '#64748b', 10.5))
  p.push(t(283, 428, 'g2 = (y′·z)′ = y + z′', '#64748b', 10.5))
  p.push(t(409, 400, 'g3 = (x·g2)′', '#64748b', 10.5))
  p.push(t(300, 458, 'OUT = (g3·g2)′ = x·g2 + g2′ = F', '#1e293b', 11.5, 600))
  p.push(t(280, 478, 'every inversion now lives inside a NAND symbol — four identical gates, one gate type', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 488" role="img" aria-label="The multilevel bubble-push walk for F equals x times (y plus z prime) plus y prime z in three stacked panels: panel one, the original mixed circuit of six gates in three types — two NOT gates producing y prime and z prime, an OR gate forming y plus z prime, two AND gates forming x times the sum and y prime z, and an output OR; panel two, the rewrite where y prime z equals the complement of y plus z prime, so one OR gate with a bubbled z input forms s, one AND gate forms x times s, and an output OR takes x times s plus s prime through a bubble; panel three, the all-NAND net of four NAND gates — g1 is NAND of y with y giving y prime, g2 is NAND of g1 and z giving y plus z prime, g3 is NAND of x and g2, and OUT is NAND of g3 and g2, equal to F." font-family="${DLD33_FONT}">${p.join('')}</svg>`
}

/* =====================================================================
 * FIRST THIRD — opening; the two-level law AND-OR ≡ NAND-NAND
 * ===================================================================== */

export const blocks33a: Block[] = [
  {
    kind: 'para',
    text: "Seat 2.4 ended its gate census with a promise: NAND and NOR are universal, and each one, alone, can build every Boolean function there is. Seats 3.1 and 3.2 delivered the other half of the bargain — the map method that squeezes a truth table down to its minimal sum-of-products or product-of-sums form. This seat is where the two halves shake hands. An expression like $x'y' + yz' + xz$ is minimal *algebra*, but nobody etches algebra; what gets manufactured is gates, wires and pins. The question this lesson answers is therefore a strictly practical one: given the minimal form, how do I wire it from the gates that are actually cheapest to buy?",
  },
  {
    kind: 'para',
    text: "The economics behind that question is real. A fabrication run, a parts room or a teaching laboratory stocks gate *types*, and every distinct type on a circuit's bill of materials is a separate line: a separate package to purchase, a separate test procedure to qualify, a separate page of documentation, and — in the era when this discipline was forged — a separate mask set on the production line. A circuit built from one gate type only, where every package on the board carries the same part number, is cheaper to stock, faster to test, simpler to lay out and easier to debug, because a single spare of one kind repairs anything. The two conversion laws at the heart of this seat exist precisely to cash in that economics: they are the bridge from the mathematician's minimal expression to the production engineer's one-part-number board.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 7400: the gate that filled the parts rooms',
    text: "When Texas Instruments pushed the 54/74 transistor–transistor-logic families into the market in the mid-1960s, the simplest member of the series — one package holding four independent two-input NAND gates — became the workhorse of an entire generation of digital design, and by most industry accounts the best-selling logic integrated circuit ever made. Eight input pins, four output pins, power and ground: fourteen pins of pure NAND. Boards were laid out so that a single spare 7400 could repair nearly any fault, and 'standardise on NAND' became honest inventory policy in laboratories on every continent. The economics this seat explains is not a textbook abstraction — it is the reason that chip existed.",
  },
  {
    kind: 'para',
    text: "One caution before the machinery starts, because it saves an hour of confused debugging later: converting to NAND-NAND does not change the function, and it does not change the minimal form — it changes the *drawing*. The expression $x'y' + yz' + xz$ stays exactly what it is; what changes is which physical gates realize it. Every conversion in this seat is an identity, engine-verified as equality on every row of the truth table, never a simplification. When we say the AND-OR circuit and the NAND-NAND circuit are the same circuit, we mean it literally: same truth table, same minterms, same everything. The map gave you the smallest expression; this seat gives you the cheapest wiring of that expression.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'De Morgan is a wiring diagram',
    text: "Read $(ab)' = a' + b'$ backwards and it stops being an algebra exercise and becomes a drawing instruction. A NAND — an AND shape whose output is inverted — is equally an OR shape whose inputs are inverted; a NOR — an OR shape with an inverted output — is equally an AND shape with inverted inputs. Every conversion law in this lesson is De Morgan's pair of theorems from seat 2.2, applied to a schematic instead of to a formula. Master the two identities and this seat has no new mathematics in it at all — only craft.",
  },
  {
    kind: 'heading',
    text: 'The two-level law: AND-OR is NAND-NAND',
  },
  {
    kind: 'para',
    text: "Start with the shape every minimal SOP expression wears. A sum of products — $AB + CD$ in the abstract, or our flagship $x'y' + yz' + xz$ in the concrete — is realized by a **two-level implementation**: a first level of AND gates, one per product term, all feeding a single second-level OR gate that sums them. Textbooks call this the **AND-OR structure**, and seats 3.1 and 3.2 spent their entire length manufacturing expressions that fit it, because a minimal SOP is the natural output of grouping 1s on a map. The two-level law says this structure has a twin made of one gate type: replace every AND with a NAND and the OR with a NAND, and — provided the details are handled honestly — the output does not move.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Two-level structures: AND-OR and OR-AND',
    text: "A **two-level implementation** is a circuit in which every input signal passes through at most two gates before reaching the output. The **AND-OR structure** (a level of ANDs into an OR) realizes a sum of products; the **OR-AND structure** (a level of ORs into an AND) realizes a product of sums. Input bubbles — small inversion circles on incoming wires — may supply complemented literals without counting as a level. Two-level circuits are the fastest shape a Boolean function can wear, which is why the silicon industry built whole product families around them.",
  },
  {
    kind: 'derivation',
    title: 'The two-level NAND law',
    statement: "Show that the AND-OR realization of $F = AB + CD$ has a twin built entirely from NAND gates, with the same truth table.",
    steps: [
      {
        label: 'Insert a double complement',
        formula: "F = AB + CD = \\big((AB + CD)'\\big)'",
        explanation: "double negation is the identity — seat 2.2's involution law. We add two inversions on purpose, so that one of them can travel.",
      },
      {
        label: 'Push inward with De Morgan',
        formula: "(AB + CD)' = (AB)' \\cdot (CD)'",
        explanation: "the complement of a sum is the product of the complements — the second of the two De Morgan laws from seat 2.2.",
      },
      {
        label: 'Recognize the NAND shape',
        formula: "F = \\big((AB)' \\cdot (CD)'\\big)'",
        explanation: "a gate that complements the product of its inputs is a NAND; here its inputs are the two complemented products.",
      },
    ],
    result: "F = AB + CD = NAND(NAND(A, B), NAND(C, D)) — the OR of products is a NAND of NANDs: one gate type, two levels, same truth table.",
  },
  {
    kind: 'formula',
    name: 'The two-level NAND law',
    latex: "F = AB + CD = \\big((AB)'\\,(CD)'\\big)'",
    note: "An AND-OR circuit and its NAND-NAND twin compute one function. The engine pins the law on this chapter's witnesses: the cyclic flagship and the cover-P net both simulate equal to their expressions on all 8 rows.",
  },
  {
    kind: 'figure',
    caption:
      'The two-level law drawn twice. Above: the AND-OR reading of F = AB + CD — two AND gates feeding an OR. Below: the NAND-NAND twin — the same inputs feeding two NANDs (AND shapes with output bubbles), whose outputs enter a NAND drawn in its alternate portrait (an OR shape with input bubbles). Each first-level output bubble meets an output-stage input bubble — the dashed arcs mark the pairs — and each pair cancels, so the eye reads AB + CD flowing in. Bottom: the two portraits of one NAND package, joined by (ab)′ = a′ + b′.',
    svg: dld33TwoLevelLawSvg(),
  },
  {
    kind: 'para',
    text: "Read the lower panel of the figure slowly, because the bubbles are doing all the work and every later section reuses this reading. The two first-level gates are drawn as AND shapes each carrying one small output bubble — the **primary portrait** of a NAND — so they deliver $(AB)'$ and $(CD)'$ to the middle of the diagram. The output stage is deliberately drawn in its **alternate portrait**, an OR shape with a bubble on each input: arriving signals pass those bubbles and are re-inverted, so the gate computes $AB + CD$ — exactly the function we wanted. And because each input bubble sits face to face with a first-level output bubble, the inversions pair up and annihilate visually: bubble meets bubble, two complements cancel, and the circuit *reads* like the plain AND-OR it replaces.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Convert the cyclic flagship to NAND-NAND',
    steps: [
      "Take the cyclic flagship from seat 3.1 — cover A, $F = x'y' + yz' + xz$, engine-verified as $\\Sigma(0, 1, 2, 5, 6, 7)$ on all 8 rows. Its AND-OR realization is three two-input AND gates, one per product term, feeding one three-input OR.",
      "So, convert each AND to a NAND — keep the AND shape, add the output bubble — and convert the OR to a three-input NAND. The engine re-tagged exactly this net for us: a NAND-NAND wired over the three products $x'y'$, $yz'$ and $xz$ simulates equal to the cyclic $F$ on all 8 rows.",
      "Now, place the complemented literals. The first product needs $x'$ and $y'$, the second needs $z'$, while $x$, $y$ and $z$ also arrive uncomplemented in the other terms — each variable is used in both polarities. Every complemented literal becomes a bubble on its incoming wire: three input bubbles in all, one per prime in the expression.",
      "Check the census: 3 input bubbles + 3 two-input NANDs + 1 three-input NAND output stage, and nothing else — every gate on the board is a NAND. The engine's census of the sibling net, cover P of seat 3.1's witness G, reads 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND, because $z$ is never complemented in $xy' + x'z + yz$.",
      "Hence the cyclic flagship runs on one gate type: four NAND packages replace three ANDs and an OR, the input bubbles ride along unchanged, and the truth table does not move — both nets are engine-verified equal to $F$ on all 8 rows.",
    ],
    answer: 'F = x′y′ + yz′ + xz as 3 two-input NANDs + 1 three-input NAND, with input bubbles for x′, y′ and z′ — all-NAND, engine-verified on all 8 rows',
  },
  {
    kind: 'table',
    caption: "Two engine-pinned NAND-NAND conversions — the input-bubble column simply counts the expression's prime literals",
    head: ['Pinned net', 'Expression', 'Input bubbles', 'First level', 'Output stage', 'Engine verdict'],
    rows: [
      ['cyclic cover A (seat 3.1 flagship F)', 'x′y′ + yz′ + xz', '3 — for x′, y′, z′', '3 two-input NAND', '1 three-input NAND', 'equal to F on all 8 rows'],
      ['cover P (seat 3.1 witness G)', 'xy′ + x′z + yz', '2 — for x′, y′', '3 two-input NAND', '1 three-input NAND', 'equal to G on all 8 rows'],
    ],
  },
  {
    kind: 'para',
    text: "The census table quietly contains a discipline worth making explicit, because examinations test it: the input-bubble column is not a designer's whim, it is a *count of the primes* in the expression being wired. Cover A carries three complemented literals, so its net carries three input bubbles; cover P carries two, so its net carries two — the engine's census line, 2 NOT plus 3 two-input NAND plus 1 three-input NAND, is literally the prime count of $xy' + x'z + yz$ read off as hardware. Notice also that both witnesses use every variable in both polarities somewhere — $x$ and $x'$ both appear in cover P — which means each input pin drives two wires, one plain and one bubbled. When you audit a NAND-NAND drawing, count primes, count bubbles, and the two numbers must agree.",
  },
  {
    kind: 'para',
    text: "Now price the conversion the way a production engineer would. The AND-OR realization of the flagship needs three AND packages and one OR package — two gate *types* — plus inverters or bubbles for the three complemented literals. The NAND-NAND twin needs NAND packages and nothing else: one gate type, one line on the purchase order, one test fixture. Input width does complicate the census a little — a three-input output stage is a different package from the two-input kind, and the 74-series families sold each width as its own part number — but every width is still the same *logic behaviour*: a stockroom that carries NAND packages of width two and width three has standardized on a single gate. The saving is not in the gate count, which is identical; it is in the type count, which drops to one.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "GATE's favourite wiring question",
    text: "'Realize the following function using only NAND gates' is a standard item in the Digital Logic section of the GATE paper and in every university syllabus our banked references cover. The expected chain is exactly this seat's ladder: minimize first (seat 3.1 or 3.2), then convert with the two-level law, then draw with bubbles paired. The marks disappear in the details — a forgotten input bubble on a complemented literal, an output stage left without its bubble, or a NOR drawn where the algebra demands a NAND. Practise the census check: primes in, bubbles on the diagram, one number.",
  },
  {
    kind: 'para',
    text: "A fine print before the section closes, because it is the doorway to everything in the last third of this lesson: the law as proved is strictly **two-level**. It converts a level of ANDs feeding one OR, and nothing else — the moment a first-level output feeds anything other than the second level, or a third level appears, the straight replacement breaks and the truth table moves. Real circuits are routinely multilevel: seat 3.2's five-variable witness needed a layered reading, and the arithmetic blocks of chapter 4 will be deeply multilevel. Converting those to one gate type takes a more general craft — pushing inversion bubbles through the diagram gate by gate — and this seat builds that craft after the dual law and the package forms are in place. First, though, the drawing discipline that makes all-NAND schematics readable at all: the alternate graphic symbol.",
  },
]
