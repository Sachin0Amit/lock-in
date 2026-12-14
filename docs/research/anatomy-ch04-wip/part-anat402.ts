import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 4.2 · The Peritoneal Reflections Named — seat B
   Vivid palette + svg helpers, all prefixed anat4B (collision-safe).
   Orchestrator-written (the runs 5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat4BPAL = {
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

const anat4BFONT = 'system-ui, sans-serif'

function anat4BSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat4BFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat4BPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat4BTxt(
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
  const fill = opts.fill ?? anat4BPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat4BLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat4BDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat4BArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat4BRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat4BFig1(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(anat4BTxt(430, 26, 'the two sacs: the greater sac everywhere, the lesser sac behind the stomach', 13.5, anat4BPAL.ink, 'middle', '700'))
  // body outline
  p.push(`<ellipse cx="430" cy="300" rx="250" ry="210" fill="${anat4BPAL.paper}" stroke="${anat4BPAL.structure}" stroke-width="2.6"/>`)
  // greater sac
  p.push(anat4BTxt(430, 58, 'THE GREATER SAC', { size: 12.5, fill: anat4BPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(430, 76, 'the main cavity: under the diaphragm, down the gutters, into the pelvis', { size: 11, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  // stomach
  p.push(`<path d="M 300 210 C 280 260, 300 320, 360 330 C 420 340, 470 320, 480 280 C 488 250, 470 220, 440 210 C 400 196, 320 196, 300 210 Z" fill="${anat4BPAL.tintB}" stroke="${anat4BPAL.accent}" stroke-width="2.6"/>`)
  p.push(anat4BTxt(385, 262, 'the STOMACH', { size: 12, fill: anat4BPAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(385, 280, 'hangs its omentum', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  // lesser sac behind
  p.push(anat4BRrect(500, 200, 120, 90, 10, anat4BPAL.tintA, anat4BPAL.conn, 2.2))
  p.push(anat4BTxt(560, 232, 'THE LESSER SAC', { size: 11.5, fill: anat4BPAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(560, 250, 'behind the stomach', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BTxt(560, 268, 'the omental bursa', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  // the door
  p.push(anat4BDot(505, 296, 12, anat4BPAL.paper, anat4BPAL.warn))
  p.push(anat4BTxt(560, 330, 'the epiploic foramen', { size: 11, fill: anat4BPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(560, 348, 'the only door', { size: 10.5, fill: anat4BPAL.warn, anchor: 'middle' }))
  // the omentum apron
  p.push(anat4BLine(330, 336, 330, 420, anat4BPAL.teal, 2.4))
  p.push(anat4BLine(330, 420, 470, 440, anat4BPAL.teal, 2.4))
  p.push(anat4BTxt(420, 468, 'the greater omentum', { size: 11, fill: anat4BPAL.tealInk, anchor: 'middle' }))
  p.push(anat4BTxt(420, 486, 'the 4 layer apron', { size: 10.5, fill: anat4BPAL.tealInk, anchor: 'middle' }))
  p.push(anat4BTxt(430, 540, 'one membrane, two rooms: the door between them is named for its four borders', 11.5, anat4BPAL.tealInk, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

function anat4BFig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat4BTxt(410, 26, 'the portal triad at the free edge, read in cross section', 13.5, anat4BPAL.ink, 'middle', '700'))
  // the free edge cross-section
  p.push(anat4BRrect(240, 80, 340, 240, 16, anat4BPAL.tintA, anat4BPAL.structure, 2.6))
  p.push(anat4BTxt(410, 108, 'the free edge of the lesser omentum', { size: 12, fill: anat4BPAL.structure, anchor: 'middle', bold: true }))
  // portal vein behind
  p.push(anat4BDot(410, 280, 44, anat4BPAL.paper, anat4BPAL.warn))
  p.push(anat4BTxt(410, 286, 'PORTAL VEIN', { size: 11.5, fill: anat4BPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(410, 348, 'behind (posterior)', { size: 11, fill: anat4BPAL.warn, anchor: 'middle' }))
  // artery left
  p.push(anat4BDot(320, 180, 30, anat4BPAL.paper, anat4BPAL.accent))
  p.push(anat4BTxt(320, 186, 'ARTERY', { size: 11, fill: anat4BPAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(268, 156, 'left', { size: 11, fill: anat4BPAL.accent, anchor: 'middle' }))
  // duct right
  p.push(anat4BDot(500, 180, 30, anat4BPAL.paper, anat4BPAL.teal))
  p.push(anat4BTxt(500, 186, 'DUCT', { size: 11, fill: anat4BPAL.teal, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(552, 156, 'right', { size: 11, fill: anat4BPAL.teal, anchor: 'middle' }))
  // Pringle note
  p.push(anat4BRrect(80, 360, 660, 60, 10, anat4BPAL.paper, anat4BPAL.conn, 2))
  p.push(anat4BTxt(410, 386, 'the Pringle honesty: pinch the free edge and the triad stops bleeding — the liver gains time', { size: 11.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BTxt(410, 406, 'the same manoeuvre names the triad in every trauma theatre', { size: 11, fill: anat4BPAL.mid, anchor: 'middle' }))
  p.push(anat4BTxt(410, 456, 'vein behind, artery left, duct right: the door carry three names and one clamp', 11.5, anat4BPAL.tealInk, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

function anat4BFig3(o: { aria: string }): string {
  const W = 860
  const H = 520
  const p: string[] = []
  p.push(anat4BTxt(430, 26, 'the slings: a 15 cm root fans out to carry 6 m of gut', 13.5, anat4BPAL.ink, 'middle', '700'))
  // the root line
  p.push(anat4BArrow(200, 400, 660, 400, anat4BPAL.conn, 2.8))
  p.push(anat4BTxt(200, 424, 'duodenojejunal flexure', { size: 11, fill: anat4BPAL.conn }))
  p.push(anat4BTxt(560, 424, 'the ileocolic junction', { size: 11, fill: anat4BPAL.conn, anchor: 'end' }))
  p.push(anat4BTxt(430, 440, 'THE ROOT · about 15 cm', { size: 12, fill: anat4BPAL.conn, anchor: 'middle', bold: true }))
  // the fan
  p.push(`<path d="M 430 400 L 210 130" fill="none" stroke="${anat4BPAL.structure}" stroke-width="2"/>`)
  p.push(`<path d="M 430 400 L 330 100" fill="none" stroke="${anat4BPAL.structure}" stroke-width="2"/>`)
  p.push(`<path d="M 430 400 L 470 96" fill="none" stroke="${anat4BPAL.structure}" stroke-width="2"/>`)
  p.push(`<path d="M 430 400 L 600 110" fill="none" stroke="${anat4BPAL.structure}" stroke-width="2"/>`)
  p.push(`<path d="M 430 400 L 680 150" fill="none" stroke="${anat4BPAL.structure}" stroke-width="2"/>`)
  // the gut edge
  p.push(`<path d="M 180 120 C 300 70, 560 60, 700 140" fill="none" stroke="${anat4BPAL.warn}" stroke-width="3"/>`)
  p.push(anat4BTxt(430, 76, 'the gut: about 6 m of jejunum and ileum', { size: 12, fill: anat4BPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(288, 158, 'jejunum', { size: 11, fill: anat4BPAL.mid }))
  p.push(anat4BTxt(540, 116, 'ileum', { size: 11, fill: anat4BPAL.mid }))
  // named mesenteries side notes
  p.push(anat4BRrect(60, 200, 220, 110, 10, anat4BPAL.paper, anat4BPAL.teal, 2))
  p.push(anat4BTxt(170, 226, 'the four named slings', { size: 11.5, fill: anat4BPAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(80, 252, 'the mesentery proper', { size: 11, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(80, 272, 'transverse mesocolon', { size: 11, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(80, 292, 'sigmoid mesocolon (an inverted V)', { size: 11, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(80, 300, 'mesoappendix', { size: 0.01, fill: anat4BPAL.paper }))
  p.push(anat4BRrect(600, 200, 220, 110, 10, anat4BPAL.paper, anat4BPAL.teal, 2))
  p.push(anat4BTxt(710, 226, 'the gutter count', { size: 11.5, fill: anat4BPAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(618, 252, '2 paracolic gutters', { size: 11, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(618, 272, '4 subphrenic spaces', { size: 11, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(618, 292, 'Morison pools when supine', { size: 11, fill: anat4BPAL.warn }))
  p.push(anat4BTxt(430, 484, 'the fan is the lesson: a short root, a long gut, and the vessels fanning between them', 11.5, anat4BPAL.tealInk, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

function anat4BFig4(o: { aria: string }): string {
  const W = 880
  const H = 560
  const p: string[] = []
  p.push(anat4BTxt(440, 26, 'the organs by region: what the reflections actually carry', 13.5, anat4BPAL.ink, 'middle', '700'))
  // stomach
  p.push(`<path d="M 150 160 C 130 220, 160 280, 230 290 C 300 300, 350 275, 355 235 C 358 205, 340 180, 300 172 C 250 162, 175 150, 150 160 Z" fill="${anat4BPAL.tintB}" stroke="${anat4BPAL.accent}" stroke-width="2.4"/>`)
  p.push(anat4BTxt(245, 226, 'STOMACH', { size: 12, fill: anat4BPAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(245, 246, '4 parts · 2 curvatures', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  // duodenum C loop
  p.push(`<path d="M 355 235 C 420 240, 450 270, 445 310 C 440 350, 400 370, 360 364 C 330 360, 320 335, 340 320" fill="none" stroke="${anat4BPAL.conn}" stroke-width="2.6"/>`)
  p.push(anat4BTxt(452, 336, 'DUODENUM', { size: 11.5, fill: anat4BPAL.conn, bold: true }))
  p.push(anat4BTxt(452, 354, '25 cm · the C loop', { size: 10.5, fill: anat4BPAL.inkOnPaper }))
  // liver
  p.push(anat4BRrect(120, 60, 220, 80, 14, anat4BPAL.paper, anat4BPAL.structure, 2.4))
  p.push(anat4BTxt(230, 92, 'LIVER', { size: 12, fill: anat4BPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(230, 112, '1.5 kg · Couinaud 8', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BTxt(230, 128, 'Cantlie, not the falciform', { size: 10, fill: anat4BPAL.mid, anchor: 'middle' }))
  // gallbladder + Calot
  p.push(anat4BDot(360, 130, 14, anat4BPAL.paper, anat4BPAL.teal))
  p.push(anat4BTxt(384, 122, 'gallbladder', { size: 11, fill: anat4BPAL.tealInk }))
  p.push(anat4BTxt(384, 138, '30 to 50 mL', { size: 10.5, fill: anat4BPAL.inkOnPaper }))
  // pancreas + spleen
  p.push(`<ellipse cx="600" cy="330" rx="110" ry="58" fill="${anat4BPAL.tintA}" stroke="${anat4BPAL.warn}" stroke-width="2.4"/>`)
  p.push(anat4BTxt(600, 322, 'SPLEEN', { size: 12, fill: anat4BPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(600, 342, '1 3 5 7 · ribs 9 to 11', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BRrect(430, 400, 260, 70, 12, anat4BPAL.paper, anat4BPAL.mid, 2.4))
  p.push(anat4BTxt(560, 428, 'PANCREAS', { size: 12, fill: anat4BPAL.mid, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(560, 448, '4 parts · 2 ducts · retroperitoneal', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  // McBurney
  p.push(anat4BDot(300, 440, 9, anat4BPAL.paper, anat4BPAL.warn))
  p.push(anat4BTxt(316, 446, 'McBurney: one third along ASIS to umbilicus', { size: 10.5, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(440, 520, 'each organ hangs by a named reflection, and each reflection carries its named census', 11.5, anat4BPAL.tealInk, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

function anat4BSol1(o: { aria: string }): string {
  const W = 780
  const H = 400
  const p: string[] = []
  p.push(anat4BTxt(390, 28, 'the epiploic foramen drawn as a doorway', 12.5, anat4BPAL.ink, 'middle', '700'))
  p.push(anat4BRrect(240, 70, 300, 220, 12, anat4BPAL.tintA, anat4BPAL.warn, 2.6))
  p.push(anat4BTxt(390, 100, 'THE DOOR (of Winslow)', { size: 12.5, fill: anat4BPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(390, 132, 'in front: the free edge with the triad', { size: 11.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BTxt(390, 158, 'behind: the inferior vena cava', { size: 11.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BTxt(390, 184, 'above: the caudate lobe', { size: 11.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BTxt(390, 210, 'below: the first part of the duodenum', { size: 11.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4BLine(240, 238, 540, 238, anat4BPAL.ink, 2.4))
  p.push(anat4BTxt(390, 262, 'through this door: the lesser sac alone', { size: 11, fill: anat4BPAL.tealInk, anchor: 'middle' }))
  p.push(anat4BTxt(390, 330, 'read the four borders as a risk map: vein behind, triad in front, liver above, gut below', 11.5, anat4BPAL.tealInk, 'middle', '700'))
  p.push(anat4BTxt(390, 356, 'a bleeding liver is compressed where the door is pinched, not where it opens', 11, anat4BPAL.mid, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

function anat4BSol2(o: { aria: string }): string {
  const W = 780
  const H = 380
  const p: string[] = []
  p.push(anat4BTxt(390, 28, 'the subphrenic census of 4, with Morison flagged', 12.5, anat4BPAL.ink, 'middle', '700'))
  const boxes: Array<[string, string, string]> = [
    ['right anterior', 'under the right dome', anat4BPAL.structure],
    ['left anterior', 'under the left dome', anat4BPAL.structure],
    ['right posterior', 'Morison: pools supine', anat4BPAL.warn],
    ['left posterior', 'the lesser sac itself', anat4BPAL.teal],
  ]
  let x = 60
  for (const [head, sub, c] of boxes) {
    p.push(anat4BRrect(x, 80, 160, 120, 10, anat4BPAL.paper, c, 2.2))
    p.push(anat4BTxt(x + 80, 116, head, { size: 11.5, fill: c, anchor: 'middle', bold: true }))
    const words2 = sub.split(' ')
    p.push(anat4BTxt(x + 80, 144, words2[0] ?? '', { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
    p.push(anat4BTxt(x + 80, 162, words2.slice(1).join(' '), { size: 10.5, fill: anat4BPAL.inkOnPaper, anchor: 'middle' }))
    x += 175
  }
  p.push(anat4BTxt(390, 250, 'the diaphragm domes the first two; the liver and the stomach own the back two', 11, anat4BPAL.tealInk, 'middle'))
  p.push(anat4BTxt(390, 310, 'supine gravity drains everything to the right posterior space — Morison pools first', 11.5, anat4BPAL.warn, 'middle', '700'))
  p.push(anat4BTxt(390, 336, 'which is why the trauma scan looks under the liver before it looks anywhere else', 11, anat4BPAL.mid, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

function anat4BSol3(o: { aria: string }): string {
  const W = 780
  const H = 380
  const p: string[] = []
  p.push(anat4BTxt(390, 28, 'Calot triangle drawn with its cargo', 12.5, anat4BPAL.ink, 'middle', '700'))
  p.push(`<polygon points="250,120 560,120 400,270" fill="${anat4BPAL.tintA}" stroke="${anat4BPAL.conn}" stroke-width="2.4"/>`)
  p.push(anat4BTxt(390, 108, 'the liver inferior surface (above)', { size: 11.5, fill: anat4BPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4BTxt(210, 140, 'the cystic duct', { size: 11.5, fill: anat4BPAL.conn, anchor: 'end', bold: true }))
  p.push(anat4BTxt(210, 158, '(from the gallbladder)', { size: 10.5, fill: anat4BPAL.mid, anchor: 'end' }))
  p.push(anat4BTxt(570, 140, 'the common hepatic duct', { size: 11.5, fill: anat4BPAL.teal, bold: true }))
  p.push(anat4BTxt(570, 158, '(from the liver)', { size: 10.5, fill: anat4BPAL.mid }))
  p.push(anat4BDot(400, 185, 10, anat4BPAL.paper, anat4BPAL.warn))
  p.push(anat4BTxt(424, 190, 'the CYSTIC ARTERY', { size: 11.5, fill: anat4BPAL.warn, bold: true }))
  p.push(anat4BTxt(424, 208, 'lives inside the triangle', { size: 10.5, fill: anat4BPAL.inkOnPaper }))
  p.push(anat4BTxt(390, 310, 'three borders, one artery: the cholecystectomy dissection is the triangle made safe', 11.5, anat4BPAL.tealInk, 'middle', '700'))
  p.push(anat4BTxt(390, 336, 'ligate inside the borders or bleed outside them — the geometry is the operation', 11, anat4BPAL.mid, 'middle'))
  return anat4BSvg(W, H, o.aria, p.join(''))
}

export const lessonAnat402: Lesson = {
  id: 'anat-the-peritoneal-reflections-named',
  number: '4.2',
  title: 'The Peritoneal Reflections Named',
  concepts: [
    'peritoneum',
    'lesser sac',
    'epiploic foramen',
    'portal triad',
    'mesentery',
    'Morison pouch',
  ],
  objectives: [
    'Map the peritoneal cavity into its 2 sacs and pass the epiploic foramen by its 4 named boundaries.',
    'Name the portal triad at the free edge of the lesser omentum and price the Pringle manoeuvre against it.',
    'Compare the greater omentum’s 4 layer apron with the mesenteries’ 15 cm root carrying 6 m of gut.',
    'Read the 2 paracolic gutters and the 4 subphrenic spaces, with Morison’s pouch as the supine drain.',
    'Place the viscera by region: stomach, duodenum, liver, biliary tree, pancreas, spleen and appendix — each with its pinned census.',
  ],
  prerequisites: ['anat-the-wall-and-the-hernia-craft'],
  blocks: [
    { kind: 'heading', text: 'The membrane and its two sacs' },
    {
      kind: 'para',
      text:
        'Lesson 4.1 ended at the peritoneum, the stack’s last layer. Now step through it. The peritoneum is a serous membrane with two faces — a parietal face lining the wall and a visceral face wrapping the organs — and between the two faces lies a potential space holding only about 50 mL of lubricating fluid. The genius of the arrangement is the reflection: the membrane does not stop at the organs but folds back onto them as double-layered slings (mesenteries, omenta, ligaments) that carry vessels, nerves and lymphatics between the wall and the gut. Every named structure in this lesson is one of those folds, and every fold has a census worth reciting.',
    },
    {
      kind: 'para',
      text:
        'The cavity divides into 2 sacs. The greater sac is the main room — from under the diaphragm, down the paracolic gutters, into the pelvis. The lesser sac (the omental bursa) is the private room behind the stomach, reached by one door only: the epiploic foramen, the foramen of Winslow. A sac reached by a single door is surgically precious and surgically dangerous at once: an infection or a leak inside the lesser sac is walled off from the main room, and the surgeon who needs to enter it must pass the foramen or open a new way through the omentum.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The two sacs: the greater sac as the main room, the lesser sac behind the stomach, and the epiploic foramen as the only door between them.',
      svg: anat4BFig1({ aria: 'a body outline showing the greater sac around the stomach, the lesser sac behind the stomach and the epiploic foramen marked as the single door between the two rooms' }),
    },
    {
      kind: 'para',
      text:
        'The door has 4 boundaries, and the anatomy of the whole portal region condenses into them. In front runs the free edge of the lesser omentum, carrying the portal triad. Behind lies the inferior vena cava. Above sits the caudate lobe of the liver. Below runs the first part of the duodenum. Read them as a risk map rather than a list: the vein behind is the cava — low pressure, high volume; the triad in front is the portal highway; the liver above and the gut below bracket the door. A surgeon working anywhere in this region holds the map: pinch in front to stop the liver bleeding, stay behind to avoid the cava, and the door itself is the landmark between the two rooms.',
    },
    {
      kind: 'derivation',
      title: 'Why the foramen’s four borders are a surgical risk map',
      statement:
        'Derive the map from what each border carries instead of memorising the list: every boundary of a door is defined by what travels along it.',
      steps: [
        { label: 'What lies in front', explanation: 'The free edge of the lesser omentum (the hepatoduodenal ligament) carries the portal triad — the portal vein, hepatic artery and bile duct — so compressing the front edge controls all three at once.' },
        { label: 'What lies behind', explanation: 'The inferior vena cava runs posteriorly, so a posterior exploration near the door meets the largest vein in the abdomen and must respect it.' },
        { label: 'What lies above and below', explanation: 'The caudate lobe above and the first part of the duodenum below fix the door’s height: the foramen admits two fingers at most, and its ceiling and floor are solid organs, not spaces.' },
        { label: 'The manoeuvre that falls out', explanation: 'Compression of the front edge — the Pringle manoeuvre — temporarily stops hepatic inflow, because the whole arterial and portal supply of the liver passes that one edge.' },
        { label: 'The map, priced', explanation: 'Front = the clamp; behind = the cava to spare; above and below = the organs that fix the door. Four borders, four surgical facts.' },
      ],
      result: 'The epiploic foramen is a risk map: the triad in front is the clamp (the Pringle manoeuvre), the cava behind is the structure to spare, and the caudate lobe and duodenum fix the door’s height.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two sacs, formally',
      text:
        'The peritoneal cavity is said to divide into a greater sac and a lesser sac if the lesser sac (omental bursa) is the isolated compartment behind the stomach communicating with the greater sac only through the epiploic foramen. Thus, the foramen’s 4 boundaries — triad in front, cava behind, caudate lobe above, first duodenum below — are the only anatomy that connects the rooms.',
    },
    { kind: 'heading', text: 'The portal triad at the door' },
    {
      kind: 'para',
      text:
        'The triad deserves its own register because three structures in one edge is the busiest real estate in the abdomen. The portal vein lies posterior — the largest, formed behind the pancreas from the splenic and superior mesenteric veins, carrying the gut’s blood to the liver. The hepatic artery proper lies to the left — the liver’s arterial supply, rising from the coeliac trunk. The common bile duct lies to the right — the liver’s drainage, gathering the right and left hepatic ducts and waiting for the cystic duct’s contribution from the gallbladder. Vein behind, artery left, duct right: the order is constant enough to name, and every gallbladder operation and every liver-trauma decision reads it.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The portal triad in cross section at the free edge: portal vein behind, hepatic artery proper left, common bile duct right — with the Pringle honesty priced below.',
      svg: anat4BFig2({ aria: 'a cross section of the free edge of the lesser omentum showing the portal vein posterior, the hepatic artery left and the common bile duct right with a Pringle note' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the triad order is worth a reflex',
      text:
        'Vein behind, artery left, duct right converts directly into practice: the duct is the structure you identify before you cut, the artery is the pulse you feel, and the vein is the structure behind every dissection plane. The Pringle pinch — compressing the free edge between thumb and finger — stops hepatic bleeding by closing the artery and vein together, buying the theatre time no other single manoeuvre buys.',
    },
    { kind: 'heading', text: 'The apron and the slings' },
    {
      kind: 'para',
      text:
        'The greater omentum is the abdomen’s apron: 4 layers of peritoneum hung from the greater curvature of the stomach, draping over the transverse colon and the small intestine like a double cloak folded on itself. Its nickname — the abdomen’s policeman — is earned at the bedside: it migrates to wrap inflammation, walling off an appendix or a perforation, which is why the omentum so often arrives in theatre already stuck to the disease. The 4 layers matter structurally too: they fuse below with the transverse mesocolon, so the omentum and the colon hang from one scaffold, and the left and right gastro-epiploic vessels run in the space between the folds.',
    },
    {
      kind: 'para',
      text:
        'The mesentery proper is the small intestine’s sling, and its geometry is the lesson’s best proportion: a root about 15 cm long runs from the duodenojejunal flexure down to the ileocolic junction, and from that short root the mesentery fans out to carry about 6 m of gut — jejunum the proximal two-fifths, ileum the distal three-fifths. The fan is the whole point: the root’s length gives the surgeon a mobile, undefended window (the root can be pinched between finger and thumb to control a bleeding mesenteric vessel), while the fan’s spread gives the gut its mobility and its vulnerability — the volvulus that twists a mobile segment on its narrow root.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The slings: the mesentery proper’s 15 cm root fanning out to 6 m of jejunum and ileum; the 4 named mesenteries; the 2 paracolic gutters and the 4 subphrenic spaces at the sides.',
      svg: anat4BFig3({ aria: 'a fan diagram with a fifteen centimetre root line fanning out to six metres of gut, side panels naming the four mesenteries and the gutter census' }),
    },
    {
      kind: 'para',
      text:
        'The named slings close their census: the mesentery proper for the jejunum and ileum; the transverse mesocolon for the transverse colon; the sigmoid mesocolon, an inverted V whose apex overlies the left common iliac bifurcation (and the left ureter crossing beneath — a fact the next lesson prices); and the mesoappendix, carrying the appendicular artery to the base that McBurney’s point marks. The gutters finish the reflection geography: 2 paracolic gutters flank the ascending and descending colon, and above, the subphrenic census counts 4 spaces — right and left anterior under the diaphragmatic domes, and right and left posterior behind, the right posterior being Morison’s pouch (the hepatorenal recess) and the left posterior being the lesser sac itself.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The named reflections and their censuses.',
      head: ['Reflection', 'Census it carries', 'The consequence it prices'],
      rows: [
        ['lesser omentum', '2 ligaments (hepatogastric, hepatoduodenal)', 'the foramen’s front edge and the triad'],
        ['greater omentum', '4 layers from the greater curvature', 'the policeman that walls off inflammation'],
        ['mesentery proper', '15 cm root to 6 m of gut (two-fifths jejunum)', 'the volvulus window and the vascular fan'],
        ['sigmoid mesocolon', 'an inverted V over the iliac bifurcation', 'the left ureter beneath its apex'],
        ['paracolic gutters', '2 (right and left)', 'the routes of free fluid and infection'],
        ['subphrenic spaces', '4 (Morison’s the right posterior)', 'the supine pool the trauma scan finds first'],
      ],
    },
    {
      kind: 'formula',
      name: 'The fan proportion',
      latex: '\\text{root} = 15\\;\\text{cm} \\quad\\text{carrying}\\quad 6\\;\\text{m of jejunum and ileum}',
      note: 'The short root is the pinchable control point; the long fan is the mobility and the volvulus window — one proportion, two consequences.',
    },
    { kind: 'heading', text: 'The gutters and the pools' },
    {
      kind: 'para',
      text:
        'Fluid in the peritoneal cavity obeys gravity and the reflections together, and the anatomy predicts the collection. Standing, free fluid runs down both paracolic gutters to the pelvis — the pouch of Douglas in the female is the lowest point of all. Supine, the drain reverses: the fluid climbs the right paracolic gutter and pools in the right posterior subphrenic space — Morison’s pouch, between the liver’s bare area above and the right kidney and colon below. The ultrasound probe of a trauma patient therefore sweeps Morison’s pouch first, then the left perisplenic space, then the pelvis: the 4 spaces and 2 gutters are not a diagram but a scan order.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 (solution aid) · The subphrenic census of 4 drawn as spaces, with Morison’s pouch flagged as the supine drain.',
      svg: anat4BSol2({ aria: 'four boxes naming the right and left anterior subphrenic spaces and the right posterior Morison pouch and the left posterior lesser sac with a supine pooling note' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The quiet 50 mL',
      text:
        'The healthy cavity holds about 50 mL of serous fluid — enough to lubricate, not enough to see. Any collection greater than a whisper is disease: blood (trauma), pus (perforation), bile (leak) or transudate (failure). The reflections decide where it hides; the census decides where to look.',
    },
    { kind: 'heading', text: 'The organs by region' },
    {
      kind: 'para',
      text:
        'The stomach hangs from both omenta and carries the simplest census: 4 parts — cardia, fundus, body, pylorus — and the pylorus itself subdivides into the antrum and the canal before the pyloric sphincter closes the road to the duodenum. The duodenum answers with the C loop: about 25 cm (twelve finger-widths) bent around the pancreatic head in 4 parts — superior, descending, horizontal, ascending. Its first 2.5 cm keeps a mesentery and stays mobile; the rest is retroperitoneal, fixed in the register the next lesson holds. The duodenojejunal flexure hangs at the L2 level on the suspensory ligament of Treitz — the surgeon’s landmark where foregut ends and midgut begins.',
    },
    {
      kind: 'para',
      text:
        'The liver weighs about 1.5 kg and owns this lesson’s most honest controversy. The surface anatomy — the falciform ligament’s visible line — says left and right lobes. The functional map says otherwise: Cantlie’s line, running from the gallbladder fossa to the inferior vena cava, divides the liver into the true functional halves, and Couinaud’s 8 segments number them by portal and hepatic vein territory. The resection surgeon cuts by Couinaud, not by the falciform — and the honesty is examinable: name the visible map, then correct it with the functional one. The biliary tree completes the liver’s register: the gallbladder (fundus at the 9th costal cartilage where the midclavicular line crosses the costal margin — Murphy’s point; 30 to 50 mL of bile concentrated; Hartmann’s pouch at the neck where stones lodge) drains through the cystic duct into the common hepatic duct, making the common bile duct, whose upper-normal diameter is about 8 mm. Calot’s triangle — cystic duct, common hepatic duct, and the liver’s inferior surface — carries the cystic artery and marks the safe dissection of every cholecystectomy.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 (solution aid) · Calot’s triangle: cystic duct, common hepatic duct and the liver’s surface, with the cystic artery inside — the geometry of the safe dissection.',
      svg: anat4BSol1({ aria: 'a triangle diagram with the cystic duct and common hepatic duct as two borders and the liver surface as the third, the cystic artery marked inside' }),
    },
    {
      kind: 'para',
      text:
        'The stomach’s hanging is worth one more sentence, because it explains the organ’s reach. Suspended between the lesser omentum along its lesser curvature and the greater omentum along its greater curvature, the stomach is the most mobile of the hollow organs — which is why a full stomach sags toward the umbilicus, why a barium study tilts it in any direction the radiologist asks, and why the omenta can carry its lymphatic drainage so widely. The mobility is also the surgical warning: a stomach that hangs can twist the omental relations around it, and the left gastro-epiploic vessels the omentum carries are the ones the apron’s surgeon must name before they bleed.',
    },
    {
      kind: 'para',
      text:
        'The liver’s own door — the porta hepatis — gathers the register together. Through it run the portal vein (posterior), the hepatic artery proper (left) and the common bile duct (right), the same triad the foramen carries, now entering the organ itself. The parallel is worth holding: the triad names the vessels at the door of the lesser sac and again at the door of the liver, and the order never changes. Between the two doors the gallbladder waits at the 9th costal cartilage, the ducts gather at about 8 mm, and the whole biliary tree reads as one system from Couinaud’s segments to the duodenum’s papilla.',
    },
    {
      kind: 'para',
      text:
        'The pancreas lies retroperitoneal in 4 named parts — head (with its uncinate process hooking behind the superior mesenteric vessels), neck, body and tail — with 2 ducts: the main duct of Wirsung, joined near its end by the accessory duct of Santorini. The tail reaches the spleen’s hilum, which is why a splenectomy prices a pancreatic injury. The spleen itself carries the classic 1 3 5 7 9 11 rule: about 1 inch thick, 3 inches wide, 5 inches long, 7 ounces, tucked against ribs 9 to 11 — intraperitoneal, the only organ this lesson slings by both omentum and mesocolon, and fragile enough that its capsule tears under forces the ribs absorb.',
    },
    {
      kind: 'para',
      text:
        'The appendix closes the regional census. Its base is constant — one-third of the way along the line from the ASIS to the umbilicus, McBurney’s point — while its tip wanders (retrocaecal in about two-thirds, then pelvic, then the rarer positions). The constancy of the base and the wander of the tip are the appendix’s exam fingerprint: pain localises at McBurney’s point while the incision plans for the tip’s position found on the table. And with the last organ named, the reflections are all accounted for: every structure in this lesson hangs by a named fold, and every fold carries a count.',
    },
    {
      kind: 'para',
      text:
        'Two regional consequences deserve their own lines before the drills, because examinations price them separately. First, the spleen’s intraperitoneal freedom is why Kehr’s sign exists: a ruptured spleen bleeds under the left diaphragm, the phrenic nerve (C3 to C5 on that side) is irritated, and the patient reports pain at the left shoulder tip — the referred map reading the subphrenic space. Second, the appendix’s two-thirds retrocaecal majority explains why appendicitis can whisper instead of shout: an appendix lying behind the caecum irritates the psoas, and the psoas stretch test — pain on extending the right hip — finds the organ the anterior wall cannot. Both signs are the reflections and the positions doing the examining for you.',
    },
    {
      kind: 'para',
      text:
        'One physiology of the membrane closes the section, because it decides how disease announces itself. The parietal peritoneum (lining the wall) is supplied by somatic nerves of the segments beneath it — the anterior abdominal wall’s T7 to L1 — so inflammation reaching it produces sharp, localised, well-finding pain that the patient can point at, worsening with movement. The visceral peritoneum (wrapping the organs) is supplied by autonomic fibres and reports dull, poorly localised, midline aching — the early pain of appendicitis around the umbilicus before the inflammation touches the parietal sheet at McBurney’s point. The shift from visceral to parietal pain is the shift from referred to localised, and the shift itself is the peritoneum’s own two faces reporting the same disease at two depths. The rule generalises to every organ this lesson slings: gallbladder pain begins as a dull epigastric ache (visceral) and sharpens at the 9th costal cartilage (parietal); a stomach ulcer’s dullness localises once the wall’s sheet is inflamed; even the lesser sac’s sealed collections announce themselves only when they reach the parietal sheet behind. Read pain as the membrane’s depth gauge, and the reflection anatomy becomes the map of how each disease grew loud.',
    },
    {
      kind: 'example',
      title: 'Worked example — reading a trauma ultrasound by the reflections',
      steps: [
        'Take the setting: a supine trauma patient, free intraperitoneal fluid suspected, and the probe in hand — begin from the anatomy, not the machine.',
        'Now place the first window: the right posterior subphrenic space, Morison’s pouch between liver and right kidney — the supine drain of the whole right gutter.',
        'So read the second: the left perisplenic space under the spleen (ribs 9 to 11 shield it), then the pelvis, the lowest room of the greater sac.',
        'Check the lesser sac: fluid behind the stomach isolates there, walled off by the omenta — the one collection the four-quadrant sweep may miss and the foramen alone explains.',
        'Hence the scan order is the subphrenic census: Morison first, the left spaces second, the pelvis third, the lesser sac remembered behind the stomach.',
      ],
      answer: 'The trauma sweep follows the reflections: Morison’s pouch (the supine pool), the left perisplenic space, the pelvis — and the lesser sac as the walled-off room the door explains.',
    },
    { kind: 'heading', text: 'Exam corner: the reflections as a counted map' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame the peritoneum as a named-structure subject, and the stem shapes are few: a foramen stem asking for the 4 boundaries, a triad stem fixing vein-artery-duct order, a mesentery stem on the root-to-gut proportion, a subphrenic stem on where supine fluid pools, a Calot stem on the triangle’s borders and cargo, and a regional census stem on the spleen’s 1 3 5 7 9 11 rule or the appendix’s McBurney base. Nothing in that register exceeds this lesson’s censuses — the drill set below grades exactly those shapes.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the register is a framing, not a citation. What the framing honestly earns is economy: the whole peritoneal cavity reduces to 2 sacs, 1 door, 4 boundaries, a triad of 3, an apron of 4 layers, a 15 cm root to 6 m, 2 gutters, 4 subphrenic spaces and a shelf of organ censuses. Recite them aloud and every stem above answers from the same rehearsal.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The peritoneal reflections at a glance: each census, its count and its consequence.',
      head: ['Census', 'Count', 'Consequence it prices'],
      rows: [
        ['sacs', '2 (greater, lesser)', 'the door is the only connection'],
        ['epiploic foramen', '4 boundaries', 'the Pringle clamp and the cava to spare'],
        ['portal triad', '3 (vein behind, artery left, duct right)', 'every biliary and liver operation reads it'],
        ['greater omentum', '4 layers', 'the policeman that walls off disease'],
        ['mesentery root', '15 cm to 6 m of gut', 'the volvulus window'],
        ['gutters', '2 paracolic', 'the fluid routes to the pelvis'],
        ['subphrenic spaces', '4', 'Morison pools supine'],
        ['spleen', '1 3 5 7 · ribs 9 to 11', 'the rib shield and the capsule tear'],
        ['appendix base', 'one third along ASIS to umbilicus', 'the constant landmark, the wandering tip'],
        ['quiet fluid', 'about 50 mL', 'anything more is disease'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'omental bursa', def: 'The lesser sac — the isolated compartment behind the stomach, communicating with the greater sac only through the epiploic foramen.' },
        { term: 'epiploic foramen', def: 'The foramen of Winslow: bounded in front by the free edge of the lesser omentum with the portal triad, behind by the inferior vena cava, above by the caudate lobe, below by the first part of the duodenum.' },
        { term: 'portal triad', def: 'The portal vein (posterior), hepatic artery proper (left) and common bile duct (right) running together in the free edge of the lesser omentum.' },
        { term: 'Morison pouch', def: 'The right posterior subphrenic (hepatorenal) space between the liver and the right kidney — where free fluid pools when the patient lies supine.' },
        { term: 'ligament of Treitz', def: 'The suspensory muscle that hangs the duodenojejunal flexure at the L2 level — the surgeon’s landmark between foregut and midgut.' },
        { term: 'Calot triangle', def: 'The cystohepatic triangle bounded by the cystic duct, the common hepatic duct and the liver’s inferior surface, carrying the cystic artery — the safe dissection of cholecystectomy.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The reflections are now named: 2 sacs joined by a door with 4 boundaries, a triad of 3 in the door’s edge, an apron of 4 layers, a 15 cm root fanning to 6 m, 2 gutters and 4 subphrenic spaces, and a shelf of organs each hanging by its own fold. The next lesson leaves the membrane for what lies behind it: lesson 4.3, The Retroperitoneal Register Held — the kidneys and ureters, the great vessels and their vertebral ladder, the pelvic diaphragm and the pouches below. When it asks why the right kidney rides lower and where the ureter crosses the brim, the answer will be priced in the reflection-free register you are about to count.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the peritoneal reflections named',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the two sacs of the peritoneal cavity and the door between them.',
              solution: [
                'Setup: the cavity divides once, so name the rooms first and the connection second.',
                'Now the rooms: the greater sac, the main cavity from diaphragm to pelvis, and the lesser sac (omental bursa) behind the stomach.',
                'So the door: the epiploic foramen, the foramen of Winslow.',
                'Check the privacy: the lesser sac communicates through that one opening only.',
                'Hence 2 sacs, 1 door — the foramen of Winslow.',
              ],
              answer: 'The greater sac and the lesser sac (omental bursa), connected only by the epiploic foramen.',
            },
            {
              q: 'How much free fluid does the healthy peritoneal cavity hold?',
              solution: [
                'Setup: the healthy cavity is a lubricated, not a flooded, space.',
                'Now the census: about 50 mL of serous fluid.',
                'So the reading rule: enough to let the gut glide, not enough to see on imaging.',
                'Check the consequence: any larger collection is disease — blood, pus, bile or transudate.',
                'Hence about 50 mL; more is pathology.',
              ],
              answer: 'About 50 mL of serous fluid; anything more is disease.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Bound the epiploic foramen on all four sides.',
              solution: [
                'Setup: the door has 4 boundaries, each defined by what travels along it.',
                'Now the front: the free edge of the lesser omentum carrying the portal triad.',
                'So the back: the inferior vena cava.',
                'Check the top and bottom: the caudate lobe of the liver above; the first part of the duodenum below.',
                'Hence triad in front, cava behind, caudate lobe above, first duodenum below.',
              ],
              answer: 'Anterior: the free edge of the lesser omentum (the triad). Posterior: the IVC. Superior: the caudate lobe. Inferior: the first part of the duodenum.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The doorway drawn: the four boundaries as a risk map.',
                  svg: anat4BSol1({ aria: 'the epiploic foramen drawn as a doorway with its four boundaries labelled front back above and below' }),
                },
              ],
            },
            {
              q: 'Give the portal triad’s three members and their positions at the free edge.',
              solution: [
                'Setup: the triad is three structures in one edge, so fix the order.',
                'Now the vein: the portal vein, posterior — the gut’s blood bound for the liver.',
                'So the artery: the hepatic artery proper, to the left.',
                'Check the duct: the common bile duct, to the right.',
                'Hence vein behind, artery left, duct right — the order every biliary operation reads.',
              ],
              answer: 'Portal vein posterior; hepatic artery proper left; common bile duct right.',
            },
            {
              q: 'Name the four mesenteries of the gut.',
              solution: [
                'Setup: the slings are named for what they carry, so list them by organ.',
                'Now the longest: the mesentery proper, carrying jejunum and ileum.',
                'So the colon’s two: the transverse mesocolon and the sigmoid mesocolon.',
                'Check the last: the mesoappendix, carrying the appendicular artery.',
                'Hence mesentery proper, transverse mesocolon, sigmoid mesocolon, mesoappendix.',
              ],
              answer: 'The mesentery proper, the transverse mesocolon, the sigmoid mesocolon and the mesoappendix.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'State the mesentery’s root-to-gut proportion and say what it prices.',
              solution: [
                'Setup: the proportion is the census, so take both numbers.',
                'Now the root: about 15 cm, from the duodenojejunal flexure to the ileocolic junction.',
                'So the gut it fans to: about 6 m — jejunum the proximal two-fifths, ileum the distal three-fifths.',
                'Check the surgical price: the short root can be pinched between finger and thumb to control a bleeding vessel.',
                'Check the pathological price: a mobile gut on a narrow root is the volvulus window.',
                'Hence 15 cm of root to 6 m of gut — the control point and the twist point in one geometry.',
              ],
              answer: 'A 15 cm root carrying about 6 m of jejunum and ileum — the pinchable control point and the volvulus window.',
            },
            {
              q: 'Where does free peritoneal fluid pool in a supine patient, and why?',
              solution: [
                'Setup: gravity and the reflections decide the pool, so trace the route.',
                'Now the route: supine, fluid climbs the right paracolic gutter.',
                'So the destination: the right posterior subphrenic space — Morison’s pouch, between liver and right kidney.',
                'Check the alternatives: the left posterior space is the lesser sac (walled off), and the anterior spaces drain less readily.',
                'Hence Morison’s pouch pools first when supine — which is why the trauma scan sweeps it before anywhere else.',
              ],
              answer: 'Morison’s pouch (the right posterior subphrenic space) — the supine drain of the right paracolic gutter.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The subphrenic census of 4 with Morison flagged as the supine pool.',
                  svg: anat4BSol2({ aria: 'four subphrenic space boxes with the right posterior Morison pouch flagged for supine pooling' }),
                },
              ],
            },
            {
              q: 'Draw Calot’s triangle from its borders and name its cargo.',
              solution: [
                'Setup: the triangle has 3 borders and 1 cargo, so fix them in turn.',
                'Now the borders: the cystic duct on one side, the common hepatic duct on the other, the liver’s inferior surface above.',
                'So the cargo: the cystic artery, running inside the triangle to the gallbladder.',
                'Check the surgical reading: identify the borders before cutting, ligate inside them.',
                'Hence cystic duct + common hepatic duct + liver surface, with the cystic artery inside — the safe cholecystectomy’s map.',
              ],
              answer: 'Cystic duct, common hepatic duct and the liver’s inferior surface — carrying the cystic artery.',
              figures: [
                {
                  caption: 'Figure 8 (solution) · Calot’s triangle with the cystic artery drawn inside.',
                  svg: anat4BSol3({ aria: 'a triangle of cystic duct and common hepatic duct with the liver surface above and the cystic artery marked inside' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A patient has a perforated appendix; at surgery the greater omentum is stuck to the inflamed region. Explain the nickname that predicted this.',
              solution: [
                'Setup: the nickname describes a behaviour, so derive the behaviour from the structure.',
                'Now the structure: the greater omentum is a mobile, 4 layer peritoneal apron hung from the stomach’s greater curvature.',
                'So the behaviour: its mobility and vascularity let it migrate to inflamed, infected or perforated regions and adhere there, walling them off.',
                'Check the consequence: at surgery the disease is often found already wrapped — the policeman arrived before the surgeon.',
                'Hence the abdomen’s policeman: the omentum’s adhesion to the perforated appendix is the nickname made real.',
              ],
              answer: 'The greater omentum — the abdomen’s policeman — migrates and adheres to inflammation, walling off the perforation before the surgeon arrives.',
            },
            {
              q: 'Why is the duodenum called retroperitoneal when its first centimetres are not?',
              solution: [
                'Setup: the answer must reconcile a general rule with a named exception.',
                'Now the rule: the duodenum’s descending, horizontal and ascending parts are fused to the posterior wall — fixed, mesentery-free, retroperitoneal.',
                'So the exception: the proximal first part keeps about 2.5 cm of mobility — a short mesentery (the duodenal cap), mobile in the greater sac.',
                'Check the imaging echo: the mobile cap is the part that fills and distends on contrast, the fixed parts hold their shape.',
                'Hence the duodenum is retroperitoneal except the first 2.5 cm — the cap that keeps the greater sac’s mobility.',
              ],
              answer: 'Its last three parts are fused to the posterior wall; only the first 2.5 cm (the duodenal cap) keeps a mesentery and stays intraperitoneal.',
            },
            {
              q: 'A resection plan cuts the liver by Cantlie’s line, though the surface shows the falciform ligament. Reconcile the two maps.',
              solution: [
                'Setup: one map is visible, one is functional — name both, then price the difference.',
                'Now the visible map: the falciform ligament’s attachment divides the surface into a left and a right lobe.',
                'So the functional map: Cantlie’s line, from the gallbladder fossa to the inferior vena cava, divides the true portal-and-bile territory in halves.',
                'Check the numbered territory: Couinaud’s 8 segments number the functional halves by their portal and hepatic veins — the units of modern resection.',
                'Hence the falciform names the surface; Cantlie and Couinaud name the function — the surgeon cuts by the second map.',
              ],
              answer: 'The falciform is the surface map; Cantlie’s line (and Couinaud’s 8 segments) is the functional map — resections follow the second.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the Pringle manoeuvre from the foramen’s boundaries alone.',
              solution: [
                'Setup: a manoeuvre is an anatomy put to work, so begin at the front edge.',
                'Now the front edge: the free edge of the lesser omentum carries the portal triad — every vessel entering the liver’s hilum.',
                'So compressing that edge between finger and thumb closes the hepatic artery and portal vein together.',
                'Check the arithmetic of inflow: the liver’s blood supply is dual, and both inflows pass one edge; closing the edge stops the haemorrhage that parenchymal pressure cannot.',
                'Check the honesty: outflow (the cava behind) is untouched — the manoeuvre buys time, not cure.',
                'Hence the Pringle is the foramen’s front border made into a clamp: the triad pinched where the door names it.',
              ],
              answer: 'Pinching the free edge compresses the portal triad — the liver’s whole inflow — buying time in hepatic haemorrhage; the anatomy of the door is the manoeuvre.',
            },
            {
              q: 'The spleen is described by the rule 1 3 5 7 9 11. Expand every number and give the clinical use of each.',
              solution: [
                'Setup: six numbers, one organ — expand them in order and attach a use.',
                'Now 1, 3, 5: about 1 inch thick, 3 inches wide, 5 inches long — the size the palpating hand expects behind the left costal margin.',
                'So 7: about 7 ounces — the weight a ruptured spleen bleeds from, and the mass an enlarged spleen exceeds.',
                'Check 9 to 11: it sits against ribs 9 to 11 — the shield that absorbs trauma and the position the percussion taps.',
                'Check the union: size, weight and ribs together explain both the fragility (a capsule tearing over ribs) and the clinical exam (palpate under the 9 to 11 shield).',
                'Hence 1 by 3 by 5 inches, 7 ounces, ribs 9 to 11 — the rule that prices palpation, percussion and rupture in one recital.',
              ],
              answer: 'About 1 inch thick, 3 inches wide, 5 inches long, 7 ounces, resting on ribs 9 to 11 — the size, weight and shield of the spleen in six digits.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A patient with a perforated duodenal ulcer deteriorates although a four-quadrant ultrasound finds no free fluid. From the reflections alone, explain where the leak may be hiding.',
              solution: [
                'Setup: the ultrasound finds the greater sac’s pools; the deterioration demands a room the sweep missed.',
                'Now the room: the lesser sac — behind the stomach, walled off from the greater sac by the omenta.',
                'So the route: a posterior duodenal (or gastric) ulcer erodes into the lesser sac directly; the leak fills the private room first.',
                'Check the door: the epiploic foramen is the only connection, and a collection that stays inside the bursa may not reach Morison or the gutters at all.',
                'Check the clinical echo: the sweep’s blind spot is exactly the room the foramen isolates — the anatomy predicts the false negative.',
                'Hence the leak hides in the lesser sac, the one space the four-quadrant sweep cannot clear — the door that isolates the room is also the reason the scan misses it.',
              ],
              answer: 'The leak fills the lesser sac, isolated behind the stomach by its single-door anatomy — the four-quadrant sweep’s blind spot by design.',
            },
            {
              q: 'Design the reflections-based examination of a febrile postoperative patient with a suspected subphrenic abscess, naming every space you interrogate and the reason each.',
              solution: [
                'Setup: a subphrenic abscess hides in one of the 4 spaces, so the examination is the census walked in order.',
                'Now space 1: Morison’s pouch (right posterior) — the supine drain; interrogate it first, fluid and infection climb the right gutter when the patient lies in bed.',
                'So space 2: the right anterior space under the right dome — the abscess that shapes the diaphragm and fixes it on breathing.',
                'Check space 3: the left anterior under the left dome, and space 4: the left posterior — the lesser sac, examined from behind the stomach, the postoperative blind room.',
                'Check the closing route: the 2 paracolic gutters below connect every space to the pelvis, so the pelvis is swept last as the standing drain.',
                'Hence Morison, the two anterior domes, the lesser sac, then the gutters and pelvis — the census as a scan protocol, each space reasoned before probed.',
              ],
              answer: 'Interrogate Morison’s pouch, the right and left anterior spaces and the lesser sac (then the gutters and pelvis) — the 4 space census walked as a protocol.',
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
          q: 'The epiploic foramen is bounded posteriorly by:',
          options: [
            'the portal vein',
            'the caudate lobe of the liver',
            'the inferior vena cava',
            'the first part of the duodenum',
            'the common bile duct',
          ],
          answer: 2,
          explain:
            'The foramen’s posterior boundary is the inferior vena cava: option (c). Why each wrong option fails: (a) the portal vein runs in the free edge IN FRONT of the foramen as part of the triad; (b) the caudate lobe is the superior boundary; (d) the first part of the duodenum is the inferior boundary; (e) the bile duct is a triad member in the anterior edge, not behind. Only (c) names the great vein that the door must respect behind.',
        },
        {
          q: 'Within the portal triad, the common bile duct lies:',
          options: [
            'posterior to the portal vein',
            'to the right of the hepatic artery',
            'to the left of the hepatic artery',
            'inside the caudate lobe',
            'behind the inferior vena cava',
          ],
          answer: 1,
          explain:
            'The triad’s order is constant: vein behind, artery left, duct right — so the common bile duct lies to the right of the hepatic artery: option (b). Why each wrong option fails: (a) the PORTAL VEIN is the posterior member, not the duct; (c) the artery occupies the left position, the duct the right — the option reverses them; (d) the caudate lobe sits above the foramen, outside the triad; (e) the cava is behind the foramen, carrying no duct. Only (b) preserves vein-artery-duct order as the reader of every biliary dissection learns it.',
        },
        {
          q: 'The root of the mesentery proper measures about:',
          options: [
            '6 cm and fans out to about 15 m of gut',
            '15 cm and fans out to about 1 m of gut',
            '50 cm and fans out to about 6 m of gut',
            '15 m from flexure to junction',
            '15 cm and fans out to about 6 m of gut',
          ],
          answer: 4,
          explain:
            'The proportion is the lesson’s best census: a root of about 15 cm running from the duodenojejunal flexure to the ileocolic junction, fanning to about 6 m of jejunum and ileum: option (e). Why each wrong option fails: (a) swaps and inflates both numbers; (b) understates the fan — 1 m is a fraction of the gut the root actually carries; (c) inflates the root, which must stay short enough to pinch; (d) confuses root with gut and centimetres with metres. Only (e) prices both the surgical pinch and the volvulus window.',
        },
        {
          q: 'In a supine patient, free intraperitoneal fluid pools first in:',
          options: [
            'the left anterior subphrenic space',
            'the left posterior subphrenic space',
            'Morison’s pouch, the right posterior space',
            'the right anterior subphrenic space',
            'the omental bursa only',
          ],
          answer: 2,
          explain:
            'Supine, fluid climbs the right paracolic gutter and pools in the right posterior subphrenic space — Morison’s pouch, between liver and right kidney: option (c). Why each wrong option fails: (a) the left anterior space sits higher and drains less readily; (b) the left posterior space is the lesser sac, walled off behind the stomach; (d) the right anterior space receives less than the posterior pool; (e) the bursa collects only what reaches it through the foramen. Only (c) matches the gravity route the trauma scan exploits first.',
        },
        {
          q: 'Calot’s triangle contains:',
          options: [
            'the cystic artery',
            'the right hepatic artery only',
            'the portal vein',
            'the accessory pancreatic duct',
            'the left gastric artery',
          ],
          answer: 0,
          explain:
            'Calot’s triangle — cystic duct, common hepatic duct and the liver’s inferior surface — carries the cystic artery to the gallbladder: option (a). Why each wrong option fails: (b) the right hepatic artery may run near the triangle but the named cargo is the cystic artery; (c) the portal vein stays in the triad’s posterior member, far from Calot; (d) the accessory duct of Santorini drains the pancreas, not the biliary triangle; (e) the left gastric artery belongs to the stomach’s lesser curvature. Only (a) names the cargo the cholecystectomy dissection must ligate inside the borders.',
        },
      ],
    },
  ],
}
