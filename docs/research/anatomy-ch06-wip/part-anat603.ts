import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 6.3 · The Language Areas’ Honesty — seat anat603
   Vivid palette + svg helpers, all prefixed anat63 (collision-safe).
   The cortex’s clinical register: the language map, the aphasia grid,
   every area pinned by Brodmann number and every lesion priced.
   ================================================================ */

const anat63PAL = {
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

const anat63FONT = 'system-ui, sans-serif'

function anat63Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat63FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat63PAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat63Txt(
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
  const fill = opts.fill ?? anat63PAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat63Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat63Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat63Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat63Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat63Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat63Rrect(x, y - 15, wBox, 22, 11, anat63PAL.tintB, color, 1.4) +
    anat63Txt(x + wBox / 2, y, s, { size: 11.5, fill: anat63PAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat63Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the fluency × comprehension grid: 2 questions, 4 classic cells', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Txt(310, 66, 'comprehension INTACT', { size: 12, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(590, 66, 'comprehension LOST', { size: 12, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(140, 190, 'fluent', { size: 12, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Txt(140, 380, 'laboured', { size: 12, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Rrect(150, 100, 280, 170, 10, anat63PAL.tintA, anat63PAL.accent, 2.2))
  p.push(anat63Txt(290, 140, 'conduction aphasia', { size: 13, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(290, 164, 'fluent · comprehends', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(290, 182, 'repetition LOST alone', { size: 10.5, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(290, 204, 'the arcuate cut · the key row', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Rrect(450, 100, 280, 170, 10, anat63PAL.tintB, anat63PAL.warn, 2.2))
  p.push(anat63Txt(590, 140, 'Wernicke (receptive) aphasia', { size: 13, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(590, 164, 'fluent but empty · jargon', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 182, 'comprehension lost · unaware', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 204, 'BA 22 · repetition impaired', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Rrect(150, 290, 280, 170, 10, anat63PAL.tintB, anat63PAL.structure, 2.2))
  p.push(anat63Txt(290, 330, 'Broca (expressive) aphasia', { size: 13, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Txt(290, 354, 'laboured · telegraphic', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(290, 372, 'comprehends · frustrated', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(290, 394, 'BA 44 + 45 · repetition impaired', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Rrect(450, 290, 280, 170, 10, anat63PAL.tintB, anat63PAL.conn, 2.2))
  p.push(anat63Txt(590, 330, 'global aphasia', { size: 13, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(590, 354, 'fluency lost · comprehension lost', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 376, 'the whole map · the big vessel', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 394, 'repetition impaired with both', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(410, 500, 'repetition is the third axis: impaired in 3 cells, lost ALONE in conduction', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(410, 524, 'ask fluency, ask comprehension, then ask the patient to repeat', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Fig2(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the dominant hemisphere · lateral surface: the 2 maps and the arc between them', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(
    `<path d="M 150 470 C 90 430 70 340 95 260 C 115 180 170 110 260 85 C 350 60 470 60 560 90 C 660 120 720 190 735 280 C 745 350 720 420 660 460 C 600 500 500 510 430 500 C 400 495 380 480 350 480 C 300 480 220 500 150 470 Z" fill="${anat63PAL.tintB}" stroke="${anat63PAL.structure}" stroke-width="2.4"/>`,
  )
  p.push(anat63Line(190, 370, 630, 265, anat63PAL.teal, 1.8, '7 6'))
  p.push(anat63Txt(480, 340, 'sylvian fissure', { size: 10.5, fill: anat63PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat63Txt(200, 150, 'frontal lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(480, 170, 'parietal lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(420, 452, 'temporal lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(665, 385, 'occipital lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(
    `<path d="M 590 230 C 540 130 360 100 300 200 C 270 250 252 300 250 340" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.6"/>`,
  )
  p.push(`<polygon points="250,352 243,334 259,334" fill="${anat63PAL.structure}"/>`)
  p.push(anat63Txt(420, 92, 'arcuate fasciculus', { size: 12.5, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Dot(250, 345, 8, anat63PAL.accent, anat63PAL.white))
  p.push(anat63Line(250, 353, 175, 455, anat63PAL.accent, 1.4))
  p.push(anat63Txt(95, 472, 'BA 44 + 45', { size: 13, fill: anat63PAL.accent, bold: true }))
  p.push(anat63Txt(95, 490, 'inferior frontal gyrus', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Txt(95, 506, 'articulation planning', { size: 10.5, fill: anat63PAL.tealInk }))
  p.push(anat63Dot(590, 240, 8, anat63PAL.teal, anat63PAL.white))
  p.push(anat63Line(598, 246, 655, 250, anat63PAL.teal, 1.4))
  p.push(anat63Txt(660, 254, 'BA 22', { size: 13, fill: anat63PAL.tealInk, bold: true }))
  p.push(anat63Txt(660, 272, 'posterior superior', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Txt(660, 288, 'temporal gyrus', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Txt(660, 306, 'comprehension map', { size: 10.5, fill: anat63PAL.tealInk }))
  p.push(anat63Txt(410, 540, 'the dorsal stream: the word store feeding the motor speech map around the fissure', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Fig3(o: { aria: string }): string {
  const W = 820
  const H = 360
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the word repetition circuit: ear → BA 22 → arcuate → BA 44/45 → mouth', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(90, 150, 120, 54, 10, anat63PAL.paper, anat63PAL.teal, 2))
  p.push(anat63Txt(150, 183, 'EAR', { size: 13, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(280, 150, 120, 54, 10, anat63PAL.tintA, anat63PAL.teal, 2))
  p.push(anat63Txt(340, 183, 'BA 22', { size: 13, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(490, 150, 120, 54, 10, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(550, 183, 'BA 44/45', { size: 13, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(680, 150, 110, 54, 10, anat63PAL.paper, anat63PAL.conn, 2))
  p.push(anat63Txt(735, 183, 'MOUTH', { size: 13, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Arrow(212, 177, 276, 177, anat63PAL.teal, 2.2))
  p.push(
    `<path d="M 402 158 C 425 92 465 92 486 150" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.4"/>`,
  )
  p.push(anat63Arrow(486, 150, 490, 172, anat63PAL.structure, 2.2))
  p.push(anat63Txt(445, 82, 'arcuate fasciculus', { size: 12, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Line(433, 96, 457, 120, anat63PAL.warn, 3))
  p.push(anat63Line(457, 96, 433, 120, anat63PAL.warn, 3))
  p.push(anat63Txt(445, 68, 'the conduction cut', { size: 11.5, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(620, 112, 'repetition alone LOST', { size: 11, fill: anat63PAL.warn, anchor: 'start', bold: true }))
  p.push(anat63Txt(150, 230, 'sound in', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(340, 230, 'comprehension map', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(550, 230, 'articulation map', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(735, 230, 'speech out', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(410, 320, 'fluency and comprehension survive: repetition alone falls', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Fig4(o: { aria: string }): string {
  const W = 820
  const H = 430
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the dominance bar: about 95% left, about 5% atypical', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(120, 100, 570, 70, 8, anat63PAL.structure, anat63PAL.ink, 1.6))
  p.push(anat63Txt(405, 141, 'left dominant · about 95%', { size: 14, fill: anat63PAL.white, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(120, 210, 30, 70, 8, anat63PAL.accent, anat63PAL.ink, 1.6))
  p.push(anat63Txt(162, 245, 'atypical · about 5%', { size: 13, fill: anat63PAL.accent, bold: true }))
  p.push(anat63Txt(162, 264, 'right dominant or bilaterally shared', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Line(120, 310, 690, 310, anat63PAL.conn, 1.4))
  p.push(anat63Line(120, 304, 120, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(270, 304, 270, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(420, 304, 420, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(570, 304, 570, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(690, 304, 690, 316, anat63PAL.conn, 1.4))
  p.push(anat63Txt(120, 334, '0', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(270, 334, '25', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(420, 334, '50', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(570, 334, '75', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(690, 334, '95', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(405, 366, 'of every 100 people: about 95 left dominant · about 5 atypical (right or shared)', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(405, 390, 'the right hemisphere’s own register: prosody and the pragmatic layer', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(405, 410, 'the Wada test prices dominance before elective cortical surgery', { size: 11, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Sol1(o: { aria: string }): string {
  const W = 560
  const H = 430
  const p: string[] = []
  p.push(anat63Txt(280, 24, 'the 2 × 2 grid mini', { size: 13, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Txt(210, 58, 'comprehension intact', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(430, 58, 'comprehension lost', { size: 10.5, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(92, 112, 'fluent', { size: 11, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Txt(92, 262, 'laboured', { size: 11, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Rrect(100, 90, 210, 120, 8, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(205, 130, 'conduction aphasia', { size: 12, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(205, 152, 'repetition LOST', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(330, 90, 210, 120, 8, anat63PAL.tintB, anat63PAL.warn, 2))
  p.push(anat63Txt(435, 130, 'Wernicke (receptive)', { size: 12, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(435, 152, 'fluent but empty', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(100, 240, 210, 120, 8, anat63PAL.tintB, anat63PAL.structure, 2))
  p.push(anat63Txt(205, 280, 'Broca (expressive)', { size: 12, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Txt(205, 302, 'comprehends', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(330, 240, 210, 120, 8, anat63PAL.tintB, anat63PAL.conn, 2))
  p.push(anat63Txt(435, 280, 'global aphasia', { size: 12, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(435, 302, 'both lost', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(280, 396, '2 questions, 4 cells: repetition is the tiebreaker', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Sol2(o: { aria: string }): string {
  const W = 560
  const H = 380
  const p: string[] = []
  p.push(anat63Txt(280, 24, 'the arc: BA 22 to BA 44/45 around the fissure', { size: 13, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(
    `<path d="M 180 255 C 220 120 340 120 380 255" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.4"/>`,
  )
  p.push(`<polygon points="380,267 372,248 389,249" fill="${anat63PAL.structure}"/>`)
  p.push(anat63Txt(280, 108, 'arcuate fasciculus', { size: 12, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(60, 250, 120, 50, 8, anat63PAL.tintA, anat63PAL.teal, 2))
  p.push(anat63Txt(120, 272, 'BA 22', { size: 12.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(120, 290, 'comprehension', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(380, 250, 130, 50, 8, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(445, 272, 'BA 44/45', { size: 12.5, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(445, 290, 'articulation', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Line(120, 310, 510, 310, anat63PAL.teal, 1.6, '7 6'))
  p.push(anat63Txt(315, 332, 'sylvian fissure', { size: 10.5, fill: anat63PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat63Txt(280, 364, 'the dorsal stream arches around the fissure', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Sol3(o: { aria: string }): string {
  const W = 600
  const H = 330
  const p: string[] = []
  p.push(anat63Txt(300, 24, 'the repetition strip with the cut in the arc', { size: 13, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(30, 140, 95, 46, 8, anat63PAL.paper, anat63PAL.teal, 2))
  p.push(anat63Txt(78, 168, 'EAR', { size: 12, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(155, 140, 105, 46, 8, anat63PAL.tintA, anat63PAL.teal, 2))
  p.push(anat63Txt(208, 168, 'BA 22', { size: 12, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(345, 140, 115, 46, 8, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(403, 168, 'BA 44/45', { size: 12, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(490, 140, 85, 46, 8, anat63PAL.paper, anat63PAL.conn, 2))
  p.push(anat63Txt(533, 168, 'MOUTH', { size: 12, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Arrow(127, 163, 153, 163, anat63PAL.teal, 2))
  p.push(
    `<path d="M 262 146 C 295 82 320 82 346 138" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.2"/>`,
  )
  p.push(anat63Arrow(346, 138, 350, 166, anat63PAL.structure, 2))
  p.push(anat63Txt(307, 70, 'the conduction cut', { size: 11, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Line(295, 98, 319, 122, anat63PAL.warn, 3))
  p.push(anat63Line(319, 98, 295, 122, anat63PAL.warn, 3))
  p.push(anat63Txt(78, 210, 'sound in', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(208, 210, 'word store', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(403, 210, 'articulation map', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(533, 210, 'speech out', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(300, 290, 'fluency and comprehension survive: repetition alone falls', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat603: Lesson = {
  id: 'anat-the-language-areas-honesty',
  number: '6.3',
  title: 'The Language Areas’ Honesty',
  concepts: [
    'Broca’s area',
    'Wernicke’s area',
    'arcuate fasciculus',
    'Brodmann areas',
    'dominant hemisphere',
    'expressive aphasia',
    'receptive aphasia',
    'conduction aphasia',
  ],
  objectives: [
    'Place the language map on the dominant hemisphere and price the 95% left-dominant split with its 5% atypical remainder.',
    'Pin Broca’s area — BA 44 + 45 in the inferior frontal gyrus — to expressive aphasia’s non-fluent, comprehension-intact register.',
    'Pin Wernicke’s area — BA 22 in the posterior superior temporal gyrus — to receptive aphasia’s fluent, comprehension-lost register.',
    'Trace the arcuate fasciculus from BA 22 to BA 44/45 and derive conduction aphasia as the disconnection receipt: repetition alone lost.',
    'Run the aphasia table at the bedside — fluency, comprehension, repetition — and separate aphasia from dysarthria.',
  ],
  prerequisites: ['anat-the-brainstems-levels-named'],
  blocks: [
    {
      kind: 'para',
      text:
        'The chapter has already wired the cord (6.1) and named the brainstem (6.2); this lesson climbs to the cortex’s own clinical register — the language map, the exam’s favourite localisation and the ward’s most dramatic one. Language is lateralised: it does not live evenly in both hemispheres but concentrates in one, the dominant hemisphere, and in about 95% of people that hemisphere is the left. That single percentage organises everything that follows — which Brodmann areas to pin, which gyrus to name, which stroke silences which sentence — and it states the first honest question of any cortical map: not merely where a function sits, but in whom.',
    },
    {
      kind: 'para',
      text:
        'A map earns the word honest when its legend can be checked against the ground, and the language map’s legend is 3 questions asked at the bedside: is speech fluent, does the patient comprehend, does repetition survive? Ask them in order and every cortical lesion prints a readable receipt — a named aphasia with a named area. This lesson drills that receipt until the grid reads itself: Broca’s area pinned by Brodmann number, Wernicke’s area pinned likewise, the arcuate fasciculus priced as the road between them, and the four classic registers seated on one 2 × 2 grid with repetition as the tiebreaker. The prerequisite is lesson 6.2, The Brainstem’s Levels Named — the levels are behind you now; the cortex is ahead.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the dominant hemisphere',
      text:
        '*The dominant hemisphere* is said to be the hemisphere that carries the language maps — Broca’s area and Wernicke’s area among them — and it is the left hemisphere in about 95% of people. Thus, $\\text{dominant} = \\text{left}$ in about 19 of every 20 people, and the remaining share — about 5% — is right-dominant or bilaterally shared. Dominance is a property of the person, not of the hemisphere: the same gyrus that plans speech in one patient is silent spare cortex in another.',
    },
    {
      kind: 'para',
      text: 'For example, the lateralisation shows itself at every turn of ordinary practice:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'a stroke on the left prices the language maps in about 95% of patients, while the mirror stroke on the right usually leaves them intact',
        'a Wernicke-region lesion in the dominant temporal lobe empties speech that still flows, because the store that would catch the emptiness is the store that is down',
        'a Broca-region lesion in the dominant frontal lobe labours the sentence without touching the thought behind it',
        'the same operations on the right price prosody and the pragmatic layer instead — the right hemisphere’s own register, surveyed later in this lesson',
      ],
    },
    { kind: 'heading', text: 'One grid, four cells — the lesson’s spine' },
    {
      kind: 'para',
      text:
        'The spine of this lesson is one grid. Take the 2 bedside questions — is the speech fluent, and does the patient comprehend — and cross them: 2 × 2 gives 4 cells, and the four classic aphasia registers seat themselves, one per cell. Fluent speech with comprehension intact and repetition lost is conduction aphasia; fluent speech with comprehension lost is Wernicke’s receptive aphasia; laboured, effortful speech with comprehension intact is Broca’s expressive aphasia; and when fluency and comprehension fail together the grid reads global aphasia — the whole map down, usually the big vessel’s territory. Repetition is the third axis, the tiebreaker the 2 questions alone cannot show: it is impaired in 3 of the 4 registers and lost ALONE in exactly 1 — conduction — because only there does the lesion sit in the road between the maps rather than in a map. Figure 1 lays the grid out; the sections that follow populate it area by area.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 1 · The fluency × comprehension grid with its four classic cells — conduction, Wernicke, Broca and global — and repetition as the third axis, lost ALONE only in conduction.',
      svg: anat63Fig1({ aria: 'the fluency by comprehension grid with the four classic aphasia cells and repetition as the third axis' }),
    },
    {
      kind: 'para',
      text:
        'The script deserves practice, because the grid is only as good as the questions that feed it. Ask for a sentence, not a word: "tell me what you had for breakfast" forces grammar into the open, and the telegraphic pattern declares itself in one answer. Ask for repetition with a sentence that carries no context to lean on — "the blue door swung shut" — because repetition fails most cleanly when the sentence cannot be paraphrased from guesswork. Ask for comprehension twice: once by instruction ("point to the window"), once by meaning ("does that sentence make sense?"), because the receptive patient may nod along to rhythm while missing every word. And watch awareness throughout: frustration is the expressive register’s signature, calm fluency the receptive one’s. 3 questions, asked in that order, fill the grid before the scanner has finished booting.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two questions run the whole grid',
      text:
        'The grid’s power is compression. Hear "fluent but empty" and you are already in the comprehension-lost column; hear "laboured but aware" and you are in the fluent-no column’s neighbour with comprehension intact. Repetition then splits the one cell the 2 questions cannot separate: a patient who converses well but cannot repeat a sentence has a road lesion — the arcuate fasciculus — not a map lesion. No register demands more than the 3 questions, which is exactly why the table is guaranteed examination ground: it is a pure census, recitable in a breath and checkable at the bedside with no instrument beyond a conversation.',
    },
    { kind: 'heading', text: 'Broca’s area — the motor-speech map' },
    {
      kind: 'para',
      text:
        'Broca’s area is said to be Brodmann areas 44 and 45 taken together, in the inferior frontal gyrus of the dominant hemisphere — the frontal lobe’s lowest fold, just above the sylvian fissure and just ahead of the face’s motor strip. The numbering is Brodmann’s: the cortex’s postal codes, assigned by how the cells stack in each patch, and the exam cites them by number exactly as the last lessons cited tract levels in the cord — BA 44 and BA 45 here, BA 22 in Wernicke. Function is the point of the pin: this patch is the motor-speech map, the place where a sentence you have already thought is assembled into an articulation plan — the ordered programme of tongue, lip and larynx movements that turns intention into sound. Its lesion therefore does not delete thought; it deletes the plan’s execution. And one adjacency receipts itself at once: the strip that programmes speech borders the homunculus’ face-motor cortex, so a Broca-area lesion often drags a contralateral facial weakness along with the language failure — 2 deficits, 1 address.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — expressive (Broca) aphasia',
      text:
        '*Expressive (Broca) aphasia* is said to be the language syndrome of a dominant-hemisphere lesion of Broca’s area — Brodmann areas 44 and 45 in the inferior frontal gyrus — in which speech is non-fluent, laboured and telegraphic while comprehension remains intact and repetition is impaired. Thus, $\\text{fluent} = \\text{no}$, $\\text{comprehends} = \\text{yes}$, $\\text{repeats} = \\text{poorly}$ — the grid’s lower-left cell, priced at BA 44 + 45.',
    },
    {
      kind: 'para',
      text:
        'The bedside picture is easy to hear and hard to forget. Speech is non-fluent — laboured, effortful, telegraphic: content words struggle out ("water... walk... help"), the small connecting grammar falls away, and every sentence costs visible effort. Yet comprehension is intact: ask him to point at the cup and he does; give him a slightly absurd instruction and he catches it; he knows exactly what he wants to say and groans at his own errors, because the listener’s map is fine — only the output map is down. Repetition is impaired as well, and for a structural reason: the arcuate fasciculus lands inside the damaged region, so the copy path from Wernicke to Broca ends inside the lesion. The patient’s honesty is the register’s signature — he is aware, frustrated and correctable, in sharp contrast to the Wernicke patient who never notices anything is wrong.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Tan and the birth of the map',
      text:
        'Broca’s own patient could produce almost exactly 1 syllable — "tan" — yet understood everything said to him, and at post-mortem the lesion sat in the inferior frontal gyrus of the left hemisphere: the first honest proof that a piece of cortex could own a piece of language. Wernicke’s later patients proved the mirror image — fluent, empty speech with comprehension lost — and the 2 registers together built the map this lesson drills. Neither man had imaging; both had the census habit.',
    },
    { kind: 'heading', text: 'Wernicke’s area — the comprehension map' },
    {
      kind: 'para',
      text:
        'Wernicke’s area is said to be Brodmann area 22, in the posterior part of the superior temporal gyrus of the dominant hemisphere — the cortex that hears words and hands them to meaning. If Broca’s patch is the output map, Wernicke’s is the entry: the word-store’s front door, where heard and read language are unpacked into comprehension, and from which the store hands items up the dorsal stream to be spoken. The exam pins it by number and gyrus — BA 22, posterior superior temporal — and prices it by the same logic as Broca’s: destroy the map and the register that depends on it falls. The receipt is receptive aphasia, the mirror image of the expressive one at every axis the grid owns — fluency flips to yes, comprehension flips to no, and the awareness of error, which lived in this map, is lost with it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — receptive (Wernicke) aphasia',
      text:
        '*Receptive (Wernicke) aphasia* is said to be the language syndrome of a dominant-hemisphere lesion of Wernicke’s area — Brodmann area 22 in the posterior superior temporal gyrus — in which speech is fluent but empty of meaning while comprehension is lost, the patient is unaware of the deficit, and repetition is impaired. Thus, $\\text{fluent} = \\text{yes}$, $\\text{comprehends} = \\text{no}$, $\\text{repeats} = \\text{poorly}$ — the grid’s upper-right cell, priced at BA 22.',
    },
    {
      kind: 'para',
      text:
        'The bedside picture is the one that frightens families. Speech is fluent — embarrassingly fluent: rhythm, melody and grammar all intact — but empty. Words come out wrong or invented: jargon, neologisms, circumlocutions that circle a target they never strike. Comprehension is lost: the instruction the Broca patient follows perfectly never lands here, and the conversation is a one-way broadcast. Worst of all, the patient is unaware — the map that would detect his own errors is the map that is down, so he speaks confidently, fluently and emptily, and may look merely confused, or even psychiatric, to the untrained eye. Repetition is impaired, as in the expressive register: the copy path starts at this area’s threshold, so a lesion here damages both the store and the road out of it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Wernicke’s smug fluency',
      text:
        'Caution: fluent does not mean fine. The Wernicke patient’s smooth, confident, content-free speech reads as psychiatric confusion to the unwary, and the deficit hides from the patient himself — the error-detector is inside the lesion. On the ward this is the bed-side honesty this lesson’s title names: the expressive patient tells you the truth about his speech by his frustration; the receptive patient cannot. When a fluent, jargon-speaking patient arrives, test comprehension and repetition before you believe a word of the conversation.',
    },
    { kind: 'heading', text: 'The arcuate fasciculus — the bridge repetition owns' },
    {
      kind: 'para',
      text:
        'Between the 2 maps runs a road, and the road has a name: the arcuate fasciculus, the dorsal stream that arches around the sylvian fissure from Wernicke’s area — BA 22 — forward to Broca’s — BA 44/45 — in the dominant hemisphere. Its job is copying: the heard word leaves the word-store, rides the arc, and arrives at the articulation map as a plan to say it back. That single circuit is the whole anatomy of repetition — ear, BA 22, arcuate, BA 44/45, mouth — a 5-station chain whose middle station is pure connection. And because it is connection, its lesion prints the table’s strangest receipt: cut the road and both maps keep working, so speech stays fluent and comprehension stays intact, but the copy traffic fails alone. Repetition, tested by "repeat what I say", becomes the one bedside probe that localises a lesion to a fibre tract rather than a cortex.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 2 · The dominant hemisphere’s lateral surface: BA 44 + 45 pinned in the inferior frontal gyrus, BA 22 pinned in the posterior superior temporal gyrus, and the arcuate fasciculus arcing around the sylvian fissure between them.',
      svg: anat63Fig2({ aria: 'lateral surface of the dominant hemisphere with BA 44 and 45 and BA 22 pinned and the arcuate fasciculus arcing between them' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — conduction aphasia',
      text:
        '*Conduction aphasia* is said to be the disconnection syndrome of a lesion of the arcuate fasciculus — the dorsal stream joining BA 22 to BA 44/45 around the sylvian fissure — in which speech remains fluent, comprehension remains intact, and repetition alone is lost. Thus, $\\text{fluent} = \\text{yes}$, $\\text{comprehends} = \\text{yes}$, $\\text{repeats} = \\text{no}$ — the grid’s upper-left cell and the aphasia table’s key row: a wiring lesion, not a map lesion.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 3 · The word-repetition circuit as a strip — ear → BA 22 → arcuate → BA 44/45 → mouth — with the conduction cut drawn mid-arc: fluency and comprehension survive while repetition alone falls.',
      svg: anat63Fig3({ aria: 'the word repetition circuit strip with the conduction cut drawn mid arc' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Repetition is the cheapest localising tool on the ward',
      text:
        'Imaging localises a lesion beautifully, but the ward runs on questions, and repetition is the one question that separates map from road with no machine at all. A fluent patient who comprehends yet cannot repeat has a disconnection — the arcuate — before any scanner agrees; a patient who repeats well has both maps joined, and the lesion must sit elsewhere. The test costs 1 sentence and about 5 seconds, which is why the aphasia table keeps its repetition column even though the 2 classic axes are the exam staples: the third axis is the one the ward uses first.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'dominant hemisphere', def: 'The hemisphere carrying the language maps; left-sided in about 95% of people, with the remaining about 5% right-dominant or bilaterally shared.' },
        { term: 'Brodmann area', def: 'One of the numbered patches of Brodmann’s cytoarchitectonic map — the cortex’s postal codes, cited by number: BA 44 + 45 for Broca, BA 22 for Wernicke.' },
        { term: 'Broca’s area', def: 'Brodmann areas 44 and 45 in the inferior frontal gyrus of the dominant hemisphere; the motor-speech map that turns intention into an articulation plan.' },
        { term: 'Wernicke’s area', def: 'Brodmann area 22 in the posterior superior temporal gyrus of the dominant hemisphere; the comprehension map, the word-store’s entry.' },
        { term: 'arcuate fasciculus', def: 'The dorsal stream arching around the sylvian fissure from BA 22 to BA 44/45; the road repetition owns, whose cut is conduction aphasia.' },
      ],
    },
    { kind: 'heading', text: 'The aphasia table — the four registers recited' },
    {
      kind: 'para',
      text:
        'Assemble the three sections and the table builds itself. Broca’s register: non-fluent, comprehends, repetition impaired — the map of speech is down. Wernicke’s register: fluent, comprehension lost, repetition impaired — the map of meaning is down. Conduction: fluent, comprehends, repetition LOST — the road between the maps is down, and the deficit is repetition alone. Global: fluency and comprehension both lost — the whole perisylvian map is down, as a large dominant-MCA event delivers, and repetition fails with everything else. Read the table down its repetition column and the anatomy speaks: impaired when a map is gone, lost ALONE when only the road is gone. That column is why the arcuate row is the table’s key row — it is the one receipt a map lesion cannot fake.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The aphasia census: the four classic registers on the fluency × comprehension grid, with repetition as the third axis.',
      head: ['Register', 'Fluent?', 'Comprehension', 'Repetition', 'The pin'],
      rows: [
        ['Broca (expressive)', 'No — laboured, telegraphic', 'Intact', 'Impaired', 'BA 44 + 45, inferior frontal gyrus'],
        ['Wernicke (receptive)', 'Yes — but empty', 'Lost', 'Impaired', 'BA 22, posterior superior temporal gyrus'],
        ['conduction', 'Yes', 'Intact', 'LOST', 'the arcuate fasciculus, cut mid-arc'],
        ['global', 'No', 'Lost', 'Impaired', 'the whole perisylvian map'],
      ],
    },
    {
      kind: 'para',
      text:
        'Notice where the 4 registers live: every one of them is perisylvian — arranged around the sylvian fissure of the dominant hemisphere. Broca sits at the fissure’s front doorstep in the inferior frontal gyrus; Wernicke sits at its back doorstep in the posterior superior temporal gyrus; the arcuate arcs around the fissure’s rim between them; and a global aphasia is what the region as a whole looks like when the large vessel feeding it fails. The geography is the section’s quiet insight: language is not scattered through the cortex but gathered around 1 cleft, which is why one vessel’s territory can silence the whole census at once — and why the next lesson’s stroke register will read like this lesson’s table with arteries for columns.',
    },
    { kind: 'heading', text: 'The clinical receipts at one-line depth' },
    {
      kind: 'para',
      text:
        'Three receipts complete the ward price of the map, and each is a single line once the anatomy is in hand. The adjacency receipt: Broca’s motor-speech strip borders the homunculus’ face-motor cortex, so the expressive-aphasia patient often arrives with a contralateral facial weakness dragging behind the language failure — the 2 deficits share 1 address, and the examiner expects you to say why. The awareness receipt: the expressive patient is honest because his error-detector survives; the receptive patient is smugly fluent because his error-detector is the lesion — awareness, not fluency, is the honesty axis of the bedside. The trap receipt: neither register is dysarthria.',
    },
    {
      kind: 'para',
      text:
        'Dysarthria deserves its own line of separation because it is the exam’s classic trap. Aphasia is a disorder of language — word choice, comprehension, repetition, the maps themselves. Dysarthria is a disorder of articulation — the muscles and their wiring: slurred, weak, nasal or strained speech whose words remain perfectly chosen and perfectly understood. The bedside probe separates them in one move: give the patient paper and a pen, or listen to what is said rather than how it sounds. A slurred patient who writes fluently and understands everything has a dysarthria — a motor pathway problem below the cortex; a laboured or empty patient whose trouble survives every channel has an aphasia — a dominant-hemisphere map problem. Same mouth, different lesion, different lesson.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic trap — aphasia is not dysarthria',
      text:
        'Examiners price this trap every season: a stem offers slurred speech and waits for you to call it Broca’s. Hold the census: aphasia fails language (words, meaning, repetition) and lives in the dominant hemisphere’s map; dysarthria fails articulation (clarity, volume, rhythm) and lives in the motor pathway — the corticobulbar tract, the nerve nuclei, the neuromuscular junction. The slurred patient who writes well has a motor problem; the laboured patient who also fails at writing and comprehension has a map problem. One question — "what fails?" — separates them at the bedside and in the stem.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'expressive aphasia', def: 'Broca’s register: speech non-fluent, laboured, telegraphic; comprehension intact; repetition impaired; the patient aware and frustrated.' },
        { term: 'receptive aphasia', def: 'Wernicke’s register: speech fluent but empty — jargon and neologisms; comprehension lost; the patient unaware; repetition impaired.' },
        { term: 'conduction aphasia', def: 'The arcuate’s register: fluent, comprehension intact, repetition alone LOST — the disconnection receipt.' },
        { term: 'global aphasia', def: 'Both fluency and comprehension lost, with repetition impaired: the whole perisylvian map down, the large dominant-vessel event’s receipt.' },
        { term: 'dysarthria', def: 'A disorder of articulation, not language: slurred or strained speech with well-chosen words and intact comprehension — a motor pathway lesion, not an aphasia.' },
        { term: 'Wada test', def: 'The pre-surgical probe that prices language dominance by anaesthetising one hemisphere at a time — named here at survey depth as the reason dominance is checked, not assumed.' },
      ],
    },
    { kind: 'heading', text: 'The right hemisphere’s register' },
    {
      kind: 'para',
      text:
        'The dominance bar closes the map: about 95% of people carry language on the left, and about 5% are atypical — right-dominant or bilaterally shared — which is why the Wada test, and its newer imaging cousins, price dominance before elective cortical surgery instead of assuming it. But the right hemisphere is not silent in language; it runs its own register at survey depth. Prosody lives there: the melody, stress and rhythm that make a sentence a threat, a joke or a comfort. The pragmatic layer lives there too — the "reading between the lines" that turns literal words into intent. A right-hemisphere lesion can leave every word grammatical and every map intact while flattening the music and the meaning between the words — an honest reminder that the language areas’ map is the exam’s centre of gravity, not the whole of spoken life.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 4 · The dominance bar: about 95% of people are left-dominant for language and about 5% atypical — the right hemisphere’s own register being prosody and the pragmatic layer.',
      svg: anat63Fig4({ aria: 'the dominance bar with about 95 percent left dominant and about 5 percent atypical' }),
    },
    {
      kind: 'example',
      title: 'Worked illustration — the dominance arithmetic, 95 and 5',
      steps: [
        'Setup: language dominance is a split of the whole population, so make the 2 shares close the field.',
        'Now the pinned share: about 95% of people are left-dominant — the left hemisphere carries the language maps in about 95 of every 100 people.',
        'So the remainder: the atypical share is about 5% — right-dominant or bilaterally shared — and 95 + 5 closes the field at every person counted.',
        'Check the cohort: in a pre-surgical clinic of 20 candidates for dominant-hemisphere work, about 19 are left-dominant and 1 is atypical — 19 of 20 is exactly the 95% split, and the 1 is the reason the clinic exists.',
        'Hence the neurosurgical price: dominance is checked, never assumed — the Wada test anaesthetises one hemisphere at a time and asks which side truly carries language, because operating on the 95% is not operating on the patient in front of you.',
      ],
      answer:
        'About 95% left-dominant and about 5% atypical — in every 20 candidates about 19 are left-dominant and 1 is not; the Wada test prices the split before elective cortical surgery.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — reading a patient onto the grid',
      steps: [
        'Setup: the grid asks 2 questions at the bedside — is speech fluent, and does the patient comprehend — so answer each against the transcript before naming any register.',
        'Now the speech: the patient says "water... I... no... water" — laboured, telegraphic, a few content words at visible cost — so fluency fails: the laboured row.',
        'So the comprehension: he follows every instruction, points to the cup on request, and shows frustration at his own errors — comprehension is intact: the intact column.',
        'Check the third axis: ask him to repeat "the blue door swung shut" and he cannot — repetition impaired, exactly as the expressive register predicts.',
        'Hence the cell reads laboured + comprehends + repeat impaired: expressive (Broca) aphasia — BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere, with the arcuate’s landing zone inside the lesion.',
      ],
      answer:
        'Laboured + comprehension intact + repetition impaired — expressive (Broca) aphasia: BA 44 + 45, inferior frontal gyrus, dominant hemisphere.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the conduction receipt, repetition alone lost',
      steps: [
        'Setup: the pattern to explain is fluent speech, intact comprehension and repetition that fails alone — the table’s strangest row.',
        'Now the elimination: fluent speech keeps BA 44/45 alive; intact comprehension keeps BA 22 alive; the 2 maps themselves are not the lesion.',
        'So the logic: with both terminals working and the traffic between them failing, the cut must sit on the road between — the arcuate fasciculus, arcing around the sylvian fissure.',
        'Check the receipt: ordinary conversation flows, yet "repeat: the sunset painted the harbour gold" scatters mid-sentence — repetition lost with everything else spared.',
        'Hence conduction aphasia: the disconnection receipt — a wiring lesion, not a map lesion — and the one row of the table that a cortical map lesion cannot counterfeit.',
      ],
      answer:
        'Fluent + comprehension intact + repetition lost — conduction aphasia: the arcuate fasciculus is cut mid-arc while both maps it joins survive.',
    },
    {
      kind: 'derivation',
      title: 'Where a fluent, comprehending, non-repeating lesion must sit',
      statement:
        'Derive the disconnection instead of memorising it: the repetition circuit offers 3 candidate lesion sites — the word-store’s entry, the articulation map, or the road between them — and the bedside pattern eliminates all but one.',
      steps: [
        { label: 'The circuit, stated', explanation: 'Repetition runs ear → BA 22 (the word-store’s entry) → arcuate fasciculus → BA 44/45 (the articulation map) → mouth: a 5-station chain whose middle station is pure connection.' },
        { label: 'Eliminate the ends', explanation: 'A lesion in BA 22 would break comprehension, and one in BA 44/45 would break fluency — but this patient is fluent and comprehends, so both ends of the chain are alive and the failure sits in the middle.' },
        { label: 'The logic of the cut', explanation: 'If both terminals work and the traffic between them fails, the lesion must be in the wiring, not the maps — a disconnection: the arcuate fasciculus itself, arcing around the sylvian fissure.' },
        { label: 'The receipt that results', explanation: 'Fluency intact, comprehension intact, repetition lost — conduction aphasia, the table’s key row, read as a wiring diagram rather than memorised as a list.' },
      ],
      result:
        'So, $\\text{fluent} + \\text{comprehends} + \\text{cannot repeat} \\Rightarrow$ the lesion sits between the maps — the arcuate fasciculus, the dorsal stream arcing around the sylvian fissure.',
    },
    {
      kind: 'formula',
      name: 'The dominance split',
      latex: '\\text{left-dominant} \\approx 0.95 \\qquad \\text{atypical} \\approx 0.05 \\qquad 0.95 + 0.05 = 1',
      note: 'about 95 of every 100 people carry the language maps on the left; the atypical remainder is why dominance is tested — the Wada test — before elective cortical surgery.',
    },
    {
      kind: 'formula',
      name: 'The repetition chain',
      latex: '\\text{ear} \\rightarrow \\text{BA 22} \\rightarrow \\text{arcuate} \\rightarrow \\text{BA 44/45} \\rightarrow \\text{mouth}',
      note: 'the dorsal stream’s 5 stations; cut the middle one and repetition alone falls while fluency and comprehension survive — conduction aphasia.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'USMLE Step 1 frames the aphasias as guaranteed stems — a vignette gives the speech pattern and asks for the register and the area; NEET PG and FMGE drill the numbers — BA 44 + 45, BA 22, the 95% split, the four-row census; MCAT probes the lateralisation logic — why one hemisphere carries the maps and what the other contributes; NEXT frames the bedside traps — aphasia versus dysarthria and the unaware Wernicke patient. Nothing in those stems asks beyond this lesson’s grid: 2 questions, 1 tiebreaker, 4 registers, 1 road. The drill set below converts every stem shape at the desk.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the grid is a framing, not a citation. What the framing honestly earns is compression: the whole cortical speech map reduces to 2 maps, 1 road and 3 questions — is speech fluent, does the patient comprehend, does repetition survive? Recite the census aloud — BA 44 + 45 inferior frontal, BA 22 posterior superior temporal, the arcuate arcing around the sylvian fissure, about 95% left-dominant, 4 registers on the grid, repetition lost ALONE in conduction — and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'para',
      text:
        'The map is now pinned, the grid is drilled and the receipts are priced — and every one of those areas lives on one vessel’s territory. The inferior frontal gyrus, the superior temporal gyrus and the arc between them are all fed by the middle cerebral artery of the dominant hemisphere, which is why the aphasia table and the stroke table are the same table read at different depths. The next lesson follows the plumbing: 6.4, The Circle and the Stroke Register Priced Straight — the circle’s named vessels, the vertebrobasilar inflow, the territory table that pairs each artery with the deficit it prices, and the CSF arithmetic that closes the chapter. When it asks which vessel silences which sentence, the answer will be priced in exactly the area-and-register language you have just counted.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the language map by drill',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the four classic aphasia registers and give each one’s pattern on all 3 grid axes.',
              solution: [
                'Setup: the census is a table of 4 rows by 3 axes, so recite it row by row.',
                'Now row 1: Broca (expressive) — non-fluent, comprehension intact, repetition impaired; the motor-speech map is down at BA 44 + 45.',
                'So row 2: Wernicke (receptive) — fluent but empty, comprehension lost, repetition impaired; the comprehension map is down at BA 22.',
                'Check row 3: conduction — fluent, comprehension intact, repetition LOST alone; the arcuate is cut mid-arc. And row 4: global — fluency and comprehension both lost, repetition impaired with them.',
                'Hence the census: Broca non-fluent + comprehends + repeat impaired; Wernicke fluent + lost + repeat impaired; conduction fluent + comprehends + repeat LOST; global both lost.',
              ],
              answer:
                'Broca: non-fluent, comprehends, repeat impaired. Wernicke: fluent, comprehension lost, repeat impaired. Conduction: fluent, comprehends, repeat LOST alone. Global: both lost, repeat impaired.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The 2 × 2 grid mini: the four cells, each carrying its own repetition pattern.',
                  svg: anat63Sol1({ aria: 'the 2 by 2 grid mini with the four aphasia cells and their repetition patterns' }),
                },
              ],
            },
            {
              q: 'State Broca’s area by Brodmann number and gyrus, and name the aphasia its lesion produces.',
              solution: [
                'Setup: the pin has 2 parts — number and gyrus — so give both before naming the register.',
                'Now the number: Brodmann areas 44 and 45, cited together as BA 44 + 45.',
                'So the gyrus: the inferior frontal gyrus of the dominant hemisphere, just above the sylvian fissure.',
                'Check the register: its lesion is expressive (Broca) aphasia — non-fluent, telegraphic speech with comprehension intact and repetition impaired.',
                'Hence Broca’s area is BA 44 + 45 in the inferior frontal gyrus, and its lesion prices expressive aphasia.',
              ],
              answer:
                'BA 44 + 45, inferior frontal gyrus of the dominant hemisphere — expressive (Broca) aphasia: non-fluent, comprehension intact, repetition impaired.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Name Wernicke’s area by Brodmann number and gyrus, and give the bedside picture of its lesion.',
              solution: [
                'Setup: the comprehension map carries its own pin, so take number, gyrus and register in order.',
                'Now the number: Brodmann area 22 — BA 22.',
                'So the gyrus: the posterior part of the superior temporal gyrus of the dominant hemisphere.',
                'Check the register: receptive (Wernicke) aphasia — speech fluent but empty with jargon and neologisms, comprehension lost, the patient unaware, repetition impaired.',
                'Hence Wernicke’s area is BA 22 in the posterior superior temporal gyrus, and its lesion prices fluent-but-empty speech with lost comprehension.',
              ],
              answer:
                'BA 22, posterior superior temporal gyrus — receptive (Wernicke) aphasia: fluent but empty, comprehension lost, patient unaware, repetition impaired.',
            },
            {
              q: 'Give the arcuate fasciculus’s two endpoints and the aphasia its lesion produces.',
              solution: [
                'Setup: the arcuate is a road, so a road question is answered by its two terminals.',
                'Now the start: the dorsal stream leaves Wernicke’s area — BA 22, the posterior superior temporal gyrus.',
                'So the end: it lands in Broca’s area — BA 44/45, the inferior frontal gyrus — arcing around the sylvian fissure on the way.',
                'Check the price: cut the road and both maps survive — fluent speech, intact comprehension, repetition alone lost: conduction aphasia.',
                'Hence the arcuate joins BA 22 to BA 44/45 around the sylvian fissure, and its lesion prices conduction aphasia.',
              ],
              answer:
                'BA 22 to BA 44/45, arcing around the sylvian fissure; the lesion prices conduction aphasia — repetition alone lost.',
            },
            {
              q: 'State the dominance split and the share that is atypical, and name the test that checks it.',
              solution: [
                'Setup: the split must close the field, so give both shares and their sum.',
                'Now the main share: about 95% of people are left-dominant for language.',
                'So the remainder: about 5% are atypical — right-dominant or bilaterally shared — and 95 + 5 closes the field.',
                'Check the test: the Wada test anaesthetises one hemisphere at a time and asks which side truly carries the maps; it exists for the atypical 1 in 20.',
                'Hence about 95% left-dominant, about 5% atypical, checked by the Wada test before elective cortical surgery.',
              ],
              answer:
                'About 95% left-dominant, about 5% atypical (right-dominant or bilaterally shared); the Wada test prices dominance before elective cortical surgery.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A patient speaks fluently, follows every instruction, but cannot repeat "the blue door swung shut". Place the patient on the grid, name the register and name the lesion.',
              solution: [
                'Setup: place by the axes first, name the lesion second.',
                'Now the axes: fluent — yes; comprehension — intact; repetition — failed: the pattern is repetition alone lost.',
                'So the cell: the fluent + comprehension-intact cell with the repetition axis failing — conduction aphasia.',
                'Check the lesion: with both maps alive and the traffic between them failing, the cut sits on the road — the arcuate fasciculus, arcing around the sylvian fissure.',
                'Hence the register is conduction aphasia: the arcuate is cut while BA 22 and BA 44/45 survive.',
              ],
              answer:
                'Conduction aphasia — fluent, comprehension intact, repetition alone lost: a lesion of the arcuate fasciculus between BA 22 and BA 44/45.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The arc: the arcuate fasciculus joining BA 22 to BA 44/45 around the sylvian fissure.',
                  svg: anat63Sol2({ aria: 'the arcuate fasciculus arc joining BA 22 to BA 44 and 45 around the sylvian fissure' }),
                },
              ],
            },
            {
              q: 'A stroke leaves speech effortful and telegraphic while comprehension stays sharp — name the register, the Brodmann areas and the repetition pattern.',
              solution: [
                'Setup: read the transcript onto the axes before naming anything.',
                'Now the axes: speech laboured and telegraphic — fluency fails; comprehension sharp — intact; so the cell is the laboured + intact one.',
                'So the register: expressive (Broca) aphasia.',
                'Check the pin: Broca’s area is BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere.',
                'Check repetition: impaired — the arcuate lands inside the damaged region, so the copy path ends in the lesion.',
                'Hence expressive (Broca) aphasia at BA 44 + 45, with repetition impaired.',
              ],
              answer:
                'Expressive (Broca) aphasia — BA 44 + 45, inferior frontal gyrus, dominant hemisphere; repetition impaired.',
            },
            {
              q: 'Contrast expressive and receptive aphasia on all 3 grid axes, and say who is aware of the deficit.',
              solution: [
                'Setup: the 2 registers are mirror images, so run the axes one by one.',
                'Now fluency: expressive fails it — laboured, telegraphic; receptive keeps it — fluent but empty.',
                'So comprehension: expressive keeps it intact; receptive loses it entirely.',
                'Check repetition: impaired in both — the arcuate’s path is damaged in either register, as landing zone or as source.',
                'Check awareness: the expressive patient is aware and frustrated; the receptive patient is unaware — the error-detector is the lesion.',
                'Hence expressive: non-fluent, comprehends, repeat impaired, aware; receptive: fluent, comprehension lost, repeat impaired, unaware.',
              ],
              answer:
                'Expressive — non-fluent, comprehends, repeat impaired, aware. Receptive — fluent but empty, comprehension lost, repeat impaired, unaware.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Draw the repetition chain from ear to mouth and mark where the conduction cut lands.',
              solution: [
                'Setup: the chain is a 5-station strip, so name the stations in order and then place the cut.',
                'Now the stations: ear → BA 22 → arcuate → BA 44/45 → mouth — sound in, word store, the road, the articulation map, speech out.',
                'So the middle: the arcuate fasciculus is station 3 of 5 — the only station that is pure connection rather than map.',
                'Check the cut: a lesion there leaves ear, word store and articulation map working — fluent speech, intact comprehension — while the copy traffic fails: repetition alone lost.',
                'Hence the chain runs ear → BA 22 → arcuate → BA 44/45 → mouth, and the conduction cut lands mid-arc at the arcuate.',
              ],
              answer:
                'Ear → BA 22 → arcuate → BA 44/45 → mouth; the conduction cut lands at the middle station — the arcuate fasciculus.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The repetition strip with the conduction cut mid-arc: fluency and comprehension survive, repetition alone falls.',
                  svg: anat63Sol3({ aria: 'the repetition strip with the conduction cut at the middle of the arc' }),
                },
              ],
            },
            {
              q: 'Why is the Wernicke patient often unaware of the deficit, and what bed-side risk follows?',
              solution: [
                'Setup: awareness is a function of a map, so ask which map detects speech errors.',
                'Now the map: the error-detector lives in the comprehension map — Wernicke’s area, BA 22 — the very map that is down in receptive aphasia.',
                'So the unawareness: with the detector inside the lesion, the patient cannot catch his own jargon, and he speaks confidently, fluently and emptily.',
                'Check the risk: the fluent, content-free speech reads as psychiatric confusion — the untrained listener may misread a stroke as psychosis and delay imaging.',
                'Hence the unawareness follows from the lesion’s own address, and the risk is a missed stroke presenting as confusion.',
              ],
              answer:
                'The error-detector is inside the lesion — the patient cannot hear his own emptiness; the risk is the fluent confusion being misread as psychiatric rather than vascular, delaying the stroke work-up.',
            },
            {
              q: 'A Broca lesion often drags a contralateral facial weakness with it — derive why from the homunculus adjacency.',
              solution: [
                'Setup: derive the pairing from geography, so place the 2 maps on the cortex.',
                'Now the neighbours: Broca’s area — BA 44 + 45 in the inferior frontal gyrus — borders the face-motor strip of the homunculus, the cortex that moves the opposite side’s face.',
                'So the mechanism: a lesion sized for the speech map spills into the adjacent face-motor strip.',
                'Check the sides: the motor strip serves the contralateral face, so the weakness appears on the side opposite the dominant-hemisphere lesion.',
                'Hence 2 deficits, 1 address: expressive aphasia plus a contralateral facial weakness, because the speech map and the face map share a border.',
              ],
              answer:
                'The speech map borders the homunculus’ face-motor strip; spillage drags a contralateral facial weakness alongside the aphasia — 2 deficits from 1 address.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'In a clinic of 20 new dominant-hemisphere evaluations, how many patients are expected left-dominant and how many atypical — and why does the Wada test still matter for the 1?',
              solution: [
                'Setup: apply the pinned split to the cohort of 20.',
                'Now the main share: about 95% left-dominant — 19 of the 20 patients.',
                'So the remainder: about 5% atypical — 1 patient in 20, right-dominant or bilaterally shared.',
                'Check why the 1 matters: elective cortical surgery near the language maps on assumed dominance would cut the wrong hemisphere’s map in exactly that patient.',
                'Hence 19 of 20 are expected left-dominant and 1 is not — and the Wada test exists to find the 1 before the scalpel does.',
              ],
              answer:
                'About 19 of 20 left-dominant, 1 atypical; the Wada test finds the exception before surgery assumes the majority.',
            },
            {
              q: 'Separate aphasia from dysarthria by lesion home, bedside probe and what the words themselves look like.',
              solution: [
                'Setup: the separation runs on 3 lines, so take them in order.',
                'Now the lesion home: aphasia lives in the dominant hemisphere’s language maps; dysarthria lives in the motor pathway — the corticobulbar tract, the nerve nuclei, the neuromuscular junction.',
                'So the probe: aphasia fails across every channel — speech, writing, comprehension; dysarthria fails only the clarity of the same well-chosen words.',
                'Check the words: the aphasic word is wrong, empty or effortful at the level of language; the dysarthric word is correct but slurred, weak or strained in delivery.',
                'Hence aphasia is a language failure in the maps; dysarthria is an articulation failure in the wiring — same mouth, different lesion.',
              ],
              answer:
                'Aphasia: a language failure, dominant-hemisphere maps, failing across channels. Dysarthria: an articulation failure, motor pathway, words well chosen but slurred.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the disconnection receipt: why must a fluent, comprehending, non-repeating patient have a lesion between the maps rather than in them?',
              solution: [
                'Setup: the derivation eliminates candidates, so list the repetition circuit’s 3 candidate lesion sites.',
                'Now the candidates: the word-store’s entry (BA 22), the articulation map (BA 44/45), or the road between them (the arcuate fasciculus).',
                'So the elimination: fluency intact clears BA 44/45; comprehension intact clears BA 22 — both maps are alive.',
                'Check the survivor: with both terminals working and the traffic failing, the only remaining site is the wiring — the arcuate, arcing around the sylvian fissure.',
                'Check the receipt: repetition fails alone because it is the only function that must ride the road end to end.',
                'Hence the lesion must sit between the maps: the disconnection receipt is a logical consequence of the circuit, not a memory item.',
              ],
              answer:
                'Fluency and comprehension prove both maps alive; the failing traffic must therefore run on the road — the arcuate fasciculus — so repetition alone falls.',
            },
            {
              q: 'Design a 3-question bedside route that sorts any new speech deficit into the grid’s 4 cells plus the dysarthria side-path, and justify each question by a census.',
              solution: [
                'Setup: the route must be questions a conversation can carry, so each step must close an axis or a path.',
                'Now question 1, clarity: is the trouble the delivery of well-chosen words? — a yes prices dysarthria and exits the grid at the motor pathway.',
                'So question 2, fluency and comprehension: are they intact or lost? — the pair of answers picks 1 of the 4 cells: laboured + intact (Broca), fluent + lost (Wernicke), fluent + intact (conduction), both lost (global).',
                'Check question 3, the tiebreaker: ask the patient to repeat a sentence — impaired fits the map lesions, lost alone fits the arcuate’s road.',
                'Hence 3 questions — clarity, then fluency and comprehension, then repetition — sort every new deficit into the 4 cells plus the side-path, each justified by the census it closes.',
              ],
              answer:
                'Ask clarity (the dysarthria exit), then fluency and comprehension (the 4 cells), then repetition (the tiebreaker) — 3 questions that close the whole census.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the grid, 5 items',
      items: [
        {
          q: 'Fluent, empty speech with lost comprehension and impaired repetition is:',
          options: [
            'Broca (expressive) aphasia',
            'conduction aphasia',
            'global aphasia',
            'Wernicke (receptive) aphasia',
            'dysarthria',
          ],
          answer: 3,
          explain:
            'The transcript is fluent but empty and comprehension is lost — Wernicke (receptive) aphasia, BA 22 in the posterior superior temporal gyrus: option (d). Why each wrong option fails: (a) Broca is the mirror register — non-fluent, laboured, telegraphic, with comprehension intact; (b) conduction keeps comprehension intact and loses repetition alone; (c) global loses fluency as well as comprehension; (e) dysarthria is an articulation failure whose words stay well chosen and understood. Only (d) seats the transcript in the comprehension-lost column with fluency preserved.',
        },
        {
          q: 'Broca’s area is:',
          options: [
            'BA 22 in the posterior superior temporal gyrus',
            'the arcuate fasciculus itself',
            'BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere',
            'the whole superior temporal gyrus of either side',
            'the face-motor strip of the homunculus',
          ],
          answer: 2,
          explain:
            'Broca’s area is BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere — the motor-speech map: option (c). Why each wrong option fails: (a) is Wernicke’s pin — BA 22, posterior superior temporal; (b) the arcuate fasciculus is the road between the maps, not a map itself; (d) the superior temporal gyrus of either side is neither the right address nor the right side — dominance is left in about 95% of people; (e) the face-motor strip is the neighbour whose spillage drags the facial weakness, not the speech map itself. Only (c) pins number and gyrus together.',
        },
        {
          q: 'The register in which fluency and comprehension survive while repetition alone fails is:',
          options: [
            'global aphasia',
            'conduction aphasia',
            'Broca (expressive) aphasia',
            'Wernicke (receptive) aphasia',
            'a dysarthria',
          ],
          answer: 1,
          explain:
            'Repetition alone lost is the disconnection receipt — conduction aphasia, the arcuate fasciculus cut while BA 22 and BA 44/45 both survive: option (b). Why each wrong option fails: (a) global loses fluency and comprehension together; (c) Broca fails fluency with comprehension intact; (d) Wernicke fails comprehension with fluency intact; (e) a dysarthria slurs the delivery while words and comprehension stay intact — no lesion of the repetition circuit at all. Only (b) is the aphasia table’s key row, a wiring lesion rather than a map lesion.',
        },
        {
          q: 'About 95% of people are:',
          options: [
            'left-dominant for language',
            'right-dominant for language',
            'bilaterally shared, with equal maps on both sides',
            'without a dominant hemisphere at all',
            'dominant for prosody rather than for language',
          ],
          answer: 0,
          explain:
            'The pinned split: about 95% of people are left-dominant for language — the hemisphere carrying BA 44 + 45 and BA 22: option (a). Why each wrong option fails: (b) the right-dominant share sits inside the about 5% atypical remainder; (c) bilaterally shared dominance is part of that same atypical share, not the majority; (d) every person has a dominant hemisphere for language, typical or atypical; (e) prosody is the right hemisphere’s own register, but the 95% split prices the language maps, not prosody. Only (a) states the dominance census the exam pins.',
        },
        {
          q: 'The single bedside skill that most cleanly localises a lesion to the arcuate fasciculus is:',
          options: [
            'testing repetition with a sentence while fluency and comprehension are intact',
            'measuring the loudness of the patient’s voice',
            'asking the patient to protrude the tongue',
            'checking the pupil size and light reflex',
            'asking the patient to smile and raise the eyebrows',
          ],
          answer: 0,
          explain:
            'Repetition is the road’s own test: fluent speech and intact comprehension clear both maps, so repetition that fails alone localises the cut to the arcuate fasciculus between BA 22 and BA 44/45: option (a). Why each wrong option fails: (b) loudness is not an axis of the grid; (c) tongue protrusion tests a lower motor nerve — the brainstem’s register, not the dorsal stream’s; (d) the light reflex prices the midbrain, not the language map; (e) the smile and eyebrow raise screen facial movement — the adjacency receipt, not the road. Only (a) runs the repetition chain end to end.',
        },
      ],
    },
  ],
}
