import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 4.4 · The Femoral Triangle and the Lower-Limb Core — seat D
   Vivid palette + svg helpers, all prefixed anat4D (collision-safe).
   Orchestrator-written (the runs 5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat4DPAL = {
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

const anat4DFONT = 'system-ui, sans-serif'

function anat4DSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat4DFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat4DPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat4DTxt(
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
  const fill = opts.fill ?? anat4DPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat4DLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat4DDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat4DArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat4DRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat4DFig1(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(anat4DTxt(430, 26, 'the femoral triangle: 3 boundaries, a 3 muscle floor, NAVEL in order', 13.5, anat4DPAL.ink, 'middle', '700'))
  // the triangle
  p.push(`<polygon points="180,110 700,110 480,420" fill="${anat4DPAL.tintA}" stroke="${anat4DPAL.structure}" stroke-width="2.6"/>`)
  p.push(anat4DTxt(430, 96, 'the INGUINAL LIGAMENT above (the superior border)', { size: 11.5, fill: anat4DPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(180, 250, 'SARTORIUS', { size: 11.5, fill: anat4DPAL.accent, bold: true }))
  p.push(anat4DTxt(180, 268, 'the lateral border', { size: 10.5, fill: anat4DPAL.mid }))
  // the NAVEL dots inside the triangle (top to bottom = lateral to medial drift)
  const dots: Array<[string, string]> = [
    ['N', anat4DPAL.warn],
    ['A', anat4DPAL.accent],
    ['V', anat4DPAL.teal],
    ['E', anat4DPAL.conn],
    ['L', anat4DPAL.structure],
  ]
  let dy = 150
  for (const [letter, c] of dots) {
    p.push(anat4DDot(430, dy, 11, anat4DPAL.paper, c))
    p.push(anat4DTxt(430, dy + 4, letter, { size: 11, fill: c, anchor: 'middle', bold: true }))
    dy += 50
  }
  // the legend to the right, outside the triangle
  const legend: Array<[string, string, string, string]> = [
    ['N', 'femoral NERVE', 'outside the sheath', anat4DPAL.warn],
    ['A', 'femoral ARTERY', 'the pulse landmark', anat4DPAL.accent],
    ['V', 'femoral VEIN', 'medial of the artery', anat4DPAL.teal],
    ['E', 'EMPTY space', 'the canal compartment', anat4DPAL.conn],
    ['L', 'LYMPHATICS', 'the deep nodes', anat4DPAL.structure],
  ]
  let ly = 150
  for (const [letter, name, note, c] of legend) {
    p.push(anat4DDot(700, ly, 9, anat4DPAL.paper, c))
    p.push(anat4DTxt(720, ly + 4, `${letter} · ${name}`, { size: 11.5, fill: c, bold: true }))
    p.push(anat4DTxt(720, ly + 22, note, { size: 10.5, fill: anat4DPAL.mid }))
    ly += 50
  }
  p.push(anat4DTxt(430, 448, 'read NAVEL lateral to medial — sartorius lateral, adductor longus medial', 11.5, anat4DPAL.tealInk, 'middle'))
  p.push(anat4DTxt(430, 486, 'the floor under all of it: iliacus, psoas major, pectineus — lateral to medial', 11.5, anat4DPAL.tealInk, 'middle'))
  p.push(anat4DTxt(430, 520, 'the roof: fascia lata, pierced by the great saphenous vein at the fossa ovalis', 11.5, anat4DPAL.tealInk, 'middle'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

function anat4DTxtlike(x: number, y: number, name: string, note: string, c: string): string {
  return `<text x="${x}" y="${y}" font-size="11.5" fill="${c}" font-weight="700">${name}</text><text x="${x + 150}" y="${y}" font-size="10.5" fill="#65a30d">${note}</text>`
}
void anat4DTxtlike

function anat4DFig2(o: { aria: string }): string {
  const W = 840
  const H = 500
  const p: string[] = []
  p.push(anat4DTxt(420, 26, 'the femoral sheath: 3 compartments, and the nerve is outside', 13.5, anat4DPAL.ink, 'middle', '700'))
  // sheath
  p.push(anat4DRrect(150, 80, 540, 220, 16, anat4DPAL.tintB, anat4DPAL.conn, 2.6))
  p.push(anat4DTxt(420, 108, 'THE FEMORAL SHEATH (transversalis + iliacus fascia extended)', { size: 11.5, fill: anat4DPAL.conn, anchor: 'middle', bold: true }))
  // compartments
  p.push(anat4DRrect(170, 130, 160, 150, 10, anat4DPAL.paper, anat4DPAL.accent, 2))
  p.push(anat4DTxt(250, 160, 'LATERAL', { size: 11, fill: anat4DPAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(250, 184, 'the ARTERY', { size: 11.5, fill: anat4DPAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat4DRrect(340, 130, 160, 150, 10, anat4DPAL.paper, anat4DPAL.teal, 2))
  p.push(anat4DTxt(420, 160, 'INTERMEDIATE', { size: 11, fill: anat4DPAL.teal, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(420, 184, 'the VEIN', { size: 11.5, fill: anat4DPAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat4DRrect(510, 130, 160, 150, 10, anat4DPAL.paper, anat4DPAL.warn, 2))
  p.push(anat4DTxt(590, 160, 'MEDIAL', { size: 11, fill: anat4DPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(590, 184, 'the CANAL', { size: 11.5, fill: anat4DPAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(590, 208, '1.25 cm long', { size: 10.5, fill: anat4DPAL.inkOnPaper, anchor: 'middle' }))
  // nerve outside
  p.push(anat4DDot(120, 160, 14, anat4DPAL.paper, anat4DPAL.warn))
  p.push(anat4DTxt(90, 200, 'the NERVE', { size: 11.5, fill: anat4DPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(90, 218, 'OUTSIDE the sheath', { size: 10.5, fill: anat4DPAL.warn, anchor: 'middle' }))
  p.push(anat4DTxt(420, 320, 'why outside: the nerve comes from the lumbar plexus through the muscles, not under the ligament with the vessels', 11, anat4DPAL.mid, 'middle'))
  // ring borders
  p.push(anat4DRrect(150, 360, 540, 110, 12, anat4DPAL.paper, anat4DPAL.structure, 2))
  p.push(anat4DTxt(420, 388, 'the femoral ring (the canal\'s top): anterior the ligament · posterior the pectineal ligament', { size: 11.5, fill: anat4DPAL.structure, anchor: 'middle' }))
  p.push(anat4DTxt(420, 412, 'medial the lacunar ligament · lateral the femoral vein\'s septum', { size: 11.5, fill: anat4DPAL.structure, anchor: 'middle' }))
  p.push(anat4DTxt(420, 440, 'four rigid borders: the femoral hernia\'s neck cannot dilate', { size: 11.5, fill: anat4DPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(420, 484, 'three compartments and one escapee: the sheath carries vessels, the nerve travels free', 11.5, anat4DPAL.tealInk, 'middle'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

function anat4DFig3(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(anat4DTxt(430, 26, 'the longest vein\'s journey: arch to ankle to fossa ovalis', 13.5, anat4DPAL.ink, 'middle', '700'))
  // leg outline
  p.push(anat4DRrect(360, 80, 140, 420, 40, anat4DPAL.paper, anat4DPAL.structure, 2.6))
  // vein path
  p.push(`<path d="M 430 470 C 410 420, 415 360, 430 320 C 445 280, 440 240, 430 200 C 422 170, 428 140, 430 110" fill="none" stroke="${anat4DPAL.teal}" stroke-width="3"/>`)
  p.push(anat4DTxt(430, 90, 'to the fossa ovalis', { size: 11, fill: anat4DPAL.teal, anchor: 'middle', bold: true }))
  // ankle detail
  p.push(anat4DDot(430, 452, 9, anat4DPAL.paper, anat4DPAL.warn))
  p.push(anat4DTxt(540, 446, 'ANTERIOR to the', { size: 11, fill: anat4DPAL.warn, bold: true }))
  p.push(anat4DTxt(540, 462, 'medial malleolus', { size: 11, fill: anat4DPAL.warn, bold: true }))
  p.push(anat4DTxt(540, 478, 'the cutdown site', { size: 10.5, fill: anat4DPAL.mid }))
  // fossa ovalis
  p.push(anat4DDot(430, 110, 10, anat4DPAL.paper, anat4DPAL.accent))
  p.push(anat4DTxt(120, 100, 'the saphenous opening', { size: 11.5, fill: anat4DPAL.accent, bold: true }))
  p.push(anat4DTxt(120, 118, '(fossa ovalis), 2.5 to 3 cm', { size: 10.5, fill: anat4DPAL.mid }))
  p.push(anat4DTxt(120, 136, 'below and lateral to the', { size: 10.5, fill: anat4DPAL.mid }))
  p.push(anat4DTxt(120, 154, 'pubic tubercle', { size: 10.5, fill: anat4DPAL.mid }))
  // tributaries
  p.push(anat4DTxt(540, 130, '5 named tributaries', { size: 11.5, fill: anat4DPAL.conn, bold: true }))
  p.push(anat4DTxt(540, 152, 'superficial epigastric', { size: 10.5, fill: anat4DPAL.ink }))
  p.push(anat4DTxt(540, 170, 'superficial circumflex iliac', { size: 10.5, fill: anat4DPAL.ink }))
  p.push(anat4DTxt(540, 188, 'superficial external pudendal', { size: 10.5, fill: anat4DPAL.ink }))
  p.push(anat4DTxt(540, 206, 'deep external pudendal', { size: 10.5, fill: anat4DPAL.ink }))
  p.push(anat4DTxt(540, 224, 'the lateral accessory vein', { size: 10.5, fill: anat4DPAL.ink }))
  p.push(anat4DTxt(430, 530, 'medial arch, anterior malleolus, medial leg, the fossa: the longest vein reads like a timetable', 11.5, anat4DPAL.tealInk, 'middle'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

function anat4DFig4(o: { aria: string }): string {
  const W = 880
  const H = 560
  const p: string[] = []
  p.push(anat4DTxt(440, 26, 'the sciatic core: below piriformis, the midway line, the apex split', 13.5, anat4DPAL.ink, 'middle', '700'))
  // piriformis + foramen
  p.push(anat4DRrect(120, 80, 220, 60, 12, anat4DPAL.tintA, anat4DPAL.conn, 2.2))
  p.push(anat4DTxt(230, 106, 'PIRIFORMIS', { size: 11.5, fill: anat4DPAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4DDot(230, 158, 12, anat4DPAL.paper, anat4DPAL.warn))
  p.push(anat4DTxt(250, 154, 'the sciatic exits BELOW piriformis', { size: 11.5, fill: anat4DPAL.warn, bold: true }))
  p.push(anat4DTxt(250, 172, 'through the greater sciatic foramen', { size: 10.5, fill: anat4DPAL.mid }))
  // midway line
  p.push(anat4DDot(120, 260, 10, anat4DPAL.paper, anat4DPAL.structure))
  p.push(anat4DDot(360, 260, 10, anat4DPAL.paper, anat4DPAL.structure))
  p.push(anat4DDot(240, 260, 8, anat4DPAL.paper, anat4DPAL.accent))
  p.push(anat4DTxtlike4(80, 292, 'the ischial tuberosity', anat4DPAL.structure))
  p.push(anat4DTxtlike4(300, 292, 'the greater trochanter', anat4DPAL.structure))
  p.push(anat4DTxtlike4(196, 240, 'the midway point: the sciatic surface line', anat4DPAL.accent))
  // divisions
  p.push(anat4DArrow(240, 300, 200, 400, anat4DPAL.teal, 2.4))
  p.push(anat4DArrow(240, 300, 300, 400, anat4DPAL.teal, 2.4))
  p.push(anat4DTxt(160, 424, 'TIBIAL division', { size: 11, fill: anat4DPAL.teal, bold: true }))
  p.push(anat4DTxt(300, 424, 'COMMON PERONEAL', { size: 11, fill: anat4DPAL.teal, bold: true }))
  p.push(anat4DTxt(230, 444, 'the split at the popliteal fossa\'s apex', { size: 10.5, fill: anat4DPAL.mid, anchor: 'middle' }))
  // injection quadrant
  p.push(anat4DRrect(560, 80, 280, 220, 12, anat4DPAL.paper, anat4DPAL.warn, 2.2))
  p.push(anat4DTxt(700, 108, 'the gluteal injection law', { size: 11.5, fill: anat4DPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4DLine(560, 190, 840, 190, anat4DPAL.sep, 1.6))
  p.push(anat4DLine(700, 80, 700, 300, anat4DPAL.sep, 1.6))
  p.push(anat4DTxt(770, 150, 'the SAFE zone:', { size: 11, fill: anat4DPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(770, 168, 'the upper', { size: 11, fill: anat4DPAL.structure, anchor: 'middle' }))
  p.push(anat4DTxt(770, 186, 'OUTER quadrant', { size: 11, fill: anat4DPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(700, 262, 'the nerve lives lower and medial', { size: 10.5, fill: anat4DPAL.warn, anchor: 'middle' }))
  p.push(anat4DTxt(440, 524, 'largest nerve in the body, thumb wide: below piriformis, midway between tuberosity and trochanter', 11.5, anat4DPAL.tealInk, 'middle'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

function anat4DTxtlike4(x: number, y: number, s: string, c: string): string {
  return `<text x="${x}" y="${y}" font-size="10.5" fill="${c}">${s}</text>`
}

function anat4DSol1(o: { aria: string }): string {
  const W = 780
  const H = 360
  const p: string[] = []
  p.push(anat4DTxt(390, 28, 'NAVEL drawn with the sheath walls', 12.5, anat4DPAL.ink, 'middle', '700'))
  p.push(anat4DRrect(180, 70, 420, 180, 14, anat4DPAL.tintB, anat4DPAL.conn, 2.4))
  p.push(anat4DTxt(390, 100, 'the sheath: artery, vein, canal inside', { size: 11.5, fill: anat4DPAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4DDot(260, 150, 12, anat4DPAL.paper, anat4DPAL.accent))
  p.push(anat4DTxt(260, 190, 'ARTERY', { size: 10.5, fill: anat4DPAL.accent, anchor: 'middle', bold: true }))
  p.push(anat4DDot(390, 150, 12, anat4DPAL.paper, anat4DPAL.teal))
  p.push(anat4DTxt(390, 190, 'VEIN', { size: 10.5, fill: anat4DPAL.teal, anchor: 'middle', bold: true }))
  p.push(anat4DDot(520, 150, 12, anat4DPAL.paper, anat4DPAL.warn))
  p.push(anat4DTxt(520, 190, 'CANAL', { size: 10.5, fill: anat4DPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4DDot(120, 150, 12, anat4DPAL.paper, anat4DPAL.structure))
  p.push(anat4DTxt(120, 190, 'NERVE (free)', { size: 10.5, fill: anat4DPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(390, 290, 'lateral to medial: nerve, artery, vein, empty, lymph — NAVEL', 11.5, anat4DPAL.tealInk, 'middle', '700'))
  p.push(anat4DTxt(390, 316, 'the sheath is fascia extended; the nerve never needed it', 11, anat4DPAL.mid, 'middle'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

function anat4DSol2(o: { aria: string }): string {
  const W = 720
  const H = 340
  const p: string[] = []
  p.push(anat4DTxt(360, 28, 'the cutdown at the anterior malleolus', 12.5, anat4DPAL.ink, 'middle', '700'))
  // ankle
  p.push(anat4DRrect(280, 120, 160, 160, 20, anat4DPAL.paper, anat4DPAL.structure, 2.4))
  p.push(anat4DDot(300, 240, 8, anat4DPAL.paper, anat4DPAL.teal))
  p.push(anat4DTxt(320, 244, 'the great saphenous vein', { size: 11, fill: anat4DPAL.teal, bold: true }))
  p.push(anat4DTxt(320, 262, 'runs ANTERIOR to the malleolus', { size: 10.5, fill: anat4DPAL.mid }))
  p.push(anat4DDot(470, 240, 10, anat4DPAL.paper, anat4DPAL.conn))
  p.push(anat4DTxt(490, 236, 'the medial malleolus', { size: 11, fill: anat4DPAL.conn }))
  p.push(anat4DTxt(490, 254, 'the landmark felt first', { size: 10.5, fill: anat4DPAL.mid }))
  p.push(anat4DTxt(360, 320, 'always ahead of the bone: the reliable vein when everything else has failed', 11.5, anat4DPAL.tealInk, 'middle', '700'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

function anat4DSol3(o: { aria: string }): string {
  const W = 720
  const H = 340
  const p: string[] = []
  p.push(anat4DTxt(360, 28, 'the popliteal diamond drawn, artery deepest', 12.5, anat4DPAL.ink, 'middle', '700'))
  p.push(`<polygon points="360,60 520,150 360,280 200,150" fill="${anat4DPAL.tintA}" stroke="${anat4DPAL.structure}" stroke-width="2.4"/>`)
  p.push(anat4DTxt(360, 54, 'superomedial: semimembranosus + semitendinosus', { size: 10.5, fill: anat4DPAL.ink, anchor: 'middle' }))
  p.push(anat4DTxt(712, 130, 'superolateral: biceps femoris', { size: 10.5, fill: anat4DPAL.ink, anchor: 'end' }))
  p.push(anat4DTxt(712, 240, 'inferolateral: lateral gastrocnemius', { size: 10.5, fill: anat4DPAL.ink, anchor: 'end' }))
  p.push(anat4DTxt(360, 302, 'inferomedial: medial gastrocnemius', { size: 10.5, fill: anat4DPAL.ink, anchor: 'middle' }))
  p.push(anat4DTxt(360, 130, 'the nerves (most superficial)', { size: 11, fill: anat4DPAL.teal, anchor: 'middle' }))
  p.push(anat4DTxt(360, 170, 'the vein', { size: 11, fill: anat4DPAL.teal, anchor: 'middle' }))
  p.push(anat4DDot(360, 212, 9, anat4DPAL.paper, anat4DPAL.warn))
  p.push(anat4DTxt(360, 246, 'the ARTERY deep', { size: 11, fill: anat4DPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4DTxt(360, 322, 'nerve, vein, artery from back to front: the artery hides on the bone', 11, anat4DPAL.tealInk, 'middle'))
  return anat4DSvg(W, H, o.aria, p.join(''))
}

export const lessonAnat404: Lesson = {
  id: 'anat-the-femoral-triangle-and-the-lower-limb-core',
  number: '4.4',
  title: 'The Femoral Triangle and the Lower-Limb Core',
  concepts: [
    'femoral triangle',
    'femoral sheath',
    'femoral canal',
    'great saphenous vein',
    'sciatic nerve',
    'popliteal fossa',
  ],
  objectives: [
    'Bound the femoral triangle (inguinal ligament, sartorius, adductor longus) and read its contents as NAVEL lateral to medial.',
    'Explain why the femoral nerve lies outside the sheath and how the canal’s 1.25 cm ring prices the femoral hernia.',
    'Follow the artery from the mid-inguinal-point pulse through Hunter’s canal and its 4 riders to the adductor hiatus.',
    'Trace the great saphenous vein from the medial arch, anterior to the malleolus, to the fossa ovalis with its 5 tributaries.',
    'Place the sciatic nerve below piriformis and split the popliteal fossa’s diamond with the artery deepest.',
  ],
  prerequisites: ['anat-the-retroperitoneal-register-held'],
  blocks: [
    { kind: 'heading', text: 'The triangle under the ligament' },
    {
      kind: 'para',
      text:
        'The chapter’s register handed its flow to the leg, and the leg collects it in one pocket: the femoral triangle, the concavity under the middle of the inguinal ligament where the thigh’s highway arrives. The boundaries close in 3: the inguinal ligament superior (the chapter’s own landmark from lesson 4.1), sartorius lateral (the tailor’s muscle crossing the thigh), and adductor longus medial (the adductor block’s first muscle). The floor is itself a census of 3 muscles, lateral to medial — iliacus, psoas major and pectineus — the same iliacus and psoas that rode over the pelvic brim from the register’s room. The roof is fascia lata, the thigh’s deep fascia, pierced near the top by one structure the next section follows: the great saphenous vein, diving through the saphenous opening to reach the triangle’s contents.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The femoral triangle: the inguinal ligament above, sartorius lateral, adductor longus medial, the 3 muscle floor beneath, and NAVEL read lateral to medial.',
      svg: anat4DFig1({ aria: 'a triangle diagram bounded by the inguinal ligament above, sartorius laterally and adductor longus medially with the NAVEL contents listed in order' }),
    },
    {
      kind: 'para',
      text:
        'The contents read NAVEL from lateral to medial: Nerve, Artery, Vein, Empty space, Lymphatics. The femoral NERVE is the lateral rider — and the one structure of the five that is not inside the femoral sheath. The femoral ARTERY is the pulse you feel at the mid-inguinal point (the landmark lesson 4.1 pinned); the femoral VEIN runs medial to it (the order a femoral line respects: needle medial of the pulse to hit vein, not artery); the Empty space is the femoral canal — the sheath’s medial compartment; the Lymphatics are the deep inguinal nodes that drain the leg and (through the saphenous territory) the perineum. NAVEL is a geography lesson as much as a mnemonic: lateral to medial is the direction of every needle, incision and block in the groin.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The triangle, formally',
      text:
        'The femoral triangle is said to be bounded by the inguinal ligament superiorly, the medial border of sartorius laterally and the medial border of adductor longus medially; its floor is formed by iliacus, psoas major and pectineus, and its contents read lateral to medial as nerve, artery, vein, canal and lymphatics.',
    },
    { kind: 'heading', text: 'The sheath and its canal' },
    {
      kind: 'para',
      text:
        'The femoral sheath is the register’s own architecture continued into the thigh: a funnel of transversalis and iliacus fascia that carries the artery, the vein and the canal — 3 compartments, lateral to medial — down under the ligament. The femoral NERVE stays outside it, and the reason is pure geography: the nerve comes from the lumbar plexus, descending between iliacus and psoas on the floor the triangle named, so it enters the thigh through the muscular plane rather than under the ligament’s vascular window. The nerve’s freedom is clinical: a femoral block deposits anaesthetic outside the sheath around the nerve; a femoral line enters the sheath medial of the artery; the two procedures aim at structures the sheath separates.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The femoral sheath in 3 compartments (artery lateral, vein intermediate, canal medial) with the nerve outside, and the femoral ring’s 4 rigid borders priced below.',
      svg: anat4DFig2({ aria: 'a sheath diagram with three compartments labelled artery vein and canal, the nerve shown outside the sheath and the femoral ring borders listed' }),
    },
    {
      kind: 'para',
      text:
        'The medial compartment is the femoral canal — about 1.25 cm of fat, lymph and connective tissue whose top opening is the femoral ring. The ring is bound by 4 rigid structures: the inguinal ligament in front, the pectineal (Cooper’s) ligament behind, the lacunar ligament medially, and the femoral vein’s septum laterally. Lesson 4.1 priced the consequence and this chapter completes it: a femoral hernia descends through this canal, and its neck — the rigid ring — cannot dilate to let the hernia’s content be coaxed back or to let a strangulated loop be freed gently. The canal is the groin’s shortest tunnel and its most dangerous door: 1.25 cm of normal anatomy, an emergency when borrowed by disease.',
    },
    {
      kind: 'derivation',
      title: 'Why the nerve travels outside the sheath',
      statement:
        'Derive the nerve’s freedom from the two routes into the thigh instead of memorising the exception: the sheath follows vessels, and the nerve does not share their road.',
      steps: [
        { label: 'The vessels’ route', explanation: 'The external iliac artery and vein cross under the inguinal ligament from the abdomen into the thigh, and their investing fascia (transversalis in front, iliacus behind) is drawn along with them — that drawn-out fascia is the femoral sheath.' },
        { label: 'The nerve’s route', explanation: 'The femoral nerve arises from the lumbar plexus within psoas major, emerges between iliacus and psoas, and descends in the groove between those muscles — lateral of the vessels and outside their investing funnel.' },
        { label: 'The crossing compared', explanation: 'Vessels pass beneath the ligament’s midpoint as a bundled tube; the nerve enters the thigh through the muscular floor the triangle names — different roads, different coats.' },
        { label: 'The compartment census that follows', explanation: 'Inside the sheath the vessels and the canal take 3 compartments (artery, vein, canal); the nerve’s freedom is why NAVEL has 5 names but the sheath only 3 rooms.' },
        { label: 'The practice that follows', explanation: 'Femoral nerve blocks stay outside the sheath; femoral venous access enters it medial of the artery; the anatomy separates the two procedures by design.' },
      ],
      result: 'The nerve lies outside the sheath because it descends in the iliacus psoas groove while the sheath is the vessels’ own fascia drawn under the ligament — different roads, different coats.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ring that strangles',
      text:
        'Four rigid borders — ligament, pectineal ligament, lacunar ligament, the vein’s septum — make the femoral ring the groin’s least forgiving opening. The tense, tender, irreducible lump below the ligament (lesson 4.1’s emergency) is this ring failing; the canal’s 1.25 cm is the neck that cannot dilate.',
    },
    {
      kind: 'para',
      text:
        'The triangle’s clinical dominance deserves a paragraph of its own, because the groin is where four crafts meet. The vascular surgeon clamps the femoral artery at the triangle’s top for any distal work; the cardiologist and the interventionalist thread their catheters through the same artery at the same point, the pulse guiding the needle; the anaesthetist blocks the femoral nerve where it lies free on the floor’s muscles; the emergency physician cannulates the vein medial of the pulse when the circulation is failing. Four specialties, one triangle — and each procedure reads the same NAVEL order to choose its target and spare the neighbours. No other square inch of the body serves so many crafts through so simple a census.',
    },
    { kind: 'heading', text: 'The artery’s journey' },
    {
      kind: 'para',
      text:
        'The femoral artery is the leg’s aorta, and its journey is mapped by three landmarks. It enters the triangle at the mid-inguinal point — the pulse the examiner feels, the line the bypass surgeon climbs, the CPR landmark where compression meets the pelvis. Its greatest branch leaves early: the profunda femoris (deep femoral artery), the thigh’s own supply, descending behind the femoral vessels while the parent continues as the superficial femoral artery. The parent’s road runs through the adductor (Hunter’s) canal — the subsartorial tunnel from the triangle’s apex to the adductor hiatus, between the quadriceps in front and the adductors behind — and 4 named riders share the tunnel: the femoral artery, the femoral vein, the saphenous nerve (the femoral nerve’s longest cutaneous branch) and the nerve to vastus medialis.',
    },
    {
      kind: 'para',
      text:
        'Hunter’s canal is surgery’s corridor and anatomy’s lesson in company: the artery that rode the triangle’s floor descends bound with its vein and its two nerves through a roof of sartorius, until the adductor hiatus — the gap in adductor magnus — lets it leave the medial thigh for the popliteal fossa behind the knee, renamed the popliteal artery. The journey is one artery with three addresses (femoral in the triangle, subsartorial in the canal, popliteal in the fossa), and every address carries its census: the triangle’s NAVEL, the canal’s 4 riders, the fossa’s diamond — the next section’s close.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · One artery, three addresses: the census at each.',
      head: ['Address', 'Where', 'The census it carries'],
      rows: [
        ['femoral', 'the triangle, under the ligament', 'NAVEL lateral to medial; the pulse at the mid inguinal point'],
        ['subsartorial', 'Hunter’s canal, apex to hiatus', '4 riders: artery, vein, saphenous nerve, nerve to vastus medialis'],
        ['popliteal', 'the popliteal fossa', 'the diamond of 4 with the artery deepest'],
      ],
    },
    { kind: 'heading', text: 'The long vein and the cutdown' },
    {
      kind: 'para',
      text:
        'The great saphenous vein is the body’s longest vein, and its course is a timetable you can walk with a finger. It rises from the medial end of the dorsal venous arch, passes ANTERIOR to the medial malleolus — the fixed, reliable position the emergency cutdown uses when every other vein has collapsed — climbs the medial calf and medial thigh, and dives through the saphenous opening (the fossa ovalis in the fascia lata, 2.5 to 3 cm below and lateral to the pubic tubercle) to join the femoral vein at the saphenofemoral junction, inside the triangle the lesson opened with. Its 5 named tributaries join near the junction — the superficial epigastric, superficial circumflex iliac, superficial and deep external pudendal veins and the lateral accessory vein — a convergence that makes the junction the varicose vein’s great confluence and surgery’s target.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The great saphenous vein: medial arch, anterior to the medial malleolus (the cutdown site), the medial limb, and the fossa ovalis 2.5 to 3 cm below-lateral to the pubic tubercle with its 5 tributaries.',
      svg: anat4DFig3({ aria: 'a leg outline with the great saphenous vein from the medial arch anterior to the malleolus up to the fossa ovalis with the five tributaries listed' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the ankle is the cutdown site',
      text:
        'At the ankle the saphenous vein lies in subcutaneous fat directly ahead of the medial malleolus — a bone landmark you can feel through any shock state, and a vein that holds its calibre when central veins are thread-thin. The cutdown’s reliability is the anatomy’s fixity: the vein cannot wander from a bone it crosses in front of.',
    },
    { kind: 'heading', text: 'The sciatic core' },
    {
      kind: 'para',
      text:
        'The sciatic nerve is the body’s largest nerve — thumb-wide, about 2 cm at its origin — and it enters the limb through the gluteal region’s key exit: the greater sciatic foramen, below piriformis. Its surface line is one of anatomy’s few genuinely feelable coordinates: midway between the ischial tuberosity and the greater trochanter, the groove a finger finds in every examination. From there it descends the back of the thigh supplying the hamstrings, and divides at the popliteal fossa’s apex into its two great divisions — the tibial (continuing straight down) and the common peroneal (heading lateral along the biceps femoris tendon). The gluteal injection law prices the geography: the safe zone is the upper OUTER quadrant of the buttock, because the nerve lives lower and medial — a surface line that keeps injections out of the largest nerve’s road.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The sciatic core: exiting below piriformis, the midway surface line between ischial tuberosity and greater trochanter, the apex division into tibial and common peroneal, and the upper-outer-quadrant injection law.',
      svg: anat4DFig4({ aria: 'a gluteal and thigh diagram with piriformis, the sciatic nerve exiting below it, the midway surface line between tuberosity and trochanter, the divisions at the apex and the safe injection quadrant' }),
    },
    {
      kind: 'para',
      text:
        'The popliteal fossa is the sciatic’s destination and the knee’s diamond: superolaterally the biceps femoris, superomedially the semimembranosus and semitendinosus, inferolaterally the lateral head of gastrocnemius, inferomedially the medial head — 4 boundaries closing a fat-filled pit whose contents stack in one order: the nerves most superficial (the divisions the sciatic sent down), the vein in the middle, the popliteal ARTERY deepest, lying directly on the bone. The depth is the danger and the sign: a popliteal aneurysm expands in a pit with nowhere to go, and the artery’s depth is why knee dislocation threatens it — the bone leaves, the artery that rode the bone stretches. Read the diamond from back to front and the order is always nerve, vein, artery: the fossa’s own NAVEL, inverted.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 (solution aid) · The popliteal diamond drawn with the content order priced: nerve, vein, artery from back to front — the artery deepest on the bone.',
      svg: anat4DSol3({ aria: 'a diamond diagram of the popliteal fossa with four boundaries labelled and the contents ordered nerves vein and artery from superficial to deep' }),
    },
    {
      kind: 'para',
      text:
        'The vein’s tributary census deserves its clinical closing, because it explains the varicose pattern every examination table shows. The 5 tributaries converge near the saphenofemoral junction, so valve failure at the junction floods the named channels — the varicose ladder climbing the medial thigh and calf, the map the Trendelenburg test reads by draining the column and watching where it refills. The saphenous nerve rides the vein in the leg — the companion that makes varicose surgery’s ankle incision a nerve-sparing exercise — and the perforator veins that pier the fascia connect the two systems the surgery must name: the superficial network the patient sees and the deep network the calf pump drives.',
    },
    {
      kind: 'example',
      title: 'Worked example — reading a groin pulse and a cold foot together',
      steps: [
        'Take the two findings: a strong groin pulse in one thigh and a cold, pulseless foot on the same side — the artery must fail between them.',
        'Now the first station: the femoral pulse at the mid inguinal point — NAVEL’s artery, felt lateral of the vein — confirms the flow arrived.',
        'So the second station: the subsartorial road — Hunter’s canal, deep to sartorius, carrying the artery with its vein and the saphenous nerve to the adductor hiatus.',
        'Check the third station: the popliteal pulse in the diamond, the artery deepest against the bone — felt with the knee relaxed.',
        'Check the completion: the foot’s dorsalis pedis and posterior tibial pulses finish the ladder, and the saphenous vein’s anterior malleolus line is the access route if the leg needs it.',
        'Hence triangle to canal to fossa to foot: one artery, three addresses, and the block named by the gap between strong and absent pulses.',
      ],
      answer: 'Feel the femoral pulse at the mid inguinal point, follow the subsartorial canal, check the popliteal pulse and the foot — the block lives between a strong pulse and a missing one.',
    },
    {
      kind: 'para',
      text:
        'The sciatic’s size also prices its injury patterns, and each pattern names the level. A gluteal injection that strays low and medial strikes the trunk itself: the foot drops, the ankle loses every movement, and the leg’s back goes numb — the whole territory below the knee, because both divisions ride in one bundle. A femoral shaft fracture’s traction or a prolonged hip-spine position compresses the nerve more gently, and the deficit arrives in patches. At the popliteal apex the bundle divides, and the two divisions then fail separately: the tibial takes the plantar flexion and the sole’s sensation, the common peroneal takes the dorsiflexion and the lateral leg — the foot-drop nerve of the fibular neck. One nerve, one exit, two divisions, three failure levels: the anatomy writes the neurology.',
    },
    {
      kind: 'para',
      text:
        'The sheath’s compartment census also explains the femoral line’s complications, which is why the census is drilled. A needle aimed too lateral meets the artery (haematoma, or an arterial line that was never intended); a needle aimed too medial meets the canal — and through it, at the ring, the lymphatic room where femoral hernias descend. The safest practice reads the pulse and stays in the intermediate compartment, the sheath’s middle room, with the ultrasound confirming the vein’s compressibility before the wire follows. The same census prices the block: anaesthetic deposited around the free nerve spreads along the iliacus psoas plane the nerve descended in — the route this lesson derived — which is why the block’s spread names the muscles it reaches.',
    },
    {
      kind: 'para',
      text:
        'The saphenous vein’s other career — the arterial bypass’s raw material — closes the vein’s register. Reversed, it becomes the coronary artery’s bypass conduit and the lower limb’s arterial detour: the longest vein in the body re-purposed as the most-used graft in surgery, harvested from the same anterior-to-malleolus course this lesson walked. The harvest respects the anatomy it borrows: the saphenous nerve’s companionship in the leg explains the numb patch every graft patient carries, and the fossa ovalis’ tributaries explain the ligatures the harvest ties. Anatomy’s most ironic gift: the vein that fails as a vein becomes the artery that saves.',
    },
    {
      kind: 'para',
      text:
        'The lymphatics close the triangle’s content census with the smallest members and the widest reach. The deep inguinal nodes sit medial of the vein in the NAVEL order, receiving the superficial chain’s output through the fossa ovalis — and the superficial chain drains everything the great saphenous territory touches: the leg, the perineum, the external genitalia, the lower abdominal wall. That reach is why a leg ulcer or a perineal lesion can be read in the groin: the nodes are the census’s quiet sentinels, and an enlarged deep node names the drainage it serves. The lymphatic course also completes the E of NAVEL — the Empty space is empty of vessels but not of meaning: the canal’s fat and lymphatic fibre are the structures the femoral hernia drags with it.',
    },
    {
      kind: 'para',
      text:
        'One last habit closes the lesson’s craft, and it is the habit this chapter has priced in every lesson: count before you cut. The triangle’s 3 boundaries and 3 muscles, the sheath’s 3 rooms and 1 escapee, the canal’s 4 riders, the vein’s 5 tributaries and 1 bone landmark, the nerve’s 2 divisions along 1 midway line, the diamond’s 4 walls and 3 layers — the numbers are the operation’s checklist and the examiner’s answer key at once. A groin read in census is a groin no structure surprises: the surgeon who recites NAVEL meets no vessel they did not expect, the physician who recalls the cutdown’s anatomy finds the vein where the bone promised it, and the student who walks the counts walks into every stem shape this subject prints.',
    },
    { kind: 'heading', text: 'Exam corner: the limb core as a counted map' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame the lower limb’s core as a landmark-and-order subject, and the stem shapes are few: a NAVEL stem fixing the lateral-to-medial order, a sheath stem asking what lies outside it, a canal stem naming Hunter’s 4 riders, a saphenous stem on the anterior-malleolus cutdown or the fossa ovalis’ 2.5 to 3 cm address, a sciatic stem on below-piriformis or the midway line, and a popliteal stem on the artery’s depth. Nothing in that register exceeds this lesson’s censuses — the drill set below grades exactly those shapes.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the register is a framing, not a citation. What the framing honestly earns is orientation: the whole lower limb’s core reduces to one triangle (3 boundaries, 3 muscles, 5 names), one sheath (3 compartments, 1 escapee), one canal (4 riders), one vein (5 tributaries, 1 bone landmark), one nerve (2 cm, 1 midway line, 2 divisions) and one diamond (4 boundaries, 3 layers). Recite the numbers aloud and every stem above answers from the same rehearsal.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The lower limb core at a glance: each census, its count and its consequence.',
      head: ['Census', 'Count', 'Consequence it prices'],
      rows: [
        ['triangle boundaries', '3 (ligament, sartorius, adductor longus)', 'the pocket the leg’s highway arrives in'],
        ['triangle floor', '3 muscles (iliacus, psoas, pectineus)', 'the nerve’s muscular route'],
        ['NAVEL', '5 names lateral to medial', 'every needle and block’s direction'],
        ['femoral sheath', '3 compartments', 'the nerve outside it'],
        ['femoral canal', '1.25 cm and 4 rigid ring borders', 'the strangulating femoral hernia'],
        ['Hunter’s canal riders', '4 (artery, vein, saphenous nerve, nerve to vastus medialis)', 'the artery’s subsartorial road'],
        ['saphenous tributaries', '5 at the junction', 'the varicose confluence'],
        ['saphenous opening', '2.5 to 3 cm below-lateral the pubic tubercle', 'the vein’s dive into the triangle'],
        ['sciatic', '2 cm wide, below piriformis, 2 divisions', 'the injection law’s geography'],
        ['popliteal diamond', '4 boundaries; nerve, vein, artery back to front', 'the artery’s depth and the dislocation risk'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'femoral sheath', def: 'The funnel of transversalis and iliacus fascia drawn under the inguinal ligament around the artery, vein and canal — 3 compartments, with the femoral nerve outside it.' },
        { term: 'femoral canal', def: 'The sheath’s medial compartment, about 1.25 cm long, carrying fat and lymph; its rigid ring is the femoral hernia’s dangerous neck.' },
        { term: 'adductor (Hunter’s) canal', def: 'The subsartorial tunnel from the femoral triangle’s apex to the adductor hiatus, carrying the artery, vein, saphenous nerve and nerve to vastus medialis.' },
        { term: 'saphenous opening', def: 'The fossa ovalis of the fascia lata, 2.5 to 3 cm below and lateral to the pubic tubercle, through which the great saphenous vein dives to the femoral vein.' },
        { term: 'great saphenous vein', def: 'The body’s longest vein: medial dorsal venous arch to the saphenous opening, passing anterior to the medial malleolus — the cutdown site.' },
        { term: 'popliteal fossa', def: 'The knee’s diamond: biceps femoris, the hamstrings, and both gastrocnemius heads, with nerve, vein and artery stacked back to front, the artery deepest.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The NAVEL order',
      latex: '\\text{Nerve} \\rightarrow \\text{Artery} \\rightarrow \\text{Vein} \\rightarrow \\text{Empty} \\rightarrow \\text{Lymphatics}',
      note: 'Lateral to medial under the ligament: the nerve free of the sheath, the vessels inside, the canal between vein and lymphatics.',
    },
    {
      kind: 'para',
      text:
        'The chapter is closed: the wall counted in 6 layers and 3 doors, the reflections named in 2 sacs and their censuses, the register held in 9 items and its ladders, and now the leg’s core read in one triangle, one sheath, one canal, one vein and one diamond. The femoral triangle is where the abdomen’s anatomy becomes the leg’s — and every landmark this lesson named is one you can feel: the pulse at the mid-inguinal point, the bone ahead of which the saphenous vein runs, the groove between tuberosity and trochanter. The book’s next chapter turns cephalad — The Head and Neck — but it will carry this chapter’s habit with it: name the boundaries, count the contents, price the door, and let the census do the examining.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the femoral triangle and the lower limb core',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Bound the femoral triangle.',
              solution: [
                'Setup: the triangle has 3 boundaries, so name them in order.',
                'Now the top: the inguinal ligament, superiorly.',
                'So the sides: sartorius laterally, adductor longus medially.',
                'Check the closure: the three lines close the concavity under the ligament.',
                'Hence ligament above, sartorius lateral, adductor longus medial.',
              ],
              answer: 'Superior: the inguinal ligament; lateral: sartorius; medial: adductor longus.',
            },
            {
              q: 'Expand NAVEL and state its reading direction.',
              solution: [
                'Setup: NAVEL is an order, so expand it and fix the direction.',
                'Now the letters: Nerve, Artery, Vein, Empty space, Lymphatics.',
                'So the direction: lateral to medial, under the ligament.',
                'Check the anatomy: the nerve free, the artery and vein sheathed, the canal and nodes medial.',
                'Hence NAVEL reads lateral to medial: nerve, artery, vein, empty, lymph.',
              ],
              answer: 'Nerve, Artery, Vein, Empty space, Lymphatics — lateral to medial.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Name the femoral sheath’s three compartments and the structure that stays outside.',
              solution: [
                'Setup: the sheath carries 3 and excludes 1.',
                'Now the 3: the artery lateral, the vein intermediate, the canal medial.',
                'So the outsider: the femoral nerve, descending in the iliacus psoas groove, outside the funnel.',
                'Check the census: NAVEL has 5 names but the sheath only 3 rooms.',
                'Hence artery, vein, canal inside; the nerve outside.',
              ],
              answer: 'Artery lateral, vein intermediate, canal medial — the femoral nerve stays outside the sheath.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · NAVEL drawn with the sheath walls: three rooms and one escapee.',
                  svg: anat4DSol1({ aria: 'a sheath cross section with artery vein and canal inside and the nerve outside the sheath wall' }),
                },
              ],
            },
            {
              q: 'Where is the saphenous cutdown performed and why there?',
              solution: [
                'Setup: the cutdown needs a fixed landmark and a reliable vein.',
                'Now the site: the great saphenous vein passing ANTERIOR to the medial malleolus.',
                'So the landmark: the medial malleolus, a bone felt through any shock state.',
                'Check the reliability: the vein crosses in front of the bone and cannot wander; it keeps its calibre when central veins collapse.',
                'Hence the cutdown is anterior to the medial malleolus — the anatomy’s fixity is the procedure’s reliability.',
              ],
              answer: 'Anterior to the medial malleolus — the saphenous vein’s fixed, bone-anchored position.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The cutdown site: the vein ahead of the bone it crosses.',
                  svg: anat4DSol2({ aria: 'an ankle diagram with the great saphenous vein passing anterior to the medial malleolus and the landmark labelled' }),
                },
              ],
            },
            {
              q: 'Name the sciatic nerve’s surface line and its exit from the pelvis.',
              solution: [
                'Setup: the surface line needs two bony endpoints and one midpoint.',
                'Now the endpoints: the ischial tuberosity and the greater trochanter.',
                'So the line: midway between them — the groove the finger finds.',
                'Check the exit: the greater sciatic foramen, below piriformis.',
                'Hence the sciatic exits below piriformis and its surface line is the tuberosity-trochanter midpoint.',
              ],
              answer: 'Midway between the ischial tuberosity and the greater trochanter; exiting the greater sciatic foramen below piriformis.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Name Hunter’s canal and its four riders.',
              solution: [
                'Setup: the canal is a tunnel with a census, so name the tunnel then the riders.',
                'Now the tunnel: the adductor (Hunter’s) canal, from the triangle’s apex to the adductor hiatus.',
                'So the riders: the femoral artery and the femoral vein.',
                'Check the nerves: the saphenous nerve and the nerve to vastus medialis complete the four.',
                'Hence artery, vein, saphenous nerve, nerve to vastus medialis — 4 riders through the subsartorial tunnel.',
              ],
              answer: 'The adductor canal from triangle apex to adductor hiatus, carrying the artery, vein, saphenous nerve and nerve to vastus medialis.',
            },
            {
              q: 'Where is the saphenous opening, and what happens there?',
              solution: [
                'Setup: the opening has an address and an event.',
                'Now the address: the fossa ovalis in the fascia lata, 2.5 to 3 cm below and lateral to the pubic tubercle.',
                'So the event: the great saphenous vein dives through it to join the femoral vein — the saphenofemoral junction.',
                'Check the company: 5 named tributaries converge at the junction.',
                'Hence the vein dives 2.5 to 3 cm below-lateral the tubercle, joined by its 5 tributaries.',
              ],
              answer: 'The fossa ovalis, 2.5 to 3 cm below and lateral to the pubic tubercle — the saphenofemoral junction with its 5 tributaries.',
            },
            {
              q: 'Name the popliteal fossa’s four boundaries.',
              solution: [
                'Setup: the fossa is a diamond of 4, so take each side.',
                'Now the top two: biceps femoris superolaterally; semimembranosus with semitendinosus superomedially.',
                'So the bottom two: the lateral head of gastrocnemius inferolaterally; the medial head inferomedially.',
                'Check the diamond: two upper walls from the thigh, two lower from the calf.',
                'Hence biceps, the medial hamstrings, and both gastrocnemius heads close the diamond.',
              ],
              answer: 'Superolateral biceps femoris; superomedial semimembranosus and semitendinosus; inferolateral and inferomedial the lateral and medial gastrocnemius heads.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A registrar places a femoral venous line. From the triangle’s census, justify the needle’s target and direction.',
              solution: [
                'Setup: the line needs the vein, and the census names the vein’s address.',
                'Now the order: NAVEL lateral to medial — nerve, artery, vein, empty, lymph.',
                'So the target: the vein lies MEDIAL to the artery’s pulse.',
                'Check the direction: the needle enters below the inguinal ligament, medial of the felt pulse — inside the sheath’s intermediate compartment.',
                'Check the error it avoids: lateral of the pulse is the artery (and lateral still, the free nerve); the medial direction finds the vein first.',
                'Hence medial of the femoral pulse, below the ligament — the census as a technique.',
              ],
              answer: 'Enter medial to the femoral artery’s pulse — the vein’s NAVEL address, inside the sheath’s intermediate compartment.',
            },
            {
              q: 'Why does a knee dislocation threaten the popliteal artery specifically?',
              solution: [
                'Setup: the threat follows from the artery’s depth, so begin at the diamond.',
                'Now the depth: the popliteal artery is the fossa’s deepest content, lying directly on the femur’s popliteal surface.',
                'So the mechanics: the tibia dislocating relative to the femur stretches the fixed, bone-bound artery further than the mobile nerves and vein.',
                'Check the stack: the nerves are superficial and slack, the vein intermediate, the artery pinned — the same order prices each structure’s risk.',
                'Check the clinical echo: every knee dislocation exam repeats the pulse check because the artery’s tear is the limb-threatening injury.',
                'Hence depth is destiny: the bone-bound artery is the structure the dislocation pulls, which is why the pulse is the exam.',
              ],
              answer: 'The artery lies deepest on the bone — the dislocation stretches the pinned vessel while the slack nerves and vein tolerate it, so the pulse is the exam.',
              figures: [
                {
                  caption: 'Figure 8 (solution) · The popliteal diamond: nerve, vein, artery from back to front — the artery on the bone.',
                  svg: anat4DSol3({ aria: 'the popliteal diamond with boundaries labelled and contents ordered from superficial nerves through vein to the deep artery' }),
                },
              ],
            },
            {
              q: 'A patient with a femoral hernia presents with a tense irreducible lump. Explain the anatomy that makes this neck dangerous.',
              solution: [
                'Setup: the danger is the neck’s geometry, so name the ring.',
                'Now the route: the hernia descends through the femoral canal — the sheath’s medial compartment, about 1.25 cm long.',
                'So the neck: the femoral ring, bound by 4 rigid borders — inguinal ligament in front, pectineal ligament behind, lacunar ligament medially, the vein’s septum laterally.',
                'Check the mechanical price: a rigid ring cannot dilate, so the hernia’s content cannot be reduced gently and a strangulated loop cannot swell safely.',
                'Check the demographic echo: the wider female pelvis widens the ring — the same geometry, more often borrowed.',
                'Hence four rigid borders around a 1.25 cm neck: the anatomy that converts a lump into an emergency.',
              ],
              answer: 'The femoral ring’s four rigid borders around the 1.25 cm canal make the neck non-dilating — reduction is impossible and strangulation unforgiving.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the femoral nerve’s freedom from the sheath from the two routes into the thigh.',
              solution: [
                'Setup: two roads enter the thigh, so compare their coats.',
                'Now the vessels’ road: the external iliac artery and vein cross beneath the ligament as a bundled tube, and their investing fascia is drawn with them — that drawn fascia is the sheath.',
                'So the nerve’s road: the femoral nerve arises in psoas, emerges between iliacus and psoas, and descends in the muscular groove lateral of the vessels.',
                'Check the coat comparison: the vessels wear the fascia they dragged; the nerve never entered the funnel, so it wears only its own sheath.',
                'Check the compartment arithmetic: 3 rooms inside (artery, vein, canal), 1 free rider outside — NAVEL’s 5 names against the sheath’s 3.',
                'Hence the nerve is outside the sheath because it took the muscular road the vessels never shared.',
              ],
              answer: 'The sheath is the vessels’ dragged fascia; the nerve descended in the iliacus psoas groove and never entered the funnel — so it travels free.',
            },
            {
              q: 'Explain why the upper OUTER quadrant is the gluteal injection’s safe zone, deriving it from the sciatic’s geography.',
              solution: [
                'Setup: a safe zone is the complement of a danger zone, so map the nerve first.',
                'Now the nerve’s geography: the sciatic exits below piriformis and descends lower and medial across the buttock toward the tuberosity-trochanter midway line.',
                'So the danger zone: the lower medial quadrant — the nerve’s road and the vessels that accompany it.',
                'Check the safe complement: the upper outer quadrant lies above and lateral of piriformis’ shadow and the descending nerve — muscle only, no nerve road.',
                'Check the clinical rule: the injection that strays low and medial risks the largest nerve in the body — foot-drop and anaesthesia of the whole lower leg.',
                'Hence the upper outer quadrant is safe because the sciatic lives lower and medial — the injection law is the nerve’s map inverted.',
              ],
              answer: 'The sciatic exits below piriformis and runs lower and medial — so the upper outer quadrant avoids the nerve’s road entirely.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design the vascular examination of a cold leg, from the triangle to the fossa, naming the landmark and the census at each station.',
              solution: [
                'Setup: a cold leg is an arterial exam, and this lesson’s three addresses are the stations.',
                'Now station 1, the triangle: feel the femoral pulse at the mid inguinal point (NAVEL’s artery, lateral of the vein); absent here suspects an aortoiliac level above.',
                'So station 2, the canal: the artery is subsartorial and deep to sartorius — follow the femoral pulse down the medial thigh toward the adductor hiatus; tenderness over the canal is the hunterian canal’s own sign.',
                'Check station 3, the fossa: the popliteal pulse, felt with the knee relaxed, is the artery’s third address — the deepest content of the diamond.',
                'Check the completion: the foot’s pulses (dorsalis pedis, posterior tibial) finish the ladder, and the saphenous vein’s anterior-malleolus line is the cutdown if access is needed.',
                'Hence triangle, canal, fossa, foot: three addresses and one ladder, each station a landmark this lesson named.',
              ],
              answer: 'Examine the femoral pulse at the mid inguinal point, the subsartorial road to the hiatus, the popliteal pulse in the diamond, then the foot — the artery’s three addresses walked in order.',
            },
            {
              q: 'Reconcile the femoral triangle of this lesson with the hernia geography of lesson 4.1 into one operative map of the groin.',
              solution: [
                'Setup: the two lessons read the same region at different depths, so stack them.',
                'Now the surface reading (4.1): the hernia doors — ring lateral, Hesselbach medial, femoral below the ligament — decided by the inferior epigastrics above the ligament.',
                'So the deep reading (this lesson): NAVEL and the sheath — nerve outside, artery, vein, canal medial — the contents the doors deliver to.',
                'Check the union at the femoral door: the canal of 4.1 IS the sheath’s medial compartment of this lesson; the ring’s 4 borders are this lesson’s ring; the strangulation price is the same.',
                'Check the operative map: an inguinal repair walks the surface map; a femoral repair enters the sheath’s medial room; a vascular line or block reads NAVEL — one region, three procedures, one anatomy.',
                'Hence the groin is one map at two depths: doors above named by a referee, contents below named by NAVEL, and the canal the hinge between the lessons.',
              ],
              answer: 'One groin, two readings: the doors above (ring, triangle, femoral — refereed by the epigastrics) and the contents below (NAVEL and the sheath), joined at the femoral canal both lessons priced.',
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
          q: 'Reading the femoral triangle’s contents from LATERAL to MEDIAL gives:',
          options: [
            'vein, artery, nerve, canal, lymphatics',
            'artery, vein, nerve, lymphatics, canal',
            'nerve, vein, artery, canal, lymphatics',
            'nerve, artery, vein, empty space, lymphatics',
            'artery, nerve, vein, empty space, lymphatics',
          ],
          answer: 3,
          explain:
            'NAVEL reads lateral to medial: Nerve, Artery, Vein, Empty space (the canal), Lymphatics: option (d). Why each wrong option fails: (a) inverts the order, which would put the vein lateral of the pulse and ruin every femoral line; (b) swaps nerve and artery — the nerve never sits between the vessels; (c) buries the artery in the middle, the arrangement the groin does not show; (e) promotes the nerve between artery and vein, inside the sheath — the error the sheath’s census forbids. Only (d) matches the order every needle, block and incision reads.',
        },
        {
          q: 'The femoral nerve lies:',
          options: [
            'outside the femoral sheath, descending between iliacus and psoas',
            'inside the sheath, lateral to the artery',
            'inside the sheath, medial to the vein',
            'inside the adductor canal with the vessels',
            'within the femoral canal among the lymphatics',
          ],
          answer: 0,
          explain:
            'The femoral nerve descends in the groove between iliacus and psoas and enters the thigh OUTSIDE the sheath — the vessels’ dragged fascia never wrapped it: option (a). Why each wrong option fails: (b) to (c) place the nerve inside the sheath it never entered; (d) the adductor canal carries the saphenous NERVE, not the femoral trunk, and only distally; (e) the canal compartment holds fat and lymph, not the nerve. Only (a) matches the nerve’s muscular route — the reason femoral blocks stay outside the sheath.',
        },
        {
          q: 'The great saphenous vein passes:',
          options: [
            'posterior to the medial malleolus',
            'anterior to the medial malleolus',
            'posterior to the lateral malleolus',
            'through the popliteal fossa to the deep veins',
            'lateral to the fibula',
          ],
          answer: 1,
          explain:
            'The great saphenous vein crosses the ankle ANTERIOR to the medial malleolus — the fixed, bone-anchored position the emergency cutdown uses: option (b). Why each wrong option fails: (a) posterior to the medial malleolus is the posterior tibial artery’s territory, not the saphenous; (c) the small saphenous vein runs behind the lateral malleolus; (d) the great saphenous joins the femoral vein at the fossa ovalis, not in the popliteal fossa (that is the small saphenous); (e) the vein runs medial, never lateral along the fibula. Only (b) names the cutdown’s landmark.',
        },
        {
          q: 'The sciatic nerve exits the pelvis:',
          options: [
            'below piriformis through the greater sciatic foramen',
            'above piriformis through the greater sciatic foramen',
            'through the lesser sciatic foramen',
            'under the inguinal ligament with the femoral vessels',
            'through the obturator canal',
          ],
          answer: 0,
          explain:
            'The sciatic nerve — the body’s largest — exits through the greater sciatic foramen BELOW piriformis: option (a). Why each wrong option fails: (b) above piriformis exit the superior gluteal vessels and nerve; (c) the lesser foramen is the internal pudendal’s turn-around, not the sciatic’s exit; (d) the inguinal route is the femoral vessels’ road into the thigh; (e) the obturator canal carries the obturator nerve and vessels to the medial thigh. Only (a) matches the surface line midway between tuberosity and trochanter.',
        },
        {
          q: 'In the popliteal fossa, from the skin downward, the contents stack:',
          options: [
            'artery, vein, nerve',
            'vein, artery, nerve',
            'nerve, artery, vein',
            'vein, nerve, artery',
            'nerve, vein, artery',
          ],
          answer: 4,
          explain:
            'The fossa stacks its contents back to front: the nerve divisions most superficial, the vein in the middle, the popliteal ARTERY deepest on the bone: option (e). Why each wrong option fails: (a) to (b) promote the artery toward the surface — the arrangement no dissection shows; (c) swaps artery and vein — the vein is intermediate, the artery deepest; (d) buries the nerve, which is the most superficial rider. Only (e) prices the depth that makes knee dislocation an arterial emergency.',
        },
      ],
    },
  ],
}
