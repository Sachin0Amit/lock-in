import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 3.2 · The Pleural Recess and Its Consequences — seat 3-B
   Vivid palette + svg helpers, all prefixed anat3B (collision-safe).
   ================================================================ */

const anat3BPAL = {
  structure: '#16a34a', // structure strokes
  ink: '#166534', // primary text
  mid: '#65a30d', // mid text
  teal: '#0d9488', // teal captions/strokes
  tealInk: '#0f766e', // teal ink
  conn: '#d97706', // connectors/ticks
  accent: '#ea580c', // accent arrows/highlights
  warn: '#dc2626', // red warning
  tintA: '#fef3c7', // tinted panel fill A
  tintB: '#ffedd5', // tinted panel fill B
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids/faint links
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const anat3BFONT = 'system-ui, sans-serif'

function anat3BSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat3BFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat3BPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat3BTxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat3BPAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat3BLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat3BDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat3BArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat3BBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat3BFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 372
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'one sac, two layers, no airspace · the potential space', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // the parietal sac (rounded box) with the cervical dome on top
  p.push(anat3BBox(50, 118, 430, 210, anat3BPAL.white, anat3BPAL.structure, 2.4))
  p.push(`<path d="M150,118 Q260,62 370,118" fill="${anat3BPAL.white}" stroke="${anat3BPAL.structure}" stroke-width="2.4"/>`)
  p.push(anat3BTxt(260, 52, 'cervical cupula — the dome above the clavicle', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // the lung inside, wrapped in visceral pleura
  p.push(`<ellipse cx="230" cy="212" rx="128" ry="64" fill="${anat3BPAL.tintB}" stroke="${anat3BPAL.teal}" stroke-width="2"/>`)
  p.push(anat3BTxt(230, 204, 'the lung', { size: 12.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  p.push(anat3BTxt(230, 224, 'wrapped in the visceral pleura', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // parietal lining label just inside the sac wall
  p.push(anat3BTxt(265, 136, 'parietal pleura — lining the wall', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.structure }))
  // the potential-space arrow into the gap
  p.push(anat3BArrow(432, 268, 402, 236, anat3BPAL.accent, 2.2))
  p.push(anat3BTxt(472, 292, 'the potential space', { size: 11, anchor: 'end', bold: true, fill: anat3BPAL.accent }))
  // the 4 parts of the parietal pleura, as a legend column
  p.push(anat3BTxt(600, 104, 'the 4 parts of the parietal pleura', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  const parts = [
    { n: 'costal', d: 'the rib cage’s walls' },
    { n: 'diaphragmatic', d: 'the floor' },
    { n: 'mediastinal', d: 'the wall between the sacs' },
    { n: 'cervical cupula', d: 'the dome over the apex' },
  ]
  for (let i = 0; i < parts.length; i++) {
    const y = 118 + i * 52
    p.push(anat3BBox(502, y, 196, 40, anat3BPAL.white, anat3BPAL.conn, 1.6))
    p.push(anat3BDot(520, y + 14, 5, anat3BPAL.accent))
    p.push(anat3BTxt(532, y + 18, parts[i].n, { size: 11.5, anchor: 'start', bold: true, fill: anat3BPAL.ink }))
    p.push(anat3BTxt(600, y + 33, parts[i].d, { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  }
  // bottom ledger
  p.push(anat3BTxt(260, 350, 'two layers: visceral on the lung, parietal on the wall', { size: 11.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(260, 366, 'between them a thin serous film — wet glue, never air', { size: 11, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BFig2({ aria }: { aria: string }): string {
  const W = 720
  const H = 372
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'the surface-line ladder · pleura 8 · 10 · 12 vs lung 6 · 8 · 10', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  const panels = [
    { x: 40, head: 'midclavicular line', pleura: 8, lung: 6 },
    { x: 270, head: 'midaxillary line', pleura: 10, lung: 8 },
    { x: 500, head: 'scapular / vertebral line', pleura: 12, lung: 10 },
  ]
  for (const c of panels) {
    p.push(anat3BTxt(c.x + 90, 66, c.head, { size: 12, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
    // the 2-rib overlap band, shaded
    p.push(`<rect x="${c.x + 10}" y="122" width="160" height="74" fill="${anat3BPAL.tintB}"/>`)
    // pleural reflection bar (higher)
    p.push(anat3BBox(c.x + 10, 100, 160, 22, anat3BPAL.tintA, anat3BPAL.conn, 2))
    p.push(anat3BTxt(c.x + 90, 115, `pleura · rib ${c.pleura}`, { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
    // lung border bar (2 ribs lower)
    p.push(anat3BBox(c.x + 10, 196, 160, 22, anat3BPAL.white, anat3BPAL.structure, 2))
    p.push(anat3BTxt(c.x + 90, 211, `lung · rib ${c.lung}`, { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
    // band labels
    p.push(anat3BTxt(c.x + 90, 154, 'the 2-rib overlap', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
    p.push(anat3BTxt(c.x + 90, 172, 'the recess reserve', { size: 10, anchor: 'middle', fill: anat3BPAL.accent }))
    // the arithmetic, with the true minus
    p.push(anat3BTxt(c.x + 90, 244, `${c.pleura} − ${c.lung} = 2`, { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  }
  p.push(anat3BTxt(360, 288, 'counted aloud: pleura 8 · 10 · 12 and lung 6 · 8 · 10, read down the same three vertical lines', { size: 12, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(360, 312, 'below the lung’s inferior border the sac keeps 2 spare rib spaces at every vertical line', { size: 11.5, anchor: 'middle', fill: anat3BPAL.mid }))
  p.push(anat3BTxt(360, 338, 'that constant band is the costodiaphragmatic recess — and it deepens on inspiration', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(360, 360, 'the oblique fissure reaches the 6th rib at the midclavicular line; the horizontal fissure follows the 4th costal cartilage', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BFig3({ aria }: { aria: string }): string {
  const W = 720
  const H = 344
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'the costodiaphragmatic recess · quiet expiration vs deep inspiration', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // left panel — quiet expiration: dome high, recess thin
  p.push(anat3BBox(50, 76, 270, 178, anat3BPAL.white, anat3BPAL.structure, 2))
  p.push(anat3BTxt(185, 66, 'quiet expiration', { size: 12, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  p.push(`<path d="M70,172 Q185,128 300,172 L300,192 Q185,152 70,192 Z" fill="${anat3BPAL.tintA}" stroke="none"/>`)
  p.push(`<path d="M70,172 Q185,128 300,172" fill="none" stroke="${anat3BPAL.teal}" stroke-width="2.2"/>`)
  p.push(`<path d="M70,192 Q185,152 300,192" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BTxt(185, 166, 'recess, thin', { size: 10, anchor: 'middle', fill: anat3BPAL.accent }))
  p.push(anat3BTxt(185, 214, 'the diaphragm’s dome sits high', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  p.push(anat3BTxt(185, 240, 'the lung’s border follows just above it', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  // right panel — deep inspiration: dome descends, recess deepens
  p.push(anat3BBox(400, 76, 270, 178, anat3BPAL.white, anat3BPAL.structure, 2))
  p.push(anat3BTxt(535, 66, 'deep inspiration', { size: 12, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  p.push(`<path d="M420,168 Q535,116 650,168 L650,240 Q535,208 420,240 Z" fill="${anat3BPAL.tintA}" stroke="none"/>`)
  p.push(`<path d="M420,168 Q535,116 650,168" fill="none" stroke="${anat3BPAL.teal}" stroke-width="2.2"/>`)
  p.push(`<path d="M420,240 Q535,208 650,240" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BTxt(535, 190, 'recess, deep', { size: 10.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(535, 272, 'the dome descends and flattens', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  // the deepening arrow between the panels
  p.push(anat3BArrow(332, 160, 392, 160, anat3BPAL.accent, 2.2))
  p.push(anat3BTxt(362, 148, 'it deepens', { size: 10.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  // shared ledger
  p.push(anat3BTxt(360, 288, 'the parietal line is nailed to the wall; the lung’s border follows, but never fills — inspiration spends the reserve', { size: 11.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(360, 310, 'this is why fluid pools here first, and why the safe tap aims here', { size: 11.5, anchor: 'middle', fill: anat3BPAL.accent }))
  p.push(anat3BTxt(360, 332, 'teal = the lung’s inferior border · orange = the diaphragmatic floor of the sac', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BFig4({ aria }: { aria: string }): string {
  const W = 720
  const H = 432
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'one cavity, six priced consequences', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // the centre node
  p.push(anat3BDot(360, 216, 54, anat3BPAL.tintA, anat3BPAL.conn))
  p.push(anat3BTxt(360, 208, 'the pleural', { size: 12.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  p.push(anat3BTxt(360, 226, 'cavity', { size: 12.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  p.push(anat3BTxt(360, 244, 'a potential space', { size: 9.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // the six consequence panels
  const cons = [
    { x: 30, y: 70, n: 'pneumothorax', d1: 'air enters the sac;', d2: 'the lung falls away', warn: false },
    { x: 30, y: 185, n: 'tension pneumothorax', d1: 'each breath pumps air in —', d2: 'the mediastinum shifts AWAY', warn: true },
    { x: 30, y: 300, n: 'pleural effusion', d1: 'fluid gathers;', d2: 'the costophrenic angle blunts first', warn: false },
    { x: 480, y: 70, n: 'haemothorax', d1: 'blood fills the sac', d2: 'after injury', warn: false },
    { x: 480, y: 185, n: 'empyema', d1: 'pus in the sac;', d2: 'the sac must be drained', warn: false },
    { x: 480, y: 300, n: 'pleurisy', d1: 'inflamed pleura — sharp,', d2: 'localised, breath-tied pain', warn: false },
  ]
  for (const c of cons) {
    p.push(anat3BBox(c.x, c.y, 210, 100, anat3BPAL.white, c.warn ? anat3BPAL.warn : anat3BPAL.structure, c.warn ? 2.4 : 2))
    p.push(anat3BTxt(c.x + 105, c.y + 26, c.n, { size: 12, anchor: 'middle', bold: true, fill: c.warn ? anat3BPAL.warn : anat3BPAL.ink }))
    p.push(anat3BTxt(c.x + 105, c.y + 50, c.d1, { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
    p.push(anat3BTxt(c.x + 105, c.y + 68, c.d2, { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  }
  // fan arrows from the centre
  p.push(anat3BArrow(308, 194, 248, 122, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(304, 222, 248, 234, anat3BPAL.warn, 2.2))
  p.push(anat3BArrow(308, 240, 248, 348, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(412, 194, 472, 122, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(416, 222, 472, 234, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(412, 240, 472, 348, anat3BPAL.conn, 1.8))
  // the tension shift, arrowed AWAY inside its own panel
  p.push(anat3BArrow(48, 266, 96, 266, anat3BPAL.warn, 2))
  p.push(anat3BTxt(102, 270, 'pushed AWAY', { size: 10, anchor: 'start', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(360, 416, 'every consequence is the same honesty priced six ways: the sac holds film — not air, not blood, not pus', { size: 11.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  return anat3BSvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat3BSol1({ aria }: { aria: string }): string {
  const W = 560
  const H = 282
  const p: string[] = []
  p.push(anat3BTxt(280, 24, 'the safe tap · the needle meets the rib’s upper edge', { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // skin line
  p.push(anat3BLine(50, 46, 490, 46, anat3BPAL.grid, 1.6))
  p.push(anat3BTxt(486, 40, 'skin and soft tissue', { size: 10, anchor: 'end', fill: anat3BPAL.mid }))
  // the rib above, with the VAN bundle on its LOWER border
  p.push(anat3BBox(50, 66, 440, 26, anat3BPAL.tintA, anat3BPAL.conn, 1.8))
  p.push(anat3BTxt(478, 84, 'the rib above', { size: 10.5, anchor: 'end', fill: anat3BPAL.ink }))
  p.push(anat3BDot(170, 98, 4, anat3BPAL.warn))
  p.push(anat3BDot(200, 98, 4, anat3BPAL.warn))
  p.push(anat3BDot(230, 98, 4, anat3BPAL.warn))
  p.push(anat3BTxt(170, 114, 'V', { size: 10, anchor: 'middle', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(200, 114, 'A', { size: 10, anchor: 'middle', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(230, 114, 'N', { size: 10, anchor: 'middle', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(250, 114, 'the VAN bundle rides the rib’s lower border — lesson 3.1', { size: 10, anchor: 'start', fill: anat3BPAL.warn }))
  // the fluid line
  p.push(anat3BLine(50, 134, 490, 134, anat3BPAL.sep, 1.8, '6 4'))
  p.push(anat3BTxt(486, 148, 'the fluid line — tap below it', { size: 10, anchor: 'end', fill: anat3BPAL.tealInk }))
  // the rib below
  p.push(anat3BBox(50, 164, 440, 26, anat3BPAL.tintA, anat3BPAL.conn, 1.8))
  p.push(anat3BTxt(478, 182, 'the rib below', { size: 10.5, anchor: 'end', fill: anat3BPAL.ink }))
  // the needle, stopping just above the lower rib’s upper edge
  p.push(anat3BArrow(430, 246, 344, 152, anat3BPAL.accent, 2.4))
  p.push(anat3BTxt(280, 240, 'enter just ABOVE the lower rib’s upper edge', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(280, 258, 'never across the lower border of the rib above — VAN waits there', { size: 10.5, anchor: 'middle', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(280, 276, 'the safe corridor is the space’s floor, below the fluid line', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BSol2({ aria }: { aria: string }): string {
  const W = 560
  const H = 272
  const p: string[] = []
  p.push(anat3BTxt(280, 24, 'the effusion blunts the costophrenic angle first', { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // left panel — the sharp, clear angle
  p.push(anat3BTxt(160, 56, 'sharp angle — clear sac', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  p.push(anat3BLine(60, 66, 60, 214, anat3BPAL.structure, 2.4))
  p.push(`<path d="M60,196 Q160,146 260,196" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BDot(74, 191, 4.5, anat3BPAL.teal))
  p.push(anat3BTxt(112, 204, 'sharp corner', { size: 10, anchor: 'start', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(160, 232, 'the wall meets the dome in a point', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  // right panel — the blunted angle under fluid
  p.push(anat3BTxt(400, 56, 'blunted angle — fluid below', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BLine(300, 66, 300, 214, anat3BPAL.structure, 2.4))
  p.push(`<path d="M300,188 L300,214 L500,214 L500,192 Q400,162 300,188 Z" fill="${anat3BPAL.tintA}" stroke="none"/>`)
  p.push(`<path d="M300,188 Q400,162 500,192" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BTxt(400, 198, 'fluid', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(430, 150, 'the corner is lost', { size: 10, anchor: 'middle', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(400, 232, 'fluid climbs the wall as a meniscus', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  // shared ledger
  p.push(anat3BTxt(280, 250, 'the earliest fluid hides in the 2-rib overlap — the same recess the breath uses as its reserve', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(280, 266, 'read the angles first: the costophrenic angle blunts before any line looks high', { size: 10.5, anchor: 'middle', fill: anat3BPAL.accent }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BSol3({ aria }: { aria: string }): string {
  const W = 560
  const H = 284
  const p: string[] = []
  p.push(anat3BTxt(280, 24, 'the cupula risk panel · the dome clears the clavicle', { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // the cupula dome above the clavicle
  p.push(`<path d="M140,170 Q240,58 340,170 Z" fill="${anat3BPAL.tintB}" stroke="${anat3BPAL.accent}" stroke-width="2.4"/>`)
  p.push(anat3BTxt(240, 138, 'the cervical cupula', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(240, 156, 'the sac’s dome', { size: 10, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // clavicle
  p.push(anat3BBox(70, 170, 340, 18, anat3BPAL.white, anat3BPAL.structure, 2))
  p.push(anat3BTxt(240, 183, 'clavicle', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // first rib
  p.push(anat3BBox(110, 206, 260, 14, anat3BPAL.white, anat3BPAL.teal, 1.8))
  p.push(anat3BTxt(240, 217, 'first rib', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // the warning call-out
  p.push(anat3BArrow(442, 92, 312, 112, anat3BPAL.warn, 2))
  p.push(anat3BTxt(548, 88, 'a neck wound above the clavicle', { size: 10.5, anchor: 'end', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(548, 104, 'can open the sac', { size: 10.5, anchor: 'end', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(280, 250, 'the dome clears both the clavicle and the first rib — the neck-injury risk zone', { size: 11, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(280, 268, 'needles and blades that cross this line enter the sac from the neck side', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

/* ================================================================
   THE LESSON — sections staged heading by heading
   ================================================================ */

export const lessonAnat302: Lesson = {
  id: 'anat-the-pleural-recess-and-its-consequences',
  number: '3.2',
  title: 'The Pleural Recess and Its Consequences',
  concepts: [
    'pleural cavity',
    'costodiaphragmatic recess',
    'costomediastinal recess',
    'pleural surface lines',
    'pneumothorax',
    'pleural effusion',
  ],
  objectives: [
    'State the two pleural layers and say why the pleural cavity is a potential space, not an airspace.',
    'Name the 4 parts of the parietal pleura and the 3 crossings of each inferior line.',
    'Count the 2-rib overlap at every vertical line and price it as the costodiaphragmatic recess.',
    'Use the innervation honesty to localise pleural pain and to place a safe tap just above the rib’s upper edge.',
    'Avoid the consequence traps: the tension shift AWAY, the blunted angle first, and the cupula above the clavicle.',
  ],
  prerequisites: ['anat-the-wall-and-the-intercostal-plane'],
  blocks: [
    { kind: 'heading', text: 'The glue-and-water honesty: two wet layers, one potential space' },
    {
      kind: 'para',
      text:
        'Lesson 3.1 built the wall: the ribs, the intercostal planes, and the VAN law that governs everything travelling between them. This lesson does the obvious next thing — it looks at what the wall encloses — and immediately meets a claim that sounds too small to matter: the lung does not sit in a bag of air. It sits in a bag of fluid, and the bag is vanishingly thin. The lung’s surface is covered by one slippery sheet, the visceral pleura; the wall’s inner face is lined by a second slippery sheet, the parietal pleura; and the two sheets lie pressed against each other with nothing between them but a thin film of serous fluid. Count the layers aloud, because the count is the anatomy: exactly 2 — visceral on the lung, parietal on the wall.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the pleural cavity',
      text:
        'The pleural cavity is the potential space between the visceral pleura (on the lung) and the parietal pleura (on the wall). In health it is not a cavity at all but a thin serous film that couples the lung to the wall so the two can slide on each other; it contains no air. Disease can convert the potential space into a real one — with air, fluid, blood or pus — and every one of those conversions is one of this lesson’s priced consequences.',
    },
    {
      kind: 'para',
      text:
        'The glue-and-water honesty is the physics that makes the whole arrangement work. The film of serous fluid behaves like a layer of water between two panes of glass: the panes slide easily, yet they are enormously hard to pull apart. That dual property — cheap sliding, expensive separation — is exactly what breathing needs. The lung has no muscle of its own; it can only follow the wall. When the diaphragm descends and the ribs swing up, the parietal sheet is carried with them, and the wet coupling drags the visceral sheet — the lung itself — after it. The sac slides because it is wet, and the lung breathes because the sac is sealed. Break the seal, and the coupling is gone: air rushes into the potential space, the lung falls away from the wall, and you have named your first consequence, the pneumothorax, before the register is even opened.',
    },
    {
      kind: 'para',
      text:
        'Why call it a potential space rather than a cavity? Because in health there is no space to point at: the two sheets are apposed, lubricated, and functionally continuous. The space is a promise, not a room — a room that stands ready to open, and that opens only under disease. This is why every later question in the lesson is a question about what can enter the room: air, fluid, blood, pus, or nothing but inflammation. The register is short, and it is worth previewing here so the anatomy never feels decorative: pneumothorax, tension pneumothorax, pleural effusion, empyema, haemothorax and pleurisy — six priced outcomes of one thin film. Figure 1 draws the sac and its two layers, with the 4 parts of the parietal sheet named around it.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The two pleural layers and the potential space between them: the lung wrapped in visceral pleura inside the parietal sac, whose 4 parts — costal, diaphragmatic, mediastinal and the cervical cupula — line the wall around it.',
      svg: anat3BFig1({ aria: 'a sac diagram with the lung wrapped in visceral pleura inside the parietal sac, a cervical dome above, and a legend column naming the 4 parts of the parietal pleura' }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'pleural cavity', def: 'The potential space between the visceral and parietal pleurae, holding a thin serous film and no air; it becomes a real cavity only under disease.' },
        { term: 'visceral pleura', def: 'The sheet covering the lung itself, continuous with the parietal sheet around the hilum; it feels nothing locally.' },
        { term: 'parietal pleura', def: 'The sheet lining the wall of the chest from within — costal, diaphragmatic, mediastinal and cervical (cupula) — somatic and pain-sensitive.' },
        { term: 'costal pleura', def: 'The parietal part lining the ribs and intercostal spaces, the largest of the 4 parts, supplied by the intercostal nerves.' },
        { term: 'mediastinal pleura', def: 'The parietal part facing the mediastinum, the wall between the two pleural sacs — the sheet this chapter’s next lesson maps.' },
        { term: 'cervical cupula', def: 'The dome of parietal pleura over the lung’s apex, rising above the clavicle and the first rib — the neck-injury risk zone.' },
      ],
    },
    { kind: 'heading', text: 'The 4 parts of the parietal pleura' },
    {
      kind: 'para',
      text:
        'A sheet that lines a wall takes its name from the wall it lines, and the chest wall has exactly 4 named regions. The costal pleura lines the ribs and intercostal spaces — the largest part, the one a tap or a chest drain crosses. The diaphragmatic pleura lines the floor, the dome of the diaphragm, and it is the floor that the recesses of this lesson are built against. The mediastinal pleura faces the mediastinum, the thick middle wall between the two pleural sacs; it is the least mobile and the most map-worthy, because the heart and great vessels sit immediately behind it. The cervical pleura rises above the first rib as the cupula, a dome of membrane that climbs into the root of the neck. Count them aloud: costal, diaphragmatic, mediastinal, cervical cupula — exactly 4 parts, and every clinical question about "the parietal pleura" is answered by first asking which of the 4 the question is touching.',
    },
    {
      kind: 'para',
      text:
        'Two of the 4 earn a second sentence each. The cupula is the only part of the sac that leaves the thorax: it rises above the clavicle and above the first rib, which means a wound, an injection or a nerve block placed at the root of the neck is operating directly over the sealed sac. That is the neck-injury risk zone, and the safe-tap and safe-block literature prices it every time: the dome is where a sealed space and an exposed skin surface stand closer together than anywhere else in the body. The mediastinal pleura, meanwhile, is the door to the rest of the chapter: it is the lateral face of the mediastinum, and lesson 3.3 will walk that middle compartment and hand you the map the two sacs share. When this lesson says "the sac is sealed", the mediastinal sheet is one of the four walls doing the sealing.',
    },
    {
      kind: 'para',
      text:
        'The visceral sheet has a different constitution from all 4 parietal parts, and the difference is not structural but sensory. The visceral pleura is continuous with the lung and shares the lung’s quietness: it feels nothing locally. The parietal sheet, lining a somatic wall, is wired like skin — and that asymmetry, quiet lung and loud wall, is the single most clinically useful sentence in this lesson. It will be priced properly in the innervation section below, but plant it now, because it decides where pain points and where a patient’s finger lands when pleurisy strikes.',
    },
    { kind: 'heading', text: 'The surface-line ladder: where the sac and the lung diverge' },
    {
      kind: 'para',
      text:
        'Now put numbers on the sac and on the lung, because the divergence between them is the lesson’s engine. The parietal pleura’s inferior reflection is nailed to the wall, so it can be drawn on the chest as a fixed line, and the teaching convention reads it down three vertical lines: it crosses the midclavicular line at rib 8, the midaxillary line at rib 10, and the scapular (vertebral) line at rib 12 — 3 crossings. The lung’s inferior border is not nailed to anything; it rides above the sac’s floor, and it crosses the same three lines higher up: rib 6 at the midclavicular line, rib 8 at the midaxillary line, and rib 10 at the scapular line — again 3 crossings. Counted aloud, the two ladders make 6 crossings, and the examiners ask for them as a draw-and-label because a drawn ladder cannot hide an error.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The surface-line ladder: the pleural reflection crosses rib 8, 10 and 12 down the midclavicular, midaxillary and scapular lines while the lung crosses rib 6, 8 and 10, leaving a constant 2-rib overlap at every vertical line.',
      svg: anat3BFig2({ aria: 'three panels comparing pleural and lung inferior lines, with pleura at ribs 8, 10 and 12 sitting two rib spaces below the lung at ribs 6, 8 and 10, and the overlap shaded in each panel' }),
    },
    {
      kind: 'para',
      text:
        'Set the two ladders side by side and the arithmetic announces itself. At the midclavicular line, 8 − 6 = 2; at the midaxillary line, 10 − 8 = 2; at the scapular line, 12 − 10 = 2. The overlap is not an accident of one line but a constant: at every vertical line, the sac continues 2 rib spaces below where the lung stops. That band is spare wall — sac with nothing filling it, wall where the lung has withdrawn. The teaching convention draws it, names it, and prices it in one sentence: below the lung’s inferior border, the costal and diaphragmatic pleurae continue as the costodiaphragmatic recess, a reserve the breath spends. Table 1 sets the whole ladder in one view, and the numbers are the census: copy them exactly, never round them, and never let a revision note carry a different pair.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The surface-line ladder read down three vertical lines: pleural reflection, lung’s inferior border, and the constant overlap.',
      head: ['Vertical line', 'Pleural reflection crosses', 'Lung’s inferior border crosses', 'Overlap below the lung'],
      rows: [
        ['midclavicular', 'rib 8', 'rib 6', '2 rib spaces'],
        ['midaxillary', 'rib 10', 'rib 8', '2 rib spaces'],
        ['scapular / vertebral', 'rib 12', 'rib 10', '2 rib spaces'],
      ],
    },
    {
      kind: 'para',
      text:
        'The ladder also carries the fissures, because a surface line is only useful if you know which lung it borders. The oblique fissure runs down and forward to reach the 6th rib at the midclavicular line, dividing the lung so that its lower lobe keeps clear of the upper ladder crossings. The horizontal fissure follows the 4th costal cartilage to the right sternal border, and it exists only on the right, flooring the right middle lobe. Neither fissure is a pleural line — they are lines on the lung — but the three numbers attach to the same surface-reading habit: 6 at the midclavicular for the oblique, 4 for the horizontal cartilage, and the 8 · 10 · 12 ladder for the sac. A film or a dissection read this way locates fluid, collapse and the recess at the same time, and the next section explains why the recess is where the film looks first.',
    },
    { kind: 'heading', text: 'The costodiaphragmatic recess: the reserve the breath spends' },
    {
      kind: 'para',
      text:
        'Follow the ladder to its lowest corner and you arrive at the deepest part of the whole sac. Where the costal pleura turns to become the diaphragmatic pleura, the two sheets form a narrow gutter that runs around the lung’s lower edge, and that gutter is the costodiaphragmatic recess — the 2-rib overlap made into a named place. It is the largest of the recesses, it sits below the lung’s inferior border, and it exists for one purpose: reserve. The lung cannot fill it at rest, and cannot empty it into usefulness all at once either; the recess is the allowance the breath spends, the space that lets the lung expand further than the wall at first suggests. Price it the way the chapter prices everything: without a reserve, the deepest breath would be a collision.',
    },
    {
      kind: 'para',
      text:
        'The recess is not a fixed depth, and the change is the second census of this section. At quiet expiration the diaphragm’s dome sits high, the lung’s inferior border rides just above it, and the recess is a thin slit. At deep inspiration the dome descends and flattens, the lung’s border follows — but it cannot follow all the way, because the sac’s floor descends faster than the lung can fill — and the recess deepens. That is the pinned law and it is worth a full sentence in your notes: the costodiaphragmatic recess deepens on inspiration. Figure 3 draws the two states side by side, and the derivation below shows that the deepening is not an observation but an argument — it follows from what the parietal sheet is nailed to and what the visceral sheet is coupled to.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The costodiaphragmatic recess at quiet expiration (the dome high, the recess a thin slit) versus deep inspiration (the dome descended and flattened, the recess deepened): the lung’s border follows but never fills.',
      svg: anat3BFig3({ aria: 'two panels of the lung base and diaphragm, the quiet expiration panel showing a thin recess and the deep inspiration panel showing the recess deepened under the lung border' }),
    },
    {
      kind: 'derivation',
      title: 'Why the recess must deepen on inspiration',
      statement:
        'The deepening is derived, not memorised: three fixed facts — a nailed parietal floor, a coupled lung, and a floor that descends faster than the lung can fill — force the outcome.',
      steps: [
        { label: 'Fix the wall line', explanation: 'The parietal pleura is nailed to the wall and floor it lines: at the scapular line its reflection stays at rib 12 whatever the breath is doing.' },
        { label: 'Couple the lung', explanation: 'The lung carries the visceral pleura, and the visceral sheet is wet-coupled to the parietal film, so the lung’s inferior border is dragged toward the descending floor.' },
        { label: 'Descend the floor', explanation: 'In deep inspiration the diaphragm’s dome descends and flattens, and the sac’s diaphragmatic floor — the recess’s bed — descends with it.' },
        { label: 'Compare the speeds', explanation: 'The floor descends faster than the lung’s border can expand into the corner, so the lung never fully occupies the widened gutter.' },
        { label: 'Read the gap', explanation: 'A fixed wall above, a descended floor below, and a lung border caught between them: the gap — the recess — is deeper than it was at rest.' },
      ],
      result: 'The recess deepens on inspiration by construction: wall fixed, floor descending, lung following but never filling.',
    },
    {
      kind: 'formula',
      name: 'The recess-depth rule',
      latex: 'pleura 8, 10, 12 − lung 6, 8, 10 = 2 at every vertical line',
      note: 'The 2-rib overlap below the lung at the midclavicular, midaxillary and scapular lines is the costodiaphragmatic recess; it deepens on inspiration.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The reserve explains the film',
      text:
        'Every imaging habit in this lesson is the reserve read backwards. Fluid is heavier than air, so an effusion sinks into the deepest part of the sac first — the costodiaphragmatic recess — and the earliest visible sign is the costophrenic angle blunting, the sharp corner of the recess filling in. The same logic orders the safe tap: aim at the recess where the fluid is and where the lung has withdrawn 2 rib spaces clear. The reserve the breath spends is also the pool the fluid fills first; the two facts are one anatomy.',
    },
    {
      kind: 'para',
      text:
        'The sac has a second named recess, and it pays less but appears constantly. Where the costal pleura turns medially to become the mediastinal pleura, alongside the heart, the sheets form the costomediastinal recess — a narrower gutter than its diaphragmatic partner, shallower on the right where the heart hugs the sternum and deeper on the left, beside the cardiac notch, where the heart’s edge steps away from the wall. The asymmetry is the lung’s own doing: the left lung’s cardiac notch displaces its anterior border, leaving the left costomediastinal recess deeper and emptier than the right. In routine films and routine taps the costomediastinal recess stars rarely, but in the viva the asymmetric depths are a favourite one-liner: name the recess, name the side, name the notch that caused it.',
    },
    { kind: 'heading', text: 'The innervation honesty: who feels what' },
    {
      kind: 'para',
      text:
        'The two layers of the pleura do not share a sensory supply, and the difference organises everything a patient reports. The parietal pleura is somatic: its costal part reports through the intercostal nerves, its diaphragmatic periphery through the intercostals too, and its central diaphragmatic part and the cupula report through the phrenic nerve — 2 named carriers, intercostal and phrenic. Somatic means the pain behaves like skin pain: sharp, precisely localised, and pointed straight at the wall. A patient with an inflamed parietal sheet can put one finger on the spot, the pain is breath-tied because the sheets rub with each breath, and when the central diaphragmatic pleura is the offender the phrenic route refers the sensation to the shoulder tip — the referral that ties a lung-base disease to a neck-level dermatome and confuses nobody who remembers which sheet carries which wire.',
    },
    {
      kind: 'para',
      text:
        'The visceral pleura is the quiet half. Wired with the lung, it feels nothing locally — no sharp pain, no one-finger localisation, no breath-tied stabbing from the lung’s own covering. This asymmetry is the diagnostic engine of pleurisy: the inflamed, painful surface in pleurisy is the parietal sheet, rubbing against its partner with every breath, and the visceral layer’s silence is why the pain can be so precisely placed. The honesty has a surgical echo too: the lung and its covering can be handled without local pain, while the wall’s lining cannot be touched without the patient knowing exactly where — which is why pleural procedures are planned against the parietal sheet’s geography and not the visceral one.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The silent layer and the loud wall',
      text:
        'The classic trap is attributing pleuritic pain to the visceral pleura — "the lung hurts" — and then localising the disease wrongly. The visceral pleura feels nothing locally; the sharp, one-finger, breath-tied pain of pleurisy is the parietal sheet reporting through the intercostal and phrenic nerves. Another variant blames the lung itself: lung tissue is no more responsible for pleuritic pain than its covering is. Repair the sentence: the wall’s lining hurts, the lung’s lining does not — and check every pain-localisation stem against that rule.',
    },
    { kind: 'heading', text: 'The consequence register: 6 priced outcomes' },
    {
      kind: 'para',
      text:
        'Open the register now, and count it aloud, because the register has exactly 6 entries and every one is the potential space opened by something that should not be there. Entry 1, pneumothorax: air enters the sac, the coupling is broken, and the lung falls away from the wall — the glue-and-water honesty failing on the spot. Entry 2, tension pneumothorax: the breach behaves as a one-way valve, so every breath pumps more air in and none out; pressure climbs, the lung is crushed, and the mediastinum is pushed AWAY from the affected side toward the other chest — the shift is the signature, and it is away, never toward. Entry 3, pleural effusion: fluid gathers in the potential space and pools where gravity and geometry send it — the costodiaphragmatic recess — so the costophrenic angle blunts first, before any line on the film looks high.',
    },
    {
      kind: 'para',
      text:
        'The register closes with three entries the same logic prices. Entry 4, empyema: the fluid is pus, an infected pleural collection that behaves less like a lubricant and more like an abscess — the sac must be drained, not merely watched. Entry 5, haemothorax: blood fills the sac, usually after trauma, and it shares the effusion’s gravity and the recess’s address. Entry 6, pleurisy: nothing fills the space at all, but inflammation coats the sheets so that every breath rubs them together — sharp, localised, breath-tied pain, the parietal sheet announcing itself. Figure 4 fans the 6 around the single cavity they share, and Table 2 sets them in rows: entity, what fills the space, and the signature each one prints.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The consequence fan: six priced outcomes around one pleural cavity — pneumothorax, tension pneumothorax with the mediastinum shifted AWAY, pleural effusion, empyema, haemothorax and pleurisy.',
      svg: anat3BFig4({ aria: 'a central pleural cavity node with arrows fanning to six consequence panels naming pneumothorax, tension pneumothorax, pleural effusion, haemothorax, empyema and pleurisy, with the tension panel marked in warning red' }),
    },
    {
      kind: 'para',
      text:
        'Read the register as one mechanism rather than six facts, and it cannot be corrupted. The potential space holds a thin film; each consequence is the film plus one contaminant — air (pneumothorax), trapped pressurised air (tension), transudate or exudate (effusion), pus (empyema), blood (haemothorax), or inflammation alone (pleurisy). The physical properties of the contaminant then dictate the sign: air breaks the coupling, pressure moves the mediastinum away, fluid sinks to the recess and blunts the angle, blood follows the fluid rules, pus demands drainage, and inflammation hurts without filling. Examiners rarely print the word "register"; they print a stem about a shifted trachea or a blunted angle or a breath-tied stab, and the register converts the stem back to its contaminant in one step.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The consequence register: what enters the potential space, and the signature it prints.',
      head: ['Consequence', 'What fills the potential space', 'Signature'],
      rows: [
        ['pneumothorax', 'air, entering through a breach', 'the coupling breaks; the lung falls away from the wall'],
        ['tension pneumothorax', 'air, pumped in by a one-way valve', 'pressure climbs; the mediastinum shifts AWAY from the affected side'],
        ['pleural effusion', 'fluid, pooling by gravity', 'the costophrenic angle blunts first, in the recess'],
        ['empyema', 'pus, an infected collection', 'behaves like an abscess; the sac must be drained'],
        ['haemothorax', 'blood, usually after trauma', 'fluid rules and fluid address — the recess — plus blood-loss signs'],
        ['pleurisy', 'nothing but inflammation', 'sharp, localised, breath-tied pain from the parietal sheet'],
      ],
    },
    {
      kind: 'para',
      text:
        'The tension entry deserves its own paragraph because it is the one where minutes matter. A one-way valve — a flap of tissue, a ball-valve fragment, a laceration that closes on inspiration and opens on expiration — converts the pleural cavity into a pump: each breath adds air, the sac’s pressure climbs beyond atmospheric, and the rising pressure performs two displacements at once. It collapses the lung on the affected side, and it pushes the mobile middle ground — the mediastinum, the heart, the trachea — AWAY, toward the healthy side. That shift is the examination sign and the clinical alarm: a trachea or cardiac impulse displaced away from a chest full of air says tension, and the response is decompression, not imaging. Away is the direction; toward would be a different disease and a wrong answer.',
    },
    { kind: 'heading', text: 'The safe tap and the exam corner' },
    {
      kind: 'para',
      text:
        'The lesson’s last application is the procedure the whole anatomy was built to serve: the pleural tap. The law has 3 clauses, each bought with a fact already counted. Clause 1, the address: tap at the posterior or midaxillary line, in the region of the recess, where the fluid pools and the lung has withdrawn. Clause 2, the needle’s corridor: pass it just above the upper edge of the rib below — never near the lower border of the rib above — because the VAN bundle of lesson 3.1 rides the costal groove of the rib above, and the groove’s vessels and nerve sit exactly where a careless needle would cross. Clause 3, the depth: stay below the fluid line, so the needle meets fluid, not lung. Three clauses, three pinned facts: the address from the ladder, the corridor from the VAN law, the depth from the fluid’s own gravity.',
    },
    {
      kind: 'example',
      title: 'Worked example — placing a safe pleural tap',
      steps: [
        'Read the film first and find the fluid: the costophrenic angle is blunted, so the effusion sits in the costodiaphragmatic recess — the 2-rib overlap below the lung’s inferior border.',
        'Choose the address by the ladder: the midaxillary line, where the pleural reflection crosses at rib 10 and the lung border at rib 8 — the needle has 2 rib spaces of sac below the lung to work in.',
        'Apply the VAN law of lesson 3.1 to the corridor: the bundle rides the lower border of the rib above, so the needle enters just above the upper edge of the rib below.',
        'Check the depth against the fluid line: the needle stays below the level the film shows, so the first thing the tip meets is fluid, not lung.',
        'Assemble the three clauses: posterior or midaxillary address, just above the lower rib’s upper edge, below the fluid line — the safe tap is the three facts of this lesson, recited in order.',
      ],
      answer: 'The safe tap: posterior or midaxillary line, needle just above the rib’s upper edge, below the fluid line.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame this lesson as a short, honest set of stems: a draw-and-label on the ladder (pleura 8 · 10 · 12 against lung 6 · 8 · 10), a single-best-answer on which recess deepens on inspiration or which lies deeper on the left, a pain-localisation stem that turns on the parietal-versus-visceral honesty, a tension pneumothorax stem whose answer is the shift AWAY, and a procedure stem asking where a needle crosses the wall. No paper is cited here and none is needed — the register is the framing. The preparation is the same as 3.1’s: recite the counts, redraw the ladder, and place the needle on paper until the three clauses fire in order.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'costodiaphragmatic recess', def: 'The gutter where costal turns to diaphragmatic pleura, the 2-rib overlap below the lung; the largest recess, the fluid’s first pool, and it deepens on inspiration.' },
        { term: 'costomediastinal recess', def: 'The gutter beside the heart between costal and mediastinal pleura, deeper on the left beside the cardiac notch.' },
        { term: 'tension pneumothorax', def: 'A pneumothorax whose breach acts as a one-way valve: pressure climbs with each breath and the mediastinum is pushed AWAY from the affected side.' },
        { term: 'pleural effusion', def: 'Fluid gathering in the potential space, pooling first in the costodiaphragmatic recess so the costophrenic angle blunts first.' },
        { term: 'haemothorax', def: 'Blood in the pleural sac, usually after trauma; it obeys the effusion’s gravity and the recess’s address.' },
        { term: 'pleurisy', def: 'Inflammation of the pleural sheets without a filling contaminant; sharp, localised, breath-tied pain from the parietal sheet.' },
      ],
    },
    {
      kind: 'para',
      text:
        'One lesson, one film of water, and six consequences: the pleural recess is the chapter’s first place where a structure’s generosity — the reserve the breath spends — is simultaneously its clinical exposure, the pool every contaminant fills first. You now hold the sac: its 2 layers, its 4 parietal parts, its 6 line-crossings, its 2 named recesses, its 2 sensory carriers and its 6 priced outcomes. The next lesson walks through the mediastinal pleura you have just met and maps the middle compartment the two sacs share — the heart, the great vessels and the organs between them, held in the register of 3.3, The Mediastinal Map Held. When that map asks where the mediastinum can be pushed, you will answer from this lesson: AWAY, and only AWAY, when tension fills the sac.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the recess and its consequences',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the two layers of the pleura, and say what lies between them in health.',
              solution: [
                'Setup: the question is the census of the sac — count the layers, then name the content of the gap.',
                'Now count aloud: exactly 2 layers — the visceral pleura covering the lung, and the parietal pleura lining the wall.',
                'So name the content: between them lies a thin film of serous fluid, the potential space called the pleural cavity.',
                'Check the honesty: the film is wet glue — the sheets slide freely but resist separation, and there is no air in health.',
                'Hence the pleura is 2 layers (visceral on the lung, parietal on the wall) with a thin serous film between them.',
              ],
              answer: '2 layers — visceral on the lung, parietal on the wall — separated by a thin serous film in a potential space.',
            },
            {
              q: 'Name the 4 parts of the parietal pleura and the wall each one lines.',
              solution: [
                'Setup: the parietal sheet is named by the wall it lines, so walk the chest wall and name each region in turn.',
                'Now take the sides: the costal pleura lines the ribs and intercostal spaces — the largest part.',
                'So take the floor and the middle: the diaphragmatic pleura lines the diaphragm, and the mediastinal pleura faces the mediastinum between the two sacs.',
                'Check the dome: the cervical pleura rises above the first rib as the cupula, into the root of the neck.',
                'Hence the 4 parts are costal, diaphragmatic, mediastinal and cervical (cupula) — the wall, the floor, the middle and the dome.',
              ],
              answer: 'costal (the rib cage), diaphragmatic (the floor), mediastinal (the middle wall), cervical cupula (the dome).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Recite the pleural reflection’s inferior line down the three vertical lines.',
              solution: [
                'Setup: the parietal line is nailed to the wall, so it reads as a fixed ladder down three named vertical lines.',
                'Now take the front line: the reflection crosses the midclavicular line at rib 8.',
                'So take the side and the back: it crosses the midaxillary line at rib 10 and the scapular (vertebral) line at rib 12.',
                'Check the count: 3 crossings, and the ladder descends 8, then 10, then 12 — the low numbers in front, the high numbers behind.',
                'Hence the pleural line is rib 8 midclavicular, rib 10 midaxillary, rib 12 scapular/vertebral.',
              ],
              answer: 'pleura: rib 8 at the midclavicular line, rib 10 at the midaxillary line, rib 12 at the scapular/vertebral line.',
            },
            {
              q: 'Recite the lung’s inferior border down the same three vertical lines.',
              solution: [
                'Setup: the lung’s border is not nailed to the wall, so it rides higher than the sac’s own line at every vertical.',
                'Now take the front line: the lung’s inferior border crosses the midclavicular line at rib 6.',
                'So take the side and the back: it crosses the midaxillary line at rib 8 and the scapular line at rib 10.',
                'Check against the sac: 8, 10, 12 for the pleura — every lung crossing sits 2 rib spaces higher.',
                'Hence the lung’s border is rib 6 midclavicular, rib 8 midaxillary, rib 10 scapular.',
              ],
              answer: 'lung: rib 6 at the midclavicular line, rib 8 at the midaxillary line, rib 10 at the scapular line.',
            },
            {
              q: 'Compute the overlap between the pleural line and the lung line at each vertical, and name the place it makes.',
              solution: [
                'Setup: subtract the lung crossing from the pleural crossing line by line and compare the three differences.',
                'Now compute: at the midclavicular line 8 − 6 = 2; at the midaxillary line 10 − 8 = 2; at the scapular line 12 − 10 = 2.',
                'So the finding is a constant: the sac continues 2 rib spaces below the lung at every vertical line.',
                'Check the meaning: below the lung’s border, costal and diaphragmatic pleurae face each other across an empty gutter — spare wall.',
                'Hence the overlap is 2 rib spaces at every line, and that band is the costodiaphragmatic recess.',
              ],
              figures: [
                {
                  caption: 'The overlap arithmetic: 8 − 6, 10 − 8 and 12 − 10, each 2 — the constant band below the lung that becomes the costodiaphragmatic recess.',
                  svg: anat3BFig2({ aria: 'three panels showing pleural bars at ribs 8, 10 and 12 above lung bars at ribs 6, 8 and 10 with the two-rib gap shaded in each' }),
                },
              ],
              answer: '2 rib spaces at every vertical line — the costodiaphragmatic recess.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Where is the costodiaphragmatic recess, and what happens to it in deep inspiration?',
              solution: [
                'Setup: the recess is a named gutter, so place it first and then state its behaviour with the breath.',
                'Now place it: where the costal pleura turns to become the diaphragmatic pleura, below the lung’s inferior border — the 2-rib overlap.',
                'So state the law: in deep inspiration the diaphragm’s dome descends and flattens faster than the lung can fill the corner, and the recess deepens.',
                'Check the mechanism: the parietal floor is nailed to the diaphragm and descends; the lung’s border follows but never fully occupies the widened gutter.',
                'Hence the costodiaphragmatic recess sits below the lung’s border and deepens on inspiration — the reserve the breath spends.',
              ],
              answer: 'below the lung’s inferior border, between costal and diaphragmatic pleura; it deepens on inspiration.',
            },
            {
              q: 'Name the second recess, say where it lies, and explain why it is deeper on one side.',
              solution: [
                'Setup: the sac has 2 named recesses, and the question fixes the second one and its asymmetry.',
                'Now name it: the costomediastinal recess, formed where the costal pleura turns medially into the mediastinal pleura.',
                'So place it: beside the heart, shallower on the right where the heart hugs the sternum.',
                'Check the asymmetry: on the left, the cardiac notch displaces the lung’s anterior border, so the left recess is deeper and emptier.',
                'Hence the costomediastinal recess lies beside the heart and is deeper on the left, beside the cardiac notch.',
              ],
              answer: 'the costomediastinal recess, beside the heart — deeper on the left because of the cardiac notch.',
            },
            {
              q: 'The cupula is the neck-injury risk zone. State what it clears, and what a wound above the clavicle can open.',
              solution: [
                'Setup: the cervical cupula is the dome of the parietal sac, and the question is what lies under a neck wound.',
                'Now state the clearance: the cupula rises above the clavicle and above the first rib — the only part of the sac to leave the thorax.',
                'So read the risk: a wound, needle or block placed above the clavicle operates directly over the sealed sac.',
                'Check the consequence: such an opening lets air into the potential space — a pneumothorax from the neck side.',
                'Hence the cupula clears the clavicle and the first rib, and a neck wound above the clavicle can open the sac.',
              ],
              figures: [
                {
                  caption: 'The cupula risk panel: the dome of parietal pleura clearing both the clavicle and the first rib — the neck-injury risk zone.',
                  svg: anat3BSol3({ aria: 'a dome of parietal pleura rising above a clavicle bar and a first rib bar, with a warning arrow from the neck side' }),
                },
              ],
              answer: 'the cupula clears the clavicle and the first rib; a wound above the clavicle can open the pleural sac.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Which layer feels pleuritic pain, and through which 2 carriers does that layer report?',
              solution: [
                'Setup: the innervation honesty sorts the two layers by sensation, so fix the loud layer first.',
                'Now name the layer: the parietal pleura is somatic and pain-sensitive; the visceral layer feels nothing locally.',
                'So name the carriers: the parietal sheet reports through the intercostal nerves and the phrenic nerve — 2 named carriers.',
                'Check the localisation: somatic wiring means sharp, precisely localised, breath-tied pain pointed at the wall.',
                'Hence pleuritic pain is parietal, carried by the intercostal and phrenic nerves.',
              ],
              answer: 'the parietal pleura — somatic — via the intercostal and phrenic nerves; the visceral layer feels nothing locally.',
            },
            {
              q: 'A tap is planned for a pleural effusion. Give the 3 clauses of the safe tap, each with the fact that buys it.',
              solution: [
                'Setup: the safe tap is this lesson’s three pinned facts assembled into one procedure.',
                'Now clause 1, the address: the posterior or midaxillary line, chosen because the recess pools the fluid there and the lung has withdrawn.',
                'So clause 2, the corridor: pass the needle just above the upper edge of the rib below, because the VAN bundle rides the lower border of the rib above — the law of lesson 3.1.',
                'Check clause 3, the depth: stay below the fluid line, so the needle meets fluid and not lung.',
                'Hence the safe tap: posterior or midaxillary address, just above the rib’s upper edge, below the fluid line.',
              ],
              figures: [
                {
                  caption: 'The tap-site panel: two ribs in section, the VAN bundle on the upper rib’s lower border, and the needle stopping just above the lower rib’s upper edge, below the fluid line.',
                  svg: anat3BSol1({ aria: 'two rib bars in section with the VAN bundle marked on the upper rib’s lower border and a needle entering just above the lower rib’s upper edge below a dashed fluid line' }),
                },
              ],
              answer: 'posterior or midaxillary line; needle just above the rib’s upper edge; below the fluid line.',
            },
            {
              q: 'An effusion gathers. Which sign appears first on the film, and why that corner?',
              solution: [
                'Setup: fluid obeys gravity, so the earliest sign is a geometry question — find the deepest corner of the sac.',
                'Now place the fluid: it sinks into the costodiaphragmatic recess, the 2-rib overlap below the lung’s inferior border.',
                'So read the corner: the costophrenic angle — the sharp point where the diaphragmatic floor meets the chest wall — fills in and blunts first.',
                'Check against the register: the effusion’s entry pins this signature — the costophrenic angle blunts first.',
                'Hence the first sign is blunting of the costophrenic angle, because the recess is the sac’s deepest corner and the fluid’s first pool.',
              ],
              figures: [
                {
                  caption: 'The effusion-blunting panel: the sharp costophrenic angle on the clear side, and the angle filled and blunted by fluid climbing as a meniscus.',
                  svg: anat3BSol2({ aria: 'two panels of a chest wall line and diaphragm curve, the first with a sharp costophrenic corner and the second with the corner blunted by fluid' }),
                },
              ],
              answer: 'the costophrenic angle blunts first — the effusion pools first in the costodiaphragmatic recess.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A colleague inserts a needle close to the lower border of the rib above, arguing "the space is the space". Repair the claim.',
              solution: [
                'Setup: the claim forgets the intercostal plane’s wiring, so repair it by re-stating the VAN law of lesson 3.1.',
                'Now state the law: the VAN bundle — vein, artery, nerve — rides the costal groove on the lower border of the rib above.',
                'So price the error: a needle near the lower border of the rib above crosses the very line the bundle occupies.',
                'Check the repair: the safe corridor is the floor of the space — just above the upper edge of the rib below — where only the sac and fluid wait.',
                'Hence the repaired rule: enter just above the lower rib’s upper edge, never near the upper rib’s lower border.',
              ],
              answer: 'the VAN bundle rides the rib above’s lower border — enter just above the lower rib’s upper edge instead.',
            },
            {
              q: 'Design a 5-line revision card for this lesson: one line per pinned census, with its count and its trap.',
              solution: [
                'Setup: the lesson has 5 pinned censuses — layers, parts, crossings, recesses and the register — so draft one line each.',
                'Now lines 1 and 2: layers — 2 (visceral, parietal), trap: calling the film an airspace; parietal parts — 4 (costal, diaphragmatic, mediastinal, cupula), trap: forgetting the dome.',
                'So lines 3 and 4: crossings — 6 (pleura 8 · 10 · 12, lung 6 · 8 · 10), trap: swapping the two ladders; recesses — 2 (costodiaphragmatic deepening on inspiration, costomediastinal deeper on the left), trap: reversing the sides.',
                'Check line 5: the register — 6 (pneumothorax, tension with the shift AWAY, effusion with the blunted angle first, empyema, haemothorax, pleurisy), trap: pointing the tension shift toward.',
                'Hence the card carries 5 censuses — 2, 4, 6, 2, 6 — each with its count and its named trap.',
              ],
              answer: 'a 5-line card: 2 layers, 4 parts, 6 crossings, 2 recesses, 6 consequences — one trap per line.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove from the two ladders that the reserve must be a constant 2 rib spaces, and state what the reserve deepens into.',
              solution: [
                'Setup: a proof needs the primitives — write both ladders as lists and subtract them position by position.',
                'Now lay out the ladders: pleura 8, 10, 12 and lung 6, 8, 10, down the same three vertical lines.',
                'So subtract in order: 8 − 6 = 2, 10 − 8 = 2, 12 − 10 = 2 — three differences, one value.',
                'Check the generality: the constant is forced by construction — the sac is drawn 2 rib spaces deeper at every line, not by coincidence at one.',
                'Hence the reserve is a constant 2-rib overlap at every vertical line, and it is the costodiaphragmatic recess, which deepens on inspiration.',
              ],
              answer: '8 − 6 = 10 − 8 = 12 − 10 = 2: the constant overlap is the costodiaphragmatic recess, deepening on inspiration.',
            },
            {
              q: 'Derive the safe tap from first principles: the ladder, the VAN law and the fluid’s gravity, assembled as one argument.',
              solution: [
                'Setup: a derivation assembles three already-proven facts into one procedure, so name each primitive before using it.',
                'Now take the address from the ladder: the effusion pools in the recess below the lung’s border, so the posterior or midaxillary line over the recess is the entry region.',
                'So take the corridor from the VAN law: the bundle rides the lower border of the rib above, so the needle must pass just above the upper edge of the rib below.',
                'Check the depth from gravity: fluid sits below the fluid line, so a needle below that line meets fluid first and cannot reach lung before it.',
                'Hence the safe tap follows from the primitives: posterior or midaxillary address, just above the lower rib’s upper edge, below the fluid line.',
              ],
              answer: 'address from the ladder, corridor from the VAN law, depth from gravity — the 3 clauses of the safe tap.',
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
          q: 'At the midclavicular line, the pleural reflection crosses at rib __ and the lung’s inferior border at rib __, so the sac continues __ rib spaces below the lung:',
          options: [
            '8 · 6 · 2',
            '6 · 8 · 2 — the lung below the sac',
            '10 · 8 · 2 — the midaxillary pair',
            '8 · 6 · 4 — four rib spaces of reserve',
            '12 · 10 · 3 — three rib spaces of reserve',
          ],
          answer: 0,
          explain:
            'The ladder is pinned: the pleural reflection crosses rib 8 at the midclavicular line, the lung’s border crosses rib 6 there, and the difference 8 − 6 = 2 is the constant reserve. Why each wrong option fails: (b) reverses the two lines — the sac’s line is the lower one, since the lung withdraws above the sac’s floor; (c) quotes the midaxillary pair, 10 over 8, and mislabels it midclavicular; (d) keeps the right ribs but doubles the reserve — the overlap is 2 rib spaces, never 4; (e) quotes the scapular pair, 12 over 10, and adds a reserve of 3 — the difference there is also 2. Every vertical line carries the same overlap: 8 − 6, 10 − 8 and 12 − 10 are all 2.',
        },
        {
          q: 'Which named recess is the largest, lies below the lung’s inferior border, and deepens on inspiration?',
          options: [
            'the costomediastinal recess, beside the heart',
            'the costodiaphragmatic recess, between the costal and diaphragmatic pleurae',
            'the cervical recess, above the first rib',
            'the mediastinal recess, between the two sacs',
            'the retrosternal recess, behind the sternum',
          ],
          answer: 1,
          explain:
            'The costodiaphragmatic recess is the gutter where costal pleura turns into diaphragmatic pleura below the lung’s border — the 2-rib overlap made into a place — and it deepens on inspiration as the dome descends faster than the lung can fill. Why each wrong option fails: (a) the costomediastinal recess is real but smaller, beside the heart, and its law is the left-sided depth, not the deepening; (c) no cervical recess is named — the cervical cupula is a part of the parietal pleura, not a recess; (d) the mediastinal pleura is one of the 4 parietal parts, not a recess name; (e) the retrosternal space is not one of this register’s named recesses, and the teaching convention names exactly 2. The deepening reserve is the diaphragmatic corner, option (b).',
        },
        {
          q: 'A patient points with one finger to a sharp, breath-tied pain over the chest wall. Which statement is exactly right?',
          options: [
            'the visceral pleura hurts, because it covers the lung',
            'the lung tissue itself is the surface generating the stab',
            'the parietal pleura hurts — somatic pain carried by the intercostal and phrenic nerves',
            'no nerve reaches the parietal pleura, so the pain must come from the lung',
            'the visceral and parietal layers share one common, painless supply',
          ],
          answer: 2,
          explain:
            'The parietal pleura is somatic — the costal part reports through the intercostal nerves, the central diaphragmatic part and cupula through the phrenic — so its pain is sharp, precisely localised and breath-tied, exactly the one-finger report. Why each wrong option fails: (a) the visceral pleura feels nothing locally; it cannot point a finger anywhere; (b) the lung tissue is as silent as its covering — neither generates the pleuritic stab; (d) the parietal sheet is wired like skin through 2 named carriers, so the claim of nervelessness is false twice over; (e) a common painless supply contradicts the innervation honesty — the two layers are wired differently, loud wall and quiet lung. The wall’s lining hurts, option (c).',
        },
        {
          q: 'In a tension pneumothorax, the mediastinum shifts:',
          options: [
            'toward the affected side, drawn by the collapsing lung',
            'AWAY from the affected side, pushed by the rising pressure',
            'not at all — the mediastinum is fixed to the spine',
            'toward the affected side on expiration only',
            'upward into the root of the neck on every breath',
          ],
          answer: 1,
          explain:
            'The one-way valve pumps air into the sac with each breath, the sac’s pressure climbs, and the rising pressure shoves the mobile middle ground — mediastinum, heart, trachea — AWAY from the affected side toward the healthy chest. Why each wrong option fails: (a) reverses the sign — the collapse is on the affected side, but the push is away, and toward is the classic wrong answer; (c) the mediastinum is mobile between two sealed sacs — that mobility is precisely what tension exploits; (d) the shift is present with every breath and does not wait for expiration; (e) pressure displaces the mediastinum sideways, not into the neck — the cupula’s location is not a mediastinal destination. The pinned direction is AWAY, option (b).',
        },
        {
          q: 'The needle for a pleural tap should cross the intercostal space:',
          options: [
            'along the lower border of the rib above',
            'through the middle of the space, with direction irrelevant',
            'along the upper border of the rib above',
            'anywhere, provided the line chosen is midclavicular',
            'just above the upper edge of the rib below, and below the fluid line',
          ],
          answer: 4,
          explain:
            'The safe corridor is the floor of the intercostal space: the needle passes just above the upper edge of the rib below, and the depth clause keeps it below the fluid line so the tip meets fluid, not lung. Why each wrong option fails: (a) the VAN bundle rides the costal groove on the lower border of the rib above — that is the danger line, not the safe one; (b) direction is never irrelevant — the whole corridor is chosen against the VAN law of lesson 3.1; (c) creeping along the upper border of the rib above drifts toward the VAN-bearing groove instead of away from it; (d) the midclavicular line is a surface-reading ladder line, not a tap address — the tap uses the posterior or midaxillary line over the recess. The floor-and-depth rule, option (e), is the safe tap.',
        },
      ],
    },
  ],
}
