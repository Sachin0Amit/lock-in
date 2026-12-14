import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 4.1 · The Wall and the Hernia Craft — seat A
   Vivid palette + svg helpers, all prefixed anat4A (collision-safe).
   Orchestrator-written (the runs 5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat4APAL = {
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

const anat4AFONT = 'system-ui, sans-serif'

function anat4ASvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat4AFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat4APAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat4ATxt(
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
  const fill = opts.fill ?? anat4APAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat4ALine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat4ADot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat4AArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat4ARrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat4ALabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat4ARrect(x, y - 15, wBox, 22, 11, anat4APAL.tintB, color, 1.4) +
    anat4ATxt(x + wBox / 2, y, s, { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat4AFig1(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(anat4ATxt(410, 26, 'the six layer stack of the anterior abdominal wall, in section', 13.5, anat4APAL.ink, 'middle', '700'))
  const layers: Array<[string, string]> = [
    ['1 · skin', anat4APAL.structure],
    ['2 · superficial fascia', anat4APAL.teal],
    ['3 · muscles and aponeuroses', anat4APAL.mid],
    ['4 · transversalis fascia', anat4APAL.conn],
    ['5 · extraperitoneal fat', anat4APAL.accent],
    ['6 · peritoneum', anat4APAL.warn],
  ]
  let y = 60
  for (const [lab, c] of layers) {
    p.push(anat4ARrect(120, y, 470, 56, 8, anat4APAL.paper, c, 2.2))
    p.push(anat4ATxt(136, y + 33, lab, { size: 13, fill: c, bold: true }))
    p.push(anat4ALine(600, y + 28, 640, y + 28, c, 1.6))
    y += 70
  }
  p.push(anat4ATxt(660, 84, 'the barrier the', { size: 11.5, fill: anat4APAL.ink }))
  p.push(anat4ATxt(660, 102, 'hernia crosses', { size: 11.5, fill: anat4APAL.ink }))
  p.push(anat4ATxt(660, 132, 'Camper fatty out,', { size: 11, fill: anat4APAL.tealInk }))
  p.push(anat4ATxt(660, 150, 'Scarpa membranous in', { size: 11, fill: anat4APAL.tealInk }))
  p.push(anat4ATxt(660, 248, 'the muscular engine:', { size: 11, fill: anat4APAL.tealInk }))
  p.push(anat4ATxt(660, 266, '3 flat muscles + rectus', { size: 11, fill: anat4APAL.tealInk }))
  p.push(anat4ATxt(660, 388, 'the hernia must breach', { size: 11, fill: anat4APAL.warn }))
  p.push(anat4ATxt(660, 406, '4, 5 and 6 to enter', { size: 11, fill: anat4APAL.warn }))
  p.push(anat4ATxt(410, 488, 'read the stack top to bottom: the deeper the layer, the tighter the seal', 11.5, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

function anat4AFig2(o: { aria: string }): string {
  const W = 820
  const H = 470
  const p: string[] = []
  p.push(anat4ATxt(410, 26, 'the rectus sheath: all 3 aponeuroses above the arcuate line, none below', 13.5, anat4APAL.ink, 'middle', '700'))
  // panel A: above the arcuate line
  p.push(anat4ARrect(60, 60, 320, 300, 10, anat4APAL.paper, anat4APAL.structure, 2))
  p.push(anat4ATxt(220, 88, 'ABOVE the arcuate line', { size: 12.5, fill: anat4APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat4ARrect(90, 110, 260, 40, 6, anat4APAL.tintA, anat4APAL.conn, 1.8))
  p.push(anat4ATxt(220, 136, 'external oblique aponeurosis', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ARrect(90, 158, 260, 40, 6, anat4APAL.tintB, anat4APAL.accent, 1.8))
  p.push(anat4ATxt(220, 184, 'internal oblique: splits in 2', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ARrect(90, 230, 260, 34, 6, anat4APAL.paper, anat4APAL.structure, 1.8))
  p.push(anat4ATxt(220, 252, 'RECTUS abdominis sits here', { size: 11.5, fill: anat4APAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4ARrect(90, 272, 260, 40, 6, anat4APAL.tintB, anat4APAL.accent, 1.8))
  p.push(anat4ATxt(220, 292, 'internal oblique: the other half', { size: 11, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(220, 328, '+ transversus aponeurosis behind', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(220, 344, 'the posterior wall: complete', { size: 11.5, fill: anat4APAL.tealInk, anchor: 'middle', bold: true }))
  // panel B: below the arcuate line
  p.push(anat4ARrect(440, 60, 320, 300, 10, anat4APAL.paper, anat4APAL.warn, 2))
  p.push(anat4ATxt(600, 88, 'BELOW the arcuate line', { size: 12.5, fill: anat4APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat4ARrect(470, 110, 260, 40, 6, anat4APAL.tintA, anat4APAL.conn, 1.8))
  p.push(anat4ATxt(600, 136, 'all 3 aponeuroses run in FRONT', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ARrect(470, 170, 260, 34, 6, anat4APAL.paper, anat4APAL.structure, 1.8))
  p.push(anat4ATxt(600, 192, 'RECTUS abdominis sits here', { size: 11.5, fill: anat4APAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4ARrect(470, 214, 260, 44, 6, anat4APAL.paper, anat4APAL.teal, 1.8))
  p.push(anat4ATxt(600, 242, 'transversalis fascia ONLY behind', { size: 11.5, fill: anat4APAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(600, 288, 'the posterior wall: bare', { size: 12, fill: anat4APAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(600, 312, 'the sheath has spent itself', { size: 11, fill: anat4APAL.mid, anchor: 'middle' }))
  // the arcuate line marker
  p.push(anat4ALine(60, 396, 760, 396, anat4APAL.accent, 2.6, '8 5'))
  p.push(anat4ATxt(410, 384, 'the arcuate line: midway between umbilicus and pubic symphysis', { size: 12, fill: anat4APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(410, 434, 'why it matters: below the line the rectus rests on transversalis fascia alone', 11.5, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

function anat4AFig3(o: { aria: string }): string {
  const W = 860
  const H = 540
  const p: string[] = []
  p.push(anat4ATxt(430, 26, 'the inguinal canal: a 4 cm corridor through the lower wall', 13.5, anat4APAL.ink, 'middle', '700'))
  // the ligament as the floor line
  p.push(anat4ALine(90, 400, 770, 400, anat4APAL.ink, 2.8))
  p.push(anat4ATxt(88, 424, 'ASIS', { size: 11.5, fill: anat4APAL.ink }))
  p.push(anat4ATxt(738, 424, 'pubic tubercle', { size: 11.5, fill: anat4APAL.ink, anchor: 'end' }))
  p.push(anat4ATxt(430, 424, 'the inguinal ligament (the floor)', { size: 11.5, fill: anat4APAL.tealInk, anchor: 'middle' }))
  // the canal corridor
  p.push(anat4ARrect(200, 200, 440, 150, 14, anat4APAL.tintA, anat4APAL.structure, 2.4))
  p.push(anat4ATxt(420, 232, 'THE CANAL · 4 cm long', { size: 13, fill: anat4APAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(420, 262, 'anterior wall: external oblique aponeurosis', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(420, 288, 'roof: arching internal oblique + transversus', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(420, 314, 'floor: the ligament below · posterior: transversalis fascia', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  // deep ring
  p.push(anat4ADot(200, 275, 13, anat4APAL.paper, anat4APAL.accent))
  p.push(anat4ATxt(196, 148, 'the DEEP ring', { size: 12, fill: anat4APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(196, 166, '1.25 cm above the', { size: 11, fill: anat4APAL.accent, anchor: 'middle' }))
  p.push(anat4ATxt(196, 182, 'mid inguinal point', { size: 11, fill: anat4APAL.accent, anchor: 'middle' }))
  // superficial ring
  p.push(anat4ADot(640, 275, 13, anat4APAL.paper, anat4APAL.conn))
  p.push(anat4ATxt(644, 148, 'the SUPERFICIAL ring', { size: 12, fill: anat4APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(644, 166, 'a triangular gap in the', { size: 11, fill: anat4APAL.conn, anchor: 'middle' }))
  p.push(anat4ATxt(644, 182, 'external oblique aponeurosis', { size: 11, fill: anat4APAL.conn, anchor: 'middle' }))
  // the cord inside
  p.push(anat4AArrow(214, 275, 626, 275, anat4APAL.teal, 2.6))
  p.push(anat4ATxt(420, 364, 'the spermatic cord (or round ligament) runs the corridor', { size: 11.5, fill: anat4APAL.tealInk, anchor: 'middle' }))
  p.push(anat4ATxt(420, 384, 'downward · forward · medial', { size: 11.5, fill: anat4APAL.tealInk, anchor: 'middle', bold: true }))
  // the conjoint tendon note
  p.push(anat4ALine(660, 360, 620, 320, anat4APAL.sep, 1.6))
  p.push(anat4ATxt(664, 366, 'the conjoint tendon', { size: 11, fill: anat4APAL.mid }))
  p.push(anat4ATxt(664, 382, 'buttresses the back', { size: 11, fill: anat4APAL.mid }))
  p.push(anat4ATxt(430, 488, 'the corridor is the wall carrying its own weakness gently: each wall contributes, none collides', 11.5, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

function anat4AFig4(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(anat4ATxt(430, 26, 'the hernia geography: the inferior epigastric vessels are the referee', 13.5, anat4APAL.ink, 'middle', '700'))
  // Hesselbach triangle
  p.push(`<polygon points="330,120 560,120 560,400" fill="${anat4APAL.tintA}" stroke="${anat4APAL.conn}" stroke-width="2.4"/>`)
  p.push(anat4ATxt(470, 150, 'HESSELBACH triangle', { size: 12.5, fill: anat4APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(470, 172, 'the DIRECT hernia door', { size: 12, fill: anat4APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(470, 196, 'medial of the referee', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(470, 216, 'acquired · never the scrotum', { size: 11, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  // referee vessels
  p.push(anat4ALine(560, 120, 560, 400, anat4APAL.warn, 3))
  p.push(anat4ADot(560, 260, 5, anat4APAL.warn))
  p.push(anat4ATxt(574, 300, 'the inferior', { size: 11.5, fill: anat4APAL.warn, bold: true }))
  p.push(anat4ATxt(574, 318, 'epigastric vessels', { size: 11.5, fill: anat4APAL.warn, bold: true }))
  p.push(anat4ATxt(574, 336, 'THE REFEREE', { size: 11, fill: anat4APAL.warn, bold: true }))
  // indirect door
  p.push(anat4ADot(560, 130, 14, anat4APAL.paper, anat4APAL.accent))
  p.push(anat4ATxt(560, 106, 'the DEEP RING', { size: 12, fill: anat4APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(700, 150, 'INDIRECT hernia', { size: 12, fill: anat4APAL.accent, bold: true }))
  p.push(anat4ATxt(700, 170, 'through the ring,', { size: 11, fill: anat4APAL.ink }))
  p.push(anat4ATxt(700, 186, 'lateral of the referee', { size: 11, fill: anat4APAL.ink }))
  p.push(anat4ATxt(700, 202, 'congenital tunnel', { size: 11, fill: anat4APAL.ink }))
  p.push(anat4ATxt(700, 218, 'can reach the scrotum', { size: 11, fill: anat4APAL.ink }))
  // the ligament + femoral below
  p.push(anat4ALine(330, 400, 660, 400, anat4APAL.ink, 2.8))
  p.push(anat4ATxt(330, 422, 'the inguinal ligament', { size: 11.5, fill: anat4APAL.ink }))
  p.push(anat4ADot(620, 430, 10, anat4APAL.paper, anat4APAL.warn))
  p.push(anat4ATxt(620, 460, 'FEMORAL hernia', { size: 12, fill: anat4APAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(620, 478, 'below the ligament,', { size: 11, fill: anat4APAL.ink, anchor: 'middle' }))
  p.push(anat4ATxt(620, 494, 'medial to the femoral vein', { size: 11, fill: anat4APAL.ink, anchor: 'middle' }))
  p.push(anat4ATxt(620, 510, 'rigid ring: strangulation prices in', { size: 11, fill: anat4APAL.warn, anchor: 'middle' }))
  // rectus edge label
  p.push(anat4ALine(330, 120, 330, 400, anat4APAL.structure, 2.6))
  p.push(anat4ATxt(318, 260, 'the rectus edge', { size: 11.5, fill: anat4APAL.structure, anchor: 'end', bold: true }))
  p.push(anat4ATxt(318, 278, '(the medial border)', { size: 10.5, fill: anat4APAL.structure, anchor: 'end' }))
  p.push(anat4ATxt(430, 540, 'three doors, one referee: read the side of the vessels and the door names itself', 11.5, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

function anat4ASol1(o: { aria: string }): string {
  const W = 760
  const H = 330
  const p: string[] = []
  p.push(anat4ATxt(380, 28, 'the 3 3 2 1 census of the cord, drawn', 12.5, anat4APAL.ink, 'middle', '700'))
  const rows: Array<[string, string[], string]> = [
    ['3 ARTERIES', ['testicular', 'cremasteric', 'artery of the vas'], anat4APAL.warn],
    ['3 VEINS', ['the pampiniform plexus, woven', 'around the testicular artery', ''], anat4APAL.conn],
    ['2 NERVES', ['genital branch of genitofemoral', 'sympathetic fibres', ''], anat4APAL.teal],
    ['1 DUCT', ['the vas deferens, palpable as a cord', 'in the scrotum', ''], anat4APAL.structure],
  ]
  let y = 66
  for (const [head, items, c] of rows) {
    p.push(anat4ARrect(60, y - 20, 150, 46, 8, anat4APAL.tintB, c, 2))
    p.push(anat4ATxt(135, y + 8, head, { size: 12.5, fill: c, anchor: 'middle', bold: true }))
    p.push(anat4ATxt(228, y - 2, items[0], { size: 11.5, fill: anat4APAL.ink }))
    p.push(anat4ATxt(228, y + 16, items[1], { size: 11.5, fill: anat4APAL.ink }))
    y += 62
  }
  p.push(anat4ATxt(380, 300, 'the wall echoed in miniature: each cord fascia remembers the muscle that made it', 11, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

function anat4ASol2(o: { aria: string }): string {
  const W = 760
  const H = 360
  const p: string[] = []
  p.push(anat4ATxt(380, 28, 'indirect vs direct: the referee decides, side by side', 12.5, anat4APAL.ink, 'middle', '700'))
  // left panel: indirect
  p.push(anat4ARrect(50, 60, 320, 240, 10, anat4APAL.paper, anat4APAL.accent, 2))
  p.push(anat4ATxt(210, 88, 'INDIRECT', { size: 13, fill: anat4APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4ADot(210, 130, 12, anat4APAL.paper, anat4APAL.accent))
  p.push(anat4ATxt(210, 160, 'through the deep ring', { size: 11.5, fill: anat4APAL.ink, anchor: 'middle' }))
  p.push(anat4ATxt(210, 184, 'LATERAL of the epigastrics', { size: 11.5, fill: anat4APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(210, 212, 'born with a patent processus', { size: 11, fill: anat4APAL.ink, anchor: 'middle' }))
  p.push(anat4ATxt(210, 230, 'can slide to the scrotum', { size: 11, fill: anat4APAL.ink, anchor: 'middle' }))
  p.push(anat4ATxt(210, 262, 'the congenital tunnel', { size: 11, fill: anat4APAL.accent, anchor: 'middle' }))
  // right panel: direct
  p.push(anat4ARrect(390, 60, 320, 240, 10, anat4APAL.paper, anat4APAL.conn, 2))
  p.push(anat4ATxt(550, 88, 'DIRECT', { size: 13, fill: anat4APAL.conn, anchor: 'middle', bold: true }))
  p.push(`<polygon points="470,120 640,120 640,250" fill="${anat4APAL.tintA}" stroke="${anat4APAL.conn}" stroke-width="2"/>`)
  p.push(anat4ATxt(556, 270, 'through Hesselbach, MEDIAL of the referee', { size: 11.5, fill: anat4APAL.ink, anchor: 'middle' }))
  p.push(anat4ATxt(556, 290, 'acquired, never the scrotum', { size: 11, fill: anat4APAL.ink, anchor: 'middle' }))
  // referee between
  p.push(anat4ALine(376, 60, 376, 300, anat4APAL.warn, 3))
  p.push(anat4ATxt(380, 322, 'the inferior epigastric vessels: name the side, name the hernia', 11.5, anat4APAL.warn, 'middle', '700'))
  p.push(anat4ATxt(380, 348, 'both cross the same stack; the geography, not the tissue, names the disease', 11, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

function anat4ASol3(o: { aria: string }): string {
  const W = 760
  const H = 340
  const p: string[] = []
  p.push(anat4ATxt(380, 28, 'the femoral ring and why its neck strangles', 12.5, anat4APAL.ink, 'middle', '700'))
  // the ring
  p.push(anat4ARrect(240, 80, 280, 150, 12, anat4APAL.tintA, anat4APAL.warn, 2.6))
  p.push(anat4ATxt(380, 108, 'the FEMORAL RING', { size: 12.5, fill: anat4APAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4ATxt(380, 134, 'front: the inguinal ligament', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(380, 158, 'back: the pectineal ligament', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(380, 182, 'inner: the lacunar ligament', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4ATxt(380, 206, 'outer: the femoral vein septum', { size: 11.5, fill: anat4APAL.inkOnPaper, anchor: 'middle' }))
  // borders are rigid
  p.push(anat4ALine(240, 250, 520, 250, anat4APAL.ink, 2.6))
  p.push(anat4ATxt(240, 276, 'the inguinal ligament above, unyielding', { size: 11.5, fill: anat4APAL.ink }))
  // the vein beside
  p.push(anat4ADot(540, 155, 16, anat4APAL.paper, anat4APAL.warn))
  p.push(anat4ATxt(566, 160, 'the femoral vein', { size: 11.5, fill: anat4APAL.warn, bold: true }))
  p.push(anat4ATxt(566, 178, 'shares the wall', { size: 10.5, fill: anat4APAL.mid }))
  p.push(anat4ATxt(380, 312, 'four rigid borders + a narrow neck: a hernia here cannot be coaxed back', 11.5, anat4APAL.warn, 'middle', '700'))
  p.push(anat4ATxt(380, 330, 'which is why the femoral hernia is the strangulation emergency of the groin', 11, anat4APAL.tealInk, 'middle'))
  return anat4ASvg(W, H, o.aria, p.join(''))
}

export const lessonAnat401: Lesson = {
  id: 'anat-the-wall-and-the-hernia-craft',
  number: '4.1',
  title: 'The Wall and the Hernia Craft',
  concepts: [
    'anterior abdominal wall',
    'rectus sheath',
    'inguinal canal',
    'Hesselbach triangle',
    'indirect and direct hernia',
    'femoral hernia',
  ],
  objectives: [
    'Stack the anterior abdominal wall from skin to peritoneum in its 6 named layers, with the superficial fascia split into Camper and Scarpa.',
    'Weave the rectus sheath from its 3 aponeuroses and place the arcuate line where the posterior wall fails.',
    'Walk the inguinal canal: 4 cm from deep ring to superficial ring, 4 named walls, and the cord carrying its 3 3 2 1 census.',
    'Referee a hernia against the inferior epigastric vessels: indirect lateral through the ring, direct medial through Hesselbach, femoral below the ligament.',
    'Price the emergencies: the femoral ring that strangles and the processus vaginalis that never closed.',
  ],
  prerequisites: ['anat-the-surface-anatomy-with-the-auscultation-points'],
  blocks: [
    { kind: 'heading', text: 'The six layer stack' },
    {
      kind: 'para',
      text:
        'The thoracic wall taught in lesson 3.1 was a cage: ribs, spaces, a bundle to spare. The anterior abdominal wall is its opposite temperament — no bones, no cage, a flexible sheet of muscle and fascia stretched between the rib cage above and the pelvis below, holding the viscera in by tension alone. That difference in construction is the whole personality of this lesson: a wall built from soft layers is a wall that can yield, and a wall that can yield is a wall through which a hernia can travel. Every structure this lesson names exists to manage that yielding — the muscles to move it, the sheaths to channel it, the rings and canals to direct it, and the referee vessels to name the place where it finally gave way.',
    },
    {
      kind: 'para',
      text:
        'Read the wall as a stack, because every incision, every hernia and every infection is priced layer by layer. From outside in, the stack runs 6 deep: the skin; the superficial fascia; the muscles and their aponeuroses; the transversalis fascia; the extraperitoneal fat; and the peritoneum. The first layer is familiar territory. The second deserves its own sentence: the superficial fascia is itself doubled, an outer fatty sheet called Camper and an inner membranous sheet called Scarpa — and Scarpa continues downward into the perineum and thigh, which is why a superficial infection can travel along it to places the incision never touched.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The six layer stack in section: skin, superficial fascia (Camper fatty, Scarpa membranous), muscles and aponeuroses, transversalis fascia, extraperitoneal fat, peritoneum — the hernia must breach the deepest three to enter the cavity.',
      svg: anat4AFig1({ aria: 'a stacked section of six named layers of the anterior abdominal wall from skin down to peritoneum with side notes naming the superficial split and the muscular engine' }),
    },
    {
      kind: 'para',
      text:
        'The deepest three layers are the wall’s security system. Transversalis fascia lines the whole inner surface of the muscular wall — it is the layer that pouts through the deep inguinal ring to make the cord’s innermost coat. The extraperitoneal fat pads it. The peritoneum closes the stack. A hernia is, in stack language, a defection: some intra-abdominal content pushes peritoneum ahead of it through a gap in the layers above, and the sac it carries is peritoneum itself. Count the stack aloud — skin, superficial, muscle, transversalis, fat, peritoneum — because every incision plan in general surgery reads the same list from the outside in.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The wall’s stack, formally',
      text:
        'The anterior abdominal wall is said to be a 6 layer stratified sheet if, from superficial to deep, it consists of skin, superficial fascia (Camper then Scarpa), muscle with aponeurosis, transversalis fascia, extraperitoneal fat and peritoneum. Thus, any structure crossing the wall crosses all 6, and any sac lined by peritoneum is a hernia regardless of where it exits.',
    },
    { kind: 'heading', text: 'The muscles and the sheath' },
    {
      kind: 'para',
      text:
        'The muscular engine is a flat three plus a vertical one. For example, the three flat muscles stack like plywood, each with its own fibre direction:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the external oblique, whose fibres run downward and forward — hands-in-pockets direction — ending in the broad aponeurosis that makes the superficial ring and the inguinal ligament;',
        'the internal oblique, whose fibres run upward and forward, at right angles to its partner, splitting to wrap the rectus;',
        'the transversus abdominis, whose fibres run transverse, the deepest and thinnest, its aponeurosis joining the sheath.',
      ],
    },
    {
      kind: 'para',
      text:
        'Rectus abdominis runs vertically down the midline, segmented by its tendinous intersections into the washboard blocks, enclosed in its own private sleeve: the rectus sheath. The sheath is woven entirely from the three flat muscles’ aponeuroses, and the weaving has a rule. Above the arcuate line, the internal oblique aponeurosis splits — one lamina in front of the rectus, one behind — so the external oblique joins the front and the transversus joins the back: the posterior wall is complete. Below the arcuate line, the split stops: all three aponeuroses pass in front of the rectus together, and behind it the rectus rests on transversalis fascia alone. The arcuate line sits midway between the umbilicus and the pubic symphysis, and it is drawn exactly where the posterior sheath fails.',
    },
    {
      kind: 'derivation',
      title: 'Why the posterior sheath fails below the arcuate line',
      statement:
        'Derive the sheath’s sunset from the aponeuroses’ geometry instead of memorising it: the posterior wall exists only while an aponeurosis agrees to run behind the muscle.',
      steps: [
        { label: 'The raw materials', explanation: 'The sheath has 3 aponeuroses to spend: external oblique, internal oblique (which can split) and transversus. The rectus must sit inside their weave.' },
        { label: 'The upper arrangement', explanation: 'Above the arcuate line the internal oblique splits, sending half behind the rectus, and the transversus follows: front = external + half internal, back = half internal + transversus — a complete posterior wall.' },
        { label: 'The midline cost', explanation: 'A posterior lamina behind the rectus must reach the midline to meet its partner; in the lower abdomen the flat muscles’ fleshy bellies crowd in and their aponeuroses cannot span behind without thinning to nothing.' },
        { label: 'The economy that results', explanation: 'Below the arcuate line all 3 aponeuroses take the front route, the posterior wall is left to transversalis fascia alone, and the transition is a line, not a gradient — the arcuate line.' },
        { label: 'The clinical echo', explanation: 'Below that line a midline incision meets rectus on bare transversalis fascia, and a Spigelian hernia (through the arcuate line’s edge) trades on exactly this thinning.' },
      ],
      result: 'The posterior sheath fails below the arcuate line because no aponeurosis can be spared to run behind the rectus there; all 3 pass in front, and transversalis fascia holds the back alone.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The rectus sheath in two panels: above the arcuate line all 3 aponeuroses contribute to a complete posterior wall; below it they pass in front and the rectus rests on transversalis fascia alone.',
      svg: anat4AFig2({ aria: 'two panels of the rectus sheath above and below the arcuate line showing three aponeuroses wrapping the rectus above and running only in front below with transversalis fascia behind' }),
    },
    {
      kind: 'formula',
      name: 'The sheath rule',
      latex: '\\text{posterior wall} = \\text{complete above the arcuate line} \\; - \\; \\text{3 aponeuroses below it}',
      note: 'Above: external + split internal in front, split internal + transversus behind. Below: all 3 in front; transversalis fascia holds the back alone.',
    },
    { kind: 'heading', text: 'The inguinal canal, priced' },
    {
      kind: 'para',
      text:
        'The inguinal canal is the wall’s engineered detour: a 4 cm oblique corridor punched through the lower wall, running from the deep (internal) inguinal ring to the superficial (external) inguinal ring, directed downward, forward and medially. The deep ring is an out-pouching of transversalis fascia, sitting 1.25 cm — a finger-breadth — above the mid-inguinal point, halfway along the ligament. The superficial ring is a triangle in the external oblique aponeurosis, just above and lateral to the pubic tubercle. The obliquity is not decoration: a canal that runs at an angle cannot be compressed straight, so when intra-abdominal pressure rises, the canal’s walls flatten and close it — the flap-valve defence that keeps most of us hernia free.',
    },
    {
      kind: 'para',
      text:
        'Name the 4 walls, because every repair names them back. The anterior wall is the external oblique aponeurosis, reinforced laterally by the internal oblique’s lowest fibres. The floor is the inguinal ligament, curling medially into the lacunar ligament at the pubic tubercle. The posterior wall is transversalis fascia, buttressed medially by the conjoint tendon — the fused common insertion of internal oblique and transversus onto the pubic crest. The roof is the arching fibres of internal oblique and transversus, bridging the canal like a lintel. Notice the architecture’s honesty: each wall is made by a different layer of the stack, and the canal is the one place the stack agrees to be perforated.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The inguinal canal: each wall and the layer that makes it.',
      head: ['Wall', 'Made by', 'Reinforced medially by'],
      rows: [
        ['anterior', 'external oblique aponeurosis', 'internal oblique fibres (laterally)'],
        ['floor', 'the inguinal ligament', 'the lacunar ligament'],
        ['posterior', 'transversalis fascia', 'the conjoint tendon'],
        ['roof', 'arching internal oblique + transversus fibres', '—'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The inguinal canal: a 4 cm corridor from the deep ring (1.25 cm above the mid-inguinal point) to the superficial ring above the pubic tubercle, with the 4 named walls and the cord running downward, forward, medially.',
      svg: anat4AFig3({ aria: 'a corridor diagram of the inguinal canal with the deep ring and superficial ring labelled, the four walls named and the inguinal ligament as the floor' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The mid-point trap',
      text:
        'Two points along the ligament are one word apart and one meaning apart. The mid inguinal point is halfway between the ASIS and the pubic symphysis — the femoral artery’s pulse and the deep ring’s landmark. The midpoint of the ligament is halfway between the ASIS and the pubic tubercle — the origin of the inferior epigastric artery’s teaching line. Examiners price the distinction; so does a femoral line insertion.',
    },
    { kind: 'heading', text: 'The cord and its echo' },
    {
      kind: 'para',
      text:
        'Whatever runs the canal gets coated, and the coats are the wall’s echo. As the contents pass the deep ring, transversalis fascia pouts out to form the internal spermatic fascia. Crossing the internal oblique, they collect its contribution: the cremasteric fascia with its looping muscle fibres. At the superficial ring, the external oblique aponeurosis donates the outermost coat, the external spermatic fascia. Three coats, in the same order as the wall’s three layers that made them — the cord is the wall remembered in miniature. In the female, the round ligament of the uterus takes the same corridor and the same coats, one more instance of the wall’s single blueprint.',
    },
    {
      kind: 'para',
      text:
        'The cord’s contents close their own census, and it is counted 3 3 2 1. Three arteries: the testicular artery from the aorta, the cremasteric artery from the inferior epigastric, and the artery of the vas from the inferior vesical. Three veins: the pampiniform plexus, woven around the testicular artery as the counter-current heat exchanger that keeps the testis 2 to 3 degrees cooler — counted as the network it forms. Two nerves: the genital branch of the genitofemoral nerve (which also carries the cremasteric reflex’s efferent limb) and the sympathetic fibres riding the arteries. One duct: the vas deferens, palpable through the scrotal skin as a firm whipcord. The ilioinguinal nerve, note, travels within the canal but outside the cord — a distinction that decides whether a block numbs the cord or the scrotal skin.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 (solution aid) · The 3 3 2 1 census drawn: three arteries, the pampiniform three, two nerves, one vas — the cord’s contents at a glance for the drills below.',
      svg: anat4ASol1({ aria: 'a four row chart of the spermatic cord contents headed three arteries three veins two nerves one duct with the named members of each row' }),
    },
    {
      kind: 'para',
      text:
        'The reflex completes the cord’s physiology. Stroke the skin of the upper medial thigh and the testis retracts: the afferent limb rides the ilioinguinal and iliohypogastric nerves (L1), the efferent limb the genital branch of the genitofemoral (which reaches the cremaster muscle the wall donated). An absent reflex with a sensory thigh means the cord’s wiring, not the wall’s, has failed — the classic localising sign of an upper motor lesion in the cord’s segment. And the wall’s own nerves deserve their line: the iliohypogastric and ilioinguinal (L1) run in the plane between internal oblique and transversus, the same neurovascular plane lesson 3.1 taught in the thorax, and the dermatomes march down the stack — the umbilicus is T10, the groin is L1.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the cord census is worth memorising cold',
      text:
        'The 3 3 2 1 census is the fastest complete answer in groin surgery: it lists every structure a surgeon must spare, every structure a varicocele or torsion can injure, and the order of the coats a repair must restore. Recite it in the same breath as the four walls — the two censuses are one lesson.',
    },
    {
      kind: 'example',
      title: 'Worked example — tracing a groin lump from skin inward',
      steps: [
        'Take the finding: an adult with a lump above the medial half of the inguinal ligament, ask what layer owns it before what organ.',
        'Check the skin and superficial fascia first: a sebaceous cyst or a lipoma sits outside the deep fascia, moves with the skin, and never changes with coughing.',
        'Now apply the cough test: an expansile cough impulse means intra-abdominal content pushing peritoneum through the wall — a hernia, not a lump of the stack.',
        'Then read the geography against the pubic tubercle: above and medial the inguinal doors (ring or Hesselbach), below and lateral the femoral canal.',
        'Finish with the referee: the inferior epigastric vessels decide indirect from direct; the exam corner below drills the same move.',
      ],
      answer: 'A groin lump is read from the outside in: skin, superficial fascia, deep fascia, then the hernia doors — and the cough impulse plus the side of the inferior epigastrics names it.',
    },
    { kind: 'heading', text: 'The hernia geography' },
    {
      kind: 'para',
      text:
        'The groin’s hernias all cross the same stack; what differs is the door. The referee is the inferior epigastric artery, rising from the external iliac just above the ligament and climbing the posterior wall’s inner face. Its position splits the posterior wall into doors. Through the deep ring, lateral to the referee, travels the INDIRECT hernia: it enters a preformed tunnel — the processus vaginalis, a peritoneal diverticulum that accompanied the descending testis and should have obliterated around birth. When it stays patent, the infant’s first hernia is congenital by definition, and in the adult the same tunnel re-opens along the cord. Because the tunnel follows the cord, an indirect hernia can descend all the way into the scrotum.',
    },
    {
      kind: 'para',
      text:
        'Medial to the referee lies Hesselbach’s triangle — the inguinal triangle — bounded inferiorly by the inguinal ligament, medially by the lateral edge of rectus abdominis, laterally by the inferior epigastric vessels. Through it, pushing directly forward through the thin transversalis fascia, travels the DIRECT hernia: acquired, acquired by years of raised pressure and weakening fascia, and because its route is straight out rather than down the cord, it does not reach the scrotum. The contrast is a study in one vessel: same wall, same contents, one vessel’s side names the disease, its congenital tunnel names the infant and the scrotum, and the straight push names the worn wall.',
    },
    {
      kind: 'derivation',
      title: 'Why the referee’s side decides the hernia’s name',
      statement:
        'Derive the indirect-direct split from the doors’ geometry instead of memorising it: each hernia is named for the gap it finds, and the referee marks the gap boundary.',
      steps: [
        { label: 'The preformed doors', explanation: 'The posterior wall has exactly 2 named gaps: the deep ring (a transversalis out-pouching) and Hesselbach’s triangle (bare transversalis fascia). Both are openings in the same layer.' },
        { label: 'The referee between them', explanation: 'The inferior epigastric artery runs between the ring and the triangle, so every posterior-wall hernia is either lateral or medial of one vessel — there is no third door it separates.' },
        { label: 'What the lateral door implies', explanation: 'Lateral = the deep ring = the processus vaginalis’ tunnel, so the hernia rides the cord, is congenital in origin, and follows the cord’s descent toward the scrotum.' },
        { label: 'What the medial door implies', explanation: 'Medial = Hesselbach = a straight push through unsupported fascia, bounded by rectus medially and the ligament below — acquired, and geometrically unable to enter the cord’s route.' },
        { label: 'The name falls out', explanation: 'Because the doors differ in kind, the hernias differ in name: the ring door is indirect, the triangle door is direct — and the referee alone decides which door was used.' },
      ],
      result: 'Lateral to the inferior epigastrics = indirect (the ring, the congenital tunnel, the scrotum); medial = direct (Hesselbach, the acquired push) — the vessel’s side is the diagnosis.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 · The hernia geography: the deep ring lateral of the inferior epigastric vessels, Hesselbach triangle medial with its 3 borders, and the femoral canal below the ligament — three doors, one referee.',
      svg: anat4AFig4({ aria: 'a groin diagram with the Hesselbach triangle medial of the inferior epigastric vessels, the deep ring lateral of them, and the femoral hernia below the inguinal ligament' }),
    },
    {
      kind: 'figure',
      caption: 'Figure 6 (solution aid) · Indirect and direct side by side: the same stack, the referee between, the tunnel versus the push.',
      svg: anat4ASol2({ aria: 'two side by side panels of indirect hernia through the deep ring lateral of the referee vessel and direct hernia through the Hesselbach triangle medial of it' }),
    },
    {
      kind: 'para',
      text:
        'The third door is not in the wall at all — it is below it. The femoral hernia passes through the femoral canal, the medial compartment of the femoral sheath, entering below the inguinal ligament and medial to the femoral vein. It is the rarest groin hernia and the most dangerous: the canal is short and its ring is bound by four rigid structures (the ligament in front, the pectineal ligament behind, the lacunar ligament medially, the femoral vein’s septum laterally), so a femoral hernia cannot expand gently — it strangulates at a rate inguinal hernias do not. It is more common in females (the wider pelvis widens the ring’s geometry) and it is the hernia that turns an elective list into an emergency list.',
    },
    {
      kind: 'figure',
      caption: 'Figure 7 (solution aid) · The femoral ring: four rigid borders and a narrow neck — the geometry behind the strangulation risk priced in the drills.',
      svg: anat4ASol3({ aria: 'a diagram of the femoral ring with its four borders named, the femoral vein beside it and the inguinal ligament in front' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The strangulation emergency',
      text:
        'A tense, tender, irreducible lump below the inguinal ligament in a patient with obstructive symptoms is a strangulated femoral hernia until proven otherwise — the rigid ring makes delayed presentation lethal. The lesson’s rule: inguinal doors are common and usually patient; the femoral door is rare and unforgiving.',
    },
    { kind: 'heading', text: 'Exam corner: the wall as a counted geography' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame the groin as a geography exam, and the stem shapes are few: a which-hernia stem decided by the side of the inferior epigastrics, a coats stem listing the cord’s 3 fasciae to their muscles, a contents stem asking for the 3 3 2 1 census, a walls stem matching the canal’s 4 walls to their layers, a sheath stem on the arcuate line, and a red-flag stem on the strangulating femoral lump. Nothing in that register asks for more than this lesson’s two censuses and one referee — preparation converts at the drill set below.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the register is a framing, not a citation. What the framing honestly earns is compression: the whole groin reduces to a stack, a corridor, a cord census and a referee. Recite them aloud — 6 layers, 4 cm, 4 walls, 3 coats, 3 3 2 1, 3 borders, 1.25 cm — and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The wall and the hernia craft at a glance: each census, its count and its consequence.',
      head: ['Census', 'Count', 'Consequence it prices'],
      rows: [
        ['wall layers', '6 (skin to peritoneum)', 'every incision and hernia reads the same stack'],
        ['superficial fascia', '2 layers (Camper, Scarpa)', 'infection tracks along Scarpa'],
        ['flat muscles', '3 (external, internal, transversus)', 'the aponeuroses weave the sheath'],
        ['rectus sheath', '3 aponeuroses; sunset at the arcuate line', 'below it the rectus lies on transversalis alone'],
        ['inguinal canal', '4 cm; deep ring 1.25 cm above the mid inguinal point', 'the flap-valve obliquity'],
        ['canal walls', '4 (each from a different layer)', 'every repair names them back'],
        ['cord coats', '3 (one per wall layer)', 'the wall remembered in miniature'],
        ['cord contents', '3 3 2 1', 'arteries, pampiniform veins, nerves, one vas'],
        ['hernia doors', '3, with 1 referee vessel', 'lateral indirect, medial direct, below femoral'],
        ['femoral ring', '4 rigid borders', 'strangulation prices in'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Camper and Scarpa', def: 'The superficial fascia’s two sheets: Camper the outer fatty layer, Scarpa the inner membranous layer that continues into the perineum and thigh.' },
        { term: 'arcuate line', def: 'The line midway between umbilicus and pubic symphysis where the rectus sheath’s posterior wall ends; below it all 3 aponeuroses pass in front of the rectus.' },
        { term: 'conjoint tendon', def: 'The fused insertion of internal oblique and transversus onto the pubic crest — the posterior canal wall’s medial buttress.' },
        { term: 'processus vaginalis', def: 'The peritoneal diverticulum that accompanies the descending testis; patent after birth, it is the congenital tunnel of the indirect inguinal hernia.' },
        { term: 'Hesselbach triangle', def: 'The inguinal triangle bounded by the inguinal ligament inferiorly, the rectus edge medially and the inferior epigastric vessels laterally — the direct hernia’s door.' },
        { term: 'femoral canal', def: 'The femoral sheath’s medial compartment, below the inguinal ligament and medial to the femoral vein; its rigid ring prices the femoral hernia’s strangulation risk.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The wall is now counted: a 6 layer stack, a sheath with a sunset line, a 4 cm corridor with 4 named walls, a cord that carries the wall’s echo in 3 coats and a 3 3 2 1 census, and a groin geography read against one referee vessel with 3 doors. The next lesson steps inside — through the peritoneum the hernia breaches — with lesson 4.2, The Peritoneal Reflections Named: the membrane’s two sacs, its foramen, its mesenteries, and the organs they sling. When it asks where the abdomen’s reflections run and why fluid pools where it pools, the answer will be priced in exactly the layer language you have just counted.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the wall and the hernia craft',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'List the anterior abdominal wall’s layers from skin to peritoneum.',
              solution: [
                'Setup: the stack is a fixed order, so recite it outside in.',
                'Now name them: skin, then the superficial fascia (Camper fatty, then Scarpa membranous).',
                'So continue: the muscles and their aponeuroses, then transversalis fascia.',
                'Check the close: extraperitoneal fat, then peritoneum — 6 layers in all.',
                'Hence the wall reads skin, superficial fascia, muscle, transversalis fascia, fat, peritoneum.',
              ],
              answer: '6 layers: skin, superficial fascia (Camper, Scarpa), muscles and aponeuroses, transversalis fascia, extraperitoneal fat, peritoneum.',
            },
            {
              q: 'How long is the inguinal canal, and where exactly does it begin?',
              solution: [
                'Setup: the canal is measured and its entry point is pinned to a landmark.',
                'Now take the length: about 4 cm, obliquely through the lower wall.',
                'So take the start: the deep ring, an out-pouching of transversalis fascia.',
                'Check the landmark: the deep ring sits 1.25 cm above the mid inguinal point, halfway along the ligament.',
                'Hence the canal is 4 cm, beginning at the deep ring 1.25 cm above the mid inguinal point.',
              ],
              answer: 'About 4 cm, from the deep ring 1.25 cm above the mid inguinal point to the superficial ring.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Name the 4 walls of the inguinal canal and the layer that makes each.',
              solution: [
                'Setup: each wall is made by a different layer of the stack, so read the canal against the stack.',
                'Now the front: the external oblique aponeurosis, reinforced laterally by internal oblique fibres.',
                'So the floor: the inguinal ligament, curling medially into the lacunar ligament.',
                'Check the back and the top: transversalis fascia behind (conjoint tendon medially), the arching internal oblique and transversus fibres as the roof.',
                'Hence anterior = external oblique; floor = the ligament; posterior = transversalis fascia; roof = the arching fibres.',
              ],
              answer: 'Anterior: external oblique aponeurosis. Floor: inguinal ligament. Posterior: transversalis fascia (conjoint tendon medially). Roof: arching internal oblique and transversus.',
              figures: [
                {
                  caption: 'Figure 8 (solution) · The canal’s 4 walls drawn against the corridor, each named to its layer.',
                  svg: anat4AFig3({ aria: 'the inguinal canal corridor with its four walls named anterior floor posterior and roof and the deep and superficial rings marked' }),
                },
              ],
            },
            {
              q: 'Trace the cord’s 3 fasciae back to the wall layers that made them.',
              solution: [
                'Setup: the coats are the wall’s echo, so map each coat to its donor layer in order.',
                'Now the innermost: internal spermatic fascia, pouted out by transversalis fascia at the deep ring.',
                'So the middle: cremasteric fascia with its looping muscle, donated by the internal oblique.',
                'Check the outermost: external spermatic fascia from the external oblique aponeurosis at the superficial ring.',
                'Hence the 3 coats in order = transversalis, internal oblique, external oblique — the stack remembered.',
              ],
              answer: 'Internal spermatic (transversalis fascia), cremasteric (internal oblique), external spermatic (external oblique aponeurosis).',
            },
            {
              q: 'Where is the arcuate line and what changes there?',
              solution: [
                'Setup: the line is defined by two midline landmarks and named for what it ends.',
                'Now place it: midway between the umbilicus and the pubic symphysis.',
                'So state the change: above it, the internal oblique splits and transversus joins a complete posterior sheath.',
                'Check below: all 3 aponeuroses pass in front of the rectus, and transversalis fascia holds the back alone.',
                'Hence the arcuate line is the posterior sheath’s sunset, midway between umbilicus and symphysis.',
              ],
              answer: 'Midway between umbilicus and pubic symphysis; below it the posterior sheath ends and the rectus rests on transversalis fascia.',
              figures: [
                {
                  caption: 'Figure 9 (solution) · The sheath above and below the line, the aponeuroses rerouted in front.',
                  svg: anat4AFig2({ aria: 'two panels showing the rectus sheath complete behind the rectus above the arcuate line and only transversalis fascia below it' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Recount the cord census 3 3 2 1 with every member named.',
              solution: [
                'Setup: the census has four rows, so take them in order.',
                'Now the 3 arteries: testicular (from the aorta), cremasteric (from the inferior epigastric), artery of the vas (from the inferior vesical).',
                'So the 3 veins: the pampiniform plexus woven about the testicular artery as the counter-current cooler.',
                'Check the 2 nerves: the genital branch of the genitofemoral plus the sympathetic fibres on the arteries.',
                'Check the 1 duct: the vas deferens, palpable as a whipcord.',
                'Hence 3 3 2 1 = testicular and cremasteric and vasal arteries, the pampiniform plexus, genital branch and sympathetics, one vas.',
              ],
              answer: '3 arteries (testicular, cremasteric, artery of the vas), 3 veins (pampiniform plexus), 2 nerves (genital branch of genitofemoral, sympathetics), 1 vas deferens.',
              figures: [
                {
                  caption: 'Figure 10 (solution) · The 3 3 2 1 chart with each member named.',
                  svg: anat4ASol1({ aria: 'the four row cord census chart with arteries veins nerves and the vas deferens named' }),
                },
              ],
            },
            {
              q: 'Bound Hesselbach’s triangle and say what passes through it.',
              solution: [
                'Setup: the triangle has 3 borders and one disease, so fix the borders first.',
                'Now the floor: the inguinal ligament, inferiorly.',
                'So the medial side: the lateral edge of rectus abdominis.',
                'Check the lateral side: the inferior epigastric vessels — the same referee of the hernia geography.',
                'Hence through its thin transversalis floor passes the direct inguinal hernia, medial of the referee.',
              ],
              answer: 'Inguinal ligament inferior, rectus edge medial, inferior epigastrics lateral; the direct hernia pushes through it.',
            },
            {
              q: 'Distinguish the mid inguinal point from the midpoint of the ligament.',
              solution: [
                'Setup: the two landmarks differ in what they halve, so name each end point.',
                'Now the mid inguinal point: halfway between the ASIS and the pubic symphysis.',
                'So its uses: the femoral artery’s pulse and the deep ring’s 1.25 cm landmark.',
                'Check the other: the midpoint of the ligament halves the ASIS to pubic tubercle span — the inferior epigastric’s teaching origin.',
                'Hence one point halves symphysis distance (pulse and ring), the other halves tubercle distance (the referee’s origin).',
              ],
              answer: 'Mid inguinal point = ASIS to symphysis (femoral pulse, deep ring); ligament midpoint = ASIS to pubic tubercle (inferior epigastric origin).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An adult has an expansile lump above the medial ligament; the lump lies lateral to the inferior epigastrics and can be coaxed into the scrotum. Name the hernia and justify every clause.',
              solution: [
                'Setup: three clues are given — the cough impulse, the referee’s side, the scrotal reach — so weigh each in turn.',
                'Now the cough impulse: an expansile impulse means intra-abdominal content with a peritoneal sac, i.e. a hernia rather than a cyst or lipoma.',
                'So the referee: lateral to the inferior epigastrics means the deep ring door, and the deep ring door is the indirect hernia.',
                'Check the scrotal clause: reaching the scrotum requires riding the cord, and only the tunnel that follows the cord allows it — again indirect; a direct hernia pushes straight out and cannot descend.',
                'Check the age logic: the tunnel is the processus vaginalis, so the mechanism is congenital re-opening even in an adult.',
                'Hence the lump is an indirect inguinal hernia through a patent processus vaginalis, named by the referee’s lateral side and proven by the scrotal reach.',
              ],
              answer: 'An indirect inguinal hernia — lateral of the inferior epigastrics through the deep ring along a patent processus vaginalis, capable of scrotal descent.',
              figures: [
                {
                  caption: 'Figure 11 (solution) · The referee’s side decides: the lateral door and the tunnel it carries.',
                  svg: anat4ASol2({ aria: 'side by side panels with the indirect hernia lateral of the inferior epigastric vessels and the direct hernia medial of them' }),
                },
              ],
            },
            {
              q: 'Why does the flap-valve obliquity of the canal protect against herniation?',
              solution: [
                'Setup: protection must follow from the canal’s geometry, so model the canal under pressure.',
                'Now the geometry: the canal runs obliquely — downward, forward, medial — between its rings rather than straight through the wall.',
                'So under raised intra-abdominal pressure the posterior and anterior walls are pressed together along the whole oblique length.',
                'Check the mechanical result: the canal lengthens and flattens; the length it cannot compress straight is the leak it cannot spring.',
                'Hence the obliquity turns pressure into closure — the flap-valve defence — and losing the obliquity (as in a straight acquired weakness) is what herniation means.',
              ],
              answer: 'The oblique 4 cm corridor lets rising pressure appose its walls and shutter itself closed — a flap valve; the direct hernia is the same wall with the valve gone.',
            },
            {
              q: 'A tense, tender, irreducible lump sits below the inguinal ligament, medial to the femoral vein, in a vomiting patient. Diagnose and explain the urgency.',
              solution: [
                'Setup: the geography is given before the symptoms, so read the geography first.',
                'Now the location: below the ligament and medial to the femoral vein is the femoral canal — the third door of this lesson.',
                'So the diagnosis: a femoral hernia, the rarest groin hernia and the one with the rigid neck.',
                'Check the urgency clause: vomiting with a tense irreducible lump means obstructed content and a strangulating neck — the four rigid borders (ligament, pectineal ligament, lacunar ligament, the vein’s septum) allow no gentle expansion.',
                'Check the demographic echo: the wider female pelvis widens the ring, matching the higher female incidence.',
                'Hence a strangulated femoral hernia — an emergency because its ring is rigid, its neck narrow and its content already failing.',
              ],
              answer: 'A strangulated femoral hernia — below the ligament, medial to the femoral vein; the rigid femoral ring makes it an immediate emergency.',
              figures: [
                {
                  caption: 'Figure 12 (solution) · The femoral ring’s four borders — the geometry that forbids gentle reduction.',
                  svg: anat4ASol3({ aria: 'the femoral ring diagram naming its four borders with the femoral vein laterally and the inguinal ligament in front' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive, from the two doors alone, why an indirect hernia is congenital in origin while a direct hernia is acquired.',
              solution: [
                'Setup: the derivation must run from geometry to aetiology with no memorised bridge.',
                'Now the lateral door: the deep ring is a preformed peritoneal diverticulum — the processus vaginalis laid down with the descending testis.',
                'So using that door means inheriting that diverticulum: the sac exists before the hernia, which is the definition of congenital origin (patent in infancy, re-openable for life).',
                'Check the medial door: Hesselbach’s triangle is bare transversalis fascia with no preformed sac; a hernia there must create its weakness by wear.',
                'Check the mechanical corollary: raised pressure, collagen turnover and age thin exactly that bare fascia — acquired by definition.',
                'Hence the doors’ embryology decides the aetiology: the ring’s inherited tunnel makes indirect hernias congenital; the triangle’s bare floor makes direct hernias acquired.',
              ],
              answer: 'The indirect hernia uses the congenital processus vaginalis tunnel at the ring; the direct hernia wears through the bare fascia of Hesselbach — the doors themselves carry the aetiology.',
            },
            {
              q: 'A surgeon repairing an inguinal hernia must identify and spare the nerve that runs in the canal but outside the cord. Name it, give its root value and its territory, and say what a missed injury costs.',
              solution: [
                'Setup: the canal carries more than the cord, so inventory the canal’s other passenger first.',
                'Now the nerve: the ilioinguinal nerve, root L1, running in the wall’s neurovascular plane between internal oblique and transversus before joining the canal.',
                'So its territory: it exits the superficial ring beside the cord and supplies the scrotum (or labium) and the medial thigh’s upper skin.',
                'Check the injury cost: divided or caught in the repair, it leaves numbness or dysaesthesia of that territory — and, in the groin-tractor reflex sense, the cremasteric afferent limb suffers with it.',
                'Check the contrast: the genital branch of the genitofemoral runs IN the cord (efferent to the cremaster); confusing the two is the classic error the stem prices.',
                'Hence the ilioinguinal (L1, in canal outside cord, scrotal and medial-thigh skin) must be spared; the genital branch stays with the cord.',
              ],
              answer: 'The ilioinguinal nerve (L1) — in the canal but outside the cord, supplying the scrotum and medial thigh; injury costs sensory loss there, while the cord’s own genital branch runs with the cord.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A 70 year old man has both a direct inguinal hernia on the left and a femoral hernia on the right. From the stack alone, explain why the two diseases share a mechanism yet demand different urgency.',
              solution: [
                'Setup: both hernias are posterior-wall failures, so begin at the common mechanism and diverge at the doors.',
                'Now the common ground: both push peritoneum through the deepest layers — transversalis fascia failing under chronic pressure and age.',
                'So the direct hernia exits through Hesselbach’s wide triangle: a broad door, skin-covered and compressible, usually reducible and patient.',
                'Check the femoral door: the canal is a rigid 4-sided ring below the ligament — the same failure forced through a narrow neck that cannot dilate.',
                'Check the urgency corollary: strangulation requires a neck that chokes the sac’s content; the triangle has none, the femoral ring is one.',
                'Hence one mechanism, two urgencies: the wide door forgives, the narrow ring strangles — which is why the same patient’s two hernias carry different operative timetables.',
              ],
              answer: 'Both are transversalis-fascia failures, but the wide Hesselbach door reduces gently while the rigid femoral ring strangles — geometry, not tissue, sets the urgency.',
            },
            {
              q: 'Design the examination of a groin lump so that, in four moves, it names the layer, the organ class, the door and the emergency. Justify each move by the census it applies.',
              solution: [
                'Setup: the four moves must apply this lesson’s four registers in order — stack, cough impulse, geography, neck rigidity.',
                'Now move 1, the layer: does the lump move with skin and sit outside deep fascia? If so it is a stack-layer lump (cyst, lipoma) and the exam ends benign.',
                'So move 2, the impulse: an expansile cough impulse proves a peritoneal sac — organ class hernia, and the sac itself is peritoneum.',
                'Check move 3, the geography: above and medial = inguinal doors (then the referee names indirect or direct); below and lateral to the pubic tubercle = the femoral canal.',
                'Check move 4, the neck: tense, tender, irreducible with obstructive symptoms prices the rigid femoral ring and converts the visit to emergency.',
                'Hence layer, impulse, door, neck — four moves that walk the stack, prove the sac, name the geography and price the risk.',
              ],
              answer: 'Move 1 fixes the layer, move 2 proves the peritoneal sac, move 3 names the door against the referee, move 4 prices the neck — the four censuses applied in sequence.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — 5 items',
      items: [
        {
          q: 'The rectus sheath below the arcuate line has, behind the rectus:',
          options: [
            'all 3 aponeuroses',
            'transversalis fascia only',
            'the conjoint tendon',
            'the external oblique aponeurosis',
            'no fascia of any kind',
          ],
          answer: 1,
          explain:
            'Below the arcuate line all 3 aponeuroses pass in front of the rectus, leaving transversalis fascia as the only posterior layer: option (b). Why each wrong option fails: (a) describes the arrangement ABOVE the line, where the split internal oblique and transversus form a complete posterior wall; (c) the conjoint tendon reinforces the posterior canal wall at the groin, not the sheath behind the rectus; (d) the external oblique aponeurosis contributes to the sheath’s anterior wall everywhere; (e) there is always transversalis fascia — the rectus never lies bare. Only (b) states the sunset: the posterior sheath ends, transversalis holds the back alone.',
        },
        {
          q: 'The deep inguinal ring lies:',
          options: [
            'in the external oblique aponeurosis above the pubic tubercle',
            '1.25 cm above the midpoint of the inguinal ligament',
            'below the inguinal ligament, medial to the femoral vein',
            'at the lateral edge of rectus abdominis',
            '1.25 cm above the mid inguinal point, in transversalis fascia',
          ],
          answer: 4,
          explain:
            'The deep ring is an out-pouching of transversalis fascia sitting 1.25 cm above the mid inguinal point: option (e). Why each wrong option fails: (a) describes the superficial ring, a triangle in the external oblique aponeurosis; (b) swaps the landmark — the midpoint of the ligament (ASIS to tubercle) belongs to the inferior epigastric’s origin, not the ring; (c) is the femoral canal’s location; (d) is Hesselbach’s medial border. Only (e) pins the ring to its fascia and its finger-breadth landmark.',
        },
        {
          q: 'The floor of the inguinal canal is formed by:',
          options: [
            'the inguinal ligament, with the lacunar ligament medially',
            'the arching fibres of internal oblique and transversus',
            'transversalis fascia',
            'the external oblique aponeurosis',
            'the conjoint tendon',
          ],
          answer: 0,
          explain:
            'The canal’s floor is the inguinal ligament, curling medially into the lacunar ligament at the pubic tubercle: option (a). Why each wrong option fails: (b) is the roof; (c) is the posterior wall (with the conjoint tendon as its medial buttress); (d) is the anterior wall; (e) the conjoint tendon reinforces the posterior wall medially, it does not floor the canal. Only (a) assigns the ligament to the floor where the cord rests.',
        },
        {
          q: 'A hernia passing LATERAL to the inferior epigastric vessels is:',
          options: [
            'a direct inguinal hernia',
            'an indirect inguinal hernia through the deep ring',
            'a femoral hernia',
            'a Spigelian hernia',
            'an incisional hernia',
          ],
          answer: 1,
          explain:
            'The referee decides: lateral of the inferior epigastrics is the deep ring door, and the ring door is the indirect inguinal hernia, riding the processus vaginalis: option (b). Why each wrong option fails: (a) the direct hernia passes medial of the vessels through Hesselbach’s triangle; (c) the femoral hernia is below the ligament, not a posterior-wall door; (d) the Spigelian hernia passes through the arcuate line’s edge, lateral to the rectus but not named by this referee; (e) an incisional hernia follows a surgical scar. Only (b) matches the lateral door and its congenital tunnel.',
        },
        {
          q: 'The cord’s contents, counted 3 3 2 1, include which of these sets?',
          options: [
            'two arteries, two veins, two nerves, two ducts',
            'three arteries, two veins, three nerves, one vas deferens',
            'three arteries, three veins, two nerves, one vas deferens',
            'one artery, three veins, two nerves, two ducts',
            'three arteries, three veins, three nerves, one vas deferens',
          ],
          answer: 2,
          explain:
            'The census is 3 3 2 1: three arteries (testicular, cremasteric, artery of the vas), the pampiniform three (the venous plexus), two nerves (genital branch of genitofemoral plus sympathetics), one vas deferens: option (c). Why each wrong option fails: (a) miscounts every row; (b) swaps the nerve and vein counts and drops the plexus; (d) drops the testicular and cremasteric arteries and doubles the duct; (e) promotes the ilioinguinal nerve into the cord — it runs in the canal outside the cord. Only (c) reproduces the census as the wall’s echo: three coats, three arteries, three veins, two nerves, one duct.',
        },
      ],
    },
  ],
}
