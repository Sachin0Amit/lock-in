
// ==================== seat 3.3 — part-dld33-a.ts ====================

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
  p.push(t(36, 64, 'NAND', '#2563eb', 12.5, 700, 'start'))
  p.push(dld33Wire([[80, 84], [96, 84]]))
  p.push(dld33Wire([[80, 104], [96, 104]]))
  p.push(dld33Wire([[173, 94], [188, 94]]))
  p.push(dld33And(96, 68, 68, 52))
  p.push(dld33Bubble(168.5, 94))
  p.push(t(74, 88, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(74, 108, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(196, 98, '(a·b)′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(250, 99, '≡', '#1e293b', 16, 700))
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
  p.push(t(36, 186, 'NOR', '#7c3aed', 12.5, 700, 'start'))
  p.push(dld33Wire([[80, 206], [96, 206]]))
  p.push(dld33Wire([[80, 228], [96, 228]]))
  p.push(dld33Wire([[173, 216], [188, 216]]))
  p.push(dld33Or(96, 190, 68, 52))
  p.push(dld33Bubble(168.5, 216))
  p.push(t(74, 210, 'a', '#64748b', 11, 400, 'end'))
  p.push(t(74, 232, 'b', '#64748b', 11, 400, 'end'))
  p.push(t(196, 220, '(a + b)′', '#1e293b', 12.5, 700, 'start'))
  p.push(t(253, 221, '≡', '#1e293b', 13, 700))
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
  p.push(t(280, 292, 'The pairing rule — an output bubble feeds an input bubble', '#1e293b', 12.5, 600))
  p.push(dld33Wire([[110, 330], [450, 330]], 1.6))
  p.push(dld33Bubble(170, 330))
  p.push(dld33Bubble(262, 330))
  p.push(`<rect x="156" y="312" width="120" height="36" rx="10" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/>`)
  p.push(t(216, 308, 'two bubbles on one wire cancel', '#d97706', 11, 600))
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
  p.push(t(48, 64, '1 · the original mixed circuit — 6 gates, 3 types (NOT, AND, OR)', '#2563eb', 12, 600, 'start'))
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
  p.push(t(280, 192, 'two NOTs, two ANDs, two ORs — three gate types on one bill of materials', '#64748b', 11))
  // ---- panel 2: the rewrite ----
  p.push(t(48, 210, '2 · the rewrite — y′z = (y + z′)′: complement the second product', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[50, 235], [170, 235]]))
  p.push(dld33Wire([[50, 274], [156, 274], [156, 253], [160.5, 253]]))
  p.push(dld33Bubble(165, 253))
  p.push(dld33Wire([[232, 244], [310, 244], [310, 253], [330, 253]]))
  p.push(dld33Dot(270, 244))
  p.push(dld33Wire([[270, 244], [270, 284], [420.5, 284]]))
  p.push(dld33Bubble(425, 284))
  p.push(dld33Wire([[50, 219], [310, 219], [310, 235], [330, 235]]))
  p.push(dld33Wire([[390, 244], [410, 244], [410, 264], [430, 264]]))
  p.push(dld33Wire([[492, 274], [512, 274]]))
  p.push(dld33Or(170, 222, 62, 44))
  p.push(dld33And(330, 222, 60, 44))
  p.push(dld33Or(430, 250, 62, 48))
  p.push(t(44, 239, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 222, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 278, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(240, 238, 's = y + z′', '#64748b', 10, 400, 'start'))
  p.push(t(398, 238, 'x·s', '#64748b', 10, 400, 'start'))
  p.push(t(352, 278, 's′ = y′z', '#64748b', 10, 400, 'start'))
  p.push(t(518, 278, 'F', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 306, 'the two NOTs and the second AND of panel 1 collapse — one identity does their work', '#64748b', 11))
  p.push(t(280, 320, 'both product terms now hang from the single sum s = y + z′', '#64748b', 11))
  // ---- panel 3: the all-NAND net ----
  p.push(t(48, 340, '3 · the all-NAND net — 4 NANDs, zero other gate types', '#059669', 12, 600, 'start'))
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
    text: "Seat 2.4 ended its gate census with a promise. NAND and NOR are universal. That big word means: each one, all by itself, can build every Boolean function there is. A **NAND** is an AND gate that says no at the end. A **NOR** is an OR gate that says no at the end. Seats 3.1 and 3.2 delivered the other half of the bargain. They gave you the **map method** — a picture game that squeezes a truth table down to its minimal sum-of-products or product-of-sums form. This seat is where the two halves shake hands. Look at a small formula like $x'y' + yz' + xz$. On paper it is minimal *algebra*. But nobody etches algebra. What gets manufactured is gates, wires and pins. So this lesson answers a strictly practical question: you hold the minimal form — how do you wire it from the gates that are actually cheapest to buy?",
  },
  {
    kind: 'para',
    text: "The economics behind that question is real. Picture a parts room, like a toy shop with shelves. It stocks gate *types*, and every distinct type on a circuit's bill of materials is a separate line. One more package to purchase. One more test procedure to qualify. One more page of documentation. And — in the era when this discipline was forged — one more mask set on the production line. Now picture a circuit built from one gate type only. Every package on the board carries the same part number. That board is cheaper to stock. It is faster to test. It is simpler to lay out. And it is easier to debug, because a single spare of one kind repairs anything. The two conversion laws at the heart of this seat exist precisely to cash in that economics. They are the bridge from the mathematician's minimal expression to the production engineer's one-part-number board.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 7400: the gate that filled the parts rooms',
    text: "In the mid-1960s, Texas Instruments pushed the 54/74 transistor–transistor-logic families into the market. The simplest member of the series was one package holding four independent two-input NAND gates. It became the workhorse of an entire generation of digital design. By most industry accounts, it is the best-selling logic integrated circuit ever made. Count its pins: eight input pins, four output pins, power and ground — fourteen pins of pure NAND. Boards were laid out so that a single spare 7400 could repair nearly any fault. 'Standardise on NAND' became honest inventory policy in laboratories on every continent. The economics this seat explains is not a textbook abstraction. It is the reason that chip existed.",
  },
  {
    kind: 'para',
    text: "One caution before the machinery starts, because it saves an hour of confused debugging later. Converting to NAND-NAND does not change the function. It does not change the minimal form either. It changes the *drawing*. The expression $x'y' + yz' + xz$ stays exactly what it is. What changes is which physical gates realize it. Every conversion in this seat is an identity, engine-verified as equality on every row of the truth table. It is never a simplification. When we say the AND-OR circuit and the NAND-NAND circuit are the same circuit, we mean it literally: same truth table, same minterms, same everything. The map gave you the smallest expression. This seat gives you the cheapest wiring of that expression.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'De Morgan is a wiring diagram',
    text: "Read $(ab)' = a' + b'$ backwards, and it stops being an algebra exercise. It becomes a drawing instruction. A NAND — an AND shape whose output is inverted — is equally an OR shape whose inputs are inverted. A NOR — an OR shape with an inverted output — is equally an AND shape with inverted inputs. Every conversion law in this lesson is De Morgan's pair of theorems from seat 2.2, applied to a schematic instead of to a formula. Master the two identities, and this seat has no new mathematics in it at all. Only craft.",
  },
  {
    kind: 'heading',
    text: 'The two-level law: AND-OR is NAND-NAND',
  },
  {
    kind: 'para',
    text: "Start with the shape every minimal SOP expression wears. Here is a kitchen picture first. Each little bowl of ingredients gets chopped on its own board. Then every bowl pours into one big mixing bowl. That is the whole circuit. A sum of products — $AB + CD$ in the abstract, or our flagship $x'y' + yz' + xz$ in the concrete — is realized by a **two-level implementation**. The name means: every input signal passes through at most two gates before reaching the output. A first level of AND gates, one per product term, all feeding a single second-level OR gate that sums them. Textbooks call this the **AND-OR structure**. Seats 3.1 and 3.2 spent their entire length manufacturing expressions that fit it, because a minimal SOP is the natural output of grouping 1s on a map. The two-level law says this structure has a twin made of one gate type. Replace every AND with a NAND and the OR with a NAND. Provided the details are handled honestly, the output does not move.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Two-level structures: AND-OR and OR-AND',
    text: "A **two-level implementation** is a circuit in which every input signal passes through at most two gates before reaching the output. The **AND-OR structure** (a level of ANDs into an OR) realizes a sum of products; the **OR-AND structure** (a level of ORs into an AND) realizes a product of sums. Input bubbles — small inversion circles on incoming wires — may supply complemented literals without counting as a level. Two-level circuits are the fastest shape a Boolean function can wear, which is why the silicon industry built whole product families around them. In five-year-old words: a signal may hop one gate, then a second gate, and then it is at the door — never a third hop. The AND gates do the chopping, and one gate stirs everything together at the end. The little circles on the wires flip a yes into a no, and they ride free — they do not count as a hop.",
  },
  {
    kind: 'derivation',
    title: 'The two-level NAND law',
    statement: "Show that the AND-OR realization of $F = AB + CD$ has a twin built entirely from NAND gates, with the same truth table.",
    steps: [
      {
        label: 'Insert a double complement',
        formula: "F = AB + CD = \\big((AB + CD)'\\big)'",
        explanation: "double negation is the identity — seat 2.2's involution law. We add two inversions on purpose. One of them is about to travel.",
      },
      {
        label: 'Push inward with De Morgan',
        formula: "(AB + CD)' = (AB)' \\cdot (CD)'",
        explanation: "the complement of a sum is the product of the complements — the second De Morgan law from seat 2.2.",
      },
      {
        label: 'Recognize the NAND shape',
        formula: "F = \\big((AB)' \\cdot (CD)'\\big)'",
        explanation: "a gate that complements the product of its inputs is a NAND. Here its inputs are the two complemented products.",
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
      'The two-level law drawn twice. Above: the AND-OR reading of F = AB + CD — two AND gates feeding an OR. Below: the NAND-NAND twin — the same inputs feeding two NANDs (AND shapes with output bubbles), whose outputs enter a NAND drawn in its alternate portrait (an OR shape with input bubbles). Each first-level output bubble meets an output-stage input bubble — the dashed arcs mark the pairs. Each pair cancels, so the eye reads AB + CD flowing in. Bottom: the two portraits of one NAND package, joined by (ab)′ = a′ + b′.',
    svg: dld33TwoLevelLawSvg(),
  },
  {
    kind: 'para',
    text: "Now read the lower panel of the figure slowly. The bubbles are doing all the work, and every later section reuses this reading. The two first-level gates are drawn as AND shapes, each carrying one small output bubble. That is the **primary portrait** of a NAND. So they deliver $(AB)'$ and $(CD)'$ to the middle of the diagram. The output stage is deliberately drawn in its **alternate portrait** — an OR shape with a bubble on each input. Arriving signals pass those bubbles and are re-inverted. So the gate computes $AB + CD$, exactly the function we wanted. And each input bubble sits face to face with a first-level output bubble. The inversions pair up and annihilate visually: bubble meets bubble, two complements cancel. The circuit *reads* like the plain AND-OR it replaces.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Convert the cyclic flagship to NAND-NAND',
    steps: [
      "Take the cyclic flagship from seat 3.1 — cover A, $F = x'y' + yz' + xz$, engine-verified as $\\Sigma(0, 1, 2, 5, 6, 7)$ on all 8 rows. Its AND-OR realization is easy to picture. Three two-input AND gates chop, one per product term, and they feed one three-input OR.",
      "So, convert each AND to a NAND — keep the AND shape, add the output bubble — and convert the OR to a three-input NAND. The engine re-tagged exactly this net for us: a NAND-NAND wired over the three products $x'y'$, $yz'$ and $xz$ simulates equal to the cyclic $F$ on all 8 rows.",
      "Now, place the complemented literals. The first product needs $x'$ and $y'$. The second needs $z'$. Yet $x$, $y$ and $z$ also arrive uncomplemented in the other terms — each variable is used in both polarities. Every complemented literal becomes a bubble on its incoming wire: three input bubbles in all, one per prime in the expression.",
      "Check the census: 3 input bubbles + 3 two-input NANDs + 1 three-input NAND output stage, and nothing else — every gate on the board is a NAND. The engine's census of the sibling net, cover P of seat 3.1's witness G, reads 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND. Why two bubbles and not three? Because $z$ is never complemented in $xy' + x'z + yz$.",
      "Hence the cyclic flagship runs on one gate type. Four NAND packages replace three ANDs and an OR. The input bubbles ride along unchanged, and the truth table does not move — both nets are engine-verified equal to $F$ on all 8 rows.",
    ],
    answer: 'F = x′y′ + yz′ + xz as 3 two-input NANDs + 1 three-input NAND, with input bubbles for x′, y′ and z′ — all-NAND, engine-verified on all 8 rows',
  },
  {
    kind: 'table',
    caption: "Two engine-pinned NAND-NAND conversions — the input-bubble column simply counts the prime literals in each expression",
    head: ['Pinned net', 'Expression', 'Input bubbles', 'First level', 'Output stage', 'Engine verdict'],
    rows: [
      ['cyclic cover A (seat 3.1 flagship F)', 'x′y′ + yz′ + xz', '3 — for x′, y′, z′', '3 two-input NAND', '1 three-input NAND', 'equal to F on all 8 rows'],
      ['cover P (seat 3.1 witness G)', 'xy′ + x′z + yz', '2 — for x′, y′', '3 two-input NAND', '1 three-input NAND', 'equal to G on all 8 rows'],
    ],
  },
  {
    kind: 'para',
    text: "The census table quietly contains a discipline worth making explicit, because examinations test it. The input-bubble column is not a designer's whim. It is a *count of the primes* in the expression being wired. Cover A carries three complemented literals, so its net carries three input bubbles. Cover P carries two, so its net carries two. The engine's census line — 2 NOT plus 3 two-input NAND plus 1 three-input NAND — is literally the prime count of $xy' + x'z + yz$ read off as hardware. Notice also that both witnesses use every variable in both polarities somewhere. In cover P, $x$ and $x'$ both appear. That means each input pin drives two wires, one plain and one bubbled. So when you audit a NAND-NAND drawing, count primes and count bubbles. The two numbers must agree.",
  },
  {
    kind: 'para',
    text: "Now price the conversion the way a production engineer would. The AND-OR realization of the flagship needs three AND packages and one OR package — two gate *types* — plus inverters or bubbles for the three complemented literals. The NAND-NAND twin needs NAND packages and nothing else. One gate type. One line on the purchase order. One test fixture. Input width does complicate the census a little. A three-input output stage is a different package from the two-input kind, and the 74-series families sold each width as its own part number. But every width is still the same *logic behaviour*: a stockroom that carries NAND packages of width two and width three has standardized on a single gate. So where is the saving? Not in the gate count, which is identical. It is in the type count, which drops to one.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "GATE's favourite wiring question",
    text: "'Realize the following function using only NAND gates' is a standard item in the Digital Logic section of the GATE paper and in every university syllabus our banked references cover. The expected chain is exactly this seat's ladder. Minimize first (seat 3.1 or 3.2). Then convert with the two-level law. Then draw with bubbles paired. The marks disappear in the details — a forgotten input bubble on a complemented literal, an output stage left without its bubble, or a NOR drawn where the algebra demands a NAND. So practise the census check: primes in, bubbles on the diagram, one number.",
  },
  {
    kind: 'para',
    text: "A fine print before the section closes, because it is the doorway to everything in the last third of this lesson. The law as proved is strictly **two-level**. It converts a level of ANDs feeding one OR, and nothing else. The moment a first-level output feeds anything other than the second level, or a third level appears, the straight replacement breaks and the truth table moves. Real circuits are routinely multilevel. Seat 3.2's five-variable witness needed a layered reading. The arithmetic blocks of chapter 4 will be deeply multilevel. Converting those to one gate type takes a more general craft — pushing inversion bubbles through the diagram gate by gate. This seat builds that craft after the dual law and the package forms are in place. First, though, comes the drawing discipline that makes all-NAND schematics readable at all: the alternate graphic symbol.",
  },
]

// ==================== seat 3.3 — part-dld33-b.ts ====================

/* =====================================================================
 * MIDDLE THIRD — the alternate graphic symbol; the dual NOR-NOR law;
 * AND-OR-INVERT and OR-AND-INVERT as package forms.
 * ===================================================================== */

export const blocks33b: Block[] = [
  {
    kind: 'heading',
    text: 'The alternate graphic symbol: one gate, two portraits',
  },
  {
    kind: 'para',
    text: "A logic gate is defined by what it *does*, not by how it is drawn. And De Morgan's laws guarantee that every inverting gate can be drawn two honest ways. The engine pins the anchor identity for us: $(ab)' = a' + b'$, verified equal on all 4 input rows. Read as hardware, the identity says something friendly. A gate that inverts the product of its inputs — a NAND — computes exactly what a gate that ORs the complements of its inputs computes. So the *same physical NAND package* may legitimately be sketched two ways: as an AND shape with a bubble on its output, or as an OR shape with a bubble on each input. The first is called the **primary portrait**. The second is the **alternate graphic symbol**. Neither is more true than the other: they are two drawings of one piece of silicon.",
  },
  {
    kind: 'table',
    caption: 'The engine-verified census behind the alternate symbol: (ab)′ and a′ + b′ agree on all 4 rows',
    head: ['a', 'b', '(ab)′', 'a′ + b′'],
    rows: [
      ['0', '0', '1', '1'],
      ['0', '1', '1', '1'],
      ['1', '0', '1', '1'],
      ['1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "The table is worth one slow pass, because it is the *entire* justification for everything drawn in this section. Look at the first three rows. At least one input is 0 there. So the product $ab$ is 0, and its complement is 1. And at least one complemented input is 1 to feed the OR. Both columns read 1. Now the last row: both inputs are 1. The product is 1, so its complement collapses to 0. Both complemented inputs are 0, and their OR is 0. Both columns read 0. Four rows, four agreements, one identity — and therefore one gate with two portraits. The dual identity $(a + b)' = a' \\cdot b'$, which the engine family verifies the same way, gives the NOR its own pair of portraits. It wears an OR shape with an output bubble, or an AND shape with a bubble on each input.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The alternate graphic symbol',
    text: "Every inverting gate has two standard drawings. The NAND is drawn either as an AND shape with an output bubble (computing $(ab)'$) or as an OR shape with input bubbles (computing $a' + b'$). The NOR is drawn either as an OR shape with an output bubble (computing $(a + b)'$) or as an AND shape with input bubbles (computing $a' \\cdot b'$). Both portraits of a gate describe the same package; choosing between them is a drawing decision, not a design decision. In five-year-old words: the same Lego brick can be photographed from two sides. Flip the inputs at the door, or flip the result at the exit — De Morgan says those are the very same flip, so both drawings are honest.",
  },
  {
    kind: 'figure',
    caption:
      'The alternate-symbol panel. Row 1: one NAND drawn both ways — an AND shape with an output bubble reading (a·b)′, and an OR shape with input bubbles reading a′ + b′; the identity between them is engine-verified on all 4 rows. Row 2: one NOR drawn both ways — an OR shape with an output bubble reading (a + b)′, and an AND shape with input bubbles reading a′·b′; the dual identity. Row 3: the pairing rule — an output bubble followed by an input bubble on the same wire cancel, passing the signal x through unchanged.',
    svg: dld33AlternateSymbolsSvg(),
  },
  {
    kind: 'para',
    text: "Read the panel's two rows with the census table beside you, and the equivalence stops being mysterious. In each row the left portrait carries its inversion at one place — the output. The right portrait spreads the same inversion across the inputs. De Morgan is literally the rule for moving an inversion from one side of a gate shape to the other. Now notice what does *not* change: the number of bubbles. A NAND wears exactly one bubble in either portrait. A NOR wears exactly one too. It is the bubble *count* that tells you a gate inverts — the shapes merely tell you where the inversion is drawn. That invariance is what makes the next idea legal.",
  },
  {
    kind: 'para',
    text: "The next idea is the drawing discipline that keeps all-NAND schematics readable. Engineers use it without thinking, and it has a name: **bubble-to-bubble** reading. The rule is that bubbles should pair. An output bubble on one gate feeds an input bubble on the next. The two inversions cancel, and the eye follows the *unbroken logical signal* underneath the physical complemented wires. A drawing with paired bubbles reads like the plain AND-OR (or OR-AND) circuit it replaced. That is the whole point: the hardware is all-NAND, the reading is algebra. A drawing with unpaired bubbles is not wrong — it computes something. But what it computes is silently different from what the un-bubbled diagram would suggest. That silent difference is where implementations go wrong.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The unpaired-bubble audit',
    text: "Before trusting any converted circuit, run two boundary checks. At the inputs: every complemented literal in the expression must appear as exactly one input bubble on its wire. The primes of $x'y' + yz' + xz$ demand three bubbles — no more, no less. At the output: the final gate's output bubble must either pair with nothing (the function itself is complemented) or be accounted for in the reading. An unpaired bubble at either boundary is not a style flaw. It is a different function wearing your circuit's clothes.",
  },
  {
    kind: 'para',
    text: "Now walk the flagship net again with these glasses on. It takes thirty seconds, and it cements the whole discipline. The NAND-NAND conversion of Illustration 1 has three first-level NANDs feeding a three-input NAND output stage. Redraw *only the output stage* in its alternate portrait: an OR shape with a bubble on each of its three inputs. Each of those input bubbles now sits face to face with a first-level output bubble. Three pairs form, and all three cancel. The diagram suddenly reads aloud: $x'y'$ flows in the first wire, $yz'$ in the second, $xz$ in the third. An OR shape sums them, and the output is $F$. The hardware never changed. The drawing now tells the truth about the *logic*, while the parts list tells the truth about the *silicon*. That double honesty — logic readable, silicon uniform — is the entire culture of this seat.",
  },
  {
    kind: 'heading',
    text: 'The dual law: OR-AND is NOR-NOR',
  },
  {
    kind: 'para',
    text: "Everything just built for sums of products has a mirror image for products of sums. Seat 3.2 manufactured plenty of those. When a map's 0s group more tightly than its 1s, the winner is a POS expression like $H = (x + y)(z + w')$. The natural circuit shape is a level of OR gates feeding one AND — the **OR-AND structure**. The **two-level NOR law** converts it to a single gate type. The proof is the dual of the NAND proof, run with the other De Morgan law. No new idea is involved — that is what duality means. But the law deserves its own derivation, because the exam desk and the lab bench both punish people who apply the NAND law to a POS expression by reflex.",
  },
  {
    kind: 'derivation',
    title: 'The two-level NOR law',
    statement: "Show that the OR-AND realization of $F = (A + B)(C + D)$ has a twin built entirely from NOR gates, with the same truth table.",
    steps: [
      {
        label: 'Insert a double complement',
        formula: "F = (A + B)(C + D) = \\big(\\big((A + B)(C + D)\\big)'\\big)'",
        explanation: "involution again: two added inversions, one of which is about to travel.",
      },
      {
        label: 'Push inward with De Morgan',
        formula: "\\big((A + B)(C + D)\\big)' = (A + B)' + (C + D)'",
        explanation: "the complement of a product is the sum of the complements — the first De Morgan law.",
      },
      {
        label: 'Recognize the NOR shape',
        formula: "F = \\big((A + B)' + (C + D)'\\big)'",
        explanation: "a gate that complements the sum of its inputs is a NOR. Here its inputs are the two complemented sums.",
      },
    ],
    result: "F = (A + B)(C + D) = NOR(NOR(A, B), NOR(C, D)) — the product of sums is a NOR of NORs: one gate type, two levels, same truth table.",
  },
  {
    kind: 'formula',
    name: 'The two-level NOR law',
    latex: "F = (A + B)(C + D) = \\big((A + B)' + (C + D)'\\big)'",
    note: "The dual of the NAND law. The engine pins it on the witness $G = (x + y')(x' + z)$: the NOR-NOR wiring simulates equal to G on all 8 rows.",
  },
  {
    kind: 'para',
    text: "Walk the engine's own witness once, gate by gate. Take $G = (x + y')(x' + z)$ and its OR-AND circuit. One OR gate sums $x$ with $y'$. A second sums $x'$ with $z$. And an AND gate multiplies the two sums — with input bubbles on the $y$ and $x$ wires to supply the complemented literals. The NOR-NOR conversion replaces each OR with a NOR and the AND with a NOR. The first-level gates now deliver $(x + y')'$ and $(x' + z)'$. And the output stage computes $\\big((x + y')' + (x' + z)'\\big)' = (x + y')(x' + z)$ — the original function, reassembled from complements. The census mirrors Illustration 1 exactly: 2 input bubbles (for $x'$ and $y'$, the expression's primes) + 2 two-input NORs + 1 output NOR. One gate type. And the engine has simulated this very net equal to $G$ on all 8 rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price a POS winner, then re-wire it as NOR-NOR',
    steps: [
      "Take H from seat 3.2 — the POS winner, $H = (x + y)(z + w')$, engine-verified on all 16 rows with 1s at $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$. The engine priced it: 4 literals as a product of sums against 8 literals for the best sum-of-products of the 1s. The POS wins four literals to eight — that is why H is the natural NOR-NOR customer.",
      "So, draw the OR-AND circuit first: one OR gate sums $x$ and $y$; a second sums $z$ and $w'$, with $w$ arriving through an input bubble; one AND gate multiplies the sums. Census: 2 two-input OR + 1 two-input AND + 1 input bubble — two gate types plus a bubble.",
      "Now, re-wire with the dual law: each sum's complement is a NOR. The first NOR takes $x$ and $y$. The second takes $z$ and $w'$, with the $w$ bubble kept where it is. And the output stage NORs the two complements: $\\big((x + y)' + (z + w')'\\big)' = (x + y)(z + w')$.",
      "Check the census: 1 input bubble + 3 two-input NORs — one gate type, one part number. Draw the output NOR in its alternate portrait (an AND shape with input bubbles). Its bubbles pair with the first-level output bubbles, and the diagram reads like the OR-AND original.",
      "Hence the mirror image of Illustration 1: 0-dominated maps and POS winners go NOR-NOR, exactly as 1-dominated maps and SOP winners go NAND-NAND. The conversion law itself is engine-pinned on the sibling witness $G$ on all 8 rows. H's own truth table is pinned on all 16 rows from seat 3.2.",
    ],
    answer: "H = (x + y)(z + w′) as 3 two-input NORs + 1 input bubble (w′) — all-NOR, one gate type, 4 literals against the SOP's 8",
  },
  {
    kind: 'para',
    text: "When should you reach for NOR-NOR rather than NAND-NAND? The honest answer is: read the map first, and the map has already voted. If the 1s grouped tightly, seat 3.1 handed you a minimal SOP, and the NAND law applies. If the 0s grouped tightly, seat 3.2 handed you a minimal POS, and the NOR law applies. That is what happened for H: its seven 0s formed two clean quads while its nine 1s sprawled. Forcing an SOP out of a 0-dominated map and then converting to NAND pays twice. Once in extra literals (H costs 8 as an SOP against 4 as a POS). Once in extra gates. The professional sequence is always: minimize *in the polarity the map prefers*, then convert in the matching family.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Duality is doing the work',
    text: "Seat 2.2 stated the principle of duality: swap AND with OR and 0 with 1, and every theorem of Boolean algebra remains a theorem. This seat is watching that principle cash out in hardware. The NAND law and the NOR law are dual statements. The NAND's two portraits are dual to the NOR's two portraits. An SOP-friendly map is the dual of a POS-friendly one. So when you cannot remember a conversion rule, derive its dual — you already know the rule in the other polarity.",
  },
  {
    kind: 'heading',
    text: 'AND-OR-INVERT: the factorization in a package',
  },
  {
    kind: 'para',
    text: "The two-level laws convert circuits you have already drawn. The semiconductor industry went one step further and *packaged* the conversion. An **AND-OR-INVERT** gate — AOI for short — is a single package whose internal wiring is exactly what its name says: a level of AND gates feeding an OR gate whose output is inverted. The canonical two-wide member computes $F = (xy + zw)'$. The engine has census-ed this function exhaustively: it is 1 at $\\Sigma(0, 1, 2, 4, 5, 6, 8, 9, 10)$ and 0 at $\\{3, 7, 11, 12, 13, 14, 15\\}$ — nine 1s and seven 0s on the four-variable map. Why package such a thing? Because the complement of a sum of products is everywhere in practice. Enable lines that are active-low want it. Alarm signals that fire on failure want it. The *zero-detect* logic inside comparators wants $(\\text{something})'$. And building it as AND-OR plus a separate inverter wastes a package every time.",
  },
  {
    kind: 'para',
    text: "Now the census, which hides a genuinely beautiful piece of map theory. Minimize the 1s of $(xy + zw)'$ and the engine's answer is the four-quad cover $x'z' + x'w' + y'z' + y'w'$ — eight literals. And not one quad is removable. $m5$ is covered *only* by the quad $x'z' = \\Sigma(0, 1, 4, 5)$. $m6$ only by $x'w' = \\Sigma(0, 2, 4, 6)$. $m9$ only by $y'z' = \\Sigma(0, 1, 8, 9)$. And $m10$ only by $y'w' = \\Sigma(0, 2, 8, 10)$. All four quads are essential — seat 3.1's forced-term census in its purest form. The corner cell $m0$ is legally covered by all four of them at once, the widest overlap in this chapter. So a minimal SOP of this function is *expensive by mathematical necessity*: eight literals, four AND gates, one wide OR, and eight input bubbles for the complemented literals.",
  },
  {
    kind: 'table',
    caption: 'The AOI census — four essential quads, eight literals (every row engine-pinned; m0 is covered by all four quads at once)',
    head: ['Essential quad', 'Covers', 'Forced by'],
    rows: [
      ['x′z′', 'Σ(0, 1, 4, 5)', 'm5 — no other quad reaches it'],
      ['x′w′', 'Σ(0, 2, 4, 6)', 'm6 — no other quad reaches it'],
      ['y′z′', 'Σ(0, 1, 8, 9)', 'm9 — no other quad reaches it'],
      ['y′w′', 'Σ(0, 2, 8, 10)', 'm10 — no other quad reaches it'],
    ],
  },
  {
    kind: 'para',
    text: "Set the two readings side by side, and the package earns its keep in one line of algebra. The SOP-of-1s reading costs eight literals. But apply De Morgan to the very same function, and it factors: $(xy + zw)' = (x' + y')(z' + w')$ — a product of two sums, **four literals**, engine-verified equal on all 16 rows. The AOI package wires exactly this factorization. Internally, each first-level gate is the NOR of a set of complemented literals — $(x' + y')'$ is $xy$ with the input bubbles absorbed into the gate — and the output stage NORs the two results. So the package delivers $(xy + zw)'$ from four uncomplemented input pins. One 2-wide-2-input AOI package therefore replaces the four-AND wall, the wide OR, the final inverter, and all eight input bubbles of the honest SOP build. It does so not by cleverness but by shipping the De Morgan factorization as silicon.",
  },
  {
    kind: 'formula',
    name: 'The AOI factorization',
    latex: "(xy + zw)' = (x' + y')(z' + w')",
    note: "Eight literals as the engine's minimum SOP of the 1s; four literals as the De Morgan factored POS. The AOI package implements the factored form — two-level plus invert, one package.",
  },
  {
    kind: 'para',
    text: "Every statement about the AOI has a dual, and industry sells that too. The **OR-AND-INVERT** gate — OAI — computes $\\big((x + y)(z + w)\\big)'$: a level of ORs into an AND whose output is inverted. By the first De Morgan law, the OAI's own factorization is a sum of products, $x'y' + z'w'$. So the two package families are mirror images. AOI serves complements of SOPs and factors as a POS. OAI serves complements of POSs and factors as an SOP. Data sheets extend both families to wider inputs — three-wide, four-wide, mixed-width versions — and the reading never changes. Whatever the widths, the package is a two-level structure plus one output inversion, priced at the literal count of the *factored* form, never of the expanded one. When a question hands you a function and asks for the cheapest package realization, use the professional reflex. Complement it. Factor the complement. Then see whether an AOI or OAI portrait matches.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Package questions are census questions',
    text: "Examination papers in the GATE Digital Logic section love the AOI trap. They give you a function whose 1s minimize to an expensive-looking SOP, and they ask for the realization cost. The trap is to price the SOP. The engine's census of $(xy + zw)'$ is the model answer. The minimum SOP of the 1s genuinely costs 8 literals — four essential quads, and no cheaper cover exists. The De Morgan factorization costs 4. Both numbers are true simultaneously. The marks go to the student who knows *which* number the silicon pays.",
  },
  {
    kind: 'para',
    text: "The AOI also closes a loop worth noticing before this seat turns to its final craft. The two-level laws convert what you have *drawn*. The AOI and OAI are what the conversion looks like when a vendor draws it for you — frozen, tested, and sold by the million. But both the laws and the packages share one restriction, inherited from their proofs: they are two-level statements about two-level circuits. The next and last skill of this seat removes that restriction entirely. It is a procedure, not a formula. It converts *any* circuit — multilevel, mixed, arbitrarily tangled — to one gate type, by walking inversion bubbles through the diagram one gate at a time.",
  },
]

// ==================== seat 3.3 — part-dld33-c.ts ====================

/* =====================================================================
 * LAST THIRD — multilevel bubble pushing; the four-NAND XOR callback;
 * the implementation ladder; terms; quiz; exercises.
 * Solution-figure builders (self-contained, seat-33 palette).
 * ===================================================================== */

const DLD33C_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD33C_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

/** SOLUTION FIGURE — the NOR-NOR wiring of H = (x + y)(z + w′). */
export function dld33NorNorSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'H = (x + y)(z + w′) — the OR-AND circuit and its NOR-NOR twin', '#1e293b', 13, 700))
  // ---- panel A: OR-AND ----
  p.push(t(36, 48, 'OR-AND — 2 ORs + 1 AND, one input bubble (w′)', '#2563eb', 12, 600, 'start'))
  p.push(dld33Wire([[52, 70], [150, 70]]))
  p.push(dld33Wire([[52, 88], [150, 88]]))
  p.push(dld33Wire([[52, 126], [150, 126]]))
  p.push(dld33Wire([[52, 144], [140.5, 144]]))
  p.push(dld33Bubble(145, 144))
  p.push(dld33Wire([[214, 79], [250, 79], [250, 88], [290, 88]]))
  p.push(dld33Wire([[214, 135], [250, 135], [250, 108], [290, 108]]))
  p.push(dld33Wire([[354, 98], [400, 98]]))
  p.push(dld33Or(150, 56, 64, 46))
  p.push(dld33Or(150, 112, 64, 46))
  p.push(dld33And(290, 72, 64, 52))
  p.push(t(44, 74, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 92, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 130, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 148, 'w', '#1e293b', 12.5, 600, 'end'))
  p.push(t(408, 102, 'H', '#1e293b', 12.5, 700, 'start'))
  p.push(t(280, 172, 'two gate types plus a bubble — the POS shape straight off the seat 3.2 map', '#64748b', 11))
  // ---- panel B: NOR-NOR ----
  p.push(t(36, 196, 'NOR-NOR — 3 NORs, one gate type', '#7c3aed', 12, 600, 'start'))
  p.push(dld33Wire([[52, 222], [150, 222]]))
  p.push(dld33Wire([[52, 240], [150, 240]]))
  p.push(dld33Wire([[52, 278], [150, 278]]))
  p.push(dld33Wire([[52, 296], [140.5, 296]]))
  p.push(dld33Bubble(145, 296))
  p.push(dld33Wire([[223, 231], [256, 231], [256, 240], [280.5, 240]]))
  p.push(dld33Wire([[223, 287], [256, 287], [256, 260], [280.5, 260]]))
  p.push(dld33Wire([[354, 250], [400, 250]]))
  p.push(dld33Or(150, 208, 64, 46))
  p.push(dld33Bubble(218.5, 231))
  p.push(dld33Or(150, 264, 64, 46))
  p.push(dld33Bubble(218.5, 287))
  p.push(dld33And(290, 224, 64, 52))
  p.push(dld33Bubble(285, 240))
  p.push(dld33Bubble(285, 260))
  p.push(t(44, 226, 'x', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 244, 'y', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 282, 'z', '#1e293b', 12.5, 600, 'end'))
  p.push(t(44, 300, 'w', '#1e293b', 12.5, 600, 'end'))
  p.push(t(408, 254, 'H', '#1e293b', 12.5, 700, 'start'))
  p.push(t(408, 270, '(identical)', '#64748b', 10.5, 400, 'start'))
  p.push(`<path d="M 219 225 C 233 214, 262 226, 280 234" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(`<path d="M 219 293 C 233 304, 262 292, 280 266" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>`)
  p.push(t(280, 320, 'bubble meets bubble — each pair cancels', '#d97706', 11, 600))
  p.push(t(280, 334, 'the eye reads (x + y) and (z + w′) flowing into an AND', '#64748b', 11))
  p.push(t(280, 348, 'census: 1 input bubble (w′) + 3 two-input NORs — one part number', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" role="img" aria-label="The NOR-NOR wiring of H equals (x plus y)(z plus w prime): above, the OR-AND circuit with one OR gate summing x and y, a second OR gate summing z and w prime with w arriving through an input bubble, and an AND gate multiplying the sums; below, the NOR-NOR twin in which two NOR gates compute the complements of the two sums and feed an output NOR drawn in its alternate portrait, an AND shape with a bubble on each input, the bubble pairs cancelling so the circuit reads x plus y and z plus w prime flowing into an AND." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the AOI re-wire: the 8-literal SOP wall vs the package. */
export function dld33AoiRewireSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'F = (xy + zw)′ — the 8-literal SOP wall and the AOI package', '#1e293b', 13, 700))
  // ---- left: the SOP wall ----
  p.push(t(150, 54, 'the SOP of the 1s — 4 essential quads', '#dc2626', 12, 600))
  const andYs = [66, 110, 154, 198]
  const litSets = [['x′', 'z′'], ['x′', 'w′'], ['y′', 'z′'], ['y′', 'w′']]
  for (let g = 0; g < 4; g++) {
    const gy = andYs[g]
    const in1 = gy + 11, in2 = gy + 25
    p.push(dld33Wire([[94, in1], [100.5, in1]]))
    p.push(dld33Bubble(105, in1))
    p.push(dld33Wire([[94, in2], [100.5, in2]]))
    p.push(dld33Bubble(105, in2))
    p.push(t(88, in1 + 3, litSets[g][0], '#64748b', 10, 400, 'end'))
    p.push(t(88, in2 + 3, litSets[g][1], '#64748b', 10, 400, 'end'))
    p.push(dld33And(110, gy, 56, 36, '#dc2626'))
    const outY = gy + 18
    p.push(dld33Wire([[166, outY], [196, outY], [196, 76 + 30 + 29 * g], [220, 76 + 30 + 29 * g]]))
  }
  p.push(dld33Or(220, 76, 64, 148, '#dc2626'))
  p.push(dld33Wire([[284, 150], [300, 150]]))
  p.push(t(296, 142, 'F', '#1e293b', 11.5, 700))
  p.push(t(322, 155, '≡', '#1e293b', 16, 700))
  p.push(t(150, 240, '8 bubbled inputs · 4 two-input ANDs · 1 four-input OR', '#64748b', 10.5))
  p.push(t(150, 254, 'all four quads essential — m5, m6, m9, m10 force them', '#64748b', 10.5))
  p.push(t(150, 268, '1s Σ(0, 1, 2, 4, 5, 6, 8, 9, 10) — engine-pinned', '#64748b', 10.5))
  // ---- right: the AOI package ----
  p.push(t(448, 54, 'the AOI package — the De Morgan form', '#059669', 12, 600))
  p.push(dld33Wire([[372, 88], [380, 88]]))
  p.push(dld33Wire([[372, 104], [380, 104]]))
  p.push(dld33Wire([[372, 152], [380, 152]]))
  p.push(dld33Wire([[372, 168], [380, 168]]))
  p.push(dld33And(380, 76, 56, 40, '#059669'))
  p.push(dld33And(380, 140, 56, 40, '#059669'))
  p.push(dld33Wire([[436, 96], [452, 96], [452, 117], [470, 117]]))
  p.push(dld33Wire([[436, 160], [452, 160], [452, 139], [470, 139]]))
  p.push(dld33Or(470, 100, 60, 56, '#059669'))
  p.push(dld33Bubble(534.5, 128))
  p.push(dld33Wire([[539, 128], [548, 128]]))
  p.push(t(545, 118, 'F', '#1e293b', 11, 700))
  p.push(t(368, 92, 'x', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 108, 'y', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 156, 'z', '#64748b', 10.5, 400, 'end'))
  p.push(t(368, 172, 'w', '#64748b', 10.5, 400, 'end'))
  p.push(t(444, 90, 'xy', '#64748b', 10, 400, 'start'))
  p.push(t(444, 154, 'zw', '#64748b', 10, 400, 'start'))
  p.push(t(448, 196, '4 inputs · 2 ANDs · 1 OR · 1 output bubble', '#64748b', 10.5))
  p.push(t(448, 212, '(xy + zw)′ = (x′ + y′)(z′ + w′)', '#1e293b', 11.5, 600))
  p.push(t(448, 228, 'the package wires the 4-literal factored form', '#64748b', 10.5))
  p.push(t(280, 256, 'same truth table — the factorization saves four literals and eight input bubbles', '#059669', 11.5, 600))
  p.push(t(280, 274, 'the AOI is the NOR-NOR wiring of the factored form, with the input bubbles absorbed into the package', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 288" role="img" aria-label="The AOI re-wire: on the left, the honest sum-of-products build of the function with ones at minterms 0, 1, 2, 4, 5, 6, 8, 9 and 10 — four two-input AND gates, each input complemented through a bubble, eight bubbles in all, feeding a four-input OR gate; on the right, the AND-OR-INVERT package — two AND gates forming xy and zw, an OR gate, and one output bubble — taking four uncomplemented inputs; the identity (xy plus zw) prime equals (x prime plus y prime)(z prime plus w prime) shows both circuits realize the same function at four literals instead of eight." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the four-NAND XOR, seat 2.4's construction re-verified. */
export function dld33XorSvg(): string {
  const t = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD33C_HALO}>${s}</text>`
  const p: string[] = []
  p.push(t(280, 22, 'x ⊕ y from four NANDs — seat 2.4’s construction, re-verified', '#1e293b', 13, 700))
  p.push(dld33Wire([[60, 50], [310, 50], [310, 57], [330, 57]]))
  p.push(dld33Dot(180, 50))
  p.push(dld33Wire([[180, 50], [180, 73], [200, 73]]))
  p.push(dld33Wire([[60, 170], [310, 170], [310, 149], [330, 149]]))
  p.push(dld33Dot(180, 170))
  p.push(dld33Wire([[180, 170], [180, 89], [200, 89]]))
  p.push(dld33Wire([[267, 82], [300, 82]]))
  p.push(dld33Dot(300, 82))
  p.push(dld33Wire([[300, 82], [300, 73], [330, 73]]))
  p.push(dld33Wire([[300, 82], [312, 82], [312, 133], [330, 133]]))
  p.push(dld33Wire([[397, 66], [428, 66], [428, 102], [450, 102]]))
  p.push(dld33Wire([[397, 142], [428, 142], [428, 122], [450, 122]]))
  p.push(dld33Wire([[521, 112], [540, 112]]))
  p.push(dld33And(200, 60, 58, 44))
  p.push(dld33Bubble(262.5, 82))
  p.push(dld33And(330, 44, 58, 44))
  p.push(dld33Bubble(392.5, 66))
  p.push(dld33And(330, 120, 58, 44))
  p.push(dld33Bubble(392.5, 142))
  p.push(dld33And(450, 88, 62, 48))
  p.push(dld33Bubble(516.5, 112))
  p.push(t(54, 54, 'x', '#1e293b', 12, 600, 'end'))
  p.push(t(54, 174, 'y', '#1e293b', 12, 600, 'end'))
  p.push(t(534, 100, 'x ⊕ y', '#1e293b', 11.5, 700))
  p.push(t(229, 118, 'n1 = (x·y)′', '#64748b', 10.5))
  p.push(t(359, 36, 'n2 = x′ + y', '#64748b', 10.5))
  p.push(t(359, 182, 'n3 = x + y′', '#64748b', 10.5))
  p.push(t(481, 152, 'n4 = (n2·n3)′', '#64748b', 10.5))
  p.push(t(280, 216, 'n4 = ((x′ + y)(x + y′))′ = (x′y′ + xy)′ = x ⊕ y', '#64748b', 11))
  p.push(t(280, 234, '4 NANDs, one gate type — engine-verified on all 4 rows (seat 2.4 census, re-run for this chapter)', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 248" role="img" aria-label="The four-NAND exclusive-OR: n1 is NAND of x and y and branches to both n2, which is NAND of x and n1 reading x prime plus y, and n3, which is NAND of y and n1 reading x plus y prime; the output n4 is NAND of n2 and n3, equal to the complement of x prime y prime plus x y, which is x exclusive-or y; four NAND gates, one gate type, engine-verified on all four rows." font-family="${DLD33C_FONT}">${p.join('')}</svg>`
}

export const blocks33c: Block[] = [
  {
    kind: 'heading',
    text: 'Multilevel circuits: pushing bubbles',
  },
  {
    kind: 'para',
    text: "The two-level laws have one structural precondition, inherited straight from their proofs. The circuit must actually have two levels — a plain row of first-level gates feeding one output gate. Real designs keep violating that precondition. Seat 3.2's five-variable witness was read in layers. The arithmetic blocks of chapter 4 will nest sum and carry logic three and four gates deep. And any expression that mixes a product of a sum with a bare product — like the one this section converts — is multilevel by birth. For these circuits there is no plug-in formula. There is a *craft*, and its name is **bubble pushing**: walking inversions through the diagram gate by gate until every gate wears the same shape. The function never changes during the walk — only the drawing does. And the engine verifies that promise on our pinned witness below, row by row.",
  },
  {
    kind: 'para',
    text: "Here is the witness, chosen by the engine for this seat: $F = x(y + z') + y'z$. Drawn as it arrives, the circuit is a genuinely mixed bag. Two NOT gates manufacture $y'$ and $z'$. An OR gate forms $y + z'$. One AND multiplies that sum by $x$. A second AND forms the product $y'z$. And a final OR sums the two products. Count them: six gates, three gate types — NOT, AND and OR — and a bill of materials to match. A straight two-level conversion is impossible here. Why? Because the first AND's input is a *gate output*, not a literal. The levels are three deep, not two.",
  },
  {
    kind: 'para',
    text: "The conversion begins with an observation of algebra, not of drawing. It is the kind of look-twice move that separates engineers from button-pressers. The second product, $y'z$, is by De Morgan the complement of the sum already sitting on the board: $y'z = (y + z')'$. So both product terms hang from the *same* sum — call it $s = y + z'$ — and the whole function collapses to $F = x \\cdot s + s'$. One NOT, one AND and one OR of the original six gates have just dissolved into an identity. What remains is a shape the NAND law already knows how to handle: a product, and the complement of a signal, both fated to meet inside NAND symbols.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. Bubble-push F = x(y + z′) + y′z to four NANDs',
    steps: [
      "Take the pinned function $F = x(y + z') + y'z$ and the rewrite from the panel above: $s = y + z'$, so $F = x \\cdot s + s'$ with $s' = y'z$.",
      "So, wire the sum first: $g_1 = \\text{NAND}(y, y) = y'$ — a NAND with its two inputs tied together is an inverter, the classic spare-gate trick — and $g_2 = \\text{NAND}(g_1, z) = (y'z)' = y + z' = s$.",
      "Now, form the product branch: $g_3 = \\text{NAND}(x, g_2) = (x \\cdot s)'$, the complemented first product.",
      "Check the output gate with De Morgan: $\\text{OUT} = \\text{NAND}(g_3, g_2) = (g_3 \\cdot g_2)' = g_3' + g_2' = x \\cdot g_2 + g_2'$. The first summand is the product $x(y + z')$. The second is $g_2' = y'z$, the second product delivered *free* as the complement of the sum gate. Every inversion in the net lives inside a NAND's own output bubble; no other bubble exists.",
      "Hence $F$ is realized by exactly 4 NANDs and zero other gate types — the engine simulated this net equal to $F$ on all 8 rows. And the original six-gate, three-type circuit has become a one-type circuit with two gates to spare.",
    ],
    answer: 'F = x(y + z′) + y′z as g1 = NAND(y, y), g2 = NAND(g1, z), g3 = NAND(x, g2), OUT = NAND(g3, g2) — 4 NANDs, zero other types, engine-verified on all 8 rows',
  },
  {
    kind: 'figure',
    caption:
      'The multilevel bubble-push walk in three panels. Panel 1: the original mixed circuit for F = x(y + z′) + y′z — two NOTs, an OR for y + z′, two ANDs, and an output OR: six gates, three types. Panel 2: the rewrite — since y′z = (y + z′)′, both products hang from the single sum s = y + z′, and the circuit shrinks to one OR, one AND and two bubbles. Panel 3: the all-NAND net — g1 = NAND(y, y) = y′, g2 = NAND(g1, z) = y + z′, g3 = NAND(x, g2), OUT = NAND(g3, g2) = x·g2 + g2′ = F: four identical gates, every inversion inside a NAND symbol.',
    svg: dld33BubblePushSvg(),
  },
  {
    kind: 'algorithm',
    title: 'Bubble pushing — converting any circuit to one gate type',
    lines: [
      { code: 'draw: render the circuit from its minimal expression — NOTs, ANDs, ORs and all', note: 'seats 3.1/3.2 already minimized the expression' },
      { code: 'choose: NAND for SOP-shaped circuits, NOR for POS-shaped circuits', note: 'read the polarity the map preferred' },
      { code: 'rewrite: hunt for identities first — a product that is the complement of a sum collapses a whole branch', note: 'the y′z = (y + z′)′ move of Illustration 3' },
      { code: 'push: complement a gate output while moving the inversion inward', note: "(ab)' = a' + b' flips an AND shape to an OR shape as it travels" },
      { code: 'pair: every bubble you create must meet another bubble', note: 'an output bubble feeds the next gate’s input bubble' },
      { code: 'cancel: two bubbles on one wire annihilate — insert pairs freely', note: 'double inversion is the identity' },
      { code: 'finish: no unpaired bubble may face the outside world', note: 'input-side bubbles are complemented literals; an output-side bubble complements the function' },
    ],
    note: 'One gate type survives: NAND for sum-of-products shapes, NOR for product-of-sums shapes. The function never changes — only the drawing does.',
  },
  {
    kind: 'para',
    text: "Two honest remarks keep this craft in proportion. First, bubble pushing is not always a *shrink*. On some circuits the all-NAND form needs a gate or two more than the mixed original. Why? Inversions that arrived free (as wire bubbles) sometimes must be materialized as tied-input NANDs, exactly as $g_1$ materialized $y'$. The economics that justifies the walk is the *type* count — one part number — not the gate count. In the flagship witness we were lucky enough to win on both: 4 NANDs against 6 gates of 3 types. Second, the discipline of the algorithm's last line is where every mark is lost and every board is misbuilt. An unpaired bubble at an input quietly complements a literal. An unpaired bubble at the output quietly complements the function. Neither error shows up until the truth table is checked. The engine checked ours — all 8 rows. That is the standard your own work should meet.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Moving a bubble changes the gate it sits on',
    text: "A bubble is not luggage you can slide along a wire for free. Pushing an inversion *through* a gate flips the gate's shape. Through an AND it emerges from an OR (De Morgan). Through an OR it emerges from an AND. Through a NOT it vanishes entirely. Students who move bubbles while keeping shapes unchanged are silently redesigning the circuit at every step. So move a bubble, flip the shape — the two moves are one move.",
  },
  {
    kind: 'heading',
    text: 'The four-NAND XOR, revisited',
  },
  {
    kind: 'para',
    text: "Seat 2.4's universality census made a specific promise on its way to proving NAND universal. The exclusive-OR — the least NAND-like function imaginable, the one that outputs 1 exactly when its inputs *disagree* — is reachable with just four NAND gates. This chapter's engine re-verified that promise on all 4 rows. And now that you can read the language natively, the construction deserves a second look. The net: $n_1 = \\text{NAND}(x, y) = (xy)'$; then $n_2 = \\text{NAND}(x, n_1) = (x \\cdot (xy)')' = (xy')' = x' + y$, and dually $n_3 = \\text{NAND}(y, n_1) = x + y'$; finally $n_4 = \\text{NAND}(n_2, n_3) = \\big((x' + y)(x + y')\\big)' = (x'y' + xy)' = x \\oplus y$. Every intermediate signal is a complemented product or a sum of complements. The net is De Morgan all the way down — which is precisely why NANDs suffice.",
  },
  {
    kind: 'para',
    text: "The callback matters for more than sentiment. Exclusive-OR is the load-bearing gate of digital arithmetic. The sum bit of a half adder is $x \\oplus y$. The parity generators of chapter 1's error-detection codes are trees of it. The comparators of chapter 4 are built from its complement. So a design shop that has standardized on NAND loses nothing. Four packages build the parity gate. The tied-input trick builds any inverter. And the two-level laws build every minimal SOP and POS the map method can produce. Universality, it turns out, is not a theoretical nicety. It is a purchasing policy.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One part number, whole subsystems',
    text: "Tally what this seat has made reachable from NAND packages alone: every two-level SOP (the NAND law), every inverter (tied inputs), the exclusive-OR (four gates), and — by the NOR dual, if your family is NOR-based — every two-level POS. Between them and the multilevel push, the only circuits left over are those whose *speed* demands native AND-OR silicon. That is a different constraint with a different price tag. Logical reachability was settled in seat 2.4. This seat settled the practical question of what it costs.",
  },
  {
    kind: 'heading',
    text: 'The implementation ladder',
  },
  {
    kind: 'para',
    text: "Stand back, and the chapter's structure becomes a ladder with rungs in a fixed order. Rung one: *minimize*. Seat 3.1 grouped the 1s of two- and three-variable maps. Seat 3.2 extended the craft to four and five variables, and to the zeros for products of sums. Rung two: *re-wire*. This seat converted the minimal forms to one gate type, priced the package families, and pushed bubbles through everything multilevel. The order is not negotiable, because each rung consumes the output of the one below. Converting an *unminimized* expression merely builds a larger all-NAND circuit. The history of the 7400 era is full of boards that paid for exactly that mistake. Minimize first, then re-wire — the algebra shrinks the problem before the silicon prices it.",
  },
  {
    kind: 'para',
    text: "The cost model that runs the whole ladder deserves one clean statement, because the GATE examination and the engineering desk share it. **Literals are input pins** — every literal in the expression is a wire that must arrive at a gate, complemented or plain. **Gates are packages** — every term is a gate, and every level is a row of them. **Types are part numbers** — every distinct gate behaviour on the board is a line on the purchase order and a slot in the test fixture. The map method minimizes the first two counts. This seat's conversions collapse the third to one. And the AOI and OAI packages show the industry pre-packaging the whole ladder's answer for its favourite functions. When an exam question asks 'the minimum number of NAND gates required to realize…', it is walking you up this ladder and charging you for the view from each rung.",
  },
  {
    kind: 'para',
    text: "One rung remains, and it is the next seat's. The map method — for all its power — is an eye method. It relies on a human seeing the biggest legal groups, and it scales badly past five variables. Seat 3.4 does two things about that. It introduces **don't-care conditions**: the input combinations that cannot occur (BCD and excess-3 codes from seat 1.6 are the canonical suppliers). Those rows may be spent as 1s or 0s, whichever shrinks the cover. The engine's own census shows a BCD detector dropping from 9 literals to 5 when its six never-occur rows are spent. And it builds the **tabulation method** of Quine and McCluskey, which rediscovers prime implicants and essential ones by systematic pairing instead of by sight — and therefore runs on a machine. The handshake between algebra and silicon that this seat completed becomes, in the next, a handshake between mathematics and automation.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The seat in one sentence',
    text: "Minimize in the polarity the map prefers, then convert: sums of products go NAND-NAND, products of sums go NOR-NOR, packaged complements go AOI or OAI, and everything multilevel goes by bubble pushing — one gate type on the board, the same truth table in the socket.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'two-level implementation', def: 'a circuit where every input signal passes through at most two gates before reaching the output — the fastest shape a Boolean function can wear.' },
      { term: 'AND-OR structure', def: 'a level of AND gates feeding one OR gate — the natural circuit for a sum of products, convertible wholesale to NAND-NAND.' },
      { term: 'OR-AND structure', def: 'a level of OR gates feeding one AND gate — the natural circuit for a product of sums, convertible wholesale to NOR-NOR.' },
      { term: 'two-level NAND law', def: 'the identity F = AB + CD = ((AB)′·(CD)′)′: an AND-OR circuit and its NAND-NAND twin compute one function.' },
      { term: 'two-level NOR law', def: 'the dual identity F = (A + B)(C + D) = ((A + B)′ + (C + D)′)′: an OR-AND circuit and its NOR-NOR twin compute one function.' },
      { term: 'alternate graphic symbol', def: 'the second standard portrait of an inverting gate: a NAND may be drawn as an OR shape with input bubbles, a NOR as an AND shape with input bubbles — De Morgan as a drawing rule.' },
      { term: 'bubble-to-bubble reading', def: 'the drawing discipline in which an output bubble feeds an input bubble, the pair cancels, and the eye follows the unbroken logical signal through all-inverting hardware.' },
      { term: 'AND-OR-INVERT (AOI)', def: 'a single package computing (xy + zw)′ — a level of ANDs, an OR, and an output inversion; the De Morgan factorization (x′ + y′)(z′ + w′) sold as silicon.' },
      { term: 'OR-AND-INVERT (OAI)', def: 'the dual package computing ((x + y)(z + w))′ — a level of ORs, an AND, and an output inversion.' },
      { term: 'bubble pushing', def: 'the gate-by-gate procedure for converting a multilevel circuit to one gate type: move inversions inward, flipping gate shapes as they pass, pairing and cancelling bubbles, leaving none unpaired at the boundary.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The two-level law converts the AND-OR circuit for F = AB + CD to NAND-NAND. What replaces the output OR gate?',
        options: [
          'A NOR gate — an OR shape with an output bubble, computing a complemented sum',
          'A NAND gate whose inputs are the outputs of the two first-level NANDs',
          'An AND gate followed by a separate NOT gate',
          'A NOR gate, because a sum of products is POS-shaped and the dual law applies',
          'Two NAND gates in series, cascaded after the first level',
        ],
        answer: 1,
        explain: "The law reads $F = AB + CD = \\big((AB)'(CD)'\\big)'$: the output stage is a single NAND over the two first-level NAND outputs — option 1. Option 0's NOR would compute $\\big((AB)' + (CD)'\\big)' = AB \\cdot CD$, a product rather than the wanted sum. Option 2 inserts a gate the law does not need — the inversion already lives inside the NAND's own output bubble. Option 3 invokes the dual law on an SOP-shaped function; the NOR law belongs to products of sums. Option 4's cascade strings gates where two levels suffice and never combines the two products at once.",
      },
      {
        q: 'A data sheet draws a gate as an OR shape with a bubble on each input and no bubble on the output. What single gate is it, and what does it compute?',
        options: [
          'A NOR — it computes (a + b)′',
          'An AND — it computes a·b',
          'An exclusive-OR — it computes a ⊕ b',
          'Two separate NOT gates, one per input wire',
          'A NAND — the OR shape with input bubbles is its alternate portrait, computing a′ + b′ = (ab)′',
        ],
        answer: 4,
        explain: "By De Morgan $(ab)' = a' + b'$: the bubbles complement the arriving inputs, the OR shape sums the complements, and the package computes the NAND function — option 4, the alternate graphic symbol. Option 0 misplaces the inversion: a NOR wears one bubble, on its output, never one on each input. Option 1 forgets that the bubbles invert before anything else — a plain AND wears no bubbles at all. Option 2 invents a parity function no single static shape draws this way. Option 3 splits the package in two: one OR-ed output wire leaves it, so the drawing is one gate, not a pair of inverters.",
      },
      {
        q: 'The AOI gate computes F = (xy + zw)′. The engine’s minimum SOP of its 1s costs 8 literals. Why does the package cost so much less than that reading suggests?',
        options: [
          'The census is wrong — a cheaper SOP of the 1s exists and the engine missed it',
          'The package exploits don’t-care conditions to skip four minterms',
          'The 1s and 0s were swapped before minimizing',
          'De Morgan factors the same function as (x′ + y′)(z′ + w′) — 4 literals — and the AOI wires exactly that factorization',
          'The package hides four internal NOT gates that the literal count excludes',
        ],
        answer: 3,
        explain: "Option 3 is the pinned fact: $(xy + zw)' = (x' + y')(z' + w')$ by De Morgan — four literals — and the package's internal AND-OR-plus-output-bubble is precisely that wiring. Option 0 fails because the engine census is exhaustive: all four quads are essential (m5, m6, m9 and m10 each force one), so no cheaper SOP of those 1s exists. Option 1 fails because all 16 minterms are specified — nine 1s, seven 0s, no don't-cares in sight; those arrive in seat 3.4. Option 2 would minimize the complement rather than the function. Option 4 fails because the package needs no hidden inverters: its inputs arrive uncomplemented, and the economy is algebraic factoring, not concealed hardware.",
      },
      {
        q: 'In the NAND-only realization of F = x(y + z′) + y′z, the first two gates are g1 = NAND(y, y) and g2 = NAND(g1, z). What does g2 output?',
        options: [
          '(y + z′)′',
          'y′·z',
          'y + z′',
          'y·z′',
          'x·(y + z′)',
        ],
        answer: 2,
        explain: "Gate g1 ties both inputs to y, so $g_1 = (y \\cdot y)' = y'$; then $g_2 = (y' \\cdot z)' = y + z'$ by De Morgan — option 2, the sum the whole net hangs from. Option 0 inverts that sum: it is $g_2'$, and it reappears later as the free second product $y'z$ at the output gate. Option 1 is the product inside g2 before its output inversion. Option 3 swaps which literal carries the prime — that would be a NAND of y with z′, a different gate feeding a different function. Option 4 names the product formed by the *next* gate, $g_3 = \\text{NAND}(x, g_2)$, not g2's own output.",
      },
      {
        q: 'A controller spec arrives as the product of sums G = (x + y′)(x′ + z). The cheapest one-gate-type wiring is —',
        options: [
          'Two 2-input NORs feeding one 2-input NOR — the NOR-NOR dual of the NAND law',
          'Two 2-input NANDs feeding one NAND — the same law applied unchanged',
          'An AND-OR circuit, because a product of sums is SOP-shaped',
          'A NOR followed by a NAND, mixing families for speed',
          'Impossible — a product of sums cannot be built from a single gate type',
        ],
        answer: 0,
        explain: "Option 0 is this lesson's engine-pinned witness: $(A + B)(C + D) = \\big((A + B)' + (C + D)'\\big)'$, so each sum becomes a NOR (input bubbles supply x′ and y′) and the output stage is a NOR — the net simulates equal to G on all 8 rows. Option 1 applies the SOP law to a POS function; NAND-NAND computes sums of products and would need a re-factorization first. Option 2 inverts the shape — a product of sums is OR-AND, exactly the structure the NOR law converts. Option 3 abandons the one-type economics for no gain; the two-level laws already reach the minimum gate count. Option 4 is false by seat 2.4's universality census — every function is one-gate-type reachable, POS functions via the dual law.",
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "Draw the NAND-NAND wiring for the cover P net $F = xy' + x'z + yz$ — seat 3.1's witness $G = \\Sigma(1, 3, 4, 5, 7)$ — and give its census.",
            solution: [
              "Take the expression: three 2-literal products, $xy'$, $x'z$ and $yz$ — so the first level is three two-input NAND gates, one per product, and the output stage is one three-input NAND.",
              "So, place the complemented literals: $x'$ feeds the second gate and $y'$ the first, each arriving as a bubble on its wire; $z$ appears only uncomplemented, so no bubble rides a $z$ wire.",
              "Check the census against the engine: 2 NOT (input bubbles) + 3 two-input NAND + 1 three-input NAND — exactly the engine's census line for this net.",
              "Hence the net simulates equal to $xy' + x'z + yz$, that is to $G = \\Sigma(1, 3, 4, 5, 7)$, on all 8 rows — one gate type, four packages.",
            ],
            answer: '2 input bubbles (x′, y′) + 3 two-input NANDs + 1 three-input NAND — equal to G on all 8 rows',
          },
          {
            q: 'A data sheet shows a gate drawn as an OR shape with a bubble on each input and no output bubble. Which single gate is this, what does it compute, and which identity licenses the drawing?',
            solution: [
              'Take the drawing: input wires a and b each pass through a bubble, becoming $a\u2032$ and $b\u2032$ inside, and an OR shape sums them — the gate computes $a\u2032 + b\u2032$.',
              'So, apply De Morgan: $a\u2032 + b\u2032 = (ab)\u2032$ — the complement of a product — which is the NAND function.',
              'Check against the pinned census: the engine verifies $(ab)\u2032 = a\u2032 + b\u2032$ on all 4 rows, so both portraits compute one truth table.',
              'Hence the package is a two-input NAND drawn in its alternate graphic symbol — the very portrait this lesson uses for output stages so that bubbles pair.',
            ],
            answer: 'a two-input NAND — it computes (ab)′ = a′ + b′, engine-verified on all 4 rows',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Re-wire seat 3.2's POS winner $H = (x + y)(z + w')$ as a NOR-NOR circuit, draw it with the output stage in its alternate portrait, and give the census.",
            solution: [
              "Take H — engine-pinned on all 16 rows with 1s at $\\Sigma(4, 6, 7, 8, 10, 11, 12, 14, 15)$ — and its OR-AND circuit: OR(x, y), OR(z, w') with $w$ through an input bubble, then one AND.",
              "So, apply the dual law: the first-level NORs compute $(x + y)'$ and $(z + w')'$, and the output NOR delivers $\\big((x + y)' + (z + w')'\\big)' = (x + y)(z + w') = H$.",
              "Now, draw the output stage in its alternate portrait — an AND shape with a bubble on each input — so its bubbles pair with the first-level output bubbles and the diagram reads like the OR-AND original.",
              "Check the census: 1 input bubble (w') + 3 two-input NORs — one gate type, one part number. The conversion law itself is engine-verified on the sibling witness $G = (x + y')(x' + z)$ on all 8 rows.",
            ],
            answer: '3 two-input NORs + 1 input bubble (w′) — all-NOR; H pinned on all 16 rows',
            figures: [
              {
                caption:
                  'The NOR-NOR wiring of H = (x + y)(z + w′). Above: the OR-AND circuit — two ORs and an AND, with w arriving through an input bubble. Below: the NOR-NOR twin — two NORs feeding an output NOR drawn as an AND shape with input bubbles; each first-level output bubble pairs with an output-stage input bubble and cancels, so the eye reads (x + y) and (z + w′) flowing into an AND.',
                svg: dld33NorNorSvg(),
              },
            ],
          },
          {
            q: "An AOI gate computes $F = (xy + zw)'$. Write the engine's minimum SOP of the 1s, prove all four quads essential, and price the form the package actually wires.",
            solution: [
              'Take the census: F is 1 at $\\Sigma(0, 1, 2, 4, 5, 6, 8, 9, 10)$ and 0 at $\\{3, 7, 11, 12, 13, 14, 15\\}$ — engine-pinned on all 16 rows.',
              'So, read the four quads: $x\u2032z\u2032 = \\Sigma(0, 1, 4, 5)$, $x\u2032w\u2032 = \\Sigma(0, 2, 4, 6)$, $y\u2032z\u2032 = \\Sigma(0, 1, 8, 9)$ and $y\u2032w\u2032 = \\Sigma(0, 2, 8, 10)$ — the minimum SOP is $x\u2032z\u2032 + x\u2032w\u2032 + y\u2032z\u2032 + y\u2032w\u2032$, eight literals.',
              'Now, prove essentiality: m5 lies in no quad but $x\u2032z\u2032$; m6 in none but $x\u2032w\u2032$; m9 in none but $y\u2032z\u2032$; m10 in none but $y\u2032w\u2032$ — four private minterms, four forced quads, with m0 legally covered by all four at once.',
              'Check the package form: De Morgan factors F as $(x\u2032 + y\u2032)(z\u2032 + w\u2032)$ — four literals — and the AOI wires exactly that: two ANDs form xy and zw (each the NOR of complemented literals with its bubbles absorbed), and the output stage NORs them.',
              'Hence the SOP wall costs 8 literals, 8 input bubbles, 4 ANDs and a 4-input OR, while the package costs 4 inputs, 2 ANDs, 1 OR and 1 output bubble — same truth table, half the literals, none of the bubbles.',
            ],
            answer: 'minimum SOP x′z′ + x′w′ + y′z′ + y′w′ (8 literals, all four quads essential); package form (x′ + y′)(z′ + w′) — 4 literals',
            figures: [
              {
                caption:
                  'The AOI re-wire. Left: the honest SOP-of-1s build — four two-input ANDs, every input complemented through a bubble (eight bubbles), feeding a four-input OR. Right: the AOI package — two ANDs and an OR with a single output bubble, four uncomplemented inputs, wiring the factored form (x′ + y′)(z′ + w′). Both circuits realize F = (xy + zw)′.',
                svg: dld33AoiRewireSvg(),
              },
            ],
          },
          {
            q: "Redraw the output stage of Illustration 1's flagship net in its alternate graphic symbol and read the circuit aloud.",
            solution: [
              "Take the flagship net: three two-input NANDs — fed $x'$ and $y'$, then $y$ and $z'$, then $x$ and $z$, through their input bubbles — feeding one three-input NAND.",
              'So, redraw only the output stage: a three-input NAND is equally an OR shape with a bubble on each input; leave the first level untouched.',
              'Now, watch the pairs form: each first-level output bubble faces one output-stage input bubble — three pairs, three cancellations.',
              "Hence the circuit reads aloud: $x'y'$ flows in the first wire, $yz'$ in the second, $xz$ in the third, an OR shape sums them — $F = x'y' + yz' + xz$, the algebra visible again through the all-NAND hardware.",
            ],
            answer: 'the output stage becomes an OR shape with three input bubbles; the pairs cancel and the net reads x′y′ + yz′ + xz',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Reconstruct seat 2.4's four-NAND XOR, verify each gate's reading, and state the census.",
            solution: [
              'Take the net: $n_1 = \\text{NAND}(x, y) = (xy)\u2032$; $n_2 = \\text{NAND}(x, n_1)$; $n_3 = \\text{NAND}(y, n_1)$; $n_4 = \\text{NAND}(n_2, n_3)$.',
              'So, expand the middle gates: $n_2 = (x \\cdot (xy)\u2032)\u2032 = (xy\u2032)\u2032 = x\u2032 + y$, and dually $n_3 = (y \\cdot (xy)\u2032)\u2032 = x + y\u2032$.',
              'Now, the output: $n_4 = \\big((x\u2032 + y)(x + y\u2032)\\big)\u2032 = (x\u2032y\u2032 + xy)\u2032$ — the complement of the XNOR pattern, which is $x \\oplus y$.',
              'Check: 4 NANDs, one gate type, and the engine re-verified this net equal to XOR on all 4 rows for this chapter.',
              'Hence the parity family is all-NAND reachable, exactly as seat 2.4\u2032s universality census promised — one part number builds parity trees, adders and comparators alike.',
            ],
            answer: 'x ⊕ y from n1 = NAND(x, y), n2 = NAND(x, n1), n3 = NAND(y, n1), n4 = NAND(n2, n3) — 4 NANDs, engine-verified on all 4 rows',
            figures: [
              {
                caption:
                  'The four-NAND XOR: n1 = NAND(x, y) branches to both n2 = NAND(x, n1) = x′ + y and n3 = NAND(y, n1) = x + y′; the output n4 = NAND(n2, n3) = (x′y′ + xy)′ = x ⊕ y. Four NAND gates, one gate type, engine-verified on all 4 rows.',
                svg: dld33XorSvg(),
              },
            ],
          },
          {
            q: "Your minimized SOP from seat 3.1 is the cyclic cover A = x′y′ + yz′ + xz. Price the direct AND-OR realization against the NAND-NAND realization: gate count, gate types and input bubbles.",
            solution: [
              "Take the AND-OR build: three two-input ANDs — with input bubbles for $x'$, $y'$ and $z'$ — feeding one three-input OR: 4 gates, 3 gate types counting the bubbles' inverting function, 3 input bubbles.",
              'So, convert with the two-level law: three two-input NANDs and one three-input NAND, the same 3 input bubbles riding the same wires.',
              'Check the counts: 4 gates either way, 3 input bubbles either way — the conversion changes the type count, not the gate count and not the truth table.',
              'Hence the NAND-NAND net wins on the bill of materials — one logic behaviour to stock — while the engine simulated both nets equal to F on all 8 rows.',
            ],
            answer: 'AND-OR: 4 gates, 3 types, 3 bubbles; NAND-NAND: 4 gates, 1 type, 3 bubbles — same function, one part number',
          },
        ],
      },
    ],
  },
]

export const lesson33: Lesson = {
  id: 'dld-nand-nor-implementation',
  number: '3.3',
  title: 'NAND and NOR Implementation',
  concepts: ['two-level AND-OR to NAND-NAND', 'De Morgan as a wiring diagram', 'the alternate graphic symbol', 'bubble-to-bubble reading', 'OR-AND to NOR-NOR', 'AND-OR-INVERT and OR-AND-INVERT forms', 'multilevel bubble pushing', 'why NAND and NOR rule the silicon'],
  objectives: ['convert any two-level AND-OR circuit to NAND-NAND and OR-AND to NOR-NOR', 'draw and read the alternate gate symbols', 'push bubbles through a multilevel circuit to a one-gate-type realization', 'price implementations by gate count and literal count'],
  prerequisites: ['dld-map-method-two-three-vars', 'dld-gate-census-ic-families'],
  sources: ['cs-dld-mano-ch3', 'cs-dld-nptel-kmap-qm'],
  blocks: [...blocks33a, ...blocks33b, ...blocks33c],
}
