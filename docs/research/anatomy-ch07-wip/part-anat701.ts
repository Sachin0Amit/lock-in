import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 7.1 · The Neural-Tube and the Folate Honesty — seat A
   Vivid palette + svg helpers, all prefixed a71 / f71 (collision-safe).
   The embryo read as a clinic ledger: the gamete census halves, the
   week of twos counts to six, the tube zips shut — and folate pays
   the receipt. Every number pinned in pin_check_anat7.py section (A).
   ================================================================ */

const a71 = {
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

const a71FONT = 'system-ui, sans-serif'

function f71Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a71FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a71.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f71Txt(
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
  const fill = opts.fill ?? a71.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f71Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f71Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f71Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function f71Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f71Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f71Rrect(x, y - 15, wBox, 22, 11, a71.tintB, color, 1.4) +
    f71Txt(x + wBox / 2, y, s, { size: 11.5, fill: a71.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------------- body figures ---------------- */

function f71Fig1(o: { aria: string }): string {
  const W = 820
  const H = 540
  const p: string[] = []
  p.push(f71Txt(410, 26, 'the oocyte census ladder: the pool narrows from birth to puberty to the ovulated few', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(60, 60, 320, 70, 10, a71.tintA, a71.structure, 1.8))
  p.push(f71Txt(220, 88, 'AT BIRTH · about 2,000,000 oocytes', { size: 12, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 110, 'the whole pool a baby girl is born holding', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(220, 136, 220, 158, a71.teal, 2))
  p.push(f71Txt(236, 152, 'the 0.20 share survives', { size: 10, fill: a71.accent, bold: true }))
  p.push(f71Rrect(100, 164, 240, 70, 10, a71.paper, a71.teal, 1.8))
  p.push(f71Txt(220, 192, 'AT PUBERTY · about 400,000', { size: 12, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 214, 'the pool the grown body keeps', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(220, 240, 220, 262, a71.conn, 2))
  p.push(f71Txt(236, 256, 'the 0.001 share · 0.1% ever ovulate', { size: 10, fill: a71.accent, bold: true }))
  p.push(f71Rrect(140, 268, 160, 70, 10, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(220, 296, 'OVULATED · about 400', { size: 12, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 318, 'in a whole lifetime', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(220, 344, 220, 366, a71.accent, 2))
  p.push(f71Rrect(120, 372, 200, 44, 8, a71.paper, a71.conn, 1.6))
  p.push(f71Txt(220, 398, 'each meets the ampulla', { size: 10.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(400, 60, 400, 160, 10, a71.paper, a71.structure, 1.8))
  p.push(f71Txt(420, 84, 'THE TWO SHARES, COMPUTED', { size: 12, fill: a71.structure, bold: true }))
  p.push(f71Txt(420, 110, 'puberty share = 400,000 / 2,000,000 = 0.20', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 130, 'ovulated share = 400 / 400,000 = 0.001', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 150, '0.001 of the pool = 0.1% — one in a thousand', { size: 10.5, fill: a71.accent, bold: true }))
  p.push(f71Txt(420, 178, 'the gamete census halves once: 46 / 2 = 23', { size: 10.5, fill: a71.tealInk }))
  p.push(f71Txt(420, 196, 'the ladder narrows twice more: 0.20, then 0.001', { size: 10.5, fill: a71.tealInk }))
  p.push(f71Rrect(400, 240, 400, 120, 10, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(420, 266, 'WHY THE CLINIC CARES', { size: 12, fill: a71.accent, bold: true }))
  p.push(f71Txt(420, 292, 'sperm: 200–300 million per ejaculate — a flood', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 312, 'oocytes: about 400 in a lifetime — a rationed list', { size: 10.5, fill: a71.ink }))
  p.push(f71Txt(420, 340, 'the meeting happens in the ampulla of the uterine tube', { size: 10.5, fill: a71.ink, bold: true }))
  p.push(f71Rrect(400, 380, 400, 110, 10, a71.paper, a71.teal, 1.6))
  p.push(f71Txt(590, 404, 'the funnel is the census', { size: 11, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(420, 430, 'every later structure the other chapters walked', { size: 10, fill: a71.ink }))
  p.push(f71Txt(420, 448, 'was once one cell among two million — then', { size: 10, fill: a71.ink }))
  p.push(f71Txt(420, 466, 'one cell among 400 — the funnel chose', { size: 10, fill: a71.ink }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Fig2(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(f71Txt(410, 26, 'the week of twos: 2 trophoblast layers, 2 disc layers, 2 cavities — the census of 6', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 70, 470, 50, 8, a71.tintA, a71.structure, 1.8))
  p.push(f71Txt(275, 99, 'syncytiotrophoblast — the digging front', { size: 11.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 122, 470, 44, 8, a71.paper, a71.teal, 1.8))
  p.push(f71Txt(275, 148, 'cytotrophoblast — the tidy layer beneath', { size: 11.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(`<ellipse cx="275" cy="205" rx="150" ry="28" fill="${a71.grid}" stroke="${a71.teal}" stroke-width="1.8"/>`)
  p.push(f71Txt(275, 209, 'amniotic cavity', { size: 11.5, fill: a71.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(f71Rrect(115, 245, 320, 42, 8, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(275, 270, 'epiblast · the upper plate', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(115, 295, 320, 42, 8, a71.paper, a71.accent, 1.8))
  p.push(f71Txt(275, 320, 'hypoblast · the lower plate', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(`<ellipse cx="275" cy="380" rx="160" ry="30" fill="${a71.tintA}" stroke="${a71.conn}" stroke-width="1.8"/>`)
  p.push(f71Txt(275, 384, 'yolk sac · the packed lunch', { size: 11.5, fill: a71.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(f71Txt(275, 445, 'the disc is the embryo proper; the wall layers build the exchange', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Txt(275, 463, 'the cavities cushion it above and feed it below', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Rrect(530, 70, 260, 40, 8, a71.structure, a71.structure, 1.6))
  p.push(f71Txt(660, 95, 'THE WEEK OF TWOS', { size: 12.5, fill: a71.white, anchor: 'middle', bold: true }))
  p.push(f71Rrect(530, 124, 260, 64, 8, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(660, 148, '2 trophoblast layers', { size: 11, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(660, 168, 'syncytiotrophoblast · cytotrophoblast', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(530, 196, 260, 64, 8, a71.tintB, a71.accent, 1.6))
  p.push(f71Txt(660, 220, '2 disc layers', { size: 11, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(660, 240, 'epiblast · hypoblast', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(530, 268, 260, 64, 8, a71.paper, a71.teal, 1.6))
  p.push(f71Txt(660, 292, '2 cavities', { size: 11, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Txt(660, 312, 'amniotic cavity · yolk sac', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(530, 348, 260, 48, 8, a71.tintA, a71.conn, 1.8))
  p.push(f71Txt(660, 378, '2 + 2 + 2 = 6 structures', { size: 12, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(530, 412, 260, 88, 8, a71.paper, a71.structure, 1.4))
  p.push(f71Txt(660, 438, 'the embryo proper is the disc', { size: 10.5, fill: a71.ink, anchor: 'middle' }))
  p.push(f71Txt(660, 458, 'the wall layers build the placenta’s front', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Txt(660, 478, 'the cavities cushion and feed it', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Fig3(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(f71Txt(410, 26, 'neurulation: the plate folds, the tube closes, the neuropores shut last', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(25, 60, 230, 240, 10, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(140, 84, 'day 18 · the neural plate', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(140, 150, 'a flat slab of ectoderm', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Rrect(70, 170, 140, 18, 6, a71.accent, a71.accent, 1.8))
  p.push(f71Txt(140, 210, 'on the back of the embryo', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(258, 180, 292, 180, a71.conn, 2.2))
  p.push(f71Rrect(295, 60, 230, 240, 10, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(410, 84, 'the folds rise', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Line(330, 165, 350, 215, a71.accent, 2.4))
  p.push(f71Line(350, 215, 440, 215, a71.accent, 2.4))
  p.push(f71Line(440, 215, 460, 165, a71.accent, 2.4))
  p.push(f71Dot(330, 165, 4, a71.conn))
  p.push(f71Dot(460, 165, 4, a71.conn))
  p.push(f71Txt(335, 150, 'neural folds', { size: 10, fill: a71.accent, bold: true }))
  p.push(f71Txt(468, 152, 'neural crest cells', { size: 10, fill: a71.conn, bold: true }))
  p.push(f71Txt(395, 237, 'the neural groove between them', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Txt(410, 262, 'the crests will set the crest cells free', { size: 9.5, fill: a71.conn, anchor: 'middle' }))
  p.push(f71Arrow(528, 180, 562, 180, a71.conn, 2.2))
  p.push(f71Rrect(565, 60, 230, 240, 10, a71.paper, a71.structure, 1.6))
  p.push(f71Txt(680, 84, 'the tube closes', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(680, 130, 'neural tube', { size: 11.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(`<circle cx="680" cy="185" r="42" fill="${a71.tintB}" stroke="${a71.accent}" stroke-width="2.2"/>`)
  p.push(f71Dot(630, 155, 4, a71.conn))
  p.push(f71Dot(730, 155, 4, a71.conn))
  p.push(f71Txt(680, 250, 'the crests ride along and detach', { size: 9.5, fill: a71.conn, anchor: 'middle' }))
  p.push(f71Line(40, 400, 780, 400, a71.structure, 2))
  p.push(f71Line(90, 392, 90, 408, a71.teal, 2))
  p.push(f71Txt(90, 378, 'day 18', { size: 10.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(90, 428, 'the plate', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(290, 392, 290, 408, a71.conn, 2))
  p.push(f71Txt(290, 378, 'day 22', { size: 10.5, fill: a71.conn, anchor: 'middle', bold: true }))
  p.push(f71Txt(290, 428, 'fusion begins · cervical region', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(470, 392, 470, 408, a71.accent, 2))
  p.push(f71Txt(470, 378, 'day 25', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(470, 428, 'rostral neuropore closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(700, 392, 700, 408, a71.warn, 2))
  p.push(f71Txt(700, 378, 'day 27–28', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(700, 428, 'caudal neuropore closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(470, 352, 700, 352, a71.accent, 1.8))
  p.push(f71Arrow(700, 352, 470, 352, a71.accent, 1.8))
  p.push(f71Txt(585, 340, 'the 2.5 day spread', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 470, 740, 60, 8, a71.tintB, a71.warn, 1.6))
  p.push(f71Txt(410, 494, 'both ends stay open together for the last 2.5 days — the tube zips from the cervical region outward', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(410, 514, 'a gap at the top is anencephaly; a gap at the tail is spina bifida — see the failure map next', { size: 10, fill: a71.ink, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Fig4(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(f71Txt(410, 26, 'the failure map: where the tube stays open decides the defect’s name', { size: 13.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(150, 100, 520, 60, 26, a71.paper, a71.structure, 2))
  p.push(f71Txt(170, 88, 'rostral · the head end', { size: 10.5, fill: a71.accent, bold: true }))
  p.push(f71Txt(650, 88, 'caudal · the tail end', { size: 10.5, fill: a71.accent, anchor: 'end', bold: true }))
  p.push(f71Txt(410, 136, 'the closed tube · the brain and cord ahead', { size: 10.5, fill: a71.structure, anchor: 'middle', bold: true }))
  p.push(f71Line(410, 160, 410, 185, a71.conn, 1.6))
  p.push(f71Txt(410, 205, 'fusion begins here · the cervical region', { size: 10.5, fill: a71.conn, anchor: 'middle', bold: true }))
  p.push(f71Line(150, 90, 150, 170, a71.warn, 2, '6 4'))
  p.push(f71Line(670, 90, 670, 170, a71.warn, 2, '6 4'))
  p.push(f71Arrow(180, 172, 180, 224, a71.warn, 2))
  p.push(f71Arrow(640, 172, 640, 224, a71.warn, 2))
  p.push(f71Rrect(40, 230, 360, 130, 10, a71.paper, a71.warn, 1.8))
  p.push(f71Txt(220, 256, 'rostral neuropore stays open', { size: 11.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 284, 'anencephaly', { size: 13.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(220, 310, 'the brain roof never closes', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Txt(220, 328, 'the failure is fatal', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(420, 230, 360, 130, 10, a71.tintB, a71.warn, 1.8))
  p.push(f71Txt(600, 256, 'caudal neuropore stays open', { size: 11.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(600, 284, 'spina bifida (myelomeningocele)', { size: 13, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(600, 310, 'the tail end of the tube stays open', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Txt(600, 328, 'meninges and cord bulge into a sac', { size: 9.5, fill: a71.inkOnPaper, anchor: 'middle' }))
  p.push(f71Rrect(40, 380, 740, 70, 8, a71.tintB, a71.warn, 1.6))
  p.push(f71Txt(410, 408, 'the receipt: neural tube defects touch about 1 per 1000 births — population dependent', { size: 11.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(410, 432, 'the map is the exam’s favourite: rostral up, caudal down, and folate helps close both', { size: 10.5, fill: a71.ink, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

/* ---------------- solution figures ---------------- */

function f71Sol1(o: { aria: string }): string {
  const W = 460
  const H = 250
  const p: string[] = []
  p.push(f71Rrect(30, 30, 400, 56, 8, a71.tintA, a71.structure, 1.8))
  p.push(f71Txt(230, 63, 'the birth pool · about 2,000,000', { size: 11.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Arrow(230, 90, 230, 106, a71.teal, 2))
  p.push(f71Rrect(70, 110, 320, 56, 8, a71.paper, a71.teal, 1.8))
  p.push(f71Txt(230, 135, 'the pubertal pool · about 400,000', { size: 11.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(230, 155, 'the 0.20 share of the birth pool', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(230, 170, 230, 186, a71.conn, 2))
  p.push(f71Rrect(110, 190, 240, 50, 8, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(230, 220, 'ovulated · about 400 · the 0.001 share', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Sol2(o: { aria: string }): string {
  const W = 460
  const H = 230
  const p: string[] = []
  p.push(f71Line(40, 120, 420, 120, a71.structure, 2))
  p.push(f71Line(70, 112, 70, 128, a71.teal, 2))
  p.push(f71Txt(70, 100, 'day 18', { size: 10.5, fill: a71.teal, anchor: 'middle', bold: true }))
  p.push(f71Txt(70, 146, 'the plate', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(170, 112, 170, 128, a71.conn, 2))
  p.push(f71Txt(170, 100, 'day 22', { size: 10.5, fill: a71.conn, anchor: 'middle', bold: true }))
  p.push(f71Txt(170, 146, 'fusion begins', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(290, 112, 290, 128, a71.accent, 2))
  p.push(f71Txt(290, 100, 'day 25', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Txt(290, 146, 'rostral closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Line(390, 112, 390, 128, a71.warn, 2))
  p.push(f71Txt(390, 100, 'day 27–28', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  p.push(f71Txt(390, 146, 'caudal closes', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  p.push(f71Arrow(290, 80, 390, 80, a71.accent, 1.8))
  p.push(f71Arrow(390, 80, 290, 80, a71.accent, 1.8))
  p.push(f71Txt(340, 70, '2.5 days', { size: 10.5, fill: a71.accent, anchor: 'middle', bold: true }))
  p.push(f71Rrect(40, 180, 380, 34, 8, a71.tintB, a71.accent, 1.6))
  p.push(f71Txt(230, 202, 'both ends open together for the last 2.5 days', { size: 10.5, fill: a71.warn, anchor: 'middle', bold: true }))
  return f71Svg(W, H, o.aria, p.join(''))
}

function f71Sol3(o: { aria: string }): string {
  const W = 460
  const H = 280
  const p: string[] = []
  p.push(f71Txt(230, 24, 'the fate strip of the three layers', { size: 11.5, fill: a71.ink, anchor: 'middle', bold: true }))
  p.push(f71Rrect(30, 40, 400, 64, 8, a71.tintB, a71.accent, 1.8))
  p.push(f71Txt(50, 68, 'ectoderm', { size: 12, fill: a71.accent, bold: true }))
  p.push(f71Txt(50, 90, 'the neural tube · the skin’s epidermis', { size: 10, fill: a71.ink }))
  p.push(f71Rrect(30, 116, 400, 64, 8, a71.paper, a71.structure, 1.8))
  p.push(f71Txt(50, 144, 'mesoderm', { size: 12, fill: a71.structure, bold: true }))
  p.push(f71Txt(50, 166, 'muscle · bone · vessels · the heart', { size: 10, fill: a71.ink }))
  p.push(f71Rrect(30, 192, 400, 64, 8, a71.tintA, a71.conn, 1.8))
  p.push(f71Txt(50, 220, 'endoderm', { size: 12, fill: a71.conn, bold: true }))
  p.push(f71Txt(50, 242, 'the gut lining · the airway', { size: 10, fill: a71.ink }))
  p.push(f71Txt(230, 272, 'gastrulation sorts the body into these three streams', { size: 9.5, fill: a71.tealInk, anchor: 'middle' }))
  return f71Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat701: Lesson = {
  id: 'anat-the-neural-tube-and-the-folate-honesty',
  number: '7.1',
  title: 'The Neural-Tube and the Folate Honesty',
  concepts: [
    'gamete census',
    'blastocyst',
    'bilaminar disc',
    'primitive streak',
    'gastrulation',
    'neural plate',
    'neuropore closure',
    'neural tube defect',
  ],
  objectives: [
    'Recompute the gamete census — 46 halves to 23 — and price the oocyte ladder: about 2,000,000 at birth, about 400,000 at puberty (the 0.20 share), about 400 ovulated in a lifetime (the 0.001 share).',
    'Walk week one from the ampulla to the implantation window — morula about day 3 at 12–16 cells, blastocyst about day 5, implantation day 6–7 to day 11–12, a window of 5.0 days.',
    'Count the week of twos — 2 trophoblast layers, 2 disc layers, 2 cavities, $2 + 2 + 2 = 6$ — and trace gastrulation from the primitive streak to the three germ layers.',
    'Recompute the closure window: fusion about day 22, the rostral neuropore about day 25, the caudal about day 27–28 — a spread of 2.5 days — and map each failure to its named defect.',
    'Price the folate receipt straight: the MRC trial gave 4 mg/day and a 72% recurrence cut; the public register gives 400 µg/day and up to about 70% for first occurrences — and keep the two registers honest.',
  ],
  prerequisites: ['anat-the-circle-and-the-stroke-register'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'mrc-vitamin-study-1991', 'cdc-folic-acid-register', 'openstax-anatomy-development'],
  blocks: [
    {
      kind: 'para',
      text:
        'Chapter 6 ended by pricing the circle and the stroke register straight — the grown brain, fed by the circle of Willis, paying in deficits when a vessel fails. This chapter steps back. Way back. Every structure the other chapters walked — the cord and its segments, the tracts with their crossings, the skull and the circle — was once a flat plate of cells, no bigger than a stamp. The clinic meets that plate at the very start. A pregnant person asks one question: is my baby building its tube? And the tube’s whole story — when it folds, when it closes, what happens if it does not — is priced in days and in one vitamin. That is this lesson: the embryo’s first month, read the way the clinic reads it, as a ledger with receipts.',
    },
    {
      kind: 'para',
      text:
        'The route is mechanical on purpose. First the gamete registers: how the census halves, and how the oocyte pool narrows from two million to 400. Then week one, the journey: fertilisation, the morula, the blastocyst, the implantation window. Then week two, the week of twos: the bilaminar disc and its census of six. Then week three: gastrulation lays the three germ layers, and neurulation folds the neural plate into the tube — the lesson’s spine. Then the failure map and the folate honesty: what an open neuropore costs, and what 400 µg a day actually buys. Worked illustrations rehearse the arithmetic, the drill set rehearses the days, and the quiz audits both.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the neural tube',
      text:
        '*The neural tube* is said to be the embryonic structure formed when the neural plate — a flat slab of ectoderm on the back of the embryo — folds, fuses along its top, and closes into a hollow tube; it is the whole ancestor of the brain and the spinal cord. Thus, the plate closes rostrally about day 25 and caudally about day 27–28, and every name in neuroanatomy — cord, brainstem, cortex — is a later address inside this one tube. In five-year-old words: imagine a flat strip of dough. You curl its two long edges up until they kiss, and the strip becomes a little sealed pipe. That pipe is the neural tube — and the pipe’s sealed-ness is what folate is for.',
    },
    { kind: 'heading', text: 'The gamete registers: the census halves' },
    {
      kind: 'para',
      text:
        'Start with the census every clinic inherits. A body cell holds 46 chromosomes. Picture two school bags. Each bag holds 23 chromosomes — one bag came from the mother, one from the father. Two bags of 23 make 46, the **diploid** count — think of the two-bag pair, one from each parent. Now the hand-off rule. A **gamete** — a sperm or an oocyte — carries only one bag: 23 chromosomes, the **haploid** count — think of a single bag, packed ready to meet another. The halving law is the first arithmetic of the lesson: $46 \\div 2 = 23$. When gametes meet, the bags combine, and $23 + 23$ restores 46. The census closes. The next person gets the full ledger.',
    },
    {
      kind: 'para',
      text:
        'The two gamete registers could not be more different in traffic. The sperm register is a flood: 200–300 million per ejaculate, a crowd the size of a city, most of whom will never reach the door. The oocyte register is a rationed list that narrows twice — a funnel. A baby girl is born holding about $2{,}000{,}000$ oocytes, the whole endowment, made before birth and never restocked. At puberty the pool has narrowed to about $400{,}000$. In a whole reproductive life, only about 400 will ever ovulate. For example, read the ladder by its shares:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'at birth the pool stands at about $2{,}000{,}000$ oocytes — the full ledger, already written',
        'at puberty the pool has narrowed to about $400{,}000$ — the 0.20 share, a fifth of the birth pool',
        'across a lifetime only about 400 ovulate — the 0.001 share, just 0.1% of the pubertal pool, one in a thousand',
      ],
    },
    {
      kind: 'equation',
      latex: '\\text{halving: } 46 \\div 2 = 23 \\qquad \\text{puberty share: } \\frac{400{,}000}{2{,}000{,}000} = 0.20 \\qquad \\text{ovulated share: } \\frac{400}{400{,}000} = 0.001 \\tag{1}',
      note: 'the gamete census halves once (46 to 23) and the oocyte funnel narrows twice (the 0.20 share, then the 0.001 share) — every week-window in this lesson is priced on top of these counts.',
    },
    {
      kind: 'derivation',
      title: 'The oocyte share ladder',
      statement:
        'Derive the two shares of the oocyte funnel from the pool counts alone — the narrowing is arithmetic, not decoration.',
      steps: [
        { label: 'Fix the birth pool', explanation: 'The birth pool stands at about $2{,}000{,}000$ oocytes — the whole endowment, built before birth and never restocked.' },
        { label: 'The puberty step', explanation: 'At puberty the pool is about $400{,}000$, so the surviving share is $400{,}000 \\div 2{,}000{,}000 = 0.20$ — a fifth of the pool reaches the starting line.' },
        { label: 'The ovulation step', explanation: 'Across a reproductive life about 400 ovulate, so the ovulated share is $400 \\div 400{,}000 = 0.001$ — the 0.1% ration, one in a thousand of the pubertal pool.' },
        { label: 'Read the funnel upward', explanation: 'Each narrowing is a selection the body runs on its own clock; the clinic only ever meets the last row — the roughly 400 cells that could ever meet a sperm.' },
      ],
      result: 'The ladder closes: $0.20$ survive to puberty and $0.001$ ever ovulate — the funnel is the census.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The oocyte census ladder: the birth pool of about $2{,}000{,}000$ narrows to about $400{,}000$ at puberty — the 0.20 share — and to about 400 ovulated in a lifetime — the 0.1% ration, one in a thousand. The gamete census starts it: 46 halves to 23.',
      svg: f71Fig1({ aria: 'the oocyte census ladder with three narrowing bars, about two million at birth, about 400,000 at puberty with the 0.20 share, and about 400 ovulated with the 0.001 share, beside panels computing the two shares and the clinic meaning' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the funnel matters at the bedside',
      text:
        'A census memorised by rote decays; a funnel re-derived from its shares does not. Fix the two pinned counts and the exam’s favourite asymmetry falls out for free: sperm arrive in floods of 200–300 million, oocytes arrive one at a time from a lifetime list of about 400. So the oocyte is the scarce register. Every step that touches it — the monthly ovulation, the tube’s cilia sweeping, the ampulla’s waiting room — is a bottleneck the clinic can actually lose patients at. Keep the funnel in your head and the next lesson’s fertility arithmetic reads itself.',
    },
    {
      kind: 'para',
      text:
        'Where do the two registers meet? In the ampulla. The **ampulla** — think of a wide waiting room just past the uterine tube’s narrow entrance — is where sperm and oocyte usually meet. One sperm from the flood enters the one oocyte from the ration, and the census closes: $23 + 23$ back to 46. That single restored cell is the **zygote** — think of the two school bags zipped into one backpack, ready to be copied again and again. The journey that follows is week one, and it runs on a clock the clinic can read in days.',
    },
    { kind: 'heading', text: 'Week one, the journey: from the ampulla to the wall' },
    {
      kind: 'para',
      text:
        'Week one is a journey with a timetable. The zygote does not travel as a single cell for long — it copies itself while it drifts down the tube. By about day 3 the copies form the **morula** — think of a mulberry: a tight little ball of round cells, which is exactly what the name means. The census at this stop is 12–16 cells. By about day 5 the ball has secretly filled with fluid and become the **blastocyst** — think of a water balloon with a cluster of grapes tucked into one wall: the grapes are the cells that will become the body, the balloon wall is the layer that will dig in. Then the journey ends at the wall of the womb. **Implantation** — the burrowing-in — begins about day 6–7 and finishes about day 11–12. The whole window is $11.5 - 6.5 = 5.0$ days wide. Can you picture the balloon pressing into soft soil? That is the whole scene.',
    },
    {
      kind: 'para',
      text:
        'Read the timetable as a clinic ledger, not a poem. Each stop has a pinned mark: the ampulla hosts fertilisation; about day 3 the morula stands at 12–16 cells; about day 5 the blastocyst is ready; implantation opens about day 6–7 and is complete about day 11–12 — a 5-day window in total. Why does the ledger matter? Because everything the tube builds later happens in the same narrow days: the plate that folds into the neural tube is laid while the journey’s house is still being built. One week of days, and the body’s whole address book is written.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Dates are windows, not appointments',
      text:
        'The day-marks in this lesson are census marks, not clocks you can hold to the hour. Implantation opens about day 6–7 and completes about day 11–12 — that is a 5-day window, and a healthy embryo can sit anywhere inside it. The common exam trap is to treat a day-number as an appointment and answer a question about one embryo with the midpoint only. Price the window first, then the mark: the pin is that implantation is complete by about day 11–12, not that it happens on a named hour. Ward practice agrees — pregnancies are dated from the last period and the scan, never from the morula.',
    },
    { kind: 'heading', text: 'Week two: the week of twos' },
    {
      kind: 'para',
      text:
        'Week two has a nickname worth keeping: the week of twos. Everything in it comes in pairs. The implanted blastocyst settles into the wall, and its inner cluster flattens into two stacked plates — the **bilaminar disc** — think of two pancakes stacked one on the other. The upper pancake is the **epiblast** — think of the top slice of bread; the lower is the **hypoblast** — think of the plate under it. Meanwhile the balloon wall splits into two layers: the **cytotrophoblast** — think of the tidy inner wallpaper of neat cells — and the **syncytiotrophoblast** — think of the digging front, a merged mass with no cell borders that burrows into the wall. And the embryo grows two cavities: the **amniotic cavity** above the disc — think of a water cushion hugging the top pancake — and the **yolk sac** below — think of a packed lunch sack under the bottom pancake. Count them: $2 + 2 + 2 = 6$. Two trophoblast layers, two disc layers, two cavities. That is the whole census of week two.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The bilaminar disc cross-section: the two trophoblast layers — syncytiotrophoblast as the digging front, cytotrophoblast as the tidy layer beneath; the two disc layers — epiblast over hypoblast; and the two cavities — the amniotic cavity above the disc, the yolk sac below. The census reads 2 + 2 + 2 = 6.',
      svg: f71Fig2({ aria: 'the bilaminar disc cross-section with syncytiotrophoblast and cytotrophoblast bands, epiblast and hypoblast plates, the amniotic cavity above and the yolk sac below, beside the week of twos census panel' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The week of twos also opens the placenta’s ledger',
      text:
        'The trophoblast split is the placenta’s opening move, priced in the same census as the disc. The syncytiotrophoblast is the digging front — it erodes into the wall’s vessels and does the exchanging work; the cytotrophoblast is the tidy layer beneath it, feeding the front with fresh cells. So the week-of-twos census prices both ledgers at once: the embryo’s two plates will build the body, and the wall’s two layers will build the exchange. Keep the pairs straight and the next lessons’ placental receipts read cleanly.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'morula', def: 'the berry-stage embryo of about day 3: a solid ball of 12–16 cells — the name means little mulberry.' },
        { term: 'blastocyst', def: 'the fluid-filled stage of about day 5: a sphere whose wall will dig in, with the body-building cell cluster tucked at one pole.' },
        { term: 'implantation', def: 'the burrowing of the blastocyst into the womb wall: it begins about day 6–7 and completes about day 11–12 — a 5-day window.' },
        { term: 'bilaminar disc', def: 'the week-two embryo proper: two stacked plates of cells, epiblast above and hypoblast below.' },
        { term: 'epiblast', def: 'the upper plate of the bilaminar disc; every germ layer of the body will be built from it.' },
        { term: 'hypoblast', def: 'the lower plate of the bilaminar disc; it lines the yolk sac and is replaced as gastrulation proceeds.' },
      ],
    },
    { kind: 'heading', text: 'Week three: gastrulation and the three germ layers' },
    {
      kind: 'para',
      text:
        'Week three is the week the body chooses its plans. About day 15, a seam appears down the middle of the epiblast — the **primitive streak** — think of a finger-drawn seam down the middle of the top pancake. Cells pour through that seam and settle into three floors. The sorting is **gastrulation** — think of one batter poured into three pans: it is the single most important event of the first month, because every organ the reader will ever study starts in one of the three pans. The pans are the **germ layers**, and there are exactly three. For example, name the streams:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the **ectoderm** — the outer stream, the cells that stayed out; it will fold the neural tube and cover the body',
        'the **mesoderm** — the middle stream, the cells that poured through and filled the space between; it builds muscle, bone, vessels and the heart',
        'the **endoderm** — the inner stream, the cells that lined the bottom; it lines the gut and the airway',
      ],
    },
    {
      kind: 'table',
      caption: 'The germ-layer fate table — the exam’s favourite three-row map.',
      head: ['germ layer', 'what it becomes', 'the exam handle'],
      rows: [
        ['ectoderm', 'the neural tube, the neural crest, the skin’s epidermis', 'the outside coat and the whole CNS'],
        ['mesoderm', 'muscle, bone, vessels, the heart, the kidneys, blood', 'the middle machinery'],
        ['endoderm', 'the gut lining, the airway, the liver, the pancreas', 'the lining layers'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why gastrulation is the book’s hinge',
      text:
        'Every later chapter of this book walks a structure whose first address is one of the three germ layers. The cord and its tracts — ectoderm, folded. The heart — mesoderm, tubed. The gut — endoderm, lined. So the fate table is not trivia; it is the book’s own map folded into three rows. A census memorised by rote decays, but a three-row map re-derived from the seam does not: name the streak, follow the pour, and each organ’s floor answers itself.',
    },
    { kind: 'heading', text: 'Neurulation: the plate folds into the tube' },
    {
      kind: 'para',
      text:
        'Now the lesson’s spine. About day 18, a slab of the ectoderm on the embryo’s back thickens into the **neural plate** — think of a flat strip of dough laid on the back. Under it sits a stiff rod from the mesoderm, the notochord — think of a steel wire inside a soft beanbag — and the wire whispers one instruction: fold. The plate’s long edges rise as the **neural folds**, and the crests of those folds carry a special cargo, the **neural crest** cells. The folds lean in and fuse, and the fusion starts at one zip point: about day 22, in the cervical region — the future neck. From there the zip runs in both directions, and the tube’s two open ends — the **neuropores** — think of the zip’s two open ends — close last: the rostral neuropore about day 25, the caudal neuropore about day 27–28. When the last end seals, the tube is a closed pipe — the whole ancestor of the brain and the spinal cord.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · Neurulation: the neural plate (about day 18) folds, the neural folds rise with the neural crest riding the crests, and the tube closes; fusion begins about day 22 in the cervical region, the rostral neuropore closes about day 25 and the caudal about day 27–28 — both ends stay open together for the last 2.5 days.',
      svg: f71Fig3({ aria: 'the neurulation stages from flat neural plate at day 18 to rising neural folds with neural crest cells to the closed neural tube, over a day timeline from day 18 through day 22 fusion to day 25 rostral and day 27 to 28 caudal closure with the 2.5 day spread marked' }),
    },
    {
      kind: 'derivation',
      title: 'The closure window, priced in days',
      statement:
        'Derive the tube’s closing spread from the two neuropore dates alone — the zip’s timing is arithmetic, not decoration.',
      steps: [
        { label: 'Fix the rostral mark', explanation: 'The rostral neuropore closes about day 25 — the head end seals first.' },
        { label: 'Fix the caudal mark', explanation: 'The caudal neuropore closes about day 27–28, so price the pair’s midpoint at $27.5$ days.' },
        { label: 'Take the spread', explanation: 'The spread is $27.5 - 25 = 2.5$ days — for the last 2.5 days, both ends of the tube are open at once while the zip runs.' },
        { label: 'Read the clinical meaning', explanation: 'Any insult landing inside that spread can reach a tube that is still open at one or both ends — the failure map below is the receipt of exactly these days.' },
      ],
      result: 'The window closes in stages: rostral by day 25, caudal by day 27–28 — a $2.5$-day spread in which the tube is never fully sealed.',
    },
    {
      kind: 'equation',
      latex: '\\text{closure spread} = 27.5 - 25 = 2.5 \\text{ days} \\tag{2}',
      note: 'the rostral neuropore seals about day 25 and the caudal about day 27–28 — the zip that starts in the cervical region at day 22 needs about 2.5 more days to reach both ends.',
    },
    {
      kind: 'para',
      text:
        'While the tube closes, another metronome ticks on the embryo’s back. About day 20, blocks of mesoderm begin appearing beside the tube — the **somites** — think of buttons being sewn on a little shirt, three at a time, one row per day. The button census closes by region: 4 pairs in the head region, then 8 in the neck, 12 in the chest, 5 in the loin, 5 in the sacrum, and finally 8 to 10 tail pairs — a total of $4 + 8 + 12 + 5 + 5 + 8 = 42$ at the low end, rising to 44 with the extra tail pairs. Somites are the body’s block receipts: the vertebrae, the ribs, the back muscles and the limb muscles all take their addresses from them, which is why the exam asks the census and the rate together.',
    },
    {
      kind: 'para',
      text:
        'And the folds kept one more gift for last — their fourth. When the folds fuse, the cells riding their crests are set free into the body: the **neural crest** — think of the glitter sprinkled along the zip that scatters as the zip closes. Crest cells wander wide and build much of the peripheral nervous system, the face’s cartilage-and-bone framework, and the body’s pigment cells. So the folding plate pays four ways: the tube itself, the cavities and coverings that come with it, the somite blocks beside it, and the crest’s wandering gift. Hold all four and the tube’s ledger balances.',
    },
    { kind: 'heading', text: 'The failure map and the folate honesty' },
    {
      kind: 'para',
      text:
        'Now price the failure. If the rostral neuropore never closes, the brain roof never forms: that failure is **anencephaly**, and it is fatal. If the caudal neuropore never closes, the tail end stays open and the coverings of the cord bulge through: that failure is **spina bifida** — in its open, most examined form, the **myelomeningocele**, a sac of meninges and cord sitting proud of the back. One map, two names, decided entirely by which end stayed open: rostral up, caudal down. The receipt for all neural tube defects together is about 1 per 1000 births — population dependent, meaning the number moves with region, diet and fortification policy, but never to zero. Every neuropore date you priced above is the map’s coordinate system.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The failure map: the tube zips from the cervical region outward; a rostral neuropore that stays open is anencephaly (fatal), a caudal neuropore that stays open is spina bifida (myelomeningocele) — and the combined receipt is about 1 per 1000 births, population dependent.',
      svg: f71Fig4({ aria: 'the failure map with the closed tube between a rostral head end and a caudal tail end, fusion beginning at the cervical region, arrows to the anencephaly box for rostral failure and the spina bifida myelomeningocele box for caudal failure, and the receipt of about 1 per 1000 births' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — neural tube defect',
      text:
        '*A neural tube defect* is said to be any congenital malformation caused by incomplete closure of the neural tube: failure at the rostral neuropore produces anencephaly, and failure at the caudal neuropore produces spina bifida, of which myelomeningocele is the open and most examined form. Thus, the defect’s name and level are read straight off the closure map — rostral failure up, caudal failure down — at a population incidence of about 1 per 1000 births. In five-year-old words: remember the dough strip that becomes a sealed pipe? If the pipe’s top end never gets sealed, the brain’s roof is missing — that is anencephaly. If the bottom end never gets sealed, the back stays open in a little sac — that is spina bifida. One zip, two ways to fail.',
    },
    {
      kind: 'para',
      text:
        'And now the lesson’s honesty, priced straight. Does folate help? Yes — and the evidence comes in two registers that must never be swapped. The trial register: the MRC Vitamin Study, published in 1991, gave women who had already had one affected pregnancy a periconceptional dose of 4 mg folic acid a day, and the recurrence of neural tube defects fell by 72% — the strongest preventive receipt in prenatal care. The public register: the public-health recommendation prices 400 µg a day, periconceptional, for everybody planning a pregnancy, and buys up to about 70% reduction of first occurrences at the population level. Two numbers, two registers, one honesty: the 72% belongs to a selected high-risk trial group taking a large dose, and the about-70% belongs to the whole population taking the small one — and still $0.72 > 0.70$, so the two claims do not even compete for the same crown.',
    },
    {
      kind: 'para',
      text:
        'Price the dose honestly too. The trial dose is 4 mg — that is 4000 µg, ten times the public 400 µg. The two doses are not interchangeable prescriptions; they are two different registers, trial and public, with the trial’s 10-times dose buying the 72% recurrence receipt inside a monitored study. Why must the registers stay separate? Because a person quoting 72% for the public 400 µg dose is promising a trial’s result at a population’s dose — and a person quoting about-70% for the 4 mg trial dose is underselling a study that priced recurrence, not first occurrence. The honesty is the receipt: name the register, then the number. In five-year-old words: the trial is a special class with a bigger glass of juice; the public rule is the whole school with a small glass. Both glasses help. They are not the same glass.',
    },
    {
      kind: 'derivation',
      title: 'The folate receipt, priced straight',
      statement:
        'Derive the two folate numbers from their own registers and the dose ratio from one conversion — the honesty survives the arithmetic.',
      steps: [
        { label: 'Convert the trial dose', explanation: 'The MRC trial dose is 4 mg a day: $4 \\text{ mg} = 4000 \\text{ µg}$ — write both units before comparing anything.' },
        { label: 'Price the ratio', explanation: 'Against the public 400 µg a day, the ratio is $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.' },
        { label: 'Price the trial receipt', explanation: 'In the trial register — women with a previous affected pregnancy — recurrence fell by 72%: $0.72$ of the expected recurrences prevented.' },
        { label: 'Price the public receipt', explanation: 'In the population register, 400 µg a day periconceptional buys up to about 70% reduction of first occurrences: $0.70$ — and $0.72 > 0.70$, the two registers honestly separated.' },
      ],
      result: 'Trial: 4 mg, recurrence, 72%. Public: 400 µg, first occurrences, up to about 70% — a dose 10 times apart and two registers that never swap.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The register-swapping trap',
      text:
        'The most common exam and counselling error in this lesson is quoting 72% as what the public 400 µg dose delivers, or quoting about-70% as the trial’s own result. Both swaps are register frauds: the 72% is the trial’s recurrence receipt at 4 mg a day in a selected high-risk group, and the about-70% is the population’s first-occurrence register at the public dose. The second trap is the dose itself — 4 mg is 4000 µg, ten times the public dose, so the two prescriptions are not the same glass. Price the register first, then the number, and neither trap closes on you.',
    },
    {
      kind: 'formula',
      name: 'The halving law (gamete census)',
      latex: '\\text{gamete chromosomes} = \\frac{\\text{diploid}}{2} = \\frac{46}{2} = 23',
      note: 'every gamete carries one bag of 23 — the meeting of two gametes restores the diploid 46.',
    },
    {
      kind: 'formula',
      name: 'The share law (the oocyte funnel)',
      latex: '\\text{share} = \\frac{\\text{part}}{\\text{pool}} \\qquad \\frac{400{,}000}{2{,}000{,}000} = 0.20, \\quad \\frac{400}{400{,}000} = 0.001',
      note: 'the funnel’s two shares: a fifth survives to puberty, one in a thousand of that pool ever ovulates (0.1%).',
    },
    {
      kind: 'formula',
      name: 'The dose ratio (the folate receipt)',
      latex: '\\frac{4 \\text{ mg}}{400 \\text{ µg}} = \\frac{4000}{400} = 10',
      note: 'the trial dose is 10 times the public dose — two registers, never swapped: 72% recurrence vs up to about 70% of first occurrences.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson pays',
      text:
        'NEET PG, FMGE and NEXT love the closure map: fusion about day 22 in the cervical region, rostral neuropore about day 25, caudal about day 27–28, then one-line stems asking which end stayed open — anencephaly up, spina bifida (myelomeningocele) down — and the somite census of 42–44 pairs arriving about day 20 at about 3 per day. USMLE Step 1 prices the folate receipt: 4 mg a day for 72% recurrence reduction in the MRC Vitamin Study, 400 µg a day periconceptional for the population, with the register distinction as the tested subtlety. The MCAT asks the germ-layer fate table — ectoderm, mesoderm, endoderm — and the gamete halving law of 46 to 23. One lesson, five drivers, all paid.',
    },
    {
      kind: 'para',
      text:
        'The chapter now climbs back forward: the tube is closed, the somites are ticking, and the next lesson — 7.2, The Heart’s Septation Registers — walks the mesoderm’s most examined build, the heart, as its paired tube fuses, loops and septates in the very weeks this lesson just priced. The tube first, the heart next, the arches after that — the chapter’s order is the embryo’s order.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'primitive streak', def: 'the seam that appears in the epiblast about day 15 — the doorway through which gastrulation pours.' },
        { term: 'gastrulation', def: 'the week-three sorting of the epiblast into the three germ layers: ectoderm, mesoderm, endoderm.' },
        { term: 'neural plate', def: 'the thickened ectoderm slab of about day 18 that folds to become the neural tube.' },
        { term: 'neuropore', def: 'either open end of the closing tube: the rostral closes about day 25, the caudal about day 27–28.' },
        { term: 'neural crest', def: 'cells that ride the fold crests and detach as the tube closes; they build much of the peripheral nervous system, the face’s framework and the pigment cells.' },
        { term: 'neural tube defect', def: 'any malformation from incomplete tube closure: anencephaly rostrally, spina bifida (myelomeningocele) caudally — about 1 per 1000 births, population dependent.' },
      ],
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — the oocyte-share arithmetic',
      steps: [
        'Take the question: a stem hands you the oocyte ladder — about 2,000,000 at birth, about 400,000 at puberty, about 400 ovulated in a lifetime — and asks for both shares.',
        'Now the puberty step: the share is part over pool, so $400{,}000 \\div 2{,}000{,}000 = 0.20$ — a fifth of the birth pool survives to puberty.',
        'So the ovulation step: $400 \\div 400{,}000 = 0.001$ — and 0.001 of a pool is 0.1%, one in a thousand.',
        'Check the reading: the funnel narrows twice, and the two shares price different pools — 0.20 of the birth pool, 0.001 of the pubertal pool; never mix the denominators.',
        'Hence the ladder prices at 0.20 then 0.001 — the funnel is the census, computed not recited.',
      ],
      answer: 'The puberty share is 0.20 (400,000 of 2,000,000) and the lifetime ovulated share is 0.001 — 0.1% of the pubertal pool, one in a thousand.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the closure-window arithmetic',
      steps: [
        'Take the question: the rostral neuropore closes about day 25 and the caudal about day 27–28 — how long does the tube stay open at one end?',
        'Now the caudal mark: the window 27–28 is a range, so price its midpoint at $27.5$ days.',
        'So the spread: $27.5 - 25 = 2.5$ days — the rostral end is sealed while the caudal end still zips.',
        'Check the zip: fusion began about day 22 in the cervical region, so the whole closing program runs from day 22 to day 27.5 — about 5.5 days from first zip to last seal.',
        'Hence the spread is 2.5 days — both ends open together for those last days, which is the window the failure map prices.',
      ],
      answer: 'About 2.5 days — rostral sealed at day 25 while the caudal neuropore closes about day 27–28 (midpoint 27.5), with fusion begun about day 22 in the cervical region.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the folate receipt',
      steps: [
        'Take the question: separate the trial receipt from the public receipt — doses first, then reductions, then the honesty.',
        'Now the doses: the trial gave 4 mg a day, and $4 \\text{ mg} = 4000 \\text{ µg}$; the public register gives 400 µg a day.',
        'So the ratio: $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.',
        'Check the reductions: the trial priced recurrence in a selected high-risk group and found 72% ($0.72$); the population register prices first occurrences at up to about 70% ($0.70$).',
        'Hence the honesty: 72% is the trial’s recurrence number at the 10-times dose, and about-70% is the public first-occurrence register — name the register, then the number.',
      ],
      answer: 'Trial register: 4 mg (4000 µg), recurrence, 72%. Public register: 400 µg, first occurrences, up to about 70% — a dose 10 times apart, two receipts never swapped.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the tube and the receipt, 5 items',
      items: [
        {
          q: 'A body cell holds 46 chromosomes. A gamete — sperm or oocyte — holds:',
          options: [
            '46, the same as the body cell',
            '23 — one bag, half the diploid census',
            'twice the body count',
            '23 pairs — the same census as the body cell',
            '46 pairs',
          ],
          answer: 1,
          explain:
            'The halving law prices the hand-off: the diploid body cell holds two bags of 23 (46 = 23 pairs), and the gamete carries one bag — $46 \\div 2 = 23$: option (b). Why the wrong options fail: (a) forgets the halving law and would hand the zygote a doubled census; (c) invents a doubling no gamete performs; (d) keeps the count at 23 but calls them pairs — 23 pairs would be 46 again, the diploid census; (e) doubles both bags. Only (b) carries the haploid 23, one of each pair, ready to restore 46 at fertilisation.',
        },
        {
          q: 'Week two is the week of twos, and the embryo proper is the bilaminar disc. The full week-two census is:',
          options: [
            'one disc layer and one cavity',
            'three germ layers and one cavity',
            'two disc layers and one trophoblast layer',
            '2 trophoblast layers, 2 disc layers, 2 cavities — 2 + 2 + 2 = 6',
            'a closed neural tube with somites budding beside it',
          ],
          answer: 3,
          explain:
            'Week two counts in pairs: the trophoblast splits into cytotrophoblast and syncytiotrophoblast; the disc forms epiblast and hypoblast; and two cavities — the amniotic cavity and the yolk sac — so the census is 2 + 2 + 2 = 6: option (d). Why the wrong options fail: (a) drops four of the six structures; (b) jumps to week three, where gastrulation builds the three germ layers; (c) counts the disc but forgets the trophoblast split and the second cavity; (e) describes a later week — the tube and somites close the story, not open it. Only (d) prices all six structures in one census.',
        },
        {
          q: 'A newborn has an open lesion at the tail end of the back, with meninges and cord bulging in a sac. The unclosed structure and the named defect are:',
          options: [
            'the caudal neuropore — spina bifida (myelomeningocele)',
            'the rostral neuropore — anencephaly',
            'the cervical zip point — a duplication of the tube',
            'the yolk sac — a persistent opening into the gut',
            'the amniotic cavity — a rupture of the cushion',
          ],
          answer: 0,
          explain:
            'The tail end is the caudal end of the tube, so the unclosed structure is the caudal neuropore and the sac of meninges and cord is the myelomeningocele form of spina bifida: option (a). Why the wrong options fail: (b) puts the failure at the head end — a rostral failure is anencephaly, the fatal absence of the brain roof; (c) blames the zip point, but the cervical region is where fusion starts, not a named failure site; (d) invents a gut connection the tube never had; (e) blames a cushion cavity that never closes in the first place. Only (a) reads the map: caudal failure down, spina bifida.',
        },
        {
          q: 'In the MRC Vitamin Study (1991), the periconceptional dose that cut neural tube defect recurrence by 72% was:',
          options: [
            '4 mg folic acid a day',
            '400 µg folic acid a day',
            '4 µg folic acid a day',
            '8 mg folic acid a day',
            'not reported in the study',
          ],
          answer: 0,
          explain:
            'The trial register prices both the dose and the receipt: 4 mg a day, periconceptional, in women with a previous affected pregnancy, and recurrence fell 72%: option (a). Why the wrong options fail: (b) is the public register’s dose — 400 µg buys up to about 70% of first occurrences, not the trial’s recurrence receipt; (c) is a hundred times smaller than the trial dose and no register pinned it; (d) invents a doubled dose the trial never gave; (e) is false — the dose is the receipt’s other half. Only (a) keeps dose, register and receipt together: 4 mg, recurrence, 72%.',
        },
        {
          q: 'A colleague tells a planning patient that 400 µg a day makes the baby’s risk fall by 72%. The honest correction is:',
          options: [
            'agree — 72% is exactly what 400 µg delivers',
            'correct the number upward, since folate closes every tube',
            'separate the registers: 72% is the trial’s recurrence receipt at 4 mg; the public 400 µg register buys up to about 70% of first occurrences',
            'correct the dose instead: the public register recommends 4000 µg',
            'drop both numbers — no register exists for first occurrences',
          ],
          answer: 2,
          explain:
            'The honesty is the register separation: the 72% belongs to the MRC trial’s recurrence receipt at 4 mg a day in a selected high-risk group, while the public 400 µg dose belongs to the population register, which prices up to about 70% of first occurrences: option (c). Why the wrong options fail: (a) commits the register swap the lesson warns about — trial number, population dose; (b) overpromises — no dose closes every tube, and the defects still touch about 1 per 1000 births; (d) swaps the registers in the other direction, handing the trial’s dose to the public; (e) erases the public register that the recommendations actually price. Only (c) names the register before the number.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Drill set — the tube and the receipt, 15 questions',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A body cell holds 46 chromosomes. How many does a gamete carry, and by what single move?',
              solution: [
                'Setup: the hand-off rule is the halving law, so apply it once.',
                'Now the census: the body cell is diploid — two bags of 23, which is 46.',
                'So the gamete: it carries one bag, and $46 \\div 2 = 23$ — the haploid count.',
                'Check the restoration: two gametes meet and $23 + 23$ returns 46 — the census closes at the zygote.',
                'Hence the gamete carries 23 chromosomes, by the halving law.',
              ],
              answer: '23 — half the diploid 46; two gametes restore the 46.',
            },
            {
              q: 'Name the two plates of the bilaminar disc, top and bottom, with a one-line job for each.',
              solution: [
                'Setup: the week-two embryo is two pancakes stacked, so name them in order.',
                'Now the top plate: the epiblast — the upper plate of the disc, the one every germ layer of the body will be built from.',
                'So the bottom plate: the hypoblast — the lower plate, which lines the yolk sac and is replaced as gastrulation proceeds.',
                'Check the pairing: two plates, epiblast over hypoblast — the disc is the whole embryo proper in week two.',
                'Hence epiblast above, hypoblast below — the two plates of the bilaminar disc.',
              ],
              answer: 'Epiblast above (the body’s builder), hypoblast below (the yolk sac’s liner).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The oocyte ladder reads about $2{,}000{,}000$ at birth, about $400{,}000$ at puberty, about 400 ovulated in a lifetime. Compute both shares the funnel prices.',
              solution: [
                'Setup: the funnel prices two shares, each part over pool, so compute them in order.',
                'Now the puberty share: $400{,}000 \\div 2{,}000{,}000 = 0.20$ — a fifth of the birth pool survives to puberty.',
                'So the ovulated share: $400 \\div 400{,}000 = 0.001$ — and 0.001 is 0.1%, one in a thousand of the pubertal pool.',
                'Check the denominators: 0.20 belongs to the birth pool, 0.001 belongs to the pubertal pool — never mix them.',
                'Hence the funnel prices 0.20 and 0.001 — the census computed, not recited.',
              ],
              answer: 'The puberty share is 0.20; the lifetime ovulated share is 0.001 — 0.1%, one in a thousand.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The oocyte funnel mini: the birth pool narrows to the pubertal pool at the 0.20 share, then to the ovulated few at the 0.001 share.',
                  svg: f71Sol1({ aria: 'the oocyte funnel mini with three narrowing bars showing the birth pool, the pubertal pool and the ovulated few with their shares' }),
                },
              ],
            },
            {
              q: 'Implantation begins about day 6–7 and completes about day 11–12. Price the width of the implantation window.',
              solution: [
                'Setup: a window’s width is the completion midpoint minus the start midpoint.',
                'Now the midpoints: the start 6–7 prices at $6.5$ days; the completion 11–12 prices at $11.5$ days.',
                'So the width: $11.5 - 6.5 = 5.0$ days — the window is five days wide.',
                'Check the meaning: a healthy embryo can sit anywhere inside the window; the dates are census marks, not appointments.',
                'Hence the implantation window spans 5.0 days.',
              ],
              answer: 'About 5.0 days — 6.5 to 11.5, the midpoints of the pinned day ranges.',
            },
            {
              q: 'List the week-of-twos census: the three pairs and the six structures, in the order the embryo builds them.',
              solution: [
                'Setup: the week of twos counts 2 + 2 + 2, so name each pair in turn.',
                'Now the wall pair: the trophoblast splits into the cytotrophoblast beneath and the syncytiotrophoblast digging in front.',
                'So the disc pair: the epiblast above and the hypoblast below — the bilaminar disc itself.',
                'Check the cavity pair: the amniotic cavity above the disc and the yolk sac below it.',
                'Hence the census: 2 trophoblast layers, 2 disc layers, 2 cavities — 2 + 2 + 2 = 6 structures.',
              ],
              answer: 'Cytotrophoblast and syncytiotrophoblast; epiblast and hypoblast; amniotic cavity and yolk sac — six structures.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The rostral neuropore closes about day 25; the caudal closes about day 27–28. What is the closure spread, and what does it mean for the tube during those days?',
              solution: [
                'Setup: the spread is the caudal midpoint minus the rostral mark.',
                'Now the marks: the rostral end prices at 25 days; the caudal range 27–28 prices at $27.5$ days.',
                'So the spread: $27.5 - 25 = 2.5$ days.',
                'Check the state of the tube: fusion began about day 22 in the cervical region, so for the last 2.5 days both ends are open at once while the zip runs outward.',
                'Hence the closure spread is 2.5 days — the window during which the tube is never fully sealed.',
              ],
              answer: 'About 2.5 days — rostral sealed at 25, caudal closing at 27–28, both ends open together for the last stretch.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The closure timeline mini: day 18 plate, day 22 fusion, day 25 rostral, day 27–28 caudal — the 2.5 day spread marked.',
                  svg: f71Sol2({ aria: 'the closure timeline mini with day ticks for the plate, fusion, rostral closure and caudal closure and the 2.5 day spread arrow' }),
                },
              ],
            },
            {
              q: 'Gastrulation builds three germ layers. Name them and give one fate each — then say which layer folds the neural tube.',
              solution: [
                'Setup: the fate strip has three rows, so name each layer with its stream.',
                'Now the outer stream: ectoderm — it folds the neural tube and covers the body as the skin’s epidermis.',
                'So the middle stream: mesoderm — muscle, bone, vessels and the heart; and the inner stream: endoderm — the gut lining and the airway.',
                'Check the spine of the lesson: the tube comes from the ectoderm — the neural plate is a slab of ectoderm thickened about day 18.',
                'Hence ectoderm folds the tube; mesoderm builds the middle machinery; endoderm lines the gut and the airway.',
              ],
              answer: 'Ectoderm (neural tube and epidermis — the tube layer), mesoderm (muscle, bone, vessels, heart), endoderm (gut lining, airway).',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The fate strip of the three layers: ectoderm to the tube and epidermis, mesoderm to the middle machinery, endoderm to the linings.',
                  svg: f71Sol3({ aria: 'the three layer fate strip with ectoderm, mesoderm and endoderm rows and their fates' }),
                },
              ],
            },
            {
              q: 'The neural plate appears about day 18 and fusion begins about day 22 in the cervical region. Restate the closing program with all four pinned marks in order.',
              solution: [
                'Setup: the closing program is a timeline, so lay the marks left to right.',
                'Now the first mark: about day 18 the neural plate thickens in the back’s ectoderm.',
                'So the second: about day 22 fusion begins at the cervical region — the zip point.',
                'Check the last two: the rostral neuropore seals about day 25 and the caudal about day 27–28.',
                'Hence the program: plate at 18, zip at 22, rostral sealed at 25, caudal sealed at 27–28.',
              ],
              answer: 'Plate about day 18, fusion about day 22 (cervical), rostral neuropore about day 25, caudal neuropore about day 27–28.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Recompute the somite census: the regional counts are 4, 8, 12, 5 and 5 pairs, with 8 to 10 tail pairs. Give the range and the daily rate.',
              solution: [
                'Setup: the census closes by region, so sum the five trunk counts first.',
                'Now the trunk sum: $4 + 8 + 12 + 5 + 5 = 34$ pairs.',
                'So the tail range: 8 to 10 pairs takes the total from $34 + 8 = 42$ to $34 + 10 = 44$ — the pinned 42–44.',
                'Check the rate: the blocks appear from about day 20 at about 3 pairs a day — the metronome behind the census.',
                'Hence about 42–44 somite pairs, arriving at about 3 per day from day 20.',
              ],
              answer: 'About 42–44 pairs — 4 + 8 + 12 + 5 + 5 = 34 trunk pairs plus 8 to 10 tail pairs, at about 3 per day from day 20.',
            },
            {
              q: 'One map, two failures. State the unclosed structure and the named defect for a rostral failure and for a caudal failure, and price the combined receipt.',
              solution: [
                'Setup: the failure map reads by end, so price each end separately.',
                'Now the rostral end: an open rostral neuropore means the brain roof never forms — anencephaly, fatal.',
                'So the caudal end: an open caudal neuropore leaves the tail end open with meninges and cord bulging — spina bifida, the myelomeningocele form.',
                'Check the receipt: all neural tube defects together touch about 1 per 1000 births, population dependent.',
                'Hence rostral failure is anencephaly, caudal failure is spina bifida (myelomeningocele), and the combined receipt is about 1 per 1000 births.',
              ],
              answer: 'Rostral open: anencephaly (fatal). Caudal open: spina bifida — myelomeningocele. Together: about 1 per 1000 births.',
            },
            {
              q: 'Convert the folate doses: the trial gave 4 mg a day; the public register gives 400 µg a day. Price the ratio and name the registers each dose belongs to.',
              solution: [
                'Setup: convert to one unit before any ratio — micrograms on both sides.',
                'Now the conversion: $4 \\text{ mg} = 4000 \\text{ µg}$.',
                'So the ratio: $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.',
                'Check the registers: 4 mg belongs to the trial register (recurrence, selected high-risk group); 400 µg belongs to the public register (the whole planning population).',
                'Hence the ratio is 10, and the doses are not interchangeable — trial and public never swap.',
              ],
              answer: '4 mg = 4000 µg; the trial dose is 10 times the public 400 µg — two different registers.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Separate the two folate receipts: the trial’s 72% and the population’s up-to-about-70%. What does each number price, and why does $0.72 > 0.70$ not make the trial the public advice?',
              solution: [
                'Setup: each receipt has three parts — dose, population, outcome — so price all three for each register.',
                'Now the trial register: 4 mg a day, women with a previous affected pregnancy, and the outcome is recurrence — reduced by 72% ($0.72$).',
                'So the public register: 400 µg a day periconceptional, the whole planning population, and the outcome is first occurrence — reduced by up to about 70% ($0.70$).',
                'Check the comparison: $0.72 > 0.70$ compares a selected high-risk recurrence group at a 10-times dose against everyone else at the small dose — different groups, different doses, different outcomes.',
                'Hence 72% prices the trial’s recurrence receipt and about-70% prices the public first-occurrence register — the numbers never swap registers.',
              ],
              answer: 'Trial: 4 mg, high-risk recurrence, 72%. Public: 400 µg, first occurrences, up to about 70% — the comparison crosses dose, group and outcome, so neither number substitutes for the other.',
            },
            {
              q: 'Design the clinic’s one-minute route from gametes to a closed tube: list the pinned marks in order and the honest folate line you would say aloud.',
              solution: [
                'Setup: a route must be re-derivable, so hang every stop on a pinned mark.',
                'Now the gamete stops: 46 halves to 23; the ampulla hosts the meeting; the oocyte funnel prices 0.20 at puberty and 0.001 ovulated.',
                'So the journey stops: morula about day 3 (12–16 cells), blastocyst about day 5, implantation day 6–7 to day 11–12.',
                'Check the week-three stops: primitive streak about day 15, three germ layers, neural plate about day 18, fusion about day 22, neuropores closed by day 25 and day 27–28.',
                'Hence the spoken line: take your 400 µg a day periconceptional — it buys up to about 70% fewer first-occurrence tube defects; the 72% belongs to the 4 mg trial register for recurrence.',
              ],
              answer: 'Halve 46 to 23; morula day 3; blastocyst day 5; implantation to day 11–12; streak day 15; plate day 18; fusion day 22; neuropores 25 and 27–28 — and say the public line: 400 µg, up to about 70% of first occurrences.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Audit the zip: why does the tube stay vulnerable for the last 2.5 days, and what does each end’s failure price? Justify with the pinned marks.',
              solution: [
                'Setup: an audit must close every claim on a mark, so take the marks in order.',
                'Now the zip point: fusion begins about day 22 in the cervical region and runs in both directions.',
                'So the ends: the rostral neuropore seals about day 25 and the caudal about day 27–28 — midpoint $27.5$, a spread of $27.5 - 25 = 2.5$ days.',
                'Check the vulnerability: during those 2.5 days both ends are open at once, so an insult can reach a tube still open at one or both ends.',
                'Check the receipts: a rostral failure is anencephaly; a caudal failure is spina bifida (myelomeningocele); together about 1 per 1000 births.',
                'Hence the zip’s last 2.5 days are the lesson’s danger window, and each end carries its own named receipt.',
              ],
              answer: 'Fusion starts day 22 (cervical); rostral seals day 25, caudal day 27–28 — a 2.5-day spread with both ends open; rostral failure prices anencephaly, caudal failure spina bifida, about 1 per 1000 births together.',
            },
            {
              q: 'Audit the two folate registers as a whole: dose conversion, ratio, receipts, and the honesty that lets both numbers be quoted together.',
              solution: [
                'Setup: the audit has four moves — convert, ratio, receipts, honesty — so run them in order.',
                'Now the conversion and ratio: $4 \\text{ mg} = 4000 \\text{ µg}$, and $4000 \\div 400 = 10$ — the trial dose is 10 times the public dose.',
                'So the receipts: the trial prices recurrence in a selected high-risk group at 72% ($0.72$); the public register prices first occurrences at up to about 70% ($0.70$).',
                'Check the honesty: $0.72 > 0.70$ is not a competition — the two numbers price different groups, doses and outcomes, so quoting both together is honest only with the registers named.',
                'Check the clinic line: for a planning patient the public register speaks — 400 µg a day, periconceptional — while the 4 mg trial receipt stays a studied high-risk protocol.',
                'Hence the two registers quote together cleanly: trial 4 mg, recurrence, 72%; public 400 µg, first occurrences, up to about 70% — one dose ratio of 10, zero swaps.',
              ],
              answer: 'Convert 4 mg to 4000 µg; ratio 10; trial receipt 72% recurrence, public receipt up to about 70% of first occurrences; the honesty is naming the register before every number.',
            },
          ],
        },
      ],
    },
  ],
}
