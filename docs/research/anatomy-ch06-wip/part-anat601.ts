import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 6.1 · The Cord’s Tracts with the Hemisection Receipt — seat A
   Vivid palette + svg helpers, all prefixed a61 / f61 (collision-safe).
   The cord read as wiring: 31 segments, three tract ladders, and the
   six-sign Brown-Séquard receipt priced at a right T10 hemisection.
   ================================================================ */

const a61 = {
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

const a61FONT = 'system-ui, sans-serif'

function f61Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a61FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a61.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f61Txt(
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
  const fill = opts.fill ?? a61.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f61Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f61Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f61Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function f61Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f61Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f61Rrect(x, y - 15, wBox, 22, 11, a61.tintB, color, 1.4) +
    f61Txt(x + wBox / 2, y, s, { size: 11.5, fill: a61.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function f61Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(f61Txt(410, 26, 'the dorsal column ladder: fine touch climbs uncrossed, then crosses in the medulla', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(100, 40, 180, 44, 10, a61.tintA, a61.structure, 1.8))
  p.push(f61Txt(190, 62, 'S1 · the sensory cortex', { size: 11, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 76, 'where the map is read out', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 104, 190, 88, a61.teal, 2))
  p.push(f61Rrect(100, 108, 180, 56, 10, a61.paper, a61.teal, 1.8))
  p.push(f61Txt(190, 130, 'VPL thalamus', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 148, 'the thalamic gate', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 184, 190, 168, a61.teal, 2))
  p.push(f61Rrect(100, 188, 180, 56, 10, a61.tintB, a61.teal, 1.8))
  p.push(f61Txt(190, 210, 'medial lemniscus', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 228, 'crossed, climbing', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(150, 350, 250, 252, a61.accent, 2.2))
  p.push(f61Arrow(230, 350, 130, 252, a61.accent, 2.2))
  p.push(f61Txt(40, 282, 'internal arcuate fibers', { size: 10, fill: a61.ink }))
  p.push(f61Txt(40, 298, 'the sensory decussation', { size: 10, fill: a61.accent, bold: true }))
  p.push(f61Rrect(100, 354, 180, 64, 10, a61.paper, a61.accent, 1.8))
  p.push(f61Txt(190, 376, 'CAUDAL MEDULLA', { size: 11, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 394, 'nucleus gracilis · nucleus cuneatus', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(190, 408, 'the first relay', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 438, 190, 422, a61.structure, 2))
  p.push(f61Rrect(100, 442, 180, 56, 10, a61.paper, a61.structure, 1.8))
  p.push(f61Txt(190, 464, 'dorsal column', { size: 11, fill: a61.structure, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 480, 'uncrossed, climbing', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(190, 492, 'the map upside down inside', { size: 9, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 518, 190, 502, a61.structure, 2))
  p.push(f61Rrect(100, 522, 180, 30, 8, a61.tintA, a61.conn, 1.6))
  p.push(f61Txt(190, 542, 'the receptor · skin, joint, spindle', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Rrect(380, 40, 420, 190, 10, a61.paper, a61.structure, 1.8))
  p.push(f61Txt(400, 64, 'first order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 80, 'receptor to the medulla — no synapse on the way up', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 104, 'second order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 120, 'medulla to the VPL — the internal arcuate fibers', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 136, 'cross here, and the medial lemniscus is born', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 160, 'third order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 176, 'VPL to S1 — the map read out on the cortex', { size: 10, fill: a61.ink }))
  p.push(f61Line(400, 196, 780, 196, a61.sep, 1.4))
  p.push(f61Txt(400, 216, 'the columns’ map is upside down: sacral midline, cervical lateral', { size: 10, fill: a61.tealInk }))
  p.push(f61Rrect(380, 250, 420, 96, 10, a61.tintB, a61.warn, 1.8))
  p.push(f61Txt(400, 274, 'why a cord cut prices its DCML loss on its own side:', { size: 10.5, fill: a61.warn, bold: true }))
  p.push(f61Txt(400, 294, 'the crossing sits in the caudal medulla — above every', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 310, 'cord level, so the cut meets fibers still uncrossed', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 328, 'the loss falls ipsilateral, below the lesion', { size: 10, fill: a61.ink }))
  p.push(f61Rrect(380, 366, 420, 60, 8, a61.tintA, a61.teal, 1.6))
  p.push(f61Txt(590, 390, 'sacral midline · lumbar · thoracic · cervical lateral', { size: 10.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(590, 410, 'the map stands on its head in the dorsal columns', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Rrect(380, 446, 420, 34, 8, a61.structure, a61.structure, 1.4))
  p.push(f61Txt(590, 468, 'fine touch · vibration · proprioception', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(400, 516, 'the ladder runs: receptor → dorsal column → medulla relay →', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Txt(400, 532, 'cross → medial lemniscus → VPL → S1', { size: 9.5, fill: a61.tealInk }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Fig2(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(f61Txt(410, 26, 'the spinothalamic ladder: the crossing rides 1–2 segments above the entry', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(100, 62, 180, 56, 10, a61.tintA, a61.structure, 1.8))
  p.push(f61Txt(190, 86, 'S1 · the sensory cortex', { size: 11, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 104, 'pain and temperature read out', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 138, 190, 122, a61.teal, 2))
  p.push(f61Rrect(100, 142, 180, 56, 10, a61.paper, a61.teal, 1.8))
  p.push(f61Txt(190, 164, 'VPL thalamus', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 182, 'the thalamic gate', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 218, 190, 202, a61.teal, 2))
  p.push(f61Rrect(100, 222, 180, 56, 10, a61.tintB, a61.accent, 1.8))
  p.push(f61Txt(190, 244, 'spinothalamic tract', { size: 11, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 262, 'crossed, climbing', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(150, 330, 250, 284, a61.accent, 2.2))
  p.push(f61Arrow(230, 330, 130, 284, a61.accent, 2.2))
  p.push(f61Txt(40, 306, 'anterior white commissure', { size: 10, fill: a61.accent, bold: true }))
  p.push(f61Line(190, 372, 190, 338, a61.conn, 1.6, '5 4'))
  p.push(f61Txt(250, 346, 'climbs 1–2 segments', { size: 9.5, fill: a61.conn }))
  p.push(f61Txt(250, 362, 'before it crosses', { size: 9.5, fill: a61.conn }))
  p.push(f61Rrect(100, 396, 180, 56, 10, a61.paper, a61.conn, 1.8))
  p.push(f61Txt(190, 420, 'dorsal horn', { size: 11, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 438, 'the second order neuron lives here', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Arrow(190, 472, 190, 458, a61.conn, 2))
  p.push(f61Rrect(100, 476, 180, 36, 8, a61.tintA, a61.conn, 1.6))
  p.push(f61Txt(190, 498, 'the nociceptor · free nerve ending', { size: 9, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Rrect(380, 40, 420, 176, 10, a61.paper, a61.structure, 1.8))
  p.push(f61Txt(400, 64, 'first order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 80, 'nociceptor to the dorsal horn — the bare entry line', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 104, 'second order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 120, 'the dorsal horn’s own neuron; its axon climbs 1–2 segments', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 136, 'and crosses in the anterior white commissure', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 160, 'third order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 176, 'VPL to S1 — pain and temperature read out', { size: 10, fill: a61.ink }))
  p.push(f61Line(400, 196, 780, 196, a61.sep, 1.4))
  p.push(f61Rrect(380, 236, 420, 112, 10, a61.tintA, a61.accent, 1.8))
  p.push(f61Txt(590, 260, 'THE 1–2 SEGMENT OFFSET', { size: 12, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(400, 284, 'the entries 1–2 segments below a cord cut are still', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 300, 'uncrossed where the knife falls — so the contralateral', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 316, 'pain loss begins 1–2 segments below the level', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 332, 'a right T10 cut → left loss from about T12 down', { size: 10, fill: a61.ink, bold: true }))
  p.push(f61Rrect(380, 368, 420, 76, 10, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(590, 390, 'the two ladders cross at different addresses', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(400, 410, 'DCML crosses once, in the caudal medulla — above every', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 426, 'cord level; the STT crosses per entry, on the climb', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 474, 'crude touch rides the same ladder', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Txt(400, 490, 'the receipt’s contralateral half is this ladder’s doing', { size: 9.5, fill: a61.tealInk }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Fig3(o: { aria: string }): string {
  const W = 820
  const H = 540
  const p: string[] = []
  p.push(f61Txt(410, 26, 'the corticospinal highway: 85% swap sides at the pyramidal decussation', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(100, 40, 180, 44, 10, a61.tintA, a61.conn, 1.8))
  p.push(f61Txt(190, 62, 'motor cortex', { size: 11, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 76, 'the plan is written here', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 88, 190, 104, a61.conn, 2))
  p.push(f61Rrect(100, 108, 180, 44, 10, a61.paper, a61.conn, 1.8))
  p.push(f61Txt(190, 130, 'internal capsule', { size: 11, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 144, 'compact descent', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 156, 190, 172, a61.conn, 2))
  p.push(f61Rrect(100, 176, 180, 44, 10, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(190, 198, 'crus of the midbrain', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 212, 'still uncrossed', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 224, 190, 240, a61.conn, 2))
  p.push(f61Rrect(100, 244, 180, 44, 10, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(190, 266, 'through the pons', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 280, 'bundled, scattered', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 292, 190, 308, a61.conn, 2))
  p.push(f61Rrect(100, 312, 180, 56, 10, a61.tintB, a61.conn, 1.8))
  p.push(f61Txt(190, 334, 'the pyramid', { size: 11, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 352, '1 million fibers per side', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Arrow(190, 372, 190, 388, a61.conn, 2))
  p.push(f61Arrow(150, 392, 250, 452, a61.accent, 2.4))
  p.push(f61Arrow(230, 392, 130, 452, a61.accent, 2.4))
  p.push(f61Txt(260, 410, 'the pyramidal decussation', { size: 11, fill: a61.accent, bold: true }))
  p.push(f61Rrect(60, 462, 220, 56, 10, a61.paper, a61.accent, 2))
  p.push(f61Txt(170, 484, 'lateral corticospinal tract', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(170, 500, 'crossed · 85%', { size: 10.5, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Rrect(320, 462, 220, 56, 10, a61.tintB, a61.conn, 1.6))
  p.push(f61Txt(430, 484, 'anterior corticospinal tract', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(430, 500, 'uncrossed · 15%', { size: 10.5, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Rrect(560, 40, 240, 170, 10, a61.tintA, a61.accent, 1.8))
  p.push(f61Txt(680, 64, 'THE PYRAMID CENSUS', { size: 12, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(580, 92, '1 million fibers per pyramid', { size: 10.5, fill: a61.ink }))
  p.push(f61Txt(580, 112, '700,000 small myelinated', { size: 10.5, fill: a61.ink }))
  p.push(f61Txt(580, 132, 'running 1–4 µm', { size: 10.5, fill: a61.ink }))
  p.push(f61Txt(580, 156, 'the small share: 70%', { size: 11, fill: a61.accent, bold: true }))
  p.push(f61Txt(580, 176, 'the rest run thicker, faster', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Rrect(560, 230, 240, 96, 10, a61.paper, a61.teal, 1.8))
  p.push(f61Txt(680, 254, 'LAST’S LIVE RANGE', { size: 11.5, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(680, 278, '75 to 90% cross', { size: 11, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(680, 296, 'the lesson pins 85%', { size: 11, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(680, 314, 'a live range: people vary', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Rrect(560, 346, 240, 96, 10, a61.tintB, a61.structure, 1.6))
  p.push(f61Txt(680, 370, 'why the receipt is ipsilateral', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(580, 392, 'the crossing sits above every', { size: 10, fill: a61.ink }))
  p.push(f61Txt(580, 408, 'cord level — a cord cut meets', { size: 10, fill: a61.ink }))
  p.push(f61Txt(580, 424, 'uncrossed fibers on their own side', { size: 10, fill: a61.ink }))
  p.push(f61Txt(580, 478, 'the uncrossed 15% form the anterior tract', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Txt(580, 494, 'they cross segmentally at their targets', { size: 9.5, fill: a61.tealInk }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Fig4(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(f61Txt(430, 26, 'the hemisection receipt: a right T10 cut and its six signs', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(466, 36, 378, 470, 10, a61.paper, a61.sep, 1.4))
  p.push(f61Txt(655, 58, 'THE SIX SIGN RECEIPT', { size: 13, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(655, 78, 'a right T10 hemisection', { size: 10.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(`<ellipse cx="180" cy="300" rx="120" ry="220" fill="${a61.paper}" stroke="${a61.structure}" stroke-width="2.2"/>`)
  p.push(`<polygon points="180,240 232,262 252,300 230,352 200,335 190,300 200,268" fill="${a61.tintB}" stroke="${a61.tealInk}" stroke-width="1.5"/>`)
  p.push(`<polygon points="180,240 128,262 108,300 130,352 160,335 170,300 160,268" fill="${a61.tintB}" stroke="${a61.tealInk}" stroke-width="1.5"/>`)
  p.push(`<rect x="180" y="85" width="118" height="430" fill="${a61.warn}" fill-opacity="0.10"/>`)
  p.push(f61Line(180, 88, 180, 512, a61.warn, 1.8, '6 4'))
  p.push(f61Line(240, 118, 282, 158, a61.warn, 2.2))
  p.push(f61Line(282, 118, 240, 158, a61.warn, 2.2))
  p.push(f61Rrect(204, 104, 26, 22, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(217, 119, 'R', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(130, 104, 26, 22, 6, a61.teal, a61.teal, 1.4))
  p.push(f61Txt(143, 119, 'L', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(180, 546, 'the cord in section at T10 · the right half cut', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Rrect(196, 165, 64, 24, 5, a61.white, a61.teal, 1.6))
  p.push(f61Txt(228, 181, 'DCML', { size: 10, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Line(260, 177, 300, 150, a61.ink, 1.2))
  p.push(f61Txt(306, 148, 'dorsal column lane', { size: 10, fill: a61.ink }))
  p.push(f61Txt(306, 164, 'vibration · proprioception', { size: 9, fill: a61.tealInk }))
  p.push(f61Rrect(196, 300, 64, 24, 5, a61.white, a61.structure, 1.6))
  p.push(f61Txt(228, 316, 'CST', { size: 10, fill: a61.structure, anchor: 'middle', bold: true }))
  p.push(f61Line(260, 312, 300, 300, a61.ink, 1.2))
  p.push(f61Txt(306, 298, 'lateral CST lane', { size: 10, fill: a61.ink }))
  p.push(f61Txt(306, 314, 'voluntary motor', { size: 9, fill: a61.tealInk }))
  p.push(f61Rrect(196, 420, 64, 24, 5, a61.white, a61.accent, 1.6))
  p.push(f61Txt(228, 436, 'STT', { size: 10, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Line(260, 432, 300, 440, a61.ink, 1.2))
  p.push(f61Txt(306, 438, 'spinothalamic lane', { size: 10, fill: a61.ink }))
  p.push(f61Txt(306, 454, 'pain · temperature', { size: 9, fill: a61.tealInk }))
  const rows: { sign: string; why: string; side: 'right' | 'left' }[] = [
    { sign: 'spastic UMN paresis below the cut', why: 'the lateral corticospinal line, crossed above', side: 'right' },
    { sign: 'vibration, proprioception, fine touch lost below', why: 'the dorsal column lane, crossed above', side: 'right' },
    { sign: 'segmental LMN sign at the level', why: 'the hemised segments — root and horn cut', side: 'right' },
    { sign: 'pain and temperature lost from about T12 down', why: 'the spinothalamic lane, crossing 1–2 above entry', side: 'left' },
    { sign: 'band of complete loss at the lesioned segments', why: 'all three lanes cut at once', side: 'right' },
    { sign: 'motor and special sense kept on the intact half', why: 'the left half keeps its lanes', side: 'left' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 96 + i * 56
    const r = rows[i]
    const sideColor = r.side === 'right' ? a61.warn : a61.teal
    p.push(f61Rrect(470, y, 370, 48, 6, a61.paper, a61.tealInk, 1.4))
    p.push(f61Rrect(480, y + 8, 30, 32, 6, sideColor, sideColor, 1.4))
    p.push(f61Txt(495, y + 29, r.side === 'right' ? 'R' : 'L', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
    p.push(f61Txt(524, y + 20, r.sign, { size: 10, fill: a61.ink, bold: true }))
    p.push(f61Txt(524, y + 36, r.why, { size: 9, fill: a61.tealInk }))
    p.push(f61Txt(830, y + 28, r.side, { size: 10.5, fill: sideColor, anchor: 'end', bold: true }))
  }
  p.push(f61Txt(655, 456, 'the sides read: right, right, right, left, right, left', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(655, 474, 'two lanes crossed above price their loss on the cut side', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(655, 492, 'the spinothalamic lane prices its loss on the other side', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Sol1(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(f61Txt(380, 26, 'the segment census: 8 + 12 + 5 + 5 + 1 = 31', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(142.6, 60, 'cervical · 8', { size: 9.5, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(349, 60, 'thoracic · 12', { size: 9.5, fill: a61.structure, anchor: 'middle', bold: true }))
  p.push(f61Txt(524.5, 60, 'lumbar · 5', { size: 9.5, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(627.7, 60, 'sacral · 5', { size: 9.5, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(689.7, 60, 'Co · 1', { size: 9.5, fill: a61.warn, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 70, 165.2, 80, 0, a61.teal, a61.paper, 1.4))
  p.push(f61Rrect(225.2, 70, 247.7, 80, 0, a61.structure, a61.paper, 1.4))
  p.push(f61Rrect(472.9, 70, 103.2, 80, 0, a61.conn, a61.paper, 1.4))
  p.push(f61Rrect(576.1, 70, 103.3, 80, 0, a61.accent, a61.paper, 1.4))
  p.push(f61Rrect(679.4, 70, 20.6, 80, 0, a61.warn, a61.paper, 1.4))
  p.push(f61Txt(142.6, 118, '8', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(349, 118, '12', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(524.5, 118, '5', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(627.7, 118, '5', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 190, '8 + 12 + 5 + 5 + 1 = 31', { size: 13, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 220, 640, 90, 10, a61.tintA, a61.teal, 1.6))
  p.push(f61Txt(380, 246, 'the cord itself ends at L1–L2 — the conus medullaris', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 268, 'below it the cauda equina: the lumbar cistern holds moving roots', { size: 10, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(380, 288, 'a needle at L3/L4 meets roots that drift aside, not cord', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(380, 340, 'why the cord is shorter than the column: the vertebrae keep', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(380, 356, 'growing after the cord finishes — the roots stretch to reach', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(380, 372, 'their exits, and the sacral segments climb to lumbar levels', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Sol2(o: { aria: string }): string {
  const W = 760
  const H = 470
  const p: string[] = []
  p.push(f61Txt(380, 26, 'the side model strip: a right T10 hemisection', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(112, 48, 56, 22, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(140, 63, 'T10 CUT', { size: 9.5, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Line(140, 60, 140, 380, a61.warn, 1.8, '6 4'))
  p.push(f61Rrect(60, 90, 560, 60, 8, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(76, 112, 'dorsal column lane', { size: 10.5, fill: a61.teal, bold: true }))
  p.push(f61Txt(76, 130, 'crossed above — in the caudal medulla', { size: 9.5, fill: a61.ink }))
  p.push(f61Rrect(500, 104, 100, 32, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(550, 124, 'right', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 180, 560, 60, 8, a61.paper, a61.structure, 1.6))
  p.push(f61Txt(76, 202, 'lateral corticospinal lane', { size: 10.5, fill: a61.structure, bold: true }))
  p.push(f61Txt(76, 220, 'crossed above — at the pyramidal decussation', { size: 9.5, fill: a61.ink }))
  p.push(f61Rrect(500, 194, 100, 32, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(550, 214, 'right', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 270, 560, 60, 8, a61.paper, a61.accent, 1.6))
  p.push(f61Txt(76, 292, 'spinothalamic lane', { size: 10.5, fill: a61.accent, bold: true }))
  p.push(f61Txt(76, 310, 'crossed 1–2 segments above entry — below the cut', { size: 9.5, fill: a61.ink }))
  p.push(f61Txt(76, 324, 'the loss starts 1–2 segments down — from about T12', { size: 9, fill: a61.conn }))
  p.push(f61Rrect(500, 284, 100, 32, 6, a61.teal, a61.teal, 1.4))
  p.push(f61Txt(550, 304, 'left', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 360, 560, 44, 8, a61.tintB, a61.tealInk, 1.4))
  p.push(f61Txt(340, 378, 'the untouched half keeps motor + fine touch + proprioception', { size: 10, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(340, 396, 'the receipt reads: right, right, right, left, right, left', { size: 10.5, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 434, 'ask of every lane one question: did it decussate above the cut?', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(380, 452, 'yes → ipsilateral · no → contralateral', { size: 10, fill: a61.ink, anchor: 'middle', bold: true }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Sol3(o: { aria: string }): string {
  const W = 760
  const H = 420
  const p: string[] = []
  p.push(f61Txt(380, 26, 'the tract ladder mini: entry, crossing, side', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  const rows: { tag: string; cross: string; note: string; side: string; color: string }[] = [
    { tag: 'DCML', cross: 'crosses in the caudal medulla', note: 'above every cord level', side: 'ipsilateral', color: a61.teal },
    { tag: 'lateral CST', cross: 'crosses at the pyramidal decussation', note: 'above every cord level', side: 'ipsilateral', color: a61.structure },
    { tag: 'STT', cross: 'crosses in the anterior white commissure', note: '1–2 segments above its entry', side: 'contralateral', color: a61.accent },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 70 + i * 80
    const r = rows[i]
    p.push(f61Rrect(60, y, 640, 60, 8, a61.paper, r.color, 1.6))
    p.push(f61Rrect(76, y + 16, 150, 28, 6, a61.tintA, r.color, 1.4))
    p.push(f61Txt(151, y + 35, r.tag, { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
    p.push(f61Txt(250, y + 28, r.cross, { size: 10, fill: a61.ink }))
    p.push(f61Txt(250, y + 46, r.note, { size: 9.5, fill: a61.tealInk }))
    p.push(f61Rrect(560, y + 14, 120, 32, 6, r.side === 'ipsilateral' ? a61.warn : a61.teal, a61.paper, 1.4))
    p.push(f61Txt(620, y + 35, r.side, { size: 10.5, fill: a61.white, anchor: 'middle', bold: true }))
  }
  p.push(f61Txt(380, 340, 'the side model: right cut → DCML right · lateral CST right · STT left', { size: 10, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 362, 'the receipt at T10 prices six signs from three lanes', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(380, 382, 'the at level band and the spared half close the census', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  return f61Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat601: Lesson = {
  id: 'anat-the-cords-tracts-and-the-hemisection-receipt',
  number: '6.1',
  title: 'The Cord’s Tracts with the Hemisection Receipt',
  concepts: [
    'gray matter horns',
    'dorsal column–medial lemniscus',
    'spinothalamic tract',
    'lateral corticospinal tract',
    'anterior white commissure',
    'pyramidal decussation',
    'conus medullaris',
    'Brown-Séquard syndrome',
  ],
  objectives: [
    'Recite the cord’s census — 8 + 12 + 5 + 5 + 1 = 31 segments — and price the conus medullaris at L1–L2 with the cauda equina below it.',
    'Draw the three ladders — dorsal column–medial lemniscus, spinothalamic and lateral corticospinal — each with its entry, its crossing address and its side of loss.',
    'Recompute the pyramid census: about 1 million fibers, 700,000 of them small myelinated at 1–4 µm — the 70% share — with 85% crossing inside Last’s 75 to 90 live range.',
    'Write the six-sign Brown-Séquard receipt for a right T10 hemisection and read its sides: right, right, right, left, right, left.',
    'Apply the side model to any level: ask whether each tract decussated above the lesion, and price the at-level band and the spared half.',
  ],
  prerequisites: ['anat-the-recurrent-laryngeal-honesty-priced'],
  sources: ['lasts-brainstem-ground', 'statpearls-spinal-cord', 'statpearls-brown-sequard', 'teachmeanatomy-ascending-tracts', 'moore-coa-register'],
  blocks: [
    {
      kind: 'para',
      text:
        'Chapter 5 walked the head and neck, and its last crossing — the recurrent laryngeal nerve’s wandering detour, honesty priced at the thorax — taught the book’s habit: name the line, find where it crossed, and the sign’s side answers itself. Chapter 6 now climbs into the skull’s own register, the neuroanatomy core; but the cord comes first, because the tracts are the body’s wiring diagram and the hemisection is the exam’s favourite receipt. The spinal cord is the great bidirectional cable of the central nervous system: upward it carries the body’s news, downward it carries the cortex’s commands, and every fiber in it obeys one side-model law — each tract crosses where it crosses, and the address of that crossing prices the side of every deficit below. The cable’s census is the first number of the lesson: 31 segments of wiring, counted 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal, each segment a rung where the body plugs in. Read the census, then the ladders, then the receipt — that is the lesson’s whole route.',
    },
    {
      kind: 'para',
      text:
        'The plan is mechanical on purpose. First the gross architecture: where the cord ends in the adult, what fills the space below it, and how the gray butterfly and the three white columns organise the traffic. Then the three ladders, one per tract: the dorsal column–medial lemniscus carrying fine touch, vibration and proprioception; the spinothalamic system carrying pain, temperature and crude touch; the lateral corticospinal tract carrying voluntary motor outflow. Each ladder is read the same way — entry, crossing, side of loss — because each tract’s crossing address is the fact that prices its sign. Finally the lesson’s spine: a right T10 hemisection cuts all three ladders on one side at once, and the six-sign receipt that follows is the single most examined page in cord neurology. Worked illustrations rehearse the arithmetic, the drill set rehearses the receipt, and the quiz audits both.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the spinal cord',
      text:
        '*The spinal cord* is said to be the cylinder of nervous tissue within the vertebral canal that joins the brain to the body: a bidirectional cable of 31 segments — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — carrying ascending sensory tracts, descending motor tracts and the segmental reflex wiring between. Thus, $8 + 12 + 5 + 5 + 1 = 31$ segments of cord, each dorsal root entering and each ventral root leaving at its own rung. In the adult the cylinder ends at the L1–L2 vertebral level; everything below is roots, not cord — a fact the ward prices daily at the lumbar puncture.',
    },
    { kind: 'heading', text: 'The cord’s gross architecture: the census and the butterfly' },
    {
      kind: 'para',
      text:
        'The adult cord is shorter than the column that houses it. The cylinder of cord tissue ends at the L1–L2 vertebral level, its tapered tip named the conus medullaris — not because the cord was built short, but because the vertebral column keeps growing after the cord finishes: the column’s growth outruns the cord’s, and the cord’s end climbs to the L1–L2 level by adulthood. Below the conus the canal is not empty; it carries the cauda equina, the horse’s tail of lumbosacral nerve roots drifting down toward their exits, bathed in the lumbar cistern’s cerebrospinal fluid. That arrangement is why the lumbar puncture is taken at the L3/L4 level: the needle enters a cistern of fluid and mobile roots — roots that slide aside — while the cord itself sits safely above. The census follows the same logic the receipt will: name the level, price what occupies it. At L1–L2 the occupant is the cord’s end; below, roots; and the needle’s address is chosen to meet the roots alone.',
    },
    {
      kind: 'para',
      text:
        'In section the cord shows its two tissues in one picture: the gray butterfly at the centre, the white columns around it. The butterfly’s wings are the cell stations. The dorsal horns receive the sensory entries — every dorsal root’s fibers arrive there; the ventral horns house the motor pools — every ventral root’s fibers leave from there; and a T1–L2 lateral horn is added to each side, the sympathetic preganglionic cells that send the autonomic outflow to the chain of ganglia beside the vertebrae. The white columns are the long traffic, divided into three corridors by the butterfly and the midline: the dorsal columns between the horns’ upper arms, the lateral columns on each side, the ventral columns between the lower arms. For example, read the columns by their cargo:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the dorsal columns climb with fine touch, vibration and proprioception — the dorsal column–medial lemniscus system of the next section',
        'the lateral columns carry the lateral corticospinal tract down and the spinothalamic tract up — the two lanes the hemisection receipt will cut',
        'the ventral columns carry the anterior corticospinal tract, the uncrossed motor remnant, and the crossing fibers of the spinothalamic system as they swap sides',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census re-derives itself',
      text:
        'A census memorised by rote decays; a census re-derived from its regions does not. Fix the five regional counts — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — and notice the one asymmetry the cord owns: the cervical region has 8 segments but the neck has 7 cervical vertebrae, because the first cervical nerve rides above its vertebra and an extra nerve, C8, is wedged between C7 and T1. The sum closes at 31 because each region closes at its own count, and any recital that does not sum to 31 has lost a region — the lost region names the missed rung, exactly as the receipt’s sides name the missed lane.',
    },
    {
      kind: 'equation',
      latex: '\\text{cord segments} = 8 + 12 + 5 + 5 + 1 = 31 \\tag{1}',
      note: 'the wiring’s own census: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — one extra cervical segment where C8 is wedged between C7 and T1.',
    },
    {
      kind: 'derivation',
      title: 'The segment census and the short cord',
      statement:
        'Derive the census and the cord’s end from one principle: the cord and the column grow on different clocks.',
      steps: [
        { label: 'Count by region', explanation: 'The cord is segmental, one rung per spinal nerve pair: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal. The sum is $8 + 12 + 5 + 5 + 1 = 31$ segments.' },
        { label: 'The one asymmetry', explanation: 'The cervical region counts 8 where the neck counts 7 vertebrae: the C8 nerve is wedged between C7 and T1, an extra rung the vertebrae do not own.' },
        { label: 'The clocks diverge', explanation: 'The vertebral column outgrows the cord: the cord’s end sits lower at birth and climbs to L1–L2 with growth, its adult tip the conus medullaris.' },
        { label: 'The roots pay the difference', explanation: 'The lumbosacral roots, once short, are stretched into the cauda equina — the lumbar cistern’s bundle — which is why a needle at L3/L4 meets mobile roots and fluid, never cord.' },
      ],
      result: 'The census closes at 31 segments; the cord itself ends at L1–L2 with the cauda equina below — one principle, three pinned facts.',
    },
    { kind: 'heading', text: 'The dorsal column–medial lemniscus: the fine-news ladder' },
    {
      kind: 'para',
      text:
        'The dorsal column–medial lemniscus system, the DCML, is the cord’s fine-news service: it carries fine touch, vibration and proprioception — the discriminative senses the exam prices and the ward tests with a tuning fork and a wisp of cotton. Its ladder is tall and patient. The first-order neuron lives in the dorsal root ganglion, and its axon enters the cord and turns upward without a synapse: the fibers climb the dorsal column on their own side, gracilis medially for the leg and cuneatus laterally for the arm, all the way into the caudal medulla. There, at the first relay, the fibers synapse in the nucleus gracilis and the nucleus cuneatus — the bumps the medulla wears as the gracile and cuneate tubercles — and the second-order axons, the internal arcuate fibers, swing across the midline as the sensory decussation. From that crossing the traffic is renamed the medial lemniscus, and it climbs to the VPL thalamus, where the third-order neuron carries it the last step to S1. Entry, relay, crossing, climb: the ladder’s four rungs, each with an address the hemisection will need.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The DCML ladder: the receptor feeds the dorsal root; the first-order axon climbs the dorsal column uncrossed to the nucleus gracilis and nucleus cuneatus in the caudal medulla — the first relay; the internal arcuate fibers decussate as the sensory decussation, and the medial lemniscus carries the crossed traffic to the VPL thalamus and S1. The crossing sits above every cord level, which is why a cord cut prices its DCML loss ipsilaterally.',
      svg: f61Fig1({ aria: 'the dorsal column medial lemniscus ladder with receptor, dorsal column, caudal medulla first relay, sensory decussation, medial lemniscus, VPL thalamus and S1 labelled' }),
    },
    {
      kind: 'para',
      text:
        'Two details of that ladder do clinical work. The first is the map’s posture: the body’s plan inside the dorsal columns is upside-down, standing on its head — the sacral midline fibers hug the midline, the lumbar and thoracic bands lie next, the cervical fibers run most lateral, bound for the cuneate side of the relay. A lesion pressing from the cord’s centre therefore meets the sacral band first, while a lesion attacking from outside meets the cervical arm of the map. The second is the crossing’s address: the sensory decussation sits in the caudal medulla, above every cord level without exception. So for any hemisection you will ever be asked about, the DCML fibers below the cut are still uncrossed, still ipsilateral, still carrying their own side’s news — cut them and the loss of vibration, proprioception and fine touch falls below the lesion on the lesion’s own side. That is the ladder’s receipt-line, and the side model will price it in full.',
    },
    { kind: 'heading', text: 'The spinothalamic system: the pain ladder and the 1–2 segment offset' },
    {
      kind: 'para',
      text:
        'The spinothalamic system — the anterolateral system of older texts — is the cord’s alarm service: pain, temperature and the crude touch that survives when the fine ladder is gone. Its ladder is short and quick, and its wiring is the opposite of the DCML’s in one decisive way: the crossing happens early. The first-order nociceptor fibers enter through the dorsal root and synapse at once in the dorsal horn — the second-order neuron lives there, in the cord itself, not in the medulla. That second-order axon then climbs 1–2 segments inside the cord, swings through the anterior white commissure to the other side, and only then joins the spinothalamic tract, which ascends contralaterally through the lateral columns to the VPL thalamus and S1. The offset is the ladder’s signature: between entry and crossing there is a climb of 1–2 segments, and everything the hemisection receipt says about pain begins in that small climb. Draw the ladder with the crossing 1–2 segments above the entry and the receipt’s contralateral half writes itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The spinothalamic ladder: the nociceptor enters the dorsal horn, where the second-order neuron lives; its axon climbs 1–2 segments and crosses in the anterior white commissure, and the crossed tract climbs contralaterally to the VPL thalamus and S1. The offset box prices the receipt: entries 1–2 segments below a right T10 cut are still uncrossed where the knife falls, so the left-side pain loss starts from about T12 down.',
      svg: f61Fig2({ aria: 'the spinothalamic ladder with nociceptor, dorsal horn second-order neuron, climb of 1 to 2 segments, anterior white commissure crossing, contralateral tract, VPL and S1, beside the 1 to 2 segment offset panel' }),
    },
    {
      kind: 'derivation',
      title: 'Why the contralateral pain loss starts 1–2 segments below',
      statement:
        'Derive the receipt’s contralateral line from the ladder alone: the crossing’s address and the offset fix both the side and the level of the pain deficit.',
      steps: [
        { label: 'The crossing is per entry', explanation: 'Each second-order axon crosses in the anterior white commissure, completing the swap 1–2 segments above its own entry — so the tract above any level is assembled from entries that crossed on the way up.' },
        { label: 'The lane must climb through the cut', explanation: 'A right T10 hemisection cuts the right spinothalamic lane; every crossed fiber of the left body that enters below the lesion must climb through the cut level, so the loss is contralateral and sweeps everything below.' },
        { label: 'The upper edge is the offset', explanation: 'The contralateral segments within 1–2 of the lesion are the borderline band — their fibers are mid-crossing around the cut — so the loss begins 1–2 segments below the level, from about T12 down for a right T10 cut.' },
        { label: 'The spared side of the story', explanation: 'Entries above the lesion crossed above it and climb away from the cut — the contralateral loss never rises above the offset band, and the at-level band belongs to the hemised segments themselves.' },
      ],
      result: 'The contralateral pain and temperature loss starts 1–2 segments below the hemisection and runs down the body — the anterior white commissure’s offset, priced as a level.',
    },
    {
      kind: 'para',
      text:
        'Read the two sensory ladders against each other and the cord’s most examinable asymmetry appears. The DCML crossed once and for all, in the caudal medulla, so its cord-level fibers are ipsilateral news on an ipsilateral lane; the STT crosses fresh at every entry, so its cord-level fibers are contralateral news on a contralateral lane — the same body carried twice, on opposite sides of the cord, in opposite lanes. That double crossing is what the exam calls dissociated sensory loss: a cord lesion can silence vibration and proprioception on one side while pain and temperature fall on the other, because the two modalities travel on opposite sides at every cord level. No other cord syndrome pairs the two halves so cleanly, and no stem prices a lesion’s level as sharply — the motor lane and the two sensory lanes each report their own side, and the receipt below collects all three testimonies.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 1–2 segment trap',
      text:
        'Do not price the contralateral pain loss at the lesion’s own level — the offset pushes it 1–2 segments lower, and a stem that asks for the highest lost dermatome wants the offset applied, not ignored. The complementary error is just as common: reading the at-level band — the segmental loss in the hemised segments themselves — as part of the contralateral deficit. The band belongs to the cut segments and sits on the lesion’s side; the sweeping pain loss belongs to the ladder and is contralateral, starting 1–2 segments down. Keep the two registers apart and the receipt reads cleanly at any level you are given.',
    },
    { kind: 'heading', text: 'The lateral corticospinal tract: the motor highway and the 85% split' },
    {
      kind: 'para',
      text:
        'The lateral corticospinal tract is the voluntary-motor highway, the cord’s widest descending lane. Its fibers are born in the motor cortex, funnel through the corona radiata into the internal capsule, sweep down the crus of the midbrain, thread the pons in scattered bundles, and gather again on the medulla’s ventral face as the pyramids — each pyramid carrying about 1 million fibers. At the medulla’s lower end the highway performs its defining act: the pyramidal decussation, where about 85% of those fibers swap sides — Last’s live range runs from 75 to 90%, and the lesson pins the teaching figure at 85%. The crossed fibers form the lateral corticospinal tract in the lateral columns; the uncrossed 15% continue as the anterior corticospinal tract in the ventral columns, crossing segmentally at their targets through the same anterior white commissure the pain ladder uses. The address of that great crossing is the tract’s whole clinical price: it sits above every cord level, so a cord lesion meets lateral-corticospinal fibers that have already swapped — and cuts them on the side of the body they now serve.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The corticospinal ladder: motor cortex → internal capsule → crus → pons → pyramid (about 1 million fibers per side) → the pyramidal decussation, where 85% cross — inside Last’s live range of 75 to 90% — to run as the lateral corticospinal tract; the uncrossed 15% form the anterior corticospinal tract. The census panel carries the small-fiber share: 700,000 of the million are small myelinated fibers of 1–4 µm — 70%.',
      svg: f61Fig3({ aria: 'the corticospinal ladder from motor cortex through internal capsule, crus, pons and pyramid to the pyramidal decussation with 85 percent crossing to the lateral tract and 15 percent staying as the anterior tract, beside the pyramid census and live range panels' }),
    },
    {
      kind: 'para',
      text:
        'The pyramid’s million fibers are not a uniform cable, and the census inside them is one of the lesson’s pinned numbers. About 700,000 of the million are small myelinated fibers of 1–4 µm — the 70% share — slow-conducting lines built for fine, sustained steering: the postural conversation with every distal joint, the tone that holds a hand steady. The remaining fibers run thicker and faster, the sprint lanes of the highway. The trade is the point: the pyramid spends most of its complement on slow, numerous fibers because skilled movement is mostly negotiation, not sprinting — and the conduction speeds of the two shares price the clinical picture, in which tone, posture and fractionated finger control fail together when the tract is cut. A cord lesion that severs the lateral corticospinal tract therefore reads as an upper-motor-neuron lesion below the cut: weakness with spasticity, brisk reflexes and an upgoing plantar response — the UMN signature the receipt lists as its motor line. The small-fiber share is derived below, because the arithmetic is the pin.',
    },
    {
      kind: 'derivation',
      title: 'The small-fiber share of the pyramid',
      statement:
        'Derive the pinned share from the census: the pyramid’s million, the small myelinated complement, and the percentage they own.',
      steps: [
        { label: 'The census', explanation: 'Last’s ground pins the pyramid at about $1{,}000{,}000$ fibers — the whole corticospinal complement of one side, gathered before the decussation.' },
        { label: 'The small complement', explanation: 'Of those, about $700{,}000$ are small myelinated fibers running 1–4 µm — the slow, numerous lanes built for fine steering and sustained tone.' },
        { label: 'The share', explanation: 'The small share is $700{,}000 / 1{,}000{,}000 = 0.70$ — 70% of the pyramid, the majority the tract spends on slow control rather than sprint.' },
      ],
      result: 'About 700,000 of each pyramid’s 1 million fibers are small myelinated fibers of 1–4 µm — a 70% share, pinned.',
    },
    {
      kind: 'equation',
      latex: '\\text{small-fiber share} = \\frac{700{,}000}{1{,}000{,}000} = 0.70 \\tag{2}',
      note: 'the pyramid’s small myelinated complement: 700,000 of 1 million fibers, running 1–4 µm — the 70% share that buys fine, sustained steering.',
    },
    { kind: 'heading', text: 'The hemisection receipt: Brown-Séquard at a right T10 hemisection' },
    {
      kind: 'para',
      text:
        'A hemisection is said to be a lesion that divides the cord into functionally separate halves, cutting every lane of one side while leaving the other intact — and the exam’s canonical case is the Brown-Séquard syndrome, a right T10 hemisection cutting all three tracts on the right. The side model answers it with one question per lane: did this tract decussate above the lesion? The DCML decussated in the caudal medulla — above every cord level — so its fibers below a right T10 cut are right-body fibers on the right side, and their loss is ipsilateral: vibration, proprioception and fine touch gone below the lesion on the right. The lateral corticospinal tract decussated at the pyramidal decussation — also above — so its loss is ipsilateral too: spastic UMN paresis below the lesion on the right. The spinothalamic lane has not decussated above; it crosses per entry, 1–2 segments above each entry, so the cut lands on a lane still collecting uncrossed fibers — and its loss is contralateral: pain and temperature gone from about T12 down on the left. Three lanes, one question, three priced answers.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The tract side-model: each lane with its cargo, its crossing address and the side of loss below a right T10 hemisection.',
      head: ['Tract', 'Carries', 'Crosses at', 'Side of loss below the cut'],
      rows: [
        ['dorsal column–medial lemniscus', 'fine touch, vibration, proprioception', 'the caudal medulla — above every cord level', 'right — ipsilateral'],
        ['lateral corticospinal tract', 'voluntary motor (UMN)', 'the pyramidal decussation — above every cord level', 'right — ipsilateral, spastic below'],
        ['spinothalamic tract', 'pain, temperature, crude touch', 'the anterior white commissure — per entry, 1–2 segments above', 'left — contralateral, from about T12 down'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The Brown-Séquard panel: the cord in section at T10 with the right half cut — the dorsal column lane, the lateral CST lane and the spinothalamic lane each marked — and the six-sign receipt beside it, its sides reading right, right, right, left, right, left.',
      svg: f61Fig4({ aria: 'the spinal cord in section at T10 with the right half hemisected, the dorsal column, lateral corticospinal and spinothalamic lanes marked, beside the six-sign Brown-Sequard receipt table with sides right right right left right left' }),
    },
    {
      kind: 'para',
      text:
        'Now walk the receipt itself, sign by sign, in the census order the panel fixes. First, below the lesion on the right: spastic UMN paresis — the lateral corticospinal line, crossed above, cut on the side it now serves. Second, below the lesion on the right again: loss of vibration, proprioception and fine touch — the dorsal column lane, crossed above, carrying right-body news on the right. Third, at the level on the right: a segmental LMN sign — the hemised segments lose their own ventral-horn pools and dorsal roots, so the muscles of those segments weaken, waste and lose their reflexes. Fourth, on the left: loss of pain and temperature from about T12 down — the spinothalamic lane, cut while still collecting uncrossed fibers, the offset pushing the level 1–2 segments down. Fifth, at the level on the right: a band of complete loss — every lane cut at once in the hemised segments, so all modalities drop in that narrow strip. Sixth, on the left: the untouched half — motor and special sense kept, the left lanes intact. The sides read, in order: right, right, right, left, right, left.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The six-sign receipt at a right T10 hemisection, in census order: the sign, its side and the line whose cut prices it.',
      head: ['Sign', 'Side', 'The cut that prices it'],
      rows: [
        ['spastic UMN paresis below T10', 'right', 'lateral corticospinal tract — decussated above'],
        ['loss of vibration, proprioception and fine touch below T10', 'right', 'dorsal column–medial lemniscus — decussated above'],
        ['segmental LMN sign at T10', 'right', 'the hemised segments — ventral horn and dorsal root'],
        ['loss of pain and temperature from about T12 down', 'left', 'spinothalamic tract — crossing 1–2 segments above entry'],
        ['band of complete loss at T10', 'right', 'all three lanes cut in the hemised segments'],
        ['motor and special sense spared on the left', 'left', 'the untouched half — every left lane intact'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The crossing trap',
      text:
        'The receipt’s three answers share one reflex: before pricing any deficit, ask where this tract crossed relative to this lesion. Above the pyramidal decussation a motor-line lesion prices its weakness on the opposite side; below it, on the same side — and the hemisection receipt lives below the crossing, so its motor line is ipsilateral. The same reflex re-runs per tract, not per lesion: the spinothalamic lane crosses fresh at every entry, so the identical knife stroke that spares nothing on the right prices its pain loss on the left. One lesion, three lanes, three side-answers — the crossing addresses, not the knife, decide.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Historical note — the physician who cut the cord',
      text:
        'The syndrome carries the name of the Mauritian-born physiologist Brown-Séquard, who through the 1850s cut animal cords in half and read the strange asymmetric deficit that followed: paralysis on the cut side, pain and temperature lost on the other. His experimental receipts were argued over for decades, but the side model survived every argument, and the eponym stuck to the cleanest version of the finding. The lesson’s receipt is his experiment written as a table — one hemisection, three lanes, six signs — and the exam still asks it in his name.',
    },
    {
      kind: 'para',
      text:
        'The untouched half closes the receipt and explains its exam value. The left hemicord keeps every lane it owns: the left lateral corticospinal tract still drives the left body, the left dorsal columns still carry left-body vibration and proprioception, and the left spinothalamic lane still carries right-body pain upward — so the right body keeps its pain and temperature while losing everything else below the cut, and the left body keeps its motor and fine senses while losing pain and temperature from about T12 down. One lesion, three lanes, six signs, two sides — and every stem on the receipt is answered by re-running the side model, not by recalling a table. That is why the receipt is the exam’s favourite: it cannot be memorised past understanding. Apply the side model at any level the stem offers — a left C8 hemisection, a right T4 — and the six signs re-price themselves with the level swapped in and the crossings unmoved.',
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — the segment census and the short cord',
      steps: [
        'Take the finding: a stem asks how many segments the adult spinal cord owns and why the cord ends above the column’s end.',
        'Now the census: count by region — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — and the sum is $8 + 12 + 5 + 5 + 1 = 31$ segments.',
        'So the asymmetry: the cervical region owns 8 segments where the neck owns 7 vertebrae — the C8 nerve is wedged between C7 and T1.',
        'Check the growth: the vertebral column outgrows the cord, so the adult cord ends at L1–L2 — the conus medullaris — with the cauda equina stretched below it.',
        'Hence the cord owns 31 segments and ends at L1–L2, the roots below pooled in the lumbar cistern where the L3/L4 needle meets them safely.',
      ],
      answer: '31 segments — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — with the cord ending at L1–L2 and the cauda equina below it.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the side-model walk for a right T10 hemisection',
      steps: [
        'Take the finding: a stem cuts the right half of the cord at T10 and asks for the deficits, side by side.',
        'Now the DCML: it decussated in the caudal medulla, above the cut — so the loss of vibration, proprioception and fine touch is ipsilateral, below T10 on the right.',
        'So the lateral corticospinal tract: it decussated at the pyramidal decussation, also above — so spastic UMN paresis is ipsilateral too, below T10 on the right.',
        'Check the STT: it crosses per entry, 1–2 segments above entry — so pain and temperature are lost contralaterally, starting 1–2 segments down, from about T12 on the left.',
        'Check the level itself: the hemised segments own a segmental LMN sign and a band of complete loss on the right, while the untouched left half keeps motor and special sense.',
        'Hence the receipt reads six signs — right, right, right, left, right, left — priced by one question per lane: did it decussate above the cut?',
      ],
      answer: 'Right spastic paresis and dorsal-column loss below, a right at-level LMN sign and band of complete loss, left pain and temperature loss from about T12 down — six signs, R/R/R/L/R/L.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the pyramid census and what the small fibers buy',
      steps: [
        'Take the finding: a stem prices the pyramid’s fibers and asks what share runs small and slow.',
        'Now the census: each pyramid carries about $1{,}000{,}000$ fibers — the gathered corticospinal complement of one side.',
        'So the small share: about $700{,}000$ of them are small myelinated fibers of 1–4 µm, and $700{,}000 / 1{,}000{,}000 = 0.70$ — the 70% share.',
        'Check the crossing: at the pyramidal decussation about 85% of the pyramid’s fibers swap sides — Last’s live range of 75 to 90% — leaving 15% uncrossed for the anterior tract.',
        'Hence the pyramid is a million-fiber cable, 70% small and slow by design and 85% about to cross — three pinned numbers with one clinical meaning: fine steering outnumbers sprint.',
      ],
      answer: 'About 1 million fibers per pyramid; 700,000 small myelinated at 1–4 µm — the 70% share; about 85% cross at the pyramidal decussation inside Last’s 75 to 90 range.',
    },
    { kind: 'heading', text: 'Exam corner: the receipt as stem shape' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG and FMGE ask the receipt directly — a hemisection level, a list of deficits, and the sides to match — and the tract table is their mark scheme. USMLE Step 1 frames it as lesion localisation: a cord section drawn in cross-section, three tracts shaded, and a sign to predict from the crossings. MCAT asks the decussation logic in survey form — which tract crosses where, and what the crossing does to the side of a deficit. NEXT joins the drill with the clinical packaging attached. The classic stem is one sentence long: loss of pain on one side and proprioception on the other — the Brown-Séquard signature — and it is answered by the side model in three moves: name the lane from the modality, ask where it crossed, price the side. The census and the pyramid numbers ride along as the stem’s arithmetic.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the framing is a rehearsal shape, not a citation. What the shape honestly earns is compression. Recite the receipt aloud — 31 segments; the conus at L1–L2; fine news ipsilateral, pain contralateral and offset 1–2 segments down; 1 million fibers a pyramid, 700,000 small at 1–4 µm, 70%; 85% crossing inside 75 to 90 — and every stem above answers from the same breath. The receipt also audits itself: a recital whose sides do not read right, right, right, left, right, left has swapped a lane, and the swapped lane names the misremembered crossing.',
    },
    {
      kind: 'formula',
      name: 'The segment census',
      latex: '\\text{cord segments} = 8 + 12 + 5 + 5 + 1 = 31',
      note: 'one rung per spinal nerve pair; one extra cervical rung where C8 is wedged between C7 and T1.',
    },
    {
      kind: 'formula',
      name: 'The tract-side law',
      latex: '\\text{side of loss} = \\text{lesion side} \\Leftrightarrow \\text{the tract decussated above the lesion}',
      note: 'DCML and lateral CST decussated above → ipsilateral; spinothalamic crosses per entry → contralateral, starting 1–2 segments down.',
    },
    {
      kind: 'formula',
      name: 'The pyramid census',
      latex: '\\text{pyramid} = 1{,}000{,}000 \\text{ fibers};\\ \\text{small} = 700{,}000 = 0.70',
      note: 'the small myelinated share runs 1–4 µm; about 85% of the pyramid crosses at the pyramidal decussation, inside Last’s 75 to 90 live range.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'gray matter horns', def: 'The butterfly’s cell stations: dorsal horns receiving the sensory entries, ventral horns housing the motor pools, and a lateral horn between T1 and L2 sending the sympathetic preganglionic outflow.' },
        { term: 'dorsal column–medial lemniscus', def: 'The fine-news ladder: fine touch, vibration and proprioception climb the dorsal column uncrossed, relay in the nucleus gracilis and nucleus cuneatus, cross as the internal arcuate fibers’ sensory decussation and climb as the medial lemniscus to the VPL and S1.' },
        { term: 'spinothalamic tract', def: 'The alarm ladder: pain, temperature and crude touch synapse in the dorsal horn, cross in the anterior white commissure 1–2 segments above entry and climb contralaterally to the VPL and S1.' },
        { term: 'lateral corticospinal tract', def: 'The voluntary-motor highway: about 85% of each pyramid’s fibers — inside Last’s live range of 75 to 90% — form it after the pyramidal decussation; its cord-level fibers have already swapped sides.' },
        { term: 'anterior white commissure', def: 'The spinothalamic lane’s crossing floor: the second-order axons swing through it 1–2 segments above their entry, which prices the receipt’s contralateral loss 1–2 segments below the lesion.' },
        { term: 'pyramidal decussation', def: 'The motor swap at the medulla’s lower end: about 85% of the pyramids’ fibers cross to form the lateral tract; the uncrossed 15% run on as the anterior corticospinal tract.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'conus medullaris', def: 'The cord’s tapered end at the L1–L2 vertebral level in the adult — the column’s growth outruns the cord’s, and the cord ends above the column’s lower reaches.' },
        { term: 'cauda equina', def: 'The horse’s tail of lumbosacral roots below the conus, bathed in the lumbar cistern — mobile roots a needle at L3/L4 meets safely, below the cord’s end.' },
        { term: 'lumbar cistern', def: 'The cerebrospinal pool of the lower canal, below the conus; the lumbar puncture’s target, holding roots rather than cord.' },
        { term: 'Brown-Séquard syndrome', def: 'The hemisection receipt: spastic UMN paresis and dorsal-column loss ipsilaterally below the lesion, a segmental LMN sign and band of complete loss at the level, and contralateral pain and temperature loss starting 1–2 segments down.' },
        { term: 'dissociated sensory loss', def: 'The signature pairing: vibration and proprioception lost on one side while pain and temperature fall on the other — the two ladders’ opposite crossings read at one level.' },
        { term: 'segmental LMN sign', def: 'The at-level lower-motor-neuron price: the hemised segments lose their ventral-horn pools and dorsal roots, so their muscles weaken, waste and lose their reflexes in a narrow band.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The cord’s tracts now close into one map, and the map is the receipt. The census counts the rungs — 8, 12, 5, 5, 1 — and the conus ends the cable at L1–L2; the fine ladder crosses once, in the caudal medulla; the alarm ladder crosses at every entry, 1–2 segments up; the motor highway crosses at the pyramidal decussation, 85% strong. Cut half the cord and the six signs read their sides without hesitation: right, right, right, left, right, left. Lesson 6.2, The Brainstem’s Levels Named, picks up the same lanes where they leave the cord: the pyramids counted here gather for their crossing there, the medial lemniscus climbs the stem’s side, and the cranial-nerve exits wait at their levels. When it asks which level owns which exit, the answer will be priced in exactly the crossing-and-side language you have just drilled.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the census, the ladders and the receipt',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the cord’s segment census, region by region, and verify the sum.',
              solution: [
                'Setup: the census closes as a sum, so count by region first.',
                'Now the regions: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.',
                'So the sum: $8 + 12 + 5 + 5 + 1 = 31$ — thirty-one rungs, one per spinal nerve pair.',
                'Check the asymmetry: the cervical region owns 8 where the neck owns 7 vertebrae — C8 is wedged between C7 and T1.',
                'Hence the census reads 8 + 12 + 5 + 5 + 1 = 31 segments.',
              ],
              answer: '8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — 8 + 12 + 5 + 5 + 1 = 31 segments.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The 31-segment bar: the census drawn to scale, with the conus at L1–L2 and the cauda equina below.',
                  svg: f61Sol1({ aria: 'the segment census bar with cervical 8, thoracic 12, lumbar 5, sacral 5 and coccygeal 1 summing to 31, and the conus and cauda equina noted below' }),
                },
              ],
            },
            {
              q: 'Name the gray butterfly’s three stations and what each houses.',
              solution: [
                'Setup: the butterfly divides the gray matter by job, so take the wings in order.',
                'Now the dorsal horns: they receive the sensory entries — every dorsal root arrives there.',
                'So the ventral horns: they house the motor pools — every ventral root leaves from there.',
                'Check the third station: a lateral horn is added between T1 and L2, the sympathetic preganglionic outflow.',
                'Hence dorsal horns receive, ventral horns issue, and the lateral horn carries the sympathetic line from T1 to L2.',
              ],
              answer: 'Dorsal horns — sensory entry; ventral horns — motor pools; lateral horn (T1 to L2) — sympathetic preganglionic outflow.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Where does the adult cord end, and why is a lumbar puncture taken at L3/L4?',
              solution: [
                'Setup: the cord and the column grow on different clocks, so answer in two moves.',
                'Now the end: the adult cord terminates at the L1–L2 level — the conus medullaris.',
                'So the below: the cauda equina’s mobile roots pool in the lumbar cistern beneath the conus.',
                'Check the needle: at L3/L4 the needle meets fluid and roots that slide aside — the cord sits safely above.',
                'Hence the cord ends at L1–L2 and the puncture is safe at L3/L4 because the cistern holds roots, not cord.',
              ],
              answer: 'The cord ends at L1–L2 (the conus medullaris); the L3/L4 puncture meets the lumbar cistern’s mobile roots, not cord.',
            },
            {
              q: 'List the dorsal column–medial lemniscus’s three modalities and name its first relay.',
              solution: [
                'Setup: the fine ladder’s cargo and relay are the two facts the exam pins, so fix them in order.',
                'Now the cargo: fine touch, vibration and proprioception — the discriminative senses.',
                'So the climb: the fibers ascend the dorsal column uncrossed, gracilis for the leg, cuneatus for the arm.',
                'Check the relay: they synapse in the nucleus gracilis and nucleus cuneatus of the caudal medulla — the first relay — before the internal arcuate fibers cross.',
                'Hence the DCML carries fine touch, vibration and proprioception, and its first relay is the medulla’s gracile and cuneate nuclei.',
              ],
              answer: 'Fine touch, vibration and proprioception; the first relay is the nucleus gracilis and nucleus cuneatus in the caudal medulla.',
            },
            {
              q: 'Name the two great decussations the lesson prices and say what each carries across.',
              solution: [
                'Setup: the two crossings differ in cargo and address, so take them one at a time.',
                'Now the sensory crossing: the internal arcuate fibers swap sides in the caudal medulla, carrying the dorsal columns’ fine news — the sensory decussation.',
                'So the motor crossing: the pyramidal decussation swaps about 85% of each pyramid’s fibers at the medulla’s lower end.',
                'Check the residue: the uncrossed 15% continue as the anterior corticospinal tract.',
                'Hence the sensory decussation carries the fine news across, and the pyramidal decussation carries about 85% of the motor line across.',
              ],
              answer: 'The sensory decussation (internal arcuate fibers, caudal medulla) and the pyramidal decussation (about 85% of the pyramids’ fibers); the 15% uncrossed run as the anterior tract.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Work the small-fiber share of the pyramid and say what it buys.',
              solution: [
                'Setup: the share is a fraction of the census, so fix the census first.',
                'Now the census: each pyramid carries about $1{,}000{,}000$ fibers.',
                'So the small complement: about $700{,}000$ run small and myelinated, at 1–4 µm.',
                'Check the arithmetic: $700{,}000 / 1{,}000{,}000 = 0.70$ — the 70% share.',
                'Hence 70% of the pyramid is small and slow — numerous fibers bought for fine steering rather than sprint.',
              ],
              answer: 'About 700,000 of 1 million fibers — 70% — run small and myelinated at 1–4 µm: the pyramid’s slow-control majority.',
            },
            {
              q: 'Explain the 1–2 segment offset: why does a right T10 hemisection begin its pain loss at about T12?',
              solution: [
                'Setup: the offset lives in the crossing’s address, so walk the lane’s wiring first.',
                'Now the crossing: each spinothalamic axon climbs 1–2 segments and crosses in the anterior white commissure above its entry.',
                'So the cut: the right T10 hemisection meets the lane while it still collects uncrossed fibers from 1–2 segments below.',
                'Check the level: the fibers mid-crossing around T10 serve the left body’s segments at about T11 to T12 — so the loss begins there and sweeps down.',
                'Hence the contralateral pain loss starts 1–2 segments below the lesion — from about T12 down for a right T10 cut.',
              ],
              answer: 'The lane crosses per entry 1–2 segments above entry; the cut catches fibers mid-crossing, so the left-side loss starts from about T12 down.',
            },
            {
              q: 'Why does the lateral horn exist only between T1 and L2, and what leaves it?',
              solution: [
                'Setup: the lateral horn is the sympathetic cord’s own station, so anchor both its range and its output.',
                'Now the range: the preganglionic sympathetic cells sit between T1 and L2 — the thoracolumbar outflow.',
                'So the output: their axons leave by the ventral roots and run to the sympathetic chain beside the vertebrae.',
                'Check the contrast: the rest of the cord has no lateral horn — the parasympathetic outflow belongs elsewhere, not to this lane.',
                'Hence the lateral horn spans T1 to L2 and issues the sympathetic preganglionic fibers to the chain.',
              ],
              answer: 'The lateral horn is the thoracolumbar sympathetic station (T1 to L2); its preganglionic axons leave via the ventral roots for the sympathetic chain.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Price the full six-sign receipt for a right T10 hemisection, sign by sign with sides.',
              solution: [
                'Setup: the receipt is three lanes plus the level itself, so walk the lanes first.',
                'Now the DCML: crossed above in the caudal medulla — vibration, proprioception and fine touch lost below on the right.',
                'So the lateral CST: crossed above at the pyramidal decussation — spastic UMN paresis below on the right.',
                'Check the STT: crossed 1–2 segments above entry — pain and temperature lost on the left from about T12 down.',
                'Check the level: a right segmental LMN sign and band of complete loss at T10, with the left half keeping motor and special sense.',
                'Hence the six signs read right, right, right, left, right, left — the receipt in census order.',
              ],
              answer: 'Right spastic paresis below; right dorsal-column loss below; right segmental LMN sign at T10; left pain and temperature loss from about T12 down; right band of complete loss; left motor and special sense spared — R/R/R/L/R/L.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The side-model strip: three lanes, one question each — did it decussate above the cut?',
                  svg: f61Sol2({ aria: 'the side model strip for a right T10 hemisection with the dorsal column and lateral corticospinal lanes pricing right and the spinothalamic lane pricing left' }),
                },
              ],
            },
            {
              q: 'Classify the at-level band: why does T10 itself show a segmental LMN sign and a band of complete loss?',
              solution: [
                'Setup: the level differs from the lanes below it, so separate the two registers.',
                'Now the LMN sign: the hemised segments lose their own ventral-horn pools and dorsal roots — muscles weaken, waste and lose reflexes at T10 itself.',
                'So the band: with all three lanes cut in those segments, every modality drops in a narrow strip of complete loss.',
                'Check the contrast: below the level the signs are tract signs; at the level they are segmental and complete.',
                'Hence the at-level band is a segmental register — LMN weakness plus complete sensory loss in the hemised segments themselves.',
              ],
              answer: 'At T10 the cut removes the segments’ own pools and roots (a segmental LMN sign) and all three lanes at once (a band of complete loss).',
            },
            {
              q: 'Mirror the receipt: price a left T10 hemisection from the side model, without re-deriving.',
              solution: [
                'Setup: the mirror swaps every side, so run the same three answers with sides flipped.',
                'Now the lanes crossed above: DCML and lateral CST losses fall on the left below the cut — spastic paresis and fine-news loss.',
                'So the STT: its loss falls on the right, from about T12 down.',
                'Check the level and the spared half: a left segmental LMN sign and band of complete loss at T10, with the right half keeping motor and special sense.',
                'Hence the mirrored receipt reads left, left, left, right, left, right — the crossings unmoved, the sides swapped.',
              ],
              answer: 'Left spastic paresis and fine-news loss below, a left at-level LMN sign and band, right pain and temperature loss from about T12 down — the receipt mirrored.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the side model into a one-lesion differential: why do three tracts give three side-answers at one cut?',
              solution: [
                'Setup: the differential is the crossings’ geography, so put the three addresses in one column.',
                'Now the two above-crossers: the DCML crossed in the caudal medulla and the lateral CST at the pyramidal decussation — both above every cord level, so both price ipsilateral loss.',
                'So the per-entry crosser: the STT crosses 1–2 segments above each entry, so a cord cut lands on uncrossed fibers and prices contralateral loss, offset applied.',
                'Check the ladder mini: the same three rows — address, above or not, side — price any level the stem offers.',
                'Check the pairing: the opposite sides of the two sensory losses are the dissociated sensory loss the exam prices.',
                'Hence three tracts give three side-answers because they cross at three different addresses — the side model, not the lesion, decides.',
              ],
              answer: 'DCML and lateral CST cross above the lesion (ipsilateral loss); the STT crosses per entry (contralateral loss, 1–2 segments down) — three addresses, three sides at one cut.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The tract-ladder mini: entry, crossing address and side for each lane.',
                  svg: f61Sol3({ aria: 'the tract ladder mini with DCML, lateral CST and STT rows showing crossing addresses and ipsilateral or contralateral sides' }),
                },
              ],
            },
            {
              q: 'Re-derive the pyramid census and state the conduction trade it represents.',
              solution: [
                'Setup: the census has three pinned numbers, so fix each in order.',
                'Now the count: each pyramid carries about $1{,}000{,}000$ fibers.',
                'So the small share: about $700{,}000$ small myelinated fibers of 1–4 µm — $0.70$, the 70% share.',
                'Check the crossing: about 85% of the pyramid swaps sides at the pyramidal decussation, inside Last’s 75 to 90 live range.',
                'Hence the pyramid is 1 million fibers, 70% small and slow, 85% about to cross — conduction speed traded for numbers.',
              ],
              answer: 'About 1 million fibers; 700,000 small myelinated at 1–4 µm (70%); about 85% cross — a slow, numerous majority bought for fine steering.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a bedside route that prices any hemisection the stem offers; justify each step by a census or a crossing.',
              solution: [
                'Setup: the route must re-derive the receipt, not recite it, so each step must close a count or fix an address.',
                'Now step 1, the level: read the stem’s level and mark the hemisected side — every sign is priced relative to that mark.',
                'So step 2, the lanes: for each lane ask the one question — did it decussate above the cut? — and price the side: above means ipsilateral, per-entry means contralateral with the 1–2 segment offset.',
                'Check step 3, the level itself: add the segmental LMN sign and the band of complete loss in the hemised segments, and the spared half that keeps motor and special sense.',
                'Check the audit: the sides must read three same-side signs, one contralateral sweep, one same-side band, one spared half — six signs, counted.',
                'Hence level, lanes, level-band: a 3-step route that prices any hemisection and audits its own census.',
              ],
              answer: 'Mark the level and side; price each lane by its crossing address (above → ipsilateral, per-entry → contralateral with the offset); close with the at-level band and the spared half — six signs, self-audited.',
            },
            {
              q: 'Audit the crossings: list every crossing the three lanes use with its address, and say what would change if the spinothalamic lane crossed 3 segments above entry instead of 1–2.',
              solution: [
                'Setup: the audit gathers the addresses and tests the offset’s role, so take them in that order.',
                'Now the addresses: the DCML crosses once in the caudal medulla; the lateral CST crosses at the pyramidal decussation; the STT crosses per entry in the anterior white commissure.',
                'So the test: with the offset widened to 3 segments, the borderline band widens — the contralateral pain loss would begin about 3 segments below the cut instead of 1–2.',
                'Check the invariants: the sides never change — the DCML and CST stay ipsilateral, the STT stays contralateral — only the offset’s level moves.',
                'Check the receipt: the six-sign census survives with its pain line’s upper edge pushed lower; the sides still read right, right, right, left, right, left.',
                'Hence three crossings price the receipt, and the offset sets the pain loss’s upper edge — widen it and the edge slides down.',
              ],
              answer: 'Caudal medulla, pyramidal decussation, anterior white commissure; with a 3-segment offset the contralateral pain edge would slide about 3 segments below the cut — sides unchanged, level lower.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the tracts and the receipt, 5 items',
      items: [
        {
          q: 'How many segments does the adult spinal cord own?',
          options: [
            'one for each presacral vertebra',
            '31 — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal',
            'the grown column’s vertebra count',
            'five regions of six segments each',
            '12 — the thoracic complement alone',
          ],
          answer: 1,
          explain:
            'The cord’s census closes as a regional sum: 8 + 12 + 5 + 5 + 1 = 31 segments, one rung per spinal nerve pair: option (b). Why the wrong options fail: (a) counts presacral vertebrae, not cord segments, and forgets the coccygeal rung; (c) prices the vertebral column, whose vertebrae outnumber the cord’s segments and whose growth outruns the cord itself; (d) invents a symmetric census no region carries — the counts are 8, 12, 5, 5 and 1; (e) names one region’s count as the whole. Only (b) closes the sum at 31 with the cervical 8 priced above the neck’s 7 vertebrae.',
        },
        {
          q: 'The second-order spinothalamic neuron decussates where?',
          options: [
            'in the caudal medulla, as the internal arcuate fibers',
            'at the pyramidal decussation, with the motor line',
            'in the anterior white commissure, 1–2 segments above its entry',
            'nowhere — the tract ascends ipsilaterally to the thalamus',
            'in the VPL thalamus, at the third-order synapse',
          ],
          answer: 2,
          explain:
            'The spinothalamic second-order neuron lives in the dorsal horn, and its axon climbs 1–2 segments before crossing in the anterior white commissure: option (c). Why the wrong options fail: (a) is the DCML’s crossing — the sensory decussation of the fine ladder, not the pain ladder’s; (b) is the corticospinal swap, a motor address; (d) inverts the tract’s whole point — the pain lane is defined by its contralateral climb; (e) prices the thalamic relay, which is third order and crosses nothing. Only (c) carries the per-entry crossing whose 1–2 segment offset prices the receipt’s contralateral level.',
        },
        {
          q: 'A right T10 hemisection prices the loss of vibration and proprioception below the lesion on which side, and why?',
          options: [
            'left — every sensory tract crosses in the cord',
            'left — the dorsal columns cross in the anterior white commissure',
            'right — the dorsal columns decussated above, in the caudal medulla',
            'bilateral — the columns split their cargo at every level',
            'neither — vibration and proprioception ride the spinothalamic lane',
          ],
          answer: 2,
          explain:
            'The dorsal columns climb uncrossed to the caudal medulla, cross there, and only then become the medial lemniscus — so a cord cut meets uncrossed, ipsilateral fibers: option (c). Why the wrong options fail: (a) borrows the spinothalamic rule and applies it to the wrong ladder; (b) misplaces the DCML’s crossing inside the cord — the anterior white commissure is the pain lane’s address; (d) invents a laminar split the columns do not perform — each column carries its own side only; (e) swaps the modality table — vibration and proprioception are the fine ladder’s cargo. Only (c) follows the crossing’s address to its side.',
        },
        {
          q: 'In the hemisection receipt, the contralateral pain and temperature loss begins:',
          options: [
            'at the lesion’s own level and rises from there',
            'a full body-length below the lesion',
            'in the sacral segments, climbing upward',
            '1–2 segments below the lesion — from about T12 down for a right T10 cut',
            'only after the second-order neuron reaches the thalamus',
          ],
          answer: 3,
          explain:
            'The offset is the ladder’s signature: fibers cross 1–2 segments above entry, so the cut catches the borderline band mid-crossing and the loss begins 1–2 segments below the level: option (d). Why the wrong options fail: (a) ignores the offset and reads the pain loss like a dorsal-column sign; (b) invents a distance no tract table carries; (c) reverses the sweep — the loss runs downward from the offset band, not upward from the sacrum; (e) waits for a relay that happens far above the cord and prices nothing at the lesion. Only (d) applies the 1–2 segment offset that the anterior white commissure fixes.',
        },
        {
          q: 'About how many fibers does each pyramid carry, and how many of them are the small myelinated fibers of 1–4 µm?',
          options: [
            'a hundred thousand in all, all small',
            '1 million in all, all large and fast',
            '700,000 in all, all small and slow',
            '1 million in all, with the small share about a tenth',
            'about 1 million, of which about 700,000 — the 70% share — are small myelinated fibers of 1–4 µm',
          ],
          answer: 4,
          explain:
            'Last’s census prices the pyramid at about 1 million fibers, and the small myelinated complement at about 700,000 running 1–4 µm — a 70% share: option (e). Why the wrong options fail: (a) undersells the census by an order of magnitude; (b) makes the pyramid a sprint cable, when its majority is slow by design; (c) prices the small share as the whole count, erasing the thick fast lanes; (d) drops the share tenfold — the small fibers own 70%, not a tenth. Only (e) carries the pinned pair: 1 million total, 700,000 small — the arithmetic the exercises rehearse.',
        },
      ],
    },
  ],
}
