import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 5.4 · The Recurrent-Laryngeal Honesty Priced — seat D
   Vivid palette + svg helpers, all prefixed anat5D (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat5DPAL = {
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

const anat5DFONT = 'system-ui, sans-serif'

function anat5DSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5DFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5DPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5DTxt(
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
  const fill = opts.fill ?? anat5DPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5DLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5DDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5DArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat5DRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5DLabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5DRrect(x, y - 15, wBox, 22, 11, anat5DPAL.tintB, color, 1.4) +
    anat5DTxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5DPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}
function anat5DFig1(o: { aria: string }): string {
  const W = 820
  const H = 470
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the neck’s rooms: 4 anterior + 2 posterior', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(70, 60, 400, 360, 12, anat5DPAL.tintA, anat5DPAL.mid, 2))
  p.push(anat5DTxt(270, 88, 'ANTERIOR TRIANGLE', 12, anat5DPAL.mid, 'middle', '700'))
  const ant: Array<[string, number, number]> = [['submental', 190, 130], ['submandibular', 340, 130], ['carotid', 190, 220], ['muscular', 340, 220]]
  for (const [name, x, y] of ant) {
    p.push(anat5DRrect(x - 60, y, 130, 56, 10, anat5DPAL.paper, anat5DPAL.teal, 1.8))
    p.push(anat5DTxt(x + 5, y + 24, name, 11, anat5DPAL.ink, 'middle', '700'))
    p.push(anat5DTxt(x + 5, y + 42, 'triangle', 9.5, anat5DPAL.tealInk, 'middle'))
  }
  p.push(anat5DTxt(270, 310, 'bounded by the midline, the mandible', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(270, 328, 'and the sternocleidomastoid', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(500, 60, 260, 360, 12, anat5DPAL.tintB, anat5DPAL.accent, 2))
  p.push(anat5DTxt(630, 88, 'POSTERIOR TRIANGLE', 12, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DRrect(540, 110, 180, 130, 10, anat5DPAL.paper, anat5DPAL.accent, 1.8))
  p.push(anat5DTxt(630, 168, 'occipital', 11, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(540, 258, 180, 130, 10, anat5DPAL.paper, anat5DPAL.accent, 1.8))
  p.push(anat5DTxt(630, 316, 'supraclavicular', 11, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(630, 380, 'SCM in front, trapezius behind,', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(630, 404, 'the clavicle as floor', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(410, 452, '6 rooms in all: the census every neck stem reads first', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DFig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the gland’s stage: lobes, isthmus, parathyroids, and the 2 dangerous pairs', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(250, 70, 110, 200, 14, anat5DPAL.tintB, anat5DPAL.mid, 2.2))
  p.push(anat5DTxt(305, 170, 'left lobe', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(460, 70, 110, 200, 14, anat5DPAL.tintB, anat5DPAL.mid, 2.2))
  p.push(anat5DTxt(515, 170, 'right lobe', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(360, 130, 100, 46, 10, anat5DPAL.paper, anat5DPAL.conn, 2))
  p.push(anat5DTxt(410, 158, 'isthmus', 11, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(410, 320, 'the isthmus rides tracheal rings 2 and 3', 11, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DDot(285, 100, 9, anat5DPAL.accent))
  p.push(anat5DTxt(285, 123, 'sup', 9, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DDot(555, 100, 9, anat5DPAL.accent))
  p.push(anat5DTxt(555, 123, 'sup', 9, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DDot(290, 210, 9, anat5DPAL.warn))
  p.push(anat5DTxt(290, 233, 'inf', 9, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DDot(560, 210, 9, anat5DPAL.warn))
  p.push(anat5DTxt(560, 233, 'inf', 9, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DTxt(410, 358, '4 parathyroids: 2 superior (pouch 4), 2 inferior (pouch 3 — the thymus dragged them)', 10.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DRrect(90, 390, 300, 62, 10, anat5DPAL.paper, anat5DPAL.warn, 2))
  p.push(anat5DTxt(240, 414, 'pair 1: superior thyroid artery', 10.5, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DTxt(240, 432, 'rides the external laryngeal nerve', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(430, 390, 300, 62, 10, anat5DPAL.paper, anat5DPAL.warn, 2))
  p.push(anat5DTxt(580, 414, 'pair 2: inferior thyroid artery', 10.5, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DTxt(580, 432, 'rides the recurrent laryngeal nerve', 10, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DFig3(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the two hooks: the recurrent laryngeal’s honest detour', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(360, 60, 120, 50, 10, anat5DPAL.paper, anat5DPAL.teal, 2))
  p.push(anat5DTxt(420, 90, 'the vagus X', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DDot(300, 150, 14, anat5DPAL.paper, anat5DPAL.accent))
  p.push(anat5DTxt(300, 155, 'L', 12, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DArrow(370, 110, 308, 142, anat5DPAL.accent, 2.2))
  p.push(anat5DTxt(180, 145, 'left hooks the arch', 11, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DTxt(180, 163, 'at the ligamentum arteriosum', 9.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DDot(540, 150, 14, anat5DPAL.paper, anat5DPAL.conn))
  p.push(anat5DTxt(540, 155, 'R', 12, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DArrow(470, 110, 532, 142, anat5DPAL.conn, 2.2))
  p.push(anat5DTxt(650, 145, 'right hooks the', 11, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DTxt(650, 163, 'right subclavian', 9.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DArrow(300, 168, 380, 280, anat5DPAL.accent, 2.2))
  p.push(anat5DArrow(540, 168, 460, 280, anat5DPAL.conn, 2.2))
  p.push(anat5DRrect(300, 280, 220, 60, 10, anat5DPAL.tintA, anat5DPAL.warn, 2))
  p.push(anat5DTxt(410, 306, 'the tracheoesophageal groove', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(410, 326, 'the climb to the larynx', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(410, 392, 'entering behind the cricothyroid joint, the nerve meets the gland’s pair 2', 11, anat5DPAL.ink))
  p.push(anat5DTxt(410, 428, 'about 1 in 100 right nerves never hooks — the non·recurrent honesty', 11, anat5DPAL.warn))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DFig4(o: { aria: string }): string {
  const W = 820
  const H = 440
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the larynx skeleton: 9 cartilages and the 1 exception', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(70, 70, 340, 120, 12, anat5DPAL.paper, anat5DPAL.mid, 2))
  p.push(anat5DTxt(240, 100, '3 unpaired', 12, anat5DPAL.mid, 'middle', '700'))
  p.push(anat5DTxt(240, 126, 'thyroid · cricoid · epiglottis', 11.5, anat5DPAL.ink))
  p.push(anat5DTxt(240, 152, 'the shield, the ring, the leaf', 10, anat5DPAL.tealInk))
  p.push(anat5DRrect(450, 70, 320, 120, 12, anat5DPAL.paper, anat5DPAL.teal, 2))
  p.push(anat5DTxt(610, 100, '3 pairs', 12, anat5DPAL.teal, 'middle', '700'))
  p.push(anat5DTxt(610, 126, 'arytenoid · corniculate · cuneiform', 11.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DTxt(610, 152, 'the movers’ riders', 10, anat5DPAL.tealInk))
  p.push(anat5DRrect(200, 220, 420, 64, 12, anat5DPAL.tintB, anat5DPAL.warn, 2.2))
  p.push(anat5DTxt(410, 248, 'the cricoid: the ONLY complete ring — at C6', 12, anat5DPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5DTxt(410, 270, 'the emergency airway’s honest landmark', 10.5, anat5DPAL.warn, 'middle'))
  p.push(anat5DRrect(140, 310, 260, 84, 10, anat5DPAL.paper, anat5DPAL.accent, 2))
  p.push(anat5DTxt(270, 338, '9 intrinsic muscles', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(270, 360, 'the RLN supplies all', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(420, 310, 260, 84, 10, anat5DPAL.paper, anat5DPAL.accent, 2.4))
  p.push(anat5DTxt(550, 338, '1 exception: cricothyroid', 11.5, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DTxt(550, 360, 'the external laryngeal’s job', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(410, 424, 'the census every thyroidectomy stem prices: 9 and 1', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DSol1(o: { aria: string }): string {
  const W = 820
  const H = 400
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the triangles’ tenants, drawn room by room', 13, anat5DPAL.ink, 'middle', '700'))
  const rooms: Array<[string, string, string]> = [
    ['submental', 'the submental lymph nodes under the chin', anat5DPAL.mid],
    ['submandibular', 'the submandibular gland and its duct', anat5DPAL.teal],
    ['carotid', 'the carotid sheath: artery, vein, X', anat5DPAL.conn],
    ['muscular', 'the strap muscles and the gland’s lobes', anat5DPAL.accent],
    ['occipital', 'the accessory nerve’s climb', anat5DPAL.warn],
    ['supraclavicular', 'the subclavian artery’s riders', anat5DPAL.warn],
  ]
  let y = 60
  for (const [room, tenant, c] of rooms) {
    p.push(anat5DRrect(100, y, 190, 42, 10, anat5DPAL.tintA, c, 1.8))
    p.push(anat5DTxt(195, y + 27, room, 11.5, anat5DPAL.ink, 'middle', '700'))
    p.push(anat5DArrow(295, y + 21, 360, y + 21, c, 2))
    p.push(anat5DTxt(370, y + 27, tenant, 11, anat5DPAL.ink))
    y += 52
  }
  p.push(anat5DTxt(410, 382, '6 rooms, 6 tenants: the neck read as a ward map', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DSol2(o: { aria: string }): string {
  const W = 820
  const H = 340
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'which ligature costs which nerve: the 2 dangerous pairs drawn', 13, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(80, 60, 320, 100, 12, anat5DPAL.paper, anat5DPAL.conn, 2.2))
  p.push(anat5DTxt(240, 92, 'superior thyroid artery', 11.5, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DArrow(150, 110, 150, 140, anat5DPAL.warn, 2))
  p.push(anat5DTxt(160, 136, 'the external laryngeal hugs it', 10.5, anat5DPAL.warn))
  p.push(anat5DTxt(240, 148, 'cost: the pitch tuner (cricothyroid)', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(420, 60, 320, 100, 12, anat5DPAL.paper, anat5DPAL.warn, 2.2))
  p.push(anat5DTxt(580, 92, 'inferior thyroid artery', 11.5, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DArrow(490, 110, 490, 140, anat5DPAL.accent, 2))
  p.push(anat5DTxt(500, 136, 'the recurrent nerve hugs it', 10.5, anat5DPAL.accent))
  p.push(anat5DTxt(580, 148, 'cost: the voice (9 muscles)', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(140, 190, 540, 80, 12, anat5DPAL.tintA, anat5DPAL.accent, 2))
  p.push(anat5DTxt(410, 220, 'the operative sentence: ligate the artery low and lateral,', 11.5, anat5DPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5DTxt(410, 244, 'find the nerve in the groove before the gland comes out', 11.5, anat5DPAL.accent, 'middle'))
  p.push(anat5DTxt(410, 316, 'two arteries, two nerves, two prices: the census as an operation', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DSol3(o: { aria: string }): string {
  const W = 820
  const H = 360
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the swallow census: the tie that moves, the cascade that swallows', 13, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(90, 70, 300, 90, 12, anat5DPAL.paper, anat5DPAL.mid, 2))
  p.push(anat5DTxt(240, 100, 'the pretracheal tie', 11.5, anat5DPAL.mid, 'middle', '700'))
  p.push(anat5DTxt(240, 124, 'fascia binds gland to trachea:', 10.5, anat5DPAL.ink))
  p.push(anat5DTxt(240, 142, '1 swallow = the gland moves', 10.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DRrect(430, 70, 320, 90, 12, anat5DPAL.paper, anat5DPAL.teal, 2))
  p.push(anat5DTxt(590, 100, 'the constrictor cascade', 11.5, anat5DPAL.teal, 'middle', '700'))
  p.push(anat5DTxt(590, 124, 'superior → middle → inferior', 10.5, anat5DPAL.ink))
  p.push(anat5DTxt(590, 142, '3 waves, 1 swallow', 10.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DRrect(140, 190, 540, 76, 12, anat5DPAL.tintB, anat5DPAL.warn, 2))
  p.push(anat5DTxt(410, 218, 'the inferior constrictor’s 2 parts: thyropharyngeus above,', 11, anat5DPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5DTxt(410, 242, 'cricopharyngeus below — between them 1 Killian dehiscence (Zenker)', 10.5, anat5DPAL.warn, 'middle'))
  p.push(anat5DTxt(410, 322, 'the swallow is the neck’s moving census: tie, cascade, dehiscence', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

export const lessonAnat504: Lesson = {
  id: 'anat-the-recurrent-laryngeal-honesty-priced',
  number: '5.4',
  title: 'The Recurrent·Laryngeal Honesty Priced',
  concepts: [
    'neck triangles',
    'cervical fascia',
    'thyroid gland',
    'recurrent laryngeal nerve',
    'larynx cartilages',
    'Killian dehiscence',
  ],
  objectives: [
    'Map the neck’s 6 rooms and the fascia’s 4 layers with the 1 danger space.',
    'Stage the thyroid’s 2 lobes, 1 isthmus and 4 parathyroids with their embryology honesty.',
    'Walk the recurrent laryngeal’s two hooks and its groove climb to the larynx.',
    'Price the 2 dangerous artery·nerve pairs and the 9·muscle·1·exception census.',
    'Close the chapter with the swallow’s stage: 9 cartilages, 3 parts, 1 dehiscence.',
  ],
  prerequisites: ['anat-the-twelve-nerves-walked-with-their-signs'],
  blocks: [
    { kind: 'para', text: 'The chapter’s last walk is the neck’s own, and its headline is surgical. The rooms are counted first — 4 anterior triangles and 2 posterior — then the fascia’s 4 layers with the 1 danger space that carries infection to the chest. The thyroid sits in the muscular room, 2 lobes and 1 isthmus over the tracheal rings 2 and 3, with 4 parathyroids whose embryology explains their wandering. And through the room runs the nerve the whole lesson is named for: the recurrent laryngeal, the vagus’s honest detour, hooking the aortic arch on the left and the subclavian on the right before climbing the tracheoesophageal groove to the larynx. The chapter closes where the surgery lives: two dangerous pairs, one exception muscle, and the swallow’s moving census.' },
    { kind: 'heading', text: 'The neck’s rooms' },
    { kind: 'callout', tone: 'definition', title: 'The neck triangles', text: 'The sternocleidomastoid divides the neck into an anterior triangle (midline, mandible, sternocleidomastoid) with 4 subdivisions — submental, submandibular, carotid, muscular — and a posterior triangle (sternocleidomastoid, trapezius, clavicle) with 2 — occipital, supraclavicular.' },
    { kind: 'para', text: 'The rooms are read as a ward map because every swelling names its room. The submental room holds the chin’s lymph nodes; the submandibular holds 5.2’s contrast gland and its duct; the carotid room holds the sheath with the artery, the vein and the vagus inside; the muscular room holds the strap muscles and the gland this lesson stages. The posterior triangle’s occipital room is the accessory nerve’s climb to the shoulder — 5.3’s XI crossing the room it must cross — and the supraclavicular room holds the subclavian artery’s riders. A lump’s address is half the diagnosis: name the room first, and the differential is already short.' },
    { kind: 'figure', caption: 'Figure 1 · The neck’s rooms: the anterior triangle’s 4 subdivisions and the posterior triangle’s 2.', svg: anat5DFig1({ aria: 'the neck triangles with four anterior subdivisions and two posterior subdivisions drawn and named' }) },
    { kind: 'para', text: 'The fascia dresses the rooms in 4 layers: the investing layer wrapping the whole neck like a collar and splitting for the strap muscles; the pretracheal layer binding the thyroid to the trachea — the tie that makes the gland move with every swallow; the prevertebral layer clothing the spine and its muscles; and the carotid sheath, the local variation that carries the great vessels. Between the pharynx’s covering and the prevertebral layer lies the retropharyngeal space — the 1 danger space — whose honest danger is direction: infection sliding down it reaches the mediastinum. A dental abscess or a swallowed fishbone can therefore write a chest finding, and the fascia is the why.' },
    { kind: 'callout', tone: 'warn', title: 'The danger space’s rule', text: 'Retropharyngeal infection travels. The space runs from the skull’s base to the mediastinum between the two fasciae, and gravity plus swallowing pump it downward. The neck’s 1 danger space is priced every time a sore throat stops being a sore throat.' },
    { kind: 'heading', text: 'The gland that moves' },
    { kind: 'para', text: 'The *thyroid gland* is the endocrine census at the neck’s crossing: 2 lobes hugging the larynx and trachea’s sides, 1 isthmus bridging them over the tracheal rings 2 and 3. The pretracheal fascia’s tie is the gland’s honest signature: ask the patient to swallow and the gland rises with the larynx, because the fascia binds it to the moving cartilages. A lump that moves with swallowing is the gland’s; one that does not is the room’s other census. The thyroid’s arterial register pairs with 5.3’s nerves: the superior thyroid artery from the external carotid, the inferior thyroid artery from the subclavian’s thyrocervical trunk — and each artery travels with the nerve that makes it dangerous.' },
    { kind: 'para', text: 'The 4 parathyroids ride the lobes’ back — 2 superior and 2 inferior — and their embryology prices their wandering. The superior pair comes from the fourth pharyngeal pouch and stays put; the inferior pair comes from the third pouch, travelling with the thymus, which drags them lower — so the inferior glands’ honest position is variable, sometimes down beside the thymus itself. The census matters surgically: the surgeon hunting a wandering parathyroid reads the embryology before the forceps. Four glands, two pouches, one honest drag — the small census that keeps the blood’s calcium honest.' },
    { kind: 'figure', caption: 'Figure 2 · The gland’s stage: 2 lobes, 1 isthmus over rings 2 and 3, 4 parathyroids — and the 2 dangerous artery·nerve pairs flagged.', svg: anat5DFig2({ aria: 'the thyroid gland with two lobes and isthmus over tracheal rings two and three, four parathyroids on the back, and the two dangerous pairs named' }) },
    { kind: 'heading', text: 'The two hooks' },
    { kind: 'para', text: 'The *recurrent laryngeal nerve* is the vagus’s detour, and its honesty is the detour itself. On the left it leaves the vagus in the chest and hooks under the aortic arch at the ligamentum arteriosum; on the right it hooks under the right subclavian. From each hook it climbs back up the neck in the tracheoesophageal groove — between the trachea’s wind and the oesophagus’s swallow — to enter the larynx behind the cricothyroid joint. The name says the honesty: recurrent, running backward along a route the embryo’s descent wrote. The left’s longer hook is the reason left·sided chest disease — an arch aneurysm, a tumour at the ligament — can hoarsen the voice from below.' },
    { kind: 'para', text: 'The right side carries its own honesty, and it is the exam’s favorite: in about 1 in 100 people the right nerve never hooks. The right subclavian artery’s embryonic detour varies, and the nerve leaves the vagus directly, descending straight to the larynx — the non·recurrent right laryngeal nerve. Its surgical danger is exact: in the groove the surgeon looks for a nerve that is not where it should be, and a right·sided dissection that trusts the hook’s absence can mistake the direct nerve for a vessel. About 1 in 100 prices the honesty — rare enough to be examinable, common enough to be fatal to forget.' },
    { kind: 'figure', caption: 'Figure 3 · The two hooks: left on the arch at the ligamentum arteriosum, right on the subclavian — and the 1·in·100 non·recurrent honesty.', svg: anat5DFig3({ aria: 'the recurrent laryngeal nerve two hooks, left on the aortic arch and right on the subclavian, with the groove climb and the non recurrent honesty named' }) },
    { kind: 'heading', text: 'The exception priced' },
    { kind: 'para', text: 'Inside the larynx, the census is 9 intrinsic muscles and 1 exception. The recurrent laryngeal nerve supplies all of them — the openers, the closers, the tensors’ helpers — except the cricothyroid, the pitch tuner on the thyroid cartilage’s front. The cricothyroid belongs to the external laryngeal nerve, the superior laryngeal’s motor branch, which rides down WITH the superior thyroid artery — one nerve, one artery, one pitch, the pairing the operation will price. The census prices two honesties at once: the recurrent nerve is the voice’s nerve; the external laryngeal is the voice’s pitch. And the paired dangers are written in the arteries’ routes: ligate the superior thyroid artery too high and the external laryngeal dies with the pitch; ligate the inferior thyroid artery carelessly and the recurrent dies with the voice.' },
    { kind: 'derivation', title: 'Why the two pairs are dangerous', statement: 'The operative rule is derived from the routes, not memorized.', steps: [
      { label: 'Route 1', explanation: 'The external laryngeal nerve descends on the superior thyroid artery’s surface, intimate to the gland’s upper pole.' },
      { label: 'Route 2', explanation: 'The recurrent laryngeal climbs in the tracheoesophageal groove, intimate to the inferior thyroid artery’s branches at the gland’s back.' },
      { label: 'The ligations', explanation: 'A superior tie placed too near the gland takes the pitch tuner; an inferior tie placed blind takes the voice’s nerve.' },
      { label: 'The rule', explanation: 'Ligate the superior artery away from the gland’s pole, ligate the inferior low and lateral, and find the recurrent in the groove before the gland moves.' },
    ], result: '$\\\\text{two arteries} \\\\to \\\\text{two nerves} \\\\to \\\\text{two prices: pitch and voice}$' },
    { kind: 'callout', tone: 'warn', title: 'The operative honesty', text: 'Permanent recurrent·nerve palsy after thyroidectomy sits at 0.3 to 3 per hundred in the searched review’s register. Bilateral loss is an airway emergency, not merely a voice loss — the cords fall together and the wind stops. The census is priced in percentages because the operating room prices it in outcomes.' },
    { kind: 'para', text: 'The injuries themselves are read from the cords’ postures. One recurrent nerve out: the injured cord falls to the paramedian line, the voice hoarsens, the cough loses its punch. Both out: the cords sit together and the airway narrows — stridor and aphonia, the emergency the operative honesty warns of. One external laryngeal out: the voice holds but the top register flattens — the pitch tuner’s softer signature. Three postures, three nerves, priced from the same 9·and·1 census. The ward’s vocal cord examination is the census performed with a mirror.' },
    { kind: 'example', title: 'Reading the post·thyroidectomy voice', steps: [
      '(i) The voice is hoarse on the first morning after surgery — ask which side the operation was on.',
      '(ii) The mirror shows one cord in the paramedian line — one recurrent nerve out.',
      '(iii) The patient cannot reach the top notes but the voice is strong — the external laryngeal’s pitch census.',
      '(iv) Both cords sit together with stridor — the bilateral emergency; the airway is priced before the voice.',
      '(v) The census names the nerve, the artery, and the day’s plan — the lesson as an operation note.',
    ] },
    { kind: 'heading', text: 'The swallow’s stage' },
    { kind: 'para', text: 'The larynx’s skeleton closes the chapter’s census: 9 cartilages — 3 unpaired and 3 pairs. The unpaired trio is the thyroid shield with its laryngeal prominence, the cricoid ring, and the epiglottis leaf; the paired trio is the arytenoids (the cords’ movers), the corniculates riding them, and the cuneiforms in the fold. Among the nine stands the skeleton’s one emergency honesty: the cricoid is the ONLY complete cartilage ring in the airway, at the level of C6 — the landmark for the cricothyroid membrane above it and the honest reason emergency airway drills name it first, and the reason a cricothyroid puncture is taught as the fastest honest door into the wind. Nine cartilages, 1 complete ring, C6: the skeleton’s census in three numbers.' },
    { kind: 'para', text: 'The pharynx behind the larynx carries its own 3 parts — nasal above the soft palate, oral behind the tongue, laryngeal below — and its 3 constrictors in a cascade: superior, middle, inferior, each squeezing in turn as the swallow descends. The inferior constrictor has 2 parts — thyropharyngeus above and cricopharyngeus below — and between them the muscle’s coordination leaves 1 weak point, Killian’s dehiscence. Push hard against it for years and the mucosa herniates: Zenker’s diverticulum, the pouch that regurgitates undigested meals and halos the neck with gurgles — the honesty the swallow census exists to explain. The swallow’s stage prices 3 parts, 3 waves and 1 dehiscence.' },
    { kind: 'figure', caption: 'Figure 4 · The larynx skeleton: 9 cartilages (3 unpaired, 3 pairs), the cricoid’s complete ring at C6, and the 9·muscle·1·exception census.', svg: anat5DFig4({ aria: 'the larynx cartilages in two panels, three unpaired and three paired, with the cricoid complete ring at C6 and the muscle census named' }) },
    { kind: 'para', text: 'The middle ear’s small fold closes the head’s register, because the chapter’s ear census owes 3 ossicles: malleus, incus, stapes — the chain that carries the drum’s vibration to the oval window, with the stapes the body’s smallest bone. VII’s canal ran above the oval window in 5.3; the stapes’ footplate sits in the window itself; and 5.3’s stapedius damped the chain. The neck lesson prices the ear honestly: the throat’s eustachian tube opens in the nasopharynx, which is why every throat infection prices the ear — the swallow’s stage and the hearing stage share one corridor. Three ossicles, 1 tube, 1 corridor: the head’s register closed.' },
    { kind: 'table', caption: 'The neck’s register: room, tenant, stake', head: ['Room', 'Tenant', 'The stake'], rows: [
      ['Submental', 'the chin’s nodes', 'the lip and floor’s drainage census'],
      ['Submandibular', 'the gland and duct', 'the stone that hurts with meals'],
      ['Carotid', 'artery, vein, vagus', 'the pulse’s room and X’s hitchhike'],
      ['Muscular', 'strap muscles, thyroid', 'the gland that moves with the swallow'],
      ['Occipital', 'the accessory’s climb', 'the shoulder’s nerve crossing the room'],
      ['Supraclavicular', 'the subclavian’s riders', 'the lung’s apex knocking from below'],
    ] },
    { kind: 'formula', name: 'the voice census', latex: '\\\\text{recurrent} \\\\to \\\\text{9 muscles} - \\\\text{1 exception} \\\\quad \\\\text{external laryngeal} \\\\to \\\\text{cricothyroid}', note: 'The 9·and·1 census: the recurrent nerve is the voice, the external laryngeal is the pitch, and the two arteries carry the two prices.' },
    { kind: 'callout', tone: 'insight', title: 'Why the embryology writes the surgery', text: 'The nerve hooks because the embryo’s heart descended and dragged its branch with it; the inferior parathyroids wander because the thymus dragged them; the non·recurrent nerve exists because one subclavian took a different route. Three embryology facts, three surgical honesties — the neck’s development is the neck’s operation manual.' },
    { kind: 'list', marker: 'roman', items: [
      '6 rooms: 4 anterior, 2 posterior — the lump’s address is half the diagnosis.',
      '4 fascia layers, 1 danger space: the retropharyngeal route to the mediastinum.',
      '2 lobes, 1 isthmus over rings 2 and 3; 4 parathyroids from 2 pouches.',
      '2 hooks: left on the arch, right on the subclavian — and 1 in 100 never hooks.',
      '9 intrinsic muscles, 1 exception: the recurrent is the voice, the external laryngeal is the pitch.',
    ] },
    { kind: 'terms', items: [
      { term: 'Pretracheal fascia', def: 'The tie that binds the thyroid to the larynx and trachea — why the gland moves with every swallow.' },
      { term: 'Retropharyngeal space', def: 'The 1 danger space between the pharynx’s covering and the prevertebral fascia — infection’s route to the mediastinum.' },
      { term: 'Ligamentum arteriosum', def: 'The arch’s fetal remnant — the left recurrent nerve’s hook and the reason chest disease can hoarsen the voice.' },
      { term: 'Non·recurrent laryngeal nerve', def: 'The right nerve that never hooks, in about 1 in 100 — the direct route the surgeon must not mistake for a vessel.' },
      { term: 'Cricothyroid', def: 'The pitch tuner: the 1 intrinsic muscle the recurrent nerve does not supply, owned by the external laryngeal nerve.' },
      { term: 'Killian’s dehiscence', def: 'The inferior constrictor’s weak point between thyropharyngeus and cricopharyngeus — Zenker’s pouch is born here.' },
    ] },
    { kind: 'terms', items: [
      { term: 'External laryngeal nerve', def: 'The superior laryngeal’s motor branch, riding the superior thyroid artery to the cricothyroid — the pitch census.' },
      { term: 'Tracheoesophageal groove', def: 'The recurrent nerve’s climb between wind and swallow — the groove the surgeon searches before moving the gland.' },
      { term: 'Cricoid cartilage', def: 'The ONLY complete cartilage ring in the airway, at C6 — the emergency airway’s honest landmark.' },
      { term: 'Zenker diverticulum', def: 'The herniation through Killian’s dehiscence: regurgitated meals, gurgling necks, the swallow’s honesty herniated.' },
      { term: 'Thyrocervical trunk', def: 'The subclavian’s branch that gives the inferior thyroid artery — the voice nerve’s travelling partner.' },
      { term: 'Paramedian cord', def: 'The injured cord’s resting posture after recurrent palsy — the mirror’s readout of the voice census.' },
    ] },
    { kind: 'heading', text: 'The fascia’s rooms, priced honestly' },
    { kind: 'para', text: 'The fascia’s census prices its own clinical stems. The investing collar explains why a deep neck abscess feels bound — the pus is wrapped; the pretracheal room explains why thyroid infection localizes to the gland and why blood from a thyroidectomy ooze tracks down in front of the trachea; the prevertebral layer explains the spine’s own space, where tuberculosis of the spine collects as a cold abscess behind the pharynx. Each layer is a room’s wall, and every wall decides where a disease may go. The census is honest about direction: the danger space points down, the pretracheal space points down in front, the prevertebral space points down behind — three downward roads, one chest.' },
    { kind: 'para', text: 'The same layers price the anaesthetist’s and surgeon’s landmarks. The cricothyroid membrane is reached through the investing layer’s midline seam — the emergency airway’s fastest honest door; the strap muscles split in the midline’s avascular plane because the investing layer holds the vessels aside, and the census prices the plane as the surgeon’s honest corridor; the carotid sheath’s wall is the anaesthetist’s guide to the plexus blocks that numb the neck. The neck’s layers are not textbook lint; they are the operating room’s corridors, and the census prices each corridor by what travels it. And the cavernous neighbour of 5.3 ties the head to the neck here: the carotid sheath climbs from the mediastinum through the neck to the skull’s base, carrying the internal carotid into the sinus whose crowd the last lesson priced. The sheath is the honest corridor between the two chapters’ censuses — infection, tumours and pulses all ride it. A neck census that forgets the sheath’s upward run prices only half the room; the head’s rooms and the neck’s rooms share the corridor, and the corridor is named.' },
    { kind: 'para', text: 'The nerve’s relation to the artery deserves its own paragraph because the exam prices the distance. In the groove the recurrent nerve runs BEHIND and BELOW the inferior thyroid artery’s main branch in the classic map — but the honest census prices the variation: the nerve may cross the artery’s branches in front, behind or between them, and the only reliable constant is the groove itself. That is why the operative rule says find the nerve first and ligate second, never the reverse. The exam prints the classic relation; the ward prices the variation; the census prices both and names the constant — the groove, not the crossing.' },
    { kind: 'para', text: 'The same honesty prices the ligament’s legacy. The ligamentum arteriosum is the fetus’s ductus arteriosus after the first breath closes it, and its remnant carries the left nerve’s hook — the only place in the body where a fetal vessel writes an adult nerve’s address. The stem that asks why the left nerve loops lower than the right is an embryology stem wearing a neurology coat: the heart descended after the nerves were laid, and the left side’s longer route is the descent’s receipt. The census prices the receipt because the chest’s disease still sends its letters to the voice through it. And the groove’s other tenants complete the room: the tracheoesophageal groove carries, beside the nerve, the inferior thyroid artery’s branches, the paratracheal lymph nodes that thyroid cancer visits first, and the oesophagus’s own wall. A groove census that counts only the nerve is incomplete; the surgeon’s sentence — find the nerve in the groove — exists because the groove is busy. The exam prices the nerve; the ward prices the nodes; the census prices the room and lets each tenant speak in turn.' },
    { kind: 'para', text: 'The epiglottis closes the skeleton’s census with its own honest mechanics. It is the leaf that guards the laryngeal door: at the swallow’s arrival the larynx rises, the leaf folds back, and the door closes while the food slides past into the oesophagus behind. Its cartilage is elastic — the only elastic cartilage in the chapter’s census — and its honesty is written in the ward: a swollen, stiff epiglottis in a febrile child is the emergency whose name is the organ’s, and the anaesthetist who arrives early is the census’s best reader. 9 cartilages, 1 leaf, 1 complete ring — the skeleton’s census closes with the door it guards.' },
    { kind: 'para', text: 'And the cord’s movers complete the muscle census by naming what the 9 do. The openers: the posterior cricoarytenoid, the sole muscle that pulls the cords apart — the airway’s only opener, priced in every emergency. The closers: the lateral cricoarytenoid and the transverse and oblique arytenoids, and the thyroarytenoid as the cord’s body and its soft·voice builder. The tensors and relaxers: cricothyroid tenses (the external’s job), thyroarytenoid relaxes. The census prices the opener with an exclamation mark because one muscle guards the whole airway’s entrance — bilateral posterior cricoarytenoid failure is bilateral open·failure, the stridor census again. The 9 are not a list; they are the door’s mechanism, named part by part.' },
    { kind: 'para', text: 'The voice’s readout completes the chapter’s physiology, because the census can be heard. The openers give the breath’s loudness, the closers give the cough’s punch, the tensors give the pitch, the relaxers give the warmth. A recurrent palsy hoarsens; an external palsy flattens the top; both give the silence that prices an airway. The singer’s honest register — top notes external, power recurrent, warmth thyroarytenoid — is the census sung. The exam prices the mirror’s postures; the ward prices the voice’s arithmetic; the census prices both as one mechanism.' },
    { kind: 'para', text: 'The hoarse voice’s differential closes the ward census, because the groove is not the only address of a hoarse cord. The census reads the nerve’s whole road: the brainstem’s nucleus, the vagus’s neck run in the carotid room, the chest’s left hook, the groove, and the cord’s own muscle — a hoarse voice can live at any address. The honest order of asking runs from the neck outward: was the neck operated, is there a chest film’s reason, is the cord itself injected or dropped. The census prices the road because the exam prices the road: which address explains which hoarseness, and the 5.3 table’s X row meets this lesson’s groove at the same nerve, two chapters one road. The last honesty is about the counts themselves. This lesson’s census — 6 rooms, 4 layers, 2 lobes, 4 glands, 2 hooks, 9 muscles, 1 exception, 9 cartilages, 1 ring, 3 parts, 3 waves, 1 dehiscence — is priced in small honest numbers because the neck is a small honest stage where every number is surgical. A student who can recite the numbers but not the stakes has memorized a list; a student who can price each number’s operation has learned the chapter. The exam prices the stakes; the ward prices them hourly; the census is the pricing sheet.' },
    { kind: 'heading', text: 'The ward census of the neck' },
    { kind: 'para', text: 'The rooms earn their census at the bedside, where every neck lump is read by address. The midline lump that rises with the swallow is the gland’s; the lump at the jaw’s angle that tastes of meals and stones is the submandibular room’s; the pulsatile lump beside the larynx is the carotid room’s own — and the honest rule prices pulsation carefully, because a lump that merely transmits the carotid’s push is not the artery’s. The posterior bank’s lumps read against the accessory’s climb: a biopsy near the trapezius’ front edge can cost the shoulder 5.3’s XI census. The ward’s first sentence is always the room; the census is the room’s tenant list.' },
    { kind: 'para', text: 'The thyroid’s own ward census is 3 readings. The smooth, diffuse, tender gland that fevered overnight prices thyroiditis; the nodular gland that has sat for years prices the multinodular census with its honest malignant minority; the single firm nodule in a young patient prices the solitary nodule’s rule — investigate, not assume. And the gland’s function rides the same visit: a tremulous, wasting, heat·intolerant patient with a bruit over the gland prices hyperthyroidism; a slowed, swelling, cold·intolerant patient prices the opposite. The anatomy gave the stage; the physiology gives the play; the exam prices both.' },
    { kind: 'table', caption: 'The neck lump’s address book', head: ['Finding', 'Room', 'The honest next step'], rows: [
      ['midline lump rising with the swallow', 'muscular (the gland)', 'the thyroid census: function, nodules, ultrasound'],
      ['lump at the jaw angle, meal·locked pain', 'submandibular', 'the duct census: stone, papilla, the floor’s map'],
      ['pulsatile lump beside the larynx', 'carotid', 'imaging before biopsy — the artery’s room'],
      ['lump behind the sternocleidomastoid, shoulder weak', 'posterior bank', 'the XI census before any biopsy'],
    ] },
    { kind: 'derivation', title: 'The swallow test priced from the tie', statement: 'The bedside test is derived from the pretracheal fascia’s route.', steps: [
      { label: 'The tie', explanation: 'The pretracheal fascia binds the gland’s capsule to the larynx and the trachea’s cartilages.' },
      { label: 'The swallow', explanation: 'Swallowing lifts the larynx; the bound gland must rise with it.' },
      { label: 'The contrast', explanation: 'A lump outside the fascia’s tie — nodal, cystic, vascular — stays put while the gland moves.' },
      { label: 'The readout', explanation: 'Rising prices the gland; staying prices the room’s other tenants.' },
    ], result: '$\\text{the swallow lifts the larynx} \\to \\text{the tied gland rises} \\to \\text{the address is named}$' },
    { kind: 'heading', text: 'The census closes' },
    { kind: 'para', text: 'The neck’s census closes the chapter the way the operation closes the case: room by room, pair by pair, muscle by muscle. Six rooms named their tenants; four fascia layers hid one danger space; the gland staged itself with 2 lobes, 1 isthmus and 4 wandering parathyroids; the nerve told its detour with 2 hooks and 1 in 100 honesty; the muscles answered 9 and 1; the skeleton answered 9 cartilages and 1 complete ring; the swallow answered 3 parts, 3 waves and 1 dehiscence. Every count has a surgical stake, and the stakes were the point: the census is the operation manual the exam prices and the ward lives by.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG, FMGE and USMLE Step 1 price this lesson as stems: which artery travels with which nerve and what each ligature costs; why a left arch aneurysm hoarsens; the 1·in·100 non·recurrent right nerve; the gland that moves with the swallow and the lump that does not; the cricoid as the only complete ring at C6; Zenker through Killian. The honest stem writes a ward or operating·room picture and asks for the census row — never claiming a specific paper printed it. The percentages (0.3 to 3 per hundred, 1 in 100) come from the searched review’s register and stand as honest orders of magnitude.' },
    { kind: 'para', text: 'One honesty carries the chapter out the door: anatomy is learned as surgery’s map, not as a museum’s inventory. 5.1 drilled the doors, 5.2 crafted the gland’s nerve, 5.3 walked the twelve, and this lesson priced the neck’s operations — each lesson a census, each census a craft. The head and neck are now walked whole: the base’s doors, the gland’s sandwich, the twelve’s signs, the swallow’s stage. The lesson’s counts — 6 rooms, 4 layers, 2 hooks, 9 muscles with 1 exception, 9 cartilages with 1 ring — are the pricing sheet the exam copies and the ward lives by. The book’s next chapter, the neuroanatomy core, opens the brain’s own register — and the twelve nerves just walked are its ambassadors, carrying the census from the skull’s doors into the cord’s rooms.' },
    {
      kind: 'exercises',
      title: 'The neck’s 15 drills',
    sets: [
      { level: 'L1', questions: [
        { q: 'Name the anterior triangle’s 4 subdivisions and the posterior’s 2.',
          solution: [
            'Setup: the rooms are counted in two banks, so take them in order.',
            'Now the anterior: submental, submandibular, carotid, muscular.',
            'So the posterior: occipital above, supraclavicular below.',
            'Check the walls: the sternocleidomastoid divides the banks.',
            'Hence 4 plus 2 — six rooms, one divider.',
          ],
          answer: 'Anterior: submental, submandibular, carotid, muscular. Posterior: occipital, supraclavicular.',
          figures: [{ caption: 'Figure 5 (solution) · The triangles’ tenants, room by room.', svg: anat5DSol1({ aria: 'the six neck triangles each matched to its named tenant' }) }] },
        { q: 'Which tracheal rings does the isthmus cross?',
          solution: [
            'Setup: the isthmus bridges the midline, so pin its rings.',
            'Now the bridge: the isthmus lies over the trachea’s second and third rings.',
            'So the exam read: a midline neck lump that moves with the swallow sits there.',
            'Check the honesty: the rings are palpable, and the gland rises on swallowing.',
            'Hence rings 2 and 3 — the gland’s honest address.',
          ],
          answer: 'The second and third tracheal rings.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Name the cervical fascia’s 4 layers and the 1 danger space.',
          solution: [
            'Setup: the neck’s clothing has four layers, so dress it in order.',
            'Now the collar: the investing layer wraps the whole neck.',
            'So the movers’ ties: pretracheal in front (the gland’s tie), prevertebral behind the spine.',
            'Check the vessels: the carotid sheath as the local variation.',
            'Hence 4 layers — and between pharynx and prevertebral fascia, the retropharyngeal danger space.',
          ],
          answer: 'Investing, pretracheal, prevertebral, carotid sheath; the retropharyngeal space is the 1 danger space.' },
        { q: 'Where does each pair of parathyroids come from, and why does the inferior pair wander?',
          solution: [
            'Setup: the four glands ride two pouches, so split them.',
            'Now the superior pair: from the fourth pouch, and they stay put.',
            'So the inferior pair: from the third pouch, travelling with the thymus.',
            'Check the drag: the thymus descends, pulling the inferior glands low — their position is variable.',
            'Hence superior from 4 and settled; inferior from 3 and dragged by the thymus.',
          ],
          answer: 'Superior pair from pouch 4 (settled); inferior pair from pouch 3, dragged low by the thymus’ descent.' },
        { q: 'What makes the thyroid move with swallowing?',
          solution: [
            'Setup: movement asks for a tie, so find the tie.',
            'Now the pretracheal fascia: it binds the gland to the larynx and trachea.',
            'So the swallow: the larynx rises, and the bound gland rises with it.',
            'Check the contrast: a room lump that does not move is not the gland’s.',
            'Hence the pretracheal tie — the gland’s honest signature.',
          ],
          answer: 'The pretracheal fascia binds gland to larynx and trachea, so the gland rises with each swallow.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Trace the recurrent laryngeal’s course on both sides.',
          solution: [
            'Setup: the nerve takes two hooks, so walk each.',
            'Now the left: from the vagus in the chest, hooking the aortic arch at the ligamentum arteriosum.',
            'So the right: hooking the right subclavian artery in the root of the neck.',
            'Check the climb: both ascend in the tracheoesophageal groove to the larynx behind the cricothyroid joint.',
            'Hence two hooks, one groove — the detour priced on both sides.',
          ],
          answer: 'Left hooks the aortic arch at the ligamentum arteriosum; right hooks the subclavian; both climb the tracheoesophageal groove.' },
        { q: 'Explain the non·recurrent right laryngeal nerve and its surgical danger.',
          solution: [
            'Setup: the honesty is embryological, so start there.',
            'Now the variant: in about 1 in 100 the right subclavian takes a different route, and the nerve never hooks.',
            'So the course: the nerve leaves the vagus directly and descends straight to the larynx.',
            'Check the danger: in the groove the surgeon hunts a nerve that is not where it should be.',
            'Hence 1 in 100 — rare enough to examine, common enough to maim by surprise.',
          ],
          answer: 'In about 1 in 100, the right nerve leaves the vagus directly without hooking — a direct course the groove dissection can miss.' },
        { q: 'Why can left·sided chest disease hoarsen the voice?',
          solution: [
            'Setup: the question links chest to voice, so follow the left hook.',
            'Now the left nerve: it loops under the aortic arch at the ligamentum arteriosum.',
            'So the exposure: an arch aneurysm, a tumour or a dilated atrium presses the looped nerve.',
            'Check the sign: the left cord falls to the paramedian line — hoarseness from the chest.',
            'Hence the left hook is the route by which the chest writes in the voice.',
          ],
          answer: 'The left recurrent loops under the arch; chest disease there stretches the nerve and the left cord fails.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Name the 2 dangerous artery·nerve pairs of thyroidectomy and each ligature’s price.',
          solution: [
            'Setup: the pairs ride the arteries, so take the arteries in order.',
            'Now the superior thyroid artery: the external laryngeal hugs it — the price is the pitch tuner, cricothyroid.',
            'So the inferior thyroid artery: the recurrent climbs with its branches — the price is the voice, 9 muscles.',
            'Check the operative sentence: ligate away from the gland, find the nerve in the groove first.',
            'Hence two pairs, two prices: pitch and voice.',
          ],
          answer: 'Superior thyroid artery with the external laryngeal (costs cricothyroid, the pitch); inferior thyroid artery with the recurrent laryngeal (costs the voice).',
          figures: [{ caption: 'Figure 6 (solution) · Which ligature costs which nerve: the 2 dangerous pairs drawn.', svg: anat5DSol2({ aria: 'the two dangerous pairs, superior thyroid with external laryngeal and inferior thyroid with recurrent laryngeal, each price named' }) }] },
        { q: 'Recount the intrinsic muscle census: how many, and what is the exception?',
          solution: [
            'Setup: the larynx moves by 9 muscles, so count and split.',
            'Now the recurrent nerve: it supplies all of them.',
            'So the exception: the cricothyroid, the front’s pitch tuner.',
            'Check its owner: the external laryngeal nerve rides the superior thyroid artery to it.',
            'Hence 9 supplied by the recurrent, 1 by the external laryngeal — the census every stem prices.',
          ],
          answer: '9 intrinsic muscles, all supplied by the recurrent except cricothyroid — the external laryngeal’s job.' },
        { q: 'Price the post·thyroidectomy injuries: one recurrent out, both out, one external out.',
          solution: [
            'Setup: three injuries, three postures, so read the cords.',
            'Now one recurrent: the cord falls paramedian — hoarse voice, weak cough.',
            'So both recurrences: the cords fall together — aphonia with stridor, the airway emergency.',
            'Check one external: the voice holds but the top register flattens — the pitch census.',
            'Hence paramedian, together, flat top: the mirror prices the census.',
          ],
          answer: 'One recurrent: paramedian cord, hoarseness. Both: aphonia with stridor (airway emergency). One external: loss of the top register.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Count the larynx’s cartilages and name the skeleton’s emergency honesty.',
          solution: [
            'Setup: the skeleton splits into paired and unpaired, so count both.',
            'Now the unpaired 3: thyroid, cricoid, epiglottis.',
            'So the paired 3: arytenoid, corniculate, cuneiform — 3 pairs = 6.',
            'Check the honesty: the cricoid is the only complete ring, at C6.',
            'Hence 9 cartilages and 1 complete ring — the emergency airway’s landmark.',
          ],
          answer: '9 cartilages (3 unpaired: thyroid, cricoid, epiglottis; 3 pairs: arytenoid, corniculate, cuneiform); the cricoid is the only complete ring, at C6.',
          figures: [{ caption: 'Figure 7 (solution) · The swallow census: tie, cascade, dehiscence.', svg: anat5DSol3({ aria: 'the swallow census with the pretracheal tie, the three constrictor waves and the Killian dehiscence' }) }] },
        { q: 'Walk the swallow’s stage: 3 parts, 3 waves, 1 dehiscence.',
          solution: [
            'Setup: the pharynx has 3 parts and 3 constrictors, so stage them.',
            'Now the parts: nasal above the soft palate, oral behind the tongue, laryngeal below.',
            'So the waves: superior, middle, inferior — the constrictor cascade as the bolus descends.',
            'Check the weak point: between thyropharyngeus and cricopharyngeus lies Killian’s dehiscence.',
            'Hence 3 parts, 3 waves, 1 dehiscence — Zenker’s honesty herniated through the stage’s weak seam.',
          ],
          answer: 'Nasal, oral, laryngeal parts; superior·middle·inferior constrictor waves; Killian’s dehiscence between the inferior’s two parts.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Argue why the neck’s embryology is the neck’s operation manual.',
          solution: [
            'Setup: three facts, three honesties, so pair them.',
            'Now the heart’s descent: it dragged the left nerve into its arch hook — the reason chest disease hoarsens.',
            'So the thymus’ descent: it dragged the inferior parathyroids low — the reason they wander.',
            'Check the subclavian’s variant: 1 in 100 never hooks — the reason the groove dissection must not trust the hook.',
            'Hence descent writes the detours, and the detours write the operation.',
          ],
          answer: 'The heart’s descent made the hooks, the thymus dragged the inferior parathyroids, the subclavian variant spares the right hook — embryology prices every operative honesty.' },
        { q: 'Assemble the whole chapter in one closing pass and price each lesson’s census.',
          solution: [
            'Setup: the chapter walked 4 lessons, so close them in order.',
            'Now 5.1: 12 doors drilled, the scalp’s 5 layers, the lacerum honesty.',
            'So 5.2: the sandwich, the 5 branches, the 5·cm duct, the relay, the danger area.',
            'Check 5.3: the twelve walked with exits, territories and signs; the SO4·LR6 census; the 4 lanterns.',
            'Check 5.4: the 6 rooms, the 2 hooks, the 9·and·1 census, the swallow’s stage.',
            'Hence doors, craft, signs, surgery — the head and neck walked whole, and the brain’s chapter next.',
          ],
          answer: '5.1 the doors, 5.2 the gland’s craft, 5.3 the twelve’s signs, 5.4 the neck’s surgery — four censuses, one chapter closed.' },
      ] },
    ],
    },
    {
      kind: 'quiz',
      title: 'The neck quiz: 5 pins',
    items: [      {
        q: 'The recurrent laryngeal nerve supplies every intrinsic laryngeal muscle EXCEPT:',
        options: ['the posterior cricoarytenoid', 'the cricothyroid', 'the thyroarytenoid', 'the lateral cricoarytenoid', 'the transverse arytenoid'],
        answer: 0,
        explain: 'The census prices the stem honestly: the recurrent supplies ALL the intrinsic muscles except ONE, and that one is the cricothyroid — the pitch tuner owned by the external laryngeal. Row (a), the posterior cricoarytenoid, is the sole opener and rides the recurrent like the rest. (b) the cricothyroid is the exception itself; (c) the thyroarytenoid is the cord’s body, recurrent·fed; (d) and (e) the closers ride the recurrent. So the recurrent·fed opener is row (a), and the exception is row (b) — the 9·and·1 census priced in two rows.',
      },
      {
        q: 'The isthmus of the thyroid gland crosses which tracheal rings?',
        options: ['rings 1 and 2', 'rings 3 and 4', 'rings 4 and 5', 'rings 2 and 3', 'the cricoid itself'],
        answer: 3,
        explain: 'The gland’s bridge sits over the second and third rings — row (d) — the address the swallow test confirms. (a) ring 1 sits under the cricoid, too high for the isthmus; (b) rings 3 and 4 are too low; (c) rings 4 and 5 lower still; (e) the cricoid is cartilage, not rings, and the isthmus stops above it. The gland that moves with the swallow moves because its pretracheal tie binds it here.',
      },
      {
        q: 'A patient’s voice is strong but the top of the register is gone after thyroidectomy. Which nerve was injured?',
        options: ['the external laryngeal nerve', 'the left recurrent laryngeal', 'the right recurrent laryngeal', 'the hypoglossal nerve', 'the internal laryngeal nerve'],
        answer: 0,
        explain: 'The pitch tuner is out — row (a): the external laryngeal rides the superior thyroid artery to the cricothyroid, and its loss flattens the top register while the recurrent’s voice muscles keep the strength. (b) and (c) would hoarsen the voice and drop a cord paramedian; (d) XII moves the tongue, not the cords; (e) the internal laryngeal is sensory above the cords — its loss is aspiration risk, not pitch. The top register is the external’s signature.',
      },
      {
        q: 'The only complete cartilage ring of the airway is:',
        options: ['the thyroid cartilage', 'the epiglottis', 'the cricoid', 'the first tracheal ring', 'the arytenoid'],
        answer: 2,
        explain: 'The cricoid is the skeleton’s one complete ring — row (c) — at the level of C6, the emergency airway’s honest landmark. (a) the thyroid shield is open behind; (b) the epiglottis is a leaf, not a ring; (d) the first tracheal ring is one of many complete tracheal rings, not the single named cartilage the census prices; (e) the arytenoid is the cords’ mover. One complete ring, C6, the drill’s landmark.',
      },
      {
        q: 'Zenker’s diverticulum herniates through:',
        options: ['the vocal fold’s gap', 'Killian’s dehiscence', 'the cricothyroid membrane', 'the piriform recess', 'the cricopharyngeus itself'],
        answer: 1,
        explain: 'The pouch is born at Killian’s dehiscence — row (b) — the weak seam between the inferior constrictor’s thyropharyngeus above and cricopharyngeus below. (a) the vocal gap is the glottis, not a herniation site; (c) the cricothyroid membrane is the emergency airway’s door, not a pouch’s; (d) the piriform recess is the swallow’s side channel where fishbones lodge; (e) the cricopharyngeus is the seam’s lower lip, not the hernia itself. Three parts, three waves, 1 dehiscence.',
      },

    ],
    },
  ],
}
