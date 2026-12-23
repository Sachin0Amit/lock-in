import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 6.2 · The Brainstem’s Levels Named — seat B
   Vivid palette + svg helpers, all prefixed anat62 (collision-safe).
   The brainstem read as 3 levels, 10 cranial-nerve exits, every
   nucleus seated by the floor-of-the-CSF-space rule of thumb.
   ================================================================ */

const anat62PAL = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const anat62FONT = 'system-ui, sans-serif'

function anat62Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat62FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat62PAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat62Txt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean } | number,
  posFill?: string,
  posAnchor?: 'start' | 'middle' | 'end',
  posBold?: boolean | string,
): string {
  const opts = typeof o === 'number'
    ? { size: o, fill: posFill, anchor: posAnchor, bold: posBold === true || posBold === '700' }
    : (o ?? {})
  const size = opts.size ?? 13
  const fill = opts.fill ?? anat62PAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat62Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat62Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat62Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function anat62Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat62Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat62Rrect(x, y - 15, wBox, 22, 11, anat62PAL.tintB, color, 1.4) +
    anat62Txt(x + wBox / 2, y, s, { size: 11.5, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat62Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the brainstem’s panorama: 3 levels, 10 exits, the census 2 + 4 + 4', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(300, 50, 220, 84, 10, anat62PAL.tintA, anat62PAL.teal, 1.8))
  p.push(anat62Txt(410, 76, 'MIDBRAIN', { size: 12, fill: anat62PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 96, '2 exits · III · IV', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 116, 'the aqueduct behind, the crura ahead', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Dot(560, 64, 5, anat62PAL.teal))
  p.push(anat62Txt(576, 68, 'III · ventral, from the medial crus', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(560, 96, 5, anat62PAL.accent))
  p.push(anat62Txt(576, 100, 'IV · dorsal, under the inferior colliculus', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Txt(576, 118, 'the only dorsal exit · and it decussates', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Rrect(250, 154, 320, 112, 10, anat62PAL.tintB, anat62PAL.structure, 1.8))
  p.push(anat62Txt(410, 180, 'PONS', { size: 12, fill: anat62PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 200, '4 exits · V · VI · VII · VIII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 220, 'the transverse bulge; the floor behind', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 238, 'the superior medullary velum above', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Dot(600, 166, 5, anat62PAL.structure))
  p.push(anat62Txt(614, 170, 'V · lateral, mid pons', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(600, 192, 5, anat62PAL.mid))
  p.push(anat62Txt(614, 196, 'VI · between pons and pyramid', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(600, 218, 5, anat62PAL.accent))
  p.push(anat62Txt(614, 222, 'VII · VIII · lateral at the junction', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Rrect(280, 286, 260, 130, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(410, 312, 'MEDULLA', { size: 12, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 332, '4 exits · IX · X · XI · XII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 352, 'pyramids ventrally, olive beside', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 370, 'the great crossing below', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Dot(560, 300, 5, anat62PAL.conn))
  p.push(anat62Txt(574, 304, 'IX · X · lateral to the olive', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(560, 326, 5, anat62PAL.mid))
  p.push(anat62Txt(574, 330, 'XI · behind, then out', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(560, 352, 5, anat62PAL.accent))
  p.push(anat62Txt(574, 356, 'XII · between pyramid and olive', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Txt(288, 92, 'tectum · 4 colliculi', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(238, 214, 'pontine nuclei', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(238, 232, 'middle cerebellar peduncle', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(268, 340, 'gracile + cuneate tubercles', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(268, 358, 'the 4th ventricle’s floor', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Rrect(250, 448, 320, 40, 8, anat62PAL.tintB, anat62PAL.accent, 1.8))
  p.push(anat62Txt(410, 473, '2 + 4 + 4 = 10 brainstem nerves', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 516, 'I and II are the forebrain nerves; III to XII plug in here', { size: 11, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 540, 'the levels named: midbrain, pons, medulla — the exits priced at each', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Fig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the midbrain in section: the substantia nigra strip and the 80% law', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(80, 60, 340, 390, 12, anat62PAL.paper, anat62PAL.structure, 2))
  p.push(anat62Rrect(96, 76, 292, 58, 8, anat62PAL.paper, anat62PAL.teal, 1.6))
  p.push(anat62Txt(112, 110, 'TECTUM · the superior colliculus', { size: 11, fill: anat62PAL.teal, bold: true }))
  p.push(`<circle cx="242" cy="152" r="15" fill="${anat62PAL.tintB}" stroke="${anat62PAL.tealInk}" stroke-width="1.6"/>`)
  p.push(anat62Txt(270, 148, 'cerebral', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Txt(270, 162, 'aqueduct', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Rrect(96, 180, 292, 104, 8, anat62PAL.tintA, anat62PAL.teal, 1.6))
  p.push(anat62Txt(112, 206, 'TEGMENTUM', { size: 11, fill: anat62PAL.teal, bold: true }))
  p.push(`<circle cx="242" cy="244" r="38" fill="${anat62PAL.tintB}" stroke="${anat62PAL.accent}" stroke-width="1.8"/>`)
  p.push(anat62Txt(242, 250, 'red nucleus', { size: 10.5, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(96, 292, 292, 44, 8, anat62PAL.tintB, anat62PAL.accent, 2.2))
  p.push(anat62Txt(242, 318, 'SUBSTANTIA NIGRA · the pigmented band', { size: 10.5, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(96, 344, 292, 86, 8, anat62PAL.paper, anat62PAL.structure, 1.6))
  p.push(anat62Txt(112, 370, 'CRURA · basis pedunculi', { size: 11, fill: anat62PAL.structure, bold: true }))
  p.push(anat62Line(200, 380, 200, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(224, 380, 224, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(248, 380, 248, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(272, 380, 272, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(296, 380, 296, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(320, 380, 320, 414, anat62PAL.conn, 1.4))
  p.push(anat62Txt(112, 428, 'the corticospinal fibers', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(432, 105, 5, anat62PAL.teal))
  p.push(anat62Txt(442, 101, 'tectum', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Txt(442, 116, 'the visual reflex roof', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(432, 152, 5, anat62PAL.tealInk))
  p.push(anat62Txt(442, 156, 'the aqueduct of Sylvius', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(432, 200, 5, anat62PAL.accent))
  p.push(anat62Txt(442, 195, 'red nucleus', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Txt(442, 210, 'superior colliculus level', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(432, 300, 5, anat62PAL.accent))
  p.push(anat62Txt(442, 304, 'substantia nigra · the dark band', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(432, 362, 5, anat62PAL.structure))
  p.push(anat62Txt(442, 366, 'crura · the descending motor line', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Rrect(584, 60, 186, 150, 10, anat62PAL.tintA, anat62PAL.accent, 1.8))
  p.push(anat62Txt(677, 88, 'THE 80% LAW', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(677, 116, 'about 80% of the dopaminergic', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(677, 134, 'cells of the substantia nigra', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(677, 152, 'are lost', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Line(606, 168, 748, 168, anat62PAL.sep, 1.4))
  p.push(anat62Txt(677, 192, 'parkinsonism follows', { size: 12, fill: anat62PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(677, 240, 'the band darkens with pigment;', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(677, 258, 'the chemistry is dopamine', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(677, 276, 'movement loses its brake early', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 470, 'the levels price the sign: lose the nigra’s dopamine and parkinsonism follows', { size: 11, fill: anat62PAL.tealInk, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Fig3(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the pyramidal decussation close up: 85% cross, 15% stay', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(180, 60, 180, 56, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(270, 84, 'LEFT PYRAMID', { size: 11.5, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(270, 102, '1 million fibers', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Rrect(460, 60, 180, 56, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(550, 84, 'RIGHT PYRAMID', { size: 11.5, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(550, 102, '1 million fibers', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Arrow(270, 116, 390, 180, anat62PAL.conn, 2.4))
  p.push(anat62Arrow(550, 116, 430, 180, anat62PAL.conn, 2.4))
  p.push(anat62Txt(410, 206, 'the pyramidal decussation', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(410, 216, 290, 282, anat62PAL.teal, 2.4))
  p.push(anat62Arrow(410, 216, 530, 282, anat62PAL.teal, 2.4))
  p.push(anat62Rrect(160, 292, 260, 64, 10, anat62PAL.paper, anat62PAL.teal, 1.8))
  p.push(anat62Txt(290, 318, 'LATERAL CORTICOSPINAL', { size: 11, fill: anat62PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat62Txt(290, 336, 'TRACT · crossed', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(290, 350, '85%', { size: 12, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(400, 292, 260, 64, 10, anat62PAL.tintB, anat62PAL.conn, 1.4))
  p.push(anat62Txt(530, 318, 'ANTERIOR CORTICOSPINAL', { size: 11, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(530, 336, 'TRACT · uncrossed', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(530, 350, '15%', { size: 12, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(160, 382, 424, 30, 6, anat62PAL.structure, anat62PAL.structure, 1.4))
  p.push(anat62Txt(372, 402, '85% cross · 1.7 million fibers', { size: 11.5, fill: anat62PAL.white, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(588, 382, 72, 30, 6, anat62PAL.tintA, anat62PAL.conn, 1.4))
  p.push(anat62Txt(624, 402, '15%', { size: 11, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(372, 432, '1.7 million fibers reach the cord crossed', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(624, 432, '0.3 million stay', { size: 10, fill: anat62PAL.conn, anchor: 'middle' }))
  p.push(anat62Txt(410, 462, 'Last’s live range: 75 to 90 cross · the lesson pins 85', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 496, 'each pyramid 1 million; the pair 2 million; 1.7 million cross, 0.3 million stay', { size: 11, fill: anat62PAL.tealInk, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Fig4(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the fourth ventricle’s floor: the trigones and the nuclei’s seats', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<polygon points="410,64 560,252 410,440 260,252" fill="${anat62PAL.tintA}" stroke="${anat62PAL.teal}" stroke-width="2.2"/>`)
  p.push(anat62Line(410, 84, 410, 420, anat62PAL.tealInk, 1.4, '6 5'))
  p.push(anat62Txt(410, 58, 'toward the pons above', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(`<circle cx="388" cy="148" r="13" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(`<circle cx="432" cy="148" r="13" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(anat62Line(452, 148, 560, 144, anat62PAL.ink, 1.4))
  p.push(anat62Txt(566, 142, 'facial colliculus', { size: 11, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(566, 160, 'the abducens under the facial loop', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(402, 306, 6, anat62PAL.accent))
  p.push(anat62Dot(418, 306, 6, anat62PAL.accent))
  p.push(anat62Line(394, 310, 300, 318, anat62PAL.ink, 1.4))
  p.push(anat62Txt(294, 316, 'hypoglossal trigone', { size: 11, fill: anat62PAL.ink, anchor: 'end', bold: true }))
  p.push(anat62Txt(294, 334, 'the midline bump · its nucleus under it', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Dot(378, 342, 6, anat62PAL.teal))
  p.push(anat62Dot(442, 342, 6, anat62PAL.teal))
  p.push(anat62Line(452, 344, 560, 348, anat62PAL.ink, 1.4))
  p.push(anat62Txt(566, 346, 'vagal trigone', { size: 11, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(566, 364, 'the dorsal vagal nucleus under it', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(352, 356, 5, anat62PAL.conn))
  p.push(anat62Line(344, 360, 300, 368, anat62PAL.ink, 1.4))
  p.push(anat62Txt(294, 366, 'solitarius', { size: 10.5, fill: anat62PAL.conn, anchor: 'end', bold: true }))
  p.push(anat62Txt(294, 384, 'lateral to the dorsal vagal nucleus', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(`<ellipse cx="300" cy="250" rx="28" ry="17" fill="${anat62PAL.tintB}" stroke="${anat62PAL.tealInk}" stroke-width="1.6"/>`)
  p.push(`<ellipse cx="520" cy="250" rx="28" ry="17" fill="${anat62PAL.tintB}" stroke="${anat62PAL.tealInk}" stroke-width="1.6"/>`)
  p.push(anat62Txt(255, 246, 'vestibular area', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(566, 254, 'vestibular area · most lateral', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Txt(410, 462, 'toward the medulla below: the floor narrows and the trigones appear', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Rrect(180, 482, 460, 30, 8, anat62PAL.tintB, anat62PAL.accent, 1.6))
  p.push(anat62Txt(410, 502, 'the rule of thumb: the nuclei sit near the floor of the CSF space', { size: 11.5, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Sol1(o: { aria: string }): string {
  const W = 760
  const H = 470
  const p: string[] = []
  p.push(anat62Txt(380, 26, 'the CN census ladder: 2 + 4 + 4 = 10', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(300, 70, 300, 74, 10, anat62PAL.tintB, anat62PAL.teal, 1.8))
  p.push(anat62Txt(450, 98, 'MIDBRAIN · 2 exits', { size: 12, fill: anat62PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat62Txt(450, 118, 'III · IV', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(430, 148, 350, 178, anat62PAL.teal, 2))
  p.push(anat62Rrect(180, 180, 300, 74, 10, anat62PAL.tintB, anat62PAL.structure, 1.8))
  p.push(anat62Txt(330, 208, 'PONS · 4 exits', { size: 12, fill: anat62PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat62Txt(330, 228, 'V · VI · VII · VIII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(310, 258, 230, 288, anat62PAL.structure, 2))
  p.push(anat62Rrect(60, 290, 300, 74, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(210, 318, 'MEDULLA · 4 exits', { size: 12, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(210, 338, 'IX · X · XI · XII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(620, 180, 110, 120, 10, anat62PAL.tintA, anat62PAL.accent, 1.8))
  p.push(anat62Txt(675, 222, '2 + 4 + 4', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(675, 246, '= 10', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(675, 270, 'nerves', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(380, 410, 'I and II stay with the forebrain; the exchange hosts III to XII', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(380, 440, 'the census closes: 2, then 4, then 4', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Sol2(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(anat62Txt(380, 26, 'the pyramid census split: 1.7 million cross, 0.3 million stay', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(80, 56, 240, 52, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(200, 80, 'left pyramid · 1 million', { size: 11, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(440, 56, 240, 52, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(560, 80, 'right pyramid · 1 million', { size: 11, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(200, 108, 330, 158, anat62PAL.conn, 2.2))
  p.push(anat62Arrow(560, 108, 430, 158, anat62PAL.conn, 2.2))
  p.push(anat62Rrect(280, 168, 200, 42, 8, anat62PAL.tintB, anat62PAL.structure, 1.8))
  p.push(anat62Txt(380, 194, '2 million in the pair', { size: 11.5, fill: anat62PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(80, 240, 510, 36, 6, anat62PAL.structure, anat62PAL.structure, 1.4))
  p.push(anat62Txt(335, 263, '85% cross · 1.7 million fibers', { size: 11.5, fill: anat62PAL.white, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(590, 240, 90, 36, 6, anat62PAL.tintA, anat62PAL.conn, 1.4))
  p.push(anat62Txt(635, 263, '15%', { size: 11, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(335, 298, 'cross to the other side', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(635, 298, 'stay uncrossed', { size: 10, fill: anat62PAL.conn, anchor: 'middle' }))
  p.push(anat62Txt(380, 340, 'Last’s live range: 75 to 90 cross · the lesson pins 85', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(380, 378, 'the pair 2 million; 1.7 million cross; 0.3 million stay as the anterior tract', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Sol3(o: { aria: string }): string {
  const W = 760
  const H = 440
  const p: string[] = []
  p.push(anat62Txt(380, 26, 'the floor map in mini: the trigones and the loop', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<polygon points="380,60 505,205 380,350 255,205" fill="${anat62PAL.tintA}" stroke="${anat62PAL.teal}" stroke-width="2.2"/>`)
  p.push(anat62Line(380, 78, 380, 332, anat62PAL.tealInk, 1.4, '6 5'))
  p.push(`<circle cx="362" cy="138" r="11" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(`<circle cx="398" cy="138" r="11" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(anat62Line(414, 138, 516, 134, anat62PAL.ink, 1.4))
  p.push(anat62Txt(522, 132, 'facial colliculus', { size: 11, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(522, 150, 'the abducens under the facial loop', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(374, 246, 5, anat62PAL.accent))
  p.push(anat62Dot(386, 246, 5, anat62PAL.accent))
  p.push(anat62Line(368, 250, 262, 258, anat62PAL.ink, 1.4))
  p.push(anat62Txt(256, 256, 'hypoglossal trigone', { size: 10.5, fill: anat62PAL.ink, anchor: 'end', bold: true }))
  p.push(anat62Txt(256, 274, 'at the midline', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Dot(354, 278, 5, anat62PAL.teal))
  p.push(anat62Dot(406, 278, 5, anat62PAL.teal))
  p.push(anat62Line(412, 282, 516, 286, anat62PAL.ink, 1.4))
  p.push(anat62Txt(522, 284, 'vagal trigone', { size: 10.5, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(522, 302, 'the dorsal vagal nucleus under it', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(330, 294, 4.5, anat62PAL.conn))
  p.push(anat62Line(322, 298, 262, 304, anat62PAL.ink, 1.4))
  p.push(anat62Txt(256, 302, 'solitarius', { size: 10, fill: anat62PAL.conn, anchor: 'end', bold: true }))
  p.push(anat62Txt(256, 320, 'lateral to the vagal nucleus', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Rrect(180, 384, 400, 32, 8, anat62PAL.tintB, anat62PAL.accent, 1.6))
  p.push(anat62Txt(380, 405, 'the nuclei sit near the floor of the CSF space', { size: 11, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat602: Lesson = {
  id: 'anat-the-brainstems-levels-named',
  number: '6.2',
  title: 'The Brainstem’s Levels Named',
  concepts: [
    'midbrain tectum',
    'cerebral aqueduct',
    'pons transverse fibers',
    'medullary pyramids',
    'pyramidal decussation',
    'cranial-nerve nuclei columns',
    'inferior olive',
    'fourth ventricle',
  ],
  objectives: [
    'Read the brainstem as 3 levels and recite the cranial-nerve census: 2 + 4 + 4 = 10, with I and II priced to the forebrain.',
    'Name each level’s landmarks — the tectum’s 4 colliculi and the aqueduct of Sylvius, the pons’ transverse fibers and middle cerebellar peduncle, the medulla’s pyramids and olive — and price the injury at each.',
    'Recompute the pyramid census: about 1 million fibers each, 2 million in the pair, 85% crossing inside Last’s 75 to 90 live range, 15% staying uncrossed.',
    'Walk the fourth ventricle’s floor and seat the trigones and nuclei by the rule of thumb.',
    'Derive the two law-signs at survey depth — the trochlear exception and the Weber’s crossing — from the levels alone.',
  ],
  prerequisites: ['anat-the-cords-tracts-and-the-hemisection-receipt'],
  sources: ['lasts-brainstem-ground', 'statpearls-spinal-cord', 'moore-coa-register', 'grays-students-register'],
  blocks: [
    {
      kind: 'para',
      text:
        'Lesson 6.1, The Cord’s Tracts with the Hemisection Receipt, read the spinal cord as wiring: ascending columns, the corticospinal outflow, and a hemisection receipt that priced every lost line. But the cord’s wiring never meets the brain directly. Between them sits the brainstem — the wiring’s exchange — a stalk of 3 levels, the midbrain above, the pons in the middle, the medulla below, where every descending and ascending line squeezes through and where 10 of the 12 cranial nerves plug in: III to XII, counted 2 + 4 + 4. The remaining 2 nerves, I and II, belong to the forebrain — smell and sight never stop at the exchange; their roots are the bulbs and tracts of the cerebrum itself. The exchange is the busiest real estate in the nervous system, and it is examined accordingly: name the level, and you have already named the lines at risk.',
    },
    {
      kind: 'para',
      text:
        'This lesson names the levels and prices the cranial-nerve sign at each. The census is short enough to recite in a breath: the exchange hosts 10 cranial nerves, split 2 + 4 + 4 — the midbrain owns III and IV, the pons owns V, VI, VII and VIII, the medulla owns IX, X, XI and XII. One rule of thumb organises every nucleus behind those exits: the nuclei sit near the floor of the CSF space at their level — beside the cerebral aqueduct in the midbrain, beside the fourth ventricle’s floor below it. Read the exits, seat the nuclei, and each level tells you which through-lines it carries and what a lesion there costs. The drill set at the lesson’s end rehearses nothing else.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the brainstem',
      text:
        '*The brainstem* is said to be the stalk of the central nervous system — midbrain, pons and medulla — that joins the forebrain to the cerebellum and the spinal cord, carries every descending and ascending line between them, and hosts the nuclei of III to XII. The census is the point: 2 exits at the midbrain, 4 at the pons, 4 at the medulla. Thus, $2 + 4 + 4 = 10$ cranial nerves at the exchange, and $10 + 2 = 12$ in all — the forebrain pair, I and II, never enters the stalk.',
    },
    { kind: 'heading', text: 'The exchange with 10 doors' },
    {
      kind: 'para',
      text:
        'The exchange metaphor prices exactly. Every descending line squeezes through the 3 levels in order: the corticospinal fibers that left the cortex run the midbrain’s crura, thread the pons’ dispersed bundles and gather into the medulla’s pyramids, and the cord receives them only after the great crossing below — lesson 6.1’s lateral tract is the post-crossing half of this lesson’s census. Every ascending line squeezes through too: the dorsal columns’ first relay stands in the medulla’s tubercles, the spinothalamic column climbs the brainstem’s side, and both reach the thalamus through the same stalk. Around the through-traffic sit the exchange’s own workers — the cranial-nerve nuclei — and each nerve’s exit marks its level like a station sign. Read the exits and you have named the level; name the level and every through-line at risk is listed at once. That is the lesson’s working habit, and the exercises rehearse it until it is reflex.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The brainstem’s panorama: the 3 levels with all 10 exits placed — the midbrain’s 2 (III ventral, IV dorsal), the pons’ 4, the medulla’s 4 — and the census 2 + 4 + 4 = 10 closing with I and II priced to the forebrain.',
      svg: anat62Fig1({ aria: 'the brainstem panorama with midbrain pons and medulla panels and all ten cranial nerve exits labelled at their levels' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census re-derives itself',
      text:
        'A list of 10 nerves memorised by rote decays; a census of 2 + 4 + 4 re-derives itself at the desk. Fix the 3 levels first, then let each level hand over its exits in order, then seat each exit’s nucleus against the floor of the CSF space at that level. Every brainstem stem answers by the same move — name the level, name the exit, price the nucleus — and the census closes the audit: 2, then 4, then 4, the sum 10, with I and II never entering the stalk.',
    },
    { kind: 'heading', text: 'The midbrain: the tectum and the 2 exits' },
    {
      kind: 'para',
      text:
        'The midbrain is the shortest level and the one whose landmarks fold into a single section. At its back stands the tectum, the roof, and the tectum carries 4 colliculi in 2 pairs: the superior pair serve visual reflexes — the turn of head and eyes toward a flash — while the inferior pair serve the auditory relay, the last station before sound climbs to the thalamus. Down the middle of the stem runs the cerebral aqueduct of Sylvius, the narrow channel that joins the 3rd ventricle to the 4th, tucked between the tectum above and the tegmentum below; it is the narrowest link in the ventricular chain, and 6.4 will price it as the classic site of obstructive hydrocephalus. Ventrally, the crura — the basis pedunculi — carry the corticospinal fibers downward in compact masses. Inside the tegmentum the red nucleus sits at the superior colliculus level, and at the inferior colliculus level the tegmentum’s depths carry a crossing of their own: the decussation of the superior cerebellar peduncles, where the cerebellum’s outflow swaps sides on its way to the thalamus. Two colliculi pairs, one aqueduct, two crura, one red nucleus, one peduncle crossing — the whole level in one breath.',
    },
    {
      kind: 'para',
      text:
        'Between tegmentum and crus, slice the midbrain and the cut face shows a dark band: the substantia nigra, pigmented by the waste of its own chemistry, dopaminergic in its compact layer. The band is small, but its failure is one of neurology’s great prices, and the price has a number: when about 80% of the nigra’s dopaminergic cells are lost, parkinsonism follows — the tremor, the rigidity, the slowness. The level explains the sign. The nigra brakes and shapes the movement the cortex commands; the fibers it talks to run in the circuits beside it; and so the dark band’s quiet cell death surfaces as the movement register’s most examined disorder. Say the law in one line — 80% dopaminergic loss, parkinsonism — and note that the pigment visible to the eye is only the shadow of the chemistry counted underneath.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The midbrain in section: tectum above, the aqueduct of Sylvius in the middle, the red nucleus at the superior colliculus level, the substantia nigra as the dark band, and the crura below — with the 80% law priced: dopaminergic loss makes parkinsonism.',
      svg: anat62Fig2({ aria: 'the midbrain in cross section with tectum, cerebral aqueduct, red nucleus, substantia nigra and crura labelled, beside the 80 percent dopaminergic loss law' }),
    },
    {
      kind: 'para',
      text:
        'The midbrain’s 2 exits are the exchange’s most instructive pair. III, the oculomotor, leaves ventrally, from the medial part of the crus, surfacing between the crura in the interpeduncular fossa — a ventral exit for a nucleus seated ventral to the aqueduct at the superior colliculus level. IV, the trochlear, is the law-breaker: the only cranial nerve to leave dorsally, emerging just below the inferior colliculus, and it decussates as it leaves — its fibers cross in the superior medullary velum, so the nucleus on one side drives the superior oblique of the other eye. The unique dorsal exit and the unique crossing are one fact stated twice, and the level’s nuclei honour the rule of thumb: both sit ventral to the aqueduct, beside the CSF channel they serve. A trochlear palsy is therefore priced to the opposite side — the register’s only cranial-nerve sign whose laterality flips at the exit, and the derivation below turns that law into a habit.',
    },
    {
      kind: 'derivation',
      title: 'Why the trochlear nerve breaks the ventral rule',
      statement:
        'Derive the exception from the anatomy instead of memorising it: every other cranial nerve exits ventrally or laterally, and the trochlear’s dorsal exit is not a quirk but the visible half of a crossing.',
      steps: [
        { label: 'The rule the other nerves follow', explanation: 'Motor nuclei sit near the floor of their CSF space, and their fibers run ventrally to leave: III from the medial crus, VI between pons and pyramid, XII between pyramid and olive. The ventral exits mark ventral nuclei, and the exits face the structures they move.' },
        { label: 'The dorsal exception', explanation: 'The trochlear nucleus sits ventral to the aqueduct at the inferior colliculus level, yet its fibers turn and run dorsally, crossing the midline inside the superior medullary velum before emerging just below the inferior colliculus.' },
        { label: 'The crossing that explains the exit', explanation: 'The decussation is complete: the left nucleus innervates the right superior oblique. For fibers that have already crossed, the dorsal surface is simply the shortest route out of the stem — the exit and the crossing are the same fact.' },
        { label: 'The price of the law', explanation: 'A trochlear palsy is therefore contralateral: the affected superior oblique points to a lesion in the opposite midbrain, and the head-tilt the patient adopts reads as the sign’s signature. No other cranial nerve flips its side at the exit.' },
      ],
      result: 'IV exits dorsally below the inferior colliculus because its fibers have already decussated in the superior medullary velum — the only dorsal exit and the only complete crossing are one law, and the trochlear sign is priced to the opposite side.',
    },
    { kind: 'heading', text: 'The pons: the bulge that serves the cerebellum' },
    {
      kind: 'para',
      text:
        'The pons is the level you can name from across the room: its ventral bulge is the transverse fibers’ doing. The pontine nuclei — the bulges themselves — receive the cortex’s plans and hand them sideways, and the transverse fibers arising there curve around the stem into the middle cerebellar peduncle, the cerebellum’s great input road. The through-traffic runs among them: the corticospinal and corticobulbar bundles pass through the pons broken into small scattered bundles, woven between the crossing fibers — which is why a small pontine lesion can price a big motor deficit. Behind the bulge the stem opens into the floor of the fourth ventricle, and above, between the superior cerebellar peduncles, the superior medullary velum stretches as the ventricle’s upper roof — the same velum the trochlear fibers cross in the midbrain above. The pons’ shape is its function made visible: a bridge, bulging because it bridges cortex to cerebellum.',
    },
    {
      kind: 'para',
      text:
        'The pons owns 4 exits and seats them in order. V leaves laterally at mid-pons, its large motor root medial and its sensory root lateral. VI leaves at the pontomedullary junction, between pons and pyramid — the most medial nerve at the junction. VII and VIII leave laterally at the same junction, VII medial to VIII, the pair that carries face and hearing out through one neighbourhood. Behind the exits the nuclei honour the rule of thumb. The motor V nucleus stands in the upper pons — the masticatory motor pool, driving the muscles of chewing — with the main sensory V nucleus lateral to it, receiving the face’s touch. In the lower pons the abducens nucleus sits just under the ventricle’s floor, and the facial nucleus lies deeper and further from the midline — its fibers climb, loop over the abducens nucleus, and only then turn ventrally to leave. The loop makes the bump: the facial colliculus on the floor is the facial fibers’ shadow over the abducens nucleus beneath.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The floor bump that pairs VI with VII',
      text:
        'A lesion of the lower pontine floor strikes twice at once: the abducens nucleus where it sits and the facial fibers where they loop over it. The result is the pairing the level predicts — an eye that cannot turn outward beside a facial palsy — and the bump named the facial colliculus is the loop’s visible shadow. Seat the nuclei by the floor and the pairing explains itself; memorise the pairing without the floor and it never quite holds.',
    },
    { kind: 'heading', text: 'The medulla: pyramids, olive and the great crossing' },
    {
      kind: 'para',
      text:
        'Ventrally the medulla wears its census on its face: the 2 pyramids, flanking the anterior median fissure, each carrying about 1 million fibers — the corticospinal complement gathered again after threading the pons’ weave — so the pair carries about 2 million. At the medulla’s lower end happens the stem’s great event: the pyramidal decussation, where 75 to 90% of those fibers cross the midline — Last’s live range — and the lesson pins the teaching figure at 85%. About 1.7 million fibers swap sides; the 15% that stay uncrossed continue as the anterior corticospinal tract, the smaller twin lesson 6.1 drew in its decussation panel. The crossing is why the cord’s receipt reads the way it does: a hemisection above the medulla prices its weakness on the same side as the lesion, because the motor line had already swapped below; the medulla is where the swap happens. Name the pyramids and you have named the stem’s whole motor through-traffic, gathered, counted and about to cross.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The pyramidal decussation close up: each pyramid carries about 1 million fibers, the pair about 2 million; 85% cross (Last’s live range of 75 to 90%) to run as the lateral corticospinal tract, and the 15% that stay uncrossed form the anterior corticospinal tract — lesson 6.1’s panel continued.',
      svg: anat62Fig3({ aria: 'the pyramidal decussation close up with two pyramids of 1 million fibers each, 85 percent crossing and 15 percent staying uncrossed as the anterior corticospinal tract' }),
    },
    {
      kind: 'para',
      text:
        'Beside each pyramid bulges the olive, the medulla’s most graceful landmark: the inferior olivary nucleus inside is folded into a crenated C, a crumpled bag of grey matter whose fibers swing across the midline to the cerebellum, pairing this level with the movement register above. Dorsally, where lesson 6.1’s dorsal columns arrive, stand the gracile and cuneate tubercles — the bumps over the nuclei gracilis and cuneatus, the columns’ first relay. The fine touch, vibration and proprioception that climbed the cord’s dorsal columns synapse here, and only then cross and climb to the thalamus; the medulla is the level where the ascending story changes trains, which is why 6.1’s hemisection prices its dorsal-column loss on the lesion’s own side below the crossing and why the tubercles deserve their place in the register.',
    },
    {
      kind: 'para',
      text:
        'The medulla owns 4 exits, and they leave in anatomical order. IX and X leave lateral to the olive, as rootlets in the groove behind it — the swallow-and-voice pair — and XI climbs from the cord through the foramen magnum to leave with them. XII leaves as rootlets between pyramid and olive, the most medial exit of the level, the tongue’s own doorway. Beneath the floor sit the level’s 4 floor nuclei: the hypoglossal nucleus under the midline bump, driving the tongue; the dorsal vagal nucleus under the lateral bump, the heart’s and gut’s parasympathetic seat; the nucleus solitarius lateral to the dorsal vagal nucleus, receiving taste and the viscera’s afferent news; and the nucleus ambiguus, seated deeper — the larynx, pharynx and palate motor pool, the muscles that swallow and phonate. The ambiguus is the nucleus whose failure has a spoken signature: when its supply fails, the voice falls and swallowing fails with it — the link 6.4’s Wallenberg receipt will price in full.',
    },
    { kind: 'heading', text: 'The floor of the fourth ventricle' },
    {
      kind: 'para',
      text:
        'The fourth ventricle’s floor is the register’s map table: a diamond — the rhomboid fossa — with the pons’ half above, the medulla’s half below, and the median sulcus running down the middle. In the pons’ half sits the facial colliculus, the abducens nucleus under the facial fibers’ loop. In the medulla’s half sit the 2 trigones: the hypoglossal trigone at the midline, its nucleus beneath it; the vagal trigone lateral, over the dorsal vagal nucleus; and lateral still, the nucleus solitarius with the vestibular areas along the floor’s rim. The rule of thumb reads the whole map at once: the nuclei sit near the floor of the CSF space at their level — beside the aqueduct in the midbrain, on the ventricle’s floor in the pons and medulla — so a bump on the floor is a nucleus’ address, not a decoration. For example, read the floor by columns:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the motor column hugs the midline — III, IV, VI and XII, with the motor V pool beside them, all seated near the floor’s centre where their exits run shortest',
        'the sensory column sits lateral — the main sensory V pool, the solitarius and the vestibular areas, holding the floor’s lateral strip where the body’s news arrives',
        'the autonomic column runs between — the dorsal vagal nucleus in the floor’s middle distance, the heart’s and gut’s parasympathetic seat, priced by the vagal trigone above it',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The fourth ventricle’s floor: the median sulcus, the facial colliculus in the pons’ half, the hypoglossal trigone at the midline and the vagal trigone lateral in the medulla’s half, with the solitarius lateral to the dorsal vagal nucleus — the nuclei’s seats on the floor of the CSF space.',
      svg: anat62Fig4({ aria: 'the fourth ventricle floor map with median sulcus, facial colliculus, hypoglossal trigone, vagal trigone, solitarius and vestibular areas labelled' }),
    },
    { kind: 'heading', text: 'The census closed: one map, the syndromes priced' },
    {
      kind: 'para',
      text:
        'The 3 levels now close into one map, and the map is the lesson’s spine. Read the census downward — the midbrain’s 2, the pons’ 4, the medulla’s 4 — and read each level’s exits against its nuclei’s seats; the table below is the register the drill set audits. Every exam stem on the brainstem is answered by the same three moves: name the level from the exits, seat the nuclei by the floor, price the through-lines that run beside them. The through-lines are the lesson 6.1 columns — corticospinal below the decussation, dorsal columns already relayed or not yet, spinothalamic running the stem’s side — and 2 syndromes price them at survey depth: Weber’s at the midbrain, Wallenberg’s at the medulla. The full receipts wait for lesson 6.4; here the levels explain the crossings, which is the whole point of naming them.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The CN register by level: 2 + 4 + 4 = 10, each exit with its position and its nucleus’s seat.',
      head: ['Level', 'Exits', 'Where they leave', 'The nuclei’s seat'],
      rows: [
        ['midbrain', 'III · IV', 'III ventral from the medial crus; IV dorsal below the inferior colliculus, decussating', 'ventral to the aqueduct — III at the superior colliculus level, IV at the inferior colliculus level'],
        ['pons', 'V · VI · VII · VIII', 'V lateral at mid-pons; VI between pons and pyramid; VII and VIII lateral at the junction', 'motor V in the upper pons, main sensory V beside it; abducens in the lower pons just under the floor; facial deeper, looping over'],
        ['medulla', 'IX · X · XI · XII', 'IX and X lateral to the olive; XI behind them; XII between pyramid and olive', 'hypoglossal and dorsal vagal under their trigones; solitarius lateral to the dorsal vagal; ambiguus deeper — the larynx, pharynx and palate pool'],
      ],
    },
    {
      kind: 'equation',
      latex: '\\text{brainstem nerves} = 2 + 4 + 4 = 10 \\tag{1}',
      note: 'the midbrain owns 2, the pons 4, the medulla 4; I and II stay with the forebrain, so the twelve close as $10 + 2 = 12$.',
    },
    {
      kind: 'para',
      text:
        'Weber’s syndrome prices the midbrain in one line. A lesion where III leaves — at the medial crus — cuts the oculomotor fibers and, beside them, the corticospinal fibers of the crus. Those motor fibers sit above the pyramidal decussation, so their loss falls on the opposite side of the body: the receipt is an ipsilateral III palsy with a contralateral hemiplegia — the eye falls on the lesion’s side, the body on the other. The levels explain the crossings, and Weber’s is the receipt that proves it: no list of nerves prices this stem; only the knowledge that the midbrain’s crura carry motor fibers still awaiting their crossing does.',
    },
    {
      kind: 'para',
      text:
        'Wallenberg’s lateral medullary syndrome prices the medulla’s lateral floor. Its territory is the posterior inferior cerebellar artery’s and the vertebral’s, and its spoken sign is the nucleus ambiguus’: dysphagia and hoarseness, because the larynx, pharynx and palate motor pool loses its supply. The sensory half-line is the same crossing-logic in reverse: the face’s pain-temperature fibers have not yet crossed at this height while the body’s already have, so the two losses split at the midline — but the full receipt, with its Horner’s and its vertigo, waits for lesson 6.4. Here the ambiguity of one nucleus is the lesson: seat the ambiguus beside the floor’s lateral strip, and the voice’s failure names the medulla’s side.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The crossing trap',
      text:
        'Above the pyramidal decussation, a motor-line lesion prices its weakness on the opposite side; below it, on the same side. The same fiber carries two prices, and the flip happens at one address — the medulla’s lower end. Always ask first: is the lesion above or below the crossing? Weber’s receipt, the hemisection receipt of 6.1 and the trochlear’s flipped sign all answer by that single question.',
    },
    {
      kind: 'derivation',
      title: 'The pyramid census, from fibers to crossing fibers',
      statement:
        'Derive the crossing arithmetic from the census: the pyramids’ fiber counts and Last’s live range fix how many fibers swap sides at the decussation.',
      steps: [
        { label: 'Each pyramid’s count', explanation: 'The corticospinal complement gathers into the medulla’s 2 pyramids; each carries about 1 million fibers — the count Last’s ground pins at the pyramid, not the tract.' },
        { label: 'The pair’s total', explanation: 'So the pair carries about 2 million: $1{,}000{,}000 \\times 2 = 2{,}000{,}000$ fibers gathered before the great crossing.' },
        { label: 'The live range', explanation: 'Last’s range for the decussation runs 75 to 90%; the teaching figure pins 85% — a live range, because the measured share varies between people.' },
        { label: 'The crossing arithmetic', explanation: '85% of 2 million is about 1.7 million fibers that swap sides; the uncrossed 15% is about 0.3 million, running on ventrally as the anterior corticospinal tract.' },
      ],
      result: 'The pair carries $2{,}000{,}000$ fibers; 85% of them — about 1.7 million — cross at the pyramidal decussation, and the 0.3 million that stay uncrossed are the anterior corticospinal tract of 6.1’s panel.',
    },
    {
      kind: 'formula',
      name: 'The brainstem census',
      latex: '\\text{brainstem nerves} = 2 + 4 + 4 = 10',
      note: 'midbrain 2 (III, IV), pons 4 (V to VIII), medulla 4 (IX to XII); I and II are forebrain nerves, so the twelve close as 10 + 2.',
    },
    {
      kind: 'formula',
      name: 'The pyramid census',
      latex: '\\text{pyramid fibers} = 1{,}000{,}000 \\times 2 = 2{,}000{,}000',
      note: 'each pyramid about 1 million fibers; 85% cross (inside Last’s 75 to 90 live range) — about 1.7 million swap sides, 0.3 million stay uncrossed.',
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — naming the level from the exits alone',
      steps: [
        'Take the finding: a stem describes 2 exits — one leaving ventrally from the medial part of a fiber mass, one leaving dorsally just below a bump — and asks which level of the exchange is in section.',
        'Now the dorsal exit: only IV leaves dorsally, and it leaves just below the inferior colliculus — that exit alone names the level as the midbrain.',
        'So the census agrees: the midbrain owns 2 exits, III and IV — a ventral exit from the medial crus is III’s, and the pair closes the census at 2.',
        'Check the nuclei’s seats: both sit ventral to the aqueduct, III at the superior colliculus level and IV at the inferior colliculus level — the rule of thumb confirms the level’s address.',
        'Hence the level is the midbrain: 2 exits, III ventral and IV dorsal, with both nuclei seated beside the aqueduct.',
      ],
      answer: 'The midbrain — the dorsal exit below the inferior colliculus is IV’s alone, the ventral exit from the medial crus is III’s, and the aqueduct’s side seats both nuclei.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the pyramid census, from fibers to crossing fibers',
      steps: [
        'Take the finding: a section at the medulla’s lower end shows the 2 pyramids meeting the pyramidal decussation, and the stem asks how many fibers swap sides there.',
        'Now the count: each pyramid carries about 1 million fibers, so the pair carries about 2 million gathered before the crossing.',
        'So the share: Last’s live range runs 75 to 90% crossing, and the teaching figure pins 85%.',
        'Check the arithmetic: 85% of 2 million is about 1.7 million fibers crossing; the uncrossed 15% is about 0.3 million, continuing ventrally as the anterior corticospinal tract.',
        'Hence about 1.7 million fibers swap sides at the pyramidal decussation and about 0.3 million stay uncrossed.',
      ],
      answer: 'About 1.7 million fibers cross — 85% of the pair’s 2 million — and the 0.3 million that stay uncrossed form the anterior corticospinal tract.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — why a trochlear palsy points to the other side',
      steps: [
        'Take the finding: a patient tilts the head to compensate for a weak superior oblique, and the stem asks which side of the midbrain houses the at-fault nucleus.',
        'Now the anatomy: the trochlear nucleus sits ventral to the aqueduct at the inferior colliculus level, but its fibers cross in the superior medullary velum before leaving dorsally.',
        'So the side: because the decussation is complete, the nucleus on one side serves the superior oblique of the other eye — the affected eye points to the opposite nucleus.',
        'Check the law: IV is the only dorsal exit and the only complete crosser; no other cranial-nerve sign flips its side at the exit.',
        'Hence a trochlear palsy is contralateral: the weak superior oblique prices the lesion to the opposite side of the midbrain.',
      ],
      answer: 'Contralateral — the trochlear fibers decussate in the velum, so the affected superior oblique names the opposite midbrain as the lesion’s seat.',
    },
    { kind: 'heading', text: 'Exam corner: the census as stem shapes' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG and FMGE drill the CN table as a census exam — which level owns which nerves, and at which surface each leaves. USMLE Step 1 frames the brainstem-section stems: a labelled cross-section, a lesion’s address, and a sign to predict from the nuclei’s seats. MCAT asks the level map in survey form — which structure sits in which level, and what the decussation changes. NEXT joins the same drill with the clinical receipts attached. Four numbers carry the whole corner: the 2 + 4 + 4 census, the trochlear law, the 80% nigra law and the pyramid census — recall them cold and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the census is a framing, not a citation. What the framing honestly earns is compression. Recite the register aloud — 2, then 4, then 4; III ventral, IV dorsal and crossed; V lateral at mid-pons, VI medial at the junction, VII and VIII lateral; IX and X behind the olive, XII between pyramid and olive; 1 million a pyramid, 85% crossing, 0.3 million staying; 80% nigra loss — and every stem above answers from the same breath. The census also audits itself: a recital that does not sum to 10 has lost a nerve, and the lost nerve names the missed level.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The landmark register at a glance: each level’s dorsal and ventral landmarks, and the price of injury.',
      head: ['Level', 'Dorsal landmarks', 'Ventral and lateral landmarks', 'The price'],
      rows: [
        ['midbrain', 'the tectum — 4 colliculi in 2 pairs; the aqueduct between tectum and tegmentum', 'the crura with the corticospinal fibers; the substantia nigra band; the red nucleus; the peduncle decussation', 'an ipsilateral III palsy with a contralateral hemiplegia (Weber’s); 80% nigra loss — parkinsonism'],
        ['pons', 'the 4th ventricle’s floor with the facial colliculus; the superior medullary velum above', 'the transverse bulge feeding the middle cerebellar peduncle; the dispersed corticospinal bundles', 'a floor lesion pairs an outward-gaze palsy with a facial palsy; scattered fibers price big motor deficits'],
        ['medulla', 'the gracile and cuneate tubercles — the dorsal columns’ first relay; the trigones with the solitarius lateral', 'the pyramids and the great crossing; the olive over the crenated C', 'the crossing flips the motor sides; the ambiguus’ failure is dysphagia and hoarseness (Wallenberg’s)'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'midbrain tectum', def: 'The midbrain’s roof: 4 colliculi in 2 pairs — the superior pair for visual reflexes, the inferior pair for the auditory relay — with the aqueduct just below.' },
        { term: 'cerebral aqueduct', def: 'The aqueduct of Sylvius: the narrow channel between tectum and tegmentum joining the 3rd ventricle to the 4th, with the III and IV nuclei seated ventral to it.' },
        { term: 'substantia nigra', def: 'The midbrain’s dark pigmented band between tegmentum and crus; dopaminergic in its compact layer, and its failure is priced at about 80% cell loss before parkinsonism follows.' },
        { term: 'pyramidal decussation', def: 'The great crossing at the medulla’s lower end: 75 to 90% of the pyramids’ fibers swap sides — the lesson pins 85%; the uncrossed 15% runs on as the anterior corticospinal tract.' },
        { term: 'medullary pyramids', def: 'The ventral pair flanking the anterior median fissure, each about 1 million corticospinal fibers — about 2 million in the pair, gathered to cross.' },
        { term: 'inferior olive', def: 'The bulge over the inferior olivary nucleus, folded into a crenated C; its fibers swing across the midline to the cerebellum, pairing the level with the movement circuits.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'pons transverse fibers', def: 'The pontine nuclei’s fibers curving sideways into the middle cerebellar peduncle — the bulge’s own cargo and the cerebellum’s great input road.' },
        { term: 'fourth ventricle', def: 'The CSF space between pons, medulla and cerebellum; its floor is the nuclei’s map, with the facial colliculus in the pons’ half and the trigones in the medulla’s.' },
        { term: 'cranial-nerve nuclei columns', def: 'The floor’s organisation: a motor column hugging the midline, a sensory column lateral, an autonomic column between — read against the floor of the CSF space at each level.' },
        { term: 'facial colliculus', def: 'The pons’ floor bump: the facial fibers’ loop over the abducens nucleus — why a lower floor lesion pairs an outward-gaze palsy with a facial palsy.' },
        { term: 'nucleus ambiguus', def: 'The medulla’s deeper motor pool for the larynx, pharynx and palate; its failure is dysphagia and hoarseness — the spoken sign of the lateral medullary receipt.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The census closes and the map reads: 3 levels stepped down the stalk, 10 exits priced at their surfaces, the nuclei seated by the floor of the CSF space, the pyramids counted and crossed at 85%, the nigra’s dark band carrying the 80% law, and the trochlear nerve crossing where every other nerve runs straight. The next lesson steps out of the stalk and onto the hemisphere’s surface with lesson 6.3, The Language Areas’ Honesty: Broca’s and Wernicke’s areas priced by what their loss costs, the arcuate fasciculus joining them, and the dominance census that explains why the left hemisphere speaks for most of us. When it asks which area says and which hears, the answer will be priced in exactly the level-and-sign language you have just drilled.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the levels named',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the CN census by level and name every nerve at its level.',
              solution: [
                'Setup: the census closes as a sum, so build it level by level.',
                'Now the midbrain: 2 exits — III ventral and IV dorsal, the only dorsal exit.',
                'So the pons: 4 exits — V lateral at mid-pons, VI between pons and pyramid, VII and VIII lateral at the junction.',
                'Check the medulla: 4 exits — IX and X lateral to the olive, XI behind them, XII between pyramid and olive.',
                'Check the sum: 2 + 4 + 4 = 10, with I and II priced to the forebrain.',
                'Hence the census reads 2 + 4 + 4 = 10 — midbrain III and IV, pons V to VIII, medulla IX to XII.',
              ],
              answer: 'Midbrain 2 (III, IV), pons 4 (V, VI, VII, VIII), medulla 4 (IX, X, XI, XII) — 2 + 4 + 4 = 10, with I and II staying with the forebrain.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The CN census ladder: 2 + 4 + 4 = 10, level by level with the forebrain pair aside.',
                  svg: anat62Sol1({ aria: 'the cranial nerve census ladder with midbrain 2 exits, pons 4 exits and medulla 4 exits summing to 10' }),
                },
              ],
            },
            {
              q: 'Name the tectum’s colliculi and the job of each pair.',
              solution: [
                'Setup: the tectum is the midbrain’s roof, so split it into pairs first.',
                'Now the superior pair: they serve visual reflexes — the turn of head and eyes toward a sudden sight.',
                'So the inferior pair: they serve the auditory relay, the last station before sound climbs to the thalamus.',
                'Check the count: 2 pairs make 4 colliculi, all dorsal to the aqueduct.',
                'Hence the tectum carries 4 colliculi — the superior pair for visual reflexes, the inferior pair for hearing’s relay.',
              ],
              answer: '4 colliculi in 2 pairs: the superior pair for visual reflexes, the inferior pair for the auditory relay.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'State the rule of thumb and apply it to the midbrain’s nuclei.',
              solution: [
                'Setup: the rule organises every nucleus, so state it once and seat two nuclei by it.',
                'Now the rule: the nuclei sit near the floor of the CSF space at their level.',
                'So the midbrain’s space is the aqueduct, and both III and IV sit ventral to it.',
                'Check the heights: III seats at the superior colliculus level, IV at the inferior colliculus level — the same floor, two heights.',
                'Hence the rule seats III and IV ventral to the aqueduct, one at each colliculus height.',
              ],
              answer: 'The nuclei sit near the floor of the CSF space; in the midbrain that floor is the aqueduct, with III at the superior colliculus and IV at the inferior colliculus.',
            },
            {
              q: 'Name the pons’ exits at the pontomedullary junction and give each one’s position.',
              solution: [
                'Setup: the junction carries 3 of the pons’ 4 exits, so order them medial to lateral.',
                'Now the most medial: VI leaves between pons and pyramid — the junction’s midline nerve.',
                'So the lateral pair: VII and VIII leave lateral at the junction, VII medial to VIII.',
                'Check the fourth: V leaves separately, lateral at mid-pons, above the junction.',
                'Hence VI is medial between pons and pyramid, VII and VIII lateral with VII medial to VIII, and V stands alone at mid-pons.',
              ],
              answer: 'VI between pons and pyramid; VII and VIII lateral at the junction, VII medial to VIII; V lateral at mid-pons above them.',
            },
            {
              q: 'Name the medulla’s ventral pair and say what each carries or overlies.',
              solution: [
                'Setup: the medulla’s ventral face carries 2 named bulges, so take them in order.',
                'Now the medial bulge: the pyramid, carrying the corticospinal fibers — about 1 million a side.',
                'So the lateral bulge: the olive, overlying the inferior olivary nucleus folded into a crenated C.',
                'Check the doorway between: XII leaves as rootlets between pyramid and olive — the gap the 2 bulges mark.',
                'Hence the pyramid carries the motor line and the olive serves the cerebellum, with XII exiting between them.',
              ],
              answer: 'The pyramid (the corticospinal fibers, about 1 million each) and the olive (the crenated inferior olivary nucleus); XII exits between them.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Work the pyramid census: how many fibers does each pyramid carry, how many cross, and how many stay?',
              solution: [
                'Setup: the census has 3 numbers — per pyramid, the crossing share, the uncrossed remainder — so fix them in order.',
                'Now the count: each pyramid carries about 1 million fibers, so the pair carries about 2 million.',
                'So the share: Last’s live range is 75 to 90% crossing, pinned at the teaching figure of 85%.',
                'Check the arithmetic: $2{,}000{,}000 \\times 0.85 = 1{,}700{,}000$ — about 1.7 million fibers cross.',
                'Check the remainder: $2{,}000{,}000 - 1{,}700{,}000 = 300{,}000$ — about 0.3 million stay uncrossed as the anterior corticospinal tract.',
                'Hence each pyramid carries about 1 million fibers; about 1.7 million cross and about 0.3 million stay.',
              ],
              answer: 'About 1 million fibers each (2 million in the pair); about 1.7 million cross at 85%, leaving about 0.3 million uncrossed as the anterior corticospinal tract.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The pyramid census split: 85% cross as 1.7 million fibers, 15% stay as 0.3 million.',
                  svg: anat62Sol2({ aria: 'the pyramid census split bar with 85 percent crossing as 1.7 million fibers and 15 percent staying as 0.3 million' }),
                },
              ],
            },
            {
              q: 'Walk the trochlear uniqueness: where does IV exit, and why is its palsy contralateral?',
              solution: [
                'Setup: IV breaks 2 rules at once — the exit and the crossing — so take them in order.',
                'Now the exit: IV is the only cranial nerve to leave dorsally, just below the inferior colliculus.',
                'So the crossing: its fibers decussate completely in the superior medullary velum before they emerge.',
                'Check the consequence: the nucleus on one side serves the superior oblique of the other eye, so the weak eye names the opposite nucleus.',
                'Hence IV exits dorsally below the inferior colliculus and its palsy is contralateral — exit and crossing are one law.',
              ],
              answer: 'The only dorsal exit, below the inferior colliculus; the complete velum decussation makes the palsy contralateral.',
            },
            {
              q: 'Seat the medulla’s floor nuclei: which nucleus sits under which bump?',
              solution: [
                'Setup: the floor’s bumps are the nuclei’s addresses, so walk the floor from midline outward.',
                'Now the midline bump: the hypoglossal trigone, with the hypoglossal nucleus beneath it.',
                'So the lateral bump: the vagal trigone, over the dorsal vagal nucleus — the parasympathetic seat.',
                'Check lateral still: the nucleus solitarius lies lateral to the dorsal vagal nucleus, receiving taste and visceral news.',
                'Check the pons’ half: the facial colliculus there is the facial loop over the abducens nucleus.',
                'Hence hypoglossal under the midline trigone, dorsal vagal under the lateral trigone, solitarius lateral to it.',
              ],
              answer: 'Hypoglossal nucleus under the midline hypoglossal trigone; dorsal vagal under the lateral vagal trigone; solitarius lateral to the dorsal vagal nucleus.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The floor map in mini: the trigones and the loop seated on the floor of the CSF space.',
                  svg: anat62Sol3({ aria: 'miniature fourth ventricle floor map with facial colliculus, hypoglossal trigone, vagal trigone and solitarius labelled' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Place the pons’ trigeminal and gaze nuclei: where does each sit?',
              solution: [
                'Setup: the pons’ nuclei obey the rule of thumb, so seat each by the floor and the height.',
                'Now the upper pons: the motor V nucleus — the masticatory motor pool — with the main sensory V nucleus lateral to it.',
                'So the lower pons: the abducens nucleus just under the ventricle’s floor.',
                'Check the deeper seat: the facial nucleus lies deeper and further from the midline, its fibers looping over the abducens to make the colliculus.',
                'Hence motor V and main sensory V in the upper pons, abducens under the lower floor, facial deeper behind the loop.',
              ],
              answer: 'Motor V (the masticatory pool) in the upper pons with main sensory V lateral; abducens in the lower pons just under the floor; facial deeper and further from the midline, looping over.',
            },
            {
              q: 'Price Weber’s syndrome in one line: why does a midbrain lesion give an ipsilateral III palsy with a contralateral hemiplegia?',
              solution: [
                'Setup: the receipt has 2 signs on opposite sides, so separate the fibers each sign prices.',
                'Now the eye: III leaves ventrally from the medial crus, so a lesion there cuts the nerve on its own side.',
                'So the body: the crus carries corticospinal fibers above the pyramidal decussation — they have not yet crossed.',
                'Check the flip: because the fibers will cross below the midbrain, the weakness falls on the opposite side.',
                'Hence an ipsilateral III palsy with a contralateral hemiplegia — the levels explain the crossings.',
              ],
              answer: 'III is cut at its exit on the lesion’s side; the corticospinal fibers beside it have yet to cross, so the body’s weakness falls contralaterally.',
            },
            {
              q: 'Name the nucleus ambiguus’ pool and the sign its failure speaks.',
              solution: [
                'Setup: the ambiguus is the medulla’s deeper motor pool, so name what it drives first.',
                'Now the pool: the larynx, pharynx and palate — the muscles that swallow and phonate.',
                'So the sign: when its supply fails, swallowing fails and the voice falls — dysphagia and hoarseness.',
                'Check the receipt: those spoken signs belong to the lateral medullary (Wallenberg) syndrome, whose full receipt 6.4 owns.',
                'Hence the ambiguus drives the larynx, pharynx and palate, and its failure speaks as dysphagia and hoarseness.',
              ],
              answer: 'The larynx, pharynx and palate motor pool; its failure is dysphagia and hoarseness — the Wallenberg receipt’s spoken sign.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the whole register in one drill: for each level, give the exits, their positions and the nuclei’s seats.',
              solution: [
                'Setup: the drill reads the map downward, so take the levels in order.',
                'Now the midbrain: III ventral from the medial crus and IV dorsal below the inferior colliculus; both nuclei ventral to the aqueduct at their colliculus heights.',
                'So the pons: V lateral at mid-pons, VI between pons and pyramid, VII and VIII lateral at the junction; motor V upper, main sensory V beside it, abducens under the lower floor, facial deeper.',
                'Check the medulla: IX and X lateral to the olive, XI behind, XII between pyramid and olive; hypoglossal and dorsal vagal under their trigones, solitarius lateral, ambiguus deeper.',
                'Check the closure: the census sums to 10, with I and II priced to the forebrain.',
                'Hence the register reads 2, then 4, then 4 — every exit with its position and every nucleus with its floor seat.',
              ],
              answer: 'Midbrain 2 (III ventral, IV dorsal), pons 4 (V, VI, VII, VIII as positioned), medulla 4 (IX to XII as positioned) — nuclei seated by the floor, census closed at 10.',
            },
            {
              q: 'Trace the dorsal columns to the medulla: what do the tubercles mark, and what changes there?',
              solution: [
                'Setup: lesson 6.1’s dorsal columns end at a relay, so follow them upward.',
                'Now the arrival: the gracile and cuneate fibers climb the cord and synapse in the medulla’s tubercles — the columns’ first relay.',
                'So the change: from the nuclei gracilis and cuneatus, the second-order fibers cross and climb to the thalamus.',
                'Check the price: because the relay sits in the medulla, a cord lesion prices its dorsal-column loss on the same side, as the hemisection receipt showed.',
                'Hence the tubercles mark the first relay, where the ascending story changes trains and crosses.',
              ],
              answer: 'The gracile and cuneate tubercles are the dorsal columns’ first relay; there the fibers synapse, cross and climb — so cord-level loss stays ipsilateral.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a 3-step drill route across the brainstem that recovers every level; justify each step by a census.',
              solution: [
                'Setup: the route must re-derive the register, not recite it, so each step must close a count.',
                'Now step 1, the levels: name the 3 levels in order — midbrain, pons, medulla — because every exit belongs to 1 level.',
                'So step 2, the exits: take each level’s exits in order — 2, then 4, then 4 — until the sum closes at 10 with I and II aside; a missed nerve breaks the sum and is caught at once.',
                'Check step 3, the seats: sit each exit’s nucleus by the floor of the CSF space — the aqueduct’s side above, the ventricle’s floor below — and price the through-lines beside them.',
                'Hence levels, then exits, then seats: a 3-step route that audits itself, because every step ends in a count that must close.',
              ],
              answer: 'Name the 3 levels, take the exits until 2 + 4 + 4 closes at 10, then seat every nucleus by the floor — a self-auditing route through the register.',
            },
            {
              q: 'Audit the crossings: list the crossings that price the levels and say what each one flips.',
              solution: [
                'Setup: the brainstem prices signs through crossings, so gather them at their addresses.',
                'Now the motor crossing: the pyramidal decussation at the medulla’s lower end — 85% of the pyramids’ fibers swap sides, so motor signs flip there.',
                'So the sensory crossing: the dorsal columns’ second-order fibers cross just above, after the tubercles’ first relay — so a cord lesion prices sensory loss on its own side, and a lesion above the relay prices the opposite side.',
                'Check the nerve crossing: IV decussates completely in the velum, so a trochlear palsy points to the opposite nucleus — the only cranial-nerve sign that flips.',
                'Check the rule they share: ask first whether the lesion sits above or below each crossing; the answer fixes the sign’s side.',
                'Hence 3 crossings price the register — pyramidal, sensory and trochlear — and each flips its sign at its own address.',
              ],
              answer: 'The pyramidal decussation (motor signs flip), the dorsal-column relay’s crossing just above it, and the trochlear’s velum decussation — each flips its sign at its own address.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the exchange, 5 items',
      items: [
        {
          q: 'The brainstem hosts how many of the 12 cranial nerves?',
          options: [
            'every one of the twelve',
            '10 — III to XII',
            'the motor half only',
            'all but the optic nerve',
            '2 — the midbrain’s pair',
          ],
          answer: 1,
          explain:
            'The exchange hosts 10 — III to XII, counted 2 + 4 + 4: option (b). Why the wrong options fail: (a) counts the forebrain nerves in — I and II plug into the cerebrum, never into the stalk; (c) drops the sensory nerves the census owns; (d) invents a census no level table carries — II is not the only forebrain nerve, I goes with it; (e) names only the midbrain’s pair. Only (b) closes the census at 2 + 4 + 4 = 10.',
        },
        {
          q: 'The trochlear nerve (IV) is unique because it:',
          options: [
            'exits ventrally beside the oculomotor nerve',
            'lacks a nucleus inside the brainstem',
            'is the only cranial nerve to exit dorsally — and it decussates',
            'runs with the vestibulocochlear nerve at the junction',
            'supplies the lateral rectus muscle',
          ],
          answer: 2,
          explain:
            'IV is the only cranial nerve to leave dorsally, just below the inferior colliculus, and its fibers decussate completely in the superior medullary velum: option (c). Why the wrong options fail: (a) describes III’s ventral exit from the medial crus; (b) is false — the trochlear nucleus sits ventral to the aqueduct at the inferior colliculus level; (d) describes VII and VIII’s lateral exits at the pontomedullary junction; (e) names VI’s muscle, the lateral rectus. Only (c) states the unique-trochlear law whose palsy is priced contralaterally.',
        },
        {
          q: 'At the pontomedullary junction, the exits are:',
          options: [
            'III and IV, both ventral',
            'IX, X and XI, lateral to the olive',
            'V alone, lateral at mid-pons',
            'VI between pons and pyramid, with VII and VIII lateral',
            'XII as rootlets between pyramid and olive',
          ],
          answer: 3,
          explain:
            'The junction carries VI — the most medial, leaving between pons and pyramid — and the VII and VIII pair lateral, VII medial to VIII: option (d). Why the wrong options fail: (a) names the midbrain’s pair; (b) names the medulla’s exits behind the olive; (c) is V’s address — lateral at mid-pons, above the junction; (e) is XII’s medullary doorway. Only (d) reads the junction’s register in the right order, medial to lateral.',
        },
        {
          q: 'Each medullary pyramid carries about:',
          options: [
            'a hundred thousand fibers',
            'ten thousand fibers',
            '2 million fibers — the whole pair’s complement',
            '1 million fibers, so the pair carries about 2 million',
            '85% of the cord’s fibers',
          ],
          answer: 3,
          explain:
            'Each pyramid carries about 1 million corticospinal fibers, so the pair carries about 2 million: option (d). Why the wrong options fail: (a) and (b) undersell the count badly; (c) prices the pair, not the single pyramid; (e) confuses the crossing share with the fiber count — 85% is the share that crosses at the decussation, about 1.7 million of the pair’s 2 million. Only (d) prices the pyramid and the pair together.',
        },
        {
          q: 'Parkinsonism follows when the substantia nigra loses about:',
          options: [
            'a fifth of its cells',
            'about a third of its dopaminergic cells',
            'half of its pigment',
            'about two thirds of its neurons',
            '80% of its dopaminergic cells',
          ],
          answer: 4,
          explain:
            'The pinned law prices the nigra’s failure at about 80% of its dopaminergic cells lost before parkinsonism follows: option (e). Why the wrong options fail: (a), (b) and (d) price the failure too cheap — smaller losses are compensated and stay silent; (c) confuses the pigment with the chemistry — the dark pigment is only the shadow of the dopaminergic cells counted. Only (e) carries the number the law pins: 80% dopaminergic loss, parkinsonism.',
        },
      ],
    },
  ],
}
